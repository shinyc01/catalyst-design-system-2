import React from 'react';
import ReactDOM from 'react-dom'; // the anchored Tooltip and the toasts portal through it (CD-3: in Storybook there is no global ReactDOM)
import { IFS } from './registry.js';
// Figma "Feedback" + "Surfaces" pages: tooltip, inline notification (alert-organism), toast notification (snackbar-organism), overlay, modal, drawer, panel, popover, floating bar.

// Controlled/uncontrolled boolean state (open, expanded).
function useSurfaceState(value, defaultValue, onChange) {
  const [inner, setInner] = React.useState(!!defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const set = React.useCallback(v => { if (!controlled) setInner(v); onChange && onChange(v); }, [controlled, onChange]);
  return [current, set];
}

const SURF_FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

// While `active` (G4, rules 9.17–9.18): focus moves to the surface's first field (input, select, textarea, combobox); with no field, to its
// title (the aria-labelledby target, given tabIndex -1), never the header ✕; else the surface itself. Escape calls onEscape. `trap` (modal,
// drawer with a scrim) keeps Tab inside and makes the rest of the page inert (restored on close). On close focus returns to the trigger;
// if the trigger is gone, to its nearest container that is still in the page (else <main>).
const SURF_FIELD = 'input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[role=combobox]:not([aria-disabled=true])';
const SURF_KEEP_LIVE = '.ifs-live-region, .ifs-snackbar-stack, .ifs-overlay, .ifs-floating, .ifs-skip-link';
function surfInertOthers(el) {
  const set = [];
  for (let node = el; node && node.parentElement && node !== document.body; node = node.parentElement) {
    for (const sib of node.parentElement.children) {
      if (sib === node || sib.inert || sib.matches(SURF_KEEP_LIVE) || sib.tagName === 'SCRIPT' || sib.tagName === 'STYLE') continue;
      sib.inert = true; set.push(sib);
    }
  }
  return () => set.forEach(n => { n.inert = false; });
}
function useSurfaceFocus(ref, active, { onEscape, trap = false } = {}) {
  const escRef = React.useRef(onEscape);
  escRef.current = onEscape;
  React.useEffect(() => {
    if (!active || !ref.current) return;
    const prev = document.activeElement;
    const prevPath = [];
    for (let n = prev && prev.parentElement; n; n = n.parentElement) prevPath.push(n);
    const el = ref.current;
    const field = el.querySelector(SURF_FIELD);
    const titleId = el.getAttribute('aria-labelledby');
    const named = titleId && document.getElementById(titleId);
    const title = named && el.contains(named) ? named : null; // SF-4: a popover with no title is named by its trigger, which is not a title to focus
    if (!field && title && !title.hasAttribute('tabindex')) title.setAttribute('tabindex', '-1');
    (field || title || el).focus({ preventScroll: true });
    const restoreInert = trap ? surfInertOthers(el) : null;
    const onKey = e => {
      if (e.key === 'Escape' && escRef.current) { e.stopPropagation(); escRef.current(e); }
      if (trap && e.key === 'Tab') {
        const items = [...el.querySelectorAll(SURF_FOCUSABLE)];
        if (!items.length) { e.preventDefault(); return; }
        const a = items[0], z = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === a || document.activeElement === title)) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    el.addEventListener('keydown', onKey);
    return () => {
      el.removeEventListener('keydown', onKey);
      restoreInert && restoreInert();
      // a canvas that made itself inert because this surface covered it (data-ifs-cover-inert) is cleared now, not on its next frame,
      // so the focus call below lands (A11Y H1, Dec 1)
      prevPath.forEach(n => { if (n.hasAttribute('data-ifs-cover-inert')) { n.removeAttribute('inert'); n.removeAttribute('data-ifs-cover-inert'); } });
      if (prev && prev.focus && document.contains(prev)) { prev.focus({ preventScroll: true }); return; }
      const near = prevPath.find(n => document.contains(n) && n.matches(SURF_FOCUSABLE + ',main,[tabindex]'));
      const target = near || document.querySelector('main');
      if (target) { if (!target.matches(SURF_FOCUSABLE) && !target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
    };
  }, [active, trap]);
}

let surfUid = 0;
function useSurfaceId(p) { return React.useMemo(() => `${p}-${++surfUid}`, []); }

// Figma: tooltip-organism (67:6151)
// Props: content (Figma Label / Content slot), hotkey (hotkey-atom text, e.g. "⌘/"; absent = show-hotkey off),
// color black|grey ("grey (for black bg)"), type bottom|top|left|right = side the ARROW is on
// (bottom → bubble sits above the trigger, the default), arrow left|center|right (top/bottom only).
// Wraps one trigger child; shows after the 300ms pointer wait (M3) and at once on keyboard focus. Rule 14.11 (UI tooltip, WCAG 1.4.13,
// Nov 26): hoverable (the pointer can move from the trigger onto the bubble and rest there), a short grace before it closes
// (--motion-duration-100, so the 4 px gap between trigger and bubble doesn't close it), and Esc closes it from anywhere while it is shown
// (a document listener; focus and pointer stay where they are). Closing itself is instant (no fade).
// open/onOpenChange to control. `inline` renders the bubble alone (gallery).
// Anchored mode (2.0.11, Figma spec check SC-1 / SC-2 / SC-7 / IF-4): pass `anchor` (an element, a ref or a function that returns the element)
// and no children: nothing is wrapped, and the bubble renders at the end of <body>, fixed to the anchor, so a scrolling or clipped parent
// (a select list, the tags in a field) never cuts it. It listens to the anchor's own hover (the same 300 wait and 100 grace, and the bubble is
// hoverable); `active` shows it at once while true (keyboard focus on a field, the keyboard-active option); `when(el)` is checked at show
// time (IFS.isTruncated for a cut-off value). Default side (owner Dec 10, FB-U1): above the anchor (type "bottom", arrow at the start), below
// it when there is no room; pass type="top" for below (a screen picks another side when the bubble would cover what people need to read).
// beside (SC-2, owner Dec 8): an element (or a function that returns it), such as the select list: the bubble sits beside it on its end
// side, level with the anchor, so it covers no other rows; with no room there it falls back to below / above. onBubbleHover(bool) tells a
// host that tracks hover itself (listen={false}) when the pointer is on the bubble, so the bubble stays hoverable (WCAG 1.4.13).
// FB-6 (Figma refresh Dec 9): while shown, the anchored bubble adds its id to the anchor's aria-describedby (removed when it hides), except
// when its text is the anchor's accessible name already; describe={false} turns this off (IconButton: the tooltip is its label).
function Tooltip(props) {
  if (props.anchor !== undefined) return <TooltipAt {...props} />;
  return <TooltipWrap {...props} />;
}
// Is the text in `el` cut off (ellipsis)? For anchored tooltips on truncated values (SC-1, SC-2, SC-13).
function isTruncated(el) { return !!el && (el.scrollWidth > el.clientWidth + 1); }
// listen={false}: only `active` shows it (a host that tracks hover itself); escape={false}: Esc is left to the host (a list that closes on Esc).
function TooltipAt({ anchor, content, hotkey, color = 'black', type = 'bottom' /* owner Dec 10 (FB-U1): above by default, as TooltipWrap (was 'top', below) */, arrow = 'left', when, active, listen = true, escape = true, className, beside, onBubbleHover,
  describe = true, id: idIn, point, delay = IFS.motionMs('--motion-duration-300', 300) }) {
  const getEl = () => (typeof anchor === 'function' ? anchor() : anchor && typeof anchor === 'object' && 'current' in anchor ? anchor.current : anchor);
  const [hover, setHover] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);
  const [place, setPlace] = React.useState(null);
  const timer = React.useRef(), bound = React.useRef(null), bubbleRef = React.useRef(null);
  const ownId = useSurfaceId('ifs-tooltip');
  const id = idIn || ownId;
  const grace = () => IFS.motionMs('--motion-duration-100', 100);
  const leave = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setHover(false), grace()); };
  // listen on the anchor element itself (re-bound when the element changes)
  React.useEffect(() => {
    const el = listen ? getEl() : null;
    if (el === bound.current) return;
    const prev = bound.current; bound.current = el;
    const off = n => { const h = n.__ifsTip; if (!h) return; n.removeEventListener('mouseenter', h.enter); n.removeEventListener('mouseleave', h.leave);
      n.removeEventListener('focus', h.focus); n.removeEventListener('blur', h.blur); delete n.__ifsTip; };
    if (prev) off(prev);
    if (!el) return;
    const enter = () => { clearTimeout(timer.current); timer.current = setTimeout(() => { setDismissed(false); setHover(true); }, delay); };
    // keyboard focus shows it at once (rule 14.11); a mouse click that focuses does not
    const focus = () => { if (el.matches && el.matches(':focus-visible')) { clearTimeout(timer.current); setDismissed(false); setHover(true); } };
    const blur = () => { clearTimeout(timer.current); setHover(false); };
    el.__ifsTip = { enter, leave, focus, blur, off };
    el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave);
    el.addEventListener('focus', focus); el.addEventListener('blur', blur);
  });
  React.useEffect(() => () => {
    clearTimeout(timer.current);
    const el = bound.current;
    if (el && el.__ifsTip) el.__ifsTip.off(el);
  }, []);
  React.useEffect(() => { if (active) setDismissed(false); }, [active]);
  const el = getEl();
  const shown = (hover || !!active) && !dismissed && !!el && content != null && content !== '' && (!when || when(el));
  // FB-6: describe the anchor while the bubble shows
  React.useEffect(() => {
    if (!shown || !describe || !el || !el.setAttribute) return undefined;
    const name = (el.getAttribute('aria-label') || el.textContent || '').trim();
    if (typeof content === 'string' && content.trim() === name) return undefined;
    const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
    if (ids.includes(id)) return undefined;
    el.setAttribute('aria-describedby', [...ids, id].join(' '));
    return () => {
      const now = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(x => x && x !== id);
      if (now.length) el.setAttribute('aria-describedby', now.join(' ')); else el.removeAttribute('aria-describedby');
    };
  }, [shown, el, describe, content]);
  React.useEffect(() => {
    if (!shown || !escape) return undefined;
    // Esc dismisses it; when the focused control has an open list or popup, that Esc is also the control's (it closes the list too)
    const k = e => { if (e.key === 'Escape') { const f = document.activeElement;
      if (!(f && f.getAttribute && f.getAttribute('aria-expanded') === 'true')) e.stopPropagation(); clearTimeout(timer.current); setDismissed(true); setHover(false); } };
    document.addEventListener('keydown', k, true);
    return () => document.removeEventListener('keydown', k, true);
  }, [shown]);
  React.useLayoutEffect(() => {
    if (!shown) { setPlace(null); return undefined; }
    const calc = () => {
      const a = getEl(), b = bubbleRef.current; if (!a || !b) return;
      const r = a.getBoundingClientRect(), bw = b.offsetWidth, bh = b.offsetHeight, gap = 4 /* --space-100 */, edge = 8;
      const vw = document.documentElement.clientWidth;
      const rtlB = getComputedStyle(a).direction === 'rtl';
      const side = beside ? (typeof beside === 'function' ? beside() : beside && 'current' in beside ? beside.current : beside) : null;
      // scrolled out of view (the page, or the list it sits in): a hover tooltip closes, a held one hides until its anchor is back
      const clip = side ? side.getBoundingClientRect() : null;
      if (r.bottom <= 0 || r.top >= window.innerHeight || (clip && (r.bottom <= clip.top || r.top >= clip.bottom))) { setPlace(null); setHover(false); return; }
      if (side) {
        const L = side.getBoundingClientRect();
        const room = rtlB ? L.left - gap - edge : vw - L.right - gap - edge;
        if (room >= bw) {
          const y = Math.max(edge, Math.min(r.top + r.height / 2 - bh / 2, window.innerHeight - bh - edge));
          setPlace({ beside: true, rtl: rtlB, x: rtlB ? vw - L.left + gap : L.right + gap, y });
          return;
        }
      }
      const below = type !== 'bottom';
      const flip = below ? r.bottom + gap + bh > window.innerHeight && r.top - gap - bh >= 0 : r.top - gap - bh < 0;
      const down = below ? !flip : flip;
      if (point) { // FB-5: the wrap-mode tooltip: the arrow tip points at the trigger's centre (as before), flipped and clamped like this one
        const c = r.left + r.width / 2, off = 12.3 /* --space-200 inset + half the 8.6 arrow */;
        const raw = arrow === 'center' ? c - bw / 2 : arrow === 'right' ? c + off - bw : c - off;
        setPlace({ down, rtl: false, x: Math.max(edge, Math.min(raw, vw - bw - edge)), y: down ? r.bottom + gap : window.innerHeight - r.top + gap });
        return;
      }
      const rtl = getComputedStyle(a).direction === 'rtl';
      const start = arrow === 'center' ? (rtl ? vw - r.right + (r.width - bw) / 2 : r.left + (r.width - bw) / 2) : rtl ? vw - r.right : r.left;
      const x = Math.max(edge, Math.min(start, vw - bw - edge));
      setPlace({ down, rtl, x, y: down ? r.bottom + gap : window.innerHeight - r.top + gap });
    };
    calc();
    // while shown, it also watches its anchor every frame: a floating list (Select, Combobox) moves only once React re-renders it from
    // its own scroll handler, after this one ran, so the bubble follows the list wherever and whenever it moves (as floating-ui autoUpdate)
    let raf = 0, last = '';
    const watch = () => { const a = getEl(); if (a) { const r = a.getBoundingClientRect(), key = r.top + ',' + r.left; if (key !== last) { last = key; calc(); } } raf = requestAnimationFrame(watch); };
    raf = requestAnimationFrame(watch);
    window.addEventListener('scroll', calc, true); window.addEventListener('resize', calc);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', calc, true); window.removeEventListener('resize', calc); };
  }, [shown, content]);
  if (!shown || typeof document === 'undefined') return null;
  const side = place ? (place.beside ? 'end' : place.down ? 'top' : 'bottom') : (type === 'bottom' ? 'bottom' : 'top');
  const pos = !place ? { visibility: 'hidden', top: 0 } : { ...(place.beside || place.down ? { top: place.y } : { bottom: place.y }),
    ...(place.rtl ? { right: place.x } /* ltr: fixed placement measured from the anchor */ : { left: place.x } /* ltr: fixed placement measured from the anchor */) };
  return ReactDOM.createPortal(
    <span ref={bubbleRef} className="ifs-tooltip-float" style={{ position: 'fixed', zIndex: 'var(--z-index-tooltip)', ...pos }}
      onMouseEnter={() => { clearTimeout(timer.current); onBubbleHover && onBubbleHover(true); }} onMouseLeave={() => { leave(); onBubbleHover && onBubbleHover(false); }}
      onMouseDown={e => { if (beside) e.preventDefault(); /* keep focus in the field whose list it names */ }}>
      <span role="tooltip" id={id} className={IFS.cx('ifs-tooltip', `ifs-tooltip--${side}`, `ifs-tooltip--arrow-${arrow}`, color === 'grey' && 'ifs-tooltip--grey', className)}>
        <span className="ifs-tooltip__body">{content}{hotkey && <span className="ifs-tooltip__hotkey">{hotkey}</span>}</span>
        <span className="ifs-tooltip__arrow" />
      </span>
    </span>, document.body);
}
// FB-5 (Figma refresh Dec 9): a top / bottom wrap-mode bubble renders like the anchored one (at the end of <body>, fixed to its trigger),
// so it flips to the other side when there is no room and keeps 8 from the window edge; the arrow still points at the trigger's centre.
// left / right keep the absolute placement inside the anchor. FB-7: it shows at once only on keyboard focus (:focus-visible); a mouse
// click that focuses the trigger waits like hover.
function TooltipWrap({ content, hotkey, color = 'black', type = 'bottom', arrow = 'center', delay = IFS.motionMs('--motion-duration-300', 300) /* M3: the pointer wait, the only delay */, open, defaultOpen, onOpenChange, inline, children, className }) {
  const [shown, setShown] = useSurfaceState(open, defaultOpen, onOpenChange);
  const id = useSurfaceId('ifs-tooltip');
  const timer = React.useRef();
  const anchorRef = React.useRef(null);
  const side = type === 'left' || type === 'right';
  const bubble = (
    <span role="tooltip" id={id} className={IFS.cx('ifs-tooltip', `ifs-tooltip--${type}`, !side && `ifs-tooltip--arrow-${arrow}`, color === 'grey' && 'ifs-tooltip--grey', className)}>
      <span className="ifs-tooltip__body">{content}{hotkey && <span className="ifs-tooltip__hotkey">{hotkey}</span>}</span>
      <span className="ifs-tooltip__arrow" />
    </span>
  );
  React.useEffect(() => () => clearTimeout(timer.current), []);
  // Esc closes it from anywhere while it is shown (WCAG 1.4.13 dismissible), not only from the trigger
  React.useEffect(() => {
    if (inline || !shown) return undefined;
    // capture phase: inside a Modal / Drawer / Popover the first Esc closes only the tooltip (audit run 2 H1)
    const k = e => { if (e.key === 'Escape') { e.stopPropagation(); clearTimeout(timer.current); setShown(false); } };
    document.addEventListener('keydown', k, true);
    return () => document.removeEventListener('keydown', k, true);
  }, [shown, inline]);
  if (inline) return bubble;
  const show = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setShown(true), shown ? 0 : delay); };
  const hide = () => { clearTimeout(timer.current); setShown(false); };
  // pointer out: a short grace, so the pointer can cross the gap onto the bubble (resting on the bubble keeps it open)
  const leave = () => { clearTimeout(timer.current); if (shown) timer.current = setTimeout(() => setShown(false), IFS.motionMs('--motion-duration-100', 100)); };
  const child = React.Children.only(children);
  return (
    <span ref={anchorRef} className="ifs-tooltip-anchor" onMouseEnter={show} onMouseLeave={leave}
      onFocus={e => { if (e.target.matches && e.target.matches(':focus-visible')) { clearTimeout(timer.current); setShown(true); } else show(); }} onBlur={hide}>
      {React.cloneElement(child, { 'aria-describedby': shown ? id : child.props['aria-describedby'] /* keeps the child's own description (Button disabledReason) while hidden */ })}
      {shown && side && bubble}
      {!side && <TooltipAt anchor={anchorRef} id={id} content={content} hotkey={hotkey} color={color} type={type} arrow={arrow} point
        listen={false} escape={false} describe={false} active={shown} className={className}
        onBubbleHover={on => { if (on) clearTimeout(timer.current); else leave(); }} />}
    </span>
  );
}

// A17 (owner Dec 9): every warning uses the triangle; info has its own filled icon (status-info-filled).
const SURF_STATUS_ICON = { error: 'status-error-filled', warning: 'status-warning-triangle-filled', info: 'status-info-filled', success: 'status-success-filled' };

// Figma: alert-organism (1440:5440); renamed InlineNotification (A17, owner Dec 9: "Alert" wasn't clear). IFS.Alert is a deprecated alias until 3.0.
// A message about this region that needs your attention while you view it (rule 14.12); it sits inline at the full width of its region.
// Props: type info|warning|error (info added Dec 9; success = Figma variant only, screens never use it, rule 14.12), title, children = Body text,
// the status icon (16) ALWAYS shows (owner Dec 10, 6-A: error and warning must not differ by colour alone, WCAG 1.4.1); showIcon is
// deprecated until 3.0 (accepted and ignored), action = button label (Secondary S, owner Dec 10: never Primary, rule 14.2; absent = show-button off), onAction, onClose (shows the close
// icon-button; Figma show-close-icon), closable=false to hide it. Look K (J's tint and faint line + a soft glow outside) and the aligned layout (owner Dec 10); the status icon is 16 (owner Dec 10: 12
// looked too small). The classes stay .ifs-alert*.
function InlineNotification({ type: t = 'error', title, children, showIcon /* deprecated (owner Dec 10, 6-A): ignored, the icon always shows */, action, onAction, onClose, closable = true, className, ...rest }) {
  const type = t === 'danger' ? 'error' : t; // C1 status word
  return (
    <div role={type === 'error' ? 'alert' : 'status'} className={IFS.cx('ifs-alert', `ifs-alert--${type}`, className)} {...rest}>
      {SURF_STATUS_ICON[type] && <span className="ifs-alert__status"><IFS.Icon name={SURF_STATUS_ICON[type]} size={16} className="ifs-alert__icon" /></span>}
      <div className="ifs-alert__main">
        <div className="ifs-alert__text">
          <span className="ifs-alert__title">{title}</span>
          {children != null && <div className="ifs-alert__body">{children}</div>}
        </div>
        {action && <IFS.Button type="secondary" size="s" onClick={onAction}>{action}</IFS.Button>}
      </div>
      {closable && <span className="ifs-alert__dismiss"><IFS.IconButton className="ifs-alert__close" icon="system-close" label="Dismiss" type="ghost" size="s" onClick={onClose} /></span>}
    </div>
  );
}
let alertWarned = false;
// Alert: the old name of InlineNotification (owner Dec 9, A17), deprecated until 3.0 (warns once): use InlineNotification.
function Alert(props) {
  if (!alertWarned && typeof console !== 'undefined') { alertWarned = true; console.warn('[IFS] Alert is deprecated (2.0.12, until 3.0): it is renamed InlineNotification; use IFS.InlineNotification.'); }
  return <InlineNotification {...props} />;
}

// Figma: snackbar-organism (3795:29459); renamed ToastNotification (owner Dec 10). IFS.Snackbar is a deprecated alias until 3.0.
// The toast notification (A17, owner Dec 9): the result of your own action (a title, e.g. "Optimization completed", an optional action
// such as Undo) or something done elsewhere or by someone else (avatar + title; when it closes by itself it stays in the tray as a NotificationCard).
// Props: title (Label/M/medium; no place or time), avatar = Avatar props (someone else's event; size m, 32),
// status warning|error (the status icon, 16, before the text; default none, no bar or glow: option A, muted),
// secondaryAction / primaryAction = { label, onClick } (both Secondary S since Dec 10: a notification never adds a Primary, rule 14.2;
// add iconLeft, e.g. Undo → 'arrow-back-up'),
// onClose (the close icon-button, "Dismiss"; showClose=false hides it). children = one body line, only when it helps (owner Dec 10: e.g. why an upload was refused; was title only); it starts under the title.
// Use IFS.toast({...same props, duration}) to show one top-end (timing: rule 14.12). The ToastNotification has no live role of its own (G5): the
// message reaches screen readers through IFS.announce (the always-present live regions, rule 9.19), so it is never read twice or missed.
function ToastNotification({ title, children, avatar, status: s, secondaryAction, primaryAction, onClose, showClose = true, className, ...rest }) {
  const status = s === 'danger' ? 'error' : s; // C1 status word
  const icon = (status === 'warning' || status === 'error') && SURF_STATUS_ICON[status];
  return (
    <div className={IFS.cx('ifs-snackbar', icon && `ifs-snackbar--${status}`, className)} {...rest}>
      {avatar && <span className="ifs-snackbar__lead"><IFS.Avatar size="m" {...avatar} /></span>}
      <div className="ifs-snackbar__body">
        {icon && <span className="ifs-snackbar__status"><IFS.Icon name={icon} size={16} className="ifs-snackbar__icon" /></span>}
        <div className="ifs-snackbar__text">
          {title != null && <div className="ifs-snackbar__title">{title}</div>}
          {children != null && <div className="ifs-snackbar__desc">{children}</div>}
        </div>
      </div>
      {(secondaryAction || primaryAction) && <div className="ifs-snackbar__actions">
        {secondaryAction && <IFS.Button type="secondary" size="s" iconLeft={secondaryAction.iconLeft} disabled={secondaryAction.disabled} disabledReason={secondaryAction.disabledReason} onClick={secondaryAction.onClick}>{secondaryAction.label}</IFS.Button>}
        {primaryAction && <IFS.Button type="secondary" size="s" iconLeft={primaryAction.iconLeft} disabled={primaryAction.disabled} disabledReason={primaryAction.disabledReason} onClick={primaryAction.onClick}>{primaryAction.label}</IFS.Button>}
      </div>}
      {showClose && <span className="ifs-snackbar__dismiss"><IFS.IconButton className="ifs-snackbar__close" icon="system-close" label="Dismiss" type="ghost" size="s" onClick={onClose} /></span>}
    </div>
  );
}
let snackbarWarned = false;
// Snackbar: the old name of ToastNotification (owner Dec 10), deprecated until 3.0 (warns once): use ToastNotification.
function Snackbar(props) {
  if (!snackbarWarned && typeof console !== 'undefined') { snackbarWarned = true; console.warn('[IFS] Snackbar is deprecated (2.0.12, until 3.0): it is renamed ToastNotification; use IFS.ToastNotification.'); }
  return <ToastNotification {...props} />;
}

// Toast stack: newest on top. Timing (G5, Nov 25; rule 14.12):
// - with an action (Undo …): shown at least 10 s (TOAST_ACTION_MIN, or `duration` when longer); after that it never closes on time alone: it
//   closes on the user's next command elsewhere (a click on a control, an edit, a navigation; IFS.toast.command() for app-level ones). While
//   the user does nothing it stays. Moving focus, Tab, F6, scrolling and clicks on empty space are not commands.
// - without an action: closes after `duration`, kept within 5–7 s (default 5 s; #26, decided Nov 30, was 6).
// - warning and error toasts (status) stay until the user closes them (✕ or Esc); O3, owner Dec 11 (CUI alignment).
// - hover or keyboard focus holds either kind (there is no sticky toast: `duration` stays within the range; final check M-14). One action toast at a time: a new one replaces the previous (its
//   action stays reachable through the screen's own undo, e.g. Ctrl+Z / history).
// - Esc closes the newest toast, focus stays where it is (A11Y H4, Nov 30); when nothing else handled that Esc (A11Y M1, Dec 1); from inside
//   the toast, focus goes back to where it was before (A11Y M2, Dec 1).
const TOAST_ACTION_MIN = 10000; // ms, G5: the guaranteed time an action toast stays
const TOAST_INFO = 5000, TOAST_INFO_MIN = 5000, TOAST_INFO_MAX = 7000; // ms, G5: a toast without an action (5–7 s, default 5 since Nov 30, #26)
const surfToasts = { list: [], subs: new Set(), seq: 0 };
const surfToastEmit = () => surfToasts.subs.forEach(f => f(surfToasts.list));
// M3: a dismissed toast fades and slides 16 out to the end side in 50 (.is-leaving), then leaves the stack.
function surfDismissToast(id) {
  if (!surfToasts.list.some(t => t.id === id && !t.leaving)) return;
  surfToasts.list = surfToasts.list.map(t => (t.id === id ? { ...t, leaving: true } : t)); surfToastEmit();
  setTimeout(() => { surfToasts.list = surfToasts.list.filter(t => t.id !== id); surfToastEmit(); }, IFS.motionMs('--motion-duration-50', 50));
}
const hasAction = t => !!(t.primaryAction || t.secondaryAction);
// A command elsewhere closes every action toast that is past its minimum and not held.
const toastCommandSubs = new Set();
function surfToastCommand() { [...toastCommandSubs].forEach(f => f()); }
const TOAST_COMMAND = 'button, a[href], input:not([type=text]):not([type=search]):not([type=email]):not([type=number]):not([type=password]), select, '
  + '[role=button], [role=menuitem], [role=menuitemradio], [role=menuitemcheckbox], [role=option], [role=radio], [role=tab], [role=switch], [role=checkbox]';
let toastListening = false;
let toastFocusBefore = null; // the last element focused outside the toast stack (A11Y M2, Dec 1)
function listenForCommands() {
  if (toastListening || typeof document === 'undefined') return;
  toastListening = true;
  const outside = t => t instanceof Element && !t.closest('.ifs-snackbar-stack');
  document.addEventListener('click', e => { if (outside(e.target) && e.target.closest(TOAST_COMMAND)) surfToastCommand(); }, true);
  document.addEventListener('change', e => { if (outside(e.target)) surfToastCommand(); }, true);
  window.addEventListener('popstate', surfToastCommand);
  window.addEventListener('hashchange', surfToastCommand);
  // A11Y H4 (Nov 30; rules 9.6, 14.12): Esc closes the newest toast and leaves focus where it is. A surface that handles Esc itself
  // (modal, drawer, menu, popover) stops it or calls preventDefault, so it closes that surface, not the toast. The check waits until
  // every listener has seen the key (a document listener added later runs after this one; A11Y M1, Dec 1). When focus is inside the
  // toast being closed, it goes back to where it was before it entered the stack, else <main>, never the page body (A11Y M2, Dec 1).
  if (document.activeElement && document.activeElement !== document.body && outside(document.activeElement)) toastFocusBefore = document.activeElement;
  document.addEventListener('focusin', e => { if (outside(e.target)) toastFocusBefore = e.target; }, true);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || e.defaultPrevented || !toastEscStack.length) return;
    setTimeout(() => {
      if (e.defaultPrevented || !toastEscStack.length) return;
      const host = surfToasts.host, a = document.activeElement;
      if (host && a && host.contains(a)) {
        const b = toastFocusBefore;
        const back = b && b.isConnected && !b.closest('[inert]') && b.focus ? b : document.querySelector('main');
        if (back) { if (back.tagName === 'MAIN' && !back.hasAttribute('tabindex')) back.setAttribute('tabindex', '-1'); back.focus({ preventScroll: true }); }
      }
      toastEscStack.reduce((x, y) => (y.order > x.order ? y : x)).close();
    }, 0);
  });
}
const toastEscStack = []; // the open toasts: { order, close }; the highest order is the newest
let toastOrder = 0; // one counter for IFS.toast and patterns' own toasts, so "newest" holds across both
// The one toast timing (rule 14.12), for IFS.toast and any pattern that shows its own ToastNotification (Documents feedback):
// useToastTiming({ action, duration, onClose }) → handlers to spread on the toast's wrapper (hover / focus hold it).
// restart (FB-12): a changing value starts the timer again from the full time (IFS.toast with the same title and text as one showing).
function useToastTiming({ action, duration, onClose, order, restart, stay }) {
  const ms = stay ? 0 // O3 (owner Dec 11, CUI alignment): a warning or error toast never closes on time; the user closes it (✕ or Esc)
    : action ? Math.max(TOAST_ACTION_MIN, duration || 0)
    : Math.min(TOAST_INFO_MAX, Math.max(TOAST_INFO_MIN, duration || TOAST_INFO)); // no action: 5–7 s whatever is passed (rule 14.12)
  const [held, setHeld] = React.useState(false);
  const left = React.useRef(ms), armed = React.useRef(false), heldRef = React.useRef(false), closeRef = React.useRef(onClose);
  heldRef.current = held; closeRef.current = onClose;
  const orderRef = React.useRef(null);
  if (orderRef.current == null) orderRef.current = order != null ? order : ++toastOrder;
  React.useEffect(() => {
    listenForCommands();
    const f = () => { if (armed.current && !heldRef.current) closeRef.current && closeRef.current(); };
    toastCommandSubs.add(f);
    const esc = { order: orderRef.current, close: () => closeRef.current && closeRef.current() };
    toastEscStack.push(esc);
    return () => { toastCommandSubs.delete(f); const i = toastEscStack.indexOf(esc); if (i >= 0) toastEscStack.splice(i, 1); };
  }, []);
  const lastRestart = React.useRef(restart);
  if (lastRestart.current !== restart) { lastRestart.current = restart; left.current = ms; armed.current = false; }
  React.useEffect(() => {
    if (held || !ms || armed.current) return undefined;
    const started = Date.now();
    const h = setTimeout(() => { if (action) armed.current = true; else closeRef.current && closeRef.current(); }, left.current);
    return () => { clearTimeout(h); left.current = Math.max(0, left.current - (Date.now() - started)); };
  }, [held, restart]);
  return { onMouseEnter: () => setHeld(true), onMouseLeave: () => setHeld(false), onFocus: () => setHeld(true), onBlur: () => setHeld(false) };
}
function SurfToastItem({ t }) {
  const close = () => surfDismissToast(t.id);
  const hold = useToastTiming({ action: hasAction(t), duration: t.duration, onClose: close, order: t.order, restart: t.restart, stay: t.status === 'warning' || t.status === 'error' || t.status === 'danger' });
  const wrap = a => a && { ...a, onClick: e => { a.onClick && a.onClick(e); close(); } };
  const { id, order, duration, description, leaving, announce, restart, ...props } = t;
  return (
    <div className={leaving ? 'is-leaving' : undefined} {...hold}>
      <ToastNotification {...props} primaryAction={wrap(t.primaryAction)} secondaryAction={wrap(t.secondaryAction)} onClose={close}>{description}</ToastNotification>
    </div>
  );
}
// C3 (Nov 23): toasts sit top-end, below the page or Explore header (never over the nav bar or the header), one page margin
// from the window edge (--layout-float-inset in CSS). floatTop() = the bottom of the lowest visible header, in px from the window top.
const FLOAT_HEADERS = '.ifs-page-header, .ifs-explore-header, .ifs-page-top__heading, .ifs-navbar';
function floatTop() {
  if (typeof document === 'undefined') return 0;
  let b = 0;
  for (const el of document.querySelectorAll(FLOAT_HEADERS)) { const r = el.getBoundingClientRect(); if (r.height && r.bottom > b && r.top < window.innerHeight / 2) b = r.bottom; }
  return Math.round(b);
}
IFS.floatTop = floatTop;
// C3: ONE stack element for every message (toasts, Documents feedback, live notifications), so two can never overlap.
// IFS.snackbarHost() returns it; patterns render into it with a portal. Its top is measured each time a message arrives.
function snackbarHost() {
  if (typeof document === 'undefined') return null;
  if (!surfToasts.host || !surfToasts.host.isConnected) {
    surfToasts.host = document.createElement('div');
    surfToasts.host.className = 'ifs-snackbar-stack';
    document.body.appendChild(surfToasts.host);
  }
  return surfToasts.host;
}
snackbarHost.place = (top = floatTop()) => { const h = snackbarHost(); if (h) h.style.setProperty('--float-top', `${top}px`); };
IFS.snackbarHost = snackbarHost;
function SurfToastStack() {
  const [list, setList] = React.useState(surfToasts.list);
  React.useEffect(() => { surfToasts.subs.add(setList); return () => surfToasts.subs.delete(setList); }, []);
  React.useLayoutEffect(() => { if (list.length) snackbarHost.place(); }, [list.length]);
  const h = snackbarHost();
  return h ? ReactDOM.createPortal(<>{list.map(t => <SurfToastItem key={t.id} t={t} />)}</>, h) : null;
}
// The readable text of a node (string, number, array or React element), for announcements: <br /> becomes a space.
function textOf(n) {
  if (n == null || typeof n === 'boolean') return '';
  if (typeof n === 'string' || typeof n === 'number') return String(n);
  if (Array.isArray(n)) return n.map(textOf).join('').replace(/\s+/g, ' ').trim();
  if (React.isValidElement(n)) return n.type === 'br' ? ' ' : textOf(n.props.children);
  return '';
}
// toast({ title, description, primaryAction, secondaryAction, duration, announce }) → id. announce = the text read to screen readers
// (default: the title and description's text). toast.dismiss(id). toast.command() = a command the page
// made outside the DOM events the kit listens to (e.g. a client-side route change). The message is announced politely (IFS.announce).
function surfToast(opts) {
  listenForCommands();
  if (!surfToasts.root) {
    const host = document.createElement('div');
    host.style.display = 'contents'; // the toasts render straight into the one stack (snackbarHost) through a portal
    document.body.appendChild(host);
    surfToasts.root = ReactDOM.createRoot(host);
    surfToasts.root.render(<SurfToastStack />);
  }
  // FB-12 (Figma refresh Dec 9): the same title and text as a toast still showing restarts that one's timer: no second toast, no
  // second announcement.
  const same = surfToasts.list.find(t => !t.leaving && textOf(t.title) === textOf(opts.title) && textOf(t.description) === textOf(opts.description));
  if (same) {
    surfToasts.list = surfToasts.list.map(t => (t === same ? { ...t, restart: (t.restart || 0) + 1 } : t));
    surfToastEmit();
    return same.id;
  }
  const id = ++surfToasts.seq;
  const action = hasAction(opts);
  const duration = opts.duration;
  if (action) surfToasts.list.filter(t => hasAction(t) && !t.leaving).forEach(t => surfDismissToast(t.id)); // one action toast at a time
  surfToasts.list = [{ ...opts, duration, id, order: ++toastOrder }, ...surfToasts.list];
  surfToastEmit();
  // Announce the text of the title and description, whatever they are (a string or JSX); `announce` overrides it (rule 9.19).
  const title = textOf(opts.title), desc = textOf(opts.description);
  const said = opts.announce != null ? opts.announce : desc ? `${title}. ${desc}` : title;
  if (IFS.announce && said) IFS.announce(said);
  return id;
}
surfToast.dismiss = surfDismissToast;
surfToast.command = surfToastCommand;
// Hook form: const show = useToast(); show({ title: 'Saved' })
function useToast() { return surfToast; }
// useSnackbar: the old name of useToast, kept as an alias.
function useSnackbar() { return useToast(); }
// useSnackbarTiming: the old name of useToastTiming, kept as an alias.
function useSnackbarTiming(opts) { return useToastTiming(opts); }

// Figma: overlay-background (338:21403)
// One overlay (SF-7, owner Dec 9): --color-overlay-screen, no blur. Props: type strong | base (kept until 3.0; both draw the same), onClick, inline (absolute, not fixed).
function Overlay({ type = 'strong', inline, className, ...rest }) {
  return <div aria-hidden="true" className={IFS.cx('ifs-overlay', `ifs-overlay--${type}`, inline && 'ifs-overlay--inline', className)} {...rest} />;
}

// Figma: modal-organism (4169:208596)
// Props: open / defaultOpen / onOpenChange, title (Header Slot), children (Content slot),
// secondaryAction / primaryAction = { label, onClick, disabled, disabledReason (AC-U6, rule 9.10), iconLeft } (Secondary L + Primary L, 5-A owner Dec 9; split footer),
// footer (custom footer node, replaces the two buttons), dismissible=false hides ✕ and blocks Esc/overlay close,
// overlay strong|base (the one overlay; both draw the same) | none, size s|m|l (5-B, owner Dec 9, by task; rule 3.17): s 400 (default; a confirmation or one decision, at most 1–2 fields),
// m 600 (a form with several fields), l 880 (wide content: a table, a compare view); every size caps at the viewport minus the page margin.
// width: deprecated until 3.0 (warns once; use size). inline (renders the card in place without overlay — gallery).
let modalWidthWarned = false;
function Modal({ open, defaultOpen, onOpenChange, title, children, secondaryAction, primaryAction, footer, dismissible = true, overlay = 'strong', size = 's', width, inline, className, style }) {
  if (width != null && !modalWidthWarned && typeof console !== 'undefined') { modalWidthWarned = true; console.warn('[IFS] Modal width is deprecated (2.0.12, until 3.0): use size="s" (400) | "m" (600) | "l" (880), chosen by the task.'); }
  const [isOpen, setOpen] = useSurfaceState(open, defaultOpen, onOpenChange);
  const ref = React.useRef();
  const titleId = useSurfaceId('ifs-modal-title');
  const close = () => dismissible && setOpen(false);
  useSurfaceFocus(ref, !inline && isOpen, { onEscape: close, trap: true });
  const ex = IFS.useExit(isOpen, '--motion-duration-100'); // M3: the modal closes in 100
  if (!inline && !ex.mounted) return null;
  const card = (
    <div ref={ref} role="dialog" aria-modal={inline ? undefined : 'true'} aria-labelledby={titleId} tabIndex={-1}
      className={IFS.cx('ifs-modal', `ifs-modal--${size}`, !inline && ex.leaving && 'is-leaving', className)} style={{ width: IFS.remOf(width), ...style }}>
      <div className="ifs-modal__header">
        <h2 id={titleId} className="ifs-surface__title">{title}</h2>
        {dismissible && <IFS.IconButton icon="system-close" label="Close" type="ghost" size="s" onClick={close} />}
      </div>
      <div className="ifs-modal__body ifs-scroll">{children}</div>
      {(footer || secondaryAction || primaryAction) && <div className="ifs-modal__footer">
        {footer || <>
          {secondaryAction && <IFS.Button type="secondary" size="l" /* 5-A (owner Dec 9): Secondary + Primary, no Tertiary */ iconLeft={secondaryAction.iconLeft} disabled={secondaryAction.disabled} disabledReason={secondaryAction.disabledReason} onClick={secondaryAction.onClick}>{secondaryAction.label}</IFS.Button>}
          {primaryAction && <IFS.Button type="primary" size="l" iconLeft={primaryAction.iconLeft} disabled={primaryAction.disabled} disabledReason={primaryAction.disabledReason} onClick={primaryAction.onClick}>{primaryAction.label}</IFS.Button>}
        </>}
      </div>}
    </div>
  );
  if (inline) return card;
  return <>
    {overlay !== 'none' && <Overlay type={overlay} onClick={close} className={ex.leaving ? 'is-leaving' : undefined} />}
    <div className="ifs-modal-layer" onMouseDown={e => { if (e.target === e.currentTarget) close(); }}>{card}</div>
  </>;
}

// Figma: drawer-organism (4394:21241)
// Props: open / defaultOpen / onOpenChange, title (Header slot), expanded / defaultExpanded=true / onExpandedChange
// (Figma Expanded; False = header only), collapsible (show the diagonal collapse/expand button),
// showClose (show-button-close), tabs (node, show-tabs), subtitle + segmented (node, show-subtitle /
// show-segmented-control), children (Content slot), side right|left, overlay none|strong|base,
// height, inline (renders in place — gallery). Esc closes.
// dismissible (default true; SF-5, rule 14.14 "blocking"): false hides ✕ and collapse, and Esc and the overlay click do nothing, until the
// screen closes it (open=false) when the task is done.
// Three states (SF-U1, owner Dec 9; the same logic as the Cooper chat, orb → small → large): folded (expanded=false: header only), small
// (today's width, --layout-region-panel 380) and large (the large panel width, --layout-region-panel-l 600). size / defaultSize small|large /
// onSizeChange; resizable (default true) shows the second header button that switches small ↔ large.
// actions (node): header controls before the drawer's own buttons, as on Panel (e.g. the notification tray's "Mark all as read" + filter).
function Drawer({ open, defaultOpen, onOpenChange, title, expanded, defaultExpanded = true, onExpandedChange, collapsible = true, showClose = true, dismissible = true,
  size, defaultSize = 'small', onSizeChange, resizable = true,
  tabs, subtitle, segmented, actions, children, side = 'right', overlay = 'none', height, inline, className, style }) {
  const [isOpen, setOpen] = useSurfaceState(open, defaultOpen, onOpenChange);
  const [isExp, setExp] = useSurfaceState(expanded, expanded === undefined ? defaultExpanded : undefined, onExpandedChange);
  const [sz, setSz] = useSurfaceState(size, size === undefined ? defaultSize : undefined, onSizeChange);
  const large = sz === 'large';
  const ref = React.useRef();
  const titleId = useSurfaceId('ifs-drawer-title');
  const close = () => { if (dismissible) setOpen(false); }; // SF-5: a blocking drawer ignores Esc and the overlay click
  useSurfaceFocus(ref, !inline && isOpen, { onEscape: close, trap: overlay !== 'none' });
  const ex = IFS.useExit(isOpen, '--motion-duration-100'); // M3: drawers slide out in 100
  if (!inline && !ex.mounted) return null;
  const panel = (
    <div ref={ref} role="dialog" /* a div, not aside: aside may not take role dialog (axe aria-allowed-role) */ aria-modal={!inline && overlay !== 'none' ? 'true' : undefined} aria-labelledby={titleId} tabIndex={-1}
      className={IFS.cx('ifs-drawer', `ifs-drawer--${side}`, !inline && 'ifs-drawer--floating', !inline && ex.leaving && 'is-leaving', !isExp && 'ifs-drawer--collapsed', isExp && large && 'ifs-drawer--large', className)}
      style={{ height, ...style }}>
      <div className="ifs-drawer__header">
        <h2 id={titleId} className="ifs-surface__title">{title}</h2>
        <div className="ifs-surface__actions">
          {actions}
          {resizable && isExp && <IFS.IconButton icon={large ? 'arrow-horizontal-collapse' : 'arrow-horizontal-expand'} label={large ? 'Make smaller' : 'Make larger'}
            aria-pressed={large} type="ghost" size="s" onClick={() => setSz(large ? 'small' : 'large')} />}
          {collapsible && dismissible && <IFS.IconButton icon={isExp ? 'arrow-diagonal-collapse' : 'arrow-diagonal-expand'} label={isExp ? 'Collapse' : 'Expand'}
            aria-expanded={isExp} type="ghost" size="s" onClick={() => setExp(!isExp)} />}
          {showClose && dismissible && <IFS.IconButton icon="system-close" label="Close" type="ghost" size="s" onClick={close} />}
        </div>
      </div>
      {tabs && <div className="ifs-drawer__tabs">{tabs}</div>}
      {(subtitle || segmented) && <div className="ifs-drawer__sub">
        {subtitle && <h3 className="ifs-drawer__subtitle">{subtitle}</h3>}
        {segmented}
      </div>}
      <div className="ifs-drawer__content ifs-scroll">{children}</div>
    </div>
  );
  if (inline || overlay === 'none') return panel;
  return <><Overlay type={overlay} onClick={close} />{panel}</>;
}

// Figma: panel-organism (4305:365421); collapsed rail = sidebar-organism View=Collapsed as the pattern screens draw it.
// Props: title, actions (node, header right, before the buttons), expanded / defaultExpanded=true / onExpandedChange
// (Figma Expanded: 380px ↔ 48px rail holding only the ←| expand button), dot error|warning (status dot on the rail's button:
// red = errors / open questions, orange = warnings only), showEvidence (show-evidence-chain, circle Tertiary S icon-button),
// onEvidence, onClose (shows ✕ instead of the collapse toggle; the panel then never collapses), collapsible (default true: every panel can fold;
// false only when a screen is specifically asked to stay open: no toggle, always open; rule 3.18, Nov 20), full (fills the content area),
// children (Content slot). Lives in the page layout: no scrim, no focus trap.
// Name (SF-3): the open panel's region is named by its title (aria-labelledby on the h2), a string or a node; the rail by aria-label.
function Panel({ title, actions, expanded, defaultExpanded = true, onExpandedChange, dot, showEvidence = true, onEvidence, onClose, collapsible = true, full, children, className, style }) {
  const [isExp, setExp] = useSurfaceState(expanded, expanded === undefined ? defaultExpanded : undefined, onExpandedChange);
  const titleId = useSurfaceId('ifs-panel-title');
  const label = textOf(title) || undefined; // SF-3: the collapsed rail has no title on screen, so it keeps aria-label (the title's text, also for a node)
  if (!isExp && !onClose && collapsible) return (
    <aside className={IFS.cx('ifs-panel', 'ifs-panel--collapsed', className)} style={style} aria-label={label}>
      <IFS.ArrowButton direction="left" type="ghost" dot={dot} label={label ? `Expand ${label.toLowerCase()}` : 'Expand panel'}
        aria-expanded={false} onClick={() => setExp(true)} />
    </aside>
  );
  return (
    <aside className={IFS.cx('ifs-panel', full && 'ifs-panel--full', className)} style={style} aria-labelledby={title != null ? titleId : undefined}>
      <div className="ifs-panel__header">
        <h2 id={titleId} className="ifs-surface__title">{title}</h2>
        <div className="ifs-panel__buttons">
          {actions}
          {showEvidence && <IFS.EvidenceButton onClick={onEvidence} />}
          {onClose
            ? <IFS.IconButton icon="system-close" label="Close" type="ghost" size="s" onClick={onClose} />
            : collapsible && <IFS.IconButton className="ifs-panel__toggle" icon="arrow-bar-right" label="Collapse panel" aria-expanded
                type="ghost" size="s" onClick={() => setExp(false)} />}
        </div>
      </div>
      <div className="ifs-panel__content ifs-scroll">{children}</div>
    </aside>
  );
}
Panel.panelMode = 'push'; // AppShell panel mode by job (Nov 19): a docked panel is used together with the page

// Figma: popover-organism (4394:56471)
// Props: trigger (element; click toggles), open / defaultOpen / onOpenChange, align start|end,
// title (Title slot; absent = show-title off), count (counter-atom), showClose,
// search (show-search: true or placeholder string), searchValue / onSearchChange(value) to control it (onSearch = alias),
// the field is the kit Search (5-P1, Dec 9: ✕ once it has text, Esc clears), onFilter (show-filter: the in-field FilterButton; filtersApplied = its dot),
// children (Content slot), width, inline (renders the card alone — gallery). Esc / outside click / ✕ close.
// Name (SF-4): role="dialog" is named by the title (aria-labelledby, a string or a node); with no title, by the trigger. An inline popover
// with no title takes aria-label / aria-labelledby from the screen.
// size m (default) | s: the compact popover for small pick lists (3-B compact popover, owner Dec 8): 280 wide, a compact header (title Label/M in
// text soft, a 16 counter, no divider) and tighter content; the title stays optional. ChipRow's "+N" uses it.
function Popover({ trigger, open, defaultOpen, onOpenChange, align = 'start', size = 'm', title, count, showClose = true, search, searchValue, onSearchChange, onSearch, onFilter, filtersApplied, children, width, inline,
  'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledby, className, style }) {
  const [isOpen, setOpen] = useSurfaceState(open, defaultOpen, onOpenChange);
  const [innerQ, setInnerQ] = React.useState('');
  const q = searchValue !== undefined ? searchValue : innerQ;
  const setQ = v => { if (searchValue === undefined) setInnerQ(v); onSearchChange && onSearchChange(v); onSearch && onSearch(v); };
  const searchInput = React.useRef();
  const ref = React.useRef();
  const anchor = React.useRef();
  const id = useSurfaceId('ifs-popover');
  // SF-4: the dialog is named by its title; with no title, by its trigger (the trigger keeps its own id, else gets one)
  const triggerId = (trigger && trigger.props && trigger.props.id) || `${id}-trigger`;
  const named = title != null ? `${id}-title` : trigger ? triggerId : undefined;
  useSurfaceFocus(ref, !inline && isOpen, { onEscape: () => setOpen(false) });
  React.useEffect(() => {
    if (inline || !isOpen) return;
    const onDown = e => { if (anchor.current && !anchor.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [isOpen, inline]);
  const ex = IFS.useExit(isOpen, '--motion-duration-50'); // M3: small surfaces close in 50, fade only
  // Keep an anchored popover inside the window (audit final M12): shift it back by what crosses either edge, 8 from the window edge.
  React.useLayoutEffect(() => {
    const el = ref.current; if (inline || !el || !ex.mounted) return;
    el.style.translate = '';
    const r = el.getBoundingClientRect(), vw = document.documentElement.clientWidth, edge = 8;
    const dx = r.right > vw - edge ? (vw - edge) - r.right : r.left < edge ? edge - r.left : 0;
    if (dx) el.style.translate = `${dx}px 0`;
  }, [ex.mounted, inline]);
  const card = (inline || ex.mounted) && (
    <div ref={ref} id={id} role="dialog" aria-labelledby={ariaLabelledby || (ariaLabel ? undefined : named)} aria-label={ariaLabel} tabIndex={-1}
      className={IFS.cx('ifs-popover', size === 's' && 'ifs-popover--s', align === 'end' && 'ifs-popover--end', !inline && ex.leaving && 'is-leaving', className)} style={{ width: IFS.remOf(width), ...style }}>
      {(title != null || showClose) && <div className="ifs-popover__header">
        <div className="ifs-popover__title">
          {title != null && <span id={`${id}-title`} className="ifs-surface__title">{title}</span>}
          {count != null && <span className="ifs-popover__counter">{count}</span>}
        </div>
        {showClose && <IFS.IconButton icon="system-close" label="Close" type="ghost" size="s" onClick={() => setOpen(false)} />}
      </div>}
      {(search || onFilter) && <div className="ifs-popover__tools">
        {/* 5-P1 (owner Dec 9): the kit Search, full width, with the in-field FilterButton when the list has filters */}
        <IFS.Search inputRef={searchInput} value={q} onChange={v => setQ(v)} placeholder={typeof search === 'string' ? search : 'Search'}
          filter={!!onFilter} filtersApplied={filtersApplied} onFilter={onFilter} style={{ width: '100%' }} />
      </div>}
      <div className="ifs-popover__content ifs-scroll">{children}</div>
    </div>
  );
  if (inline) return card;
  return (
    <span ref={anchor} className="ifs-popover-anchor">
      {trigger && React.cloneElement(trigger, {
        id: triggerId, 'aria-haspopup': 'dialog', 'aria-expanded': isOpen, 'aria-controls': isOpen ? id : undefined,
        onClick: e => { trigger.props.onClick && trigger.props.onClick(e); setOpen(!isOpen); },
      })}
      {card}
    </span>
  );
}

// One tab stop across a toolbar's buttons (SF-2): the same keys as ToolGroup (canvas.jsx), for a toolbar whose buttons come from a node
// (actions), so it works on the DOM: the last focused button (else the first) keeps tabIndex 0, the rest -1; ← / → (RTL mirrored), Home / End.
// orientation "vertical" (AC-13, MapToolbar): ↑ / ↓ instead. Shared as IFS.useToolbarKeys (MapToolbar, NodeHoverActions).
const TOOLBAR_ITEMS = 'button:not([disabled]),a[href],input:not([disabled]),[role=button]:not([aria-disabled=true])';
function useToolbarKeys(ref, active, { orientation = 'horizontal' } = {}) {
  const last = React.useRef(null);
  const items = () => (ref.current ? [...ref.current.querySelectorAll(TOOLBAR_ITEMS)] : []);
  React.useLayoutEffect(() => {
    if (!active) return;
    const list = items(); if (!list.length) return;
    const stop = list.includes(last.current) ? last.current : list[0];
    list.forEach(b => { b.tabIndex = b === stop ? 0 : -1; });
  });
  const onKeyDown = e => {
    const list = items(); const at = list.indexOf(document.activeElement); if (at < 0) return;
    const rtl = e.currentTarget.matches(':dir(rtl)');
    const step = (orientation === 'vertical' ? { ArrowDown: 1, ArrowUp: -1 } : { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 })[e.key];
    const next = step ? list[(at + step + list.length) % list.length] : e.key === 'Home' ? list[0] : e.key === 'End' ? list[list.length - 1] : null;
    if (!next) return;
    e.preventDefault();
    list.forEach(b => { b.tabIndex = b === next ? 0 : -1; });
    last.current = next; next.focus();
  };
  const onFocus = e => { const list = items(); if (list.includes(e.target)) { last.current = e.target; list.forEach(b => { b.tabIndex = b === e.target ? 0 : -1; }); } };
  return { onKeyDown, onFocus };
}

// Figma: floating-bar-organism (7405:22521)
// Props: category (type label, e.g. "Folder"), categoryIcon (default "chat-folder"), item (name or "3 items selected"),
// badge (node next to the item, e.g. an indicator), secondaryAction / primaryAction = { label, onClick }
// (Secondary M + Primary M, SF-U3) or actions (node), onClose (✕ and Escape — clears the selection),
// open (default true), inline (in place instead of fixed top-centre — gallery).
// Keyboard (SF-2, the ARIA toolbar pattern, as ToolGroup): one tab stop; ← / → (mirrored in RTL) and Home / End move across its buttons and ✕.
// Announced (SF-1, rule 9.19): when the bar appears, or its item text changes while it is open, the item text is said once, politely
// (IFS.announce); other re-renders say nothing. An inline bar (gallery) is not announced.
function FloatingBar({ category, categoryIcon = 'chat-folder', item, badge, secondaryAction, primaryAction, actions, onClose, open = true, inline, className, style }) {
  const barRef = React.useRef(null);
  const keys = useToolbarKeys(barRef, open);
  const said = textOf(item);
  React.useEffect(() => { if (!inline && open && said && IFS.announce) IFS.announce(said); }, [open, said, inline]);
  React.useEffect(() => {
    if (inline || !open || !onClose) return;
    const onKey = e => { if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault() /* handled: the toast Esc steps aside (A11Y M1, Dec 1) */; onClose(e); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, inline, onClose]);
  if (!open) return null;
  return (
    <div ref={barRef} role="toolbar" aria-label={said || 'Selection'} onKeyDown={keys.onKeyDown} onFocus={keys.onFocus} className={IFS.cx('ifs-floating-bar', !inline && 'ifs-floating-bar--floating', className)} style={style}>
      <div className="ifs-floating-bar__context">
        {category != null && <div className="ifs-floating-bar__category">{categoryIcon && <IFS.Icon name={categoryIcon} size={12} />}{category}</div>}
        <div className="ifs-floating-bar__item">{item}{badge}</div>
      </div>
      <span className="ifs-floating-bar__divider" aria-hidden="true" />
      <div className="ifs-floating-bar__buttons">
        {actions || <>
          {secondaryAction && <IFS.Button type="secondary" size="m" onClick={secondaryAction.onClick} /* SF-U3 (owner Dec 9): the alternative is Secondary, rule 14.2 */>{secondaryAction.label}</IFS.Button>}
          {primaryAction && <IFS.Button type="primary" size="m" onClick={primaryAction.onClick}>{primaryAction.label}</IFS.Button>}
        </>}
      </div>
      {onClose && <div className="ifs-floating-bar__close">
        <span className="ifs-floating-bar__divider" aria-hidden="true" />
        <IFS.IconButton icon="system-close" label="Clear selection" type="ghost" size="s" onClick={onClose} />
      </div>}
    </div>
  );
}

Object.assign(IFS, { useToolbarKeys, Tooltip, isTruncated, InlineNotification, Alert, ToastNotification, Snackbar, toast: surfToast, useToast, useToastTiming, useSnackbar, useSnackbarTiming, Overlay, Modal, Drawer, Panel, Popover, FloatingBar });
export { Tooltip, InlineNotification, Alert, ToastNotification, Snackbar, surfToast as toast, useToast, useToastTiming, useSnackbar, useSnackbarTiming, Overlay, Modal, Drawer, Panel, Popover, FloatingBar };
