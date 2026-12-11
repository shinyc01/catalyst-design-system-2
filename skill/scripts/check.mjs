#!/usr/bin/env node
// Alloy prototype check, the static part (owner Dec 11): node check.mjs <prototype.src.html> [kit folder, default ./.ifs]
// The kit folder holds tokens.txt, api.md and words.json from the published kit (CHECK.md says how to fetch them).
// Prints findings for three of the four checks, one line each, as  CHECK · line N · what · suggestion:
//   1 tokens      raw colours, sizes, fonts and shadows instead of tokens; var(--…) names the kit doesn't have
//   2 components  plain HTML controls or drawn look-alikes where a kit component may exist; IFS names that don't exist
//   4 content     wording the rules forbid (OK / Submit alone, "Please", "e.g.", "...", Title Case labels, words to avoid)
// Check 3 (accessibility) runs in a browser: a11y.mjs. Exit code 1 when anything is found. Zero dependencies (Node 18+).
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const [file, kitDir = '.ifs'] = process.argv.slice(2);
if (!file || !existsSync(file)) { console.error('usage: node check.mjs <prototype.src.html> [kit folder]'); process.exit(2); }
const read = f => existsSync(join(kitDir, f)) ? readFileSync(join(kitDir, f), 'utf8') : '';
const src = readFileSync(file, 'utf8');

// Only the prototype's own code: an inlined kit (between the IFS-KIT markers) is the design system, not the prototype.
const own = src.replace(/<!-- IFS-KIT -->[\s\S]*?<!-- \/IFS-KIT -->/g, m => m.replace(/[^\n]/g, ' '));
const lines = own.split('\n');
// Comments don't count; strings do (a colour in a JS string is still a raw colour).
const code = lines.map(l => l.replace(/\/\*.*?\*\/|<!--.*?-->/g, s => ' '.repeat(s.length)).replace(/(^|[^:'"`])\/\/.*$/, (m, a) => a + ' '.repeat(m.length - a.length)));

const TOKENS = new Set((read('tokens.txt').match(/^--[a-z0-9-]+/gm) || []));
const CLASSES = new Set((read('tokens.txt').match(/^\.[a-z][a-z0-9-]*/gm) || []).map(c => c.slice(1)));
const API = read('api.md');
const NAMES = new Set([...API.matchAll(/^### (\w+)$/gm)].map(m => m[1]));
const TIER = Object.fromEntries([...API.matchAll(/^### (\w+)\n\*\*Tier:\*\* ([^\n]+)/gm)].map(m => [m[1], m[2]]));
let WORDS = [];
try { WORDS = JSON.parse(read('words.json') || '{"terms":[]}').terms.filter(t => t.kind === 'ui' && t.avoid); } catch (e) { /* no word list */ }

// Custom properties the prototype defines itself (--card: …). Using them is fine; their definitions must hold tokens.
const LOCAL = new Set([...own.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map(m => m[1]));
const out = [];
const add = (check, i, what, fix) => out.push({ check, line: i + 1, what, fix });

// ---------- 1 tokens ----------
const RAW_COLOR = /#[0-9a-fA-F]{3,8}\b|\b(rgba?|hsla?|oklch|lab)\([^)]*\)/g;
const NAMED_COLOR = /\b(?:color|background(?:-color)?|border(?:-color)?|fill|stroke)\s*:\s*['"]?(white|black|red|green|blue|grey|gray|orange|yellow|purple)\b/gi;
// A size property with a number that isn't 0: in CSS (padding: 12px) and in JSX style objects (padding: 12 / '12px').
const SIZE_PROPS = 'margin|padding|gap|row-gap|column-gap|rowGap|columnGap|top|bottom|left|right|inset|inset-[a-z-]+|insetInline\\w*|insetBlock\\w*|margin-[a-z-]+|padding-[a-z-]+|margin[A-Z]\\w*|padding[A-Z]\\w*|border-radius|borderRadius|font-size|fontSize|line-height|lineHeight|font-weight|fontWeight|letter-spacing|letterSpacing|border-width|borderWidth|z-index|zIndex';
const RAW_SIZE = new RegExp(`\\b(${SIZE_PROPS})\\s*:\\s*['"]?(-?\\d*\\.?\\d+)(px|rem|em|%)?`, 'g');
const LAYOUT = /\b(width|height|min-width|max-width|min-height|max-height|minWidth|maxWidth|minHeight|maxHeight|inline-size|block-size|flex-basis|flexBasis|grid-template-columns|gridTemplateColumns)\s*:\s*['"]?[^;,'"}]*\d(px|rem)/g;
code.forEach((l, i) => {
  if (/<(script|link)\b[^>]*(src|href)=/.test(l)) return;
  for (const m of l.matchAll(RAW_COLOR)) add('1 tokens', i, `raw colour ${m[0]}`, 'use a colour role, var(--color-…) from tokens.txt');
  for (const m of l.matchAll(NAMED_COLOR)) add('1 tokens', i, `colour name "${m[1]}"`, 'use a colour role, var(--color-…)');
  for (const m of l.matchAll(RAW_SIZE)) if (Number(m[2]) !== 0 && m[3] !== '%' && !(/^(font-?weight|fontWeight|line-?height|lineHeight)$/i.test(m[1]) && !m[3] && false))
    add('1 tokens', i, `raw ${m[1]} ${m[2]}${m[3] || ''}`, /^(font|line|letter)/i.test(m[1]) ? 'use a text-style class (.t-…) or a --font-… token' : /radius/i.test(m[1]) ? 'use a --radius-… token' : /z-?index/i.test(m[1]) ? 'use a --z-index-… token' : 'use a --space-… token (or a layout gap role)');
  for (const m of l.matchAll(LAYOUT)) add('1 tokens', i, `fixed size "${m[0].trim()}"`, 'allowed only for layout geometry; use a --layout-… or --size-… token when one fits');
  if (/font-family|fontFamily/.test(l) && !/var\(--font/.test(l)) add('1 tokens', i, 'own font family', 'the kit sets the font; use the .t-… text-style classes');
  if (/box-shadow|boxShadow|text-shadow|filter\s*:\s*drop-shadow/.test(l) && !/var\(--(elevation|shadow|focus)/.test(l)) add('1 tokens', i, 'own shadow', 'use an --elevation-… / --shadow-… token, or the component that has it');
  for (const m of l.matchAll(/var\((--[a-z0-9-]+)/g)) if (TOKENS.size && !TOKENS.has(m[1]) && !LOCAL.has(m[1]) && !/^--(slot|span|panel|float|chat|cooper-compact|map-glass)/.test(m[1]))
    add('1 tokens', i, `unknown token ${m[1]}`, 'not in tokens.txt: check the name');
  for (const m of l.matchAll(/var\(--palette-[a-z0-9-]+/g)) add('1 tokens', i, `primitive ${m[0].slice(4)}`, 'screens use colour roles (--color-…), never --palette-… (rule 11)');
});

// ---------- 2 components ----------
const NATIVE = {
  button: 'Button / IconButton / LinkButton', input: 'TextField / NumberField / Checkbox / Radio / Switch / Search / DatePicker',
  select: 'Select / Combobox / MultiSelect', textarea: 'TextArea', table: 'Table / DataTable', dialog: 'Modal / Drawer / Popover',
  progress: 'ProgressBar / ProgressRing', details: 'an accordion-style kit component, or ask the DS team', nav: 'SideNav / Tabs / Breadcrumb',
  img: 'Icon / Avatar / Logo (an image as content is fine: give it alt text)', svg: 'Icon, or a kit chart for data', hr: 'a layout gap, or the component’s own divider',
  ul: 'a kit list component if the list is UI (Menu, Tree, Timeline); plain text lists are fine', h1: 'PageHeader / EntityHeader for the page title',
  a: 'LinkButton for an action; a plain link only inside running text',
};
code.forEach((l, i) => {
  for (const m of l.matchAll(/<([a-z][a-z0-9]*)\b/g)) if (NATIVE[m[1]] && !/^\s*<(html|head|body|meta|title|script|style|link)/.test(l))
    add('2 components', i, `plain <${m[1]}>`, `is there a kit component for it? ${NATIVE[m[1]]}. If none fits, flag it as "Not in DS"`);
  if (/\brole=["'{](button|tab|dialog|menu|switch|checkbox)\b/.test(l)) add('2 components', i, 'own control with a role', 'build it from the kit component with that role');
  if (/onClick=/.test(l) && /<(div|span|li|p)\b/.test(l)) add('2 components', i, 'clickable div / span', 'use a kit Button, LinkButton or a clickable kit card / row');
  for (const m of l.matchAll(/className=["'{`][^"'}`]*\b(ifs-[a-z0-9_-]+)/g)) if (!/^ifs-(page|grid|span|sr-only)/.test(m[1])) add('2 components', i, `kit class ${m[1]} used by hand`, 'render the component (IFS.…) instead of copying its classes');
  for (const m of l.matchAll(/className=["'{`]([^"'}`]*)/g)) for (const c of m[1].split(/\s+/).filter(c => /^(t|fx)-/.test(c)))
    if (CLASSES.size && !CLASSES.has(c)) add('1 tokens', i, `unknown class .${c}`, 'not in tokens.txt: check the name');
  for (const m of l.matchAll(/\bIFS\.([A-Z]\w+)/g)) if (NAMES.size && !NAMES.has(m[1])) add('2 components', i, `IFS.${m[1]} doesn't exist`, 'check the name in api.md');
});
// Destructured kit names: const { Button, Foo } = IFS;
for (const m of own.matchAll(/const\s*\{([^}]+)\}\s*=\s*IFS\b/g)) {
  const i = own.slice(0, m.index).split('\n').length - 1;
  for (const n of m[1].split(',').map(s => s.trim().split(/\s*:\s*/)[0]).filter(Boolean)) {
    if (NAMES.size && !NAMES.has(n) && /^[A-Z]/.test(n)) add('2 components', i, `IFS.${n} doesn't exist`, 'check the name in api.md');
    else if (TIER[n] && /part|inside/i.test(TIER[n])) add('2 components', i, `${n} is a part (${TIER[n]})`, 'place the component it belongs to, not the part on its own');
  }
}
if (/\.d-|Not in DS/.test(own)) for (const [i, l] of code.entries()) if (/Not in DS/.test(l)) add('2 components', i, 'placeholder "Not in DS"', 'flagged gap: list it in the report for the DS team');

// ---------- 4 content (the obvious ones; the rest is a read against rules section 8 and words.md) ----------
// Visible strings: JSX text and string props people read.
const TEXT_PROPS = 'label|title|placeholder|description|hint|tooltip|aria-label|ariaLabel|heading|subtitle|empty|message|text|alt';
const strings = [];
code.forEach((l, i) => {
  for (const m of l.matchAll(/>([^<>{}\n]*[A-Za-z][^<>{}\n]*)</g)) strings.push({ i, s: m[1].trim(), kind: 'text' });
  for (const m of l.matchAll(new RegExp(`\\b(${TEXT_PROPS})=["']([^"']+)["']`, 'g'))) strings.push({ i, s: m[2], kind: m[1] });
  for (const m of l.matchAll(new RegExp(`\\b(${TEXT_PROPS})\\s*:\\s*['"]([^'"]+)['"]`, 'g'))) strings.push({ i, s: m[2], kind: m[1] });
});
const ACRONYM = /^[A-Z0-9]{2,}s?$/;
for (const { i, s, kind } of strings) {
  if (/^(OK|Submit|Yes|No)$/i.test(s)) add('4 content', i, `"${s}" on its own`, 'name the action: verb + object, "Save changes" (rule 8.11)');
  if (/\bplease\b/i.test(s)) add('4 content', i, `"please" in "${s}"`, 'cut it: say what to do (rule 8)');
  if (/\be\.g\.|\bi\.e\.|\betc\./i.test(s)) add('4 content', i, `abbreviation in "${s}"`, 'write "for example", "that is"; drop "etc." (rule 8)');
  if (/\.\.\./.test(s)) add('4 content', i, `"..." in "${s}"`, 'use the … character (rule 8.23)');
  if (/^(Click|Tap) here\b/i.test(s) || /\bclick here\b/i.test(s)) add('4 content', i, `"${s}"`, 'say where the link goes (rule 8)');
  if (/^(Enter|Select|Type|Choose)\b/.test(s) && kind === 'placeholder') add('4 content', i, `placeholder "${s}" is an instruction`, 'a placeholder is only an example value, or none (rule 8.46)');
  const words = s.split(/\s+/);
  if (words.length >= 2 && words.length <= 6 && words.slice(1).filter(w => /^[A-Z][a-z]/.test(w)).length >= 1 && !words.every(w => /^[A-Z]/.test(w) && ACRONYM.test(w)))
    add('4 content', i, `Title Case "${s}"`, 'sentence case: only the first word and names take a capital (rule 8.17); fine if these are names');
  if (/[.!]$/.test(s) && /label|title|heading/.test(kind) && words.length <= 6) add('4 content', i, `full stop at the end of the ${kind} "${s}"`, 'labels and titles have no end full stop (rule 8.17)');
  if (/!/.test(s)) add('4 content', i, `exclamation mark in "${s}"`, 'keep the tone calm: no exclamation marks (rule 8)');
  for (const t of WORDS) for (const a of t.avoid) {
    const w = a.replace(/\s*\(.*\)$/, '');
    if (w.length > 1 && new RegExp(`(^|[^\\w])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^\\w]|$)`, 'i').test(s)) add('4 content', i, `"${w}" in "${s}"`, `the word list says "${t.term}" (rule 8.43)`);
  }
}

// ---------- report ----------
const seen = new Set(); const uniq = out.filter(f => { const k = f.check + f.line + f.what; return !seen.has(k) && seen.add(k); });
const by = c => uniq.filter(f => f.check.startsWith(c));
console.log(`Alloy check (static) · ${file}`);
for (const [c, name] of [['1', 'Tokens: no raw values'], ['2', 'Components: kit components only'], ['4', 'Content: the obvious ones']]) {
  const f = by(c);
  console.log(`\n${name}: ${f.length ? f.length + ' to look at' : 'nothing found'}`);
  // Repeats (same finding, same fix) are one line with every place.
  const groups = new Map();
  for (const x of f) { const k = x.what + '\u0000' + x.fix; if (!groups.has(k)) groups.set(k, { ...x, lines: [] }); groups.get(k).lines.push(x.line); }
  for (const g of groups.values()) console.log(`  ${g.lines.length > 1 ? `${g.lines.length} places, lines ${g.lines.slice(0, 12).join(', ')}${g.lines.length > 12 ? ', …' : ''}` : `line ${g.line}`} · ${g.what} · ${g.fix}`);
}
if (!TOKENS.size || !NAMES.size) console.log('\n(Kit files missing in ' + kitDir + ': token and component names were not checked.)');
console.log('\nAccessibility runs in a browser: node a11y.mjs <prototype.html> [#screen …]');
process.exit(uniq.length ? 1 : 0);
