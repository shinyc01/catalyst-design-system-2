/* The button family, drawn live by the kit (Dec 10): the "Looks like" column of the How to choose table that every button
   page shares (tools/gen-components.mjs BUTTON_FAMILY). Each one at rest, with a label from the kit's own demo and rules.
   component-page.js reads window.CATALYST_FAMILY_LIVE for every [data-live="fam-<slug>"]. */
(function () {
  const h = React.createElement;
  const I = IFS;
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-200)' } }, ...kids);
  const stop = e => e.preventDefault();
  window.CATALYST_FAMILY_LIVE = {
    'fam-button': () => h(I.Button, { type: 'secondary', size: 's' }, 'Save draft'),
    'fam-link-button': () => h(I.LinkButton, { href: '#how-to-choose', size: 's', onClick: stop }, 'Open scenario'),
    'fam-icon-button': () => row(h(I.IconButton, { icon: 'system-filter-settings', label: 'Filter' }), h(I.IconButton, { icon: 'system-dots-horizont', label: 'More actions' })),
    'fam-split-button': () => h(I.SplitButton, { items: [{ label: 'Request revisions' }], onClick: () => {} }, 'Approve'),
    'fam-menu-button': () => h(I.Menu, { label: 'Create', trigger: h(I.Button, { type: 'secondary', size: 's', iconRight: 'arrow-caret-down-filled' }, 'Create'),
      items: [{ label: 'Investment' }, { label: 'Scenario' }, { label: 'Value framework' }] }),
    'fam-prompt-button': () => h(I.PromptButton, { size: 'm' }, 'Walk me through this framework'),
    'fam-fta-button': () => h(I.FtaButton, { indicator: false }),
    'fam-collaborators-button': () => h(I.CollaboratorsButton, { accepted: 3, invited: 5 }),
    'fam-add-node-button': () => h(I.AddNodeButton, {}),
    'fam-value-map-button': () => h(I.ValueMapButton, { type: 'shape' }),
  };
})();
