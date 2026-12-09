/* Home and the "Just looking" page: a small sample screen drawn by the kit (neutral demo data), in the hero and in every
   [data-sample-screen] (the showcase sets each one's theme). The landing's doors are plain links; their icons are drawn here. */
(function () {
  const { h, T } = window.DOCS;
  if (!window.DOCS.iconsMounted) document.querySelectorAll('.d-content [data-icon]').forEach(el => ReactDOM.createRoot(el).render(h(IFS.Icon, { name: el.dataset.icon, size: +el.dataset.size || 16 })));
  window.DOCS.iconsMounted = true;
  const tc = document.getElementById('token-count');
  if (tc) tc.textContent = `${T.count} tokens`;
  const kl = document.getElementById('kit-line');
  if (kl) kl.textContent = `Built from the kit ${(T.kit || {}).packageVersion || ''}. Every example is drawn live by the kit.`;

  // The sample: a portfolio summary as a Catalyst screen would show it (invented data, no customer names).
  const rows = [
    { id: 1, name: { text: 'North substation upgrade', description: 'INV-1042 · Capital' }, value: '$19.4M', status: { color: 'green', children: 'Approved' } },
    { id: 2, name: { text: 'Feeder line renewal', description: 'INV-1187 · Capital' }, value: '$8.6M', status: { color: 'orange', children: 'In review' } },
    { id: 3, name: { text: 'Pump station refit', description: 'INV-0954 · Operating' }, value: '$3.1M', status: { color: 'white', children: 'Draft' } },
  ];
  function Sample() {
    const [tab, setTab] = React.useState('all');
    return h(IFS.Stack, { gap: 'stack' },
      h(IFS.Inline, { gap: 'stack', style: { justifyContent: 'space-between', flexWrap: 'wrap' } },
        h(IFS.SegmentedControl, { value: tab, onChange: setTab, size: 's', narrowSelect: false, 'aria-label': 'Filter', options: [{ value: 'all', label: 'All' }, { value: 'capital', label: 'Capital' }, { value: 'operating', label: 'Operating' }] }),
        h(IFS.Button, { type: 'secondary', size: 's', iconLeft: 'system-plus' }, 'Create')),
      h('div', { className: 'd-hero__stats' },
        h(IFS.StatCard, { title: 'Total value', value: '$31.1M', description: 'Across 3 investments', descriptionPosition: 'below' }),
        h(IFS.StatCard, { title: 'Value per cost', value: '2.4', trend: '0.3', trendDirection: 'up', description: 'Up since last cycle', descriptionPosition: 'below' })),
      h(IFS.Table, { rows, rowHeight: 52, columns: [
        { key: 'name', title: 'Investment', type: 'description', width: '1fr' },
        { key: 'value', title: 'Value', type: 'number', width: 96 },
        { key: 'status', title: 'Status', type: 'badge', width: 112 },
      ] }));
  }
  document.querySelectorAll('#hero-stage, [data-sample-screen]').forEach(el => ReactDOM.createRoot(el).render(h(Sample)));
})();
