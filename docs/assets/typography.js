/* Typography foundation page (Dec 10, the Colour v7 format): Which text style to use → Do and don’t → Text styles (by job, with a
   worked example) → Type scale (sizes per density, families, weights, letter-spacing).
   Type doesn't change with the theme, so every table has one sample column in the site's theme (ThemeTable themes:false).
   Every sample is drawn with the kit (IFS.* components, --font-* tokens); every value comes from data/tokens.js (generated). */
(function () {
  const { h, $, mount, esc, inert, ROOT, T, byName, RoleName, ThemeTable, Steps, DD, Pair, Code, JobTabs, goTab, toc } = window.FK;
  const DENS = ['compact', 'comfortable', 'spacious'];
  const DL = { spacious: 'Spacious', comfortable: 'Comfortable', compact: 'Compact' };

  /* rem -> px for people: "0.875rem/1.25rem" -> "14/20", "1rem" -> "16" */
  const num = v => { const m = /^(-?[\d.]+)(rem|px)$/.exec(String(v).trim()); return m ? +(+m[1] * (m[2] === 'rem' ? 16 : 1)).toFixed(2) : null; };
  const pxs = v => { if (v == null) return ''; const s = String(v); if (s.includes('/')) return s.split('/').map(p => num(p) ?? p).join('/'); const n = num(s); return n == null ? s : String(n); };
  const fontParts = v => { const m = /^(\d+)\s+([\d.]+rem\/[\d.]+rem)\s+"([^"]+)"/.exec(v || ''); return m ? { w: m[1], size: pxs(m[2]), fam: m[3] } : null; };
  const vals = n => (byName.get(n) || {}).values || {};
  const signed = v => { const n = parseFloat(v); return !n ? '0' : (n < 0 ? '−' + Math.abs(n) : '+' + n); };
  const style = key => ({ font: `var(--font-${key})`, letterSpacing: `var(--font-${key}-tracking)` });
  const spec = key => { const f = fontParts(vals('--font-' + key).comfortable) || {}; return `${f.size} · weight ${f.w} · tracking ${signed(vals('--font-' + key + '-tracking').comfortable || '0')}`; };
  const perDensity = key => { const v = vals('--font-' + key); return DENS.map(d => `${DL[d]} ${(fontParts(v[d]) || {}).size || pxs(v[d])}`).join(' · '); };

  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Token values are generated from dist/tokens.json.`;

  /* ---------- 1 · Which text style to use ---------- */
  mount($('#order'), h(Steps, { rows: [
    { what: 'Use a ready-made component. Its text styles are already picked.', look: 'Components', href: ROOT + 'components/index.html',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.Button, { type: 'primary', size: 's' }, 'Save'), h(IFS.Indicator, { type: 'success', size: 's' }, 'Approved')) },
    { what: 'No component? Pick the text style for the job the text does.', look: 'Text styles', href: '#text-styles',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h('span', { className: 'ty-nowrap', style: style('heading-h4-semibold') }, 'Card title'), h(Code, null, '--font-heading-h4-semibold')) },
    { what: 'No style fits? Use the type scale, and tell the design system team.', look: 'Type scale', href: '#scale',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h('span', { style: { font: 'var(--font-weight-medium) var(--font-size-h3) var(--font-family-text)' } }, 'Ag'), h(Code, null, '--font-size-h3')) },
  ] }));

  /* ---------- 2 · Do and don't: real kit components ---------- */
  const Fill = ({ children, wide }) => h('div', { className: 'ty-fill' + (wide ? ' ty-fill--wide' : ''), ref: inert, 'data-sample': '', 'data-density': 'comfortable' }, children);
  const rows = [
    { id: 1, name: 'Substation 12', portfolio: 'Capital', spend: '$4.8M' },
    { id: 2, name: 'Feeder upgrade', portfolio: 'Capital', spend: '$12.1M' },
    { id: 3, name: 'Pole inspection', portfolio: 'Operating', spend: '$0.9M' },
  ];
  const cols = bold => [
    { key: 'name', title: 'Investment', primary: true },
    { key: 'portfolio', title: 'Portfolio', type: bold ? 'custom' : 'text', render: bold ? r => h('span', { style: style('label-m-medium') }, r.portfolio) : undefined },
    { key: 'spend', title: 'Spend', type: bold ? 'custom' : 'number', align: 'end', render: bold ? r => h('span', { style: style('label-m-medium') }, r.spend) : undefined },
  ];
  const figures = ['$1,111.11', '$48,250.00', '$11,111.10', '$80,008.00'];
  const H3 = t => h('div', { style: style('heading-h3-medium') }, t);
  mount($('#pairs'), h(React.Fragment, null,
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Use a text style: var(--font-label-m-medium).', why: 'It follows the density and the person’s own text size.' },
        h(Fill, null, h(IFS.Stack, { gap: 'stack' }, h('span', { style: style('label-m-medium') }, 'Substation 12 rebuild'), h(Code, null, 'font: var(--font-label-m-medium)')))),
      h(DD, { kind: 'dont', cap: 'Don’t type a size, weight or letter-spacing as a number.', why: 'A typed value never changes with density or the browser’s text size.' },
        h(Fill, null, h(IFS.Stack, { gap: 'stack' }, h('span', { style: style('label-m-medium') }, 'Substation 12 rebuild'), h(Code, null, 'font: 500 14px/20px Inter'))))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Keep headings in order: H3 for a page section, H4 for the cards in it.', why: 'H2 is the page title, H3 a section, H4 a container. Don’t skip a level.' },
        h(Fill, null, h(IFS.Stack, { gap: 'stack' }, H3('Active investments'), h(IFS.ContentCard, { size: 's', title: 'Substation 12 rebuild', description: 'Replace two transformers.' })))),
      h(DD, { kind: 'dont', cap: 'Don’t use H1 or H2 as a title inside a card.', why: 'They belong to the page; inside a card they break the order.' },
        h(Fill, null, h(IFS.Stack, { gap: 'stack' }, H3('Active investments'), h(IFS.ContentCard, { size: 's', title: h('span', { style: style('heading-h2-medium') }, 'Substation 12'), description: 'Replace two transformers.' }))))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Put a label next to every big number: use a stat card.', why: 'The number then says what it counts.' },
        h(Fill, null, h(IFS.StatCard, { title: 'Capex this year', value: '$48.2M', description: 'Across 214 investments' }))),
      h(DD, { kind: 'dont', cap: 'Don’t show a big number on its own.', why: 'People can’t tell what the number counts.' },
        h(Fill, null, h('div', { className: 't-numeric', style: style('heading-h2-medium') }, '$48.2M')))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Use Body/M in a soft colour for meta text.', why: 'Small text is only for footnotes and tiny shapes, such as chart axis labels.' },
        h(Fill, null, h(IFS.ContentCard, { size: 's', title: 'Substation 12 rebuild', description: 'Capital · FY27', meta: '2 days ago' }))),
      h(DD, { kind: 'dont', cap: 'Don’t shrink meta, statuses or labels to Small.', why: 'Small text is hard to read for long.' },
        h(Fill, null, h(IFS.ContentCard, { size: 's', title: 'Substation 12 rebuild', description: h('span', { style: style('body-s-regular') }, 'Capital · FY27'), meta: h('span', { style: style('body-s-regular') }, '2 days ago') })))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Give each weight one meaning: medium for names, regular for the rest.', why: 'In a table only the name column is medium. Semibold is for H4 only.' },
        h(Fill, { wide: true }, h(IFS.Table, { columns: cols(false), rows }))),
      h(DD, { kind: 'dont', cap: 'Don’t make every cell medium.', why: 'When everything is strong, the names stop standing out.' },
        h(Fill, { wide: true }, h(IFS.Table, { columns: cols(true), rows })))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Write in sentence case: only the first word and names get a capital.', why: 'The same for titles, buttons, statuses and column headers. Write the case into the text.' },
        h(Fill, null, h(IFS.ContentCard, { size: 's', title: 'Capex by fiscal year', description: 'Planned spend, all portfolios' }))),
      h(DD, { kind: 'dont', cap: 'Don’t capitalise every word, or write in capitals.', why: 'It is harder to scan, and capitals read as shouting.' },
        h(Fill, null, h(IFS.ContentCard, { size: 's', title: 'Capex By Fiscal Year', description: 'Planned Spend, All Portfolios' })))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Use same-width digits for numbers people compare.', why: 'Tables, big numbers, chart text and counters: the columns line up.' },
        h(Fill, null, h('div', { className: 'ty-figs t-numeric', style: style('label-m-medium') }, figures.map(f => h('span', { key: f }, f))))),
      h(DD, { kind: 'dont', cap: 'Don’t use normal digits in a column of numbers.', why: 'The digits have different widths, so the column wobbles.' },
        h(Fill, null, h('div', { className: 'ty-figs ty-figs--prop', style: style('label-m-medium') }, figures.map(f => h('span', { key: f }, f)))))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Let buttons wrap to a new row when space runs out.', why: 'Buttons, tabs, navigation and menu items never truncate.' },
        h(Fill, null, h('div', { className: 'ty-narrow' }, h(IFS.Inline, { gap: '200', wrap: true }, h(IFS.Button, { type: 'tertiary' }, 'Cancel'), h(IFS.Button, { type: 'primary' }, 'Send for approval'))))),
      h(DD, { kind: 'dont', cap: 'Don’t truncate a button label.', why: 'People can’t act on a label they can’t read.' },
        h(Fill, null, h('div', { className: 'ty-narrow' }, h(IFS.Inline, { gap: '200' }, h(IFS.Button, { type: 'tertiary' }, 'Cancel'), h(IFS.Button, { type: 'primary', className: 'ty-cut' }, h('span', { className: 't-truncate' }, 'Send for approval'))))))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Truncate file names and IDs in the middle.', why: 'Names and titles truncate with “…” and show the full text in a tooltip.' },
        h(Fill, null, h('div', { className: 'ty-narrow', style: style('label-m-medium') }, h(IFS.TruncatedText, { mode: 'middle' }, 'Southern_feeder_condition_report_FY27_v3.xlsx')))),
      h(DD, { kind: 'dont', cap: 'Don’t cut the end off a file name.', why: 'The end often tells files apart: the version and the type.' },
        h(Fill, null, h('div', { className: 'ty-narrow', style: style('label-m-medium') }, h(IFS.TruncatedText, { mode: 'end' }, 'Southern_feeder_condition_report_FY27_v3.xlsx'))))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Use the components and text styles.', why: 'They pass WCAG 2.2 AA: sizes are in rem, so text grows with the browser’s text size, nothing is smaller than 11, and headings stay in order.' },
        h(Fill, null, h(IFS.Stack, { gap: 'stack' }, h('span', { style: style('heading-h4-semibold') }, 'Spend by fiscal year'), h('span', { style: style('body-m-regular') }, 'Planned spend, all portfolios'), h(Code, null, 'font: var(--font-body-m-regular)')))),
      h(DD, { kind: 'dont', cap: 'Don’t set text in px or below the scale.', why: 'Text in px doesn’t grow when people raise their text size, and text below 11 is hard to read.' },
        h(Fill, null, h(IFS.Stack, { gap: 'stack' }, h('span', { style: style('heading-h4-semibold') }, 'Spend by fiscal year'), h('span', { className: 'ty-tiny' }, 'Planned spend, all portfolios'), h(Code, null, 'font-size: 8px'))))),
  ));

  /* ---------- 3 · Text styles by job ---------- */
  const row = (key, name, text, use, extra) => Object.assign({ key, id: 'row-' + key, name, tok: '--font-' + key, note: spec(key), use, density: 'comfortable',
    sample: () => h('span', { className: 'ty-sample', style: style(key) }, text) }, extra || {});
  const HEADINGS = [
    row('heading-h1-medium', 'H1', 'Create a portfolio', 'A hero or form page title. Rare.'),
    row('heading-h2-medium', 'H2', 'Investments', 'The page title in the page header (PageHeader), once per page.'),
    row('heading-h3-medium', 'H3', 'Recently viewed', 'A page section on the page background, not in a container.'),
    row('heading-h4-semibold', 'H4', 'Spend by fiscal year', 'The title of a card, panel, dialog, drawer, chart card or empty state.'),
  ];
  const BODY = [
    row('body-l-regular', 'Body L', 'Cooper compared three alternatives.', 'Long reading, and the text typed into a large field.'),
    row('body-m-regular', 'Body M, the default', 'Replace 14 km of overhead line.', 'Content, typed text, cells, menu items and options. Meta (time, author, helper text) in a soft text colour.'),
    row('body-s-regular', 'Body S', 'Values in USD. Updated nightly.', 'Disclaimers, footnotes and text in a fixed small shape, such as chart axis labels. Rare.'),
  ];
  const LABELS = [
    row('label-l-medium', 'Label L', 'Pole replacement program', 'Home list card titles and the text of large controls.'),
    row('label-m-medium', 'Label M', 'Substation 12 rebuild', 'Names, key values, buttons, tabs, statuses, tags, table headers, field labels, notification titles and the title in the thin entity header.'),
    row('label-s-medium', 'Label S', '$1.2M', 'Data labels inside a chart only.'),
    row('list-group-title', 'List group title', 'Your team', 'Group titles in menus, select lists and the side nav. The component shows them in capitals.',
      { sample: () => h('span', { className: 'ty-sample ty-caps', style: style('list-group-title') }, 'Your team') }),
  ];
  const num$ = (key, text) => () => h('span', { className: 'ty-sample t-numeric', style: style(key) }, text);
  const NUMBERS = [
    row('heading-h2-medium', 'Big number', '', 'The number in a stat card (StatCard, size M, the default). Always with a label.', { key: 'n-h2', id: 'row-big-number', sample: num$('heading-h2-medium', '$48.2M') }),
    row('heading-h3-medium', 'Number in a dense layout', '', 'A stat card at size S, and the number in the centre of a donut or gauge.', { key: 'n-h3', id: 'row-dense-number', sample: num$('heading-h3-medium', '$4.8M') }),
    row('display-m', 'Hero number', '', 'One number that is the point of the view. At most one per screen.', { key: 'n-dm', id: 'row-hero-number', sample: num$('display-m', '$48.2M') }),
    row('label-m-medium', 'Number in content', '', 'Numbers in table cells, lists and sentences. Never a heading style.', { key: 'n-lm', id: 'row-content-number', sample: num$('label-m-medium', '$12,100,000') }),
    { key: 'numeric', id: 'row-numeric', name: 'Same-width digits', tok: '--font-numeric · .t-numeric', use: 'Numbers people compare or watch change: table cells, big numbers, chart text, counters. Numbers inside sentences keep normal digits.',
      density: 'comfortable', sample: () => h('span', { className: 'ty-sample t-numeric', style: style('body-m-regular') }, '1,111.10 · 48,250.00') },
    row('code-m-regular', 'Code', 'npv = sum(cash / rate)', 'Code, formulas and JSON. Code S only inside Small text.'),
  ];
  const OTHER = [
    { key: 'measure', id: 'row-measure', name: 'Reading width', tok: '--font-measure · .t-measure', note: 'About 75 characters', density: 'comfortable',
      use: 'Descriptions, Cooper answers, help and empty-state text wrap at this width. Long lines are hard to follow.',
      sample: () => h('span', { className: 'ty-sample', style: style('body-m-regular') }, 'Wrap reading text at about 75 characters.') },
    { key: 'truncate', id: 'row-truncate', name: 'One line with “…”', tok: '.t-truncate · TruncatedText', density: 'comfortable',
      use: 'Titles, names and cells. The full text shows in a tooltip. Never for numbers, error messages or anything people act on.',
      sample: () => h('div', { className: 'ty-narrow', style: style('label-m-medium') }, h(IFS.TruncatedText, { mode: 'end' }, 'Southern Feeder replacement program')) },
    { key: 'para', id: 'row-paragraph-gap', name: 'Gap between paragraphs', tok: '--space-stack · IFS.Stack', density: 'comfortable',
      use: 'Comes from the spacing scale, not the text style, so it follows density like every other gap.',
      sample: () => h(IFS.Stack, { gap: 'stack' }, h('span', { style: style('body-m-regular') }, 'First paragraph.'), h('span', { style: style('body-m-regular') }, 'Second paragraph.')) },
  ];

  /* Full lists: every style token with its value per density; then the style parts (weight and tracking per style) */
  const USE = Object.fromEntries([...HEADINGS, ...BODY, ...LABELS, ...NUMBERS, ...OTHER].filter(r => /^--font-/.test(r.tok) && !r.tok.includes(' ')).map(r => [r.tok, r.use]));
  Object.assign(USE, {
    '--font-display-l': 'No job yet. To be removed in 3.0 if still unused.', '--font-display-m': 'One hero number per screen, at most.',
    '--font-display-s': 'No job yet. To be removed in 3.0 if still unused.', '--font-code-m-medium': 'Emphasis inside code.', '--font-code-s-regular': 'Code inside Small text only.',
    '--font-numeric': 'Same-width digits for numbers people compare.', '--font-measure': 'The reading width, about 75 characters.',
  });
  const fontToks = T.tokens.filter(t => /^--font-/.test(t.name) && t.status === 'stable');
  const isStyle = n => fontToks.some(t => t.name === n + '-tracking') && !/-(weight|tracking)$/.test(n);
  const styleList = re => fontToks.filter(t => isStyle(t.name) && re.test(t.name));
  const styleRow = t => { const key = t.name.replace('--font-', '');
    return { key: t.name, name: t.name, meta: perDensity(key) + ' · ' + spec(key).split(' · ').slice(1).join(' · '), use: USE[t.name] || '', density: 'comfortable',
      sample: () => h('span', { className: 'ty-sample' + (key === 'list-group-title' ? ' ty-caps' : ''), style: style(key) }, /^code/.test(key) ? 'npv(cash, rate)' : 'Capital plan') }; };
  const partRow = t => { const n = t.name, v = t.values.comfortable, base = n.replace(/-(weight|tracking)$/, '');
    const r = { key: n, name: n, meta: /-tracking$/.test(n) ? `Letter-spacing ${signed(v)}` : `Weight ${v}`, use: /-tracking$/.test(n) ? `The letter-spacing of ${base}.` : `The weight of ${base}.`, density: 'comfortable' };
    if (n === '--font-numeric') { r.meta = v; r.use = USE[n]; r.sample = () => h('span', { className: 'ty-sample t-numeric', style: style('body-m-regular') }, '1,111.10'); }
    else if (n === '--font-measure') { r.meta = v; r.use = USE[n]; }
    else if (/-weight$/.test(n)) r.sample = () => h('span', { className: 'ty-sample', style: { font: `var(${n}) var(--font-size-l) var(--font-family-text)` } }, 'Aa');
    else r.sample = () => h('span', { className: 'ty-sample', style: { font: 'var(--font-body-m-regular)', letterSpacing: `var(${n})` } }, 'Capital plan');
    return r; };
  const parts = fontToks.filter(t => (/-(weight|tracking)$/.test(t.name) && !/^--font-(weight|tracking)-/.test(t.name)) || t.name === '--font-numeric' || t.name === '--font-measure');
  const numList = styleList(/^--font-code-/).concat(fontToks.filter(t => t.name === '--font-numeric'));

  const RETIRED = [
    ['Code regular · Code medium', 'Code/M'],
    ['Label/M/semibold · Label/S/UPPER · Caption UPPER · Body/M/medium · Heading/H4/medium', 'Label/M/medium'],
    ['Label/L/semibold', 'Heading/H4/semibold'],
    ['Body/L/medium', 'Label/L/medium'],
    ['Caption semibold UPPER · H3 uppercase · H4 upper · Label/L upper', 'Label/M/medium'],
    ['.t-display', 'Display/M'],
    ['Label/M/UPPER', 'Gone from the code. A retired Figma style until 3.0, so old frames keep rendering. Never use it in new work.'],
  ];
  const Retired = () => h('details', { className: 'd-more' }, h('summary', null, 'Retired styles and what they draw as'),
    h('p', { className: 'd-soft' }, 'Old classes still work and draw as a current style, so old screens keep rendering. Don’t use them in new work.'),
    h('div', { className: 'd-table-wrap' }, h('table', { className: 'd-table' },
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Retired'), h('th', { scope: 'col' }, 'Draws as'))),
      h('tbody', null, RETIRED.map(([a, b]) => h('tr', { key: a }, h('td', null, a), h('td', null, b)))))));

  const table = rs => h(ThemeTable, { rows: rs, themes: false });
  const JOBS = [
    { id: 'headings', label: 'Headings', unit: 'heading', noun: 'tokens', themes: false, common: () => table(HEADINGS), list: styleList(/^--font-(display|heading)-/), row: styleRow },
    { id: 'body', label: 'Body', unit: 'body', noun: 'tokens', themes: false, common: () => table(BODY), list: styleList(/^--font-body-/), row: styleRow },
    { id: 'labels', label: 'Labels', unit: 'label', noun: 'tokens', themes: false, common: () => table(LABELS), list: styleList(/^--font-(label|list)-/), row: styleRow },
    { id: 'numbers', label: 'Numbers and code', unit: 'number and code', noun: 'tokens', themes: false,
      common: () => h(React.Fragment, null, table(NUMBERS), h('p', { className: 'd-soft' }, 'Use ', h('a', { href: ROOT + 'components/stat-card.html' }, 'Stat card'), ' for big numbers. Never use H1 for a number.')),
      list: numList, row: t => t.name === '--font-numeric' ? partRow(t) : styleRow(t) },
    { id: 'other', label: 'Everything else', unit: 'other', noun: 'tokens', themes: false,
      common: () => h(React.Fragment, null, table(OTHER), h(Retired)), list: parts, row: partRow },
  ];

  /* ---------- The worked example: a page section whose pins point at the style rows ---------- */
  const PARTS = [
    { part: 'The section title', row: 'row-heading-h3-medium', label: 'H3', tab: 'headings' },
    { part: 'The stat card title', row: 'row-label-m-medium', label: 'Label M', tab: 'labels' },
    { part: 'The big number', row: 'row-big-number', label: 'Big number', tab: 'numbers' },
    { part: 'The card title', row: 'row-heading-h4-semibold', label: 'H4', tab: 'headings' },
    { part: 'The description', row: 'row-body-m-regular', label: 'Body M', tab: 'body' },
  ];
  const tokOfRow = id => [...HEADINGS, ...BODY, ...LABELS, ...NUMBERS].find(r => r.id === id).tok;
  const Screen = () => h(IFS.Stack, { gap: 'stack' },
    h('div', { className: 'ty-anat-title', style: style('heading-h3-medium') }, 'Active investments'),
    h('div', { className: 'ty-anat-grid' },
      h(IFS.StatCard, { title: 'Capex this year', value: '$48.2M', description: 'Across 214 investments' }),
      h(IFS.ContentCard, { title: 'Substation 12 rebuild', description: 'Replace two transformers', meta: '$4.8M' })));
  const pic = document.createElement('div');
  pic.className = 'cp-stage cp-anat__kit'; pic.setAttribute('data-sample', ''); pic.setAttribute('data-density', 'comfortable'); pic.inert = true;
  const host = document.createElement('div'); pic.appendChild(host); $('#anat').appendChild(pic);
  mount(host, h(Screen));
  const textEnd = el => { const rg = document.createRange(); const tn = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.textContent.trim() ? 1 : 2 }).nextNode(); rg.selectNodeContents(tn || el); const r = rg.getBoundingClientRect(); return { x: r.right + 14, y: r.top + r.height / 2 }; };
  const place = () => {
    pic.querySelectorAll(':scope > .cp-anat__pin').forEach(p => p.remove());
    const box = pic.getBoundingClientRect(), q = s => pic.querySelector(s);
    const at = [q('.ty-anat-title'), q('.ifs-stat-card__title'), q('.ifs-stat-card__value'), q('.ifs-content-card__title'), q('.ifs-content-card__desc')];
    at.forEach((el, i) => { if (!el) return; const p = textEnd(el);
      if (p.x > box.right - 12) p.x = box.right - 12;
      const pin = document.createElement('span'); pin.className = 'cp-anat__pin'; pin.innerHTML = `<b aria-hidden="true">${i + 1}</b>`;
      pin.style.insetInlineStart = (p.x - box.left) + 'px'; pin.style.insetBlockStart = (p.y - box.top) + 'px'; pin.style.transform = 'translate(-50%, -50%)';
      pic.appendChild(pin); });
  };
  setTimeout(place, 300);
  new ResizeObserver(() => place()).observe(pic);
  window.addEventListener('docs-density', () => setTimeout(place, 120));
  $('#anat-list').innerHTML = PARTS.map(p => `<li><span>${esc(p.part)}: <a href="#${p.row}" data-tab="${p.tab}">${esc(p.label)}</a> <code>${tokOfRow(p.row)}</code></span></li>`).join('');
  $('#anat-list').addEventListener('click', e => { const a = e.target.closest('a[data-tab]'); if (!a) return; e.preventDefault();
    goTab('type-tabs', a.dataset.tab, a.getAttribute('href').slice(1)); });
  mount($('#styles-ref'), h(JobTabs, { id: 'type-tabs', jobs: JOBS, label: 'Text styles by job' }));

  /* ---------- 4 · Type scale: each density cell carries its own data-density, so all three show at once ---------- */
  const LEVELS = [['Small', 's'], ['Body', 'm'], ['Large', 'l'], ['H3', 'h3'], ['H2', 'h2'], ['H1', 'h1'], ['Display S', 'display-s'], ['Display M', 'display-m'], ['Display L', 'display-l']];
  const SC = ['spacious', 'comfortable', 'compact'];
  mount($('#scale-ref'), h('div', { className: 'd-table-wrap' }, h('table', { className: 'd-table d-table--stack ty-scale' },
    h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Level'), SC.map(d => h('th', { key: d, scope: 'col' }, DL[d] + (d === 'comfortable' ? ', default' : ''))))),
    h('tbody', null, LEVELS.map(([label, key]) => { const tok = '--font-size-' + key, v = vals(tok);
      return h('tr', { key, id: 'scale-' + key }, h('td', null, h('div', { className: 'fk-name' }, h('b', null, label), h('code', null, tok))),
        SC.map(d => h('td', { key: d, 'data-label': DL[d] }, h('div', { className: 'ty-sz' },
          h('span', { className: 'ty-sz__aa', 'data-density': d, 'aria-hidden': 'true', style: { font: `var(--font-weight-medium) var(${tok}) var(--font-family-text)` } }, 'Ag'),
          h('span', { className: 'ty-sz__v' }, pxs(v[d]))))));
    })))));

  const FAM = [
    { key: 'f-text', name: 'Inter', tok: '--font-family-text', use: 'Every text style but code.', sample: () => h('span', { className: 'ty-sample', style: { font: 'var(--font-weight-regular) var(--font-size-l) var(--font-family-text)' } }, 'Capital plan FY27') },
    { key: 'f-display', name: 'Inter, display', tok: '--font-family-display', use: 'The display styles.', sample: () => h('span', { className: 'ty-sample', style: { font: 'var(--font-weight-medium) var(--font-size-l) var(--font-family-display)' } }, 'Capital plan FY27') },
    { key: 'f-mono', name: 'JetBrains Mono', tok: '--font-family-mono', use: 'The code styles.', sample: () => h('span', { className: 'ty-sample', style: { font: 'var(--font-weight-regular) var(--font-size-l) var(--font-family-mono)' } }, 'npv(cash, rate)') },
    ...[['regular', 'Regular 400', 'Content.'], ['medium', 'Medium 500', 'Every label, name and control.'], ['semibold', 'Semibold 600', 'H4 only.'], ['bold', 'Bold 700', 'List group titles only. Never bold anything else.']]
      .map(([w, name, use]) => ({ key: 'w-' + w, name, tok: '--font-weight-' + w, use, sample: () => h('span', { className: 'ty-sample', style: { font: `var(--font-weight-${w}) var(--font-size-l) var(--font-family-text)` } }, 'Capital plan FY27') })),
  ];
  const TRACK = fontToks.filter(t => /^--font-tracking-/.test(t.name)).sort((a, b) => parseFloat(a.values.comfortable) - parseFloat(b.values.comfortable))
    .map(t => ({ key: t.name, name: t.name, meta: `Letter-spacing ${signed(t.values.comfortable)}`, use: '',
      sample: () => h('span', { className: 'ty-sample', style: { font: 'var(--font-body-m-regular)', letterSpacing: `var(${t.name})` } }, 'Capital plan') }));
  mount($('#families-ref'), h(React.Fragment, null, h(ThemeTable, { rows: FAM, themes: false }),
    h('details', { className: 'd-more' }, h('summary', null, `Letter-spacing steps (${TRACK.length})`),
      h(ThemeTable, { rows: TRACK, themes: false, NameCell: RoleName, useTitle: 'Use for' }))));

  toc();
})();
