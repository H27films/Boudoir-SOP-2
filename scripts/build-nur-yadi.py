#!/usr/bin/env python3
"""Assemble only the Nur Yadi edition; run from any directory."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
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
    "06-massage-services.html",
    "06z-index.html",
    "07-back-cover.html"
]

def read(path):
    return path.read_text(encoding="utf-8")

body = "\n".join(
    f"<!-- ===== {name} ===== -->\n" + read(SRC / "chapters-nur-yadi" / name)
    for name in ORDER
)
page = read(SRC / "components" / "nur-yadi-head.html") + body + read(SRC / "components" / "nur-yadi-foot.html")
(SRC / "nur-yadi.html").write_text(page, encoding="utf-8")
print("Built src/nur-yadi.html")
