from contextlib import closing
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch,Mock

from api_clients import Anytype,APIError
from import_journal import ImportJournal
from migration import Engine


class SpaceIconTests(unittest.TestCase):
    def engine(self,journal=None):
        inventory={'all':[],'objects':[],'collections':[],'members':{},'types':[]}
        plan={'source_space':{'id':'source','name':'Source','icon_image':'image-id'},
              'selection':{'kind':'space'},'target':{'space_mode':'create','space_name':'Destination'}}
        return Engine(Mock(),Mock(),inventory,plan,journal=journal)

    def test_source_list_keeps_icon_reference(self):
        with patch('api_clients.paginated',return_value=[{'id':'a','name':'A','icon_image':'image-id'},{'id':'b','name':'B'}]):
            rows=Anytype(1,'test').spaces()
        self.assertEqual(rows,[{'id':'a','name':'A','icon_image':'image-id'},{'id':'b','name':'B'}])

    def test_new_space_icon_is_copied_after_identity_is_saved(self):
        with tempfile.TemporaryDirectory() as folder,closing(ImportJournal(Path(folder)/'imports.sqlite3','source','account')) as journal:
            engine=self.engine(journal)
            def upload(*args):
                with journal.root_scope():self.assertEqual(journal.completed('spaces')['Destination'],'destination')
                self.assertEqual(args[1],'destination');self.assertEqual(args[3],b'image');self.assertEqual(args[4],'image/png')
                return 'file-id'
            with patch('migration.anytype_property_definitions',return_value={}),patch('migration.create_space',return_value='destination') as create,patch('migration.anytype_download',return_value=(b'image','image/png')) as read,patch('anytwo_backend.set_space_icon',side_effect=upload),patch('migration.local_get',return_value={'iconCid':'any://f/destination/file-id'}):
                report=list(engine.run())[-1]
            create.assert_called_once();read.assert_called_once_with(engine.source,'source','image-id')
            self.assertEqual(report['space_icon']['status'],'imported')

    def test_existing_or_resumed_space_icon_is_untouched(self):
        for mode in ('existing','create'):
            engine=self.engine();engine.plan['target']['space_mode']=mode;engine.plan['target']['space_id']='existing'
            with patch.object(engine,'resume_destination',return_value='existing'),patch.object(engine,'copy_space_icon') as copy,patch('migration.create_space') as create,patch('migration.anytype_property_definitions',return_value={}):
                list(engine.run())
            copy.assert_not_called();create.assert_not_called()

    def test_absent_icon_needs_no_download(self):
        engine=self.engine();engine.plan['source_space'].pop('icon_image')
        with patch('migration.anytype_property_definitions',return_value={}),patch('migration.create_space',return_value='destination'),patch('migration.anytype_download') as read:
            list(engine.run())
        read.assert_not_called()

    def test_bad_image_does_not_cancel_or_recreate_space(self):
        engine=self.engine()
        with patch('migration.anytype_property_definitions',return_value={}),patch('migration.create_space',return_value='destination') as create,patch('migration.anytype_download',return_value=(b'not-image','text/plain')),patch('anytwo_backend.set_space_icon') as write:
            report=list(engine.run())[-1]
        create.assert_called_once();write.assert_not_called()
        self.assertEqual(report['space_icon']['status'],'unavailable')
        self.assertTrue(report['warnings'])
