import React from 'react';
import { IFS } from './registry.js';
// Patterns › Nav bar (Patterns file KmmVU2D0kqWr0dC1xXNzWw, page 243:66369, section "nav bar" 244:119940).
// 1. IFS DS components the kit lacked: explore-header (ExploreHeader), home-row-card-organism (HomeRowCard).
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

// SideNavTree: deprecated until 3.0 (A8, owner Dec 9; warns once): a SideNav holding a Tree with folder icons. Use
// <IFS.SideNav icons size="s" items={[...tree, { type: 'section', label, action, items }]} />, or IFS.Tree on its own.
// Props as before: title, tree, sections, value / defaultValue / onSelect, expanded / defaultExpanded / onExpandedChange, collapsed / defaultCollapsed / onCollapsedChange.
let sideNavTreeWarned = false;
function SideNavTree({ tree = [], sections = [], ...rest }) {
  if (!sideNavTreeWarned && typeof console !== 'undefined') { sideNavTreeWarned = true; console.warn('[IFS] SideNavTree is deprecated (2.0.12, until 3.0): use IFS.SideNav with icons size="s" (its rows are an IFS.Tree), or IFS.Tree on its own.'); }
  return <IFS.SideNav icons size="s" items={[...tree, ...sections.map(sec => ({ ...sec, type: 'section' }))]} {...rest} />;
}

Object.assign(IFS, { ExploreHeader, HomeRowCard, SideNavTree });
export { ExploreHeader, HomeRowCard, SideNavTree };
