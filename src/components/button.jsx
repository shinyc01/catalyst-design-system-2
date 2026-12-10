import React from 'react';
import { IFS } from './registry.js';
// Figma: button (65:3211)
// Props: type primary|secondary|tertiary|ghost|cooper (Figma "Accent (Cooper)"), size l|m|s,
// iconLeft / iconRight = icon names (Figma show-icon-* + Icon swap), children = Button label.
// Leave out children for Figma show-label=false.
// loading (S2, Nov 24): the loader (system-loader, eight lines since Dec 3) in the icon slot (in place of iconLeft, same size), aria-busy, not clickable; the label stays.
// AC-1 / AC-2 (Figma refresh Dec 9): when loading turns on, "{label}, loading" is announced once, politely (never on a re-render or at mount);
// iconRight hides while loading (Figma's Loading variants are narrower).
// disabledReason (rule 9.10, Nov 26): with `disabled`, the button stays focusable (aria-disabled) and a tooltip says why and what unlocks
// it ("Only portfolio owners can publish"). Only for reasons the person can't fix on this screen; an incomplete form never disables (14.4).
// The reason is also the button's description at all times (a hidden copy, aria-describedby), so a screen reader in browse mode hears it
// without the tooltip (audit run 2 A11Y M1). A permanent reason (a permission) also shows as visible text near the control (rule 9.10).
// AC-U6 (owner Dec 10): `disabled` with no `disabledReason` warns once per page load in the console (one shared flag for Button,
// LinkButton, IconButton and AddNodeButton), naming the component and its label. No visual change. The plain uses rule 9.10 allows (an
// empty send or save box, a control disabled because its whole field is) stay allowed: pass disabledReason={false} to mark one as plain on
// purpose, which also keeps the warning quiet.
// Button is for actions on this screen (rule 14.1, owner Dec 7, 1-L1). A move to another page is a LinkButton (below).
// href: deprecated since 2.0.9 (1-L1, owner Dec 7): use LinkButton. It keeps working until 3.0 (renders the same <a href> with the Ghost
// look by default, no arrow added) and warns once in the console.
// A down caret as iconRight (arrow-caret-down-filled, arrow-chevron-down) on a menu trigger turns up while the menu is open (1-S1 Flip, button.css).
const BUTTON_CARETS = new Set(['arrow-caret-down-filled', 'arrow-chevron-down']);
let buttonHrefWarned = false;
// AC-U6 (owner Dec 10): one shared flag, so a page hears it once, whichever component trips it first.
let disabledReasonWarned = false;
function warnNoReason(component, disabled, disabledReason, label) {
  if (!disabled || disabledReason !== undefined || disabledReasonWarned || typeof console === 'undefined') return;
  disabledReasonWarned = true;
  const name = typeof label === 'string' && label ? ` "${label}"` : '';
  console.warn(`[IFS] ${component}${name} is disabled with no disabledReason: a disabled action should say why and what unlocks it (rule 9.10). `
    + 'Pass disabledReason, or disabledReason={false} for a plain use rule 9.10 allows. (Warned once per page.)');
}
// Announce once, politely, when `loading` turns on (AC-1, AC-4); at mount and on re-renders it says nothing.
function useLoadingAnnounce(loading, label) {
  const was = React.useRef(!!loading);
  React.useEffect(() => {
    if (loading && !was.current && IFS.announce) IFS.announce(`${typeof label === 'string' && label ? label : 'Action'}, loading`);
    was.current = !!loading;
  }, [loading]);
}
function Button({ type, size = 'm', iconLeft, iconRight, loading, children, state, className, onClick, disabled, disabledReason, href, ...rest }) {
  const rid = 'ifs-dr-' + React.useId().replace(/:/g, '');
  warnNoReason('Button', disabled, disabledReason, typeof children === 'string' ? children : rest['aria-label']);
  if (href) {
    if (!buttonHrefWarned && typeof console !== 'undefined') { buttonHrefWarned = true; console.warn('[IFS] Button href is deprecated (2.0.9, until 3.0): a move to another page is IFS.LinkButton (rule 14.1).'); }
    return buttonLink({ type: type || 'ghost', size, iconLeft, iconRight, children, state, className, onClick, disabled, disabledReason, href, rid, rest });
  }
  useLoadingAnnounce(!href && loading, typeof children === 'string' ? children : rest['aria-label']);
  if (type == null) type = 'secondary';
  const iconSize = size === 's' ? 12 : 16;
  const lead = loading ? 'system-loader' : iconLeft;
  const soft = disabled && disabledReason;
  const btn = (
    <button type="button" data-state={state} aria-busy={loading ? true : undefined}
      className={IFS.cx('ifs-button', `ifs-button--${type}`, `ifs-button--${size}`, loading && 'ifs-button--loading', className)}
      disabled={soft ? undefined : disabled} aria-disabled={soft ? true : undefined}
      onClick={loading || soft ? e => e.preventDefault() : onClick} {...rest} aria-describedby={soft ? rid : rest['aria-describedby']}>
      {lead && <IFS.Icon name={lead} size={iconSize} />}
      {children != null && <span className="ifs-button__label">{children}</span>}
      {iconRight && !loading && <IFS.Icon name={iconRight} size={iconSize} className={BUTTON_CARETS.has(iconRight) ? 'ifs-button__caret' : undefined} />}
      {soft && <span id={rid} hidden>{disabledReason}</span>}
    </button>
  );
  return soft && IFS.Tooltip ? <IFS.Tooltip content={disabledReason}>{btn}</IFS.Tooltip> : btn;
}

// The link look shared by LinkButton and the deprecated Button href: <a href> with the Button look. A disabled move stays a link (audit
// final L3): <a aria-disabled> without href, so the role never flips to button; with a disabledReason it stays focusable and shows the
// reason like a disabled Button. `after` = extra content after the end icon (LinkButton's hidden "(opens in a new tab)").
function buttonLink({ type, size, iconLeft, iconRight, children, state, className, onClick, disabled, disabledReason, href, rid, rest, after }) {
  const iconSize = size === 's' ? 12 : 16;
  const off = !!disabled, why = off && disabledReason;
  const link = (
    <a href={off ? undefined : href} role={off ? 'link' : undefined} aria-disabled={off || undefined} tabIndex={off ? (why ? 0 : -1) : undefined} data-state={state}
      onClick={off ? e => e.preventDefault() : onClick}
      className={IFS.cx('ifs-button', `ifs-button--${type}`, `ifs-button--${size}`, className)} {...rest} aria-describedby={why ? rid : rest['aria-describedby']}>
      {iconLeft && <IFS.Icon name={iconLeft} size={iconSize} />}
      {children != null && <span className="ifs-button__label">{children}</span>}
      {iconRight && <IFS.Icon name={iconRight} size={iconSize} />}
      {after}
      {why && <span id={rid} hidden>{disabledReason}</span>}
    </a>
  );
  return why && IFS.Tooltip ? <IFS.Tooltip content={disabledReason}>{link}</IFS.Tooltip> : link;
}

// LinkButton (1-L1, owner Dec 7; rule 14.1): a move to another page with the Button look, rendered as a real link (<a href>), so it opens
// in a new tab, shows its address and is read as a link. Button stays for actions on this screen.
// The label says where it goes ("Open scenario", "Go to budgets") or names the action when it happens on another page ("Edit budget");
// arrow-right at the end says it happens on another page (it flips in RTL). external (or target="_blank"): a page that opens in a new
// tab shows chat-external-link instead, adds visually hidden "(opens in a new tab)" and rel="noopener noreferrer".
// Props: href (required), children = label, type primary|secondary|tertiary|ghost (default ghost, as Button href was), size l|m|s
// (default m), iconLeft, external, disabled (stays a link: <a aria-disabled>, no href), disabledReason (rule 9.10), state (gallery),
// plus any <a> attribute.
function LinkButton({ href, type = 'ghost', size = 'm', iconLeft, external, children, state, className, onClick, disabled, disabledReason, target, rel, ...rest }) {
  const rid = 'ifs-dr-' + React.useId().replace(/:/g, '');
  warnNoReason('LinkButton', disabled, disabledReason, typeof children === 'string' ? children : rest['aria-label']);
  const ext = !!external || target === '_blank';
  const attrs = ext ? { ...rest, target: '_blank', rel: rel || 'noopener noreferrer' } : { ...rest, target, rel };
  return buttonLink({ type, size, iconLeft, iconRight: ext ? 'chat-external-link' : 'arrow-right', children, state, className, onClick, disabled, disabledReason,
    href, rid, rest: attrs, after: ext ? <span className="ifs-sr-only"> (opens in a new tab)</span> : null });
}

// Figma: icon-button (71:4250)
// Props: icon (required), type ghost|primary|secondary|tertiary, size l|m|s (default s since 2.0.7, rules 6.2 / 14.15; was m), shape square|circle.
// Always pass a `label` — it becomes the accessible name and the tooltip.
// AC-3 (Figma refresh Dec 9; NV-5): the tooltip is the kit IFS.Tooltip (anchored, so nothing wraps the button), not a native title: shown after
// the pointer wait and at once on keyboard focus, above the button. tooltip: false = no tooltip (a caller that shows its own), or a string /
// node to show instead of the label; hotkey (tooltip hotkey text); tooltipColor "grey" on black surfaces (FB-8: ContextBar, MapBar).
// The tooltip hides while the button's own menu or popover is open (aria-expanded=true).
// AC-4: loading = the loader (system-loader 16) in place of the icon, aria-busy, clicks ignored, "{label}, loading" announced once.
// AC-5: disabledReason (rule 9.10), as on Button: with `disabled` it stays focusable (aria-disabled), the tooltip shows the label and the
// reason, and the reason is its description at all times (a hidden copy, aria-describedby). With no disabledReason it warns once (AC-U6, as Button).
const IconButton = React.forwardRef(function IconButton({ icon, iconVariant, label, type = 'ghost', size = 's', shape = 'square', state, className,
  tooltip, hotkey, tooltipColor, loading, disabled, disabledReason, onClick, ...rest }, ref) {
  const own = React.useRef(null);
  const setRef = React.useCallback(n => { own.current = n; if (typeof ref === 'function') ref(n); else if (ref) ref.current = n; }, [ref]);
  const rid = 'ifs-dr-' + React.useId().replace(/:/g, '');
  useLoadingAnnounce(loading, label);
  warnNoReason('IconButton', disabled, disabledReason, label);
  const soft = disabled && disabledReason;
  const tip = soft ? <span className="ifs-tooltip__lines"><span>{label}</span><span>{disabledReason}</span></span>
    : tooltip === false ? null : tooltip == null || tooltip === true ? label : tooltip;
  return (
    <>
      <button ref={setRef} type="button" aria-label={label} data-state={state} aria-busy={loading ? true : undefined}
        className={IFS.cx('ifs-icon-button', `ifs-icon-button--${type}`, `ifs-icon-button--${size}`, shape === 'circle' && 'ifs-icon-button--circle', loading && 'ifs-icon-button--loading', className)}
        disabled={soft ? undefined : disabled} aria-disabled={soft ? true : undefined}
        onClick={loading || soft ? e => e.preventDefault() : onClick} {...rest} aria-describedby={soft ? rid : rest['aria-describedby']}>
        <IFS.Icon name={loading ? 'system-loader' : icon} size={16} variant={loading ? undefined : iconVariant} />
        {soft && <span id={rid} hidden>{disabledReason}</span>}
      </button>
      {tip != null && tip !== '' && IFS.Tooltip && <IFS.Tooltip anchor={own} content={tip} hotkey={hotkey} type="bottom" arrow="center" color={tooltipColor}
        describe={false} when={el => el.getAttribute('aria-expanded') !== 'true'} />}
    </>
  );
});

// Figma: the circle Tertiary S icon-button with the Cooper evidence icon (content-card-organism show-icon-button,
// panel-organism show-evidence-chain, the Cooper button of every core chart header). One button for all of them (2.0.3).
// Icon: 1-E1 L6 (owner Dec 7): cooper-evidence-icon, the Figma handover dot layout in one colour; while hovered or focused it loops
// (the data gather into the Cooper dot and open back out, 5.25 s; button.css); reduced motion: the colour change only.
// Props: onClick, active (the chain for this value is open → aria-expanded + pressed look), label (accessible name).
function EvidenceButton({ onClick, active, label = 'Evidence chain', className, ...rest }) {
  return <IconButton icon="cooper-evidence-icon" label={label} type="tertiary" size="s" shape="circle" aria-expanded={active == null ? undefined : !!active}
    data-state={active ? 'pressed' : undefined} className={className} onClick={onClick} {...rest} />;
}

Object.assign(IFS, { Button, LinkButton, IconButton, EvidenceButton, warnNoReason });
export { Button, LinkButton, IconButton, EvidenceButton };
