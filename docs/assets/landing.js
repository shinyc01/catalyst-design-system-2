/* The Alloy home page (site/index.html) and the landing options it came from (prototypes/…/landing-options: B, C, DM and the
   metal library): live kit pieces, icons, scroll reveal, the cycling word, the liquid-metal hero (metal.js), the hero colour
   setting, and C's canvas tilt and theme demo. Neutral demo data, no customer names. */
(function () {
  const h = React.createElement;
  const mount = (el, node) => ReactDOM.createRoot(el).render(node);
  document.querySelectorAll('.lp [data-icon]').forEach(el => mount(el, h(IFS.Icon, { name: el.dataset.icon, size: +el.dataset.size || 16 })));

  const T = (window.DOCS && window.DOCS.T) || {};
  document.querySelectorAll('[data-token-count]').forEach(el => { el.textContent = T.count ? String(T.count) : '1,000+'; });

  const rows = [
    { id: 1, name: { text: 'North substation upgrade', description: 'INV-1042 · Capital' }, value: '$19.4M', status: { color: 'green', children: 'Approved' } },
    { id: 2, name: { text: 'Feeder line renewal', description: 'INV-1187 · Capital' }, value: '$8.6M', status: { color: 'orange', children: 'In review' } },
    { id: 3, name: { text: 'Pump station refit', description: 'INV-0954 · Operating' }, value: '$3.1M', status: { color: 'white', children: 'Draft' } },
  ];
  const columns = [
    { key: 'name', title: 'Investment', type: 'description', width: '1fr' },
    { key: 'value', title: 'Value', type: 'number', width: 96 },
    { key: 'status', title: 'Status', type: 'badge', width: 112 },
  ];
  function Sample({ compact }) {
    const [tab, setTab] = React.useState('all');
    return h(IFS.Stack, { gap: 'stack' },
      h(IFS.Inline, { gap: 'stack', style: { justifyContent: 'space-between', flexWrap: 'wrap' } },
        h(IFS.SegmentedControl, { value: tab, onChange: setTab, size: 's', 'aria-label': 'Filter', options: [{ value: 'all', label: 'All' }, { value: 'capital', label: 'Capital' }, { value: 'operating', label: 'Operating' }] }),
        h(IFS.Button, { type: 'secondary', size: 's', iconLeft: 'system-plus' }, 'Create')),
      compact ? null : h('div', { className: 'lp-sample__stats' },
        h(IFS.StatCard, { title: 'Total value', value: '$31.1M', description: 'Across 3 investments', descriptionPosition: 'below' }),
        h(IFS.StatCard, { title: 'Value per cost', value: '2.4', trend: '0.3', trendDirection: 'up', description: 'Up since last cycle', descriptionPosition: 'below' })),
      h(IFS.Table, { rows, rowHeight: 52, columns }));
  }
  const safe = (el, node) => { try { mount(el, node); } catch (e) { console.warn('landing mount', e); } };
  document.querySelectorAll('[data-lp="sample"]').forEach(el => safe(el, h(Sample, { compact: el.dataset.compact === 'true' })));
  document.querySelectorAll('[data-lp="stat"]').forEach(el => safe(el, h(IFS.StatCard, { title: 'Risk reduced', value: '38%', trend: '6', trendDirection: 'up', description: 'This planning cycle', descriptionPosition: 'below' })));
  document.querySelectorAll('[data-lp="donut"]').forEach(el => safe(el, h(IFS.DonutChart, { title: 'Spend by category', data: [{ label: 'Capital', value: 62 }, { label: 'Operating', value: 28 }, { label: 'Other', value: 10 }], centerValue: '$31M', centerLabel: 'Total', height: 180 })));
  document.querySelectorAll('[data-lp="chips"]').forEach(el => safe(el, h(React.Fragment, null,
    h(IFS.Chip, { selected: true }, 'Capital'), h(IFS.Chip, null, 'FY27'), h(IFS.Chip, null, 'Over $1M'), h(IFS.Chip, { selected: true }, 'Grid reliability'))));
  document.querySelectorAll('[data-lp="cooper"]').forEach(el => safe(el, h(React.Fragment, null,
    h(IFS.PromptButton, { size: 'm' }, 'Which investments cut the most risk?'),
    h(IFS.PromptButton, { size: 'm' }, 'Summarise this portfolio'))));
  // D: the request typed to Claude (the kit message bubble), shown above the screen it becomes
  document.querySelectorAll('[data-lp="ask"]').forEach(el => safe(el, h(IFS.UserMessage, { size: 'multi' }, 'A list of investments with their value and status, filters for capital and operating, and a Create button.')));
  document.querySelectorAll('[data-lp="kitset"]').forEach(el => safe(el, h('div', { className: 'kitset' },
    h('div', { className: 'kitset__row' }, h(IFS.Button, { type: 'primary' }, 'Approve'), h(IFS.Button, { type: 'secondary' }, 'Request changes'), h(IFS.IconButton, { icon: 'system-dots-horizont', label: 'More', type: 'ghost' })),
    h(IFS.TextField, { label: 'Investment name', defaultValue: 'North substation upgrade' }),
    h('div', { className: 'kitset__row' }, h(IFS.Chip, { selected: true }, 'Capital'), h(IFS.Chip, null, 'FY27'), h(IFS.Badge, { color: 'green' }, 'Approved'), h(IFS.Badge, { color: 'orange' }, 'In review')),
    h(IFS.Switch, { defaultChecked: true }, 'Include deferred investments'))));

  // Liquid metal and the hero colour setting (owner, Dec 8: undecided, so kept switchable). Accent = the cycling word and the
  // hero's primary button (purple | copper); Background = the metal and its backdrop (steel | purple | copper); plus the shape
  // and Moving | Still. On the site home the setting is a small review-only button on the hero (#lp-heroset) and the pick is
  // remembered in this browser; on the landing options it is the bar at the bottom (#lp-review) and travels in the URL.
  const root = document.querySelector('.lp');
  const rev = document.getElementById('lp-review'), set = document.getElementById('lp-heroset');
  const metals = window.AlloyMetal ? [...document.querySelectorAll('canvas.lp-metal')] : [];
  const q = new URLSearchParams(location.search);
  const KEY = 'alloy-docs-hero';
  let saved = {}; try { saved = set ? JSON.parse(localStorage.getItem(KEY) || '{}') : {}; } catch (e) { saved = {}; }
  const pick = k => q.get(k) || saved[k];
  const motion0 = pick('motion') || 'moving';
  const ctls = metals.map(c => window.AlloyMetal.mount(c, { variant: (c.closest('.lp-hero') && pick('metal')) || c.dataset.metal, animate: motion0 === 'moving' })).filter(Boolean);
  const heroMetal = ctls.find(c => c.canvas.closest('.lp-hero'));
  if (root && (rev || set)) {
    const apply = st => {
      root.dataset.accent = st.accent; root.dataset.tone = st.tone;
      ctls.forEach(c => c.set({ animate: st.motion === 'moving' }));
      if (heroMetal) heroMetal.set({ variant: st.metal });
      if (set) { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* private mode */ } return; }
      const u = new URL(location.href); Object.entries(st).forEach(([k, v]) => v && u.searchParams.set(k, v)); history.replaceState(null, '', u);
      const keep = '?accent=' + st.accent + '&tone=' + st.tone + (ctls.length ? '&motion=' + st.motion : '');
      document.querySelectorAll('.lp-switch a[href^="d"], .lp-switch a[href^="metal"]').forEach(a => { a.search = keep; });
    };
    function Controls() {
      const [accent, setAccent] = React.useState(pick('accent') || root.dataset.accent);
      const [tone, setTone] = React.useState(pick('tone') || root.dataset.tone);
      const [motion, setMotion] = React.useState(motion0);
      const [metal, setMetal] = React.useState(heroMetal ? heroMetal.variant : '');
      React.useEffect(() => apply({ accent, tone, motion: ctls.length ? motion : '', metal: heroMetal ? metal : '' }), [accent, tone, motion, metal]);
      const grp = (label, ctl) => h('div', { className: 'lp-review__grp' }, label, ctl);
      return h(React.Fragment, null,
        heroMetal && grp('Shape', h(IFS.Select, { variant: 'quiet', value: metal, onChange: setMetal, clearable: false, listPosition: set ? 'down' : 'up', 'aria-label': 'Metal shape', options: window.AlloyMetal.VARIANTS.map(v => ({ value: v.id, label: v.name })) })),
        document.querySelector('.lp-big__word') && grp('Accent', h(IFS.SegmentedControl, { size: 's', value: accent, onChange: setAccent, 'aria-label': 'Accent colour', options: [{ value: 'purple', label: 'Purple' }, { value: 'copper', label: 'Copper' }] })),
        grp(heroMetal || !ctls.length ? 'Background' : 'Metal', h(IFS.SegmentedControl, { size: 's', value: tone, onChange: setTone, 'aria-label': 'Colour', options: [{ value: 'neutral', label: ctls.length ? 'Steel' : 'Neutral' }, { value: 'purple', label: 'Purple' }, { value: 'copper', label: 'Copper' }] })),
        ctls.length > 0 && grp('Motion', h(IFS.SegmentedControl, { size: 's', value: motion, onChange: setMotion, 'aria-label': 'Motion', options: [{ value: 'moving', label: 'Moving' }, { value: 'still', label: 'Still' }] })));
    }
    // Site home: a small button on the hero opens the same controls in a panel below it.
    function HeroSetting() {
      const [open, setOpen] = React.useState(false);
      return h(React.Fragment, null,
        h(IFS.Button, { type: 'secondary', size: 's', 'aria-expanded': open, 'aria-controls': 'lp-heroset-panel', onClick: () => setOpen(!open) }, 'Hero colour'),
        h('div', { id: 'lp-heroset-panel', className: 'lp-heroset__panel', hidden: !open }, h(Controls)));
    }
    if (rev) safe(rev, h(Controls));
    if (set) safe(set, h(HeroSetting));
  }

  // B and D: the cycling word (D is softer and slower: a 700 ms fade with a slight blur, every 3.6 s)
  const word = document.querySelector('.lp-big__word');
  if (word && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const soft = !!document.querySelector('.lp-d');
    const words = (word.dataset.words || '').split('|'); let i = 0;
    setInterval(() => { word.classList.add('is-out'); setTimeout(() => { i = (i + 1) % words.length; word.textContent = words[i]; word.classList.remove('is-out'); }, soft ? 700 : 300); }, soft ? 3600 : 2600);
  }

  // Scroll reveal (A device tilt, every .lp-reveal)
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.2 });
  document.querySelectorAll('.lp-reveal, .lp-device, .lp-rise').forEach(el => io.observe(el));

  // C: floating pieces follow the pointer a little
  const canvas = document.querySelector('.lp-canvas');
  if (canvas && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const items = [...canvas.querySelectorAll('.lp-float')];
    canvas.closest('.lp-hero').addEventListener('pointermove', e => {
      const r = canvas.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      items.forEach((el, k) => { const d = +el.dataset.depth || 1; el.style.transform = `translate3d(${-x * 14 * d}px, ${-y * 10 * d}px, 0)`; });
    });
  }

  // C: theme and density demo on a sample (scoped to the stage only)
  const stage = document.getElementById('lp-demo-stage');
  const ctrl = document.getElementById('lp-demo-ctrl');
  if (stage && ctrl) {
    function Ctrl() {
      const [theme, setTheme] = React.useState('dark'); const [dens, setDens] = React.useState('comfortable');
      React.useEffect(() => { stage.setAttribute('data-theme', theme); stage.setAttribute('data-density', dens); }, [theme, dens]);
      return h('div', { className: 'lp-demo__ctrl' },
        h(IFS.SegmentedControl, { value: theme, onChange: setTheme, 'aria-label': 'Theme of the sample', options: [{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }] }),
        h(IFS.SegmentedControl, { value: dens, onChange: setDens, 'aria-label': 'Density of the sample', options: [{ value: 'compact', label: 'Compact' }, { value: 'comfortable', label: 'Comfortable' }, { value: 'spacious', label: 'Spacious' }] }));
    }
    mount(ctrl, h(Ctrl));
  }
})();
