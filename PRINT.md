# PRINT.md — Printing the Boudoir S.O.P.

**Reviewed:** 31 December 2026. Current publication: 114 page sections (112 interior pages, front and back covers).

The base editorial design is built at A5. Final physical trim has not been selected. This guide distinguishes what is implemented from the professional printing workflow still to be built.

## 1. Base design and print sizes

| | A5 design base | A4 | B5 | Custom |
|---|---|---|---|---|
| Dimensions | 148 × 210 mm | 210 × 297 mm | 176 × 250 mm | 210 × 274 mm |
| With proposed 3 mm bleed each side | 154 × 216 mm | 216 × 303 mm | 182 × 256 mm | 216 × 280 mm |
| Layout scale from A5 | 100% | 141.42% | 118.9% | Different aspect ratio |
| Simple PDF size option | Not offered in current menu | Implemented | Implemented | Disabled / coming soon |
| Printer PDF | Not implemented | Not implemented | Not implemented | Not implemented |

A4 and B5 are proportionate enlargements of the A5 design, using print zoom factors 1.4142 and 1.189 in `src/js/printing.js`. Typography, margins, images and spacing scale together; the book stays at 114 pages if export works as intended. Small differences in aspect ratio may leave minimal extra space. The custom trim needs its own layout rather than stretching the book.

For example, 9 pt base body text becomes approximately 10.7 pt at B5 and 12.7 pt at A4. A 20 mm base inner margin becomes approximately 23.8 mm at B5 and 28.3 mm at A4. These are design values, not confirmed printer tolerances.

## 2. Current export interface

Open the website hamburger menu → **Documents → Export**.

- Size: A4 (default) or B5. Custom 210 × 274 mm is disabled.
- Type: Simple PDF; Printer PDF is disabled.
- Colour: choose Pure White (`#FFFFFF`), Soft White (`#FCFBFA`), Natural White (`#F8F7F4`) or Current Ivory (`#F4F2EE`, default). The selection changes the shared paper colour on screen and in Simple PDF. It is remembered where browser storage is available; use real printer paper samples to choose stock. Printer PDF will omit artificial paper colour.
- Click **Save PDF** and choose Save as PDF in the browser's print window.
- `src/js/printing.js` injects the selected `@page` size, zero margin and scale, prepares the Scroll Edition images for printing, and calls the browser print dialog. Reader UI, duplicated editions and screen backdrops are intended to be excluded.
- Simple PDF includes the selected page background and both covers. It is for reading, office printing and layout proofs, not a press-ready deliverable.

The **Documents → Binding** gallery is implemented and provides visual examples of binding styles and sizes. It does not choose or configure the actual production binding. The separate Investor Relations document is not part of the SOP PDF.

## 3. Two kinds of PDF

| | Simple PDF (implemented) | Printer PDF (planned) |
|---|---|---|
| Purpose | Reading, sharing, proofing, office print | Professional print company |
| Method | Browser print window | Vivliostyle or approved paginated export pipeline |
| Page order | Intended single pages including covers | Interior single pages in reading order, plus separate cover file |
| Bleed/crop marks | No | As specified by printer |
| Page/cover background | Selected paper colour as on screen | No artificial background colour; stock supplies the colour |
| Colour | Browser/RGB | Printer-specified colour profile and PDF standard |
| Cover | Included in PDF | Separate printer template for back, spine (if applicable) and front |

### Background colour rule for professional output

The intended Printer PDF has no background colour for the interior, front cover, back cover and spine. Choose appropriate ivory paper and cream cover material with the printer. Text, illustrations and pictures still print. Screen marble and plaster surfaces must not appear.

The About floor plan now uses `floor-plan-01-transparent-2x.png`, so the previous instruction to create a transparent floor plan is fulfilled. Check it on a physical proof, alongside cutout illustrations and the current cover photograph: rectangular images with their own cream/white background may not match the physical stock.

## 4. Page count and binding

- 114 page sections: front cover (1), 112 interior pages (positions 2–113), back cover (114).
- 56 interior facing spreads, equivalent to 56 double-sided interior leaves.
- 112 interior pages are already divisible by four; do not insert blanks automatically. Confirm signature size, endpapers, extra blanks and page-count requirements with the printer.
- Export interior pages individually, not as facing spreads. Cover treatment, spine and endpapers depend on the selected binding.
- Binding is undecided. Previous project notes refer to hardcover/casebound, while the standalone spine preview is for perfect binding. Wire-O may also be considered using the binding gallery. Do not treat any preview as the committed specification.
- `src/chapters/spine-preview.html` is drawn at 250 mm height for B5, not all sizes. Final spine width (if applicable), height, hinge or wire allowance and cover dimensions must come from the printer's template, stock thickness and final page count.

## 5. Image quality and print sizing

Target **300 effective PPI (commonly called DPI)** at the final printed placement. Enlarging the book preserves vector/text sharpness but reduces raster effective resolution: a photo at 300 PPI at the A5 placement becomes about 252 PPI at B5 or 212 PPI at A4 with no extra source pixels.

As a guide, a typical full-height service photo (111 × 164 mm at the A5 design size) needs roughly these minimum cropped pixel dimensions at 300 PPI:

| A5 base | B5 scaled | A4 scaled |
|---|---|---|
| 1,311 × 1,938 px | 1,559 × 2,304 px | 1,855 × 2,740 px |

These are approximate targets for the visible frame, not blanket image dimensions; source aspect ratio, crop and bleed may require additional pixels. Assess actual usable detail, not just metadata or upscaled dimensions. Audit all placed raster assets against their real printed sizes. Pay particular attention to photographs, pen sketches, watercolours, and transparent diagrams.

The historical DPI warnings for the cover and Pure Serenity Rituals (Hand) images predate replacements; the old numbers are not verified for the current files. The current cover uses `front-cover-hands-square-01.jpeg`; service 2A uses `hands-2a-new.jpeg`. Recalculate effective PPI for these and all other placed assets. No new resolution audit or rendered print proof was performed in this documentation update.

## 6. Professional export requirements (not yet implemented)

- Choose final trim, binding and printer specifications before building the press-ready export.
- Export single interior pages in correct reading order, at the agreed trim size; add bleed/crop marks only as requested.
- Mirror inner/outer margins and retain necessary safety/hinge allowances. The shared A5 design uses 18 mm top, 20 mm bottom and inner, 17 mm outer margins; larger sizes enlarge these proportionately.
- Create the separate cover file from the printer's template (back, spine where applicable, front).
- Embed fonts, verify raster resolution and printer-required colour/profile settings.
- Ensure backgrounds, folios, page breaks, image crops and every page match the approved content.
- [Vivliostyle](https://vivliostyle.org/) is the planned paginated HTML/CSS export tool. Its press-ready/PDF/X route requires additional setup and should be chosen only if it matches printer requirements; it is not part of the current application dependencies.

## 7. Source management and outstanding checks

The source is the individual HTML chapter files under `src/chapters/`, supported by `src/css/` and components. The assembled `src/index.html` currently contains all 114 pages. The browser export uses that assembled publication; generated PDFs belong in `output/` or other approved delivery locations, not as editable masters.

The existing build script's default filename selection would omit three included non-numeric fragments and misorder front matter. **Do not overwrite the current index by rebuilding before reconciling the assembly order** documented in [DESIGN.md](DESIGN.md). The chapter contents also contains stale service page references; these are separate implementation fixes, not part of this documentation update.

Before production validate the actual exported PDF: correct page count and order, exact trim, no accidental blank sheets, no clipped/overflowing content, both covers where intended for Simple PDF, no background/UI in the professional version, image quality, embedded fonts, and printer requirements. Inspect at physical size and obtain a proof.

## 8. Ask the printer

1. Recommended trim: A4, B5 or 210 × 274 mm (or another agreed size)?
2. Binding type and required binding allowance, margin and endpaper construction?
3. Bleed, crop marks, safety area, cover template and spine width (if applicable)?
4. PDF standard, colour profile, ink/background rules and required resolution?
5. Ivory paper and cream cover stock options, weight, thickness and printed samples?
6. Signature/page-count multiple and any additional blank or endpaper requirements?
7. Physical proof and approval process?

## 9. Remaining work

1. Confirm final size, binding and paper.
2. Reconcile the build with the current assembled publication before regeneration.
3. Verify existing A4/B5 Simple PDF exports on the current 114-page book.
4. Audit images and address insufficient effective resolution.
5. Implement Printer PDF for the chosen size and separate cover; verify with the printer.
6. Enable the professional export option when the validated PDF is available.
7. Design a custom-size layout only if that format is selected.
