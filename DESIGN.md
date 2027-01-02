# DESIGN.md: BOUDOIR S.O.P. 2027

**Reviewed:** 30 December 2026 — current 114-page publication.

A print-first, quiet editorial publication inspired by Cereal magazine: generous space, restrained typography, photographs and illustrations, and minimal rules. Preserve the existing approved book design.

The individual chapter HTML, assembled index and active CSS are the reference for the implemented layout. This document records that layout and its design rules; it is not a substitute for inspecting the source. See [PRINT.md](PRINT.md) for export and printer requirements.

## 1. Format and dimensions

| Item | Current specification |
|---|---|
| Base HTML/CSS page | A5 portrait, 148 × 210 mm |
| Physical print sizes | A4 (210 × 297 mm) or B5 (176 × 250 mm) via Simple PDF; custom 210 × 274 mm planned |
| Final physical trim and binding | Not yet selected; confirm with printer |
| Bleed | 3 mm each side proposed for professional output, subject to printer |
| Page arrangement | Front cover; 56 facing interior spreads; back cover |
| Current page count | 114 total: 112 interior pages plus two covers |

A5 is the **design coordinate system**, not a final print-size commitment. The A4 and B5 Simple PDF exports scale the entire existing layout by 1.4142 and 1.189 respectively. The custom size has different proportions and requires layout work. Page count remains unchanged for proportional exports.

### Mirrored margins at base size

| Margin | A5 base |
|---|---|
| Top | 18 mm |
| Bottom | 20 mm |
| Inner (gutter) | 20 mm |
| Outer | 17 mm |

The shared classes are `.page.left` (inner margin on the right) and `.page.right` (inner margin on the left). Specific templates may override these values. A4 and B5 exports enlarge the margins along with the rest of the page. Final binding allowance depends on printer and binding choice.

## 2. Current publication structure

| Pages | Section | Source in `src/chapters/` |
|---|---|---|
| 1 | Front cover | `00-front-matter.html` |
| 2–3 | Contents | `contents.html` |
| 4–5 | About (Chapter 00) | `00-about.html` |
| 6–7 | Section 1: Salon Operations & Policies | `section-1.html` |
| 8–19 | I. Employee Rules & Policies | `01-employee-rules.html` |
| 20–33 | II. Front Desk & Client Relations | `02-front-desk.html` |
| 34–39 | III. Inventory Management | `03-inventory-management.html` |
| 40–45 | IV. Sales & Cash Handling | `04-pos-cash-handling.html` |
| 46–47 | Section 2: Therapist Manual | `section-2.html` |
| 48–55 | V. Therapist Standards & Hygiene | `05-therapist-standards.html` |
| 56–113 | VI. Menu & Services | `06-menu-services.html` |
| 114 | Back cover | `07-back-cover.html` |

Page numbers above are positions in the current assembled book. Both covers and both section-divider spreads are unnumbered on the printed page. Other pages use the centred `.folio` where present. Page references must be checked whenever content changes; 114 is the current count, not a fixed requirement for future editions.

## 3. Colour

| Token | Hex | Use |
|---|---|---|
| `--paper` | #F4F2EE | Page background for screen and Simple PDF |
| `--ink` | #22211F | Main text |
| `--muted` | #66635D | Labels, folios, secondary text |
| `--rule` | #C8C4BC | Hairlines, typically 0.6 pt |
| `--desk` | #E6E3DC | Screen preview background only |

The palette stays restrained. Photographs, illustrations, diagram fills and subtle callouts provide additional colour where needed. The professional Printer PDF is intended to omit page and cover background colour so the physical stock supplies the ivory/cream tone; that export is not yet implemented. Marble and limewash backdrops are screen-only.

## 4. Typography

| Role | Family | Weights / treatment |
|---|---|---|
| Masthead, chapter numerals, large titles | Cormorant Garamond | Light/regular; spaced masthead |
| Body, lede, pull-quotes | Crimson Pro | Regular body; italic ledes and reminders |
| Labels, eyebrows, folios, table labels | Inter | 400/500; tracked uppercase labels |
| Oversized service codes and section numerals | Imbue (`--fnum`) | Variable; optical size 100, weight 580 in the display styles |

Base-size type scale (also enlarged by the Simple PDF export):

| Element | Size |
|---|---|
| Cover title | 58 pt |
| Masthead | 13 pt, tracked 0.42em |
| Contents title | 38 pt |
| Contents chapter titles | 16 pt (local override) |
| Chapter numeral | 44 pt |
| Chapter title | 26 pt |
| Section divider numeral | 130 pt |
| Section divider title | 30 pt |
| Menu intro code | 76 pt / line-height 1, bottom-cropped |
| Service intro title | 16.5 pt / 1.16 |
| Service detail heading | 17 pt |
| Lede | 11.5 pt italic |
| Body | 9 pt / 1.45 |
| Subheading / eyebrow | 6.5 pt uppercase, tracked |
| Table | 8.6 pt body; 6.5 pt labels |
| Folio | 7 pt |

Use locally bundled font files from `assets/fonts/`; do not rely on installed system fonts. Specific dense procedural tables and diagrams have their own styles; follow the actual chapter templates, not a blanket font-size change.

## 5. Images and decoration

- Pictures are normally inside the margins, without a border, caption or separate background box. Full bleed needs specific approval.
- Standard `.photo-page img` is 100% of the content width (normally 111 mm at A5), 150 mm high, `object-fit: contain`, with a 6 mm top margin.
- The current full-height service photographs generally override this to **164 mm high with `object-fit: cover`**. Respect the intended crop and check the subject remains visible at the frame edges. The menu opener uses the standard image template.
- The actual cover uses `front-cover-hands-square-01.jpeg`. The standard cover image frame is 116 mm high with `object-fit: cover` and `object-position: 50% 45%`.
- The Contents illustration is `contents-sketch-02.png` (treatment-room pen sketch).
- About uses `floor-plan-01-transparent-2x.png`, at 95.83 × 114.08 mm with a local position adjustment. Preserve transparency so the stock colour shows through.
- Cut out suitable watercolours to transparency with soft/feathered edges; do not introduce hard paper rectangles. Examples are the front desk, inventory management and cash management illustrations.
- Keep original photographs unchanged, save edited variants separately, use descriptive lower-case hyphenated filenames with a numbered suffix where practicable, and store assets locally in the repository. Existing legacy filenames do not need to be renamed.
- Aim for 300 effective pixels per inch at the chosen physical print size; verify actual image dimensions, scaling and crop. See PRINT.md. Do not assume that setting DPI metadata or enlarging an image creates real detail.

### Line flower and badge

- `flower-line-01.png` is an occasional decorative sprig on the Contents illustration, About floor-plan page, chapter openers and selected pages. The standard width is 46 mm; selected placements use different sizes, such as 22 mm on the Menu & Services opener.
- It uses `mix-blend-mode: multiply` and may be mirrored and positioned off the page edge. Keep clear of text and diagrams.
- The outlet badge `boudoir-about-badge-01.jpg` is 31 mm square, aligned beside the About outlet profile. Do not enlarge it on that spread.

## 6. Page templates and operational layout

| Template / actual classes | Current use |
|---|---|
| `.single.page.cover` | Front cover: masthead, title, subtitle, image and footer; no contents list |
| `.single.page.cover.back-cover` | Back cover: restrained introduction, rule and footer, no printed folio |
| `.spread` with `.page.left` / `.page.right` | Facing pages with mirrored margins |
| `.contents` and `.photo-page` | Contents list left, pen sketch right |
| About and `.plan` | Outlet profile and badge left, transparent floor plan right |
| `.sec-left`, `.sec-kicker`, `.sec-title`, `.sec-list` | Unnumbered divider spreads for Sections 1 and 2; large Imbue numeral on left and chapter list on right |
| Chapter opener | Chapter label, numeral, title, lede and local contents; facing illustrations where implemented |
| `.photo-page` | Framed photographs and illustrations |
| `.ed`, `.ed.steps`, `.ref`, `.wf` | Tables, numbered procedures, reference data and SVG workflow diagrams |
| `.svc-hero`, `.svc-name`, `.svc-code`, `.fdesk`, `.st` | Menu service introduction and procedure styles |
| `.tsteps` | Horizontal treatment-step overview; numbered circles and labels |

### Contents and About

- Contents: Roman chapter numbers, Cormorant titles and Inter page references. The current Contents page groups chapters I–IV and V–VI, with horizontal rules separating groups rather than between each row.
- Keep the About profile labels in Inter uppercase and values in Crimson Pro. Rows: Company, Outlet, Address, Phone / WhatsApp, Email, SSM No. The SSM row remains within the table.

### Chapter VI — Menu & Services

- Current opener: pp. 56–57, followed by services pp. 58–113. The current service codes are 1A, 1B, 2A, 2B, 3A, 3B, 4A, 4B, 5A, 5B, 5C, 6A, 6B, 7A, 7B, 8A and 8B.
- Standard service layout: introduction (code, title, cost/area/duration, description, front desk, typical results and finished when as applicable), facing picture, then a Step by Step and Products & Tools spread.
- The oversized code uses Imbue at 76 pt, right-aligned with its feet cropped by the price-table rule. Preserve clearance between code and service name (maximum title width 74 mm in shared CSS).
- Short services may use one spread, with introduction on the left and procedures and products/tools combined on the right, or step content on both pages if required. Longer services such as 6B have additional procedure spreads.
- Preserve service-specific table layout, step grouping, subtle separators, alignment and horizontal Treatment Steps diagrams where present. Do not impose an image on every service or change approved pagination just for uniformity.
- `DESIGN-MENU.md` contains useful detailed historical layout rules, but its chapter number, page references, image guidance and coverage are partly outdated. Use current source and this document for the current version.

## 7. Website reader (not printed)

- `#edition-hero`: editorial collage with `front-cover-hands-01.jpg` (distinct from the current printed cover image), `hand-spa-water-01.jpg`, and transparent `floor-plan-01-hero-transparent.png`; three edition controls, stacked S.O.P. / 2027 title, metadata and dynamic page count. The prior floating pedicure accent is no longer in the hero markup.
- Sticky reader bar: Boudoir, Scroll, Flipbook, Overview, Top and hamburger menu. The full-screen chapter menu provides chapter jumps and edition actions including Print.
- Scroll Edition: continuous full-scale publication spreads; the source for browser printing.
- Flipbook Edition: 114 pages represented by 57 digital double-sided leaves on pale Carrara marble; page-turn and binding shadows, paper stacks, arrows, scrubber, keyboard/touch controls, chapter jumps and back cover.
- Spread Overview: both covers in the top row followed by 56 interior spreads on pale limewash plaster; clicking a spread opens it in Flipbook.
- Documents menu: Export, Binding and Investor Relations. Export offers A4/B5 Simple PDF; Binding is a reference-image gallery, not a final binding selection. Investor Relations opens a separate password-gated booklet and is not part of the SOP page count.
- All three editions share the same publication content. Keep screen-only controls, backgrounds and duplicated reader views out of print.

## 8. Editorial and file rules

- Preserve approved SOP wording, terminology, prices, timings and content. Do not invent missing values. Keep unresolved questions in working documentation, and do not introduce notes or markers into the printed book without approval.
- Use EDIT STEPS / EDIT TOOLS versions where the source provides a corrected duplicate. Do not print green notes or `((...))` working notes.
- Use typographic quotation marks in editorial text.
- Make targeted changes to chapter files and reusable styles instead of editing the generated index or refactoring unrelated pages. Keep content accurate and inspect the resulting page and facing spread.

| Path | Role |
|---|---|
| `src/index.html` | Current assembled 114-page publication; generated output, not primary editable content |
| `src/chapters/` | Individual publication HTML fragments (actual assembly order in section 2); standalone spine preview is not an interior page |
| `src/components/head.html`, `foot.html` | Publication wrapper, reader hero/navigation and edition markup |
| `src/css/design.css` | Shared page tokens, fonts and templates |
| `src/css/reader.css` | Reader visuals, responsive layouts and print hiding rules |
| `src/css/printing.css`, `src/js/printing.js` | Documents menu, export and binding views, print scaling |
| `src/js/reader.js` | Screen reader, navigation, page count, flipbook and overview |
| `assets/photography/`, `assets/illustrations/`, `assets/logos/`, `assets/fonts/` | Publication assets, original files and variants |
| `assets/photography/binding/` | Binding reference imagery |
| `src/assets/images/` | Generated screen-specific assets including marble and limewash backgrounds |
| `scripts/build.js`, `scripts/build.py` | Assembly scripts; see caveat below |
| `server.js` | Express server |
| `output/` | Generated deliverables |
| `NUR-YADI.md` | Future separate branch publication brief; not an instruction to change Boudoir now |

## 9. Outstanding decisions and implementation checks

- Confirm final physical trim, binding, bleed, cover stock and paper with the printer; see PRINT.md.
- Re-audit effective image resolution and print proofs using the current assets at the selected size.
- The current index and its 12 included chapter fragments agree, but the Node build script currently selects only two-digit-prefixed HTML filenames in sort order. This would omit `contents.html`, `section-1.html` and `section-2.html` and misorder front matter. Before regenerating or changing pagination, reconcile the assembly with section 2 and check any alternate build script. Do not rebuild over the current index until this has been resolved.
- The menu chapter's local contents still has old page references and a Menu 9 entry while the actual Creative Bar page uses code 8B; confirm intended numbering and correct references separately. Some menu comments also retain historical page ranges.
- The initial flipbook status markup still contains 87 while runtime JavaScript uses the actual count. Verify navigation, folios, and all edition counts after any future build.
- These are documented discrepancies, not changes made to the live publication.
