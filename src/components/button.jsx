import React from 'react';
import { IFS } from './registry.js';
// Figma: button (65:3211)
// Props: type primary|secondary|tertiary|ghost|cooper (Figma "Accent (Cooper)"), size l|m|s,
// iconLeft / iconRight = icon names (Figma show-icon-* + Icon swap), children = Button label.
// Leave out children for Figma show-label=false.
// loading (S2, Nov 24): the loader (system-loader, eight lines since Dec 3) in the icon slot (in place of iconLeft, same size), aria-busy, not clickable; the label stays.
// disabledReason (rule 9.10, Nov 26): with `disabled`, the button stays focusable (aria-disabled) and a tooltip says why and what unlocks
// it ("Only portfolio owners can publish"). Only for reasons the person can't fix on this screen; an incomplete form never disables (14.4).
// The reason is also the button's description at all times (a hidden copy, aria-describedby), so a screen reader in browse mode hears it
// without the tooltip (audit run 2 A11Y M1). A permanent reason (a permission) also shows as visible text near the control (rule 9.10).
// Button is for actions on this screen (rule 14.1, owner Dec 7, 1-L1). A move to another page is a LinkButton (below).
// href: deprecated since 2.0.9 (1-L1, owner Dec 7): use LinkButton. It keeps working until 3.0 (renders the same <a href> with the Ghost
// look by default, no arrow added) and warns once in the console.
// A down caret as iconRight (arrow-caret-down-filled, arrow-chevron-down) on a menu trigger turns up while the menu is open (1-S1 Flip, button.css).
const BUTTON_CARETS = new Set(['arrow-caret-down-filled', 'arrow-chevron-down']);
let buttonHrefWarned = false;
function Button({ type, size = 'm', iconLeft, iconRight, loading, children, state, className, onClick, disabled, disabledReason, href, ...rest }) {
  const rid = 'ifs-dr-' + React.useId().replace(/:/g, '');
  if (href) {
    if (!buttonHrefWarned && typeof console !== 'undefined') { buttonHrefWarned = true; console.warn('[IFS] Button href is deprecated (2.0.9, until 3.0): a move to another page is IFS.LinkButton (rule 14.1).'); }
    return buttonLink({ type: type || 'ghost', size, iconLeft, iconRight, children, state, className, onClick, disabled, disabledReason, href, rid, rest });
  }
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
      {iconRight && <IFS.Icon name={iconRight} size={iconSize} className={BUTTON_CARETS.has(iconRight) ? 'ifs-button__caret' : undefined} />}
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
  const ext = !!external || target === '_blank';
  const attrs = ext ? { ...rest, target: '_blank', rel: rel || 'noopener noreferrer' } : { ...rest, target, rel };
  return buttonLink({ type, size, iconLeft, iconRight: ext ? 'chat-external-link' : 'arrow-right', children, state, className, onClick, disabled, disabledReason,
    href, rid, rest: attrs, after: ext ? <span className="ifs-sr-only"> (opens in a new tab)</span> : null });
}

// Figma: icon-button (71:4250)
// Props: icon (required), type ghost|primary|secondary|tertiary, size l|m|s (default s since 2.0.7, rules 6.2 / 14.15; was m), shape square|circle.
// Always pass a `label` — it becomes the accessible name and tooltip.
function IconButton({ icon, iconVariant, label, type = 'ghost', size = 's', shape = 'square', state, className, ...rest }) {
  return (
    <button type="button" aria-label={label} title={label} data-state={state}
      className={IFS.cx('ifs-icon-button', `ifs-icon-button--${type}`, `ifs-icon-button--${size}`, shape === 'circle' && 'ifs-icon-button--circle', className)} {...rest}>
      <IFS.Icon name={icon} size={16} variant={iconVariant} />
    </button>
  );
}

// Figma: the circle Tertiary S icon-button with the Cooper evidence icon (content-card-organism show-icon-button,
// panel-organism show-evidence-chain, the Cooper button of every core chart header). One button for all of them (2.0.3).
// Icon: 1-E1 L6 (owner Dec 7): cooper-evidence-icon, the Figma handover dot layout in one colour; while hovered or focused it loops
// (the data gather into the Cooper dot and open back out, 5.25 s; button.css); reduced motion: the colour change only.
// Props: onClick, active (the chain for this value is open → aria-expanded + pressed look), label (accessible name).
function EvidenceButton({ onClick, active, label = 'Evidence chain', className, ...rest }) {
  return <IconButton icon="cooper-evidence-icon" label={label} type="tertiary" size="s" shape="circle" aria-expanded={active == null ? undefined : !!active}
    data-state={active ? 'pressed' : undefined} className={className} onClick={onClick} {...rest} />;
}

Object.assign(IFS, { Button, LinkButton, IconButton, EvidenceButton });
export { Button, LinkButton, IconButton, EvidenceButton };
