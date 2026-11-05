# Slop Blacklist v2 - literal checklist, tiered

Tiers (adapted from Hallmark's gate model):
- **FLOOR** - never waivable. Fix before anything ships.
- **REFLEX** - a default every model falls into. Fix, or waive in writing with a page-specific reason (>=24 chars, shares a word with the page, never boilerplate). Three waivers on one build = write it into DESIGN.md as a house style.
- **FINISH** - craft detail. Answer it; never ignore silently.

`scripts/slop-scan.mjs` automates the mechanical ones (marked [auto]). The rest are judged.

## FLOOR
F1  [auto] Every colour and font-family goes through a token declared once (`:root` / `@theme`). No literal hex/rgb/font-family in components.
F2  [auto] No `transition: all`. Never animate `width/height/top/left` (use transform/opacity).
F3  One italic word inside a roman heading is banned. A head is one weight, one style, one colour.
F4  [auto] `overflow-x: clip` on html and body. Never `100vw` widths. No horizontal scroll 320-1920.
F5  Image-bearing grid tracks use `minmax(0,1fr)`; display heads carry `overflow-wrap:break-word; min-width:0`.
F6  [auto] Every interactive element has instant `:focus-visible` (>=3:1). Never `outline:none` without replacement.
F7  [auto] Every animation/transition has a `prefers-reduced-motion` fallback; content is visible with JS off (no `opacity:0` reveal that depends on JS).
F8  Never an invented metric, testimonial, logo wall, case-study count, review, or compliance badge (ISO/SOC2/PCI/GDPR) the business has not earned.
F9  Never a purple-to-blue / purple-to-pink / cyan-on-dark gradient; never gradient text.
F10 [auto] No `#000`/`#fff` as a large field or improvised colour outside the token block. Tint neutrals toward the accent hue (chroma >= 0.005).
F11 A card inside a card is banned. One containment layer.
F12 [auto] No emoji as icon, in headings, markup or alt text.
F13 No hand-drawn browser bar (traffic lights, URL pill) or OS window chrome. Real screenshot or none.
F14 Hero headline + one sentence + primary action all visible at 1280x800 without scrolling.
F15 [auto] Hero sized in `dvh/svh`, never `vh`/`h-screen`.
F16 Container capped and centred: at 1920 gutters grow, measure and grids do not (cap 1360-1520).
F17 Body text >=16px (>=14px dense app UI), running text never <12px; contrast body 4.5:1, large/UI 3:1.
F18 A form must never print success without a real request behind it ("fake send").
F19 Touch targets >=44px (app UI 32-40 visual with 44 hit area).
F20 Tooltip focus delay is 0 (hover delay 800-1000ms). Auto-rotating content must pause on hover/focus and have a visible pause control past 5s.
F21 No auto-playing video without `muted playsinline`; no `loading="lazy"` on the LCP image.
F22 Decorative SVG/canvas has `aria-hidden="true"` or a label.
F23 House rules (stricter than the field): no eyebrow labels above headings; no tracked-caps labels (UPPERCASE with letter-spacing >0.03em) except wordmarks and, in this repo, tags/badges per CLAUDE.md; no middle-dot-joined meta strings; no arrows glued to link text ("Learn more ->"); no decorative status dots; no rotated vertical text/scroll cues.
F24 [auto] Copy tells: Lorem ipsum, John/Jane Doe, Acme, startup clichés (see COPY list), em/en dashes in marketing copy, stock second CTA ("Learn more"/"Book a demo" beside the primary), "Oops".

## REFLEX
R1  [auto] Inter, Roboto, Open Sans, Lato, Poppins, Montserrat, Raleway, Work Sans, DM Sans, Plus Jakarta Sans, Nunito, Source Sans, Arial/system as display or body. (Repo CLAUDE.md bans Inter/Roboto/Open Sans outright.)
R2  Saturated faces need an argument in the brief: Playfair Display, Cormorant, DM Serif Display, Fraunces, Instrument Serif, Space Grotesk, Geist, Instrument Sans, Bebas Neue. (In acweb Geist/Fraunces/Instrument Serif are CLAUDE.md-approved; still state why.)
R3  Card tells: 3 equal columns of icon-above-heading tiles; icon in a rounded tint tile; thick coloured side-stripe on a card/alert (>1px border-left).
R4  The AI template: hero, three features, CTA band, footer. Or the same section shape as a sibling site.
R5  Every section separated the same way with the same gap. Gap under 120px between sections at 1440 (64 where paper changes). Vary rungs of the surface ladder.
R6  Centred everything: title, lede, action and mark on one centred axis. Allow at most two centred elements.
R7  Glow/wash: aurora/mesh blobs behind text, floating blurred orbs, chromatic radial halos, coloured zero-offset glow shadows, glassmorphism as decoration.
R8  Hard offset shadows (`4px 4px 0`) outside a genuinely neo-brutalist world.
R9  The named look: cream paper + high-contrast serif + terracotta accent (the most recognised generated look) on an unthemed build.
R10 The stock swatch: framework default palette (Tailwind indigo-500/violet-600/slate-900) as brand. Mix an OKLCH colour for the page instead.
R11 Accent past ~5% of any viewport without a declared posture.
R12 Hover: same lift/scale on every card; image scaling on hover; more than one effect per element; hover on non-interactive elements.
R13 Bounce/overshoot easing on UI state (playful consumer spring postures excepted).
R14 Mono as costume (labels/meta in monospace when content isn't code/figures).
R15 Decorative text: scroll cues, version/BETA pill in hero, weather/locale strips, `01 / 04` counters, credit captions under stand-ins.
R16 The drawn illustration: SVG/CSS figure of an object/plant/person/scene past icon size. Use a photo, the product, or type at scale.
R17 The empty picture: a placeholder box/gradient showing nothing. More than five empty slots on one page = wireframe page.
R18 The counting device: 24+ identical marks standing for a quantity. Set the number in type.
R19 The photo wall: photographs >1/3 of page below hero; reads as stock gallery.
R20 The fake product: a built mock of a product that exists and could be screenshotted.
R21 The stock close: email sign-up as last section on a page whose job isn't subscribe/join/attend/listen.
R22 The echo: one fact (price/time/date) printed in 4+ sections.
R23 Imitation material: styled-div "product UI" with invented figures standing as proof; many-vertex clip-path faking a photo edge; CSS bevels faking objects; decorative grid/stripe backgrounds with nothing under them.
R24 The thin section: below hero, a head+paragraph with no mass. Section h2 under ~40px at 1440. Dead band >160px under hero content.
R25 Crowded heads: headings nearer what precedes than what they head; need >=2x space above vs below.
R26 Celebratory toast for an effect the user already sees.
R27 Modal as first thought for a task needing no interruption.
R28 Hero metric template (big number, small label, supporting stats, accent) and KPI-card wall dashboards.
R29 Section numbers 01/02/03 unless the sequence itself carries information.
R30 Light/dark chosen by category ("software=dark") instead of the use scene (who, where, what ambient light).
R31 Geometric mask (circle/polygon/radial cutout) standing in for an organic photo contour.

## FINISH (answer each)
- straight quotes / `...` instead of curly quotes / ellipsis; no `text-wrap: balance` on heads, no `pretty` on body.
- More than one filled-primary button recipe per page; two filled buttons side by side.
- Display figures without `tabular-nums` where they compare.
- Orphan item on last grid row; heading level skipped; justified text without `hyphens:auto`.
- No `::selection`, `caret-color`, `scrollbar-color`, `accent-color` themed.
- Missing `lang`, `<title>`, meta description.
- Hairline border under a wide soft shadow on one surface.
- Helper-text slot with no reserved `min-height: 1lh`.
- Paragraph leaving one word on its last line.
- Content a phone never gets (40+ words hidden at 375).
- More than three font weights in running use.

## COPY - banned words/phrases
Elevate, Seamless(ly), Unleash, Next-Gen/next-generation, Game-changer, Delve, Discover, Transform, Revolutionize, Supercharge, Empower, Unlock, Reimagine, Effortless, Robust, World-class, Best-in-class, Industry-leading, Mission-critical, Future-proof, Cutting-edge, All-in-one platform, "Take X to the next level", "In today's fast-paced world", "Built for the modern team", "Whether you're X or Y", "It's not just X, it's Y", "Say goodbye to", "journey", "quietly trusted by", rebuttal cadence ("Not a feature. A platform." x3), triad-of-adjectives ("fast, simple, powerful"), "Oops", exclamation marks, "Click here", "Enter your email below", colon-titles ("Focus: the app for").
Buttons: verb of the action ("Book a fitting", "Approve and send"), never OK/Submit/Get started when a specific verb exists.
