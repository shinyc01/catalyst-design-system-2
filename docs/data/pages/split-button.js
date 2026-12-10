/* SplitButton page spec (Dec 10 page format, as Button). Every visual is the real kit (IFS.SplitButton). Labels from the kit
   gallery and the approval pattern: "Approve" ▾ "Request revisions", "Publish" ▾ "Publish and notify", "Schedule". */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-200)' } }, ...kids);
  const APPROVE = [{ label: 'Request revisions', description: 'Send it back to the author to revise.' }];
  const PUBLISH = [{ label: 'Publish and notify' }, { label: 'Schedule' }];
  const S = (p, text) => h(I.SplitButton, Object.assign({ onClick: () => {} }, p), text);
  const TYPES = [{ value: 'primary', label: 'Primary' }, { value: 'secondary', label: 'Secondary' }];
  return {
    name: 'SplitButton',
    playground: {
      controls: [
        { prop: 'type', label: 'Variant', kind: 'segmented', default: 'primary', options: TYPES },
        { prop: 'size', label: 'Size', kind: 'segmented', default: 's', options: [{ value: 'l', label: 'L' }, { value: 'm', label: 'M' }, { value: 's', label: 'S' }] },
        { prop: 'disabled', label: 'Disabled', kind: 'switch', default: false },
      ],
      render: (p, act) => S({ type: p.type, size: p.size, disabled: p.disabled, disabledReason: p.disabled ? 'Only reviewers can approve' : undefined,
        onClick: () => act('Pressed “Approve”'), items: APPROVE.map(it => ({ ...it, onClick: () => act(`Picked “${it.label}”`) })) }, 'Approve'),
      code: p => `<IFS.SplitButton${p.type !== 'primary' ? ` type="${p.type}"` : ''}${p.size !== 's' ? ` size="${p.size}"` : ''}${p.disabled ? ' disabled disabledReason="Only reviewers can approve"' : ''} onClick={…} items={[{ label: 'Request revisions', onClick: … }]}>Approve</IFS.SplitButton>`,
    },
    live: {
      'v-primary': () => S({ items: APPROVE }, 'Approve'),
      'v-secondary': () => S({ type: 'secondary', items: PUBLISH }, 'Publish'),
      'v-plain': () => S({ type: 'secondary' }, 'Publish'),
      's-l': () => S({ size: 'l', items: APPROVE }, 'Approve'),
      's-m': () => S({ size: 'm', items: APPROVE }, 'Approve'),
      's-s': () => S({ size: 's', items: APPROVE }, 'Approve'),
    },
    states: {
      default: 'primary',
      variants: TYPES,
      items: [
        { name: 'Rest', text: 'Two halves: the main action and the caret.', render: t => S({ type: t, items: APPROVE }, 'Approve') },
        { name: 'Disabled', text: 'Both halves, with a reason in a tooltip (rule 9.10).', render: t => S({ type: t, disabled: true, disabledReason: 'Only reviewers can approve', items: APPROVE }, 'Approve') },
        { name: 'Done', text: 'After the action: disabled, with a check and the outcome as its label.', render: t => S({ type: t, disabled: true, disabledReason: false /* F5 (owner Dec 10): a plain disable, the done label says why */, iconLeft: 'system-check' }, 'Approved') },
      ],
    },
    anatomy: {
      render: () => S({ type: 'secondary', size: 'm', items: PUBLISH }, 'Publish'),
      parts: [
        { selector: '.ifs-split-button', below: true, at: 'start' },
        { selector: '.ifs-split-button > .ifs-button' },
        { selector: '.ifs-split-button .ifs-icon-button' },
      ],
    },
  };
})();
