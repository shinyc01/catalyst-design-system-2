/* Interaction and states foundation page (Dec 10, the Colour v7 format): Which state to use → Do and don’t → State tokens by job
   (Dark · Light, real kit components forced into each state with their gallery `state` prop) → Keyboard shortcuts → The state scale.
   Built on window.FK (foundation-kit.js). Tokens only. */
(function () {
  const { h, $, mount, inert, ROOT, T, byName, stable, DD, Code, Steps, ThemeTable, JobTabs, Halves, fillCell, colourRow, lightReady, toc } = window.FK;
  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Token values are generated from dist/tokens.json.`;
  const box = (...kids) => h('div', { ref: inert, className: 'ix-row' }, ...kids);
  const cap = t => h('span', { className: 'd-small d-softer' }, t);

  /* ---------- 1 · Which state to use ---------- */
  mount($('#order'), h(Steps, { rows: [
    { what: 'Use a ready-made component. It already draws every state.', look: 'Components', href: ROOT + 'components/index.html',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.Button, { type: 'secondary', size: 's', state: 'hover', tabIndex: -1 }, 'Edit'), cap('hover')) },
    { what: 'No component? Use the state token for the job.', look: 'State tokens', href: '#state-tokens',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h('span', { className: 'fk-sw', style: { background: 'var(--color-state-hover)' } }), Code({ children: '--color-state-hover' })) },
    { what: 'No token fits? Pick a step from the state scale, and tell the design system team.', look: 'State scale', href: '#states',
      ex: Code({ children: 'rest → hover → pressed' }) },
  ] }));

  /* ---------- 2 · Do and don't ---------- */
  const ROWTXT = 'Substation 12 rebuild';
  mount($('#pairs-tokens'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Use the state tokens for hover, pressed and selected: var(--color-state-hover).', why: 'They change with the theme, so the hover shows in both.' },
      h(Halves, { render: () => h('span', { className: 'ix-fake-row', style: { background: 'var(--color-state-hover)' } }, ROWTXT) })),
    h(DD, { kind: 'dont', cap: 'Don’t give a component its own state colours: white at 8%.', why: 'It never changes, so in Light the hover disappears.' },
      h(Halves, { render: () => h('span', { className: 'ix-fake-row', style: { background: 'rgba(255, 255, 255, 0.08)' } }, ROWTXT) }))));
  const ladder = states => box(...states.map(([s, label]) => h('span', { key: label, className: 'ix-step' }, h(IFS.Button, { type: 'secondary', size: 's', state: s, tabIndex: -1 }, 'Edit'), cap(label))));
  mount($('#pairs-pressed'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Make pressed its own step, never the same as hover.', why: 'In Dark it sinks below hover, toward the page; in Light it presses darker. Either way a press always gives feedback.' },
      ladder([[undefined, 'Rest'], ['hover', 'Hover'], ['pressed', 'Pressed']])),
    h(DD, { kind: 'dont', cap: 'Don’t make pressed look the same as hover.', why: 'The press gives no feedback, so people press again.' },
      ladder([[undefined, 'Rest'], ['hover', 'Hover'], ['hover', 'Pressed']]))));
  mount($('#pairs-focus'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Show keyboard focus with the focus ring only.', why: 'One ring on every control, shown at once, never animated (WCAG 2.4.7, 2.4.13).' },
      box(h(IFS.Button, { type: 'secondary', size: 's', tabIndex: -1 }, 'Cancel'), h(IFS.Button, { type: 'secondary', size: 's', state: 'focus', tabIndex: -1 }, 'Edit'))),
    h(DD, { kind: 'dont', cap: 'Don’t show focus with a fill change alone.', why: 'It looks like hover, and keyboard users lose their place.' },
      box(h(IFS.Button, { type: 'secondary', size: 's', tabIndex: -1 }, 'Cancel'), h(IFS.Button, { type: 'secondary', size: 's', state: 'hover', tabIndex: -1 }, 'Edit')))));
  const rows = (cur, cue) => h('div', { className: 'ix-list', ref: inert }, ['Value frameworks', 'Value models', 'Value measures'].map(t =>
    h('span', { key: t, className: 'ix-fake-row' + (t === cur ? ' is-current' + (cue ? ' has-cue' : '') : '') }, t)));
  mount($('#pairs-current'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Give “on” and “current” a second cue besides the fill.', why: 'The fill alone is too faint to see. The label steps up to full strength, or an edge or line is added (rule 7.1).' },
      h('div', { className: 'ix-stack', ref: inert }, rows('Value models', true), h(IFS.Inline, { gap: 'stack' }, h(IFS.Chip, { selected: true, tabIndex: -1 }, 'Capital'), h(IFS.Chip, { tabIndex: -1 }, 'Operating')))),
    h(DD, { kind: 'dont', cap: 'Don’t show the current item by a faint fill alone.', why: 'Many people can’t see which item is current (WCAG 1.4.11).' },
      rows('Value models', false))));
  mount($('#pairs-disabled'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Disable only what people can’t fix here, and say why.', why: 'A permission, work in progress, an empty single text box, or a bulk action with nothing selected. The tooltip and a line near the button say why.' },
      h('div', { className: 'ix-stack' }, h(IFS.Button, { type: 'primary', size: 's', disabled: true, disabledReason: 'Only portfolio owners can publish' }, 'Publish'),
        cap('Only portfolio owners can publish.'))),
    h(DD, { kind: 'dont', cap: 'Don’t disable Save to show that a form isn’t finished.', why: 'A grey button doesn’t say what is missing or where.' },
      h('div', { className: 'ix-stack ix-form', ref: inert }, h(IFS.TextField, { label: 'Scenario name', required: true, size: 'm' }),
        h(IFS.Button, { type: 'primary', size: 's', disabled: true, disabledReason: false }, 'Save')))));
  const stat = () => h(IFS.StatCard, { title: 'Capex FY27', value: IFS.format.money(19400000), description: '6 investments' });
  const panel = (title, body) => h('div', { className: 'ix-panel' }, h('b', null, title), body);
  mount($('#show-a-skeleton-in-the-part-that-loads'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Show a skeleton only in the part that loads.', why: 'The shell, header and labels show at once. Hold the skeleton until the final state is known: never loading, then empty, then content.' },
      h('div', { className: 'ix-dash', ref: inert }, stat(), panel('Spend forecast', h(IFS.StatCard, { loading: true, title: 'Capex FY28', value: '' })))),
    h(DD, { kind: 'dont', cap: 'Don’t hide the whole page behind one loader.', why: 'People lose the parts that are ready, and the page seems slower than it is.' },
      h('div', { className: 'ix-dash ix-dash--one', ref: inert }, h(IFS.RegionState, { cause: 'loading', size: 'section', heading: 'Loading the dashboard…', announce: false })))));
  const loadError = size => h(IFS.RegionState, { cause: 'error', size, heading: 'Couldn’t load spend forecast', body: 'The server didn’t respond. Try again in a minute.', primaryAction: { label: 'Try again' } });
  mount($('#pairs-failure'), h(React.Fragment, null,
    h(DD, { kind: 'do', cap: 'Keep a failure inside the part that failed.', why: 'The rest of the page keeps working. A load failure uses the warning tone: it isn’t the person’s fault.' },
      h('div', { className: 'ix-dash ix-dash--one', ref: inert }, stat(), panel('Spend forecast', loadError('section')))),
    h(DD, { kind: 'dont', cap: 'Don’t replace the whole page when one part fails.', why: 'People lose the parts that loaded. Words for empty, error and no access are on the Content page.' },
      h('div', { className: 'ix-dash ix-dash--one', ref: inert }, loadError('full')))));

  /* ---------- 3 · State tokens by job (Dark · Light, real components in each state) ---------- */
  const B = (type, s, label, more) => h(IFS.Button, { type, size: 's', state: s, tabIndex: -1, ...(more || {}) }, label);
  const HOVER = [
    { name: 'Hover', tok: '--color-state-hover', use: 'The default hover: rows, menus, chips, cards that can be clicked.', sample: () => h(IFS.Chip, { state: 'hover', tabIndex: -1 }, 'Capital') },
    { name: 'Control hover', tok: '--color-state-control-hover', use: 'Ghost and tertiary buttons and icon buttons: one step stronger than rows.',
      sample: () => h(React.Fragment, null, B('ghost', 'hover', 'Share', { iconLeft: 'chat-share' }), h(IFS.IconButton, { icon: 'system-filter', label: 'Filter', state: 'hover', tabIndex: -1, tooltip: false })) },
    { name: 'Secondary button hover', tok: '--color-background-button-secondary-hover', use: 'The secondary button, whose rest fill is already tinted.', sample: () => B('secondary', 'hover', 'Edit') },
    { name: 'White fill hover', tok: '--color-background-neutral-stronger-hover', use: 'White fills dim on hover: the primary button, a checked box.', sample: () => B('primary', 'hover', 'Save') },
    { name: 'Strong hover', tok: '--color-state-strong-hover', use: 'Hover on a rest fill that is already 10 or 15, so hover still steps up.', cell: fillCell('--color-state-strong-hover') },
    { name: 'Menu option hover', tok: '--color-state-menu-hover', use: 'Options in a menu or select list.', cell: fillCell('--color-state-menu-hover') },
    { name: 'Nav row hover', tok: '--color-state-nav-hover', use: 'Rows in the side nav and nav bar.', sample: () => h(IFS.NavItem, { state: 'hover', tabIndex: -1 }, 'Value models') },
    { name: 'Field hover', tok: '--color-border-input-strong-hover', use: 'The fill stays; the field line steps up.', sample: () => h('div', { className: 'ix-field' }, h(IFS.TextField, { size: 'm', state: 'hover', 'aria-label': 'Scenario name', defaultValue: '02_Optimized' })) },
  ];
  const PRESSED = [
    { name: 'Pressed', tok: '--color-state-pressed', use: 'Pressed, always: below rest and hover.', sample: () => h(IFS.Chip, { state: 'pressed', tabIndex: -1 }, 'Capital') },
    { name: 'Control pressed', tok: '--color-state-control-pressed', use: 'Ghost and tertiary buttons and icon buttons.', sample: () => B('ghost', 'pressed', 'Share', { iconLeft: 'chat-share' }) },
    { name: 'Secondary button pressed', tok: '--color-background-button-secondary-pressed · --color-text-button-secondary-pressed', use: 'The fill sinks and the label softens.', sample: () => B('secondary', 'pressed', 'Edit') },
    { name: 'White fill pressed', tok: '--color-background-neutral-stronger-pressed', use: 'White fills dim further: 100, 75, then 60.', sample: () => B('primary', 'pressed', 'Save') },
    { name: 'Nav row pressed', tok: '--color-state-nav-pressed', use: 'Rows in the side nav and nav bar.', sample: () => h(IFS.NavItem, { state: 'pressed', tabIndex: -1 }, 'Value models') },
    { name: 'Selected control pressed', tok: '--color-background-checked-pressed', use: 'A checked checkbox, radio or switch.', sample: () => h(IFS.Checkbox, { defaultChecked: true, state: 'pressed', tabIndex: -1 }, 'Capital') },
  ];
  const SELECTED = [
    { name: 'Selected or current row', tok: '--color-state-selected', use: 'The selected list row and the current item, with a full-strength label. Hovering it brightens it.', cell: fillCell('--color-state-selected'), sample: () => h('span', null, 'Value models') },
    { name: 'Current nav row', tok: '--color-state-nav-current', use: 'The current page in the side nav and nav bar: the fill, and the label steps up from soft to full.', sample: () => h(IFS.NavItem, { active: true, tabIndex: -1 }, 'Value models') },
    { name: 'Selected segment', tok: '--color-state-segmented-selected', use: 'The chosen option of a segmented control. It keeps its fill on hover and press.',
      sample: () => h(IFS.SegmentedControl, { size: 's', 'aria-label': 'View', defaultValue: 'list', narrowSelect: false, options: [{ value: 'list', label: 'List' }, { value: 'map', label: 'Map' }] }) },
    { name: 'Selected chip', tok: '--color-border-selected', use: 'A chip that is on: white, with its own edge.', sample: () => h(IFS.Chip, { selected: true, tabIndex: -1 }, 'Capital') },
    { name: 'Checked', tok: '--color-background-checked', use: 'A checked checkbox or radio, a switch that is on.',
      sample: () => h(React.Fragment, null, h(IFS.Checkbox, { defaultChecked: true, tabIndex: -1 }, 'Capital'), h(IFS.Switch, { defaultChecked: true, tabIndex: -1, 'aria-label': 'Reminders' })) },
    { name: 'Tool that is on', tok: '--color-background-toggle-on · --color-icon-toggle-on', use: 'One tool on at a time (map tools, the canvas draw bar): a solid fill, no line.',
      sample: () => h(IFS.IconButton, { icon: 'system-filter', label: 'Select area', state: 'pressed', 'aria-pressed': true, tabIndex: -1, tooltip: false }) },
    { name: 'Open menu button', tok: '--color-state-control-open', use: 'A button whose menu or popover is open: one step above its hover; the caret turns up.',
      sample: () => B('ghost', undefined, 'Actions', { iconRight: 'arrow-chevron-down', 'aria-haspopup': 'menu', 'aria-expanded': true }) },
  ];
  const FOCUS = [
    { name: 'Focus ring', tok: '--focus-ring · --color-focus-outer', use: 'Every control: a 2 px blue ring on its edge. The fill doesn’t change.',
      sample: () => h(React.Fragment, null, B('secondary', 'focus', 'Edit'), h(IFS.Chip, { state: 'focus', tabIndex: -1 }, 'Capital')) },
    { name: 'Field focus', tok: '--focus-ring · --color-border-input-focus', use: 'Typing is focus: the ring and the stronger field line.', sample: () => h('div', { className: 'ix-field' }, h(IFS.TextField, { size: 'm', state: 'focus', 'aria-label': 'Scenario name', defaultValue: '02_Optimized' })) },
    { name: 'Inset ring', tok: '--focus-ring-inset', use: 'Items inside clipped lists and scroll areas, where an outside ring would be cut off.', sample: () => h('span', { className: 'ix-fake-row ix-inset' }, 'Duplicate') },
    { name: 'Offset ring', tok: '--focus-ring-offset · --focus-ring-offset-s', use: 'A ring drawn outside another ring: the Cooper field and the comment composer.', sample: () => h('span', { className: 'ix-offset' }) },
    { name: 'A ring that isn’t focus', tok: '--color-ring-gap', use: 'Selected nodes, the Cooper ring, the selected documents bar draw their gap with this, never with the focus colours.', sample: () => h('span', { className: 'ix-ring ix-ring--gap' }) },
  ];
  const DISABLED = [
    { name: 'Disabled button', tok: '--color-background-neutral-softer · --color-text-disabled', use: 'Its own disabled fill, never the rest fill. No hover. A tooltip says why.',
      sample: () => h(React.Fragment, null, B('primary', undefined, 'Publish', { disabled: true, disabledReason: false }), B('secondary', undefined, 'Edit', { disabled: true, disabledReason: false })) },
    { name: 'Disabled text and icon', tok: '--color-text-disabled · --color-icon-disabled', use: 'Text and icons you can’t use right now. They don’t need to pass contrast.',
      sample: () => h('span', { className: 'ix-dis' }, h(IFS.Icon, { name: 'system-file', size: 16 }), 'Plan.pdf') },
    { name: 'Disabled field', tok: '--color-border-input-disabled', use: 'The field line fades and the value greys out.', sample: () => h('div', { className: 'ix-field' }, h(IFS.TextField, { size: 'm', disabled: true, 'aria-label': 'Scenario name', defaultValue: '02_Optimized' })) },
    { name: 'Disabled chip', tok: '--color-border-soft', use: 'The one exception: an off chip stays clear and only its edge fades; a selected chip drops to white 10.',
      sample: () => h(React.Fragment, null, h(IFS.Chip, { disabled: true }, 'Capital'), h(IFS.Chip, { disabled: true, selected: true }, 'Operating')) },
    { name: 'Disabled selection control', tok: '--color-icon-disabled', use: 'Checkbox, radio and switch.', sample: () => h(IFS.Checkbox, { disabled: true, defaultChecked: true }, 'Capital') },
  ];
  const LOADING = [
    { name: 'Under 300 ms', tok: 'Skeleton delay', use: 'Show nothing, so nothing flashes.', sample: () => cap('Nothing') },
    { name: '300 ms to 10 s, known layout', tok: 'Skeleton loading · minDuration', use: 'A skeleton of that layout, in the part that loads, kept at least 300 ms.',
      sample: () => h('div', { className: 'ix-skel' }, h(IFS.Skeleton, { width: '70%', height: 12 }), h(IFS.Skeleton, { width: '45%', height: 12 })) },
    { name: 'Unknown shape', tok: 'RegionState cause="loading" · Spinner ring', use: 'The dotted loader.', sample: () => h(IFS.Spinner, { ring: true, size: 24 }) },
    { name: 'An action', tok: 'Button loading', use: 'The loader in place of its icon. It keeps its size and label and can’t be pressed twice.',
      sample: () => B('primary', undefined, 'Re-optimize', { loading: true, iconLeft: 'arrow-refresh' }) },
    { name: 'Over 10 s', tok: 'ProgressBar showValue', use: 'Say what is happening and how far, with Cancel where possible. The page stays usable.',
      sample: () => h('div', { className: 'ix-field' }, h(IFS.ProgressBar, { value: 40, label: 'Optimizing', showValue: true })) },
    { name: 'Adding to a list', tok: 'InlineLoading', use: 'A loader and text at the end of the list.', sample: () => h(IFS.InlineLoading, null, 'Loading more…') },
    { name: 'Field error', tok: '--color-border-danger · --color-icon-danger · --color-text-danger', use: 'Input fields and selection groups only: a danger edge, the error icon and a message, never colour alone.',
      sample: () => h('div', { className: 'ix-field' }, h(IFS.TextField, { size: 'm', 'aria-label': 'Capex cap FY28', defaultValue: '$0', error: 'Enter a cap above $0.' })) },
  ];

  const col = re => stable.filter(t => /^--color-/.test(t.name) && re.test(t.name));
  const ringRow = t => ({ key: t.name, name: t.name, meta: (byName.get(t.name) || {}).values.comfortable, use: '', sample: () => h('span', { className: 'ix-ring', style: { boxShadow: `var(${t.name})` } }) });
  const focusList = stable.filter(t => /^--focus-ring/.test(t.name) || /^--color-.*(focus|ring-gap)/.test(t.name));
  const dt = rows => h(ThemeTable, { rows });
  function mountTabs() {
    const JOBS = [
      { id: 'hover', label: 'Hover', unit: 'hover', noun: 'tokens', common: () => dt(HOVER), list: col(/hover/), row: t => colourRow(t) },
      { id: 'pressed', label: 'Pressed', unit: 'pressed', noun: 'tokens', common: () => dt(PRESSED), list: col(/pressed/), row: t => colourRow(t) },
      { id: 'selected', label: 'Selected, on and current', unit: 'selected', noun: 'tokens', common: () => dt(SELECTED),
        list: col(/selected|current|toggle|-open($|-)|checked/), row: t => colourRow(t) },
      { id: 'focus', label: 'Focus', unit: 'focus', noun: 'tokens', common: () => [h(React.Fragment, { key: 't' }, dt(FOCUS)),
        h('p', { key: 'p', className: 'd-soft' }, 'In a list, the option the keyboard is on shows hover plus the inset ring, so it shows without the pointer. In Windows High Contrast the ring becomes a Highlight outline.')],
        list: focusList, row: t => /^--focus-ring/.test(t.name) ? ringRow(t) : colourRow(t) },
      { id: 'disabled', label: 'Disabled', unit: 'disabled', noun: 'tokens', common: () => dt(DISABLED),
        list: stable.filter(t => /disabled/.test(t.name) || /^--color-background-neutral-softer(-inverse)?$/.test(t.name)), row: t => colourRow(t) },
      { id: 'loading-error', label: 'Loading and error', unit: 'error', noun: 'tokens', common: () => [h(React.Fragment, { key: 't' }, h(ThemeTable, { rows: LOADING, nameTitle: 'When' })),
        h('p', { key: 'p', className: 'd-soft' }, 'A loading region is aria-busy and says what it loads. Empty, error, no access and no results stay distinct; their words are on the ',
          h('a', { href: 'content.html#empty-states-and-loading' }, 'Content page'), '.')],
        list: ['--color-border-danger', '--color-text-danger', '--color-icon-danger'].map(n => byName.get(n)).filter(Boolean), row: t => colourRow(t) },
    ];
    mount($('#state-ref'), h(JobTabs, { id: 'state-tabs', label: 'State tokens by job', jobs: JOBS }));
  }

  /* ---------- 5 · The state scale: every family on one ladder ---------- */
  const none = () => cap('—');
  const LADDER = [
    ['Ghost button', '0 → 15 → 10', s => B('ghost', s, 'Share', { iconLeft: 'chat-share' }), null, () => B('ghost', undefined, 'Share', { iconLeft: 'chat-share', disabled: true, disabledReason: false })],
    ['Secondary button', 'tinted → hover → pressed', s => B('secondary', s, 'Edit'), null, () => B('secondary', undefined, 'Edit', { disabled: true, disabledReason: false })],
    ['Primary button', 'white 100 → 75 → 60', s => B('primary', s, 'Save'), null, () => B('primary', undefined, 'Save', { disabled: true, disabledReason: false })],
    ['Chip', '0 → 8 → 5; on is white', s => h(IFS.Chip, { state: s, tabIndex: -1 }, 'Capital'), () => h(IFS.Chip, { selected: true, tabIndex: -1 }, 'Capital'), () => h(IFS.Chip, { disabled: true }, 'Capital')],
    ['Nav row', '0 → 30 → 20; current 20', s => h(IFS.NavItem, { state: s, tabIndex: -1 }, 'Models'), () => h(IFS.NavItem, { active: true, tabIndex: -1 }, 'Models'), () => h(IFS.NavItem, { disabled: true }, 'Models')],
  ];
  const HEAD = ['Rest', 'Hover', 'Pressed', 'Selected', 'Disabled'];
  mount($('#ix-ladder'), h('div', { className: 'd-table-wrap ix-ladder' }, h('table', { className: 'd-table' },
    h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Component'), HEAD.map(x => h('th', { key: x, scope: 'col' }, x)))),
    h('tbody', null, LADDER.map(([name, steps, el, sel, dis]) => h('tr', { key: name },
      h('th', { scope: 'row' }, h('div', { className: 'fk-name' }, h('b', null, name), cap(steps))),
      [el(undefined), el('hover'), el('pressed'), sel ? sel() : none(), dis()].map((node, i) => h('td', { key: i }, h('div', { ref: inert, 'aria-hidden': 'true', className: 'fk-cell__in' }, node)))))))));

  /* Keyboard shortcuts: Hotkey on its own and in a tooltip, drawn by the kit */
  mount($('#ix-keys'), h(IFS.Inline, { gap: '500', align: 'center', wrap: true },
    h(IFS.Hotkey, null, '/'), h(IFS.Hotkey, null, IFS.cooperHotkey), h(IFS.Hotkey, null, '⌘K'), h(IFS.Hotkey, null, '⇧⌘P'),
    h(IFS.Tooltip, { inline: true, content: 'Search', hotkey: '/' })));

  lightReady.then(() => { mountTabs(); toc(); });
  toc();
})();
