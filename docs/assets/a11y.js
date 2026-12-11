/* Accessibility foundation page (Dec 10, the Colour v7 format, adapted: a page of checks, not tokens).
   Order: How to meet it (Steps) → Do and don't (real kit pairs, measured live) → What to check, by job (FK.JobTabs: each tab
   shows its checks first, then "Show all N … criteria" with the WCAG 2.2 criteria for that job; Contrast shows the main text,
   icon and edge roles measured live in Dark · Light, then every text and icon role; Full checklist shows all 18 criteria)
   → Tokens last.
   Adaptations to the v7 format: only the Contrast tab has Dark · Light columns (contrast is the one check that changes with the
   theme); the other tabs use one site-themed "Example" column (themes: false). Example cells are decorative (aria-hidden), so
   every fact is also in the Name and Check columns.
   Old anchors keep working: every rule, feature and section id maps to its tab (and row), see WHERE below.
   Rule text is the approved Dec 9 copy of this page (backup foundations-before-v7), so no rule wording changed. */
(function () {
  const { h, $, mount, inert, ROOT, DD, Pair, ThemeTable, Steps, JobTabs, goTab, T, toc, byName, contrastOn, contrastOnCard, colourRow, stable, lightReady, THEMES, Code } = window.FK;
  const txt = s => { const d = document.createElement('textarea'); d.innerHTML = s; return d.value; };
  const HTML = (html, cls, tag) => h(tag || 'span', { className: cls, dangerouslySetInnerHTML: { __html: html } });
  const quiet = node => h('div', { ref: inert, className: 'a-vis' }, node);
  const theme = () => document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const R = n => ROOT + 'kit/guide/rules.html#r-' + String(n).replace('.', '-');
  const ruleLink = n => `<a href="${R(n)}" target="_blank" rel="noopener">rule ${n}</a>`;

  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Samples are the kit’s own components; contrast and target sizes are measured live in this page.`;

  /* The rules of this page: id = old anchor, t = title, ref = kit rule links, b = text, l = list items, tok = tokens or APIs */
  const RULES = [
    {"s":"rules","id":"never-show-meaning-by-colour-alone","t":"Never show meaning by colour alone","ref":"<a href=\"../kit/guide/rules.html#r-9-3\" target=\"_blank\" rel=\"noopener\">rule 9.3</a>","b":"Some people can’t tell colours apart. A status has an icon, negatives keep the minus sign, and errors have an icon and text. Examples are on the Colour page: <a href=\"colour.html#do-and-dont\">Do and don’t</a>."},
    {"s":"rules","id":"name-icon-only-controls","t":"Name every control by what it does","ref":"<a href=\"../kit/guide/rules.html#r-9-2\" target=\"_blank\" rel=\"noopener\">rule 9.2</a> · <a href=\"../kit/guide/rules.html#r-9-21\" target=\"_blank\" rel=\"noopener\">rule 9.21</a>","b":"Voice users say what they see, and screen readers read the name. An accessible name starts with the visible label. An icon-only control has a tooltip and an <code>aria-label</code> with the same verb and object. A repeated row or card action names its object. Never add the role (“button”) or “click”.","x":["names"]},
    {"s":"rules","id":"say-why-an-action-is-disabled","t":"Say why an action is disabled","ref":"<a href=\"../kit/guide/rules.html#r-9-10\" target=\"_blank\" rel=\"noopener\">rule 9.10</a>","b":"Disable an action only when the person can’t fix the reason from this screen: a permission, something in progress, a send button for an empty message, or a bulk action with nothing selected. The reason is the tooltip and the button’s description (<code>Button disabledReason</code>), so it stays focusable. A permanent reason also shows as text nearby. An incomplete form never disables its primary action, and an action that never applies is left out, not greyed.","x":["disabled"]},
    {"s":"rules","id":"keep-tab-in-reading-order","t":"Keep Tab in reading order","ref":"<a href=\"../kit/guide/rules.html#r-9-15\" target=\"_blank\" rel=\"noopener\">rule 9.15</a> · <a href=\"../kit/guide/rules.html#r-9-16\" target=\"_blank\" rel=\"noopener\">rule 9.16</a>","b":"Keyboard users move in the order they read. Never use a positive <code>tabindex</code>. A composite, such as tabs, a segmented control, a menu or a chart’s plot, is one tab stop; the arrow keys move inside it. <code>AppShell</code> puts “Skip to content” first on every page."},
    {"s":"rules","id":"move-focus-where-the-task-starts","t":"Move focus where the task starts","ref":"<a href=\"../kit/guide/rules.html#r-9-6\" target=\"_blank\" rel=\"noopener\">rule 9.6</a> · <a href=\"../kit/guide/rules.html#r-9-17\" target=\"_blank\" rel=\"noopener\">rules 9.17, 9.18</a>","b":"A dialog or drawer focuses its first field; with no field, its title, never the ✕. Esc closes popovers, menus, drawers, panels that open over the page, the end panel over a narrow map, the expanded side-nav rail, Layers and comment callouts, and focus returns to the trigger, or to its nearest container if the trigger is gone. When none of these is open, Esc closes the newest snackbar and focus stays where it is. A modal, and a drawer with a scrim, keep Tab inside and make the rest of the page unreachable; panels and popovers never trap."},
    {"s":"rules","id":"let-people-turn-off-single-key-shortcuts","t":"Let people turn off single-key shortcuts","ref":"<a href=\"../kit/guide/rules.html#r-9-18\" target=\"_blank\" rel=\"noopener\">rule 9.18</a>","b":"A single key can fire by accident, for speech users most of all. Single-key shortcuts work only when focus is not in a text field and no modifier is held, and a user setting turns them off. “/” focuses the global search. Cooper opens with Ctrl+. on Windows and ⌘. on Mac.","tok":"<code>IFS.setShortcuts('off')</code><code>IFS.shortcutAllowed(e)</code><code>IFS.cooperHotkey</code>"},
    {"s":"rules","id":"make-tables-work-with-tab-and-enter","t":"Make tables work with Tab and Enter","ref":"<a href=\"../kit/guide/rules.html#r-9-20\" target=\"_blank\" rel=\"noopener\">rule 9.20</a>","b":"Until the phase 2 grid brings arrow keys between cells, Tab reaches every row action, including actions that show on hover. Sort and filter are real buttons in the header, and sort sets <code>aria-sort</code>. A row that opens something is one tab stop, and Enter or Space opens it. <code>Table</code> and <code>DataTable</code> do this."},
    {"s":"rules","id":"announce-what-the-screen-shows-once","t":"Announce what the screen shows, once","ref":"<a href=\"../kit/guide/rules.html#r-9-19\" target=\"_blank\" rel=\"noopener\">rule 9.19</a>","b":"An announcement says the visible message’s words and nothing more. Never announce on every keystroke or filter change: announce the result count once, after typing stops. On submit, a form moves focus to the first invalid field and announces one count.","x":["announce"]},
    {"s":"rules","id":"give-snackbars-time","t":"Give people time to read and undo","ref":"<a href=\"../kit/guide/rules.html#r-14-12\" target=\"_blank\" rel=\"noopener\">rule 14.12</a>","b":"Time alone must never take away the chance to act. The kit’s snackbar timing does this for you (<code>IFS.toast</code>, <code>IFS.useSnackbarTiming</code>):","l":["A snackbar with an action, such as Undo, stays at least 10 s. After that it closes on the person’s next command, never on time alone.","A snackbar without an action closes after 5 s by default, within 5–7 s.","Hover or keyboard focus holds either one. Moving focus, Tab, F6 and scrolling are not commands.","One action snackbar at a time. The replaced one’s action stays in the screen’s undo.","Anything a snackbar can undo can also be undone where the change shows: the item’s menu, or Ctrl+Z. The snackbar is never the only way back."]},
    {"s":"rules","id":"never-point-by-colour-shape-or-position","t":"Never point by colour, shape or position","ref":"<a href=\"../kit/guide/rules.html#r-9-26\" target=\"_blank\" rel=\"noopener\">rule 9.26</a> · <a href=\"../kit/guide/rules.html#r-9-25\" target=\"_blank\" rel=\"noopener\">rule 9.25</a>","b":"“The green button on the right” means nothing to someone who can’t see it, or on a narrow screen. Name the label or the section, and say “select”, not “click” or “tap”. Screen-reader-only text only adds what sighted people get from layout, such as “Status: At risk”, and never gives directions.","x":["sensory"]},
    {"s":"rules","id":"say-what-an-image-means","t":"Say what an image means, not how it looks","ref":"<a href=\"../kit/guide/rules.html#r-9-22\" target=\"_blank\" rel=\"noopener\">rule 9.22</a> · <a href=\"../kit/guide/rules.html#r-9-23\" target=\"_blank\" rel=\"noopener\">rules 9.23, 9.24</a>","b":"Alt text says what the image means here, without “image of”. Hide decorative images, and icons next to the same words. A status icon on its own carries its status as text. Charts and maps have their own text rules: <a href=\"dataviz.html#name-and-describe-every-chart\">Name and describe every chart</a>.","l":["Do: “Pole 4471 with a cracked crossarm, taken Oct 3, 2026.” A status icon: “At risk”.","Don’t: “IMG_2231.jpg”, “Photo”, “red triangle”."]},
    {"s":"rules","id":"name-the-page-first-in-the-tab-title","t":"Name the page first in the tab title","ref":"<a href=\"../kit/guide/rules.html#r-9-27\" target=\"_blank\" rel=\"noopener\">rule 9.27</a>","b":"People with many tabs, and screen readers, hear the title first. The title is “{page} – {module} – IFS Copperleaf”, most specific first, with en dashes. Leave the module out on a module’s own landing page. An error or empty page says so first. <code>AppShell title module</code> sets it.","l":["“Q1 2026 Strategy Framework – Value – IFS Copperleaf”","“Couldn’t load frameworks – Value – IFS Copperleaf”"]},
    {"s":"rules","id":"follow-the-heading-outline","t":"Follow the heading outline","ref":"<a href=\"../kit/guide/rules.html#r-9-5\" target=\"_blank\" rel=\"noopener\">rule 9.5</a>","b":"Screen-reader users move by headings. Heading levels follow the page outline, whatever the heading looks like: pick <code>&lt;h1&gt;</code>–<code>&lt;h4&gt;</code> for the outline and the type style for the look. Don’t skip a level."},
    {"s":"rules","id":"let-text-grow-and-reflow","t":"Let text grow and reflow","ref":"<a href=\"../kit/guide/rules.html#r-9-14\" target=\"_blank\" rel=\"noopener\">rule 9.14</a> · <a href=\"../kit/guide/rules.html#r-3-23\" target=\"_blank\" rel=\"noopener\">rule 3.23</a> · <a href=\"../kit/guide/rules.html#r-11-3\" target=\"_blank\" rel=\"noopener\">rule 11.3</a>","b":"Sizes that hold text or icons are in rem, so they follow the person’s own text size. Pages reflow to one column at 400% zoom, 320 wide. With wider line, paragraph, letter and word spacing, no text is cut off: fixed heights hold a 1.5 × line, and text that may grow wraps or truncates on purpose, with the full text in a tooltip."}
  ];
  /* What the kit builds in (the old "How the kit meets them" section), as the same kind of row */
  const BUILT = [
    { id: 'focus-ring', t: 'Focus ring', ref: ruleLink('7.3') + ' · ' + ruleLink('9.4'), tok: '<code>--focus-ring</code><code>--focus-ring-inset</code><code>--focus-ring-offset</code><code>--color-focus-outer</code>',
      b: 'One ring for every control at every size (2.0.12): a 2px blue ring on the control’s edge, 1px outside and 1px inside, with no gap, drawn above the control’s own edge. A control that already has a ring of its own (the Cooper field) takes the 2px ring right outside it. It appears at once and is never animated, because a fading ring is briefly invisible. Inside clipped lists and scroll areas, the ring is drawn inset.' },
    { id: 'target-size', t: 'Target size', ref: ruleLink('3.9') + ' · ' + ruleLink('9.1'), tok: '<code>--size-target-min</code>',
      b: 'Nothing clickable is smaller than 24 × 24, in every density. Small controls get a real 24 box, so hover and focus fill the whole target. Only four controls that must look smaller use an invisible 24 hit layer: the bare checkbox, the small switch, the slider thumb and the range-field stepper. Chart points answer within 12px of their centre.' },
    { id: 'reduced-motion', t: 'Reduced motion', ref: ruleLink('9.11'), tok: '<code>--motion-distance-16</code><code>--motion-distance-2</code>',
      b: 'When someone turns on reduced motion, one rule covers the whole kit: movement snaps or fades. Drawers and the Cooper chat fade instead of sliding; chevrons, switch knobs, sliders and progress change at once. Colour and opacity fades stay. Loops stop, except the loader, which slows to a third of its speed. The motion distance tokens drop to 0, so anything moved with them stops moving too.' },
    { id: 'forced-colours', t: 'Forced colours (Windows High Contrast)', ref: ruleLink('9.13'),
      b: 'High Contrast drops shadows, so one block in the kit redraws what would disappear. Checked in simulation; real Windows comes before 2.1.0.',
      l: ['Edges become a 1px system outline inside the box, with no change to layout.', 'Selected and current items use the system highlight. Tabs get an underline, never a fill change alone.',
        'Disabled things use the system grey. Glass turns solid with no blur.', 'Status dots and map pins keep their colour, with an edge.', 'Focus stays a highlight outline, and wins over the edge outline.',
        'Charts follow Power BI’s model: outlined marks, a dash style per line, and the Today and plan lines stay.'] },
    { id: 'reduced-transparency', t: 'Reduced transparency', ref: ruleLink('4.2'), tok: '<code>--color-surface-elevation-1-solid</code><code>--color-surface-elevation-2-solid</code><code>--color-surface-secondary-solid</code><code>IFS.setOrgGlass</code><code>IFS.setGlass</code>',
      b: 'When someone asks their system for less transparency, every glass surface switches to its solid twin, with no blur. The modal and a lifted chart card use <code>--color-surface-secondary-solid</code>. Glass over light content, such as a photo or a document preview, uses the solid twin too, so its text stays readable. Lite glass is a separate setting for slow machines and remote desktops: every glass blur drops to 10.' },
    { id: 'status-messages', t: 'Screen-reader status messages', ref: ruleLink('9.19'), tok: '<code>IFS.announce</code>',
      b: 'Two live regions, one polite and one assertive, are in the page from the moment it loads, so a message is never missed. <code>IFS.announce</code> writes into them. Snackbars, loading regions and form error counts use them, and nothing is read twice.',
      l: ['<b>Polite:</b> success, undo snackbars, background jobs and notifications, “Loaded”, a form’s error count.', '<b>Assertive:</b> an error alert, and any other blocking error that appears without focus moving.'] },
  ];
  const byId = new Map(RULES.concat(BUILT).map(r => [r.id, r]));

  /* The WCAG 2.2 AA criteria the kit's rules are written against: [criterion, level, what we do, kit rules, tab] */
  const WCAG = [
    ['1.1.1 Non-text content', 'A', 'Alt text says what an image means. Every chart has a description and a table view.', '9.22 · 9.23', 'names'],
    ['1.3.3 Sensory characteristics', 'A', 'Instructions never point by colour, shape or position.', '9.26', 'names'],
    ['1.4.1 Use of colour', 'A', 'Status always has an icon or a word; negatives keep the minus sign.', '9.3', 'names'],
    ['1.4.3, 1.4.11 Contrast', 'AA', 'Text 4.5:1, large text 3:1, interface parts, the focus ring and chart marks 3:1. Measured live in the Contrast tab.', '9.14', 'contrast'],
    ['1.4.4 Resize text', 'AA', 'Sizes are in rem, so the whole kit grows with the browser’s text size.', '11.3', 'zoom'],
    ['1.4.10 Reflow', 'AA', 'Pages reflow at 400% zoom, 320 wide. Only tables, maps and canvases scroll sideways.', '3.23', 'zoom'],
    ['1.4.12 Text spacing', 'AA', 'Wider line, letter and word spacing never cuts text off.', '9.14', 'zoom'],
    ['1.4.13 Content on hover or focus', 'AA', 'Tooltips also show on keyboard focus. Chart tooltips stay while hovered and close with Esc.', '9.4 · 14.11 · 10.6', 'keyboard'],
    ['2.1.1 Keyboard', 'A', 'Everything works with the keyboard, tables with Tab and Enter.', '9.7 · 9.20', 'keyboard'],
    ['2.1.4 Character key shortcuts', 'A', 'Single-key shortcuts can be turned off and never fire while typing.', '9.18', 'keyboard'],
    ['2.2.1 Timing adjustable', 'A', 'A snackbar with an action never closes on time alone.', '14.12', 'messages'],
    ['2.4.1 Bypass blocks', 'A', '“Skip to content” is the first tab stop of every page.', '9.16', 'keyboard'],
    ['2.4.2 Page titled', 'A', 'The tab title names the page first.', '9.27', 'names'],
    ['2.4.3 Focus order', 'A', 'Tab follows the reading order; dialogs focus where the task starts.', '9.15 · 9.17', 'keyboard'],
    ['2.4.7 Focus visible', 'AA', 'One focus ring on every control. It also meets 2.4.13 Focus appearance (AAA).', '9.4 · 7.3', 'keyboard'],
    ['2.5.3 Label in name', 'A', 'Accessible names start with the visible label.', '9.21', 'names'],
    ['2.5.8 Target size (minimum)', 'AA', 'Nothing clickable is smaller than 24 × 24.', '3.9', 'zoom'],
    ['4.1.3 Status messages', 'AA', 'Messages are announced from live regions that are always in the page.', '9.19', 'messages'],
  ];
  const wcagRow = ([c, lvl, what, rules]) => ({ key: c, name: c, note: 'Level ' + lvl + ' · kit rule ' + rules, use: what,
    sample: () => h('div', { className: 'a-vis' }, h(IFS.Indicator, { type: lvl === 'AA' ? 'info' : 'neutral', size: 's' }, 'Level ' + lvl), h('span', { className: 'a-crit' }, c.split(' ')[0].replace(',', ''))) });

  /* Kit samples for the checks */
  const min = parseFloat(((byName.get('--size-target-min') || {}).values || {}).comfortable) * 16 || 24;
  // A control measured where it is drawn: the box is read from the rendered element
  function Measured({ children, label }) {
    const ref = React.useRef(null); const [m, setM] = React.useState(null);
    React.useEffect(() => { const t = setTimeout(() => { const el = ref.current && ref.current.firstElementChild; if (!el) return; const r = el.getBoundingClientRect(); setM([Math.round(r.width), Math.round(r.height)]); }, 250); return () => clearTimeout(t); }, []);
    const ok = m && m[0] >= min - 0.5 && m[1] >= min - 0.5;
    return h('div', { className: 'a-measure' }, h('span', { ref, className: 'a-measure__el' }, children),
      h('span', { className: 'a-measure__n ' + (m ? (ok ? 'd-pass' : 'd-fail') : '') }, m ? `${m[0]} × ${m[1]} ${ok ? 'pass' : 'too small'}` : '…'), label && h('span', { className: 'ifs-sr-only' }, label));
  }
  const ring = () => h(IFS.Button, { type: 'secondary', size: 's', state: 'focus', tabIndex: -1 }, 'Save draft');
  const status = () => h(IFS.Inline, { gap: 'stack' }, h(IFS.Indicator, { type: 'success', size: 's' }, 'Approved'), h(IFS.Indicator, { type: 'danger', size: 's' }, 'Rejected'));
  const VIS = {
    'focus-ring': ring,
    'target-size': () => h(Measured, null, h(IFS.IconButton, { icon: 'copy', label: 'Copy link', size: 's', tooltip: false })),
    'reduced-motion': () => h(Code, null, 'translate: 0 var(--motion-distance-16)'),
    'forced-colours': () => h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.Button, { type: 'secondary', size: 's' }, 'Export'), h(IFS.Indicator, { type: 'warning', size: 's' }, 'At risk')),
    'reduced-transparency': () => h('span', { className: 'a-solid' }, 'Solid twin'),
    'status-messages': () => h(IFS.ToastNotification, { title: '3 investments deferred' }),
    'never-show-meaning-by-colour-alone': status,
    'name-icon-only-controls': () => h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.IconButton, { icon: 'system-trash-delete', label: 'Delete Substation 12 rebuild', tooltip: false }), h('span', { className: 'a-q' }, '“Delete Substation 12 rebuild”')),
    'say-why-an-action-is-disabled': () => h('div', { className: 'a-ex-action' }, h(IFS.Button, { type: 'primary', size: 's', disabled: true, disabledReason: 'Only portfolio owners can publish' }, 'Publish'), h('span', { className: 'a-note' }, 'Only portfolio owners can publish.')),
    'keep-tab-in-reading-order': () => h('ol', { className: 'a-order' }, ['Search', 'Filters', 'Table', 'Save'].map(x => h('li', { key: x }, x))),
    'move-focus-where-the-task-starts': () => h(IFS.TextField, { label: 'Scenario name', defaultValue: '02_Optimized', state: 'focus' }),
    'let-people-turn-off-single-key-shortcuts': () => h(IFS.Switch, { size: 's', defaultChecked: true }, 'Single-key shortcuts'),
    'make-tables-work-with-tab-and-enter': () => h('span', { className: 'a-keys' }, h('kbd', null, 'Tab'), h('kbd', null, 'Enter'), h('kbd', null, 'Space')),
    'announce-what-the-screen-shows-once': () => h('span', { className: 'a-q' }, '“12 investments found”'),
    'give-snackbars-time': () => h(IFS.ToastNotification, { title: '3 investments deferred', primaryAction: { label: 'Undo', iconLeft: 'arrow-back-up' } }),
    'never-point-by-colour-shape-or-position': () => h('p', { className: 'a-q' }, 'Select ', h('b', null, 'Rebalance weights'), ' to spread the budget again.'),
    'say-what-an-image-means': () => h('span', { className: 'a-q' }, '“Pole 4471 with a cracked crossarm, taken Oct 3, 2026.”'),
    'name-the-page-first-in-the-tab-title': () => h('span', { className: 'a-q' }, 'Q1 2026 Strategy Framework – Value – IFS Copperleaf'),
    'follow-the-heading-outline': () => h('ol', { className: 'a-order a-order--plain' }, ['h1 Page', 'h2 Section', 'h3 Group'].map(x => h('li', { key: x }, x))),
    'let-text-grow-and-reflow': () => h('span', { className: 'a-q' }, 'Text at 200%: ', h('span', { className: 'a-big' }, 'Aa')),
  };

  /* One check as a row: Example (a kit sample) · Name (title + kit rule) · Check (the whole rule) */
  function ruleRow(r, withId) {
    const use = h('div', { className: 'a-use' }, HTML(r.b, null, 'p'), r.l && h('ul', { className: 'a-list' }, r.l.map((x, i) => HTML(x, null, 'li'))),
      r.tok && HTML(r.tok, 'a-tok'));
    return { key: r.id, id: withId ? r.id : undefined, name: txt(r.t), note: HTML(r.ref, 'a-ref'), use,
      sample: VIS[r.id] ? () => h('div', { className: 'a-vis' }, VIS[r.id]()) : undefined };
  }
  const rows = ids => ids.map(id => ruleRow(byId.get(id), true));
  const one = (rs, extra) => h(ThemeTable, Object.assign({ rows: rs, themes: false, NameCell: FK.Name, useTitle: 'Check' }, extra));
  const soft = (key, ...c) => h('p', { key, className: 'd-soft' }, ...c);

  /* ---------- 1 · How to meet it ---------- */
  mount($('#order'), h(Steps, { exampleWidth: 280, rows: [
    { what: 'Use the components. They build in focus, names, keyboard and contrast.', look: 'Components', href: ROOT + 'components/index.html',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, ring(), h(IFS.Indicator, { type: 'success', size: 's' }, 'Approved')) },
    { what: 'No component? Use the colour roles, type styles and motion tokens. They already pass.', look: 'Colour roles', href: 'colour.html#colour-roles',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h('span', { style: { color: 'var(--color-text-soft)' } }, 'Secondary text'),
        h('span', { className: 'd-pass' }, contrastOn('--color-text-soft', theme(), '--color-surface-page').toFixed(1) + ':1')) },
    { what: 'Anything custom? Check it yourself with the checklist below, and tell the design system team.', look: 'What to check', href: '#by-job',
      ex: h(IFS.Checkbox, { defaultChecked: true }, 'Text 4.5:1') },
  ] }));

  /* ---------- 2 · Do and don't ---------- */
  const PAIRS = [
    [{ cap: 'Keep the focus ring on every control.', why: 'Keyboard users see where they are at once.', el: ring() },
     { cap: 'Don’t remove or hide the focus ring.', why: 'Without it, keyboard users lose their place.', el: h(IFS.Button, { type: 'secondary', size: 's', tabIndex: -1 }, 'Save draft') }],
    [{ cap: 'Show a status with an icon or a word as well as colour.', why: 'Some people can’t tell colours apart.', el: status() },
     { cap: 'Don’t show a status by colour alone.', why: 'These two dots look the same to many people.',
       el: h(IFS.Inline, { gap: 'stack' }, h(IFS.Indicator, { type: 'success', label: 'Approved' }), h(IFS.Indicator, { type: 'danger', label: 'Rejected' })) }],
    [{ cap: 'Give every field a visible label.', why: 'Screen readers read it, and it stays while people type.', el: h('div', { className: 'a-field' }, h(IFS.TextField, { label: 'Investment ID', placeholder: 'INV-2900' })) },
     { cap: 'Don’t use the placeholder as the label.', why: 'It disappears as people type, and some screen readers skip it.', el: h('div', { className: 'a-field' }, h(IFS.TextField, { 'aria-label': 'Investment ID', placeholder: 'Investment ID' })) }],
    [{ cap: 'Move things with the motion tokens.', why: 'With reduced motion on, the kit sets them to 0, so the slide becomes a fade.', el: h(Code, null, 'translate: 0 var(--motion-distance-16)') },
     { cap: 'Don’t hard-code movement.', why: 'It keeps sliding for people who asked for less motion.', el: h(Code, null, 'translate: 0 16px') }],
    [{ cap: 'Make every target at least 24 × 24.', why: 'The kit’s small icon button gives the whole box to the pointer.', el: h(Measured, null, h(IFS.IconButton, { icon: 'copy', label: 'Copy link', size: 's', tooltip: false })) },
     { cap: 'Don’t make a bare icon the target.', why: 'A 16 icon is too small to hit, and has no name or focus ring.', el: h(Measured, null, h(IFS.Icon, { name: 'copy', size: 16 })) }],
    [{ cap: 'Say why an action is disabled, in a tooltip and nearby text.', why: 'It stays focusable, so everyone can find out what unlocks it.', el: VIS['say-why-an-action-is-disabled']() },
     { cap: 'Don’t grey out an action without a reason.', why: 'Keyboard and screen-reader users can’t reach it or find out why.',
       el: h(IFS.Button, { type: 'primary', size: 's', disabled: true, disabledReason: false }, 'Publish') }],
  ];
  mount($('#pairs'), h(React.Fragment, null, PAIRS.map(([d, n], i) => h(Pair, { key: i },
    h(DD, { kind: 'do', cap: d.cap, why: d.why }, quiet(d.el)), h(DD, { kind: 'dont', cap: n.cap, why: n.why }, quiet(n.el))))));

  /* ---------- Your settings right now: read from this browser, so a reviewer sees which kit behaviour is active ---------- */
  function Settings() {
    const q = m => window.matchMedia && matchMedia(m).matches;
    const read = () => ({ motion: q('(prefers-reduced-motion: reduce)'), forced: q('(forced-colors: active)'), transp: q('(prefers-reduced-transparency: reduce)'),
      rem: parseFloat(getComputedStyle(document.documentElement).fontSize) || 16 });
    const [s, setS] = React.useState(read);
    React.useEffect(() => {
      const ms = ['(prefers-reduced-motion: reduce)', '(forced-colors: active)', '(prefers-reduced-transparency: reduce)'].map(m => matchMedia(m));
      const f = () => setS(read()); ms.forEach(m => m.addEventListener && m.addEventListener('change', f));
      return () => ms.forEach(m => m.removeEventListener && m.removeEventListener('change', f));
    }, []);
    const item = (label, on, onText, offText) => h('span', { className: 'a-setting', key: label }, label, ' ', h(IFS.Indicator, { type: on ? 'info' : 'neutral', size: 's' }, on ? onText : offText));
    return h('p', { className: 'a-settings' }, h('span', { className: 'd-softer' }, 'Your settings in this browser:'),
      item('Reduced motion', s.motion, 'On', 'Off'), item('High Contrast', s.forced, 'On', 'Off'), item('Reduced transparency', s.transp, 'On', 'Off'),
      item('Text size', s.rem !== 16, `${s.rem}px`, '16px'));
  }
  mount($('#your-settings'), h(Settings));

  /* ---------- 3 · What to check, by job ---------- */
  const USE = { '--color-text': 'Main text, titles and values.', '--color-text-soft': 'Secondary text.', '--color-text-softer': 'Meta text, captions and helper text.',
    '--color-text-placeholder': 'Hint text inside an empty field.', '--color-text-disabled': 'Text you can’t use right now. Doesn’t need to pass.',
    '--color-icon': 'Main icons.', '--color-icon-soft': 'Secondary icons.', '--color-icon-softer': 'Decorative icons and the neutral status dot.', '--color-icon-disabled': 'Icons you can’t use right now. Doesn’t need to pass.',
    '--color-border-strong': 'Edges that must be seen: a selected card, the zero line.', '--color-border-control': 'The edge of a checkbox or radio.',
    '--color-border-input-strong': 'The bottom line of a text field.', '--color-focus-outer': 'The focus ring.' };
  // Edges and the focus ring: a line through the cell, with its contrast against a card (3:1)
  const edgeRow = n => { const r = colourRow(byName.get(n) || { name: n }, 'border', USE);
    r.note = h('span', { className: 'd-small' }, 'Contrast ', THEMES.map(([th], i) => { const c = contrastOnCard(n, th);
      return h(React.Fragment, { key: th }, i ? ' · ' : '', h('span', { className: c >= 3 ? 'd-pass' : 'd-softer' }, c.toFixed(1))); }), ' (3:1)');
    return r; };
  const CONTRAST_COMMON = ['--color-text', '--color-text-soft', '--color-text-softer', '--color-text-placeholder', '--color-icon', '--color-icon-soft'];
  const contrastAll = stable.filter(t => /^--color-(text|icon)(-|$)/.test(t.name));

  const JOBS = [
    { id: 'contrast', label: 'Contrast', unit: 'text and icon', noun: 'roles', list: contrastAll, row: t => colourRow(t, null, USE),
      common: () => [soft('n', 'Text needs 4.5:1 against what is behind it; large text, icons, control edges, the focus ring and chart marks need 3:1. Disabled things don’t need to pass. Every number below is measured live on a card, in Dark and in Light; green passes.'),
        h('div', { key: 't' }, h(ThemeTable, { rows: CONTRAST_COMMON.map(n => colourRow(byName.get(n) || { name: n }, null, USE)), NameCell: FK.RoleName })),
        h('div', { key: 'e' }, h(ThemeTable, { rows: ['--color-border-strong', '--color-border-control', '--color-border-input-strong', '--color-focus-outer'].map(edgeRow), NameCell: FK.RoleName })),
        h('p', { key: 's', className: 'd-small d-softer' }, 'Kit rule ', h('a', { href: R('9.14'), target: '_blank', rel: 'noopener' }, '9.14'), '. Placeholder text passes in a field on a card; a field in a card in a card is an open decision.')] },
    { id: 'keyboard', label: 'Keyboard and focus', unit: 'keyboard and focus', noun: 'criteria', list: WCAG.filter(w => w[4] === 'keyboard'), row: wcagRow,
      common: () => [soft('n', 'Everything works with the keyboard, in reading order, with one visible focus ring. The kit builds this in; check anything custom.'),
        h('div', { key: 't', id: 'built-in' }, one(rows(['focus-ring', 'keep-tab-in-reading-order', 'move-focus-where-the-task-starts', 'let-people-turn-off-single-key-shortcuts', 'make-tables-work-with-tab-and-enter'])))] },
    { id: 'names', label: 'Names and labels', unit: 'names and labels', noun: 'criteria', list: WCAG.filter(w => w[4] === 'names'), row: wcagRow,
      common: () => [soft('n', 'Voice users say what they see, and screen readers read the name. Meaning never rests on colour, shape or position: there is always a word, an icon or a name.'),
        h('div', { key: 't' }, one(rows(['name-icon-only-controls', 'never-show-meaning-by-colour-alone', 'say-why-an-action-is-disabled', 'never-point-by-colour-shape-or-position', 'say-what-an-image-means', 'name-the-page-first-in-the-tab-title', 'follow-the-heading-outline'])))] },
    { id: 'messages', label: 'Messages and timing', unit: 'messages and timing', noun: 'criteria', list: WCAG.filter(w => w[4] === 'messages'), row: wcagRow,
      common: () => [soft('n', 'Screen readers hear what the screen shows, once, and time alone never takes away the chance to act.'),
        h('div', { key: 't' }, one(rows(['status-messages', 'announce-what-the-screen-shows-once', 'give-snackbars-time'])))] },
    { id: 'motion', label: 'Motion', unit: 'motion', noun: 'criteria',
      common: () => [soft('n', 'People’s settings win. When someone asks for less motion, the kit snaps or fades movement; anything custom must do the same.'),
        h('div', { key: 't' }, one(rows(['reduced-motion'])))] },
    { id: 'zoom', label: 'Zoom and reflow', unit: 'zoom and reflow', noun: 'criteria', list: WCAG.filter(w => w[4] === 'zoom'), row: wcagRow,
      common: () => [soft('n', 'Text grows with the person’s own text size, pages reflow to one column, and every target stays big enough to hit.'),
        h('div', { key: 't' }, one(rows(['let-text-grow-and-reflow', 'target-size']))),
        h('div', { key: 'm', id: 'target-table' }, one(TARGETS.map(([n, el]) => ({ key: n, name: n, note: `At least ${min} × ${min}`, use: h(MeasuredText, { i: n }), sample: () => h('div', { className: 'a-vis', 'data-tgt': n }, el()) })), { useTitle: 'Measured box' }))] },
    { id: 'contrast-mode', label: 'High Contrast', unit: 'High Contrast', noun: 'criteria',
      common: () => [soft('n', 'Windows High Contrast and reduced transparency change the kit, not just the page.'),
        h('div', { key: 't' }, one(rows(['forced-colours', 'reduced-transparency'])))] },
    { id: 'all', label: 'Full checklist', unit: 'WCAG 2.2', noun: 'criteria',
      common: () => [h('ul', { key: 'p', className: 'd-principles', id: 'principles' }, [['Built in, not added on', 'Focus, target size, motion and High Contrast are solved once in the kit, so components need no rules of their own.'],
        ['Never one sense alone', 'Meaning never rests on colour, shape or position. There is always a word, an icon or a name.'],
        ['People’s settings win', 'Text size, reduced motion, High Contrast and reduced transparency all change the kit, not just the page.']].map(([b, s]) => h('li', { key: b }, h('b', null, b), h('span', { className: 'd-soft' }, s)))),
        soft('n', 'The target is WCAG 2.2 AA, the level buyers check in accessibility reports. These are the criteria the kit’s rules are written against.'),
        h('div', { key: 't', id: 'targets' }, one(WCAG.map(wcagRow), { useTitle: 'What we do' }))] },
  ];
  // Target sizes, measured live (the old target table)
  const TARGETS = [
    ['Icon button, small', () => h(IFS.IconButton, { icon: 'copy', label: 'Copy link', size: 's', tooltip: false })],
    ['Button, small', () => h(IFS.Button, { type: 'secondary', size: 's' }, 'Edit')],
    ['Chip', () => h(IFS.Chip, null, 'Capital')],
    ['Icon button, medium', () => h(IFS.IconButton, { icon: 'system-trash-delete', label: 'Delete Substation 12 rebuild', size: 'm', tooltip: false })],
  ];
  function MeasuredText({ i }) {
    const [m, setM] = React.useState(null);
    React.useEffect(() => { const t = setTimeout(() => { const el = document.querySelector(`[data-tgt="${i}"] > *`); if (!el) return; const r = el.getBoundingClientRect(); setM([Math.round(r.width), Math.round(r.height)]); }, 300); return () => clearTimeout(t); }, []);
    if (!m) return h('span', null, '…');
    const ok = m[0] >= min - 0.5 && m[1] >= min - 0.5;
    return h('span', { className: ok ? 'd-pass' : 'd-fail' }, `${m[0]} × ${m[1]} ${ok ? 'pass' : 'too small'}`);
  }
  JOBS.forEach(j => { j.themes = j.id === 'contrast'; j.NameCell = j.id === 'contrast' ? FK.RoleName : FK.Name; j.useTitle = j.id === 'contrast' ? 'Use for' : 'What we do'; });

  /* ---------- Tokens: what the rules rely on ---------- */
  const TUSE = {
    '--focus-ring': 'The focus ring on every control: 2px blue on the edge (1px out, 1px in), no gap.', '--focus-ring-inset': 'Focus inside clipped lists and scroll areas.',
    '--focus-ring-offset': 'Focus right outside a 4px ring (Cooper field and composer), no gap.', '--focus-ring-offset-s': 'Focus right outside a 2px ring, no gap.',
    '--color-focus-inner': 'No longer drawn since 2.0.12 (the ring has no gap); kept until 3.0.', '--color-focus-outer': 'The blue ring of focus.', '--color-ring-gap': 'The page-coloured gap of rings that aren’t focus.',
    '--size-target-min': 'The smallest clickable box: 24 × 24, every density.',
    '--color-surface-elevation-1-solid': 'Floating glass with reduced transparency.', '--color-surface-elevation-2-solid': 'Level 2 glass with reduced transparency, and glass over light content.',
    '--color-surface-secondary-solid': 'The modal and a lifted chart card with reduced transparency.' };
  const tokRow = n => { const t = byName.get(n) || { name: n, values: {} }, v = (t.values || {}).comfortable || '';
    const sample = /^--focus-ring/.test(n) ? () => h('span', { className: 'a-tok-sw', style: { boxShadow: `var(${n})` } })
      : n === '--size-target-min' ? () => h('span', { className: 'a-tok-target' })
      : () => h('span', { className: 'fk-sw', style: { background: `var(${n})` } });
    return { key: n, name: n, meta: [v, t.alias ? '→ ' + t.alias.replace('--palette-', '').replace('--color-', '') : '', t.status && t.status !== 'stable' ? t.status : ''].filter(Boolean).join(' · '), use: TUSE[n] || '', sample }; };
  const TOKS = ['--focus-ring', '--focus-ring-inset', '--focus-ring-offset', '--focus-ring-offset-s', '--color-focus-outer', '--color-focus-inner', '--color-ring-gap', '--size-target-min',
    '--color-surface-elevation-1-solid', '--color-surface-elevation-2-solid', '--color-surface-secondary-solid'].filter(n => byName.has(n));

  /* Old anchors: section, feature and rule ids → tab (all checks sit in the tab's first table, so no list to open) */
  const WHERE = { principles: 'all', targets: 'all', rules: null, 'built-in': 'keyboard', 'your-settings': null, related: null, later: null, tokens: null };
  [['keyboard', ['focus-ring', 'keep-tab-in-reading-order', 'move-focus-where-the-task-starts', 'let-people-turn-off-single-key-shortcuts', 'make-tables-work-with-tab-and-enter']],
   ['names', ['name-icon-only-controls', 'never-show-meaning-by-colour-alone', 'say-why-an-action-is-disabled', 'never-point-by-colour-shape-or-position', 'say-what-an-image-means', 'name-the-page-first-in-the-tab-title', 'follow-the-heading-outline']],
   ['messages', ['status-messages', 'announce-what-the-screen-shows-once', 'give-snackbars-time']], ['motion', ['reduced-motion']],
   ['zoom', ['let-text-grow-and-reflow', 'target-size', 'target-table']], ['contrast-mode', ['forced-colours', 'reduced-transparency']]].forEach(([tab, ids]) => ids.forEach(id => { WHERE[id] = tab; }));
  function go() {
    const id = decodeURIComponent(location.hash.slice(1)); if (!(id in WHERE)) return;
    const tab = WHERE[id];
    if (tab) goTab('a11y-tabs', tab);
    setTimeout(() => { const el = document.getElementById(id) || (id === 'rules' || id === 'related' ? $('#by-job') : null); if (el) el.scrollIntoView({ block: el.tagName === 'TR' ? 'center' : 'start' }); }, 250);
  }
  window.addEventListener('hashchange', go);

  lightReady.then(() => {
    mount($('#jobs'), h(JobTabs, { id: 'a11y-tabs', label: 'What to check, by job', jobs: JOBS }));
    mount($('#tokens-ref'), h(ThemeTable, { rows: TOKS.map(tokRow), themes: false, NameCell: FK.RoleName }));
    setTimeout(() => { go(); toc(); }, 300);
  });
  toc();
})();
