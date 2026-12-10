// Screen 09 — Plan · one investment (an entity page). Breadcrumb (7 levels: the middle folds into "…"), EntityHeader with StageProgress
// (128 per stage; the long stage names are cut with a tooltip), Tabs that overflow into "More", SideNav built on Tree (a group with a page,
// a group without one, a section with a title action), ContextBar, and a modal of each size by task: s Delete / Submit, m Edit details, l Compare.
// Data: Anubis Switchyard Transformer Update (CLTDEMO 2900, NG150017) with its two alternatives and their CAPEX by year.
const invTrail = ['Whistler Group', 'z_Special Projects', 'Standard Model Investments', 'Electrical', 'Electrical Generation', 'Nuclear'];
const invAlternatives = [
  { id: 'alt-replace', name: 'Replace Transformer', selected: true, spend: '$20.4M', value: '76,679', start: 'Jul 1, 2028', end: 'Dec 31, 2031',
    capex: { 2028: '$1.67M', 2029: '$3.60M', 2030: '$4.81M', 2031: '$10.06M', 2032: '—', 2033: '—' } },
  { id: 'alt-refurb', name: 'Refurbish Transformer', selected: false, spend: '$13.1M', value: '32,115', start: 'Jul 1, 2028', end: 'Feb 8, 2033',
    capex: { 2028: '$1.09M', 2029: '$2.22M', 2030: '$2.98M', 2031: '$6.52M', 2032: '—', 2033: '$0.10M' } },
];
const invYears = [2028, 2029, 2030, 2031, 2033]; // 2032 has no spend in either alternative
const invStages = ['Initial', 'Long term planning', 'Short term planning', 'Execution', 'Closed'];
const invOwners = ['Helmut Epp', 'Behzad Aalipur', 'Michael Brown', 'Ken Ishiguro'];
const invTabs = [
  { value: 'overview', label: 'Overview' }, { value: 'alternatives', label: 'Alternatives', count: 2 }, { value: 'spend', label: 'Spend forecast' },
  { value: 'value', label: 'Value' }, { value: 'risk', label: 'Risk', count: 4 }, { value: 'milestones', label: 'Milestones', count: 5 },
  { value: 'assets', label: 'Assets', count: 1 }, { value: 'documents', label: 'Documents', count: 3 }, { value: 'approvals', label: 'Approvals' },
  { value: 'scenarios', label: 'Scenarios', count: 3 }, { value: 'related', label: 'Related investments', count: 2 }, { value: 'constraints', label: 'Constraints' },
  { value: 'custom', label: 'Custom fields' }, { value: 'notes', label: 'Notes' }, { value: 'activity', label: 'Activity' },
];
const invNav = [
  { id: 'investments', label: 'Investments', href: '#investment', children: [
    { id: 'anubis', label: 'Anubis Switchyard Transformer Update', href: '#investment' },
    { id: 'athena', label: 'Athena Generator Upgrades' },
    { id: 'bacchus', label: 'Bacchus Generator Upgrades' },
  ] },
  { id: 'scenarios', label: 'Scenarios', children: [{ id: 's1684', label: '01_Requested' }, { id: 's6864', label: '02_Optimized' }, { id: 's7244', label: '05_Re-Optimized' }] },
  { type: 'section', label: 'Reports', action: { icon: 'system-plus', label: 'Create report' }, items: [
    { id: 'r-spend', label: 'Spend by year' }, { id: 'r-value', label: 'Value by measure' }, { id: 'r-risk', label: 'Risk register' },
  ] },
];

function ScreenInvestment({ bp, height }) {
  const { AppShell, NavBar, SideNav, Breadcrumb, EntityHeader, StageProgress, Indicator, CollaboratorsButton, CommentButton, Button, Tabs,
    StatCard, ContentCard, ContextBar, DocumentsContext, useDocuments, Modal, Table, TextField, TextArea, Select, RegionState, Stack } = IFS;
  const toast = useToast();
  const [tab, setTab] = React.useState('overview');
  const [alts, setAlts] = React.useState(invAlternatives);
  const [modal, setModal] = React.useState(null); // { kind: 'delete' | 'submit' | 'edit' | 'compare', alt }
  const [name, setName] = React.useState('Anubis Switchyard Transformer Update');
  const [owner, setOwner] = React.useState('Helmut Epp');
  const close = () => setModal(null);
  const docs = useDocuments({ defaultDocuments: [
    { id: 'd1', name: 'Switchyard inspection report 2025.pdf', date: 'Oct 14, 2025' },
    { id: 'd2', name: 'Transformer replacement estimate.xlsx', date: 'Sep 30, 2025' },
    { id: 'd3', name: 'Outage plan Unit 1.docx', date: 'Aug 22, 2025' }] });
  // Plan › Whistler Group › … › Nuclear › the investment: 8 levels, so the middle folds into "…" (each hidden level is a link)
  const crumbs = [{ label: 'Plan', href: '#investment-plan' }, ...invTrail.map((l, i) => ({ label: l, href: `#investment-p${i}` })), { label: name }];

  const header = (
    <EntityHeader title={name} id="NG150017" onTitleMenu={() => toast('Investment activity')}
      status={<Indicator size="xs" type="gray">Draft</Indicator>}
      center={<StageProgress current={1} steps={invStages.map(label => ({ label }))} />}
      actions={<>
        <CollaboratorsButton accepted={2} invited={3} onClick={() => toast('Collaborators')} />
        <CommentButton onClick={() => toast('Comments')} />
        <Button type="secondary" size="s" onClick={() => setModal({ kind: 'edit' })}>Edit details</Button>
      </>}
      primaryAction={<Button type="primary" size="s" onClick={() => setModal({ kind: 'submit' })}>Submit</Button>} />
  );

  const overview = <>
    <StatCard cards={[
      { title: 'Total spend', value: '$20.4M', description: 'Replace transformer, 2028–2031', descriptionPosition: 'inline' },
      { title: 'Value', value: '76,679', description: 'value framework score', descriptionPosition: 'inline' },
      { title: 'Spend starts', value: 'Jul 2028' },
      { title: 'In service', value: 'Dec 2031' },
    ]} />
    <p className="t-body-m-regular" style={{ margin: 0, color: 'var(--color-text-soft)', maxWidth: '72ch' }}>
      Recent inspections raised several issues with the switchyard transformer in Anubis Nuclear Station Unit 1. It is not yet near end of life,
      but the reliability, safety and environmental risks need investment now. Both replacement and refurbishment were considered.</p>
    <Stack gap="200">
      <IFS.Inline gap="200" align="center" style={{ justifyContent: 'space-between' }}>
        <h2 className="t-heading-h4-semibold" style={{ margin: 0 }}>Alternatives</h2>
        <Button type="tertiary" size="s" iconLeft="compare" onClick={() => setModal({ kind: 'compare' })}>Compare</Button>
      </IFS.Inline>
      <div className="ifs-grid">
        {alts.map(a => (
          <ContentCard key={a.id} className="ifs-span-6" title={a.name} description={`${a.start} – ${a.end}`} meta={a.spend}
            selected={a.selected} onClick={() => setTab('alternatives')}
            tertiaryAction={a.selected ? undefined : { children: 'Delete', iconLeft: 'system-trash-delete', onClick: () => setModal({ kind: 'delete', alt: a }) }}
            primaryAction={a.selected ? undefined : { children: 'Select', onClick: () => { setAlts(l => l.map(x => ({ ...x, selected: x.id === a.id }))); toast(`${a.name} selected`); } }} />
        ))}
      </div>
    </Stack>
  </>;

  const compareColumns = [
    { key: 'name', title: 'Alternative', width: '1fr' },
    ...invYears.map(y => ({ key: 'y' + y, title: String(y), width: 96, type: 'number' })),
    { key: 'spend', title: 'Total', width: 96, type: 'number' },
    { key: 'value', title: 'Value', width: 96, type: 'number' },
  ];
  const compareRows = alts.map(a => ({ id: a.id, name: a.name, spend: a.spend, value: a.value,
    ...Object.fromEntries(invYears.map(y => ['y' + y, a.capex[y]])) }));

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <AppShell height={height} title={name} module="Plan" /* tab title, rule 9.27 */
        navBar={<NavBar stages={DEMO_STAGES} defaultValue="plan" onChange={navStage} hasNotifications user={{ initials: 'JP', name: 'J. Parker' }}
          onSearch={() => toast('Search')} onSettings={() => toast('Settings')} onNotifications={() => toast('Notifications')} />}
        sideNav={<SideNav title="Plan" items={invNav} defaultValue="anubis" defaultCollapsed /* collapsed so the header has room for StageProgress */
          onSelect={id => id !== 'anubis' && id !== 'investments' && toast('This page isn’t part of this prototype')} />}
        header={header}
        bottom={<ContextBar left={<DocumentsContext controller={docs} />}
          prompts={['Why replace, not refurbish?', 'What happens if we defer a year?']} onPrompt={l => toast(`Asked Cooper: ${l}`)} onCooper={() => toast('Opening Cooper')} />}>
        <Stack gap="page-gap" style={{ boxSizing: 'border-box', width: '100%', maxWidth: 'calc(var(--layout-max-content-width) + 2 * var(--layout-page-margin))', margin: '0 auto', padding: 'var(--layout-page-gap) var(--layout-page-margin)' }}>
          <div><Breadcrumb items={crumbs} /></div>
          <Tabs aria-label="Investment views" items={invTabs} value={tab} onChange={setTab} />
          {tab === 'overview' ? overview
            : <RegionState cause="empty-container" heading={invTabs.find(t => t.value === tab).label} body="This view isn’t part of this prototype." />}
        </Stack>
      </AppShell>

      {/* s: a confirmation (one decision) */}
      <Modal open={!!modal && modal.kind === 'delete'} onOpenChange={o => !o && close()} size="s" title="Delete alternative?"
        secondaryAction={{ label: 'Cancel', onClick: close }}
        primaryAction={{ label: 'Delete', onClick: () => { setAlts(l => l.filter(a => a.id !== modal.alt.id)); toast(`${modal.alt.name} deleted`); close(); } }}>
        <p className="t-body-m-regular" style={{ margin: 0 }}>{modal && modal.alt ? modal.alt.name : ''} and its spend forecast will be deleted. You can’t undo this.</p>
      </Modal>
      <Modal open={!!modal && modal.kind === 'submit'} onOpenChange={o => !o && close()} size="s" title="Submit for approval?"
        secondaryAction={{ label: 'Cancel', onClick: close }} primaryAction={{ label: 'Submit', onClick: () => { toast('Submitted to Michael Brown for approval'); close(); } }}>
        <p className="t-body-m-regular" style={{ margin: 0 }}>Michael Brown approves investments under $25M. You can still edit it until it’s approved.</p>
      </Modal>
      {/* m: a form with several fields */}
      <Modal open={!!modal && modal.kind === 'edit'} onOpenChange={o => !o && close()} size="m" title="Edit details"
        secondaryAction={{ label: 'Cancel', onClick: close }} primaryAction={{ label: 'Save', onClick: () => { toast('Details saved'); close(); } }}>
        <Stack gap="stack">
          <TextField label="Name" required value={name} onChange={v => setName(v)} />
          <TextArea size="m" label="Description" defaultValue="Recent inspections raised several issues with the switchyard transformer in Anubis Nuclear Station Unit 1." />
          <Select label="Owner" options={invOwners} value={owner} onChange={setOwner} />
          <Select label="Portfolio" options={['Nuclear', 'Renewables', 'Thermal']} defaultValue="Nuclear" />
        </Stack>
      </Modal>
      {/* l: wide content, a table */}
      <Modal open={!!modal && modal.kind === 'compare'} onOpenChange={o => !o && close()} size="l" title="Compare alternatives"
        secondaryAction={{ label: 'Close', onClick: close }}
        primaryAction={{ label: 'Export', onClick: () => { toast('Exported the comparison'); close(); } }}>
        <Table columns={compareColumns} rows={compareRows} rowHeight={48} />
      </Modal>
    </div>
  );
}

SCREENS.push({ id: 'investment', name: 'Plan · Investment', Comp: ScreenInvestment });
