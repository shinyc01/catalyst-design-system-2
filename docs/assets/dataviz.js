/* Data visualisation foundation page (Dec 10, the approved Colour v7 format): Which chart to use → Do and don’t (real kit charts)
   → Charts and chart colours by job (FK.JobTabs: common levels first, then "Show all N") → Palette (data-viz families) last.
   Every chart is a kit chart drawn bare (no card of its own) with a title. Everything visible is a kit component or site style. */
(function () {
  const { h, $, mount, ROOT, T, stable, byName, short, darkAlias, lightAlias, lightReady, fillCell, lineCell, gradCell,
    ThemeTable, Steps, DD, Pair, Code, JobTabs, colourRow, sizeRow, inert } = window.FK;
  const F = IFS.format;
  const money = v => F.money(v);
  const moneyFull = v => F.money(v, { compact: false });
  const M = { format: money, tooltipFormat: moneyFull };
  const comp = slug => ROOT + 'components/' + slug + '.html';

  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Charts are the kit’s own components; token values are generated from dist/tokens.json.`;

  /* ---------- Sample data: Whistler-style capital planning figures ---------- */
  const Q = ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6'];
  const YEARS = ['FY25', 'FY26', 'FY27', 'FY28', 'FY29'];
  const NAMES = ['Substations', 'Transmission', 'Distribution', 'Meters', 'Fleet', 'Facilities'];
  const ser = n => NAMES.slice(0, n).map((label, j) => ({ key: 's' + j, label }));
  const multi = (labels, n, f) => labels.map((l, i) => Object.fromEntries([['label', l], ...Array.from({ length: n }, (_, j) => ['s' + j, f(i, j)])]));
  const col = Q.slice(0, 5).map((label, i) => ({ label, value: [8.2, 11.4, 9.7, 14.9, 12.2][i] * 1e6 }));
  const lineData = n => multi(YEARS, n, (i, j) => Math.round((300 + j * 70 + Math.sin(i * 0.9 + j) * 40 + i * (j - n / 2) * 10) * 1e4));
  const stackData = n => multi(Q.slice(0, 5), n, (i, j) => (1.2 + ((j * 5 + i * 2) % 6) * 0.35) * 1e6);
  const bars = ['Renewal', 'Growth', 'Compliance', 'Safety', 'Resilience'].map((label, i) => ({ label, value: [4.2, 3.1, 2.4, 1.6, 0.8][i] * 1e6 }));
  const shares = [['Distribution', 46], ['Substations', 31], ['Transmission', 23]];

  // A small kit chart, bare (no card), always titled; bare charts are at least two dashboard rows tall and the plot fills them
  const chart = (C, props) => () => h('div', { className: 'dv-chart' }, h(C, { bare: true, movable: false, ...props }));
  const CH = {
    column: chart(IFS.ColumnChart, { title: 'Spend by quarter', data: col, valueLabel: 'Spend', ...M }),
    bar: chart(IFS.BarChart, { title: 'Spend by driver', data: bars, valueLabel: 'Spend', sort: true, labelWidth: 'auto', ...M }),
    line: chart(IFS.LineChart, { title: 'Spend by program', data: lineData(2), series: ser(2), ...M }),
    area: chart(IFS.AreaChart, { title: 'Cumulative spend', data: lineData(2), series: ser(2), ...M }),
    stacked: chart(IFS.StackedColumnChart, { title: 'Spend by asset class', data: stackData(3), series: ser(3), ...M }),
    grouped: chart(IFS.GroupedColumnChart, { title: 'Spend by region', series: ser(2), ...M,
      data: multi(['North', 'East', 'South', 'West'], 2, (i, j) => (2 + ((j * 7 + i * 3) % 9)) * 1e6) }),
    donut: chart(IFS.DonutChart, { title: 'Share of FY27 spend', legendValue: 'none', legendPosition: 'below', valueLabel: 'Share', format: v => `${v}%`,
      data: shares.map(([label, value]) => ({ label, value })) }),
    pie: chart(IFS.PieChart, { title: 'Share of FY27 spend', legendValue: 'none', legendPosition: 'below', valueLabel: 'Share', format: v => `${v}%`,
      data: shares.map(([label, value]) => ({ label, value })) }),
    scatter: chart(IFS.ScatterChart, { title: 'Cost against risk', xLabel: 'Cost ($M)', yLabel: 'Risk score',
      data: [[2, 40], [3, 55], [4, 38], [5, 70], [6, 52], [7, 81], [8, 64]].map(([x, y], i) => ({ label: 'Investment ' + (i + 1), x, y })) }),
    bubble: chart(IFS.BubbleChart, { title: 'Cost, risk and value', xLabel: 'Cost ($M)', yLabel: 'Risk score', sizeLabel: 'Value',
      data: [[2, 40, 3], [4, 38, 6], [5, 70, 2], [7, 81, 8], [8, 64, 4]].map(([x, y, size], i) => ({ label: 'Investment ' + (i + 1), x, y, size })) }),
    heatmap: chart(IFS.HeatmapChart, { title: 'Risk by asset class', rows: NAMES.slice(0, 3), columns: YEARS, valueLabel: 'risk score', lowLabel: 'Lower', highLabel: 'Higher',
      values: [0, 1, 2].map(r => YEARS.map((_, c) => Math.round(((Math.sin(r * 1.7 + c * 0.9) + 1) / 2 * 0.6 + c / YEARS.length * 0.4) * 100))) }),
    waterfall: chart(IFS.WaterfallChart, { title: 'Plan bridge FY26 to FY27', better: 'decrease', ...M,
      data: [{ label: 'FY26', value: 48e6, total: true }, { label: 'New', value: 6.2e6 }, { label: 'Deferred', value: -3.1e6 }, { label: 'Savings', value: -1.8e6 }, { label: 'FY27', total: true }] }),
    funnel: chart(IFS.FunnelChart, { title: 'Requests to approval', data: [['Requested', 120], ['Scored', 84], ['Shortlisted', 41], ['Approved', 22]].map(([label, value]) => ({ label, value })) }),
    gauge: chart(IFS.GaugeChart, { title: 'Budget used', value: 72, target: 85, label: 'of FY27 budget', valueLabel: 'Used', targetLabel: 'Target' }),
    histogram: chart(IFS.HistogramChart, { title: 'Investments by cost', bins: 6, values: [1, 2, 2, 3, 3, 3, 4, 4, 5, 6, 7, 9, 12, 14, 18], binFormat: (lo, hi) => `${Math.round(lo)}–${Math.round(hi)}` }),
    boxplot: chart(IFS.BoxPlotChart, { title: 'Cost by asset class', valueLabel: 'Cost ($M)',
      data: NAMES.slice(0, 3).map((label, i) => ({ label, min: 1 + i, q1: 3 + i, median: 5 + i, q3: 7 + i, max: 10 + i })) }),
    treemap: chart(IFS.TreemapChart, { title: 'Spend by program', groups: [{ key: 'a', label: 'Electric' }, { key: 'b', label: 'Water' }], ...M,
      data: [['Substations', 9e6, 'a'], ['Lines', 6e6, 'a'], ['Meters', 3e6, 'a'], ['Mains', 5e6, 'b'], ['Pumps', 2e6, 'b']].map(([label, value, group]) => ({ label, value, group })) }),
  };

  /* ---------- 1 · Which chart to use ---------- */
  mount($('#order'), h(Steps, { exampleWidth: 300, rows: [
    { what: 'Use a chart component. It picks the colours, axes, legend and tooltip, and gives every value as a table.', look: 'Components', href: ROOT + 'components/index.html',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, Code({ children: 'IFS.ColumnChart' }), Code({ children: 'IFS.DonutChart' })) },
    { what: 'No chart fits? Use the data-viz colour roles, by job.', look: 'Chart colours', href: '#chart-colours',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h('span', { className: 'fk-sw', style: { background: 'var(--color-data-viz-categorical-1)' } }), Code({ children: '--color-data-viz-categorical-1' })) },
    { what: 'No role fits? Use a data-viz palette colour, and tell the design system team.', look: 'Palette', href: '#palette',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h('span', { className: 'fk-sw', style: { background: 'var(--palette-data-viz-teal-4)' } }), Code({ children: '--palette-data-viz-teal-4' })) },
  ] }));

  /* ---------- 2 · Do and don't, with real kit charts ---------- */
  const stage = node => h('div', { className: 'dv-stage', ref: inert }, node);
  const code = (...parts) => h('pre', { className: 'd-code' }, ...parts);
  mount($('#pairs'), h(React.Fragment, null,
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Use one colour for one measure.', why: 'With one series the title names the measure, so no legend is needed.' }, stage(CH.bar())),
      h(DD, { kind: 'dont', cap: 'Don’t give every bar its own colour.', why: 'A rainbow suggests five different things where there is one measure.' },
        stage(chart(IFS.BarChart, { title: 'Spend by driver', data: bars.map((d, i) => ({ ...d, color: [1, 3, 5, 7, 9][i] })), valueLabel: 'Spend', sort: true, labelWidth: 'auto', ...M })()))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Name every series with a legend or a label.', why: 'People read the name, not the colour.' }, stage(CH.donut())),
      h(DD, { kind: 'dont', cap: 'Don’t let colour alone say which part is which.', why: 'Without names, many people can’t match a colour to its meaning.' },
        stage(h(IFS.DataVizGroupedBar, { type: 'vertical', values: shares.map(s => s[1]) })))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Use data-viz colours only for data, and status colours only for status.', why: 'A chart’s violet then never reads as a brand or a warning.' },
        stage(h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.Indicator, { type: 'danger', size: 's' }, 'Over budget'), h(IFS.LegendSwatch, { color: 1, label: 'Substations' })))),
      h(DD, { kind: 'dont', cap: 'Don’t paint buttons, badges or text with chart colours.', why: 'People will look for that colour in the chart.' },
        stage(h(IFS.Inline, { gap: 'stack', align: 'center' },
          h(IFS.Button, { type: 'secondary', size: 's', style: { color: 'var(--color-data-viz-categorical-5)', boxShadow: 'inset 0 0 0 var(--border-width-default) var(--color-data-viz-categorical-5)' } }, 'Export'),
          h('span', { style: { color: 'var(--color-data-viz-categorical-1)' } }, '$4.8M'))))),
    h(Pair, null,
      h(DD, { kind: 'do', cap: 'Keep every value one switch away: the table view.', why: 'The chart shows the shape; the table, the tooltip and a screen-reader table give the values.' },
        stage(chart(IFS.ColumnChart, { title: 'Spend by quarter', data: col.slice(0, 3), valueLabel: 'Spend', defaultView: 'table', ...M })())),
      h(DD, { kind: 'dont', cap: 'Don’t make the chart the only place a value lives.', why: 'Without the Chart / Table switch, a value you can only hover for is lost to many people.' },
        stage(CH.column()))),
    h('div', { id: 'name-and-describe-every-chart', className: 'fk-target dv-target' }, h(Pair, null,
      h(DD, { kind: 'do', cap: 'Give every chart a title that names the measure, and a description with the takeaway.', why: 'The description is read out by screen readers; it is never shown on the card.' },
        code('title: ', h('b', null, "'Capex by fiscal year'"), ',\ndescription: ', h('b', null, "'Column chart. Capex\n  peaks at $412M in FY29,\n  $38M over the cap.'"))),
      h(DD, { kind: 'dont', cap: 'Don’t describe the picture or repeat the axis.', why: 'A screen-reader user needs the takeaway, not the colours.' },
        code('title: ', h('b', null, "'Chart'"), ',\ndescription: ', h('b', null, "'Bar chart image\n  with 5 purple bars.'")))))));

  /* ---------- 3 · Charts and chart colours, by job ---------- */
  const CHARTS = [
    ['Column', 'ColumnChart', 'column-chart', 'One measure across a few categories or periods.', 'column'],
    ['Bar', 'BarChart', 'bar-chart', 'Many categories, long labels or a ranking, biggest first.', 'bar'],
    ['Line', 'LineChart', 'line-chart', 'Change over time.', 'line'],
    ['Stacked column', 'StackedColumnChart', 'stacked-column-chart', 'How a total is made up. 5 or fewer segments read best.', 'stacked'],
    ['Grouped column', 'GroupedColumnChart', 'grouped-column-chart', 'Series side by side in each category. 4 or fewer read best.', 'grouped'],
    ['Donut', 'DonutChart', 'donut-chart', 'Shares of one whole, with few slices. Prefer it to the pie.', 'donut'],
    ['Area', 'AreaChart', 'area-chart', 'Volume that adds up over time.', 'area'],
    ['Pie', 'PieChart', 'pie-chart', 'Shares of one whole, few slices. Prefer the donut.', 'pie'],
    ['Scatter', 'ScatterChart', 'scatter-chart', 'How two measures relate; clusters and outliers.', 'scatter'],
    ['Bubble', 'BubbleChart', 'bubble-chart', 'A scatter with a third measure as the bubble size.', 'bubble'],
    ['Heatmap', 'HeatmapChart', 'heatmap-chart', 'One measure across a grid, in one colour ramp.', 'heatmap'],
    ['Waterfall', 'WaterfallChart', 'waterfall-chart', 'How a start value becomes an end value, step by step.', 'waterfall'],
    ['Funnel', 'FunnelChart', 'funnel-chart', 'Drop-off across ordered stages.', 'funnel'],
    ['Gauge', 'GaugeChart', 'gauge-chart', 'One KPI against one target.', 'gauge'],
    ['Histogram', 'HistogramChart', 'histogram-chart', 'How one measure is spread across ranges.', 'histogram'],
    ['Box plot', 'BoxPlotChart', 'box-plot-chart', 'Distributions side by side. Beta: may change after review.', 'boxplot'],
    ['Treemap', 'TreemapChart', 'treemap-chart', 'Parts of a whole in groups, by area. Beta: may change after review.', 'treemap'],
  ].map(([name, tok, slug, use, key]) => ({ key: tok, id: 'chart-' + slug, name, tok: 'IFS.' + tok, use,
    useNode: h(React.Fragment, null, use, ' ', h('a', { href: comp(slug) }, name + ' chart')), sample: CH[key], cell: () => ({ blockSize: 'auto' }) }));
  const COMMON_CHARTS = CHARTS.slice(0, 6).map(r => ({ ...r, id: undefined }));

  const dv = stable.filter(t => /^--color-data-viz-/.test(t.name));
  const all = T.tokens.filter(t => /^--color-data-viz-|^--size-data-viz-/.test(t.name) && t.status !== 'deprecated');
  const FAM = ['Violet', 'Indigo', 'Azure', 'Teal', 'Terracotta', 'Rose'];
  const slotName = i => `${FAM[Math.floor(i / 2)]} ${i % 2 ? 'light' : 'dark'}`;
  const USE = {
    '--color-data-viz-other': 'The grey “Other” series, segment or slice.',
    '--color-data-viz-actual-zone': 'The faint zone behind actual periods.',
    '--color-data-viz-reference': 'The peer-median mark only, not reference lines.',
    '--color-data-viz-target': 'A gauge target tick.', '--color-data-viz-band': 'A peer range band behind lines.',
    '--color-data-viz-baseline': 'A chart baseline.', '--color-data-viz-neutral': 'No-change data, such as a waterfall total.',
    '--color-data-viz-dim-filter': 'Darkens the marks that are not hovered (a filter, not a colour).',
    '--color-data-viz-dim-amount': 'How much the marks that are not hovered are dimmed.', '--color-data-viz-dim-mix': 'The colour the dimmed marks mix towards.',
    '--color-data-viz-good': 'Good, in a chart. Always with an icon or a word.', '--color-data-viz-warning': 'Warning, in a chart. Always with an icon or a word.',
    '--color-data-viz-bad': 'Bad, in a chart. Always with an icon or a word.',
    '--color-data-viz-diverging-midpoint': 'The light middle of the diverging scale. Reserved.',
    '--size-data-viz-row': 'The dashboard row unit: the stat card height.', '--size-data-viz-card': 'The default chart card: 3 rows and 2 page gaps.',
    '--size-data-viz-card-large': 'The large card: 2 default cards and the page gap.', '--size-data-viz-bar-min': 'The narrowest a bar can be.',
    '--size-data-viz-group-gap-min': 'The smallest gap between groups.',
  };
  const useOf = n => USE[n] || (/categorical-(\d+)$/.test(n) ? `Series ${n.match(/\d+$/)[0]}: ${slotName(+n.match(/\d+$/)[0] - 1).toLowerCase()}.` :
    /sequential-([a-z]+)-(\d)$/.test(n) ? `The ${n.match(/sequential-([a-z]+)-\d$/)[1]} ramp, step ${n.match(/\d$/)[0]}.` :
    /sequential-(\d)$/.test(n) ? `The default ramp (violet), step ${n.match(/\d$/)[0]}.` :
    /diverging-(negative|positive)-(\d)$/.test(n) ? `${/negative/.test(n) ? 'Better side (azure)' : 'Worse side (rose)'}, step ${n.match(/\d$/)[0]}.` : '');
  const isSeries = n => /categorical-\d+$|-other$/.test(n);
  const isRamp = n => /-(sequential|diverging)-/.test(n);
  const isStatus = n => /-(good|warning|bad)$/.test(n);
  const isAxis = n => /-(actual-zone|reference|target|band|baseline)$/.test(n);
  const jobOf = n => isSeries(n) ? 'series' : isRamp(n) ? 'ramps' : isStatus(n) ? 'status' : isAxis(n) ? 'axes' : 'other';
  const row = t => { const n = t.name;
    if (/^--size-/.test(n)) return { ...sizeRow(t), use: useOf(n) };
    if (/dim-(filter|amount)$/.test(n)) return { key: n, name: n, use: useOf(n), meta: `Value ${t.values.comfortable}` };
    const r = colourRow(t, /-(reference|target|baseline)$/.test(n) ? 'border' : 'fill', USE); r.use = useOf(n); return r; };
  const pick = id => all.filter(t => jobOf(t.name) === id);

  // Common rows: plain names first, token small after; samples drawn from the roles
  const steps = (pre, ids) => 'linear-gradient(90deg, ' + ids.map((s, i) => `var(${pre}${s}) ${i / ids.length * 100}% ${(i + 1) / ids.length * 100}%`).join(', ') + ')';
  const nine = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const SERIES = [
    ...[0, 1, 2, 3].map(i => ({ name: `Series ${i + 1}: ${slotName(i).toLowerCase()}`, tok: `--color-data-viz-categorical-${i + 1}`,
      use: i ? 'The next series, in order. Dark and light alternate, so neighbours stay apart.' : 'One measure, or the first series. The base colour of every dashboard.', cell: fillCell(`--color-data-viz-categorical-${i + 1}`) })),
    { name: 'All 12 series, in order', tok: '--color-data-viz-categorical-1 … 12', use: 'Six families, each dark then light. Keep a chart to 8 series where you can.',
      cell: gradCell(steps('--color-data-viz-categorical-', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])) },
    { name: 'Other', tok: '--color-data-viz-other', use: 'Everything past the last named series: lines after 12, stacks after 8, slices after 7.', cell: fillCell('--color-data-viz-other') },
  ];
  const RAMPS = [
    { name: 'Default ramp', tok: '--color-data-viz-sequential-1 … 9', use: 'One measure in shades: more is lighter. Use 5 classes (steps 1, 3, 5, 7, 9), or 9 when a heatmap is dense.',
      cell: gradCell(steps('--color-data-viz-sequential-', nine)) },
    { name: 'An entity’s own ramp', tok: '--color-data-viz-sequential-azure-1 … 9', use: 'A heatmap of one entity takes that entity’s family. Each of the six families has one.',
      cell: gradCell(steps('--color-data-viz-sequential-azure-', nine)) },
    { name: 'Diverging', tok: '--color-data-viz-diverging-*', use: 'Better and worse: azure is better, rose is worse. Always add ▲▼ or + / − and name both sides.',
      cell: gradCell(steps('--color-data-viz-diverging-', ['negative-3', 'negative-2', 'negative-1', 'positive-1', 'positive-2', 'positive-3'])) },
    { name: 'Good and bad (a setting)', tok: '--color-data-viz-sequential-green-* · -red-*', use: 'Only when the organisation or person turns on red and green. Screens never pick them for one chart.',
      cell: gradCell(steps('--color-data-viz-sequential-', ['green-2', 'green-4', 'green-6', 'red-6', 'red-4', 'red-2'])) },
  ];
  const STATUS = [['Good', 'good', 'status-success-filled', 'On track'], ['Warning', 'warning', 'status-warning-triangle-filled', 'At risk'], ['Bad', 'bad', 'status-error-filled', 'Over budget']]
    .map(([name, k2]) => ({ name, tok: '--color-data-viz-' + k2, use: USE['--color-data-viz-' + k2], cell: fillCell('--color-data-viz-' + k2) }));
  const AXES = [
    { name: 'Gridline', tok: '--color-border', use: 'Solid 1px lines on the value axis only. 5 value labels by default.', cell: lineCell('--color-border') },
    { name: 'Zero line, Today and reference lines', tok: '--color-border-strong', use: 'The zero line, the Today line, and dashed budget caps and targets. Never a chart colour.', cell: lineCell('--color-border-strong') },
    { name: 'Plan', tok: '--color-text', use: 'A short 3px line across each bar, in the strong neutral; a 1px line on a line chart.', cell: lineCell('--color-text') },
    { name: 'Gap between marks', tok: '--color-border-chart-gap', use: 'The 1px card-colour gap wherever marks touch.', cell: lineCell('--color-border-chart-gap') },
    { name: 'Actual zone', tok: '--color-data-viz-actual-zone', use: 'The faint zone behind past periods, labelled “Actual”. Forecast is never marked.', cell: fillCell('--color-data-viz-actual-zone') },
  ];
  const vals = n => { const t = byName.get(n) || {}, v = t.values || {}; return t.density ? `Compact ${v.compact} · Comfortable ${v.comfortable} · Spacious ${v.spacious}` : (v.comfortable || ''); };
  const valSample = n => () => h('span', { className: 'd-small' }, vals(n));
  const OTHER = [
    { name: 'Dashboard row', tok: '--size-data-viz-row', use: USE['--size-data-viz-row'], sample: valSample('--size-data-viz-row') },
    { name: 'Chart card', tok: '--size-data-viz-card', use: USE['--size-data-viz-card'], sample: valSample('--size-data-viz-card') },
    { name: 'Large chart card', tok: '--size-data-viz-card-large', use: 'Heatmaps, many bars and long legends.', sample: valSample('--size-data-viz-card-large') },
    { name: 'Dim the rest', tok: '--color-data-viz-dim-filter', use: 'On hover the other marks darken, never turn see-through. The tooltip sits beside the mark and shows full values.', sample: valSample('--color-data-viz-dim-filter') },
  ];
  const T1 = rows => () => h(ThemeTable, { rows });
  const note = (...c) => h('p', { key: 'n', className: 'd-soft' }, ...c);
  const jobs = [
    { id: 'choosing', label: 'Choosing a chart', unit: 'chart', noun: 'components', list: CHARTS, row: r => r, NameCell: FK.Name, themes: false,
      common: () => [h(ThemeTable, { key: 't', rows: COMMON_CHARTS, themes: false, sampleTitle: 'Example', nameTitle: 'Chart' }),
        note('Bars, columns and areas start at zero. Category labels are never rotated: use a bar chart instead.')] },
    { id: 'series', label: 'Series colours', unit: 'series', list: pick('series'), row,
      common: () => [h(ThemeTable, { key: 't', rows: SERIES }), note('Pass a fixed ', Code({ children: 'color' }), ' when an entity appears in more than one chart, so it keeps one colour on the screen; entities take the dark slots first (1, 3, 5 …).')] },
    { id: 'ramps', label: 'Sequential and diverging', unit: 'sequential and diverging', list: pick('ramps'), row, common: T1(RAMPS) },
    { id: 'status', label: 'Status in charts',
      common: () => [h(ThemeTable, { key: 't', rows: STATUS }), note('Status marks in a chart always come with an icon or a word. For a status label outside the chart use ',
        h('a', { href: comp('indicator') }, 'Indicator'), '.')] },
    { id: 'axes', label: 'Axes and gridlines', unit: 'chart mark', list: pick('axes'), row, common: T1(AXES) },
    { id: 'other', label: 'Everything else', unit: 'other', noun: 'tokens', list: pick('other'), row,
      common: () => [h(ThemeTable, { key: 't', rows: OTHER, themes: false, sampleTitle: 'Value', nameTitle: 'Name' })] },
  ];

  /* ---------- 4 · Palette: the data-viz families ---------- */
  const pal = stable.filter(t => /^--palette-data-viz-/.test(t.name));
  const ramp = (label, use, toks) => `<div class="d-ramp"><div class="d-ramp__name"><b>${label}</b>${use ? `<span class="d-small d-soft">${use}</span>` : ''}</div>` +
    `<div class="d-ramp__row">${toks.map(t => `<div class="d-chip-sw" title="${t.name}: ${t.values.comfortable}"><i style="background:var(${t.name})"></i></div>`).join('')}</div>` +
    `<div class="d-ramp__labels" aria-hidden="true">${toks.map(t => `<span>${t.name.match(/(\d+)$/)[1]}</span>`).join('')}</div></div>`;
  const fam = f => pal.filter(t => new RegExp(`^--palette-data-viz-${f}-\\d+$`).test(t.name)).sort((a, b) => +a.name.match(/\d+$/)[0] - +b.name.match(/\d+$/)[0]);
  $('#palette-ref').innerHTML = ramp('Categorical', 'The 12 series colours, in order.', fam('categorical')) +
    ['violet', 'indigo', 'azure', 'teal', 'terracotta', 'rose', 'red', 'green'].map((f, i) =>
      ramp(f[0].toUpperCase() + f.slice(1), i === 6 ? 'Red and green: only for the good and bad setting.' : i ? '' : 'Each family: 9 steps, more is lighter.', fam(f))).join('');

  lightReady.then(() => { mount($('#jobs'), h(JobTabs, { id: 'dv-tabs', jobs, label: 'Charts and chart colours by job' })); FK.toc(); });
  FK.toc();
})();
