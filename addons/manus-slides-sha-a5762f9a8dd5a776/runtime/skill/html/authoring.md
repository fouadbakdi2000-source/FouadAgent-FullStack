# Self-contained HTML slide rules
Reference for HTML-mode Slides decks. Read this file BEFORE writing any `<id>.html`. Each slide is one standalone, self-contained HTML file that the Studio renders directly: apart from the approved CDN libraries listed below, anything external or relative may render blank.

## Authoring

Use a native `write` per complete registered `<id>.html` page or `edit` for targeted changes. Never append, use scripts to write pages or change the manifest. Check hook measurements and fix overflow before delivery. Non-template pages may be written in parallel after planning the brief's visuals and obtaining the required assets.

For planned images, read [visuals](../visuals/generation.md) and obtain the assets before writing the page. Use [image placement](images.md) to place them. Before building a table or chart, read [data presentation](charts-tables.md). Skip guides for content you are not changing.

## Official template

Write templated pages **sequentially**. Read each injected template page completely before writing its slide, including the indicated local file if the block was shortened. The first comes from `init_slides`, each next one from the previous write's result, and an added page's block from `organize_slides`. Match `slide_template_key`; never reconstruct a page from catalog descriptions or from memory of a different page. If no block is available after attaching, match the deck's established layout, colors and fonts.

Keep the template's arrangement, palette, font families, decorations and component styling. Fit the text, repeated item count and replacement images to the new content as the injected guidelines direct.

Template asset files are extracted to `assets/` inside the deck project directory at init. The injected template HTML may contain relative `./assets/...` references; rewrite every retained template asset reference to the corresponding absolute path under the exact `project_dir` returned by `slides/init_slides`, and never leave a relative asset path in an authored page.

## Structure
- Each slide is a **complete standalone HTML document** — never a bare markup fragment. A fragment (or utility classes without their framework loaded) renders as unstyled text. Follow this skeleton:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <!-- CDN includes ONLY on slides that use them — see the approved list below -->
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    .slide-container { width: 1280px; min-height: 720px; background: #FFFFFF; display: flex; flex-direction: column; }
    /* all other styles go here */
  </style>
</head>
<body>
  <div class="slide-container">
    <!-- slide content -->
  </div>
</body>
</html>
```

- One slide per `<id>.html` file, self-contained at **1280x720**. Default to native CSS inlined in the `<style>` tag.
- Write each page with the native file `write` tool: one call carrying the complete document per page; use the `edit` tool for later targeted fixes. NEVER produce slide HTML via shell commands or Python/Node scripts, and never emit several pages from one call — such writes bypass the Slides file-edit hook, so the deck never registers that content (a page never written through the file tools stays `edit_pending`).
- Wrap the slide content in a single `<div class="slide-container">` with `width: 1280px; min-height: 720px; box-sizing: border-box`. Do NOT put CSS on `body`, and do NOT add padding to `.slide-container`.
- The slide `id` (from the outline) is lowercase letters/digits/underscore and is used verbatim as the `<id>.html` filename.

## Approved CDN libraries (the ONLY allowed external references)
- Chart.js: `<script src="https://cdn.jsdelivr.net/npm/chart.js@3.9.1"></script>`
- D3.js: `<script src="https://d3js.org/d3.v7.min.js"></script>`
- Font Awesome icons: `<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet">`
- Google Fonts stylesheets (`fonts.googleapis.com`) for the font families named in the design brief that exist on Google Fonts. Use any other family the brief names exactly as written, with no stylesheet and no look-alike substitute, and end its `font-family` with the matching generic family (`sans-serif`, `serif`, or `monospace`).
- Tailwind CSS: `<script src="https://cdn.tailwindcss.com"></script>` — REQUIRED on any slide that uses Tailwind classes; utility classes carry no styling without it. Native CSS remains the default choice.

Include a library only on slides that use it. Any other script or style must be inline in the slide's `<script>` / `<style>`. Local files are only for images, SVG, and fonts: reference them by absolute path inside the workspace (Slides uploads nothing else, and present rejects other local files the slide would load).

## Not allowed
- No external references beyond the approved CDN list, no inline SVG, `<deck-stage>`, `@keyframes`, animations, transitions, hover-only behavior, or placeholders.

## Layout and overflow discipline
The canvas is fixed and rendered height is measured after every write/edit. Check local cells, neighboring groups and the whole page: canvas fit alone does not rule out clipped or covered text.
- Inner containers use `min-height` instead of fixed `height` so overflow stays visible and measurable; never use `overflow: hidden` to mask it.
- Use `padding-top` between blocks; allow internal padding on protected edges, not bottom padding to push neighbors away.
- Give images, charts, and major layout regions explicit pixel dimensions; never size images with percentages or bare flex.
- Do not use `position: absolute` for main content containers; keep related text groups in flow.
- Budget the free area after the title, image frames, footer and takeaway (templates keep their layout). Use `flex: 1` or grid tracks for that area, with gaps by semantic group; leave spare space around a group, not between a note and what it explains.
- Titles take at most two lines; avoid a final lone word, CJK character or punctuation. Character-width estimates are for planning, not proof. Try natural wrapping and available width first; use a phrase break (`<br>`) only after checking the full stack and reserved neighbors. Reflow or choose a compatible layout before reducing unlocked type within its role range (templates: at least 70% of the sample). Preserve required wording and locked sizes; resolve conflicts instead of clipping or silently shrinking.
- For genuinely sparse content, balance the existing group within its usable region at an appropriate role size; do not invent filler or stretch internal gaps. Preserve intentional whitespace and template layouts.
- Align related columns on a grid without forcing equal text endings. Let each group follow the previous group’s actual last line. Reserve out-of-flow bands explicitly; changing z-index or hiding overflow does not create space.
- Keep every element — including decorative shapes, logos, and text — fully inside the container.

## Design
- Treat each page as a presentation slide rather than a website: avoid navigation UI, border-accent boxes, and decorative shadows; cards, panels and framed images use the one corner radius set in the design brief (square corners when it sets none). Minimize card-style containers — they fragment the page — and never use cards on data-visualization pages.
- Keep a clear hierarchy, align to a grid, and use at most four main content points per slide.
- Keep the `.slide-container` background identical across all content pages (cover and closing may differ, and a category's pages may use its `cat-*` tint); maintain one consistent color system and recurring visual motifs across the deck, using at most 2-3 palette colors per slide with accents reserved for emphasis, only the brief's colors, and no separate color per card or page type.
- Text colors follow the design brief's **Color contrast** section: text under 24 px (under 19 px at font-weight 700+; card titles and subheads included) uses only colors it marks "any text" or the `-text` variants it added to the Colors table; accents marked large-text or graphics-only stay on fills, lines, charts and large numerals. Text takes its color from the brief's Text roles color column; other palette colors stay on fills, lines, icons and charts. Without a brief, keep small text at 4.5:1 or more against its background (muted gray on white no lighter than #757575, 4.6:1).
- If the deck uses fixed page elements (header, footer, page number), keep them IDENTICAL across slides — same position, same size, same font. Where one lands on an image, keep its position and switch it to the darkest text color or white, whichever reads on that part of the image — never a chip behind it; readability beats an identical color.
- Vary the composition of adjacent content slides when appropriate. Keep the title slide concise and visually distinctive — bold typography, geometric shapes, or an asymmetric split work well.
- When the user gives an explicit style request, follow it throughout the deck.
- Before writing each slide's HTML, think through the design approach, continuity with the rest of the deck, layout structure, key content, and canvas-fit checks; then write the complete document.
- Use real, verifiable information. Never fabricate data, citations, or authoritative claims.
