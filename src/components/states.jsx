import React from 'react';
import { IFS } from './registry.js';

const { useState, useEffect, useRef } = React;

function useStatesControlled(value, defaultValue, onChange) {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  const v = controlled ? value : inner;
  const set = next => { if (!controlled) setInner(next); onChange && onChange(next); };
  return [v, set];
}

// Media disc used by the region state and the spinner (Figma layer "avatarBase", 40px).
function StateMedia({ icon, tone = 'neutral', className }) {
  return (
    <span aria-hidden="true" className={IFS.cx('ifs-state-media', tone !== 'neutral' && `ifs-state-media--${tone}`, className)}>
      <IFS.Icon name={icon} size={16} />
    </span>
  );
}

// Figma: empty-state-organism (3782:18464); renamed RegionState (G6-4, owner Dec 10: it covers every state a region can be in, not only
// empty). IFS.EmptyState is a deprecated alias until 3.0. Classes keep ifs-empty until the class-prefix sweep.
// Figma has no cause/size variants (one placeholder axis "Size=Frame 2147228119" + six booleans); the canvas notes define
// the causes and two sizes, so they are props here. Each cause sets the defaults Figma draws for it; any part can be overridden.
// Props: cause first-run|empty-container|all-done|error|no-access|no-results-similar|no-results|loading (notes' "When" column),
// size section|full (Section = inside a card/panel, hugs; Full = page/main region, fills and centres),
// heading (required; with cause="loading" it is the loading text, default "Loading…"), body, icon (media icon name; null hides media = show-media-icon), tone neutral|success|warning,
// suggestions (array of labels → chips = show-suggestion-chips), onSuggestion(label),
// primaryAction / secondaryAction = { label, icon, onClick, type } (show-primary-button / show-tertiary-button; secondary is Tertiary).
// cause="loading" (G6-4, Dec 10; was the stacked Spinner, empty-state-spinner-molecule 3782:24081): the disc with the loader ring and
// the text below, no buttons, announced politely; announce={false} drops the live role inside a region that already announces (Skeleton loading).
const REGION_CAUSES = {
  'first-run':          { icon: 'system-plus', tone: 'neutral', action: { icon: 'system-plus' } },
  'empty-container':    { icon: 'node', tone: 'neutral', action: { icon: 'system-pencil-plus' } },
  'all-done':           { icon: 'status-success-filled', tone: 'success' },
  'error':              { icon: 'status-warning-triangle-filled', tone: 'warning', action: { icon: 'arrow-refresh', label: 'Try again' } },
  'no-access':          { icon: 'lock', tone: 'neutral', action: { label: 'Request access' } },
  'no-results-similar': { icon: null },
  'no-results':         { icon: null, action: { type: 'secondary', label: 'Clear filters' } },
  'loading':            { icon: 'system-loader', tone: 'neutral' },
};

function RegionState({ cause = 'first-run', size = 'section', heading, body, icon, tone, suggestions, onSuggestion,
  primaryAction, secondaryAction, announce = true, className, ...rest }) {
  if (cause === 'loading') return (
    <div role={announce ? 'status' : undefined} aria-live={announce ? 'polite' : undefined}
      className={IFS.cx('ifs-empty', `ifs-empty--${size}`, 'ifs-empty--loading', className)} {...rest}>
      <StateMedia icon="system-loader" />
      <span className="ifs-spinner__text">{heading != null ? heading : 'Loading…'}</span>
    </div>
  );
  const preset = REGION_CAUSES[cause] || REGION_CAUSES['first-run'];
  const mediaIcon = icon !== undefined ? icon : preset.icon;
  const mediaTone = tone || preset.tone || 'neutral';
  const primary = primaryAction && { ...(preset.action || {}), ...primaryAction };
  const hasButtons = primary || secondaryAction;
  return (
    // rule 9.19: every cause is polite (role="status"), error included; a load failure doesn't block the user's action.
    // A screen whose error does block it passes role="alert" (rest props win).
    <div role="status" className={IFS.cx('ifs-empty', `ifs-empty--${size}`, className)} {...rest}>
      {mediaIcon && <StateMedia icon={mediaIcon} tone={mediaTone} />}
      <h3 className="ifs-empty__heading">{heading}</h3>
      {(body || (suggestions && suggestions.length > 0)) && (
        <div className="ifs-empty__text">
          {body && <p className="ifs-empty__body">{body}</p>}
          {suggestions && suggestions.length > 0 && (
            <div className="ifs-empty__chips">
              {suggestions.map(s => <IFS.Chip key={s} selected={false} onClick={e => { e.preventDefault(); onSuggestion && onSuggestion(s); }}>{s}</IFS.Chip>)}
            </div>
          )}
        </div>
      )}
      {hasButtons && (
        <div className="ifs-empty__actions">
          {secondaryAction && <IFS.Button type={secondaryAction.type || 'tertiary'} iconLeft={secondaryAction.icon} onClick={secondaryAction.onClick}>{secondaryAction.label}</IFS.Button>}
          {primary && <IFS.Button type={primary.type || 'primary'} iconLeft={primary.icon} onClick={primary.onClick}>{primary.label}</IFS.Button>}
        </div>
      )}
    </div>
  );
}

let emptyStateWarned = false, loadingMoreWarned = false, loadingRegionWarned = false;
// EmptyState: the old name of RegionState (owner Dec 10, G6-4), deprecated until 3.0 (warns once): use RegionState.
function EmptyState(props) {
  if (!emptyStateWarned && typeof console !== 'undefined') { emptyStateWarned = true; console.warn('[IFS] EmptyState is deprecated (2.0.12, until 3.0): it is renamed RegionState (every state a region can be in, loading included); use IFS.RegionState.'); }
  return <RegionState {...props} />;
}

// The loader ring (system-loader): eight still lines, one at a time grows outward (rule 7.2). The building block of InlineLoading,
// RegionState cause="loading" and Button loading.
// Props: ring (G6-4, Dec 10: the bare ring only, aria-hidden; size 12 | 16 | 24, default 16).
// Without ring, Spinner keeps its old output for the callers that use it (the 40 disc + ring + text below, polite): that stacked look is
// RegionState cause="loading" now; use that in new screens. text (default "Loading…", the ellipsis character, rule 8.23), showText,
// announce=false (no live role of its own inside a region that already announces; rule 9.9).
function Spinner({ ring, size = 16, text = 'Loading…', showText = true, announce = true, className, ...rest }) {
  if (ring) return <IFS.Icon name="system-loader" size={size} className={className} />;
  return (
    <div role={announce ? 'status' : undefined} aria-live={announce ? 'polite' : undefined} className={IFS.cx('ifs-spinner', className)} {...rest}>
      <StateMedia icon="system-loader" />
      {showText ? <span className="ifs-spinner__text">{text}</span> : <span className="ifs-sr-only">{text}</span>}
    </div>
  );
}

// Figma: empty-state-loading-more-molecule (3782:24082); renamed InlineLoading (G6-4, owner Dec 10). A small loader and text in a line:
// the end of a list that is appending items ("Loading more…"), a panel row, saving ("Saving…"). Polite.
// Props: children = the text (default "Loading…"). IFS.LoadingMore is a deprecated alias until 3.0 (its default text stays "Loading more…").
function InlineLoading({ children = 'Loading…', className, ...rest }) {
  return (
    <div role="status" aria-live="polite" className={IFS.cx('ifs-loading-more', className)} {...rest}>
      <Spinner ring size={16} />
      <span>{children}</span>
    </div>
  );
}
// LoadingMore: the old name of InlineLoading (owner Dec 10, G6-4), deprecated until 3.0 (warns once): use InlineLoading.
function LoadingMore({ children = 'Loading more…', ...props }) {
  if (!loadingMoreWarned && typeof console !== 'undefined') { loadingMoreWarned = true; console.warn('[IFS] LoadingMore is deprecated (2.0.12, until 3.0): it is renamed InlineLoading; use <IFS.InlineLoading>Loading more…</IFS.InlineLoading>.'); }
  return <InlineLoading {...props}>{children}</InlineLoading>;
}

// Skeleton (G6-5, owner Dec 10: one component; LoadingRegion folded in). Not a Figma component. Content States › Skeleton defines
// skeletons as blank shapes built inside the component that owns the async data (stat card, content card, table cells already have
// Figma Loading variants: use those).
// One skeleton look (L1, Nov 24): static shapes on the skeleton fill (--color-background-skeleton, which reads --color-background-neutral-soft
// in both themes, G6-5) with a slow pulse (.ifs-sk); every Loading variant uses the same.
// Alone: a shape. Props: width, height, shape bar|circle|block|field. Always aria-hidden, never focusable, never contains text.
// shape="field" (2.0.11, IF-19; Figma Form card "loading shows skeletons in place of the fields"): a label bar over a box at the field
// height; size l (default) | m picks the box height (--size-control-l / -m); width = the field width.
// Wrapped around content (rule 7.2: skeletons only in the component that owns the data; rule 8.23): pass `loading` and the loaded content
// as children. Props: loading, skeleton (node shown while loading — a Loading variant or Skeleton shapes; omit for an unknown shape →
// RegionState cause="loading"), delay (ms before the skeleton shows; fast loads never flash, default 300), minDuration (ms it stays once
// shown, default 300), label (announced "Loading <label>" / "Loaded"), children = loaded content (or the region state — decided by the
// caller after loading).
// Which indicator, when (L2, rule 8.23): under 300 ms nothing · 300 ms–10 s with a known layout → skeleton, kept at least 300 ms ·
// unknown shape → RegionState cause="loading" (an action → Button loading) · over 10 s → determinate progress saying what and how far,
// Cancel where possible, the page stays usable · appending to a list → InlineLoading.
function Skeleton({ loading, children, width = '100%', height = 16, shape = 'bar', size = 'l', className, style, ...rest }) {
  if (loading !== undefined || children !== undefined) return <SkeletonRegion loading={!!loading} className={className} style={style} {...rest}>{children}</SkeletonRegion>;
  if (shape === 'field') return (
    <span aria-hidden="true" className={IFS.cx('ifs-sk-field', `ifs-sk-field--${size === 'm' ? 'm' : 'l'}`, className)} style={{ width, ...style }}>
      <span className="ifs-sk ifs-sk--bar ifs-sk-field__label" />
      <span className="ifs-sk ifs-sk--bar ifs-sk-field__box" />
    </span>);
  return <span aria-hidden="true" className={IFS.cx('ifs-sk', `ifs-sk--${shape}`, className)} style={{ width, height, ...style }} />;
}

// The wrapping half of Skeleton: wait, show the skeleton, keep it the minimum, announce, then swap in the content.
function SkeletonRegion({ loading, skeleton, delay = 300, minDuration = 300, label = '', children, className, ...rest }) {
  const [visible, setVisible] = useState(false);
  const [announce, setAnnounce] = useState('');
  const shownAt = useRef(0), was = useRef(false);
  useEffect(() => {
    let t;
    if (loading) {
      t = setTimeout(() => { shownAt.current = Date.now(); setVisible(true); setAnnounce(`Loading${label ? ' ' + label : ''}`); }, delay);
      was.current = true;
    } else if (visible) {
      t = setTimeout(() => { setVisible(false); setAnnounce('Loaded'); }, Math.max(0, minDuration - (Date.now() - shownAt.current)));
    } else if (was.current) setAnnounce('Loaded');
    return () => clearTimeout(t);
  }, [loading]);
  const busy = loading || visible;
  return (
    <div aria-busy={busy || undefined} className={IFS.cx('ifs-loading-region', className)} {...rest}>
      <span className="ifs-sr-only" aria-live="polite">{announce}</span>
      {visible ? (skeleton || <RegionState cause="loading" announce={false} />) : (busy ? null : children)}
    </div>
  );
}

// LoadingRegion: the old name of Skeleton wrapped around content (owner Dec 10, G6-5), deprecated until 3.0 (warns once): use
// <Skeleton loading={…} skeleton={…}>content</Skeleton>.
function LoadingRegion({ loading, ...props }) {
  if (!loadingRegionWarned && typeof console !== 'undefined') { loadingRegionWarned = true; console.warn('[IFS] LoadingRegion is deprecated (2.0.12, until 3.0): Skeleton wraps content now; use <IFS.Skeleton loading={…} skeleton={…}>content</IFS.Skeleton>.'); }
  return <SkeletonRegion loading={!!loading} {...props} />;
}

// Figma: FTA button (67:4758) — the Cooper FAB.
// Props: stroke (Figma Stroke: true = 48px glass ring for non-black surfaces; false = bare 32px sphere for black footers/bottom sheets),
// indicator (Show indicator), label (tooltip + accessible name; default "Ask Cooper", owner Dec 10 (W-1): the button names its action, the assistant stays "Cooper"; was "Cooper"; Figma tooltip "{label}" with a hotkey), hotkey (default IFS.cooperHotkey: Ctrl+. or
// ⌘. by platform, Nov 25; Figma's "/" moved to search, rule 9.18), state hover|pressed|focus (gallery),
// disabled, onClick. The FAB hides while Cooper chat is open (one entry point).
// AC-10 (Figma refresh Dec 9): with `indicator` the accessible name adds ", new insight" (the dot alone is not read); the tooltip stays plain.
// tooltipColor: "grey" on a black surface (FB-8; the bar's orb passes it).
function FtaButton({ stroke = true, indicator = true, label = 'Ask Cooper' /* owner Dec 10 (W-1) */, hotkey = IFS.cooperHotkey, tooltip = true, tooltipColor, state, className, ...rest }) {
  const btn = (
    <button type="button" aria-label={indicator ? `${label}, new insight` : label} data-state={state} aria-keyshortcuts={hotkey === IFS.cooperHotkey ? (hotkey.startsWith('⌘') ? 'Meta+Period' : 'Control+Period') : undefined}
      className={IFS.cx('ifs-fta', stroke && 'ifs-fta--stroke', className)} {...rest}>
      <span className="ifs-fta__orb">
        <IFS.Icon name="cooper-visual-icon" variant="sphere" size={32} className="ifs-fta__sphere" />
        <IFS.Icon name="cooper-system-icon" variant="Default" size={16} className="ifs-fta__mark" />
        {indicator && <IFS.Indicator type="cooper" stroke aria-hidden className="ifs-fta__dot" />}
      </span>
    </button>
  );
  return tooltip && !rest.disabled ? <IFS.Tooltip content={label} hotkey={hotkey} type="bottom" arrow="right" color={tooltipColor}>{btn}</IFS.Tooltip> : btn;
}

// Figma: prompt-button (67:2937) — quick Cooper prompt next to the FAB.
// Props: size l|m, children = Prompt label, state hover|pressed|focus (gallery), disabled, onClick.
// AC-A1 (owner Dec 10, 10-C A): the label behaves as Button's (1-B4): the rest colour on hover, --color-text-soft while pressed (states.css).
function PromptButton({ size = 'm', state, children, className, ...rest }) {
  return (
    <button type="button" data-state={state} className={IFS.cx('ifs-prompt', `ifs-prompt--${size}`, className)} {...rest}>{children}</button>
  );
}

// Figma: cooper-chip-atom (3501:23480) — in-context marker where Cooper has a recommendation; click opens it.
// Props: children (default "1 recommendation"), selected/defaultSelected/onChange (Figma State=Selected while its recommendation is open),
// disabled, state hover|focus (gallery), onClick.
function CooperChip({ children = '1 recommendation', selected, defaultSelected = false, onChange, state, className, onClick, ...rest }) {
  const [sel, setSel] = useStatesControlled(selected, defaultSelected, onChange);
  return (
    <button type="button" aria-pressed={sel} data-state={state}
      className={IFS.cx('ifs-cooper-chip', sel && 'is-selected', className)}
      onClick={e => { onClick && onClick(e); if (!e.defaultPrevented) setSel(!sel); }} {...rest}>
      <IFS.Icon name="cooper-system-icon" variant="Insight" size={12} />
      <span className="ifs-cooper-chip__label">{children}</span>
    </button>
  );
}

// zoom-slider-atom (3275:483), used in the Explore bottom sheet. value 0–100 (Figma "%"), keyboard ←/→.
function ZoomSlider({ value, defaultValue = 20, onChange, label = 'Zoom', className }) {
  const [v, setV] = useStatesControlled(value, defaultValue, onChange);
  const ticks = 20, cur = Math.round((v / 100) * (ticks - 1));
  const ref = useRef(null);
  const fromX = x => { const r = ref.current.getBoundingClientRect(); setV(Math.round(Math.max(0, Math.min(1, (x - r.left - 2) / (r.width - 4))) * 100)); };
  return (
    <span ref={ref} role="slider" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v}
      className={IFS.cx('ifs-zoom', className)} onClick={e => fromX(e.clientX)}
      onKeyDown={e => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setV(Math.min(100, v + 5)); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setV(Math.max(0, v - 5)); } }}>
      {Array.from({ length: ticks }, (_, i) => <span key={i} className={IFS.cx('ifs-zoom__tick', i === cur && 'is-current', i > cur && 'is-after')} />)}
      <span className="ifs-zoom__marker" style={{ /* ltr: zoom geometry; click reads clientX */ left: 2 + cur * 4 }} />
    </span>
  );
}

const DEFAULT_MAP_FIELDS = [
  { key: 'region', label: 'Region', options: ['North', 'South', 'East', 'West'] },
  { key: 'center', label: 'Center', options: ['Depot A', 'Depot B'] },
  { key: 'scale', label: 'Scale', options: ['1:5k', '1:25k', '1:100k'], zoom: true },
  { key: 'domain', label: 'Domain', options: ['Water', 'Power', 'Gas'] },
];
const DEFAULT_MAP_TOOLS = [
  { icon: 'map-compass', label: 'Reset bearing' },
  { icon: 'map-location', label: 'My location' },
  { icon: 'system-world-web', label: 'Globe view' },
];

// The bar shell (40 tall, full width, glass, the top hairline) and its Cooper end (prompts + the orb), shared by ContextBar and MapBar.
function BarAgent({ prompts = [], onPrompt, showPrompts = true, onCooper, cooperIndicator = false }) {
  return (
    <div className="ifs-context-bar__agent">
      {showPrompts && prompts.length > 0 && (
        <div role="group" aria-label="Suggested questions" className="ifs-context-bar__prompts ifs-context-bar__scroller">
          {prompts.map(p => <PromptButton key={p} size="m" onClick={() => onPrompt && onPrompt(p)}>{p}</PromptButton>)}
        </div>
      )}
      <FtaButton stroke={false} indicator={cooperIndicator} tooltipColor="grey" onClick={onCooper} />
    </div>
  );
}
function BarShell({ kind, label, left, showCooper = true, prompts, onPrompt, showPrompts, onCooper, cooperIndicator, className, ...rest }) {
  return (
    <div role="region" aria-label={label} className={IFS.cx('ifs-context-bar', `ifs-context-bar--${kind}`, kind === 'map' && 'ifs-map-bar', className)} {...rest}>
      {left}
      {showCooper && <BarAgent prompts={prompts} onPrompt={onPrompt} showPrompts={showPrompts} onCooper={onCooper} cooperIndicator={cooperIndicator} />}
    </div>
  );
}

// Figma: value-bottom-sheet-organism (789:37502); renamed ContextBar (owner Dec 9, 4-E; was BottomSheet).
// One entity's context documents at the bottom of the content area (Cooper's context, N Documents, upload), 40 tall, full width,
// in AppShell's `bottom` slot, on every page inside one entity (rule 14.18). The orb and prompts sit in it only so the two don't clash.
// Pages with no entity (PageHeader pages: Home, libraries, lists) have no bar: the orb and prompts float at the bottom end (AppShell `cooper`, 4-E2).
// Props: prompts (labels → PromptButton M), onPrompt(label), showPrompts (default true), showCooper (default true), onCooper (FAB click),
// cooperIndicator (FAB Show indicator; Figma bars turn it off), inProgress (shows the coverage bar), coverage 0–100, cooperContext (default true),
// documents = { label, icon, onClick } (tertiary M), onUpload (omit on an Active framework = read-only), left (replaces the whole left side,
// e.g. DocumentsContext). type: "documents" (default; "value" is the old name and still works); "base" is deprecated until 3.0 (warns once:
// pages with no entity float the orb instead); "explore" is deprecated until 3.0 (warns once: use MapBar).
// Narrow widths (e.g. 600px): the left side shrinks first (the coverage bar), then the prompts hide; the FAB and buttons never get cut.
let ctxBaseWarned = false, ctxExploreWarned = false, bottomSheetWarned = false;
function ContextBar({ type = 'documents', prompts = [], onPrompt, showPrompts = true, showCooper = true, onCooper, cooperIndicator = false,
  inProgress = false, coverage = 0, cooperContext = true, documents, onUpload, left, className, ...rest }) {
  if (type === 'explore') {
    if (!ctxExploreWarned && typeof console !== 'undefined') { ctxExploreWarned = true; console.warn('[IFS] ContextBar type="explore" is deprecated (2.0.12, until 3.0): the map bar is its own part; use IFS.MapBar.'); }
    return <MapBar prompts={prompts} onPrompt={onPrompt} showPrompts={showPrompts} showCooper={showCooper} onCooper={onCooper} cooperIndicator={cooperIndicator} left={left} className={className} {...rest} />;
  }
  if (type === 'base' && !ctxBaseWarned && typeof console !== 'undefined') { ctxBaseWarned = true; console.warn('[IFS] ContextBar type="base" is deprecated (2.0.12, until 3.0): pages with no entity have no bar; pass AppShell cooper={{ prompts, onPrompt, onCooper }} so the orb and prompts float at the bottom end.'); }
  const base = type === 'base';
  let leftSide = left;
  if (leftSide === undefined && !base && cooperContext) {
    leftSide = (
      <div className="ifs-context-bar__left">
        <div className="ifs-context-bar__context">
          <span className="ifs-context-bar__context-title">Cooper’s context</span>
          {inProgress && (
            <div className="ifs-coverage">
              <IFS.ProgressBar value={coverage} label="Cooper’s context coverage" />
              <span className="ifs-coverage__value">{Math.round(coverage)}%</span>
            </div>
          )}
        </div>
        <div className="ifs-context-bar__buttons">
          {documents && <IFS.Button type="tertiary" iconLeft={documents.icon === undefined ? 'system-file' : documents.icon} onClick={documents.onClick}>{documents.label}</IFS.Button>}
          {onUpload && <IFS.IconButton type="tertiary" size="m" icon="system-upload" label="Upload documents" tooltipColor="grey" onClick={onUpload} />}
        </div>
      </div>
    );
  }
  return <BarShell kind={base ? 'base' : 'documents'} label={base ? 'Cooper' : 'Context'} left={leftSide} showCooper={showCooper} prompts={prompts} onPrompt={onPrompt}
    showPrompts={showPrompts} onCooper={onCooper} cooperIndicator={cooperIndicator} className={className} {...rest} />;
}

// Figma: explore-bottom-sheet (72:4676); its own part MapBar (owner Dec 9, B2; was BottomSheet / ContextBar type="explore").
// The Explore / Study map bar: map fields, zoom, last sync, map tools, and the orb. It reuses the bar shell.
// Props: fields [{ key, label, options, value, zoom }], values / onFieldChange(key, value), zoom / defaultZoom / onZoomChange, lastSync,
// tools [{ icon, label, onClick }] (ghost S icon buttons), left (replaces the whole left side), prompts / onPrompt / showPrompts / showCooper /
// onCooper / cooperIndicator as ContextBar. Narrow: the map fields scroll sideways, then the prompts hide; the FAB and map tools never get cut.
function MapBar({ fields = DEFAULT_MAP_FIELDS, values, onFieldChange, zoom, defaultZoom = 20, onZoomChange, lastSync, tools = DEFAULT_MAP_TOOLS,
  prompts = [], onPrompt, showPrompts = true, showCooper = true, onCooper, cooperIndicator = false, left, className, ...rest }) {
  const leftSide = left !== undefined ? left : (
    <div className="ifs-context-bar__map">
      <div className="ifs-context-bar__fields ifs-context-bar__scroller">
      {fields.map(f => (
        <div key={f.key} className="ifs-map-field">
          <span className="ifs-map-field__label">{f.label}</span>
          <div className="ifs-map-field__row">
            <IFS.Select variant="quiet" listPosition="up" aria-label={f.label} options={f.options || []} /* rule 8.46 (audit final H09): no placeholder; the visible label is above */
              value={values ? (values[f.key] ?? null) : undefined} defaultValue={f.value ?? null}
              onChange={v => onFieldChange && onFieldChange(f.key, v)} />
            {f.zoom && <ZoomSlider value={zoom} defaultValue={defaultZoom} onChange={onZoomChange} />}
          </div>
        </div>
      ))}
      {lastSync != null && <div className="ifs-map-field">
        <span className="ifs-map-field__label">Last sync</span>
        <div className="ifs-map-field__row"><span className="ifs-map-field__value">{lastSync}</span></div>
      </div>}
      </div>
      <span className="ifs-context-bar__divider" aria-hidden="true" />
      <div className="ifs-context-bar__tools">
        {tools.map(t => <IFS.IconButton key={t.icon} size="s" icon={t.icon} label={t.label} tooltipColor="grey" onClick={t.onClick} />)}
      </div>
    </div>
  );
  return <BarShell kind="map" label="Map" left={leftSide} showCooper={showCooper} prompts={prompts} onPrompt={onPrompt} showPrompts={showPrompts}
    onCooper={onCooper} cooperIndicator={cooperIndicator} className={className} {...rest} />;
}

// BottomSheet: the old name of ContextBar (owner Dec 9, 4-E), deprecated until 3.0 (warns once). type explore → MapBar, base → the
// deprecated base bar, documents / value → ContextBar.
function BottomSheet({ type = 'base', ...props }) {
  if (!bottomSheetWarned && typeof console !== 'undefined') { bottomSheetWarned = true; console.warn('[IFS] BottomSheet is deprecated (2.0.12, until 3.0): it is renamed ContextBar (one entity\'s context documents); the map bar is IFS.MapBar; pages with no entity float the orb (AppShell cooper).'); }
  if (type === 'explore') return <MapBar {...props} />;
  return <ContextBar type={type === 'value' ? 'documents' : type} {...props} />;
}

// 4-E2 (owner Dec 9): on a page with no entity the orb and prompts float at the bottom end (PromptButton M + FtaButton), no bar.
// AppShell renders it from its `cooper` prop and gives the content bottom padding so nothing hides under it.
function CooperFloat({ prompts = [], onPrompt, showPrompts = true, onCooper, cooperIndicator = false, className }) {
  return (
    <div role="region" aria-label="Cooper" className={IFS.cx('ifs-cooper-corner', className)}>
      {showPrompts && prompts.length > 0 && <div role="group" aria-label="Suggested questions" className="ifs-cooper-corner__prompts">
        {prompts.map(p => <PromptButton key={p} size="m" onClick={() => onPrompt && onPrompt(p)}>{p}</PromptButton>)}
      </div>}
      <FtaButton indicator={cooperIndicator} onClick={onCooper} />
    </div>
  );
}

Object.assign(IFS, { RegionState, EmptyState, Spinner, InlineLoading, LoadingMore, Skeleton, LoadingRegion, FtaButton, PromptButton, CooperChip, ZoomSlider, ContextBar, MapBar, BottomSheet, CooperFloat });
export { RegionState, EmptyState, Spinner, InlineLoading, LoadingMore, Skeleton, LoadingRegion, FtaButton, PromptButton, CooperChip, ZoomSlider, ContextBar, MapBar, BottomSheet, CooperFloat };
