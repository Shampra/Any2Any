"""Durable identities and conservative page repair for the Anytype adapter."""
from copy import deepcopy
import hashlib
import json
from datetime import datetime, timedelta, timezone

from api_clients import APIError, cancellable_io
from anytwo_backend import local_get, _segment
from logic import identify_links
from app_version import VERSION

UNREACHABLE = ('Anytwo ne répond plus sur son port local : import interrompu. Rouvrez Anytwo, puis relancez '
               'la même sélection vers le même espace pour reprendre sans doublons.')

def fingerprint(value):
    return hashlib.sha256(json.dumps(value, ensure_ascii=False, sort_keys=True,
                                    separators=(',', ':')).encode()).hexdigest()


def object_values(record):
    ignored = {'id','author','createdAt','modifiedAt','modifiedBy','spaceId'}
    result = {k:deepcopy(v) for k,v in record.items() if not k.startswith('_') and k not in ignored}
    if isinstance(result.get('any'), dict):
        result['any'].pop('collections', None)
        result['any'].pop('directCollections', None)
    return canonical({k:v for k,v in result.items() if v != {}})


def canonical(value):
    if isinstance(value,dict):
        if set(value)=={'$date'} and isinstance(value['$date'],str):
            try:
                date=datetime.fromisoformat(value['$date'].replace('Z','+00:00'))
                if date.tzinfo:return {'$date':date.astimezone(timezone.utc).isoformat(timespec='microseconds')}
            except ValueError:pass
        return {key:canonical(item) for key,item in value.items()}
    if isinstance(value,list):return [canonical(item) for item in value]
    return value


class ResumeSupport:
    def init_resume(self, journal=None, check=lambda:None, progress=lambda message:None):
        self.journal = journal
        self._unreachable = False
        def guarded():
            check()
            if self._unreachable:
                raise APIError(UNREACHABLE, 503)
        self.check = guarded
        self.source_views.check = guarded
        self.progress = progress
        self._saved_pages = {}
        self._skip = set()
        self._source_docs = {}
        self._source_entries = {}
        self._metadata_hash = ''
        self.resumed_collections = set()
        self._source_by_target = {}
        self._extra_refs = {}
        self._column_ids = {}
        self._invalidated_ids = set()
        self._new_target_ids = set()
        self._linkable_ids = {item['id'] for item in self.inv['all'] if item.get('type') not in
                              ('image','file','audio','video','pdf')}
        self._read_hits=0
        selection=deepcopy(self.plan.get('selection') or {})
        for key in ('ids','type_keys'):
            if isinstance(selection.get(key),list):selection[key]=sorted(set(selection[key]))
        self._read_key=fingerprint({'selection':selection,'follow_links':bool(self.plan.get('follow_links')),
                                    'archive_chats':bool(self.plan.get('archive_chats')),'version':VERSION})
        if journal:
            with journal.root_scope():
                if journal.get('read-status',self._read_key,{}).get('complete'):
                    journal.clear('reads:'+self._read_key)
                journal.put('read-status',self._read_key,{'complete':False})
            self.source_views.read_cached=self.read_cached_source
            self.source_views.cache_read=self.cache_source

    def read_cached_source(self, oid):
        with self.journal.root_scope():
            value=self.journal.get('reads:'+self._read_key,oid)
        if value is not None:self._read_hits+=1
        return value

    def cache_source(self, oid, document):
        with self.journal.root_scope():
            self.journal.put('reads:'+self._read_key,oid,document)

    def finish_source_reads(self):
        self.report['readings_reused']=self._read_hits
        if self.journal and not self.report['totals']['error']:
            with self.journal.root_scope():
                self.journal.put('read-status',self._read_key,{'complete':True})
                self.journal.clear('reads:'+self._read_key)

    def note_io_error(self, error, port):
        if error.not_sent and int(port) == int(self.target.port):
            self._unreachable = True

    def watched(self, operation):
        try:
            return operation()
        except APIError as exc:
            if exc.not_sent:
                self._unreachable = True
            raise

    def complete_creation_query(self, query):
        """Read every result, including hidden view records, with explicit totals."""
        records=[];seen=set();total=None
        while True:
            self.check()
            data=local_get(self.target.port, '/v1/spaces/'+_segment(self.dest_sid)+'/objects/query',
                           method='POST',body={'filter':query,'sort':['id'],'limit':200,
                                              'offset':len(records),'includeTotal':True},timeout=15)
            rows=data.get('records');count=data.get('total')
            if (not isinstance(rows,list) or not isinstance(count,int) or isinstance(count,bool)
                    or count<0 or total is not None and count!=total):
                raise APIError('Recherche de création incomplète : aucune nouvelle copie créée.')
            total=count
            for row in rows:
                if not isinstance(row,dict) or not row.get('id') or row['id'] in seen:
                    raise APIError('Recherche de création incomplète : aucune nouvelle copie créée.')
                seen.add(row['id'])
            records.extend(rows)
            more=bool(data.get('hasNext') or data.get('hasMore') or data.get('has_more'))
            if len(records)==total and not more:return records
            if not rows or len(records)>total or not more:
                raise APIError('Recherche de création incomplète : aucune nouvelle copie créée.')

    def verify_created_object(self, request, intent):
        """Match one recent, unchanged creation using its original request values."""
        if intent.get('request') != request or not intent.get('at'):
            return None
        def instant(value):
            if isinstance(value,dict):value=value.get('$date')
            if not isinstance(value,str):return None
            try:
                value=datetime.fromisoformat(value.replace('Z','+00:00'))
                return value.astimezone(timezone.utc) if value.tzinfo else None
            except ValueError:return None
        started=instant(intent['at'])
        if started is None:return None
        query=({'any.name':request['name']} if request['type']=='page' else
               {'$and':[{'any.type':'dataview'},{'dataview.host':request['host']}]})
        known=set(self.mapping.values()) | set(self.col_cache.values()) | set(self.view_hosts.values())
        recent=[]
        for record in self.complete_creation_query(query):
            if record['id'] in known:continue
            values=record.get('any') or {}
            if values.get('type')!=request['type']:continue
            if request['type']=='page' and values.get('name')!=request['name']:continue
            created=instant(record.get('createdAt'))
            if created is None:return None
            if created < started-timedelta(seconds=2):continue
            if request['type']=='page':
                collections=values.get('directCollections',values.get('collections',[]))
                if not isinstance(collections,list):return None
                if set(collections)!=set(request['collections']):continue
                if values.get('icon') and values['icon']!=request.get('icon'):continue
            recent.append(record)
        if not recent:return ('absent',None)
        if len(recent)!=1:return None
        record=recent[0];target=record['id']
        # Read the object again before accepting it: queries and user edits can
        # race, and a non-empty or changed candidate must not be overwritten.
        base='/v1/spaces/'+_segment(self.dest_sid)+'/objects/'+_segment(target)
        record=local_get(self.target.port,base,timeout=15).get('record')
        if not isinstance(record,dict) or record.get('id')!=target:return None
        values=record.get('any') or {}
        created=instant(record.get('createdAt'))
        if values.get('type')!=request['type'] or created is None or created<started-timedelta(seconds=2):return None
        if request['type']=='dataview':
            if (record.get('dataview') or {}).get('host')!=request['host']:return None
            # A host already configured by someone else is not an empty creation.
            for dataset in ('dataviews','views'):
                state=local_get(self.target.port,'/v1/spaces/'+_segment(self.dest_sid)+'/query',method='POST',
                    body={'objectId':target,'dataset':dataset,'limit':1,'includeTotal':True},timeout=15)
                if state.get('records')!=[] or state.get('total')!=0 or any(state.get(k) for k in ('hasNext','hasMore','has_more')):return None
            return ('found',{'objectId':target})
        if values.get('name')!=request['name']:return None
        collections=values.get('directCollections',values.get('collections',[]))
        if not isinstance(collections,list) or set(collections)!=set(request['collections']):return None
        if values.get('icon') and values['icon']!=request.get('icon'):return None
        allowed={'any','template'} if request.get('template') else {'any'}
        snapshot=object_values(record)
        if set(snapshot)-allowed or set(snapshot.get('any',{}))-{'type','name','icon'}:return None
        if request.get('template') and snapshot.get('template')!={'title':request['name'],'version':1}:return None
        body=local_get(self.target.port,base+'/editor/editor_blocks/markdown',timeout=15)
        if not isinstance(body.get('content'),str) or body['content'].strip(' \t\r\n\u200b'):return None
        return ('found',target)

    def create_once(self, kind, key, operation, *, request=None):
        self.check()
        previous=self.journal.get('create:'+kind,key) if self.journal else None
        def verify(intent):
            try:
                outcome=self.watched(lambda:self.verify_created_object(request,intent))
            except APIError as exc:
                if exc.status==499 or exc.not_sent:raise
                outcome=None
            except (AttributeError,KeyError,TypeError,ValueError):
                outcome=None
            result=outcome[0] if outcome else 'uncertain'
            self.report.setdefault('creation_checks',[]).append({'kind':kind,'key':str(key),'result':result})
            if outcome and outcome[0]=='found':
                self.progress('Création retrouvée dans Anytwo : '+str(key))
            elif outcome and outcome[0]=='absent':
                self.progress('Recherche de création complète : aucun élément correspondant : '+str(key))
            return outcome
        attempts=0
        def execute():
            nonlocal attempts
            if request and (attempts or previous is not None):
                self.progress('Nouvelle tentative de création : '+str(key))
            attempts+=1
            return self.watched(operation)
        value=(self.journal.create(kind,key,execute,verify=verify if request else None,request=request)
               if self.journal else self.watched(operation))
        if kind=='objects' and previous is None:self._new_target_ids.add(value)
        return value

    def page_creation_request(self, name, collections, icon=None, template=False):
        return {'type':'page','name':name,'collections':sorted(set([*collections,*(['template'] if template else [])])),
                'icon':icon or None,'template':bool(template)}

    def resume_destination(self, target, create):
        if target['space_mode']=='existing':
            sid = target['space_id']
        elif self.journal:
            with self.journal.root_scope():
                previous = self.journal.completed('spaces').get(target['space_name'])
                if previous and previous not in {s['id'] for s in self.target.spaces()}:
                    self.journal.forget('create:spaces', target['space_name'])
                sid = self.create_once('spaces', target['space_name'], create)
        else:
            sid = create()
        if not self.journal:
            return sid
        self.journal.bind(sid)
        self.mapping.update(self.journal.completed('objects'))
        self.mapping.update(self.journal.rows('references'))
        self.col_cache.update(self.journal.completed('collections'))
        self._column_ids.update(self.journal.rows('columns'))
        for key,pid in self.journal.completed('columns').items():
            owner,source=json.loads(key)
            self._column_ids.setdefault(key,{'owner':owner,'source':source,'target':pid})
        self.resumed_collections = set(self.col_cache.values())
        state = self.journal.get('state', 'engine', {})
        self.view_hosts.update(state.get('view_hosts', {}))
        self.view_hosts.update({key:value['objectId'] for key,value in self.journal.completed('view-hosts').items()
                                if value.get('objectId')})
        self.property_bindings.update(state.get('property_bindings', {}))
        self.existing_collections.update(state.get('existing_collections', []))
        self._saved_pages = self.journal.rows('pages')
        for row in self._saved_pages.values():
            expected=row.get('expected') or {}
            any_values=(expected.get('record') or {}).get('any')
            if isinstance(any_values,dict):any_values.pop('directCollections',None)
        # A local mapping is never sufficient proof that the target still exists.
        targets = set(self.mapping.values()) | set(self.col_cache.values()) | set(self.view_hosts.values())
        present = set()
        targets = sorted(targets)
        for offset in range(0, len(targets), 200):
            self.check()
            data = local_get(self.target.port, '/v1/spaces/'+_segment(sid)+'/objects/query',
                method='POST', body={'filter':{'id':{'$in':targets[offset:offset+200]}},
                                    'projection':{'id':1}, 'limit':200}, timeout=15)
            if data.get('hasMore') or data.get('has_more'):
                raise APIError('Vérification des correspondances incomplète : reprise arrêtée.')
            present.update(row['id'] for row in data.get('records', []))
        for source, target_id in list(self.mapping.items()):
            if target_id not in present:
                self._invalidated_ids.add(source)
                self.mapping.pop(source)
                self._saved_pages.pop(source, None)
                self.journal.forget('create:objects', source)
                self.journal.forget('references', source)
                self.journal.forget('pages', source)
        for key, cid in list(self.col_cache.items()):
            if cid not in present:
                self.col_cache.pop(key)
                self.journal.forget('create:collections', key)
        for host, view_id in list(self.view_hosts.items()):
            if view_id not in present:
                self.view_hosts.pop(host)
                self.journal.forget('create:view-hosts', host)
                for oid,row in self._saved_pages.items():
                    if self.mapping.get(oid)==host:row['complete']=False
        self.report['resume'] = {'known_objects':len(self.mapping), 'reused':0, 'protected':0, 'uncertain':[]}
        self._source_by_target = {target:source for source,target in self.mapping.items()}
        for oid, row in self._saved_pages.items():
            self.names.setdefault(oid, row['source'].get('name', oid))
            self.memberships[oid] = set(row.get('memberships', []))
        return sid

    def add_pending_repairs(self, entries, docs, reasons):
        available = set(entries) | set(self.mapping)
        for oid, row in self._saved_pages.items():
            self.check()
            remapped=set(row.get('dependencies',[])) & self._invalidated_ids & set(entries)
            if oid not in entries and (not row.get('complete') or remapped or
                                      any(ref in available for ref in row.get('pending_refs', []))):
                entries[oid] = deepcopy(row['source'])
                docs[oid] = deepcopy(row['document'])
                reasons[oid] = ['Compléter les liens d’un import précédent']
        self._source_docs = deepcopy(docs)
        self._source_entries = deepcopy(entries)

    def update_uncertain_report(self):
        if not self.journal:
            return
        pending = set(self.journal.pending())
        if self.journal.scope != self.journal.base:
            with self.journal.root_scope():
                pending.update(self.journal.pending())
        self.report.setdefault('resume', {'known_objects':len(self.mapping), 'reused':0, 'protected':0})['uncertain'] = [list(row) for row in sorted(pending)]

    def save_resume_state(self):
        self.update_uncertain_report()
        if self.journal and self.dest_sid:
            self.journal.put('state', 'engine', {'view_hosts':self.view_hosts,
                                               'property_bindings':self.property_bindings,
                                               'existing_collections':sorted(self.existing_collections)})
            for oid in self.collection_documents:
                if oid in self.mapping:
                    self.journal.put('references', oid, self.mapping[oid])

    def page_hash(self, oid):
        return fingerprint({'document':self._source_docs[oid], 'metadata':self._metadata_hash,
                            'files':bool(self.plan.get('files')), 'version':VERSION})

    def target_snapshot(self, oid):
        path = '/v1/spaces/'+_segment(self.dest_sid)+'/objects/'+_segment(self.mapping[oid])
        record = local_get(self.target.port, path, timeout=15).get('record')
        if not isinstance(record, dict):
            raise APIError('Objet cible non vérifiable : contenu conservé, reprise arrêtée.')
        body = local_get(self.target.port, path+'/editor/editor_blocks/markdown', timeout=15)
        result={'record':object_values(record), 'content':body.get('content', '')}
        root=self.view_hosts.get(self.mapping[oid])
        if root:result['views']=self.view_state(root)
        return result

    def view_state(self, root):
        state={}
        for dataset in ('dataviews','views'):
            data=local_get(self.target.port,'/v1/spaces/'+_segment(self.dest_sid)+'/query',
                method='POST',body={'objectId':root,'dataset':dataset,'limit':10000},timeout=15)
            if data.get('hasMore') or data.get('has_more'):
                raise APIError('Vues cibles trop nombreuses pour être vérifiées intégralement : reprise arrêtée.')
            state[dataset]=sorted(({k:v for k,v in row.items() if not k.startswith('_')}
                                   for row in data.get('records',[])),key=lambda row:row['id'])
        return state

    def protect_page(self, oid):
        self._skip.add(oid)
        self.results[oid]['issues'].add('Objet cible modifié depuis l’import : modifications manuelles conservées, reprise non appliquée')
        self.results[oid]['status'] = 'partial'
        self.report['resume']['protected'] += 1

    def guard_page(self, oid):
        if not self.journal:return True
        if oid in self._skip:return False
        row=self._saved_pages.get(oid)
        if row and row.get('expected') and self.target_snapshot(oid)!=row['expected']:
            self.protect_page(oid)
            return False
        return True

    def prepare_page(self, oid):
        if not self.journal:
            return
        row = self._saved_pages.get(oid)
        self._source_by_target[self.mapping[oid]] = oid
        pending = bool(row and (any(ref in self.mapping for ref in row.get('pending_refs', [])) or
                               set(row.get('dependencies',[])) & self._invalidated_ids))
        if row and row.get('complete') and row.get('source_hash')==self.page_hash(oid) and not pending:
            self._skip.add(oid)
            self.results[oid]['issues'].update(row.get('issues', []))
            self.results[oid]['status'] = 'partial' if row.get('issues') else 'imported'
            self.results[oid]['reused']=True
            self.report['resume']['reused'] += 1
            return
        snapshot = self.target_snapshot(oid)
        if row is None and self.mapping[oid] not in self._new_target_ids:
            values=snapshot['record']
            extra_owners=set(values)-{'any','template'}
            extra_any=set(values.get('any',{}))-{'type','name','icon','template'}
            if snapshot['content'] or extra_owners or extra_any:
                self.protect_page(oid)
                return
        if row:
            expected = deepcopy(row.get('expected'))
            candidates=[deepcopy(expected)]
            if expected and row.get('pending_property'):
                owner, prop, value = row['pending_property']
                expected['record'].setdefault(owner, {})[prop] = canonical(value)
                candidates.append(deepcopy(expected))
            if expected and 'pending_content' in row:
                expected['content']=row['pending_content']
                candidates.append(expected)
            if expected and snapshot not in candidates:
                self.protect_page(oid)
                return
        previous_pending = row.get('pending_refs', []) if row else []
        row = {'source':self._source_entries[oid], 'document':self._source_docs[oid],
               'source_hash':self.page_hash(oid), 'complete':False, 'expected':snapshot,
               'memberships':sorted(self.memberships.get(oid, set())), 'pending_refs':previous_pending, 'issues':[]}
        self._saved_pages[oid] = row
        self.journal.put('pages', oid, row)

    def resume_write_property(self, operation, api, sid, target_id, owner, prop, value):
        oid = self._source_by_target.get(target_id)
        row = self._saved_pages.get(oid) if oid else None
        if row:
            row['pending_property'] = [owner, prop, value]
            self.journal.put('pages', oid, row)
        self.watched(lambda:operation(api, sid, target_id, owner, prop, value))
        if row:
            row['expected']['record'].setdefault(owner, {})[prop] = canonical(value)
            row.pop('pending_property', None)
            self.journal.put('pages', oid, row)

    def resume_write_body(self, operation, api, sid, target_id, content):
        oid=self._source_by_target.get(target_id)
        row=self._saved_pages.get(oid) if oid else None
        if row:
            row['pending_content']=content
            self.journal.put('pages',oid,row)
        result=self.watched(lambda:operation(api,sid,target_id,content))
        if row:
            with cancellable_io(lambda:None):
                body=local_get(api.port,'/v1/spaces/'+_segment(sid)+'/objects/'+_segment(target_id)+
                               '/editor/editor_blocks/markdown',timeout=15)
            row['expected']['content']=body.get('content','')
            row.pop('pending_content',None)
            self.journal.put('pages',oid,row)
        return result

    def checkpoint_page(self, oid):
        if not self.journal or oid in self._skip:
            return
        # Finish this checkpoint even if Stop was clicked after the last write.
        # This context permits reads only; it performs no further target write.
        with cancellable_io(lambda:None):
            snapshot = self.target_snapshot(oid)
        refs = identify_links(self._source_docs[oid], self._linkable_ids, oid) | self._extra_refs.get(oid, set())
        row = self._saved_pages[oid]
        row.update(expected=snapshot, complete=not self.results[oid]['errors'],
                   dependencies=sorted(refs),
                   pending_refs=sorted(refs-set(self.mapping)),
                   issues=sorted(self.results[oid]['issues']))
        self.journal.put('pages', oid, row)
        self.save_resume_state()
