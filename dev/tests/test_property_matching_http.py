"""The paused stream accepts only validated choices for the active collection."""
from contextlib import ExitStack
from http.server import ThreadingHTTPServer
import json
from pathlib import Path
import tempfile
import threading
import unittest
from unittest.mock import patch,Mock
import urllib.request
import urllib.error

import server


class MatchingHTTPTests(unittest.TestCase):
    def setUp(self):
        stack=ExitStack();self.addCleanup(stack.close)
        self.state={'settings':{'source_kind':'anytype','anytype_port':1,'anytype_key':'test','anytwo_port':2},
                    'inventories':{'src':{}},'demo':False,'latest_report':None}
        folder=stack.enter_context(tempfile.TemporaryDirectory())
        stack.enter_context(patch.object(server,'STATE',self.state))
        stack.enter_context(patch.object(server,'CONFIG_DIR',Path(folder)))
        stack.enter_context(patch.object(server,'IMPORT_LOCK',threading.Lock()))
        stack.enter_context(patch.object(server,'ImportJournal',return_value=Mock()))
        stack.enter_context(patch.object(server,'local_get',return_value={'account':'account'}))
        self.received=[];received=self.received
        class Worker:
            def __init__(self,*args,**kwargs):
                self.review=kwargs['review_properties'];self.check=kwargs['check'];self.results={}
            def run(self):
                for cid in ('first','second'):
                    group={'collection_id':cid,'collection_name':cid,'properties':[
                        {'key':'a','name':'Date','type':'date','candidates':[{'id':'p','name':'Date','type':'date'}]},
                        {'key':'b','name':'New','type':'text','candidates':[]}]}
                    received.append(self.review(group))
                yield {'event':'summary','status':'done','errors':[],'objects':[],'totals':{},'warnings':{}}
            def finish_report(self,**kwargs):return {'status':kwargs['status'],'errors':[kwargs['error']],'objects':[],'totals':{},'warnings':{}}
            def save_resume_state(self):pass
        stack.enter_context(patch.object(server,'Engine',Worker))
        http=ThreadingHTTPServer(('127.0.0.1',0),server.Handler)
        worker=threading.Thread(target=http.serve_forever,daemon=True);worker.start()
        self.addCleanup(lambda:(http.shutdown(),http.server_close(),worker.join()))
        self.base='http://127.0.0.1:'+str(http.server_port)

    def request(self,path,data):
        req=urllib.request.Request(self.base+path,data=json.dumps(data).encode(),headers={'Origin':self.base,'Content-Type':'application/json'})
        return urllib.request.urlopen(req,timeout=5)

    def test_collection_wide_choices_and_stale_or_invalid_replies(self):
        with self.request('/api/import',{'source_space':{'id':'src'},'mode':'simple'}) as response:
            job=json.loads(response.readline())['request_id']
            for cid in ('first','second'):
                event=json.loads(response.readline());self.assertEqual(event['event'],'property-review');self.assertEqual(event['collection_id'],cid)
                payload={'request_id':job,'review_id':event['review_id'],'choices':{'a':'p','b':None}}
                for bad,code in (({**payload,'review_id':'stale'},409),({**payload,'choices':{'a':'p'}},400),({**payload,'choices':{'a':'invented','b':None}},400)):
                    with self.assertRaises(urllib.error.HTTPError) as error:self.request('/api/import/properties',bad)
                    self.assertEqual(error.exception.code,code)
                with self.request('/api/import/properties',payload) as reply:self.assertTrue(json.load(reply)['ok'])
            self.assertEqual(json.loads(response.readline())['event'],'summary')
        self.assertEqual(self.received,[{'a':'p','b':None}]*2)

    def test_stop_while_awaiting_choices_returns_interrupted_report(self):
        with self.request('/api/import',{'source_space':{'id':'src'},'mode':'simple'}) as response:
            job=json.loads(response.readline())['request_id'];event=json.loads(response.readline())
            self.assertEqual(event['event'],'property-review')
            with self.request('/api/import/cancel',{'request_id':job}) as reply:self.assertTrue(json.load(reply)['stopping'])
            events=[json.loads(line) for line in response if line.strip()]
        self.assertEqual(events[-1]['status'],'interrupted');self.assertEqual(self.received,[])
