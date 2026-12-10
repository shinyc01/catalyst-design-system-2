/* Component page template runtime, draft Dec 9 (Button first). Draws the live parts of a component page from its spec
   (window.CATALYST_PAGE, data/pages/<slug>.js). Everything is the real kit (IFS.*); the words stay in the HTML so the
   page reads and indexes without JavaScript.
   Pages without a spec use only the generic parts:
   - [data-cp-gallery-play]  the generic demo: the kit's gallery example in Dark and Light side by side, one of its rows at a time
   - [data-playground]      the playground: controls from spec.playground.controls, the component in Dark and Light side by side
   - [data-live="key"]       any live visual: spec.live[key]()
   - [data-states]           the states strip, with its own variant pick: spec.states
   - [data-anatomy]          the anatomy picture with numbered pins: spec.anatomy
   - [data-cp-dd]            Do / Don't pairs: spec.dd
   Tokens it uses: components.js reads them from the demo's Dark stage (DOCS.showTokensFrom). */
(function () {
  const { h, ROOT, byName } = window.DOCS;
  const S = window.CATALYST_PAGE || {};

  class Boundary extends React.Component {
    constructor(p) { super(p); this.state = { error: null }; }
    static getDerivedStateFromError(error) { return { error }; }
    render() { return this.state.error ? h('p', { className: 'd-soft' }, 'This example could not be drawn here.') : this.props.children; }
  }
  const draw = (el, node) => ReactDOM.createRoot(el).render(h(Boundary, null, node));
  const tokensFrom = el => { if (el && window.DOCS.showTokensFrom) setTimeout(() => window.DOCS.showTokensFrom(el), 80); };
  const THEMES = [['dark', 'Dark'], ['light', 'Light']];

  /* ---------- generic demo: the gallery example, one row at a time ---------- */
  // Rows of the example; a row of only labels is a column header (matrix examples): it always shows and is not picked.
  const allRows = el => el ? [...el.querySelectorAll('.g-row')].filter(r => !r.parentElement.closest('.g-row')) : [];
  const isHead = r => [...r.children].every(k => k.classList.contains('g-label'));
  const topRows = el => allRows(el).filter(r => !isHead(r));
  const nameOf = (r, i) => { const t = (r.querySelector(':scope > .g-label') || {}).textContent || ''; const s = t.trim(); return s ? s.charAt(0).toUpperCase() + s.slice(1) : `Example ${i + 1}`; };
  function GalleryPlay({ entry, name }) {
    const dark = React.useRef(null), light = React.useRef(null);
    const [rows, setRows] = React.useState([]);
    const [pick, setPick] = React.useState('0');
    const [matrix, setMatrix] = React.useState(false);
    const [stacked, setStacked] = React.useState(false);
    React.useEffect(() => {
      const t = setTimeout(() => {
        const el = dark.current;
        setRows(topRows(el).map(nameOf));
        const m = allRows(el).some(isHead);
        setMatrix(m);
        if (m) setStacked(true); // a grid of columns needs the full width
        tokensFrom(el);
      }, 60);
      return () => clearTimeout(t);
    }, []);
    // Too wide for half the column (tables, charts, headers): Dark above Light, each full width.
    React.useLayoutEffect(() => { const el = dark.current; if (el && !stacked && el.scrollWidth > el.clientWidth + 2) setStacked(true); }, [pick, rows]);
    React.useEffect(() => {
      [dark.current, light.current].forEach(el => topRows(el).forEach((r, i) => { r.style.display = rows.length > 1 && String(i) !== pick ? 'none' : ''; }));
    }, [pick, rows]);
    const options = rows.map((label, i) => ({ value: String(i), label }));
    const short = rows.length <= 5 && rows.join('').length <= 64;
    return h('div', { className: 'cp-play' + (rows.length > 1 && !matrix ? ' cp-play--picked' : '') + (matrix ? ' cp-play--matrix' : '') },
      rows.length > 1 ? h('div', { className: 'cp-play__controls' },
        h('div', { className: 'cp-play__control' },
          h('span', { className: 'cp-label', id: 'pg-row' }, 'Show'),
          short ? h(IFS.SegmentedControl, { size: 's', value: pick, 'aria-labelledby': 'pg-row', onChange: setPick, options })
            : h('div', { className: 'cp-play__select' }, h(IFS.Select, { clearable: false, value: pick, onChange: v => setPick(String(v)), options, 'aria-labelledby': 'pg-row' })))) : null,
      h('div', { className: 'cp-play__pair' + (stacked ? ' cp-play__pair--stacked' : '') }, THEMES.map(([t, label]) =>
        h('div', { key: t, className: 'cp-play__col' },
          h('span', { className: 'cp-label' }, label),
          h('div', { ref: t === 'dark' ? dark : light, className: 'cp-stage cp-play__stage cp-play__stage--gallery', 'data-theme': t, 'data-sample': '', role: 'region', 'aria-label': `${name} demo, ${label}` },
            h(Boundary, null, h(entry.render)))))));
  }
  const gp = document.querySelector('[data-cp-gallery-play]');
  const gEntry = gp && ((window.CATALYST_GALLERY || {})[gp.dataset.gallery] || [])[+gp.dataset.index];
  if (gEntry) { gp.innerHTML = ''; draw(gp, h(GalleryPlay, { entry: gEntry, name: gp.dataset.name })); }

  /* ---------- playground ---------- */
  function Playground() {
    const P = S.playground;
    const [v, setV] = React.useState(Object.fromEntries(P.controls.map(c => [c.prop, c.default])));
    const [log, setLog] = React.useState('');
    const set = (k, val) => setV(o => ({ ...o, [k]: val }));
    const onAction = text => { setLog(text); IFS.announce && IFS.announce(text); };
    const seg = P.controls.filter(c => c.kind === 'segmented');
    const sw = P.controls.filter(c => c.kind === 'switch');
    const code = P.code(v);
    const darkStage = React.useRef(null);
    React.useEffect(() => { tokensFrom(darkStage.current); }, []);
    return h('div', { className: 'cp-play' },
      h('div', { className: 'cp-play__controls' },
        seg.map(c => h('div', { key: c.prop, className: 'cp-play__control' },
          h('span', { className: 'cp-label', id: 'pg-' + c.prop }, c.label),
          h(IFS.SegmentedControl, { size: 's', value: v[c.prop], 'aria-labelledby': 'pg-' + c.prop,
            onChange: val => set(c.prop, val), options: c.options }))),
        h('div', { className: 'cp-play__switches' }, sw.map(c => h(IFS.Switch, { key: c.prop, checked: !!v[c.prop], onChange: val => set(c.prop, !!val) }, c.label)))),
      h('div', { className: 'cp-play__pair' }, [['dark', 'Dark'], ['light', 'Light']].map(([t, label]) =>
        h('div', { key: t, className: 'cp-play__col' },
          h('span', { className: 'cp-label' }, label),
          h('div', { ref: t === 'dark' ? darkStage : null, className: 'cp-stage cp-play__stage', 'data-theme': t, 'data-sample': '', role: 'region', 'aria-label': `${S.name} playground, ${label}` },
            h(Boundary, null, P.render(v, onAction)))))),
      h('div', { className: 'cp-play__foot' },
        h('div', { className: 'cp-play__code' }, h('code', null, code), h(window.DOCS.CopyButton, { text: code, label: 'Copy code' })),
        h('span', { className: 'cp-play__log', 'aria-hidden': 'true' }, log)));
  }
  const pg = document.querySelector('[data-playground]');
  if (pg && S.playground) draw(pg, h(Playground));

  /* ---------- live visuals ---------- */
  // fam-* keys: the button family table every button page shares (assets/button-family.js, Dec 10).
  const LIVE = Object.assign({}, window.CATALYST_FAMILY_LIVE || {}, S.live || {});
  document.querySelectorAll('[data-live]').forEach(el => {
    const f = LIVE[el.dataset.live];
    if (f) { el.innerHTML = ''; draw(el, f()); }
  });

  // Small kit icons in headings (When to use / When not to use)
  document.querySelectorAll('[data-live-icon]').forEach(el => draw(el, h(IFS.Icon, { name: el.dataset.liveIcon === 'yes' ? 'status-success-filled' : 'status-error-filled', size: 16 })));

  /* ---------- states strip ---------- */
  function States() {
    const st = S.states;
    const [t, setT] = React.useState(st.default);
    // Dec 10: States is its own section (its h2 is in the page); the strip keeps its own variant pick.
    return h(React.Fragment, null,
      st.variants && st.variants.length > 1 ? h('div', { className: 'cp-sub-head' },
        h('span', { className: 'cp-label', id: 'states-of' }, 'Show the states of'),
        h(IFS.SegmentedControl, { size: 's', value: t, onChange: setT, 'aria-labelledby': 'states-of', options: st.variants })) : null,
      h('div', { className: 'cp-states', 'data-sample': '' }, st.items.map(s => h('div', { key: s.name, className: 'cp-state' },
        h('div', { className: 'cp-state__visual', inert: '' }, h(Boundary, null, s.render(t))),
        h('div', { className: 'cp-state__text' }, h('b', null, s.name), h('span', null, s.text))))));
  }
  const stHost = document.querySelector('[data-states]');
  if (stHost && S.states) draw(stHost, h(States));

  /* ---------- anatomy: pins measured from the real parts ---------- */
  const an = document.querySelector('[data-anatomy]');
  if (an && S.anatomy) {
    const zoom = document.createElement('div');
    zoom.className = 'cp-anat__zoom';
    an.appendChild(zoom);
    draw(zoom, S.anatomy.render());
    const place = () => {
      an.querySelectorAll('.cp-anat__pin').forEach(p => p.remove());
      const box = an.getBoundingClientRect();
      const rtl = getComputedStyle(an).direction === 'rtl';
      const gap = 32; // pin line length: picture geometry, not a token
      const whole = an.querySelector(S.anatomy.parts[0].selector);
      const top = whole ? whole.getBoundingClientRect().top - gap : 0; // every pin above the component sits on one line
      S.anatomy.parts.forEach((part, i) => {
        const el = an.querySelector(part.selector);
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = part.at === 'start' ? (rtl ? r.right - 12 : r.left + 12) : r.left + r.width / 2;
        const pin = document.createElement('span');
        pin.className = 'cp-anat__pin' + (part.below ? ' cp-anat__pin--below' : '');
        pin.innerHTML = `<b aria-hidden="true">${i + 1}</b><i></i>`;
        pin.style.insetInlineStart = (rtl ? box.right - x : x - box.left) + 'px';
        if (part.below) { pin.style.insetBlockStart = (r.bottom - box.top) + 'px'; pin.style.blockSize = gap + 'px'; }
        else { pin.style.insetBlockStart = (top - box.top) + 'px'; pin.style.blockSize = (r.top - top) + 'px'; }
        an.appendChild(pin);
      });
    };
    requestAnimationFrame(() => setTimeout(place, 80));
    new ResizeObserver(() => place()).observe(an);
    window.addEventListener('docs-density', () => setTimeout(place, 80));
  }

  /* ---------- kit anatomy (Dec 10): charts and chat panels, pinned on the kit's own render ----------
     data-kit-anatomy = { root, parts: [{ name, sel, own }] } (gen-components.mjs KIT_ANATOMY). The main picture is the root (card or
     panel) of the gallery example with the most parts; each part found elsewhere (own: the loading and empty states) gets its own
     picture. Parts the component doesn't have leave the list, and the rest are numbered in order. */
  const ka = document.querySelector('[data-kit-anatomy]');
  const kaEntry = ka && ((window.CATALYST_GALLERY || {})[ka.dataset.gallery] || [])[+ka.dataset.index];
  if (kaEntry) {
    const spec = JSON.parse(ka.dataset.kitAnatomy);
    const list = ka.parentElement.querySelector('.cp-anat__list');
    const wait = ms => new Promise(r => setTimeout(r, ms));
    // Keep one element of the render: hide its siblings at every level up to the picture.
    const isolate = (pic, keep) => { for (let n = keep; n && n !== pic && n.parentElement; n = n.parentElement) [...n.parentElement.children].forEach(x => { if (x !== n) x.style.display = 'none'; }); };
    const picture = async () => {
      const pic = document.createElement('div');
      pic.className = 'cp-stage cp-anat__kit';
      pic.setAttribute('data-sample', '');
      pic.inert = true;
      ka.appendChild(pic);
      const host = document.createElement('div');
      pic.appendChild(host);
      draw(host, h(kaEntry.render));
      await wait(300);
      return pic;
    };
    const pinIn = (pic, root, items) => { // items: [{ el, n }]
      pic.querySelectorAll(':scope > .cp-anat__pin').forEach(p => p.remove());
      const box = pic.getBoundingClientRect(), rtl = getComputedStyle(pic).direction === 'rtl';
      const gap = 32, apart = 28; // pin line length and the least distance between two pins: picture geometry, not tokens
      const top = root.getBoundingClientRect().top - gap;
      const xs = [];
      items.forEach(({ el, n }) => {
        const r = el.getBoundingClientRect();
        if (!r.width && !r.height) return;
        let x = r.left + r.width / 2; // the middle of the part; pins that would touch move apart
        while (xs.some(v => Math.abs(v - x) < apart)) x += apart;
        xs.push(x);
        const pin = document.createElement('span');
        pin.className = 'cp-anat__pin';
        pin.innerHTML = `<b aria-hidden="true">${n}</b><i></i>`;
        pin.style.insetInlineStart = (rtl ? box.right - x : x - box.left) + 'px';
        pin.style.insetBlockStart = (top - box.top) + 'px';
        pin.style.blockSize = Math.max(gap, r.top - top) + 'px';
        pic.appendChild(pin);
      });
    };
    (async () => {
      ka.innerHTML = '';
      const shots = []; // { pic, root, parts: [index] }
      const found = new Set();
      const main = await picture();
      const roots = [...main.querySelectorAll(spec.root)];
      const score = r => spec.parts.filter(p => !p.own && r.querySelector(p.sel)).length;
      const best = roots.reduce((a, r) => (!a || score(r) > score(a) ? r : a), null);
      if (best && score(best)) {
        isolate(main, best);
        const ps = spec.parts.map((p, i) => i).filter(i => !spec.parts[i].own && best.querySelector(spec.parts[i].sel));
        ps.forEach(i => found.add(i));
        shots.push({ pic: main, root: best, parts: ps.map(i => [i, best.querySelector(spec.parts[i].sel)]) });
      } else main.remove();
      for (const [i, p] of spec.parts.entries()) {
        if (found.has(i)) continue;
        for (const sel of p.sel.split(',').map(x => x.trim())) {
          const pic = await picture();
          const el = pic.querySelector(sel);
          if (!el) { pic.remove(); continue; }
          const root = el.closest(spec.root) || el;
          isolate(pic, root);
          found.add(i);
          shots.push({ pic, root, parts: [[i, el]] });
        }
      }
      // Number the parts that are there, in list order; drop the rest from the list.
      const num = new Map();
      spec.parts.forEach((p, i) => { const li = list && list.querySelector(`[data-part="${i}"]`); if (!found.has(i)) { if (li) li.remove(); } else num.set(i, num.size + 1); });
      const place = () => shots.forEach(s => pinIn(s.pic, s.root, s.parts.map(([i, el]) => ({ el, n: num.get(i) }))));
      requestAnimationFrame(() => setTimeout(place, 80));
      const ro = new ResizeObserver(() => place());
      shots.forEach(s => ro.observe(s.pic));
      window.addEventListener('docs-density', () => setTimeout(place, 80));
    })();
  }

  /* ---------- Do / Don't ---------- */
  const dd = document.querySelector('[data-cp-dd]');
  if (dd && S.dd) draw(dd, h(React.Fragment, null, S.dd.map((p, i) => h('div', { key: i, className: 'd-dd d-dd--' + p.kind },
    h('div', { className: 'd-dd__stage', inert: '', 'data-sample': '' }, h(Boundary, null, p.render())),
    h('div', { className: 'd-dd__label' },
      h('span', { className: 'd-dd__kind' }, h(IFS.Icon, { name: p.kind === 'do' ? 'status-success-filled' : 'status-error-filled', size: 16 }), p.kind === 'do' ? 'Do' : 'Don’t'),
      h('span', { className: 'd-dd__cap' }, p.cap), p.why ? h('span', { className: 'd-dd__why' }, p.why) : null)))));

})();
