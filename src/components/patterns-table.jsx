import React from 'react';
import { IFS } from './registry.js';
// Table pattern family — Figma file IFS Design System Patterns (KmmVU2D0kqWr0dC1xXNzWw), page Table (92:16787), section Table (95:106476).
// IFS DS components the kit lacked (smart-search-organism, search-modal, search-card, icon-button-following)
// plus pattern composites that add the table behaviour the page specifies around the kit Table (data.jsx is not edited):
// column filters, pin + manual rank with drag, inline rename, more-actions menu, collaboration badge, name truncation modes,
// column settings, fixed-height card with Show more, progressive loading, search / searching / no-results states.

const ptCx = (...a) => a.filter(Boolean).join(' ');

function usePtValue(value, defaultValue, onChange) {
  const [inner, setInner] = React.useState(defaultValue);
  const ctl = value !== undefined;
  const cur = ctl ? value : inner;
  const set = React.useCallback((v, ...a) => { if (!ctl) setInner(v); onChange && onChange(v, ...a); }, [ctl, onChange]);
  return [cur, set];
}

// Close on outside pointer-down and Escape while `open`.
function usePtDismiss(ref, open, close, ignore) {
  React.useEffect(() => {
    if (!open) return undefined;
    const down = e => { if (ref.current && !ref.current.contains(e.target) && !(ignore && e.target.closest && e.target.closest(ignore))) close(); };
    const key = e => { if (e.key === 'Escape') { e.preventDefault() /* handled (A11Y M1, Dec 1) */; close(); } };
    document.addEventListener('pointerdown', down, true);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', down, true); document.removeEventListener('keydown', key); };
  }, [open, close]);
}



// ───────────────────────────── search-card ─────────────────────────────
// Figma: search-card (205664d0d5dfd2acdd85ee23fe6e02618941b691) — one row of the smart-search suggestion list.
// Props: type suggest|user-query (user-query = the typed text in primary + the suggested completion in tertiary),
// children = suggestion text, query (user-query: the typed part), active (keyboard highlight = Figma hover), state hover (gallery), onClick.
function SearchCard({ type = 'suggest', query, children, active, state, className, ...rest }) {
  let lead = null; let tail = children;
  if (type === 'user-query') {
    const s = String(children || ''); const q = String(query || '');
    if (q && s.toLowerCase().startsWith(q.toLowerCase())) { lead = s.slice(0, q.length); tail = s.slice(q.length); } else { lead = q; }
  }
  return (
    <button type="button" role="option" aria-selected={!!active} data-state={state || (active ? 'hover' : undefined)}
      className={ptCx('ifs-search-card', className)} {...rest}>
      <span className="ifs-search-card__text">
        {lead != null && <span className="ifs-search-card__query">{lead}</span>}
        <span className={type === 'user-query' ? 'ifs-search-card__suggest' : undefined}>{tail}</span>
      </span>
    </button>
  );
}

// ───────────────────────────── search-modal ─────────────────────────────
// Figma: search-modal (d983e4df9bce16881c039833e232fa5916931330) — the suggestion list under the smart search.
// Props: title (default "Suggested questions"), items = strings or { label, type, query }, activeIndex, onSelect(label, index),
// maxHeight (Figma scroll bar 248), inline (static position — gallery), id (listbox id for aria-controls).
function SearchModal({ title = 'Suggested questions', items = [], activeIndex = -1, onSelect, maxHeight = 248, inline, id, className, style }) {
  return (
    <div className={ptCx('ifs-search-modal', inline && 'ifs-search-modal--inline', className)} style={style}>
      <div className="ifs-search-modal__body">
        {title && <div className="ifs-search-modal__title">{title}</div>}
        <div className="ifs-search-modal__list" role="listbox" id={id} aria-label={title || 'Suggestions'} style={{ maxHeight: IFS.remOf(maxHeight) }}>
          {items.map((it, i) => {
            const o = typeof it === 'string' ? { label: it } : it;
            return <SearchCard key={i} type={o.type} query={o.query} active={i === activeIndex}
              onMouseDown={e => e.preventDefault()} onClick={() => onSelect && onSelect(o.label, i)}>{o.label}</SearchCard>;
          })}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────── smart-search-organism ─────────────────────────────
// Figma: smart-search-organism (2145:3758) — the Cooper search bar (Figma placeholder "Ask anything…"; the kit default is "Search", rule 8.46) (shown in older screens as "ai smart search").
// Props: type text|voice / defaultType / onTypeChange (Text shows the mic button, Voice shows the keyboard button and listens),
// placeholder, value / defaultValue / onChange(value), onSubmit(value) on Enter or suggestion pick, onClear,
// suggestions (strings or {label,type,query}; SR-3, Dec 9: the list opens on a click, typing, ↓ or Alt+↓, never when focus arrives by Tab or by code,
// rule 14.26), suggestionsTitle, listening (voice: "…" state),
// recording (IF-11: the mic is on and words are arriving: keeps the listening look and a trailing "…" after the text; clear stays available; Figma 2145:4545),
// disabled, width (default 360, Figma; SR-6, Dec 9: 360 in a page or table toolbar, 248 in the map bar, "100%" inside a panel, drawer or popover), size l (default: --size-control-m, 36 / 32 / 28) | s (--size-control-s, 28 / 24 / 24, padding 8/0/8/8: the explore-header instance),
// The focus ring shows on any focus, a click included (SR-5, Dec 9, rule 7.3). The voice / keyboard button is the kit Tertiary S, round, 16 icon (SR-9).
// state hover|focus|pressed (gallery only), aria-label, keyshortcut (aria-keyshortcuts on the input; PageHeader and EntityHeader variant="map" pass "/", rule 9.18).
// The default search (AI search: keywords or natural language). IFS.Search (search-regular-organism) is the simple keyword search, when the use case needs no AI.
// No in-field filter (owner Dec 10, NV-19): the filter button sits beside SmartSearch (the pill holds voice and clear); 5-P1's in-field FilterButton is IFS.Search only.
function SmartSearch({ type, defaultType = 'text', onTypeChange, placeholder = 'Search', value, defaultValue = '', onChange, onSubmit, onClear,
  suggestions, suggestionsTitle = 'Suggested questions', listening, recording, disabled, width = 360, size = 'l', state, className, style, 'aria-label': ariaLabel, keyshortcut, ...rest }) {
  const [val, setVal] = usePtValue(value, defaultValue, onChange);
  const [mode, setMode] = usePtValue(type, defaultType, onTypeChange);
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const ref = React.useRef(null); const input = React.useRef(null);
  const listId = React.useId ? React.useId() : 'ifs-smart-search-list';
  const filled = val !== '' && val != null;
  const [heard, setHeard] = React.useState(false); // voice turned on from the mic button → listening ("…") until text arrives
  const isListening = mode === 'voice' && !filled && (listening !== undefined ? !!listening : heard);
  const isRecording = !!recording && filled && !disabled;
  const micOn = isListening || isRecording;
  const wasOn = React.useRef(false);
  React.useEffect(() => { // IF-10: say when the mic turns on and off (WCAG 4.1.3; Figma 15421:2994)
    if (micOn === wasOn.current) return;
    if (micOn || wasOn.current) IFS.announce(micOn ? 'Listening' : 'Stopped listening');
    wasOn.current = micOn;
  }, [micOn]);
  const items = (suggestions || []);
  const showList = open && !disabled && items.length > 0;
  usePtDismiss(ref, open, React.useCallback(() => setOpen(false), []));
  const submit = v => { setOpen(false); setActive(-1); onSubmit && onSubmit(v); };
  const onKeyDown = e => {
    if (e.key === 'ArrowDown' && e.altKey && items.length) { e.preventDefault(); setOpen(true); } // Alt+↓ opens the list without moving (rule 14.26)
    else if (e.key === 'ArrowDown' && items.length) { e.preventDefault(); setOpen(true); setActive(a => (a + 1) % items.length); }
    else if (e.key === 'ArrowUp' && items.length) { e.preventDefault(); setActive(a => (a <= 0 ? items.length - 1 : a - 1)); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (showList && active >= 0) { const o = items[active]; const l = typeof o === 'string' ? o : o.label; setVal(l); submit(l); }
      else submit(val);
    } else if (e.key === 'Escape') { if (open) { e.preventDefault(); setOpen(false); } else if (filled) { e.preventDefault(); setVal(''); onClear && onClear(); } } // preventDefault: handled (A11Y M1, Dec 1)
  };
  const clear = () => { setVal(''); onClear && onClear(); input.current && input.current.focus(); };
  return (
    <div ref={ref} className={ptCx('ifs-smart-search', `ifs-smart-search--${mode}`, size === 's' && 'ifs-smart-search--s', filled && 'ifs-smart-search--filled',
      micOn && 'ifs-smart-search--listening', isRecording && 'ifs-smart-search--recording', disabled && 'ifs-smart-search--disabled', className)}
      data-state={state} style={{ width: IFS.remOf(width), ...style }}>
      <div className="ifs-smart-search__field" onMouseDown={e => { if (e.target === e.currentTarget) { e.preventDefault(); input.current && input.current.focus(); setOpen(true); } }}>
        <span className="ifs-smart-search__lead">
          <IFS.Icon name="cooper-system-icon" variant="Smart search" size={16} />
          <input ref={input} type="text" className="ifs-smart-search__input" disabled={disabled} value={val}
            placeholder={isListening ? '…' : placeholder} aria-label={ariaLabel || placeholder} aria-keyshortcuts={keyshortcut}
            role="combobox" aria-expanded={showList} aria-controls={showList ? listId : undefined} aria-autocomplete="list"
            onMouseDown={() => setOpen(true)} /* SR-3: a click opens the list; focus alone (Tab, code) does not */
            onChange={e => { setVal(e.target.value); setOpen(true); setActive(-1); }} onKeyDown={onKeyDown} {...rest} />
          {isRecording && <span className="ifs-smart-search__more" aria-hidden="true">…</span>}
        </span>
        {filled && !disabled
          ? <IFS.IconButton icon="system-close" label="Clear" type="ghost" size="s" className="ifs-smart-search__clear" onClick={clear} />
          : <IFS.IconButton icon={mode === 'voice' ? 'chat-keyboard-text' : 'chat-microphone-voice'} shape="circle" type="tertiary" size="s" disabled={disabled} disabledReason={false} /* AC-U6: disabled with its whole control, rule 9.10 */
              label={mode === 'voice' ? 'Type instead' : 'Ask by voice'} onClick={() => { setHeard(mode !== 'voice'); setMode(mode === 'voice' ? 'text' : 'voice'); input.current && input.current.focus(); }} />}
      </div>
      {showList && <SearchModal id={listId} title={suggestionsTitle} items={items} activeIndex={active}
        onSelect={l => { setVal(l); submit(l); }} />}
    </div>
  );
}

// drop-indicator-atom (f78ffb96…) is built by the widget-builder pattern family (IFS.DropIndicator); reused here.

// ───────────────────────────── icon-button-following ─────────────────────────────
// Figma: icon-button-following (c0ebbac2a918ba61c650647fc685736391388744) — follow / unfollow a record (ghost S icon button).
// Props: following / defaultFollowing / onChange(following), disabled.
// An icon toggle (owner Dec 7, as the row pin): off = the outline bookmark, always shown in --color-icon-toggle-off (never darker on row
// hover or focus); on = bookmark-filled in the ghost icon colour (.ifs-icon-toggle, button.css).
function FollowButton({ following, defaultFollowing = false, onChange, label, className, ...rest }) {
  const [on, setOn] = usePtValue(following, defaultFollowing, onChange);
  return <IFS.IconButton icon={on ? 'bookmark-filled' : 'bookmark'} type="ghost" size="s" aria-pressed={on}
    label={label || (on ? 'Unfollow' : 'Follow')} className={ptCx('ifs-icon-toggle', className)} onClick={e => { e.stopPropagation(); setOn(!on); }} {...rest} />;
}

// ───────────────────────────── Column filter ─────────────────────────────
// Range input of the column filter: typed or stepped with the ⌃⌄ arrows (Figma "Filter by range").
function RangeField({ value, onChange, placeholder, step = 1, min, max, startAt, label }) {
  const clamp = v => { let x = v; if (min != null && x < min) x = min; if (max != null && x > max) x = max; return Math.round(x / step) * step; };
  const stepBy = d => { const base = value == null || value === '' ? startAt : Number(value) + d * step; if (base != null && !isNaN(base)) onChange(clamp(Number(base.toFixed(6)))); };
  const hold = React.useRef();
  const press = d => { stepBy(d); clearInterval(hold.current); const t = setTimeout(() => { hold.current = setInterval(() => stepBy(d), 80); }, 400); hold.current = t; };
  const release = () => { clearTimeout(hold.current); clearInterval(hold.current); };
  return (
    <span className="ifs-range-field">
      <input className="ifs-range-field__input" inputMode="decimal" placeholder={placeholder} aria-label={label || placeholder}
        value={value == null ? '' : value}
        onChange={e => { const t = e.target.value.trim(); onChange(t === '' ? null : (isNaN(Number(t)) ? value : Number(t))); }}
        onKeyDown={e => { if (e.key === 'ArrowUp') { e.preventDefault(); stepBy(1); } if (e.key === 'ArrowDown') { e.preventDefault(); stepBy(-1); } }} />
      <span className="ifs-range-field__stepper">
        <button type="button" tabIndex={-1} aria-label={`Increase ${label || placeholder}`} onPointerDown={() => press(1)} onPointerUp={release} onPointerLeave={release} />
        <button type="button" tabIndex={-1} aria-label={`Decrease ${label || placeholder}`} onPointerDown={() => press(-1)} onPointerUp={release} onPointerLeave={release} />
        <IFS.Icon name="caret-updown" size={16} />
      </span>
    </span>
  );
}

// SO-20: the filter body scrolls under a fixed header; a shadow shows at an edge that cuts content off
// (Figma Filter usage "Scroll" 15494:12784). Returns [ref, { top, bottom }, onScroll].
function usePtEdges() {
  const ref = React.useRef(null);
  const [edges, setEdges] = React.useState({ top: false, bottom: false });
  const update = React.useCallback(() => {
    const el = ref.current; if (!el) return;
    const top = el.scrollTop > 0, bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
    setEdges(e => (e.top === top && e.bottom === bottom ? e : { top, bottom }));
  }, []);
  React.useLayoutEffect(update);
  React.useEffect(() => {
    const el = ref.current; if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update); ro.observe(el); return () => ro.disconnect();
  }, [update]);
  return [ref, edges, update];
}
// SO-21: the number of active filters (and results, when known) is said politely once it settles (rule 9.19, WCAG 4.1.3).
function usePtFilterSay(count, resultCount) {
  const first = React.useRef(true);
  React.useEffect(() => {
    if (first.current) { first.current = false; return; }
    const t = setTimeout(() => {
      if (!IFS.announce) return;
      const f = IFS.format.plural(count, { one: '# filter', other: '# filters' });
      IFS.announce(resultCount != null ? f + ', ' + IFS.format.plural(resultCount, { one: '# result', other: '# results' }) : f);
    }, 500);
    return () => clearTimeout(t);
  }, [count, resultCount]);
}
// The shared filter surface: header (title, count, Clear all) and the scrolling body. Every filter applies at once (owner Dec 8, rule 14.5):
// no Apply and no Reset; Clear all is the only reset.
function PtFilterSurface({ label, title, count, onClearAll, inline, width, maxHeight, className, style, bodyProps, children }) {
  const [bodyRef, edges, onScroll] = usePtEdges();
  return (
    <div role="dialog" aria-label={label} className={ptCx('ifs-column-filter', inline && 'ifs-column-filter--inline', className)}
      style={{ width: IFS.remOf(width), maxHeight: maxHeight ? `min(${IFS.remOf(maxHeight)}, calc(100vh - var(--size-16)))` : undefined, ...style }}>
      <div className={ptCx('ifs-column-filter__header', edges.top && 'is-cut')}>
        <span className="ifs-column-filter__title">{title}</span>
        {count > 0 && <IFS.Counter>{count}</IFS.Counter>}
        {count > 0 && <IFS.Button type="ghost" size="s" className="ifs-column-filter__clear" onClick={onClearAll}>Clear all</IFS.Button>}
      </div>
      <div ref={bodyRef} className="ifs-column-filter__body" onScroll={onScroll} {...bodyProps}>{children}</div>
    </div>
  );
}
const ptFilterEmpty = v => v == null || v === '' || (Array.isArray(v) && !v.length) || (typeof v === 'object' && !Array.isArray(v) && Object.values(v).every(x => x == null || x === ''));

// Column filter panel — single-select-list-molecule (153:62054) holding chips (832:235895) and, per column kind,
// a custom period (DatePicker range), a search field (search-regular-organism) or a From/To range.
// Props: title ("Filter"), options [{ value, label }] (chips; "All" is added first and is on when nothing is selected),
// value [] / defaultValue / onChange(values), multiple (default true; false = presets, one at a time),
// period { value, onChange, placeholder } (custom period; combines with chips by AND; applies on its second click, rule 14.5), search { placeholder } (filters the chips),
// range { value: { from, to }, onChange, step, min, max, unit } (numeric columns: never combined with chips; From / To apply on Enter or when
// you leave the field, not on every key; owner Dec 8, rule 14.5),
// resultCount (said with the filter count, SO-21), maxHeight (default 400: the body scrolls under the fixed header, SO-20),
// onClearAll, inline (gallery), width (default 240).
// One surface (SO-U5, owner Dec 8): ColumnFilter is FilterPanel's "column" kind (`FilterPanel kind="column"` takes these props). It filters its
// own column only (owner Dec 8, round 5: no "More filters" button).
function ColumnFilter({ title = 'Filter', options = [], value, defaultValue = [], onChange, multiple = true, period, search, range,
  resultCount, maxHeight = 400, onClearAll, width = 240, inline = true, className, style }) {
  const [sel, setSel] = usePtValue(value, defaultValue, onChange);
  const [q, setQ] = React.useState('');
  const cur = sel || [];
  const shown = search && q ? options.filter(o => o.label.toLowerCase().includes(q.toLowerCase())) : options;
  const applied = (range && range.value) || { from: null, to: null };
  const [draft, setDraft] = React.useState(applied);
  React.useEffect(() => { setDraft(applied); }, [applied.from, applied.to]); // a new applied range (or Clear all) replaces the draft
  const rangeOn = range && (applied.from != null || applied.to != null);
  const periodOn = period && period.value;
  const count = cur.length + (rangeOn ? 1 : 0) + (periodOn ? 1 : 0);
  usePtFilterSay(count, resultCount);
  const toggle = v => {
    if (v === '__all') return setSel([]);
    if (!multiple) return setSel(cur[0] === v ? [] : [v]);
    setSel(cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v]);
  };
  const applyRange = () => { if (range && range.onChange && (draft.from !== applied.from || draft.to !== applied.to)) range.onChange({ ...applied, from: draft.from, to: draft.to }); };
  const clearAll = () => { setSel([]); setQ(''); setDraft({ from: null, to: null }); range && range.onChange && range.onChange({ from: null, to: null }); period && period.onChange && period.onChange(null); onClearAll && onClearAll(); };
  return (
    <PtFilterSurface label={`${title} column`} title={title} count={count} onClearAll={clearAll} inline={inline} width={width} maxHeight={maxHeight} className={className} style={style}>
        {search && <IFS.Search placeholder={search.placeholder || 'Search'} value={q} onChange={v => setQ(v)} filter={!!search.onFilter} onFilter={search.onFilter} style={{ width: '100%' }} />}
        {options.length > 0 && (
          <div className="ifs-column-filter__chips" role="group" aria-label={`${title} options`}>
            {!q && <IFS.Chip selected={cur.length === 0} onChange={() => toggle('__all')}>All</IFS.Chip>}
            {shown.map(o => <IFS.Chip key={String(o.value)} selected={cur.includes(o.value)} onChange={() => toggle(o.value)}>{o.label}</IFS.Chip>)}
          </div>
        )}
        {/* rule 8.46 (audit final H08): no instruction placeholder; the visible label says what to pick */}
        {period && <IFS.DatePicker range size="m" label={period.label || 'Custom period'} placeholder={period.placeholder} value={period.value || null}
          onChange={v => period.onChange && period.onChange(v && v.start && v.end ? v : (v && v.start ? v : null))} format={period.format}
          style={{ width: '100%' }} />}
        {range && (
          <div className="ifs-column-filter__range" onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); applyRange(); } }}
            onBlur={e => { if (e.target.tagName === 'INPUT') applyRange(); }}>
            <span className="ifs-column-filter__label">Range</span>
            <div className="ifs-column-filter__range-fields">
              <label className="ifs-column-filter__range-item"><span className="ifs-column-filter__label">From</span>
              <RangeField label="From" step={range.step} min={range.min} max={draft.to != null ? draft.to : range.max}
                startAt={range.min} value={draft.from} onChange={v => setDraft(d => ({ ...d, from: v }))} /></label>
              <label className="ifs-column-filter__range-item"><span className="ifs-column-filter__label">To</span>
              <RangeField label="To" step={range.step} min={draft.from != null ? draft.from : range.min} max={range.max}
                startAt={range.max} value={draft.to} onChange={v => setDraft(d => ({ ...d, to: v }))} /></label>
            </div>
          </div>
        )}
    </PtFilterSurface>
  );
}

// ───────────────────────────── Filter panel ─────────────────────────────
// Figma: Filter (Composition 15494:12716, anatomy 15494:12764, Usage 15494:12784, A11y 15494:12829): the filter surface for a
// map or a special table that needs filters beyond its columns (rule 14.5: tables filter with their column filters). Same list surface as ColumnFilter.
// kind "simple" (instant): options [{ value, label }], value [] / defaultValue / onChange(values), multiple (default true); "All" first, as ColumnFilter.
// kind "categories" (instant, SO-17): groups [{ id, label, options, multiple (default true: OR inside the group), defaultValue (single groups,
//   e.g. Sort by "Newest": the value the group returns to) }], value { [id]: values[] } / defaultValue / onChange(value). Groups combine as AND;
//   an active group (not at its default) gets its own ✕ ("Clear {label}"). The count adds the values picked in multi groups and 1 per changed single group; sort groups never count (FP-2).
// kind "fields" (instant, owner Dec 8; was deferred, SO-18): value (the applied filters, an object) / defaultValue / onChange(applied);
//   children(values, set(id, value), errors) draws the fields. A pick (select, date, chip) applies at once; a typed value applies on Enter or
//   when you leave the field, not on every key. validate(values) → { [id]: message }: an invalid value shows its error and is not applied
//   (Enter also moves focus to the first error, rule 14.4). No Apply and no Reset (onReset is no longer called); Clear all is the only reset.
//   The count is the number of applied fields that hold a value.
// kind "column" (SO-U5, owner Dec 8): the column filter (chips, custom period, search, From / To range): every ColumnFilter prop; IFS.ColumnFilter is this kind.
// A group with kind "sort" (FP-2, owner Dec 8; e.g. Sort by) orders the results and never counts as a filter: the count adds filter values only.
// Common: title ("Filter"), resultCount (said with the filter count, SO-21), onClearAll, maxHeight (default 400, SO-20), width (default 280), inline.
function FilterPanel(props) { return props.kind === 'column' ? <ColumnFilter {...props} /> : <FilterPanelBase {...props} />; }
function FilterPanelBase({ kind = 'simple', title = 'Filter', options = [], groups = [], multiple = true, value, defaultValue, onChange, children,
  validate, onReset, resultCount, onClearAll, maxHeight = 400, width = 280, inline = true, className, style }) {
  const empty = kind === 'simple' ? [] : {};
  const [val, setVal] = usePtValue(value, defaultValue !== undefined ? defaultValue : empty, onChange);
  const cur = val || empty;
  const gDefault = g => (g.defaultValue != null ? [g.defaultValue] : []);
  const gVal = g => (cur[g.id] != null ? [].concat(cur[g.id]) : gDefault(g));
  const gActive = g => { const v = gVal(g), d = gDefault(g); return v.length !== d.length || v.some(x => !d.includes(x)); };
  const [draft, setDraft] = React.useState(kind === 'fields' ? cur : null);
  const draftRef = React.useRef(kind === 'fields' ? cur : null); // the latest typed values, read when Enter or leaving a field applies them
  const [errors, setErrors] = React.useState({});
  const appliedKey = kind === 'fields' ? JSON.stringify(cur) : '';
  React.useEffect(() => { if (kind === 'fields') { draftRef.current = cur; setDraft(cur); setErrors({}); } }, [appliedKey]);
  const bodyRef = React.useRef(null);
  const [focusErr, setFocusErr] = React.useState(0);
  React.useEffect(() => { if (focusErr && IFS.focusFirstError) IFS.focusFirstError(bodyRef.current); }, [focusErr]);
  let count = 0;
  if (kind === 'simple') count = cur.length;
  else if (kind === 'categories') groups.forEach(g => { if (g.kind !== 'sort' && gActive(g)) count += g.multiple === false ? 1 : gVal(g).length; }); // FP-2: sort never counts
  else count = Object.keys(cur).filter(k => !ptFilterEmpty(cur[k])).length;
  usePtFilterSay(count, resultCount);
  const chip = (selected, onToggle, label, key) => <IFS.Chip key={key} selected={selected} onChange={onToggle}>{label}</IFS.Chip>;
  const setGroup = (g, v) => setVal({ ...cur, [g.id]: v });
  const toggleIn = (g, v) => {
    const now = gVal(g);
    if (g.multiple === false) return setGroup(g, now[0] === v ? gDefault(g) : [v]);
    setGroup(g, now.includes(v) ? now.filter(x => x !== v) : [...now, v]);
  };
  const clearAll = () => {
    if (kind === 'simple') setVal([]);
    else if (kind === 'categories') setVal(Object.fromEntries(groups.map(g => [g.id, gDefault(g)])));
    else { setVal({}); draftRef.current = {}; setDraft({}); setErrors({}); }
    onClearAll && onClearAll();
  };
  const textLike = el => !!el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && !['checkbox', 'radio', 'button'].includes(el.type)));
  const apply = moveFocus => {
    const d = draftRef.current || {};
    const errs = (validate && validate(d)) || {};
    if (Object.keys(errs).some(k => errs[k])) { setErrors(errs); if (moveFocus) setFocusErr(n => n + 1); return; }
    setErrors({});
    if (JSON.stringify(d) !== JSON.stringify(cur)) setVal({ ...d });
  };
  const set = (id, v) => {
    const d = { ...(draftRef.current || {}), [id]: v };
    draftRef.current = d; setDraft(d);
    setErrors(e => { if (!e[id]) return e; const n = { ...e }; delete n[id]; return n; });
    const a = typeof document !== 'undefined' && document.activeElement;
    if (!(textLike(a) && bodyRef.current && bodyRef.current.contains(a))) apply(false); // a pick applies now; typing waits for Enter or leaving the field
  };
  let body = null;
  if (kind === 'simple') {
    const toggle = v => (v === '__all' ? setVal([]) : !multiple ? setVal(cur[0] === v ? [] : [v]) : setVal(cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v]));
    body = <div className="ifs-column-filter__chips" role="group" aria-label={`${title} options`}>
      {chip(cur.length === 0, () => toggle('__all'), 'All', '__all')}
      {options.map(o => chip(cur.includes(o.value), () => toggle(o.value), o.label, String(o.value)))}
    </div>;
  } else if (kind === 'categories') {
    body = groups.map(g => {
      const v = gVal(g), on = gActive(g);
      return <div key={g.id} className="ifs-filter-panel__group" role="group" aria-label={g.label}>
        <div className="ifs-filter-panel__group-head">
          <span className="ifs-column-filter__label">{g.label}</span>
          {on && <IFS.IconButton icon="system-close" type="ghost" size="s" label={`Clear ${g.label}`} className="ifs-filter-panel__group-clear" onClick={() => setGroup(g, gDefault(g))} />}
        </div>
        <div className="ifs-column-filter__chips">{(g.options || []).map(o => chip(v.includes(o.value), () => toggleIn(g, o.value), o.label, String(o.value)))}</div>
      </div>;
    });
  } else {
    body = typeof children === 'function' ? children(draft || {}, set, errors) : children;
  }
  return (
    <PtFilterSurface label={title} title={title} count={count} onClearAll={clearAll} inline={inline} width={width} maxHeight={maxHeight}
      className={ptCx('ifs-filter-panel', `ifs-filter-panel--${kind}`, className)} style={style}
      bodyProps={kind === 'fields' ? { onKeyDown: e => { if (e.key === 'Enter' && textLike(e.target)) { e.preventDefault(); apply(true); } },
        onBlur: e => { if (textLike(e.target)) apply(false); } } : undefined}>
      <div ref={bodyRef} className="ifs-filter-panel__content">{body}</div>
    </PtFilterSurface>
  );
}

// ───────────────────────────── Collaboration badge ─────────────────────────────
// Collaboration column cell: badge-atom (Color=White, M, show-avatar) that opens the request; a read-only tooltip-organism shows
// who asked what and when. Props: label (names the expected action, e.g. "View reply"), avatar = Avatar props,
// request = { name, role, time, text, meta } (tooltip content; newest request), count (>1 requests → counter), onOpen.
function CollaborationBadge({ label, avatar, request, count, onOpen, className }) {
  const badge = (
    <button type="button" className={ptCx('ifs-collab-badge', className)} onClick={e => { e.stopPropagation(); onOpen && onOpen(e); }}
      aria-label={(() => { // rule 9.21: the visible words first, then who (audit run 2 L7: "View reply from Mia Chen")
        const who = request && request.name ? `${label} from ${request.name}` : label;
        return count > 1 ? IFS.format.plural(count, { one: `${who} (# request)`, other: `${who} (# requests)` }) : who; })()}>
      <IFS.Badge color="white" size="m" avatar={avatar}>{label}</IFS.Badge>
      {count > 1 && <IFS.Counter>{count}</IFS.Counter>}
    </button>
  );
  if (!request) return badge;
  return (
    <IFS.Tooltip type="top" arrow="left" content={
      <span className="ifs-collab-tip">
        <span className="ifs-collab-tip__head">
          <IFS.Avatar size="m" {...(request.avatar || avatar)} />
          <span className="ifs-collab-tip__who"><span className="ifs-collab-tip__name">{request.name}</span><span className="ifs-collab-tip__role">{request.role}</span></span>
          <span className="ifs-collab-tip__time">{request.time}</span>
        </span>
        <span className="ifs-collab-tip__quote">{request.text}</span>
        {request.meta && <span className="ifs-collab-tip__meta">{request.meta}</span>}
      </span>}>{badge}</IFS.Tooltip>
  );
}

// ───────────────────────────── Name truncation ─────────────────────────────
let ptCanvas;
const ptMeasure = (text, font) => { ptCanvas = ptCanvas || document.createElement('canvas'); const c = ptCanvas.getContext('2d'); c.font = font; return c.measureText(text).width; };

// Investment-name display (Figma "Name display"). Truncation is display-only; the full name shows in a tooltip whenever it is cut.
// Props: children = full text (string), mode end|middle|start|wrap|segment (a table-level, per-tenant setting), className.
function TruncatedText({ children, mode = 'end', className, tooltip = true }) {
  const full = String(children == null ? '' : children);
  const ref = React.useRef(null);
  const [shown, setShown] = React.useState(full);
  const [cut, setCut] = React.useState(false);
  React.useLayoutEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const fit = () => {
      const w = el.clientWidth; if (!w) return;
      if (mode === 'end' || mode === 'wrap') { setShown(full); setCut(mode === 'end' ? el.scrollWidth > el.clientWidth + 0.5 : el.scrollHeight > el.clientHeight + 0.5); return; }
      const cs = getComputedStyle(el); const font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const fits = t => ptMeasure(t, font) <= w;
      if (fits(full)) { setShown(full); setCut(false); return; }
      let out = '…';
      if (mode === 'start') {
        let lo = 0, hi = full.length; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (fits('…' + full.slice(full.length - m))) lo = m; else hi = m - 1; }
        out = '…' + full.slice(full.length - lo);
      } else if (mode === 'middle') {
        let lo = 0, hi = full.length; while (lo < hi) { const m = (lo + hi + 1) >> 1; const h = Math.ceil(m / 2); if (fits(full.slice(0, h) + '…' + full.slice(full.length - (m - h)))) lo = m; else hi = m - 1; }
        const h = Math.ceil(lo / 2); out = full.slice(0, h) + '…' + full.slice(full.length - (lo - h));
      } else if (mode === 'segment') {
        const words = full.split(/\s+/); let l = Math.ceil(words.length / 2), r = l; // drop words around the midpoint until it fits
        let t = full;
        while (l > 0 || r < words.length) {
          if ((r - l) % 2 === 0 ? l > 0 : r >= words.length) l--; else r++;
          t = [...words.slice(0, l), '…', ...words.slice(r)].join(' ');
          if (fits(t)) break;
        }
        out = t;
      }
      setShown(out); setCut(true);
    };
    fit();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null; ro && ro.observe(el);
    return () => ro && ro.disconnect();
  }, [full, mode]);
  const text = <span ref={ref} className={ptCx('ifs-truncate', `ifs-truncate--${mode}`, className)} tabIndex={cut ? 0 : undefined}>{shown}</span>;
  return cut && tooltip ? <IFS.Tooltip content={full}>{text}</IFS.Tooltip> : text;
}

// ───────────────────────────── Table toolbar ─────────────────────────────
// The bar above the table (Figma table-card "Frame" row, 40px): filter (SegmentedControl M with counts inside a table card,
// or Tabs with counts on library pages), search (SmartSearch), onConfigure → divider + Tertiary S icon-button system-filter-settings
// (opens the column settings). Props: filter, search, onConfigure, configureLabel, actions (extra nodes before the divider).
function TableToolbar({ filter, search, onConfigure, configureLabel = 'Table configuration', actions, className }) {
  return (
    <div className={ptCx('ifs-table-toolbar', className)}>
      <div className="ifs-table-toolbar__filter">{filter || search}</div>
      <div className="ifs-table-toolbar__stack">
        {filter && search}{actions}
        {onConfigure && <><span className="ifs-table-toolbar__divider" role="separator" aria-orientation="vertical" />
          <IFS.IconButton icon="system-filter-settings" type="tertiary" size="s" label={configureLabel} onClick={onConfigure} /></>}
      </div>
    </div>
  );
}

// ───────────────────────────── Column settings ─────────────────────────────
// Content of the "Columns" drawer (Figma Table configuration): Cooper search for a column by description, "Shown in table"
// (drag to reorder, eye to hide — the column hides at once but stays listed), "Suggested by Cooper" (+ adds the column).
// Props: columns [{ key, title, hidden }] in table order, onChange(columns), suggestions [{ key, title }], onAdd(suggestion),
// searchSuggestions (strings for the Cooper search list), findColumn(query) → Promise|array of suggestions (default: title match).
function ColumnSettings({ columns = [], onChange, suggestions = [], onAdd, findColumn, className }) {
  const [q, setQ] = React.useState('');
  const [searching, setSearching] = React.useState(false);
  const [found, setFound] = React.useState(null);
  const [drag, setDrag] = React.useState(null); // { from, over }
  const listRef = React.useRef(null);
  const run = query => {
    if (!query) { setFound(null); return; }
    setSearching(true);
    Promise.resolve(findColumn ? findColumn(query) : suggestions.filter(s => query.toLowerCase().split(/\s+/).some(w => w.length > 2 && s.title.toLowerCase().includes(w))))
      .then(r => setTimeout(() => { setSearching(false); setFound(r || []); }, 700));
  };
  const toggle = k => onChange && onChange(columns.map(c => (c.key === k ? { ...c, hidden: !c.hidden } : c)));
  const startDrag = (e, i) => {
    e.preventDefault();
    const rows = [...listRef.current.querySelectorAll('[data-col-row]')];
    const move = ev => { let over = rows.length; for (let k = 0; k < rows.length; k++) { const r = rows[k].getBoundingClientRect(); if (ev.clientY < r.top + r.height / 2) { over = k; break; } } setDrag({ from: i, over }); };
    const up = () => {
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
      setDrag(d => { if (d && d.over !== d.from && d.over !== d.from + 1) { const next = [...columns]; const [m] = next.splice(d.from, 1); next.splice(d.over > d.from ? d.over - 1 : d.over, 0, m); onChange && onChange(next); } return null; });
    };
    setDrag({ from: i, over: i }); document.addEventListener('pointermove', move); document.addEventListener('pointerup', up);
  };
  const shownSuggestions = found || suggestions;
  return (
    <div className={ptCx('ifs-column-settings', className)}>
      <SmartSearch width="100%" placeholder="Search columns" value={q} onChange={v => { setQ(v); if (!v) setFound(null); }} onSubmit={run} onClear={() => setFound(null)} />
      {searching ? <div className="ifs-data-table__searching">Searching…</div> : <>
        {!found && <>
          <div className="ifs-column-settings__label">Shown in table</div>
          <div className="ifs-column-settings__list" ref={listRef}>
            {columns.map((c, i) => (
              <div key={c.key} data-col-row className={ptCx('ifs-column-settings__row', drag && drag.from === i && 'is-dragging')} style={{ position: 'relative' }}>
                {drag && drag.over === i && drag.from !== i && drag.from !== i - 1 && <IFS.DropIndicator style={{ position: 'absolute', insetInlineStart: 0, insetInlineEnd: 0, top: 'calc(-1 * var(--size-4))' }} />}
                <IFS.ContentCard size="s" state={drag && drag.from === i ? 'drag' : undefined}
                  title={<span className="ifs-column-settings__name"><span className="ifs-column-settings__handle" onPointerDown={e => startDrag(e, i)} aria-label={`Drag ${c.title}`} role="button" tabIndex={0}
                    onKeyDown={e => { const d = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!d) return; e.preventDefault(); const j = i + d; if (j < 0 || j >= columns.length) return; const n = [...columns]; [n[i], n[j]] = [n[j], n[i]]; onChange && onChange(n); }}>
                    <IFS.Icon name="system-drag-and-drop" size={16} /></span><span className={c.hidden ? 'ifs-column-settings__hidden' : undefined}>{c.title}</span></span>}
                  iconButton={{ icon: c.hidden ? 'eye-closed' : 'eye-opened', label: c.hidden ? `Show ${c.title}` : `Hide ${c.title}`, onClick: () => toggle(c.key) }} />
                {drag && drag.over === columns.length && i === columns.length - 1 && <IFS.DropIndicator style={{ position: 'absolute', insetInlineStart: 0, insetInlineEnd: 0, bottom: 'calc(-1 * var(--size-4))' }} />}
              </div>
            ))}
          </div>
          <div className="ifs-column-settings__sep" />
        </>}
        <div className="ifs-column-settings__label ifs-column-settings__label--cooper"><IFS.Icon name="cooper-system-icon" variant="Insight" size={12} />Suggested by Cooper</div>
        <div className="ifs-column-settings__list">
          {shownSuggestions.length === 0 && <div className="ifs-column-settings__none">{found && q ? `No columns match “${q}”` /* rule 8.51: name the search */ : 'No matching column. Try describing the value you need.'}</div>}
          {shownSuggestions.map(s => (
            <IFS.ContentCard key={s.key} size="s" title={<span className="ifs-column-settings__name"><IFS.Icon name="system-drag-and-drop" size={16} className="ifs-column-settings__handle" />{s.title}</span>}
              iconButton={{ icon: 'system-plus', label: `Add ${s.title}`, onClick: () => { onAdd && onAdd(s); setFound(null); setQ(''); } }} />
          ))}
        </div>
      </>}
    </div>
  );
}

// ───────────────────────────── Record preview ─────────────────────────────
// Preview sidebar for "table with preview" (Figma uses panel-organism): record ID, Details (navigates), ✕ closes.
// The table stays fully interactive while it is open; a new preview replaces the current one.
// Props: id (record code), onDetails, onClose, children (preview content), width (default 380).
function RecordPreview({ id, onDetails, onClose, children, width = 'var(--layout-region-panel)', className }) {
  return (
    <aside className={ptCx('ifs-record-preview', className)} style={{ width: IFS.remOf(width) }} aria-label={`Preview ${id || ''}`}>
      <div className="ifs-record-preview__header">
        <span className="ifs-record-preview__id">{id}</span>
        {onDetails && <IFS.Button type="primary" size="s" onClick={onDetails}>Details</IFS.Button>}
        <IFS.IconButton icon="system-close" label="Close preview" type="ghost" size="s" onClick={onClose} />
      </div>
      <div className="ifs-record-preview__content ifs-scroll">{children}</div>
    </aside>
  );
}
RecordPreview.panelMode = 'push'; // AppShell panel mode by job (Nov 24): docked and flush, the table shrinks beside it

// ───────────────────────────── DataTable (pattern) ─────────────────────────────
const ptText = v => (v == null ? '' : typeof v === 'object' ? (v.text ?? v.label ?? v.name ?? v.children ?? '') : v);
const ptDayMs = 864e5;

// Every table behaviour on the Table pattern page, composed around IFS.Table (the kit table is not modified).
// Props:
//   columns: IFS.Table columns plus
//     kind text|date|number — sorting only on date/number columns (Figma rule); text columns get chips, numbers a range.
//     filter: 'chips' | 'presets' (date presets + custom period) | 'chips+period' | 'range' | 'search-chips' | false (default: chips for text, range for number, presets for date)
//     filterValue(row) → value or array of values for chips; value(row) → number/Date for range/date/sort (default row[key]).
//     filterOptions [{ value, label }] (default: values present in the rows — only values that exist are shown), maxChips (default 8).
//     name: true marks the name column (pin, drag, folder icon, truncation, rename, preview). truncate end|middle|start|wrap|segment.
//   rows / defaultRows / onRowsChange (pins, rank and renames write back), rowKey ('id').
//   variant standard|ranked — standard: default order = defaultSort, sort cycles ↓/↑ with no "off"; ranked: manual order + pins,
//     sort is a temporary override ↓ → ↑ → off, rows drag to re-rank, pinned rows stay on top.
//   defaultSort { key, dir }, filterTabs { variant: 'segmented'|'tabs', items: [{ value, label, match(row) }], defaultValue },
//   search { placeholder, suggestions, noResults (suggestion labels), match(row, query), delay } — Cooper search over the rows,
//   onOpen(row) (row click), onPreview(row) + previewId (eye button on hover), rowActions(row) → Menu items,
//   follow (show icon-button-following in the actions column), onRename(row, name) (double-click the name; must be unique),
//   collaboration: handled by columns with render → CollaborationBadge.
//   configurable { suggestions: [{ key, title, ...column, value(row) }] } → toolbar settings button + Columns drawer,
//   title / collapsible / defaultCollapsed / headerAction (section header of a table card on a page with several tables),
//   maxHeight (fixed-height card, default 600 when `fixedHeight`) + Show more / Show less, progressive { pageSize } (single-table pages),
//   loading (skeleton rows), toolbarOutside (library pages: tabs + search sit above the card),
//   pageTop { title, description, eyebrow, actions } (library pages: render IFS.PageHeader above the card with the table's tab filter and search in it).
//   Row selection + batch actions (DD-A5, owner Dec 10; the Carbon / Cloudscape / Polaris pattern), an optional variant, off by default:
//     selectable adds a leading checkbox column: the header checkbox selects every row shown (indeterminate while only some are selected);
//     each row's checkbox is named "Select {name}". selected (array of row ids) + onSelectionChange(ids), or defaultSelected (uncontrolled).
//     With one or more selected, the batch bar takes the toolbar's place at the top of the card: "{n} selected" (said politely when it
//     changes), batchActions [{ label, icon, onClick(ids, { clear }), danger, primary }] as kit Buttons S (Secondary; at most one primary:
//     true is Primary, rule 14.2; danger ones last, rule 14.9) and Cancel (clears the selection; so does Esc in the bar).
//     Selected rows take the selected fill (--color-state-selected, rule 7.1). Ids not in the rows are ignored.
function DataTable({ columns: colsProp = [], rows, defaultRows = [], onRowsChange, rowKey = 'id', variant = 'standard', defaultSort,
  filterTabs, search, onOpen, onPreview, previewId, rowActions, follow, onRename, configurable, title, collapsible, defaultCollapsed = false,
  headerAction, fixedHeight, maxHeight = 600, progressive, loading, toolbarOutside, pageTop, emptyText,
  selectable, selected: selectedProp, defaultSelected = [], onSelectionChange, batchActions = [], className, style }) {
  const [data, setData] = usePtValue(rows, defaultRows, onRowsChange);
  const [selectedRaw, setSelected] = usePtValue(selectedProp, defaultSelected, onSelectionChange);
  const ranked = variant === 'ranked';
  const [cols, setCols] = React.useState(() => colsProp.map(c => ({ ...c })));
  const [added, setAdded] = React.useState({}); // key → loading flag for Cooper-added columns
  const [sort, setSort] = React.useState(defaultSort || null);
  const [tab, setTab] = React.useState(filterTabs ? (filterTabs.defaultValue ?? filterTabs.items[0].value) : null);
  const [filters, setFilters] = React.useState({}); // key → { values: [], range: {from,to}, period }
  const [openFilter, setOpenFilter] = React.useState(null); // { key, left, top }
  const [query, setQuery] = React.useState('');
  const [applied, setApplied] = React.useState('');
  const [searching, setSearching] = React.useState(false);
  const [editing, setEditing] = React.useState(null); // { id, value, error }
  const [settingsOpen, setSettingsOpen] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);
  const [visible, setVisible] = React.useState(progressive ? progressive.pageSize : Infinity);
  const [loadingMore, setLoadingMore] = React.useState(false);
  const [drag, setDrag] = React.useState(null); // { id, overIndex, y }
  const wrapRef = React.useRef(null); const tableRef = React.useRef(null); const clickTimer = React.useRef();
  const filterRef = React.useRef(null);
  usePtDismiss(filterRef, !!openFilter, React.useCallback(() => setOpenFilter(null), []), '.ifs-table-filter, .ifs-floating'); // the funnel toggles its own panel; portalled date picker belongs to it

  const colOf = k => cols.find(c => c.key === k) || {};
  const valOf = (c, r) => (c.value ? c.value(r) : r[c.key]);
  const kindOf = c => c.kind || 'text';
  const filterKind = c => (c.filter === false ? null : c.filter || (kindOf(c) === 'number' ? 'range' : kindOf(c) === 'date' ? 'presets' : 'chips'));
  const shownCols = cols.filter(c => !c.hidden);

  // ── search ──
  const runSearch = q => {
    setQuery(q);
    if (!q) { setApplied(''); return; }
    setSearching(true);
    setTimeout(() => { setSearching(false); setApplied(q); }, search && search.delay != null ? search.delay : 900);
  };
  const searchMatch = (r, q) => {
    if (search && search.match) return search.match(r, q);
    const hay = cols.map(c => String(ptText(r[c.key]))).join(' ').toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(w => hay.includes(w));
  };

  // ── column filters ──
  const chipVals = (c, r) => { const v = c.filterValue ? c.filterValue(r) : ptText(r[c.key]); return Array.isArray(v) ? v : [v]; };
  const presetOk = (p, d) => {
    if (!d) return false; const t = d instanceof Date ? d : new Date(d); const now = new Date(); const day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (p === 'this-year') return t >= new Date(now.getFullYear(), 0, 1) && t <= now;
    if (/^\d{4}$/.test(p)) return t.getFullYear() === Number(p);
    const n = { '7d': 7, '30d': 30, '90d': 90 }[p]; return t >= new Date(day.getTime() - (n - 1) * ptDayMs) && t <= new Date(day.getTime() + ptDayMs);
  };
  const passes = (r, except) => Object.entries(filters).every(([k, f]) => {
    if (k === except) return true; const c = colOf(k); if (!c.key || c.hidden) return true;
    if (f.values && f.values.length) {
      if (filterKind(c) === 'presets') { if (!f.values.some(p => presetOk(p, valOf(c, r)))) return false; }
      else if (c.matchChip) { if (!f.values.some(v => c.matchChip(r, v))) return false; }
      else { const vs = chipVals(c, r).map(String); if (!f.values.some(v => vs.includes(String(v)))) return false; }
    }
    if (f.range && (f.range.from != null || f.range.to != null)) { const v = Number(valOf(c, r)); if (isNaN(v)) return false; if (f.range.from != null && v < f.range.from) return false; if (f.range.to != null && v > f.range.to) return false; }
    if (f.period && f.period.start) {
      const end = f.period.end || f.period.start;
      if (c.overlaps) { if (!c.overlaps(r, f.period.start, end)) return false; } // horizon: overlap, not containment
      else { const d = valOf(c, r); const t = d instanceof Date ? d : new Date(d); if (!(t >= f.period.start && t <= new Date(end.getTime() + ptDayMs - 1))) return false; }
    }
    return true;
  });
  const activeFilterCount = k => { const f = filters[k]; if (!f) return 0; return (f.values ? f.values.length : 0) + (f.range && (f.range.from != null || f.range.to != null) ? 1 : 0) + (f.period ? 1 : 0); };
  const anyFilter = Object.keys(filters).some(k => activeFilterCount(k) > 0);
  const setFilter = (k, patch) => setFilters(fs => ({ ...fs, [k]: { ...(fs[k] || {}), ...patch } }));

  // ── order: pins + manual rank (ranked) or default sort (standard), then the temporary sort ──
  const searched = applied ? data.filter(r => searchMatch(r, applied)) : data;
  const filtered = searched.filter(r => passes(r));
  const tabMatch = (r, t) => { const it = filterTabs && filterTabs.items.find(i => i.value === t); return !it || !it.match || it.match(r); };
  const inTab = filtered.filter(r => tabMatch(r, tab));
  const ordered = React.useMemo(() => {
    const cmp = (a, b) => {
      if (!sort) return 0; const c = colOf(sort.key); const x = c.sortValue ? c.sortValue(a) : valOf(c, a); const y = c.sortValue ? c.sortValue(b) : valOf(c, b);
      const ex = x == null || x === ''; const ey = y == null || y === '';
      if (ex || ey) return ex && ey ? 0 : ex ? 1 : -1; // empty values always last, whatever the direction
      const nx = x instanceof Date ? x.getTime() : x; const ny = y instanceof Date ? y.getTime() : y;
      const d = typeof nx === 'number' && typeof ny === 'number' ? nx - ny : String(nx).localeCompare(String(ny), undefined, { numeric: true });
      return sort.dir === 'desc' ? -d : d;
    };
    const base = inTab.map((r, i) => [r, i]);
    const stable = (g) => g.sort((a, b) => cmp(a[0], b[0]) || a[1] - b[1]).map(p => p[0]);
    if (!ranked) return stable(base);
    return [...stable(base.filter(p => p[0].pinned)), ...stable(base.filter(p => !p[0].pinned))];
  }, [inTab, sort, ranked, cols]);
  const idx = new Map(ordered.map((r, i) => [r[rowKey], i]));

  // Tab counts follow the search; a filter combination that matches nothing shows 0 everywhere (Figma "Filter combination with no matches").
  // NV-U3b (owner Dec 10): every tab stays visible and clickable with its count, 0 included, during a search too (no disabling every tab
  // when a search finds nothing, no hiding 0-count tabs while it has results); a 0 tab opens the table's "No results" state.
  const noFilterMatch = anyFilter && filtered.length === 0 && searched.length > 0;
  const noSearchMatch = !!applied && searched.length === 0;
  const tabItems = filterTabs ? filterTabs.items.map(it => {
    const n = noFilterMatch || noSearchMatch ? 0 : searched.filter(r => !it.match || it.match(r)).length;
    return { ...it, count: n };
  }) : null;
  React.useEffect(() => { if (tabItems && !tabItems.some(t => t.value === tab)) setTab(tabItems[0].value); });

  // ── sort cycle mapped onto the kit Table's asc → desc → off cycle ──
  const onSortChange = proposal => {
    let next;
    if (proposal && (!sort || proposal.key !== sort.key)) next = { key: proposal.key, dir: 'desc' }; // first click: newest / highest first
    else if (proposal && proposal.dir === 'desc') next = ranked ? null : { key: sort.key, dir: 'desc' }; // was asc
    else next = { key: sort.key, dir: 'asc' }; // was desc
    setSort(next);
  };

  // ── rows: pin, rank, rename ──
  const update = fn => setData(fn(data));
  const togglePin = r => update(d => {
    const rest = d.filter(x => x[rowKey] !== r[rowKey]);
    if (r.pinned) { const firstUnpinned = rest.findIndex(x => !x.pinned); const at = firstUnpinned < 0 ? rest.length : firstUnpinned; rest.splice(at, 0, { ...r, pinned: false }); return rest; }
    const lastPinned = rest.reduce((a, x, i) => (x.pinned ? i : a), -1); rest.splice(lastPinned + 1, 0, { ...r, pinned: true }); return rest; // new pins join the bottom of the pinned group
  });
  const commitRename = () => {
    if (!editing) return; const name = editing.value.trim(); const row = data.find(r => r[rowKey] === editing.id); const nameCol = cols.find(c => c.name);
    if (!row || !nameCol) return setEditing(null);
    if (!name || name === ptText(row[nameCol.key])) return setEditing(null);
    if (data.some(r => r[rowKey] !== editing.id && String(ptText(r[nameCol.key])).toLowerCase() === name.toLowerCase())) {
      setEditing(e => ({ ...e, error: 'This name is already in use. Choose a different name.' })); return;
    }
    const prev = row[nameCol.key];
    update(d => d.map(r => (r[rowKey] === editing.id ? { ...r, [nameCol.key]: name } : r)));
    setEditing(null);
    onRename && onRename(row, name);
    IFS.toast && IFS.toast({ title: `Renamed to “${name}”`,
      secondaryAction: { label: 'Undo', iconLeft: 'arrow-back-up', onClick: () => setData(dd => dd.map(r => (r[rowKey] === row[rowKey] ? { ...r, [nameCol.key]: prev } : r))) } });
  };

  // ── drag to re-rank (ranked tables, no temporary sort) ──
  const canDrag = ranked && !sort && !applied && !anyFilter;
  const startRowDrag = (e, r) => {
    if (!canDrag) return; e.preventDefault(); e.stopPropagation();
    const contentRows = () => [...tableRef.current.querySelectorAll('.ifs-table__row--content')];
    const move = ev => {
      const els = contentRows(); let over = els.length;
      for (let k = 0; k < els.length; k++) { const b = els[k].getBoundingClientRect(); if (ev.clientY < b.top + b.height / 2) { over = k; break; } }
      const wrapTop = wrapRef.current.getBoundingClientRect().top;
      const ref = els[Math.min(over, els.length - 1)]; const b = ref ? ref.getBoundingClientRect() : { top: wrapTop, bottom: wrapTop };
      setDrag({ id: r[rowKey], over, y: (over < els.length ? b.top - 2 : b.bottom + 2) - wrapTop });
    };
    const up = () => {
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
      setDrag(d => {
        if (!d) return null;
        const from = ordered.findIndex(x => x[rowKey] === d.id);
        if (d.over !== from && d.over !== from + 1) {
          const list = [...ordered]; const [m] = list.splice(from, 1); const at = d.over > from ? d.over - 1 : d.over;
          const pinnedLeft = list.filter(x => x.pinned).length;
          const moved = { ...m, pinned: m.pinned ? at <= pinnedLeft : at < pinnedLeft }; // crossing the boundary pins / unpins
          list.splice(at, 0, moved);
          const others = data.filter(x => !idx.has(x[rowKey])); update(() => [...list, ...others]);
        }
        return null;
      });
    };
    setDrag({ id: r[rowKey], over: idx.get(r[rowKey]), y: null });
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', up);
  };

  // ── cells ──
  const nameCell = (c, r) => {
    const id = r[rowKey]; const label = ptText(r[c.key]);
    const isEdit = editing && editing.id === id;
    return (
      <span className="ifs-data-table__name">
        {ranked && <span className="ifs-data-table__lead">
          {canDrag && <span className="ifs-data-table__handle ifs-data-table__hover" role="button" tabIndex={-1} aria-label={`Drag ${label}`} onPointerDown={e => startRowDrag(e, r)} onClick={e => e.stopPropagation()}>
            <IFS.Icon name="system-drag-and-drop" size={16} /></span>}
          {/* Row pin (owner Dec 7): an icon toggle like FollowButton: always shown (never hover-only); pinned = chat-pin-filled */}
          <IFS.IconButton icon={r.pinned ? 'chat-pin-filled' : 'chat-pin'} type="ghost" size="s" label={r.pinned ? 'Unpin' : 'Pin'} aria-pressed={!!r.pinned}
            tooltip={r.pinned ? 'Unpin' : 'Pin to top'}
            className={ptCx('ifs-data-table__pin', 'ifs-icon-toggle', r.pinned && 'is-pinned')} onClick={e => { e.stopPropagation(); togglePin(r); }} />
        </span>}
        {r.icon && <IFS.Icon name={r.icon} size={16} className="ifs-data-table__icon" />}
        {isEdit ? (
          <span className="ifs-data-table__edit" onClick={e => e.stopPropagation()}>
            <IFS.TextField size="m" autoFocus value={editing.value} error={editing.error} aria-label="Name"
              onChange={v => setEditing(ed => ({ ...ed, value: typeof v === 'string' ? v : v.target.value, error: null }))}
              onKeyDown={e => { if (e.key === 'Enter') commitRename(); if (e.key === 'Escape') { e.preventDefault() /* A11Y M1 */; setEditing(null); } }} onBlur={commitRename} />
          </span>
        ) : (
          <span className="ifs-data-table__stack" onDoubleClick={onRename ? e => { e.stopPropagation(); clearTimeout(clickTimer.current); setEditing({ id, value: String(label), error: null }); } : undefined}>
            <TruncatedText mode={c.truncate || 'end'}>{label}</TruncatedText>
            {c.code && <span className="ifs-data-table__code">{c.code(r)}</span>}
          </span>
        )}
      </span>
    );
  };
  const tableCols = shownCols.map(c => {
    const fk = filterKind(c);
    const sortable = c.sortable !== false && (kindOf(c) === 'date' || kindOf(c) === 'number');
    const out = { ...c, sortable, sortValue: r => (sort && sort.dir === 'desc' ? -1 : 1) * idx.get(r[rowKey]) };
    if (c.name) { out.render = r => nameCell(c, r); out.type = 'custom'; out.primary = true; }
    else if (added[c.key]) out.render = () => <IFS.Skeleton width="60%" height={12} />;
    if (fk) out.filter = { applied: activeFilterCount(c.key) > 0, onClick: e => {
      e.stopPropagation(); const b = e.currentTarget.getBoundingClientRect(); const w = wrapRef.current.getBoundingClientRect();
      setOpenFilter(o => (o && o.key === c.key ? null : { key: c.key, /* ltr: column filter placed from getBoundingClientRect */ left: Math.min(b.left - w.left - 12, w.width - 244), top: b.bottom - w.top + 8 }));
    } };
    if (c.name && ranked) { out.title = <span className="ifs-data-table__name-th">{c.title}</span>; if (out.filterLabel == null && typeof c.title === 'string') out.filterLabel = c.title; }
    return out;
  });
  const hasActions = !!(onPreview || rowActions || follow);
  if (hasActions) tableCols.push({ key: '__actions', title: '', width: follow && !onPreview && !rowActions ? 48 : 76, align: 'end', type: 'custom', render: r => (
    <span className="ifs-data-table__actions" onClick={e => e.stopPropagation()}>
      {onPreview && <IFS.IconButton icon={'eye-opened'} type="ghost" size="s" label="Open preview"
        className={previewId === r[rowKey] ? undefined : 'ifs-data-table__hover'} data-state={previewId === r[rowKey] ? 'hover' : undefined} onClick={() => onPreview(r)} />}
      {rowActions && <span className="ifs-data-table__hover"><IFS.Menu more label="Row actions" items={rowActions(r, { rename: () => setEditing({ id: r[rowKey], value: String(ptText(r[(cols.find(x => x.name) || {}).key])), error: null }) })} /></span>}
      {follow && <FollowButton defaultFollowing={!!r.following} />}
    </span>) });

  // ── progressive loading (single-table pages) ──
  const sentinel = React.useRef(null);
  React.useEffect(() => {
    if (!progressive || !sentinel.current || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting && visible < ordered.length && !loadingMore) { setLoadingMore(true); setTimeout(() => { setVisible(v => v + progressive.pageSize); setLoadingMore(false); }, 700); } });
    io.observe(sentinel.current); return () => io.disconnect();
  });
  const rowsShown = progressive ? ordered.slice(0, visible) : ordered;

  // ── row selection + batch bar (DD-A5) ──
  const dataIds = new Set(data.map(r => r[rowKey]));
  const selIds = selectable ? (selectedRaw || []).filter(id => dataIds.has(id)) : [];
  const selSet = new Set(selIds);
  const shownIds = rowsShown.map(r => r[rowKey]);
  const allShown = shownIds.length > 0 && shownIds.every(id => selSet.has(id));
  const someShown = !allShown && shownIds.some(id => selSet.has(id));
  const toggleRow = id => setSelected(selSet.has(id) ? selIds.filter(x => x !== id) : [...selIds, id]);
  const toggleAll = () => setSelected(allShown ? selIds.filter(id => !shownIds.includes(id)) : [...selIds, ...shownIds.filter(id => !selSet.has(id))]);
  const focusSelectAll = () => { const el = wrapRef.current && wrapRef.current.querySelector('.ifs-data-table__select-all input'); if (el) el.focus(); };
  const clearSelection = (refocus = true) => { setSelected([]); if (refocus) setTimeout(focusSelectAll, 0); }; // the bar goes away: focus moves to the select-all box
  const selCount = selIds.length;
  const lastCount = React.useRef(selCount);
  React.useEffect(() => { // politely, once per change (never at mount)
    if (lastCount.current === selCount) return;
    if (IFS.announce) IFS.announce(selCount ? `${selCount} selected` : 'Selection cleared');
    lastCount.current = selCount;
  }, [selCount]);
  const nameOf = r => { const c = cols.find(x => x.name) || cols[0] || {}; return String(ptText(r[c.key]) || r[rowKey]); };
  const selectCol = selectable && {
    key: '__select', type: 'select', width: 48 /* layout geometry: the 16 box + the cell's table-x padding */, sortable: false,
    title: <span className="ifs-data-table__select ifs-data-table__select-all">
      <IFS.Checkbox checked={allShown} indeterminate={someShown} disabled={!shownIds.length} onChange={toggleAll} aria-label="Select all rows" /></span>,
    render: r => <span className="ifs-data-table__select" onClick={e => e.stopPropagation()} onKeyDown={e => e.stopPropagation()}>
      <IFS.Checkbox checked={selSet.has(r[rowKey])} onChange={() => toggleRow(r[rowKey])} aria-label={`Select ${nameOf(r)}`} /></span>,
  };
  const batchList = [...batchActions.filter(a => !a.danger), ...batchActions.filter(a => a.danger)]; // destructive last (rule 14.9)
  const primaryAt = batchList.findIndex(a => a.primary); // one Primary at most (rule 14.2)
  const batchBar = selectable && selCount > 0 && (
    <div className="ifs-table-toolbar ifs-data-table__batch" role="group" aria-label="Batch actions"
      onKeyDown={e => { if (e.key === 'Escape') { e.preventDefault(); clearSelection(); } }}>
      <span className="ifs-data-table__batch-count">{selCount} selected</span>
      <div className="ifs-table-toolbar__stack">
        {batchList.map((a, i) => <IFS.Button key={a.label} type={i === primaryAt ? 'primary' : 'secondary'} size="s" iconLeft={a.icon}
          onClick={() => a.onClick && a.onClick(selIds, { clear: () => clearSelection() })}>{a.label}</IFS.Button>)}
        {batchList.length > 0 && <span className="ifs-table-toolbar__divider" role="separator" aria-orientation="vertical" />}
        <IFS.Button type="ghost" size="s" aria-label="Cancel selection" onClick={() => clearSelection()}>Cancel</IFS.Button>
      </div>
    </div>
  );

  const filterCol = openFilter && colOf(openFilter.key);
  const filterPanel = filterCol && (() => {
    const k = filterCol.key; const fk = filterKind(filterCol); const f = filters[k] || {};
    const allPresent = new Map(); data.forEach(r => chipVals(filterCol, r).forEach(v => { if (v != null && v !== '') allPresent.set(String(v), v); }));
    let options = filterCol.filterOptions || [...allPresent.values()].map(v => ({ value: v, label: String(v) }));
    // default options are the values present in the table's rows (Figma: statuses / creators with zero items are not shown)
    options = options.slice(0, filterCol.maxChips || 8); // a small categorical set; smart search covers the rest
    const nums = data.map(r => Number(valOf(filterCol, r))).filter(n => !isNaN(n));
    const presets = [{ value: '7d', label: 'Last 7 days' }, { value: '30d', label: 'Last 30 days' }, { value: '90d', label: 'Last 90 days' }, { value: 'this-year', label: 'This year' }];
    return (
      <div ref={filterRef} className="ifs-data-table__filter-pop" style={{ /* ltr: column filter placed from getBoundingClientRect */ left: Math.max(0, openFilter.left), top: openFilter.top }}>
        <ColumnFilter title="Filter"
          options={fk === 'range' ? [] : fk === 'presets' ? (filterCol.filterOptions || presets) : options}
          multiple={fk !== 'presets'} value={f.values || []} onChange={v => setFilter(k, { values: v })}
          search={fk === 'search-chips' ? { placeholder: filterCol.searchPlaceholder || 'Search by name or role' } : undefined}
          period={fk === 'presets' || fk === 'chips+period' ? { value: f.period || null, onChange: p => setFilter(k, { period: p }) } : undefined}
          range={fk === 'range' ? { value: f.range || { from: null, to: null }, onChange: v => setFilter(k, { range: v }), step: filterCol.step || 1,
            min: nums.length ? Math.min(...nums) : undefined, max: nums.length ? Math.max(...nums) : undefined } : undefined}
          onClearAll={() => setFilters(fs => ({ ...fs, [k]: {} }))} />
      </div>
    );
  })();

  const clearFilters = () => { setFilters({}); setOpenFilter(null); };
  const tabsNode = filterTabs && (filterTabs.variant === 'tabs'
    ? <IFS.Tabs items={tabItems.map(t => ({ value: t.value, label: t.label, count: t.count, disabled: t.disabled }))} value={tab} onChange={setTab} aria-label="Filter rows" />
    : <span className="ifs-table-card__filter">
        <IFS.SegmentedControl size="m" narrowSelect={false} /* builds its own narrow Select below */ className="ifs-table-card__filter-wide" options={tabItems.map(t => ({ value: t.value, label: t.label, counter: t.count, disabled: t.disabled }))} value={tab} onChange={setTab} aria-label="Filter rows" />
        {/* Below 600 the segmented control with counts doesn't fit (A11Y H8, decided Nov 26): the same choice as a Select (Carbon / Material) */}
        <IFS.Select size="m" clearable={false} className="ifs-table-card__filter-narrow" aria-label="Filter rows" value={tab} onChange={v => setTab(v)}
          options={tabItems.map(t => ({ value: t.value, label: t.count != null ? `${t.label} (${t.count})` : t.label, disabled: t.disabled }))} />
      </span>);
  const searchNode = search && <SmartSearch placeholder={search.placeholder} suggestions={search.suggestions} value={query}
    onChange={v => { setQuery(v); if (!v) setApplied(''); }} onSubmit={runSearch} onClear={() => runSearch('')} />;
  const toolbar = (tabsNode || searchNode || configurable) && <TableToolbar filter={tabsNode} search={searchNode} onConfigure={configurable && !toolbarOutside ? () => setSettingsOpen(true) : undefined} />;

  let body;
  if (loading) body = <IFS.Table columns={(selectCol ? [{ ...selectCol, title: '' }, ...tableCols] : tableCols).map(c => ({ ...c, filter: undefined }))} rows={[]} loading rowKey={rowKey} />; /* DD-13: Table draws the skeleton cells */
  else if (searching) body = <div className="ifs-data-table__searching" role="status">Searching…</div>;
  else if (noSearchMatch) body = <IFS.RegionState cause="no-results-similar" heading={`No results for “${applied}”`} body="You might be looking for" suggestions={search.noResults || []}
    onSuggestion={l => runSearch(l)} />;
  else body = (
    <div className="ifs-data-table__table" ref={tableRef}>
      <IFS.Table columns={selectCol ? [selectCol, ...tableCols] : tableCols} rows={rowsShown} rowKey={rowKey} sort={sort} onSortChange={onSortChange} selectedId={previewId}
        rowProps={drag || selCount ? r => ({ className: ptCx(drag && r[rowKey] === drag.id && 'ifs-data-table__row--dragged', selSet.has(r[rowKey]) && 'ifs-data-table__row--checked') }) : undefined}
        onRowClick={onOpen ? r => { if (editing) return; clearTimeout(clickTimer.current); clickTimer.current = setTimeout(() => onOpen(r), 220); } : undefined} />
      {noFilterMatch && <div className="ifs-data-table__empty"><IFS.RegionState cause="no-results" heading="No matches for these filters" body="Try a different term, or clear filters to see everything."
        primaryAction={{ label: 'Clear filters', type: 'secondary', onClick: clearFilters }} /></div>}
      {!noFilterMatch && ordered.length === 0 && (applied || anyFilter) && filtered.length > 0
        ? <div className="ifs-data-table__empty"><IFS.RegionState cause="no-results" heading={applied ? `No results for “${applied}”` : 'No results'} body="Try another tab." /></div> /* NV-U3b: a 0 tab during a search or filter */
        : !noFilterMatch && ordered.length === 0 && <div className="ifs-data-table__empty"><IFS.RegionState cause="empty-container" heading={emptyText || 'No items yet'} /></div>}
      {progressive && visible < ordered.length && <div ref={sentinel}>{loadingMore && <IFS.InlineLoading>Loading more…</IFS.InlineLoading>}</div>}
    </div>
  );

  const capped = fixedHeight && !expanded;
  const card = (
    <section className={ptCx('ifs-table-card', 'ifs-data-table', ranked && 'ifs-data-table--ranked', selectable && 'ifs-data-table--selectable', drag && 'ifs-data-table--dragging', capped && 'ifs-data-table--capped', className)}
      style={{ ...(capped ? { maxHeight } : null), ...style }} ref={wrapRef} aria-label={typeof title === 'string' ? title : undefined}>
      {title && <div className="ifs-data-table__header">
        <button type="button" className="ifs-data-table__title" aria-expanded={!collapsed} onClick={collapsible ? () => setCollapsed(!collapsed) : undefined} disabled={!collapsible}>
          {collapsible && <IFS.Icon name={collapsed ? 'arrow-caret-down-filled' : 'arrow-caret-up-filled'} size={16} />}{title}</button>
        {headerAction}
      </div>}
      {!collapsed && <>
        {batchBar || (!toolbarOutside && !pageTop && toolbar)}{/* DD-A5: the batch bar takes the toolbar's place while rows are selected */}
        <div className="ifs-data-table__scroll">{body}</div>
        {drag && drag.y != null && <IFS.DropIndicator style={{ position: 'absolute', insetInlineStart: 'var(--space-table-x)', insetInlineEnd: 'var(--space-table-x)', top: drag.y }} />}        {fixedHeight && ordered.length > 0 && !searching && <div className="ifs-data-table__more">
          <IFS.Button type="ghost" size="s" iconRight={expanded ? 'arrow-caret-up-filled' : 'arrow-caret-down-filled'} onClick={() => setExpanded(!expanded)}>{expanded ? 'Show less' : 'Show more'}</IFS.Button>
        </div>}
        {filterPanel}
      </>}
    </section>
  );
  const settings = configurable && (
    <IFS.Drawer open={settingsOpen} onOpenChange={setSettingsOpen} title="Columns" collapsible={false} overlay="base" className="ifs-data-table__drawer"
      subtitle="Add, reorder, or hide columns.">
      <ColumnSettings columns={cols.filter(c => c.key)} onChange={setCols} suggestions={(configurable.suggestions || []).filter(s => !cols.some(c => c.key === s.key))}
        onAdd={s => { setCols(cs => [...cs, { ...s }]); setAdded(a => ({ ...a, [s.key]: true })); setTimeout(() => setAdded(a => ({ ...a, [s.key]: false })), 1400); }} />
    </IFS.Drawer>
  );
  if (pageTop) {
    const configureNode = configurable && <IFS.IconButton icon="system-filter-settings" type="tertiary" size="s" label="Table configuration" onClick={() => setSettingsOpen(true)} />;
    return <div className="ifs-data-table-page"><IFS.PageHeader {...pageTop} tabs={tabsNode || undefined}
      search={configureNode ? <div className="ifs-table-toolbar__stack">{searchNode}<span className="ifs-table-toolbar__divider" role="separator" aria-orientation="vertical" />{configureNode}</div> : searchNode || undefined} />{card}{settings}</div>;
  }
  if (toolbarOutside) return <div className="ifs-data-table-page">{toolbar && React.cloneElement(toolbar, { onConfigure: configurable ? () => setSettingsOpen(true) : undefined })}{card}{settings}</div>;
  return <>{card}{settings}</>;
}

Object.assign(IFS, { SmartSearch, SearchModal, SearchCard, FollowButton, ColumnFilter, FilterPanel, CollaborationBadge, TruncatedText, TableToolbar, ColumnSettings, RecordPreview, DataTable });
export { SmartSearch, SearchModal, SearchCard, FollowButton, ColumnFilter, FilterPanel, CollaborationBadge, TruncatedText, TableToolbar, ColumnSettings, RecordPreview, DataTable };
