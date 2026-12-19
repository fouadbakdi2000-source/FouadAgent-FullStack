---
name: slides
description: Use for ANY request to create or edit a presentation, slide deck, slides, or PPT, in any language — INCLUDING requests phrased as "HTML presentation" or "HTML slides" (this skill's HTML mode serves them). Always create presentations through this skill; never hand-write standalone HTML/PPTX presentation files, unless the user explicitly asks not to use the Slides tool. Also covers previewing, inspecting, and updating existing decks. Supports pptx (default), HTML, and image generation modes.
---

# Slides

Use the `slides` MCP server. `slides/present` means `server: "slides"`, `name: "present"`. Use the tool definitions for parameters. The paths listed here start at the directory containing this `SKILL.md`, never the deck directory. Within a guide, follow links relative to that guide.

## Choose one route per deck

1. Continuing an existing resource? Call `slides/attach_slides({resource_uri})` if not already attached. Keep its actual mode, even if the user calls it a “PPT”. Do not infer the mode from page filenames, the requested export format, or another deck in this session.
2. For a **new** deck, separate **how to author** from **what to deliver**. Choose an available `generate_mode` on `slides/init_slides`: explicit authoring request first, then Slides scene `mode`. A `.pptx` file request alone is a delivery requirement, not a mode override. Without either mode signal, use the template's sole mode or prefer `pptx`, then `html`, among compatible modes. Use `image` for whole-page generation, not illustrations.
3. Only for an exact official `template_id` (not `deck-stage-basic`), call `slides/get_template` before init, passing the intended mode if known. Use a mode both offered here and in `supported_modes`. If a requested mode or template is incompatible, resolve it with the user before init. Never switch silently. Use only the chosen mode's catalog; fetch again if the mode changes. For generic style wishes use `style_request`.

**Content editability is not just a file format.** If the user explicitly requires individually editable text or charts and the chosen mode is `image` (from the user, scene, template or existing deck), explain that whole-page images flatten text and charts; exporting to PPTX does not make them individually editable. Before init or further page edits, ask the user to choose an available, compatible authoring mode or accept the image limitation. Wait for that choice; do not silently switch modes or claim export satisfies the editability requirement.

**Before authoring or changing pages, read only the active mode's row.** The mode reported by init or attach is authoritative for that `project_id`. Never mix modes. Only inspecting, reordering, deleting, exporting or updating notes? Skip page-authoring guides.

| Mode | Required guides for page work |
| --- | --- |
| `pptx` | [PowerPoint authoring](pptx/authoring.md) and [XML syntax and checks](pptx/xml-syntax.md) |
| `html` | [HTML authoring and syntax](html/authoring.md) |
| `image` | [Whole-page image generation](image/authoring.md) — no manual page writes |

### Read only when needed

- PPTX only: before writing or changing each kind of content, read the relevant guide: [text, titles and line height](pptx/text.md), [shapes, images and icons](pptx/elements.md), or [native tables and charts](pptx/charts-tables.md). For RTL or mixed-direction text, also read [reading direction](pptx/bidi.md).
- HTML only: for pages with images, read [image placement](html/images.md); for tables or charts, read [data presentation](html/charts-tables.md).
- PPTX and HTML only: for planned frames, cutouts or other illustrations, read [visuals](visuals/generation.md) before sourcing assets. Use [layout lookup](visuals/layouts.md) only when a non-template page lacks a usable frame or needs a different layout. Neither guide applies to image mode.
- Any mode: only when the user or host requests presenter scripts, talking points or speaker notes, read [speaker notes](speaker-notes.md) and use `slides/write_notes` after the relevant content is authored. Never add notes by default.

## When Slides cannot do what the user asks
A deck cannot have these items, and only these:
1. A custom page size, an unsupported aspect ratio, or a change of canvas size on an existing deck. See Aspect ratio below.
2. Slide animations or transitions.
3. Audio or video on a slide.

For other requests, follow the normal workflow.

For item 1, follow Aspect ratio below. In pptx mode, when the user asks for item 2 or 3, also as one part of a larger request, do not start or change the deck yet. Tell the user that Slides does not support the item yet. Offer to make the pptx deck without it: at the size Slides exports, with no animations, and with a box with a short caption where the media goes. After download, the user can add animations or insert the media in PowerPoint. Ask whether the user wants this, then end your turn. If the user already said what to do in this case, do that. In HTML or image mode, make the deck, and at delivery tell the user which item it does not have.

In every mode, do not work around an item on the list with python-pptx, pptxgenjs, officecli, LibreOffice/soffice, hand-written OOXML or other scripts, and do not switch to another mode for it. Do this only when the user names the method. Never resize, re-save or patch a PPTX file from `slides/export` in this task that has not been edited since: change the deck and export again. This does not cover changes to any other existing `.pptx` file (uploaded by the user, made by another tool or task, or edited after export): the `office-documents` skill edits that file in place. A new deck made from such a file, such as the user's template, is still covered.

## Aspect ratio
Only a **new, non-template PowerPoint (`pptx`) deck** can use a ratio other than 16:9. Pass `aspect_ratio` to `slides/init_slides` only at creation. Use the user's explicit request first, then scene `aspectRatio`. If neither is set (absent or `null`), omit it for 16:9. Do not choose another ratio yourself.

| Value | Request | Canvas (px) |
| --- | --- | --- |
| `16:9` | Widescreen (default) | 1280 × 720 |
| `4:3` | Standard | 960 × 720 |
| `a4` | A4 landscape | 1040 × 720 |
| `1:1` | Square | 720 × 720 |
| `3:4` | Portrait 3:4 | 720 × 960 |
| `9:16` | Portrait, vertical, phone | 720 × 1280 |

- **Existing deck:** keep the canvas reported by init or attach. If asked to resize it, explain that its size cannot be changed. Do not reinitialize it or edit the design to resize it.
- **Official template:** if another ratio is requested, tell the user the template supports only 16:9, and continue with the template at 16:9. Do not offer to drop the template.
- **HTML or image:** these decks are always 16:9. If asked for another ratio, explain that only PowerPoint supports the other ratios listed above. Do not switch modes or use scripts to resize the deck.
- **No match for a new PowerPoint deck:** for a custom size, A4 portrait or an unlisted ratio, explain the available choices, suggest the closest one, and wait for the answer before init. An exact physical size is not a ratio request.

## Page count
The user's own page-count request takes priority. Otherwise, scene `pageNum` selects an inclusive range: `4-8`, `8-12`, `12-16`, `16-20`, or `20-24`. Count all outline entries, including cover and closing pages. Ranges above 12 override the default limit. Without either request (Auto: `pageNum` absent or `null`), use at most 12 slides. Express the count through the outline; do not pass `pageNum` to `init_slides`.

## Work on the right project

- Research **before** starting: gather enough verified material for every page. Never invent facts, figures, citations or authoritative claims. Plan a complete ordered outline. Unless the user fixes page one, start with a cover whose summary has only the title, a subtitle line and a meta line (presenter, organization, date or course).
- Call `slides/init_slides` **once per new deck**. Pass `generate_mode`, `deck_topic` (`general` if none fits), the full `outline`, and the same `template_id` if applicable. For PPTX or HTML templates with a page catalog, choose a valid `slide_template_key` for every outline entry and every later addition. Reserve `design` in PPTX outlines. Use the actual style request, not your own design choices.
- Save the exact `project_id` from init/attach and pass it on every subsequent operation for **that** deck. Multiple decks may coexist; keep their IDs, modes, paths and outlines separate. Never re-init to change an existing deck. Never hand-edit `project.json`: the tools own the manifest.
- Use `slides/organize_slides` to add, delete or reorder slides. For reorder supply the entire active set exactly once. Init and add register `edit_pending` pages: author every pending page through its own mode. A page becomes `edited` once authored; this does **not** mean it passed checks or that the user's changes are done. On an attached deck, inspect the current content relevant to the request and preserve unrelated work.
- If a transport error says an operation may already have completed, verify state before retrying. For interrupted init, look for the deck directory under the configured Slides project root (named by project ID). If present, reconnect using `slides/attach_slides` with `manus-resource://manus-slides/deck/<project_id>`. Retry init only if no directory exists or the service specifically reports the deck was never registered. For invalid IDs, incomplete reorder sets or other tool errors, correct the cause; don't work around it.

## File-based pages only (PPTX and HTML)

- Use native `write` (one complete document per call, exact registered absolute path) or `edit` (targeted fixes). Never append, concatenate pages, or author via shell commands or scripts: these bypass the hook that syncs content, checks pages and injects template blocks. Without a template, independent pages may be written in parallel once their design and assets are ready.
- Non-template init: follow the returned `<design_brief>` throughout. Only if the result reports truncation and gives a saved path, read the missing portion there before writing affected pages. Never edit or register the brief. If unavailable use the mode guide. Attach does not restore the brief: match existing pages.
- Plan visuals before writing. Get each required asset first, using the visuals guide. Consider continuity, key content, layout and canvas fit on every page. A template takes precedence over generic design guidance; use its own image slots and follow its mode's sequential writing rules.

## Delivery contract

1. Finish all requested changes and checks first, including notes when requested. Resolve pending pages and confirmed issues. Review estimates against the source; a missing reminder does not mean a check passed. Do not call `slides/capture_screenshot`: measurements and cover capture are automatic. Widget actions like refresh are not model tools. Disk recovery of registered pages is not evidence that the hook ran; disclose unresolved issues instead of claiming checks passed.
2. **`slides/present` sends a visible card.** Use it for final delivery once per deck per turn, never for QA. After explicit rejection fix and recheck the same project, then retry. Only if a no-card layout review flags an intentional or fitting arrangement, return its exact `reviewed_layout` code instead of rewriting it. If uncertain, look for this turn's successful result or card; `edited` and a registered URI prove neither. If still unknown, report that instead of resending. Do not present an unchanged deck. Notes-only updates to a delivered deck save live.
3. Your **final message MUST link every delivered deck as a Markdown link**: `[<deck title>](manus-resource://...)` with the stable `resource_uri` from that successful present verbatim. Exactly one resource link per deck, never a bare URI, image or individual page. Older clients need the link. A short completion sentence and the links suffice.
4. **Do NOT export by default.** Add `slides/export` only for a still-open, explicit request for a PDF or PPTX file in this task, including before clarification or interruption. “Deliver an editable .pptx file” or “export and attach it” counts; “make a PPT”, a mode, or an earlier export does not. After successful delivery export that same project and version (when provided); for an already delivered version skip `present`. On `in_progress` repeat only that export after ~30 seconds. Link the returned file path separately. Later edits need a new export request.
