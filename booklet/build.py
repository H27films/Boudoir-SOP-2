"""Builds the Investor Relations booklet from the chapter files in booklet/chapters/.

  python3 booklet/build.py                       -> writes booklet/preview.html (local preview, not encrypted)
  BOOKLET_PASSWORD=yourpassword python3 booklet/build.py
                                                  -> also writes booklet/investor-locked.js (encrypted)

The website only loads investor-locked.js. The password is never stored in the repo.
"""
import hashlib
import base64
import os
import pathlib
import re
import subprocess
import json
import sys

ITERATIONS = 310000
root = pathlib.Path(__file__).resolve().parent
chapters = sorted((root / "chapters").glob("*.html"))

body = "\n".join(f"<!-- {f.name} -->\n" + f.read_text(encoding="utf-8") for f in chapters)

FOLIO = re.compile(r'<span class="folio"(?: data-title="[^"]*")?></span>')
folio_positions = [m.start() for m in FOLIO.finditer(body)]
page_number = {pos: i + 2 for i, pos in enumerate(folio_positions)}

refs = {}
for m in re.finditer(r'data-title="([^"]*)"', body):
    following = [fp for fp in folio_positions if fp >= m.start()]
    if following:
        refs[m.group(1)] = page_number[following[0]]

sequence = iter(range(2, 10000))
body = FOLIO.sub(lambda _m: f'<span class="folio">{next(sequence):02d}</span>', body)

def fill_ref(match):
    before, title, after = match.group(1), match.group(2), match.group(3)
    number = f"{refs[title]:02d}" if title in refs else "--"
    return f'<span class="pg"{before}{after}>{number}</span>'

body = re.sub(r'<span class="pg"([^>]*?) data-ref="([^"]*)"([^>]*)></span>', fill_ref, body)
unresolved = [t for t in re.findall(r'data-ref="([^"]*)"', body) if t not in refs]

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
html = template.replace("{BODY}", body)
(root / "preview.html").write_text(html, encoding="utf-8")

password = os.environ.get("BOOKLET_PASSWORD", "")
if password:
    salt = os.urandom(16)
    iv = os.urandom(16)
    key = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, ITERATIONS, dklen=32)
    cipher = subprocess.run(
        ["openssl", "enc", "-aes-256-cbc", "-nosalt", "-K", key.hex(), "-iv", iv.hex()],
        input=html.encode("utf-8"), capture_output=True, check=True,
    ).stdout
    payload = {"s": salt.hex(), "i": iv.hex(), "n": ITERATIONS, "d": base64.b64encode(cipher).decode("ascii")}
    (root / "investor-locked.js").write_text(
        "window.INVESTOR_LOCKED = " + json.dumps(payload) + ";\n", encoding="utf-8")
    print("Encrypted booklet written to investor-locked.js")
else:
    print("No BOOKLET_PASSWORD set: skipped investor-locked.js (preview.html is written)")

print(f"Built from {len(chapters)} files, {len(folio_positions)} numbered pages.")
print("Contents references unresolved:", unresolved or "none")
