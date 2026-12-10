/* Accessibility page: the reader's own settings, live focus and target samples, live announcements,
   Do / Don't pairs with real kit components, and the tokens table. Values come from data/tokens.js (generated). */
(function () {
  const { h, T, byName, mountCopy } = window.DOCS;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const mount = (el, node) => ReactDOM.createRoot(el).render(node);

  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Samples are the kit’s own components; token values are generated from dist/tokens.json.`;

  /* Your settings right now: read from the browser, so a reviewer can see which kit behaviour is active */
  function Settings() {
    const q = m => window.matchMedia && matchMedia(m).matches;
    const read = () => ({
      motion: q('(prefers-reduced-motion: reduce)'), forced: q('(forced-colors: active)'), transp: q('(prefers-reduced-transparency: reduce)'),
      rem: parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
    });
    const [s, setS] = React.useState(read);
    React.useEffect(() => {
      const ms = ['(prefers-reduced-motion: reduce)', '(forced-colors: active)', '(prefers-reduced-transparency: reduce)'].map(m => matchMedia(m));
      const f = () => setS(read()); ms.forEach(m => m.addEventListener && m.addEventListener('change', f));
      return () => ms.forEach(m => m.removeEventListener && m.removeEventListener('change', f));
    }, []);
    const item = (label, on, onText, offText) => h('div', { className: 'a-setting' }, h('b', null, label),
      h(IFS.Indicator, { type: on ? 'info' : 'neutral', size: 's' }, on ? onText : offText));
    return h(React.Fragment, null,
      h('div', { className: 'a-settings__title' }, 'Your settings right now, read from this browser'),
      item('Reduced motion', s.motion, 'On: movement snaps or fades', 'Off'),
      item('High Contrast', s.forced, 'On: system colours', 'Off'),
      item('Reduced transparency', s.transp, 'On: solid surfaces', 'Off'),
      item('Text size', s.rem !== 16, `${s.rem}px: the kit grows with it`, '16px, the default'));
  }
  mount($('#your-settings'), h(Settings));

  /* Live samples */
  const SAMPLES = {
    focus: () => h(React.Fragment, null,
      h('div', { className: 'a-stage__group' }, h('span', { className: 'a-stage__cap' }, 'Press Tab to reach each one'),
        h('div', { className: 'a-stage__row' },
          h(IFS.Button, { type: 'primary' }, 'Save draft'),
          h(IFS.Button, { type: 'secondary' }, 'Cancel'),
          h(IFS.IconButton, { icon: 'system-settings', label: 'Open settings' }),
          h(IFS.Checkbox, null, 'Include deferred'),
          h(IFS.Switch, { size: 's' }, 'Show actuals'))),
      h('div', { className: 'a-stage__group' }, h('span', { className: 'a-stage__cap' }, 'The ring, drawn by the kit'),
        h('div', { className: 'a-stage__row' }, h(IFS.Button, { type: 'secondary', state: 'focus', tabIndex: -1 }, 'Focused button')))),
    announce: () => h('div', { className: 'a-stage__row' },
      h(IFS.Button, { type: 'secondary', onClick: () => IFS.toast({ title: '3 investments deferred', primaryAction: { label: 'Undo', iconLeft: 'arrow-back-up', onClick: () => IFS.toast({ title: 'Deferral undone' }) } }) }, 'Defer 3 investments'),
      h(IFS.Button, { type: 'secondary', onClick: () => IFS.toast({ title: 'Framework saved' }) }, 'Save framework')),
  };
  document.querySelectorAll('[data-sample]').forEach(el => { const f = SAMPLES[el.dataset.sample]; if (!f) { el.textContent = 'Missing example: ' + el.dataset.sample; return; } mount(el, f()); });

  /* Target size: render each control and measure its box */
  const TARGETS = [
    ['Icon button, small', () => h(IFS.IconButton, { icon: 'copy', label: 'Copy link', size: 's' })],
    ['Button, small', () => h(IFS.Button, { type: 'secondary', size: 's' }, 'Edit')],
    ['Chip', () => h(IFS.Chip, null, 'Capital')],
    ['Icon button, medium', () => h(IFS.IconButton, { icon: 'system-trash-delete', label: 'Delete Substation 12 rebuild', size: 'm' })],
  ];
  const min = parseFloat((byName.get('--size-target-min') || {}).values?.comfortable) * 16 || 24;
  const tb = $('#target-table tbody');
  tb.innerHTML = TARGETS.map(([n], i) => `<tr><td>${n}</td><td data-t="${i}"></td><td class="d-num" data-m="${i}">…</td><td class="d-num">${min} × ${min}</td></tr>`).join('');
  TARGETS.forEach(([, f], i) => mount(tb.querySelector(`[data-t="${i}"]`), f()));
  setTimeout(() => TARGETS.forEach((_, i) => {
    const el = tb.querySelector(`[data-t="${i}"]`).firstElementChild, out = tb.querySelector(`[data-m="${i}"]`);
    if (!el) { out.textContent = 'not rendered'; return; }
    const r = el.getBoundingClientRect(), ok = r.width >= min - 0.5 && r.height >= min - 0.5;
    out.className = 'd-num ' + (ok ? 'd-pass' : 'd-fail');
    out.textContent = `${Math.round(r.width)} × ${Math.round(r.height)} ${ok ? 'pass' : 'fail'}`;
  }), 400);

  /* Do / Don't */
  const PAIRS = {
    names: [
      { kind: 'do', cap: 'Name a repeated row action with its verb and its object.',
        el: () => h('pre', { className: 'd-code' }, 'h(IFS.IconButton, {\n  icon: \'system-trash-delete\',\n  label: ', h('b', null, '\'Delete Substation 12 rebuild\''), '\n})') },
      { kind: 'dont', cap: 'Don’t add the role or “click” to an accessible name.', why: 'Screen readers already say “button”; “Delete” alone says nothing in a list.',
        el: () => h('pre', { className: 'd-code' }, 'h(IFS.IconButton, {\n  icon: \'system-trash-delete\',\n  label: ', h('b', null, '\'Delete button\''), '\n})\n// or \'Click to delete\'') },
    ],
    disabled: [
      { kind: 'do', cap: 'Give a disabled action its reason, as a tooltip and nearby text.',
        el: () => h('div', { className: 'a-ex-action' }, h(IFS.Button, { type: 'primary', disabled: true, disabledReason: 'Only portfolio owners can publish' }, 'Publish'), h('span', { className: 'a-ex-action__note' }, 'Only portfolio owners can publish.')) },
      { kind: 'dont', cap: 'Don’t grey out an action without saying what unlocks it.', why: 'Keyboard and screen-reader users can’t reach it or find out why.',
        el: () => h('div', { className: 'a-ex-action' }, h(IFS.Button, { type: 'primary', disabled: true, disabledReason: false }, 'Publish')) },
    ],
    announce: [
      { kind: 'do', cap: 'Announce the visible words, politely, once the result is ready.',
        el: () => h('pre', { className: 'd-code' }, 'IFS.announce(', h('b', null, '\'12 investments found\''), ')\n// once, after typing stops\n\nIFS.announce(', h('b', null, '\'Couldn’t save the framework\''), ',\n  { assertive: true })') },
      { kind: 'dont', cap: 'Don’t announce every keystroke or a bare “Error”.', why: 'People hear a stream of numbers, or an alarm with no meaning.',
        el: () => h('pre', { className: 'd-code' }, '// on every key: ', h('b', null, '\'1 result\', \'2 results\', \'12 results\''), '\n\nIFS.announce(', h('b', null, '\'Error\''), ')\nIFS.announce(', h('b', null, '\'Saved\''), ', { assertive: true })') },
    ],
    sensory: [
      { kind: 'do', cap: 'Name the control by its label and say “select”.',
        el: () => h('p', { className: 'a-ex-text' }, 'Select ', h('b', null, 'Rebalance weights'), ' to spread the budget again.') },
      { kind: 'dont', cap: 'Don’t point at a control by its colour or position.', why: 'It fails for people who can’t see it, and on narrow screens.',
        el: () => h('p', { className: 'a-ex-text' }, 'Click the green button on the right to spread the budget again.') },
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

  /* Tokens */
  const USE = {
    '--focus-ring': 'The focus ring on every control: 2px blue on the edge (1px out, 1px in), no gap.', '--focus-ring-inset': 'Focus inside clipped lists and scroll areas.',
    '--focus-ring-offset': 'Focus right outside a 4px ring (Cooper field and composer), no gap.', '--focus-ring-offset-s': 'Focus right outside a 2px ring, no gap.',
    '--color-focus-inner': 'No longer drawn since 2.0.12 (the ring has no gap); kept until 3.0.', '--color-focus-outer': 'The blue ring of focus.', '--color-ring-gap': 'The page-coloured gap (#0f0f0f) of rings that aren’t focus.',
    '--size-target-min': 'The smallest clickable box: 24 × 24, every density.',
    '--color-surface-elevation-1-solid': 'Floating glass with reduced transparency.', '--color-surface-elevation-2-solid': 'Level 2 glass with reduced transparency, and glass over light content.',
    '--color-surface-secondary-solid': 'The modal and a lifted chart card with reduced transparency.',
  };
  const G = [
    ['Focus', ['--focus-ring', '--focus-ring-inset', '--focus-ring-offset', '--focus-ring-offset-s', '--color-focus-inner', '--color-focus-outer', '--color-ring-gap']],
    ['Target size', ['--size-target-min']],
    ['Solid twins for reduced transparency', ['--color-surface-elevation-1-solid', '--color-surface-elevation-2-solid', '--color-surface-secondary-solid']],
  ];
  const STATUS = { stable: ['success', 'Stable'], deprecated: ['warning', 'Deprecated'], reserved: ['neutral', 'Reserved'], held: ['neutral', 'Held'] };
  const isColour = v => /^#|^rgba?\(/.test(v || '');
  const rem = v => { const m = /^([\d.]+)rem$/.exec(v); return m ? ` (${+m[1] * 16}px)` : ''; };
  const holder = $('#tokens-groups');
  holder.innerHTML = G.map(([label, names]) => {
    const toks = names.map(n => byName.get(n)).filter(Boolean);
    if (!toks.length) return '';
    return `<details class="d-more" open><summary>${label} <span class="d-softer">(${toks.length})</span></summary><div class="d-table-wrap"><table class="d-table d-table--stack">
      <thead><tr><th scope="col" class="d-prev"><span class="ifs-sr-only">Preview</span></th><th scope="col">Name</th><th scope="col">Value</th><th scope="col">Use</th><th scope="col">Status</th></tr></thead><tbody>` +
      toks.map(t => { const v = t.values.comfortable;
        const prev = isColour(v) ? `<span class="d-sw" aria-hidden="true" style="display:block;background:var(${t.name})"></span>`
          : /^--focus-ring/.test(t.name) ? `<span class="d-sw" aria-hidden="true" style="display:block;background:var(--color-surface-raised);box-shadow:var(${t.name})"></span>` : '';
        return `<tr><td class="d-prev">${prev}</td><td><span class="d-namecell"><code>${t.name}</code><span data-copy="${t.name}"></span></span></td>
        <td data-label="Value" class="d-val"><code>${esc(v)}</code><span class="d-small d-softer">${rem(v)}</span>${t.alias ? `<br><span class="d-small d-softer">${t.alias}</span>` : ''}</td>
        <td data-label="Use">${esc(USE[t.name] || '')}</td><td data-label="Status" data-status="${t.status}"></td></tr>`; }).join('') + '</tbody></table></div></details>';
  }).join('');
  holder.querySelectorAll('[data-status]').forEach(el => { const [type, label] = STATUS[el.dataset.status] || STATUS.stable; mount(el, h(IFS.Indicator, { type, size: 's' }, label)); });
  mountCopy(holder);
})();
