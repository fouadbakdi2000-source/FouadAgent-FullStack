# Native PowerPoint tables and charts

Use the common coordinates, font and color variables from the deck. Keep the checks in the XML syntax guide in force.

## `<table>` — table
Budget wrapped headers as well as body rows; check the actual table bottom and clearance to notes/footer. Increasing an outer box alone does not fit its cells.
```
columns   column-width weight array, normalized to table width ("2,5,3" or px values both work), defaults to equal width
height!   total table height, px, required — a MINIMUM, not a cap: rows share it, but a row whose text needs more grows downward and the table extends past `height` (PowerPoint behavior; preview and export match). Elements below must clear the table's real height, not just `y + height`
rows      row-height array, mixing numbers/auto ("56,auto,auto"), defaults to all auto; length must = the number of logical rows (count of <tr>); auto = evenly split the space left after subtracting fixed rows from height (NOT content-based autofit); every row height is a minimum (see `height`); no auto row and sum of fixed rows ≠ height → error. Fit check before writing, per row: lines that fit = (row height − top/bottom padding) ÷ (font size × line-height); lines needed per cell ≈ characters ÷ ((column width − left/right padding) ÷ (font size × 0.55)) for Latin text, using font size × 1.0 per CJK character; if any cell needs more lines than fit, shorten the text, widen that column, raise `height`, or move elements below — never rely on the row shrinking other rows
font!  size  color  align  line-height   cascade to all cells, overridable per tr/td
padding   default cell inner padding, 1/2/4 px values (CSS order), default "0 4.32" (0.06 in left/right)        anchor  default middle (note: differs from text's top)
align     unset = cells center horizontally, rtl→right (note: differs from text's dir-following start edge)
fill / header-fill    background, solid only. header-fill = header (the first H logical rows, see below); priority td > tr > header > table level
border-h / border-v / border-outer / header-border    row lines / column lines / outer frame / header bottom line; value is a compound "[width] [style] color", component order is fixed, the first two are omittable (e.g. "brand", "2 brand", "dash #E0E0E0", "1 dot #CCC"); style is solid|dash|dot only; width 0 = explicitly no line (overrides lower-priority lines); default is no lines
border-top / border-right / border-bottom / border-left    single outer-frame edges, override the corresponding edge of border-outer
```
Child tags: `<tr>` (may carry fill + the five cascade items applied to the whole row), `<td>` (may additionally carry anchor/padding/wrap/colspan/rowspan + cell-level borders: `border` for all four sides and `border-top/right/bottom/left` for single sides, same compound value; priority cell single side > cell border > table level — a cell-side value fully replaces the table-level line on that side, incl. width 0 to explicitly remove it; content follows the [text content model](text.md): clean inline OR all block tags).

**Merged cells**: `colspan`/`rowspan` follow HTML semantics (default 1); **cells covered by a merge are not written**. Iron rule: each logical row is covered by **exactly N columns** — mental check: sum of this row's td colspans + cells intruding into this row from rowspans above = N; with no merges it reduces to "exactly N td per row". A merged cell's styles (fill/anchor/padding/cascade items) all go on the starting td and apply to the whole region; header depth H = the max rowspan among the first row's td (H=1 with no merge), header-fill covers the first H rows, header-border is drawn at the bottom edge of row H.

```xml
<table x="80" y="160" width="1120" height="280" columns="3,2,2,2" rows="40,40,auto,auto" font="body" padding="10 14" header-fill="brand" header-border="2 brand" border-h="1 dash #E0E0E0">
  <!-- Two-row grouped header: H=2 -->
  <tr color="#FFFFFF"><td rowspan="2">Product Line</td><td colspan="2">First Half</td><td rowspan="2">Q3</td></tr>
  <tr color="#FFFFFF"><td>Q1</td><td>Q2</td></tr>   <!-- 2×1 + intrusion 2 = 4 = N ✓ -->
  <tr><td>Cloud Services</td><td>120M</td><td>150M</td><td>210M</td></tr>
  <tr fill="#FFF2CC"><td><strong>Total</strong></td><td>120M</td><td>150M</td><td>210M</td></tr>
</table>
```

## `<chart>` — chart
```
type!     bar column line area pie donut scatter (these 7 only, no combo —— see combination charts); semantically = the default rendering of each series
font!     font shared by axis ticks / legend / data labels / axis titles; text-size overrides the variable size (12 when a literal font is unset); text-color default #666666 (MUST set a light text-color and lighten gridline-color when the chart sits directly on a dark surface — not inside a light card/panel — the file-edit hook flags charts on dark surfaces with low-contrast text-color)
categories  category-text array (omit for scatter; category names may not contain commas)
color       color array: assigned to each series in order; for pie/donut assigned to each slice (length must be ≥ category count)
legend      none(default)|top|bottom|left|right
data-labels default false; when true, non-scatter series use label-expr when present (otherwise Cartesian charts show raw values and pie/donut show their computed shares); scatter uses labels when present, otherwise raw coordinates
x-axis / y-axis  axis toggles, default true (ignored by pie/donut)   y-min / y-max  value-axis range, default auto
y-format    number(default)|percent|thousands  value-axis tick number format
x-title / y-title   axis title strings (y-title rotates 90° along the axis; the chart title is still laid out with an adjacent text)
gridlines   none|h|v|hv, default follows the value-axis direction and its toggle (column/line/area=h, bar=v, scatter=hv); when written explicitly it decouples from the axis toggle (minimalist look with ticks but no lines: gridlines="none")
stack       none(default)|normal|percent  stacking, bar/column/area only; percent = percentage stacking (each bar stretched to 100%, value axis auto 0%~100%, y-min/max/format ignored)
smooth      smoothed curve, line only
y2-min / y2-max / y2-format / y2-title   secondary-axis set of four, same semantics as the primary y series; ignored if no series is on secondary
gap-width   bar gap as a percentage of bar width, 0~500, default 150, larger = thinner bars (bar/column only; the only lever for bar thickness, increase e.g. to 300 when categories are few and the chart is wide)
fill-opacity  area fill opacity, 0~1, default 1 (area only; lower e.g. to 0.6 when layers overlap)
line-width  line thickness, px, default 2 (line/area only)   line-dash  solid|dash|dot, default solid (line/area only)
marker      data-point marker toggle, default false (line/area only; scatter always has markers)
marker-size marker size, px, 2~72, default 5 (effective on line/area when marker is on; always effective for scatter)
gridline-color  primary-axis gridline color, default light gray (Cartesian types; must be lightened explicitly when the chart sits on a dark surface)
hole-size   donut inner-radius ratio, 0~1, default 0.55 (donut only)
```
y-series parameters refer to the **value axis** (a bar's value axis is horizontal); x-series refer to the category axis — except the x-axis / y-axis toggles, which name the horizontal and vertical axis: on a bar chart y-axis="false" hides the category names.

Child tag `<series name? values color? label-expr? labels? type? axis?>` (always an empty element):

- `values` numeric array, length must = category count; accepts pure numbers only (not `"45%"`, `"120M"`)
- `label-expr` non-scatter data-label template, evaluated independently for every current value whenever data changes. Use `{value}` or `{value:format}`; safe arithmetic with numeric constants is allowed inside the placeholder (`+ - * /`, normal multiplication/division precedence). Supported formats are `.0f`~`.6f`, `,.0f`~`,.6f`, and `.0%`~`.6%`. Literal prefixes/suffixes stay outside the placeholder: `{value:.0%}` turns `0.78` into `78%`, `${value:,.0f}` turns `12400` into `$12,400`, and `¥{value / 10000:.0f}万` turns `34000000` into `¥3400万`
- `labels` display-text array: use it only on scatter to name individual points; its length must equal the parallel `x`/`y` arrays and its text may not contain commas. On non-scatter charts use `label-expr` instead
- `color` single value, overrides the chart-level assignment; every series/slice must resolve a color from one of the two color levels
- Pie/donut have **exactly one series**. Scatter is the exception: a series uses parallel `x`/`y` arrays (equal length)
- **Combination chart**: `type="column|line|area"` overrides this series' rendering (only when the chart-level type is also one of these three, otherwise a validation error); `axis="primary|secondary"` (default primary) attaches to the left/right axis, any series on secondary makes a right-side secondary axis appear (e.g. "revenue bars + growth-rate line"). type and axis are independent; gridlines only follow the primary axis

**No** chart-title parameter (lay it out with an adjacent `<text>`). Use XML dimensions, label lengths and font sizes to budget space for labels, ticks and axis titles, including zero/negative values and both axes. Labels must clear other labels, bars, lines and axes; use supported formatting, more room or fewer labels without changing data. These estimates do not verify native PPTX placement. Do not export or present for QA. Do not invent label-position attributes. Chart values must reflect real data from your research — never invent numbers.

```xml
<!-- Multi-series column chart -->
<chart type="column" x="80" y="160" width="560" height="360" font="body" categories="Q1,Q2,Q3" color="brand,#A5A5A5" legend="bottom">
  <series name="Cloud Services"   values="1.2,1.5,2.1"/>
  <series name="Enterprise Software" values="0.8,0.9,1.0"/>
</chart>

<!-- Pie chart: the label expression is recalculated from each current value -->
<chart type="pie" x="720" y="160" width="400" height="360" font="body" categories="East,South,North" color="brand,#5B9BD5,#A5A5A5" data-labels="true">
  <series values="0.45,0.30,0.25" label-expr="{value:.0%}"/>
</chart>

<!-- Scatter uses explicit point labels; it has x/y rather than values -->
<chart type="scatter" x="720" y="160" width="400" height="360" font="body" color="brand" data-labels="true">
  <series x="12,18,25" y="0.34,0.51,0.22" labels="Alpha,Beta,Gamma"/>
</chart>

<!-- Combination chart: revenue bars (left axis, thousands) + growth-rate line (right axis, percent) -->
<chart type="column" x="80" y="160" width="1120" height="400" font="body" categories="2024,2025,2026" color="brand,#E8A33D" legend="bottom" y-format="thousands" y-title="Revenue (K)" y2-format="percent" y2-title="Growth Rate">
  <series name="Revenue"     values="8200,12400,18100"/>
  <series name="Growth Rate" values="0.33,0.51,0.46" type="line" axis="secondary"/>
</chart>

<!-- Percentage stacking: composition over time -->
<chart type="column" x="80" y="160" width="560" height="360" font="body" categories="2024,2025,2026" color="brand,#5B9BD5,#A5A5A5" stack="percent" legend="bottom">
  <series name="Own Brand" values="120,180,260"/>
  <series name="Reseller"  values="200,190,180"/>
  <series name="Other"     values="80,70,60"/>
</chart>
```
