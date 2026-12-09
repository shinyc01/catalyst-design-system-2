// Screen 07 — Home (Command). A page with no entity: PageHeader, no bar (the orb and prompts float), HomeRowCard queue with
// hover tools and reorder, clickable ContentCards with buttons (stretched title link), a long activity list in a ScrollArea,
// and a long Menu for typeahead. Data: the Whistler decision queue (same names as the kit gallery and the Idea Pad).
const homeQueue = [
  { id: 'q1', title: 'Northgate cluster · 7 aging feeders replacement', badge: 'Explore', description: '7 aging feeders serve Ridgeview Village and about 9,400 customers. Reliability risk is rising, flagged before failure, with an investment idea already drafted.', cpv: '$18.1M', vc: '1,345 V/$K', go: 'explore' },
  { id: 'q2', title: 'EastZone C · Transformer overload risk', badge: 'Explore', description: '3 zones over safe capacity ahead of peak', cpv: '$12.4M', vc: '1,986 V/$K', go: 'explore' },
  { id: 'q3', title: 'Ridgeline Substation · Protection relay fault', badge: 'Build', description: 'Relay protection upgrade serving West Corridor', cpv: '$8.6M', vc: '2,092 V/$K', go: 'filtering' },
  { id: 'q4', title: 'Anubis switchyard transformer · Alternative ready', badge: 'Plan', description: 'Replace transformer is selected; spend starts in 2028', cpv: '$20.4M', vc: '3,760 V/$K', go: 'investment' },
  { id: 'q5', title: 'Apollo SS · Tx bank 1 end-of-life replacement', badge: 'Explore', description: 'Lead transformer past expected life with a rising DGA trend', cpv: '$22.6M', vc: '4,876 V/$K', go: 'explore' },
  { id: 'q6', title: 'Harbor feeders · Underground cable refurbishment', badge: 'Explore', description: '4 salt-exposed cable sections flagged ahead of storm season', cpv: '$9.8M', vc: '1,583 V/$K', go: 'explore' },
];
const homeMetrics = d => [{ value: d.cpv, label: 'CPV' }, { value: d.vc, label: 'V/C' }];

// Recent items: real Whistler investments (CLTDEMO). The third title is long on purpose: it is cut with "…" and the full name shows in a tooltip.
const homeRecent = [
  { id: 'r1', title: 'Anubis Switchyard Transformer Update', description: 'NG150017 · Long term planning', meta: '$20.4M', href: '#investment' },
  { id: 'r2', title: 'Q1 2026 Strategy Framework', description: 'Active framework · Value', meta: 'Active', href: '#dashboard' },
  { id: 'r3', title: 'CCS: Carbon Capture and Storage - High Cost of Carbon Credits', description: '17A000399 · Initial', meta: '$2.03B', href: '#investment' },
  { id: 'r4', title: 'Alpine Meadows pad-mount transformers', description: 'Study area · Explore', meta: '12 assets', href: '#explore' },
];

// A long list (32 items) for the ScrollArea: who did what on which Whistler record.
const homePeople = [['Helmut Epp', 'HE', 'blue'], ['Behzad Aalipur', 'BA', 'green'], ['Michael Brown', 'MB', 'orange'], ['Ken Ishiguro', 'KI', 'purple']];
const homeWhat = [
  ['Updated the spend forecast', 'Anubis Switchyard Transformer Update', 'Plan'],
  ['Asked for the asset condition', 'Alpine Meadows WD-LV-PM-0007', 'Explore'],
  ['Submitted for approval', 'Whistler Poles Program', 'Plan'],
  ['Commented on an idea', 'Cedar Park Feeder Hardening Program', 'Build'],
  ['Published a framework', 'Q1 2026 Strategy Framework', 'Value'],
  ['Changed the selected alternative', 'Athena Generator Upgrades', 'Plan'],
  ['Added 3 documents', 'Upgrade to Achilles Station Facilities', 'Plan'],
  ['Flagged a risk', 'Franklin Grid Pipe Twinning', 'Explore'],
];
const homeActivity = Array.from({ length: 32 }, (_, i) => {
  const [name, initials, type] = homePeople[i % 4]; const [what, item, area] = homeWhat[i % 8];
  return { id: 'a' + i, name, initials, type, what, item, area, time: i < 3 ? `${(i + 1) * 12} min ago` : i < 12 ? `${i - 1} h ago` : `${Math.floor(i / 6)} d ago`, read: i > 4 };
});
const homeAreas = ['Plan', 'Explore', 'Build', 'Value'];

// Every Whistler portfolio the user can jump to: long enough to try typeahead (type a letter in the open menu).
const homePortfolios = ['Whistler Americas', 'Whistler Asia Pacific & Japan', 'Whistler Europe, Middle East & Africa', 'Capital Allocation',
  'Demo Portfolio', 'Drinking Water', 'Electrical Distribution', 'Electrical Generation', 'Electrical Transmission', 'Gas Distribution',
  'Gas Transmission', 'Highways & Roads', 'Nuclear', 'Public Transit', 'Railway', 'Renewables', 'Standard Model Investments', 'Thermal', 'Wastewater'];

function ScreenHome({ bp, height }) {
  const { AppShell, NavBar, PageHeader, Button, Menu, HomeRowCard, ContentCard, ScrollArea, NotificationCard, Search, FilterPanel, Stack, Inline } = IFS;
  const toast = useToast();
  const [queue, setQueue] = React.useState(homeQueue.slice(1));
  const [portfolio, setPortfolio] = React.useState('Whistler Americas');
  const [q, setQ] = React.useState('');
  const [areas, setAreas] = React.useState([]);
  const [filterOpen, setFilterOpen] = React.useState(false);
  const move = (from, to) => setQueue(r => { const n = [...r]; const [m] = n.splice(from, 1); n.splice(to, 0, m); return n; });
  const top = homeQueue[0];
  const list = homeActivity.filter(a => (!areas.length || areas.includes(a.area)) && (!q || `${a.what} ${a.item} ${a.name}`.toLowerCase().includes(q.toLowerCase())));

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <AppShell height={height} title="Home" /* a module's landing page: no module in the tab title (rule 9.27) */
        navBar={<NavBar stages={DEMO_STAGES} defaultValue="command" hasNotifications user={{ initials: 'JP', name: 'J. Parker' }}
          onChange={navStage} onSearch={() => toast('Search')} onSettings={() => toast('Settings')} onNotifications={() => toast('Notifications')} />}
        cooper={{ prompts: ['Brief me', 'What needs my input first?'], onPrompt: l => toast(`Asked Cooper: ${l}`), onCooper: () => toast('Opening Cooper') }}>
        <div className="pg-content pg-content--wide" style={{ paddingTop: 'var(--layout-page-gap)' }}>
          <PageHeader eyebrow title="Your priorities" description="Ranked by Cooper from today’s signals across your portfolios"
            actions={<Menu label="Go to portfolio" align="end" onSelect={it => { setPortfolio(it.label); toast(`Showing ${it.label}`); }}
              items={homePortfolios.map(p => ({ label: p, selected: p === portfolio }))}
              trigger={<Button type="secondary" size="m" iconRight="arrow-caret-down-filled">{portfolio}</Button>} />} />
          <div className="pg-row" style={{ flexWrap: 'wrap', alignItems: 'flex-start' }}>
            <Stack gap="200" className="pg-fill" style={{ flex: '2 1 36rem' }}>
              <HomeRowCard type="primary" rank={1} title={top.title} badge={top.badge} description={top.description} metrics={homeMetrics(top)}
                onOpen={() => goScreen(top.go)} openLabel={`Open ${top.title}`} />
              {queue.map((d, i) => (
                <HomeRowCard key={d.id} rank={i + 2} index={i} count={queue.length} title={d.title} badge={d.badge} description={d.description}
                  metrics={homeMetrics(d)} onOpen={() => goScreen(d.go)} openLabel={`Open ${d.title}`} onMove={move}
                  menu={[{ label: 'Snooze for a day', icon: 'calendar-time', onClick: () => toast(`Snoozed ${d.title}`) },
                    { label: 'Dismiss', icon: 'system-close', onClick: () => { setQueue(r => r.filter(x => x.id !== d.id)); toast(`Dismissed ${d.title}`); } }]} />
              ))}
            </Stack>
            <Stack gap="page-gap" style={{ flex: '1 1 22rem', minWidth: 0 }}>
              <Stack gap="200">
                <h2 className="t-heading-h4-semibold" style={{ margin: 0 }}>Recent</h2>
                {homeRecent.map(r => (
                  <ContentCard key={r.id} title={r.title} description={r.description} meta={r.meta} href={r.href}
                    iconButton={{ icon: 'users-group', label: `Share ${r.title}`, onClick: () => toast(`Share ${r.title}`) }} />
                ))}
              </Stack>
              <Stack gap="200">
                <Inline gap="200" align="center" style={{ justifyContent: 'space-between' }}>
                  <h2 id="home-activity-title" className="t-heading-h4-semibold" style={{ margin: 0 }}>Activity</h2>
                </Inline>
                <Search placeholder="Search activity" value={q} onChange={setQ} filter filtersApplied={areas.length > 0}
                  onFilter={() => setFilterOpen(o => !o)} resultCount={q ? list.length : undefined} style={{ width: '100%' }} />
                {filterOpen && <FilterPanel inline kind="simple" title="Area" options={homeAreas.map(a => ({ value: a, label: a }))} value={areas}
                  onChange={setAreas} onClearAll={() => setAreas([])} width="100%" />}
                <ScrollArea maxHeight={420} aria-labelledby="home-activity-title">
                  <Stack gap="100">
                    {list.map(a => (
                      <NotificationCard key={a.id} type="specific" read={a.read} title={a.what} meta={`${a.item} · ${a.area}`} time={a.time}
                        avatar={{ initials: a.initials, type: a.type, name: a.name }} onClick={() => toast(`Opening ${a.item}`)} />
                    ))}
                  </Stack>
                </ScrollArea>
              </Stack>
            </Stack>
          </div>
        </div>
      </AppShell>
    </div>
  );
}

SCREENS.push({ id: 'home', name: 'Home (Command)', Comp: ScreenHome });
