/* Data visualisation page: live kit charts (each draws its own chart card), the chart palette, chart Do / Don't,
   measured slot contrast and the tokens table. Every swatch paints var(--token); every value comes from data/tokens.js. */
(function () {
  const { h, T, byName, mountCopy, rgba, over, contrast } = window.DOCS;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const val = n => (byName.get(n) || {}).values?.comfortable;
  const mount = (el, node) => ReactDOM.createRoot(el).render(node);
  const F = IFS.format;
  const money = v => F.money(v);
  const moneyFull = v => F.money(v, { compact: false }); // tooltips show full values (rule 10.6)

  mount($('#page-status'), window.DOCS.status());
  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Charts are the kit’s own components; token values are generated from dist/tokens.json.`;

  /* Sample data: Whistler-style capital planning figures */
  const Q = ['Q1 FY26', 'Q2 FY26', 'Q3 FY26', 'Q4 FY26', 'Q1 FY27', 'Q2 FY27'];
  const YEARS = ['FY24', 'FY25', 'FY26', 'FY27', 'FY28', 'FY29', 'FY30'];
  const NAMES = ['Substations', 'Transmission', 'Distribution', 'Meters', 'Fleet', 'Facilities', 'IT / OT', 'Hydro', 'Gas mains', 'Water', 'Telecom'];
  const ser = n => NAMES.slice(0, n).map((label, j) => ({ key: 's' + j, label }));
  const multi = (labels, n, f) => labels.map((l, i) => Object.fromEntries([['label', l], ...Array.from({ length: n }, (_, j) => ['s' + j, f(i, j)])]));
  const col = Q.map((label, i) => ({ label, value: [8.2, 11.4, 9.7, 14.9, 12.2, 11.8][i] * 1e6 }));
  const lineData = n => multi(YEARS, n, (i, j) => Math.round((300 + j * 60 + Math.sin(i * 0.9 + j) * 40 + i * (j - n / 2) * 8) * 1e4));
  const stackData = n => multi(['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6'], n, (i, j) => (1.2 + ((j * 5 + i * 2) % 6) * 0.35) * 1e6);
  const capex = ['FY27', 'FY28', 'FY29', 'FY30', 'FY31'].map((label, i) => ({ label, value: [318, 356, 412, 377, 341][i] * 1e6 }));
  const moneyProps = { format: money, tooltipFormat: moneyFull };

  const CHARTS = {
    anatomy: () => h(IFS.ColumnChart, { title: 'Capex by fiscal year', subtitle: 'Planned spend against the FY29 cap, 02_Optimized',
      description: 'Column chart, FY27–FY31. Capex peaks at $412M in FY29, $38M over the cap.', data: capex, valueLabel: 'Capex',
      references: [{ value: 374e6, label: 'FY29 cap' }], onCooper: () => {}, ...moneyProps }),
    order: () => h(IFS.StackedColumnChart, { title: 'Spend by asset class', description: 'Stacked column chart of spend by asset class over six quarters.', data: stackData(5), series: ser(5), ...moneyProps }),
    other: () => h(IFS.StackedColumnChart, { title: 'Spend by asset class', subtitle: 'All 11 asset classes', description: 'Stacked column chart: 8 asset classes and Other.', data: stackData(11), series: ser(11), ...moneyProps }),
    heatmap: () => h(IFS.HeatmapChart, { title: 'Reliability risk by asset class', description: 'Heatmap of reliability risk score by asset class and year; risk rises in later years.',
      rows: NAMES.slice(0, 6), columns: YEARS, valueLabel: 'risk score', lowLabel: 'Lower risk', highLabel: 'Higher risk',
      values: NAMES.slice(0, 6).map((_, r) => YEARS.map((_, c) => Math.round(((Math.sin(r * 1.7 + c * 0.9) + 1) / 2 * 0.6 + c / YEARS.length * 0.4) * 100))) }),
    waterfall: () => h(IFS.WaterfallChart, { title: 'Plan bridge FY26 to FY27', description: 'Waterfall chart from the FY26 plan to the FY27 plan; new work adds the most.', better: 'decrease', ...moneyProps,
      data: [{ label: 'FY26 plan', value: 48e6, total: true }, { label: 'New work', value: 6.2e6 }, { label: 'Deferred', value: -3.1e6 }, { label: 'Scope', value: 2.4e6 }, { label: 'Savings', value: -1.8e6 }, { label: 'FY27 plan', total: true }] }),
    'legend-line': () => h(IFS.LineChart, { title: 'Spend by program', description: 'Line chart of spend for three programs, FY24 to FY30.', data: lineData(3), series: ser(3), ...moneyProps }),
    'legend-grouped': () => h(IFS.GroupedColumnChart, { title: 'Spend by region', description: 'Grouped column chart of spend by region for three asset classes.', series: ser(3), ...moneyProps,
      data: multi(['North', 'East', 'South', 'West', 'Central'], 3, (i, j) => (2 + ((j * 7 + i * 3) % 9)) * 1e6) }),
    'legend-donut': () => h(IFS.DonutChart, { title: 'Investments by portfolio', description: 'Donut chart: 337 investments across five portfolios; Electrical Generation has the most, 112.', valueLabel: 'Investments', centerValue: '337', centerLabel: 'investments',
      data: ['Electrical Generation', 'Oil & Gas', 'Transportation', 'Water', 'Asset Sustainment'].map((label, i) => ({ label, value: [112, 84, 61, 48, 32][i] })) }),
    'actual-column': () => h(IFS.ColumnChart, { title: 'Spend by quarter', description: 'Column chart: actual spend to Q3 FY26, forecast after.', data: col, valueLabel: 'Spend', forecastFrom: 'Q3 FY26', ...moneyProps }),
    'actual-stacked': () => h(IFS.StackedColumnChart, { title: 'Spend by asset class', description: 'Stacked column chart: actual spend to Q3, forecast after.', data: stackData(3), series: ser(3), forecastFrom: 'Q3', ...moneyProps }),
    'plan-column': () => h(IFS.ColumnChart, { title: 'Spend against plan by quarter', description: 'Column chart of spend with a plan value for each quarter; Q4 FY26 is over plan.', valueLabel: 'Spend', forecastFrom: 'Q4 FY26', ...moneyProps,
      data: col.map((d, i) => ({ ...d, plan: [9, 10.5, 10.5, 13.5, 12, 12.5][i] * 1e6 })) }),
    'plan-line': () => h(IFS.LineChart, { title: 'Spend by program', description: 'Line chart of spend for three programs against plan; actuals to FY26.', forecastFrom: 'FY26', ...moneyProps,
      data: lineData(3).map((d, i) => ({ ...d, plan: Math.round((330 + i * 18) * 1e4) })), series: [...ser(3), { key: 'plan', label: 'Plan', plan: true }] }),
    reference: () => h(IFS.ColumnChart, { title: 'Spend by quarter', description: 'Column chart of spend by quarter; Q4 FY26 is over the budget cap.', data: col, valueLabel: 'Spend', references: [{ value: 13e6, label: 'Budget cap' }], ...moneyProps }),
    'narrow-line': () => h(IFS.LineChart, { title: 'Spend by program', description: 'Line chart of spend for three programs, FY24 to FY30.', data: lineData(3), series: ser(3), ...moneyProps }),
    'narrow-actual': () => h(IFS.ColumnChart, { title: 'Spend by quarter', description: 'Column chart: actual spend for Q1 FY26, forecast after.', data: col, valueLabel: 'Spend', forecastFrom: 'Q1 FY26', ...moneyProps }),
    'narrow-impact': () => h(IFS.InvestmentValueImpact, { metrics: false, description: false }),
    'state-loading': () => h(IFS.ColumnChart, { title: 'Spend by quarter', data: col, valueLabel: 'Spend', state: 'loading', ...moneyProps }),
    'state-error': () => h(IFS.ColumnChart, { title: 'Spend by quarter', data: col, valueLabel: 'Spend', state: 'error', onRetry: () => IFS.announce('Trying again'), ...moneyProps }),
    gaps: () => h(IFS.LineChart, { title: 'Condition index', description: 'Line chart of the condition index for substations and lines; two years have no data.',
      data: YEARS.map((label, i) => ({ label, s0: [71, 73, null, 74, null, 77, 78][i], s1: [65, 66, null, 68, null, 70, 72][i] })), series: [{ key: 's0', label: 'Substations' }, { key: 's1', label: 'Lines' }] }),
  };
  document.querySelectorAll('[data-chart]').forEach(el => {
    const f = CHARTS[el.dataset.chart];
    if (!f) { el.textContent = 'Missing example: ' + el.dataset.chart; return; }
    mount(el, f());
  });

  /* Chart palette: categorical order, Other, ramps, diverging */
  const card = over(rgba(val('--color-surface-raised')), rgba(val('--color-surface-page')));
  const WHITE = rgba(val('--color-text')), BLACK = rgba(val('--color-text-inverse'));
  const labelOn = n => { const c = rgba(val(n)); const w = contrast(WHITE, c), b = contrast(BLACK, c); return w >= b ? ['--color-text', w, 'white'] : ['--color-text-inverse', b, 'black']; };
  const FAM = ['Violet', 'Indigo', 'Azure', 'Teal', 'Terracotta', 'Rose'];
  const slotName = i => `${FAM[Math.floor(i / 2)]} ${i % 2 ? 'light' : 'dark'}`;
  const slots = Array.from({ length: 12 }, (_, i) => `--color-data-viz-categorical-${i + 1}`);
  $('#dv-palette').innerHTML =
    `<div class="d-ramp"><h3>Categorical</h3><p class="d-soft">12 slots in a fixed order: six families in colour-wheel order, each a dark then its light partner. Violet, slot 1, is the base colour of every dashboard. No red, green, warning orange or Cooper copper, so a series never reads as a status.</p>
      <ol class="dv-slots">${slots.map((n, i) => { const [lab] = labelOn(n); return `<li class="dv-slot"><i style="background:var(${n});color:var(${lab})" aria-hidden="true">${i + 1}</i><b>${slotName(i)}</b></li>`; }).join('')}</ol>
      <div class="dv-slots"><div class="dv-slot"><i style="background:var(--color-data-viz-other);color:var(${labelOn('--color-data-viz-other')[0]})" aria-hidden="true">+</i><b>Other</b></div></div></div>` +
    `<div class="d-ramp"><h3>Sequential ramps</h3><p class="d-soft">One 9-step ramp per family; step 2 is the family’s dark slot and more is lighter. Red and green are for the good / bad setting only.</p>
      <div class="dv-ramps">${['violet', 'indigo', 'azure', 'teal', 'terracotta', 'rose', 'red', 'green'].map(f => `<div class="dv-ramp" role="img" aria-label="${f} ramp, 9 steps"><span>${f}</span>${Array.from({ length: 9 }, (_, i) => `<i title="--color-data-viz-sequential-${f}-${i + 1}" style="background:var(--color-data-viz-sequential-${f}-${i + 1})"></i>`).join('')}</div>`).join('')}</div></div>` +
    `<div class="d-ramp"><h3>Diverging</h3><p class="d-soft">Azure ↔ rose, meeting at a light midpoint. Better is azure, worse is rose.</p>
      <div class="dv-ramp" style="--n:7" role="img" aria-label="Diverging, 7 steps from azure to rose"><span>diverging</span>${['negative-3', 'negative-2', 'negative-1', 'midpoint', 'positive-1', 'positive-2', 'positive-3'].map(s => `<i title="--color-data-viz-diverging-${s}" style="background:var(--color-data-viz-diverging-${s})"></i>`).join('')}</div></div>`;

  /* Do / Don't */
  const P = { 'Substations': 1, 'Transmission': 3, 'Distribution': 5 };
  const ent = ['Substations', 'Transmission', 'Distribution'];
  const entLine = () => h(IFS.LineChart, { title: 'Spend by asset class', description: 'Line chart of spend for three asset classes, FY24 to FY30.', ...moneyProps,
    data: lineData(3), series: ent.map((label, j) => ({ key: 's' + j, label, color: P[label] })) });
  const donutData = [['Distribution', 46], ['Substations', 31], ['Transmission', 23]];
  const PAIRS = {
    naming: [
      { kind: 'do', cap: 'Use a title that names the measure and a subtitle that says why.',
        el: () => h('pre', { className: 'd-code' }, "title: ", h('b', null, "'Capex by fiscal year'"), ",\nsubtitle: ", h('b', null, "'Planned spend against the FY29 cap, 02_Optimized'"), ",\ndescription: ", h('b', null, "'Column chart, FY27–FY31. Capex peaks at $412M in FY29, $38M over the cap.'")) },
      { kind: 'dont', cap: 'Don’t describe the picture or repeat what the axis already shows.', why: 'A screen reader user needs the takeaway, not the colours.',
        el: () => h('pre', { className: 'd-code' }, "title: ", h('b', null, "'Chart'"), ",\nsubtitle: ", h('b', null, "'This chart shows capex by fiscal year.'"), ",\ndescription: ", h('b', null, "'Bar chart image with 5 purple bars.'")) },
    ],
    entity: [
      { kind: 'do', chart: true, cap: 'Give each asset class the same colour in every chart.',
        el: () => [h(React.Fragment, { key: 'l' }, entLine()), h(IFS.DonutChart, { key: 'd', title: 'Share of FY27 spend', description: 'Donut chart: Distribution has the largest share of FY27 spend.', format: v => `${v}%`,
          data: donutData.map(([label, value]) => ({ label, value, color: P[label] })) })] },
      { kind: 'dont', chart: true, cap: 'Don’t let the donut’s size order pick the colours.', why: 'Violet means Substations in one chart and Distribution in the other.',
        el: () => [h(React.Fragment, { key: 'l' }, entLine()), h(IFS.DonutChart, { key: 'd', title: 'Share of FY27 spend', description: 'Donut chart: Distribution has the largest share of FY27 spend.', format: v => `${v}%`,
          data: donutData.map(([label, value]) => ({ label, value })) })] },
    ],
    dash: [
      { kind: 'do', chart: true, cap: 'Use the Today line and Actual zone to split past from future.',
        el: () => h(IFS.LineChart, { title: 'Total spend', description: 'Line chart of total spend; actuals to FY26, forecast after.', data: lineData(1), series: [{ key: 's0', label: 'Spend' }], forecastFrom: 'FY26', ...moneyProps }) },
      { kind: 'dont', chart: true, cap: 'Don’t dash a second series to show that it is forecast.', why: 'A dash is the person’s own choice, so it carries no meaning.',
        el: () => h(IFS.LineChart, { title: 'Total spend', description: 'Line chart of total spend, actual then forecast.', ...moneyProps,
          data: lineData(1).map((d, i) => ({ label: d.label, a: i <= 2 ? d.s0 : null, f: i >= 2 ? d.s0 : null })),
          series: [{ key: 'a', label: 'Actual' }, { key: 'f', label: 'Forecast', dashed: true }] }) },
    ],
  };
  function Card({ p }) {
    const isDo = p.kind === 'do';
    return h('figure', { className: 'd-dd d-dd--' + p.kind + (p.chart ? ' dv-dd' : ''), style: { margin: 0 } },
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

  /* Accessibility: measured slot contrast on the chart card */
  $('#dv-contrast tbody').innerHTML = [...slots, '--color-data-viz-other'].map((n, i) => {
    const c = rgba(val(n)), mark = contrast(c, card), [lab, lr, word] = labelOn(n);
    const cell = (r, min, extra) => `<td class="d-num ${r >= min ? 'd-pass' : 'd-fail'}">${r.toFixed(2)}:1 ${r >= min ? 'pass' : 'fail'}${extra || ''}</td>`;
    return `<tr><td><span class="d-namecell"><span class="d-sw" style="background:var(${n})" aria-hidden="true"></span>${i < 12 ? `${i + 1} · ${slotName(i)}` : 'Other'}</span></td>${cell(mark, 3)}${cell(lr, 4.5, ` <span class="d-softer">(${word})</span>`)}</tr>`;
  }).join('');

  /* Tokens table */
  const isColour = v => /^#|^rgba?\(/.test(v || '');
  const isAlpha = v => { const m = /rgba\((\d+),(\d+),(\d+),([\d.]+)\)/.exec((v || '').replace(/\s/g, '')); return !!m && +m[4] < 1 && (+m[1] + +m[2] + +m[3]) < 384; };
  const fmt = v => { const m = /rgba\((\d+),(\d+),(\d+),([\d.]+)\)/.exec((v || '').replace(/\s/g, '')); if (!m) return v;
    return '#' + [m[1], m[2], m[3]].map(n => (+n).toString(16).padStart(2, '0')).join('') + ` at ${Math.round(+m[4] * 100)}%`; };
  const USE = {
    '--color-data-viz-other': 'The grey “Other” series, segment or slice.', '--color-data-viz-actual-zone': 'The faint zone behind actual periods.',
    '--color-data-viz-reference': 'The peer-median mark only, not reference lines.', '--color-data-viz-target': 'A gauge target tick.', '--color-data-viz-band': 'A peer band behind lines.',
    '--color-data-viz-baseline': 'A chart baseline.', '--color-data-viz-neutral': 'No-change data, such as a waterfall total.', '--color-data-viz-dim-filter': 'Darkens the marks that are not hovered.',
    '--color-data-viz-good': 'A chart status mark: good, with an icon or word.', '--color-data-viz-warning': 'A chart status mark: warning, with an icon or word.', '--color-data-viz-bad': 'A chart status mark: bad, with an icon or word.',
    '--color-data-viz-diverging-midpoint': 'The light middle of the diverging scale.',
    '--size-data-viz-row': 'The dashboard row unit: the stat card height.', '--size-data-viz-card': 'The default chart card: 3 rows + 2 page gaps.', '--size-data-viz-card-large': 'The large card: 2 default cards + the page gap.',
    '--size-data-viz-bar-min': 'The narrowest a bar can be.', '--size-data-viz-group-gap-min': 'The smallest gap between groups.',
  };
  const use = n => USE[n] || (/categorical-(\d+)$/.test(n) ? `Series slot ${n.match(/\d+$/)[0]} · ${slotName(+n.match(/\d+$/)[0] - 1)}.` :
    /sequential-(\w+)-(\d)$/.test(n) ? `${n.match(/sequential-(\w+)-\d$/)[1]} ramp, step ${n.match(/\d$/)[0]}.` :
    /sequential-(\d)$/.test(n) ? `The default ramp (violet), step ${n.match(/\d$/)[0]}.` :
    /diverging-(negative|positive)-(\d)$/.test(n) ? `${/negative/.test(n) ? 'Azure' : 'Rose'} side, step ${n.match(/\d$/)[0]}.` :
    /^--palette-data-viz-/.test(n) ? 'The raw value. Charts read the --color- role.' : n.replace(/^--/, '').split('-').join(' '));
  const STATUS = { stable: ['success', 'Stable'], deprecated: ['warning', 'Deprecated'], reserved: ['neutral', 'Reserved'], held: ['neutral', 'Held'] };
  const G = [
    ['Categorical', t => /^--color-data-viz-(categorical-\d+|other)$/.test(t.name)],
    ['Marks and lines', t => /^--color-data-viz-(actual-zone|reference|target|band|baseline|neutral|dim-filter)$/.test(t.name)],
    ['Chart status marks', t => /^--color-data-viz-(good|warning|bad)$/.test(t.name)],
    ['Diverging', t => /^--color-data-viz-diverging-/.test(t.name)],
    ['Sequential ramps', t => /^--color-data-viz-sequential-/.test(t.name)],
    ['Sizes', t => /^--size-data-viz-/.test(t.name)],
    ['Values (palette.css)', t => /^--palette-data-viz-/.test(t.name)],
  ];
  const holder = $('#tokens-groups');
  holder.innerHTML = G.map(([label, f], gi) => {
    const toks = T.tokens.filter(f);
    if (!toks.length) return '';
    return `<details class="d-more"${gi < 2 ? ' open' : ''}><summary>${label} <span class="d-softer">(${toks.length})</span></summary><div class="d-table-wrap"><table class="d-table d-table--stack">
      <thead><tr><th scope="col" class="d-prev"><span class="ifs-sr-only">Preview</span></th><th scope="col">Name</th><th scope="col">Value</th><th scope="col">Use</th><th scope="col">Status</th></tr></thead><tbody>` +
      toks.map(t => { const v = t.values.comfortable, dens = t.density ? `<br><span class="d-small d-softer">${esc(t.values.spacious)} / ${esc(t.values.compact)} (Spacious / Compact)</span>` : '';
        const prev = isColour(v) ? `<span class="d-sw${isAlpha(v) ? ' d-chip-sw--alpha' : ''}" aria-hidden="true" style="display:block"><i style="display:block;inline-size:100%;block-size:100%;border-radius:inherit;background:var(${t.name})"></i></span>` : '';
        return `<tr><td class="d-prev">${prev}</td>
        <td><span class="d-namecell"><code>${t.name}</code><span data-copy="${t.name}"></span></span></td>
        <td data-label="Value" class="d-val"><code>${esc(fmt(v))}</code>${t.alias ? `<br><span class="d-small d-softer">${t.alias}</span>` : ''}${dens}</td>
        <td data-label="Use">${esc(use(t.name))}</td>
        <td data-label="Status" data-status="${t.status}"></td></tr>`; }).join('') + '</tbody></table></div></details>';
  }).join('');
  holder.querySelectorAll('[data-status]').forEach(el => { const [type, label] = STATUS[el.dataset.status] || STATUS.stable; mount(el, h(IFS.Indicator, { type, size: 's' }, label)); });
  mountCopy(holder);
})();
