/* Icon button presets on the IconButton page (owner Dec 7): one live row per kind, drawn by the kit.
   Dot buttons, on / off buttons with a filled icon, and the Evidence chain button. */
(function () {
  const h = React.createElement; const I = IFS;
  const cell = (label, el) => h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-150)' } }, el,
    h('span', { className: 'd-softer', style: { font: 'var(--font-label-s-regular)' } }, label));
  const row = (...items) => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-500)', alignItems: 'flex-end' } }, ...items);
  const pair = (name, off, on) => h('div', { style: { display: 'flex', gap: 'var(--space-200)', alignItems: 'flex-end' } }, cell(name, off), cell('with dot', on));
  const dot = row(
    pair('Notification', h(I.NotificationButton), h(I.NotificationButton, { hasNew: true })),
    pair('Comment', h(I.CommentButton), h(I.CommentButton, { hasNew: true })),
    pair('Filter', h(I.FilterButton), h(I.FilterButton, { hasNew: true })),
    pair('Arrow', h(I.ArrowButton), h(I.ArrowButton, { hasNew: true })),
    cell('Arrow, warning', h(I.ArrowButton, { dot: 'warning' })));
  function Pin({ on: start }) {
    const [on, setOn] = React.useState(!!start);
    return h(I.IconButton, { icon: on ? 'chat-pin-filled' : 'chat-pin', type: 'ghost', size: 's', label: on ? 'Unpin' : 'Pin', 'aria-pressed': on, className: 'dc-icon-toggle', onClick: () => setOn(!on) });
  }
  const toggle = row(
    cell('Follow (off)', h(I.FollowButton, { className: 'dc-icon-toggle' })), cell('Following (on)', h(I.FollowButton, { defaultFollowing: true, className: 'dc-icon-toggle' })),
    cell('Pin (off)', h(Pin)), cell('Pinned (on)', h(Pin, { on: true })));
  const evidence = row(cell('Rest', h(I.EvidenceButton)), cell('Hover', h(I.EvidenceButton, { state: 'hover' })), cell('Open', h(I.EvidenceButton, { active: true })));
  const mount = (id, el) => { const n = document.getElementById(id); if (n) { n.innerHTML = ''; ReactDOM.createRoot(n).render(el); } };
  mount('pre-dot', dot); mount('pre-toggle', toggle); mount('pre-evidence', evidence);
})();
