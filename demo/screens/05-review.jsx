// Screen 05 — Review (Approve step). Builder: data. Spec: guide/components.md
const reviewStages = [
  { value: 'command', label: 'Home' }, { value: 'value', label: 'Value' }, { value: 'explore', label: 'Explore' },
  { value: 'build', label: 'Build' }, { value: 'plan', label: 'Plan' }, { value: 'results', label: 'Results' },
];

const reviewStats = [
  { title: 'Portfolio value', trend: '4.8%', compare: { from: '$2.14B', to: '$2.24B', fromLabel: 'Current', toLabel: 'Proposed' } },
  { title: 'Investments re-scored', value: '1,621', description: '357 gained • 519 lost • 745 unchanged' },
  { title: 'Finding tier changes', value: '876', description: '52 gained • 31 lost • 12 major shift' },
  { title: 'Governance flags', value: '1', description: 'executing investment affected' },
];

const reviewMetrics = [
  { title: 'Investments re-scored', value: '1,621' },
  { title: 'Net value change', value: '-3.1%', direction: 'down', tone: 'danger' },
  { title: 'Materially impacted', value: '225' },
  { title: 'Funding-tier changes', value: '38' },
];

// Bar heights (px of a 200px / 250-unit plot) from the spec. The kit draws value/max × 192px, so value = px × 250 / 192.
const reviewBinsPx = [
  ['Major loss', 41, 'loss', 5, 51], ['Moderate loss', 48, 'loss', 4, 60], ['Minor loss', 67, 'loss', 3, 84],
  ['No material change', 140, 'unchanged', null, 175],
  ['Minor gain', 81, 'gain', 3, 101], ['Moderate gain', 74, 'gain', 4, 93], ['Major gain', 38, 'gain', 5, 48],
];
const reviewBins = reviewBinsPx.map(([label, px, tone, step, n]) => ({
  label, value: (px * 250) / 192, tone, step: step || undefined, n,
  color: tone === 'unchanged' ? 'var(--color-data-viz-neutral)' : undefined,
}));
const reviewLegend = [
  { label: 'Loss', color: 'var(--color-data-viz-diverging-positive-2)' },
  { label: 'No change', color: 'var(--color-data-viz-neutral)' },
  { label: 'Gain', color: 'var(--color-data-viz-diverging-negative-2)' },
];

const reviewUnchangedTypes = ['Reliability', 'Safety', 'Cost', 'Asset Replacement'];
const reviewUnchangedNames = ['Feeder Upgrade', 'Pole Replacement', 'Meter Refresh', 'Line Reconductoring', 'Switchgear Renewal', 'Cable Replacement'];
const reviewRows = [
  { id: 'g1', group: 'Biggest gainers', name: 'Substation 12 Reliability Upgrade', type: 'Reliability', total: { from: '$3.1M', to: '$4.4M' }, change: { value: '+$1.3M', direction: 'up' }, ratio: { from: '2.6', to: '3.7' } },
  { id: 'g2', group: 'Biggest gainers', name: 'Grid Hardening Program', type: 'Reliability', total: { from: '$5.0M', to: '$6.2M' }, change: { value: '+$1.2M', direction: 'up' }, ratio: { from: '2.5', to: '3.1' } },
  { id: 'g3', group: 'Biggest gainers', name: 'Transformer Replacement — North', type: 'Asset Replacement', total: { from: '$2.8M', to: '$3.4M' }, change: { value: '+$0.6M', direction: 'up' }, ratio: { from: '1.9', to: '2.3' } },
  { id: 'l1', group: 'Lost the most value', name: 'Vegetation Management', type: 'Safety', total: { from: '$4.2M', to: '$2.9M' }, change: { value: '−$1.3M', direction: 'down' }, ratio: { from: '1.6', to: '1.1' } },
  { id: 'l2', group: 'Lost the most value', name: 'Safety Compliance Retrofit', type: 'Cost', total: { from: '$3.6M', to: '$3.0M' }, change: { value: '−$0.6M', direction: 'down' }, ratio: { from: '1.7', to: '1.4' } },
  // "Unchanged · 408": generated placeholder rows (the spec only gives the count; the group starts collapsed).
  ...Array.from({ length: 408 }, (_, i) => {
    const v = 0.4 + ((i * 37) % 21) / 10, r = (1 + ((i * 13) % 15) / 10).toFixed(1);
    return { id: 'u' + i, group: 'Unchanged', name: `${reviewUnchangedNames[i % 6]} ${String(i + 1).padStart(3, '0')}`, type: reviewUnchangedTypes[i % 4],
      total: { from: IFS.format.money(v * 1e6, { unit: 'M', decimals: 1 }), to: IFS.format.money(v * 1e6, { unit: 'M', decimals: 1 }) }, change: { value: '$0' }, ratio: { from: r, to: r } };
  }),
];

const reviewSections = [
  { id: 'impact', title: 'Portfolio impact', badge: { label: '+4.8%', tone: 'success', icon: 'arrow-caret-up-filled' },
    content: <IFS.ReadinessFacts rows={[['Current value', '$2.14B'], ['Proposed value', '$2.24B'], ['Net change', '+4.8%', 'success']]} /> },
  { id: 'rescored', title: 'Investments re-scored', badge: '1,621',
    content: <IFS.ReadinessFacts rows={[['Gained', '357'], ['Lost', '519'], ['Unchanged', '745']]} /> },
  { id: 'tiers', title: 'Fundings-tier changes', badge: '38',
    content: <IFS.ReadinessFacts rows={[['Funding-tier changes', '38']]} /> },
  { id: 'risks', title: 'Flagged risks', badge: { label: '1 resolved', tone: 'success' },
    content: <IFS.ReadinessFacts rows={[['Executing investment affected', 'Resolved', 'success']]} /> },
  { id: 'notes', title: 'Reviewer notes', count: 2,
    content: <p className="t-body-m-regular" style={{ margin: 0, color: 'var(--color-text-soft)' }}>2 notes in the approval chain.</p> },
];

function ScreenReview({ bp, height }) {
  const { AppShell, NavBar, SideNav, EntityHeader, Indicator, SegmentedControl, StageProgress, CollaboratorsButton, CommentButton, Button,
    SplitButton, StatCardsRow, Tabs, InvestmentValueImpact, TableReview, Panel, ReadinessEvaluation, ContextBar, EmptyState } = IFS;
  const toast = useToast();
  const [tab, setTab] = React.useState('impact');
  const [approved, setApproved] = React.useState(false);
  const [view, setView] = React.useState('overview');

  const header = (
    <EntityHeader title="Copy of Q1 2026 Enterprise Strategy Framework" onTitleMenu={() => toast('Framework menu')}
      status={<Indicator size="xs" type="orange">Pending approval</Indicator>}
      views={<SegmentedControl size="s" value={view} onChange={setView} options={[
        { value: 'overview', iconLeft: 'overview', ariaLabel: 'Overview' },
        { value: 'node-map', iconLeft: 'node-map', ariaLabel: 'Node map' },
        { value: 'capital-flow', iconLeft: 'capital-flow', ariaLabel: 'Capital flow' },
      ]} />}
      center={<StageProgress current={3} steps={[{ label: 'Input' }, { label: 'Shape' }, { label: 'Review' }, { label: 'Approve' }]} />}
      actions={<>
        <CollaboratorsButton accepted={3} invited={5} onClick={() => toast('Collaborators')} />
        <CommentButton size="s" onClick={() => toast('Comments')} />
        <Button type="secondary" size="s" onClick={() => toast('Approval chain')}>Approval chain</Button>
      </>}
      primaryAction={<>
        {approved
          ? <SplitButton disabled iconLeft="system-check" items={[{ label: 'Request revisions' }]}>Approved</SplitButton>
          : <SplitButton onClick={() => { setApproved(true); toast('Framework approved'); }}
              items={[{ label: 'Request revisions', description: 'Send it back to the author to revise.', onClick: () => toast('Revisions requested') }]}>Approve</SplitButton>}
      </>} />
  );

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <AppShell height="100%" title="Copy of Q1 2026 Enterprise Strategy Framework" module="Value" /* tab title, rule 9.27 */
        navBar={<NavBar stages={reviewStages} defaultValue="value" onChange={navStage} hasNotifications user={{ initials: 'JP', name: 'J. Parker' }} />}
        sideNav={<SideNav title="Value" defaultCollapsed items={[{ id: 'active', label: 'Active framework' }]} onSelect={goValueNav} />}
        header={header}
        bottom={<ContextBar prompts={['Explain me the value impact', 'Evaluate publish risk']} onPrompt={l => toast(l)} onCooper={() => toast('Cooper')} />}
        panel={ // through AppShell: below md (1024) the push panel folds to its rail and expands over the content (F-29, WCAG 1.4.10)
          <Panel title="Readiness evaluation" onEvidence={() => toast('Evidence chain')}>
            <ReadinessEvaluation
              summary={{ title: 'Ready to approve', text: 'All governance checks passed and the one flagged risk has been resolved. Net portfolio value rises 4.8% ($2.14B → $2.24B) with 1,621 investments re-scored.' }}
              readiness={100}
              checks={[
                { label: 'Objective weighting', type: 'done', right: 'Passed' },
                { label: 'Strategic alignment', type: 'done', right: 'Passed' },
                { label: 'Risk balance', type: 'done', right: 'Passed' },
                { label: 'Governance flags', type: 'done', right: 'Passed' },
              ]}
              sections={reviewSections} />
          </Panel>
        }>
        <div style={{ display: 'flex', height: '100%', minHeight: 0 }}>
          <div className="ifs-scroll" style={{ flex: '1 1 0', minWidth: 0, overflow: 'auto' }}>
            <IFS.Stack gap="page-gap" style={{ boxSizing: 'border-box', width: '100%', maxWidth: 'calc(var(--layout-max-content-width) + 2 * var(--layout-page-margin))', margin: '0 auto', padding: 'var(--layout-page-gap) var(--layout-page-margin)' }}>
              <IFS.Stack gap="200">
                <span className="t-heading-h2-medium" style={{ color: 'var(--color-text)' }}>Executive summary</span>
                <span className="t-label-m-medium" style={{ color: 'var(--color-text-soft)' }}>Applying this change increases Reliability influence by 18%, decreases Safety influence by 7%, and changes the value of 876 {IFS.term('investment', { count: 876 })}.</span>
              </IFS.Stack>
              <StatCardsRow cards={reviewStats} style={{ gap: 'var(--layout-page-gap)' }} />
              <Tabs aria-label="Review views" value={tab} onChange={setTab} items={[{ value: 'impact', label: 'Portfolio impact' }, { value: 'alignment', label: 'Strategic alignment' }]} />
              {tab === 'impact' ? <>
                <InvestmentValueImpact metrics={reviewMetrics} bins={reviewBins} legend={reviewLegend} max={250} ticks={6} barValue={b => b.n}
                  format={b => `${b.label}: about ${IFS.format.plural(b.n, { one: `# ${IFS.term('investment')}`, other: `# ${IFS.term('investment', { count: 2 })}` })}`} />
                <TableReview rows={reviewRows} defaultCollapsed={['Unchanged']} onFilter={k => toast(`Filter ${k === 'name' ? 'Investment' : 'Type'}`)} />
              </> : (
                <EmptyState cause="empty-container" heading="Strategic alignment" body="This view is not part of this prototype." />
              )}
            </IFS.Stack>
          </div>
        </div>
      </AppShell>
    </div>
  );
}

SCREENS.push({ id: 'review', name: 'Review (Approve step)', Comp: ScreenReview });
