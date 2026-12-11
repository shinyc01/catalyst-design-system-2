import React from 'react';
import { IFS } from './registry.js';
// Form controls. All value callbacks get the new value first: onChange(value, event).
// Every component works uncontrolled (defaultValue / defaultChecked) or controlled (value / checked + onChange).

// Controlled-or-uncontrolled state helper (forms family only).
function useFormsValue(value, defaultValue, onChange) {
  const [inner, setInner] = React.useState(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const set = (v, e) => { if (!controlled) setInner(v); onChange && onChange(v, e); };
  return [current, set];
}

// IS-6 (Nov 30; rules 7.1, 9.3, 9.14): a field error shows the danger icon (status-error-filled, 16) before its message, never colour
// alone. Decorative (aria-hidden): the message is the text. Shared by the field shells (TextField, TextArea, the select family, PhoneField).
function FieldErrorIcon() { return <IFS.Icon name="status-error-filled" size={16} className="ifs-field__error-icon" />; }

// 2-C (owner Dec 8): a field warning shows a triangle (status-warning-triangle-filled, 16, the warning icon role) before its message,
// so it never looks like the round error icon. Decorative, as FieldErrorIcon.
function FieldWarningIcon() { return <IFS.Icon name="status-warning-triangle-filled" size={16} className="ifs-field__warning-icon" />; }

// The required marker (rule 14.4, decided Nov 26): an asterisk the component draws after the label, never typed into the label text.
// Hidden from screen readers, which hear "required" from the control's native `required` / `aria-required`.
function RequiredMark() { return <span className="ifs-field__required" aria-hidden="true">*</span>; }

// IF-4 (Figma "the help icon opens a tooltip", WCAG 1.4.13 / 3.3.5; rule 14.11): the hint icon is a focusable 24 target with the kit
// Tooltip on hover and keyboard focus (was a native title on an image). Shared by TextField, TextArea, NumberField, PhoneField and Slider.
function FieldHint({ hint, className }) {
  const ref = React.useRef(null);
  return <>
    <button ref={ref} type="button" className={IFS.cx('ifs-field__hint', className)} aria-label={typeof hint === 'string' ? hint : undefined}>
      <IFS.Icon name="system-question-hint" size={16} />
    </button>
    {IFS.Tooltip && <IFS.Tooltip anchor={ref} type="bottom" arrow="center" content={hint} />}
  </>;
}

// IF-18 (Figma Form card: "while it sends, the primary button shows the loader and the form locks"): IFS.Form busy locks every kit field
// inside (text fields and the select family read-only, the quiet box of rule 14.23; checkboxes, radios and switches ignore changes) and sets
// aria-busy. Props: busy, plus any <form> attribute (onSubmit …). The primary button's loader is the screen's (`Button loading`).
const FormsBusyCtx = React.createContext(false);
function Form({ busy = false, children, className, ...rest }) {
  return (
    <FormsBusyCtx.Provider value={!!busy}>
      <form aria-busy={busy || undefined} className={IFS.cx('ifs-form', className)} {...rest}>{children}</form>
    </FormsBusyCtx.Provider>
  );
}
// useFormBusy(): true inside a busy IFS.Form (for custom fields that should lock with the kit fields).
function useFormBusy() { return React.useContext(FormsBusyCtx); }

// Label (owner Dec 11): the field label on its own, for a control that has no label of its own: a group of checkboxes or radios
// built by hand, a slider, a custom picker. Same look as every field label (3-J: Label/M/medium in --color-text-label), the *
// when required (rule 14.4), the (?) hint (IF-4) and the disabled colour.
// Props: children = the label text, htmlFor (names one control: a <label>), as label|legend|span (legend = first child of a
// <fieldset> naming a group; span = named by aria-labelledby, pass id), id, required, hint, disabled.
function Label({ children, htmlFor, as, id, required, hint, disabled, className, style, ...rest }) {
  const Tag = as || 'label';
  return (
    <div className={IFS.cx('ifs-field__title', 'ifs-label', disabled && 'ifs-label--disabled', className)} style={style}>
      <Tag className="ifs-field__label" id={id} htmlFor={Tag === 'label' ? htmlFor : undefined} {...rest}>{children}{required && <RequiredMark />}</Tag>
      {hint && <FieldHint hint={hint} />}
    </div>
  );
}

// IF-17 (Figma Form card + rule 14.4): the note at the top of a form with any required field. Body/M in text soft. children = the text.
function RequiredNote({ children = 'Fields marked * are required.', className, ...rest }) {
  return <p className={IFS.cx('ifs-required-note', className)} {...rest}>{children}</p>;
}

// IF-20 (Figma Form card a11y + rules 14.4 / 9.19): on submit, focus the first field in error (scrolled into view) and announce the count once,
// politely, as an ICU plural ("3 fields need attention"). container = an element or a selector (default the page). Returns the count.
function focusFirstError(container, { announce = true } = {}) {
  if (typeof document === 'undefined') return 0;
  const root = typeof container === 'string' ? document.querySelector(container) : container || document;
  if (!root) return 0;
  const bad = [...root.querySelectorAll('[aria-invalid="true"]')].filter(el => el.getClientRects().length && !el.closest('[inert]'));
  if (!bad.length) return 0;
  const fields = new Set(bad.map(el => el.closest('fieldset, .ifs-field, .ifs-check-field, .ifs-check') || el));
  const first = bad[0];
  const target = first.matches('input, textarea, select, button, [tabindex]') ? first : first.querySelector('input, textarea, select, button, [tabindex]') || first;
  if (target.scrollIntoView) target.scrollIntoView({ block: 'center' });
  if (target.focus) target.focus({ preventScroll: true });
  if (announce && IFS.announce) IFS.announce(IFS.format.plural(fields.size, { one: '# field needs attention', other: '# fields need attention' }));
  return fields.size;
}

// The message line under a field (shared by every field shell: TextField, TextArea, NumberField, PhoneField, the select family; internal).
// Error (owner Dec 7, rule 9.3): the danger edge, icon and message always come together; `error` is the message, or `true` to use the
// description as the message. An error with no message would be the red edge alone, so it warns in the console.
// Warning (2-C, owner Dec 8): `warning` = a message in the warning text colour with the triangle icon; the edge stays as it is and saving
// is allowed. Error wins when both are set (error = can't be saved). Otherwise the description.
const formsWarned = new Set();
function fieldMessage({ error, warning, description, name = 'field' }) {
  if (error) {
    const msg = typeof error === 'string' && error ? error : description;
    if (msg == null && !formsWarned.has(name) && typeof console !== 'undefined') {
      formsWarned.add(name);
      console.warn(`IFS.${name}: an error needs its message (pass error="…", or a description): the red edge alone is colour only (rule 9.3).`);
    }
    return { msg, tone: 'error' };
  }
  if (warning != null && warning !== false && warning !== '') return { msg: warning, tone: 'warning' };
  return { msg: description, tone: null };
}

// The line itself: icon + message, and (TextArea with a limit) the count at its end.
function FormsFieldMessage({ id, msg, tone, count }) {
  if (msg == null && count == null) return null;
  return (
    <p className={IFS.cx('ifs-field__desc', tone === 'warning' && 'ifs-field__desc--warning', count != null && 'ifs-field__desc--count')} id={id}>
      {tone === 'error' && msg != null && <FieldErrorIcon />}{tone === 'warning' && <FieldWarningIcon />}
      {count != null ? <><span className="ifs-field__msg">{msg}</span>{count}</> : msg}
    </p>
  );
}

// Shared shell for TextField, TextArea and NumberField: title row (label + hint icon + required marker), control, message line.
// readOnly (2-A, owner Dec 7): the quiet box (forms.css): no fill and no bottom line, a soft outline, full-contrast text, still focusable and copyable.
function FormsFieldShell({ kind, size, label, hint, description, error, warning, disabled, readOnly, cooper, state, id, required, count, name, className, style, children }) {
  const { msg, tone } = fieldMessage({ error, warning, description, name });
  return (
    <div data-state={state} style={style}
      className={IFS.cx('ifs-field', `ifs-field--${kind}`, `ifs-field--${size}`, error && 'ifs-field--error', disabled && 'ifs-field--disabled', readOnly && !disabled && 'ifs-field--readonly', cooper && 'ifs-field--cooper', className)}>
      {(label != null || hint) && (
        <div className="ifs-field__title">
          <label className="ifs-field__label" htmlFor={id}>{label}{required && label != null && <RequiredMark />}</label>
          {hint && <FieldHint hint={hint} />}
        </div>
      )}
      {children}
      <FormsFieldMessage id={`${id}-desc`} msg={msg} tone={tone} count={count} />
    </div>
  );
}
const formsDescribed = (p, count) => fieldMessage(p).msg != null || count != null;

// Figma: text-field-organism (210:77559)
// Props: size l|m, label (Figma Title), hint (tooltip text → question-hint icon), placeholder, description (Hint text),
// error (a message string that replaces the description, or true to show the description as the error: edge, icon and message always together, rule 9.3),
// warning (2-C, Dec 8: a message under the field in the warning colour with the triangle icon; the edge stays, saving is allowed; error wins),
// readOnly (2-A, Dec 7: the quiet box, still focusable and copyable), disabled, iconLeft / iconRight (icon names),
// suffix (Figma textRight: a code or unit, rule 8.26), cooper (Figma State=Cooper ring), cooperWriting (IF-U3: Cooper writes in real time, no loader; see useCooperWriting),
// required (rule 14.4: draws the * marker after the label and sets the native `required`, so screen readers say "required"),
// value / defaultValue / onChange(value, event), state hover|focus|typing (gallery only), plus any <input> attribute.
// 2.0.11 (Figma spec check): icons are 16 at L and M (IF-3, was 20 at L); iconRight takes up to 2 icon names at L (an array, Figma
// show-right-icon + show-right-icon2; M shows the first, IF-2); clearable (IF-1, Figma right icon "like clear"): a ghost S "Clear" button
// once there is text, and Esc clears; the Cooper mark (cooper) stays until the person edits the value (IF-5, rule 8.61): the first edit drops
// it and calls onCooperChange(false). Inside IFS.Form busy the field is read-only (IF-18).
// useCooperMark: the Cooper mark shown until the first edit (TextField, TextArea, PhoneField).
function useCooperMark(cooper, onCooperChange) {
  const [edited, setEdited] = React.useState(false);
  React.useEffect(() => { if (cooper) setEdited(false); }, [cooper]);
  const onEdit = () => { if (cooper && !edited) { setEdited(true); onCooperChange && onCooperChange(false); } };
  return [!!cooper && !edited, onEdit];
}
// IF-U3 (owner Dec 8, round 5): while Cooper writes into a field there is no loader; the text types itself in, letter by letter, with a
// typing caret at its end, the way Claude writes a document. The screen only grows `value` (in chunks, as they stream) with cooperWriting on;
// the kit buffers what arrives and types it at an even pace matched to how fast it arrives (round 6), with no pauses between chunks. Meanwhile the field shows the Cooper
// mark, is aria-busy and read-only. When cooperWriting turns off, the rest types out, the caret goes, and cooperDoneLabel is said once after
// the last letter (default "Cooper finished writing {label}"). prefers-reduced-motion: each chunk shows as it arrives, with no caret.
// Pass `cooper` as well to keep the mark until the first edit (IF-5). `generating` is the old name and means the same.
const formsReduced = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// IFS.useTypewriter(text, on, { cps }) → [shown, typing]: reveals a growing text letter by letter at an even pace (owner Dec 8, round 6).
// While `on`, it measures how fast the text arrives (letters a second since the first chunk, and the usual gap between chunks) and types at
// that rate, keeping about one and a half chunk gaps behind, so the buffer never runs dry between uneven chunks and there are no visible pauses; the speed
// eases, never jumps. When `on` turns off, the rest types out at the same pace (a long remainder, such as a whole text set at once, takes
// at most about 4 seconds). cps is the starting rate before any arrival is measured. Off and caught up, it returns the text as is; a text
// that no longer starts with what is shown jumps to the text.
function useTypewriter(text, on, { cps = 60 } = {}) {
  const target = text == null ? '' : String(text);
  const live = React.useRef({ target, on }); live.current = { target, on };
  const shownRef = React.useRef(target);
  const [shown, setShown] = React.useState(target);
  const [running, setRunning] = React.useState(false);
  const feed = React.useRef(null); // the arrival measure: first arrival time and length, last arrival, usual gap, rate
  React.useEffect(() => {
    const now = performance.now(), f = feed.current;
    if (!on) return;
    if (!f || !target.startsWith(f.text)) { feed.current = { text: target, t0: now, len0: target.length, at: now, gap: 400, rate: cps }; return; }
    if (target.length > f.text.length) {
      const gap = Math.min(2000, Math.max(50, now - f.at));
      f.gap = f.gap * 0.6 + gap * 0.4;
      const span = (now - f.t0) / 1000;
      if (span > 0.1) f.rate = Math.max(15, (target.length - f.len0) / span);
      f.at = now; f.text = target;
    }
  }, [on, target]);
  React.useEffect(() => {
    if (on && !running && !formsReduced()) { if (!target.startsWith(shownRef.current)) { shownRef.current = ''; setShown(''); } setRunning(true); }
    else if (!running) { shownRef.current = target; setShown(target); }
  }, [on, target]);
  React.useEffect(() => {
    if (!running) return undefined;
    let pos = shownRef.current.length, speed = feed.current ? feed.current.rate : cps, last = performance.now();
    const id = setInterval(() => {
      const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
      const { target: t, on: o } = live.current, cur = shownRef.current, f = feed.current;
      if (!t.startsWith(cur)) { shownRef.current = t; setShown(t); pos = t.length; return; }
      const backlog = t.length - pos;
      if (backlog <= 0) { pos = t.length; if (!o) setRunning(false); return; }
      const rate = f ? f.rate : cps;
      let want;
      if (o) { const lag = Math.max(12, 1.5 * rate * (f ? f.gap : 400) / 1000); want = rate * Math.min(1.6, Math.max(0.15, backlog / lag)); } // about 1.5 chunk gaps behind
      else want = Math.max(speed, backlog / 4); // finish at the same pace (at most about 4 s)
      speed += (want - speed) * Math.min(1, dt * 3); // ease toward it: even typing, no jumps
      pos = Math.min(t.length, pos + Math.max(speed, 10) * dt);
      const n = Math.floor(pos);
      if (n !== cur.length) { const next = t.slice(0, n); shownRef.current = next; setShown(next); }
    }, 16);
    return () => clearInterval(id);
  }, [running]);
  return [running ? shown : target, running];
}
// The Cooper writing state of a text field: the typed-out text, whether it is still writing, and the one announcement at the end.
function useCooperWriting(writing, value, doneLabel, label) {
  const [shown, typing] = useTypewriter(value, writing);
  const busy = !!writing || typing;
  const was = React.useRef(busy);
  React.useEffect(() => {
    if (was.current && !busy) IFS.announce(doneLabel || (typeof label === 'string' && label ? `Cooper finished writing ${label}` : 'Cooper finished writing'));
    was.current = busy;
  }, [busy]);
  return [shown, busy, busy && !formsReduced()];
}
// The typing caret at the end of the text in an input or textarea (measured with a hidden mirror of the field's text box).
function FieldCaret({ inputRef, text }) {
  const [pos, setPos] = React.useState(null);
  React.useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el || !el.parentNode) return;
    const area = el.tagName === 'TEXTAREA';
    if (area) el.scrollTop = el.scrollHeight; else el.scrollLeft = el.scrollWidth; // keep the end in view while it writes
    const cs = getComputedStyle(el), m = document.createElement('div');
    ['font', 'letterSpacing', 'lineHeight', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderRightWidth', /* ltr: the mirror copies the field's physical box to measure it */
      'borderBottomWidth', 'borderLeftWidth', 'boxSizing', 'textIndent', 'direction', 'overflowWrap', 'wordBreak', 'tabSize'].forEach(k => { m.style[k] = cs[k]; });
    Object.assign(m.style, { position: 'absolute', visibility: 'hidden', top: '0', left: '0', borderStyle: 'solid', overflow: 'hidden', whiteSpace: area ? 'pre-wrap' : 'pre', width: area ? cs.width : 'auto' }); /* ltr: the mirror sits at the box's physical origin; the caret is placed from physical offsets */
    m.textContent = text;
    const end = document.createElement('span'); end.textContent = '​'; m.appendChild(end);
    el.parentNode.appendChild(m);
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
    setPos({ x: el.offsetLeft + end.offsetLeft - el.scrollLeft, y: el.offsetTop + end.offsetTop - el.scrollTop, h: lh });
    m.remove();
  }, [text]);
  if (!pos) return null;
  return <span className="ifs-field__caret" aria-hidden="true" style={{ height: pos.h, transform: `translate(${pos.x}px, ${pos.y}px)` }} />;
}
function TextField({ size = 'l', label, hint, description, error, warning, disabled, readOnly: readOnlyProp, iconLeft, iconRight, suffix, cooper, onCooperChange, cooperWriting, cooperDoneLabel, generating, required,
  clearable = false, value, defaultValue = '', onChange, state, className, style, id, type = 'text', onKeyDown, ...rest }) {
  const autoId = React.useId();
  const fid = id || autoId;
  const [val, setVal] = useFormsValue(value, defaultValue, onChange);
  const [shownVal, writing, caret] = useCooperWriting(cooperWriting || generating, val, cooperDoneLabel, label);
  const busy = useFormBusy();
  const readOnly = readOnlyProp || busy || writing;
  const iconSize = 16; // IF-3: 16 at both sizes (Figma 210:77542, 226:75455)
  const ref = React.useRef(null);
  const [marked, onEdit] = useCooperMark(cooper || writing, onCooperChange);
  const filled = val != null && val !== '';
  const canClear = clearable && filled && !disabled && !readOnly;
  const clear = e => { setVal('', e); onEdit(); ref.current && ref.current.focus(); };
  const rights = (Array.isArray(iconRight) ? iconRight : iconRight ? [iconRight] : []).slice(0, size === 'm' ? 1 : 2);
  return (
    <FormsFieldShell kind="text" size={size} label={label} hint={hint} description={description} error={error} warning={warning} disabled={disabled} readOnly={readOnly}
      cooper={marked || writing} state={state} id={fid} required={required} name={rest['data-ifs-name'] || 'TextField'} className={className} style={style}>
      <div className="ifs-field__control" onMouseDown={e => { if (e.target !== ref.current && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); ref.current && ref.current.focus(); } }}>
        {iconLeft && <IFS.Icon name={iconLeft} size={iconSize} />}
        <input ref={ref} id={fid} type={type} className="ifs-field__input" value={writing ? shownVal : val} disabled={disabled} readOnly={readOnly} required={required || undefined}
          aria-busy={writing || undefined} aria-invalid={error ? true : undefined} aria-describedby={formsDescribed({ error, warning, description }) ? `${fid}-desc` : undefined}
          onChange={e => { onEdit(); setVal(e.target.value, e); }}
          onKeyDown={e => { onKeyDown && onKeyDown(e); if (!e.defaultPrevented && e.key === 'Escape' && canClear) { e.preventDefault(); clear(e); } }} {...rest} />
        {caret && <FieldCaret inputRef={ref} text={shownVal} />}
        {suffix != null && <span className="ifs-field__suffix">{suffix}</span>}
        {canClear && <IFS.IconButton icon="system-close" type="ghost" size="s" label="Clear" tabIndex={-1} className="ifs-field__clear"
          onMouseDown={e => e.preventDefault()} onClick={clear} />}
        {rights.map((n, i) => <IFS.Icon key={i} name={n} size={iconSize} />)}
      </div>
    </FormsFieldShell>
  );
}

// Figma: text-area-organism (3024:9383)
// Props: size l (starts 140 tall) | m (starts 100), label, hint, placeholder, description, error, warning, readOnly, disabled, iconLeft,
// cooper, cooperWriting (IF-U3, as TextField), required (the * marker + native `required`, as TextField), value / defaultValue / onChange(value, event), state hover|focus|typing (gallery only).
// 2-D (owner Dec 8): the box grows with the text up to `maxHeight`, then scrolls inside; it never grows without end. Set it per use: a page
// form larger, a dialog or chat input smaller (a number in px, or a CSS length; default 400 at l, 160 at m, the sizes the owner saw).
// maxLength: the count "n / max" shows at the end of the description line, only when there is a limit; past the limit it turns red and
// the field shows the error "Shorten it to {max} characters" (or your `error`). The limit is not enforced while typing, so pasted text can be shortened.
// suffix (2.0.11, IF-6; Figma show-right-text): a code or unit at the top end of the box. cooper + onCooperChange: the mark stays until the
// first edit (IF-5). Read-only inside IFS.Form busy (IF-18).
function TextArea({ size = 'l', label, hint, description, error, warning, disabled, readOnly: readOnlyProp, iconLeft, suffix, cooper, onCooperChange, cooperWriting, cooperDoneLabel, generating, required, maxHeight, maxLength,
  value, defaultValue = '', onChange, state, className, style, id, ...rest }) {
  const autoId = React.useId();
  const fid = id || autoId;
  const [val, setVal] = useFormsValue(value, defaultValue, onChange);
  const [shownVal, writing, caret] = useCooperWriting(cooperWriting || generating, val, cooperDoneLabel, label);
  const busy = useFormBusy();
  const readOnly = readOnlyProp || busy || writing;
  const [marked, onEdit] = useCooperMark(cooper || writing, onCooperChange);
  const ref = React.useRef(null), box = React.useRef(null);
  const mh = maxHeight == null ? (size === 'm' ? '10rem' : '25rem') : typeof maxHeight === 'number' ? `${maxHeight / 16}rem` : maxHeight;
  // Grow: back to the CSS start height, then add what the text overflows by; the box's max-height stops it, and the textarea scrolls.
  React.useLayoutEffect(() => {
    const ta = ref.current, b = box.current;
    if (!ta || !b) return;
    b.style.height = '';
    const extra = ta.scrollHeight - ta.clientHeight;
    if (extra > 0) b.style.height = `${b.getBoundingClientRect().height + extra}px`;
  }, [val, shownVal, mh, size]);
  const len = String(val == null ? '' : val).length;
  const over = maxLength != null && len > maxLength;
  const fmt = n => (IFS.format ? IFS.format.number(n) : String(n));
  const err = error || (over ? `Shorten it to ${fmt(maxLength)} characters` : undefined);
  const count = maxLength != null ? <span className={IFS.cx('ifs-field__count', over && 'is-over')}>{fmt(len)} / {fmt(maxLength)}</span> : null;
  return (
    <FormsFieldShell kind="area" size={size} label={label} hint={hint} description={description} error={err} warning={warning} disabled={disabled} readOnly={readOnly}
      cooper={marked || writing} state={state} id={fid} required={required} count={count} name="TextArea" className={className} style={style}>
      <div ref={box} className="ifs-field__control" style={{ maxHeight: mh }} onMouseDown={e => { if (e.target !== ref.current) { e.preventDefault(); ref.current && ref.current.focus(); } }}>
        {iconLeft && <IFS.Icon name={iconLeft} size={size === 'm' ? 16 : 20} />}
        <textarea ref={ref} id={fid} className="ifs-field__input" value={writing ? shownVal : val} disabled={disabled} readOnly={readOnly} required={required || undefined}
          aria-busy={writing || undefined} aria-invalid={err ? true : undefined} aria-describedby={formsDescribed({ error: err, warning, description }, count) ? `${fid}-desc` : undefined}
          onChange={e => { onEdit(); setVal(e.target.value, e); }} {...rest} />
        {caret && <FieldCaret inputRef={ref} text={shownVal} />}
        {suffix != null && <span className="ifs-field__suffix">{suffix}</span>}
      </div>
    </FormsFieldShell>
  );
}

// 2-B (owner Dec 7 + Dec 8): NumberField, a field for amounts and counts, on the TextField shell (no Figma component yet).
// Number rules: tabular figures (2.11); thousands separators when you leave the field, plain digits while you type (8.27); a true minus
// U+2212 (8.25); the code or unit as suffix (8.26: `suffix`, money defaults to the currency code); money shows the exact amount in the
// field and the compact amount under it from $10,000 (8.25: "$2.4M"). Start-aligned in the field (tables stay end-aligned).
// ↑ / ↓ step by `step` (Shift: 10 × step). Range errors (min / max) and "not a number" use the normal field error (edge, icon, message).
// Props: value / defaultValue (number or null) / onChange(number | null, event), format number|money (default number), currency (money; default
// the IFS.format currency), min, max, step (default 1), suffix, decimals (fixed decimals shown on leaving), plus every TextField prop
// (size, label, hint, description, error (wins over the built-in messages), warning, readOnly, disabled, required, placeholder…).
const NF_MINUS = '−';
function NumberField({ value, defaultValue = null, onChange, format = 'number', currency, min, max, step = 1, decimals, suffix, description, warning, error,
  onFocus, onBlur, onKeyDown, className, ...rest }) {
  const F = IFS.format;
  const [num, setNum] = useFormsValue(value, defaultValue, onChange);
  const show = n => (n == null ? '' : F.number(n, decimals != null ? { decimals } : {}));
  const raw = n => (n == null ? '' : String(n).replace('-', NF_MINUS));
  const [focused, setFocused] = React.useState(false);
  const [text, setText] = React.useState(() => show(num));
  React.useEffect(() => { if (!focused) setText(show(num)); }, [num, focused, decimals]);
  const parse = s => {
    const c = String(s).replace(/[,\s ]/g, '').replace(NF_MINUS, '-');
    if (c === '' || c === '-') return { n: null, ok: c === '' };
    return /^-?\d*\.?\d*$/.test(c) && c !== '.' && c !== '-.' ? { n: Number(c), ok: true } : { n: null, ok: false };
  };
  const p = parse(text);
  const money = format === 'money';
  const cfgCurrency = React.useMemo(() => (F.configure ? F.configure().currency : 'USD'), []); // the organisation's currency (IFS.format.configure)
  const cur = currency || cfgCurrency || 'USD';
  const amt = v => (money ? F.money(v, { compact: false, currency: cur }) : F.number(v));
  const builtIn = !p.ok ? 'Enter a number, for example 1,250' : p.n != null && min != null && p.n < min ? (money ? `Enter an amount of ${amt(min)} or more` : `Enter ${amt(min)} or more`)
    : p.n != null && max != null && p.n > max ? (money ? `Enter an amount up to ${amt(max)}` : `Enter ${amt(max)} or less`) : undefined;
  const err = error || builtIn;
  const compact = money && p.ok && p.n != null && Math.abs(p.n) >= 1e4 ? F.money(p.n, { currency: cur }) : null;
  const withCompact = t => (compact == null ? t : t == null || t === '' ? compact : <>{compact}. {t}</>);
  const commit = (s, e) => { const q = parse(s); setText(s); if (q.ok && q.n !== num) setNum(q.n, e); };
  return (
    <TextField {...rest} data-ifs-name="NumberField" className={IFS.cx('ifs-number-field', className)} inputMode="decimal" role="spinbutton"
      aria-valuenow={p.ok && p.n != null ? p.n : undefined} aria-valuemin={min} aria-valuemax={max} aria-valuetext={p.ok && p.n != null ? text : undefined}
      suffix={suffix !== undefined ? suffix : money ? cur : undefined} value={text} error={err}
      description={withCompact(description)} warning={warning == null || warning === false ? warning : withCompact(warning)}
      onChange={(v, e) => commit(v.replace(/-/g, NF_MINUS), e)}
      onFocus={e => { setFocused(true); if (p.ok) setText(raw(num)); onFocus && onFocus(e); }}
      onBlur={e => { setFocused(false); if (p.ok) setText(show(p.n)); onBlur && onBlur(e); }}
      onKeyDown={e => {
        onKeyDown && onKeyDown(e);
        if (e.defaultPrevented || rest.readOnly || rest.disabled || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
        e.preventDefault();
        const by = (e.shiftKey ? 10 : 1) * step * (e.key === 'ArrowUp' ? 1 : -1);
        const next = +(((p.ok && p.n != null) ? p.n : 0) + by).toFixed(10);
        commit(raw(next), e);
      }} />
  );
}

// Figma: search-regular-organism (153:63462)
// Props: placeholder (default "Search"; screens name what it searches, "Search investments", rule 8.46), value / defaultValue / onChange(value, event), onSearch(value) on Enter,
// filter (Figma Filter boolean → the kit FilterButton, Tertiary S with a 16 icon, SR-1 / SR-9 Dec 9; onFilter called on click), filtersApplied
// (SR-1 / SR-4: the dot while any filter is on; applied filters live behind the button, never as chips), disabled, state hover|focus (gallery only).
// Width (SR-6, Dec 9): 360 by default (a page or table toolbar), 248 in the map bar, full width inside a panel, drawer, popover or column filter.
// scope + onScopeRemove (2-E, owner Dec 8; SR-4 Dec 9: Global Search only): the Global Search type pill at the start of the field (only "Assets"),
// drawn as the kit's removable Chip; its ✕, Delete on the chip, or Backspace in the empty field call onScopeRemove. Part of Search, not its own component.
// A clear (×) button appears once there is text; Escape also clears.
// resultCount (2.0.11, IF-9; Figma "the number of results is announced", 4.1.3, rule 9.19): the screen passes the number of results for the
// current text, and the field announces it politely once typing pauses ("12 results"; 0 = No results for “text”); resultLabel(count, text)
// words it ("12 investments found").
// inputRef (5-P1, Dec 9): a ref to the input (a list search that keeps focus there); onKeyDown runs before the field's own keys (call
// e.preventDefault() to skip them); other input attributes (role, aria-*, autoFocus) pass to the input.
function Search({ placeholder = 'Search', value, defaultValue = '', onChange, onSearch, filter, filtersApplied, onFilter, scope, onScopeRemove, disabled, state, resultCount, resultLabel, inputRef, onKeyDown, className, style, ...rest }) {
  const [val, setVal] = useFormsValue(value, defaultValue, onChange);
  React.useEffect(() => {
    if (resultCount == null || val == null || val === '') return undefined;
    const t = setTimeout(() => {
      const said = resultLabel ? resultLabel(resultCount, val) : resultCount === 0 ? `No results for “${val}”` : IFS.format.plural(resultCount, { one: '# result', other: '# results' });
      IFS.announce && IFS.announce(said);
    }, 500);
    return () => clearTimeout(t);
  }, [val, resultCount]);
  const own = React.useRef(null);
  const ref = inputRef || own;
  const filled = val !== '' && val != null;
  const scoped = scope != null && scope !== false && scope !== '';
  const removeScope = () => { onScopeRemove && onScopeRemove(); ref.current && ref.current.focus(); };
  return (
    <div data-state={state} style={style}
      className={IFS.cx('ifs-search', filled && 'ifs-search--filled', (filled || filter) && 'ifs-search--has-action', scoped && 'ifs-search--scoped', disabled && 'ifs-search--disabled', className)}
      onMouseDown={e => { if (e.target === e.currentTarget) { e.preventDefault(); ref.current && ref.current.focus(); } }}>
      <IFS.Icon name="system-search" size={16} /* SR-7 (Dec 9): 16, as the kit's other control icons */ />
      {scoped && <IFS.Chip kind="input" className="ifs-search__scope" disabled={disabled} onRemove={removeScope}
        aria-label={typeof scope === 'string' ? `${scope} filter, press Delete to remove` : undefined}>{scope}</IFS.Chip>}
      <input ref={ref} type="search" role="searchbox" className="ifs-search__input" placeholder={placeholder} value={val} disabled={disabled}
        aria-label={rest['aria-label'] || placeholder}
        onChange={e => setVal(e.target.value, e)}
        onKeyDown={e => {
          if (onKeyDown) { onKeyDown(e); if (e.defaultPrevented) return; }
          if (e.key === 'Escape' && filled) { e.preventDefault(); e.stopPropagation(); setVal('', e); }
          if (e.key === 'Enter' && onSearch) onSearch(val);
          if (e.key === 'Backspace' && !filled && scoped && e.currentTarget.selectionStart === 0) { e.preventDefault(); removeScope(); }
        }}
        {...rest} />
      {filled && !disabled && <IFS.IconButton icon="system-close" label="Clear search" type="ghost" size="s" className="ifs-search__clear"
        onClick={e => { setVal('', e); ref.current && ref.current.focus(); }} />}
      {filter && <IFS.FilterButton hasNew={!!filtersApplied} disabled={disabled} disabledReason={false} /* AC-U6: disabled with its whole control, rule 9.10 */ onClick={onFilter} />}
    </div>
  );
}

// 3-A (owner Dec 8): a checkbox or radio group is a fieldset. Its label (legend) is the field label (3-J look), with the * when required;
// a hint under it in Body/M (the field description style); an error replaces the hint in place (icon + text) and the boxes take the danger edge.
function FormsGroup({ kind, label, description, error, required, disabled, direction, role, groupProps, className, style, children }) {
  const uid = React.useId();
  const { msg, tone } = fieldMessage({ error, description, name: kind === 'radio' ? 'RadioGroup' : 'CheckboxGroup' });
  const items = (
    <div role={role} {...groupProps} aria-labelledby={label != null ? `${uid}-label` : undefined} aria-describedby={msg != null ? `${uid}-hint` : undefined}
      aria-required={role === 'radiogroup' && required ? true : undefined} aria-invalid={role === 'radiogroup' && error ? true : undefined}
      className={IFS.cx(kind === 'radio' ? 'ifs-radio-group' : 'ifs-checkbox-group', direction === 'horizontal' && `ifs-${kind === 'radio' ? 'radio' : 'checkbox'}-group--horizontal`)}>
      {children}
    </div>
  );
  if (label == null && msg == null) return React.cloneElement(items, { className: IFS.cx(items.props.className, className), style });
  return (
    <fieldset style={style} className={IFS.cx('ifs-field-group', error && 'ifs-field-group--error', disabled && 'ifs-field-group--disabled', className)}>
      {label != null && <legend className="ifs-field-group__label" id={`${uid}-label`}>{label}{required && <RequiredMark />}</legend>}
      {msg != null && <p className={IFS.cx('ifs-field-group__hint', tone === 'error' && 'is-error')} id={`${uid}-hint`}>{tone === 'error' && <FieldErrorIcon />}{msg}</p>}
      {items}
    </fieldset>
  );
}
const FormsCheckCtx = React.createContext(null);

// Figma: checkbox-molecule (153:61241), using checkbox-atom (153:60798)
// Props: children = label (omit for the bare 16px atom), checked / defaultChecked / onChange(checked, event),
// indeterminate (Figma Type=Indeterminate), disabled, error (3-A, Dec 8: a single checkbox's own message under the box in Body/M, with the
// icon, and the danger edge on the box), value (inside a CheckboxGroup), state hover|pressed|focus (gallery only), plus <input> attributes (name…).
// description (2.0.11, IF-13; Figma show-text-hint): a hint under the label in Body/M, text soft, linked with aria-describedby; an error replaces it.
// The option label is Body/M/regular in --color-text (IF-14, owner Dec 8: Label M was too strong; rule 14.20). Inside IFS.Form busy it ignores changes.
function Checkbox({ checked, defaultChecked = false, onChange, indeterminate, disabled, error, description, children, state, className, style, value, onClick, ...rest }) {
  const busy = useFormBusy();
  const descId = React.useId();
  const group = React.useContext(FormsCheckCtx);
  const inGroup = group && value !== undefined;
  const [selfOn, setSelfOn] = useFormsValue(checked, defaultChecked, onChange);
  const on = inGroup ? group.values.includes(value) : selfOn;
  const setOn = (v, e) => (inGroup ? group.toggle(value, v, e) : setSelfOn(v, e));
  const dis = disabled || (inGroup && group.disabled);
  const invalid = !!error || (inGroup && group.invalid);
  const ref = React.useRef(null);
  const errId = React.useId();
  React.useEffect(() => { if (ref.current) ref.current.indeterminate = !!indeterminate; }, [indeterminate]);
  const bare = children == null;
  const filled = on || indeterminate;
  const errMsg = typeof error === 'string' && error ? error : null;
  React.useEffect(() => { if (error && !errMsg && !inGroup) fieldMessage({ error, name: 'Checkbox' }); }, [error]);
  const desc = !errMsg && description != null && !bare;
  const box = (
    <label data-state={state} style={errMsg ? undefined : style}
      className={IFS.cx('ifs-check', 'ifs-checkbox', filled && 'ifs-checkbox--on', bare && 'ifs-check--bare', dis && 'ifs-check--disabled', invalid && 'is-invalid', desc && 'ifs-check--described', !errMsg && className)}>
      <input ref={ref} type="checkbox" className="ifs-check__input" checked={!!on} disabled={dis} value={value}
        aria-checked={indeterminate ? 'mixed' : undefined} aria-invalid={invalid || undefined} aria-describedby={errMsg ? errId : desc ? descId : undefined}
        aria-readonly={busy || undefined} onClick={e => { if (busy) e.preventDefault(); onClick && onClick(e); }}
        onChange={e => { if (!busy) setOn(e.target.checked, e); }} {...rest} />
      <span className="ifs-check__box" aria-hidden="true">
        {indeterminate ? <IFS.Icon name="system-minus" size={12} /> : on ? <IFS.Icon name="system-check" size={12} /> : null}
      </span>
      {!bare && (desc
        ? <span className="ifs-check__text"><span className="ifs-check__label">{children}</span><span className="ifs-check__desc" id={descId}>{description}</span></span>
        : <span className="ifs-check__label">{children}</span>)}
    </label>
  );
  if (!errMsg) return box;
  return (
    <div className={IFS.cx('ifs-check-field', className)} style={style}>
      {box}
      <p className="ifs-field-group__hint is-error" id={errId}><FieldErrorIcon />{errMsg}</p>
    </div>
  );
}

// Checkbox group (no separate Figma component; 3-A, owner Dec 8): a fieldset of checkbox-molecule rows.
// Props: options = [{ value, label, disabled }] or <Checkbox value> children, value / defaultValue (array) / onChange(values, event),
// label (the visible group label), description (the hint under it), error (replaces the hint; the boxes take the danger edge), required (the *),
// disabled, direction vertical|horizontal.
function CheckboxGroup({ options, children, value, defaultValue = [], onChange, label, description, error, required, disabled, direction = 'vertical', className, style }) {
  const [vals, setVals] = useFormsValue(value, defaultValue, onChange);
  const list = vals || [];
  const toggle = (v, on, e) => setVals(on ? (list.includes(v) ? list : [...list, v]) : list.filter(x => x !== v), e);
  return (
    <FormsCheckCtx.Provider value={{ values: list, toggle, disabled, invalid: !!error }}>
      <FormsGroup kind="checkbox" role="group" label={label} description={description} error={error} required={required} disabled={disabled}
        direction={direction} className={className} style={style}>
        {options ? options.map(o => <Checkbox key={String(o.value)} value={o.value} disabled={o.disabled} description={o.description}>{o.label}</Checkbox>) : children}
      </FormsGroup>
    </FormsCheckCtx.Provider>
  );
}

// Figma: radio-button-molecule (1387:222956), using radio-button-atom (210:113374)
// Props: children = label (omit for the bare atom), value, checked, name, disabled, onChange(value, event),
// state hover|pressed|focus (gallery only). Usually rendered by RadioGroup.
// description (2.0.11, IF-15; Figma show-text-hint): a hint under the label (Body/M, text soft, aria-describedby). Body/M/regular label in --color-text (IF-14, owner Dec 8; rule 14.20).
function Radio({ value, checked, defaultChecked, name, onChange, disabled, description, children, state, className, style, onClick, ...rest }) {
  const group = React.useContext(FormsRadioCtx);
  const busy = useFormBusy();
  const descId = React.useId();
  const isOn = group ? group.value === value : checked !== undefined ? checked : undefined;
  const bare = children == null;
  const [selfOn, setSelfOn] = React.useState(!!defaultChecked);
  const on = isOn !== undefined ? isOn : selfOn;
  const dis = disabled || (group && group.disabled);
  return (
    <label data-state={state} style={style}
      className={IFS.cx('ifs-check', 'ifs-radio', on && 'ifs-radio--on', bare && 'ifs-check--bare', dis && 'ifs-check--disabled', group && group.invalid && 'is-invalid', description != null && !bare && 'ifs-check--described', className)}>
      <input type="radio" className="ifs-check__input" name={group ? group.name : name} value={value} checked={on} disabled={dis}
        aria-describedby={description != null && !bare ? descId : undefined} aria-readonly={busy || undefined}
        onClick={e => { if (busy) e.preventDefault(); onClick && onClick(e); }}
        onChange={e => { if (busy) return; if (group) group.set(value, e); else { setSelfOn(true); onChange && onChange(value, e); } }} {...rest} />
      <span className="ifs-check__box" aria-hidden="true"><span className="ifs-check__dot" /></span>
      {!bare && (description != null
        ? <span className="ifs-check__text"><span className="ifs-check__label">{children}</span><span className="ifs-check__desc" id={descId}>{description}</span></span>
        : <span className="ifs-check__label">{children}</span>)}
    </label>
  );
}
const FormsRadioCtx = React.createContext(null);

// Radio group (no separate Figma component; stacks radio-button-molecule rows).
// Props: options = [{ value, label, disabled }] or <Radio> children, value / defaultValue / onChange(value, event),
// name, disabled, direction vertical|horizontal. 3-J / 3-A (owner Dec 8): label is the visible group label (a fieldset legend, the field
// label look), description the hint under it, error replaces the hint (the circles take the danger edge), required the *.
// Without a label pass aria-label (a group that a visible heading already names).
function RadioGroup({ options, children, value, defaultValue, onChange, name, disabled, direction = 'vertical', label, description, error, required,
  'aria-label': ariaLabel, className, style }) {
  const autoName = React.useId();
  const [val, setVal] = useFormsValue(value, defaultValue, onChange);
  return (
    <FormsRadioCtx.Provider value={{ value: val, set: setVal, name: name || autoName, disabled, invalid: !!error }}>
      <FormsGroup kind="radio" role="radiogroup" label={label} description={description} error={error} required={required} disabled={disabled}
        direction={direction} groupProps={{ 'aria-label': label == null ? ariaLabel : undefined }} className={className} style={style}>
        {options ? options.map(o => <Radio key={o.value} value={o.value} disabled={o.disabled} description={o.description}>{o.label}</Radio>) : children}
      </FormsGroup>
    </FormsRadioCtx.Provider>
  );
}

// Figma: switch-molecule (88:22668), using switch-atom (88:23960)
// Props: children = label (omit for the bare atom), description (Figma "Show text"), size m (24px) | s (12px)
// ("l" accepted: the atom calls 24px "L"), checked / defaultChecked / onChange(checked, event), disabled,
// state hover|pressed|focus (gallery only). Renders a <button role="switch">.
// loading (2.0.11, IF-16; Figma Usage "if it takes time, keep the switch in its new position and show the progress"): the screen sets it
// right after onChange; the knob stays in the new position and shows the loader, aria-busy is set and clicks are ignored until it is false.
// Inside IFS.Form busy it ignores clicks.
function Switch({ size = 'm', checked, defaultChecked = false, onChange, disabled, loading = false, children, description, state, className, style, id, onClick, ...rest }) {
  const [on, setOn] = useFormsValue(checked, defaultChecked, onChange);
  const busy = useFormBusy();
  const autoId = React.useId();
  const sid = id || autoId;
  const s = size === 's' ? 's' : 'l';
  const btn = (
    <button type="button" role="switch" id={sid} aria-checked={!!on} disabled={disabled} data-state={state} aria-busy={loading || undefined}
      aria-labelledby={children != null ? `${sid}-label` : undefined}
      className={IFS.cx('ifs-switch', `ifs-switch--${s}`, loading && 'is-loading', children == null && className)} style={children == null ? style : undefined}
      onClick={e => { onClick && onClick(e); if (loading || busy) { e.preventDefault(); return; } setOn(!on, e); }} {...rest}>
      <span className="ifs-switch__knob">{loading && <IFS.Icon name="system-loader" size={12} className="ifs-switch__loader" />}</span>
    </button>
  );
  if (children == null) return btn;
  return (
    <label htmlFor={sid} style={style} className={IFS.cx('ifs-switch-row', `ifs-switch-row--${s}`, disabled && 'ifs-switch-row--disabled', className)}>
      <span className="ifs-switch-row__text">
        <span className="ifs-switch-row__label" id={`${sid}-label`}>{children}</span>
        {description != null && <span className="ifs-switch-row__desc">{description}</span>}
      </span>
      {btn}
    </label>
  );
}

Object.assign(IFS, { useTypewriter, useCooperWriting, FieldCaret, FieldHint, Label, Form, useFormBusy, RequiredNote, focusFirstError, RequiredMark, FieldErrorIcon, FieldWarningIcon, fieldMessage, TextField, TextArea, NumberField, Search, Checkbox, CheckboxGroup, Radio, RadioGroup, Switch });
export { FieldHint, Label, Form, useFormBusy, RequiredNote, focusFirstError, RequiredMark, FieldErrorIcon, FieldWarningIcon, fieldMessage, TextField, TextArea, NumberField, Search, Checkbox, CheckboxGroup, Radio, RadioGroup, Switch };
