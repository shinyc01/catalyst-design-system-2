/* Iconography page: the three sizes, the icon set (from the kit's own registry, window.IFS_ICONS), live rule samples,
   Do / Don't pairs with real kit components, and the tokens icons use. Sizes shown in the samples are measured, not typed. */
(function () {
  const { h, T, byName, mountCopy } = window.DOCS;
  const $ = s => document.querySelector(s);
  const mount = (el, node) => ReactDOM.createRoot(el).render(node);
  const NAMES = Object.keys(window.IFS_ICONS || {}).sort((a, b) => a.localeCompare(b));

  mount($('#page-status'), window.DOCS.status());
  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Icons are drawn from the kit’s own icon set (${NAMES.length} icons).`;

  /* 3 · The three sizes */
  const SAMPLE = ['system-search', 'arrow-chevron-right', 'system-calendar-date', 'status-warning-filled', 'system-trash-delete'];
  const SIZES = [[12, 'Small buttons, badges and chips.'], [16, 'The default: buttons, icon buttons, rows, menus, carets.'], [24, 'Standalone icons only, such as empty states.']];
  mount($('#ic-sizes'), h(React.Fragment, null, SIZES.map(([s, use]) => h('div', { className: 'd-ic-size', key: s },
    h('div', { className: 'd-ic-size__row', role: 'img', 'aria-label': `${SAMPLE.length} icons at ${s}` }, SAMPLE.map(n => h(IFS.Icon, { key: n, name: n, size: s }))),
    h('div', { className: 'd-ic-size__txt' }, h('b', null, s), h('span', null, use))))));

  /* The icon set browser */
  function IconSet() {
    const [q, setQ] = React.useState('');
    const [copied, setCopied] = React.useState('');
    const [all, setAll] = React.useState(false);
    const found = NAMES.filter(n => n.toLowerCase().includes(q.trim().toLowerCase()));
    const list = all || q.trim() ? found : found.slice(0, 40);
    const countText = q.trim() ? `${found.length} of ${NAMES.length} icons` : `${NAMES.length} icons`;
    window.DOCS.useAnnounceCount(countText);
    const copy = async n => {
      try { await navigator.clipboard.writeText(n); } catch (e) { /* clipboard blocked: the name is still shown */ }
      setCopied(n); IFS.announce('Copied ' + n); setTimeout(() => setCopied(c => (c === n ? '' : c)), 1500);
    };
    return h(React.Fragment, null,
      h('div', { className: 'd-ic-set__bar' },
        h('div', { className: 'd-ic-set__search' }, h(IFS.Search, { placeholder: 'Search icons', value: q, onChange: v => setQ(v) })),
        h('span', { className: 'd-ic-set__count' }, countText)),
      list.length
        ? h('ul', { className: 'd-ic-grid' }, list.map(n => h('li', { key: n },
          h('button', { type: 'button', className: 'd-ic-tile' + (copied === n ? ' is-copied' : ''), onClick: () => copy(n), 'aria-label': `Copy icon name ${n}` },
            h(IFS.Icon, { name: n, size: 16 }), h('span', null, copied === n ? 'Copied' : n)))))
        : h('p', { className: 'd-ic-empty' }, `No icons match “${q}”. Try a shorter part of the name.`),
      list.length < found.length && h('div', { className: 'd-ic-set__more' }, h(IFS.Button, { type: 'secondary', onClick: () => setAll(true) }, `Show all ${NAMES.length} icons`)));
  }
  mount($('#ic-set'), h(IconSet));

  /* Rule 6.1: the component picks the size. Each label is measured from the rendered icon. */
  function Measured({ label, children }) {
    const ref = React.useRef(null);
    const [px, setPx] = React.useState('');
    React.useEffect(() => { const svg = ref.current?.querySelector('svg.ifs-icon'); if (svg) setPx(Math.round(svg.getBoundingClientRect().width)); }, []);
    return h('div', { className: 'd-ic-cell' }, h('div', { ref }, children), h('span', null, `${label} · icon ${px}`));
  }
  mount($('#ic-component-sizes'), h(React.Fragment, null,
    h(Measured, { label: 'Button S' }, h(IFS.Button, { type: 'secondary', size: 's', iconLeft: 'system-download' }, 'Export')),
    h(Measured, { label: 'Button M' }, h(IFS.Button, { type: 'secondary', size: 'm', iconLeft: 'system-download' }, 'Export')),
    h(Measured, { label: 'Button L' }, h(IFS.Button, { type: 'secondary', size: 'l', iconLeft: 'system-download' }, 'Export')),
    h(Measured, { label: 'IconButton' }, h(IFS.IconButton, { icon: 'system-filter', label: 'Filter investments' })),
    h(Measured, { label: 'Badge' }, h(IFS.Badge, { color: 'black', iconLeft: 'lock' }, 'Locked for review')),
    h(Measured, { label: 'Chip' }, h(IFS.Chip, { iconLeft: 'system-calendar-date' }, 'FY27'))));

  /* Rule 11.4: directional icons flip; the kit does it from dir */
  function Rtl() {
    const [dir, setDir] = React.useState('ltr');
    return h(React.Fragment, null,
      h(IFS.SegmentedControl, { 'aria-label': 'Reading direction', value: dir, onChange: setDir, options: [{ value: 'ltr', label: 'Left to right' }, { value: 'rtl', label: 'Right to left' }] }),
      h('div', { className: 'd-ic-rtl-frame', dir },
        h('div', { className: 'd-ic-rtl-row' }, h('b', null, 'These flip'),
          h(IFS.Button, { type: 'ghost', iconLeft: 'arrow-left' }, 'Back to Value frameworks'),
          h(IFS.IconButton, { icon: 'arrow-chevron-left', label: 'Previous month' }),
          h(IFS.IconButton, { icon: 'arrow-chevron-right', label: 'Next month' }),
          h(IFS.Button, { type: 'secondary', iconLeft: 'arrow-back-up' }, 'Undo')),
        h('div', { className: 'd-ic-rtl-row' }, h('b', null, 'These never flip'),
          h('span', { className: 'd-ic-mark d-ic-mark--success' }, h(IFS.Icon, { name: 'status-success-filled', size: 16 }), h('span', { className: 'd-soft' }, 'Approved')),
          h('span', { className: 'd-ic-mark' }, h(IFS.Icon, { name: 'system-clock-time', size: 16 }), h('span', { className: 'd-soft' }, '3:44 AM')),
          h('span', { className: 'd-ic-mark' }, h(IFS.Icon, { name: 'arrow-trend-up', size: 16 }), h('span', { className: 'd-soft' }, '+3 pts')),
          h(IFS.IconButton, { icon: 'player-pause-filled', label: 'Pause' }))));
  }
  mount($('#ic-rtl'), h(Rtl));

  /* Rule 9.22: a status icon alone carries its status as text; next to the word it's hidden */
  mount($('#ic-status'), h(React.Fragment, null,
    h('div', { className: 'd-ic-cell' }, h(IFS.RiskStatus, { type: 'warning' }, 'At risk'), h('span', null, 'Next to the word: the icon is hidden')),
    h('div', { className: 'd-ic-cell' }, h('span', { className: 'd-ic-mark d-ic-mark--warning' }, h(IFS.Icon, { name: 'status-warning-filled', size: 16, title: 'At risk' })), h('span', null, 'On its own: named “At risk”'))));

  /* Do / Don't pairs */
  const FileRow = end => h('div', { className: 'd-ex-row' },
    h('div', { className: 'd-ic-file' }, h(IFS.Icon, { name: 'system-file', size: 16 }),
      h('div', { className: 'd-ex-row__name' }, h('b', null, 'Storm report.pdf'), h('span', null, IFS.format.fileSize(4404019)))), end);
  const PAIRS = {
    'scale': [
      { kind: 'do', cap: 'Use the artwork drawn for the size you need.',
        el: () => h('div', { className: 'd-ic-big' }, h(IFS.Icon, { name: 'system-search', size: 24 }), h(IFS.Icon, { name: 'system-calendar-date', size: 24 }), h(IFS.Icon, { name: 'system-trash-delete', size: 24 })) },
      { kind: 'dont', cap: 'Don’t stretch a smaller icon to a bigger size.', why: 'Its lines get thicker and no longer match the set.',
        el: () => h('div', { className: 'd-ic-big' }, ['system-search', 'system-calendar-date', 'system-trash-delete'].map(n => h(IFS.Icon, { key: n, name: n, size: 12, style: { width: '1.5rem', height: '1.5rem' } }))) },
    ],
    'icon-button': [
      { kind: 'do', cap: 'Use an icon button for an action shown only as an icon.',
        el: () => FileRow(h(IFS.IconButton, { icon: 'system-trash-delete', label: 'Delete file' })) },
      { kind: 'dont', cap: 'Don’t make a bare icon clickable.', why: 'It has no hover, no focus ring and a 16 px target.',
        el: () => FileRow(h('span', { className: 'd-ic-bare', onClick: () => {} }, h(IFS.Icon, { name: 'system-trash-delete', size: 16 }))) },
    ],
    'icon-name': [
      { kind: 'do', cap: 'Name the button with what it does: “Delete file”.',
        el: () => FileRow(h(IFS.IconButton, { icon: 'system-trash-delete', label: 'Delete file' })) },
      { kind: 'dont', cap: 'Don’t name the button after its icon: “Trash”.', why: 'People hear “Trash, button” and can’t tell what it does.',
        el: () => FileRow(h(IFS.IconButton, { icon: 'system-trash-delete', label: 'Trash' })) },
    ],
    'alt': [
      { kind: 'do', cap: 'Describe what the photo shows and why it matters here.',
        el: () => h('pre', { className: 'd-code' }, '<img src="pole-4471.jpg"\n  alt="', h('b', null, 'Pole 4471 with a cracked\n  crossarm, taken Oct 3, 2026.'), '">') },
      { kind: 'dont', cap: 'Don’t use the file name or “Photo” as alt text.', why: 'It says nothing about what the image shows.',
        el: () => h('pre', { className: 'd-code' }, '<img src="pole-4471.jpg"\n  alt="', h('b', null, 'IMG_2231.jpg'), '">') },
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

  /* 7 · Tokens icons use: the target size and the icon colour roles */
  const isAlpha = v => { const m = /rgba\((\d+),(\d+),(\d+),([\d.]+)\)/.exec((v || '').replace(/\s/g, '')); return !!m && +m[4] < 1 && (+m[1] + +m[2] + +m[3]) < 384; };
  const fmt = v => { const m = /rgba\((\d+),(\d+),(\d+),([\d.]+)\)/.exec((v || '').replace(/\s/g, '')); if (!m) return v;
    return '#' + [m[1], m[2], m[3]].map(n => (+n).toString(16).padStart(2, '0')).join('') + ` at ${Math.round(+m[4] * 100)}%`; };
  const USE = {
    '--size-target-min': 'The smallest box anything clickable can have: 24 × 24.',
    '--color-icon': 'Main icons.', '--color-icon-soft': 'Secondary icons.', '--color-icon-softer': 'Tertiary icons and the neutral status dot.',
    '--color-icon-disabled': 'Icons you can’t use right now.', '--color-icon-info': 'Info icon and dot.', '--color-icon-success': 'Success icon and dot.',
    '--color-icon-warning': 'Warning icon and dot.', '--color-icon-danger': 'Danger icon and dot.', '--color-cooper-icon': 'Cooper icons.',
  };
  const STATUS = { stable: ['success', 'Stable'], deprecated: ['warning', 'Deprecated'], reserved: ['neutral', 'Reserved'], held: ['neutral', 'Held'] };
  const GROUPS = [
    ['Target size', T.tokens.filter(t => t.name === '--size-target-min')],
    ['Icon colours', T.tokens.filter(t => t.group === 'color.icon' || t.name === '--color-cooper-icon')],
  ];
  const holder = $('#tokens-groups');
  holder.innerHTML = GROUPS.map(([label, toks], gi) => {
    if (!toks.length) return '';
    return `<details class="d-more"${gi < 2 ? ' open' : ''}><summary>${label} <span class="d-softer">(${toks.length})</span></summary><div class="d-table-wrap"><table class="d-table d-table--stack">
      <thead><tr><th scope="col" class="d-prev"><span class="ifs-sr-only">Preview</span></th><th scope="col">Name</th><th scope="col">Value</th><th scope="col">Use</th><th scope="col">Status</th></tr></thead><tbody>` +
      toks.map(t => {
        const v = t.values.comfortable, colour = t.type === 'color';
        const pv = colour ? `<span class="d-sw${isAlpha(v) ? ' d-chip-sw--alpha' : ''}" aria-hidden="true" style="display:block"><i style="display:block;inline-size:100%;block-size:100%;border-radius:inherit;background:var(${t.name})"></i></span>` : '';
        return `<tr><td class="d-prev">${pv}</td>
        <td><span class="d-namecell"><code>${t.name}</code><span data-copy="${t.name}"></span></span></td>
        <td data-label="Value" class="d-val"><code>${fmt(v)}</code>${t.alias ? `<br><span class="d-small d-softer">${t.alias}</span>` : ''}</td>
        <td data-label="Use" class="${USE[t.name] ? '' : 'd-softer'}">${USE[t.name] || t.name.replace(/^--color-/, '').split('-').join(' ')}</td>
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
