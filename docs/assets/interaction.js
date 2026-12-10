/* Interaction page: the state ladder (kit components in each state, through the kit's own state prop), live stages to hover,
   press and Tab, Do / Don't pairs with real kit components, and the state and focus tokens. */
(function () {
  const { h, T, byName, mountCopy } = window.DOCS;
  const $ = s => document.querySelector(s);
  const mount = (el, node) => ReactDOM.createRoot(el).render(node);

  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Token values are generated from dist/tokens.json.`;

  /* 3 · The state ladder: rest · hover · pressed · selected · disabled. Each cell is the kit component in that state. */
  const none = () => h('span', { className: 'd-ix-ladder__none' }, '—');
  const LADDER = [
    ['Ghost button', '0 → 8 → 5', s => h(IFS.Button, { type: 'ghost', iconLeft: 'chat-share', state: s, tabIndex: -1 }, 'Share'), null, () => h(IFS.Button, { type: 'ghost', iconLeft: 'chat-share', disabled: true, disabledReason: false }, 'Share')],
    ['Secondary button', '10 → 20 → 5', s => h(IFS.Button, { type: 'secondary', state: s, tabIndex: -1 }, 'Edit'), null, () => h(IFS.Button, { type: 'secondary', disabled: true, disabledReason: false }, 'Edit')],
    ['Primary button', 'white 100 → 75 → 60', s => h(IFS.Button, { type: 'primary', state: s, tabIndex: -1 }, 'Save'), null, () => h(IFS.Button, { type: 'primary', disabled: true, disabledReason: false }, 'Save')],
    ['Chip', '0 → 8 → 5; on is white', s => h(IFS.Chip, { state: s, tabIndex: -1 }, 'Capital'), () => h(IFS.Chip, { selected: true, tabIndex: -1 }, 'Capital'), () => h(IFS.Chip, { disabled: true }, 'Capital')],
    ['Nav item', '0 → 8 → 5; current 5', s => h(IFS.NavItem, { state: s, tabIndex: -1 }, 'Models'), () => h(IFS.NavItem, { active: true, tabIndex: -1 }, 'Models'), () => h(IFS.NavItem, { disabled: true }, 'Models')],
  ];
  const HEAD = ['Rest', 'Hover', 'Pressed', 'Selected', 'Disabled'];
  mount($('#ix-ladder'), h(React.Fragment, null,
    h('div', { className: 'd-ix-ladder__h' }, h('span', { className: 'ifs-sr-only' }, 'Component')), HEAD.map(x => h('div', { key: x, className: 'd-ix-ladder__h' }, x)),
    LADDER.map(([name, steps, el, sel, dis]) => h(React.Fragment, { key: name },
      h('div', { className: 'd-ix-ladder__name' }, name, h('span', null, steps)),
      h('div', { className: 'd-ix-ladder__cell', 'aria-hidden': true }, el(undefined)),
      h('div', { className: 'd-ix-ladder__cell', 'aria-hidden': true }, el('hover')),
      h('div', { className: 'd-ix-ladder__cell', 'aria-hidden': true }, el('pressed')),
      h('div', { className: 'd-ix-ladder__cell', 'aria-hidden': true }, sel ? sel() : none()),
      h('div', { className: 'd-ix-ladder__cell', 'aria-hidden': true }, dis())))));

  /* Try it: the same components, live */
  mount($('#ix-try'), h(React.Fragment, null,
    h(IFS.Button, { type: 'primary' }, 'Save'),
    h(IFS.Button, { type: 'secondary' }, 'Edit'),
    h(IFS.Button, { type: 'tertiary' }, 'Cancel'),
    h(IFS.Button, { type: 'ghost', iconLeft: 'chat-share' }, 'Share'),
    h(IFS.IconButton, { icon: 'system-filter', label: 'Filter investments' }),
    h(IFS.Chip, { defaultSelected: true }, 'Capital'),
    h(IFS.Chip, null, 'Operating'),
    h(IFS.Checkbox, { defaultChecked: true }, 'Show archived frameworks'),
    h(IFS.Switch, null, 'Send reminders')));

  /* Selected and current: a real side nav and a segmented control */
  mount($('#ix-selected'), h(React.Fragment, null,
    h('div', { className: 'd-ix-nav' }, h(IFS.SideNav, { title: 'Value', defaultValue: 'models', items: [{ id: 'frameworks', label: 'Value frameworks' }, { id: 'models', label: 'Value models' }, { id: 'measures', label: 'Value measures' }] })),
    h('div', null, h(IFS.SegmentedControl, { 'aria-label': 'View', defaultValue: 'list', options: [{ value: 'list', label: 'List' }, { value: 'map', label: 'Map' }, { value: 'timeline', label: 'Timeline' }] }))));

  /* Loading: the button keeps its size and label */
  function LoadingButtons() {
    const [busy, setBusy] = React.useState(false);
    const run = () => { if (busy) return; setBusy(true); setTimeout(() => setBusy(false), 2500); };
    return h(React.Fragment, null,
      h(IFS.Button, { type: 'primary', iconLeft: 'arrow-refresh', loading: busy, onClick: run }, 'Re-optimize'),
      h('span', { className: 'd-ix-reason', 'aria-live': 'polite' }, busy ? 'Re-optimizing 02_Optimized…' : ''));
  }
  mount($('#ix-loading'), h(LoadingButtons));

  /* Skeleton in the part that loads: the card's header stays; only the stat shows a skeleton */
  function SkeletonCard() {
    const [loading, setLoading] = React.useState(false);
    const reload = () => { setLoading(true); setTimeout(() => setLoading(false), 1600); };
    return h('div', { className: 'd-ix-panel d-ix-card' },
      h('div', { className: 'd-ix-card__head' }, h('b', null, 'Spend forecast'), h(IFS.Button, { type: 'ghost', size: 's', iconLeft: 'arrow-refresh', onClick: reload }, 'Reload')),
      h(IFS.Skeleton, { loading, label: 'spend forecast', skeleton: h(IFS.StatCard, { loading: true, title: 'Capex FY27', value: '' }) },
        h(IFS.StatCard, { title: 'Capex FY27', value: IFS.format.money(19400000), description: '6 investments' })));
  }
  mount($('#ix-skeleton'), h(SkeletonCard));

  /* Field error: edge, icon and message; the error replaces the description */
  mount($('#ix-error'), h(React.Fragment, null,
    h('div', { className: 'd-ix-field' }, h(IFS.TextField, { label: 'Capex constraint FY27', defaultValue: '$371M', description: 'The optimization won’t plan capex above this amount.' })),
    h('div', { className: 'd-ix-field' }, h(IFS.TextField, { label: 'Capex constraint FY28', defaultValue: '$0', error: 'Enter a cap above $0.' }))));

  /* Do / Don't pairs */
  const Panel = (title, body) => h('div', { className: 'd-ix-panel' }, h('b', null, title), body);
  const stat = () => h(IFS.StatCard, { title: 'Capex FY27', value: IFS.format.money(19400000), description: '6 investments' });
  const loadError = size => h(IFS.RegionState, { cause: 'error', size, heading: 'Couldn’t load spend forecast', body: 'The server didn’t respond. Try again in a minute.', primaryAction: { label: 'Try again' } });
  const PAIRS = {
    'tokens': [
      { kind: 'do', cap: 'Use the state tokens for hover and pressed fills.',
        el: () => h('pre', { className: 'd-code' }, '.row:hover {\n  background: ', h('b', null, 'var(--color-state-hover)'), ';\n}\n.row:active {\n  background: ', h('b', null, 'var(--color-state-pressed)'), ';\n}') },
      { kind: 'dont', cap: 'Don’t give a component its own hover or pressed colours.', why: 'Its press can end up equal to hover, so it gives no feedback.',
        el: () => h('pre', { className: 'd-code' }, '.row:hover {\n  background: ', h('b', null, 'rgba(255,255,255,.12)'), ';\n}\n.row:active {\n  background: ', h('b', null, 'rgba(255,255,255,.12)'), ';\n}') },
    ],
    'focus': [
      { kind: 'do', cap: 'Use the focus ring token for keyboard focus.',
        el: () => h('pre', { className: 'd-code' }, '.tile:focus-visible {\n  box-shadow: ', h('b', null, 'var(--focus-ring)'), ';\n}') },
      { kind: 'dont', cap: 'Don’t draw your own outline or fade the ring in.', why: 'It won’t match the kit, and a fading ring is briefly hard to see.',
        el: () => h('pre', { className: 'd-code' }, '.tile:focus-visible {\n  ', h('b', null, 'outline: 2px solid #5999fd'), ';\n  ', h('b', null, 'transition: outline .12s'), ';\n}') },
    ],
    'disabled': [
      { kind: 'do', cap: 'Disable for a permission, and show why near the button.',
        el: () => h('div', { className: 'd-ix-form' }, h('div', { className: 'd-ix-form__actions' },
          h(IFS.Button, { type: 'primary', disabled: true, disabledReason: 'Only portfolio owners can publish' }, 'Publish'),
          h('span', { className: 'd-ix-reason' }, 'Only portfolio owners can publish.'))) },
      { kind: 'dont', cap: 'Don’t disable Save to show that a form isn’t finished.', why: 'A grey button doesn’t say what is missing or where.',
        el: () => h('div', { className: 'd-ix-form' }, h(IFS.TextField, { label: 'Scenario name', required: true, size: 'm' }),
          h('div', { className: 'd-ix-form__actions' }, h(IFS.Button, { type: 'primary', disabled: true, disabledReason: false }, 'Save'))) },
    ],
    'failure': [
      { kind: 'do', cap: 'Show the error inside the card that couldn’t load.', why: 'The rest of the page keeps working.',
        el: () => h('div', { className: 'd-ix-dash d-ix-dash--one' }, stat(), Panel('Spend forecast', loadError('section'))) },
      { kind: 'dont', cap: 'Don’t replace the whole page when one part fails.', why: 'People lose the parts that loaded.',
        el: () => h('div', { className: 'd-ix-dash d-ix-dash--one' }, loadError('full')) },
      { kind: 'do', cap: 'Keep what loaded, and warn above it when some is missing.',
        el: () => h('div', { className: 'd-ix-dash d-ix-dash--one' }, h(IFS.InlineNotification, { type: 'warning', title: '2 of 5 sources didn’t load', action: 'Try again', closable: false }), stat()) },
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

  /* 7 · Tokens: states, focus, selected, disabled, error */
  const isAlpha = v => { const m = /rgba\((\d+),(\d+),(\d+),([\d.]+)\)/.exec((v || '').replace(/\s/g, '')); return !!m && +m[4] < 1 && (+m[1] + +m[2] + +m[3]) < 384; };
  const fmt = v => { const m = /^rgba\((\d+),(\d+),(\d+),([\d.]+)\)$/.exec((v || '').replace(/\s/g, '')); if (!m) return v;
    return '#' + [m[1], m[2], m[3]].map(n => (+n).toString(16).padStart(2, '0')).join('') + ` at ${Math.round(+m[4] * 100)}%`; };
  const USE = {
    '--color-state-hover': 'Hover, every component.', '--color-state-strong-hover': 'Hover when the rest fill is already 10 or 15.',
    '--color-state-pressed': 'Pressed, always: below rest and hover.', '--color-state-selected': 'Selected or current, with a white label.',
    '--focus-ring': 'The one focus ring: 2px blue on the edge (1px out, 1px in), no gap.', '--focus-ring-inset': 'Focus inside clipped lists and scroll areas.',
    '--focus-ring-offset': 'Focus outside a 4px ring: the Cooper field and comment composer.', '--focus-ring-offset-s': 'Focus outside a 2px ring.',
    '--color-focus-inner': 'No longer drawn since 2.0.12 (the ring has no gap); kept until 3.0.', '--color-focus-outer': 'The blue band of the focus ring.', '--color-ring-gap': 'The page-coloured gap (#0f0f0f) of rings that aren’t focus.',
    '--color-border-strong': 'The 1px “current” line and the selected segment’s outline.', '--color-border-selected': 'The edge of a selected chip, checkbox, radio or switch.',
    '--color-background-neutral-softer': 'The disabled fill (5%).', '--color-background-neutral-softer-inverse': 'The disabled fill of a tertiary button.',
    '--color-text-disabled': 'Text you can’t use right now.', '--color-icon-disabled': 'Icons you can’t use right now.', '--color-border-input-disabled': 'The field line when disabled.',
    '--color-border-danger': 'The error edge of a field.', '--color-text-danger': 'The field error message.', '--color-icon-danger': 'The field error icon.',
  };
  const GROUPS = [
    ['States', ['--color-state-hover', '--color-state-strong-hover', '--color-state-pressed', '--color-state-selected']],
    ['Focus', ['--focus-ring', '--focus-ring-inset', '--focus-ring-offset', '--focus-ring-offset-s', '--color-focus-inner', '--color-focus-outer', '--color-ring-gap']],
    ['Selected and current', ['--color-border-strong', '--color-border-selected']],
    ['Disabled', ['--color-background-neutral-softer', '--color-background-neutral-softer-inverse', '--color-text-disabled', '--color-icon-disabled', '--color-border-input-disabled']],
    ['Error', ['--color-border-danger', '--color-text-danger', '--color-icon-danger']],
  ];
  const STATUS = { stable: ['success', 'Stable'], deprecated: ['warning', 'Deprecated'], reserved: ['neutral', 'Reserved'], held: ['neutral', 'Held'] };
  const holder = $('#tokens-groups');
  holder.innerHTML = GROUPS.map(([label, names], gi) => {
    const toks = names.map(n => byName.get(n)).filter(Boolean);
    if (!toks.length) return '';
    return `<details class="d-more"${gi < 2 ? ' open' : ''}><summary>${label} <span class="d-softer">(${toks.length})</span></summary><div class="d-table-wrap"><table class="d-table d-table--stack">
      <thead><tr><th scope="col" class="d-prev"><span class="ifs-sr-only">Preview</span></th><th scope="col">Name</th><th scope="col">Value</th><th scope="col">Use</th><th scope="col">Status</th></tr></thead><tbody>` +
      toks.map(t => {
        const v = t.values.comfortable;
        const pv = t.type === 'color'
          ? `<span class="d-sw${isAlpha(v) ? ' d-chip-sw--alpha' : ''}" aria-hidden="true" style="display:block"><i style="display:block;inline-size:100%;block-size:100%;border-radius:inherit;background:var(${t.name})"></i></span>`
          : `<span class="d-sw" aria-hidden="true" style="display:block;background:var(--color-surface-raised);box-shadow:var(${t.name})"></span>`;
        return `<tr><td class="d-prev">${pv}</td>
        <td><span class="d-namecell"><code>${t.name}</code><span data-copy="${t.name}"></span></span></td>
        <td data-label="Value" class="d-val${t.type === 'color' ? '' : ' d-ix-wrap'}"><code>${fmt(v)}</code>${t.alias ? `<br><span class="d-small d-softer">${t.alias}</span>` : ''}</td>
        <td data-label="Use">${USE[t.name] || ''}</td>
        <td data-label="Status" data-status="${t.status}"></td></tr>`;
      }).join('') + '</tbody></table></div></details>';
  }).join('');
  holder.querySelectorAll('[data-status]').forEach(el => { const [type, label] = STATUS[el.dataset.status] || STATUS.stable; mount(el, h(IFS.Indicator, { type, size: 's' }, label)); });
  mountCopy(holder);
  /* Narrow screens: tables with 3 or more columns stack, each cell labelled by its column (site.css .d-table--stack) */
  setTimeout(() => document.querySelectorAll('.d-content .d-table:not(.d-table--stack)').forEach(t => {
    const hs = [...t.querySelectorAll('thead th')].map(x => x.textContent.trim());
    if (hs.length < 3) return;
    t.classList.add('d-table--stack');
    t.querySelectorAll('tbody tr').forEach(tr => [...tr.children].forEach((td, i) => { if (i) td.dataset.label = hs[i]; }));
  }), 60);
})();
/* Keyboard shortcuts (owner Dec 7): Hotkey on its own and in a tooltip, drawn by the kit */
(function () {
  const el = document.getElementById('ix-keys'); if (!el || !window.IFS) return;
  const h = React.createElement;
  ReactDOM.createRoot(el).render(h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-500)', alignItems: 'center' } },
    h(IFS.Hotkey, null, '/'), h(IFS.Hotkey, null, IFS.cooperHotkey), h(IFS.Hotkey, null, '⌘K'), h(IFS.Hotkey, null, '⇧⌘P'),
    h(IFS.Tooltip, { inline: true, content: 'Search', hotkey: '/' })));
})();
