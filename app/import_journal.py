"""Private, durable Anytype import identities. No source credentials are stored."""
from contextlib import contextmanager
import json
import os
from pathlib import Path
import sqlite3

from api_clients import APIError


class ImportJournal:
    def __init__(self, path, source_space, target_account):
        if not source_space or not target_account:
            raise APIError('Identité source ou compte Anytwo absent : reprise non sûre.')
        path = Path(path)
        path.parent.mkdir(parents=True, exist_ok=True)
        self.lock = path.with_suffix('.lock').open('a+b')
        try:
            if os.name == 'nt':
                import msvcrt
                self.lock.seek(0,2)
                if self.lock.tell()==0:self.lock.write(b'0');self.lock.flush()
                self.lock.seek(0)
                msvcrt.locking(self.lock.fileno(),msvcrt.LK_NBLCK,1)
            else:
                import fcntl
                fcntl.flock(self.lock.fileno(),fcntl.LOCK_EX|fcntl.LOCK_NB)
        except OSError as exc:
            self.lock.close()
            raise APIError('Un autre processus utilise le journal d’import. Attendez la fin de cet import.',409) from exc
        try:
            self.db = sqlite3.connect(path, timeout=10)
            self.db.execute('PRAGMA journal_mode=WAL')
            self.db.execute('PRAGMA synchronous=FULL')
            self.db.execute('CREATE TABLE IF NOT EXISTS journal (scope TEXT, kind TEXT, key TEXT, value TEXT, PRIMARY KEY(scope,kind,key))')
            self.db.commit()
        except sqlite3.Error as exc:
            if hasattr(self,'db'):self.db.close()
            self.lock.close()
            raise APIError('Journal de reprise illisible : aucune nouvelle copie créée.') from exc
        if os.name != 'nt':
            path.chmod(0o600)
        self.base = json.dumps([str(source_space), str(target_account)])
        self.scope = self.base

    def bind(self, space):
        self.scope = self.base + ':' + str(space)

    def get(self, kind, key, default=None):
        row = self.db.execute('SELECT value FROM journal WHERE scope=? AND kind=? AND key=?',
                              (self.scope, kind, str(key))).fetchone()
        return json.loads(row[0]) if row else default

    def rows(self, kind):
        return {key: json.loads(value) for key, value in self.db.execute(
            'SELECT key,value FROM journal WHERE scope=? AND kind=?', (self.scope, kind))}

    def put(self, kind, key, value):
        try:
            encoded=json.dumps(value,ensure_ascii=False)
            current=self.db.execute('SELECT value FROM journal WHERE scope=? AND kind=? AND key=?',
                                    (self.scope,kind,str(key))).fetchone()
            if current and current[0]==encoded:return
            with self.db:
                self.db.execute('INSERT OR REPLACE INTO journal VALUES (?,?,?,?)',
                    (self.scope, kind, str(key), encoded))
        except sqlite3.Error as exc:
            raise APIError('Journal de reprise non enregistrable : import arrêté avant toute autre écriture.') from exc

    def forget(self, kind, key):
        with self.db:
            self.db.execute('DELETE FROM journal WHERE scope=? AND kind=? AND key=?', (self.scope, kind, str(key)))

    def clear(self, kind):
        with self.db:
            self.db.execute('DELETE FROM journal WHERE scope=? AND kind=?',(self.scope,kind))

    def completed(self, kind):
        return {key: row['value'] for key, row in self.rows('create:'+kind).items() if row.get('state')=='done'}

    def create(self, kind, key, operation):
        """Record intent before HTTP, identity immediately after success.

        The API has no documented idempotency key. A lost response must never
        trigger a blind second creation. Keep an unresolved intent fail-closed.
        """
        row = self.get('create:'+kind, key)
        if row:
            if row.get('state')=='done':
                return row['value']
            raise APIError('Résultat de création incertain ('+kind+' / '+str(key)+
                           ') : aucune nouvelle copie créée. Vérifiez la destination avant de reprendre.')
        self.put('create:'+kind, key, {'state':'pending'})
        try:
            value = operation()
        except APIError as exc:
            if exc.status in (400,401,403,404,410,422,499):
                self.forget('create:'+kind, key)
            raise
        self.put('create:'+kind, key, {'state':'done', 'value':value})
        return value

    @contextmanager
    def root_scope(self):
        previous = self.scope
        self.scope = self.base
        try:
            yield
        finally:
            self.scope = previous

    def close(self):
        self.db.close()
        self.lock.close()
