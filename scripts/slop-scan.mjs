#!/usr/bin/env node
// slop-scan: static check of the mechanical raktim-ranjit-design-skill gates.
// Usage: node slop-scan.mjs <file|dir> [...] [--json] [--strict]
// Exit 1 on any FAIL (or on REFLEX with --strict). Waive a REFLEX in CSS/TSX with:
//   /* design-waive R1 · reason specific to this page, 24+ chars */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const args = process.argv.slice(2);
const json = args.includes('--json'), strict = args.includes('--strict');
const targets = args.filter(a => !a.startsWith('--'));
if (!targets.length) { console.error('usage: slop-scan.mjs <file|dir> ... [--json] [--strict]'); process.exit(2); }

const EXT = new Set(['.css', '.scss', '.tsx', '.jsx', '.ts', '.js', '.mjs', '.html', '.astro', '.mdx', '.vue', '.svelte']);
const SKIP = new Set(['node_modules', '.next', '.git', 'dist', 'build', 'out', '.turbo', 'coverage', 'public']);
function walk(p, acc = []) {
  const st = statSync(p);
  if (st.isFile()) { if (EXT.has(extname(p))) acc.push(p); return acc; }
  for (const e of readdirSync(p)) { if (!SKIP.has(e)) walk(join(p, e), acc); }
  return acc;
}

const BANNED_FONTS = ['Inter', 'Roboto', 'Open Sans', 'Lato', 'Poppins', 'Montserrat', 'Raleway', 'Work Sans', 'DM Sans', 'Plus Jakarta Sans', 'Nunito', 'Source Sans'];
const CLICHES = ['elevate', 'seamless', 'seamlessly', 'unleash', 'next-gen', 'next-generation', 'game-changer', 'game changer', 'delve', 'revolutionize', 'supercharge', 'empower', 'unlock', 'reimagine', 'effortless', 'effortlessly', 'world-class', 'best-in-class', 'industry-leading', 'mission-critical', 'future-proof', 'cutting-edge', 'all-in-one platform', 'next level', 'say goodbye to', "in today's fast-paced", 'built for the modern team', 'lorem ipsum', 'john doe', 'jane doe', 'acme corp'];

// [id, tier, label, test(src) -> array of {idx,msg}]
const rx = (re, msg) => src => { const out = []; let m; const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'); while ((m = g.exec(src))) { out.push({ idx: m.index, msg: msg(m) }); if (m.index === g.lastIndex) g.lastIndex++; } return out; };
const RULES = [
  ['F2', 'FAIL', 'transition: all', rx(/transition(?:-property)?\s*:\s*all\b/, () => 'list exact properties (transform/opacity)')],
  ['F2b', 'FAIL', 'tailwind transition-all', rx(/\btransition-all\b/, () => 'use transition-[transform,opacity] or transition-colors')],
  ['F2c', 'FAIL', 'animating layout props', rx(/transition(?:-property)?\s*:[^;{}]*\b(?:width|height|top|left|margin|padding)\b/, m => 'animate transform/opacity instead: ' + m[0].slice(0, 60))],
  ['F4', 'FAIL', '100vw width / missing overflow-x clip', rx(/\b(?:width|min-width|max-width)\s*:\s*100vw\b|\bw-screen\b/, () => 'use 100% and overflow-x: clip on html/body')],
  ['F6', 'FAIL', 'outline removed', rx(/outline\s*:\s*(?:none|0)\b(?![^;}]*(?:focus-visible))|\boutline-none\b(?![^"'`]*focus-visible)/, () => 'never remove focus; use :focus-visible ring >=3:1')],
  ['F9', 'FAIL', 'gradient text / purple-blue gradient', rx(/background-clip\s*:\s*text|\bbg-clip-text\b|\btext-transparent\b[^"'`]*\bbg-gradient|from-(?:purple|violet|indigo|fuchsia)-\d+[^"'`]*to-(?:blue|cyan|pink|sky)-\d+|(?:purple|violet|indigo)[^;]{0,40}(?:blue|cyan|pink)[^;]{0,20}\)\s*;?/, m => 'banned gradient: ' + m[0].slice(0, 50))],
  ['F10', 'FAIL', 'pure #000/#fff literal', rx(/(?<![\w&])#(?:000(?:000)?|fff(?:fff)?)\b(?![\w-])/i, m => m[0] + ' outside tokens: tint toward the accent hue')],
  ['F12', 'FAIL', 'emoji in markup/code', rx(/[\u{1F300}-\u{1FAFF}\u{1F000}-\u{1F2FF}\u{2705}\u{274C}\u{2728}\u{26A1}]/u, m => 'emoji ' + m[0] + ': use SVG/icon library')],
  ['R-glyph', 'REFLEX', 'unicode glyph standing in for an icon', rx(/[\u2605\u2606\u2713\u2714\u2715\u2716\u2192\u2190\u25B6\u25CF]/u, m => 'glyph ' + m[0] + ' as icon: use one icon set / SVG (ok inside prose)')],
  ['F15', 'FAIL', 'vh hero / h-screen', rx(/\bh-screen\b|\bmin-h-screen\b|(?:min-)?height\s*:\s*\d+vh\b/, () => 'use min-h-[100dvh] / dvh / svh')],
  ['F20', 'FAIL', 'auto-rotation w/o pause (heuristic)', rx(/setInterval\([^)]*(?:slide|carousel|next)/i, () => 'auto-advance needs pause on hover/focus + visible pause control')],
  ['F21', 'FAIL', 'autoplay video without muted', src => { const o = []; const re = /<video\b[^>]*>/gi; let m; while ((m = re.exec(src))) { if (/autoplay/i.test(m[0]) && !/muted/i.test(m[0])) o.push({ idx: m.index, msg: 'autoplay needs muted playsinline' }); } return o; }],
  ['F24', 'FAIL', 'copy tells', src => { const o = []; const low = src.toLowerCase(); for (const w of CLICHES) { let i = -1; while ((i = low.indexOf(w, i + 1)) !== -1) { const pre = low[i - 1], post = low[i + w.length]; if (/[a-z]/.test(pre || '') || /[a-z]/.test(post || '')) continue; o.push({ idx: i, msg: `banned copy: "${w}"` }); } } return o; }],
  ['F22', 'FAIL', 'svg without aria-hidden/label', src => { const o = []; const re = /<svg\b[^>]*>/gi; let m; while ((m = re.exec(src))) { if (!/aria-hidden|aria-label|aria-labelledby|role=/i.test(m[0])) o.push({ idx: m.index, msg: '<svg> needs aria-hidden="true" or a label' }); } return o; }],
  ['F23', 'FAIL', 'template punctuation / eyebrow tells', rx(/>\s*[A-Za-z][\w ]{1,30}\s*(?:→|->|&rarr;)\s*</, () => 'arrow glued to link text') ],
  ['R1', 'REFLEX', 'banned default font', src => { const o = []; for (const f of BANNED_FONTS) { const re = new RegExp(`(?:font-family\\s*:[^;]*|--font[\\w-]*\\s*:[^;]*|(?:^|[^\\w])(?:${f.replace(/ /g, '_')}|${f.replace(/ /g, '')})\\s*\\()["']?${f}["']?`, 'g'); let m; while ((m = re.exec(src))) o.push({ idx: m.index, msg: `font "${f}" is a model default; pick a considered face` }); const re2 = new RegExp(`\\bfrom\\s+["']next/font/google["']`); void re2; const re3 = new RegExp(`\\b${f.replace(/ /g, '_')}\\s*\\(\\s*\\{`, 'g'); while ((m = re3.exec(src))) o.push({ idx: m.index, msg: `next/font ${f} is a model default` }); } return o; }],
  ['R3', 'REFLEX', 'side-stripe card', rx(/border-(?:left|right)\s*:\s*(?:[2-9]|\d{2,})px\s+solid|\bborder-l-(?:2|4|8)\b|\bborder-r-(?:2|4|8)\b/, () => 'coloured side stripe on card/alert is a tell')],
  ['R7', 'REFLEX', 'glow / glass decoration', rx(/backdrop-blur|backdrop-filter\s*:\s*blur|box-shadow\s*:[^;]*0\s+0\s+\d+px[^;]*(?:rgba?|hsla?|oklch)\([^)]*\)|\bblur-3xl\b|\bshadow-\[0_0_/, () => 'glow/glass as decoration: justify or remove')],
  ['R8', 'REFLEX', 'hard offset shadow', rx(/box-shadow\s*:\s*\d+px\s+\d+px\s+0(?:px)?\b/, () => 'zero-blur block shadow only for neo-brutalist worlds')],
  ['R10', 'REFLEX', 'framework stock swatch', rx(/\b(?:bg|text|border|from|to|via|ring)-(?:indigo|violet|purple)-(?:400|500|600|700)\b|#6366f1|#8b5cf6|#7c3aed|#4f46e5/i, m => 'default palette ' + m[0] + ': mix a colour for this brand')],
  ['R12', 'REFLEX', 'bounce/overshoot easing', rx(/cubic-bezier\(\s*[\d.]+\s*,\s*-[\d.]+|cubic-bezier\([^)]*,\s*1\.[1-9]|ease-in-out-back|back\.out|elastic\./, () => 'overshoot easing on UI state')],
  ['R13', 'REFLEX', 'ease-in on UI / scale(0)', rx(/transition[^;{}]*\bease-in\b(?!-out)|animation[^;{}]*\bease-in\b(?!-out)|scale\(\s*0\s*\)|\bscale-0\b|\bease-in\b(?!-)/, m => 'use strong ease-out; never scale(0): ' + m[0].slice(0, 40))],
  ['R14', 'REFLEX', 'tracked caps label', rx(/uppercase[^"'`\n]{0,80}tracking-(?:wide|wider|widest)|tracking-(?:wide|wider|widest)[^"'`\n]{0,80}uppercase|text-transform\s*:\s*uppercase[^}]{0,120}letter-spacing\s*:\s*0?\.(?:0[4-9]|[1-9])\d*em/, () => 'tracked uppercase label (allowed only for tags/badges per CLAUDE.md and wordmarks)')],
  ['R15', 'REFLEX', 'scroll cue', rx(/scroll (?:down|to explore)|animate-bounce|ChevronDown[^\n]*animate/i, () => 'scroll cues are banned in heroes')],
  ['F7', 'FAIL', 'motion w/o reduced-motion fallback (file-level)', src => {
    const hasMotion = /@keyframes|transition\s*:|animation\s*:|\banimate-|\bgsap\b|framer-motion|\bmotion\./.test(src);
    const hasRM = /prefers-reduced-motion|motion-reduce:|motion-safe:|useReducedMotion|matchMedia\([^)]*reduced-motion/.test(src);
    return hasMotion && !hasRM && /\.(css)$/.test(CUR) ? [{ idx: 0, msg: 'CSS has motion but no prefers-reduced-motion rule' }] : [];
  }],
  ['F62', 'FAIL', 'content hidden at rest (JS reveal)', rx(/\.(?:reveal|fade-in|animate-in)[\w-]*\s*\{[^}]*opacity\s*:\s*0/, () => 'hidden-at-rest reveals break with JS off; scope under .js or animate from visible')],
  ['R-h1', 'REFLEX', 'multiple h1 (heuristic)', src => { const n = (src.match(/<h1\b/g) || []).length; return n > 1 && /\.(tsx|jsx|html|astro|mdx)$/.test(CUR) ? [{ idx: 0, msg: `${n} <h1> in one file` }] : []; }],
  ['R-img', 'REFLEX', 'img without alt', src => { const o = []; const re = /<img\b[^>]*>/gi; let m; while ((m = re.exec(src))) { if (!/\balt\s*=/.test(m[0])) o.push({ idx: m.index, msg: '<img> without alt' }); } return o; }],
  ['R-btn', 'REFLEX', 'button without type / icon button without label (heuristic)', src => { const o = []; const re = /<button\b[^>]*>/gi; let m; while ((m = re.exec(src))) { if (!/\btype\s*=/.test(m[0]) && !/\{\.\.\./.test(m[0])) o.push({ idx: m.index, msg: '<button> needs explicit type' }); } return o; }],
  ['R-tabnum', 'REFLEX', 'Tailwind default font stack in tokens', rx(/font-family\s*:\s*(?:Arial|Helvetica|system-ui|sans-serif)\s*[;}]/i, () => 'declare a real face + fallback')],
];

let CUR = '';
const waiverRe = /design-waive\s+([A-Za-z0-9-]+)\s*[·\-:]\s*([^*\n]+)/g;
const files = targets.flatMap(t => walk(t));
const findings = [];
for (const f of files) {
  const src = readFileSync(f, 'utf8'); CUR = f;
  const lineAt = i => src.slice(0, i).split('\n').length;
  const waived = new Map(); let w;
  while ((w = waiverRe.exec(src))) { const reason = w[2].trim(); if (reason.length >= 24) waived.set(w[1], reason); }
  for (const [id, tier, label, test] of RULES) {
    for (const hit of test(src)) {
      const isWaived = tier === 'REFLEX' && waived.has(id);
      findings.push({ file: relative(process.cwd(), f), line: lineAt(hit.idx), id, tier: isWaived ? 'WAIVED' : tier, label, msg: hit.msg });
    }
  }
}
const seen = new Set();
for (let i = findings.length - 1; i >= 0; i--) { const k = findings[i].file + ':' + findings[i].line + ':' + findings[i].id; if (seen.has(k)) findings.splice(i, 1); else seen.add(k); }
const count = t => findings.filter(x => x.tier === t).length;
if (json) console.log(JSON.stringify({ files: files.length, fail: count('FAIL'), reflex: count('REFLEX'), waived: count('WAIVED'), findings }, null, 2));
else {
  for (const x of findings) console.log(`${x.tier.padEnd(6)} ${x.id.padEnd(8)} ${x.file}:${x.line}  ${x.msg}`);
  console.log(`\nslop-scan: ${files.length} files · Floor ${count('FAIL')} FAIL · Reflex ${count('REFLEX')} (${count('WAIVED')} waived)`);
  console.log('Judged gates (hierarchy, Swap Test, eyebrows, 3-card rows, centred hero, echo, fake proof) still need a human/agent walk: see references/qa-gates.md');
}
process.exit(count('FAIL') || (strict && count('REFLEX')) ? 1 : 0);
