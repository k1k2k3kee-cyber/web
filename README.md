# GrapeGuard 2.0 — Interactive Project Showcase

A responsive, purple-themed project website built with vanilla HTML, CSS and JavaScript. No framework or build step is required.

## Run locally

1. Extract the ZIP and open the `grapeguard-website` folder in Visual Studio Code.
2. Open `index.html` in a browser, or use VS Code **Live Server**.
3. Alternatively, run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Files

- `index.html` — semantic page structure, project story, prototype gallery, interactive science lab, results and selected references.
- `styles.css` — visual design, responsive layouts, CSS 3D exploded model, transitions and reduced-motion support.
- `script.js` — navigation, scroll progress, reveal animations, image lightbox, draggable/slider-controlled model rotation, layer inspection and illustrative pH interaction.
- `assets/` — project photographs and grape hero image.

## Scientific accuracy notes

- The tested prototype uses a bamboo frame, base, polypropylene (PP) liner, micro-perforated PP sheet, solid PP cover and red-cabbage anthocyanin on filter paper.
- The report describes a prototype scale of 1:3 and dimensions of 15 × 20 × 10 cm.
- The commercial-scale molded-pulp composite and Nylon 6 package (45 × 60 × 30 cm; approx. 5.5 kg capacity) is a proposal, not the tested prototype.
- The interactive pH colour spectrum is an educational illustration based on cited literature. It is not a calibrated response curve for the team's indicator; the report says pigment-source differences matter and does not establish exact thresholds for the prototype.
- The reported five-day results are shown as findings from the team's report: mass loss 0%, 1%, 3%, 3.03%, 3.07% (developed) and 0.98%, 11.76%, 18.62%, 22.81%, 26.14% (standard); berry firmness 11.57 to 11.50 N vs 11.5052 to 11.33 N; rachis ΔE 54.13, 61.31, 65.04, 63.07, 64.20 vs 63.33, 69.24, 78.30, 85.40, 92.70.
- PCM and SO₂-releasing paper are presented as considered/recommended future concepts, not materials tested by the team.
- The Nubaria visual is an illustrative location cue, not a navigable map; no precise farm coordinates were supplied.
- The source report identifies Group 10222 but the material used for this site did not provide a verified member/role list. No names have been invented.

## Validation

JavaScript syntax checked with Node. CSS parsed with `tinycss2`. HTML parsed and local asset paths checked; the browser-rendering smoke test could not complete in this environment, so visual QA on desktop/mobile should still be performed in a local browser.

## Cinematic motion update

- Hero and closing use a newly generated looping animated grape visual (`assets/grapes-cinematic.gif`), not the report cover screenshot.
- The hero includes continuously drifting particles, animated aurora lighting, floating tags and rotating orbital rings.
- The package model has a slow idle rotation; dragging pauses the idle motion until reset.
- Result figures count up when the evidence panel enters view, while chart bars and section lighting animate automatically.
- Users who enable reduced-motion preferences receive a calmer static presentation.

\n## GrapeGuard 2.2 updates
- Replaced the synthetic-looking hero GIF with an original SVG grape illustration authored directly in code using gradients, highlights and botanical leaves.
- The anthocyanin/pH demonstration starts automatically when the visitor scrolls into the science lab. Its colour and illustrative pH value cycle automatically; the slider remains available for manual exploration.
- The pH demonstration is explicitly educational and is not presented as a calibrated sensor or measured prototype output.
