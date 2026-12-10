import React from 'react';
import { IFS } from './registry.js';
// Widths in JS follow the user's text size, like zoom: px at the default 16px, scaled by root font size / 16.
const rootPx = () => (typeof document !== 'undefined' && parseFloat(getComputedStyle(document.documentElement).fontSize)) || 16;
const cssPx = (v, fallback) => { const n = parseFloat(v); return Number.isNaN(n) ? fallback : /rem\s*$/.test(v) ? n * rootPx() : n; };
// Navigation family. Organisms (SideNav, Tree, Tabs, Breadcrumb, StageProgress, Pager, CanvasColumns, NavBar, EntityHeader, PageHeader)
// are what screens use; NavItem, Tab, Crumb, CanvasColumn are the atoms they are built from (a StageProgress stage is internal).

// Controlled-or-uncontrolled value helper (local to this family).
function useNavControlled(value, defaultValue, onChange) {
  const [inner, setInner] = React.useState(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const set = React.useCallback((v, ...extra) => { if (!controlled) setInner(v); onChange && onChange(v, ...extra); }, [controlled, onChange]);
  return [current, set];
}

// cooper-system-icon State=Insight. IFS.Icon only resolves size-keyed icons and this set is keyed by State,
// so render the exported artwork from IFS_ICONS directly (same mechanism as IFS.Icon).
function CooperMark({ size = 14, state = 'Insight' }) {
  const set = (window.IFS_ICONS || {})['cooper-system-icon'];
  const e = set && set[state];
  if (!e) return null;
  return <svg className="ifs-icon ifs-nav-item__cooper" width={size} height={size} viewBox={e.vb} fill="none" aria-label="Cooper recommended" role="img"
    dangerouslySetInnerHTML={{ __html: e.svg }} />;
}

// Figma: navigation-panel-atom (1544:2681) — one sidebar row (the atom; SideNav now draws its rows with Tree, A8 Dec 9).
// Props: type parent|child|submenu, active (Figma State=Active / Selected), disabled, cooper (Figma "Cooper recommended"),
// action = { icon, label, onClick } (Figma show-button; Child shows it on hover), expanded (submenu only), href (4-A, Dec 9: a link), state (forced gallery state).
// A8 (Dec 9): the child corner arrow is gone; states as every nav row (rule 7.1).
function NavItem({ type = 'parent', active, disabled, cooper, action, expanded, href, state, children, className, onClick, ...rest }) {
  const isSub = type === 'submenu';
  const cls = IFS.cx('ifs-nav-item', `ifs-nav-item--${type}`, className);
  const inner = <>
    {isSub && <IFS.Icon name={expanded ? 'arrow-caret-down-filled' : 'arrow-caret-right-filled'} size={16} />}
    <span className="ifs-nav-item__label">{children}</span>
    {cooper && <CooperMark size={isSub ? 12 : 14} />}
  </>;
  const btn = href && !isSub && !disabled
    ? <a href={href} data-state={state} aria-current={active ? 'page' : undefined} className={cls} onClick={onClick} {...rest}>{inner}</a>
    : (
    <button type="button" data-state={state} disabled={disabled}
      aria-current={!isSub && active ? 'page' : undefined} aria-expanded={isSub ? !!expanded : undefined}
      className={cls} onClick={onClick} {...rest}>{inner}</button>
  );
  if (!action) return btn;
  return (
    <div className={IFS.cx('ifs-nav-row', `ifs-nav-row--${type}`)} data-state={state}>
      {btn}
      <IFS.IconButton icon={action.icon || 'system-pencil-plus'} label={action.label} size="s" onClick={action.onClick} disabled={disabled} disabledReason={false} /* AC-U6: disabled with its whole control, rule 9.10 */ />
    </div>
  );
}

// Figma: navigation-panel-atom Type=Subtitle — section heading with optional "+" icon-button.
function NavSubtitle({ children, action, className }) {
  return (
    <div className={IFS.cx('ifs-nav-subtitle', className)}>
      <p className="ifs-nav-subtitle__label">{children}</p>
      {action && <IFS.IconButton icon={action.icon || 'system-plus'} label={action.label} size="s" onClick={action.onClick} />}
    </div>
  );
}

// Tree (A8, owner Dec 9; kit-only, the Plan folder tree and the SideNav rows): a tree anywhere (side nav, panel, picker), any depth.
// Props: items [{ id, label, href, children, folder (default: has children), disabled, cooper, action = { icon, label, onClick } }],
// value / defaultValue / onSelect(id, item) (the current row), expanded / defaultExpanded (ids) / onExpandedChange(ids),
// icons (folder icons: true = every level, false = none, or an array of booleans by depth; all or none per level), size s (default:
// short, --size-control-m rows) | m (tall, --size-nav-row: a tree next to SideNav rows, B4), role (omit = navigation: rows are links
// (href) or buttons and carets are buttons, in Tab order | "tree": the ARIA tree pattern for a data tree in a panel or picker: one tab
// stop, ↑ ↓ move, → opens / goes in, ← closes / goes up, Home / End, Enter / Space pick), aria-label.
// A group with a page (href) opens the page from its label and opens / closes from its caret only; a group with no page opens / closes
// from the whole row. The caret is its own --size-control-s button ("Expand {name}" / "Collapse {name}"); the row's fill starts after it.
// Guide line: the elbow down the side of the children, turning into the last child (rule 7.1).
function treeFind(nodes, id, trail = []) {
  for (const n of nodes) {
    if (n.id === id) return trail;
    if (n.children) { const r = treeFind(n.children, id, [...trail, n.id]); if (r) return r; }
  }
  return null;
}
function Tree({ items = [], value, defaultValue, onSelect, expanded, defaultExpanded = [], onExpandedChange, icons = false, size = 's',
  role, className, ...rest }) {
  const [current, setCurrent] = useNavControlled(value, defaultValue, onSelect);
  const [open, setOpen] = useNavControlled(expanded, defaultExpanded, onExpandedChange);
  const openSet = new Set(open || []);
  const toggle = id => { const s = new Set(openSet); s.has(id) ? s.delete(id) : s.add(id); setOpen([...s]); };
  const isTree = role === 'tree';
  const iconsAt = d => (Array.isArray(icons) ? !!icons[d] : !!icons);
  // tree mode: the visible rows in order, and the one that holds the tab stop
  const visible = [];
  const walk = (nodes, depth, parent) => nodes.forEach(n => { visible.push({ n, depth, parent }); if (n.children && n.children.length && openSet.has(n.id)) walk(n.children, depth + 1, n.id); });
  walk(items, 0, null);
  const [focusId, setFocusId] = React.useState(null);
  const tabId = (visible.find(v => v.n.id === focusId) || visible.find(v => v.n.id === current) || visible[0] || { n: {} }).n.id;
  const listRef = React.useRef(null);
  const focusRow = id => { setFocusId(id); requestAnimationFrame(() => { const el = listRef.current && listRef.current.querySelector(`[data-tree-id="${CSS.escape(String(id))}"]`); el && el.focus(); }); };
  const onTreeKey = (e, v) => {
    const i = visible.indexOf(v); const n = v.n; const kids = n.children && n.children.length;
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const fwd = rtl ? 'ArrowLeft' : 'ArrowRight', back = rtl ? 'ArrowRight' : 'ArrowLeft';
    let to = null;
    if (e.key === 'ArrowDown') to = visible[i + 1];
    else if (e.key === 'ArrowUp') to = visible[i - 1];
    else if (e.key === 'Home') to = visible[0];
    else if (e.key === 'End') to = visible[visible.length - 1];
    else if (e.key === fwd) { if (kids && !openSet.has(n.id)) { e.preventDefault(); toggle(n.id); return; } if (kids) to = visible[i + 1]; }
    else if (e.key === back) { if (kids && openSet.has(n.id)) { e.preventDefault(); toggle(n.id); return; } if (v.parent != null) to = visible.find(x => x.n.id === v.parent); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!n.disabled) setCurrent(n.id, n); return; }
    else return;
    e.preventDefault(); e.stopPropagation();
    to && focusRow(to.n.id);
  };

  const row = (n, depth, parent) => {
    const kids = n.children || [];
    const group = kids.length > 0;
    const isFolder = (n.folder !== undefined ? n.folder : group) && iconsAt(depth);
    const isOpen = group && openSet.has(n.id);
    const sel = n.id === current;
    const name = typeof n.label === 'string' ? n.label : 'group';
    const rowToggles = group && !n.href; // a group with no page opens / closes from the whole row
    const caret = group && (
      isTree || rowToggles
        ? <span className="ifs-tree__caret" aria-hidden="true" onClick={e => { e.stopPropagation(); toggle(n.id); }}>
            <IFS.Icon name={isOpen ? 'arrow-caret-down-filled' : 'arrow-caret-right-filled'} size={16} /></span>
        : <button type="button" className="ifs-tree__caret" aria-expanded={isOpen} aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${name}`}
            disabled={n.disabled} onClick={() => toggle(n.id)}>
            <IFS.Icon name={isOpen ? 'arrow-caret-down-filled' : 'arrow-caret-right-filled'} size={16} /></button>
    );
    const body = <>
      {isFolder && <IFS.Icon name="chat-folder" size={16} className="ifs-tree__folder" />}
      <span className="ifs-tree__label" title={typeof n.label === 'string' ? n.label : undefined}>{n.label}</span>
      {n.cooper && <CooperMark size={14} />}
    </>;
    const rowCls = IFS.cx('ifs-tree__row', sel && 'is-current', group && 'ifs-tree__row--group', n.disabled && 'is-disabled');
    const pick = () => { if (rowToggles) toggle(n.id); else setCurrent(n.id, n); };
    let rowEl;
    if (isTree) rowEl = <div className={rowCls} onClick={() => { if (n.disabled) return; setFocusId(n.id); if (group) toggle(n.id); setCurrent(n.id, n); }}>{body}</div>;
    else if (n.href && !n.disabled) rowEl = <a href={n.href} className={rowCls} aria-current={sel ? 'page' : undefined} onClick={() => setCurrent(n.id, n)}>{body}</a>;
    else rowEl = <button type="button" className={rowCls} disabled={n.disabled} aria-current={!rowToggles && sel ? 'page' : undefined}
      aria-expanded={rowToggles ? isOpen : undefined} onClick={pick}>{body}</button>;
    const li = isTree
      ? { role: 'treeitem', 'aria-level': depth + 1, 'aria-expanded': group ? isOpen : undefined, 'aria-selected': sel, 'aria-disabled': n.disabled || undefined,
          tabIndex: n.id === tabId ? 0 : -1, 'data-tree-id': n.id, onKeyDown: e => onTreeKey(e, visible.find(v => v.n.id === n.id)), onFocus: e => { if (e.target === e.currentTarget) setFocusId(n.id); } }
      : {};
    return (
      <li key={n.id} className={IFS.cx('ifs-tree__node', group && 'ifs-tree__node--group')} {...li}>
        <div className={IFS.cx('ifs-tree__line', depth > 0 && 'ifs-tree__line--nested')}>
          {caret}
          {rowEl}
          {n.action && !isTree && <IFS.IconButton icon={n.action.icon || 'system-pencil-plus'} label={n.action.label} size="s" onClick={n.action.onClick} disabled={n.disabled} disabledReason={false} /* AC-U6: disabled with its whole control, rule 9.10 */ className="ifs-tree__action" />}
        </div>
        {isOpen && <ul className="ifs-tree__children" role={isTree ? 'group' : undefined}>{kids.map(c => row(c, depth + 1, n.id))}</ul>}
      </li>
    );
  };
  return (
    <ul ref={listRef} role={isTree ? 'tree' : undefined} className={IFS.cx('ifs-tree', `ifs-tree--${size}`, className)} {...rest}>
      {items.map(n => row(n, 0, null))}
    </ul>
  );
}

// Figma: navigation-panel-organism (1545:2808) — the Level-2 sidebar (sidebar-pattern 4482:99996 is this filled in).
// A8 (owner Dec 9): SideNav is the shell (title, collapse, sections with NavSubtitle, the Content slot); its rows are a Tree with no icons
// (icons for the Plan folder tree: `icons`). Props: title (Figma "Bar name"), items: array of
//   { id, label, href, disabled, cooper, action, children: [...] }   → a row; with children a group (caret; with href its label opens the page)
//   { type:'section', label, action, items:[...] }                   → NavSubtitle + its rows
//   { type:'submenu', id, label, defaultOpen, items:[...] }          → deprecated until 3.0 (warns once): a group = a row with children
// value / defaultValue / onSelect(id, item) for the current row; expanded / defaultExpanded / onExpandedChange (open group ids);
// icons, size (the Tree size: m by default, the SideNav row height --size-nav-row; s for the denser Plan folder tree); collapsed / defaultCollapsed / onCollapsedChange (View=Collapsed); hasNew (NV-U2: a dot on the collapsed
// rail's expand button, the kit ArrowButton, for the rare case that a page inside changed; no default use).
// children = Figma Content slot: custom content shown under the rows.
let sideNavSubWarned = false;
function SideNav({ title, items = [], value, defaultValue, onSelect, expanded, defaultExpanded, onExpandedChange, icons = false, size = 'm',
  collapsed, defaultCollapsed = false, onCollapsedChange, hasNew, children, className, ...rest }) {
  const [active, setActive] = useNavControlled(value, defaultValue, onSelect);
  const [isCollapsed, setCollapsed] = useNavControlled(collapsed, defaultCollapsed, onCollapsedChange);
  // the old submenu items become groups
  const norm = list => list.map(it => {
    if (it && it.type === 'submenu') {
      if (!sideNavSubWarned && typeof console !== 'undefined') { sideNavSubWarned = true; console.warn('[IFS] SideNav type:"submenu" items are deprecated (2.0.12, until 3.0): give the row children (it becomes a Tree group); defaultOpen → defaultExpanded.'); }
      const { type, items: sub, defaultOpen, ...r } = it; return { ...r, children: sub || [] };
    }
    if (it && it.type === 'section') return { ...it, items: norm(it.items || []) };
    return it;
  });
  const list = norm(items);
  const firstOpen = React.useMemo(() => {
    if (defaultExpanded) return defaultExpanded;
    const ids = items.filter(i => i && i.type === 'submenu' && i.defaultOpen).map(i => i.id);
    const trail = treeFind(list.flatMap(i => (i.type === 'section' ? i.items : [i])), defaultValue) || [];
    return [...new Set([...ids, ...trail])];
  }, []);
  const [openIds, setOpenIds] = useNavControlled(expanded, firstOpen, onExpandedChange);
  const toggleLabel = isCollapsed ? `Expand ${title || 'navigation'}` : `Collapse ${title || 'navigation'}`;
  const tree = rows => <Tree items={rows} value={active} onSelect={setActive} expanded={openIds} onExpandedChange={setOpenIds} icons={icons} size={size} />;
  // consecutive rows share one Tree; each section is a NavSubtitle + its Tree
  const blocks = [];
  list.forEach(it => {
    if (it.type === 'section') blocks.push({ section: it });
    else if (blocks.length && blocks[blocks.length - 1].rows) blocks[blocks.length - 1].rows.push(it);
    else blocks.push({ rows: [it] });
  });
  return (
    <nav aria-label={title || 'Section navigation'} className={IFS.cx('ifs-sidenav', isCollapsed && 'ifs-sidenav--collapsed', className)} {...rest}>
      <div className="ifs-sidenav__menu">
        <div className="ifs-sidenav__title">
          {!isCollapsed && <h2 className="ifs-sidenav__title-text">{title}</h2>}
          {isCollapsed && IFS.ArrowButton
            ? <IFS.ArrowButton direction="right" type="ghost" hasNew={hasNew} label={toggleLabel} aria-expanded={false} onClick={() => setCollapsed(false)} />
            : <IFS.IconButton icon={isCollapsed ? 'arrow-bar-right' : 'arrow-bar-left'} label={toggleLabel} size="s"
                aria-expanded={!isCollapsed} onClick={() => setCollapsed(!isCollapsed)} />}
        </div>
        {!isCollapsed && blocks.length > 0 && (
          <div className="ifs-sidenav__content">
            {blocks.map((b, i) => b.section
              ? <div key={b.section.id || `s${i}`} className="ifs-sidenav__section">
                  <NavSubtitle action={b.section.action}>{b.section.label}</NavSubtitle>
                  {tree(b.section.items)}
                </div>
              : <div key={`r${i}`} className="ifs-sidenav__section">{tree(b.rows)}</div>)}
          </div>
        )}
        {!isCollapsed && children != null && <div className="ifs-sidenav__slot">{children}</div>}
      </div>
    </nav>
  );
}

// Figma: tab (1440:5039). Props: size m|l, selected, disabled, count (Figma show-counter + counter value), state.
// NV-7 (Figma refresh Dec 9): the counter is part of the name with a hidden ", " before it ("Open, 12").
function Tab({ size = 'm', selected, disabled, count, state, children, className, ...rest }) {
  return (
    <button type="button" role="tab" aria-selected={!!selected} tabIndex={selected ? 0 : -1} disabled={disabled} data-state={state}
      className={IFS.cx('ifs-tab', `ifs-tab--${size}`, className)} {...rest}>
      <span>{children}</span>
      {count != null && <><span className="ifs-sr-only">, </span><span className="ifs-tab__counter">{count}</span></>}
    </button>
  );
}

// Figma: tab-organism (3412:32038) — peer views of one page; also the table filter (tabs with counts).
// Props: items [{ value, label, count, disabled }], value / defaultValue / onChange(value), size m|l, aria-label.
// Arrow keys / Home / End move between tabs (automatic activation).
// Overflow (4-B / 4-B2, owner Dec 9): tabs that don't fit go into "More" on every device (no scroll). "More" sits right after the last visible
// tab and looks like a tab ("More" + 16 chevron, no count); it opens the kit Menu with each hidden tab and its count, in order. The selected tab
// always stays in the row: picking a hidden one swaps it in (it takes the last visible place). moreLabel (default "More").
// Panels (NV-6, Figma refresh Dec 9): each tab has an id ("{id}-tab-{value}"); render the content in IFS.TabPanel with the same `tabsId`
// (= Tabs `id`) and `value`: role="tabpanel", aria-labelledby its tab, tabIndex 0 while it holds nothing focusable. A tab gets
// aria-controls only when its panel is on the page. id (optional; one is made when it is left out).
function tabIds(base, value) { const v = String(value).replace(/[^A-Za-z0-9_-]/g, '_'); return { tab: `${base}-tab-${v}`, panel: `${base}-panel-${v}` }; }
function Tabs({ items = [], value, defaultValue, onChange, size = 'm', moreLabel = 'More', id: idIn, className, style, ...rest }) {
  const autoId = 'ifs-tabs-' + React.useId().replace(/:/g, '');
  const base = idIn || autoId;
  const first = (items.find(i => !i.disabled) || {}).value;
  const [current, setCurrent] = useNavControlled(value, defaultValue !== undefined ? defaultValue : first, onChange);
  const ref = React.useRef(null), wrap = React.useRef(null), measure = React.useRef(null);
  const [fit, setFit] = React.useState(null); // number of tabs that fit, null = all
  const sig = items.map(i => `${i.value}:${i.label}:${i.count}`).join('|');
  React.useLayoutEffect(() => {
    const w = wrap.current, m = measure.current;
    if (!w || !m) return undefined;
    const calc = () => {
      const tabs = [...m.querySelectorAll('[data-measure-tab]')].map(el => el.getBoundingClientRect().width);
      const moreW = (m.querySelector('[data-measure-more]') || { getBoundingClientRect: () => ({ width: 0 }) }).getBoundingClientRect().width;
      const avail = w.getBoundingClientRect().width;
      const all = tabs.reduce((a, b) => a + b, 0);
      if (all <= avail + 0.5) { setFit(null); return; }
      const sel = items.findIndex(i => i.value === current);
      let n = 0, used = moreW;
      for (let i = 0; i < tabs.length; i++) { if (used + tabs[i] > avail + 0.5) break; used += tabs[i]; n++; }
      if (sel >= n && n > 0) { // the selected tab takes the last visible place: shrink until it fits
        let u = moreW + tabs[sel]; let k = 0;
        for (let i = 0; i < n - 1 && i < tabs.length; i++) { if (u + tabs[i] > avail + 0.5) break; u += tabs[i]; k++; }
        n = k + 1;
      }
      setFit(Math.max(1, n));
    };
    calc();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(calc) : null;
    ro && ro.observe(w);
    return () => { ro && ro.disconnect(); };
  }, [sig, current, size, moreLabel]);
  // which tabs show: the first `fit`, with the selected one swapped into the last place when it would be hidden
  let shown = items, hidden = [];
  if (fit != null && fit < items.length) {
    const sel = items.findIndex(i => i.value === current);
    const head = items.slice(0, fit);
    if (sel >= fit) head[fit - 1] = items[sel];
    const inRow = new Set(head.map(i => i.value));
    shown = head; hidden = items.filter(i => !inRow.has(i.value));
  }
  const onKeyDown = e => {
    const enabled = items.filter(i => !i.disabled && shown.includes(i));
    const idx = enabled.findIndex(i => i.value === current);
    let next = null;
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl'; // the tabs run the other way in right-to-left, so Left and Right swap
    if (e.key === (rtl ? 'ArrowLeft' : 'ArrowRight')) next = enabled[(idx + 1) % enabled.length];
    else if (e.key === (rtl ? 'ArrowRight' : 'ArrowLeft')) next = enabled[(idx - 1 + enabled.length) % enabled.length];
    else if (e.key === 'Home') next = enabled[0];
    else if (e.key === 'End') next = enabled[enabled.length - 1];
    if (!next) return;
    e.preventDefault();
    setCurrent(next.value);
    const el = ref.current && ref.current.querySelector(`[data-value="${CSS.escape(String(next.value))}"]`);
    el && el.focus();
  };
  // NV-6: aria-controls only for a panel that is on the page (an id reference to nothing is an error)
  React.useLayoutEffect(() => {
    const list = ref.current; if (!list) return;
    list.querySelectorAll('[role=tab][data-panel]').forEach(t => {
      const pid = t.getAttribute('data-panel');
      if (document.getElementById(pid)) t.setAttribute('aria-controls', pid); else t.removeAttribute('aria-controls');
    });
  });
  const moreTab = props => (
    <button type="button" className={IFS.cx('ifs-tab', `ifs-tab--${size}`, 'ifs-tabs__more')} {...props}>
      <span>{moreLabel}</span><IFS.Icon name="arrow-chevron-down" size={16} />
    </button>
  );
  return (
    <div ref={wrap} className={IFS.cx('ifs-tabs', className)} style={style}>
      <div role="tablist" ref={ref} onKeyDown={onKeyDown} className="ifs-tabs__list" {...rest}>
        {shown.map(it => (
          <Tab key={it.value} data-value={it.value} id={tabIds(base, it.value).tab} data-panel={tabIds(base, it.value).panel} size={size} selected={it.value === current} disabled={it.disabled} count={it.count}
            onClick={() => setCurrent(it.value)}>{it.label}</Tab>
        ))}
      </div>
      {hidden.length > 0 && (
        <IFS.Menu align="start" label={`${hidden.length} more tabs`} trigger={moreTab({ 'aria-label': `${moreLabel}: ${hidden.length} more tabs` })}
          items={hidden.map(it => ({ label: it.label, shortcut: it.count != null ? <><span className="ifs-sr-only">, </span>{it.count}</> : undefined /* NV-7: "Label, 12" */, disabled: it.disabled,
            onClick: () => setCurrent(it.value) }))} />
      )}
      <div ref={measure} className="ifs-tabs__measure" aria-hidden="true" inert="">
        {items.map(it => <Tab key={it.value} data-measure-tab="" size={size} selected={it.value === current} count={it.count} tabIndex={-1}>{it.label}</Tab>)}
        {moreTab({ 'data-measure-more': '', tabIndex: -1 })}
      </div>
    </div>
  );
}

// TabPanel (NV-6): the content of one tab. Props: tabsId (the Tabs `id`), value (the tab's value), children; hidden while its tab is not
// selected when `selected` is false. tabIndex 0 only while it holds nothing focusable (WAI-ARIA tabs pattern).
const TAB_FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
function TabPanel({ tabsId, value, selected = true, children, className, ...rest }) {
  const ref = React.useRef(null);
  const [empty, setEmpty] = React.useState(true);
  React.useLayoutEffect(() => { const el = ref.current; if (el) setEmpty(!el.querySelector(TAB_FOCUSABLE)); });
  const ids = tabIds(tabsId, value);
  return (
    <div ref={ref} role="tabpanel" id={ids.panel} aria-labelledby={ids.tab} tabIndex={empty ? 0 : undefined} hidden={!selected || undefined}
      className={IFS.cx('ifs-tab-panel', className)} {...rest}>{children}</div>
  );
}

// Figma: breadcrumb-atom (3492:9413). Props: type previous|current (next: deprecated until 3.0, warns once; the trail ends at the
// current page, NV-U6), icon (Figma show-icon-left, previous only), href (4-A, Dec 9: a link; a button only for an in-page action), disabled, state.
// Height --size-control-s (4-T1), Label/M medium (NV-8). The current crumb is plain text with aria-current="page", not focusable (NV-U5).
let crumbNextWarned = false;
function Crumb({ type = 'previous', icon, href, disabled, state, children, className, ...rest }) {
  if (type === 'current') return (
    <span aria-current="page" aria-disabled={disabled || undefined} data-state={state}
      className={IFS.cx('ifs-crumb', 'ifs-crumb--current', className)} {...rest}>{children}</span>
  );
  if (type === 'next' && !crumbNextWarned && typeof console !== 'undefined') { crumbNextWarned = true; console.warn('[IFS] Crumb type="next" is deprecated (2.0.12, until 3.0): the trail ends at the current page (NV-U6).'); }
  const cls = IFS.cx('ifs-crumb', `ifs-crumb--${type}`, className);
  const inner = <>{icon && <IFS.Icon name="arrow-chevron-left" size={16} />}<span>{children}</span></>;
  if (href && !disabled) return <a href={href} data-state={state} className={cls} {...rest}>{inner}</a>;
  return <button type="button" disabled={disabled} data-state={state} className={cls} {...rest}>{inner}</button>;
}

// Figma: breadcrumb-organism (67:4698).
// Props: items [{ label, href, onClick, disabled }], current (index of the current crumb, default last), onSelect(index, item),
// back (default true: the first previous crumb carries the ‹ chevron, Figma show-icon-left).
// NV-U6 (Dec 9): the trail ends at the current page; items after `current` are not shown (they used to render as Type=Next).
// 4-C (Dec 9): from 5 levels the middle folds: first, "…" (ghost S IconButton "Show hidden levels", opening the kit Menu with each hidden
// level as a link, in order), parent, current.
function Breadcrumb({ items = [], current, onSelect, back = true, className, ...rest }) {
  const cur = current != null ? current : items.length - 1;
  const trail = items.slice(0, cur + 1);
  const pick = (it, i) => () => { it.onClick && it.onClick(); onSelect && onSelect(i, it); };
  const crumb = (it, i) => (
    <Crumb type={i === cur ? 'current' : 'previous'} icon={back && i === 0 && i !== cur} href={i === cur ? undefined : it.href} disabled={it.disabled}
      onClick={i === cur ? undefined : pick(it, i)}>{it.label}</Crumb>
  );
  const fold = trail.length >= 5;
  const hidden = fold ? trail.slice(1, cur - 1) : [];
  const shown = fold ? [0, null, cur - 1, cur] : trail.map((_, i) => i);
  return (
    <nav aria-label="Breadcrumb" className={IFS.cx('ifs-breadcrumb', className)} {...rest}>
      <ol className="ifs-breadcrumb__list">
        {shown.map((i, k) => (
          <li key={i == null ? 'fold' : i}>
            {k > 0 && <span className="ifs-breadcrumb__sep" aria-hidden="true" />}
            {i == null
              ? <IFS.Menu align="start" label="Hidden levels"
                  trigger={<IFS.IconButton icon="system-dots-horizont" type="ghost" size="s" label="Show hidden levels" className="ifs-breadcrumb__fold" />}
                  items={hidden.map((it, h) => ({ label: it.label, href: it.href, disabled: it.disabled, onClick: pick(it, h + 1) }))} />
              : crumb(trail[i], i)}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Figma: stepper-molecule (1219:169725): one stage of StageProgress, only ever rendered inside it (internal; owner Nov 30, 4-D).
// IFS.Step still works, deprecated until 3.0 (warns once): use StageProgress.
// Props: status completed|in-progress|not-started (Figma State), tooltip (shown on hover, Figma Hover=True), state (gallery).
// No focus, disabled or error state (owner Nov 30): it shows progress, it is not a control.
const STAGE_ICON = { 'completed': 'status-success-filled', 'in-progress': 'select-active-filled', 'not-started': 'select-empty-filled' };
const STAGE_SR = { 'completed': 'completed', 'in-progress': 'in progress', 'not-started': 'not started' };
// A5 (owner Dec 9): every stage is a fixed 128 wide; a cut label gets the ellipsis and the kit Tooltip with the full name, on hover and on
// focus (a cut label becomes focusable so the keyboard can reach its name; stage names should fit 128, rule 8.72).
function StageProgressStep({ status = 'not-started', tooltip, state, children, className }) {
  const label = React.useRef(null);
  const [cut, setCut] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  React.useLayoutEffect(() => {
    const el = label.current; if (!el) return undefined;
    const check = () => setCut(IFS.isTruncated(el));
    check();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(check) : null;
    ro && ro.observe(el);
    return () => ro && ro.disconnect();
  }, [children]);
  return (
    <div data-state={state} className={IFS.cx('ifs-stage', `ifs-stage--${status}`, className)}>
      <div className="ifs-stage__text">
        <IFS.Icon name={STAGE_ICON[status]} size={16} />
        <span ref={label} className="ifs-stage__label" tabIndex={cut ? 0 : undefined} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>{children}</span>
        {cut && typeof children === 'string' && <IFS.Tooltip anchor={label} content={children} active={focused} when={IFS.isTruncated} />}
        <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>, {STAGE_SR[status]}</span>
      </div>
      <div className="ifs-stage__line" />
      {tooltip && <span className="ifs-stage__tip" role="tooltip">{tooltip}</span>}
    </div>
  );
}

let stageActiveWarned = false;
// Figma: stepper-organism (3029:22750), renamed StageProgress (owner Nov 30, 4-D: clearer than Stepper, no clash with ProgressBar /
// ProgressRing). A lifecycle progress indicator, not an interactive stepper: it shows which stage is done, which one you're in and
// which are still ahead. Steps are not clickable (rule 14.10); a button or a completion event moves it on.
// Props: steps [{ label, tooltip, status, state }], current (index of the in-progress stage; earlier = completed, later = not started),
// or give each step its own `status`; a step's `state` is for the gallery (hover shows its tooltip).
// Deprecated: active (2.0.10, until 3.0; warns once): the highlight fill is removed (owner Nov 30), so it does nothing.
// NV-9 (Figma refresh Dec 9): when `current` (or a step's status) changes after the first render, the new state is announced once,
// politely: "{label}, in progress" (or "{label}, completed" when the last stage is done). Nothing is said on the first render.
function StageProgress({ steps = [], current = 0, active, className, ...rest }) {
  const statusOf = (s, i) => s.status || (i < current ? 'completed' : i === current ? 'in-progress' : 'not-started');
  const sig = steps.map((s, i) => statusOf(s, i)).join('|');
  const lastSig = React.useRef(sig);
  React.useEffect(() => {
    if (lastSig.current === sig) return;
    lastSig.current = sig;
    const at = steps.findIndex((s, i) => statusOf(s, i) === 'in-progress');
    const done = at < 0 && steps.length && statusOf(steps[steps.length - 1], steps.length - 1) === 'completed';
    const s = at >= 0 ? steps[at] : done ? steps[steps.length - 1] : null;
    if (s && typeof s.label === 'string' && IFS.announce) IFS.announce(`${s.label}, ${at >= 0 ? 'in progress' : 'completed'}`);
  }, [sig]);
  if (active != null && !stageActiveWarned && typeof console !== 'undefined') { stageActiveWarned = true; console.warn('[IFS] StageProgress active is deprecated (2.0.10, until 3.0): the highlight fill is removed, so it does nothing; the current stage is the in-progress one.'); }
  return (
    <ol aria-label="Progress" className={IFS.cx('ifs-stage-progress', className)} {...rest}>
      {steps.map((s, i) => {
        const status = s.status || (i < current ? 'completed' : i === current ? 'in-progress' : 'not-started');
        return (
          <li key={i} aria-current={status === 'in-progress' ? 'step' : undefined}>
            <StageProgressStep status={status} tooltip={s.tooltip} state={s.state}>{s.label}</StageProgressStep>
          </li>
        );
      })}
    </ol>
  );
}

let stepperWarned = false, stepWarned = false;
// Stepper: the old name of StageProgress (owner Nov 30, 4-D), deprecated until 3.0 (warns once): use StageProgress.
function Stepper(props) {
  if (!stepperWarned && typeof console !== 'undefined') { stepperWarned = true; console.warn('[IFS] Stepper is deprecated (2.0.10, until 3.0): it is renamed StageProgress; use IFS.StageProgress.'); }
  return <StageProgress {...props} />;
}
// Step: the old name of a StageProgress stage (owner Nov 30, 4-D), deprecated until 3.0 (warns once): pass steps to StageProgress.
function Step({ active, ...props }) {
  if (!stepWarned && typeof console !== 'undefined') { stepWarned = true; console.warn('[IFS] Step is deprecated (2.0.10, until 3.0): it is part of StageProgress; pass steps to IFS.StageProgress.'); }
  return <StageProgressStep {...props} />;
}

// Figma: pagination-organism (3497:9660) — record pager for item-by-item content. Never for tables (Figma rule).
// Props: page (1-based) / defaultPage / onChange(page), total, percent (Figma show-%; omit to hide),
// progress (word after the percent, e.g. "resolved" → "(0% resolved)"; Figma's text override),
// complete (Figma "show left icon": success icon before the count), onShowAll (Figma show-all-button; omit to hide), showAllLabel,
// item (2.0.7: the noun paged through, default "issue": "Previous issue" / "Next issue", and the count is read "Issue 1 of 2" while
// "1 / 2" shows; rules 8.15, 8.35, 9.21).
function Pager({ page, defaultPage = 1, onChange, total = 1, percent, progress, complete, onShowAll, showAllLabel = 'Show all', item = 'issue', className, ...rest }) {
  const [p, setP] = useNavControlled(page, defaultPage, onChange);
  const Item = `${String(item).charAt(0).toUpperCase()}${String(item).slice(1)}`;
  return (
    <div className={IFS.cx('ifs-pager', className)} {...rest}>
      <div className="ifs-pager__status" aria-live="polite">
        {complete && <IFS.Icon name="status-success-filled" size={12} />}
        <span className="ifs-pager__count" aria-hidden="true">{p}<span className="ifs-pager__total"> / {total}</span></span>
        <span className="ifs-sr-only">{`${Item} ${p} of ${total}`}</span>
        {percent != null && <span className="ifs-pager__pct">({percent}%{progress ? ` ${progress}` : ''})</span>}
      </div>
      <div className="ifs-pager__actions">
        {onShowAll && <IFS.Button type="tertiary" size="s" iconLeft="list" onClick={onShowAll}>{showAllLabel}</IFS.Button>}
        <div className="ifs-pager__steps">
          {/* NV-10 (Figma refresh Dec 9): at an end the button is aria-disabled, so focus stays on it; a click does nothing */}
          <IFS.IconButton icon="arrow-chevron-left" label={`Previous ${item}`} size="s" aria-disabled={p <= 1 || undefined} onClick={() => { if (p > 1) setP(p - 1); }} />
          <span className="ifs-pager__divider" aria-hidden="true" />
          <IFS.IconButton icon="arrow-chevron-right" label={`Next ${item}`} size="s" aria-disabled={p >= total || undefined} onClick={() => { if (p < total) setP(p + 1); }} />
        </div>
      </div>
    </div>
  );
}

// Figma: canvas-container-atom (1440:5305) — one column heading of the canvas header. Optional action = { icon, label, onClick }.
// NV-11 (Figma refresh Dec 9): the label is a heading (role="heading", aria-level from CanvasColumns `headingLevel`, default 2, or its own
// `level`). NV-12: a cut name gets the kit Tooltip with the full name on hover and focus, and is focusable only while it is cut (as a stage).
const CanvasLevel = React.createContext(2);
function CanvasColumn({ children, action, level, className, ...rest }) {
  const ctxLevel = React.useContext(CanvasLevel);
  const label = React.useRef(null);
  const [cut, setCut] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  React.useLayoutEffect(() => {
    const el = label.current; if (!el) return undefined;
    const check = () => setCut(IFS.isTruncated(el));
    check();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(check) : null;
    ro && ro.observe(el);
    return () => ro && ro.disconnect();
  }, [children]);
  return (
    <div className={IFS.cx('ifs-canvas-column', className)} {...rest}>
      <div className="ifs-canvas-column__inner">
        <span ref={label} role="heading" aria-level={level || ctxLevel} className="ifs-canvas-column__label" tabIndex={cut ? 0 : undefined}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>{children}</span>
        {cut && typeof children === 'string' && IFS.Tooltip && <IFS.Tooltip anchor={label} content={children} active={focused} when={IFS.isTruncated} />}
        {action && <IFS.IconButton icon={action.icon} label={action.label} size="s" onClick={action.onClick} />}
      </div>
    </div>
  );
}

// Figma: canvas-header (1440:5321) — column strip under the entity header on map views, plus the zoom ruler.
// CanvasColumns (B1, owner Dec 9; was CanvasHeader, which stays an alias until 3.0 and warns once: it is not a page header).
// Props: columns (array of labels) or children (CanvasColumn elements; Figma "columns" slot), ruler (default true), headingLevel (NV-11, default 2).
// NV-13 (Figma refresh Dec 9): the strip sticks to the top of its scrolling area (it has its own surface).
function CanvasColumns({ columns, children, ruler = true, headingLevel = 2, className, ...rest }) {
  return (
    <CanvasLevel.Provider value={headingLevel}>
    <div className={IFS.cx('ifs-canvas-header', className)} {...rest}>
      <div className="ifs-canvas-header__columns">{/* plain labels: no row / columnheader roles, there is no table around them (axe aria-required-parent) */}
        {children || (columns || []).map((c, i) => <CanvasColumn key={i}>{c}</CanvasColumn>)}
      </div>
      {ruler && <div className="ifs-canvas-header__ruler" aria-hidden="true" />}
    </div>
    </CanvasLevel.Provider>
  );
}
let canvasHeaderWarned = false;
function CanvasHeader(props) {
  if (!canvasHeaderWarned && typeof console !== 'undefined') { canvasHeaderWarned = true; console.warn('[IFS] CanvasHeader is renamed CanvasColumns (2.0.12; the old name works until 3.0).'); }
  return <CanvasColumns {...props} />;
}

// Figma: nav-bar-page-atom (69:4012) — one stage in the Level-1 bar. Props: active, disabled, href (4-A, Dec 9: a link), state.
function NavBarItem({ active, disabled, href, state, children, className, ...rest }) {
  if (href && !disabled) return <a href={href} aria-current={active ? 'page' : undefined} data-state={state} className={IFS.cx('ifs-navbar__item', className)} {...rest}>{children}</a>;
  return (
    <button type="button" disabled={disabled} aria-current={active ? 'page' : undefined} data-state={state}
      className={IFS.cx('ifs-navbar__item', className)} {...rest}>{children}</button>
  );
}

// Stage values: home | value | explore | build | plan | results. The first stage is "Home" (owner Dec 10, W-3; was "Command"); 'command' stays accepted as an alias of 'home'.
// Figma: global-header (69:3736) / nav-bar-organism (3412:29453) Type=Default, Collapsed (12:2340) and Collapsed opened (12:2352).
// One bar (2.0.3: replaces NavBarCollapsed and ResponsiveNavBar). It collapses by its own width: below collapseBelow (px,
// default 800, where logo + six tabs + actions stop fitting) the stage tabs become a hamburger (IconButton ghost S, A6 Dec 9; was secondary) that
// opens a Menu of the stages with a check on the current one. The stage value is the same in both looks.
// Props: stages [{ value, label, disabled, href }] (href: the stage tab is a link, 4-A), value / defaultValue / onChange, collapsed (force true/false; omit = by width),
// collapseBelow, menuOpen / defaultMenuOpen / onMenuOpenChange (the collapsed list), menuLabel (default "Stages"),
// logo (node; defaults to IFS.Logo), onSearch, onSettings, onNotifications, hasNotifications, notificationsOpen (the tray is open: the bell
// takes the open look, --color-state-control-open, with aria-haspopup=dialog + aria-expanded; owner Dec 10),
// user = { initials, name } or avatar (node), actions (node: replaces the default search/settings/bell buttons).
const DEFAULT_STAGES = ['Home' /* owner Dec 10 (W-3): was 'Command' */, 'Value', 'Explore', 'Build', 'Plan', 'Results'].map(l => ({ value: l.toLowerCase(), label: l }));
const navStage = v => (v === 'command' ? 'home' : v); // 'command' (the old first-stage value) = 'home' (W-3)
function useNavWidth() {
  const ref = React.useRef(null);
  const [w, setW] = React.useState(null);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const read = () => setW(el.getBoundingClientRect().width);
    read();
    const ro = window.ResizeObserver ? new ResizeObserver(read) : null;
    ro && ro.observe(el);
    return () => ro && ro.disconnect();
  }, []);
  return [ref, w];
}
function NavBar({ stages = DEFAULT_STAGES, value, defaultValue, onChange, collapsed, collapseBelow = 800, menuOpen, defaultMenuOpen = false,
  onMenuOpenChange, menuLabel = 'Stages', logo, onSearch, onSettings, onNotifications, hasNotifications, notificationsOpen, user, avatar, actions, className, ...rest }) {
  const [rawCurrent, setCurrent] = useNavControlled(value, defaultValue !== undefined ? defaultValue : stages[0] && stages[0].value, onChange);
  const current = navStage(rawCurrent);
  const [ref, w] = useNavWidth();
  // collapseBelow is px at the default 16px text size; it grows with the user's text size, since the tabs it measures do
  const remScale = rootPx() / 16;
  const isCollapsed = collapsed !== undefined ? !!collapsed : (w != null && w < collapseBelow * remScale);
  const currentLabel = (stages.find(s => navStage(s.value) === current) || {}).label;
  return (
    <header ref={ref} className={IFS.cx('ifs-navbar', isCollapsed && 'ifs-navbar--collapsed', className)} {...rest}>
      <div className="ifs-navbar__left">
        <div className="ifs-navbar__logo">{logo || (IFS.Logo ? <IFS.Logo height={30} /> : <span className="ifs-navbar__logo-fallback">IFS Copperleaf</span>)}</div>
        <nav aria-label="Stages">
          {isCollapsed
            ? <IFS.Menu align="start" label={menuLabel} open={menuOpen} defaultOpen={defaultMenuOpen} onOpenChange={onMenuOpenChange}
                items={stages.map(s => ({ label: s.label, disabled: s.disabled, href: s.href, selected: navStage(s.value) === current, onClick: () => setCurrent(s.value) }))}
                trigger={<IFS.IconButton icon="system-hamburger-menu" type="ghost" size="s" /* A6 (Dec 9): ghost, as the buttons beside it; open = the menu-trigger open fill */ label={currentLabel ? `${menuLabel}: ${currentLabel}` : menuLabel} />} />
            : <ul className="ifs-navbar__list">
                {stages.map(s => (
                  <li key={s.value}><NavBarItem active={navStage(s.value) === current} disabled={s.disabled} href={s.href} onClick={() => setCurrent(s.value)}>{s.label}</NavBarItem></li>
                ))}
              </ul>}
        </nav>
      </div>
      <div className="ifs-navbar__actions">
        <div className="ifs-navbar__buttons">
          {actions || <>
            <IFS.IconButton icon="system-search" label="Search" size="s" onClick={onSearch} data-global-search="" aria-keyshortcuts="/" /* "/" opens it (rule 9.18) */ />
            <IFS.IconButton icon="system-settings" label="Settings" size="s" onClick={onSettings} />
            {IFS.NotificationButton
              ? <IFS.NotificationButton hasNew={hasNotifications} onClick={onNotifications} aria-haspopup="dialog" aria-expanded={!!notificationsOpen} />
              : <IFS.IconButton icon="system-notification" label="Notifications" size="s" onClick={onNotifications} aria-haspopup="dialog" aria-expanded={!!notificationsOpen} />}
          </>}
        </div>
        {avatar || (user && (IFS.Avatar
          ? <IFS.Avatar size="m" initials={user.initials} name={user.name} />
          : <span className="ifs-navbar__avatar" title={user.name} aria-label={user.name} role="img">{user.initials}</span>))}
      </div>
    </header>
  );
}

// EntityHeader (B1, owner Dec 9; the thin header inside one entity, rules 12.1 / 12.3; it was PageHeader until 2.0.12).
// variant: default (below) | "map" (the bar under the nav bar on the Explore map, was ExploreHeader; MapHeader below).
// Figma: page-header (1588:1971) — Level-3 header at the top of the content area (the instance the Map overview screen uses;
// page-header-pattern / header-pattern are near-duplicates). Props: title, id (Figma ID), onBack (Figma "Show button back"),
// onTitleMenu (the title menu ▾ after the title and ID: opens the entity's ActivityPanel; required on an entity header, rule 12.1), status (node, e.g. an indicator), views (node, a `SegmentedControl size="s"` of icons; a divider precedes it),
// center (node, centred between left and right: e.g. StageProgress), actions (node, right side: e.g. Cooper chip, Share, primary button).
// The blur sits on a ::before layer, so fixed popovers/modals opened from header actions aren't trapped by it.
// Narrow widths (Nov 19, measured on the header itself):
//   1100+   one row as drawn: title · id · status · views | StageProgress | actions · primary.
//   1100+   StageProgress stays in the bar (centred when there is room, else between the title side and the buttons).
//   < 1100  (or when it can't fit at all) StageProgress leaves the bar and opens in a
//           popover from the status (hover shows, click pins; a "Progress" button when there is no status). Decided Nov 19:
//           no separate row for it.
//   < 720   (or whenever one row doesn't fit even without StageProgress) two rows. Row 1: back, title (truncates, never hidden).
//           Row 2, starting under the title (not under back): id + status together, views, the other actions, primary last.
// Props: title, id, onBack, backLabel (the back button's name and tooltip, default "Back"; name the destination: "Back to Value frameworks",
// rule 14.1 / WCAG 2.4.4), onTitleMenu, status, views, center (e.g. StageProgress), actions (secondary actions), primaryAction (the
// main button: always visible, last), progressLabel.
const pageHeaderWarned = new Set();
const pageHeaderWarnOnce = (k, msg) => { if (!pageHeaderWarned.has(k)) { pageHeaderWarned.add(k); console.warn(msg); } };
// Header sizes in px, read from the layout tokens (rem follows the user's text size)
const headerLen = (el, name) => { const v = getComputedStyle(el).getPropertyValue(name).trim(); return v.endsWith('rem') ? parseFloat(v) * rootPx() : parseFloat(v) || 0; };
const headerTitleMin = el => headerLen(el, '--layout-header-title-min');
// A11Y H3 (Nov 26): the views switch is usually icons only. EntityHeader names it ("View") and names every option that has no visible
// label or ariaLabel (from its icon, else "<Value> view"), so a screen that forgets the names still gives each button an accessible name.
const VIEW_NAMES = { overview: 'Overview', 'node-map': 'Node map', 'capital-flow': 'Capital flow', compare: 'Compare', 'layout-gallery': 'Gallery',
  'isolate-path': 'Tree', 'map-view-2d': 'Map', 'map-views': 'Map views', grid: 'Grid' };
function namedViews(views) {
  if (!React.isValidElement(views) || views.type !== IFS.SegmentedControl || !Array.isArray(views.props.options)) return views;
  const options = views.props.options.map(o => (o == null || typeof o !== 'object' || o.label != null || o.ariaLabel) ? o
    : { ...o, ariaLabel: VIEW_NAMES[o.icon || o.iconLeft] || `${String(o.value).charAt(0).toUpperCase()}${String(o.value).slice(1)} view` });
  return React.cloneElement(views, { options, 'aria-label': views.props['aria-label'] || views.props.ariaLabel || 'View' });
}
function ThinHeader({ title, id, onBack, backLabel = 'Back', onTitleMenu, status, views: viewsIn, center, actions, primaryAction, progressLabel = 'Progress', className, ...rest }) {
  const views = namedViews(viewsIn);
  const ref = React.useRef(null);
  const [size, setSize] = React.useState('wide');
  const [tipOpen, setTipOpen] = React.useState(false);
  const pinned = React.useRef(false), hovering = React.useRef(false); // hover shows the steps; a click pins them open
  // StageProgress also leaves the bar when the title side or the actions would not fit beside it (not only below 1100):
  // while wide, the width the bar needs is measured and remembered (needWide).
  const needWide = React.useRef(0), needRow = React.useRef(0); // widths needed for one row with / without StageProgress
  const [centered, setCentered] = React.useState(true);
  React.useLayoutEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const read = () => {
      const w = el.getBoundingClientRect().width;
      // fold widths from the tokens (--layout-bp-header-steps 1100, --layout-bp-header-rows 720; rem, so they follow the user's text size)
      setSize(w >= Math.max(headerLen(el, '--layout-bp-header-steps'), needWide.current) ? 'wide' : w >= Math.max(headerLen(el, '--layout-bp-header-rows'), needRow.current) ? 'mid' : 'narrow');
      setCentered(true);
    };
    read();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(read) : null;
    ro && ro.observe(el);
    return () => ro && ro.disconnect();
  }, []);
  React.useLayoutEffect(() => {
    const el = ref.current; if (!el || size !== 'wide' || center == null) return;
    const bar = el.querySelector('.ifs-page-header__bar'); if (!bar) return;
    // natural width of a row of parts: children + gaps; the title counts up to --layout-header-title-min (160; it may truncate below that)
    const rowNeed = node => {
      if (!node) return 0;
      const kids = [...node.children];
      const g = parseFloat(getComputedStyle(node).columnGap) || 0;
      return kids.reduce((sum, k) => sum + (k.classList.contains('ifs-page-header__title') ? Math.min(k.scrollWidth, headerTitleMin(k))
        : k.classList.contains('ifs-page-header__text') ? rowNeed(k) : k.getBoundingClientRect().width), 0) + Math.max(0, kids.length - 1) * g;
    };
    const gap = parseFloat(getComputedStyle(bar).columnGap) || 0;
    const pad = el.getBoundingClientRect().width - bar.getBoundingClientRect().width;
    const mid = bar.querySelector('.ifs-page-header__center');
    const L = rowNeed(bar.querySelector('.ifs-page-header__left')), R = rowNeed(bar.querySelector('.ifs-page-header__right'));
    const C = (mid ? mid.scrollWidth : 0) + 2 * gap + pad;
    // StageProgress stays in the bar from 1100 up. Centred when both sides fit around it; otherwise it simply sits between
    // the title side and the buttons. Only when even that doesn't fit does it go under the status.
    needWide.current = Math.ceil(L + R + C);
    const w = el.getBoundingClientRect().width;
    if (w < needWide.current) { setSize('mid'); return; }
    // one-way within a width: centred → between (re-centred on the next resize), so it can't flip back and forth
    if (centered && w < 2 * Math.max(L, R) + C) setCentered(false);
  });
  // Two rows: when the buttons wrap onto their own line they start on the left (under the title), not at the right end
  React.useLayoutEffect(() => {
    const el = ref.current; if (!el || size !== 'narrow') return undefined;
    const check = () => {
      const meta = el.querySelector('.ifs-page-header__row--meta'), right = meta && meta.querySelector('.ifs-page-header__right');
      if (!right) return;
      right.classList.remove('ifs-page-header__right--wrapped');
      const first = meta.firstElementChild;
      if (first && first !== right && right.getBoundingClientRect().top > first.getBoundingClientRect().bottom - 1) right.classList.add('ifs-page-header__right--wrapped');
    };
    check();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(check) : null;
    ro && ro.observe(el);
    return () => ro && ro.disconnect();
  });
  // One row without StageProgress: when even that doesn't fit, fold into two rows (not only below 720)
  React.useLayoutEffect(() => {
    const el = ref.current; if (!el || size !== 'mid') return;
    const bar = el.querySelector('.ifs-page-header__bar'); if (!bar) return;
    const rowNeed = node => {
      if (!node) return 0;
      const kids = [...node.children];
      const g = parseFloat(getComputedStyle(node).columnGap) || 0;
      return kids.reduce((sum, k) => sum + (k.classList.contains('ifs-page-header__title') ? Math.min(k.scrollWidth, headerLen(k, '--layout-header-title-mid'))
        : k.classList.contains('ifs-page-header__text') ? rowNeed(k) : k.getBoundingClientRect().width), 0) + Math.max(0, kids.length - 1) * g;
    };
    const gap = parseFloat(getComputedStyle(bar).columnGap) || 0;
    const pad = el.getBoundingClientRect().width - bar.getBoundingClientRect().width;
    needRow.current = Math.ceil(rowNeed(bar.querySelector('.ifs-page-header__left')) + rowNeed(bar.querySelector('.ifs-page-header__right')) + gap + pad);
    if (el.getBoundingClientRect().width < needRow.current) setSize('narrow');
  });
  const hasSteps = center != null;
  const stepsOut = hasSteps && size !== 'wide';            // StageProgress leaves the bar …
  const stepsPop = stepsOut;                               // … into the status popover
  const narrow = size === 'narrow';
  const statusNode = stepsPop && IFS.Popover
    ? <span className="ifs-page-header__status" onMouseEnter={() => { hovering.current = true; setTipOpen(true); }} onMouseLeave={() => { hovering.current = false; if (!pinned.current) setTipOpen(false); }}>
        <IFS.Popover open={tipOpen} onOpenChange={v => {
          if (!v && hovering.current && !pinned.current) { pinned.current = true; setTipOpen(true); return; } // click while hovering: pin
          pinned.current = v; setTipOpen(v); }} showClose={false} width="var(--layout-modal-width-m)"
          trigger={<button type="button" className="ifs-page-header__status-btn" aria-label={`${progressLabel}: show steps`}>
            {status || <span className="ifs-page-header__progress"><IFS.Icon name="arrow-chevron-down" size={16} />{progressLabel}</span>}</button>}>
          <div className="ifs-page-header__steps">{center}</div>
        </IFS.Popover>
      </span>
    : status;
  const backBtn = onBack && <IFS.IconButton icon="arrow-chevron-left" label={backLabel} size="s" type="tertiary" onClick={onBack} />;
  const menuBtn = onTitleMenu && <IFS.IconButton icon="arrow-chevron-down" type="ghost" size="s" label={`${title} activity`} onClick={onTitleMenu} className="ifs-page-header__menu" />;
  const titleBits = <>
    {backBtn}
    <h1 className="ifs-page-header__title" title={typeof title === 'string' ? title : undefined}>{title}</h1>
  </>;
  const idNode = id && <span className="ifs-page-header__id">{id}</span>;
  // The title hugs its text (the ID sits --space-200 after it) but never shrinks below --layout-header-title-min or its own width, whichever is smaller
  React.useLayoutEffect(() => {
    const t = ref.current && ref.current.querySelector('.ifs-page-header__title'); if (!t) return;
    t.style.minWidth = ''; t.style.minWidth = Math.min(headerTitleMin(t), t.scrollWidth) + 'px';
  });
  // Rule 12.1: an entity header (it has an ID) always has the ⌄ that opens its Activity panel
  React.useEffect(() => { if (id && !onTitleMenu) pageHeaderWarnOnce(String(title), `IFS EntityHeader "${title}" has an ID but no title menu (onTitleMenu). An entity header needs the ⌄ that opens its Activity panel (rule 12.1).`); }, [id, !onTitleMenu, title]);
  // Two rows: the back button keeps its own column, so row 2 starts where the title starts; the ID and the status move together.
  if (narrow) return (
    <div ref={ref} data-size={size} className={IFS.cx('ifs-page-header', 'ifs-page-header--rows', className)} {...rest}>
      <div className="ifs-page-header__rows">
        {backBtn && <div className="ifs-page-header__back">{backBtn}</div>}
        <div className="ifs-page-header__rows-col">
          <div className="ifs-page-header__row">
            <div className="ifs-page-header__text">
              <h1 className="ifs-page-header__title" title={typeof title === 'string' ? title : undefined}>{title}</h1>
              {menuBtn}
            </div>
          </div>
          {(idNode || statusNode || views || actions || primaryAction) && <div className="ifs-page-header__row ifs-page-header__row--meta">
            {(idNode || statusNode) && <div className="ifs-page-header__idstatus">{idNode}{statusNode}</div>}
            {views}
            {(actions || primaryAction) && <div className="ifs-page-header__right">{actions}{primaryAction}</div>}
          </div>}
        </div>
      </div>
    </div>
  );
  const bar = (
    <div className={IFS.cx('ifs-page-header__bar', hasSteps && !stepsOut && centered && 'ifs-page-header__bar--center')}>
      <div className="ifs-page-header__left">
        <div className="ifs-page-header__text">{titleBits}{idNode}{menuBtn}{statusNode}</div>
        {views && <><span className="ifs-page-header__divider" aria-hidden="true" />{views}</>}
      </div>
      {hasSteps && !stepsOut && <div className="ifs-page-header__center">{center}</div>}
      {(actions || primaryAction || (hasSteps && !stepsOut)) && <div className="ifs-page-header__right">{actions}{primaryAction}</div>}
    </div>
  );
  return (
    <div ref={ref} data-size={size} className={IFS.cx('ifs-page-header', className)} {...rest}>
      {bar}
    </div>
  );
}

// EntityHeader variant="map" — Figma: explore-header (key ae9026ad…; Patterns copy 12:175111): the bar under the nav bar on the Explore map; its
// height follows the tallest part + 4 top and bottom, so 36 / 32 / 32. Start (Figma "Content right slot"): smart-search-organism (248 wide, small
// control height --size-control-s, "Search") + icon-button-filter (round, same height; beside the search, owner Dec 10, NV-19: 5-P1's in-field filter is IFS.Search only). End ("container-left"): collaborators button (Button
// Tertiary S, users-group, "3/5") + icon-button-comment.
// Props: search = SmartSearch props (placeholder, onSubmit, suggestions…), onFilter, filtersApplied (filter dot), collaborators (label,
// default "3/5"; null hides), onCollaborators, onComments, hasNewComments, children (extra start content), actions (node: replaces the end side).
// NV-18 (Figma refresh Dec 9): cooper = a CooperChip node, placed first on the end side (before collaborators and comments).
function MapHeader({ search = {}, onFilter, filtersApplied, collaborators = '3/5', onCollaborators, onComments, hasNewComments,
  cooper, children, actions, className, ...rest }) {
  return (
    <div className={IFS.cx('ifs-explore-header', 'ifs-entity-header--map', className)} {...rest}>
      <div className="ifs-explore-header__bar">
      <div className="ifs-explore-header__search">
        <IFS.SmartSearch width={248} size="s" placeholder="Search" keyshortcut="/" {...search} />
        <IFS.FilterButton shape="round" hasNew={filtersApplied} onClick={onFilter} />
      </div>
      {children != null && <div className="ifs-explore-header__left">{children}</div>}
      <div className="ifs-explore-header__right">
        {cooper}
        {actions || <>
          {collaborators != null && <IFS.Button type="tertiary" size="s" iconLeft="users-group" onClick={onCollaborators}
            aria-label={`Collaborators ${collaborators}`}>{collaborators}</IFS.Button>}
          <IFS.CommentButton hasNew={hasNewComments} onClick={onComments} />
        </>}
      </div>
      </div>
    </div>
  );
}

function EntityHeader({ variant, ...props }) {
  return variant === 'map' ? <MapHeader {...props} /> : <ThinHeader {...props} />;
}

// Figma: page-top (244:117279, key c5e4c474…) — component set in IFS Design System Patterns (KmmVU2D0kqWr0dC1xXNzWw); variant
// Type=Default 244:117280 and the older standalone copy 95:18889 both carry key 771d8425…. Not found in the published IFS Design System library.
// PageHeader (B1, owner Dec 9; was PageTop until 2.0.12, which stays a deprecated alias until 3.0 and warns once; before 2.0.12 the name
// PageHeader meant the thin header, now EntityHeader). The page intro on a library / list page (a single object's page uses EntityHeader instead). Column, gap 20:
//   title row (gap 8, bottom-aligned): text column (gap 8) = eyebrow + title (Heading/H2/medium) + description (Label/M/medium),
//   then the actions on the right (Figma "Show button": button Secondary M "Create" with system-pencil-plus (rule 14.2; "Create ▾" with a Menu when the page creates more than one kind of thing));
//   tabs row (40 tall, space-between, bottom-aligned, gap 32): tab-organism (tabs with counts) + smart-search-organism (360) ("show search").
// Props: title, description (one line; omit for a title-only page-top), eyebrow (Figma "cooper": true → "Cooper", or a string)
// with the Cooper Insight mark, actions (node, e.g. <IFS.Button type="secondary" size="m" iconLeft="system-pencil-plus">Create</IFS.Button>),
// tabs (IFS.Tabs props, or a node), search (IFS.SmartSearch props, or a node), headingLevel (default 1).
// With neither description nor eyebrow the title row is 32 tall and centred (the Build / Idea Pad page-top).
function PageHeader({ title, description, eyebrow, actions, tabs, search, headingLevel = 1, className, ...rest }) {
  const H = `h${headingLevel}`;
  const node = (v, C) => (v == null || v === false ? null : React.isValidElement(v) ? v : <C {...v} />);
  const tabsNode = node(tabs, IFS.Tabs);
  const searchNode = node(search && !React.isValidElement(search) && search !== true ? { keyshortcut: '/', ...search } : search, IFS.SmartSearch); // "/" focuses it (rule 9.18)
  const single = !description && !eyebrow;
  return (
    <div className={IFS.cx('ifs-page-top', single && 'ifs-page-top--single', className)} {...rest}>
      <div className="ifs-page-top__title">
        <div className="ifs-page-top__text">
          {eyebrow && <span className="ifs-page-top__eyebrow"><IFS.Icon name="cooper-system-icon" variant="Insight" size={16} />{eyebrow === true ? 'Cooper' : eyebrow}</span>}
          <H className="ifs-page-top__heading">{title}</H>
          {description && <p className="ifs-page-top__description">{description}</p>}
        </div>
        {actions && <div className="ifs-page-top__actions">{actions}</div>}
      </div>
      {(tabsNode || searchNode) && (
        <div className="ifs-page-top__tabs">
          {tabsNode || <span />}
          {searchNode}
        </div>
      )}
    </div>
  );
}
let pageTopWarned = false;
function PageTop(props) {
  if (!pageTopWarned && typeof console !== 'undefined') { pageTopWarned = true; console.warn('[IFS] PageTop is renamed PageHeader (2.0.12; the old name works until 3.0). Note: PageHeader now means this broad-page header; the thin header inside one entity is EntityHeader.'); }
  return <PageHeader {...props} />;
}

// AppShell — NOT a Figma component. Reproduces the shell of pattern screen "Map - Overview - Default" (4484:116532):
// 48px NavBar across the top, 240px SideNav below it on the left, then the content column with the EntityHeader
// (+ optional CanvasColumns) on top, a scrolling content area and an optional side panel on the right.
// Bar, sidebar, header and panel stay put; only content scrolls.
// Props: navBar, sideNav, header (nodes), panel (node, e.g. <Panel>; right of the content, below the header), bottom (node,
// the ContextBar of a page inside one entity, or the MapBar), cooper (4-E2, owner Dec 9: on a page with no entity, no bar; { prompts, onPrompt,
// showPrompts, onCooper, cooperIndicator } floats the orb and prompts at the bottom end and pads the content; ignored when `bottom` is set), children (content), height (default 100vh), panelMode, onPanelClose, skipLabel (the skip link's text, G4),
// title + module + product (rule 9.27, WCAG 2.4.2): set the browser tab title "{title} – {module} – {product}" while the shell is shown; product defaults to "IFS Copperleaf", a second product passes its own name
// (title = the page's own name; module omitted on a module's landing page); the old title comes back on unmount.
// Panel mode (decided Nov 19, guide/rules.md 3.18): set by the panel's JOB, not the screen.
//   push  the content shrinks beside the panel and reflows onto its own columns: the user works with the panel and the
//         whole page together (readiness evaluation, comments, widgets, approval chain, row / record preview). Default. The full Cooper chat is over (rule 3.18).
//   over  the panel sits over the right of the content, no scrim, the page stays usable: the panel is the focus and the page
//         is context (evidence chain, activity). Outside click and Esc call onPanelClose.
//   panelMode beats the panel component's own default (Component.panelMode); below md (1024) push falls back to over:
//   the panel starts collapsed to its rail and expands over the content.
// Side nav below md: starts as a rail and expands over the content; outside click and Esc collapse it again.
// The shell measures its own width and sets data-size xs|sm|md|lg|xl. A side nav with a controlled `collapsed`, or a
// panel with a controlled `expanded`, is left alone.
// Content (rule 3.15): wrap each page's content in `.ifs-page` (page margin on all four sides, 1600 cap, centred); map and canvas
// pages (rule 3.21) fill the content area instead.
const SHELL_SIZES = [[1920, 'xl'], [1440, 'lg'], [1024, 'md'], [600, 'sm'], [0, 'xs']];
const shellSizeOf = w => SHELL_SIZES.find(([min]) => w >= min * rootPx() / 16)[1];
// Outside pointer-down or Esc while `active` → onDismiss (ignores clicks inside `ref`).
function useShellDismiss(ref, active, onDismiss) {
  React.useEffect(() => {
    if (!active) return undefined;
    const down = e => { if (ref.current && !ref.current.contains(e.target) && !(e.target.closest && e.target.closest('.ifs-floating,.ifs-modal,[role="dialog"]'))) onDismiss(); };
    const key = e => { if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault() /* handled (A11Y M1, Dec 1) */; onDismiss(); } };
    document.addEventListener('pointerdown', down, true); document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', down, true); document.removeEventListener('keydown', key); };
  }, [active, onDismiss]);
}
// G4 (rule 9.16): a "Skip to content" link is the shell's first tab stop, shown on focus; it moves focus to <main>.
let shellUid = 0;
const SHELL_PRODUCT = 'IFS Copperleaf';
function AppShell({ navBar, sideNav, header, panel, panelMode, onPanelClose, bottom, cooper, children, height, skipLabel = 'Skip to content', title, module, product = SHELL_PRODUCT, className, style, ...rest }) {
  React.useEffect(() => {
    if (typeof document === 'undefined' || (title == null && module == null)) return undefined;
    const before = document.title;
    document.title = [title, module, product].filter(Boolean).join(' – ');
    return () => { document.title = before; };
  }, [title, module, product]);
  const ref = React.useRef(null), sideRef = React.useRef(null), panelRef = React.useRef(null);
  const mainId = React.useMemo(() => `ifs-main-${++shellUid}`, []);
  const [size, setSize] = React.useState(() => shellSizeOf(typeof window !== 'undefined' ? window.innerWidth : 1440));
  const [roomy, setRoomy] = React.useState(true); // false: a pushed panel would leave the page area under --layout-content-min
  React.useLayoutEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const read = () => {
      const w = el.getBoundingClientRect().width;
      setSize(shellSizeOf(w));
      const cs = getComputedStyle(el);
      const min = cssPx(cs.getPropertyValue('--layout-content-min'), 800);
      const nav = cssPx(cs.getPropertyValue('--layout-region-sidenav'), 240);
      const p = panelRef.current ? panelRef.current.getBoundingClientRect().width : 0;
      setRoomy(!p || w - nav - p >= min);
    };
    read();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(read) : null;
    ro && ro.observe(el);
    ro && panelRef.current && ro.observe(panelRef.current);
    return () => ro && ro.disconnect();
  }, [!!panel]);
  const narrow = size === 'xs' || size === 'sm';
  const job = panelMode || (React.isValidElement(panel) && panel.type && panel.type.panelMode) || 'push';
  const over = !!panel && job === 'over';
  const pushRail = !!panel && job === 'push' && narrow; // push panel with no room: rail + expands over
  // Side nav folds to its rail below md, and also when a pushed panel would leave the page area under 800 (Nov 19:
  // fold by available space, as Atlassian, Carbon and Material do); it can be opened again over the content.
  const navFold = !!sideNav && !narrow && !!panel && job === 'push' && !roomy;
  const navOverlay = !!sideNav && (narrow || navFold);

  // Side nav below md: AppShell owns collapse (unless controlled) so outside click / Esc can fold it back.
  const navCtl = React.isValidElement(sideNav) && sideNav.props.collapsed !== undefined;
  const [navCollapsed, setNavCollapsed] = React.useState(true);
  React.useEffect(() => { setNavCollapsed(true); }, [navOverlay]);
  let nav = sideNav;
  if (React.isValidElement(sideNav) && !navCtl && navOverlay) {
    nav = React.cloneElement(sideNav, { collapsed: navCollapsed, onCollapsedChange: v => { setNavCollapsed(v); sideNav.props.onCollapsedChange && sideNav.props.onCollapsedChange(v); } });
  }
  useShellDismiss(sideRef, navOverlay && !navCtl && !navCollapsed, React.useCallback(() => setNavCollapsed(true), []));

  // Push panel with no room: same idea, AppShell folds it back to its rail.
  const panelCtl = React.isValidElement(panel) && panel.props.expanded !== undefined;
  const [panelOpen, setPanelOpen] = React.useState(false);
  React.useEffect(() => { setPanelOpen(false); }, [pushRail]);
  let side = panel;
  if (React.isValidElement(panel) && pushRail && !panelCtl) {
    side = React.cloneElement(panel, { expanded: panelOpen, onExpandedChange: v => { setPanelOpen(v); panel.props.onExpandedChange && panel.props.onExpandedChange(v); } });
  }
  useShellDismiss(panelRef, pushRail && !panelCtl && panelOpen, React.useCallback(() => setPanelOpen(false), []));
  // Over panel: outside click / Esc → onPanelClose.
  useShellDismiss(panelRef, over && !!onPanelClose, React.useCallback(() => onPanelClose && onPanelClose(), [onPanelClose]));

  // C4 (Nov 23): floating surfaces (floating drawer, over panels, Cooper chat) sit one --layout-float-inset below the page header and
  // above the context bar. AppShell measures both and sets --float-top / --float-bottom (px from the window edges) on the
  // shell and on <html>, so surfaces rendered in a portal read them too.
  const headRef = React.useRef(null), bottomRef = React.useRef(null);
  React.useLayoutEffect(() => {
    const el = ref.current; if (!el || typeof window === 'undefined') return undefined;
    const set = () => {
      const h = headRef.current || el.querySelector('.ifs-app-shell__bar');
      const top = h ? Math.round(h.getBoundingClientRect().bottom) : 0;
      const bottomPx = bottomRef.current ? Math.round(window.innerHeight - bottomRef.current.getBoundingClientRect().top) : 0;
      for (const t of [el, document.documentElement]) { t.style.setProperty('--float-top', `${top}px`); t.style.setProperty('--float-bottom', `${Math.max(0, bottomPx)}px`); }
    };
    set();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(set) : null;
    if (ro) { ro.observe(el); headRef.current && ro.observe(headRef.current); bottomRef.current && ro.observe(bottomRef.current); }
    window.addEventListener('resize', set);
    return () => { ro && ro.disconnect(); window.removeEventListener('resize', set);
      document.documentElement.style.removeProperty('--float-top'); document.documentElement.style.removeProperty('--float-bottom'); };
  }, [!!header, !!bottom]);
  // M3: a push panel's width animates (200 open, 200 close); the map and canvas redraw once at the end (a resize event).
  const lastPanel = React.useRef(null); if (panel) lastPanel.current = side;
  const pex = IFS.useExit(!!panel, '--motion-duration-200');
  const lastJob = React.useRef(job); if (panel) lastJob.current = job;
  const pushing = lastJob.current === 'push' && !pushRail;
  const overShown = over || (pex.leaving && lastJob.current === 'over');
  const redraw = () => typeof window !== 'undefined' && window.dispatchEvent(new Event('resize'));

  return (
    <div ref={ref} data-size={size}
      className={IFS.cx('ifs-app-shell', cooper && !bottom && 'ifs-app-shell--cooper-float', navOverlay && 'ifs-app-shell--nav-overlay', pushRail && 'ifs-app-shell--panel-rail', overShown && 'ifs-app-shell--panel-over', className)}
      style={height ? { height, ...style } : style} {...rest}>
      <a className="ifs-skip-link ifs-button ifs-button--primary ifs-button--s" href={`#${mainId}`}
        onClick={e => { const m = document.getElementById(mainId); if (m) { e.preventDefault(); m.focus(); } }}><span className="ifs-button__label">{skipLabel}</span></a>
      <div className="ifs-app-shell__bar">{navBar}</div>
      {sideNav && <div ref={sideRef} className="ifs-app-shell__side">{nav}</div>}
      <div className="ifs-app-shell__main" style={sideNav ? undefined : { gridColumn: '1 / -1' }}>
        {header && <div ref={headRef} className="ifs-app-shell__header">{header}</div>}
        <div className="ifs-app-shell__body">
          <main id={mainId} tabIndex={-1} className="ifs-app-shell__content">{children}</main>
          {cooper && !bottom && (React.isValidElement(cooper) ? cooper : <IFS.CooperFloat {...(cooper === true ? {} : cooper)} />)}
          {pex.mounted && <div ref={panelRef} className={IFS.cx('ifs-app-shell__panel', pushing && 'ifs-app-shell__panel--push', pex.leaving && 'is-leaving')}
            onAnimationEnd={e => { if (e.target === e.currentTarget) redraw(); }}>{panel ? side : lastPanel.current}</div>}
        </div>
        {bottom && <div ref={bottomRef} className="ifs-app-shell__bottom">{bottom}</div>}
      </div>
    </div>
  );
}

Object.assign(IFS, {
  NavItem, NavSubtitle, Tree, SideNav, Tab, Tabs, TabPanel, Crumb, Breadcrumb, StageProgress, Step, Stepper, Pager,
  CanvasColumn, CanvasColumns, CanvasHeader, NavBarItem, NavBar, EntityHeader, PageHeader, PageTop, AppShell,
});
export { NavItem, NavSubtitle, Tree, SideNav, Tab, Tabs, TabPanel, Crumb, Breadcrumb, StageProgress, Step, Stepper, Pager, CanvasColumn, CanvasColumns, CanvasHeader, NavBarItem, NavBar, EntityHeader, PageHeader, PageTop, AppShell };
