/* Layout and space foundation page (Dec 10, the approved Colour v7 format, one page for spacing and layout):
   Which space to use (Steps, page templates, layout helpers) → Do and don’t → Space and layout by job (a page with its spacing
   marked, then JobTabs: between, inside, page layout, sizes, everything else; common levels first, then "Show all N tokens")
   → Scales last (space scale, size ruler, breakpoints).
   Spacing, layout and sizes don't change by theme: every table is one site-themed sample column (themes: false).
   Samples follow the site's density; the worked example has its own density switch. Values are read live (FK.px). */
(function () {
  const { h, $, mount, esc, inert, ROOT, slug, px, T, byName, stable, ThemeTable, Steps, DD, Code, JobTabs, RoleName, toc } = window.FK;
  const DENS = [['compact', 'Compact'], ['comfortable', 'Comfortable'], ['spacious', 'Spacious']];
  const siteDensity = () => document.getElementById('main').getAttribute('data-density') || 'comfortable';
  const useSiteDensity = () => {
    const [d, setD] = React.useState(siteDensity());
    React.useEffect(() => { const f = e => setD(e.detail); window.addEventListener('docs-density', f); return () => window.removeEventListener('docs-density', f); }, []);
    return d;
  };
  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Token values are generated from dist/tokens.json.`;

  /* ---------- Samples: diagram pieces drawn at the token's own size ---------- */
  const Gap = ({ tok }) => h('span', { className: 'ly-gap' }, h('i', { className: 'ly-blk' }), h('i', { className: 'ly-band', style: { inlineSize: `var(${tok})` } }), h('i', { className: 'ly-blk' }));
  const Pad = ({ tok }) => h('span', { className: 'ly-pad', style: { padding: `var(${tok})` } }, h('i', { className: 'ly-blk ly-blk--wide' }));
  const Width = ({ tok, scale = 1 }) => h('span', { className: 'ly-w', style: { inlineSize: scale === 1 ? `var(${tok})` : `calc(var(${tok}) / ${scale})` } });
  const Height = ({ tok, children }) => h('span', { className: 'ly-hrow' }, h('i', { className: 'ly-h', style: { blockSize: `var(${tok})` } }), children);
  const Cols = () => { const n = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--layout-columns'), 10) || 12;
    return h('span', { className: 'ly-cols' }, Array.from({ length: n }, (_, i) => h('i', { key: i }))); };

  /* ---------- Values: px per density, or the value at this screen ---------- */
  const isNum = v => /^-?[\d.]+$/.test(String(v || '').trim());
  const BY_SCREEN = /^--layout-(page-margin|page-gap|float-inset|columns|region-panel-max)$/;
  const nowCols = () => getComputedStyle(document.documentElement).getPropertyValue('--layout-columns').trim();
  function valueText(t) {
    const v = t.values || {};
    if (t.name === '--layout-columns') return `${nowCols()} at this screen width`;
    if (/cqw|clamp/.test(v.comfortable || '')) return 'Worked out from the content area';
    if (t.density) return DENS.map(([d, l]) => `${l} ${isNum(v[d]) ? v[d] : px(t.name, d)}`).join(' · ');
    if (isNum(v.comfortable)) return v.comfortable;
    return String(px(t.name)) + (BY_SCREEN.test(t.name) ? ' at this screen width' : '');
  }

  /* ---------- 1 · Which space to use ---------- */
  mount($('#order'), h(Steps, { rows: [
    { what: 'Use a ready-made component or page template. Its space is already set.', look: 'Components', href: ROOT + 'components/index.html',
      ex: h('div', { className: 'ly-ex-card' }, h(IFS.ContentCard, { size: 's', title: 'Substation 12', meta: '$4.8M' })) },
    { what: 'Placing things yourself? Use Stack or Inline with a spacing role, and the page grid.', look: 'Space and layout by job', href: '#space-by-job',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(Gap, { tok: '--space-stack' }), h(Code, null, 'gap="stack"')) },
    { what: 'No role fits? Use a step on the space scale, and tell the design system team.', look: 'Scales', href: '#scales',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(Gap, { tok: '--space-200' }), h(Code, null, '--space-200')) },
  ] }));

  /* Page templates: wireframes in the site's wireframe colours */
  const rect = (c, x, y, w, hh, key) => h('rect', { key, className: c, x, y, width: Math.max(0, w), height: Math.max(0, hh), rx: 2 });
  const svg = (vw, vh, label, kids) => h('svg', { className: 'ly-wf', viewBox: `0 0 ${vw} ${vh}`, role: 'img', 'aria-label': label }, kids);
  const W = 288, H = 180, bar = 10, nav = 44;
  const chrome = k => [rect('w-chrome', 0, 0, W, bar, k + 'b'), rect('w-chrome', 0, bar, nav, H - bar, k + 'n')];
  const lines = (x, y, w, n, k) => Array.from({ length: n }, (_, i) => h('line', { key: k + i, className: 'w-rule', x1: x, x2: x + w, y1: y + i * 12, y2: y + i * 12 }));
  const TPL = [
    ['List page', 'Broad pages: lists of investments, portfolios or reports. PageHeader, filters, Table.',
      [...chrome('l'), rect('w-title', nav + 8, bar + 8, 110, 8, 't'), rect('w-line', nav + 8, bar + 20, 170, 5, 'd'), rect('w-line', nav + 8, bar + 34, 60, 8, 'f'),
        rect('w-card', nav + 8, bar + 48, W - nav - 16, H - bar - 56, 'tb'), ...lines(nav + 12, bar + 62, W - nav - 24, 9, 'r')]],
    ['Dashboard', 'An overview with numbers and charts. PageHeader, a row of stat cards, chart cards on the grid.',
      [...chrome('d'), rect('w-title', nav + 8, bar + 8, 100, 8, 't'), ...[0, 1, 2, 3].map(i => rect('w-card', nav + 8 + i * 58, bar + 24, 54, 26, 's' + i)),
        rect('w-card', nav + 8, bar + 54, 112, 104, 'c1'), rect('w-card', nav + 124, bar + 54, 112, 104, 'c2')]],
    ['Entity page', 'Inside one investment or scenario. A thin PageHeader, Tabs, content, a pushed Panel.',
      [...chrome('e'), rect('w-chrome', nav, bar, W - nav, 12, 'h'), rect('w-line', nav + 8, bar + 18, 90, 6, 'tabs'), rect('w-card', nav + 8, bar + 30, 150, 50, 'c1'),
        rect('w-card', nav + 8, bar + 84, 150, 60, 'c2'), rect('w-card', W - 66, bar + 12, 66, H - bar - 24, 'p'), rect('w-chrome', nav, H - 12, W - nav, 12, 'cb')]],
    ['Explore (map)', 'A map or canvas that fills the screen. A thin map bar, floating panels in map slots, the Cooper button.',
      [...chrome('x'), rect('w-map', nav, bar, W - nav, H - bar, 'm'), rect('w-chrome', nav + 60, bar + 6, 120, 9, 'mb'), rect('w-card', nav + 6, bar + 22, 62, 120, 'pl'),
        rect('w-card', W - 68, bar + 22, 62, 120, 'pr'), rect('w-chrome', nav + 74, H - 18, 130, 10, 'hz'), ...[[120, 70], [150, 95], [180, 60], [140, 120]].map(([x, y], i) => h('circle', { key: 'p' + i, className: 'w-dot', cx: x, cy: y, r: 3 }))]],
  ];
  mount($('#templates-list'), h(React.Fragment, null, TPL.map(([name, use, kids]) => h('figure', { key: name, className: 'cp-wf' },
    h('div', { className: 'cp-wf__pic' }, svg(W, H, name + ' template', kids)),
    h('figcaption', { className: 'cp-wf__cap' }, h('b', null, name), h('span', null, use))))));

  /* ---------- 2 · Do and don't ---------- */
  const pre = (...kids) => h('pre', { className: 'd-code' }, ...kids);
  const card = extra => h(IFS.ContentCard, Object.assign({ size: 's', title: 'Substation 12 rebuild', description: 'Replace two transformers and the control building.' }, extra));
  const fill = node => h('div', { className: 'ly-fill', ref: inert }, node);
  mount($('#pairs-a'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Use a container’s own padding.', why: 'Kit cards pad by the inset on all four sides, so content lines up across cards.' }, fill(card())),
    h(DD, { kind: 'dont', cap: 'Don’t change padding by eye.', why: 'Uneven padding makes cards look misaligned next to each other.' }, fill(card({ style: { padding: 'var(--space-100) var(--space-700)' } })))));
  mount($('#pairs-b'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Space blocks with Stack and Inline and a role.', why: 'The gap follows density, and the order flips for right-to-left.' },
      pre(h('b', null, '<IFS.Stack gap="stack">'), '\n  <TextField label="Reason" />\n  <TextField label="Date" />\n', h('b', null, '</IFS.Stack>'))),
    h(DD, { kind: 'dont', cap: 'Don’t hand-write flex with a px gap.', why: 'It stays 12 in every density and can’t be found when the system changes.' },
      pre(h('b', null, '.form'), ' {\n  display: flex;\n  flex-direction: column;\n  gap: ', h('b', null, '12px'), ';\n}'))));
  mount($('#pairs-c'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Snap cards to whole columns.', why: 'Edges line up, and cards reflow as the screen narrows.' },
      fill(h('div', { className: 'ifs-grid' },
        h(IFS.StatCard, { className: 'ifs-span-6', title: 'Capex', value: '$48.2M' }),
        h(IFS.StatCard, { className: 'ifs-span-6', title: 'At risk', value: '17' }),
        h(IFS.ContentCard, { className: 'ifs-span-12', size: 's', title: 'Substation 12 rebuild', description: 'Capital · FY27' })))),
    h(DD, { kind: 'dont', cap: 'Don’t size cards by eye, off the columns.', why: 'The edges don’t line up, and the cards don’t reflow on smaller screens.' },
      fill(h(IFS.Stack, { gap: 'page-gap' },
        h(IFS.Inline, { gap: 'page-gap' },
          h(IFS.StatCard, { title: 'Capex', value: '$48.2M', style: { inlineSize: '58%' } }),
          h(IFS.StatCard, { title: 'At risk', value: '17', style: { inlineSize: '30%' } })),
        h(IFS.ContentCard, { size: 's', title: 'Substation 12 rebuild', description: 'Capital · FY27' }))))));
  const panelDemo = good => { const kids = [];
    [[0, 200], [1, 120]].forEach(([i, sw]) => { const x = i ? 210 : 0; kids.push(rect('w-line', x, 0, sw, 70, 's' + i)); const pw = good ? 38 : sw * 0.3; kids.push(rect('w-card', x + sw - pw, 0, pw, 70, 'p' + i)); });
    return h('div', { className: 'ly-fill' }, svg(330, 70, good ? 'A panel at a fixed width on a large and a small screen' : 'A panel at a percentage on a large and a small screen', kids)); };
  mount($('#pairs-d'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Give a panel its fixed width by job.', why: 'A side panel is 380 on a large and a small screen, so its content always fits.' }, panelDemo(true)),
    h(DD, { kind: 'dont', cap: 'Don’t size a panel as a percentage.', why: 'Too wide on a large screen, too narrow to use on a small one.' }, panelDemo(false))));
  mount($('#pairs-e'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Let the padding and content set a container’s height.', why: 'At a larger text size or density it grows, so nothing is cut off (WCAG 1.4.4).' },
      fill(card({ description: 'Replace 14 km of overhead line with underground cable to cut outage minutes.' }))),
    h(DD, { kind: 'dont', cap: 'Don’t give a container a fixed height.', why: 'The text is cut off when someone raises their text size or density.' },
      fill(card({ description: 'Replace 14 km of overhead line with underground cable to cut outage minutes.', className: 'ly-fixed' })))));
  mount($('#pairs-f'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Make everything clickable at least 24 × 24.', why: 'The button’s own box is 24 even though its icon is 16 (WCAG 2.5.8).' },
      h('div', { ref: inert }, h(IFS.Inline, { gap: '200', align: 'center' }, h('span', { className: 'ly-target' }, h(IFS.IconButton, { icon: 'system-edit-rename', label: 'Rename', size: 's' })), h('span', { className: 'd-soft' }, 'Substation 12 rebuild')))),
    h(DD, { kind: 'dont', cap: 'Don’t make a small icon the only thing to click.', why: 'A 12 target is hard to hit, especially with a shaky hand or on a touch screen.' },
      h('div', { ref: inert }, h(IFS.Inline, { gap: '200', align: 'center' }, h('span', { className: 'ly-target' }, h(IFS.Icon, { name: 'system-edit-rename', size: 12 })), h('span', { className: 'd-soft' }, 'Substation 12 rebuild'))))));

  /* ---------- 3 · Example: a page with its spacing marked ---------- */
  function Redlines({ host, marks, on, deps, label }) {
    const [items, setItems] = React.useState([]);
    React.useEffect(() => {
      if (!host.current) return;
      const measure = () => {
        const root = host.current; if (!root) return;
        const o = root.getBoundingClientRect(), rtl = getComputedStyle(root).direction === 'rtl';
        const rel = r => ({ x: rtl ? o.right - r.right : r.left - o.left, y: r.top - o.top, w: r.width, h: r.height });
        setItems(marks(root).map((m, i) => {
          if (m.kind === 'pad') return Object.assign({ i }, m, rel(m.el.getBoundingClientRect()));
          const a = m.a.getBoundingClientRect(), b = m.b.getBoundingClientRect();
          return Object.assign({ i }, m, m.dir === 'h'
            ? (() => { const L = Math.min(a.right, b.right), R = Math.max(a.left, b.left); return { x: rtl ? o.right - R : L - o.left, y: a.top - o.top, w: R - L, h: a.height }; })()
            : { x: rtl ? o.right - a.right : a.left - o.left, y: a.bottom - o.top, w: a.width, h: b.top - a.bottom });
        }).filter(m => m.w > 0 && m.h > 0));
      };
      const t = setTimeout(measure, 120), t2 = setTimeout(measure, 600);
      const ro = new ResizeObserver(() => measure()); ro.observe(host.current);
      return () => { clearTimeout(t); clearTimeout(t2); ro.disconnect(); };
    }, deps);
    if (!on) return null;
    return h('div', { className: 'ly-rl', 'aria-hidden': true }, items.map(m => h(React.Fragment, { key: m.i },
      h('div', { className: m.kind === 'pad' ? 'ly-rl__pad' : 'ly-rl__gap', style: Object.assign({ insetInlineStart: m.x + 'px', insetBlockStart: m.y + 'px', inlineSize: m.w + 'px', blockSize: m.h + 'px' }, m.kind === 'pad' ? { '--ly-pad': `var(${m.tok})` } : {}) }),
      h('span', { className: 'ly-rl__tag', style: m.kind === 'pad' ? { insetInlineStart: (m.x + 44) + 'px', insetBlockStart: m.y + 'px' } : m.dir === 'h' ? { insetInlineStart: (m.x + m.w / 2) + 'px', insetBlockStart: (m.y + m.h) + 'px' } : { insetInlineStart: (m.x + m.w / 2) + 'px', insetBlockStart: (m.y + m.h / 2) + 'px' } },
        h(IFS.Badge, { color: 'white', size: 's' }, label(m))))));
  }
  const Sample = () => h(IFS.Stack, { gap: 'section', className: 'ly-rl-root' },
    h(IFS.Stack, { gap: '100' }, h('span', { className: 't-heading-h2-medium' }, 'Portfolio overview'), h('span', { className: 't-body-m-regular', style: { color: 'var(--color-text-soft)' } }, 'FY27 capital plan')),
    h(IFS.StatCard, { rows: 1, cards: [
      { title: 'Capex this year', value: '$48.2M', description: '214 investments' },
      { title: 'At risk', value: '17', description: 'Need attention' },
      { title: 'Approved', value: '62%', description: 'Of planned spend' }] }),
    h(IFS.ContentCard, { title: 'Request a change', description: 'Substation 12 rebuild',
      bottom: h(IFS.Stack, { gap: 'stack' }, h(IFS.TextField, { size: 'm', label: 'Reason', placeholder: 'Add a reason' }), h(IFS.TextField, { size: 'm', label: 'New finish date', placeholder: 'dd/mm/yyyy' })),
      tertiaryAction: { children: 'Cancel' }, primaryAction: { children: 'Send' } }));
  const kids = el => el ? [...el.children].filter(c => c.getBoundingClientRect().height > 0) : [];
  const pairs = (els, dir) => els.slice(1).map((b, i) => ({ kind: 'gap', a: els[i], b, dir }));
  function marks(root) {
    const top = kids(root.querySelector('.ly-rl-root'));
    const cards = [...root.querySelectorAll('.ifs-stat-card')];
    const card = root.querySelector('.ifs-content-card');
    const fields = card ? [...card.querySelectorAll('.ifs-field, .ifs-text-field')] : [];
    const rowOne = cards.filter(c => Math.abs(c.getBoundingClientRect().top - (cards[0] || c).getBoundingClientRect().top) < 2);
    return [...pairs(top, 'v'), ...pairs(rowOne, 'h'),
      cards[0] && { kind: 'pad', el: cards[0], tok: '--space-inset', name: 'inset' },
      card && { kind: 'pad', el: card, tok: '--space-inset', name: 'inset' },
      ...(fields.length > 1 ? pairs(fields, 'v') : [])].filter(Boolean);
  }
  function Redline() {
    const site = useSiteDensity();
    const [on, setOn] = React.useState('on');
    const [d, setD] = React.useState(site === 'spacious' ? 'comfortable' : site);
    const host = React.useRef(null);
    const named = v => { const hit = [['--space-stack', 'stack'], ['--space-section', 'section'], ['--space-inset', 'inset'], ['--layout-page-gap', 'page gap']]
      .find(([t]) => Math.abs((t === '--layout-page-gap' ? px(t) : px(t, d)) - v) < 0.5); return hit ? `${hit[1]} ${v}` : String(v); };
    const label = m => m.kind === 'pad' ? `${m.name} ${px(m.tok, d)}` : named(Math.round(m.dir === 'h' ? m.w : m.h));
    return h('div', { className: 'ly-stack' },
      h('div', { className: 'ly-bar' },
        h('span', { className: 'ly-bar__label' }, 'Marks'),
        h(IFS.SegmentedControl, { 'aria-label': 'Spacing marks', value: on, onChange: setOn, options: [{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }] }),
        h('span', { className: 'ly-bar__label' }, 'Density'),
        h(IFS.SegmentedControl, { 'aria-label': 'Example density', value: d, onChange: setD, options: DENS.map(([value, l]) => ({ value, label: l })) })),
      h('div', { className: 'cp-stage cp-stage--start ly-rl-host', 'data-density': d, 'data-own': d, 'data-sample': '', ref: host, inert: '' },
        h(Sample), h(Redlines, { host, on: on === 'on', deps: [d, on], marks, label })),
      h('p', { className: 'd-small d-softer ly-flat' }, `In ${d.toLowerCase()}: inset ${px('--space-inset', d)} · stack ${px('--space-stack', d)} · section ${px('--space-section', d)}. The page gap follows the screen width, not density.`));
  }
  mount($('#redline'), h(Redline));

  /* ---------- 4 · Tokens by job ---------- */
  const USE = {
    '--space-inset': 'Padding of cards, panels, drawers, popovers and empty states, all four sides.',
    '--space-inset-l': 'Padding of modals and form cards.',
    '--space-table-x': 'Table card edge and the sides of table cells.',
    '--space-stack': 'Gap between blocks inside a container: fields, cards in a panel, toolbar to table.',
    '--space-section': 'Gap between the sections of a page.',
    '--space-inset-nested': 'A control inside a control, such as the large Select’s inner field.',
    '--space-table-header-top': 'Table header top padding: none.', '--space-table-header-bottom': 'Table header bottom padding: none.',
    '--size-control-xs': 'Badge S.', '--size-control-s': 'Control S, chips, badge M, the minimum of a card’s title row.',
    '--size-control-m': 'Control M, search, checkbox and radio rows, nav tree rows, menu and list items.',
    '--size-control-l': 'Control L, Pager, large list items.', '--size-control-xl': 'Select XL trigger, Cooper history search.',
    '--size-tab-m': 'Tabs, size M.', '--size-tab-l': 'Tabs, size L.', '--size-nav-row': 'Side nav rows.',
    '--size-table-row': 'Table rows, content centred.', '--size-table-header': 'Table header, text centred, no vertical padding.',
    '--size-badge-s': 'Badge S (the xs step).', '--size-badge-m': 'Badge M (the s step).', '--size-badge-l': 'Badge L (the m step).',
    '--size-data-viz-row': 'The dashboard row unit: a stat card M on a dashboard.', '--size-data-viz-card': 'Chart card height: 3 rows + 2 page gaps.', '--size-data-viz-card-large': 'Large chart card: 2 cards + a page gap.',
    '--size-target-min': 'The smallest click area, 24 × 24.', '--size-data-viz-bar-min': 'Thinnest chart bar.', '--size-data-viz-group-gap-min': 'Smallest gap between bar groups.',
    '--layout-columns': 'Grid columns: 4, 8 or 12 by width.', '--layout-page-margin': 'Page margin: 16, 24 or 32 by window width.', '--layout-page-gap': 'Gap between cards on the grid: 16, 20 or 32 by content area.',
    '--layout-float-inset': 'How far floating surfaces sit from the edge.', '--layout-max-content-width': 'The content cap of a page, 1600.', '--layout-max-content-width-wide': 'The cap of wide data pages (tables, dashboards, maps), 2240.',
    '--layout-content-min': 'Narrowest page beside a pushed panel before the side nav folds.', '--layout-density-scale': 'Fixed table column widths per density.',
    '--layout-region-panel': 'Side panel and drawer.', '--layout-region-panel-min': 'Panel minimum.', '--layout-region-panel-max': 'Panel maximum: half the content area.',
    '--layout-region-panel-m': 'Medium panel: the notification tray.', '--layout-region-panel-l': 'Large panel (Study).', '--layout-region-sidenav': 'Side nav.', '--layout-region-rail': 'Folded side nav (rail).',
    '--layout-popover-width': 'Popover.', '--layout-popover-width-s': 'Compact popover.', '--layout-modal-width-m': 'Approval chain popover.', '--layout-modal-width-l': 'Old wide modal width.',
    '--layout-modal-size-s': 'Modal: a confirmation or one decision.', '--layout-modal-size-m': 'Modal: a form with several fields.', '--layout-modal-size-l': 'Modal: wide content, such as a table.',
    '--layout-menu-width-s': 'Action menus.', '--layout-menu-width-l': 'Menus with descriptions.', '--layout-chat-width-max': 'Cooper full chat, widest when dragged.',
    '--layout-global-header-height': 'The nav bar.', '--layout-sidebar-width': 'Side nav (old name of the region token).', '--layout-panel-width': 'Side panel (old name of the region token).',
    '--layout-rail-width': 'Rail (old name of the region token).', '--layout-large-panel-width': 'Large panel (old name of the region token).', '--layout-panel-width-collapsed': 'The approval chain’s folded rail.',
    '--layout-region-map-bar': 'Widest centre bar on a map.', '--layout-bp-map-overlay': 'Below this the end map panel goes over the map.', '--layout-bp-map-sheet': 'Below this map panels become a bottom sheet.',
    '--layout-bp-header-steps': 'Below this the page header hides its stepper labels.', '--layout-bp-header-rows': 'Below this the page header wraps to two rows.',
    '--layout-header-title-mid': 'Page header title width, middle.', '--layout-header-title-min': 'Page header title width, smallest.',
    '--layout-content': 'The content width inside the page margins.', '--layout-inset': 'The space either side of the capped content.', '--layout-col': 'One column’s width.',
    '--layout-table-col-flex-min': 'Flexible columns never go narrower: 120, or 160 at a larger text size.',
  };
  const useOf = n => USE[n] || (/^--layout-table-col-/.test(n) ? 'Table column width: ' + n.replace('--layout-table-col-', '').replace(/-/g, ' ') + '.' : '');
  const row = (name, tok, sample, note) => ({ key: tok, id: slug(name), name, tok, use: useOf(tok.split(' · ')[0]), note: note || (byName.get(tok) ? valueText(byName.get(tok)) : ''), sample });
  const listRow = sampleOf => t => ({ key: t.name, name: t.name, meta: valueText(t) + (t.status !== 'stable' ? ` · ${t.status}` : ''), use: useOf(t.name), sample: sampleOf ? () => sampleOf(t) : undefined });

  const lay = T.tokens.filter(t => t.section === 'layout');
  const isRuler = n => /^--size-\d+(-5)?$/.test(n), isScale = n => /^--space-\d+$/.test(n), isBp = n => /^--layout-bp-(sm|md|lg|xl)$/.test(n);
  const isBetween = n => /^--(space-(stack|section)|layout-(page-gap|float-inset))$/.test(n);
  const isInside = n => /^--space-(inset|table)/.test(n);
  const isSize = n => /^--size-/.test(n) && !isRuler(n) && !/data-viz/.test(n);
  const isPage = n => /^--layout-/.test(n) && !isBetween(n) && !isBp(n) && !/^--layout-(table-col|bp-header|header-|region-map|bp-map|density-scale|content$|inset$|col$)/.test(n);
  const isOther = n => !isRuler(n) && !isScale(n) && !isBp(n) && !isBetween(n) && !isInside(n) && !isSize(n) && !isPage(n);
  const pick = fn => lay.filter(t => fn(t.name));
  const smallW = t => { const v = px(t.name); return v > 0 && v <= 120; };
  const widthSample = t => /cqw|clamp|calc/.test(t.values.comfortable || '') || t.name === '--layout-columns' || isNum(t.values.comfortable) ? null
    : smallW(t) ? h(Width, { tok: t.name }) : h(Width, { tok: t.name, scale: 8 });

  const one = (rows, extra) => h(ThemeTable, Object.assign({ rows, themes: false, sampleTitle: 'Sample' }, extra));
  const JOBS = [
    { id: 'between', label: 'Space between', unit: 'space between', noun: 'tokens', themes: false, list: pick(isBetween),
      row: listRow(t => h(Gap, { tok: t.name })),
      common: () => [h('div', { key: 't' }, one([
        row('Stack', '--space-stack', () => h(Gap, { tok: '--space-stack' })),
        row('Section', '--space-section', () => h(Gap, { tok: '--space-section' })),
        row('Page gap', '--layout-page-gap', () => h(Gap, { tok: '--layout-page-gap' })),
        Object.assign(row('Small gap', '--space-100 · --space-200', () => h(Gap, { tok: '--space-200' }), '4 and 8 in every density'),
          { use: 'Icon to label, label to field. Menus and tooltips sit 4 from their trigger.' }),
      ]))] },
    { id: 'inside', label: 'Space inside', unit: 'space inside', noun: 'tokens', themes: false, list: pick(isInside),
      row: listRow(t => h(Pad, { tok: t.name })),
      common: () => [h('div', { key: 't' }, one([
        row('Inset', '--space-inset', () => h(Pad, { tok: '--space-inset' })),
        row('Large inset', '--space-inset-l', () => h(Pad, { tok: '--space-inset-l' })),
        row('Table edge', '--space-table-x', () => h(Pad, { tok: '--space-table-x' })),
        row('Nested control', '--space-inset-nested', () => h(Pad, { tok: '--space-inset-nested' })),
      ])), h('p', { key: 'n', className: 'd-soft' }, 'Every part of a container (header, tabs, body, footer) has the same inset on all four sides, so containers line up with each other.')] },
    { id: 'page', label: 'Page layout', unit: 'page layout', noun: 'tokens', themes: false, list: pick(isPage),
      row: listRow(widthSample),
      common: () => [h(Frame, { key: 'f' }), h('div', { key: 't' }, one([
        row('Columns', '--layout-columns', () => h(Cols)),
        row('Page margin', '--layout-page-margin', () => h(Width, { tok: '--layout-page-margin' })),
        row('Page width', '--layout-max-content-width', () => h(Width, { tok: '--layout-max-content-width', scale: 8 }), '1600 · drawn at 1 : 8'),
        row('Wide page width', '--layout-max-content-width-wide', () => h(Width, { tok: '--layout-max-content-width-wide', scale: 8 }), '2240 · drawn at 1 : 8'),
        row('Side nav', '--layout-region-sidenav', () => h(Width, { tok: '--layout-region-sidenav', scale: 8 }), `${px('--layout-region-sidenav')}, folds to a ${px('--layout-region-rail')} rail · drawn at 1 : 8`),
        row('Side panel', '--layout-region-panel', () => h(Width, { tok: '--layout-region-panel', scale: 8 }), `${px('--layout-region-panel')} (at least ${px('--layout-region-panel-min')}, at most half the content area) · drawn at 1 : 8`),
        row('Popover', '--layout-popover-width', () => h(Width, { tok: '--layout-popover-width', scale: 8 }), `${px('--layout-popover-width')} · drawn at 1 : 8`),
        Object.assign(row('Modal', '--layout-modal-size-s · --layout-modal-size-m · --layout-modal-size-l', () => h(Width, { tok: '--layout-modal-size-s', scale: 8 }),
          `${px('--layout-modal-size-s')} / ${px('--layout-modal-size-m')} / ${px('--layout-modal-size-l')} by task · drawn at 1 : 8`), { use: 'Modals by task: s a confirmation, m a form with several fields, l wide content such as a table.' }),
      ])), h('p', { key: 'n', className: 'd-soft' }, 'Cards sit on columns; panels and overlays keep a fixed width by job. A pushed panel shrinks the content area, so the columns step down like a smaller screen; a panel over the page never changes the grid.')] },
    { id: 'sizes', label: 'Sizes', unit: 'size', noun: 'tokens', themes: false, list: pick(isSize),
      row: listRow(t => h(Height, { tok: t.name })),
      common: () => [h('div', { key: 't' }, one([
        row('Extra small', '--size-control-xs', () => h(Height, { tok: '--size-control-xs' }, h(IFS.Badge, { size: 's' }, 'Capital'))),
        row('Small', '--size-control-s', () => h(Height, { tok: '--size-control-s' }, h(IFS.Button, { type: 'secondary', size: 's' }, 'Save'))),
        row('Medium', '--size-control-m', () => h(Height, { tok: '--size-control-m' }, h(IFS.Button, { type: 'secondary', size: 'm' }, 'Save'))),
        row('Large', '--size-control-l', () => h(Height, { tok: '--size-control-l' }, h(IFS.Button, { type: 'secondary', size: 'l' }, 'Save'))),
        row('Extra large', '--size-control-xl', () => h(Height, { tok: '--size-control-xl' })),
        row('Table row', '--size-table-row', () => h(Height, { tok: '--size-table-row' })),
        row('Smallest target', '--size-target-min', () => h(Height, { tok: '--size-target-min' }), '24 in every density'),
      ])), h('p', { key: 'n', className: 'd-soft' }, 'Every component height is a step on this ladder or a row token, so controls change together with density. Only app chrome, avatars, chart and map geometry keep one size in every density.')] },
    { id: 'other', label: 'Everything else', unit: 'other', noun: 'tokens', themes: false, list: pick(isOther),
      row: listRow(widthSample) },
  ];
  mount($('#jobs'), h(JobTabs, { id: 'space-tabs', jobs: JOBS, label: 'Space and layout tokens by job' }));

  /* ---------- The app frame, drawn to scale (Page layout tab) ---------- */
  function Frame() {
    const t = n => px(n);
    const BPS = [
      { id: 'xs', w: 375, hgt: 740, margin: '--space-400' }, { id: 'sm', w: 768, hgt: 1000, margin: '--space-600' },
      { id: 'md', w: 1280, hgt: 720, margin: '--space-600' }, { id: 'lg', w: 1440, hgt: 810, margin: '--space-600' }, { id: 'xl', w: 1920, hgt: 1080, margin: '--space-700' }];
    const colsFor = cw => cw < t('--layout-bp-sm') ? 4 : cw < t('--layout-bp-md') ? 8 : 12;
    const gapFor = cw => t(cw >= t('--layout-bp-xl') ? '--space-700' : cw >= t('--layout-bp-lg') ? '--space-500' : '--space-400');
    const [bp, setBp] = React.useState('lg');
    const [grid, setGrid] = React.useState('on');
    const [panel, setPanel] = React.useState('closed');
    const [w, setW] = React.useState(800);
    const ref = React.useRef(null);
    React.useEffect(() => { const ro = new ResizeObserver(e => setW(e[0].contentRect.width)); ro.observe(ref.current); return () => ro.disconnect(); }, []);
    const B = BPS.find(b => b.id === bp);
    const Wd = B.w, barH = t('--layout-global-header-height'), wide = Wd >= t('--layout-bp-md'), pW0 = t('--layout-region-panel'), push = panel === 'open' && wide;
    let navW = wide ? t('--layout-region-sidenav') : t('--layout-region-rail');
    if (push && Wd - navW - pW0 < t('--layout-content-min')) navW = t('--layout-region-rail');
    const cw = Wd - navW - (push ? pW0 : 0), margin = t(B.margin), gap = gapFor(cw), cols = colsFor(cw);
    const inner = Math.min(cw - 2 * margin, t('--layout-max-content-width')), col = (inner - (cols - 1) * gap) / cols, x0 = navW + (cw - inner) / 2;
    const pW = Math.min(pW0, Wd - 2 * margin), isRail = navW === t('--layout-region-rail');
    const kk = Math.min(w / Wd, 30 * 16 / B.hgt);
    const box = (x, y, bw, bh) => ({ insetInlineStart: x * kk + 'px', insetBlockStart: y * kk + 'px', inlineSize: bw * kk + 'px', blockSize: bh * kk + 'px' });
    const lab = (b, s, bw) => (bw * kk > 72) ? h(React.Fragment, null, h('b', null, b), s && h('span', null, s)) : null;
    const span = n => n * col + (n - 1) * gap;
    const els = [];
    if (grid === 'on') for (let i = 0; i < cols; i++) els.push(h('div', { key: 'g' + i, className: 'ly-col', style: box(x0 + i * (col + gap), barH, col, B.hgt - barH) }));
    els.push(h('div', { key: 'bar', className: 'ly-reg', style: box(0, 0, Wd, barH) }, barH * kk > 16 ? lab('Nav bar', `${barH}`, Wd) : null));
    els.push(h('div', { key: 'nav', className: 'ly-reg', style: box(0, barH, navW, B.hgt - barH) }, lab(isRail ? 'Rail' : 'Side nav', `${navW}`, navW)));
    let y = barH + margin;
    els.push(h('div', { key: 'ph', className: 'ly-reg ly-reg--clear', style: box(x0, y, inner, 48) }, lab('Page header', '', inner)));
    y += 48 + gap;
    const q = cols === 12 ? 3 : 4, per = cols / q;
    for (let i = 0; i < 4; i++) { const r = Math.floor(i / per), c = i % per;
      els.push(h('div', { key: 'c' + i, className: 'ly-reg ly-reg--card', style: box(x0 + c * (span(q) + gap), y + r * (88 + gap), span(q), 88) }, lab('Card', `span ${q}`, span(q)))); }
    y += Math.ceil(4 / per) * (88 + gap);
    if (cols === 12) {
      els.push(h('div', { key: 'w1', className: 'ly-reg ly-reg--card', style: box(x0, y, span(8), 260) }, lab('Chart card', 'span 8', span(8))));
      els.push(h('div', { key: 'w2', className: 'ly-reg ly-reg--card', style: box(x0 + span(8) + gap, y, span(4), 260) }, lab('List card', 'span 4', span(4))));
    } else els.push(h('div', { key: 'w1', className: 'ly-reg ly-reg--card', style: box(x0, y, inner, 260) }, lab('Chart card', `span ${cols}`, inner)));
    if (panel === 'open') els.push(h('div', { key: 'p', className: 'ly-reg' + (push ? '' : ' ly-reg--float'), style: box(Wd - pW, barH, pW, B.hgt - barH) },
      lab('Side panel', `${pW}, ${push ? 'pushes the page' : 'over the page'}`, pW)));
    return h('div', { className: 'ly-stack' },
      h('div', { className: 'ly-bar' },
        h('span', { className: 'ly-bar__label' }, 'Screen'), h(IFS.SegmentedControl, { 'aria-label': 'Screen width', value: bp, onChange: setBp, options: BPS.map(b => ({ value: b.id, label: String(b.w) })) }),
        h('span', { className: 'ly-bar__label' }, 'Columns'), h(IFS.SegmentedControl, { 'aria-label': 'Show columns', value: grid, onChange: setGrid, options: [{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }] }),
        h('span', { className: 'ly-bar__label' }, 'Panel'), h(IFS.SegmentedControl, { 'aria-label': 'Side panel', value: panel, onChange: setPanel, options: [{ value: 'closed', label: 'Closed' }, { value: 'open', label: 'Open' }] })),
      h('div', { ref, className: 'ly-frame-host' },
        h('div', { className: 'ly-frame', role: 'img', 'aria-label': `App frame at ${Wd} wide: ${cols} columns, page margin ${margin}, gap ${gap}`, style: { inlineSize: Wd * kk + 'px', blockSize: B.hgt * kk + 'px' } }, els)),
      h('p', { className: 'd-small d-softer ly-flat' },
        `${Wd} wide · content area ${Math.round(cw)} · ${cols} columns · page margin ${margin} · gap ${gap}` + (panel === 'open' && isRail && wide ? ' · the side nav folds so the page keeps at least 800' : '')));
  }

  /* Scrollbar: the kit ScrollArea */
  mount($('#scroll-sample'), h('div', { className: 'ly-scroll' }, h(IFS.ScrollArea, { height: 160, label: 'Investments, scrolling example' },
    h(IFS.Stack, { gap: '0' }, ['Substation 12 rebuild', 'Southern Feeder replacement', 'Pole inspection program', 'North yard storm hardening', 'Transformer refurbishment', 'Meter upgrade', 'Line clearance', 'Control room renewal']
      .map(n => h('div', { key: n, className: 'ly-scroll__row' }, n))))));

  /* ---------- 5 · Scales ---------- */
  const stepNum = n => { const m = /(\d+)(?:-(\d+))?$/.exec(n); return +m[1] + (m[2] ? +('0.' + m[2]) : 0); };
  const steps = re => T.tokens.filter(t => re.test(t.name) && t.status === 'stable').sort((a, b) => stepNum(a.name) - stepNum(b.name));
  $('#space-scale').innerHTML = steps(/^--space-\d+$/).map(t => `<div class="d-space__step"><span class="d-space__bar" style="block-size:var(${t.name})"></span><code>${t.name.replace('--space-', '')}</code><span>${px(t.name)}</span></div>`).join('');
  $('#size-ruler-bars').innerHTML = steps(/^--size-\d+$/).filter(t => px(t.name) <= 80).map(t => `<div class="d-space__step"><span class="d-space__bar" style="block-size:var(${t.name})"></span><code>${t.name.replace('--size-', '')}</code></div>`).join('');
  const t = n => px(n);
  const BPR = [
    ['xs', '–', `< ${t('--layout-bp-sm')}`, 4, '--space-400', '--space-400', 'Rail; panels go over the page'],
    ['sm', '--layout-bp-sm', `${t('--layout-bp-sm')}–${t('--layout-bp-md') - 1}`, 8, '--space-600', '--space-400', 'Rail; panels go over the page'],
    ['md', '--layout-bp-md', `${t('--layout-bp-md')}–${t('--layout-bp-lg') - 1}`, 12, '--space-600', '--space-400', 'Open; panels push the page'],
    ['lg', '--layout-bp-lg', `${t('--layout-bp-lg')}–${t('--layout-bp-xl') - 1}`, 12, '--space-600', '--space-500', 'Open; panels push the page'],
    ['xl', '--layout-bp-xl', `${t('--layout-bp-xl')}+`, 12, '--space-700', '--space-700', 'Open; panels push the page'],
  ];
  const here = window.innerWidth;
  mount($('#bps'), h(IFS.Table, {
    columns: [
      { key: 'name', title: 'Width', primary: true, width: 150 }, { key: 'tok', title: 'Token', type: 'custom', width: 160, render: r => r.tok === '–' ? '–' : h(Code, null, r.tok) },
      { key: 'range', title: 'Range', width: 120 }, { key: 'cols', title: 'Columns', type: 'number', width: 90 },
      { key: 'margin', title: 'Margin', type: 'number', width: 80 }, { key: 'gap', title: 'Gap', type: 'number', width: 70 }, { key: 'nav', title: 'Side nav', width: '1fr' },
    ],
    rows: BPR.map(([name, tok, range, cols, m, g, nav], i) => {
      const lo = i ? t(tok) : 0, hi = BPR[i + 1] ? t(BPR[i + 1][1]) : Infinity;
      return { id: name, name: name + (here >= lo && here < hi ? ' (this window)' : ''), tok, range, cols: String(cols), margin: String(t(m)), gap: String(t(g)), nav };
    }),
  }));

  toc();
})();
