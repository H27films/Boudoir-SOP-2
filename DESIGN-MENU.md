# DESIGN-MENU.md: Menu & Services pages (Chapter 03)

This file is the layout reference for every menu service page in Chapter 03 (Menus 1 to 8). It extends `DESIGN.md`. Colours, fonts, margins and folios come from `DESIGN.md` and `src/css/design.css`. Where this file and `DESIGN.md` disagree, this file governs menu pages only.

Reference build: `src/index.html`, pages 16 to 41 (chapter opener, then Menus 1A–3B).

---

## 1. Page basics

| Item | Value |
|---|---|
| Trim | A5, 148 × 210 mm |
| Margins | As `DESIGN.md`: top 18, bottom 20, inner 20, outer 17 mm |
| Left (even) pages | `.page left`, inner margin on the right |
| Right (odd) pages | `.page right`, inner margin on the left |
| Page numbers | Follow the book. Menu pages sit after the Front Desk section, and the chapter opener starts on page 16 (left). Folio is `<p class="folio">` on every page, Inter 7pt, centred at the foot |
| Running label | `Chapter 03 · Menu & Services` as `eyebrow`, top of every page except the chapter opener |

Every service starts on a new spread. Facing pages are a unit: a spread is one `<div class="spread">`.

---

## 2. Chapter opener (Chapter 03)

Spread: left page is information, right page is the picture.

Left page, top to bottom:

1. `eyebrow`: `Chapter 03`
2. `ch-num`: `03`, Cormorant Light 44pt
3. `ch-title`: `Menu & Services`, Cormorant 26pt
4. `lede`: the chapter description, Crimson Pro italic 11.5pt. Text: `Price list, inclusions, timings, scripts, procedures, tools & products (Menus 1–8).` Use a non-breaking space in `Menus&nbsp;1–8`.
5. `inch` label: `In this chapter`, Inter 6.5pt, tracked 0.3em, uppercase, muted
6. Contents list `ol.il`, one row per menu (see section 7)
7. Flower: `flower-line-01.png` on the left page only, bottom-left, `bottom:-40mm`. The flower appears only on chapter opener pages.

Right page: `photo-page` class, chapter picture (see section 5).

---

## 3. Service page structure

Every service page has the same parts in the same order. Titles and copy come from the SOP. Only the layout is fixed here.

### Normal layout (most menus)

Two spreads.

**Spread 1 (introduction and picture)**

- Left page: the introduction
- Right page: the service picture (`photo-page`, see section 5)

**Spread 2 (procedure and kit)**

- Left page: Step by Step
- Right page: Products & Tools

### Short layout (only when Step by Step is short)

One spread.

- Left page, top: the introduction (same as normal layout)
- Left page, below the introduction: Step by Step
- Right page: Products & Tools
- No picture

Use this only when the steps fit beneath the introduction on the left page. Check that the left page stays inside the bottom margin (content bottom at or above 190 mm from the top of the page).

---

## 4. Typography and spacing

All sizes are print sizes. Values match `src/css/design.css` and the inline styles in `src/index.html`.

| Element | Class | Font | Size | Colour | Spacing |
|---|---|---|---|---|---|
| Service intro header box | `.svc-hero` | flex container, `overflow: hidden` | `min-height: 24 mm` | | margin `4 mm 0 0`, padding `3 mm 0 3.2 mm` |
| Service intro title | `.svc-hero .svc-name` | Cormorant 400 | 16.5pt, line-height 1.16 | ink | `max-width: 74 mm`, `z-index: 2`, margin 0 |
| Service intro code | `.svc-hero .svc-code` | Imbue (`--fnum`, `opsz 100`, `wght 580`) | 76pt, line-height 1, tracking `-0.02em` | ink | `right: 0; bottom: -5.4 mm; z-index: 1` (see section 4.4) |
| Service heading (non-intro) | `.svc` | Cormorant 400 | 17pt, line-height 1.2 | ink | margin 0 0 5 mm |
| Reminder line (above Step by Step) | `.reminder` | Crimson Pro Light italic (300) | 13pt | muted | margin 0 0 2.5 mm |
| Cost table | `.ed` | Label Inter 6.5pt uppercase / value Crimson 8.6pt | | ink / muted | rules as `.ed` |
| Lede (service description) | `.lede-q` | Crimson Pro italic | 11.5pt | ink | margin-top 6 mm |
| Body | `.body` | Crimson Pro | 9pt, line-height 1.45 | ink | margin-bottom 2.4 mm |
| Sub-heading | `.sub-h` | Inter 500 | 6.5pt, uppercase, tracked 0.18em | muted | margin 3.6 mm 0 1.2 mm |
| Front Desk box | `.fdesk` | as `.body` and `.sub-h` | | | see section 4.1 |
| Step by Step table | `.ed.steps` | Crimson Pro | 9pt, line-height 1.4 | ink | rows padding 1.8 mm 0 |
| Step number | `td:first-child` | Inter | 7pt, muted | | width 11 mm |
| Step title | `<b>` in step | Crimson Pro bold | 9pt | ink | |
| Products & Tools heading | `.svc` | Cormorant 400 | 17pt | ink | margin-bottom 6 mm |
| Products & Tools group heading | `.st .sub-h` | Inter 500 | 8.5pt, tracked 0.12em, uppercase | ink | margin 0 0 1.6 mm |
| Products & Tools text | `.st .body` | Crimson Pro | 9pt | ink | margin 0 0 1 mm |
| Separator in Products & Tools | `.sep` | | 0.4pt | rule at 70% opacity | margin 2.2 mm 0 2.2 mm |

### 4.1 Front Desk box

`At the Front Desk` is always the first item in the introduction, then `Typical Results`, then `Finished When`.

- Wrapped in `.fdesk`: background `rgba(200,196,188,.22)`, padding 3.5 mm top and bottom, 4 mm sides, margin 5 mm top and bottom
- No border, no rule lines
- Sub-heading inside the box has margin 0 0 1.5 mm

### 4.2 Products & Tools

- Alignment: the Products & Tools heading sits at the same height as Step by Step, and its first group heading sits level with the first step's text (margin-top 13.8 mm on that heading in the current build). Keep both in step if the reminder or heading size changes.
- Heading `Products & Tools` only. Do not repeat the service number or name, since the reminder above Step by Step carries that.
- Group by step, in order: heading, then the Tools line, then a separator, then the Products line.
- Group headings use the station name from the SOP: Manicure, Scrub, Massage, Mask, Lotion & Colour (or the equivalent for pedicure, callus, and so on).
- Tools and Products are never labelled in text. The separator carries that split.
- Separator is a faint hairline, not a box.

### 4.3 Reminder line

Above `Step by Step` only. Shows the service in lighter text so the page can be read alone, e.g. `The Art of Radiance Argan Oil Treatment — Hand`.

### 4.4 Oversized menu intro code (`1A`–`3B`)

On each menu introduction page, the service code is separated visually from the title using the local condensed Didone variable font **Imbue** (`assets/fonts/Imbue-VariableFont_opsz,wght.ttf`, token `--fnum`):

```html
<div class="svc-hero">
  <h2 class="svc svc-name">The Art of Radiance Argan Oil Treatment — Hand</h2>
  <span class="svc-code">1A</span>
</div>
```

- **Font settings**: `font-variation-settings: "opsz" 100, "wght" 580;` gives razor-thin hairlines against bold stems.
- **Crop math (from TTF metrics)**: `Imbue` has `asc = 0.950em`, `desc = -0.250em`, `cap = 0.700em`. At `font-size: 76pt` (`26.8 mm` em) and `line-height: 1`, the baseline sits `+0.150em` (`+4.0 mm`) above the span bottom. Setting `bottom: -5.4 mm` places the baseline `1.4 mm` below the `.svc-hero` edge — slicing only the bottom feet cleanly into the price table's top rule (`.svc-hero + .ed { margin-top: 0 }`) while leaving ~92% of the code (`17.4 mm`) clearly legible.
- **Clearance**: `.svc-name` is capped at `max-width: 74 mm` on the left so the `111 mm` content width leaves ample room for the code on the right with no overlap.
- **Accessibility & search**: Keep `<span class="svc-code">` unhidden (no `aria-hidden`) so codes stay searchable and accessible.

---

## 5. Pictures

- Pictures have no background box and no border.
- Menu 1A photo is set larger: 111 mm wide × 164 mm tall, `object-fit: cover`, cropped at the sides. Other photo pages use the standard 150 mm height unless this file says otherwise.
- Product-only pictures (1B, 2A, 2B) fill the full text width (111 mm). The 2B product image is trimmed of its transparent border so the products fill the space.
- Use the `photo-page` class on the right page. This sets `img` to 100% width, 150 mm height, `object-fit: contain`, 6 mm top margin, which keeps every picture the same size as the Front Desk images.
- Source images are 3:4 portrait, sized 864 × 1152 px, as the Front Desk images.
- Watercolour illustrations: cut out with a feathered alpha so the edges fade into the paper. No rectangle edge.
- Photographs: rectangular, inside the margins. Do not use a stock image with a visible watermark.
- Filenames: lowercase, hyphenated, two-digit number. Examples: `hand-spa-water-01.jpg`, `callus-treatment-01.jpg`, `menu-clear-writing-watercolour-01-cutout.png`.

---

## 6. Flowers

- The line flower (`flower-line-01.png`) appears on chapter opener pages only.
- Not currently on service pages (a separate botanical flower trial for menu intro pages is queued after the `Imbue` code treatment is finalised).
- Chapter 03 opener: left page, bottom-left. Current build puts it on the right (picture) page at the far right, mirrored, small (22 mm wide). Confirm placement before moving it.

---

## 7. Chapter opener contents list ("In this chapter")

- Numbers in Cormorant 400 at the left, mirrored to the list
- Row content: service name in Cormorant 12.5pt, with an optional sub-line `Hand & Feet` in Crimson italic 7pt, muted
- Page number on the right, Cormorant 11.5pt
- Rows separated by a 0.6pt rule (`--rule`). No dotted leaders.
- Row padding 2.4 mm top, 2.3 mm bottom
- The list must end at or above 190 mm
- Page numbers point to each menu's first page (the introduction). They must be updated whenever pages are added or removed.

---

## 8. Service numbering

- Menus are numbered 1 to 8 in the contents list (live build currently covers Menus 1A–3B on pages 18–41).
- On each menu intro page, the title sits in `<h2 class="svc svc-name">` and the variant code (`1A`, `1B`, `2A`, `2B`, `3A`, `3B`) sits beside it inside `<span class="svc-code">` in the `.svc-hero` block (see section 4.4).
- Only dashes separate the service name from the treatment area. Example: `The Art of Radiance Argan Oil Treatment — Hand` with `1A`.
- Where the SOP names differ between hand and feet, keep the names as in the SOP.

---

## 9. Content rules

- Use SOP wording for copy, prices and steps.
- Do not print notes, questions, `[CONFIRM]` markers, `((...))` working notes, or green text. List open questions in the chat, not on the page.
- Typographic quotes (“ ” ’) in running text.
- Where a procedure appears twice in the SOP, use the EDIT STEPS / EDIT TOOLS version.
- Show each Typical Results and Finished When line once.

---

## 10. Checks before a page is approved

- Service intro code uses local `Imbue` (`--fnum`) inside `.svc-hero`, ~92% visible with clean foot crop at the price table rule and clear of `.svc-name`
- Left and right page content ends at or above 190 mm
- Folio on every page, numbered in sequence
- Steps have numbers aligned with their text
- Front Desk box is first in the introduction
- Products & Tools has no labels, only separators
- Picture is 150 mm tall on the right page, no background box
- No flower on service pages (until menu intro flower trial is approved)
- Page numbers in the chapter list match the page built
