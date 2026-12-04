import React from 'react';
import { IFS } from './registry.js';
// Patterns › Nav bar (Patterns file KmmVU2D0kqWr0dC1xXNzWw, page 243:66369, section "nav bar" 244:119940).
// 1. IFS DS components the kit lacked: explore-header (ExploreHeader), home-row-card-organism (HomeRowCard).
// 2. Pattern composites (NavBar collapses by width itself since 2.0.3): SideNavTree (the Plan L2 sidebar: a folder tree in
//    navigation-panel-organism's Content slot).

const cx = (...a) => a.filter(Boolean).join(' ');

// Controlled-or-uncontrolled value helper (local to this family).
function useNbValue(value, defaultValue, onChange) {
  const [inner, setInner] = React.useState(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const set = React.useCallback((v, ...extra) => { if (!controlled) setInner(v); onChange && onChange(v, ...extra); }, [controlled, onChange]);
  return [current, set];
}


// Figma: explore-header (key ae9026ad…; Patterns copy 12:175111) — the bar under the nav bar on the Explore map; its height follows the tallest part + 4 top and bottom, so 36 / 32 / 32.
// Left (Figma "Content right slot"): smart-search-organism (248 wide, small control height --size-control-s, "Search") + icon-button-filter (round, same height).
// Right ("container-left"): collaborators button (Button Tertiary S, users-group, "3/5") + icon-button-comment.
// Props: search = SmartSearch props (placeholder, onSubmit, suggestions…), onFilter, filtersApplied (filter dot),
// collaborators (label, default "3/5"; null hides), onCollaborators, onComments, hasNewComments, children (extra left content),
// actions (node: replaces the right side).
function ExploreHeader({ search = {}, onFilter, filtersApplied, collaborators = '3/5', onCollaborators, onComments, hasNewComments,
  children, actions, className, ...rest }) {
  return (
    <div className={cx('ifs-explore-header', className)} {...rest}>
      <div className="ifs-explore-header__bar">
      <div className="ifs-explore-header__search">
        <IFS.SmartSearch width={248} size="s" placeholder="Search" keyshortcut="/" {...search} />
        <IFS.FilterButton shape="round" hasNew={filtersApplied} onClick={onFilter} />
      </div>
      {children != null && <div className="ifs-explore-header__left">{children}</div>}
      <div className="ifs-explore-header__right">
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

// Figma: home-row-card-organism (key c497ce96…; Patterns copy 244:117301). One ranked item on the Command (home) list.
// Type=Primary (132 tall at every density: the top item; copper→white gradient stroke, metrics under the text, media on the right) |
// Secondary (80 tall at every density: metrics in their own columns). State Default | Hover | Loading | Focus.
// Props: type primary|secondary, rank (counter-atom S), title, badge (label → badge-atom White S), description,
// metrics [{ value, label }] (show-metric; Figma shows two: CPV and V/C), liveAlert = MapPinDefect props (show-live-alert),
// collaboration = Avatar props (show-collaboration), media (node: primary right side, e.g. a map), onOpen (card + arrow button),
// openLabel (arrow name, default "Open"), loading, state hover|focus (forced, gallery).
function HomeRowCard({ type = 'secondary', rank, title, badge, description, metrics = [], liveAlert, collaboration, media, onOpen,
  openLabel = 'Open', loading, state, className, ...rest }) {
  const primary = type === 'primary';
  const interactive = !!onOpen && !loading;
  const S = IFS.Skeleton;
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
  const arrow = (onOpen || loading) ? <IFS.IconButton icon="arrow-right" type="secondary" size="s" label={openLabel} disabled={loading}
    onClick={e => { e.stopPropagation(); onOpen && onOpen(); }} tabIndex={interactive ? -1 : undefined} aria-hidden={interactive ? 'true' : undefined} /> : null;

  return (
    <div className={cx('ifs-home-row-card', `ifs-home-row-card--${primary ? 'primary' : 'secondary'}`, loading && 'ifs-home-row-card--loading ifs-sk', className)}
      data-state={state} aria-busy={loading || undefined} {...rest}>
      {/* A11Y M4 (Nov 26): the card's open action is one real button stretched over the card; the avatar, live-alert pin and arrow
          are its siblings, so no control sits inside another */}
      {interactive && <button type="button" className="ifs-home-row-card__open" aria-label={`${rank != null ? `${rank}. ` : ''}${title}`} onClick={() => onOpen()} />}
      <div className="ifs-home-row-card__rank">{rank != null && <IFS.Counter size="s">{loading ? '' : rank}</IFS.Counter>}</div>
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

// Pattern: SideNavTree — navigation-panel-organism (sidebar-organism View=Expanded/Collapsed) whose Content slot holds a
// folder tree, as the Plan stage draws it (Patterns 244:120655). Same shell as IFS.SideNav (title H4 in sentence case + collapse).
// Tree row: 32px, padding 8/8/8/4, caret (folders) + chat-folder 16 + Body/M/medium label; children indent 18px with a
// hairline guide. The open path (folders above the current row) gets a --color-border-soft outline; the current row also the
// --color-state-selected fill and the 1 px --color-border-strong start-edge line (Q1; hover --color-state-hover, pressed --color-state-pressed; rule 7.1). Sections (e.g. "Ad hoc plans") = NavSubtitle + flat rows.
// Props: title, tree [{ id, label, folder (default: has children), children: [...] }], sections [{ label, action, items: [{ id, label }] }],
// value / defaultValue / onSelect(id, item), expanded / defaultExpanded (ids) / onExpandedChange,
// collapsed / defaultCollapsed / onCollapsedChange.
function SideNavTree({ title, tree = [], sections = [], value, defaultValue, onSelect, expanded, defaultExpanded = [], onExpandedChange,
  collapsed, defaultCollapsed = false, onCollapsedChange, className, ...rest }) {
  const [current, setCurrent] = useNbValue(value, defaultValue, onSelect);
  const [open, setOpen] = useNbValue(expanded, defaultExpanded, onExpandedChange);
  const [isCollapsed, setCollapsed] = useNbValue(collapsed, defaultCollapsed, onCollapsedChange);
  const openSet = new Set(open || []);
  // ids of folders above the current row
  const path = React.useMemo(() => {
    const find = (nodes, trail) => {
      for (const n of nodes) {
        if (n.id === current) return trail;
        if (n.children) { const r = find(n.children, [...trail, n.id]); if (r) return r; }
      }
      return null;
    };
    return new Set(find(tree, []) || []);
  }, [tree, current]);
  const toggle = id => { const s = new Set(openSet); s.has(id) ? s.delete(id) : s.add(id); setOpen([...s]); };

  const row = (n, depth) => {
    const kids = n.children || [];
    const isFolder = n.folder !== undefined ? n.folder : kids.length > 0;
    const isOpen = openSet.has(n.id);
    const sel = n.id === current;
    return (
      <li key={n.id} className="ifs-nav-tree__node">
        <button type="button" className={cx('ifs-nav-tree__row', sel && 'is-current', path.has(n.id) && 'is-path')}
          aria-current={sel ? 'page' : undefined} aria-expanded={kids.length ? isOpen : undefined}
          onClick={() => { setCurrent(n.id, n); if (kids.length && !isOpen) toggle(n.id); }}>
          {isFolder && (kids.length
            ? <span className="ifs-nav-tree__caret" role="presentation" onClick={e => { e.stopPropagation(); toggle(n.id); }}>
                <IFS.Icon name={isOpen ? 'arrow-caret-down-filled' : 'arrow-caret-right-filled'} size={16} /></span>
            : <span className="ifs-nav-tree__caret" />)}
          {isFolder && <IFS.Icon name="chat-folder" size={16} />}
          <span className="ifs-nav-tree__label" title={n.label}>{n.label}</span>
        </button>
        {kids.length > 0 && isOpen && <ul className="ifs-nav-tree__children">{kids.map(c => row(c, depth + 1))}</ul>}
      </li>
    );
  };
  return (
    <IFS.SideNav title={title} collapsed={isCollapsed} onCollapsedChange={setCollapsed} className={cx('ifs-nav-tree', className)} {...rest}>
      <ul className="ifs-nav-tree__list">{tree.map(n => row(n, 0))}</ul>
      {sections.map((s, i) => (
        <div key={s.label || i} className="ifs-nav-tree__section">
          <IFS.NavSubtitle action={s.action}>{s.label}</IFS.NavSubtitle>
          <ul className="ifs-nav-tree__list">{(s.items || []).map(n => row(n, 0))}</ul>
        </div>
      ))}
    </IFS.SideNav>
  );
}

Object.assign(IFS, { ExploreHeader, HomeRowCard, SideNavTree });
export { ExploreHeader, HomeRowCard, SideNavTree };
