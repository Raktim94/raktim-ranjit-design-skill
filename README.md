# Raktim Ranjit Design Skill: anti-slop AI frontend design skill for Claude Code, Cursor and Codex

> Free, open-source Agent Skill (SKILL.md) that stops AI coding agents shipping generic, template-looking UI. By [Raktim Ranjit](https://raktimranjit.com).

This skill is an open-source design skill and system prompt that makes AI coding agents build websites, landing pages, dashboards and apps that look designed instead of generated. It fights generic "AI slop" UI (Inter everywhere, purple gradients, three equal cards, centred heroes) with a process, a blacklist, a scanner and QA gates.

Works with Claude Code (as an Agent Skill), Cursor, Codex, Gemini CLI, Windsurf and any agent that accepts a system prompt.

## Websites by Raktim Ranjit

Live client websites designed and built by the author.

[![North Shore Insurance Agency website homepage](docs/screenshots/site-north-shore-insurance.jpg)](https://www.northshoreinsuranceagencyllc.com/)<br>**[North Shore Insurance Agency](https://www.northshoreinsuranceagencyllc.com/)** · Wilmette, Illinois

| | |
|---|---|
| [![Brands Mac website homepage](docs/screenshots/site-brands-mac.jpg)](https://www.brandsmac.com/)<br>**[Brands Mac](https://www.brandsmac.com/)** · Personal branding agency, India | [![PKUSS Hotel & Restaurant website homepage](docs/screenshots/site-pkuss.jpg)](https://www.pkussfood.com/)<br>**[PKUSS Hotel & Restaurant](https://www.pkussfood.com/)** · Purulia, West Bengal |
| [![Mishti Jain website homepage](docs/screenshots/site-mishti-jain.jpg)](https://www.mishtijain.com/)<br>**[Mishti Jain](https://www.mishtijain.com/)** · LinkedIn ghostwriter | [![Chattime Cafe website homepage](docs/screenshots/site-chattime-cafe.jpg)](https://www.chattimecafe.com/)<br>**[Chattime Cafe](https://www.chattimecafe.com/)** · Midnapore, West Bengal |
| [![Visions of Splendor website homepage](docs/screenshots/site-visions-of-splendor.jpg)](https://www.splendoreventdesign.com/)<br>**[Visions of Splendor](https://www.splendoreventdesign.com/)** · Columbus, Ohio | [![Calle's Pressure Washing website homepage](docs/screenshots/site-calles-pressure-washing.jpg)](https://www.callespressurewashing.com/)<br>**[Calle's Pressure Washing](https://www.callespressurewashing.com/)** · Turlock, California |

More at [raktimranjit.com/projects](https://www.raktimranjit.com/projects#websites).

## See it: raktimranjit.com

Screenshots of [raktimranjit.com](https://www.raktimranjit.com), the author's own site. The patterns it uses are written up in [`references/field-patterns.md`](references/field-patterns.md).

[![Raktim Ranjit website hero: serif headline, real photo, one primary button](docs/screenshots/hero.jpg)](https://www.raktimranjit.com)

| | |
|---|---|
| [![Isometric figures explaining four ways of working](docs/screenshots/ways-of-working.jpg)](https://www.raktimranjit.com) | [![Dark product story band with real app screenshots](docs/screenshots/product-story.jpg)](https://www.raktimranjit.com) |
| [![Product cards with real screenshots](docs/screenshots/real-products.jpg)](https://www.raktimranjit.com) | [![The same page in dark mode](docs/screenshots/dark-mode.jpg)](https://www.raktimranjit.com) |

<p align="center"><a href="https://www.raktimranjit.com"><img src="docs/screenshots/mobile.jpg" width="260" alt="The site recomposed for a phone"></a></p>

Need a site designed like this? [raktimranjit.com](https://www.raktimranjit.com)

## What you get
- **Big-type rule**: text 32px and up gets `letter-spacing: -0.04em`, with non-Latin scripts left alone.
- **Polish and field patterns**: hierarchy, current AI default looks, web behaviour generated UIs miss, and moves from real builds.
- **Design process**: design brief, one memorable signature move, OKLCH palette, type pairing, hero posture and layout, motion choreography, final report.
- **Slop blacklist and scanner**: `scripts/slop-scan.mjs` flags generic tells (pure #000/#fff, default font stacks, tracked-caps labels, hero metric templates) in your HTML, CSS, JSX and TSX.
- **Surface playbooks**: marketing and landing pages, dashboards and SaaS apps, portfolios, forms, e-commerce, local service sites.
- **Accessibility and performance gates**: WCAG 2.2 AA, keyboard paths, contrast, reduced motion, Core Web Vitals (LCP, INP, CLS), Lighthouse.
- **Motion and craft rules**: easing, timing, choreography, UI animation performance.
- **Honesty rules**: no invented metrics, logos or testimonials.

## Quick start

**Claude Code** (one line):
```bash
curl -fsSL https://raw.githubusercontent.com/Raktim94/raktim-ranjit-design-skill/main/install.sh | bash
```
Restart Claude Code, then just ask: *"Design a landing page for my bakery"* or *"Redesign this dashboard"*. The skill loads on its own for UI, UX and frontend tasks. Re-run the same line to update.

**Claude Code plugin** (updates with `/plugin update`):
```
/plugin marketplace add Raktim94/raktim-ranjit-design-skill
/plugin install raktim-ranjit-design-skill@raktim-ranjit
```

**Any agent that reads skills** (Claude Code, Codex, Cursor and others): copy the folder into the agent's skills directory.
```bash
git clone --depth 1 https://github.com/Raktim94/raktim-ranjit-design-skill ~/.claude/skills/raktim-ranjit-design-skill
```

**Claude.ai and Claude Desktop**: download `raktim-ranjit-design-skill.zip` from the [latest release](https://github.com/Raktim94/raktim-ranjit-design-skill/releases/latest), then Settings, Capabilities, Skills, Upload.

**Cursor, Codex, Gemini CLI, Windsurf (prompt only)**: paste [`MASTER-PROMPT.md`](MASTER-PROMPT.md) as the system or project prompt (Cursor: `.cursor/rules`).

## Make your whole team use it
Add this to a project's `CLAUDE.md` (or `AGENTS.md`) so every UI task loads it, for everyone, every time:
```
For any UI, UX or frontend work, load the raktim-ranjit-design-skill first and run its slop-scan before sign-off.
```

## Run the scanner
```bash
node ~/.claude/skills/raktim-ranjit-design-skill/scripts/slop-scan.mjs path/to/your/site
```

## Layout
| Path | Purpose |
|---|---|
| `SKILL.md` | Skill entry point, precedence, scope detection |
| `MASTER-PROMPT.md` | Whole system as one self-contained prompt |
| `references/` | Blacklist, uniqueness engine, surfaces, craft and motion, **UX hard rules (numeric spacing/type/contrast/forms/targets)**, polish, field patterns, QA gates, sources |
| `scripts/` | `slop-scan.mjs`, `install-skills.sh` |

## FAQ
**How do I stop Claude Code making every website look the same?** Install this skill. It forces a design brief, one signature move, a derived palette and type pairing, and a slop scan before sign-off.

**Does it work with Cursor, Codex or Gemini CLI?** Yes. Use the skill folder where supported, or paste `MASTER-PROMPT.md` as the system prompt.

**Does it cost anything?** No. MIT licensed.

## Attribution
Ideas are paraphrased and reorganised, with attribution, from Hallmark (MIT), Emil Kowalski's skills (MIT) and Impeccable (Apache-2.0), Anthropic frontend-design, taste-skill, Vercel web-interface-guidelines, make-interfaces-feel-better and interface-design, plus WCAG 2.2 and Apple HIG principles. See `references/sources.md`.

## License
MIT. Built by [Raktim Ranjit](https://raktimranjit.com) · [GitHub](https://github.com/Raktim94) · [All official links](https://raktimranjit.com/links)
