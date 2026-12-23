# Boudoir SOP Publication — Project Instructions

## 1. Project Overview

Build a premium editorial SOP publication for Boudoir nail salon.

The publication should resemble an independent luxury lifestyle magazine, taking inspiration from *Cereal* magazine and similar editorial publications.

It must be designed primarily for physical printing, with a digital browser preview as a secondary output.

The final deliverable will be a professionally printed book.

---

## 2. Technical Architecture

### Core Technologies

Use:
- **HTML5** for document structure.
- **CSS3** for typography, styling and page layouts.
- **JavaScript** only where required.
- **Vivliostyle** for paginated publication rendering.
- **Playwright** for browser automation and PDF export.
- **GitHub** for source control and collaboration.

Do not introduce unnecessary frameworks or dependencies.  
The project should remain lightweight and understandable to AI coding agents.

### Publishing Principle

- The HTML/CSS source files are the master publication.
- PDF files are generated outputs.
- **Never** use an exported PDF as the primary editable source.

---

## 3. Print Specifications

Initial proposed specification:
- **Page format:** A5 portrait, 148 × 210 mm trim (confirmed direction; replaces the earlier 210 × 270 mm proposal).
- **Orientation:** Portrait.
- **Intended binding:** Hardcover / casebound.
- **Interior design:** Editorial magazine.
- **Print resolution:** Target 300 DPI for raster imagery.
- **Page backgrounds:** Controlled through print CSS.
- **Typography:** Embedded fonts where licensing and export support permit.

These specifications are provisional until confirmed with the printer.

The system must support:
- Individual page dimensions.
- Left and right page layouts.
- Inner and outer margins.
- Binding gutter.
- Bleed.
- Page numbers.
- Running headers and footers.
- Chapter opening pages.
- Full-page photography.
- Double-page spreads where supported.

Do not assume all printers use identical specifications.  
The final PDF must be checked against the selected printer's requirements.

---

## 4. Design Architecture

Create a central design system in `DESIGN.md`.

CSS must use reusable design tokens for:
- Typography.
- Font sizes.
- Colours.
- Spacing.
- Page margins.
- Image treatments.
- Borders.
- Decorative elements.
- Chapter layouts.

Avoid duplicating styling across individual pages.  
Use reusable CSS classes and components.

---

## 5. Publication Templates

Develop reusable page templates for:
1. Cover.
2. Title page.
3. Contents page.
4. Part divider.
5. Chapter opener.
6. Editorial photography page.
7. Standard text page.
8. SOP procedure page.
9. Checklist page.
10. Tables and reference pages.
11. Closing page.

Not every chapter needs every template.  
The publication should have visual variety while maintaining a consistent design identity.

---

## 6. Project Structure

Maintain the following structure:

```text
boudoir-sop-publication/
├── DESIGN.md
├── CONTENT_GUIDELINES.md
├── PROJECT_INSTRUCTIONS.md
├── README.md
│
├── source/
│   └── original-sop.docx
│
├── assets/
│   ├── photography/
│   ├── logos/
│   ├── illustrations/
│   └── fonts/
│
├── content/
│   └── chapters/
│
├── src/
│   ├── index.html
│   ├── css/
│   ├── js/
│   ├── chapters/
│   └── components/
│
├── scripts/
│
└── output/
```

Additional files and folders may be introduced when justified.  
Keep original documents and photographs unchanged.

---

## 7. Asset Management

All publication assets must live inside the repository.

Use descriptive filenames. Examples:
- `boudoir-logo-primary.png`
- `front-desk-interior-01.jpg`
- `manicure-treatment-01.jpg`
- `pedicure-treatment-01.jpg`

Maintain an asset inventory identifying:
- Filename.
- Description.
- Subject.
- Relevant chapter.
- Image dimensions.
- Source or copyright information, where known.

Do not invent image descriptions.  
Do not use external image URLs for essential publication assets.

---

## 8. Content Management

Keep publication content separate from presentation code.

Prefer structured chapter content where it improves consistency and maintainability.

JSON may be used for structured information such as:
- Treatment names.
- Prices.
- Durations.
- Procedure steps.
- Equipment lists.
- Chapter metadata.

However, JSON is not mandatory for every page.  
Do not convert all editorial content into JSON unnecessarily.

HTML templates should determine how content is presented.  
Refer to `CONTENT_GUIDELINES.md` for editorial rules.

---

## 9. Development Workflow

Work incrementally.

### Phase 1 — Discovery
- Inspect original documents.
- Review photographs and other assets.
- Establish chapter structure.
- Identify missing information.
- Propose the table of contents.

### Phase 2 — Design
- Establish the design system.
- Define typography and colours.
- Establish page dimensions.
- Create reusable page templates.

### Phase 3 — Prototyping
Build three prototype pages:
1. Chapter opener.
2. Full-page editorial photography.
3. Detailed SOP procedure.

Obtain approval before building the entire publication.

### Phase 4 — Production
- Build individual chapters.
- Apply approved templates.
- Integrate photography.
- Maintain consistent page numbering.
- Review pagination.

### Phase 5 — Quality Assurance
Check:
- Missing pages.
- Incorrect page numbering.
- Overflowing text.
- Unexpected blank pages.
- Image quality.
- Font rendering.
- Page breaks.
- Binding margins.
- PDF dimensions.

### Phase 6 — Export
- Generate the final print-ready PDF.
- Retain the editable source files.

---

## 10. AI Agent Collaboration Rules

Different AI agents may work on this repository.

Every agent must:
1. Read `PROJECT_INSTRUCTIONS.md`.
2. Read `DESIGN.md`.
3. Read `CONTENT_GUIDELINES.md` when editing content.
4. Inspect existing code before modifying it.
5. Follow the existing architecture.
6. Avoid unnecessary restructuring.
7. Preserve existing approved designs.
8. Avoid introducing incompatible dependencies.
9. Document significant changes.
10. Test the output after making changes.

Do not assume another AI agent has access to previous conversation history.  
The repository documentation is the permanent project context.

---

## 11. Version Control

Use GitHub as the central source of truth.

Before substantial changes:
- Check the current branch.
- Check for uncommitted changes.
- Avoid overwriting other agents' work.

Use meaningful commit messages.  
Keep generated PDFs in `output/` or as release artifacts rather than treating them as source files.

---

## 12. Final Deliverables

The project must eventually produce:
1. A complete HTML/CSS publication.
2. A browser-previewable version.
3. A print-ready interior PDF.
4. A separate printer-ready cover spread.
5. A complete set of source files and assets.

The publication must be reproducible from the repository.

---

## 13. Non-Negotiable Principle

This is a print-first editorial publishing project.

- Do not compromise physical print quality for browser convenience.
- Do not compromise operational accuracy for visual design.
- Maintain a clean, reusable and portable architecture.
