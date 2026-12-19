"""Run existing isolated backend tests with the documented source overlay. No live credentials/data."""
from pathlib import Path
import shutil, subprocess, tarfile, tempfile
with tempfile.TemporaryDirectory(prefix='private-matter-tests-') as temp:
    root=Path(temp).resolve()
    with tarfile.open('projects/private-matter/private-matter-source.tar.gz') as archive:
        for member in archive.getmembers():
            target=(root/member.name).resolve()
            if root not in target.parents or member.issym() or member.islnk(): raise ValueError('Unsafe source archive path')
        archive.extractall(root)
    source=root/'private-matter'
    shutil.copytree('projects/private-matter/current-source',source,dirs_exist_ok=True)
    subprocess.run(['node','--test','tests/cloudflare-backend.test.mjs','tests/cloudflare-media.test.mjs'],cwd=source,check=True)
