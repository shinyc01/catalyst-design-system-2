/* Overview pages (owner Dec 11, option B): a small picture on every Components card (drawn live by the kit), a picture per Foundations tile,
   a sketch per Patterns tile. Decoration only: aria-hidden and inert; the card text carries the meaning. */
(() => {
  const h = React.createElement, which = document.body.dataset.overview;

  if (which === 'components') {
    class Boundary extends React.Component { constructor(p) { super(p); this.state = { bad: false }; } static getDerivedStateFromError() { return { bad: true }; } render() { return this.state.bad ? null : this.props.children; } }
    const I = IFS, w = (k, el) => h('div', { style: { inlineSize: k } }, el), n = () => {};
    const opts = [{ value: 'a', label: 'Substations' }, { value: 'b', label: 'Fleet' }];
    const PIC = {
      Button: () => h(I.Button, { type: 'primary' }, 'Send for approval'),
      LinkButton: () => h(I.LinkButton, null, 'Open investment'),
      IconButton: () => h(React.Fragment, null, h(I.IconButton, { icon: 'system-search', label: 'Search' }), h(I.IconButton, { icon: 'system-settings', label: 'Settings', type: 'secondary' })),
      SplitButton: () => h(I.SplitButton, { size: 'm', items: [{ label: 'Save as draft' }] }, 'Save'),
      MenuButton: () => h(I.Menu, { label: 'Actions', trigger: h(I.Button, { type: 'secondary', iconRight: 'arrow-chevron-down' }, 'Actions'), items: [{ label: 'Edit' }] }), // the button-plus-menu pairing (no IFS.MenuButton)
      CircularMenu: () => h('div', { style: { position: 'relative', inlineSize: '12rem', blockSize: '9rem' } }, h('div', { style: { position: 'absolute', insetInlineStart: '50%', insetBlockStart: '50%' } }, h(I.CircularMenu, { actions: [{ direction: 'top', label: 'Edit' }, { direction: 'right', label: 'Copy' }, { direction: 'bottom', label: 'Delete' }, { direction: 'left', label: 'Link' }], onSelect: n, onClose: n }))),
      TextField: () => w('14rem', h(I.TextField, { label: 'Investment name', defaultValue: 'Substation 12 refurb' })),
      NumberField: () => w('10rem', h(I.NumberField, { label: 'Budget', format: 'currency', currency: 'USD', defaultValue: 1200000 })),
      TextArea: () => w('11rem', h(I.TextArea, { label: 'Business case', defaultValue: 'Replace two transformers before peak load.', rows: 2 })),
      PhoneField: () => w('14rem', h(I.PhoneField, { label: 'Phone' })),
      Select: () => w('12rem', h(I.Select, { label: 'Portfolio', options: opts, defaultValue: 'a', clearable: false })),
      MultiSelect: () => w('14rem', h(I.MultiSelect, { label: 'Portfolios', options: opts, defaultValue: ['a', 'b'] })),
      Combobox: () => w('12rem', h(I.Combobox, { label: 'Owner', options: opts, defaultValue: 'a' })),
      DatePicker: () => w('12rem', h(I.DatePicker, { label: 'Start date' })),
      TimePicker: () => w('10rem', h(I.TimePicker, { label: 'Start time' })),
      Checkbox: () => h(I.Checkbox, { defaultChecked: true }, 'Include deferred'),
      Radio: () => h(I.Radio, { checked: true, onChange: n }, 'This year'),
      Switch: () => h(I.Switch, { defaultChecked: true }, 'Show costs'),
      SegmentedControl: () => h(I.SegmentedControl, { defaultValue: 'm', options: [{ value: 'd', label: 'Day' }, { value: 'm', label: 'Month' }, { value: 'y', label: 'Year' }] }),
      Slider: () => w('14rem', h(I.Slider, { label: 'Risk tolerance', defaultValue: 40 })),
      Chip: () => h(I.Chip, null, 'Substations'),
      ChipRow: () => h(I.ChipRow || 'div', null, h(I.Chip, null, 'Substations'), h(I.Chip, null, 'Fleet')),
      Calendar: () => h(I.Calendar, null),
      IconPicker: () => w('12rem', h(I.IconPicker, { bare: true })),
      RequiredNote: () => h(I.RequiredNote),
      Search: () => w('14rem', h(I.Search, { placeholder: 'Search investments' })),
      SmartSearch: () => w('16rem', h(I.SmartSearch, { placeholder: 'Ask or search' })),
    };
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const el = e.target;
      const slot = el.querySelector('.ov-pic__one'); ReactDOM.createRoot(slot).render(h(Boundary, null, h(PIC[el.dataset.name])));
      setTimeout(() => { const box = el.getBoundingClientRect(), r = slot.getBoundingClientRect(); if (r.width && r.height) slot.style.transform = `scale(${Math.min(1, (box.width - 32) / r.width, (box.height - 24) / r.height)})`; }, 300);
    }), { rootMargin: '400px' });
    document.querySelectorAll('.d-comp').forEach(li => { if (!PIC[li.dataset.name]) return; const pic = document.createElement('div'); pic.className = 'ov-pic ov-pic--center'; pic.dataset.name = li.dataset.name; pic.setAttribute('aria-hidden', 'true'); pic.inert = true;
      pic.innerHTML = '<div class="ov-pic__one" data-sample></div>'; li.querySelector('.d-comp__link').prepend(pic); io.observe(pic); });
  }

  const cat = n => `var(--color-data-viz-categorical-${n})`;
  if (which === 'foundations') {
    const pics = {
      'colour': `<div class="ov-pic ov-pic--center">${['--color-surface-primary', '--color-surface-raised', '--color-text', '--color-icon-success', '--color-icon-warning', '--color-icon-danger'].map(v => `<i class="ov-sw" style="background:var(${v}, ${cat(1)})"></i>`).join('')}</div>`,
      'typography': `<div class="ov-pic ov-pic--center"><span class="ov-aa">Aa</span><span class="ov-lines" style="inline-size:40%"><i></i><i style="inline-size:80%"></i><i style="inline-size:60%"></i></span></div>`,
      'layout': `<div class="ov-pic ov-pic--center"><div class="ov-cols">${'<i></i>'.repeat(6)}</div></div>`,
      'shape': `<div class="ov-pic ov-pic--center">${['--radius-control', '--radius-card', '--radius-pill, 999px'].map(r => `<i class="ov-shape" style="border-radius:var(${r})"></i>`).join('')}</div>`,
      'motion': `<div class="ov-pic ov-pic--center"><svg viewBox="0 0 120 60" width="55%" aria-hidden="true"><path d="M5 55 C 45 55, 55 5, 115 5" fill="none" stroke="var(--color-text)" stroke-width="2"/><circle cx="115" cy="5" r="4" fill="${cat(1)}"/></svg></div>`,
      'icons': `<div class="ov-pic ov-pic--center" data-icons></div>`,
      'interaction': `<div class="ov-pic ov-pic--center" data-interaction></div>`,
      'content': `<div class="ov-pic ov-pic--center"><span class="ov-chip">Save changes</span><span class="ov-chip" style="text-decoration:line-through;opacity:.6">SAVE CHANGES</span></div>`,
      'a11y': `<div class="ov-pic ov-pic--center"><span class="ov-chip">4.5 : 1</span><span class="ov-chip">3 : 1</span></div>`,
      'dataviz': `<div class="ov-pic ov-pic--center"><div class="ov-bars">${[60, 90, 45, 75, 30].map((v, i) => `<i style="block-size:${v}%;background:${cat(i * 2 + 1)}"></i>`).join('')}</div></div>`,
      'system': `<div class="ov-pic ov-pic--center"><span class="ov-chip">Dark</span><span class="ov-chip">Light</span><span class="ov-chip">Compact</span></div>`,
      'tokens': `<div class="ov-pic ov-pic--center"><span class="ov-chip">--color-text</span><span class="ov-chip">--space-300</span></div>`,
    };
    document.querySelectorAll('.d-tile').forEach(t => { const id = ((t.getAttribute('href') || t.dataset.href || '').match(/([a-z0-9-]+)\.html$/) || [])[1]; if (pics[id]) t.insertAdjacentHTML('afterbegin', pics[id]); });
    const ic = document.querySelector('[data-icons]'); if (ic && IFS.Icon) ReactDOM.createRoot(ic).render(h(React.Fragment, null, ['system-search', 'system-settings', 'arrow-bar-left', 'system-notification'].map(n => h(IFS.Icon, { key: n, name: n, size: 24 }))));
    const ix = document.querySelector('[data-interaction]'); if (ix) ReactDOM.createRoot(ix).render(h(React.Fragment, null, h(IFS.Button, { type: 'secondary', 'data-state': 'hover', tabIndex: -1 }, 'Hover'), h(IFS.Button, { type: 'secondary', 'data-state': 'focus', tabIndex: -1 }, 'Focus')));
  }

  if (which === 'patterns') {
    const wire = (cols, rows, cells) => `<div class="ov-pic" aria-hidden="true"><div class="ov-wire" style="grid-template-columns:${cols};grid-template-rows:${rows}">${cells}</div></div>`;
    const pics = {
      'app-shell': wire('1fr 4fr', '1fr 5fr', '<i class="ov-acc" style="grid-column:1/3"></i><i></i><i style="background:transparent"></i>'),
      'page-headers': wire('1fr', '2fr 1fr 4fr', '<i class="ov-acc"></i><i></i><i style="background:transparent"></i>'),
      'tables': wire('1fr', 'repeat(6,1fr)', '<i class="ov-acc"></i>' + '<i></i>'.repeat(5)),
      'explore': wire('3fr 1fr', '1fr 5fr', '<i style="grid-column:1/3"></i><i style="background:' + cat(5) + ';opacity:.35"></i><i></i>'),
      'cooper': wire('3fr 2fr', '1fr', '<i style="background:transparent"></i><i class="ov-acc"></i>'),
    };
    document.querySelectorAll('.d-tile').forEach(t => { const id = ((t.getAttribute('href') || t.dataset.href || '').match(/([a-z0-9-]+)\.html$/) || [])[1]; if (pics[id]) t.insertAdjacentHTML('afterbegin', pics[id]); });
  }
})();
