# src/chapters

Chapter files in book order. `scripts/build.py` joins them in the order set by its `ORDER` list and writes `src/index.html`.

| File | Contents | Folios |
|---|---|---|
| 00-front-matter.html | Cover | 01 (not printed) |
| contents.html | Contents | 02–03 |
| 00-about.html | About (Chapter 00) | 04–05 |
| section-1.html | Section 1 divider | 06–07 |
| 01-employee-rules.html | Chapter 01: Employee Rules & Policies | 08–19 |
| 02-front-desk.html | Chapter 02: Front Desk & Client Relations | 20–33 |
| 03-inventory-management.html | Chapter 03: Inventory Management | 34–39 |
| 04-pos-cash-handling.html | Chapter 04: Sales & Cash Handling | 40–45 |
| section-2.html | Section 2 divider | 46–47 |
| 05-therapist-standards.html | Chapter 05: Therapist Standards & Hygiene | 48–55 |
| 06-menu-services.html | Chapter 06: Menu & Services | 56–113 |
| 07-back-cover.html | Back cover | 114 (not printed) |

Rules:
- Each file is a fragment: page `<section>` and `<div class="spread">` blocks, plus any `<style>` it needs. No `<html>`, `<head>`, `<body>`, `<meta>`, `<title>` or `<link>` tags.
- Asset paths start with `../assets/`.
- Folios are written by hand. Keep them in book order and update the contents page when a page moves.
- A new file must be added to the ORDER list in `scripts/build.py`.
- After editing, run `python3 scripts/build.py` from the repo root.
