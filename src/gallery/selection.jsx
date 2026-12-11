import React from 'react';
import { IFS } from '../components/index.js';

const IFS_GALLERY = [];
export default IFS_GALLERY;

{
  const { Menu, Select, MultiSelect, Combobox, SegmentedControl, Chip, ChipRow, Calendar, DatePicker, TimePicker } = IFS;
  const Row = ({ label, children, style }) => <div className="g-row" style={style}><span className="g-label t-body-m-regular">{label}</span>{children}</div>;
  const LONG = 'Scenario Pricing Model Affected by Various Customer segments';
  const OPTS = ['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echo', 'Foxtrot', 'Golf', 'Hotel', LONG].map((l, i) => ({ value: i + 1, label: l }));
  const W = { width: 220 };
  // 3-D (owner Dec 8): quiet is a variant (the old size s); m / l / xl are the field heights
  const sizes = ['quiet', 'm', 'l', 'xl'];
  const sz = z => (z === 'quiet' ? { variant: 'quiet' } : { size: z });
  const triggerStates = [
    ['default', {}], ['hover', { state: 'hover' }], ['focus', { state: 'focus' }], ['open', { state: 'open' }],
    ['loading', { loading: true, defaultValue: 1 }], ['filled', { defaultValue: 1 }], ['overflow', { defaultValue: 9 }],
    ['error', { error: 'Select an option' }], ['error text + description (m / l / xl)', { error: 'Select a type' }], ['description', { description: 'Sets who approves it next.' }],
    ['warning (2-C, m / l / xl)', { defaultValue: 1, warning: 'Alpha is on leave until Mar 2. You can still save.' }],
    ['read-only (2-A)', { defaultValue: 1, readOnly: true }],
    ['disabled', { disabled: true }], ['required (rule 14.4)', { required: true }],
  ];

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

  const seg = (n, extra = {}) => ['Overview', 'Details', 'History', 'Files', 'Notes'].slice(0, n).map((l, i) => ({ value: i, label: l, iconLeft: 'system-star-favourite', iconRight: 'system-heart', counter: 3, ...extra }));
  IFS_GALLERY.push({ name: 'SegmentedControl', figma: 'segmented-control-organism (1387:244501) · segmented-control-atom (1387:244511)', render: () => <>
    {[2, 3, 4, 5].map(n => <Row key={n} label={`number ${n}`}><SegmentedControl size="m" aria-label="View" options={seg(n)} /><SegmentedControl size="s" aria-label="View" options={seg(n)} /></Row>)}
    {['m', 's'].map(z => <Row key={z} label={`states ${z}`}>
      {[undefined, 'hover', 'pressed', 'focus'].map(s => <SegmentedControl key={s || 'd'} size={z} defaultValue={0} aria-label="Sample options" options={[{ value: 0, label: 'label', iconLeft: 'system-star-favourite', iconRight: 'system-heart', counter: 3, state: s }, { value: 1, label: 'label', iconLeft: 'system-star-favourite', iconRight: 'system-heart', counter: 3, state: s }]} />)}
      <SegmentedControl size={z} defaultValue={0} aria-label="Sample options" options={[{ value: 0, label: 'label', counter: 3, disabled: true }, { value: 1, label: 'label', counter: 3, disabled: true }]} />
    </Row>)}
    <Row label="fullWidth (355)"><div style={{ width: 355 }}><SegmentedControl size="s" fullWidth aria-label="Panel view" options={[{ value: 0, label: 'Versions' }, { value: 1, label: 'Approvals', counter: 2 }]} /></div></Row>
  </> });

  const MENU = [
    { title: 'Actions' },
    { label: 'Rename', icon: 'system-edit-rename', shortcut: '⌘R' },
    { label: 'Duplicate', icon: 'duplicate', shortcut: '⌘D' },
    { label: 'Compare', icon: 'compare', disabled: true, reason: 'Compare needs two versions' },
    { label: 'Pinned', icon: 'chat-pin', selected: true },
    { divider: true },
    { label: 'Delete', icon: 'system-trash-delete', danger: true },
  ];
  const REVIEWERS = two => [{ title: 'Your team' }, { label: 'Jordan Park', description: two ? 'Portfolio owner · Grid reliability' : undefined, selected: true },
    { label: 'Mahsa Rahimi', description: two ? 'Analyst · Asset strategy' : undefined, selected: false },
    { title: 'Finance' }, { label: 'Lee Chen', description: two ? 'Capital planning' : undefined, selected: false, state: 'hover' }, { label: 'Priya Natarajan', description: two ? 'Controller' : undefined, selected: false }];
  const REVIEWER_OPTS = [{ title: 'Your team' }, { value: 1, label: 'Jordan Park', description: 'Portfolio owner · Grid reliability' }, { value: 2, label: 'Mahsa Rahimi', description: 'Analyst · Asset strategy' },
    { title: 'Finance' }, { value: 3, label: 'Lee Chen', description: 'Capital planning' }, { value: 4, label: 'Priya Natarajan', description: 'Controller' }];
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

  const FILTERS = ['North region', 'FY27', 'Over $1M', 'Shaping', 'Under review', 'Grid reliability', 'Owner: Jordan Park', 'Has risk'];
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

  const feb = new Date(2026, 1, 1);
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

  IFS_GALLERY.push({ name: 'TimePicker', figma: 'Time picker (Composition 15497:12972 · anatomy 15497:13020)', render: () => <>
    <Row label="default · applied · error" style={{ alignItems: 'flex-start' }}>
      <div style={{ width: 240 }}><TimePicker label="Start time" /></div>
      <div style={{ width: 240 }}><TimePicker label="Start time" defaultValue="09:30" /></div>
      <div style={{ width: 240 }}><TimePicker label="Start time" error="Enter a time, for example 9:30 AM" /></div>
    </Row>
    <Row label="24-hour clock" style={{ alignItems: 'flex-start' }}><div style={{ width: 240 }}><TimePicker label="Start time" hour12={false} defaultValue="15:45" /></div></Row>
    <Row label="required (rule 14.4)" style={{ alignItems: 'flex-start' }}><div style={{ width: 240 }}><TimePicker label="Start time" required /></div></Row>
  </> });
}
