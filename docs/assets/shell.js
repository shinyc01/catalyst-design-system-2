/* Shared shell for the Catalyst docs site: top bar, left nav (every planned page; pages not built yet show
   "Coming next", never a broken link), "On this page", copy buttons and small helpers.
   Rendered with the kit itself (window.IFS + React) where the kit has a component. */
(function () {
  const ROOT = document.body.dataset.root || './';
  const PAGE = document.body.dataset.page || '';
  const h = React.createElement;
  const KIT_URL = 'https://github.com/shinyc01/catalyst-design-system-2';
  // "rule x.y" links open the synced copy of the kit's rules (tools/sync-kit.mjs → kit/guide/), one anchor per rule (#r-7-3).
  // Switch to the v2.0.8 tag on GitHub once 2.0.8 is released (RULES ASK-3).
  const RULES_URL = ROOT + 'kit/guide/rules.html';
  // The release status every page shows. One place: flip to { label: 'Stable · 2.0.8', type: 'success' } on the owner's sign-off (KP2).
  const STATUS = { label: 'Stable · 2.0.8', type: 'success' };
  const FIGMA_URL = 'https://www.figma.com/design/9lxif60RChvaNlfq4K3TBB';

  // The site map from RESEARCH.md section 7. built: true = a page exists; ext = an outside link.
  const NAV = [
    // One page; its sections (how to read, designers, builders, what's new) are in its "On this page" list (owner, Nov 30)
    { title: 'Get started', items: [
      { id: 'home', label: 'Get started', href: 'index.html', built: true },
    ] },
    { title: 'Foundations', subs: [
      { sub: 'Visual', items: [
        { id: 'colour', n: 1, label: 'Colour', href: 'foundations/colour.html', built: true },
        { id: 'typography', n: 2, label: 'Typography' , href: 'foundations/typography.html', built: true },
        { id: 'layout', n: 3, label: 'Layout and space' , href: 'foundations/layout.html', built: true },
        { id: 'shape', n: 4, label: 'Shape and depth' , href: 'foundations/shape.html', built: true },
        { id: 'motion', n: 5, label: 'Motion' , href: 'foundations/motion.html', built: true },
        { id: 'icons', n: 6, label: 'Iconography and imagery' , href: 'foundations/icons.html', built: true },
      ] },
      { sub: 'Behaviour', items: [{ id: 'interaction', n: 7, label: 'Interaction and states' , href: 'foundations/interaction.html', built: true }] },
      { sub: 'System-wide', items: [
        { id: 'content', n: 8, label: 'Content' , href: 'foundations/content.html', built: true },
        { id: 'a11y', n: 9, label: 'Accessibility' , href: 'foundations/a11y.html', built: true },
        { id: 'dataviz', n: 10, label: 'Data visualisation' , href: 'foundations/dataviz.html', built: true },
        { id: 'system', n: 11, label: 'Tokens and system' , href: 'foundations/system.html', built: true },
      ] },
    ] },
    { title: 'Tokens', items: [{ id: 'tokens', label: 'Token explorer', href: 'tokens.html', built: true }] },
    { title: 'Components', items: [{ id: 'components', label: 'One page per component', later: true }] },
    { title: 'Patterns', items: [{ id: 'page-headers', label: 'Page headers', later: true }, { id: 'map-slots', label: 'Map slots', later: true }] },
    { title: 'Resources', items: [
      { id: 'changelog', label: 'Changelog', later: true },
      { id: 'figma', label: 'Figma library', ext: FIGMA_URL },
      { id: 'kit', label: 'Kit (GitHub)', ext: KIT_URL },
      { id: 'feedback', label: 'Feedback', ext: KIT_URL + '/issues' },
    ] },
  ];

  function navItem(it) {
    const num = it.n ? `<span class="d-nav__num">${it.n}</span>` : '';
    if (it.ext) return `<li><a class="d-nav__item" href="${it.ext}" target="_blank" rel="noopener">${it.label}<span class="d-nav__ext" data-icon="arrow-diagonal-expand"></span><span class="ifs-sr-only"> (opens in a new tab)</span></a></li>`;
    if (!it.built) return `<li><span class="d-nav__item d-nav__item--soon" aria-disabled="true">${num}${it.label}<span class="d-nav__soon">${it.later ? 'Later' : 'Coming next'}</span></span></li>`;
    const current = it.id === PAGE && !it.href.includes('#');
    return `<li><a class="d-nav__item" href="${ROOT}${it.href}"${current ? ' aria-current="page"' : ''}>${num}${it.label}</a></li>`;
  }
  const navHtml = NAV.map(g => `<div class="d-nav__group"><div class="d-nav__title">${g.title}</div>` +
    (g.subs ? g.subs.map(s => `<div class="d-nav__sub">${s.sub}</div><ul>${s.items.map(navItem).join('')}</ul>`).join('')
            : `<ul>${g.items.map(navItem).join('')}</ul>`) + '</div>').join('');

  const top = document.getElementById('d-top');
  top.innerHTML = `<span class="d-menu-btn" id="d-menu-btn"></span>
    <a class="d-brand" href="${ROOT}index.html">Catalyst Design System 2.0 <small>IFS Copperleaf</small></a>
    <span id="d-version"></span>
    <div class="d-top__search" id="d-top-search"></div>`;
  const nav = document.getElementById('d-nav');
  nav.setAttribute('aria-label', 'Docs');
  nav.innerHTML = navHtml;
  nav.querySelectorAll('[data-icon]').forEach(el => ReactDOM.createRoot(el).render(h(IFS.Icon, { name: el.dataset.icon, size: 12 })));

  // Version badge, menu button (narrow screens) and the token search in the top bar, all kit components.
  ReactDOM.createRoot(document.getElementById('d-version')).render(h(IFS.Badge, { color: 'black', size: 's' }, '2.0.8'));
  function MenuButton() {
    const [open, setOpen] = React.useState(false);
    React.useEffect(() => { nav.classList.toggle('is-open', open); if (open) window.scrollTo(0, 0); }, [open]);
    React.useEffect(() => { const k = e => { if (e.key === 'Escape') setOpen(false); }; document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, []);
    return h(IFS.IconButton, { icon: open ? 'system-close' : 'system-hamburger-menu', label: open ? 'Close menu' : 'Open menu', size: 'm', 'aria-expanded': open, 'aria-controls': 'd-nav', onClick: () => setOpen(!open) });
  }
  ReactDOM.createRoot(document.getElementById('d-menu-btn')).render(h(MenuButton));
  if (PAGE !== 'tokens') ReactDOM.createRoot(document.getElementById('d-top-search')).render(
    h(IFS.Search, { placeholder: 'Search tokens', onSearch: v => { location.href = ROOT + 'tokens.html' + (v ? '?q=' + encodeURIComponent(v) : ''); } }));

  // "On this page": every h2 with an id in the content.
  const toc = document.getElementById('d-toc');
  if (toc) {
    const hs = [...document.querySelectorAll('.d-content h2[id]')];
    toc.setAttribute('aria-label', 'On this page');
    toc.innerHTML = '<div class="d-toc__title">On this page</div>' + hs.map(x => `<a href="#${x.id}">${x.textContent}</a>`).join('');
    const links = [...toc.querySelectorAll('a')];
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '0px 0px -70% 0px' });
    hs.forEach(x => io.observe(x));
  }

  // Copy button (kit IconButton): copies the text, swaps to a check, and says so to screen readers (rule 9.19).
  function CopyButton({ text }) {
    const [done, setDone] = React.useState(false);
    return h(IFS.IconButton, { icon: done ? 'system-check' : 'copy', label: done ? 'Copied' : 'Copy ' + text, size: 's',
      onClick: async () => {
        try { await navigator.clipboard.writeText(text); } catch (e) { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (_) {} t.remove(); }
        setDone(true); IFS.announce('Copied ' + text); setTimeout(() => setDone(false), 1500);
      } });
  }
  function mountCopy(scope) {
    (scope || document).querySelectorAll('[data-copy]:not([data-mounted])').forEach(el => {
      el.dataset.mounted = '1'; ReactDOM.createRoot(el).render(h(CopyButton, { text: el.dataset.copy }));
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

  // A result count is announced once, after typing or filtering stops (rule 9.19), never on every keystroke:
  // the visible count is plain text, and this hook sends its words to the kit's polite live region after a pause.
  function useAnnounceCount(text, delay = 800) {
    const first = React.useRef(true);
    React.useEffect(() => {
      if (first.current) { first.current = false; return undefined; }
      const t = setTimeout(() => IFS.announce(text), delay);
      return () => clearTimeout(t);
    }, [text]);
  }

  // A value written in words, read from the synced token data so prose never drifts from the swatches:
  // <span data-token-words="--color-surface-elevation-1">black 85</span> shows the alias primitive's name ("black 85").
  function tokenWords(name) {
    const a = (byName.get(name) || {}).alias || '';
    const m = a.match(/^--palette-(black|white)-alpha-(\d+)$/);
    return m ? `${m[1]} ${m[2]}` : null;
  }
  document.querySelectorAll('[data-token-words]').forEach(el => { const w = tokenWords(el.dataset.tokenWords); if (w) el.textContent = w; });

  window.DOCS = { h, ROOT, PAGE, RULES_URL, KIT_URL, FIGMA_URL, NAV, T, byName, mountCopy, CopyButton, rgba: relLum, over, contrast, tokenWords, useAnnounceCount,
    STATUS, status: () => h(IFS.Indicator, { type: STATUS.type, size: 's' }, STATUS.label),
    rule: n => `${RULES_URL}#r-${String(n).replace('.', '-')}`, value: name => (byName.get(name) || {}).values?.comfortable };
  mountCopy();
})();
