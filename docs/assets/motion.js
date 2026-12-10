/* Motion page: durations, curves, distances and loops played from the kit's motion tokens; live kit surfaces; Do / Don't pairs; tokens table.
   Every timing here reads a kit token (data/tokens.js for the numbers shown, var(--motion-*) for what plays). Reduced motion: samples jump. */
(function () {
  const { h, T, byName, mountCopy } = window.DOCS;
  const $ = s => document.querySelector(s);
  const mount = (el, node) => ReactDOM.createRoot(el).render(node);
  const val = n => (byName.get(n) || {}).values?.comfortable;
  const ms = n => parseFloat(val(n)) || 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Header status and kit line */
  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Token values are generated from dist/tokens.json.`;

  /* Play + slow view (kit Button and Switch). Play restarts every sample in the scale section. */
  const scale = document.getElementById('scale').closest('section');
  const replayers = [];
  function play() {
    scale.querySelectorAll('[data-play]').forEach(el => { el.classList.remove('is-playing'); void el.offsetWidth; requestAnimationFrame(() => el.classList.add('is-playing')); });
    replayers.forEach(f => f());
  }
  function Controls() {
    const [slow, setSlow] = React.useState(false);
    React.useEffect(() => { document.documentElement.style.setProperty('--d-mo-slow', slow ? '10' : '1'); }, [slow]);
    return h(IFS.Inline, { gap: '400', align: 'center', wrap: true },
      h(IFS.Button, { type: 'primary', onClick: play }, 'Play'),
      h(IFS.Switch, { checked: slow, onChange: setSlow }, 'Slow view (10 times slower)'));
  }
  mount($('#mo-controls'), h(Controls));
  const syncReduced = () => { $('#mo-reduced').hidden = !reduce.matches; };
  syncReduced(); reduce.addEventListener?.('change', syncReduced);

  /* Durations, from the tokens (the numbers come from tokens.js; the timing plays var(--token)) */
  const DUR = [
    ['--motion-duration-0', 'A press, the focus ring, closing a tooltip', 'instant'],
    ['--motion-duration-50', 'Every colour change; closing small surfaces'],
    ['--motion-duration-100', 'Small movement; opening small surfaces; closing large ones; the tooltip’s grace'],
    ['--motion-duration-200', 'Opening large surfaces; size and layout changes'],
    ['--motion-duration-300', 'The tooltip’s wait for the pointer', 'wait'],
  ];
  const MAX = ms('--motion-duration-300') || 300;
  $('#mo-durations').setAttribute('data-play', '');
  $('#mo-durations').innerHTML = DUR.map(([n, use, kind]) => {
    const v = ms(n);
    return `<div class="d-mo-dur"><div class="d-mo-dur__name"><b>${v} ms</b><span>${n.replace('--motion-', '')}</span></div>
      <div class="d-mo-dur__track" role="img" aria-label="${v} milliseconds"><i class="d-mo-dur__fill${kind ? ' d-mo-dur__fill--' + kind : ''}" style="--dur:var(${n});--to:${(v / MAX * 100).toFixed(2)}%"></i></div>
      <div class="d-mo-dur__use">${use}</div></div>`;
  }).join('');

  /* Curves: parse the token's cubic-bezier and plot it */
  const bez = n => { const m = /cubic-bezier\(([^)]+)\)/.exec(val(n) || ''); return m ? m[1].split(',').map(Number) : null; };
  const curvePath = b => b ? `M0,100 C${b[0] * 100},${100 - b[1] * 100} ${b[2] * 100},${100 - b[3] * 100} 100,0` : 'M0,100 L100,0';
  const curveSvg = (n, cls) => `<svg class="${cls || ''}" viewBox="0 0 100 100" aria-hidden="true"><path class="ax" d="M0,0 V100 H100"/><path class="cv" d="${curvePath(bez(n))}"/></svg>`;
  const CURVES = [
    ['--motion-ease-standard', 'Standard', 'Changes on screen: colour, size, layout.'],
    ['--motion-ease-enter', 'Enter', 'Opening: starts fast, settles gently.'],
    ['--motion-ease-exit', 'Exit', 'Closing: starts gently, leaves fast.'],
    ['--motion-ease-linear', 'Linear', 'Loops: the loader, the skeleton pulse.'],
  ];
  $('#mo-curves').innerHTML = CURVES.map(([n, name, use]) => `<div class="d-mo-curve">${curveSvg(n)}
    <div class="d-mo-curve__txt"><b>${name}</b><span>${use}</span><code>${n}</code><span>${val(n)}</span></div>
    <div class="d-mo-run" data-play style="--ease:var(${n})" role="img" aria-label="A dot moving with the ${name.toLowerCase()} curve"><i></i></div></div>`).join('');

  /* Distances: the kit's real menu (2 px drop) and snackbar (16 px from the end side), re-mounted on Play */
  function Replay({ children }) {
    const [n, setN] = React.useState(0);
    React.useEffect(() => { const f = () => setN(x => x + 1); replayers.push(f); return () => { const i = replayers.indexOf(f); if (i >= 0) replayers.splice(i, 1); }; }, []);
    return h(React.Fragment, { key: n }, children);
  }
  const box = (title, note, stage, center) => h('div', { className: 'd-mo-box' },
    h('div', { className: 'd-mo-box__stage' + (center ? ' d-mo-box__stage--center' : '') }, stage),
    h('div', { className: 'd-mo-box__txt' }, h('b', null, title), h('span', null, note)));
  mount($('#mo-distances'), h(React.Fragment, null,
    box(`${val('--motion-distance-2')} · opening`, 'A menu drops 2 px as it fades in, in 100 ms. A modal rises 2 px.',
      h('div', { className: 'd-mo-dist' }, h(Replay, null, h(IFS.Menu, { inline: true, label: 'Scenario actions', items: [
        { label: 'Rename…', icon: 'system-edit-rename' }, { label: 'Duplicate', icon: 'duplicate' }, { divider: true }, { label: 'Delete', icon: 'system-trash-delete', danger: true }] })))),
    box(`${val('--motion-distance-16')} · arriving`, 'A snackbar slides 16 px in from the end side, in 100 ms.',
      h(Replay, null, h('div', { className: 'd-mo-arrive' }, h(IFS.ToastNotification, { title: '3 investments deferred', primaryAction: { label: 'Undo', iconLeft: 'arrow-back-up' }, showClose: false }))), true),
  ));

  /* Loops: the kit's own loader, skeleton and Cooper caret */
  mount($('#mo-loops'), h(React.Fragment, null,
    box(`Spin · ${ms('--motion-loop-spin')} ms`, 'The only loader. It doesn’t rotate: one line at a time grows outward and brightens, moving round once every 1.6 s.', h(IFS.Spinner, { text: 'Loading investments…' }), true),
    box(`Pulse · ${ms('--motion-loop-pulse')} ms`, 'Skeletons: still shapes with a slow pulse.',
      h('div', { className: 'd-mo-skel', 'aria-hidden': true }, h(IFS.Skeleton, { width: '60%', height: 16 }), h(IFS.Skeleton, { height: 12 }), h(IFS.Skeleton, { width: '80%', height: 12 }), h(IFS.Skeleton, { width: '40%', height: 12 })), true),
    box(`Blink · ${ms('--motion-loop-blink')} ms`, 'The Cooper caret while an answer is written.',
      h(IFS.CooperMessage, { status: 'streaming', text: 'Northeast slipped 10 weeks because 6 investments waited on the June storm repairs.', streamed: 'Northeast slipped 10 weeks because 6 investments '.length }), true),
  ));

  /* Rule: colour in 50 — real controls in a toolbar */
  mount($('#mo-colour'), h(React.Fragment, null,
    h(IFS.Button, { type: 'secondary', iconLeft: 'system-edit-rename' }, 'Edit'),
    h(IFS.Button, { type: 'ghost', iconLeft: 'chat-share' }, 'Share'),
    h(IFS.IconButton, { icon: 'system-trash-delete', label: 'Delete scenario' }),
    h(IFS.Chip, { defaultSelected: true }, 'Capital'),
    h(IFS.Chip, null, 'Operating'),
    h(IFS.Switch, { defaultChecked: true }, 'Send reminders')));

  /* Rule: open small and large surfaces — the kit's real surfaces */
  function Surfaces() {
    const [modal, setModal] = React.useState(false);
    const [drawer, setDrawer] = React.useState(false);
    const menuTrigger = h(IFS.Button, { type: 'secondary', iconRight: 'arrow-chevron-down' }, 'Open menu');
    return h(React.Fragment, null,
      h(IFS.Menu, { trigger: menuTrigger, label: 'Scenario actions', align: 'start', items: [{ label: 'Rename…' }, { label: 'Duplicate' }, { divider: true }, { label: 'Delete', danger: true }] }),
      h(IFS.Popover, { trigger: h(IFS.Button, { type: 'secondary' }, 'Open popover'), title: 'Filters', width: 280 },
        h(IFS.Stack, { gap: '200' }, h(IFS.Checkbox, { defaultChecked: true }, 'Capital'), h(IFS.Checkbox, null, 'Operating'))),
      h(IFS.Tooltip, { content: 'Compare two scenarios side by side' }, h(IFS.Button, { type: 'secondary' }, 'Show tooltip')),
      h(IFS.Button, { type: 'secondary', onClick: () => IFS.toast({ title: '3 investments deferred', primaryAction: { label: 'Undo', iconLeft: 'arrow-back-up' } }) }, 'Show snackbar'),
      h(IFS.Button, { type: 'secondary', onClick: () => setModal(true) }, 'Open modal'),
      h(IFS.Button, { type: 'secondary', onClick: () => setDrawer(true) }, 'Open drawer'),
      h(IFS.Modal, { open: modal, onOpenChange: setModal, title: 'Delete this scenario?',
        primaryAction: { label: 'Delete', onClick: () => setModal(false) }, secondaryAction: { label: 'Cancel', onClick: () => setModal(false) } },
        h('p', null, '02_Optimized and its 3 comments will be deleted. This cannot be undone.')),
      h(IFS.Drawer, { open: drawer, onOpenChange: setDrawer, title: 'Comments', collapsible: false, height: 320 },
        h('p', { className: 'd-soft' }, 'The drawer slid in from its edge in 200 ms. Close it to watch it leave in 100 ms.')));
  }
  mount($('#mo-surfaces'), h(Surfaces));

  /* Rule: rows swap at once, the table height glides (the kit Table does this itself) */
  const ROWS = [
    { id: 1, name: 'Substation 12 rebuild', status: 'deferred', cost: 19400000 },
    { id: 2, name: 'Feeder upgrade, North', status: 'as', cost: 8450 },
    { id: 3, name: 'Pole replacement program', status: 'deferred', cost: 3040000 },
    { id: 4, name: 'Transformer T-118 replacement', status: 'as', cost: 860000 },
    { id: 5, name: 'Storm hardening, Zone 4', status: 'as', cost: 12400000 },
    { id: 6, name: 'Northeast cable renewal', status: 'as', cost: 1800000 },
  ];
  function GlideTable() {
    const [f, setF] = React.useState('deferred');
    const rows = ROWS.filter(r => f === 'all' || r.status === 'deferred').map(r => ({ ...r,
      st: { type: r.status === 'deferred' ? 'warning' : 'neutral', label: r.status === 'deferred' ? 'Deferred' : 'As requested' },
      costLabel: IFS.format.money(r.cost) }));
    return h(IFS.Table, { title: 'Investments', rowHeight: 48,
      tabs: h(IFS.SegmentedControl, { 'aria-label': 'Show', value: f, onChange: setF, options: [{ value: 'deferred', label: 'Deferred', counter: 2 }, { value: 'all', label: 'All', counter: 6 }] }),
      columns: [{ key: 'name', title: 'Investment', width: '1fr' }, { key: 'st', title: 'Status', type: 'status', width: 'auto' }, { key: 'costLabel', title: 'Cost FY27', type: 'number', width: 'auto' }],
      rows });
  }
  mount($('#mo-table'), h(GlideTable));

  /* Do / Don't pairs: real kit components in their natural state */
  function CountUp({ to }) { // the Don't: a number that counts up (reduced motion: it jumps)
    const [v, setV] = React.useState(0);
    React.useEffect(() => {
      if (reduce.matches) { setV(to); return undefined; }
      let raf, t0; const step = t => { t0 = t0 || t; const p = Math.min(1, (t - t0) / 1200); setV(to * p); if (p < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
    }, []);
    return h(IFS.StatCard, { title: 'Capex FY27', value: IFS.format.money(Math.round(v)), description: '6 investments' });
  }
  function ReplayCard({ render }) {
    const [n, setN] = React.useState(0);
    return h('div', { className: 'd-mo-replay' }, h(React.Fragment, { key: n }, render()),
      h(IFS.Inline, { justify: 'start' }, h(IFS.Button, { type: 'ghost', size: 's', iconLeft: 'arrow-refresh', onClick: () => setN(x => x + 1) }, 'Replay')));
  }
  const PAIRS = {
    'tokens': [
      { kind: 'do', cap: 'Use the duration and curve tokens for every transition.',
        el: () => h('pre', { className: 'd-code' }, '.row {\n  transition: background-color\n    ', h('b', null, 'var(--motion-duration-50)'), '\n    ', h('b', null, 'var(--motion-ease-standard)'), ';\n}') },
      { kind: 'dont', cap: 'Don’t write your own timing or curve.', why: 'It won’t match the rest of the kit, and a token change won’t reach it.',
        el: () => h('pre', { className: 'd-code' }, '.row {\n  transition: ', h('b', null, 'all .12s ease'), ';\n}') },
    ],
    'numbers': [
      { kind: 'do', cap: 'Show a number at its final value the moment it appears.',
        el: () => h(ReplayCard, { render: () => h(IFS.StatCard, { title: 'Capex FY27', value: IFS.format.money(19400000), description: '6 investments' }) }) },
      { kind: 'dont', cap: 'Don’t count a number up to its value.', why: 'People read the wrong figure while it runs.',
        el: () => h(ReplayCard, { render: () => h(CountUp, { to: 19400000 }) }) },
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

  /* Tokens table: preview · name · value · use · status */
  const USE = {
    '--motion-duration-0': 'Instant: a press, the focus ring, closing a tooltip.',
    '--motion-duration-50': 'Every colour change; closing small surfaces.',
    '--motion-duration-100': 'Small movement; opening small surfaces; closing large ones; the tooltip’s grace; real cursor positions.',
    '--motion-duration-200': 'Opening large surfaces; size and layout changes; push panels both ways.',
    '--motion-duration-300': 'The tooltip’s wait for the pointer.',
    '--motion-ease-standard': 'Changes on screen.', '--motion-ease-enter': 'Opening.', '--motion-ease-exit': 'Closing.', '--motion-ease-linear': 'Loops.',
    '--motion-distance-2': 'The small drop or rise of anything opening. 0 with reduced motion.',
    '--motion-distance-16': 'Arrivals from the end side: snackbars, notifications. 0 with reduced motion.',
    '--motion-loop-spin': 'The loader: one round. Three times slower with reduced motion.',
    '--motion-loop-pulse': 'The skeleton pulse and the Cooper “thinking” shimmer. Stops with reduced motion.',
    '--motion-loop-blink': 'The Cooper text caret. Stops with reduced motion.',
    '--motion-end': 'A helper: 1 in left-to-right, −1 in right-to-left, so arrivals come from the end side.',
  };
  const STATUS = { stable: ['success', 'Stable'], deprecated: ['warning', 'Deprecated'], reserved: ['neutral', 'Reserved'], held: ['neutral', 'Held'] };
  const prev = t => {
    if (/duration|loop/.test(t.name)) { const v = ms(t.name), max = /loop/.test(t.name) ? 1600 : MAX; return `<span class="d-mo-prev-bar" style="inline-size:calc(var(--size-control-l) * ${Math.max(0.05, v / max).toFixed(3)})" aria-hidden="true"></span>`; }
    if (/ease/.test(t.name)) return curveSvg(t.name, 'd-mo-prev-curve');
    if (/distance/.test(t.name)) return `<span class="d-mo-prev-bar" style="inline-size:${parseFloat(t.values.comfortable) * 2}px" aria-hidden="true"></span>`;
    return '';
  };
  const GROUPS = [['Durations', /duration/], ['Curves', /ease/], ['Distances', /distance|motion-end/], ['Loops', /loop/]];
  const motion = T.tokens.filter(t => t.section === 'motion');
  const holder = $('#tokens-groups');
  holder.innerHTML = GROUPS.map(([label, re], gi) => {
    const toks = motion.filter(t => re.test(t.name));
    if (!toks.length) return '';
    return `<details class="d-more"${gi < 2 ? ' open' : ''}><summary>${label} <span class="d-softer">(${toks.length})</span></summary><div class="d-table-wrap"><table class="d-table d-table--stack">
      <thead><tr><th scope="col" class="d-prev"><span class="ifs-sr-only">Preview</span></th><th scope="col">Name</th><th scope="col">Value</th><th scope="col">Use</th><th scope="col">Status</th></tr></thead><tbody>` +
      toks.map(t => `<tr><td class="d-prev">${prev(t)}</td>
        <td><span class="d-namecell"><code>${t.name}</code><span data-copy="${t.name}"></span></span></td>
        <td data-label="Value" class="d-val"><code>${t.values.comfortable}</code></td>
        <td data-label="Use">${USE[t.name] || ''}</td>
        <td data-label="Status" data-status="${t.status}"></td></tr>`).join('') + '</tbody></table></div></details>';
  }).join('');
  holder.querySelectorAll('[data-status]').forEach(el => { const [type, label] = STATUS[el.dataset.status] || STATUS.stable; mount(el, h(IFS.Indicator, { type, size: 's' }, label)); });
  mountCopy(holder);

  /* Show the bars filled on load, so the page reads without pressing Play */
  requestAnimationFrame(() => scale.querySelectorAll('[data-play]').forEach(el => el.classList.add('is-playing')));
  /* Narrow screens: tables with 3 or more columns stack, each cell labelled by its column (site.css .d-table--stack) */
  setTimeout(() => document.querySelectorAll('.d-content .d-table:not(.d-table--stack)').forEach(t => {
    const hs = [...t.querySelectorAll('thead th')].map(x => x.textContent.trim());
    if (hs.length < 3) return;
    t.classList.add('d-table--stack');
    t.querySelectorAll('tbody tr').forEach(tr => [...tr.children].forEach((td, i) => { if (i) td.dataset.label = hs[i]; }));
  }), 60);
})();
