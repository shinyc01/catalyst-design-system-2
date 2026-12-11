import React from 'react';
import { IFS } from '../components/index.js';

const IFS_GALLERY = [];
export default IFS_GALLERY;

{
  const { TextField, TextArea, NumberField, Search, Checkbox, CheckboxGroup, Radio, RadioGroup, Switch } = IFS;
  const Row = ({ label, children }) => <div className="g-row" style={{ alignItems: 'flex-start' }}><span className="g-label t-body-m-regular">{label}</span>{children}</div>;
  const W = { width: 384 };
  const long = 'hat’s how our current pricing model impacts different companies';
  const fieldStates = (C, size) => [
    ['default', {}],
    ['hover', { state: 'hover' }],
    ['focus / typing', { state: 'typing', defaultValue: 'place' }],
    ['filled', { defaultValue: 'placeholder' }],
    ['overflow', { defaultValue: long }],
    ['error (edge + icon + message, rule 9.3)', { error: true, defaultValue: 'placeholder' }],
    ['warning (2-C, Dec 8)', { warning: 'Another investment has this name. You can still save.', defaultValue: 'placeholder' }],
    ['read-only (2-A, Dec 7)', { readOnly: true, defaultValue: 'placeholder' }],
    ['disabled', { disabled: true, defaultValue: 'placeholder' }],
    ['focus (keyboard)', { state: 'focus' }],
    ['cooper', { cooper: true }],
    ['cooper writing (IF-U3: typing caret, no loader; aria-busy)', { cooperWriting: true, defaultValue: 'place' }],
    ['required (rule 14.4)', { required: true }],
  ].map(([n, p]) => (
    <Row key={n} label={n}>
      {['l', 'm'].map(z => <C key={z} size={z} style={W} label="{heading-input}" hint="More info" placeholder="{placeholder}" description="{text}" {...p} />)}
    </Row>
  ));

  // IF-U3 (owner Dec 8): Cooper writes in real time. A simulated stream: the screen grows `value` in chunks of a few words with cooperWriting
  // on; the kit types it out letter by letter with a caret. Then it keeps `cooper` so the mark stays until the first edit (IF-5).
  const CooperStream = ({ C, text, ...p }) => {
    const words = React.useMemo(() => text.split(' '), [text]);
    const [n, setN] = React.useState(-1);
    const [val, setVal] = React.useState('');
    const timer = React.useRef();
    React.useEffect(() => () => clearInterval(timer.current), []);
    const start = () => {
      clearInterval(timer.current); setN(0); setVal('');
      let i = 0;
      timer.current = setInterval(() => { i = Math.min(words.length, i + 3); setN(i); setVal(words.slice(0, i).join(' ')); if (i >= words.length) { clearInterval(timer.current); setN(-1); } }, 400);
    };
    return <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-200)', alignItems: 'flex-start' }}>
      <C style={W} {...p} value={val} onChange={v => setVal(v)} cooperWriting={n >= 0} cooper={n < 0 && val !== ''} />
      <IFS.Button type="secondary" size="s" onClick={start} disabled={n >= 0}>Write with Cooper</IFS.Button>
    </div>;
  };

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

  const cbStates = [undefined, 'hover', 'pressed', 'focus'];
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
}

// Form (owner Dec 11): a whole form, like AppShell for the frame. IFS.Form locks its fields while it saves (busy), RequiredNote sits
// at the top, required fields show *, a missing value says what's needed (14.21), focusFirstError moves focus and reads the count (9.19).
{
  const { Form, RequiredNote, TextField, TextArea, NumberField, Select, Checkbox, Button } = IFS;
  const Row = ({ label, children }) => <div className="g-row" style={{ alignItems: 'flex-start' }}><span className="g-label t-body-m-regular">{label}</span>{children}</div>;
  const FILLED = { name: 'Substation 12 refurb', portfolio: 'Substations', budget: 1200000, notes: '', notify: true };
  const EMPTY = { name: '', portfolio: null, budget: null, notes: '', notify: true };
  const ExampleForm = ({ start = 'filled' }) => {
    const ref = React.useRef(null);
    const [v, setV] = React.useState(start === 'errors' ? EMPTY : FILLED);
    const [tried, setTried] = React.useState(start === 'errors');
    const [busy, setBusy] = React.useState(start === 'saving');
    const set = k => x => setV(o => ({ ...o, [k]: x }));
    const err = {
      name: tried && !v.name.trim() ? 'Enter a name.' : undefined,
      portfolio: tried && !v.portfolio ? 'Choose a portfolio.' : undefined,
      budget: tried && v.budget == null ? 'Enter a budget.' : undefined,
    };
    const save = e => {
      if (e && e.preventDefault) e.preventDefault();
      setTried(true);
      if (!v.name.trim() || !v.portfolio || v.budget == null) { setTimeout(() => IFS.focusFirstError(ref.current), 0); return; }
      setBusy(true);
      setTimeout(() => { setBusy(false); setTried(false); }, 1600);
    };
    return (
      <div ref={ref} style={{ width: 448 }}>
        <Form busy={busy} onSubmit={save} noValidate aria-label="New investment">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-400)' }}>
            <RequiredNote />
            <TextField label="Investment name" required value={v.name} onChange={set('name')} error={err.name} />
            <Select label="Portfolio" required options={['Substations', 'Fleet', 'Transmission', 'Facilities']} value={v.portfolio} onChange={set('portfolio')} error={err.portfolio} />
            <NumberField label="Budget" required format="money" value={v.budget} onChange={set('budget')} error={err.budget} description="The total over the plan period." />
            <TextArea label="Notes" size="m" value={v.notes} onChange={set('notes')} />
            <Checkbox checked={v.notify} onChange={() => setV(o => ({ ...o, notify: !o.notify }))}>Tell the portfolio owner when it’s saved</Checkbox>
            <div style={{ display: 'flex', gap: 'var(--space-200)' }}>
              <Button type="primary" loading={busy} onClick={save}>Save</Button>
              <Button type="tertiary" disabled={busy} disabledReason="Wait for the save to finish." onClick={() => { setV(FILLED); setTried(false); }}>Cancel</Button>
            </div>
          </div>
        </Form>
      </div>
    );
  };
  IFS_GALLERY.push({ name: 'Form', figma: 'Form card (Figma Forms page; IF-17 to IF-20); not a component of its own in Figma', render: () => <>
    <Row label="a form (try it: clear a required field and Save)"><ExampleForm /></Row>
    <Row label="saved with fields missing"><ExampleForm start="errors" /></Row>
    <Row label="while it saves (busy: read-only fields, loader on Save)"><ExampleForm start="saving" /></Row>
  </> });
  IFS_GALLERY.push({ name: 'RequiredNote', figma: 'Form card: the note at the top (IF-17, rule 14.4)', render: () => <>
    <Row label="default text"><RequiredNote /></Row>
  </> });
}

// Label (owner Dec 11): the field label on its own, the same look as a TextField's label.
{
  const { Label, TextField, Checkbox, Slider } = IFS;
  const Row = ({ label, children }) => <div className="g-row" style={{ alignItems: 'flex-start' }}><span className="g-label t-body-m-regular">{label}</span>{children}</div>;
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
}
