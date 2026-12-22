from contextlib import closing
from pathlib import Path
from types import SimpleNamespace
import tempfile
import unittest
import subprocess
import shutil
from unittest.mock import patch
import server
from import_journal import ImportJournal,source_data
from notion_cache import ReadCache

class ImportDataTests(unittest.TestCase):
    def test_scoped_cleanup_removes_all_destinations_of_only_the_selected_source(self):
        with tempfile.TemporaryDirectory() as folder:
            path=Path(folder)/'imports.sqlite3'
            for source,target in [('a','first'),('a','second'),('b','first')]:
                with closing(ImportJournal(path,source,'account')) as journal:
                    journal.bind(target);journal.put('objects','page','target-page')
            source_data(path,'a',delete=True)
            self.assertFalse(source_data(path,'a'));self.assertTrue(source_data(path,'b'))
            with closing(ImportJournal(path,'b','account')) as journal:
                journal.bind('first');self.assertEqual(journal.get('objects','page'),'target-page')

    def test_notion_and_anytype_are_independent(self):
        with tempfile.TemporaryDirectory() as folder,patch.object(server,'CONFIG_DIR',Path(folder)):
            with closing(ImportJournal(Path(folder)/'imports.sqlite3','a','account')) as journal:journal.put('objects','a','target')
            cache=ReadCache();cache.read('page',lambda:{'title':'Demo'},lambda:None)
            state={'demo':False,'notion':{'identity':{'workspace_name':'Sri'},'read_checkpoint':{'cache':cache},'client':SimpleNamespace(_read_cache=cache,_child_cache={})}}
            with patch.object(server,'STATE',state):
                self.assertTrue(server.import_data('anytype','a')['concerned'])
                self.assertFalse(server.import_data('anytype','other')['concerned'])
                self.assertTrue(server.import_data('anytype','other')['exists'])
                self.assertTrue(server.import_data('notion','Sri')['concerned'])
                server.import_data('anytype','a',clear=True)
                self.assertFalse(server.import_data('anytype')['exists'])
                self.assertTrue(server.import_data('notion')['exists'])
                server.import_data('notion','other',clear=True)
                self.assertTrue(server.import_data('notion')['exists'])
                server.import_data('notion','Sri',clear=True)
                self.assertFalse(server.import_data('notion')['exists'])

    def test_source_chat_widget_links_to_native_chat(self):
        from test_chat_archives import ChatArchiveTests
        engine=ChatArchiveTests().engine(False)
        engine.results={'chat':{'target_id':'native-chat'}}
        engine._source_entries={'chat':{'type':'chat'}}
        engine.source.widgets.return_value=[{'target':'chat','layout':'tree'}]
        engine.dest_sid='target'
        with patch('anytwo_backend.add_overview_widgets',return_value=[]) as add:
            engine.import_widgets({},{})
        self.assertEqual(add.call_args.args[2],[{'source_id':'chat','target_id':'native-chat','kind':'object','layout':'link'}])

    @unittest.skipUnless(shutil.which('node'),'Node.js optional')
    def test_import_history_interface(self):
        root=Path(__file__).resolve().parents[2]
        subprocess.run(['node','dev/tests/test_import_data_ui.cjs'],cwd=root,check=True,capture_output=True,text=True)
