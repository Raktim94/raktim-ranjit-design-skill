# UX Hard Rules v1 - measurable numbers (merged from ui-ux-architect)

Pass/fail numbers that back the brief-first process in SKILL.md. Tokens still derive from the brief; these are the floors and ceilings they must stay inside. Where a pinned brief or project design system conflicts, precedence in SKILL.md wins. Where `craft-and-motion.md` is stricter on motion, it wins.

## 1. Software posture (pick one, it sets density and chrome)
- **Sovereign (Desktop apps, IDEs, Dashboards, Admin):** Users live here for hours. Prioritize high information density, muted chrome, keyboard shortcuts (`Cmd+K`), multi-pane Master-Detail layouts, and persistent navigation.
- **Transient (Mobile utilities, Checkout, Onboarding, Modals):** Users enter, complete one task, and leave. Prioritize oversized clarity, single-column focus, thumb-zone actions, and instant exit.
- **Persuasive / Marketing (Landing pages):** Prioritize 5-second System-1 clarity, narrative pacing, interactive proof, and zero-friction CTAs.

Optimise the default view for the 80% daily workflow; tuck the 20% expert controls behind progressive disclosure or a command menu.

## 2. Hard Quantitative Design Rules

### A. Spacing & Layout Grid
- **Constrained 4pt/8pt Scale Only:** Use values exclusively from `[2, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128]px` (e.g., Tailwind `0.5, 1, 2, 3, 4, 6, 8, 12, 16, 24, 32`). Never invent arbitrary pixel gaps like `13px` or `22px`.
- **Proximity Rule:** Intra-group spacing (label to input, icon to text) must be `4px–8px`. Sibling item spacing `12px–16px`. Section/group separation `24px–48px+`.
- **Concentric Border Radius Math:** When nesting rounded containers (e.g., an inner button/card inside a padded card), enforce:
  `outerRadius = innerRadius + padding` (or keep inner radius noticeably tighter, e.g., `12px` outer with `8px` padding -> `4px` inner, or `16px` outer -> `8px` inner). Never put identical large radii on nested elements with tight padding.

### B. Typography & Readability
- **Modular Type Scale:** Use an intentional scale (e.g., `12, 14, 16, 18, 20, 24, 30, 36, 48px`). Body default is `16px` (`14px` acceptable for dense Sovereign dashboards/tables). Never drop readable copy below `12px`.
- **Line Height Ratios:**
  - Body prose: `1.45–1.6`
  - Dense UI / table cells: `1.25–1.4`
  - Headings (`24px+`): `1.1–1.25` line-height; letter-spacing `-0.02em` at 24-31px, `-0.04em` at 32px+ (house rule, `polish.md` section 1).
- **Line Length (Measure):** Cap prose/article/description paragraphs at `45ch–75ch` (`max-w-prose` / `~65ch` optimal).
- **Numeric Discipline:** Apply `font-variant-numeric: tabular-nums` to all tables, prices, timers, KPIs, and counters so digits align vertically and never jitter on update.
- **Uppercase Restraint:** Never use all-caps for sentences, buttons, or headings. Reserve `uppercase` strictly for tiny micro-eyebrows/category tags (`11px–12px`, `font-weight: 600`, `letter-spacing: 0.05em–0.08em`).

### C. Color, Contrast & Depth
- **3-Tier Text Hierarchy:**
  1. **Primary** (Headings, key values): High contrast (`>= 10:1` on canvas, never pure `#000000` on `#FFFFFF` if avoidable; prefer rich off-black like `#0F172A` / `#111827` or soft off-white `#F8FAFC` on `#0B0F17`).
  2. **Secondary** (Descriptions, table metadata): Medium contrast (`>= 4.5:1` WCAG AA).
  3. **Tertiary / Muted** (Timestamps, subtle hints, disabled): Lower contrast—must still pass `4.5:1` if conveying essential info; only purely decorative/disabled states may sit lower.
- **WCAG 2.2 AA Floor (Non-Negotiable):**
  - Normal text (`<18px` or `<14px bold`): `>= 4.5:1` contrast ratio.
  - Large text (`>=24px` or `>=18.67px bold`) & UI borders/icons/focus rings: `>= 3.0:1` contrast ratio.
- **Tinted Neutrals & Semantic Restraint:**
  - Tint grays subtly toward your primary hue (cool slate or warm stone) for cohesion.
  - Reserve pure red, amber, and green strictly for **semantic status** (error, warning, success)—never as random decorative card colors.
  - For status badges/alerts, pair dark text (`700–900` shade) on a light tinted background (`50–100` shade) with a subtle `200` border (or translucent dark-mode equivalent).
- **Optical Shadows (Light Comes From Above):**
  - Keep shadows soft and dual-layered (tight dark ambient contact shadow + broader diffuse key shadow), or use `1px` crisp low-opacity borders + slight background elevation (`+2–4%` lightness in dark mode, subtle `#F8FAFC` vs `#FFFFFF` in light mode).

### D. Ergonomics & Cognitive Limits
- **Touch & Click Targets:**
  - Mobile / Touch: Minimum `44×44px` (`48×48px` preferred) with `>= 8px` gap between adjacent targets.
  - Desktop: Minimum `32px` height for compact dense controls, `36–40px` standard, `44px+` for primary marketing CTAs.
- **Hick's & Miller's Law Caps:**
  - Top-level navigation: Max `5–7` items.
  - Segmented/dropdown/tab groups: Chunk into `<= 7` items; group longer lists with clear subheaders or searchable comboboxes.
  - Primary Action Rule: **Max 1 high-emphasis Primary CTA per screen/card/section.** All competing actions must be demoted to Secondary (outline/subtle fill) or Tertiary (ghost/text link).

---

## 3. Component & Pattern Rules

### Forms & Inputs (*Practical UI* + *Don't Make Me Think*)
- **Single-Column Layout:** Always lay out forms in one vertical column (except tightly coupled pairs like `First Name / Last Name`, `City / State / Zip`, or `Expiry / CVC`).
- **Labels Above Inputs:** Always place visible labels directly above the field (`4px–6px` gap). Never rely on floating/disappearing placeholder text alone.
- **Smart Input Selection:**
  - `2–4` mutually exclusive options -> Visible Radio group or Segmented Control (zero hidden clicks).
  - `5–12` options -> Select dropdown.
  - `12+` options -> Searchable Combobox.
  - Binary instant toggle -> Switch (only when effect is immediate without clicking "Save"; otherwise use Checkbox).
- **Flexible Validation & Poka-Yoke:** Accept spaces/dashes in phone/card numbers (strip/format automatically). Validate on `blur` or submit—never yell with red errors while the user is still typing the first character. Error messages must sit inline below the field and state *what happened + how to fix it*.
- **Specific Action Verbs:** Button text must describe the exact outcome (`"Create invoice"`, `"Delete 3 files"`), never vague labels (`"Submit"`, `"OK"`, `"Yes"`).

### Navigation, Wayfinding & Tables (*Designing Interfaces* + *Refactoring UI*)
- **Labels Over Labels-as-Noise:** Eliminate redundant `"Status: Active"` or `"Email: alex@co.com"`. Let formatted values speak for themselves (`Active` badge, `alex@co.com`), or place muted micro-labels above clean values.
- **Tables vs. Cards:**
  - Use **Tables** when users need to compare attributes across items, sort, scan dense rows, or perform bulk actions. Keep sticky headers, left-aligned text, right-aligned numbers, and hover/focus row highlights.
  - Use **Cards** when items are heterogeneous, visual/media-rich, or browsed casually.
- **Desktop Power Ergonomics:** Include `Cmd/Ctrl + K` command palettes for apps with `>8` views/actions, support `Esc` to close overlays, and make keyboard focus rings unmistakably visible (`focus-visible:ring-2`).
- **Mobile Ergonomics:** Place primary navigation (Tab Bar, max 5 items) and primary actions in the **bottom thumb zone**. Prefer **Bottom Sheets** over top-down modals. Never trap essential actions behind hover-only states.

### States & Resilience (Required for Every View)
1. **Empty State:** Never render a blank void or bare `"No data."` Explain *why* it's empty, show a clear mental-model hint, and provide a 1-click primary action to populate/create the first item.
2. **Loading State:** Use layout-matched **skeleton shimmers** (avoid full-page blocking spinners for partial updates). Keep target latency `<400ms` perceived via optimistic UI updates where safe.
3. **Error State:** Explain in plain human language (no raw stack traces or `ERR_500`), preserve user input, and provide an explicit `Retry` or fallback action.
4. **Overflow State:** Explicitly handle long names (`truncate` + tooltip on hover, or controlled `line-clamp-2`), missing avatars (deterministic initials fallback), and small viewports (`min-w-0` inside flex/grid items).

---

## 4. Microinteractions & Motion Specification (*Microinteractions* + *Laws of UX*)

Every meaningful interaction must define:
1. **Trigger:** User action or system event.
2. **Rules:** What state changes and what constraints apply.
3. **Feedback:** Immediate (<100ms) visual/spatial confirmation.
4. **Loops/Modes:** Persistent state changes or Undo windows.

**Motion Timing Rules:**
- **Micro-feedback (buttons, toggles, hover):** `100ms–150ms`, `ease-out`.
- **UI transitions (drawers, dropdowns, tabs):** `180ms–250ms`, crisp deceleration (`cubic-bezier(0.16, 1, 0.3, 1)` or spring physics with low/zero bounce).
- **Zero Gratuitous Motion:** Never animate decorative elements continuously near reading/form areas (triggers peripheral-vision distraction).
- **Accessibility:** Respect `@media (prefers-reduced-motion: reduce)` by replacing spatial sliding/scaling with instant or subtle opacity crossfades.

## 5. Rejection audit additions (run with qa-gates.md)
1. Max one high-emphasis primary CTA per view/card/section.
2. Every gap on the 4/8 scale; outerGap >= 2 x innerGap; nested radii concentric.
3. Prose 45-75ch; numbers `tabular-nums` and right-aligned in tables; no readable text under 12px; no all-caps sentences.
4. Text >= 4.5:1, UI borders/icons/focus rings >= 3:1; semantic HTML and visible `focus-visible`.
5. Touch targets >= 44px (mobile), >= 32-36px (desktop), >= 8px between them.
6. Empty, loading, error and overflow states built, not only the happy path.
7. Button labels name the outcome ("Create invoice"), never "Submit" / "OK".
8. Remove any click, confirm modal or manual input that smart defaults, inline edit or Undo can replace.
