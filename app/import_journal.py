"""Private, durable Anytype import identities. No source credentials are stored."""
from contextlib import contextmanager
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import sqlite3

from api_clients import APIError
from private_files import private_dir, private_touch


SIDECARS = ('-wal','-shm','-journal')


def journal_files(path):
    path=Path(path)
    return [candidate for candidate in (path,*(Path(str(path)+suffix) for suffix in SIDECARS)) if candidate.exists()]


def exclusive_lock(path):
    lock=private_touch(path).open('a+b')
    try:
        if os.name == 'nt':
            import msvcrt
            lock.seek(0,2)
            if lock.tell()==0:lock.write(b'0');lock.flush()
            lock.seek(0);msvcrt.locking(lock.fileno(),msvcrt.LK_NBLCK,1)
        else:
            import fcntl
            fcntl.flock(lock.fileno(),fcntl.LOCK_EX|fcntl.LOCK_NB)
    except OSError as exc:
        lock.close()
        raise APIError('Un autre processus utilise le journal d’import. Attendez la fin de cet import.',409) from exc
    return lock


def purge(path):
    """Forget resume data under the same cross-process lock used by imports.

    Keep the lock file: unlinking it would let two processes lock different
    inodes and both believe they have exclusive access.
    """
    path=Path(path)
    if not path.parent.exists():return 0
    lock=exclusive_lock(path.with_suffix('.lock'))
    try:
        files=journal_files(path)
        parent=path.parent.resolve()
        if any(item.is_symlink() or item.resolve().parent!=parent for item in files):
            raise APIError('Suppression refusée : fichier de reprise hors du profil actif.')
        removed=0
        for item in files:
            removed+=item.stat().st_size
            item.unlink()
        return removed
    finally:lock.close()


class ImportJournal:
    def __init__(self, path, source_space, target_account):
        if not source_space or not target_account:
            raise APIError('Identité source ou compte Anytwo absent : reprise non sûre.')
        path = Path(path)
        private_dir(path.parent)
        self.lock = exclusive_lock(path.with_suffix('.lock'))
        try:
            private_touch(path)
            for sidecar in journal_files(path):private_touch(sidecar)
            self.db = sqlite3.connect(path, timeout=10)
            self.db.execute('PRAGMA journal_mode=WAL')
            self.db.execute('PRAGMA synchronous=FULL')
            self.db.execute('CREATE TABLE IF NOT EXISTS journal (scope TEXT, kind TEXT, key TEXT, value TEXT, PRIMARY KEY(scope,kind,key))')
            self.db.commit()
            for sidecar in journal_files(path):private_touch(sidecar)
        except (sqlite3.Error,OSError) as exc:
            if hasattr(self,'db'):self.db.close()
            self.lock.close()
            raise APIError('Journal de reprise illisible ou non protégeable : aucune nouvelle copie créée.') from exc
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

    def pending(self):
        """Unresolved creation intents in the current source/destination scope."""
        return sorted((kind[7:], key) for kind, key, value in self.db.execute(
            "SELECT kind,key,value FROM journal WHERE scope=? AND kind LIKE 'create:%'", (self.scope,))
            if json.loads(value).get('state') != 'done')

    def create(self, kind, key, operation, *, verify=None, request=None):
        """Record identity before HTTP; recover an uncertain page/view if verifiable.

        A complete empty lookup allows one immediate retry. A failed, partial or
        ambiguous lookup never does. No extra lookup is made after normal success.
        """
        row = self.get('create:'+kind, key)
        fresh = row is None
        def uncertain():
            return APIError('Résultat de création incertain ('+kind+' / '+str(key)+
                            ') : vérifiez la destination avant une nouvelle tentative.')
        def finish(value):
            self.put('create:'+kind, key, {**row, 'state':'done', 'value':value})
            return value
        if row:
            if row.get('state') == 'done':
                return row['value']
            outcome = verify(row) if verify else None
            if outcome and outcome[0] == 'found':
                return finish(outcome[1])
            if not outcome or outcome[0] != 'absent':
                raise uncertain()
        else:
            row = {'state':'pending', 'at':datetime.now(timezone.utc).isoformat(),
                   'request':request, 'attempts':0}
        # A fresh operation may retry once; a resumed uncertain intent gets one
        # creation after an empty lookup. Never loop indefinitely on timeouts.
        for attempt in range(2 if fresh and verify else 1):
            row = {**row, 'attempts':row.get('attempts',0)+1}
            self.put('create:'+kind, key, row)
            try:
                value = operation()
            except APIError as exc:
                if exc.status in (400,401,403,404,410,422,499) or exc.not_sent:
                    if fresh and attempt == 0:
                        self.forget('create:'+kind, key)
                    raise
                if not verify:
                    raise
                outcome = verify(row)
                if outcome and outcome[0] == 'found':
                    return finish(outcome[1])
                if outcome and outcome[0] == 'absent' and fresh and attempt == 0:
                    continue
                raise uncertain() from exc
            return finish(value)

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
