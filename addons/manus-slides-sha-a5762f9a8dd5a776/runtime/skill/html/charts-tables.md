# Tables and charts in HTML slides

Use only the [approved CDN libraries](authoring.md) and load them only on pages that use them. Check wrapped headers, each cell and the actual table bottom against the footer. For charts, check labels, ticks and axis titles against the plot edge, bars, lines and each other, including zero/negative values and both axes; allow more room or reduce label density without changing data.

- Default to a cleanly styled HTML table when the audience needs exact values, multi-dimension comparisons, or several series — a table is often the better choice, not the fallback.
- Reach for a chart only when the *shape* of the data carries the message: trend, distribution, proportion, ranking.
- Chart rules: Chart.js v3 syntax only (no v2 idioms like `horizontalBar`); ALWAYS disable animation (`options: { animation: false }`) so screenshots and exports capture the finished chart; ALWAYS wrap each `<canvas>` in a parent div with an explicit pixel height, e.g. `<div style="height: 300px;"><canvas id="chart1"></canvas></div>`; at most one chart or image per column and never stack charts/images vertically; no radar charts; derive series colors from the deck palette. Use Chart.js for standard charts and D3.js only for custom visualizations Chart.js cannot express.
- D3 scripts must be idempotent: render into a dedicated container and clear it first (e.g. `d3.select('#viz').selectAll('*').remove()`) — the Studio editor saves the rendered DOM back into the file, so a non-idempotent script draws the chart twice on the next render.
- Chart only real data collected in this session and cite the source in small text near the chart or table. Never fabricate numbers.
