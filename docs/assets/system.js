/* Tokens and system foundation page (Dec 10, the approved Colour v7 format): Which token to use → Do and don’t → Tokens by type
   (FK.JobTabs: the tokens used most first, then "Show all N") → How tokens work (tiers, names, themes and densities, versions) last.
   Every value is read from data/tokens.js (generated from the kit's dist/tokens.json) or live from the kit's CSS. */
(function () {
  const { h, $, mount, ROOT, T, byName, lightReady, contrastOn, ThemeTable, Steps, DD, Pair, Halves, Code, JobTabs, colourRow, sizeRow, inert } = window.FK;

  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). ${T.count} tokens and ${T.deprecatedCount} old names, generated from dist/tokens.json.`;
  const vals = n => { const t = byName.get(n) || {}, v = t.values || {}; return t.density ? `Compact ${v.compact} · Comfortable ${v.comfortable} · Spacious ${v.spacious}` : (v.comfortable || ''); };
  const code = (...parts) => h('pre', { className: 'd-code' }, ...parts);

  /* ---------- 1 · Which token to use ---------- */
  mount($('#order'), h(Steps, { exampleWidth: 280, rows: [
    { what: 'Use a ready-made component. It already uses the right tokens.', look: 'Components', href: ROOT + 'components/index.html',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(IFS.Button, { type: 'primary', size: 's' }, 'Save'), h(IFS.Badge, { size: 's' }, 'Capital')) },
    { what: 'Building something new? Use role tokens, picked by job.', look: 'Tokens by type', href: '#tokens',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(Code, null, '--color-text-soft'), h(Code, null, '--space-inset')) },
    { what: 'No role fits? Use a primitive and tell the design system team. Never hard-code a value.', look: 'Token explorer', href: ROOT + 'tokens.html',
      ex: h(IFS.Inline, { gap: 'stack', align: 'center' }, h(Code, null, '--palette-core-750'), h(Code, null, '--space-100')) },
  ] }));

  /* ---------- 2 · Do and don't ---------- */
  const proof = (css, tok) => th => { const r = contrastOn(tok, th, '--color-surface-page'), ok = r >= 4.5;
    return h(React.Fragment, null, h('span', { style: { color: css } }, 'Capital plan FY27'), h('span', { className: ok ? 'd-pass' : 'd-fail' }, `${r.toFixed(1)}:1 ${ok ? 'readable' : 'too faint'}`)); };
  // Density: the same card in Compact, Comfortable and Spacious; the do reads the role, the don't a fixed number
  const DENS = [['compact', 'Compact'], ['comfortable', 'Comfortable'], ['spacious', 'Spacious']];
  const Dens = ({ fixed }) => h('div', { className: 'sys-dens', ref: inert }, DENS.map(([d, label]) =>
    h('div', { key: d, 'data-density': d, 'data-own': d, className: 'sys-dens__col' }, h('span', { className: 'fk-half__label' }, label),
      h('div', { className: 'sys-pad' + (fixed ? ' sys-pad--fixed' : '') }, h('span', { className: 'sys-pad__in' })))));
  const pairs = [
    h(Pair, { key: 1, split: true },
      h(DD, { kind: 'do', cap: 'Use a role token: var(--color-text-soft).', why: 'A role points at a different primitive in each theme, so it reads in both.' }, h(Halves, { render: proof('var(--color-text-soft)', '--color-text-soft') })),
      h(DD, { kind: 'dont', cap: 'Don’t use a primitive where a role exists: var(--palette-core-750).', why: 'A primitive never changes with the theme, so in Light it is too faint.' }, h(Halves, { render: proof('var(--palette-core-750)', '--palette-core-750') }))),
    h(Pair, { key: 2 },
      h(DD, { kind: 'do', cap: 'Use the type style’s tokens and a space role.' },
        code('.card-title {\n  font: ', h('b', null, 'var(--font-heading-h4-semibold)'), ';\n  letter-spacing: ', h('b', null, 'var(--font-heading-h4-semibold-tracking)'), ';\n  padding: ', h('b', null, 'var(--space-inset)'), ';\n}')),
      h(DD, { kind: 'dont', cap: 'Don’t hard-code sizes, weights or colours.', why: 'A raw value follows neither the theme nor the density.' },
        code('.card-title {\n  font-size: ', h('b', null, '16px'), ';\n  font-weight: ', h('b', null, '600'), ';\n  padding: ', h('b', null, '16px'), ';\n  color: ', h('b', null, '#cccccc'), ';\n}'))),
    h(Pair, { key: 3 },
      h(DD, { kind: 'do', cap: 'Use density-aware tokens for room inside containers: var(--space-inset).', why: 'The card tightens in Compact and opens up in Spacious.' }, h(Dens, null)),
      h(DD, { kind: 'dont', cap: 'Don’t fix the room with a number: padding: 16px.', why: 'The card stays the same while everything around it changes.' }, h(Dens, { fixed: true }))),
    h(Pair, { key: 4 },
      h(DD, { kind: 'do', cap: 'Use the current names in new code.' },
        code('color: ', h('b', null, 'var(--color-text)'), ';\nblock-size: ', h('b', null, 'var(--size-control-m)'), ';\npadding-inline: ', h('b', null, 'var(--layout-page-margin)'), ';')),
      h(DD, { kind: 'dont', cap: 'Don’t use old names; they stop working at 3.0.', why: `${T.deprecatedCount} old names still work today, each pointing at its new name.` },
        code('color: ', h('b', null, 'var(--text-primary)'), ';\nblock-size: ', h('b', null, 'var(--control-h-m)'), ';\npadding-inline: ', h('b', null, 'var(--page-margin)'), ';'))),
    h(Pair, { key: 5 },
      h(DD, { kind: 'do', cap: 'Start a new token with its type word, then the job.', why: 'Names can be guessed and sorted, and match the Figma path.' },
        code(h('b', null, '--color'), '-border-chart-gap\n', h('b', null, '--size'), '-control-m\n', h('b', null, '--shadow'), '-pin')),
      h(DD, { kind: 'dont', cap: 'Don’t put the type word last or leave it out.', why: 'Rule 11.6: one type word, always first.' },
        code('--chart-gap-', h('b', null, 'color'), '\n--control-', h('b', null, 'height'), '-m\n--pin', h('b', null, '-drop')))),
  ];
  mount($('#pairs'), h(React.Fragment, null, pairs));

  /* ---------- 3 · Tokens by type ---------- */
  const live = t => t.status !== 'deprecated';
  const sec = (...s) => T.tokens.filter(t => s.includes(t.section) && live(t));
  const fromRole = (tok, name, use) => { const r = colourRow(byName.get(tok) || { name: tok, values: {} }); return { ...r, key: tok, name, tok, use, meta: undefined }; };
  const bar = n => h('span', { className: 'sys-bar', style: { inlineSize: `var(${n})` } });
  const fontSample = n => {
    if (/^--font-family-/.test(n)) return h('span', { style: { fontFamily: `var(${n})` } }, 'Capital plan');
    if (/-weight$|^--font-weight-/.test(n)) return h('span', { style: { fontWeight: `var(${n})` } }, 'Capital plan');
    if (/-tracking$|^--font-tracking-/.test(n)) return h('span', { style: { letterSpacing: `var(${n})` } }, 'Capital plan');
    if (/^--font-size-/.test(n)) return h('span', { style: { font: `var(--font-weight-regular) var(${n}) var(--font-family-text)` } }, 'Capital plan');
    if (/^--font-(display|heading|body|label|code|list)-/.test(n)) return h('span', { style: { font: `var(${n})` } }, 'Capital plan');
    return h('span', { className: 'd-small' }, (byName.get(n) || {}).values?.comfortable || '');
  };
  const shapeSample = n => {
    if (/^--radius-/.test(n)) return h('span', { className: 'sys-box', style: { borderRadius: `var(${n})` } });
    if (/^--border-width-/.test(n)) return h('span', { className: 'sys-line', style: { blockSize: `var(${n})` } });
    if (/-filter$/.test(n)) return h('span', { className: 'sys-box sys-box--fill', style: { filter: `var(${n})` } });
    if (/^--(elevation|shadow|drop-shadow)-/.test(n)) return h('span', { className: 'sys-box sys-box--fill', style: { boxShadow: `var(${n})` } });
    return h('span', { className: 'd-small' }, (byName.get(n) || {}).values?.comfortable || '');
  };
  const valSample = n => h('span', { className: 'd-small' }, (byName.get(n) || {}).values?.comfortable || '');
  const row = sample => t => ({ ...sizeRow(t), use: '', sample: () => sample(t.name) });
  const pick = ids => ids.map(([tok, name, use]) => ({ key: tok, name, tok, use, note: vals(tok) }));
  const more = (page, label, section) => h('p', { key: 'more', className: 'd-soft' }, 'More on the ', h('a', { href: page }, label + ' page'), ' · ',
    h('a', { href: `${ROOT}tokens.html?section=${section}` }, `every ${label.toLowerCase()} token in the Token explorer`), '.');

  const COLOUR = [
    ['--color-text', 'Main text', 'Titles, main text and values.'], ['--color-text-soft', 'Secondary text', 'Descriptions and supporting text.'],
    ['--color-surface-raised', 'Card', 'Cards and docked panels.'], ['--color-border-soft', 'Soft line', 'Dividers and card edges.'],
    ['--color-state-selected', 'Selected', 'The selected or current item.'], ['--color-text-danger', 'Error text', 'Errors, with an icon or a word.'],
  ].map(([tok, name, use]) => fromRole(tok, name, use));
  const SPACE = pick([['--space-100', 'Small gap', 'Between an icon and its label.'], ['--space-200', 'Gap', 'Between items in a row.'],
    ['--space-stack', 'Stack', 'Between blocks stacked in a card.'], ['--space-inset', 'Inset', 'The room inside a card or panel.'],
    ['--size-control-m', 'Control height', 'Buttons and fields, size M.'], ['--layout-page-margin', 'Page margin', 'The space at the page edge.']]).map(r => ({ ...r, sample: () => bar(r.tok) }));
  const TYPE = pick([['--font-heading-h2-medium', 'Page title', 'The h1 of a page.'], ['--font-heading-h4-semibold', 'Card title', 'Titles of cards, panels and charts.'],
    ['--font-body-m-regular', 'Body', 'Most text.'], ['--font-label-m-medium', 'Label', 'Buttons, tabs and field labels.'],
    ['--font-body-s-regular', 'Small text', 'Captions, meta and helper text.'], ['--font-code-s-regular', 'Code', 'Token names and code.']]).map(r => ({ ...r, note: '', sample: () => fontSample(r.tok) }));
  const SHAPE = pick([['--radius-control', 'Control corner', 'Buttons, fields and chips.'], ['--radius-card', 'Card corner', 'Cards and panels.'],
    ['--radius-floating', 'Floating corner', 'Menus, popovers and dialogs.'], ['--border-width-default', 'Line', 'Every 1px line and edge.'],
    ['--border-width-selected', 'Selected line', 'The edge of a selected item.'], ['--elevation-floating', 'Floating', 'Menus and popovers above the page.']]).map(r => ({ ...r, note: '', sample: () => shapeSample(r.tok) }));
  const MOTION = pick([['--motion-duration-100', 'Quick', 'Hover and small state changes.'], ['--motion-duration-200', 'Standard', 'Most transitions.'],
    ['--motion-duration-300', 'Slow', 'Panels and dialogs entering.'], ['--motion-ease-standard', 'Standard curve', 'Things that move on the page.'],
    ['--motion-ease-enter', 'Enter curve', 'Things that appear.'], ['--motion-ease-exit', 'Exit curve', 'Things that leave.']]).map(r => ({ ...r, sample: () => valSample(r.tok), note: '' }));
  const FOCUS = pick([['--focus-ring', 'Focus ring', 'Every focused control. Components add it.'], ['--focus-ring-inset', 'Inset focus ring', 'Focus inside a clipped container, such as a table cell.'],
    ['--focus-ring-offset', 'Offset focus ring', 'Focus around a control with its own ring.'], ['--focus-ring-offset-s', 'Small offset ring', 'The same, for small controls.']])
    .map(r => ({ ...r, note: '', sample: () => h('span', { className: 'sys-box', style: { boxShadow: `var(${r.tok})` } }) }));

  // Old names: a kit Table, the common ones first, then all of them
  const OLD = ['--text-primary', '--control-h-m', '--page-margin', '--spacing-modal', '--drop-shadow-pin', '--effect-data-viz-dim'];
  const oldRows = list => list.map(d => ({ id: d.name, old: d.name, use: d.use, removed: d.removed || '3.0' }));
  const OldTable = ({ rows }) => h(IFS.Table, { columns: [
    { key: 'old', title: 'Old name', type: 'custom', width: '1fr', render: r => h(Code, null, r.old) },
    { key: 'use', title: 'Use instead', type: 'custom', width: '1fr', render: r => h(Code, null, r.use) },
    { key: 'removed', title: 'Removed in', width: 120 }], rows: oldRows(rows) });
  function OldNames() {
    const [all, setAll] = React.useState(false);
    const common = OLD.map(n => T.deprecated.find(d => d.name === n)).filter(Boolean);
    return h('div', { className: 'fk-tabpanel' },
      h(OldTable, { rows: common }),
      h('p', { className: 'd-soft' }, 'Old names still work as aliases until 3.0, so nothing built earlier breaks. Search any of them in the ', h('a', { href: ROOT + 'tokens.html?view=old' }, 'Token explorer'), '.'),
      h('div', { className: 'fk-all' }, h(IFS.Button, { type: 'secondary', size: 's', onClick: () => setAll(!all), 'aria-expanded': all },
        all ? 'Hide the full list' : `Show all ${T.deprecated.length} old names`), all && h('div', { className: 'sys-full' }, h(OldTable, { rows: T.deprecated }))));
  }

  const jobs = [
    { id: 'colour', label: 'Colour', unit: 'colour', noun: 'tokens', list: sec('colour').filter(t => /^--color-/.test(t.name) && t.status === 'stable'), row: t => colourRow(t),
      common: () => [h(ThemeTable, { key: 't', rows: COLOUR }), more('colour.html', 'Colour', 'colour')] },
    { id: 'space', label: 'Space and size', unit: 'space and size', noun: 'tokens', themes: false, list: sec('layout'), row: row(bar),
      common: () => [h(ThemeTable, { key: 't', rows: SPACE, themes: false }), more('layout.html', 'Layout and space', 'layout')] },
    { id: 'type', label: 'Type', unit: 'type', noun: 'tokens', themes: false, list: sec('typography', 'other'), row: row(fontSample),
      common: () => [h(ThemeTable, { key: 't', rows: TYPE, themes: false }), more('typography.html', 'Typography', 'typography')] },
    { id: 'shape', label: 'Shape and depth', unit: 'shape and depth', noun: 'tokens', list: sec('shape'), row: row(shapeSample),
      common: () => [h(ThemeTable, { key: 't', rows: SHAPE }), more('shape.html', 'Shape and depth', 'shape')] },
    { id: 'motion', label: 'Motion', unit: 'motion', noun: 'tokens', themes: false, list: sec('motion'), row: row(valSample),
      common: () => [h(ThemeTable, { key: 't', rows: MOTION, themes: false, sampleTitle: 'Value' }), more('motion.html', 'Motion', 'motion')] },
    { id: 'interaction', label: 'Interaction',
      common: () => [h(ThemeTable, { key: 't', rows: FOCUS }), more('interaction.html', 'Interaction and states', 'interaction')] },
    { id: 'old', label: 'Old names', common: () => h(OldNames) },
  ];

  /* ---------- 4 · How tokens work ---------- */
  const chains = () => [
    ['--color-surface-page', 'The page background.'], ['--color-text-soft', 'Secondary text and subtitles.'],
    ['--color-focus-outer', 'The blue ring of focus.'], ['--color-data-viz-categorical-1', 'The first chart series.'],
  ].filter(([n]) => byName.has(n)).map(([n, use]) => ({ ...colourRow(byName.get(n)), use }));
  const WORDS = [
    ['color', 'Colour roles', '--color-text-soft'], ['space', 'Spacing steps and roles', '--space-inset'], ['size', 'Heights, widths and the target minimum', '--size-control-m'],
    ['radius', 'Corner radius', '--radius-card'], ['border-width', 'Line widths', '--border-width-default'], ['font', 'Type styles, sizes, weights and tracking', '--font-heading-h4-semibold'],
    ['motion', 'Durations, curves, distances and loops', '--motion-duration-100'], ['z-index', 'Layer order', '--z-index-modal'], ['blur', 'Blur steps and glass roles', '--blur-glass'],
    ['elevation', 'Elevation levels', '--elevation-floating'], ['layout', 'Page frame, regions, widths, table columns, breakpoints', '--layout-page-margin'],
    ['shadow', 'Pin, cursor, Cooper button and map shadows', '--shadow-pin'], ['focus', 'The focus rings', '--focus-ring'], ['palette', 'Primitives: raw values that only roles read', '--palette-core-0'],
  ];
  const count = w => T.tokens.filter(t => t.name.startsWith('--' + w + '-')).length;
  const DENSITY = ['--font-size-m', '--size-control-m', '--space-inset', '--size-table-row', '--size-data-viz-row'].filter(n => byName.has(n));

  lightReady.then(() => {
    mount($('#types'), h(JobTabs, { id: 'type-tabs', jobs, label: 'Tokens by type' }));
    mount($('#chains'), h(ThemeTable, { rows: chains(), NameCell: FK.RoleName, nameTitle: 'Role → primitive' }));
    FK.toc();
  });
  mount($('#type-words'), h(IFS.Table, { columns: [
    { key: 'w', title: 'Type word', type: 'custom', width: 140, render: r => h(Code, null, r.w) },
    { key: 'what', title: 'What it holds', primary: true, width: '1fr' },
    { key: 'ex', title: 'Example', type: 'custom', width: 260, render: r => h(Code, null, r.ex) },
    { key: 'n', title: 'Tokens', width: 80, align: 'right' }],
    rows: WORDS.map(([w, what, ex]) => ({ id: w, w, what, ex, n: String(count(w)) })) }));
  mount($('#density'), h(IFS.Table, { columns: [
    { key: 'n', title: 'Token', type: 'custom', width: '1fr', render: r => h(Code, null, r.n) },
    ...[['compact', 'Compact'], ['comfortable', 'Comfortable'], ['spacious', 'Spacious']].map(([d, title]) => ({ key: d, title, width: 130, align: 'right' }))],
    rows: DENSITY.map(n => { const v = byName.get(n).values; return { id: n, n, compact: v.compact, comfortable: v.comfortable, spacious: v.spacious }; }) }));
  FK.toc();
})();
