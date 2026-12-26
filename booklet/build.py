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

counter = [2]

def number(_match):
    value = counter[0]
    counter[0] += 1
    return f'<span class="folio">{value:02d}</span>'

body = re.sub(r'<span class="folio"></span>', number, body)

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
print(f"Built index.html from {len(chapters)} chapters, {counter[0] - 2} numbered pages.")
