"""Homonymous source properties retain their labels and distinct identities."""
from contextlib import closing
from copy import deepcopy
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from import_journal import ImportJournal
from migration import Engine


class PropertyNamesTests(unittest.TestCase):
    def engine(self,journal=None):
        engine=Engine.__new__(Engine)
        engine.target=object();engine.dest_sid='target';engine.inv={'types':[]}
        engine.prop_cache={};engine.col_cache={};engine.created_columns=[]
        engine.journal=journal;engine._column_ids={};engine.check=lambda:None
        engine._new_target_ids=set()
        return engine

    def store(self,rows):
        def create(api,sid,cid,name,key,kind,form):
            pid='property-'+str(len(rows))
            rows.append({'id':pid,'name':name,'kind':kind,'xKey':key,'xFormat':deepcopy(form)})
            return pid
        return patch('migration.list_columns',side_effect=lambda *args:deepcopy(rows)),patch('migration.add_column',side_effect=create)

    def test_same_format_homonyms_are_distinct_without_journal(self):
        engine=self.engine();rows=[];listing,creation=self.store(rows)
        with listing,creation:
            ids=[engine.property('c','Date','date',None,set(),{},source_key=key)[0] for key in ('invoice','payment','delivery')]
            self.assertEqual(len(set(ids)),3)
            self.assertEqual([row['name'] for row in rows],['Date']*3)
            self.assertEqual(len({row['xKey'] for row in rows}),3)
            engine.prop_cache.clear()
            self.assertEqual(engine.property('c','Date','date',None,set(),{},source_key='payment')[0],ids[1])
            self.assertEqual(len(rows),3)

    def test_different_formats_keep_exact_source_label(self):
        engine=self.engine();rows=[];listing,creation=self.store(rows);issues=set()
        with listing,creation:
            for key,fmt in [('a','text'),('b','number'),('c','date')]:
                engine.property('c','Échéance','text',None,issues,{},source_key=key,
                                override=('string' if fmt!='number' else 'number',{'type':fmt}))
        self.assertEqual([row['name'] for row in rows],['Échéance']*3)
        self.assertFalse(any('même nom' in issue for issue in issues))

    def test_saved_identities_survive_restart_with_duplicate_names(self):
        rows=[];listing,creation=self.store(rows)
        with tempfile.TemporaryDirectory() as folder,listing,creation:
            path=Path(folder)/'imports.sqlite3'
            with closing(ImportJournal(path,'source','account')) as journal:
                journal.bind('target');engine=self.engine(journal)
                ids=[engine.property('c','Date','date',None,set(),{},source_key=key)[0] for key in ('a','b')]
            with closing(ImportJournal(path,'source','account')) as journal:
                journal.bind('target');engine=self.engine(journal);engine._column_ids=journal.rows('columns')
                actual=[engine.property('c','Date','date',None,set(),{},source_key=key)[0] for key in ('b','a')]
                self.assertEqual(actual,list(reversed(ids)))
            self.assertEqual([row['name'] for row in rows],['Date','Date'])

    def test_existing_incompatible_property_is_not_renamed_or_reused(self):
        engine=self.engine();rows=[{'id':'original','name':'Date','kind':'number','xFormat':{'type':'number'}}]
        listing,creation=self.store(rows)
        with listing,creation:
            pid,_=engine.property('c','Date','date',None,set(),{},source_key='source-date')
        self.assertNotEqual(pid,'original');self.assertEqual(rows[1]['name'],'Date')
        self.assertEqual(rows[0],{'id':'original','name':'Date','kind':'number','xFormat':{'type':'number'}})
