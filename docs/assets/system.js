/* Tokens and system page: live layer chains, type-word counts, density values, renames and section links.
   Every value comes from data/tokens.js (generated from the kit's dist/tokens.json); the explorer holds the full list. */
(function () {
  const { h, T, byName } = window.DOCS;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const mount = (el, node) => ReactDOM.createRoot(el).render(node);
  const val = (n, m = 'comfortable') => (byName.get(n) || {}).values?.[m];
  const px = v => { const m = /^(-?[\d.]+)rem(\/([\d.]+)rem)?$/.exec(v || ''); return m ? ` (${+m[1] * 16}${m[3] ? '/' + +m[3] * 16 : ''}px)` : ''; };

  mount($('#page-status'), window.DOCS.status());
  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). ${T.count} tokens and ${T.deprecatedCount} old names, generated from dist/tokens.json.`;

  /* Layers: primitive → role → use */
  const CHAINS = [
    ['--color-surface-page', 'The page background.'], ['--color-text-soft', 'Secondary text and subtitles.'],
    ['--color-focus-outer', 'The blue ring inside --focus-ring.'], ['--color-data-viz-categorical-1', 'The first chart series.'],
    ['--space-inset', 'The room inside a card or panel; changes with density.'],
  ];
  $('#chains tbody').innerHTML = CHAINS.filter(([n]) => byName.has(n)).map(([n, use]) => {
    const t = byName.get(n), isC = t.type === 'color';
    const prev = isC ? `<span class="d-sw" aria-hidden="true" style="display:block;background:var(${n})"></span>` : `<span class="s-bar" aria-hidden="true" style="inline-size:var(${n})"></span>`;
    const src = t.alias ? `<code>${t.alias}</code><br><span class="d-small d-softer">${esc(val(t.alias) || '')}${px(val(t.alias))}</span>` : `<code>${esc(t.values.comfortable)}</code>`;
    return `<tr><td class="d-prev">${prev}</td><td data-label="From">${src}</td><td data-label="Role"><code>${n}</code></td><td data-label="Use">${esc(use)}</td></tr>`;
  }).join('');

  /* Type words, with live counts */
  const WORDS = [
    ['color', 'Colour roles', '--color-text-soft'], ['space', 'Spacing steps and roles', '--space-inset'], ['size', 'Heights, widths and the target minimum', '--size-control-m'],
    ['radius', 'Corner radius', '--radius-card'], ['border-width', 'Line widths', '--border-width-default'], ['font', 'Type styles, sizes, weights and tracking', '--font-heading-h4-semibold'],
    ['motion', 'Durations, curves, distances and loops', '--motion-duration-100'], ['z-index', 'Layer order', '--z-index-modal'], ['blur', 'Blur steps and glass roles', '--blur-glass'],
    ['elevation', 'Elevation levels', '--elevation-raised'], ['layout', 'Page frame, regions, widths, table columns, breakpoints', '--layout-page-margin'],
    ['shadow', 'Pin, cursor, Cooper button and map shadows', '--shadow-pin-filter'], ['focus', 'The focus rings', '--focus-ring'], ['palette', 'Primitives: raw colours that only roles read', '--palette-core-0'],
  ];
  const count = w => T.tokens.filter(t => t.name.startsWith('--' + w + '-')).length;
  const known = new Set(T.tokens.filter(t => WORDS.some(([w]) => t.name.startsWith('--' + w + '-'))).map(t => t.name));
  const rest = T.tokens.filter(t => !known.has(t.name));
  $('#type-words tbody').innerHTML = WORDS.map(([w, what, ex]) => `<tr><td><code>${w}</code></td><td>${what}</td><td>${byName.has(ex) ? `<code>${ex}</code>` : '—'}</td><td class="d-num">${count(w)}</td></tr>`).join('') +
    (rest.length ? `<tr><td colspan="4" class="d-small d-softer">Not on the list: ${rest.map(t => `<code>${t.name}</code> (${t.status})`).join(', ')}. Held or deprecated, kept with their old names.</td></tr>` : '');

  /* Density values */
  const DENS = ['--font-size-m', '--size-control-m', '--space-inset', '--size-table-row', '--size-data-viz-row'];
  $('#density tbody').innerHTML = DENS.filter(n => byName.has(n)).map(n => `<tr><td><code>${n}</code></td>${['spacious', 'comfortable', 'compact'].map(m =>
    `<td data-label="${m[0].toUpperCase() + m.slice(1)}" class="d-val"><code>${esc(val(n, m))}</code><span class="d-small d-softer">${px(val(n, m))}</span></td>`).join('')}</tr>`).join('');

  /* Nov 30 renames: old names that now point under layout, shadow or focus */
  const moved = T.deprecated.filter(d => /^--(layout|shadow|focus)-|^--color-data-viz-dim-filter$|^--space-table-header-/.test(d.use || '') && !/^--(layout|shadow|focus)-/.test(d.name));
  const SHOW = 10;
  $('#renames tbody').innerHTML = moved.slice(0, SHOW).map(d => `<tr><td><code class="d-softer">${d.name}</code></td><td data-label="Use instead"><code>${d.use}</code></td></tr>`).join('') +
    (moved.length > SHOW ? `<tr><td colspan="2" class="d-small d-softer">${moved.length - SHOW} more: <a href="../tokens.html?view=old">all old names in the explorer</a>.</td></tr>` : '');
  $('#old-count').innerHTML = `${T.deprecatedCount} old names still work today: see <a href="../tokens.html?view=old">old names in the explorer</a>, each with the name to use instead.`;

  /* Sections in the explorer */
  const SECTIONS = [['colour', 'Colour'], ['colour-primitives', 'Colour primitives'], ['data-viz', 'Data visualisation'], ['typography', 'Typography'],
    ['layout', 'Layout and space'], ['shape', 'Shape and depth'], ['motion', 'Motion'], ['interaction', 'Interaction and states']];
  $('#sections').innerHTML = SECTIONS.map(([id, label]) => `<a class="d-card" href="../tokens.html?section=${id}"><b>${label}</b><span>${T.tokens.filter(t => t.section === id).length} tokens</span></a>`).join('') +
    `<a class="d-card" href="../tokens.html?view=old"><b>Old names</b><span>${T.deprecatedCount} names, each with what to use instead</span></a>`;

  /* Do / Don't: code is the picture */
  const code = (...parts) => h('pre', { className: 'd-code' }, ...parts);
  const PAIRS = {
    semantic: [
      { kind: 'do', cap: 'Use the type style’s tokens and a spacing role.',
        el: () => code('.card-title {\n  font: ', h('b', null, 'var(--font-heading-h4-semibold)'), ';\n  letter-spacing: ', h('b', null, 'var(--font-heading-h4-semibold-tracking)'), ';\n  padding: ', h('b', null, 'var(--space-inset)'), ';\n}') },
      { kind: 'dont', cap: 'Don’t write sizes, weights or padding as numbers.', why: 'Numbers don’t follow density or a theme.',
        el: () => code('.card-title {\n  font-size: ', h('b', null, '16px'), ';\n  font-weight: ', h('b', null, '600'), ';\n  padding: ', h('b', null, '16px'), ';\n}') },
    ],
    logical: [
      { kind: 'do', cap: 'Use logical properties that follow the reading direction.',
        el: () => code('.row__meta {\n  margin-inline-start: ', h('b', null, 'var(--space-200)'), ';\n  text-align: ', h('b', null, 'end'), ';\n}') },
      { kind: 'dont', cap: 'Don’t use left and right for layout.', why: 'The layout won’t mirror for right-to-left languages.',
        el: () => code('.row__meta {\n  margin-left: ', h('b', null, '8px'), ';\n  text-align: ', h('b', null, 'right'), ';\n}') },
    ],
    names: [
      { kind: 'do', cap: 'Use the current name that starts with its type word.',
        el: () => code('color: ', h('b', null, 'var(--color-text)'), ';\nblock-size: ', h('b', null, 'var(--size-control-m)'), ';\npadding-inline: ', h('b', null, 'var(--layout-page-margin)'), ';') },
      { kind: 'dont', cap: 'Don’t use old names in new code; they go at 3.0.', why: 'The lint flags them, and they stop working at 3.0.',
        el: () => code('color: ', h('b', null, 'var(--text-primary)'), ';\nblock-size: ', h('b', null, 'var(--control-h-m)'), ';\npadding-inline: ', h('b', null, 'var(--page-margin)'), ';') },
    ],
    strings: [
      { kind: 'do', cap: 'Use one whole string with placeholders and ICU plurals.',
        el: () => code(h('b', null, "'{count} of {total} investments'"), '\n\n', h('b', null, "'{count, plural,\n  one {# investment}\n  other {# investments}}'")) },
      { kind: 'dont', cap: 'Don’t join pieces into a sentence or add “s”.', why: 'Word order and plurals change in other languages.',
        el: () => code(h('b', null, "'Showing ' + n + ' of ' + total"), '\n\n', h('b', null, "count + ' investment' + 's'")) },
    ],
  };
  function Card({ p }) {
    const isDo = p.kind === 'do';
    return h('figure', { className: 'd-dd d-dd--' + p.kind, style: { margin: 0 } },
      h('div', { className: 'd-dd__stage' }, p.el()),
      h('figcaption', { className: 'd-dd__label' },
        h('span', { className: 'd-dd__kind' }, h(IFS.Icon, { name: isDo ? 'system-check' : 'system-close', size: 16 }), isDo ? 'Do' : 'Don’t'),
        h('span', { className: 'd-dd__cap' }, p.cap),
        p.why && h('span', { className: 'd-dd__why' }, p.why)));
  }
  document.querySelectorAll('[data-pair]').forEach(el => {
    const ps = PAIRS[el.dataset.pair];
    if (!ps) { el.textContent = 'Missing example: ' + el.dataset.pair; return; }
    mount(el, h(React.Fragment, null, ps.map((p, i) => h(Card, { key: i, p }))));
  });
})();
