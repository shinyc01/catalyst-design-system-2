#!/usr/bin/env node
// Writes dist/tokens.json: every token in the DTCG 2025.10 format (https://www.designtokens.org/tr/2025.10/format/), for the other product.
//   node tools/gen-tokens-json.mjs   (also run by tools/gen-api.mjs)
// - Groups follow the Figma path (tools/figma/rename-map.tsv); a code-only colour nests under its Figma siblings' group (P6, below);
//   anything else is the CSS name split at its type word.
// - $value: a reference "{color.text.soft}" when the CSS is var(--x), else the CSS value (composite values stay CSS strings).
// - Density (Spacious / Compact), breakpoint, RTL and state values: $extensions["com.ifs.catalyst"].modes. Colours here are the Dark values; the Light theme (2.0.9, src/theme-light.css, rule 1.5) is not exported to tokens.json yet.
//   Values set again for a selector or container (AppShell's content area, the wide page): $extensions["com.ifs.catalyst"].scopes (TD-11, Dec 1).
// - Every old name is a token with $deprecated (removed in 3.0) pointing at its new name.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tokenTable, customProps } from './css-tokens.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rd = f => readFileSync(join(root, f), 'utf8');
const FILES = ['src/foundations/palette.css', 'src/tokens.css', 'src/foundations/spacing.css', 'src/foundations/motion.css', 'src/foundations/layout.css', 'src/foundations/typography.css'];
const rows = rd('tools/figma/rename-map.tsv').trim().split('\n').slice(1).map(l => l.split('\t'));
const figOf = new Map(rows.filter(r => /^--/.test(r[4]) && /\//.test(r[3]) && !/^\(/.test(r[3])).map(r => [r[4], r[3]]));
const TYPES = ['border-width', 'z-index', 'font-size', 'font-weight', 'font-tracking', 'font-family', 'drop-shadow']; // drop-shadow: the two deprecated-in-place names
// P6 (Nov 27): a code-only colour (no Figma path) nests like its Figma siblings: under the longest Figma group its name starts with
// (--color-text-link -> color.text.link, --color-border-input-strong -> color.border.input.strong), the rest one key. The data-viz
// roles follow the Figma data-viz/categorical/N pattern: color.data-viz.categorical.1, .sequential.violet.1, .diverging.negative-3.
const seg = s => s.toLowerCase().replace(/[{}.$]/g, '-').replace(/[ ,/]+/g, '-').replace(/[()]/g, '');
const GROUPS = new Map(); // CSS prefix -> path
for (const [n, f] of figOf) { if (!n.startsWith('--color-')) continue; const p = f.split('/'); for (let i = 2; i < p.length; i++) GROUPS.set('--' + p.slice(0, i).map(seg).join('-'), p.slice(0, i).map(seg)); }
for (const g of ['data-viz', 'data-viz-categorical', 'data-viz-sequential', 'data-viz-diverging']) GROUPS.set('--color-' + g, ['color', 'data-viz', ...g.split('-').slice(2)]);
const SEQ = /^--color-data-viz-sequential-([a-z]+)-\d+$/;
const colourPath = n => { const m = n.match(SEQ); if (m) GROUPS.set(`--color-data-viz-sequential-${m[1]}`, ['color', 'data-viz', 'sequential', m[1]]);
  let best = ''; for (const g of GROUPS.keys()) if (n.startsWith(g + '-') && g.length > best.length) best = g;
  return best ? [...GROUPS.get(best), n.slice(best.length + 1)] : null; };
const pathOf = n => { const f = figOf.get(n); if (f) return f.split('/').map(s => s.replace(/[{}.$]/g, '-'));
  const c = n.startsWith('--color-') && colourPath(n); if (c) return c;
  const s = n.slice(2);
  // final check TK-21 (Nov 30): font families nest under font (font.family.text, like font.size / font.weight) and the blink loop under motion.loop
  if (s.startsWith('font-family-')) return ['font', 'family', s.slice('font-family-'.length)];
  if (s === 'motion-loop-blink') return ['motion', 'loop', 'blink'];
  const t = TYPES.find(t => s.startsWith(t + '-')) || s.split('-')[0]; return [t, s.slice(t.length + 1) || '$root']; };
// $type (T3-6): counts are numbers; *-filter tokens hold a CSS drop-shadow() filter, not a DTCG shadow, so they get no $type and say so in
// $extensions; the focus rings are box-shadows; calc() layout names are dimensions.
const NUMBER = /^--(layout-columns|layout-density-scale|motion-end|z-index)/;
const isFilter = n => /-filter$/.test(n);
const CSS_ONLY = { '--font-numeric': 'font-variant-numeric' }; // no DTCG type; the CSS property it feeds
const typeOf = (n, v) => isFilter(n) ? undefined : NUMBER.test(n) ? 'number' : /^--focus-ring/.test(n) ? 'shadow' : /^--(color|palette|white)-/.test(n) ? 'color' /* --white-*: the two held colours (rule 11.6; TK-21) */ : /^--motion-duration|^--motion-loop/.test(n) ? 'duration' : /^--motion-ease/.test(n) ? 'cubicBezier'
  : /^--font-family/.test(n) ? 'fontFamily' : /^--font-weight/.test(n) ? 'fontWeight' : /^--elevation|shadow/.test(n) ? 'shadow' : /^--font-numeric$/.test(n) ? undefined
  : /^--font-(display|heading|body|label|code)-[a-z0-9-]+$/.test(n) && !/-(tracking|weight)$/.test(n) ? 'typography' : /(px|rem|ch|%)$/.test(v) || /^--(space|size|radius|border-width|font-tracking|layout)/.test(n) || /^(calc|min|max|clamp)\(/.test(v) ? 'dimension' : undefined;
const out = {};
const put = (p, tok) => { let o = out; for (const k of p.slice(0, -1)) { if (o[k] && o[k].$value !== undefined) o[k] = { $root: o[k] }; o = o[k] = o[k] || {}; }
  const last = p[p.length - 1]; if (o[last] && o[last].$value === undefined) o[last].$root = tok; else o[last] = tok; };
const ref = v => v.replace(/var\((--[a-z0-9-]+)\)/g, (_, n) => `{${pathOf(n).filter(s => s !== '$root').join('.')}}`);
const seen = new Map();
// A token written as "--name:/* deprecated: … */value" in tokens.css is deprecated in place (no alias: its value differs): it keeps its
// path and gets $deprecated with the reason, as tokens.txt lists it with the old names (final check TK-16, Nov 30)
const inPlaceDep = new Map([...rd('src/tokens.css').matchAll(/^(--[a-z0-9-]+):\/\* deprecated: ([^*]*)\*\//gm)].map(m => [m[1], m[2].trim()]));
for (const [n, e] of tokenTable(FILES.map(rd))) {
  const t = typeOf(n, e.value), tok = { $value: ref(e.value), ...(t ? { $type: t } : {}), ...(inPlaceDep.has(n) ? { $deprecated: `${inPlaceDep.get(n).replace(/^./, c => c.toUpperCase())}.` } : {}) };
  const modes = Object.entries(e.modes), ext = {};
  // modes = density, media and user settings; scopes = where a value is set again for a selector or container (AppShell, wide page;
  // TD-11, Dec 1), so they don't read as density modes
  const isScope = m => /^(\.|:is\(|@container)/.test(m);
  const md = modes.filter(([m]) => !isScope(m)), sc = modes.filter(([m]) => isScope(m));
  if (md.length) ext.modes = Object.fromEntries(md.map(([m, v]) => [m, ref(v)]));
  if (sc.length) ext.scopes = Object.fromEntries(sc.map(([m, v]) => [m, ref(v)]));
  if (isFilter(n)) ext.css = 'filter';
  if (CSS_ONLY[n]) ext.css = CSS_ONLY[n];
  if (Object.keys(ext).length) tok.$extensions = { 'com.ifs.catalyst': ext };
  seen.set(n, tok);
}
for (const [n, t] of seen) put(pathOf(n), t);
// deprecated aliases
const dep = rd('src/foundations/deprecated.css');
let nd = 0;
const depMap = new Map(customProps(dep).map(d => [d.name, (d.value.match(/^var\((--[a-z0-9-]+)\)$/) || [])[1]]).filter(d => d[1]));
const finalOf = n => { const seen = new Set(); while (depMap.has(n) && !seen.has(n)) { seen.add(n); n = depMap.get(n); } return n; }; // straight to a current name
const depDone = new Set(); // an alias declared in two scopes (--page-gap also on the AppShell children, TK-2) is one token
for (const d of customProps(dep)) {
  if (depDone.has(d.name)) continue; depDone.add(d.name);
  const m = [, d.name, finalOf((d.value.match(/^var\((--[a-z0-9-]+)\)$/) || [])[1])]; if (!m[2]) continue;
  const target = `{${pathOf(m[2]).filter(s => s !== '$root').join('.')}}`;
  // an old name whose target is itself deprecated in place has no replacement to point at (TD-10, Dec 1)
  const why = inPlaceDep.has(m[2]) ? `Deprecated, no replacement; removed in 3.0 (it resolves to ${target}, CSS ${m[2]}, itself deprecated).` : `Use ${target} (CSS ${m[2]}). Old name ${m[1]} is removed in 3.0.`;
  put(['deprecated', m[1].slice(2)], { $value: target, $deprecated: why }); nd++;
}
// T3-1: a reference to a node that became a group (a token that later got children, so it sits under $root) must name the $root token:
// {color.text} -> {color.text.$root} (DTCG 2025.10 root tokens). Applied to every string: $value, $deprecated and the modes.
const nodeAt = p => p.split('.').reduce((o, k) => (o && typeof o === 'object' ? o[k] : undefined), out);
const fixRef = s => s.replace(/\{([^{}]+)\}/g, (m, p) => { const n = nodeAt(p); return n && n.$value === undefined && n.$root ? `{${p}.$root}` : m; });
const walk = (o, f) => { for (const [k, v] of Object.entries(o)) { if (typeof v === 'string') o[k] = f(v); else if (v && typeof v === 'object') walk(v, f); } };
walk(out, fixRef);
// Check: every {…} reference resolves to a node with $value; the run fails otherwise.
const broken = [];
walk(out, s => { for (const [, p] of s.matchAll(/\{([^{}]+)\}/g)) { const n = nodeAt(p); if (!n || n.$value === undefined) broken.push(p); } return s; });
if (broken.length) { console.error(`tokens.json: ${broken.length} references don't resolve: ${[...new Set(broken)].slice(0, 20).join(', ')}`); process.exit(1); }
writeFileSync(join(root, 'dist/tokens.json'), JSON.stringify({ $description: 'Catalyst Design System 2.0 tokens, DTCG-style (the 2025.10 file structure: groups, $value, $type, {alias} references, $deprecated, $extensions). Values are CSS strings (e.g. "1rem", "50ms", the CSS font shorthand, calc()), not 2025.10 value objects: lenient importers (Tokens Studio, Style Dictionary) read it as is; a strict 2025.10 importer needs a value transform. Colours are Dark mode. CSS name = the path with "." -> "-" (deprecated: the CSS name as given).', ...out }, null, 1) + '\n');
console.log(`tokens.json: ${seen.size} tokens, ${nd} deprecated aliases + ${inPlaceDep.size} deprecated in place, every reference resolves`);
