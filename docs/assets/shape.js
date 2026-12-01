/* Shape and depth page: radius and stroke roles, elevation levels with kit components, layers, Do / Don't pairs and the tokens table.
   Every sample is the kit (IFS.* components, --radius-* / --border-width-* / --elevation-* / --z-index-* tokens);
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

  const val = n => ((byName.get(n) || {}).values || {}).comfortable;
  const px = v => { const m = /^(-?[\d.]+)(rem|px)$/.exec(String(v || '').trim()); return m ? String(+(+m[1] * (m[2] === 'rem' ? 16 : 1)).toFixed(2)) : String(v ?? ''); };

  mount($('#page-status'), window.DOCS.status());
  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Token values are generated from dist/tokens.json.`;

  /* 3 · Radius and stroke tiles */
  const RADII = [['Mark', '--radius-mark'], ['Control', '--radius-control'], ['Card', '--radius-card'], ['Floating', '--radius-floating'], ['Floating L', '--radius-floating-l'], ['Pill', '--radius-pill']];
  $('#radius-tiles').innerHTML = RADII.map(([label, n]) => `<div class="d-tile"><span class="d-tile__shape" style="border-radius:var(${n})" aria-hidden="true"></span>
    <b>${label}</b><code>${n}</code><span>${n === '--radius-pill' ? 'full' : px(val(n))}</span></div>`).join('');
  const STROKES = [['Default', '--border-width-default'], ['Selected', '--border-width-selected'], ['Emphasis', '--border-width-emphasis']];
  $('#stroke-tiles').innerHTML = STROKES.map(([label, n]) => `<div class="d-tile"><span class="d-tile__shape d-tile__shape--stroke" style="box-shadow:inset 0 0 0 var(${n}) var(--color-border-strong)" aria-hidden="true"></span>
    <b>${label}</b><code>${n}</code><span>${px(val(n))}</span></div>`).join('');

  const fig = (cap, node) => h('figure', { className: 'd-kit' }, h('div', { className: 'd-kit__item' }, node), h('figcaption', null, cap));
  const menuItems = [{ label: 'Edit', icon: 'system-edit-rename' }, { label: 'Duplicate', icon: 'copy' }, { divider: true }, { label: 'Delete', danger: true }];
  mount($('#radius-kit'), h('div', { className: 'd-kits' },
    fig('Control, 4: Button L', h(IFS.Button, { type: 'secondary', size: 'l' }, 'Compare')),
    fig('Card, 4: ContentCard', h(IFS.ContentCard, { size: 's', title: 'Substation 12 rebuild', description: 'Capital · FY27' })),
    fig('Floating, 8: Menu', h(IFS.Menu, { inline: true, label: 'Actions', items: menuItems })),
    fig('Pill: Chip, Badge, Avatar', h(IFS.Inline, { gap: '200', align: 'center' }, h(IFS.Chip, { defaultSelected: true }, 'Capital'), h(IFS.Badge, { color: 'black' }, 'Shape'), h(IFS.Avatar, { name: 'Dana Ortiz', type: 'auto', size: 'm' })))));
  mount($('#stroke-kit'), h('div', { className: 'd-kits' },
    fig('Default, 1: the field line', h('div', { className: 'd-kit__field' }, h(IFS.TextField, { size: 'm', label: 'Investment name', defaultValue: 'Substation 12 rebuild' }))),
    fig('Selected, 2: a selected card', h(IFS.ContentCard, { size: 's', selected: true, title: 'Alternative B', description: 'Lowest risk at the same cost' })),
    fig('Focus ring, 2 + 2', h(IFS.Button, { type: 'secondary', size: 'm', state: 'focus' }, 'Compare'))));

  /* 4 · Elevation levels */
  mount($('#levels'), h('div', { className: 'd-levels__row' },
    h('figure', { className: 'd-level' }, h('div', { className: 'd-level__stage d-level__stage--page' }, h('span', { className: 'd-softer' }, 'The page')), h('figcaption', null, h('b', null, '0 · Page'), h('span', null, 'Solid. No shadow.'))),
    h('figure', { className: 'd-level' }, h('div', { className: 'd-level__stage' }, h(IFS.ContentCard, { size: 's', title: 'Substation 12 rebuild', description: 'Capital · FY27' })), h('figcaption', null, h('b', null, '1 · Raised'), h('span', null, 'Cards, docked panels. Lighter fill, no shadow.'))),
    h('figure', { className: 'd-level' }, h('div', { className: 'd-level__stage' }, h(IFS.Menu, { inline: true, label: 'Actions', items: menuItems })), h('figcaption', null, h('b', null, '2 · Floating'), h('span', null, 'Menus, popovers, snackbars. Dark glass, edge and shadow.'))),
    h('figure', { className: 'd-level' }, h('div', { className: 'd-level__stage' }, h(IFS.Modal, { inline: true, title: 'Delete this alternative?', secondaryAction: { label: 'Cancel' }, primaryAction: { label: 'Delete' } }, 'Alternative B and its 3 scenarios will be deleted. This cannot be undone.')), h('figcaption', null, h('b', null, '3 · Modal'), h('span', null, 'Modals over the scrim, dragged items.')))));

  /* 7 · Layers */
  const HOLDS = {
    base: 'The page.', sticky: 'Sticky headers and bars.', panels: 'Panels.', floating: 'Cooper chat and button, the floating drawer, over panels, the floating bar, other people’s cursors.',
    popover: 'Popovers, menus, select lists, date pickers, the notification tray.', 'selection-overlay': 'Selection overlays.', 'modal-overlay': 'The scrim.', modal: 'Modals, Cooper search.',
    toast: 'Snackbars, Documents feedback.', tooltip: 'Tooltips.', max: 'Cooper’s cursor, the drag ghost and every dragged or keyboard-picked item (a lifted chart card), global loading.',
  };
  $('#bands').innerHTML = T.tokens.filter(t => t.name.startsWith('--z-index-')).map(t => { const b = t.name.replace('--z-index-', '');
    return `<tr><td><span class="d-namecell"><code>${t.name}</code><span data-copy="${t.name}"></span></span></td><td data-label="Value" class="d-num">${esc(t.values.comfortable)}</td><td data-label="Holds">${esc(HOLDS[b] || '')}</td></tr>`; }).join('');

  /* 8 · Glass sample */
  mount($('#glass-sample'), h('div', { className: 'd-kits' },
    fig('Menu: dark glass', h(IFS.Menu, { inline: true, label: 'Actions', items: menuItems })),
    fig('Snackbar: dark glass', h(IFS.Snackbar, { title: 'Alternative saved', onClose: () => {} }, 'Cooper will update the comparison.')),
    fig('Tooltip: solid black', h(IFS.Tooltip, { inline: true, content: 'Open the evidence chain' }))));

  /* Do / Don't pairs */
  const btns = cls => h(IFS.Inline, { gap: '200', align: 'center', wrap: true },
    h(IFS.Button, { type: 'secondary', size: 's', className: cls ? cls[0] : undefined }, 'Compare'),
    h(IFS.Button, { type: 'secondary', size: 'm', className: cls ? cls[1] : undefined }, 'Compare'),
    h(IFS.Button, { type: 'secondary', size: 'l', className: cls ? cls[2] : undefined }, 'Compare'));
  const nested = bad => h('div', { className: 'd-nest' }, ['Edit', 'Duplicate', 'Move to portfolio'].map((t, i) =>
    h('div', { key: t, className: 'd-nest__item' + (i === 0 ? ' is-on' : '') + (bad ? ' d-nest__item--bad' : '') }, t)));
  const PAIRS = {
    'radius': [
      { kind: 'do', cap: 'Use the control radius, 4, on every control size.',
        el: () => h('div', { 'data-sample': '', 'data-density': dens }, btns()) },
      { kind: 'dont', cap: 'Don’t round controls more as they get bigger.', why: 'Mixed corners look accidental, and the sizes stop looking like one family.',
        el: () => h('div', { 'data-sample': '', 'data-density': dens }, btns([null, 'd-sh-r6', 'd-sh-r8'])) },
    ],
    'nested': [
      { kind: 'do', cap: 'Use the outer radius minus the padding for inner corners.',
        el: () => nested(false) },
      { kind: 'dont', cap: 'Don’t give inner items the same radius as their container.', why: 'The gap between the corners grows, so the shapes look loose.',
        el: () => nested(true) },
    ],
    'z': [
      { kind: 'do', cap: 'Use the band token for the layer.',
        el: () => h('pre', { className: 'd-code' }, '.column-filter {\n  z-index: ', h('b', null, 'var(--z-index-popover)'), ';\n}') },
      { kind: 'dont', cap: 'Don’t write a raw z-index number.', why: 'It lands above or below the wrong layers, such as the modal scrim.',
        el: () => h('pre', { className: 'd-code' }, '.column-filter {\n  z-index: ', h('b', null, '9999'), ';\n}') },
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

  /* 10 · Tokens (the same in every density: one value column) */
  const STATUS = { stable: ['success', 'Stable'], deprecated: ['warning', 'Deprecated'], reserved: ['neutral', 'Reserved'], held: ['neutral', 'Held'] };
  const USE = {
    '--radius-mark': 'Small marks.', '--radius-control': 'Every control at every size, menu items, the tooltip.', '--radius-card': 'Every card, the table card.',
    '--radius-floating': 'Popover, menu and select lists, snackbar, alert, modal, drawer, floating bar, form card, comment thread.', '--radius-floating-l': 'Cooper chat and the agent window.',
    '--radius-pill': 'Chips, badges, avatars, switch, counters.', '--radius-150': 'No role. Removed at 3.0.', '--border-width-150': 'No role. Removed at 3.0.',
    '--border-width-default': 'Every stroke, divider and outline.', '--border-width-selected': 'Selected cards and table rows, pins, slider drag.',
    '--border-width-emphasis': 'The drag outline, the Cooper ring and the selected ring (canvas node cards, the lifted widget).',
    '--border-width-300': 'The 3 gap of the selected ring and the Cooper ring, on --color-ring-gap.',
    '--elevation-raised': 'Level 1: none. No kit component reads it yet.', '--elevation-floating': 'Level 2: the solid edge (--color-border-floating) + shadow.', '--elevation-modal': 'Level 3: soft edge + shadow.',
    '--elevation-floating-shadow': 'The level 2 shadow alone.', '--elevation-modal-shadow': 'The level 3 shadow alone.', '--elevation-floating-filter': 'Level 2 as a filter, for shapes with an arrow (tooltip).',
    '--elevation-1': 'Shadow primitive.', '--elevation-2': 'Shadow primitive behind level 2.', '--elevation-3': 'Shadow primitive behind level 3.',
    '--blur-glass': 'Floating glass, 80.', '--blur-glass-strong': 'The Cooper button on hover, 100.', '--blur-glass-soft': 'Glass controls and the strong scrim, 40.', '--blur-glass-softer': 'The risk status pill and circular menu hub, 20.',
    '--drop-shadow-elevation-1': 'Unused. Use the elevation roles.', '--drop-shadow-floating': 'Unused. Use the elevation roles.',
  };
  Object.entries(HOLDS).forEach(([b, t]) => { USE['--z-index-' + b] = t; });
  const shapeTokens = T.tokens.filter(t => t.section === 'shape');
  const GROUPS = [
    ['Radius', t => t.name.startsWith('--radius-'), true],
    ['Stroke width', t => t.name.startsWith('--border-width-'), true],
    ['Elevation', t => t.name.startsWith('--elevation-') || t.name.startsWith('--drop-shadow-')],
    ['Blur', t => t.name.startsWith('--blur-')],
    ['Other shadows (pins, cursors, map highlights)', t => t.name.startsWith('--shadow-')],
    ['Layers', t => t.name.startsWith('--z-index-')],
  ];
  const seen = new Set();
  const groups = GROUPS.map(([l, fn, open]) => { const toks = shapeTokens.filter(t => !seen.has(t.name) && fn(t)); toks.forEach(t => seen.add(t.name)); return [l, toks, open]; });
  const rest = shapeTokens.filter(t => !seen.has(t.name)); if (rest.length) groups.push(['Other', rest]);
  const prev = t => {
    const v = `var(${t.name})`;
    if (t.name.startsWith('--radius')) return `<span class="d-prev-radius" aria-hidden="true" style="display:block;border-radius:${v}"></span>`;
    if (t.name.startsWith('--border-width')) return `<span class="d-sh-prev-stroke" aria-hidden="true" style="box-shadow:inset 0 0 0 ${v} var(--color-border-strong)"></span>`;
    if (/^--(elevation|drop-shadow|shadow)-/.test(t.name) && !/filter/.test(t.name) && t.values.comfortable !== 'none') return `<span class="d-prev-shadow" aria-hidden="true" style="display:block;box-shadow:${v}"></span>`;
    return '';
  };
  const holder = $('#tokens-groups');
  holder.innerHTML = groups.map(([label, toks, open]) => !toks.length ? '' :
    `<details class="d-more"${open ? ' open' : ''}><summary>${label} <span class="d-softer">(${toks.length})</span></summary><div class="d-table-wrap"><table class="d-table d-table--stack d-tok">
      <thead><tr><th scope="col" class="d-prev"><span class="ifs-sr-only">Preview</span></th><th scope="col">Name and use</th><th scope="col">Value</th><th scope="col">Status</th></tr></thead><tbody>` +
      toks.map(t => `<tr><td class="d-prev">${prev(t)}</td>
        <td><span class="d-namecell"><code>${t.name}</code><span data-copy="${t.name}"></span></span><span class="d-tok__use">${esc(USE[t.name] || t.name.replace(/^--/, '').split('-').join(' '))}</span></td>
        <td data-label="Value" class="d-val"><code>${esc(px(t.values.comfortable))}</code>${t.alias ? `<br><span class="d-small d-softer">${t.alias}</span>` : ''}</td>
        <td data-label="Status" data-status="${t.status}"></td></tr>`).join('') + '</tbody></table></div></details>').join('');
  holder.querySelectorAll('[data-status]').forEach(el => { const [type, label] = STATUS[el.dataset.status] || STATUS.stable; mount(el, h(IFS.Indicator, { type, size: 's' }, label)); });
  mountCopy(document);
})();
