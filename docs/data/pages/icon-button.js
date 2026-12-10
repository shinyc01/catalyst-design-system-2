/* IconButton page spec (Dec 10 page format, as Button). Every visual is the real kit (IFS.IconButton). Icons and names from the
   kit gallery and rule 14.15 ("Settings", "Filter", "More actions", "Lasso select"). The open state is MenuButton's page. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-200)' } }, ...kids);
  const B = p => h(I.IconButton, Object.assign({ icon: 'system-settings', label: 'Settings' }, p));
  const TYPES = [{ value: 'ghost', label: 'Ghost' }, { value: 'tertiary', label: 'Tertiary' }, { value: 'secondary', label: 'Secondary' }, { value: 'primary', label: 'Primary' }];
  return {
    name: 'IconButton',
    playground: {
      controls: [
        { prop: 'type', label: 'Variant', kind: 'segmented', default: 'ghost', options: TYPES },
        { prop: 'size', label: 'Size', kind: 'segmented', default: 's', options: [{ value: 'l', label: 'L' }, { value: 'm', label: 'M' }, { value: 's', label: 'S' }] },
        { prop: 'circle', label: 'Circle', kind: 'switch', default: false },
        { prop: 'loading', label: 'Loading', kind: 'switch', default: false },
        { prop: 'disabled', label: 'Disabled', kind: 'switch', default: false },
      ],
      render: (p, act) => B({ type: p.type, size: p.size, shape: p.circle ? 'circle' : undefined, loading: p.loading, disabled: p.disabled,
        disabledReason: p.disabled ? 'Only portfolio owners can change the settings' : undefined, onClick: () => act('Pressed “Settings”') }),
      code: p => {
        const a = ['icon="system-settings"', 'label="Settings"'];
        if (p.type !== 'ghost') a.push(`type="${p.type}"`);
        if (p.size !== 's') a.push(`size="${p.size}"`);
        if (p.circle) a.push('shape="circle"');
        if (p.loading) a.push('loading');
        if (p.disabled) a.push('disabled disabledReason="Only portfolio owners can change the settings"');
        return `<IFS.IconButton ${a.join(' ')} onClick={…} />`;
      },
    },
    live: {
      'v-ghost': () => row(B({}), B({ icon: 'system-dots-horizont', label: 'More actions' })),
      'v-tertiary': () => B({ type: 'tertiary', icon: 'system-filter-settings', label: 'Filter' }),
      'v-secondary': () => B({ type: 'secondary' }),
      'v-primary': () => B({ type: 'primary', icon: 'system-plus', label: 'Add' }),
      'v-circle': () => row(B({ type: 'tertiary', shape: 'circle', icon: 'system-plus', label: 'Add' }), B({ type: 'secondary', shape: 'circle', icon: 'system-plus', label: 'Add' })),
      'v-toggle': () => row(B({ size: 'm', icon: 'map-tool-bar-lasso', label: 'Lasso select', 'aria-pressed': false }), B({ size: 'm', icon: 'map-tool-bar-lasso', label: 'Lasso select', 'aria-pressed': true, state: 'pressed' })),
      's-l': () => B({ type: 'secondary', size: 'l' }),
      's-m': () => B({ type: 'secondary', size: 'm' }),
      's-s': () => B({ type: 'secondary', size: 's' }),
    },
    states: {
      default: 'ghost',
      variants: TYPES,
      items: [
        { name: 'Rest', text: 'Ghost: the softer icon colour, no fill.', render: t => B({ type: t }) },
        { name: 'Hover', text: 'The kit’s hover layer (rule 7.1); a Ghost icon turns full colour.', render: t => B({ type: t, state: 'hover' }) },
        { name: 'Pressed', text: 'While held; quiet types soften the icon.', render: t => B({ type: t, state: 'pressed' }) },
        { name: 'Focus', text: 'One 2 px ring on the edge, keyboard only (rule 7.3); the tooltip shows at once.', render: t => B({ type: t, state: 'focus', tooltip: false }) },
        { name: 'Disabled', text: 'Only with a reason: the tooltip gives the name and why (rule 9.10).', render: t => B({ type: t, disabled: true, disabledReason: 'Only portfolio owners can change the settings' }) },
        { name: 'Loading', text: 'The loader takes the icon’s place.', render: t => B({ type: t, loading: true }) },
      ],
    },
  };
})();
