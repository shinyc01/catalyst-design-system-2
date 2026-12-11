/* Foundation page kit (Dec 10, the approved Colour v7 format). Shared by every foundation page.
   Page order: lead → "Which X to use" (Steps) → Do and don't (DD pairs) → roles/tokens by job (JobTabs: common levels first,
   then "Show all N" with the full list) → primitives / scale last.
   Dark · Light tables paint the whole Dark column with data-theme="dark" and the whole Light column with data-theme="light"
   (header cells included); samples sit straight on the cell, fills and lines fill the cell (no box in a box).
   Everything visible is a kit component (IFS.*) or the site's own styles (site.css, foundation-kit.css). Tokens only. */
(function () {
  const h = React.createElement;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const mount = (el, node) => { if (el) ReactDOM.createRoot(el).render(node); };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const inert = el => { if (el) el.inert = true; };
  const ROOT = document.body.dataset.root || '../';
  const THEMES = [['dark', 'Dark'], ['light', 'Light']];
  const slug = s => 'row-' + String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

  /* ---------- Reading tokens live, in a theme or density the page isn't showing ---------- */
  const probes = {};
  function probe(theme, density) {
    const k = (theme || '') + '|' + (density || '');
    if (probes[k]) return probes[k];
    const el = document.createElement('div');
    if (theme) el.setAttribute('data-theme', theme);
    if (density) el.setAttribute('data-density', density);
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;inset-inline-start:0;inset-block-start:0;inline-size:0;block-size:0;overflow:hidden';
    const inner = document.createElement('div');
    el.appendChild(inner); document.body.appendChild(el);
    return (probes[k] = inner);
  }
  function color(name, theme) {
    const p = probe(theme); p.style.color = `var(${name})`;
    const m = /rgba?\(([^)]+)\)/.exec(getComputedStyle(p).color);
    if (!m) return [0, 0, 0, 1];
    const n = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return [n[0], n[1], n[2], n.length > 3 ? n[3] : 1];
  }
  const over = (fg, bg) => { const a = fg[3]; return [0, 1, 2].map(i => Math.round(fg[i] * a + bg[i] * (1 - a))).concat(1); };
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const hex = c => '#' + c.slice(0, 3).map(v => v.toString(16).padStart(2, '0')).join('') + (c[3] < 1 ? ` at ${Math.round(c[3] * 100)}%` : '');
  /* Contrast of a colour on a surface on the page, in a theme (see-through layers flattened) */
  function contrastOn(fgName, theme, bgName) {
    const page = over(color('--color-surface-page', theme), theme === 'light' ? [255, 255, 255, 1] : [0, 0, 0, 1]);
    const bg = bgName && bgName !== '--color-surface-page' ? over(color(bgName, theme), page) : page;
    const fg = color(fgName, theme);
    return contrast(fg[3] < 1 ? over(fg, bg) : fg, bg);
  }
  const contrastOnCard = (fg, theme) => contrastOn(fg, theme, '--color-surface-raised');
  function px(name, density) {
    const p = probe('', density); p.style.inlineSize = `var(${name})`;
    return Math.round(parseFloat(getComputedStyle(p).inlineSize) * 10) / 10;
  }
  function cssValue(name, prop) { const p = probe(); p.style.setProperty(prop || 'font', `var(${name})`); return getComputedStyle(p).getPropertyValue(prop || 'font'); }

  /* Token data: Dark aliases from the generated token file, Light aliases from the kit's Light theme file */
  const T = window.CATALYST_TOKENS || { tokens: [] };
  const stable = T.tokens.filter(t => t.status === 'stable');
  const byName = new Map(T.tokens.map(t => [t.name, t]));
  const darkAlias = n => (byName.get(n) || {}).alias || '';
  let lightMap = null;
  const lightReady = fetch(ROOT + 'assets/light.css').then(r => r.text()).then(css => {
    lightMap = new Map(); const re = /(--color-[a-z0-9-]+):var\((--[a-z0-9-]+)\)/g; let m;
    while ((m = re.exec(css))) if (!lightMap.has(m[1])) lightMap.set(m[1], m[2]);
  }).catch(() => { lightMap = new Map(); });
  const lightAlias = n => (lightMap && lightMap.get(n)) || darkAlias(n);
  const short = a => (a || '').replace('--palette-', '').replace('--color-', '') || '–';
  const value = (n, d) => { const t = byName.get(n); return t ? (t.values[d || 'comfortable'] || '') : ''; };

  /* ---------- Cells: a fill or a line fills the whole cell, over that theme's page ---------- */
  const fillCell = tok => () => ({ background: `linear-gradient(var(${tok}), var(${tok})), var(--color-surface-page)` });
  const gradCell = g => () => ({ background: `${g}, var(--color-surface-page)` });
  const lineCell = tok => () => ({ background: `linear-gradient(var(${tok}), var(${tok})) center / 100% var(--border-width-default) no-repeat, ` +
    'linear-gradient(var(--color-surface-raised), var(--color-surface-raised)), var(--color-surface-page)' });

  /* ---------- Name cell: plain name first, token small after ---------- */
  const Name = ({ r }) => h('div', { className: 'fk-name' }, r.name && h('b', null, r.name),
    (r.tok || '').split(' · ').filter(Boolean).map(t => h('code', { key: t }, t)),
    r.note && h('span', { className: 'd-small d-softer' }, r.note), r.use && h('span', { className: 'fk-use-inline' }, r.use));
  /* Name cell for a full role list: token first, Dark · Light alias, live value */
  const RoleName = ({ r }) => h('div', { className: 'fk-name fk-name--role' }, h('code', null, r.name),
    r.meta && h('span', { className: 'd-small d-softer' }, r.meta), r.note, r.use && h('span', { className: 'fk-use-inline' }, r.use));

  /* ---------- Dark · Light table (themes: false = one site-themed sample column) ---------- */
  function ThemeTable({ rows, useTitle = 'Use for', NameCell = Name, themes = true, sampleTitle = 'Example', nameTitle = 'Name' }) {
    const cols = themes ? THEMES : [[null, sampleTitle]];
    return h('div', { className: 'fk-t' + (themes ? '' : ' fk-t--one') }, h('div', { className: 'd-table-wrap' }, h('table', { className: 'd-table' },
      h('colgroup', null, cols.map(([th]) => h('col', { key: th || 's', className: 'fk-c-theme' })), h('col', { className: 'fk-c-name' }), h('col', null)),
      h('thead', null, h('tr', null,
        cols.map(([th, label]) => h('th', { key: th || 's', scope: 'col', 'data-theme': th || undefined, className: th ? 'fk-cell' : 'fk-cell fk-cell--site' }, label)),
        h('th', { scope: 'col', className: 'fk-name-cell' }, nameTitle), h('th', { scope: 'col', className: 'fk-use' }, useTitle))),
      h('tbody', null, rows.map(r => h('tr', { key: r.key || r.name, id: r.id, className: r.id ? 'fk-target' : undefined },
        cols.map(([th]) => h('td', { key: th || 's', 'data-theme': th || undefined, 'data-density': r.density || undefined, 'data-own': r.density || undefined,
          className: th ? 'fk-cell' : 'fk-cell fk-cell--site', style: r.cell ? r.cell(th) : undefined },
          h('div', { className: 'fk-cell__in', ref: inert, 'aria-hidden': 'true' }, r.sample ? r.sample(th) : null))),
        h('td', { className: 'fk-name-cell' }, h(NameCell, { r })), h('td', { className: 'fk-use' }, r.useNode || r.use)))))));
  }

  /* ---------- "Which X to use": a short kit Table, Step · What to do · Where to look · Example ---------- */
  function Steps({ rows, exampleWidth = 260 }) {
    return h(IFS.Table, {
      columns: [
        { key: 'n', title: 'Step', width: 64 },
        { key: 'what', title: 'What to do', primary: true, width: '1fr' },
        { key: 'look', title: 'Where to look', type: 'custom', width: 140, render: r => h('a', { href: r.href }, r.look) },
        { key: 'ex', title: 'Example', type: 'custom', width: exampleWidth, render: r => h('div', { ref: inert, className: 'fk-ex' }, r.ex) },
      ],
      rows: rows.map((r, i) => ({ id: i + 1, n: String(i + 1), ...r })),
    });
  }

  /* ---------- Do / don't: the site's own card; split=true gives a Dark half and a Light half edge to edge ---------- */
  function DD({ kind, cap, why, children }) {
    const isDo = kind === 'do';
    return h('figure', { className: 'd-dd d-dd--' + kind, style: { margin: 0 } },
      h('div', { className: 'd-dd__stage', 'data-sample': '' }, children),
      h('figcaption', { className: 'd-dd__label' },
        h('span', { className: 'd-dd__kind' }, h(IFS.Icon, { name: isDo ? 'system-check' : 'system-close', size: 16 }), isDo ? 'Do' : 'Don’t'),
        h('span', { className: 'd-dd__cap' }, cap), why && h('span', { className: 'd-dd__why' }, why)));
  }
  const Pair = ({ split, children }) => h('div', { className: 'd-pairs' + (split ? ' fk-split' : '') }, children);
  const Halves = ({ render }) => h('div', { className: 'fk-halves', ref: inert }, THEMES.map(([th, label]) =>
    h('div', { key: th, 'data-theme': th, className: 'fk-half' }, h('span', { className: 'fk-half__label' }, label), render(th))));
  const Code = ({ children }) => h('code', { className: 'fk-code' }, children);

  /* ---------- Roles by job: tabs; each tab shows its common levels, then "Show all N … roles" ---------- */
  // jobs: [{ id, label, unit ('text' → "Show all 20 text roles"), common: () => node|[nodes], list: tokens[], row: (token) => row, NameCell }]
  function JobTabs({ id, jobs, label = 'Roles by job', param = 'tab' }) {
    const re = new RegExp('[?&]' + param + '=([a-z0-9-]+)');
    const first = (re.exec(location.search) || [0, jobs[0].id])[1];
    const [v, setV] = React.useState(jobs.some(j => j.id === first) ? first : jobs[0].id);
    const job = jobs.find(j => j.id === v) || jobs[0];
    const [all, setAll] = React.useState(!job.common);
    React.useEffect(() => { const on = e => { if (e.detail && e.detail.tabs === id) { setV(e.detail.tab); const j = jobs.find(x => x.id === e.detail.tab); setAll(!(j && j.common)); } };
      window.addEventListener('fk-tab', on); return () => window.removeEventListener('fk-tab', on); }, []);
    const change = x => { setV(x); const j = jobs.find(y => y.id === x); setAll(!(j && j.common)); };
    const items = jobs.map(j => ({ value: j.id, label: j.label, count: j.list ? j.list.length : undefined }));
    const list = job.list || [];
    return h('div', { className: 'fk-tabs' }, h(IFS.Tabs, { id, 'aria-label': label, value: v, onChange: change, items }),
      h(IFS.TabPanel, { tabsId: id, value: v }, h('div', { className: 'fk-tabpanel' }, job.common ? job.common() : null,
        list.length > 0 && h('div', { className: 'fk-all' },
          job.common && h(IFS.Button, { type: 'secondary', size: 's', onClick: () => setAll(!all), 'aria-expanded': all },
            all ? 'Hide the full list' : `Show all ${list.length} ${job.unit || job.label.toLowerCase()} ${list.length === 1 ? 'token' : (job.noun || 'roles')}`),
          all && h(ThemeTable, { rows: list.map(job.row), NameCell: job.NameCell || RoleName, themes: job.themes !== false, useTitle: job.useTitle || 'Use for' })))));
  }
  const goTab = (tabs, tab, rowId) => { window.dispatchEvent(new CustomEvent('fk-tab', { detail: { tabs, tab } }));
    if (rowId) setTimeout(() => { const row = document.getElementById(rowId); if (row) { row.scrollIntoView({ block: 'center' }); history.replaceState(null, '', '#' + rowId); } }, 150); };

  /* A default full-list row for a colour role: text and icons as samples (with contrast), borders as a line, the rest as a fill */
  function colourRow(t, kind, USE) {
    const n = t.name, r = { key: n, name: n, use: (USE && USE[n]) || '' };
    Object.defineProperty(r, 'meta', { enumerable: true, get: () => `Dark ${short(darkAlias(n))} · Light ${short(lightAlias(n))}` }); // read at render, after the Light file loads
    kind = kind || (/^--color-text/.test(n) || /-text(-|$)/.test(n) ? 'text' : /^--color-icon/.test(n) ? 'icon' : /^--color-border/.test(n) ? 'border' : 'fill');
    if (kind === 'text') r.sample = () => h('span', { style: { color: `var(${n})` } }, 'Aa');
    else if (kind === 'icon') r.sample = () => h('span', { style: { color: `var(${n})`, display: 'inline-flex' } }, h(IFS.Icon, { name: 'system-file', size: 16 }));
    else if (kind === 'border') r.cell = lineCell(n);
    else r.cell = fillCell(n);
    if (kind === 'text' || kind === 'icon') { const min = kind === 'text' ? 4.5 : 3;
      r.note = h('span', { className: 'd-small' }, 'Contrast ', THEMES.map(([th], i) => { const c = contrastOnCard(n, th);
        return h(React.Fragment, { key: th }, i ? ' · ' : '', h('span', { className: c >= min ? 'd-pass' : 'd-softer' }, c.toFixed(1))); })); }
    return r;
  }
  /* A default full-list row for a size-like token: its value per density, no theme columns */
  function sizeRow(t, sample) {
    const n = t.name, v = t.values || {};
    const vals = t.density ? `Compact ${v.compact} · Comfortable ${v.comfortable} · Spacious ${v.spacious}` : (v.comfortable || '');
    return { key: n, name: n, meta: (t.alias ? `→ ${short(t.alias)} · ` : '') + vals, use: (t.use || ''), sample: sample ? () => sample(n) : undefined };
  }

  const toc = () => { if (window.DOCS && window.DOCS.buildToc) window.DOCS.buildToc(); };
  window.addEventListener('docs-density', () => $$('[data-own]').forEach(el => el.setAttribute('data-density', el.dataset.own)));

  window.FK = { h, $, $$, mount, esc, inert, ROOT, THEMES, slug, probe, color, over, contrast, contrastOn, contrastOnCard, hex, px, cssValue,
    T, stable, byName, darkAlias, lightAlias, lightReady, short, value, fillCell, gradCell, lineCell, Name, RoleName, ThemeTable, Steps,
    DD, Pair, Halves, Code, JobTabs, goTab, colourRow, sizeRow, toc };
})();
