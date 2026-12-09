/* Forms decisions on the site (owner Dec 7), drawn by the kit with assets/decided-fields.css:
   2-A read-only on TextField, TextArea and PhoneField; 2-B the NumberField preview (built on the TextField shell until the kit has it). */
(function () {
  const h = React.createElement; const I = IFS; const useS = React.useState;
  const lbl = t => h('span', { className: 'd-softer', style: { font: 'var(--font-label-s-regular)' } }, t);
  const col = (cap, ...kids) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-300)', inlineSize: '260px' } }, lbl(cap), ...kids);
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-600)', alignItems: 'flex-start' } }, ...kids);
  const F = { TextField: I.TextField, TextArea: I.TextArea, PhoneField: I.PhoneField };
  function readOnly(name) {
    const C = F[name];
    const p = name === 'TextArea' ? { label: 'Business case', defaultValue: 'Replaces two 1970s transformers at the end of their life.' }
      : name === 'PhoneField' ? { label: 'Site contact' } : { label: 'Investment name', defaultValue: 'North Substation upgrade' };
    return row(
      col('Read-only', h(C, { size: 'm', ...p, readOnly: true, description: 'Approved: editing is closed.' })),
      col('Editable', h(C, { size: 'm', ...p })),
      col('Disabled', h(C, { size: 'm', ...p, disabled: true })));
  }
  function NumberMock() {
    const [raw, setRaw] = useS('1250000'); const [focus, setFocus] = useS(false);
    const n = Number(String(raw).replace(/[^0-9.-]/g, ''));
    const valid = raw === '' || (!Number.isNaN(n) && /^-?[0-9,]*\.?[0-9]*$/.test(String(raw)));
    const err = !valid ? 'Enter a number, for example 1,250,000' : n < 0 ? 'Enter an amount of $0 or more' : n > 50000000 ? 'Enter an amount up to $50M (the program cap)' : undefined;
    const shown = focus || err || raw === '' ? raw : new Intl.NumberFormat('en-US').format(n);
    return h(I.TextField, { size: 'm', label: 'Budget for FY27', suffix: 'USD', inputMode: 'decimal', value: shown,
      onChange: v => setRaw(v), onFocus: () => { setFocus(true); setRaw(String(raw).replace(/,/g, '')); }, onBlur: () => setFocus(false),
      onKeyDown: e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); const step = e.shiftKey ? 100000 : 10000; const b = Number.isNaN(n) ? 0 : n; setRaw(String(Math.max(0, b + (e.key === 'ArrowUp' ? step : -step)))); } },
      error: err, description: err ? undefined : (raw === '' ? 'Whole dollars.' : `${I.format.money(n)} · ↑ / ↓ step $10K, Shift for $100K`) });
  }
  const number = row(
    col('Live (try 2500000, ↑ / ↓, −5 or 60000000)', h(NumberMock)),
    col('Read-only', h(I.TextField, { size: 'm', label: 'Approved budget', suffix: 'USD', defaultValue: '1,250,000', readOnly: true, description: '$1.25M' })));
  const mount = (id, el) => { const n = document.getElementById(id); if (n) { n.innerHTML = ''; ReactDOM.createRoot(n).render(el); } };
  document.querySelectorAll('[data-readonly-for]').forEach(n => mount(n.id, readOnly(n.getAttribute('data-readonly-for'))));
  mount('number-field-live', number);
})();
