# Craft and Motion v2
Sources: Emil Kowalski's skills (emil-design-eng, animate, choreograph, apple-design, animation-performance, mobile-native, break-ui), Hallmark craft.md, Impeccable craft-floor, the owner's handbook. Paraphrased; MIT/Apache attributions in sources.md.

Principle: taste is trained, not innate. Unseen details compound: users should feel polish without noticing it. In a world where everyone's software is good enough, craft is the differentiator.

## 1. Should it animate at all? (answer BEFORE writing any motion)
| Frequency | Decision |
|---|---|
| 100+ times/day (keyboard shortcuts, command palette toggle, list navigation by keys) | No animation. Ever. |
| Tens of times/day (hover, row nav) | Remove or drastically reduce |
| Occasional (modals, drawers, toasts) | Standard animation |
| Rare/first time (onboarding, celebration) | May add delight |
Never animate keyboard-initiated actions. Valid purposes only: spatial consistency, state indication, explanation, feedback, preventing jarring change. "It looks cool" on a frequently-seen element is not a purpose. Operate-mode products: no orchestrated page-load sequences.

## 2. Easing, duration, curves
- Entering/exiting -> ease-out. Moving on screen -> ease-in-out. Hover/colour -> ease. Constant (marquee, progress) -> linear. Default ease-out. NEVER ease-in on UI (delays the moment the user watches).
- Built-in CSS easings are too weak. Tokens:
```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
--ease-exit: cubic-bezier(0.4, 0, 1, 1);
--dur-micro:120ms; --dur-short:200ms; --dur-long:420ms; /* Hallmark: 120/220/420 */
```
- Duration: press 100-160ms; tooltip/small popover 125-200; dropdown/select 150-250; modal/drawer 200-500; marketing/explanatory may be longer. Routine UI under 300ms. Exit 60-75% of enter. Perceived speed: a 180ms dropdown beats a 400ms one; instant sibling tooltips make a toolbar feel faster.
- Marketing reveal (GSAP, repo rule): y 16-28, 0.55-0.9s, power2.out, once:true, via `lib/load-gsap.ts` inside useEffect, `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`, `gsap.context` + `ctx.revert()`.

## 3. Physicality rules
- Never animate from `scale(0)`; start `scale(0.9-0.97)` + `opacity:0`.
- Popovers/dropdowns/tooltips scale from their trigger (`transform-origin: var(--radix-popover-content-transform-origin)` / Base UI `--transform-origin`). Modals stay centred.
- Pressable: `:active{transform:scale(0.97)}` with 100-160ms ease-out (range 0.95-0.98). Respond on pointer-down, not on release.
- Asymmetric timing: slow where the user is deciding (hold-to-delete 2s linear), fast where the system responds (release 200ms ease-out). Exits faster than enters.
- Hover motion only inside `@media (hover:hover) and (pointer:fine)`.
- Crossfade imperfect state swaps with `filter: blur(2px)` + opacity (keep blur <20px; heavy blur is costly in Safari).
- CSS transitions (retargetable) over keyframes (restart from zero) for anything triggered rapidly. `@starting-style` for enter states without JS.
- `clip-path: inset()` is a first-class animation tool: image reveals, hold-to-act overlays, tab colour transitions (duplicate list, clip the active copy), comparison sliders.
- `translateY(100%)` percentages beat px (relative to own size).
- Springs only for drag with momentum, interruptible gestures, "alive" elements and decorative mouse-tracking; bounce 0.1-0.3, never in finance/productivity. Springs keep velocity when interrupted.

## 4. Choreography (when 2+ things move on one event)
1. Cast roles: Lead (the one thing to notice; moves first, travels most), Support (follows, shorter/smaller), Decoration (fade only or nothing), Static. If several want to lead, it's a hierarchy problem, not a motion problem.
2. Relationship per pair: TOGETHER (same object/moment, or order without meaning), SEQUENCE (second would collide with first), OVERLAP/stagger (order carries meaning, no collision), CARRY (child inherits parent motion).
3. Hard rules: one entrance per container (never animate a parent AND stagger its children); never stagger high-frequency/keyboard UI; uniform stagger is forbidden (vary by importance, 30-80ms steps, 500ms total cap, once); choreography never blocks interaction; every sequence must survive interruption; cut moving parts and run the rest in parallel.
4. One authored moment per page, not scattered effects and not an identical entrance on every section.

## 5. Fluid interfaces (Apple, translated to web)
Respond instantly (no latency on the input path); 1:1 direct manipulation respecting grab offset; interruptible always (animate from the live presentation value, never the target; never lock input during a transition; blend velocity at reversal); momentum projection (dismiss if velocity > ~0.11 px/ms, not only by distance); damping/friction at boundaries instead of hard stops; pointer capture; multi-touch guard; rubber-banding; preserve spatial consistency (enter/exit from the same side).

## 6. Performance
Animate only transform/opacity (and clip-path/filter when smooth on that element alone). Never drive child transforms via an inherited CSS variable on the parent (recalc on all children) - set transform on the element. Motion shorthands x/y/scale are hardware-accelerated from motion 14.2; layout/layoutId/drag/useTransform run on the main thread. CSS and WAAPI animations beat rAF under load. `will-change` narrowly, removed after. Throttle CPU 4x when testing. One scroll-linked pattern per page at most; IntersectionObserver for reveals.

## 7. Typography and surface detail
- Tracking: display (32px+) -0.04em, house rule (see polish.md); 24-31px -0.02em; 0 on non-Latin scripts; line-height 1.0-1.15 display, 1.5-1.65 body, 1.65-1.75 prose pages; measure 45-75ch; `text-wrap: balance` heads, `pretty` body; `font-variant-numeric: tabular-nums` on comparing/changing figures; `font-synthesis:none`; `font-display:swap` with metric-matched fallback; curly quotes, true ellipsis, nbsp in unit pairs.
- Three font weights max in running use, picked as extremes (400/700 or 300/800). Two families max (+1 outlier with exactly one role: wordmark OR figure OR code).
- Concentric radii (inner = outer - padding, >=2px). One radius per nesting level.
- Surface ladder: whitespace -> hairline -> tinted well -> card (border OR shadow, never both). Climb different rungs at different seams. One subtle shadow max: `0 1px 2px oklch(20% .01 H/.05)`. Elevated surfaces never darker than canvas.
- Optical alignment: nudge icons beside text; trim heading leading; align by optical not box edges.
- Image edge: `outline:1px solid rgb(0 0 0/.1); outline-offset:-1px`.
- Theme the browser surfaces you didn't draw: `::selection`, `caret-color`, `accent-color`, `scrollbar-color`, focus ring, underline offset, `color-scheme`. Cheapest signal a page was built, not assembled.
- Hit areas >=44px touch via pseudo-element expansion; 48px on coarse pointers.
- Z-scale tokens: base 1, raised 10, dropdown 100, sticky 200, sticky-nav 300, modal 400, toast 500, tooltip 600.
- Mobile-native feel: `100dvh`, 16px inputs (no iOS zoom), `-webkit-tap-highlight-color` themed, `touch-action: manipulation`, `overscroll-behavior: contain`, safe-area insets, no sticky hover (gate hover), momentum scrolling, test on real hardware.

## 8. Reduced motion (baseline, not optional)
Keep opacity/colour changes that aid comprehension; remove movement, scale, parallax, loops, auto-advance. Reduced means fewer and gentler, not zero. Loops stop under reduced motion and off-screen; any loop past 5s carries a visible pause control. Content must be visible with scripting off (reveals hidden only under a `.js` class or animate from visible with `@starting-style`).
```css
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
}
```
(Safety net only: define a meaningful alternative for essential feedback.)

## 9. Never
Parallax on text, custom cursors/followers, marquee that won't pause, pulsing dots, blinking carets past 5 beats, infinite loops other than a loader, scroll-jacking, starfields, `will-change` on whole classes, neon glow animation, bounce on productivity UI, animation that delays task completion.

## 10. Review loop
Slow it 2-5x (DevTools Animations panel); frame-step coordinated properties; interrupt it (double-click, Esc mid-flight) and confirm a valid state; test throttled CPU and on a real phone; review again the next day with fresh eyes. Review output format when asked: a single markdown table `| Before | After | Why |`, one row per issue.

## 11. Break-UI pass (worst realistic data)
Before sign-off feed the component plausible worst cases, behind a "Demo data / Worst case" toggle: very long hyphenated names with diacritics, one-letter names (initials), unbreakable emails, CJK without spaces, RTL, emoji, missing optional fields, zero/one/1,284 items ("1 members" bug: use Intl.PluralRules), huge currency values, long translated labels (German +30%), negative numbers, very old/future dates (after a week show absolute dates), empty strings, whitespace-only. Use example.com/.test domains. Values must be plausible or schema-limit backed, never random mash.
