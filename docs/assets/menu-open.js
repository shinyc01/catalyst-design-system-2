/* "Opens a menu" on the Button and IconButton pages (owner Dec 7): the open state of a menu's trigger, drawn by the kit with the
   decided looks (assets/decided-buttons.css). Rest and hover are the button's own looks; open is one step above hover while the menu is open. */
(function () {
  const h = React.createElement; const I = IFS;
  function Forced({ attrs, children }) {
    const ref = React.useRef(null);
    React.useLayoutEffect(() => { const b = ref.current && ref.current.querySelector('button'); if (b && attrs) Object.entries(attrs).forEach(([k, v]) => b.setAttribute(k, v)); });
    return h('span', { ref, style: { display: 'inline-flex' } }, children);
  }
  const STATES = [['Rest', null], ['Hover', { 'data-state': 'hover' }], ['Open', { 'aria-expanded': 'true', 'data-state': 'pressed' }]];
  const lbl = t => h('span', { className: 'd-softer', style: { font: 'var(--font-label-s-regular)' } }, t);
  const grid = rows => h('div', { style: { display: 'grid', gridTemplateColumns: 'auto repeat(3, max-content)', gap: 'var(--space-300) var(--space-500)', alignItems: 'center', justifyContent: 'start' } },
    h('span'), ...STATES.map(([t]) => h('span', { key: t }, lbl(t))),
    ...rows.flatMap(([name, make]) => [h('span', { key: name }, lbl(name)), ...STATES.map(([t, a]) => h('div', { key: name + t }, a ? h(Forced, { attrs: a }, make()) : make()))]));
  const items = [{ label: 'Investment' }, { label: 'Scenario' }, { label: 'Portfolio' }];
  const btn = (type, text) => () => h(I.Menu, { trigger: h(I.Button, { type, size: 'm', iconRight: 'arrow-caret-down-filled' }, text), items });
  const ico = type => () => h(I.Menu, { trigger: h(I.IconButton, { type, size: 's', icon: 'system-dots-horizont', label: 'More actions' }), items: [{ label: 'Edit' }, { label: 'Duplicate' }] });
  const live = el => h('div', { style: { display: 'flex', gap: 'var(--space-300)', alignItems: 'center', marginBlockStart: 'var(--space-400)' } }, lbl('Try it:'), el);
  const button = h('div', null, grid([['Secondary', btn('secondary', 'Create')], ['Primary', btn('primary', 'Create')], ['Tertiary', btn('tertiary', 'Actions')], ['Ghost', btn('ghost', 'Actions')]]),
    live(h(I.Menu, { trigger: h(I.Button, { type: 'secondary', size: 'm', iconRight: 'arrow-caret-down-filled' }, 'Create'), items })));
  const icon = h('div', null, grid([['Ghost S (Menu more)', () => h(I.Menu, { more: 'More actions', items: [{ label: 'Edit' }] })], ['Tertiary S', ico('tertiary')], ['Secondary S', ico('secondary')]]),
    live(h(I.Menu, { more: 'More actions', items: [{ label: 'Edit' }, { label: 'Duplicate' }, { label: 'Delete', danger: true }] })));
  const mount = (id, el) => { const n = document.getElementById(id); if (n) { n.innerHTML = ''; ReactDOM.createRoot(n).render(el); } };
  mount('opens-menu-button', button); mount('opens-menu-iconbutton', icon);
})();
