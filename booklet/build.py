"""Builds booklet/index.html from the chapter files in booklet/chapters/.

Run from anywhere:   python3 booklet/build.py
Edit the chapter files, then run this to refresh index.html.
Page numbers are added automatically, starting at 2 (the cover is page 1).
"""
import pathlib
import re

root = pathlib.Path(__file__).resolve().parent
chapters = sorted((root / "chapters").glob("*.html"))

body = "\n".join(
    f"<!-- {f.name} -->\n" + f.read_text(encoding="utf-8") for f in chapters
)

FOLIO = re.compile(r'<span class="folio"(?: data-title="[^"]*")?></span>')

# 1. Every page ends with a folio placeholder. Number them in document order, starting at 2.
folio_positions = [m.start() for m in FOLIO.finditer(body)]
page_number = {pos: i + 2 for i, pos in enumerate(folio_positions)}

# 2. A data-title anywhere on a page records that page's number (the next folio after it).
refs = {}
for m in re.finditer(r'data-title="([^"]*)"', body):
    following = [fp for fp in folio_positions if fp >= m.start()]
    if following:
        refs[m.group(1)] = page_number[following[0]]

sequence = iter(range(2, 10000))
body = FOLIO.sub(lambda _m: f'<span class="folio">{next(sequence):02d}</span>', body)

# 3. Contents lists: <span class="pg" data-ref="Title"></span> gets that page's number.
def fill_ref(match):
    before, title, after = match.group(1), match.group(2), match.group(3)
    number = f'{refs[title]:02d}' if title in refs else '--'
    return f'<span class="pg"{before}{after}>{number}</span>'

body = re.sub(r'<span class="pg"([^>]*?) data-ref="([^"]*)"([^>]*)></span>', fill_ref, body)
numbered = len(folio_positions)

template = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Boudoir · Investor Relations</title>
<link rel="stylesheet" href="../src/css/design.css">
<link rel="stylesheet" href="css/booklet.css">
</head>
<body class="booklet">
<p class="draft-note">Investor Relations booklet · A4 portrait pages · spreads shown side by side</p>
{BODY}
</body>
</html>
"""

(root / "index.html").write_text(template.replace("{BODY}", body), encoding="utf-8")
print(f"Built index.html from {len(chapters)} files, {numbered} numbered pages.")
unresolved = [t for t in re.findall(r'data-ref="([^"]*)"', body) if t not in refs]
print("Contents references unresolved:", unresolved or "none")
