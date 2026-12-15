"""Bygg en reproducerbar, offlineanpassad ZIP med en fast lista över källor."""
import hashlib
import re
import subprocess
from pathlib import Path
from zipfile import ZipFile, ZipInfo

root = Path(__file__).resolve().parents[1]
subprocess.run(["node", "scripts/export-knowledge.cjs", "--check"], cwd=root, check=True)
data = (root / "llms-full.txt").read_bytes()
lines = data.decode("utf-8").split("\n")
version = next(s for s in lines if s.startswith("Underlagets versions-ID: sha256-"))
headings = [(i, s.lstrip("# ")) for i, s in enumerate(lines, 1)
            if re.match(r"^#{1,3} ", s)]
for title in ("Gemensamma AI-instruktioner", "Ansvarsfriskrivning och användning",
              "Kunskapsdialog", "Granska dokumentation", "Rapportmall", "Kravbibliotek"):
    if not any(h.startswith(title) for _, h in headings):
        raise ValueError(title)
index = ["# Lokal läsordning", version, "Källa https://github.com/davidsenseit/fastighetsautomation",
         "SHA-256 för llms-full.txt " + hashlib.sha256(data).hexdigest(),
         "", "Startrad i llms-full.txt, räknad från 1. Läs till nästa rubrik på samma eller högre nivå.", ""]
index.extend(f"- {i} {lines[i-1]}" for i, _ in headings)
files = {"SKILL.md": (root / "skill/SKILL.md").read_bytes(),
         "LICENSE": (root / "LICENSE").read_bytes(),
         "references/index.md": ("\n".join(index) + "\n").encode(),
         "references/llms-full.txt": data}
if not files["SKILL.md"].startswith(b"---\nname: fastighetsautomation\ndescription: "):
    raise ValueError("Ogiltig skillmetadata")
out = root / "fastighetsautomation.zip"
with ZipFile(out, "w") as archive:
    for name, content in files.items():
        entry = ZipInfo("fastighetsautomation/" + name)
        entry.create_system = 3
        entry.external_attr = 0o100644 << 16
        archive.writestr(entry, content)
with ZipFile(out) as archive:
    if archive.testzip() or any(archive.read("fastighetsautomation/" + k) != v for k, v in files.items()):
        raise ValueError("Felaktig ZIP")
print(version, out.name, hashlib.sha256(out.read_bytes()).hexdigest())
