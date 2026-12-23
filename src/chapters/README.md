# src/chapters

One HTML file per section of the publication. Files are joined in filename order by `scripts/build.py`, which writes `src/index.html`.

| File | Contents | Status |
|---|---|---|
| `00-front-matter.html` | Front cover, contents spread | Done |
| `01-about.html` | Chapter 01: About | Done |
| `02-front-desk.html` | Chapter 02: Front Desk & Client Relations (opener, SOP workflow, 1A to 1H) | Done |
| `03-menu-services.html` | Chapter 03: Menu & Services (opener, 1A to 3B) | In progress |
| `04-…` to `08-…` | Chapters 04 to 08 | Not started |

Rules:
- Each file holds page `<section>` and `<div class="spread">` blocks only. No `<html>`, `<head>` or `<body>` tags.
- Asset paths start with `../assets/`, because the built file sits in `src/`.
- Page folios are written by hand. Keep them in order across files, and update the contents page when a page moves.
- After editing, run `python3 scripts/build.py` from the repo root.
