/* Colour foundation page (Dec 10, the approved v7 format): Which colour to use → Do and don’t → Colour roles (by job) → Palette. (Dec 10). Order: Which colour to use (component → role → palette → never hard-code, with the
   Dark · Light proof) → Picking a colour yourself (worked example card whose pins point at the job-menu rows, then the menu)
   → Gradients → Do and don't (+ accessibility) → Colour roles → Palette.
   Every Dark · Light table paints its whole Dark column with data-theme="dark" and its whole Light column with
   data-theme="light" (header cells included); samples sit straight on the cell, fills and lines fill the cell. */
(function () {
  const { h, $, mount, esc, color, contrastOnCard, contrastOn, hex, darkAlias, lightAlias, lightReady, DD, T, ROOT } = window.FK;
  const inert = el => { if (el) el.inert = true; };
  const THEMES = [['dark', 'Dark'], ['light', 'Light']];
  const slug = s => 'row-' + s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

  /* ---------- Cell styles: a fill or a line fills the whole cell, over that theme's page ---------- */
  const fillCell = tok => () => ({ background: `linear-gradient(var(${tok}), var(${tok})), var(--color-surface-page)` });
  // A line runs edge to edge through the middle of the cell, on a card fill (lines sit on cards)
  const lineCell = tok => () => ({ background: `linear-gradient(var(${tok}), var(${tok})) center / 100% var(--border-width-default) no-repeat, ` +
    'linear-gradient(var(--color-surface-raised), var(--color-surface-raised)), var(--color-surface-page)' });

  /* ---------- The Dark · Light table ---------- */
  const Name = ({ r }) => h('div', { className: 'fk-name' }, h('b', null, r.name),
    (r.tok || '').split(' · ').filter(Boolean).map(t => h('code', { key: t }, t)),
    r.note && h('span', { className: 'd-small d-softer' }, r.note), r.use && h('span', { className: 'fk-use-inline' }, r.use));
  const ThemeTable = ({ rows, useTitle = 'Use for', NameCell = Name }) => h('div', { className: 'd-table-wrap' }, h('table', { className: 'd-table' },
    h('colgroup', null, h('col', { className: 'fk-c-theme' }), h('col', { className: 'fk-c-theme' }), h('col', { className: 'fk-c-name' }), h('col', null)),
    h('thead', null, h('tr', null,
      THEMES.map(([th, label]) => h('th', { key: th, scope: 'col', 'data-theme': th, className: 'fk-cell' }, label)),
      h('th', { scope: 'col', className: 'fk-name-cell' }, 'Name'), h('th', { scope: 'col', className: 'fk-use' }, useTitle))),
    h('tbody', null, rows.map(r => h('tr', { key: r.key || r.name, id: r.id, className: r.id ? 'fk-target' : undefined },
      THEMES.map(([th]) => h('td', { key: th, 'data-theme': th, className: 'fk-cell', style: r.cell ? r.cell(th) : undefined },
        h('div', { className: 'fk-cell__in', ref: inert, 'aria-hidden': 'true' }, r.sample ? r.sample(th) : null))),
      h('td', { className: 'fk-name-cell' }, h(NameCell, { r })), h('td', { className: 'fk-use' }, r.useNode || r.use))))));

  /* ---------- 1 · Which colour to use ---------- */
  const code = t => h('code', { className: 'fk-code' }, t);
  mount($('#order'), h(IFS.Table, {
    columns: [
      { key: 'n', title: 'Step', width: 64 },
      { key: 'what', title: 'What to do', primary: true, width: '1fr' },
      { key: 'look', title: 'Where to look', type: 'custom', width: 140, render: r => h('a', { href: r.href }, r.look) },
      { key: 'ex', title: 'Example', type: 'custom', width: 280, render: r => h('div', { ref: inert }, r.ex) },
    ],
    rows: [
      { id: 1, n: '1', what: 'Use a ready-made component. Its colours are already picked.', look: 'Components', href: ROOT + 'components/index.html',
        ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.Button, { type: 'primary', size: 's' }, 'Save'), h(IFS.Badge, { size: 's' }, 'Capital')) },
      { id: 2, n: '2', what: 'No component? Pick a colour role.', look: 'Colour roles', href: '#colour-roles',
        ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h('span', { style: { color: 'var(--color-text-soft)' } }, 'Secondary text'), code('--color-text-soft')) },
      { id: 3, n: '3', what: 'No role fits? Use a palette colour, and tell the design system team.', look: 'Palette', href: '#palette',
        ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h('span', { className: 'fk-sw', style: { background: 'var(--palette-core-750)' } }), code('--palette-core-750')) },
    ],
  }));

  const raw = color('--palette-core-750');
  const ratio = (tok, th) => contrastOn(tok, th, '--color-surface-page');
  const proofSample = (css, tok) => th => { const r = ratio(tok, th), ok = r >= 4.5;
    return h(React.Fragment, null, h('span', { style: { color: css } }, 'Capital · FY27'),
      h('span', { className: ok ? 'd-pass' : 'd-fail' }, `${r.toFixed(1)}:1 ${ok ? 'readable' : 'too faint'}`)); };

  /* ---------- 2 · Picking a colour yourself: the job menu ---------- */
  const SAMPLE = 'Capital plan FY27';
  const txt = tok => () => h('span', { style: { color: `var(${tok})` } }, SAMPLE);
  const TEXT = [
    { name: 'Main text', tok: '--color-text', use: 'Titles, main text and values.', sample: txt('--color-text') },
    { name: 'Secondary text', tok: '--color-text-soft', use: 'Descriptions and supporting text.', sample: txt('--color-text-soft') },
    { name: 'Quiet text', tok: '--color-text-softer', use: 'Captions, meta and helper text.', sample: txt('--color-text-softer') },
    { name: 'Disabled text', tok: '--color-text-disabled', use: 'Text you can’t use right now. Doesn’t need to pass contrast.', sample: txt('--color-text-disabled') },
    { name: 'Text on a coloured fill', tok: '--color-text-on-solid', use: 'Initials on an avatar, the title of a solid canvas node, the label on a map or comment pin.',
      sample: () => h(IFS.Avatar, { type: 'dark-blue', initials: 'JD', size: 'm' }) },
    { name: 'Link', tok: '--color-text-link', use: 'Takes the colour of the text around it and is always underlined.',
      sample: () => h('span', null, 'See ', h('span', { style: { color: 'var(--color-text-link)', textDecoration: 'underline' } }, 'details')) },
    { name: 'Status text', tok: '--color-text-danger, -warning, …', use: 'Error, warning, success and info: see the Status tab.', sample: txt('--color-text-danger') },
  ];
  const BG = [
    { name: 'Page', tok: '--color-surface-page', use: 'The page, behind everything.', cell: fillCell('--color-surface-page') },
    { name: 'Card', tok: '--color-surface-raised', use: 'Cards and docked panels. A card always has the soft line as its edge.', cell: fillCell('--color-surface-raised') },
    { name: 'Card in a card', tok: '--color-surface-nested', use: 'A box inside a card, such as a nested card.', cell: fillCell('--color-surface-nested') },
    { name: 'Hover', tok: '--color-state-hover', use: 'Under the pointer. Components add it for you.', cell: fillCell('--color-state-hover') },
    { name: 'Selected', tok: '--color-state-selected', use: 'The selected or current item. Components add it for you.', cell: fillCell('--color-state-selected') },
    { name: 'Dim behind a dialog', tok: '--color-overlay-screen', use: 'Dims the page behind a dialog or modal drawer. The dialog adds it for you.', cell: fillCell('--color-overlay-screen') },
  ];
  const LINES = [
    { name: 'Soft line', tok: '--color-border-soft', use: 'Dividers and card edges.', cell: lineCell('--color-border-soft') },
    { name: 'Line', tok: '--color-border', use: 'Default outlines and chart gridlines.', cell: lineCell('--color-border') },
    { name: 'Strong line', tok: '--color-border-strong', use: 'Edges that must be seen: a selected card, the zero line. Passes 3:1.', cell: lineCell('--color-border-strong'), c3: true },
    { name: 'Control edge', tok: '--color-border-control', use: 'The edge of a checkbox or radio. Passes 3:1.', cell: lineCell('--color-border-control'), c3: true },
    { name: 'Field line', tok: '--color-border-input-strong', use: 'The bottom line of a text field.', cell: lineCell('--color-border-input-strong'), c3: true },
    { name: 'Pressed or disabled edge', tok: '--color-border-softer', use: 'Only for pressed and disabled states.', cell: lineCell('--color-border-softer') },
  ];
  const ic = (tok, names) => () => names.map(n => h('span', { key: n, style: { color: `var(${tok})`, display: 'inline-flex' } }, h(IFS.Icon, { name: n, size: 16 })));
  const ICONS3 = ['system-calendar-date', 'system-file', 'system-user'];
  const ICONS = [
    { name: 'Main icon', tok: '--color-icon', use: 'Icons next to main text and in buttons.', sample: ic('--color-icon', ICONS3) },
    { name: 'Secondary icon', tok: '--color-icon-soft', use: 'Icons next to secondary text.', sample: ic('--color-icon-soft', ICONS3) },
    { name: 'Quiet icon', tok: '--color-icon-softer', use: 'Decorative icons and the neutral status dot.', sample: ic('--color-icon-softer', ICONS3) },
    { name: 'Disabled icon', tok: '--color-icon-disabled', use: 'Icons you can’t use right now.', sample: ic('--color-icon-disabled', ICONS3) },
  ];
  const st = (kind, icon, word) => () => h(React.Fragment, null,
    h('span', { style: { color: `var(--color-icon-${kind})`, display: 'inline-flex' } }, h(IFS.Icon, { name: icon, size: 16 })),
    h('span', { style: { color: `var(--color-text-${kind})` } }, word));
  const STATUS = [
    { name: 'Error', tok: '--color-text-danger · --color-icon-danger', use: 'Errors, rejected and over budget.', sample: st('danger', 'status-error-filled', 'Over budget') },
    { name: 'Warning', tok: '--color-text-warning · --color-icon-warning', use: 'Needs attention soon: at risk, near a limit.', sample: st('warning', 'status-warning-triangle-filled', 'At risk') },
    { name: 'Success', tok: '--color-text-success · --color-icon-success', use: 'Done or approved.', sample: st('success', 'status-success-filled', 'Approved') },
    { name: 'Info', tok: '--color-text-info · --color-icon-info', use: 'Neutral information. Not for links.', sample: st('info', 'status-info-filled', 'Updated today') },
  ];
  const GRAD = [
    { name: 'Cooper button', tok: '--color-cooper-button-*', use: 'Buttons that start Cooper.', sample: () => h(IFS.Button, { type: 'cooper', size: 's' }, 'Ask Cooper') },
    { name: 'Cooper glow', tok: '--color-cooper-glow-*', use: 'The Cooper button that floats on the page, and Cooper chat.', sample: () => h(IFS.FtaButton, { stroke: true }) },
    { name: 'Cooper art', tok: '--color-cooper-art-*', use: 'Cooper’s picture.', sample: () => h(IFS.Avatar, { type: 'cooper', size: 'l' }) },
    { name: 'Card sheen', tok: '--color-background-sheen*', use: 'The light rim on avatars and the shine on a canvas node on hover.', sample: () => h(IFS.Avatar, { type: 'purple', initials: 'JD', size: 'l' }) },
    { name: 'File-tile glow', tok: '--color-background-accent-purple-glow', use: 'The icon tile of a file card.',
      sample: () => h('div', { style: { inlineSize: '100%', minInlineSize: 0 } }, h(IFS.FileCard, { name: 'Plan.pdf', date: 'Dec 9' })) },
  ];
  [TEXT, BG, LINES, ICONS, STATUS].forEach(rows => rows.forEach(r => { r.id = slug(r.name); }));

  /* ---------- Charts: a real kit chart on the Dark page and on the Light page ---------- */
  const CHART = [{ label: 'Renewal', value: 4.2 }, { label: 'Growth', value: 2.1 }, { label: 'Compliance', value: 0.8 }];
  const ChartPair = () => h('div', { className: 'd-table-wrap' }, h('table', { className: 'd-table' },
    h('thead', null, h('tr', null, THEMES.map(([th, label]) => h('th', { key: th, scope: 'col', 'data-theme': th, className: 'fk-cell' }, label)))),
    h('tbody', null, h('tr', null, THEMES.map(([th]) => h('td', { key: th, 'data-theme': th, className: 'fk-cell fk-chart' },
      h('div', { ref: inert }, h(IFS.DonutChart, { bare: true, legendValue: 'none', title: 'Spend by type', height: 104, legendPosition: 'below', valueLabel: 'Spend ($M)', data: CHART }))))))));

  /* ---------- The worked example: a compact screen whose pins point at the menu rows ---------- */
  const PARTS = [
    { n: 1, part: 'The page', rows: ['Page'] },
    { n: 2, part: 'A card: its fill and its edge', rows: ['Card', 'Soft line'] },
    { n: 3, part: 'The card title', rows: ['Main text'] },
    { n: 4, part: 'The description', rows: ['Secondary text'] },
    { n: 5, part: 'A selected card’s outline', rows: ['Strong line'] },
    { n: 6, part: 'A status', comp: ['Indicator', 'indicator.html'] },
  ];
  const tabOfRow = name => TEXT.some(r => r.name === name) ? 'text' : LINES.some(r => r.name === name) ? 'lines' : 'backgrounds';
  const tokOf = name => [TEXT, BG, LINES].flat().find(r => r.name === name).tok;
  const Screen = () => h(IFS.Stack, { gap: 'stack' },
    h(IFS.Inline, { gap: 'stack', justify: 'between', align: 'center' }, h('span', { className: 't-heading-h3-medium' }, 'Alternatives'), h(IFS.Indicator, { type: 'success', size: 's' }, 'Approved')),
    h(IFS.ContentCard, { size: 's', title: 'Alternative A', description: 'Lowest cost', meta: '$4.8M' }),
    h(IFS.ContentCard, { size: 's', selected: true, title: 'Alternative B', description: 'Lowest risk at the same cost', meta: '$5.1M' }));
  const anat = $('#anat');
  const pics = THEMES.map(([th, name]) => {
    const col = document.createElement('div'); col.className = 'd-showcase__col';
    col.innerHTML = `<span class="d-showcase__label">${name}</span>`;
    const pic = document.createElement('div'); pic.className = 'cp-stage cp-anat__kit'; pic.setAttribute('data-theme', th); pic.setAttribute('data-sample', ''); pic.inert = true;
    const host = document.createElement('div'); pic.appendChild(host); col.appendChild(pic); anat.appendChild(col);
    mount(host, h(Screen));
    return pic;
  });
  const textEnd = el => { const rg = document.createRange(); const tn = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.textContent.trim() ? 1 : 2 }).nextNode(); rg.selectNodeContents(tn || el); const r = rg.getBoundingClientRect(); return { x: r.right + 14, y: r.top + r.height / 2 }; };
  const corner = el => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.bottom }; };
  const before = el => { const r = el.getBoundingClientRect(); return { x: r.left - 14, y: r.top + r.height / 2 }; };
  const place = () => pics.forEach(pic => {
    pic.querySelectorAll(':scope > .cp-anat__pin').forEach(p => p.remove());
    const box = pic.getBoundingClientRect(), q = s => pic.querySelector(s);
    const cards = pic.querySelectorAll('.ifs-content-card');
    const at = [
      [1, { x: box.right - 20, y: box.top + 20 }],
      [2, cards[0] && corner(cards[0])],
      [3, q('.ifs-content-card__title') && textEnd(q('.ifs-content-card__title'))],
      [4, q('.ifs-content-card__desc') && textEnd(q('.ifs-content-card__desc'))],
      [5, cards[1] && corner(cards[1])],
      [6, q('.ifs-indicator') && before(q('.ifs-indicator'))],
    ];
    at.forEach(([n, p]) => { if (!p) return;
      const pin = document.createElement('span'); pin.className = 'cp-anat__pin'; pin.innerHTML = `<b aria-hidden="true">${n}</b>`;
      pin.style.insetInlineStart = (p.x - box.left) + 'px'; pin.style.insetBlockStart = (p.y - box.top) + 'px'; pin.style.transform = 'translate(-50%, -50%)';
      pic.appendChild(pin); });
  });
  setTimeout(place, 300);
  new ResizeObserver(() => place()).observe(anat);
  window.addEventListener('docs-density', () => setTimeout(place, 120));
  $('#anat-list').innerHTML = PARTS.map(p => {
    const to = p.rows ? p.rows.map(n => `<a href="#${slug(n)}" data-tab="${tabOfRow(n)}">${esc(n)}</a> <code>${tokOf(n)}</code>`).join(' · ')
      : `the <a href="${ROOT}components/${p.comp[1]}">${p.comp[0]}</a> component picks it`;
    return `<li><span>${esc(p.part)}: ${to}</span></li>`; }).join('');
  $('#anat-list').addEventListener('click', e => { const a = e.target.closest('a[data-tab]'); if (!a) return; e.preventDefault();
    window.dispatchEvent(new CustomEvent('fk-colour-tab', { detail: a.dataset.tab }));
    setTimeout(() => { const row = document.getElementById(a.getAttribute('href').slice(1)); if (row) { row.scrollIntoView({ block: 'center' }); history.replaceState(null, '', a.getAttribute('href')); } }, 150); });

  /* ---------- Do and don't ---------- */
  // Pair a: the picture is split into a Dark half and a Light half, each the real page of its theme
  const Halves = ({ css, tok }) => h('div', { className: 'fk-halves', ref: inert }, THEMES.map(([th, label]) => { const r = ratio(tok, th), ok = r >= 4.5;
    return h('div', { key: th, 'data-theme': th, className: 'fk-half' }, h('span', { className: 'fk-half__label' }, label),
      h('span', { style: { color: css } }, 'Capital plan FY27'), h('span', { className: ok ? 'd-pass' : 'd-fail' }, `${r.toFixed(1)}:1 ${ok ? 'readable' : 'too faint'}`)); }));
  mount($('#pairs-c'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Use a colour role: var(--color-text-soft).', why: 'It changes with the theme, so it reads in both.' }, h(Halves, { css: 'var(--color-text-soft)', tok: '--color-text-soft' })),
    h(DD, { kind: 'dont', cap: `Don’t hard-code a colour: ${hex(raw)}.`, why: 'It never changes, so in Light it can become too faint to read.' }, h(Halves, { css: `rgb(${raw.slice(0, 3).join(',')})`, tok: '--palette-core-750' }))));
  mount($('#pairs-a'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Show a status with a word as well as colour.', why: 'Some people can’t tell colours apart.' },
      h(IFS.Inline, { gap: 'stack' }, h(IFS.Indicator, { type: 'success', size: 's' }, 'Approved'), h(IFS.Indicator, { type: 'danger', size: 's' }, 'Rejected'))),
    h(DD, { kind: 'dont', cap: 'Don’t show a status by colour alone.', why: 'These two dots look the same to many people.' },
      h(IFS.Inline, { gap: 'stack' }, h(IFS.Indicator, { type: 'success', label: 'Approved' }), h(IFS.Indicator, { type: 'danger', label: 'Rejected' })))));
  mount($('#pairs-b'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Keep blue for information.', why: 'Links take the colour of the text around them and are underlined.' },
      h('span', null, 'Spend is above plan. ', h('a', { href: '#pairs-b', style: { color: 'var(--color-text-link)' } }, 'See details'))),
    h(DD, { kind: 'dont', cap: 'Don’t make links blue.', why: 'Blue would mean both “information” and “click here”.' },
      h('span', null, 'Spend is above plan. ', h('span', { style: { color: 'var(--color-text-info)' } }, 'See details')))));
  mount($('#pairs-d'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Use Cooper and brand colours sparingly.', why: 'Cooper’s colour only on Cooper and AI; brand purple only where it means brand or selection.' },
      h('div', { ref: inert }, h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.Button, { type: 'cooper', size: 's' }, 'Ask Cooper'), h(IFS.Button, { type: 'secondary', size: 's' }, 'Export')))),
    h(DD, { kind: 'dont', cap: 'Don’t use them for decoration.', why: 'Copper on an ordinary button and value makes them look like Cooper.' },
      h('div', { ref: inert }, h(IFS.Inline, { gap: 'stack', align: 'center' },
        h(IFS.Button, { type: 'secondary', size: 's', style: { color: 'var(--color-cooper-text)', boxShadow: 'inset 0 0 0 var(--border-width-default) var(--color-cooper-border)' } }, 'Export'),
        h('span', { style: { color: 'var(--color-cooper-text)' } }, '$4.8M'))))));
  mount($('#pairs-e'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Use components and colour roles.', why: 'Their colours already pass contrast (WCAG 2.2 AA) in Dark and Light.' },
      h('div', { ref: inert }, h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.Button, { type: 'primary', size: 's' }, 'Save'), code('var(--color-text-soft)')))),
    h(DD, { kind: 'dont', cap: 'Don’t pick palette colours or hard-code values on your own.', why: 'Nobody has checked their contrast, so that is up to you.' },
      h(IFS.Inline, { gap: 'stack', align: 'center' }, code('var(--palette-core-400)'), code('#8a8a8a')))));

  /* ---------- Colour roles: every role, by category, in the same Dark · Light table ---------- */
  const USE = {
"--color-surface-primary": "The base surface.",
"--color-surface-page": "The page background.",
"--color-surface-raised": "Cards and docked panels.",
"--color-surface-raised-hover": "A clickable card on hover.",
"--color-surface-raised-pressed": "A clickable card while pressed.",
"--color-surface-elevation-1": "Floating glass: menus, popovers, the snackbar and drawer.",
"--color-surface-elevation-1-solid": "Floating glass with reduced transparency.",
"--color-surface-elevation-2": "The grey tooltip and the progress-ring track.",
"--color-surface-elevation-2-solid": "The solid twin of level 2 glass.",
"--color-surface-overlay": "Glass on a map that doesn’t match the theme.",
"--color-surface-map-glass": "Glass on a map that matches the theme.",
"--color-text": "Main text, titles and values.",
"--color-text-soft": "Secondary text and stat card titles.",
"--color-text-softer": "Meta text, captions and helper text.",
"--color-text-disabled": "Text you can’t use right now.",
"--color-text-placeholder": "Hint text inside an empty field.",
"--color-text-link": "Text links: the colour of the text around them (currentColor), always underlined.",
"--color-text-info": "Information text.",
"--color-text-success": "Success text.",
"--color-text-warning": "Warning text.",
"--color-text-danger": "Danger and error text.",
"--color-text-accent-purple": "Purple accent labels.",
"--color-text-inverse": "Text on a white fill.",
"--color-text-on-solid": "Text on a solid colour fill.",
"--color-icon": "Main icons.",
"--color-icon-soft": "Secondary icons.",
"--color-icon-softer": "Tertiary icons and the neutral status dot.",
"--color-icon-disabled": "Icons you can’t use right now.",
"--color-icon-info": "Info icon and dot.",
"--color-icon-success": "Success icon and dot.",
"--color-icon-warning": "Warning icon and dot.",
"--color-icon-danger": "Danger icon and dot.",
"--color-border-soft": "Dividers and quiet edges.",
"--color-border-floating": "The solid 1px edge of every level 2 glass surface (menus, popovers, the snackbar).",
"--color-border": "Default outlines and chart gridlines.",
"--color-border-strong": "Strong edges: selected cards, the zero line, the “current” line.",
"--color-border-input-strong": "The bottom line of a field.",
"--color-border-input-strong-hover": "The field line on hover.",
"--color-border-input-disabled": "The field line when disabled.",
"--color-border-danger": "The error outline of a field.",
"--color-border-selected": "The edge of a selected chip, checkbox, radio or switch.",
"--color-state-hover": "Hover, every component.",
"--color-state-strong-hover": "Hover when the rest fill is already 10 or 15.",
"--color-state-pressed": "Pressed, always.",
"--color-state-selected": "Selected or current, with a white label.",
"--color-focus-inner": "No longer drawn since 2.0.12 (the focus ring has no gap); kept until 3.0.",
"--color-focus-outer": "The blue outer ring of focus.",
"--color-ring-gap": "The page-coloured gap (#0f0f0f) of rings that aren’t focus.",
"--color-background-transparent": "The clear end of a fade.",
"--color-cooper-text": "Cooper labels and attribution.",
"--color-cooper-icon": "Cooper icons.",
"--color-cooper-border": "Cooper edges."
};
  const stable = T.tokens.filter(t => t.status === 'stable');
  const roles = stable.filter(t => /^--color-/.test(t.name));
  const isGrad = n => /^--color-(cooper-glow|cooper-button|cooper-art|background-sheen|background-accent-purple-glow)/.test(n);
  const GRAD_USE = [[/cooper-button/, 'Cooper button gradient.'], [/cooper-glow/, 'Cooper glow gradient.'], [/cooper-art/, 'Cooper art gradient.'],
    [/sheen/, 'Card sheen gradient.'], [/purple-glow/, 'File-tile glow.']];
  const isStatus = n => /^--color-(text|icon|border|background)-(danger|warning|success|info)(-|$)/.test(n);
  const JOBS = [
    ['text', 'Text', n => /^--color-text/.test(n)],
    ['backgrounds', 'Backgrounds', n => /^--color-(surface|background|state|overlay)-/.test(n)],
    ['lines', 'Lines', n => /^--color-border/.test(n)],
    ['icons', 'Icons', n => /^--color-icon/.test(n)],
    ['status', 'Status', isStatus],
    ['charts', 'Charts', n => /^--color-data-viz-/.test(n)],
    ['gradients', 'Gradients', isGrad],
  ];
  const JOB0 = JOBS.slice();
  const jobOf = n => isGrad(n) ? 'gradients' : isStatus(n) ? 'status' : ((JOB0.find(j => j[2](n)) || ['other'])[0]);
  JOBS.push(['other', 'Everything else', () => false]);
  const short = a => (a || '').replace('--palette-', '').replace('--color-', '') || '–';
  const useOf = n => USE[n] || (isGrad(n) && (GRAD_USE.find(g => g[0].test(n)) || [0, ''])[1]) || '';
  const RoleName = ({ r }) => h('div', { className: 'fk-name' }, h('code', null, r.name),
    h('span', { className: 'd-small d-softer' }, `Dark ${short(darkAlias(r.name))} · Light ${short(lightAlias(r.name))}`), r.note,
    r.use && h('span', { className: 'fk-use-inline' }, r.use));
  const roleRow = (t, id) => {
    const n = t.name, r = { key: n, name: n, use: useOf(n) };
    id = { text: 'text', icons: 'icon', lines: 'border' }[id] || (id === 'status' ? (/-text-/.test(n) ? 'text' : /-icon-/.test(n) ? 'icon' : /-border-/.test(n) ? 'border' : 'fill') : 'fill');
    if (id === 'text') { r.sample = () => h('span', { style: { color: `var(${n})` } }, 'Aa'); }
    else if (id === 'icon') { r.sample = () => h('span', { style: { color: `var(${n})`, display: 'inline-flex' } }, h(IFS.Icon, { name: 'system-file', size: 16 })); }
    else if (id === 'border') { r.cell = lineCell(n); }
    else { r.cell = fillCell(n); }
    if (id === 'text' || id === 'icon') { const min = id === 'text' ? 4.5 : 3;
      r.note = h('span', { className: 'd-small' }, 'Contrast ', ['dark', 'light'].map((th, i) => { const c = contrastOnCard(n, th);
        return h(React.Fragment, { key: th }, i ? ' · ' : '', h('span', { className: c >= min ? 'd-pass' : 'd-softer' }, c.toFixed(1))); })); }
    return r;
  };
  const COMMON = {
    text: () => [h('div', { key: 't', className: 'fk-t' }, h(ThemeTable, { rows: TEXT }))],
    backgrounds: () => [h('div', { key: 't', className: 'fk-t' }, h(ThemeTable, { rows: BG }))],
    lines: () => [h('div', { key: 't', className: 'fk-t' }, h(ThemeTable, { rows: LINES })), h('p', { key: 'n', className: 'd-soft' }, 'In Dark, the soft line (core 200) is the quietest line at rest; anything softer is only for pressed and disabled states.')],
    icons: () => [h('div', { key: 't', className: 'fk-t' }, h(ThemeTable, { rows: ICONS }))],
    status: () => [h('div', { key: 't', className: 'fk-t' }, h(ThemeTable, { rows: STATUS })), h('p', { key: 'n', className: 'd-soft' }, 'Always add an icon or a word. For a status label use ',
      h('a', { href: ROOT + 'components/indicator.html' }, 'Indicator'), '; for a message, ', h('a', { href: ROOT + 'components/inline-notification.html' }, 'Inline notification'), '.')],
    charts: () => [h('p', { key: 'n', className: 'd-soft' }, 'Use the chart components, for example ', h('a', { href: ROOT + 'components/donut-chart.html' }, 'Donut chart'), ', ',
      h('a', { href: ROOT + 'components/bar-chart.html' }, 'Bar chart'), ' or ', h('a', { href: ROOT + 'components/column-chart.html' }, 'Column chart'),
      '. They pick the data colours, in order, and keep them readable in both themes. Don’t use the data colours for anything else.'), h('div', { key: 'c', className: 'fk-t fk-t--pair' }, h(ChartPair))],
    gradients: () => [h('p', { key: 'n', className: 'd-soft' }, 'You don’t make new gradients. A few components have one built in; use the component and the gradient comes with it. Its colours are the stop roles below, never typed colours; the Figma gradient styles use the same roles.'),
      h('div', { key: 't', className: 'fk-t fk-t--wide' }, h(ThemeTable, { rows: GRAD, useTitle: 'Used on' }))],
    other: () => [h('p', { key: 'n', className: 'd-soft' }, 'Roles for one component or pattern each: Cooper, people, shadows, focus and the rest. Components use these for you.')],
  };
  function RoleRef() {
    const [v, setV] = React.useState((/[?&]roles=([a-z-]+)/.exec(location.search) || [0, 'text'])[1]);
    const [all, setAll] = React.useState(v === 'other');
    React.useEffect(() => { const on = e => { setV(e.detail); setAll(e.detail === 'other'); }; window.addEventListener('fk-colour-tab', on); return () => window.removeEventListener('fk-colour-tab', on); }, []);
    const pick = id => roles.filter(t => jobOf(t.name) === id);
    const items = JOBS.map(([id, label]) => ({ value: id, label, count: pick(id).length })).filter(i => i.count);
    const list = pick(v), label = (JOBS.find(c => c[0] === v) || [])[1] || '';
    const change = x => { setV(x); setAll(x === 'other'); };
    return h('div', { className: 'fk-tabs' }, h(IFS.Tabs, { id: 'role-tabs', 'aria-label': 'Colour roles by job', value: v, onChange: change, items }),
      h(IFS.TabPanel, { tabsId: 'role-tabs', value: v }, h('div', { className: 'fk-tabpanel' }, COMMON[v] ? COMMON[v]() : null,
        h('div', { className: 'fk-all' },
          v !== 'other' && h(IFS.Button, { type: 'secondary', size: 's', onClick: () => setAll(!all), 'aria-expanded': all },
            all ? `Hide the full list` : `Show all ${list.length} ${({ text: 'text', backgrounds: 'background', lines: 'line', icons: 'icon', status: 'status', charts: 'chart', gradients: 'gradient' })[v]} roles`),
          all && h('div', { className: 'fk-t fk-t--ref' }, h(ThemeTable, { rows: list.map(t => roleRow(t, v)), NameCell: RoleName }))))));
  }

  /* ---------- Palette: only the families the kit's roles point at (src/tokens.css + src/theme-light.css, Dec 10) ---------- */
  const pal = stable.filter(t => /^--palette-/.test(t.name));
  const famOf = n => { const s = n.replace('--palette-', '').replace(/-alpha-\d+$/, ''); return /^cooper-art-/.test(s) ? 'cooper-art' : s.replace(/-\d+$/, ''); };
  const FAMS = [
    ['greys', 'Greys', [
      ['core', 'Core greys', 'Text, icons, lines and solid surfaces in both themes.'],
      ['white', 'White, see-through', 'Cards, hover and selected fills, glass.'],
      ['black', 'Black, see-through', 'Shadows, the dim behind dialogs, dark glass.'],
      ['grey', 'Grey', '3 roles: the level 2 surface and the grey accent fill and edge.'],
      ['slate', 'Slate', 'Map pins: the pin label edge and the pin shadow.']]],
    ['status', 'Status', [
      ['danger', 'Danger', 'Errors: text, icons, edges and fills.'],
      ['warning', 'Warning', 'Warnings: text, icons, edges and fills.'],
      ['success', 'Success', 'Success: text, icons, edges and fills.'],
      ['info', 'Info', 'Information, blue accents and the focus ring.']]],
    ['brand', 'Brand and Cooper', [
      ['purple', 'Purple', 'Brand accents and selection; Cooper’s speaking glow.'],
      ['cooper', 'Cooper', 'Cooper (AI): its text, icons, edges and glows.'],
      ['cooper-art', 'Cooper art', 'Cooper’s picture.'],
      ['indigo', 'Indigo', '1 role: the file-tile glow.'],
      ['rose', 'Rose', '1 step (700): the dark pink accent fill. The other steps are unused.']]],
    ['light', 'Light mode only', [
      ['lavender', 'Lavender', 'The Light page and checked fills.'],
      ['muted-purple', 'Muted purple', 'Light hover, selected and secondary button fills.'],
      ['cooper-light', 'Cooper light', 'Light Cooper edges and glows.'],
      ['warning-light', 'Warning light', 'Light warning icons, edges and strong fill.'],
      ['collaboration-light-user', 'People, Light', 'People’s colours in Light.']]],
    ['people', 'People', [['collaboration-user', 'People', 'People’s colours in Dark: avatars, cursors, comments.']]],
    ['gradients', 'Gradients', [['g', '', '']]],
    ['data-viz', 'Data viz', ['categorical', 'violet', 'indigo', 'azure', 'teal', 'terracotta', 'rose', 'red', 'green'].map((f, i) =>
      ['data-viz-' + f, 'Data viz ' + f, i ? '' : 'Charts only. The chart components pick these; never use them for anything else.'])],
  ];
  const UNUSED = ['steel-blue', 'deep-green', 'teal', 'fuchsia', 'violet', 'electric-blue', 'coral-orange', 'cyan', 'lime'];
  const isDarkAlpha = v => { const m = /rgba\((\d+),(\d+),(\d+),([\d.]+)\)/.exec((v || '').replace(/\s/g, '')); return !!m && +m[4] < 1 && (+m[1] + +m[2] + +m[3]) < 384; };
  const step = n => { const s = n.replace('--palette-', ''); const m = s.match(/-(\d+)(?:-alpha-(\d+))?$/); return m ? m[1] + (m[2] ? '·' + m[2] : '') : s.replace(/^cooper-art-/, ''); };
  const key = n => { const m = n.match(/-(\d+)(?:-alpha-(\d+))?$/) || [0, 0, 0]; return [+m[1], +m[2] || 0]; };
  const order = (a, b) => { const x = key(a.name), y = key(b.name); return (x[0] - y[0]) || (x[1] - y[1]); };
  const ramp = (label, use, toks) => {
    const w = toks.length < 13 ? ` style="inline-size:${toks.length / 13 * 100}%"` : '';
    return `<div class="d-ramp"><div class="d-ramp__name"><b>${esc(label)}</b>${use ? `<span class="d-small d-soft">${esc(use)}</span>` : ''}</div>` +
      `<div class="d-ramp__row"${w}>${toks.map(t => `<div class="d-chip-sw${isDarkAlpha(t.values.comfortable) ? ' d-chip-sw--alpha' : ''}" title="${t.name}: ${esc(t.values.comfortable)}"><i style="background:var(${t.name})"></i></div>`).join('')}</div>` +
      `<div class="d-ramp__labels" aria-hidden="true"${w}>${toks.map(t => `<span>${step(t.name)}</span>`).join('')}</div></div>`;
  };
  function ramps(gid) {
    return (FAMS.find(g => g[0] === gid))[2].map(([f, label, use]) => {
      const toks = pal.filter(t => famOf(t.name) === f).sort(order);
      const solid = toks.filter(t => !/-alpha-\d+$/.test(t.name) || /^--palette-(white|black)-alpha-\d+$/.test(t.name));
      const alpha = toks.filter(t => !solid.includes(t));
      return (solid.length ? ramp(label, use, solid) : '') + (alpha.length ? ramp(solid.length ? label + ', see-through' : label, solid.length ? '' : use, alpha) : '');
    }).join('');
  }
  // Each built gradient, drawn from its own stop roles (the same geometry the kit uses), over that theme's page
  const over = g => () => ({ background: `${g}, var(--color-surface-page)` });
  const PGRAD = [
    { name: 'Cooper button', tok: '--color-cooper-button-glow · --color-cooper-button-glow-edge · --color-cooper-button-fill', use: 'Buttons that start Cooper.',
      cell: over('radial-gradient(ellipse 68% 120% at 20% 110%, var(--color-cooper-button-glow), var(--color-cooper-button-glow-edge)), linear-gradient(var(--color-cooper-button-fill), var(--color-cooper-button-fill))') },
    { name: 'Cooper glow', tok: '--color-cooper-glow-center · --color-cooper-glow-edge', use: 'The floating Cooper button and Cooper chat.',
      cell: over('radial-gradient(ellipse 90% 140% at 15% 100%, var(--color-cooper-glow-center), var(--color-cooper-glow-edge))') },
    { name: 'Cooper art', tok: '--color-cooper-art-light · --color-cooper-art-pink · --color-cooper-art-copper · --color-cooper-art-violet', use: 'Cooper’s picture.',
      cell: over('radial-gradient(circle at 35% 30%, var(--color-cooper-art-light) 0, var(--color-cooper-art-pink) 22%, var(--color-cooper-art-copper) 55%, var(--color-cooper-art-violet) 120%)') },
    { name: 'Card sheen', tok: '--color-background-sheen-from · --color-background-sheen-to', use: 'The shine on a canvas node on hover; the rim on avatars.',
      cell: over('linear-gradient(135deg, var(--color-background-sheen-from), var(--color-background-sheen-to))') },
    { name: 'File-tile glow', tok: '--color-background-accent-purple-glow', use: 'The icon tile of a file card.',
      cell: over('radial-gradient(circle at 30% 20%, var(--color-background-accent-purple-glow), var(--color-background-transparent) 70%), linear-gradient(var(--color-background-neutral), var(--color-background-neutral))') },
  ];
  function PalRef() {
    const [v, setV] = React.useState((/[?&]palette=([a-z-]+)/.exec(location.search) || [0, 'greys'])[1]);
    const items = FAMS.map(([id, label, fams]) => ({ value: id, label, count: id === 'gradients' ? PGRAD.length : fams.length }));
    return h('div', { className: 'fk-tabs' }, h(IFS.Tabs, { id: 'pal-tabs', 'aria-label': 'Palette groups', value: v, onChange: setV, items }),
      h(IFS.TabPanel, { tabsId: 'pal-tabs', value: v }, v === 'gradients'
        ? h('div', { className: 'fk-tabpanel' }, h('p', { className: 'd-soft' }, 'The gradients built into components, drawn from their stop roles. Use the component; don’t make new gradients. The stop roles are in ', h('a', { href: '#colour-roles' }, 'Colour roles'), ', Gradients tab.'),
            h('div', { className: 'fk-t' }, h(ThemeTable, { rows: PGRAD, useTitle: 'Used on' })),
            h('p', { className: 'd-small d-softer' }, 'The Light page gradient from Figma is not in the kit yet.'))
        : h('div', { className: 'd-families', dangerouslySetInnerHTML: { __html: ramps(v) } })));
  }
  $('#unused').textContent = 'Not in use, being removed at 3.0, don’t use: ' + UNUSED.map(f => f === 'teal' ? 'neutral teal' : f.replace('-', ' ')).join(', ') + '.';

  lightReady.then(() => {
    LINES.forEach(r => { if (r.c3) r.note = 'Contrast ' + ['dark', 'light'].map(th => contrastOnCard(r.tok, th).toFixed(1)).join(' · '); });
    mount($('#roles-ref'), h(RoleRef));
    mount($('#palette-ref'), h(PalRef));
    if (window.DOCS && window.DOCS.buildToc) window.DOCS.buildToc();
  });
  if (window.DOCS && window.DOCS.buildToc) window.DOCS.buildToc();
})();
