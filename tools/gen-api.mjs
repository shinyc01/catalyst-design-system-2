// Generates dist/api.md: every exported component with the comment block above it (Figma name + props),
// grouped by family, plus a link to that family's variant examples. Published so the prototype skill can
// read component APIs from GitHub Pages instead of a local checkout.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tokenTable, customProps } from './css-tokens.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const comp = join(root, 'src/components');
const families = readdirSync(comp).filter(f => f.endsWith('.jsx') && !f.startsWith('_')).sort();
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const PAGES = 'https://shinyc01.github.io/catalyst-design-system-2';
const tiers = JSON.parse(readFileSync(join(root, 'guide/tiers.json'), 'utf8'));
// Real usage in the product handover files (guide/usage.json, from tools/gen-usage.mjs), one line per entry.
let usage = { components: {}, unused: [] };
try { usage = JSON.parse(readFileSync(join(root, 'guide/usage.json'), 'utf8')); } catch {}
const usageLine = name => {
  const u = usage.components[name];
  if (u) return u.placed
    ? `**In handovers:** placed ${u.placed.toLocaleString('en-US')}× (${u.files.join(', ')}) · usual: ${u.usual.join(' · ') || u.variants[0] || '—'}\n`
    : `**In handovers:** only inside other components (${u.nested.toLocaleString('en-US')}×); don't place on its own\n`;
  // Wrappers whose parts designers place one by one on the canvas.
  const parts = { Tabs: 'Tab' }[name];
  if (parts && usage.components[parts]) return `**In handovers:** designers place the single ${parts} items (${usage.components[parts].placed.toLocaleString('en-US')}×) in a row; use this for the row\n`;
  return usage.unused.includes(name) ? '**In handovers:** no handover screen uses it yet (may be newer than the handovers)\n' : '';
};
const UTILITIES = ['placeMapSlots', 'watchMapSlots']; // functions, not components (Nov 20)
const tierOf = (fam, name) => UTILITIES.includes(name) ? 'Utility (function; the kit runs it for you)' : fam === 'layout' ? 'Layout primitive' : !fam.startsWith('patterns-') || tiers.components.includes(name) ? 'Component' : 'Pattern helper';

let out = `# IFS DS kit — component API

Kit version ${pkg.version}, generated ${new Date().toISOString().slice(0, 10)}. Everything is available as \`IFS.<Name>\` in a prototype. Each entry has a **Tier**: *Component* = a published IFS DS Figma component (build screens from these); *Pattern helper* = a working composition that implements a pattern's rules, not a Figma component (allowed, but name it as a pattern helper in the plan); *Layout primitive* = \`Stack\` / \`Inline\`, token-only spacing between things in a screen (Figma's auto layout; use them instead of writing your own flex + gap). Example screens are not in this list — see the Examples in Storybook.
Each entry is the comment above the component in source (Figma name/node and props). For real usage of every variant,
read the family's examples file (linked per family). **In handovers** = how often designers place it in the real product files and its usual variant. \`IFS.Icon({ name, size: 12|16|24, variant })\` takes Figma icon names — see icons.txt.

`;

function entries(file) {
  const lines = readFileSync(join(comp, file), 'utf8').split('\n');
  // every `export { … }` line counts (a second one once hid 14 components from api.md, Dec 10)
  const ms = [...readFileSync(join(comp, file), 'utf8').matchAll(/^export \{([^}]*)\};?\s*$/gm)];
  const exported = ms.flatMap(m => m[1].split(',').map(s => s.trim()).filter(Boolean).map(s => s.split(/\s+as\s+/)));
  return exported.map(([local, name = local]) => {
    const i = lines.findIndex(l => new RegExp(`^(export\\s+)?(function\\s+${local}\\b|const\\s+${local}\\s*=)`).test(l));
    const isComment = l => /^\s*(\/\/|\*|\/\*)/.test(l);
    const clean = l => l.replace(/^\s*(\/\/ ?|\/\*\*? ?|\* ?)/, '').replace(/\*\/\s*$/, '');
    let doc = [];
    for (let j = i - 1; j >= 0 && isComment(lines[j]); j--) doc.unshift(clean(lines[j]));
    // Some families put a helper or constant between the component and its "Figma:" comment: look up to 30 lines
    // for the nearest comment block that names a Figma source.
    if (!doc.length) {
      for (let j = i - 1; j >= Math.max(0, i - 30); j--) {
        if (!isComment(lines[j])) continue;
        let k = j; const block = [];
        while (k >= 0 && isComment(lines[k])) block.unshift(clean(lines[k--]));
        if (block.some(l => /Figma/.test(l))) { doc = block; break; }
        j = k;
      }
    }
    // Full signature, even when the props list wraps over several lines, so every prop name is listed.
    let sig = '';
    if (i >= 0) {
      for (let j = i; j < Math.min(i + 12, lines.length); j++) {
        sig += (j > i ? ' ' : '') + lines[j].trim();
        if (/\)\s*(=>\s*)?\{?\s*$/.test(lines[j]) || /\)\s*\{/.test(lines[j])) break;
      }
      sig = sig.replace(/\s*\{\s*$/, '').replace(/^export\s+/, '');
    }
    return { name, doc: doc.join('\n').trim(), sig };
  });
}

// IFS.format: the header comment of format.js is its API (one function per line).
{
  const src = readFileSync(join(comp, 'format.js'), 'utf8').split('\n');
  const head = [];
  for (const l of src.slice(1)) { if (!/^\s*\/\//.test(l)) break; head.push(l.replace(/^\s*\/\/ ?/, '')); }
  // Settings and page-level helpers (src/iife.js, _core.jsx): the hooks the product's settings screen calls (USER-SETTINGS.md).
  out += `## settings\n\nPage-level settings and helpers on \`IFS\` (not Figma components). setDensity, setTheme, setDirection, setOrgGlass / setGlass and setBaseMap write an attribute on \`<html>\` (or a given element).\n\n\`\`\`\n`
    + `IFS.setDensity('spacious' | 'comfortable' | 'compact', el?)  // data-density; remembered (getDensity) — rule 3.11\n`
    + `IFS.setTheme('dark' | 'light', el?)                          // data-theme (Light values after phase 1)\n`
    + `IFS.setDirection('ltr' | 'rtl', el?) · IFS.getDirection()    // dir; follows the product language — rule 11.4\n`
    + `IFS.setOrgGlass('full' | 'lite', el?)                       // the organisation's default; applies while the person has no choice of their own — rule 4.2\n`
    + `IFS.setGlass('full' | 'lite' | null, el?) · IFS.getGlass()   // the person's choice, wins; null = back to the organisation's. data-glass="lite": every glass blur → 10; remembered — rule 4.2\n`
    + `IFS.setBaseMap('dark' | 'light' | 'imagery' | null, el?)     // data-base-map on <html>: map glass for the toast stack; an undeclared map gets black 85 — rule 4.2\n`
    + `IFS.setShortcuts('on' | 'off') · IFS.getShortcuts()          // single-key shortcuts; remembered — rule 9.18\n`
    + `IFS.shortcutAllowed(event) → boolean                         // the check every single-key shortcut makes (not in a text field, setting on)\n`
    + `IFS.focusGlobalSearch() → boolean                         // what "/" does: focus (or click) the page's global search — rule 9.18\n`
    + `IFS.cooperHotkey · IFS.isCooperShortcut(event)              // 'Ctrl+.' or '⌘.' by platform, and the check for it — rule 9.18\n`
    + `IFS.announce(text, { assertive })                            // the two live regions — rule 9.19\n`
    + `IFS.toast({ title, description, primaryAction, secondaryAction, duration, announce }) → id · toast.dismiss(id) · toast.command()  // rule 14.12\n`
    + `IFS.useToastTiming({ action, duration, onClose }) → hold handlers  // a pattern's own toast, same timing (useSnackbarTiming: old name)\n\`\`\`\n\n`;
  out += `## format\n\n\`IFS.format\` — formatting helpers (not a Figma component). Use them for every number, amount, percentage, date, time and fiscal year a screen shows, so values look the same everywhere. Rules: ${PAGES}/guide/rules.md (section 8)\n\n\`\`\`\n${head.join('\n').trim()}\n\`\`\`\n\n`;
}

for (const f of ['_core.jsx', ...families]) {
  const fam = f.replace(/^_|\.jsx$/g, '');
  out += `## ${fam}\n\nExamples (read before using any component below — shows the data shapes props expect): ${PAGES}/src/gallery/${fam === 'core' ? 'button' : fam}.jsx\n\n`;
  for (const e of entries(f)) {
    if (e.name === 'cx') continue;
    out += `### ${e.name}\n**Tier:** ${tierOf(fam, e.name)}\n${usageLine(e.name)}${e.doc ? e.doc + '\n' : ''}\`${e.sig.slice(0, 900)}\`\n\n`;
  }
}

mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist/api.md'), out);
// Icon names, one per line, so prompts can check a name exists without loading the 700 KB icon file.
globalThis.window = {};
await import(join(root, 'src/icons.js'));
writeFileSync(join(root, 'dist/icons.txt'), Object.keys(window.IFS_ICONS).sort().join('\n') + '\n');
// Every CSS token with its value, plus the text-style and effect classes, so prototypes use real names
// (e.g. --space-600 = 24px) instead of guessing from Figma's variable names. tokens.css plus the foundation files;
// the old names (foundations/deprecated.css) are listed last, each with the name that replaces it (removed in 3.0).
const fdir = join(root, 'src/foundations');
const cssFiles = [join(root, 'src/tokens.css'), ...readdirSync(fdir).filter(f => f.endsWith('.css') && f !== 'deprecated.css').sort().map(f => join(fdir, f))];
const table = tokenTable(cssFiles.map(f => readFileSync(f, 'utf8')));
// one line per token: "--name: value", then its other values (density, breakpoint, RTL, state) after " | "
// a token written as "--name:/* deprecated: … */value" in tokens.css is old but has no alias (its value differs): listed with the old names
const inPlaceDep = new Map([...readFileSync(join(root, 'src/tokens.css'), 'utf8').matchAll(/^(--[a-z0-9-]+):\/\* deprecated: ([^*]*)\*\//gm)].map(m => [m[1], m[2].trim()]));
const tokens = [...table].filter(([n]) => !inPlaceDep.has(n)).map(([n, e]) => `${n}: ${e.value}${Object.entries(e.modes).map(([m, v]) => ` | ${m}: ${v}`).join('')}`);
const css = cssFiles.map(f => readFileSync(f, 'utf8')).join('\n');
const allClasses = [...css.matchAll(/^\.((?:t|fx)-[a-z0-9-]+)\{[^\n]*/gm)];
// a class with "/* deprecated: … */" on its line (SP5, Nov 30) is listed with the old names
const classes = allClasses.filter(m => !/\/\* deprecated: /.test(m[0])).map(m => `.${m[1]}`);
const depClasses = allClasses.filter(m => /\/\* deprecated: /.test(m[0])).map(m => `.${m[1]} (${m[0].match(/\/\* deprecated: ([^*]*)\*\//)[1].trim()})`);
const depPairs = [...new Map(customProps(readFileSync(join(fdir, 'deprecated.css'), 'utf8')).map(d => [d.name, (d.value.match(/^var\((--[a-z0-9-]+)\)$/) || [])[1]]).filter(d => d[1]))]; // one line per old name (--page-gap is declared in two scopes, TK-2)
const depMap = new Map(depPairs);
const finalOf = n => { const seen = new Set(); while (depMap.has(n) && !seen.has(n)) { seen.add(n); n = depMap.get(n); } return n; }; // never point at another old name
// an old name whose target is itself deprecated in place has no replacement to point at (TD-10, Dec 1)
const deprecated = [...depPairs.map(([a, b]) => (inPlaceDep.has(finalOf(b)) ? `${a} (deprecated, no replacement; removed in 3.0)` : `${a} → ${finalOf(b)}`)), ...[...inPlaceDep].map(([a, why]) => `${a} (${why})`), ...depClasses];
writeFileSync(join(root, 'dist/tokens.txt'), [
  '# CSS custom properties (Dark mode). Names: every token starts with a type word from one list (rule 11.6): color, space, size, radius, border-width, font, motion, z-index, blur, elevation, layout, shadow, focus; primitives palette. Local helpers (--slot-*, --span-*, --panel-cols, --cooper-compact-*, --map-glass), the run-time properties the kit sets from JS (--float-top, --float-bottom, --chat-bottom-h) are not listed (rule 11.6).',
  '# Spacing scale: --space-100 = 4px, 200 = 8px, 400 = 16px, 600 = 24px. Components use colour roles only (--color-*), never --palette-*.',
  ...tokens, '', '# Text-style classes (Figma text styles) and effect classes', ...classes, '',
  '# Deprecated names (still work until 3.0; use the name after the arrow)', ...deprecated, ''].join('\n'));
await import(join(root, 'tools/gen-tokens-json.mjs'));
console.log(`api.md: ${out.length} chars · icons.txt: ${Object.keys(window.IFS_ICONS).length} names · tokens.txt: ${tokens.length} tokens`);
