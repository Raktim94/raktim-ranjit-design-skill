# Polish and anti-default rules v1 (2026-12-28)

Added on top of the other references. Paraphrased from the sources in `sources.md`. The user's words and the other floor rules win on conflict.

## 1. Big text: letter-spacing -0.04em (house rule, always)
Text at 32px and up gets `letter-spacing: -0.04em`. 24-31px gets -0.02em. Body text stays 0. Small text is never tightened.

```css
:root { --track-display: -0.04em; --track-head: -0.02em; }
h1, h2, .display { letter-spacing: var(--track-display); line-height: 1.05; text-wrap: balance; }
h3 { letter-spacing: var(--track-head); }
/* joined or complex scripts break under negative tracking */
:lang(hi), :lang(bn), :lang(ar), :lang(ur), :lang(fa), :lang(ta), :lang(th), :lang(zh), :lang(ja), :lang(ko) { --track-display: 0; --track-head: 0; }
```
Tailwind: `tracking-[-0.04em]`. React Native and canvas take absolute units: `letterSpacing = fontSize * -0.04`.
Check where h2 is under 32px on phones: use the head value there.

## 2. Hierarchy
- Name the one focal element of each view, then make it win by size, contrast or space. Demote the rest on purpose.
- Three text tiers from weight and colour before adding sizes (600 primary, 500 secondary, 400 muted).
- Type scale is a ratio: about 1.2 for dense tools, 1.25 product UI, 1.333 marketing.
- Spacing breathes unevenly: tight inside a group, real air between groups. Pick a density in px and hold it.
- Roughly 60/30/10: neutral surface, secondary tone, accent.
- Squint test: blurred, you still see what leads and where sections divide, with no harsh line jumping out.

## 3. Current default looks (REFLEX, on top of slop-blacklist R9)
- Near-black page with one acid-green or vermilion accent.
- Fake broadsheet: hairlines everywhere, zero radius, dense columns.
- SaaS card kit: identical rounded cards, one radius for everything, one grey shadow, gradient wash.
- A fade-and-slide-up on every section.
If the brief asks for one of these, follow the brief.

## 4. Product UI details
- Sidebar shares the canvas colour; a hairline separates it.
- Popovers sit one surface level above their parent and open from their trigger.
- Inputs read as inset: slightly darker than their surface.
- Nothing shifts: reserve space for spinners, errors, counts and changing labels. Submit keeps its width while loading.
- Press feedback `scale(0.96-0.98)` on occasional actions only; frequent actions stay instant.

## 5. Web behaviour that generated UIs usually miss
- Filters, tabs and pagination live in the URL. Links are `<a>`, actions are `<button>`.
- Inputs have `name`, `autocomplete`, the right `type`/`inputmode`. Never block paste. Focus the first error on submit.
- Unsaved changes warn before leaving. Destructive actions confirm or offer undo.
- `touch-action: manipulation`; `overscroll-behavior: contain` in modals and drawers; `env(safe-area-inset-*)` on full-bleed layouts.
- `color-scheme` and `<meta name="theme-color">` match the theme. Never disable zoom.
- Dates and numbers through `Intl`. Brand names and code get `translate="no"`.
- `<img>` has width and height; lists over about 50 rows use `content-visibility` or virtualisation.

## 6. Process habits
- Plan in words first (4-6 colours, type roles, ASCII wireframe). If the plan would fit any similar product, revise it before coding.
- For public pages, look at three peers, borrow a relationship (not a look), close them.
- Before sign-off, remove one decoration.
- Critique the biggest problem first. Test with a long name, a narrow screen and a number that gains a digit.
- One action keeps one name through the flow: "Publish" button, "Published" toast. Errors say what to do next.
