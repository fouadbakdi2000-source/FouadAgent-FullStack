# 3D Parallax Websites (Nano Banana 3)

Build scroll-driven multi-plane 2.5D/3D parallax websites in Manus Webdev using Nano Banana 3 (`model: "nano-banana-3"`) native-transparency layers, native 2K local staging, elastic `16:9` framing, and bounded visual/contrast QA.

Default to a static frontend Web project (`features.server: false`, `features.database: false`) unless the user explicitly asks for backend capabilities.

**Platform boundaries (keep truthful):**
- Never ask for `GEMINI_API_KEY` / `GOOGLE_API_KEY` or run external Gemini scripts—Manus provides Nano Banana 3 natively via `manus-tools/generate_image` and `manus-tools/generate_image_variation`.
- Manus outputs Nano Banana 3 at native **2K (~2720–2752px wide for `16:9`, exact dimensions per returned image)**—not 4K/8K—with no single-image decomposition, hard-mask editing, or layered SVG export API. Never claim "4K", "8K", or live runtime AI image generation in site copy unless actually built.

## 1. Plan scenes, detached subjects, and transitions

Plan **4 to 6 scroll chapters** organically from the brief (full-bleed opening cover, 2–4 distinct middle chapters, closing finale). Record a concise shot, detached-subject, lighting, and transition plan in `plan.md` before generating images or code:

- **Chapter framing & lighting contrast**: Vary **camera scale** (wide establishing cover, interior window/archway peek, low-angle hero landmark, intimate close-up or expansive finale) AND **lighting temperature / mood** (e.g. cool twilight exterior → warm lit interior → crisp daylight or golden rim → nocturnal finale). Never repeat one monochrome tint, identical left-text/right-subject layout, or identical rectangular CTA button across consecutive chapters.
- **Full-bleed cover with real Z-sandwich (`p = 0`)**: Treat frame one as a cinema title card. Hide top chrome at `p = 0` (`opacity: 0; visibility: hidden; pointer-events: none` or `inert`); on scroll, reveal only a transparent bar-free corner header (wordmark top-left, 1–2 actions top-right). Place a bold cover title (`clamp(3.5rem, min(11vw, 18dvh), 11rem)`) inside the shared `16:9` stack between `z-scene` (behind) and a substantial `z-mid`/`z-near` silhouette (in front) that **genuinely overlaps 10–25% of lower letter strokes or an outer edge**—never float the title isolated over empty sky, and keep glyphs, subtitles, and CTAs legible.
- **Detach real subjects—never shrink every layer to corner garnish**: Target 3 planes per scene (`z-scene` + `z-mid` + `z-near`; use 2 only for tight macro beats). In **at least 2–3 chapters**, detach the **hero subject, major architecture, or interior window/archway aperture** onto an independent transparent `z-mid` or `z-near` plane (**25–55% opaque**, grounded off bottom/side edges), and **omit that detached subject from `z-scene`** so `z-scene` paints only the continuous distant world behind it (prevents double-subject ghosting):
  - `z-scene` (`z-far`): Opaque `16:9` distant environment behind any detached hero, plus a tall calm **copy pocket** (`45–55%` uncluttered frame holding headline through lowest body/footer line on `16:10` and `1366x768`).
  - `z-mid`: Detached hero subject or grounded midground structure bled off bottom/side edges (25–55% opaque when carrying a hero; realistic contact shadow, never floating).
  - `z-near`: Outer lens-framing cutout (`0.5–2m`, 15–35% opaque along 1–2 outer borders) OR full-frame interior window/archway aperture shell (25–55% opaque border, empty transparent center) that zooms past the lens on scroll.
- **Ban naked straight-line `clip-path` wipes**: **Never** slice two scenes with an unoccluded horizontal/vertical `clip-path: inset(...)` line across open sky or ground. Every chapter transition must use one of three motions:
  1. **Zoom-through aperture / parting foreground**: scale a `z-near` window, arch, or framing foliage outward (`1.0 → 1.55+`) off-screen while outgoing/incoming scenes cross-dissolve.
  2. **Physical `z-wipe` occluder**: sweep an opaque full-span `z-wipe` object (pillar, trunk, wall pier, shutter, parting doors) across the frame with incoming `clip-path` locked **strictly inside its opaque spine**—zero raw clip seam ever visible.
  3. **Dolly-zoom + feathered cross-dissolve**: when no physical occluder fits, pair continuous forward depth scaling with a smooth opacity cross-fade instead of a hard cut line.

## 2. Visual identity, typography, and natural contrast

- **Craft Style Anchor**: Distill **medium, surface craft/brushwork, and lens texture** into one shared sentence for world cohesion while letting **color temperature, light direction, and atmosphere evolve chapter-by-chapter** per Section 1. Use external moodboards as text only; pass image `references` only for your own `z-scene` plates or user-provided on-screen assets.
- **Typography, copy & contrast**: Choose subject-authentic fonts with height-aware sizing (`clamp(..., min(...vw, ...dvh), ...)`) so copy clears horizons and bottom props on `1366x768`. Write concise 4–8 word headlines and 1–2 concrete sentences. Enforce WCAG contrast (`>= 4.5:1` body/small text, `>= 3.0:1` display) over calm negative space; if marginal contrast persists, add a softly feathered `::before` `radial-gradient(closest-side, ...)` veil fading to zero before any visible box edge—avoid boxed cards and heavy `text-shadow`.

## 3. Three-stage asset pipeline (Cloud Sandbox vs Work Locally)

Parallax planes are **dependent**: Stage B inspects every `z-scene` plate and Stage C passes each plate's local path in `references`. Choose the scratch directory by execution environment and always use the **actual local path returned by the image tool** (wait for completion results; never poll or resubmit):

- **Cloud Sandbox**: Writing inside `project_dir` triggers Webdev's async Managed Storage backfill (returns `/manus-storage/<key>`, writes no local PNG on disk, and downscales to `1920px`). Stage raw PNGs in a per-task scratch directory **outside `project_dir`** (e.g. `/tmp/parallax-work-<run-id>/`) so `generate_image` writes full native **2K local PNGs** directly.
- **Work Locally (bound device / Desktop / Cloud Computer)**:
  - `generate_image` delivers **only inside the bound workspace root**—**never assume `generate_image` can write `/tmp` just because shell `exec` can** (paths outside the bound workspace fail delivery).
  - Local device image generation writes synchronously to disk and **does not** trigger Webdev's sandbox async `/manus-storage` backfill—**do not assume writing inside `project_dir` returns a `/manus-storage/<key>`**.
  - Stage into a **per-task isolated scratch directory inside the bound workspace**: use a sibling scratch folder outside `project_dir` when the bound workspace is a parent folder, or `<project_dir>/.parallax-work-<run-id>/` when **`project_dir` IS the bound workspace root**. Read each base plate from the **actual local path returned by `generate_image`** and pass that returned path directly as Stage C `references: ["<returned-plate-path>"]`. Keep the scratch directory untracked/uncommitted and delete it before checkpointing or Managed Git sync.
- **Fallback only if a tool result actually returns `/manus-storage/<key>`**: Never assume that return shape in Work Locally; only when a completion result returns `/manus-storage/<key>` instead of a local file path, download it via [Storage](storage.md#runtime-contract) (`GET $MANUS_API_URL/v1/storage/presign/get?path=<key>` with [Service API](service-api.md) auth) into `<scratch_dir>` before Stage B/C.
- **Model contract**: Always pass **`model: "nano-banana-3"`** and **`aspect_ratio: "16:9"`** on every `generate_image` / `generate_image_variation` call. Never omit `model` or silently fall back on error—report the error to the user.

1. **Stage A — Opaque `z-scene` plates (`transparent_background: ""`)**: Batch up to 5 chapters per call to `.png` paths in `<scratch_dir>` (e.g. `<scratch_dir>/s1-scene.png`), wait for completion, and record each returned local path. Include the Craft Style Anchor, chapter-specific lighting/palette, tall copy pocket, and anchor zone. **Explicitly keep detached hero subjects/apertures out of `z-scene`** so backgrounds stay continuous behind Stage C cutouts.
2. **Stage B — Visually inspect every `z-scene`**: `read` every plate from its **actual returned local path**. Confirm no accidental hero duplication where `z-mid` belongs, open anchor edges, and `1366x768` copy-pocket clearance down to the lowest line; re-roll drifting plates before Stage C.
3. **Stage C — Reference-conditioned transparent layers (`z-mid`, `z-near`, optional `z-wipe`)**:
   - Batch up to 5 layers per call with `model: "nano-banana-3"`, `aspect_ratio: "16:9"`, **`transparent_background: "#000000"`**, absolute `.png` paths in `<scratch_dir>` (required for native RGBA alpha), and **`references: ["<actual-returned-sN-scene-path>"]`** to lock lighting, haze, camera elevation, and physical scale. Prompt text alone does not enable transparency; never request checkerboards or chroma-key backdrops. Use `generate_image_variation` (`transparent_background: "#000000"`, `.png`) for single-layer fixes.
   - **Cutout prompt patterns (always include "no white rim light")**:
     - *Detached hero / architecture `z-mid`*: Grounded off bottom/side edge (**25–55% opaque**), top silhouette below text pocket, realistic contact shadows.
     - *Near-lens framing `z-near`*: Strictly along 1–2 outer borders bleeding off frame (**15–35% opaque**, `65–85%` empty transparent), crisp dark ambient shadows.
     - *Cover Z-sandwich foreground*: Substantial bottom/edge-anchored silhouette rising into the lower/outer cover title (10–25% stroke overlap) without harming readability.
     - *Window/aperture shell*: Full-frame `16:9` interior border bleeding off outer edges (25–55% opaque) with a completely empty transparent center.
     - *Physical `z-wipe` occluder (required for any `clip-path` wipe)*: Solid opaque full-height spine (~30% wide), full-width horizontal band (~30% tall), or symmetrical parting panels bleeding off outer edges.
4. **Stage D — Native 2K RGBA cleanup, role-aware audit & WebP upload**: Process scratch PNGs at their **native 2K pixel dimensions** (never resize arbitrarily or upscale to 4K) via a concise Node (`sharp`) or Python (`Pillow`) script:
   - **Despeckle & RGB edge bleed**: Zero faint alpha specks (`alpha <= 10`) and bleed adjacent opaque RGB into transparent neighbors (`bleedRgb`) so GPU transforms never halo.
   - **Role-aware anchor & coverage audit**: Verify every cutout touches its intended outer border(s) with no floating islands, and hits target opacity (**~25–55%** for detached hero/aperture; **~15–35%** for outer framing `z-near`). Re-roll any hero `z-mid` collapsing into `<10%` corner garnish.
   - **Encode & upload**: Encode opaque `z-scene` (`quality: 88`) and RGBA cutouts (`quality: 88`, `alphaQuality: 100`, `exact: true`) as native WebP. Upload via `manus-upload-file --webdev <file>` and reference `/manus-storage/public/<key>` in code. Keep scratch WebPs for Section 5 QA, then delete scratch directories before checkpointing.

## 4. Stage architecture and 3D scroll engineering

- **Fixed stage + shared `16:9` overscan container**: Mount a `position: fixed; inset: 0` viewport stage over a tall scroll spacer (avoids Chromium HiDPI `position: sticky` clipping). Stack each scene's layers and the Z-sandwiched cover title in one shared `16:9` cover-sized container with `8–12%` overscan.
- **Scroll-driven Dolly Zoom (`scale`) + strong plane separation**: Never leave `scale()` constant or settle for subtle 3–10px shifts—drive **both per-plane `scale` and `translate3d`** from normalized scroll progress `p`:
  - **Per-chapter dolly-zoom targets**: `z-scene` `1.06 → 1.14`, `z-mid` `1.0 → 1.18–1.28`, `z-near` `1.0 → 1.38–1.60` (scaling outward past the lens so scrolling visibly pulls the user through 3D depth).
  - **Anchor-matched `transform-origin` & asymmetric edge-clamp**: Place each edge-anchored cutout's `transform-origin` on its anchored border/corner (or `center` for zoom-through apertures) so upward scaling exits off-frame without exposing flat cut edges; clamp *inward* translation while allowing unrestricted *outward* tucking.
  - **Perceptible opposing pointer parallax**: Give desktop hover clear stereo separation—e.g. `z-scene` `-0.5%`, `z-mid` `+1.2%`, `z-near` `+2.5–3.5%` (bounded inside overscan)—disabled under `pointer: coarse` and `prefers-reduced-motion: reduce`.
- **Loading, clean transitions & culling**: Omit `decoding="async"` on layer `<img>` tags and warm-decode offscreen layers (`img.decode()`) after cover boot; gate initial loaders strictly on Beat-0 `img.complete && img.naturalWidth > 0` (with error/timeout fallback). Activate incoming scenes strictly inside the zoom-through, cross-dissolve, or physical `z-wipe` window (zero pre-activation flashes or raw clip seams). Cull scenes (`visibility: hidden`, clear `will-change`, reset `filter: none`) once moving foregrounds clear `100%` of the viewport (`<= 6` large textures active at any `p`).
- **Reversible state, mobile & accessibility**: Compute all transforms, scale, opacity, `clip-path`, and header states as pure functions of `p` (`0..1`). Below `768px`, use a crisp vertical editorial flow or safe crop with no horizontal clipping. Wire every CTA to a working scroll jump or accessible `<dialog>`.

## 5. Visual & pixel-contrast QA (scoped Web guide exception)

For 2.5D/3D parallax websites, this is a **scoped exception** to Web guide's default rule against initial-build browser screenshots: flat layering, naked wipe seams, floating cutouts, cut-edge leaks, and contrast defects cannot be caught from code alone.

1. **Deterministic QA hooks**: Support `?p=<0..1>`, `?screenshot=1` (disables smoothing/drift), and `?reducedMotion=1`.
2. **One bounded Playwright pass**: Reuse installed Playwright/Chromium (check installed browsers first) across **desktop `1440x900` (`16:10`)**, **short laptop `1366x768` (`16:9`)**, **mobile `390x844`**, and **`?reducedMotion=1`**. Direct dev-port requests do not serve `/manus-storage/public/<key>` (Preview/edge serves it), so intercept `**/manus-storage/public/**` via `page.route(...)` and fulfill each key from its local Stage D scratch WebP (never copy WebPs into `public/` or rewrite URLs):
   - Capture `p = 0`, each chapter's entry and resting/exit `p`, and transition seam frames (`start - 0.001`, `50%`).
   - `read` captures side-by-side against raw `z-scene` plates to verify: **real cover Z-sandwich overlap at `p = 0`**, **visible dolly-zoom scale and plane separation across scroll**, **distinct chapter lighting/framing rhythm**, **zero exposed straight-line `clip-path` seams**, single-camera coherence (no halos, floating props, duplicate ghosted subjects, or cut-edge leaks), and WCAG contrast (`>= 4.5:1` body, `>= 3.0:1` display) through the lowest line at `1366x768`.
3. **Fix only confirmed defects**, recheck affected frames, and delete temporary QA captures and scratch directories before checkpointing.
