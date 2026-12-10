import React from 'react';
import { IFS } from '../components/index.js';

const IFS_GALLERY = [];
export default IFS_GALLERY;

{
  const { RegionState, Spinner, InlineLoading, Skeleton, FtaButton, PromptButton, CooperChip, ContextBar, MapBar, Button, StatCard } = IFS;
  const states = [undefined, 'hover', 'pressed', 'focus'];
  const Row = ({ label, children }) => <div className="g-row"><span className="g-label t-body-m-regular">{label}</span>{children}</div>;
  const Cell = ({ title, children, h }) => (
    <IFS.Stack gap="200" style={{ width: 376 }}>
      <span className="t-label-m-medium" style={{ color: 'var(--color-text-softer)' }}>{title}</span>
      <div style={{ minHeight: h, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{children}</div>
    </IFS.Stack>
  );
  const grid = { marginBottom: 'var(--space-600)' };

  IFS_GALLERY.push({ name: 'RegionState', figma: 'empty-state-organism (3782:18464) + empty-state-spinner-molecule (3782:24081); was EmptyState (G6-4, owner Dec 10)', render: () => <>
    <IFS.Inline gap="600" wrap style={grid}>
      <Cell title="cause=first-run" h={180}><RegionState cause="first-run" heading="No value frameworks yet" body="Create your first framework to start planning." primaryAction={{ label: 'Create framework' }} /></Cell>
      <Cell title="cause=empty-container" h={180}><RegionState cause="empty-container" heading="No models in this framework" body="Add a model to start scoring investments." primaryAction={{ label: 'Add model' }} /></Cell>
      <Cell title="cause=all-done" h={180}><RegionState cause="all-done" heading="All caught up" body="No frameworks are pending approval right now." /></Cell>
      <Cell title="cause=error" h={180}><RegionState cause="error" heading="Couldn’t load frameworks" body="The server didn’t respond. Try again in a minute." primaryAction={{}} /></Cell>
      <Cell title="cause=no-access" h={180}><RegionState cause="no-access" heading="You don’t have access to this framework" body="Ask the framework owner to share it with you." primaryAction={{}} /></Cell>
      <Cell title="cause=no-results-similar" h={180}><RegionState cause="no-results-similar" heading="No results for “WDRM-2”" body="You might be looking for" suggestions={['WDRM-1', 'WDRM-5', 'WDRM-6']} /></Cell>
      <Cell title="cause=no-results" h={180}><RegionState cause="no-results" heading="No frameworks match your filters" body="Try a different term, or clear filters to see all frameworks." primaryAction={{}} /></Cell>
      <Cell title="cause=loading" h={180}><RegionState cause="loading" heading="Loading frameworks…" /></Cell>
      <Cell title="all parts (anatomy)" h={180}><RegionState heading="Heading" body="One or two sentences: why it’s empty and what to do." suggestions={['{label}', '{label} ', '{label}  ']} secondaryAction={{ label: '{label}', icon: 'system-star-favourite' }} primaryAction={{ label: '{label}', icon: 'system-star-favourite' }} /></Cell>
    </IFS.Inline>
    <Row label="size=full">
      <div style={{ width: 640, height: 300, display: 'flex', background: 'var(--color-background-neutral-soft)', borderRadius: 'var(--radius-floating)' }}>
        <RegionState size="full" cause="empty-container" heading="No models in this framework" body="Add a model to start scoring investments." primaryAction={{ label: 'Add model' }} />
      </div>
    </Row>
  </> });

  IFS_GALLERY.push({ name: 'Spinner', figma: 'the loader ring (system-loader); the stacked look is RegionState cause="loading" (G6-4)', render: () => <>
    <Row label="ring (the building block)"><Spinner ring size={12} /><Spinner ring /><Spinner ring size={24} /></Row>
    <Row label="no options (kept for old callers)"><Spinner /><Spinner showText={false} /></Row>
  </> });

  IFS_GALLERY.push({ name: 'InlineLoading', figma: 'empty-state-loading-more-molecule (3782:24082); was LoadingMore (G6-4, owner Dec 10)', render: () => <>
    <Row label="end of a list"><InlineLoading>Loading more…</InlineLoading></Row>
    <Row label="saving"><InlineLoading>Saving…</InlineLoading></Row>
  </> });


  IFS_GALLERY.push({ name: 'Skeleton', figma: 'Content States › Skeleton (4759:9600); wraps content with loading (was LoadingRegion, G6-5)', render: () => {
    function Demo() {
      const [loading, setLoading] = React.useState(true);
      return <>
        <Row label="loading"><Button size="s" onClick={() => setLoading(l => !l)}>{loading ? 'Finish loading' : 'Reload'}</Button></Row>
        <Row label="wrapped around content">
          <div style={{ width: 286 }}><Skeleton loading={loading} label="stat" skeleton={<StatCard size="s" loading />}><StatCard size="s" title="Total capex" value="$4.2M" trend="+4%" /></Skeleton></div>
          <div style={{ width: 286 }}><Skeleton loading={loading} label="results" /></div>
        </Row>
      </>;
    }
    return <>
      <Row label="alone: shapes"><Skeleton width={180} height={14} /><Skeleton shape="circle" width={32} height={32} /><Skeleton shape="block" width={180} height={56} /></Row>
      <Demo />
    </>;
  } });

  IFS_GALLERY.push({ name: 'FtaButton', figma: 'FTA button (67:4758)', render: () => <>
    {[true, false].map(st => (
      <Row key={String(st)} label={`stroke=${st}`}>
        {states.map(s => <FtaButton key={s || 'default'} stroke={st} state={s} tooltip={false} />)}
        <FtaButton stroke={st} disabled />
        <FtaButton stroke={st} indicator={false} />
      </Row>
    ))}
    <Row label="hover tooltip"><div style={{ paddingTop: 'var(--space-800)' }}><FtaButton /></div></Row>
  </> });

  IFS_GALLERY.push({ name: 'PromptButton', figma: 'prompt-button (67:2937)', render: () => <>
    {['l', 'm'].map(z => (
      <Row key={z} label={`size=${z}`}>
        {states.map(s => <PromptButton key={s || 'default'} size={z} state={s}>{'{prompt-label}'}</PromptButton>)}
        <PromptButton size={z} disabled>{'{prompt-label}'}</PromptButton>
      </Row>
    ))}
  </> });

  IFS_GALLERY.push({ name: 'CooperChip', figma: 'cooper-chip-atom (3501:23480)', render: () => <Row label="states">
    <CooperChip />
    <CooperChip state="hover" />
    <CooperChip state="focus" />
    <CooperChip defaultSelected />
    <CooperChip disabled />
  </Row> });

  const prompts = ['Compare to peer', 'Compare to best practice'];
  const Labeled = ({ label, children }) => <IFS.Stack gap="200"><span className="g-label t-body-m-regular" style={{ width: 'auto' }}>{label}</span>{children}</IFS.Stack>;
  IFS_GALLERY.push({ name: 'ContextBar', figma: 'value-bottom-sheet-organism (789:37502); was BottomSheet (4-E, owner Dec 9)', render: () => <IFS.Stack gap="600" style={{ width: 1141 }}>
    <Labeled label="in progress"><ContextBar inProgress coverage={10} prompts={prompts} documents={{ label: '3 documents' }} onUpload={() => {}} /></Labeled>
    <Labeled label="not in progress"><ContextBar prompts={prompts} documents={{ label: '3 documents' }} onUpload={() => {}} /></Labeled>
    <Labeled label="Active (read-only)"><ContextBar prompts={prompts} documents={{ label: '16 documents' }} /></Labeled>
    <Labeled label="600px wide: the left side shrinks, then the prompts hide; nothing overflows"><IFS.Stack gap="300" style={{ width: 600 }}>
      <ContextBar inProgress coverage={10} prompts={prompts} documents={{ label: '3 documents' }} onUpload={() => {}} />
    </IFS.Stack></Labeled>
    <Labeled label="a page with no entity: no bar; the orb and prompts float at the bottom end (AppShell cooper, 4-E2)">
      <div style={{ position: 'relative', height: 120, background: 'var(--color-surface-page)', borderRadius: 'var(--radius-card)' }}><IFS.CooperFloat prompts={prompts} /></div>
    </Labeled>
  </IFS.Stack> });
  IFS_GALLERY.push({ name: 'MapBar', figma: 'explore-bottom-sheet (72:4676); was BottomSheet type="explore" (B2, owner Dec 9)', render: () => <IFS.Stack gap="600" style={{ width: 1141 }}>
    <Labeled label="default"><MapBar prompts={['What’s this signal?', 'Open overnight log']} /></Labeled>
    <Labeled label="600px wide: the map fields scroll sideways, then the prompts hide"><div style={{ width: 600 }}><MapBar prompts={['What’s this signal?', 'Open overnight log']} /></div></Labeled>
  </IFS.Stack> });
}
