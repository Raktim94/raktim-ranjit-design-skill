# Surface Playbooks v2

## 0. Handbook tokens (owner's Product Design System, 2026-11-04) - EXAMPLE token set
Semantic tokens: canvas #F7F7F5, surface #FFF, surface-subtle #F1F1EF, ink #18181B, ink-secondary #52525B, ink-muted #71717A, line #E4E4E7, line-strong #D4D4D8, brand #6D4AFF (violet example), success #18845B, warning #A65C00, danger #C43D4D, info #2863B8, focus-ring #3C82F6. Dark: canvas #111114, surface #19191E, ink #F4F4F5, brand #A18AFF. Type scale: Display 48/56, Page title 32/40, Section 22/30, Card title 16/24, Body 14/22 (16/26 large), Label 13/18, Caption 12/16, Metric 28-36. Spacing 4px grid (4..80). Radius 4/8/12/16/24/pill. Shadows: 1px-border first; shadow only for floating. Motion 120/180/220/160/280ms. Breakpoints 480/768/1024/1280/1536. Dialog 560/720; app rail 240/72; page max 1440; dashboard 1280; marketing 1120; prose 720. Derive your own values from the Uniqueness Engine; keep the STRUCTURE (semantic names, 4px grid, tiered radii, states).

## 1. Marketing / landing (Persuade)
Header 64-80px: brand, 4-6 destinations, ONE primary CTA (nav carries the job's own verb: Book, Tickets, Shop, Start free).
Hero: audience-specific outcome headline (<=7 words / 50 chars ideal, 6-12 max), ONE sentence (<=12 words), one primary action (+ at most one quieter secondary; Hallmark prefers none). Show the real thing (screenshot of the actual product, real photo, the dates). Headline length rule: <=20 chars full display; 21-50 display; 51-90 display-s or split at the sense break; >90 rewrite. Hero text 96-128px pad desktop, 64-80 mobile; display 48-64/1.05 desktop, 36-44/1.1 mobile; CTA 48-52px high.
Proof strip: 2-4 SUBSTANTIATED facts with basis/date. None given -> omit. Never invent.
Walkthrough: 3-5 sections, each a benefit paired with the screen/diagram that proves it; vary composition. Use cases/workflow; trust & integration facts; authentic customer evidence only; pricing with boundaries; real-objection FAQ (border-bottom rows, +/-, no boxes); footer with legal nav + final CTA.
Section opening without an eyebrow - twelve ways in: nothing; heading announces itself in its first two words; lead-in inside paragraph; a drop cap (one/page); a rule that does more than rule; a graphic-scale numeral (real, one/page); a real `<ol>` with counter(); caption below instead of label above; marginalia; change of paper; running head/folio; persistence (sticky heading). Two moves per section max.
Missing facts: a text slot (dashed outline, muted) not an invented value; <=2 per page; each in the handoff. Missing pictures: a library/user photo slot, not a drawn illustration or empty wash. Forms whose endpoint is unknown: empty `data-endpoint`, say plainly "Nothing was sent; this form is not connected yet". Keep form keys server-side behind your own endpoint.
Local service business: lead with service + city + proof (real photos, licence, reviews with permission), phone/quote one tap on mobile, service-area, process only if real, FAQ on /about with FAQPage JSON-LD.

## 2. Dashboard / analytics (Operate)
Chain: period + last-updated -> 3-5 metrics (value + unit + period + comparison basis) -> chart only if it answers a named question (axes, units, direct labels, no truncated baseline unless called out) -> anomaly beside the affected metric -> detail table (sort/filter/export) -> text/table alternative for every chart. Asymmetric hierarchy: one lead insight, supporting breakdowns, prioritized work queue; unequal card sizes where importance differs. NOT: KPI wall + generic line charts + activity feed.
Table: title + result count + filters + bulk actions above; 52px rows (40 dense); left text, right/tabular numbers; pin identity column; empty/loading/error rows; filters named, removable, in URL; preserve scroll/filter on return.
Typography: ONE tuned sans family is often right; fixed rem scale (not fluid), ratio 1.125-1.2; tabular-nums; display fonts never in labels/buttons/data. Restrained colour: accent for primary actions, selection, state only; second neutral layer for sidebars/toolbars.
Components need ALL states: default, hover, focus, active, disabled, loading, error (+ selected, empty). Skeletons not spinners; empty states teach the interface. Overlays escape clipping (dialog/popover API/portal). Modal is not the first thought. Charts: load the `dataviz` skill; consistent semantic colour mapping; accessible table view; no auto-animation on every refresh.
Mobile: recompose around priority; prioritized row summaries or pinned-identity horizontal table with scroll cue; filters into a sheet with active-count + clear.

## 3. Application shell
Left rail 240/72 grouped by jobs (Overview, Work, Customers, Reports, Settings), active item with text + non-colour cue; workspace switcher separate from task nav; help/profile at the bottom. Tablet: labelled drawer. Mobile: top bar + bottom nav 3-5 destinations. Command palette for power users (no open animation). Page header: title + concise context + ONE primary action.

## 4. Commerce
Listing: result count, removable filter chips, sort, consistent image ratio. PDP: name, price, variant/availability, ONE purchase CTA, shipping/returns, specs near fold. Cart: editable lines, tax/shipping status, total. Checkout: stepwise, preserve state, inline errors, final total before commit. No dark patterns. Pricing tiers: emphasise by button + a word, not a different card colour; buttons aligned at tier bottoms.

## 5. AI / agentic UI (bounded autonomy with review)
Every action card: what proposed/done - why (source, policy, confidence/uncertainty) - scope (object, recipient, amount, time) - consequence - controls (approve, edit, reject, defer, inspect, undo) - accountability (actor, timestamp, policy, audit). Three literal states: Suggested (not executed), Waiting for approval (blocked), Completed (executed). Never call a draft "sent". Money, deletion, external messages, policy exceptions always need a person. Autonomy settings: current permissions -> proposed scope -> impact replay -> authorized approver -> effective time -> undo window -> activity log. Sources adjacent to answers. Streaming: announce meaningful batches to AT, not tokens. Thinking indicators only when really working, with current task text. Useful components: task/progress list, agent status/limits, cited search trail, composer + attachments, usage meter, activity centre, data table, approval drawer.

## 6. Docs / content (Read)
Structure for comprehension first; measure 60-75ch; line-height 1.65-1.75; stable nav + in-page TOC; code blocks with filename; consistent callout vocabulary; search that knows exact IDs.

## 7. Portfolio / gallery (Experience)
Let the artifact lead from the first viewport; interface recedes; photography big and credited; motion may be bolder here (6-8) but still reduced-motion safe.

## 8. Forms (all surfaces)
Label above; placeholder is an example not a label; help text beneath; error immediately beneath naming the fix; 40px desktop / 44 touch; 8px radius; constant border width; focus ring is outline (inset on inputs); disabled = opacity + not-allowed + native attribute together; `min-height:1lh` reserved for helper text; 16px on mobile; correct `type`/`inputmode`/`autocomplete`/`name`; never block paste; keep valid entries after errors; failed submit focuses first invalid field; submit disabled only once request starts; explicit `type` on every button; `AbortSignal.timeout(18_000)` (repo rule). Multi-step: progress, save/resume, review before submit.

## 9. Mobile task flows
One decision per screen; thumb-reachable primary action; sheets not dialogs; bottom nav only 3-5 destinations; no horizontal scroll; type never below 14px; `100dvh`; safe-area insets.

## 10. Redesign of an existing site
Audit first (screenshots, list what works and what doesn't, with file:line). Preserve content, wiring, routes, SEO; never delete a route/component tree without a file-level plan the user approved. Replace the look wholesale OR refine - never split the difference. Re-run Swap Test and anti-convergence log on the result. Record `dropped` items.

## 11. Component-only requests
A prompt naming one element ("just the button/modal/nav/card") is component scope: no page, no hero; deliver all 8 states, tokens, keyboard, reduced motion, worst-case data.
