/* Components section runtime: live kit renders from the kit's own gallery (assets/gallery.js), the density switch,
   "tokens it uses" (read from the kit's styles), the overview filter and thumbnails, and REVIEW MODE (internal):
   the review panel on each component page and the review index. Review UI only renders when review mode is on. */
(function () {
  const { h, ROOT, T, byName, mountCopy } = window.DOCS;
  const G = window.CATALYST_GALLERY || {};
  const C = window.CATALYST_COMPONENTS || { components: [], groups: [] };
  const REVIEW = window.DOCS.reviewOn();

  /* ---------- live renders ---------- */
  class Boundary extends React.Component {
    constructor(p) { super(p); this.state = { error: null }; }
    static getDerivedStateFromError(error) { return { error }; }
    render() { return this.state.error ? h('p', { className: 'd-soft' }, 'This example could not be drawn here.') : this.props.children; }
  }
  const entryOf = el => (G[el.dataset.gallery] || [])[+el.dataset.index];
  const mounted = new WeakMap();
  function mount(el, onDone) {
    const e = entryOf(el);
    if (!e || mounted.has(el)) return;
    el.innerHTML = '';
    const root = ReactDOM.createRoot(el);
    mounted.set(el, root);
    root.render(h(Boundary, null, h(e.render)));
    if (onDone) requestAnimationFrame(() => setTimeout(() => onDone(el), 60));
    if (el.dataset.rows) requestAnimationFrame(() => setTimeout(() => keepRows(el), 60));
  }

  /* ---------- Variants / Sizes / States (Dec 10 page format): one kit example, only the rows of that section ----------
     A row goes by its label: "sizes …" or "size=…" is a size row; a state word (hover, pressed, focus, disabled, loading,
     states …) a state row; every other row is a variant. A column-header row (labels only) always shows. An example with
     no row for the section hides; when none of the section's examples has one, its one-line note shows instead. */
  const rowKind = label => /\bsizes?\b|\bsize\s*[=:]/i.test(label) ? 'sizes'
    : /\bstates?\b|\b(rest|hover|pressed|focus|focused|disabled|loading|typing|read-?only|open)\b/i.test(label) ? 'states' : 'variants';
  function keepRows(el) {
    const kind = el.dataset.rows;
    const rows = [...el.querySelectorAll('.g-row')].filter(r => !r.parentElement.closest('.g-row'));
    const isHead = r => r.children.length && [...r.children].every(k => k.classList.contains('g-label'));
    let kept = 0;
    if (!rows.length) kept = kind === 'variants' ? 1 : 0; // an example without labelled rows is one look: a variant
    rows.forEach(r => {
      if (isHead(r)) return;
      const lab = (r.querySelector(':scope > .g-label') || {}).textContent || '';
      const keep = rowKind(lab) === kind;
      r.style.display = keep ? '' : 'none';
      if (keep) kept++;
    });
    if (!kept) rows.forEach(r => { r.style.display = 'none'; });
    const ex = el.closest('.d-example');
    if (ex) { ex.dataset.kept = kept ? 'yes' : 'no'; if (!kept) ex.hidden = true; }
    const sec = el.closest('.d-section');
    if (sec) {
      const all = [...sec.querySelectorAll(`.d-example[data-rows-of="${kind}"]`)];
      const none = sec.querySelector(`[data-rows-none="${kind}"]`);
      if (none && all.every(x => x.dataset.kept === 'no')) none.hidden = false;
    }
  }

  /* ---------- lists the kit opens at the end of <body> (open Select, DatePicker…) ----------
     The preview and the thumbnails hide every gallery row but the first, so a list opened in a hidden row has no field
     to sit under and lands in the window's corner. Those are hidden; on the overview (thumbnails only) every one is. */
  const isOverview = !!document.querySelector('.d-comp__thumb');
  function sweepFloats() {
    document.querySelectorAll('body > .ifs-floating, body > [style*="position: fixed"]').forEach(f => {
      if (f.closest('.d-search, .d-top')) return;
      const orphan = f.classList.contains('ifs-floating') && (f.style.width === '0px' || (f.style.left === '0px' && f.style.top === '4px'));
      if (orphan || (isOverview && !f.matches('[aria-live], .ifs-sr-only, .ifs-live'))) f.style.setProperty('display', 'none');
    });
  }
  new MutationObserver(() => requestAnimationFrame(sweepFloats)).observe(document.body, { childList: true, subtree: false, attributes: true, attributeFilter: ['style'], subtree: true });

  /* ---------- density: one switch for the preview and every example on the page ---------- */
  function DensitySwitch() {
    const [d, setD] = React.useState(document.documentElement.getAttribute('data-density') || 'comfortable');
    React.useEffect(() => { const f = e => setD(e.detail); window.addEventListener('docs-density', f); return () => window.removeEventListener('docs-density', f); }, []);
    React.useEffect(() => { document.querySelectorAll('.d-stage').forEach(s => s.setAttribute('data-density', d)); }, [d]);
    return h(IFS.SegmentedControl, { size: 's', value: d, onChange: setD, 'aria-label': 'Density', narrowSelect: false,
      options: [{ value: 'spacious', label: 'Spacious' }, { value: 'comfortable', label: 'Comfortable' }, { value: 'compact', label: 'Compact' }] });
  }

  /* ---------- tokens it uses: every var(--…) in the kit rules that style this component's classes ---------- */
  function blockClasses(stage) {
    const skip = /^ifs-(icon|sr-only|tooltip|visually|focus|page|stack|inline)/;
    for (const el of stage.querySelectorAll('[class*="ifs-"]')) {
      if (el.closest('.g-label')) continue;
      const cls = [...el.classList].filter(c => /^ifs-[a-z0-9-]+$/.test(c) && !c.includes('--') && !skip.test(c));
      if (cls.length) return cls;
    }
    return [];
  }
  function tokensFor(classes) {
    const found = new Set();
    const walk = rules => { for (const r of rules) {
      if (r.cssRules && !r.selectorText) { walk(r.cssRules); continue; }
      if (!r.selectorText || !classes.some(c => r.selectorText.includes('.' + c))) continue;
      for (const m of r.style.cssText.matchAll(/var\((--[\w-]+)/g)) found.add(m[1]);
      if (r.cssRules) walk(r.cssRules);
    } };
    for (const s of document.styleSheets) { if (!/ifs-ds\.css/.test(s.href || '')) continue; try { walk(s.cssRules); } catch (e) {} }
    return [...found].filter(n => byName.has(n)).sort();
  }
  function showTokens(stage) {
    const host = document.querySelector('[data-tokens-for]');
    if (!host) return;
    const cls = blockClasses(stage);
    const list = cls.length ? tokensFor(cls) : [];
    if (!list.length) { host.innerHTML = '<p class="d-soft">This part takes its look from the components inside it; their pages list the tokens.</p>'; return; }
    const sections = {};
    for (const n of list) { const s = byName.get(n).section; (sections[s] = sections[s] || []).push(n); }
    const label = { colour: 'Colour', typography: 'Type', layout: 'Size and space', shape: 'Shape and depth', motion: 'Motion', interaction: 'Focus', 'data-viz': 'Data visualisation', other: 'Other' };
    host.innerHTML = `<p class="d-soft">${list.length} tokens, read from the kit styles of <code>.${cls[0]}</code>. Select one to see its value in the token explorer.</p>` +
      Object.entries(sections).map(([s, ns]) => `<div class="d-tokgroup"><span class="d-tokgroup__label">${label[s] || s}</span><div class="d-rule__tokens">${ns.map(n => `<a class="d-tokchip" href="${ROOT}tokens.html?q=${encodeURIComponent(n)}"><code>${n}</code></a>`).join('')}</div></div>`).join('');
  }

  window.DOCS.showTokensFrom = showTokens; // the component page template's demo (component-page.js) reads its tokens with this

  /* ---------- preview theme (Dec 7): its own Dark / Light pick, next to the density switch (Carbon, Fluent 2) ----------
     It starts on the site theme and follows the site switch until someone picks here. Only the preview changes.
     Review mode shows the preview in Dark and Light side by side instead (no pick). */
  let preview = document.querySelector('.d-stage--preview');
  if (preview && REVIEW) {
    const pair = document.createElement('div');
    pair.className = 'd-preview-pair';
    preview.replaceWith(pair);
    const twin = preview.cloneNode(true);
    [['dark', 'Dark', preview], ['light', 'Light', twin]].forEach(([t, label, el]) => {
      const col = document.createElement('div');
      col.className = 'd-preview-pair__col';
      col.innerHTML = `<span class="d-preview-pair__label">${label}</span>`;
      el.setAttribute('data-theme', t);
      el.setAttribute('aria-label', el.getAttribute('aria-label') + ', ' + label);
      col.appendChild(el);
      pair.appendChild(col);
    });
    mount(twin);
  }
  function ThemePick() {
    const [t, setT] = React.useState(window.DOCS.getTheme());
    const [own, setOwn] = React.useState(false);
    React.useEffect(() => { const f = e => { if (!own) setT(e.detail); }; window.addEventListener('docs-theme', f); return () => window.removeEventListener('docs-theme', f); }, [own]);
    React.useEffect(() => { if (preview) preview.setAttribute('data-theme', t); }, [t]);
    return h(IFS.SegmentedControl, { size: 's', value: t, narrowSelect: false, 'aria-label': 'Preview theme', onChange: v => { setOwn(true); setT(v); },
      options: [{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }] });
  }
  const tp = document.querySelector('[data-theme-pick]');
  if (tp && preview && !REVIEW) ReactDOM.createRoot(tp).render(h(ThemePick));

  /* ---------- component page ---------- */
  if (preview) mount(preview, showTokens);
  else if (document.querySelector('[data-tokens-for]') && !document.querySelector('[data-playground], [data-cp-gallery-play]')) document.querySelector('[data-tokens-for]').innerHTML = '<p class="d-soft">No live example yet, so the tokens can’t be read here. See the kit notes under Props.</p>';
  const ds = document.querySelector('[data-density-switch]');
  if (ds) ReactDOM.createRoot(ds).render(h(DensitySwitch));
  // Examples mount as they come near the screen (some components draw a lot).
  const stages = [...document.querySelectorAll('.d-example .d-stage')];
  if (stages.length) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); mount(e.target); } }), { rootMargin: '600px 0px' });
    stages.forEach(s => io.observe(s));
  }
  mountCopy();

  /* ---------- tabs (Dec 7): Usage · Code · Accessibility, kit Tabs, deep-linkable ----------
     #usage, #code and #accessibility open their tab; any other #anchor opens the tab it sits in (old links such as #props
     land in Code). Picking a tab writes its name to the address without scrolling. "On this page" lists the open tab. */
  const tabHost = document.getElementById('d-tabs');
  const panels = [...document.querySelectorAll('.d-tabpanel')];
  if (tabHost && panels.length) {
    const TABS = panels.map(p => ({ value: p.dataset.tab, label: p.dataset.label }));
    const tabFor = id => { if (!id) return null; if (TABS.some(t => t.value === id)) return id; const el = document.getElementById(id); const p = el && el.closest('.d-tabpanel'); return p ? p.dataset.tab : null; };
    const hashId = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return location.hash.slice(1); } };
    let setTab = () => {};
    const show = v => {
      panels.forEach(p => { p.hidden = p.dataset.tab !== v; });
      // Examples in a tab that was hidden mount when it opens (their observer fires once they show).
      window.DOCS.buildToc();
    };
    show(tabFor(hashId()) || 'usage'); // before the tabs draw, so the other panels never flash
    function PageTabs() {
      const [v, setV] = React.useState(tabFor(hashId()) || 'usage');
      setTab = setV;
      React.useEffect(() => { show(v); }, [v]);
      React.useEffect(() => { // the kit Tabs has no per-tab ids: name each tab and point it at its panel
        tabHost.querySelectorAll('[role="tab"]').forEach(b => { const t = b.dataset.value; b.id = 'tabbtn-' + t; b.setAttribute('aria-controls', 'tab-' + t); });
        panels.forEach(p => p.setAttribute('aria-labelledby', 'tabbtn-' + p.dataset.tab));
      }, []);
      return h(IFS.Tabs, { items: TABS, value: v, size: 'l', 'aria-label': 'Component documentation', onChange: nv => {
        setV(nv); try { history.replaceState(null, '', '#' + nv); } catch (e) {}
      } });
    }
    ReactDOM.createRoot(tabHost).render(h(PageTabs));
    const goTo = (scrollToTabs) => {
      const id = hashId(); const t = tabFor(id);
      if (!t) return;
      setTab(t); show(t);
      requestAnimationFrame(() => {
        const target = TABS.some(x => x.value === id) ? tabHost : document.getElementById(id);
        if (target && (scrollToTabs || target !== tabHost)) target.scrollIntoView();
        // A tab name is also its first heading's id: the browser's own late jump to that heading would win, so land on the tabs again
        if (target === tabHost) setTimeout(() => tabHost.scrollIntoView(), 300);
      });
    };
    if (location.hash) goTo(true);
    window.addEventListener('hashchange', () => goTo(true));
  }

  // Do / Don't pairs for the hand-polished pages (assets/curated.js).
  document.querySelectorAll('[data-dd]').forEach(el => {
    const pairs = (window.CATALYST_DD || {})[el.dataset.dd];
    if (!pairs) return;
    ReactDOM.createRoot(el).render(h(React.Fragment, null, pairs.map((p, i) => h('div', { key: i, className: 'd-dd d-dd--' + p.kind },
      h('div', { className: 'd-dd__stage', inert: '' }, h(Boundary, null, p.render())),
      h('div', { className: 'd-dd__label' }, h('span', { className: 'd-dd__kind' }, h(IFS.Icon, { name: p.kind === 'do' ? 'status-success-filled' : 'status-error-filled', size: 16 }), p.kind === 'do' ? 'Do' : 'Don’t'),
        h('span', { className: 'd-dd__cap' }, p.cap), p.why ? h('span', { className: 'd-dd__why' }, p.why) : null)))));
  });

  /* ---------- overview: thumbnails + filter ---------- */
  const thumbs = [...document.querySelectorAll('.d-comp__thumb[data-gallery]')];
  if (thumbs.length) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); const inner = document.createElement('span'); inner.className = 'd-comp__thumb-inner'; inner.dataset.gallery = e.target.dataset.gallery; inner.dataset.index = e.target.dataset.index; e.target.appendChild(inner); e.target.setAttribute('inert', ''); mount(inner); } }), { rootMargin: '300px 0px' });
    thumbs.forEach(t => io.observe(t));
  }
  // Overview (Dec 7): the filter searches the core grid and the folded pattern parts and legacy lists; a fold with a match
  // opens while filtering and closes again when the filter is cleared (unless it was open before).
  const filterHost = document.getElementById('comp-filter');
  if (filterHost) {
    const folds = [...document.querySelectorAll('.d-more-list')];
    function Filter() {
      const [q, setQ] = React.useState('');
      const [count, setCount] = React.useState(C.components.length);
      const wasOpen = React.useRef(new Map(folds.map(f => [f, f.open])));
      React.useEffect(() => {
        const s = q.trim().toLowerCase(); let n = 0;
        document.querySelectorAll('.d-comp').forEach(li => { const show = !s || li.textContent.toLowerCase().includes(s); li.hidden = !show; if (show) n++; });
        document.querySelectorAll('.d-group').forEach(g => { g.hidden = ![...g.querySelectorAll('.d-comp')].some(li => !li.hidden); });
        folds.forEach(f => { const any = [...f.querySelectorAll('.d-comp')].some(li => !li.hidden); f.hidden = !!s && !any; if (!s) { f.open = wasOpen.current.get(f); } else if (any) f.open = true; });
        setCount(n);
      }, [q]);
      window.DOCS.useAnnounceCount(`${count} components`);
      const onPage = C.groups.filter(g => document.getElementById(g.id));
      return h('div', { className: 'd-filter__row' },
        h('div', { className: 'd-filter__field' }, h(IFS.Search, { placeholder: 'Filter components', value: q, onChange: v => setQ(typeof v === 'string' ? v : ''), 'aria-label': 'Filter components' })),
        h('span', { className: 'd-softer' }, q.trim() ? `${count} of ${C.components.length}` : `${filterHost.dataset.core || C.components.length} components, ${C.components.length} with parts`),
        h('nav', { className: 'd-filter__jump', 'aria-label': 'Groups' }, onPage.map(g => h('a', { key: g.n, href: '#' + g.id }, g.n <= 12 ? `${g.n} · ${g.title}` : g.title)),
          h('a', { href: '#more' }, 'Pattern parts and legacy')));
    }
    ReactDOM.createRoot(filterHost).render(h(Filter));
  }

  /* ================= REVIEW MODE (internal) ================= */
  if (!REVIEW) return;
  const LOCAL_KEY = 'catalyst-review-local';
  const STATUS = { 'not-reviewed': { label: 'Not reviewed', type: 'neutral' }, 'changes-proposed': { label: 'Changes proposed', type: 'warning' }, approved: { label: 'Approved', type: 'success' } };
  const readLocal = () => { try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '{}'); } catch (e) { return {}; } };
  const writeLocal = v => { try { localStorage.setItem(LOCAL_KEY, JSON.stringify(v)); } catch (e) {} };
  const reviewData = fetch(ROOT + 'data/review.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null);
  const merged = (data, name) => ({ ...(data.components[name] || {}), ...(readLocal()[name] || {}) });
  const groupTitle = (data, n) => { const g = data.groups.find(x => x.n === n); return g ? (n <= 12 ? `Group ${n} · ${g.title}` : g.title) : ''; };
  const fmtDate = d => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : d; };
  const pageUrl = p => ROOT + '../../' + p; // review pages live in prototypes/phase1-prep/, two levels above the site root

  function StatusBadge({ status }) { const s = STATUS[status] || STATUS['not-reviewed']; return h(IFS.Indicator, { type: s.type, size: 'xs' }, s.label); }

  // A decision's live options: its review page, cut down to that one decision (same origin, so the frame can be trimmed).
  function DecisionVisual({ visual }) {
    const ref = React.useRef(null);
    const [state, setState] = React.useState('loading');
    React.useEffect(() => {
      const f = ref.current; let ro, tries = 0, timer;
      const trim = () => {
        let doc; try { doc = f.contentDocument; } catch (e) { setState('blocked'); return; }
        if (!doc || !doc.body) return;
        const id = visual.id;
        // Dec 7 review pages (component-review/): one <section class="rv-rec" id="<decision id>"> per decision, with its options, pros and cons.
        const rec = doc.getElementById(id);
        const el = (rec && rec.classList.contains('rv-rec')) ? rec : [...doc.querySelectorAll('.rv-dec')].find(d => { const s = d.querySelector('strong, h3, h4'); return s && new RegExp(`(^|\\s)${id}(\\s|$|[·:])`).test(s.textContent); });
        if (!el) { if (++tries < 40) { timer = setTimeout(trim, 150); } else setState('missing'); return; }
        for (let n = el; n && n !== doc.body; n = n.parentElement) [...n.parentElement.children].forEach(s => { if (s !== n) s.style.display = 'none'; });
        el.querySelectorAll('.rv-pickline, .rv-why').forEach(x => { x.style.display = 'none'; });
        for (let n = el.parentElement; n && n !== doc.body; n = n.parentElement) { n.style.padding = '0'; n.style.margin = '0'; n.style.maxWidth = 'none'; }
        el.style.margin = '0';
        doc.body.style.margin = '0';
        doc.documentElement.style.overflowX = 'hidden';
        const fit = () => { f.style.height = Math.ceil(el.getBoundingClientRect().height + 4) + 'px'; };
        ro = new f.contentWindow.ResizeObserver(fit); ro.observe(el); fit();
        setState('ready');
      };
      const onLoad = () => trim();
      f.addEventListener('load', onLoad);
      return () => { f.removeEventListener('load', onLoad); clearTimeout(timer); if (ro) ro.disconnect(); };
    }, []);
    return h('div', { className: 'd-rv-visual' },
      state === 'loading' ? h('p', { className: 'd-softer' }, 'Loading the live options…') : null,
      state === 'missing' ? h('p', { className: 'd-soft' }, 'This decision has no live view on its review page. ', h('a', { href: pageUrl(visual.page), target: '_blank', rel: 'noopener' }, 'Open the review page')) : null,
      h('iframe', { ref, src: pageUrl(visual.page), title: `Live options for decision ${visual.id}`, loading: 'lazy', className: state === 'ready' ? 'is-ready' : '' }));
  }

  function Decision({ d, name }) {
    const [show, setShow] = React.useState(false);
    const opts = d.options || [];
    return h('article', { className: 'd-rv-dec' },
      h('div', { className: 'd-rv-dec__head' }, h('span', { className: 'd-rv-dec__id' }, d.id), h('h4', null, d.title)),
      d.pick ? h('p', { className: 'd-rv-dec__pick' }, h('b', null, 'Our pick: '), d.pick) : null,
      opts.length ? h('ol', { className: 'd-rv-opts' }, opts.map((o, i) => h('li', { key: i, className: o.pick ? 'is-pick' : '' },
        o.pick ? h(IFS.Badge, { color: 'green', size: 's' }, 'Our pick') : null, h('span', null, o.label)))) : null,
      d.why ? h('p', { className: 'd-rv-dec__why' }, h('b', null, 'Why: '), d.why) : null,
      d.shared && d.shared.filter(n => n !== name).length ? h('p', { className: 'd-softer' }, 'Also on: ', d.shared.filter(n => n !== name).join(', ')) : null,
      d.visual ? h('div', { className: 'd-rv-dec__actions' },
        h(IFS.Button, { type: 'secondary', size: 's', iconLeft: show ? 'arrow-chevron-up' : 'arrow-chevron-down', onClick: () => setShow(!show), 'aria-expanded': show }, show ? 'Hide live options' : 'Show live options'),
        h('a', { href: pageUrl(d.visual.page) + (d.visual.id ? '#' + d.visual.id : ''), target: '_blank', rel: 'noopener', className: 'd-rv-link' }, 'Open on the review page')) : null,
      show && d.visual ? h(DecisionVisual, { visual: d.visual }) : null);
  }

  function ReviewPanel({ name, data }) {
    const [entry, setEntry] = React.useState(merged(data, name));
    const local = readLocal()[name];
    const set = patch => { const all = readLocal(); all[name] = { ...(all[name] || {}), ...patch, ...(patch.status ? { statusSource: 'owner' } : {}) }; if (patch.status === 'approved' && !all[name].reviewed) all[name].reviewed = new Date().toISOString().slice(0, 10); writeLocal(all); setEntry(merged(data, name)); IFS.announce('Saved in this browser'); };
    const decisions = entry.decisions || [];
    return h('section', { className: 'd-rv', 'aria-label': 'Review' },
      h('div', { className: 'd-rv__head' },
        h('div', { className: 'd-rv__title' }, h('b', null, 'Review'), h('span', { className: 'd-softer' }, groupTitle(data, entry.group))),
        h(IFS.SegmentedControl, { size: 's', narrowSelect: false, 'aria-label': 'Review status', value: entry.status || 'not-reviewed', onChange: v => set({ status: v }),
          options: Object.entries(STATUS).map(([value, s]) => ({ value, label: s.label })) })),
      h('div', { className: 'd-rv__meta d-softer' },
        entry.reviewed ? `Reviewed ${fmtDate(entry.reviewed)}` : 'Not signed off yet', ' · ',
        decisions.length ? `${decisions.length} proposed decision${decisions.length > 1 ? 's' : ''}` : 'No open decisions', ' · ',
        local ? h('span', null, 'Your changes are saved in this browser. ', h('a', { href: ROOT + 'review/index.html#export' }, 'Export')) : h('a', { href: ROOT + 'review/index.html' }, 'All components')),
      decisions.length ? h('div', { className: 'd-rv__decisions' }, decisions.map(d => h(Decision, { key: d.id, d, name }))) : null,
      entry.decided ? h('div', { className: 'd-rv__decided' }, h('b', null, 'Already decided'), h('ul', null, entry.decided.map(d => h('li', { key: d.id }, `${d.id} · ${d.title}: ${d.outcome}`)))) : null,
      h('label', { className: 'd-rv__notes' }, h('span', null, 'Notes'),
        h('textarea', { rows: 2, defaultValue: entry.notes || '', placeholder: 'What to change, what to check…', onBlur: e => { if (e.target.value !== (entry.notes || '')) set({ notes: e.target.value }); } })));
  }

  const slot = document.getElementById('review-slot');
  reviewData.then(data => {
    if (!data) { if (slot) slot.innerHTML = '<p class="d-soft">Review data (data/review.json) not found. Run tools/gen-components.mjs.</p>'; return; }
    if (slot) ReactDOM.createRoot(slot).render(h(ReviewPanel, { name: slot.dataset.component, data }));
    document.querySelectorAll('[data-review-badge]').forEach(el => ReactDOM.createRoot(el).render(h(StatusBadge, { status: merged(data, el.dataset.reviewBadge).status })));
    const idx = document.getElementById('review-index');
    if (idx) ReactDOM.createRoot(idx).render(h(ReviewIndex, { data }));
  });

  function ReviewIndex({ data }) {
    const [filter, setFilter] = React.useState('all');
    const [tick, setTick] = React.useState(0);
    const rows = C.components.map(c => ({ ...c, r: merged(data, c.name) }));
    const count = s => rows.filter(x => (x.r.status || 'not-reviewed') === s).length;
    const openDecisions = new Set(rows.flatMap(x => (x.r.decisions || []).map(d => d.id))).size;
    const local = readLocal();
    const exportJson = () => {
      const out = JSON.parse(JSON.stringify(data));
      for (const [n, v] of Object.entries(readLocal())) out.components[n] = { ...(out.components[n] || {}), ...v };
      out.updated = new Date().toISOString();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2) + '\n'], { type: 'application/json' }));
      a.download = 'review.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    const shown = rows.filter(x => filter === 'all' || (x.r.status || 'not-reviewed') === filter || (filter === 'open' && (x.r.decisions || []).length));
    return h(React.Fragment, null,
      h('div', { className: 'd-rv-counts' },
        [['Components', rows.length], ['Not reviewed', count('not-reviewed')], ['Changes proposed', count('changes-proposed')], ['Approved', count('approved')], ['Open decisions', openDecisions]]
          .map(([l, n]) => h('div', { key: l, className: 'd-rv-count' }, h('b', null, n), h('span', null, l)))),
      h('div', { className: 'd-rv-progress', role: 'img', 'aria-label': `${count('approved')} of ${rows.length} approved` },
        h('span', { className: 'is-approved', style: { inlineSize: (count('approved') / rows.length * 100) + '%' } }),
        h('span', { className: 'is-proposed', style: { inlineSize: (count('changes-proposed') / rows.length * 100) + '%' } })),
      h('div', { className: 'd-rv-tools' },
        h(IFS.SegmentedControl, { size: 's', narrowSelect: false, 'aria-label': 'Show', value: filter, onChange: setFilter,
          options: [{ value: 'all', label: 'All' }, { value: 'open', label: 'With decisions' }, { value: 'not-reviewed', label: 'Not reviewed' }, { value: 'changes-proposed', label: 'Changes proposed' }, { value: 'approved', label: 'Approved' }] }),
        h('span', { id: 'export', className: 'd-rv-export' },
          Object.keys(local).length ? h('span', { className: 'd-softer' }, `${Object.keys(local).length} changed in this browser`) : null,
          h(IFS.Button, { type: 'secondary', size: 's', iconLeft: 'system-download', onClick: exportJson }, 'Export review.json'),
          Object.keys(local).length ? h(IFS.Button, { type: 'ghost', size: 's', onClick: () => { if (confirm('Clear the review changes saved in this browser?')) { writeLocal({}); setTick(tick + 1); location.reload(); } } }, 'Clear browser changes') : null)),
      data.groups.filter(g => shown.some(x => x.group === g.n)).map(g => {
        const gr = shown.filter(x => x.group === g.n);
        return h('section', { key: g.n, className: 'd-section d-rv-group', 'aria-labelledby': 'g-' + g.n },
          h('div', { className: 'd-group__head' }, h('h2', { id: 'g-' + g.n }, g.n <= 12 ? `${g.n} · ${g.title}` : g.title),
            h('span', { className: 'd-softer' }, `${gr.filter(x => x.r.status === 'approved').length} of ${gr.length} approved`),
            g.page ? h('a', { href: pageUrl(g.page), target: '_blank', rel: 'noopener' }, 'Group review page') : null),
          h('div', { className: 'd-table-wrap' }, h('table', { className: 'd-table d-table--stack' },
            h('thead', null, h('tr', null, ['Component', 'Status', 'Decisions', 'Reviewed', 'Notes'].map(t => h('th', { key: t, scope: 'col' }, t)))),
            h('tbody', null, gr.map(x => h('tr', { key: x.name },
              h('td', { 'data-label': 'Component' }, h('a', { href: ROOT + 'components/' + x.slug + '.html' }, x.name)),
              h('td', { 'data-label': 'Status' }, h(StatusBadge, { status: x.r.status })),
              h('td', { 'data-label': 'Decisions' }, (x.r.decisions || []).map(d => d.id).join(', ') || h('span', { className: 'd-softer' }, '—')),
              h('td', { 'data-label': 'Reviewed' }, fmtDate(x.r.reviewed) || h('span', { className: 'd-softer' }, '—')),
              h('td', { 'data-label': 'Notes', className: 'd-rv-note' }, x.r.notes || h('span', { className: 'd-softer' }, '—'))))))));
      }));
  }
})();
