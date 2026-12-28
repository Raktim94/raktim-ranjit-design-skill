# Sources and provenance (researched 2026-11-05)

Fetched and read in full or in substantial part (cloned to a scratch dir, read-only, nothing executed):
- Hallmark (github.com/Nutlope/hallmark, MIT, "Hallmark contributors", with Together AI): SKILL.md floor + flow, references/gates.md (tiers, 85 numbered gates), craft.md, direction.md, fonts.md, layout.md hero postures, anatomy.md, themes/README.md.
- Emil Kowalski skills (github.com/emilkowalski/skills, MIT, (c) 2026 Emil Kowalski): emil-design-eng (27KB), review-animations/STANDARDS.md, choreograph, apple-design, break-ui (+CATALOG), ui-cheatsheet.md, plus metadata of animate, animation-performance, mobile-native, find-animation-opportunities, improve-animations, remove-animations, prototype, pick-ui-library.
- Impeccable (github.com/pbakaus/impeccable, Apache-2.0): SKILL.md (modes Persuade/Operate/Read/Experience, command set), reference/craft-floor.md, operate.md, critique.md (two isolated assessments).
- Author's Product Design System & UI/UX Handbook v1.0 (2026-11-04), pasted in session.
- Web search 2026-11-05 confirmed existence/ratings of these and others (listing pages only).

NOT fetched or not available: taste-skill (Leonxlnx) - no search result and not installed (); ui-ux-pro-max (referenced by not installed in this container); Anthropic's frontend-design skill; BoardUI live catalogue (handbook cites it).
This document PARAPHRASES and re-organises ideas from the MIT/Apache sources above with attribution; it does not copy their files verbatim. Keep their LICENSE files if you vendor them (see scripts/install-skills.sh).
Added 2026-12-28 (read as text, nothing executed, paraphrased into `polish.md`): Anthropic frontend-design (github.com/anthropics/skills), taste-skill 2.6 (Leonxlnx, MIT), Vercel web-interface-guidelines (MIT), make-interfaces-feel-better (jakubkrehel, MIT, SKILL.md only), interface-design (Dammyjay93, MIT, first 14KB). Not adopted: Vercel's Title Case rule (this skill uses sentence case) and taste-skill's eight-section minimum (conflicts with restraint).

Frameworks used as general knowledge: Refactoring UI, Material 3, Apple HIG / WWDC "Designing Fluid Interfaces", Nielsen heuristics, WCAG 2.2, Laws of UX, Gestalt, Fitts/Hick, JTBD.

Companion skills to invoke: Emil's `animate`, `choreograph`, `review-animations`, `break-ui`, `animation-performance`, `mobile-native`; Hallmark (new pages, `/hallmark audit|redesign <path>` only when named); Impeccable (`critique`, `audit`, `polish`, `harden`); `dataviz`; `design:accessibility-review`, `design:design-critique`, `design:ux-copy`, `design:design-system`.

Update rule: when a recurring failure shows up, add it to slop-blacklist.md and a rule to scripts/slop-scan.mjs. Re-run `scripts/install-skills.sh --update` to pull upstream changes, then diff against this file.
