# PowerPoint text and typography

## `<text>` — text (titles, body, lists all use it)
Container attributes:

```
font!    font variable or literal (variable carries its own size)
size     px; overrides the variable size when written explicitly; defaults to 18 for a literal font when unset
color    default #000000        align    left|center|right|justify, default follows dir (ltr→left, rtl→right)
line-height  multiplier, default 1.2   anchor   top|middle|bottom vertical alignment, default top
padding  1/2/4 px values (CSS order), default 0
autofit  none|shrink, default none (shrink is only for unlocked text within its allowed range, never an exact size requirement or proof of fit)
wrap     true|false, default true (false = no wrapping, single-line overflow)
writing-mode  horizontal|vertical, default horizontal (vertical = East Asian vertical layout, see below)
fill     box background (solid color, or one <fill> child for gradient/image box fills)   shadow
```
Content is one of two forms, NEVER mixed: **clean text** (may contain inline tags, treated as a single paragraph) or **all block-level tags**; mixing them is illegal.

- Block-level: `<p>`, `<ul>` (`bullet` allows a custom single-character symbol, default •, inherited from parent when a child omits it), `<ol>` (numbering 1. 2. 3. only), `<li>`; nest `<ul>/<ol>` inside `<li>` for multi-level lists (at most one nested list per `<li>`), up to 5 levels.
- Inline: `<strong>`(bold) `<em>`(italic) `<u>` `<s>` `<sup>`(superscript) `<sub>`(subscript) `<span>`(pure attribute holder) `<a>`(hyperlink), all can carry `font/size/color/highlight` (highlight = text background highlight color), and can nest within each other (max depth 20). **`<b>` and `<i>` are not supported**, only the semantic forms; `<sup>/<sub>` are for `H<sub>2</sub>O`, `x<sup>2</sup>`, etc.
- `<a>` hyperlink: `href` (external URL) and `slide` (target page id) are **mutually exclusive, exactly one required**; referencing a nonexistent slide id is an error; **no automatic underline/link color** (for the traditional look, nest `<u>` or add `color` yourself); an `<a>` may not nest another `<a>`, and may not contain block-level tags.
- Vertical `writing-mode="vertical"`: characters upright, top-to-bottom within a column, columns right-to-left (Chinese/Japanese covers/poetry). `align`/`anchor` value names are unchanged, but their axes rotate 90° with the text (align controls vertical position within a column, anchor controls overall horizontal position, top = toward the right-most first column). Rotating Latin text 90° is not vertical layout — use `rotation`.
- `font/size/color/align/line-height` can be written on the container/`<p>`/`<li>`/inline and override level by level (field-level merge). A font variable sets both fields: `font="heading"` on a `<p>`, `<li>` or inline also brings the heading size and replaces the size inherited from the box; to change only the family inside a box, write the size too (`<p font="heading" size="22">`).
- `font` does not supply ink. Set a readable base `color` on `<text>` for the actual surface. A title `<p>` can override it; a sibling list inherits the container, not the title. Without a color the default is black.
- Set `space-before`/`space-after` on `<p>` or `<li>` (default 0), not `<ul>`/`<ol>`. For a gap above a list, use its first `<li>`.

For RTL or mixed-language text, read [direction and language](bidi.md) first. After style edits, check spaces, reading order and all language-specific marks in the rendered text. For formulas, verify subscripts, superscripts and slash spacing; a valid parse is not proof of legibility.

### Line height and title fit

- Check final lines for lone words, CJK characters or punctuation. Widen within the grid or rephrase without losing meaning; preserve required wording, units and language-specific spacing. Recheck line count and neighbors; do not compress line spacing.
- Multi-line non-Latin `line-height` (overrides tighter template values such as `0.88`–`1.0`): Arabic text running to 2+ lines takes `line-height` `1.4` or more (its dots and vowel marks reach above and below the letters, touching across lines at `1.2`); multi-line CJK headings take `line-height` `1.15`–`1.25` (square CJK strokes collide at `0.88`–`1.0`), while multi-line CJK body paragraphs (3+ lines) take `1.45`–`1.55` for screen readability (do not crush body prose to `1.22`–`1.32`).
- **Not available**: `<br>` (use multiple `<p>`), `<h1>~<h6>` (a heading is just large-size text), `letter-spacing`, columns, first-line indent. Leading spaces inside `<p>` are stripped by HTML/XML whitespace collapse — never pad text with spaces to clear an `<icon>`; offset the `<text>` `x` coordinate past the icon instead.
- Use `wrap="false"` for one-line text; it prevents wrapping, not overflow. For template titles, check actual font/weight, full block height and the next block. Try available width and safe phrase breaks first. Only for unlocked titles, use smaller same-role variables (e.g. `display` → `display-m` → `display-s`), or an explicit size at least 70% of the sample if none exist. Keep the sample size for comparable text. Without the font, fallback widths and character estimates are not proof. `autofit="shrink"` does not guarantee native export fit; compare estimated line heights with the XML box and nearby elements. Do not export or present for QA.
- Wrap `display` and `heading` titles in `<strong>` when the brief calls for bold (except 400-only families). Titles take at most two lines with no lone final word, character or punctuation. Estimate width for planning only (~0.55 × size per Latin/Arabic character, ~0.60 bold, 1.0 CJK). For KPI figures, keep precision and units together and clear of side labels. Use available width or reflow first; a phrase break needs one `<p>` per line and room for the full stack. Template titles follow the rule above; other unlocked titles stay within their role range. Preserve required wording and locked sizes; change the layout or resolve the conflict rather than silently shrinking.

```xml
<text x="80" y="200" width="560" height="300" font="body" line-height="1.4">
  <p font="heading" size="24">Q3 Highlights</p>
  <ul bullet="✓">
    <li>Revenue up <strong color="brand">45%</strong></li>
    <li>See the <a href="https://example.com/report"><u>annual report</u></a></li>
  </ul>
  <p><a slide="chapter-1" color="brand">01 Market Review →</a></p>
</text>
```
