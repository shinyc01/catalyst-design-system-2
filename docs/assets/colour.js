/* Colour page: live palette, roles, Do / Don't pairs, measured contrast and the tokens table.
   Every swatch paints var(--token) from the kit; every value shown comes from data/tokens.js (generated). */
(function () {
  const { h, T, byName, mountCopy, rgba, over, contrast } = window.DOCS;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const val = n => (byName.get(n) || {}).values?.comfortable;
  // A see-through dark colour is drawn over a half-dark, half-light backdrop so it shows; see-through white sits on the page.
  const isAlpha = v => { const m = /rgba\((\d+),(\d+),(\d+),([\d.]+)\)/.exec((v || '').replace(/\s/g, '')); return !!m && +m[4] < 1 && (+m[1] + +m[2] + +m[3]) < 384; };
  const fmt = v => { const m = /rgba\((\d+),(\d+),(\d+),([\d.]+)\)/.exec((v || '').replace(/\s/g, '')); if (!m) return v;
    const hex = '#' + [m[1], m[2], m[3]].map(n => (+n).toString(16).padStart(2, '0')).join(''); return `${hex} at ${Math.round(+m[4] * 100)}%`; };
  const mount = (el, node) => ReactDOM.createRoot(el).render(node);

  /* Header status: a kit Indicator (dot + word, never colour alone) */
  const k = T.kit || {};
  $('#kit-line').textContent = `Built from the kit at ${k.branch || ''} ${k.commit || ''} (synced ${String(k.synced || '').slice(0, 10)}). Token values are generated from dist/tokens.json.`;

  /* 3 · Palette: primitive families, in ladder order */
  const pal = T.tokens.filter(t => t.section === 'colour-primitives');
  function family(prefix, alpha) {
    const re = new RegExp('^--palette-' + prefix + '-(\\d+)' + (alpha ? '-alpha-\\d+' : '') + '$');
    return pal.filter(t => re.test(t.name)).sort((a, b) => {
      const na = a.name.match(/-(\d+)(?:-alpha-(\d+))?$/), nb = b.name.match(/-(\d+)(?:-alpha-(\d+))?$/);
      return (+na[1] - +nb[1]) || ((+na[2] || 0) - (+nb[2] || 0));
    });
  }
  function ramp(title, note, toks, labelFn) {
    if (!toks.length) return '';
    const cells = toks.map(t => `<div class="d-chip-sw${isAlpha(t.values.comfortable) ? ' d-chip-sw--alpha' : ''}" title="${t.name}: ${fmt(t.values.comfortable)}"><i style="background:var(${t.name})"></i></div>`).join('');
    const labels = toks.map(t => `<span>${esc(labelFn ? labelFn(t) : t.name.match(/-(\d+)$/)[1])}</span>`).join('');
    return `<div class="d-ramp"><div class="d-ramp__name"><b>${title}</b><span class="d-small d-softer">${note}</span></div>
      <div class="d-ramp__row" role="img" aria-label="${title}: ${toks.length} steps">${cells}</div><div class="d-ramp__labels" aria-hidden="true">${labels}</div></div>`;
  }
  $('#palette-main').innerHTML = [
    ramp('Core greys', 'Black to white. Text, icons and solid surfaces.', family('core')),
    ramp('White, see-through', 'Fills, edges and states on the dark theme.', family('white-alpha').length ? pal.filter(t => /^--palette-white-alpha-\d+$/.test(t.name)).sort((a, b) => +a.name.match(/\d+$/) - +b.name.match(/\d+$/)) : []),
    ramp('Black, see-through', 'Glass, scrims and shadows.', pal.filter(t => /^--palette-black-alpha-\d+$/.test(t.name)).sort((a, b) => +a.name.match(/\d+$/) - +b.name.match(/\d+$/))),
    ramp('Success', 'System colour: done, passed, approved.', family('success')),
    ramp('Warning', 'System colour: at risk, needs attention.', family('warning')),
    ramp('Danger', 'System colour: failed, blocked, rejected.', family('danger')),
    ramp('Info', 'System colour: information.', family('info')),
    ramp('Purple', 'Brand accent.', family('purple')),
    ramp('Cooper', 'Brand: Cooper, the AI assistant.', family('cooper')),
  ].join('');
  $('#palette-other').innerHTML = [
    ramp('Lavender', 'Neutral family.', family('lavender')),
    ramp('Rose', 'Neutral family. Mostly unused; renamed or dropped at 3.0.', family('rose')),
    ramp('Teal', 'Neutral family. Unused; renamed or dropped at 3.0.', family('teal')),
    ...['muted-purple', 'steel-blue', 'deep-green'].map(f => ramp(f.replace('-', ' ').replace(/^./, c => c.toUpperCase()), 'Unused. Removed at 3.0.', family(f))),
    ...['fuchsia', 'violet', 'electric-blue', 'coral-orange', 'cyan', 'lime'].map(f => ramp(f.replace('-', ' ').replace(/^./, c => c.toUpperCase()), 'Placeholder, not final. Unused; removed at 3.0. Not the chart colours of the same name.', family(f))),
  ].join('');
  const roleRamp = (prefix, n) => T.tokens.filter(t => new RegExp('^' + prefix + '\\d+$').test(t.name)).sort((a, b) => +a.name.match(/\d+$/) - +b.name.match(/\d+$/));
  $('#palette-special').innerHTML = [
    ramp('Chart categories', '12 slots: six families, each dark then light.', roleRamp('--color-data-viz-categorical-')),
    ramp('Collaboration users', 'One colour per person.', roleRamp('--color-collaboration-user-')),
  ].join('');

  /* 4 · Roles, live */
  const ROLE_GROUPS = [
    ['Surfaces', ['--color-surface-page', '--color-surface-raised', '--color-surface-raised-hover', '--color-surface-elevation-1', '--color-surface-elevation-1-solid', '--color-surface-elevation-2-solid', '--color-surface-overlay', '--color-surface-primary-inverse']],
    ['Text', ['--color-text', '--color-text-soft', '--color-text-softer', '--color-text-disabled', '--color-text-link', '--color-text-info', '--color-text-success', '--color-text-warning', '--color-text-danger', '--color-text-accent-purple', '--color-cooper-text']],
    ['Icons and status dots', ['--color-icon', '--color-icon-soft', '--color-icon-softer', '--color-icon-disabled', '--color-icon-info', '--color-icon-success', '--color-icon-warning', '--color-icon-danger', '--color-cooper-icon']],
    ['Edges', ['--color-border-soft', '--color-border', '--color-border-strong', '--color-border-floating', '--color-border-input-strong', '--color-border-selected', '--color-border-danger']],
    ['States', ['--color-state-hover', '--color-state-strong-hover', '--color-state-pressed', '--color-state-selected']],
    ['Status fills', ['--color-background-info-soft', '--color-background-success-soft', '--color-background-warning-soft', '--color-background-danger-soft', '--color-background-danger-strong', '--color-background-info-strong']],
    ['Focus', ['--color-focus-inner', '--color-focus-outer']],
  ];
  $('#roles-live').innerHTML = ROLE_GROUPS.map(([g, names]) => `<div class="d-ramp"><h3>${g}</h3><div class="d-roles">` + names.filter(n => byName.has(n)).map(n => {
    const t = byName.get(n), isText = /--color-(text|cooper-text)/.test(n);
    const sw = isText ? `<span class="d-role__sw d-role__sw--text" style="color:var(${n})" aria-hidden="true">Aa</span>`
      : `<span class="d-role__sw${isAlpha(t.values.comfortable) ? ' d-chip-sw--alpha' : ''}" aria-hidden="true"><i style="display:block;inline-size:100%;block-size:100%;border-radius:inherit;background:var(${n})"></i></span>`;
    return `<div class="d-role">${sw}<div class="d-role__txt"><code>${n}</code><span>${(t.alias || '').replace('--palette-', '')} · ${fmt(t.values.comfortable)}</span></div></div>`;
  }).join('') + '</div></div>').join('');

  /* Rule 1.1 status table, rendered with kit components */
  const WORDS = [
    ['Information', 'info', null, '--color-icon-info'], // no info status icon since Dec 3 (RiskStatus Evaluated removed)
    ['Done, passed, approved', 'success', 'status-success-filled', '--color-icon-success'],
    ['At risk, needs attention', 'warning', 'status-warning-filled', '--color-icon-warning'],
    ['Failed, blocked, rejected', 'danger', 'status-error-filled', '--color-icon-danger'],
    ['No state, draft, archived', 'neutral', null, '--color-icon-softer'],
  ];
  const tb = $('#status-words');
  tb.innerHTML = WORDS.map(([m, w, icon, tok], i) => `<tr><td>${m}</td><td><code>${w}</code></td><td data-word="${i}"></td><td><code>${tok}</code></td></tr>`).join('');
  WORDS.forEach(([m, w, icon], i) => {
    const cell = tb.querySelector(`[data-word="${i}"]`);
    mount(cell, h(IFS.Inline, { gap: '200', align: 'center' },
      h(IFS.Indicator, { type: w, size: 's' }, w[0].toUpperCase() + w.slice(1)),
      icon ? h('span', { style: { color: `var(--color-icon-${w})`, display: 'inline-flex' } }, h(IFS.Icon, { name: icon, size: 16, title: w })) : w === 'neutral' ? h(IFS.Indicator, { type: 'neutral', label: 'Neutral' }) : null));
  });

  /* 6 · Do / Don't pairs: real kit components in their natural state */
  const Row = (name, sub, end) => h('div', { className: 'd-ex-row' }, h('div', { className: 'd-ex-row__name' }, h('b', null, name), h('span', null, sub)), end);
  const PAIRS = {
    'status-alone': [
      { kind: 'do', cap: 'Use an icon and a label to show a risk level.', why: 'The word and icon still work for people who can’t see the colour.',
        el: () => Row('Substation 12 rebuild', 'Capital · FY27', h(IFS.Status, { kind: 'risk', type: 'danger' }, 'Critical risk')) },
      { kind: 'dont', cap: 'Don’t show a risk level with a coloured dot alone.', why: 'Red and green dots look the same to many people.',
        el: () => Row('Substation 12 rebuild', 'Capital · FY27', h(IFS.Indicator, { type: 'danger', label: 'Critical risk' })) },
    ],
    'blue': [
      { kind: 'do', cap: 'Use blue to show information, such as an evaluated item.',
        el: () => Row('Feeder upgrade, North', 'Operating · FY26', h(IFS.Indicator, { type: 'info', size: 's' }, 'Evaluated')) },
      { kind: 'dont', cap: 'Don’t use blue to tag a category or type.', why: 'People will read it as information.',
        el: () => Row('Feeder upgrade, North', 'Operating · FY26', h(IFS.Indicator, { type: 'info', size: 's' }, 'Operating')) },
    ],
    'cooper': [
      { kind: 'do', cap: 'Use Cooper orange only to show what Cooper suggested.',
        el: () => Row('Pole replacement program', '2 alternatives', h(IFS.CooperChip, null, '1 recommendation')) },
      { kind: 'dont', cap: 'Don’t use Cooper orange to show risk or priority.', why: 'Orange next to warning reads as a severity, and it isn’t one.',
        el: () => Row('Pole replacement program', '2 alternatives', h(IFS.Indicator, { type: 'cooper', size: 's' }, 'Moderate risk')) },
    ],
    'badge-chip': [
      { kind: 'do', cap: 'Use chips for values people can select or remove.',
        el: () => h('div', { className: 'd-ex-filters' }, h('span', null, 'Show'), h(IFS.Chip, { defaultSelected: true }, 'Capital'), h(IFS.Chip, null, 'Operating'), h(IFS.Chip, null, 'Deferred')) },
      { kind: 'dont', cap: 'Don’t use badges as filters; badges are read-only.', why: 'A badge doesn’t look clickable, and it isn’t a control.',
        el: () => h('div', { className: 'd-ex-filters' }, h('span', null, 'Show'), h(IFS.Badge, { color: 'white', size: 'm' }, 'Capital'), h(IFS.Badge, { color: 'white', size: 'm' }, 'Operating'), h(IFS.Badge, { color: 'white', size: 'm' }, 'Deferred')) },
    ],
    'roles': [
      { kind: 'do', cap: 'Use the colour role that names the job.',
        el: () => h('pre', { className: 'd-code' }, '.over-budget {\n  color: ', h('b', null, 'var(--color-text-danger)'), ';\n}') },
      { kind: 'dont', cap: 'Don’t use palette primitives or hex values in components.', why: 'They won’t change when the theme changes.',
        el: () => h('pre', { className: 'd-code' }, '.over-budget {\n  color: ', h('b', null, 'var(--palette-danger-350)'), ';\n  /* or #ff6b51 */\n}') },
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

  /* 7 · Measured contrast, from the generated token values */
  const page = rgba(val('--color-surface-page'));
  const card = over(rgba(val('--color-surface-raised')), page);
  const cardHover = over(rgba(val('--color-surface-raised-hover')), page);
  const ROWS = [
    ['--color-text', 4.5], ['--color-text-soft', 4.5], ['--color-text-softer', 4.5],
    ['--color-text-info', 4.5], ['--color-text-success', 4.5], ['--color-text-warning', 4.5], ['--color-text-danger', 4.5],
    ['--color-text-accent-purple', 4.5], ['--color-cooper-text', 4.5],
    ['--color-icon-info', 3], ['--color-icon-success', 3], ['--color-icon-warning', 3], ['--color-icon-danger', 3], ['--color-icon-softer', 3],
    ['--color-border-strong', 3], ['--color-focus-outer', 3], ['--color-text-disabled', 0],
  ];
  const ct = $('#contrast-table tbody');
  ct.innerHTML = ROWS.map(([n, min]) => {
    const fgRaw = rgba(val(n));
    const cells = [page, card, cardHover].map(bg => {
      const fg = fgRaw.a < 1 ? over(fgRaw, bg) : fgRaw;
      const r = contrast(fg, bg);
      if (!min) return `<td class="d-num d-softer">${r.toFixed(2)}:1</td>`;
      const ok = r >= min;
      return `<td class="d-num ${ok ? 'd-pass' : 'd-fail'}">${r.toFixed(2)}:1 ${ok ? 'pass' : 'fail'}</td>`;
    }).join('');
    return `<tr><td><span class="d-namecell"><span class="d-sw" style="background:var(${n})" aria-hidden="true"></span><code>${n}</code></span></td><td class="d-num">${min ? min + ':1' : 'exempt (disabled)'}</td>${cells}</tr>`;
  }).join('');

  /* 8 · Tokens table for this section, grouped; preview · name · value · use · status */
  const USE = {
    '--color-surface-primary': 'The base surface.', '--color-surface-page': 'The page background.', '--color-surface-raised': 'Cards and docked panels.',
    '--color-surface-raised-hover': 'A clickable card on hover.', '--color-surface-raised-pressed': 'A clickable card while pressed.',
    '--color-surface-elevation-1': 'Floating glass: menus, popovers, the snackbar and drawer.', '--color-surface-elevation-1-solid': 'Floating glass with reduced transparency.',
    '--color-surface-elevation-2': 'The grey tooltip and the progress-ring track.', '--color-surface-elevation-2-solid': 'The solid twin of level 2 glass.',
    '--color-surface-overlay': 'Glass on a map that doesn’t match the theme.', '--color-surface-map-glass': 'Glass on a map that matches the theme.',
    '--color-text': 'Main text, titles and values.', '--color-text-soft': 'Secondary text and stat card titles.', '--color-text-softer': 'Meta text, captions and helper text.',
    '--color-text-disabled': 'Text you can’t use right now.', '--color-text-placeholder': 'Hint text inside an empty field.', '--color-text-link': 'Text links: the colour of the text around them (currentColor), always underlined.',
    '--color-text-info': 'Information text.', '--color-text-success': 'Success text.', '--color-text-warning': 'Warning text.', '--color-text-danger': 'Danger and error text.',
    '--color-text-accent-purple': 'Purple accent labels.', '--color-text-inverse': 'Text on a white fill.', '--color-text-on-solid': 'Text on a solid colour fill.',
    '--color-icon': 'Main icons.', '--color-icon-soft': 'Secondary icons.', '--color-icon-softer': 'Tertiary icons and the neutral status dot.',
    '--color-icon-disabled': 'Icons you can’t use right now.', '--color-icon-info': 'Info icon and dot.', '--color-icon-success': 'Success icon and dot.',
    '--color-icon-warning': 'Warning icon and dot.', '--color-icon-danger': 'Danger icon and dot.',
    '--color-border-soft': 'Dividers and quiet edges.', '--color-border-floating': 'The solid 1px edge of every level 2 glass surface (menus, popovers, the snackbar).', '--color-border': 'Default outlines and chart gridlines.', '--color-border-strong': 'Strong edges: selected cards, the zero line, the “current” line.',
    '--color-border-input-strong': 'The bottom line of a field.', '--color-border-input-strong-hover': 'The field line on hover.', '--color-border-input-disabled': 'The field line when disabled.',
    '--color-border-danger': 'The error outline of a field.', '--color-border-selected': 'The edge of a selected chip, checkbox, radio or switch.',
    '--color-state-hover': 'Hover, every component.', '--color-state-strong-hover': 'Hover when the rest fill is already 10 or 15.', '--color-state-pressed': 'Pressed, always.',
    '--color-state-selected': 'Selected or current, with a white label.', '--color-focus-inner': 'No longer drawn since 2.0.12 (the focus ring has no gap); kept until 3.0.', '--color-focus-outer': 'The blue outer ring of focus.',
    '--color-ring-gap': 'The page-coloured gap (#0f0f0f) of rings that aren’t focus.', '--color-background-transparent': 'The clear end of a fade.',
    '--color-cooper-text': 'Cooper labels and attribution.', '--color-cooper-icon': 'Cooper icons.', '--color-cooper-border': 'Cooper edges.',
  };
  const words = n => n.replace(/^--color-/, '').split('-').join(' ');
  const STATUS = { stable: ['success', 'Stable'], deprecated: ['warning', 'Deprecated'], reserved: ['neutral', 'Reserved'], held: ['neutral', 'Held'] };
  const GROUPS = [['Surfaces', 'color.surface'], ['Text', 'color.text'], ['Icons', 'color.icon'], ['Edges', 'color.border'], ['States', 'color.state'], ['Focus', 'color.focus', 'color.ring-gap'],
    ['Fills', 'color.background'], ['Overlays', 'color.overlay'], ['Shadow colours', 'color.shadow'], ['Cooper', 'color.cooper'], ['Collaboration', 'color.collaboration'], ['Held old names', 'white']];
  const colourTokens = T.tokens.filter(t => t.section === 'colour');
  const holder = $('#tokens-groups');
  holder.innerHTML = GROUPS.map(([label, ...groups], gi) => {
    const toks = colourTokens.filter(t => groups.includes(t.group));
    if (!toks.length) return '';
    return `<details class="d-more"${gi < 2 ? ' open' : ''}><summary>${label} <span class="d-softer">(${toks.length})</span></summary><div class="d-table-wrap"><table class="d-table d-table--stack">
      <thead><tr><th scope="col" class="d-prev"><span class="ifs-sr-only">Preview</span></th><th scope="col">Name</th><th scope="col">Value</th><th scope="col">Use</th><th scope="col">Status</th></tr></thead><tbody>` +
      toks.map(t => `<tr><td class="d-prev"><span class="d-sw${isAlpha(t.values.comfortable) ? ' d-chip-sw--alpha' : ''}" aria-hidden="true" style="display:block"><i style="display:block;inline-size:100%;block-size:100%;border-radius:inherit;background:var(${t.name})"></i></span></td>
        <td><span class="d-namecell"><code>${t.name}</code><span data-copy="${t.name}"></span></span></td>
        <td data-label="Value" class="d-val"><code>${esc(fmt(t.values.comfortable))}</code>${t.alias ? `<br><span class="d-small d-softer">${t.alias}</span>` : ''}</td>
        <td data-label="Use" class="${USE[t.name] ? '' : 'd-softer'}">${esc(USE[t.name] || words(t.name))}</td>
        <td data-label="Status" data-status="${t.status}"></td></tr>`).join('') + '</tbody></table></div></details>';
  }).join('');
  holder.querySelectorAll('[data-status]').forEach(el => { const [type, label] = STATUS[el.dataset.status] || STATUS.stable; mount(el, h(IFS.Indicator, { type, size: 's' }, label)); });
  mountCopy(holder);
})();
