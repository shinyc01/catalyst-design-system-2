import React from 'react';
import { IFS } from '../components/index.js';

const IFS_GALLERY = [];
export default IFS_GALLERY;

{
  const { DataVizBar, DataVizGroupedBar, DataVizLine, DataVizIndicator, ValueLabel, LegendSwatch, DataVizHeader, DataVizCard, DataVizTooltip,
    ColumnChart, BarChart, GroupedColumnChart, StackedColumnChart, LineChart, AreaChart, PieChart, DonutChart, ScatterChart, BubbleChart,
    GaugeChart, WaterfallChart, FunnelChart, HeatmapChart, HistogramChart, BoxPlotChart, TreemapChart, ProgressRing, EvidenceStrength } = IFS;
  const Row = ({ label, children, style }) => <div className="g-row" style={style}><span className="g-label t-body-m-regular">{label}</span>{children}</div>;
  const Grid = ({ children, w = 558 }) => <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fill, ${w}px)`, gap: 'var(--space-600)', alignItems: 'start' }}>{children}</div>;
  const STATES = ['default', 'hover', 'cooper', 'loading', 'empty', 'no-results', 'error']; // D9 (2.0.6): every state keeps the card height
  const usd = v => IFS.format.money(v); // $860K, $19.4M, −$1.8M
  const usdAxis = v => IFS.format.money(v, { unit: 'M' }); // one unit per axis: $0, $0.5M, $1M, $1.5M
  const usdFull = v => IFS.format.money(v, { compact: false }); // tooltips show the full value (rule 10.6)
  // One gallery block per chart: every State (Default / Hover / Cooper / Loading / Empty / No results / Error), with the Chart / Table switch.
  const states = (Chart, props, hot = 0) => () => <Grid>{STATES.map(s => <Chart key={s} {...(props.format === usdAxis || props.format === usd ? { tooltipFormat: usdFull } : null)} {...props} state={s === 'default' ? undefined : s} defaultActive={s === 'hover' ? hot : undefined}
    onRetry={() => {}} onClearFilters={() => {}} />)}</Grid>;

  /* ---------------- atoms ---------------- */
  IFS_GALLERY.push({ name: 'DataVizBar', figma: 'bar-atom (4457:32996)', render: () => <>
    {['default', 'hover', 'out-of-focus', 'background', 'loading'].map(s => <Row key={s} label={s}><DataVizBar state={s} style={{ width: 238 }}>{'{info}'}</DataVizBar></Row>)}
    <Row label="categorical slots">{[1, 2, 3, 4].map(c => <DataVizBar key={c} color={c} style={{ width: 120 }}>$4.2M</DataVizBar>)}</Row>
  </> });

  IFS_GALLERY.push({ name: 'DataVizGroupedBar', figma: 'grouped-bar-molecule (4457:37362)', render: () => <>
    <Row label="horizontal"><DataVizGroupedBar type="horizontal" values={[1, 1, 1, 2.7]} style={{ width: 238, height: 192 }} /></Row>
    <Row label="vertical"><DataVizGroupedBar type="vertical" values={[1, 1, 1, 1]} style={{ width: 238, height: 192 }} /></Row>
    <Row label="horizontal · progress"><DataVizGroupedBar type="horizontal" progress value={64} max={100} style={{ width: 238, height: 36 }} /></Row>
    <Row label="vertical · progress"><DataVizGroupedBar type="vertical" progress value={64} max={100} style={{ width: 36, height: 238 }} /></Row>
    <Row label="with values"><DataVizGroupedBar type="vertical" showValues values={[42, 28, 18, 12]} style={{ width: 360, height: 40 }} /></Row>
  </> });

  IFS_GALLERY.push({ name: 'DataVizLine', figma: 'line-atom (4440:32650)', render: () => <>
    <Row label="solid"><div style={{ width: 212 }}><DataVizLine /></div></Row>
    <Row label="dashed"><div style={{ width: 212 }}><DataVizLine dashed /></div></Row>
    <Row label="vertical"><IFS.Inline gap="600" style={{ height: 60 }}><DataVizLine orientation="vertical" /><DataVizLine orientation="vertical" dashed /></IFS.Inline></Row>
  </> });

  IFS_GALLERY.push({ name: 'DataVizIndicator', figma: 'indicator-atom (4440:32643)', render: () => <>
    <Row label="types">{['default', 'selected', 'intended-target'].map(t => <DataVizIndicator key={t} type={t} />)}</Row>
    <Row label="categorical slots">{[1, 2, 3, 4].map(c => <DataVizIndicator key={c} color={c} />)}</Row>
  </> });

  IFS_GALLERY.push({ name: 'ValueLabel', figma: 'value-label-atom (4440:32611)', render: () => <>
    <Row label="states">{['primary', 'secondary', 'tertiary', 'empty', 'loading'].map(s => <ValueLabel key={s} state={s}>{'{info}'}</ValueLabel>)}</Row>
  </> });

  IFS_GALLERY.push({ name: 'LegendSwatch', figma: 'legend-swatch-atom (4440:32628) + info-hint-item (12:121968)', render: () => {
    // good / bad on the diverging palette (D7): worse = rose, better = azure, the words name both sides
    const items = [{ label: 'Loss', color: 'var(--color-data-viz-diverging-positive-2)', value: '357' }, { label: 'Unchanged', color: 'neutral', value: '745' }, { label: 'Gain', color: 'var(--color-data-viz-diverging-negative-2)', value: '519' }];
    return <>
      <Row label="states">{['default', 'hover', 'out-of-hover'].map(s => <LegendSwatch key={s} state={s} label="Title" value="Value" />)}
        <LegendSwatch state="intended-target" label="Intended target" /></Row>
      <Row label="inline · values"><IFS.Legend items={items} /></Row>
      <Row label="inline · no values"><IFS.Legend items={items} showValues={false} /></Row>
      <Row label="row (vertical list)" top><div style={{ width: 240 }}><IFS.Legend layout="row" items={[...items, { label: 'A very long category name that truncates', color: 7, value: '12', icon: 'system-info-hint' }]} /></div></Row>
      <Row label="row · no values" top><div style={{ width: 240 }}><IFS.Legend layout="row" items={items} showValues={false} /></div></Row>
      <Row label="shape (matches the mark)">{['square', 'line', 'dashed', 'dot'].map((sh, i) => <LegendSwatch key={sh} shape={sh} color={i + 1} label={sh} />)}</Row>
      <Row label="categorical slots">{Array.from({ length: 12 }, (_, i) => <LegendSwatch key={i} color={i + 1} label={String(i + 1)} />)}<LegendSwatch color="other" label="Other" /></Row>
    </>;
  } });

  IFS_GALLERY.push({ name: 'DataVizHeader', figma: 'data-viz-header-molecule (2154:2068)', render: () => {
    const h = { onEdit: () => {}, onDelete: () => {}, onMore: () => {} };
    return <>{[undefined, 'hover'].map(s => <React.Fragment key={s || 'd'}>
      <Row label={`${s || 'default'} · none`}><div style={{ width: 532 }}><DataVizHeader state={s} title="Create a chart or diagram" {...h} /></div></Row>
      <Row label={`${s || 'default'} · segmented`}><div style={{ width: 532 }}><DataVizHeader state={s} title="Create a chart or diagram" segments={['label', 'label 2']} {...h} /></div></Row>
      <Row label={`${s || 'default'} · button`}><div style={{ width: 532 }}><DataVizHeader state={s} title="Create a chart or diagram" button={{ label: 'Show all' }} {...h} /></div></Row>
    </React.Fragment>)}</>;
  } });

  IFS_GALLERY.push({ name: 'DataVizCard', figma: 'data-viz-card-organism (4457:33030)', render: () => <Grid w={582}>
    {[undefined, 'hover', 'drag', 'cooper'].map(s => (
      <DataVizCard key={s || 'd'} state={s} title="Create a chart or diagram" style={{ width: 582, margin: 'var(--space-150)' }}>
        <DataVizGroupedBar type="vertical" showValues values={[42, 28, 18, 12]} style={{ height: 40 }} />
        <div style={{ height: 180 }} />
      </DataVizCard>
    ))}
  </Grid> });

  IFS_GALLERY.push({ name: 'DataVizCard chart: actions / bare', figma: 'data-viz-card-organism (4457:33030)', render: () => <Grid w={558}>
    <DataVizCard variant="chart" state="hover" title="With header actions" style={{ width: 558 }} view="chart" onViewChange={() => {}}
      actions={<IFS.IconButton type="ghost" size="s" icon="system-dots-horizont" label="Widget actions" />}>
      <DataVizGroupedBar type="vertical" showValues values={[42, 28, 18, 12]} style={{ height: 40 }} />
      <div style={{ height: 120 }} />
    </DataVizCard>
    <div style={{ width: 558, padding: 'var(--space-150)', borderRadius: 'var(--radius-control)', background: 'var(--color-surface-secondary)' }}>
      <ColumnChart bare title="Bare chart" data={spend} valueLabel="Actual spend" format={usdAxis} height={160} />
    </div>
  </Grid> });

  IFS_GALLERY.push({ name: 'DataVizTooltip', figma: 'data-viz-modal-organism (4440:32681)', render: () => <Row label="modal · chart">
    <DataVizTooltip subtitle="{Category}" title="{Title}" value="$X" items={[{ label: 'Title', value: 'Value', color: 1 }, { label: 'Title', value: 'Value', color: 2 }]} />
    <DataVizTooltip variant="chart" title="Q4 FY25" value="$14.8M" delta={{ text: '+9% vs plan', direction: 'down' }}
      items={[{ label: 'Plan', value: '$13.6M' }, { label: 'Variance', value: '$1.2M' }, { label: 'Peer median', value: '$13.2M' }]} />
  </Row> });

  /* ---------------- core charts (every State) ---------------- */
  const spend = [
    { label: 'Q1 FY25', value: 8.2e6, reference: 9.3e6 }, { label: 'Q2 FY25', value: 11.4e6, reference: 10.4e6 },
    { label: 'Q3 FY25', value: 9.6e6, reference: 10.2e6 },
    { label: 'Q4 FY25', value: 14.8e6, reference: 13.4e6, delta: { text: '+9% vs plan', direction: 'down' }, details: [{ label: 'Plan', value: '$13.6M' }, { label: 'Variance', value: '$1.2M' }, { label: 'Peer median', value: '$13.2M' }] },
    { label: 'Q1 FY26', value: 12.1e6, reference: 13.4e6 }, { label: 'Q2 FY26', value: 16.3e6, reference: 15.6e6 }];
  // Rule 10.13 (Nov 27): forecast is the default and unmarked; forecastFrom = the last actual point (Today + the Actual zone); plan: <number> = a plan line
  const spendPlan = spend.map((d, i) => ({ label: d.label, value: d.value, plan: [9e6, 10.5e6, 10.5e6, 13.6e6, 12.5e6, 15e6][i] }));
  IFS_GALLERY.push({ name: 'ColumnChart', figma: 'chart-column (9862:12468)', render: () => <>
    {states(ColumnChart, { title: 'Spend by quarter', data: spend, valueLabel: 'Actual spend', format: usdAxis }, 3)()}
    <Grid>
      <ColumnChart title="Spend by quarter" data={spend.map(({ label, value }) => ({ label, value }))} forecastFrom="Q4 FY25" valueLabel="Spend" format={usdAxis} tooltipFormat={usdFull} />
      <ColumnChart title="Spend vs plan by quarter" data={spendPlan} forecastFrom="Q4 FY25" valueLabel="Spend" format={usdAxis} tooltipFormat={usdFull} defaultActive={3} />
    </Grid>
  </> });

  const outage = [{ label: 'North', value: 142, reference: 140 }, { label: 'Coastal', value: 118, reference: 124, delta: { text: '−6% vs last year', direction: 'down' }, details: [{ label: 'Last year', value: '126 min' }, { label: 'Feeders affected', value: '14' }, { label: 'Peer median', value: '124 min' }] },
    { label: 'Central', value: 96, reference: 93 }, { label: 'Mountain', value: 88, reference: 92 }, { label: 'Urban', value: 71, reference: 68 }, { label: 'Delta', value: 54, reference: 57 }];
  IFS_GALLERY.push({ name: 'BarChart', figma: 'chart-bar (9862:12961)', render: states(BarChart, { title: 'Outage minutes by region', data: outage, valueLabel: 'Outage minutes', sort: true }, 1) });

  const bva = [{ label: 'FY23', budget: 11e6, actual: 10.2e6, reference: 11.8e6 }, { label: 'FY24', budget: 12.5e6, actual: 13.4e6, reference: 11.8e6 },
    { label: 'FY25', budget: 14e6, actual: 15.2e6, reference: 15e6 }, { label: 'FY26', budget: 15.4e6, actual: 14.1e6, reference: 14.7e6 }];
  IFS_GALLERY.push({ name: 'GroupedColumnChart', figma: 'chart-grouped-column (9862:13445)', render: states(GroupedColumnChart, { title: 'Budget vs actual by year', data: bva, format: usdAxis,
    series: [{ key: 'budget', label: 'Budget' }, { key: 'actual', label: 'Actual' }] }, 2) });

  const cat = [{ label: 'Q1', capital: 8e6, maintenance: 5e6, emergency: 2e6 }, { label: 'Q2', capital: 9e6, maintenance: 5.5e6, emergency: 2.4e6 },
    { label: 'Q3', capital: 10e6, maintenance: 6e6, emergency: 2e6 }, { label: 'Q4', capital: 11.2e6, maintenance: 7.1e6, emergency: 3.1e6, delta: { text: '+7% vs Q3', direction: 'down' } },
    { label: 'Q1 next', capital: 10.4e6, maintenance: 6.6e6, emergency: 2.2e6 }];
  IFS_GALLERY.push({ name: 'StackedColumnChart', figma: 'chart-stacked-column (9863:11139)', render: states(StackedColumnChart, { title: 'Spend by category', data: cat, format: usdAxis,
    series: [{ key: 'capital', label: 'Capital' }, { key: 'maintenance', label: 'Maintenance' }, { key: 'emergency', label: 'Emergency' }] }, 3) });

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const ty = [128, 121, 134, 118, 112, 125, 108, 104, 117, 99, 96, 102], ly = [135, 130, 127, 131, 126, 129, 122, 125, 119, 121, 114, 118], pa = [124, 122, 123, 119, 116, 118, 114, 112, 113, 108, 106, 107];
  const trend = months.map((m, i) => ({ label: m, ty: ty[i], ly: ly[i], avg: pa[i], lo: pa[i] - 6, hi: pa[i] + 6 }));
  const plan = months.map((m, i) => ({ label: m, ty: ty[i], plan: 126 - i * 2 }));
  IFS_GALLERY.push({ name: 'LineChart', figma: 'chart-line (9863:11650)', render: () => <>
    {states(LineChart, { title: 'Outage minutes trend', data: trend,
      series: [{ key: 'ty', label: 'This year' }, { key: 'ly', label: 'Last year' }], band: { low: 'lo', high: 'hi', mid: 'avg', label: 'Peer avg ±1σ' } }, 7)()}
    <Grid>
      <LineChart title="Outage minutes vs plan" data={plan} forecastFrom="Jul" series={[{ key: 'ty', label: 'This year' }, { key: 'plan', label: 'Plan', plan: true }]} />
      {/* DV-U3 (owner Dec 10): curve="smooth", monotone along x, for a continuous trend; never for period totals */}
      <LineChart title="Outage minutes trend" subtitle="Smooth line (curve smooth): a continuous trend" curve="smooth" data={trend}
        series={[{ key: 'ty', label: 'This year' }, { key: 'ly', label: 'Last year' }]} band={{ low: 'lo', high: 'hi', mid: 'avg', label: 'Peer avg ±1σ' }} />
    </Grid>
  </> });

  const risk = months.map((m, i) => ({ label: m, risk: [5.8, 6.2, 6.9, 6.4, 7.3, 7.9, 7.5, 8.2, 8.8, 8.4, 9.1, 8.4][i] * 1e6, peer: (5.2 + i * 0.17) * 1e6 }));
  IFS_GALLERY.push({ name: 'AreaChart', figma: 'chart-area (9863:12167)', render: states(AreaChart, { title: 'Retained risk over time', data: risk, format: usdAxis,
    series: [{ key: 'risk', label: 'Retained risk' }], referenceKey: 'peer' }, 9) });

  IFS_GALLERY.push({ name: 'PieChart', figma: 'chart-pie (9866:12309)', render: states(PieChart, { title: 'Spend share by asset type', format: usd, valueLabel: 'Spend',
    data: [{ label: 'Transformers', value: 48.6e6 }, { label: 'Lines', value: 34.6e6, delta: { text: '+2 pts vs FY25', direction: 'down' } }, { label: 'Substations', value: 26.9e6 }, { label: 'Other', value: 17.9e6, color: 'other' }] }, 1) });

  IFS_GALLERY.push({ name: 'DonutChart', figma: 'chart-donut (9866:12774)', render: states(DonutChart, { title: 'Work orders by status', centerValue: '412', centerLabel: 'work orders', valueLabel: 'Work orders',
    data: [{ label: 'Done', value: 223 }, { label: 'In progress', value: 103 }, { label: 'Open', value: 62 }, { label: 'Cancelled', value: 24, color: 'other' }] }, 1) });

  const pts = [[20, 12], [23, 13.5], [26, 12.2], [43, 16], [53, 16.5], [75, 12.3], [75, 15.8], [92, 18.3], [95, 21.2], [120, 23.4], [121, 24.8], [150, 24.4], [160, 25], [190, 29.4]]
    .map(([x, y], i) => ({ label: `Completed project ${i + 1}`, x, y: y * 1e6, series: 'done' }))
    .concat([[57, 25.5], [70, 26.2], [71, 23.3], [78, 22.2], [90, 23.6], [100, 26.7], [102, 32.1], [143, 33], [165, 37], [188, 42.4]]
      .map(([x, y], i) => ({ label: i === 6 ? 'Feeder 14 undergrounding' : `Project ${i + 1}`, x, y: y * 1e6, series: 'wip', size: 4 + (i % 4) * 3 })));
  IFS_GALLERY.push({ name: 'ScatterChart', figma: 'chart-scatter (9866:13245)', render: states(ScatterChart, { title: 'Cost vs duration by project', data: pts, format: usdAxis, xUnit: 'days', xLabel: 'Duration', yLabel: 'Cost',
    series: [{ key: 'done', label: 'Completed' }, { key: 'wip', label: 'In progress' }], xReference: 87, yReference: 21e6 }, 20) });

  IFS_GALLERY.push({ name: 'GaugeChart', figma: 'chart-gauge (9867:618)', render: states(GaugeChart, { title: 'Plan delivery', value: 72, target: 85, reference: 64,
    label: 'of planned work delivered', valueLabel: 'Delivered', delta: { text: '−13 pts vs target', direction: 'down' } }, true) });

  IFS_GALLERY.push({ name: 'WaterfallChart', figma: 'chart-waterfall (9866:16075)', render: states(WaterfallChart, { title: 'Budget bridge', better: 'decrease', format: v => `$${Math.round(v / 1e6)}M`,
    data: [{ label: 'Plan', value: 120e6, total: true }, { label: 'Scope', value: 30e6 }, { label: 'Savings', value: -18e6 }, { label: 'Delay', value: 22e6 }, { label: 'Re-sequencing', value: -12e6 }, { label: 'Forecast', total: true }] }, 3) });

  IFS_GALLERY.push({ name: 'FunnelChart', figma: 'chart-funnel (9867:1065)', render: states(FunnelChart, { title: 'Project pipeline by stage',
    data: [{ label: 'Identified', value: 1240 }, { label: 'Scoped', value: 880, reference: 900 }, { label: 'Approved', value: 540, reference: 585 }, { label: 'In delivery', value: 310, reference: 360 }, { label: 'Completed', value: 190, reference: 230 }] }, 2) });

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 12 }, (_, i) => `${i * 2}h`);
  const heat = days.map((d, r) => hours.map((h, c) => Math.round(2 + 7 * Math.exp(-((c - 8.5) ** 2) / 6) + ((r * 7 + c * 3) % 3) - (r > 4 ? 1 : 0))));
  IFS_GALLERY.push({ name: 'HeatmapChart', figma: 'chart-heatmap (9866:14280)', render: states(HeatmapChart, { title: 'Outages by weekday and hour', rows: days, columns: hours, values: heat,
    lowLabel: 'Fewer outages', highLabel: 'More outages', valueLabel: 'outages', columnLabelEvery: 2 }, [3, 8]) });

  const durations = Array.from({ length: 160 }, (_, i) => Math.round(30 + 90 * Math.abs(Math.sin(i * 12.9898) * 0.5 + Math.sin(i * 4.1) * 0.5)));
  IFS_GALLERY.push({ name: 'HistogramChart', figma: 'chart-histogram (9864:14012)', render: states(HistogramChart, { title: 'Project duration distribution', values: durations, binWidth: 10,
    binFormat: a => `${a}`, valueLabel: 'Projects' }, 5) });

  IFS_GALLERY.push({ name: 'BubbleChart', figma: 'chart-bubble (9866:13788)', render: () => <Grid>
    <BubbleChart title="Cost vs duration, sized by customers" data={pts.filter(d => d.series === 'wip')} format={usdAxis} xUnit="days" xLabel="Duration" yLabel="Cost" sizeLabel="Customers (k)" />
  </Grid> });

  // BETA, not reviewed (owner Dec 10, DV-7 / DV-8): built from the Figma shots; may change after the data-viz review.
  const usdK = v => IFS.format.money(v, { unit: 'K' }); // $10K
  const box = [
    { label: 'North', min: 8.1e3, q1: 10.6e3, median: 12.1e3, q3: 14.2e3, max: 17.2e3, peer: { q1: 10.9e3, median: 11.8e3, q3: 13.1e3 } },
    { label: 'Coastal', min: 9.4e3, q1: 11.6e3, median: 13.4e3, q3: 15.6e3, max: 18.4e3, outliers: [5.2e3], peer: { q1: 13.2e3, median: 14.6e3, q3: 15.8e3 } },
    { label: 'Central', min: 7.2e3, q1: 8.8e3, median: 10.4e3, q3: 12.1e3, max: 14.9e3, peer: { q1: 9.1e3, median: 10.1e3, q3: 11.4e3 } },
    { label: 'Mountain', min: 11.1e3, q1: 13.5e3, median: 15.8e3, q3: 18.4e3, max: 21.6e3, outliers: [25.4e3], peer: { q1: 15.2e3, median: 16.6e3, q3: 17.9e3 }, delta: { text: '+$2.2K vs all regions', direction: 'up', tone: 'negative' } },
    { label: 'Urban', min: 10.2e3, q1: 12.4e3, median: 14.1e3, q3: 16.8e3, max: 19.5e3, peer: { q1: 12.1e3, median: 13.6e3, q3: 14.9e3 } },
  ];
  IFS_GALLERY.push({ name: 'BoxPlotChart', figma: 'chart-box-plot (9866:14997) · Beta · not reviewed', render: states(BoxPlotChart, { title: 'Cost per km by region', data: box, format: usdK,
    tooltipFormat: v => IFS.format.money(v, { unit: 'K' }), valueLabel: 'Cost per km', emptyTitle: 'Insufficient data', emptyText: 'Not enough data to display this chart yet.' }, 3) });

  const programSpend = [
    { label: 'Substations', value: 48.2e6, group: 'net' }, { label: 'Overhead lines', value: 31.5e6, group: 'net' }, { label: 'Transformers', value: 14.8e6, group: 'net' },
    { label: 'Underground cable', value: 22.4e6, group: 'field', delta: { text: '+3.1% vs plan', direction: 'up', tone: 'negative' },
      details: [{ label: 'Cable replacement', value: 12.1e6 }, { label: 'New connections', value: 6.8e6 }, { label: 'Fault repair', value: 3.5e6 }] },
    { label: 'Metering', value: 11.6e6, group: 'corp' }, { label: 'Vehicles', value: 7.9e6, group: 'corp' }, { label: 'IT', value: 4.2e6, group: 'corp' },
  ];
  IFS_GALLERY.push({ name: 'TreemapChart', figma: 'chart-treemap (9867:132) · Beta · not reviewed', render: states(TreemapChart, { title: 'Spend by program', data: programSpend, format: usd, valueLabel: 'Spend',
    groups: [{ key: 'net', label: 'Network assets' }, { key: 'field', label: 'Field operations', color: 'rose' }, { key: 'corp', label: 'Corporate', color: 'indigo' }],
    emptyTitle: 'Insufficient data', emptyText: 'Not enough data to display this chart yet.' }, 3) });

  /* ---------------- small molecules ---------------- */
  IFS_GALLERY.push({ name: 'ProgressRing', figma: 'progress-ring-molecule (4619:18187)', render: () => <>
    <Row label="%">{[100, 80, 60, 50, 40, 20, 10, 0].map(v => <ProgressRing key={v} value={v} />)}</Row>
    <Row label="size 48"><ProgressRing value={72} size={48} /></Row>
    <Row label="showValue (DV-2)"><ProgressRing value={72} showValue label="Readiness" /><ProgressRing value={100} showValue label="Readiness" /></Row>
  </> });

  IFS_GALLERY.push({ name: 'EvidenceStrength', figma: 'evidence-strength-bar-molecule (67:6634)', render: () => <>
    {[60, 87, 96].map(v => <Row key={v} label={v < 70 ? 'reject' : v < 90 ? 'review' : 'approve'}><div style={{ width: 364 }}><EvidenceStrength value={v} /></div></Row>)}
  </> });
}
