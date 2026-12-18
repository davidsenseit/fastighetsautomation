"""Kontrollera två byggen och skapa metadata för distribution."""
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
from zipfile import ZipFile

revision = os.environ["GITHUB_SHA"]
if not re.fullmatch("[0-9a-f]{40}", revision):
    raise ValueError("Ogiltig källrevision")

package = Path("fastighetsautomation.zip")
command = [sys.executable, "scripts/export-skill.py"]
subprocess.run(command, check=True)
first = package.read_bytes()
subprocess.run(command, check=True)
if first != package.read_bytes():
    raise ValueError("Byggena skiljer sig")

with ZipFile(package) as archive:
    expected = ["SKILL.md", "LICENSE", "references/index.md", "references/llms-full.txt"]
    if sorted(archive.namelist()) != sorted("fastighetsautomation/" + p for p in expected):
        raise ValueError("Oväntat filurval")
    index = archive.read("fastighetsautomation/references/index.md").decode()
version = re.search(r"^Underlagets versions-ID: (sha256-[a-f0-9]{16})$", index, re.M)[1]
digest = hashlib.sha256(first).hexdigest()
Path(package.name + ".sha256").write_text(f"{digest}  {package.name}\n")
manifest = dict(version=version, revision=revision, sha256=digest, file=package.name,
                size=len(first), tag="skill-" + revision)
Path("manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
