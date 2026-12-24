# Printing the Boudoir S.O.P.

How the book becomes a PDF, and what must be true before it goes to a printer.

**Status:** this is the plan. Vivliostyle is not installed yet, there are no print page rules, and the Print menu does not offer these choices yet.

## 1. Two sizes

| | A5 | Large |
|---|---|---|
| Trim size | 148 × 210 mm | 210 × 270 mm |
| With 3 mm bleed | 154 × 216 mm | 216 × 276 mm |
| Status | Current layout | Needs its own layout |

The large size is **not** an enlarged A5. The shapes differ, so margins, type, images and page breaks must be set and checked separately. Finish A5 first.

## 2. Two kinds of PDF

| | Simple PDF | Printer PDF |
|---|---|---|
| For | Reading, proofing, office printer | Professional printing company |
| Made with | The browser's print window | Vivliostyle |
| Bleed and crop marks | No | Yes |
| Page and cover background | Ivory, as on screen | **None.** The paper and cover material give the colour |
| Colour | Screen (RGB) | As the printer specifies |
| Cover | Included as pages | Separate file |

### Background colour rule

In the Printer PDF, interior pages, front cover, back cover and spine have **no background colour**. Choose ivory paper and a slightly off-white cream cover material with the printer. Text and pictures still print. The marble and plaster backdrops are for the website only and appear in neither PDF.

- White is normally not printed, so white areas in pictures will show the colour of the paper.
- `floor-plan-01.jpg` has an off-white background built in. It needs a transparent version, or it may print as a pale box.
- The front cover photo has its own cream backdrop. It will print as a picture block, so check it on a proof against the cover material.

## 3. Why Vivliostyle

[Vivliostyle](https://vivliostyle.org/) lays out HTML and CSS as book pages. Its command line tool can set page size, bleed and crop marks, and has a press-ready option (PDF/X-1a). The press-ready step needs extra software (Docker, or the press-ready tools installed locally).

PDF/X-1a is only right if the printer asks for it.

## 4. One source, several outputs

Text is edited only in `src/chapters/`. Both sizes and both PDF kinds use it. Planned files:

- `src/css/print-a5.css` and `src/css/print-large.css`
- a print version of the page without menus, flipbook or overview
- `output/` for the finished PDFs

## 5. Printer PDF: what it needs

- **Interior:** single pages in reading order (not spreads), 3 mm bleed, crop marks.
- **Margins:** keep text at least 5 mm inside the trim, with extra room at the binding edge.
- **Mirrored pages:** left and right pages have opposite inner margins.
- **Page count:** there are 86 interior pages plus 2 covers. Printers usually need a multiple of 4, so expect 88 interior pages. Confirm where blank pages go.
- **Cover:** one file with back, spine and front, built on the printer's template.
- **Fonts:** embedded.
- **Images:** aim for 300 DPI at printed size.

## 6. Known issues to fix

- The front cover photo is about 200 DPI at A5.
- The Pure Serenity Rituals (Hand) photo is about 190 DPI at A5.
- Both get worse at the large size. Other images still need checking.
- The screen page colour must be switched off in the Printer PDF.
- Binding: the project notes say hardcover, the spine preview says perfect bound.
- The spine preview is drawn 250 mm tall, which matches neither size.

## 7. Ask the printer

1. Which trim size do you recommend, A5 or 210 × 270 mm?
2. Which binding, and how much inner margin does it need?
3. Bleed and crop mark requirements?
4. PDF standard and colour profile?
5. Which ivory paper and cream cover material, with samples? What spine width results?
6. Page count multiple?
7. Can you supply a cover template and a printed proof?

## 8. Print menu (to build next)

1. Choose size: A5 or Large.
2. Choose type: Simple PDF or Printer PDF.
3. Simple opens the browser's print window.
4. Printer downloads a PDF made in advance with Vivliostyle. A web page cannot run Vivliostyle's command line tool itself.

## 9. Order of work

1. Confirm size and binding with the printer.
2. A5 print layout and Simple PDF.
3. A5 Printer PDF with Vivliostyle, then a physical proof.
4. Print menu.
5. Large size layout.
