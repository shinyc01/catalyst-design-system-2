/* Typography page: the type scale per density, the 16 styles (live, switchable density), Do / Don't pairs and the tokens table.
   Every sample is drawn with the kit (IFS.* components, .t-* classes, --font-* tokens); every value comes from data/tokens.js (generated). */
(function () {
  const { h, T, byName, mountCopy } = window.DOCS;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const mount = (el, node) => ReactDOM.createRoot(el).render(node);
  const DENS = ['spacious', 'comfortable', 'compact'];
  const DL = { spacious: 'Spacious', comfortable: 'Comfortable', compact: 'Compact' };

  /* Sample density: one value for every [data-sample] on the page; every switch shows and sets it. Page chrome stays Comfortable. */
  let dens = 'comfortable'; const subs = new Set();
  function setDens(d) { dens = d; document.querySelectorAll('[data-sample]').forEach(el => el.setAttribute('data-density', d)); subs.forEach(f => f(d)); }
  function useDens() { const [d, set] = React.useState(dens); React.useEffect(() => { subs.add(set); return () => subs.delete(set); }, []); return d; }
  function DensitySwitch() {
    const d = useDens();
    return h('div', { className: 'd-dens' }, h('span', { className: 'd-dens__label' }, 'Samples in'),
      h(IFS.SegmentedControl, { 'aria-label': 'Sample density', options: DENS.map(v => ({ value: v, label: DL[v] })), value: d, onChange: setDens }));
  }
  document.querySelectorAll('[data-dens-switch]').forEach(el => mount(el, h(DensitySwitch)));

  /* rem -> px for people: "0.875rem/1.25rem" -> "14/20", "1rem" -> "16" */
  const num = v => { const m = /^(-?[\d.]+)(rem|px)$/.exec(String(v).trim()); return m ? +(+m[1] * (m[2] === 'rem' ? 16 : 1)).toFixed(2) : null; };
  const px = v => { if (v == null) return ''; const s = String(v); if (s.includes('/')) return s.split('/').map(p => num(p) ?? p).join('/'); const n = num(s); return n == null ? s : String(n); };
  const fontParts = v => { const m = /^(\d+)\s+([\d.]+rem\/[\d.]+rem)\s+"([^"]+)"/.exec(v || ''); return m ? { w: m[1], size: px(m[2]), fam: m[3] } : null; };
  const vals = n => (byName.get(n) || {}).values || {};
  const signed = v => { const n = parseFloat(v); return n === 0 ? '0' : (n < 0 ? '−' + Math.abs(n) : '+' + n); };

  /* Header status and kit line */
  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Token values are generated from dist/tokens.json.`;

  /* 3 · The type scale: each cell carries its own data-density, so all three show at once */
  const LEVELS = [['Small', 's'], ['Body', 'm'], ['Large', 'l'], ['H3', 'h3'], ['H2', 'h2'], ['H1', 'h1'], ['Display S', 'display-s'], ['Display M', 'display-m'], ['Display L', 'display-l']];
  $('#type-scale').innerHTML = LEVELS.map(([label, key]) => {
    const tok = '--font-size-' + key, v = vals(tok);
    return `<tr><td><b>${label}</b></td><td data-label="Token"><code>${tok}</code></td>` + DENS.map(d =>
      `<td data-label="${DL[d]}"><div class="d-tsz"><span class="d-tsz__aa" data-density="${d}" style="font:var(--font-weight-regular) var(${tok}) var(--font-family-text)" aria-hidden="true">Ag</span><span class="d-tsz__v">${px(v[d])}</span></div></td>`).join('') + '</tr>';
  }).join('');

  /* 4 · The 16 styles, live in the sample density */
  const STYLES = [
    ['Display', [
      ['display-l', 'Display L', 'Capital plan', 'No job yet: to be removed in 3.0 if still unused.'],
      ['display-m', 'Display M', '$48.2M', 'One hero number per screen, at most.'],
      ['display-s', 'Display S', 'Capital plan', 'No job yet: to be removed in 3.0 if still unused.'],
    ]],
    ['Headings', [
      ['heading-h1-medium', 'Heading/H1/medium', 'Create a portfolio', 'Hero or form page title (rare).'],
      ['heading-h2-medium', 'Heading/H2/medium', 'Investments', 'Page title in PageTop; stat card M numbers.'],
      ['heading-h3-medium', 'Heading/H3/medium', 'Recently viewed', 'Page section; stat card S numbers.'],
      ['heading-h4-semibold', 'Heading/H4/semibold', 'Spend by fiscal year', 'Card, panel, modal and chart card titles.'],
    ]],
    ['Body', [
      ['body-l-regular', 'Body/L/regular', 'Cooper compared three alternatives and found the lowest risk at the same cost.', 'Long reading, L field text.'],
      ['body-m-regular', 'Body/M/regular', 'Replace 14 km of overhead line on the Southern Feeder.', 'The default: content, cells, menu items, meta.'],
      ['body-s-regular', 'Body/S/regular', 'Values in USD. Forecast updated nightly.', 'Disclaimers and footnotes only.'],
    ]],
    ['Labels', [
      ['label-l-medium', 'Label/L/medium', 'Pole replacement program', 'Command list card titles, L controls.'],
      ['label-m-medium', 'Label/M/medium', 'Substation 12 rebuild', 'Names, key values, controls, statuses, table headers.'],
      ['label-s-medium', 'Label/S/medium', '$1.2M', 'In-chart data labels only.'],
    ]],
    ['Code', [
      ['code-m-regular', 'Code/M/regular', 'npv = sum(cash_flow / (1 + rate) ** year)', 'Code, formulas, JSON.'],
      ['code-m-medium', 'Code/M/medium', 'risk_score >= 0.8', 'Emphasis inside code.'],
      ['code-s-regular', 'Code/S/regular', 'INV-20417', 'Code inside Small text only.'],
    ]],
  ];
  function Specimens() {
    const d = useDens();
    return h('div', { className: 'd-spec' },
      STYLES.map(([group, rows]) => h('div', { key: group, className: 'd-spec__group' },
        h('div', { className: 'd-spec__gname' }, group),
        rows.map(([key, name, text, use]) => {
          const f = fontParts(vals('--font-' + key)[d]) || {};
          const tr = vals('--font-' + key + '-tracking')[d];
          return h('div', { key, className: 'd-spec__row' },
            h('div', { className: 'd-spec__sample t-' + key, 'data-density': d }, text),
            h('div', { className: 'd-spec__meta' },
              h('b', null, name),
              h('code', null, '--font-' + key),
              h('span', null, `${f.size || ''} · ${f.w || ''} · tracking ${signed(tr || '0')}`),
              h('span', { className: 'd-softer' }, use)));
        }))));
  }
  mount($('#specimens'), h(Specimens));

  /* 6 · Do / Don't pairs: real kit components in their natural state */
  const meta = (a, b) => h('span', { className: 'd-tx-meta' }, a, b && h('span', { 'aria-hidden': true }, ' · '), b);
  const spend = [{ label: 'FY24', value: 31 }, { label: 'FY25', value: 38 }, { label: 'FY26', value: 44 }, { label: 'FY27', value: 48 }];
  const usd = v => '$' + v + 'M';
  const rows = [
    { id: 1, name: 'Substation 12 rebuild', portfolio: 'Capital', spend: '$4.8M' },
    { id: 2, name: 'Southern Feeder replacement', portfolio: 'Capital', spend: '$12.1M' },
    { id: 3, name: 'Pole inspection program', portfolio: 'Operating', spend: '$0.9M' },
  ];
  const cols = bold => [
    { key: 'name', title: 'Investment', primary: true },
    { key: 'portfolio', title: 'Portfolio', render: bold ? r => h('span', { className: 't-label-m-medium' }, r.portfolio) : undefined, type: bold ? 'custom' : 'text' },
    { key: 'spend', title: 'Spend', type: bold ? 'custom' : 'number', align: 'end', render: bold ? r => h('span', { className: 't-label-m-medium' }, r.spend) : undefined },
  ];
  const figures = ['$1,111.10', '$48,250.00', '$7,019.45', '$11,700.80'];
  const PAIRS = {
    'tokens': [
      { kind: 'do', cap: 'Use the style token and its tracking for every text.',
        el: () => h('pre', { className: 'd-code' }, '.investment-name {\n  font: ', h('b', null, 'var(--font-label-m-medium)'), ';\n  letter-spacing: ', h('b', null, 'var(--font-label-m-medium-tracking)'), ';\n}') },
      { kind: 'dont', cap: 'Don’t write a size, weight or letter-spacing as a number.', why: 'A raw value won’t change with density or the user’s text size.',
        el: () => h('pre', { className: 'd-code' }, '.investment-name {\n  font: ', h('b', null, '500 14px/20px Inter'), ';\n  letter-spacing: ', h('b', null, '0.1px'), ';\n}') },
    ],
    'headings': [
      { kind: 'do', cap: 'Use H3 for a page section and H4 inside its cards.',
        el: () => h(IFS.Stack, { gap: 'stack', className: 'd-dd-fill', 'data-sample': '', 'data-density': dens },
          h('h3', { className: 't-heading-h3-medium d-m0' }, 'Active investments'),
          h(IFS.ContentCard, { title: 'Substation 12 rebuild', description: 'Replace two transformers and the control building.' })) },
      { kind: 'dont', cap: 'Don’t use H2 as a title inside a card.', why: 'H1 and H2 are for the page; inside a card they break the outline.',
        el: () => h(IFS.Stack, { gap: 'stack', className: 'd-dd-fill', 'data-sample': '', 'data-density': dens },
          h('h3', { className: 't-heading-h3-medium d-m0' }, 'Active investments'),
          h(IFS.ContentCard, { title: h('span', { className: 't-heading-h2-medium' }, 'Substation 12 rebuild'), description: 'Replace two transformers and the control building.' })) },
    ],
    'numbers': [
      { kind: 'do', cap: 'Use a stat card, so the number has a label.',
        el: () => h('div', { className: 'd-dd-fill', 'data-sample': '', 'data-density': dens }, h(IFS.StatCard, { title: 'Capex this year', value: '$48.2M', description: 'Across 214 investments' })) },
      { kind: 'dont', cap: 'Don’t show a big number without a label.', why: 'People can’t tell what the number counts.',
        el: () => h('div', { className: 'd-dd-fill', 'data-sample': '', 'data-density': dens }, h('div', { className: 't-heading-h2-medium t-numeric' }, '$48.2M')) },
    ],
    'small': [
      { kind: 'do', cap: 'Use Body/M in a soft colour for meta text.',
        el: () => h('div', { className: 'd-dd-fill', 'data-sample': '', 'data-density': dens }, h(IFS.ContentCard, { size: 's', title: 'Substation 12 rebuild', description: 'Capital · FY27', meta: 'Updated 2 days ago' })) },
      { kind: 'dont', cap: 'Don’t shrink meta, statuses or labels to Small.', why: 'Small text is hard to read for long.',
        el: () => h('div', { className: 'd-dd-fill', 'data-sample': '', 'data-density': dens }, h(IFS.ContentCard, { size: 's', title: 'Substation 12 rebuild', description: h('span', { className: 't-body-s-regular' }, 'Capital · FY27'), meta: h('span', { className: 't-body-s-regular' }, 'Updated 2 days ago') })) },
    ],
    'weights': [
      { kind: 'do', cap: 'Use medium for the name column only; other cells stay regular.',
        el: () => h('div', { className: 'd-dd-fill', 'data-sample': '', 'data-density': dens }, h(IFS.Table, { columns: cols(false), rows })) },
      { kind: 'dont', cap: 'Don’t make every cell medium.', why: 'When everything is strong, the names stop standing out.',
        el: () => h('div', { className: 'd-dd-fill', 'data-sample': '', 'data-density': dens }, h(IFS.Table, { columns: cols(true), rows })) },
    ],
    'case': [
      { kind: 'do', cap: 'Use sentence case for chart and card titles.',
        el: () => h('div', { className: 'd-dd-fill', 'data-sample': '', 'data-density': dens }, h(IFS.ColumnChart, { title: 'Capex by fiscal year', subtitle: 'Planned spend, all portfolios', data: spend, valueLabel: 'Capex', format: usd, movable: false })) },
      { kind: 'dont', cap: 'Don’t capitalise every word in a title.', why: 'Title case is harder to scan and breaks the one rule for every string.',
        el: () => h('div', { className: 'd-dd-fill', 'data-sample': '', 'data-density': dens }, h(IFS.ColumnChart, { title: 'Capex By Fiscal Year', subtitle: 'Planned Spend, All Portfolios', data: spend, valueLabel: 'Capex', format: usd, movable: false })) },
    ],
    'status-tag': [
      { kind: 'do', cap: 'Use a dot and words for the state, a pill for the stage.',
        el: () => h('div', { className: 'd-tx-row', 'data-sample': '', 'data-density': dens },
          h('div', { className: 'd-tx-row__name' }, h('b', null, 'Substation 12 rebuild'), meta('Capital', 'FY27')),
          h(IFS.Inline, { gap: '200', align: 'center' }, h(IFS.Badge, { color: 'white' }, 'Shape'), h(IFS.Indicator, { type: 'neutral', size: 's' }, 'Draft'))) },
      { kind: 'dont', cap: 'Don’t put a status dot on a category tag.', why: 'It reads as a second status the object doesn’t have.',
        el: () => h('div', { className: 'd-tx-row', 'data-sample': '', 'data-density': dens },
          h('div', { className: 'd-tx-row__name' }, h('b', null, 'Substation 12 rebuild'), meta('FY27')),
          h(IFS.Inline, { gap: '200', align: 'center' }, h(IFS.Badge, { color: 'white', className: 'd-tx-dot' }, h(IFS.Indicator, { type: 'success', 'aria-hidden': true }), 'Capital'), h(IFS.Indicator, { type: 'neutral', size: 's' }, 'Draft'))) },
    ],
    'tabular': [
      { kind: 'do', cap: 'Use tabular figures in columns people compare.',
        el: () => h('div', { className: 'd-tx-figs t-label-m-medium t-numeric', 'data-sample': '', 'data-density': dens }, figures.map(f => h('span', { key: f }, f))) },
      { kind: 'dont', cap: 'Don’t use normal figures in a column of numbers.', why: 'The digits have different widths, so the columns wobble.',
        el: () => h('div', { className: 'd-tx-figs t-label-m-medium d-tx-figs--prop', 'data-sample': '', 'data-density': dens }, figures.map(f => h('span', { key: f }, f))) },
    ],
    'truncate': [
      { kind: 'do', cap: 'Let the buttons wrap to a new row when space runs out.',
        el: () => h('div', { className: 'd-tx-narrow', 'data-sample': '', 'data-density': dens },
          h(IFS.Inline, { gap: '200', wrap: true }, h(IFS.Button, { type: 'tertiary' }, 'Cancel'), h(IFS.Button, { type: 'primary' }, 'Send for approval'))) },
      { kind: 'dont', cap: 'Don’t truncate a button label.', why: 'People can’t act on a label they can’t read.',
        el: () => h('div', { className: 'd-tx-narrow', 'data-sample': '', 'data-density': dens },
          h(IFS.Inline, { gap: '200' }, h(IFS.Button, { type: 'tertiary' }, 'Cancel'), h(IFS.Button, { type: 'primary', className: 'd-tx-cut' }, h('span', { className: 't-truncate' }, 'Send for approval')))) },
      { kind: 'do', cap: 'Truncate file names and IDs in the middle.',
        el: () => h('div', { className: 'd-tx-narrow t-label-m-medium', 'data-sample': '', 'data-density': dens }, h(IFS.TruncatedText, { mode: 'middle' }, 'Southern_feeder_condition_report_FY27_v3.xlsx')) },
      { kind: 'dont', cap: 'Don’t cut the end off a file name.', why: 'The end often tells files apart: the version and the type.',
        el: () => h('div', { className: 'd-tx-narrow t-label-m-medium', 'data-sample': '', 'data-density': dens }, h(IFS.TruncatedText, { mode: 'end' }, 'Southern_feeder_condition_report_FY27_v3.xlsx')) },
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

  /* 8 · Tokens: per density where the token changes with density */
  const STATUS = { stable: ['success', 'Stable'], deprecated: ['warning', 'Deprecated'], reserved: ['neutral', 'Reserved'], held: ['neutral', 'Held'] };
  const typeTokens = T.tokens.filter(t => t.section === 'typography');
  const STYLE_KEYS = STYLES.flatMap(([, r]) => r.map(x => x[0]));
  const USE = Object.fromEntries(STYLES.flatMap(([, r]) => r.map(x => ['--font-' + x[0], x[3]])));
  Object.assign(USE, {
    '--font-size-s': 'Small.', '--font-size-m': 'Body, the default.', '--font-size-l': 'Large: H4, Body/L, Label/L.', '--font-size-h3': 'H3.', '--font-size-h2': 'H2.', '--font-size-h1': 'H1.',
    '--font-size-display-s': 'Display S.', '--font-size-display-m': 'Display M.', '--font-size-display-l': 'Display L.',
    '--font-weight-regular': 'Content.', '--font-weight-medium': 'Every label, name and control.', '--font-weight-semibold': 'H4 only.',
    '--font-family-text': 'Every text style but code.', '--font-family-display': 'Display styles.', '--font-family-mono': 'Code styles.',
    '--font-numeric': 'Numbers people compare or watch change.', '--font-measure': 'The reading measure, about 75 characters.',
  });
  const show = v => { const f = fontParts(v); return f ? `${f.w} · ${f.size}` : px(v); };
  const GROUPS = [
    ['Styles', t => STYLE_KEYS.some(k2 => t.name === '--font-' + k2), true],
    ['Sizes', t => t.name.startsWith('--font-size-'), true],
    ['Weights', t => t.name.startsWith('--font-weight-')],
    ['Families', t => t.name.startsWith('--font-family-')],
    ['Letter-spacing', t => t.name.startsWith('--font-tracking-')],
    ['Style parts (weight and tracking per style)', t => /-(weight|tracking)$/.test(t.name) && !t.name.startsWith('--font-tracking-') && !t.name.startsWith('--font-weight-')],
    ['Other', t => t.name === '--font-numeric' || t.name === '--font-measure'],
  ];
  const holder = $('#tokens-groups');
  const prev = t => {
    if (t.type === 'typography' && !/-(weight|tracking)$/.test(t.name)) return `<span class="d-prev-type" aria-hidden="true" style="font:var(${t.name}-weight) var(--font-size-l) var(--font-family-text)">Aa</span>`;
    if (t.name.startsWith('--font-family')) return `<span class="d-prev-type" aria-hidden="true" style="font:var(--font-weight-regular) var(--font-size-l) var(${t.name})">Aa</span>`;
    if (t.name.startsWith('--font-weight')) return `<span class="d-prev-type" aria-hidden="true" style="font:var(${t.name}) var(--font-size-l) var(--font-family-text)">Aa</span>`;
    return '';
  };
  holder.innerHTML = GROUPS.map(([label, fn, open]) => {
    const toks = typeTokens.filter(fn);
    if (!toks.length) return '';
    const per = toks.some(t => t.density);
    const head = per ? DENS.map(d => `<th scope="col">${DL[d]}</th>`).join('') : '<th scope="col">Value</th>';
    return `<details class="d-more"${open ? ' open' : ''}><summary>${label} <span class="d-softer">(${toks.length})</span></summary><div class="d-table-wrap"><table class="d-table d-table--stack d-tok">
      <thead><tr><th scope="col" class="d-prev"><span class="ifs-sr-only">Preview</span></th><th scope="col">Name and use</th>${head}<th scope="col">Status</th></tr></thead><tbody>` +
      toks.map(t => `<tr><td class="d-prev">${prev(t)}</td>
        <td><span class="d-namecell"><code>${t.name}</code><span data-copy="${t.name}"></span></span><span class="d-tok__use">${esc(USE[t.name] || t.name.replace(/^--font-/, '').split('-').join(' '))}</span></td>
        ${per ? DENS.map(d => `<td data-label="${DL[d]}" class="d-val d-num"><code>${esc(show(t.values[d]))}</code></td>`).join('')
              : `<td data-label="Value" class="d-val"><code>${esc(show(t.values.comfortable))}</code>${t.alias ? `<br><span class="d-small d-softer">${t.alias}</span>` : ''}</td>`}
        <td data-label="Status" data-status="${t.status}"></td></tr>`).join('') + '</tbody></table></div></details>';
  }).join('');
  holder.querySelectorAll('[data-status]').forEach(el => { const [type, label] = STATUS[el.dataset.status] || STATUS.stable; mount(el, h(IFS.Indicator, { type, size: 's' }, label)); });
  mountCopy(holder);
})();
