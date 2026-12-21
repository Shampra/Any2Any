"""Native TOCs, bounded failure propagation and local-only interface resources."""
from http.server import ThreadingHTTPServer
import http.client
import json
from pathlib import Path
import re
import threading
from types import SimpleNamespace
import unittest
from unittest.mock import patch
import urllib.error
import xml.etree.ElementTree as ET

import server
from api_clients import APIError, cancellable_io, check_io, local_get, local_binary
from anytype_resume import ResumeSupport
from logic import build_inventory, simulate
from api_clients import clean_items
from notion_content import Content
from notion_native import finalise

ROOT=Path(__file__).resolve().parents[2]


class NativeTOCTests(unittest.TestCase):
    def engine(self):
        return SimpleNamespace(issues=lambda oid:self.issues, blocks={}, check=lambda:None,
                               mapping={'page':'target'}, destination_version=(0,5,0), report={})

    def setUp(self):
        self.issues=set()

    def toc(self, oid='toc'):
        return {'id':oid,'type':'table_of_contents','table_of_contents':{}}

    def test_native_toc_needs_no_heading_ids_and_preserves_every_heading_level(self):
        engine=self.engine()
        blocks=[self.toc()]+[{'id':'h'+str(level),'type':'heading_'+str(level),
                'heading_'+str(level):{'rich_text':[{'text':{'content':'Heading '+str(level)}}]}}
                for level in (1,2,3)]
        result=Content(engine,'page').render(blocks)
        header=json.loads(result.splitlines()[0][15:-4])
        self.assertEqual(header['kind'],'table-of-contents')
        self.assertEqual(header['data'],{})
        for level in (1,2,3):self.assertIn('#'*level+' Heading '+str(level),result)
        self.assertEqual(engine.content_plans['page']['tocs'],[])
        self.assertFalse(self.issues)
        engine.content_plans['page']['synced']=[]
        with patch('notion_native.records') as read:
            finalise(engine)
        read.assert_not_called()

    def test_nested_toc_moves_outside_callout_and_next_root_toc_stays_native(self):
        engine=self.engine();engine.blocks={'callout':[self.toc('nested')]}
        block={'id':'callout','type':'callout','has_children':True,'callout':{'rich_text':[]}}
        result=Content(engine,'page').render([block,self.toc('root')])
        self.assertEqual(result.count('"kind":"table-of-contents"'),2)
        self.assertEqual(engine.content_plans['page']['tocs'],[])
        self.assertLess(result.index('<!-- /any:callout -->'),result.index('"kind":"table-of-contents"'))
        self.assertTrue(any('déplacé' in issue for issue in self.issues))


    def test_deep_column_toc_moves_after_outer_container_before_next_paragraph(self):
        engine=self.engine()
        engine.blocks={'callout':[{'id':'columns','type':'column_list','has_children':True,'column_list':{}}],
                       'columns':[{'id':'column','type':'column','has_children':True,'column':{}}],
                       'column':[self.toc('deep')]}
        blocks=[{'id':'callout','type':'callout','has_children':True,'callout':{'rich_text':[]}},
                {'id':'next','type':'paragraph','paragraph':{'rich_text':[{'text':{'content':'Following text'}}]}}]
        result=Content(engine,'page').render(blocks)
        self.assertEqual(result.count('"kind":"table-of-contents"'),1)
        self.assertLess(result.index('<!-- /any:columns -->'),result.index('"kind":"table-of-contents"'))
        self.assertLess(result.index('<!-- /any:callout -->'),result.index('"kind":"table-of-contents"'))
        self.assertLess(result.index('<!-- /any:block'),result.index('Following text'))


class TransportFailureTests(unittest.TestCase):
    def test_refusal_is_distinct_from_timeouts_and_resets(self):
        for error,not_sent in [(ConnectionRefusedError('refused'),True),
                               (TimeoutError('timeout'),False),(ConnectionResetError('reset'),False)]:
            opener=SimpleNamespace(open=lambda *a,**kw:(_ for _ in ()).throw(urllib.error.URLError(error)))
            with patch('api_clients.urllib.request.build_opener',return_value=opener):
                for operation in (lambda:local_get(1,'/v1/health'),lambda:local_binary(1,'/file')):
                    with self.assertRaises(APIError) as caught:operation()
                    self.assertEqual(caught.exception.not_sent,not_sent)

    def test_swallowed_destination_failure_stops_next_io_and_source_failure_does_not(self):
        engine=ResumeSupport.__new__(ResumeSupport)
        engine._unreachable=False;engine.target=SimpleNamespace(port=2)
        def guarded():
            if engine._unreachable:raise APIError('stopped')
        error=APIError('refused',not_sent=True)
        engine.note_io_error(error,1)
        self.assertFalse(engine._unreachable)
        with cancellable_io(guarded,on_error=engine.note_io_error):
            opener=SimpleNamespace(open=lambda *a,**kw:(_ for _ in ()).throw(
                urllib.error.URLError(ConnectionRefusedError('refused'))))
            with patch('api_clients.urllib.request.build_opener',return_value=opener):
                try:local_get(2,'/v1/health')
                except APIError:pass  # Mirrors a helper that catches a target failure.
                with self.assertRaisesRegex(APIError,'stopped'):check_io()
        check_io()  # No observer/check leaks into a subsequent import.


class LocalPageTests(unittest.TestCase):
    def setUp(self):
        self.http=ThreadingHTTPServer(('127.0.0.1',0),server.Handler)
        self.thread=threading.Thread(target=self.http.serve_forever,kwargs={'poll_interval':0.02},daemon=True)
        self.thread.start()
        self.addCleanup(self.thread.join);self.addCleanup(self.http.server_close);self.addCleanup(self.http.shutdown)

    def request(self,path,host=None,method='GET',origin=None):
        port=self.http.server_port;connection=http.client.HTTPConnection('127.0.0.1',port,timeout=5)
        headers={'Host':host or '127.0.0.1:'+str(port)}
        if origin:headers['Origin']=origin
        try:
            connection.request(method,path,body=b'' if method=='POST' else None,headers=headers)
            response=connection.getresponse();return response.status,dict(response.getheaders()),response.read()
        finally:connection.close()

    def test_host_and_origin_protections_cover_reads_and_writes(self):
        for path,method in [('/', 'GET'),('/api/config','GET'),('/api/config','POST')]:
            self.assertEqual(self.request(path,'outside.example:'+str(self.http.server_port),method)[0],403)
        for name in ('127.0.0.1','localhost','LocalHost','[::1]'):
            self.assertEqual(self.request('/api/config',name+':'+str(self.http.server_port))[0],200)
        self.assertEqual(self.request('/api/config',method='POST',origin='https://outside.example')[0],403)

    def test_local_logo_is_served_under_csp_and_markup_loads_no_remote_files(self):
        for path in ('/','/pair.html','/anytype-logo.svg','/api/config'):
            status,headers,body=self.request(path)
            self.assertEqual(status,200)
            self.assertIn("default-src 'self'",headers['Content-Security-Policy'])
            if path.endswith('.svg'):
                self.assertIn('image/svg+xml',headers['Content-Type']);ET.fromstring(body)
        for name in ('index.html','pair.html'):
            source=(ROOT/'app/static'/name).read_text(encoding='utf-8')
            self.assertIsNone(re.search(r'<(?:img|script|link|iframe)\b[^>]*(?:src|href)=["\']https?://',source))
            self.assertIsNone(re.search(r'\s(?:style|onerror|onclick)\s*=',source))
        self.assertIn('src="/anytype-logo.svg"',(ROOT/'app/static/index.html').read_text(encoding='utf-8'))


class LargeSimulationTests(unittest.TestCase):
    def test_simulation_reads_more_than_five_thousand_objects(self):
        source=SimpleNamespace(
            types=lambda sid:[{'id':'tp','key':'page','name':'Pages','layout':'basic','property_definitions':[]}],
            objects=lambda sid:clean_items([{'id':str(i),'name':'Page '+str(i),'type':'page','properties':[]} for i in range(5200)]),
            members=lambda *a:[],object_detail=lambda *a:{})
        plan={'source_space':{'id':'s','name':'Source'},'selection':{'kind':'types','type_keys':['page']},
              'target':{'space_mode':'create','space_name':'Destination','type_mappings':[{'key':'page','collection_mode':'none'}]},
              'follow_links':False,'files':False}
        messages=list(simulate(source,build_inventory(source,'s'),plan))
        self.assertTrue(any(line.startswith('BILAN : 5200 objet(s) prévu(s)') for line in messages))
        self.assertFalse(any('Limite' in line for line in messages))
