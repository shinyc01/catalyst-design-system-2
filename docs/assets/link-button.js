/* LinkButton preview (decided Dec 7, component review 1-L1; not in the kit yet). Drawn with today's kit parts: a Button with
   href renders a real <a> with the Ghost look; the arrow is its end icon. Replace with IFS.LinkButton once the kit has it. */
(function () {
  const h = React.createElement; const { Button } = IFS;
  const stop = e => e.preventDefault();
  // The planned API: to (address), external (outside page), back (arrow at the start), type ghost (default) | primary.
  function LinkButton({ to = '#', external, back, type = 'ghost', size = 'm', disabled, state, children }) {
    const icon = external ? { iconRight: 'chat-external-link' } : back ? { iconLeft: 'arrow-left' } : { iconRight: 'arrow-right' };
    return h(Button, Object.assign({ href: to, onClick: stop, type, size, disabled, state }, icon, external ? { target: '_blank', rel: 'noopener' } : {}),
      children, external ? h('span', { className: 'ifs-sr-only' }, ' (opens in a new tab)') : null);
  }
  const row = (label, ...items) => h('div', { className: 'lb-row', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-300)' } },
    h('span', { className: 'd-softer', style: { minWidth: '10rem', font: 'var(--font-label-s-medium)' } }, label), ...items);
  const col = { display: 'flex', flexDirection: 'column', gap: 'var(--space-400)' };
  const preview = h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-300)', alignItems: 'center' } },
    h(LinkButton, null, 'Open investment'), h(LinkButton, { type: 'primary' }, 'Start planning'), h(LinkButton, { external: true }, 'IFS help centre'));
  const examples = h('div', { style: col },
    row('Move (default, Ghost)', h(LinkButton, null, 'Open investment'), h(LinkButton, { state: 'hover' }, 'Open investment'), h(LinkButton, { state: 'pressed' }, 'Open investment'), h(LinkButton, { state: 'focus' }, 'Open investment'), h(LinkButton, { disabled: true }, 'Open investment')),
    row('Action on another page', h(LinkButton, null, 'Edit budget')),
    row('Main call to action', h(LinkButton, { type: 'primary' }, 'Start planning')),
    row('Outside page', h(LinkButton, { external: true }, 'IFS help centre')),
    row('Back (not decided)', h(LinkButton, { back: true }, 'Back to scenarios')),
    row('Sizes l / m / s', h(LinkButton, { size: 'l' }, 'Open investment'), h(LinkButton, { size: 'm' }, 'Open investment'), h(LinkButton, { size: 's' }, 'Open investment')),
    row('Next to an action', h(Button, { type: 'secondary', size: 'm', iconLeft: 'system-edit-rename' }, 'Edit'), h(LinkButton, null, 'Open investment')));
  const mount = (id, el) => { const n = document.getElementById(id); if (n) ReactDOM.createRoot(n).render(el); };
  mount('lb-preview', preview); mount('lb-examples', examples);
})();
