"""Recover the original empty page/view or retry once after a complete empty search."""
from copy import deepcopy
from datetime import datetime, timezone, timedelta
import json
from pathlib import Path
import tempfile
from types import SimpleNamespace
import unittest
from unittest.mock import patch

from api_clients import APIError
from anytype_resume import ResumeSupport
from import_journal import ImportJournal
import test_anytype_resume as fixture


def now():
    return {'$date':datetime.now(timezone.utc).isoformat()}


class PageRecoveryTests(unittest.TestCase):
    setUp=fixture.ResumeTests.setUp
    run_import=fixture.ResumeTests.run_import

    def create(self, api, sid, name, collections, **kwargs):
        oid=self.dest.create(api,sid,name,collections,**kwargs)
        self.dest.records[oid]['any'].update(type='page',directCollections=list(collections))
        self.dest.records[oid]['createdAt']=now()
        return oid

    def read(self, port, path, **kwargs):
        if path.endswith('/objects/query') and 'id' not in kwargs['body']['filter']:
            query=kwargs['body'];name=query['filter']['any.name']
            rows=[deepcopy(row) for row in self.dest.records.values() if row['any']['name']==name]
            offset=query.get('offset',0);limit=query.get('limit',200)
            self.searches+=1
            return {'records':rows[offset:offset+limit],'total':len(rows),'hasNext':offset+limit<len(rows)}
        return self.dest.read(port,path,**kwargs)

    def run_with(self, operation, read=None):
        self.searches=0
        with patch('migration.create_object',side_effect=operation) as create, \
             patch('anytype_resume.local_get',side_effect=read or self.read):
            engine,events=self.run_import(['b'])
        return engine,create.call_count

    def test_confirmed_creation_performs_no_recovery_query(self):
        engine,calls=self.run_with(self.create)
        self.assertEqual(calls,1);self.assertEqual(self.searches,0)
        self.assertEqual(engine.report['totals']['imported'],1)

    def test_lost_reply_is_recovered_in_the_same_run_without_renaming(self):
        def lost(*args,**kwargs):
            self.create(*args,**kwargs)
            raise APIError('timed out')
        engine,calls=self.run_with(lost)
        oid=engine.mapping['b']
        self.assertEqual(calls,1);self.assertEqual(self.dest.created,1)
        self.assertEqual(self.dest.records[oid]['any']['name'],'B')
        self.assertIn('B body',self.dest.bodies[oid])
        self.assertEqual(engine.report['resume']['uncertain'],[])

    def test_complete_empty_search_retries_immediately_once(self):
        attempts=[]
        def create(*args,**kwargs):
            attempts.append(1)
            if len(attempts)==1:raise APIError('timed out')
            return self.create(*args,**kwargs)
        engine,calls=self.run_with(create)
        self.assertEqual(calls,2);self.assertEqual(self.searches,1)
        self.assertEqual(self.dest.created,1)
        self.assertEqual(engine.report['totals']['imported'],1)

    def test_repeated_missing_replies_never_loop(self):
        engine,calls=self.run_with(lambda *a,**kw:(_ for _ in ()).throw(APIError('timed out')))
        self.assertEqual(calls,2);self.assertEqual(self.searches,2)
        self.assertEqual(engine.report['resume']['uncertain'],[['objects','b']])

    def test_the_second_lost_reply_can_also_be_recovered(self):
        attempts=[]
        def create(*args,**kwargs):
            attempts.append(1)
            if len(attempts)==2:self.create(*args,**kwargs)
            raise APIError('timed out')
        engine,calls=self.run_with(create)
        self.assertEqual(calls,2);self.assertEqual(self.dest.created,1)
        self.assertEqual(engine.report['totals']['imported'],1)

    def test_multiple_candidates_are_not_resolved_by_taking_the_newest(self):
        def lost(*args,**kwargs):
            self.create(*args,**kwargs);self.create(*args,**kwargs)
            raise APIError('timed out')
        engine,calls=self.run_with(lost)
        self.assertEqual(calls,1);self.assertNotIn('b',engine.mapping)
        self.assertEqual(set(self.dest.bodies.values()),{''})

    def test_candidate_changed_by_the_user_is_neither_filled_nor_duplicated(self):
        def lost(*args,**kwargs):
            oid=self.create(*args,**kwargs);self.dest.bodies[oid]='Manual text'
            raise APIError('timed out')
        engine,calls=self.run_with(lost)
        self.assertEqual(calls,1);self.assertNotIn('b',engine.mapping)
        self.assertEqual(list(self.dest.bodies.values()),['Manual text'])

    def test_old_page_with_the_same_title_is_not_adopted(self):
        old=self.create(None,'dest','B',[])
        self.dest.records[old]['createdAt']={'$date':(datetime.now(timezone.utc)-timedelta(days=1)).isoformat()}
        attempts=[]
        def create(*args,**kwargs):
            attempts.append(1)
            if len(attempts)==1:raise APIError('timed out')
            return self.create(*args,**kwargs)
        engine,calls=self.run_with(create)
        self.assertEqual(calls,2);self.assertNotEqual(engine.mapping['b'],old)
        self.assertEqual(self.dest.bodies[old],'')

    def test_failed_or_partial_search_does_not_authorize_another_creation(self):
        for reply in ({'records':[],'total':1,'hasNext':False},{'records':[]},APIError('search failed',500)):
            with self.subTest(reply=type(reply).__name__):
                # Each case gets an independent journal to exercise the first failed creation.
                self.path=Path(self.folder.name)/('journal-'+str(len(list(Path(self.folder.name).glob('journal-*'))))+'.sqlite3')
                def read(port,path,**kwargs):
                    if path.endswith('/objects/query') and 'id' not in kwargs['body']['filter']:
                        if isinstance(reply,Exception):raise reply
                        return reply
                    return self.dest.read(port,path,**kwargs)
                engine,calls=self.run_with(lambda *a,**kw:(_ for _ in ()).throw(APIError('timed out')),read)
                self.assertEqual(calls,1);self.assertNotIn('b',engine.mapping)

    def test_restart_recovers_a_page_whose_search_previously_failed(self):
        def lost(*args,**kwargs):
            self.create(*args,**kwargs);raise APIError('timed out')
        def failed_search(port,path,**kwargs):
            if path.endswith('/objects/query') and 'id' not in kwargs['body']['filter']:raise APIError('search failed',500)
            return self.dest.read(port,path,**kwargs)
        first,calls=self.run_with(lost,failed_search)
        self.assertEqual(calls,1);self.assertNotIn('b',first.mapping)
        resumed,calls=self.run_with(self.create)
        self.assertEqual(calls,0);self.assertEqual(self.dest.created,1)
        self.assertIn('B body',self.dest.bodies[resumed.mapping['b']])

    def test_lookup_reads_all_pages_before_selecting_a_recent_candidate(self):
        for i in range(201):
            oid=self.create(None,'dest','B',[])
            self.dest.records[oid]['createdAt']={'$date':'2020-01-01T00:00:00Z'}
        def lost(*args,**kwargs):
            self.create(*args,**kwargs);raise APIError('timed out')
        engine,calls=self.run_with(lost)
        self.assertEqual(calls,1);self.assertEqual(self.searches,2)
        self.assertEqual(engine.report['totals']['imported'],1)

    def test_candidate_without_creation_date_is_not_treated_as_absent(self):
        def lost(*args,**kwargs):
            oid=self.create(*args,**kwargs);self.dest.records[oid].pop('createdAt')
            raise APIError('timed out')
        engine,calls=self.run_with(lost)
        self.assertEqual(calls,1);self.assertNotIn('b',engine.mapping)

    def test_refused_retry_keeps_the_first_uncertain_intent(self):
        attempts=[]
        def create(*args,**kwargs):
            attempts.append(1)
            if len(attempts)==1:raise APIError('timed out')
            raise APIError('refused',not_sent=True)
        self.searches=0
        with patch('migration.create_object',side_effect=create),patch('anytype_resume.local_get',side_effect=self.read):
            with self.assertRaisesRegex(APIError,'Rouvrez Anytwo'):self.run_import(['b'])
        journal=ImportJournal(self.path,'source','account')
        try:
            journal.bind('dest')
            self.assertEqual(journal.pending(),[('objects','b')])
            self.assertEqual(journal.get('create:objects','b')['attempts'],2)
        finally:journal.close()

    def test_refused_verification_keeps_pending_creation_and_stops(self):
        def lost(*args,**kwargs):
            self.create(*args,**kwargs);raise APIError('timed out')
        def read(port,path,**kwargs):
            if path.endswith('/objects/query') and 'id' not in kwargs['body']['filter']:
                raise APIError('refused',not_sent=True)
            return self.dest.read(port,path,**kwargs)
        self.searches=0
        with patch('migration.create_object',side_effect=lost) as create,patch('anytype_resume.local_get',side_effect=read):
            with self.assertRaisesRegex(APIError,'Rouvrez Anytwo'):self.run_import(['b'])
        self.assertEqual(create.call_count,1)
        journal=ImportJournal(self.path,'source','account')
        try:
            journal.bind('dest');self.assertEqual(journal.pending(),[('objects','b')])
        finally:journal.close()

    def test_same_title_in_another_collection_does_not_make_an_exact_match_ambiguous(self):
        def lost(*args,**kwargs):
            self.create(None,'dest','B',['another-collection'])
            self.create(*args,**kwargs);raise APIError('timed out')
        engine,calls=self.run_with(lost)
        self.assertEqual(calls,1)
        self.assertEqual(engine.report['totals']['imported'],1)
        other=next(oid for oid,row in self.dest.records.items() if row['any']['collections'])
        self.assertEqual(self.dest.bodies[other],'')


class ViewRecoveryTests(unittest.TestCase):
    def setUp(self):
        folder=tempfile.TemporaryDirectory();self.addCleanup(folder.cleanup)
        self.journal=ImportJournal(Path(folder.name)/'journal.sqlite3','source','account')
        self.addCleanup(self.journal.close);self.journal.bind('dest')
        self.engine=ResumeSupport.__new__(ResumeSupport)
        self.engine.target=SimpleNamespace(port=1);self.engine.dest_sid='dest'
        self.engine.mapping={};self.engine.col_cache={};self.engine.view_hosts={}
        self.engine._unreachable=False;self.engine._new_target_ids=set()
        self.engine.check=lambda:None;self.engine.progress=lambda *a:None
        self.engine.report={};self.engine.journal=self.journal
        self.rows=[];self.calls=0

    def read(self,port,path,**kwargs):
        if path.endswith('/objects/query'):return {'records':deepcopy(self.rows),'total':len(self.rows)}
        if path.endswith('/query'):return {'records':[],'total':0}
        return {'record':deepcopy(self.rows[0])}

    def create(self):
        self.calls+=1
        row={'id':'view-root','any':{'type':'dataview'},'createdAt':now(),'dataview':{'host':'page'}}
        self.rows.append(row)
        return {'objectId':row['id']}

    def run_create(self,operation):
        with patch('anytype_resume.local_get',side_effect=self.read):
            return self.engine.create_once('view-hosts','page',operation,
                                          request={'type':'dataview','host':'page'})

    def test_lost_view_host_reply_is_adopted_without_a_second_host(self):
        def lost():
            self.create();raise APIError('timed out')
        self.assertEqual(self.run_create(lost),{'objectId':'view-root'})
        self.assertEqual(self.calls,1)

    def test_missing_view_host_retries_once_without_delay(self):
        attempts=[]
        def create():
            attempts.append(1)
            if len(attempts)==1:raise APIError('timed out')
            return self.create()
        self.assertEqual(self.run_create(create),{'objectId':'view-root'})
        self.assertEqual(len(attempts),2)

    def test_nonempty_view_host_is_not_overwritten(self):
        def read(port,path,**kwargs):
            if path.endswith('/query') and not path.endswith('/objects/query'):
                return {'records':[{'id':'manual-view'}],'total':1}
            return self.read(port,path,**kwargs)
        def lost():
            self.create();raise APIError('timed out')
        with patch('anytype_resume.local_get',side_effect=read):
            with self.assertRaisesRegex(APIError,'incertain'):
                self.engine.create_once('view-hosts','page',lost,request={'type':'dataview','host':'page'})
        self.assertEqual(self.calls,1)
