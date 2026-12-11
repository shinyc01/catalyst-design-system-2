import React from 'react';
import { IFS } from './registry.js';
import { useProgressAnnounce } from './data.jsx';
// Figma: Data Visualisation page (3487:19894) — data-viz Base atoms + the generic "core chart types".
// Rules (2.0.6, data viz round D1–D9, Nov 24; guide/rules.md 10.1): charts are built from the Base atoms; bars are zero-based; one measure
// = one colour (categorical slot 1); series take the categorical slots in order (keep it to 8: guidance; lines colour up to 12; stacks and slices fold into "Other");
// every chart backs its picture with exact values (hover/focus tooltip + the Chart / Table switch + a screen-reader table).

/* ------------------------------------------------------------------ helpers */

// Chart geometry the SVG needs as numbers (rule 11.3: chart geometry stays px).
const R_MARK = 2;        // = --radius-mark: the end of a bar away from the baseline (D8)
const GAP_MARK = 1;      // = --border-width-default: the one card-colour gap between the parts of every chart (stack segments, grouped bars, heatmap cells, funnel stages, gauge segments; slices use a 1 px stroke) (D8; 1 px, review Nov 25)
const TIP_GAP = 8;       // tooltip beside the mark, the same 8 px on either side (D5)
const LABEL_MIN = 24;    // value-axis labels closer than this thin out; gridlines stay (D3)
const HIT_R = 12;        // chart points get at least a 24 px hit area (G8, WCAG 2.5.8)
const SERIES_MAX = 8;    // series per chart by default (D6)
const SERIES_MAX_LABELLED = 12; // with direct labels (D6)

const SLOTS = 12;
const slotVar = n => `var(--color-data-viz-categorical-${n})`;
const OTHER = 'var(--color-data-viz-other)';
const WHITE = 'var(--color-data-viz-reference)'; // peer-median / reference marks
// Before 2.0.6 charts took a colour group name; those names still work (deprecated: each old step is an alias of the nearest new role).
// The 2.0.7 family names win (audit T-6, Nov 26): violet / indigo / azure / teal / terracotta / rose = that family's dark colour, so color="rose"
// draws rose like ramp="rose". Only the old names that aren't families any more still go through the deprecated groups.
const DV_FAMILIES = ['violet', 'indigo', 'azure', 'teal', 'terracotta', 'rose']; // the dark colour = ramp step 2 (never a slot number)
const DV_GROUPS = ['muted-purple', 'steel-blue', 'deep-green', 'cyan', 'alert'];
const DV_STEP = 3;
const dvVar = (group, step = DV_STEP) => `var(--color-data-viz-${group}-data-${step})`; // deprecated-ok: the documented path for old group names (until 3.0)
// Charts use data-viz colours only. color = a categorical slot (1–12), 'other', 'neutral' | 'reference' | 'target' | 'band', a data-viz token
// ('var(--color-data-viz-sequential-3)'), an old group name (deprecated), or undefined (= slot i + 1). Anything else is ignored (console
// warning) and the slot is used, so a chart never draws a colour outside the data-viz palette.
const DV_SPECIAL = { other: OTHER, neutral: 'var(--color-data-viz-neutral)', reference: 'var(--color-data-viz-reference)', target: 'var(--color-data-viz-target)', band: 'var(--color-data-viz-band)' };
const dvWarned = new Set();
function dvColor(color, i = 0, step = DV_STEP) {
  if (color == null || color === '') return slotVar((i % SLOTS) + 1);
  if (typeof color === 'number' || /^\d+$/.test(String(color))) return slotVar(((Number(color) - 1) % SLOTS + SLOTS) % SLOTS + 1);
  if (DV_SPECIAL[color]) return DV_SPECIAL[color];
  if (typeof color === 'string' && /^var\(--(color-)?data-viz-[a-z0-9-]+\)$/.test(color.trim())) return color.trim();
  if (DV_FAMILIES.includes(color)) return `var(--color-data-viz-sequential-${color}-2)`;
  if (DV_GROUPS.includes(color)) return dvVar(color, step);
  if (!dvWarned.has(color)) {
    dvWarned.add(color);
    if (typeof console !== 'undefined') console.warn(`IFS charts: "${color}" is not a data-viz colour; using the palette instead.`);
  }
  return slotVar((i % SLOTS) + 1);
}

// Series past the limit fold into one "Other" series (grey) that sums them, so totals stay true (D6).
function foldSeries(series, max) {
  if (series.length <= max) return series;
  const keep = series.slice(0, max - 1), rest = series.slice(max - 1);
  return [...keep, { key: '__other', label: 'Other', color: 'other', members: rest.map(s => s.key) }];
}
// Lines keep their own values: series past the limit draw in the "Other" grey and share one legend entry (a sum would flatten the scale).
function greyLines(series, max) {
  if (series.length <= max) return series;
  return series.map((s, i) => (i < max - 1 ? s : { ...s, color: 'other', group: '__other' }));
}
const valOf = (d, s) => (s.members ? s.members.reduce((t, k) => t + (Number(d[k]) || 0), 0) : d[s.key]);
const colorOf = (s, i) => dvColor(s.color, i);

// Full under 10,000, then compact (19.4K, 3.04M) with a true minus sign; '—' for no value. Same rules as IFS.format.number.
const defaultFormat = v => IFS.format.number(v, { compact: 'auto' });
const signed = (v, f) => (v > 0 ? '+' : v < 0 ? '−' : '') + f(Math.abs(v));

const NICE = [1, 2, 2.5, 5, 10];
function niceStep(range, count) {
  const raw = range / count;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const m = raw / p;
  return (NICE.find(n => m <= n) || 10) * p;
}
const nextNice = step => { const p = Math.pow(10, Math.floor(Math.log10(step) + 1e-9)), m = Math.round((step / p) * 10) / 10; const n = NICE.find(x => x > m + 1e-9); return (n || 20) * p; };
// D3: exactly `intervals` evenly spaced "nice" intervals covering [lo, hi] (default 4 = 5 labels; Cooper may ask for 2–8).
function scaleTicks(lo, hi, intervals = 4) {
  const n = Math.max(2, Math.min(8, Math.round(intervals) || 4));
  if (!(hi > lo)) hi = lo + 1;
  let step = niceStep(hi - lo, n);
  for (let k = 0; k < 24; k++) {
    const a = Math.floor(lo / step + 1e-9) * step;
    if (a + n * step >= hi - step * 1e-9) return Array.from({ length: n + 1 }, (_, i) => +(a + i * step).toFixed(10));
    step = nextNice(step);
  }
  return [lo, hi];
}
const finite = a => a.filter(v => typeof v === 'number' && Number.isFinite(v));
const sameIdx = (a, b) => (Array.isArray(a) && Array.isArray(b) ? a[0] === b[0] && a[1] === b[1] : a === b);

function useControlled(value, defaultValue, onChange) {
  const [inner, setInner] = React.useState(defaultValue);
  const cur = value !== undefined ? value : inner;
  const set = v => { if (value === undefined) setInner(v); onChange && onChange(v); };
  return [cur, set];
}

// Text width in the axis font (Body/S, follows density), for gutters and label thinning.
let measureCtx = null;
const measurers = new Map();
function measurer(font) {
  if (!font || typeof document === 'undefined') return s => String(s).length * 7;
  if (measurers.has(font)) return measurers.get(font);
  measureCtx = measureCtx || document.createElement('canvas').getContext('2d');
  const f = s => { measureCtx.font = font; return measureCtx.measureText(String(s)).width; };
  measurers.set(font, f);
  return f;
}

// Size of the plot box: charts fill the space the card leaves them (D2). fixedH = the `height` escape hatch.
function useBox(fixedH) {
  const ref = React.useRef(null);
  const [box, setBox] = React.useState({ w: 480, h: fixedH || 180, font: '', px: 12, barMin: 4, groupGap: 8 });
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const read = () => {
      const probe = el.querySelector('.ifs-chart__probe');
      const cs = probe && getComputedStyle(probe);
      const font = cs ? `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}` : '';
      const px = cs ? parseFloat(cs.fontSize) || 12 : 12;
      const root = getComputedStyle(el);
      const barMin = parseFloat(root.getPropertyValue('--size-data-viz-bar-min')) || 4, groupGap = parseFloat(root.getPropertyValue('--size-data-viz-group-gap-min')) || 8;
      setBox(b => {
        const w = el.clientWidth || b.w, h = fixedH || el.clientHeight || b.h;
        return w === b.w && h === b.h && font === b.font && barMin === b.barMin && groupGap === b.groupGap ? b : { w, h, font, px, barMin, groupGap };
      });
    };
    read();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fixedH]);
  return [ref, box];
}

// The chart card's outer width and its content width (inside the inset), for layout fallbacks that depend on the card, not the plot (DV-N2).
function useCardWidth(ref) {
  const [w, setW] = React.useState({ outer: 0, content: 0 });
  React.useLayoutEffect(() => {
    const card = ref.current && ref.current.closest('.ifs-dv-card');
    if (!card) return undefined;
    const read = () => { const cs = getComputedStyle(card), outer = card.getBoundingClientRect().width;
      const content = card.clientWidth - (parseFloat(cs.paddingInlineStart) || 0) - (parseFloat(cs.paddingInlineEnd) || 0);
      setW(o => (o.outer === outer && o.content === content ? o : { outer, content })); };
    read();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(read); ro.observe(card);
    return () => ro.disconnect();
  }, []);
  return w;
}

let dvUid = 0;
const useUid = p => { const r = React.useRef(null); if (r.current == null) r.current = `${p}-${++dvUid}`; return r.current; };

// Bar with the corner radius on the end away from the baseline only (D8): end = top | bottom | right | left | none.
// The baseline end stays square so the value reads true; bars shorter than 2 × the radius draw square.
function barPath(x, y, w, h, end = 'top', r = R_MARK) {
  if (h <= 0 || w <= 0) return '';
  const len = end === 'left' || end === 'right' ? w : h;
  if (end === 'none' || len < 2 * r) return `M${x},${y}h${w}v${h}h${-w}Z`;
  r = Math.min(r, (end === 'left' || end === 'right' ? h : w) / 2);
  if (end === 'top') return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
  if (end === 'bottom') return `M${x},${y}H${x + w}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}H${x + r}Q${x},${y + h} ${x},${y + h - r}Z`;
  if (end === 'right') return `M${x},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}H${x}Z`;
  return `M${x + w},${y}H${x + r}Q${x},${y} ${x},${y + r}V${y + h - r}Q${x},${y + h} ${x + r},${y + h}H${x + w}Z`;
}
function arcPath(cx, cy, r0, r1, a0, a1) { // angles in radians, 0 = 12 o'clock, clockwise
  const pt = (r, a) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const large = a1 - a0 > Math.PI ? 1 : 0;
  if (a1 - a0 >= Math.PI * 2 - 1e-6) a1 = a0 + Math.PI * 2 - 1e-4;
  const [x0, y0] = pt(r1, a0), [x1, y1] = pt(r1, a1);
  if (r0 <= 0) { return `M${cx},${cy}L${x0},${y0}A${r1},${r1} 0 ${large} 1 ${x1},${y1}Z`; }
  const [x2, y2] = pt(r0, a1), [x3, y3] = pt(r0, a0);
  return `M${x0},${y0}A${r1},${r1} 0 ${large} 1 ${x1},${y1}L${x2},${y2}A${r0},${r0} 0 ${large} 0 ${x3},${y3}Z`;
}

/* ------------------------------------------------------------------ atoms */

// Figma: bar-atom (4457:32996)
// Props: state default|hover|out-of-focus|background|loading, color = categorical slot (default 1) or a data-viz token (old group names
// with step still work), children = the value label (show-value; absent = hidden). Fills its parent. Hover keeps the full colour;
// out-of-focus is dimmed (Dark darkens, Light mixes with the card; never transparent, D5).
// The value inside the bar takes --color-text-on-solid (white) or --color-text-on-solid-dark (black), whichever contrasts more with the bar's
// colour (G2 #18, Nov 25; as the slice labels, rule 10.11; owner Dec 11: the same in both themes, by the colour alone).
function DataVizBar({ state = 'default', color = 1, step = 4, children, className, style, ...rest }) {
  const ref = React.useRef(null);
  const fill = dvColor(color, 0, step);
  const [ink, setInk] = React.useState(undefined);
  React.useLayoutEffect(() => { if (children != null && ref.current) setInk(inkOn(fill, ref.current)); }, [fill, children != null]);
  return (
    <div ref={ref} data-state={state === 'hover' ? 'hover' : undefined} className={IFS.cx('ifs-dv-bar', `ifs-dv-bar--${state}`, state === 'loading' && 'ifs-sk', className)}
      style={{ '--dv-c': fill, ...(ink && { '--dv-ink': ink }), ...style }} {...rest}>
      {children != null && state !== 'background' && state !== 'loading' && <ValueLabel>{children}</ValueLabel>}
    </div>
  );
}

// Figma: grouped-bar-molecule (4457:37362)
// Props: type horizontal (segments stacked top→bottom) | vertical (segments side by side), progress (meter: value against max on a
// neutral track), values = numbers (segment sizes; categorical slots 1, 2, 3 … in order — or, when color is a 2.0.7 family name, that
// family's ramp steps 2, 4, 6 … (rule 10.7); an old group name (deprecated) keeps its steps 4, 5, 6 …), value + max (progress), showValues,
// label (the progress meter's accessible name, default "Progress").
function DataVizGroupedBar({ type = 'horizontal', progress = false, values = [], value = 0, max = 100, color, showValues, format = defaultFormat, label = 'Progress', className, style, ...rest }) {
  if (progress) {
    const pct = Math.max(0, Math.min(1, max ? value / max : 0)) * 100;
    return (
      <div role="meter" aria-label={label} /* A11Y M3: a meter needs a name */ aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className={IFS.cx('ifs-dv-grouped', `ifs-dv-grouped--${type}`, 'ifs-dv-grouped--progress', className)} style={style} {...rest}>
        <DataVizBar state="background" className="ifs-dv-grouped__track" />
        <DataVizBar color={color ?? 1} className="ifs-dv-grouped__fill" style={type === 'vertical' ? { height: `${pct}%` } : { width: `${pct}%` }}>{showValues ? format(value) : null}</DataVizBar>
      </div>
    );
  }
  const group = DV_GROUPS.includes(color), fam = DV_FAMILIES.includes(color);
  return (
    <div className={IFS.cx('ifs-dv-grouped', `ifs-dv-grouped--${type}`, className)} style={style} {...rest}>
      {values.map((v, i) => <DataVizBar key={i} color={fam ? `var(--color-data-viz-sequential-${color}-${Math.min(9, 2 + 2 * i)})` : group ? color : i + 1} step={Math.min(10, 4 + i)} style={{ flexGrow: Math.max(0, v), flexBasis: 0 }}>{showValues ? format(v) : null}</DataVizBar>)}
    </div>
  );
}

// Figma: line-atom (4440:32650)
// Props: dashed (3/5 dash — median, reference lines; a dash on a data line is the person's choice, never a meaning the kit assigns, rule 10.13), orientation horizontal|vertical. Fills its parent's width (or height).
function DataVizLine({ dashed = false, orientation = 'horizontal', className, ...rest }) {
  return <span role="presentation" className={IFS.cx('ifs-dv-line', `ifs-dv-line--${orientation}`, dashed && 'ifs-dv-line--dashed', className)} {...rest} />;
}

// Figma: indicator-atom (4440:32643)
// Props: type default (8px data point) | selected (point + white ring) | intended-target (2×16 target tick), color = categorical slot (default 1) or data-viz token.
function DataVizIndicator({ type = 'default', color = 1, className, style, ...rest }) {
  return <span aria-hidden="true" className={IFS.cx('ifs-dv-indicator', `ifs-dv-indicator--${type}`, className)} style={{ '--dv-c': dvColor(color, 0, 4), ...style }} {...rest} />;
}

// Figma: value-label-atom (4440:32611)
// Props: state primary|secondary|tertiary|empty|loading, children = the value text (Label/M/medium 14/20).
function ValueLabel({ state = 'primary', children, className, ...rest }) {
  return (
    <span className={IFS.cx('ifs-dv-value', `ifs-dv-value--${state}`, className)} {...rest}>
      {state === 'loading' ? <span className="ifs-dv-value__skeleton ifs-sk" /> : state === 'empty' ? null : children}
    </span>
  );
}

// A legend swatch shows the colour of what it describes: chart series use data-viz colours (dvColor); a legend for something
// else (e.g. map risk bands drawn with system colours) may pass that colour's token. Tokens only: raw colours fall back to dvColor.
const legendColor = (color, step) => (typeof color === 'string' && /^var\(--[a-z0-9-]+\)$/.test(color.trim()) ? color.trim() : dvColor(color, 0, step));
// Figma: legend-swatch-atom (4440:32628) + info-hint-item (12:121968). One legend entry, two layouts (2.0.3: replaces InfoHintItem).
// Props: layout inline (horizontal legends: entries sit side by side) | row (vertical lists: fills its row, name truncates,
// value right-aligned); color = the data's colour: a categorical slot (1–12), 'other', a data-viz token, or 'neutral' (grey swatch for
// no-change data; `neutral` prop does the same); for non-chart legends any colour token; shape (2.0.6, D4: the swatch matches the mark)
// square (bars, areas, slices, cells) | line | dashed (lines) | dot (scatter); label; value (optional on every entry, tabular figures);
// icon (16, after the name); state default|hover|out-of-hover|intended-target; swatchOpacity (opacity-coded ramps).
// Hover only: legend entries are not clickable (Figma); hovering one dims the other series in the chart.
// fc = the series' index among lines: in forced colours the line swatch draws that series' dash style (G1).
function LegendSwatch({ layout = 'inline', state = 'default', color = 1, step = 4, shape = 'square', neutral, label, value, icon, swatchOpacity, fc, className, ...rest }) {
  const isNeutral = neutral || color === 'neutral';
  return (
    <span data-state={state} className={IFS.cx('ifs-dv-legend', `ifs-dv-legend--${layout}`, `ifs-dv-legend--${state}`, className)} {...rest}>
      {state === 'intended-target'
        ? <span className="ifs-dv-legend__target" aria-hidden="true" />
        : <span className={IFS.cx('ifs-dv-legend__swatch', shape !== 'square' && `ifs-dv-legend__swatch--${shape}`, isNeutral && 'ifs-dv-legend__swatch--neutral', fc != null && `ifs-dv-legend__swatch--fc-${fc % 6}`)} aria-hidden="true"
            style={isNeutral ? { opacity: swatchOpacity } : { '--sw': legendColor(color, step), opacity: swatchOpacity }} />}
      {label != null && <span className="ifs-dv-legend__name">{label}</span>}
      {icon && <IFS.Icon name={icon} size={16} className="ifs-dv-legend__icon" />}
      {value != null && <span className="ifs-dv-legend__value">{value}</span>}
    </span>
  );
}

// A legend: the entries for one chart. Props: items [{ key, label, color, step, shape, neutral, value, icon }] (the same colours the chart
// draws), layout inline (horizontal, wraps) | row (vertical list), showValues (default true: shows each item's value
// when it has one; false hides all values), align center|start (inline only).
function Legend({ items = [], layout = 'inline', showValues = true, align = 'center', className, ...rest }) {
  return (
    <div className={IFS.cx('ifs-legend', `ifs-legend--${layout}`, align === 'start' && 'ifs-legend--start', className)} {...rest}>
      {items.filter(Boolean).map((it, i) => <LegendSwatch key={it.key ?? i} layout={layout} {...it} value={showValues ? it.value : undefined} />)}
    </div>
  );
}

// Figma: data-viz-header-molecule (2154:2068)
// Props: title (H4, --color-text, on every chart-card header: chart card and organism, Nov 25), subtitle (item 11: one line under the title,
// Body/M, ellipsis with the full text on hover),
// state default|hover (forced; real hover/focus of the header or its card also shows the hover row),
// Right element: segments = SegmentedControl options (size M, rule 14.15) with segmentValue/defaultSegmentValue/onSegmentChange,
// or button = { label, onClick, iconRight } (Tertiary S). Hover row: drag handle (draggable), and ghost icon-buttons
// for onEdit / onDelete / onMore. hoverActions = custom hover-only node, viewSwitch = the chart card's Chart / Table switch (after the hover row),
// slot = always-visible end node (Figma "Slot"; the chart card's Evidence button).
// The controls sit in one row (.ifs-dv-header__controls); on the chart card that row is the title row (item 11: titles line up in every card,
// with or without a subtitle).
function DataVizHeader({ title, subtitle, state, segments, segmentValue, defaultSegmentValue, onSegmentChange, button, onEdit, onDelete, onMore,
  draggable = true, hoverActions, viewSwitch, slot, className, ...rest }) {
  const icons = (onEdit || onDelete || onMore) && <>
    {onEdit && <IFS.IconButton type="ghost" size="s" icon="system-edit-rename" label="Edit" onClick={onEdit} />}
    {onDelete && <IFS.IconButton type="ghost" size="s" icon="system-trash-delete" label="Delete" onClick={onDelete} />}
    {onMore && <IFS.IconButton type="ghost" size="s" icon="system-dots-horizont" label="More" onClick={onMore} />}
  </>;
  return (
    <div data-state={state} className={IFS.cx('ifs-dv-header', className)} {...rest}>
      <div className="ifs-dv-header__left">
        {draggable && <span className="ifs-dv-header__drag" aria-hidden="true"><IFS.Icon name="system-drag-and-drop" size={16} /></span>}
        <span className="ifs-dv-header__title">{title}</span>
        {subtitle != null && subtitle !== '' && <span className="ifs-dv-header__subtitle" title={typeof subtitle === 'string' ? subtitle : undefined}>{subtitle}</span>}
      </div>
      <div className="ifs-dv-header__controls">
        {segments && <IFS.SegmentedControl size="m" options={segments} value={segmentValue} defaultValue={defaultSegmentValue ?? (segments[0] && (segments[0].value ?? segments[0]))} onChange={onSegmentChange} />}
        {button && <IFS.Button type="tertiary" size="s" iconRight={button.iconRight === undefined ? 'arrow-right' : button.iconRight} onClick={button.onClick}>{button.label}</IFS.Button>}
        {(icons || hoverActions) && <div className="ifs-dv-header__hover">{hoverActions}{icons}</div>}
        {viewSwitch}
        {slot}
      </div>
    </div>
  );
}

// Item 9 (Nov 25): moving a chart card. Pointer: drag from the whole header (grab cursor, 4 px threshold, buttons and controls excluded,
// title not selectable); the card lifts and follows the pointer, then drops back (where it lands is the dashboard's job, phase 2:
// onDragEnd({ dx, dy })). Keyboard: the card is a tab stop; Space picks it up, the arrow keys move it one grid step (onMove({ col, row })),
// Space drops it (onMoveEnd({ col, row })), Esc cancels (onMoveEnd({ col, row, cancelled: true })); "Move" in ⋯ picks it up too.
// Every step is announced (IFS.announce, rule 9.19). Until a dashboard places it, a step shows as a --size-24 nudge.
const MOVE_THRESHOLD = 4; // px: the pointer travel before a press becomes a drag (item 9)
const MOVE_SKIP = 'button, a, input, select, textarea, [role=radio], [role=menu], [role=menuitem], [role=switch], [tabindex]:not(.ifs-dv-card)';
// Shared as IFS.useCardMove (CD-4: ContentCard's keyboard move); fallback / who name the card kind in the fallback name and the warning.
function useCardMove(ref, { enabled, title, onMove, onMoveEnd, onDragEnd, fallback = 'Chart', who = 'DataVizCard' }) {
  const [picked, setPicked] = React.useState(false);
  const [off, setOff] = React.useState([0, 0]);
  const offRef = React.useRef(off); offRef.current = off;
  const name = typeof title === 'string' ? title : fallback;
  // rule 9.23: never "Chart" as a name; the move announcements need a string title (audit Nov 30)
  React.useEffect(() => { if (enabled && typeof title !== 'string') warnOnce(`move-title-${who}`, `IFS.${who}: a movable card needs a string title; the move announcements fall back to "${fallback}" (rule 9.23)`); }, [enabled, typeof title]);
  const say = t => IFS.announce && IFS.announce(t);
  const pick = () => { if (!ref.current) return; setPicked(true); setOff([0, 0]); ref.current.focus({ preventScroll: true });
    say(`Picked up ${name}. Use the arrow keys to move it, Space to drop, Esc to cancel.`); };
  const drop = cancelled => { const [col, row] = offRef.current; setPicked(false); setOff([0, 0]);
    onMoveEnd && onMoveEnd({ col, row, cancelled: !!cancelled }); say(cancelled ? `Move cancelled. ${name} is back in place.` : `${name} dropped.`); };
  React.useEffect(() => {
    const el = ref.current; if (!enabled || !el) return undefined;
    let start = null, dragging = false;
    const down = e => {
      if (e.button !== 0 || !e.target.closest('.ifs-dv-header') || e.target.closest(MOVE_SKIP)) return;
      start = { x: e.clientX, y: e.clientY }; e.preventDefault();
    };
    const move = e => {
      if (!start) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (!dragging && Math.hypot(dx, dy) < MOVE_THRESHOLD) return;
      dragging = true; el.classList.add('is-lifted'); el.style.transform = `translate(${dx}px, ${dy}px)`; // ltr: pointer geometry
    };
    const up = e => {
      if (!start) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y; start = null;
      if (dragging) { dragging = false; el.classList.remove('is-lifted'); el.style.transform = ''; onDragEnd && onDragEnd({ dx, dy }); }
    };
    el.addEventListener('pointerdown', down); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    return () => { el.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
  }, [enabled, onDragEnd]);
  const onKeyDown = e => {
    if (!enabled || e.target !== ref.current) return;
    if (e.key === ' ') { e.preventDefault(); if (picked) drop(false); else pick(); return; }
    if (!picked) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); drop(true); return; }
    const rtl = IFS.getDirection && IFS.getDirection() === 'rtl';
    const d = { ArrowRight: [rtl ? -1 : 1, 0], ArrowLeft: [rtl ? 1 : -1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = [off[0] + d[0], off[1] + d[1]];
    setOff(n); onMove && onMove({ col: n[0], row: n[1] });
    say(`Moved ${e.key.replace('Arrow', '').toLowerCase()}: column ${n[0] >= 0 ? '+' : ''}${n[0]}, row ${n[1] >= 0 ? '+' : ''}${n[1]}.`);
  };
  const style = picked ? { transform: `translate(calc(${off[0]} * var(--size-24)), calc(${off[1]} * var(--size-24)))` } : undefined; // ltr: grid offset
  return { picked, pick, onKeyDown, style };
}

// Item 9: below 26rem (416 px) of outer card width (a quarter of a 1440 dashboard), Edit with Cooper moves from its own button into ⋯.
const NARROW_CARD_REM = 26;
function useNarrow(ref, enabled) {
  const [narrow, setNarrow] = React.useState(false);
  React.useLayoutEffect(() => {
    const el = ref.current; if (!enabled || !el || typeof ResizeObserver === 'undefined') return undefined;
    const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const check = () => setNarrow(el.getBoundingClientRect().width < NARROW_CARD_REM * rem());
    check();
    const ro = new ResizeObserver(check); ro.observe(el);
    return () => ro.disconnect();
  }, [enabled]);
  return narrow;
}

const VIEW_OPTIONS = [{ value: 'chart', icon: 'chart', label: 'Chart' }, { value: 'table', icon: 'system-table', label: 'Table' }];

// Figma: data-viz-card-organism (4457:33030)
// Props: state default|hover|drag|cooper, title, header = extra DataVizHeader props, children = Content slot, legend (node, below content).
// variant="chart" is the card every core chart (chart-column … chart-funnel) is drawn in (2.0.6, D1 / D2): the container rule (inset on
// all four sides, stack gap between header, plot and legend) and a fixed height, size default (--size-data-viz-card, 3 stat-card rows + 2 page gaps:
// 380 / 332 / 284 at a 16 gap) | large (2 default cards + the page gap: heatmaps, many bars, long legends); the plot fills what is left.
// Header (items 9 and 11, Nov 25): title (H4, --color-text) with an optional one-line subtitle (Body/M, --color-text-soft) under it; the
// 6-dot drag handle sits in the start inset on hover / keyboard focus (the title never moves). At the end: [hover / focus: Edit with Cooper
// (onEditWithCooper; false hides it; inside ⋯ on cards under 416 px), ⋯ (Move, then menuItems), actions] · Chart / Table switch (icon-only
// SegmentedControl M, when onViewChange is set; `view` = 'chart' | 'table') · Evidence button (onCooper; always visible). A chart's own
// control (header.segments, e.g. Year / Quarter) stays first. description = screen-reader text for the chart (aria-describedby; also at the
// top of the table view); never shown on the card (WCAG 1.1.1 is met by it and the table view; the visible "show descriptions" setting was
// removed Nov 30).
// movable (default true): drag from the header and keyboard move (Space / arrows / Space / Esc; useCardMove), with onMove, onMoveEnd,
// onDragEnd. menuItems = the screen's real extra ⋯ items (Menu items: download, full screen, remove from dashboard …).
// hideControls hides the switch and Evidence (no data to switch or explain: loading, empty, error, no results; D9).
// legendPosition below (default) | beside (pie and donut: the list sits beside the plot); the same name as the charts' prop (rule 10.5).
// legendPlacement is its deprecated alias (removed in 3.0). autoHeight = no fixed height (the `height`
// escape hatch). bare = no frame: no padding, fill, border or header — just the content and legend, for a chart placed inside another
// frame that already draws the header (e.g. a dashboard widget); it fills that frame's height.
let dvCardUid = 0;
function DataVizCard({ variant = 'organism', state, title, subtitle, description, header, legend, children, onCooper, onEditWithCooper, view, onViewChange,
  actions, menuItems, movable = true, onMove, onMoveEnd, onDragEnd, bare, size = 'default', legendPosition: legendPositionIn, legendPlacement, hideControls, autoHeight, className, style, ...rest }) {
  const ref = React.useRef(null);
  const legendPosition = legendPositionIn || legendPlacement || 'below'; // legendPlacement: deprecated alias (RULES M14, 2.0.7)
  const descId = React.useMemo(() => `ifs-dv-desc-${++dvCardUid}`, []);
  const isChart = variant === 'chart' && !bare;
  const canMove = isChart && movable && !(header && header.draggable === false);
  const narrow = useNarrow(ref, isChart);
  const mv = useCardMove(ref, { enabled: canMove, title, onMove, onMoveEnd, onDragEnd });
  if (variant === 'chart') {
    const cooper = onEditWithCooper !== false;
    const items = [
      cooper && narrow && { label: 'Edit with Cooper', icon: 'cooper-system-icon', onClick: onEditWithCooper || undefined },
      canMove && { label: 'Move', icon: 'system-drag-and-drop', onClick: mv.pick },
      ...(menuItems || []),
    ].filter(Boolean);
    const hover = (cooper && !narrow) || items.length || actions;
    return (
      <section ref={ref} data-state={state} aria-label={typeof title === 'string' ? (canMove ? `${title}, chart card. Space to move.` : title) : undefined}
        aria-describedby={description ? descId : undefined}
        tabIndex={canMove ? 0 : undefined} onKeyDown={canMove ? mv.onKeyDown : undefined}
        className={IFS.cx('ifs-dv-card', 'ifs-dv-card--chart', bare && 'ifs-dv-card--bare', size === 'large' && 'ifs-dv-card--large', autoHeight && 'ifs-dv-card--auto',
          canMove && 'ifs-dv-card--movable', mv.picked && 'is-picked', narrow && 'ifs-dv-card--narrow', state && `ifs-dv-card--${state}`, className)}
        style={mv.style ? { ...style, ...mv.style } : style} {...rest}>
        {!bare && <DataVizHeader title={title} subtitle={subtitle} {...header} draggable={canMove}
          hoverActions={hover ? <>
            {cooper && !narrow && <IFS.Button type="tertiary" size="s" iconLeft="cooper-system-icon" onClick={onEditWithCooper || undefined}>Edit with Cooper</IFS.Button>}
            {items.length > 0 && <IFS.Menu more="More actions" items={items} />}
            {actions}
          </> : undefined}
          viewSwitch={onViewChange && !hideControls ? <IFS.SegmentedControl iconOnly size="m" className="ifs-dv-header__view" aria-label="View as"
            options={VIEW_OPTIONS} value={view || 'chart'} onChange={onViewChange} /> : undefined}
          slot={hideControls ? undefined : <IFS.EvidenceButton onClick={onCooper} /* the kit's one name, "Evidence chain" (button.jsx) */ />} />}
        {description && <p id={descId} className="ifs-sr-only">{description}</p>}
        <div className={IFS.cx('ifs-dv-card__body', legend && legendPosition === 'beside' && 'ifs-dv-card__body--beside')}>
          {children}
          {legend && legendPosition === 'beside' && <div className="ifs-dv-card__legend ifs-dv-card__legend--beside">{legend}</div>}
        </div>
        {legend && legendPosition !== 'beside' && <div className="ifs-dv-card__legend">{legend}</div>}
      </section>
    );
  }
  return (
    <section data-state={state} aria-label={typeof title === 'string' ? title : undefined}
      className={IFS.cx('ifs-dv-card', bare && 'ifs-dv-card--bare', state && `ifs-dv-card--${state}`, className)} style={style} {...rest}>
      {!bare && <DataVizHeader title={title} {...header} hoverActions={actions || (header && header.hoverActions) ? <>{header && header.hoverActions}{actions}</> : undefined} />}
      <div className="ifs-dv-card__content">{children}{legend && <div className="ifs-dv-card__legend">{legend}</div>}</div>
    </section>
  );
}

// Figma: data-viz-modal-organism (4440:32681) and the chart-info-modal tooltip used by every core chart.
// Props: title, subtitle (Category line above the title → organism layout, value right of the title),
// value (chart layout: second line), delta = { text, direction up|down, tone positive|negative }, items = [{ label, value, color, shape }]
// (shape square | line | dashed | dot: the same swatch as the legend, D4; no shape = dot; swatches show only when more than one item has a colour,
// so a single-series tooltip has none; sub: true = a row under the one above, indented, no swatch, e.g. the series folded into "Other"),
// showValue (Figma show-value),
// variant chart (content-sized, 12–20rem, D5) | modal (256). children are appended under the items.
function DataVizTooltip({ title, subtitle, value, delta, items = [], showValue = true, variant = 'modal', children, className, ...rest }) {
  const deltaEl = delta && (
    <span className={IFS.cx('ifs-dv-tooltip__delta', delta.tone === 'negative' && 'ifs-dv-tooltip__delta--negative')}>
      <IFS.Icon name={delta.direction === 'down' ? 'arrow-caret-down-filled' : 'arrow-caret-up-filled'} size={12} />{delta.text}
    </span>
  );
  const swatches = items.filter(it => it.color).length > 1;
  return (
    <div role="tooltip" className={IFS.cx('ifs-dv-tooltip', `ifs-dv-tooltip--${variant}`, className)} {...rest}>
      <div className="ifs-dv-tooltip__head">
        {subtitle != null ? (
          <div className="ifs-dv-tooltip__titlerow">
            <div className="ifs-dv-tooltip__titles"><span className="ifs-dv-tooltip__sub">{subtitle}</span><span className="ifs-dv-tooltip__title">{title}</span></div>
            {showValue && value != null && <span className="ifs-dv-tooltip__title">{value}</span>}
          </div>
        ) : <>
          <span className="ifs-dv-tooltip__title">{title}</span>
          {((showValue && value != null) || deltaEl) && <div className="ifs-dv-tooltip__line"><span>{showValue ? value : null}</span>{deltaEl}</div>}
        </>}
      </div>
      {(items.length > 0 || children) && <span className="ifs-dv-tooltip__divider" />}
      {items.length > 0 && (
        <div className="ifs-dv-tooltip__items">
          {items.map((it, i) => (
            <div key={i} className={IFS.cx('ifs-dv-tooltip__item', it.sub && 'ifs-dv-tooltip__item--sub')}>
              {swatches && it.color && <span className={IFS.cx(it.shape ? 'ifs-dv-tooltip__swatch' : 'ifs-dv-tooltip__dot', it.shape && `ifs-dv-tooltip__swatch--${it.shape}`)}
                style={it.shape ? { '--sw': legendColor(it.color) } : { background: legendColor(it.color) }} />}
              <span className="ifs-dv-tooltip__name">{it.label}</span>
              <span className="ifs-dv-tooltip__val">{it.value}</span>
            </div>
          ))}
        </div>
      )}
      {children}
    </div>
  );
}

// Text on a mark (slice labels, bar values, tiles): --color-text-on-solid or -on-solid-dark, whichever has the higher contrast on that fill (both resolved from the
// tokens at run time, so a palette swap stays right). Slots 1–12 + Other all reach 4.5:1 with their pick (rule 10.11).
const lumOf = c => {
  const m = String(c).trim().match(/^#([0-9a-f]{6})$/i) || String(c).match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const v = m[1].includes(',') ? m[1].split(',').slice(0, 3).map(Number) : [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16));
  const [r, g, b] = v.map(x => { x /= 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const inkCache = new Map();
function inkOn(fill, el) {
  const name = (String(fill).match(/^var\((--[a-z0-9-]+)\)$/) || [])[1];
  if (!name || !el || typeof getComputedStyle === 'undefined') return 'var(--color-text)';
  // Owner Dec 11: the ink follows the mark's own colour, never the theme: white or black, whichever reads better on that fill, so the same
  // slice colour gets the same label in Dark and Light (the old text / inverse pair flipped with the theme, and the cache was per token name).
  const cs = getComputedStyle(el), val = cs.getPropertyValue(name).trim(), key = name + '|' + val;
  if (inkCache.has(key)) return inkCache.get(key);
  const f = lumOf(val), lt = lumOf(cs.getPropertyValue('--color-text-on-solid')), dk = lumOf(cs.getPropertyValue('--color-text-on-solid-dark'));
  if (f == null || lt == null || dk == null) return 'var(--color-text)';
  const cr = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  const ink = cr(f, lt) >= cr(f, dk) ? 'var(--color-text-on-solid)' : 'var(--color-text-on-solid-dark)';
  inkCache.set(key, ink);
  return ink;
}

// G1 (Nov 25), forced colours (Windows High Contrast), following Power BI's high-contrast model: marks become CanvasText outlines on
// Canvas (CSS, charts.css), and line series are told apart by a dash style and a point shape each (legend swatches match). Heatmaps keep
// their ramp and print each value. useForcedColors() follows the OS setting live.
const FC_DASH = [undefined, '8 4', '2 3', '10 3 2 3', '4 4', '12 3 2 3 2 3'];
const FC_BRIDGE = '1 6'; // the connectGaps bridge in forced colours: sparse dots, a pattern no series in FC_DASH uses (rule 9.13)
const FC_SHAPES = ['circle', 'square', 'triangle', 'diamond', 'cross', 'ring'];
const FC_KEY = 22; // px: the dash-and-shape key before a line's end label in forced colours (chart geometry)
function useForcedColors() {
  const q = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(forced-colors: active)') : null;
  const [on, setOn] = React.useState(!!(q && q.matches));
  React.useEffect(() => { if (!q) return undefined; const f = () => setOn(q.matches); q.addEventListener('change', f); return () => q.removeEventListener('change', f); }, []);
  return on;
}
function FcPoint({ kind, x, y, r = 3.5 }) {
  if (kind === 'square') return <rect x={x - r} y={y - r} width={2 * r} height={2 * r} className="ifs-chart__fc-point" />;
  if (kind === 'triangle') return <path d={`M${x},${y - r * 1.2}L${x + r * 1.1},${y + r * 0.8}L${x - r * 1.1},${y + r * 0.8}Z`} className="ifs-chart__fc-point" />;
  if (kind === 'diamond') return <path d={`M${x},${y - r * 1.3}L${x + r * 1.3},${y}L${x},${y + r * 1.3}L${x - r * 1.3},${y}Z`} className="ifs-chart__fc-point" />;
  if (kind === 'cross') return <path d={`M${x - r},${y - r}L${x + r},${y + r}M${x + r},${y - r}L${x - r},${y + r}`} className="ifs-chart__fc-point ifs-chart__fc-point--stroke" />;
  if (kind === 'ring') return <circle cx={x} cy={y} r={r} className="ifs-chart__fc-point ifs-chart__fc-point--stroke" />;
  return <circle cx={x} cy={y} r={r} className="ifs-chart__fc-point" />;
}

/* ------------------------------------------------------------------ chart shell */

// D5: the tooltip sits beside the mark with the same 8 px gap on either side: end side first, start side near the edge; never over
// the mark; vertically at the mark's top, kept inside the plot. anchor = { x0, x1, y } (the mark's start and end x, its top y).
// Hoverable: the pointer can rest on it (the plot keeps tracking the column under the pointer, WCAG 1.4.13).
// The nearest ancestor that clips or scrolls the card (AppShell's content area), or null for the window (A11Y M3, Dec 1).
function chartScrollArea(el) {
  for (let n = el.parentElement; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
    if (getComputedStyle(n).overflowY !== 'visible') return n;
  }
  return null;
}
function ChartTip({ anchor, box, tip, plotRef }) {
  const ref = React.useRef(null);
  const [pos, setPos] = React.useState(null);
  const key = anchor ? `${anchor.x0},${anchor.x1},${anchor.y}` : '';
  React.useLayoutEffect(() => {
    if (!ref.current || !anchor) return;
    const w = ref.current.offsetWidth, h = ref.current.offsetHeight;
    const rtl = plotRef && plotRef.current && getComputedStyle(plotRef.current).direction === 'rtl';
    const endX = anchor.x1 + TIP_GAP, startX = anchor.x0 - TIP_GAP - w;
    const fitsEnd = endX + w <= box.w, fitsStart = startX >= 0;
    let left;
    // DV-N2 (Nov 30, rule 10.6): when neither side has room (a narrow card, ~240), the tooltip sits above the mark, centred on it, so it
    // is never over the mark
    const above = !fitsEnd && !fitsStart;
    if (above) left = (anchor.x0 + anchor.x1) / 2 - w / 2;
    else if (rtl) left = fitsStart ? startX : endX;
    else left = fitsEnd ? endX : startX;
    // kept inside the card (the plot may be shorter than a tooltip with many rows)
    const plot = plotRef && plotRef.current, card = plot && plot.closest('.ifs-dv-card');
    const pr = plot && plot.getBoundingClientRect(), cr = card && card.getBoundingClientRect();
    // Above the mark it may rise past the card's top edge, so it never covers the hovered points (final check A11Y M2, Nov 30; rule 10.6),
    // but only up to the top of the area that scrolls it (inside AppShell the content scrolls under the page header) or the window. With no
    // room there, it goes below the plot (A11Y M3, Dec 1).
    const sc = card && chartScrollArea(card), sr = sc ? sc.getBoundingClientRect() : { top: 0, bottom: typeof window !== 'undefined' ? window.innerHeight : box.h };
    const minTop = above && pr ? Math.max(0, sr.top) + TIP_GAP - pr.top : cr ? Math.min(0, cr.top - pr.top + TIP_GAP) : 0;
    let maxTop = (cr ? cr.bottom - pr.top - TIP_GAP : box.h) - h;
    let want = above ? anchor.y - TIP_GAP - h : anchor.y - TIP_GAP;
    if (above && pr && want < minTop) { want = box.h + TIP_GAP; maxTop = Math.max(minTop, sr.bottom - pr.top - TIP_GAP - h); }
    const top = Math.max(minTop, Math.min(want, maxTop));
    // and inside the card sideways (rule 10.6), so the page never scrolls sideways
    if (cr) left = Math.max(cr.left - pr.left + TIP_GAP, Math.min(left, cr.right - pr.left - TIP_GAP - w));
    // and inside the window (audit run 2 L1: at 200% text the card can be wider than the viewport)
    if (pr && typeof document !== 'undefined') { const vw = document.documentElement.clientWidth;
      left = Math.max(TIP_GAP - pr.left, Math.min(left, vw - pr.left - TIP_GAP - w)); }
    setPos(p => (p && p.left === left && p.top === top ? p : { left, top }));
  }, [key, box.w, box.h, tip && tip.title, tip && (tip.items || []).length]);
  if (!anchor || !tip) return null;
  return (
    <div ref={ref} className="ifs-chart__tip" style={pos || { /* ltr: chart tooltip placed from the mark */ left: anchor.x1 + TIP_GAP, top: anchor.y, visibility: 'hidden' }}>
      <DataVizTooltip variant="chart" {...tip} />
    </div>
  );
}

// Grey skeleton drawn while loading (Figma State=Loading, L1): static plot shapes with the one slow pulse, filling the plot area.
function ChartSkeleton({ kind = 'bars', height, title }) {
  const [ref, box] = useBox(height);
  const W = box.w, H = box.h;
  const x0 = 40, x1 = W - 8, yT = 8, yB = H - 24;
  const hs = [0.5, 0.7, 0.59, 0.91, 0.74, 1];
  const band = (x1 - x0) / hs.length;
  return (
    <div className="ifs-chart__skeleton" role="img" aria-busy="true" aria-label={typeof title === 'string' && title ? `Loading ${title}` : 'Loading…' /* rule 9.23: the label names the chart */}>
      <div ref={ref} className="ifs-chart__plot" style={height ? { height } : undefined}>
        <span className="ifs-chart__probe" aria-hidden="true">0</span>
        <svg className="ifs-chart__svg" width={W} height={H} aria-hidden="true">
          {kind === 'ring' ? (
            <circle cx={W / 2} cy={H / 2} r={Math.max(8, Math.min(H, W) / 2 - 24)} fill="none" className="ifs-chart__skel-stroke ifs-sk" strokeWidth={Math.max(8, Math.min(H, W) / 6)} />
          ) : kind === 'tiles' ? squarify([48, 22, 15, 31, 12, 8, 6], { x: 0, y: 0, w: W, h: H }).map((t, i) => /* TreemapChart (beta): the tile layout */
            <rect key={i} x={t.x} y={t.y} width={Math.max(0, t.w - GAP_MARK)} height={Math.max(0, t.h - GAP_MARK)} rx={R_MARK} className="ifs-chart__skel ifs-sk" />
          ) : <>
            {[0, 1, 2, 3, 4].map(i => { const y = yB - (i * (yB - yT)) / 4; return <g key={i}>
              <line x1={x0} x2={x1} y1={y} y2={y} className={i ? 'ifs-chart__grid' : 'ifs-chart__skel-stroke ifs-sk'} />
              <rect x={4} y={y - 4} width={[16, 24, 28, 28, 30][i]} height={8} rx={2} className="ifs-chart__skel ifs-sk" />
            </g>; })}
            {hs.map((h, i) => <g key={i}>
              {kind === 'boxes' /* BoxPlotChart (beta): a box per category */
                ? <rect x={x0 + band * i + band * 0.32} y={yB - h * (yB - yT) * 0.7} width={band * 0.36} height={(yB - yT) * 0.3} rx={2} className="ifs-chart__skel ifs-sk" />
                : <path d={barPath(x0 + band * i + band * 0.22, yB - h * (yB - yT) * 0.84, band * 0.56, h * (yB - yT) * 0.84)} className="ifs-chart__skel ifs-sk" />}
              <rect x={x0 + band * i + band * 0.2} y={yB + 10} width={band * 0.6} height={8} rx={2} className="ifs-chart__skel ifs-sk" />
            </g>)}
          </>}
        </svg>
      </div>
    </div>
  );
}

// D9 · L2: the skeleton waits 300 ms, so fast loads never flash.
function useDelayed(on, ms = 300) {
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    if (!on) { setShown(false); return undefined; }
    const t = setTimeout(() => setShown(true), ms);
    return () => clearTimeout(t);
  }, [on, ms]);
  return on && shown;
}

// Legend row (below the plot, centred, D4): max 2 lines; entries that would start a third line are replaced by "+N more"
// (their names in its tooltip; every value is in the table view).
function LegendRow({ children, beside }) {
  const ref = React.useRef(null);
  const kids = React.Children.toArray(children).filter(Boolean);
  const [hide, setHide] = React.useState(0);
  React.useLayoutEffect(() => { setHide(0); }, [kids.length]);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el || beside) return undefined;
    const check = () => {
      const items = [...el.children];
      if (!items.length) return;
      const top0 = items[0].offsetTop, rowH = items[0].offsetHeight;
      const over = items.filter(c => c.offsetTop > top0 + rowH * 1.5).length;
      if (over > 0) setHide(h => Math.min(kids.length - 1, h + over));
    };
    check();
    if (typeof ResizeObserver === 'undefined') return undefined;
    let w = el.clientWidth;
    const ro = new ResizeObserver(() => { if (el.clientWidth !== w) { w = el.clientWidth; setHide(0); } }); // re-fit on a width change only
    ro.observe(el);
    return () => ro.disconnect();
  }, [hide, kids.length, beside]);
  const shown = hide ? kids.slice(0, kids.length - hide) : kids;
  const hidden = hide ? kids.slice(kids.length - hide) : [];
  return (
    <div ref={ref} className={IFS.cx('ifs-chart__legend', beside && 'ifs-chart__legend--beside')}>
      {shown}
      {hidden.length > 0 && <span className="ifs-dv-legend ifs-chart__legend-more" title={hidden.map(k => k.props.label).join(', ')}>+{hidden.length} more</span>}
    </div>
  );
}

// Legend entries from [{ key, label, color, shape, opacity, target, value }]; hovering an entry dims the other series (D4).
// One entry = no legend: the title names the measure (D4).
function ChartLegend({ items, active, onActive, layout = 'inline', beside, extra }) {
  const list = (items || []).filter(Boolean);
  if (list.length <= 1 && !extra) return null;
  return (
    <LegendRow beside={beside}>
      {list.length > 1 && list.map((it, i) => (
        <LegendSwatch key={it.key ?? i} layout={layout} label={it.label} color={it.color} shape={it.shape} fc={it.fc} swatchOpacity={it.opacity} value={it.value} neutral={it.neutral}
          state={it.target ? 'intended-target' : active == null ? 'default' : active === (it.key ?? i) ? 'hover' : 'out-of-hover'}
          onMouseEnter={onActive && it.key != null ? () => onActive(it.key) : undefined} onMouseLeave={onActive ? () => onActive(null) : undefined} />
      ))}
      {extra}
    </LegendRow>
  );
}

const STATE_COPY = {
  // empty: the screen passes emptyText saying when the data will appear (words.md, rule 8.51); no default body.
  empty: { cause: 'first-run', icon: null, heading: 'Not enough data yet', body: undefined },
  'no-results': { cause: 'no-results', heading: 'No matches for these filters', body: 'Change or clear the filters.' },
  error: { cause: 'error', heading: 'Couldn’t load this chart', body: 'The server didn’t respond. Try again in a minute.' /* rule 8.22: the system's problem, not the connection */ },
};

// Shared frame for every core chart: DataVizCard (variant chart) + states + Chart / Table switch + screen-reader table.
// Shell props (all charts): title, subtitle (one line under the title, item 11), description (screen-reader text: aria-describedby on the
// card and the top of the table view; never shown on the card), state default|hover|cooper|loading|empty|no-results|error (hover = forced card hover; real hover works
// too), size default|large (the card height, D2), height (escape hatch: a fixed plot height in px, the card then hugs it),
// view / defaultView chart|table / onViewChange, defaultActive (index — or [row, col] for heatmap — whose tooltip starts open), onCooper,
// onEditWithCooper, actions (a screen's real extra actions, in the hover row), menuItems (its ⋯ items, after Move), movable / onMove /
// onMoveEnd / onDragEnd (item 9; see DataVizCard), bare (no frame or header: for a chart inside a widget frame),
// legendPosition below | beside (2.0.7, item 17: where the legend sits; unset = the type's default, rule 10.5: below for bars, columns, stacks,
// scatter, gauge, waterfall, funnel and heatmap; beside for pie and donut; line and area name their lines at the ends),
// valueTicks (2–8 value-axis intervals, default 4 = 5 labels, D3), tooltipFormat (the tooltip's full value, rule 10.6), emptyTitle / emptyText, noResultsTitle / noResultsText /
// onClearFilters, errorTitle / errorText / onRetry, className, style.
// States (D9): the card keeps its height in every state and the title stays; the switch, Evidence and the legend hide while there is no data.
// Loading shows the skeleton after 300 ms; empty / no results / error show an RegionState (section) inside the card.
function ChartShell({ title, subtitle, description, state, legend: legendIn, legendPosition, table, isEmpty, skeleton = 'bars', height, size, view, defaultView = 'chart', onViewChange,
  onCooper, onEditWithCooper, actions, menuItems, movable, onMove, onMoveEnd, onDragEnd, bare, emptyTitle, emptyText, noResultsTitle, noResultsText, onClearFilters, errorTitle, errorText, onRetry,
  className, style, children }) {
  const [v, setV] = useControlled(view, defaultView, onViewChange);
  // legendPosition (2.0.7, item 17): below (a centred row) | beside (a list on the end side); unset = the chart type's default (rule 10.5)
  const legend = legendIn && (legendPosition === 'below' || legendPosition === 'beside')
    ? { ...legendIn, beside: legendPosition === 'beside', layout: legendPosition === 'beside' ? 'row' : 'inline' } : legendIn;
  const mode = state === 'loading' ? 'loading' : state === 'error' ? 'error' : state === 'no-results' ? 'no-results'
    : state === 'empty' || isEmpty ? 'empty' : v === 'table' && table ? 'table' : 'chart';
  const skel = useDelayed(mode === 'loading');
  const cardState = state === 'hover' || state === 'cooper' ? state : undefined;
  const noData = mode !== 'chart' && mode !== 'table';
  const tbl = table && (
    <table className="ifs-chart__sr">
      {title && <caption>{title}</caption>}
      <thead><tr>{table.columns.map(c => <th key={c.key} scope="col">{c.title}</th>)}</tr></thead>
      <tbody>{table.rows.map(r => <tr key={r.id}>{table.columns.map((c, i) => i === 0 ? <th key={c.key} scope="row">{r[c.key]}</th> : <td key={c.key}>{r[c.key]}</td>)}</tr>)}</tbody>
    </table>
  );
  const copy = STATE_COPY[mode];
  const heading = { empty: emptyTitle, 'no-results': noResultsTitle, error: errorTitle }[mode];
  const body = { empty: emptyText, 'no-results': noResultsText, error: errorText }[mode];
  const action = mode === 'error' ? { type: 'secondary', onClick: onRetry } : mode === 'no-results' ? { onClick: onClearFilters } : undefined;
  const hasLegend = legend && ((legend.items || []).filter(Boolean).length > 1 || legend.extra);
  const legendNode = mode === 'chart' && hasLegend ? <ChartLegend {...legend} /> : null;
  return (
    <DataVizCard variant="chart" title={title} subtitle={subtitle} description={description} state={cardState} size={size} autoHeight={height != null && !bare} style={style}
      className={IFS.cx('ifs-chart', `ifs-chart--${mode}`, className)}
      onCooper={onCooper} onEditWithCooper={onEditWithCooper} actions={actions} menuItems={menuItems} movable={movable} onMove={onMove} onMoveEnd={onMoveEnd} onDragEnd={onDragEnd}
      bare={bare} hideControls={noData}
      view={mode === 'table' ? 'table' : 'chart'} onViewChange={table ? setV : undefined}
      legend={legendNode} legendPosition={legend && legend.beside ? 'beside' : 'below'}>
      {mode === 'loading' ? (skel ? <ChartSkeleton kind={skeleton} height={height} title={title} /> : <div className="ifs-chart__wait" aria-busy="true" style={height ? { height } : undefined} />)
        : copy ? <div className="ifs-chart__state" style={height ? { minHeight: height } : undefined}>
            <IFS.RegionState size="section" cause={copy.cause} icon={copy.icon} heading={heading || copy.heading} body={body || copy.body} primaryAction={action} />
          </div>
        : mode === 'table' ? <div className="ifs-chart__table" style={height ? { height } : undefined}>{description && <p className="ifs-sr-only">{description}</p>}<IFS.Table columns={table.columns.map((c, i) => ({ ...c, align: i ? 'right' : undefined }))} rows={table.rows} /></div>
        : <>{children}{tbl}</>}
    </DataVizCard>
  );
}

// Plot: the chart's SVG plus the shared hover engine (D5). pick(x, y) → the index under the pointer (the whole column is the hit area),
// tracked over the whole plot including the tooltip, so moving sideways goes straight to the next mark and the tooltip never vanishes under
// the pointer; 100 ms grace on leave. Keyboard: the plot is one tab stop; arrow keys move between marks (2D for a heatmap), Home / End,
// Esc closes; the active mark is announced.
// scroll = { start, width, reveal(i) → [x0, x1] } (item 7, Nov 25): the content is wider than the plot, so it scrolls sideways under a fixed
// value axis (`fixed`, drawn in the first `start` px); an edge fade shows there is more; keyboard focus scrolls the active mark into view.
function Plot({ p, label, tip, n, pick, describe, scroll, fixed, children }) {
  const [focused, setFocused] = React.useState(false);
  const grid = Array.isArray(n);
  const sc = scroll || null;
  React.useEffect(() => { if (!sc && p.sl) p.setSl(0); }, [!!sc]);
  React.useEffect(() => {
    const el = p.scRef.current;
    if (!sc || !el || p.active == null || !focused) return;
    const [a, b] = sc.reveal(p.active), lo = el.scrollLeft + sc.start, hi = el.scrollLeft + p.W;
    if (a < lo) el.scrollLeft = Math.max(0, a - sc.start - TIP_GAP); else if (b > hi) el.scrollLeft = b - p.W + TIP_GAP;
  }, [p.active, focused, !!sc]);
  const maxSl = sc ? Math.max(0, sc.width - p.W) : 0;
  const move = e => {
    if (!pick || !p.ref.current) return;
    const r = p.ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const i = pick(sc && x >= sc.start ? x + p.sl : x, e.clientY - r.top);
    if (i == null) p.leave(); else p.show(i);
  };
  const count = grid ? n[0] * n[1] : n;
  const onKeyDown = e => {
    if (e.key === 'Escape') { if (p.active != null) e.stopPropagation(); p.clear(); return; }
    if (!count) return;
    let next = null;
    if (grid) {
      const [r, c] = p.active || [0, 0];
      const d = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[e.key];
      if (d) next = p.active ? [Math.max(0, Math.min(n[0] - 1, r + d[0])), Math.max(0, Math.min(n[1] - 1, c + d[1]))] : [0, 0];
      if (e.key === 'Home') next = [r, 0];
      if (e.key === 'End') next = [r, n[1] - 1];
    } else {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (d) next = p.active == null ? 0 : Math.max(0, Math.min(n - 1, p.active + d));
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = n - 1;
    }
    if (next != null) { e.preventDefault(); p.show(next); }
  };
  return (
    <div ref={p.ref} className={IFS.cx('ifs-chart__plot', p.active != null && 'ifs-chart__plot--active')} style={p.fixed ? { height: p.H } : undefined}
      tabIndex={count ? 0 : undefined} role="group" aria-label={label ? `${label}. Use the arrow keys to read each value.` : 'Use the arrow keys to read each value.' /* rule 9.23: never "Chart" */}
      onMouseMove={move} onMouseLeave={p.leave} onKeyDown={onKeyDown}
      onFocus={e => { if (e.target !== e.currentTarget) return; setFocused(true); if (p.active == null && count && e.target.matches(':focus-visible')) p.show(grid ? [0, 0] : 0); }}
      onBlur={e => { if (e.target !== e.currentTarget) return; setFocused(false); p.clear(); }}>
      <span className="ifs-chart__probe" aria-hidden="true">0</span>
      {sc ? <>
        <svg className="ifs-chart__svg" width={sc.start} height={p.H} aria-hidden="true">{fixed}</svg>
        <div ref={p.scRef} tabIndex={-1} /* not a tab stop: the plot itself takes focus and arrows (audit run 2 H4) */ className={IFS.cx('ifs-chart__scroll', p.sl > 1 && 'ifs-chart__scroll--more-start', p.sl < maxSl - 1 && 'ifs-chart__scroll--more-end')}
          style={{ /* ltr: chart geometry */ left: sc.start, width: p.W - sc.start, height: p.H }} onScroll={e => p.setSl(e.currentTarget.scrollLeft)}>
          <svg width={sc.width - sc.start} height={p.H} aria-hidden="true" className="ifs-chart__scroll-svg"><g transform={`translate(${-sc.start},0)`}>{children}</g></svg>
        </div>
      </> : <svg className="ifs-chart__svg" width={p.W} height={p.H} aria-hidden="true">{children}</svg>}
      {tip && <ChartTip anchor={tip.anchor} box={{ w: p.W, h: p.H }} tip={tip.content} plotRef={p.ref} />}
      <span className="ifs-sr-only" aria-live="polite">{focused && p.active != null && describe ? describe(p.active) : ''}</span>
    </div>
  );
}

// Hook shared by every chart: plot size, axis font, active mark (hover / focus), hovered legend series.
function usePlot(props) {
  const fixed = props.height || null;
  const [ref, box] = useBox(fixed);
  const [active, setActive] = React.useState(props.defaultActive ?? null);
  const [series, setSeries] = React.useState(null);
  const t = React.useRef(null);
  const show = i => { clearTimeout(t.current); setActive(prev => (sameIdx(prev, i) ? prev : i)); };
  const leave = () => { clearTimeout(t.current); t.current = setTimeout(() => setActive(null), IFS.motionMs('--motion-duration-100', 100)); };
  const clear = () => { clearTimeout(t.current); setActive(null); };
  const on = active != null;
  React.useEffect(() => {
    if (!on) return undefined;
    const k = e => { if (e.key === 'Escape') { e.stopPropagation(); clear(); } }; // capture: closes the chart tooltip before a dialog's Esc
    document.addEventListener('keydown', k, true);
    return () => document.removeEventListener('keydown', k, true);
  }, [on]);
  React.useEffect(() => () => clearTimeout(t.current), []);
  const measure = React.useMemo(() => measurer(box.font), [box.font]);
  const [sl, setSl] = React.useState(0);
  const scRef = React.useRef(null);
  return { ref, W: box.w, H: box.h, px: box.px, barMin: box.barMin, groupGap: box.groupGap, fixed, active, setActive, show, leave, clear, series, setSeries, measure, sl, setSl, scRef };
}
// Hovered mark full colour, the others dimmed (Dark darkens, Light mixes 55% with the card; never transparent, D5); a hovered legend entry dims the other series the same way.
const markCls = (p, on, seriesKey) => IFS.cx('ifs-chart__mark',
  ((p.active != null && !on) || (p.series != null && seriesKey !== undefined && p.series !== seriesKey)) && 'ifs-chart__mark--dim');

// D3: value-axis gridlines solid 1 px --color-border, the zero line --color-border-strong; labels closer than 24 px thin out
// (every other one), gridlines stay.
function YAxis({ L, ticks, format, part = 'all' }) {
  const base = ticks[0] <= 0 && ticks[ticks.length - 1] >= 0 ? 0 : ticks[0];
  const gap = ticks.length > 1 ? Math.abs(L.y(ticks[0]) - L.y(ticks[1])) : LABEL_MIN;
  const every = gap < LABEL_MIN ? Math.ceil(LABEL_MIN / Math.max(1, gap)) : 1;
  const bi = Math.max(0, ticks.indexOf(base));
  return (
    <g aria-hidden="true">
      {ticks.map((t, i) => <g key={t}>
        {part !== 'labels' && t !== base && <line x1={L.x0} x2={L.x1} y1={L.y(t)} y2={L.y(t)} className="ifs-chart__grid" />}
        {part !== 'lines' && (i - bi) % every === 0 && <text x={0} y={L.y(t)} dy="0.35em" className="ifs-chart__axis">{format(t)}</text>}
      </g>)}
      {part !== 'labels' && <line x1={L.x0} x2={L.x1} y1={L.y(base)} y2={L.y(base)} className="ifs-chart__baseline" />}
    </g>
  );
}

// Plot geometry for category charts: value gutter from the widest label, room for the category labels below.
function catLayout(p, n, ticks, format, padR = 0, padT = 0) {
  const gutter = Math.max(24, Math.max(...ticks.map(t => p.measure(format(t)))) + 12);
  const x0 = gutter, x1 = p.W - 4 - padR, yT = 8 + padT, yB = p.H - Math.round(p.px * 1.34 + 8);
  const lo = ticks[0], hi = ticks[ticks.length - 1];
  const band = (x1 - x0) / Math.max(1, n);
  return { x0, x1, yT, yB, band, cx: i => x0 + band * (i + 0.5), y: v => yB - ((v - lo) / (hi - lo)) * (yB - yT), labelY: p.H - 4 };
}
// D3: category labels never rotate; drop every 2nd (then 3rd …) until none overlap, keeping the first and the last.
function catShown(labels, pitch, measure) {
  const n = labels.length;
  if (n <= 2) return () => true;
  const need = Math.max(...labels.map(l => measure(l))) + 8;
  const k = Math.max(1, Math.ceil(need / Math.max(1, pitch)));
  if (k === 1) return () => true;
  const set = new Set();
  for (let i = 0; i < n; i += k) set.add(i);
  const last = Math.max(...set);
  if (last !== n - 1) { if ((n - 1 - last) < k) set.delete(last); set.add(n - 1); }
  return i => set.has(i);
}

const shellProps = ({ title, subtitle, description, state, size, legendPosition, view, defaultView, onViewChange, onCooper, onEditWithCooper, actions, menuItems,
  movable, onMove, onMoveEnd, onDragEnd, bare, height,
  emptyTitle, emptyText, noResultsTitle, noResultsText, onClearFilters, errorTitle, errorText, onRetry, className, style }) =>
  ({ title, subtitle, description, state, size, legendPosition, view, defaultView, onViewChange, onCooper, onEditWithCooper, actions, menuItems,
    movable, onMove, onMoveEnd, onDragEnd, bare, height,
    emptyTitle, emptyText, noResultsTitle, noResultsText, onClearFilters, errorTitle, errorText, onRetry, className, style });

// D5 / rule 10.6: the tooltip shows the full value (the axis may be compact). tooltipFormat sets it; without one, a chart on the default
// format shows the full number, and a chart with its own format uses that (pass tooltipFormat, e.g. v => IFS.format.money(v, { compact: false }),
// when the axis format is compact).
const fullFormat = v => IFS.format.number(v);
const tipFormat = (props, format) => props.tooltipFormat || (props.format ? format : fullFormat);
const tipFrom = (d, base, tooltip, i) => (tooltip ? tooltip(d, i) : { ...base, ...(d.delta && { delta: d.delta }), ...(d.details && { items: d.details }) });

// Rule 10.13 (Nov 26; the convention: Carbon, Atlassian). Reference lines (budget cap, target, threshold): `references = [{ value, label }]`,
// a 1 px dashed --color-border-strong line, labelled at its end (Body/S/regular), listed in the legend and as a column of the table view, never a
// data-viz colour. They widen the value axis so the line is always inside the plot.
const REF_INK = 'var(--color-border-strong)';
const refList = r => (Array.isArray(r) ? r : []).filter(x => x && x.value != null && Number.isFinite(Number(x.value)));
const refLegend = refs => refs.map((r, i) => ({ key: `__ref${i}`, label: r.label || 'Reference', color: REF_INK, shape: 'dashed' }));
const refColumns = (refs, format) => refs.map((r, i) => ({ key: `__ref${i}`, label: r.label || 'Reference', value: () => format(r.value) }));
const refRows = (refs, format) => refs.map((r, i) => ({ [`r${i}`]: format(r.value) }));
// Horizontal lines (column, stacked, grouped, line charts): the label sits just above the line at the plot's end.
function RefLines({ refs, L, x0 = L.x0, x1 = L.x1 }) {
  return refs.map((r, i) => <g key={`ref${i}`} aria-hidden="true">
    <line x1={x0} x2={x1} y1={L.y(Number(r.value))} y2={L.y(Number(r.value))} className="ifs-chart__ref" />
    {r.label && <text x={x1} y={L.y(Number(r.value)) - 4} textAnchor="end" className="ifs-chart__ref-label">{r.label}</text>}
  </g>);
}
// Actual, plan and forecast (rule 10.13, decided Nov 27; replaces the Nov 26 hatch / outline / dash). Our software is for planning, so
// forecast is the default and unmarked: bars and lines are always solid in the series colour. Over time, when actuals are shown, a "Today"
// line (1 px solid --color-border-strong, "Today" at its top) splits the chart and a faint zone behind the past periods is labelled "Actual"
// (Body/S, --color-text-soft, at the zone's top start); both only when the chart has past and future periods. Plan = a short line across
// each bar (a bullet-chart target, 3 px, a little wider than the bar) in the strong neutral text colour, never a data-viz colour; on a line
// chart a thin 1 px line in the same neutral. Forced colours: the zone may disappear; the Today line, its label, "Actual" and the plan line
// stay CanvasText (charts.css).
const PLAN_INK = 'var(--color-text)'; // the strong neutral text colour (white in Dark)
const PLAN_W = 3, PLAN_OVER = 4; // px: chart geometry, the plan line's thickness and how far it reaches past each side of the bar
// The plan line carries a 1 px card-colour edge on each side (the chart gap, rule 10.9), so it stays visible over the light slots
// (final check A11Y M3, Nov 30: white on slot 4 alone is 1.31:1)
const PLAN_EDGE = 'var(--color-border-chart-gap)';
function PlanLine({ x1, x2, y, className }) {
  return <>
    <line x1={x1} x2={x2} y1={y} y2={y} stroke={PLAN_EDGE} strokeWidth={PLAN_W + 2} className={IFS.cx(className, 'ifs-chart__plan-edge')} />
    <line x1={x1} x2={x2} y1={y} y2={y} stroke={PLAN_INK} strokeWidth={PLAN_W} className={IFS.cx(className, 'ifs-chart__plan')} />
  </>;
}
// "Today" = the last actual point: forecastFrom (an index or a label); without it, the datum before the first `forecast: true` one (deprecated).
function todayOf(data, forecastFrom) {
  const raw = typeof forecastFrom === 'number' ? forecastFrom : forecastFrom != null ? data.findIndex(d => d.label === forecastFrom) : -1;
  if (raw >= 0 && raw < data.length) return Math.round(raw);
  if (forecastFrom != null) return null;
  const first = data.findIndex(d => d && d.forecast);
  return first > 0 ? first - 1 : null;
}
// The words are props (rule 11.8, whole strings for translation): actualLabel ('Actual'), todayLabel ('Today') and actualSuffix ('(actual)',
// the table and screen-reader mark on past rows) on ColumnChart, LineChart and AreaChart.
// The actual zone and the Today line. x = the Today line's x; top = the top of the label row (the zone reaches up behind "Actual").
// DV-N2 (Nov 30, rule 10.13): when the zone is too narrow for "Actual" beside "Today", the label is dropped (the tooltip and table still
// say Actual); it never drops into the plot.
function ActualZone({ L, x, top, measure, label = 'Actual', todayLabel = 'Today' }) {
  const todayHalf = measure(todayLabel) / 2, fits = measure(label) + 8 <= x - todayHalf - 4 - L.x0;
  return <g aria-hidden="true">
    <rect x={L.x0} y={top} width={Math.max(0, x - L.x0)} height={Math.max(0, L.yB - top)} className="ifs-chart__actual-zone" />
    {fits && <text x={L.x0 + 4} y={L.yT - 6} className="ifs-chart__ref-label">{label}</text>}
  </g>;
}
function TodayLine({ L, x, label = 'Today' }) {
  return <g aria-hidden="true">
    <line x1={x} x2={x} y1={L.yT} y2={L.yB} className="ifs-chart__today" />
    <text x={x} y={L.yT - 6} textAnchor="middle" className="ifs-chart__ref-label">{label}</text>
  </g>;
}
const planOf = d => (d && typeof d.plan === 'number' && Number.isFinite(d.plan) ? d.plan : null); // plan: true (deprecated) = no plan line
// DV-22 (Figma refresh Dec 9; Figma peer-range-atom 15859:22442; rule 10.13): range = { low, high } on a datum of ColumnChart / BarChart
// draws the peer range as a --color-data-viz-band band behind the reference tick; "Peer range" (rangeLabel) in the legend, the tooltip
// ("low – high") and the table (low and high columns). Off unless a datum has one.
const rangeOf = d => (d && d.range && Number.isFinite(+d.range.low) && Number.isFinite(+d.range.high) ? [Math.min(+d.range.low, +d.range.high), Math.max(+d.range.low, +d.range.high)] : null);
const rangeCols = (on, label) => (on ? [{ key: 'rl', title: `${label} low` }, { key: 'rh', title: `${label} high` }] : []);
const rangeRow = (d, format) => { const r = rangeOf(d); return { rl: r ? format(r[0]) : IFS.format.empty(), rh: r ? format(r[1]) : IFS.format.empty() }; };

/* ------------------------------------------------------------------ column / bar family */

// Figma: chart-column (9862:12468) — one measure across few or time-ordered categories; zero-based, one colour (slot 1).
// Props: data = [{ label, value, reference?, plan?, range?: { low, high } (DV-22), delta?, details? }], valueLabel (legend + table), referenceLabel (white peer-median tick), rangeLabel (default "Peer range"),
// references = [{ value, label }] (rule 10.13: budget cap, target, threshold lines), forecastFrom (rule 10.13, as LineChart) = the last
// actual point (a data index or label): a "Today" line after that column and a faint "Actual" zone behind the past columns (only when there
// are columns on both sides); the tooltip says "Actual" and the table marks those rows "(actual)" (actualLabel, todayLabel, actualSuffix rename
// the words, rule 11.8). Bars stay solid in the series colour:
// forecast is the default and unmarked. plan: <number> on a datum = the plan value, a short line across that bar in the strong neutral
// (in the legend, tooltip and table as "Plan"; planLabel renames it; the value axis includes it).
// Deprecated (2.0.8, until 3.0): forecast: true on a datum draws a normal solid bar (without forecastFrom, Today stands before the first
// one); plan: true draws a normal solid bar; forecastLabel is ignored.
// color (categorical slot or data-viz token; default 1), format(v) for values/axis, tooltip(datum, i) → DataVizTooltip props, valueTicks.
// Shell props (every chart): see ChartShell; among them legendPosition below | beside (2.0.7: where the legend sits; unset = the type's default, rule 10.5).
function ColumnChart(props) {
  const { data = [], valueLabel = 'Value', referenceLabel = 'Peer median', planLabel = 'Plan', rangeLabel = 'Peer range', color = 1, format = defaultFormat, tooltip, contiguous, valueTicks, forecastFrom,
    actualLabel = 'Actual', todayLabel = 'Today', actualSuffix = '(actual)' } = props;
  const hasRange = data.some(d => rangeOf(d));
  const refs = refList(props.references);
  const p = usePlot(props);
  const hasRef = data.some(d => d.reference != null);
  const hasPlan = data.some(d => planOf(d) != null);
  const fi = todayOf(data, forecastFrom);
  const split = fi != null && fi < data.length - 1; // the Today line and the zone need past and future columns
  const isAct = i => fi != null && i <= fi;
  const suffix = i => (isAct(i) ? ` ${actualSuffix}` : '');
  const ticks = scaleTicks(Math.min(0, ...finite([...data.flatMap(d => [d.value, planOf(d)]), ...refs.map(r => Number(r.value))])), Math.max(0, ...finite([...data.flatMap(d => [d.value, d.reference, planOf(d), rangeOf(d) && rangeOf(d)[1]]), ...refs.map(r => Number(r.value))])), valueTicks);
  const lineH = p.px * 1.34;
  const padT = split ? Math.round(lineH) : 0; // room for "Today" and "Actual" above the plot
  const L = catLayout(p, data.length, ticks, format, 0, padT);
  const bw = contiguous ? Math.max(1, L.band - GAP_MARK) : Math.max(4, Math.min(L.band * 0.55, 64));
  const fill = dvColor(color, 0);
  const legend = { items: [{ label: valueLabel, color }, hasPlan && { label: planLabel, color: PLAN_INK, shape: 'line' } /* a flat line like the plan mark and its tooltip row */, hasRef && { label: referenceLabel, color: WHITE, shape: 'line' }, hasRange && { label: rangeLabel, color: 'band' }, ...refLegend(refs)] };
  const table = { columns: [{ key: 'label', title: contiguous ? 'Bin' : 'Category' }, { key: 'v', title: valueLabel }, hasPlan && { key: 'pl', title: planLabel }, hasRef && { key: 'r', title: referenceLabel },
    ...rangeCols(hasRange, rangeLabel), ...refs.map((r, i) => ({ key: `r${i}`, title: r.label || 'Reference' }))].filter(Boolean),
    rows: data.map((d, i) => Object.assign({ id: i, label: `${d.label}${suffix(i)}`, v: format(d.value), pl: planOf(d) != null ? format(planOf(d)) : IFS.format.empty(), r: d.reference != null ? format(d.reference) : IFS.format.empty() }, rangeRow(d, format), ...refRows(refs, format))) };
  const shown = catShown(data.map(d => d.label), L.band, p.measure);
  const a = p.active != null ? data[p.active] : null;
  const tf = tipFormat(props, format);
  const tip = a && { anchor: { x0: L.cx(p.active) - bw / 2 - (planOf(a) != null ? PLAN_OVER : 0), x1: L.cx(p.active) + bw / 2 + (planOf(a) != null ? PLAN_OVER : 0), y: L.y(Math.max(a.value, 0, a.reference ?? 0, planOf(a) ?? 0)) },
    content: tipFrom(a, { title: a.label, ...(isAct(p.active) && { value: actualLabel }), items: [{ label: valueLabel, value: tf(a.value), color, shape: 'square' },
      ...(planOf(a) != null ? [{ label: planLabel, value: tf(planOf(a)), color: PLAN_INK, shape: 'line' }] : []),
      ...(a.reference != null ? [{ label: referenceLabel, value: tf(a.reference), color: WHITE, shape: 'line' }] : []),
      ...(rangeOf(a) ? [{ label: rangeLabel, value: `${tf(rangeOf(a)[0])} – ${tf(rangeOf(a)[1])}`, color: 'band', shape: 'square' }] : [])] }, tooltip, p.active) };
  const pick = x => (x < L.x0 || !data.length ? null : Math.max(0, Math.min(data.length - 1, Math.floor((x - L.x0) / L.band))));
  const todayX = split ? L.x0 + L.band * (fi + 1) : null; // between the last actual column and the first future one
  return (
    <ChartShell {...shellProps(props)} legend={legend} table={table} isEmpty={!data.length}>
      <Plot p={p} label={props.title} tip={tip} n={data.length} pick={pick}
        describe={i => `${data[i].label}${suffix(i)}: ${format(data[i].value)}${planOf(data[i]) != null ? `, ${planLabel} ${format(planOf(data[i]))}` : ''}`}>
        {split && <ActualZone L={L} x={todayX} top={L.yT - padT} measure={p.measure} label={actualLabel} todayLabel={todayLabel} />}
        <YAxis L={L} ticks={ticks} format={format} />
        {data.map((d, i) => {
          const y0 = L.y(0), y1 = L.y(d.value), on = p.active === i, pv = planOf(d);
          return (
            <g key={i}>
              <path d={barPath(L.cx(i) - bw / 2, Math.min(y0, y1), bw, Math.abs(y0 - y1), contiguous ? 'none' : d.value >= 0 ? 'top' : 'bottom')} fill={fill} className={markCls(p, on)} />
              {rangeOf(d) && <rect x={L.cx(i) - bw / 2 - 6} y={L.y(rangeOf(d)[1])} width={bw + 12} height={Math.max(1, L.y(rangeOf(d)[0]) - L.y(rangeOf(d)[1]))} fill={DV_SPECIAL.band} className={IFS.cx('ifs-chart__range', markCls(p, on))} />}
              {d.reference != null && <rect x={L.cx(i) - bw / 2 - 6} y={L.y(d.reference) - 1} width={bw + 12} height={2} fill={WHITE} className={markCls(p, on)} />}
              {pv != null && <PlanLine x1={L.cx(i) - bw / 2 - PLAN_OVER} x2={L.cx(i) + bw / 2 + PLAN_OVER} y={L.y(pv)} className={markCls(p, on)} />}
              {shown(i) && <text x={L.cx(i)} y={L.labelY} textAnchor="middle" className="ifs-chart__axis">{d.label}</text>}
            </g>
          );
        })}
        <RefLines refs={refs} L={L} />
        {split && <TodayLine L={L} x={todayX} label={todayLabel} />}
      </Plot>
    </ChartShell>
  );
}

// Figma: chart-histogram (9864:14012) — distribution of one measure across bins (contiguous zero-based columns, 1 px apart).
// Props: values = raw numbers + bins (count, default 10) or binWidth — or data = pre-binned [{ label, value }];
// binFormat(lo, hi) for bin labels, valueLabel (default 'Count'), + ColumnChart props.
function HistogramChart({ values, bins = 10, binWidth, binFormat, data, valueLabel = 'Count', ...props }) {
  const binned = React.useMemo(() => {
    if (data || !values || !values.length) return data || [];
    const v = finite(values), lo = Math.min(...v), hi = Math.max(...v);
    const w = binWidth || niceStep(hi - lo || 1, bins);
    const start = Math.floor(lo / w) * w, n = Math.max(1, Math.ceil((hi - start) / w + 1e-9));
    const out = Array.from({ length: n }, (_, i) => ({ lo: start + i * w, hi: start + (i + 1) * w, value: 0 }));
    v.forEach(x => { out[Math.min(n - 1, Math.floor((x - start) / w))].value += 1; });
    const f = binFormat || ((a, b) => `${defaultFormat(a)}–${defaultFormat(b)}`);
    return out.map(b => ({ label: f(b.lo, b.hi), value: b.value }));
  }, [data, values, bins, binWidth, binFormat]);
  return <ColumnChart {...props} data={binned} valueLabel={valueLabel} contiguous />;
}

// Figma: chart-bar (9862:12961) — horizontal bars for many categories, long labels or rankings (sort biggest → smallest).
// Props: as ColumnChart + sort (true = biggest first), labelWidth (category column, default 96; 'auto' = the widest label). Values are labelled at the bar end.
// color on a datum (a data-viz colour, as `color`) colours that bar only (2.0.8, Q7: the impact-distribution bars keep loss / no change / gain).
// references = [{ value, label }] (rule 10.13): vertical dashed lines, labelled at their top end.
function BarChart(props) {
  const { valueLabel = 'Value', referenceLabel = 'Peer median', rangeLabel = 'Peer range', color = 1, format = defaultFormat, tooltip, sort = false, labelWidth = 96 } = props;
  const refs = refList(props.references);
  const data = sort ? [...(props.data || [])].sort((a, b) => b.value - a.value) : (props.data || []);
  const p = usePlot(props);
  const hasRef = data.some(d => d.reference != null);
  const hasRange = data.some(d => rangeOf(d));
  const max = Math.max(0, ...finite([...data.flatMap(d => [d.value, d.reference, rangeOf(d) && rangeOf(d)[1]]), ...refs.map(r => Number(r.value))]));
  const valW = Math.max(0, ...data.map(d => p.measure(format(d.value)))) + 12;
  const lw = labelWidth === 'auto' ? Math.ceil(Math.max(0, ...data.map(d => p.measure(d.label)))) : labelWidth;
  const x0 = lw + 8, x1 = p.W - valW, yT = refs.some(r => r.label) ? Math.round(p.px * 1.34 + 8) : 4, yB = p.H - 4;
  const row = (yB - yT) / Math.max(1, data.length), bh = Math.max(4, Math.min(26, row * 0.57));
  const X = v => x0 + (max ? (Math.max(0, v) / max) * (x1 - x0) : 0);
  const cy = i => yT + row * (i + 0.5);
  const fill = dvColor(color, 0);
  const legend = { items: [{ label: valueLabel, color }, hasRef && { label: referenceLabel, color: WHITE, shape: 'line' }, hasRange && { label: rangeLabel, color: 'band' }, ...refLegend(refs)] };
  const table = { columns: [{ key: 'label', title: 'Category' }, { key: 'v', title: valueLabel }, hasRef && { key: 'r', title: referenceLabel },
    ...rangeCols(hasRange, rangeLabel), ...refs.map((r, i) => ({ key: `r${i}`, title: r.label || 'Reference' }))].filter(Boolean),
    rows: data.map((d, i) => Object.assign({ id: i, label: d.label, v: format(d.value), r: d.reference != null ? format(d.reference) : IFS.format.empty() }, rangeRow(d, format), ...refRows(refs, format))) };
  const a = p.active != null ? data[p.active] : null;
  const tf = tipFormat(props, format);
  const tip = a && { anchor: { x0, x1: X(Math.max(a.value, a.reference ?? 0)) + valW - 12, y: cy(p.active) - bh / 2 },
    content: tipFrom(a, { title: a.label, items: [{ label: valueLabel, value: tf(a.value), color: a.color != null ? a.color : color, shape: 'square' }, ...(a.reference != null ? [{ label: referenceLabel, value: tf(a.reference), color: WHITE, shape: 'line' }] : []),
      ...(rangeOf(a) ? [{ label: rangeLabel, value: `${tf(rangeOf(a)[0])} – ${tf(rangeOf(a)[1])}`, color: 'band', shape: 'square' }] : [])] }, tooltip, p.active) };
  const pick = (x, y) => (!data.length ? null : Math.max(0, Math.min(data.length - 1, Math.floor((y - yT) / row))));
  const every = row < p.px * 1.3 ? Math.ceil((p.px * 1.3) / Math.max(1, row)) : 1;
  return (
    <ChartShell {...shellProps(props)} legend={legend} table={table} isEmpty={!data.length}>
      <Plot p={p} label={props.title} tip={tip} n={data.length} pick={pick} describe={i => `${data[i].label}: ${format(data[i].value)}`}>
        <line x1={x0} x2={x0} y1={yT} y2={yB} className="ifs-chart__baseline" />
        {data.map((d, i) => {
          const on = p.active === i, show = every === 1 || i % every === 0;
          return (
            <g key={i}>
              {show && <text x={0} y={cy(i)} dy="0.35em" className="ifs-chart__axis">{d.label}</text>}
              <path d={barPath(x0, cy(i) - bh / 2, Math.max(0, X(d.value) - x0), bh, 'right')} fill={d.color != null ? dvColor(d.color, i) : fill} className={markCls(p, on)} />
              {show && <text x={X(d.value) + 8} y={cy(i)} dy="0.35em" className="ifs-chart__value">{format(d.value)}</text>}
              {rangeOf(d) && <rect x={X(rangeOf(d)[0])} y={cy(i) - bh / 2 - 4} width={Math.max(1, X(rangeOf(d)[1]) - X(rangeOf(d)[0]))} height={bh + 8} fill={DV_SPECIAL.band} className={IFS.cx('ifs-chart__range', markCls(p, on))} />}
              {d.reference != null && <rect x={X(d.reference) - 1} y={cy(i) - bh / 2 - 4} width={2} height={bh + 8} fill={WHITE} className={markCls(p, on)} />}
            </g>
          );
        })}
        {refs.map((r, i) => <g key={`ref${i}`} aria-hidden="true">
          <line x1={X(Number(r.value))} x2={X(Number(r.value))} y1={yT} y2={yB} className="ifs-chart__ref" />
          {r.label && <text x={X(Number(r.value))} y={yT - 6} textAnchor="middle" className="ifs-chart__ref-label">{r.label}</text>}
        </g>)}
      </Plot>
    </ChartShell>
  );
}

const seriesTable = (data, series, format, extra = []) => ({
  columns: [{ key: 'label', title: 'Category' }, ...series.map(s => ({ key: `s_${s.key}`, title: s.label })), ...extra.map(e => ({ key: `e_${e.key}`, title: e.label }))],
  rows: data.map((d, i) => {
    const r = { id: i, label: d.label };
    series.forEach(s => { r[`s_${s.key}`] = format(valOf(d, s)); });
    extra.forEach(e => { r[`e_${e.key}`] = e.value ? e.value(d) : format(d[e.key]); });
    return r;
  }),
});
const warnOnce = (k, msg) => { if (!dvWarned.has(k)) { dvWarned.add(k); if (typeof console !== 'undefined') console.warn(msg); } };

// Figma: chart-grouped-column (9862:13445) — series side by side per category; every series is drawn, 4 or fewer read best (rule 10.9); consistent series order + legend.
// Props: data = [{ label, [series.key]: number, reference?, delta?, details? }], series = [{ key, label, color? }] (every series is drawn
// (item 7, Nov 25); 4 or fewer read best: guidance, not a cap; a stacked column or small multiples when there are many), referenceKey (default 'reference') +
// referenceLabel, references = [{ value, label }] (rule 10.13), format, tooltip, valueTicks. + shell props. Bars stay at least 4 px wide with the 1 px card-colour gap (D8).
// DV-N1 (Nov 30, rule 10.13; off unless the screen sets them): forecastFrom = the last actual point (an index or a label), as ColumnChart: a
// "Today" line after that group and a faint "Actual" zone behind the past groups (only with groups on both sides); the tooltip says "Actual"
// and the table marks those rows "(actual)" (actualLabel, todayLabel, actualSuffix). plan: <number> on a datum = the plan, one short line
// across the whole group in the strong neutral (3 px, a little wider than the group; "Plan" in the legend, tooltip and table; planLabel).
function GroupedColumnChart(props) {
  const { data = [], referenceKey = 'reference', referenceLabel = 'Peer median', planLabel = 'Plan', format = defaultFormat, tooltip, valueTicks, forecastFrom,
    actualLabel = 'Actual', todayLabel = 'Today', actualSuffix = '(actual)' } = props;
  const all = props.series || [];
  const series = all; // item 7 (Nov 25): every series and group is drawn; 4 series is guidance, not a cap
  const p = usePlot(props);
  const hasRef = data.some(d => d[referenceKey] != null);
  const hasPlan = data.some(d => planOf(d) != null);
  const refs = refList(props.references);
  const fi = forecastFrom != null ? todayOf(data, forecastFrom) : null;
  const split = fi != null && fi < data.length - 1; // the Today line and the zone need past and future groups
  const isAct = i => fi != null && i <= fi;
  const suffix = i => (isAct(i) ? ` ${actualSuffix}` : '');
  const padT = split ? Math.round(p.px * 1.34) : 0; // room for "Today" and "Actual" above the plot
  const vals = finite([...data.flatMap(d => [...series.map(s => valOf(d, s)), d[referenceKey], planOf(d)]), ...refs.map(r => Number(r.value))]);
  const ticks = scaleTicks(Math.min(0, ...vals), Math.max(0, ...vals), valueTicks);
  const L0 = catLayout(p, data.length, ticks, format, 0, padT);
  const k = Math.max(1, series.length);
  // bars keep --size-data-viz-bar-min and groups --size-data-viz-group-gap-min; when that doesn't fit, the plot scrolls sideways
  const groupMin = k * p.barMin + (k - 1) * GAP_MARK, need = data.length * (groupMin + p.groupGap);
  const scrolls = need > L0.x1 - L0.x0 + 1;
  const L = scrolls ? catLayout({ ...p, W: L0.x0 + need + 4 }, data.length, ticks, format, 0, padT) : L0;
  const gw = Math.max(groupMin, Math.min(L.band * 0.69, k * 56, L.band - p.groupGap));
  const bw = Math.max(p.barMin, (gw - GAP_MARK * (k - 1)) / k);
  const sx = x => x - (scrolls ? p.sl : 0); // content x → plot x
  const legend = { active: p.series, onActive: p.setSeries,
    items: [...series.map((s, i) => ({ key: s.key, label: s.label, color: s.color ?? i + 1 })), hasPlan && { label: planLabel, color: PLAN_INK, shape: 'line' }, hasRef && { label: referenceLabel, color: WHITE, shape: 'line' }, ...refLegend(refs)] };
  const table = seriesTable(data.map((d, i) => (isAct(i) ? { ...d, label: `${d.label}${suffix(i)}` } : d)), all, format, [...(hasPlan ? [{ key: '__plan', label: planLabel, value: d => (planOf(d) != null ? format(planOf(d)) : IFS.format.empty()) }] : []),
    ...(hasRef ? [{ key: referenceKey, label: referenceLabel }] : []), ...refColumns(refs, format)]);
  const shown = catShown(data.map(d => d.label), L.band, p.measure);
  const a = p.active != null ? data[p.active] : null;
  const top = a ? Math.max(0, ...finite([...series.map(s => valOf(a, s)), planOf(a)])) : 0;
  const po = a && planOf(a) != null ? PLAN_OVER : 0;
  const tf = tipFormat(props, format);
  const tip = a && { anchor: { x0: sx(L.cx(p.active) - gw / 2 - po), x1: sx(L.cx(p.active) + gw / 2 + po), y: L.y(top) },
    content: tipFrom(a, { title: a.label, ...(isAct(p.active) && { value: actualLabel }), items: [...series.map((s, i) => ({ label: s.label, value: tf(valOf(a, s)), color: s.color ?? i + 1, shape: 'square' })),
      ...(planOf(a) != null ? [{ label: planLabel, value: tf(planOf(a)), color: PLAN_INK, shape: 'line' }] : []),
      ...(a[referenceKey] != null ? [{ label: referenceLabel, value: tf(a[referenceKey]), color: WHITE, shape: 'line' }] : [])] }, tooltip, p.active) };
  const todayX = split ? L.x0 + L.band * (fi + 1) : null; // between the last actual group and the first future one
  const pick = x => (x < L.x0 || !data.length ? null : Math.max(0, Math.min(data.length - 1, Math.floor((x - L.x0) / L.band))));
  return (
    <ChartShell {...shellProps(props)} legend={legend} table={table} isEmpty={!data.length || !series.length}>
      <Plot p={p} label={props.title} tip={tip} n={data.length} pick={pick}
        scroll={scrolls ? { start: L.x0, width: L.x1 + 4, reveal: i => [L.cx(i) - gw / 2, L.cx(i) + gw / 2] } : null}
        fixed={<YAxis L={L} ticks={ticks} format={format} part="labels" />} describe={i => `${data[i].label}${suffix(i)}: ${series.map(s => `${s.label} ${format(valOf(data[i], s))}`).join(', ')}${planOf(data[i]) != null ? `, ${planLabel} ${format(planOf(data[i]))}` : ''}`}>
        {split && <ActualZone L={L} x={todayX} top={L.yT - padT} measure={p.measure} label={actualLabel} todayLabel={todayLabel} />}
        <YAxis L={L} ticks={ticks} format={format} part={scrolls ? 'lines' : 'all'} />
        {data.map((d, i) => {
          const on = p.active === i, gx = L.cx(i) - gw / 2;
          return (
            <g key={i}>
              {series.map((s, j) => {
                const v = valOf(d, s) ?? 0, y1 = L.y(Math.max(v, 0)), y0 = L.y(Math.min(v, 0));
                return <path key={s.key} d={barPath(gx + j * (bw + GAP_MARK), y1, bw, y0 - y1, v >= 0 ? 'top' : 'bottom')} fill={colorOf(s, j)} className={markCls(p, on, s.key)} />;
              })}
              {d[referenceKey] != null && <rect x={gx - 6} y={L.y(d[referenceKey]) - 1} width={gw + 12} height={2} fill={WHITE} className={markCls(p, on)} />}
              {planOf(d) != null && <PlanLine x1={gx - PLAN_OVER} x2={gx + gw + PLAN_OVER} y={L.y(planOf(d))} className={markCls(p, on)} />}
              {shown(i) && <text x={L.cx(i)} y={L.labelY} textAnchor="middle" className="ifs-chart__axis">{d.label}</text>}
            </g>
          );
        })}
        <RefLines refs={refs} L={L} />
        {split && <TodayLine L={L} x={todayX} label={todayLabel} />}
      </Plot>
    </ChartShell>
  );
}

// Figma: chart-stacked-column (9863:11139) — composition of a total per category; the one stacked-column component (D8).
// Series stack bottom → top in series order (most important first, on the baseline); up to 8 segments, the rest fold into "Other"
// (fewer read better: 5 or fewer recommended). 1 px card-colour gap between segments (--border-width-default, WCAG 1.4.11); only the outer end of the whole column is rounded.
// Props: data = [{ label, [series.key]: number, color?, delta?, details? }], series = [{ key, label, color? }], format, tooltip, valueTicks,
// references = [{ value, label }] (rule 10.13). + shell props.
// DV-N1 (Nov 30, rule 10.13; off unless the screen sets it): forecastFrom = the last actual point (an index or a label), as ColumnChart: a
// "Today" line after that column and a faint "Actual" zone behind the past columns (only with columns on both sides); the tooltip says
// "Actual" and the table marks those rows "(actual)" (actualLabel, todayLabel, actualSuffix).
// levels (2.0.7, rule 10.7 "groups with levels inside"): each column is a group and the series are its levels (baseline first). The group
// takes a dark slot (data[i].color: 1 · 3 · 5 · 7 · 9 · 11 or a family name; default the i-th dark slot) and its levels take that family's
// sequential ramp from step 2 (= the slot) upwards: up to 4 levels every other step (2 · 4 · 6 · 8), 5–8 every step (2 … 9), past 8 the
// rest fold into "Other". Up to 6 groups. The legend names the levels in the ramp of the hovered column (the first column at rest); the
// tooltip and table name each level.
const LEVEL_FAMILIES = DV_FAMILIES; // one family list (T2-17)
const groupFamily = (c, i) => {
  if (typeof c === 'string' && LEVEL_FAMILIES.includes(c)) return c;
  const n = Number(c);
  return Number.isFinite(n) && n >= 1 ? LEVEL_FAMILIES[Math.floor(((n - 1) % SLOTS) / 2)] : LEVEL_FAMILIES[i % LEVEL_FAMILIES.length];
};
function StackedColumnChart(props) {
  const { data = [], format = defaultFormat, tooltip, valueTicks, levels = false, forecastFrom, actualLabel = 'Actual', todayLabel = 'Today', actualSuffix = '(actual)' } = props;
  const all = props.series || [];
  const refs = refList(props.references);
  // up to 8 segments + "Other"; with levels the 9th level and later fold (the ramp has 8 steps from step 2)
  const series = levels && all.length > SERIES_MAX ? [...all.slice(0, SERIES_MAX), { key: '__other', label: 'Other', color: 'other', members: all.slice(SERIES_MAX).map(s => s.key) }]
    : foldSeries(all, SERIES_MAX + 1);
  const p = usePlot(props);
  const named = series.filter(s => !s.members).length;
  const stepOf = j => (named <= 4 ? 2 + 2 * j : 2 + j);
  // the colour of series j in column i: by series (default) or, with levels, the column's family ramp
  const fillOf = (s, j, i) => (s.members ? OTHER : levels ? `var(--color-data-viz-sequential-${groupFamily(data[i] && data[i].color, i)}-${stepOf(j)})` : colorOf(s, j));
  const keyColor = (s, j, i) => (s.members ? 'other' : levels ? fillOf(s, j, i) : s.color ?? j + 1);
  const totals = data.map(d => series.reduce((t, s) => t + Math.max(0, valOf(d, s) || 0), 0));
  const ticks = scaleTicks(0, Math.max(0, ...totals, ...finite(refs.map(r => Number(r.value)))), valueTicks);
  const fi = forecastFrom != null ? todayOf(data, forecastFrom) : null;
  const split = fi != null && fi < data.length - 1; // the Today line and the zone need past and future columns
  const isAct = i => fi != null && i <= fi;
  const suffix = i => (isAct(i) ? ` ${actualSuffix}` : '');
  const padT = split ? Math.round(p.px * 1.34) : 0; // room for "Today" and "Actual" above the plot
  const L = catLayout(p, data.length, ticks, format, 0, padT);
  const bw = Math.max(4, Math.min(L.band * 0.55, 64));
  const todayX = split ? L.x0 + L.band * (fi + 1) : null; // between the last actual column and the first future one
  const legendCol = p.active != null ? p.active : 0;
  const legend = { active: levels ? undefined : p.series, onActive: levels ? undefined : p.setSeries,
    items: [...series.map((s, i) => ({ key: s.key, label: s.label, color: keyColor(s, i, legendCol) })), ...refLegend(refs)] };
  const table = seriesTable(data.map((d, i) => (isAct(i) ? { ...d, label: `${d.label}${suffix(i)}` } : d)), all, format, [{ key: 'total', label: 'Total', value: d => format(all.reduce((t, s) => t + (d[s.key] || 0), 0)) }, ...refColumns(refs, format)]);
  const shown = catShown(data.map(d => d.label), L.band, p.measure);
  const a = p.active != null ? data[p.active] : null;
  const tf = tipFormat(props, format);
  const tip = a && { anchor: { x0: L.cx(p.active) - bw / 2, x1: L.cx(p.active) + bw / 2, y: L.y(totals[p.active]) },
    // named segments top to bottom, then "Other" with its total and each folded series under it (no swatch)
    content: tipFrom(a, { title: a.label, value: isAct(p.active) ? `${actualLabel} · Total ${tf(totals[p.active])}` : `Total ${tf(totals[p.active])}`, items: [
      ...series.map((s, j) => ({ s, j })).filter(({ s }) => !s.members).map(({ s, j }) => ({ label: s.label, value: tf(valOf(a, s)), color: keyColor(s, j, p.active), shape: 'square' })).reverse(),
      ...series.filter(s => s.members).flatMap(s => [{ label: 'Other', value: tf(valOf(a, s)), color: 'other', shape: 'square' },
        ...s.members.map(k => ({ label: (all.find(x => x.key === k) || {}).label, value: tf(a[k]), sub: true }))])] }, tooltip, p.active) };
  const pick = x => (x < L.x0 || !data.length ? null : Math.max(0, Math.min(data.length - 1, Math.floor((x - L.x0) / L.band))));
  return (
    <ChartShell {...shellProps(props)} legend={legend} table={table} isEmpty={!data.length || !series.length}>
      <Plot p={p} label={props.title} tip={tip} n={data.length} pick={pick} describe={i => `${data[i].label}${suffix(i)}: total ${tf(totals[i])}; ${series.map(s => (s.members ? `Other ${tf(valOf(data[i], s))}: ${s.members.map(k => `${(all.find(x => x.key === k) || {}).label} ${tf(data[i][k])}`).join(', ')}` : `${s.label} ${tf(valOf(data[i], s))}`)).join('; ')}`}>
        {split && <ActualZone L={L} x={todayX} top={L.yT - padT} measure={p.measure} label={actualLabel} todayLabel={todayLabel} />}
        <YAxis L={L} ticks={ticks} format={format} />
        {data.map((d, i) => {
          const on = p.active === i;
          const segs = series.map((s, j) => ({ s, j, v: Math.max(0, valOf(d, s) || 0) })).filter(x => x.v > 0);
          let acc = 0;
          return (
            <g key={i}>
              {segs.map(({ s, j, v }, k) => {
                const yb = L.y(acc) - (k ? GAP_MARK / 2 : 0), yt = L.y(acc + v) + (k < segs.length - 1 ? GAP_MARK / 2 : 0);
                acc += v;
                return <path key={s.key} d={barPath(L.cx(i) - bw / 2, yt, bw, Math.max(0, yb - yt), k === segs.length - 1 ? 'top' : 'none')} fill={fillOf(s, j, i)} className={markCls(p, on, levels ? undefined : s.key)} />;
              })}
              {shown(i) && <text x={L.cx(i)} y={L.labelY} textAnchor="middle" className="ifs-chart__axis">{d.label}</text>}
            </g>
          );
        })}
        <RefLines refs={refs} L={L} />
        {split && <TodayLine L={L} x={todayX} label={todayLabel} />}
      </Plot>
    </ChartShell>
  );
}

/* ------------------------------------------------------------------ line / area */

const linePath = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join('');
// DV-U3 (owner Dec 10): curve="smooth" draws monotone cubic interpolation along x (Fritsch–Carlson, the monotone-X curve): the curve passes
// through every point and never overshoots it, so it never shows a peak or dip the data doesn't have. Works in either x direction (the
// band's lower edge runs backwards). Fewer than 3 points stay straight. `lead` = 'L' continues an open path.
const sgn = v => (v > 0 ? 1 : v < 0 ? -1 : 0);
function smoothPath(pts, lead = 'M') {
  const n = pts.length;
  if (n < 3) return pts.map(([x, y], i) => `${i ? 'L' : lead}${x},${y}`).join('');
  const h = [], s = [];
  for (let i = 0; i < n - 1; i++) { h[i] = pts[i + 1][0] - pts[i][0]; s[i] = h[i] ? (pts[i + 1][1] - pts[i][1]) / h[i] : 0; }
  const t = new Array(n);
  for (let i = 1; i < n - 1; i++) { // interior tangent: the weighted mean, limited so the curve stays within its neighbours
    const p = (s[i - 1] * h[i] + s[i] * h[i - 1]) / (h[i - 1] + h[i]);
    t[i] = (sgn(s[i - 1]) + sgn(s[i])) * Math.min(Math.abs(s[i - 1]), Math.abs(s[i]), 0.5 * Math.abs(p)) || 0;
  }
  t[0] = (3 * s[0] - t[1]) / 2; t[n - 1] = (3 * s[n - 2] - t[n - 2]) / 2; // end tangents (one-sided)
  if (sgn(t[0]) !== sgn(s[0])) t[0] = 0; if (sgn(t[n - 1]) !== sgn(s[n - 2])) t[n - 1] = 0;
  let d = `${lead}${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], dx = h[i] / 3;
    d += `C${x0 + dx},${y0 + dx * t[i]} ${x1 - dx},${y1 - dx * t[i + 1]} ${x1},${y1}`;
  }
  return d;
}

// Figma: chart-line (9863:11650) — change over time; every line solid in its series colour, forecast is the default and unmarked
// (rule 10.13, decided Nov 27); optional peer band + dashed median.
// Props: data = [{ label, [series.key]: number, … }], series = [{ key, label, color?, dashed?, points?, plan? }] (A34, Nov 30: no points by
// default; points: true shows a series' points; on hover every line shows its point at the hovered position, where the tooltip reads; a lone
// value still shows as a dot. plan: true = a plan line, thin 1 px in the strong neutral, never a data-viz colour, rule 10.13. dashed = a
// dashed line: the person's choice (charts are customisable), never a meaning the kit assigns; every line is solid by default and the kit
// never dashes a data line itself, A33, rule 10.13), band = { low, high, mid?, label } (the peer range, rule 10.13: keys into data; drawn as a --color-data-viz-band band + a dashed mid line in the peer-median colour), referenceKey/referenceLabel
// (dashed white line), zeroBased (default false — lines need not start at 0), endLabels (default true: each line is named at its end, D4;
// when the names collide or don't fit, a vertical legend sits on the end side of the plot instead; a legendPosition turns them off), format, tooltip, valueTicks. Every
// series up to 12 has its own colour (keep it to 8 where you can: guidance); the 13th and later draw in the "Other" grey with one legend entry. Hover anywhere picks the nearest point; ← → move it with the keyboard.
// Missing data (2.0.7, item 14): a missing value (null / undefined) breaks the line; a value with no neighbours is drawn as a dot so it never
// disappears; the tooltip says "No data" there. connectGaps (default false) joins across the gap with a dotted bridge, so it never reads as data.
// references = [{ value, label }] (rule 10.13: budget cap, target, threshold lines). forecastFrom (rule 10.13) = the last actual point, "today"
// (a data index or label): a "Today" line stands there and a faint "Actual" zone lies behind the past points (only when there are points on
// both sides); every line stays solid; the tooltip says "Actual" and the table marks those rows "(actual)" (actualLabel, todayLabel,
// actualSuffix rename the words, rule 11.8).
// curve (DV-U3, owner Dec 10) 'straight' (default: period data, straight segments never invent values between points) | 'smooth' (monotone
// cubic along x, never overshooting a point: for continuous trends, not period totals). It shapes the lines, the area fill, the peer band and
// the reference line; a dotted connectGaps bridge stays straight. AreaChart takes it too.
// A KPI headline above the chart (Figma draws one, DV-U2) is screen content: the chart's subtitle or a StatCard, not a chart part.
function LineChart(props) {
  const { data = [], band, referenceKey, referenceLabel = 'Peer median', zeroBased = false, format = defaultFormat, tooltip, area = false, valueTicks,
    connectGaps = false, forecastFrom, actualLabel = 'Actual', todayLabel = 'Today', actualSuffix = '(actual)', curve = 'straight' } = props;
  const path = (q, lead) => (curve === 'smooth' ? smoothPath(q, lead) : lead === 'L' ? `L${q.map(v => v.join(',')).join('L')}` : linePath(q));
  const endLabels = props.endLabels !== false && !props.legendPosition;
  const refs = refList(props.references);
  const all = props.series || [];
  const p = usePlot(props);
  const fc = useForcedColors();
  const uid = useUid('ifs-area');
  const fi = todayOf(data, forecastFrom);
  const split = fi != null && fi < data.length - 1; // the Today line and the zone need past and future points
  const isAct = i => fi != null && i <= fi;
  const padT = split ? Math.round(p.px * 1.34) : 0; // room for "Today" and "Actual" above the plot
  const rawKeys = [...all.map(s => s.key), band && band.low, band && band.high, referenceKey].filter(Boolean);
  const range = (ser) => {
    const vals = finite([...data.flatMap(d => [...ser.map(s => valOf(d, s)), ...rawKeys.filter(k => !all.some(s => s.key === k)).map(k => d[k])]), ...refs.map(r => Number(r.value))]);
    const lo = Math.min(...vals), hi = Math.max(...vals);
    return vals.length ? scaleTicks(zeroBased || area ? Math.min(0, lo) : lo - (hi - lo) * 0.1, hi, valueTicks) : [0, 1];
  };
  // Try direct labels with up to 12 series; fall back to the end-side legend (still up to 12 colours) when the end labels collide or take too much room.
  const lineH = p.px * 1.34;
  const tryLabels = ser => {
    if (!endLabels || ser.length < 2 || !data.length) return null;
    const ticks = range(ser);
    const padR = Math.max(...ser.map(s => p.measure(s.label))) + 8 + (fc ? FC_KEY : 0); // forced colours: room for the dash-and-shape key
    if (padR > p.W * 0.35) return null;
    const L = catLayout(p, 1, ticks, format, padR, padT);
    const last = data.length - 1;
    const ys = ser.map(s => { let i = last; while (i > 0 && valOf(data[i], s) == null) i--; const v = valOf(data[i], s); return v == null ? null : L.y(v); });
    const sorted = finite(ys).sort((x, y) => x - y);
    for (let i = 1; i < sorted.length; i++) if (sorted[i] - sorted[i - 1] < lineH) return null;
    return { ticks, padR, ys };
  };
  // every series up to 12 gets its own colour (keeping it to 8 is guidance, rule 10.7); the 13th and later draw grey as "Other"
  const series = greyLines(all, SERIES_MAX_LABELLED);
  const lab = tryLabels(series);
  // the legend lists the lines in the order they END, top to bottom (highest last value first, like the end labels); colours stay with the series
  const lastV = s => { for (let i = data.length - 1; i >= 0; i--) { const v = valOf(data[i], s); if (v != null) return v; } return -Infinity; };
  const legendSeries = series.map((s, i) => ({ ...s, _c: s.color ?? i + 1 })).filter(s => !s.group).sort((x, y) => lastV(y) - lastV(x))
    .concat(series.some(s => s.group) ? [{ key: '__other', label: 'Other', _c: 'other' }] : []);
  // DV-N2 (Nov 30, rule 10.5): the end-side legend moves below when it would leave the plot under half the card (a narrow card, ~240);
  // the list takes at most half the content width, its rows are swatch 16 + gap 8 + the label, and the stack gap sits between
  const cw = useCardWidth(p.ref);
  const besideW = Math.min(cw.content / 2, Math.max(0, ...legendSeries.map(s => p.measure(s.label))) + 24);
  const legendBelow = !lab && !props.legendPosition && cw.outer > 0 && cw.content - besideW - p.px < cw.outer / 2;
  // the tooltip and screen-reader text list the series by value at that x, highest first, so the rows sit in the order of the points
  const byValueAt = d => series.map((s, i) => ({ s, i, v: valOf(d, s) })).sort((x, y) => (y.v ?? -Infinity) - (x.v ?? -Infinity));
  const ticks = lab ? lab.ticks : range(series);
  const L = catLayout(p, 1, ticks, format, lab ? lab.padR : 0, padT);
  const n = data.length, step = n > 1 ? (L.x1 - L.x0) / (n - 1) : 0;
  const X = i => (n > 1 ? L.x0 + step * i : (L.x0 + L.x1) / 2);
  const num = v => v != null && Number.isFinite(Number(v));
  const defined = s => data.map((d, i) => { const v = typeof s === 'string' ? d[s] : valOf(d, s); return num(v) ? { i, x: X(i), y: L.y(v) } : null; }).filter(Boolean);
  const pts = s => defined(s).map(q => [q.x, q.y]);
  // item 14: the line's parts. solid (real neighbours), bridge (across a gap, only with connectGaps);
  // runs = unbroken stretches (for the area fill); dots = values with no neighbours
  const parts = s => {
    const def = defined(s), out = [], runs = [], touched = new Set();
    def.forEach((q, k) => {
      const prev = def[k - 1];
      if (!prev || q.i - prev.i > 1) runs.push([[q.x, q.y]]); else runs[runs.length - 1].push([q.x, q.y]);
      if (!prev) return;
      const kind = q.i - prev.i > 1 ? (connectGaps ? 'bridge' : null) : 'solid';
      if (!kind) return;
      if (kind !== 'bridge') { touched.add(prev.i); touched.add(q.i); }
      const last = out[out.length - 1];
      if (last && last.kind === kind && last.end === prev.i) { last.pts.push([q.x, q.y]); last.end = q.i; } else out.push({ kind, pts: [[prev.x, prev.y], [q.x, q.y]], end: q.i });
    });
    return { lines: out, runs, dots: def.filter(q => !touched.has(q.i)) };
  };
  const shape = s => (s.dashed ? 'dashed' : 'line');
  const ink = (s, k) => (s.plan ? PLAN_INK : colorOf(s, k)); // a plan line is the strong neutral (rule 10.13)
  const keys = refLegend(refs);
  // names at the line ends when they fit; when they collide, a vertical legend on the end side of the plot (like the pie / donut list)
  const legend = lab ? (keys.length ? { items: [], extra: keys.map(k => <LegendSwatch key={k.key} layout="inline" label={k.label} color={k.color} shape={k.shape} />) } : null)
    : { beside: !legendBelow, layout: legendBelow ? 'inline' : 'row', active: p.series, onActive: p.setSeries, items: [
    ...legendSeries.map(s => ({ key: s.key, label: s.label, color: s.plan ? PLAN_INK : s._c, shape: area && !s.plan ? 'square' : shape(s), fc: area || s.key === '__other' ? undefined : series.findIndex(x => x.key === s.key) })),
    band && { label: band.label, color: 'band' },
    referenceKey && { label: referenceLabel, color: WHITE, shape: 'dashed' }, ...keys] };
  const extra = [band && band.mid && { key: band.mid, label: band.label }, referenceKey && { key: referenceKey, label: referenceLabel }, ...refColumns(refs, format)].filter(Boolean);
  const table = seriesTable(data.map((d, i) => (isAct(i) ? { ...d, label: `${d.label} ${actualSuffix}` } : d)), all, format, extra);
  const shown = catShown(data.map(d => d.label), n > 1 ? step : L.x1 - L.x0, p.measure);
  const a = p.active != null ? data[p.active] : null;
  const s0 = series[0];
  const topV = a ? Math.max(...finite(series.map(s => valOf(a, s)))) : 0;
  const tf = tipFormat(props, format);
  const tv = v => (num(v) ? tf(v) : 'No data');
  const tip = a && s0 && { anchor: { x0: X(p.active) - 4, x1: X(p.active) + 4, y: L.y(Number.isFinite(topV) ? topV : ticks[0]) },
    content: tipFrom(a, { title: a.label, ...(isAct(p.active) && { value: actualLabel }), items: [
      ...byValueAt(a).map(({ s, i, v }) => ({ label: s.label, value: tv(v), color: s.plan ? PLAN_INK : s.color ?? i + 1, shape: area && !s.plan ? 'square' : shape(s) })),
      ...(band && band.mid && a[band.mid] != null ? [{ label: band.label, value: `${tf(a[band.mid])} ± ${tf((a[band.high] - a[band.low]) / 2)}`, color: 'band', shape: 'square' }] : []),
      ...(referenceKey && a[referenceKey] != null ? [{ label: referenceLabel, value: tf(a[referenceKey]), color: WHITE, shape: 'dashed' }] : [])] }, tooltip, p.active) };
  const pick = x => (!n ? null : Math.max(0, Math.min(n - 1, step ? Math.round((x - L.x0) / step) : 0)));
  const dimS = k => { const s = series.find(x => x.key === k), g = (s && s.group) || k; return p.series != null && p.series !== g ? 'ifs-chart__mark ifs-chart__mark--dim' : 'ifs-chart__mark'; };
  const base = L.y(Math.max(0, ticks[0]));
  return (
    <ChartShell {...shellProps(props)} legend={legend} table={table} isEmpty={!data.length || !series.length}>
      <Plot p={p} label={props.title} tip={tip} n={n} pick={pick}
        describe={i => `${data[i].label}${isAct(i) ? ` ${actualSuffix}` : ''}: ${byValueAt(data[i]).map(({ s, v }) => `${s.label} ${tv(v)}`).join(', ')}`}>
        {split && <ActualZone L={L} x={X(fi)} top={L.yT - padT} measure={p.measure} label={actualLabel} todayLabel={todayLabel} />}
        <YAxis L={L} ticks={ticks} format={format} />
        {data.map((d, i) => (shown(i) ? <text key={i} x={X(i)} y={L.labelY} textAnchor="middle" className="ifs-chart__axis">{d.label}</text> : null))}
        {split && <TodayLine L={L} x={X(fi)} label={todayLabel} />}
        {band && (() => { const up = pts(band.high), dn = pts(band.low).reverse(); return up.length ? <path d={`${path(up)}${path(dn, 'L')}Z`} fill={DV_SPECIAL.band} /> : null; })()}
        {band && band.mid && <path d={path(pts(band.mid))} fill="none" className="ifs-chart__refline" />}
        {area && series.map((s, k) => !s.plan && (
          <g key={s.key} className={dimS(s.key)}>
            <defs><linearGradient id={`${uid}-${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={colorOf(s, k)} stopOpacity="0.45" /><stop offset="1" stopColor={colorOf(s, k)} stopOpacity="0" /></linearGradient></defs>
            {parts(s).runs.filter(r => r.length > 1).map((r, j) => <path key={j} d={`${path(r)}L${r[r.length - 1][0]},${base}L${r[0][0]},${base}Z`} fill={`url(#${uid}-${k})`} />)}
          </g>
        ))}
        {referenceKey && <path d={path(pts(referenceKey))} fill="none" className="ifs-chart__refline" />}
        <RefLines refs={refs} L={L} />
        {series.map((s, k) => {
          const pr = parts(s);
          return (
            <g key={s.key} className={dimS(s.key)}>
              {pr.lines.map((ln, j) => <path key={j} d={ln.kind === 'bridge' ? linePath(ln.pts) : path(ln.pts)} fill="none" stroke={ink(s, k)} strokeWidth={s.plan ? 1 : 2} strokeLinejoin="round" strokeLinecap="round" className="ifs-chart__line"
                strokeDasharray={ln.kind === 'bridge' ? (fc ? FC_BRIDGE : '2 4') : fc ? FC_DASH[k % FC_DASH.length] : s.dashed ? '6 4' : undefined} />)}
              {fc ? pts(s).map(([x, y], i) => <FcPoint key={i} kind={FC_SHAPES[k % FC_SHAPES.length]} x={x} y={y} />)
                : <>{s.points && pts(s).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill={ink(s, k)} />)}
                  {pr.dots.map(q => <circle key={`dot${q.i}`} cx={q.x} cy={q.y} r={3} fill={ink(s, k)} />)}</>}
            </g>
          );
        })}
        {lab && series.map((s, k) => lab.ys[k] != null && (
          <g key={s.key} className={dimS(s.key)}>
            {fc && <><line x1={L.x1 + 6} x2={L.x1 + FC_KEY} y1={lab.ys[k]} y2={lab.ys[k]} className="ifs-chart__line" strokeWidth={2} strokeDasharray={FC_DASH[k % FC_DASH.length]} />
              <FcPoint kind={FC_SHAPES[k % FC_SHAPES.length]} x={L.x1 + 6 + (FC_KEY - 6) / 2} y={lab.ys[k]} /></>}
            <text x={L.x1 + 8 + (fc ? FC_KEY : 0)} y={lab.ys[k]} dy="0.35em" className="ifs-chart__end-label">{s.label}</text>
          </g>
        ))}
        {a && <g aria-hidden="true">
          <line x1={X(p.active)} x2={X(p.active)} y1={L.yT} y2={L.yB} className="ifs-chart__guide" />
          {series.map((s, k) => num(valOf(a, s)) && <circle key={s.key} cx={X(p.active)} cy={L.y(valOf(a, s))} r={4} fill={ink(s, k)} className="ifs-chart__point--on" />)}
        </g>}
      </Plot>
    </ChartShell>
  );
}

// Figma: chart-area (9863:12167) — cumulative volume over time; zero-based; series fill fades from 45% to 0 of its colour.
// Props: as LineChart (zeroBased defaults to true; points hidden unless series.points, like every line: A34; curve straight|smooth, DV-U3).
function AreaChart(props) {
  return <LineChart zeroBased {...props} area />;
}

/* ------------------------------------------------------------------ pie / donut */

function RoundChart(props) {
  const { data: raw = [], donut, centerValue, centerLabel, sort = true, valueLabel = 'Value', format = defaultFormat, tooltip, legendValue = 'auto' } = props;
  const indexed = raw.map((d, i) => ({ ...d, _i: i }));
  const ordered = sort ? [...indexed].sort((a, b) => b.value - a.value) : indexed;
  // Up to 7 slices + Other: past 8 the 8th place becomes one "Other" slice (D6, rule 10.7)
  const data = ordered.length > SERIES_MAX
    ? [...ordered.slice(0, SERIES_MAX - 1), { label: 'Other', value: ordered.slice(SERIES_MAX - 1).reduce((t, d) => t + Math.max(0, d.value || 0), 0), color: 'other', _i: -1 }]
    : ordered;
  data.forEach((d, k) => { d._k = k; });
  const p = usePlot(props);
  const total = data.reduce((t, d) => t + Math.max(0, d.value || 0), 0);
  const R = Math.max(8, Math.min(124, p.H / 2 - 4, p.W / 2 - 8)), r0 = donut ? R * 0.66 : 0, cx = p.W / 2, cy = p.H / 2;
  // colours follow the displayed order (slot 1 = the first, largest slice), so the dark / light alternation holds; an explicit d.color wins
  const color = d => d.color ?? (d._k % SLOTS) + 1;
  let acc = 0;
  const arcs = data.map(d => { const a0 = (acc / total) * Math.PI * 2; acc += Math.max(0, d.value || 0); return { d, a0, a1: (acc / total) * Math.PI * 2 }; });
  const pct = v => (total ? Math.round((v / total) * 100) : 0);
  // DV-U4b (owner Dec 10, rule 10.5): the share % sits on the bigger slices, so the legend list shows names only and no value is said twice.
  // A slice too small for its ring label shows its % at the end of its legend row (no value is hover-only). When the value is an amount,
  // not the share (format(value) isn't the share %, e.g. "$48.2M"), the row shows the amount (the slice shows the share).
  // legendValue auto (that rule) | none (names only; small slices still show their %) | value (always the formatted value).
  // A label sits on its slice only when its whole box fits inside the slice (owner Dec 11: it went over the ring edge on thin slices):
  // the box's extent along the radius must stay between the inner and outer edge, and across it within the slice's width there.
  const lr = donut ? (R + r0) / 2 : R * 0.62;
  const onRingFit = a => {
    if (R <= 48) return false;
    const da = a.a1 - a.a0, m = (a.a0 + a.a1) / 2, w = p.measure(`${pct(a.d.value)}%`) + 2, ht = p.px * 1.2;
    const sm = Math.abs(Math.sin(m)), cm = Math.abs(Math.cos(m));
    const rad = (w * sm + ht * cm) / 2, tan = (w * cm + ht * sm) / 2;
    if (lr + rad > R - 2 || lr - rad < r0 + 2) return false;
    return da >= Math.PI || tan <= (lr - rad) * Math.sin(da / 2) - 2;
  };
  // Pie (owner Dec 11): when most slices can't hold their label, none do: every share % goes to the legend rows instead.
  const fitsOnSlice = onRingFit;
  const allInLegend = !donut && arcs.filter(fitsOnSlice).length * 2 < arcs.length;
  const onRing = a => !allInLegend && fitsOnSlice(a);
  const isShare = data.every(d => format(d.value) === `${pct(d.value)}%`);
  const rowValue = (a) => {
    const d = a.d, small = !onRing(a) ? `${pct(d.value)}%` : null;
    if (legendValue === 'value') return format(d.value);
    if (legendValue === 'none' || isShare) return small || undefined;
    return small ? `${format(d.value)} (${small})` : format(d.value);
  };
  // Donut centre (owner Dec 11): the value is the StatCard S size (Heading/H3); when it and its label would touch the ring, one step smaller
  // (Heading/H4). Measured before paint: every corner of the text must sit at least 4 px inside the hole.
  const centerRef = React.useRef(null);
  const [centerSmall, setCenterSmall] = React.useState(false);
  React.useLayoutEffect(() => { setCenterSmall(false); }, [r0, centerValue, centerLabel]);
  React.useLayoutEffect(() => {
    const g = centerRef.current; if (!g || centerSmall || !g.getBBox) return;
    const b = g.getBBox(), lim = r0 - 4;
    const out = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]].some(([x, y]) => Math.hypot(x - cx, y - cy) > lim);
    if (out) setCenterSmall(true);
  });
  const legend = { beside: true, layout: 'row', active: p.series, onActive: p.setSeries,
    items: arcs.map(a => ({ key: a.d.label, label: a.d.label, color: color(a.d), opacity: a.d.opacity, value: rowValue(a) })) };
  const table = { columns: [{ key: 'label', title: 'Category' }, { key: 'v', title: valueLabel }, { key: 'p', title: 'Share' }],
    rows: ordered.map((d, i) => ({ id: i, label: d.label, v: format(d.value), p: `${pct(d.value)}%` })) };
  const act = p.active != null ? arcs[p.active] : null;
  const mid = act && (act.a0 + act.a1) / 2;
  const ax = act && cx + R * Math.sin(mid), ay = act && cy - R * Math.cos(mid);
  const tf = tipFormat(props, format);
  const tip = act && { anchor: { x0: Math.min(ax, cx), x1: Math.max(ax, cx + (mid > Math.PI ? 0 : R * 0.2)), y: Math.min(ay, cy) },
    content: tipFrom(act.d, { title: act.d.label, value: `${tf(act.d.value)} of ${tf(total)} (${pct(act.d.value)}%)` }, tooltip, p.active) };
  const pick = (x, y) => {
    const dx = x - cx, dy = y - cy, rr = Math.hypot(dx, dy);
    if (rr > R + 4 || rr < r0 - 4 || !total) return null;
    let ang = Math.atan2(dx, -dy); if (ang < 0) ang += Math.PI * 2;
    const i = arcs.findIndex(a => ang >= a.a0 && ang < a.a1);
    return i < 0 ? null : i;
  };
  return (
    <ChartShell {...shellProps(props)} skeleton="ring" legend={legend} table={table} isEmpty={!total}>
      <Plot p={p} label={props.title} tip={tip} n={arcs.length} pick={pick} describe={i => `${arcs[i].d.label}: ${format(arcs[i].d.value)}, ${pct(arcs[i].d.value)}%`}>
        {arcs.map(({ d, a0, a1 }, i) => {
          const on = p.active === i, m = (a0 + a1) / 2;
          return (
            <g key={i}>
              <path d={arcPath(cx, cy, r0, R, a0, a1)} fill={dvColor(color(d))} fillOpacity={d.opacity}
                className={IFS.cx('ifs-chart__slice', markCls(p, on, d.label))} />
              {onRing(arcs[i]) && <text x={cx + lr * Math.sin(m)} y={cy - lr * Math.cos(m)} dy="0.35em" textAnchor="middle" className="ifs-chart__slice-label"
                style={{ fill: inkOn(dvColor(color(d)), p.ref.current) }}>{pct(d.value)}%</text>}
            </g>
          );
        })}
        {donut && centerValue != null && <g aria-hidden="true" ref={centerRef}>
          <text x={cx} y={cy - (centerLabel ? p.px * 0.7 : 0)} dy="0.35em" textAnchor="middle" className={IFS.cx('ifs-chart__center', centerSmall && 'ifs-chart__center--s')}>{centerValue}</text>
          {centerLabel && <text x={cx} y={cy + p.px * 1.3} dy="0.35em" textAnchor="middle" className="ifs-chart__axis">{centerLabel}</text>}
        </g>}
      </Plot>
    </ChartShell>
  );
}

// Figma: chart-pie (9866:12309) — parts of one whole with few slices (prefer DonutChart). Slices largest → smallest clockwise from 12;
// up to 7, then "Other"; colours follow the displayed order. The legend is a list beside the chart; share % labels sit on the bigger slices, so the
// list shows names only, plus the % of a slice too small for its label, or the amount when the value is an amount (DV-U4b, owner Dec 10; rule 10.5).
// The tooltip and the table view give every value.
// Props: data = [{ label, value, color?, opacity?, delta?, details? }], sort (default true), valueLabel, format, tooltip,
// legendValue auto (default, the rule above) | none (names only; small slices still show their %) | value (every row shows the formatted value). + shell props.
function PieChart(props) { return <RoundChart {...props} donut={false} />; }

// Figma: chart-donut (9866:12774) — share of a whole; one legend beside it; the hole carries the total.
// One layout for every donut, whatever the slice count: the list beside it, never names and values on the ring (DV-U4, owner Dec 10; rule 10.5).
// Hover: the others dim, the hovered slice stays in place (no pop-out; DV-U5, owner Dec 10; rule 10.6).
// Props: as PieChart + centerValue (big number) + centerLabel (caption under it).
function DonutChart(props) { return <RoundChart {...props} donut />; }

/* ------------------------------------------------------------------ scatter / bubble */

// Figma: chart-scatter (9866:13245) — relationship between two measures; clusters and outliers.
// Props: data = [{ label, x, y, series?, size?, delta?, details? }], series = [{ key, label, color? }] (absent = one series; up to 8,
// then "Other"), xFormat, yFormat (default format), xUnit (suffix on the last x tick, e.g. "days"), xLabel/yLabel (table + tooltip names),
// xReference / yReference (dashed white peer-median lines) + referenceLabel, bubble (size → radius, with a size key in the legend),
// sizeLabel, tooltip, valueTicks. + shell props. Every point has at least a 24 px hit area (G8).
function ScatterChart(props) {
  const { data = [], format = defaultFormat, xFormat = defaultFormat, yFormat = format, xUnit, xLabel = 'X', yLabel = 'Y',
    xReference, yReference, referenceLabel = 'Peer median', bubble = false, sizeLabel = 'Size', tooltip, valueTicks } = props;
  const series = props.series || [];
  const p = usePlot(props);
  const yt = scaleTicks(Math.min(0, ...finite(data.map(d => d.y))), Math.max(0, ...finite([...data.map(d => d.y), yReference])), valueTicks);
  const xt = scaleTicks(Math.min(0, ...finite(data.map(d => d.x))), Math.max(0, ...finite([...data.map(d => d.x), xReference])), 4);
  const L = catLayout(p, 1, yt, yFormat);
  const X = v => L.x0 + 12 + ((v - xt[0]) / (xt[xt.length - 1] - xt[0])) * (L.x1 - L.x0 - 24);
  const smax = Math.max(1, ...finite(data.map(d => d.size)));
  const rad = d => (bubble ? 4 + Math.sqrt(Math.max(0, d.size || 0) / smax) * 18 : 5);
  const sIdx = d => Math.max(0, series.findIndex(s => s.key === d.series));
  const col = d => (series.length ? (sIdx(d) >= SERIES_MAX - 1 && series.length > SERIES_MAX ? 'other' : series[sIdx(d)].color ?? sIdx(d) + 1) : props.color ?? 1);
  const shownSeries = series.length > SERIES_MAX ? [...series.slice(0, SERIES_MAX - 1), { key: '__other', label: 'Other', color: 'other' }] : series;
  const sKey = d => (series.length > SERIES_MAX && sIdx(d) >= SERIES_MAX - 1 ? '__other' : d.series);
  const sizes = finite(data.map(d => d.size));
  const sizeKey = bubble && sizes.length ? (
    <span className="ifs-chart__size-key" key="size">
      <span className="ifs-chart__size-key-name">{sizeLabel}</span>
      {[Math.min(...sizes), Math.max(...sizes)].map((v, i) => { const r = rad({ size: v }); return (
        <span key={i} className="ifs-chart__size-key-item">
          <svg width={r * 2 + 2} height={r * 2 + 2} aria-hidden="true"><circle cx={r + 1} cy={r + 1} r={r} className="ifs-chart__size-key-circle" /></svg>
          {format(v)}
        </span>); })}
    </span>) : null;
  const legend = { active: p.series, onActive: p.setSeries, extra: sizeKey, items: [
    ...(shownSeries.length ? shownSeries.map((s, i) => ({ key: s.key, label: s.label, color: s.color ?? i + 1, shape: 'dot' })) : [{ label: props.valueLabel || 'Items', color: col({}), shape: 'dot' }]),
    (xReference != null || yReference != null) && { label: referenceLabel, color: WHITE, shape: 'dashed' }] };
  const table = { columns: [{ key: 'label', title: 'Item' }, series.length && { key: 's', title: 'Series' }, { key: 'x', title: xLabel }, { key: 'y', title: yLabel }, bubble && { key: 'z', title: sizeLabel }].filter(Boolean),
    rows: data.map((d, i) => ({ id: i, label: d.label, s: series.length ? series[sIdx(d)].label : '', x: xFormat(d.x), y: yFormat(d.y), z: bubble ? format(d.size) : '' })) };
  const a = p.active != null ? data[p.active] : null;
  const tf = tipFormat(props, format);
  const tip = a && { anchor: { x0: X(a.x) - rad(a), x1: X(a.x) + rad(a), y: L.y(a.y) - rad(a) },
    content: tipFrom(a, { title: a.label, items: [{ label: yLabel, value: yFormat(a.y), color: col(a), shape: 'dot' }, { label: xLabel, value: xFormat(a.x) + (xUnit ? ` ${xUnit}` : '') }, ...(bubble ? [{ label: sizeLabel, value: tf(a.size) }] : [])] }, tooltip, p.active) };
  const order = data.map((d, i) => i).sort((i, j) => (bubble ? (data[j].size || 0) - (data[i].size || 0) : 0));
  // G8: the nearest point within its radius or 12 px, whichever is larger (a 24 px hit area for small points)
  const pick = (x, y) => {
    let best = null, bd = Infinity;
    data.forEach((d, i) => { const dist = Math.hypot(X(d.x) - x, L.y(d.y) - y); if (dist <= Math.max(HIT_R, rad(d)) && dist < bd) { bd = dist; best = i; } });
    return best;
  };
  const xShown = catShown(xt.map((t, i) => xFormat(t) + (i === xt.length - 1 && xUnit ? ` ${xUnit}` : '')), xt.length > 1 ? X(xt[1]) - X(xt[0]) : L.x1 - L.x0, p.measure);
  return (
    <ChartShell {...shellProps(props)} legend={legend} table={table} isEmpty={!data.length}>
      <Plot p={p} label={props.title} tip={tip} n={data.length} pick={pick} describe={i => `${data[i].label}: ${xLabel} ${xFormat(data[i].x)}, ${yLabel} ${yFormat(data[i].y)}`}>
        <YAxis L={L} ticks={yt} format={yFormat} />
        {xt.map((t, i) => xShown(i) && <text key={t} x={X(t)} y={L.labelY} textAnchor="middle" className="ifs-chart__axis">{xFormat(t)}{i === xt.length - 1 && xUnit ? ` ${xUnit}` : ''}</text>)}
        {xReference != null && <line x1={X(xReference)} x2={X(xReference)} y1={L.yT} y2={L.yB} className="ifs-chart__refline ifs-chart__refline--thin" />}
        {yReference != null && <line x1={L.x0} x2={L.x1} y1={L.y(yReference)} y2={L.y(yReference)} className="ifs-chart__refline ifs-chart__refline--thin" />}
        {order.map(i => {
          const d = data[i], on = p.active === i;
          return (
            <g key={i} className={markCls(p, on, series.length ? sKey(d) : undefined)}>
              <circle cx={X(d.x)} cy={L.y(d.y)} r={rad(d)} fill={dvColor(col(d))} fillOpacity={bubble ? 0.85 : 1} />
              {on && <circle cx={X(d.x)} cy={L.y(d.y)} r={rad(d) + 4} fill="none" stroke={dvColor(col(d))} strokeWidth={1} />}
            </g>
          );
        })}
      </Plot>
    </ChartShell>
  );
}

// Figma: chart-bubble (9866:13788) — scatter with a third measure as bubble area. Props: as ScatterChart; data items carry `size`.
function BubbleChart(props) { return <ScatterChart {...props} bubble />; }

/* ------------------------------------------------------------------ gauge */

// Figma: chart-gauge (9867:618) — one KPI against one reference value on a 180° arc.
// Props: value, max (default 100), min (0), target (solid white tick reaching outside the arc), reference (dashed white tick across the arc), format (default v → v%),
// label (caption under the number), valueLabel / targetLabel / referenceLabel (legend), color (slot, default 1), delta, details, tooltip. + shell props.
function GaugeChart(props) {
  const { value = 0, min = 0, max = 100, target, reference, format = v => IFS.format.percent(v), label, valueLabel = 'Value', targetLabel = 'Target',
    referenceLabel = 'Peer median', color = 1, tooltip } = props;
  const p = usePlot({ ...props, defaultActive: props.defaultActive ? 0 : null });
  // the arc is as thick as the donut ring in the same box (R × 0.34), with --radius-mark ends (review Nov 25)
  const donutR = Math.max(8, Math.min(124, p.H / 2 - 4, p.W / 2 - 8)), sw = Math.max(8, donutR * 0.34);
  const R = Math.max(16, Math.min(150, p.W / 2 - sw / 2 - 8, p.H - sw / 2 - p.px * 1.34 - 12)), cx = p.W / 2, cy = p.H - p.px * 1.34 - 8;
  const ang = v => Math.PI * Math.max(0, Math.min(1, (v - min) / (max - min || 1))); // 0 = left end, π = right end
  const pt = (v, r) => [cx - r * Math.cos(ang(v)), cy - r * Math.sin(ang(v))];
  // the arc as a filled band with --radius-mark corners (2 px, like the bars): inset by the radius, then a 2 × radius round-joined stroke
  const band = (v0, v1, gapStart = 0) => {
    const ro = R + sw / 2 - R_MARK, ri = R - sw / 2 + R_MARK;
    const a0 = ang(v0) + gapStart / R, a1 = ang(v1);
    if (a1 - a0 < (2 * R_MARK) / ri) return '';
    const P = (r, a) => `${cx - r * Math.cos(a)},${cy - r * Math.sin(a)}`;
    return `M${P(ro, a0 + R_MARK / ro)}A${ro},${ro} 0 0 1 ${P(ro, a1 - R_MARK / ro)}L${P(ri, a1 - R_MARK / ri)}A${ri},${ri} 0 0 0 ${P(ri, a0 + R_MARK / ri)}Z`;
  };
  const tick = (v, r0, r1) => { const [x0, y0] = pt(v, r0), [x1, y1] = pt(v, r1); return { x1: x0, y1: y0, x2: x1, y2: y1 }; };
  const legend = { items: [{ label: valueLabel, color }, target != null && { label: targetLabel, target: true }, reference != null && { label: referenceLabel, color: WHITE, shape: 'dashed' }] };
  const table = { columns: [{ key: 'label', title: 'Measure' }, { key: 'v', title: 'Value' }],
    rows: [{ id: 0, label: valueLabel, v: format(value) }, target != null && { id: 1, label: targetLabel, v: format(target) }, reference != null && { id: 2, label: referenceLabel, v: format(reference) }].filter(Boolean) };
  const [ex, ey] = pt(value, R);
  const on = p.active != null;
  const tf = props.tooltipFormat || format; // the gauge's default format is already full (a percent)
  const tip = on && { anchor: { x0: ex - sw / 2, x1: ex + sw / 2, y: ey - sw / 2 },
    content: tooltip ? tooltip(props) : { title: props.title || valueLabel, value: tf(value), delta: props.delta,
      items: props.details || [target != null && { label: targetLabel, value: tf(target) }, target != null && { label: 'Gap', value: tf(Math.abs(target - value)) }, reference != null && { label: referenceLabel, value: tf(reference) }].filter(Boolean) } };
  const pick = (x, y) => (Math.hypot(x - cx, y - cy) <= R + sw && y <= cy + sw ? 0 : null);
  return (
    <ChartShell {...shellProps(props)} skeleton="ring" legend={legend} table={table}>
      <Plot p={p} label={props.title} tip={tip} n={1} pick={pick} describe={() => `${valueLabel}: ${format(value)}${target != null ? `, ${targetLabel} ${format(target)}` : ''}`}>
        {/* the gauge track stays --color-border-soft: the progress bar and ring moved to --color-border (6-R1 E, Dec 10); the gauge may follow later (8-G1, group 8) */}
        <path d={value > min ? band(value, max, GAP_MARK) : band(min, max)} fill="var(--color-border-soft)" stroke="var(--color-border-soft)" strokeWidth={2 * R_MARK} strokeLinejoin="round" className="ifs-chart__gauge-track" />
        {value > min && <path d={band(min, value)} fill={dvColor(color)} stroke={dvColor(color)} strokeWidth={2 * R_MARK} strokeLinejoin="round" className="ifs-chart__gauge-arc" />}
        {reference != null && <line {...tick(reference, R - sw * 0.6, R + sw * 0.6)} stroke={WHITE} strokeWidth={3} strokeDasharray="4 3" />}
        {target != null && <line {...tick(target, R - sw / 2, R + sw)} stroke="var(--color-border-on-solid)" strokeWidth={2} strokeLinecap="round" opacity={0.9} />}
        {/* the number at the optical centre of the arc (the centroid of the inner half-disc, 4r / 3π), its label under it */}
        <text x={cx} y={cy - ((R - sw / 2) * 4) / (3 * Math.PI) - (label ? p.px * 0.8 : 0)} dy="0.35em" textAnchor="middle" className="ifs-chart__gauge-value">{format(value)}</text>
        {label && <text x={cx} y={cy - ((R - sw / 2) * 4) / (3 * Math.PI) + p.px * 1.2} dy="0.35em" textAnchor="middle" className="ifs-chart__axis">{label}</text>}
        <text x={cx - R} y={cy + p.px * 1.34 + 4} textAnchor="middle" className="ifs-chart__axis">{format(min)}</text>
        <text x={cx + R} y={cy + p.px * 1.34 + 4} textAnchor="middle" className="ifs-chart__axis">{format(max)}</text>
      </Plot>
    </ChartShell>
  );
}

/* ------------------------------------------------------------------ waterfall */

// Figma: chart-waterfall (9866:16075) — bridge from a start value to an end value through increments.
// Props: data = [{ label, value, total? }]: total:true bars stand on 0 (value given = reset the running total; omitted = show it),
// other bars float as +/- steps. better = 'increase' (default: a value bridge, so increases are better) | 'decrease' (a cost or risk bridge)
// | 'none' (no good or bad): the better side takes azure (diverging negative), the worse side rose (diverging positive); with 'none' increases
// are rose and decreases azure (rule 10.8, decided Nov 26). colors = { total, increase, decrease } overrides (total default neutral); never
// colour alone — every step is signed + / −. labels = { total, increase, decrease } (legend), format, tooltip, valueTicks. + shell props.
function WaterfallChart(props) {
  const { data = [], format = defaultFormat, tooltip, valueTicks, better = 'increase' } = props;
  const BETTER = 'var(--color-data-viz-diverging-negative-2)', WORSE = 'var(--color-data-viz-diverging-positive-2)';
  const up = better === 'increase';
  const colors = { total: 'neutral', increase: up ? BETTER : WORSE, decrease: up ? WORSE : BETTER, ...props.colors };
  const names = { total: 'Total', increase: 'Increase (+)', decrease: 'Decrease (−)', ...props.labels };
  const p = usePlot(props);
  let run = 0;
  const bars = data.map(d => {
    if (d.total) { if (d.value != null) run = d.value; return { d, kind: 'total', lo: Math.min(0, run), hi: Math.max(0, run), end: run, shown: run }; }
    const start = run; run += d.value || 0;
    return { d, kind: d.value >= 0 ? 'increase' : 'decrease', lo: Math.min(start, run), hi: Math.max(start, run), end: run, shown: d.value };
  });
  const ticks = scaleTicks(Math.min(0, ...bars.map(b => b.lo)), Math.max(0, ...bars.map(b => b.hi)), valueTicks);
  const L = catLayout(p, data.length, ticks, format);
  const bw = Math.max(4, Math.min(48, L.band * 0.6));
  const legend = { items: ['total', 'increase', 'decrease'].map(k => ({ label: names[k], color: colors[k] })) };
  const table = { columns: [{ key: 'label', title: 'Step' }, { key: 'v', title: 'Change' }, { key: 'r', title: 'Running total' }],
    rows: bars.map((b, i) => ({ id: i, label: b.d.label, v: b.kind === 'total' ? format(b.shown) : signed(b.shown, format), r: format(b.end) })) };
  const shown = catShown(data.map(d => d.label), L.band, p.measure);
  const act = p.active != null ? bars[p.active] : null;
  const tf = tipFormat(props, format);
  const tip = act && { anchor: { x0: L.cx(p.active) - bw / 2, x1: L.cx(p.active) + bw / 2, y: L.y(act.hi) },
    content: tipFrom(act.d, { title: act.d.label, value: act.kind === 'total' ? tf(act.shown) : signed(act.shown, format), items: [{ label: 'Running total', value: tf(act.end) }] }, tooltip, p.active) };
  const pick = x => (x < L.x0 || !data.length ? null : Math.max(0, Math.min(data.length - 1, Math.floor((x - L.x0) / L.band))));
  const valShown = L.band >= Math.max(0, ...bars.map(b => p.measure(b.kind === 'total' ? format(b.shown) : signed(b.shown, format)))) + 4;
  return (
    <ChartShell {...shellProps(props)} legend={legend} table={table} isEmpty={!data.length}>
      <Plot p={p} label={props.title} tip={tip} n={data.length} pick={pick} describe={i => `${bars[i].d.label}: ${bars[i].kind === 'total' ? format(bars[i].shown) : signed(bars[i].shown, format)}`}>
        <YAxis L={L} ticks={ticks} format={format} />
        {bars.map((b, i) => i < bars.length - 1 && (
          <line key={`c${i}`} x1={L.cx(i) + bw / 2} x2={L.cx(i + 1) - bw / 2} y1={L.y(b.end)} y2={L.y(b.end)} className="ifs-chart__connector" />
        ))}
        {bars.map((b, i) => {
          const on = p.active === i, c = colors[b.kind];
          const up = b.kind !== 'decrease';
          return (
            <g key={i}>
              <path d={barPath(L.cx(i) - bw / 2, L.y(b.hi), bw, Math.max(1, L.y(b.lo) - L.y(b.hi)), b.kind === 'total' ? (b.end >= 0 ? 'top' : 'bottom') : up ? 'top' : 'bottom')} fill={dvColor(c)} className={markCls(p, on)} />
              {valShown && <text x={L.cx(i)} y={L.y(b.hi) - 6} textAnchor="middle" className="ifs-chart__value">{b.kind === 'total' ? format(b.shown) : signed(b.shown, format)}</text>}
              {shown(i) && <text x={L.cx(i)} y={L.labelY} textAnchor="middle" className="ifs-chart__axis">{b.d.label}</text>}
            </g>
          );
        })}
      </Plot>
    </ChartShell>
  );
}

/* ------------------------------------------------------------------ funnel */

// Figma: chart-funnel (9867:1065) — drop-off across ordered stages.
// Props: data = [{ label, value, reference? (peer value for that stage → white ticks), delta?, details? }], color (stages; categorical slot,
// default 1, fading per stage), outcomeColor (last stage; default slot 3 — set null to keep one colour), stageLabel/outcomeLabel/
// referenceLabel (legend), format (default full number), tooltip. + shell props.
function FunnelChart(props) {
  const { data = [], color = 1, outcomeColor = 3, stageLabel = 'In pipeline', outcomeLabel = 'Completed', referenceLabel = 'Peer median',
    format = v => IFS.format.number(v), tooltip } = props;
  const p = usePlot(props);
  const n = data.length, v0 = Math.max(1, ...finite(data.map(d => d.value)));
  const maxW = Math.min(480, p.W - 110), cx = Math.min(p.W / 2, (p.W - 40) / 2 + 10);
  const gap = GAP_MARK, h = Math.max(8, Math.min(52, (p.H - 8) / Math.max(1, n) - gap));
  const wOf = v => maxW * (0.25 + 0.75 * Math.max(0, v) / v0);
  const hasRef = data.some(d => d.reference != null);
  const last = outcomeColor != null && n > 1;
  const legend = { items: [{ label: stageLabel, color }, last && { label: outcomeLabel, color: outcomeColor }, hasRef && { label: referenceLabel, color: WHITE, shape: 'line' }] };
  const drop = i => (i && data[i - 1].value ? Math.round(((data[i].value - data[i - 1].value) / data[i - 1].value) * 100) : null);
  const table = { columns: [{ key: 'label', title: 'Stage' }, { key: 'v', title: 'Count' }, { key: 'd', title: 'Change' }, hasRef && { key: 'r', title: referenceLabel }].filter(Boolean),
    rows: data.map((d, i) => ({ id: i, label: d.label, v: format(d.value), d: drop(i) == null ? IFS.format.empty() : `${drop(i) > 0 ? '+' : '−'}${Math.abs(drop(i))}%`, r: d.reference != null ? format(d.reference) : IFS.format.empty() })) };
  const a = p.active != null ? data[p.active] : null;
  const y = i => 4 + i * (h + gap);
  const tf = tipFormat(props, format);
  const tip = a && { anchor: { x0: cx - wOf(a.value) / 2, x1: cx + wOf(a.value) / 2, y: y(p.active) },
    content: tipFrom(a, { title: a.label, value: tf(a.value), items: [p.active > 0 && { label: 'Entered stage', value: tf(data[p.active - 1].value) }, p.active > 0 && { label: 'Dropped', value: tf(data[p.active - 1].value - a.value) }, a.reference != null && { label: referenceLabel, value: tf(a.reference) }].filter(Boolean) }, tooltip, p.active) };
  const pick = (x, yy) => (!n ? null : Math.max(0, Math.min(n - 1, Math.floor((yy - 4) / (h + gap)))));
  return (
    <ChartShell {...shellProps(props)} legend={legend} table={table} isEmpty={!n}>
      <Plot p={p} label={props.title} tip={tip} n={n} pick={pick} describe={i => `${data[i].label}: ${format(data[i].value)}`}>
        {data.map((d, i) => {
          const wt = wOf(d.value), wb = i < n - 1 ? wOf(data[i + 1].value) : wt * 0.75, on = p.active === i, isLast = last && i === n - 1;
          const op = isLast ? 0.7 : Math.max(0.3, 0.85 - i * 0.17);
          const dp = drop(i);
          return (
            <g key={i} className={markCls(p, on)}>
              <path d={`M${cx - wt / 2},${y(i)}H${cx + wt / 2}L${cx + wb / 2},${y(i) + h}H${cx - wb / 2}Z`} fill={dvColor(isLast ? outcomeColor : color)} fillOpacity={op} />
              {h >= p.px * 1.3 && <text x={cx} y={y(i) + h / 2} dy="0.35em" textAnchor="middle" className="ifs-chart__value">{d.label}{' '}{format(d.value)}</text>}
              {d.reference != null && [-1, 1].map(s => <rect key={s} x={cx + s * wOf(d.reference) / 2 - 1} y={y(i) + h / 2 - Math.min(11, h / 2)} width={2} height={Math.min(22, h)} fill={WHITE} />)}
              {dp != null && h >= p.px * 1.3 && <text x={cx + Math.max(wt, d.reference != null ? wOf(d.reference) : 0) / 2 + 20} y={y(i) + h / 2} dy="0.35em" className="ifs-chart__axis">{dp > 0 ? '+' : '−'}{Math.abs(dp)}%</text>}
            </g>
          );
        })}
      </Plot>
    </ChartShell>
  );
}

/* ------------------------------------------------------------------ heatmap */

const RAMPS = [...DV_FAMILIES, 'red', 'green', 'orchid', 'pink', 'yellow', 'cyan']; // the last four: 2.0.6 names, deprecated until 3.0 (aliases of violet, rose, terracotta, azure)
// Figma: chart-heatmap (9866:14280) — ordered magnitude across a matrix, one sequential ramp (D7): more = lighter, 5 classes
// (ladder steps 1 · 3 · 5 · 7 · 9) or 9 when the heatmap is dense. The legend is a scale bar below (D4).
// Props: rows = [labels], columns = [labels], values = [[row][col] numbers], ramp (violet default | indigo | azure | teal | terracotta | rose; pick the ramp of the entity the chart shows, rule 10.8),
// classes 5 | 9, color (legacy: one colour with opacity by value, Figma parity), columnLabelEvery (auto),
// lowLabel / highLabel (scale ends), valueLabel, format, tooltip(cell = { row, column, value, r, c }). + shell props.
function HeatmapChart(props) {
  const { rows = [], columns = [], values = [], ramp = 'violet', classes = 5, color, lowLabel = 'Lower', highLabel = 'Higher', valueLabel = 'Value', format = defaultFormat, tooltip } = props;
  const p = usePlot(props);
  const fc = useForcedColors();
  const flat = finite(values.flat());
  const lo = Math.min(...flat), hi = Math.max(...flat);
  const fam = RAMPS.includes(ramp) ? ramp : 'violet';
  const steps = classes === 9 ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : [1, 3, 5, 7, 9];
  const cls = v => Math.min(steps.length - 1, Math.floor((hi > lo ? (v - lo) / (hi - lo) : 1) * steps.length));
  const rampVar = k => `var(--color-data-viz-sequential-${fam}-${steps[k]})`;
  const op = v => 0.2 + 0.8 * (hi > lo ? (v - lo) / (hi - lo) : 1);
  const labelW = Math.max(24, ...rows.map(r => p.measure(r))) + 8;
  // cells fill the plot (rectangles), with the 1 px card-colour gap between them
  const pitch = Math.max(6, (p.W - labelW) / Math.max(1, columns.length)), rowPitch = Math.max(6, (p.H - p.px * 1.34 - 8) / Math.max(1, rows.length));
  const cell = pitch - GAP_MARK, cellH = rowPitch - GAP_MARK;
  const every = props.columnLabelEvery;
  const colShown = every ? (j => j % every === 0) : catShown(columns, pitch, p.measure);
  const rowEvery = rowPitch < p.px * 1.3 ? Math.ceil((p.px * 1.3) / rowPitch) : 1;
  const x = c => labelW + c * pitch, y = r => r * rowPitch;
  const scale = (
    <span className="ifs-chart__scale" key="scale">
      <span className="ifs-chart__scale-end">{lowLabel}</span>
      <span className="ifs-chart__scale-bar" aria-hidden="true">
        {color ? [0.2, 0.4, 0.6, 0.8, 1].map(o => <span key={o} style={{ background: dvColor(color), opacity: o }} />)
          : steps.map((s, k) => <span key={s} style={{ background: rampVar(k) }} />)}
      </span>
      <span className="ifs-chart__scale-end">{highLabel}</span>
    </span>);
  const legend = { items: [], extra: scale };
  const table = { columns: [{ key: 'label', title: '' }, ...columns.map((c, i) => ({ key: `c${i}`, title: c }))],
    rows: rows.map((r, i) => Object.assign({ id: i, label: r }, ...columns.map((c, j) => ({ [`c${j}`]: format(values[i] && values[i][j]) })))) };
  const [ar, ac] = p.active != null ? p.active : [];
  const cellObj = p.active != null && values[ar] ? { row: rows[ar], column: columns[ac], value: values[ar][ac], r: ar, c: ac } : null;
  const tf = tipFormat(props, format);
  const tip = cellObj && { anchor: { x0: x(ac), x1: x(ac) + cell, y: y(ar) },
    content: tooltip ? tooltip(cellObj) : { title: `${cellObj.row} · ${cellObj.column}`, value: `${tf(cellObj.value)} ${valueLabel}`.trim() } };
  const pick = (px, py) => { const c = Math.floor((px - labelW) / pitch), r = Math.floor(py / rowPitch); return c >= 0 && r >= 0 && c < columns.length && r < rows.length ? [r, c] : null; };
  return (
    <ChartShell {...shellProps(props)} legend={legend} table={table} isEmpty={!flat.length}>
      <Plot p={p} label={props.title} tip={tip} n={[rows.length, columns.length]} pick={pick}
        describe={([r, c]) => `${rows[r]}, ${columns[c]}: ${format(values[r] && values[r][c])}`}>
        {rows.map((r, i) => (i % rowEvery === 0 ? <text key={r} x={0} y={y(i) + cellH / 2} dy="0.35em" className="ifs-chart__axis">{r}</text> : null))}
        {columns.map((c, j) => (colShown(j) ? <text key={c} x={x(j) + cell / 2} y={y(rows.length) + p.px + 4} textAnchor="middle" className="ifs-chart__axis">{c}</text> : null))}
        {rows.map((r, i) => columns.map((c, j) => {
          const v = values[i] && values[i][j], on = ar === i && ac === j;
          const fill = v == null ? 'var(--color-surface-secondary)' : color ? dvColor(color) : rampVar(cls(v));
          return (
            <React.Fragment key={`${i}-${j}`}>
              <rect x={x(j)} y={y(i)} width={cell} height={cellH} rx={R_MARK}
                fill={fill} fillOpacity={color && v != null ? op(v) : undefined}
                className={IFS.cx('ifs-chart__cell', on && 'ifs-chart__cell--on')} />
              {fc && v != null && <text x={x(j) + cell / 2} y={y(i) + cellH / 2} dy="0.35em" textAnchor="middle" className="ifs-chart__cell-value"
                style={{ fill: inkOn(fill, p.ref.current) }}>{format(v)}</text>}
            </React.Fragment>
          );
        }))}
      </Plot>
    </ChartShell>
  );
}

/* ------------------------------------------------------------------ box plot / treemap (BETA) */

// BETA, not reviewed (owner Dec 10, DV-7): may change after the data-viz review.
// Figma: chart-box-plot (9866:14997) — compare distributions side by side: per category a box from Q1 to Q3 with the median line, whiskers
// from min to max (outliers excluded) and outlier dots; an optional peer box beside it (Q1–Q3 + median, the white reference colour, as the
// peer-median tick of ColumnChart). Zero-based value axis like the column family; hover or focus a category: the others dim (rule 10.6)
// and the tooltip gives the median (and delta), Q1 to Q3, the outliers and the peer median.
// Props: data = [{ label, min, q1, median, q3, max, outliers?: number[], peer?: { q1, median, q3 }, delta?, details? }],
// valueLabel (legend + table, default "Value"; the legend reads "{valueLabel} · Q1 to Q3"), peerLabel (default "Peer"; legend
// "{peerLabel} Q1–Q3 · median"), color (categorical slot or data-viz token; default 1), format, tooltip(datum, i), valueTicks. + shell props.
const BOX_PEER_W = 6; // px: chart geometry, the peer box beside the main box
function BoxPlotChart(props) {
  const { data = [], valueLabel = 'Value', peerLabel = 'Peer', color = 1, format = defaultFormat, tooltip, valueTicks } = props;
  const p = usePlot(props);
  const ok = d => d && [d.min, d.q1, d.median, d.q3, d.max].every(v => Number.isFinite(+v));
  const rows = data.filter(ok);
  const outs = d => finite(d.outliers || []);
  const hasPeer = rows.some(d => d.peer && Number.isFinite(+d.peer.median));
  const all = finite(rows.flatMap(d => [d.min, d.max, ...outs(d), ...(d.peer ? [d.peer.q1, d.peer.q3, d.peer.median] : [])].map(Number)));
  const ticks = scaleTicks(Math.min(0, ...all), Math.max(0, ...all), valueTicks);
  const L = catLayout(p, rows.length, ticks, format);
  const bw = Math.max(8, Math.min(L.band * 0.36, 40));
  const off = hasPeer ? (BOX_PEER_W + 4) / 2 : 0; // the main box shifts to the start so box + peer stay centred on the category
  const fill = dvColor(color, 0);
  const legend = { items: [{ label: `${valueLabel} · Q1 to Q3`, color }, hasPeer && { label: `${peerLabel} Q1–Q3 · median`, color: WHITE }] };
  const table = { columns: [{ key: 'label', title: 'Category' }, { key: 'mn', title: 'Min' }, { key: 'q1', title: 'Q1' }, { key: 'md', title: 'Median' }, { key: 'q3', title: 'Q3' },
    { key: 'mx', title: 'Max' }, { key: 'o', title: 'Outliers' }, hasPeer && { key: 'pm', title: `${peerLabel} median` }].filter(Boolean),
    rows: rows.map((d, i) => ({ id: i, label: d.label, mn: format(d.min), q1: format(d.q1), md: format(d.median), q3: format(d.q3), mx: format(d.max),
      o: outs(d).length ? outs(d).map(format).join(', ') : IFS.format.empty(), pm: d.peer ? format(d.peer.median) : IFS.format.empty() })) };
  const shown = catShown(rows.map(d => d.label), L.band, p.measure);
  const a = p.active != null ? rows[p.active] : null;
  const tf = tipFormat(props, format);
  const tip = a && { anchor: { x0: L.cx(p.active) - bw / 2 - off, x1: L.cx(p.active) + bw / 2 + (hasPeer ? BOX_PEER_W + 4 : 0) - off, y: L.y(Math.max(a.max, ...outs(a))) },
    content: tipFrom(a, { title: a.label, value: `${tf(a.median)} median`, items: [
      { label: 'Q1 to Q3', value: `${tf(a.q1)} to ${tf(a.q3)}` },
      { label: 'Outliers', value: String(outs(a).length) },
      ...(a.peer && Number.isFinite(+a.peer.median) ? [{ label: `${peerLabel} median`, value: tf(a.peer.median) }] : [])] }, tooltip, p.active) };
  const pick = x => (x < L.x0 || !rows.length ? null : Math.max(0, Math.min(rows.length - 1, Math.floor((x - L.x0) / L.band))));
  const describe = i => { const d = rows[i]; return `${d.label}: median ${format(d.median)}, Q1 to Q3 ${format(d.q1)} to ${format(d.q3)}, min ${format(d.min)}, max ${format(d.max)}, ${IFS.format.plural(outs(d).length, { one: '# outlier', other: '# outliers' })}${d.peer ? `, ${peerLabel} median ${format(d.peer.median)}` : ''}`; };
  return (
    <ChartShell {...shellProps(props)} skeleton="boxes" legend={legend} table={table} isEmpty={!rows.length}>
      <Plot p={p} label={props.title} tip={tip} n={rows.length} pick={pick} describe={describe}>
        <YAxis L={L} ticks={ticks} format={format} />
        {rows.map((d, i) => {
          const on = p.active === i, cx = L.cx(i) - off, x = cx - bw / 2;
          const yq1 = L.y(d.q1), yq3 = L.y(d.q3), cap = bw * 0.5;
          const pc = cx + bw / 2 + 4 + BOX_PEER_W / 2;
          return (
            <g key={i}>
              <g className={markCls(p, on)}>
              <line x1={cx} x2={cx} y1={L.y(d.max)} y2={yq3} stroke={fill} className="ifs-chart__whisker" />
              <line x1={cx} x2={cx} y1={yq1} y2={L.y(d.min)} stroke={fill} className="ifs-chart__whisker" />
              <line x1={cx - cap / 2} x2={cx + cap / 2} y1={L.y(d.max)} y2={L.y(d.max)} stroke={fill} className="ifs-chart__whisker" />
              <line x1={cx - cap / 2} x2={cx + cap / 2} y1={L.y(d.min)} y2={L.y(d.min)} stroke={fill} className="ifs-chart__whisker" />
              <rect x={x} y={Math.min(yq1, yq3)} width={bw} height={Math.max(1, Math.abs(yq1 - yq3))} rx={R_MARK} fill={fill} />
              <line x1={x} x2={x + bw} y1={L.y(d.median)} y2={L.y(d.median)} stroke={WHITE} className="ifs-chart__median" />
              {outs(d).map((v, k) => <circle key={k} cx={cx} cy={L.y(v)} r={3} stroke={fill} className="ifs-chart__outlier" />)}
              {d.peer && Number.isFinite(+d.peer.median) && <>
                {Number.isFinite(+d.peer.q1) && Number.isFinite(+d.peer.q3) && <rect x={pc - BOX_PEER_W / 2} y={Math.min(L.y(d.peer.q1), L.y(d.peer.q3))} width={BOX_PEER_W}
                  height={Math.max(1, Math.abs(L.y(d.peer.q1) - L.y(d.peer.q3)))} rx={R_MARK} fill={WHITE} />}
                <line x1={pc - BOX_PEER_W / 2 - 2} x2={pc + BOX_PEER_W / 2 + 2} y1={L.y(d.peer.median)} y2={L.y(d.peer.median)} stroke={PLAN_EDGE} className="ifs-chart__median" />
              </>}
              </g>
              {shown(i) && <text x={L.cx(i)} y={L.labelY} textAnchor="middle" className="ifs-chart__axis">{d.label}</text>}
            </g>
          );
        })}
      </Plot>
    </ChartShell>
  );
}

// Squarified treemap layout (Bruls, Huizing, van Wijk 2000): fills rect {x, y, w, h} with one tile per value (sorted largest first),
// keeping each tile as close to square as it can. Returns [{ x, y, w, h, i }] (i = the index in `values`). Chart geometry, LTR.
function squarify(values, rect) {
  const total = values.reduce((t, v) => t + Math.max(0, v), 0);
  const out = [];
  if (!total || rect.w <= 0 || rect.h <= 0) return out;
  const scale = (rect.w * rect.h) / total;
  const items = values.map((v, i) => ({ a: Math.max(0, v) * scale, i })).filter(t => t.a > 0).sort((p, q) => q.a - p.a);
  let r = { ...rect }, row = [];
  const worst = (rw, side) => { const s = rw.reduce((t, x) => t + x.a, 0), mx = Math.max(...rw.map(x => x.a)), mn = Math.min(...rw.map(x => x.a));
    return Math.max((side * side * mx) / (s * s), (s * s) / (side * side * mn)); };
  const place = rw => {
    const s = rw.reduce((t, x) => t + x.a, 0);
    if (r.w >= r.h) { const cw = s / r.h; let y = r.y; rw.forEach(x => { const h = x.a / cw; out.push({ x: r.x, y, w: cw, h, i: x.i }); y += h; }); r = { x: r.x + cw, y: r.y, w: r.w - cw, h: r.h }; }
    else { const rh = s / r.w; let x0 = r.x; rw.forEach(x => { const w = x.a / rh; out.push({ x: x0, y: r.y, w, h: rh, i: x.i }); x0 += w; }); r = { x: r.x, y: r.y + rh, w: r.w, h: r.h - rh }; }
  };
  for (let k = 0; k < items.length;) {
    const side = Math.min(r.w, r.h);
    if (!row.length || worst([...row, items[k]], side) <= worst(row, side)) { row.push(items[k]); k++; }
    else { place(row); row = []; }
  }
  if (row.length) place(row);
  return out;
}

// BETA, not reviewed (owner Dec 10, DV-8): may change after the data-viz review.
// Figma: chart-treemap (9867:132) — hierarchical part-to-whole by area: tiles grouped by `group` (the groups laid out first, then the
// items inside each, both squarified, so a group stays together), 1 px card-colour gap between tiles (rule 10.9). Each group takes a
// family (groups[].color: a family name or a dark slot 1 · 3 · 5 · 7 · 9 · 11, as StackedColumnChart levels; default the i-th family);
// its biggest item takes the family's dark colour (sequential step 2, = the legend swatch) and the next ones step up its ramp (3, 4 …),
// so neighbours in a group stay apart. The legend names the groups (hovering one dims the others). Name + value sit inside a tile when
// they fit (the label in --color-text-on-solid or -on-solid-dark by contrast, rule 10.11), otherwise the tile is unlabelled (tooltip and
// table still give it). Hover or focus a tile: the others dim; the tooltip gives the value (and delta) and the item's breakdown
// (details). Keyboard: the plot is one tab stop, arrows move between tiles in layout order.
// Props: data = [{ label, value, group?, delta?, details?: [{ label, value }] }], groups = [{ key, label, color? }] (no groups = one
// group, no legend), valueLabel (table, default "Value"), format, tooltip(datum, i). + shell props.
const TILE_PAD = 8; // px: the label inset inside a tile (chart geometry)
function TreemapChart(props) {
  const { data = [], groups: groupsIn, valueLabel = 'Value', format = defaultFormat, tooltip } = props;
  const p = usePlot(props);
  const items = data.filter(d => d && Number.isFinite(+d.value) && +d.value > 0);
  const groups = groupsIn && groupsIn.length ? groupsIn : [{ key: '__all', label: valueLabel }];
  const gOf = d => (groupsIn && groupsIn.length ? groups.findIndex(g => g.key === d.group) : 0);
  const total = items.reduce((t, d) => t + +d.value, 0);
  const gTotals = groups.map((g, gi) => items.filter(d => gOf(d) === gi).reduce((t, d) => t + +d.value, 0));
  const fam = gi => groupFamily(groups[gi].color, gi);
  // layout: groups, then the items inside each group's rect; tiles in that order (the keyboard order)
  const tiles = React.useMemo(() => {
    const out = [];
    squarify(gTotals, { x: 0, y: 0, w: p.W, h: p.H }).forEach(gr => {
      const mine = items.map((d, k) => ({ d, k })).filter(x => gOf(x.d) === gr.i).sort((m, n) => n.d.value - m.d.value);
      squarify(mine.map(x => +x.d.value), gr).forEach(t => { const x = mine[t.i]; out.push({ ...t, d: x.d, g: gr.i, rank: t.i }); });
    });
    return out;
  }, [p.W, p.H, data, groupsIn]);
  const fillOf = t => `var(--color-data-viz-sequential-${fam(t.g)}-${Math.min(9, 2 + t.rank)})`;
  const pct = v => (total ? Math.round((v / total) * 100) : 0);
  const legend = groupsIn && groupsIn.length ? { active: p.series, onActive: p.setSeries,
    items: groups.map((g, gi) => ({ key: g.key, label: g.label, color: `var(--color-data-viz-sequential-${fam(gi)}-2)` })) } : undefined;
  const table = { columns: [{ key: 'label', title: 'Item' }, groupsIn && groupsIn.length && { key: 'g', title: 'Group' }, { key: 'v', title: valueLabel }, { key: 'p', title: 'Share' }].filter(Boolean),
    rows: tiles.map((t, i) => ({ id: i, label: t.d.label, g: groups[t.g].label, v: format(t.d.value), p: `${pct(t.d.value)}%` })) };
  const lineH = p.px * 1.34;
  const fits = (t, s) => p.measure(s) + TILE_PAD * 2 <= t.w;
  const a = p.active != null ? tiles[p.active] : null;
  const tf = tipFormat(props, format);
  const tip = a && { anchor: { x0: a.x, x1: a.x + a.w, y: a.y },
    content: tooltip ? tooltip(a.d, p.active) : { title: a.d.label, value: tf(a.d.value), ...(a.d.delta && { delta: a.d.delta }),
      items: (a.d.details || []).map(x => ({ label: x.label, value: typeof x.value === 'number' ? tf(x.value) : x.value })) } };
  const pick = (x, y) => { const i = tiles.findIndex(t => x >= t.x && x < t.x + t.w && y >= t.y && y < t.y + t.h); return i < 0 ? null : i; };
  return (
    <ChartShell {...shellProps(props)} skeleton="tiles" legend={legend} table={table} isEmpty={!total}>
      <Plot p={p} label={props.title} tip={tip} n={tiles.length} pick={pick}
        describe={i => `${tiles[i].d.label}${groupsIn && groupsIn.length ? ` (${groups[tiles[i].g].label})` : ''}: ${format(tiles[i].d.value)}, ${pct(tiles[i].d.value)}%`}>
        {tiles.map((t, i) => {
          const on = p.active === i, f = fillOf(t), ink = inkOn(f, p.ref.current);
          const w = Math.max(0, t.w - GAP_MARK), h = Math.max(0, t.h - GAP_MARK);
          const showLabel = h >= lineH + TILE_PAD && fits(t, t.d.label), showValue = showLabel && h >= lineH * 2 + TILE_PAD * 1.5 && fits(t, format(t.d.value));
          return (
            <g key={`${t.d.label}-${i}`}>
              <rect x={t.x} y={t.y} width={w} height={h} rx={R_MARK} fill={f}
                className={IFS.cx('ifs-chart__cell', markCls(p, on, groupsIn && groupsIn.length ? groups[t.g].key : undefined), on && 'ifs-chart__cell--on')} />
              {showLabel && <text x={t.x + TILE_PAD} y={t.y + TILE_PAD + lineH / 2} dy="0.35em" className={IFS.cx('ifs-chart__tile-label', markCls(p, on, groupsIn && groupsIn.length ? groups[t.g].key : undefined))} style={{ fill: ink }}>{t.d.label}</text>}
              {showValue && <text x={t.x + TILE_PAD} y={t.y + TILE_PAD + lineH * 1.5} dy="0.35em" className={IFS.cx('ifs-chart__tile-value', markCls(p, on, groupsIn && groupsIn.length ? groups[t.g].key : undefined))} style={{ fill: ink }}>{format(t.d.value)}</text>}
            </g>
          );
        })}
      </Plot>
    </ChartShell>
  );
}

/* ------------------------------------------------------------------ small molecules */

// Figma: progress-ring-molecule (4619:18187)
// Props: value 0–100 (Figma % variants 0/10/20/40/50/60/80/100 — any value works), size (default 24), label = accessible name.
// showValue (DV-2, owner Dec 10; optional, off by default): the rounded % beside the ring at the inline end (--space-100 gap, Label/M/medium,
// text soft, tabular), aria-hidden: the ring already has aria-valuenow. announce (DV-1, opt-in): milestones 25/50/75/100 %, as on ProgressBar.
// The track is --color-border, shared with ProgressBar (owner Dec 10, 6-R1 E).
function ProgressRing({ value = 0, size = 24, label = 'Progress', showValue, announce, className, ...rest }) {
  const v = Math.max(0, Math.min(100, Number(value) || 0));
  useProgressAnnounce(announce, v, label);
  const sw = size * 0.15, r = size / 2 - sw / 2, C = 2 * Math.PI * r; // Figma: ellipse arc, inner radius 70%
  if (showValue) return (
    <span className={IFS.cx('ifs-progress-ring-value', className)}>
      <ProgressRing value={v} size={size} label={label} {...rest} />
      <span className="ifs-progress-ring-value__text" aria-hidden="true">{Math.round(v)}%</span>
    </span>
  );
  return (
    <svg role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} width={size} height={size} viewBox={`0 0 ${size} ${size}`}
      className={IFS.cx('ifs-progress-ring', v >= 100 && 'ifs-progress-ring--complete', className)} {...rest}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" className="ifs-progress-ring__track" strokeWidth={sw} />
      {v > 0 && <circle cx={size / 2} cy={size / 2} r={r} fill="none" className="ifs-progress-ring__bar" strokeWidth={sw}
        strokeDasharray={`${(C * v) / 100} ${C}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />}
    </svg>
  );
}

// Figma: evidence-strength-bar-molecule (67:6634)
// Props: value (%), thresholds = [review, approve] (default [70, 90]), min (left end of the Reject band, default 50), title,
// labels = [reject, review, approve] captions. Type (Reject|Review|Approve) follows the value: the active band is drawn solid.
function EvidenceStrength({ value = 0, thresholds = [70, 90], min = 50, title = 'Evidence strength', labels, className, ...rest }) {
  const [t1, t2] = thresholds;
  const type = value < t1 ? 'reject' : value <= t2 ? 'review' : 'approve'; // exactly t2 (90) is still Review
  const caps = labels || [`<${t1}% Reject`, `${t1}–${t2}% Review`, `>${t2}% Approve`];
  const seg = [[min, t1], [t1, t2], [t2, 100]];
  const k = type === 'reject' ? 0 : type === 'review' ? 1 : 2;
  const [a, b] = seg[k];
  const pos = ((k + Math.max(0, Math.min(1, (value - a) / (b - a || 1)))) / 3) * 100;
  return (
    <div role="meter" aria-label={title} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} aria-valuetext={`${value}%, ${caps[k]}`}
      className={IFS.cx('ifs-evidence', `ifs-evidence--${type}`, className)} {...rest}>
      <span className="ifs-evidence__title">{title}</span>
      <div className="ifs-evidence__bar">
        {['reject', 'review', 'approve'].map((s, i) => <span key={s} className={IFS.cx('ifs-evidence__seg', `ifs-evidence__seg--${s}`, i === k && 'ifs-evidence__seg--on')} />)}
        <span className="ifs-evidence__marker" style={{ /* ltr: evidence scale reads left to right */ left: `${pos}%` }}><span className="ifs-evidence__value">{value}%</span><span className="ifs-evidence__pointer" /></span>
      </div>
      <div className="ifs-evidence__caption">{caps.map(c => <span key={c}>{c}</span>)}</div>
    </div>
  );
}


Object.assign(IFS, {
  DataVizBar, DataVizGroupedBar, DataVizLine, DataVizIndicator, ValueLabel, LegendSwatch, Legend, DataVizHeader, DataVizCard, DataVizTooltip,
  ColumnChart, HistogramChart, BarChart, GroupedColumnChart, StackedColumnChart, LineChart, AreaChart, PieChart, DonutChart, ScatterChart, BubbleChart,
  GaugeChart, WaterfallChart, FunnelChart, HeatmapChart, BoxPlotChart, TreemapChart, ProgressRing, EvidenceStrength, useCardMove,
});
export {
  DataVizBar, DataVizGroupedBar, DataVizLine, DataVizIndicator, ValueLabel, LegendSwatch, Legend, DataVizHeader, DataVizCard, DataVizTooltip,
  ColumnChart, HistogramChart, BarChart, GroupedColumnChart, StackedColumnChart, LineChart, AreaChart, PieChart, DonutChart, ScatterChart, BubbleChart,
  GaugeChart, WaterfallChart, FunnelChart, HeatmapChart, BoxPlotChart, TreemapChart, ProgressRing, EvidenceStrength,
};
