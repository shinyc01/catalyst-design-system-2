/* LinkButton page spec (Dec 10 page format, as Button). Every visual is the real kit (IFS.LinkButton). Labels from the kit's
   own gallery and rules 8.10 / 14.1: "Open scenario", "Go to budgets", "Edit budget", "IFS help centre". */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const stop = e => e.preventDefault();
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-200)' } }, ...kids);
  const L = (p, text) => h(I.LinkButton, Object.assign({ href: '#scenario-12', onClick: stop }, p), text);
  const TYPES = [{ value: 'ghost', label: 'Ghost' }, { value: 'secondary', label: 'Secondary' }, { value: 'tertiary', label: 'Tertiary' }, { value: 'primary', label: 'Primary' }];
  const REASON = 'Only portfolio owners can open draft scenarios';

  return {
    name: 'LinkButton',
    playground: {
      controls: [
        { prop: 'type', label: 'Variant', kind: 'segmented', default: 'ghost', options: TYPES },
        { prop: 'size', label: 'Size', kind: 'segmented', default: 'm', options: [{ value: 'l', label: 'L' }, { value: 'm', label: 'M' }, { value: 's', label: 'S' }] },
        { prop: 'external', label: 'Outside page', kind: 'switch', default: false },
        { prop: 'disabled', label: 'Disabled', kind: 'switch', default: false },
      ],
      render: (p, act) => p.external
        ? h(I.LinkButton, { type: p.type, size: p.size, href: 'https://www.ifs.com', external: true, disabled: p.disabled, disabledReason: p.disabled ? REASON : undefined, onClick: e => { e.preventDefault(); act('Would open “IFS help centre” in a new tab'); } }, 'IFS help centre')
        : L({ type: p.type, size: p.size, disabled: p.disabled, disabledReason: p.disabled ? REASON : undefined, onClick: e => { e.preventDefault(); act('Would go to the scenario'); } }, 'Open scenario'),
      code: p => {
        const a = [p.external ? 'href="https://www.ifs.com" external' : 'href="/scenarios/12"'];
        if (p.type !== 'ghost') a.push(`type="${p.type}"`);
        if (p.size !== 'm') a.push(`size="${p.size}"`);
        if (p.disabled) a.push(`disabled disabledReason="${REASON}"`);
        return `<IFS.LinkButton ${a.join(' ')}>${p.external ? 'IFS help centre' : 'Open scenario'}</IFS.LinkButton>`;
      },
    },

    live: {
      'v-ghost': () => L({}, 'Open scenario'),
      'v-secondary': () => L({ type: 'secondary' }, 'Go to budgets'),
      'v-tertiary': () => L({ type: 'tertiary' }, 'Open scenario'),
      'v-primary': () => L({ type: 'primary' }, 'Open scenario'),
      'v-action': () => row(L({ href: '#budget' }, 'Edit budget'), L({ href: '#budgets' }, 'Go to budgets')),
      'v-external': () => h(I.LinkButton, { href: 'https://www.ifs.com', external: true }, 'IFS help centre'),
      's-l': () => L({ size: 'l' }, 'Open scenario'),
      's-m': () => L({ size: 'm' }, 'Open scenario'),
      's-s': () => L({ size: 's' }, 'Open scenario'),
    },

    states: {
      default: 'ghost',
      variants: TYPES,
      items: [
        { name: 'Rest', text: 'The look of its type; Ghost has no fill.', render: t => L({ type: t }, 'Open scenario') },
        { name: 'Hover', text: 'The same hover as a button of its type.', render: t => L({ type: t, state: 'hover' }, 'Open scenario') },
        { name: 'Pressed', text: 'While held.', render: t => L({ type: t, state: 'pressed' }, 'Open scenario') },
        { name: 'Focus', text: 'One 2 px ring on the edge, keyboard only (rule 7.3).', render: t => L({ type: t, state: 'focus' }, 'Open scenario') },
        { name: 'Disabled', text: 'Still a link, with no address; the reason in a tooltip (rule 9.10).', render: t => L({ type: t, disabled: true, disabledReason: REASON }, 'Open draft scenario') },
      ],
    },

    anatomy: {
      render: () => h(I.LinkButton, { type: 'secondary', size: 'm', href: '#anatomy', onClick: stop, tabIndex: -1, 'aria-hidden': true }, 'Open scenario'),
      parts: [
        { selector: '.ifs-button', below: true, at: 'start' },
        { selector: '.ifs-button__label' },
        { selector: '.ifs-button > svg:last-child' },
      ],
    },

    dd: [
      { kind: 'do', cap: 'A LinkButton for a move to another page', why: 'A real link: it opens in a new tab and reads as a link (rule 14.1).',
        render: () => row(L({}, 'Open scenario')) },
      { kind: 'dont', cap: 'A Button that goes to another page', why: 'It can’t open in a new tab, and screen readers say “button” (rule 14.1).',
        render: () => row(h(I.Button, { type: 'ghost' }, 'Open scenario')) },
      { kind: 'do', cap: 'The external icon for a page outside Catalyst', why: 'It opens in a new tab, and screen readers hear “(opens in a new tab)” (rule 14.1).',
        render: () => row(h(I.LinkButton, { href: 'https://www.ifs.com', external: true }, 'IFS help centre')) },
      { kind: 'dont', cap: 'The arrow for a page outside Catalyst', why: 'The arrow says “another page here”; people don’t expect to leave Catalyst.',
        render: () => row(h(I.LinkButton, { href: 'https://www.ifs.com', onClick: stop }, 'IFS help centre')) },
    ],
  };
})();
