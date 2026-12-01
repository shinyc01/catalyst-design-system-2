/* Layout and space page: the spacing scale, roles and height ladder per density (live, switchable), the live page grid,
   Do / Don't pairs and the tokens table. Every sample is the kit (IFS.* components, .ifs-* classes, --space-* / --size-* / --layout-* tokens);
   every value comes from data/tokens.js (generated). */
(function () {
  const { h, T, byName, mountCopy } = window.DOCS;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const mount = (el, node) => ReactDOM.createRoot(el).render(node);
  const DENS = ['spacious', 'comfortable', 'compact'];
  const DL = { spacious: 'Spacious', comfortable: 'Comfortable', compact: 'Compact' };

  /* Sample density: one value for every [data-sample] on the page; every switch shows and sets it. Page chrome stays Comfortable. */
  let dens = 'comfortable'; const subs = new Set();
  function setDens(d) { dens = d; document.querySelectorAll('[data-sample]').forEach(el => el.setAttribute('data-density', d)); subs.forEach(f => f(d)); }
  function useDens() { const [d, set] = React.useState(dens); React.useEffect(() => { subs.add(set); return () => subs.delete(set); }, []); return d; }
  function DensitySwitch() {
    const d = useDens();
    return h('div', { className: 'd-dens' }, h('span', { className: 'd-dens__label' }, 'Samples in'),
      h(IFS.SegmentedControl, { 'aria-label': 'Sample density', options: DENS.map(v => ({ value: v, label: DL[v] })), value: d, onChange: setDens }));
  }
  document.querySelectorAll('[data-dens-switch]').forEach(el => mount(el, h(DensitySwitch)));

  const num = v => { const m = /^(-?[\d.]+)(rem|px)$/.exec(String(v).trim()); return m ? +(+m[1] * (m[2] === 'rem' ? 16 : 1)).toFixed(2) : null; };
  const px = v => { if (v == null) return ''; const n = num(v); return n == null ? String(v) : String(n); };
  const vals = n => (byName.get(n) || {}).values || {};

  mount($('#page-status'), window.DOCS.status());
  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Token values are generated from dist/tokens.json.`;

  /* 3 · Spacing scale: bars at the token's own size */
  const scale = T.tokens.filter(t => /^--space-\d+$/.test(t.name)).sort((a, b) => +a.name.match(/\d+$/) - +b.name.match(/\d+$/));
  $('#space-scale').innerHTML = scale.map(t => `<div class="d-space__step"><span class="d-space__bar" style="block-size:var(${t.name})"></span><code>${t.name.replace('--space-', '')}</code><span>${px(t.values.comfortable)}</span></div>`).join('');

  /* 4 · Roles per density */
  const ROLES = [
    ['--space-inset', 'Padding of every container part, all four sides: cards (stat, chart, content), panels, drawers, popovers, empty states.'],
    ['--space-inset-l', 'Padding of modals and form cards.'],
    ['--space-table-x', 'Table card padding and table cell sides.'],
    ['--space-stack', 'Gap between blocks inside a container: fields, cards in a panel, toolbar to table.'],
    ['--space-section', 'Gap between page sections.'],
    ['--space-inset-nested', 'A control nested in a control: the Select XL trigger pads its inner field by it.'],
  ];
  $('#space-roles').innerHTML = ROLES.map(([n, use]) => `<tr><td><span class="d-namecell"><code>${n}</code><span data-copy="${n}"></span></span></td>` +
    DENS.map(d => `<td data-label="${DL[d]}" class="d-num"><span class="d-rbar" style="inline-size:var(${n})" data-density="${d}" aria-hidden="true"></span>${px(vals(n)[d])}</td>`).join('') +
    `<td data-label="Use for">${esc(use)}</td></tr>`).join('');

  const invRows = [
    { id: 1, name: 'Substation 12 rebuild', portfolio: 'Capital', year: 'FY27', spend: '$4.8M' },
    { id: 2, name: 'Southern Feeder replacement', portfolio: 'Capital', year: 'FY26', spend: '$12.1M' },
    { id: 3, name: 'Pole inspection program', portfolio: 'Operating', year: 'FY26', spend: '$0.9M' },
    { id: 4, name: 'North yard storm hardening', portfolio: 'Capital', year: 'FY28', spend: '$6.3M' },
  ];
  const invCols = [
    { key: 'name', title: 'Investment', primary: true },
    { key: 'portfolio', title: 'Portfolio' },
    { key: 'year', title: 'Start' },
    { key: 'spend', title: 'Spend', type: 'number', align: 'end' },
  ];
  mount($('#roles-sample'), h(IFS.Stack, { gap: 'stack' },
    h('div', { className: 'ifs-grid' },
      h(IFS.StatCard, { className: 'ifs-span-4', title: 'Capex this year', value: '$48.2M', description: '214 investments' }),
      h(IFS.StatCard, { className: 'ifs-span-4', title: 'At risk', value: '17', description: 'Need attention' }),
      h(IFS.StatCard, { className: 'ifs-span-4', title: 'Approved', value: '62%', description: 'Of planned spend' })),
    h(IFS.Table, { title: 'Investments', columns: invCols, rows: invRows.slice(0, 3) })));

  /* 5 · Height ladder: each bar drawn in its own density */
  const LADDER = [
    ['xs', '--size-control-xs', 'Badge S.'],
    ['s', '--size-control-s', 'Control S, chips, CooperChip, RoleSelect, badge M, the Explore map-bar search, the minimum of a card’s title row.'],
    ['m', '--size-control-m', 'Control M, badge L, prompts M, search, checkbox and radio rows, nav tree rows, menu and list items.'],
    ['l', '--size-control-l', 'Control L, prompts L, Pager, large list items.'],
    ['xl', '--size-control-xl', 'Select XL trigger, Cooper history search.'],
    ['Tab M', '--size-tab-m', 'Tabs, size M.'],
    ['Tab L', '--size-tab-l', 'Tabs, size L.'],
    ['Nav row', '--size-nav-row', 'Side nav rows.'],
    ['Table row', '--size-table-row', 'Table rows, content centred.'],
    ['Table header', '--size-table-header', 'Table header, text centred, no vertical padding.'],
  ];
  $('#ladder').innerHTML = LADDER.map(([step, n, use], i) => `<tr${i === 5 ? ' class="d-ladder__rows"' : ''}><td><b>${step}</b><br><code class="d-small">${n}</code></td>` +
    DENS.map(d => `<td data-label="${DL[d]}" class="d-num"><span class="d-hbar" data-density="${d}" style="block-size:var(${n})" aria-hidden="true"></span>${px(vals(n)[d])}</td>`).join('') +
    `<td data-label="Used by">${esc(use)}</td></tr>`).join('');
  mount($('#ladder-sample'), h(IFS.Stack, { gap: 'stack' },
    h(IFS.Inline, { gap: '200', align: 'center', wrap: true },
      h(IFS.Button, { type: 'secondary', size: 's' }, 'Save'),
      h(IFS.Button, { type: 'secondary', size: 'm' }, 'Save'),
      h(IFS.Button, { type: 'secondary', size: 'l' }, 'Save'),
      h(IFS.Chip, { defaultSelected: true }, 'Capital'),
      h(IFS.SegmentedControl, { size: 's', 'aria-label': 'Period', options: ['Year', 'Quarter'], defaultValue: 'Year' })),
    h(IFS.Tabs, { 'aria-label': 'Investment views', items: [{ value: 'a', label: 'Overview' }, { value: 'b', label: 'Alternatives', count: 3 }, { value: 'c', label: 'Risks' }], defaultValue: 'a' })));

  /* 7 · Live grid at this window */
  $('#grid-cols').innerHTML = Array.from({ length: 12 }, (_, i) => `<div class="ifs-span-1 d-cols__c">${i + 1}</div>`).join('');
  function gridNow() {
    const cs = getComputedStyle(document.documentElement);
    const cols = cs.getPropertyValue('--layout-columns').trim();
    const rem = v => { const n = parseFloat(v); return /rem/.test(v) ? n * 16 : n; };
    const m = rem(getComputedStyle($('#grid-cols')).getPropertyValue('--layout-page-margin').trim() || '0') || px(cs.getPropertyValue('--layout-page-margin'));
    const g = parseFloat(getComputedStyle($('#grid-cols')).columnGap);
    $('#grid-now').textContent = `At this window (${window.innerWidth} wide): ${cols} columns, a ${Math.round(g)} gap, a ${m} page margin.`;
  }
  gridNow(); addEventListener('resize', gridNow);

  /* 8 · Rule samples */
  mount($('#table-sample'), h(IFS.Table, { title: 'Investments', columns: invCols, rows: invRows }));
  mount($('#menu-sample'), h(IFS.Stack, { gap: '100', align: 'start' },
    h(IFS.Button, { type: 'secondary', size: 'm', iconRight: 'arrow-chevron-down' }, 'Actions'),
    h(IFS.Menu, { inline: true, label: 'Actions', items: [{ label: 'Edit', icon: 'system-edit-rename' }, { label: 'Duplicate', icon: 'copy' }, { label: 'Move to portfolio' }, { divider: true }, { label: 'Delete', danger: true }] })));
  mount($('#empty-sample'), h('div', { className: 'd-lp-card' },
    h(IFS.EmptyState, { cause: 'empty-container', size: 'section', heading: 'No alternatives for this investment', body: 'Add an alternative to compare its cost, risk and value.', primaryAction: { label: 'Add alternative' } })));

  /* Do / Don't pairs */
  const card = extra => h(IFS.ContentCard, Object.assign({ title: 'Southern Feeder replacement', description: 'Replace 14 km of overhead line with underground cable to cut outage minutes.' }, extra));
  const PAIRS = {
    'container': [
      { kind: 'do', cap: 'Let the padding and content set the card’s height.',
        el: () => h('div', { className: 'd-lp-fill', 'data-sample': '', 'data-density': dens }, card()) },
      { kind: 'dont', cap: 'Don’t give a container a fixed height.', why: 'The text clips when someone raises their text size or density.',
        el: () => h('div', { className: 'd-lp-fill', 'data-sample': '', 'data-density': dens }, card({ className: 'd-lp-fixed' })) },
    ],
    'roles': [
      { kind: 'do', cap: 'Use the inset and stack roles for room inside a card.',
        el: () => h('pre', { className: 'd-code' }, '.investment-card {\n  padding: ', h('b', null, 'var(--space-inset)'), ';\n  gap: ', h('b', null, 'var(--space-stack)'), ';\n}') },
      { kind: 'dont', cap: 'Don’t write padding or gaps as px values.', why: 'A raw value doesn’t follow density or the text size.',
        el: () => h('pre', { className: 'd-code' }, '.investment-card {\n  padding: ', h('b', null, '16px'), ';\n  gap: ', h('b', null, '12px'), ';\n}') },
    ],
    'stack': [
      { kind: 'do', cap: 'Use Stack and Inline with a role for the gap.',
        el: () => h('pre', { className: 'd-code' }, '<IFS.Stack gap=', h('b', null, '"stack"'), '>\n  <IFS.Inline gap=', h('b', null, '"200"'), ' align="center">\n    …\n  </IFS.Inline>\n</IFS.Stack>') },
      { kind: 'dont', cap: 'Don’t hand-write flex and gap in a screen.', why: 'The gap won’t follow density, and left or right won’t flip for right-to-left.',
        el: () => h('pre', { className: 'd-code' }, '<div style={{\n  ', h('b', null, 'display: \'flex\', flexDirection: \'column\''), ',\n  ', h('b', null, 'gap: 12, marginLeft: 8'), '\n}}>…</div>') },
    ],
    'grid': [
      { kind: 'do', cap: 'Use column spans so card edges line up.',
        el: () => h('div', { className: 'ifs-grid d-lp-fill' },
          h(IFS.StatCard, { className: 'ifs-span-6', title: 'Capex', value: '$48.2M' }),
          h(IFS.StatCard, { className: 'ifs-span-6', title: 'At risk', value: '17' }),
          h(IFS.ContentCard, { className: 'ifs-span-12', size: 's', title: 'Substation 12 rebuild', description: 'Capital · FY27' })) },
      { kind: 'dont', cap: 'Don’t size cards by hand, off the columns.', why: 'The edges don’t line up, and the cards don’t reflow on smaller screens.',
        el: () => h(IFS.Stack, { gap: 'page-gap', className: 'd-lp-fill' },
          h(IFS.Inline, { gap: 'page-gap' },
            h(IFS.StatCard, { title: 'Capex', value: '$48.2M', style: { inlineSize: '58%' } }),
            h(IFS.StatCard, { title: 'At risk', value: '17', style: { inlineSize: '30%' } })),
          h(IFS.ContentCard, { size: 's', title: 'Substation 12 rebuild', description: 'Capital · FY27' })) },
    ],
  };
  function Card({ p }) {
    const isDo = p.kind === 'do';
    return h('figure', { className: 'd-dd d-dd--' + p.kind, style: { margin: 0 } },
      h('div', { className: 'd-dd__stage' }, p.el()),
      h('figcaption', { className: 'd-dd__label' },
        h('span', { className: 'd-dd__kind' }, h(IFS.Icon, { name: isDo ? 'system-check' : 'system-close', size: 16 }), isDo ? 'Do' : 'Don’t'),
        h('span', { className: 'd-dd__cap' }, p.cap),
        p.why && h('span', { className: 'd-dd__why' }, p.why)));
  }
  document.querySelectorAll('[data-pair]').forEach(el => {
    const ps = PAIRS[el.dataset.pair];
    if (!ps) { el.textContent = 'Missing example: ' + el.dataset.pair; return; }
    mount(el, h(React.Fragment, null, ps.map((p, i) => h(Card, { key: i, p }))));
  });

  /* 10 · Tokens */
  const STATUS = { stable: ['success', 'Stable'], deprecated: ['warning', 'Deprecated'], reserved: ['neutral', 'Reserved'], held: ['neutral', 'Held'] };
  const USE = Object.fromEntries(ROLES.concat(LADDER.map(([, n, u]) => [n, u])));
  Object.assign(USE, {
    '--space-table-header-top': 'Table header top padding: none.', '--space-table-header-bottom': 'Table header bottom padding: none.',
    '--size-badge-s': 'Badge S (the xs step).', '--size-badge-m': 'Badge M (the s step).', '--size-badge-l': 'Badge L (the m step).',
    '--size-data-viz-row': 'The dashboard row unit: a stat card M on a dashboard.', '--size-data-viz-card': 'Chart card height: 3 rows + 2 page gaps.', '--size-data-viz-card-large': 'Large chart card: 2 cards + a page gap.',
    '--size-target-min': 'The smallest click area, 24 × 24.', '--size-data-viz-bar-min': 'Thinnest chart bar.', '--size-data-viz-group-gap-min': 'Smallest gap between bar groups.',
    '--layout-columns': 'Grid columns: 4 / 8 / 12 by width.', '--layout-page-margin': 'Page margin: 16 / 24 / 32 by window width.', '--layout-page-gap': 'Gap between cards: 16 / 20 / 32 by content area.',
    '--layout-float-inset': 'How far floating surfaces sit from the edge.', '--layout-max-content-width': 'The page content cap, 1600.', '--layout-max-content-width-wide': 'The cap of wide data pages, 2240.',
    '--layout-content-min': 'Narrowest page beside a pushed panel before the side nav folds.', '--layout-density-scale': 'Fixed table column widths per density.',
    '--layout-region-panel': 'Side panel and drawer, 380.', '--layout-region-panel-min': 'Panel minimum, 320.', '--layout-region-panel-max': 'Panel maximum: half the content area.',
    '--layout-region-panel-l': 'Large panel (Study), 600.', '--layout-region-sidenav': 'Side nav, 240.', '--layout-region-rail': 'Collapsed rail, 48.',
    '--layout-popover-width': 'Popover, 320.', '--layout-modal-width-m': 'Modal default, 440.', '--layout-modal-width-l': 'Modal wide, 600.',
    '--layout-menu-width-s': 'Action menus, 200.', '--layout-menu-width-l': 'Menus with descriptions, 320.', '--layout-chat-width-max': 'Cooper full chat, widest when dragged.',
    '--layout-region-map-bar': 'Widest centre bar on a map.', '--layout-bp-map-overlay': 'Below this the end map panel overlays the map.', '--layout-bp-map-sheet': 'Below this map panels become a bottom sheet.',
  });
  const show = v => esc(px(v));
  const layoutTokens = T.tokens.filter(t => t.section === 'layout');
  const GROUPS = [
    ['Spacing scale', t => /^--space-\d+$/.test(t.name)],
    ['Spacing roles', t => t.name.startsWith('--space-'), true],
    ['Heights', t => /^--size-(control|badge|tab|nav-row|table|data-viz-(row|card))/.test(t.name), true],
    ['Size ruler', t => t.name.startsWith('--size-')],
    ['Page frame', t => /^--layout-(bp-(sm|md|lg|xl)|columns|page-|float-inset|max-content|content|inset|col$|density-scale)/.test(t.name)],
    ['Panels and overlays', t => /^--layout-(region-(panel|sidenav|rail)|sidebar|panel|rail|large-panel|popover|modal|menu|chat|global-header)/.test(t.name)],
    ['Tables', t => t.name.startsWith('--layout-table-col-')],
    ['Headers and maps', t => /^--layout-(bp-header|header|region-map|bp-map)/.test(t.name)],
  ];
  const seen = new Set();
  const groups = GROUPS.map(([label, fn, open]) => { const toks = layoutTokens.filter(t => !seen.has(t.name) && fn(t)); toks.forEach(t => seen.add(t.name)); return [label, toks, open]; });
  const rest = layoutTokens.filter(t => !seen.has(t.name)); if (rest.length) groups.push(['Other', rest]);
  const prev = t => /^--(space|size)-/.test(t.name) && !/calc/.test(t.values.comfortable) && num(t.values.comfortable) !== null && num(t.values.comfortable) <= 128
    ? `<span class="d-prev-dim" aria-hidden="true" style="display:block;inline-size:var(${t.name})"></span>` : '';
  const holder = $('#tokens-groups');
  holder.innerHTML = groups.map(([label, toks, open]) => {
    if (!toks.length) return '';
    const per = toks.some(t => t.density);
    const head = per ? DENS.map(d => `<th scope="col">${DL[d]}</th>`).join('') : '<th scope="col">Value</th>';
    return `<details class="d-more"${open ? ' open' : ''}><summary>${label} <span class="d-softer">(${toks.length})</span></summary><div class="d-table-wrap"><table class="d-table d-table--stack d-tok">
      <thead><tr><th scope="col" class="d-prev"><span class="ifs-sr-only">Preview</span></th><th scope="col">Name and use</th>${head}<th scope="col">Status</th></tr></thead><tbody>` +
      toks.map(t => `<tr><td class="d-prev">${prev(t)}</td>
        <td><span class="d-namecell"><code>${t.name}</code><span data-copy="${t.name}"></span></span><span class="d-tok__use">${esc(USE[t.name] || t.name.replace(/^--(layout|size|space)-/, '').split('-').join(' '))}</span></td>
        ${per ? DENS.map(d => `<td data-label="${DL[d]}" class="d-val d-num"><code>${show(t.values[d])}</code></td>`).join('')
              : `<td data-label="Value" class="d-val"><code>${show(t.values.comfortable)}</code>${t.alias ? `<br><span class="d-small d-softer">${t.alias}</span>` : ''}</td>`}
        <td data-label="Status" data-status="${t.status}"></td></tr>`).join('') + '</tbody></table></div></details>';
  }).join('');
  holder.querySelectorAll('[data-status]').forEach(el => { const [type, label] = STATUS[el.dataset.status] || STATUS.stable; mount(el, h(IFS.Indicator, { type, size: 's' }, label)); });
  mountCopy(document);
})();
