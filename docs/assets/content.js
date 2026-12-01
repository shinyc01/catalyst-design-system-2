/* Content page: Write / Not lines, live kit samples, Do / Don't pairs with real kit components, the live formatter table
   (every output is IFS.format run in this page), and the word list. The word list is the kit's dist/words.json, which
   tools/sync-kit.mjs copies into data/words.js on every sync, so it never lags the kit. */
(function () {
  const WORDS = window.CATALYST_WORDS; // data/words.js, copied from the kit's dist/words.json by tools/sync-kit.mjs
  const { h, T } = window.DOCS;
  const $ = s => document.querySelector(s);
  const mount = (el, node) => ReactDOM.createRoot(el).render(node);
  const f = IFS.format;

  mount($('#page-status'), window.DOCS.status());
  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Number and date examples are made live by IFS.format; the word list is words.json ${WORDS.version} (${WORDS.updated}).`;

  /* Write / Not lines: an icon and a word, never colour alone */
  document.querySelectorAll('.d-ct-say li[data-say]').forEach(li => {
    const isDo = li.dataset.say === 'do';
    const text = li.innerHTML;
    li.innerHTML = `<span class="d-ct-say__k d-ct-say__k--${isDo ? 'do' : 'dont'}"><span data-i></span>${isDo ? 'Write' : 'Not'}</span><span class="d-ct-say__t">${text}</span>`;
    mount(li.querySelector('[data-i]'), h(IFS.Icon, { name: isDo ? 'system-check' : 'system-close', size: 12 }));
  });

  /* Live stages */
  const S = (id, node) => { const el = document.getElementById(id); if (el) mount(el, node); };
  S('ct-ellipsis', h(IFS.Menu, { inline: true, label: 'Scenario actions', items: [{ label: 'Rename…', icon: 'system-edit-rename' }, { label: 'Duplicate', icon: 'duplicate' }, { divider: true }, { label: 'Delete', icon: 'system-trash-delete', danger: true }] }));
  S('ct-loading', h(React.Fragment, null,
    h('div', { className: 'd-ct-col' }, h(IFS.Spinner, { text: 'Loading investments…' })),
    h('div', { className: 'd-ct-col d-ct-field' }, h('span', null, 'Re-scoring 1,621 investments…'), h(IFS.ProgressBar, { value: 40, showValue: true, label: 'Re-scoring 1,621 investments' }))));
  S('ct-ladder', h('div', { className: 'd-ct-field' }, h(IFS.TextField, { label: 'Capex constraint FY27', defaultValue: '$371M',
    hint: (WORDS.terms.find(t => t.term === 'constraint') || {}).definition, description: 'The optimization won’t plan capex above this amount.' })));
  S('ct-hotkey', h(React.Fragment, null,
    h('div', { className: 'd-ct-col' }, h(IFS.Menu, { inline: true, label: 'Edit', items: [{ label: 'Undo', icon: 'arrow-back-up', shortcut: 'Ctrl+Z' }, { label: 'Copy link', icon: 'system-link' }] }), h('span', null, 'Menu item with its shortcut')),
    h('div', { className: 'd-ct-col' }, h(IFS.Tooltip, { inline: true, content: 'Search', hotkey: '/' }), h('span', null, 'Tooltip with a single-key shortcut'))));
  S('ct-cooper', h('div', { className: 'd-ct-cooper' }, h(IFS.CooperMessage, { status: 'answered',
    text: 'Northeast slipped 10 weeks because 6 investments waited on the June storm repairs. The storm moved crews to emergency work for 7 weeks, and 4 of the 6 needed the same crew.',
    sources: [{ label: 'Outage log 2019–2026' }, { label: '02_Optimized' }, { label: 'Crew schedule FY26' }],
    followUps: ['Which investments move to FY30?', 'Show FY29 capex by portfolio'] })));
  S('ct-limits', h('div', { className: 'd-ct-limits' }, h(IFS.CooperLimitsNote)));
  S('ct-progress', h(IFS.CooperProgress, { step: 2, total: 3, label: 'Reading 4 outage reports' }));

  /* The live formatter tables */
  const fmtTable = (rows) => h('div', { className: 'd-table-wrap' }, h('table', { className: 'd-table' },
    h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Case'), h('th', { scope: 'col' }, 'Call'), h('th', { scope: 'col' }, 'Shows'))),
    h('tbody', null, rows.map(([c, call, out], i) => h('tr', { key: i }, h('td', null, c), h('td', null, h('code', null, call)), h('td', { className: 'd-ct-out' }, out))))));
  S('ct-money', fmtTable([
    ['Under $10,000: in full', 'money(8450)', f.money(8450)],
    ['Cents only when present', 'money(12.5)', f.money(12.5)],
    ['From $10,000: 3 significant digits', 'money(860000)', f.money(860000)],
    ['Millions', 'money(19400000)', f.money(19400000)],
    ['Billions', 'money(3040000000)', f.money(3040000000)],
    ['Trillions', 'money(1.2e12)', f.money(1.2e12)],
    ['Negative: the true minus sign', 'money(-1800000)', f.money(-1800000)],
    ['Negative, accounting setting', 'money(-1800000, { accounting: true })', f.money(-1800000, { accounting: true })],
    ['A change: always signed', 'change(1300000)', f.change(1300000)],
    ['A column: one unit, fixed decimals', 'money(600000, { unit: \'M\', decimals: 1 })', f.money(600000, { unit: 'M', decimals: 1 })],
    ['Forms, exports and audit: exact', 'money(19400000, { compact: false })', f.money(19400000, { compact: false })],
    ['Zero', 'money(0)', f.money(0)],
    ['A missing value (read “No value”)', 'empty()', f.empty()],
    ['A count', 'number(1621)', f.number(1621)],
    ['A unit: non-breaking space', 'number(5.1, { unit: \'min\' })', f.number(5.1, { unit: 'min' })],
    ['Percentages', 'percent(48) · percent(4.8)', `${f.percent(48)} · ${f.percent(4.8)}`],
    ['A plural, never count + “s”', 'plural(3, { one, other })', f.plural(3, { one: '# field needs attention', other: '# fields need attention' })],
  ]));
  const at = new Date(2026, 10, 12, 3, 44);
  S('ct-dates', fmtTable([
    ['The default', 'date(\'2026-11-12\')', f.date('2026-11-12')],
    ['In sentences and formal text', 'date(d, { style: \'long\' })', f.date('2026-11-12', { style: 'long' })],
    ['When the year is obvious', 'date(d, { style: \'short\' })', f.date('2026-11-12', { style: 'short' })],
    ['A month', 'date(d, { style: \'month\' })', f.date('2026-11-12', { style: 'month' })],
    ['A weekday, only when it matters', 'date(d, { style: \'weekday\' })', f.date('2026-11-13', { style: 'weekday' })],
    ['A range', 'dateRange(a, b)', f.dateRange('2026-11-12', '2026-11-18')],
    ['A time', 'time(d)', f.time(at)],
    ['A date and time', 'dateTime(d)', f.dateTime(at)],
    ['Recent activity', 'relative(d)', f.relative(new Date(Date.now() - 5 * 60000))],
    ['A fiscal year', 'fy(2027)', f.fy(2027)],
    ['A quarter', 'fy(\'2026-05-01\', { quarter: true })', f.fy(new Date(2026, 4, 1), { quarter: true })],
    ['A fiscal-year range', 'fyRange(2027, 2031)', f.fyRange(2027, 2031)],
    ['A fiscal-year header tooltip', 'fyDates(2027)', f.fyDates(2027)],
  ]));

  /* Do / Don't pairs */
  const stat = (t) => h('div', { className: 'd-ct-card' }, h(IFS.ContentCard, { title: t, description: '6 investments · ' + f.fyRange(2027, 2031) }));
  const suggestion = label => h('div', { className: 'd-ct-card' }, h(IFS.ContentCard, { cooper: true, title: 'FY29 capex is $38M over the cap',
    description: 'Deferring these 3 brings FY29 under the cap.', tertiaryAction: { children: 'Show the 3' }, primaryAction: { children: label } }));
  const modal = (title, body, p, s) => h('div', { className: 'd-ct-modal' }, h(IFS.Modal, { inline: true, title, primaryAction: { label: p }, secondaryAction: { label: s } }, h('p', null, body)));
  const MONEY = [['Substation 12 rebuild', 19400000], ['Feeder upgrade, North', 600000], ['Pole replacement program', 3040000]];
  const column = opts => h(IFS.Table, { rowHeight: 40, columns: [{ key: 'n', title: 'Investment', width: '1fr' }, { key: 'v', title: 'Cost FY27', type: 'number', width: 'auto' }],
    rows: MONEY.map(([n, v], i) => ({ id: i, n, v: f.money(v, opts) })) });
  const PAIRS = {
    'bad-news': [
      { kind: 'do', cap: 'Say what happened, the one reason and the next step.',
        el: () => h(IFS.Alert, { type: 'warning', title: 'No plan fits all 14 constraints', action: 'Adjust constraints', closable: false }, 'The FY27 budget is the tightest: raising it by $2.1M finds a plan.') },
      { kind: 'dont', cap: 'Don’t soften bad news or hide the reason.', why: '“Oops” and “couldn’t quite” sound unsure and give no way out.',
        el: () => h(IFS.Alert, { type: 'warning', title: 'Oops! Something went wrong', closable: false }, 'We couldn’t quite find a plan.') },
    ],
    'case': [
      { kind: 'do', cap: 'Use sentence case for titles, tabs, buttons and labels.', el: () => stat('Capex by fiscal year') },
      { kind: 'dont', cap: 'Don’t capitalise every word in a title.', why: 'Title Case is harder to scan and breaks the one-case rule.', el: () => stat('Capex By Fiscal Year') },
    ],
    'button-verb': [
      { kind: 'do', cap: 'Name the change in full on a Cooper suggestion.', el: () => suggestion('Defer 3 investments') },
      { kind: 'dont', cap: 'Don’t label a Cooper suggestion “Apply” or “Do it”.', why: 'People can’t tell what will change before they select it.', el: () => suggestion('Apply') },
    ],
    'switch': [
      { kind: 'do', cap: 'Write the label so that on means yes.', el: () => h(IFS.Switch, { defaultChecked: true }, 'Send reminders') },
      { kind: 'dont', cap: 'Don’t write a negative label that makes on mean no.', why: '“On” then turns something off, which is easy to get wrong.', el: () => h(IFS.Switch, { defaultChecked: true }, 'Don’t send reminders') },
    ],
    'error': [
      { kind: 'do', cap: 'Say what is needed to fix the field.',
        el: () => h('div', { className: 'd-ct-field' }, h(IFS.TextField, { label: 'Start date', defaultValue: 'Dec 4, 2026', error: 'Enter a date after Jan 1, 2027' })) },
      { kind: 'dont', cap: 'Don’t say only that the value is wrong.', why: '“Invalid input” doesn’t say what to type instead.',
        el: () => h('div', { className: 'd-ct-field' }, h(IFS.TextField, { label: 'Start date', defaultValue: 'Dec 4, 2026', error: 'Invalid input' })) },
    ],
    'success': [
      { kind: 'do', cap: 'Write success in 2–5 words, object first, past tense.',
        el: () => h('div', { className: 'd-ct-snack' }, h(IFS.Snackbar, { title: 'Investment saved' })) },
      { kind: 'dont', cap: 'Don’t celebrate success or add a “Success!” prefix.', why: 'The icon and title already say it; extra words slow people down.',
        el: () => h('div', { className: 'd-ct-snack' }, h(IFS.Snackbar, { title: 'Success! Your investment has been saved successfully.' })) },
    ],
    'confirm': [
      { kind: 'do', cap: 'Ask a question that names the action and its consequence.',
        el: () => modal('Delete this comment?', 'Mia Chen’s comment on 02_Optimized will be deleted. This cannot be undone.', 'Delete', 'Cancel') },
      { kind: 'dont', cap: 'Don’t ask “Are you sure?” with Yes and No.', why: 'People can’t tell what Yes will do or what they lose.',
        el: () => modal('Are you sure?', 'Do you want to continue?', 'Yes', 'No') },
    ],
    'empty': [
      { kind: 'do', cap: 'Name the filters and give the way out.',
        el: () => h(IFS.EmptyState, { cause: 'no-results', size: 'section', heading: 'No matches for these filters', body: 'Try a different term, or clear filters to see all frameworks.', primaryAction: { label: 'Clear filters' } }) },
      { kind: 'dont', cap: 'Don’t say “No data found” with no next step.', why: 'It sounds like a fault and leaves people stuck.',
        el: () => h(IFS.EmptyState, { cause: 'no-results', size: 'section', heading: 'Oops! No data found' }) },
    ],
    'placeholder': [
      { kind: 'do', cap: 'Use a visible label and an example value as the placeholder.',
        el: () => h('div', { className: 'd-ct-field' }, h(IFS.TextField, { label: 'Investment ID', placeholder: 'INV-2900' })) },
      { kind: 'dont', cap: 'Don’t put the instruction or label in the placeholder.', why: 'It disappears as soon as people start typing.',
        el: () => h('div', { className: 'd-ct-field' }, h(IFS.TextField, { 'aria-label': 'Investment ID', placeholder: 'Please enter the investment ID here' })) },
    ],
    'column': [
      { kind: 'do', cap: 'Use one unit and fixed decimals in a column.', el: () => h('div', { className: 'd-ct-field' }, column({ unit: 'M', decimals: 1 })) },
      { kind: 'dont', cap: 'Don’t mix K and M in one column.', why: 'Mixed units are hard to compare at a glance.', el: () => h('div', { className: 'd-ct-field' }, column({})) },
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

  /* The word list, with one search over all three lists */
  const list = a => (Array.isArray(a) ? a.join(', ') : a) || '—';
  const md = s => String(s || '').replace(/`/g, ''); // code marks from the JSON shown as plain text
  function WordList() {
    const [q, setQ] = React.useState('');
    const m = s => s.toLowerCase().includes(q.trim().toLowerCase());
    const terms = WORDS.terms.filter(t => m([t.term, t.definition, list(t.avoid), t.notes].join(' ')));
    const verbs = WORDS.verbs.filter(v => m([v.use, v.for, list(v.avoid), v.notes || ''].join(' ')));
    const banned = WORDS.banned.filter(b => m([b.avoid, b.use].join(' ')));
    const n = terms.length + verbs.length + banned.length;
    const countText = q.trim() ? `${n} matches` : `${WORDS.terms.length} terms, ${WORDS.verbs.length} UI verbs, ${WORDS.banned.length} words we don’t use`;
    window.DOCS.useAnnounceCount(countText);
    const group = (label, count, open, head, rows) => h('details', { className: 'd-more', open: open || !!q.trim() },
      h('summary', null, label, ' ', h('span', { className: 'd-softer' }, `(${count})`)),
      count ? h('div', { className: 'd-table-wrap' }, h('table', { className: 'd-table d-table--stack' },
        h('thead', null, h('tr', null, head.map(x => h('th', { scope: 'col', key: x }, x)))), h('tbody', null, rows)))
        : h('p', { className: 'd-softer' }, 'Nothing in this list matches.'));
    return h('div', { className: 'd-ct-words' },
      h('div', { className: 'd-ct-words__bar' },
        h('div', { className: 'd-ct-words__search' }, h(IFS.Search, { placeholder: 'Search the word list', value: q, onChange: v => setQ(v) })),
        h('span', { className: 'd-ct-words__count' }, countText)),
      group('Terms', terms.length, false, ['Term', 'Definition (the hint-tooltip text)', 'Don’t use', 'Status'], terms.map(t => h('tr', { key: t.term },
        h('td', null, h('span', { className: 'd-ct-term' }, t.term)),
        h('td', { 'data-label': 'Definition' }, t.definition, t.notes && t.notes !== '—' ? h('div', { className: 'd-small d-softer' }, md(t.notes)) : null),
        h('td', { 'data-label': 'Don’t use', className: 'd-ct-avoid' }, list(t.avoid)),
        h('td', { 'data-label': 'Status' }, h(IFS.Indicator, { type: t.confirmed ? 'success' : 'neutral', size: 's' }, t.confirmed ? 'Confirmed' : 'Draft'))))),
      group('UI verbs', verbs.length, false, ['Use', 'For', 'Don’t use'], verbs.map(v => h('tr', { key: v.use },
        h('td', null, h('span', { className: 'd-ct-term' }, v.use)),
        h('td', { 'data-label': 'For' }, v.for, v.notes ? h('div', { className: 'd-small d-softer' }, md(v.notes)) : null),
        h('td', { 'data-label': 'Don’t use', className: 'd-ct-avoid' }, list(v.avoid))))),
      group('Words we don’t use', banned.length, false, ['Don’t use', 'Use instead', 'Rule'], banned.map((b, i) => h('tr', { key: i },
        h('td', { className: 'd-ct-avoid' }, b.avoid), h('td', { 'data-label': 'Use instead' }, b.use), h('td', { 'data-label': 'Rule' }, b.rule)))));
  }
  mount($('#ct-words'), h(WordList));
  /* Narrow screens: tables with 3 or more columns stack, each cell labelled by its column (site.css .d-table--stack) */
  setTimeout(() => document.querySelectorAll('.d-content .d-table:not(.d-table--stack)').forEach(t => {
    const hs = [...t.querySelectorAll('thead th')].map(x => x.textContent.trim());
    if (hs.length < 3) return;
    t.classList.add('d-table--stack');
    t.querySelectorAll('tbody tr').forEach(tr => [...tr.children].forEach((td, i) => { if (i) td.dataset.label = hs[i]; }));
  }), 60);
})();
