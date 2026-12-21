"""Crash/restart and cross-selection imports against a synthetic destination."""
from copy import deepcopy
from contextlib import ExitStack, contextmanager, nullcontext
import json
from pathlib import Path
import tempfile
from types import SimpleNamespace
import unittest
from unittest.mock import patch

from api_clients import APIError, cancellable_io, check_io
from import_journal import ImportJournal
from migration import Engine, discover_documents


class Destination:
    def __init__(self):
        self.records = {}
        self.bodies = {}
        self.columns = {}
        self.created = 0
        self.writes = 0
        self.spaces = [{'id':'dest','name':'Destination'}]

    def create(self, api, sid, name, collections, **kwargs):
        self.created += 1
        oid = 'target-'+str(self.created)
        self.records[oid] = {'id':oid, 'any':{'name':name,'collections':list(collections)}}
        self.bodies[oid] = ''
        return oid

    def collection(self, api, sid, name, key):
        oid = self.create(api, sid, name, [])
        self.columns[oid] = []
        return oid

    def column(self, api, sid, cid, name, key, kind, form):
        pid = 'prop-'+str(len(self.columns[cid]))
        self.columns[cid].append({'id':pid,'name':name,'kind':kind,'xFormat':form})
        return pid

    def value(self, api, sid, oid, owner, prop, value):
        self.records[oid].setdefault(owner, {})[prop] = deepcopy(value)

    def body(self, api, sid, oid, content):
        self.writes += 1
        self.bodies[oid] = content

    def read(self, port, path, **kwargs):
        if path.endswith('/objects/query'):
            ids = kwargs['body']['filter']['id']['$in']
            return {'records':[{'id':i} for i in ids if i in self.records]}
        oid = path.split('/objects/')[1].split('/')[0]
        if oid not in self.records:
            raise APIError('deleted',410)
        if path.endswith('/markdown'):
            return {'content':self.bodies[oid]}
        return {'record':deepcopy(self.records[oid])}


class ResumeTests(unittest.TestCase):
    @contextmanager
    def open_journal(self):
        journal=ImportJournal(self.path,'source','account')
        journal.bind('dest')
        try:
            yield journal
        finally:
            journal.close()

    def setUp(self):
        self.folder = tempfile.TemporaryDirectory()
        self.addCleanup(self.folder.cleanup)
        self.path = Path(self.folder.name)/'imports.sqlite3'
        self.dest = Destination()
        self.items = [{'id':'a','name':'A','type':'page'}, {'id':'b','name':'B','type':'page'}]
        self.documents = {
            'a':{'properties':{'name':'A'}, 'blocks':[{'type':'link','object_id':'b'}]},
            'b':{'properties':{'name':'B'}, 'blocks':[{'type':'paragraph','text':'B body'}]}}
        self.inventory = {'all':self.items,'objects':self.items,'collections':[], 'members':{},'types':[]}
        self.source = SimpleNamespace(object_detail=lambda sid,oid:deepcopy(self.documents[oid]))
        self.stack = ExitStack()
        self.addCleanup(self.stack.close)
        for name, operation in {
            'migration.create_object':self.dest.create,
            'migration.create_collection':self.dest.collection,
            'migration.list_columns':lambda api,sid,cid:self.dest.columns[cid],
            'migration.add_column':self.dest.column,
            'migration.set_column_value':self.dest.value,
            'migration.set_markdown':self.dest.body,
            'anytype_resume.local_get':self.dest.read,
            'migration.anytype_property_definitions':lambda *args:{},
            'anytwo_backend.server_version':lambda api:(0,5,0),
            'migration.add_membership':lambda *args:None,
        }.items():
            self.stack.enter_context(patch(name, side_effect=operation))

    def run_import(self, ids, check=lambda:None, space_mode='existing', files=False):
        journal = ImportJournal(self.path,'source','account')
        plan = {'source_space':{'id':'source','name':'Source'}, 'selection':{'kind':'objects','ids':ids},
                'target':{'space_mode':space_mode,'space_id':'dest','space_name':'Destination',
                          'collection_mode':'none','type_mappings':[{'key':'page','collection_mode':'none'}]},
                'mode':'simple','files':files,'follow_links':False}
        target = SimpleNamespace(port=1, spaces=lambda:self.dest.spaces)
        engine = Engine(self.source,target,self.inventory,plan,journal=journal,check=check)
        try:
            return engine, list(engine.run())
        finally:
            journal.close()

    def test_second_selection_repairs_the_first_page_and_reuses_all_ids(self):
        first, _ = self.run_import(['a'])
        a = first.mapping['a']
        self.assertNotIn('any://o/',self.dest.bodies[a])
        second, _ = self.run_import(['b'])
        self.assertEqual(second.mapping['a'],a)
        self.assertEqual(self.dest.created,2)
        self.assertIn('any://o/dest/'+second.mapping['b'], self.dest.bodies[a])
        writes = self.dest.writes
        third, _ = self.run_import(['a','b'])
        self.assertEqual(self.dest.created,2)
        self.assertEqual(self.dest.writes,writes)
        self.assertEqual(third.report['resume']['reused'],2)

    def test_refused_destination_stops_after_one_creation_and_can_resume(self):
        refused = APIError('Connexion impossible : refused', not_sent=True)
        with patch('migration.create_object', side_effect=refused) as create:
            with self.assertRaisesRegex(APIError, 'Rouvrez Anytwo'):
                self.run_import(['a','b'])
        self.assertEqual(create.call_count, 1)
        with self.open_journal() as journal:
            self.assertEqual(journal.pending(), [])
        engine, _ = self.run_import(['a','b'])
        self.assertEqual(self.dest.created, 2)
        self.assertEqual(engine.report['resume']['uncertain'], [])

    def test_uncertain_report_includes_destination_and_space_intents(self):
        self.run_import(['a'])
        with self.open_journal() as journal:
            for kind,key,root in [('objects','b',False),('spaces','Future space',True)]:
                context=journal.root_scope() if root else nullcontext()
                with context:
                    with self.assertRaises(APIError):
                        journal.create(kind,key,lambda:(_ for _ in ()).throw(APIError('timed out')))
        engine, _ = self.run_import(['b'])
        self.assertEqual(engine.report['resume']['uncertain'],
                         [['objects','b'],['spaces','Future space']])
        self.assertEqual(self.dest.created, 1)

    def test_uncertain_space_is_reported_before_destination_exists(self):
        with self.open_journal() as journal:
            with journal.root_scope():
                journal.put('create:spaces','Destination',{'state':'pending'})
            plan={'source_space':{'id':'source','name':'Source'},'selection':{'kind':'objects','ids':['a']},
                  'target':{'space_mode':'create','space_name':'Destination','collection_mode':'none','type_mappings':[]},
                  'mode':'simple','files':False,'follow_links':False}
            target=SimpleNamespace(port=1,spaces=lambda:self.dest.spaces)
            engine=Engine(self.source,target,self.inventory,plan,journal=journal)
            with self.assertRaisesRegex(APIError,'incertain'):list(engine.run())
            report=engine.finish_report(status='interrupted')
            self.assertEqual(report['resume']['uncertain'],[['spaces','Destination']])

    def test_stop_after_creation_then_restart_does_not_duplicate_objects(self):
        def stop():
            if self.dest.created>=1:raise APIError('stopped',499)
        with self.assertRaises(APIError):self.run_import(['a','b'],stop)
        self.assertEqual(self.dest.created,1)
        engine,_ = self.run_import(['a','b'])
        self.assertEqual(self.dest.created,2)
        self.assertIn('any://o/dest/'+engine.mapping['b'], self.dest.bodies[engine.mapping['a']])

    def test_interrupted_source_reads_are_reused_after_process_restart(self):
        calls=[]
        original=self.source.object_detail
        def read(sid,oid):calls.append(oid);return original(sid,oid)
        def stop():
            if calls:raise APIError('stop',499)
        with patch.object(self.source,'object_detail',side_effect=read):
            with self.assertRaises(APIError):self.run_import(['a','b'],stop,space_mode='create')
            self.assertEqual(self.dest.created,0)
            resumed,_=self.run_import(['a','b'])
        self.assertEqual(calls,['a','b'])
        self.assertEqual(resumed.report['readings_reused'],1)

    def test_manual_body_edit_is_not_overwritten_by_cross_selection_repair(self):
        first,_ = self.run_import(['a'])
        oid = first.mapping['a']
        self.dest.bodies[oid] = 'Manual addition'
        repaired,_ = self.run_import(['b'])
        self.assertEqual(self.dest.bodies[oid],'Manual addition')
        self.assertEqual(repaired.report['resume']['protected'],1)

    def test_manual_property_edit_is_preserved(self):
        first,_ = self.run_import(['a'])
        oid = first.mapping['a']
        self.dest.records[oid]['any']['name'] = 'Manual title'
        repaired,_ = self.run_import(['b'])
        self.assertEqual(self.dest.records[oid]['any']['name'],'Manual title')
        self.assertEqual(repaired.report['resume']['protected'],1)

    def test_deleted_target_is_recreated_instead_of_reusing_a_dead_link(self):
        first,_ = self.run_import(['b'])
        del self.dest.records[first.mapping['b']]
        resumed,_ = self.run_import(['b'])
        self.assertNotEqual(first.mapping['b'],resumed.mapping['b'])

    def test_incoming_links_are_repaired_when_a_deleted_target_is_recreated(self):
        first,_=self.run_import(['a','b'])
        del self.dest.records[first.mapping['b']]
        resumed,_=self.run_import(['b'])
        self.assertIn('any://o/dest/'+resumed.mapping['b'],self.dest.bodies[first.mapping['a']])
        self.assertNotIn('any://o/dest/'+first.mapping['b'],self.dest.bodies[first.mapping['a']])

    def test_completed_read_cache_is_not_used_for_a_new_source_revision(self):
        first,_=self.run_import(['b'])
        self.documents['b']['blocks'][0]['text']='New source revision'
        resumed,_=self.run_import(['b'])
        self.assertEqual(self.dest.created,1)
        self.assertEqual(resumed.report['readings_reused'],0)
        self.assertIn('New source revision',self.dest.bodies[first.mapping['b']])

    def test_property_identity_survives_a_manual_column_rename(self):
        self.documents['a']['properties']['Score']=8
        meta={'score':{'key':'score','internal_key':'score-id','name':'Score','format':'number'}}
        with patch('migration.anytype_property_definitions',return_value=meta):
            first,_=self.run_import(['a'])
            cid=first.property_owner['a']
            self.dest.columns[cid][0]['name']='Renamed manually'
            self.documents['a']['properties']['Score']=9
            resumed,_=self.run_import(['a'])
        self.assertEqual(len(self.dest.columns[cid]),1)
        self.assertEqual(self.dest.columns[cid][0]['name'],'Renamed manually')
        pid=self.dest.columns[cid][0]['id']
        self.assertEqual(self.dest.records[first.mapping['a']][cid][pid],9)

    def test_failed_property_write_can_be_retried_without_being_mistaken_for_a_manual_edit(self):
        self.documents['a']['properties']['Score']=8
        meta={'score':{'key':'score','internal_key':'score-id','name':'Score','format':'number'}}
        with patch('migration.anytype_property_definitions',return_value=meta):
            with patch('migration.set_column_value',side_effect=APIError('validation',400)):
                first,_=self.run_import(['a'])
            resumed,_=self.run_import(['a'])
        self.assertEqual(first.mapping,resumed.mapping)
        self.assertEqual(resumed.report['resume']['protected'],0)
        cid=resumed.property_owner['a'];pid=self.dest.columns[cid][0]['id']
        self.assertEqual(self.dest.records[resumed.mapping['a']][cid][pid],8)

    def test_incoming_links_are_repaired_when_a_deleted_target_is_recreated(self):
        first,_=self.run_import(['a','b'])
        del self.dest.records[first.mapping['b']]
        resumed,_=self.run_import(['b'])
        self.assertIn('any://o/dest/'+resumed.mapping['b'],self.dest.bodies[first.mapping['a']])
        self.assertNotIn('any://o/dest/'+first.mapping['b'],self.dest.bodies[first.mapping['a']])

    def test_completed_read_cache_is_not_used_for_a_new_source_revision(self):
        first,_=self.run_import(['b'])
        self.documents['b']['blocks'][0]['text']='New source revision'
        resumed,_=self.run_import(['b'])
        self.assertEqual(self.dest.created,1)
        self.assertEqual(resumed.report['readings_reused'],0)
        self.assertIn('New source revision',self.dest.bodies[first.mapping['b']])

    def test_property_identity_survives_a_manual_column_rename(self):
        self.documents['a']['properties']['Score']=8
        meta={'score':{'key':'score','internal_key':'score-id','name':'Score','format':'number'}}
        with patch('migration.anytype_property_definitions',return_value=meta):
            first,_=self.run_import(['a'])
            cid=first.property_owner['a']
            self.dest.columns[cid][0]['name']='Renamed manually'
            self.documents['a']['properties']['Score']=9
            resumed,_=self.run_import(['a'])
        self.assertEqual(len(self.dest.columns[cid]),1)
        self.assertEqual(self.dest.columns[cid][0]['name'],'Renamed manually')
        pid=self.dest.columns[cid][0]['id']
        self.assertEqual(self.dest.records[first.mapping['a']][cid][pid],9)

    def test_creation_intent_survives_unknown_outcome_and_blocks_blind_retry(self):
        journal = ImportJournal(self.path,'source','account')
        journal.bind('dest')
        with self.assertRaises(TimeoutError):
            journal.create('objects','a',lambda:(_ for _ in ()).throw(TimeoutError()))
        journal.close()
        journal = ImportJournal(self.path,'source','account')
        self.addCleanup(journal.close)
        journal.bind('dest')
        with self.assertRaisesRegex(APIError,'incertain'):
            journal.create('objects','a',lambda:self.fail('Must not create a duplicate'))

    def test_account_source_and_destination_are_isolated(self):
        journal = ImportJournal(self.path,'source','account')
        journal.bind('dest');journal.put('references','a','target');journal.bind('other')
        self.assertEqual(journal.rows('references'),{});journal.close()
        for source,account in [('other','account'),('source','other')]:
            other = ImportJournal(self.path,source,account)
            other.bind('dest');self.assertEqual(other.rows('references'),{});other.close()

    def test_read_only_discovery_has_no_500_object_cap_and_remains_cancellable(self):
        items = [{'id':str(i),'name':str(i),'type':'page'} for i in range(1200)]
        source = SimpleNamespace(object_detail=lambda *args:{'blocks':[]})
        entries,_,_ = discover_documents(source,'s',{'all':items,'types':[]},items,{},False)
        self.assertEqual(len(entries),1200)
        def stop():raise APIError('stop',499)
        with self.assertRaises(APIError):
            discover_documents(source,'s',{'all':items,'types':[]},items,{},False,check=stop)

    def test_io_cancellation_is_thread_scoped_and_restores_the_previous_context(self):
        def stop():raise APIError('stop',499)
        with cancellable_io(stop):
            with self.assertRaises(APIError):check_io()
            with cancellable_io(lambda:None):check_io()
            with self.assertRaises(APIError):check_io()
        check_io()

    def test_large_import_and_restart_reuse_every_page_without_a_fixed_limit(self):
        extra=[{'id':str(i),'name':'Page '+str(i),'type':'page'} for i in range(600)]
        self.items.extend(extra)
        self.documents.update({item['id']:{'properties':{'name':item['name']},'blocks':[
            {'type':'paragraph','text':'Body '+item['id']}]} for item in extra})
        ids=[item['id'] for item in extra]
        first,_=self.run_import(ids)
        self.assertEqual(len(first.mapping),600)
        second,_=self.run_import(ids)
        self.assertEqual(second.mapping,first.mapping)
        self.assertEqual(self.dest.created,600)
        self.assertEqual(self.dest.writes,600)

    def test_created_space_is_reused_after_restart_even_with_a_new_selection(self):
        with patch('migration.create_space',return_value='dest') as create:
            first,_=self.run_import(['a'],space_mode='create')
            second,_=self.run_import(['b'],space_mode='create')
        create.assert_called_once()
        self.assertEqual(first.dest_sid,second.dest_sid)
        self.assertEqual(self.dest.created,2)

    def test_relation_values_are_completed_when_their_target_is_imported_later(self):
        self.documents['a']['properties']['Related']=['b']
        meta={'related':{'key':'related','name':'Related','format':'objects'}}
        with patch('migration.anytype_property_definitions',return_value=meta):
            first,_=self.run_import(['a'])
            second,_=self.run_import(['b'])
        record=self.dest.records[first.mapping['a']]
        relations=[value for group in record.values() if isinstance(group,dict)
                   for value in group.values() if value==['any://'+second.mapping['b']]]
        self.assertEqual(len(relations),1)

    def test_unknown_creation_outcome_does_not_create_another_space_on_restart(self):
        with patch('migration.create_space',side_effect=APIError('lost response',504)) as create:
            with self.assertRaises(APIError):self.run_import(['b'],space_mode='create')
            with self.assertRaisesRegex(APIError,'incertain'):self.run_import(['b'],space_mode='create')
        self.assertEqual(create.call_count,1)

    def test_manual_edit_after_first_pass_is_checked_again_before_writing(self):
        original=self.dest.create
        def create(*args,**kwargs):
            oid=original(*args,**kwargs)
            if self.dest.created==2:self.dest.bodies['target-1']='Manual change during import'
            return oid
        with patch('migration.create_object',side_effect=create):
            engine,_=self.run_import(['a','b'])
        self.assertEqual(self.dest.bodies[engine.mapping['a']],'Manual change during import')
        self.assertEqual(engine.report['resume']['protected'],1)

    def test_file_identity_is_reused_after_restart_without_redownloading(self):
        for oid in ('a','b'):
            self.documents[oid]['blocks']=[{'type':'image','object_id':'file','name':'photo.png'}]
        self.documents['file']={'properties':{'name':'photo.png'}}
        with patch('migration.anytype_download',return_value=(b'photo','image/png')) as download, \
             patch('migration.FileLibrary') as library, \
             patch('migration.attach_file',return_value='target-file') as attach, \
             patch('migration.get_file_info',return_value={'name':'photo.png'}):
            library.return_value.find.return_value=None
            first,_=self.run_import(['a'],files=True)
            second,_=self.run_import(['b'],files=True)
        self.assertEqual(download.call_count,1)
        self.assertEqual(attach.call_count,1)
        self.assertIn('any://f/dest/target-file',self.dest.bodies[second.mapping['b']])

    def test_concurrent_process_journal_is_refused_and_reopens_after_close(self):
        first=ImportJournal(self.path,'source','account')
        try:
            with self.assertRaises(APIError):ImportJournal(self.path,'source','account')
        finally:first.close()
        second=ImportJournal(self.path,'source','account');second.close()

    def test_corrupt_journal_fails_before_any_creation_and_releases_its_lock(self):
        self.path.write_bytes(b'Not a database')
        for _ in range(2):
            with self.assertRaisesRegex(APIError,'illisible'):ImportJournal(self.path,'source','account')
        self.assertEqual(self.dest.created,0)
