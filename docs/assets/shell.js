/* Shared shell for the Catalyst docs site: top bar (brand, the seven sections, search, review switch), the
   section's own side nav (every planned page; pages not built yet show "Later", never a broken link),
   "On this page", copy buttons, site search (Pagefind; "/" or Ctrl/Cmd K) and small helpers.
   Rendered with the kit itself (window.IFS + React) where the kit has a component. */
(function () {
  const ROOT = document.body.dataset.root || './';
  const PAGE = document.body.dataset.page || '';
  const h = React.createElement;
  const KIT_URL = 'https://github.com/shinyc01/catalyst-design-system-2';
  // "rule x.y" links open the synced copy of the kit's rules (tools/sync-kit.mjs → kit/guide/), one anchor per rule (#r-7-3).
  const RULES_URL = ROOT + 'kit/guide/rules.html';
  // The release status every page shows. One place: flip it at each release.
  // The kit's own version (IFS.version), so the badge never drifts from the kit the site was built with.
  const KIT_VERSION = (window.IFS && window.IFS.version) || '';
  const STATUS = { label: 'Stable · ' + KIT_VERSION, type: 'success' };
  // Kept for the foundation pages that read it. The site's own links say "Figma library: link at launch" until the
  // library's company-wide address is set (no internal links on the public site).
  const FIGMA_URL = 'https://www.figma.com/design/9lxif60RChvaNlfq4K3TBB';
  // The public copy (the kit's docs/, made by tools/make-public.mjs) sets this to true: the safe, stable site to send to anyone.
  const PUBLIC_SITE = true;
  const IS_LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

  /* ---------- Review mode (internal, temporary): on by default on this machine, remembered ---------- */
  const REVIEW_KEY = 'catalyst-docs-review';
  // The public copy (the kit's docs/, data/components.js public: true) ships no review data, so review mode never turns on there.
  const isPublic = PUBLIC_SITE || !!(window.CATALYST_COMPONENTS && window.CATALYST_COMPONENTS.public);
  const reviewAllowed = !isPublic && (IS_LOCAL || /[?&]review=1\b/.test(location.search));
  function reviewOn() {
    if (!reviewAllowed) return false;
    try { const v = localStorage.getItem(REVIEW_KEY); return v ? v === 'on' : IS_LOCAL; } catch (e) { return IS_LOCAL; }
  }
  document.documentElement.toggleAttribute('data-review', reviewOn());

  /* ---------- Theme (Dec 7): one site-wide switch, remembered, default Dark (the product default) ----------
     Light is the kit's own Light theme (rule 1.5; assets/light.css is a copy of the kit's src/theme-light.css). The page head applies the remembered pick
     before first paint (tools/lib.mjs themeHead); this is the switch. Live examples follow it; a component page's preview
     can pick its own (components.js listens for "docs-theme"). */
  const THEME_KEY = 'catalyst-docs-theme';
  function getTheme() { try { return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'; } catch (e) { return 'dark'; } }
  function setTheme(t) {
    if (t === 'light') document.documentElement.setAttribute('data-theme', 'light'); else document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    window.dispatchEvent(new CustomEvent('docs-theme', { detail: t }));
  }
  if (getTheme() === 'light') document.documentElement.setAttribute('data-theme', 'light');

  /* ---------- Density (Dec 7): the site reads at Spacious, live examples at the product's Comfortable ----------
     The kit scopes density by the data-density attribute on any element (IFS.setDensity sets it on <html>). <html> stays
     Comfortable, so anything the kit opens at the end of <body> (menus, tooltips from an example) keeps product size; the top
     bar, side nav and main column are Spacious; every live example container is set back to Comfortable here, also when it
     is drawn later. A container that sets its own density (the density switches) keeps it. */
  // Site density switch (owner Dec 7): one pick sets the whole site, reading text and every live example alike; remembered.
  const DENSITY_KEY = 'catalyst-docs-density';
  const DENSITIES = ['compact', 'comfortable', 'spacious'];
  function getDensity() { try { const v = localStorage.getItem(DENSITY_KEY); return DENSITIES.includes(v) ? v : 'spacious'; } catch (e) { return 'spacious'; } }
  let siteDensity = getDensity();
  const EXAMPLES = '.d-stage, .d-dd__stage, .d-hero__stage, .d-showcase__stage, [data-sample], .d-level__stage, .d-levels, .d-comp__thumb, [data-chart], [data-t], .d-ic-stage, .d-mo-stage, .d-mo-box__stage, .d-mo-dist, .d-mo-arrive, .d-mo-skel, .d-ct-stage, .d-ct-col, .d-ct-cooper, .d-ct-limits, .d-ix-stage, .d-ix-ladder';
  // (the foundation pages' own example hosts: charts, target sizes, icon, motion, content and interaction stages)
  function markExamples(scope) {
    if (scope.matches && scope.matches(EXAMPLES) && !scope.hasAttribute('data-density')) scope.setAttribute('data-density', siteDensity);
    if (scope.querySelectorAll) scope.querySelectorAll(EXAMPLES).forEach(el => { if (!el.hasAttribute('data-density')) el.setAttribute('data-density', siteDensity); });
  }
  function setSiteDensity(d) {
    siteDensity = d;
    document.documentElement.setAttribute('data-density', d); // menus and tooltips the kit opens at the end of <body>
    ['d-top', 'd-nav', 'main'].forEach(id => { const el = document.getElementById(id); if (el) el.setAttribute('data-density', d); });
    document.querySelectorAll(EXAMPLES).forEach(el => el.setAttribute('data-density', d));
    document.querySelectorAll('[data-density]').forEach(el => { if (el !== document.documentElement) el.setAttribute('data-density', d); });
    try { localStorage.setItem(DENSITY_KEY, d); } catch (e) {}
    window.dispatchEvent(new CustomEvent('docs-density', { detail: d }));
  }
  document.documentElement.setAttribute('data-density', siteDensity);
  ['d-top', 'd-nav', 'main'].forEach(id => { const el = document.getElementById(id); if (el) el.setAttribute('data-density', siteDensity); });
  markExamples(document);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) markExamples(n); }))).observe(document.body, { childList: true, subtree: true });

  /* ---------- Site map ---------- */
  const FOUNDATIONS = [
    { sub: 'Visual', items: [
      { id: 'colour', n: 1, label: 'Colour', href: 'foundations/colour.html', built: true },
      { id: 'typography', n: 2, label: 'Typography', href: 'foundations/typography.html', built: true },
      { id: 'layout', n: 3, label: 'Layout and space', href: 'foundations/layout.html', built: true },
      { id: 'shape', n: 4, label: 'Shape and depth', href: 'foundations/shape.html', built: true },
      { id: 'motion', n: 5, label: 'Motion', href: 'foundations/motion.html', built: true },
      { id: 'icons', n: 6, label: 'Iconography and imagery', href: 'foundations/icons.html', built: true },
    ] },
    { sub: 'Behaviour', items: [{ id: 'interaction', n: 7, label: 'Interaction and states', href: 'foundations/interaction.html', built: true }] },
    { sub: 'System-wide', items: [
      { id: 'content', n: 8, label: 'Content', href: 'foundations/content.html', built: true },
      { id: 'a11y', n: 9, label: 'Accessibility', href: 'foundations/a11y.html', built: true },
      { id: 'dataviz', n: 10, label: 'Data visualisation', href: 'foundations/dataviz.html', built: true },
      { id: 'system', n: 11, label: 'Tokens and system', href: 'foundations/system.html', built: true },
      { id: 'tokens', label: 'Token explorer', href: 'tokens.html', built: true, indent: true }, // Dec 7: moved here from its own Tokens section
    ] },
  ];
  const PATTERNS = [
    { id: 'patterns', label: 'Overview', href: 'patterns/index.html', built: true },
    { id: 'explore', label: 'Explore map and panels', href: 'patterns/explore.html', built: true },
    { id: 'cooper', label: 'Cooper', href: 'patterns/cooper.html', built: true },
    { id: 'page-headers', label: 'Page headers', href: 'patterns/page-headers.html', built: true },
    { id: 'tables', label: 'Tables', href: 'patterns/tables.html', built: true },
    { id: 'forms', label: 'Forms', href: 'patterns/forms.html', built: true },
    { id: 'app-shell', label: 'App shell', href: 'patterns/app-shell.html', built: true },
    { id: 'p-nav', label: 'Nav bar and shell', later: true }, { id: 'p-approval', label: 'Approval chain', later: true },
    { id: 'p-comments', label: 'Comments and collaboration', later: true }, { id: 'p-documents', label: 'Documents and evidence', later: true },
    { id: 'p-widgets', label: 'Widget builder', later: true }, { id: 'p-activity', label: 'Activity and versions', later: true },
  ];
  // The section list. NAV keeps the shape the foundation pages read (a "Foundations" group with subs).
  const NAV = [
    { id: 'home', title: 'Home', href: 'index.html', items: [{ id: 'home', label: 'Home', href: 'index.html', built: true }] },
    { id: 'start', title: 'Get started', href: 'get-started.html', items: [
      { id: 'start', label: 'Overview', href: 'get-started.html', built: true },
      { id: 'start-design', label: 'For designers', href: 'start/design.html', built: true },
      { id: 'start-build', label: 'For developers', href: 'start/build.html', built: true },
      { id: 'start-prototype', label: 'Make a prototype', href: 'start/prototype.html', built: true },
    ] },
    { id: 'foundations', title: 'Foundations', href: 'foundations/index.html', overview: { id: 'foundations', label: 'Overview', href: 'foundations/index.html', built: true }, subs: FOUNDATIONS },
    { id: 'components', title: 'Components', href: 'components/index.html', items: [{ id: 'components', label: 'Overview', href: 'components/index.html', built: true }] },
    // Owner Dec 11: the public copy (tools/make-public.mjs) keeps only the Patterns overview; every pattern page shows as a
    // disabled row there until the pattern review.
    { id: 'patterns', title: 'Patterns', href: 'patterns/index.html', items: PUBLIC_SITE ? PATTERNS.map(it => it.id === 'patterns' || !it.built ? it : { ...it, built: false }) : PATTERNS },
    { id: 'resources', title: 'Resources', href: 'resources/index.html', items: [
      { id: 'resources', label: 'Overview', href: 'resources/index.html', built: true },
      { id: 'whats-new', label: 'What’s new', href: 'resources/whats-new.html', built: true },
      { id: 'roadmap', label: 'Roadmap', href: 'resources/index.html#roadmap', built: true },
      { id: 'kit', label: 'Kit on GitHub', ext: KIT_URL },
      { id: 'rules', label: 'The rulebook', href: 'kit/guide/rules.html', built: true },
    ] },
  ];
  const foundationIds = FOUNDATIONS.flatMap(s => s.items.map(i => i.id));
  const SECTION = document.body.dataset.section || (foundationIds.includes(PAGE) ? 'foundations' : PAGE === 'home' ? 'home' : '');
  document.body.dataset.section = SECTION;

  /* ---------- Chrome (Dec 10, round 2): the kit's own NavBar and SideNav, drawn by the kit, untouched ----------
     The site only places them: the bar sticks to the top, the side nav sticks below it as tall as the window.
     Below md (1024) the side nav works like the kit AppShell's: a rail that expands over the content (outside click / Esc close it).
     The SideNav has no numbers prop, so the foundation numbers live in each page's eyebrow only. */
  function navRow(it) {
    if (it.ext) return { id: 'ext-' + it.id, href: it.ext, label: it.label };
    if (!it.built) return { id: 'soon-' + it.id, disabled: true, label: it.label + (it.later ? ' (later)' : ' (coming next)') };
    return { id: it.href.includes('#') ? it.id + '#' : it.id, href: ROOT + it.href, label: it.label };
  }
  function sectionItems(sec) {
    if (sec.subs) return (sec.overview ? [navRow(sec.overview)] : []).concat(sec.subs.map(s => ({ type: 'section', id: 'sub-' + s.sub, label: s.sub, items: s.items.map(navRow) })));
    let items = sec.items.map(navRow);
    const C = window.CATALYST_COMPONENTS;
    if (sec.id === 'components' && C) items = items.concat(C.groups.map(g => ({ id: 'g-' + g.n, label: g.title,
      children: C.components.filter(c => c.group === g.n).concat((C.extras || []).filter(c => c.group === g.n))
        .map(c => navRow({ id: c.slug, label: c.label || c.name, href: 'components/' + c.slug + '.html', built: true })) })));
    if (sec.id === 'review' && C) items = [navRow({ id: 'review', label: 'All components', href: 'review/index.html', built: true }),
      { type: 'section', id: 'sub-groups', label: 'Groups', items: C.groups.map(g => navRow({ id: 'rg-' + g.n, label: g.title, href: 'review/index.html#g-' + g.n, built: true })) }];
    return items;
  }
  const narrowMq = window.matchMedia('(max-width: 1023.98px)');
  function DocsSideNav({ sec, host }) {
    const [collapsed, setCollapsed] = React.useState(narrowMq.matches);
    React.useEffect(() => { const f = () => setCollapsed(narrowMq.matches); narrowMq.addEventListener('change', f); return () => narrowMq.removeEventListener('change', f); }, []);
    React.useEffect(() => {
      host.querySelectorAll('a.ifs-tree__row[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
      if (collapsed || !narrowMq.matches) return undefined;
      const out = e => { if (!host.contains(e.target)) setCollapsed(true); };
      const esc = e => { if (e.key === 'Escape') setCollapsed(true); };
      document.addEventListener('pointerdown', out); document.addEventListener('keydown', esc);
      return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', esc); };
    }, [collapsed]);
    React.useEffect(() => { // the current row in view
      const cur = host.querySelector('[aria-current="page"]'), box = host.querySelector('.ifs-sidenav');
      if (cur && box) { const r = cur.getBoundingClientRect(), b = box.getBoundingClientRect(); if (r.bottom > b.bottom - 40) box.scrollTop += r.top - b.top - b.height / 3; }
    }, []);
    return h(IFS.SideNav, { title: sec.title, items: sectionItems(sec), defaultValue: PAGE, collapsed, onCollapsedChange: setCollapsed });
  }
  // The page markup has <header id="d-top"> and <nav id="d-nav">; the kit draws its own <header> and <nav>, so these become plain holders.
  const holder = id => { const old = document.getElementById(id); const el = document.createElement('div'); el.id = id; el.className = old.className;
    if (old.dataset.density) el.setAttribute('data-density', old.dataset.density); old.replaceWith(el); return el; };
  const top = holder('d-top');
  const nav = holder('d-nav');
  const sec = NAV.find(s => s.id === SECTION) || (SECTION === 'review' ? { id: 'review', title: 'Review', items: [] } : null);
  const hasSide = sec && SECTION !== 'home';
  if (!hasSide) document.body.classList.add('d-no-nav');
  else ReactDOM.createRoot(nav).render(h(DocsSideNav, { sec, host: nav }));

  if (reviewAllowed) {
    function ReviewSwitch() {
      const [on, setOn] = React.useState(reviewOn());
      return h(IFS.Switch, { size: 's', checked: on, onChange: v => {
        const next = typeof v === 'boolean' ? v : !on;
        setOn(next); try { localStorage.setItem(REVIEW_KEY, next ? 'on' : 'off'); } catch (e) {}
        location.reload();
      } }, 'Review');
    }
  }

  /* ---------- Search: Pagefind index (built by tools/build-search.sh), "/" or Ctrl/Cmd K ---------- */
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  let pagefind = null;
  async function loadPagefind() {
    if (pagefind) return pagefind;
    try { pagefind = await import(ROOT + 'pagefind/pagefind.js'); await pagefind.options({ excerptLength: 18 }); pagefind.init(); }
    catch (e) { pagefind = false; }
    return pagefind;
  }
  function SearchDialog({ onClose }) {
    const [q, setQ] = React.useState('');
    const [res, setRes] = React.useState(null);
    const [active, setActive] = React.useState(0);
    const box = React.useRef(null);
    React.useEffect(() => { const i = box.current && box.current.querySelector('input'); if (i) i.focus(); loadPagefind(); }, []);
    React.useEffect(() => {
      let stop = false;
      if (!q.trim()) { setRes(null); return undefined; }
      const t = setTimeout(async () => {
        const pf = await loadPagefind();
        if (stop) return;
        if (!pf) { setRes({ error: true, items: [] }); return; }
        const s = await pf.debouncedSearch(q, {}, 120);
        if (!s || stop) return;
        const items = await Promise.all(s.results.slice(0, 10).map(r => r.data()));
        if (!stop) { setRes({ items, total: s.results.length }); setActive(0); }
      }, 60);
      return () => { stop = true; clearTimeout(t); };
    }, [q]);
    const tokenHref = ROOT + 'tokens.html?q=' + encodeURIComponent(q.trim());
    const items = res ? res.items : [];
    useAnnounceCount(res ? (res.error ? 'Search is not available here' : `${res.total} results`) : '');
    const go = it => { location.href = it.url; };
    return h('div', { className: 'd-search', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Search the docs', onKeyDown: e => {
      if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); onClose(); } // a filled field clears first (the kit's Search)
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(a + 1, items.length)); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => Math.max(a - 1, 0)); }
      if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); if (items[active]) go(items[active]); else if (q.trim()) location.href = tokenHref; }
    } },
      h('div', { className: 'd-search__scrim', onClick: onClose }),
      h('div', { className: 'd-search__panel', ref: box },
        h('div', { className: 'd-search__bar' },
          h('div', { className: 'd-search__field' }, h(IFS.Search, { placeholder: 'Search components, foundations, rules, tokens', value: q, onChange: v => setQ(typeof v === 'string' ? v : v.target.value), 'aria-label': 'Search the docs' })),
          h(IFS.Button, { type: 'ghost', size: 'm', onClick: onClose }, 'Close')),
        h('div', { className: 'd-search__body' },
          !q.trim() ? h('p', { className: 'd-softer' }, 'Type to search every page: components, patterns, foundations, rules and tokens.') :
          res && res.error ? h('p', { className: 'd-soft' }, 'Search needs the site index (tools/build-search.sh). ', h('a', { href: tokenHref }, `Search tokens for “${q.trim()}”`)) :
          res && !items.length ? h('p', { className: 'd-soft' }, `No results for “${q.trim()}”. `, h('a', { href: tokenHref }, 'Try the token explorer')) :
          h('ul', { className: 'd-search__list', role: 'listbox', 'aria-label': 'Results' },
            items.map((it, i) => h('li', { key: it.url, role: 'option', 'aria-selected': i === active, className: 'd-search__item' + (i === active ? ' is-active' : ''), onMouseEnter: () => setActive(i) },
              h('a', { href: it.url, tabIndex: -1 }, h('b', null, (it.meta.title || '').replace(/ – Catalyst Design System$/, '')),
                h('span', { dangerouslySetInnerHTML: { __html: it.excerpt } })))),
            q.trim() ? h('li', { className: 'd-search__item d-search__item--tokens' + (active === items.length ? ' is-active' : ''), role: 'option', 'aria-selected': active === items.length },
              h('a', { href: tokenHref, tabIndex: -1 }, h('b', null, `Search tokens for “${q.trim()}”`), h('span', null, 'Opens the token explorer'))) : null)),
        h('div', { className: 'd-search__foot d-softer' }, '↑ ↓ to move · Enter to open · Esc to close')));
  }
  const searchHost = document.createElement('div');
  searchHost.setAttribute('data-density', siteDensity);
  document.body.appendChild(searchHost);
  const searchRoot = ReactDOM.createRoot(searchHost);
  let lastFocus = null;
  function openSearch() { lastFocus = document.activeElement; searchRoot.render(h(SearchDialog, { onClose: closeSearch })); document.body.classList.add('d-search-open'); }
  function closeSearch() { searchRoot.render(null); document.body.classList.remove('d-search-open'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  /* The bar: IFS.NavBar with the site sections as its stages (links) and the site's controls in its actions slot.
     Theme and density sit behind one Settings button that opens a dialog (owner Dec 11), at every width; changes apply as you pick.
     The dialog is portalled to <body>: the bar's blur makes it the containing block for anything fixed inside it. */
  function SettingsDialog() {
    const [open, setOpen] = React.useState(false);
    const [t, setT] = React.useState(getTheme()), [d, setD] = React.useState(siteDensity);
    React.useEffect(() => { const f = e => setT(e.detail); window.addEventListener('docs-theme', f); return () => window.removeEventListener('docs-theme', f); }, []);
    React.useEffect(() => { const f = e => setD(e.detail); window.addEventListener('docs-density', f); return () => window.removeEventListener('docs-density', f); }, []);
    const row = (id, label, ctl) => h('div', { className: 'd-settings__row' }, h('p', { className: 'd-settings__label', id }, label), ctl);
    return h(React.Fragment, null,
      h(IFS.IconButton, { icon: 'system-settings', label: 'Display settings', size: 's', 'aria-haspopup': 'dialog', onClick: () => setOpen(true) }),
      ReactDOM.createPortal(h(IFS.Modal, { open, onOpenChange: setOpen, title: 'Display settings', size: 's', primaryAction: { label: 'Done', onClick: () => setOpen(false) } },
        h('div', { className: 'd-settings' },
          row('d-set-theme', 'Theme', h(IFS.SegmentedControl, { value: t, narrowSelect: false, 'aria-labelledby': 'd-set-theme', onChange: v => { setT(v); setTheme(v); },
            options: [{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }] })),
          row('d-set-density', 'Density', h(IFS.SegmentedControl, { value: d, narrowSelect: false, 'aria-labelledby': 'd-set-density', onChange: v => { setD(v); setSiteDensity(v); },
            options: [{ value: 'compact', label: 'Compact' }, { value: 'comfortable', label: 'Comfortable' }, { value: 'spacious', label: 'Spacious' }] })))), document.body));
  }
  const stages = NAV.filter(s => s.id !== 'home').map(s => ({ value: s.id, label: s.title, href: ROOT + s.href }))
    .concat(reviewOn() ? [{ value: 'review', label: 'Review', href: ROOT + 'review/index.html' }] : []);
  const logo = h('a', { className: 'd-brand', href: ROOT + 'index.html' }, h('span', { className: 'd-brand__logo' }, h(IFS.Logo, { height: 30, label: 'IFS' })), h('span', null, 'Alloy Design System'));
  const actions = h(React.Fragment, null,
    h(IFS.IconButton, { icon: 'system-search', label: 'Search the docs', size: 's', onClick: openSearch, 'aria-keyshortcuts': isMac ? 'Meta+K /' : 'Control+K /' }),
    h(SettingsDialog),
    reviewAllowed ? h(ReviewSwitch) : null, h('span', { className: 'd-version' }, h(IFS.Badge, { color: 'white', size: 's' }, KIT_VERSION)));
  ReactDOM.createRoot(top).render(h(IFS.NavBar, { stages, value: SECTION, logo, actions, collapseBelow: 1180 }));
  document.addEventListener('keydown', e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); openSearch(); }
    else if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); openSearch(); }
  });

  /* ---------- "On this page": every h2 with an id in the content ---------- */
  // Rebuilt when a component page switches tab (components.js): only the headings that show are listed.
  const toc = document.getElementById('d-toc');
  let tocIo = null;
  function buildToc() {
    if (!toc) return;
    const hs = [...document.querySelectorAll('.d-content h2[id], .d-content .d-group__head h3[id]')].filter(x => !x.closest('[hidden]')); // group headings too (Components overview, owner Dec 11)
    toc.setAttribute('aria-label', 'On this page');
    toc.innerHTML = hs.length ? '<div class="d-toc__title">On this page</div>' + hs.map(x => `<a href="#${x.id}"${x.tagName === 'H3' ? ' class="d-toc__sub"' : ''}>${[...x.childNodes].filter(n => !(n.classList && (n.classList.contains('d-stepnum') || n.classList.contains('d-group__n')))).map(n => n.textContent).join('').trim()}</a>`).join('') : '';
    const links = [...toc.querySelectorAll('a')];
    if (tocIo) tocIo.disconnect();
    tocIo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '0px 0px -70% 0px' });
    hs.forEach(x => tocIo.observe(x));
  }
  buildToc();

  // Copy button (kit IconButton): copies the text, swaps to a check, and says so to screen readers (rule 9.19).
  function CopyButton({ text, label }) {
    const [done, setDone] = React.useState(false);
    return h(IFS.IconButton, { icon: done ? 'system-check' : 'copy', label: done ? 'Copied' : (label || 'Copy ' + text), size: 's',
      onClick: async () => {
        try { await navigator.clipboard.writeText(text); } catch (e) { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (_) {} t.remove(); }
        setDone(true); IFS.announce('Copied ' + (label ? '' : text)); setTimeout(() => setDone(false), 1500);
      } });
  }
  function mountCopy(scope) {
    (scope || document).querySelectorAll('[data-copy]:not([data-mounted])').forEach(el => {
      el.dataset.mounted = '1'; ReactDOM.createRoot(el).render(h(CopyButton, { text: el.dataset.copy }));
    });
    (scope || document).querySelectorAll('[data-copy-code]:not([data-mounted])').forEach(el => {
      el.dataset.mounted = '1'; const code = el.parentElement.querySelector('pre'); ReactDOM.createRoot(el).render(h(CopyButton, { text: code ? code.textContent : '', label: 'Copy code' }));
    });
  }

  // Small helpers for the pages.
  const T = window.CATALYST_TOKENS || { tokens: [], deprecated: [] };
  const byName = new Map(T.tokens.map(t => [t.name, t]));
  function relLum(c) {
    const m = c.match(/^#([0-9a-f]{6})$/i); let r, g, b, a = 1;
    if (m) { const n = parseInt(m[1], 16); r = n >> 16; g = (n >> 8) & 255; b = n & 255; }
    else { const p = c.match(/rgba?\(([^)]+)\)/); if (!p) return null; [r, g, b, a = 1] = p[1].split(',').map(Number); }
    return { r, g, b, a };
  }
  function over(top, base) { // composite a translucent colour over an opaque one
    return { r: top.r * top.a + base.r * (1 - top.a), g: top.g * top.a + base.g * (1 - top.a), b: top.b * top.a + base.b * (1 - top.a), a: 1 };
  }
  function lum({ r, g, b }) { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); }
  function contrast(fg, bg) { const a = lum(fg), b = lum(bg); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); }

  // A result count is announced once, after typing or filtering stops (rule 9.19), never on every keystroke.
  function useAnnounceCount(text, delay = 800) {
    const first = React.useRef(true);
    React.useEffect(() => {
      if (first.current) { first.current = false; return undefined; }
      if (!text) return undefined;
      const t = setTimeout(() => IFS.announce(text), delay);
      return () => clearTimeout(t);
    }, [text]);
  }

  // A value written in words, read from the synced token data so prose never drifts from the swatches.
  function tokenWords(name) {
    const a = (byName.get(name) || {}).alias || '';
    const m = a.match(/^--palette-(black|white)-alpha-(\d+)$/);
    return m ? `${m[1]} ${m[2]}` : null;
  }
  document.querySelectorAll('[data-token-words]').forEach(el => { const w = tokenWords(el.dataset.tokenWords); if (w) el.textContent = w; });

  // Foundation pages: replace their per-page GitHub-issues feedback link with the launch wording (the form is on the roadmap).
  document.querySelectorAll('.d-foot a[href$="/issues"]').forEach(a => { const d = document.createElement('div'); d.textContent = 'Feedback on this page: message the design system team. A feedback form is on the roadmap.'; a.parentElement.replaceWith(d); });

  window.DOCS = { h, ROOT, PAGE, SECTION, RULES_URL, KIT_URL, FIGMA_URL, NAV, T, byName, mountCopy, CopyButton, rgba: relLum, over, contrast, tokenWords, useAnnounceCount,
    STATUS, buildToc, getTheme, setTheme, status: () => h(IFS.Indicator, { type: STATUS.type, size: 's' }, STATUS.label), reviewOn, IS_LOCAL, openSearch,
    rule: n => `${RULES_URL}#r-${String(n).replace('.', '-')}`, value: name => (byName.get(name) || {}).values?.comfortable };
  mountCopy();
  // Show the page body once the page's live blocks have mounted (see site.css .d-ready): after load, the Light theme file the
  // foundation tables read, and two frames for React to draw.
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise(r => window.addEventListener('load', r, { once: true }));
  loaded.then(() => Promise.race([Promise.resolve(window.FK && window.FK.lightReady), new Promise(r => setTimeout(r, 1500))]))
    .then(() => new Promise(r => { // then wait until the body's height holds still for 4 frames (blocks that fetch data draw late), at most 1.5 s
      const box = document.querySelector('.d-content'), t0 = performance.now(); let last = -1, still = 0;
      const tick = () => { const hh = box ? box.scrollHeight : 0; still = hh === last ? still + 1 : 0; last = hh;
        if (still >= 4 || performance.now() - t0 > 1500) r(); else requestAnimationFrame(tick); };
      requestAnimationFrame(tick); }))
    .then(() => document.body.classList.add('d-ready'));
})();
