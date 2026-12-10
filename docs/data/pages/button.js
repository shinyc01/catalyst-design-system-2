/* Button page spec for the component page template (draft Dec 9). Every visual is the real kit (IFS.*).
   Labels come from the kit's own rules and demo ("Send for approval", "Save draft", "Create", "Let’s do it with Cooper"). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-200)' } }, ...kids);

  // One label and icon per variant, used by the playground, the variant rows and the states strip
  const V = {
    primary: { label: 'Send for approval', icon: 'system-check' },
    secondary: { label: 'Save draft', icon: 'system-download' },
    tertiary: { label: 'Export', icon: 'system-download' },
    ghost: { label: 'Cancel', icon: 'system-close' },
    cooper: { label: 'Let’s do it with Cooper', icon: null }, // no arrow: the arrow at the end is LinkButton's (Dec 10)
  };
  const VARIANTS = [{ value: 'primary', label: 'Primary' }, { value: 'secondary', label: 'Secondary' }, { value: 'tertiary', label: 'Tertiary' }, { value: 'ghost', label: 'Ghost' }, { value: 'cooper', label: 'Cooper' }];

  return {
    name: 'Button',
    playground: {
      controls: [
        { prop: 'type', label: 'Variant', kind: 'segmented', default: 'primary', options: VARIANTS },
        { prop: 'size', label: 'Size', kind: 'segmented', default: 'm', options: [{ value: 'l', label: 'L' }, { value: 'm', label: 'M' }, { value: 's', label: 'S' }] },
        { prop: 'icon', label: 'Icon', kind: 'switch', default: false },
        { prop: 'loading', label: 'Loading', kind: 'switch', default: false },
        { prop: 'disabled', label: 'Disabled', kind: 'switch', default: false },
      ],
      render: (p, act) => {
        const v = V[p.type];
        return h(I.Button, {
          type: p.type, size: p.size, loading: p.loading,
          iconLeft: p.icon && v.icon ? v.icon : undefined,
          disabled: p.disabled, disabledReason: p.disabled ? 'Only portfolio owners can send for approval' : undefined,
          onClick: () => act(`Pressed “${v.label}”`),
        }, v.label);
      },
      code: p => {
        const v = V[p.type];
        const a = [`type="${p.type}"`];
        if (p.size !== 'm') a.push(`size="${p.size}"`);
        if (p.icon && v.icon) a.push(`iconLeft="${v.icon}"`);
        if (p.loading) a.push('loading');
        if (p.disabled) a.push('disabled disabledReason="Only portfolio owners can send for approval"');
        return `<IFS.Button ${a.join(' ')} onClick={…}>${v.label}</IFS.Button>`;
      },
    },

    live: {
      'v-primary': () => h(I.Button, { type: 'primary' }, V.primary.label),
      'v-secondary': () => h(I.Button, { type: 'secondary' }, V.secondary.label),
      'v-tertiary': () => h(I.Button, { type: 'tertiary', iconLeft: 'system-download' }, V.tertiary.label),
      'v-ghost': () => h(I.Button, { type: 'ghost' }, V.ghost.label),
      'v-cooper': () => h(I.Button, { type: 'cooper' }, V.cooper.label),
      's-l': () => h(I.Button, { type: 'secondary', size: 'l', iconLeft: 'system-plus' }, 'Create'),
      's-m': () => h(I.Button, { type: 'secondary', size: 'm', iconLeft: 'system-plus' }, 'Create'),
      's-s': () => h(I.Button, { type: 'secondary', size: 's', iconLeft: 'system-plus' }, 'Create'),

      // Placement wireframes: only the buttons are real, the rest are grey blocks
      'wf-modal': () => row(h(I.Button, { type: 'secondary', size: 'l' }, 'Cancel'), h(I.Button, { type: 'primary', size: 'l' }, 'Delete')),
      'wf-page': () => h(I.Button, { type: 'secondary', size: 'm', iconLeft: 'system-plus' }, 'Create'),
      'wf-entity': () => row(h(I.Button, { type: 'secondary', size: 's' }, 'Edit details'), h(I.Button, { type: 'primary', size: 's' }, 'Submit')),
      'dd-group': () => row(h(I.Button, { type: 'tertiary' }, 'Export'), h(I.Button, { type: 'secondary' }, 'Save draft'), h(I.Button, { type: 'primary' }, 'Submit')),

    },

    states: {
      default: 'secondary',
      variants: VARIANTS,
      items: [
        { name: 'Rest', text: 'Its own fill.', render: t => h(I.Button, { type: t }, 'Save draft') },
        { name: 'Hover', text: 'The kit’s hover layer on its fill (rule 7.1).', render: t => h(I.Button, { type: t, state: 'hover' }, 'Save draft') },
        { name: 'Pressed', text: 'While held; quiet types soften the label.', render: t => h(I.Button, { type: t, state: 'pressed' }, 'Save draft') },
        { name: 'Focus', text: 'One 2 px ring on the edge, keyboard only (rule 7.3).', render: t => h(I.Button, { type: t, state: 'focus' }, 'Save draft') },
        { name: 'Disabled', text: 'Only with a reason in a tooltip (rule 9.10).', render: t => h(I.Button, { type: t, disabled: true, disabledReason: 'Only portfolio owners can save' }, 'Save draft') },
        { name: 'Loading', text: 'The loader takes the icon’s place.', render: t => h(I.Button, { type: t, loading: true }, 'Saving') },
      ],
    },

    anatomy: {
      render: () => h(I.Button, { type: 'secondary', size: 'm', iconLeft: 'system-plus', tabIndex: -1, 'aria-hidden': true }, 'Create'),
      parts: [
        { selector: '.ifs-button', below: true, at: 'start' },
        { selector: '.ifs-button > :first-child' },
        { selector: '.ifs-button__label' },
      ],
    },

    dd: [
      { kind: 'do', cap: 'One Primary for the main action', why: 'Alternatives are Secondary, so the main action stands out (rule 14.2).',
        render: () => row(h(I.Button, { type: 'secondary' }, 'Save draft'), h(I.Button, { type: 'primary' }, 'Send for approval')) },
      { kind: 'dont', cap: 'Two Primary buttons side by side', why: 'Neither reads as the main action.',
        render: () => row(h(I.Button, { type: 'primary' }, 'Save draft'), h(I.Button, { type: 'primary' }, 'Send for approval')) },
      { kind: 'do', cap: 'Start with a verb that says what happens', why: 'Sentence case, no end punctuation (rules 8.10, 8.17).',
        render: () => row(h(I.Button, { type: 'secondary', iconLeft: 'system-plus' }, 'Create scenario')) },
      { kind: 'dont', cap: 'A label that doesn’t name the action', why: '“OK” or “Yes” makes people read the whole screen to know what happens.',
        render: () => row(h(I.Button, { type: 'secondary' }, 'OK')) },
    ],
  };
})();
