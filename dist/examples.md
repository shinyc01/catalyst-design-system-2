# Component examples

Working usage of each component, from the kit gallery (src/gallery). Printed by entry.sh after the API entry.

### CommentMentionMenu
```jsx
  IFS_GALLERY.push({ name: 'CommentMentionMenu', figma: 'popover-organism + content-card-organism, Mention active [patterns] (12:45774)', render: () => {
    const [i, setI] = React.useState(1);
    return <CommentMentionMenu people={PEOPLE} activeIndex={i} onActiveChange={setI} onPick={p => IFS.toast({ title: `Mention ${p.name}` })} />;
  } });
```

### TimelineMarker
(from the Timeline example)
```jsx
  IFS_GALLERY.push({ name: 'Timeline', figma: 'activity-organism (3713:13396) + marker-atom (3713:12836) + connector-atom (3713:12835)', render: () => <>
    <Row label="marker s / m">
      <TimelineMarker size="m" /><TimelineMarker size="s" />
      <TimelineMarker size="m"><IFS.Avatar size="m" initials="JC" type="dark-orange" /></TimelineMarker>
      <TimelineMarker size="s"><IFS.Avatar size="s" type="cooper" name="Cooper" /></TimelineMarker>
    </Row>
    <Row label="connector"><IFS.Inline gap="600" style={{ height: 120 }}><div style={{ width: 24, display: 'flex', flexDirection: 'column' }}><TimelineConnector /></div><div style={{ width: 24, display: 'flex', flexDirection: 'column' }}><TimelineConnector type="dash" /></div></IFS.Inline></Row>
    <Row label="organism">
      <Col><div role="list" aria-label="Timeline item" /* A11Y L5: an item shown alone sits in its list */><TimelineItem avatar={{ type: 'cooper', name: 'Cooper' }} title="Cooper" badge="Auto-action" subtitle="Agent" time="3:42 AM · Feb 5">
        Surfaced T-902 as top contributor to Hydro Feed Line 3 cluster risk. Scaled Inference — 87% evidence strength. Computational Receipt #441-WD generated.
      </TimelineItem></div></Col>
    </Row>
    <Row label="in use (list)"><Col><Timeline items={ACTIVITY} /></Col><Col><Timeline connector="dash" items={ACTIVITY.slice(0, 3)} /></Col></Row>
  </> });
```

### TimelineConnector
(from the Timeline example)
```jsx
  IFS_GALLERY.push({ name: 'Timeline', figma: 'activity-organism (3713:13396) + marker-atom (3713:12836) + connector-atom (3713:12835)', render: () => <>
    <Row label="marker s / m">
      <TimelineMarker size="m" /><TimelineMarker size="s" />
      <TimelineMarker size="m"><IFS.Avatar size="m" initials="JC" type="dark-orange" /></TimelineMarker>
      <TimelineMarker size="s"><IFS.Avatar size="s" type="cooper" name="Cooper" /></TimelineMarker>
    </Row>
    <Row label="connector"><IFS.Inline gap="600" style={{ height: 120 }}><div style={{ width: 24, display: 'flex', flexDirection: 'column' }}><TimelineConnector /></div><div style={{ width: 24, display: 'flex', flexDirection: 'column' }}><TimelineConnector type="dash" /></div></IFS.Inline></Row>
    <Row label="organism">
      <Col><div role="list" aria-label="Timeline item" /* A11Y L5: an item shown alone sits in its list */><TimelineItem avatar={{ type: 'cooper', name: 'Cooper' }} title="Cooper" badge="Auto-action" subtitle="Agent" time="3:42 AM · Feb 5">
        Surfaced T-902 as top contributor to Hydro Feed Line 3 cluster risk. Scaled Inference — 87% evidence strength. Computational Receipt #441-WD generated.
      </TimelineItem></div></Col>
    </Row>
    <Row label="in use (list)"><Col><Timeline items={ACTIVITY} /></Col><Col><Timeline connector="dash" items={ACTIVITY.slice(0, 3)} /></Col></Row>
  </> });
```

### TimelineItem
(from the Timeline example)
```jsx
  IFS_GALLERY.push({ name: 'Timeline', figma: 'activity-organism (3713:13396) + marker-atom (3713:12836) + connector-atom (3713:12835)', render: () => <>
    <Row label="marker s / m">
      <TimelineMarker size="m" /><TimelineMarker size="s" />
      <TimelineMarker size="m"><IFS.Avatar size="m" initials="JC" type="dark-orange" /></TimelineMarker>
      <TimelineMarker size="s"><IFS.Avatar size="s" type="cooper" name="Cooper" /></TimelineMarker>
    </Row>
    <Row label="connector"><IFS.Inline gap="600" style={{ height: 120 }}><div style={{ width: 24, display: 'flex', flexDirection: 'column' }}><TimelineConnector /></div><div style={{ width: 24, display: 'flex', flexDirection: 'column' }}><TimelineConnector type="dash" /></div></IFS.Inline></Row>
    <Row label="organism">
      <Col><div role="list" aria-label="Timeline item" /* A11Y L5: an item shown alone sits in its list */><TimelineItem avatar={{ type: 'cooper', name: 'Cooper' }} title="Cooper" badge="Auto-action" subtitle="Agent" time="3:42 AM · Feb 5">
        Surfaced T-902 as top contributor to Hydro Feed Line 3 cluster risk. Scaled Inference — 87% evidence strength. Computational Receipt #441-WD generated.
      </TimelineItem></div></Col>
    </Row>
    <Row label="in use (list)"><Col><Timeline items={ACTIVITY} /></Col><Col><Timeline connector="dash" items={ACTIVITY.slice(0, 3)} /></Col></Row>
  </> });
```

### Timeline
```jsx
  IFS_GALLERY.push({ name: 'Timeline', figma: 'activity-organism (3713:13396) + marker-atom (3713:12836) + connector-atom (3713:12835)', render: () => <>
    <Row label="marker s / m">
      <TimelineMarker size="m" /><TimelineMarker size="s" />
      <TimelineMarker size="m"><IFS.Avatar size="m" initials="JC" type="dark-orange" /></TimelineMarker>
      <TimelineMarker size="s"><IFS.Avatar size="s" type="cooper" name="Cooper" /></TimelineMarker>
    </Row>
    <Row label="connector"><IFS.Inline gap="600" style={{ height: 120 }}><div style={{ width: 24, display: 'flex', flexDirection: 'column' }}><TimelineConnector /></div><div style={{ width: 24, display: 'flex', flexDirection: 'column' }}><TimelineConnector type="dash" /></div></IFS.Inline></Row>
    <Row label="organism">
      <Col><div role="list" aria-label="Timeline item" /* A11Y L5: an item shown alone sits in its list */><TimelineItem avatar={{ type: 'cooper', name: 'Cooper' }} title="Cooper" badge="Auto-action" subtitle="Agent" time="3:42 AM · Feb 5">
        Surfaced T-902 as top contributor to Hydro Feed Line 3 cluster risk. Scaled Inference — 87% evidence strength. Computational Receipt #441-WD generated.
      </TimelineItem></div></Col>
    </Row>
    <Row label="in use (list)"><Col><Timeline items={ACTIVITY} /></Col><Col><Timeline connector="dash" items={ACTIVITY.slice(0, 3)} /></Col></Row>
  </> });
```

### ApprovalChain
```jsx
  IFS_GALLERY.push({ name: 'ApprovalChain', figma: 'approval-chain-timeline (1440:6174) (legacy) — built on activity-organism', render: () => <>
    <Row label="interactive">
      <Col w={432}>
        <ApprovalChain defaultSteps={[
          { state: 'success', name: 'Aubrey Larkin', position: 'Investment owner', avatar: { initials: 'AL', type: 'purple' }, date: 'May 9', comment: 'Looks good to me.' },
          { state: 'awaiting', name: 'Zoe Kim', position: 'Finance lead', avatar: { initials: 'ZK', type: 'light-purple' } },
          { state: 'empty', name: 'Ivan Grant', position: 'Portfolio manager', avatar: { initials: 'IG', type: 'blue' } },
        ]} />
      </Col>
    </Row>
    <Row label="all states">
      <Col w={432}>
        <ApprovalChain steps={[
          { state: 'awaiting', name: 'Name', position: 'Position', avatar: { initials: 'ZK', type: 'light-purple' }, actions: { secondary: 'Secondary', primary: 'Primary' } },
          { state: 'success', name: 'Name', position: 'Position', avatar: { initials: 'ZK', type: 'dark-pink' }, date: 'Date', comment: 'Comment', actions: { secondary: 'Secondary', primary: 'Primary' } },
          { state: 'disabled', name: 'Name', position: 'Position', avatar: { initials: 'ZK', type: 'dark-pink' }, date: 'Date', comment: 'Comment', actions: { secondary: 'Secondary', primary: 'Primary' } },
          { state: 'rejected', name: 'Name', position: 'Position', avatar: { initials: 'ZK', type: 'dark-blue' }, date: 'Date', comment: 'Comment', actions: { secondary: 'Secondary', primary: 'Primary' } },
          { state: 'empty', name: 'Name', position: 'Position', avatar: { initials: 'ZK', type: 'dark-blue' } },
          { state: 'setting', name: 'Name', position: 'Position', avatar: { initials: 'IG', type: 'green' }, roles: ['label', 'Approver', 'Reviewer'], role: 'label',
            brief: 'Q1 Strategy Framework needs regulatory sign-off on 3 points…' },
        ]} onChange={() => {}} />
      </Col>
    </Row>
  </> });
```

### VersionEntry
(from the VersionHistory example)
```jsx
  IFS_GALLERY.push({ name: 'VersionHistory', figma: 'version-history-timeline (2277:5299) (legacy) — built on activity-organism', render: () => <>
    <Row label="collapsed: default / hover / rename">
      <Col w={348}><VersionHistory versions={[{ ...VER, title: 'Version 2', time: '11:15 AM · May 6' }]} /></Col>
      <Col w={348}><VersionHistory versions={[{ ...VER, title: 'Version 3', time: '2:40 PM · May 10', state: 'hover' }]} /></Col>
      <Col w={348}><VersionHistory versions={[{ ...VER, title: 'Version 3', time: '2:40 PM · May 10', state: 'rename' }]} /></Col>
    </Row>
    <Row label="⋯ menu slot / open / rename error (duplicate name)">
      <Col w={348}><div role="list" className="ifs-timeline"><VersionEntry {...VER} title="Version 3" badge="Current" time="2:40 PM · May 10" last state="hover"
        onOpen={() => {}} menu={<IFS.Menu more label="Version 3 actions" items={[{ label: 'Compare', icon: 'compare' }, { label: 'Rename', icon: 'system-edit-rename' }]} />} /></div></Col>
      <Col w={348}><div role="list" className="ifs-timeline"><VersionEntry {...VER} title="Version 3" time="2:40 PM · May 10" last
        renaming renameValue="Version 2" renameError="A version with this name already exists" onRenameChange={() => {}} /></div></Col>
    </Row>
    <Row label="expanded (click marker)">
      <Col w={348}><VersionHistory versions={[
        { ...VER, title: 'Version 3', time: '2:40 PM · May 10', badge: 'Active', defaultExpanded: true, activity: ACTIVITY },
        { ...VER, title: 'Version 2', time: '11:15 AM · May 6', activity: ACTIVITY.slice(3) },
      ]} /></Col>
    </Row>
  </> });
```

### VersionHistory
```jsx
  IFS_GALLERY.push({ name: 'VersionHistory', figma: 'version-history-timeline (2277:5299) (legacy) — built on activity-organism', render: () => <>
    <Row label="collapsed: default / hover / rename">
      <Col w={348}><VersionHistory versions={[{ ...VER, title: 'Version 2', time: '11:15 AM · May 6' }]} /></Col>
      <Col w={348}><VersionHistory versions={[{ ...VER, title: 'Version 3', time: '2:40 PM · May 10', state: 'hover' }]} /></Col>
      <Col w={348}><VersionHistory versions={[{ ...VER, title: 'Version 3', time: '2:40 PM · May 10', state: 'rename' }]} /></Col>
    </Row>
    <Row label="⋯ menu slot / open / rename error (duplicate name)">
      <Col w={348}><div role="list" className="ifs-timeline"><VersionEntry {...VER} title="Version 3" badge="Current" time="2:40 PM · May 10" last state="hover"
        onOpen={() => {}} menu={<IFS.Menu more label="Version 3 actions" items={[{ label: 'Compare', icon: 'compare' }, { label: 'Rename', icon: 'system-edit-rename' }]} />} /></div></Col>
      <Col w={348}><div role="list" className="ifs-timeline"><VersionEntry {...VER} title="Version 3" time="2:40 PM · May 10" last
        renaming renameValue="Version 2" renameError="A version with this name already exists" onRenameChange={() => {}} /></div></Col>
    </Row>
    <Row label="expanded (click marker)">
      <Col w={348}><VersionHistory versions={[
        { ...VER, title: 'Version 3', time: '2:40 PM · May 10', badge: 'Active', defaultExpanded: true, activity: ACTIVITY },
        { ...VER, title: 'Version 2', time: '11:15 AM · May 6', activity: ACTIVITY.slice(3) },
      ]} /></Col>
    </Row>
  </> });
```

### Comment
```jsx
  IFS_GALLERY.push({ name: 'Comment', figma: 'comment-content-card (260:86722)', render: () => <>
    <Row label="default / hover">
      <Col w={363}><Comment name="{Name}" time="{time ago}" avatar={{ initials: 'UN', type: 'yellow' }}>{LOREM}</Comment></Col>
      <Col w={363}><Comment name="{Name}" time="{time ago}" avatar={{ initials: 'UN', type: 'yellow' }} onMenu={() => {}} state="hover">{LOREM}</Comment></Col>
    </Row>
    <Row label="tagged user">
      <Col w={363}><Comment name="{Name}" time="{time ago}" avatar={{ initials: 'UN', type: 'yellow' }} mentions={['Tagged user']}>{'@Tagged user ' + LOREM}</Comment></Col>
      <Col w={363}><Comment name="Aubrey Larkin" time="Just now" you avatar={{ initials: 'AL', type: 'black' }} state="hover"
        menuItems={[{ label: 'Edit', icon: 'system-edit-rename' }, { label: 'Delete', icon: 'system-trash-delete' }]}>{'Thanks @Everett, updating the scenario now.'}</Comment></Col>
    </Row>
  </> });
```

### CommentComposer
```jsx
  IFS_GALLERY.push({ name: 'CommentComposer', figma: 'comment-input-atom (2290:15642) + comment-input-molecule (1660:10933)', render: () => <>
    {['text', 'voice', 'cooper'].map(m => (
      <Row key={m} label={m}>
        <Col w={450}><CommentComposer mode={m} onModeChange={() => {}} generating={m === 'cooper'} /></Col>
        <Col w={450}><CommentComposer mode={m} onModeChange={() => {}} defaultValue="Show me transformer" /></Col>
      </Row>
    ))}
    <Row label="multi line">
      <Col w={450}><CommentComposer defaultValue="Show me transformer T-902 on the map, the one near the Riverside substation that had the oil leak last quarter" /></Col>
      <Col w={450}><CommentComposer defaultMode="cooper" defaultValue="Show me transformer T-902 on the map, the one near the Riverside substation that had the oil leak last quarter" /></Col>
    </Row>
    <Row label="molecule / disabled">
      <Col w={361}><CommentComposer avatar={{ initials: 'AL', type: 'black' }} /></Col>
      <Col w={361}><CommentComposer disabled /></Col>
    </Row>
    <Row label="@ mention picker (type @)">
      <Col w={361}><CommentComposer avatar={{ initials: 'AL', type: 'black' }} defaultValue="Thanks @"
        mentionables={[{ name: 'Lara Green', role: 'Planning engineer', avatar: { type: 'green' } }, { name: 'Maria Chen', role: 'Finance lead', avatar: { type: 'purple' } }]} /></Col>
    </Row>
  </> });
```

### CommentThread
```jsx
  IFS_GALLERY.push({ name: 'CommentThread', figma: 'comment-popover-organism (260:88500)', render: () => <>
    <Row label="default / cooper / edit">
      <CommentThread defaultComments={THREAD} currentUser={ME} />
      <CommentThread defaultComments={THREAD.slice(0, 2)} currentUser={ME} cooperSuggestion={{ label: 'Let’s do it with Cooper' }} />
      <CommentThread number="#55" defaultComments={THREAD} currentUser={ME} editingId={3} />
    </Row>
    <Row label="resolved (⋯ = Unresolve / Copy link)"><CommentThread number="#52" defaultComments={THREAD} currentUser={ME} defaultResolved /></Row>
  </> });
```

### UserCard
```jsx
  IFS_GALLERY.push({ name: 'UserCard', figma: 'user-card (1440:5059) (legacy)', render: () => <>
    {[undefined, 'hover', 'drag', 'focus'].map(s => (
      <Row key={s || 'default'} label={s || 'default'}>
        <Col w={448}><UserCard name="Barbara Dickinson" position="Planning engineer" avatar={{ initials: 'BD' }} state={s} onEdit={() => {}} /></Col>
        {s !== 'drag' && <Col w={448}><UserCard type="owner" name="You" position="Planning engineer" avatar={{ initials: 'BD' }} date="Feb 10, 2026 09:14" state={s} /></Col>}
      </Row>
    ))}
    <Row label="loading / check">
      <Col w={448}><UserCard loading /></Col>
      <Col w={448}><UserCard type="owner" loading date="x" /></Col>
      <Col w={448}><UserCard name="Barbara Dickinson" position="Planning engineer" avatar={{ initials: 'BD' }} checked badge={null} /></Col>
    </Row>
  </> });
```

### Collaborator
```jsx
  IFS_GALLERY.push({ name: 'Collaborator', figma: 'collaborator (1440:6097) (legacy)', render: () => <>
    {[undefined, 'hover', 'focus'].map(s => (
      <Row key={s || 'default'} label={s || 'default'}>
        <Col w={300}><Collaborator type="joined" name="Name" position="Position" avatar={{ initials: 'IG' }} roles={ROLES} defaultRole="label" state={s} /></Col>
        <Col w={300}><Collaborator type="awaiting" name="Name" position="Position" avatar={{ initials: 'IG' }} roles={ROLES} defaultRole="label" state={s} /></Col>
        <Col w={300}><Collaborator type="recommended" name="Name" position="Position" avatar={{ initials: 'IG' }} onAdd={() => {}} state={s} /></Col>
      </Row>
    ))}
    <Row label="loading / icon-button">
      <Col w={300}><Collaborator loading roles={ROLES} defaultRole="label" /></Col>
      <Col w={300}><Collaborator name="Name" position="Position" avatar={{ initials: 'IG' }} roles={ROLES} defaultRole="label" iconButton={{ icon: 'system-trash-delete', label: 'Remove' }} /></Col>
    </Row>
  </> });
```

### FileCard
```jsx
  IFS_GALLERY.push({ name: 'FileCard', figma: 'file-card (1440:5465) (legacy)', render: () => <>
    <Row label="states / long name (middle truncation) + actions slot">
      <Col w={300}>
        <FileCard name="2025 Board Planning Present.pdf" date="Jan 15, 2025" onDownload={() => {}} />
        <FileCard name="2025 Board Planning Present.pdf" date="Jan 15, 2025" onDownload={() => {}} state="hover" />
        <FileCard loading />
        <FileCard name="2025 Board Planning Present.pdf" date="Jan 15, 2025" error onDelete={() => {}} onRetry={() => {}} />
      </Col>
      <Col w={300}>
        <FileCard name="2025 Board Planning Presentation — Strategic Business Case.pdf" date="Jan 15, 2025" onDownload={() => {}} />
        <FileCard name="2025 Board Planning Presentation — Strategic Business Case.pdf" date="Jan 15, 2025" active
          actions={<IFS.Menu more label="More actions" items={[{ label: 'Download', icon: 'system-download' }, { label: 'Remove', icon: 'system-trash-delete', destructive: true }]} />} />
      </Col>
    </Row>
  </> });
```

### VersionCard
```jsx
  IFS_GALLERY.push({ name: 'VersionCard', figma: 'version-card (2104:4022) (legacy)', render: () => <>
    <Row label="default / hover / loading">
      <Col w={376}><VersionCard items={ITEMS} /></Col>
      <Col w={376}><VersionCard items={ITEMS} state="hover" /></Col>
      <Col w={376}><VersionCard items={ITEMS} loading /></Col>
    </Row>
  </> });
```

### Button
```jsx
  IFS_GALLERY.push({ name: 'Button', figma: 'button (65:3211)', render: () => <>
    {['primary', 'secondary', 'tertiary', 'ghost', 'cooper'].map(t => (
      <Row key={t} label={t}>
        {states.map(s => <Button key={s || 'default'} type={t} state={s} iconLeft="system-star-favourite" iconRight="system-heart">{s || 'Default'}</Button>)}
        <Button type={t} disabled iconLeft="system-star-favourite">Disabled</Button>
        <Button type={t} loading iconLeft="system-star-favourite">Loading</Button>
      </Row>
    ))}
    <Row label="sizes l / m / s">{['l', 'm', 's'].map(z => <Button key={z} type="primary" size={z} iconLeft="system-star-favourite" iconRight="system-heart">Label</Button>)}</Row>
    <Row label="loading l / m / s">{['l', 'm', 's'].map(z => <Button key={z} type="secondary" size={z} loading>Saving</Button>)}</Row>
    {/* Opens a menu (owner Dec 7): IFS.Menu marks its trigger aria-haspopup="menu" + aria-expanded; open = one step above hover, rest label; a caret turns up */}
    <Row label="opens a menu: rest / open">
      {['primary', 'secondary', 'tertiary', 'ghost'].map(t => <React.Fragment key={t}>
        <Button type={t} size="s" iconRight="arrow-caret-down-filled" aria-haspopup="menu" aria-expanded={false}>Create</Button>
        <Button type={t} size="s" iconRight="arrow-caret-down-filled" aria-haspopup="menu" aria-expanded state="pressed">Create</Button>
      </React.Fragment>)}
      <IFS.Menu label="Create" trigger={<Button type="secondary" size="s" iconRight="arrow-caret-down-filled">Create</Button>}
        items={[{ label: 'Investment' }, { label: 'Scenario' }, { label: 'Value framework' }]} />
    </Row>
    </> });

  // LinkButton (1-L1, owner Dec 7): a move to another page; the Button look on a real link, arrow-right at the end (external: chat-external-link + hidden text)
```

### LinkButton
```jsx
  IFS_GALLERY.push({ name: 'LinkButton', figma: 'button (65:3211) on a link; arrow-right / chat-external-link at the end (not in Figma yet)', render: () => <>
    {['ghost', 'secondary', 'tertiary', 'primary'].map(t => (
      <Row key={t} label={t}>
        {states.map(s => <IFS.LinkButton key={s || 'default'} type={t} state={s} href="#scenario-12" onClick={e => e.preventDefault()}>Open scenario</IFS.LinkButton>)}
        <IFS.LinkButton type={t} href="#scenario-12" disabled>Open scenario</IFS.LinkButton>
      </Row>
    ))}
    <Row label="the action happens on another page"><IFS.LinkButton href="#budget" onClick={e => e.preventDefault()}>Edit budget</IFS.LinkButton><IFS.LinkButton href="#budgets" onClick={e => e.preventDefault()}>Go to budgets</IFS.LinkButton></Row>
    <Row label="external (opens in a new tab)"><IFS.LinkButton href="https://www.ifs.com" external>IFS help centre</IFS.LinkButton></Row>
    <Row label="sizes l / m / s">{['l', 'm', 's'].map(z => <IFS.LinkButton key={z} size={z} href="#scenario-12" onClick={e => e.preventDefault()}>Open scenario</IFS.LinkButton>)}</Row>
    <Row label="disabled with a reason"><IFS.LinkButton href="#scenario-12" disabled disabledReason="Only portfolio owners can open draft scenarios">Open draft scenario</IFS.LinkButton></Row>
  </> });
```

### IconButton
```jsx
  IFS_GALLERY.push({ name: 'IconButton', figma: 'icon-button (71:4250)', render: () => <>
    {['ghost', 'primary', 'secondary', 'tertiary'].map(t => (
      <Row key={t} label={t}>
        {states.map(s => <IconButton key={s || 'default'} type={t} state={s} icon="system-settings" label="Settings" />)}
        <IconButton type={t} disabled icon="system-settings" label="Settings" />
        <IconButton type={t} shape="circle" icon="system-plus" label="Add" />
      </Row>
    ))}
    <Row label="sizes l / m / s">{['l', 'm', 's'].map(z => <IconButton key={z} type="secondary" size={z} icon="system-settings" label="Settings" />)}</Row>
    {/* 1-I1 (owner Dec 7): a tool toggle that is on (one at a time) = solid fill, no line; hover keeps it */}
    <Row label="tool toggle off / on (hover to see it keep the fill)">
      <IconButton size="m" icon="map-tool-bar-lasso" label="Lasso select" aria-pressed={false} />
      <IconButton size="m" icon="map-tool-bar-lasso" label="Lasso select" aria-pressed state="pressed" />
    </Row>
    {/* Opens a menu (owner Dec 7): the ⋯ More button open = Dark white 20, Light muted purple 500 at 40 */}
    <Row label="opens a menu: rest / open">
      {['ghost', 'tertiary', 'secondary', 'primary'].map(t => <React.Fragment key={t}>
        <IconButton type={t} icon="system-dots-horizont" label="More" aria-haspopup="menu" aria-expanded={false} />
        <IconButton type={t} icon="system-dots-horizont" label="More" aria-haspopup="menu" aria-expanded state="pressed" />
      </React.Fragment>)}
      <IFS.Menu more="More" items={[{ label: 'Rename' }, { label: 'Duplicate' }, { label: 'Delete', destructive: true }]} />
    </Row>
  </> });
```

### EvidenceButton
```jsx
  IFS_GALLERY.push({ name: 'EvidenceButton', figma: 'icon-button Shape=Circle Type=Tertiary S, cooper evidence icon [patterns] (31:74957)', render: () => {
    const [on, setOn] = React.useState(false);
    return <Row label="default · open (aria-expanded) · click"><EvidenceButton /><EvidenceButton active /><EvidenceButton active={on} onClick={() => setOn(!on)} /></Row>;
  } });
```

### ValueMapButton
```jsx
  IFS_GALLERY.push({ name: 'ValueMapButton', figma: 'value-map-button (2590:20612)', render: () => <>
    <Row label="Type (plain command buttons, no selected state: Q4, Dec 1)">
      <ValueMapButton type="input" />
      <ValueMapButton type="shape" />
    </Row>
  </> });
```

### ToolGroup
```jsx
  IFS_GALLERY.push({ name: 'ToolGroup', figma: 'none (kit-only: ghost icon buttons M in the map cluster box; pick one or actions, 3-C, owner Dec 8)', render: () => <>
    <Row label="actions (vertical) · pick one (vertical, horizontal): arrow keys move along the group" top>
      <ToolGroup label="Zoom" items={TG_ZOOM} />
      <ToolGroup label="Map tools" mode="single" defaultValue="pointer" items={TG_TOOLS} />
      <ToolGroup label="Map tools" mode="single" orientation="horizontal" defaultValue="lasso" items={TG_TOOLS} />
    </Row>
    {['dark', 'light'].map(m => <Row key={m} label={`on a declared ${m} map: --map-glass (3-C2, rule 4.2)`} top>
      <div data-base-map={m} style={{ display: 'flex', gap: 'var(--space-300)', padding: 'var(--space-300)', borderRadius: 'var(--radius-card)', background: 'var(--color-surface-nested)' }}>
        <ToolGroup label="Zoom" items={TG_ZOOM} />
        <ToolGroup label="Map tools" mode="single" defaultValue="pointer" items={TG_TOOLS} />
      </div>
    </Row>)}
  </> });
```

### MapToolbar
```jsx
  IFS_GALLERY.push({ name: 'MapToolbar', figma: 'explore-map-button (7404:34866) + explore-map-button-base (7404:34867)', render: () => <>
    <Row label="default" top><MapToolbar /><MapToolbar defaultTool="area" /></Row>
  </> });
```

### NodeHoverActions
```jsx
  IFS_GALLERY.push({ name: 'NodeHoverActions', figma: 'node-button (1851:191153)', render: () => <>
    <Row label="Type" top>{['expand', 'collapse', 'isolate-path', 'submodel'].map(t => <NodeHoverActions key={t} type={t} />)}</Row>
  </> });
```

### AddNodeButton
```jsx
  IFS_GALLERY.push({ name: 'AddNodeButton', figma: 'add-node-button (2879:7311)', render: () => <>
    <Row label="State" top><Col>
      <AddNodeButton />
      <AddNodeButton state="hover" />
      <AddNodeButton state="pressed" />
      <AddNodeButton state="typing" />
      <AddNodeButton disabled disabledReason={false} />
    </Col></Row>
  </> });
```

### NodeCard
```jsx
  IFS_GALLERY.push({ name: 'NodeCard', figma: 'node-card (1440:4401)', render: () => <div style={{ overflowX: 'auto', padding: 'var(--space-150)' }}>
    {STATES.map(s => <Row key={s || 'default'} label={s || 'default'} top nowrap>{TYPES.map(t => card(t, s))}</Row>)}
    <Row label="loading"><NodeCard type="skeleton" /></Row>
    <Row label="counter / interactive"><NodeCard type="value-model" badge="Model" title="Select or drag" caption="Value model" counter={7} draggable />
      <NodeCard type="subnode" title="Checkbox" caption="toggle" checkbox defaultChecked={false} /></Row>
  </div> });
```

### SidebarNodeCard
```jsx
  IFS_GALLERY.push({ name: 'SidebarNodeCard', figma: 'sidebar-node-card (2667:6608)', render: () => <>
    <Row label="State" top><Col>
      {[undefined, 'hover', 'drag', 'focus', 'cooper-hover', 'cooper-drag'].map(s => <SidebarNodeCard key={s || 'd'} state={s} description="{description}" />)}
    </Col></Row>
  </> });
```

### MapPin
```jsx
  IFS_GALLERY.push({ name: 'MapPin', figma: 'map-pin-teardrop (43:2020)', render: () => <>
    {[undefined, 'out-of-hover', 'selected', 'opened'].map(s => <Row key={s || 'd'} label={s || 'default'}>
      {['neutral', 'danger', 'warning'].map(st => <React.Fragment key={st}><MapPin status={st} state={s} /><MapPin status={st} state={s} icon="asset-structure" /></React.Fragment>)}
    </Row>)}
  </> });
```

### CanvasBackground
```jsx
  IFS_GALLERY.push({ name: 'CanvasBackground', figma: 'canvas-background (1395:196712)', render: () => <>
    <Row label="Default" top><div style={{ width: 480, height: 240 }}><CanvasBackground /></div></Row>
  </> });
```

### CanvasConnector
(from the TimelineChart example)
```jsx
  IFS_GALLERY.push({ name: 'TimelineChart', figma: 'timeline-chart-organism (3967:38286) + timiline-phase-molecule (3967:1765)', render: () => <div style={{ width: 1368 }}>
    <Row label="default" top><div style={{ flex: 1 }}><TimelineChart groups={groups} phases={phases} /></div></Row>
    <Row label="hover" top><div style={{ flex: 1 }}><TimelineChart groups={groups} state="hover" onAddPhase={() => {}}
      phases={phases.map((p, i) => i === 0 ? { ...p, state: 'hover' } : p)} /></div></Row>
  </div> });

  // ---- Demo: a pannable framework canvas with nodes, connectors, the map tools and a mini-map ----
  const NODES = [
    { id: 'eg', type: 'enterprise-goal', badge: 'Goal', title: 'Enterprise goals', caption: '3 goals', x: 40, y: 220 },
    { id: 'vf', type: 'value-framework', badge: 'Framework', title: 'Value Framework v12', caption: 'Active', x: 320, y: 220 },
    { id: 'so1', type: 'strategic-objective', badge: 'Objective', title: 'Reliability', caption: '$1.27B', x: 600, y: 120 },
    { id: 'so2', type: 'strategic-objective', badge: 'Objective', title: 'Safety', caption: '$1.24B', x: 600, y: 320 },
    { id: 'vm1', type: 'value-model', badge: 'Model', title: 'WDRM v4', caption: '$1.27B', x: 880, y: 60 },
    { id: 'vm2', type: 'value-model', badge: 'Model', title: 'SAIDI / SAIFI v1', caption: '$1.27B', x: 880, y: 200 },
    { id: 'vm3', type: 'value-model', badge: 'Model', title: 'Public Safety Risk', caption: '$1.24B', x: 880, y: 340 },
    { id: 'ms', type: 'measure', badge: 'Measure', title: 'Measures', caption: '24 outputs', x: 1160, y: 200 },
  ];
  const EDGES = [['eg', 'vf'], ['vf', 'so1'], ['vf', 'so2'], ['so1', 'vm1'], ['so1', 'vm2'], ['so2', 'vm3'], ['vm1', 'ms'], ['vm2', 'ms'], ['vm3', 'ms']];
  const W = 200, H = 78, WORLD = { x: 0, y: 0, width: 1400, height: 480 };

  // NOTE: MiniMap is NOT a Figma component. The Navigation page only has notes describing a canvas navigator
  // ("compact overview of the full canvas … current viewport indicated") illustrated by a flat image. This is a
  // gallery-local stand-in so the composition can be reviewed; it is not exported from the kit.
  function DemoMiniMap({ view, size, onJump }) {
    const mw = 180, scale = mw / WORLD.width, mh = WORLD.height * scale;
    const vp = { x: -view.x / view.zoom * scale, y: -view.y / view.zoom * scale, w: size.w / view.zoom * scale, h: size.h / view.zoom * scale };
    const jump = e => { const r = e.currentTarget.getBoundingClientRect(); onJump((e.clientX - r.left) / scale, (e.clientY - r.top) / scale); };
    return (
      <div onPointerDown={jump} title="Mini-map (not a Figma component)" style={{ position: 'relative', width: mw, height: mh, overflow: 'hidden', cursor: 'pointer',
        borderRadius: 'var(--radius-floating)', background: 'var(--color-background-neutral-soft-inverse)', boxShadow: 'inset 0 0 0 var(--border-width-default) var(--color-border-soft), var(--elevation-1)',
        backdropFilter: 'blur(var(--blur-glass))' }}>
        {NODES.map(n => <span key={n.id} style={{ position: 'absolute', left: n.x * scale, top: n.y * scale, width: W * scale, height: H * scale, borderRadius: 'var(--radius-mark)',
          background: 'var(--color-border-strong)' }} />)}
        <span style={{ position: 'absolute', left: vp.x, top: vp.y, width: vp.w, height: vp.h, boxShadow: 'inset 0 0 0 var(--border-width-default) var(--color-border-selected)', borderRadius: 'var(--radius-mark)' }} />
      </div>
    );
  }

  function CanvasDemo() {
    const api = React.useRef(null);
    const box = React.useRef(null);
    const [view, setView] = React.useState({ x: 0, y: 30, zoom: 1 });
    const [size, setSize] = React.useState({ w: 1100, h: 560 });
    const [selected, setSelected] = React.useState('vf');
    const [hovered, setHovered] = React.useState(null);
    const [collapsed, setCollapsed] = React.useState(false);
    React.useEffect(() => { if (box.current) setSize({ w: box.current.clientWidth, h: box.current.clientHeight }); }, []);
    const hidden = id => collapsed && ['vm1', 'vm2', 'vm3', 'ms'].includes(id);
    const pos = Object.fromEntries(NODES.map(n => [n.id, n]));
    return (
      <div ref={box} style={{ width: 1100, height: 560, borderRadius: 'var(--radius-floating)', overflow: 'hidden', boxShadow: 'inset 0 0 0 var(--border-width-default) var(--color-border-soft)' }}>
        <CanvasBackground apiRef={api} view={view} onViewChange={setView} aria-label="Value framework canvas"
          overlay={<>
            <div style={{ position: 'absolute', insetInlineStart: 16, bottom: 16 }}>
              <ValueMapButton type="shape" onFit={() => api.current.fit(WORLD)} onExpand={() => setCollapsed(false)} onCollapse={() => setCollapsed(true)} />
            </div>
            <div style={{ position: 'absolute', insetInlineEnd: 16, top: 16 }}>
              <MapToolbar onAction={a => { if (a === 'zoom-in') api.current.zoomBy(1.2); if (a === 'zoom-out') api.current.zoomBy(1 / 1.2); }} />
  // … cut; full example in src/gallery/canvas.jsx
```

### DropZone
```jsx
  IFS_GALLERY.push({ name: 'DropZone', figma: 'move-and-drop-background (4509:30446)', render: () => <>
    <Row label="text off / on"><DropZone style={{ width: 320, height: 160 }} /><DropZone text style={{ width: 320, height: 160 }} onDrop={d => console.log('dropped', d)} /></Row>
    <Row label="drag into it"><SidebarNodeCard title="Drag me" description="onto the drop zone" /></Row>
  </> });
```

### SankeyNode
```jsx
  IFS_GALLERY.push({ name: 'SankeyNode', figma: 'sankey-atom (1853:12325) + sankey-header (2698:64494)', render: () => <>
    {[undefined, 'hover'].map(s => <Row key={s || 'd'} label={s || 'default'}>
      <SankeyNode label="WDRM v4" from="$1.24B" to="$1.27B" change="4.5%" state={s} />
      <SankeyNode type="measure" label="Measure" from="$1.24B" to="$1.27B" change="4.5%" state={s} />
    </Row>)}
    <Row label="disabled"><SankeyNode label="WDRM v4" from="$1.24B" to="$1.27B" disabled /><SankeyNode type="measure" label="Measure" from="$1.24B" to="$1.27B" disabled /></Row>
    <Row label="header"><SankeyHeader abbr="MSR." fromLabel="Q1 2025" toLabel="Q4 2026" from="29" to="24" /></Row>
  </> });
```

### SankeyHeader
(from the SankeyNode example)
```jsx
  IFS_GALLERY.push({ name: 'SankeyNode', figma: 'sankey-atom (1853:12325) + sankey-header (2698:64494)', render: () => <>
    {[undefined, 'hover'].map(s => <Row key={s || 'd'} label={s || 'default'}>
      <SankeyNode label="WDRM v4" from="$1.24B" to="$1.27B" change="4.5%" state={s} />
      <SankeyNode type="measure" label="Measure" from="$1.24B" to="$1.27B" change="4.5%" state={s} />
    </Row>)}
    <Row label="disabled"><SankeyNode label="WDRM v4" from="$1.24B" to="$1.27B" disabled /><SankeyNode type="measure" label="Measure" from="$1.24B" to="$1.27B" disabled /></Row>
    <Row label="header"><SankeyHeader abbr="MSR." fromLabel="Q1 2025" toLabel="Q4 2026" from="29" to="24" /></Row>
  </> });
```

### Sankey
```jsx
  IFS_GALLERY.push({ name: 'Sankey', figma: 'sankey-organism (4457:53304)', render: () => <div style={{ width: 1200 }}>
    <Sankey {...sk} height={480} />
  </div> });

  const groups = ['2027', '2028', '2029', '2030', '2031'].map(y => ({ label: y, slots: ['Q1', 'Q2', 'Q3', 'Q4'] }));
  const tasks = [{ title: 'sub task', label: 'Q1 2027', start: 0, end: 0.75 }, { title: 'sub task', label: 'Q1 2027', start: 0.75, end: 1.6 }, { title: 'sub task', label: 'Q1 2027', start: 0, end: 1.9 }];
  const phases = [
    { id: 1, title: '{phase-title}', subtitle: 'Internal', color: 1, start: 0, end: 1.9, tasks, defaultExpanded: true },
    { id: 2, title: '{phase-title}', subtitle: 'Internal', color: 3, start: 4.2, end: 8.9 },
    { id: 3, title: '{phase-title}', badge: '6 weeks behind', color: 7, start: 9.1, end: 13.2 },
    { id: 4, title: '{phase-title}', subtitle: 'Internal', color: 9, start: 14.2, end: 18.9 },
  ];
```

### TimelineChart
```jsx
  IFS_GALLERY.push({ name: 'TimelineChart', figma: 'timeline-chart-organism (3967:38286) + timiline-phase-molecule (3967:1765)', render: () => <div style={{ width: 1368 }}>
    <Row label="default" top><div style={{ flex: 1 }}><TimelineChart groups={groups} phases={phases} /></div></Row>
    <Row label="hover" top><div style={{ flex: 1 }}><TimelineChart groups={groups} state="hover" onAddPhase={() => {}}
      phases={phases.map((p, i) => i === 0 ? { ...p, state: 'hover' } : p)} /></div></Row>
  </div> });

  // ---- Demo: a pannable framework canvas with nodes, connectors, the map tools and a mini-map ----
  const NODES = [
    { id: 'eg', type: 'enterprise-goal', badge: 'Goal', title: 'Enterprise goals', caption: '3 goals', x: 40, y: 220 },
    { id: 'vf', type: 'value-framework', badge: 'Framework', title: 'Value Framework v12', caption: 'Active', x: 320, y: 220 },
    { id: 'so1', type: 'strategic-objective', badge: 'Objective', title: 'Reliability', caption: '$1.27B', x: 600, y: 120 },
    { id: 'so2', type: 'strategic-objective', badge: 'Objective', title: 'Safety', caption: '$1.24B', x: 600, y: 320 },
    { id: 'vm1', type: 'value-model', badge: 'Model', title: 'WDRM v4', caption: '$1.27B', x: 880, y: 60 },
    { id: 'vm2', type: 'value-model', badge: 'Model', title: 'SAIDI / SAIFI v1', caption: '$1.27B', x: 880, y: 200 },
    { id: 'vm3', type: 'value-model', badge: 'Model', title: 'Public Safety Risk', caption: '$1.24B', x: 880, y: 340 },
    { id: 'ms', type: 'measure', badge: 'Measure', title: 'Measures', caption: '24 outputs', x: 1160, y: 200 },
  ];
  const EDGES = [['eg', 'vf'], ['vf', 'so1'], ['vf', 'so2'], ['so1', 'vm1'], ['so1', 'vm2'], ['so2', 'vm3'], ['vm1', 'ms'], ['vm2', 'ms'], ['vm3', 'ms']];
  const W = 200, H = 78, WORLD = { x: 0, y: 0, width: 1400, height: 480 };

  // NOTE: MiniMap is NOT a Figma component. The Navigation page only has notes describing a canvas navigator
  // ("compact overview of the full canvas … current viewport indicated") illustrated by a flat image. This is a
  // gallery-local stand-in so the composition can be reviewed; it is not exported from the kit.
  function DemoMiniMap({ view, size, onJump }) {
    const mw = 180, scale = mw / WORLD.width, mh = WORLD.height * scale;
    const vp = { x: -view.x / view.zoom * scale, y: -view.y / view.zoom * scale, w: size.w / view.zoom * scale, h: size.h / view.zoom * scale };
    const jump = e => { const r = e.currentTarget.getBoundingClientRect(); onJump((e.clientX - r.left) / scale, (e.clientY - r.top) / scale); };
    return (
      <div onPointerDown={jump} title="Mini-map (not a Figma component)" style={{ position: 'relative', width: mw, height: mh, overflow: 'hidden', cursor: 'pointer',
        borderRadius: 'var(--radius-floating)', background: 'var(--color-background-neutral-soft-inverse)', boxShadow: 'inset 0 0 0 var(--border-width-default) var(--color-border-soft), var(--elevation-1)',
        backdropFilter: 'blur(var(--blur-glass))' }}>
        {NODES.map(n => <span key={n.id} style={{ position: 'absolute', left: n.x * scale, top: n.y * scale, width: W * scale, height: H * scale, borderRadius: 'var(--radius-mark)',
          background: 'var(--color-border-strong)' }} />)}
        <span style={{ position: 'absolute', left: vp.x, top: vp.y, width: vp.w, height: vp.h, boxShadow: 'inset 0 0 0 var(--border-width-default) var(--color-border-selected)', borderRadius: 'var(--radius-mark)' }} />
      </div>
    );
  }

  function CanvasDemo() {
    const api = React.useRef(null);
    const box = React.useRef(null);
    const [view, setView] = React.useState({ x: 0, y: 30, zoom: 1 });
    const [size, setSize] = React.useState({ w: 1100, h: 560 });
    const [selected, setSelected] = React.useState('vf');
    const [hovered, setHovered] = React.useState(null);
    const [collapsed, setCollapsed] = React.useState(false);
    React.useEffect(() => { if (box.current) setSize({ w: box.current.clientWidth, h: box.current.clientHeight }); }, []);
    const hidden = id => collapsed && ['vm1', 'vm2', 'vm3', 'ms'].includes(id);
    const pos = Object.fromEntries(NODES.map(n => [n.id, n]));
    return (
      <div ref={box} style={{ width: 1100, height: 560, borderRadius: 'var(--radius-floating)', overflow: 'hidden', boxShadow: 'inset 0 0 0 var(--border-width-default) var(--color-border-soft)' }}>
        <CanvasBackground apiRef={api} view={view} onViewChange={setView} aria-label="Value framework canvas"
          overlay={<>
            <div style={{ position: 'absolute', insetInlineStart: 16, bottom: 16 }}>
              <ValueMapButton type="shape" onFit={() => api.current.fit(WORLD)} onExpand={() => setCollapsed(false)} onCollapse={() => setCollapsed(true)} />
            </div>
            <div style={{ position: 'absolute', insetInlineEnd: 16, top: 16 }}>
              <MapToolbar onAction={a => { if (a === 'zoom-in') api.current.zoomBy(1.2); if (a === 'zoom-out') api.current.zoomBy(1 / 1.2); }} />
  // … cut; full example in src/gallery/canvas.jsx
```

### DataVizBar
```jsx
  IFS_GALLERY.push({ name: 'DataVizBar', figma: 'bar-atom (4457:32996)', render: () => <>
    {['default', 'hover', 'out-of-focus', 'background', 'loading'].map(s => <Row key={s} label={s}><DataVizBar state={s} style={{ width: 238 }}>{'{info}'}</DataVizBar></Row>)}
    <Row label="categorical slots">{[1, 2, 3, 4].map(c => <DataVizBar key={c} color={c} style={{ width: 120 }}>$4.2M</DataVizBar>)}</Row>
  </> });
```

### DataVizGroupedBar
```jsx
  IFS_GALLERY.push({ name: 'DataVizGroupedBar', figma: 'grouped-bar-molecule (4457:37362)', render: () => <>
    <Row label="horizontal"><DataVizGroupedBar type="horizontal" values={[1, 1, 1, 2.7]} style={{ width: 238, height: 192 }} /></Row>
    <Row label="vertical"><DataVizGroupedBar type="vertical" values={[1, 1, 1, 1]} style={{ width: 238, height: 192 }} /></Row>
    <Row label="horizontal · progress"><DataVizGroupedBar type="horizontal" progress value={64} max={100} style={{ width: 238, height: 36 }} /></Row>
    <Row label="vertical · progress"><DataVizGroupedBar type="vertical" progress value={64} max={100} style={{ width: 36, height: 238 }} /></Row>
    <Row label="with values"><DataVizGroupedBar type="vertical" showValues values={[42, 28, 18, 12]} style={{ width: 360, height: 40 }} /></Row>
  </> });
```

### DataVizLine
```jsx
  IFS_GALLERY.push({ name: 'DataVizLine', figma: 'line-atom (4440:32650)', render: () => <>
    <Row label="solid"><div style={{ width: 212 }}><DataVizLine /></div></Row>
    <Row label="dashed"><div style={{ width: 212 }}><DataVizLine dashed /></div></Row>
    <Row label="vertical"><IFS.Inline gap="600" style={{ height: 60 }}><DataVizLine orientation="vertical" /><DataVizLine orientation="vertical" dashed /></IFS.Inline></Row>
  </> });
```

### DataVizIndicator
```jsx
  IFS_GALLERY.push({ name: 'DataVizIndicator', figma: 'indicator-atom (4440:32643)', render: () => <>
    <Row label="types">{['default', 'selected', 'intended-target'].map(t => <DataVizIndicator key={t} type={t} />)}</Row>
    <Row label="categorical slots">{[1, 2, 3, 4].map(c => <DataVizIndicator key={c} color={c} />)}</Row>
  </> });
```

### ValueLabel
```jsx
  IFS_GALLERY.push({ name: 'ValueLabel', figma: 'value-label-atom (4440:32611)', render: () => <>
    <Row label="states">{['primary', 'secondary', 'tertiary', 'empty', 'loading'].map(s => <ValueLabel key={s} state={s}>{'{info}'}</ValueLabel>)}</Row>
  </> });
```

### LegendSwatch
```jsx
  IFS_GALLERY.push({ name: 'LegendSwatch', figma: 'legend-swatch-atom (4440:32628) + info-hint-item (12:121968)', render: () => {
    // good / bad on the diverging palette (D7): worse = rose, better = azure, the words name both sides
    const items = [{ label: 'Loss', color: 'var(--color-data-viz-diverging-positive-2)', value: '357' }, { label: 'Unchanged', color: 'neutral', value: '745' }, { label: 'Gain', color: 'var(--color-data-viz-diverging-negative-2)', value: '519' }];
    return <>
      <Row label="states">{['default', 'hover', 'out-of-hover'].map(s => <LegendSwatch key={s} state={s} label="Title" value="Value" />)}
        <LegendSwatch state="intended-target" label="Intended target" /></Row>
      <Row label="inline · values"><IFS.Legend items={items} /></Row>
      <Row label="inline · no values"><IFS.Legend items={items} showValues={false} /></Row>
      <Row label="row (vertical list)" top><div style={{ width: 240 }}><IFS.Legend layout="row" items={[...items, { label: 'A very long category name that truncates', color: 7, value: '12', icon: 'system-info-hint' }]} /></div></Row>
      <Row label="row · no values" top><div style={{ width: 240 }}><IFS.Legend layout="row" items={items} showValues={false} /></div></Row>
      <Row label="shape (matches the mark)">{['square', 'line', 'dashed', 'dot'].map((sh, i) => <LegendSwatch key={sh} shape={sh} color={i + 1} label={sh} />)}</Row>
      <Row label="categorical slots">{Array.from({ length: 12 }, (_, i) => <LegendSwatch key={i} color={i + 1} label={String(i + 1)} />)}<LegendSwatch color="other" label="Other" /></Row>
    </>;
  } });
```

### DataVizHeader
```jsx
  IFS_GALLERY.push({ name: 'DataVizHeader', figma: 'data-viz-header-molecule (2154:2068)', render: () => {
    const h = { onEdit: () => {}, onDelete: () => {}, onMore: () => {} };
    return <>{[undefined, 'hover'].map(s => <React.Fragment key={s || 'd'}>
      <Row label={`${s || 'default'} · none`}><div style={{ width: 532 }}><DataVizHeader state={s} title="Create a chart or diagram" {...h} /></div></Row>
      <Row label={`${s || 'default'} · segmented`}><div style={{ width: 532 }}><DataVizHeader state={s} title="Create a chart or diagram" segments={['label', 'label 2']} {...h} /></div></Row>
      <Row label={`${s || 'default'} · button`}><div style={{ width: 532 }}><DataVizHeader state={s} title="Create a chart or diagram" button={{ label: 'Show all' }} {...h} /></div></Row>
    </React.Fragment>)}</>;
  } });
```

### DataVizCard
```jsx
  IFS_GALLERY.push({ name: 'DataVizCard', figma: 'data-viz-card-organism (4457:33030)', render: () => <Grid w={582}>
    {[undefined, 'hover', 'drag', 'cooper'].map(s => (
      <DataVizCard key={s || 'd'} state={s} title="Create a chart or diagram" style={{ width: 582, margin: 'var(--space-150)' }}>
        <DataVizGroupedBar type="vertical" showValues values={[42, 28, 18, 12]} style={{ height: 40 }} />
        <div style={{ height: 180 }} />
      </DataVizCard>
    ))}
  </Grid> });
```

### DataVizTooltip
```jsx
  IFS_GALLERY.push({ name: 'DataVizTooltip', figma: 'data-viz-modal-organism (4440:32681)', render: () => <Row label="modal · chart">
    <DataVizTooltip subtitle="{Category}" title="{Title}" value="$X" items={[{ label: 'Title', value: 'Value', color: 1 }, { label: 'Title', value: 'Value', color: 2 }]} />
    <DataVizTooltip variant="chart" title="Q4 FY25" value="$14.8M" delta={{ text: '+9% vs plan', direction: 'down' }}
      items={[{ label: 'Plan', value: '$13.6M' }, { label: 'Variance', value: '$1.2M' }, { label: 'Peer median', value: '$13.2M' }]} />
  </Row> });

  /* ---------------- core charts (every State) ---------------- */
  const spend = [
    { label: 'Q1 FY25', value: 8.2e6, reference: 9.3e6 }, { label: 'Q2 FY25', value: 11.4e6, reference: 10.4e6 },
    { label: 'Q3 FY25', value: 9.6e6, reference: 10.2e6 },
    { label: 'Q4 FY25', value: 14.8e6, reference: 13.4e6, delta: { text: '+9% vs plan', direction: 'down' }, details: [{ label: 'Plan', value: '$13.6M' }, { label: 'Variance', value: '$1.2M' }, { label: 'Peer median', value: '$13.2M' }] },
    { label: 'Q1 FY26', value: 12.1e6, reference: 13.4e6 }, { label: 'Q2 FY26', value: 16.3e6, reference: 15.6e6 }];
  // Rule 10.13 (Nov 27): forecast is the default and unmarked; forecastFrom = the last actual point (Today + the Actual zone); plan: <number> = a plan line
  const spendPlan = spend.map((d, i) => ({ label: d.label, value: d.value, plan: [9e6, 10.5e6, 10.5e6, 13.6e6, 12.5e6, 15e6][i] }));
```

### ColumnChart
```jsx
  IFS_GALLERY.push({ name: 'ColumnChart', figma: 'chart-column (9862:12468)', render: () => <>
    {states(ColumnChart, { title: 'Spend by quarter', data: spend, valueLabel: 'Actual spend', format: usdAxis }, 3)()}
    <Grid>
      <ColumnChart title="Spend by quarter" data={spend.map(({ label, value }) => ({ label, value }))} forecastFrom="Q4 FY25" valueLabel="Spend" format={usdAxis} tooltipFormat={usdFull} />
      <ColumnChart title="Spend vs plan by quarter" data={spendPlan} forecastFrom="Q4 FY25" valueLabel="Spend" format={usdAxis} tooltipFormat={usdFull} defaultActive={3} />
    </Grid>
  </> });
```

### HistogramChart
```jsx
  IFS_GALLERY.push({ name: 'HistogramChart', figma: 'chart-histogram (9864:14012)', render: states(HistogramChart, { title: 'Project duration distribution', values: durations, binWidth: 10,
    binFormat: a => `${a}`, valueLabel: 'Projects' }, 5) });
```

### BarChart
```jsx
  IFS_GALLERY.push({ name: 'BarChart', figma: 'chart-bar (9862:12961)', render: states(BarChart, { title: 'Outage minutes by region', data: outage, valueLabel: 'Outage minutes', sort: true }, 1) });

  const bva = [{ label: 'FY23', budget: 11e6, actual: 10.2e6, reference: 11.8e6 }, { label: 'FY24', budget: 12.5e6, actual: 13.4e6, reference: 11.8e6 },
    { label: 'FY25', budget: 14e6, actual: 15.2e6, reference: 15e6 }, { label: 'FY26', budget: 15.4e6, actual: 14.1e6, reference: 14.7e6 }];
```

### GroupedColumnChart
```jsx
  IFS_GALLERY.push({ name: 'GroupedColumnChart', figma: 'chart-grouped-column (9862:13445)', render: states(GroupedColumnChart, { title: 'Budget vs actual by year', data: bva, format: usdAxis,
    series: [{ key: 'budget', label: 'Budget' }, { key: 'actual', label: 'Actual' }] }, 2) });

  const cat = [{ label: 'Q1', capital: 8e6, maintenance: 5e6, emergency: 2e6 }, { label: 'Q2', capital: 9e6, maintenance: 5.5e6, emergency: 2.4e6 },
    { label: 'Q3', capital: 10e6, maintenance: 6e6, emergency: 2e6 }, { label: 'Q4', capital: 11.2e6, maintenance: 7.1e6, emergency: 3.1e6, delta: { text: '+7% vs Q3', direction: 'down' } },
    { label: 'Q1 next', capital: 10.4e6, maintenance: 6.6e6, emergency: 2.2e6 }];
```

### StackedColumnChart
```jsx
  IFS_GALLERY.push({ name: 'StackedColumnChart', figma: 'chart-stacked-column (9863:11139)', render: states(StackedColumnChart, { title: 'Spend by category', data: cat, format: usdAxis,
    series: [{ key: 'capital', label: 'Capital' }, { key: 'maintenance', label: 'Maintenance' }, { key: 'emergency', label: 'Emergency' }] }, 3) });

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const ty = [128, 121, 134, 118, 112, 125, 108, 104, 117, 99, 96, 102], ly = [135, 130, 127, 131, 126, 129, 122, 125, 119, 121, 114, 118], pa = [124, 122, 123, 119, 116, 118, 114, 112, 113, 108, 106, 107];
  const trend = months.map((m, i) => ({ label: m, ty: ty[i], ly: ly[i], avg: pa[i], lo: pa[i] - 6, hi: pa[i] + 6 }));
  const plan = months.map((m, i) => ({ label: m, ty: ty[i], plan: 126 - i * 2 }));
```

### LineChart
```jsx
  IFS_GALLERY.push({ name: 'LineChart', figma: 'chart-line (9863:11650)', render: () => <>
    {states(LineChart, { title: 'Outage minutes trend', data: trend,
      series: [{ key: 'ty', label: 'This year' }, { key: 'ly', label: 'Last year' }], band: { low: 'lo', high: 'hi', mid: 'avg', label: 'Peer avg ±1σ' } }, 7)()}
    <Grid>
      <LineChart title="Outage minutes vs plan" data={plan} forecastFrom="Jul" series={[{ key: 'ty', label: 'This year' }, { key: 'plan', label: 'Plan', plan: true }]} />
      {/* DV-U3 (owner Dec 10): curve="smooth", monotone along x, for a continuous trend; never for period totals */}
      <LineChart title="Outage minutes trend" subtitle="Smooth line (curve smooth): a continuous trend" curve="smooth" data={trend}
        series={[{ key: 'ty', label: 'This year' }, { key: 'ly', label: 'Last year' }]} band={{ low: 'lo', high: 'hi', mid: 'avg', label: 'Peer avg ±1σ' }} />
    </Grid>
  </> });
```

### AreaChart
```jsx
  IFS_GALLERY.push({ name: 'AreaChart', figma: 'chart-area (9863:12167)', render: states(AreaChart, { title: 'Retained risk over time', data: risk, format: usdAxis,
    series: [{ key: 'risk', label: 'Retained risk' }], referenceKey: 'peer' }, 9) });
```

### PieChart
```jsx
  IFS_GALLERY.push({ name: 'PieChart', figma: 'chart-pie (9866:12309)', render: states(PieChart, { title: 'Spend share by asset type', format: usd, valueLabel: 'Spend',
    data: [{ label: 'Transformers', value: 48.6e6 }, { label: 'Lines', value: 34.6e6, delta: { text: '+2 pts vs FY25', direction: 'down' } }, { label: 'Substations', value: 26.9e6 }, { label: 'Other', value: 17.9e6, color: 'other' }] }, 1) });
```

### DonutChart
```jsx
  IFS_GALLERY.push({ name: 'DonutChart', figma: 'chart-donut (9866:12774)', render: states(DonutChart, { title: 'Work orders by status', centerValue: '412', centerLabel: 'work orders', valueLabel: 'Work orders',
    data: [{ label: 'Done', value: 223 }, { label: 'In progress', value: 103 }, { label: 'Open', value: 62 }, { label: 'Cancelled', value: 24, color: 'other' }] }, 1) });

  const pts = [[20, 12], [23, 13.5], [26, 12.2], [43, 16], [53, 16.5], [75, 12.3], [75, 15.8], [92, 18.3], [95, 21.2], [120, 23.4], [121, 24.8], [150, 24.4], [160, 25], [190, 29.4]]
    .map(([x, y], i) => ({ label: `Completed project ${i + 1}`, x, y: y * 1e6, series: 'done' }))
    .concat([[57, 25.5], [70, 26.2], [71, 23.3], [78, 22.2], [90, 23.6], [100, 26.7], [102, 32.1], [143, 33], [165, 37], [188, 42.4]]
      .map(([x, y], i) => ({ label: i === 6 ? 'Feeder 14 undergrounding' : `Project ${i + 1}`, x, y: y * 1e6, series: 'wip', size: 4 + (i % 4) * 3 })));
```

### ScatterChart
```jsx
  IFS_GALLERY.push({ name: 'ScatterChart', figma: 'chart-scatter (9866:13245)', render: states(ScatterChart, { title: 'Cost vs duration by project', data: pts, format: usdAxis, xUnit: 'days', xLabel: 'Duration', yLabel: 'Cost',
    series: [{ key: 'done', label: 'Completed' }, { key: 'wip', label: 'In progress' }], xReference: 87, yReference: 21e6 }, 20) });
```

### BubbleChart
```jsx
  IFS_GALLERY.push({ name: 'BubbleChart', figma: 'chart-bubble (9866:13788)', render: () => <Grid>
    <BubbleChart title="Cost vs duration, sized by customers" data={pts.filter(d => d.series === 'wip')} format={usdAxis} xUnit="days" xLabel="Duration" yLabel="Cost" sizeLabel="Customers (k)" />
  </Grid> });

  // BETA, not reviewed (owner Dec 10, DV-7 / DV-8): built from the Figma shots; may change after the data-viz review.
  const usdK = v => IFS.format.money(v, { unit: 'K' }); // $10K
  const box = [
    { label: 'North', min: 8.1e3, q1: 10.6e3, median: 12.1e3, q3: 14.2e3, max: 17.2e3, peer: { q1: 10.9e3, median: 11.8e3, q3: 13.1e3 } },
    { label: 'Coastal', min: 9.4e3, q1: 11.6e3, median: 13.4e3, q3: 15.6e3, max: 18.4e3, outliers: [5.2e3], peer: { q1: 13.2e3, median: 14.6e3, q3: 15.8e3 } },
    { label: 'Central', min: 7.2e3, q1: 8.8e3, median: 10.4e3, q3: 12.1e3, max: 14.9e3, peer: { q1: 9.1e3, median: 10.1e3, q3: 11.4e3 } },
    { label: 'Mountain', min: 11.1e3, q1: 13.5e3, median: 15.8e3, q3: 18.4e3, max: 21.6e3, outliers: [25.4e3], peer: { q1: 15.2e3, median: 16.6e3, q3: 17.9e3 }, delta: { text: '+$2.2K vs all regions', direction: 'up', tone: 'negative' } },
    { label: 'Urban', min: 10.2e3, q1: 12.4e3, median: 14.1e3, q3: 16.8e3, max: 19.5e3, peer: { q1: 12.1e3, median: 13.6e3, q3: 14.9e3 } },
  ];
```

### GaugeChart
```jsx
  IFS_GALLERY.push({ name: 'GaugeChart', figma: 'chart-gauge (9867:618)', render: states(GaugeChart, { title: 'Plan delivery', value: 72, target: 85, reference: 64,
    label: 'of planned work delivered', valueLabel: 'Delivered', delta: { text: '−13 pts vs target', direction: 'down' } }, true) });
```

### WaterfallChart
```jsx
  IFS_GALLERY.push({ name: 'WaterfallChart', figma: 'chart-waterfall (9866:16075)', render: states(WaterfallChart, { title: 'Budget bridge', better: 'decrease', format: v => `$${Math.round(v / 1e6)}M`,
    data: [{ label: 'Plan', value: 120e6, total: true }, { label: 'Scope', value: 30e6 }, { label: 'Savings', value: -18e6 }, { label: 'Delay', value: 22e6 }, { label: 'Re-sequencing', value: -12e6 }, { label: 'Forecast', total: true }] }, 3) });
```

### FunnelChart
```jsx
  IFS_GALLERY.push({ name: 'FunnelChart', figma: 'chart-funnel (9867:1065)', render: states(FunnelChart, { title: 'Project pipeline by stage',
    data: [{ label: 'Identified', value: 1240 }, { label: 'Scoped', value: 880, reference: 900 }, { label: 'Approved', value: 540, reference: 585 }, { label: 'In delivery', value: 310, reference: 360 }, { label: 'Completed', value: 190, reference: 230 }] }, 2) });

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 12 }, (_, i) => `${i * 2}h`);
  const heat = days.map((d, r) => hours.map((h, c) => Math.round(2 + 7 * Math.exp(-((c - 8.5) ** 2) / 6) + ((r * 7 + c * 3) % 3) - (r > 4 ? 1 : 0))));
```

### HeatmapChart
```jsx
  IFS_GALLERY.push({ name: 'HeatmapChart', figma: 'chart-heatmap (9866:14280)', render: states(HeatmapChart, { title: 'Outages by weekday and hour', rows: days, columns: hours, values: heat,
    lowLabel: 'Fewer outages', highLabel: 'More outages', valueLabel: 'outages', columnLabelEvery: 2 }, [3, 8]) });

  const durations = Array.from({ length: 160 }, (_, i) => Math.round(30 + 90 * Math.abs(Math.sin(i * 12.9898) * 0.5 + Math.sin(i * 4.1) * 0.5)));
```

### BoxPlotChart
```jsx
  IFS_GALLERY.push({ name: 'BoxPlotChart', figma: 'chart-box-plot (9866:14997) · Beta · not reviewed', render: states(BoxPlotChart, { title: 'Cost per km by region', data: box, format: usdK,
    tooltipFormat: v => IFS.format.money(v, { unit: 'K' }), valueLabel: 'Cost per km', emptyTitle: 'Insufficient data', emptyText: 'Not enough data to display this chart yet.' }, 3) });

  const programSpend = [
    { label: 'Substations', value: 48.2e6, group: 'net' }, { label: 'Overhead lines', value: 31.5e6, group: 'net' }, { label: 'Transformers', value: 14.8e6, group: 'net' },
    { label: 'Underground cable', value: 22.4e6, group: 'field', delta: { text: '+3.1% vs plan', direction: 'up', tone: 'negative' },
      details: [{ label: 'Cable replacement', value: 12.1e6 }, { label: 'New connections', value: 6.8e6 }, { label: 'Fault repair', value: 3.5e6 }] },
    { label: 'Metering', value: 11.6e6, group: 'corp' }, { label: 'Vehicles', value: 7.9e6, group: 'corp' }, { label: 'IT', value: 4.2e6, group: 'corp' },
  ];
```

### TreemapChart
```jsx
  IFS_GALLERY.push({ name: 'TreemapChart', figma: 'chart-treemap (9867:132) · Beta · not reviewed', render: states(TreemapChart, { title: 'Spend by program', data: programSpend, format: usd, valueLabel: 'Spend',
    groups: [{ key: 'net', label: 'Network assets' }, { key: 'field', label: 'Field operations', color: 'rose' }, { key: 'corp', label: 'Corporate', color: 'indigo' }],
    emptyTitle: 'Insufficient data', emptyText: 'Not enough data to display this chart yet.' }, 3) });

  /* ---------------- small molecules ---------------- */
```

### ProgressRing
```jsx
  IFS_GALLERY.push({ name: 'ProgressRing', figma: 'progress-ring-molecule (4619:18187)', render: () => <>
    <Row label="%">{[100, 80, 60, 50, 40, 20, 10, 0].map(v => <ProgressRing key={v} value={v} />)}</Row>
    <Row label="size 48"><ProgressRing value={72} size={48} /></Row>
    <Row label="showValue (DV-2)"><ProgressRing value={72} showValue label="Readiness" /><ProgressRing value={100} showValue label="Readiness" /></Row>
  </> });
```

### EvidenceStrength
```jsx
  IFS_GALLERY.push({ name: 'EvidenceStrength', figma: 'evidence-strength-bar-molecule (67:6634)', render: () => <>
    {[60, 87, 96].map(v => <Row key={v} label={v < 70 ? 'reject' : v < 90 ? 'review' : 'approve'}><div style={{ width: 364 }}><EvidenceStrength value={v} /></div></Row>)}
  </> });
```

### Badge
```jsx
  IFS_GALLERY.push({ name: 'Badge', figma: 'badge-atom (83:52162)', render: () => <>
    {['white', 'red', 'green', 'orange'].map(c => ( /* owner Dec 10 (Badge-2): black is a deprecated alias of white, no row of its own */
      <Row key={c} label={c}>{['l', 'm', 's'].map(z => <Badge key={z} color={c} size={z} iconLeft="system-star-favourite">{'{label}'}</Badge>)}</Row>
    ))}
    <Row label="info">{['l', 'm', 's'].map(z => <Badge key={z} color="info" size={z} iconLeft="system-access-point">{'{label}'}</Badge>)}</Row>
    <Row label="ghost"><Badge color="ghost" iconLeft="system-star-favourite">{'{label}'}</Badge></Row>
    <Row label="loading">{['l', 'm', 's'].map(z => <Badge key={z} color="loading" size={z} />)}</Row>
    <Row label="long label (max 12.5rem, ellipsis + title while cut; 6-C)"><Badge size="m">Distribution substation transformer replacement programme</Badge></Row>
    <Row label="extras (status: an Indicator next to the badge, 6-H)">
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-100)' }}><Badge>Capital</Badge><Indicator type="info">In review</Indicator></span>
      <Badge avatar={{ initials: 'TN', type: 'blue' }}>Avatar</Badge>
      <Badge iconRight="system-heart">Icon right</Badge>
    </Row>
  </> });
```

### Indicator
```jsx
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
```

### Status
```jsx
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
```

### Avatar
```jsx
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
```

### AvatarGroup
(from the Avatar example)
```jsx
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
```

### StatCard
```jsx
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
```

### ContentCard
```jsx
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
```

### Table
```jsx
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
```

### NotificationCard
```jsx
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
```

### ProgressBar
```jsx
  IFS_GALLERY.push({ name: 'ProgressBar', figma: 'progress-bar-molecule (1674:1902)', render: () => <>
    {[100, 80, 60, 50, 40, 20, 10, 0].map(v => <Row key={v} label={`${v}%`}><div style={{ width: 251 }}><ProgressBar value={v} /></div></Row>)}
    <Row label="showValue (was ProgressLoading)">{[0, 60, 100].map(v => <ProgressBar key={v} value={v} label="Loading" showValue />)}</Row>
    <Row label="long task: title + valueText + helper (6-B)"><div style={{ width: 360 }}><ProgressBar value={42} title="Importing investments" valueText="520 of 1,240" helper="About 2 minutes left. You can leave this page." /></div></Row>
    <Row label="title + showValue"><div style={{ width: 360 }}><ProgressBar value={68} title="Running optimization" showValue /></div></Row>
    <Row label="indeterminate"><div style={{ width: 360 }}><ProgressBar indeterminate title="Preparing the export" helper="This can take a few minutes." /></div></Row>
    <Row label='status="error"'><div style={{ width: 360 }}><ProgressBar value={42} status="error" title="Importing investments" valueText="520 of 1,240" helper="The import stopped: the file has a row with no ID. Fix row 521 and try again." /></div></Row>
  </> });
```

### Hotkey
```jsx
  IFS_GALLERY.push({ name: 'Hotkey', figma: 'hotkey-atom (67:6150)', render: () => <Row label="default"><Hotkey /><Hotkey>⌘K</Hotkey><Hotkey>⇧⌘P</Hotkey></Row> });
```

### Counter
```jsx
  IFS_GALLERY.push({ name: 'Counter', figma: 'counter-atom (88:24147)', render: () => <>
    <Row label="S (Label/S, hugs its text)"><Counter>3</Counter><Counter>128</Counter><Counter indicator>3</Counter></Row>
    <Row label="M (Label/M, hugs its text)"><Counter size="m">3</Counter><Counter size="m">128</Counter><Counter size="m" indicator>3</Counter></Row>
    <Row label="from 1,000: compact (6-F)"><Counter>{999}</Counter><Counter>{1548}</Counter><Counter>{12400}</Counter><Counter>{123456}</Counter><Counter>{1240000}</Counter><Counter exact>{1548}</Counter></Row>
  </> });
```

### ScrollArea
```jsx
  IFS_GALLERY.push({ name: 'ScrollArea', figma: 'scroll-bar-atom (83:57650)', render: () => <>
    <Row label="atom top / center / bottom">{['top', 'center', 'bottom'].map(l => <ScrollBar key={l} location={l} height={200} />)}</Row>
    <Row label="ScrollArea"><ScrollArea height={160} label="Example list" style={{ width: 240 }}>
      {Array.from({ length: 20 }, (_, i) => <div key={i} className="t-body-m-regular" style={{ padding: 'var(--space-150) var(--space-200)' }}>Row {i + 1}</div>)}
    </ScrollArea></Row>
    <Row label="named by a heading (aria-labelledby): nothing focusable inside, so the area is the tab stop (DD-20)"><div>
      <div id="g-scroll-notes" className="t-label-m-medium">Field notes</div>
      <ScrollArea height={120} aria-labelledby="g-scroll-notes" style={{ width: 240 }}>
        {Array.from({ length: 12 }, (_, i) => <p key={i} className="t-body-m-regular" style={{ margin: 0, padding: 'var(--space-100) var(--space-200)' }}>Note {i + 1}</p>)}
      </ScrollArea>
    </div></Row>
  </> });
```

### ScrollBar
(from the ScrollArea example)
```jsx
  IFS_GALLERY.push({ name: 'ScrollArea', figma: 'scroll-bar-atom (83:57650)', render: () => <>
    <Row label="atom top / center / bottom">{['top', 'center', 'bottom'].map(l => <ScrollBar key={l} location={l} height={200} />)}</Row>
    <Row label="ScrollArea"><ScrollArea height={160} label="Example list" style={{ width: 240 }}>
      {Array.from({ length: 20 }, (_, i) => <div key={i} className="t-body-m-regular" style={{ padding: 'var(--space-150) var(--space-200)' }}>Row {i + 1}</div>)}
    </ScrollArea></Row>
    <Row label="named by a heading (aria-labelledby): nothing focusable inside, so the area is the tab stop (DD-20)"><div>
      <div id="g-scroll-notes" className="t-label-m-medium">Field notes</div>
      <ScrollArea height={120} aria-labelledby="g-scroll-notes" style={{ width: 240 }}>
        {Array.from({ length: 12 }, (_, i) => <p key={i} className="t-body-m-regular" style={{ margin: 0, padding: 'var(--space-100) var(--space-200)' }}>Note {i + 1}</p>)}
      </ScrollArea>
    </div></Row>
  </> });
```

### CircularMenu
```jsx
  IFS_GALLERY.push({ name: 'CircularMenu', figma: 'circular-button-organism (72:10235)', render: () => <>
    <Row label="4 / 3 / 2 buttons">{[4, 3, 2].map(n => <CircularMenu key={n} actions={acts(n)} />)}</Row>
    <Row label="hover">{dirs.map(d => <CircularMenu key={d} actions={acts(4)} hover={d} />)}</Row>
    {/* Direction buttons (circular-button-molecule 72:9983; part of CircularMenu since Dec 7, IFS.CircularButton deprecated): rest, hover, pressed, disabled, focus */}
    <Row label="direction buttons: default / hover / pressed / disabled / focus">{[undefined, 'hover', 'pressed', 'disabled', 'focus'].map(st => (
      <CircularMenu key={st || 'default'} actions={acts(4).map(a => ({ ...a, state: st === 'disabled' ? undefined : st, disabled: st === 'disabled' }))} />))}</Row>
    <Row label="live (Mod+1…4)"><CircularMenu actions={[
      { direction: 'top', label: 'Expand', hotkey: '⌘1', shortcut: 'Mod+1' }, { direction: 'right', label: 'Connect', hotkey: '⌘2', shortcut: 'Mod+2' },
      { direction: 'bottom', label: 'Collapse', hotkey: '⌘3', shortcut: 'Mod+3' }, { direction: 'left', label: 'Back', hotkey: '⌘4', shortcut: 'Mod+4', disabled: true },
    ]} onSelect={a => console.log('CircularMenu', a.label)} /></Row>
  </> });
```

### FilterButton
(from the Icon-button presets example)
```jsx
  IFS_GALLERY.push({ name: 'Icon-button presets', figma: 'icon-button-notification (357:53417), -comment (2563:8153), -filter (6955:768), -arrow (6349:61950)', render: () => <>
    {[['notification', NotificationButton], ['comment', CommentButton], ['filter', FilterButton], ['arrow', ArrowButton]].map(([k, C]) => (
      <Row key={k} label={k}><C hasNew /><C /><C hasNew state="focus" /><C state="focus" /></Row>
    ))}
    <Row label="arrow ←| (direction left; ghost on a panel rail)"><ArrowButton direction="left" hasNew /><ArrowButton direction="left" dot="warning" />
      <ArrowButton direction="left" type="ghost" hasNew /><ArrowButton direction="left" type="ghost" dot="warning" /><ArrowButton direction="left" type="ghost" /></Row>
    <Row label="filter round (28)"><FilterButton shape="round" /><FilterButton shape="round" hasNew /><FilterButton shape="round" state="focus" /></Row>
  </> });
```

### ArrowButton
(from the Icon-button presets example)
```jsx
  IFS_GALLERY.push({ name: 'Icon-button presets', figma: 'icon-button-notification (357:53417), -comment (2563:8153), -filter (6955:768), -arrow (6349:61950)', render: () => <>
    {[['notification', NotificationButton], ['comment', CommentButton], ['filter', FilterButton], ['arrow', ArrowButton]].map(([k, C]) => (
      <Row key={k} label={k}><C hasNew /><C /><C hasNew state="focus" /><C state="focus" /></Row>
    ))}
    <Row label="arrow ←| (direction left; ghost on a panel rail)"><ArrowButton direction="left" hasNew /><ArrowButton direction="left" dot="warning" />
      <ArrowButton direction="left" type="ghost" hasNew /><ArrowButton direction="left" type="ghost" dot="warning" /><ArrowButton direction="left" type="ghost" /></Row>
    <Row label="filter round (28)"><FilterButton shape="round" /><FilterButton shape="round" hasNew /><FilterButton shape="round" state="focus" /></Row>
  </> });
```

### PhoneField
```jsx
  IFS_GALLERY.push({ name: 'PhoneField', figma: 'mobile-number-field-organism (8947:11306)', render: () => <>
    {['l', 'm'].map(z => (
      <div key={z} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 300px)', gap: 'var(--space-600)', marginBottom: 'var(--space-600)' }}>
        <PhoneField size={z} label="{heading-input}" hint="Hint" description="{text}" />
        <PhoneField size={z} label="Hover" hint="Hint" description="{text}" state="hover" />
        <PhoneField size={z} label="Typing" hint="Hint" description="{text}" state="typing" defaultValue="(123)" />
        <PhoneField size={z} label="Filled" hint="Hint" description="{text}" defaultValue="(123)456-7890" />
        <PhoneField size={z} label="Error" hint="Hint" error="{text}" defaultValue="(123)456-7890" />
        <PhoneField size={z} label="Warning (2-C)" hint="Hint" warning="This number is on another contact. You can still save." defaultValue="(123)456-7890" />
        <PhoneField size={z} label="Read-only (2-A)" hint="Hint" readOnly defaultValue="(123)456-7890" />
        <PhoneField size={z} label="Disabled" hint="Hint" description="{text}" disabled />
        <PhoneField size={z} label="Focus" hint="Hint" description="{text}" state="focus" />
        <PhoneField size={z} label="Required (rule 14.4)" hint="Hint" description="{text}" required />
        <PhoneField size={z} label="Cooper" hint="Hint" description="{text}" cooper />
        <PhoneField size={z} label="Cooper writing" hint="Hint" description="{text}" generating defaultValue="(123)" />
      </div>
    ))}
  </> });
```

### Slider
```jsx
  IFS_GALLERY.push({ name: 'Slider', figma: 'sliter-atom (3029:21077), slider-molecule (3029:20933), slider-organism (3029:20689)', render: () => <>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 352px)', gap: 'var(--space-600)', marginBottom: 'var(--space-600)' }}>
      <Slider defaultValue={0} />
      <Slider type="centered" defaultValue={0} />
      <Slider type="range" defaultValue={[40, 60]} />
      <Slider defaultValue={12} />
      <Slider type="centered" defaultValue={25} />
      <Slider type="centered" defaultValue={-25} />
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 384px)', gap: 'var(--space-600)' }}>
      {[undefined, 'hover', 'drag', 'focus'].map(s => <Slider key={s || 'd'} label="{heading-slider}" hint="Hint" description="{text}" icon="system-star-favourite"
        defaultValue={15} thumbState={s} />)}
      <Slider label="{heading-slider}" hint="Hint" description="{text}" icon="system-star-favourite" defaultValue={15} disabled />
      <Slider label="Budget range" description="Drag either end" type="range" defaultValue={[20, 70]} formatValue={v => `$${v}k`} />
    </div>
  </> });
```

### IconPicker
```jsx
  IFS_GALLERY.push({ name: 'IconPicker', figma: 'icon-picker-atom (210:77686), icon-picker-organism (5434:16926)', render: () => <>
    <Row label="atom states"><IconPicker bare icons={['system-book']} /><IconPicker bare icons={['system-book']} itemState={{ 'system-book': 'hover' }} />
      <IconPicker bare icons={['system-book']} defaultValue="system-book" /><IconPicker bare icons={['system-book']} itemState={{ 'system-book': 'focus' }} /></Row>
    <Row label="organism"><IconPicker defaultValue="chat-folder" /></Row>
    <Row label="in Popover"><IFS.Popover title="Choose folder icon" trigger={<IFS.Button iconLeft="chat-folder">Folder icon</IFS.Button>}><IconPicker bare defaultValue="chat-folder" /></IFS.Popover></Row>
  </> });
```

### Weekday
```jsx
  IFS_GALLERY.push({ name: 'Weekday', figma: 'weekday-atom (2704:74414)', render: () => <>
    {/* Shown inside their parent roles (grid > row), as in the calendar, so the gallery itself is valid ARIA (audit final A11Y L5) */}
    <Row label="atom"><div role="grid" aria-label="Weekday"><div role="row"><Weekday>Wed</Weekday></div></div></Row>
    <Row label="row (Mon start)"><div role="grid" aria-label="Weekdays, Monday start"><Weekdays /></div></Row>
    <Row label="row (Sun start)"><div role="grid" aria-label="Weekdays, Sunday start"><Weekdays weekStartsOn={0} /></div></Row>
  </> });
```

### Weekdays
(from the Weekday example)
```jsx
  IFS_GALLERY.push({ name: 'Weekday', figma: 'weekday-atom (2704:74414)', render: () => <>
    {/* Shown inside their parent roles (grid > row), as in the calendar, so the gallery itself is valid ARIA (audit final A11Y L5) */}
    <Row label="atom"><div role="grid" aria-label="Weekday"><div role="row"><Weekday>Wed</Weekday></div></div></Row>
    <Row label="row (Mon start)"><div role="grid" aria-label="Weekdays, Monday start"><Weekdays /></div></Row>
    <Row label="row (Sun start)"><div role="grid" aria-label="Weekdays, Sunday start"><Weekdays weekStartsOn={0} /></div></Row>
  </> });
```

### Logo
```jsx
  IFS_GALLERY.push({ name: 'Logo', figma: 'logo (788:52389) in global-header (69:3736)', render: () => <>
    <Row label="default 156×30"><Logo /></Row>
    <Row label="height 24"><Logo height={24} /></Row>
  </> });
```

### Label
```jsx
  IFS_GALLERY.push({ name: 'Label', figma: 'the label of text-field-organism (210:77559): Label/M/medium; no Figma component of its own', render: () => <>
    <Row label="default · required · hint · disabled">
      <Label htmlFor="g-l1">Investment name</Label>
      <Label htmlFor="g-l1" required>Investment name</Label>
      <Label htmlFor="g-l1" hint="The name people see in lists.">Investment name</Label>
      <Label htmlFor="g-l1" disabled>Investment name</Label>
    </Row>
    <Row label="matches the field label">
      <div style={{ width: 280 }}><TextField id="g-l1" label="Investment name" required /></div>
      <div style={{ width: 280 }}><Label as="span" id="g-l2" required>Investment name</Label><div className="t-body-m-regular" aria-labelledby="g-l2">(any control)</div></div>
    </Row>
    <Row label="naming a group built by hand (fieldset legend)">
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <Label as="legend" required>Send updates to</Label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' }}>
          <Checkbox defaultChecked>Portfolio owner</Checkbox>
          <Checkbox>Finance reviewer</Checkbox>
        </div>
      </fieldset>
    </Row>
  </> });
```

### Form
```jsx
  IFS_GALLERY.push({ name: 'Form', figma: 'Form card (Figma Forms page; IF-17 to IF-20); not a component of its own in Figma', render: () => <>
    <Row label="a form (try it: clear a required field and Save)"><ExampleForm /></Row>
    <Row label="saved with fields missing"><ExampleForm start="errors" /></Row>
    <Row label="while it saves (busy: read-only fields, loader on Save)"><ExampleForm start="saving" /></Row>
  </> });
```

### RequiredNote
```jsx
  IFS_GALLERY.push({ name: 'RequiredNote', figma: 'Form card: the note at the top (IF-17, rule 14.4)', render: () => <>
    <Row label="default text"><RequiredNote /></Row>
  </> });
```

### TextField
```jsx
  IFS_GALLERY.push({ name: 'TextField', figma: 'text-field-organism (210:77559)', render: () => <>
    {fieldStates(TextField)}
    <Row label="icons + suffix">
      <TextField style={W} label="Amount" iconLeft="system-star-favourite" iconRight="system-heart" suffix="USD" placeholder="0.00" />
      <TextField size="m" style={W} label="Amount" iconLeft="system-star-favourite" iconRight="system-heart" suffix="USD" placeholder="0.00" />
    </Row>
    <Row label="error message"><TextField style={W} label="Email" defaultValue="not-an-email" error="Enter a valid email address" /></Row>
    <Row label="clearable (IF-1) · two end icons (IF-2)">
      <TextField style={W} label="Name" clearable defaultValue="Northgate feeder" />
      <TextField size="l" style={W} label="Amount" iconRight={['system-star-favourite', 'system-heart']} placeholder="0.00" />
    </Row>
    <Row label="Cooper writes in real time (IF-U3, simulated stream)"><CooperStream C={TextField} label="Investment name" text="Replace North Substation transformer T2" /></Row>
  </> });
```

### TextArea
```jsx
  IFS_GALLERY.push({ name: 'TextArea', figma: 'text-area-organism (3024:9383)', render: () => <>
    {fieldStates(TextArea)}
    <Row label="grows to maxHeight, then scrolls; count with maxLength (2-D, Dec 8)">
      <TextArea style={W} label="Business case" description="Why this investment, in a few sentences." maxLength={500} maxHeight={400}
        defaultValue="Replaces the 1968 transformer at North Substation. The 2025 inspection rated failure risk high." />
      <TextArea size="m" style={W} label="Comment for the reviewer" maxHeight={160} description="No limit: grows to 160, then scrolls." defaultValue={'Line 1\nLine 2\nLine 3\nLine 4\nLine 5\nLine 6\nLine 7\nLine 8'} />
      <TextArea size="m" style={W} label="Summary" maxLength={40} defaultValue="Past the limit: the count turns red and the error shows." />
    </Row>
    <Row label="Cooper writes in real time (IF-U3, simulated stream)"><CooperStream C={TextArea} label="Business case"
      text="Replaces the 1968 transformer at North Substation. The 2025 inspection rated failure risk high, and a failure would cut power to 4,200 customers." /></Row>
  </> });
```

### NumberField
```jsx
  IFS_GALLERY.push({ name: 'NumberField', figma: 'none yet (code first: 2-B, owner Dec 7 + Dec 8; built on text-field-organism)', render: () => <>
    <Row label="required (rule 14.4)">
      {['l', 'm'].map(z => <NumberField key={z} size={z} style={W} label="Budget for FY27" format="money" required />)}
    </Row>
    <Row label="money (exact in the field, compact under it)">
      {['l', 'm'].map(z => <NumberField key={z} size={z} style={W} label="Budget for FY27" format="money" min={0} max={50000000} defaultValue={2400000} />)}
    </Row>
    <Row label="number + unit">
      {['l', 'm'].map(z => <NumberField key={z} size={z} style={W} label="Customers affected" suffix="customers" defaultValue={4200} />)}
    </Row>
    <Row label="range error (min 0)">
      {['l', 'm'].map(z => <NumberField key={z} size={z} style={W} label="Budget for FY28" format="money" min={0} defaultValue={-200} />)}
    </Row>
    <Row label="warning">
      {['l', 'm'].map(z => <NumberField key={z} size={z} style={W} label="Budget for FY27" format="money" min={0} defaultValue={2400000}
        warning="Above the FY27 envelope ($2.0M). You can still save." />)}
    </Row>
    <Row label="read-only / disabled">
      <NumberField style={W} label="Approved budget" format="money" defaultValue={1250000} readOnly />
      <NumberField size="m" style={W} label="Approved budget" format="money" defaultValue={1250000} disabled />
    </Row>
  </> });
```

### Search
```jsx
  IFS_GALLERY.push({ name: 'Search', figma: 'search-regular-organism (153:63462)', render: () => <>
    <Row label="default"><Search /></Row>
    <Row label="hover"><Search state="hover" /></Row>
    <Row label="focus"><Search state="focus" /></Row>
    <Row label="typing"><Search state="focus" defaultValue="Strategy 2025" /></Row>
    <Row label="filled"><Search defaultValue="Strategy" /></Row>
    <Row label="overflow"><Search defaultValue="pricing model impacts different companies" /></Row>
    <Row label="disabled"><Search disabled /></Row>
    <Row label="filter (the kit FilterButton, SR-1)"><Search filter /></Row>
    <Row label="filters applied (the dot, SR-4)"><Search filter filtersApplied /></Row>
    <Row label="scope: the Global Search type pill (2-E, Dec 8; Global Search only, SR-4)"><Search scope="Assets" placeholder="Search assets" onScopeRemove={() => {}} style={{ width: 320 }} /></Row>
  </> });
```

### Checkbox
```jsx
  IFS_GALLERY.push({ name: 'Checkbox', figma: 'checkbox-molecule (153:61241), checkbox-atom (153:60798)', render: () => <>
    {[['unselected', {}], ['selected', { defaultChecked: true }], ['indeterminate', { indeterminate: true }]].map(([n, p]) => (
      <Row key={n} label={n}>
        {cbStates.map(s => <Checkbox key={s || 'd'} state={s} style={{ width: 150 }} {...p}>{s || 'default'}</Checkbox>)}
        <Checkbox disabled style={{ width: 150 }} {...p}>disabled</Checkbox>
      </Row>
    ))}
    {[['atom off', {}], ['atom on', { defaultChecked: true }], ['atom indeterminate', { indeterminate: true }]].map(([n, p]) => (
      <Row key={n} label={n}>
        {cbStates.map(s => <Checkbox key={s || 'd'} state={s} aria-label="Select" {...p} />)}
        <Checkbox disabled aria-label="Select" {...p} />
      </Row>
    ))}
    <Row label="group: label, hint, error (3-A, Dec 8)">
      <CheckboxGroup label="Notify me when it changes" required description="Pick at least one." defaultValue={['status']}
        options={[{ value: 'status', label: 'Status' }, { value: 'spend', label: 'Spend forecast' }, { value: 'risk', label: 'Risk score' }]} />
      <CheckboxGroup label="Notify me when it changes" required error="Pick at least one change to be notified about"
        options={[{ value: 'status', label: 'Status' }, { value: 'spend', label: 'Spend forecast' }, { value: 'risk', label: 'Risk score' }]} />
      <Checkbox error="Confirm before you run the optimization">I confirm the scenario constraints are complete</Checkbox>
    </Row>
      <Row label="description (IF-13)"><Checkbox description="Approvers get an email when it changes.">Notify approvers</Checkbox></Row>
  </> });
```

### CheckboxGroup
(from the Checkbox example)
```jsx
  IFS_GALLERY.push({ name: 'Checkbox', figma: 'checkbox-molecule (153:61241), checkbox-atom (153:60798)', render: () => <>
    {[['unselected', {}], ['selected', { defaultChecked: true }], ['indeterminate', { indeterminate: true }]].map(([n, p]) => (
      <Row key={n} label={n}>
        {cbStates.map(s => <Checkbox key={s || 'd'} state={s} style={{ width: 150 }} {...p}>{s || 'default'}</Checkbox>)}
        <Checkbox disabled style={{ width: 150 }} {...p}>disabled</Checkbox>
      </Row>
    ))}
    {[['atom off', {}], ['atom on', { defaultChecked: true }], ['atom indeterminate', { indeterminate: true }]].map(([n, p]) => (
      <Row key={n} label={n}>
        {cbStates.map(s => <Checkbox key={s || 'd'} state={s} aria-label="Select" {...p} />)}
        <Checkbox disabled aria-label="Select" {...p} />
      </Row>
    ))}
    <Row label="group: label, hint, error (3-A, Dec 8)">
      <CheckboxGroup label="Notify me when it changes" required description="Pick at least one." defaultValue={['status']}
        options={[{ value: 'status', label: 'Status' }, { value: 'spend', label: 'Spend forecast' }, { value: 'risk', label: 'Risk score' }]} />
      <CheckboxGroup label="Notify me when it changes" required error="Pick at least one change to be notified about"
        options={[{ value: 'status', label: 'Status' }, { value: 'spend', label: 'Spend forecast' }, { value: 'risk', label: 'Risk score' }]} />
      <Checkbox error="Confirm before you run the optimization">I confirm the scenario constraints are complete</Checkbox>
    </Row>
      <Row label="description (IF-13)"><Checkbox description="Approvers get an email when it changes.">Notify approvers</Checkbox></Row>
  </> });
```

### Radio
```jsx
  IFS_GALLERY.push({ name: 'Radio', figma: 'radio-button-molecule (1387:222956), radio-button-atom (210:113374)', render: () => <>
    {[['unselected', false], ['selected', true]].map(([n, on]) => (
      <Row key={n} label={n}>
        {cbStates.map(s => <Radio key={s || 'd'} state={s} checked={on} readOnly style={{ width: 150 }}>{s || 'default'}</Radio>)}
        <Radio disabled checked={on} readOnly style={{ width: 150 }}>disabled</Radio>
      </Row>
    ))}
    {[['atom off', false], ['atom on', true]].map(([n, on]) => (
      <Row key={n} label={n}>
        {cbStates.map(s => <Radio key={s || 'd'} state={s} checked={on} readOnly aria-label="Option" />)}
        <Radio disabled checked={on} readOnly aria-label="Option" />
      </Row>
    ))}
    <Row label="RadioGroup (visible label, 3-J / 3-A)">
      <RadioGroup label="Plan" defaultValue="b" options={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }, { value: 'c', label: 'Option C (disabled)', disabled: true }]} />
      <RadioGroup label="Optimize for" description="What the optimizer ranks first." direction="horizontal" defaultValue="value" options={[{ value: 'value', label: 'Value' }, { value: 'risk', label: 'Risk reduction' }]} />
      <RadioGroup label="Optimize for" required error="Choose what to optimize for" direction="horizontal" options={[{ value: 'value', label: 'Value' }, { value: 'risk', label: 'Risk reduction' }]} />
    </Row>
  </> });
```

### RadioGroup
(from the Radio example)
```jsx
  IFS_GALLERY.push({ name: 'Radio', figma: 'radio-button-molecule (1387:222956), radio-button-atom (210:113374)', render: () => <>
    {[['unselected', false], ['selected', true]].map(([n, on]) => (
      <Row key={n} label={n}>
        {cbStates.map(s => <Radio key={s || 'd'} state={s} checked={on} readOnly style={{ width: 150 }}>{s || 'default'}</Radio>)}
        <Radio disabled checked={on} readOnly style={{ width: 150 }}>disabled</Radio>
      </Row>
    ))}
    {[['atom off', false], ['atom on', true]].map(([n, on]) => (
      <Row key={n} label={n}>
        {cbStates.map(s => <Radio key={s || 'd'} state={s} checked={on} readOnly aria-label="Option" />)}
        <Radio disabled checked={on} readOnly aria-label="Option" />
      </Row>
    ))}
    <Row label="RadioGroup (visible label, 3-J / 3-A)">
      <RadioGroup label="Plan" defaultValue="b" options={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }, { value: 'c', label: 'Option C (disabled)', disabled: true }]} />
      <RadioGroup label="Optimize for" description="What the optimizer ranks first." direction="horizontal" defaultValue="value" options={[{ value: 'value', label: 'Value' }, { value: 'risk', label: 'Risk reduction' }]} />
      <RadioGroup label="Optimize for" required error="Choose what to optimize for" direction="horizontal" options={[{ value: 'value', label: 'Value' }, { value: 'risk', label: 'Risk reduction' }]} />
    </Row>
  </> });
```

### Switch
```jsx
  IFS_GALLERY.push({ name: 'Switch', figma: 'switch-molecule (88:22668), switch-atom (88:23960)', render: () => <>
    {['m', 's'].map(z => [true, false].map(on => (
      <Row key={z + on} label={`${z} ${on ? 'on' : 'off'}`}>
        {cbStates.map(s => <Switch key={s || 'd'} size={z} defaultChecked={on} state={s} aria-label="Toggle" />)}
        <Switch size={z} defaultChecked={on} disabled aria-label="Toggle" />
      </Row>
    )))}
    {['m', 's'].map(z => (
      <Row key={z} label={`molecule ${z}`}>
        <Switch size={z} defaultChecked style={{ width: 235 }}>label</Switch>
        <Switch size={z} style={{ width: 235 }}>label</Switch>
        <Switch size={z} disabled style={{ width: 235 }}>label</Switch>
        <Switch size={z} description="Supporting text" style={{ width: 235 }}>label</Switch>
      </Row>
    ))}
      <Row label="loading (IF-16)"><Switch loading>Sync with ERP</Switch><Switch loading defaultChecked>Sync with ERP</Switch></Row>
  </> });
```

### Stack
```jsx
  IFS_GALLERY.push({ name: 'Stack', figma: 'none (code-only layout primitive; Figma uses vertical auto layout)', render: () => <>
    <Row label='gap = role'>
      {['inset', 'stack', 'section'].map(g => <Frame key={g} w="auto"><Stack gap={g}><span className="t-label-m-medium">gap="{g}"</span><Box /><Box /></Stack></Frame>)}
    </Row>
    <Row label='gap = step'>
      {['100', '200', '300', '400', '600'].map(g => <Frame key={g} w="auto"><Stack gap={g}><span className="t-label-m-medium">gap="{g}"</span><Box /><Box /></Stack></Frame>)}
    </Row>
    <Row label="align">
      {['stretch', 'start', 'center', 'end'].map(a => <Frame key={a}><Stack gap="200" align={a}><Box>align="{a}"</Box><Box>Block</Box></Stack></Frame>)}
    </Row>
    <Row label="justify (fixed height)">
      {['start', 'center', 'end', 'between'].map(j => <Frame key={j} w="auto"><Stack gap="200" justify={j} style={{ blockSize: 'calc(var(--size-80) * 2)' }}><Box>justify="{j}"</Box><Box /></Stack></Frame>)}
    </Row>
    <Row label='as="ul"'>
      <Frame><Stack as="ul" gap="100" className="t-body-m-regular" style={{ margin: 0, paddingInlineStart: 'var(--space-500)' }}><li>First</li><li>Second</li><li>Third</li></Stack></Frame>
    </Row>
  </> });
```

### Inline
```jsx
  IFS_GALLERY.push({ name: 'Inline', figma: 'none (code-only layout primitive; Figma uses horizontal auto layout)', render: () => <>
    <Row label="gap">
      {['100', '200', 'stack', 'inset'].map(g => <Frame key={g} w="auto"><Inline gap={g}><Box>gap="{g}"</Box><Box /><Box /></Inline></Frame>)}
    </Row>
    <Row label="align">
      {['stretch', 'start', 'center', 'end', 'baseline'].map(a => <Frame key={a} w="auto"><Inline gap="200" align={a}><Box h="var(--size-56)">align="{a}"</Box><Box /></Inline></Frame>)}
    </Row>
    <Row label="justify">
      {['start', 'center', 'end', 'between'].map(j => <Frame key={j}><Inline gap="200" justify={j}><Box>{j}</Box><Box /></Inline></Frame>)}
    </Row>
    <Row label="wrap">
      <Frame><Inline gap="100" wrap>{['Reliability', 'Financial', 'Environment', 'Social', 'Governance', 'Safety'].map(t => <Chip key={t} selected={false}>{t}</Chip>)}</Inline></Frame>
    </Row>
    <Row label="toolbar">
      <Frame w="calc(var(--layout-modal-width-m) + var(--space-1100))">
        <Inline gap="200" align="center" justify="between">
          <Inline gap="100" align="center"><span className="t-label-l-medium">Investments</span><Badge>12</Badge></Inline>
          <Inline gap="200"><Button type="secondary" size="s">Export</Button><Button type="primary" size="s">Add investment</Button></Inline>
        </Inline>
      </Frame>
    </Row>
    <Row label="not a token">
      <Frame><Inline gap={12}><Box>gap={'{12}'}</Box><Box>warns, uses stack</Box></Inline></Frame>
    </Row>
  </> });
```

### NavItem
```jsx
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
```

### NavSubtitle
(from the NavItem example)
```jsx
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
```

### Tree
```jsx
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
```

### SideNav
```jsx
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
```

### Tab
(from the Tabs example)
```jsx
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
```

### Tabs
```jsx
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
```

### Crumb
(from the Breadcrumb example)
```jsx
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
```

### Breadcrumb
```jsx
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
```

### StageProgress
```jsx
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
```

### Pager
```jsx
  IFS_GALLERY.push({ name: 'Pager', figma: 'pagination-organism (3497:9660)', render: () => {
    const [p, setP] = React.useState(1);
    return <>
      <Row label="default"><Box w={356}><Pager page={p} onChange={setP} total={3} percent={Math.round((p - 1) / 3 * 100)} onShowAll={() => {}} /></Box></Row>
      <Row label="complete"><Box w={356}><Pager defaultPage={3} total={3} percent={100} complete /></Box></Row>
      <Row label="progress word"><Box w={356}><Pager total={4} percent={0} progress="resolved" onShowAll={() => {}} /></Box></Row>
    </>;
  } });
```

### CanvasColumn
(from the CanvasColumns example)
```jsx
  IFS_GALLERY.push({ name: 'CanvasColumns', figma: 'canvas-header (1440:5321), canvas-container-atom (1440:5305)', render: () => <>
    <Row label="column"><Box w={240}><CanvasColumn>Enterprise goals</CanvasColumn></Box></Row>
    <div style={{ width: 1200 }}><CanvasColumns columns={['Enterprise goals', 'Value framework', 'Strategic objectives', 'Value models', 'Measure output']} /></div>
  </> });
```

### CanvasColumns
```jsx
  IFS_GALLERY.push({ name: 'CanvasColumns', figma: 'canvas-header (1440:5321), canvas-container-atom (1440:5305)', render: () => <>
    <Row label="column"><Box w={240}><CanvasColumn>Enterprise goals</CanvasColumn></Box></Row>
    <div style={{ width: 1200 }}><CanvasColumns columns={['Enterprise goals', 'Value framework', 'Strategic objectives', 'Value models', 'Measure output']} /></div>
  </> });
```

### NavBarItem
(from the NavBar example)
```jsx
  IFS_GALLERY.push({ name: 'NavBar', figma: 'global-header (69:3736), nav-bar-page-atom (69:4012)', render: () => <>
    <Row label="page atom">
      <NavBarItem>Default</NavBarItem><NavBarItem state="hover">Hover</NavBarItem><NavBarItem state="pressed">Pressed</NavBarItem>
      <NavBarItem active>Active</NavBarItem><NavBarItem state="focus">Focus</NavBarItem><NavBarItem disabled>Disabled</NavBarItem>
    </Row>
    <div style={{ width: 1200 }}><NavBar defaultValue="value" hasNotifications user={{ initials: 'JP', name: 'J. Parker' }} /></div>
  </> });
```

### NavBar
```jsx
  IFS_GALLERY.push({ name: 'NavBar', figma: 'global-header (69:3736), nav-bar-page-atom (69:4012)', render: () => <>
    <Row label="page atom">
      <NavBarItem>Default</NavBarItem><NavBarItem state="hover">Hover</NavBarItem><NavBarItem state="pressed">Pressed</NavBarItem>
      <NavBarItem active>Active</NavBarItem><NavBarItem state="focus">Focus</NavBarItem><NavBarItem disabled>Disabled</NavBarItem>
    </Row>
    <div style={{ width: 1200 }}><NavBar defaultValue="value" hasNotifications user={{ initials: 'JP', name: 'J. Parker' }} /></div>
  </> });
```

### EntityHeader
```jsx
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
```

### PageHeader
```jsx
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
```

### AppShell
```jsx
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
```

### CompareDropdownList
```jsx
  IFS_GALLERY.push({ name: 'CompareDropdownList', figma: 'drop-down list [patterns] (52:82683)', render: () => (
    <div style={grid}>
      <Cell title="default" w={320}><CompareDropdownList inline groups={COMPARE_GROUPS} /></Cell>
      <Cell title="hover row + selected" w={320}><CompareDropdownList inline groups={COMPARE_GROUPS} value="v3" activeValue="f4" /></Cell>
    </div>
  ) });
```

### CompareDropdown
```jsx
  IFS_GALLERY.push({ name: 'CompareDropdown', figma: 'compare-dropdown [patterns] (52:82756)', render: () => {
    const [v, setV] = React.useState('best');
    return <>
      <div style={grid}>
        <Cell title="Property 1=Variant2 (filled)" w={320}><CompareDropdown groups={COMPARE_GROUPS} defaultValue="v3" /></Cell>
        <Cell title="Property 1=Variant3 (empty)" w={320}><CompareDropdown groups={COMPARE_GROUPS} /></Cell>
        <Cell title="Property 1=Default (open)" w={320} h={420}><CompareDropdown groups={COMPARE_GROUPS} defaultValue="best" state="open" /></Cell>
        <Cell title="disabled (inferred)" w={320}><CompareDropdown groups={COMPARE_GROUPS} defaultValue="v3" disabled /></Cell>
      </div>
      <Row label="live (click, ↑ ↓ Enter, ✕ clears)"><div style={{ height: 420, alignSelf: 'flex-start' }}><CompareDropdown groups={COMPARE_GROUPS} value={v} onChange={setV} /></div>
        <span className="t-body-m-regular" style={{ color: 'var(--color-text-soft)' }}>value: {String(v)}</span></Row>
    </>;
  } });
```

### CompareHeader
```jsx
  IFS_GALLERY.push({ name: 'CompareHeader', figma: 'compare-header [patterns] (52:82780)', render: () => (
    <IFS.Stack gap="400" style={{ width: 1200 }}>
      <Row label="filled"><div style={{ width: 1200 }}><CompareHeader groups={COMPARE_GROUPS} defaultValue="best" /></div></Row>
      <Row label="empty"><div style={{ width: 1200 }}><CompareHeader groups={COMPARE_GROUPS} /></div></Row>
    </IFS.Stack>
  ) });
```

### ActivityPanel
```jsx
  IFS_GALLERY.push({ name: 'ActivityPanel', figma: 'panel-organism — Activity [patterns] (52:83780)', render: () => {
    const P900 = ({ title, children }) => <Cell title={title} h={760}>{children}</Cell>;
    return <div style={grid}>
      <P900 title="Version history (default)"><ActivityPanel layout="static" defaultVersions={Q1_VERSIONS} approvals={APPROVED} /></P900>
      <P900 title="Expanded: activity log of Version 4"><ActivityPanel layout="static" defaultVersions={Q1_VERSIONS} approvals={APPROVED} defaultExpanded={['v4']} /></P900>
      <P900 title="Filtered by person: “What did A. Singh do?”"><ActivityPanel layout="static" defaultVersions={Q1_VERSIONS} approvals={APPROVED} defaultQuery="What did A. Singh do?" /></P900>
      <P900 title="Filtered by type: “Show comments only”"><ActivityPanel layout="static" defaultVersions={Q1_VERSIONS} approvals={APPROVED} defaultQuery="Show comments only" /></P900>
      <P900 title="Rename"><ActivityPanel layout="static" defaultVersions={Q1_VERSIONS} approvals={APPROVED} defaultRename={{ id: 'v3', value: 'Version 3' }} /></P900>
      <P900 title="Rename error (name exists)"><ActivityPanel layout="static" defaultVersions={Q1_VERSIONS} approvals={APPROVED} defaultRename={{ id: 'v3', value: 'Version 4', error: 'A version with this name already exists' }} /></P900>
      <P900 title="Search: no results"><ActivityPanel layout="static" defaultVersions={Q1_VERSIONS} approvals={APPROVED} defaultQuery="Pricing tariffs" /></P900>
      <P900 title="Approval chain"><ActivityPanel layout="static" defaultVersions={Q1_VERSIONS} approvals={PENDING} defaultView="approvals" /></P900>
      <P900 title="Approval chain: filtered “Show me everyone who approved”"><ActivityPanel layout="static" defaultVersions={Q1_VERSIONS} approvals={PENDING} defaultView="approvals" defaultQuery="Show me everyone who approved" /></P900>
      <P900 title="Approval chain: empty"><ActivityPanel layout="static" defaultVersions={genVersions(P.singh, 1)} approvals={[]} defaultView="approvals" /></P900>
      <P900 title="Only version history (no approval chain)"><ActivityPanel layout="static" defaultVersions={Q1_VERSIONS} /></P900>
    </div>;
  } });
```

### InvestmentValueImpact
```jsx
  IFS_GALLERY.push({ name: 'InvestmentValueImpact', figma: 'Investment-value-impact (12:121973)', render: () => (
    <Row label="default (hover a bar)"><Box w={988}><InvestmentValueImpact /></Box></Row>
  ) });
```

### TableReview
```jsx
  IFS_GALLERY.push({ name: 'TableReview', figma: 'table-review (12:122378)', render: () => <>
    <Row label="Default (Unchanged collapsed)" top><Box w={988}><TableReview rows={INVESTMENTS} defaultCollapsed={['Unchanged']} /></Box></Row>
    <Row label="Variant2 (expanded)" top><Box w={988}><TableReview rows={INVESTMENTS} /></Box></Row>
  </> });
```

### SplitButton
```jsx
  IFS_GALLERY.push({ name: 'SplitButton', figma: 'header-pattern main action [patterns] (138:291660)', render: () => (<>
    <Row label="states">
      <SplitButton onClick={() => IFS.toast({ title: 'Approve clicked' })} items={[{ label: 'Request revisions', description: 'Send it back to the author to revise.', onClick: () => IFS.toast({ title: 'Revisions requested', description: 'Sent back to Jordan Price.' }) }]}>Approve</SplitButton>
      <SplitButton disabled disabledReason={false} iconLeft="system-check" items={[{ label: 'Request revisions' }]}>Approved</SplitButton>
      <SplitButton disabled disabledReason={false} iconLeft="system-check">Revisions requested</SplitButton>
      <SplitButton type="secondary" onClick={() => {}}>Publish</SplitButton>
    </Row>
    {/* 1-S1 (owner Dec 7): Secondary = one outline and a full divider; open = the Stronger fill and the caret turned up (click the caret) */}
    <Row label="secondary with a menu · disabled">
      <SplitButton type="secondary" onClick={() => {}} items={[{ label: 'Publish and notify' }, { label: 'Schedule' }]}>Publish</SplitButton>
      <SplitButton type="secondary" disabled disabledReason={false} items={[{ label: 'Schedule' }]}>Publish</SplitButton>
    </Row>
  </>) });
```

### ReadinessEvaluation
```jsx
  IFS_GALLERY.push({ name: 'ReadinessEvaluation', figma: 'Readiness Evaluation sidebar [patterns] (138:293545)', render: () => (
    <Row label="100% / 40% (Budget envelope open)" top>
      <div style={{ height: 760, display: 'flex' }}><IFS.Panel title="Readiness evaluation"><ReadinessEvaluation summary={SUMMARY_READY} readiness={100} checks={CHECKS_READY} sections={sectionsFor(false, [])} /></IFS.Panel></div>
      <div style={{ height: 760, display: 'flex' }}><IFS.Panel title="Readiness evaluation"><ReadinessEvaluation summary={SUMMARY_BLOCKED} readiness={40} checks={CHECKS_BLOCKED} sections={sectionsFor(true, [])} defaultOpenSections={['budget']} /></IFS.Panel></div>
    </Row>
  ) });
```

### ApprovalChainPanel
(from the ApprovalChainTable example)
```jsx
  IFS_GALLERY.push({ name: 'ApprovalChainTable', figma: 'Approval chain table [patterns] (157:114778)', render: () => {
    const [chain, setChain] = useState(OWNER_CHAIN);
    return <>
      <Row label="sidebar, compact (owner; filter > 3 approvers)" top>
        <div style={{ height: 520, display: 'flex' }}><ApprovalChainPanel mode="sidebar" onExpandedChange={() => {}} onCollapsedChange={() => {}}>
          <ApprovalChainTable approvers={chain} onChange={setChain} currentUserId="jp" ownerId="jp" />
        </ApprovalChainPanel></div>
        <div style={{ position: 'relative', width: 440, height: 360 }}><ApprovalChainPanel mode="popover" onExpandedChange={() => {}} onClose={() => {}}>
          <ApprovalChainTable defaultApprovers={REVIEWER_CHAIN} currentUserId="ig" ownerId="jp" />
        </ApprovalChainPanel></div>
      </Row>
      <Row label="full (Push, Notified, replaced reviewer)" top>
        <Box w={1392}><ApprovalChainPanel mode="full" onExpandedChange={() => {}}>
          <ApprovalChainTable approvers={chain} onChange={setChain} currentUserId="jp" ownerId="jp" view="full" />
        </ApprovalChainPanel></Box>
      </Row>
    </>;
  } });
```

### ApprovalChainTable
```jsx
  IFS_GALLERY.push({ name: 'ApprovalChainTable', figma: 'Approval chain table [patterns] (157:114778)', render: () => {
    const [chain, setChain] = useState(OWNER_CHAIN);
    return <>
      <Row label="sidebar, compact (owner; filter > 3 approvers)" top>
        <div style={{ height: 520, display: 'flex' }}><ApprovalChainPanel mode="sidebar" onExpandedChange={() => {}} onCollapsedChange={() => {}}>
          <ApprovalChainTable approvers={chain} onChange={setChain} currentUserId="jp" ownerId="jp" />
        </ApprovalChainPanel></div>
        <div style={{ position: 'relative', width: 440, height: 360 }}><ApprovalChainPanel mode="popover" onExpandedChange={() => {}} onClose={() => {}}>
          <ApprovalChainTable defaultApprovers={REVIEWER_CHAIN} currentUserId="ig" ownerId="jp" />
        </ApprovalChainPanel></div>
      </Row>
      <Row label="full (Push, Notified, replaced reviewer)" top>
        <Box w={1392}><ApprovalChainPanel mode="full" onExpandedChange={() => {}}>
          <ApprovalChainTable approvers={chain} onChange={setChain} currentUserId="jp" ownerId="jp" view="full" />
        </ApprovalChainPanel></Box>
      </Row>
    </>;
  } });
```

### CollaboratorCursor
```jsx
  IFS_GALLERY.push({ name: 'CollaboratorCursor', figma: 'cursor-atom (55:1645)', render: () => <div style={{ ...canvasBg, display: 'grid', gridTemplateColumns: 'repeat(6, max-content)', gap: 'var(--space-500) var(--space-700)' }}>
    {Array.from({ length: 16 }, (_, i) => <IFS.CollaboratorCursor key={i} user={i + 1} name={`User ${i + 1}`} />)}
    <IFS.CollaboratorCursor user="cooper" />
  </div> });
```

### LiveCursors
```jsx
  IFS_GALLERY.push({ name: 'LiveCursors', figma: 'cursor-atom (55:1645) over canvas-background [patterns] (12:9653)', render: () =>
    <div style={{ ...canvasBg, height: 260, padding: 0, overflow: 'hidden' }}>
      <IFS.LiveCursors users={[{ id: 'mc', ...MARIA }, { id: 'lg', ...LARA }, { id: 'ko', ...KATARINA }, { id: 'co', name: 'Cooper', cooper: true }]} />
    </div> });
```

### CollaboratorsButton
```jsx
  IFS_GALLERY.push({ name: 'CollaboratorsButton', figma: 'header-pattern / collaboration [patterns] (I12:8475;4485:119305)', render: () => <>
    {[[1, 1, 'Owner only'], [1, 5, 'Owner + awaiting'], [3, 5, 'Some accepted'], [5, 5, 'All accepted']].map(([a, i, l]) =>
      <Row key={l} label={l}><IFS.CollaboratorsButton accepted={a} invited={i} /></Row>)}
  </> });
```

### RoleSelect
```jsx
  IFS_GALLERY.push({ name: 'RoleSelect', figma: 'single-select-atom + single-select-list-molecule [patterns] (12:8637)', render: () => <>
    <Row label="editor (click to open)"><IFS.RoleSelect defaultValue="editor" onRemove={() => {}} /></Row>
    <Row label="viewer"><IFS.RoleSelect defaultValue="viewer" onRemove={() => {}} /></Row>
    <Row label="no Remove (modal)"><IFS.RoleSelect defaultValue="editor" /></Row>
    <Row label="disabled"><IFS.RoleSelect defaultValue="editor" disabled /></Row>
  </> });
```

### CollaboratorRow
```jsx
  IFS_GALLERY.push({ name: 'CollaboratorRow', figma: 'content-card-organism top slot [patterns] (12:8519)', render: () =>
    <IFS.Stack gap="200" style={{ width: 352, padding: 'var(--space-100)', background: 'var(--color-surface-elevation-1)', borderRadius: 'var(--radius-floating)' }}>
      <IFS.CollaboratorRow person={{ ...ME, you: true }} />
      <IFS.CollaboratorRow person={joined(MARIA, true)} onOpen={() => {}} onRemove={() => {}} />
      <IFS.CollaboratorRow person={joined(LARA, false)} onOpen={() => {}} onRemove={() => {}} />
      <IFS.CollaboratorRow person={waiting(KATARINA, 2)} onOpen={() => {}} onRemove={() => {}} />
      <IFS.CollaboratorRow person={waiting(JAMES, 50)} push="available" onOpen={() => {}} onRemove={() => {}} />
      <IFS.CollaboratorRow person={waiting(JAMES, 0)} push="notified" onOpen={() => {}} onRemove={() => {}} />
      <IFS.CollaboratorRow person={JAN} onAdd={() => {}} />
      <IFS.CollaboratorRow person={ISABELLA} onAdd={() => {}} state="hover" />
    </IFS.Stack> });
```

### RoleFilter
```jsx
  IFS_GALLERY.push({ name: 'RoleFilter', figma: 'icon-button + multiple-select-list-molecule [patterns] (12:11259)', render: () => {
    const [v, setV] = React.useState([]);
    return <Row label={v.length ? v.join(', ') : 'All roles'} style={{ minHeight: 230, alignItems: 'flex-start' }}>
      <div style={{ marginInlineStart: 180 /* gallery room beside the row label (layout geometry) */ }}><IFS.RoleFilter roles={ROLES} value={v} onChange={setV} /></div></Row>;
  } });
```

### CollaboratorsPanel
```jsx
  IFS_GALLERY.push({ name: 'CollaboratorsPanel', figma: 'popover-organism Collaborators [patterns] (12:10231 / 12:10037 / 12:9653 / 12:9847)', render: () => {
    const Panel = ({ preset, q }) => { const c = useCollab(preset); return <div><div className="g-label t-body-m-regular" style={{ marginBottom: 'var(--space-200)' }}>{q ? `Search "${q}"` : PRESETS[preset].label}</div>
      <IFS.CollaboratorsPanel inline controller={c} defaultQuery={q} onInvite={() => {}} onOpen={() => {}} onRemove={() => {}} onPush={p => c.push(p.id)} /></div>; };
    return <IFS.Inline gap="600" align="start" wrap>
      <Panel preset="owner" /><Panel preset="pending" /><Panel preset="partial" /><Panel preset="complete" />
      <Panel preset="partial" q="Ja" /><Panel preset="partial" q="Hafs" />
    </IFS.Inline>;
  } });
```

### InviteCollaboratorModal
```jsx
  IFS_GALLERY.push({ name: 'InviteCollaboratorModal', figma: 'modal-organism Add Collaborator [patterns] (12:11386 / 12:9330)', render: () =>
    <IFS.Inline gap="600" align="start" wrap>
      <IFS.InviteCollaboratorModal inline open person={DIRECTORY[0]} defaultBrief={BRIEF()} onCancel={() => {}} onSubmit={() => {}} />
      <IFS.InviteCollaboratorModal inline open mode="edit" person={JAMES} defaultBrief={BRIEF()} onCancel={() => {}} onSubmit={() => {}} />
    </IFS.Inline> });
```

### RemoveCollaboratorModal
```jsx
  IFS_GALLERY.push({ name: 'RemoveCollaboratorModal', figma: 'modal-organism Remove this collaborator? [patterns] (12:12281)', render: () =>
    <IFS.RemoveCollaboratorModal inline open person={waiting(JAMES, 2)} body="They lose access to this framework." onCancel={() => {}} onConfirm={() => {}} /> });

  /* ---------------- pattern screens ---------------- */
  const shell = { position: 'relative', width: 1440, height: 900, display: 'grid', gridTemplateRows: '48px 1fr', overflow: 'hidden',
    background: 'var(--color-surface-canvas)', border: '1px solid var(--color-border-soft)', boxSizing: 'content-box' };
  const NODES = [['enterprise-goal', 'Enterprise goals', 5], ['value-framework', 'Value Framework v12'], ['strategic-objective', 'Strategic objectives', 5], ['value-model', 'Value models', 7], ['measure', 'Measures', 29]];
  const COLS = ['Enterprise goals', 'Value framework', 'Strategic objectives', 'Value models', 'Measure output'];

  function FrameworkScreen({ c, panelOpen, onPanelOpen, cursors }) {
    const online = c.members.filter(p => p.online && p.status !== 'owner');
    return (
      <div style={shell} aria-label="Draft framework with collaborators">
        <IFS.NavBar defaultValue="value" hasNotifications user={{ initials: 'JP', name: 'Jordan P.' }} />
        <div style={{ display: 'grid', gridTemplateColumns: '48px 1fr', minHeight: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 'var(--space-400)', boxShadow: 'inset calc(-1 * var(--border-width-default)) 0 0 var(--color-border-soft)' }}><IFS.ArrowButton label="Open navigation" /></div>
          <div style={{ display: 'grid', gridTemplateRows: 'auto auto 1fr 40px', minHeight: 0, minWidth: 0 }}>
            <div style={{ position: 'relative', zIndex: 9 }}>
              <IFS.EntityHeader title="Q1 2027 Strategy Framework" onBack={() => {}} backLabel="Back to Value frameworks" onTitleMenu={() => {}}
                status={<IFS.Indicator type="gray" size="xs">Draft</IFS.Indicator>}
                views={<IFS.SegmentedControl size="s" defaultValue="map" aria-label="View" options={[{ value: 'grid', iconLeft: 'overview', ariaLabel: 'Overview' }, { value: 'map', iconLeft: 'node-map', ariaLabel: 'Node map' }, { value: 'flow', iconLeft: 'capital-flow', ariaLabel: 'Capital flow' }]} />}
                actions={<IFS.Inline as="span" gap="100" align="center">
                  <IFS.CollaboratorsMenu controller={c} open={panelOpen} onOpenChange={onPanelOpen} />
                  <IFS.CommentButton />
                  <span style={{ width: 'var(--border-width-default)', height: 'var(--size-24)', margin: '0 var(--space-200)', background: 'var(--color-border-soft)' }} aria-hidden="true" />
                  <IFS.Button type="primary" size="s">Review</IFS.Button>
                </IFS.Inline>} />
              <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 512 }}>
                <IFS.StageProgress steps={[{ label: 'Input' }, { label: 'Shape' }, { label: 'Review' }, { label: 'Approve' }]} current={1} /></div>
            </div>
            <div style={{ isolation: 'isolate' }}><IFS.CanvasColumns columns={COLS} /></div>
            <div style={{ position: 'relative', minHeight: 0, isolation: 'isolate' }}>
              <IFS.CanvasBackground style={{ position: 'absolute', inset: 0 }}
                overlay={<>
                  <div style={{ position: 'absolute', insetInlineStart: 14, bottom: 14, zIndex: 3 }}><IFS.ValueMapButton type="shape" /></div>
                  {cursors && <IFS.LiveCursors users={online} />}
                </>}>
                {NODES.map(([t, title, n], i) => <div key={t} style={{ position: 'absolute', left: 140 + i * 240, top: 360 }}><IFS.NodeCard type={t} title={title} counter={n} /></div>)}
              </IFS.CanvasBackground>
            </div>
            <IFS.ContextBar style={{ position: 'relative' }} documents={{ label: '3 documents', icon: 'system-file' }} onUpload={() => {}}
              prompts={['Walk me through this framework', 'What hasn’t been updated in a while?']} />
          </div>
        </div>
      </div>
    );
  }
```

### CommentPin
```jsx
  IFS_GALLERY.push({ name: 'CommentPin', figma: 'comment-pin-organism (260:47160)', render: () => <IFS.Stack gap="400" style={canvasBg}>
    {['unread', 'read', 'cooper'].map(t => (
      <Row key={t} label={`Type=${t}`} style={{ alignItems: 'flex-end', gap: 'var(--space-700)', minHeight: 200 }}>
        <CommentPin type={t} avatars={t === 'cooper' ? [{ type: 'cooper' }, UN] : [UN]} />
        <CommentPin type={t} avatars={t === 'cooper' ? [{ type: 'cooper' }, { type: 'inactive', initials: '' }, UN] : [UN, { type: 'inactive', initials: '' }, UN2]} />
        <CommentPin type={t} count={5} />
        <CommentPin type={t} state="hover" avatars={t === 'cooper' ? [{ type: 'cooper' }, UN] : [UN, UN2]} preview={preview} />
      </Row>
    ))}
    <Row label="interactive (hover = preview)"><CommentPin avatars={[P['Lara Green'].avatar]} preview={{ name: 'Lara Green', time: '1d ago', text: 'Should we include additional environmental objectives?' }} onClick={() => IFS.toast({ title: 'Pin clicked: opens the thread' })} /></Row>
  </IFS.Stack> });
```

### CommentDrawerCard
```jsx
  IFS_GALLERY.push({ name: 'CommentDrawerCard', figma: 'comment-drawer-card (1231:170874)', render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 380px)', gap: 'var(--space-400)', background: 'var(--color-surface-canvas)', padding: 'var(--space-400)', borderRadius: 'var(--radius-floating)' }}>
      {['default', 'hover', 'selected', 'focus'].map(s => ['read', 'new', 'cooper', 'resolved'].map(t => (
        <div key={`${s}${t}`}>
          <div className="t-body-m-regular" style={{ color: 'var(--color-text-softer)', marginBottom: 'var(--space-100)' }}>Type={t}, State={s}</div>
          <CommentDrawerCard type={t} state={s === 'default' ? undefined : s} number="{number}" place="{screen}" name="{Name}" time="{time ago}"
            avatar={{ initials: 'UN', type: 'yellow' }} avatars={t === 'cooper' ? [{ type: 'cooper' }] : []} actionRequired={t !== 'resolved'}
            onResolve={() => {}} menu={[...(t === 'resolved' ? [{ label: 'Unresolve', icon: 'arrow-back-up' }] : []), { copy: true }]}>
            There are people within organizations that have a say in the results of scenarios but are not Copperleaf users.
          </CommentDrawerCard>
        </div>
      )))}
    </div>
  ) });
```

### CommentCallout
```jsx
  IFS_GALLERY.push({ name: 'CommentCallout', figma: 'commentModal in Comment open / Resolved thread actions [patterns] (12:34876, 12:44840)', render: () => {
    const [a, setA] = React.useState(THREADS[1]);
    const [b, setB] = React.useState({ ...THREADS[11] });
    return <IFS.Inline gap="600" align="start" style={{ minHeight: 420 }}>
      <CommentCallout thread={a} currentUser={ME} people={PEOPLE} onCommentsChange={cm => setA({ ...a, comments: cm })}
        onResolve={() => setA({ ...a, resolved: true })} onUnresolve={() => setA({ ...a, resolved: false })} onClose={() => {}} />
      <CommentCallout thread={b} currentUser={ME} people={PEOPLE} onCommentsChange={cm => setB({ ...b, comments: cm })}
        onResolve={() => setB({ ...b, resolved: true })} onUnresolve={() => setB({ ...b, resolved: false })} onClose={() => {}} />
      <CommentCallout thread={THREADS[0]} currentUser={ME} people={PEOPLE} cooperSuggestion={{ label: 'Shape with Cooper' }} onClose={() => {}} />
    </IFS.Inline>;
  } });
```

### ChatHeader
```jsx
  IFS_GALLERY.push({ name: 'ChatHeader', figma: 'chat-header-molecule "chat header" [patterns] (12:263805)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="Full panel · New chat" w={450}><div className="ifs-cooper-surface"><ChatHeader size="full" newChat /></div></Cap>
    <Cap title="Full panel · existing chat (more ⋯)" w={450}><div className="ifs-cooper-surface"><ChatHeader size="full" title="Current strategy overview" historyOpen /></div></Cap>
    <Cap title="Compact · New chat" w={320}><div className="ifs-cooper-surface"><ChatHeader size="compact" newChat /></div></Cap>
    <Cap title="Compact · long name" w={320}><div className="ifs-cooper-surface"><ChatHeader size="compact" title="Current strategy overview for the board" /></div></Cap>
  </IFS.Inline> });
```

### UserMessage
```jsx
  IFS_GALLERY.push({ name: 'UserMessage', figma: 'user-message-molecule "user-message-bubble" [patterns] (12:263541)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="Size=Inline" w={426}><UserMessage>Strategic priorities</UserMessage></Cap>
    <Cap title="Size=>1" w={426}><UserMessage>{Q}</UserMessage></Cap>
    <Cap title="Hover (copy · edit)" w={426}><UserMessage state="hover" onEdit={() => {}}>{Q}</UserMessage></Cap>
    <Cap title="Editing" w={426}><UserMessage defaultEditing onEdit={() => {}}>{Q}</UserMessage></Cap>
  </IFS.Inline> });
```

### Attachment
```jsx
  IFS_GALLERY.push({ name: 'Attachment', figma: 'attachments [patterns] (16:18042)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Attachment name="Board directive.pdf" meta="PDF · 240 KB" onRemove={() => {}} /><Attachment name="Q1 capex plan with a very long file name.xlsx" meta="XLSX · 1 MB" onRemove={() => {}} />
  </IFS.Inline> });
```

### TextMessageInput
```jsx
  IFS_GALLERY.push({ name: 'TextMessageInput', figma: 'text-message-input-molecule [patterns] (67:120307)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="State=Default" w={426}><TextMessageInput /></Cap>
    <Cap title="State=Typing (interactive)" w={426}><TextMessageInput defaultValue="Show me transformer" /></Cap>
    <Cap title="State=Typing multi-line" w={426}><TextMessageInput defaultValue="Show me transformer T-902 on the map, the one that had the oil leak last quarter" /></Cap>
    <Cap title="State=Analyzing (Stop)" w={426}><TextMessageInput analyzing /></Cap>
    <Cap title="With attachments" w={426}><TextMessageInput defaultValue="Summarise these" attachments={[{ id: 'a', name: 'Board directive.pdf', meta: 'PDF · 240 KB' }, { id: 'b', name: 'Q1 capex plan.xlsx', meta: 'XLSX · 1 MB' }]} onRemoveAttachment={() => {}} /></Cap>
  </IFS.Inline> });
```

### VoiceMessageInput
```jsx
  IFS_GALLERY.push({ name: 'VoiceMessageInput', figma: 'voice-message-input-molecule [patterns] (67:107207)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="State=Default" w={320}><VoiceMessageInput /></Cap>
    <Cap title="State=Speaking" w={320}><VoiceMessageInput state="speaking" /></Cap>
    <Cap title="State=Analyzing" w={320}><VoiceMessageInput state="analyzing" /></Cap>
  </IFS.Inline> });
```

### SpeakingControl
```jsx
  IFS_GALLERY.push({ name: 'SpeakingControl', figma: 'speaking-control-molecule [patterns] (67:108505)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="Speaking"><SpeakingControl /></Cap><Cap title="Paused"><SpeakingControl defaultSpeaking={false} /></Cap>
  </IFS.Inline> });
```

### ChatCard
```jsx
  IFS_GALLERY.push({ name: 'ChatCard', figma: 'chat-card-molecule [patterns] (67:120468)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="Type=Scenario" w={426}><ChatCard title="West District Feeder - Balanced" badges={['T-902', 'T-887']} meta={['$3.2M', '2yr', 'saved 3:44 AM']} /></Cap>
    <Cap title="Scenario · show-receipt · clickable" w={426}><ChatCard title="Harbor Substation upgrade" receipt="Receipt #438" badges={['Sub-H']} meta={['$4.8M', '3yr', 'saved 1:40 AM']} onClick={() => {}} /></Cap>
    <Cap title="Type=Metric" w={211}><ChatCard type="metric" category="Risk reduction" value="28–35%" /></Cap>
  </IFS.Inline> });
```

### ChatLink
```jsx
  IFS_GALLERY.push({ name: 'ChatLink', figma: 'chat-link-molecule "chat-link-item" [patterns] (12:265109)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="follow-up · Default / Hover" w={426}><div><ChatLink>What decisions are waiting?</ChatLink><ChatLink state="hover">Show agent conflict</ChatLink></div></Cap>
    <Cap title="source" w={426}><div><ChatLink type="source" number={1}>Q1 2026 Strategy Framework: coverage report</ChatLink><ChatLink type="source" number={2}>Asset health telemetry, last 12 months</ChatLink></div></Cap>
  </IFS.Inline> });
```

### CooperProgress
(from the CooperMessage example)
```jsx
  IFS_GALLERY.push({ name: 'CooperMessage', figma: 'Cooper Message content — anatomy & states [patterns] (67:134213)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="Analysing (Step n of total)" w={426}><CooperProgress step={step.n} total={step.total} label={step.label} /></Cap>
    <Cap title="Streaming" w={426}><CooperMessage status="streaming" text={answerText} streamed={120} /></Cap>
    <Cap title="Stopped while analysing → Try again" w={426}><CooperMessage status="stopped" step={step} onRetry={() => {}} /></Cap>
    <Cap title="Stopped while streaming → Regenerate" w={426}><CooperMessage status="stopped" text={answerText} streamed={120} onRegenerate={() => {}} /></Cap>
    <Cap title="Didn’t reply (error)" w={426}><CooperMessage status="error" onRetry={() => {}} /></Cap>
    <Cap title="Network error" w={426}><CooperMessage status="offline" onRetry={() => {}} /></Cap>
    <Cap title="Answered — full anatomy" w={426}><CooperMessage {...answer} sources={[{ label: 'Q1 2026 Strategy Framework: coverage report' }]} /></Cap>
    <Cap title="Answer with clarifying options (follow-ups hidden)" w={426}><CooperMessage status="answered" text="I need a little more context. Which would you like to start with?" followUps={followUps}
      options={{ title: 'Let’s build your priorities together', intro: 'I’ll suggest a few options that are common for enterprises like yours. Select one or type another in your message:', items: ['Grow recurring revenue', 'Improve operating margin', 'Deepen customer retention'] }} /></Cap>
  </IFS.Inline> });
```

### CooperMessage
```jsx
  IFS_GALLERY.push({ name: 'CooperMessage', figma: 'Cooper Message content — anatomy & states [patterns] (67:134213)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="Analysing (Step n of total)" w={426}><CooperProgress step={step.n} total={step.total} label={step.label} /></Cap>
    <Cap title="Streaming" w={426}><CooperMessage status="streaming" text={answerText} streamed={120} /></Cap>
    <Cap title="Stopped while analysing → Try again" w={426}><CooperMessage status="stopped" step={step} onRetry={() => {}} /></Cap>
    <Cap title="Stopped while streaming → Regenerate" w={426}><CooperMessage status="stopped" text={answerText} streamed={120} onRegenerate={() => {}} /></Cap>
    <Cap title="Didn’t reply (error)" w={426}><CooperMessage status="error" onRetry={() => {}} /></Cap>
    <Cap title="Network error" w={426}><CooperMessage status="offline" onRetry={() => {}} /></Cap>
    <Cap title="Answered — full anatomy" w={426}><CooperMessage {...answer} sources={[{ label: 'Q1 2026 Strategy Framework: coverage report' }]} /></Cap>
    <Cap title="Answer with clarifying options (follow-ups hidden)" w={426}><CooperMessage status="answered" text="I need a little more context. Which would you like to start with?" followUps={followUps}
      options={{ title: 'Let’s build your priorities together', intro: 'I’ll suggest a few options that are common for enterprises like yours. Select one or type another in your message:', items: ['Grow recurring revenue', 'Improve operating margin', 'Deepen customer retention'] }} /></Cap>
  </IFS.Inline> });
```

### ChatCollapsedBar
```jsx
  IFS_GALLERY.push({ name: 'ChatCollapsedBar', figma: 'chat-collapsed-bar-organism "chat-inline-quick-mode" [patterns] (12:263488)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="Type=Voice · Default (opens by default)" w={320}><ChatCollapsedBar type="voice" /></Cap>
    <Cap title="Voice · Hover (expand control)" w={320}><ChatCollapsedBar type="voice" state="hover" onExpand={() => {}} /></Cap>
    <Cap title="Voice · Speaking" w={320}><ChatCollapsedBar type="voice" speech="Show me" /></Cap>
    <Cap title="Voice · Speaking multi-line" w={320}><ChatCollapsedBar type="voice" speech="Show me transformer T-902 on the map, the one that had the oil leak" /></Cap>
    <Cap title="Type=Text · Default" w={320}><ChatCollapsedBar type="text" /></Cap>
    <Cap title="Text · Typing (interactive)" w={320}><ChatCollapsedBar type="text" defaultValue="Show me" onExpand={() => {}} /></Cap>
    <Cap title="Text · Typing multi-line" w={320}><ChatCollapsedBar type="text" defaultValue="Can you give me a quick overview of our current Strategy Framework? How" /></Cap>
    <Cap title="Type=FAB button" w={320}><ChatCollapsedBar type="fab" /></Cap>
  </IFS.Inline> });
```

### ChatCompactPanel
```jsx
  IFS_GALLERY.push({ name: 'ChatCompactPanel', figma: 'chat-compact-panel-organism "floating-window" [patterns] (12:263560)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="Text · Default"><ChatCompactPanel type="text" newChat /></Cap>
    <Cap title="Voice · Speaking"><ChatCompactPanel type="voice" newChat speech="Can you give me" /></Cap>
    <Cap title="Text · Analyzing"><ChatCompactPanel type="text" newChat analyzing><UserMessage>{Q}</UserMessage><CooperProgress step={step.n} total={step.total} label={step.label} /></ChatCompactPanel></Cap>
    <Cap title="Voice · Interrupted"><ChatCompactPanel type="voice" newChat><UserMessage>{Q}</UserMessage><CooperMessage status="stopped" onRetry={() => {}} /></ChatCompactPanel></Cap>
    <Cap title="Text · Answered"><ChatCompactPanel type="text" title="Current strategy overview"><UserMessage>{Q}</UserMessage><CooperMessage {...answer} /></ChatCompactPanel></Cap>
    <Cap title="Text · Drop file"><ChatCompactPanel type="text" newChat dropping /></Cap>
  </IFS.Inline> });
```

### ChatFullPanel
```jsx
  IFS_GALLERY.push({ name: 'ChatFullPanel', figma: 'chat-full-panel-organism [patterns] (67:120161)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="Text · Default (show-chips)"><ChatFullPanel type="text" newChat prompts={prompts} /></Cap>
    <Cap title="Text · Analyzing"><ChatFullPanel type="text" newChat analyzing><UserMessage>{Q}</UserMessage><CooperProgress step={step.n} total={step.total} label={step.label} /></ChatFullPanel></Cap>
    <Cap title="Text · Answered"><ChatFullPanel type="text" title="Current strategy overview"><UserMessage>{Q}</UserMessage><CooperMessage {...answer} /></ChatFullPanel></Cap>
    <Cap title="Voice · Answered"><ChatFullPanel type="voice" title="Current strategy overview"><UserMessage>{Q}</UserMessage><CooperMessage {...answer} /></ChatFullPanel></Cap>
  </IFS.Inline> });
```

### FolderItem
```jsx
  IFS_GALLERY.push({ name: 'FolderItem', figma: 'folder-item [patterns] (12:264108)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="Default · Hover · Active" w={231}><div className="ifs-history__list"><FolderItem count={3}>Strategy</FolderItem><FolderItem state="hover" onMore={() => {}} count={3}>Harbor Substation</FolderItem><FolderItem active count={2}>Risk Analysis</FolderItem></div></Cap>
    <Cap title="Select active · Selected" w={231}><div className="ifs-history__list"><FolderItem selectable>Strategy</FolderItem><FolderItem selectable selected>Risk Analysis</FolderItem></div></Cap>
    <Cap title="Rename" w={231}><FolderItem renaming>Strategy</FolderItem></Cap>
    <Cap title="Smart folders" w={231}><div className="ifs-history__list"><FolderItem icon="system-clock-time" count={3}>Reminders</FolderItem><FolderItem icon="cooper-system-icon" iconVariant="Default" count={2}>Recommendations</FolderItem><FolderItem icon="system-trash-delete" count={2}>Trash</FolderItem></div></Cap>
  </IFS.Inline> });
```

### SectionHeader
```jsx
  IFS_GALLERY.push({ name: 'SectionHeader', figma: 'section-header [patterns] (12:264342)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="default" w={239}><SectionHeader heading="Chats" count={35} /></Cap>
    <Cap title="hover (actions)" w={239}><SectionHeader heading="Folders" count={5} icon="chat-folder" state="hover" actions={[{ icon: 'chat-folder-add', label: 'Create folder' }, { icon: 'system-dots-horizont', label: 'More' }]} /></Cap>
  </IFS.Inline> });
```

### ChatHistoryCard
```jsx
  IFS_GALLERY.push({ name: 'ChatHistoryCard', figma: 'chat-history-card [patterns] (12:264367)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="default · hover · active" w={234}><div className="ifs-history__list"><ChatHistoryCard title="Network capacity review" time="3d ago" /><ChatHistoryCard title="Power line risk assessment" time="6h ago" state="hover" onMore={() => {}} /><ChatHistoryCard title="Current strategy overview" time="Now" active /></div></Cap>
    <Cap title="pinned · select · selected" w={234}><div className="ifs-history__list"><ChatHistoryCard title="Board prep notes" time="Mar 2" pinned /><ChatHistoryCard title="Outage history analysis" time="Mar 26" selectable /><ChatHistoryCard title="System performance review" time="Mar 20" selectable selected /></div></Cap>
    <Cap title="rename" w={234}><ChatHistoryCard title="Network capacity review" renaming /></Cap>
  </IFS.Inline> });
```

### SearchChatHistoryCard
```jsx
  IFS_GALLERY.push({ name: 'SearchChatHistoryCard', figma: 'search-chat-history-card [patterns] (67:120339)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="default · current chat · hover" w={360}><div><SearchChatHistoryCard title="Power line risk assessment" query="Risk" time="6h ago" /><SearchChatHistoryCard title="Risk Analysis" query="Risk" time="Now" currentChat /><SearchChatHistoryCard title="Power line risk evaluation" query="Risk" time="1d ago" state="hover" /></div></Cap>
  </IFS.Inline> });
```

### ChatReminderCard
```jsx
  IFS_GALLERY.push({ name: 'ChatReminderCard', figma: 'chat-reminder-card [patterns] (12:265339)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="Default · active · hover" w={234}><div className="ifs-history__list">
      <ChatReminderCard title="Inspect corrosion on TL-107 joint" badge="In 12 days" due="May 14" />
      <ChatReminderCard title="Check thermal status of T-902" badge="In 4 days" due="May 2" active />
      <ChatReminderCard title="Check for leaks on T-491 valve" badge="In 3 days" due="Apr 29" state="hover" onMore={() => {}} />
    </div></Cap>
  </IFS.Inline> });
```

### HistoryPanel
```jsx
  IFS_GALLERY.push({ name: 'HistoryPanel', figma: 'history-panel-molecule "chat history" [patterns] (12:264137)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="Default"><div className="ifs-cooper-surface" style={{ height: 725, borderRadius: 'var(--radius-floating-l)' }}><HistoryPanel chats={liveChats.filter(c => !c.smart)} folders={folders} smart={{ reminders: 3, recommendations: 2, trash: 2 }} activeChatId="c1" onCollapse={() => {}} onChatMore={() => {}} onFolderMore={() => {}} onFoldersMore={() => {}} onChatsMore={() => {}} /></div></Cap>
    <Cap title="Select (chats)"><div className="ifs-cooper-surface" style={{ height: 725, borderRadius: 'var(--radius-floating-l)' }}><HistoryPanel chats={liveChats.filter(c => !c.smart)} folders={folders.slice(0, 2)} smart={{ reminders: 3, recommendations: 2, trash: 2 }} selecting="chats" selected={['c4', 'c6']}
      footer={<div className="ifs-history__bar"><div className="ifs-history__bar-buttons"><IFS.Button iconLeft="chat-folder-move">Move</IFS.Button><IFS.Button iconLeft="system-trash-delete">Delete</IFS.Button></div><div className="ifs-history__bar-count">Selected <IFS.Counter>2</IFS.Counter></div></div>} /></div></Cap>
    <Cap title="empty"><div className="ifs-cooper-surface" style={{ height: 725, borderRadius: 'var(--radius-floating-l)' }}><HistoryPanel /></div></Cap>
  </IFS.Inline> });
```

### FolderContent
```jsx
  IFS_GALLERY.push({ name: 'FolderContent', figma: 'folder content [patterns] (12:264418)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="type=reminders"><div className="ifs-cooper-surface" style={{ height: 480, borderRadius: 'var(--radius-floating-l)' }}><FolderContent type="reminders" title="Reminders" onCollapse={() => {}}>
      {chats.filter(c => c.smart === 'reminders').map((c, i) => <ChatReminderCard key={c.id} title={c.title} badge={c.badge} due={c.due} active={i === 0} />)}</FolderContent></div></Cap>
    <Cap title="type=insight (Recommendations)"><div className="ifs-cooper-surface" style={{ height: 480, borderRadius: 'var(--radius-floating-l)' }}><FolderContent type="insight" title="Recommendations">
      {chats.filter(c => c.smart === 'recommendations').map(c => <ChatHistoryCard key={c.id} title={c.title} time={c.time} />)}</FolderContent></div></Cap>
    <Cap title="type=trash"><div className="ifs-cooper-surface" style={{ height: 480, borderRadius: 'var(--radius-floating-l)' }}><FolderContent type="trash" title="Trash">
      {chats.filter(c => c.trashed).map(c => <ChatHistoryCard key={c.id} title={c.title} time={c.time} />)}</FolderContent></div></Cap>
    <Cap title="type=general (empty)"><div className="ifs-cooper-surface" style={{ height: 480, borderRadius: 'var(--radius-floating-l)' }}><FolderContent title="Board prep" onBack={() => {}} onMore={() => {}} empty="No chats in this folder yet" /></div></Cap>
  </IFS.Inline> });
```

### ConfirmDeleteCard
```jsx
  IFS_GALLERY.push({ name: 'ConfirmDeleteCard', figma: 'confirm-delete-card-molecule [patterns] (67:129201)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="in Delete modal" w={414}><div className="ifs-confirm-list"><ConfirmDeleteCard onRemove={() => {}}>Saved scenarios review</ConfirmDeleteCard><ConfirmDeleteCard icon="chat-folder" onRemove={() => {}}>Risk Analysis</ConfirmDeleteCard></div></Cap>
  </IFS.Inline> });
```

### HistorySearch
```jsx
  IFS_GALLERY.push({ name: 'HistorySearch', figma: 'History- search [patterns] (67:125529)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <HistorySearch chats={liveChats} defaultQuery="Risk" activeChatId="c1" onClose={() => {}} />
  </IFS.Inline> });
```

### AgentWindow
```jsx
  IFS_GALLERY.push({ name: 'AgentWindow', figma: 'agent-window-organism [patterns] (12:264637)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="View=Expanded · list"><AgentWindow text="I’ve found 4 recommendations that could meaningfully improve how investments are evaluated, prioritized, and aligned with organizational goals."
      onAsk={() => {}} onClose={() => {}} tertiaryAction={{ label: 'Decline all' }} secondaryAction={{ label: 'Shape' }}>
      {['Strategic objectives', 'Measures', 'Value models'].map(g => <RecommendationGroup key={g} title={g}>{recs.filter(r => r.group === g).map((r, i) => <RecommendationItem key={r.id} {...r} defaultExpanded={g === 'Strategic objectives'} action={{ label: 'Explore' }} />)}</RecommendationGroup>)}
    </AgentWindow></Cap>
    <Cap title="Shape mode · one recommendation"><AgentWindow onAsk={() => {}} onClose={() => {}}><RecommendationDetail {...recs[0]} onBack={() => {}} /></AgentWindow></Cap>
    <Cap title="Applying"><AgentWindow onAsk={() => {}} onClose={() => {}} text="Applying to framework structure…" /></Cap>
    <Cap title="View=Collapsed · Speaking=False"><AgentWindow defaultView="collapsed" defaultSpeaking={false} onAsk={() => {}} onClose={() => {}} text="x" /></Cap>
  </IFS.Inline> });

  /* ================================================================ pattern screens */
```

### RecommendationGroup
(from the AgentWindow example)
```jsx
  IFS_GALLERY.push({ name: 'AgentWindow', figma: 'agent-window-organism [patterns] (12:264637)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="View=Expanded · list"><AgentWindow text="I’ve found 4 recommendations that could meaningfully improve how investments are evaluated, prioritized, and aligned with organizational goals."
      onAsk={() => {}} onClose={() => {}} tertiaryAction={{ label: 'Decline all' }} secondaryAction={{ label: 'Shape' }}>
      {['Strategic objectives', 'Measures', 'Value models'].map(g => <RecommendationGroup key={g} title={g}>{recs.filter(r => r.group === g).map((r, i) => <RecommendationItem key={r.id} {...r} defaultExpanded={g === 'Strategic objectives'} action={{ label: 'Explore' }} />)}</RecommendationGroup>)}
    </AgentWindow></Cap>
    <Cap title="Shape mode · one recommendation"><AgentWindow onAsk={() => {}} onClose={() => {}}><RecommendationDetail {...recs[0]} onBack={() => {}} /></AgentWindow></Cap>
    <Cap title="Applying"><AgentWindow onAsk={() => {}} onClose={() => {}} text="Applying to framework structure…" /></Cap>
    <Cap title="View=Collapsed · Speaking=False"><AgentWindow defaultView="collapsed" defaultSpeaking={false} onAsk={() => {}} onClose={() => {}} text="x" /></Cap>
  </IFS.Inline> });

  /* ================================================================ pattern screens */
```

### RecommendationItem
(from the AgentWindow example)
```jsx
  IFS_GALLERY.push({ name: 'AgentWindow', figma: 'agent-window-organism [patterns] (12:264637)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="View=Expanded · list"><AgentWindow text="I’ve found 4 recommendations that could meaningfully improve how investments are evaluated, prioritized, and aligned with organizational goals."
      onAsk={() => {}} onClose={() => {}} tertiaryAction={{ label: 'Decline all' }} secondaryAction={{ label: 'Shape' }}>
      {['Strategic objectives', 'Measures', 'Value models'].map(g => <RecommendationGroup key={g} title={g}>{recs.filter(r => r.group === g).map((r, i) => <RecommendationItem key={r.id} {...r} defaultExpanded={g === 'Strategic objectives'} action={{ label: 'Explore' }} />)}</RecommendationGroup>)}
    </AgentWindow></Cap>
    <Cap title="Shape mode · one recommendation"><AgentWindow onAsk={() => {}} onClose={() => {}}><RecommendationDetail {...recs[0]} onBack={() => {}} /></AgentWindow></Cap>
    <Cap title="Applying"><AgentWindow onAsk={() => {}} onClose={() => {}} text="Applying to framework structure…" /></Cap>
    <Cap title="View=Collapsed · Speaking=False"><AgentWindow defaultView="collapsed" defaultSpeaking={false} onAsk={() => {}} onClose={() => {}} text="x" /></Cap>
  </IFS.Inline> });

  /* ================================================================ pattern screens */
```

### RecommendationDetail
(from the AgentWindow example)
```jsx
  IFS_GALLERY.push({ name: 'AgentWindow', figma: 'agent-window-organism [patterns] (12:264637)', render: () => <IFS.Inline gap="600" align="start" wrap style={stage}>
    <Cap title="View=Expanded · list"><AgentWindow text="I’ve found 4 recommendations that could meaningfully improve how investments are evaluated, prioritized, and aligned with organizational goals."
      onAsk={() => {}} onClose={() => {}} tertiaryAction={{ label: 'Decline all' }} secondaryAction={{ label: 'Shape' }}>
      {['Strategic objectives', 'Measures', 'Value models'].map(g => <RecommendationGroup key={g} title={g}>{recs.filter(r => r.group === g).map((r, i) => <RecommendationItem key={r.id} {...r} defaultExpanded={g === 'Strategic objectives'} action={{ label: 'Explore' }} />)}</RecommendationGroup>)}
    </AgentWindow></Cap>
    <Cap title="Shape mode · one recommendation"><AgentWindow onAsk={() => {}} onClose={() => {}}><RecommendationDetail {...recs[0]} onBack={() => {}} /></AgentWindow></Cap>
    <Cap title="Applying"><AgentWindow onAsk={() => {}} onClose={() => {}} text="Applying to framework structure…" /></Cap>
    <Cap title="View=Collapsed · Speaking=False"><AgentWindow defaultView="collapsed" defaultSpeaking={false} onAsk={() => {}} onClose={() => {}} text="x" /></Cap>
  </IFS.Inline> });

  /* ================================================================ pattern screens */
```

### MapPinDot
```jsx
  IFS_GALLERY.push({ name: 'MapPinDot', figma: 'map-pin-dot (d2686af3) [patterns] (12:107153)', render: () => <IFS.Stack gap="100" style={mapBg}>
    {['danger', 'warning', 'neutral'].map(st => <React.Fragment key={st}>
      {[['out-of-hover', 'out of hover'], [undefined, 'default'], ['highlight', 'higlight=yes'], ['selected', 'selected']].map(([s, l]) => (
        (s === 'highlight' && st === 'neutral') ? null :
        <Row key={l} label={`${st} · ${l}`} style={{ gap: 'var(--space-700)', minHeight: 56 }}>
          {['l', 'm'].map(z => <MapPinDot key={z} size={z} status={st} highlight={s === 'highlight'} state={s === 'highlight' ? undefined : s} />)}
          <MapPinDot size="m" type="icon" status={st} highlight={s === 'highlight'} state={s === 'highlight' ? undefined : s} />
          {['s', 'xs'].map(z => <MapPinDot key={z} size={z} status={st} highlight={s === 'highlight' && z === 's'} state={s === 'highlight' ? undefined : s} />)}
        </Row>
      ))}
    </React.Fragment>)}
    <Row label="interactive"><MapPinDot counter="12" label="12 faults" /><MapPinDot size="s" status="warning" label="Warning" /></Row>
  </IFS.Stack> });
```

### MapPinDefect
```jsx
  IFS_GALLERY.push({ name: 'MapPinDefect', figma: 'map-pin-defect (91cf9e42) [patterns] (12:106855)', render: () => <IFS.Stack gap="100" style={mapBg}>
    {['confirmed', 'unconfirmed', 'monitoring'].map(s => (
      <Row key={s} label={s} style={{ gap: 'var(--space-600)' }}>{['cyclone', 'flood', 'heat', 'storm'].map(t => <MapPinDefect key={t} type={t} state={s} />)}</Row>
    ))}
  </IFS.Stack> });
```

### MapPinFlow
```jsx
  IFS_GALLERY.push({ name: 'MapPinFlow', figma: 'Electric Flow Direction Indicator (a6c2010c) [patterns] (12:107306)', render: () => <IFS.Stack gap="100" style={mapBg}>
    <Row label="type" style={{ gap: 'var(--space-600)' }}><MapPinFlow /><MapPinFlow type="error" /></Row>
    <Row label="rotate" style={{ gap: 'var(--space-600)' }}>{[0, 90, 169, 180, -63].map(r => <MapPinFlow key={r} type="error" rotate={r} />)}</Row>
  </IFS.Stack> });
```

### MapPinPole
```jsx
  IFS_GALLERY.push({ name: 'MapPinPole', figma: 'map-pin-pole "Pole" (b548a660) [patterns] (12:107120)', render: () => <IFS.Stack gap="100" style={mapBg}>
    {['default', 'selected'].map(s => (
      <Row key={s} label={`state=${s}`} style={{ gap: 'var(--space-800)', alignItems: 'flex-end' }}>
        <MapPinPole state={s} symbol="pin" pinIcon="asset-type-substation" />
        <MapPinPole state={s} symbol="defect" defect={{ type: 'cyclone', state: 'confirmed' }} />
        <MapPinPole state={s} symbol="dot" />
        <MapPinPole state={s} symbol="hierarchy-pin" hierarchy="group" />
      </Row>
    ))}
    <Row label="pin status" style={{ gap: 'var(--space-800)', alignItems: 'flex-end' }}>
      {['neutral', 'error', 'warning', 'evaluated'].map(p => <MapPinPole key={p} pinStatus={p} number={p} />)}
    </Row>
    <Row label="hierarchy" style={{ gap: 'var(--space-800)', alignItems: 'flex-end' }}>
      {['group', 'segment', 'structure'].map(h => <MapPinPole key={h} symbol="hierarchy-pin" hierarchy={h} number={h} />)}
    </Row>
    <Row label="pin=false (route numbers)" style={{ gap: 'var(--space-600)' }}>{[1, 2, 3, 4, 5, 6].map(n => <MapPinPole key={n} pin={false} number={n} defaultSelected={n === 4} />)}</Row>
  </IFS.Stack> });
```

### BarChartItem
```jsx
  IFS_GALLERY.push({ name: 'BarChartItem', figma: 'bar-chart-item (44fcce06) [patterns] (12:107849)', render: () => <>
    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(c => <Row key={c} label={`color=${c}`}><BarChartItem color={c} style={{ width: 238 }} /></Row>)}
    <Row label="number=false"><BarChartItem color={4} number={false} style={{ width: 238 }} /></Row>
    <Row label="fill override"><BarChartItem fill="var(--color-data-viz-sequential-azure-3)" style={{ width: 238, '--bar-ink': 'var(--color-text-on-solid-dark)' }}>$1.2M</BarChartItem></Row>
  </> });
```

### VerticalBarChartItem
```jsx
  IFS_GALLERY.push({ name: 'VerticalBarChartItem', figma: 'vertical-bar-chart-item (c06b1d19) [patterns] (12:107877)', render: () => {
    const [act, setAct] = React.useState(false);
    return <Row label="default-1 · default-2 · selected · click" style={{ gap: 'var(--space-700)', alignItems: 'flex-end' }}>
      <VerticalBarChartItem segments={[{ value: 147, color: 7 }, { value: 20, color: 8 }, { value: 25, color: 8 }]} />
      <VerticalBarChartItem segments={[{ value: 20, color: 8 }, { value: 117, color: 8 }, { value: 28, color: 7 }, { value: 25, color: 8 }]} />
      <VerticalBarChartItem state="selected" segments={[{ value: 32, color: 3 }, { value: 21, color: 2 }, { value: 20, color: 5 }, { value: 117, color: 4 }]} />
      <VerticalBarChartItem active={act} onActiveChange={setAct} label="FY27" value={1.6} max={2.5}
        segments={[{ value: 1, fill: 'var(--color-data-viz-categorical-7)' }]} />
    </Row>;
  } });
```

### DocumentRow
```jsx
  IFS_GALLERY.push({ name: 'DocumentRow', figma: 'file-card rows in the documents popover [patterns] (168:433527)', render: () => <IFS.Stack gap="300" style={{ width: 284 }}>
    <Row label="default"><div style={{ width: 284 }}><DocumentRow doc={SAMPLE[0]} onOpen={noop} /></div></Row>
    <Row label="hover (editable: more)"><div style={{ width: 284 }}><DocumentRow doc={SAMPLE[3]} state="hover" onOpen={noop} /></div></Row>
    <Row label="menu open"><div style={{ width: 284 }}><DocumentRow doc={SAMPLE[3]} state="menu" onOpen={noop} /></div></Row>
    <Row label="hover (read-only)"><div style={{ width: 284 }}><DocumentRow doc={LONG[0]} editable={false} state="hover" onOpen={noop} /></div></Row>
    <Row label="long name"><div style={{ width: 284 }}><DocumentRow doc={LONG[1]} onOpen={noop} /></div></Row>
    <Row label="upload failed"><div style={{ width: 284 }}><DocumentRow doc={{ ...SAMPLE[1], name: 'Investment ideas.pdf', date: 'Sep 23, 2026', status: 'error' }} /></div></Row>
    <Row label="uploading"><div style={{ width: 284 }}><DocumentRow doc={{ ...SAMPLE[1], status: 'uploading' }} /></div></Row>
  </IFS.Stack> });
```

### DocumentsPopover
```jsx
  IFS_GALLERY.push({ name: 'DocumentsPopover', figma: 'popover-organism with file-card rows [patterns] (168:426540)', render: () => (
    <IFS.Inline gap="600" align="start" wrap>
      {[[1, '1 document'], [7, '7 — height adapts'], [8, '8 — max 360 + scroll'], [10, '10 — search appears']].map(([n, l]) => (
        <IFS.Stack gap="200" key={n}><span className="g-label t-body-m-regular" style={{ width: 'auto' }}>{l}</span>
          <DocumentsPopover documents={SAMPLE.slice(0, n)} onOpen={noop} onClose={noop} /></IFS.Stack>
      ))}
      <IFS.Stack gap="200"><span className="g-label t-body-m-regular" style={{ width: 'auto' }}>no results</span>
        <DocumentsPopover documents={SAMPLE} defaultQuery="Strategy" onClose={noop} /></IFS.Stack>
      <IFS.Stack gap="200"><span className="g-label t-body-m-regular" style={{ width: 'auto' }}>long names (middle truncation)</span>
        <DocumentsPopover documents={LONG} onOpen={noop} onClose={noop} /></IFS.Stack>
    </IFS.Inline>
  ) });

  /* ---------------- pattern screens ---------------- */
  const shell = { position: 'relative', width: 1440, height: 900, display: 'grid', gridTemplateRows: '48px auto 1fr 40px', overflow: 'hidden',
    background: 'var(--color-surface-canvas)', border: '1px solid var(--color-border-soft)', boxSizing: 'content-box' };
  const evidenceBtn = <IFS.EvidenceButton label="Evidence" />;

  // Investment overview content (the record the documents belong to). Map card uses the new pins.
  function AffectedAssets() {
    const S = 0.47; // the Figma map draws its pins at ~47%
    // MapPinDot scale={S} keeps each pin's hit area 24 px on screen inside the scaled thumbnail (audit run 2 M3, final H9)
    const at = (x, y, node, k) => <div key={k} style={{ position: 'absolute', left: x, top: y, transform: `scale(${S})`, transformOrigin: '0 0' }}>{node}</div>;
    const route = '88,128 136,159 187,173 232,190 252,191 308,190 360,189 319,118';
    return (
      <div style={{ position: 'relative', width: '100%', height: 236, overflow: 'hidden', borderRadius: 'var(--radius-control)', background: 'var(--color-surface-secondary)' }}>
        <svg width="646" height="236" style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
          <path d="M20 -16 L84 78 L87 145" fill="none" stroke="var(--color-border-strong)" strokeWidth=".5" strokeDasharray="2.6 1.7" />
          <polyline points={route} fill="none" stroke="var(--color-icon-danger)" strokeOpacity=".35" strokeWidth="3.7" />
          <polyline points={route} fill="none" stroke="var(--color-icon-danger)" strokeWidth=".5" strokeDasharray="2.6 1.7" />
        </svg>
        {[[-3, -22], [80, -21], [230, -13], [83, 74]].map(([x, y], i) => at(x, y, <MapPinDot size="xs" state="out-of-hover" label="Fault" scale={S}
          {...(y < 0 ? { tabIndex: -1, 'aria-hidden': true } : {})} /* cut off by the frame: out of the Tab order, so focus never lands under the card header (audit round 4 M6) */ />, `o${i}`))}
        {[[135, 157], [186, 171], [252, 189], [306, 188], [358, 187]].map(([x, y], i) => at(x, y, <MapPinDot size="xs" label="Fault" scale={S} />, `d${i}`))}
        {at(230, 188, <MapPinDot size="xs" state="selected" label="Fault" scale={S} />, 'sel')}
        {at(314, 116, <MapPinDot size="s" label="Fault" scale={S} />, 's1')}{at(84, 142, <MapPinDot size="s" label="Fault" scale={S} />, 's2')}
        {[[155, 159, 169], [275, 187, 180], [336, 143, -63]].map(([x, y, r], i) => at(x, y, <MapPinFlow type="error" rotate={r} />, `f${i}`))}
        {[[129, 145, 6], [354, 175, 1], [299, 179, 2], [246, 178, 3], [180, 161, 5]].map(([x, y, n]) => at(x, y, <MapPinPole pin={false} number={n} />, `p${n}`))}
        {at(224, 174, <MapPinPole pin={false} number={4} defaultSelected />, 'p4')}
        {at(306, 85, <MapPinPole number="Demeter SS" pinIcon="asset-type-substation" />, 'dem')}
        {at(74, 110, <MapPinPole number="Recloser R-1" pinIcon="asset-type-switcher" />, 'rec')}
        {at(62, 8, <MapPinPole symbol="defect" number="Ridgeview Village" defect={{ type: 'cyclone', state: 'confirmed' }} />, 'rv')}
        <div style={{ position: 'absolute', left: 326, top: 184, transform: `scale(${S})`, transformOrigin: '0 0' }}><IFS.Badge color="red" size="s">88%</IFS.Badge></div>
        <div style={{ position: 'absolute', right: 8, top: 8 }}><IFS.IconButton type="tertiary" size="s" icon="map" label="Open map" /></div>
      </div>
    );
  }
  function YearlyForecast() {
    const data = [['FY25', 0.42], ['FY26', 1.7], ['FY27', 1.45], ['FY28', 2.25], ['FY29', 1.5]];
    const [sel, setSel] = React.useState(null);
    return (
      <div style={{ width: '100%', boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '48px 1fr', gridTemplateRows: '200px 20px', gap: 'var(--space-100) 0', padding: 'var(--space-200) var(--space-250) 0' }}>
  // … cut; full example in src/gallery/patterns-documents.jsx
```

### SourceCard
```jsx
  IFS_GALLERY.push({ name: 'SourceCard', figma: 'source-card (1440:5362)', render: () => <IFS.Stack gap="400">
    <Row label="file · quote · badge (Default)"><div style={{ width: 354 }}><SourceCard {...FLAGGED_DOCS[0]} onOpen={noop} /></div></Row>
    <Row label="file · text · badge (Variant2)"><div style={{ width: 354 }}><SourceCard {...DECISIONS[0]} onOpen={noop} /></div></Row>
    <Row label="user · quote (Variant3)"><div style={{ width: 354 }}><SourceCard {...CONSIDERED[0]} /></div></Row>
    <Row label="label only · quote (State=Default)"><div style={{ width: 354 }}><SourceCard {...FLAGGED_SYSTEMS[0]} /></div></Row>
    <Row label="loading"><div style={{ width: 354 }}><SourceCard loading /></div></Row>
  </IFS.Stack> });
```

### EvidenceSection
```jsx
  IFS_GALLERY.push({ name: 'EvidenceSection', figma: 'Evidence chain "Slot" blocks [patterns] (31:76667)', render: () => <IFS.Stack gap="300" style={{ width: 354 }}>
    <EvidenceSection title="Why it’s flagged" items={FLAGGED_DOCS.slice(0, 2)} />
    <EvidenceSection title="Considered but not included" items={CONSIDERED} />
  </IFS.Stack> });
```

### PeerBenchmark
```jsx
  IFS_GALLERY.push({ name: 'PeerBenchmark', figma: 'Evidence chain › Peer benchmark [patterns] (31:77627)', render: () => <IFS.Inline gap="700" align="start">
    <div style={{ width: 354 }}><PeerBenchmark {...BENCHMARK} /></div>
    <div style={{ width: 354 }}><PeerBenchmark empty /></div>
  </IFS.Inline> });
```

### EvidenceChainDrawer
```jsx
  IFS_GALLERY.push({ name: 'EvidenceChainDrawer', figma: 'drawer-organism "Evidence chain" [patterns] (31:76682)', render: () => {
    const [open, setOpen] = React.useState(true);
    return <>
      {!open && <IFS.Button size="s" type="secondary" onClick={() => setOpen(true)}>Reopen</IFS.Button>}
      <IFS.Inline gap="400" align="start">
        {[60, 87, 96].map((v, i) => <div key={v} style={{ height: 760, display: 'flex' }}>
          <EvidenceChainDrawer floating={false} value={v} rationale={rationale(FLAGGED_DOCS)} benchmark={BENCHMARK} defaultTab={i === 2 ? 'benchmark' : 'rationale'}
            {...(i === 0 ? { open, onOpenChange: setOpen } : {})} />
        </div>)}
      </IFS.Inline>
    </>;
  } });
```

### HomeRowCard
```jsx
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
```

### NotificationTray
```jsx
  IFS_GALLERY.push({ name: 'NotificationTray', figma: 'notifications-drawer (Notifications handover 2:111967)', render: () => {
    const [tab, setTab] = useState('All');
    const [readIds, setReadIds] = useState([]);
    const [exp, setExp] = useState(false);
    const isRead = n => !!n.read || readIds.includes(n.id);
    const open = n => { setReadIds(r => r.includes(n.id) ? r : [...r, n.id]); toast(`Opening ${n.meta.split(' · ')[0]}`); };
    const card = n => ({ key: n.id, avatar: n.avatar, title: n.title, details: n.details, meta: n.meta, time: n.time, read: isRead(n),
      unavailable: n.unavailable, tag: tab === 'All' ? n.category : undefined, onClick: () => open(n) });
    const all = [NOTIFS[0], ...NOTIFS[0].group, ...NOTIFS.slice(1)];
    const shown = NOTIFS.filter(n => tab === 'All' || n.category === tab);
    return (
      <div style={{ height: 760, display: 'flex' }}>
        <IFS.NotificationTray inline tabs={NOTIF_TABS} tab={tab} onTabChange={setTab} onFilter={() => toast('Filters')}
          hasUnread={all.some(n => !isRead(n))} onMarkAllRead={() => setReadIds(all.map(n => n.id))}
          empty={<IFS.RegionState cause="empty-container" icon={null} heading={`No ${tab.toLowerCase()} notifications`} body="Updates on your work, mentions and follows show up here." />}>
          {shown.map(n => n.group
            ? <IFS.NotificationCard {...card(n)} expanded={exp} onExpandedChange={setExp} group={n.group.map(card)} />
            : <IFS.NotificationCard {...card(n)} />)}
        </IFS.NotificationTray>
      </div>
    );
  } });
```

### SmartSearch
```jsx
  IFS_GALLERY.push({ name: 'SmartSearch', figma: 'smart-search-organism (2145:3758)', render: () => {
    const ph = 'Search strategy frameworks';
    return <>
      <IFS.Inline gap="600" align="start" wrap style={grid}>
        {['text', 'voice'].map(t => (
          <IFS.Stack gap="400" key={t}>
            <span className="t-label-m-medium" style={{ color: 'var(--color-text-softer)' }}>Type={t}</span>
            <SmartSearch type={t} placeholder={ph} />
            <SmartSearch type={t} placeholder={ph} state="hover" />
            <SmartSearch type={t} placeholder={ph} state="pressed" listening={t === 'voice'} />
            <SmartSearch type={t} placeholder={ph} state="pressed" defaultValue={t === 'voice' ? 'Strategy…' : 'Strategy'} />
            <SmartSearch type={t} placeholder={ph} defaultValue="Strategy plan" />
            <SmartSearch type={t} placeholder={ph} state="pressed" defaultValue="Explain how our current pricing model impacts different customer segments" />
            <SmartSearch type={t} placeholder={ph} disabled />
            {t === 'voice' && <SmartSearch type={t} placeholder={ph} recording defaultValue="Show the feeders" />}
            <SmartSearch type={t} placeholder={ph} state="focus" />
          </IFS.Stack>
        ))}
      </IFS.Inline>
      <Row label="size s (28, explore-header)"><SmartSearch size="s" width={248} placeholder="Search" /><SmartSearch size="s" width={248} defaultValue="Northgate" /></Row>
      <Row label="live, with suggestions"><div style={{ height: 300 }}><SmartSearch placeholder="Search ideas" suggestions={QUESTIONS} onSubmit={v => IFS.toast({ title: `Asked: ${v}` })} /></div></Row>
    </>;
  } });
```

### SearchModal
```jsx
  IFS_GALLERY.push({ name: 'SearchModal', figma: 'search-modal [patterns] (95:21781)', render: () => (
    <IFS.Inline gap="600" align="start" wrap style={grid}>
      <Cell title="suggestions" w={462}><SearchModal inline items={QUESTIONS} /></Cell>
      <Cell title="active (keyboard)" w={462}><SearchModal inline items={QUESTIONS.slice(0, 3)} activeIndex={1} /></Cell>
    </IFS.Inline>
  ) });
```

### SearchCard
```jsx
  IFS_GALLERY.push({ name: 'SearchCard', figma: 'search-card [patterns] (95:21751)', render: () => (
    <IFS.Stack gap="200" style={{ width: 450 }} role="listbox" aria-label="Suggestions" /* the parent role of its options (audit final A11Y L5) */>
      <SearchCard>Where is wildfire risk used?</SearchCard>
      <SearchCard state="hover">Where is wildfire risk used?</SearchCard>
      <SearchCard type="user-query" query="Where is wild">Where is wildfire risk used?</SearchCard>
      <SearchCard type="user-query" query="Where is wild" state="hover">Where is wildfire risk used?</SearchCard>
    </IFS.Stack>
  ) });
```

### FollowButton
```jsx
  IFS_GALLERY.push({ name: 'FollowButton', figma: 'icon-button-following [patterns] (95:16985)', render: () => (
    <Row label="following? no / yes"><FollowButton /><FollowButton defaultFollowing /></Row>
  ) });

  // ── ColumnFilter ──
```

### ColumnFilter
```jsx
  IFS_GALLERY.push({ name: 'ColumnFilter', figma: 'single-select-list-molecule + chips — Filter [patterns] (95:107049)', render: () => {
    const [name, setName] = React.useState([]);
    const [hz, setHz] = React.useState(['Long']); const [per, setPer] = React.useState(null);
    const [mod, setMod] = React.useState(['7d']);
    const [col, setCol] = React.useState(['Replied', 'Input required']);
    const [rng, setRng] = React.useState({ from: null, to: null });
    return (
      <IFS.Inline gap="600" align="start" wrap style={grid}>
        <Cell title="chips (Ideas: AI keywords)" w={240}><ColumnFilter options={['Replacement', 'Refurbishment', 'Upgrade', 'Feeder', 'Substation'].map(v => ({ value: v, label: v }))} value={name} onChange={setName} /></Cell>
        <Cell title="chips + custom period (Horizon)" w={240}><ColumnFilter options={['Long', 'Mid', 'Short'].map(v => ({ value: v, label: v }))} value={hz} onChange={setHz} period={{ value: per, onChange: setPer }} /></Cell>
        <Cell title="presets + custom period (Modified)" w={240}><ColumnFilter multiple={false} options={[{ value: '7d', label: 'Last 7 days' }, { value: '30d', label: 'Last 30 days' }, { value: '90d', label: 'Last 90 days' }, { value: 'this-year', label: 'This year' }, { value: '2026', label: '2026' }]} value={mod} onChange={setMod} period={{ value: null, onChange: () => {} }} /></Cell>
        <Cell title="search + chips (Collaboration)" w={240}><ColumnFilter search={{ placeholder: 'Search by name or role', onFilter: () => {} }} options={['Replied', 'Input required', 'Review required', 'A. Singh', 'P. Nair'].map(v => ({ value: v, label: v }))} value={col} onChange={setCol} /></Cell>
        <Cell title="range (Progress): applies on Enter or leaving a field" w={240}><ColumnFilter range={{ value: rng, onChange: setRng, min: 11, max: 89, step: 1 }} /></Cell>
      </IFS.Inline>
    );
  } });
```

### FilterPanel
```jsx
  IFS_GALLERY.push({ name: 'FilterPanel', figma: 'Filter (Composition 15494:12716 · anatomy 15494:12764 · Usage 15494:12784)', render: () => {
    const [simple, setSimple] = React.useState(['Open']);
    const [cat, setCat] = React.useState({ status: ['Open'] });
    const [flt, setFlt] = React.useState({});
    const chips = l => l.map(v => ({ value: v, label: v }));
    return (
      <IFS.Inline gap="600" align="start" wrap style={grid}>
        <Cell title="simple (instant)" w={280}><IFS.FilterPanel options={chips(['Open', 'In review', 'Approved'])} value={simple} onChange={setSimple} /></Cell>
        <Cell title="categories (instant)" w={280}><IFS.FilterPanel kind="categories" value={cat} onChange={setCat} groups={[
          { id: 'status', label: 'Status', options: chips(['Open', 'In review', 'Approved']) },
          { id: 'severity', label: 'Severity', options: chips(['Critical', 'High', 'Moderate', 'Low']) },
          { id: 'sort', label: 'Sort by', kind: 'sort', multiple: false, defaultValue: 'Newest', options: chips(['Newest', 'Oldest', 'Highest risk']) }]} /></Cell>
        <Cell title="fields (instant: a pick applies, typing on Enter or leaving)" w={280}><IFS.FilterPanel kind="fields" value={flt} onChange={setFlt}>
          {(d, set) => <>
            <IFS.Select label="Owner" options={['A. Singh', 'P. Nair', 'M. Rivera']} value={d.owner || null} onChange={v => set('owner', v)} />
            <IFS.DatePicker label="Due date" value={d.due || null} onChange={v => set('due', v)} />
          </>}
        </IFS.FilterPanel></Cell>
      </IFS.Inline>
    );
  } });
```

### CollaborationBadge
```jsx
  IFS_GALLERY.push({ name: 'CollaborationBadge', figma: 'badge-atom in Collaboration column [patterns] (95:132266)', render: () => (
    <Row label="types">
      <CollaborationBadge label="View reply" avatar={{ initials: 'IO', type: 'purple' }} request={{ name: 'Ivy Okafor', role: 'Asset Planning', time: '2h ago', text: '“Added the outage history you asked for. See the 2024 tab.”', meta: 'INV-2026-0812 · replied' }} />
      <CollaborationBadge label="Provide asset health" avatar={{ initials: 'MR', type: 'red' }} request={{ name: 'Morgan Rivera', role: 'Engineering Review', time: '1h ago', text: '“Cost model is locked. Focus on the risk-deferral trade-off in Alternative B.”', meta: 'INV-2026-0840 · sent for review' }} />
      <CollaborationBadge label="Review alternative B" avatar={{ initials: 'MR', type: 'red' }} count={3} request={{ name: 'Morgan Rivera', role: 'Engineering Review', time: '1h ago', text: '“Newest of three requests.”' }} />
    </Row>
  ) });
```

### TruncatedText
```jsx
  IFS_GALLERY.push({ name: 'TruncatedText', figma: 'Name display [patterns] (190:230621)', render: () => {
    const n = 'Northgate Substation Transformer Replacement and Feeder 5 Backup Tie — Phase 2';
    return <IFS.Stack gap="300">
      {['end', 'middle', 'start', 'wrap', 'segment'].map(m => <Row key={m} label={`mode=${m}`}><div className="t-body-m-regular" style={{ width: 260, color: 'var(--color-text)' }}><TruncatedText mode={m}>{n}</TruncatedText></div></Row>)}
    </IFS.Stack>;
  } });
```

### TableToolbar
```jsx
  IFS_GALLERY.push({ name: 'TableToolbar', figma: 'table card bar [patterns] (95:106479)', render: () => (
    <div style={{ width: 1000, padding: 'var(--space-400)', borderRadius: 'var(--radius-floating)', background: 'var(--color-surface-secondary)' }}>
      <TableToolbar filter={<IFS.SegmentedControl size="m" aria-label="Filter ideas" options={[{ value: 'all', label: 'All ideas', counter: 11 }, { value: 'p', label: 'Project ideas', counter: 8 }, { value: 'g', label: 'Program ideas', counter: 3 }]} />}
        search={<SmartSearch placeholder="Search ideas" />} onConfigure={() => {}} />
    </div>
  ) });
```

### ColumnSettings
```jsx
  IFS_GALLERY.push({ name: 'ColumnSettings', figma: 'Table configuration — Columns [patterns] (95:119449)', render: () => {
    const [cols, setCols] = React.useState([{ key: 'name', title: 'Name' }, { key: 'status', title: 'Status' }, { key: 'horizon', title: 'Horizon', hidden: true }, { key: 'modified', title: 'Modified' }, { key: 'collab', title: 'Collaboration' }]);
    return <div style={{ width: 380 }}><IFS.Drawer inline title="Columns" collapsible={false} subtitle="You can add, drag, or toggle column visibility in your table." className="ifs-data-table__drawer" height={560}>
      <ColumnSettings columns={cols} onChange={setCols} suggestions={[{ key: 'conf', title: 'Data confidence' }, { key: 'chg', title: 'Changed since approval' }, { key: 'down', title: 'Downstream exposure' }]} onAdd={s => setCols(c => [...c, s])} />
    </IFS.Drawer></div>;
  } });
```

### RecordPreview
```jsx
  IFS_GALLERY.push({ name: 'RecordPreview', figma: 'panel-organism preview [patterns] (95:128070)', render: () => (
    <div style={{ height: 320, display: 'flex' }}>
      <RecordPreview id="INV-2026-0912" onDetails={() => {}} onClose={() => {}}>
        <h3 className="t-heading-h2-medium" style={{ margin: '0 0 var(--space-150)', color: 'var(--color-text)' }}>Southern Feeder Replacement — Circuit 17C</h3>
        <IFS.Indicator type="purple">Shaping</IFS.Indicator>
        <p className="t-body-l-regular" style={{ color: 'var(--color-text-soft)' }}>7 aging feeders serve Ridgeview Village and about 9,400 customers. Reliability risk is rising.</p>
      </RecordPreview>
    </div>
  ) });

  // ───────────────────────── Pattern screens ─────────────────────────
  const d = s => new Date(`${s}T00:00`); // local dates
  const today = new Date();
  const ago = n => new Date(today.getFullYear(), today.getMonth(), today.getDate() - n);
  const IDEAS = [
    { id: 'i1', name: 'Northgate Substation Transformer Replacement', program: true, pinned: true, status: { type: 'orange', label: 'Under review', count: '0/4' }, horizon: 'FY29–FY43', hz: [29, 43], term: 'Long', modified: ago(3), collab: { label: 'View reply', avatar: { initials: 'IO', type: 'purple' }, kind: 'Replied', who: 'I. Okafor', request: { name: 'Ivy Okafor', role: 'Asset Planning', time: '2h ago', text: '“Added the outage history you asked for. See the 2024 tab.”', meta: 'INV-2026-0812 · replied' } }, keywords: ['Replacement', 'Substation'] },
    { id: 'i2', name: 'Ridgeview Village Backup Tie to Feeder 5', program: true, status: { type: 'blue', label: 'New' }, horizon: 'FY30–FY50', hz: [30, 50], term: 'Long', modified: ago(20), keywords: ['Feeder'] },
    { id: 'i3', name: 'Cedar Park Feeder Hardening Program', program: true, status: { type: 'gray', label: 'Deferred' }, horizon: 'FY29–FY39', hz: [29, 39], term: 'Long', modified: d('2026-04-29'), collab: { label: 'Provide asset health', avatar: { initials: 'MR', type: 'red' }, kind: 'Input required', who: 'M. Rivera', count: 2, request: { name: 'Morgan Rivera', role: 'Engineering Review', time: '1h ago', text: '“Cost model is locked. Focus on the risk-deferral trade-off in Alternative B.”', meta: 'INV-2026-0840 · sent for review' } }, keywords: ['Feeder', 'Refurbishment'] },
    { id: 'i4', name: 'Southern Feeder Replacement — Circuit 17C', status: { type: 'purple', label: 'Shaping' }, horizon: 'FY34–FY41', hz: [34, 41], term: 'Mid', modified: d('2026-03-11'), keywords: ['Replacement', 'Feeder'] },
    { id: 'i5', name: 'Elmwood Feeder 2 Underground Cable Renewal', status: { type: 'purple', label: 'Shaping' }, horizon: 'FY34–FY36', hz: [34, 36], term: 'Short', modified: d('2026-02-09'), keywords: ['Feeder', 'Refurbishment'] },
    { id: 'i6', name: 'West Corridor Protection Relay Upgrade', status: { type: 'purple', label: 'Shaping' }, horizon: 'FY30–FY32', hz: [30, 32], term: 'Short', modified: d('2026-05-18'), collab: { label: 'View reply', avatar: { initials: 'TN', type: 'blue' }, kind: 'Replied', who: 'T. Nguyen', request: { name: 'Tam Nguyen', role: 'Protection', time: '1d ago', text: '“Relay settings attached.”', meta: 'INV-2026-0790 · replied' } }, keywords: ['Upgrade'] },
    { id: 'i7', name: 'Battery Storage at Northgate to Defer Feeder Upgrade', status: { type: 'purple', label: 'Shaping' }, horizon: 'FY30–FY32', hz: [30, 32], term: 'Short', modified: ago(5), collab: { label: 'Provide asset condition', avatar: { initials: 'SC', type: 'green' }, kind: 'Input required', who: 'S. Chen', request: { name: 'Sam Chen', role: 'Asset Health', time: '3h ago', text: '“Need the latest condition score for T2.”', meta: 'INV-2026-0811 · input required' } }, keywords: ['Upgrade', 'Feeder'] },
    { id: 'i8', name: 'Reccloser Swap-outs on Northgate Leftovers (F2, F7)', status: { type: 'purple', label: 'Shaping' }, horizon: 'FY30–FY32', hz: [30, 32], term: 'Short', modified: d('2026-06-15'), keywords: ['Replacement'] },
    { id: 'i9', name: 'Flood Erosion Protection at River Crossing Structure', status: { type: 'archive', label: 'Rejected' }, horizon: 'FY30–FY32', hz: [30, 32], term: 'Short', modified: d('2026-01-28'), keywords: [] },
    { id: 'i10', name: 'Birchwood Lateral Undergrounding Study', status: { type: 'purple', label: 'Shaping' }, horizon: 'FY31–FY35', hz: [31, 35], term: 'Mid', modified: null, keywords: ['Feeder'] },
    { id: 'i11', name: 'Harbor Road Pole Line Rebuild', status: { type: 'blue', label: 'New' }, horizon: 'FY33–FY38', hz: [33, 38], term: 'Mid', modified: ago(40), keywords: ['Replacement'] },
  ].map(r => ({ ...r, icon: r.program ? 'chat-folder' : undefined }));
  const fmt = v => IFS.format.date(v); // '—' when empty
  const ideaCols = (onOpenCollab) => [
    { key: 'name', title: 'Ideas', name: true, width: '1fr', truncate: 'end', filterValue: r => r.keywords, filter: 'chips' },
    { key: 'status', title: 'Status', width: 200, type: 'custom', filterValue: r => r.status.label,
  // … cut; full example in src/gallery/patterns-table.jsx
```

### IssueSolution
```jsx
  IFS_GALLERY.push({ name: 'IssueSolution', figma: 'content-card-organism (solution) [patterns] (30:73116)', render: () => <>
    <Row label="recommended (Cooper)"><W><IssueSolution {...WILDFIRE[0]} onSelect={noop} /></W></Row>
    <Row label="default"><W><IssueSolution {...WILDFIRE[1]} onSelect={noop} /></W></Row>
    <Row label="hover"><W><IssueSolution {...WILDFIRE[1]} onSelect={noop} state="hover" /></W></Row>
    <Row label="no description"><W><IssueSolution title="Accept the cap" onSelect={noop} /></W></Row>
    <Row label="applied (undo on hover)"><W><IssueSolution {...WILDFIRE[1]} onUndo={noop} /></W></Row>
    <Row label="uploading"><W><IssueSolution loading /></W></Row>
  </> });
```

### IssueListItem
```jsx
  IFS_GALLERY.push({ name: 'IssueListItem', figma: 'content-card-organism (list row) [patterns] (30:75771)', render: () => <>
    <Row label="open"><W><IssueListItem number={1} title="Wildfire risk over-weighted" onClick={noop} /></W></Row>
    <Row label="resolved"><W><IssueListItem number={2} title="WDRM v4 concentration above cap" resolved onClick={noop} /></W></Row>
  </> });
```

### IssueAnswerField
```jsx
  IFS_GALLERY.push({ name: 'IssueAnswerField', figma: 'text-field-organism State=Typing [patterns] (30:77533)', render: () => <>
    <Row label="empty"><W><IssueAnswerField autoFocus={false} onSubmit={noop} onCancel={noop} /></W></Row>
    <Row label="typing"><W><IssueAnswerField autoFocus={false} defaultValue="Cap at 30%, apply only to new investments" onSubmit={noop} onCancel={noop} /></W></Row>
  </> });
```

### ConfidenceGates
```jsx
  IFS_GALLERY.push({ name: 'ConfidenceGates', figma: 'Approval readiness [patterns] (30:73048)', render: () => {
    const c = useIssueReport({ issues: CONF_ISSUES, gates: GATES });
    return <Row label="50%"><W><ConfidenceGates controller={c} /></W></Row>;
  } });
```

### SystemConfidence
```jsx
  IFS_GALLERY.push({ name: 'SystemConfidence', figma: 'System confidence [patterns] (30:72985)', render: () => {
    const c = useIssueReport({ issues: CONF_ISSUES, gates: GATES });
    const one = useIssueReport({ issues: CONF_ISSUES.filter(i => i.kind === 'question'), gates: GATES });
    return <IFS.Inline gap="600">
      <div style={{ height: 820 }}><SystemConfidence controller={c} /></div>
      <div style={{ height: 820 }}><SystemConfidence controller={one} /></div>
    </IFS.Inline>;
  } });
```

### TraceReport
```jsx
  IFS_GALLERY.push({ name: 'TraceReport', figma: 'Trace report drawer / sidebar [patterns] (12:176606 / 12:176205)', render: () => {
    const a = useIssueReport({ issues: TRACE_ISSUES, kinds: TRACE_KINDS });
    const b = useIssueReport({ issues: TRACE_ISSUES.filter(i => i.kind === 'warning'), kinds: TRACE_KINDS });
    return <IFS.Inline gap="600" align="start">
      <TraceReport controller={a} onUndo={noop} />
      <TraceReport controller={b} onUndo={noop} defaultExpanded={false} />
      <div style={{ height: 700 }}><TraceReport controller={b} type="sidebar" /></div>
    </IFS.Inline>;
  } });
```

### PreviewWidgetCard
```jsx
  IFS_GALLERY.push({ name: 'PreviewWidgetCard', figma: 'preview-widget-card-organism [patterns] (331:492728)', render: () => <>
    <Row label="type" top>{['strategic-objectives', 'framework-coverage', 'portfolio', 'investment-value'].map(t => <div key={t} style={{ width: 344 }}><PreviewWidgetCard type={t} /></div>)}</Row>
  </> });
```

### WidgetCard
```jsx
  IFS_GALLERY.push({ name: 'WidgetCard', figma: 'widget-card-organism [patterns] (331:492745)', render: () => <>
    {CARDS.map((c, i) => (
      <Row key={i} label={`Number=${i + 1}`} top>
        <div style={{ width: 368 }}><WidgetCard {...c} onAdd={() => IFS.toast({ title: `"${c.title}" widget added` })} /></div>
        <div style={{ width: 368, padding: 'var(--space-100)' }}><WidgetCard {...c} state="drag" /></div>
      </Row>
    ))}
  </> });
```

### ResizeHandle
```jsx
  IFS_GALLERY.push({ name: 'ResizeHandle', figma: 'resize-handle [patterns] (413:44028)', render: () => <>
    <Row label="arrows">
      {['both', 'right', 'left'].map(a => <IFS.Stack gap="200" align="center" key={a}><ResizeHandle arrows={a} /><span className="t-body-m-regular" style={{ color: 'var(--color-text-softer)' }}>{a}</span></IFS.Stack>)}
    </Row>
  </> });
```

### DropIndicator
```jsx
  IFS_GALLERY.push({ name: 'DropIndicator', figma: 'drop-indicator-atom [patterns] (413:43575)', render: () => <>
    <Row label="horizontal"><DropIndicator style={{ width: 560 }} /></Row>
    <Row label="vertical"><DropIndicator orientation="vertical" style={{ height: 140 }} /></Row>
  </> });
```

### WidgetViewChangePosition
```jsx
  IFS_GALLERY.push({ name: 'WidgetViewChangePosition', figma: 'widget-view-change-position [patterns] (331:509936)', render: () => <>
    <Row label="default"><WidgetViewChangePosition title="Yearly forecast" /></Row>
  </> });
```

### WidgetFrame
```jsx
  IFS_GALLERY.push({ name: 'WidgetFrame', figma: 'content-card-organism widget [patterns] (413:45297)', render: () => <>
    <Row label="state" top>
      {[undefined, 'hover', 'drag', 'ghost'].map(s => (
        <div key={s || 'default'} style={{ width: 360 }}>
          <WidgetFrame title="Reliability" state={s} menu={[{ label: 'Remove', icon: 'system-trash-delete', onClick: () => {} }]}>
            <Text>Reliability gained 5 points of value share since edition 10, led by Ridgeview Tie ($12.7M) and Feeder 12 hardening ($3.1M).</Text>
          </WidgetFrame>
        </div>
      ))}
    </Row>
    <Row label="chart (bare)" top><div style={{ width: 544 }}>
      <WidgetFrame title="Yearly forecast" bare menu={[{ label: 'Remove', icon: 'system-trash-delete', onClick: () => {} }]}>
        <IFS.ColumnChart data={forecast} valueLabel="Forecast" format={usdAxis} height={200} />
      </WidgetFrame>
    </div></Row>
  </> });
```

### WidgetBoard
```jsx
  IFS_GALLERY.push({ name: 'WidgetBoard', figma: 'report section · Performance [patterns] (413:45297)', render: () => (
    <div style={{ width: 1128 }}>
      <WidgetBoard defaultValue={{ sections: [REPORT_LAYOUT.sections[1]] }} widgets={REPORT_WIDGETS} />
    </div>
  ) });
```

### WidgetsDrawer
```jsx
  IFS_GALLERY.push({ name: 'WidgetsDrawer', figma: 'drawer [patterns] (331:493265)', render: () => {
    const [open, setOpen] = useState(true);
    return <div style={{ position: 'relative', height: 860 }}>
      {!open && <IFS.Button size="s" iconLeft="chart" onClick={() => setOpen(true)}>Widgets</IFS.Button>}
      <WidgetsDrawer open={open} onOpenChange={setOpen} items={CARDS.map((c, i) => ({ id: `w${i}`, ...c }))}
        onAdd={it => IFS.toast({ title: `"${it.title}" widget added` })} style={{ height: 860 }} />
    </div>;
  } });
```

### Menu
```jsx
  IFS_GALLERY.push({ name: 'Menu', figma: 'single-select-list-molecule (153:62054) · single-select-list-atom (153:61939)', render: () => <>
    <Row label="list · size s (200) · size l (320, with descriptions)" style={{ alignItems: 'flex-start' }}>
      <Menu inline items={MENU} />
      <Menu inline items={[{ label: 'Default' }, { label: 'Hover', state: 'hover' }, { label: 'Selected', selected: true }, { label: 'Disabled', disabled: true }, { label: 'Danger', danger: true }]} />
      <Menu inline size="l" items={[{ label: 'Approve', description: 'Moves the item to the next stage' }, { label: 'Approve with note', description: 'Adds a note for the next approver' }]} />
    </Row>
    <Row label="groups (3-E, owner Dec 8): 1 line · 2 lines with a description (check on the first line, 3-E5) · a divider before each new group" style={{ alignItems: 'flex-start' }}>
      <Menu inline size="l" label="Reviewer" items={REVIEWERS(false)} />
      <Menu inline size="l" label="Reviewer, with roles" items={REVIEWERS(true)} />
    </Row>
    <Row label="Select opens the same list (groups, 2-line options)" style={{ alignItems: 'flex-start', height: 300 }}>
      <div style={{ width: 320 }}><Select size="m" defaultOpen label="Reviewer" listSize="l" defaultValue={1} options={REVIEWER_OPTS} /></div>
    </Row>
    <Row label="destructive last · copy link · disabled with reason" style={{ alignItems: 'flex-start' }}>
      <Menu inline items={[{ label: 'Delete', icon: 'system-trash-delete', destructive: true }, { label: 'Copy link', copy: true }, { label: 'Compare', icon: 'compare', disabled: true, reason: 'Compare is not available for a Draft in the Input stage' }, { label: 'Rename', icon: 'system-edit-rename' }]} />
    </Row>
    <Row label="trigger: more (⋯) end / button start" style={{ alignItems: 'flex-start', height: 280 }}>
      <div style={{ width: 240, display: 'flex', justifyContent: 'flex-end' }}><Menu defaultOpen more items={MENU} label="More actions" /></div>
      <div style={{ width: 240, marginLeft: 'var(--space-800)' }}><Menu align="start" items={[{ label: 'Resize', icon: 'arrow-diagonal-expand', items: [{ label: 'Small' }, { label: 'Medium', selected: true }, { label: 'Large' }] }, { label: 'Remove', icon: 'system-trash-delete', danger: true }]}
        label="Widget actions" trigger={<IFS.Button type="secondary" size="s" iconRight="arrow-caret-down-filled">Open menu</IFS.Button>} /></div>
    </Row>
  </> });
```

### Select
```jsx
  IFS_GALLERY.push({ name: 'Select', figma: 'single-select-organism (3273:26820) · single-select-atom (789:18085) · single-select-list-atom (153:61939)', render: () => <>
    <Row label="size" style={{ alignItems: 'flex-start' }}>{sizes.map(z => <span key={z} className="g-label t-body-m-regular" style={W}>{z}</span>)}</Row>
    {triggerStates.map(([n, p]) => (
      <Row key={n} label={n}>
        {sizes.map(z => <div key={z} style={W}><Select {...sz(z)} label="Label" options={OPTS} {...p} /></div>)}
      </Row>
    ))}
    <Row label="open: down / up" style={{ alignItems: 'flex-start', height: 520 }}>
      <div style={{ width: 384 }}><Select size="l" defaultOpen label="Owner" listTitle="Suggested" options={OPTS} defaultValue={3} /></div>
      <div style={{ width: 384, marginTop: 460 /* gallery room for the list that opens upwards (layout geometry) */ }}><Select size="l" defaultOpen listPosition="up" label="Reviewer" listTitle="Suggested" options={OPTS} /></div>
      <div style={{ width: 240 }}><Select size="m" defaultOpen label="Approver" listSize="l" options={[...OPTS.slice(0, 3), { value: 'x', label: 'Disabled option', disabled: true }]} defaultValue={2} /></div>
    </Row>
    <Row label="divider + action" style={{ alignItems: 'flex-start', height: 240 }}>
      <div style={{ width: 240 }}><Select size="m" defaultOpen label="Owner" defaultValue={1}
        options={[...OPTS.slice(0, 3), { divider: true }, { action: true, danger: true, icon: 'system-trash-delete', label: 'Remove' }]} /></div>
    </Row>
  </> });
```

### MultiSelect
```jsx
  IFS_GALLERY.push({ name: 'MultiSelect', figma: 'multiple-select-organism (3273:33904) · multiple-select-atom (3200:7897) · multiple-select-list-atom (3273:32692)', render: () => <>
    {[['default', {}], ['hover', { state: 'hover' }], ['focus', { state: 'focus' }], ['open', { state: 'open' }],
      ['loading', { loading: true, defaultValue: [1, 2, 3] }], ['filled', { defaultValue: [1, 2, 3] }], ['overflow', { defaultValue: [1, 2, 3, 4, 5, 6, 7, 8] }],
      ['error', { error: 'Select at least one option' }], ['disabled', { disabled: true }], ['required (rule 14.4)', { required: true }]].map(([n, p]) => (
      <Row key={n} label={n}>
        {sizes.map(z => <div key={z} style={{ width: z === 'quiet' ? 120 : 340 }}><MultiSelect {...sz(z)} label="Label" options={OPTS} {...p} /></div>)}
      </Row>
    ))}
    <Row label="open" style={{ alignItems: 'flex-start', height: 250 }}>
      <div style={{ width: 384 }}><MultiSelect size="l" defaultOpen label="Reviewers" listTitle="Suggested" options={OPTS} defaultValue={[2, 4]} /></div>
    </Row>
    <Row label="searchable (SC-14 to SC-17)" style={{ alignItems: 'flex-start', height: 300 }}>
      <div style={{ width: 340 }}><MultiSelect searchable label="Reviewers" options={OPTS} defaultValue={[2, 4]} /></div>
      <div style={{ width: 340 }}><MultiSelect searchable label="Reviewers" options={OPTS} defaultValue={[1, 2, 3, 4, 5, 6, 7]} /></div>
    </Row>
  </> });
```

### Combobox
```jsx
  IFS_GALLERY.push({ name: 'Combobox', figma: 'signle-combobox-organism (3375:5415)', render: () => <>
    {[['default', {}], ['hover', { state: 'hover' }], ['filled', { defaultValue: 2 }], ['error', { error: 'Select an option' }], ['loading', { loading: true }], ['disabled', { disabled: true }], ['required (rule 14.4)', { required: true }]].map(([n, p]) => (
      <Row key={n} label={n}>{['m', 'l', 'xl'].map(z => <div key={z} style={{ width: 300 }}><Combobox size={z} label="Label" options={OPTS} {...p} /></div>)}</Row>
    ))}
    <Row label="open: results / no results / searching" style={{ alignItems: 'flex-start', height: 230 }}>
      <div style={{ width: 300 }}><Combobox size="m" label="Asset" defaultOpen defaultQuery="a" options={OPTS} /></div>
      <div style={{ width: 300 }}><Combobox size="l" label="Asset" defaultOpen defaultQuery="place" options={OPTS} suggestions={['WDRM-1', 'WDRM-5', 'WDRM-6']} /></div>
      <div style={{ width: 300 }}><Combobox size="xl" label="Label" defaultOpen defaultQuery="place" loading options={OPTS} /></div>
    </Row>
  </> });
```

### SegmentedControl
```jsx
  IFS_GALLERY.push({ name: 'SegmentedControl', figma: 'segmented-control-organism (1387:244501) · segmented-control-atom (1387:244511)', render: () => <>
    {[2, 3, 4, 5].map(n => <Row key={n} label={`number ${n}`}><SegmentedControl size="m" aria-label="View" options={seg(n)} /><SegmentedControl size="s" aria-label="View" options={seg(n)} /></Row>)}
    {['m', 's'].map(z => <Row key={z} label={`states ${z}`}>
      {[undefined, 'hover', 'pressed', 'focus'].map(s => <SegmentedControl key={s || 'd'} size={z} defaultValue={0} aria-label="Sample options" options={[{ value: 0, label: 'label', iconLeft: 'system-star-favourite', iconRight: 'system-heart', counter: 3, state: s }, { value: 1, label: 'label', iconLeft: 'system-star-favourite', iconRight: 'system-heart', counter: 3, state: s }]} />)}
      <SegmentedControl size={z} defaultValue={0} aria-label="Sample options" options={[{ value: 0, label: 'label', counter: 3, disabled: true }, { value: 1, label: 'label', counter: 3, disabled: true }]} />
    </Row>)}
    <Row label="fullWidth (355)"><div style={{ width: 355 }}><SegmentedControl size="s" fullWidth aria-label="Panel view" options={[{ value: 0, label: 'Versions' }, { value: 1, label: 'Approvals', counter: 2 }]} /></div></Row>
  </> });
```

### Chip
```jsx
  IFS_GALLERY.push({ name: 'Chip', figma: 'chips (832:235895)', render: () => <>
    {[false, true].map(sel => <Row key={String(sel)} label={sel ? 'selection (default) · selected' : 'selection (default) · unselected'}>
      {[undefined, 'hover', 'pressed'].map(s => <Chip key={s || 'd'} defaultSelected={sel} state={s} iconLeft="system-star-favourite" iconRight="system-heart">{'{label}'}</Chip>)}
      <Chip defaultSelected={sel} disabled iconLeft="system-star-favourite" iconRight="system-heart">{'{label}'}</Chip>
      <Chip defaultSelected={sel} state="focus" iconLeft="system-star-favourite" iconRight="system-heart">{'{label}'}</Chip>
    </Row>)}
    <Row label="input (kind=&quot;input&quot;: a value someone chose; only removes)"><Chip kind="input" onRemove={() => {}}>Investments</Chip><Chip kind="input" onRemove={() => {}}>Assets</Chip></Row>
    <Row label="suggestion (kind=&quot;suggestion&quot;: runs once; 2.0.11, SO-4)"><Chip kind="suggestion">Replacement</Chip><Chip kind="suggestion">Feeder</Chip></Row>
    <Row label="options (selection chips)">
      <Chip indicator="warning">Indicator</Chip>
      <Chip counter={3}>Counter</Chip>
    </Row>
  </> });
```

### ChipRow
```jsx
  IFS_GALLERY.push({ name: 'ChipRow', figma: 'none (kit-only: chips on one line by use, B5 owner Dec 9: quick filters scroll with a fade, removable set values fold into "+N"; never applied filters, SR-4)', render: () => {
    const [on, setOn] = React.useState([]);
    const [vals, setVals] = React.useState(FILTERS);
    return <>
      <Row label="quick filters (default) · scrolls sideways, fade on the side with more · 480 wide">
        <div style={{ width: 480 }}>
          <ChipRow label="Map filters">{FILTERS.map(n => <Chip key={n} selected={on.includes(n)} onChange={() => setOn(on.includes(n) ? on.filter(x => x !== n) : [...on, n])}>{n}</Chip>)}</ChipRow>
        </div>
      </Row>
      <Row label="fold · removable set values · +N opens the compact popover · 480 wide" style={{ alignItems: 'flex-start', height: 200 }}>
        <div style={{ width: 480 }}>
          <ChipRow fold label="Chosen regions" moreTitle="More values" moreLabel={n => `${n} more values`}>{vals.map(n => <Chip key={n} kind="input" onRemove={() => setVals(vals.filter(x => x !== n))}>{n}</Chip>)}</ChipRow>
        </div>
      </Row>
    </>;
  } });
```

### Calendar
(from the DatePicker example)
```jsx
  IFS_GALLERY.push({ name: 'DatePicker', figma: 'date-picker-molecule (3406:9510) · date-atom (1440:5201)', render: () => <>
    <Row label="calendar" style={{ alignItems: 'flex-start' }}>
      <Calendar defaultMonth={feb} today={new Date(2026, 1, 12)} defaultValue={new Date(2026, 1, 18)} events={{ '2026-02-24': ['danger', 'warning', 'info'] }} />
      <Calendar range defaultMonth={feb} today={new Date(2026, 1, 12)} defaultValue={{ start: new Date(2026, 1, 9), end: new Date(2026, 1, 13) }} />
    </Row>
    <Row label="picker" style={{ alignItems: 'flex-start', height: 340 }}>
      <div style={{ width: 240 }}><DatePicker label="Due date" defaultValue={new Date(2026, 1, 18)} defaultOpen state="open" /></div>
      <div style={{ width: 240 }}><DatePicker size="l" label="Start date" /></div>
      <div style={{ width: 240 }}><DatePicker size="xl" label="Date" range /></div>
      <div style={{ width: 240 }}><DatePicker size="xl" label="Start date" required /></div>
    </Row>
    <Row label="showApply" style={{ alignItems: 'flex-start', height: 380 }}>
      <div style={{ width: 240 }}><DatePicker label="Due date" defaultValue={new Date(2026, 1, 18)} defaultOpen state="open" showApply /></div>
    </Row>
    <Row label="typed date that cannot be read (SO-8)"><div style={{ width: 240 }}><DatePicker label="Due date" error="Enter a date, for example Feb 18, 2026" /></div></Row>
    <Row label="month view: click the title (SO-9)" style={{ alignItems: 'flex-start' }}><Calendar defaultMonth={feb} today={new Date(2026, 1, 12)} defaultValue={new Date(2026, 1, 18)} /></Row>
    <Row label="blocked days (SO-U1): dates the screen passes in" style={{ alignItems: 'flex-start' }}><Calendar defaultMonth={feb} today={new Date(2026, 1, 12)}
      disabledDates={['2026-02-16', '2026-02-20']} /></Row>
  </> });
```

### DatePicker
```jsx
  IFS_GALLERY.push({ name: 'DatePicker', figma: 'date-picker-molecule (3406:9510) · date-atom (1440:5201)', render: () => <>
    <Row label="calendar" style={{ alignItems: 'flex-start' }}>
      <Calendar defaultMonth={feb} today={new Date(2026, 1, 12)} defaultValue={new Date(2026, 1, 18)} events={{ '2026-02-24': ['danger', 'warning', 'info'] }} />
      <Calendar range defaultMonth={feb} today={new Date(2026, 1, 12)} defaultValue={{ start: new Date(2026, 1, 9), end: new Date(2026, 1, 13) }} />
    </Row>
    <Row label="picker" style={{ alignItems: 'flex-start', height: 340 }}>
      <div style={{ width: 240 }}><DatePicker label="Due date" defaultValue={new Date(2026, 1, 18)} defaultOpen state="open" /></div>
      <div style={{ width: 240 }}><DatePicker size="l" label="Start date" /></div>
      <div style={{ width: 240 }}><DatePicker size="xl" label="Date" range /></div>
      <div style={{ width: 240 }}><DatePicker size="xl" label="Start date" required /></div>
    </Row>
    <Row label="showApply" style={{ alignItems: 'flex-start', height: 380 }}>
      <div style={{ width: 240 }}><DatePicker label="Due date" defaultValue={new Date(2026, 1, 18)} defaultOpen state="open" showApply /></div>
    </Row>
    <Row label="typed date that cannot be read (SO-8)"><div style={{ width: 240 }}><DatePicker label="Due date" error="Enter a date, for example Feb 18, 2026" /></div></Row>
    <Row label="month view: click the title (SO-9)" style={{ alignItems: 'flex-start' }}><Calendar defaultMonth={feb} today={new Date(2026, 1, 12)} defaultValue={new Date(2026, 1, 18)} /></Row>
    <Row label="blocked days (SO-U1): dates the screen passes in" style={{ alignItems: 'flex-start' }}><Calendar defaultMonth={feb} today={new Date(2026, 1, 12)}
      disabledDates={['2026-02-16', '2026-02-20']} /></Row>
  </> });
```

### TimePicker
```jsx
  IFS_GALLERY.push({ name: 'TimePicker', figma: 'Time picker (Composition 15497:12972 · anatomy 15497:13020)', render: () => <>
    <Row label="default · applied · error" style={{ alignItems: 'flex-start' }}>
      <div style={{ width: 240 }}><TimePicker label="Start time" /></div>
      <div style={{ width: 240 }}><TimePicker label="Start time" defaultValue="09:30" /></div>
      <div style={{ width: 240 }}><TimePicker label="Start time" error="Enter a time, for example 9:30 AM" /></div>
    </Row>
    <Row label="24-hour clock" style={{ alignItems: 'flex-start' }}><div style={{ width: 240 }}><TimePicker label="Start time" hour12={false} defaultValue="15:45" /></div></Row>
    <Row label="required (rule 14.4)" style={{ alignItems: 'flex-start' }}><div style={{ width: 240 }}><TimePicker label="Start time" required /></div></Row>
  </> });
```

### RegionState
```jsx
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
```

### Spinner
```jsx
  IFS_GALLERY.push({ name: 'Spinner', figma: 'the loader ring (system-loader); the stacked look is RegionState cause="loading" (G6-4)', render: () => <>
    <Row label="ring (the building block)"><Spinner ring size={12} /><Spinner ring /><Spinner ring size={24} /></Row>
    <Row label="no options (kept for old callers)"><Spinner /><Spinner showText={false} /></Row>
  </> });
```

### InlineLoading
```jsx
  IFS_GALLERY.push({ name: 'InlineLoading', figma: 'empty-state-loading-more-molecule (3782:24082); was LoadingMore (G6-4, owner Dec 10)', render: () => <>
    <Row label="end of a list"><InlineLoading>Loading more…</InlineLoading></Row>
    <Row label="saving"><InlineLoading>Saving…</InlineLoading></Row>
  </> });
```

### Skeleton
```jsx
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
```

### FtaButton
```jsx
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
```

### PromptButton
```jsx
  IFS_GALLERY.push({ name: 'PromptButton', figma: 'prompt-button (67:2937)', render: () => <>
    {['l', 'm'].map(z => (
      <Row key={z} label={`size=${z}`}>
        {states.map(s => <PromptButton key={s || 'default'} size={z} state={s}>{'{prompt-label}'}</PromptButton>)}
        <PromptButton size={z} disabled>{'{prompt-label}'}</PromptButton>
      </Row>
    ))}
  </> });
```

### CooperChip
```jsx
  IFS_GALLERY.push({ name: 'CooperChip', figma: 'cooper-chip-atom (3501:23480)', render: () => <Row label="states">
    <CooperChip />
    <CooperChip state="hover" />
    <CooperChip state="focus" />
    <CooperChip defaultSelected />
    <CooperChip disabled />
  </Row> });

  const prompts = ['Compare to peer', 'Compare to best practice'];
  const Labeled = ({ label, children }) => <IFS.Stack gap="200"><span className="g-label t-body-m-regular" style={{ width: 'auto' }}>{label}</span>{children}</IFS.Stack>;
```

### ContextBar
```jsx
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
```

### MapBar
```jsx
  IFS_GALLERY.push({ name: 'MapBar', figma: 'explore-bottom-sheet (72:4676); was BottomSheet type="explore" (B2, owner Dec 9)', render: () => <IFS.Stack gap="600" style={{ width: 1141 }}>
    <Labeled label="default"><MapBar prompts={['What’s this signal?', 'Open overnight log']} /></Labeled>
    <Labeled label="600px wide: the map fields scroll sideways, then the prompts hide"><div style={{ width: 600 }}><MapBar prompts={['What’s this signal?', 'Open overnight log']} /></div></Labeled>
  </IFS.Stack> });
}
```

### Tooltip
```jsx
  IFS_GALLERY.push({ name: 'Tooltip', figma: 'tooltip-organism (67:6151)', render: () => <>
    {['black', 'grey'].map(c => <React.Fragment key={c}>
      <Row label={`${c} · bottom / top`}><Black>
        {['bottom', 'top'].map(t => ['left', 'center', 'right'].map(a => <Tooltip key={t + a} inline color={c} type={t} arrow={a} content="{label}" hotkey="⌘K" />))}
      </Black></Row>
      <Row label={`${c} · left / right`}><Black>
        <Tooltip inline color={c} type="left" content="{label}" hotkey="⌘K" />
        <Tooltip inline color={c} type="right" content="{label}" hotkey="⌘K" />
      </Black></Row>
    </React.Fragment>)}
    <Live>
      {['bottom', 'top', 'left', 'right'].map(t => <Tooltip key={t} color="grey" type={t} content={`type=${t}`} hotkey="⌘K"><Button>Hover {t}</Button></Tooltip>)}
      <IconButton icon="system-settings" label="Settings" type="secondary" />
    </Live>
  </> });
```

### InlineNotification
```jsx
  IFS_GALLERY.push({ name: 'InlineNotification', figma: 'alert-organism (1440:5440)', render: () => <SurfDemoInline /> });
  function SurfDemoInline() {
    const [shown, setShown] = React.useState(true);
    const Region = ({ children }) => <div style={{ width: 480, display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' }}>{children}</div>;
    return <>
      <Row label="types (full width of its region)" top><Region>
        {['info', 'warning', 'error'].map(t => <InlineNotification key={t} type={t} title="title" action="{label}" closable={false}>text</InlineNotification>)}
      </Region></Row>
      <Row label="with action (the status icon always shows, owner Dec 10 6-A)" top><Region>
        <InlineNotification type="info" closable={false} title="You’re viewing version 12" action="Restore version">Changes are read-only. Restore this version to edit it.</InlineNotification>
        <InlineNotification type="warning" closable={false} title="This plan is out of date" action="Re-run optimization">Unit costs changed after the last optimization. Re-run it before you review.</InlineNotification>
        <InlineNotification type="error" closable={false} title="Couldn’t load the spend forecast" action="Try again">The chart shows last week’s numbers. Check your connection and try again.</InlineNotification>
      </Region></Row>
      <Live><Region>{shown ? <InlineNotification type="warning" title="Unsaved changes" onClose={() => setShown(false)}>Save the draft before you leave this page.</InlineNotification> : <Button onClick={() => setShown(true)}>Show it again</Button>}</Region></Live>
    </>;
  }
```

### ToastNotification
```jsx
  IFS_GALLERY.push({ name: 'ToastNotification', figma: 'snackbar-organism (3795:29459)', render: () => <>
    <Row label="your own action (title)"><ToastNotification title="Optimization completed" primaryAction={{ label: 'View results' }} /></Row>
    <Row label="action iconLeft"><ToastNotification title="3 investments deferred" secondaryAction={{ label: 'Undo', iconLeft: 'arrow-back-up' }} /></Row>
    <Row label="someone else’s event (avatar)"><ToastNotification avatar={{ initials: 'MC', name: 'Mia Chen' }} title="Mia Chen approved Substation 12 rebuild" /></Row>
    <Row label="status warning"><ToastNotification status="warning" title="Item can’t be added here" /></Row>
    <Row label="status error"><ToastNotification status="error" title="Upload failed" primaryAction={{ label: 'Try again' }} /></Row>
    <Live><Button type="primary" onClick={() => IFS.toast({ title: 'Investment archived', primaryAction: { label: 'Undo' } })}>Show toast</Button></Live>
  </> });
```

### Overlay
(from the Modal example)
```jsx
  IFS_GALLERY.push({ name: 'Modal', figma: 'modal-organism (4169:208596) + overlay-background (338:21403)', render: () => <SurfDemoModal /> });
  function SurfDemoModal() {
    const [open, setOpen] = React.useState(false);
    return <>
      <Row label="size s (400, default): a confirmation or one decision" top>
        <Modal inline size="s" title="Delete this comment?" secondaryAction={{ label: 'Cancel' }} primaryAction={{ label: 'Delete' }}>
          <span className="t-body-m-regular">The comment and its replies are removed for everyone.</span></Modal>
        <Modal inline size="s" title="Primary disabled" secondaryAction={{ label: 'Cancel' }} primaryAction={{ label: 'Save', disabled: true, disabledReason: false }}><div style={{ height: 60 }} /></Modal>
      </Row>
      <Row label="size m (600): a form with several fields" top>
        <Modal inline size="m" title="Invite collaborator" secondaryAction={{ label: 'Cancel' }} primaryAction={{ label: 'Invite' }}>
          <IFS.TextField label="Name or role" placeholder="Jordan Price" />
          <IFS.Select label="Access" options={[{ value: 'edit', label: 'Can edit' }, { value: 'view', label: 'Can view' }]} defaultValue="edit" />
          <IFS.TextArea label="Brief" placeholder="What should they look at first?" />
        </Modal>
      </Row>
      <Row label="size l (880): wide content (a table, a compare view)" top>
        <Modal inline size="l" title="Skipped files" secondaryAction={{ label: 'Close' }} primaryAction={{ label: 'Upload again' }}><div style={{ height: 200 }} /></Modal>
      </Row>
      <Row label="overlay (one look, no blur)" top>
        <div style={{ position: 'relative', width: 240, height: 160, overflow: 'hidden', background: 'linear-gradient(135deg,#335,#a63)' /* raw-ok: demo backdrop art behind the glass sample */ }}>
          <Overlay inline style={{ inset: '0 0 0 50%' }} />
        </div>
      </Row>
      <Live>
        <Button type="primary" onClick={() => setOpen(true)}>Open modal</Button>
        <Modal open={open} onOpenChange={setOpen} title="Archive this investment?"
          secondaryAction={{ label: 'Cancel', onClick: () => setOpen(false) }} primaryAction={{ label: 'Archive', onClick: () => setOpen(false) }}>
          <Filler h={80}>Esc, the ✕ or a click on the overlay closes it. Tab stays inside.</Filler>
        </Modal>
      </Live>
    </>;
  }

  const Seg = () => <div className="t-body-m-regular" style={{ height: 28, borderRadius: 'var(--radius-control)', background: 'var(--color-surface-secondary)', color: 'var(--color-text-softer)', display: 'flex', alignItems: 'center', padding: '0 var(--space-200)' }}>segmented-control slot</div>;
  const Tabs = () => <div className="t-body-m-regular" style={{ height: 40, color: 'var(--color-text-softer)', display: 'flex', alignItems: 'center', boxShadow: 'inset 0 calc(-1 * var(--border-width-default)) 0 var(--color-border-soft)' }}>tab-organism slot</div>;
```

### Modal
```jsx
  IFS_GALLERY.push({ name: 'Modal', figma: 'modal-organism (4169:208596) + overlay-background (338:21403)', render: () => <SurfDemoModal /> });
  function SurfDemoModal() {
    const [open, setOpen] = React.useState(false);
    return <>
      <Row label="size s (400, default): a confirmation or one decision" top>
        <Modal inline size="s" title="Delete this comment?" secondaryAction={{ label: 'Cancel' }} primaryAction={{ label: 'Delete' }}>
          <span className="t-body-m-regular">The comment and its replies are removed for everyone.</span></Modal>
        <Modal inline size="s" title="Primary disabled" secondaryAction={{ label: 'Cancel' }} primaryAction={{ label: 'Save', disabled: true, disabledReason: false }}><div style={{ height: 60 }} /></Modal>
      </Row>
      <Row label="size m (600): a form with several fields" top>
        <Modal inline size="m" title="Invite collaborator" secondaryAction={{ label: 'Cancel' }} primaryAction={{ label: 'Invite' }}>
          <IFS.TextField label="Name or role" placeholder="Jordan Price" />
          <IFS.Select label="Access" options={[{ value: 'edit', label: 'Can edit' }, { value: 'view', label: 'Can view' }]} defaultValue="edit" />
          <IFS.TextArea label="Brief" placeholder="What should they look at first?" />
        </Modal>
      </Row>
      <Row label="size l (880): wide content (a table, a compare view)" top>
        <Modal inline size="l" title="Skipped files" secondaryAction={{ label: 'Close' }} primaryAction={{ label: 'Upload again' }}><div style={{ height: 200 }} /></Modal>
      </Row>
      <Row label="overlay (one look, no blur)" top>
        <div style={{ position: 'relative', width: 240, height: 160, overflow: 'hidden', background: 'linear-gradient(135deg,#335,#a63)' /* raw-ok: demo backdrop art behind the glass sample */ }}>
          <Overlay inline style={{ inset: '0 0 0 50%' }} />
        </div>
      </Row>
      <Live>
        <Button type="primary" onClick={() => setOpen(true)}>Open modal</Button>
        <Modal open={open} onOpenChange={setOpen} title="Archive this investment?"
          secondaryAction={{ label: 'Cancel', onClick: () => setOpen(false) }} primaryAction={{ label: 'Archive', onClick: () => setOpen(false) }}>
          <Filler h={80}>Esc, the ✕ or a click on the overlay closes it. Tab stays inside.</Filler>
        </Modal>
      </Live>
    </>;
  }

  const Seg = () => <div className="t-body-m-regular" style={{ height: 28, borderRadius: 'var(--radius-control)', background: 'var(--color-surface-secondary)', color: 'var(--color-text-softer)', display: 'flex', alignItems: 'center', padding: '0 var(--space-200)' }}>segmented-control slot</div>;
  const Tabs = () => <div className="t-body-m-regular" style={{ height: 40, color: 'var(--color-text-softer)', display: 'flex', alignItems: 'center', boxShadow: 'inset 0 calc(-1 * var(--border-width-default)) 0 var(--color-border-soft)' }}>tab-organism slot</div>;
```

### Drawer
```jsx
  IFS_GALLERY.push({ name: 'Drawer', figma: 'drawer-organism (4394:21241)', render: () => <SurfDemoDrawer /> });
  function SurfDemoDrawer() {
    const [open, setOpen] = React.useState(false);
    const [blocking, setBlocking] = React.useState(false);
    return <>
      <Row label="small · folded (header only)" top>
        <Drawer inline height={709} title="{title}" tabs={<Tabs />} subtitle="{Subtitle}" segmented={<Seg />} />
        <Drawer inline title="{title}" defaultExpanded={false} />
      </Row>
      <Row label="large (600, the large panel width)" top>
        <Drawer inline height={400} title="{title}" defaultSize="large" subtitle="{Subtitle}" />
      </Row>
      <Live>
        <Button type="primary" onClick={() => setOpen(true)}>Open drawer</Button>
        <Drawer open={open} onOpenChange={setOpen} title="Node details" subtitle="Pump station 4"><Filler>Esc or ✕ closes. The arrows button switches small ↔ large; the diagonal button folds it to the header.</Filler></Drawer>
      </Live>
      <Row label="blocking: dismissible={false} (SF-5, rule 14.14)">
        <Button onClick={() => setBlocking(true)}>Open blocking drawer</Button>
        <Drawer open={blocking} onOpenChange={setBlocking} dismissible={false} overlay="strong" title="Finish the import">
          <Filler h={80}>No ✕ and no collapse; Esc and the overlay click do nothing. The task closes it.</Filler>
          <Button type="primary" onClick={() => setBlocking(false)}>Finish import</Button>
        </Drawer>
      </Row>
    </>;
  }
```

### Panel
```jsx
  IFS_GALLERY.push({ name: 'Panel', figma: 'panel-organism (4305:365421)', render: () => <>
    <Row label="Expanded true / false" top>
      <IFS.Inline gap="600" style={{ height: 420 }}>
        <Panel title="{title}" />
        <Panel title="{title}" defaultExpanded={false} />
        <Panel title="{title}" defaultExpanded={false} dot="error" />
        <Panel title="{title}" defaultExpanded={false} dot="warning" />
      </IFS.Inline>
    </Row>
    <Row label="actions + onClose (✕ instead of collapse)" top>
      <IFS.Inline gap="600" style={{ height: 240 }}>
        <Panel title="Details" showEvidence={false} onClose={() => {}} actions={<Button type="tertiary" size="s" iconLeft="system-plus">Add</Button>} />
      </IFS.Inline>
    </Row>
    <Row label="title as a node: the region is named by it (SF-3, aria-labelledby)" top>
      <IFS.Inline gap="600" style={{ height: 240 }}>
        <Panel title={<>Open questions <IFS.Counter size="s">3</IFS.Counter></>} showEvidence={false} />
      </IFS.Inline>
    </Row>
    <Row label="live"><span className="t-body-m-regular" style={{ color: 'var(--color-text-softer)' }}>The panels above collapse with |→ and expand from the 48px rail’s ←|.</span></Row>
  </> });
```

### Popover
```jsx
  IFS_GALLERY.push({ name: 'Popover', figma: 'popover-organism (4394:56471)', render: () => <>
    <Row label="default" top><Popover inline title="{title}" count={3} search onFilter={() => {}} style={{ height: 360 }} /></Row>
    <Row label="controlled search (clearable)" top><SurfPopoverSearch /></Row>
    <Row label='size="s": compact, small pick lists (3-B, owner Dec 8) · with and without a title' top>
      <Popover inline size="s" title="More filters" count={4}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-150)' }}>{['Shaping', 'Under review', 'Grid reliability', 'Has risk'].map(n => <IFS.Chip key={n}>{n}</IFS.Chip>)}</div>
      </Popover>
      <Popover inline size="s" showClose={false} aria-label="Applied filters">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-150)' }}>{['Shaping', 'Under review'].map(n => <IFS.Chip key={n}>{n}</IFS.Chip>)}</div>
      </Popover>
    </Row>
    <Live>
      <Popover trigger={<Button iconRight="arrow-chevron-down">16 Documents</Button>} title="Documents" count={16} search onFilter={() => {}}>
        <Filler h={80}>Esc, outside click or ✕ closes.</Filler>
      </Popover>
      <Popover trigger={<Button iconRight="arrow-chevron-down">Sort</Button>} showClose={false} size="s">
        <Filler h={40}>No title: the dialog is named by its trigger, "Sort" (SF-4).</Filler>
      </Popover>
    </Live>
  </> });
```

### FloatingBar
```jsx
  IFS_GALLERY.push({ name: 'FloatingBar', figma: 'floating-bar-organism (7405:22521)', render: () => <SurfDemoFloatingBar /> });
  function SurfDemoFloatingBar() {
    const [open, setOpen] = React.useState(false);
    const [n, setN] = React.useState(675);
    const badge = <span className="t-label-m-medium" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-100)', height: 16, padding: '0 var(--space-150)', borderRadius: 'var(--radius-pill)', background: 'var(--color-background-danger-soft)', boxShadow: 'inset 0 0 0 var(--border-width-default) var(--color-border-soft)', color: 'var(--color-text-danger)' }}>● 3</span>;
    return <>
      <Row label="default"><FloatingBar inline category="Folder" item="Item" badge={badge} secondaryAction={{ label: 'View details' }} primaryAction={{ label: 'Study area' }} onClose={() => {}} /></Row>
      <Live>
        <Button type="primary" onClick={() => { setN(675); setOpen(true); }}>Select 675 assets</Button>
        <Button disabled={!open} disabledReason={false} onClick={() => setN(v => v + 1)}>Add one more</Button>
        <span className="t-body-m-regular" style={{ color: 'var(--color-text-softer)' }}>Announced once when it appears and when the item changes (SF-1). Tab reaches it once; ← / → and Home / End move across its buttons (SF-2).</span>
        <FloatingBar open={open} category="Selected" item={`${n} assets`} secondaryAction={{ label: 'View details' }} primaryAction={{ label: 'Study area' }} onClose={() => setOpen(false)} />
      </Live>
    </>;
  }
}
```

