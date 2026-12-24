# Boudoir SOP Publication

A print-first, editorial-style standard operating procedures publication for Boudoir nail salon. The goal is a professionally printed book with a browser-previewable edition; the publication source remains editable HTML and CSS, while PDFs are generated deliverables.

## Project goals

- Present accurate salon procedures in a refined, independent lifestyle-magazine style.
- Design for physical print first, with browser preview as a secondary output.
- Keep content, presentation, and reusable page templates maintainable and distinct.
- Preserve original source documents and photography unchanged, and keep publication assets in this repository.
- Produce a reproducible print-ready interior PDF and a separate printer-ready cover spread.

## Print direction

The format is A5 portrait, 148 × 210 mm trim, intended for hardcover/casebound binding. This replaces the earlier 210 × 270 mm proposal. Trim size and bleed are still to be confirmed with the selected printer. Final export must follow that printer's requirements, including page dimensions, margins, gutter, bleed, and PDF settings. Target 300 DPI for raster imagery.

## Technology

- HTML5 and CSS3 for publication content and layout.
- JavaScript only where required.
- Vivliostyle for paginated rendering.
- Playwright for browser automation and PDF export.

Keep the project lightweight. Do not use exported PDFs as editable source files.

## Planned structure

```text
.
├── DESIGN.md
├── CONTENT_GUIDELINES.md
├── PROJECT_INSTRUCTIONS.md
├── source/                 # Original source documents
├── assets/                 # Photography, logos, illustrations, and fonts
├── content/chapters/       # Editorial chapter content
├── src/                    # HTML, CSS, JS, components, and chapters
├── scripts/                # Build and export scripts
└── output/                 # Generated PDFs and other deliverables
```

Directories and files will be added as the publication is developed; generated outputs belong in `output/` or as release artifacts, not in place of source files.

## Workflow

1. Review source documents and assets; establish chapter structure and identify missing information.
2. Define the design system and reusable page templates.
3. Prototype a chapter opener, a full-page photography page, and a detailed SOP procedure page; obtain approval before full production.
4. Build chapters using approved templates and review pagination.
5. Check page numbering, overflow, blank pages, image quality, font rendering, page breaks, binding margins, and PDF dimensions.
6. Export final print-ready files while retaining the editable source.

## Getting started

This repository is the source of truth for the publication. As the project is built, follow `PROJECT_INSTRUCTIONS.md`, `DESIGN.md`, and `CONTENT_GUIDELINES.md` before making changes in their respective areas. Confirm printer specifications before producing final print files.

## Printing

See [PRINT.md](PRINT.md).
