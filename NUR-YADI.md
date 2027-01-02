# Nur Yadi S.O.P. 2027

**Status:** First assembled review draft — 30 December 2026. Not a final operational or print-approved edition.

## Edition and source

Nur Yadi by Soong Ai Ling is a branch of BOUDOIR SDN BHD, opened at Great Eastern Mall in 2014. The 122-page Nur Yadi edition preserves the Boudoir publication's A5 design base, shared CSS, typography, and reader modes. Its printed content and branch assets are separate.

- Open `src/nur-yadi.html` for Nur Yadi; `src/index.html` remains Boudoir. Both have a branch-switch link in the hero and chapter menu.
- Edit Nur Yadi fragments in `src/chapters-nur-yadi/` and its wrapper in `src/components/nur-yadi-{head,foot}.html`.
- Run `python3 scripts/build-nur-yadi.py` to assemble ONLY Nur Yadi using an explicit chapter order. Do not regenerate Boudoir with the legacy build scripts until their ordering is reconciled.
- `src/js/reader-nur-yadi.js` is the branch-specific reader, sharing existing CSS and print controls.
- The private Nur Yadi SOP and Training Manual remains the massage and outlet source reference; do not publish the original.

## Page structure

| Pages | Section |
|---|---|
| 1–55 | Same chapter and divider positions as Boudoir; Nur Yadi branch branding and imagery |
| 56–57 | Menu & Services opener: Nail Salon Services, Massage Services |
| 58–65 | Menu 1 — The Arabian Night (1A/B) |
| 66–73 | Menu 2 — The Sahara Rituals (2A/B) |
| 74–81 | Menu 3 — Classic Manicure & Pedicure |
| 82–85 | Menu 4 — Express Manicure & Pedicure |
| 86–89 | Menu 5 — The Spanish Steps — Crack Heel Treatment (Feet) |
| 90–97 | Menu 6 — Gel Edit & The Clean Slate |
| 98–101 | Menu 7 — Your Personal Ritual & We’re Family |
| 102–103 | Menu 8 — The Add-On Bar |
| 104–107 | Menu 9 — The Creative Bar |
| 108–115 | Menu 10 — Foot Reflexology |
| 116–121 | Menu 11 — Hand Massage |
| 122 | Back cover |

The two Velvet Veil treatments (former 5B/5C, six pages) are omitted for Nur Yadi by owner instruction. Menu 5 has no A/B suffix. The two Signature Spa Collections keep the approved italic collection label. Shared nail treatment prices and durations are carried over as a review draft, not newly verified branch prices.

## Images

Branch-specific cover, contents sketch, About badge, both floor-plan variants, Employee Rules, Front Desk, Therapist Standards, Menu & Services, and the two massage pictures use the uploaded `nur-yadi-*` assets. Shared product and treatment photographs, generic inventory/cash artwork and floral decorations remain unchanged.

## Remaining review

- Verify all outlet-specific pricing, timings, service inclusions and stock/tool details against the current menu.
- Confirm Foot Reflexology duration and both massage prices (TBC); confirm trainer approval of techniques, including the proposed shoulder finishing sequence. Standalone contraindication sections have been deferred by the owner and need review before operational use.
- Check the copied front-desk directions, inventory beverage exception, Google Sheets file, WhatsApp group names, payment/POS workflows and other branch procedures. Outlet terms were adapted where explicit; exact group names and practices have not been independently verified.
- Verify picture crops/transparency, overflow, all reading modes, page references, and A4/B5 exports on the complete edition; the first assembly has static page/asset checks only.
- Confirm final trim, binding, image PPI and printer requirements. See DESIGN.md and PRINT.md for the shared design and export rules.

Do not overwrite Boudoir's existing chapter files or branded assets.
