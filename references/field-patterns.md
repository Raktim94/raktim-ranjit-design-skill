# Field patterns - what has worked on real builds

Read for new pages and redesigns. These are moves, not a template: use one only if the brief earns it. Live example: https://www.raktimranjit.com

## Hero
- Headline says who and what in one sentence; colour only the name if it is the brand.
- The line under it shows concrete moments ("A shop closes its books. A kitchen waits for an order.") instead of adjectives.
- A real photo or the real product. One filled button; the rest outlined.

## Sections
- Headings are plain sentences a visitor would say: "Websites for real businesses."
- Services as a ruled list with one line each, when three equal cards is the reflex.
- Tell one product as a moment in the user's day, then say what the product does.
- Break the rhythm once with a full-bleed dark band; do not alternate every section.
- Explain an abstract skill with a drawn object that shows the mechanism, not an icon in a tinted tile.
- Show work with real screenshots and say what each one is for.

## Colour and type
- One accent for actions, a second quieter colour for identity and links.
- A display face with character for headings, a plain sans for reading.
- Light and dark are both designed, not inverted.

## Phone
- Recompose: headline, proof, full-width primary button, then secondary buttons side by side.
- Check for sideways scroll at 390px.

## Mistakes these came from
- Text that teaches visitors how to use an animation, or links hidden in header text. Keep pages light and navigation obvious.
- Asked for "symmetrical", changed the logo and hero too. Change only what was asked.
- A full-page capture showed blank sections because content waited for scroll-reveal. Content must be visible without the animation.
- A strict CSP silently killed interactivity in the production build. Click through the built site, not only the dev server.
- Plain CSS outside a layer silently beat Tailwind utilities.
- "Done" reported while the live site was old. Load the live URL and look.
