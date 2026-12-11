/* Motion foundation page (Dec 10, the Colour v7 format): Which motion to use → Do and don’t → Motion tokens by job → The motion scale.
   Built on window.FK (foundation-kit.js). Motion is the same in every theme, so the token tables use one site-themed sample column.
   Every timing reads a kit token: the numbers shown come from data/tokens.js, what plays is var(--motion-*). Samples play only when
   Play is pressed (no autoplay loops of our own), and jump to their end with reduced motion. */
(function () {
  const { h, $, mount, inert, ROOT, T, byName, DD, Code, Steps, ThemeTable, JobTabs, toc } = window.FK;
  const val = n => (byName.get(n) || {}).values?.comfortable || '';
  const ms = n => parseFloat(val(n)) || 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Token values are generated from dist/tokens.json.`;

  /* ---------- Play: restarts every [data-play] sample on the page; samples render already played (their end state) ---------- */
  function play() {
    document.querySelectorAll('[data-play]').forEach(el => { el.classList.remove('is-playing'); void el.offsetWidth; requestAnimationFrame(() => el.classList.add('is-playing')); });
  }
  function Controls() {
    const [slow, setSlow] = React.useState(false);
    React.useEffect(() => { document.documentElement.style.setProperty('--mo-slow', slow ? '10' : '1'); }, [slow]);
    return h(IFS.Inline, { gap: '400', align: 'center', wrap: true },
      h(IFS.Button, { type: 'primary', size: 's', iconLeft: 'arrow-refresh', onClick: play }, 'Play'),
      h(IFS.Switch, { checked: slow, onChange: setSlow }, 'Slow view (10 times slower)'));
  }
  const syncReduced = () => { $('#mo-reduced').hidden = !reduce.matches; };
  syncReduced(); if (reduce.addEventListener) reduce.addEventListener('change', syncReduced);

  /* ---------- Samples (page CSS, tokens only) ---------- */
  const MAX = ms('--motion-duration-300') || 300;
  // A bar that fills, linear, for the token's duration
  const Bar = ({ tok, kind }) => h('span', { className: 'mo-bar is-playing', 'data-play': '', style: { '--d': `var(${tok})`, '--to': `${(ms(tok) / MAX * 100).toFixed(2)}%` } },
    h('i', { className: kind ? 'mo-bar__fill mo-bar__fill--' + kind : 'mo-bar__fill' }));
  // A dot that crosses the track on a curve, in 200 ms
  const Run = ({ ease, d = '--motion-duration-200' }) => h('span', { className: 'mo-run is-playing', 'data-play': '', style: { '--ease': `var(${ease})`, '--d': `var(${d})` } }, h('i'));
  // A small surface that enters (fade + drop, or slide from the end side) or exits (fade), with the row's tokens
  const Surf = ({ label, d, ease = '--motion-ease-enter', dist = '--motion-distance-2', kind = 'enter' }) =>
    h('span', { className: 'mo-stage is-playing', 'data-play': '' },
      h('span', { className: 'mo-surf mo-surf--' + kind, style: { '--d': `var(${d})`, '--ease': `var(${ease})`, '--dist': `var(${dist})` } }, label));
  // A plot of the token's cubic-bezier
  const bez = n => { const m = /cubic-bezier\(([^)]+)\)/.exec(val(n)); return m ? m[1].split(',').map(Number) : null; };
  const Curve = ({ tok, cls }) => { const b = bez(tok);
    return h('svg', { className: 'mo-curve ' + (cls || ''), viewBox: '0 0 100 100', 'aria-hidden': 'true' }, h('path', { className: 'ax', d: 'M0,0 V100 H100' }),
      h('path', { className: 'cv', d: b ? `M0,100 C${b[0] * 100},${100 - b[1] * 100} ${b[2] * 100},${100 - b[3] * 100} 100,0` : 'M0,100 L100,0' })); };

  /* ---------- 1 · Which motion to use ---------- */
  mount($('#order'), h(Steps, { rows: [
    { what: 'Use a ready-made component. Its motion is already built in.', look: 'Components', href: ROOT + 'components/index.html',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.Switch, { defaultChecked: true }, 'Reminders'), h(IFS.Spinner, { ring: true })) },
    { what: 'No component? Use the motion token for the job.', look: 'Motion tokens', href: '#motion-tokens',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(Bar, { tok: '--motion-duration-100' }), Code({ children: '--motion-duration-100' })) },
    { what: 'No token fits? Pick from the motion scale, and tell the design system team.', look: 'Motion scale', href: '#scale',
      ex: Code({ children: '0 · 50 · 100 · 200 · 300 ms' }) },
  ] }));

  /* ---------- 2 · Do and don't ---------- */
  function CountUp({ to }) { // the Don't: a number that counts up (with reduced motion it jumps)
    const [v, setV] = React.useState(0);
    React.useEffect(() => {
      if (reduce.matches) { setV(to); return undefined; }
      let raf, t0; const step = t => { t0 = t0 || t; const p = Math.min(1, (t - t0) / 1200); setV(to * p); if (p < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
    }, []);
    return h(IFS.StatCard, { title: 'Capex FY27', value: IFS.format.money(Math.round(v)), description: '6 investments' });
  }
  function Replay({ render }) {
    const [n, setN] = React.useState(0);
    return h('div', { className: 'mo-replay' }, h(React.Fragment, { key: n }, render()),
      h(IFS.Button, { type: 'ghost', size: 's', iconLeft: 'arrow-refresh', onClick: () => setN(x => x + 1) }, 'Replay'));
  }
  const pre = (...parts) => h('pre', { className: 'd-code' }, ...parts);
  const b = t => h('b', null, t);
  const Times = ({ rows }) => h('div', { className: 'mo-times' }, rows.map(([label, tok]) => h('div', { key: label, className: 'mo-times__row' },
    h('span', null, label), h(Bar, { tok }), h('span', { className: 'd-small d-softer' }, `${ms(tok)} ms`))));
  mount($('#pairs-tokens'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Use the duration and curve tokens for every change.', why: 'Every component then feels the same, and a token change reaches them all.' },
      pre('.row {\n  transition: background-color\n    ', b('var(--motion-duration-50)'), '\n    ', b('var(--motion-ease-standard)'), ';\n}')),
    h(DD, { kind: 'dont', cap: 'Don’t write your own timing or curve.', why: 'It won’t match the rest of the product, and a token change won’t reach it.' },
      pre('.row {\n  transition: ', b('all .12s ease'), ';\n}'))));
  mount($('#pairs-close'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Close one step faster than you open.', why: 'People are done with a surface when they close it. Push panels are the one exception: 200 ms both ways.' },
      h(Times, { rows: [['Open a menu', '--motion-duration-100'], ['Close it', '--motion-duration-50']] })),
    h(DD, { kind: 'dont', cap: 'Don’t make closing slower than opening.', why: 'It keeps people waiting after they are done.' },
      h(Times, { rows: [['Open a menu', '--motion-duration-100'], ['Close it', '--motion-duration-200']] }))));
  mount($('#pairs-numbers'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Show numbers, chart data and new pages at once.', why: 'A decision must read right the moment it appears.' },
      h(Replay, { render: () => h(IFS.StatCard, { title: 'Capex FY27', value: IFS.format.money(19400000), description: '6 investments' }) })),
    h(DD, { kind: 'dont', cap: 'Don’t count a number up to its value.', why: 'People read the wrong figure while it runs.' },
      h(Replay, { render: () => h(CountUp, { to: 19400000 }) }))));
  mount($('#pairs-reduced'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Move things with the distance tokens.', why: 'When someone asks their system for less motion, the kit sets them to 0, so things fade instead of sliding.' },
      pre('.panel {\n  translate: ', b('var(--motion-distance-16)'), ' 0;\n  transition: translate\n    ', b('var(--motion-duration-100)'), '\n    ', b('var(--motion-ease-enter)'), ';\n}')),
    h(DD, { kind: 'dont', cap: 'Don’t add movement of your own that ignores reduced motion.', why: 'It keeps moving for people who asked for less, and can make them feel unwell (WCAG 2.3.3).' },
      pre('.panel {\n  animation: ', b('bounce 600ms infinite'), ';\n}'))));
  mount($('#pairs-focus'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Show a press and the focus ring at once.', why: 'Feedback feels instant, and the ring is never briefly hard to see (WCAG 2.4.7).' },
      h('div', { ref: inert }, h(IFS.Button, { type: 'secondary', state: 'focus', tabIndex: -1 }, 'Edit'))),
    h(DD, { kind: 'dont', cap: 'Don’t fade the focus ring in.', why: 'While it fades, keyboard users can’t see where they are.' },
      pre('.tile:focus-visible {\n  box-shadow: var(--focus-ring);\n  ', b('transition: box-shadow .2s'), ';\n}'))));

  /* ---------- 3 · Motion tokens by job ---------- */
  const motion = T.tokens.filter(t => t.section === 'motion' && t.status === 'stable');
  const USE = {
    '--motion-duration-0': 'Instant: a press, the focus ring, closing a tooltip.',
    '--motion-duration-50': 'Every colour change; closing small surfaces.',
    '--motion-duration-100': 'Small movement; opening small surfaces; closing large ones; the tooltip’s grace; another person’s cursor.',
    '--motion-duration-200': 'Opening large surfaces; size and layout changes; push panels both ways.',
    '--motion-duration-300': 'The tooltip’s wait for the pointer.',
    '--motion-ease-standard': 'Changes on screen: colour, size, layout.', '--motion-ease-enter': 'Opening: starts fast, settles gently.',
    '--motion-ease-exit': 'Closing: starts gently, leaves fast.', '--motion-ease-linear': 'Loops: the loader, the skeleton pulse.',
    '--motion-distance-2': 'The small drop or rise of anything opening. 0 with reduced motion.',
    '--motion-distance-16': 'Arrivals from the end side: snackbars, notifications. 0 with reduced motion.',
    '--motion-loop-spin': 'The loader: one round. A third of the speed with reduced motion.',
    '--motion-loop-pulse': 'The skeleton pulse and the Cooper “thinking” shimmer. Stops with reduced motion.',
    '--motion-loop-blink': 'The Cooper text caret. Stops with reduced motion.',
    '--motion-loop-spin-dash-rest': 'The loader: the length of a resting line. Components use it for you.',
    '--motion-loop-spin-dash-long': 'The loader: the length of the growing line. Components use it for you.',
    '--motion-loop-evidence': 'The Evidence button’s loop on hover. Components use it for you.',
    '--motion-end': 'A helper: 1 in left-to-right, −1 in right-to-left, so arrivals come from the end side.',
  };
  const tokRow = sample => t => ({ key: t.name, name: t.name, meta: val(t.name), use: USE[t.name] || '', sample: sample ? () => sample(t.name) : undefined });
  const pick = re => motion.filter(t => re.test(t.name));
  const one = rows => h(ThemeTable, { rows, themes: false });

  const DUR = [
    { name: 'Instant', tok: '--motion-duration-0', use: 'A press and the focus ring. They never animate.', sample: () => h(Bar, { tok: '--motion-duration-0', kind: 'instant' }) },
    { name: 'Colour change', tok: '--motion-duration-50 · --motion-ease-standard', use: 'Hover, selected and disabled colours.', sample: () => h(Bar, { tok: '--motion-duration-50' }) },
    { name: 'Small movement', tok: '--motion-duration-100 · --motion-ease-standard', use: 'A switch knob, a tick, a chevron that turns; another person’s cursor.', sample: () => h(Bar, { tok: '--motion-duration-100' }) },
    { name: 'Size and layout', tok: '--motion-duration-200 · --motion-ease-standard', use: 'Table height, push panels, progress, a deleted row, widgets re-flowing. Rows swap at once; only the height glides.', sample: () => h(Bar, { tok: '--motion-duration-200' }) },
    { name: 'Wait before a tooltip', tok: '--motion-duration-300', use: 'The pointer rests this long before a tooltip opens. On keyboard focus it opens at once.', sample: () => h(Bar, { tok: '--motion-duration-300', kind: 'wait' }) },
  ];
  const EASE = [
    { name: 'Standard', tok: '--motion-ease-standard', use: 'Changes on screen: colour, size, layout.' },
    { name: 'Enter', tok: '--motion-ease-enter', use: 'Opening: starts fast, settles gently.' },
    { name: 'Exit', tok: '--motion-ease-exit', use: 'Closing: starts gently, leaves fast.' },
    { name: 'Linear', tok: '--motion-ease-linear', use: 'Loops only: the loader and the skeleton pulse.' },
  ].map(r => ({ ...r, sample: () => h(React.Fragment, null, h(Curve, { tok: r.tok, cls: 'mo-curve--s' }), h(Run, { ease: r.tok })) }));
  const ENTER = [
    { name: 'Open a small surface', tok: '--motion-duration-100 · --motion-ease-enter · --motion-distance-2', use: 'Menu, select list, popover, date picker: a fade and a 2 px drop.',
      sample: () => h(Surf, { label: 'Menu', d: '--motion-duration-100' }) },
    { name: 'Close a small surface', tok: '--motion-duration-50 · --motion-ease-exit', use: 'A fade, one step faster than it opened.',
      sample: () => h(Surf, { label: 'Menu', d: '--motion-duration-50', ease: '--motion-ease-exit', kind: 'exit' }) },
    { name: 'Open a tooltip', tok: '--motion-duration-300 · --motion-duration-100', use: 'Waits 300 ms for the pointer, then fades in. On keyboard focus it shows at once; it closes after a 100 ms grace.',
      sample: () => h(Surf, { label: 'Tooltip', d: '--motion-duration-100', kind: 'tip' }) },
    { name: 'A snackbar arrives', tok: '--motion-duration-100 · --motion-ease-enter · --motion-distance-16', use: 'Snackbars and notifications slide 16 px in from the end side, and back out the same way.',
      sample: () => h(Surf, { label: 'Snackbar', d: '--motion-duration-100', dist: '--motion-distance-16', kind: 'arrive' }) },
    { name: 'Open a large surface', tok: '--motion-duration-200 · --motion-ease-enter', use: 'Modal, drawer, over panel, Cooper chat. The modal rises 2 px; a drawer slides in from its own edge.',
      sample: () => h(Surf, { label: 'Modal', d: '--motion-duration-200', kind: 'rise' }) },
    { name: 'Close a large surface', tok: '--motion-duration-100 · --motion-ease-exit', use: 'One step faster than it opened.',
      sample: () => h(Surf, { label: 'Modal', d: '--motion-duration-100', ease: '--motion-ease-exit', kind: 'exit' }) },
  ];
  const LOOPS = [
    { name: 'The loader', tok: '--motion-loop-spin', use: 'The only loader. It doesn’t rotate: one line at a time grows outward, round once every 1.6 s.', sample: () => h(IFS.Spinner, { ring: true, size: 24 }) },
    { name: 'Skeleton pulse', tok: '--motion-loop-pulse', use: 'Still shapes with a slow pulse, in the part that loads.',
      sample: () => h('div', { className: 'mo-skel' }, h(IFS.Skeleton, { width: '70%', height: 12 }), h(IFS.Skeleton, { width: '45%', height: 12 })) },
    { name: 'Cooper caret', tok: '--motion-loop-blink', use: 'Blinks while Cooper writes an answer.',
      sample: () => h(IFS.CooperMessage, { status: 'streaming', text: 'Northeast slipped 10 weeks.', streamed: 'Northeast slipped'.length }) },
  ];

  /* The live surfaces: open and close them to see enter and exit */
  function Surfaces() {
    const [modal, setModal] = React.useState(false);
    const [drawer, setDrawer] = React.useState(false);
    return h(IFS.Inline, { gap: 'stack', align: 'center', wrap: true },
      h(IFS.Menu, { trigger: h(IFS.Button, { type: 'secondary', size: 's', iconRight: 'arrow-chevron-down' }, 'Open menu'), label: 'Scenario actions', align: 'start',
        items: [{ label: 'Rename…' }, { label: 'Duplicate' }, { divider: true }, { label: 'Delete', danger: true }] }),
      h(IFS.Tooltip, { content: 'Compare two scenarios side by side' }, h(IFS.Button, { type: 'secondary', size: 's' }, 'Show tooltip')),
      h(IFS.Button, { type: 'secondary', size: 's', onClick: () => IFS.toast({ title: '3 investments deferred', primaryAction: { label: 'Undo', iconLeft: 'arrow-back-up' } }) }, 'Show snackbar'),
      h(IFS.Button, { type: 'secondary', size: 's', onClick: () => setModal(true) }, 'Open modal'),
      h(IFS.Button, { type: 'secondary', size: 's', onClick: () => setDrawer(true) }, 'Open drawer'),
      h(IFS.Modal, { open: modal, onOpenChange: setModal, title: 'Delete this scenario?',
        primaryAction: { label: 'Delete', onClick: () => setModal(false) }, secondaryAction: { label: 'Cancel', onClick: () => setModal(false) } },
        h('p', null, '02_Optimized and its 3 comments will be deleted. This cannot be undone.')),
      h(IFS.Drawer, { open: drawer, onOpenChange: setDrawer, title: 'Comments', collapsible: false, height: 320 },
        h('p', { className: 'd-soft' }, 'The drawer slid in from its edge in 200 ms. Close it to watch it leave in 100 ms.')));
  }
  const REDUCED = [
    ['Movement snaps or fades.', 'The 2 and 16 px distances go to 0. Drawers and the Cooper chat fade instead of sliding or growing.'],
    ['Size changes happen at once.', 'The switch knob, slider, progress bar and push-panel widths jump to their end.'],
    ['Colour and opacity fades stay.', 'They aren’t movement.'],
    ['Loops stop, except the loader.', 'Skeletons stop pulsing, the Cooper caret stops blinking. The loader keeps going at a third of its speed: it is the only sign that work is happening.'],
    ['Focus shows at once.', 'The focus ring never animates (WCAG 2.4.7).'],
    ['Tooltips can be read.', 'A 100 ms grace lets the pointer cross onto the tooltip and rest there (WCAG 1.4.13).'],
    ['Snackbars stay long enough.', 'One with an action stays at least 10 s and then waits for the next command; one without closes after 5 s. Hover or focus holds both (rule 14.12, WCAG 2.2.1).'],
  ];
  const JOBS = [
    { id: 'durations', label: 'Durations', unit: 'duration', noun: 'tokens', themes: false, common: () => one(DUR),
      list: pick(/duration/), row: tokRow(n => h(Bar, { tok: n, kind: n === '--motion-duration-0' ? 'instant' : undefined })) },
    { id: 'easing', label: 'Easing', unit: 'easing', noun: 'tokens', themes: false, common: () => one(EASE),
      list: pick(/ease/), row: tokRow(n => h(Curve, { tok: n, cls: 'mo-curve--s' })) },
    { id: 'enter-exit', label: 'Enter and exit', unit: 'distance', noun: 'tokens', themes: false,
      common: () => [h(React.Fragment, { key: 't' }, one(ENTER)),
        h('p', { key: 'p', className: 'd-soft' }, 'Try the real surfaces. Open each one, then close it to see the exit.'), h(Surfaces, { key: 's' })],
      list: pick(/distance/), row: tokRow(n => h(Surf, { label: 'Menu', d: '--motion-duration-100', dist: n, kind: n === '--motion-distance-16' ? 'arrive' : 'enter' })) },
    { id: 'loops', label: 'Loops', unit: 'loop', noun: 'tokens', themes: false,
      common: () => [h(React.Fragment, { key: 't' }, one(LOOPS)), h('p', { key: 'p', className: 'd-soft' }, 'Use the kit’s components for these; there are no copies of their own. Which loader to show, and when, is on ',
        h('a', { href: 'interaction.html#show-a-skeleton-in-the-part-that-loads' }, 'Interaction and states'), '.')],
      list: pick(/loop-(spin|pulse|blink)$/), row: tokRow() },
    { id: 'reduced', label: 'Reduced motion',
      common: () => [h('p', { key: 'p', className: 'd-soft' }, 'When someone asks their system for less motion (prefers-reduced-motion), the whole kit follows one rule. Components need nothing of their own, and the samples on this page follow the setting too.'),
        h('ul', { key: 'l', className: 'd-list' }, REDUCED.map(([t, d]) => h('li', { key: t }, h('b', null, t), ' ', d))),
        h('p', { key: 'r', className: 'd-small d-softer' }, 'Kit rules 9.11, 14.11 and 14.12. Reduced motion meets WCAG 2.3.3.')] },
    { id: 'other', label: 'Everything else', unit: 'other', noun: 'tokens', themes: false,
      common: () => [h('p', { key: 'p', className: 'd-soft' }, 'Helpers that one component uses for you, and two named exceptions. The Cooper hover runs 0.5 s on its own curves, built into the Cooper button; the slow 1.4 s cursor wander is only for demos, never for real people’s cursors.')],
      list: motion.filter(t => /end$|dash|evidence/.test(t.name)), row: tokRow() },
  ];
  mount($('#mo-controls'), h(Controls));
  mount($('#motion-ref'), h(JobTabs, { id: 'motion-tabs', label: 'Motion tokens by job', jobs: JOBS }));

  /* ---------- 4 · The motion scale ---------- */
  mount($('#mo-durations'), h(React.Fragment, null, h(IFS.Inline, { gap: '400', align: 'center', wrap: true },
    h(IFS.Button, { type: 'secondary', size: 's', iconLeft: 'arrow-refresh', onClick: play }, 'Play')),
    pick(/duration/).map(t => h('div', { key: t.name, className: 'mo-scale__row' },
      h('div', { className: 'fk-name' }, h('b', null, `${ms(t.name)} ms`), h('code', null, t.name)),
      h(Bar, { tok: t.name, kind: t.name === '--motion-duration-0' ? 'instant' : t.name === '--motion-duration-300' ? 'wait' : undefined })))));
  mount($('#mo-curves'), h(React.Fragment, null, EASE.map(r => h('div', { key: r.tok, className: 'mo-curves__item' },
    h(Curve, { tok: r.tok }), h('div', { className: 'fk-name' }, h('b', null, r.name), h('code', null, r.tok), h('span', { className: 'd-small d-softer' }, val(r.tok)))))));
  toc();
})();
