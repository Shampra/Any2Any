"""Privacy checks use temporary profiles only; never the user's settings/journal."""
from contextlib import ExitStack, closing
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import threading
import unittest
from unittest.mock import patch
from http.server import ThreadingHTTPServer
import urllib.request
import urllib.error

import server
import private_files
from api_clients import APIError
from import_journal import ImportJournal, purge, journal_files


class LocalPrivacyTests(unittest.TestCase):
    def setUp(self):
        self.stack=ExitStack();self.addCleanup(self.stack.close)
        self.folder=Path(self.stack.enter_context(tempfile.TemporaryDirectory()))
        self.stack.enter_context(patch.object(server,'CONFIG_DIR',self.folder))
        self.stack.enter_context(patch.object(server,'CONFIG_PATH',self.folder/'settings.json'))
        self.state={'settings':{'anytype_key':'test-key','anytype_remember':False},'demo':False}
        self.stack.enter_context(patch.object(server,'STATE',self.state))
        self.stack.enter_context(patch.object(server,'IMPORT_LOCK',threading.Lock()))
        self.stack.enter_context(patch.object(server,'protected_encode',lambda value:'test:'+value))
        self.stack.enter_context(patch.object(server,'protected_decode',lambda value:value.removeprefix('test:')))
        self.path=self.folder/'imports.sqlite3'

    def serve(self):
        http=ThreadingHTTPServer(('127.0.0.1',0),server.Handler)
        worker=threading.Thread(target=http.serve_forever,daemon=True);worker.start()
        self.addCleanup(lambda:(http.shutdown(),http.server_close(),worker.join()))
        base='http://127.0.0.1:'+str(http.server_port)
        def request(path,data=None):
            req=urllib.request.Request(base+path,data=None if data is None else json.dumps(data).encode(),headers={'Origin':base,'Content-Type':'application/json'})
            with urllib.request.urlopen(req) as response:return json.load(response)
        return request

    def populate(self):
        with closing(ImportJournal(self.path,'source','account')) as journal:
            journal.put('page','source-page','target-page')

    def test_remember_opt_in_and_opt_out_keep_session_key(self):
        server.save_settings()
        self.assertEqual(json.loads(server.CONFIG_PATH.read_text())['anytype_key'],'')
        self.state['settings']['anytype_remember']=True;server.save_settings()
        self.assertEqual(server.load_settings()['anytype_key'],'test-key')
        self.state['settings']['anytype_remember']=False;server.save_settings()
        self.assertEqual(json.loads(server.CONFIG_PATH.read_text())['anytype_key'],'')
        self.assertEqual(self.state['settings']['anytype_key'],'test-key')

    def test_existing_profile_and_platform_defaults(self):
        with patch.object(server,'secure_storage',return_value=False):
            self.assertFalse(server.load_settings()['anytype_remember'])
            server.CONFIG_PATH.write_text(json.dumps({'anytype_key':'test:old'}))
            self.assertTrue(server.load_settings()['anytype_remember'])
        server.CONFIG_PATH.unlink()
        with patch.object(server,'secure_storage',return_value=True):
            self.assertTrue(server.load_settings()['anytype_remember'])

    def test_protection_failure_does_not_save_unprotected_key(self):
        self.state['settings']['anytype_remember']=True
        with patch.object(server,'protected_encode',return_value=''):
            with self.assertRaises(APIError):server.save_settings()
        self.assertFalse(server.CONFIG_PATH.exists())

    def test_atomic_private_write_preserves_old_file_on_failure(self):
        path=self.folder/'sensitive.json';path.write_text('old')
        with patch.object(private_files,'POSIX',True),patch.object(private_files.os,'chmod'),patch.object(private_files.os,'fchmod',side_effect=OSError('denied'),create=True):
            with self.assertRaises(OSError):private_files.write_private_text(path,'new secret')
        self.assertEqual(path.read_text(),'old')
        self.assertEqual(list(self.folder.glob('*.tmp')),[])

    @unittest.skipUnless(private_files.POSIX,'POSIX permission modes')
    def test_posix_modes(self):
        server.save_settings();server.save_report_file('test.json',{})
        with closing(ImportJournal(self.path,'source','account')) as journal:
            journal.put('page','a','b')
            for path in [server.CONFIG_PATH,*journal_files(self.path),self.folder/'reports/test.json']:
                self.assertEqual(path.stat().st_mode&0o777,0o600)
        self.assertEqual(self.folder.stat().st_mode&0o777,0o700)

    def test_purge_keeps_other_files_and_stable_lock(self):
        self.populate();server.save_settings();server.save_report_file('test.json',{'ok':True})
        unrelated=self.folder/'other.sqlite3';unrelated.write_text('keep')
        lock=self.path.with_suffix('.lock');inode=lock.stat().st_ino
        for suffix in ('-wal','-shm','-journal'):Path(str(self.path)+suffix).write_text('test sidecar')
        self.assertGreater(purge(self.path),0);self.assertEqual(journal_files(self.path),[])
        self.assertEqual(lock.stat().st_ino,inode)
        self.assertTrue(server.CONFIG_PATH.exists());self.assertTrue((self.folder/'reports/test.json').exists())
        self.assertEqual(unrelated.read_text(),'keep')
        with closing(ImportJournal(self.path,'source','account')) as journal:self.assertIsNone(journal.get('page','source-page'))

    def test_purge_refuses_open_journal(self):
        with closing(ImportJournal(self.path,'source','account')):
            with self.assertRaises(APIError):purge(self.path)
            self.assertTrue(self.path.exists())

    def test_http_cleanup_busy_demo_and_success(self):
        self.populate();request=self.serve()
        self.assertTrue(request('/api/resume')['exists'])
        with server.IMPORT_LOCK:
            self.assertTrue(request('/api/resume')['busy'])
            with self.assertRaises(urllib.error.HTTPError) as error:request('/api/resume/clear',{})
            self.assertEqual(error.exception.code,409)
        with closing(ImportJournal(self.path,'source','account')):
            with self.assertRaises(urllib.error.HTTPError) as error:request('/api/resume/clear',{})
            self.assertEqual(error.exception.code,409)
        self.state['demo']=True;request('/api/resume/clear',{});self.assertTrue(self.path.exists())
        self.assertFalse(request('/api/resume')['exists'])
        self.state['demo']=False;self.assertGreater(request('/api/resume/clear',{})['removed_bytes'],0)
        self.assertFalse(request('/api/resume')['exists'])

    def test_http_preference_is_boolean_and_never_exposes_key(self):
        request=self.serve()
        with self.assertRaises(urllib.error.HTTPError):request('/api/config',{'anytype_remember':'false'})
        request('/api/config',{'anytype_remember':True})
        data=request('/api/config');self.assertTrue(data['anytype_remember']);self.assertNotIn('test-key',json.dumps(data))

    @unittest.skipUnless(shutil.which('node'),'Node.js optional')
    def test_cleanup_interface(self):
        root=Path(__file__).resolve().parents[2]
        subprocess.run(['node','dev/tests/test_privacy_ui.cjs'],cwd=root,check=True,capture_output=True,text=True)
