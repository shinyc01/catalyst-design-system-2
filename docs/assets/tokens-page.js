/* Token explorer: search, filter by section, value per density, old names with "use … instead".
   All data from data/tokens.js (generated from the kit's dist/tokens.json). */
(function () {
  const { h, T, CopyButton } = window.DOCS;
  const { useState, useMemo, useEffect } = React;
  const SECTIONS = [
    ['all', 'All'], ['colour', 'Colour'], ['colour-primitives', 'Colour primitives'], ['data-viz', 'Data visualisation'], ['typography', 'Typography'],
    ['layout', 'Layout and space'], ['shape', 'Shape and depth'], ['motion', 'Motion'], ['interaction', 'Interaction and states'],
  ];
  const LABEL = Object.fromEntries(SECTIONS);
  const STATUS = { stable: ['success', 'Stable'], deprecated: ['warning', 'Deprecated'], reserved: ['neutral', 'Reserved'], held: ['neutral', 'Held'] };
  const PAGE_SIZE = 150;
  // Roles first, primitives last: the order people look things up in (section order, then the kit's own order).
  const RANK = Object.fromEntries(['colour', 'typography', 'layout', 'shape', 'motion', 'interaction', 'data-viz', 'colour-primitives'].map((s, i) => [s, i]));
  const ORDERED = T.tokens.map((t, i) => [t, i]).sort((a, b) => ((RANK[a[0].section] ?? 9) - (RANK[b[0].section] ?? 9)) || a[1] - b[1]).map(x => x[0]);
  const qs = new URLSearchParams(location.search);
  const isAlpha = v => { const m = /rgba\((\d+),(\d+),(\d+),([\d.]+)\)/.exec((v || '').replace(/\s/g, '')); return !!m && +m[4] < 1 && (+m[1] + +m[2] + +m[3]) < 384; };
  const pxOf = v => { const m = /^(-?[\d.]+)rem$/.exec(v); return m ? ` (${+m[1] * 16}px)` : ''; };

  function Preview({ t }) {
    const v = `var(${t.name})`;
    if (t.type === 'color') return h('span', { className: 'd-sw' + (isAlpha(t.values.comfortable) ? ' d-chip-sw--alpha' : ''), style: { display: 'block' }, 'aria-hidden': true },
      h('i', { style: { display: 'block', inlineSize: '100%', blockSize: '100%', borderRadius: 'inherit', background: v } }));
    if (t.type === 'typography') return h('span', { className: 'd-prev-type', style: { font: v }, 'aria-hidden': true }, 'Aa');
    if (t.type === 'shadow') return h('span', { className: 'd-prev-shadow', style: { display: 'block', boxShadow: v }, 'aria-hidden': true });
    if (t.type === 'dimension') {
      if (t.name.startsWith('--radius')) return h('span', { className: 'd-prev-radius', style: { display: 'block', borderRadius: v }, 'aria-hidden': true });
      if (t.name.startsWith('--border-width')) return h('span', { className: 'd-prev-dim', style: { display: 'block', inlineSize: 'var(--size-control-m)', blockSize: v }, 'aria-hidden': true });
      return h('span', { className: 'd-prev-dim', style: { display: 'block', inlineSize: v }, 'aria-hidden': true });
    }
    return null;
  }

  function Explorer() {
    const [q, setQ] = useState(qs.get('q') || '');
    const [section, setSection] = useState(LABEL[qs.get('section')] ? qs.get('section') : 'all');
    const [view, setView] = useState(qs.get('view') === 'old' ? 'old' : 'current');
    const [limit, setLimit] = useState(PAGE_SIZE);
    useEffect(() => {
      const p = new URLSearchParams(); if (q) p.set('q', q); if (section !== 'all') p.set('section', section); if (view === 'old') p.set('view', 'old');
      history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
      setLimit(PAGE_SIZE);
    }, [q, section, view]);
    const needle = q.trim().toLowerCase().replace(/^--/, '');
    const current = useMemo(() => ORDERED.filter(t => (section === 'all' || t.section === section) &&
      (!needle || t.name.toLowerCase().includes(needle) || Object.values(t.values).some(v => String(v).toLowerCase().includes(needle)) || (t.alias || '').includes(needle))), [needle, section]);
    const old = useMemo(() => T.deprecated.filter(d => (section === 'all' || d.section === section) &&
      (!needle || d.name.toLowerCase().includes(needle) || (d.use || '').toLowerCase().includes(needle))), [needle, section]);
    const rows = view === 'old' ? old : current;
    const shown = rows.slice(0, limit);
    const countText = `${rows.length} ${view === 'old' ? 'old names' : 'tokens'}` + (section !== 'all' ? ` in ${LABEL[section]}` : '') + (needle ? ` matching “${q.trim()}”` : '');
    window.DOCS.useAnnounceCount(countText);

    const controls = h('div', { className: 'd-tx-controls' },
      h('div', { className: 'd-tx-row' },
        h('div', { className: 'd-tx-search' }, h(IFS.Search, { placeholder: 'Search tokens by name or value', value: q, onChange: v => setQ(v), autoFocus: !!qs.get('q') })),
        h(IFS.SegmentedControl, { 'aria-label': 'Which names', value: view, onChange: setView, narrowSelect: false,
          options: [{ value: 'current', label: `Current (${current.length})` }, { value: 'old', label: `Old names (${old.length})` }] })),
      h('div', { className: 'd-tx-row', role: 'group', 'aria-label': 'Section' },
        SECTIONS.map(([id, label]) => h(IFS.Chip, { key: id, selected: section === id, onChange: () => setSection(id) }, label))),
      h('div', { className: 'd-tx-count' }, countText));

    const table = view === 'old'
      ? h('div', { className: 'd-table-wrap' }, h('table', { className: 'd-table d-table--stack' },
          h('thead', null, h('tr', null, ['Old name', 'Use instead', 'Section', 'Removed in'].map(c => h('th', { key: c, scope: 'col' }, c)))),
          h('tbody', null, shown.map(d => h('tr', { key: d.name },
            h('td', null, h('code', { className: 'd-softer' }, d.name)),
            h('td', { 'data-label': 'Use instead' }, d.use ? h('span', { className: 'd-namecell' }, 'Use ', h('code', null, d.use), ' instead', h(CopyButton, { text: d.use })) : '—'),
            h('td', { 'data-label': 'Section' }, LABEL[d.section] || 'Other'),
            h('td', { 'data-label': 'Removed in', className: 'd-num' }, d.removed))))))
      : h('div', { className: 'd-table-wrap' }, h('table', { className: 'd-table d-table--stack' },
          h('thead', null, h('tr', null, h('th', { scope: 'col', className: 'd-prev' }, h('span', { className: 'ifs-sr-only' }, 'Preview')),
            ['Name', 'Comfortable (default)', 'Spacious', 'Compact', 'Section', 'Status'].map(c => h('th', { key: c, scope: 'col' }, c)))),
          h('tbody', null, shown.map(t => {
            const [st, sl] = STATUS[t.status] || STATUS.stable;
            const dv = m => { const v = t.values[m], same = m !== 'comfortable' && v === t.values.comfortable;
              if (same) return h('td', { 'data-label': m[0].toUpperCase() + m.slice(1), className: 'd-softer d-small' }, 'Same');
              return h('td', { 'data-label': m[0].toUpperCase() + m.slice(1), className: 'd-val' }, h('code', null, v), h('span', { className: 'd-small d-softer' }, pxOf(v))); };
            return h('tr', { key: t.name },
              h('td', { className: 'd-prev' }, h(Preview, { t })),
              h('td', null, h('span', { className: 'd-namecell' }, h('code', null, t.name), h(CopyButton, { text: t.name })), t.alias ? h('div', { className: 'd-small d-softer' }, '→ ' + t.alias) : null),
              dv('comfortable'), dv('spacious'), dv('compact'),
              h('td', { 'data-label': 'Section' }, LABEL[t.section] || 'Other'),
              h('td', { 'data-label': 'Status' }, h(IFS.Indicator, { type: st, size: 's' }, sl)));
          }))));

    return h(IFS.Stack, { gap: '600' }, controls,
      rows.length ? table : h('p', { className: 'd-soft' }, 'No tokens match. Try part of a name, such as “text-soft”, or a value, such as “#cccccc”.'),
      rows.length > limit && h('div', null, h(IFS.Button, { type: 'secondary', onClick: () => setLimit(limit + PAGE_SIZE) }, `Show ${Math.min(PAGE_SIZE, rows.length - limit)} more`)));
  }
  ReactDOM.createRoot(document.getElementById('explorer')).render(h(Explorer));
  const k = T.kit || {};
  document.getElementById('kit-line').textContent = `${T.count} tokens and ${T.deprecatedCount} old names, generated from the kit’s dist/tokens.json at ${k.branch || ''} ${k.commit || ''}. Old names keep working until 3.0.`;
})();
