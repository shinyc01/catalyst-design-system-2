import React from 'react';
import { IFS } from '../components/index.js';

const IFS_GALLERY = [];
export default IFS_GALLERY;

{
  const { Badge, Avatar, AvatarGroup, Status, Indicator, StatCard, ContentCard, Table, NotificationCard, ProgressBar } = IFS;
  const Row = ({ label, children, style }) => <div className="g-row" style={style}><span className="g-label t-body-m-regular">{label}</span>{children}</div>;

  IFS_GALLERY.push({ name: 'Badge', figma: 'badge-atom (83:52162)', render: () => <>
    {['white', 'black', 'red', 'green', 'orange'].map(c => (
      <Row key={c} label={c}>{['l', 'm', 's'].map(z => <Badge key={z} color={c} size={z} iconLeft="system-star-favourite">{'{label}'}</Badge>)}</Row>
    ))}
    <Row label="info">{['l', 'm', 's'].map(z => <Badge key={z} color="info" size={z} iconLeft="system-access-point">{'{label}'}</Badge>)}</Row>
    <Row label="black borderless">{['l', 'm', 's'].map(z => <Badge key={z} color="black" borderless size={z} iconLeft="system-star-favourite">{'{label}'}</Badge>)}</Row>
    <Row label="ghost"><Badge color="ghost" iconLeft="system-star-favourite">{'{label}'}</Badge></Row>
    <Row label="loading">{['l', 'm', 's'].map(z => <Badge key={z} color="loading" size={z} />)}</Row>
    <Row label="long label (max 12.5rem, ellipsis + title while cut; 6-C)"><Badge size="m">Distribution substation transformer replacement programme</Badge></Row>
    <Row label="extras (status: an Indicator next to the badge, 6-H)">
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-100)' }}><Badge>Capital</Badge><Indicator type="info">In review</Indicator></span>
      <Badge avatar={{ initials: 'TN', type: 'blue' }}>Avatar</Badge>
      <Badge iconRight="system-heart">Icon right</Badge>
    </Row>
  </> });

  const types = ['awaiting', 'black', 'red', 'dark-orange', 'orange', 'yellow', 'brown', 'dark-blue', 'blue', 'light-blue', 'green', 'lime', 'dark-purple', 'purple', 'light-purple', 'dark-pink', 'light-pink', 'cooper', 'inactive'];
  const groupPeople = ['Ava Lindqvist', 'Ben Okafor', 'Chloe Martin', 'Dev Patel', 'Emma Rossi', 'Farid Haddad', 'Grace Kim'].map(name => ({ name, type: 'auto' }));
  IFS_GALLERY.push({ name: 'Avatar', figma: 'avatar-atom (260:17144), avatar-organism (260:19923)', render: () => <>
    {[undefined, 'hover', 'pressed', 'focus'].map(s => (
      <Row key={s || 'default'} label={s || 'default'} style={{ gap: 'var(--space-600)' }}>
        {types.map(t => <Avatar key={t} type={t} initials="UN" state={s} onClick={() => {}} label={t} />)}
      </Row>
    ))}
    <Row label="loading"><Avatar type="loading" /></Row>
    <Row label="sizes + status">{['xs', 's', 'm', 'l', 'xl'].map(z => <Avatar key={z} size={z} initials="UN" status="check" />)}</Row>
    <Row label="status types">{['check', 'online', 'offline', 'warning', 'error'].map(st => <Avatar key={st} size="l" type="auto" name={`Tom ${st}`} status={st} />)}</Row>
    {/* AvatarGroup (owner Dec 10, DD-U1 + DD-A2): part of Avatar; at most 4, then "+N" ("and N more") opening the hidden people */}
    <Row label="AvatarGroup (max 4, +N opens the rest)"><AvatarGroup label="Collaborators" people={groupPeople} /></Row>
    <Row label="AvatarGroup sizes">{['xs', 's', 'm', 'l'].map(z => <AvatarGroup key={z} size={z} people={groupPeople.slice(0, 6)} />)}</Row>
    <Row label="AvatarGroup clickable, 3 people"><AvatarGroup people={groupPeople.slice(0, 3)} onPersonClick={() => {}} /></Row>
  </> });

  IFS_GALLERY.push({ name: 'Status', figma: 'status-risk-molecule (69:1729), status-readiness-molecule (1440:5273), Patterns status (12:210060); was RiskStatus / ReadinessStatus / ApprovalStatus (G6-7, owner Dec 10)', render: () => <>
    {['success', 'warning', 'danger'].map(t => (
      <Row key={t} label={`risk ${t}`} style={{ gap: 'var(--space-800)' }}>
        <Status kind="risk" type={t} onClick={() => {}} />
        <Status kind="risk" type={t} state="hover" onClick={() => {}} />
        <Status kind="risk" type={t} disabled onClick={() => {}} />
        <Status kind="risk" type={t} state="focus" onClick={() => {}} />
        {t === 'success' && <Status kind="risk" loading />}
      </Row>
    ))}
    {['success', 'warning', 'danger', 'in-progress', 'active', 'loading'].map(t => (
      <Row key={t} label={`readiness ${t}`} style={{ gap: 'var(--space-500)' }}>
        <div style={{ width: 164 }}><Status kind="readiness" type={t} end="Text">Text</Status></div>
        {t !== 'success' && <div style={{ width: 164 }}><Status kind="readiness" type={t} indicators={[{ type: 'danger', label: 'text' }, { type: 'warning', label: 'text' }]}>Text</Status></div>}
      </Row>
    ))}
    <Row label="approval (mark)">{['success', 'rejected', 'awaiting', 'empty'].map(t => <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-150)' }}><Status kind="approval" type={t} /><span className="t-body-m-regular">{t}</span></span>)}</Row>
    <Row label="approval (row)"><div style={{ width: 240 }}><Status kind="approval" type="awaiting" layout="row" end="Mia Chen" /></div></Row>
  </> });

  IFS_GALLERY.push({ name: 'Indicator', figma: 'indicator-molecule (1074:180251) + status-indicator-atom (789:39211); the dot alone was StatusIndicator (G6-6, owner Dec 10)', render: () => <>
    {['s', 'xs'].map(z => (
      <Row key={z} label={z} style={{ gap: 'var(--space-600)' }}>
        {['warning', 'success', 'danger', 'info', 'accent', 'neutral', 'cooper', 'archive', 'loading'].map(t => <Indicator key={t} size={z} type={t}>text</Indicator>)}
      </Row>
    ))}
    {[false, true].map(st => (
      <Row key={String(st)} label={st ? 'no text, stroke' : 'no text (label for screen readers)'}>
        {['neutral', 'danger', 'success', 'warning', 'cooper', 'info'].map(t => <Indicator key={t} type={t} stroke={st} label={t} />)}
      </Row>
    ))}
    <Row label="button right"><Indicator type="info" buttonRight="system-close" buttonLabel="Remove">text</Indicator></Row>
  </> });

  IFS_GALLERY.push({ name: 'StatCard', figma: 'stat-card-organism (3643:35055)', render: () => <>
    <Row label="m / s">
      <StatCard style={{ width: 286 }} title="Title" value="Value" description="Description" trend="3%" />
      <StatCard style={{ width: 286 }} size="s" title="Title" value="Value" description="Description" trend="3%" />
    </Row>
    <Row label="loading">
      <StatCard style={{ width: 286 }} loading trend="3%" />
      <StatCard style={{ width: 286 }} size="s" loading trend="3%" />
    </Row>
    <Row label="description inline">
      <StatCard style={{ width: 286 }} descriptionPosition="inline" title="Title" value="Value" description="Description" trend="3%" />
      <StatCard style={{ width: 286 }} descriptionPosition="inline" size="s" title="Title" value="Value" description="Description" trend="3%" />
    </Row>
    <Row label='compare (from → to; the arrow is read "to", CD-5)'>
      <StatCard style={{ width: 286 }} title="Portfolio value" trend="4.8%" compare={{ from: '$2.14B', to: '$2.24B', fromLabel: 'Current', toLabel: 'Proposed' }} />
      <StatCard style={{ width: 286 }} size="s" title="Portfolio value" trend="4.8%" compare={{ from: '$2.14B', to: '$2.24B' }} />
      <StatCard style={{ width: 286 }} title="Risk score" compare={{ to: '6.4', toLabel: 'Current' }} description="No baseline selected" />
    </Row>
    <Row label='badge / down (the trend is read "Down 12%", CD-5)'>
      <StatCard style={{ width: 286 }} title="Budget" value="$4.2M" description="of $5M" trend="12%" trendDirection="down" badge={{ children: 'Over' }} />
    </Row>
  </> });

  const cardProps = size => ({ size, title: '{card-title}', description: '{description}',
    tertiaryAction: { children: '{label}', iconLeft: 'system-star-favourite', iconRight: 'system-heart' },
    primaryAction: { children: '{label}', iconLeft: 'system-star-favourite', iconRight: 'system-heart' } });
  function CardDemo() {
    const [sel, setSel] = React.useState(1);
    return <Row label="clickable">{[0, 1, 2].map(i => <ContentCard key={i} style={{ width: 240 }} size="s" title={`Card ${i + 1}`} description="Selectable card"
      selected={sel === i} onClick={() => setSel(i)} />)}</Row>;
  }
  IFS_GALLERY.push({ name: 'ContentCard', figma: 'content-card-organism (3643:32067)', render: () => <>
    {[undefined, 'hover', 'drag', 'selected', 'focus', 'cooper'].map(s => (
      <Row key={s || 'default'} label={s || 'default'} style={{ gap: 'var(--space-600)', alignItems: 'flex-start' }}>
        <ContentCard style={{ width: 332 }} state={s} {...cardProps('m')} />
        <ContentCard style={{ width: 332 }} state={s} {...cardProps('s')} />
      </Row>
    ))}
    <Row label="loading" style={{ gap: 'var(--space-600)', alignItems: 'flex-start' }}>
      <ContentCard style={{ width: 332 }} loading {...cardProps('m')} />
      <ContentCard style={{ width: 332 }} loading {...cardProps('s')} />
    </Row>
    <Row label="avatar + icon" style={{ alignItems: 'flex-start' }}>
      <ContentCard style={{ width: 332 }} avatar={{ name: 'Tom Nguyen', type: 'blue' }} iconRight="arrow-right" title="Tom Nguyen" description="Neighbouring asset manager" />
    </Row>
    <Row label="icon left / slots only" style={{ alignItems: 'flex-start' }}>
      <ContentCard style={{ width: 332 }} iconLeft="arrow-caret-right-filled" title="{card-title}" description="{description}" />
      <ContentCard style={{ width: 332 }} size="s" iconLeft="arrow-caret-right-filled" title="{card-title}" description="{description}" />
      <ContentCard style={{ width: 332 }} top={<span className="t-body-m-regular" style={{ color: 'var(--color-text-soft)' }}>Top slot only</span>}
        bottom={<IFS.ProgressBar value={60} label="Progress" />} />
    </Row>
    <Row label="clickable with buttons (5-C): the title is one real link stretched over the card; the buttons are their own tab stops" style={{ alignItems: 'flex-start' }}>
      <ContentCard style={{ width: 332 }} href="#investment" title="Northgate substation upgrade" description="Open the investment"
        tertiaryAction={{ children: 'Compare' }} primaryAction={{ children: 'Approve' }} />
      <ContentCard style={{ width: 332 }} onClick={() => {}} title="Grid reliability review" description="Opens the review"
        iconButton={{ icon: 'system-dots-horizont', label: 'More actions' }} />
    </Row>
    <Row label="long title: one line with … and the full title in the Tooltip (CD-3, rule 2.12; hover or Tab to it)" style={{ alignItems: 'flex-start' }}>
      <ContentCard style={{ width: 240 }} title="Northgate substation transformer replacement and feeder upgrade" description="Not clickable: the cut title takes focus" />
      <ContentCard style={{ width: 240 }} onClick={() => {}} title="Grid reliability review for the northern service territory" description="Clickable"
        primaryAction={{ children: 'Open' }} />
    </Row>
    <Row label="control named by the title (CD-1)" style={{ alignItems: 'flex-start' }}>
      <ContentCard style={{ width: 240 }} size="s" title="Include in scenario" description="Checkbox" control={<IFS.Checkbox />} />
      <ContentCard style={{ width: 240 }} size="s" title="Show on map" description="Switch" control={<IFS.Switch size="s" />} />
    </Row>
    <CardMoveDemo />
    <CardDemo />
  </> });
  function CardMoveDemo() {
    const [last, setLast] = React.useState('Drag a card, or Tab to it and press Space, the arrow keys, then Space (Esc cancels).');
    return <Row label="draggable (CD-4): drag look while dragged; keyboard move" style={{ alignItems: 'flex-start' }}>
      {['Pump station 4', 'Feeder 12'].map(t => <ContentCard key={t} style={{ width: 240 }} size="s" title={t} description="Draggable card" draggable
        onDragEnd={() => setLast(`${t} dragged`)} onMoveEnd={({ col, row, cancelled }) => setLast(cancelled ? `${t}: cancelled` : `${t}: moved ${col}, ${row}`)} />)}
      <span className="t-body-m-regular" style={{ color: 'var(--color-text-softer)' }}>{last}</span>
    </Row>;
  }

  const columns = [
    { key: 'name', title: 'Investment', sortable: true, type: 'description', sortValue: r => r.name.text, width: '1.4fr' },
    { key: 'owner', title: 'Owner', sortable: true, type: 'user', sortValue: r => r.owner.name },
    { key: 'status', title: 'Status', type: 'status', filter: { applied: true } },
    { key: 'risk', title: 'Risk', type: 'badge', sortable: true, sortValue: r => r.riskRank },
    { key: 'cost', title: 'Cost', sortable: true, type: 'counter', sortValue: r => r.costNum, filter: {} },
  ];
  const rows = [
    { id: 1, region: 'North', name: { text: 'Substation upgrade', description: 'INV-2041' }, owner: { name: 'Tom Nguyen', type: 'blue' }, status: { type: 'green', label: 'Approved' }, risk: { color: 'red', children: 'High' }, riskRank: 3, cost: { text: '$4.2M', value: '3%' }, costNum: 4.2 },
    { id: 2, region: 'North', name: { text: 'Pole replacement', description: 'INV-2042' }, owner: { name: 'Ada Park', type: 'green' }, status: { type: 'orange', label: 'In review' }, risk: { color: 'orange', children: 'Medium' }, riskRank: 2, cost: { text: '$1.1M', value: '1%', direction: 'down' }, costNum: 1.1 },
    { id: 3, region: 'South', name: { text: 'Feeder automation', description: 'INV-2043' }, owner: { name: 'Lee Chan', type: 'purple' }, status: { type: 'blue', label: 'Draft' }, risk: { color: 'green', children: 'Low' }, riskRank: 1, cost: { text: '$2.7M', value: '5%' }, costNum: 2.7 },
    { id: 4, region: 'South', name: { text: 'Transformer refurb', description: 'INV-2044' }, owner: { name: 'Mia Ross', type: 'orange' }, status: { type: 'red', label: 'Rejected' }, risk: { color: 'red', children: 'High' }, riskRank: 3, cost: { text: '$0.8M', value: '2%' }, costNum: 0.8 },
    { id: 5, region: 'East', name: { text: 'Meter rollout', description: 'INV-2045' }, owner: { name: 'Sam Ito', type: 'dark-pink' }, status: { type: 'green', label: 'Approved' }, risk: { color: 'white', children: 'None' }, riskRank: 0, cost: { text: '$3.3M', value: '4%' }, costNum: 3.3 },
  ];
  function TableDemo({ grouped }) {
    const [sel, setSel] = React.useState(2);
    const tabs = IFS.SegmentedControl ? <IFS.SegmentedControl size="m" options={['All', 'Approved', 'In review']} /> : null;
    const search = IFS.Search ? <IFS.Search placeholder="Search investments" /> : null;
    return <Table title={grouped ? '{name}' : undefined} tabs={grouped ? tabs : undefined} search={grouped ? search : undefined}
      columns={columns} rows={rows} groupBy={grouped ? 'region' : undefined} defaultCollapsed={grouped ? ['East'] : []}
      selectedId={sel} onRowClick={r => setSel(r.id)} defaultSort={grouped ? null : { key: 'cost', dir: 'desc' }} />;
  }
  IFS_GALLERY.push({ name: 'Table', figma: 'table-card-organism (4835:4031), table-header (1440:5904), table-cell (1440:5941), group-row (4833:19072), content-row (4835:3501)', render: () => <>
    <TableDemo />
    <div style={{ height: 24 }} />
    <TableDemo grouped />
    <div style={{ height: 24 }} />
    <Table columns={[
      { key: 'a', title: 'Check', type: 'check' }, { key: 'b', title: 'User description', type: 'user-description', width: '1.5fr' },
      { key: 'c', title: 'Counter', render: r => <IFS.Icon name="system-dots-horizont" size={16} /> }]}
      rows={[{ id: 1, a: 'Text', b: { name: 'Tom Nguyen', description: 'Neighbouring asset manager', type: 'blue' } }]} />
    <div style={{ height: 24 }} />
    <Table columns={columns.slice(0, 3)} rows={rows.slice(0, 3)} rowHeight={60}
      rowProps={r => (r.id === 2 ? { className: 'g-dim', style: { opacity: 0.4 }, 'data-row-id': r.id } : { 'data-row-id': r.id })} />
  </> });

  IFS_GALLERY.push({ name: 'NotificationCard', figma: 'notification-card (9943:5373); Notifications handover 2:118507', render: () => <>
    {['all', 'specific', 'grouped'].map(t => (
      <Row key={t} label={t} style={{ gap: 'var(--space-700)', alignItems: 'flex-start' }}>
        {[false, true].map(r => <NotificationCard key={String(r)} style={{ width: 380 }} type={t} read={r} title="{title}" details="{details}" meta="{item} · {area}" time="{time}" count={t === 'grouped' ? 3 : undefined} onClick={() => {}} />)}
      </Row>
    ))}
    <Row label="tag (category) · unavailable" style={{ alignItems: 'flex-start', gap: 'var(--space-700)' }}>
      <NotificationCard style={{ width: 380 }} tag="My work" avatar={{ type: 'cooper' }} title="Cooper finished your draft" details="Business case is ready for your review"
        meta="INV-2025-2210 · Grid Resilience 2027" time="10:52" onClick={() => {}} />
      <NotificationCard style={{ width: 380 }} unavailable read avatar={{ initials: 'LN' }} title="L. Nguyen deleted INV-2025-0733" details="Removed from the plan"
        meta="INV-2025-0733 · Pump Station Upgrade" time="Tue" />
    </Row>
    <Row label="group, plain stack: collapsed · expanded" style={{ alignItems: 'flex-start', gap: 'var(--space-700)' }}>
      {[false, true].map(e => <div key={String(e)} style={{ width: 380 }}><NotificationCard {...NOTIF_STACK} defaultExpanded={e} /></div>)}
    </Row>
    <Row label="group, Cooper summary: collapsed · expanded" style={{ alignItems: 'flex-start', gap: 'var(--space-700)' }}>
      {[false, true].map(e => <div key={String(e)} style={{ width: 380 }}><NotificationCard {...NOTIF_SUMMARY} defaultExpanded={e} /></div>)}
    </Row>
  </> });

  // The two group layouts from the Notifications handover: plain stack (2:113309: the newest update on top, the others in group) and
  // Cooper summary (2:118507 "Grouped · with Cooper summary"; expanded 2:116661: the summary on top, all updates in group).
  const NOTIF_UPDATES = [
    { id: 1, tag: 'My work', avatar: { initials: 'JC' }, title: 'J. Carter changed estimated cost', details: '$2M → $4M (+100%)', meta: 'INV-2025-0842 · Recommended alternative · Cost range', time: '11:20', onClick: () => {} },
    { id: 2, tag: 'My work', avatar: { initials: 'AK' }, title: 'A. Kim updated scope', details: '4 feeders → 6 feeders', meta: 'INV-2025-0842 · Idea overview · Scope', time: '10:43', onClick: () => {} },
    { id: 3, tag: 'My work', avatar: { type: 'cooper' }, title: 'Cooper updated energization date', details: 'Mar 2027 → Jun 2027 (+3 months)', meta: 'INV-2025-0842 · Recommended alternative · Timing', time: '8:45', read: true, onClick: () => {} },
  ];
  const NOTIF_STACK = { ...NOTIF_UPDATES[0], group: NOTIF_UPDATES.slice(1) };
  const NOTIF_SUMMARY = { summary: 'Your summary', tag: 'My work', details: 'Cost, schedule and scope changed', meta: 'INV-2025-0842 · Southern Feeder Replacement',
    time: '11:20', onClick: () => {}, group: NOTIF_UPDATES };

  IFS_GALLERY.push({ name: 'ProgressBar', figma: 'progress-bar-molecule (1674:1902)', render: () => <>
    {[100, 80, 60, 50, 40, 20, 10, 0].map(v => <Row key={v} label={`${v}%`}><div style={{ width: 251 }}><ProgressBar value={v} /></div></Row>)}
    <Row label="showValue (was ProgressLoading)">{[0, 60, 100].map(v => <ProgressBar key={v} value={v} label="Loading" showValue />)}</Row>
    <Row label="long task: title + valueText + helper (6-B)"><div style={{ width: 360 }}><ProgressBar value={42} title="Importing investments" valueText="520 of 1,240" helper="About 2 minutes left. You can leave this page." /></div></Row>
    <Row label="title + showValue"><div style={{ width: 360 }}><ProgressBar value={68} title="Running optimization" showValue /></div></Row>
    <Row label="indeterminate"><div style={{ width: 360 }}><ProgressBar indeterminate title="Preparing the export" helper="This can take a few minutes." /></div></Row>
    <Row label='status="error"'><div style={{ width: 360 }}><ProgressBar value={42} status="error" title="Importing investments" valueText="520 of 1,240" helper="The import stopped: the file has a row with no ID. Fix row 521 and try again." /></div></Row>
  </> });
}
