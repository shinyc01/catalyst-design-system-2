import React from 'react';
import { IFS } from './registry.js';
// Data Display family — Figma page Data Display (3501:10172) + progress-bar-molecule (1674:1902).

const dataKey = v => String(v).toLowerCase().replace(/\s*\(.*\)$/, '').replace(/\s+/g, '-');

// Enter / Space activate a div[role=button] (cards contain buttons, so they cannot be <button>).
const dataClickable = (onClick, extra = {}) => onClick ? {
  role: 'button', tabIndex: 0, onClick,
  onKeyDown: e => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onClick(e); } },
  ...extra,
} : extra;

// Counter maximum (owner Dec 10, 6-F; not "99+", 99 is too low): a number stays exact up to 999; from 1,000 it is compact in the
// document's language (1.2K, 12K, 120K, 1.2M: Intl compact notation, its default rounding, which gives those shapes). The exact grouped
// number ("1,548") goes in the accessible name and a title tooltip. Only for a number or a numeric string; other children render as given.
// exact = true shows the full number (places that must). Shared by Counter (extras.jsx) and DataCounter.
const counterLocale = () => (typeof document !== 'undefined' && document.documentElement.lang) || undefined;
function counterParts(children, exact) {
  const n = typeof children === 'number' ? children : typeof children === 'string' && /^\s*-?\d+(\.\d+)?\s*$/.test(children) ? Number(children) : NaN;
  if (!Number.isFinite(n) || exact || Math.abs(n) < 1000) return { text: children };
  let full, short;
  try { full = new Intl.NumberFormat(counterLocale()).format(n); short = new Intl.NumberFormat(counterLocale(), { notation: 'compact' }).format(n); }
  catch (e) { full = new Intl.NumberFormat().format(n); short = new Intl.NumberFormat(undefined, { notation: 'compact' }).format(n); } // an unknown lang tag
  return { text: <><span aria-hidden="true">{short}</span><span className="ifs-sr-only">{full}</span></>, title: full };
}

// counter-atom (88:24147) — internal piece of group rows and grouped notifications. Compact from 1,000 (6-F, see counterParts); exact opts out.
const DataCounter = ({ children, exact, className }) => {
  const c = counterParts(children, exact);
  return <span className={IFS.cx('ifs-data-counter', className)} title={c.title}>{c.text}</span>;
};

// The status dot (status-indicator-atom 789:39211): the dot alone, drawn by Indicator with no text and by Counter / the FAB (and the deprecated Badge indicator, 6-H).
// Dot colour words: the old StatusIndicator classes for the five status words and cooper; Indicator's own for the rest (accent, disabled, archive, loading).
const DOT_CLASS = { neutral: 'default', default: 'default', gray: 'default', danger: 'error', error: 'error', red: 'error', info: 'blue', blue: 'blue',
  success: 'success', green: 'success', warning: 'warning', orange: 'warning', cooper: 'cooper' };
function StatusDot({ type = 'neutral', stroke, label, className, ...rest }) {
  const k = DOT_CLASS[type];
  return <span role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}
    className={IFS.cx('ifs-status-indicator', k ? `ifs-status-indicator--${k}` : `ifs-indicator--${type}`, stroke && 'ifs-status-indicator--stroke', className)} {...rest} />;
}

// Figma: badge-atom (83:52162)
// DD-1 (Figma refresh Dec 9): color="ghost" is the name of the no-fill badge (Figma Color=Ghost); "false" / false stay as aliases until 3.0.
// Badge = category (owner Dec 10, Badge-1): for status use Indicator (or Status for risk, readiness, approval). Its colours are category colours;
// the status-word colour props still work (danger|success|warning|neutral = red, green, orange, white, C1).
// Props: color white|red|green|orange|info|ghost|loading, or the status words above (ghost, was false: no fill, sentence-case Label/M/medium caption; info = black fill
// with --color-text-info + --color-icon-info, as the Patterns source-card draws it), black = deprecated alias of white until 3.0 (owner Dec 10, Badge-2; warns once),
// borderless (kept for old calls; since Badge-2 no badge has an edge to drop), size l|m|s (default s since 2.0.7, rule 14.15; was m), iconLeft / iconRight (icon names; Figma default shows system-star-favourite on the left),
// One neutral badge (owner Dec 10, Badge-2, supersedes 6-D): the white look, no edge; fill --color-background-badge-neutral.
// indicator (show-indicator) is deprecated until 3.0 (owner Dec 10, 6-H; still drawn, warns once): Badge = category, Indicator = status, so put an
// Indicator next to the badge instead. avatar = Avatar props (show-avatar; XS (20) in L, XXS (16) in M/S), flag = node (show-flag), children = label.
// Width (owner Dec 10, 6-C): at most 12.5rem; a longer label ends in an ellipsis (CSS, so the DOM text, and what a screen reader says, stays whole)
// and the full text shows as the native title tooltip while it is cut (a badge is not focusable, so the kit Tooltip cannot be used; string labels only).
let badgeIndicatorWarned = false;
let badgeBlackWarned = false;
function Badge({ color = 'white', size = 's', borderless, iconLeft, iconRight, indicator, avatar, flag, children, className, ...rest }) {
  color = color === false || color === 'ghost' ? 'false' : { danger: 'red', success: 'green', warning: 'orange', neutral: 'white' }[color] || color; // C1 status words (hue words stay as aliases); ghost → the .ifs-badge--false class
  if (color === 'black') { // owner Dec 10 (Badge-2): one neutral badge; black is an alias of white until 3.0
    if (!badgeBlackWarned && typeof console !== 'undefined') { badgeBlackWarned = true; console.warn('[IFS] Badge color="black" is deprecated (2.0.13, until 3.0): it draws the white badge. Use color="white".'); }
    color = 'white';
  }
  const sz = color === 'false' ? 's' : size;
  const iconSize = sz === 's' ? 12 : 16;
  const labelRef = React.useRef(null);
  const [cut, setCut] = React.useState(false);
  const text = typeof children === 'string' || typeof children === 'number' ? String(children) : null;
  React.useLayoutEffect(() => {
    const el = labelRef.current; if (!el || text == null) return undefined;
    const check = () => setCut(el.scrollWidth > el.clientWidth + 1);
    check();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(check); ro.observe(el); return () => ro.disconnect();
  }, [text]);
  if (indicator && !badgeIndicatorWarned && typeof console !== 'undefined') { badgeIndicatorWarned = true; console.warn('[IFS] Badge indicator is deprecated (2.0.13, until 3.0): Badge = category, Indicator = status; put an IFS.Indicator next to the badge.'); }
  if (color === 'loading') return <span aria-hidden="true" className={IFS.cx('ifs-badge', 'ifs-badge--loading', `ifs-badge--${size}`, 'ifs-sk', className)} {...rest} />;
  return (
    <span className={IFS.cx('ifs-badge', `ifs-badge--${color}`, `ifs-badge--${sz}`, borderless && 'ifs-badge--borderless', className)} title={cut && text != null ? text : undefined} {...rest}>
      {indicator && <StatusDot type={indicator} /> /* deprecated (6-H) */}
      {avatar && <Avatar size={sz === 'l' ? 'xs' : 'xxs'} {...avatar} />}
      {flag}
      {iconLeft && <IFS.Icon name={iconLeft} size={iconSize} />}
      {children != null && <span ref={labelRef} className="ifs-badge__label">{children}</span>}
      {iconRight && <IFS.Icon name={iconRight} size={iconSize} />}
    </span>
  );
}

// Figma: status-risk-atom (260:18430) — internal; used as the avatar status.
const RISK_ATOM_ICON = { check: 'status-success-filled', warning: 'status-warning-triangle-filled', error: 'status-error-filled' };
function RiskAtom({ type = 'check', className }) {
  return (
    <span className={IFS.cx('ifs-risk-atom', `ifs-risk-atom--${type}`, className)} aria-hidden="true">
      {RISK_ATOM_ICON[type] && <IFS.Icon name={RISK_ATOM_ICON[type]} size={16} />}
      {type === 'reload' && <IFS.Icon name="arrow-refresh" size={16} />}
    </span>
  );
}

// Figma: avatar-atom (260:17144) + avatar-organism (260:19923)
// Props: initials (Figma Label, e.g. "UN") or name (initials derived), size xxs (16)|xs (20)|s (24)|m (32)|l (40)|xl (56),
// type black|red|dark-orange|orange|yellow|brown|dark-blue|blue|light-blue|green|lime|dark-purple|purple|light-purple|dark-pink|light-pink|image|awaiting|cooper|inactive|loading
//   or "auto" (picks a collaboration colour from the name), src (Type=Image), status = risk-atom type check|online|offline|warning|error (Figma show-status; absent = hidden),
// onClick makes it a button with Figma Hover/Pressed/Focus states. Several people in a row: IFS.AvatarGroup (below; owner Dec 10, DD-U1 + DD-A2).
const AVATAR_COLOURS = ['black', 'red', 'dark-orange', 'orange', 'yellow', 'brown', 'dark-blue', 'blue', 'light-blue', 'green', 'lime', 'dark-purple', 'purple', 'light-purple', 'dark-pink', 'light-pink'];
const initialsOf = name => String(name || '').trim().split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();
function Avatar({ initials, name, type = 'black', src, size = 'm', status, state, onClick, label, className, ...rest }) {
  let t = src && type === 'black' ? 'image' : type;
  if (t === 'auto') { let h = 0; for (const ch of String(name || initials || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0; t = AVATAR_COLOURS[1 + (h % 15)]; }
  const full = initials || initialsOf(name);
  const text = size === 'xxs' || size === 'xs' ? String(full).slice(0, 1) : full; // 16/20 px avatars show one initial (Body/S fits one letter)
  const Base = onClick ? 'button' : 'span';
  const showText = !['image', 'cooper', 'loading'].includes(t);
  return (
    <span className={IFS.cx('ifs-avatar', `ifs-avatar--${size}`, `ifs-avatar--${t}`, className)} {...rest}>
      <Base className={IFS.cx('ifs-avatar__base', t === 'loading' && 'ifs-sk')} data-state={state} onClick={onClick} type={onClick ? 'button' : undefined}
        role={onClick || t === 'loading' || !(label || name || full) ? undefined : 'img'} aria-hidden={!onClick && (t === 'loading' || !(label || name || full)) ? true : undefined} /* A11Y L10: the skeleton is hidden, Skeleton loading announces; an avatar with no name at all is decoration */
        aria-label={t === 'loading' && !onClick ? undefined : label || name || full || undefined} title={onClick ? (label || name) : undefined}>
        {t === 'image' && src && <img className="ifs-avatar__img" src={src} alt="" />}
        <span className="ifs-avatar__overlay" />
        {showText && <span className="ifs-avatar__name" aria-hidden="true">{text}</span>}
      </Base>
      {status && <span className="ifs-avatar__status"><RiskAtom type={status} /></span>}
    </span>
  );
}

// AvatarGroup (owner Dec 10, DD-U1 + DD-A2; Figma avatar-organism Usage text): part of the Avatar component. A row of people that keeps
// a fixed width: at most `max` avatars (default 4), overlapping slightly, each with a ring of the surface colour so the overlaps read,
// then a "+N" chip the size of the avatars (Label medium, neutral fill) whose accessible name is "and N more". "+N" is a button: it opens
// the compact Popover (size s, as ChipRow's "+N") listing the hidden people (avatar + name).
// Props: people = array of Avatar props (name / initials / type / src), size (as Avatar: xxs|xs|s|m|l|xl, default m), max (default 4),
// onPersonClick(person, index) optional (each avatar and each listed person becomes a button), label (the group's name, default "People";
// also the popover title). The group is role="group"; each visible avatar keeps its own name for screen readers.
function AvatarGroup({ people = [], size = 'm', max = 4, onPersonClick, label = 'People', className, ...rest }) {
  const cap = Math.max(1, max);
  const shown = people.length > cap ? people.slice(0, cap) : people;
  const hidden = people.slice(shown.length);
  const nameOf = p => p.label || p.name || p.initials || '';
  const click = (p, i) => (onPersonClick ? () => onPersonClick(p, i) : undefined);
  return (
    <div role="group" aria-label={label} className={IFS.cx('ifs-avatar-group', `ifs-avatar-group--${size}`, className)} {...rest}>
      {shown.map((p, i) => <Avatar key={p.id || nameOf(p) || i} size={size} {...p} onClick={click(p, i)} />)}
      {hidden.length > 0 && IFS.Popover && (
        <IFS.Popover size="s" title={label} count={hidden.length}
          trigger={<button type="button" className={IFS.cx('ifs-avatar-group__more', `ifs-avatar--${size}`)} aria-label={`and ${hidden.length} more`}>+{hidden.length}</button>}>
          <ul className="ifs-avatar-group__list">
            {hidden.map((p, k) => {
              const i = shown.length + k, row = <><Avatar size="s" {...p} onClick={undefined} aria-hidden="true" /><span className="ifs-avatar-group__name">{nameOf(p)}</span></>;
              return <li key={p.id || nameOf(p) || i}>{onPersonClick
                ? <button type="button" className="ifs-avatar-group__person ifs-avatar-group__person--button" onClick={click(p, i)}>{row}</button>
                : <span className="ifs-avatar-group__person">{row}</span>}</li>;
            })}
          </ul>
        </IFS.Popover>
      )}
    </div>
  );
}

// DD-4 (Figma refresh Dec 9; WCAG 4.1.3): announce (opt-in) says the new label once, politely, when the status changes or leaves loading
// after the first render (the same prop on Status and Indicator). Use it where the change matters while the user is on the page.
function useStatusAnnounce(on, key, text) {
  const last = React.useRef(key);
  React.useEffect(() => {
    if (last.current === key) return;
    last.current = key;
    if (on && text && IFS.announce) IFS.announce(text);
  }, [key]);
}
function statusText(n) { return typeof n === 'string' || typeof n === 'number' ? String(n) : ''; }

// Figma: indicator-molecule (1074:180251) + status-indicator-atom (789:39211); one Indicator (G6-6 B, owner Dec 10): the dot alone, or
// the dot plus a label (children). IFS.StatusIndicator is a deprecated alias until 3.0.
// Props: type info|success|warning|danger|neutral (the status words, rule 1.1) or accent|disabled|cooper|archive|loading; the colour words
// orange|green|red|blue|purple|gray and error still work as aliases (same colours: 2.0.3; the default is orange = warning), size s|xs, children = text,
// buttonRight = icon name (Figma "button right": tertiary S icon-button), onButtonClick, buttonLabel.
// With no children (and not loading) it is the dot alone (8, the old StatusIndicator): give it `label` (read by screen readers, role img) unless a word next
// to it carries the meaning, then pass aria-hidden (rule 9.3: colour alone never carries meaning). stroke (Figma Stroke=True: a 1px
// --color-surface-primary ring, for a dot on top of something; B1: Figma 1.5 snaps to 1).
let indicatorLabelWarned = false;
function Indicator({ type = 'orange', size = 's', children, label, stroke, buttonRight, onButtonClick, buttonLabel, announce, className, ...rest }) {
  type = { danger: 'error' }[type] || type; // C1 status words (info, success, warning, neutral have their own classes)
  useStatusAnnounce(announce, `${type}|${statusText(children)}`, type === 'loading' ? '' : statusText(children)); // DD-4
  if (children == null && type !== 'loading') { // loading keeps the dot + skeleton bar
    if (!label && rest['aria-hidden'] == null && !indicatorLabelWarned && typeof console !== 'undefined') { indicatorLabelWarned = true; console.warn('[IFS] Indicator with no text needs a label for screen readers (label="…"), or aria-hidden when a word next to it carries the meaning (rule 9.3).'); }
    const { 'aria-hidden': _h, ...dotRest } = rest;
    return <StatusDot type={type} stroke={stroke} label={label} className={className} {...dotRest} />;
  }
  return (
    <span className={IFS.cx('ifs-indicator', `ifs-indicator--${type}`, `ifs-indicator--${size}`, className)} {...rest}>
      <span className="ifs-status-indicator" />
      {type === 'loading' ? <span className="ifs-skeleton-bar ifs-sk" /> : <span>{children}</span>}
      {buttonRight && IFS.IconButton && <IFS.IconButton icon={buttonRight} label={buttonLabel || 'Action'} type="tertiary" size="s" onClick={onButtonClick} />}
    </span>
  );
}

// One Status (G6-7 B, owner Dec 10): status-risk-molecule (69:1729), status-readiness-molecule (1440:5273) and the approval chain's
// status (Patterns 12:210060) are one component: `kind` sets the words, `layout` where it sits. IFS.RiskStatus, IFS.ReadinessStatus and
// IFS.ApprovalStatus are deprecated aliases until 3.0.
// One icon table: each mark means one thing in every kind (G6-7; before, the dashed ring meant "in progress" in readiness and "not acted
// yet" in approval). Marks are the existing icons and the two drawn rings:
//   success       status-success-filled            done, passed, approved, auto-resolved
//   warning       status-warning-triangle-filled   at risk, needs attention (rule 1.1)
//   danger        status-error-filled              failed, blocked, rejected, critical (rule 1.1)
//   awaiting      clock-filled (warning colour)     waiting on a person, time to notify
//   in-progress   dashed ring (--color-icon-softer) under way, not passed yet
//   active        dotted ring + dot                 the current step
//   not-started   status-neutral-filled            no state yet: not acted, not begun (rule 1.1 neutral)
//   loading       a skeleton circle                 the status is loading (with a skeleton label)
const STATUS_MARKS = {
  success: 'status-success-filled', warning: 'status-warning-triangle-filled', danger: 'status-error-filled', awaiting: 'clock-filled',
  'not-started': 'status-neutral-filled', 'in-progress': null, active: null, loading: null,
};
// Each kind: its types → [mark, default label, row class]. Aliases are the old words of each kind (and the status words).
const STATUS_KINDS = {
  risk: { layout: 'chip', def: 'success', alias: { error: 'danger' }, types: {
    success: ['success', 'Auto-resolved'], warning: ['warning', 'Moderate risk'], danger: ['danger', 'Critical risk'] } },
  readiness: { layout: 'row', def: 'success', alias: { done: 'success', error: 'danger' }, types: {
    success: ['success', 'Done'], warning: ['warning', 'At risk'], danger: ['danger', 'Blocked'], 'in-progress': ['in-progress', 'In progress'],
    active: ['active', 'Active'], loading: ['loading', ''] } },
  approval: { layout: 'mark', def: 'empty', alias: { approved: 'success', danger: 'rejected', 'not-started': 'empty' }, types: {
    success: ['success', 'Approved'], rejected: ['danger', 'Needs revision'], awaiting: ['awaiting', 'Awaiting, time to notify'], empty: ['not-started', 'Not acted yet'] } },
};
// The mark of one kind + type: { type, mark, label, icon }. Also used by the approval timeline marker (ApprovalChain), so it reads the same table.
function statusMark(kind, type) {
  const k = STATUS_KINDS[kind] || STATUS_KINDS.risk;
  const t = k.types[type] ? type : k.types[k.alias[type]] ? k.alias[type] : null;
  const [mark, label] = k.types[t || k.def];
  return { type: t || k.def, known: !!t, mark, label, icon: STATUS_MARKS[mark] };
}
// One mark from the table, at a size (16 in a chip or row, 20 in the approval mark).
function StatusMark({ mark, size = 16, title }) {
  const icon = STATUS_MARKS[mark];
  if (icon) return <IFS.Icon name={icon} size={size} title={title} className={IFS.cx('ifs-status-mark', `ifs-status-mark--${mark}`)} />;
  return <span aria-hidden="true" className={IFS.cx('ifs-status-mark', `ifs-status-mark--${mark}`, mark === 'loading' && 'ifs-sk')} />;
}
// Props: kind risk|readiness|approval, type (risk: success|warning|danger; readiness: success|warning|danger|in-progress|active|loading,
// done = success; approval: success|rejected|awaiting|empty), layout chip|row|mark (default: risk chip, readiness row, approval mark),
// children = label (defaults per kind and type: risk "Auto-resolved" / "Moderate risk" / "Critical risk"; approval "Approved" /
// "Needs revision" / "Awaiting, time to notify" / "Not acted yet"), announce (DD-4).
// chip (the risk look: a pill you can click): state hover|focus (forced, gallery), disabled, loading, onClick → button.
// row (the readiness look: label, text at the end): end = text at the end of the row (`right` still works, deprecated until 3.0, rule 11.4)
// OR indicators = [{ type, label }] (XS Indicators).
// mark (the approval chain's 32 mark, no text): label = the accessible name (defaults to the type's label).
function Status({ kind = 'risk', type, layout, children, label, end: endIn, right, indicators, state, disabled, loading, onClick, announce, className, ...rest }) {
  const K = STATUS_KINDS[kind] || STATUS_KINDS.risk;
  const lay = layout || K.layout;
  const m = statusMark(kind, type == null ? K.def : type);
  if (type != null && !m.known) console.warn(`[IFS] Status kind="${kind}" has no type "${type}" (${Object.keys(K.types).join(', ')})`);
  const isLoading = loading || m.type === 'loading';
  const text = children != null ? children : m.label;
  useStatusAnnounce(announce, `${m.type}|${isLoading ? 1 : 0}|${statusText(text)}`, isLoading ? '' : statusText(text)); // DD-4
  if (lay === 'mark') return (
    <span role="img" aria-label={label || statusText(text) || m.label} className={IFS.cx('ifs-ap-status', `ifs-ap-status--${m.type}`, className)} {...rest}>
      <span className="ifs-ap-status__icon"><StatusMark mark={isLoading ? 'loading' : m.mark} size={20} /></span>
    </span>
  );
  if (lay === 'row') {
    const end = endIn !== undefined ? endIn : right; // deprecated alias (2.0.7 → 3.0)
    const t = { success: 'done', danger: 'error' }[m.mark] || m.mark; // the row's state classes (ifs-readiness--done … --loading)
    return (
      <div className={IFS.cx('ifs-readiness', `ifs-readiness--${isLoading ? 'loading' : t}`, className)} {...rest}>
        <div className="ifs-readiness__left">
          <span className="ifs-readiness__icon"><StatusMark mark={isLoading ? 'loading' : m.mark} /></span>
          {isLoading ? <span className="ifs-readiness__label ifs-skeleton-bar ifs-sk" /> : <span className="ifs-readiness__label">{text}</span>}
        </div>
        {indicators ? (
          <div className="ifs-readiness__right">
            {indicators.map((d, i) => <Indicator key={i} size="xs" type={isLoading ? 'loading' : (d.type || 'gray')}>{d.label}</Indicator>)}
          </div>
        ) : end != null && (
          <div className="ifs-readiness__right ifs-readiness__right--text">
            {isLoading ? <span className="ifs-skeleton-bar ifs-sk" style={{ width: 'var(--size-24)', height: 'var(--size-16)' }} /> : <span className="ifs-readiness__text">{end}</span>}
          </div>
        )}
      </div>
    );
  }
  // chip
  if (isLoading) return <span aria-hidden="true" className={IFS.cx('ifs-risk', 'ifs-risk--loading', 'ifs-sk', className)} {...rest} />;
  const Tag = onClick ? 'button' : 'span';
  return (
    <Tag type={onClick ? 'button' : undefined} onClick={onClick} disabled={onClick ? disabled : undefined} aria-disabled={!onClick && disabled ? true : undefined}
      data-state={state} className={IFS.cx('ifs-risk', `ifs-risk--${{ danger: 'error' }[m.type] || m.type}`, className)} {...rest}>
      <StatusMark mark={m.mark} />
      <span>{text}</span>
    </Tag>
  );
}

let statusIndicatorWarned = false, riskStatusWarned = false, readinessStatusWarned = false, approvalStatusWarned = false;
// StatusIndicator: the old name of Indicator with no text (owner Dec 10, G6-6), deprecated until 3.0 (warns once). Its props map:
// state → type (default → neutral, the old words error / blue still work), stroke, label (no label = decorative, aria-hidden, as before).
function StatusIndicator({ state = 'default', label, ...props }) {
  if (!statusIndicatorWarned && typeof console !== 'undefined') { statusIndicatorWarned = true; console.warn('[IFS] StatusIndicator is deprecated (2.0.12, until 3.0): it is Indicator with no text; use <IFS.Indicator type="…" label="…" />.'); }
  return <StatusDot type={state} label={label} {...props} />;
}
// RiskStatus: the old name of Status kind="risk" (chip) (owner Dec 10, G6-7), deprecated until 3.0 (warns once).
function RiskStatus(props) {
  if (!riskStatusWarned && typeof console !== 'undefined') { riskStatusWarned = true; console.warn('[IFS] RiskStatus is deprecated (2.0.12, until 3.0): use <IFS.Status kind="risk" type="…" />.'); }
  return <Status kind="risk" layout="chip" {...props} />;
}
// ReadinessStatus: the old name of Status kind="readiness" (row) (owner Dec 10, G6-7), deprecated until 3.0 (warns once). type done = success.
function ReadinessStatus({ type = 'done', ...props }) {
  if (!readinessStatusWarned && typeof console !== 'undefined') { readinessStatusWarned = true; console.warn('[IFS] ReadinessStatus is deprecated (2.0.12, until 3.0): use <IFS.Status kind="readiness" type="…">label</IFS.Status>.'); }
  return <Status kind="readiness" layout="row" type={type} {...props} />;
}
// ApprovalStatus: the old name of Status kind="approval" (mark) (owner Dec 10, G6-7), deprecated until 3.0 (warns once). Was in the
// approval chain pattern (Patterns "status" 12:210060). Note: type="empty" now draws status-neutral-filled (was the dashed ring, which
// means "in progress" in the one icon table).
function ApprovalStatus({ type = 'empty', ...props }) {
  if (!approvalStatusWarned && typeof console !== 'undefined') { approvalStatusWarned = true; console.warn('[IFS] ApprovalStatus is deprecated (2.0.12, until 3.0): use <IFS.Status kind="approval" type="…" />.'); }
  return <Status kind="approval" layout="mark" type={type} {...props} />;
}

// Figma: stat-card-organism (3643:35055)
// Props: size m|s (default m, rule 2.6, Nov 25: M everywhere and the only size on dashboards and in the widget builder, there with the description inline; s = an option for dense page layouts), title (show-title), value, description, descriptionPosition below|inline (below = value over a sentence-case
// Label/M/medium caption, as the Patterns file draws it; inline = the library's default slot: description beside the value), trend (e.g. "3 %"; show-trend), trendDirection up|down,
// badge = Badge props (show-badge; Figma default Color=Red S), children = additional content slot, loading,
// compare = { from, to, fromLabel, toLabel } (replaces value: two caption-over-value columns joined by an arrow, from in --color-text-softer;
// without `from` only the `to` column shows). Screen readers (CD-5, WCAG 1.4.1): the trend is read "Up 3 %" / "Down 3 %" and the compare
// arrow as "to". The one stat card: it replaces QuickStatCard and CompareStatValue (2.0.3).
// Dashboards (Nov 25): one variant, size="m" descriptionPosition="inline" — its height comes from its content (--space-inset all round,
// title → value --space-inset) and is the dashboard row unit --size-data-viz-row (116 / 100 / 84); never mixed with below-description cards.
// Row of stat cards (B7, owner Dec 9; Figma stat-cards-row 12:104002, was StatCardsRow): StatCard with `cards` = [StatCard props] draws the row:
// rows 1 (every card on one line, equal width) | 2 (two per line), on the grid; children = extra cards/nodes. StatCardsRow stays a deprecated alias.
function StatCard({ cards, rows, ...props }) {
  return cards ? <StatCardRow cards={cards} rows={rows} {...props} /> : <StatCardOne {...props} />;
}
function StatCardRow({ rows = 1, cards = [], children, className, ...rest }) {
  return (
    <div className={IFS.cx('ifs-stat-cards-row', `ifs-stat-cards-row--${rows === 2 ? 2 : 1}`, className)} {...rest}>
      {cards.map((c, i) => <StatCardOne key={c.key ?? i} {...c} />)}
      {children}
    </div>
  );
}
function StatCardOne({ size = 'm', title, value, description, descriptionPosition = 'below', trend, trendDirection = 'up', badge, compare, loading, children, className, ...rest }) {
  const m = size === 'm';
  return (
    <div className={IFS.cx('ifs-stat-card', `ifs-stat-card--${size}`, !compare && descriptionPosition === 'inline' && 'ifs-stat-card--inline', compare && 'ifs-stat-card--compare', loading && 'ifs-stat-card--loading', className)} aria-busy={loading || undefined} {...rest}>
      {(title != null || trend != null || badge || loading) && (
        <div className="ifs-stat-card__top">
          {loading ? <span className="ifs-skeleton-bar ifs-sk" style={{ flex: 1, height: 'var(--size-14)' }} /> : <span className="ifs-stat-card__title">{title}</span>}
          {trend != null && (
            <span className={IFS.cx('ifs-stat-card__trend', trendDirection === 'down' && 'ifs-stat-card__trend--down')}>
              <IFS.Icon name="arrow-caret-up-filled" size={12} /><span className="ifs-sr-only">{trendDirection === 'down' ? 'Down ' : 'Up '}</span>{trend}
            </span>
          )}
          {badge && !loading && <Badge color="red" size="s" {...badge} />}
        </div>
      )}
      <div className="ifs-stat-card__value-row">
        {loading ? <>
          <span className="ifs-skeleton-bar ifs-sk" style={{ width: '3.1875rem', height: m ? 'var(--size-24)' : 'var(--size-20)' }} />
          <span className="ifs-skeleton-bar ifs-sk" style={{ flex: 1, height: 'var(--size-16)' }} />
        </> : compare ? <span className="ifs-stat-card__stack">
          <span className="ifs-stat-card__compare">
            {compare.from != null && <>
              <span className="ifs-stat-card__col ifs-stat-card__col--from">
                {compare.fromLabel && <span className="ifs-stat-card__cap">{compare.fromLabel}</span>}
                <span className="ifs-stat-card__value">{compare.from}</span>
              </span>
              <span className="ifs-stat-card__arrow"><IFS.Icon name="arrow-right" size={12} /><span className="ifs-sr-only"> to </span></span>
            </>}
            <span className="ifs-stat-card__col">
              {compare.toLabel && <span className="ifs-stat-card__cap">{compare.toLabel}</span>}
              <span className="ifs-stat-card__value">{compare.to}</span>
            </span>
          </span>
          {description != null && <span className="ifs-stat-card__desc ifs-stat-card__desc--below">{description}</span>}
        </span> : <>
          {description != null && descriptionPosition !== 'inline'
            ? <span className="ifs-stat-card__stack">
                <span className="ifs-stat-card__value">{value}</span>
                <span className="ifs-stat-card__desc ifs-stat-card__desc--below">{description}</span>
              </span>
            : <>
                <span className="ifs-stat-card__value">{value}</span>
                {description != null && <span className="ifs-stat-card__desc">{description}</span>}
              </>}
        </>}
      </div>
      {children != null && !loading && <div className="ifs-stat-card__extra">{children}</div>}
    </div>
  );
}

// Figma: content-card-organism (3643:32067)
// Props: size m|s, title, description (show-description), avatar = Avatar props (show-avatar, L 40),
// control = node (show-checkbox / show-radio-button / show-switch → pass IFS.Checkbox etc.), iconRight = icon name (Figma arrow-right),
// iconLeft = icon name before the title (show-icon-left; Figma default arrow-caret-right-filled),
// meta = short read-only info at the end of the title row (a count, a date, time left, a value; Body/M secondary, truncates first; rule 14.17),
// iconButton = { icon, label, onClick } (show-icon-button), top / bottom = slot nodes (with no title/description/avatar/control/icons
// the title block is skipped, so a slots-only card holds just its slots),
// tertiaryAction / primaryAction = Button props incl. children (show-buttons, show-tertiary-button, show-primary-button),
// selected, cooper (Figma State=Cooper), loading, state (forced: hover|pressed|focus|drag|selected|cooper), onClick → focusable role=button,
// href → the card opens that page. 5-C (owner Dec 9): with onClick / href and buttons, slots or a control (or any href), the card uses the
// stretched-target pattern (as NodeCard, FileCard, NotificationCard): one real button / link on the title stretched over the card, the other
// buttons beside it as their own tab stops; no button inside a button. No visual change.
// Title (CD-3, rule 2.12): a string title stays on one line with "…"; when it is cut, the kit Tooltip shows the full title on hover and on
// keyboard focus (the card's open button, the card, or the cut title itself, which then becomes focusable). A node title keeps its own layout.
// Control (CD-1): a checkbox, radio or switch passed as `control` with no label of its own is named by the card title (aria-labelledby).
// Move (CD-4): draggable makes the card a real drag source (HTML5 drag; onDragStart / onDragEnd), with the drag look while it is dragged, and
// a keyboard move: the card is a tab stop, Space picks it up, the arrow keys move it one grid step (onMove({ col, row })), Space drops it
// (onMoveEnd({ col, row })), Esc cancels (onMoveEnd({ ..., cancelled: true })); every step is announced (rule 9.19; the chart card's move,
// rule 10.2). Where a card lands is the screen's job. A draggable card with onClick always uses the stretched target.
let ccUid = 0;
function ContentCard({ size = 'm', title, description, meta, avatar, control, iconLeft, iconRight, iconButton, top, bottom, tertiaryAction, primaryAction,
  selected, cooper, loading, state, onClick, href, draggable, onDragStart, onDragEnd, onMove, onMoveEnd, onFocus, onBlur, style, className, ...rest }) {
  const ref = React.useRef(null);
  const textRef = React.useRef(null);
  const titleId = React.useMemo(() => `ifs-content-card-title-${++ccUid}`, []);
  const bsize = size === 's' ? 's' : 'm';
  const movable = !!draggable && !loading;
  const plain = typeof title === 'string' || typeof title === 'number' ? String(title) : null;
  const hasMain = loading || title != null || description != null || avatar || control || iconLeft || iconRight || iconButton;
  const stretch = !loading && title != null && (href || (onClick && (movable || tertiaryAction || primaryAction || iconButton || control || top || bottom)));
  const pressed = onClick && !href && selected != null ? !!selected : undefined;
  const mv = IFS.useCardMove(ref, { enabled: movable, title, onMove, onMoveEnd, fallback: 'Card', who: 'ContentCard' });
  const [dragging, setDragging] = React.useState(false);
  const [cut, setCut] = React.useState(false);
  const [tipOn, setTipOn] = React.useState(false);
  React.useLayoutEffect(() => {
    const el = textRef.current; if (!el) { setCut(false); return undefined; }
    const check = () => setCut(IFS.isTruncated(el));
    check();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(check) : null;
    ro && ro.observe(el);
    return () => ro && ro.disconnect();
  }, [plain]);
  const rootFocusable = movable || (!stretch && onClick);
  const text = plain != null && !loading
    ? <span ref={textRef} className="ifs-content-card__title-text t-truncate" tabIndex={cut && !stretch && !rootFocusable ? 0 : undefined}>{title}</span>
    : title;
  const titleNode = !stretch ? text : href
    ? <a className="ifs-content-card__open" href={href} onClick={onClick}>{text}</a>
    : <button type="button" className="ifs-content-card__open" aria-pressed={pressed} onClick={onClick}>{text}</button>;
  const titleSpan = <span id={titleId} className="ifs-content-card__title">{titleNode}</span>;
  const named = React.isValidElement(control) && title != null && control.props.children == null && !control.props['aria-label'] && !control.props['aria-labelledby'];
  const controlNode = named ? React.cloneElement(control, { 'aria-labelledby': titleId }) : control;
  const moveProps = movable ? {
    tabIndex: 0, role: 'group', 'aria-label': `${plain != null ? plain : 'Card'}, card. Space to move.`, onKeyDown: mv.onKeyDown,
    draggable: true,
    onDragStart: e => { setDragging(true); onDragStart && onDragStart(e); },
    onDragEnd: e => { setDragging(false); onDragEnd && onDragEnd(e); },
  } : { draggable, onDragStart, onDragEnd };
  const focusTip = e => { const t = e.target; setTipOn(t.matches(':focus-visible') && (t === ref.current || t === textRef.current || t.classList.contains('ifs-content-card__open'))); onFocus && onFocus(e); };
  const blurTip = e => { setTipOn(false); onBlur && onBlur(e); };
  return (
    <div ref={ref} {...(stretch ? {} : dataClickable(onClick, { 'aria-pressed': pressed }))} {...moveProps} data-state={state} aria-busy={loading || undefined}
      className={IFS.cx('ifs-content-card', `ifs-content-card--${size}`, stretch && 'ifs-content-card--stretched', selected && 'ifs-content-card--selected', cooper && 'ifs-content-card--cooper', loading && 'ifs-content-card--loading ifs-sk',
        movable && 'ifs-content-card--movable', (dragging || mv.picked) && 'is-dragging', className)}
      style={mv.style ? { ...style, ...mv.style } : style} onFocus={focusTip} onBlur={blurTip} {...rest}>
      {top && <div className="ifs-content-card__slot">{top}</div>}
      {hasMain && <div className="ifs-content-card__main">
        {avatar && !loading && <Avatar size="l" {...avatar} />}
        <div className="ifs-content-card__text">
          {loading ? <>
            <span className="ifs-skeleton-bar ifs-sk" style={{ height: 'var(--size-20)' }} />
            <span className="ifs-skeleton-bar ifs-sk" style={{ width: '41%', height: 'var(--size-16)' }} />
          </> : <>
            <div className="ifs-content-card__head">
              {iconLeft
                ? <span className="ifs-content-card__lead"><IFS.Icon name={iconLeft} size={16} />{titleSpan}</span>
                : titleSpan}
              {meta != null && <span className="ifs-content-card__meta">{meta}</span>}
              {controlNode}
              {iconRight && <IFS.Icon name={iconRight} size={16} />}
              {iconButton && IFS.IconButton && <IFS.IconButton type="ghost" size="s" {...iconButton} onClick={e => { e.stopPropagation(); iconButton.onClick && iconButton.onClick(e); }} />}
            </div>
            {description != null && <div className="ifs-content-card__desc">{description}</div>}
          </>}
        </div>
      </div>}
      {cut && plain != null && IFS.Tooltip && <IFS.Tooltip anchor={textRef} content={plain} active={tipOn} when={IFS.isTruncated} />}
      {bottom && <div className="ifs-content-card__slot">{bottom}</div>}
      {(tertiaryAction || primaryAction) && (
        <div className="ifs-content-card__buttons">
          {tertiaryAction && <IFS.Button type="tertiary" size={bsize} {...tertiaryAction} onClick={e => { e.stopPropagation(); tertiaryAction.onClick && tertiaryAction.onClick(e); }} />}
          {primaryAction && <IFS.Button type="primary" size={bsize} {...primaryAction} onClick={e => { e.stopPropagation(); primaryAction.onClick && primaryAction.onClick(e); }} />}
        </div>
      )}
    </div>
  );
}

function TableSort({ dir, state }) {
  return (
    <span className={IFS.cx('ifs-table-sort', dir && `ifs-table-sort--${dir}`)} data-state={state} aria-hidden="true">
      {!dir && <IFS.Icon name="arrow-selector" size={16} />}
    </span>
  );
}

// Number cells are end-aligned by default (table-cell-atom Type=Number exists only as Align=Right).
// align start|center|end (rule 11.4, logical; RULES L-20, Dec 1); left and right still work as aliases. The end class (--right) uses
// flex-end / text-align:end, so it follows the reading direction.
const ALIGN = { start: null, left: null, center: 'center', end: 'right', right: 'right' }; /* ltr: the old prop values left / right, read as aliases (not CSS) */
const alignOf = c => (c.align ? ALIGN[c.align] || null : c.type === 'number' ? 'right' : null);

// F1: a missing value is "—" (IFS.format), read as "No value"; zero is never a dash.
const NoValue = () => <><span aria-hidden="true">{IFS.format.empty()}</span><span className="ifs-sr-only">No value</span></>;
function renderCell(col, row) {
  if (col.render) return col.render(row);
  const v = row[col.key];
  if ((!col.type || col.type === 'text' || col.type === 'number') && (v == null || v === '' || (typeof v === 'number' && Number.isNaN(v)) || v === IFS.format.empty())) return <NoValue />;
  switch (col.type) {
    case 'description': return <div className="ifs-table__stack"><span>{v && v.text}</span><span className="ifs-table__desc">{v && v.description}</span></div>;
    case 'counter': return <><span>{v && v.text}</span>{v && v.value != null && <span className={IFS.cx('ifs-table__trend', v.direction === 'down' && 'ifs-table__trend--down')}><IFS.Icon name="arrow-caret-up-filled" size={12} />{v.value}</span>}</>;
    case 'badge': return v ? <Badge {...(typeof v === 'object' ? v : { children: v })} /> : null;
    case 'status': return v ? <><Indicator type={v.type}>{v.label}</Indicator>{v.description && <span className="ifs-table__status-desc">{v.description}</span>}</> : null;
    case 'check': return v ? <><IFS.Icon name="status-success-filled" size={16} /><span>{v}</span></> : null;
    case 'user': return v ? <><Avatar size="s" {...v} /><span className="ifs-table__ellipsis">{v.name}</span></> : null;
    case 'user-description': return v ? <><Avatar size="s" {...v} /><div className="ifs-table__stack ifs-table__stack--user"><span className="ifs-table__username">{v.name}</span><span className="ifs-table__desc">{v.description}</span></div></> : null;
    default: return v;
  }
}

// Figma: table-card-organism (4835:4031) with table-header-molecule (1440:5904), table-cell-atom (1440:5941),
// table-sort-atom (1440:5921), table-filter-atom (1440:5932), group-row-molecule (4833:19072), content-row-molecule (4835:3501).
// Figma rule: tables show every row (no pagination). Filter with the `tabs` slot: the Figma table card puts a
// SegmentedControl there (prop "show-segmanted-control"); the canvas notes call it "tabs with counts".
// Props:
//   columns = [{ key, title, width ('1fr' | 240 | 'auto'), align start|center|end (Figma Align=Left|Right; left|right still work as aliases; the header follows its column), sortable, sortValue(row), primary (medium-weight name column; default the first text column),
//               type text|number|description|counter|badge|status|check|user|user-description|custom, render(row), filter: { applied, onClick },
//               filterLabel (plain text for the filter button's name "Filter {filterLabel}" when title isn't a string; a console warning otherwise, audit round 4 H3) }]
//     cell values by type: text → row[key]; number → row[key] (Figma Type=Number, right-aligned unless align is set); description → { text, description }; counter → { text, value, direction };
//     badge → Badge props; status → { type, label, description }; check → label; user → { name, initials, type, description }.
//   rows = [{ id, ...data }], groupBy = key or fn(row) → group title (group-row-molecule, expand/collapse), defaultCollapsed = [titles],
//   groups (Nov 20): collapsed / onCollapsedChange(titles) to control which are folded; groupOrder = [titles] (fixed order, groups with no
//   rows still show); groupInfo(title, rows) → { locked, note, end }: locked = a lock instead of the caret, can't open, rows hidden;
//   note = short text after the title ("Opens when Executive is approved"); end = node at the row's end (default: the row count);
//   headerPerGroup = the column header sits under each open group instead of once at the top (sectioned table, e.g. approval stages),
//   sort / defaultSort = { key, dir: 'asc'|'desc' }, onSortChange, selectedId / onRowClick (row hover + selected),
//   title (show-table-name), tabs (show-segmanted-control), search (right side of the bar). Without title/tabs/search it renders the bare table.
//   rowHeight = content-row min height in px (default 60, Figma content-row-molecule),
//   rowProps(row) → { className, style, ...attributes } merged onto that content row (drag states, data-* hooks).
// Figma refresh Dec 9:
//   DD-10 a column with no `width` takes its width from its type (rule 3.22, the --layout-table-col-* tokens): number 96–160, user /
//     user-description 160–240, date (type or kind "date") 136, badge / status / check 120–200; the primary (name) column fills the rest,
//     at least 240; other text columns stay flexible.
//   DD-13 loading (+ loadingRows, default 5): skeleton cells shaped by the column type, aria-busy (DataTable passes its loading here).
//   DD-14 column `hint` (text): a 16 system-question-hint after the title, a button named "About {title}", the text in the kit Tooltip.
// The filter button's name (audit round 4 H3): plain text only, never "[object Object]" from an element title.
const filterName = c => {
  const t = c.filterLabel != null ? c.filterLabel : (typeof c.title === 'string' || typeof c.title === 'number') ? String(c.title) : '';
  if (!t && c.title != null && c.title !== '' && typeof console !== 'undefined')
    console.warn(`IFS.Table: column "${c.key}" has a filter and a non-text title; pass filterLabel so the button is named "Filter …" (WCAG 4.1.2)`);
  return t ? `Filter ${t}` : 'Filter';
};
function Table({ columns = [], rows = [], groupBy, defaultCollapsed = [], collapsed: collapsedProp, onCollapsedChange, groupOrder, groupInfo, headerPerGroup,
  sort, defaultSort = null, onSortChange,
  selectedId, onRowClick, rowKey = 'id', rowHeight, rowProps, title, tabs, search, loading, loadingRows = 5, className, ...rest }) {
  // M3 (Nov 23): when the rows change (a tab change, a filter), the new rows show at once and only the table height glides
  // (200, standard), so nothing below jumps. Reduced motion snaps.
  const glideRef = React.useRef(null), lastH = React.useRef(null);
  React.useLayoutEffect(() => {
    const el = glideRef.current; if (!el) return undefined;
    const to = el.offsetHeight, from = lastH.current; lastH.current = to;
    if (from == null || from === to || (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches)) return undefined;
    el.style.overflow = 'hidden'; el.style.height = `${from}px`; void el.offsetHeight;
    el.style.transition = 'height var(--motion-duration-200) var(--motion-ease-standard)'; el.style.height = `${to}px`;
    const t = setTimeout(() => { el.style.height = ''; el.style.transition = ''; el.style.overflow = ''; }, IFS.motionMs('--motion-duration-200', 200));
    return () => clearTimeout(t);
  }, [rows]);
  const [inner, setInner] = React.useState(defaultSort);
  const cur = sort !== undefined ? sort : inner;
  const [collapsedInner, setCollapsedInner] = React.useState(() => new Set(defaultCollapsed));
  const collapsed = collapsedProp !== undefined ? new Set(collapsedProp) : collapsedInner;
  const setCollapsed = f => { const n = f(collapsed); if (collapsedProp === undefined) setCollapsedInner(n); onCollapsedChange && onCollapsedChange([...n]); };
  const setSort = s => { if (sort === undefined) setInner(s); onSortChange && onSortChange(s); };
  const cycle = key => setSort(!cur || cur.key !== key ? { key, dir: 'asc' } : cur.dir === 'asc' ? { key, dir: 'desc' } : null);

  const sorted = React.useMemo(() => {
    if (!cur) return rows;
    const col = columns.find(c => c.key === cur.key) || {};
    const val = r => { const v = col.sortValue ? col.sortValue(r) : r[cur.key]; return v && typeof v === 'object' ? (v.text ?? v.name ?? v.label ?? v.children ?? '') : v; };
    const m = cur.dir === 'desc' ? -1 : 1;
    return [...rows].sort((a, b) => {
      const x = val(a), y = val(b);
      if (x == null) return 1; if (y == null) return -1;
      return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true })) * m;
    });
  }, [rows, columns, cur]);

  // Primary (name) column is medium, every other cell regular: the column with primary: true, else the first text/description/custom column.
  const primaryKey = (columns.find(c => c.primary) || columns.find(c => !c.type || ['text', 'description', 'custom'].includes(c.type)) || {}).key;
  // Columns keep a minimum width (Nov 19, reflow / 400% zoom): flexible columns never squash below --layout-table-col-short-min;
  // when the card is narrower than the columns need, the table scrolls sideways inside its card instead. Fixed widths are in rem.
  const flexCol = fr => `minmax(max(var(--layout-table-col-short-min), var(--layout-table-col-flex-min)), ${fr})`; // 120, or 160 when the user enlarges text
  const byType = c => { // DD-10
    const t = c.type === 'date' || c.kind === 'date' ? 'date' : c.type;
    if (c.key === primaryKey) return 'minmax(max(var(--layout-table-col-primary-min), var(--layout-table-col-flex-min)), 1fr)';
    if (t === 'number') return 'minmax(var(--layout-table-col-number-min), var(--layout-table-col-number-max))';
    if (t === 'user' || t === 'user-description') return 'minmax(var(--layout-table-col-user-min), var(--layout-table-col-user-max))';
    if (t === 'date') return 'var(--layout-table-col-date)';
    if (t === 'badge' || t === 'status' || t === 'check') return 'minmax(var(--layout-table-col-short-min), var(--layout-table-col-short-max))';
    return flexCol('1fr');
  };
  const cols = columns.map(c => c.width == null ? byType(c) : typeof c.width === 'number' ? `calc(${c.width / 16}rem * var(--layout-density-scale))`
    : /^\d*\.?\d+fr$/.test(String(c.width).trim()) ? flexCol(String(c.width).trim()) : c.width).join(' ');
  const groupOf = typeof groupBy === 'function' ? groupBy : groupBy ? r => r[groupBy] : null;
  const groups = [];
  if (groupOf) { const map = new Map(); (groupOrder || []).forEach(g => { map.set(g, []); groups.push([g, map.get(g)]); });
    sorted.forEach(r => { const g = groupOf(r); if (!map.has(g)) { map.set(g, []); groups.push([g, map.get(g)]); } map.get(g).push(r); }); }

  const skeletonCell = (c, i) => { // DD-13: the cell's shape while loading
    const t = c.type || 'text';
    if (t === 'user' || t === 'user-description') return <><IFS.Skeleton shape="circle" width="var(--size-24)" height="var(--size-24)" /><IFS.Skeleton width="60%" height="var(--size-12)" /></>;
    if (t === 'badge' || t === 'status') return <IFS.Skeleton shape="block" width="var(--size-64)" height="var(--size-20)" />;
    if (t === 'number') return <IFS.Skeleton width="var(--size-48)" height="var(--size-12)" />;
    return <IFS.Skeleton width={c.key === primaryKey ? '50%' : i % 2 ? '40%' : '60%'} height="var(--size-12)" />;
  };
  const skeletonRows = loading ? Array.from({ length: loadingRows }, (_, r) => (
    <div role="row" key={`sk${r}`} className="ifs-table__row ifs-table__row--content">
      {columns.map((c, i) => <div role="cell" key={c.key} className={IFS.cx('ifs-table__td', `ifs-table__td--${c.type || 'text'}`, alignOf(c) && `ifs-table__td--${alignOf(c)}`)}>{skeletonCell(c, i + r)}</div>)}
    </div>)) : null;
  const hintOf = c => c.hint && IFS.Tooltip ? <IFS.Tooltip content={c.hint}><button type="button" className="ifs-table__hint"
    aria-label={`About ${typeof c.title === 'string' || typeof c.title === 'number' ? c.title : c.filterLabel || 'this column'}`}><IFS.Icon name="system-question-hint" size={16} /></button></IFS.Tooltip> : null;
  const renderRow = row => {
    const id = row[rowKey];
    const sel = selectedId != null && id === selectedId;
    const { className: xCls, style: xStyle, ...xAttrs } = (rowProps && rowProps(row)) || {};
    return (
      <div role="row" key={id} {...xAttrs} style={xStyle} aria-selected={onRowClick ? sel : undefined} {...(onRowClick ? { tabIndex: 0, onClick: () => onRowClick(row), onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onRowClick(row); } } } : {})}
        className={IFS.cx('ifs-table__row', 'ifs-table__row--content', onRowClick && 'ifs-table__row--clickable', sel && 'ifs-table__row--selected', xCls)}>
        {columns.map(c => <div role="cell" key={c.key} className={IFS.cx('ifs-table__td', `ifs-table__td--${c.type || 'text'}`, alignOf(c) && `ifs-table__td--${alignOf(c)}`, c.key === primaryKey && 'ifs-table__td--primary')}>{renderCell(c, row)}</div>)}
      </div>
    );
  };

  const headerRow = (
      <div role="row" className="ifs-table__row ifs-table__row--header">
        {columns.map(c => {
          const dir = cur && cur.key === c.key ? cur.dir : null;
          return (
            <div role="columnheader" key={c.key} aria-sort={dir ? (dir === 'asc' ? 'ascending' : 'descending') : undefined}
              className={IFS.cx('ifs-table__th', alignOf(c) && `ifs-table__th--${alignOf(c)}`)}>
              {c.sortable ? (
                <button type="button" className="ifs-table__th-btn" onClick={() => cycle(c.key)}>
                  <span className="ifs-table__th-label" title={typeof c.title === 'string' ? c.title : undefined}>{c.title}</span><TableSort dir={dir} />
                </button>
              ) : c.title != null && c.title !== '' ? <span className="ifs-table__th-label" title={typeof c.title === 'string' ? c.title : undefined}>{c.title}</span> : c.title}
              {hintOf(c)}
              {c.filter && <IFS.IconButton icon="system-filter" type="ghost" size="s" label={filterName(c)} onClick={c.filter.onClick}
                className={IFS.cx('ifs-table-filter', c.filter.applied && 'ifs-table-filter--applied')} />}
            </div>
          );
        })}
      </div>
  );
  const table = (
    <div ref={glideRef} role="table" aria-busy={loading || undefined} className={IFS.cx('ifs-table', !(title || tabs || search) && className)} style={{ '--cols': cols, ...(rowHeight != null && { '--ifs-table-row-h': `${rowHeight / 16}rem` }) }} {...(title || tabs || search ? {} : rest)}>
      {!(groupOf && headerPerGroup) && headerRow}
      {loading ? skeletonRows : groupOf ? groups.map(([g, rs]) => {
        const info = (groupInfo && groupInfo(g, rs)) || {};
        const open = !info.locked && !collapsed.has(g);
        return (
          <React.Fragment key={String(g)}>
            <div role="row" className="ifs-table__group-row"><div role="cell" aria-colspan={columns.length} className="ifs-table__group-cell">{/* row > cell keeps the table structure for screen readers (WCAG 1.3.1) */}
            <button type="button" className={IFS.cx('ifs-table__group', info.locked && 'ifs-table__group--locked')} aria-expanded={info.locked ? undefined : open}
              aria-disabled={info.locked || undefined} onClick={() => { if (!info.locked) setCollapsed(s => { const n = new Set(s); open ? n.add(g) : n.delete(g); return n; }); }}>
              {info.locked ? <IFS.Icon name="lock" size={16} />
                : <IFS.Icon name={open ? 'arrow-caret-up-filled' : 'arrow-caret-left-filled'} size={16} className="ifs-table__group-caret" />}
              <span className="ifs-table__group-title">{g}{info.note && <span className="ifs-table__group-note">{info.note}</span>}</span>
              {info.end !== undefined ? info.end : !info.locked && <DataCounter>{rs.length}</DataCounter>}
            </button>
            </div></div>
            {open && headerPerGroup && headerRow}
            {open && rs.map(renderRow)}
          </React.Fragment>
        );
      }) : sorted.map(renderRow)}
    </div>
  );
  if (!(title || tabs || search)) return table;
  return (
    <div className={IFS.cx('ifs-table-card', className)} {...rest}>
      {title && <div className="ifs-table-card__name">{title}</div>}
      {(tabs || search) && <div className="ifs-table-card__bar">{tabs || <span />}{search}</div>}
      {table}
    </div>
  );
}

// Figma: notification-card (9943:5373); grouped card + expanded group + states: Notifications handover (acAfLbn5qy49dNNMouadUR, 2:118507,
// 2:113309, 2:116661). The tray card (A17, owner Dec 9): the toast notification's layout with the avatar; title Label/M/medium; no close;
// keeps details, place, time and the unread dot. Updates only (owner Dec 10): no "Action required", no critical mark, no buttons; to-dos live
// on Home. Fill --color-surface-notification (hover -hover, pressed -pressed): one step lighter than a raised card, wherever it shows.
// Type = what happened: all (avatar), specific (avatar), grouped (the Cooper avatar by default).
// read hides the unread dot. tag: the category tag in the title row ("My work", "Mentions", "Collaboration", "Follows"); the tray leaves it
// out inside a category tab (the tab already says it).
// unavailable (handover 2:118507 "Item unavailable": the item was deleted): the kit's disabled look (rule 7.1 table; rule 1.4, no opacity):
// the disabled fill (--color-background-neutral-softer), text and icons --color-text-disabled / --color-icon-disabled, the "Unavailable" tag
// (unavailableLabel), no unread dot, no hover, not clickable. Wording from the handover: "L. Nguyen deleted INV-2025-0733" · "Removed from the plan".
// Props: title, details (one line), meta ("{item} · {area}", one line), time, tag, avatar = Avatar props, count (grouped), onClick → the title
// is the card's one button, stretched over the card.
// Old props (2.0.12, until 3.0): critical, status, actions, actionRequired, actionLabel do nothing now and warn once.
// Grouping (handover dev-notes "grouping", 4-0-15, 4-0-b, 4-0-c, 1-4-5): group = [NotificationCard props], newest first, makes the card a
// group of updates about one item. Collapsed: a card with a stack of two layers behind it (always two, however many updates; the layers are
// the card fill) and the counter on the avatar (count). Clicking a collapsed group expands it (its title is the expand button: aria-expanded,
// Enter / Space); "Show less" (aria-expanded, aria-controls the group) collapses it and returns focus to the card. expanded / defaultExpanded /
// onExpandedChange. Two layouts, picked by summary (owner Dec 10):
// - Plain stack (no summary): the card is the newest update as written; group holds the others (count defaults to group.length + 1).
//   Expanded: a small heading with the item name (heading; default the first part of meta, e.g. "INV-2025-0842", handover 2:113309) with
//   "Show less" (Tertiary S) at its end, then every update as its own full-width card with its own hover and onClick.
// - Cooper summary (summary = the summary's title, or an object of card props over the card's own; the old type="grouped" also means this):
//   the card is Cooper's summary; group holds all N updates (count defaults to group.length). Expanded: one panel in the card fill (no hover
//   of its own), the summary on top as a row (the nested rows' shape, padding and hover; onClick opens the item), "Show less" (Tertiary S,
//   at the end) right under it, the only way to collapse it, then the updates nested inside.
// Inside an expanded group the cards drop the item code from meta (the heading or the summary names it; owner Dec 10).
// Collapsed, the dot shows while any update is unread; expanded, each card shows its own. Expanding a group reads it (owner Dec 10,
// replaces handover dev-note 1-4-5 "expanding never changes the dots"): onGroupRead(group) lets the screen mark every update read; without
// it the group clears its own dots. Expanding or reading never changes the count, the order or the headline.
let notifOldPropsWarned = false;
function NotificationCard({ critical, status, actions, actionRequired, actionLabel, ...props }) {
  if (!notifOldPropsWarned && [critical, status, actions, actionRequired, actionLabel].some(v => v !== undefined) && typeof console !== 'undefined') {
    notifOldPropsWarned = true;
    console.warn('[IFS] NotificationCard: critical, status, actions, actionRequired and actionLabel are no longer shown (owner Dec 10: the tray shows updates only; to-dos live on Home). Use tag for the category.');
  }
  if (props.group) return <NotificationGroup {...props} />;
  return <NotificationCardBase {...props} />;
}

function NotificationCardBase({ type = 'all', read = false, unavailable = false, unavailableLabel = 'Unavailable', title, details, meta, time,
  tag: tagText, avatar, count, onClick, mainProps, className, ...rest }) {
  const isRead = read === true || read === 'read';
  const tag = unavailable ? unavailableLabel : tagText;
  const clickable = !!onClick && !unavailable;
  const showCount = (type === 'grouped' || mainProps) && count != null;
  return (
    // A11Y M4 (final audit): the card's one action is a real button (the title, stretched over the card)
    <div className={IFS.cx('ifs-notification', clickable && 'ifs-notification--clickable', `ifs-notification--${type}`, isRead ? 'ifs-notification--read' : 'ifs-notification--unread',
      unavailable && 'ifs-notification--unavailable', tag != null && 'ifs-notification--has-tag', className)} {...rest}>
      <div className="ifs-notification__lead">
        <Avatar size="m" type={type === 'grouped' ? 'cooper' : 'black'} initials="UN" {...avatar} />
        {showCount && !unavailable && <DataCounter className="ifs-notification__count">{count}</DataCounter>}
      </div>
      <div className="ifs-notification__content">
        <div className="ifs-notification__title-row">
          <span className="ifs-notification__title">{clickable ? <button type="button" className="ifs-notification__main" onClick={onClick} {...mainProps}>{title}</button> : title}</span>
          {tag != null && <Badge color="white" size="s">{tag}</Badge>}
        </div>
        {details != null && <div className="ifs-notification__details">{details}</div>}
        <div className="ifs-notification__meta-row">
          <span className="ifs-notification__meta">{meta}</span>
          <span className="ifs-notification__time">{time}</span>
        </div>
      </div>
      {!isRead && !unavailable && <span className="ifs-notification__unread"><Indicator type="danger" label="Unread" /></span>}
    </div>
  );
}

let notifGroupUid = 0;
function NotificationGroup({ group = [], summary, heading, expanded, defaultExpanded = false, onExpandedChange, onGroupRead, count, read = false,
  showLessLabel = 'Show less', onClick, className, style, ...card }) {
  const [inner, setInner] = React.useState(defaultExpanded);
  const [opened, setOpened] = React.useState(defaultExpanded); // expanding reads the group (owner Dec 10), when the screen doesn't keep read itself
  const isExp = expanded !== undefined ? !!expanded : inner;
  const setExp = v => { if (expanded === undefined) setInner(v); onExpandedChange && onExpandedChange(v);
    if (v) { setOpened(true); onGroupRead && onGroupRead(group); } };
  const seen = opened && !onGroupRead;
  const uid = React.useMemo(() => ++notifGroupUid, []);
  const listId = `ifs-notification-group-${uid}`, headingId = `${listId}-heading`;
  const headRef = React.useRef();
  const isSummary = (summary != null && summary !== false) || card.type === 'grouped';
  const head = isSummary ? { type: 'grouped', ...card, ...(typeof summary === 'string' ? { title: summary } : summary && typeof summary === 'object' ? summary : {}) } : card;
  const n = count != null ? count : isSummary ? group.length : group.length + 1;
  const ownRead = seen || (head.read !== undefined ? head.read === true || head.read === 'read' : read === true || read === 'read');
  const allRead = ownRead && (seen || group.every(g => g.read === true || g.read === 'read'));
  const headClick = head.onClick || onClick;
  const collapse = () => { setExp(false); requestAnimationFrame(() => headRef.current && headRef.current.focus()); };
  const less = <IFS.Button key="less" type="tertiary" size="s" iconRight="arrow-chevron-up" className="ifs-notification-group__less" aria-expanded="true"
    aria-controls={listId} onClick={collapse}>{showLessLabel}</IFS.Button>;
  const itemCode = typeof head.meta === 'string' ? head.meta.split(' · ')[0] : null;
  const dropCode = m => typeof m === 'string' && itemCode && m.startsWith(`${itemCode} · `) ? m.slice(itemCode.length + 3) : m; // owner Dec 10: the group names the item once
  const updates = group.map((g, i) => <NotificationCardBase key={g.id != null ? g.id : i} {...g} read={seen || g.read} meta={dropCode(g.meta)} />);
  if (!isExp) return (
    <div className={IFS.cx('ifs-notification-group', 'ifs-notification-group--collapsed', className)} style={style}>
      <NotificationCardBase key="head" {...head} count={n} read={allRead} onClick={() => setExp(true)} mainProps={{ ref: headRef, 'aria-expanded': false }} />
    </div>
  );
  if (isSummary) return (
    <div id={listId} className={IFS.cx('ifs-notification-group', 'ifs-notification-group--expanded', 'ifs-notification-group--summary', className)} style={style}>
      <NotificationCardBase key="head" {...head} read={ownRead} onClick={headClick} mainProps={{ ref: headRef }} className={IFS.cx('ifs-notification-group__summary', head.className)} />
      {less}
      <div className="ifs-notification-group__list">{updates}</div>
    </div>
  );
  const itemName = heading != null ? heading : itemCode;
  return (
    <div id={listId} role="group" aria-labelledby={itemName != null ? headingId : undefined}
      className={IFS.cx('ifs-notification-group', 'ifs-notification-group--expanded', 'ifs-notification-group--stack', className)} style={style}>
      <div key="head-row" className="ifs-notification-group__head">
        {itemName != null && <div id={headingId} className="ifs-notification-group__heading">{itemName}</div>}
        {less}
      </div>
      <NotificationCardBase key="head" {...head} meta={dropCode(head.meta)} read={ownRead} onClick={headClick} mainProps={{ ref: headRef }} />
      {updates}
    </div>
  );
}

// DV-1 (owner Dec 10): announce (opt-in, ProgressBar and ProgressRing) says the label and the milestone, politely, once each time progress
// crosses 25, 50, 75 or 100 % (not every change). Through IFS.announce: the kit's always-present, visually hidden polite live region (rule 9.19),
// so the message is never lost to a region that appears with it. Nothing while indeterminate; going back below a milestone (a restart) re-arms it.
const PROGRESS_MILESTONES = [25, 50, 75, 100];
function useProgressAnnounce(on, value, label, off) {
  const reached = v => PROGRESS_MILESTONES.filter(m => v >= m).pop() || 0;
  const last = React.useRef(reached(value));
  React.useEffect(() => {
    if (off) return;
    const m = reached(value);
    if (m > last.current && on && IFS.announce) IFS.announce(`${typeof label === 'string' && label ? label : 'Progress'}, ${m}%`);
    last.current = m;
  }, [value, off]);
}

// Figma: progress-bar-molecule (1674:1902); showValue = progress-bar-loading (5530:11867, bar + rounded percentage).
// Props: value 0–100 (Figma % variants 0/10/20/40/50/60/80/100 — any value works; DV-U7, owner Dec 10: the real value, never snapped to those steps), label = accessible name,
// showValue (adds the percentage; replaces ProgressLoading, 2.0.3).
// Long tasks (owner Dec 10, 6-B; rule 8.23: over 10 s, say what is happening and how far it is): title (visible, Label/M/medium, above the bar
// at the start; the accessible name, else label), valueText (at the end of the same row, text soft, tabular, e.g. "520 of 1,240"; also the
// aria-valuetext; absent with showValue, the % shows there), helper (Body/S/regular below, text soft), indeterminate (unknown length: a ~30%
// segment slides from start to end, looping; reduced motion: a still partial bar; no aria-valuenow), status="error" (the bar keeps its value,
// fill --color-icon-danger, helper --color-text-danger). No success state: a toast says it finished. With none of these the bar is as before.
// announce (DV-1, opt-in): see useProgressAnnounce. The track is --color-border, shared with ProgressRing (owner Dec 10, 6-R1 E).
function ProgressBar({ value = 0, label = 'Progress', showValue, title, valueText, helper, indeterminate, status, announce, className, ...rest }) {
  const v = Math.max(0, Math.min(100, Number(value) || 0));
  const uid = React.useId();
  useProgressAnnounce(announce, v, typeof title === 'string' && title ? title : label, indeterminate);
  if (title != null || valueText != null || helper != null || indeterminate || status === 'error') {
    const error = status === 'error';
    const end = valueText != null ? valueText : showValue && !indeterminate ? `${Math.round(v)}%` : null;
    const titleId = `${uid}-title`, helperId = `${uid}-helper`;
    return (
      <div className={IFS.cx('ifs-progress-task', error && 'ifs-progress-task--error', className)} {...rest}>
        {(title != null || end != null) && <div className="ifs-progress-task__head">
          {title != null && <span id={titleId} className="ifs-progress-task__title">{title}</span>}
          {end != null && <span className="ifs-progress-task__value" aria-hidden="true">{end}</span>}
        </div>}
        <span role="progressbar" aria-label={title != null ? undefined : label} aria-labelledby={title != null ? titleId : undefined}
          aria-describedby={helper != null ? helperId : undefined} aria-valuemin={0} aria-valuemax={100}
          aria-valuenow={indeterminate ? undefined : v} aria-valuetext={!indeterminate && typeof valueText === 'string' ? valueText : undefined}
          className={IFS.cx('ifs-progress', indeterminate && 'ifs-progress--indeterminate')}>
          {(indeterminate || v > 0) && <span className="ifs-progress__bar" style={indeterminate ? undefined : { width: `${v}%` }} />}
        </span>
        {helper != null && <div id={helperId} className="ifs-progress-task__helper">{helper}</div>}
      </div>
    );
  }
  if (showValue) {
    const r = Math.round(v);
    return (
      <div className={IFS.cx('ifs-progress-loading', className)} {...rest}>
        <ProgressBar value={r} label={label} />
        <span className="ifs-progress-loading__value" aria-hidden="true">{r}%</span>
      </div>
    );
  }
  return (
    <span role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} className={IFS.cx('ifs-progress', className)} {...rest}>
      {v > 0 && <span className="ifs-progress__bar" style={{ width: `${v}%` }} />}
    </span>
  );
}

Object.assign(IFS, { statusMark, Badge, Indicator, StatusIndicator, Status, RiskStatus, ReadinessStatus, ApprovalStatus, Avatar, AvatarGroup, StatCard, ContentCard, Table, NotificationCard, ProgressBar });
export { counterParts, useProgressAnnounce };
export { Badge, Indicator, StatusIndicator, Status, RiskStatus, ReadinessStatus, ApprovalStatus, Avatar, AvatarGroup, StatCard, ContentCard, Table, NotificationCard, ProgressBar };
