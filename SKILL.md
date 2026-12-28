---
name: raktim-ranjit-design-skill
description: Mandatory anti-slop design operating system for ANY UI work - websites, landing pages, dashboards, web apps, mobile flows, components, redesigns, animation. Brief-first, evidence-led, unique-by-construction: Design Read, mode, dials, one Signature Move, tiered slop gates (Floor/Reflex/Finish), Emil-Kowalski-grade craft and motion, accessibility and honesty gates, an automated slop-scan, and a mandatory visual verification pass. Load before writing or editing any frontend code, even small tweaks.
version: 2.2.0
---

# Master Design v2

Mission: never ship AI slop. Slop = the statistical median of every template: default fonts, purple gradients, three equal cards, invented proof, motion for its own sake. Uniqueness here is DERIVED from the brief, the product's real material and a log of prior builds - never random.

Companion: `MASTER-PROMPT.md` is the same system as one standalone paste-able prompt (use it with agents that cannot load skills).

## Load map (read only what the task needs)
Always: this file + `references/slop-blacklist.md` + `references/polish.md`.
New page or redesign: also `references/field-patterns.md`.
House rule, every build: big text (32px+) gets `letter-spacing: -0.04em` (exceptions and CSS in `polish.md` section 1).
- New page/site/screen -> `references/uniqueness-engine.md`, `references/surfaces.md`
- Anything with spacing, type, colour, forms, tables or touch/click targets -> `references/ux-hard-rules.md` (numeric floors/ceilings)
- Anything that moves or is interactive -> `references/craft-and-motion.md`
- Before sign-off -> `references/qa-gates.md` (+ section 5 of `ux-hard-rules.md`); run `scripts/slop-scan.mjs`
- Provenance/licences -> `references/sources.md`
If installed, also use (they do not replace this): Hallmark (new pages; `/hallmark audit|redesign <path>` only when the user names it), Emil Kowalski's `animate`, `choreograph`, `review-animations`, `break-ui`, `animation-performance`, `mobile-native`; Impeccable `critique|audit|polish|harden`; `dataviz` for charts; `design:accessibility-review|design-critique|ux-copy|design-system`. Emil's skills open with a greeting line when invoked bare - ignore that; apply their knowledge.

## Precedence
1. The user's explicit words. 2. Project CLAUDE.md / DESIGN.md / brand assets / existing system. 3. This skill. 4. Example values inside references (hex codes, face names are examples, never defaults).
A pinned brief wins over a blacklist item (honour requested eras, fonts, palettes) - say so in the stamp.  Project-level bans and stack rules stay binding.

## Scope detection
Component ("just the button/modal/nav"), app screen (work surface), page build, redesign of existing code (audit first, keep wiring/routes/copy, never delete a route without an approved file-level plan), refinement (preserve incumbent identity). Pick one and say it.

## The Process
0. **Pre-flight.** Read the project before asking: DESIGN.md/design tokens, globals.css/@theme, fonts, palette, component library, `package.json`, existing screenshots, sibling sites, `.design-log.json`. A locked DESIGN.md overrides defaults. If the product is reachable (URL, dev server, runs in one command) capture real screenshots - never build a fake of a product that exists.
1. **Ask once** only for what cannot be inferred and matters: material (real photos/numbers/quotes/logos), audience, the one action, tone (pick an extreme: editorial, brutalist, soft, utilitarian, luxury, playful, technical, austere - "clean and modern" is not a tone). Skipped fields are opt-outs: infer, state the inference in one line. Facts are never inferred: no number, quote, logo, price, date unless given.
2. **Design Brief (print before code):**
```
Design Read: <page kind>, <audience>, <vibe in 3-8 words>, <reference vibe>.
Mode: Persuade | Operate | Read | Experience   Scope: component | screen | page | redesign
Primary job: <one verb phrase>   Risk if unclear: <consequence>
Dials: VARIANCE n  MOTION n  DENSITY n
Material: real=<...>  pictures=<...>  absent=<...>
Idea: <one sentence true of this client only>   Signature Move: <one thing>
Rejected defaults: <palette/type/layout reflexes refused and why>
```
3. **Uniqueness Engine** (`references/uniqueness-engine.md`): domain objects -> anchor hue (OKLCH) + posture -> type pairing -> hero posture + macrostructure -> shape language -> anti-convergence vs log -> Swap Test -> pre-emit critique PHESRV (all >=3).
4. **Structure before skin.** Write the wireframe in words: sections, hierarchy, states, real copy (owner's nouns; headings alone should tell the story). Anatomy comes from the visitor's job, not a default run.
5. **Tokens first.** CSS variables / `@theme`: colour (OKLCH), type scale, 4px spacing, concentric radii, shadows, z-scale, motion (ease/dur). Zero literals past the token block. Light/dark intentional, derived not inverted.
6. **Build hero/first screen first**, verify (screenshot at 1280x800 + 1440x900 + 375), then the rest. One idea per screen, set big; fullness from scale and real pictures, never from more words (~80 words per 900px screen).
7. **All states** (loading skeleton, empty, partial, error+recovery, success+undo, disabled+why, offline/stale, permission, conflict) and all 8 control states (default, hover, focus-visible, active, disabled, loading, error, selected).
8. **Craft pass** (`craft-and-motion.md`): decide IF it animates (frequency table), then curve/duration/origin/interruptibility/choreography/reduced motion; theme the browser surfaces; tabular nums; balance/pretty; break-UI worst-case data.
9. **Gates:** `node scripts/slop-scan.mjs <paths>`; walk judged gates; visual verification (batched screenshots at 375/768/1440/1920; reduced-motion; JS off); fresh-context review where a subagent is allowed (hero review after hero, finish review at the end) - the builder is its own weakest reviewer.
10. **Report** (format in qa-gates.md section 7). State what was NOT verified. A faked pass is itself slop.

## Ten laws
1. Brief before pixels; one primary job per view.
2. One idea, one signature move; everything else restrained.
3. Hierarchy from type, space, contrast - not borders, shadows, gradients.
4. Real content and evidence; never invented proof.
5. Palette/type/layout derive from the product's domain and the build log, not a template.
6. One accent; tinted neutrals; status colours separate; never colour alone.
7. Motion explains change: decide *whether* first; fast, interruptible, optional; transform/opacity.
8. Every state designed; mobile recomposed, not shrunk.
9. Accessibility is a build constraint; reduced motion and JS-off are baseline.
10. If it looks like a template, it is - rerun the Swap Test.

## Modes quick table
Persuade (landing/campaign): bold point of view, one visual risk, real imagery. Operate (apps/dashboards): scanability, familiarity, density, restrained colour, motion 150-250ms, no entrance choreography. Read (docs): measure + structure. Experience (portfolio): artifact leads, chrome recedes.

## Stamp (put in the first lines of the CSS or in DESIGN.md)
`/* design · mode: persuade · idea: "..." · signature: "..." · palette: oklch(.. ) posture: restrained · faces: X / Y · hero: stage · critique: P5 H4 E5 S4 R5 V4 · waive R9 "reason" */`
Waive a Reflex with `/* design-waive R9 · <page-specific reason, 24+ chars> */`. Floor gates are never waivable.
