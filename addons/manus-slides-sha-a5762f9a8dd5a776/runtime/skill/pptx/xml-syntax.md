# PowerPoint XML syntax

Read before writing `design.xml` or any registered page. This guide covers shared attributes, design variables, slide structure and final checks. For the elements you change, read [text](text.md), [shapes, images and icons](elements.md) or [tables and charts](charts-tables.md). For RTL or mixed directions, see [reading direction](bidi.md). The checks below apply even when only one cell or series changes.

## Global rules (apply to every file)
- Do not invent tags or attributes. Use only those documented in the PPTX guides; unknown attributes may be silently ignored.
- Write raw XML markup. Output the document directly; do NOT wrap it in Markdown code fences and do NOT entity-encode the whole document.
- **Escaping — read carefully.** ONLY escape literal `<` `>` `&` that appear as VISIBLE TEXT inside `<text>` content (e.g. write the words "5 < 10" as `5 &lt; 10`). NEVER escape the markup tags themselves — the document structure MUST be raw `<`/`>`.
  - Correct: `<text ...><p>5 &lt; 10</p></text>`
  - WRONG (do not do this): `&lt;text&gt;&lt;p&gt;5 &lt; 10&lt;/p&gt;&lt;/text&gt;`
- Use the **Canvas** width and height reported by `init_slides` or `attach_slides` for this project. The examples here use the default 1280x720; adapt their coordinates to the actual canvas. Unit is px, numbers carry no unit suffix (`x="120"`), decimals allowed; origin is top-left, `rotation` is clockwise degrees. For every element `0 <= x`, `0 <= y`, `x + width <= canvasWidth` and `y + height <= canvasHeight` (line-type shapes with negative width/height are the one exception — see [shapes](elements.md)).
- **Separators**: arrays (lists of same-kind items) use commas `columns="2,5,3"`; compound values (components with different meanings) use spaces `padding="10 14"`.
- **No global fallback, fail-fast**: missing required fields or unresolvable variable names are validation errors, never silently degraded. Required list: one `<background>` child per slide, `font` for `text`/`table`/`chart`, `height` for `table`, `fill` for area-type shapes, a color for every chart series, `name` for `icon`, `src` for `image`, `type` for `shape`/`chart`.
- **Writing order = stacking order**: later elements sit on top of earlier ones.
- **`id` short and preferably semantic**: purpose/content understandable at a glance (e.g. `cover-title`, `revenue-chart`), for locating during incremental edits and for `<a slide>` jumps; don't use meaningless `e1` or random strings.
- When a parameter is meaningless to its host (e.g. `fill` on a line, `y-axis` on a pie), it is ignored if written.
- Attribute values are always quoted (`attr="value"`). Attributes are written kebab-case (e.g. `line-height`, `corner-radius`, `data-labels`).
- Image `src` MUST be an absolute local path (e.g. `/home/user/project/assets/photo.png` or `C:/Users/me/project/assets/photo.png`) or an HTTP(S) URL. Relative paths are not supported.
- Do NOT use python-pptx, OpenXML SDK, or any other library to create or edit `.pptx` files, and do NOT write the `.xml` files through shell or scripts. The XML files ARE the deck, authored ONLY with the native file `write`/`edit` tools.

## Color and fill values
**Color** is one of two: a hex literal `#1A2B3C` (optionally 8-digit with alpha `#1A2B3C80` for semi-transparency), or a variable name defined in `<design>` such as `brand` (leading `#` means literal, otherwise looked up in the variable table; variables carry no alpha, so for semi-transparency write an 8-digit hex directly). Prefer variables for deck consistency.

**Fill** has three forms (used for slide background, text box background, shape fill; table accepts solid color only). Solid color is written directly as a `fill` attribute on shape/text/table; the slide background is a `<background>` child element (see the `<slide>` section):

```xml
<shape fill="#1A2B3C" .../>  <!-- 1. Solid: written directly as an attribute -->
<background color="brand"/>  <!-- Solid form of slide background (type defaults to solid) -->
<background type="gradient" direction="135">  <!-- 2. Gradient: direction angle, 0=left-to-right clockwise, default 0; at least 2 stops; linear only, no radial -->
  <stop offset="0%" color="#0F2027"/>
  <stop offset="100%" color="#2C5364"/>
</background>
<background type="image" src="/abs/path/bg.jpg" fit="cover" overlay="#000000" overlay-opacity="0.4"/>  <!-- 3. Image: fit also supports contain/stretch/tile; move text to the image's calm area (on a template page the template rules say what to do instead); only when the image has none add an overlay — overlay-opacity at least 0.6 behind small text, 0.45 behind large text -->
<background type="image" src="/abs/path/bg.jpg" fit="cover">  <!-- 3b. Gradient overlay: <overlay> child, same syntax as gradient, stops use 8-digit hex with alpha (clear at top -> darker at bottom); attribute and child are two forms of the same thing, child wins -->
  <overlay direction="90">
    <stop offset="0%" color="#0F172A10"/>
    <stop offset="100%" color="#0F172AF0"/>
  </overlay>
</background>
```

## Common parameters (inherited by all 6 elements)
```
id?         unique element identifier (for locating during incremental edits)
x y         top-left position, px (default 0)
width height  size, px (default 0 — always set them explicitly; table's height is required, as its minimum total height — see the table guide)
rotation    rotation angle, default 0 (table/chart unsupported, ignored if written)
opacity     0~1, default 1, overall opacity (fill/stroke/text change together; not yet effective on chart)
```
`shadow` applies to text/shape/image/icon: `shadow="true"` gives the default shadow (4px straight below, blur 12, black 35%), fine-tunable via `shadow-x / shadow-y / shadow-blur / shadow-color / shadow-opacity`.

## `<design>` — deck-level design file (design.xml)
Exactly one `<design>` root element. Its children are only `<size>`, `<color>`, and `<font>` — all EMPTY elements (self-closing `<size .../>` or immediately closed `<size ...></size>`; child content is never allowed). No text content is allowed inside `<design>`.

```xml
<design>
  <size width="1280" height="720"/>
  <color name="brand" value="#1A5276"/>
  <color name="accent" value="#E67E22"/>
  <color name="ink" value="#1B1B1B"/>
  <color name="paper" value="#FFFFFF"/>
  <font name="heading" family="Montserrat" size="32"/>
  <font name="body" family="Inter" size="18"/>
</design>
```

Rules:

- `<size width height>` — exactly one, both attributes required, positive px numbers. Write the exact canvas dimensions reported for this deck. The hook enforces this size; it does not reposition page elements.
- `<color name value>` — at least one. `value` is `#RRGGBB` only (variables carry no alpha; where you need semi-transparency, write an 8-digit hex literal at the point of use).
- `<font name family size>` — at least one. Font-family + font-size binding, both required; `family` is the font the design brief's Text roles give that role — a Google Fonts family, or a system font only when the user named it; do not swap it, except that a font the user asked for always wins over the brief — the PPTX export embeds Google Fonts in the file, so they show on machines that don't have them installed. A SINGLE font name — no comma fallback list. `size` is the default px size, positive number.
- Variable `name`s: lowercase letter first, then lowercase letters, digits, hyphens (e.g. `brand`, `bg-dark`). `none`, `true`, and `false` are reserved words and cannot be used as names. Duplicate definitions are illegal; variables cannot reference variables.
- Encode every row of the design brief's Colors table as a `<color>`, including the `-text` variants the brief's **Color contrast** section added; design.xml holds only those rows — do not add colors. Text under 24 px (under 19 px when bold; card titles and subheads included) uses only colors that section marks "any text" or those `-text` variants; accents marked large-text or graphics-only stay on fills, lines, charts and large numerals. Text takes its color from the brief's Text roles color column; other palette colors stay on fills, lines, icons and charts. Apart from neutrals a slide uses at most 2–3 palette colors; cards, steps, list rows and page types do not each get their own color. A `cat-*` color appears only on its category's pages (page tint, tags, icons) and as small tags on a page that compares categories. Without a brief, keep small text at 4.5:1 or more against its background (muted gray on white no lighter than #757575, 4.6:1).
- `<color>` and `<font>` are two independent namespaces; names must be unique within each.
- Reference by bare name: `fill="brand"`, `font="heading"`. Font variables carry their own size; an explicit sibling `size` overrides it. Literal fonts (`font="Inter"`; any uppercase/CJK character makes it a literal) set only the font-family, and must likewise be a single Google Fonts name, or the system font the user named.
- Numbers are plain decimal literals (`18`, `18.5`); scientific/hex notation and stray whitespace are rejected.
- Optional root attributes `lang` (BCP 47 language tag) and `dir` (`ltr|rtl`): write `<design lang="ar" dir="rtl">` for Arabic decks only — `dir="rtl"` requires an Arabic `lang`. Omit both for all other decks. `lang` doubles as the document language for exports (proofing/typography); [direction overrides](bidi.md) carry it locally.

## `<slide>` — page container
```
id?             page identifier (also the target of <a slide="..."> intra-deck jumps)
<background>!   a child tag written as a sibling of text and other elements (NOT a slide attribute), required exactly once per slide; write it first by convention (position is free — it always renders as the bottom-most layer and never participates in content stacking); a white background must also be explicit: <background color="#FFFFFF"/>
content elements 0..n    text/shape/image/icon/table/chart, writing order is stacking order (later on top)
```
No other tags and no bare text are allowed directly inside `<slide>`.

```xml
<slide id="cover">
  <background color="paper"/>
  <shape type="rect" x="0" y="0" width="1280" height="120" fill="brand"/>
  <text x="60" y="30" width="900" height="60" font="heading" size="40" color="paper">Quarterly Review</text>
  <text x="60" y="160" width="560" height="480" font="body">
    <p><strong>Revenue</strong> grew 18% year over year.</p>
    <ul>
      <li>APAC up <span color="accent">32%</span></li>
      <li>EMEA up 11%</li>
    </ul>
  </text>
  <image x="680" y="160" width="540" height="480" src="/home/user/deck/assets/chart.png" fit="cover"/>
</slide>
```

## Validation red lines (self-check for the most common errors)
The file-edit hook catches many of these; the rest surface at render/export. Self-check ALL of these in your XML before presenting:

1. `slide` missing its `<background>` child; `text/table/chart` missing `font`; `table` missing `height`; area-type shape missing `fill`; `icon`'s `name` not found in Lucide.
2. Referencing a variable name that does not exist in `<design>` (spell-check!).
3. Table grid not exactly filled: some row's colspan sum + rowspan intrusion count ≠ column count (with no merge, "td count ≠ column count"); `rows` array length ≠ logical row count; colspan/rowspan out of bounds or merged regions overlapping; no auto row and sum of fixed row heights ≠ height.
4. A chart series gets no color; a pie/donut with multiple series; non-scatter `values` length ≠ category count; scatter `x`/`y`/`labels` lengths differ; malformed `label-expr` or `label-expr` on scatter; a series `type` outside column/line/area, or a series has `type` while the chart-level type is not one of those three.
5. Bare text mixed with block-level tags inside `<text>`; list nesting deeper than 5 levels; an `<a>` with both or neither of `href`/`slide`, a `slide` referencing a nonexistent page id, or an `<a>` nested inside an `<a>`.
6. Arrays separated with spaces (should be commas); compound values separated with commas (should be spaces); commas inside category names / series labels; commas inside a font `family`/`font` (fallback lists unsupported, write a single Google Fonts name).
7. `dir`/`lang` misplaced: on `<ul>`/`<ol>` (put them on `<li>` items or the parent `<text>`), on `<tr>`/`<td>` (use the `<table>` attribute or `<p dir>`/`<p lang>` inside the cell), `dir` on inline tags other than `<span>` (wrap the segment in `<span dir>` instead), `lang` on any inline tag (no inline form — use the parent block), or `dir="auto"` (only `ltr`/`rtl` exist).

## Layout and consistency checklist

- A valid parse is not proof that every attribute took effect. Check the owning element: e.g. [chart labels](charts-tables.md) use `text-size`, [list spacing](text.md) belongs on `<li>`. Check body and list colors against the actual surface, including default black on dark cards.
- Every element lies fully inside this deck's canvas; elements do not overlap unless the overlap is a deliberate design choice (e.g. text over a background shape).
- Reserve fixed elements and image frames; preserve template slots. Position each group from its last visible line, not a tall empty text box, with margin for estimates. Balance sparse groups in their usable region without filler; preserve intentional whitespace.
- Maintain grid alignment without forcing equal text endings; keep notes with their groups.
- Keep fixed page elements (header, footer, slide number) consistent across slides. On full-bleed background images (`overlay=true`), keep the coordinates and switch to the darkest text color or white, whichever reads on that part of the image — never put a shape behind it. On non-overlay image frames (side/inset/band), keep footers and source notes inside the text column so they never cross an image frame.
- Text over an image uses the darkest text color or white, never a muted or accent color. Put it on the image's calm area (read the image first; on a template page the template rules say what to do instead): if the final crop fits the complete group and padding, the text block moves there — never leave text on a busy part while a calm area stays empty. Only when no calm area is large enough for the text (a user's photo, for example), darken or lighten the text side — background `overlay` (or the gradient form, 3b) on a background image, an 8-digit-hex shape over an image frame — at least 0.6 opaque behind body or small text (under 24 px) and 0.45 behind larger text. Check that the backing covers the last line and padding after wrapping. A panel only where the layout names one: full-bleed-panel uses a semi-transparent panel (an 8-digit-hex fill), overlap-card a solid card; never float an opaque card on a photo. A scrim, fade or panel takes its color from the area it covers — on a dark area the palette color closest to that area's hue (or the darkest text color) at about 0.7 opacity with white text, on a light area the page background color at about 0.8 with the darkest text color — never a color the image does not have.
- Estimate text at the required font and size, then check actual lines and neighboring regions. Neither `shrink` nor an empty fit report guarantees native rendering; keep locked sizes and resolve capacity conflicts.
- Balance visuals and text; use cards sparingly (only when needed for legibility).
- Use the `design.xml` variables consistently across all slides for a coherent deck.
- Never fabricate realistic contact URLs, emails, or phone numbers when filling template contact slots the user did not supply: omit the contact block or put a clearly labelled placeholder in it (e.g. `[Your email]`), and tell the user they can send the real details.
