"""
Build src/index.html from the chapter files.

Run from the repo root:   python3 scripts/build.py

Order of assembly:
  src/components/head.html        (page head, styles)
  src/chapters/*.html             (in the ORDER list below)
  src/components/foot.html        (closing tags)

Edit the chapter files in src/chapters/, then run this script.
Do not edit src/index.html by hand: it is overwritten on every build.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"

head = (SRC / "components" / "head.html").read_text(encoding="utf-8")
foot = (SRC / "components" / "foot.html").read_text(encoding="utf-8")

ORDER = [
    "00-front-matter.html",
    "contents.html",
    "00-about.html",
    "section-1.html",
    "01-employee-rules.html",
    "02-front-desk.html",
    "03-inventory-management.html",
    "04-pos-cash-handling.html",
    "section-2.html",
    "05-therapist-standards.html",
    "06-menu-services.html",
    "06z-index.html",
    "07-back-cover.html",
]

chapter_files = [SRC / "chapters" / n for n in ORDER]

parts = [head]
for p in chapter_files:
    parts.append(f"\n<!-- ===== {p.name} ===== -->\n")
    parts.append(p.read_text(encoding="utf-8").strip() + "\n")
parts.append(foot)

out = SRC / "index.html"
out.write_text("".join(parts), encoding="utf-8")
print(f"Built {out.relative_to(ROOT)} from {len(chapter_files)} chapter files:")
for p in chapter_files:
    print("  -", p.name)
