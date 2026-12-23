# DESIGN.md: BOUDOIR S.O.P. 2026

This file is the single reference for how the publication looks. Every page uses the tokens and templates in `src/css/design.css`. Change values there, not on individual pages.

Reference: the Cereal magazine look, quiet and editorial, with large open pages, small spaced labels and very few rules.

---

## 1. Format

| Item | Value |
|---|---|
| Trim size | 148 × 210 mm (A5 portrait) |
| Bleed | 3 mm each side (provisional until the printer confirms) |
| Binding | Gutter (left and right pages are mirrored) |
| Pages | Front cover is a single page. Interior pages are read as facing spreads. |
| Page count | Set by content, not fixed |

### Mirrored margins

| Margin | Value |
|---|---|
| Top | 18 mm |
| Bottom | 20 mm |
| Inner (gutter) | 20 mm |
| Outer | 17 mm |

Left (even) pages carry the inner margin on the right. Right (odd) pages carry it on the left. In the CSS these are `.page--left` and `.page--right`.

Print rule: `@page { size: 148mm 210mm; margin: 0; }`.

---

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `--paper` | #F4F2EE | Page background |
| `--ink` | #22211F | Main text |
| `--muted` | #66635D | Labels, folios, secondary text |
| `--rule` | #C8C4BC | Hairlines, 0.6 pt |
| `--desk` | #E6E3DC | Screen preview background only, never printed |

No other colours are used in the print layout. Colour comes from the photographs and illustrations. The badge is the only dark element. On screen only, the **Flipbook Edition** sits on a generated pale Carrara marble backdrop and the **Spread Overview** sits on a pale dove-grey limewash plaster backdrop (never printed).

---

## 3. Typography

| Role | Family | Weights | Style |
|---|---|---|---|
| Masthead, chapter numerals, large titles | Cormorant Garamond | 300 Light, 400, 500 | Roman, uppercase tracked for the masthead |
| Body, lede, pull-quotes | Crimson Pro | 300 Light, 400 | Italic for lede, quotes, and reminders |
| Labels, eyebrows, folios, table labels | Inter | 400, 500 | Uppercase, tracked 0.16–0.22em, small size |
| Oversized menu service codes (`1A`–`3B`) | Imbue (`--fnum`) | Variable `100–900` (`opsz 100`, `wght 580`) | Tall condensed Didone, right-aligned and bottom-cropped |

Type scale (print):

| Token | Size | Use |
|---|---|---|
| Cover title | 58 pt | "S.O.P." |
| Masthead | 13 pt, tracked 0.42em | "BOUDOIR" on the cover |
| Chapter numeral | 44 pt (contents and openers 64 pt) | "01" |
| Menu intro code | 76 pt / line-height 1 (`--fnum`) | "1A"–"3B", cropped gently along the price table rule |
| Page title | 26–38 pt | "About", "Contents" |
| Service title (intro) | 16.5 pt / 1.16 | Treatment name beside oversized code (`.svc-name`) |
| Lede | 11.5 pt italic | Opening sentence |
| Body | 9 pt / 1.45 | Running text |
| Subheading label | 6.5 pt uppercase, tracked | "NAIL SALON SERVICES" |
| Table | 8.6 pt body, labels 6.5 pt | Outlet profile |
| Folio | 7 pt | Page numbers |

All fonts are embedded locally from `assets/fonts/` (including `Imbue-VariableFont_opsz,wght.ttf`). Do not rely on installed system fonts.

---

## 4. Images and decoration

### Photographs and illustrations
- Images sit inside the margins unless a page is explicitly approved for full bleed.
- No captions, credits or text under images. Text under an image is not used.
- Watercolour illustrations with a paper background are cut out to transparency, so they sit directly on the page (see `salon-main-area-watercolour-01-cutout.png`).
- Floor plans keep their own white ground and sit on the paper.

### Line flower (`flower-line-01.png`)
- Used as a single decorative sprig on the contents page (bottom-left) and the About spread (bottom-right, mirrored).
- Blended with `mix-blend-mode: multiply`, so its background disappears.
- Size: 46 mm wide. Placed to bleed off the page edge and kept clear of any text or drawing.

### Outlet badge (`boudoir-about-badge-01.jpg`)
- Sits beside the Outlet Profile table on the About page, top-aligned with the Company row.
- 31 mm square. Never enlarged past this size on the About page.

---

## 5. Page templates

| Class | Used for | Notes |
|---|---|---|
| `.page--cover` | Front cover | Masthead, large title, subtitle, photograph filling the lower page. No index or contents. |
| `.page--left` / `.page--right` | Any page with mirrored margins | Use with the templates below |
| `.spread` | Two facing pages | Screen preview only shows them side by side |
| Contents spread | Left: contents list. Right: watercolour | The contents list is numbered with Roman numerals, with page numbers on the right |
| About spread | Left: chapter information and outlet profile. Right: floor plan | Chapter numeral and title first, then the lede, body, and outlet table with badge |
| `.page--chapter` | Chapter opener | Numeral, title, lede, and a mini-contents list of that chapter's procedures. Image sits below the mini-contents, fixed at 44 mm, inside the margins. |
| `.page--framed` | Standard photograph page | Image inside the margins |
| `.page--bleed` | Full-bleed image | Only when approved for a specific page |
| `.page--procedure` / `.page--detail` | Service procedure spread (e.g. 1A) | Left: code, title, cost/area/duration strip, pull-quote, numbered steps. Right: image, Finished When, Station Setup list. |

### Contents list rules
- Roman numeral, title in Cormorant Garamond, page number in Inter on the right.
- Each row has a hairline below it. No box around the list.

### Outlet profile rules
- Label column is uppercase Inter. Value column is Crimson Pro.
- Rows: Company, Outlet, Address, Phone / WhatsApp, Email, SSM No.
- The "SSM No" row is part of the table, not a separate line.

### Screen reader shell (never printed)
Styled in `src/css/reader.css` and driven by `src/js/reader.js`. Hidden under `@media print` so printing/PDF export contains pure publication pages only.
- **Top edition hero (`#edition-hero`)**: Asymmetric layered editorial collage showing authentic imagery from the book at rest — the exact front cover, `hand-spa-water-01.jpg`, a large transparent-background `floor-plan-01-transparent.png` illustration tucked behind the left frames (no box or background fill), and a floating `pedicure-treatment-01.jpg` accent — paired with stacked display title **S.O.P.** / **2026**, right-aligned **41 PAGES** footer, and three unboxed edition links separated by hairlines. Hovering the front cover (or *01 Scroll Edition*) enlarges it into an animated continuous vertical scroll preview; hovering *03 Spread Overview* enlarges that same cover frame into an animated limewash-plaster spread stack; hovering the hand-spa photo (or *02 Flipbook Edition*) enlarges it into a 3D marble flipbook preview. A dedicated phone-only layout (`max-width: 640px`) keeps a larger **Boudoir** masthead at top, a compact right-edge *Scroll / Flip / Spread* rail, scaled collage visuals, and **S.O.P. / 2026** anchored at the bottom.
- **Sticky minimal top bar (`#reader-bar`)**: Appears once scrolled past the hero with `Boudoir`, single-line links (`Scroll`, `Flipbook`, `Overview`, `Top`), and `Print`.
- **01 · Scroll Edition (`#scroll-edition`)**: Original full-scale continuous vertical spreads with quiet section label only (no subtitle text).
- **02 · Flipbook Edition (`#flipbook-edition`)**: All 41 pages cloned at native A5 scale as double-sided 3D flipping leaves over a pale Carrara marble tabletop, with dynamic turn/cast shadows, stacked fore-edge paper thickness, center spine/gutter shadow, soft borderless circular side arrows, hairline progress scrubber, keyboard arrows, touch swipe, and chapter quick-jump links.
- **03 · Spread Overview (`#overview-edition`)**: Zoomed-out vertical stack of the front cover and all 20 opened double-page spreads on a sticky pale dove-grey limewash plaster surface, each rendered with realistic book shadows, stacked paper edges, and center gutter crease. Clicking any spread opens it directly in the Flipbook Edition.

---

## 6. Editorial rules

- Keep the original SOP wording, prices and `[CONFIRM]` / TBC markers.
- Do not print green notes or `((...))` working notes.
- Where a procedure appears twice in the source, use the EDIT STEPS / EDIT TOOLS version.
- Spelling corrections in the source are applied (e.g. "feet", "WhatsApp").
- Typographic quotes (“ ” ’) in running text. Straight quotes in code only.
- Front cover carries no contents list.

---

## 7. Folder and file rules

| Path | Holds |
|---|---|
| `src/index.html` | Assembled 41-page publication output (generated by `npm run build` — do not edit by hand) |
| `src/components/` | `head.html` and `foot.html` wrapping the chapters with the screen reader shell |
| `src/chapters/` | Chapter HTML files in sequence (`00-front-matter.html` to `03-menu-services.html`) |
| `src/css/design.css` | Print tokens, font-face declarations, and A5 page templates |
| `src/css/reader.css` | Screen-only edition hero, sticky bar, marble flipbook, plaster overview, and `@media print` rules |
| `src/js/reader.js` | Smooth eased scrolling, 3D flipbook engine, overview builder, and hero hover spotlights |
| `src/assets/images/` | Generated screen-only tabletop backdrops (marble & dove-grey limewash plaster) |
| `assets/photography/` | Photographs for the publication and subtle hero cover accent; originals kept unchanged |
| `assets/illustrations/` | Watercolours, cutouts, floor plan, line flower |
| `assets/logos/` | Badge and logo files |
| `assets/fonts/` | Embedded local font files (`Cormorant Garamond`, `Crimson Pro`, `Inter`, `Imbue`) and licences |
| `scripts/build.js` | Node.js assembly script invoked by `npm run build` and automatically on `server.js` startup (`scripts/build.py` retained as equivalent) |
| `server.js` | Express server serving the publication on port 3000 with fresh build on boot and `no-store` caching on `/` |

Asset names are lowercase, hyphenated, and end in a two-digit number (for example `front-cover-hands-01.jpg`).

---

## 8. Still to decide

1. Confirm trim size (148 × 210 mm) and bleed (3 mm) with the printer.
2. Choose whether the About page also gets a flower (currently only the contents page and the About floor plan page have one).
3. Decide whether menu intro pages (`1A`–`3B`) will receive a subtle botanical flower ornament (deferred until the oversized `Imbue` code treatment is finalised).
4. Add remaining Chapter 03 services (Menus 4–8) and Chapters 04–05 (`Inventory Management`, `POS & Cash Handling`).
