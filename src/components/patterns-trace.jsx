import React from 'react';
import { IFS } from './registry.js';

// Pattern: System Confidence · Trace Report · Readiness Evaluation (Patterns file KmmVU2D0kqWr0dC1xXNzWw, page 12:121114).
// No new IFS DS components: every part is an IFS DS component the kit already has (content-card-organism, pagination-organism,
// segmented-control-organism, status-readiness-molecule, progress-ring-molecule, counter-atom, text-field-organism, button,
// icon-button-arrow, drawer-organism, sidebar-organism → Panel). This file holds the pattern composites and their behaviour.
// Readiness Evaluation reuses IFS.ReadinessEvaluation (patterns-approval).

const cx = (...a) => a.filter(Boolean).join(' ');

/* ------------------------------------------------------------------------------------------ */
// Default issue kinds. value = issue.kind; indicator = Indicator type in the readiness rows; progress = word after the
// percentage in the pager ("resolved" for issues that need a fix, "reviewed" for read-and-acknowledge ones, matching **Mark as reviewed**).
const CONFIDENCE_KINDS = [
  { value: 'question', label: 'Open questions', indicator: 'red', tooltip: 'Errors', progress: 'resolved', dot: 'error' },
  { value: 'warning', label: 'Warnings', indicator: 'orange', tooltip: 'Warnings', progress: 'reviewed', dot: 'warning' },
];
const TRACE_KINDS = [
  { value: 'error', label: 'Errors', indicator: 'red', tooltip: 'Errors', progress: 'resolved', dot: 'error' },
  { value: 'warning', label: 'Warnings', indicator: 'orange', tooltip: 'Warnings', progress: 'resolved', dot: 'warning' },
  { value: 'note', label: 'Notes', indicator: 'gray', tooltip: 'Notes', progress: 'reviewed' },
];

const isDone = s => !!(s && (s.applied || s.answer || s.file || s.viewed));

// Pattern helper: issue-report state hook — built on React state (no Figma component). Controller for both panels. Issues: [{ id, kind, title, description, gate, solutions: [{ id, title, description,
// recommended }], upload, answer, okay, status }]. The card layout follows the data (Figma "the system decides"):
// solutions → "Solutions" list; upload / answer → the action buttons; okay → a single **Mark as reviewed** button (acknowledges a non-blocking warning or note; audit run 2 B-09, decided Nov 26).
// status = { applied (solution id), answer (text), file (name), uploading, viewed } — any of the first four (or viewed)
// resolves the issue. gates = [{ id, label }] for the readiness rows; an issue with `gate` counts against that gate.
// Returns state + actions; pass it as `controller` to the components below.
function useIssueReport({ issues = [], kinds = CONFIDENCE_KINDS, gates = [], defaultKind, uploadDelay = 1200, onResolvedAll } = {}) {
  const [status, setStatus] = React.useState(() => Object.fromEntries(issues.filter(i => i.status).map(i => [i.id, i.status])));
  const present = kinds.filter(k => issues.some(i => i.kind === k.value));
  const [kindState, setKindState] = React.useState(defaultKind);
  const kind = present.some(k => k.value === kindState) ? kindState : (present[0] && present[0].value);
  const [page, setPage] = React.useState(1);
  const [view, setView] = React.useState('detail');
  const [answering, setAnswering] = React.useState(null);
  const timers = React.useRef([]);
  const [revealKey, setRevealKey] = React.useState(0);
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const resolved = id => isDone(status[id]);
  const list = issues.filter(i => i.kind === kind);
  const current = list[Math.min(page, list.length) - 1] || null;
  const kindOf = v => kinds.find(k => k.value === v) || {};
  const set = (id, patch) => setStatus(s => ({ ...s, [id]: { ...s[id], ...patch } }));

  const gateRows = gates.map(g => {
    const its = issues.filter(i => i.gate === g.id);
    const done = its.every(i => resolved(i.id));
    const indicators = kinds.filter(k => its.some(i => i.kind === k.value)).map(k => {
      const ks = its.filter(i => i.kind === k.value);
      const n = ks.filter(i => resolved(i.id)).length;
      // rule 8.35: "2/3" only inside the compact pill; screen readers hear "2 of 3 resolved" (audit run 2 B-12)
      return { kind: k.value, type: k.indicator, tooltip: k.tooltip, label: `${n}/${ks.length}`, srLabel: `${n} of ${ks.length} ${k.progress || 'resolved'}` };
    });
    return { ...g, done, indicators };
  });
  const passed = gateRows.filter(g => g.done).length;
  const readiness = gates.length ? Math.round((passed / gates.length) * 100) : 100;
  const allResolved = issues.every(i => resolved(i.id));
  const open = issues.filter(i => !resolved(i.id));
  const dotKind = kinds.find(k => k.dot && open.some(i => i.kind === k.value));

  const was = React.useRef(allResolved);
  React.useEffect(() => { if (allResolved && !was.current && onResolvedAll) onResolvedAll(); was.current = allResolved; }, [allResolved]);

  return {
    issues, kinds, present, kind, list, current, page, view, status, answering, gates: gateRows, readiness, allResolved,
    dot: dotKind ? dotKind.dot : null, kindOf, resolved,
    percent: list.length ? Math.round((list.filter(i => resolved(i.id)).length / list.length) * 100) : 0,
    // Switching list or filter resets the position to 1; the percentage describes the list, so it carries on (Figma note).
    setKind: k => { setKindState(k); setPage(1); setView('detail'); setAnswering(null); },
    setPage: p => { setPage(p); setAnswering(null); },
    showAll: () => { setView('list'); setAnswering(null); },
    open: index => { setPage(index + 1); setView('detail'); },
    // Rule 14.4 (Nov 26): the primary action stays enabled; when it is pressed with items still open, show the first open item (its list,
    // the detail view) and bring the panel into view; returns how many are open so the screen can announce the count. revealKey tells the panel.
    revealKey,
    showFirstOpen: () => {
      const first = issues.find(i => !resolved(i.id));
      if (!first) return 0;
      setKindState(first.kind); setPage(issues.filter(i => i.kind === first.kind).indexOf(first) + 1); setView('detail'); setAnswering(null);
      setRevealKey(k => k + 1);
      return issues.filter(i => !resolved(i.id)).length;
    },
    apply: (id, solutionId) => set(id, { applied: solutionId }),
    undo: id => set(id, { applied: null, answer: null, file: null, uploading: false }),
    startAnswer: id => setAnswering(id),
    cancelAnswer: () => setAnswering(null),
    answer: (id, text) => { if (!text.trim()) return; set(id, { answer: text.trim() }); setAnswering(null); },
    upload: (id, name) => {
      set(id, { uploading: true });
      timers.current.push(setTimeout(() => set(id, { uploading: false, file: name }), uploadDelay));
    },
    acknowledge: id => set(id, { viewed: true }),
    reset: () => { setStatus(Object.fromEntries(issues.filter(i => i.status).map(i => [i.id, i.status]))); setPage(1); setView('detail'); setAnswering(null); },
  };
}

/* ------------------------------------------------------------------------------------------ */
// Pattern helper: solution / applied / answered row — built from ContentCard, Icon, IconButton. Patterns (30:73116 recommended, 30:73123 plain,
// 30:76630 applied, 30:78117 answered). M card, 12 padding, radius 8, --color-border-soft stroke. recommended = Cooper's pick:
// cooper-system-icon (Insight) + "cooper/Insight/text" gradient title on --color-cooper-background-soft.
// Props: title, description, recommended, onSelect (click applies it), onUndo (shows the arrow-back-up icon-button;
// Figma "the cancel button appears on hover"), undoLabel, loading (Figma uploading state, 40px; the one skeleton look, L1), state (gallery: hover).
function IssueSolution({ title, description, recommended, onSelect, onUndo, undoLabel = 'Cancel', loading, state, className, ...rest }) {
  const uid = React.useId();
  if (loading) return <div role="img" className={cx('ifs-trc-solution--loading', 'ifs-sk', className)} aria-busy="true" aria-label="Uploading" {...rest} />; // A11Y M5: a label needs a role
  const text = (
    <span className="ifs-trc-solution__body">
      {recommended && <IFS.Icon name="cooper-system-icon" variant="Insight" size={12} className="ifs-trc-solution__cooper" />}
      <span className="ifs-trc-solution__text">
        <span className={cx('ifs-trc-solution__title', recommended && 'ifs-trc-solution__title--cooper')}>{title}</span>
        {description && <span id={`${uid}-desc`} className="ifs-trc-solution__desc" aria-hidden={onSelect ? 'true' : undefined}>{description}</span>}
      </span>
      {onSelect && <span id={`${uid}-apply`} hidden>Apply.</span>}
    </span>
  );
  return (
    <IFS.ContentCard className={cx('ifs-trc-solution', recommended && 'ifs-trc-solution--recommended', onUndo && 'ifs-trc-solution--applied', className)}
      title={text} onClick={onSelect} state={state} /* WCAG 2.5.3 (audit Nov 30): named by its title alone; "Apply" and the description are its description */
      aria-label={onSelect && typeof title === 'string' ? title : undefined} aria-describedby={onSelect ? [`${uid}-apply`, description && `${uid}-desc`].filter(Boolean).join(' ') : undefined}
      iconButton={onUndo ? { icon: 'arrow-back-up', label: undoLabel, onClick: onUndo } : undefined} {...rest} />
  );
}

// Pattern helper: "All" list row — built from ContentCard, Counter, Icon. Patterns (30:75771 / 12:177000): counter-atom S with the position,
// the issue title (Body/M/regular, --color-text-soft) and a 12px status-success-filled when resolved. Click opens the item.
function IssueListItem({ number, title, resolved, onClick, state, className, ...rest }) {
  return (
    <IFS.ContentCard className={cx('ifs-trc-item', className)} onClick={onClick} state={state}
      title={<span className="ifs-trc-item__row">
        <IFS.Counter size="s">{number}</IFS.Counter>
        <span className="ifs-trc-item__title">{title}</span>
        {resolved && <IFS.Icon name="status-success-filled" size={12} className="ifs-trc-item__check" title="Resolved" />}
      </span>} {...rest} />
  );
}

// Pattern helper: My-answer input — built from TextField M (State=Typing, ✕ + ✓ on the right). Patterns (30:77533).
// Enter or ✓ submits, Esc or ✕ cancels. Props: value / defaultValue / onChange, onSubmit(text), onCancel, placeholder (none by default, rule 8.46; the name is "My answer").
function IssueAnswerField({ value, defaultValue = '', onChange, onSubmit, onCancel, placeholder, autoFocus = true, className }) {
  const [inner, setInner] = React.useState(defaultValue);
  const v = value !== undefined ? value : inner;
  const setV = t => { if (value === undefined) setInner(t); onChange && onChange(t); };
  const submit = () => { if (v.trim() && onSubmit) onSubmit(v); };
  return (
    <IFS.TextField size="m" className={cx('ifs-trc-answer', className)} value={v} onChange={setV} placeholder={placeholder} autoFocus={autoFocus}
      aria-label="My answer" onKeyDown={e => { if (e.key === 'Enter') submit(); if (e.key === 'Escape') onCancel && onCancel(); }}
      suffix={<span className="ifs-trc-answer__actions">
        <IFS.IconButton icon="system-close" label="Cancel" type="ghost" size="s" onClick={onCancel} />
        <IFS.IconButton icon="system-check" label="Save answer" type="ghost" size="s" disabled={!v.trim()} onClick={submit} />
      </span>} />
  );
}

/* ------------------------------------------------------------------------------------------ */
// Pattern helper: issue-kind switch — built from SegmentedControl. Segmented control between issue kinds (Figma: segmented-control-organism with counters; M, rule 14.15). Hidden when only one kind has
// items (Figma: "when one of the types is completely missing, the segmented control is hidden").
function IssueKindSwitch({ controller: c, className }) {
  if (c.present.length < 2) return null;
  return (
    <IFS.SegmentedControl size="m" fullWidth className={cx('ifs-trc-kinds', className)} value={c.kind} onChange={c.setKind} aria-label="Issue type"
      options={c.present.map(k => ({ value: k.value, label: k.label, counter: c.issues.filter(i => i.kind === k.value).length }))} />
  );
}

// Pattern helper: item-by-item walkthrough — built from Pager (progress="resolved"), IssueSolution, IssueListItem, IssueAnswerField, Button. The walkthrough (Figma: pagination-organism + title + card). detail view: pager (n / total, % resolved,
// "All", ‹ ›), the issue, then its card; list view ("All"): numbered rows, a click opens that item.
// Props: controller (useIssueReport), solutionsLabel / appliedLabel / answeredLabel (captions), accept (file picker).
function IssueNavigator({ controller: c, accept, className }) {
  const fileRef = React.useRef(null);
  const issue = c.current;
  if (c.view === 'list') {
    return (
      <div className={cx('ifs-trc-nav', 'ifs-trc-nav--list', className)} role="list" aria-label={`${(c.kindOf(c.kind).label || 'Issues')}`}>
        {c.list.map((it, i) => <div role="listitem" key={it.id}><IssueListItem number={i + 1} title={it.title} resolved={c.resolved(it.id)} onClick={() => c.open(i)} /></div>)}
      </div>
    );
  }
  if (!issue) return null;
  const st = c.status[issue.id] || {};
  const done = c.resolved(issue.id);
  const applied = st.applied && (issue.solutions || []).find(s => s.id === st.applied);
  const caption = t => <div className="ifs-trc-caption">{t}</div>;
  let body = null;
  if (applied) body = <div className="ifs-trc-section">{caption('Applied')}
    <IssueSolution title={applied.title} description={applied.description} recommended={applied.recommended} onUndo={() => c.undo(issue.id)} /></div>;
  else if (st.uploading) body = <div className="ifs-trc-section">{caption('Answered')}<IssueSolution loading /></div>;
  else if (st.answer || st.file) body = <div className="ifs-trc-section">{caption('Answered')}
    <IssueSolution title={st.answer || st.file} onUndo={() => c.undo(issue.id)} /></div>;
  else if (!st.viewed) {
    const sols = issue.solutions || [];
    const actions = issue.upload || issue.answer;
    body = <>
      {sols.length > 0 && <div className="ifs-trc-section">{caption('Solutions')}
        <div className="ifs-trc-solutions">{sols.map(s => <IssueSolution key={s.id} {...s} onSelect={() => c.apply(issue.id, s.id)} />)}</div></div>}
      {actions && (c.answering === issue.id
        ? <div className="ifs-trc-actions"><IssueAnswerField onSubmit={t => c.answer(issue.id, t)} onCancel={c.cancelAnswer} /></div>
        : <div className="ifs-trc-actions">
          {issue.upload && <IFS.Button type="tertiary" size="m" iconLeft="system-upload" onClick={() => fileRef.current && fileRef.current.click()}>Upload file</IFS.Button>}
          {issue.answer && <IFS.Button type="tertiary" size="m" iconLeft="system-plus" onClick={() => c.startAnswer(issue.id)}>Add my answer</IFS.Button>}
          <input ref={fileRef} type="file" hidden accept={accept} onChange={e => { const f = e.target.files && e.target.files[0]; if (f) c.upload(issue.id, f.name); e.target.value = ''; }} />
        </div>)}
      {issue.okay && <div className="ifs-trc-section"><IFS.Button type="secondary" size="m" iconLeft="system-check" className="ifs-trc-okay" onClick={() => c.acknowledge(issue.id)}>Mark as reviewed</IFS.Button></div>}
    </>;
  }
  return (
    <div className={cx('ifs-trc-nav', className)}>
      <IFS.Pager progress="resolved" page={c.page} total={c.list.length} onChange={c.setPage} complete={done} percent={c.percent}
        progress={c.kindOf(c.kind).progress} onShowAll={c.showAll} showAllLabel="All" />
      <div className="ifs-trc-issue">
        <h3 className="ifs-trc-issue__title">{issue.title}</h3>
        {issue.description && <p className="ifs-trc-issue__desc">{issue.description}</p>}
      </div>
      {body}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ */
// Pattern helper: approval-readiness gates — built from ProgressRing, ReadinessStatus, Indicator, Tooltip. "Approval readiness" + one status-readiness-molecule per gate (Figma: content-card top slot, 30:73048). Passed gates read
// "Passed"; open ones show an XS indicator per kind, "resolved/total", with the kind as tooltip ("The tooltip appears on hover").
function ConfidenceGates({ controller: c, label = 'Approval readiness', className }) {
  return (
    <div className={cx('ifs-trc-gates', className)}>
      <div className="ifs-trc-gates__head">
        <span>{label}</span>
        <span className="ifs-trc-gates__pct"><IFS.ProgressRing value={c.readiness} size={16} label={label} />{c.readiness}%</span>
      </div>
      <div className="ifs-trc-gates__list">
        {c.gates.map(g => g.done
          ? <IFS.ReadinessStatus key={g.id} type="done" end="Passed">{g.label}</IFS.ReadinessStatus>
          : <IFS.ReadinessStatus key={g.id} type="in-progress" right={<span className="ifs-trc-gates__inds">
            {g.indicators.map(d => <IFS.Tooltip key={d.kind} content={d.tooltip} type="top" arrow="right">
              <span tabIndex={0} className="ifs-trc-gates__ind"><IFS.Indicator size="xs" type={d.type}><span aria-hidden="true">{d.label}</span><span className="ifs-sr-only">{d.srLabel || d.label}</span></IFS.Indicator></span>
            </IFS.Tooltip>)}
          </span>}>{g.label}</IFS.ReadinessStatus>)}
      </div>
    </div>
  );
}


// Pattern helper: System Confidence panel — built from Panel, ContentCard, ConfidenceGates, IssueKindSwitch, IssueNavigator. Patterns (30:72985) — the author's right-hand panel on Review screens: approval readiness
// (gates) and the open questions / warnings to walk through. Panel (sidebar-organism) holding one content card.
// Props: controller, title, expanded / defaultExpanded / onExpandedChange (collapsed → 48px rail with status dot),
// onEvidence (round Cooper button), accept (upload types).
function SystemConfidence({ controller: c, title = 'System confidence', expanded, defaultExpanded = true, onExpandedChange, onEvidence, accept, className, style }) {
  const [inner, setInner] = React.useState(defaultExpanded);
  const isExp = expanded !== undefined ? expanded : inner;
  const setExp = v => { if (expanded === undefined) setInner(v); onExpandedChange && onExpandedChange(v); };
  const tag = React.useRef('ifs-trc-r' + Math.random().toString(36).slice(2, 8)).current;
  React.useEffect(() => {
    if (!c.revealKey) return;
    setExp(true);
    requestAnimationFrame(() => {
      const el = document.querySelector('.' + tag);
      if (!el) return;
      el.scrollIntoView({ block: 'nearest' });
      const target = el.querySelector('.ifs-trc-issue__title') || el.querySelector('.ifs-trc-issue');
      if (target) { if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1'); target.scrollIntoView({ block: 'nearest' }); target.focus({ preventScroll: true }); }
    });
  }, [c.revealKey]);
  return (
    <IFS.Panel title={title} expanded={isExp} onExpandedChange={setExp} dot={c.dot || undefined} onEvidence={onEvidence}
      className={cx(isExp && 'ifs-trc-panel', tag, className)} style={style}>
      <IFS.ContentCard className="ifs-trc-card"
        title={<ConfidenceGates controller={c} />}
        bottom={c.issues.length > 0 && <div className={cx('ifs-trc-card__issues', c.present.length > 1 && 'has-kinds')}>
          {c.present.length > 1 && <div className="ifs-trc-card__kinds"><IssueKindSwitch controller={c} /></div>}
          <IssueNavigator controller={c} accept={accept} />
        </div>} />
    </IFS.Panel>
  );
}

// Pattern helper: Trace Report — built from Drawer / Panel, IssueKindSwitch, IssueNavigator, Button. Patterns (12:176606 drawer, 12:176205 sidebar) — appears after a change the system considers
// incorrect. type drawer = floating drawer-organism over a canvas (collapse only, never closes); sidebar = Panel (collapse
// to rail). onUndo adds the footer "Undo" (Tertiary L) that reverts the change. Closes itself: the parent unmounts it when
// controller.allResolved (use useIssueReport onResolvedAll).
// Props: controller, type drawer|sidebar, title, expanded / defaultExpanded / onExpandedChange, onUndo, accept, className, style.
function TraceReport({ controller: c, type = 'drawer', title = 'Trace report', expanded, defaultExpanded = true, onExpandedChange, onUndo, accept, className, style }) {
  const [inner, setInner] = React.useState(defaultExpanded);
  const isExp = expanded !== undefined ? expanded : inner;
  const setExp = v => { if (expanded === undefined) setInner(v); onExpandedChange && onExpandedChange(v); };
  const footer = onUndo && <div className="ifs-trc-report__footer"><IFS.Button type="tertiary" size="l" iconLeft="arrow-back-up" onClick={onUndo}>Undo</IFS.Button></div>;
  if (type === 'sidebar') {
    return (
      <IFS.Panel title={title} expanded={isExp} onExpandedChange={setExp} dot={c.dot || undefined} showEvidence={false}
        className={cx(isExp && 'ifs-trc-panel', isExp && 'ifs-trc-report--sidebar', className)} style={style}>
        {c.present.length > 1 && <div className="ifs-trc-report__kinds"><IssueKindSwitch controller={c} /></div>}
        <IssueNavigator controller={c} accept={accept} />
        {footer}
      </IFS.Panel>
    );
  }
  return (
    <IFS.Drawer inline open title={title} expanded={isExp} onExpandedChange={setExp} showClose={false}
      segmented={c.present.length > 1 ? <IssueKindSwitch controller={c} /> : null} className={cx('ifs-trc-report', className)} style={style}>
      <div className="ifs-trc-report__body"><IssueNavigator controller={c} accept={accept} /></div>
      {footer}
    </IFS.Drawer>
  );
}
TraceReport.panelMode = 'push'; // AppShell panel mode by job (Nov 19): used together with the whole page

Object.assign(IFS, { useIssueReport, IssueSolution, IssueListItem, IssueAnswerField, IssueKindSwitch, IssueNavigator,
  ConfidenceGates, SystemConfidence, TraceReport, CONFIDENCE_KINDS, TRACE_KINDS });
export { useIssueReport, IssueSolution, IssueListItem, IssueAnswerField, IssueKindSwitch, IssueNavigator,
  ConfidenceGates, SystemConfidence, TraceReport, CONFIDENCE_KINDS, TRACE_KINDS };
