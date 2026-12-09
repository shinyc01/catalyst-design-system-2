/* Do / Don't pairs for the hand-polished component pages, drawn live by the kit (neutral demo data).
   Read by components.js for every [data-dd] block. Each pair: kind do | dont, cap (what), why (one line). */
(function () {
  const h = React.createElement;
  const I = window.IFS;
  const row = (...kids) => h(I.Inline, { gap: '300', style: { flexWrap: 'wrap', justifyContent: 'center' } }, ...kids);
  window.CATALYST_DD = {
    Button: [
      { kind: 'do', cap: 'One Primary for the main action', why: 'Alternatives are Secondary, so the main action stands out (rule 14.2).',
        render: () => row(h(I.Button, { type: 'secondary' }, 'Save draft'), h(I.Button, { type: 'primary' }, 'Send for approval')) },
      { kind: 'dont', cap: 'Two Primary buttons side by side', why: 'Neither reads as the main action.',
        render: () => row(h(I.Button, { type: 'primary' }, 'Save draft'), h(I.Button, { type: 'primary' }, 'Send for approval')) },
    ],
    IconButton: [
      { kind: 'do', cap: 'Familiar icons in a dense toolbar', why: 'Each has a tooltip and a name: “Filter”, “Settings”, “More actions”.',
        render: () => row(h(I.IconButton, { icon: 'system-filter-settings', label: 'Filter' }), h(I.IconButton, { icon: 'system-settings', label: 'Settings' }), h(I.IconButton, { icon: 'system-dots-horizont', label: 'More actions' })) },
      { kind: 'dont', cap: 'An icon alone for the page’s main action', why: 'The main action needs words: use a labelled Button.',
        render: () => row(h(I.IconButton, { icon: 'system-plus', label: 'Create scenario', type: 'primary', size: 'm' })) },
    ],
    TextField: [
      { kind: 'do', cap: 'A label that names the value', why: 'The label stays visible while people type.',
        render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, h(I.TextField, { size: 'm', label: 'Discount rate', suffix: '%', defaultValue: '7.5' })) },
      { kind: 'dont', cap: 'Instructions in the placeholder', why: 'It vanishes as people type and fails contrast (rule 8.46).',
        render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, h(I.TextField, { size: 'm', placeholder: 'Enter the discount rate here…', 'aria-label': 'Discount rate' })) },
    ],
    Modal: [
      { kind: 'do', cap: 'Ask, then name the consequence', why: 'Title as a question, the short verb on the button (rule 8.24).',
        render: () => h(I.Modal, { inline: true, title: 'Delete this scenario?', secondaryAction: { label: 'Cancel' }, primaryAction: { label: 'Delete' } }, h('p', null, 'Its 4 alternatives are deleted too. This cannot be undone.')) },
      { kind: 'dont', cap: 'Confirm something you can undo', why: 'Act at once and offer Undo in a snackbar instead.',
        render: () => h(I.Modal, { inline: true, title: 'Rename this scenario?', secondaryAction: { label: 'Cancel' }, primaryAction: { label: 'Yes, rename' } }, h('p', null, 'Are you sure you want to rename it?')) },
    ],
  };
})();
