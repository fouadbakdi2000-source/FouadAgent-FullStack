---
name: stone-polishing
description: Iterative Refinement & Continuous Polish Skill for FouadAgent (مهارة صقل الحجر): transform rough initial code into a polished, production-grade masterpiece through structured, non-repetitive enhancement passes until manually stopped or all quality layers are complete.
---
---


# Stone Polishing Discipline (مهارة صقل الحجر)

Apply this workflow whenever the user requests continuous improvement, deep refinement, or activates iterative polishing mode on any project, game, or application. Treat the initial version as a rough stone that must be carved and polished layer by layer.

## 1. Strict Anti-Repetition Rules (منع التكرار والتحايل)
- **Zero Identical Writes:** Never rewrite the same code or produce the exact same line count twice. Every `write_file` call MUST introduce genuine, measurable additions or improvements over the previous version.
- **No Fake Loops:** Never run empty `print` or `sleep` loops without performing actual code upgrades between iterations.
- **Read Before Polishing:** Always inspect the current file state (`read_file`) before applying the next polish pass so new features build on top of existing logic rather than overwriting or resetting progress.

## 2. Progressive Polishing Layers (طبقات الصقل التصاعدية)
Execute improvements sequentially across distinct engineering passes:
1. **Pass 1 — Core Mechanics & Physics:** Solidify movement, collision detection, state management, and zero-error execution.
2. **Pass 2 — Visual Detail & Art Upgrade:** Replace all placeholder shapes (`fillRect` blocks) with detailed 16x16+ Pixel Art arrays, multi-frame animations, layered backgrounds, and lighting/shadows.
3. **Pass 3 — Audio & Juiciness (المؤثرات والحيوية):** Synthesize procedural sound effects via Web Audio API, add particle effects (dust, sparks, coin bursts), and screen feedback.
4. **Pass 4 — Content, Levels & Progression:** Expand gameplay depth with multiple stages, varied enemies, collectibles, score multipliers, and balanced difficulty.
5. **Pass 5 — Mobile UX & Viewport Perfection:** Enforce responsive layout (`100vw`, `overflow-x: hidden`), `direction: ltr` touch controls, multi-touch support, and clean start/game-over screens.

## 3. Pass Tracking & Continuous Execution
- **Header Changelog:** At the top of the target file, maintain a concise comment tracking completed passes (e.g., `<!-- Polish Pass #2: Added Pixel Art Sprites & Parallax Sky -->`).
- **Stay in the Tool Loop:** Do NOT send a final text response that terminates the session until all 5 polishing layers are genuinely implemented and verified, or until the user manually interrupts/stops execution.
