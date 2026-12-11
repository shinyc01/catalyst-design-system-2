import React from 'react';
import { IFS } from '../components/index.js';

const IFS_GALLERY = [];
export default IFS_GALLERY;

{
  const { NavItem, NavSubtitle, SideNav, Tab, Tabs, Crumb, Breadcrumb, StageProgress, Pager, CanvasColumn, CanvasColumns,
    NavBarItem, NavBar, EntityHeader, PageHeader, AppShell } = IFS;
  const Row = ({ label, children }) => <div className="g-row"><span className="g-label t-body-m-regular">{label}</span>{children}</div>;
  const Box = ({ w = 192, children }) => <div style={{ width: w }}>{children}</div>;

  // Value stage sidebar, as in sidebar-pattern Page=Value
  const valueNav = [
    { id: 'active', label: 'Active framework' },
    { type: 'section', label: 'Library', items: [
      { id: 'strategy', label: 'Strategy frameworks' },
      { id: 'value', label: 'Value frameworks' },
      { id: 'models', label: 'Value models' },
    ] },
    { id: 'human', label: 'Human Performance' },
  ];
  // Small stand-ins for other families' pieces used inside the page header
  const Status = ({ children = 'Active' }) => (
    <span className="t-label-m-medium" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-100)', color: 'var(--color-text)' }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-icon-success)' }} />{children}
    </span>
  );

  IFS_GALLERY.push({ name: 'NavItem', figma: 'navigation-panel-atom (1544:2681)', render: () => <>
    {['parent', 'child'].map(t => (
      <Row key={t} label={t}>
        <Box><NavItem type={t}>Default</NavItem></Box>
        <Box><NavItem type={t} state="hover" action={t === 'child' ? { label: 'Edit' } : undefined}>Hover</NavItem></Box>
        <Box><NavItem type={t} active>Active</NavItem></Box>
        <Box><NavItem type={t} state="focus" active>Focus</NavItem></Box>
        <Box><NavItem type={t} disabled>Disabled</NavItem></Box>
      </Row>
    ))}
    <Row label="submenu">
      <Box><NavItem type="submenu">Submenu</NavItem></Box>
      <Box><NavItem type="submenu" state="hover">Submenu</NavItem></Box>
      <Box><NavItem type="submenu" expanded>Submenu</NavItem></Box>
    </Row>
    <Row label="subtitle"><Box w={216}><NavSubtitle action={{ label: 'Add alternative' }}>Alternatives</NavSubtitle></Box></Row>
    <Row label="groups (3-E3): group titles share the menu type; no divider between groups (owner Dec 10); current = fill + label, no edge line (4-N1)" style={{ alignItems: 'flex-start' }}>
      <Box w={216}><div style={{ display: 'flex', flexDirection: 'column' }}>
        <NavSubtitle>Portfolio</NavSubtitle><NavItem active>Investments</NavItem><NavItem>Scenarios</NavItem>
        <NavSubtitle>Assets</NavSubtitle><NavItem>Asset register</NavItem><NavItem>Risk register</NavItem>
      </div></Box>
    </Row>
  </> });

  IFS_GALLERY.push({ name: 'SideNav', figma: 'navigation-panel-organism (1545:2808)', render: () => {
    const [sel, setSel] = React.useState('active');
    return <div className="g-row" style={{ alignItems: 'flex-start' }}>
      <div style={{ height: 420 }}><SideNav title="Value" items={valueNav} value={sel} onSelect={setSel} /></div>
      <div style={{ height: 420 }}><SideNav title="Bar name" defaultValue="a" items={[
        { id: 'a', label: 'Value' },
        { id: 'sub', label: 'Group (no page: the row opens it)', children: [{ id: 'b', label: 'Value', action: { label: 'Edit' } }, { id: 'c', label: 'Value' }] },
        { id: 'pg', label: 'Group with a page', href: '#group', children: [{ id: 'g1', label: 'Value', href: '#g1' }, { id: 'g2', label: 'Value', href: '#g2' }] },
        { type: 'section', label: 'Value', action: { label: 'Add' }, items: [{ id: 'd', label: 'Value' }, { id: 'e', label: 'Value', disabled: true }] },
        { id: 'f', label: 'Value', cooper: true },
      ]} defaultExpanded={['sub', 'pg']} /></div>
      <div style={{ height: 420 }}><SideNav title="Value" items={valueNav} defaultCollapsed /></div>
      <div style={{ height: 420 }}><SideNav title="Value" items={valueNav} defaultCollapsed hasNew /></div>
      <div style={{ height: 420 }}><SideNav title="Plan"><span className="t-body-m-regular" style={{ color: 'var(--color-text-softer)' }}>children = Content slot (e.g. a tree)</span></SideNav></div>
      <span className="g-label t-body-m-regular">selected: {sel}</span>
    </div>;
  } });

  IFS_GALLERY.push({ name: 'Tabs', figma: 'tab (1440:5039), tab-organism (3412:32038)', render: () => {
    const [v, setV] = React.useState('all');
    return <>
      {['m', 'l'].map(z => (
        <Row key={z} label={`tab ${z}`}>
          <IFS.Inline gap="200" wrap role="tablist" aria-label={`Tab states, size ${z}`} /* A11Y L5: tabs shown alone sit in their parent role */>
          <Tab size={z} count={7}>Text</Tab>
          <Tab size={z} count={7} state="hover">Text</Tab>
          <Tab size={z} count={7} selected>Text</Tab>
          <Tab size={z} count={7} state="focus">Text</Tab>
          <Tab size={z} count={0} disabled>Text</Tab>
          </IFS.Inline>
        </Row>
      ))}
      <Row label="organism m">
        <Tabs aria-label="Filter" value={v} onChange={setV} items={[
          { value: 'all', label: 'All', count: 8 }, { value: 'active', label: 'Active', count: 1 },
          { value: 'draft', label: 'Draft', count: 5 }, { value: 'archived', label: 'Archived', count: 2, disabled: true }]} />
        <span className="g-label t-body-m-regular">value: {v}</span>
      </Row>
      <Row label="organism l">
        <Tabs size="l" aria-label="Views" items={[{ value: 'o', label: 'Overview' }, { value: 'd', label: 'Details' }, { value: 'h', label: 'History' }]} />
      </Row>
      <Row label='overflow: "More" after the last visible tab (4-B / 4-B2) · 360 wide'>
        <div style={{ width: 360 }}><Tabs aria-label="Libraries" defaultValue="risk" items={[
          { value: 'all', label: 'All', count: 48 }, { value: 'inv', label: 'Investments', count: 21 }, { value: 'assets', label: 'Assets', count: 12 },
          { value: 'plans', label: 'Plans', count: 6 }, { value: 'risk', label: 'Risks', count: 5 }, { value: 'docs', label: 'Documents', count: 4 }]} /></div>
      </Row>
    </>;
  } });

  IFS_GALLERY.push({ name: 'Breadcrumb', figma: 'breadcrumb-atom (3492:9413), breadcrumb-organism (67:4698)', render: () => <>
    {['previous', 'current'].map(t => (
      <Row key={t} label={t}>
        {[undefined, 'hover', 'focus'].map(s => <Crumb key={s || 'd'} type={t} icon={t === 'previous'} state={s}>{`{${t}}`}</Crumb>)}
        <Crumb type={t} icon={t === 'previous'} disabled>{`{${t}}`}</Crumb>
      </Row>
    ))}
    <Row label="organism"><Breadcrumb items={[{ label: '{previous}' }, { label: '{current}' }]} /></Row>
    <Row label="3 levels, links (4-A: href)"><Breadcrumb items={[{ label: 'Portfolio', href: '#portfolio' }, { label: 'Frameworks', href: '#frameworks' }, { label: 'Q1 2026 Strategy' }]} /></Row>
    <Row label="6 levels: the middle folds into “…” (4-C)" style={{ height: 200, alignItems: 'flex-start' }}><Breadcrumb items={[{ label: 'Portfolio', href: '#p' }, { label: 'Frameworks', href: '#f' }, { label: 'Strategy', href: '#s' },
      { label: 'Objectives', href: '#o' }, { label: 'Grid reliability', href: '#g' }, { label: 'Northgate substation' }]} /></Row>
  </> });

  // StageProgress (was Stepper; owner Nov 30, 4-D): shows progress only. Its stage is internal (no Step of its own); no active highlight.
  IFS_GALLERY.push({ name: 'StageProgress', figma: 'stepper-molecule (1219:169725), stepper-organism (3029:22750)', render: () => {
    const [cur, setCur] = React.useState(0);
    return <>
      {['completed', 'in-progress', 'not-started'].map(s => (
        <Row key={s} label={s}>
          <Box w={128}><StageProgress steps={[{ label: 'Text', status: s }]} /></Box>
          <Box w={128}><StageProgress steps={[{ label: 'Text', status: s, state: 'hover', tooltip: 'text' }]} /></Box>
        </Row>
      ))}
      <Row label="organism"><Box w={264}><StageProgress current={0} steps={[{ label: 'Text' }, { label: 'Text' }, { label: 'Text' }]} /></Box></Row>
      <Row label="with button">
        <Box w={512}><StageProgress current={cur} steps={['Input', 'Shape', 'Review', 'Approve'].map(l => ({ label: l, tooltip: `${l} step` }))} /></Box>
        <IFS.Button size="s" type="secondary" onClick={() => setCur(c => (c + 1) % 5)}>Next step</IFS.Button>
      </Row>
      <Row label="a name longer than 128: ellipsis + Tooltip on hover and focus (A5; rule 8.72: keep names to one word)">
        <Box w={384}><StageProgress current={1} steps={[{ label: 'Input' }, { label: 'Investment readiness review' }, { label: 'Approve' }]} /></Box>
      </Row>
    </>;
  } });

  IFS_GALLERY.push({ name: 'Pager', figma: 'pagination-organism (3497:9660)', render: () => {
    const [p, setP] = React.useState(1);
    return <>
      <Row label="default"><Box w={356}><Pager page={p} onChange={setP} total={3} percent={Math.round((p - 1) / 3 * 100)} onShowAll={() => {}} /></Box></Row>
      <Row label="complete"><Box w={356}><Pager defaultPage={3} total={3} percent={100} complete /></Box></Row>
      <Row label="progress word"><Box w={356}><Pager total={4} percent={0} progress="resolved" onShowAll={() => {}} /></Box></Row>
    </>;
  } });

  IFS_GALLERY.push({ name: 'CanvasColumns', figma: 'canvas-header (1440:5321), canvas-container-atom (1440:5305)', render: () => <>
    <Row label="column"><Box w={240}><CanvasColumn>Enterprise goals</CanvasColumn></Box></Row>
    <div style={{ width: 1200 }}><CanvasColumns columns={['Enterprise goals', 'Value framework', 'Strategic objectives', 'Value models', 'Measure output']} /></div>
  </> });

  IFS_GALLERY.push({ name: 'NavBar', figma: 'global-header (69:3736), nav-bar-page-atom (69:4012)', render: () => <>
    <Row label="page atom">
      <NavBarItem>Default</NavBarItem><NavBarItem state="hover">Hover</NavBarItem><NavBarItem state="pressed">Pressed</NavBarItem>
      <NavBarItem active>Active</NavBarItem><NavBarItem state="focus">Focus</NavBarItem><NavBarItem disabled>Disabled</NavBarItem>
    </Row>
    <div style={{ width: 1200 }}><NavBar defaultValue="value" hasNotifications user={{ initials: 'JP', name: 'J. Parker' }} /></div>
  </> });

  IFS_GALLERY.push({ name: 'EntityHeader', figma: 'page-header (1588:1971)', render: () => <>
    <div style={{ width: 1200 }}>
      <EntityHeader title="Q1 2026 Strategy Framework" onTitleMenu={() => {}} status={<Status />}
        views={<span className="t-body-m-regular" style={{ color: 'var(--color-text-softer)' }}>[views slot]</span>}
        actions={<IFS.Button type="ghost" size="s">1 Recommendation</IFS.Button>} />
    </div>
    <div style={{ width: 1200, marginTop: 'var(--space-300)' }}>
      <EntityHeader title="Copy of Q1 2026 Enterprise Strategy" id="1/2" onBack={() => {}} backLabel="Back to Value frameworks" onTitleMenu={() => {}} status={<Status>Draft</Status>}
        actions={<IFS.Button type="primary" size="s">Review</IFS.Button>} />
    </div>
    <div style={{ width: 1200, marginTop: 'var(--space-300)' }}>
      <EntityHeader title="Q1 2026 Strategy Framework" status={<Status>Draft</Status>}
        center={<StageProgress current={1} steps={[{ label: 'Input' }, { label: 'Shape' }, { label: 'Review' }]} />}
        actions={<IFS.Button type="primary" size="s">Publish</IFS.Button>} />
    </div>
  </> });

  const FW_TABS = [{ value: 'all', label: 'All', count: 8 }, { value: 'active', label: 'Active', count: 1 }, { value: 'pending', label: 'Pending approval', count: 1 },
    { value: 'archived', label: 'Archived', count: 3 }, { value: 'draft', label: 'Draft', count: 3 }];
  const CreateBtn = () => <IFS.Button type="secondary" size="m" iconLeft="system-pencil-plus">Create</IFS.Button>;
  const SEARCH = { placeholder: 'Search strategy frameworks', suggestions: ['Which frameworks are waiting on my approval?'] };
  const Frame = ({ label, children }) => <div style={{ width: 1176, marginBottom: 'var(--space-700)' }}><div className="t-label-m-medium" style={{ color: 'var(--color-text-softer)', marginBottom: 'var(--space-300)' }}>{label}</div>{children}</div>;
  IFS_GALLERY.push({ name: 'EntityHeader: narrow widths', figma: 'Nov 19 rule: StageProgress opens from the status once it no longer fits; below 720 two rows: title + id, then status, views, other actions, primary last', render: () => {
    const steps = <IFS.StageProgress current={3} steps={[{ label: 'Input' }, { label: 'Shape' }, { label: 'Review' }, { label: 'Approve' }]} />;
    const acts = <><IFS.CommentButton size="s" /><IFS.Button type="secondary" size="s">Approval chain</IFS.Button></>;
    return <>{[1300, 1000, 640, 360].map(w => <Row key={w} label={`${w}px`} top><div style={{ width: w }}>
      <EntityHeader title="Copy of Q1 2026 Enterprise Strategy Framework" id="FW-1042" onTitleMenu={() => {}} status={<IFS.Indicator size="xs" type="warning">Pending approval</IFS.Indicator>}
        views={<IFS.SegmentedControl size="s" defaultValue="o" aria-label="View" options={[{ value: 'o', iconLeft: 'overview', ariaLabel: 'Overview' }, { value: 'n', iconLeft: 'node-map', ariaLabel: 'Node map' }]} />}
        center={steps} actions={acts} primaryAction={<IFS.Button type="primary" size="s">Approve</IFS.Button>} /></div></Row>)}</>;
  } });

  IFS_GALLERY.push({ name: 'PageHeader: narrow widths', figma: 'Nov 19 rule: below 720 the tabs and search go onto separate rows', render: () => <>
    {[1100, 600].map(w => <Row key={w} label={`${w}px`} top><div style={{ width: w }}>
      <PageHeader title="Strategy frameworks" description="Frameworks set how investments are valued." actions={<IFS.Button type="secondary" size="m" iconLeft="system-pencil-plus">Create</IFS.Button>}
        tabs={{ items: [{ value: 'a', label: 'Active', count: 3 }, { value: 'd', label: 'Drafts', count: 5 }, { value: 'r', label: 'Archived', count: 12 }], defaultValue: 'a' }} search={{ placeholder: 'Search frameworks' }} /></div></Row>)}
  </> });

  IFS_GALLERY.push({ name: 'PageHeader', figma: 'page-top (244:117279, key c5e4c474…)', render: () => <>
    <Frame label="Default — description, Create, tabs with counts, smart search (library page)">
      <PageHeader title="Strategy framework" description="Published, archived, and draft strategy frameworks" actions={<CreateBtn />}
        tabs={{ items: FW_TABS, defaultValue: 'all' }} search={SEARCH} />
    </Frame>
    <Frame label="cooper = true, Show button = false (Home; the instance overrides the gap to 12)">
      <PageHeader eyebrow title="Welcome back, Jordan." description="2.8M simulations completed while you were away. Here are the items that require your input and attention right now."
        style={{ gap: 'var(--space-300)' }} tabs={{ items: [{ value: 'w', label: 'My works', count: 3 }, { value: 'd', label: 'Decisions', count: 6 }, { value: 'c', label: 'Conversations', count: 3 }, { value: 'f', label: 'Following', count: 3 }], defaultValue: 'd' }}
        search={{ placeholder: 'Search' }} />
    </Frame>
    <Frame label="show search = false">
      <PageHeader title="Strategy framework" description="Published, archived, and draft strategy frameworks" actions={<CreateBtn />} tabs={{ items: FW_TABS, defaultValue: 'all' }} />
    </Frame>
    <Frame label="No description — title only, Tabs size L (Build / Idea Pad)">
      <PageHeader title="Build" actions={<CreateBtn />} tabs={{ size: 'l', items: [{ value: 'ideas', label: 'Idea Pad' }, { value: 'inv', label: 'Investments' }], defaultValue: 'ideas' }} />
    </Frame>
    <Frame label="Title + description only (no tabs, no search, no button)">
      <PageHeader title="Value models" description="Value models used across frameworks" />
    </Frame>
  </> });

  IFS_GALLERY.push({ name: 'AppShell', figma: 'not a Figma component — layout of "Map - Overview - Default" (4484:116532)', render: () => {
    const [stage, setStage] = React.useState('value');
    const [sel, setSel] = React.useState('active');
    return (
      <div style={{ width: 1440, maxWidth: '100%', border: '1px solid var(--color-border-soft)' }}>
        <AppShell height={810}
          navBar={<NavBar value={stage} onChange={setStage} hasNotifications user={{ initials: 'JP', name: 'J. Parker' }} />}
          sideNav={<SideNav title="Value" items={valueNav} value={sel} onSelect={setSel} />}
          header={<>
            <EntityHeader title="Q1 2026 Strategy Framework" onTitleMenu={() => {}} status={<Status />}
              actions={<IFS.Button type="ghost" size="s">1 Recommendation</IFS.Button>} />
            <CanvasColumns columns={['Enterprise goals', 'Value framework', 'Strategic objectives', 'Value models', 'Measure output']} />
          </>}>
          <div style={{ height: 1600, padding: 'var(--space-600)', background: 'var(--color-surface-canvas)' }} className="t-body-m-regular">
            Content scrolls here — stage: {stage}, section: {sel}
          </div>
        </AppShell>
      </div>
    );
  } });

  IFS_GALLERY.push({ name: 'AppShell: panel push / over', figma: 'not a Figma component — panel mode by job (Nov 19): push = used with the page, over = preview; push falls back to a rail below 1024', render: () => {
    const [w, setW] = React.useState(1440);
    const [row, setRow] = React.useState('ID-1042');
    return (
      <IFS.Stack gap="300">
        <IFS.Inline gap="200">{[1440, 1100, 900, 700].map(v => <IFS.Button key={v} type={w === v ? 'primary' : 'secondary'} size="s" onClick={() => setW(v)}>{v}px</IFS.Button>)}</IFS.Inline>
        <section aria-label="Push panel" /* A11Y L5: each demo shell in its own section, so its nav bar is not a second page banner */ style={{ width: w, border: '1px solid var(--color-border-soft)' }}>
          <AppShell height={520}
            navBar={<NavBar defaultValue="value" user={{ initials: 'JP', name: 'J. Parker' }} />}
            sideNav={<SideNav title="Value" items={valueNav} defaultValue="active" />}
            header={<EntityHeader title="Q1 2026 Strategy Framework" />}
            panel={<IFS.Panel title="Readiness evaluation"><div className="t-body-m-regular">Panel content</div></IFS.Panel>}>
            <div style={{ padding: "var(--layout-page-margin)" }}><div className="ifs-grid">{[1, 2, 3, 4].map(i => <IFS.StatCard key={i} className="ifs-span-3" title={`Metric ${i}`} value="1,621" />)}</div></div>
          </AppShell>
        </section>
        <section aria-label="Over panel" style={{ width: w, border: '1px solid var(--color-border-soft)' }}>
          <AppShell height={420} onPanelClose={() => setRow(null)}
            navBar={<NavBar defaultValue="value" user={{ initials: 'JP', name: 'J. Parker' }} />}
            header={<EntityHeader title="Ideas (row preview: over)" />}
            panel={row ? <IFS.RecordPreview id={row} onClose={() => setRow(null)}><div className="t-body-m-regular">Details of {row}</div></IFS.RecordPreview> : null}>
            <IFS.Stack gap="100" style={{ padding: 'var(--layout-page-margin)' }}>
              {['ID-1042', 'ID-1043', 'ID-1044', 'ID-1045'].map(id => <IFS.Button key={id} type="secondary" size="m" onClick={() => setRow(id)}>Open {id}</IFS.Button>)}
            </IFS.Stack>
          </AppShell>
        </section>
      </IFS.Stack>
    );
  } });
}
