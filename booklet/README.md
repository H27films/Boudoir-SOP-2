# Investor Relations booklet

Edit the chapter files in `chapters/`, then rebuild:

    python3 booklet/build.py

This writes `index.html`. Open that file in a browser to view the booklet.

- Each file is one chapter. Each `<section class="spread">` is one spread (two A4 pages). Each `<section class="single">` is a single page.
- Page numbers are added automatically. Put `<span class="folio"></span>` on every numbered page.
- Images go in `../assets/`. Paths in chapter files are relative to `booklet/`.
- Styles come from `../src/css/design.css` (the S.O.P. look) and `css/booklet.css` (page size and booklet layout).
- Print from the browser with background graphics on. Each page prints on its own A4 sheet.

Chapters: 00 cover · 01 at a glance · 02 business · 03 market · 04 opportunity · 05 operations · 06 menu and services · 07 financials · 08 risks · 09 appendices · 10 back cover.
