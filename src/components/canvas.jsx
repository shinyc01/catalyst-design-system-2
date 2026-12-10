import React from 'react';
import { IFS } from './registry.js';
// A size token in px (rem tokens follow the user's text size), read from the CSS like IFS.motionMs; fallback before the stylesheet loads.
function canvasSizePx(token, fallback) {
  if (typeof document === 'undefined' || typeof getComputedStyle === 'undefined') return fallback;
  const cs = getComputedStyle(document.documentElement), v = cs.getPropertyValue(token).trim(), n = parseFloat(v);
  return !Number.isFinite(n) ? fallback : /rem$/.test(v) ? n * parseFloat(cs.fontSize) : n;
}
// Canvas family: the map / node-graph views (Value Framework, Explore map).
// Figma pages: Action (1399:9453), Data Display (3501:10172), Surfaces (1399:13914),
// Data Visualisation (3487:19894), Patterns › Map (1399:13911).

// Uncontrolled-or-controlled value helper (same contract as the other families).
function useCanvasValue(value, defaultValue, onChange) {
  const [inner, setInner] = React.useState(defaultValue);
  const controlled = value !== undefined;
  const v = controlled ? value : inner;
  const set = React.useCallback((next, ...rest) => {
    if (!controlled) setInner(next);
    if (onChange) onChange(next, ...rest);
  }, [controlled, onChange]);
  return [v, set];
}

/* ------------------------------------------------------------------------------------------ */
// Figma: value-map-button (2590:20612)
// Floating vertical overlay on the Value Framework canvas: plain buttons in a box (Q4, decided Dec 1). Fit = view command (zoom to show
// all); Expand all / Collapse all = structure commands on the whole tree. They are commands, not modes: no selected or pressed state and no
// aria-pressed (after a pan or a node expand, an "on" button would be a wrong value), and not a segmented control. The map's pick-one
// selection tools (MapToolbar lasso / select area) keep their on state.
// Props: type shape|input (Figma Type=Shape: Collapse + Expand + Fit; Type=Input: Fit only), onFit, onExpand, onCollapse.
// Fit = button Ghost size M (32) in a fixed 32x32 frame. Deprecated (2.0.8, until 3.0): selected, defaultSelected and onSelect are ignored
// (Figma's Selected variant is no longer drawn).
function ValueMapButton({ type = 'shape', selected, defaultSelected, onSelect, onFit, onExpand, onCollapse, className, ...rest }) {
  return (
    <div role="group" aria-label="Map view" className={IFS.cx('ifs-map-cluster', className)} {...rest}>
      {type === 'shape' && <>
        <IFS.IconButton size="m" icon="node" label="Collapse all" onClick={onCollapse} />
        <IFS.IconButton size="m" icon="ecosystem" label="Expand all" onClick={onExpand} />
      </>}
      <IFS.Button type="ghost" size="m" className={IFS.cx('ifs-map-cluster__fit', type === 'shape' && 'ifs-map-cluster__fit--idle')} onClick={onFit}>Fit</IFS.Button>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */
// Figma: explore-map-button (7404:34866) = map-tool-bar-organism, a stack of
// explore-map-button-base (7404:34867) clusters. Canvas note: "Floating vertical overlay on the map canvas.
// A stack of clusters (rounded surfaces with border + shadow); hairline dividers separate action families
// inside a cluster, gaps separate clusters."
// MapToolbar: children = MapToolCluster elements; with no children it renders the Figma default
// (zoom in/out · lasso, select area | layers, map settings) and calls onAction(id).
// MapToolCluster: children = MapToolButton / MapToolDivider. MapToolDivider: hairline between action families.
// MapToolButton: icon, label (accessible name + tooltip), active (pressed state, aria-pressed), onClick; haspopup ("dialog" | "menu") +
// expanded for a tool that opens a panel or menu (AC-A2: the Dec 7 open look shows while it is open); disabled + disabledReason (AC-5).
// MapToolbar keyboard (AC-13, Figma refresh Dec 9; WAI-ARIA toolbar, as ToolGroup): one tab stop for the whole stack; ↑ / ↓ move across
// every cluster, Home / End jump to the first / last tool. Custom children get the same keys.
// MapToolbar props: tool / defaultTool / onToolChange (lasso | area), onAction(id), zoomInDisabled / zoomOutDisabled (AC-14: at the zoom
// limit; true or a reason string: the button stays focusable and its tooltip says why; default reason "Zoomed in all the way" /
// "Zoomed out all the way"), openPanel ("layers" | "settings" | null: the tool whose panel is open, AC-A2).
function MapToolButton({ icon, label, active, haspopup, expanded, className, ...rest }) {
  return <IFS.IconButton size="m" icon={icon} label={label} state={active ? 'pressed' : undefined} aria-pressed={active == null ? undefined : !!active}
    aria-haspopup={haspopup} aria-expanded={haspopup ? !!expanded : undefined}
    className={IFS.cx('ifs-map-tool', className)} {...rest} />;
}
function MapToolDivider() { return <span className="ifs-map-cluster__divider" role="separator" />; }
function MapToolCluster({ children, label, className, ...rest }) {
  return <div role="group" aria-label={label} className={IFS.cx('ifs-map-cluster', className)} {...rest}>{children}</div>;
}
const MAP_ZOOM_REASON = { in: 'Zoomed in all the way', out: 'Zoomed out all the way' };
function MapToolbar({ children, tool, defaultTool = null, onToolChange, onAction, zoomInDisabled, zoomOutDisabled, openPanel = null, className, onKeyDown, onFocus, ...rest }) {
  const [t, setT] = useCanvasValue(tool, defaultTool, onToolChange);
  const ref = React.useRef(null);
  const keys = IFS.useToolbarKeys(ref, true, { orientation: 'vertical' });
  const act = id => () => onAction && onAction(id);
  const pick = id => () => setT(t === id ? null : id);
  const zoomOff = (v, dir) => (v ? { disabled: true, disabledReason: typeof v === 'string' ? v : MAP_ZOOM_REASON[dir] } : {});
  return (
    <div ref={ref} role="toolbar" aria-orientation="vertical" aria-label="Map tools" className={IFS.cx('ifs-map-toolbar', className)}
      onKeyDown={e => { keys.onKeyDown(e); onKeyDown && onKeyDown(e); }} onFocus={e => { keys.onFocus(e); onFocus && onFocus(e); }} {...rest}>
      {children || <>
        <MapToolCluster label="Zoom">
          <MapToolButton icon="system-plus" label="Zoom in" onClick={act('zoom-in')} {...zoomOff(zoomInDisabled, 'in')} />
          <MapToolDivider />
          <MapToolButton icon="system-minus" label="Zoom out" onClick={act('zoom-out')} {...zoomOff(zoomOutDisabled, 'out')} />
        </MapToolCluster>
        <MapToolCluster label="Selection and layers">
          <MapToolButton icon="map-tool-bar-lasso" label="Lasso select" active={t === 'lasso'} onClick={pick('lasso')} />
          <MapToolButton icon="map-tool-bar-select-area" label="Select area" active={t === 'area'} onClick={pick('area')} />
          <MapToolDivider />
          <MapToolButton icon="map-layers" label="Layers" haspopup="dialog" expanded={openPanel === 'layers'} onClick={act('layers')} />
          <MapToolButton icon="map-settings-tool" label="Map settings" haspopup="dialog" expanded={openPanel === 'settings'} onClick={act('settings')} />
        </MapToolCluster>
      </>}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */
// ToolGroup (3-C, owner Dec 8; no Figma set yet): a group of tools, ghost IconButtons size M in one box, vertical (default) or horizontal.
// mode "actions" (default): plain buttons, no selected state (zoom, layers). mode "single": pick one, one tool stays on (aria-pressed;
// clicking the on tool keeps it on): the on tool renders state="pressed" + aria-pressed so it takes the shared tool-on look (1-I1, button.css).
// The box is the kit map cluster look (soft line, shadow, blur, 2 padding); on a map it takes --map-glass (3-C2 + 3-C3, owner Dec 8: the Nov 25
// rule G3, foundations/layout.css). SegmentedControl stays for switching a view; ToolGroup is for tools.
// Keyboard (WAI-ARIA toolbar): one tab stop; arrow keys along the group (↑ / ↓ vertical, ← / → horizontal, mirrored in RTL), Home / End.
// Hover, press, focus and the tooltip are every icon button's.
// Props: items = [{ value, icon, label (accessible name + tooltip), disabled, onClick }], mode actions|single, value / defaultValue / onChange(value, item)
// (single), orientation vertical|horizontal, label (the toolbar's accessible name).
function ToolGroup({ items = [], mode = 'actions', value, defaultValue = null, onChange, orientation = 'vertical', label, className, ...rest }) {
  const [v, setV] = useCanvasValue(value, defaultValue, onChange);
  const boxRef = React.useRef(null);
  const single = mode === 'single';
  const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter(i => i >= 0);
  const onIdx = single ? items.findIndex(it => it.value === v && !it.disabled) : -1;
  const [focusIdx, setFocusIdx] = React.useState(null);
  const stop = focusIdx != null && enabled.includes(focusIdx) ? focusIdx : onIdx >= 0 ? onIdx : enabled[0];
  const onKeyDown = e => {
    const rtl = orientation === 'horizontal' && e.currentTarget.matches(':dir(rtl)');
    const keys = orientation === 'vertical' ? { ArrowDown: 1, ArrowUp: -1 } : { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 };
    const at = enabled.indexOf(stop);
    let next = null;
    if (keys[e.key]) next = enabled[(at + keys[e.key] + enabled.length) % enabled.length];
    else if (e.key === 'Home') next = enabled[0];
    else if (e.key === 'End') next = enabled[enabled.length - 1];
    if (next == null) return;
    e.preventDefault(); setFocusIdx(next); const b = boxRef.current && boxRef.current.children[next]; b && b.focus();
  };
  return (
    <div ref={boxRef} role="toolbar" aria-label={label} aria-orientation={orientation} onKeyDown={onKeyDown}
      className={IFS.cx('ifs-map-cluster', 'ifs-tool-group', `ifs-tool-group--${orientation}`, className)} {...rest}>
      {items.map((it, i) => {
        const on = single && it.value === v;
        return <IFS.IconButton key={it.value != null ? String(it.value) : i} type="ghost" size="m" icon={it.icon} label={it.label}
          disabled={it.disabled} tabIndex={i === stop ? 0 : -1} state={on ? 'pressed' : undefined} aria-pressed={single ? on : undefined}
          onFocus={() => setFocusIdx(i)}
          onClick={e => { if (single && !on) setV(it.value, it); if (it.onClick) it.onClick(e, it); }} />;
      })}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */
// Figma: node-button (1851:191153)
// Contextual menu shown on hover over a framework node; the action depends on the node
// (collapsed → Expand, expanded → Collapse). Acts on that node only — not for global toolbar actions.
// Props: type expand|collapse|isolate-path|submodel (Figma Type; Submodel = Isolate path + Open formula),
// actions = [{ id, icon, label }] to override the preset, onAction(id), label (the menu's accessible name, default "Node actions").
// Keyboard (AC-16, Figma refresh Dec 9; rule 9.7 menu pattern): one tab stop; ↑ / ↓ move between the actions, Home / End jump to the
// first / last, Enter or Space runs one. Shown from NodeCard `hoverActions` (AC-15); onEscape is called on Esc.
const NODE_ACTIONS = {
  expand: [{ id: 'expand', icon: 'ecosystem', label: 'Expand' }],
  collapse: [{ id: 'collapse', icon: 'node', label: 'Collapse' }],
  'isolate-path': [{ id: 'isolate-path', icon: 'isolate-path', label: 'Isolate path' }],
  submodel: [{ id: 'isolate-path', icon: 'isolate-path', label: 'Isolate path' }, { id: 'open-formula', icon: 'formula', label: 'Open formula' }],
};
function NodeHoverActions({ type = 'expand', actions, onAction, onEscape, label = 'Node actions', className, onKeyDown, onFocus, ...rest }) {
  const list = actions || NODE_ACTIONS[type] || [];
  const ref = React.useRef(null);
  const keys = IFS.useToolbarKeys(ref, true, { orientation: 'vertical' });
  return (
    <div ref={ref} role="menu" aria-label={label} className={IFS.cx('ifs-node-actions', className)}
      onKeyDown={e => { if (e.key === 'Escape' && onEscape) { e.preventDefault(); e.stopPropagation(); onEscape(e); return; } keys.onKeyDown(e); onKeyDown && onKeyDown(e); }}
      onFocus={e => { keys.onFocus(e); onFocus && onFocus(e); }} {...rest}>
      {list.map((a, i) => <React.Fragment key={a.id || i}>
        {i > 0 && <span className="ifs-node-actions__line" role="separator" />}
        <button type="button" role="menuitem" className="ifs-node-actions__item" onClick={e => { if (a.onClick) a.onClick(e); if (onAction) onAction(a.id, e); }}>
          <span className="ifs-node-actions__icon"><IFS.Icon name={a.icon} size={16} /></span>
          <span className="ifs-node-actions__label">{a.label}</span>
        </button>
      </React.Fragment>)}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */
// Figma: add-node-button (2879:7311)
// Creates a new (grey, provisional) subnode on the framework canvas; confirmed via its check icon.
// Click → typing state (Figma Pressed/Typing): Enter or ✓ confirms, Esc or ✕ cancels.
// Props: onAdd(name), onCancel, placeholder (none by default; an example name only, rule 8.46), disabled, disabledReason (AC-18, rule 9.10:
// with `disabled` it stays focusable, aria-disabled, the tooltip says why and the reason is its description; with no disabledReason it
// warns once per page, AC-U6, owner Dec 10, as Button), editing / defaultEditing /
// onEditingChange, state hover|pressed|typing (forced, gallery), label (accessible name, default "Add node").
// AC-17 (Figma refresh Dec 9): after confirm or cancel, focus goes back to the Add node button when it was in the field.
function AddNodeButton({ onAdd, onCancel, placeholder, disabled, disabledReason, editing, defaultEditing = false, onEditingChange,
  state, label = 'Add node', defaultValue = '', className, ...rest }) {
  const forcedTyping = state === 'pressed' || state === 'typing';
  const [open, setOpen] = useCanvasValue(editing, defaultEditing || forcedTyping, onEditingChange);
  const [text, setText] = React.useState(state === 'typing' && !defaultValue ? 'node name' : defaultValue);
  const input = React.useRef(null), btn = React.useRef(null), back = React.useRef(false);
  const rid = 'ifs-dr-' + React.useId().replace(/:/g, '');
  React.useEffect(() => { if (open && !state && input.current) input.current.focus(); }, [open, state]);
  React.useEffect(() => { if (!open && back.current) { back.current = false; btn.current && btn.current.focus(); } }, [open]);
  const wasIn = () => { const box = input.current && input.current.parentElement; back.current = !!box && box.contains(document.activeElement); };
  const close = () => { wasIn(); setOpen(false); setText(''); if (onCancel) onCancel(); };
  const confirm = () => { const v = text.trim(); if (!v) return; wasIn(); if (onAdd) onAdd(v); setOpen(false); setText(''); };
  if (IFS.warnNoReason) IFS.warnNoReason('AddNodeButton', disabled, disabledReason, label);
  const soft = disabled && disabledReason;
  if (open && !disabled) return (
    <div className={IFS.cx('ifs-add-node', 'ifs-add-node--typing', className)} {...rest}>
      <input ref={input} className="ifs-add-node__input" value={text} placeholder={placeholder} aria-label={label}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter') confirm(); if (e.key === 'Escape') { e.preventDefault() /* A11Y M1 */; close(); } }} />
      <span className="ifs-add-node__stack">
        <IFS.IconButton icon="system-close" label="Cancel" type="ghost" size="s" onClick={close} />
        <IFS.IconButton icon="system-check" label="Confirm" type="ghost" size="s" disabled={!text.trim()} disabledReason={false} /* AC-U6: an empty name, rule 9.10 */ onClick={confirm} />
      </span>
    </div>
  );
  return (
    <>
      <button ref={btn} type="button" aria-label={label} disabled={soft ? undefined : disabled} aria-disabled={soft ? true : undefined} data-state={state}
        className={IFS.cx('ifs-add-node', className)} onClick={soft ? e => e.preventDefault() : () => setOpen(true)} {...rest}
        aria-describedby={soft ? rid : rest['aria-describedby']}>
        <IFS.Icon name="system-plus" size={16} />
        {soft && <span id={rid} hidden>{disabledReason}</span>}
      </button>
      {soft && IFS.Tooltip && <IFS.Tooltip anchor={btn} content={disabledReason} type="bottom" arrow="center" describe={false} />}
    </>
  );
}

/* ------------------------------------------------------------------------------------------ */
// Figma: node-card (1440:4401) — the node on the framework/map canvas.
// Props:
//   type strategic-objective|value-model|enterprise-goal|value-framework|measure (solid colour nodes),
//        subnode|document|user (neutral), skeleton (loading)  — Figma Type.
//   title, caption (show-caption-bottom), badge = label text (show-badge-top), counter (show-counter),
//   stackIcons (show-stack-icons: the hover icons — drag handle, and open/delete on Document/User; default true),
//   user = { name, role, initials } for type=user (badge defaults to "Manager"-style role label).
//   Interactive (real): selected/defaultSelected/onSelectedChange (click), draggable (HTML5 drag, onDragStart),
//   checkbox + checked/defaultChecked/onCheckedChange (Figma Checkbox), editing + onRename(title)/onCancelEdit (Figma Edit),
//   cooper (Cooper ring), outOfFocus (dimmed), disabled, loading (= Skeleton).
//   state hover|drag|select|cooper|focus|cooper-drag|out-of-focus|disabled|checkbox|edit|loading forces a Figma State (gallery).
//   hoverActions (AC-15, Figma refresh Dec 9): the node's action menu (NodeHoverActions) beside the card: a type ("expand", "collapse",
//   "isolate-path", "submodel") or NodeHoverActions props ({ type, actions, onAction }). It shows while the pointer is on the node or the
//   menu and while focus is inside the card, stays through a short grace (--motion-duration-100, rule 14.11) so the pointer can cross the
//   gap, and closes on Esc (focus back to the node) and when the pointer and focus leave.
//   CD-6 (Figma refresh Dec 9): the node's name is "{type}, {title}" (e.g. "Strategic objective, Grid reliability"), with or without a badge.
//   CD-7: with draggable, onMove or onMoveEnd the drag handle is a button ("Move {title}"): Space picks the node up, arrows move it one
//   --size-24 step, Space drops, Esc cancels, each step announced (IFS.useCardMove); onMove({ col, row }), onMoveEnd({ col, row, cancelled }).
//   CD-8: state "pressed" (and :active) on a solid node keeps the type fill and steps the edge up to --color-border.
const NODE_SOLID = ['strategic-objective', 'value-model', 'enterprise-goal', 'value-framework', 'measure'];
const NODE_TYPE_LABEL = { 'strategic-objective': 'Strategic objective', 'value-model': 'Value model', 'enterprise-goal': 'Enterprise goal',
  'value-framework': 'Value framework', measure: 'Measure', subnode: 'Subnode', document: 'Document', user: 'Person' };
function NodeCard({ type = 'strategic-objective', state, title = '{card-title}', caption, badge, counter, stackIcons = true, user,
  selected, defaultSelected = false, onSelectedChange, checkbox, checked, defaultChecked = true, onCheckedChange,
  editing, onRename, onCancelEdit, cooper, outOfFocus, disabled, loading, draggable, onDragStart, onDragEnd,
  onOpen, onDelete, onClick, hoverActions, onMove, onMoveEnd, className, style, ...rest }) {
  const [sel, setSel] = useCanvasValue(selected, defaultSelected, onSelectedChange);
  const gripRef = React.useRef(null);
  const movable = !!(draggable || onMove || onMoveEnd) && !disabled && !editing;
  const nodeName = type === 'user' ? (user && user.name) || title : title;
  const mv = IFS.useCardMove(gripRef, { enabled: movable, title: nodeName, onMove, onMoveEnd, fallback: 'Node', who: 'NodeCard' });
  const [dragging, setDragging] = React.useState(false);
  const [menuHover, setMenuHover] = React.useState(false), [menuFocus, setMenuFocus] = React.useState(false), [menuOff, setMenuOff] = React.useState(false);
  const menuTimer = React.useRef(), mainRef = React.useRef(null);
  React.useEffect(() => () => clearTimeout(menuTimer.current), []);
  const [draft, setDraft] = React.useState(title);
  React.useEffect(() => { setDraft(title); }, [title, editing]);
  if (type === 'skeleton' || loading || state === 'loading') return <div role="img" aria-busy="true" aria-label="Loading node" className={IFS.cx('ifs-node-card', 'ifs-node-card--skeleton', 'ifs-sk', className)} style={style} />;

  const st = state;
  const isEdit = editing || st === 'edit';
  const isCheck = checkbox || st === 'checkbox';
  const isDis = disabled || st === 'disabled';
  const isOut = outOfFocus || st === 'out-of-focus';
  const isDrag = dragging || st === 'drag' || st === 'cooper-drag';
  const isCooper = cooper || st === 'cooper' || st === 'cooper-drag';
  const isSel = (sel && !isCooper) || st === 'select';
  const solid = NODE_SOLID.includes(type);
  const ring = isCooper ? 'cooper' : isSel ? 'select' : st === 'focus' ? 'focus' : null;
  const forcedHover = st === 'hover' || st === 'drag' || st === 'cooper-drag';
  const actions = stackIcons && !isEdit && !isDis;
  const menuOpen = !!hoverActions && !isEdit && !isDis && !menuOff && (menuHover || menuFocus);
  const menuProps = typeof hoverActions === 'string' ? { type: hoverActions } : hoverActions || {};
  const hoverOn = hoverActions ? {
    onMouseEnter: e => { clearTimeout(menuTimer.current); setMenuOff(false); setMenuHover(true); rest.onMouseEnter && rest.onMouseEnter(e); },
    onMouseLeave: e => { clearTimeout(menuTimer.current); menuTimer.current = setTimeout(() => setMenuHover(false), IFS.motionMs('--motion-duration-100', 100)); rest.onMouseLeave && rest.onMouseLeave(e); },
    onFocus: e => { if (!e.currentTarget.contains(e.relatedTarget)) setMenuOff(false); setMenuFocus(true); rest.onFocus && rest.onFocus(e); },
    onBlur: e => { if (!e.currentTarget.contains(e.relatedTarget)) setMenuFocus(false); rest.onBlur && rest.onBlur(e); },
  } : {};

  const body = type === 'user' ? (
    <div className="ifs-node-card__text">
      <div className="ifs-node-card__top">{badge !== null && <IFS.Badge color="white" size="s">{badge || 'Manager'}</IFS.Badge>}
        {counter != null && <span className="ifs-node-card__counter">{counter}</span>}</div>
      <div className="ifs-node-card__person">
        <IFS.Avatar size="s" type="blue" initials={user && user.initials} name={user && user.name} />
        <div className="ifs-node-card__lines">
          {isEdit ? <NodeTitleInput focus={!!editing} value={draft} onChange={setDraft} onCommit={() => onRename && onRename(draft)} onCancel={onCancelEdit} />
            : <span className="ifs-node-card__title">{(user && user.name) || title}</span>}
          <span className="ifs-node-card__role">{(user && user.role) || caption}</span>
        </div>
      </div>
    </div>
  ) : (
    <div className="ifs-node-card__text">
      {type !== 'document' && badge != null && <IFS.Badge color="white" size="s">{badge}</IFS.Badge>}
      <div className="ifs-node-card__lines">
        {isEdit ? <NodeTitleInput focus={!!editing} value={draft} onChange={setDraft} onCommit={() => onRename && onRename(draft)} onCancel={onCancelEdit} />
          : <span className="ifs-node-card__title">{title}</span>}
        {caption != null && <span className="ifs-node-card__caption">{caption}</span>}
      </div>
    </div>
  );

  return (
    // A11Y M4 (final audit): the card's main action (select) is one real toggle button stretched over the card; Open, Delete, the checkbox
    // and the edit buttons are its siblings, so no interactive element sits inside another
    <div data-state={forcedHover ? 'hover' : st === 'focus' ? 'focus' : st === 'pressed' ? 'pressed' : undefined} aria-disabled={isDis || undefined}
      draggable={draggable && !isDis && !isEdit ? true : undefined}
      onDragStart={e => { setDragging(true); if (onDragStart) onDragStart(e); }}
      onDragEnd={e => { setDragging(false); if (onDragEnd) onDragEnd(e); }}
      className={IFS.cx('ifs-node-card', `ifs-node-card--${type}`, solid && 'ifs-node-card--solid',
        ring && `ifs-node-card--ring-${ring}`, isDrag && 'ifs-node-card--drag', isDis && 'ifs-node-card--disabled',
        isOut && 'ifs-node-card--out', isCheck && 'ifs-node-card--checkbox', isEdit && 'ifs-node-card--edit', mv.picked && 'ifs-node-card--drag', className)}
      style={mv.style ? { ...style, ...mv.style } : style} {...rest} {...hoverOn}>
      {!isEdit && <button ref={mainRef} type="button" className="ifs-node-card__main" aria-pressed={!!isSel} disabled={isDis || undefined}
        aria-label={typeof nodeName === 'string' ? `${NODE_TYPE_LABEL[type] || type}, ${nodeName}` : nodeName}
        onClick={e => { if (isDis || isEdit) return; if (onClick) onClick(e); setSel(!sel, e); }} />}
      {isCheck && <span onClick={e => e.stopPropagation()} className="ifs-node-card__check">
        <IFS.Checkbox checked={checked} defaultChecked={defaultChecked} onChange={onCheckedChange} aria-label={`Select ${title}`} /></span>}
      {type === 'document' && <span className="ifs-node-card__doc"><IFS.Icon name="system-file" size={16} /></span>}
      {body}
      {type !== 'user' && counter != null && <span className="ifs-node-card__side"><span className="ifs-node-card__counter">{counter}</span></span>}
      {isEdit && <span className="ifs-node-card__side ifs-node-card__icons ifs-node-card__icons--edit">
        <IFS.IconButton icon="system-close" type="ghost" size="s" label="Cancel" onClick={e => { e.stopPropagation(); if (onCancelEdit) onCancelEdit(); }} />
        <IFS.IconButton icon="system-check" type="ghost" size="s" label="Save" onClick={e => { e.stopPropagation(); if (onRename) onRename(draft); }} />
      </span>}
      {actions && (type === 'document' || type === 'user') && <span className="ifs-node-card__side ifs-node-card__icons ifs-node-card__hover">
        <IFS.IconButton icon="chat-external-link" type="ghost" size="s" label="Open" onClick={e => { e.stopPropagation(); if (onOpen) onOpen(e); }} />
        {type === 'document' && <IFS.IconButton icon="system-trash-delete" type="ghost" size="s" label="Delete" onClick={e => { e.stopPropagation(); if (onDelete) onDelete(e); }} />}
      </span>}
      {actions && (movable
        ? <button ref={gripRef} type="button" className="ifs-node-card__side ifs-node-card__hover ifs-node-card__grip" aria-label={`Move ${typeof nodeName === 'string' ? nodeName : 'node'}`}
            aria-pressed={mv.picked} onKeyDown={mv.onKeyDown} onClick={e => e.stopPropagation()}><IFS.Icon name="system-drag-and-drop" size={16} /></button>
        : <span className="ifs-node-card__side ifs-node-card__hover ifs-node-card__grip" aria-hidden="true"><IFS.Icon name="system-drag-and-drop" size={16} /></span>)}
      {menuOpen && <NodeHoverActions {...menuProps} className={IFS.cx('ifs-node-card__menu', menuProps.className)}
        onEscape={() => { setMenuOff(true); mainRef.current && mainRef.current.focus(); }} />}
    </div>
  );
}
function NodeTitleInput({ value, onChange, onCommit, onCancel, focus }) {
  return <input className="ifs-node-card__input" value={value} autoFocus={focus} aria-label="Node name"
    onClick={e => e.stopPropagation()} onChange={e => onChange(e.target.value)}
    onKeyDown={e => { e.stopPropagation(); if (e.key === 'Enter') onCommit(); if (e.key === 'Escape' && onCancel) onCancel(); }} />;
}

/* ------------------------------------------------------------------------------------------ */
// Figma: sidebar-node-card (2667:6608) — a node in a side list, dragged onto the canvas. A specific component (Figma lists it under
// Specific, "use this"; CD-19, Dec 10).
// Props: title, description, cooper (Cooper ring), dragData (string put on dataTransfer as text/plain),
// onDragStart/onDragEnd, state hover|drag|focus|cooper-hover|cooper-drag (forced, gallery).
// onAdd (CD-9, Figma refresh Dec 9): the way without dragging: Enter, Space or a click places the node (the screen decides where) and
// "{title} added to the canvas" is announced; addedMessage overrides the words (null = none, when the screen announces it).
function SidebarNodeCard({ title = '{card-title}', description, cooper, dragData, state, onDragStart, onDragEnd, onAdd, addedMessage, onClick, onKeyDown, className, ...rest }) {
  const [dragging, setDragging] = React.useState(false);
  const isDrag = dragging || state === 'drag' || state === 'cooper-drag';
  const isCooper = cooper || state === 'cooper-hover' || state === 'cooper-drag';
  return (
    <div role="button" tabIndex={0} draggable aria-roledescription="draggable node"
      onClick={onAdd ? e => { onAdd(e); const m = addedMessage !== undefined ? addedMessage : typeof title === 'string' ? `${title} added to the canvas` : null; if (m && IFS.announce) IFS.announce(m); if (onClick) onClick(e); } : onClick}
      onKeyDown={onAdd ? e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.click(); } if (onKeyDown) onKeyDown(e); } : onKeyDown}
      data-state={state === 'hover' || state === 'cooper-hover' ? 'hover' : state === 'focus' ? 'focus' : undefined}
      onDragStart={e => { setDragging(true); if (e.dataTransfer) e.dataTransfer.setData('text/plain', dragData || title); if (onDragStart) onDragStart(e); }}
      onDragEnd={e => { setDragging(false); if (onDragEnd) onDragEnd(e); }}
      className={IFS.cx('ifs-sidebar-node', isDrag && 'ifs-sidebar-node--drag', isCooper && 'ifs-sidebar-node--cooper', className)} {...rest}>
      <div className="ifs-sidebar-node__head">
        <span className="ifs-sidebar-node__title">{title}</span>
        <IFS.Icon name="system-drag-and-drop" size={12} className="ifs-sidebar-node__grip" />
      </div>
      {description != null && <div className="ifs-sidebar-node__desc">{description}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */
// Figma: map-pin-teardrop (43:2020), Patterns › Map. Default location marker for one asset on an exact spot.
// (Other pin sets on the page — map-pin-dot/-square/-pole/-defect/-flow — are not built here.)
// Props: status neutral|danger|warning|success|info (C1 words; error = old name for danger), icon = asset icon name (Figma Asset icon=Yes; absent = white dot),
// selected / defaultSelected / onSelectedChange (Figma Selected), dimmed (Figma Out of hover), opened (Figma Opened),
// label (accessible name), state selected|opened|out-of-hover (forced, gallery).
function MapPin({ status: st = 'neutral', icon, selected, defaultSelected = false, onSelectedChange, dimmed, opened, label = 'Asset', state, className, ...rest }) {
  const status = st === 'danger' ? 'error' : st; // C1 status word
  const [sel, setSel] = useCanvasValue(selected, defaultSelected, onSelectedChange);
  const isSel = sel || state === 'selected';
  return (
    <button type="button" aria-label={label} aria-pressed={!!isSel} onClick={e => setSel(!sel, e)}
      className={IFS.cx('ifs-map-pin', `ifs-map-pin--${status}`, isSel && 'ifs-map-pin--selected', (dimmed || state === 'out-of-hover') && 'ifs-map-pin--dimmed',
        (opened || state === 'opened') && 'ifs-map-pin--opened', className)} {...rest}>
      <span className="ifs-map-pin__shape" />
      <span className={IFS.cx('ifs-map-pin__circle', !icon && 'ifs-map-pin__circle--dot')}>{icon && <IFS.Icon name={icon} size={16} />}</span>
    </button>
  );
}

// Points the cover probe treats as seen (A11Y H1, Dec 1): a modal surface handles inert itself, and a closing surface is on its way out.
const CANVAS_PROBE_SKIP = "[aria-modal=true], .ifs-modal-layer, .ifs-overlay, .is-leaving";

/* ------------------------------------------------------------------------------------------ */
// Figma: canvas-background (1395:196712), Surfaces.
// "The infinite, pannable, zoomable ground plane for map-first and node-graph views" — not for document-flow pages.
// Props: image (url; Figma State=Image — a map), view {x, y, zoom} / defaultView / onViewChange (drag to pan,
// ctrl/⌘ + wheel or pinch to zoom, plain wheel pans), minZoom, maxZoom, children = world content (absolute-positioned
// in world px), overlay = fixed UI on top (toolbars, mini-map), apiRef receives { setView, fit(bounds) }.
// summary (SF-6, Figma refresh Dec 9): a text summary of what the canvas shows (text or node, e.g. "12 nodes in 3 columns, 2 with errors"),
// visually hidden and the canvas's description (aria-describedby; WCAG 1.1.1).
// baseMap dark|light|imagery (G3, Nov 25): what the map image is, so map glass picks its fill (data-base-map; foundations/layout.css):
// matching the theme → --color-surface-map-glass (black 40), not matching → --color-surface-overlay (black 85). With an image and no
// baseMap the map is "undeclared" and takes the safe black 85 (user decision, Nov 25). Without an image (a node canvas) no attribute. Put the same attribute on the map container that holds the slots.
function CanvasBackground({ image, baseMap, view, defaultView = { x: 0, y: 0, zoom: 1 }, onViewChange, minZoom = 0.25, maxZoom = 2,
  children, overlay, apiRef, summary, className, style, ...rest }) {
  const summaryId = 'ifs-canvas-summary-' + React.useId().replace(/:/g, '');
  const [v, setV] = useCanvasValue(view, defaultView, onViewChange);
  const vRef = React.useRef(v); vRef.current = v;
  const el = React.useRef(null);
  const drag = React.useRef(null);
  const [panning, setPanning] = React.useState(false);
  const clampZ = z => Math.min(maxZoom, Math.max(minZoom, z));
  // A focused node is panned into the visible area, clear of floating bars (WCAG 2.4.11; rule 13.10; audit M1, Nov 26)
  const panToFocus = e => {
    const host = e.currentTarget.parentElement, node = e.target;
    if (!host || !node || node === e.currentTarget) return;
    const h = host.getBoundingClientRect(), n = node.getBoundingClientRect(), pad = canvasSizePx('--size-64', 64), cur = vRef.current; // --size-64: follows the text size (T2-15)
    let dx = 0, dy = 0;
    if (n.left < h.left + pad) dx = h.left + pad - n.left; else if (n.right > h.right - pad) dx = h.right - pad - n.right;
    if (n.top < h.top + pad) dy = h.top + pad - n.top; else if (n.bottom > h.bottom - pad) dy = h.bottom - pad - n.bottom;
    // then clear of anything floating over the canvas (drawer, chat panel, StageProgress tip): probe the node's corners and centre at its new place
    // and move it beside the covering element, on the side with more room (audit run 2 H3)
    for (let k = 0; k < 3; k++) {
      const L = n.left + dx, T = n.top + dy, R = n.right + dx, B = n.bottom + dy;
      const pts = [[(L + R) / 2, (T + B) / 2], [L + 2, T + 2], [R - 2, T + 2], [L + 2, B - 2], [R - 2, B - 2]];
      let cover = null;
      for (const [x, y] of pts) {
        const top = document.elementFromPoint(x, y);
        if (top && !node.contains(top) && !e.currentTarget.contains(top) && top !== host) { cover = top; break; }
      }
      if (!cover) break;
      const c = cover.getBoundingClientRect();
      const roomStart = c.left - h.left, roomEnd = h.right - c.right, roomAbove = c.top - h.top, roomBelow = h.bottom - c.bottom;
      const best = Math.max(roomStart, roomEnd, roomAbove, roomBelow);
      if (best === roomStart) dx += c.left - pad / 2 - R; else if (best === roomEnd) dx += c.right + pad / 2 - L;
      else if (best === roomAbove) dy += c.top - pad / 2 - B; else dy += c.bottom + pad / 2 - T;
    }
    if (dx || dy) setV({ ...cur, x: cur.x + dx, y: cur.y + dy });
  };
  const zoomAt = React.useCallback((z, cx, cy) => {
    const cur = vRef.current; const nz = clampZ(z);
    if (cx == null) { const r = el.current.getBoundingClientRect(); cx = r.width / 2; cy = r.height / 2; }
    setV({ zoom: nz, x: cx - (cx - cur.x) * nz / cur.zoom, y: cy - (cy - cur.y) * nz / cur.zoom });
  }, [setV, minZoom, maxZoom]);
  React.useImperativeHandle(apiRef, () => ({
    setView: setV,
    zoomBy: f => zoomAt(vRef.current.zoom * f),
    fit: ({ x, y, width, height }, pad = 40) => {
      const r = el.current.getBoundingClientRect();
      const z = clampZ(Math.min((r.width - pad * 2) / width, (r.height - pad * 2) / height));
      setV({ zoom: z, x: (r.width - width * z) / 2 - x * z, y: (r.height - height * z) / 2 - y * z });
    },
  }), [setV, zoomAt]);
  // A canvas that a panel covers completely (an `over` Cooper panel or a trace drawer in a narrow window) is `inert`: its nodes and tools
  // leave the Tab order, so focus never lands on something hidden (WCAG 2.4.11; rules 9.15, 13.11; final check A11Y H11, Nov 30).
  // Probed at nine points whenever the canvas resizes or the page around it changes; the canvas's own changes (panning) are skipped.
  // A point under a modal surface (aria-modal, its scrim or layer) or under a surface that is closing (.is-leaving) counts as seen: a modal
  // inerts the page itself, and a closing surface hands focus back into the canvas (useSurfaceFocus clears this inert first; A11Y H1, Dec 1).
  React.useEffect(() => {
    const node = el.current;
    if (!node || typeof MutationObserver === 'undefined' || !document.elementFromPoint) return undefined;
    let raf = 0;
    const check = () => {
      raf = 0;
      if (!node.isConnected) return;
      const r = node.getBoundingClientRect();
      node.removeAttribute('inert'); // probe the canvas itself, not what is under it
      let seen = false, probed = 0; // only points inside the window count; a canvas scrolled out of view is never made inert
      for (const fx of [0.1, 0.5, 0.9]) for (const fy of [0.1, 0.5, 0.9]) {
        const x = r.left + r.width * fx, y = r.top + r.height * fy;
        if (seen || x < 0 || y < 0 || x >= window.innerWidth || y >= window.innerHeight) continue;
        probed++;
        const top = document.elementFromPoint(x, y);
        if (top && (node.contains(top) || top.closest(CANVAS_PROBE_SKIP))) seen = true;
      }
      if (probed && !seen) { node.setAttribute('inert', ''); node.setAttribute('data-ifs-cover-inert', ''); }
      else node.removeAttribute('data-ifs-cover-inert');
    };
    const later = () => { if (!raf) raf = requestAnimationFrame(check); };
    const mo = new MutationObserver(list => { if (list.some(m => !node.contains(m.target))) later(); });
    mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open'] });
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(later) : null;
    if (ro) ro.observe(node);
    window.addEventListener('resize', later);
    later();
    return () => { mo.disconnect(); if (ro) ro.disconnect(); window.removeEventListener('resize', later); if (raf) cancelAnimationFrame(raf); };
  }, []);
  React.useEffect(() => {
    const node = el.current; if (!node) return;
    const onWheel = e => {
      e.preventDefault();
      const cur = vRef.current; const r = node.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) zoomAt(cur.zoom * Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top);
      else setV({ ...cur, x: cur.x - e.deltaX, y: cur.y - e.deltaY });
    };
    node.addEventListener('wheel', onWheel, { passive: false });
    return () => node.removeEventListener('wheel', onWheel);
  }, [setV, zoomAt]);
  const onPointerDown = e => {
    if (e.button !== 0 || e.target.closest('button,input,a,[role=button],[draggable=true],.ifs-canvas__overlay')) return;
    drag.current = { px: e.clientX, py: e.clientY, x: v.x, y: v.y };
    e.currentTarget.setPointerCapture(e.pointerId); setPanning(true);
  };
  const onPointerMove = e => { const d = drag.current; if (d) setV({ ...vRef.current, x: d.x + e.clientX - d.px, y: d.y + e.clientY - d.py }); };
  const end = () => { drag.current = null; setPanning(false); };
  const onKeyDown = e => {
    const step = 40, cur = vRef.current;
    const m = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }[e.key];
    if (m && e.target === e.currentTarget) { e.preventDefault(); setV({ ...cur, x: cur.x + m[0], y: cur.y + m[1] }); }
    if ((e.key === '+' || e.key === '=') && e.target === e.currentTarget) zoomAt(cur.zoom * 1.2);
    if (e.key === '-' && e.target === e.currentTarget) zoomAt(cur.zoom / 1.2);
  };
  const tile = 20 * v.zoom;
  return (
    <div ref={el} tabIndex={0} role="application" aria-roledescription="canvas" aria-label={rest['aria-label'] || 'Canvas'}
      data-base-map={baseMap || (image ? 'undeclared' : undefined)}
      className={IFS.cx('ifs-canvas', image && 'ifs-canvas--image', panning && 'ifs-canvas--panning', className)}
      style={{ ...(image ? { backgroundImage: `url(${image})` } : { '--dot-size': `${tile}px`, '--dot-x': `${v.x}px`, '--dot-y': `${v.y}px` }), ...style }}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={end} onPointerCancel={end} onKeyDown={onKeyDown} {...rest}
      aria-describedby={summary != null ? [rest['aria-describedby'], summaryId].filter(Boolean).join(' ') : rest['aria-describedby']}>
      {summary != null && <div id={summaryId} className="ifs-sr-only">{summary}</div>}
      <div className="ifs-canvas__world" style={{ transform: `translate(${v.x}px, ${v.y}px) scale(${v.zoom})` }}
        onFocus={panToFocus}>{children}</div>
      {overlay && <div className="ifs-canvas__overlay">{overlay}</div>}
    </div>
  );
}

// Connector between two canvas nodes (world coordinates). Not a Figma component of its own: the framework
// screens draw node links as plain hairlines (--color-border) — a horizontal-tangent curve between two points.
// Props: from {x,y}, to {x,y}, highlighted (--color-border-strong).
function CanvasConnector({ from, to, highlighted }) {
  const minX = Math.min(from.x, to.x), minY = Math.min(from.y, to.y);
  const w = Math.abs(to.x - from.x) || 1, h = Math.abs(to.y - from.y) || 1;
  const a = { x: from.x - minX, y: from.y - minY + 1 }, b = { x: to.x - minX, y: to.y - minY + 1 };
  const mx = (a.x + b.x) / 2;
  return (
    <svg className={IFS.cx('ifs-canvas-connector', highlighted && 'ifs-canvas-connector--on')} aria-hidden="true"
      style={{ /* ltr: sankey geometry */ left: minX, top: minY - 1, width: w, height: h + 2 }} viewBox={`0 0 ${w} ${h + 2}`} preserveAspectRatio="none">
      <path d={`M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`} />
    </svg>
  );
}

/* ------------------------------------------------------------------------------------------ */
// Figma: move-and-drop-background (4509:30446), Surfaces.
// Dashboard edit mode: the dashed drop zone marking where a dragged widget will land.
// Props: text (Figma bool `text`: shows "+ Drop here to place"), children = custom label, onDrop(data, event),
// active (forced highlight). It accepts HTML5 drops and exposes data-over while something is dragged over it.
function DropZone({ text = false, children, onDrop, active, className, ...rest }) {
  const [over, setOver] = React.useState(false);
  return (
    <div data-over={over || active || undefined} className={IFS.cx('ifs-drop-zone', className)}
      onDragOver={e => { e.preventDefault(); if (!over) setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={e => { e.preventDefault(); setOver(false); if (onDrop) onDrop(e.dataTransfer ? e.dataTransfer.getData('text/plain') : null, e); }}
      {...rest}>
      {children || (text && <><IFS.Icon name="system-plus" size={16} /><span>Drop here to place</span></>)}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */
// Figma: sankey-atom (1853:12325) — one Sankey node: connector stub + card.
// Props: type default|measure, label, from, to (values, e.g. "$1.24B" → "$1.27B"; leave `to` out for a single value),
// change (e.g. "4.5%"; Figma compare-data, shown on hover), changeDirection down|up, disabled, state hover (gallery),
// accent = colour of the left accent bar used by the organism (css colour / var).
// DV-11 (Figma refresh Dec 9): with onClick the node is a button (role="button", Enter / Space run it); without it no role.
function SankeyNode({ type = 'default', label, from, to, change, changeDirection = 'down', disabled, state, accent, onClick, onKeyDown, className, style, ...rest }) {
  const act = onClick && !disabled;
  return (
    <div data-state={state} aria-disabled={disabled || undefined} tabIndex={disabled ? undefined : 0} role={onClick ? 'button' : undefined}
      onClick={act ? onClick : undefined}
      onKeyDown={e => { if (act && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onClick(e); } onKeyDown && onKeyDown(e); }}
      className={IFS.cx('ifs-sankey-node', `ifs-sankey-node--${type}`, disabled && 'ifs-sankey-node--disabled', className)}
      style={{ ...(accent ? { '--sankey-accent': accent } : null), ...style }} {...rest}>
      <span className="ifs-sankey-node__stub"><i /><i /></span>
      <span className="ifs-sankey-node__card">
        <span className="ifs-sankey-node__label">{label}</span>
        <span className="ifs-sankey-node__nums">
          {from != null && <span className="ifs-sankey-node__from">{from}</span>}
          {to != null && <><IFS.Icon name="arrow-right" size={12} /><span className="ifs-sankey-node__to">{to}</span></>}
        </span>
        {change != null && <span className="ifs-sankey-node__change">
          <IFS.Icon name={changeDirection === 'up' ? 'arrow-caret-up-filled' : 'arrow-caret-down-filled'} size={12} />{change}</span>}
      </span>
    </div>
  );
}

// Figma: sankey-header (2698:64494) — column summary box ("MEAS. Q1 2025 29 → Q4 2026 24").
// Props: abbr ("MEAS."), fromLabel, toLabel, from, to.
function SankeyHeader({ abbr, fromLabel, toLabel, from, to, className, ...rest }) {
  return (
    <div className={IFS.cx('ifs-sankey-header', className)} {...rest}>
      <span className="ifs-sankey-header__abbr">{abbr}</span>
      <span className="ifs-sankey-header__grid">
        <span className="ifs-sankey-header__th">{fromLabel}</span><span /><span className="ifs-sankey-header__th">{toLabel}</span>
        <span className="ifs-sankey-header__td">{from}</span><IFS.Icon name="arrow-right" size={12} /><span className="ifs-sankey-header__td ifs-sankey-header__td--to">{to}</span>
      </span>
    </div>
  );
}

// Figma: sankey-organism (4457:53304) = column strip + sankey-chart (1853:12398) built from sankey-atom/-header.
// "Flow: how a total splits through stages (budget allocation, value decomposition, goal → objective → model lineage);
// band width = value."
// Props:
//   columns = [{ id, label, header?: SankeyHeader props }]   (left → right)
//   nodes   = [{ id, column, label, from, to, change, type: default|measure|source, count?, color?: violet|green }]
//             type=source draws the tall coloured source block (first column, e.g. "6 Goals").
//   links   = [{ source, target, value }]  — band colour follows the source block it descends from.
//   height (chart body px, default 575), onNodeClick(node), showFit + onFit (value-map-button Input in the corner).
// Figma refresh Dec 9:
//   NV-14 compact (Figma Expanded=False: the 24-high strip) and the zoom ruler under the strip (ruler, default true), as CanvasColumns.
//   DV-10 focus highlights a node's path as hover does; a source block is a tab stop. DV-11 nodes are buttons with onNodeClick.
//   DV-13 with more than one source block, a period legend under the strip: each source's colour and its `period` (default its label).
//   DV-14 the body scrolls when the laid-out content is taller than `height`; the strip and Fit stay put. DV-15 node.disabled is passed on
//   (no click).
const SANKEY_INK = { violet: 'var(--color-text-on-solid-dark)' /* rule 10.8: black from step 3; white on violet 4 is 3.39:1 */, green: 'var(--color-text-on-solid)' };
const SANKEY_COLOR = { violet: 'var(--color-data-viz-sequential-violet-4)' /* nearest role to the old violet-data-3 (2.0.7 palette) */, green: 'var(--color-data-viz-categorical-7)' /* a series colour, not the status green (rules 10.1, 10.7): categorical slot 7, teal dark; the prop value keeps its name */ };
function Sankey({ columns = [], nodes = [], links = [], height = 575, onNodeClick, showFit = true, onFit, compact, ruler = true, className, ...rest }) {
  const ref = React.useRef(null);
  const [w, setW] = React.useState(1200);
  const [hover, setHover] = React.useState(null);
  React.useLayoutEffect(() => {
    if (!ref.current) return;
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(([e]) => setW(e.contentRect.width)) : null;
    setW(ref.current.clientWidth); if (ro) ro.observe(ref.current);
    return () => ro && ro.disconnect();
  }, []);
  const layout = React.useMemo(() => sankeyLayout(columns, nodes, links, w, height), [columns, nodes, links, w, height]);
  const related = React.useMemo(() => {
    if (!hover) return null; const s = new Set([hover]);
    const walk = (id, dir) => links.forEach(l => { const [a, b] = dir ? [l.source, l.target] : [l.target, l.source]; if (a === id && !s.has(b)) { s.add(b); walk(b, dir); } });
    walk(hover, true); walk(hover, false); return s;
  }, [hover, links]);
  const sources = nodes.filter(x => x.type === 'source');
  const contentH = Math.max(height, ...layout.placed.map(p => p.y + p.h + 16 /* the layout's edge pad */));
  const hl = id => ({ onMouseEnter: () => setHover(id), onMouseLeave: () => setHover(null), onFocus: () => setHover(id), onBlur: () => setHover(null) });
  return (
    <div className={IFS.cx('ifs-sankey', compact && 'ifs-sankey--compact', className)} {...rest}>
      <div className="ifs-sankey__strip">
        <div className="ifs-sankey__columns" style={{ gridTemplateColumns: layout.colTemplate }}>
          {columns.map(c => <span key={c.id} className="ifs-sankey__column">{c.label}</span>)}
        </div>
        {ruler && <div className="ifs-canvas-header__ruler" aria-hidden="true" />}
      </div>
      {sources.length > 1 && IFS.Legend && <IFS.Legend className="ifs-sankey__legend" align="start"
        items={sources.map(x => ({ key: x.id, label: x.period || x.label, color: SANKEY_COLOR[x.color] || SANKEY_COLOR.violet }))} />}
      <div className="ifs-sankey__frame">
      <div ref={ref} className="ifs-sankey__body" style={{ height }}>
        <div className="ifs-sankey__plot" style={{ height: contentH }}>
        <svg className="ifs-sankey__bands" width={w} height={contentH} aria-hidden="true">
          {layout.bands.map((b, i) => <path key={i} d={b.d} fill={b.color}
            className={IFS.cx('ifs-sankey__band', related && (related.has(b.source) && related.has(b.target) ? 'ifs-sankey__band--on' : 'ifs-sankey__band--off'))} />)}
        </svg>
        {columns.map(c => c.header && layout.headers[c.id] &&
          <SankeyHeader key={c.id} {...c.header} className="ifs-sankey__summary" style={{ /* ltr: sankey geometry */ left: layout.headers[c.id].x, top: layout.headers[c.id].y }} />)}
        {layout.placed.map(p => p.node.type === 'source' ? (
          <div key={p.node.id} className="ifs-sankey__source" tabIndex={0} style={{ /* ltr: sankey geometry */ left: p.x, top: p.y, height: p.h, '--sankey-accent': SANKEY_COLOR[p.node.color] || SANKEY_COLOR.violet, '--sankey-ink': SANKEY_INK[p.node.color] || SANKEY_INK.violet }}
            {...hl(p.node.id)}>
            <span className="ifs-sankey__source-bar"><b>{p.node.count}</b>{p.node.countLabel || 'Goals'}</span>
            <span className="ifs-sankey__source-band" />
            <span className="ifs-sankey__source-label">{p.node.label}</span>
          </div>
        ) : (
          <SankeyNode key={p.node.id} type={p.node.type} label={p.node.label} from={p.node.from} to={p.node.to} change={p.node.change}
            accent={p.accent} disabled={p.node.disabled} className={IFS.cx('ifs-sankey__node', related && !related.has(p.node.id) && 'ifs-sankey__node--off')}
            style={{ /* ltr: sankey geometry */ left: p.x, top: p.y }} {...hl(p.node.id)}
            onClick={onNodeClick ? () => onNodeClick(p.node) : undefined} />
        ))}
        </div>
      </div>
      {showFit && <ValueMapButton type="input" className="ifs-sankey__fit" onFit={onFit} />}
      </div>
    </div>
  );
}
function sankeyLayout(columns, nodes, links, W, H) {
  const n = Math.max(columns.length, 1);
  const pad = 16, colW = (W - pad * 2) / n;
  const colTemplate = columns.map((c, i) => i === 0 && nodes.some(x => x.column === c.id && x.type === 'source') ? '0.3fr' : '1fr').join(' ');
  const fr = columns.map((c, i) => colTemplate.split(' ')[i] === '0.3fr' ? 0.3 : 1);
  const frSum = fr.reduce((a, b) => a + b, 0) || 1;
  let acc = pad; const colX = {};
  columns.forEach((c, i) => { colX[c.id] = acc; acc += (W - pad * 2) * fr[i] / frSum; });
  const byId = Object.fromEntries(nodes.map(x => [x.id, x]));
  const inflow = {}, outflow = {};
  links.forEach(l => { outflow[l.source] = (outflow[l.source] || 0) + l.value; inflow[l.target] = (inflow[l.target] || 0) + l.value; });
  // Root colour per node: follow incoming links back to a source block (majority value).
  const rootColor = {};
  const colorOf = id => {
    if (rootColor[id]) return rootColor[id];
    const nd = byId[id]; if (!nd) return SANKEY_COLOR.violet;
    if (nd.type === 'source') return (rootColor[id] = SANKEY_COLOR[nd.color] || SANKEY_COLOR.violet);
    const ins = links.filter(l => l.target === id).sort((a, b) => b.value - a.value);
    return (rootColor[id] = ins.length ? colorOf(ins[0].source) : SANKEY_COLOR.violet);
  };
  const placed = [], pos = {}, headers = {};
  columns.forEach((c, ci) => {
    const list = nodes.filter(x => x.column === c.id);
    const isSource = list.some(x => x.type === 'source');
    const sizes = list.map(x => x.type === 'source' ? Math.max(60, (outflow[x.id] || 1)) : x.type === 'measure' ? 16 : 32);
    const gap = isSource ? 12 : list[0] && list[0].type === 'measure' ? 4 : 12;
    let total = sizes.reduce((a, b) => a + b, 0) + gap * Math.max(list.length - 1, 0);
    let scale = 1;
    if (isSource) { const avail = H - 120; const raw = sizes.reduce((a, b) => a + b, 0); scale = Math.min(1, (avail - gap * (list.length - 1)) / raw) * (avail / Math.max(raw, 1) > 1 ? Math.min(avail / raw, 2.5) : 1); total = sizes.reduce((a, b) => a + b * scale, 0) + gap * (list.length - 1); }
    const top = c.header ? Math.max(56, (H - total) / 2) : (H - total) / 2;
    let y = top;
    list.forEach((x, i) => {
      const h = isSource ? sizes[i] * scale : sizes[i];
      const p = { node: x, x: colX[c.id] + (isSource ? 0 : 0), y, h, w: isSource ? 40 : 25, accent: colorOf(x.id) };
      placed.push(p); pos[x.id] = p; y += h + gap;
    });
    if (c.header) headers[c.id] = { x: colX[c.id], y: Math.max(0, top - 56) };
  });
  // Bands: stack each node's outgoing / incoming links along its stub edge.
  const outY = {}, inY = {};
  placed.forEach(p => { outY[p.node.id] = p.y; inY[p.node.id] = p.y; });
  const bands = [];
  const sorted = [...links].sort((a, b) => (pos[a.target] ? pos[a.target].y : 0) - (pos[b.target] ? pos[b.target].y : 0));
  sorted.forEach(l => {
    const s = pos[l.source], t = pos[l.target]; if (!s || !t) return;
    const sh = s.h * l.value / (outflow[l.source] || 1);
    const th = t.h * l.value / (inflow[l.target] || 1);
    const x0 = s.x + s.w, x1 = t.x, y0 = outY[l.source], y1 = inY[l.target];
    outY[l.source] += sh; inY[l.target] += th;
    const mx = (x0 + x1) / 2;
    bands.push({ source: l.source, target: l.target, color: colorOf(l.source),
      d: `M${x0} ${y0} C${mx} ${y0} ${mx} ${y1} ${x1} ${y1} L${x1} ${y1 + th} C${mx} ${y1 + th} ${mx} ${y0 + sh} ${x0} ${y0 + sh} Z` });
  });
  return { placed, bands, headers, colTemplate };
}

/* ------------------------------------------------------------------------------------------ */
// Figma: timiline-phase-molecule (3967:1765) — one phase row of the Gantt (+ its task list when expanded).
// Props: title (Figma Title), subtitle ("Internal"), badge = red badge text (Figma Badge=True, e.g. "6 weeks behind"),
// color = a categorical slot 1–12 (rule 10.7; default 1); the pre-2.0.6 family names (teal, muted-purple, steel-blue, rose …) still work
// and draw the current role their data-4 step became (deprecated, until 3.0), start / end (fractional slot indexes on the axis),
// tasks = [{ title, label ("Q1 2027"), start, end }], expanded / defaultExpanded / onExpandedChange,
// onAdd, onMore (hover actions), slots (number of axis slots, set by the chart), state hover (gallery).
// Figma refresh Dec 9: DV-17 a bar is focusable and shows the kit Tooltip with its name and "start – end" on hover and focus (the other bars
// darken, rule 10.6); DV-19 each phase and task row says its dates in hidden text ("Q1 2027 to Q2 2027"). The labels come from the chart's
// axis (slotLabels, set by TimelineChart) or startLabel / endLabel on the phase or task. DV-18 rows take the hover fill.
// old group names → the same step-3 targets charts use (audit run 2 T2-14), so one old name draws one colour everywhere
const PHASE_LEGACY = { 'muted-purple': 'sequential-violet-4', 'steel-blue': 'sequential-indigo-3', 'deep-green': 'sequential-green-5', alert: 'sequential-red-6', cyan: 'sequential-teal-7',
  // the 2.0.7 family names win (audit T-6): the family's dark colour = its ramp step 2, as in charts (ramp steps, never slot numbers)
  violet: 'sequential-violet-2', indigo: 'sequential-indigo-2', azure: 'sequential-azure-2', teal: 'sequential-teal-2', terracotta: 'sequential-terracotta-2', rose: 'sequential-rose-2' };
function TimelinePhase({ title, subtitle, badge, color = 1, start = 0, end = 1, tasks = [], expanded, defaultExpanded = false,
  onExpandedChange, onAdd, onMore, slots = 20, groups = 5, slotLabels, startLabel, endLabel, state, className, ...rest }) {
  const [open, setOpen] = useCanvasValue(expanded, defaultExpanded, onExpandedChange);
  const lab = (x, isEnd) => { if (!slotLabels || !slotLabels.length) return null; const i = isEnd ? Math.ceil(x) - 1 : Math.floor(x); return slotLabels[Math.max(0, Math.min(slotLabels.length - 1, i))]; };
  const range = (o, a, b) => { const f = o.startLabel || lab(a, false), t = o.endLabel || lab(b, true); return f && t ? (f === t ? [f, f] : [f, t]) : null; };
  const said = r => r ? (r[0] === r[1] ? r[0] : `${r[0]} to ${r[1]}`) : null;
  const shown = r => r ? (r[0] === r[1] ? r[0] : `${r[0]} – ${r[1]}`) : null;
  const name = v => (typeof v === 'string' ? v : '');
  const pr = range({ startLabel, endLabel }, start, end);
  const bar = /^\d+$/.test(String(color)) ? `var(--color-data-viz-categorical-${((Number(color) - 1) % 12 + 12) % 12 + 1})`
    : `var(--color-data-viz-${PHASE_LEGACY[color] || 'categorical-1'})`;
  const pct = x => `${(x / slots) * 100}%`;
  const grid = <span className="ifs-timeline-chart__grid" style={{ '--groups': groups }}>{Array.from({ length: groups }, (_, i) => <i key={i} />)}</span>;
  return (
    <div data-state={state} className={IFS.cx('ifs-timeline-phase', open && 'ifs-timeline-phase--open', className)} style={{ '--bar': bar }} {...rest}>
      <div className="ifs-timeline-phase__row">
        <div className="ifs-timeline-phase__cell">
          <div className="ifs-timeline-phase__text">
            <span className="ifs-timeline-phase__toggle">
              <IFS.IconButton icon={open ? 'arrow-caret-down-filled' : 'arrow-caret-right-filled'} type="ghost" size="s" label={`${open ? 'Collapse' : 'Expand'} ${typeof title === 'string' ? title : 'phase'}`}
                aria-expanded={!!open} onClick={() => setOpen(!open)} />
              <span className="ifs-timeline-phase__title">{title}</span>
            </span>
            {badge ? <IFS.Badge color="red" size="s">{badge}</IFS.Badge> : subtitle != null && <span className="ifs-timeline-phase__sub">{subtitle}</span>}
          </div>
          <span className="ifs-timeline-phase__actions">
            <IFS.IconButton size="s" icon="system-plus" label="Add task" onClick={onAdd} />
            <IFS.IconButton size="s" icon="system-dots-horizont" label="More actions" onClick={onMore} />
          </span>
        </div>
        {pr && <span className="ifs-sr-only">{said(pr)}</span>}
        <div className="ifs-timeline-phase__track">{grid}<TimelineBar className="ifs-timeline-phase__bar" left={pct(start)} width={pct(end - start)} name={name(title)} range={pr} shown={shown(pr)} said={said(pr)} /></div>
      </div>
      {open && tasks.map((t, i) => (
        <div key={i} className="ifs-timeline-phase__task">
          <div className="ifs-timeline-phase__cell ifs-timeline-phase__cell--task">
            <span className="ifs-timeline-phase__task-name">
              <IFS.Icon name="corner-down-right-arrow" size={12} className="ifs-timeline-phase__arrow" /><i className="ifs-timeline-phase__dot" />
              {t.title}</span>
            <span className="ifs-timeline-phase__when">{t.label}</span>
          </div>
          {range(t, t.start, t.end) && <span className="ifs-sr-only">{said(range(t, t.start, t.end))}</span>}
          <div className="ifs-timeline-phase__track ifs-timeline-phase__track--task">
            <TimelineBar className="ifs-timeline-phase__bar ifs-timeline-phase__bar--task" left={pct(t.start)} width={pct(t.end - t.start)} name={name(t.title)}
              range={range(t, t.start, t.end)} shown={shown(range(t, t.start, t.end))} said={said(range(t, t.start, t.end))} />
          </div>
        </div>
      ))}
    </div>
  );
}

// DV-17: one bar; with dates it is focusable (a named image) and shows the kit Tooltip "{name}" + "start – end".
function TimelineBar({ className, left, width, name, range, shown, said }) {
  const ref = React.useRef(null);
  const [focused, setFocused] = React.useState(false);
  const style = { /* ltr: timeline axis does not mirror */ left, width };
  if (!range) return <span className={className} style={style} />;
  return <>
    <span ref={ref} className={className} style={style} tabIndex={0} role="img" aria-label={name ? `${name}, ${said}` : said}
      onFocus={e => setFocused(e.target.matches(':focus-visible'))} onBlur={() => setFocused(false)} />
    {IFS.Tooltip && <IFS.Tooltip anchor={ref} type="bottom" arrow="center" active={focused} describe={false}
      content={name ? <ul className="ifs-tooltip__lines"><li>{name}</li><li>{shown}</li></ul> : shown} />}
  </>;
}

// Figma: timeline-chart-organism (3967:38286) — "use this". Gantt: phases on a time axis (e.g. investment phases
// across a 5-year plan); shows sequential vs parallel work. In the DS (owner Dec 10, DV-A1: Catalyst needs a timeline / Gantt for
// investments; rule 14.16 no longer lists it). Editing in the chart (dragging or resizing bars) is not built: open, to design in group 9.
// Props: groups = [{ label: '2027', slots: ['Q1','Q2','Q3','Q4'] }] (the axis), phases = TimelinePhase props[] (+ id),
// title ("Phase"), onAddPhase (shows the header + on hover, Figma State=Hover), slot positions are global indexes
// across all groups (Q1 2027 = 0, Q2 2027 = 1, … ).
// DV-16 (Figma refresh Dec 9): the phase header can carry the table header parts, all off by default: sort ('asc' | 'desc' | null) +
// onSort(next), filter ({ applied, onClick }: the column filter button; open IFS.ColumnFilter from onClick), hint (text: FieldHint).
function TimelineChart({ groups = [], phases = [], title = 'Phase', onAddPhase, sort, onSort, filter, hint, state, className, ...rest }) {
  const slots = groups.reduce((a, g) => a + g.slots.length, 0) || 1;
  const slotLabels = groups.flatMap(g => g.slots.map(x => `${x} ${g.label}`));
  const head = onSort
    ? <button type="button" className="ifs-table__th-btn" aria-label={`${title}${sort ? (sort === 'asc' ? ', sorted ascending' : ', sorted descending') : ''}`}
        onClick={() => onSort(!sort ? 'asc' : sort === 'asc' ? 'desc' : null)}>
        <span>{title}</span><span className={IFS.cx('ifs-table-sort', sort && `ifs-table-sort--${sort}`)} aria-hidden="true">{!sort && <IFS.Icon name="arrow-selector" size={16} />}</span></button>
    : <span>{title}</span>;
  return (
    // A11Y M3 (final audit): a named group, not role="table": the rows hold buttons and have no cells, so table roles were invalid
    <div data-state={state} className={IFS.cx('ifs-timeline-chart', className)} role="group" aria-label={rest['aria-label'] || 'Timeline'} {...rest}>
      <div className="ifs-timeline-chart__head">
        <div className="ifs-timeline-chart__phase-head"><span className="ifs-timeline-chart__phase-title">{head}
          {hint && IFS.FieldHint && <IFS.FieldHint hint={hint} />}
          {filter && <IFS.IconButton icon="system-filter" type="ghost" size="s" label={`Filter ${typeof title === 'string' ? title : ''}`.trim()} onClick={filter.onClick}
            className={IFS.cx('ifs-table-filter', filter.applied && 'ifs-table-filter--applied')} />}</span>
          {onAddPhase && <IFS.IconButton size="s" icon="system-plus" label="Add phase" className="ifs-timeline-chart__add" onClick={onAddPhase} />}</div>
        <div className="ifs-timeline-chart__axis">
          <div className="ifs-timeline-chart__years">{groups.map(g => <span key={g.label} style={{ flex: g.slots.length }}>{g.label}</span>)}</div>
          <div className="ifs-timeline-chart__slots">{groups.map(g => g.slots.map(s => <span key={g.label + s}>{s}</span>))}</div>
        </div>
      </div>
      {phases.map((p, i) => <TimelinePhase key={p.id || i} slots={slots} groups={groups.length} slotLabels={slotLabels} {...p} />)}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */
// Map slots (rules 13.4–13.5): the part of the slot layout CSS can't do. The kit runs it for every `.ifs-slots` on the page
// (watchMapSlots starts on load), so a screen only adds the slot classes; nothing to call.
// Top bar: centred on the whole map; an open panel only nudges it aside a page gap; when it can't fit between the panels it
// lines up with the start panel and the start panel moves down (sets .has-top-x + --slot-top-x, or .has-top-start + --slot-top-h).
// Bottom bar (horizon): the same, and it shrinks to the space between the panels (.has-bottom-x + --slot-bottom-x / -w).
// Placement runs before the browser paints (observer callbacks, not a timer), so the bars never flash in the wrong place.
// Every size is read from the tokens at run time.
const slotLen = (el, expr) => { // resolve a CSS length (tokens, calc) to px inside el
  const p = document.createElement('div'); p.style.cssText = `position:absolute;visibility:hidden;inline-size:${expr}`;
  el.appendChild(p); const w = p.getBoundingClientRect().width; p.remove(); return w;
};
const slotSheet = () => window.innerWidth < (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--layout-bp-map-sheet')) || 0);
const setVar = (el, k, v) => { if (el.style.getPropertyValue(k) !== v) el.style.setProperty(k, v); };
// placeMapSlots(el): place the top and bottom bars of one `.ifs-slots` container now (normally the kit does this for you)
function placeMapSlots(el) {
  if (!el || !el.isConnected) return;
  const W = el.getBoundingClientRect().width;
  const bar = el.querySelector(':scope > .ifs-slot-top > *');
  if (!bar) { el.classList.remove('has-top-start', 'has-top-x'); }
  else {
    const barW = Math.max(bar.getBoundingClientRect().width, bar.scrollWidth);
    const s0 = slotLen(el, 'var(--slot-l)'), e0 = slotLen(el, 'var(--slot-top-r)');
    const fits = barW <= W - s0 - e0 + 1;
    el.classList.toggle('has-top-start', !fits);
    el.classList.toggle('has-top-x', fits);
    if (fits) setVar(el, '--slot-top-x', Math.min(Math.max((W - barW) / 2, s0), W - e0 - barW) + 'px');
    setVar(el, '--slot-top-h', bar.getBoundingClientRect().height + 'px');
  }
  const bot = el.querySelector(':scope > .ifs-slot-bottom > *');
  if (!bot || slotSheet()) { el.classList.remove('has-bottom-x'); return; }
  const want = bot.classList.contains('ifs-slot-fill') ? slotLen(el, 'var(--layout-region-map-bar)') : Math.max(bot.getBoundingClientRect().width, bot.scrollWidth);
  const s0 = slotLen(el, 'var(--slot-l)'), e0 = slotLen(el, 'var(--slot-bottom-r)');
  const w = Math.min(want, W - s0 - e0);
  el.classList.add('has-bottom-x');
  setVar(el, '--slot-bottom-w', w + 'px');
  setVar(el, '--slot-bottom-x', Math.min(Math.max((W - w) / 2, s0), W - e0 - w) + 'px');
}
let slotWatch = null;
// watchMapSlots(): keep every `.ifs-slots` placed as panels open, close and resize. Started once on load; safe to call again.
function watchMapSlots() {
  if (slotWatch || typeof window === 'undefined' || typeof MutationObserver === 'undefined') return;
  let mo = null, busy = false;
  // Placing measures with a probe element and toggles classes, which are DOM changes too: drop the records our own
  // placement made, or the observer would keep calling itself
  const placeAll = () => { if (busy) return; busy = true;
    try { document.querySelectorAll('.ifs-slots').forEach(placeMapSlots); } finally { if (mo) mo.takeRecords(); busy = false; } };
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(placeAll) : null;
  const watch = () => ro && document.querySelectorAll('.ifs-slots, .ifs-slot-top > *, .ifs-slot-bottom > *').forEach(e => ro.observe(e));
  mo = new MutationObserver(() => { watch(); placeAll(); });
  mo.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', placeAll);
  slotWatch = { ro, mo }; watch(); placeAll();
}
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchMapSlots); else watchMapSlots(); }

Object.assign(IFS, { ValueMapButton, ToolGroup, MapToolbar, MapToolCluster, MapToolButton, MapToolDivider, NodeHoverActions, AddNodeButton,
  NodeCard, SidebarNodeCard, MapPin, CanvasBackground, CanvasConnector, DropZone, SankeyNode, SankeyHeader, Sankey, TimelinePhase, TimelineChart, placeMapSlots, watchMapSlots });
export { ValueMapButton, ToolGroup, MapToolbar, MapToolCluster, MapToolButton, MapToolDivider, NodeHoverActions, AddNodeButton,
  NodeCard, SidebarNodeCard, MapPin, CanvasBackground, CanvasConnector, DropZone, SankeyNode, SankeyHeader, Sankey, TimelinePhase, TimelineChart, placeMapSlots, watchMapSlots };
