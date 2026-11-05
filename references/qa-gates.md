# QA Gates v2 - nothing ships with an open FLOOR or REFLEX finding

Run `node docs/skills/raktim-ranjit-design-skill/scripts/slop-scan.mjs <paths>` first (mechanical gates), then walk the judged gates, then verify visually.

## 1. Mechanical (slop-scan) - fix every FAIL, fix-or-waive every REFLEX
## 2. Visual verification (mandatory, batched)
Render at 375, 768, 1440 (and 1920 for container cap; 1280x800 for the fold). Playwright chromium is preinstalled: `require('playwright')`, `chromium.launch()`, `deviceScaleFactor: 2` for user-facing shots. Take ONE batched round: capture, list every defect, fix as a batch, re-capture at most once or twice. Also capture with `reducedMotion:'reduce'` and with JS disabled. Look at the screenshots; do not claim success from code alone.
Check on screenshots: hero fits the fold; hero content centred in its screen (space under 1.0-1.5x space above, lowest content within 160px of fold); no dead band >160px; hero visual centre within 60px of text block's; at 1920 container holds; section heads >=40px at 1440; no orphans; no clipped text; no overlap; focus ring visible on first Tab.
## 3. Judged gates
Hierarchy survives squint test; one dominant action per region; Swap Test; signature move visible on first screen; no echo of facts; copy tests; each picture passes deletion test; section rhythm varied; anti-convergence vs log.
## 4. Accessibility (WCAG 2.2 AA)
Contrast measured on real pairs (4.5:1 text, 3:1 large/UI/focus-ring/field edge; APCA Lc 60/45 as a cross-check); full keyboard path, logical order, Esc closes, no traps; labels/aria-labels; one H1, no skipped levels; not colour-only; charts have text/table alternative; informative alt vs decorative `alt=""`; 44px targets; 200% zoom/320px reflow; `prefers-reduced-motion`; live regions for async results; no content hidden at rest; skip link; `lang`, `<title>`, meta description.
## 5. Performance
next/font only; images .webp via next/image (hero slideshow: plain `<img>`, slide 0 eager + fetchPriority high); LCP image `priority`/`fetchPriority="high"`/`quality={60}` in `images.qualities`; below-fold lazy; reserve dimensions (CLS<0.1); LCP<2.5s; INP<200ms; GSAP dynamic import via `lib/load-gsap.ts` in useEffect; Lighthouse >=90 all categories before merge; `optimizeCss:false`; Tailwind v4 critical fallbacks for html/body.
## 6. Honesty
No invented metrics/logos/testimonials/certifications; numbers carry unit, basis, period, source; sample data uses example.com and round plausible values; forms never fake success; AI suggestions distinguishable from executed actions; hand-drawn trademarks forbidden (Simple Icons -> Font Awesome -> Brandfetch hotlink).
## 7. Report (final message)
Design Read - Mode - Dials - Idea/Signature - Palette (hue, posture, source of each) - Type (faces + why) - Hero posture/shape - Rejected defaults - Critique scores - Slop-scan result (`Floor 0 FAIL, Reflex n (waived: ids)`) - Verified (viewports, keyboard, reduced-motion, contrast, JS-off) - NOT verified - Handoff (slots/assets/facts the user must supply).
Never fabricate a pass: a faked "0 FAIL" is itself slop.
