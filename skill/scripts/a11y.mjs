#!/usr/bin/env node
// Alloy prototype check, accessibility (owner Dec 11): node a11y.mjs <prototype.html> [#screen …]
// Opens each screen in headless Chrome and runs axe-core (WCAG 2.2 A and AA rules). Zero dependencies: Node 22+ (built-in
// WebSocket) and Google Chrome. Chrome path: CHROME=/path/to/chrome, else the usual macOS / Windows / Linux places.
// Prints one line per problem: screen · rule · impact · what · the element. Exit code 1 when anything is found.
// axe finds about half of real problems; CHECK.md lists what to check by hand (keyboard, focus order, colour alone).
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [file, ...hashes] = process.argv.slice(2);
if (!file || !existsSync(file)) { console.error('usage: node a11y.mjs <prototype.html> [#screen …]'); process.exit(2); }
if (typeof WebSocket === 'undefined') { console.error('Needs Node 22 or newer (built-in WebSocket).'); process.exit(2); }
const CHROME = process.env.CHROME || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync);
if (!CHROME) { console.error('Google Chrome not found. Set CHROME=/path/to/chrome, or run axe in a browser tool instead (CHECK.md).'); process.exit(2); }

const AXE_URL = 'https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js';
const axeSrc = await (await fetch(AXE_URL)).text();
const profile = mkdtempSync(join(tmpdir(), 'alloy-a11y-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
  '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });
const done = code => { try { chrome.kill(); } catch (e) {} setTimeout(() => { try { rmSync(profile, { recursive: true, force: true }); } catch (e) {} process.exit(code); }, 300); };

let port;
for (let i = 0; i < 100 && !port; i++) { await new Promise(r => setTimeout(r, 100)); const f = join(profile, 'DevToolsActivePort'); if (existsSync(f)) port = readFileSync(f, 'utf8').split('\n')[0]; }
if (!port) { console.error('Chrome did not start.'); done(2); }
const target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const wait = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) { wait.get(m.id)(m); wait.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const n = ++id; wait.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const evaluate = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;

const url = pathToFileURL(resolve(file)).href;
const screens = hashes.length ? hashes : [''];
let total = 0;
console.log(`Alloy check (accessibility, axe-core, WCAG 2.2 A + AA) · ${file}`);
for (const h of screens) {
  await send('Page.navigate', { url: url + (h && !h.startsWith('#') ? '#' + h : h) });
  await new Promise(r => setTimeout(r, 3500)); // the prototype compiles its JSX in the page
  await evaluate(axeSrc + ';0');
  const res = await evaluate(`axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] }, resultTypes: ['violations'] })
    .then(r => r.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 5).map(n => n.target.join(' ') + (n.failureSummary ? ' — ' + n.failureSummary.split('\\n').slice(1, 2).join('').trim() : '')), more: Math.max(0, v.nodes.length - 5) })))`);
  const v = res || [];
  console.log(`\n${h || '(first screen)'}: ${v.length ? v.length + ' problem' + (v.length > 1 ? 's' : '') : 'nothing found'}`);
  for (const x of v) { total++; console.log(`  ${x.id} · ${x.impact} · ${x.help}`); for (const n of x.nodes) console.log(`      ${n}`); if (x.more) console.log(`      and ${x.more} more`); }
}
console.log('\nAlso check by hand (CHECK.md): Tab through every screen, focus is visible and in order, nothing relies on colour alone.');
ws.close(); done(total ? 1 : 0);
