/* Iconography and imagery foundation page (Dec 10, the Colour v7 format): Which icon to use → Do and don’t →
   Icon sizes and colours (by job) → Icon set.
   Sizes and images don't change with the theme (one sample column); icon colours do (Dark · Light columns, each fully themed).
   Every sample is a kit component (IFS.*); icon sizes in the "by component" table are measured from the rendered icon, not typed. */
(function () {
  const { h, $, mount, inert, ROOT, T, stable, ThemeTable, Steps, DD, Pair, Code, JobTabs, colourRow, contrastOnCard, lightReady, THEMES, toc } = window.FK;
  const NAMES = Object.keys(window.IFS_ICONS || {}).sort((a, b) => a.localeCompare(b));

  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Icons are drawn from the kit’s own icon set (${NAMES.length} icons).`;

  const ic = (name, size, tok, extra, iconStyle) => h('span', { className: 'ic-mark', style: Object.assign({ color: `var(${tok || '--color-icon'})` }, extra || {}) }, h(IFS.Icon, { name, size, style: iconStyle }));
  const icons = (names, size, tok) => h('span', { className: 'ic-row' }, names.map(n => h(React.Fragment, { key: n }, ic(n, size, tok))));
  const THREE = ['system-search', 'system-calendar-date', 'system-trash-delete'];

  /* ---------- 1 · Which icon to use ---------- */
  mount($('#order'), h(Steps, { rows: [
    { what: 'Use a ready-made component. It picks the icon’s size and colour for you.', look: 'Components', href: ROOT + 'components/index.html',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.Button, { type: 'secondary', size: 's', iconLeft: 'system-download' }, 'Export'), h(IFS.IconButton, { icon: 'system-filter', label: 'Filter investments' })) },
    { what: 'No component? Use an icon from the set, at the size and in the colour role for its job.', look: 'Sizes and colours', href: '#icon-roles',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, ic('system-file', 16, '--color-icon-soft'), h(Code, null, '--color-icon-soft')) },
    { what: 'No icon fits? Don’t draw or import your own: tell the design system team.', look: 'Icon set', href: '#set',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, icons(THREE, 16), h(Code, null, 'system-search')) },
  ] }));

  /* ---------- 2 · Do and don't ---------- */
  const Stage = ({ children, wide }) => h('div', { className: 'ic-fill' + (wide ? ' ic-fill--wide' : ''), ref: inert }, children);
  const FileRow = end => h('div', { className: 'ic-file' }, ic('system-file', 16, '--color-icon-soft'),
    h('div', { className: 'ic-file__name' }, h('b', null, 'Storm report.pdf'), h('span', null, IFS.format.fileSize(4404019))), end);
  const Dir = ({ flip }) => h('div', { className: 'ic-dirs' }, [['ltr', 'Left to right'], ['rtl', 'Right to left']].map(([d, label]) =>
    h('div', { key: d, className: 'ic-dir', dir: d }, h('span', { className: 'ic-dir__label' }, label),
      flip ? h(IFS.Inline, { gap: '200', align: 'center' }, ['status-success-filled', 'system-clock-time', 'arrow-trend-up'].map(n => ic(n, 16, '--color-icon', d === 'rtl' ? { transform: 'scaleX(-1)' } : null)))
        : h(IFS.Inline, { gap: '200', align: 'center' }, h(IFS.Button, { type: 'ghost', size: 's', iconLeft: 'arrow-left' }, 'Back'), h(IFS.IconButton, { icon: 'arrow-chevron-right', label: 'Next month' })))));
  mount($('#pairs'), h(React.Fragment, null,
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Use the artwork drawn for the size you need: 12, 16 or 24.', why: 'Each size is its own drawing, so its lines stay sharp and match the text beside it.' },
        h(Stage, null, icons(THREE, 24))),
      h(DD, { kind: 'dont', cap: 'Don’t stretch a smaller icon to a bigger size.', why: 'Its lines get thick and blurry and no longer match the set.' },
        h(Stage, null, h('span', { className: 'ic-row' }, THREE.map(n => h(React.Fragment, { key: n }, ic(n, 12, null, null, { inlineSize: 'var(--size-24)', blockSize: 'var(--size-24)', width: 'var(--size-24)', height: 'var(--size-24)' }))))))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Make every icon-only action an icon button.', why: 'It gets the same hover, the focus ring and a target of at least 24 × 24.' },
        h(Stage, { wide: true }, FileRow(h(IFS.IconButton, { icon: 'system-trash-delete', label: 'Delete file' })))),
      h(DD, { kind: 'dont', cap: 'Don’t make a bare icon clickable.', why: 'It has no hover, no focus ring and a target of only 16.' },
        h(Stage, { wide: true }, FileRow(ic('system-trash-delete', 16, '--color-icon-soft'))))),
    h('div', { id: 'name-icon-only-controls', className: 'ic-anchor' }, h(Pair, null,
      h(DD, { kind: 'do', cap: 'Name an icon button with a verb and an object: “Delete file”.', why: 'The label is both the tooltip and what a screen reader says.' },
        h(Stage, { wide: true }, h(IFS.Stack, { gap: 'stack' }, FileRow(h(IFS.IconButton, { icon: 'system-trash-delete', label: 'Delete file' })), h(Code, null, 'label="Delete file"')))),
      h(DD, { kind: 'dont', cap: 'Don’t name the button after its icon: “Trash”.', why: 'People hear “Trash, button” and can’t tell what it does.' },
        h(Stage, { wide: true }, h(IFS.Stack, { gap: 'stack' }, FileRow(h(IFS.IconButton, { icon: 'system-trash-delete', label: 'Trash' })), h(Code, null, 'label="Trash"')))))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Let the kit flip arrows and chevrons in right-to-left languages.', why: 'They point along the reading direction, so they turn round in Arabic or Hebrew.' },
        h(Stage, { wide: true }, h(Dir, { flip: false }))),
      h(DD, { kind: 'dont', cap: 'Don’t flip check marks, clocks, trends, media controls or logos.', why: 'They don’t point along the reading; flipped, they look wrong or mean something else.' },
        h(Stage, { wide: true }, h(Dir, { flip: true })))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Write alt text that says what the image means here.', why: 'An avatar’s name is the person’s name; a logo’s is the organisation’s name.' },
        h(Stage, null, h('code', { className: 'ic-code' }, 'alt="Pole 4471 with a cracked crossarm, taken Oct 3, 2026"'))),
      h(DD, { kind: 'dont', cap: 'Don’t use the file name, “Photo” or “Image of …” as alt text.', why: 'It says nothing about what the image shows.' },
        h(Stage, null, h('code', { className: 'ic-code' }, 'alt="IMG_2231.jpg"')))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Use the components and icon roles.', why: 'Their icons have a name or a word beside them, a 24 × 24 target and 3:1 contrast in Dark and Light, so they pass WCAG 2.2 AA.' },
        h(Stage, null, h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.Status, { kind: 'risk', type: 'warning' }, 'At risk'), h(IFS.IconButton, { icon: 'system-filter', label: 'Filter investments' })))),
      h(DD, { kind: 'dont', cap: 'Don’t let an icon or its colour carry the meaning alone.', why: 'Without a word or a name, many people can’t tell what it means.' },
        h(Stage, null, h(IFS.Inline, { gap: 'stack', align: 'center' }, ic('status-warning-filled', 16, '--color-icon-warning'), ic('status-success-filled', 16, '--color-icon-success'))))),
  ));

  /* ---------- 3 · Sizes and colours by job ---------- */
  const SIZE_ROWS = [
    { key: 's12', id: 'row-size-12', name: 'Small, 12', tok: 'size={12}', use: 'Small buttons, badges, chips, and trend arrows next to numbers.', sample: () => icons(THREE, 12) },
    { key: 's16', id: 'row-size-16', name: 'Medium, 16, the default', tok: 'size={16}', use: 'Medium and large buttons, icon buttons at every size, table, list and menu rows, and every expand, collapse and dropdown caret.', sample: () => icons(THREE, 16) },
    { key: 's24', id: 'row-size-24', name: 'Large, 24', tok: 'size={24}', use: 'Standalone icons only, such as an empty state.', sample: () => icons(THREE, 24) },
    { key: 'target', id: 'row-target', name: 'Click target', tok: '--size-target-min', note: '24 × 24 at least', use: 'The smallest box anything clickable can have. The icon keeps its size; hover and focus fill the box.',
      sample: () => h(IFS.IconButton, { icon: 'system-filter', label: 'Filter investments' }) },
    { key: 'grip', id: 'row-grip', name: 'Drag grip', tok: '16 in a 24 box', use: 'With the ghost-button hover. It takes the focus ring where the keyboard can reach it: table rows and column settings.',
      sample: () => h('span', { className: 'ic-grip' }, ic('system-drag-and-drop', 16, '--color-icon-handle')) },
  ];
  function Measured({ children }) {
    const ref = React.useRef(null);
    const [px, setPx] = React.useState('');
    React.useEffect(() => { const svg = ref.current && ref.current.querySelector('svg.ifs-icon'); if (svg) setPx(Math.round(svg.getBoundingClientRect().width)); }, []);
    return h('span', { className: 'ic-measured' }, h('span', { ref }, children), h('span', { className: 'd-small d-softer' }, px ? `icon ${px}` : ''));
  }
  const BY = [
    ['Button, size S', 'Button size="s"', 'The icon is 12.', h(IFS.Button, { type: 'secondary', size: 's', iconLeft: 'system-download' }, 'Export')],
    ['Button, size M and L', 'Button size="m"', 'The icon is 16.', h(IFS.Button, { type: 'secondary', size: 'm', iconLeft: 'system-download' }, 'Export')],
    ['Icon button', 'IconButton', 'The icon is 16 at every size. Ghost, size S by default.', h(IFS.IconButton, { icon: 'system-filter', label: 'Filter investments' })],
    ['Badge', 'Badge', 'The icon is 12.', h(IFS.Badge, { color: 'white', iconLeft: 'users-group' }, 'Team')],
    ['Chip', 'Chip', 'The icon is 12.', h(IFS.Chip, { iconLeft: 'system-calendar-date' }, 'FY27')],
  ].map(([name, tok, use, el]) => ({ key: tok, name, tok, use, sample: () => h(Measured, null, el) }));

  const ICON_USE = {
    '--color-icon': 'Main icons, next to main text and in buttons.', '--color-icon-soft': 'Icons next to secondary text.', '--color-icon-softer': 'Decorative icons.',
    '--color-icon-disabled': 'Icons you can’t use right now.', '--color-icon-inverse': 'Icons on a light fill, such as a primary button.',
    '--color-icon-disabled-inverse': 'Disabled icons on a light fill.', '--color-icon-accent-purple': 'Purple accent icons.', '--color-cooper-icon': 'Cooper icons.',
    '--color-icon-info': 'Info icon and dot.', '--color-icon-success': 'Success icon and dot.', '--color-icon-warning': 'Warning icon and dot.', '--color-icon-danger': 'Danger icon and dot.',
    '--color-icon-status-neutral': 'The neutral status dot.', '--color-icon-completed': 'A completed step.', '--color-icon-handle': 'Drag grips.',
    '--color-icon-loader-rest': 'The resting lines of the loader.', '--color-icon-loader-rest-inverse': 'The resting lines of the loader on a light fill.',
    '--color-icon-map-pin-neutral': 'A neutral map pin.', '--color-icon-map-pin-danger': 'A map pin at risk.',
  };
  const iconRoles = stable.filter(t => t.group === 'color.icon' || t.name === '--color-cooper-icon');
  const isStatus = n => /^--color-icon-(info|success|warning|danger|status-neutral|completed)$/.test(n);
  const isMain = n => /^--color-(icon|icon-soft|icon-softer|icon-disabled|icon-inverse|icon-disabled-inverse|icon-accent-purple|cooper-icon)$/.test(n);
  const contrastNote = tok => h('span', { className: 'd-small' }, 'Contrast ', THEMES.map(([th], i) => { const c = contrastOnCard(tok, th);
    return h(React.Fragment, { key: th }, i ? ' · ' : '', h('span', { className: c >= 3 ? 'd-pass' : 'd-softer' }, c.toFixed(1))); }));
  const colRow = (name, tok, use, names) => ({ key: tok, id: 'row-' + tok.replace('--color-', ''), name, tok, use, sample: () => icons(names || THREE, 16, tok) });
  const COLOURS = [
    colRow('Main icon', '--color-icon', 'Icons next to main text and in buttons.'),
    colRow('Secondary icon', '--color-icon-soft', 'Icons next to secondary text.'),
    colRow('Quiet icon', '--color-icon-softer', 'Decorative icons and the neutral status dot.'),
    colRow('Disabled icon', '--color-icon-disabled', 'Icons you can’t use right now. Don’t need to pass contrast.'),
  ];
  const st = (kind, icon, word) => () => h(React.Fragment, null, ic(icon, 16, `--color-icon-${kind}`), h('span', { style: { color: `var(--color-text-${kind})` } }, word));
  const STATUS = [
    { key: 'danger', id: 'row-icon-danger', name: 'Error', tok: '--color-icon-danger', use: 'Errors, rejected and over budget.', sample: st('danger', 'status-error-filled', 'Over budget') },
    { key: 'warning', id: 'row-icon-warning', name: 'Warning', tok: '--color-icon-warning', use: 'Needs attention soon: at risk, near a limit.', sample: st('warning', 'status-warning-triangle-filled', 'At risk') },
    { key: 'success', id: 'row-icon-success', name: 'Success', tok: '--color-icon-success', use: 'Done or approved.', sample: st('success', 'status-success-filled', 'Approved') },
    { key: 'info', id: 'row-icon-info', name: 'Info', tok: '--color-icon-info', use: 'Neutral information.', sample: st('info', 'status-info-filled', 'Updated today') },
  ];
  const IMAGES = [
    { key: 'avatar', id: 'row-avatar', name: 'A person', tok: 'Avatar', use: 'Its name for screen readers is the person’s name; Cooper’s is “Cooper”.',
      sample: () => h(IFS.Inline, { gap: '200', align: 'center' }, h(IFS.Avatar, { name: 'Jane Doe', type: 'dark-blue', size: 'm' }), h(IFS.Avatar, { type: 'cooper', size: 'm' })) },
    { key: 'logo', id: 'row-logo', name: 'The logo', tok: 'Logo', use: 'In the nav bar and on the log-in screen. Its name is the organisation’s name.', sample: () => h(IFS.Logo, { height: 20 }) },
    { key: 'photo', id: 'row-photo', name: 'A photo', tok: 'img alt', use: 'Alt text says what the photo shows and why it matters here. A decorative image has empty alt text, so it is skipped.',
      sample: () => ic('system-image', 24, '--color-icon-soft') },
    { key: 'text', id: 'row-text-in-images', name: 'Text beside images', note: 'Real text, never in the image', use: 'Text drawn into an image can’t be translated, resized or read aloud. Put it beside the image.',
      sample: () => h(IFS.Inline, { gap: '200', align: 'center' }, ic('system-image', 24, '--color-icon-soft'), h('span', null, 'Pole 4471, Oct 3')) },
  ];

  const one = rs => h(ThemeTable, { rows: rs, themes: false });
  const row = t => colourRow(t, 'icon', ICON_USE);
  const JOBS = [
    { id: 'sizes', label: 'Sizes', themes: false,
      common: () => h(React.Fragment, null, one(SIZE_ROWS), h('h3', { id: 'sizes-by-component' }, 'The size each component uses'),
        h('p', { className: 'd-soft' }, 'Pass an icon name to the component and it picks the size. The size follows the component, never the density. Sizes below are measured from the kit.'),
        h(ThemeTable, { rows: BY, themes: false, nameTitle: 'Component', useTitle: 'Icon size' })) },
    { id: 'colours', label: 'Colours', unit: 'colour', noun: 'roles', common: () => h(ThemeTable, { rows: COLOURS }), list: iconRoles.filter(t => isMain(t.name)), row },
    { id: 'status', label: 'Status', unit: 'status', noun: 'roles',
      common: () => h(React.Fragment, null, h(ThemeTable, { rows: STATUS }),
        h('p', { className: 'd-soft' }, 'Always add a word. Next to its word, a status icon is hidden from screen readers; on its own it carries the status as text, such as “At risk”. For a status label use ',
          h('a', { href: ROOT + 'components/indicator.html' }, 'Indicator'), '.')),
      list: iconRoles.filter(t => isStatus(t.name)), row },
    { id: 'other', label: 'Everything else', unit: 'other', noun: 'roles',
      common: () => h('p', { className: 'd-soft' }, 'Icon roles for one component each: the loader, switches, drag grips, map pins and focus. Components use these for you.'),
      list: iconRoles.filter(t => !isMain(t.name) && !isStatus(t.name)), row },
    { id: 'images', label: 'Images', themes: false, common: () => one(IMAGES) },
  ];

  lightReady.then(() => {
    [...COLOURS, ...STATUS].forEach(r => { r.note = contrastNote(r.tok); });
    mount($('#roles-ref'), h(JobTabs, { id: 'icon-tabs', jobs: JOBS, label: 'Icon sizes and colours by job' }));
    toc();
  });

  /* ---------- 4 · Icon set: every icon in the kit, search, select to copy the name ---------- */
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
      h('div', { className: 'ic-set__bar' },
        h('div', { className: 'ic-set__search' }, h(IFS.Search, { placeholder: 'Search icons', value: q, onChange: v => setQ(v) })),
        h('span', { className: 'ic-set__count' }, countText)),
      list.length
        ? h('ul', { className: 'ic-grid' }, list.map(n => h('li', { key: n },
          h('button', { type: 'button', className: 'ic-tile' + (copied === n ? ' is-copied' : ''), onClick: () => copy(n), 'aria-label': `Copy icon name ${n}` },
            h(IFS.Icon, { name: n, size: 16 }), h('span', null, copied === n ? 'Copied' : n)))))
        : h('p', { className: 'd-softer' }, `No icons match “${q}”. Try a shorter part of the name.`),
      list.length < found.length && h('div', { className: 'ic-set__more' }, h(IFS.Button, { type: 'secondary', onClick: () => setAll(true) }, `Show all ${NAMES.length} icons`)));
  }
  mount($('#ic-set'), h(IconSet));
  toc();
})();
