import React from 'react';
import { createPortal } from 'react-dom';
import { IFS } from './registry.js';
// Selection family.
const { useState, useRef, useEffect, useLayoutEffect, useMemo } = React;
const cx = (...a) => IFS.cx(...a);
let uid = 0;
// Fields you can type in (Combobox, a typeable DatePicker, TimePicker, searchable MultiSelect) show the focus ring on any focus, a click
// included, as TextField and as browsers treat text inputs (owner Dec 8, rule 7.3). useKbdFocus only tells the searchable MultiSelect that
// focus came by keyboard, for its value tooltip (SC-1, SC-7, SC-8): Tab = keyboard, a pointer press = mouse.
let selKeyboard = false;
if (typeof document !== 'undefined') {
  document.addEventListener('keydown', e => { if (e.key === 'Tab') selKeyboard = true; }, true);
  document.addEventListener('pointerdown', () => { selKeyboard = false; }, true);
}
function useKbdFocus(onFocus, onBlur) {
  const [kbd, setKbd] = useState(false);
  return [kbd, e => { setKbd(selKeyboard); onFocus && onFocus(e); }, e => { setKbd(false); onBlur && onBlur(e); }];
}
const useUid = (p) => { const r = useRef(null); if (r.current == null) r.current = `${p}-${++uid}`; return r.current; };

// Controlled + uncontrolled value in one hook.
function useControlled(prop, def, onChange) {
  const [inner, setInner] = useState(def);
  const controlled = prop !== undefined;
  const set = (v, ...more) => { if (!controlled) setInner(v); if (onChange) onChange(v, ...more); };
  return [controlled ? prop : inner, set];
}
// Open lists and the date popover render at the end of <body>, fixed to their field, so a scrolling parent
// (a modal body, a drawer, a table card) can't clip them. `floatRef` must be passed to useOutside with the root.
// z-index: the toast layer, because a list opened inside a modal (z-modal 600) must sit above it.
function Floating({ anchorRef, floatRef, position = 'down', matchWidth = true, align = 'start', flip = false, leaving, children }) {
  const [pos, setPos] = useState(null);
  useLayoutEffect(() => {
    const calc = () => {
      const a = anchorRef.current; if (!a) return;
      const r = a.getBoundingClientRect(), gap = 4; // --space-100
      const fh = floatRef && floatRef.current ? floatRef.current.offsetHeight : 0;
      let up = position === 'up';
      if (flip && fh) { if (!up && r.bottom + gap + fh > window.innerHeight && r.top - gap - fh >= 0) up = true; else if (up && r.top - gap - fh < 0) up = false; }
      const vw = document.documentElement.clientWidth;
      // Keep the list inside the window (audit final M12): shift it back from the edge it would cross, 8 from the window edge.
      const fw = !matchWidth && floatRef && floatRef.current ? floatRef.current.offsetWidth : 0, edge = 8;
      const left = Math.max(edge, Math.min(r.left, vw - fw - edge)), right = Math.max(edge, Math.min(vw - r.right, vw - fw - edge));
      setPos({ ...(align === 'end' ? { /* ltr: popover placed from getBoundingClientRect */ right: fw ? right : vw - r.right } : { left: fw ? left : r.left }), ...(matchWidth ? { width: r.width } : {}),
        ...(up ? { bottom: window.innerHeight - r.top + gap } : { top: r.bottom + gap }) });
    };
    calc();
    window.addEventListener('scroll', calc, true); window.addEventListener('resize', calc);
    return () => { window.removeEventListener('scroll', calc, true); window.removeEventListener('resize', calc); };
  }, [position, matchWidth, align, flip]);
  return createPortal(
    <div ref={floatRef} className={IFS.cx('ifs-floating', leaving && 'is-leaving')} style={{ position: 'fixed', zIndex: 'var(--z-index-popover)' /* C2: select lists sit with popovers */, ...(pos || { visibility: 'hidden' }) }}>
      {children}
    </div>, document.body);
}

// Close when clicking outside any of `refs`.
function useOutside(active, refs, onOutside) {
  useEffect(() => {
    if (!active) return;
    const h = e => { if (!refs.some(r => r.current && r.current.contains(e.target))) onOutside(); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [active]);
}
const norm = o => (o && typeof o === 'object') ? (o.divider || o.title != null ? { ...o, disabled: true } : o) : { value: o, label: String(o) };
// 3-E (owner Dec 8): the shared list puts a divider before every group title but the first (Menu, Select, MultiSelect, Combobox).
const groupDividers = list => list.flatMap((it, i) => (it && it.title != null && i > 0 && !(list[i - 1] && list[i - 1].divider) ? [{ divider: true, disabled: true }, it] : [it]));

// Field shell for the select family (audit final H1, rules 8.46 / 14.4 / 9.19): at size m / l a `label` is drawn above the control
// (with the * marker when required) and names it; a description, or an error / warning message in its place (IFS.fieldMessage: error
// wins; 2-C warning, owner Dec 8), sits below and is linked with aria-describedby (m / l / xl; the quiet variant shows only an error message,
// with its icon). xl keeps its label prefix and quiet its label text. Without a shell the control renders as before.
function useSelectField({ size, label, description, error, warning, required, disabled, ariaLabel, labelledBy, focus, className, style, name = 'Select' }) {
  const labelId = useUid('ifs-select-label'), descId = useUid('ifs-select-desc');
  const { msg, tone } = IFS.fieldMessage({ error, warning, description, name });
  const showLabel = (size === 'm' || size === 'l') && label != null;
  // quiet draws no description, but an error message always shows, with the error icon (final check A11Y H7, IS-6: never colour alone)
  const showDesc = size !== 'quiet' ? msg != null : tone === 'error' && msg != null;
  const shell = showLabel || showDesc;
  useEffect(() => {
    if (label == null && !ariaLabel && !labelledBy && typeof console !== 'undefined')
      console.warn('IFS select family: give the field a `label` (or aria-label / aria-labelledby) so it has a name (WCAG 4.1.2, rule 8.46).');
  }, []);
  const aria = {
    ...(showLabel && !ariaLabel && !labelledBy ? { 'aria-labelledby': labelId } : { 'aria-label': ariaLabel || (labelledBy ? undefined : label) }),
    ...(labelledBy ? { 'aria-labelledby': labelledBy } : {}),
    ...(showDesc ? { 'aria-describedby': descId } : {}),
  };
  const wrap = root => !shell ? root : (
    <div className={cx('ifs-field', 'ifs-field--select', `ifs-field--${size === 'xl' ? 'l' : size === 'quiet' ? 'm' : size}`, error && 'ifs-field--error', disabled && 'ifs-field--disabled', className)} style={style}>
      {showLabel && <div className="ifs-field__title"><span className="ifs-field__label" id={labelId} onClick={focus}>{label}{required && <IFS.RequiredMark />}</span></div>}
      {root}
      {showDesc && <p className={cx('ifs-field__desc', tone === 'warning' && 'ifs-field__desc--warning')} id={descId}>{tone === 'error' && <IFS.FieldErrorIcon />}{tone === 'warning' && <IFS.FieldWarningIcon />}{msg}</p>}
    </div>);
  return { aria, wrap, rootClass: shell ? undefined : className, rootStyle: shell ? undefined : style };
}

// 3-D + Select vs menu button (owner Dec 8): the old size s is not a size but Select's quiet variant (variant="quiet", the text-style look,
// at the M height); sizes m | l | xl set the field height. size="s" still works for one release (2.0.9) as an alias, with one console warning.
let selectWarnedS = false;
function useQuiet(size, variant, name) {
  const quiet = variant === 'quiet' || size === 's';
  useEffect(() => {
    if (size === 's' && !selectWarnedS && typeof console !== 'undefined') {
      selectWarnedS = true;
      console.warn(`IFS.${name}: size="s" is deprecated (2.0.9); use variant="quiet" (owner Dec 8: the quiet look is a variant, sizes set the field height). The alias goes in the next release.`);
    }
  }, [size]);
  return { quiet, sz: quiet ? 'quiet' : size };
}

// Trigger shared by Select, MultiSelect, Combobox and DatePicker.
// Figma: single-select-atom (789:18085) / multiple-select-atom (3200:7897). Sizes m (32) | l (40) | xl (44, with label prefix); quiet (32, text-only, the variant).
// required: the * marker after a visible label (xl prefix, quiet label text); the control itself carries aria-required (rule 14.4).
// readOnly: the quiet box (2-A, owner Dec 7; selection.css), no caret; still focusable.
// showClear (2.0.11, SC-11): show ✕ even when nothing is picked (the Combobox with a typed query). flag: the picked option's country flag (SC-6).
function Trigger({ size, label, placeholder, filled, children, iconLeft, isOpen, loading, error, disabled, readOnly, clearable, onClear, showClear, state, triggerRef, input, required, flag, ...rest }) {
  const mark = required ? <IFS.RequiredMark /> : null;
  const forcedOpen = state === 'open';
  return (
    <div ref={triggerRef} tabIndex={input || disabled ? -1 : 0} aria-disabled={disabled || undefined} data-state={state}
      className={cx('ifs-select__trigger', (isOpen || forcedOpen) && 'is-open', filled && 'is-filled', error && 'is-error', loading && 'is-loading', disabled && 'is-disabled', readOnly && !disabled && 'is-readonly')} {...rest}>
      {size === 'xl' && label && <span className="ifs-select__label">{label}{mark}</span>}
      <span className="ifs-select__field">
        {iconLeft && <IFS.Icon name={iconLeft} size={12} className="ifs-select__icon" />}
        {flag && filled && IFS.Flag && <IFS.Flag code={typeof flag === 'string' && !flag.includes('<') ? flag : undefined} flag={typeof flag === 'string' && flag.includes('<') ? flag : undefined} />}
        {input || (filled
          ? (typeof children === 'string' ? <span className="ifs-select__value">{children}</span> : children) /* SC-1: a cut-off value shows in IFS.Tooltip (SelectBase), not a native title */
          : <span className="ifs-select__value is-placeholder">{size === 'quiet' && label ? <>{label}{mark}</> : placeholder}</span>)}
        {loading
          ? <IFS.Icon name="system-loader" size={12} className="ifs-select__loader" />
          : <>
            {clearable && (filled || showClear) && !disabled && (
              <IFS.IconButton icon="system-close" type="ghost" size="s" label="Clear" tabIndex={-1} className="ifs-select__clear"
                onMouseDown={e => e.preventDefault()} onClick={e => { e.stopPropagation(); onClear(); }} />)}
            <IFS.Icon name={isOpen || forcedOpen ? 'arrow-caret-up-filled' : 'arrow-caret-down-filled'} size={16} className="ifs-select__caret" /* 16 like other control icons (Nov 19, was 12) */ />
          </>}
      </span>
    </div>
  );
}

// Figma: single-select-list-atom (153:61939) / multiple-select-list-atom (3273:32692) inside the list molecules.
// 2.0.11 (Figma spec check): a cut-off option name shows in IFS.Tooltip on hover and on the keyboard-active option (SC-2, owner Dec 8: beside
// the list on its end side when there is room, so it covers no rows, else below / above; hoverable like every kit tooltip, WCAG 1.4.13); loadingRows = skeleton rows for options still loading (SC-5);
// option slots (SC-6): flag (country code or flag SVG), suffix (suggest text, text soft), status (indicator dot warning|danger|success|info, with
// statusLabel for screen readers), shortcut, iconRight.
function OptionList({ id, opts, isSelected, active, onPick, multi, listPosition, listSize, listTitle, listRef, empty, loadingRows = 0 }) {
  const [tipIdx, setTipIdx] = useState(-1);
  const [, setListMounted] = useState(false);
  useEffect(() => { setListMounted(true); }, []); // render once more after the rows exist, so a keyboard open shows the active option's tooltip at once
  const tipTimer = useRef(), hideTimer = useRef();
  useEffect(() => () => { clearTimeout(tipTimer.current); clearTimeout(hideTimer.current); }, []);
  const tipGrace = () => IFS.motionMs('--motion-duration-100', 100);
  const hideTip = () => { clearTimeout(hideTimer.current); hideTimer.current = setTimeout(() => setTipIdx(-1), tipGrace()); };
  const tipAt = tipIdx >= 0 ? tipIdx : active;
  const tipOpt = tipAt >= 0 ? opts[tipAt] : null;
  const labelEl = () => (listRef && listRef.current && tipAt >= 0 ? listRef.current.querySelector(`[data-index="${tipAt}"] .ifs-select__option-label`) : null);
  const skRows = loadingRows === true ? 3 : Number(loadingRows) || 0;
  return (
    <div ref={listRef} id={id} role="listbox" aria-multiselectable={multi || undefined} aria-busy={skRows > 0 || undefined}
      className={cx('ifs-select__list', `ifs-select__list--${listPosition}`, `ifs-select__list--${listSize}`)}
      onMouseDown={e => e.preventDefault()}>
      {listTitle && <div className="ifs-select__list-title" role="presentation">{listTitle}</div>}
      {opts.length === 0 && empty}
      {opts.map((o, i) => {
        if (o.divider) return <div key={`d${i}`} role="separator" className="ifs-select__divider" />;
        if (o.title != null) return <div key={`t${i}`} role="presentation" className="ifs-select__list-title">{o.title}
          {o.counter != null && IFS.Counter && <IFS.Counter className="ifs-select__list-count">{o.counter}</IFS.Counter>}</div>;
        const sel = !o.action && isSelected(o);
        return (
          <div key={o.action ? `a${i}` : String(o.value)} id={`${id}-${i}`} data-index={i} role="option" aria-selected={o.action ? undefined : sel} aria-disabled={o.disabled || undefined}
            className={cx('ifs-select__option', sel && 'is-selected', i === active && 'is-active', o.disabled && 'is-disabled', o.action && 'ifs-select__option--action', o.danger && 'is-danger', o.description && 'has-description')}
            onClick={() => !o.disabled && onPick(o)}
            onMouseEnter={() => { clearTimeout(tipTimer.current); if (i === tipIdx) clearTimeout(hideTimer.current); tipTimer.current = setTimeout(() => { clearTimeout(hideTimer.current); setTipIdx(i); }, IFS.motionMs('--motion-duration-300', 300)); }}
            onMouseLeave={() => { clearTimeout(tipTimer.current); hideTip(); }}>
            {multi && !o.action && <span className="ifs-select__check" aria-hidden="true">{sel && <IFS.Icon name="system-check" size={12} />}</span>}
            {o.icon && <IFS.Icon name={o.icon} size={listSize === 'l' ? 16 : 12} />}
            {o.flag && IFS.Flag && <IFS.Flag code={!String(o.flag).includes('<') ? o.flag : undefined} flag={String(o.flag).includes('<') ? o.flag : undefined} />}
            {o.description
              ? <span className="ifs-select__option-text"><span className="ifs-select__option-label">{o.label}</span><span className="ifs-select__option-desc">{o.description}</span></span>
              : <span className="ifs-select__option-label">{o.label}</span>}
            {o.suffix != null && <span className="ifs-select__option-suffix">{o.suffix}</span>}
            {o.status && <span className={cx('ifs-chip__indicator', `ifs-chip__indicator--${o.status}`, 'ifs-select__option-status')} aria-hidden={o.statusLabel ? undefined : true}
              role={o.statusLabel ? 'img' : undefined} aria-label={o.statusLabel} />}
            {o.shortcut && <span className="ifs-select__option-shortcut">{o.shortcut}</span>}
            {o.iconRight && <IFS.Icon name={o.iconRight} size={listSize === 'l' ? 16 : 12} className="ifs-select__option-end" />}
            {!multi && sel && <IFS.Icon name="system-check" size={12} className="ifs-select__option-check" />}
          </div>
        );
      })}
      {Array.from({ length: skRows }, (_, k) => (
        <div key={`sk${k}`} className="ifs-select__option ifs-select__option--loading" aria-hidden="true">
          <IFS.Skeleton width={['70%', '55%', '80%'][k % 3]} height="0.75rem" />
        </div>))}
      {IFS.Tooltip && <IFS.Tooltip anchor={labelEl} type="top" /* owner Dec 10 (FB-U1): the list fallback keeps below, then above (rule 14.11) */ listen={false} escape={false} content={tipOpt && tipOpt.label} active={!!tipOpt && !tipOpt.divider && tipOpt.title == null}
        when={el => IFS.isTruncated(el)} beside={() => listRef && listRef.current}
        onBubbleHover={on => { if (on) clearTimeout(hideTimer.current); else hideTip(); }} />}
    </div>
  );
}

// Tags in the multiple-select trigger (badge-atom Color=White, Size=M (24)): as many as fit (max `max`), then "+N".
// 2.0.11 (SC-7): "+N" shows the hidden names in IFS.Tooltip, one per line, on hover and while the field has keyboard focus (`active`);
// the field stays the only tab stop (rule 9.7).
function Tags({ items, max, active, listOpen }) { // listOpen: the field's list is open, so the value tooltips stay away from it
  const plusRef = useRef(null);
  const boxRef = useRef(null), measRef = useRef(null);
  const [fit, setFit] = useState(Math.min(max, items.length));
  const key = items.map(o => o.label).join('\u0000');
  useLayoutEffect(() => {
    const box = boxRef.current, meas = measRef.current;
    if (!box || !meas) return;
    const calc = () => {
      const kids = [...meas.children], gap = 4, avail = box.clientWidth;
      const plus = kids[kids.length - 1].offsetWidth, widths = kids.slice(0, -1).map(k => k.offsetWidth);
      let k = Math.min(max, widths.length);
      const need = n => widths.slice(0, n).reduce((a, w) => a + w + gap, 0) + (n < items.length ? plus : -gap);
      while (k > 1 && need(k) > avail) k--;
      setFit(k);
    };
    calc();
    const ro = window.ResizeObserver ? new ResizeObserver(calc) : null;
    ro && ro.observe(box);
    return () => ro && ro.disconnect();
  }, [key, max]);
  const shown = items.slice(0, fit), rest = items.slice(fit);
  const tagRefs = useRef([]);
  return (
    <span className="ifs-select__tags" ref={boxRef}>
      {shown.map((o, i) => <span key={String(o.value)} ref={el => (tagRefs.current[i] = el)} className="ifs-select__tag ifs-select__tag--shrink">
        <span className="ifs-select__tag-label">{o.label}</span>
        {IFS.Tooltip && <IFS.Tooltip anchor={() => tagRefs.current[i]} content={o.label}
          when={el => !listOpen && IFS.isTruncated(el && el.querySelector('.ifs-select__tag-label'))} /* a long tag ends in … and names itself on hover (SC-1 tooltip) */ />}
      </span>)}
      {rest.length > 0 && <span ref={plusRef} className="ifs-select__tag">+{rest.length}</span>}
      {rest.length > 0 && IFS.Tooltip && <IFS.Tooltip anchor={plusRef} active={active} when={() => !listOpen} content={<span className="ifs-tooltip__lines">{rest.map(o => <span key={String(o.value)}>{o.label}</span>)}</span>} />}
      <span className="ifs-select__tags-measure" ref={measRef} aria-hidden="true">
        {items.slice(0, max).map(o => <span key={String(o.value)} className="ifs-select__tag">{o.label}</span>)}
        <span className="ifs-select__tag">+{items.length}</span>
      </span>
    </span>
  );
}

// Keyboard + open state shared by the dropdowns.
// Typeahead (3-G, owner Dec 9; WAI-ARIA APG menu and listbox): a printable key moves to the next enabled item whose label starts with what was
// typed; keys typed within 500 ms build a word ("pl" → "Plan"); the same letter again cycles through the items that start with it. Group titles,
// dividers and disabled items are skipped. Shared by Menu and the Select / MultiSelect lists. Returns the item index or -1.
const isTypeKey = e => e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey;
function useTypeahead() {
  const buf = useRef(''), at = useRef(0);
  return (key, labels, current) => {
    const now = Date.now();
    buf.current = now - at.current < 500 ? buf.current + key.toLowerCase() : key.toLowerCase();
    at.current = now;
    const same = buf.current.split('').every(c => c === buf.current[0]);
    const q = same ? buf.current[0] : buf.current;
    const n = labels.length, start = same || current < 0 ? current + 1 : current;
    for (let k = 0; k < n; k++) { const i = (((start + k) % n) + n) % n; const l = labels[i]; if (l != null && l.toLowerCase().startsWith(q)) return i; }
    return -1;
  };
}
const labelText = o => (o == null || o.disabled || o.divider || o.title != null ? null : typeof o.label === 'string' || typeof o.label === 'number' ? String(o.label).trim() : null);
function useDropdown({ open, defaultOpen, onOpenChange, disabled, opts, firstIndex }) {
  const [isOpen, setOpenRaw] = useControlled(open, defaultOpen, onOpenChange);
  const [active, setActive] = useState(-1);
  const [scrollTo, setScrollTo] = useState(-1); // the row to show on open; a pointer open shows it without making it active (no ring, rule 7.3)
  const setOpen = v => { if (disabled && v) return; if (v !== isOpen) setOpenRaw(v); if (!v) { setActive(-1); setScrollTo(-1); } };
  const move = (from, dir) => {
    const n = opts.length; if (!n) return -1;
    for (let k = 1; k <= n; k++) { const i = ((from < 0 ? (dir > 0 ? -1 : n) : from) + dir * k + n * k) % n; if (!opts[i].disabled) return i; }
    return -1;
  };
  // open(byPointer): a click or tap opens with no active option (no ring until the arrow keys); the keyboard opens on the first / picked option
  const openList = (byPointer = false) => { setOpen(true); const i = firstIndex(); setScrollTo(i); setActive(byPointer ? -1 : i); };
  // step(dir): ↓ / ↑; the first arrow after a pointer open lands on the row that open showed
  const step = dir => setActive(a => (a < 0 && scrollTo >= 0 && opts[scrollTo] && !opts[scrollTo].disabled ? scrollTo : move(a, dir)));
  const ta = useTypeahead();
  // type(key): typeahead (3-G); opens the list first when it is closed (APG select-only combobox)
  const type = key => { const i = ta(key, opts.map(labelText), active); if (!isOpen) setOpen(true); if (i >= 0) { setActive(i); setScrollTo(i); } };
  return { isOpen, setOpen, active, setActive, move, open: openList, step, scrollTo, type };
}
function scrollActive(listRef, active, scrollTo = -1, isOpen = true) {
  const at = active >= 0 ? active : scrollTo;
  useEffect(() => {
    const el = listRef.current && listRef.current.querySelector(`[data-index="${at}"]`);
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  }, [at, isOpen]);
}

// The multi-select list (SC-16, owner Dec 8): with picks in `snap`, "Selected" (with the live count) and the picked options first, then the
// rest under listTitle (or after a divider), keeping the options' own groups; `q` filters (searchable), dropping groups left empty. 3-E titles + dividers.
function msList(base, snap, q, { selectedTitle, listTitle, count, filter }) {
  const isItem = o => !o.divider && o.title == null && !o.action;
  const keep = o => !q || (isItem(o) && filter(o, q));
  const picked = base.filter(o => isItem(o) && snap.includes(o.value) && keep(o));
  const raw = base.filter(o => !(isItem(o) && snap.includes(o.value)) && (o.title != null ? true : o.divider ? !q : o.action ? !q : keep(o)));
  let rest = [];
  raw.forEach((o, i) => { // a group title stays only while its group still has a row
    if (o.title != null) { let j = i + 1, has = false; while (j < raw.length && raw[j].title == null) { if (!raw[j].divider) { has = true; break; } j++; } if (!has) return; }
    rest.push(o);
  });
  while (rest.length && rest[0].divider) rest = rest.slice(1);
  const out = [];
  if (picked.length) out.push({ title: selectedTitle, counter: count, disabled: true }, ...picked);
  if (rest.length) {
    if (rest[0].title == null && listTitle) out.push({ title: listTitle, disabled: true });
    else if (rest[0].title == null && picked.length) out.push({ divider: true, disabled: true });
    out.push(...rest);
  }
  return groupDividers(out);
}

// Base for Select and MultiSelect.
function SelectBase({ multi, options = [], value, defaultValue, onChange, open, defaultOpen = false, onOpenChange,
  size: sizeProp = 'm', variant, label, placeholder, iconLeft, clearable = true, loading, error, warning, disabled, readOnly, required, maxTags = 5,
  listPosition = 'down', listTitle, listSize = 's', optionsLoading, state, className, style, id, description, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy,
  searchable = false, selectedTitle = 'Selected', resultsTitle = 'Results', emptyTitle, filter = (o, q) => String(o.label).toLowerCase().includes(q.toLowerCase()),
  onFocus, onBlur, ...rest }) {
  const { quiet, sz: size } = useQuiet(sizeProp, variant, multi ? 'MultiSelect' : 'Select');
  const search = multi && searchable;
  if (search && listTitle === undefined) listTitle = 'Suggested'; // Figma multiple combobox: Selected, then Suggested
  const [kbdState, setKbd] = useState(false); // keyboard focus on the field: shows the value / "+N" / "N selected" tooltip (SC-1, SC-7, SC-8)
  const [kbdInput, kbdOnFocus, kbdOnBlur] = useKbdFocus(onFocus, onBlur); // searchable: the input takes focus; keyboard focus shows the value tooltip
  const kbd = search ? kbdInput : kbdState;
  const [query, setQuery] = useState(null); // searchable: null / '' = not typing, the tags show
  const q = search && query ? query : '';
  const [val, setVal] = useControlled(value, defaultValue !== undefined ? defaultValue : (multi ? [] : null), onChange);
  const values = multi ? (val || []) : (val == null ? [] : [val]);
  // Selected on top (SC-16, owner Dec 8): a multi-select list opens with the picked options first, under "Selected" with the count, then the rest.
  // The order is a snapshot taken on open, so nothing moves while the list is open; it re-sorts on the next open.
  const snapRef = useRef(values);
  const opts = useMemo(() => multi ? msList(options.map(norm), snapRef.current, q, { selectedTitle, listTitle: q ? resultsTitle : listTitle, count: values.length, filter })
    : groupDividers(options.map(norm)), [options, multi, q, values.length, snapRef.current, listTitle, resultsTitle, selectedTitle]);
  const grouped = multi && opts.length > 0 && opts[0].title === selectedTitle && opts[0].counter != null;
  const isSelected = o => !o.divider && o.title == null && values.includes(o.value);
  const listId = useUid('ifs-select-list');
  const rootRef = useRef(null), trigRef = useRef(null), listRef = useRef(null), floatRef = useRef(null), inputRef = useRef(null);
  const dd = useDropdown({ open, defaultOpen, onOpenChange, disabled: disabled || readOnly, opts,
    firstIndex: () => {
      const list = multi ? msList(options.map(norm), values, q, { selectedTitle, listTitle: q ? resultsTitle : listTitle, count: values.length, filter }) : opts;
      const i = list.findIndex(o => !o.action && isSelected(o) && !o.disabled); return i >= 0 ? i : list.findIndex(o => !o.disabled); } });
  if (!dd.isOpen) snapRef.current = values; // the next open takes this order
  const closeList = () => { dd.setOpen(false); if (search) setQuery(null); };
  useOutside(dd.isOpen, [rootRef, floatRef], closeList);
  scrollActive(listRef, dd.active, dd.scrollTo, dd.isOpen);
  // SC-17 + SC-12: a searchable list says its result count once typing pauses
  const nResults = search && q ? opts.filter(o => !o.divider && o.title == null && !o.action).length : null;
  useEffect(() => {
    if (!q || !nResults) return undefined;
    const t = setTimeout(() => IFS.announce && IFS.announce(IFS.format.plural(nResults, { one: '# result', other: '# results' })), 500);
    return () => clearTimeout(t);
  }, [q, nResults]);

  // SC-10 (4.1.2, 4.1.3): a multi-select announces its count after each toggle ("3 selected"), once the toggling pauses
  const countTimer = useRef();
  useEffect(() => () => clearTimeout(countTimer.current), []);
  const sayCount = n => { clearTimeout(countTimer.current); countTimer.current = setTimeout(() => IFS.announce && IFS.announce(IFS.format.plural(n, { one: '# selected', other: '# selected' })), 400); };
  const pick = o => {
    if (o.action) { dd.setOpen(false); if (o.onClick) o.onClick(o); return; }
    if (multi) { const next = isSelected(o) ? values.filter(v => v !== o.value) : [...values, o.value]; setVal(next, o); sayCount(next.length); }
    else { setVal(o.value, o); dd.setOpen(false); }
  };
  // SC-9: ✕ or Delete clears every value at once; when that removes 2 or more, an Undo toast brings them back (rule 14.12)
  const clear = () => {
    const prev = values;
    setVal(multi ? [] : null);
    if (multi && prev.length >= 2 && IFS.toast) IFS.toast({ title: IFS.format.plural(prev.length, { one: '# value cleared', other: '# values cleared' }),
      secondaryAction: { label: 'Undo', iconLeft: 'arrow-back-up', onClick: () => setVal(prev) } });
  };
  // Backspace in an empty search removes the last pick only, with the same Undo toast (SC-9)
  const removeLast = () => {
    const prev = values;
    setVal(values.slice(0, -1)); sayCount(values.length - 1);
    if (IFS.toast) IFS.toast({ title: IFS.format.plural(1, { one: '# value cleared', other: '# values cleared' }),
      secondaryAction: { label: 'Undo', iconLeft: 'arrow-back-up', onClick: () => setVal(prev) } });
  };
  const onSearchKeyDown = e => {
    if (disabled || readOnly) return;
    const k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); if (!dd.isOpen) dd.open(); else dd.step(k === 'ArrowDown' ? 1 : -1); }
    else if ((k === 'Enter' || (k === ' ' && dd.active >= 0)) && dd.isOpen) { e.preventDefault(); if (dd.active >= 0 && opts[dd.active]) pick(opts[dd.active]); }
    else if (k === 'Escape' && dd.isOpen) { e.preventDefault(); e.stopPropagation(); dd.setOpen(false); }
    else if (k === 'Tab') closeList();
    else if (k === 'Backspace' && !query && values.length && clearable) { e.preventDefault(); removeLast(); }
  };
  const onKeyDown = e => {
    if (disabled || readOnly) return;
    const k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); if (!dd.isOpen) dd.open(); else dd.step(k === 'ArrowDown' ? 1 : -1); }
    else if ((k === 'Home' || k === 'End') && dd.isOpen) { e.preventDefault(); dd.setActive(dd.move(-1, k === 'Home' ? 1 : -1)); }
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (dd.isOpen && dd.active >= 0) pick(opts[dd.active]); else if (dd.isOpen) dd.setOpen(false); else dd.open(); }
    else if (k === 'Escape' && dd.isOpen) { e.preventDefault(); e.stopPropagation(); dd.setOpen(false); }
    else if (k === 'Tab' && dd.isOpen) dd.setOpen(false);
    else if ((k === 'Backspace' || k === 'Delete') && clearable && values.length) { e.preventDefault(); clear(); }
    else if (isTypeKey(e)) { e.preventDefault(); dd.type(k); } // typeahead (3-G)
  };

  const fld = useSelectField({ size, label, description, error, warning, required, disabled, ariaLabel, labelledBy, className, style, name: multi ? 'MultiSelect' : 'Select',
    focus: () => (search ? inputRef.current : trigRef.current) && (search ? inputRef.current : trigRef.current).focus() });
  const selOpts = options.map(norm).filter(o => !o.action && !o.divider && isSelected(o)); // tags in option order, as before
  const filled = selOpts.length > 0;
  let content = null;
  const countRef = useRef(null);
  const tipOn = kbd && !dd.isOpen;
  if (filled && multi && quiet) content = <>
    <span ref={countRef} className="ifs-select__value is-count">{selOpts.length} selected</span>
    {IFS.Tooltip && <IFS.Tooltip anchor={countRef} active={tipOn} when={() => !dd.isOpen} content={<span className="ifs-tooltip__lines">{selOpts.map(o => <span key={String(o.value)}>{o.label}</span>)}</span>} />}
  </>;
  else if (filled && multi)
    content = <Tags items={selOpts} max={maxTags} active={tipOn} listOpen={dd.isOpen} />;
  else if (filled) content = selOpts[0].label;
  const searchInput = search ? (
    <span className="ifs-select__search">
      {!q && content /* SC-15: while typing the query replaces the tags; an empty query brings them back (the picks stay) */}
      <input ref={inputRef} className="ifs-select__input" value={query || ''} placeholder={filled ? undefined : placeholder} disabled={disabled} readOnly={readOnly}
        autoComplete="off" spellCheck={false} role="combobox" aria-autocomplete="list" aria-haspopup="listbox" aria-expanded={dd.isOpen} aria-controls={dd.isOpen ? listId : undefined}
        {...fld.aria} aria-required={required || undefined} aria-invalid={error ? true : undefined} aria-readonly={readOnly || undefined}
        aria-activedescendant={dd.isOpen && dd.active >= 0 ? `${listId}-${dd.active}` : undefined}
        onChange={e => { setQuery(e.target.value); if (!dd.isOpen) dd.setOpen(true); dd.setActive(-1); }}
        onKeyDown={onSearchKeyDown} onFocus={kbdOnFocus} onBlur={kbdOnBlur} {...rest} />
    </span>) : null;
  const valueEl = () => trigRef.current && trigRef.current.querySelector('.ifs-select__value');

  return fld.wrap(
    <div ref={rootRef} id={id} className={cx('ifs-select', `ifs-select--${size}`, search && 'ifs-combobox', search && 'ifs-select--searchable', fld.rootClass)} style={fld.rootStyle}>
      <Trigger size={size} label={label} placeholder={placeholder /* rule 8.46: empty shows nothing; the label says what to pick */}
        filled={filled} iconLeft={iconLeft} isOpen={dd.isOpen} loading={loading} error={error} disabled={disabled} readOnly={readOnly} required={required}
        clearable={clearable && !readOnly} onClear={() => { if (search && q) { setQuery(''); dd.setActive(-1); } else { clear(); if (search) setQuery(null); } if (search && inputRef.current) inputRef.current.focus(); } /* SC-15: ✕ clears a typed query first, the picks stay */} state={state} triggerRef={trigRef}
        input={searchInput} showClear={search && !!q}
        {...(search ? {
          onClick: () => { if (!disabled && !readOnly) { inputRef.current && inputRef.current.focus(); if (!dd.isOpen) dd.open(true); } } // owner Dec 8: opens on click or tap, never on Tab
        } : {
          role: 'combobox', 'aria-haspopup': 'listbox', 'aria-expanded': dd.isOpen, 'aria-controls': dd.isOpen ? listId : undefined, 'aria-invalid': error ? true : undefined,
          'aria-required': required || undefined, 'aria-readonly': readOnly || undefined, ...fld.aria, 'aria-activedescendant': dd.isOpen && dd.active >= 0 ? `${listId}-${dd.active}` : undefined,
          onFocus: e => { setKbd(!!(e.currentTarget.matches && e.currentTarget.matches(':focus-visible'))); onFocus && onFocus(e); },
          onBlur: e => { setKbd(false); onBlur && onBlur(e); },
          onClick: e => { if (!disabled && !readOnly) dd.isOpen ? dd.setOpen(false) : dd.open(e.detail > 0); }, onKeyDown, ...rest })}
        flag={!multi && filled ? selOpts[0].flag : undefined}>
        {content}
      </Trigger>
      {!multi && filled && IFS.Tooltip && <IFS.Tooltip anchor={trigRef} active={tipOn} content={selOpts[0].label} when={() => !dd.isOpen && IFS.isTruncated(valueEl())} /* never over its own open list */ />}
      {dd.isOpen && <Floating anchorRef={rootRef} floatRef={floatRef} position={listPosition} flip /* SC-3: opens above when there is no room below */>
        <OptionList id={listId} opts={opts} isSelected={isSelected} active={dd.active} onPick={pick} multi={multi}
          listPosition={listPosition} listSize={listSize} listTitle={grouped || multi ? null : listTitle /* multi: msList places the titles */} listRef={listRef} loadingRows={optionsLoading}
          empty={search && q ? <div className="ifs-select__empty-state" role="status"><div className="ifs-select__empty-title">{emptyTitle || `No results for “${q}”`}</div></div> : null} />
      </Floating>}
    </div>
  );
}

// Figma: single-select-organism (3273:26820) = single-select-atom (789:18085) + single-select-list-molecule (153:62054)
// Props: options (strings or {value,label,icon,disabled,description}; description = a 2-line option (3-E, owner Dec 8); {title:'Group'} = a group title, with a divider
// added before every one but the first (the shared Menu list, 3-E); {divider:true} draws a separator; {action:true,label,icon,danger,onClick} is a
// command row such as "Remove" (danger = red) that runs onClick and closes without selecting), value/defaultValue/onChange(value, option), open/defaultOpen/onOpenChange,
// size m|l|xl (field height), variant default|quiet (3-D, owner Dec 8: quiet = the text-style trigger for toolbars and footers, at the M height,
// with the open fill while its list is open; size="s" is a deprecated alias for one release), label (m / l: drawn above the field and names it,
// with the * when required; xl: prefix; quiet: text, audit final H1),
// description (under the field at m / l / xl, linked with aria-describedby; an error message replaces it, and shows on quiet too, with its icon), placeholder (none by default: an empty Select shows nothing, rule 8.46; an example value only),
// iconLeft, clearable (Figma show-remove-select, default true), loading, error (a message shown under the field, or true to show the description as
// the error: edge, icon and message together, rule 9.3), warning (2-C, Dec 8: a message with the triangle icon; the edge stays), required (rule 14.4: * after the visible label + aria-required),
// disabled, readOnly (2-A, Dec 7: the quiet box, no caret, still focusable; also while a form saves), listPosition down|up (Figma "List position"), listTitle (e.g. "Suggested"), listSize s|l, state hover|focus|open (gallery).
function Select(props) { return <SelectBase {...props} multi={false} />; }

// Figma: multiple-select-organism (3273:33904) = multiple-select-atom (3200:7897) + multiple-select-list-molecule (3273:33695)
// Same props as Select; value is an array. 3-F (owner Dec 8): the tags stay inside the field; as many as fit (at most maxTags, default 5), then "+N"
// with the hidden names as its tooltip. The quiet variant shows "N selected". List stays open while picking.
// Selected on top (2.0.11, SC-16, owner Dec 8): the list opens with the picks first under "Selected" with the count (selectedTitle), then the rest
// (under listTitle, or after a divider; the options' own groups kept); the order is a snapshot on open, nothing moves while it is open.
// searchable (2.0.11, Figma multiple-combobox-organism 3375:17604, SC-14 to SC-17; owner Dec 8): a search input in the field. The tags show
// until you type; the query replaces them while typing and an empty query brings them back (the picks stay); ✕ clears the query first.
// The list opens on click or tap, typing, ↓ or Alt+↓, never on Tab (rule 14.26); Space or Enter toggles the active option and the list
// stays open; Backspace in an empty search removes the last pick (Undo toast); the result and picked counts are announced.
// listTitle defaults to "Suggested", resultsTitle "Results" while typing, emptyTitle, filter(option, query).
function MultiSelect(props) { return <SelectBase {...props} multi={true} />; }

// Figma: signle-combobox-organism (3375:5415). Type to filter.
// Props: options, value/defaultValue/onChange(value, option), defaultOpen, defaultQuery, size m|l|xl, label (above at m / l, as Select), description, placeholder (none by default, rule 8.46),
// iconLeft, clearable, loading, error, warning (as Select), required (* after the visible label + aria-required, rule 14.4),
// disabled, listPosition, listTitle ("Suggested", shown before typing), resultsTitle ("Results", while typing),
// emptyTitle / emptyText / suggestions (Figma "No results" state: heading, hint and suggestion chips that fill the query;
// emptyTitle defaults to No results for “<query>”, rule 8.51),
// filter(option, query), state. While loading and open, the list shows Figma's "Searching..." panel.
function Combobox({ options = [], value, defaultValue = null, onChange, defaultOpen = false, defaultQuery = null, size = 'm', label, placeholder, iconLeft, clearable = true,
  loading, error, warning, disabled, required, listPosition = 'down', listTitle = 'Suggested', resultsTitle = 'Results', listSize = 's',
  emptyTitle, emptyText = 'You might be looking for', suggestions = [], optionsLoading, state, className, style, id,
  filter = (o, q) => o.label.toLowerCase().includes(q.toLowerCase()), description, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy, onFocus, onBlur, ...rest }) {
  const all = useMemo(() => groupDividers(options.map(norm)), [options]);
  const [val, setVal] = useControlled(value, defaultValue, onChange);
  const selected = all.find(o => !o.divider && o.title == null && o.value === val);
  const [query, setQuery] = useState(defaultQuery); // null = not typing, show the selected label
  const opts = query ? all.filter(o => !o.divider && o.title == null && filter(o, query)) : all; // typing drops group titles and dividers
  const listId = useUid('ifs-combo-list');
  const rootRef = useRef(null), listRef = useRef(null), inputRef = useRef(null), floatRef = useRef(null), trigRef = useRef(null);
  // SC-12 (4.1.3): the number of results is announced once typing pauses (the no-results panel is its own status); rule 9.19
  const nResults = query ? opts.filter(o => !o.divider && o.title == null && !o.action).length : null;
  useEffect(() => {
    if (!query || loading || !nResults) return undefined;
    const t = setTimeout(() => IFS.announce && IFS.announce(IFS.format.plural(nResults, { one: '# result', other: '# results' })), 500);
    return () => clearTimeout(t);
  }, [query, nResults, loading]);
  const dd = useDropdown({ disabled, opts, defaultOpen,
    firstIndex: () => { const i = opts.findIndex(o => o.value === val && !o.disabled); return i >= 0 ? i : opts.findIndex(o => !o.disabled); } });
  const close = () => { dd.setOpen(false); setQuery(null); };
  useOutside(dd.isOpen, [rootRef, floatRef], close);
  scrollActive(listRef, dd.active, dd.scrollTo, dd.isOpen);
  const pick = o => { setVal(o.value, o); close(); };
  const onKeyDown = e => {
    const k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); if (!dd.isOpen) dd.open(); else dd.step(k === 'ArrowDown' ? 1 : -1); }
    else if (k === 'Enter' && dd.isOpen && dd.active >= 0 && opts[dd.active]) { e.preventDefault(); pick(opts[dd.active]); }
    else if (k === 'Escape' && dd.isOpen) { e.preventDefault(); e.stopPropagation(); close(); }
    else if (k === 'Tab' && dd.isOpen) close();
  };
  const text = query != null ? query : (selected ? selected.label : '');
  const fld = useSelectField({ size, label, description, error, warning, required, disabled, ariaLabel, labelledBy, className, style, name: 'Combobox', focus: () => inputRef.current && inputRef.current.focus() });
  return fld.wrap(
    <div ref={rootRef} id={id} className={cx('ifs-select', `ifs-select--${size}`, 'ifs-combobox', fld.rootClass)} style={fld.rootStyle}>
      <Trigger size={size} label={label} filled={!!selected} iconLeft={iconLeft} isOpen={dd.isOpen} loading={loading} error={error} triggerRef={trigRef}
        disabled={disabled} required={required} clearable={clearable} state={state} showClear={!!query /* SC-11: ✕ also clears a typed query */}
        onClear={() => { if (query) { setQuery(''); dd.setActive(-1); inputRef.current && inputRef.current.focus(); } else { setVal(null); setQuery(null); } }}
        onClick={() => { if (!disabled) { inputRef.current && inputRef.current.focus(); if (!dd.isOpen) dd.open(true); } }}
        input={<input ref={inputRef} className="ifs-select__input" value={text} placeholder={placeholder} disabled={disabled}
          role="combobox" aria-autocomplete="list" aria-expanded={dd.isOpen} aria-controls={dd.isOpen ? listId : undefined /* audit final L7: only while the list (or its Searching… status) is in the page */} {...fld.aria} aria-required={required || undefined}
          aria-invalid={error ? true : undefined} aria-activedescendant={dd.isOpen && dd.active >= 0 ? `${listId}-${dd.active}` : undefined}
          onChange={e => { setQuery(e.target.value); dd.setOpen(true); dd.setActive(-1); }}
          onKeyDown={onKeyDown} onFocus={onFocus} onBlur={onBlur} {...rest} />} />
      {selected && query == null && IFS.Tooltip && <IFS.Tooltip anchor={trigRef} content={selected.label}
        when={() => inputRef.current && document.activeElement !== inputRef.current && IFS.isTruncated(inputRef.current) /* SC-13: a cut-off value, when not typing */} />}
      {dd.isOpen && <Floating anchorRef={rootRef} floatRef={floatRef} position={listPosition} flip /* SC-3 */>{loading
        ? <div id={listId} className={cx('ifs-select__list', `ifs-select__list--${listPosition}`)} role="status"><div className="ifs-select__searching">Searching…</div></div>
        : <OptionList id={listId} opts={opts} isSelected={o => o.value === val} active={dd.active} onPick={pick}
          listPosition={listPosition} listSize={listSize} listTitle={opts.length ? (query ? resultsTitle : listTitle) : null} listRef={listRef} loadingRows={optionsLoading}
          empty={<div className="ifs-select__empty-state" role="status">
            <div className="ifs-select__empty-title">{emptyTitle || (query ? `No results for “${query}”` : 'No matches')}</div>
            {suggestions.length > 0 && <div className="ifs-select__empty-body">
              <div className="ifs-select__empty-text">{emptyText}</div>
              <div className="ifs-select__empty-chips">{suggestions.map(t => <Chip key={t} kind="suggestion" tabIndex={-1} onClick={e => { e.preventDefault(); setQuery(t); dd.setActive(-1); }}>{t}</Chip>)}</div>
            </div>}
          </div>} />}</Floating>}
    </div>
  );
}

// Figma: segmented-control-organism (1387:244501) built from segmented-control-atom (1387:244511)
// Props: options = [{ value, label, iconLeft, iconRight, counter, disabled, state }] (strings allowed), value/defaultValue/onChange,
// size m (default; outer 40 / 36 / 32: segments at the control height plus a 2px track) | s (only in tight fixed-height bars such as the page and thin header, rule 14.15; outer 32 / 28 / 28: segments at the s height, 24 in Comfortable, decided Nov 26); fullWidth (stretches to its container; segments share the width equally). Arrow keys move the selection (radio group).
// iconOnly (2.0.6, D1): each option shows only its icon (o.icon or o.iconLeft, 16) in a square segment; o.label becomes the accessible name
// and its IFS.Tooltip (2.0.11, SO-2: was a native title). o.indicator (2.0.11, SO-1; Figma show-indicator) = the 6 px dot for new or updated
// content, warning|danger|success|info (true = info), as on Chip; o.indicatorLabel names it for screen readers ("New"). M size: the segments are squares 4 smaller than the control height inside the 2 track, so the control is --size-control-m outside.
// Every option needs a name: a visible label, or ariaLabel when it shows only an icon (a console warning says which, audit final H3).
// narrowSelect (audit final M10, decided Nov 26): with counts on any option, below 600 (content area, or the window outside AppShell) the
// same choice renders as a Select, "Label (count)", because the counted control doesn't fit; default on when an option has a counter.
// Pass false where the screen builds its own narrow form. The Select takes the group's aria-label / aria-labelledby; a console warning when
// a counted control has neither, because its narrow Select would have no name (audit round 4 H4, WCAG 4.1.2).
function SegmentedControl({ options = [], value, defaultValue, onChange, size = 'm' /* M by default; headers pass S (rule 14.15, Nov 26) */, fullWidth = false, iconOnly = false, narrowSelect, className, ...rest }) {
  const opts = options.map(norm);
  const [val, setVal] = useControlled(value, defaultValue !== undefined ? defaultValue : (opts[0] && opts[0].value), onChange);
  const refs = useRef([]);
  useEffect(() => {
    const unnamed = opts.filter(o => !(o.ariaLabel || (o.label != null && o.label !== '')));
    if (unnamed.length && typeof console !== 'undefined')
      console.warn(`IFS.SegmentedControl: ${unnamed.length} option(s) show only an icon and have no name; pass label or ariaLabel (WCAG 4.1.2): ${unnamed.map(o => String(o.value)).join(', ')}`);
  }, []);
  const counted = narrowSelect !== undefined ? narrowSelect : opts.some(o => o.counter != null);
  useEffect(() => {
    if (counted && !rest['aria-label'] && !rest['aria-labelledby'] && typeof console !== 'undefined')
      console.warn('IFS.SegmentedControl: a counted control becomes a Select below 600 and takes its name from aria-label or aria-labelledby; pass one (WCAG 4.1.2)');
  }, []);
  const onKeyDown = (e, i) => {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl'; // Left and Right swap in right-to-left
    const dir = { ArrowRight: rtl ? -1 : 1, ArrowDown: 1, ArrowLeft: rtl ? 1 : -1, ArrowUp: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    for (let k = 1; k <= opts.length; k++) {
      const j = (i + dir * k + opts.length * k) % opts.length;
      if (!opts[j].disabled) { setVal(opts[j].value, opts[j]); refs.current[j] && refs.current[j].focus(); break; }
    }
  };
  const group = (
    <div role="radiogroup" className={cx('ifs-segmented', `ifs-segmented--${size}`, fullWidth && 'ifs-segmented--full', iconOnly && 'ifs-segmented--icon', counted ? 'ifs-segmented-switch__wide' : className)} {...rest}>
      {opts.map((o, i) => {
        const sel = o.value === val;
        return (
          <button key={String(o.value)} ref={el => (refs.current[i] = el)} type="button" role="radio" aria-checked={sel}
            tabIndex={sel ? 0 : -1} disabled={o.disabled} data-state={o.state} aria-label={iconOnly ? (o.ariaLabel || o.label) : o.label == null ? o.ariaLabel : undefined}
            className={cx('ifs-segmented__item', sel && 'is-selected')}
            onClick={() => setVal(o.value, o)} onKeyDown={e => onKeyDown(e, i)}>
            {iconOnly ? <IFS.Icon name={o.icon || o.iconLeft} size={16} /> : <>
            {o.iconLeft && <IFS.Icon name={o.iconLeft} size={16} /* SO-U3 (owner Dec 8): 16 beside a label, as icon-only */ />}
            {o.label != null && <span>{o.label}</span>}
            {o.iconRight && <IFS.Icon name={o.iconRight} size={16} />}
            {o.counter != null && <span className="ifs-selection-counter">{o.counter}</span>}
            </>}
            {o.indicator && <span className={cx('ifs-chip__indicator', `ifs-chip__indicator--${o.indicator === true ? 'info' : o.indicator}`, 'ifs-segmented__indicator')}
              aria-hidden={o.indicatorLabel ? undefined : true}>{o.indicatorLabel && <span className="ifs-sr-only">{o.indicatorLabel}</span>}</span>}
            {iconOnly && IFS.Tooltip && <IFS.Tooltip anchor={() => refs.current[i]} type="bottom" arrow="center" content={o.ariaLabel || o.label} />}
          </button>
        );
      })}
    </div>
  );
  if (!counted) return group;
  return (
    <span className={cx('ifs-segmented-switch', fullWidth && 'ifs-segmented-switch--full', className)}>
      {group}
      <Select size="m" variant={size === 's' ? 'quiet' : undefined} clearable={false} className="ifs-segmented-switch__narrow" value={val} onChange={(v, o) => setVal(v, opts.find(x => x.value === v) || o)}
        aria-label={rest['aria-label']} aria-labelledby={rest['aria-labelledby']}
        options={opts.map(o => ({ value: o.value, label: o.counter != null ? `${o.label} (${o.counter})` : o.label, disabled: o.disabled }))} />
    </span>
  );
}

// Figma: chips (832:235895)
// Props: children = label, selected/defaultSelected/onChange(selected) (Figma Select=True|False), iconLeft, iconRight (icon names),
// indicator warning|danger|success|info (Figma "Show indicator"), counter (Figma show-counter), onRemove (input chips: the ✕, default
// system-close; Delete/Backspace also removes; its name is "Remove {label}", SO-5), disabled, state hover|pressed|focus.
// kind (C-3, owner Dec 8: chips that behave differently are told apart):
//   selection (default): a filter value that toggles on and off (aria-pressed);
//   input: a value someone chose (the Global Search type pill, Search scope; applied filters never show as chips, SR-4): the selected fill plus the ✕ (Figma removable chip); it never
//     toggles and has no aria-pressed; its only action is remove (the ✕, Delete or Backspace, onRemove);
//   suggestion (2.0.11, SO-4; Figma Usage: a suggestion "runs once"): no on state, no aria-pressed, no ✕; it only calls onClick.
// A selection chip with onRemove is deprecated (until 3.0): it warns once and behaves as input. Never mix kinds in one group.
let chipWarnedRemove = false, chipWarnedSelRemove = false;
function Chip({ children, kind: kindProp = 'selection', selected, defaultSelected = false, onChange, iconLeft, iconRight, indicator, counter, onRemove: onRemoveProp, disabled, state, className, onClick, onKeyDown, ...rest }) {
  const suggestion = kindProp === 'suggestion';
  const input = kindProp === 'input' || (kindProp === 'selection' && !!onRemoveProp);
  const onRemove = suggestion ? undefined : onRemoveProp;
  useEffect(() => {
    if (typeof console === 'undefined') return;
    if (suggestion && onRemoveProp && !chipWarnedRemove) { chipWarnedRemove = true; console.warn('IFS.Chip: a suggestion chip has no ✕ (it runs once); onRemove is ignored.'); }
    if (kindProp === 'selection' && onRemoveProp && !chipWarnedSelRemove) { chipWarnedSelRemove = true; console.warn('IFS.Chip: onRemove on a selection chip is deprecated (2.0.11, until 3.0); use kind="input" (a chosen value, remove only). It behaves as input now.'); }
  }, []);
  const [selRaw, setSel] = useControlled(selected, defaultSelected, onChange);
  const sel = suggestion ? false : input ? true : selRaw;
  const rightIcon = iconRight || (onRemove ? 'system-close' : null);
  const name = typeof children === 'string' || typeof children === 'number' ? String(children) : rest['aria-label'];
  return (
    <button type="button" aria-pressed={suggestion || input ? undefined : sel} disabled={disabled} data-state={state}
      className={cx('ifs-chip', sel && 'is-selected', suggestion && 'ifs-chip--suggestion', input && 'ifs-chip--input', className)}
      onClick={e => { onClick && onClick(e); if (!e.defaultPrevented && !suggestion && !input) setSel(!sel); }}
      onKeyDown={e => { onKeyDown && onKeyDown(e); if (onRemove && (e.key === 'Delete' || e.key === 'Backspace')) { e.preventDefault(); onRemove(); } }} {...rest}>
      {indicator && <span className={cx('ifs-chip__indicator', `ifs-chip__indicator--${indicator}`)} />}
      {iconLeft && <IFS.Icon name={iconLeft} size={12} />}
      {children != null && <span>{children}</span>}
      {counter != null && <span className="ifs-selection-counter">{counter}</span>}
      {rightIcon && (onRemove
        ? <span className="ifs-chip__remove" role="button" aria-label={name ? `Remove ${name}` : 'Remove'} onClick={e => { e.stopPropagation(); e.preventDefault(); if (!disabled) onRemove(); }}><IFS.Icon name={rightIcon} size={12} /></span>
        : <IFS.Icon name={rightIcon} size={12} />)}
    </button>
  );
}

// The sideways-scroll fade (ChipRow's quick-filter row, the notification tray's tabs): which side of a scrolling row has more
// (start / end / both, or null), for data-fade on an .ifs-chip-row--scroll box. Internal helper: IFS.useScrollFade(ref, enabled, deps).
function useScrollFade(ref, enabled = true, deps = []) {
  const [fade, setFade] = useState(null);
  useLayoutEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;
    const calc = () => {
      const max = el.scrollWidth - el.clientWidth, x = Math.abs(el.scrollLeft); // rtl scrollLeft runs negative
      const s = x > 1, e = x < max - 1;
      setFade(s && e ? 'both' : s ? 'start' : e ? 'end' : null);
    };
    calc();
    el.addEventListener('scroll', calc, { passive: true });
    const ro = window.ResizeObserver ? new ResizeObserver(calc) : null;
    ro && ro.observe(el);
    return () => { el.removeEventListener('scroll', calc); ro && ro.disconnect(); };
  }, deps);
  return fade;
}

// ---------- ChipRow ----------
// A row of chips that stays on one line. By use (B5, owner Dec 9; rule 14.5):
// - quick filters people click (the default; Home, Study, the Global Search type chips): the row scrolls sideways (wheel, trackpad, touch,
//   Tab to a chip) with a fade on the side that has more; never "+N", so every preset stays one click away and in place.
// - fold: chips that show values already set and can only be removed (input chips with ✕, like the MultiSelect values in a field): the chips that
//   fit show; the rest go behind a "+N" chip that opens a compact Popover (size="s", "More filters" with the count and ✕, 3-B2) listing them,
//   each still removable (not a tooltip: a tooltip cannot hold buttons, WCAG 1.4.13). The "+N" sits outside the clipped row, so its popover is
//   never clipped.
// Tables filter with their column filters by default; a chip filter row is only for a special table (or a map) that needs filters beyond its
// columns (rule 14.5). Never a row of applied filters: those live behind the filter button, which shows the dot (SR-4, owner Dec 9).
// Props: children (Chip elements, each with a key), label (accessible name of the group, default "Filters"), fold (the "+N" mode, above),
// moreTitle (popover title, default "More filters"), moreLabel(n) (the +N chip's accessible name, default "n more filters").
function ChipRow({ children, label = 'Filters', fold = false, moreTitle = 'More filters', moreLabel = n => `${n} more filters`, className, style, ...rest }) {
  const chips = React.Children.toArray(children).filter(Boolean);
  const boxRef = useRef(null), measRef = useRef(null), scrollRef = useRef(null);
  const [fit, setFit] = useState(chips.length);
  const key = chips.map(c => c.key).join('\u0000');
  useLayoutEffect(() => {
    if (!fold) return;
    const box = boxRef.current, meas = measRef.current;
    if (!box || !meas) return;
    const calc = () => {
      const kids = [...meas.children], gap = parseFloat(getComputedStyle(meas).columnGap) || 0, avail = box.clientWidth;
      const plus = kids[kids.length - 1].offsetWidth, widths = kids.slice(0, -1).map(k => k.offsetWidth);
      const need = n => widths.slice(0, n).reduce((a, w) => a + w + gap, 0) + (n < widths.length ? plus : -gap);
      let k = widths.length;
      while (k > 0 && need(k) > avail) k--;
      setFit(k);
    };
    calc();
    const ro = window.ResizeObserver ? new ResizeObserver(calc) : null;
    ro && ro.observe(box);
    return () => ro && ro.disconnect();
  }, [key, fold]);
  const fade = useScrollFade(scrollRef, !fold, [key, fold]);
  if (!fold) return (
    <div ref={scrollRef} role="group" aria-label={label} data-fade={fade || undefined} className={cx('ifs-chip-row', 'ifs-chip-row--scroll', className)} style={style} {...rest}>
      {chips}
    </div>
  );
  const shown = chips.slice(0, fit), hidden = chips.slice(fit);
  return (
    <div ref={boxRef} role="group" aria-label={label} className={cx('ifs-chip-row', 'ifs-chip-row--fold', className)} style={style} {...rest}>
      <div className="ifs-chip-row__chips">{shown}</div>
      {hidden.length > 0 && IFS.Popover && (
        <IFS.Popover size="s" title={moreTitle} count={hidden.length}
          trigger={<Chip aria-pressed={undefined} aria-label={moreLabel(hidden.length)} onClick={e => e.preventDefault()}>+{hidden.length}</Chip>}>
          <div className="ifs-chip-row__more">{hidden}</div>
        </IFS.Popover>
      )}
      <div ref={measRef} className="ifs-chip-row__measure" aria-hidden="true">
        {chips}
        <Chip>+{chips.length}</Chip>
      </div>
    </div>
  );
}

// ---------- Calendar ----------
const sameDay = (a, b) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const startOfDay = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// disabledDates → (date) => blocked: an array of Dates or 'YYYY-MM-DD' strings, or a function (SO-U1)
function dateBlocker(dd) {
  if (!dd) return () => false;
  if (typeof dd === 'function') return d => !!dd(d);
  const set = new Set([].concat(dd).map(x => (x instanceof Date ? dayKey(x) : String(x).slice(0, 10))));
  return d => set.has(dayKey(d));
}

// Figma: date-picker-molecule (3406:9510) with date-atom (1440:5201) cells
// Props: value/defaultValue/onChange (Date; with range=true {start, end}), month/defaultMonth/onMonthChange (any Date in that month),
// today (Date), events ({ 'YYYY-MM-DD': ['danger','warning','info'] }), weekStartsOn (default: the user's locale, IFS.format.weekStart(); 0 = Sunday, 1 = Monday), min/max (Dates).
// Keyboard: arrows move a day/week, PageUp/PageDown change month (Shift: a year), Home/End week start/end, Enter/Space select.
// Month and year view (2.0.11, SO-9; Figma anatomy item 1): the month title is a button that opens a grid of the 12 months with the year
// and previous / next year; picking a month goes back to its days; Esc goes back without a change; the change is announced.
// Year grid (owner Dec 8, SO-9): in the month view the year title opens a grid of 12 years in the same panel (no popover on a popover);
// the arrows step 12 years; pick a year, then a month, then a day. Keys: arrows (3 columns), PageUp / PageDown 12 years, Home / End, Enter; Esc goes back a level.
// disabledDates (owner Dec 8, SO-U1): the days a screen blocks (none by default; the kit never fixes dates such as holidays): an array of Dates or 'YYYY-MM-DD' strings, or a function (date) → true.
// Blocked days (and days outside min / max) stay focusable for the arrow keys, look disabled, are named "…, unavailable" and cannot be picked.
function Calendar({ value, defaultValue = null, onChange, range = false, month, defaultMonth, onMonthChange, today = new Date(),
  events = {}, weekStartsOn: weekStartProp, min, max, disabledDates, autoFocus, fill, className, ...rest }) {
  const weekStartsOn = weekStartProp != null ? weekStartProp : IFS.format.weekStart();
  const [val, setVal] = useControlled(value, defaultValue, onChange);
  const anchor = (range ? val && val.start : val) || today;
  const [view, setView] = useControlled(month, defaultMonth || new Date(anchor.getFullYear(), anchor.getMonth(), 1), onMonthChange);
  const vy = view.getFullYear(), vm = view.getMonth();
  const [focusDate, setFocusDate] = useState(startOfDay(anchor));
  const [mode, setMode] = useState('days'); // 'days' | 'months' | 'years' (SO-9)
  const [year, setYear] = useState(vy);
  const [focusMonth, setFocusMonth] = useState(vm);
  const kbd = useRef(!!autoFocus);
  const gridRef = useRef(null), titleRef = useRef(null);
  useEffect(() => {
    if (!kbd.current || !gridRef.current) return;
    const el = gridRef.current.querySelector('[tabindex="0"]');
    if (el && document.activeElement !== el) {
      el.focus();
      // a date picker's popover is still hidden while Floating measures it on the first frame, so focus fails then: try again on the next frame
      if (document.activeElement !== el && typeof requestAnimationFrame !== 'undefined') requestAnimationFrame(() => { if (kbd.current && el.isConnected) el.focus(); });
    }
  });
  const first = new Date(vy, vm, 1);
  const offset = (first.getDay() - weekStartsOn + 7) % 7;
  const dim = new Date(vy, vm + 1, 0).getDate();
  const rows = Math.ceil((offset + dim) / 7);
  const start = addDays(first, -offset);
  const focusInView = focusDate.getFullYear() === vy && focusDate.getMonth() === vm ? focusDate : first;
  const off = dateBlocker(disabledDates);
  const out = d => (min && d < startOfDay(min)) || (max && d > startOfDay(max)) || off(d);
  const goMonth = n => setView(new Date(vy, vm + n, 1));
  const select = d => {
    if (out(d)) return;
    if (!range) setVal(d);
    else if (!val || !val.start || val.end) setVal({ start: d, end: null });
    else setVal(d < val.start ? { start: d, end: val.start } : { start: val.start, end: d });
    setFocusDate(d);
    if (d.getMonth() !== vm) setView(new Date(d.getFullYear(), d.getMonth(), 1));
  };
  const onKeyDown = e => {
    const d = focusInView;
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl'; // the week runs the other way in right-to-left, so Left and Right swap
    const map = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1, ArrowUp: -7, ArrowDown: 7 };
    let next = null;
    if (map[e.key] != null) next = addDays(d, map[e.key]);
    else if (e.key === 'PageUp' || e.key === 'PageDown') { const n = (e.key === 'PageUp' ? -1 : 1) * (e.shiftKey ? 12 : 1); /* Shift: a year (APG) */ next = new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate())); }
    else if (e.key === 'Home') next = addDays(d, -((d.getDay() - weekStartsOn + 7) % 7));
    else if (e.key === 'End') next = addDays(d, 6 - ((d.getDay() - weekStartsOn + 7) % 7));
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(d); return; }
    if (!next) return;
    e.preventDefault(); kbd.current = true;
    setFocusDate(next);
    if (next.getMonth() !== vm || next.getFullYear() !== vy) setView(new Date(next.getFullYear(), next.getMonth(), 1));
  };
  const s = range ? val && val.start : val, en = range ? val && val.end : null;
  const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const title = IFS.format.date(first, { style: 'monthLong' });
  const locale = (IFS.format.configure && IFS.format.configure().locale) || 'en-US';
  const monthName = (m, style = 'short') => new Intl.DateTimeFormat(locale, { month: style }).format(new Date(2000, m, 1));
  const openMonths = () => { setYear(vy); setFocusMonth(vm); setMode('months'); };
  const pickMonth = (y, m, byKey) => { setView(new Date(y, m, 1)); setFocusDate(new Date(y, m, Math.min(focusDate.getDate(), new Date(y, m + 1, 0).getDate()))); setMode('days'); kbd.current = !!byKey; if (!byKey) setTimeout(() => titleRef.current && titleRef.current.focus(), 0); };
  const monthOut = (y, m) => (min && new Date(y, m + 1, 0) < startOfDay(min)) || (max && new Date(y, m, 1) > startOfDay(max));
  const onMonthsKey = e => {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const map = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1, ArrowUp: -3, ArrowDown: 3 };
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setMode('days'); kbd.current = false; titleRef.current && titleRef.current.focus(); return; }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!monthOut(year, focusMonth)) pickMonth(year, focusMonth, true); return; }
    let m = null, y = year;
    if (map[e.key] != null) m = focusMonth + map[e.key];
    else if (e.key === 'PageUp' || e.key === 'PageDown') { y = year + (e.key === 'PageUp' ? -1 : 1); m = focusMonth; }
    else if (e.key === 'Home') m = 0; else if (e.key === 'End') m = 11;
    if (m == null) return;
    e.preventDefault(); kbd.current = true;
    if (m < 0) { y -= 1; m += 12; } else if (m > 11) { y += 1; m -= 12; }
    setYear(y); setFocusMonth(m);
  };
  const months = mode === 'months', years = mode === 'years';
  const decade = Math.floor(year / 12) * 12; // the 12-year page holding `year`
  const yearOut = y => (min && y < min.getFullYear()) || (max && y > max.getFullYear());
  const yearSpan = `${decade} – ${decade + 11}`;
  const pickYear = (y, byKey) => { setYear(y); setFocusMonth(y === vy ? vm : 0); setMode('months'); kbd.current = !!byKey; if (!byKey) setTimeout(() => titleRef.current && titleRef.current.focus(), 0); };
  const onYearsKey = e => {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const map = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1, ArrowUp: -3, ArrowDown: 3, PageUp: -12, PageDown: 12 };
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setMode('months'); kbd.current = false; titleRef.current && titleRef.current.focus(); return; }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!yearOut(year)) pickYear(year, true); return; }
    let y = null;
    if (map[e.key] != null) y = year + map[e.key];
    else if (e.key === 'Home') y = decade; else if (e.key === 'End') y = decade + 11;
    if (y == null) return;
    e.preventDefault(); kbd.current = true; setYear(y);
  };
  const said = years ? yearSpan : months ? String(year) : title;
  const prevLabel = years ? 'Previous 12 years' : months ? 'Previous year' : 'Previous month', nextLabel = years ? 'Next 12 years' : months ? 'Next year' : 'Next month';
  return (
    <div className={cx('ifs-calendar', fill && 'ifs-calendar--fill', months && 'ifs-calendar--months', className)} {...rest}>
      <div className="ifs-calendar__head">
        <span className="ifs-calendar__title" ref={el => { titleRef.current = el && el.querySelector('button'); }}>
          <IFS.Button type="ghost" size="s" aria-expanded={months || years}
            aria-label={years ? `${yearSpan}, back to days` : months ? `${year}, choose a year` : `${title}, choose month and year`}
            onClick={() => { kbd.current = false; if (years) setMode('days'); else if (months) setMode('years'); else openMonths(); }}>
            {years ? yearSpan : months ? String(year) : title}
          </IFS.Button>
        </span>
        <span className="ifs-sr-only" aria-live="polite">{said}</span>
        <span className="ifs-calendar__nav">
          {/* the names show in the kit Tooltip, never a native title (owner Dec 8) */}
          <IFS.Tooltip content={prevLabel}><IFS.IconButton type="ghost" size="s" icon="arrow-chevron-left" label={prevLabel} title={undefined} onClick={() => (years ? setYear(year - 12) : months ? setYear(year - 1) : goMonth(-1))} /></IFS.Tooltip>
          <IFS.Tooltip content={nextLabel}><IFS.IconButton type="ghost" size="s" icon="arrow-chevron-right" label={nextLabel} title={undefined} onClick={() => (years ? setYear(year + 12) : months ? setYear(year + 1) : goMonth(1))} /></IFS.Tooltip>
        </span>
      </div>
      {years ? (
        <div className="ifs-calendar__months ifs-calendar__years" role="grid" aria-label={yearSpan} ref={gridRef} onKeyDown={onYearsKey} onBlur={() => (kbd.current = false)}>
          {[0, 1, 2, 3].map(r => (
            <div className="ifs-calendar__month-row" role="row" key={r}>
              {[0, 1, 2].map(c => {
                const y = decade + r * 3 + c;
                const picked = s && s.getFullYear() === y;
                const isNow = today.getFullYear() === y;
                return (
                  <button key={y} type="button" role="gridcell" tabIndex={y === year ? 0 : -1} aria-disabled={yearOut(y) || undefined}
                    aria-selected={picked || undefined} aria-current={isNow ? 'date' : undefined} aria-label={yearOut(y) ? `${y}, unavailable` : String(y)}
                    className={cx('ifs-calendar__date', 'ifs-calendar__month', y === vy && 'is-selected', isNow && 'is-today', picked && 'is-endpoint')}
                    onClick={() => !yearOut(y) && pickYear(y, false)} onFocus={() => setYear(y)}>{y}</button>
                );
              })}
            </div>
          ))}
        </div>
      ) : months ? (
        <div className="ifs-calendar__months" role="grid" aria-label={String(year)} ref={gridRef} onKeyDown={onMonthsKey} onBlur={() => (kbd.current = false)}>
          {[0, 1, 2, 3].map(r => (
            <div className="ifs-calendar__month-row" role="row" key={r}>
              {[0, 1, 2].map(c => {
                const m = r * 3 + c;
                const picked = s && s.getFullYear() === year && s.getMonth() === m;
                const isToday = today.getFullYear() === year && today.getMonth() === m;
                return (
                  <button key={m} type="button" role="gridcell" tabIndex={m === focusMonth ? 0 : -1} aria-disabled={monthOut(year, m) || undefined}
                    aria-selected={picked || undefined} aria-current={isToday ? 'date' : undefined} aria-label={`${monthName(m, 'long')} ${year}${monthOut(year, m) ? ', unavailable' : ''}`}
                    className={cx('ifs-calendar__date', 'ifs-calendar__month', year === vy && m === vm && 'is-selected', isToday && 'is-today', picked && 'is-endpoint')}
                    onClick={() => !monthOut(year, m) && pickMonth(year, m, false)} onFocus={() => setFocusMonth(m)}>{monthName(m)}</button>
                );
              })}
            </div>
          ))}
        </div>
      ) : (
      <div className="ifs-calendar__body" role="grid" aria-label={title} ref={gridRef} onKeyDown={onKeyDown} onBlur={() => (kbd.current = false)}>
        <div className="ifs-calendar__row" role="row">
          {IFS.format.weekdays({ weekStartsOn }).map((d, i) => <IFS.Weekday key={i} className="ifs-calendar__weekday">{d}</IFS.Weekday>)}
        </div>
        {Array.from({ length: rows }, (_, r) => (
          <div className="ifs-calendar__row" role="row" key={r}>
            {Array.from({ length: 7 }, (_, c) => {
              const d = addDays(start, r * 7 + c);
              const isEnd = sameDay(d, s) || sameDay(d, en);
              const inRange = range && s && en && d > s && d < en;
              const ev = events[key(d)];
              return (
                <button key={c} type="button" role="gridcell" tabIndex={sameDay(d, focusInView) ? 0 : -1} aria-disabled={out(d) || undefined}
                  aria-selected={isEnd || inRange || undefined} aria-current={sameDay(d, today) ? 'date' : undefined}
                  aria-label={out(d) ? `${IFS.format.date(d, { style: 'full' })}, unavailable` : IFS.format.date(d, { style: 'full' })}
                  className={cx('ifs-calendar__date', d.getMonth() !== vm && (d < first ? 'is-last' : 'is-next'),
                    sameDay(d, today) && 'is-today', inRange && 'is-selected', isEnd && 'is-endpoint')}
                  onClick={() => select(d)}>
                  {d.getDate()}
                  {ev && ev.length > 0 && <span className="ifs-calendar__events">{ev.slice(0, 3).map((t, i) => <i key={i} className={`is-${t}`} />)}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </div>)}
    </div>
  );
}

// DatePicker = select trigger (single-select-atom look) + Calendar popup (date-picker-molecule 3406:9510).
// Props: value/defaultValue/onChange (Date or {start,end} with range), open/defaultOpen/onOpenChange, size m|l|xl, variant default|quiet (as Select; size="s" a deprecated alias), label (above at m / l, as Select), description, warning (as Select),
// placeholder (none by default: an empty DatePicker shows nothing, rule 8.46), required (* after the visible label + aria-required, rule 14.4),
// format(date) → string, range, clearable, iconLeft (default system-calendar-date; null hides it), showApply (Figma show-apply-button:
// picks stay a draft until the full-width Apply button commits them; off by default: a range commits on its second click, owner Dec 8,
// SO-10 reverted; opt in where a screen needs it), applyLabel, error, disabled, listPosition down|up, state,
// plus Calendar props (today, events, min, max).
// typeable (2.0.11, SO-8; Figma "the date can always be typed"; default true, false on the quiet variant): the field is a text input; a typed
// date is read on Enter or when leaving the field (parse(text) → Date | null; default: the locale's numeric order, ISO, or a month name), the
// calendar moves to it while typing, and a date it can't read, or one outside min / max, shows the field error. A range is typed as two dates
// with "–" between them. Click or type: the calendar opens and focus stays in the field; ↓ (or Alt+↓) moves focus into the calendar.
function dpParse(str) {
  const t = String(str).trim(); if (!t) return null;
  const ok = (y, m, d) => { const x = new Date(y, m, d); return x.getFullYear() === y && x.getMonth() === m && x.getDate() === d ? x : null; };
  let m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) return ok(+m[1], +m[2] - 1, +m[3]);
  m = t.match(/^(\d{1,4})[/.\-\s](\d{1,2})[/.\-\s](\d{1,4})$/);
  if (m) {
    const locale = (IFS.format.configure && IFS.format.configure().locale) || 'en-US';
    const order = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date(2026, 10, 25))
      .filter(p => p.type === 'year' || p.type === 'month' || p.type === 'day').map(p => p.type);
    const v = {}; order.forEach((k, i) => { v[k] = +m[i + 1]; });
    if (v.year < 100) v.year += 2000;
    return ok(v.year, v.month - 1, v.day);
  }
  const n = Date.parse(t);
  if (Number.isNaN(n)) return null;
  const d = new Date(n);
  return startOfDay(d);
}
function DatePicker({ value, defaultValue = null, onChange, open, defaultOpen = false, onOpenChange, size: sizeProp = 'm', variant, label, placeholder,
  format = d => IFS.format.date(d), parse = dpParse, range = false, clearable = true, typeable: typeableProp,
  iconLeft = 'system-calendar-date', showApply: showApplyProp, applyLabel = 'Apply',
  error, warning, disabled, required, listPosition = 'down', state, today, events, min, max, disabledDates, className, style, id, description, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy, onFocus, onBlur, ...rest }) {
  const { sz: size } = useQuiet(sizeProp, variant, 'DatePicker');
  const showApply = !!showApplyProp; // opt-in (owner Dec 8: SO-10 reverted, a range commits on the second click)
  const typeable = typeableProp != null ? !!typeableProp : size !== 'quiet'; // SO-8
  const [val, setVal] = useControlled(value, defaultValue, onChange);
  const [isOpen, setOpenRaw] = useControlled(open, defaultOpen, onOpenChange);
  const [draft, setDraft] = useState(val);
  const [text, setText] = useState(null); // null = not editing: the field shows the formatted value
  const [typedErr, setTypedErr] = useState(null);
  const [kbdOpen, setKbdOpen] = useState(false);
  const anchorOf = v => (range ? v && v.start : v) || today || new Date();
  const [viewMonth, setViewMonth] = useState(() => { const a = anchorOf(val); return new Date(a.getFullYear(), a.getMonth(), 1); });
  const setOpen = (v, byKey = false) => {
    if (disabled && v) return;
    if (v && showApply) setDraft(val);
    if (v && !isOpen) { const a = anchorOf(val); setViewMonth(new Date(a.getFullYear(), a.getMonth(), 1)); setKbdOpen(byKey); }
    if (v !== isOpen) setOpenRaw(v);
  };
  const rootRef = useRef(null), trigRef = useRef(null), floatRef = useRef(null), inputRef = useRef(null);
  const popId = useUid('ifs-datepicker');
  const filled = range ? !!(val && val.start) : !!val;
  const shown = !filled ? '' : range ? `${format(val.start)} – ${val.end ? format(val.end) : '…'}` : format(val);
  const fmtExample = () => format(today || new Date());
  // read the typed text: { ok, value } or { ok: false, msg }
  const blocked = dateBlocker(disabledDates);
  const out = d => (min && d < startOfDay(min)) || (max && d > startOfDay(max));
  const rangeMsg = () => (min && max ? `Enter a date from ${format(min)} to ${format(max)}` : min ? `Enter ${format(min)} or later` : `Enter ${format(max)} or earlier`);
  const read = t => {
    if (!String(t).trim()) return { ok: true, value: null };
    if (range) {
      const parts = String(t).split(/\s*[–—]\s*|\s+-\s+|\s+to\s+/);
      const a = parse(parts[0]), b = parts[1] != null && parts[1].trim() !== '' && parts[1].trim() !== '…' ? parse(parts[1]) : null;
      if (!a || (parts[1] && parts[1].trim() && parts[1].trim() !== '…' && !b)) return { ok: false, msg: `Enter a range, for example ${fmtExample()} – ${format(addDays(today || new Date(), 7))}` };
      if (out(a) || (b && out(b))) return { ok: false, msg: rangeMsg() };
      if (blocked(a) || (b && blocked(b))) return { ok: false, msg: `${format(blocked(a) ? a : b)} is not available. Choose another date` };
      return { ok: true, value: b && b < a ? { start: b, end: a } : { start: a, end: b } };
    }
    const d = parse(t);
    if (!d) return { ok: false, msg: `Enter a date, for example ${fmtExample()}` };
    if (out(d)) return { ok: false, msg: rangeMsg() };
    if (blocked(d)) return { ok: false, msg: `${format(d)} is not available. Choose another date` };
    return { ok: true, value: d };
  };
  const typed = text != null ? read(text) : null;
  const commitText = () => {
    if (text == null) return;
    const r = read(text);
    if (!r.ok) { setTypedErr(r.msg); return; }
    setTypedErr(null); setText(null);
    const same = range ? (r.value && val && sameDay(r.value.start, val.start) && sameDay(r.value.end, val.end)) : sameDay(r.value, val);
    if (!same && !(r.value == null && val == null)) { setVal(r.value); if (showApply) setDraft(r.value); }
  };
  useOutside(isOpen, [rootRef, floatRef], () => { commitText(); setOpen(false); });
  const focusField = () => { const el = typeable ? inputRef.current : trigRef.current; el && el.focus(); };
  const done = () => { setOpen(false); focusField(); };
  const onPick = v => { setText(null); setTypedErr(null); if (showApply) { setDraft(v); return; } setVal(v); if (!range || (v && v.end)) done(); };
  const canApply = range ? !!(draft && draft.start && draft.end) : !!draft;
  const err = error || typedErr || undefined;
  const fld = useSelectField({ size, label, description, error: err, warning, required, disabled, ariaLabel, labelledBy, className, style, name: 'DatePicker', focus: focusField });
  const clear = () => { setVal(null); setText(null); setTypedErr(null); };
  const calValue = typed && typed.ok && typed.value ? typed.value : showApply ? draft : val;
  // while typing, the calendar moves to the typed date (SO-8: field and grid stay in sync)
  useEffect(() => {
    if (!typed || !typed.ok || !typed.value) return;
    const a = range ? typed.value.start : typed.value;
    if (a && (a.getFullYear() !== viewMonth.getFullYear() || a.getMonth() !== viewMonth.getMonth())) setViewMonth(new Date(a.getFullYear(), a.getMonth(), 1));
  }, [text]);
  const comboAria = { role: 'combobox', 'aria-haspopup': 'dialog', 'aria-expanded': isOpen, 'aria-controls': isOpen ? popId : undefined, ...fld.aria,
    'aria-required': required || undefined, 'aria-invalid': err ? true : undefined };
  const input = typeable ? (
    <input ref={inputRef} className="ifs-select__input" value={text != null ? text : shown} placeholder={placeholder} disabled={disabled} {...comboAria}
      autoComplete="off" spellCheck={false}
      onChange={e => { setText(e.target.value); setTypedErr(null); if (!isOpen) setOpen(true); }}
      onFocus={onFocus}
      onBlur={e => { onBlur && onBlur(e); if (!(floatRef.current && e.relatedTarget && floatRef.current.contains(e.relatedTarget))) commitText(); }}
      onKeyDown={e => {
        if (e.key === 'ArrowDown') { e.preventDefault(); if (!isOpen) setOpen(true, true); else setKbdOpen(true); }
        else if (e.key === 'Enter') { e.preventDefault(); if (text != null) { commitText(); if (read(text).ok) setOpen(false); } else setOpen(!isOpen, false); }
        else if (e.key === 'Escape' && isOpen) { e.preventDefault(); e.stopPropagation(); commitText(); setOpen(false); } // closing keeps a typed date (Figma: field and calendar stay in sync); Esc never throws the typing away
        else if (e.key === 'Tab' && isOpen) setOpen(false);
      }} {...rest} />
  ) : null;
  return fld.wrap(
    <div ref={rootRef} id={id} className={cx('ifs-select', `ifs-select--${size}`, 'ifs-datepicker', typeable && 'ifs-datepicker--typeable', fld.rootClass)} style={fld.rootStyle}>
      <Trigger size={size} label={label} placeholder={placeholder} filled={filled} iconLeft={iconLeft} isOpen={isOpen} error={err} disabled={disabled}
        required={required} clearable={clearable} onClear={clear} showClear={typeable && !!text} state={state} triggerRef={trigRef} input={input}
        {...(typeable ? {} : comboAria)}
        onClick={() => { if (typeable) { inputRef.current && inputRef.current.focus(); if (!isOpen) setOpen(true); } else setOpen(!isOpen); }}
        onKeyDown={typeable ? undefined : e => {
          if (disabled) return;
          if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); setOpen(true, true); }
          else if ((e.key === 'Backspace' || e.key === 'Delete') && clearable && filled) { e.preventDefault(); clear(); }
        }} {...(typeable ? {} : { ...rest, onFocus, onBlur })}>{shown || null}</Trigger>
      {isOpen && (
        <Floating anchorRef={rootRef} floatRef={floatRef} position={listPosition} matchWidth={false}>
        <div id={popId} role="dialog" aria-label={ariaLabel || label || 'Choose date'} className={cx('ifs-datepicker__popover', `ifs-datepicker__popover--${listPosition}`, showApply && 'ifs-datepicker__popover--apply')}
          onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); commitText(); setOpen(false); focusField(); } }}>
          <Calendar key={kbdOpen ? 'kbd' : 'ptr'} value={calValue} onChange={onPick} range={range} today={today} events={events} min={min} max={max} disabledDates={disabledDates}
            month={viewMonth} onMonthChange={setViewMonth} autoFocus={!state && (!typeable || kbdOpen)} />
          {showApply && <IFS.Button type="secondary" size="m" className="ifs-datepicker__apply" disabled={!canApply}
            disabledReason={false} /* AC-U6, rule 9.10: a plain use (owner Dec 10): Apply waits for a date to be picked, which the open calendar shows */
            onClick={() => { setVal(draft); setText(null); setTypedErr(null); done(); }}>{applyLabel}</IFS.Button>}
        </div>
        </Floating>
      )}
    </div>
  );
}

// ---------- TimePicker ----------

// Figma: Time picker (Composition 15497:12972, anatomy 15497:13020, Usage 15497:13040, A11y 15497:13085), 2.0.11 (SO-22).
// A typeable field (the select-family field shell, clock icon) whose list suggests round times; any valid time can be typed, a pick is never forced.
// Props: value "HH:mm" (24-hour, or null) / defaultValue / onChange(value), label ("Time"), placeholder, size m (default) | l | xl,
// step (minutes between suggestions, default 15: :00 :15 :30 :45), min / max ("HH:mm"), hour12 (default: as the locale writes times, rule 8.30),
// format(value) (default IFS.format.time; with hour12 set, the locale's time in that clock), clearable, error, warning, disabled, required, description, listPosition, aria-label.
// The list: an AM / PM SegmentedControl on top (12-hour locales only; the 24-hour list has no switch), then the suggestions narrowed by what is
// typed, with a check on the applied time. Keys: ↓ / ↑ move through the suggestions, Enter picks (or reads the typed time), Esc closes and keeps the typed time (TP-2), a / p switch the period.
// The accessible name adds the format (", hh:mm" or ", hh:mm AM or PM"); a time that cannot be read is explained under the field. Not for durations:
// use a NumberField with a unit.
const tpPad = n => String(n).padStart(2, '0');
const tpToDate = v => { const [h, m] = String(v).split(':').map(Number); return new Date(2000, 0, 1, h, m); };
const tpMin = v => { const [h, m] = String(v).split(':').map(Number); return h * 60 + m; };
function tpHour12(locale) {
  try { const o = new Intl.DateTimeFormat(locale, { hour: 'numeric' }).resolvedOptions(); return o.hour12 != null ? o.hour12 : /h1[12]/.test(o.hourCycle || ''); } catch (e) { return true; }
}
// "9", "9:30", "930", "9.30", "21:30", "9:30 pm", "9p" → "HH:mm"; null when it is not a time. A 12-hour entry without a / p takes `period`.
function tpParse(t, { hour12, period } = {}) {
  const s = String(t).trim().toLowerCase().replace(/\s+/g, ' ');
  const m = s.match(/^(\d{1,2})(?:[:.h ]?(\d{2}))?\s*(a|p|am|pm|a\.m\.|p\.m\.)?$/) || s.match(/^(\d{1,2})(\d{2})\s*(a|p|am|pm)?$/);
  if (!m) return null;
  let h = Number(m[1]); const min = m[2] != null ? Number(m[2]) : 0; const ap = m[3] ? m[3][0] : null;
  if (min > 59) return null;
  if (ap) { if (h < 1 || h > 12) return null; h = (h % 12) + (ap === 'p' ? 12 : 0); }
  else if (hour12 && h >= 1 && h <= 12 && period) h = (h % 12) + (period === 'pm' ? 12 : 0);
  if (h > 23) return null;
  return `${tpPad(h)}:${tpPad(min)}`;
}
function TimePicker({ value, defaultValue = null, onChange, label = 'Time', placeholder, size = 'm', step = 15, min, max, hour12: hour12Prop,
  format: formatProp, clearable = true, error, warning, disabled, required, description, listPosition = 'down', state,
  className, style, id, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy, onFocus, onBlur, ...rest }) {
  const locale = (IFS.format.configure && IFS.format.configure().locale) || undefined;
  const hour12 = hour12Prop != null ? !!hour12Prop : tpHour12(locale);
  const format = formatProp || (hour12Prop == null ? v => IFS.format.time(tpToDate(v))
    : v => new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', hour12 }).format(tpToDate(v)));
  const [val, setVal] = useControlled(value, defaultValue, onChange);
  const [query, setQuery] = useState(null); // null = not typing: the field shows the formatted value
  const [typedErr, setTypedErr] = useState(null);
  const [period, setPeriod] = useState(() => (val && tpMin(val) >= 720 ? 'pm' : 'am'));
  const rootRef = useRef(null), floatRef = useRef(null), inputRef = useRef(null), listRef = useRef(null);
  const listId = useUid('ifs-time-list');
  const out = v => (min && tpMin(v) < tpMin(min)) || (max && tpMin(v) > tpMin(max));
  const label12 = v => format(v).replace(/\s*[AaPp]\.?\s?[Mm]\.?$/, '').replace(/^[AaPp]\.?[Mm]\.?\s*/, ''); // the row without its period (the switch shows it)
  const all = useMemo(() => {
    const r = []; for (let t = 0; t < 1440; t += Math.max(1, step)) r.push(`${tpPad(Math.floor(t / 60))}:${tpPad(t % 60)}`);
    return r.filter(v => !out(v));
  }, [step, min, max]);
  const digits = String(query || '').replace(/\D/g, '');
  const typedAp = /[ap]/i.test(query || '') ? (/p/i.test(query) ? 'pm' : 'am') : null;
  const listPeriod = typedAp || period;
  const opts = all
    .filter(v => !hour12 || (listPeriod === 'pm' ? tpMin(v) >= 720 : tpMin(v) < 720))
    .filter(v => !digits || (hour12 ? label12(v) : format(v)).replace(/\D/g, '').startsWith(digits))
    .map(v => ({ value: v, label: hour12 ? label12(v) : format(v) }));
  const dd = useDropdown({ disabled, opts, firstIndex: () => { if (!val) return -1; const i = opts.findIndex(o => tpMin(o.value) >= tpMin(val)); return i; } }); // opens on the applied time, or the next suggestion after it
  scrollActive(listRef, dd.active, dd.scrollTo, dd.isOpen);
  useEffect(() => { if (val) setPeriod(tpMin(val) >= 720 ? 'pm' : 'am'); }, [val]);
  const example = format('09:30');
  const read = t => {
    if (!String(t).trim()) return { ok: true, value: null };
    const v = tpParse(t, { hour12, period: listPeriod });
    if (!v) return { ok: false, msg: `Enter a time, for example ${example}` };
    if (out(v)) return { ok: false, msg: min && max ? `Enter a time from ${format(min)} to ${format(max)}` : min ? `Enter ${format(min)} or later` : `Enter ${format(max)} or earlier` };
    return { ok: true, value: v };
  };
  const close = () => dd.setOpen(false);
  const commit = () => {
    if (query == null) return true;
    const r = read(query);
    if (!r.ok) { setTypedErr(r.msg); return false; }
    setTypedErr(null); setQuery(null);
    if (r.value !== val) setVal(r.value);
    return true;
  };
  const pick = o => { setVal(o.value); setQuery(null); setTypedErr(null); close(); inputRef.current && inputRef.current.focus(); };
  useOutside(dd.isOpen, [rootRef, floatRef], () => { commit(); close(); });
  const onKeyDown = e => {
    const k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); if (!dd.isOpen) dd.open(); else dd.step(k === 'ArrowDown' ? 1 : -1); }
    else if (k === 'Enter') {
      e.preventDefault();
      if (dd.isOpen && dd.active >= 0 && opts[dd.active]) pick(opts[dd.active]);
      else if (commit()) close();
    } else if (k === 'Escape' && dd.isOpen) { e.preventDefault(); e.stopPropagation(); commit(); close(); } // TP-2 (owner Dec 8): Esc keeps the typed time, as DatePicker else if (k === 'Tab') { commit(); if (dd.isOpen) close(); } // leaving by Tab applies a valid typed time, or shows why it cannot
  };
  // the list closed while focus is elsewhere (it was in the list, or the page took it): read the typed time then too
  useEffect(() => { if (!dd.isOpen && query != null && inputRef.current && document.activeElement !== inputRef.current) commit(); }, [dd.isOpen]);
  const fmtWords = hour12 ? 'hh:mm AM or PM' : 'hh:mm';
  const visibleLabel = (size === 'm' || size === 'l' || size === 'xl') && label != null && !ariaLabel && !labelledBy;
  const err = error || typedErr || undefined;
  const fld = useSelectField({ size, label: visibleLabel ? <>{label}<span className="ifs-sr-only">, {fmtWords}</span></> : label,
    description, error: err, warning, required, disabled, labelledBy, className, style, name: 'TimePicker',
    ariaLabel: visibleLabel || labelledBy ? undefined : `${ariaLabel || label}, ${fmtWords}`, focus: () => inputRef.current && inputRef.current.focus() });
  const filled = !!val;
  const shown = query != null ? query : (val ? format(val) : '');
  return fld.wrap(
    <div ref={rootRef} id={id} className={cx('ifs-select', `ifs-select--${size}`, 'ifs-combobox', 'ifs-timepicker', fld.rootClass)} style={fld.rootStyle}>
      <Trigger size={size} label={label} filled={filled} iconLeft="system-clock-time" isOpen={dd.isOpen} error={err} disabled={disabled} required={required}
        clearable={clearable} state={state} showClear={!!query}
        onClear={() => { if (query) { setQuery(''); setTypedErr(null); dd.setActive(-1); } else { setVal(null); setQuery(null); setTypedErr(null); } inputRef.current && inputRef.current.focus(); }}
        onClick={() => { if (!disabled) { inputRef.current && inputRef.current.focus(); if (!dd.isOpen) dd.open(true); } }}
        input={<input ref={inputRef} className="ifs-select__input" value={shown} placeholder={placeholder} disabled={disabled} inputMode="text"
          autoComplete="off" spellCheck={false} role="combobox" aria-autocomplete="list" aria-expanded={dd.isOpen} aria-controls={dd.isOpen ? listId : undefined}
          {...fld.aria} aria-required={required || undefined} aria-invalid={err ? true : undefined}
          aria-activedescendant={dd.isOpen && dd.active >= 0 ? `${listId}-${dd.active}` : undefined}
          onChange={e => { setQuery(e.target.value); setTypedErr(null); dd.setOpen(true); dd.setActive(-1); }}
          onFocus={onFocus}
          onBlur={e => { onBlur && onBlur(e); if (!(floatRef.current && e.relatedTarget && floatRef.current.contains(e.relatedTarget))) { commit(); close(); } }}
          onKeyDown={onKeyDown} {...rest} />} />
      {dd.isOpen && <Floating anchorRef={rootRef} floatRef={floatRef} position={listPosition} flip>
        <div className="ifs-timepicker__popover" onMouseDown={e => e.preventDefault()}>
          {hour12 && <SegmentedControl size="s" fullWidth aria-label="Period" value={listPeriod} narrowSelect={false}
            options={[{ value: 'am', label: 'AM' }, { value: 'pm', label: 'PM' }]}
            onChange={p => { setPeriod(p); dd.setActive(-1); if (query != null) setQuery(query.replace(/\s*[ap]\.?m?\.?\s*$/i, '')); inputRef.current && inputRef.current.focus(); }} />}
          <OptionList id={listId} opts={opts} isSelected={o => o.value === val} active={dd.active} onPick={pick}
            listPosition={listPosition} listSize="s" listRef={listRef}
            empty={<div className="ifs-select__empty-state" role="status"><div className="ifs-select__empty-title">No suggested times</div></div>} />
        </div>
      </Floating>}
    </div>
  );
}

// ---------- Menu ----------
// One list (main or submenu) of Menu rows.
function MenuList({ items, label, width, size = 's', onRun, listRef, sub, setSub, submenuSide }) {
  const btns = useRef([]);
  const enabled = () => btns.current.map((b, k) => (b && !b.disabled ? k : -1)).filter(k => k >= 0);
  const focusAt = i => { const b = btns.current[i]; b && b.focus(); };
  const ta = useTypeahead();
  const onKeyDown = (e, i, it) => {
    const en = enabled(), at = en.indexOf(i);
    if (isTypeKey(e)) { const j = ta(e.key, items.map((x, k) => (en.includes(k) ? labelText(x) : null)), i); if (j >= 0) { e.preventDefault(); focusAt(j); } return; } // typeahead (3-G)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); focusAt(en[(at + (e.key === 'ArrowDown' ? 1 : -1) + en.length) % en.length]); }
    else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); focusAt(e.key === 'Home' ? en[0] : en[en.length - 1]); }
    else if (it.items && (e.key === (submenuSide === 'left' ? 'ArrowLeft' : 'ArrowRight'))) { e.preventDefault(); setSub && setSub(i); }
  };
  return (
    <div ref={listRef} role="menu" aria-label={label} className={cx('ifs-menu__list', !width && `ifs-menu__list--${size}`)} style={width ? { width } : undefined}>
      {items.map((it, i) => {
        if (it.divider) return <div key={`d${i}`} role="separator" className="ifs-menu__divider" />;
        if (it.title) return <div key={`t${i}`} role="presentation" className="ifs-menu__title">{it.title}</div>;
        const Tag = it.href && !it.items ? 'a' : 'button'; // 4-A (Dec 9): an item with href is a link (a menu of pages, e.g. the breadcrumb's hidden levels)
        const b = (
          <Tag key={`i${i}`} ref={el => (btns.current[i] = el)} type={Tag === 'button' ? 'button' : undefined} href={Tag === 'a' ? it.href : undefined} role={it.selected != null ? 'menuitemcheckbox' : 'menuitem'}
            aria-checked={it.selected != null ? !!it.selected : undefined} disabled={it.disabled} aria-haspopup={it.items ? 'menu' : undefined}
            aria-expanded={it.items ? sub === i : undefined} data-state={it.state}
            className={cx('ifs-menu__item', (it.danger || it.destructive) && 'is-danger', it.selected && 'is-selected', sub === i && 'is-open', it.description && 'has-description')}
            onMouseEnter={() => setSub && setSub(it.items ? i : null)}
            onKeyDown={e => onKeyDown(e, i, it)}
            onClick={e => { e.stopPropagation(); if (it.disabled) return; if (it.items) { setSub && setSub(i); return; } onRun(it, e); }}>
            {it.prefix}
            {it.icon && <IFS.Icon name={it.icon} size={16} className="ifs-menu__icon" />}
            <span className="ifs-menu__text">
              <span className="ifs-menu__label">{it.label}</span>
              {it.description && <span className="ifs-menu__description">{it.description}</span>}
            </span>
            {it.shortcut && <span className="ifs-menu__shortcut">{it.shortcut}</span>}
            {it.items && <IFS.Icon name={submenuSide === 'left' ? 'arrow-caret-left-filled' : 'arrow-caret-right-filled'} size={16} className="ifs-menu__caret" />}
            {it.selected && <IFS.Icon name="system-check" size={12} className="ifs-menu__check" />}
          </Tag>
        );
        return it.disabled && it.reason && IFS.Tooltip
          ? <IFS.Tooltip key={`i${i}`} content={it.reason} type="right"><span className="ifs-menu__wrap">{b}</span></IFS.Tooltip> : b;
      })}
    </div>
  );
}

// Figma: single-select-list-molecule (445715ff…, 153:62054) of single-select-list-atom (1e822b07…, 153:61939), Size S (32):
// 4px padding, radius 4, the level 2 dark glass (--color-surface-elevation-1, black 85; SP6 Nov 30, Q1 Dec 1), the solid level 2 edge --color-border-floating (Q2, Dec 1), --blur-80;
// rows Body/M/regular in --color-text at rest, on hover and when picked (3-E4, owner Dec 8); hover = --color-state-menu-hover (Dark white 20, Light the normal hover).
// Menu is the one shared list (owner Dec 8): menu buttons open it; Select, MultiSelect and Combobox open the same list look (OptionList above), with the same
// option variants (1 line, or 2 lines with a description, the check on the first line: 3-E, 3-E5), group titles (12 bold capitals, 3-E2) and a divider before each new group.
// A dropdown of commands anchored to a trigger. Rendered at the end of <body> (Floating), so no scrolling or blurred parent clips it.
// Props: items = [{ label, icon, shortcut (Figma show-shortcut), description (Figma description line), danger, disabled, reason (tooltip on
// a disabled item), selected (check), prefix (node before the label), items (submenu), keepOpen, onClick(item, event), hidden }
//   | { divider: true } | { title: 'Group' } (a list group title: not focusable, a divider is added before every one but the first, 3-E)],
// trigger (element; gets aria-haspopup/aria-expanded and the pressed look) or anchor (DOMRect or element, for menus opened elsewhere)
// or inline (just the list, in place: galleries and custom popovers),
// open / defaultOpen / onOpenChange, onSelect(item), align end|start, position down|up (flips when there is no room),
// size s (200, action menus) | l (320 = popover width, items with descriptions), label (accessible name).
// more (true or a label): the standard "more actions" trigger, a ghost S IconButton with ⋯ (system-dots-horizont; owner Dec 10, DD-U6: kept,
// Figma's ⋮ swaps in the Figma pass).
// Item extras: destructive (red, moved last after a divider), copy (a "Copy link" item: shows "Copied" ✓ for 2 s and stays open),
// submenu (same as items), href (4-A, Dec 9: the item is a link, for a menu of pages). width (px) only for a one-off fixed width; prefer size.
// The one menu of the kit (2.0.3: replaces ActionMenu, CommentMenu, CooperMenu and the comment/thread ⋯ menus).
// Keyboard: ↑/↓ move, Home/End, Enter/Space run, → / ← open / close a submenu, Esc closes and refocuses the trigger, a letter moves to the next item
// starting with it (typeahead, 3-G).
function Menu({ items = [], trigger, more, anchor, inline = false, open, defaultOpen = false, onOpenChange, onSelect, align = 'end', position = 'down',
  size = 's', width, label = 'Menu', className, style }) {
  const [isOpen, setOpenRaw] = useControlled(open, defaultOpen, onOpenChange);
  const [sub, setSub] = useState(null);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef();
  useEffect(() => () => clearTimeout(copyTimer.current), []);
  const fireCopied = () => { setCopied(true); clearTimeout(copyTimer.current); copyTimer.current = setTimeout(() => setCopied(false), 2000); };
  if (!trigger && more) trigger = <IFS.IconButton type="ghost" size="s" icon="system-dots-horizont" label={typeof more === 'string' ? more : label} />;
  const norm = arr => {
    const shown = arr.filter(it => it && !it.hidden);
    const ok = shown.filter(it => !it.destructive), bad = shown.filter(it => it.destructive);
    const joined = groupDividers([...ok, ...(ok.length && bad.length && !ok[ok.length - 1].divider ? [{ divider: true }] : []), ...bad]);
    return joined.map(it => (it.divider || it.title) ? it : {
      ...it, danger: it.danger || it.destructive, items: Array.isArray(it.items) ? norm(it.items) : Array.isArray(it.submenu) ? norm(it.submenu) : undefined,
      ...(it.copy ? { keepOpen: true, label: copied ? 'Copied' : (it.label || 'Copy link'), icon: copied ? 'system-check' : (it.icon || 'system-link'),
        onClick: (x, e) => { fireCopied(); it.onClick && it.onClick(x, e); } } : {}),
    });
  };
  const rootRef = useRef(null), floatRef = useRef(null), listRef = useRef(null);
  const anchorRef = useMemo(() => ({ get current() {
    if (!anchor) return rootRef.current;
    return typeof anchor.getBoundingClientRect === 'function' ? anchor : { getBoundingClientRect: () => anchor };
  } }), [anchor]);
  const setOpen = v => { if (v !== isOpen) setOpenRaw(v); if (!v) setSub(null); };
  const ex = IFS.useExit(isOpen, '--motion-duration-50'); // M3: menus close in 50, fade only
  const focusTrigger = () => { const t = rootRef.current && rootRef.current.querySelector('button,[tabindex]'); t && t.focus(); };
  useOutside(isOpen, [rootRef, floatRef], () => setOpen(false));
  useEffect(() => {
    if (!isOpen) return;
    const id = requestAnimationFrame(() => {
      const f = listRef.current && listRef.current.querySelector('.ifs-menu__item:not(:disabled)');
      if (f) f.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(id);
  }, [isOpen]);
  const list = norm(items);
  const subItems = sub != null && list[sub] && list[sub].items ? list[sub].items : null;
  const side = align === 'end' ? 'left' : 'right';
  const run = (it, e) => { if (!it.keepOpen) { setOpen(false); if (trigger) focusTrigger(); } if (it.onClick) it.onClick(it, e); if (onSelect) onSelect(it); };
  const body = (
    <div className={cx('ifs-menu__panel', side === 'left' && 'ifs-menu__panel--left', inline && className)} style={inline ? style : undefined}
      onKeyDown={e => {
        if (e.key === 'Escape' && !inline) { e.preventDefault(); e.stopPropagation(); if (subItems) { setSub(null); return; } setOpen(false); focusTrigger(); }
        else if (e.key === 'Tab' && !inline) setOpen(false);
      }}>
      <MenuList items={list} label={label} width={width} size={size} onRun={run} listRef={listRef} sub={sub} setSub={setSub} submenuSide={side} />
      {subItems && <MenuList items={subItems} label={list[sub].label} width={width} size={size} onRun={run} submenuSide={side} />}
    </div>
  );
  if (inline) return body;
  const panel = ex.mounted && (
    <Floating anchorRef={anchorRef} floatRef={floatRef} position={position} matchWidth={false} align={align} flip leaving={ex.leaving}>
      {body}
    </Floating>
  );
  if (!trigger) return panel || null;
  const t = React.isValidElement(trigger) ? React.cloneElement(trigger, {
    'aria-haspopup': 'menu', 'aria-expanded': !!isOpen, 'data-state': isOpen ? 'pressed' : trigger.props['data-state'],
    onClick: e => { trigger.props.onClick && trigger.props.onClick(e); if (!e.defaultPrevented) setOpen(!isOpen); },
    onKeyDown: e => { trigger.props.onKeyDown && trigger.props.onKeyDown(e); if (e.key === 'ArrowDown' && !isOpen) { e.preventDefault(); setOpen(true); } },
  }) : trigger;
  return (
    <span ref={rootRef} className={cx('ifs-menu', className)} style={style} onClick={e => e.stopPropagation()}>
      {t}{panel}
    </span>
  );
}

Object.assign(IFS, { useScrollFade, Menu, Select, MultiSelect, Combobox, SegmentedControl, Chip, ChipRow, Calendar, DatePicker, TimePicker });
export { Menu, Select, MultiSelect, Combobox, SegmentedControl, Chip, ChipRow, Calendar, DatePicker, TimePicker };
