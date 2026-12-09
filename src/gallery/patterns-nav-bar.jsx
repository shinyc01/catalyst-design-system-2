import React from 'react';
import { IFS } from '../components/index.js';

const IFS_GALLERY = [];
export default IFS_GALLERY;

{
  const { EntityHeader, HomeRowCard, SideNav, Tree } = IFS;
  const { useState } = React;
  const Row = ({ label, children, top }) => <div className="g-row" style={top ? { alignItems: 'flex-start' } : null}><span className="g-label t-body-m-regular">{label}</span>{children}</div>;
  const USER = { initials: 'JP', name: 'J. Parker' };
  const STAGES = ['Command', 'Value', 'Explore', 'Build', 'Plan', 'Results'].map(l => ({ value: l.toLowerCase(), label: l }));
  const toast = title => IFS.toast && IFS.toast({ title });

  /* ───────────────────────── components ───────────────────────── */

  IFS_GALLERY.push({ name: 'NavBar: collapsed by width', figma: 'nav-bar-organism Type=Default ↔ Collapsed / Collapsed opened (3412:29453)', render: () => {
    const [w, setW] = useState(1200);
    const [stage, setStage] = useState('plan');
    return (
      <IFS.Stack gap="600">
        <Row label="Width (collapses below 800)"><IFS.SegmentedControl size="s" value={String(w)} onChange={v => setW(+v)} options={['1200', '900', '760', '600'].map(v => ({ value: v, label: `${v}px` }))} /></Row>
        <div style={{ width: w, transition: 'width var(--motion-duration-200)' }}><IFS.NavBar stages={STAGES} value={stage} onChange={setStage} hasNotifications user={USER} /></div>
        <Row label="Collapsed opened" top><div style={{ width: 600, height: 300 }}><IFS.NavBar collapsed stages={STAGES} defaultValue="value" defaultMenuOpen hasNotifications user={USER} /></div></Row>
      </IFS.Stack>
    );
  } });

  IFS_GALLERY.push({ name: 'EntityHeader: map variant', figma: 'explore-header [patterns] (12:175111); was ExploreHeader', render: () => (
    <IFS.Stack gap="400" style={{ width: 1100 }}>
      <Row label="Default"><div style={{ flex: 1 }}><EntityHeader variant="map" search={{ suggestions: ['Where are the oldest feeders?', 'Show substations over capacity'] }} onCollaborators={() => toast('Collaborators')} onComments={() => toast('Comments')} /></div></Row>
      <Row label="Filters applied, new comments"><div style={{ flex: 1 }}><EntityHeader variant="map" filtersApplied hasNewComments collaborators="5/5" /></div></Row>
    </IFS.Stack>
  ) });

  const MiniMap = () => (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 40%, var(--color-background-neutral), var(--color-surface-secondary) 70%)' }}>
      <div style={{ position: 'absolute', left: '30%', top: 30 }}><IFS.MapPinPole symbol="pin" number="Recloser R-1" pinIcon="asset-type-substation" /></div>
      <div style={{ position: 'absolute', left: '66%', top: 18 }}><IFS.MapPinPole symbol="pin" number="Demeter SS" /></div>
      <div style={{ position: 'absolute', left: '62%', top: 84 }}><IFS.MapPinDot size="s" status="danger" type="text" counter="88%" /></div>
    </div>
  );
  const DECISIONS = [
    { id: 1, title: 'Northgate Cluster · 7 aging feeders replacement', badge: 'Explore', description: '7 aging feeders serve Ridgeview Village and about 9,400 customers. Reliability risk is rising, flagged before failure, with an investment idea already drafted.', cpv: '$18.1M', vc: '1,345 V/$K', priority: 'critical' },
    { id: 2, title: 'EastZone C · Transformer Overload Risk', badge: 'Explore', description: '3 zones over safe capacity ahead of peak', cpv: '$12.4M', vc: '1,986 V/$K', priority: 'critical' },
    { id: 3, title: 'Ridgeline Substation · Protection Relay Fault', badge: 'Build', description: 'Relay protection upgrade serving West Corridor', cpv: '8.6M', vc: '2,092 V/$K', priority: 'critical' },
    { id: 4, title: 'Hera SS · Capacitor bank reactive support', badge: 'Plan', description: 'Voltage sagging across the South Loop at evening peak', cpv: '$7.3M', vc: '1,123 V/$K', priority: 'critical' },
    { id: 5, title: 'Apollo SS · Tx Bank 1 end-of-life replacement', badge: 'Explore', description: 'Lead transformer past expected life with a rising DGA trend', cpv: '$22.6M', vc: '4,876 V/$K', priority: 'critical' },
    { id: 6, title: 'Harbor feeders · Underground cable refurbishment', badge: 'Explore', description: '4 salt-exposed cable sections flagged ahead of storm season', cpv: '$9.8M', vc: '1,583 V/$K', priority: 'critical' },
  ];
  const metricsOf = d => [{ value: d.cpv, label: 'CPV' }, { value: d.vc, label: 'V/C' }];
  const card = d => ({ title: d.title, badge: d.badge, description: d.description }); // only real props reach the card (audit round 4 L3: no data keys on the DOM)

  IFS_GALLERY.push({ name: 'HomeRowCard', figma: 'home-row-card-organism [patterns] (244:117301)', render: () => {
    const d = DECISIONS[0], e = DECISIONS[1];
    const box = { width: 1036 };
    return (
      <IFS.Stack gap="300">
        <Row label="Primary" top><div style={box}><HomeRowCard type="primary" rank={1} {...card(d)} metrics={metricsOf(d)} media={<MiniMap />} onOpen={() => toast(`Opening ${d.title}`)} /></div></Row>
        <Row label="Primary hover" top><div style={box}><HomeRowCard type="primary" rank={1} {...card(d)} metrics={metricsOf(d)} media={<MiniMap />} state="hover" onOpen={() => {}} /></div></Row>
        <Row label="Primary focus" top><div style={box}><HomeRowCard type="primary" rank={1} {...card(d)} metrics={metricsOf(d)} media={<MiniMap />} state="focus" onOpen={() => {}} /></div></Row>
        <Row label="Primary loading" top><div style={box}><HomeRowCard type="primary" rank={1} metrics={metricsOf(d)} loading /></div></Row>
        <Row label="Secondary"><div style={box}><HomeRowCard rank={2} {...card(e)} metrics={metricsOf(e)} onOpen={() => toast(`Opening ${e.title}`)} /></div></Row>
        <Row label="Secondary hover"><div style={box}><HomeRowCard rank={2} {...card(e)} metrics={metricsOf(e)} state="hover" onOpen={() => {}} /></div></Row>
        <Row label="Secondary focus"><div style={box}><HomeRowCard rank={2} {...card(e)} metrics={metricsOf(e)} state="focus" onOpen={() => {}} /></div></Row>
        <Row label="Secondary loading"><div style={box}><HomeRowCard rank={2} metrics={metricsOf(e)} loading /></div></Row>
        <Row label="Live alert"><div style={box}><HomeRowCard rank={3} {...card(e)} liveAlert={{ type: 'storm', state: 'confirmed', label: 'Storm warning' }} metrics={metricsOf(e)} onOpen={() => {}} /></div></Row>
        <Row label="Collaboration"><div style={box}><HomeRowCard rank={4} {...card(e)} collaboration={{ initials: 'AS', type: 'blue', size: 's' }} metrics={metricsOf(e)} onOpen={() => {}} /></div></Row>
        <Row label="No metrics"><div style={box}><HomeRowCard rank={5} {...card(e)} onOpen={() => {}} /></div></Row>
        <Row label="reorder (HR-1, HR-2): hover or Tab for the handle and ⋯; drag the handle, or Space, ↑ / ↓, Space (Esc puts it back)" top><HomeRowQueue width={box.width} /></Row>
      </IFS.Stack>
    );
  } });
  function HomeRowQueue({ width }) {
    const [rows, setRows] = React.useState(DECISIONS.slice(1, 5));
    const move = (from, to) => setRows(r => { const n = [...r]; const [m] = n.splice(from, 1); n.splice(to, 0, m); return n; });
    return <IFS.Stack gap="200" style={{ width }}>
      {rows.map((r, i) => <HomeRowCard key={r.id} rank={i + 1} {...card(r)} metrics={metricsOf(r)} onOpen={() => toast(`Opening ${r.title}`)}
        onMove={move} menu={[{ label: 'Dismiss', icon: 'system-close', onClick: () => toast(`Dismissed ${r.title}`) }]} />)}
    </IFS.Stack>;
  }

  const PLAN_TREE = [
    { id: 'dc', label: 'Whistler Water Capital Improvement Plan', children: [{ id: 'dc-1', label: 'Water mains 2027' }, { id: 'dc-2', label: 'Treatment plant upgrades' }] },
    { id: 'wa', label: 'Whistler Americas', children: [
      { id: 'cot', label: 'Claude optimisation test' },
      { id: 'demo', label: 'Demo portfolio', children: [{ id: 'demo-1', label: 'Demo scenario A' }] },
      { id: 'el', label: 'Electrical', children: [{ id: 'el-d', label: 'Electrical Distribution' }, { id: 'el-t', label: 'Electrical Transmission' }] },
      { id: 'eg', label: 'Electrical Generation', children: [{ id: 'eg-1', label: 'Thermal and gas' }] },
    ] },
    { id: 'dist', label: 'Distribution', children: [{ id: 'dist-1', label: 'Urban feeders' }] },
  ];
  const PLAN_SECTIONS = [{ label: 'Ad hoc plans', action: { icon: 'system-plus', label: 'Create ad hoc plan', onClick: () => toast('Create ad hoc plan') },
    items: [{ id: 'ah1', label: 'All Transformer Investments' }, { id: 'ah2', label: 'Ridgeview Village — All Infrastructure' }, { id: 'ah3', label: 'Pluto Unit 4 Outage — 2026' }, { id: 'ah4', label: 'My investments' }] }];
  const findNode = (nodes, id) => { for (const n of nodes) { if (n.id === id) return n; const r = n.children && findNode(n.children, id); if (r) return r; } return null; };

  IFS_GALLERY.push({ name: 'Tree', figma: 'none (kit-only, A8 Dec 9): the Plan folder tree (Patterns 244:120655) and the SideNav rows', render: () => {
    const [sel, setSel] = React.useState('el-d');
    return <IFS.Stack gap="500">
      <IFS.Inline gap="600" style={{ height: 640, alignItems: 'flex-start' }}>
        <SideNav title="Plan" icons size="s" items={[...PLAN_TREE, ...PLAN_SECTIONS.map(x => ({ ...x, type: 'section' }))]} value={sel} onSelect={setSel} defaultExpanded={['wa', 'el']} />
        <SideNav title="Plan" icons size="m" items={PLAN_TREE} defaultValue="el-d" defaultExpanded={['wa', 'el']} />
        <SideNav title="Plan" icons items={PLAN_TREE} defaultCollapsed />
      </IFS.Inline>
      <IFS.Inline gap="600" style={{ alignItems: 'flex-start' }}>
        <div style={{ width: 280 }}><span className="g-label t-body-m-regular">role="tree" (a data tree in a panel or picker: one tab stop, arrow keys)</span>
          <Tree role="tree" aria-label="Portfolios" icons items={PLAN_TREE} defaultValue="dc-1" defaultExpanded={['dc']} /></div>
        <div style={{ width: 280 }}><span className="g-label t-body-m-regular">size m, icons on the first level only</span>
          <Tree size="m" icons={[true]} items={PLAN_TREE} defaultExpanded={['wa']} /></div>
      </IFS.Inline>
    </IFS.Stack>;
  } });
}
