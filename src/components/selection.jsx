import React from 'react';
import { createPortal } from 'react-dom';
import { IFS } from './registry.js';
// Selection family.
const { useState, useRef, useEffect, useLayoutEffect, useMemo } = React;
const cx = (...a) => IFS.cx(...a);
let uid = 0;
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
function Trigger({ size, label, placeholder, filled, children, iconLeft, isOpen, loading, error, disabled, readOnly, clearable, onClear, state, triggerRef, valueTitle, input, required, ...rest }) {
  const mark = required ? <IFS.RequiredMark /> : null;
  const forcedOpen = state === 'open';
  return (
    <div ref={triggerRef} tabIndex={input || disabled ? -1 : 0} aria-disabled={disabled || undefined} data-state={state}
      className={cx('ifs-select__trigger', (isOpen || forcedOpen) && 'is-open', filled && 'is-filled', error && 'is-error', loading && 'is-loading', disabled && 'is-disabled', readOnly && !disabled && 'is-readonly')} {...rest}>
      {size === 'xl' && label && <span className="ifs-select__label">{label}{mark}</span>}
      <span className="ifs-select__field">
        {iconLeft && <IFS.Icon name={iconLeft} size={12} className="ifs-select__icon" />}
        {input || (filled
          ? (typeof children === 'string' ? <span className="ifs-select__value" title={valueTitle || children}>{children}</span> : children)
          : <span className="ifs-select__value is-placeholder">{size === 'quiet' && label ? <>{label}{mark}</> : placeholder}</span>)}
        {loading
          ? <IFS.Icon name="system-loader" size={12} className="ifs-select__loader" />
          : <>
            {clearable && filled && !disabled && (
              <IFS.IconButton icon="system-close" type="ghost" size="s" label="Clear" tabIndex={-1} className="ifs-select__clear"
                onMouseDown={e => e.preventDefault()} onClick={e => { e.stopPropagation(); onClear(); }} />)}
            <IFS.Icon name={isOpen || forcedOpen ? 'arrow-caret-up-filled' : 'arrow-caret-down-filled'} size={16} className="ifs-select__caret" /* 16 like other control icons (Nov 19, was 12) */ />
          </>}
      </span>
    </div>
  );
}

// Figma: single-select-list-atom (153:61939) / multiple-select-list-atom (3273:32692) inside the list molecules.
function OptionList({ id, opts, isSelected, active, onPick, multi, listPosition, listSize, listTitle, listRef, empty }) {
  return (
    <div ref={listRef} id={id} role="listbox" aria-multiselectable={multi || undefined}
      className={cx('ifs-select__list', `ifs-select__list--${listPosition}`, `ifs-select__list--${listSize}`)}
      onMouseDown={e => e.preventDefault()}>
      {listTitle && <div className="ifs-select__list-title" role="presentation">{listTitle}</div>}
      {opts.length === 0 && empty}
      {opts.map((o, i) => {
        if (o.divider) return <div key={`d${i}`} role="separator" className="ifs-select__divider" />;
        if (o.title != null) return <div key={`t${i}`} role="presentation" className="ifs-select__list-title">{o.title}</div>;
        const sel = !o.action && isSelected(o);
        return (
          <div key={o.action ? `a${i}` : String(o.value)} id={`${id}-${i}`} data-index={i} role="option" aria-selected={o.action ? undefined : sel} aria-disabled={o.disabled || undefined}
            className={cx('ifs-select__option', sel && 'is-selected', i === active && 'is-active', o.disabled && 'is-disabled', o.action && 'ifs-select__option--action', o.danger && 'is-danger', o.description && 'has-description')}
            onClick={() => !o.disabled && onPick(o)}>
            {multi && !o.action && <span className="ifs-select__check" aria-hidden="true">{sel && <IFS.Icon name="system-check" size={12} />}</span>}
            {o.icon && <IFS.Icon name={o.icon} size={listSize === 'l' ? 16 : 12} />}
            {o.description
              ? <span className="ifs-select__option-text"><span className="ifs-select__option-label" title={o.label}>{o.label}</span><span className="ifs-select__option-desc">{o.description}</span></span>
              : <span className="ifs-select__option-label" title={o.label}>{o.label}</span>}
            {!multi && sel && <IFS.Icon name="system-check" size={12} className="ifs-select__option-check" />}
          </div>
        );
      })}
    </div>
  );
}

// Tags in the multiple-select trigger (badge-atom Color=White, Size=M (24)): as many as fit (max `max`), then "+N".
function Tags({ items, max }) {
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
  return (
    <span className="ifs-select__tags" ref={boxRef}>
      {shown.map(o => <span key={String(o.value)} className="ifs-select__tag" title={o.label}>{o.label}</span>)}
      {rest.length > 0 && <span className="ifs-select__tag" title={rest.map(o => o.label).join('\n')}>+{rest.length}</span>}
      <span className="ifs-select__tags-measure" ref={measRef} aria-hidden="true">
        {items.slice(0, max).map(o => <span key={String(o.value)} className="ifs-select__tag">{o.label}</span>)}
        <span className="ifs-select__tag">+{items.length}</span>
      </span>
    </span>
  );
}

// Keyboard + open state shared by the dropdowns.
function useDropdown({ open, defaultOpen, onOpenChange, disabled, opts, firstIndex }) {
  const [isOpen, setOpenRaw] = useControlled(open, defaultOpen, onOpenChange);
  const [active, setActive] = useState(-1);
  const setOpen = v => { if (disabled && v) return; if (v !== isOpen) setOpenRaw(v); if (!v) setActive(-1); };
  const move = (from, dir) => {
    const n = opts.length; if (!n) return -1;
    for (let k = 1; k <= n; k++) { const i = ((from < 0 ? (dir > 0 ? -1 : n) : from) + dir * k + n * k) % n; if (!opts[i].disabled) return i; }
    return -1;
  };
  return { isOpen, setOpen, active, setActive, move, open: () => { setOpen(true); setActive(firstIndex()); } };
}
function scrollActive(listRef, active) {
  useEffect(() => {
    const el = listRef.current && listRef.current.querySelector(`[data-index="${active}"]`);
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  }, [active]);
}

// Base for Select and MultiSelect.
function SelectBase({ multi, options = [], value, defaultValue, onChange, open, defaultOpen = false, onOpenChange,
  size: sizeProp = 'm', variant, label, placeholder, iconLeft, clearable = true, loading, error, warning, disabled, readOnly, required, maxTags = 5,
  listPosition = 'down', listTitle, listSize = 's', state, className, style, id, description, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy, ...rest }) {
  const { quiet, sz: size } = useQuiet(sizeProp, variant, multi ? 'MultiSelect' : 'Select');
  const opts = useMemo(() => groupDividers(options.map(norm)), [options]);
  const [val, setVal] = useControlled(value, defaultValue !== undefined ? defaultValue : (multi ? [] : null), onChange);
  const values = multi ? (val || []) : (val == null ? [] : [val]);
  const isSelected = o => !o.divider && o.title == null && values.includes(o.value);
  const listId = useUid('ifs-select-list');
  const rootRef = useRef(null), trigRef = useRef(null), listRef = useRef(null), floatRef = useRef(null);
  const dd = useDropdown({ open, defaultOpen, onOpenChange, disabled: disabled || readOnly, opts,
    firstIndex: () => { const i = opts.findIndex(o => !o.action && isSelected(o) && !o.disabled); return i >= 0 ? i : opts.findIndex(o => !o.disabled); } });
  useOutside(dd.isOpen, [rootRef, floatRef], () => dd.setOpen(false));
  scrollActive(listRef, dd.active);

  const pick = o => {
    if (o.action) { dd.setOpen(false); if (o.onClick) o.onClick(o); return; }
    if (multi) setVal(isSelected(o) ? values.filter(v => v !== o.value) : [...values, o.value], o);
    else { setVal(o.value, o); dd.setOpen(false); }
  };
  const clear = () => setVal(multi ? [] : null);
  const onKeyDown = e => {
    if (disabled || readOnly) return;
    const k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); if (!dd.isOpen) dd.open(); else dd.setActive(dd.move(dd.active, k === 'ArrowDown' ? 1 : -1)); }
    else if ((k === 'Home' || k === 'End') && dd.isOpen) { e.preventDefault(); dd.setActive(dd.move(-1, k === 'Home' ? 1 : -1)); }
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (dd.isOpen && dd.active >= 0) pick(opts[dd.active]); else if (dd.isOpen) dd.setOpen(false); else dd.open(); }
    else if (k === 'Escape' && dd.isOpen) { e.preventDefault(); e.stopPropagation(); dd.setOpen(false); }
    else if (k === 'Tab' && dd.isOpen) dd.setOpen(false);
    else if ((k === 'Backspace' || k === 'Delete') && clearable && values.length) { e.preventDefault(); clear(); }
  };

  const selOpts = opts.filter(o => !o.action && !o.divider && isSelected(o));
  const filled = selOpts.length > 0;
  let content = null;
  if (filled && multi && quiet) content = <span className="ifs-select__value is-count">{selOpts.length} selected</span>;
  else if (filled && multi)
    content = <Tags items={selOpts} max={maxTags} />;
  else if (filled) content = selOpts[0].label;

  const fld = useSelectField({ size, label, description, error, warning, required, disabled, ariaLabel, labelledBy, className, style, name: multi ? 'MultiSelect' : 'Select', focus: () => trigRef.current && trigRef.current.focus() });
  return fld.wrap(
    <div ref={rootRef} id={id} className={cx('ifs-select', `ifs-select--${size}`, fld.rootClass)} style={fld.rootStyle}>
      <Trigger size={size} label={label} placeholder={placeholder /* rule 8.46: empty shows nothing; the label says what to pick */}
        filled={filled} iconLeft={iconLeft} isOpen={dd.isOpen} loading={loading} error={error} disabled={disabled} readOnly={readOnly} required={required}
        clearable={clearable && !readOnly} onClear={clear} state={state} triggerRef={trigRef}
        role="combobox" aria-haspopup="listbox" aria-expanded={dd.isOpen} aria-controls={dd.isOpen ? listId : undefined} aria-invalid={error ? true : undefined} aria-required={required || undefined} aria-readonly={readOnly || undefined}
        {...fld.aria} aria-activedescendant={dd.isOpen && dd.active >= 0 ? `${listId}-${dd.active}` : undefined}
        onClick={() => { if (!disabled && !readOnly) dd.isOpen ? dd.setOpen(false) : dd.open(); }} onKeyDown={onKeyDown} {...rest}>
        {content}
      </Trigger>
      {dd.isOpen && <Floating anchorRef={rootRef} floatRef={floatRef} position={listPosition}>
        <OptionList id={listId} opts={opts} isSelected={isSelected} active={dd.active} onPick={pick} multi={multi}
          listPosition={listPosition} listSize={listSize} listTitle={listTitle} listRef={listRef} />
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
  emptyTitle, emptyText = 'You might be looking for', suggestions = [], state, className, style, id,
  filter = (o, q) => o.label.toLowerCase().includes(q.toLowerCase()), description, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy, ...rest }) {
  const all = useMemo(() => groupDividers(options.map(norm)), [options]);
  const [val, setVal] = useControlled(value, defaultValue, onChange);
  const selected = all.find(o => !o.divider && o.title == null && o.value === val);
  const [query, setQuery] = useState(defaultQuery); // null = not typing, show the selected label
  const opts = query ? all.filter(o => !o.divider && o.title == null && filter(o, query)) : all; // typing drops group titles and dividers
  const listId = useUid('ifs-combo-list');
  const rootRef = useRef(null), listRef = useRef(null), inputRef = useRef(null), floatRef = useRef(null);
  const dd = useDropdown({ disabled, opts, defaultOpen,
    firstIndex: () => { const i = opts.findIndex(o => o.value === val && !o.disabled); return i >= 0 ? i : opts.findIndex(o => !o.disabled); } });
  const close = () => { dd.setOpen(false); setQuery(null); };
  useOutside(dd.isOpen, [rootRef, floatRef], close);
  scrollActive(listRef, dd.active);
  const pick = o => { setVal(o.value, o); close(); };
  const onKeyDown = e => {
    const k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); if (!dd.isOpen) dd.open(); else dd.setActive(dd.move(dd.active, k === 'ArrowDown' ? 1 : -1)); }
    else if (k === 'Enter' && dd.isOpen && dd.active >= 0 && opts[dd.active]) { e.preventDefault(); pick(opts[dd.active]); }
    else if (k === 'Escape' && dd.isOpen) { e.preventDefault(); e.stopPropagation(); close(); }
    else if (k === 'Tab' && dd.isOpen) close();
  };
  const text = query != null ? query : (selected ? selected.label : '');
  const fld = useSelectField({ size, label, description, error, warning, required, disabled, ariaLabel, labelledBy, className, style, name: 'Combobox', focus: () => inputRef.current && inputRef.current.focus() });
  return fld.wrap(
    <div ref={rootRef} id={id} className={cx('ifs-select', `ifs-select--${size}`, 'ifs-combobox', fld.rootClass)} style={fld.rootStyle}>
      <Trigger size={size} label={label} filled={!!selected} iconLeft={iconLeft} isOpen={dd.isOpen} loading={loading} error={error}
        disabled={disabled} required={required} clearable={clearable} state={state} onClear={() => { setVal(null); setQuery(null); }}
        onClick={() => { if (!disabled) { inputRef.current && inputRef.current.focus(); if (!dd.isOpen) dd.open(); } }}
        input={<input ref={inputRef} className="ifs-select__input" value={text} placeholder={placeholder} disabled={disabled}
          role="combobox" aria-autocomplete="list" aria-expanded={dd.isOpen} aria-controls={dd.isOpen ? listId : undefined /* audit final L7: only while the list (or its Searching… status) is in the page */} {...fld.aria} aria-required={required || undefined}
          aria-invalid={error ? true : undefined} aria-activedescendant={dd.isOpen && dd.active >= 0 ? `${listId}-${dd.active}` : undefined}
          onChange={e => { setQuery(e.target.value); dd.setOpen(true); dd.setActive(-1); }}
          onKeyDown={onKeyDown} {...rest} />} />
      {dd.isOpen && <Floating anchorRef={rootRef} floatRef={floatRef} position={listPosition}>{loading
        ? <div id={listId} className={cx('ifs-select__list', `ifs-select__list--${listPosition}`)} role="status"><div className="ifs-select__searching">Searching…</div></div>
        : <OptionList id={listId} opts={opts} isSelected={o => o.value === val} active={dd.active} onPick={pick}
          listPosition={listPosition} listSize={listSize} listTitle={opts.length ? (query ? resultsTitle : listTitle) : null} listRef={listRef}
          empty={<div className="ifs-select__empty-state" role="status">
            <div className="ifs-select__empty-title">{emptyTitle || (query ? `No results for “${query}”` : 'No matches')}</div>
            {suggestions.length > 0 && <div className="ifs-select__empty-body">
              <div className="ifs-select__empty-text">{emptyText}</div>
              <div className="ifs-select__empty-chips">{suggestions.map(t => <Chip key={t} tabIndex={-1} onClick={e => { e.preventDefault(); setQuery(t); dd.setActive(-1); }}>{t}</Chip>)}</div>
            </div>}
          </div>} />}</Floating>}
    </div>
  );
}

// Figma: segmented-control-organism (1387:244501) built from segmented-control-atom (1387:244511)
// Props: options = [{ value, label, iconLeft, iconRight, counter, disabled, state }] (strings allowed), value/defaultValue/onChange,
// size m (default; outer 40 / 36 / 32: segments at the control height plus a 2px track) | s (only in tight fixed-height bars such as the page and thin header, rule 14.15; outer 32 / 28 / 28: segments at the s height, 24 in Comfortable, decided Nov 26); fullWidth (stretches to its container; segments share the width equally). Arrow keys move the selection (radio group).
// iconOnly (2.0.6, D1): each option shows only its icon (o.icon or o.iconLeft, 16) in a square segment; o.label becomes the accessible name
// and the native tooltip. M size: the segments are squares 4 smaller than the control height inside the 2 track, so the control is --size-control-m outside.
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
            title={iconOnly ? (o.ariaLabel || o.label) : undefined}
            className={cx('ifs-segmented__item', sel && 'is-selected')}
            onClick={() => setVal(o.value, o)} onKeyDown={e => onKeyDown(e, i)}>
            {iconOnly ? <IFS.Icon name={o.icon || o.iconLeft} size={16} /> : <>
            {o.iconLeft && <IFS.Icon name={o.iconLeft} size={12} />}
            {o.label != null && <span>{o.label}</span>}
            {o.iconRight && <IFS.Icon name={o.iconRight} size={12} />}
            {o.counter != null && <span className="ifs-selection-counter">{o.counter}</span>}
            </>}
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
// indicator warning|danger|success|info (Figma "Show indicator"), counter (Figma show-counter), onRemove (makes the right icon a
// remove control, default system-close; Delete/Backspace also removes), disabled, state hover|pressed|focus.
function Chip({ children, selected, defaultSelected = false, onChange, iconLeft, iconRight, indicator, counter, onRemove, disabled, state, className, onClick, onKeyDown, ...rest }) {
  const [sel, setSel] = useControlled(selected, defaultSelected, onChange);
  const rightIcon = iconRight || (onRemove ? 'system-close' : null);
  return (
    <button type="button" aria-pressed={sel} disabled={disabled} data-state={state} className={cx('ifs-chip', sel && 'is-selected', className)}
      onClick={e => { onClick && onClick(e); if (!e.defaultPrevented) setSel(!sel); }}
      onKeyDown={e => { onKeyDown && onKeyDown(e); if (onRemove && (e.key === 'Delete' || e.key === 'Backspace')) { e.preventDefault(); onRemove(); } }} {...rest}>
      {indicator && <span className={cx('ifs-chip__indicator', `ifs-chip__indicator--${indicator}`)} />}
      {iconLeft && <IFS.Icon name={iconLeft} size={12} />}
      {children != null && <span>{children}</span>}
      {counter != null && <span className="ifs-selection-counter">{counter}</span>}
      {rightIcon && (onRemove
        ? <span className="ifs-chip__remove" role="button" aria-label="Remove" onClick={e => { e.stopPropagation(); e.preventDefault(); if (!disabled) onRemove(); }}><IFS.Icon name={rightIcon} size={12} /></span>
        : <IFS.Icon name={rightIcon} size={12} />)}
    </button>
  );
}

// ---------- ChipRow ----------
// A row of filter chips that stays on one line (3-B, owner Dec 8): the chips that fit show; the rest go behind a "+N" chip that opens a compact
// Popover (size="s", "More filters" with the count and ✕, 3-B2) listing them, each still removable (not a tooltip: a tooltip cannot hold buttons,
// WCAG 1.4.13). The "+N" sits outside the clipped row, so its popover is never clipped. Tables filter with their column filters by default; a chip
// filter row is only for a special table (or a map) that needs filters beyond its columns (rule 14.5).
// Props: children (Chip elements, usually removable, each with a key), label (accessible name of the group, default "Filters"),
// moreTitle (popover title, default "More filters"), moreLabel(n) (the +N chip's accessible name, default "n more filters").
function ChipRow({ children, label = 'Filters', moreTitle = 'More filters', moreLabel = n => `${n} more filters`, className, style, ...rest }) {
  const chips = React.Children.toArray(children).filter(Boolean);
  const boxRef = useRef(null), measRef = useRef(null);
  const [fit, setFit] = useState(chips.length);
  const key = chips.map(c => c.key).join('\u0000');
  useLayoutEffect(() => {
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
  }, [key]);
  const shown = chips.slice(0, fit), hidden = chips.slice(fit);
  return (
    <div ref={boxRef} role="group" aria-label={label} className={cx('ifs-chip-row', className)} style={style} {...rest}>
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

// Figma: date-picker-molecule (3406:9510) with date-atom (1440:5201) cells
// Props: value/defaultValue/onChange (Date; with range=true {start, end}), month/defaultMonth/onMonthChange (any Date in that month),
// today (Date), events ({ 'YYYY-MM-DD': ['danger','warning','info'] }), weekStartsOn (default: the user's locale, IFS.format.weekStart(); 0 = Sunday, 1 = Monday), min/max (Dates).
// Keyboard: arrows move a day/week, PageUp/PageDown change month, Home/End week start/end, Enter/Space select.
function Calendar({ value, defaultValue = null, onChange, range = false, month, defaultMonth, onMonthChange, today = new Date(),
  events = {}, weekStartsOn: weekStartProp, min, max, autoFocus, fill, className, ...rest }) {
  const weekStartsOn = weekStartProp != null ? weekStartProp : IFS.format.weekStart();
  const [val, setVal] = useControlled(value, defaultValue, onChange);
  const anchor = (range ? val && val.start : val) || today;
  const [view, setView] = useControlled(month, defaultMonth || new Date(anchor.getFullYear(), anchor.getMonth(), 1), onMonthChange);
  const vy = view.getFullYear(), vm = view.getMonth();
  const [focusDate, setFocusDate] = useState(startOfDay(anchor));
  const kbd = useRef(!!autoFocus);
  const gridRef = useRef(null);
  useEffect(() => {
    if (!kbd.current || !gridRef.current) return;
    const el = gridRef.current.querySelector('[tabindex="0"]');
    if (el) el.focus();
  });
  const first = new Date(vy, vm, 1);
  const offset = (first.getDay() - weekStartsOn + 7) % 7;
  const dim = new Date(vy, vm + 1, 0).getDate();
  const rows = Math.ceil((offset + dim) / 7);
  const start = addDays(first, -offset);
  const focusInView = focusDate.getFullYear() === vy && focusDate.getMonth() === vm ? focusDate : first;
  const out = d => (min && d < startOfDay(min)) || (max && d > startOfDay(max));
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
    else if (e.key === 'PageUp' || e.key === 'PageDown') { const n = e.key === 'PageUp' ? -1 : 1; next = new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate())); }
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
  return (
    <div className={cx('ifs-calendar', fill && 'ifs-calendar--fill', className)} {...rest}>
      <div className="ifs-calendar__head">
        <span className="ifs-calendar__title" aria-live="polite">{title}<IFS.Icon name="arrow-caret-down-filled" size={16} /></span>
        <span className="ifs-calendar__nav">
          <IFS.IconButton type="secondary" size="s" icon="arrow-chevron-left" label="Previous month" onClick={() => goMonth(-1)} />
          <IFS.IconButton type="secondary" size="s" icon="arrow-chevron-right" label="Next month" onClick={() => goMonth(1)} />
        </span>
      </div>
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
                <button key={c} type="button" role="gridcell" tabIndex={sameDay(d, focusInView) ? 0 : -1} disabled={out(d)}
                  aria-selected={isEnd || inRange || undefined} aria-current={sameDay(d, today) ? 'date' : undefined}
                  aria-label={IFS.format.date(d, { style: 'full' })}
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
      </div>
    </div>
  );
}

// DatePicker = select trigger (single-select-atom look) + Calendar popup (date-picker-molecule 3406:9510).
// Props: value/defaultValue/onChange (Date or {start,end} with range), open/defaultOpen/onOpenChange, size m|l|xl, variant default|quiet (as Select; size="s" a deprecated alias), label (above at m / l, as Select), description, warning (as Select),
// placeholder (none by default: an empty DatePicker shows nothing, rule 8.46), required (* after the visible label + aria-required, rule 14.4),
// format(date) → string, range, clearable, iconLeft (default system-calendar-date; null hides it), showApply (Figma show-apply-button:
// picks stay a draft until the full-width Apply button commits them), applyLabel, error, disabled, listPosition down|up, state,
// plus Calendar props (today, events, min, max).
function DatePicker({ value, defaultValue = null, onChange, open, defaultOpen = false, onOpenChange, size: sizeProp = 'm', variant, label, placeholder,
  format = d => IFS.format.date(d), range = false, clearable = true,
  iconLeft = 'system-calendar-date', showApply = false, applyLabel = 'Apply',
  error, warning, disabled, required, listPosition = 'down', state, today, events, min, max, className, style, id, description, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy, ...rest }) {
  const { sz: size } = useQuiet(sizeProp, variant, 'DatePicker');
  const [val, setVal] = useControlled(value, defaultValue, onChange);
  const [isOpen, setOpenRaw] = useControlled(open, defaultOpen, onOpenChange);
  const [draft, setDraft] = useState(val);
  const setOpen = v => { if (disabled && v) return; if (v && showApply) setDraft(val); if (v !== isOpen) setOpenRaw(v); };
  const rootRef = useRef(null), trigRef = useRef(null), floatRef = useRef(null);
  const popId = useUid('ifs-datepicker');
  useOutside(isOpen, [rootRef, floatRef], () => setOpen(false));
  const filled = range ? !!(val && val.start) : !!val;
  const text = !filled ? null : range ? `${format(val.start)} – ${val.end ? format(val.end) : '…'}` : format(val);
  const done = () => { setOpen(false); trigRef.current && trigRef.current.focus(); };
  const onPick = v => { if (showApply) { setDraft(v); return; } setVal(v); if (!range || (v && v.end)) done(); };
  const canApply = range ? !!(draft && draft.start && draft.end) : !!draft;
  const fld = useSelectField({ size, label, description, error, warning, required, disabled, ariaLabel, labelledBy, className, style, name: 'DatePicker', focus: () => trigRef.current && trigRef.current.focus() });
  return fld.wrap(
    <div ref={rootRef} id={id} className={cx('ifs-select', `ifs-select--${size}`, 'ifs-datepicker', fld.rootClass)} style={fld.rootStyle}>
      <Trigger size={size} label={label} placeholder={placeholder} filled={filled} iconLeft={iconLeft} isOpen={isOpen} error={error} disabled={disabled}
        required={required} clearable={clearable} onClear={() => setVal(null)} state={state} triggerRef={trigRef}
        role="combobox" aria-haspopup="dialog" aria-expanded={isOpen} aria-controls={isOpen ? popId : undefined} {...fld.aria} aria-required={required || undefined} aria-invalid={error ? true : undefined}
        onClick={() => setOpen(!isOpen)}
        onKeyDown={e => {
          if (disabled) return;
          if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); }
          else if ((e.key === 'Backspace' || e.key === 'Delete') && clearable && filled) { e.preventDefault(); setVal(null); }
        }} {...rest}>{text}</Trigger>
      {isOpen && (
        <Floating anchorRef={rootRef} floatRef={floatRef} position={listPosition} matchWidth={false}>
        <div id={popId} role="dialog" aria-label={ariaLabel || label || 'Choose date'} className={cx('ifs-datepicker__popover', `ifs-datepicker__popover--${listPosition}`, showApply && 'ifs-datepicker__popover--apply')}
          onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); trigRef.current && trigRef.current.focus(); } }}>
          <Calendar value={showApply ? draft : val} onChange={onPick} range={range} today={today} events={events} min={min} max={max} autoFocus={!state} />
          {showApply && <IFS.Button type="secondary" size="m" className="ifs-datepicker__apply" disabled={!canApply}
            onClick={() => { setVal(draft); done(); }}>{applyLabel}</IFS.Button>}
        </div>
        </Floating>
      )}
    </div>
  );
}

// ---------- Menu ----------
// One list (main or submenu) of Menu rows.
function MenuList({ items, label, width, size = 's', onRun, listRef, sub, setSub, submenuSide }) {
  const btns = useRef([]);
  const enabled = () => btns.current.map((b, k) => (b && !b.disabled ? k : -1)).filter(k => k >= 0);
  const focusAt = i => { const b = btns.current[i]; b && b.focus(); };
  const onKeyDown = (e, i, it) => {
    const en = enabled(), at = en.indexOf(i);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); focusAt(en[(at + (e.key === 'ArrowDown' ? 1 : -1) + en.length) % en.length]); }
    else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); focusAt(e.key === 'Home' ? en[0] : en[en.length - 1]); }
    else if (it.items && (e.key === (submenuSide === 'left' ? 'ArrowLeft' : 'ArrowRight'))) { e.preventDefault(); setSub && setSub(i); }
  };
  return (
    <div ref={listRef} role="menu" aria-label={label} className={cx('ifs-menu__list', !width && `ifs-menu__list--${size}`)} style={width ? { width } : undefined}>
      {items.map((it, i) => {
        if (it.divider) return <div key={`d${i}`} role="separator" className="ifs-menu__divider" />;
        if (it.title) return <div key={`t${i}`} role="presentation" className="ifs-menu__title">{it.title}</div>;
        const b = (
          <button key={`i${i}`} ref={el => (btns.current[i] = el)} type="button" role={it.selected != null ? 'menuitemcheckbox' : 'menuitem'}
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
          </button>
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
// more (true or a label): the standard "more actions" trigger, a ghost S IconButton with ⋯ (system-dots-horizont).
// Item extras: destructive (red, moved last after a divider), copy (a "Copy link" item: shows "Copied" ✓ for 2 s and stays open),
// submenu (same as items). width (px) only for a one-off fixed width; prefer size.
// The one menu of the kit (2.0.3: replaces ActionMenu, CommentMenu, CooperMenu and the comment/thread ⋯ menus).
// Keyboard: ↑/↓ move, Home/End, Enter/Space run, → / ← open / close a submenu, Esc closes and refocuses the trigger.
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

Object.assign(IFS, { Menu, Select, MultiSelect, Combobox, SegmentedControl, Chip, ChipRow, Calendar, DatePicker });
export { Menu, Select, MultiSelect, Combobox, SegmentedControl, Chip, ChipRow, Calendar, DatePicker };
