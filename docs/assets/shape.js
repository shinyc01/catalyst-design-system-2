/* Shape and depth foundation page (Dec 10, the approved Colour v7 format): Which shape to use (Steps) → Do and don’t →
   Shape and depth by job (a worked example with pins in Dark and Light, then JobTabs: corners, lines, elevation, glass and blur,
   layers, everything else; common levels first, then "Show all N tokens") → Scales last (radius, line width, shadow, blur).
   Corners, lines and layers don't change by theme: one site-themed sample column. Elevation, glass and shadows do: Dark · Light columns. */
(function () {
  const { h, $, mount, esc, inert, ROOT, THEMES, slug, px, T, byName, darkAlias, lightAlias, lightReady, short, fillCell, ThemeTable, Steps, DD, Halves, Code, JobTabs, goTab, toc } = window.FK;
  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Token values are generated from dist/tokens.json.`;
  const num = v => { const m = /^(-?[\d.]+)(rem|px)?$/.exec(String(v || '').trim()); return m ? +(+m[1] * (m[2] === 'rem' ? 16 : 1)).toFixed(2) : null; };
  const val = n => { const t = byName.get(n); const v = t ? t.values.comfortable : ''; return num(v) !== null ? String(num(v)) : v; };

  /* ---------- Samples: drawn with the token itself ---------- */
  const Tile = ({ r, children, cls }) => h('span', { className: 'sh-tile' + (cls ? ' ' + cls : ''), style: r }, children);
  const radius = tok => h(Tile, { r: { borderRadius: `var(${tok})` } });
  const lineCell = tok => () => ({ background: `linear-gradient(var(--color-border-strong), var(--color-border-strong)) center / 100% var(${tok}) no-repeat` });
  const shadow = tok => h(Tile, { cls: 'sh-tile--float', r: { boxShadow: `var(${tok})` } });
  const filterTile = tok => h(Tile, { cls: 'sh-tile--float', r: { filter: `var(${tok})` } });
  const Glass = ({ fill, blur }) => h('span', { className: 'sh-glass' }, h('span', { className: 'sh-glass__behind' }, '$4.8M FY27'),
    h('span', { className: 'sh-glass__pane', style: { background: `var(${fill})`, backdropFilter: blur ? `blur(var(${blur}))` : 'none', WebkitBackdropFilter: blur ? `blur(var(${blur}))` : 'none' } }));
  const menuItems = [{ label: 'Edit', icon: 'system-edit-rename' }, { label: 'Duplicate', icon: 'copy' }, { divider: true }, { label: 'Delete', danger: true }];

  /* ---------- 1 · Which shape to use ---------- */
  mount($('#order'), h(Steps, { rows: [
    { what: 'Use a ready-made component. Its corners, lines and depth are already set.', look: 'Components', href: ROOT + 'components/index.html',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.Button, { type: 'secondary', size: 's' }, 'Compare'), h(IFS.Chip, { defaultSelected: true }, 'Capital')) },
    { what: 'No component? Pick the role for what the thing is.', look: 'Shape and depth by job', href: '#shape-by-job',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(Tile, { cls: 'sh-tile--s', r: { borderRadius: 'var(--radius-card)' } }), h(Code, null, '--radius-card')) },
    { what: 'No role fits? Use a step on the scale, and tell the design system team.', look: 'Scales', href: '#scales',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(Tile, { cls: 'sh-tile--s', r: { borderRadius: 'var(--radius-200)' } }), h(Code, null, '--radius-200')) },
  ] }));

  /* ---------- 2 · Do and don't ---------- */
  const btns = cls => h('div', { ref: inert }, h(IFS.Inline, { gap: '200', align: 'center', wrap: true },
    h(IFS.Button, { type: 'secondary', size: 's', className: cls ? cls[0] : undefined }, 'Compare'),
    h(IFS.Button, { type: 'secondary', size: 'm', className: cls ? cls[1] : undefined }, 'Compare'),
    h(IFS.Button, { type: 'secondary', size: 'l', className: cls ? cls[2] : undefined }, 'Compare')));
  const nested = bad => h('div', { className: 'sh-nest', 'aria-hidden': 'true' }, ['Edit', 'Duplicate', 'Move to portfolio'].map((t, i) =>
    h('div', { key: t, className: 'sh-nest__item' + (i === 0 ? ' is-on' : '') + (bad ? ' sh-nest__item--bad' : '') }, t)));
  const card = extra => h(IFS.ContentCard, Object.assign({ size: 's', title: 'Alternative B', description: 'Lowest risk at the same cost' }, extra));
  const fill = node => h('div', { className: 'sh-fill', ref: inert }, node);
  mount($('#pairs-a'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Use the control radius, 4, on every control size.', why: 'The corner comes from what the thing is, not its size.' }, btns()),
    h(DD, { kind: 'dont', cap: 'Don’t round controls more as they get bigger.', why: 'Mixed corners look accidental, and the sizes stop looking like one family.' }, btns([null, 'sh-r6', 'sh-r8']))));
  mount($('#pairs-b'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Inner corners are the outer radius minus the padding.', why: 'A menu (8) with 4 of padding holds items at 4, so the corners run parallel.' }, nested(false)),
    h(DD, { kind: 'dont', cap: 'Don’t give inner items the radius of their container.', why: 'The gap between the corners grows, so the shapes look loose.' }, nested(true))));
  mount($('#pairs-c'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Keep shadows for things that float.', why: 'A card sits higher by its lighter fill and its edge; only menus, popovers and modals cast a shadow.' },
      h(Halves, { render: () => h('div', { className: 'sh-fill' }, card()) })),
    h(DD, { kind: 'dont', cap: 'Don’t add a shadow to a card.', why: 'It looks like it floats, so people expect it to close or move.' },
      h(Halves, { render: () => h('div', { className: 'sh-fill' }, card({ style: { boxShadow: 'var(--elevation-floating-shadow)' } })) }))));
  const pre = (...kids) => h('pre', { className: 'd-code' }, ...kids);
  mount($('#pairs-d'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Use the layer token for the band.', why: 'Every layer sits on one scale, so nothing lands above the wrong thing.' },
      pre(h('b', null, '.column-filter'), ' {\n  z-index: ', h('b', null, 'var(--z-index-popover)'), ';\n}')),
    h(DD, { kind: 'dont', cap: 'Don’t write a raw z-index number.', why: 'It lands above or below the wrong layers, such as the dialog dim.' },
      pre(h('b', null, '.column-filter'), ' {\n  z-index: ', h('b', null, '9999'), ';\n}'))));
  mount($('#pairs-e'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Show a selected card with the 2 outline.', why: 'The outline passes 3:1, so the selected card is easy to find (WCAG 1.4.11).' }, fill(card({ selected: true }))),
    h(DD, { kind: 'dont', cap: 'Don’t show selection with a fill alone.', why: 'A slightly lighter fill is easy to miss, especially for people with low vision.' },
      fill(card({ style: { background: 'var(--color-state-selected)' } })))));

  /* ---------- 3 · Example: the parts and their roles, in Dark and Light ---------- */
  const PARTS = [
    { n: 1, part: 'The page: level 0', rows: [['depth', 'Page']] },
    { n: 2, part: 'A button: the control corner', rows: [['corners', 'Control']] },
    { n: 3, part: 'A chip: the pill', rows: [['corners', 'Pill']] },
    { n: 4, part: 'A card: the card corner, level 1, no shadow', rows: [['corners', 'Card'], ['depth', 'Raised']] },
    { n: 5, part: 'A selected card: the 2 line', rows: [['lines', 'Selected']] },
    { n: 6, part: 'A menu: the floating corner, level 2 glass, edge and shadow', rows: [['corners', 'Floating'], ['depth', 'Floating']] },
  ];
  const Screen = () => h(IFS.Stack, { gap: 'stack' },
    h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.Button, { type: 'secondary', size: 'm' }, 'Compare'), h(IFS.Chip, { defaultSelected: true }, 'Capital')),
    h(IFS.ContentCard, { size: 's', title: 'Alternative A', description: 'Lowest cost', meta: '$4.8M' }),
    h(IFS.ContentCard, { size: 's', selected: true, title: 'Alternative B', description: 'Lowest risk at the same cost', meta: '$5.1M' }),
    h('div', { className: 'sh-menu' }, h(IFS.Menu, { inline: true, label: 'Actions', items: menuItems })));
  const anat = $('#anat');
  const pics = THEMES.map(([th, name]) => {
    const col = document.createElement('div'); col.className = 'd-showcase__col';
    col.innerHTML = `<span class="d-showcase__label">${name}</span>`;
    const pic = document.createElement('div'); pic.className = 'cp-stage cp-anat__kit'; pic.setAttribute('data-theme', th); pic.setAttribute('data-sample', ''); pic.inert = true;
    const host = document.createElement('div'); pic.appendChild(host); col.appendChild(pic); anat.appendChild(col);
    mount(host, h(Screen));
    return pic;
  });
  const corner = el => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.bottom }; };
  const after = el => { const r = el.getBoundingClientRect(); return { x: r.right + 14, y: r.top + r.height / 2 }; };
  const place = () => pics.forEach(pic => {
    pic.querySelectorAll(':scope > .cp-anat__pin').forEach(p => p.remove());
    const box = pic.getBoundingClientRect(), q = s => pic.querySelector(s);
    const cards = pic.querySelectorAll('.ifs-content-card');
    const at = [
      [1, { x: box.right - 20, y: box.top + 20 }],
      [2, q('.ifs-button') && corner(q('.ifs-button'))],
      [3, q('.ifs-chip') && after(q('.ifs-chip'))],
      [4, cards[0] && corner(cards[0])],
      [5, cards[1] && corner(cards[1])],
      [6, q('.sh-menu > *') && corner(q('.sh-menu > *'))],
    ];
    at.forEach(([n, p]) => { if (!p) return;
      const pin = document.createElement('span'); pin.className = 'cp-anat__pin'; pin.innerHTML = `<b aria-hidden="true">${n}</b>`;
      pin.style.insetInlineStart = (p.x - box.left) + 'px'; pin.style.insetBlockStart = (p.y - box.top) + 'px'; pin.style.transform = 'translate(-50%, -50%)';
      pic.appendChild(pin); });
  });
  setTimeout(place, 300);
  new ResizeObserver(() => place()).observe(anat);
  window.addEventListener('docs-density', () => setTimeout(place, 120));

  /* ---------- 4 · Roles by job ---------- */
  const row = (name, tok, use, extra) => Object.assign({ key: tok, id: slug(name), name, tok, use }, extra);
  const CORNERS = [
    row('Mark', '--radius-mark', 'Small marks: chart bars, dots in a list, bars on this page.', { note: val('--radius-mark'), sample: () => radius('--radius-mark') }),
    row('Control', '--radius-control', 'Every control at every size, menu items, the tooltip, multi-line fields.', { note: val('--radius-control'), sample: () => h(React.Fragment, null, radius('--radius-control'), h(IFS.Button, { type: 'secondary', size: 's' }, 'Save')) }),
    row('Card', '--radius-card', 'Every card and the table card.', { note: val('--radius-card'), sample: () => radius('--radius-card') }),
    row('Floating', '--radius-floating', 'Popover, menu and select lists, toast, modal, drawer, floating bar, form card, comment thread.', { note: val('--radius-floating'), sample: () => radius('--radius-floating') }),
    row('Floating large', '--radius-floating-l', 'Cooper chat and the agent window.', { note: val('--radius-floating-l'), sample: () => radius('--radius-floating-l') }),
    row('Pill', '--radius-pill', 'Chips, badges, avatars, the switch, counters. Circles (dots, knobs, pins) use 50%.', { note: 'Fully round', sample: () => h(React.Fragment, null, radius('--radius-pill'), h(IFS.Chip, { defaultSelected: true }, 'Capital')) }),
  ];
  const LINES = [
    row('Default', '--border-width-default', 'Every line, divider and outline.', { note: val('--border-width-default'), cell: lineCell('--border-width-default') }),
    row('Selected', '--border-width-selected', 'Selected cards and table rows, pins, slider drag.', { note: val('--border-width-selected'), cell: lineCell('--border-width-selected') }),
    row('Emphasis', '--border-width-emphasis', 'The drag outline, the Cooper ring and the selected ring on canvas node cards and the lifted widget.', { note: val('--border-width-emphasis'), cell: lineCell('--border-width-emphasis') }),
    row('Ring gap', '--border-width-300', 'The gap inside the selected ring and the Cooper ring, on --color-ring-gap.', { note: val('--border-width-300'), cell: lineCell('--border-width-300') }),
    row('Focus ring', '--focus-ring', 'Keyboard focus on every control: a 2 gap and a 2 ring, the same in every size and density (WCAG 2.4.13).', { note: 'Its own token', sample: () => h(IFS.Button, { type: 'secondary', size: 's', state: 'focus' }, 'Compare') }),
  ];
  const DEPTH = [
    row('Page', '--color-surface-page', 'Level 0: the page, behind everything.', { note: 'Level 0 · no shadow', cell: fillCell('--color-surface-page') }),
    row('Raised', '--elevation-raised', 'Level 1: cards and docked panels. A lighter fill and an edge, no shadow.', { note: 'Level 1 · none', sample: () => h('div', { className: 'sh-cellfill' }, h(IFS.ContentCard, { size: 's', title: 'Alternative A' })) }),
    row('Floating', '--elevation-floating', 'Level 2: popovers, menus, lists, the date picker, toasts, floating bars and drawers, form cards, map panels. Carries the solid edge and the shadow together.', { note: 'Level 2 · edge + shadow',
      sample: () => h('span', { className: 'sh-level sh-level--2' }, 'Edit') }),
    row('Modal', '--elevation-modal', 'Level 3: the modal over the dim, and dragged items. Lighter than what it covers.', { note: 'Level 3 · edge + shadow', sample: () => h('span', { className: 'sh-level sh-level--3' }, 'Delete?') }),
  ];
  const GLASS = [
    row('Floating glass', '--color-surface-elevation-1 · --blur-glass', 'Every level 2 surface: menus, popovers, lists, toasts, floating bars, form cards.', { sample: () => h(Glass, { fill: '--color-surface-elevation-1', blur: '--blur-glass' }) }),
    row('Solid twin', '--color-surface-elevation-1-solid', 'Over light content (a photo, a document preview), and with reduced transparency.', { sample: () => h(Glass, { fill: '--color-surface-elevation-1-solid' }) }),
    row('Modal glass', '--color-surface-secondary · --blur-glass', 'The modal and a lifted chart card.', { sample: () => h(Glass, { fill: '--color-surface-secondary', blur: '--blur-glass' }) }),
    row('Map glass', '--color-surface-map-glass · --blur-glass', 'Panels on a map that matches the theme. A map that doesn’t, or says nothing, gets --color-surface-overlay.', { sample: () => h(Glass, { fill: '--color-surface-map-glass', blur: '--blur-glass' }) }),
    row('Glass controls', '--blur-glass-soft', 'Glass buttons, the pager, canvas tools, file tiles, pins.', { note: val('--blur-glass-soft') + ' blur', sample: () => h(Glass, { fill: '--color-surface-map-glass', blur: '--blur-glass-soft' }) }),
  ];

  [['corner', CORNERS], ['line', LINES], ['level', DEPTH], ['glass', GLASS]].forEach(([p, rs]) => rs.forEach(r => { r.id = slug(p + ' ' + r.name); }));
  const sh = T.tokens.filter(t => t.section === 'shape');
  const metaOf = t => (num(t.values.comfortable) !== null ? String(num(t.values.comfortable)) : t.values.comfortable) + (t.alias ? ` → ${t.alias.replace(/^--/, '')}` : '') + (t.status === 'deprecated' ? ' · deprecated, removed at 3.0' : t.status === 'reserved' ? ' · reserved' : '');
  const USE = {};
  [CORNERS, LINES, DEPTH, GLASS].forEach(rs => rs.forEach(r => r.tok.split(' · ').forEach(n => { if (!USE[n]) USE[n] = r.use; })));
  Object.assign(USE, {
    '--radius-150': 'No role. Removed at 3.0.', '--border-width-150': 'No role. Removed at 3.0.',
    '--elevation-floating-shadow': 'The level 2 shadow alone.', '--elevation-modal-shadow': 'The level 3 shadow alone.', '--elevation-floating-filter': 'Level 2 as a filter, for shapes with an arrow (tooltip).',
    '--elevation-1': 'Shadow step.', '--elevation-2': 'Shadow step behind level 2.', '--elevation-3': 'Shadow step behind level 3.',
    '--drop-shadow-elevation-1': 'Unused. Use the elevation roles.', '--drop-shadow-floating': 'Unused. Use the elevation roles.',
    '--blur-glass': 'Floating glass.', '--blur-glass-strong': 'The Cooper button on hover.', '--blur-glass-soft': 'Glass controls and the strong dim.', '--blur-glass-softer': 'The risk status pill and the circular menu hub.',
    '--color-shadow-elevation-1': 'Shadow colour of the first shadow step.', '--color-shadow-elevation-2': 'Shadow colour of level 2.', '--color-shadow-elevation-3': 'Shadow colour of level 3.', '--color-shadow-floating': 'Shadow colour of floating surfaces.',
    '--color-surface-elevation-2': 'The grey tooltip and the progress-ring track.', '--color-surface-elevation-2-solid': 'The solid twin of the grey surface.', '--color-surface-overlay': 'Glass on a map that doesn’t match the theme.',
    '--color-surface-secondary-solid': 'The modal and a lifted card with reduced transparency.', '--color-border-floating': 'The solid 1 edge of every level 2 surface.',
  });
  const HOLDS = {
    base: 'The page.', sticky: 'Sticky headers and bars.', panels: 'Panels.', floating: 'Cooper chat and button, the floating drawer, the floating bar, other people’s cursors.',
    popover: 'Popovers, menus, select lists, date pickers, the notification tray.', 'selection-overlay': 'Selection overlays.', 'modal-overlay': 'The dim behind a modal.', modal: 'Modals, Cooper search.',
    toast: 'Toast notifications.', tooltip: 'Tooltips.', max: 'Cooper’s cursor, the drag ghost and every dragged item (a lifted chart card), global loading.',
  };
  Object.entries(HOLDS).forEach(([b, t]) => { USE['--z-index-' + b] = t; });
  const listRow = sample => t => ({ key: t.name, name: t.name, meta: metaOf(t), use: USE[t.name] || '', sample: sample ? () => sample(t) : undefined, cell: undefined });
  const colourMeta = n => `Dark ${short(darkAlias(n))} · Light ${short(lightAlias(n))}`;
  const glassList = sh.filter(t => /^--blur-glass/.test(t.name)).concat(T.tokens.filter(t => /^--color-surface-(elevation-[12](-solid)?|overlay|map-glass|secondary(-solid)?)$/.test(t.name) && t.status === 'stable'));
  const depthList = sh.filter(t => /^--(elevation|drop-shadow)-/.test(t.name)).concat(T.tokens.filter(t => /^--color-(shadow-(elevation-\d|floating)|border-floating)$/.test(t.name)));
  const shadowOf = n => /filter/.test(n) ? filterTile(n) : shadow(n);
  const one = rows => h(ThemeTable, { rows, themes: false, sampleTitle: 'Sample' });
  const two = rows => h(ThemeTable, { rows });
  const JOBS = [
    { id: 'corners', label: 'Corners', unit: 'corner', noun: 'tokens', themes: false, list: sh.filter(t => /^--radius-/.test(t.name)),
      row: listRow(t => radius(t.name)), common: () => [h('div', { key: 't' }, one(CORNERS)),
        h('p', { key: 'n', className: 'd-soft' }, 'Nested corners run parallel: the inner radius is the outer radius minus the padding, never below the control radius.')] },
    { id: 'lines', label: 'Lines', unit: 'line width', noun: 'tokens', themes: false, list: sh.filter(t => /^--border-width-/.test(t.name)),
      row: t => Object.assign(listRow()(t), { cell: lineCell(t.name) }), common: () => [h('div', { key: 't' }, one(LINES)),
        h('p', { key: 'n', className: 'd-soft' }, 'Odd widths snap to 1, because half pixels look soft on standard screens. Line colours are on the ', h('a', { href: 'colour.html' }, 'Colour'), ' page.')] },
    { id: 'depth', label: 'Elevation', unit: 'elevation', noun: 'tokens', list: depthList,
      row: t => /^--color-/.test(t.name) ? { key: t.name, name: t.name, meta: colourMeta(t.name), use: USE[t.name] || '', sample: () => h(Tile, { cls: 'sh-tile--float', r: { boxShadow: `0 var(--space-200) var(--space-300) var(${t.name})` } }) }
        : listRow(tt => shadowOf(tt.name))(t),
      common: () => [h('div', { key: 't' }, two(DEPTH)),
        h('p', { key: 'n', className: 'd-soft' }, 'In Dark, the modal is lighter than what it covers; level 2 is darker glass, told apart by its solid edge and its shadow. Each level’s token carries the edge and the shadow together, so never write them out in a component.')] },
    { id: 'glass', label: 'Glass and blur', unit: 'glass and blur', noun: 'tokens', list: glassList,
      row: t => /^--color-/.test(t.name) ? { key: t.name, name: t.name, meta: colourMeta(t.name), use: USE[t.name] || '', sample: () => h(Glass, { fill: t.name, blur: /solid/.test(t.name) ? null : '--blur-glass' }) }
        : { key: t.name, name: t.name, meta: metaOf(t), use: USE[t.name] || '', sample: () => h(Glass, { fill: '--color-surface-map-glass', blur: t.name }) },
      common: () => [h('div', { key: 't' }, two(GLASS)),
        h('p', { key: 'n', className: 'd-soft' }, 'Lite glass drops every glass blur to 10 for low-end machines and remote desktops; the organisation sets the default and each person may change it. With reduced transparency, glass turns into its solid twin with no blur.')] },
    { id: 'layers', label: 'Layers', unit: 'layer', noun: 'tokens', themes: false, list: sh.filter(t => /^--z-index-/.test(t.name)),
      row: t => ({ key: t.name, name: t.name, meta: metaOf(t), use: USE[t.name] || '', sample: () => h('span', { className: 'sh-z', style: { inlineSize: Math.max(2, (num(t.values.comfortable) || 0) / 999 * 100) + '%' } }) }) },
    { id: 'other', label: 'Everything else', unit: 'other', noun: 'tokens', list: sh.filter(t => /^--shadow-/.test(t.name)),
      row: listRow(t => /inset/.test(t.values.comfortable) ? h(Tile, { cls: 'sh-tile--float sh-tile--wide', r: { boxShadow: `var(${t.name})` } }) : shadowOf(t.name)) },
  ];
  USE['--focus-ring'] = LINES[4].use;

  lightReady.then(() => {
    mount($('#jobs'), h(JobTabs, { id: 'shape-tabs', jobs: JOBS, label: 'Shape and depth roles by job' }));
    $('#anat-list').innerHTML = PARTS.map(p => `<li><span>${esc(p.part)}: ${p.rows.map(([tab, n]) => { const r = [CORNERS, LINES, DEPTH].flat().find(x => x.name === n && (tab !== 'depth' || DEPTH.includes(x)) && (tab !== 'corners' || CORNERS.includes(x)) && (tab !== 'lines' || LINES.includes(x)));
      return `<a href="#${r.id}" data-tab="${tab}">${esc(n)}</a> <code>${r.tok}</code>`; }).join(' · ')}</span></li>`).join('');
    $('#anat-list').addEventListener('click', e => { const a = e.target.closest('a[data-tab]'); if (!a) return; e.preventDefault(); goTab('shape-tabs', a.dataset.tab, a.getAttribute('href').slice(1)); });
    toc();
  });

  /* ---------- 5 · Scales ---------- */
  const stepNum = n => { const m = /(\d+)$/.exec(n); return m ? +m[1] : Infinity; };
  const steps = re => sh.filter(t => re.test(t.name)).sort((a, b) => stepNum(a.name) - stepNum(b.name));
  const stepHtml = (t, pic) => `<div class="sh-step">${pic}<code>${t.name}</code><span>${esc(t.name === '--radius-full' ? 'Fully round' : /^--elevation/.test(t.name) ? 'Shadow step ' + stepNum(t.name) : val(t.name))}${t.status === 'deprecated' ? ' · deprecated' : ''}</span></div>`;
  $('#radius-steps').innerHTML = steps(/^--radius-(\d+|full)$/).map(t => stepHtml(t, `<span class="sh-tile" style="border-radius:var(${t.name})"></span>`)).join('');
  $('#line-steps').innerHTML = steps(/^--border-width-\d+$/).map(t => stepHtml(t, `<span class="sh-tile sh-tile--line" style="box-shadow:inset 0 0 0 var(${t.name}) var(--color-border-strong)"></span>`)).join('');
  $('#shadow-steps').innerHTML = steps(/^--elevation-\d$/).map(t => stepHtml(t, `<span class="sh-tile sh-tile--float" style="box-shadow:var(${t.name})"></span>`)).join('');
  $('#blur-steps').innerHTML = steps(/^--blur-\d+$/).map(t => stepHtml(t, `<span class="sh-glass" aria-hidden="true"><span class="sh-glass__behind">$4.8M FY27</span><span class="sh-glass__pane" style="background:var(--color-surface-map-glass);backdrop-filter:blur(var(${t.name}));-webkit-backdrop-filter:blur(var(${t.name}))"></span></span>`)).join('');
  toc();
})();
