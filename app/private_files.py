"""Private profile files; POSIX modes are set before any content is written."""
import os
from pathlib import Path
import tempfile

POSIX = os.name != 'nt'


def private_dir(path):
    path=Path(path)
    path.mkdir(mode=0o700,parents=True,exist_ok=True)
    if POSIX:os.chmod(path,0o700)
    return path


def private_touch(path):
    """Protect an existing file or create an empty one before SQLite opens it."""
    path=Path(path)
    if path.is_symlink():raise OSError('Sensitive file must not be a symbolic link')
    flags=os.O_CREAT|os.O_RDWR|getattr(os,'O_NOFOLLOW',0)
    fd=os.open(path,flags,0o600)
    try:
        if POSIX:os.fchmod(fd,0o600)
    finally:os.close(fd)
    return path


def _write(fd,text):
    with os.fdopen(fd,'w',encoding='utf-8') as stream:
        if POSIX:os.fchmod(stream.fileno(),0o600)
        stream.write(text);stream.flush();os.fsync(stream.fileno())


def write_private_text(path,text):
    """Replace atomically using a fresh private temporary file, never a shared .tmp."""
    path=Path(path);private_dir(path.parent)
    fd,name=tempfile.mkstemp(prefix='.'+path.name+'.',suffix='.tmp',dir=path.parent)
    temporary=Path(name)
    try:
        _write(fd,text)
        temporary.replace(path)
    finally:
        temporary.unlink(missing_ok=True)
    return path


def create_private_text(path,text):
    """Exclusive creation used by one-time settings migration."""
    path=Path(path);private_dir(path.parent)
    fd=os.open(path,os.O_CREAT|os.O_EXCL|os.O_WRONLY,0o600)
    try:_write(fd,text)
    except BaseException:
        path.unlink(missing_ok=True)
        raise
    return path
