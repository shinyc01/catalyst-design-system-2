// Screen 08 — Explore (map). EntityHeader variant="map" (search + filter dot), MapBar at the bottom, a Panel over the map (glass)
// holding the asset hierarchy as a Tree with folder icons (short rows, ARIA tree), FloatingBar for the picked asset (Secondary + Primary,
// arrow keys), a Drawer for its details (folded / small / large), a Popover with a Search inside, and a searchable MultiSelect in the drawer.
// Data: the 12 Alpine Meadows pad-mount transformers (CLTDEMO assets 76500–76511, Pad-Mount Transformer Replacement Program V2).
// The risk level per transformer is invented for the demo (the source has no score for these assets).
const explorePins = [
  ['0002', 'danger', 120, 140], ['0003', 'warning', 260, 90], ['0004', 'neutral', 400, 150], ['0005', 'danger', 540, 110],
  ['0006', 'neutral', 680, 180], ['0007', 'warning', 820, 130], ['0008', 'neutral', 300, 320], ['0009', 'danger', 460, 360],
  ['0010', 'neutral', 620, 330], ['0011', 'warning', 780, 380], ['0018', 'neutral', 940, 300], ['0019', 'danger', 1080, 240],
].map(([n, risk, x, y]) => ({ id: `pm-${n}`, name: `Alpine Meadows WD-LV-PM-${n}`, risk, x, y, inService: n === '0018' || n === '0019' ? 'Apr 8, 1945' : 'Jun 7, 1944' }));
const exploreRiskLabel = { danger: 'High risk', warning: 'Medium risk', neutral: 'Low risk' };
const exploreRiskIndicator = { danger: 'red', warning: 'orange', neutral: 'gray' };

// Asset hierarchy (from the asset records' hierarchy paths), folders at every level, the transformers as leaves.
const exploreTree = [
  { id: 'wg', label: 'Whistler Group', children: [
    { id: 'el', label: 'Electrical', children: [
      { id: 'ed', label: 'Electrical distribution', children: [
        { id: 'pmt', label: 'Pad-mount transformer replacement program', children: [
          { id: 'am', label: 'Alpine Meadows', children: explorePins.map(p => ({ id: p.id, label: p.name.replace('Alpine Meadows ', ''), folder: false })) },
        ] },
        { id: 'poles', label: 'Whistler poles program', children: [{ id: 'p-1', label: 'Pole 235', folder: false }, { id: 'p-2', label: 'Pole 236', folder: false }] },
      ] },
      { id: 'eg', label: 'Electrical generation', children: [
        { id: 'anubis', label: 'Anubis Unit 2', children: [{ id: 'anubis-tx', label: 'Anubis Switchyard Transformer #1', folder: false }] },
        { id: 'bacchus', label: 'Bacchus Station - Unit 01', children: [{ id: 'bacchus-g', label: 'Combustion turbine generator 011', folder: false }] },
      ] },
      { id: 'et', label: 'Electrical transmission', children: [{ id: 'row', label: 'Right of ways (corridors)', children: [{ id: 'pine', label: 'Corridor 919362849 Pine Ridge', folder: false }] }] },
    ] },
    { id: 'gas', label: 'Gas', children: [{ id: 'eldo', label: 'Eldoradoville Station', children: [{ id: 'eldo-1', label: 'Regulator component 1', folder: false }, { id: 'eldo-2', label: 'Regulator component 2', folder: false }] }] },
    { id: 'water', label: 'Water', children: [{ id: 'ww', label: 'Water & wastewater', children: [{ id: 'wm-100', label: 'Water main segment 0100', folder: false }] }] },
  ] },
];
const exploreLayers = ['Assets', 'Feeders', 'Substations', 'Poles', 'Vegetation corridors', 'Flood zones', 'Wildfire risk', 'Customer density', 'Outages (last 30 days)', 'Work orders'];
const exploreInvestments = ['Pad-Mount Transformer Replacement Program V2', 'Network Reliability Enhancement', 'Upgrade to Achilles Station Facilities', 'Whistler Poles Program',
  'Anubis Switchyard Transformer Update', 'Athena Generator Upgrades', 'Bacchus Generator Upgrades', 'Franklin Grid Pipe Twinning', 'Middlebury Line - Increase Train Length']
  .map(v => ({ value: v, label: v }));

function ScreenExplore({ bp, height }) {
  const { AppShell, NavBar, SideNav, EntityHeader, MapBar, CanvasBackground, CanvasConnector, MapPin, Panel, Tree, FloatingBar, Drawer, Indicator,
    Popover, IconButton, Checkbox, Stack, FilterPanel, MultiSelect } = IFS;
  const toast = useToast();
  const [view, setView] = React.useState({ x: 40, y: 60, zoom: 1 });
  const [picked, setPicked] = React.useState(null);
  const [risk, setRisk] = React.useState([]);
  const [filterOpen, setFilterOpen] = React.useState(false);
  const [drawer, setDrawer] = React.useState(false);
  const [layerQ, setLayerQ] = React.useState('');
  const [layers, setLayers] = React.useState(['Assets', 'Feeders']);
  const [linked, setLinked] = React.useState(['Pad-Mount Transformer Replacement Program V2']);
  const [mapValues, setMapValues] = React.useState({ region: 'North', domain: 'Power', scale: '1:25k' });
  const [open, setOpen] = React.useState(['wg', 'el', 'ed', 'pmt', 'am']);
  const pin = explorePins.find(p => p.id === picked);
  const shown = explorePins.filter(p => !risk.length || risk.includes(p.risk));
  const pick = id => { setPicked(id); };

  const layersPopover = (
    <Popover align="end" title="Layers" count={layers.length} search="Search layers" searchValue={layerQ} onSearchChange={setLayerQ}
      trigger={<IconButton icon="map-layers" label="Layers" size="s" />}>
      <Stack gap="100">
        {exploreLayers.filter(l => !layerQ || l.toLowerCase().includes(layerQ.toLowerCase())).map(l => (
          <Checkbox key={l} checked={layers.includes(l)} onChange={on => setLayers(s => (on ? [...s, l] : s.filter(x => x !== l)))}>{l}</Checkbox>
        ))}
      </Stack>
    </Popover>
  );

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <AppShell height={height} title="Alpine Meadows" module="Explore" /* tab title, rule 9.27 */
        navBar={<NavBar stages={DEMO_STAGES} defaultValue="explore" onChange={navStage} hasNotifications user={{ initials: 'JP', name: 'J. Parker' }}
          onSearch={() => toast('Search')} onSettings={() => toast('Settings')} onNotifications={() => toast('Notifications')} />}
        sideNav={<SideNav title="Explore" defaultCollapsed defaultValue="map" items={[{ id: 'map', label: 'Map' }, { id: 'studies', label: 'Study areas' }]}
          onSelect={id => id !== 'map' && toast('Study areas aren’t part of this prototype')} />}
        header={<EntityHeader variant="map" filtersApplied={risk.length > 0} onFilter={() => setFilterOpen(o => !o)}
          search={{ placeholder: 'Search assets', suggestions: ['Which transformers are past 80 years?', 'Show high-risk assets near Ridgeview'],
            onSubmit: v => toast(`Searching the map: ${v}`) }}
          collaborators="3/5" onCollaborators={() => toast('Collaborators')} onComments={() => toast('Comments')} />}
        panelMode="over"
        panel={drawer && pin ? null /* the details drawer takes the panel's place while it is open */ : <Panel title="Asset hierarchy" showEvidence={false} actions={layersPopover}>
          <Tree role="tree" aria-label="Asset hierarchy" icons size="s" items={exploreTree} value={picked || undefined}
            expanded={open} onExpandedChange={setOpen}
            onSelect={id => { if (explorePins.some(p => p.id === id)) pick(id); }} />
        </Panel>}
        bottom={<MapBar values={mapValues} onFieldChange={(k, v) => setMapValues(m => ({ ...m, [k]: v }))} lastSync="Synced 4 min ago" prompts={['What’s driving the risk here?', 'Compare with last year']}
          onPrompt={l => toast(`Asked Cooper: ${l}`)} onCooper={() => toast('Opening Cooper')}
          fields={[{ key: 'region', label: 'Region', options: ['North', 'South', 'East', 'West'] }, { key: 'domain', label: 'Domain', options: ['Power', 'Gas', 'Water'] },
            { key: 'scale', label: 'Scale', options: ['1:5k', '1:25k', '1:100k'], zoom: true }]}
          tools={[{ icon: 'map-compass', label: 'Reset bearing', onClick: () => setView({ x: 40, y: 60, zoom: 1 }) }, { icon: 'map-location', label: 'My location', onClick: () => toast('My location') }]} />}>
        <div style={{ position: 'relative', height: '100%' }}>
          <CanvasBackground view={view} onViewChange={setView} aria-label="Alpine Meadows map" style={{ position: 'absolute', inset: 0 }}>
            {/* two feeders: the first six transformers and the last six, each joined in order */}
            {shown.slice(1).map((p, i) => explorePins.indexOf(p) % 6 !== 0 && explorePins.indexOf(shown[i]) === explorePins.indexOf(p) - 1 &&
              <CanvasConnector key={'l' + p.id} from={{ x: shown[i].x, y: shown[i].y }} to={{ x: p.x, y: p.y }} />)}
            {shown.map(p => (
              <div key={p.id} style={{ position: 'absolute', left: p.x, top: p.y, transform: 'translate(-50%, -100%)' }}>
                <MapPin status={p.risk} icon="asset-type-transformer" label={`${p.name}, ${exploreRiskLabel[p.risk]}`}
                  selected={picked === p.id} dimmed={picked != null && picked !== p.id} onSelectedChange={on => pick(on ? p.id : null)} />
              </div>
            ))}
          </CanvasBackground>
          {filterOpen && <div style={{ position: 'absolute', top: 'var(--space-200)', insetInlineStart: 'var(--layout-page-margin)', zIndex: 'var(--z-index-popover)' }}>
            <FilterPanel inline kind="simple" title="Risk" options={['danger', 'warning', 'neutral'].map(v => ({ value: v, label: exploreRiskLabel[v] }))}
              value={risk} onChange={setRisk} onClearAll={() => setRisk([])} resultCount={shown.length} />
          </div>}
          <FloatingBar open={!!pin && !drawer} category="Asset" categoryIcon="asset-type-transformer" item={pin ? pin.name.replace('Alpine Meadows ', '') : ''}
            badge={pin && <Indicator size="xs" type={exploreRiskIndicator[pin.risk]}>{exploreRiskLabel[pin.risk]}</Indicator>}
            secondaryAction={{ label: 'View details', onClick: () => setDrawer(true) }}
            primaryAction={{ label: 'Create idea', onClick: () => goScreen('filtering') }}
            onClose={() => setPicked(null)} />
          <Drawer open={drawer && !!pin} onOpenChange={setDrawer} title={pin ? pin.name : 'Asset'} defaultSize="small">
            {pin && <Stack gap="stack">
              <IFS.ReadinessFacts rows={[['Asset type', 'Pad-mount transformer'], ['In service', pin.inService], ['Age', '81 years'], ['Risk', exploreRiskLabel[pin.risk]]]} />
              <MultiSelect searchable label="Linked investments" options={exploreInvestments} value={linked} onChange={setLinked} />
            </Stack>}
          </Drawer>
        </div>
      </AppShell>
    </div>
  );
}

SCREENS.push({ id: 'explore', name: 'Explore (map)', Comp: ScreenExplore });
