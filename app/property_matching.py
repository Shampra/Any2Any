"""Explicit, collection-wide reuse choices for pre-existing Anytype targets."""
from copy import deepcopy
import json

from api_clients import APIError


def identity(source_key,name,kind,form):
    return str(source_key) if source_key else json.dumps([name,kind,form.get('type')],ensure_ascii=False)


def compatible(kind,form,column):
    target=column.get('xFormat') or {}
    if kind!=column.get('kind') or target.get('type')!=form.get('type'):return False
    # A multi-value source must not be silently narrowed to one value.
    if form.get('type') in ('choice','relation'):
        if bool((target.get('config') or {}).get('multiple'))!=bool((form.get('config') or {}).get('multiple')):return False
        if form.get('type')=='relation':
            restrictions=(target.get('relation') or {}).get('targetTypes') or []
            source=(form.get('relation') or {}).get('targetTypes') or []
            if restrictions and set(restrictions)!=set(source):return False
    return True


def validate(group,choices):
    if not isinstance(choices,dict):raise APIError('Correspondances de propriétés invalides.',400)
    rows={row['key']:row for row in group['properties'] if not row.get('locked')}
    if set(choices)!=set(rows):raise APIError('Validez un choix pour chaque propriété de la collection.',400)
    used={row['target']['id'] for row in group['properties'] if row.get('locked')}
    for key,value in choices.items():
        if value is None:continue
        if not isinstance(value,str) or value not in {candidate['id'] for candidate in rows[key]['candidates']}:
            raise APIError('La propriété cible choisie ne correspond pas au nom et au type source.',400)
        if value in used:raise APIError('Une propriété Anytwo ne peut pas recevoir deux propriétés Anytype distinctes.',400)
        used.add(value)
    return choices


def review(engine,entries,docs,member_cols,metadata):
    """Use already-read documents and resolved owners: no second source scan.

    Called before defining or writing properties. Page creation is resumable and
    may already have happened; stopping here uses the normal partial-report path.
    """
    if not getattr(engine,'review_properties',None) or not engine.existing_collections:return
    from migration import (custom_properties,source_format,declared_column_shape,
                           date_has_time,is_bookmark,creation_date_property,
                           internal_property)
    from source_views import source_value
    from view_conversion import enrich_descriptor
    from anytwo_backend import list_columns
    groups={cid:{} for cid in engine.existing_collections}
    for cid in groups:engine._property_choices.setdefault(cid,{})

    def add(cid,spec,value=None):
        if cid not in groups or spec.get('format')=='files':return
        key=str(spec.get('internal_key') or spec.get('key') or spec.get('id') or '')
        if internal_property(key,metadata) or creation_date_property(key,{**metadata,key.casefold():spec}):return
        name=str(spec.get('name') or key)
        if not name:return
        kind,form=declared_column_shape(spec)
        form=enrich_descriptor(spec,form,set())
        if spec.get('format')=='date' and date_has_time(value):form['type']='datetime'
        restrictions=spec.get('object_types') or []
        if restrictions and spec.get('format')=='objects':
            targets=[]
            for source_type in restrictions:
                restricted_key=str(source_type).removeprefix('type-').removeprefix('ot-')
                typ=next((t for t in engine.inv.get('types',[]) if restricted_key in (t.get('key'),t.get('id'),t.get('name'))),{})
                target_id=engine.col_cache.get('type:'+(typ.get('key') or restricted_key))
                if target_id:targets.append(target_id)
            if len(targets)==len(restrictions):form['relation']={'targetTypes':targets}
        token=identity(key,name,kind,form)
        previous=groups[cid].get(token)
        if previous and previous['form'].get('type')=='datetime':form['type']='datetime'
        groups[cid][token]={'key':token,'source_key':key,'name':name,'kind':kind,'form':form}

    for oid,item in entries.items():
        doc=docs.get(oid)
        if not doc or oid not in engine.mapping or is_bookmark(item,doc) or oid in engine.collection_documents:continue
        scopes=list(member_cols.get(oid,[]));owner=engine.property_owner.get(oid) or (scopes[0] if scopes else None)
        typkey=item.get('type') or 'page'
        defs=engine.type_defs.get(typkey,[])
        # Type schema columns go to the primary owner; template mirroring may
        # subsequently populate its other memberships as well.
        for spec in defs:add(owner,spec,source_value(doc,spec['key']))
        for name,value in custom_properties(doc,metadata).items():
            aliases=doc.get('property_internal_keys') or {}
            meta=metadata.get(str(aliases.get(name) or name).casefold(),metadata.get(name.casefold(),{}))
            declared=next((s for s in defs if name.casefold() in (s['key'].casefold(),s['name'].casefold())),{})
            spec={**meta,**declared}
            spec.update(name=str(spec.get('name') or name),format=str(spec.get('format') or source_format(name,value,metadata)).casefold())
            # Keep the same identity fallback used by the value-writing pass.
            add(owner,spec,value)
        # Include hidden/empty collection columns declared by views.
    for source_id,doc in engine.collection_documents.items():
        cid=engine.col_cache.get('collection:'+source_id)
        if cid not in groups:continue
        for block in [doc,*(doc.get('blocks') or [])]:
            if not isinstance(block,dict):continue
            names=[]
            for raw in block.get('properties') or []:
                if isinstance(raw,dict):names.append((str(raw.get('property') or raw.get('key') or ''),raw))
            from inline_views import property_names
            for view in block.get('views') or []:
                names.extend((str(key),{}) for key in property_names(view))
            for key,raw in names:
                if not key or key=='name':continue
                spec=deepcopy(metadata.get(key.casefold()) or raw)
                spec.setdefault('key',key);spec.setdefault('name',key);spec.setdefault('format','text')
                add(cid,spec)

    names={str(row.get('collection_id')):row.get('collection_name') for row in engine.plan['target'].get('type_mappings',[])}
    target=engine.plan['target'];names[str(target.get('collection_id'))]=target.get('collection_name')
    for cid,specs in sorted(groups.items()):
        if not specs:continue
        engine.check()
        columns=list_columns(engine.target,engine.dest_sid,cid)
        known=engine._column_ids
        occupied={row['target'] for row in known.values() if row['owner']==cid}
        rows=[]
        for token,spec in specs.items():
            source_key=spec['source_key']
            saved=known.get(json.dumps([cid,source_key])) if source_key else None
            target_column=next((row for row in columns if saved and row['id']==saved['target']),None)
            candidates=[{'id':str(row['id']),'name':row['name'],'type':(row.get('xFormat') or {}).get('type'),'multiple':bool(((row.get('xFormat') or {}).get('config') or {}).get('multiple'))}
                        for row in columns if row['id'] not in occupied
                        and str(row.get('name') or '').casefold()==spec['name'].casefold()
                        and compatible(spec['kind'],spec['form'],row)]
            row={'key':token,'name':spec['name'],'type':spec['form'].get('type'),
                 'multiple':bool((spec['form'].get('config') or {}).get('multiple')),'candidates':candidates,'locked':bool(target_column),
                 'target':{'id':str(target_column['id']),'name':target_column['name'],'type':(target_column.get('xFormat') or {}).get('type')} if target_column else None}
            rows.append(row)
        rows.sort(key=lambda row:(not bool(row['candidates'] or row['locked']),row['name'].casefold(),row['key']))
        group={'collection_id':cid,'collection_name':names.get(cid) or cid,'properties':rows}
        if all(row['locked'] for row in rows):continue
        choices=validate(group,engine.review_properties(group))
        engine._property_choices[cid]=choices


def suffix(name,columns):
    taken={str(row.get('name') or '').casefold() for row in columns}
    if name.casefold() not in taken:return name
    candidate=name+' (Anytype)';index=2
    while candidate.casefold() in taken:
        candidate=name+' (Anytype '+str(index)+')';index+=1
    return candidate
