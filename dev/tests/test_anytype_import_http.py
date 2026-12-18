"""The real streaming handler can stop without dropping its durable journal."""
import json
from http.server import ThreadingHTTPServer
from pathlib import Path
import tempfile
import subprocess
import shutil
import threading
import time
import unittest
import urllib.request
import urllib.error
from unittest.mock import patch, Mock

import server
from api_clients import APIError


class ImportHTTPTests(unittest.TestCase):
    @unittest.skipUnless(shutil.which('node'),'Node is required for frontend scenarios')
    def test_stop_button_scenarios(self):
        root=Path(__file__).resolve().parents[2]
        result=subprocess.run(['node','dev/tests/test_import_resume_ui.cjs'],cwd=root,
                              capture_output=True,text=True,timeout=15)
        self.assertEqual(result.returncode,0,result.stderr)

    def test_explicit_stop_keeps_the_stream_open_until_the_interrupted_report(self):
        class Worker:
            def __init__(self,*args,**kwargs):
                self.check=kwargs['check']
                self.results={'a':{'status':'created','target_id':'page','errors':[]}}
            def run(self):
                yield {'event':'message','message':'Reading'}
                deadline=time.monotonic()+3
                while time.monotonic()<deadline:
                    self.check()
                    time.sleep(.005)
                raise AssertionError('The stop request did not reach the engine')
            def finish_report(self,**kwargs):
                return {'status':kwargs['status'],'errors':[kwargs['error']],'objects':[],
                        'totals':{'total':1},'warnings':{}}
            def save_resume_state(self):pass
        state={'settings':{'source_kind':'anytype','anytype_port':1,'anytype_key':'test',
                           'anytwo_port':2},'inventories':{'src':{}},'demo':False,'latest_report':None}
        journal=Mock()
        with tempfile.TemporaryDirectory() as folder, patch.object(server,'STATE',state), \
             patch.object(server,'CONFIG_DIR',Path(folder)), patch.object(server,'Engine',Worker), \
             patch.object(server,'ImportJournal',return_value=journal), \
             patch.object(server,'local_get',return_value={'account':'account'}):
            http=ThreadingHTTPServer(('127.0.0.1',0),server.Handler)
            thread=threading.Thread(target=http.serve_forever,daemon=True);thread.start()
            base='http://127.0.0.1:'+str(http.server_port)
            def request(path,data):
                return urllib.request.urlopen(urllib.request.Request(base+path,
                    data=json.dumps(data).encode(),headers={'Content-Type':'application/json','Origin':base}),timeout=5)
            try:
                with request('/api/import',{'source_space':{'id':'src'},'mode':'simple'}) as response:
                    started=json.loads(response.readline())
                    self.assertEqual(started['event'],'started')
                    with self.assertRaises(urllib.error.HTTPError) as wrong:
                        request('/api/import/cancel',{'request_id':'wrong'})
                    self.assertEqual(wrong.exception.code,404)
                    with request('/api/import/cancel',{'request_id':started['request_id']}) as stopped:
                        self.assertTrue(json.load(stopped)['stopping'])
                    events=[json.loads(line) for line in response if line.strip()]
                self.assertEqual(events[-1]['event'],'summary')
                self.assertEqual(events[-1]['status'],'interrupted')
                self.assertIn('reprendre',events[-1]['errors'][0])
                self.assertTrue(list(Path(folder).glob('reports/import-*.json')))
                journal.close.assert_called_once()
                self.assertNotIn('anytype_import',state)
                self.assertTrue(server.IMPORT_LOCK.acquire(blocking=False));server.IMPORT_LOCK.release()
            finally:
                http.shutdown();http.server_close();thread.join()
