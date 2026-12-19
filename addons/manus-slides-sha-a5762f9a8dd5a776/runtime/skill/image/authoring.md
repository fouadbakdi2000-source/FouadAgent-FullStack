# Whole-page image authoring

Use only `slides/generate_image_slide` for the content of an image deck. A call generates or regenerates an entire registered page, including its text. The tool owns the page wrapper: never write, edit or append page files, even if a filename appears in project metadata. No separate illustration or layout step is needed. Use the `project_id` and slide ID or 1-based number from the current outline. The model is fixed; do not pass a model to init.

Text and charts are part of the image, not individually editable objects, even after PPTX export. If the user explicitly requires individually editable text or charts, stop before generating or regenerating pages. Explain this limitation and ask the user to choose a compatible authoring mode or accept the image limitation; wait for that choice. Do not silently switch or mix modes in the existing deck.

## Establish the style

1. For a new deck generate **page 1 alone**. Give `content_prompt` the actual page content and intended design. Wait for success before generating other pages. Without a template, use `references: []` on page 1.
2. With an official image template, its reference image is the sole template-style source. Include the exact absolute reference path from `init_slides` in `references` on **every page**, including page 1. Do not choose a page from a template catalog.
3. From page 2 on, include page 1's absolute `generated_image_path` for continuity, in addition to the template reference when present. Use at most two absolute local PNG, JPEG or WebP paths. Do not silently drop a missing, invalid, oversized or expired reference; resolve the error.

## Generate the rest or revise a page

- Once the first image succeeds, generate remaining pages in parallel, one call per slide, up to 10 per response. Wait for each batch before the next. Results can arrive out of order: track slide IDs against the registered outline rather than waiting for a next-page hint.
- For an edit, regenerate only the requested page(s) with the same style references. For added pages, use the existing first image as the anchor. Do not regenerate successful pages to fix a single failure. Retry only the failed call after addressing the cause.
- On `[INSUFFICIENT_CREDITS]`, stop. Do not retry or start the remaining pages. Tell the user they need more credits.
- Check requested content and visual continuity before final delivery. A generated image path is an intermediate result, not the deck link.
