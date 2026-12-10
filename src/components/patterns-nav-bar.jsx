import React from 'react';
import { IFS } from './registry.js';
// Patterns › Nav bar (Patterns file KmmVU2D0kqWr0dC1xXNzWw, page 243:66369, section "nav bar" 244:119940).
// 1. IFS DS components the kit lacked: home-row-card-organism (HomeRowCard); explore-header is EntityHeader variant="map" since 2.0.12
//    (ExploreHeader stays a deprecated alias).
// 2. SideNavTree: deprecated (2.0.12, A8): the Plan L2 sidebar is IFS.SideNav icons size="s" (rows = IFS.Tree).

const cx = (...a) => a.filter(Boolean).join(' ');

// Controlled-or-uncontrolled value helper (local to this family).
function useNbValue(value, defaultValue, onChange) {
  const [inner, setInner] = React.useState(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const set = React.useCallback((v, ...extra) => { if (!controlled) setInner(v); onChange && onChange(v, ...extra); }, [controlled, onChange]);
  return [current, set];
}


// ExploreHeader: deprecated until 3.0 (B1, owner Dec 9; warns once): it is EntityHeader variant="map" (navigation.jsx), same props.
let exploreHeaderWarned = false;
function ExploreHeader(props) {
  if (!exploreHeaderWarned && typeof console !== 'undefined') { exploreHeaderWarned = true; console.warn('[IFS] ExploreHeader is deprecated (2.0.12, until 3.0): use <IFS.EntityHeader variant="map" /> (same props).'); }
  return <IFS.EntityHeader variant="map" {...props} />;
}

// Figma: home-row-card-organism (key c497ce96…; Patterns copy 244:117301). One ranked item on the Command (home) list.
// Type=Primary (132 tall at every density: the top item; copper→white gradient stroke, metrics under the text, media on the right) |
// Secondary (80 tall at every density: metrics in their own columns). State Default | Hover | Loading | Focus.
// Props: type primary|secondary, rank (counter-atom S), title, badge (label → badge-atom White S), description,
// metrics [{ value, label }] (show-metric; Figma shows two: CPV and V/C), liveAlert = MapPinDefect props (show-live-alert),
// collaboration = Avatar props (show-collaboration), media (node: primary right side, e.g. a map), onOpen (card + arrow button),
// openLabel (arrow name, default "Open"), loading, state hover|focus (forced, gallery).
// Hover tools (HR-1, Figma Hover variant): on hover and keyboard focus inside the card, the 6-dot drag handle appears beside the rank (with
// onMove) and a ⋯ menu (ghost IconButton S, the kit Menu) before the open button (with menu = Menu items, or onMove). Both sit beside the
// stretched open button, never inside it.
// Reorder (HR-2, WCAG 2.1.1 / 2.5.7; the move model of rule 10.2): onMove(from, to) with 0-based positions; the queue owns the order and
// re-renders the list (key the rows by id). Drag the handle (a drop line marks the gap); or focus the handle: Space picks the row up, ↑ / ↓
// move it one place (onMove at every step), Space drops it, Esc puts it back (onMove to where it started); or Move up / Move down in ⋯.
// Every step is announced (IFS.announce, rule 9.19). index / count give the position and the list length; without them the card counts its
// sibling HomeRowCards in the page.
const HR_MOVE_THRESHOLD = 4; // px: the pointer travel before a press becomes a drag (as the chart card, item 9)
function HomeRowCard({ type = 'secondary', rank, title, badge, description, metrics = [], liveAlert, collaboration, media, onOpen,
  openLabel = 'Open', loading, state, onMove, menu, index, count, className, ...rest }) {
  const primary = type === 'primary';
  const interactive = !!onOpen && !loading;
  const S = IFS.Skeleton;
  const rootRef = React.useRef(null), handleRef = React.useRef(null);
  const name = typeof title === 'string' ? title : 'Row';
  const movable = !!onMove && !loading;
  const [where, setWhere] = React.useState({ i: index != null ? index : -1, n: count != null ? count : 0 });
  const [picked, setPicked] = React.useState(null); // keyboard: { start } while the row is picked up
  const [drag, setDrag] = React.useState(null); // pointer: { from, over, y } while dragging
  const say = t => IFS.announce && IFS.announce(t);
  const locate = () => {
    const el = rootRef.current, host = el && el.parentElement;
    let list = host ? [...host.children].filter(c => c.classList.contains('ifs-home-row-card')) : [];
    if (list.length < 2 && host && host.parentElement) list = [...host.parentElement.querySelectorAll(':scope > * > .ifs-home-row-card')]; // rows wrapped in li / div
    return { i: index != null ? index : list.indexOf(el), n: count != null ? count : list.length, list };
  };
  React.useLayoutEffect(() => {
    if (!movable) return;
    const w = locate(); if (w.i !== where.i || w.n !== where.n) setWhere({ i: w.i, n: w.n });
    // keep focus on the handle while the row is picked up and the queue re-renders it in its new place
    if (picked && handleRef.current && document.activeElement !== handleRef.current) handleRef.current.focus({ preventScroll: true });
  });
  const pos = (i, n) => `position ${i + 1} of ${n}`;
  const step = dir => {
    const { i, n } = locate(); const to = i + dir;
    if (i < 0) return;
    if (to < 0 || to >= n) { say(`${name} is already ${to < 0 ? 'first' : 'last'}.`); return; }
    onMove(i, to); say(`${name} moved to ${pos(to, n)}.`);
  };
  const onHandleKey = e => {
    if (!movable) return;
    if (e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault();
      const { i, n } = locate();
      if (!picked) { setPicked({ start: i }); say(`Picked up ${name}, ${pos(i, n)}. Use the up and down arrow keys to move it, Space to drop, Esc to cancel.`); }
      else { setPicked(null); say(`${name} dropped at ${pos(i, n)}.`); }
      return;
    }
    if (!picked) return;
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); step(e.key === 'ArrowUp' ? -1 : 1); return; }
    if (e.key === 'Escape') {
      e.preventDefault(); e.stopPropagation();
      const { i, n } = locate(); if (i >= 0 && i !== picked.start) onMove(i, picked.start);
      setPicked(null); say(`Move cancelled. ${name} is back at ${pos(picked.start, n)}.`);
    }
  };
  const onHandleBlur = () => { // Tab or a click elsewhere drops the row where it is (a re-render that moves it keeps focus, see above)
    if (!picked) return;
    requestAnimationFrame(() => { if (handleRef.current && document.activeElement !== handleRef.current) { setPicked(null); const { i, n } = locate(); say(`${name} dropped at ${pos(i, n)}.`); } });
  };
  const onHandleDown = e => {
    if (!movable || e.button !== 0) return;
    e.preventDefault();
    const { i: from, list } = locate();
    const rows = list || [rootRef.current];
    const x0 = e.clientX, y0 = e.clientY;
    let on = false, over = from;
    const gapAt = k => { // the middle of the gap before row k (k = rows.length: after the last row), from the top of this card
      const me = rootRef.current.getBoundingClientRect();
      const r = rows.map(n => n.getBoundingClientRect());
      const half = r.length > 1 ? (r[1].top - r[0].bottom) / 2 : 0;
      return (k < r.length ? r[k].top - half : r[r.length - 1].bottom + half) - me.top;
    };
    const move = ev => {
      if (!on && Math.hypot(ev.clientX - x0, ev.clientY - y0) < HR_MOVE_THRESHOLD) return;
      on = true; over = rows.length;
      for (let k = 0; k < rows.length; k++) { const r = rows[k].getBoundingClientRect(); if (ev.clientY < r.top + r.height / 2) { over = k; break; } }
      setDrag({ from, over, y: gapAt(over) });
    };
    const end = cancel => {
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('keydown', key, true);
      setDrag(null);
      if (!on || cancel || from < 0) return;
      const to = over > from ? over - 1 : over;
      if (to !== from) { onMove(from, to); say(`${name} moved to ${pos(to, rows.length)}.`); }
    };
    const up = () => end(false);
    const key = ev => { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); end(true); say(`Move cancelled. ${name} is back in place.`); } };
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('keydown', key, true);
  };
  const showLine = drag && drag.over !== drag.from && drag.over !== drag.from + 1;
  const items = [
    ...(movable ? [
      { label: 'Move up', icon: 'arrow-up', disabled: where.i <= 0, onClick: () => step(-1) },
      { label: 'Move down', icon: 'arrow-down', disabled: where.i < 0 || where.i >= where.n - 1, onClick: () => step(1) },
    ] : []),
    ...(menu && !loading ? (movable && menu.length ? [{ divider: true }] : []).concat(menu) : []),
  ];
  const more = items.length > 0 && IFS.Menu ? <IFS.Menu more="More actions" items={items} className="ifs-home-row-card__tool" /> : null;
  const head = loading
    ? <div className="ifs-home-row-card__head"><S width={250} height={16} /></div>
    : (
      <div className="ifs-home-row-card__head">
        {collaboration && <IFS.Avatar size="m" {...collaboration} />}
        {liveAlert && IFS.MapPinDefect && <IFS.MapPinDefect {...liveAlert} />}
        <span className="ifs-home-row-card__title">{title}</span>
        {badge && <IFS.Badge color="white" size="s">{badge}</IFS.Badge>}
      </div>
    );
  const text = (
    <div className="ifs-home-row-card__text">
      {head}
      {loading ? <S width={180} height={12} /> : description && <p className="ifs-home-row-card__desc">{description}</p>}
    </div>
  );
  const metricCells = metrics.map((m, i) => (
    <div key={i} className="ifs-home-row-card__metric">
      {loading ? <><S width={i ? 120 : 80} height={16} /><S width={40} height={12} /></>
        : <><span className="ifs-home-row-card__value">{m.value}</span><span className="ifs-home-row-card__label">{m.label}</span></>}
    </div>
  ));
  // audit round 4 L2: no arrow without onOpen; with it, the arrow is pointer-only and hidden from screen readers (the stretched button is the action)
  const arrowBtn = (onOpen || loading) ? <IFS.IconButton icon="arrow-right" type="secondary" size="s" label={openLabel} disabled={loading}
    onClick={e => { e.stopPropagation(); onOpen && onOpen(); }} tabIndex={interactive ? -1 : undefined} aria-hidden={interactive ? 'true' : undefined} /> : null;
  const arrow = more ? <>{more}{arrowBtn}</> : arrowBtn; // HR-1: ⋯ before the open button

  return (
    <div ref={rootRef} className={cx('ifs-home-row-card', `ifs-home-row-card--${primary ? 'primary' : 'secondary'}`, loading && 'ifs-home-row-card--loading ifs-sk',
      (picked || (drag && drag.y != null)) && 'is-dragging', className)}
      data-state={state} aria-busy={loading || undefined} {...rest}>
      {/* A11Y M4 (Nov 26): the card's open action is one real button stretched over the card; the avatar, live-alert pin and arrow
          are its siblings, so no control sits inside another */}
      {interactive && <button type="button" className="ifs-home-row-card__open" aria-label={`${rank != null ? `${rank}. ` : ''}${title}`} onClick={() => onOpen()} />}
      <div className="ifs-home-row-card__rank"><span className="ifs-home-row-card__rank-lead">
        {movable && <button ref={handleRef} type="button" className="ifs-home-row-card__handle ifs-home-row-card__tool" aria-label={`Move ${name}. Space to pick up.`}
          onKeyDown={onHandleKey} onBlur={onHandleBlur} onPointerDown={onHandleDown}>
          <IFS.Icon name="system-drag-and-drop" size={16} /></button>}
        {rank != null && <IFS.Counter size="s">{loading ? '' : rank}</IFS.Counter>}
      </span></div>
      {showLine && IFS.DropIndicator && <IFS.DropIndicator className="ifs-home-row-card__drop" style={{ top: drag.y }} />}
      {primary ? <>
        <div className="ifs-home-row-card__body">
          {text}
          {metrics.length > 0 && <div className="ifs-home-row-card__metrics">{metricCells}</div>}
        </div>
        <div className="ifs-home-row-card__media">
          {media && !loading && <div className="ifs-home-row-card__media-art" aria-hidden="true" inert="">{media}</div>}
          <div className="ifs-home-row-card__action">{arrow}</div>
        </div>
      </> : <>
        <div className="ifs-home-row-card__body">{text}</div>
        {metricCells}
        <div className="ifs-home-row-card__action">{arrow}</div>
      </>}
    </div>
  );
}

// SideNavTree: deprecated until 3.0 (A8, owner Dec 9; warns once): a SideNav holding a Tree with folder icons. Use
// <IFS.SideNav icons size="s" items={[...tree, { type: 'section', label, action, items }]} />, or IFS.Tree on its own.
// Props as before: title, tree, sections, value / defaultValue / onSelect, expanded / defaultExpanded / onExpandedChange, collapsed / defaultCollapsed / onCollapsedChange.
let sideNavTreeWarned = false;
function SideNavTree({ tree = [], sections = [], ...rest }) {
  if (!sideNavTreeWarned && typeof console !== 'undefined') { sideNavTreeWarned = true; console.warn('[IFS] SideNavTree is deprecated (2.0.12, until 3.0): use IFS.SideNav with icons size="s" (its rows are an IFS.Tree), or IFS.Tree on its own.'); }
  return <IFS.SideNav icons size="s" items={[...tree, ...sections.map(sec => ({ ...sec, type: 'section' }))]} {...rest} />;
}

// Pattern helper: the notification tray — built from Drawer + SegmentedControl + NotificationCard (+ RegionState when empty).
// Notifications handover (acAfLbn5qy49dNNMouadUR, "Drawer open" 2:111967, dev-notes 1-x, 5-x, 9): the bell in NavBar opens it; one floating
// drawer on every stage, so it is one helper, not a per-screen build. Header: the title, "Mark all as read" (Tertiary S) and the filter
// (FilterButton). Below: the category tabs (SegmentedControl, full width; owner Dec 10: at the drawer width they scroll sideways when they
// don't fit, never wrap or squeeze, and the selected tab scrolls into view). Width --layout-region-panel; fill --color-surface-notification-tray;
// layer popover. Updates only (owner Dec 10): the cards carry category tags, no "Action required" or buttons (to-dos live in Command home).
// Content: the cards, one continuous list, newest first, no Today /
// Yesterday labels; a grouped item is one NotificationCard with group; the end line says how far back the list goes.
// Mark all as read (dev-note 9): no toast, no undo; it reads what is in view (the tab and filters); order, grouping and counts stay; with
// nothing unread in view the button is disabled (hasUnread={false}); with no notifications at all it is not shown.
// Empty (dev-notes 5-0-19, 5-1-20): pass empty, one line and a link to settings; each category has its own message.
// Props: open / defaultOpen / onOpenChange (Esc closes; the bell toggles it), title, tabs ([{ value, label }]), tab / defaultTab / onTabChange,
// onMarkAllRead, hasUnread (default true), onFilter, filtersApplied, endText, empty (node), children (the cards), height, inline, className, style,
// anchor (the bell: an element or a ref; owner Dec 10, the tray opens like a popover from it, its end edge lined up with the bell's).
function NotificationTray({ open, defaultOpen, onOpenChange, title = 'Notifications', tabs, tab, defaultTab, onTabChange, onMarkAllRead, hasUnread = true,
  markAllLabel = 'Mark all as read', onFilter, filtersApplied, endText = 'That’s everything from the last 30 days.', empty, children, height, inline,
  anchor, className, style }) {
  const items = React.Children.toArray(children);
  const tabsRef = React.useRef(null);
  const [end, setEnd] = React.useState(null);
  const anchorEl = () => anchor && (anchor.current !== undefined ? anchor.current : anchor);
  React.useLayoutEffect(() => { // the end edge follows the bell (popover placement); recomputed on resize
    if (inline || !open) return undefined;
    const place = () => { const el = anchorEl(); if (!el || !el.getBoundingClientRect) { setEnd(null); return; }
      const r = el.getBoundingClientRect(), rtl = getComputedStyle(el).direction === 'rtl';
      setEnd(`${Math.max(0, rtl ? r.left : window.innerWidth - r.right)}px`); };
    place(); window.addEventListener('resize', place); return () => window.removeEventListener('resize', place);
  }, [open, anchor, inline]);
  React.useEffect(() => { // outside click closes it, like a popover; the bell itself toggles it
    if (inline || !open || !onOpenChange) return undefined;
    const down = e => { const el = anchorEl(); if (e.target.closest && e.target.closest('.ifs-notification-tray')) return; if (el && el.contains && el.contains(e.target)) return; onOpenChange(false); };
    document.addEventListener('pointerdown', down); return () => document.removeEventListener('pointerdown', down);
  }, [open, anchor, inline, onOpenChange]);
  const fade = IFS.useScrollFade(tabsRef, !!tabs, [tabs && tabs.length]);
  const [innerTab, setInnerTab] = React.useState(defaultTab);
  const current = tab !== undefined ? tab : innerTab;
  React.useEffect(() => { // the selected tab scrolls into view (clicks, arrow keys, or a tab set from outside)
    const box = tabsRef.current, sel = box && box.querySelector('.is-selected');
    if (!box || !sel) return;
    const b = box.getBoundingClientRect(), r = sel.getBoundingClientRect();
    if (r.left < b.left || r.right > b.right) box.scrollLeft += (r.left + r.width / 2) - (b.left + b.width / 2); // centred (clamped at the ends), clear of the fade
  }, [current]);
  const actions = <>
    {onMarkAllRead && items.length > 0 && <IFS.Button type="tertiary" size="s" disabled={!hasUnread} onClick={onMarkAllRead}>{markAllLabel}</IFS.Button>}
    {onFilter && <IFS.FilterButton hasNew={filtersApplied} onClick={onFilter} />}
  </>;
  return (
    <IFS.Drawer open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange} inline={inline} height={height} title={title}
      collapsible={false} resizable={false} showClose={false} actions={actions} className={IFS.cx('ifs-notification-tray', className)} style={end ? { '--notification-tray-end': end, ...style } : style}
      segmented={tabs && <div ref={tabsRef} data-fade={fade || undefined} className="ifs-chip-row--scroll ifs-notification-tray__tabs">
        <IFS.SegmentedControl fullWidth options={tabs} value={tab} defaultValue={defaultTab} aria-label="Notification categories"
          onChange={(v, o) => { setInnerTab(v); onTabChange && onTabChange(v, o); }} /></div>}>
      {items.length > 0 ? <>
        {items}
        {endText && <p className="ifs-notification-tray__end">{endText}</p>}
      </> : empty}
    </IFS.Drawer>
  );
}

Object.assign(IFS, { ExploreHeader, HomeRowCard, SideNavTree, NotificationTray });
export { ExploreHeader, HomeRowCard, SideNavTree, NotificationTray };
