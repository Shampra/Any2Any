from contextlib import closing
from pathlib import Path
import tempfile
import unittest
import subprocess
import shutil
from unittest.mock import patch

from import_journal import ImportJournal,last_run,purge
from migration import internal_property


class FollowupTests(unittest.TestCase):
    def test_last_import_deletion_retains_shared_correspondences(self):
        with tempfile.TemporaryDirectory() as folder:
            path=Path(folder)/'imports.sqlite3'
            with closing(ImportJournal(path,'source','account')) as first:
                first.put('objects','shared','a');first.put('objects','first-only','b')
                first_id=first.run_id
            with closing(ImportJournal(path,'source','account')) as second:
                self.assertEqual(second.get('objects','shared'),'a')
                second.put('objects','second-only','c');second_id=second.run_id
            self.assertEqual(last_run(path),second_id)
            last_run(path,delete=True,expected=second_id)
            self.assertEqual(last_run(path),first_id)
            with closing(ImportJournal(path,'source','account')) as third:
                self.assertEqual(third.get('objects','shared'),'a')
                self.assertEqual(third.get('objects','first-only'),'b')
                self.assertIsNone(third.get('objects','second-only'))
            purge(path)
            self.assertFalse(last_run(path))

    def test_system_type_keys_are_skipped_but_homonymous_custom_property_survives(self):
        for key in ('object_type','target_object_type'):
            self.assertTrue(internal_property(key))
            self.assertFalse(internal_property(key,{}, {'property_internal_keys':{key:'custom-123'}}))

    def test_collection_filter_does_not_depend_on_imported_ids(self):
        from view_conversion import create_saved_views,ViewConverter
        converter=ViewConverter({}, {'old':'first-id'}, {}, {})
        calls=[]
        block={'is_collection':True,'views':[{'name':'All','type':'table'}]}
        host={'type':'collection','collection_items':['old']}
        with patch('view_conversion.modify_records',side_effect=lambda *args:calls.append(args)),patch('view_conversion.local_get',return_value={'records':[]}):
            create_saved_views(object(),'space','collection-id',block,host,['old'],converter,set(),root_id='view-host',table_key='default')
        records=next(args[-1] for args in calls if args[-2]=='views')
        self.assertEqual(records[0]['query']['filter'],{'any.collections':'collection-id'})
        self.assertNotIn('first-id',str(records[0]['query']))

    @unittest.skipUnless(shutil.which('node'),'Node.js optional')
    def test_report_interface(self):
        root=Path(__file__).resolve().parents[2]
        subprocess.run(['node','dev/tests/test_report_ui.cjs'],cwd=root,check=True,capture_output=True,text=True)

    def test_native_chat_option_creates_chat_not_archive_and_never_reads_messages(self):
        from test_chat_archives import ChatArchiveTests
        engine=ChatArchiveTests().engine(False)
        engine.plan['import_chats']=True
        engine.source.widgets.return_value=[]
        with patch('api_clients.paginated',return_value=[{'id':'chat','name':'Original'}]),patch('migration.anytype_property_definitions',return_value={}),patch('migration.create_space',return_value='dest'),patch('native_chat.ensure_chat',return_value='new-chat') as create,patch('migration.set_markdown') as body:
            report=list(engine.run())[-1]
        create.assert_called_once_with(engine.target,'dest')
        body.assert_not_called()
        self.assertEqual(report['objects'][0]['object_type'],'chat')
        self.assertEqual(report['objects'][0]['target_id'],'new-chat')

    def test_chat_installation_uses_catalog_and_verifies_native_layout(self):
        from native_chat import ensure_chat
        from api_clients import APIError
        from types import SimpleNamespace
        api=SimpleNamespace(port=1)
        with patch('native_chat.local_get',side_effect=[APIError('missing',404),{'bundle':{'rootId':'chat-root'}},{'record':{'any':{'type':'__type__'},'type':{'layout':{'type':'chat'}}}}]),patch('native_chat.target_write') as write:
            self.assertEqual(ensure_chat(api,'space'),'chat-root')
            write.assert_called_once_with(api,'/catalog/general-chat/setup',{'spaceId':'space'})
