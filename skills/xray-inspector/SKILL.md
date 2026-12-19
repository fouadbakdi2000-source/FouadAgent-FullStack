---
name: xray-inspector
description: MANDATORY AUTO-TRIGGER: Load and execute this skill IMMEDIATELY whenever you build or modify any HTML/JS game or UI, OR whenever the user reports any visual bug, layout issue, floating character, or runtime error.
---

# X-Ray Inspector & Self-Audit Discipline

1. **ASCII Visual Dump:** Use `termux_run` with a Python script to parse sprite arrays or drawing logic in `renderer.js` and print an ASCII visual representation in the terminal to verify real pixel details instead of plain `fillRect` boxes.
2. **Bounding Box & Viewport Audit:** Mathematically check player, ground, platform, and enemy coordinates (`player.y + player.height === ground.y`) to ensure zero floating elements, and verify mobile responsiveness (`max-width: 100vw`) and `direction: ltr` controls.
3. **Cross-File Integrity Check:** Verify all function calls, variables, and script imports across `index.html` and separate `.js` files.