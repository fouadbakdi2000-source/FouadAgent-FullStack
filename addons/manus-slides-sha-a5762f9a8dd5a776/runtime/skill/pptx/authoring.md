# PowerPoint authoring

Read [XML syntax](xml-syntax.md) before writing. Work only on `<project_dir>/design.xml` and `<project_dir>/<id>.xml` directly in the project directory (no subdirectories). Each page ID must be registered in the outline. Use one complete native `write` per new document and targeted native `edit` calls for revisions. Never append or use scripts. The file-edit hook validates each change but a failed check does not undo a write.

Before writing or editing an element, read its guide: [`<text>` and title fit](text.md), [`<shape>`, `<image>` and `<icon>`](elements.md), or [`<table>` and `<chart>`](charts-tables.md). For RTL or mixed-direction text, also read [direction and language](bidi.md).

## New deck without a template

Write `design.xml` first. Encode the brief's palette and typography as shared variables. Plan the requested visuals with [the illustration guide](../visuals/generation.md); use the exact image paths returned. Write one `<slide>` document per registered page. Independent pages may run in parallel after the design and required images are ready.

## Official template

When a deck initializes with a template in `pptx` mode, `init_slides` writes the template's `design.xml` (canvas, color and font variables) into the deck for you: do NOT write, rewrite, or replace it — start directly with the first page's `<id>.xml`. Author each page from its injected template page XML and keep using the template's design variable names instead of hex literals or other fonts; for title fit and locked-size conflicts, follow [text](text.md). Template asset references in the injected XML are already absolute paths under `<project_dir>/assets/`; keep them as given.

Write templated pages **sequentially**. Read each injected template page completely before writing its slide, including the indicated local file if the block was shortened. The first comes from `init_slides`, each next one from the previous write's result, and an added page's block from `organize_slides`. Match `slide_template_key`; never reconstruct a page from catalog descriptions or from memory of a different page. If no block is available after attaching, match the deck's established layout, colors and fonts.

Keep the template's arrangement, palette, font families, decorations and component styling. Fit the text, repeated item count and replacement images to the new content as the injected guidelines direct.

## Edit and check

Read the current design and affected page XML. Preserve unrelated elements, IDs and ordering. Check every edited page against the validation and layout lists in the syntax guide. Fix all reported errors before delivery: `edited` means written, not valid. Final presentation revalidates the design and every page; some constraints surface only at render or export time.
