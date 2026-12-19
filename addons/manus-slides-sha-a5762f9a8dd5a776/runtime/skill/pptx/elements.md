# PowerPoint shapes, images and icons

## `<shape>` — geometric shapes (cards, color blocks, dividers, connectors, flowchart shapes)
```
type!    rect ellipse line elbow curve arrow chevron diamond triangle parallelogram trapezoid pentagon hexagon star —— the 14 common ones; all 187 OOXML preset names may be used by their original name (e.g. cloud)
fill     required for area types (solid color, one <fill> child, or "none" — a transparent background must be explicitly "none"); ignored for line types
stroke   stroke color; stroke-width default 1. Line types have a stroke by default (#000000/1px), area types have none by default
stroke-dash    solid|dash|dot, default solid, applies to all types (dashed dividers / helper boxes)
corner-radius  effective on rect only, px
arrow-start / arrow-end   none|arrow, effective on line types (line/elbow/curve) only
head-ratio     0~1, default 0.5, effective on arrow/chevron only: head depth ratio, use a small value (e.g. 0.3) for flat/long arrows
shadow
```
Line types (`line`/`elbow`/`curve`) share two-endpoint positioning: drawn from `(x,y)` to `(x+width, y+height)`; horizontal line `height="0"`, vertical line `width="0"`, width/height may be negative to express leftward/upward. `line` is straight, `elbow` is an L-shaped bend, `curve` is an S-shaped curve (bend point not adjustable; for a special bend, stitch multiple `line`s). Connector endpoints align by coordinate and do not snap to shapes.

**Shapes hold no text** — overlay a separate `<text>` with all lines and padding inside the colored region, clear of dividers. Center short labels with `align="center" anchor="middle"` when appropriate; check actual glyph clearance, not just intersecting boxes. When placing a text label across a connector line or dashed schematic border, give the `<text>` a solid `fill` matching the underlying surface or place the text outside the stroke bounds.

```xml
<!-- Card + text on the card -->
<shape type="rect" x="80" y="160" width="340" height="200" corner-radius="12" fill="#FFFFFF" shadow="true"/>
<text x="80" y="160" width="340" height="200" font="body" align="center" anchor="middle">Text overlaid at same coordinates</text>

<!-- Decorative line / flow arrow / L-shaped connector / dashed helper box -->
<shape type="line" x="80" y="130" width="120" height="0" stroke="brand" stroke-width="3"/>
<shape type="elbow" x="420" y="220" width="200" height="160" arrow-end="arrow"/>
<shape type="rect" x="700" y="120" width="300" height="180" fill="none" stroke="#999999" stroke-dash="dot"/>
```

## `<image>` — image
```
src!     absolute local path (POSIX or Windows drive-absolute) or HTTP(S) URL (a relative path like ./assets/x.png is a validation error — it is never uploaded and renders broken)
fit      cover(default, crop to fill) | contain(fully shown with letterboxing) | stretch(stretched/distorted)
mask     shape mask, same values as shape's type (ellipse=round avatar), default rect
corner-radius  effective only when mask="rect"
crop-left/top/right/bottom  RATIO cropped inward from each edge, 0~1, default 0; unset means no crop
stroke / stroke-width / stroke-dash  stroke, reuses shape syntax (no border by default, strokes along the mask shape)
flip-h / flip-v  mirror flip, default false (use for subject facing direction; rotation cannot replace it)
shadow / opacity (lower opacity to use as a background texture)
```
Follow the design brief's Slide Map. Use the Image frames table's x/y/width/height directly only on the 1280×720 reference canvas. On any other canvas, reflow the frames and text boxes to stay entirely inside the actual page, keeping the item count and each image's `aspect_ratio` (see [visuals](../visuals/generation.md)). Generate one distinct image file per final frame with `slides/generate_fast_cheap_image`; never crop one file into several frames. A full-canvas frame may be written as `<background type="image">`.

`crop-*` is mainly produced by the editor writing back a crop; unless an exact ratio is known, leave cropping to `fit="cover"`. An image that shares a card with text fills the card's full height on one side (or its full width on top), and the text takes the rest — never a small image floating in an otherwise empty card. Cutouts use `fit="contain"` and have no frame unless marked `(cutout on plate)`: then the cutout occupies the final frame instead of a separate image.

```xml
<image src="/home/user/deck/assets/team/cto.jpg" x="120" y="200" width="160" height="160" mask="ellipse"/>
<image src="/home/user/deck/assets/product.png" x="400" y="180" width="480" height="300" fit="contain" corner-radius="16" shadow="true"/>
<image src="/home/user/deck/assets/cover.jpg" x="400" y="180" width="480" height="300" stroke="brand" stroke-width="4"/>
```

## `<icon>` — icon (built-in vector icons, visual anchors for feature lists / advantages / flows)
```
name!    Lucide icon name, kebab-case (e.g. circle-check / mail / trending-up / rocket). Vocabulary = the full Lucide set (1600+); a name not found is a validation error
color    single-color tint, default #000000; prefer referencing a <design> variable to follow the theme color, and remember to lighten it on dark-background pages
all others are common parameters + shadow, no private parameters
```
- Icons are always square in ratio: when `width ≠ height` they scale by the smaller side and center, without stretching; the normal way is to make the two equal.
- Use sparingly: prefer small (24~48px) and single-color; large sizes (64px+) only as decoration with reduced opacity; not every paragraph needs an icon.
- Common name reference: `check circle-check x arrow-right chevron-right trending-up chart-column chart-pie target user users briefcase handshake mail phone send globe map-pin calendar clock settings zap rocket lightbulb sparkles award star shield-check lock search file-text clipboard-list database cloud dollar-sign wallet package truck cpu`

```xml
<icon name="rocket" x="120" y="200" width="40" height="40" color="brand"/>
<icon name="trending-up" x="1040" y="480" width="180" height="180" color="#7DD3E0" opacity="0.15"/>  <!-- large decorative icon on a dark page -->
```
