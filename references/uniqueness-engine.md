# Uniqueness Engine v2
Goal: two prompts in the same category must not yield the same page. Uniqueness is DERIVED from the brief, the product's real material, and a log of what you already built - never random.

## A. Learn the subject (before any decision)
Write: the name and what it means; the place and how it looks; what it does in one verb; real numbers actually supplied; hours/rituals; what its world makes, prints or wears; words its customers use. List 5 domain objects (nouns). Surface forms, materials and vocabulary come from these.

## B. Mode (what the visitor's success looks like)
- Persuade: visitor decides and acts (landing, campaign, pricing). Design is the product; full commitment to a point of view.
- Operate: visitor completes a task (app, dashboard, admin, tools). Scanability, consistency, native expectations outrank expression. Brand lives in precise detail. Familiarity is a feature; failure mode is strangeness without purpose.
- Read: visitor understands (docs, articles). Structure for comprehension, measure 60-75ch.
- Experience: visitor is inside the work (portfolio, gallery). The artifact leads; chrome recedes.
Choose from the requested SURFACE, not the product (a tool's landing page is Persuade; a fashion house's docs are Read).

## C. The brief wins
Honour pinned aesthetics, eras, materials, fonts and palettes even if they trip a blacklist item. Refinement preserves incumbent identity, copy and behaviour; redesign replaces the look but keeps product truth, content, function and constraints (treat the old look as an anti-reference; never split the difference).

## D. Dials (state them)
DESIGN_VARIANCE 1-10 (>4 forbids centred hero and equal-card grids); MOTION_INTENSITY (dashboards 2-3, marketing 4-6, portfolio 6-8); VISUAL_DENSITY (dashboards 7-8, marketing 3-4, editorial 2-3).

## E. Go wide, then choose (custom builds)
Sketch THREE directions as far apart as possible (idea / how built / how it looks, two lines each). Build the one a design lead would fight for, never the safest; borrow from the others only what strengthens it. Set aside "the page you would make anyway" (split hero + picture, three numbered steps, rows between hairlines, closing form band, dark footer with huge wordmark, small grey labels, pale ground with one timid accent). Two of those in one plan = the plan is the template; restart from the idea. Pick ONE governing idea true of this client and no other; let it run top to bottom (an idea that stops at the hero is a template with a good hero).

## F. Signature move (exactly one)
The strongest real thing shown at its best on the first screen: the photograph that IS the place, the product doing its one job (captured, not faked), a price set huge because it is the offer, a control to try, a data-ink-forward hero metric with its basis. Make it in the page's own material. A number drawn as marks is a device, not a signature.

## G. Palette (OKLCH)
- Four layers: Paper (light L92-98, chroma .005-.015 toward the anchor hue; dark L12-18, .008-.015); Ink (on light L16-24, on dark L88-96, tinted .005-.014); 5-9 neutrals between, each tinted .005-.018; ONE accent chroma .12-.22 (<80% saturation) with paired `--color-accent-ink`; focus colour on the accent hue.
- Never pure #000/#fff as large fields; never framework default swatches; never grey on a coloured surface (tint text from that hue); red+green never the only signal.
- Anchor hue comes from the product (brand asset, domain object, place), not from the category cliche (blue software, green health).
- Postures (declare one): Restrained (accent <5% of viewport - default for Operate), Committed (one colour carries 30-60% of surface through a field token), Full palette (3-4 named roles each with a job), Drenched (the surface is the colour; ink and rules derive from it).
- Dark mode: opt-in, derived not inverted: lift surface lightness steps for elevation (no shadow-only depth), desaturate accents ~10-15%, ink #F4F4F5-ish never pure white, re-test every pair.
- Status colours (success/warning/danger/info) separate from the accent; never reuse success green as a chart series.
- The handbook's violet #6D4AFF is an EXAMPLE token set, not a default.

## H. Type (derive, then justify)
Check a face is not the model's first reflex: banned as default - Inter, Roboto, Open Sans, Lato, Poppins, Source Sans, Nunito, Montserrat, Raleway, Work Sans, DM Sans, Plus Jakarta, system-ui/Arial/Helvetica as display or body; Merriweather/Lora/Georgia as body serif. Saturated (needs an argument): Playfair, Cormorant, DM Serif Display, Fraunces, Instrument Serif, Recoleta, Space Grotesk, Geist, Instrument Sans, Mona Sans, Bebas Neue, Unbounded.
Less-travelled display options by class (Google unless noted): roman serif - EB Garamond, Cardo, Castoro, Piazzolla, Alegreya, Marcellus, Gambetta/Recia (Fontshare); high-contrast serif - Gloock, Libre Bodoni, Abril Fatface, Rozha One, Besley, Erode/Melodrama (Fontshare); slab - Arvo, Hepta Slab, Domine, Alfa Slab One; grotesk - Rethink Sans, Reddit Sans, Albert Sans, Clash Grotesk/Supreme (Fontshare); geometric - Lexend, League Spartan, Afacad, Satoshi/Technor/Excon (Fontshare); rounded - Inclusive Sans, Varela Round, Chubbo/Comico; condensed/heavy - Teko, Tektur, Antonio, Clash Display, Panchang, Khand; mono display - Space Mono, Fragment Mono, Red Hat Mono, Spline Sans Mono; pixel - Pixelify Sans, Tiny5, DotGothic16; handwritten - Shantell Sans, Caveat.
Body faces: Hanken Grotesk, IBM Plex Sans, Figtree, Onest, Sofia Sans, Golos Text, Karla, Chivo, Public Sans, Archivo, Manrope, Switzer, General Sans, Satoshi; serif body - Newsreader, Source Serif 4, Literata, Spectral, Crimson Pro. Mono for code/figures: Geist Mono, JetBrains Mono, IBM Plex Mono, DM Mono, Fira Code.
Choose by shape and colour on the real headline, not reputation. Wordmark may take its own face (the outlier's one role) - a product wordmark that is the body face at 600 is the undesigned default. Product UIs often want ONE family (tuned sans) with fixed rem scale, tighter ratio 1.125-1.2, no fluid clamp headings. Marketing scale 1.25 from 16px body. In Next.js, load them with `next/font`.

## I. Layout archetype (pick, then vary section to section)
Macrostructures to draw from (21 in Hallmark): bento grid, long document, marquee hero, stat-led, workbench, conversational FAQ, quote-led, photographic, manifesto, specimen, catalogue, letter, index-first, narrative workflow, split studio, feature stack, type specimen, portfolio grid, map/diagram, ecosystem index, component playground. Take only what the job's anatomy and material support.
Hero postures: Settled (centred in screen, text 6 cols/visual 6), Stage (text 5/visual 7, may bleed), Banner (50-60% height, first section above fold - docs/utilities), Ledge (tall field, head resting at base), Corridor (one 44ch column, larger head), Poster (full-bleed photo, content low-left, never cornered), Counter (the action IS the visual: subscribe field, booking times, buy box), Index (the list IS the visual: lineup, menu, issues). Text-beside-picture is the most common generated hero; use only when the picture is the strongest thing you have.
Variety: never the same composition in neighbouring sections; mirror a split once at most (never a zigzag train); one full-width visual at least on a product page; 1-2 bands; photographs <= 1/3 of the page below hero; 6-9 sections incl. hero+footer (5 on a thin brief); ~80 words per 900px screen, <=450 visible words per marketing page.
Anatomy by the visitor's JOB (build the page from it, not from a default run): subscribe (action in hero; sample issue, archive as index, writer), book (booking picker in nav+hero; room/food photo; menu; hours+address), visit (today's hours; what's on; getting there), attend (tickets in nav; date+place as headline; lineup; schedule; venue), buy (offer with price/options as hero; range; use; delivery/guarantee), try (store/download buttons under head; captured screens), hire/contact (work first; one booking action), learn (curriculum, instructors, outcomes), donate/join, local service (service + city + proof + one-tap call/quote). The close is what the visitor came to do - an email band closes only subscribe/join/attend/listen pages.

## J. Shape language & texture
Radius system concentric and per-level (e.g. controls 8 / cards 12 / dialogs 16 / hero media 24, or 0-4 industrial). Pills for chips/status only. Texture only if the domain justifies it; self-hosted; never behind text without a contrast test. Imagery: the user's photos, captures of the real product, or credited library photos; one focal subject; deletion test - remove a picture and a fact must be lost.

## K. The Swap Test (mandatory)
Put the nearest competitor's name on the page. If everything still works, keep going. Copy test per headline: can the reader picture it, could it be proven false, could only this business say it. "Software that works for you" fits anyone; "Invoices that chase themselves" fits one product.

## L. Anti-convergence log (cross-build memory)
Keep `.design-log.json` (or docs/design/LOG.md) in each site: shape, theme/palette hue + posture, display face, hero posture, nav, footer, section sequence, signature. Before finalizing: the new build must differ from the last three on at least 3 of 6 axes (paper band / display class / accent band / layout shape / hero posture / section sequence). Mirror test: would a neighbouring prompt in the same category get this exact combination? If yes change one decision and say which. In a multi-site repo, check sibling site folders (e.g. grep their globals.css) so two client sites do not share palette + type + layout.

## M. Pre-emit critique (score before building; <3 on any axis = revise)
P hilosophy (has an argument a reader could disagree with) - H ierarchy (survives the squint test) - E xecution (passes gates first time) - S pecificity (could belong to no other product) - R estraint (lost something you liked) - V ariety (differs from last three builds). Record: `P5 H4 E5 S3 R5 V4 - weakest: S; fix: led with the real deploy log`. Never invent a weakness to fill the field; straight 5s must name what was cut.
