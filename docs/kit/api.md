# IFS DS kit — component API

Kit version 2.0.17, generated 2026-12-11. Everything is available as `IFS.<Name>` in a prototype. Each entry has a **Tier**: *Component* = a published IFS DS Figma component (build screens from these); *Pattern helper* = a working composition that implements a pattern's rules, not a Figma component (allowed, but name it as a pattern helper in the plan); *Layout primitive* = `Stack` / `Inline`, token-only spacing between things in a screen (Figma's auto layout; use them instead of writing your own flex + gap). Example screens are not in this list — see the Examples in Storybook.
Each entry is the comment above the component in source (Figma name/node and props). For real usage of every variant,
read the family's examples file (linked per family). **In handovers** = how often designers place it in the real product files and its usual variant. `IFS.Icon({ name, size: 12|16|24, variant })` takes Figma icon names — see icons.txt.

## settings

Page-level settings and helpers on `IFS` (not Figma components). setDensity, setTheme, setDirection, setOrgGlass / setGlass and setBaseMap write an attribute on `<html>` (or a given element).

```
IFS.setDensity('spacious' | 'comfortable' | 'compact', el?)  // data-density; remembered (getDensity) — rule 3.11
IFS.setTheme('dark' | 'light', el?)                          // data-theme (Light values after phase 1)
IFS.setDirection('ltr' | 'rtl', el?) · IFS.getDirection()    // dir; follows the product language — rule 11.4
IFS.setOrgGlass('full' | 'lite', el?)                       // the organisation's default; applies while the person has no choice of their own — rule 4.2
IFS.setGlass('full' | 'lite' | null, el?) · IFS.getGlass()   // the person's choice, wins; null = back to the organisation's. data-glass="lite": every glass blur → 10; remembered — rule 4.2
IFS.setBaseMap('dark' | 'light' | 'imagery' | null, el?)     // data-base-map on <html>: map glass for the toast stack; an undeclared map gets black 85 — rule 4.2
IFS.setShortcuts('on' | 'off') · IFS.getShortcuts()          // single-key shortcuts; remembered — rule 9.18
IFS.shortcutAllowed(event) → boolean                         // the check every single-key shortcut makes (not in a text field, setting on)
IFS.focusGlobalSearch() → boolean                         // what "/" does: focus (or click) the page's global search — rule 9.18
IFS.cooperHotkey · IFS.isCooperShortcut(event)              // 'Ctrl+.' or '⌘.' by platform, and the check for it — rule 9.18
IFS.announce(text, { assertive })                            // the two live regions — rule 9.19
IFS.toast({ title, description, primaryAction, secondaryAction, duration, announce }) → id · toast.dismiss(id) · toast.command()  // rule 14.12
IFS.useToastTiming({ action, duration, onClose }) → hold handlers  // a pattern's own toast, same timing (useSnackbarTiming: old name)
```

## format

`IFS.format` — formatting helpers (not a Figma component). Use them for every number, amount, percentage, date, time and fiscal year a screen shows, so values look the same everywhere. Rules: https://shinyc01.github.io/catalyst-design-system-2/guide/rules.md (section 8)

```
IFS.format: one way to show money, numbers, percentages, dates, times and fiscal years everywhere.
Rules and examples: guide/rules.md (section 8). Built on Intl, so it follows the locale; en-US is the default.

IFS.format.money(v, { compact = 'auto', decimals, unit, sign, currency = 'USD', locale })
  compact 'auto' (default): under $10,000 in full ("$8,450"), then K / M / B / T with 3 significant digits
  ("$860K", "$19.4M", "$3.04B"). compact false: "$19,400,000". unit 'K' | 'M' | 'B' | 'T' fixes the scale for a column
  ("$0.6M" next to "$12.4M"; up to 1 decimal, decimals: 1 gives "$5.0M" for a table column). Negative: "−$1.8M" (true minus sign).
  sign 'always' (for changes): "+$1.3M", "−$0.6M", "$0".
IFS.format.number(v, { compact = false, decimals, unit, sign, locale })      → "1,621", compact "19.4K", unit "5.1 min"
IFS.format.percent(v, { decimals = 1, ratio = false, sign, locale })        → v is the percent: 4.8 → "4.8%";
  ratio true takes 0.048. Whole numbers drop the decimal ("48%"). sign 'always' → "+4.8%".
IFS.format.change(v, kind = 'money' | 'number' | 'percent', opts)          → signed delta: "+$1.3M", "−2.1%", "0%"
IFS.format.date(d, { style = 'medium', locale })                             → d: Date, 'YYYY-MM-DD' (read as a local
  date, never UTC) or a timestamp. medium "Nov 12, 2026" · long "November 12, 2026" · short "Nov 12" ·
  month "Nov 2026" · monthLong "November 2026" · weekday "Thu, Nov 12, 2026" · full "Thursday, November 12, 2026" · iso "2026-11-12" (exports and data only).
IFS.format.time(d)                                                           → "3:44 AM"
IFS.format.dateTime(d)                                                       → "Nov 12, 2026, 3:44 AM"
IFS.format.dateRange(a, b)                                                   → "Nov 12 – 18, 2026", "Nov 28, 2026 – Jan 4, 2027"
IFS.format.relative(d, { now = new Date() })                                 → "just now", "5 minutes ago", "3 hours ago",
  "yesterday", "4 days ago"; 7 days or more → the date ("Nov 12, 2026"). Lower case: it usually follows a word
  ("Edited 3 hours ago"); capitalise it yourself when it starts a line.
IFS.format.fy(x, { style = 'short', quarter = false, startMonth })           → x: a year (2027 or 27) or a date.
  "FY27" · long "FY2027" · quarter "Q2 FY27". A fiscal year is named for the calendar year it ends in.
IFS.format.fyRange(a, b)                                                     → "FY27–FY31"
IFS.format.fileSize(bytes)                                                   → "860 KB", "4.2 MB"
IFS.format.parse(s)                                                          → number from a shown value, for sorting:
  "$3.1M" → 3100000, "−$1.8M" → -1800000, "4.8%" → 4.8, "1,621" → 1621
IFS.format.weekStart()                                                      → first day of the week for the locale: 0 = Sunday
  (en-US, en-CA, ja-JP…), 1 = Monday (most of Europe, en-GB…), 6 = Saturday; `weekStartsOn` in configure overrides it.
IFS.format.weekdays({ style = 'short', weekStartsOn })                       → the seven day names in the user's language and order:
  en-US "Sun Mon … Sat", en-GB "Mon Tue … Sun", de-DE "Mo. Di. … So.".
IFS.format.empty()                                                         → the missing-value mark "—" (F1, Nov 23): a missing value
  is always "—" from IFS.format, read as "No value" (Table renders null cells that way); zero is never a dash.
IFS.format.fyDates(fy, { startMonth })                                      → the dates of a fiscal year for a header tooltip:
  "Apr 1, 2026 – Mar 31, 2027" (F4). fyBounds(fy) → [first day, last day] as Dates.
IFS.format.configure({ locale, currency, fyStartMonth, weekStartsOn, empty, accounting, compactStyle }) → set the defaults once per app.
  accounting (F2, a user setting, default false): finance values show negatives in parentheses "($1.8M)" instead of "−$1.8M";
  money(v, { accounting: true }) does it for one value (exports, statement-style print views).
  compactStyle (F3, an organisation setting): 'auto' (default) = K / M / B / T in every English locale (en-GB, en-IN, en-AU …),
  other languages their own CLDR forms ("4,8 Mrd. $"); 'kmb' = K / M / B / T in every language; 'locale' = CLDR everywhere.
  fyStartMonth (F4) is an admin system setting, read once at start.
  fyStartMonth is 1–12 (default 1 = January; 10 = an October–September year). empty is what a missing
  value shows (default "—"). Every function returns `empty` for null, undefined, '' or NaN.
IFS.format.plural(count, { one, other, zero, two, few, many })              → one whole string per plural form, picked by the
  locale's CLDR plural rules (Intl.PluralRules); "#" is replaced by the formatted count (rule 11.8: never count + 's').
  plural(1, { one: '# field needs attention', other: '# fields need attention' }) → "1 field needs attention".
  An exact `zero` (=0) wins over the locale's category when given.
IFS.term(key, { count, capital })                                            → an entity's name as the organisation calls it
  (USER-SETTINGS row 15, rule 8.9): term('investment') → "investment", or "project" after
  configure({ entity: 'project' }); count picks one / other ("3 projects" needs plural()); capital true starts a label.
  Keys: 'investment'. configure({ terms: { investment: { one, other } } }) sets the forms directly (other languages).
```

## core

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/button.jsx

### Icon
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
IC-U1 (Figma refresh Dec 9, built Dec 10): icon names follow Figma's fixed names; the old kit names keep working until 3.0 (each warns
once). player-play-filled is Figma's name for the triangle the kit called player-pause-filled; player-pause-filled keeps that art until
3.0 (in Figma it is the two bars, today's player-pause-fiiled), so its meaning doesn't change in a 2.x release.
`function Icon({ name: asked, size = 16, variant, className, style, title })`

### remOf
**Tier:** Component
A size prop given as a number is px at the default 16px text size; it comes out in rem so it follows the user's text size.
`const remOf = v => (typeof v === 'number' ? `${v / 16}rem` : v);  // A motion token in ms, read from the CSS (foundations/motion.css), so JS timers follow the tokens: motionMs('--motion-duration-100'). // `fallback` is used before the stylesheet loads or outside a browser. function motionMs(token, fallback = 0)`

### useExit
**Tier:** Component
M3 exits (Nov 23): keeps a closing surface mounted for its exit time, with `leaving` true so it can take the
.is-leaving class (foundations/motion.css), then unmounts. ms: 50 small surfaces (menu, popover, toast notification), 100 large ones
(modal, drawer). Reduced motion keeps the time, and motion.css makes the exit a fade.
ms: a number, or a motion token name ('--motion-duration-100').
`function useExit(open, ms)`

### motionMs
**Tier:** Component
A motion token in ms, read from the CSS (foundations/motion.css), so JS timers follow the tokens: motionMs('--motion-duration-100').
`fallback` is used before the stylesheet loads or outside a browser.
`function motionMs(token, fallback = 0)`

### announce
**Tier:** Component
`function announce(text, { assertive = false } = {})`

## activity

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/activity.jsx

### CommentMentionMenu
**Tier:** Component
Figma: Patterns › Mention (12:45593): the "@" picker under the composer. popover-organism (4394:56471) with no title or search,
one content-card-organism S row per person (avatar, name, role). The composer's default picker; also exported.
Props: people [{ name, role, avatar }], query (text after "@", filters by name), activeIndex, onPick(person), onActiveChange(i).
A11Y M3 (Nov 26): the list is the listbox (named, no dialog around it); focus stays in the composer, which points at the active
option with aria-activedescendant (ids `${listId}-${i}`); options are not tab stops.
`function CommentMentionMenu({ people = [], query = '', activeIndex = 0, onPick, onActiveChange, listId, className, style })`

### TimelineMarker
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: marker-atom (3713:12836)
Props: size s (24) | m (32), children = slot content (an icon, an Avatar, a status icon). Default slot = the caret (Figma: arrow-caret-down-filled, drawn rotated to point right).
`function TimelineMarker({ size = 's', children, className, ...rest })`

### TimelineConnector
**Tier:** Component
**In handovers:** placed 42× (Plan) · usual: Type solid 100%
Figma: connector-atom (3713:12835)
Props: type solid|dash. Fills the height of its parent column.
`function TimelineConnector({ type = 'solid', className, ...rest })`

### TimelineItem
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: activity-organism (3713:13396) — "The timeline base". One entry = marker + connector + Content slot.
Props: marker = node for the marker slot (overrides avatar/icon), avatar = Avatar props (S 24 in the marker),
icon = icon name in the marker, markerSize s|m, connector solid|dash|none (none = last entry),
title (name, Heading/H3), badge = label text or Badge props (badge-atom White M), subtitle (role line),
time (right column), children = body text (Body/M regular, secondary), content = node that replaces the whole default
content (the Figma "Content slot"), aside = node replacing the right column.
`function TimelineItem({ marker, avatar, icon, markerSize = 's', connector = 'solid', title, badge, subtitle, time, children, content, aside, className, ...rest })`

### Timeline
**Tier:** Component
Timeline = a list of activity-organism entries (Figma "in use example"). The last entry drops its connector.
Props: items = TimelineItem props[] (each may carry `key`), or children = <TimelineItem>s; connector solid|dash for all entries.
`function Timeline({ items, connector = 'solid', children, className, ...rest })`

### ApprovalChain
**Tier:** Component
**In handovers:** placed 77× (Value) · usual: state=Success (81%)
Figma: approval-chain-timeline (1440:6174) — legacy; rebuilt as a configuration of the timeline base (activity-organism 3713:13396).
Props: steps = [{ key, state, name, position, avatar, date, comment, actions, role, roles, brief }], defaultSteps,
onChange(steps) — demo only: in product screens the timeline is display-only history (rule 14.9); the chain people act on is ApprovalChainTable.
onApprove(step, index) / onReject(step, index) also fire.
`function ApprovalChain({ steps, defaultSteps = [], onChange, onApprove, onReject, className, ...rest })`

### VersionEntry
**Tier:** Component
One version entry. Props: title (e.g. "Version 3"), badge (show-badge; label or Badge props, e.g. "Current"), description,
author = { name, avatar }, time, activity = TimelineItem props[] (shown when expanded), expanded / defaultExpanded / onExpandedChange,
onOpen (click the card or the name: open that version), menu (node in the top-right slot, e.g. a Menu with more; default ⋯ =
onMenu, or Rename when absent).
Rename: renaming / defaultRenaming / onRenamingChange (controlled or not; double-click on the title also starts it),
renameValue / onRenameChange(value) (the draft; resets to the title when renaming starts), onRenameSubmit(value) (Enter / ✓;
return false to stay in rename, e.g. a duplicate name), renameError (message: red field, ✓ disabled with the message as tooltip),
onRenameCancel (Esc / ✕), onRename(value) (fires after a successful submit). state hover|rename (gallery).
`function VersionEntry({ title, badge, description, author, time, activity, expanded, defaultExpanded = false, onExpandedChange, onOpen, menu, onMenu, renaming, defaultRenaming = false, onRenamingChange, renameValue, onRenameChange, onRenameSubmit, renameError, onRenameCancel, onRename, state, last, className, ...rest })`

### VersionHistory
**Tier:** Component
**In handovers:** placed 97× (Value, Build, Plan) · usual: open no 94% · Expand false 88%
Figma: version-history-timeline (2277:5299) — legacy; rebuilt as a configuration of the timeline base.
The standalone version list. Bigger components build on it (the Activity panel passes its own menu, rename rules and search).
Props: versions = VersionEntry props[] (each may carry `key`); onRename(index, title). Titles of entries that don't control
their own rename (no onRenameSubmit) update locally on rename, keyed by `key` so reordering can't mix them up.
`function VersionHistory({ versions = [], onRename, className, ...rest })`

### Comment
**Tier:** Component
**In handovers:** placed 33× (Value, Build) · usual: taggedUser no 100%
Figma: comment-content-card (260:86722) — one reply. Variants State=Default|Hover, Tagged user=False|True.
Props: name, time (time ago), avatar = Avatar props, you (adds "(you)"), children = text (string: @mentions render as
tagged-user badges), mentions = names to match exactly, menuItems (⋯ menu shown on hover/focus — e.g. Edit / Delete on your
own reply; Menu items), onMenu (plain ⋯ button instead of a menu), state hover (gallery).
`function Comment({ name, time, avatar, you, children, mentions, onMenu, menuItems, state, className, ...rest })`

### CommentComposer
**Tier:** Component
**In handovers:** placed 17× (Value, Build) · usual: state=Default (100%)
Figma: comment-input-atom (2290:15642) + comment-input-molecule (1660:10933, when `avatar` is passed).
Props: mode text|voice|cooper (value/defaultMode/onModeChange — switching never clears the draft), value / defaultValue /
onChange(text), onSubmit(text) (Enter or send; clears the draft), placeholder (defaults per mode: "Add a comment" /
"Say a comment" / "Drafting your comment…" while generating), generating (Cooper drafting → send becomes stop),
onStop, avatar = Avatar props of the current user (molecule), disabled, autoFocus, state (gallery: multi).
@-mentions: mentionables = [{ name, role, avatar }] turns on the picker — typing "@" + letters lists the matching people
below the field (↑/↓ move, Enter/Tab pick, Esc drops the "@…"); picking inserts "@Name " and calls onMention(person).
renderMentionMenu({ people, query, activeIndex, onPick, onActiveChange }) replaces the default list (e.g. IFS.CommentMentionMenu).
Single line = pill (--radius-pill); grows to Multi line (--radius-control 4, buttons below) when the text wraps. It returns to one line only when the
text fits the single-line width with an 8px margin (measured off-layout), so a draft right at the wrap width can't flip-flop.
`function CommentComposer({ mode, defaultMode = 'text', onModeChange, value, defaultValue = '', onChange, onSubmit, placeholder, generating, onStop, avatar, disabled, autoFocus, state, mentionables, onMention, renderMentionMenu, className, style, ...rest })`

### CommentThread
**Tier:** Component
**In handovers:** placed 93× (Build, Value, Command) · usual: Type default 87%
Figma: comment-popover-organism (260:88500) — the full thread. Variants Type=Default | Cooper suggestion | Edit.
Props: number (thread ID shown after "Comment", e.g. "#55"), comments / defaultComments / onCommentsChange
([{ id, name, time, text, avatar, you, mentions }]), currentUser = { name, avatar } (composer avatar + author of new replies),
resolved / defaultResolved / onResolvedChange, onClose (✕), cooperSuggestion = { label, onClick } (Type=Cooper suggestion),
onCopyLink (⋯ → Copy link; default copies the page URL), menuItems (extra ⋯ items), onMenu (plain ⋯ button instead of the menu),
mentionables / onMention / renderMentionMenu (composer @-picker; posted replies get `mentions` from mentionables),
composerProps (passed to CommentComposer), editingId (gallery: opens the editor on that reply).
Unresolved: header ⋯ (Copy link) + ✓ Resolve + ✕. Resolved (Patterns 12:44840): ⋯ (Unresolve, Copy link) + ✕, every author
avatar Inactive; text is not dimmed and the composer stays.
Your own reply's ⋯ = Edit / Delete (12:46616). Edit → inline editor with Cancel / Send (12:47187). Delete → modal
"Delete this comment?" (12:47578) → toast "Comment deleted" with Undo (Patterns "Comment deleted").
`function CommentThread({ number = '#00', comments, defaultComments = [], onCommentsChange, currentUser = { name: 'You' }, resolved, defaultResolved = false, onResolvedChange, onClose, onMenu, menuItems, onCopyLink, mentionables, onMention, renderMentionMenu, cooperSuggestion, composerProps, editingId, className, style, ...rest })`

### UserCard
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: user-card (1440:5059) — a specific card for a person on an item (assigned / owner).
Props: type assigned|owner, name, position, avatar = Avatar props (default Black M), badge (label; default follows type: "Assigned" /
"Owner", CD-12; null hides it), date (owner: under the badge), checked (show-checkmark-icon), onEdit (assigned: edit icon-button),
loading, state hover|drag|focus (gallery), onClick.
CD-11 (Figma refresh Dec 9): with onClick the open action is one real button stretched over the card; Edit is its sibling, not inside it.
CD-10: draggable (assigned; HTML5 drag) and/or onMove / onMoveEnd make the drag handle a button ("Move {name}"): Space picks it up,
arrows move, Space drops, Esc cancels, announced (IFS.useCardMove; onMove({ col, row }), onMoveEnd({ col, row, cancelled })).
`function UserCard({ type = 'assigned', name, position, avatar, badge, date, checked, onEdit, loading, state, onClick, draggable, onMove, onMoveEnd, className, style, ...rest })`

### Collaborator
**Tier:** Component
**In handovers:** placed 9× (Value) · usual: type recommended 100%
Figma: collaborator (1440:6097) — a specific row for a person on the collaborators list (CD-19, Dec 10).
CD-13 (Figma refresh Dec 9): the row is not a Tab stop and has no action of its own: it is a group named by the person; its role select
and buttons are the actions, and the row shows the focus ring while one of them has keyboard focus.
Props: type joined|awaiting|recommended, name, position, avatar = Avatar props (default: Green joined, Awaiting, Black recommended),
role / defaultRole / roles / onRoleChange (dropdown-item; joined + awaiting), iconButton = { icon, label, onClick } (show-icon-button),
onAdd (recommended: "+" shown on hover/focus), loading, state hover|focus (gallery).
`function Collaborator({ type = 'joined', name, position, avatar, role, defaultRole, roles, onRoleChange, iconButton, onAdd, loading, state, className, ...rest })`

### FileCard
**Tier:** Component
**In handovers:** placed 4× (Explore) · usual: state=Default (100%)
Figma: file-card (1440:5465) — legacy ("Documents"; guide: "can be content-card-organism"). CD-14: the open button has a pressed step.
Props: name (long names truncate in the middle, full name as tooltip), date, error (State=error: red tile + delete / retry),
loading, onDownload (shown on hover/focus), onDelete, onRetry, onClick (open), actions (node replacing the right-hand buttons,
e.g. a Menu with more or Tooltip-wrapped icon-buttons; shown on hover/focus, always on error), active (keeps the hover look and
the actions visible, e.g. while its menu is open), state hover (gallery).
`function FileCard({ name, date, error, loading, onDownload, onDelete, onRetry, onClick, actions, active, state, className, ...rest })`

### VersionCard
**Tier:** Component
**In handovers:** placed 5× (Value) · usual: Property 1=Default (100%)
Figma: version-card (2104:4022) — legacy (guide: "can be content-card-organism").
Props: label (caption, default "Ready to publish"), items = [{ name, type (indicator colour, default orange), meta }] (the List slot),
secondaryAction / primaryAction = Button props incl. children (default "Schedule" / "Publish"), loading, state hover (gallery).
onClick (CD-15, Figma refresh Dec 9): opens the version: one real button stretched over the card (named by openLabel, default the
label), with the focus ring; the buttons sit above it. Without onClick the card has no hover or pressed fill.
`function VersionCard({ label = 'Ready to publish', items = [], secondaryAction = { children: 'Schedule' }, primaryAction = { children: 'Publish' }, loading, state, onClick, openLabel, className, ...rest })`

## button

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/button.jsx

### Button
**Tier:** Component
**In handovers:** placed 1,903× (Build, Value, Plan, Command, Explore) · usual: Type secondary 56% / tertiary 27% · Size m (32) 49% / s (24) 44%
Figma: button (65:3211)
Props: type primary|secondary|tertiary|ghost|cooper (Figma "Accent (Cooper)"), size l|m|s,
iconLeft / iconRight = icon names (Figma show-icon-* + Icon swap), children = Button label.
Leave out children for Figma show-label=false.
loading (S2, Nov 24): the loader (system-loader, eight lines since Dec 3) in the icon slot (in place of iconLeft, same size), aria-busy, not clickable; the label stays.
AC-1 / AC-2 (Figma refresh Dec 9): when loading turns on, "{label}, loading" is announced once, politely (never on a re-render or at mount);
iconRight hides while loading (Figma's Loading variants are narrower).
disabledReason (rule 9.10, Nov 26): with `disabled`, the button stays focusable (aria-disabled) and a tooltip says why and what unlocks
it ("Only portfolio owners can publish"). Only for reasons the person can't fix on this screen; an incomplete form never disables (14.4).
The reason is also the button's description at all times (a hidden copy, aria-describedby), so a screen reader in browse mode hears it
without the tooltip (audit run 2 A11Y M1). A permanent reason (a permission) also shows as visible text near the control (rule 9.10).
AC-U6 (owner Dec 10): `disabled` with no `disabledReason` warns once per page load in the console (one shared flag for Button,
LinkButton, IconButton and AddNodeButton), naming the component and its label. No visual change. The plain uses rule 9.10 allows (an
empty send or save box, a control disabled because its whole field is) stay allowed: pass disabledReason={false} to mark one as plain on
purpose, which also keeps the warning quiet.
Button is for actions on this screen (rule 14.1, owner Dec 7, 1-L1). A move to another page is a LinkButton (below).
href: deprecated since 2.0.9 (1-L1, owner Dec 7): use LinkButton. It keeps working until 3.0 (renders the same <a href> with the Ghost
look by default, no arrow added) and warns once in the console.
A down caret as iconRight (arrow-caret-down-filled, arrow-chevron-down) on a menu trigger turns up while the menu is open (1-S1 Flip, button.css).
`function Button({ type, size = 'm', iconLeft, iconRight, loading, children, state, className, onClick, disabled, disabledReason, href, ...rest })`

### LinkButton
**Tier:** Component
LinkButton (1-L1, owner Dec 7; rule 14.1): a move to another page with the Button look, rendered as a real link (<a href>), so it opens
in a new tab, shows its address and is read as a link. Button stays for actions on this screen.
The label says where it goes ("Open scenario", "Go to budgets") or names the action when it happens on another page ("Edit budget");
arrow-right at the end says it happens on another page (it flips in RTL). external (or target="_blank"): a page that opens in a new
tab shows chat-external-link instead, adds visually hidden "(opens in a new tab)" and rel="noopener noreferrer".
Props: href (required), children = label, type primary|secondary|tertiary|ghost (default ghost, as Button href was), size l|m|s
(default m), iconLeft, external, disabled (stays a link: <a aria-disabled>, no href), disabledReason (rule 9.10), state (gallery),
plus any <a> attribute.
`function LinkButton({ href, type = 'ghost', size = 'm', iconLeft, external, children, state, className, onClick, disabled, disabledReason, target, rel, ...rest })`

### IconButton
**Tier:** Component
**In handovers:** placed 1,999× (Value, Explore, Build, Plan, Command) · usual: Shape square 88% · Type ghost 66% · Size s (24) 90%
Figma: icon-button (71:4250)
Props: icon (required), type ghost|primary|secondary|tertiary, size l|m|s (default s since 2.0.7, rules 6.2 / 14.15; was m), shape square|circle.
Always pass a `label` — it becomes the accessible name and the tooltip.
AC-3 (Figma refresh Dec 9; NV-5): the tooltip is the kit IFS.Tooltip (anchored, so nothing wraps the button), not a native title: shown after
the pointer wait and at once on keyboard focus, above the button. tooltip: false = no tooltip (a caller that shows its own), or a string /
node to show instead of the label; hotkey (tooltip hotkey text); tooltipColor "grey" on black surfaces (FB-8: ContextBar, MapBar).
The tooltip hides while the button's own menu or popover is open (aria-expanded=true).
AC-4: loading = the loader (system-loader 16) in place of the icon, aria-busy, clicks ignored, "{label}, loading" announced once.
AC-5: disabledReason (rule 9.10), as on Button: with `disabled` it stays focusable (aria-disabled), the tooltip shows the label and the
reason, and the reason is its description at all times (a hidden copy, aria-describedby). With no disabledReason it warns once (AC-U6, as Button).
`const IconButton = React.forwardRef(function IconButton({ icon, iconVariant, label, type = 'ghost', size = 's', shape = 'square', state, className, tooltip, hotkey, tooltipColor, loading, disabled, disabledReason, onClick, ...rest }, ref)`

### EvidenceButton
**Tier:** Component
Figma: the circle Tertiary S icon-button with the Cooper evidence icon (content-card-organism show-icon-button,
panel-organism show-evidence-chain, the Cooper button of every core chart header). One button for all of them (2.0.3).
Icon: 1-E1 L6 (owner Dec 7): cooper-evidence-icon, the Figma handover dot layout in one colour; while hovered or focused it loops
(the data gather into the Cooper dot and open back out, 5.25 s; button.css); reduced motion: the colour change only.
Props: onClick, active (the chain for this value is open → aria-expanded + pressed look), label (accessible name).
`function EvidenceButton({ onClick, active, label = 'Evidence chain', className, ...rest })`

## canvas

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/canvas.jsx

### ValueMapButton
**Tier:** Component
**In handovers:** placed 208× (Value) · usual: Type input 79% · Selected default 79%
------------------------------------------------------------------------------------------ 
Figma: value-map-button (2590:20612)
Floating vertical overlay on the Value Framework canvas: plain buttons in a box (Q4, decided Dec 1). Fit = view command (zoom to show
all); Expand all / Collapse all = structure commands on the whole tree. They are commands, not modes: no selected or pressed state and no
aria-pressed (after a pan or a node expand, an "on" button would be a wrong value), and not a segmented control. The map's pick-one
selection tools (MapToolbar lasso / select area) keep their on state.
Props: type shape|input (Figma Type=Shape: Collapse + Expand + Fit; Type=Input: Fit only), onFit, onExpand, onCollapse.
Fit = button Ghost size M (32) in a fixed 32x32 frame. Deprecated (2.0.8, until 3.0): selected, defaultSelected and onSelect are ignored
(Figma's Selected variant is no longer drawn).
`function ValueMapButton({ type = 'shape', selected, defaultSelected, onSelect, onFit, onExpand, onCollapse, className, ...rest })`

### ToolGroup
**Tier:** Component
------------------------------------------------------------------------------------------ 
ToolGroup (3-C, owner Dec 8; no Figma set yet): a group of tools, ghost IconButtons size M in one box, vertical (default) or horizontal.
mode "actions" (default): plain buttons, no selected state (zoom, layers). mode "single": pick one, one tool stays on (aria-pressed;
clicking the on tool keeps it on): the on tool renders state="pressed" + aria-pressed so it takes the shared tool-on look (1-I1, button.css).
The box is the kit map cluster look (soft line, shadow, blur, 2 padding); on a map it takes --map-glass (3-C2 + 3-C3, owner Dec 8: the Nov 25
rule G3, foundations/layout.css). SegmentedControl stays for switching a view; ToolGroup is for tools.
Keyboard (WAI-ARIA toolbar): one tab stop; arrow keys along the group (↑ / ↓ vertical, ← / → horizontal, mirrored in RTL), Home / End.
Hover, press, focus and the tooltip are every icon button's.
Props: items = [{ value, icon, label (accessible name + tooltip), disabled, onClick }], mode actions|single, value / defaultValue / onChange(value, item)
(single), orientation vertical|horizontal, label (the toolbar's accessible name).
`function ToolGroup({ items = [], mode = 'actions', value, defaultValue = null, onChange, orientation = 'vertical', label, className, ...rest })`

### MapToolbar
**Tier:** Component
**In handovers:** placed 271× (Explore, Command) · usual: map-tool-bar-organism (100%)
------------------------------------------------------------------------------------------ 
Figma: explore-map-button (7404:34866) = map-tool-bar-organism, a stack of
explore-map-button-base (7404:34867) clusters. Canvas note: "Floating vertical overlay on the map canvas.
A stack of clusters (rounded surfaces with border + shadow); hairline dividers separate action families
inside a cluster, gaps separate clusters."
MapToolbar: children = MapToolCluster elements; with no children it renders the Figma default
(zoom in/out · lasso, select area | layers, map settings) and calls onAction(id).
MapToolCluster: children = MapToolButton / MapToolDivider. MapToolDivider: hairline between action families.
MapToolButton: icon, label (accessible name + tooltip), active (pressed state, aria-pressed), onClick; haspopup ("dialog" | "menu") +
expanded for a tool that opens a panel or menu (AC-A2: the Dec 7 open look shows while it is open); disabled + disabledReason (AC-5).
MapToolbar keyboard (AC-13, Figma refresh Dec 9; WAI-ARIA toolbar, as ToolGroup): one tab stop for the whole stack; ↑ / ↓ move across
every cluster, Home / End jump to the first / last tool. Custom children get the same keys.
MapToolbar props: tool / defaultTool / onToolChange (lasso | area), onAction(id), zoomInDisabled / zoomOutDisabled (AC-14: at the zoom
limit; true or a reason string: the button stays focusable and its tooltip says why; default reason "Zoomed in all the way" /
"Zoomed out all the way"), openPanel ("layers" | "settings" | null: the tool whose panel is open, AC-A2).
`function MapToolbar({ children, tool, defaultTool = null, onToolChange, onAction, zoomInDisabled, zoomOutDisabled, openPanel = null, className, onKeyDown, onFocus, ...rest })`

### MapToolCluster
**Tier:** Component
**In handovers:** placed 271× (Explore, Command) · usual: map-tool-bar-organism (100%)
------------------------------------------------------------------------------------------ 
Figma: explore-map-button (7404:34866) = map-tool-bar-organism, a stack of
explore-map-button-base (7404:34867) clusters. Canvas note: "Floating vertical overlay on the map canvas.
A stack of clusters (rounded surfaces with border + shadow); hairline dividers separate action families
inside a cluster, gaps separate clusters."
MapToolbar: children = MapToolCluster elements; with no children it renders the Figma default
(zoom in/out · lasso, select area | layers, map settings) and calls onAction(id).
MapToolCluster: children = MapToolButton / MapToolDivider. MapToolDivider: hairline between action families.
MapToolButton: icon, label (accessible name + tooltip), active (pressed state, aria-pressed), onClick; haspopup ("dialog" | "menu") +
expanded for a tool that opens a panel or menu (AC-A2: the Dec 7 open look shows while it is open); disabled + disabledReason (AC-5).
MapToolbar keyboard (AC-13, Figma refresh Dec 9; WAI-ARIA toolbar, as ToolGroup): one tab stop for the whole stack; ↑ / ↓ move across
every cluster, Home / End jump to the first / last tool. Custom children get the same keys.
MapToolbar props: tool / defaultTool / onToolChange (lasso | area), onAction(id), zoomInDisabled / zoomOutDisabled (AC-14: at the zoom
limit; true or a reason string: the button stays focusable and its tooltip says why; default reason "Zoomed in all the way" /
"Zoomed out all the way"), openPanel ("layers" | "settings" | null: the tool whose panel is open, AC-A2).
`function MapToolCluster({ children, label, className, ...rest })`

### MapToolButton
**Tier:** Component
**In handovers:** placed 271× (Explore, Command) · usual: map-tool-bar-organism (100%)
------------------------------------------------------------------------------------------ 
Figma: explore-map-button (7404:34866) = map-tool-bar-organism, a stack of
explore-map-button-base (7404:34867) clusters. Canvas note: "Floating vertical overlay on the map canvas.
A stack of clusters (rounded surfaces with border + shadow); hairline dividers separate action families
inside a cluster, gaps separate clusters."
MapToolbar: children = MapToolCluster elements; with no children it renders the Figma default
(zoom in/out · lasso, select area | layers, map settings) and calls onAction(id).
MapToolCluster: children = MapToolButton / MapToolDivider. MapToolDivider: hairline between action families.
MapToolButton: icon, label (accessible name + tooltip), active (pressed state, aria-pressed), onClick; haspopup ("dialog" | "menu") +
expanded for a tool that opens a panel or menu (AC-A2: the Dec 7 open look shows while it is open); disabled + disabledReason (AC-5).
MapToolbar keyboard (AC-13, Figma refresh Dec 9; WAI-ARIA toolbar, as ToolGroup): one tab stop for the whole stack; ↑ / ↓ move across
every cluster, Home / End jump to the first / last tool. Custom children get the same keys.
MapToolbar props: tool / defaultTool / onToolChange (lasso | area), onAction(id), zoomInDisabled / zoomOutDisabled (AC-14: at the zoom
limit; true or a reason string: the button stays focusable and its tooltip says why; default reason "Zoomed in all the way" /
"Zoomed out all the way"), openPanel ("layers" | "settings" | null: the tool whose panel is open, AC-A2).
`function MapToolButton({ icon, label, active, haspopup, expanded, className, ...rest })`

### MapToolDivider
**Tier:** Component
**In handovers:** placed 271× (Explore, Command) · usual: map-tool-bar-organism (100%)
------------------------------------------------------------------------------------------ 
Figma: explore-map-button (7404:34866) = map-tool-bar-organism, a stack of
explore-map-button-base (7404:34867) clusters. Canvas note: "Floating vertical overlay on the map canvas.
A stack of clusters (rounded surfaces with border + shadow); hairline dividers separate action families
inside a cluster, gaps separate clusters."
MapToolbar: children = MapToolCluster elements; with no children it renders the Figma default
(zoom in/out · lasso, select area | layers, map settings) and calls onAction(id).
MapToolCluster: children = MapToolButton / MapToolDivider. MapToolDivider: hairline between action families.
MapToolButton: icon, label (accessible name + tooltip), active (pressed state, aria-pressed), onClick; haspopup ("dialog" | "menu") +
expanded for a tool that opens a panel or menu (AC-A2: the Dec 7 open look shows while it is open); disabled + disabledReason (AC-5).
MapToolbar keyboard (AC-13, Figma refresh Dec 9; WAI-ARIA toolbar, as ToolGroup): one tab stop for the whole stack; ↑ / ↓ move across
every cluster, Home / End jump to the first / last tool. Custom children get the same keys.
MapToolbar props: tool / defaultTool / onToolChange (lasso | area), onAction(id), zoomInDisabled / zoomOutDisabled (AC-14: at the zoom
limit; true or a reason string: the button stays focusable and its tooltip says why; default reason "Zoomed in all the way" /
"Zoomed out all the way"), openPanel ("layers" | "settings" | null: the tool whose panel is open, AC-A2).
`function MapToolDivider() { return <span className="ifs-map-cluster__divider" role="separator" />; }`

### NodeHoverActions
**Tier:** Component
**In handovers:** placed 28× (Value) · usual: Type expand 39% / submodel 25%
------------------------------------------------------------------------------------------ 
Figma: node-button (1851:191153)
Contextual menu shown on hover over a framework node; the action depends on the node
(collapsed → Expand, expanded → Collapse). Acts on that node only — not for global toolbar actions.
Props: type expand|collapse|isolate-path|submodel (Figma Type; Submodel = Isolate path + Open formula),
actions = [{ id, icon, label }] to override the preset, onAction(id), label (the menu's accessible name, default "Node actions").
Keyboard (AC-16, Figma refresh Dec 9; rule 9.7 menu pattern): one tab stop; ↑ / ↓ move between the actions, Home / End jump to the
first / last, Enter or Space runs one. Shown from NodeCard `hoverActions` (AC-15); onEscape is called on Esc.
`function NodeHoverActions({ type = 'expand', actions, onAction, onEscape, label = 'Node actions', className, onKeyDown, onFocus, ...rest })`

### AddNodeButton
**Tier:** Component
**In handovers:** placed 220× (Value) · usual: Property 1=disabled (53%)
------------------------------------------------------------------------------------------ 
Figma: add-node-button (2879:7311)
Creates a new (grey, provisional) subnode on the framework canvas; confirmed via its check icon.
Click → typing state (Figma Pressed/Typing): Enter or ✓ confirms, Esc or ✕ cancels.
Props: onAdd(name), onCancel, placeholder (none by default; an example name only, rule 8.46), disabled, disabledReason (AC-18, rule 9.10:
with `disabled` it stays focusable, aria-disabled, the tooltip says why and the reason is its description; with no disabledReason it
warns once per page, AC-U6, owner Dec 10, as Button), editing / defaultEditing /
onEditingChange, state hover|pressed|typing (forced, gallery), label (accessible name, default "Add node").
AC-17 (Figma refresh Dec 9): after confirm or cancel, focus goes back to the Add node button when it was in the field.
`function AddNodeButton({ onAdd, onCancel, placeholder, disabled, disabledReason, editing, defaultEditing = false, onEditingChange, state, label = 'Add node', defaultValue = '', className, ...rest })`

### NodeCard
**Tier:** Component
**In handovers:** placed 10,865× (Value, Build) · usual: type default 45% / measure 14%
------------------------------------------------------------------------------------------ 
Figma: node-card (1440:4401) — the node on the framework/map canvas.
Props:
  type strategic-objective|value-model|enterprise-goal|value-framework|measure (solid colour nodes),
       subnode|document|user (neutral), skeleton (loading)  — Figma Type.
  title, caption (show-caption-bottom), badge = label text (show-badge-top), counter (show-counter),
  stackIcons (show-stack-icons: the hover icons — drag handle, and open/delete on Document/User; default true),
  user = { name, role, initials } for type=user (badge defaults to "Manager"-style role label).
  Interactive (real): selected/defaultSelected/onSelectedChange (click), draggable (HTML5 drag, onDragStart),
  checkbox + checked/defaultChecked/onCheckedChange (Figma Checkbox), editing + onRename(title)/onCancelEdit (Figma Edit),
  cooper (Cooper ring), outOfFocus (dimmed), disabled, loading (= Skeleton).
  state hover|drag|select|cooper|focus|cooper-drag|out-of-focus|disabled|checkbox|edit|loading forces a Figma State (gallery).
  hoverActions (AC-15, Figma refresh Dec 9): the node's action menu (NodeHoverActions) beside the card: a type ("expand", "collapse",
  "isolate-path", "submodel") or NodeHoverActions props ({ type, actions, onAction }). It shows while the pointer is on the node or the
  menu and while focus is inside the card, stays through a short grace (--motion-duration-100, rule 14.11) so the pointer can cross the
  gap, and closes on Esc (focus back to the node) and when the pointer and focus leave.
  CD-6 (Figma refresh Dec 9): the node's name is "{type}, {title}" (e.g. "Strategic objective, Grid reliability"), with or without a badge.
  CD-7: with draggable, onMove or onMoveEnd the drag handle is a button ("Move {title}"): Space picks the node up, arrows move it one
  --size-24 step, Space drops, Esc cancels, each step announced (IFS.useCardMove); onMove({ col, row }), onMoveEnd({ col, row, cancelled }).
  CD-8: state "pressed" (and :active) on a solid node keeps the type fill and steps the edge up to --color-border.
`function NodeCard({ type = 'strategic-objective', state, title = '{card-title}', caption, badge, counter, stackIcons = true, user, selected, defaultSelected = false, onSelectedChange, checkbox, checked, defaultChecked = true, onCheckedChange, editing, onRename, onCancelEdit, cooper, outOfFocus, disabled, loading, draggable, onDragStart, onDragEnd, onOpen, onDelete, onClick, hoverActions, onMove, onMoveEnd, className, style, ...rest })`

### SidebarNodeCard
**Tier:** Component
**In handovers:** placed 180× (Value, Build) · usual: open no 100% · type value model 100%
------------------------------------------------------------------------------------------ 
Figma: sidebar-node-card (2667:6608) — a node in a side list, dragged onto the canvas. A specific component (Figma lists it under
Specific, "use this"; CD-19, Dec 10).
Props: title, description, cooper (Cooper ring), dragData (string put on dataTransfer as text/plain),
onDragStart/onDragEnd, state hover|drag|focus|cooper-hover|cooper-drag (forced, gallery).
onAdd (CD-9, Figma refresh Dec 9): the way without dragging: Enter, Space or a click places the node (the screen decides where) and
"{title} added to the canvas" is announced; addedMessage overrides the words (null = none, when the screen announces it).
`function SidebarNodeCard({ title = '{card-title}', description, cooper, dragData, state, onDragStart, onDragEnd, onAdd, addedMessage, onClick, onKeyDown, className, ...rest })`

### MapPin
**Tier:** Component
**In handovers:** placed 17× (Explore) · usual: Type solar 69% · Status neutral 100% · Asset icon no 100%
------------------------------------------------------------------------------------------ 
Figma: map-pin-teardrop (43:2020), Patterns › Map. Default location marker for one asset on an exact spot.
(Other pin sets on the page — map-pin-dot/-square/-pole/-defect/-flow — are not built here.)
Props: status neutral|danger|warning|success|info (C1 words; error = old name for danger), icon = asset icon name (Figma Asset icon=Yes; absent = white dot),
selected / defaultSelected / onSelectedChange (Figma Selected), dimmed (Figma Out of hover), opened (Figma Opened),
label (accessible name), state selected|opened|out-of-hover (forced, gallery).
`function MapPin({ status: st = 'neutral', icon, selected, defaultSelected = false, onSelectedChange, dimmed, opened, label = 'Asset', state, className, ...rest })`

### CanvasBackground
**Tier:** Component
**In handovers:** placed 701× (Value) · usual: Property 1=image (100%)
------------------------------------------------------------------------------------------ 
Figma: canvas-background (1395:196712), Surfaces.
"The infinite, pannable, zoomable ground plane for map-first and node-graph views" — not for document-flow pages.
Props: image (url; Figma State=Image — a map), view {x, y, zoom} / defaultView / onViewChange (drag to pan,
ctrl/⌘ + wheel or pinch to zoom, plain wheel pans), minZoom, maxZoom, children = world content (absolute-positioned
in world px), overlay = fixed UI on top (toolbars, mini-map), apiRef receives { setView, fit(bounds) }.
summary (SF-6, Figma refresh Dec 9): a text summary of what the canvas shows (text or node, e.g. "12 nodes in 3 columns, 2 with errors"),
visually hidden and the canvas's description (aria-describedby; WCAG 1.1.1).
baseMap dark|light|imagery (G3, Nov 25): what the map image is, so map glass picks its fill (data-base-map; foundations/layout.css):
matching the theme → --color-surface-map-glass (black 40), not matching → --color-surface-overlay (black 85). With an image and no
baseMap the map is "undeclared" and takes the safe black 85 (user decision, Nov 25). Without an image (a node canvas) no attribute. Put the same attribute on the map container that holds the slots.
`function CanvasBackground({ image, baseMap, view, defaultView = { x: 0, y: 0, zoom: 1 }, onViewChange, minZoom = 0.25, maxZoom = 2, children, overlay, apiRef, summary, className, style, ...rest })`

### CanvasConnector
**Tier:** Component
Connector between two canvas nodes (world coordinates). Not a Figma component of its own: the framework
screens draw node links as plain hairlines (--color-border) — a horizontal-tangent curve between two points.
Props: from {x,y}, to {x,y}, highlighted (--color-border-strong).
`function CanvasConnector({ from, to, highlighted })`

### DropZone
**Tier:** Component
**In handovers:** placed 8× (Build, Value) · usual: Type change-position-overlay 100%
------------------------------------------------------------------------------------------ 
Figma: move-and-drop-background (4509:30446), Surfaces.
Dashboard edit mode: the dashed drop zone marking where a dragged widget will land.
Props: text (Figma bool `text`: shows "+ Drop here to place"), children = custom label, onDrop(data, event),
active (forced highlight). It accepts HTML5 drops and exposes data-over while something is dragged over it.
`function DropZone({ text = false, children, onDrop, active, className, ...rest })`

### SankeyNode
**Tier:** Component
**In handovers:** placed 691× (Value) · usual: type default 52% / measure 48%
------------------------------------------------------------------------------------------ 
Figma: sankey-atom (1853:12325) — one Sankey node: connector stub + card.
Props: type default|measure, label, from, to (values, e.g. "$1.24B" → "$1.27B"; leave `to` out for a single value),
change (e.g. "4.5%"; Figma compare-data, shown on hover), changeDirection down|up, disabled, state hover (gallery),
accent = colour of the left accent bar used by the organism (css colour / var).
DV-11 (Figma refresh Dec 9): with onClick the node is a button (role="button", Enter / Space run it); without it no role.
`function SankeyNode({ type = 'default', label, from, to, change, changeDirection = 'down', disabled, state, accent, onClick, onKeyDown, className, style, ...rest })`

### SankeyHeader
**Tier:** Component
**In handovers:** placed 57× (Value) · usual: column-header (100%)
Figma: sankey-header (2698:64494) — column summary box ("MEAS. Q1 2025 29 → Q4 2026 24").
Props: abbr ("MEAS."), fromLabel, toLabel, from, to.
`function SankeyHeader({ abbr, fromLabel, toLabel, from, to, className, ...rest })`

### Sankey
**Tier:** Component
**In handovers:** only inside other components (8×); don't place on its own
Figma: sankey-organism (4457:53304) = column strip + sankey-chart (1853:12398) built from sankey-atom/-header.
"Flow: how a total splits through stages (budget allocation, value decomposition, goal → objective → model lineage);
band width = value."
Props:
  columns = [{ id, label, header?: SankeyHeader props }]   (left → right)
  nodes   = [{ id, column, label, from, to, change, type: default|measure|source, count?, color?: violet|green }]
            type=source draws the tall coloured source block (first column, e.g. "6 Goals").
  links   = [{ source, target, value }]  — band colour follows the source block it descends from.
  height (chart body px, default 575), onNodeClick(node), showFit + onFit (value-map-button Input in the corner).
Figma refresh Dec 9:
  NV-14 compact (Figma Expanded=False: the 24-high strip) and the zoom ruler under the strip (ruler, default true), as CanvasColumns.
  DV-10 focus highlights a node's path as hover does; a source block is a tab stop. DV-11 nodes are buttons with onNodeClick.
  DV-13 with more than one source block, a period legend under the strip: each source's colour and its `period` (default its label).
  DV-14 the body scrolls when the laid-out content is taller than `height`; the strip and Fit stay put. DV-15 node.disabled is passed on
  (no click).
`function Sankey({ columns = [], nodes = [], links = [], height = 575, onNodeClick, showFit = true, onFit, compact, ruler = true, className, ...rest })`

### TimelinePhase
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
------------------------------------------------------------------------------------------ 
Figma: timiline-phase-molecule (3967:1765) — one phase row of the Gantt (+ its task list when expanded).
Props: title (Figma Title), subtitle ("Internal"), badge = red badge text (Figma Badge=True, e.g. "6 weeks behind"),
color = a categorical slot 1–12 (rule 10.7; default 1); the pre-2.0.6 family names (teal, muted-purple, steel-blue, rose …) still work
and draw the current role their data-4 step became (deprecated, until 3.0), start / end (fractional slot indexes on the axis),
tasks = [{ title, label ("Q1 2027"), start, end }], expanded / defaultExpanded / onExpandedChange,
onAdd, onMore (hover actions), slots (number of axis slots, set by the chart), state hover (gallery).
Figma refresh Dec 9: DV-17 a bar is focusable and shows the kit Tooltip with its name and "start – end" on hover and focus (the other bars
dim, rule 10.6); DV-19 each phase and task row says its dates in hidden text ("Q1 2027 to Q2 2027"). The labels come from the chart's
axis (slotLabels, set by TimelineChart) or startLabel / endLabel on the phase or task. DV-18 rows take the hover fill.
old group names → the same step-3 targets charts use (audit run 2 T2-14), so one old name draws one colour everywhere
`function TimelinePhase({ title, subtitle, badge, color = 1, start = 0, end = 1, tasks = [], expanded, defaultExpanded = false, onExpandedChange, onAdd, onMore, slots = 20, groups = 5, slotLabels, startLabel, endLabel, state, className, ...rest })`

### TimelineChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: timeline-chart-organism (3967:38286) — "use this". Gantt: phases on a time axis (e.g. investment phases
across a 5-year plan); shows sequential vs parallel work. In the DS (owner Dec 10, DV-A1: Catalyst needs a timeline / Gantt for
investments; rule 14.16 no longer lists it). Editing in the chart (dragging or resizing bars) is not built: open, to design in group 9.
Props: groups = [{ label: '2027', slots: ['Q1','Q2','Q3','Q4'] }] (the axis), phases = TimelinePhase props[] (+ id),
title ("Phase"), onAddPhase (shows the header + on hover, Figma State=Hover), slot positions are global indexes
across all groups (Q1 2027 = 0, Q2 2027 = 1, … ).
DV-16 (Figma refresh Dec 9): the phase header can carry the table header parts, all off by default: sort ('asc' | 'desc' | null) +
onSort(next), filter ({ applied, onClick }: the column filter button; open IFS.ColumnFilter from onClick), hint (text: FieldHint).
`function TimelineChart({ groups = [], phases = [], title = 'Phase', onAddPhase, sort, onSort, filter, hint, state, className, ...rest })`

### placeMapSlots
**Tier:** Utility (function; the kit runs it for you)
placeMapSlots(el): place the top and bottom bars of one `.ifs-slots` container now (normally the kit does this for you)
`function placeMapSlots(el)`

### watchMapSlots
**Tier:** Utility (function; the kit runs it for you)
watchMapSlots(): keep every `.ifs-slots` placed as panels open, close and resize. Started once on load; safe to call again.
`function watchMapSlots()`

## charts

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/charts.jsx

### DataVizBar
**Tier:** Component
**In handovers:** placed 4× (Plan) · usual: State=Default (100%)
Figma: bar-atom (4457:32996)
Props: state default|hover|out-of-focus|background|loading, color = categorical slot (default 1) or a data-viz token (old group names
with step still work), children = the value label (show-value; absent = hidden). Fills its parent. Hover keeps the full colour;
out-of-focus is dimmed (Dark darkens, Light mixes with the card; never transparent, D5).
The value inside the bar takes --color-text-on-solid (white) or --color-text-on-solid-dark (black), whichever contrasts more with the bar's
colour (G2 #18, Nov 25; as the slice labels, rule 10.11; owner Dec 11: the same in both themes, by the colour alone).
`function DataVizBar({ state = 'default', color = 1, step = 4, children, className, style, ...rest })`

### DataVizGroupedBar
**Tier:** Component
**In handovers:** placed 4× (Plan) · usual: Type vertical 100% · Progress false 100%
Figma: grouped-bar-molecule (4457:37362)
Props: type horizontal (segments stacked top→bottom) | vertical (segments side by side), progress (meter: value against max on a
neutral track), values = numbers (segment sizes; categorical slots 1, 2, 3 … in order — or, when color is a 2.0.7 family name, that
family's ramp steps 2, 4, 6 … (rule 10.7); an old group name (deprecated) keeps its steps 4, 5, 6 …), value + max (progress), showValues,
label (the progress meter's accessible name, default "Progress").
`function DataVizGroupedBar({ type = 'horizontal', progress = false, values = [], value = 0, max = 100, color, showValues, format = defaultFormat, label = 'Progress', className, style, ...rest })`

### DataVizLine
**Tier:** Component
**In handovers:** placed 18× (Plan) · usual: Dashed true 89%
Figma: line-atom (4440:32650)
Props: dashed (3/5 dash — median, reference lines; a dash on a data line is the person's choice, never a meaning the kit assigns, rule 10.13), orientation horizontal|vertical. Fills its parent's width (or height).
`function DataVizLine({ dashed = false, orientation = 'horizontal', className, ...rest })`

### DataVizIndicator
**Tier:** Component
**In handovers:** placed 165× (Plan, Explore) · usual: Type point 99%
Figma: indicator-atom (4440:32643)
Props: type default (8px data point) | selected (point + white ring) | intended-target (2×16 target tick), color = categorical slot (default 1) or data-viz token.
`function DataVizIndicator({ type = 'default', color = 1, className, style, ...rest })`

### ValueLabel
**Tier:** Component
**In handovers:** placed 58× (Plan) · usual: State=Secondary (52%)
Figma: value-label-atom (4440:32611)
Props: state primary|secondary|tertiary|empty|loading, children = the value text (Label/M/medium 14/20).
`function ValueLabel({ state = 'primary', children, className, ...rest })`

### LegendSwatch
**Tier:** Component
**In handovers:** placed 12× (Plan) · usual: State=Default (100%)
Figma: legend-swatch-atom (4440:32628) + info-hint-item (12:121968). One legend entry, two layouts (2.0.3: replaces InfoHintItem).
Props: layout inline (horizontal legends: entries sit side by side) | row (vertical lists: fills its row, name truncates,
value right-aligned); color = the data's colour: a categorical slot (1–12), 'other', a data-viz token, or 'neutral' (grey swatch for
no-change data; `neutral` prop does the same); for non-chart legends any colour token; shape (2.0.6, D4: the swatch matches the mark)
square (bars, areas, slices, cells) | line | dashed (lines) | dot (scatter); label; value (optional on every entry, tabular figures);
icon (16, after the name); state default|hover|out-of-hover|intended-target; swatchOpacity (opacity-coded ramps).
Hover only: legend entries are not clickable (Figma); hovering one dims the other series in the chart.
fc = the series' index among lines: in forced colours the line swatch draws that series' dash style (G1).
`function LegendSwatch({ layout = 'inline', state = 'default', color = 1, step = 4, shape = 'square', neutral, label, value, icon, swatchOpacity, fc, className, ...rest })`

### Legend
**Tier:** Component
A legend: the entries for one chart. Props: items [{ key, label, color, step, shape, neutral, value, icon }] (the same colours the chart
draws), layout inline (horizontal, wraps) | row (vertical list), showValues (default true: shows each item's value
when it has one; false hides all values), align center|start (inline only).
`function Legend({ items = [], layout = 'inline', showValues = true, align = 'center', className, ...rest })`

### DataVizHeader
**Tier:** Component
**In handovers:** placed 123× (Plan, Value) · usual: Right element false 72%
Figma: data-viz-header-molecule (2154:2068)
Props: title (H4, --color-text, on every chart-card header: chart card and organism, Nov 25), subtitle (item 11: one line under the title,
Body/M, ellipsis with the full text on hover),
state default|hover (forced; real hover/focus of the header or its card also shows the hover row),
Right element: segments = SegmentedControl options (size M, rule 14.15) with segmentValue/defaultSegmentValue/onSegmentChange,
or button = { label, onClick, iconRight } (Tertiary S). Hover row: drag handle (draggable), and ghost icon-buttons
for onEdit / onDelete / onMore. hoverActions = custom hover-only node, viewSwitch = the chart card's Chart / Table switch (after the hover row),
slot = always-visible end node (Figma "Slot"; the chart card's Evidence button).
The controls sit in one row (.ifs-dv-header__controls); on the chart card that row is the title row (item 11: titles line up in every card,
with or without a subtitle).
`function DataVizHeader({ title, subtitle, state, segments, segmentValue, defaultSegmentValue, onSegmentChange, button, onEdit, onDelete, onMore, draggable = true, hoverActions, viewSwitch, slot, className, ...rest })`

### DataVizCard
**Tier:** Component
**In handovers:** placed 23× (Plan) · usual: State=Default (100%)
Figma: data-viz-card-organism (4457:33030)
Props: state default|hover|drag|cooper, title, header = extra DataVizHeader props, children = Content slot, legend (node, below content).
variant="chart" is the card every core chart (chart-column … chart-funnel) is drawn in (2.0.6, D1 / D2): the container rule (inset on
all four sides, stack gap between header, plot and legend) and a fixed height, size default (--size-data-viz-card, 3 stat-card rows + 2 page gaps:
380 / 332 / 284 at a 16 gap) | large (2 default cards + the page gap: heatmaps, many bars, long legends); the plot fills what is left.
Header (items 9 and 11, Nov 25): title (H4, --color-text) with an optional one-line subtitle (Body/M, --color-text-soft) under it; the
6-dot drag handle sits in the start inset on hover / keyboard focus (the title never moves). At the end: [hover / focus: Edit with Cooper
(onEditWithCooper; false hides it; inside ⋯ on cards under 416 px), ⋯ (Move, then menuItems), actions] · Chart / Table switch (icon-only
SegmentedControl M, when onViewChange is set; `view` = 'chart' | 'table') · Evidence button (onCooper; always visible). A chart's own
control (header.segments, e.g. Year / Quarter) stays first. description = screen-reader text for the chart (aria-describedby; also at the
top of the table view); never shown on the card (WCAG 1.1.1 is met by it and the table view; the visible "show descriptions" setting was
removed Nov 30).
movable (default true): drag from the header and keyboard move (Space / arrows / Space / Esc; useCardMove), with onMove, onMoveEnd,
onDragEnd. menuItems = the screen's real extra ⋯ items (Menu items: download, full screen, remove from dashboard …).
hideControls hides the switch and Evidence (no data to switch or explain: loading, empty, error, no results; D9).
legendPosition below (default) | beside (pie and donut: the list sits beside the plot); the same name as the charts' prop (rule 10.5).
legendPlacement is its deprecated alias (removed in 3.0). autoHeight = no fixed height (the `height`
escape hatch). bare = no frame: no padding, fill, border or header — just the content and legend, for a chart placed inside another
frame that already draws the header (e.g. a dashboard widget); it fills that frame's height.
`function DataVizCard({ variant = 'organism', state, title, subtitle, description, header, legend, children, onCooper, onEditWithCooper, view, onViewChange, actions, menuItems, movable = true, onMove, onMoveEnd, onDragEnd, bare, size = 'default', legendPosition: legendPositionIn, legendPlacement, hideControls, autoHeight, className, style, ...rest })`

### DataVizTooltip
**Tier:** Component
**In handovers:** placed 5× (Value, Build) · usual: chart-info-modal (80%)
Figma: data-viz-modal-organism (4440:32681) and the chart-info-modal tooltip used by every core chart.
Props: title, subtitle (Category line above the title → organism layout, value right of the title),
value (chart layout: second line), delta = { text, direction up|down, tone positive|negative }, items = [{ label, value, color, shape }]
(shape square | line | dashed | dot: the same swatch as the legend, D4; no shape = dot; swatches show only when more than one item has a colour,
so a single-series tooltip has none; sub: true = a row under the one above, indented, no swatch, e.g. the series folded into "Other"),
showValue (Figma show-value),
variant chart (content-sized, 12–20rem, D5) | modal (256). children are appended under the items.
`function DataVizTooltip({ title, subtitle, value, delta, items = [], showValue = true, variant = 'modal', children, className, ...rest })`

### ColumnChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-column (9862:12468) — one measure across few or time-ordered categories; zero-based, one colour (slot 1).
Props: data = [{ label, value, reference?, plan?, range?: { low, high } (DV-22), delta?, details? }], valueLabel (legend + table), referenceLabel (white peer-median tick), rangeLabel (default "Peer range"),
references = [{ value, label }] (rule 10.13: budget cap, target, threshold lines), forecastFrom (rule 10.13, as LineChart) = the last
actual point (a data index or label): a "Today" line after that column and a faint "Actual" zone behind the past columns (only when there
are columns on both sides); the tooltip says "Actual" and the table marks those rows "(actual)" (actualLabel, todayLabel, actualSuffix rename
the words, rule 11.8). Bars stay solid in the series colour:
forecast is the default and unmarked. plan: <number> on a datum = the plan value, a short line across that bar in the strong neutral
(in the legend, tooltip and table as "Plan"; planLabel renames it; the value axis includes it).
Deprecated (2.0.8, until 3.0): forecast: true on a datum draws a normal solid bar (without forecastFrom, Today stands before the first
one); plan: true draws a normal solid bar; forecastLabel is ignored.
color (categorical slot or data-viz token; default 1), format(v) for values/axis, tooltip(datum, i) → DataVizTooltip props, valueTicks.
Shell props (every chart): see ChartShell; among them legendPosition below | beside (2.0.7: where the legend sits; unset = the type's default, rule 10.5).
`function ColumnChart(props)`

### HistogramChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-histogram (9864:14012) — distribution of one measure across bins (contiguous zero-based columns, 1 px apart).
Props: values = raw numbers + bins (count, default 10) or binWidth — or data = pre-binned [{ label, value }];
binFormat(lo, hi) for bin labels, valueLabel (default 'Count'), + ColumnChart props.
`function HistogramChart({ values, bins = 10, binWidth, binFormat, data, valueLabel = 'Count', ...props })`

### BarChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-bar (9862:12961) — horizontal bars for many categories, long labels or rankings (sort biggest → smallest).
Props: as ColumnChart + sort (true = biggest first), labelWidth (category column, default 96; 'auto' = the widest label). Values are labelled at the bar end.
color on a datum (a data-viz colour, as `color`) colours that bar only (2.0.8, Q7: the impact-distribution bars keep loss / no change / gain).
references = [{ value, label }] (rule 10.13): vertical dashed lines, labelled at their top end.
`function BarChart(props)`

### GroupedColumnChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-grouped-column (9862:13445) — series side by side per category; every series is drawn, 4 or fewer read best (rule 10.9); consistent series order + legend.
Props: data = [{ label, [series.key]: number, reference?, delta?, details? }], series = [{ key, label, color? }] (every series is drawn
(item 7, Nov 25); 4 or fewer read best: guidance, not a cap; a stacked column or small multiples when there are many), referenceKey (default 'reference') +
referenceLabel, references = [{ value, label }] (rule 10.13), format, tooltip, valueTicks. + shell props. Bars stay at least 4 px wide with the 1 px card-colour gap (D8).
DV-N1 (Nov 30, rule 10.13; off unless the screen sets them): forecastFrom = the last actual point (an index or a label), as ColumnChart: a
"Today" line after that group and a faint "Actual" zone behind the past groups (only with groups on both sides); the tooltip says "Actual"
and the table marks those rows "(actual)" (actualLabel, todayLabel, actualSuffix). plan: <number> on a datum = the plan, one short line
across the whole group in the strong neutral (3 px, a little wider than the group; "Plan" in the legend, tooltip and table; planLabel).
`function GroupedColumnChart(props)`

### StackedColumnChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-stacked-column (9863:11139) — composition of a total per category; the one stacked-column component (D8).
Series stack bottom → top in series order (most important first, on the baseline); up to 8 segments, the rest fold into "Other"
(fewer read better: 5 or fewer recommended). 1 px card-colour gap between segments (--border-width-default, WCAG 1.4.11); only the outer end of the whole column is rounded.
Props: data = [{ label, [series.key]: number, color?, delta?, details? }], series = [{ key, label, color? }], format, tooltip, valueTicks,
references = [{ value, label }] (rule 10.13). + shell props.
DV-N1 (Nov 30, rule 10.13; off unless the screen sets it): forecastFrom = the last actual point (an index or a label), as ColumnChart: a
"Today" line after that column and a faint "Actual" zone behind the past columns (only with columns on both sides); the tooltip says
"Actual" and the table marks those rows "(actual)" (actualLabel, todayLabel, actualSuffix).
levels (2.0.7, rule 10.7 "groups with levels inside"): each column is a group and the series are its levels (baseline first). The group
takes a dark slot (data[i].color: 1 · 3 · 5 · 7 · 9 · 11 or a family name; default the i-th dark slot) and its levels take that family's
sequential ramp from step 2 (= the slot) upwards: up to 4 levels every other step (2 · 4 · 6 · 8), 5–8 every step (2 … 9), past 8 the
rest fold into "Other". Up to 6 groups. The legend names the levels in the ramp of the hovered column (the first column at rest); the
tooltip and table name each level.
`function StackedColumnChart(props)`

### LineChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-line (9863:11650) — change over time; every line solid in its series colour, forecast is the default and unmarked
(rule 10.13, decided Nov 27); optional peer band + dashed median.
Props: data = [{ label, [series.key]: number, … }], series = [{ key, label, color?, dashed?, points?, plan? }] (A34, Nov 30: no points by
default; points: true shows a series' points; on hover every line shows its point at the hovered position, where the tooltip reads; a lone
value still shows as a dot. plan: true = a plan line, thin 1 px in the strong neutral, never a data-viz colour, rule 10.13. dashed = a
dashed line: the person's choice (charts are customisable), never a meaning the kit assigns; every line is solid by default and the kit
never dashes a data line itself, A33, rule 10.13), band = { low, high, mid?, label } (the peer range, rule 10.13: keys into data; drawn as a --color-data-viz-band band + a dashed mid line in the peer-median colour), referenceKey/referenceLabel
(dashed white line), zeroBased (default false — lines need not start at 0), endLabels (default true: each line is named at its end, D4;
when the names collide or don't fit, a vertical legend sits on the end side of the plot instead; a legendPosition turns them off), format, tooltip, valueTicks. Every
series up to 12 has its own colour (keep it to 8 where you can: guidance); the 13th and later draw in the "Other" grey with one legend entry. Hover anywhere picks the nearest point; ← → move it with the keyboard.
Missing data (2.0.7, item 14): a missing value (null / undefined) breaks the line; a value with no neighbours is drawn as a dot so it never
disappears; the tooltip says "No data" there. connectGaps (default false) joins across the gap with a dotted bridge, so it never reads as data.
references = [{ value, label }] (rule 10.13: budget cap, target, threshold lines). forecastFrom (rule 10.13) = the last actual point, "today"
(a data index or label): a "Today" line stands there and a faint "Actual" zone lies behind the past points (only when there are points on
both sides); every line stays solid; the tooltip says "Actual" and the table marks those rows "(actual)" (actualLabel, todayLabel,
actualSuffix rename the words, rule 11.8).
curve (DV-U3, owner Dec 10) 'straight' (default: period data, straight segments never invent values between points) | 'smooth' (monotone
cubic along x, never overshooting a point: for continuous trends, not period totals). It shapes the lines, the area fill, the peer band and
the reference line; a dotted connectGaps bridge stays straight. AreaChart takes it too.
A KPI headline above the chart (Figma draws one, DV-U2) is screen content: the chart's subtitle or a StatCard, not a chart part.
`function LineChart(props)`

### AreaChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-area (9863:12167) — cumulative volume over time; zero-based; series fill fades from 45% to 0 of its colour.
Props: as LineChart (zeroBased defaults to true; points hidden unless series.points, like every line: A34; curve straight|smooth, DV-U3).
`function AreaChart(props)`

### PieChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-pie (9866:12309) — parts of one whole with few slices (prefer DonutChart). Slices largest → smallest clockwise from 12;
up to 7, then "Other"; colours follow the displayed order. The legend is a list beside the chart; share % labels sit on the bigger slices, so the
list shows names only, plus the % of a slice too small for its label, or the amount when the value is an amount (DV-U4b, owner Dec 10; rule 10.5).
The tooltip and the table view give every value.
Props: data = [{ label, value, color?, opacity?, delta?, details? }], sort (default true), valueLabel, format, tooltip,
legendValue auto (default, the rule above) | none (names only; small slices still show their %) | value (every row shows the formatted value). + shell props.
`function PieChart(props) { return <RoundChart {...props} donut={false} />; }`

### DonutChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-donut (9866:12774) — share of a whole; one legend beside it; the hole carries the total.
One layout for every donut, whatever the slice count: the list beside it, never names and values on the ring (DV-U4, owner Dec 10; rule 10.5).
Hover: the others dim, the hovered slice stays in place (no pop-out; DV-U5, owner Dec 10; rule 10.6).
Props: as PieChart + centerValue (big number) + centerLabel (caption under it).
`function DonutChart(props) { return <RoundChart {...props} donut />; }`

### ScatterChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-scatter (9866:13245) — relationship between two measures; clusters and outliers.
Props: data = [{ label, x, y, series?, size?, delta?, details? }], series = [{ key, label, color? }] (absent = one series; up to 8,
then "Other"), xFormat, yFormat (default format), xUnit (suffix on the last x tick, e.g. "days"), xLabel/yLabel (table + tooltip names),
xReference / yReference (dashed white peer-median lines) + referenceLabel, bubble (size → radius, with a size key in the legend),
sizeLabel, tooltip, valueTicks. + shell props. Every point has at least a 24 px hit area (G8).
`function ScatterChart(props)`

### BubbleChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-bubble (9866:13788) — scatter with a third measure as bubble area. Props: as ScatterChart; data items carry `size`.
`function BubbleChart(props) { return <ScatterChart {...props} bubble />; }`

### GaugeChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-gauge (9867:618) — one KPI against one reference value on a 180° arc.
Props: value, max (default 100), min (0), target (solid white tick reaching outside the arc), reference (dashed white tick across the arc), format (default v → v%),
label (caption under the number), valueLabel / targetLabel / referenceLabel (legend), color (slot, default 1), delta, details, tooltip. + shell props.
`function GaugeChart(props)`

### WaterfallChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-waterfall (9866:16075) — bridge from a start value to an end value through increments.
Props: data = [{ label, value, total? }]: total:true bars stand on 0 (value given = reset the running total; omitted = show it),
other bars float as +/- steps. better = 'increase' (default: a value bridge, so increases are better) | 'decrease' (a cost or risk bridge)
| 'none' (no good or bad): the better side takes azure (diverging negative), the worse side rose (diverging positive); with 'none' increases
are rose and decreases azure (rule 10.8, decided Nov 26). colors = { total, increase, decrease } overrides (total default neutral); never
colour alone — every step is signed + / −. labels = { total, increase, decrease } (legend), format, tooltip, valueTicks. + shell props.
`function WaterfallChart(props)`

### FunnelChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-funnel (9867:1065) — drop-off across ordered stages.
Props: data = [{ label, value, reference? (peer value for that stage → white ticks), delta?, details? }], color (stages; categorical slot,
default 1, fading per stage), outcomeColor (last stage; default slot 3 — set null to keep one colour), stageLabel/outcomeLabel/
referenceLabel (legend), format (default full number), tooltip. + shell props.
`function FunnelChart(props)`

### HeatmapChart
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: chart-heatmap (9866:14280) — ordered magnitude across a matrix, one sequential ramp (D7): more = lighter, 5 classes
(ladder steps 1 · 3 · 5 · 7 · 9) or 9 when the heatmap is dense. The legend is a scale bar below (D4).
Props: rows = [labels], columns = [labels], values = [[row][col] numbers], ramp (violet default | indigo | azure | teal | terracotta | rose; pick the ramp of the entity the chart shows, rule 10.8),
classes 5 | 9, color (legacy: one colour with opacity by value, Figma parity), columnLabelEvery (auto),
lowLabel / highLabel (scale ends), valueLabel, format, tooltip(cell = { row, column, value, r, c }). + shell props.
`function HeatmapChart(props)`

### BoxPlotChart
**Tier:** Component
BETA, not reviewed (owner Dec 10, DV-7): may change after the data-viz review.
Figma: chart-box-plot (9866:14997) — compare distributions side by side: per category a box from Q1 to Q3 with the median line, whiskers
from min to max (outliers excluded) and outlier dots; an optional peer box beside it (Q1–Q3 + median, the white reference colour, as the
peer-median tick of ColumnChart). Zero-based value axis like the column family; hover or focus a category: the others dim (rule 10.6)
and the tooltip gives the median (and delta), Q1 to Q3, the outliers and the peer median.
Props: data = [{ label, min, q1, median, q3, max, outliers?: number[], peer?: { q1, median, q3 }, delta?, details? }],
valueLabel (legend + table, default "Value"; the legend reads "{valueLabel} · Q1 to Q3"), peerLabel (default "Peer"; legend
"{peerLabel} Q1–Q3 · median"), color (categorical slot or data-viz token; default 1), format, tooltip(datum, i), valueTicks. + shell props.
`function BoxPlotChart(props)`

### TreemapChart
**Tier:** Component
BETA, not reviewed (owner Dec 10, DV-8): may change after the data-viz review.
Figma: chart-treemap (9867:132) — hierarchical part-to-whole by area: tiles grouped by `group` (the groups laid out first, then the
items inside each, both squarified, so a group stays together), 1 px card-colour gap between tiles (rule 10.9). Each group takes a
family (groups[].color: a family name or a dark slot 1 · 3 · 5 · 7 · 9 · 11, as StackedColumnChart levels; default the i-th family);
its biggest item takes the family's dark colour (sequential step 2, = the legend swatch) and the next ones step up its ramp (3, 4 …),
so neighbours in a group stay apart. The legend names the groups (hovering one dims the others). Name + value sit inside a tile when
they fit (the label in --color-text-on-solid or -on-solid-dark by contrast, rule 10.11), otherwise the tile is unlabelled (tooltip and
table still give it). Hover or focus a tile: the others dim; the tooltip gives the value (and delta) and the item's breakdown
(details). Keyboard: the plot is one tab stop, arrows move between tiles in layout order.
Props: data = [{ label, value, group?, delta?, details?: [{ label, value }] }], groups = [{ key, label, color? }] (no groups = one
group, no legend), valueLabel (table, default "Value"), format, tooltip(datum, i). + shell props.
`function TreemapChart(props)`

### ProgressRing
**Tier:** Component
**In handovers:** placed 37× (Plan) · usual: % 60 86%
Figma: progress-ring-molecule (4619:18187)
Props: value 0–100 (Figma % variants 0/10/20/40/50/60/80/100 — any value works), size (default 24), label = accessible name.
showValue (DV-2, owner Dec 10; optional, off by default): the rounded % beside the ring at the inline end (--space-100 gap, Label/M/medium,
text soft, tabular), aria-hidden: the ring already has aria-valuenow. announce (DV-1, opt-in): milestones 25/50/75/100 %, as on ProgressBar.
The track is --color-border, shared with ProgressBar (owner Dec 10, 6-R1 E).
`function ProgressRing({ value = 0, size = 24, label = 'Progress', showValue, announce, className, ...rest })`

### EvidenceStrength
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: evidence-strength-bar-molecule (67:6634)
Props: value (%), thresholds = [review, approve] (default [70, 90]), min (left end of the Reject band, default 50), title,
labels = [reject, review, approve] captions. Type (Reject|Review|Approve) follows the value: the active band is drawn solid.
`function EvidenceStrength({ value = 0, thresholds = [70, 90], min = 50, title = 'Evidence strength', labels, className, ...rest })`

## data

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/data.jsx

### counterParts
**Tier:** Component
Data Display family — Figma page Data Display (3501:10172) + progress-bar-molecule (1674:1902).
`function counterParts(children, exact)`

### useProgressAnnounce
**Tier:** Component
`function useProgressAnnounce(on, value, label, off)`

### Badge
**Tier:** Component
**In handovers:** placed 363× (Explore, Build, Command, Plan, Value) · usual: Color white 84% · Size s (20) 64%
Figma: badge-atom (83:52162)
DD-1 (Figma refresh Dec 9): color="ghost" is the name of the no-fill badge (Figma Color=Ghost); "false" / false stay as aliases until 3.0.
Badge = category (owner Dec 10, Badge-1): for status use Indicator (or Status for risk, readiness, approval). Its colours are category colours;
the status-word colour props still work (danger|success|warning|neutral = red, green, orange, white, C1).
Props: color white|red|green|orange|info|ghost|loading, or the status words above (ghost, was false: no fill, sentence-case Label/M/medium caption; info = black fill
with --color-text-info + --color-icon-info, as the Patterns source-card draws it), black = deprecated alias of white until 3.0 (owner Dec 10, Badge-2; warns once),
borderless (kept for old calls; since Badge-2 no badge has an edge to drop), size l|m|s (default s since 2.0.7, rule 14.15; was m), iconLeft / iconRight (icon names; Figma default shows system-star-favourite on the left),
One neutral badge (owner Dec 10, Badge-2, supersedes 6-D): the white look, no edge; fill --color-background-badge-neutral.
indicator (show-indicator) is deprecated until 3.0 (owner Dec 10, 6-H; still drawn, warns once): Badge = category, Indicator = status, so put an
Indicator next to the badge instead. avatar = Avatar props (show-avatar; XS (20) in L, XXS (16) in M/S), flag = node (show-flag), children = label.
Width (owner Dec 10, 6-C): at most 12.5rem; a longer label ends in an ellipsis (CSS, so the DOM text, and what a screen reader says, stays whole)
and the full text shows as the native title tooltip while it is cut (a badge is not focusable, so the kit Tooltip cannot be used; string labels only).
`function Badge({ color = 'white', size = 's', borderless, iconLeft, iconRight, indicator, avatar, flag, children, className, ...rest })`

### Indicator
**Tier:** Component
**In handovers:** placed 138× (Value, Plan, Build) · usual: Size s 63% · Type blue 67%
Figma: indicator-molecule (1074:180251) + status-indicator-atom (789:39211); one Indicator (G6-6 B, owner Dec 10): the dot alone, or
the dot plus a label (children). IFS.StatusIndicator is a deprecated alias until 3.0.
Props: type info|success|warning|danger|neutral (the status words, rule 1.1) or accent|disabled|cooper|archive|loading; the colour words
orange|green|red|blue|purple|gray and error still work as aliases (same colours: 2.0.3; the default is orange = warning), size s|xs, children = text,
buttonRight = icon name (Figma "button right": tertiary S icon-button), onButtonClick, buttonLabel.
With no children (and not loading) it is the dot alone (8, the old StatusIndicator): give it `label` (read by screen readers, role img) unless a word next
to it carries the meaning, then pass aria-hidden (rule 9.3: colour alone never carries meaning). stroke (Figma Stroke=True: a 1px
--color-surface-primary ring, for a dot on top of something; B1: Figma 1.5 snaps to 1).
`function Indicator({ type = 'orange', size = 's', children, label, stroke, buttonRight, onButtonClick, buttonLabel, announce, className, ...rest })`

### StatusIndicator
**Tier:** Component
**In handovers:** placed 864× (Plan, Value, Build, Explore) · usual: Stroke false 92%
StatusIndicator: the old name of Indicator with no text (owner Dec 10, G6-6), deprecated until 3.0 (warns once). Its props map:
state → type (default → neutral, the old words error / blue still work), stroke, label (no label = decorative, aria-hidden, as before).
`function StatusIndicator({ state = 'default', label, ...props })`

### Status
**Tier:** Component
Props: kind risk|readiness|approval, type (risk: success|warning|danger; readiness: success|warning|danger|in-progress|active|loading,
done = success; approval: success|rejected|awaiting|empty), layout chip|row|mark (default: risk chip, readiness row, approval mark),
children = label (defaults per kind and type: risk "Auto-resolved" / "Moderate risk" / "Critical risk"; approval "Approved" /
"Needs revision" / "Awaiting, time to notify" / "Not acted yet"), announce (DD-4).
chip (the risk look: a pill you can click): state hover|focus (forced, gallery), disabled, loading, onClick → button.
row (the readiness look: label, text at the end): end = text at the end of the row (`right` still works, deprecated until 3.0, rule 11.4)
OR indicators = [{ type, label }] (XS Indicators).
mark (the approval chain's 32 mark, no text): label = the accessible name (defaults to the type's label).
`function Status({ kind = 'risk', type, layout, children, label, end: endIn, right, indicators, state, disabled, loading, onClick, announce, className, ...rest })`

### RiskStatus
**Tier:** Component
**In handovers:** only inside other components (378×); don't place on its own
RiskStatus: the old name of Status kind="risk" (chip) (owner Dec 10, G6-7), deprecated until 3.0 (warns once).
`function RiskStatus(props)`

### ReadinessStatus
**Tier:** Component
**In handovers:** placed 66× (Plan, Value) · usual: Type done 48% / in progress 45% · Right-section text 56% / status 38%
ReadinessStatus: the old name of Status kind="readiness" (row) (owner Dec 10, G6-7), deprecated until 3.0 (warns once). type done = success.
`function ReadinessStatus({ type = 'done', ...props })`

### ApprovalStatus
**Tier:** Component
**In handovers:** placed 398× (Value, Build, Plan) · usual: type empty 32% / success 27% · Size s 63%
ApprovalStatus: the old name of Status kind="approval" (mark) (owner Dec 10, G6-7), deprecated until 3.0 (warns once). Was in the
approval chain pattern (Patterns "status" 12:210060). Note: type="empty" now draws status-neutral-filled (was the dashed ring, which
means "in progress" in the one icon table).
`function ApprovalStatus({ type = 'empty', ...props })`

### Avatar
**Tier:** Component
**In handovers:** placed 196× (Plan, Command, Value, Build) · usual: Size m (32) 42% / 24px 17%
Figma: avatar-atom (260:17144) + avatar-organism (260:19923)
Props: initials (Figma Label, e.g. "UN") or name (initials derived), size xxs (16)|xs (20)|s (24)|m (32)|l (40)|xl (56),
type black|red|dark-orange|orange|yellow|brown|dark-blue|blue|light-blue|green|lime|dark-purple|purple|light-purple|dark-pink|light-pink|image|awaiting|cooper|inactive|loading
  or "auto" (picks a collaboration colour from the name), src (Type=Image), status = risk-atom type check|online|offline|warning|error (Figma show-status; absent = hidden),
onClick makes it a button with Figma Hover/Pressed/Focus states. Several people in a row: IFS.AvatarGroup (below; owner Dec 10, DD-U1 + DD-A2).
`function Avatar({ initials, name, type = 'black', src, size = 'm', status, state, onClick, label, className, ...rest })`

### AvatarGroup
**Tier:** Component
AvatarGroup (owner Dec 10, DD-U1 + DD-A2; Figma avatar-organism Usage text): part of the Avatar component. A row of people that keeps
a fixed width: at most `max` avatars (default 4), overlapping slightly, each with a ring of the surface colour so the overlaps read,
then a "+N" chip the size of the avatars (Label medium, neutral fill) whose accessible name is "and N more". "+N" is a button: it opens
the compact Popover (size s, as ChipRow's "+N") listing the hidden people (avatar + name).
Props: people = array of Avatar props (name / initials / type / src), size (as Avatar: xxs|xs|s|m|l|xl, default m), max (default 4),
onPersonClick(person, index) optional (each avatar and each listed person becomes a button), label (the group's name, default "People";
also the popover title). The group is role="group"; each visible avatar keeps its own name for screen readers.
`function AvatarGroup({ people = [], size = 'm', max = 4, onPersonClick, label = 'People', className, ...rest })`

### StatCard
**Tier:** Component
**In handovers:** placed 104× (Plan) · usual: Size m 100% · Loading false 100%
Figma: stat-card-organism (3643:35055)
Props: size m|s (default m, rule 2.6, Nov 25: M everywhere and the only size on dashboards and in the widget builder, there with the description inline; s = an option for dense page layouts), title (show-title), value, description, descriptionPosition below|inline (below = value over a sentence-case
Label/M/medium caption, as the Patterns file draws it; inline = the library's default slot: description beside the value), trend (e.g. "3 %"; show-trend), trendDirection up|down,
badge = Badge props (show-badge; Figma default Color=Red S), children = additional content slot, loading,
compare = { from, to, fromLabel, toLabel } (replaces value: two caption-over-value columns joined by an arrow, from in --color-text-softer;
without `from` only the `to` column shows). Screen readers (CD-5, WCAG 1.4.1): the trend is read "Up 3 %" / "Down 3 %" and the compare
arrow as "to". The one stat card: it replaces QuickStatCard and CompareStatValue (2.0.3).
Dashboards (Nov 25): one variant, size="m" descriptionPosition="inline" — its height comes from its content (--space-inset all round,
title → value --space-inset) and is the dashboard row unit --size-data-viz-row (116 / 100 / 84); never mixed with below-description cards.
Row of stat cards (B7, owner Dec 9; Figma stat-cards-row 12:104002, was StatCardsRow): StatCard with `cards` = [StatCard props] draws the row:
rows 1 (every card on one line, equal width) | 2 (two per line), on the grid; children = extra cards/nodes. StatCardsRow stays a deprecated alias.
`function StatCard({ cards, rows, ...props })`

### ContentCard
**Tier:** Component
**In handovers:** placed 3,076× (Build, Explore, Plan, Command) · usual: Size m 70%
Figma: content-card-organism (3643:32067)
Props: size m|s, title, description (show-description), avatar = Avatar props (show-avatar, L 40),
control = node (show-checkbox / show-radio-button / show-switch → pass IFS.Checkbox etc.), iconRight = icon name (Figma arrow-right),
iconLeft = icon name before the title (show-icon-left; Figma default arrow-caret-right-filled),
meta = short read-only info at the end of the title row (a count, a date, time left, a value; Body/M secondary, truncates first; rule 14.17),
iconButton = { icon, label, onClick } (show-icon-button), top / bottom = slot nodes (with no title/description/avatar/control/icons
the title block is skipped, so a slots-only card holds just its slots),
tertiaryAction / primaryAction = Button props incl. children (show-buttons, show-tertiary-button, show-primary-button),
selected, cooper (Figma State=Cooper), loading, state (forced: hover|pressed|focus|drag|selected|cooper), onClick → focusable role=button,
href → the card opens that page. 5-C (owner Dec 9): with onClick / href and buttons, slots or a control (or any href), the card uses the
stretched-target pattern (as NodeCard, FileCard, NotificationCard): one real button / link on the title stretched over the card, the other
buttons beside it as their own tab stops; no button inside a button. No visual change.
Title (CD-3, rule 2.12): a string title stays on one line with "…"; when it is cut, the kit Tooltip shows the full title on hover and on
keyboard focus (the card's open button, the card, or the cut title itself, which then becomes focusable). A node title keeps its own layout.
Control (CD-1): a checkbox, radio or switch passed as `control` with no label of its own is named by the card title (aria-labelledby).
Move (CD-4): draggable makes the card a real drag source (HTML5 drag; onDragStart / onDragEnd), with the drag look while it is dragged, and
a keyboard move: the card is a tab stop, Space picks it up, the arrow keys move it one grid step (onMove({ col, row })), Space drops it
(onMoveEnd({ col, row })), Esc cancels (onMoveEnd({ ..., cancelled: true })); every step is announced (rule 9.19; the chart card's move,
rule 10.2). Where a card lands is the screen's job. A draggable card with onClick always uses the stretched target.
`function ContentCard({ size = 'm', title, description, meta, avatar, control, iconLeft, iconRight, iconButton, top, bottom, tertiaryAction, primaryAction, selected, cooper, loading, state, onClick, href, draggable, onDragStart, onDragEnd, onMove, onMoveEnd, onFocus, onBlur, style, className, ...rest })`

### Table
**Tier:** Component
**In handovers:** placed 18,250× (Value, Build, Plan, Command) · usual: Type text 63% · Loading false 100%
Figma: table-card-organism (4835:4031) with table-header-molecule (1440:5904), table-cell-atom (1440:5941),
table-sort-atom (1440:5921), table-filter-atom (1440:5932), group-row-molecule (4833:19072), content-row-molecule (4835:3501).
Figma rule: tables show every row (no pagination). Filter with the `tabs` slot: the Figma table card puts a
SegmentedControl there (prop "show-segmanted-control"); the canvas notes call it "tabs with counts".
Props:
  columns = [{ key, title, width ('1fr' | 240 | 'auto'), align start|center|end (Figma Align=Left|Right; left|right still work as aliases; the header follows its column), sortable, sortValue(row), primary (medium-weight name column; default the first text column),
              type text|number|description|counter|badge|status|check|user|user-description|custom, render(row), filter: { applied, onClick },
              filterLabel (plain text for the filter button's name "Filter {filterLabel}" when title isn't a string; a console warning otherwise, audit round 4 H3) }]
    cell values by type: text → row[key]; number → row[key] (Figma Type=Number, right-aligned unless align is set); description → { text, description }; counter → { text, value, direction };
    badge → Badge props; status → { type, label, description }; check → label; user → { name, initials, type, description }.
  rows = [{ id, ...data }], groupBy = key or fn(row) → group title (group-row-molecule, expand/collapse), defaultCollapsed = [titles],
  groups (Nov 20): collapsed / onCollapsedChange(titles) to control which are folded; groupOrder = [titles] (fixed order, groups with no
  rows still show); groupInfo(title, rows) → { locked, note, end }: locked = a lock instead of the caret, can't open, rows hidden;
  note = short text after the title ("Opens when Executive is approved"); end = node at the row's end (default: the row count);
  headerPerGroup = the column header sits under each open group instead of once at the top (sectioned table, e.g. approval stages),
  sort / defaultSort = { key, dir: 'asc'|'desc' }, onSortChange, selectedId / onRowClick (row hover + selected),
  title (show-table-name), tabs (show-segmanted-control), search (right side of the bar). Without title/tabs/search it renders the bare table.
  rowHeight = content-row min height in px (default 60, Figma content-row-molecule),
  rowProps(row) → { className, style, ...attributes } merged onto that content row (drag states, data-* hooks).
Figma refresh Dec 9:
  DD-10 a column with no `width` takes its width from its type (rule 3.22, the --layout-table-col-* tokens): number 96–160, user /
    user-description 160–240, date (type or kind "date") 136, badge / status / check 120–200; the primary (name) column fills the rest,
    at least 240; other text columns stay flexible.
  DD-13 loading (+ loadingRows, default 5): skeleton cells shaped by the column type, aria-busy (DataTable passes its loading here).
  DD-14 column `hint` (text): a 16 system-question-hint after the title, a button named "About {title}", the text in the kit Tooltip.
The filter button's name (audit round 4 H3): plain text only, never "[object Object]" from an element title.
`function Table({ columns = [], rows = [], groupBy, defaultCollapsed = [], collapsed: collapsedProp, onCollapsedChange, groupOrder, groupInfo, headerPerGroup, sort, defaultSort = null, onSortChange, selectedId, onRowClick, rowKey = 'id', rowHeight, rowProps, title, tabs, search, loading, loadingRows = 5, className, ...rest })`

### NotificationCard
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: notification-card (9943:5373); grouped card + expanded group + states: Notifications handover (acAfLbn5qy49dNNMouadUR, 2:118507,
2:113309, 2:116661). The tray card (A17, owner Dec 9): the toast notification's layout with the avatar; title Label/M/medium; no close;
keeps details, place, time and the unread dot. Updates only (owner Dec 10): no "Action required", no critical mark, no buttons; to-dos live
on Home. Fill --color-surface-notification (hover -hover, pressed -pressed): one step lighter than a raised card, wherever it shows.
Type = what happened: all (avatar), specific (avatar), grouped (the Cooper avatar by default).
read hides the unread dot. tag: the category tag in the title row ("My work", "Mentions", "Collaboration", "Follows"); the tray leaves it
out inside a category tab (the tab already says it).
unavailable (handover 2:118507 "Item unavailable": the item was deleted): the kit's disabled look (rule 7.1 table; rule 1.4, no opacity):
the disabled fill (--color-background-neutral-softer), text and icons --color-text-disabled / --color-icon-disabled, the "Unavailable" tag
(unavailableLabel), no unread dot, no hover, not clickable. Wording from the handover: "L. Nguyen deleted INV-2025-0733" · "Removed from the plan".
Props: title, details (one line), meta ("{item} · {area}", one line), time, tag, avatar = Avatar props, count (grouped), onClick → the title
is the card's one button, stretched over the card.
Old props (2.0.12, until 3.0): critical, status, actions, actionRequired, actionLabel do nothing now and warn once.
Grouping (handover dev-notes "grouping", 4-0-15, 4-0-b, 4-0-c, 1-4-5): group = [NotificationCard props], newest first, makes the card a
group of updates about one item. Collapsed: a card with a stack of two layers behind it (always two, however many updates; the layers are
the card fill) and the counter on the avatar (count). Clicking a collapsed group expands it (its title is the expand button: aria-expanded,
Enter / Space); "Show less" (aria-expanded, aria-controls the group) collapses it and returns focus to the card. expanded / defaultExpanded /
onExpandedChange. Two layouts, picked by summary (owner Dec 10):
- Plain stack (no summary): the card is the newest update as written; group holds the others (count defaults to group.length + 1).
  Expanded: a small heading with the item name (heading; default the first part of meta, e.g. "INV-2025-0842", handover 2:113309) with
  "Show less" (Tertiary S) at its end, then every update as its own full-width card with its own hover and onClick.
- Cooper summary (summary = the summary's title, or an object of card props over the card's own; the old type="grouped" also means this):
  the card is Cooper's summary; group holds all N updates (count defaults to group.length). Expanded: one panel in the card fill (no hover
  of its own), the summary on top as a row (the nested rows' shape, padding and hover; onClick opens the item), "Show less" (Tertiary S,
  at the end) right under it, the only way to collapse it, then the updates nested inside.
Inside an expanded group the cards drop the item code from meta (the heading or the summary names it; owner Dec 10).
Collapsed, the dot shows while any update is unread; expanded, each card shows its own. Expanding a group reads it (owner Dec 10,
replaces handover dev-note 1-4-5 "expanding never changes the dots"): onGroupRead(group) lets the screen mark every update read; without
it the group clears its own dots. Expanding or reading never changes the count, the order or the headline.
`function NotificationCard({ critical, status, actions, actionRequired, actionLabel, ...props })`

### ProgressBar
**Tier:** Component
**In handovers:** placed 10× (Plan) · usual: % 0 100%
Figma: progress-bar-molecule (1674:1902); showValue = progress-bar-loading (5530:11867, bar + rounded percentage).
Props: value 0–100 (Figma % variants 0/10/20/40/50/60/80/100 — any value works; DV-U7, owner Dec 10: the real value, never snapped to those steps), label = accessible name,
showValue (adds the percentage; replaces ProgressLoading, 2.0.3).
Long tasks (owner Dec 10, 6-B; rule 8.23: over 10 s, say what is happening and how far it is): title (visible, Label/M/medium, above the bar
at the start; the accessible name, else label), valueText (at the end of the same row, text soft, tabular, e.g. "520 of 1,240"; also the
aria-valuetext; absent with showValue, the % shows there), helper (Body/S/regular below, text soft), indeterminate (unknown length: a ~30%
segment slides from start to end, looping; reduced motion: a still partial bar; no aria-valuenow), status="error" (the bar keeps its value,
fill --color-icon-danger, helper --color-text-danger). No success state: a toast says it finished. With none of these the bar is as before.
announce (DV-1, opt-in): see useProgressAnnounce. The track is --color-border, shared with ProgressRing (owner Dec 10, 6-R1 E).
`function ProgressBar({ value = 0, label = 'Progress', showValue, title, valueText, helper, indeterminate, status, announce, className, ...rest })`

## extras

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/extras.jsx

### Hotkey
**Tier:** Component
**In handovers:** placed 3× (Value) · usual: Property 1=Default (100%)
Figma: hotkey-atom (67:6150)
Props: children = hotkey text (Figma "hotkey", default "⌘/").
`function Hotkey({ children = '⌘/', className, ...rest })`

### Counter
**Tier:** Component
**In handovers:** placed 1,548× (Build, Value, Command, Explore, Plan) · usual: Size s (18) 65%
Figma: counter-atom (88:24147)
Props: size s | m (owner Dec 10, 6-E: the counter hugs its text, no fixed 18 / 24 box: S = Label/S/medium, M = Label/M/medium, the height is
the line height, --space-150 at the sides; both follow density), indicator (show-indicator: true = info, or an Indicator type; drawn as the
Indicator dot), children = number,
indicatorLabel (DD-19, Figma refresh Dec 9; WCAG 1.4.1): the dot said in words after the number, default "new" ("12, new").
Maximum (owner Dec 10, 6-F): exact up to 999, then compact (1.2K, 12K, 120K, 1.2M) with the exact number ("1,548") in the accessible name
and a title tooltip; exact = true shows the full number. Only for a number or numeric string. Not "99+". Tables keep exact numbers (no Counter).
`function Counter({ size = 's', indicator, indicatorLabel = 'new', exact, children, className, ...rest })`

### ScrollArea
**Tier:** Component
**In handovers:** placed 1,265× (Build, Value, Explore, Plan, Command) · usual: top default 100% · Location top 100%
Figma: scroll-bar-atom (83:57650)
A scroll container with the Figma bar (8px track, 4px bar) in place of the native scrollbar.
Props: height / maxHeight (the scroll box), children, label (aria-label; makes the viewport keyboard-focusable and a named region),
aria-labelledby (the id of a visible heading that names it; set on the viewport), plus any <div> attribute on the outer element.
Keyboard (DD-20, WCAG 2.1.1): while the content overflows and nothing inside can take focus, the viewport becomes a tab stop, so the arrow
keys scroll it; it is a named region when label or aria-labelledby is given, and with neither it warns once in the console.
`function ScrollArea({ height, maxHeight, children, label, 'aria-labelledby': labelledBy, className, style, ...rest })`

### ScrollBar
**Tier:** Component
**In handovers:** placed 1,265× (Build, Value, Explore, Plan, Command) · usual: top default 100% · Location top 100%
Figma: scroll-bar-atom (83:57650) drawn alone (gallery / static mocks).
Props: location top|center|bottom, height (track length, Figma 1000).
`function ScrollBar({ location = 'top', height = 300, className })`

### CircularButton
**Tier:** Component
**In handovers:** only inside other components (8×); don't place on its own
Figma: circular-button-molecule (72:9983): CircularMenu's direction button. Folded into CircularMenu (owner Dec 7): it is only ever used
inside it, so it is internal (CircularMenuButton). IFS.CircularButton still works, deprecated until 3.0 (warns once): use CircularMenu.
Props: direction left|right|top|bottom (Figma Type = which side of the hub it sits on), children = button label,
hotkey (hotkey-atom text; absent = show-hotkey off), icon (arrow swap; defaults point at the hub), disabled,
state hover|pressed|focus (gallery), plus any <button> attribute.
`function CircularButton(props)`

### CircularMenu
**Tier:** Component
**In handovers:** placed 3× (Value, Explore) · usual: Buttons number 4 100% · type 2 buttons 100%
Figma: circular-button-organism (72:10235)
A radial menu of 2–4 directional actions around a point on a canvas node (more than 4 → use a menu).
Props: actions = [{ direction top|right|bottom|left, label, hotkey (display text, e.g. "⌘1"),
  shortcut (key combo, e.g. "Mod+1"; works while the menu is mounted), onSelect, disabled }],
onSelect(action) (any action), onClose (Escape), hover (force the hover wedge: direction — gallery; an action's own `state`
hover|pressed|focus forces that look on its direction button — gallery),
autoFocus (focus the first action). Arrow keys move between actions by direction; Enter/Space activate.
AC-8 (Figma refresh Dec 9): a single-key shortcut (no Mod / Ctrl / Alt) runs only when IFS.shortcutAllowed(e) (not in a text field, shortcuts
on; rule 9.18). AC-9: focus goes back to where it was before the menu opened, on Esc and after an action, when focus was in the menu.
`function CircularMenu({ actions = [], onSelect, onClose, hover, autoFocus, className, style, ...rest })`

### NotificationButton
**Tier:** Component
**In handovers:** only inside other components (2,356×); don't place on its own
Figma: icon-button-notification (357:53417). Ghost S bell; hasNew (Figma "Has new notiication?") shows the Error dot.
Props: hasNew, label (default "Notifications"), state (gallery), plus any <button> attribute.
`function NotificationButton({ label = 'Notifications', ...p }) { return <ExtrasDotButton kind="notification" icon="system-notification" type="ghost" label={label} {...p} />; }`

### CommentButton
**Tier:** Component
**In handovers:** placed 122× (Plan, Build, Explore) · usual: Has a new comment? false 99%
Figma: icon-button-comment (2563:8153). Tertiary S; hasNew ("Has a new comment?") shows the danger dot.
`function CommentButton({ label = 'Comments', ...p }) { return <ExtrasDotButton kind="comment" icon="system-comment" type="tertiary" label={label} {...p} />; }`

### FilterButton
**Tier:** Component
**In handovers:** only inside other components (274×); don't place on its own
Figma: icon-button-filter (6955:768). Tertiary S; hasNew = filters applied.
shape round: 28px circle with the --color-border-input outside stroke (next to a SmartSearch, explore-header).
`function FilterButton({ label = 'Filters', ...p }) { return <ExtrasDotButton kind="filter" icon="system-filter" type="tertiary" label={label} {...p} />; }`

### ArrowButton
**Tier:** Component
**In handovers:** only inside other components (164×); don't place on its own
Figma: icon-button-arrow (6349:61950). Tertiary S |→ (direction right, the library default) or ←| (direction left: the
expand button of a collapsed panel rail, which the pattern screens draw as type ghost). hasNew = danger dot; dot warning = orange.
`function ArrowButton({ label = 'Open', direction = 'right', ...p })`

### PhoneField
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: mobile-number-field-organism (8947:11306) — text-field shell + country select (single-select-atom S) + divider.
Props: size l|m, label (Title), hint (clue-icon tooltip), description (Hint text), error (a message, or true to show the description as the error, rule 9.3),
warning (2-C, Dec 8: a message with the triangle icon; the edge stays, saving is allowed), readOnly (2-A: the quiet box; the country stays as it is), disabled, required (* marker + native required),
placeholder (default from the country mask, Figma "(000)000-0000"), value / defaultValue / onChange(value, { country, digits, e164 }),
country / defaultCountry ("US") / onCountryChange(code), countries ([{ code, name, dial, mask, flag }]),
cooper (the Cooper mark until the first edit) / cooperWriting (or generating) + cooperDoneLabel (Cooper writing: the number types in with a caret, as TextField; IF-U3), state hover|focus|typing (gallery), id, name, plus <input> attributes.
2.0.11 (Figma spec check): the country list is searchable (IF-7: a search field at its top filters by name, code and dial code; arrows,
Enter and Esc work from it); onChange's info also says whether the number is `complete` (its digits fill the country's mask) and gives
`message`, the built-in error to show on submit ("Enter a 10-digit number"; null when complete or empty; IF-8); the Cooper mark stays until
the first edit (IF-5, onCooperChange(false)); read-only inside IFS.Form busy.
`function PhoneField({ size = 'l', label, hint, description, error, warning, disabled, required, placeholder, value, defaultValue = '', onChange, country, defaultCountry = 'US', onCountryChange, countries = EXTRAS_COUNTRIES, cooper, onCooperChange, cooperWriting, cooperDoneLabel, generating, state, className, style, id, readOnly: readOnlyProp, ...restIn })`

### SliderTrack
**Tier:** Component
**In handovers:** placed 73× (Explore) · usual: Type default 100%
Figma: slider-molecule (3029:20933) with sliter-atom (3029:21077) thumbs.
Props: type default (zero is the floor) | centered (zero in the middle; fill from 0 toward the value) | range (two thumbs),
min, max, step, value / defaultValue / onChange(value) — a number, or [from, to] for range, disabled,
thumbState hover|drag|focus (gallery), label / labels (aria-label of the thumb(s)), formatValue (aria-valuetext).
`function SliderTrack({ type = 'default', min, max, step = 1, value, defaultValue, onChange, disabled, thumbState, label = 'Value', labels, formatValue, className, style })`

### Slider
**Tier:** Component
**In handovers:** only inside other components (43×); don't place on its own
Figma: slider-organism (3029:20689) — title (+ clue icon) and Number on top, optional left icon-button + slider-molecule, hint text.
Props: label (Title; absent = show-title off), hint (clue-icon tooltip), description (Hint text), showValue (Number, default true),
formatValue(v) for the Number, icon (show-left-icon: a Ghost S circle icon-button, e.g. "system-star-favourite"), iconLabel, onIconClick,
and every SliderTrack prop (type, min, max, step, value/defaultValue/onChange, disabled, thumbState).
Use <Slider> without label for the bare molecule. The track fills its parent: inside a flex row give the Slider flex:1, or it shrinks to 60.
`function Slider({ label, hint, description, showValue = true, formatValue, icon, iconLabel, onIconClick, value, defaultValue, onChange, className, style, ...track })`

### IconPicker
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: icon-picker-organism (5434:16926) = grid of icon-picker-atom (210:77686), single-select. Place it inside IFS.Popover.
Props: icons (icon names, or { name, label, disabled }; default the Figma curated set), value / defaultValue / onChange(name), columns (default: as many as fit the width; owner Dec 8: the grid
auto-fills 44 cells with the 8 gap and stretches to its container, at least 4 wide; a number fixes the count as before),
label (aria-label of the group, default "Choose icon"), bare (no 12px padding), itemState { [name]: hover|focus } (gallery),
disabled (2.0.11, SO-13; Figma State=Disabled: the whole picker; one icon: { name, disabled: true }).
SO-14 (Figma Usage: "there is always one selected"): with no value the first icon is picked (uncontrolled: the default; controlled with
value null: onChange(first) once, so the screen keeps it). Each icon is named in sentence case ("Folder", SO-15).
Keyboard: one tab stop; arrows move, Home/End, Enter/Space select.
`function IconPicker({ icons: iconsProp = EXTRAS_PICKER_ICONS, value, defaultValue, onChange, columns, label = 'Choose icon', bare, itemState, disabled, className, style, ...rest })`

### Weekday
**Tier:** Component
**In handovers:** only inside other components (322×); don't place on its own
Figma: weekday-atom (2704:74414) — the weekday header cell of the calendar (Body/M/regular in sentence case, --color-text-softer, 32×16; Figma Regular 14, SO-12).
Props: children = day text (Figma "day", e.g. "Wed"). Figma's show-badge / timeline props are not wired to any layer.
`function Weekday({ children, className, ...rest })`

### Weekdays
**Tier:** Component
A row of seven weekday-atoms as placed in date-picker-molecule. Names and first day follow the user's locale
(IFS.format.configure({ locale, weekStartsOn })); weekStartsOn (0 = Sunday, 1 = Monday) overrides it here.
`function Weekdays({ weekStartsOn, className, ...rest })`

### Logo
**Tier:** Component
Props: height (default 30; width keeps the 156:30 ratio), label (accessible name, default "IFS Copperleaf"),
color (CSS colour; default var(--color-icon)).
`function Logo({ height = 30, label = 'IFS Copperleaf', color, className, style, ...rest })`

## forms

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/forms.jsx

### FieldHint
**Tier:** Component
IF-4 (Figma "the help icon opens a tooltip", WCAG 1.4.13 / 3.3.5; rule 14.11): the hint icon is a focusable 24 target with the kit
Tooltip on hover and keyboard focus (was a native title on an image). Shared by TextField, TextArea, NumberField, PhoneField and Slider.
`function FieldHint({ hint, className })`

### Label
**Tier:** Component
Label (owner Dec 11): the field label on its own, for a control that has no label of its own: a group of checkboxes or radios
built by hand, a slider, a custom picker. Same look as every field label (3-J: Label/M/medium in --color-text-label), the *
when required (rule 14.4), the (?) hint (IF-4) and the disabled colour.
Props: children = the label text, htmlFor (names one control: a <label>), as label|legend|span (legend = first child of a
<fieldset> naming a group; span = named by aria-labelledby, pass id), id, required, hint, disabled.
`function Label({ children, htmlFor, as, id, required, hint, disabled, className, style, ...rest })`

### Form
**Tier:** Component
IF-18 (Figma Form card: "while it sends, the primary button shows the loader and the form locks"): IFS.Form busy locks every kit field
inside (text fields and the select family read-only, the quiet box of rule 14.23; checkboxes, radios and switches ignore changes) and sets
aria-busy. Props: busy, plus any <form> attribute (onSubmit …). The primary button's loader is the screen's (`Button loading`).
`function Form({ busy = false, children, className, ...rest })`

### useFormBusy
**Tier:** Component
useFormBusy(): true inside a busy IFS.Form (for custom fields that should lock with the kit fields).
`function useFormBusy() { return React.useContext(FormsBusyCtx); }`

### RequiredNote
**Tier:** Component
IF-17 (Figma Form card + rule 14.4): the note at the top of a form with any required field. Body/M in text soft. children = the text.
`function RequiredNote({ children = 'Fields marked * are required.', className, ...rest })`

### focusFirstError
**Tier:** Component
IF-20 (Figma Form card a11y + rules 14.4 / 9.19): on submit, focus the first field in error (scrolled into view) and announce the count once,
politely, as an ICU plural ("3 fields need attention"). container = an element or a selector (default the page). Returns the count.
`function focusFirstError(container, { announce = true } = {})`

### RequiredMark
**Tier:** Component
The required marker (rule 14.4, decided Nov 26): an asterisk the component draws after the label, never typed into the label text.
Hidden from screen readers, which hear "required" from the control's native `required` / `aria-required`.
`function RequiredMark() { return <span className="ifs-field__required" aria-hidden="true">*</span>; }`

### FieldErrorIcon
**Tier:** Component
IS-6 (Nov 30; rules 7.1, 9.3, 9.14): a field error shows the danger icon (status-error-filled, 16) before its message, never colour
alone. Decorative (aria-hidden): the message is the text. Shared by the field shells (TextField, TextArea, the select family, PhoneField).
`function FieldErrorIcon() { return <IFS.Icon name="status-error-filled" size={16} className="ifs-field__error-icon" />; }`

### FieldWarningIcon
**Tier:** Component
2-C (owner Dec 8): a field warning shows a triangle (status-warning-triangle-filled, 16, the warning icon role) before its message,
so it never looks like the round error icon. Decorative, as FieldErrorIcon.
`function FieldWarningIcon() { return <IFS.Icon name="status-warning-triangle-filled" size={16} className="ifs-field__warning-icon" />; }`

### fieldMessage
**Tier:** Component
IF-20 (Figma Form card a11y + rules 14.4 / 9.19): on submit, focus the first field in error (scrolled into view) and announce the count once,
politely, as an ICU plural ("3 fields need attention"). container = an element or a selector (default the page). Returns the count.
`function fieldMessage({ error, warning, description, name = 'field' })`

### TextField
**Tier:** Component
**In handovers:** placed 30× (Value, Build, Explore) · usual: size m (32) 93%
`function TextField({ size = 'l', label, hint, description, error, warning, disabled, readOnly: readOnlyProp, iconLeft, iconRight, suffix, cooper, onCooperChange, cooperWriting, cooperDoneLabel, generating, required, clearable = false, value, defaultValue = '', onChange, state, className, style, id, type = 'text', onKeyDown, ...rest })`

### TextArea
**Tier:** Component
**In handovers:** placed 5× (Build) · usual: Size l (140) 100%
Figma: text-area-organism (3024:9383)
Props: size l (starts 140 tall) | m (starts 100), label, hint, placeholder, description, error, warning, readOnly, disabled, iconLeft,
cooper, cooperWriting (IF-U3, as TextField), required (the * marker + native `required`, as TextField), value / defaultValue / onChange(value, event), state hover|focus|typing (gallery only).
2-D (owner Dec 8): the box grows with the text up to `maxHeight`, then scrolls inside; it never grows without end. Set it per use: a page
form larger, a dialog or chat input smaller (a number in px, or a CSS length; default 400 at l, 160 at m, the sizes the owner saw).
maxLength: the count "n / max" shows at the end of the description line, only when there is a limit; past the limit it turns red and
the field shows the error "Shorten it to {max} characters" (or your `error`). The limit is not enforced while typing, so pasted text can be shortened.
suffix (2.0.11, IF-6; Figma show-right-text): a code or unit at the top end of the box. cooper + onCooperChange: the mark stays until the
first edit (IF-5). Read-only inside IFS.Form busy (IF-18).
`function TextArea({ size = 'l', label, hint, description, error, warning, disabled, readOnly: readOnlyProp, iconLeft, suffix, cooper, onCooperChange, cooperWriting, cooperDoneLabel, generating, required, maxHeight, maxLength, value, defaultValue = '', onChange, state, className, style, id, ...rest })`

### NumberField
**Tier:** Component
2-B (owner Dec 7 + Dec 8): NumberField, a field for amounts and counts, on the TextField shell (no Figma component yet).
Number rules: tabular figures (2.11); thousands separators when you leave the field, plain digits while you type (8.27); a true minus
U+2212 (8.25); the code or unit as suffix (8.26: `suffix`, money defaults to the currency code); money shows the exact amount in the
field and the compact amount under it from $10,000 (8.25: "$2.4M"). Start-aligned in the field (tables stay end-aligned).
↑ / ↓ step by `step` (Shift: 10 × step). Range errors (min / max) and "not a number" use the normal field error (edge, icon, message).
Props: value / defaultValue (number or null) / onChange(number | null, event), format number|money (default number), currency (money; default
the IFS.format currency), min, max, step (default 1), suffix, decimals (fixed decimals shown on leaving), plus every TextField prop
(size, label, hint, description, error (wins over the built-in messages), warning, readOnly, disabled, required, placeholder…).
`function NumberField({ value, defaultValue = null, onChange, format = 'number', currency, min, max, step = 1, decimals, suffix, description, warning, error, onFocus, onBlur, onKeyDown, className, ...rest })`

### Search
**Tier:** Component
**In handovers:** placed 37× (Value, Build) · usual: type general 100%
Figma: search-regular-organism (153:63462)
Props: placeholder (default "Search"; screens name what it searches, "Search investments", rule 8.46), value / defaultValue / onChange(value, event), onSearch(value) on Enter,
filter (Figma Filter boolean → the kit FilterButton, Tertiary S with a 16 icon, SR-1 / SR-9 Dec 9; onFilter called on click), filtersApplied
(SR-1 / SR-4: the dot while any filter is on; applied filters live behind the button, never as chips), disabled, state hover|focus (gallery only).
Width (SR-6, Dec 9): 360 by default (a page or table toolbar), 248 in the map bar, full width inside a panel, drawer, popover or column filter.
scope + onScopeRemove (2-E, owner Dec 8; SR-4 Dec 9: Global Search only): the Global Search type pill at the start of the field (only "Assets"),
drawn as the kit's removable Chip; its ✕, Delete on the chip, or Backspace in the empty field call onScopeRemove. Part of Search, not its own component.
A clear (×) button appears once there is text; Escape also clears.
resultCount (2.0.11, IF-9; Figma "the number of results is announced", 4.1.3, rule 9.19): the screen passes the number of results for the
current text, and the field announces it politely once typing pauses ("12 results"; 0 = No results for “text”); resultLabel(count, text)
words it ("12 investments found").
inputRef (5-P1, Dec 9): a ref to the input (a list search that keeps focus there); onKeyDown runs before the field's own keys (call
e.preventDefault() to skip them); other input attributes (role, aria-*, autoFocus) pass to the input.
`function Search({ placeholder = 'Search', value, defaultValue = '', onChange, onSearch, filter, filtersApplied, onFilter, scope, onScopeRemove, disabled, state, resultCount, resultLabel, inputRef, onKeyDown, className, style, ...rest })`

### Checkbox
**Tier:** Component
**In handovers:** placed 12× (Value) · usual: type selected 100%
Figma: checkbox-molecule (153:61241), using checkbox-atom (153:60798)
Props: children = label (omit for the bare 16px atom), checked / defaultChecked / onChange(checked, event),
indeterminate (Figma Type=Indeterminate), disabled, error (3-A, Dec 8: a single checkbox's own message under the box in Body/M, with the
icon, and the danger edge on the box), value (inside a CheckboxGroup), state hover|pressed|focus (gallery only), plus <input> attributes (name…).
description (2.0.11, IF-13; Figma show-text-hint): a hint under the label in Body/M, text soft, linked with aria-describedby; an error replaces it.
The option label is Body/M/regular in --color-text (IF-14, owner Dec 8: Label M was too strong; rule 14.20). Inside IFS.Form busy it ignores changes.
`function Checkbox({ checked, defaultChecked = false, onChange, indeterminate, disabled, error, description, children, state, className, style, value, onClick, ...rest })`

### CheckboxGroup
**Tier:** Component
Checkbox group (no separate Figma component; 3-A, owner Dec 8): a fieldset of checkbox-molecule rows.
Props: options = [{ value, label, disabled }] or <Checkbox value> children, value / defaultValue (array) / onChange(values, event),
label (the visible group label), description (the hint under it), error (replaces the hint; the boxes take the danger edge), required (the *),
disabled, direction vertical|horizontal.
`function CheckboxGroup({ options, children, value, defaultValue = [], onChange, label, description, error, required, disabled, direction = 'vertical', className, style })`

### Radio
**Tier:** Component
**In handovers:** only inside other components (20×); don't place on its own
Figma: radio-button-molecule (1387:222956), using radio-button-atom (210:113374)
Props: children = label (omit for the bare atom), value, checked, name, disabled, onChange(value, event),
state hover|pressed|focus (gallery only). Usually rendered by RadioGroup.
description (2.0.11, IF-15; Figma show-text-hint): a hint under the label (Body/M, text soft, aria-describedby). Body/M/regular label in --color-text (IF-14, owner Dec 8; rule 14.20).
`function Radio({ value, checked, defaultChecked, name, onChange, disabled, description, children, state, className, style, onClick, ...rest })`

### RadioGroup
**Tier:** Component
Radio group (no separate Figma component; stacks radio-button-molecule rows).
Props: options = [{ value, label, disabled }] or <Radio> children, value / defaultValue / onChange(value, event),
name, disabled, direction vertical|horizontal. 3-J / 3-A (owner Dec 8): label is the visible group label (a fieldset legend, the field
label look), description the hint under it, error replaces the hint (the circles take the danger edge), required the *.
Without a label pass aria-label (a group that a visible heading already names).
`function RadioGroup({ options, children, value, defaultValue, onChange, name, disabled, direction = 'vertical', label, description, error, required, 'aria-label': ariaLabel, className, style })`

### Switch
**Tier:** Component
**In handovers:** placed 2× (Value) · usual: active yes 50% / no 50% · size xs 100%
Figma: switch-molecule (88:22668), using switch-atom (88:23960)
Props: children = label (omit for the bare atom), description (Figma "Show text"), size m (24px) | s (12px)
("l" accepted: the atom calls 24px "L"), checked / defaultChecked / onChange(checked, event), disabled,
state hover|pressed|focus (gallery only). Renders a <button role="switch">.
loading (2.0.11, IF-16; Figma Usage "if it takes time, keep the switch in its new position and show the progress"): the screen sets it
right after onChange; the knob stays in the new position and shows the loader, aria-busy is set and clicks are ignored until it is false.
Inside IFS.Form busy it ignores clicks.
`function Switch({ size = 'm', checked, defaultChecked = false, onChange, disabled, loading = false, children, description, state, className, style, id, onClick, ...rest })`

## layout

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/layout.jsx

### Stack
**Tier:** Layout primitive
Stack — children top to bottom (block axis). Like Atlassian Stack, Polaris BlockStack, Primer Stack, Carbon Stack.
Props: gap inset|stack|section|page-gap|inset-l|table-x|inset-nested or a --space-* step "0"…"1100" (default "stack"; anything else warns and uses "stack"),
align start|center|end|stretch (cross axis, default stretch), justify start|center|end|between (main axis, default start),
as (element, default div), className, style, any other HTML attribute (role, aria-*, onClick…).
`const Stack = React.forwardRef(function Stack({ as, gap, align, justify, className, style, children, ...rest }, ref)`

### Inline
**Tier:** Layout primitive
Inline — children side by side in reading order (inline axis; start is on the right in RTL). Like Atlassian Inline,
Polaris InlineStack, Primer Stack direction="horizontal".
Props: gap, align (start|center|end|stretch|baseline, default stretch), justify, as, className, style as on Stack;
wrap (boolean, default false) lets children wrap onto more rows, rows use the same gap.
`const Inline = React.forwardRef(function Inline({ as, gap, align, justify, wrap, className, style, children, ...rest }, ref)`

## navigation

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/navigation.jsx

### NavItem
**Tier:** Component
**In handovers:** only inside other components (3,234×); don't place on its own
Figma: navigation-panel-atom (1544:2681) — one sidebar row (the atom; SideNav now draws its rows with Tree, A8 Dec 9).
Props: type parent|child|submenu, active (Figma State=Active / Selected), disabled, cooper (Figma "Cooper recommended"),
action = { icon, label, onClick } (Figma show-button; Child shows it on hover), expanded (submenu only), href (4-A, Dec 9: a link), state (forced gallery state).
A8 (Dec 9): the child corner arrow is gone; states as every nav row (rule 7.1).
`function NavItem({ type = 'parent', active, disabled, cooper, action, expanded, href, state, children, className, onClick, ...rest })`

### NavSubtitle
**Tier:** Component
Figma: navigation-panel-atom Type=Subtitle — section heading with optional "+" icon-button.
`function NavSubtitle({ children, action, className })`

### Tree
**Tier:** Component
Figma: navigation-panel-atom Type=Subtitle — section heading with optional "+" icon-button.
`function Tree({ items = [], value, defaultValue, onSelect, expanded, defaultExpanded = [], onExpandedChange, icons = false, size = 's', role, className, ...rest })`

### SideNav
**Tier:** Component
**In handovers:** placed 2,718× (Value, Build, Explore, Plan, Command) · usual: View collapsed 75% · Page build 95%
Figma: navigation-panel-organism (1545:2808) — the Level-2 sidebar (sidebar-pattern 4482:99996 is this filled in).
A8 (owner Dec 9): SideNav is the shell (title, collapse, sections with NavSubtitle, the Content slot); its rows are a Tree with no icons
(icons for the Plan folder tree: `icons`). Props: title (Figma "Bar name"), items: array of
  { id, label, href, disabled, cooper, action, children: [...] }   → a row; with children a group (caret; with href its label opens the page)
  { type:'section', label, action, items:[...] }                   → NavSubtitle + its rows
  { type:'submenu', id, label, defaultOpen, items:[...] }          → deprecated until 3.0 (warns once): a group = a row with children
value / defaultValue / onSelect(id, item) for the current row; expanded / defaultExpanded / onExpandedChange (open group ids);
icons, size (the Tree size: m by default, the SideNav row height --size-nav-row; s for the denser Plan folder tree); collapsed / defaultCollapsed / onCollapsedChange (View=Collapsed); hasNew (NV-U2: a dot on the collapsed
rail's expand button, the kit ArrowButton, for the rare case that a page inside changed; no default use).
children = Figma Content slot: custom content shown under the rows.
`function SideNav({ title, items = [], value, defaultValue, onSelect, expanded, defaultExpanded, onExpandedChange, icons = false, size = 'm', collapsed, defaultCollapsed = false, onCollapsedChange, hasNew, children, className, ...rest })`

### Tab
**Tier:** Component
**In handovers:** placed 950× (Build, Plan, Value, Explore) · usual: Size m (36) 41% / l (40) 32%
Figma: tab (1440:5039). Props: size m|l, selected, disabled, count (Figma show-counter + counter value), state.
NV-7 (Figma refresh Dec 9): the counter is part of the name with a hidden ", " before it ("Open, 12").
`function Tab({ size = 'm', selected, disabled, count, state, children, className, ...rest })`

### Tabs
**Tier:** Component
**In handovers:** designers place the single Tab items (950×) in a row; use this for the row
Figma: tab-organism (3412:32038) — peer views of one page; also the table filter (tabs with counts).
Props: items [{ value, label, count, disabled }], value / defaultValue / onChange(value), size m|l, aria-label.
Arrow keys / Home / End move between tabs (automatic activation).
Overflow (4-B / 4-B2, owner Dec 9): tabs that don't fit go into "More" on every device (no scroll). "More" sits right after the last visible
tab and looks like a tab ("More" + 16 chevron, no count); it opens the kit Menu with each hidden tab and its count, in order. The selected tab
always stays in the row: picking a hidden one swaps it in (it takes the last visible place). moreLabel (default "More").
Panels (NV-6, Figma refresh Dec 9): each tab has an id ("{id}-tab-{value}"); render the content in IFS.TabPanel with the same `tabsId`
(= Tabs `id`) and `value`: role="tabpanel", aria-labelledby its tab, tabIndex 0 while it holds nothing focusable. A tab gets
aria-controls only when its panel is on the page. id (optional; one is made when it is left out).
`function Tabs({ items = [], value, defaultValue, onChange, size = 'm', moreLabel = 'More', id: idIn, className, style, ...rest })`

### TabPanel
**Tier:** Component
`function TabPanel({ tabsId, value, selected = true, children, className, ...rest })`

### Crumb
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: breadcrumb-atom (3492:9413). Props: type previous|current (next: deprecated until 3.0, warns once; the trail ends at the
current page, NV-U6), icon (Figma show-icon-left, previous only), href (4-A, Dec 9: a link; a button only for an in-page action), disabled, state.
Height --size-control-s (4-T1), Label/M medium (NV-8). The current crumb is plain text with aria-current="page", not focusable (NV-U5).
`function Crumb({ type = 'previous', icon, href, disabled, state, children, className, ...rest })`

### Breadcrumb
**Tier:** Component
**In handovers:** placed 618× (Build, Plan, Command) · usual: State=Default (100%)
Figma: breadcrumb-organism (67:4698).
Props: items [{ label, href, onClick, disabled }], current (index of the current crumb, default last), onSelect(index, item),
back (default true: the first previous crumb carries the ‹ chevron, Figma show-icon-left).
NV-U6 (Dec 9): the trail ends at the current page; items after `current` are not shown (they used to render as Type=Next).
4-C (Dec 9): from 5 levels the middle folds: first, "…" (ghost S IconButton "Show hidden levels", opening the kit Menu with each hidden
level as a link, in order), parent, current.
`function Breadcrumb({ items = [], current, onSelect, back = true, className, ...rest })`

### StageProgress
**Tier:** Component
**In handovers:** placed 15× (Plan) · usual: State=Default (100%)
Figma: stepper-organism (3029:22750), renamed StageProgress (owner Nov 30, 4-D: clearer than Stepper, no clash with ProgressBar /
ProgressRing). A lifecycle progress indicator, not an interactive stepper: it shows which stage is done, which one you're in and
which are still ahead. Steps are not clickable (rule 14.10); a button or a completion event moves it on.
Props: steps [{ label, tooltip, status, state }], current (index of the in-progress stage; earlier = completed, later = not started),
or give each step its own `status`; a step's `state` is for the gallery (hover shows its tooltip).
Deprecated: active (2.0.10, until 3.0; warns once): the highlight fill is removed (owner Nov 30), so it does nothing.
NV-9 (Figma refresh Dec 9): when `current` (or a step's status) changes after the first render, the new state is announced once,
politely: "{label}, in progress" (or "{label}, completed" when the last stage is done). Nothing is said on the first render.
`function StageProgress({ steps = [], current = 0, active, className, ...rest })`

### Step
**Tier:** Component
**In handovers:** placed 20× (Value, Explore) · usual: state=not started (30%)
Step: the old name of a StageProgress stage (owner Nov 30, 4-D), deprecated until 3.0 (warns once): pass steps to StageProgress.
`function Step({ active, ...props })`

### Stepper
**Tier:** Component
Stepper: the old name of StageProgress (owner Nov 30, 4-D), deprecated until 3.0 (warns once): use StageProgress.
`function Stepper(props)`

### Pager
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: pagination-organism (3497:9660) — record pager for item-by-item content. Never for tables (Figma rule).
Props: page (1-based) / defaultPage / onChange(page), total, percent (Figma show-%; omit to hide),
progress (word after the percent, e.g. "resolved" → "(0% resolved)"; Figma's text override),
complete (Figma "show left icon": success icon before the count), onShowAll (Figma show-all-button; omit to hide), showAllLabel,
item (2.0.7: the noun paged through, default "issue": "Previous issue" / "Next issue", and the count is read "Issue 1 of 2" while
"1 / 2" shows; rules 8.15, 8.35, 9.21).
`function Pager({ page, defaultPage = 1, onChange, total = 1, percent, progress, complete, onShowAll, showAllLabel = 'Show all', item = 'issue', className, ...rest })`

### CanvasColumn
**Tier:** Component
**In handovers:** only inside other components (2,730×); don't place on its own
Figma: canvas-container-atom (1440:5305) — one column heading of the canvas header. Optional action = { icon, label, onClick }.
NV-11 (Figma refresh Dec 9): the label is a heading (role="heading", aria-level from CanvasColumns `headingLevel`, default 2, or its own
`level`). NV-12: a cut name gets the kit Tooltip with the full name on hover and focus, and is focusable only while it is cut (as a stage).
`function CanvasColumn({ children, action, level, className, ...rest })`

### CanvasColumns
**Tier:** Component
**In handovers:** placed 184× (Value, Plan) · usual: State=Default (100%)
Figma: canvas-header (1440:5321) — column strip under the entity header on map views, plus the zoom ruler.
CanvasColumns (B1, owner Dec 9; was CanvasHeader, which stays an alias until 3.0 and warns once: it is not a page header).
Props: columns (array of labels) or children (CanvasColumn elements; Figma "columns" slot), ruler (default true), headingLevel (NV-11, default 2).
NV-13 (Figma refresh Dec 9): the strip sticks to the top of its scrolling area (it has its own surface).
`function CanvasColumns({ columns, children, ruler = true, headingLevel = 2, className, ...rest })`

### CanvasHeader
**Tier:** Component
Figma: canvas-header (1440:5321) — column strip under the entity header on map views, plus the zoom ruler.
CanvasColumns (B1, owner Dec 9; was CanvasHeader, which stays an alias until 3.0 and warns once: it is not a page header).
Props: columns (array of labels) or children (CanvasColumn elements; Figma "columns" slot), ruler (default true), headingLevel (NV-11, default 2).
NV-13 (Figma refresh Dec 9): the strip sticks to the top of its scrolling area (it has its own surface).
`function CanvasHeader(props)`

### NavBarItem
**Tier:** Component
**In handovers:** only inside other components (14,135×); don't place on its own
Figma: nav-bar-page-atom (69:4012) — one stage in the Level-1 bar. Props: active, disabled, href (4-A, Dec 9: a link), state.
`function NavBarItem({ active, disabled, href, state, children, className, ...rest })`

### NavBar
**Tier:** Component
**In handovers:** placed 2,355× (Value, Build, Explore, Plan, Command) · usual: page value 100% · Type default 100% · bottom panel no 100%
Stage values: home | value | explore | build | plan | results. The first stage is "Home" (owner Dec 10, W-3; was "Command"); 'command' stays accepted as an alias of 'home'.
Figma: global-header (69:3736) / nav-bar-organism (3412:29453) Type=Default, Collapsed (12:2340) and Collapsed opened (12:2352).
One bar (2.0.3: replaces NavBarCollapsed and ResponsiveNavBar). It collapses by its own width: below collapseBelow (px,
default 800, where logo + six tabs + actions stop fitting) the stage tabs become a hamburger (IconButton ghost S, A6 Dec 9; was secondary) that
opens a Menu of the stages with a check on the current one. The stage value is the same in both looks.
Props: stages [{ value, label, disabled, href }] (href: the stage tab is a link, 4-A), value / defaultValue / onChange, collapsed (force true/false; omit = by width),
collapseBelow, menuOpen / defaultMenuOpen / onMenuOpenChange (the collapsed list), menuLabel (default "Stages"),
logo (node; defaults to IFS.Logo), onSearch, onSettings, onNotifications, hasNotifications, notificationsOpen (the tray is open: the bell
takes the open look, --color-state-control-open, with aria-haspopup=dialog + aria-expanded; owner Dec 10),
user = { initials, name } or avatar (node), actions (node: replaces the default search/settings/bell buttons).
`function NavBar({ stages = DEFAULT_STAGES, value, defaultValue, onChange, collapsed, collapseBelow = 800, menuOpen, defaultMenuOpen = false, onMenuOpenChange, menuLabel = 'Stages', logo, onSearch, onSettings, onNotifications, hasNotifications, notificationsOpen, user, avatar, actions, className, ...rest })`

### EntityHeader
**Tier:** Component
**In handovers:** placed 1,023× (Build, Value, Plan, Command) · usual: status progress bar 67%
EntityHeader variant="map" — Figma: explore-header (key ae9026ad…; Patterns copy 12:175111): the bar under the nav bar on the Explore map; its
height follows the tallest part + 4 top and bottom, so 36 / 32 / 32. Start (Figma "Content right slot"): smart-search-organism (248 wide, small
control height --size-control-s, "Search") + icon-button-filter (round, same height; beside the search, owner Dec 10, NV-19: 5-P1's in-field filter is IFS.Search only). End ("container-left"): collaborators button (Button
Tertiary S, users-group, "3/5") + icon-button-comment.
Props: search = SmartSearch props (placeholder, onSubmit, suggestions…), onFilter, filtersApplied (filter dot), collaborators (label,
default "3/5"; null hides), onCollaborators, onComments, hasNewComments, children (extra start content), actions (node: replaces the end side).
NV-18 (Figma refresh Dec 9): cooper = a CooperChip node, placed first on the end side (before collaborators and comments).
`function EntityHeader({ variant, ...props })`

### PageHeader
**Tier:** Component
**In handovers:** placed 405× (Value, Command, Plan) · usual: Type default 100%
Figma: page-top (244:117279, key c5e4c474…) — component set in IFS Design System Patterns (KmmVU2D0kqWr0dC1xXNzWw); variant
Type=Default 244:117280 and the older standalone copy 95:18889 both carry key 771d8425…. Not found in the published IFS Design System library.
PageHeader (B1, owner Dec 9; was PageTop until 2.0.12, which stays a deprecated alias until 3.0 and warns once; before 2.0.12 the name
PageHeader meant the thin header, now EntityHeader). The page intro on a library / list page (a single object's page uses EntityHeader instead). Column, gap 20:
  title row (gap 8, bottom-aligned): text column (gap 8) = eyebrow + title (Heading/H2/medium) + description (Label/M/medium),
  then the actions on the right (Figma "Show button": button Secondary M "Create" with system-pencil-plus (rule 14.2; "Create ▾" with a Menu when the page creates more than one kind of thing));
  tabs row (40 tall, space-between, bottom-aligned, gap 32): tab-organism (tabs with counts) + smart-search-organism (360) ("show search").
Props: title, description (one line; omit for a title-only page-top), eyebrow (Figma "cooper": true → "Cooper", or a string)
with the Cooper Insight mark, actions (node, e.g. <IFS.Button type="secondary" size="m" iconLeft="system-pencil-plus">Create</IFS.Button>),
tabs (IFS.Tabs props, or a node), search (IFS.SmartSearch props, or a node), headingLevel (default 1).
With neither description nor eyebrow the title row is 32 tall and centred (the Build / Idea Pad page-top).
`function PageHeader({ title, description, eyebrow, actions, tabs, search, headingLevel = 1, className, ...rest })`

### PageTop
**Tier:** Component
Figma: page-top (244:117279, key c5e4c474…) — component set in IFS Design System Patterns (KmmVU2D0kqWr0dC1xXNzWw); variant
Type=Default 244:117280 and the older standalone copy 95:18889 both carry key 771d8425…. Not found in the published IFS Design System library.
PageHeader (B1, owner Dec 9; was PageTop until 2.0.12, which stays a deprecated alias until 3.0 and warns once; before 2.0.12 the name
PageHeader meant the thin header, now EntityHeader). The page intro on a library / list page (a single object's page uses EntityHeader instead). Column, gap 20:
  title row (gap 8, bottom-aligned): text column (gap 8) = eyebrow + title (Heading/H2/medium) + description (Label/M/medium),
  then the actions on the right (Figma "Show button": button Secondary M "Create" with system-pencil-plus (rule 14.2; "Create ▾" with a Menu when the page creates more than one kind of thing));
  tabs row (40 tall, space-between, bottom-aligned, gap 32): tab-organism (tabs with counts) + smart-search-organism (360) ("show search").
Props: title, description (one line; omit for a title-only page-top), eyebrow (Figma "cooper": true → "Cooper", or a string)
with the Cooper Insight mark, actions (node, e.g. <IFS.Button type="secondary" size="m" iconLeft="system-pencil-plus">Create</IFS.Button>),
tabs (IFS.Tabs props, or a node), search (IFS.SmartSearch props, or a node), headingLevel (default 1).
With neither description nor eyebrow the title row is 32 tall and centred (the Build / Idea Pad page-top).
`function PageTop(props)`

### AppShell
**Tier:** Component
AppShell — NOT a Figma component. Reproduces the shell of pattern screen "Map - Overview - Default" (4484:116532):
48px NavBar across the top, 240px SideNav below it on the left, then the content column with the EntityHeader
(+ optional CanvasColumns) on top, a scrolling content area and an optional side panel on the right.
Bar, sidebar, header and panel stay put; only content scrolls.
Props: navBar, sideNav, header (nodes), panel (node, e.g. <Panel>; right of the content, below the header), bottom (node,
the ContextBar of a page inside one entity, or the MapBar), cooper (4-E2, owner Dec 9: on a page with no entity, no bar; { prompts, onPrompt,
showPrompts, onCooper, cooperIndicator } floats the orb and prompts at the bottom end and pads the content; ignored when `bottom` is set), children (content), height (default 100vh), panelMode, onPanelClose, skipLabel (the skip link's text, G4),
title + module + product (rule 9.27, WCAG 2.4.2): set the browser tab title "{title} – {module} – {product}" while the shell is shown; product defaults to "IFS Copperleaf", a second product passes its own name
(title = the page's own name; module omitted on a module's landing page); the old title comes back on unmount.
Panel mode (decided Nov 19, guide/rules.md 3.18): set by the panel's JOB, not the screen.
  push  the content shrinks beside the panel and reflows onto its own columns: the user works with the panel and the
        whole page together (readiness evaluation, comments, widgets, approval chain, row / record preview). Default. The full Cooper chat is over (rule 3.18).
  over  the panel sits over the right of the content, no scrim, the page stays usable: the panel is the focus and the page
        is context (evidence chain, activity). Outside click and Esc call onPanelClose.
  panelMode beats the panel component's own default (Component.panelMode); below md (1024) push falls back to over:
  the panel starts collapsed to its rail and expands over the content.
Side nav below md: starts as a rail and expands over the content; outside click and Esc collapse it again.
The shell measures its own width and sets data-size xs|sm|md|lg|xl. A side nav with a controlled `collapsed`, or a
panel with a controlled `expanded`, is left alone.
Content (rule 3.15): wrap each page's content in `.ifs-page` (page margin on all four sides, 1600 cap, centred); map and canvas
pages (rule 3.21) fill the content area instead.
`function AppShell({ navBar, sideNav, header, panel, panelMode, onPanelClose, bottom, cooper, children, height, skipLabel = 'Skip to content', title, module, product = SHELL_PRODUCT, className, style, ...rest })`

## patterns-activity

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/patterns-activity.jsx

### CompareDropdownList
**Tier:** Component
**In handovers:** placed 47× (Value, Plan) · usual: drop-down list (98%)
───────────────────────────── drop-down list ───────────────────────────── 
Figma: drop-down list (c5186fedd85d1a8db92485b5b848c56e500c3c33 cached in Patterns 52:82683; IFS DS publishes "drop-down list" ddd60a12…)
The open list of compare-dropdown: titled groups ("Top benchmarks", "All frameworks") split by a divider.
Props: groups [{ title, items: [{ value, label, status: { type, label } (indicator-molecule), badge (badge-atom White S text), disabled }] }],
value (selected value), activeValue (keyboard highlight = Figma hover row), onSelect(value, item), onActiveChange(value),
id (listbox id), inline (static position — gallery), label (the listbox name, default "Compare to").
`function CompareDropdownList({ groups = [], value, activeValue, onSelect, onActiveChange, id, inline, label = 'Compare to', className, style })`

### CompareDropdown
**Tier:** Component
**In handovers:** placed 1× (Plan) · usual: Property 1=Default (100%)
───────────────────────────── compare-dropdown ───────────────────────────── 
Figma: compare-dropdown (59571d4df483e2b416ca034bafc72eabc902f8f3; Patterns copy 52:82756)
Variants: Property 1=Variant2 (filled: name + ✕ + caret), Variant3 (empty: Figma draws "Select framework"; the kit shows nothing, rule 8.46), Default (open: caret up + list).
Props: groups (see CompareDropdownList), value / defaultValue / onChange(value, item) (✕ sets null),
open / defaultOpen / onOpenChange, placeholder, clearable (✕ when filled, default true), disabled, width (default 320),
state open (gallery), aria-label. Keyboard: Enter / Space / ↓ open; ↑ ↓ move; Enter picks; Esc closes.
`function CompareDropdown({ groups = [], value, defaultValue = null, onChange, open, defaultOpen = false, onOpenChange, placeholder, clearable = true, disabled, width = 320, state, className, style, 'aria-label': ariaLabel = 'Compare to' })`

### CompareHeader
**Tier:** Component
**In handovers:** placed 29× (Value) · usual: compare-header (100%)
───────────────────────────── compare-header ───────────────────────────── 
Figma: compare-header (0c79e831e79cbfa3259c5619e66bd0f64cc45b2a; Patterns copy 52:82780) — the "COMPARE TO" bar above a compare view.
A 440px blurred box (label + compare-dropdown) on a 42px full-width row; boolean "Show cooper-banner" adds a 398px
cooper-banner beside it (hidden by default; the banner itself is a separate component not built here).
Props: label (default "Compare to", sentence case, Label/M/medium), cooperBanner (node → show-cooper-banner), every CompareDropdown prop.
`function CompareHeader({ label = 'Compare to', cooperBanner, className, style, ...dropdown })`

### CompareView
**Tier:** Pattern helper
───────────────────────────── CompareView (pattern) ───────────────────────────── 
Compare screen body ("Library - Strategy Framework - Active models", Patterns 52:84351): compare-header, a row of four
compare stat cards, then the Sankey with the current and baseline frameworks as its two source blocks.
Props: groups / value / defaultValue / onChange (the compare-dropdown), stats [{ key, title, trend, trendDirection, fromLabel, from, toLabel, to, description }]
(from/fromLabel are dropped while nothing is selected), sankey (IFS.Sankey props), height (Sankey body), cooperBanner.
`function CompareView({ groups, value, defaultValue = null, onChange, stats = [], sankey, height = 520, cooperBanner, className, style })`

### ActivityPanel
**Tier:** Pattern helper
The record's Activity panel ("Library - Strategy Framework - Activity panel", Patterns 52:87879): panel-organism (380px, full height)
as an over panel (no scrim; Figma drew it over overlay Type=Base), header ACTIVITY + ✕, a segmented control M (Version history | Approval chain, only when the record has
both), the Cooper smart search that filters the current view, then the version-history timeline or the approval chain.
Version entries are kit VersionEntry (M marker = expand toggle; card = the version card): click the card or name to
open that version read-only, ⋮ for Compare / Duplicate / Rename / Restore, the caret to expand the version's full activity log.
Props:
  versions / defaultVersions / onVersionsChange — [{ id, title, current, description, author: Avatar props + name, time,
    activity: [{ id, name, avatar (Avatar props), type: 'comment'|'action'|'auto-action', role, text, time }] }] (newest first)
  approvals — ApprovalChain steps; undefined = record has no approval chain (no segmented control); [] = empty state.
  view / defaultView ('versions'|'approvals') / onViewChange, query / defaultQuery / onQueryChange (the smart search),
  open / defaultOpen / onOpenChange (✕, outside click, Esc), layout overlay (fixed, an over panel: no scrim, one --layout-float-inset in,
  floating level; rule 3.18) | contained (the same, absolute in the nearest positioned ancestor) | static (in flow — gallery, AppShell panel), title ("Activity"), recordLabel ("framework", for copy),
  onOpenVersion(v), onCompare(v, baseline), onDuplicate(v), onRestore(v) (after the confirm modal), onRename(v, title, previous),
  defaultExpanded (version ids), defaultRename { id, value, error } (gallery states).
Motion (M3): overlay and contained slide in from the end edge in 200 and back in 100; reduced motion fades (M4).
`function ActivityPanel({ versions, defaultVersions = [], onVersionsChange, approvals, view, defaultView = 'versions', onViewChange, query, defaultQuery = '', onQueryChange, open, defaultOpen = true, onOpenChange, layout = 'overlay', title = 'Activity', recordLabel = 'framework', onOpenVersion, onCompare, onDuplicate, onRestore, onRename, defaultExpanded = [], defaultRename, versionSuggestions = PA_VERSION_SUGGESTIONS, approvalSuggestions = PA_APPROVAL_SUGGESTIONS, className, style })`

### filterVersions
**Tier:** Pattern helper
Result = the same list with fewer items (Figma note). Activity-level queries (person / type) keep only matching log entries and
expand those versions; other queries match the version's title, description, author, date and log text.
`function filterVersions(versions, q)`

## patterns-approval

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/patterns-approval.jsx

### InvestmentValueImpact
**Tier:** Component
**In handovers:** placed 36× (Value) · usual: Investment-value-impact (92%)
Figma: Investment-value-impact (12:121973, key fabd8e0b; IFS DS now publishes it as "review-data-visualisation") — the
review card: chart header, metric strip (dividers between), a caption, a distribution column chart and an info-hint legend.
Props: title, metrics = [{ title, value, direction up|down, tone danger|success }], description,
bins = [{ label, value, tone loss|unchanged|gain, step 3|4|5 (colour depth), color (override) }], max (axis top, default 250),
ticks (axis count, default 6), legend = Legend items [{ label, color, value }] (false hides), button (DataVizHeader right button),
format(bin) → tooltip text, onBinClick(bin, i), barValue(bin) → the count the bar view writes (default bin.value).
Below 320 px of card width (Q7, decided Dec 1) the seven thin columns don't fit: the chart turns into horizontal bars (IFS.BarChart, bare),
each with its label and value always showing, in the same loss / no change / gain colours; the legend stays.
`function InvestmentValueImpact({ title = `${IFS.term('investment', { capital: true })} value impact`, metrics = iviMetrics(), description = `Value change measured as % of each ${IFS.term('investment')}’s total value (NPV) under the proposed framework, compared with the current one.`, bins = IVI_BINS, max = 250, ticks = 6, legend = IVI_LEGEND, button, format, onBinClick, barValue, className, ...rest })`

### TableReview
**Tier:** Component
**In handovers:** placed 34× (Value) · usual: Property 1=Default (97%)
Figma: table-review (12:122378, key 8bd2618e; IFS DS now publishes it as "review-investment-table") — the grouped investment
table on review screens: Investment, Type (white badge), Total value (from → to), Value change (▲/▼), Value / cost ratio (from → to).
Built on the kit Table (grouping, sorting, filter icons). Property 1=Default shows the "Unchanged" group collapsed; Variant2 expanded.
Props: rows = [{ id, group, name, type, total: { from, to }, change: { value, direction up|down }, ratio: { from, to } }],
defaultCollapsed = group titles collapsed at first, labels = column-title overrides, onFilter(key) (filter icon on
Investment / Type), sort / defaultSort / onSortChange, onRowClick / selectedId.
`function TableReview({ rows = [], defaultCollapsed = [], labels, onFilter, sort, defaultSort, onSortChange, onRowClick, selectedId, className, ...rest })`

### SplitButton
**Tier:** Pattern helper
===================================================== SplitButton ===================================================== 
Pattern helper: header main action + dropdown menu — built from Button, IconButton, Menu. Figma draws it as (Figma: button + caret icon-button, the menu is a
single-select-list-molecule with a description line). Props: children = label, type (default primary), size (default s),
iconLeft, disabled, onClick, items = [{ label, description, onClick, disabled }] (absent/empty = no dropdown),
menuLabel (accessible name of the caret). Esc / outside click close the menu.
`function SplitButton({ children, type = 'primary', size = 's', iconLeft, disabled, disabledReason, onClick, items, menuLabel = 'More actions', className })`

### ReadinessFacts
**Tier:** Pattern helper
===================================================== Readiness evaluation ===================================================== 
Pattern helper: key/value rows inside a readiness section — built from table-header/table-cell looks (Figma: tableHeader type=row + tableCell text, 40px, rounded).
Props: rows = [[label, value, tone danger|success]] or [{ label, value, tone }].
`function ReadinessFacts({ rows = [], className, ...rest })`

### ReadinessSection
**Tier:** Pattern helper
Pattern helper: one collapsible readiness card — built from Badge, Counter, Icon (Figma: content-card-organism M with a caret title row and a badge-atom
Color=False or counter-atom on the right). Props: title, badge = { label, tone danger|success|neutral, icon } or a string,
count (counter instead of a badge), open / defaultOpen / onOpenChange, children (body: <p> text, ReadinessFacts, …).
`function ReadinessSection({ title, badge, count, open, defaultOpen = false, onOpenChange, children, className, ...rest })`

### ReadinessEvaluation
**Tier:** Pattern helper
Pattern helper: Readiness Evaluation sidebar content — built from ProgressRing, Status (kind readiness), ReadinessSection (place it in IFS.Panel). Figma: a content card (summary title + text, then
"Approval readiness" with a 16px progress ring and status-readiness rows) followed by ReadinessSections.
Props: summary = { title, text }, readiness (0–100; omit to hide the head), readinessLabel (default "Approval readiness"),
checks = [{ label, type done|warning, end }] (Status kind="readiness" rows; `right` still works, deprecated until 3.0), sections = [{ id, title, badge, count, content }],
openSections / defaultOpenSections / onOpenSectionsChange (array of ids).
`function ReadinessEvaluation({ summary, readiness, readinessLabel = 'Approval readiness', checks = [], sections = [], openSections, defaultOpenSections = [], onOpenSectionsChange, className, ...rest })`

### ApprovalChainPanel
**Tier:** Pattern helper
===================================================== Approval chain ===================================================== 
Pattern helper: approval chain shell (sidebar / full / popover) — built from IconButton (Figma: sidebar-organism titled "Approval chain"; a floating card under the
"Approval chain" header button on the reviewer screen; the content area when expanded).
Props: mode sidebar | full | popover, collapsed (sidebar only: 84px rail), title, onExpandedChange(full: boolean)
(diagonal expand / collapse button), onCollapsedChange(collapsed) (sidebar bar-arrow button), onClose (popover ✕),
style (position the popover), children.
`function ApprovalChainPanel({ mode = 'sidebar', collapsed, title = 'Approval chain', onExpandedChange, onCollapsedChange, onClose, children, className, style })`

### ApprovalChainTable
**Tier:** Pattern helper
Pattern helper: the approval chain table with note/push/filter rules — built on the kit Table (IFS.Table in a table card) with
Status (kind approval), Avatar, Button, Menu, Popover, Search, Chip, TextArea, Tooltip, RegionState. Figma draws it on this page — a table
with a status rail (status + dashed connector), USER (filter when > 3 approvers), NOTE, and in the full view COMMENT,
LAST NOTIFIED and an action column. Rows, header, cells, spacing and sideways scroll are the kit Table's (Nov 19); the only
difference is the NOTE cell: a TextArea editor, so a row grows with its note (the row height token stays the minimum).
Props:
  approvers / defaultApprovers / onChange(approvers) — [{ id, name, role, avatar (Avatar props), status success|awaiting|empty|rejected|revisions,
    note: { text, authorId } | null, comment, lastNotified, pushedAt (ms), replaced: { name, avatar } (previous reviewer), action: { label, icon, onClick } }]
  currentUserId (adds "(You)", decides note rights), ownerId (the investment owner; owner = currentUserId === ownerId),
  view compact | full, details (full view: force the COMMENT / LAST NOTIFIED / action columns; default = when any row has that data), filterable (default: more than 3 approvers), onPush(approver) (owner's manual reminder on an awaiting row:
  shows the "Reminder sent" toast, stamps Last notified, then "Notified" + live countdown tooltip for pushCooldownHours, default 24),
  onNoteChange(approver, note|null, previous).
  stages (Nov 20, several approval stages on one page): [{ id, label, approvers, locked, note, collapsed }] instead of approvers;
    onStagesChange(stages). Built on the Table's groups: one group row per stage (caret, name, status + done/total at the end),
    the column header under each open stage; locked = a lock, can't open, `note` says when it opens. Which stage is open, folded or
    locked is the screen's call (stages don't have to run one after another). A fully approved stage starts folded.
Rules built in (Figma notes): approvers add a note to their own row; the owner adds a note to any approver's row; only a
note's author can edit or delete it; the filter applies live (state chips + name/role search, Clear all, "No matches for these filters").
`function ApprovalChainTable({ approvers, defaultApprovers = [], onChange, stages, onStagesChange, currentUserId, ownerId, view = 'compact', details, filterable, onPush, onNoteChange, pushCooldownHours = 24, className, ...rest })`

## patterns-collaboration

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/patterns-collaboration.jsx

### CollaboratorCursor
**Tier:** Component
**In handovers:** placed 59× (Value, Build, Explore, Plan) · usual: user cooper 100%
───────────────────────────── cursor-atom ─────────────────────────────
Figma: cursor-atom (55:1645; set key 80c816a4…) — live multiplayer cursor: cursor-pointer + name pill.
Props: user 1…16 | "cooper" (Figma User; pill = collaboration/user-N, Cooper = user-9 + Cooper visual), name (Figma "user name"),
  x / y (px; when given the cursor is absolutely positioned and follows each new position in --motion-duration-100, MP1; reduced motion
  jumps), wander (LiveCursors simulate only: the demo's slow 1.4 s glide, rule 5.1), label (opt-in accessible name).
DD-8 (Figma refresh Dec 9; WCAG 1.1.1): a cursor is decorative, hidden from screen readers; who is present is said by the avatars and
CollaboratorsButton. Pass `label` to make one a named image. turn (deg) rotates the pointer (LiveCursors' edge parking).
Users 4, 6, 11, 13, 15 use dark text (--color-text-inverse), as in Figma.
`function CollaboratorCursor({ user = 1, name, x, y, wander, label, turn, className, style, ...rest })`

### LiveCursors
**Tier:** Pattern helper
───────────────────────────── LiveCursors ─────────────────────────────
Pattern component: layer over a canvas that shows the cursors of the other people who are online.
Props: users [{ id, name, avatar: { type } | user, idle }], simulate (default true: each cursor wanders between random points,
  like a remote user moving, gliding 1.4 s between them: a demo-only exception, rule 5.1; pass positions instead to drive them from real
  presence data: each update is followed in --motion-duration-100, MP1, Nov 30), positions { [id]: { x, y, idle } }, interval (ms, simulate only).
The current user never sees their own cursor (inferred).
Figma refresh Dec 9: DD-5 a person off the visible layer is parked at its edge, the pointer turned toward where they are, the name kept;
DD-6 a cursor fades out (--motion-duration-200) when the person leaves or goes idle (`idle` on the user or the position; reduced motion:
no fade); DD-7 "{name} joined" / "{name} left" is announced politely, gathered over a second, never on the first render.
`function LiveCursors({ users = [], simulate = true, positions, interval = 1400, className, style })`

### CollaboratorsButton
**Tier:** Pattern helper
───────────────────────────── CollaboratorsButton ─────────────────────────────
Pattern component: the "who's in" indicator in the page header — button Tertiary S, users-group icon, "accepted/invited".
Props: accepted, invited (both include the owner: owner only = 1/1), plus Button props (onClick…).
`function CollaboratorsButton({ accepted = 1, invited = 1, className, ...rest })`

### RoleSelect
**Tier:** Pattern helper
───────────────────────────── RoleSelect ─────────────────────────────
Pattern component: access control on a collaborator row = single-select-atom (M, drawn 24 tall in Figma) +
single-select-list-molecule: Editor / Viewer, divider, Remove.
Props: value / defaultValue / onChange(role) ('editor' | 'viewer'), onRemove (adds the Remove item), disabled, label.
`function RoleSelect({ value, defaultValue = 'editor', onChange, onRemove, disabled, label = 'Access', className })`

### CollaboratorRow
**Tier:** Pattern helper
───────────────────────────── CollaboratorRow ─────────────────────────────
Pattern component: one person in the panel = content-card-organism (Size=M, 40 tall) with its top slot:
avatar M (dashed "Awaiting" avatar while the invite is open; online dot = risk-atom Online), name (+ " (you)"), job role,
then one control on the right.
Props: person { id, name, initials, title (job role), avatar: Avatar props, access, status owner|joined|awaiting|suggested|directory, online, you },
  control owner | role | add | none (default from status), onOpen (row click: open the brief), onAdd, onRoleChange(role), onRemove,
  push available | notified (awaiting rows: bell icon-button / disabled "Notified"), onPush, state hover (forced, gallery).
`function CollaboratorRow({ person, control, onOpen, onAdd, onRoleChange, onRemove, push, onPush, state, className })`

### CollaboratorSection
**Tier:** Pattern helper
Section of the panel: Label/M/medium heading (sentence case) (--color-text-soft, or the Cooper gradient + cooper dots for Cooper suggestions) + rows.
`function CollaboratorSection({ title, cooper, children })`

### RoleFilter
**Tier:** Pattern helper
───────────────────────────── RoleFilter ─────────────────────────────
Pattern component: the filter button (icon-button Secondary M, system-filter) + multiple-select-list-molecule of job roles
("All" first). Picking a role while All is on narrows to that role; clearing every role returns to All (inferred).
Props: roles, value (array; empty = All) / onChange.
`function RoleFilter({ roles = [], value = [], onChange, className })`

### CollaboratorsPanel
**Tier:** Pattern helper
───────────────────────────── CollaboratorsPanel ─────────────────────────────
Pattern component: popover-organism "Collaborators" (small popover width, 320; Nov 19, was 360) opened from CollaboratorsButton.
Default: IN PROJECT (owner first, then joined) · AWAITING · SUGGESTED PEOPLE BY COOPER. Search "Invite by name or role…" + role filter:
  focused and empty → Suggested + Recently; typing → RESULTS (name or job role, filtered by role); nothing → empty-state-organism with
  suggestion chips that fill the query. Hovering a person who can be invited shows "+"; clicking opens InviteCollaboratorModal.
Props: controller (useCollaboration), open / onOpenChange, trigger (default CollaboratorsButton), onInvite(person), onOpen(person),
  onRemove(person), onPush(person), inline (render the card alone), defaultQuery, className, style.
`function CollaboratorsPanel({ controller: c, open, defaultOpen, onOpenChange, trigger, onInvite, onOpen, onRemove, onPush, inline, defaultQuery = '', className, style })`

### CollaboratorsMenu
**Tier:** Pattern helper
───────────────────────────── CollaboratorsMenu ─────────────────────────────
Pattern component: the drop-in for EntityHeader actions. CollaboratorsButton + CollaboratorsPanel + invite / edit-brief / remove
modals + the push toast, all wired to one useCollaboration controller.
Props: controller, defaultOpen, open / onOpenChange.
`function CollaboratorsMenu({ controller: c, open, defaultOpen = false, onOpenChange })`

### InviteCollaboratorModal
**Tier:** Pattern helper
───────────────────────────── InviteCollaboratorModal ─────────────────────────────
Pattern component: modal-organism "Invite collaborator" (one verb for people, words.md: the person must accept): person (content card, avatar L 40) + access select,
"Brief by Cooper" (cooper dots + gradient H4) + text-area-organism M with Cooper's brief for this person, editable.
Props: open, person, mode invite (Invite) | edit (Save; always on, rule 14.4: with no change it just closes, like Cancel), defaultAccess, defaultBrief,
  title (the screen's own text; example default "Invite collaborator" / "Edit collaborator" by mode), onCancel, onSubmit({ access, brief }), inline (card only — gallery).
`function InviteCollaboratorModal({ open, person, mode = 'invite', title, defaultAccess = 'editor', defaultBrief = '', onCancel, onSubmit, inline })`

### RemoveCollaboratorModal
**Tier:** Pattern helper
───────────────────────────── RemoveCollaboratorModal ─────────────────────────────
Pattern component: modal-organism "Remove this collaborator?": person card (avatar L) + the consequence (body, default
"They lose access."; the screen names its record) + Cancel / Remove. Props: open, person, title, body, onCancel, onConfirm, inline.
`function RemoveCollaboratorModal({ open, person, title = "Remove this collaborator?", body, onCancel, onConfirm, inline }) { // title: the screen's text (section 8 intro: component text is the screen's content)`

### useCollaboration
**Tier:** Pattern helper
`function useCollaboration({ people: init = [], suggested: sugInit = [], directory = [], recent = [], roles, brief = () => '', now = () => Date.now() } = {})`

### collaborationUser
**Tier:** Pattern helper
`const collaborationUser = avatarType => USER_OF_AVATAR[avatarType] || 16;  // ───────────────────────────── cursor-atom ───────────────────────────── // Figma: cursor-atom (55:1645; set key 80c816a4…) — live multiplayer cursor: cursor-pointer + name pill. // Props: user 1…16 | "cooper" (Figma User; pill = collaboration/user-N, Cooper = user-9 + Cooper visual), name (Figma "user name"), //   x / y (px; when given the cursor is absolutely positioned and follows each new position in --motion-duration-100, MP1; reduced motion //   jumps), wander (LiveCursors simulate only: the demo's slow 1.4 s glide, rule 5.1), label (opt-in accessible name). // DD-8 (Figma refresh Dec 9; WCAG 1.1.1): a cursor is decorative, hidden from screen readers; who is present is said by the avatars and // CollaboratorsButton. Pass `label` to make one a named image. turn (deg) rotates the pointer (LiveCursors' edge p`

## patterns-comments

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/patterns-comments.jsx

### CommentPin
**Tier:** Component
**In handovers:** placed 143× (Value, Build) · usual: Type unread 69%
Figma: comment-pin-organism (260:47160) — key 6c7355bd…; Patterns copy 12:30494.
The canvas anchor of a thread. Teardrop pill (sharp bottom-left corner = the anchor point) holding up to three Avatar M.
Props: type unread|read|cooper (Figma Type: blue / elevation-1 + blur / Cooper accent), avatars = [Avatar props] (1–3:
Figma show-2nd-avatar / show-3rd-avatar), count (number shown on one Inactive avatar instead of authors — the screens'
roll-up pin on a collapsed node), preview = { name, time, text, replies } (Figma State=Hover card: hover/focus shows it,
a preview only), state hover (forced, gallery), onClick (opens the thread), label (accessible name).
Place it with its bottom-left corner on the anchor: style={{ position:'absolute', left, top, transform:'translateY(-100%)' }}.
`function CommentPin({ type = 'unread', avatars = [], count, preview, state, onClick, label, className, style, ...rest })`

### CommentDrawerCard
**Tier:** Component
**In handovers:** placed 551× (Build, Value, Command, Plan) · usual: type new 64%
Figma: comment-drawer-card (1231:170874) — key 548d968e…; Patterns copy 12:30656. One thread row in the Comments drawer.
Props: type new|read|resolved|cooper (Figma Type: New = unread, blue dot; Read/Resolved = Inactive avatar; Cooper = author +
Cooper avatar and the "Need review" indicator), number ("#56"), place (where it is anchored, e.g. "Value models"),
name, time, children = the first comment (truncated to three lines; replies are never shown in the row),
avatar (author Avatar props; Read/Resolved render it Inactive), avatars (extra avatars, Figma show-2nd-avavtar),
actionRequired (Figma show-action-required: Badge "Action required"; never on Resolved), cooperLabel (Cooper indicator text),
selected (Figma State=Selected: the thread whose callout is open), state hover|selected|focus (forced, gallery),
onClick (open the thread), onResolve (✓ on hover — absent on Resolved), menu = ⋯ items [{ label, icon, onClick, copy }].
`function CommentDrawerCard({ type = 'read', number, place, name, time, children, avatar, avatars = [], actionRequired, cooperLabel = 'Need review', selected, state, onClick, onResolve, menu, className, ...rest })`

### CommentCallout
**Tier:** Pattern helper
Pattern helper: thread callout — built from CommentThread (its @ picker is CommentMentionMenu).
The thread opened in place from a pin or a drawer row: kit CommentThread (comment-popover-organism) wired to this page's
thread state. Props: thread = { number, resolved, comments: [{ id, name, time, text, avatar, you, mentions }] },
currentUser { name, avatar }, people (mention list), onCommentsChange(comments), onResolve, onUnresolve, onCopyLink, onClose,
cooperSuggestion ({ label, onClick } — Action required threads), autoFocus.
The kit thread owns the look and menus: resolved = ⋯ (Unresolve, Copy link) + ✕ with Inactive avatars (12:44840);
unresolved = ⋯ (Copy link) + ✓ + ✕; own reply ⋯ = Edit / Delete; the composer's @ picker draws CommentMentionMenu.
`function CommentCallout({ thread, currentUser = { name: 'You' }, people = [], onCommentsChange, onResolve, onUnresolve, onCopyLink, onClose, cooperSuggestion, className, style })`

### CommentsPanel
**Tier:** Pattern helper
Pattern helper: Comments drawer list — built from Drawer + SegmentedControl + SmartSearch + CommentDrawerCard + RegionState.
The Comments panel (Figma "Map - Overview - Comments panel unresolved" 12:34047): kit Drawer titled "Comments" with an
Unresolved | Resolved SegmentedControl, the SmartSearch "Search comments", and one CommentDrawerCard per thread,
newest first. Rows never expand: a click opens the thread's callout on the canvas (onOpen).
Props: threads [{ id, number, place, type: action|question|info, unread, resolved, comments }], filter / defaultFilter /
onFilterChange ('unresolved' | 'resolved'), selectedId, onOpen(thread), onResolve(thread), onUnresolve(thread),
onCopyLink(thread), onClose, currentUser (marks "(you)"), search(threads, query) (default searchComments), style, className.
Empty states (RegionState, section): all resolved → "All comments have been resolved / Ready to proceed to review.";
search without match → No results for “<query>” + "You might be looking for" chip; nothing resolved yet → inferred copy.
`function CommentsPanel({ threads = [], filter, defaultFilter = 'unresolved', onFilterChange, selectedId, onOpen, onResolve, onUnresolve, onCopyLink, onClose, currentUser = { name: 'You' }, search = searchComments, className, style })`

### useCommentThreads
**Tier:** Pattern helper
Pattern helper: thread state hook — no visuals.
Thread state for the pattern. Returns { threads, setThreads, open(id) (marks read — the blue dot goes), resolve(id) →
next unresolved id (Figma: resolving the selected comment selects the next unresolved one), unresolve(id),
setComments(id, comments), add(thread) (newest first, next number; starts read — it is the sender's own), unreadCount, unresolvedCount }.
`function useCommentThreads({ defaultThreads = [] } = {})`

### searchComments
**Tier:** Pattern helper
Pattern helper: comment search stand-in — plain function, no visuals.
"Search comments" (Figma note 247:229908): Cooper reads the query and returns the matching threads — by author,
status, time, element or content — as the same list with fewer items. This stand-in matches every meaningful word of the
query against author, number, place, type, time and text. Returns { results, suggestion } — suggestion = the closest term
found in the comments when nothing matches (Figma "You might be looking for").
`function searchComments(threads = [], query = '')`

## patterns-cooper

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/patterns-cooper.jsx

### CooperRecommendations
**Tier:** Pattern helper
CooperRecommendations — the recommendation flow (pattern component; Patterns "Recommendation" 67:108295).
List grouped by framework column → Shape walks through them one by one (detail: Decline / the named change) → confirming shows
"Applying to framework structure…" then confirms and moves to the next → all applied closes the window. Decline removes one from the queue;
Decline all dismisses the queue. Every recommendation is also saved as a chat in the Recommendations smart folder.
Props: recommendations / defaultRecommendations / onRecommendationsChange ([{ id, group, title, description, impact }]),
onApply(rec), onDecline(rec), onAsk (opens Cooper chat — the two are never open together), onClose, onDone, speed (ms of the applying step).
`function CooperRecommendations({ recommendations, defaultRecommendations = [], onRecommendationsChange, onApply, onDecline, onAsk, onClose, onDone, speed = 1200, style, className })`

### CooperHistory
**Tier:** Pattern helper
CooperHistory — chat history behaviour (pattern component; Patterns "history - …" sections 67:125364…67:129441).
Renders HistoryPanel (+ FolderContent when a folder is open) with the row menus, Select mode, rename, pin, move-to-folder,
delete (→ Trash, kept 30 days), folders (create with icon, rename, delete — chats inside are kept) and the search overlay.
Smart folders (Reminders / Recommendations / Trash) are system-managed: no rename/delete.
Props: chats / defaultChats / onChatsChange ([{ id, title, time, group, pinned, folder, smart:'reminders'|'recommendations', trashed, badge, due }]),
folders / defaultFolders / onFoldersChange ([{ id, name, icon }]), activeChatId, onOpenChat(id), onNewChat, onCollapse,
openFolder / defaultOpenFolder / onOpenFolderChange.
`function CooperHistory({ chats, defaultChats = [], onChatsChange, folders, defaultFolders = [], onFoldersChange, activeChatId, onOpenChat, onNewChat, onCollapse, openFolder, defaultOpenFolder = null, onOpenFolderChange })`

### ChatHeader
**Tier:** Component
**In handovers:** placed 129× (Value, Build, Plan) · usual: type float-window 65% · new chat yes 65%
Figma: chat-header-molecule (e559f9be1d186aeb756bdca63f2f9d0628d0b3e0) — "chat header" in the Patterns file (12:263805).
Props: title (chat name; "New chat" until Cooper finishes a first answer), size full|compact (Figma Type=Full panel / float-window:
the window button shows minimize vs maximize), newChat (Figma New chat=True hides the ⋯ more button),
onNewChat, onHistory, historyOpen (history button pressed), onResize, onMore, onClose (system-minus: collapses Cooper),
onDragStart (pointerdown on the title area — compact window is draggable).
`function ChatHeader({ title = 'New chat', size = 'full', newChat, onNewChat, onHistory, historyOpen, onResize, onMore, onClose, onDragStart, className, ...rest })`

### CooperLimitsNote
**Tier:** Pattern helper
Figma: chat-collapsed-bar-organism (cf1fb8a41862…) — "chat-inline-quick-mode" (Patterns 12:263488). 320px pill above the context bar.
Props: type voice|text|fab (Figma Type: Voice opens by default; FAB button = Cooper avatar only),
value / defaultValue / onChange (text), onSend(text), onTypeChange(type) (mic ↔ keyboard), onAttach, onExpand (hover control:
"Expand to floating window"), speech (voice transcript; replaces the placeholder while the user talks), onFab (type=fab),
state hover (gallery). Text over one line switches to the multi-line layout (--radius-control 4).
`function CooperLimitsNote({ children = COOPER_LIMITS, className, ...rest })`

### UserMessage
**Tier:** Component
**In handovers:** placed 206× (Value, Build) · usual: size >1 93%
Figma: user-message-molecule (24d3417689866a2cd7c3af335c0d617a276587e1) — "user-message-bubble" (12:263541).
Props: children = message text, size inline|multi (default: inline for short one-line text — Figma Size=Inline is a pill,
>1 line is --radius-control 4), onEdit(text) (shows edit on hover; Figma State=editing has Cancel / Save), onCopy (copy on hover),
editing / defaultEditing / onEditingChange, state hover (gallery).
`function UserMessage({ children, size, onEdit, onCopy, editing, defaultEditing = false, onEditingChange, state, className, ...rest })`

### Attachment
**Tier:** Component
**In handovers:** placed 274× (Value, Build, Plan) · usual: attachments (100%)
Figma: attachments (02356d2dc7c5…) with "Attachments Mini" chips — one uploaded file in the message input.
Props: name, meta (e.g. "PDF · 2 MB"), icon (default system-file), onRemove (✕ on the chip).
`function Attachment({ name, meta, icon = 'system-file', onRemove, className, ...rest })`

### TextMessageInput
**Tier:** Component
**In handovers:** placed 76× (Value, Build, Plan) · usual: Property 1=default (72%)
Figma: text-message-input-molecule (2f407b5b2a20…) — the chat composer in compact/full panels (Patterns 67:120307).
States follow the content: Default (placeholder, mic only) → Typing (send arrow appears) → Typing multi-line (--radius-control 4, buttons
below) → Analyzing (send becomes Stop while Cooper works). Enter sends, Shift+Enter adds a line.
Props: value / defaultValue / onChange, onSend(text, attachments), analyzing + onStop, placeholder, onAttach (+), onVoice (mic → voice mode),
attachments [{ id, name, meta }] + onRemoveAttachment(id) (a file switches the input to multi-line; max height 400px then scroll),
state typing|multi|analyzing|pressed (gallery), autoFocus.
`function TextMessageInput({ value, defaultValue = '', onChange, onSend, analyzing, onStop, placeholder = 'Ask a follow-up', onAttach, onVoice, attachments = [], onRemoveAttachment, state, autoFocus, className, ...rest })`

### VoiceMessageInput
**Tier:** Component
**In handovers:** placed 51× (Value, Build) · usual: Property 1=Default (71%)
Figma: voice-message-input-molecule (b66c51b2fbcf…) (Patterns 67:107207). Voice mode composer: + · dot-wave · keyboard.
Props: state default|speaking|analyzing (Speaking animates the wave — Icon voice-input-animation variant True; Analyzing adds Stop),
onAttach, onKeyboard (switch to text), onStop.
`function VoiceMessageInput({ state = 'default', onAttach, onKeyboard, onStop, className, ...rest })`

### SpeakingControl
**Tier:** Component
Figma: speaking-control-molecule (agent-window header) — Cooper reads its message aloud; pause/resume.
Props: speaking / defaultSpeaking / onSpeakingChange.
`function SpeakingControl({ speaking, defaultSpeaking = true, onSpeakingChange, className, ...rest })`

### ChatCard
**Tier:** Component
**In handovers:** placed 123× (Build, Value) · usual: type metric 59% / scenario 41%
Figma: chat-card-molecule (4153e3d4b49c…) (Patterns 67:120468). Cards inside a Cooper answer.
Props: type scenario|metric. Scenario: title, receipt (show-receipt), badges (labels → Badge White M with the star icon),
meta (strings joined by dots, e.g. ["$3.2M","2yr","saved 3:44 AM"]). Metric: category, value. onClick makes the card a button.
`function ChatCard({ type = 'scenario', title, receipt, badges = [], meta = [], category, value, onClick, className, ...rest })`

### ChatLink
**Tier:** Component
**In handovers:** placed 194× (Value, Build, Plan) · usual: type follow up question 100%
Figma: chat-link-molecule (d581a966d6ef…) "chat-link-item" (Patterns 12:265109) + chat-link-item/Default/source (16:18275).
Props: children = label, type follow-up|source (follow-up: ↳ arrow; clicking sends it as a new message. source: "[n]" number),
number (source), onClick, state hover (gallery).
`function ChatLink({ children, type = 'follow-up', number, onClick, state, className, ...rest })`

### CooperProgress
**Tier:** Pattern helper
Cooper progress line (Patterns "Cooper Message content" 67:134213): "Step n of total: <step name>…" (rules 8.71, 8.35: a real step, no
filler, "2 of 3" not "2/3"). The total is per run (2 for a simple question, 3–4 for widgets/alternatives); only the text changes between steps.
Props: step, total, label (required: the step being run), live (shimmer while running; frozen when stopped).
`function CooperProgress({ step = 1, total = 3, label = 'Reviewing framework structure', live = true, className, ...rest })`

### CooperMessage
**Tier:** Pattern helper
Cooper message (answer bubble). Anatomy (Figma dev note, 67:134213), top to bottom — a block with no content is hidden with its header:
1 "Analyzed your request" (collapsible reasoning; collapsed by default once the answer is complete),
2 content (text, cards, metrics, actions, supporting evidence), 3 follow-ups (hidden while clarifying options show),
4 clarifying options (selecting one sends it as the user's reply).
Props: status analyzing|streaming|answered|stopped|error|offline, step {n,total,label} (analyzing / stopped while analysing),
reasoning (strings), reasoningOpen / defaultReasoningOpen, text (answer text), streamed (chars shown while streaming),
scenarios { title, aside, cards:[ChatCard props], actions:[{label,onClick}] }, metrics [{category,value}], insight { title, text },
sources [{label}] (Supporting evidence), followUps (strings) + onFollowUp(text), options { title, intro, items } + onOption(text),
onRetry (error/offline/stopped-before-answer: "Try again"), onRegenerate (stopped mid-stream), children (extra content).
`function CooperMessage({ status = 'answered', step, reasoning = [], reasoningOpen, defaultReasoningOpen = false, onReasoningOpenChange, text, streamed, scenarios, metrics, insight, sources, followUps = [], onFollowUp, options, onOption, onRetry, onRegenerate, children, className, ...rest })`

### ChatCollapsedBar
**Tier:** Component
**In handovers:** placed 119× (Build, Value, Explore) · usual: Type voice-input 86%
Figma: chat-collapsed-bar-organism (cf1fb8a41862…) — "chat-inline-quick-mode" (Patterns 12:263488). 320px pill above the context bar.
Props: type voice|text|fab (Figma Type: Voice opens by default; FAB button = Cooper avatar only),
value / defaultValue / onChange (text), onSend(text), onTypeChange(type) (mic ↔ keyboard), onAttach, onExpand (hover control:
"Expand to floating window"), speech (voice transcript; replaces the placeholder while the user talks), onFab (type=fab),
state hover (gallery). Text over one line switches to the multi-line layout (--radius-control 4).
`function ChatCollapsedBar({ type = 'voice', value, defaultValue = '', onChange, onSend, onTypeChange, onAttach, onExpand, speech, onFab, state, autoFocus, className, style, ...rest })`

### ChatCompactPanel
**Tier:** Component
**In handovers:** placed 113× (Value, Build, Explore) · usual: Type voice 72%
Figma: chat-compact-panel-organism (e56a350db527…) — "floating-window" (Patterns 12:263560). 320×360 floating window.
Props: type voice|text, title, newChat, children (conversation: UserMessage / CooperMessage; omit for the empty state),
speech (voice transcript shown large while the user talks), input: inputValue/onInputChange/onSend/analyzing/onStop/attachments/
onRemoveAttachment/onAttach/onTypeChange, onFiles(files) (drag & drop → Figma State=Drop file), dropping (forced),
header: onNewChat/onHistory/onResize (→ full panel)/onMore/onClose, onDragStart (drag the window by its title).
`function ChatCompactPanel(props) { return <ChatPanel size="compact" {...props} />; }`

### ChatFullPanel
**Tier:** Component
**In handovers:** placed 136× (Value, Build, Plan, Explore) · usual: Type text 98% · size default 100% · input type voice 92% · type chat ge 52% / gen 30%
Figma: chat-full-panel-organism (1b6802cb1c70…) — "right-side-panel-chat" (Patterns 67:119975 / 67:120161). Full panel: floats a level above the page, one page margin in (rule 3.18).
Same props as ChatCompactPanel plus prompts (Figma show-chips: PromptButton L in the empty state) + onPrompt,
historyOpen, onResizeStart (pointerdown on the left edge: drag to make the panel wider/narrower).
`function ChatFullPanel(props) { return <ChatPanel size="full" {...props} />; }`

### FolderItem
**Tier:** Component
**In handovers:** placed 14× (Value) · usual: state=Default (93%)
Figma: folder-item (3f47ea5f2935…) (Patterns 12:264108). One row in history: smart folder, user folder, Search, Start new chat.
Props: icon (default chat-folder), children = name, count (Show counter), active, onClick, onMore (⋯ on hover),
selectable + selected + onSelectedChange (multi-select mode: checkbox replaces the icon), renaming + onRename(name) + onCancelRename,
state hover (gallery).
`function FolderItem({ icon = 'chat-folder', iconVariant, children, count, active, onClick, onMore, selectable, selected, onSelectedChange, renaming, onRename, onCancelRename, state, className, ...rest })`

### SectionHeader
**Tier:** Component
**In handovers:** placed 11× (Value) · usual: Property 1=default (100%)
Figma: section-header (a638f470f66c…) (Patterns 12:264342). "Folders 5" / "Chats 35" heading in history.
Props: heading, count (Show counter), icon (Figma shows chat-history; omit to hide), actions [{ icon, label, onClick }] (Show actions, on hover).
`function SectionHeader({ heading, count, icon, actions = [], state, className, ...rest })`

### ChatHistoryCard
**Tier:** Component
**In handovers:** placed 47× (Value) · usual: type general 72%
Figma: chat-history-card (a81629cbaf9e…) (Patterns 12:264367). One chat in history.
Props: title, time ("3h ago", "Mar 26"), pinned (Type=pinned: pin icon), active (open chat), onClick, onMore (⋯ on hover — replaces the time),
selectable/selected/onSelectedChange (Select mode), renaming/onRename/onCancelRename, state hover (gallery).
`function ChatHistoryCard({ title, time, pinned, active, onClick, onMore, selectable, selected, onSelectedChange, renaming, onRename, onCancelRename, state, className, ...rest })`

### SearchChatHistoryCard
**Tier:** Component
**In handovers:** placed 23× (Value) · usual: Property 1=default (96%)
Figma: search-chat-history-card (94783d9b1419…) (Patterns 67:120339). A search hit: title with the query highlighted, time,
currentChat (badge "Current" — Figma current chat?), onClick.
`function SearchChatHistoryCard({ title, query = '', time, currentChat, onClick, state, className, ...rest })`

### ChatReminderCard
**Tier:** Component
**In handovers:** only inside other components (3×); don't place on its own
Figma: chat-reminder-card (0dd1e3f87389…) (Patterns 12:265339). A chat with a reminder in the Reminders smart folder.
Props: title, badge ("In 4 days" — Badge Black M), due ("May 2"), active, onClick, onMore (hover).
`function ChatReminderCard({ title, badge, due, active, onClick, onMore, state, className, ...rest })`

### HistoryPanel
**Tier:** Component
**In handovers:** placed 52× (Value) · usual: Property 1=Default (79%)
Figma: history-panel-molecule (a0999afa6b27…) — "chat history" (Patterns 12:264137). 240px column at the start side of the full panel, inside the same floating panel.
Props: chats [{ id, title, time, group today|week|earlier, pinned }], folders [{ id, name, count, icon }], smart { reminders, recommendations, trash } counts,
activeChatId, onOpenChat(id), onNewChat, onSearch, onOpenFolder(id) ('reminders'|'recommendations'|'trash'|folder id), onCollapse,
folderLimit (default 3: "See all" expands), onFolderMore(folder, event), onChatMore(chat, event), onFoldersMore(event), onChatsMore(event),
selecting ('chats'|'folders'|null) + selected (ids) + onSelectedChange(ids), renamingId + onRename(id, name) + onCancelRename,
footer (node — e.g. the Move / Delete bar in Select mode). Empty chats → Figma Property 1=empty.
`function HistoryPanel({ chats = [], folders = [], smart = {}, activeChatId, onOpenChat, onNewChat, onSearch, onOpenFolder, onCollapse, folderLimit = 3, onFolderMore, onChatMore, onFoldersMore, onChatsMore, selecting, selected = [], onSelectedChange, renamingId, onRename, onCancelRename, footer, className, ...rest })`

### FolderContent
**Tier:** Component
**In handovers:** placed 24× (Value) · usual: type general 83%
Figma: folder content (3194c4515e7f…) (Patterns 12:264418). Second 240px column listing one folder's chats.
Props: type general|reminders|insight|trash (Smart folders reminders/insight(Recommendations)/trash are system-managed),
title, children (rows: ChatHistoryCard / ChatReminderCard), count, onBack (general folders), onMore, onCollapse, empty (text).
`function FolderContent({ type = 'general', title, count, children, onBack, onMore, onCollapse, empty = 'This folder is empty', className, ...rest })`

### ConfirmDeleteCard
**Tier:** Component
Figma: confirm-delete-card-molecule — one selected item listed in a Delete / Move modal; ✕ deselects it (the item is not deleted).
Props: children = name, icon (optional), onRemove.
`function ConfirmDeleteCard({ children, icon, onRemove, className, ...rest })`

### HistorySearch
**Tier:** Pattern helper
History search overlay (Patterns "History- search" 67:125364): search field + results grouped by time, matches highlighted.
Props: chats (as HistoryPanel), query / defaultQuery / onQueryChange, onOpenChat(id), onClose, activeChatId.
`function HistorySearch({ chats = [], query, defaultQuery = '', onQueryChange, onOpenChat, onClose, activeChatId, className, ...rest })`

### AgentWindow
**Tier:** Component
**In handovers:** placed 128× (Value, Build, Explore, Plan, Command) · usual: view expanded 93% · speaking? yes 97% · Speaking true 100%
Figma: agent-window-organism (31ba15a9885c…) (Patterns 12:264637 / "agent-window" 12:32092). Cooper's proactive window for recommendations.
Props: view expanded|collapsed (Figma View), speaking / defaultSpeaking / onSpeakingChange (speaking-control), text (insight text),
children (Content slot), secondaryAction / tertiaryAction = { label, onClick } (footer buttons; Figma Show all buttons), onAsk ("Ask" →
opens the Cooper chat; recommendations and chat are never open together), onViewChange(view), onClose.
`function AgentWindow({ view, defaultView = 'expanded', onViewChange, speaking, defaultSpeaking = true, onSpeakingChange, text, children, secondaryAction, tertiaryAction, onAsk, onClose, className, style, ...rest })`

### RecommendationImpact
**Tier:** Pattern helper
Impact table of a recommendation: the two metrics the backend marks as most affected (Figma note: the UI renders whichever two are passed).
Props: rows [{ label, value, delta }].
`function RecommendationImpact({ rows = [] })`

### RecommendationGroup
**Tier:** Pattern helper
Recommendation group (Figma: Slot with Caption title + counter inside agent-window). Props: title, count, children (RecommendationItems).
`function RecommendationGroup({ title, count, children })`

### RecommendationItem
**Tier:** Pattern helper
Recommendation item — Figma "list-item" (68fd47d4cc84…, = capex-card in IFS DS) inside agent-window: caret + title; expanded shows
description, impact table and an action (Explore). Props: title, description, impact rows, expanded / defaultExpanded / onExpandedChange,
action = { label, onClick } (default Explore).
`function RecommendationItem({ title, description, impact = [], expanded, defaultExpanded = false, onExpandedChange, action, className, ...rest })`

### RecommendationDetail
**Tier:** Pattern helper
One recommendation in Shape mode (Figma "Shape mode expanded" 67:108940): Back, title, description, impact, Decline / the change.
Props: title, description, impact, onBack, onDecline, onApply, applyLabel (the confirm button names the change, rule 8.60:
default the title, written as verb + object, "Add reliability model"; never "Do it" or "Apply").
`function RecommendationDetail({ title, description, impact = [], onBack, onDecline, onApply, applyLabel })`

### CooperChat
**Tier:** Pattern helper
CooperChat — the whole Cooper chat behaviour (pattern component; Patterns "Chat" section 67:121910).
Sizes: closed (avatar + prompt chips in the context bar) → bar (chat-collapsed-bar, voice by default) → compact (floating window)
→ full (floating panel, one page margin in). Sending a message adds a UserMessage, then a CooperMessage that runs Analysing (Step n of total) →
Streaming → Answered; Stop interrupts (keeps the user message; partial answer stays + Regenerate; before any text: Try again).
Props: size / defaultSize / onSizeChange ('closed'|'bar'|'compact'|'full'), mode / defaultMode ('voice'|'text'),
messages / defaultMessages / onMessagesChange ([{ id, role:'user'|'cooper', text, status, ... }]), answer(q) → answer data
(default canned answers), prompts (empty-state chips in the full panel), renderPanel (wrap the full panel, e.g. with HistoryPanel),
onHistory, historyOpen, speed (ms per streamed word, default 40; 0 = instant), position {right,bottom} for bar/compact (default: --cooper-compact-end / --cooper-compact-bottom),
fullInset (space around the full panel; default the page margin, the same inset as Explore's map tools, rule 13.3; Nov 20), title / defaultTitle / onTitleChange, onNewChat,
apiRef receives { send(question), setSize(size) } — e.g. context-bar prompt chips send straight into the chat.
`function CooperChat({ size, defaultSize = 'closed', onSizeChange, mode, defaultMode = 'voice', onModeChange, messages, defaultMessages = [], onMessagesChange, answer, prompts = ['Highlight all my transformers for me in this area', 'I want to explore flood risks along the coast', 'What happens if I don’t act?'], onHistory, historyOpen, renderPanel, speed = 40, position /* ltr: prop keys {right, bottom}; applied as inset-inline-end */, fullInset = 'var(--layout-float-inset)', title, defaultTitle = 'New chat', onTitleChange, onNewChat, apiRef, className })`

## patterns-documents

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/patterns-documents.jsx

### MapPinDot
**Tier:** Component
**In handovers:** placed 2,394× (Explore, Build, Command) · usual: higlight no 100% · size xs 74% · status success 78% · type te 83% · Icon false 100%
------------------------------------------------------------------------------------------ 
Figma: map-pin-dot (key d2686af3…; Patterns copy 12:107153, Figma set name "dot-pin").
A round status marker: counts on clusters (text) or a status glyph (icon) at map points.
Props: size l (32) | m (24) | s (16) | xs (8), status danger|warning|neutral (C1 word; Nov 24: the map only flags risk, red high,
yellow medium, grey low; old-name aliases: error draws danger, success and info draw neutral),
type text|icon, counter (Figma "counter"; shown on L/M only), icon (type=icon glyph, default system-close),
highlight (Figma higlight=yes: glow ring), selected / defaultSelected / onSelectedChange (click toggles),
dimmed (Figma state=out of hover), label (accessible name), state default|selected|out-of-hover (forced, gallery),
scale (the transform scale of a scaled map preview the pin sits in, default 1): keeps the 24 px hit area on screen (WCAG 2.5.8).
`function MapPinDot({ size = 'm', status: st = 'danger', type = 'text', counter = '999', icon = 'system-close', highlight, selected, defaultSelected = false, onSelectedChange, dimmed, label, state, scale, className, onClick, style, ...rest })`

### MapPinDefect
**Tier:** Component
**In handovers:** placed 57× (Command) · usual: Type cyclone 100%
Figma: map-pin-defect (key 91cf9e42…; Patterns copy 12:106855, set name "Defect").
A weather/hazard defect at a point. Props: type cyclone|flood|heat|storm (icon map-risk-<type>),
state confirmed (red) | unconfirmed (amber) | monitoring (green), label, onClick (renders a button).
`function MapPinDefect({ type = 'cyclone', state = 'confirmed', label, onClick, className, ...rest })`

### MapPinFlow
**Tier:** Component
**In handovers:** placed 1,513× (Explore, Build) · usual: Type default 96%
Figma: Electric Flow Direction Indicator (key a6c2010c…; Patterns copy 12:107306) — "map-pin-flow".
The small arrowhead drawn along a circuit to show the direction power flows. Props: type default|error,
rotate (degrees; the arrow points right at 0), label.
`function MapPinFlow({ type = 'default', rotate = 0, label = 'Flow direction', className, style, ...rest })`

### MapPinPole
**Tier:** Component
**In handovers:** placed 1,948× (Explore, Build, Command) · usual: Symbol pin 89%
Figma: map-pin-pole (key b548a660…; Patterns copy 12:107120, set name "Pole").
A labelled asset on a circuit: a symbol above a number / name label.
Props: symbol pin|defect|dot|hierarchy-pin, number (Figma Number, the label), showNumber (default true),
pin (Figma bool "Pin": false hides the symbol — numbered poles along a route), selected / defaultSelected / onSelectedChange,
pinIcon (symbol=pin: the white asset icon; Figma Pin types Dum/Village/Station/… are drawn art, pass the nearest asset icon),
pinStatus neutral|error|warning|evaluated, hierarchy group|segment|structure (symbol=hierarchy-pin: asset-<type> icon),
defect = MapPinDefect props (symbol=defect), state default|selected (forced, gallery), label (accessible name).
`function MapPinPole({ symbol = 'pin', number = '235', showNumber = true, pin = true, selected, defaultSelected = false, onSelectedChange, pinIcon = 'asset-type-substation', pinStatus = 'neutral', hierarchy = 'group', defect, state, label, className, onClick, ...rest })`

### BarChartItem
**Tier:** Component
**In handovers:** placed 3,190× (Plan, Build) · usual: color 5 87%
------------------------------------------------------------------------------------------ 
Figma: bar-chart-item (key 44fcce06…; Patterns copy 12:107849). One filled segment of a bar chart.
Props: color 1–12 (the categorical slot, 2.0.6 D8: one measure = slot 1; a colour per bar only for meaning or one highlight), fill (a data-viz
colour token — overrides color; the label ink is measured on it either way, owner Dec 11), number (Figma bool, show the label, default true), children = label (default "40%").
A label that doesn't fit its segment is dropped, never cut (rule 10.11, rule 2.12; final check A11Y H9): it stays for screen readers, and
the screen keeps the value visible elsewhere: the chart's table view, or a `.ifs-bar-values` line under the row, which shows in a narrow
content area (A11Y H4, Dec 1; a `title` alone is mouse only). A segment with no label shown drops its padding too (.ifs-bar-item--bare), so
widths follow the data. The fit is checked against the padded room (--bar-pad), so dropping the padding never flips it back.
`function BarChartItem({ color = 1, fill, number = true, children = '40%', className, style, ...rest })`

### VerticalBarChartItem
**Tier:** Component
**In handovers:** placed 15× (Value) · usual: state=default-1 (40%)
Figma: vertical-bar-chart-item (key c06b1d19…; Patterns copy 12:107877). A stacked column of bar-chart-items
(2px gap and padding). Figma default-1 / default-2 are sample stacks; active adds the selected ring (page-coloured ring gap + white; not focus, rule 7.3).
Props: segments = [{ value, color, fill, label }] top → bottom (heights ∝ value; label shown when given),
value = column total as a share of `max` (height of the filled part; default: full), max, height (default 200), width (104),
active / defaultActive / onActiveChange (click toggles, renders a button when onActiveChange or onClick is set), state selected (forced; 'active' still works).
`function VerticalBarChartItem({ segments = [{ value: 1, color: 1 }], value, max, height = 200, width = 104, active, defaultActive = false, onActiveChange, onClick, state, label, className, style, ...rest })`

### useDocuments
**Tier:** Pattern helper
useDocuments — the state and rules behind the pattern. Pass the returned controller to the components below.
Options: documents / defaultDocuments / onDocumentsChange (rows: { id, name, date (Date or "Jan 15, 2026"), size, status done|uploading|error, file }),
editable (default true; false = read-only: no upload, no drop, no more menu — Download only), formats (default PDF DOCX XLSX PPTX TXT CSV),
maxSize (bytes, default 25 MB — inferred), uploadMs (simulated upload time, default 1200), shouldFail(file) → true simulates a network failure,
required (Cooper context required: progress bar until coverage 100), coverage (0–100; default 25 per usable document — inferred),
onOpen(doc) (default: opens the file in a new window), onDownload(doc), onRemove(doc), searchThreshold (default 10).
Returns: { docs, count, uploading, editable, required, coverage, open, setOpen, addFiles, remove, retry, openDoc, download,
  feedback, dismiss, dragItems, dragSource(file), failNext / setFailNext, searchThreshold, formats, maxSize }.
`function useDocuments({ documents, defaultDocuments = [], onDocumentsChange, editable = true, formats = DOC_FORMATS, maxSize = 25 * 1048576, uploadMs = 1200, shouldFail, required = false, coverage, onOpen, onDownload, onRemove, searchThreshold = 10 } = {})`

### DocumentRow
**Tier:** Pattern helper
Pattern: DocumentRow — one document in the list: FileCard (middle-truncated name with tooltip) + a ⋮ Menu or a Download button.
Props: doc { name, date, status done|uploading|error }, editable (more menu with Download / Remove; false = Download icon only),
onOpen (click / Enter: preview in a separate window), onDownload, onRemove, onRetry (error row: "Try again"),
state hover|menu (forced, gallery).
`function DocumentRow({ doc, editable = true, onOpen, onDownload, onRemove, onRetry, state, className, ...rest })`

### DocumentsPopover
**Tier:** Pattern helper
Pattern: DocumentsPopover — popover-organism titled "Documents" with the counter, the rows (newest first),
search from `searchThreshold` (10) documents, No results for “<query>”, max height 360 then scroll.
Props: documents (rows), count (usable documents; default = done rows), editable, onClose, onOpen, onDownload, onRemove, onRetry,
searchThreshold, defaultQuery, width (300), className, style.
`function DocumentsPopover({ documents = [], count, editable = true, onClose, onOpen, onDownload, onRemove, onRetry, searchThreshold = 10, defaultQuery = '', width = 300, className, style })`

### DocumentsContext
**Tier:** Pattern helper
Pattern: DocumentsContext — the left side of the ContextBar: "Cooper’s context", the progress bar (required context,
until 100 %), the documents button ("1 Document" / "N Documents"; hidden at 0; spinner while uploading), the Upload icon-button
(editable only) and the popover 4px above the bar (portalled, fixed). Pass it as ContextBar `left`.
Props: controller (useDocuments()), popoverOffset (px from the bar's left edge, default 12), title (default "Cooper’s context").
`function DocumentsContext({ controller: c, popoverOffset = 12, title = "Cooper’s context", className })`

### DocumentsDropArea
**Tier:** Pattern helper
Pattern: DocumentsDropArea — wraps the content region. While files are dragged over it (editable only) it shows the purple dashed
overlay (kit DropZone = move-and-drop-background / change-position-overlay) and, for in-app drags started with controller.dragSource(file),
node-card Type=Document ghosts at the cursor. Drop = upload. Read-only records ignore drops.
Props: controller, children, className, style.
`function DocumentsDropArea({ controller: c, children, className, style, ...rest })`

### DocumentsFeedback
**Tier:** Pattern helper
Pattern: DocumentsFeedback — top-right stack under the page header (place it inside the screen, which must be position:relative).
Errors = an error ToastNotification (A17, Dec 9: status="error", the icon before the title; was an error Alert floating in the stack); they keep role=alert,
don't auto-dismiss and close on ✕ or on the user's next action.
"Several files, some rejected" adds "See details" (a modal listing each rejected file and why).
Removal = snackbar-organism "Document removed" + Undo through IFS.toast: the one toast timing (rule 14.12: at least
10 s, then until the next command; hover / focus hold it), announced once, and it replaces any other action toast; ✕ dismisses.
Props: controller, top (px from the window top; default = the bottom of the page or Explore header, IFS.floatTop()). C3: one place with the toast stack.
`function DocumentsFeedback({ controller: c, top })`

## patterns-evidence

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/patterns-evidence.jsx

### SourceCard
**Tier:** Component
**In handovers:** placed 53× (Value, Explore) · usual: Property 1=Default (57%)
------------------------------------------------------------------------------------------ 
Figma: source-card (fafdbabda4e12538ef46da239997daad283c2291; IFS DS 1440:5362). The Patterns file instances older copies
of the set: "Property 1=Default" (file + quote + badge, 12:192928), "Variant2" (file + plain text + badge, 12:192934),
"Variant3" (user + quote, 31:74319) and a second "source card" set "State=Default" (label + quote, 31:74840).
One piece of evidence behind a Cooper value: where it came from, what it says, and what it supports.
Props: type file|user (Figma Type) — file: `title` on a Tertiary S button (icon, default system-file; null = label only),
  onOpen opens the source; user: `user` = Avatar props ({ name, initials, type }) + name (Heading/H3/medium).
content quote|text (Figma Content: quote = left rule + inset, text = plain paragraph), children = the excerpt,
badge = label (or { label, icon }) of the claim it supports (badge-atom black S, info colour, system-access-point),
loading (Figma Loading=True skeleton).
date (CD-16, Figma refresh Dec 9): when the source is from, at the end of the head row in soft text (a Date goes through IFS.format.date).
content="image" (CD-17): src + alt (required; the image is the evidence), children = an optional caption under it. A map thumbnail waits
for the phase 2 Explore panels.
`function SourceCard({ type = 'file', title, icon = 'system-file', onOpen, user, content = 'quote', children, badge, date, src, alt, loading, className, ...rest })`

### EvidenceSection
**Tier:** Pattern helper
------------------------------------------------------------------------------------------ 
Figma: the "Slot" blocks of the Evidence chain drawer (Patterns 31:76667 / 31:76673 / 31:76678): a 1px top rule, a
Label/M/medium title (sentence case; Figma: Caption/regular-UPPER) and a list of source cards (8px apart). Titles in Figma: "Why it's flagged", "Decisions",
"Considered but not included". Props: title, items = [SourceCard props + key] or children.
`function EvidenceSection({ title, items, children, className, ...rest })`

### PeerBenchmark
**Tier:** Pattern helper
------------------------------------------------------------------------------------------ 
Figma: Peer benchmark tab of the Evidence chain drawer (Patterns 31:77627; empty 297:76637).
Props: description (Body/M, secondary), summary = [{ label, value }] (key/value rows under "Summary"),
scope = { label, value, legend: [{ label, color }], columns: [{ label, segments: [{ value, color }] }] (top → bottom),
  max (y-axis top, default 100), ticks (default 100…0 by 20), yTitle ('Number of utilities'), xTitle ('Years') },
empty (true → "Peer benchmark isn't available" empty state; no action — nothing the user does fills it),
emptyHeading / emptyBody to override the copy.
`function PeerBenchmark({ description, summary = [], scope, empty, emptyHeading = 'Peer benchmark isn’t available', emptyBody = 'There are too few comparable ideas to compare fairly. Cooper won’t show a benchmark it can’t stand behind.', className, ...rest })`

### EvidenceChainDrawer
**Tier:** Pattern helper
------------------------------------------------------------------------------------------ 
Figma: drawer-organism "Evidence chain" (Patterns 31:76682; same content in modal-organism 297:76633 on the empty-state frames).
The floating drawer that shows the sources and reasoning steps behind one Cooper value (glass box).
Header "Evidence chain" + ✕; content: EvidenceStrength (no title; captions <70% Reject · {value}% Review · >90% Approve),
SegmentedControl M Rationale | Peer benchmark, then the tab:
  Rationale = EvidenceSection list (`rationale` = [{ title, items: [SourceCard props] }]) — never empty;
  Peer benchmark = PeerBenchmark props (`benchmark`; null/{ empty: true} → empty state, tab stays selectable).
Props: open / defaultOpen / onOpenChange (✕ and Esc close), value (confidence %), thresholds,
tab / defaultTab ('rationale') / onTabChange, title, floating (slide-in animation), className, style.
Placement is the screen's job: it floats top-end, one --layout-float-inset in (C4, Nov 23: the page margin, below the header; components.md Evidence rule 2).
`function EvidenceChainDrawer({ open, defaultOpen = true, onOpenChange, value = 87, thresholds = [70, 90], tab, defaultTab = 'rationale', onTabChange, rationale = [], benchmark, title = 'Evidence chain', floating = true, className, style })`

### evidenceZone
**Tier:** Pattern helper
------------------------------------------------------------------------------------------ 
Confidence zones (Figma dev note 31:79279): <70 % Reject, 70–90 % Review, >90 % Approve. Boundaries follow EvidenceStrength
(value < 70 reject, 70 to 90 review, over 90 approve; exactly 90 is Review) so the bar and the behaviour never disagree. Returns { zone, label, autoApply, behaviour } for a value. Thresholds are the EvidenceStrength defaults.
`function evidenceZone(value, thresholds = [70, 90])`

## patterns-nav-bar

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/patterns-nav-bar.jsx

### ExploreHeader
**Tier:** Component
**In handovers:** placed 274× (Explore, Command) · usual: Cooper badge no 63%
`function ExploreHeader(props)`

### HomeRowCard
**Tier:** Component
**In handovers:** placed 164× (Command) · usual: Type secondary 84%
Figma: home-row-card-organism (key c497ce96…; Patterns copy 244:117301). One ranked item on the Home list.
Type=Primary (132 tall at every density: the top item; copper→white gradient stroke, metrics under the text, media on the right) |
Secondary (80 tall at every density: metrics in their own columns). State Default | Hover | Loading | Focus.
Props: type primary|secondary, rank (counter-atom S), title, badge (label → badge-atom White S), description,
metrics [{ value, label }] (show-metric; Figma shows two: CPV and V/C), liveAlert = MapPinDefect props (show-live-alert),
collaboration = Avatar props (show-collaboration), media (node: primary right side, e.g. a map), onOpen (card + arrow button),
openLabel (arrow name, default "Open"), loading, state hover|focus (forced, gallery).
Hover tools (HR-1, Figma Hover variant): on hover and keyboard focus inside the card, the 6-dot drag handle appears beside the rank (with
onMove) and a ⋯ menu (ghost IconButton S, the kit Menu) before the open button (with menu = Menu items, or onMove). Both sit beside the
stretched open button, never inside it.
Reorder (HR-2, WCAG 2.1.1 / 2.5.7; the move model of rule 10.2): onMove(from, to) with 0-based positions; the queue owns the order and
re-renders the list (key the rows by id). Drag the handle (a drop line marks the gap); or focus the handle: Space picks the row up, ↑ / ↓
move it one place (onMove at every step), Space drops it, Esc puts it back (onMove to where it started); or Move up / Move down in ⋯.
Every step is announced (IFS.announce, rule 9.19). index / count give the position and the list length; without them the card counts its
sibling HomeRowCards in the page.
`function HomeRowCard({ type = 'secondary', rank, title, badge, description, metrics = [], liveAlert, collaboration, media, onOpen, openLabel = 'Open', loading, state, onMove, menu, index, count, className, ...rest })`

### SideNavTree
**Tier:** Pattern helper
`function SideNavTree({ tree = [], sections = [], ...rest })`

### NotificationTray
**Tier:** Pattern helper
Pattern helper: the notification tray — built from Drawer + SegmentedControl + NotificationCard (+ RegionState when empty).
Notifications handover (acAfLbn5qy49dNNMouadUR, "Drawer open" 2:111967, dev-notes 1-x, 5-x, 9): the bell in NavBar opens it; one floating
drawer on every stage, so it is one helper, not a per-screen build. Header: the title, "Mark all as read" (Tertiary S) and the filter
(FilterButton). Below: the category tabs (SegmentedControl, full width; owner Dec 10: at the drawer width they scroll sideways when they
don't fit, never wrap or squeeze, and the selected tab scrolls into view). Width --layout-region-panel; fill --color-surface-notification-tray;
layer popover. Updates only (owner Dec 10): the cards carry category tags, no "Action required" or buttons (to-dos live on Home).
Content: the cards, one continuous list, newest first, no Today /
Yesterday labels; a grouped item is one NotificationCard with group; the end line says how far back the list goes.
The bell's dot (owner Dec 10) = new since the tray was last opened: the screen clears NavBar hasNotifications when the tray opens and sets
it again when something new arrives; each card keeps its own unread dot until it is opened, its group expanded, or Mark all as read.
Mark all as read (dev-note 9): no toast, no undo; it reads what is in view (the tab and filters); order, grouping and counts stay; with
nothing unread in view the button is disabled (hasUnread={false}); with no notifications at all it is not shown.
Empty (dev-notes 5-0-19, 5-1-20): pass empty, one line and a link to settings; each category has its own message.
Props: open / defaultOpen / onOpenChange (Esc closes; the bell toggles it), title, tabs ([{ value, label }]), tab / defaultTab / onTabChange,
onMarkAllRead, hasUnread (default true), onFilter, filtersApplied, endText, empty (node), children (the cards), height, inline, className, style,
anchor (the bell: an element or a ref; a click on it is not an outside click, so the bell can toggle the tray).
`function NotificationTray({ open, defaultOpen, onOpenChange, title = 'Notifications', tabs, tab, defaultTab, onTabChange, onMarkAllRead, hasUnread = true, markAllLabel = 'Mark all as read', onFilter, filtersApplied, endText = 'That’s everything from the last 30 days.', empty, children, height, inline, anchor, className, style })`

## patterns-table

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/patterns-table.jsx

### SmartSearch
**Tier:** Component
**In handovers:** placed 418× (Value, Build, Explore, Plan, Command) · usual: Type text 100% · input text 100%
───────────────────────────── smart-search-organism ─────────────────────────────
Figma: smart-search-organism (2145:3758) — the Cooper search bar (Figma placeholder "Ask anything…"; the kit default is "Search", rule 8.46) (shown in older screens as "ai smart search").
Props: type text|voice / defaultType / onTypeChange (Text shows the mic button, Voice shows the keyboard button and listens),
placeholder, value / defaultValue / onChange(value), onSubmit(value) on Enter or suggestion pick, onClear,
suggestions (strings or {label,type,query}; SR-3, Dec 9: the list opens on a click, typing, ↓ or Alt+↓, never when focus arrives by Tab or by code,
rule 14.26), suggestionsTitle, listening (voice: "…" state),
recording (IF-11: the mic is on and words are arriving: keeps the listening look and a trailing "…" after the text; clear stays available; Figma 2145:4545),
disabled, width (default 360, Figma; SR-6, Dec 9: 360 in a page or table toolbar, 248 in the map bar, "100%" inside a panel, drawer or popover), size l (default: --size-control-m, 36 / 32 / 28) | s (--size-control-s, 28 / 24 / 24, padding 8/0/8/8: the explore-header instance),
The focus ring shows on any focus, a click included (SR-5, Dec 9, rule 7.3). The voice / keyboard button is the kit Tertiary S, round, 16 icon (SR-9).
state hover|focus|pressed (gallery only), aria-label, keyshortcut (aria-keyshortcuts on the input; PageHeader and EntityHeader variant="map" pass "/", rule 9.18).
The default search (AI search: keywords or natural language). IFS.Search (search-regular-organism) is the simple keyword search, when the use case needs no AI.
No in-field filter (owner Dec 10, NV-19): the filter button sits beside SmartSearch (the pill holds voice and clear); 5-P1's in-field FilterButton is IFS.Search only.
`function SmartSearch({ type, defaultType = 'text', onTypeChange, placeholder = 'Search', value, defaultValue = '', onChange, onSubmit, onClear, suggestions, suggestionsTitle = 'Suggested questions', listening, recording, disabled, width = 360, size = 'l', state, className, style, 'aria-label': ariaLabel, keyshortcut, ...rest })`

### SearchModal
**Tier:** Component
**In handovers:** placed 13× (Value, Build) · usual: search-modal (100%)
───────────────────────────── search-modal ─────────────────────────────
Figma: search-modal (d983e4df9bce16881c039833e232fa5916931330) — the suggestion list under the smart search.
Props: title (default "Suggested questions"), items = strings or { label, type, query }, activeIndex, onSelect(label, index),
maxHeight (Figma scroll bar 248), inline (static position — gallery), id (listbox id for aria-controls).
`function SearchModal({ title = 'Suggested questions', items = [], activeIndex = -1, onSelect, maxHeight = 248, inline, id, className, style })`

### SearchCard
**Tier:** Component
**In handovers:** only inside other components (61×); don't place on its own
───────────────────────────── search-card ─────────────────────────────
Figma: search-card (205664d0d5dfd2acdd85ee23fe6e02618941b691) — one row of the smart-search suggestion list.
Props: type suggest|user-query (user-query = the typed text in primary + the suggested completion in tertiary),
children = suggestion text, query (user-query: the typed part), active (keyboard highlight = Figma hover), state hover (gallery), onClick.
`function SearchCard({ type = 'suggest', query, children, active, state, className, ...rest })`

### FollowButton
**Tier:** Component
**In handovers:** only inside other components (65×); don't place on its own
───────────────────────────── icon-button-following ─────────────────────────────
Figma: icon-button-following (c0ebbac2a918ba61c650647fc685736391388744) — follow / unfollow a record (ghost S icon button).
Props: following / defaultFollowing / onChange(following), disabled.
An icon toggle (owner Dec 7, as the row pin): off = the outline bookmark, always shown in --color-icon-toggle-off (never darker on row
hover or focus); on = bookmark-filled in the ghost icon colour (.ifs-icon-toggle, button.css).
`function FollowButton({ following, defaultFollowing = false, onChange, label, className, ...rest })`

### ColumnFilter
**Tier:** Pattern helper
Column filter panel — single-select-list-molecule (153:62054) holding chips (832:235895) and, per column kind,
a custom period (DatePicker range), a search field (search-regular-organism) or a From/To range.
Props: title ("Filter"), options [{ value, label }] (chips; "All" is added first and is on when nothing is selected),
value [] / defaultValue / onChange(values), multiple (default true; false = presets, one at a time),
period { value, onChange, placeholder } (custom period; combines with chips by AND; applies on its second click, rule 14.5), search { placeholder } (filters the chips),
range { value: { from, to }, onChange, step, min, max, unit } (numeric columns: never combined with chips; From / To apply on Enter or when
you leave the field, not on every key; owner Dec 8, rule 14.5),
resultCount (said with the filter count, SO-21), maxHeight (default 400: the body scrolls under the fixed header, SO-20),
onClearAll, inline (gallery), width (default 240).
One surface (SO-U5, owner Dec 8): ColumnFilter is FilterPanel's "column" kind (`FilterPanel kind="column"` takes these props). It filters its
own column only (owner Dec 8, round 5: no "More filters" button).
`function ColumnFilter({ title = 'Filter', options = [], value, defaultValue = [], onChange, multiple = true, period, search, range, resultCount, maxHeight = 400, onClearAll, width = 240, inline = true, className, style })`

### FilterPanel
**Tier:** Pattern helper
───────────────────────────── Filter panel ─────────────────────────────
Figma: Filter (Composition 15494:12716, anatomy 15494:12764, Usage 15494:12784, A11y 15494:12829): the filter surface for a
map or a special table that needs filters beyond its columns (rule 14.5: tables filter with their column filters). Same list surface as ColumnFilter.
kind "simple" (instant): options [{ value, label }], value [] / defaultValue / onChange(values), multiple (default true); "All" first, as ColumnFilter.
kind "categories" (instant, SO-17): groups [{ id, label, options, multiple (default true: OR inside the group), defaultValue (single groups,
  e.g. Sort by "Newest": the value the group returns to) }], value { [id]: values[] } / defaultValue / onChange(value). Groups combine as AND;
  an active group (not at its default) gets its own ✕ ("Clear {label}"). The count adds the values picked in multi groups and 1 per changed single group; sort groups never count (FP-2).
kind "fields" (instant, owner Dec 8; was deferred, SO-18): value (the applied filters, an object) / defaultValue / onChange(applied);
  children(values, set(id, value), errors) draws the fields. A pick (select, date, chip) applies at once; a typed value applies on Enter or
  when you leave the field, not on every key. validate(values) → { [id]: message }: an invalid value shows its error and is not applied
  (Enter also moves focus to the first error, rule 14.4). No Apply and no Reset (onReset is no longer called); Clear all is the only reset.
  The count is the number of applied fields that hold a value.
kind "column" (SO-U5, owner Dec 8): the column filter (chips, custom period, search, From / To range): every ColumnFilter prop; IFS.ColumnFilter is this kind.
A group with kind "sort" (FP-2, owner Dec 8; e.g. Sort by) orders the results and never counts as a filter: the count adds filter values only.
Common: title ("Filter"), resultCount (said with the filter count, SO-21), onClearAll, maxHeight (default 400, SO-20), width (default 280), inline.
`function FilterPanel(props) { return props.kind === 'column' ? <ColumnFilter {...props} /> : <FilterPanelBase {...props} />; }`

### CollaborationBadge
**Tier:** Pattern helper
───────────────────────────── Collaboration badge ─────────────────────────────
Collaboration column cell: badge-atom (Color=White, M, show-avatar) that opens the request; a read-only tooltip-organism shows
who asked what and when. Props: label (names the expected action, e.g. "View reply"), avatar = Avatar props,
request = { name, role, time, text, meta } (tooltip content; newest request), count (>1 requests → counter), onOpen.
`function CollaborationBadge({ label, avatar, request, count, onOpen, className })`

### TruncatedText
**Tier:** Pattern helper
Investment-name display (Figma "Name display"). Truncation is display-only; the full name shows in a tooltip whenever it is cut.
Props: children = full text (string), mode end|middle|start|wrap|segment (a table-level, per-tenant setting), className.
`function TruncatedText({ children, mode = 'end', className, tooltip = true })`

### TableToolbar
**Tier:** Pattern helper
───────────────────────────── Table toolbar ─────────────────────────────
The bar above the table (Figma table-card "Frame" row, 40px): filter (SegmentedControl M with counts inside a table card,
or Tabs with counts on library pages), search (SmartSearch), onConfigure → divider + Tertiary S icon-button system-filter-settings
(opens the column settings). Props: filter, search, onConfigure, configureLabel, actions (extra nodes before the divider).
`function TableToolbar({ filter, search, onConfigure, configureLabel = 'Table configuration', actions, className })`

### ColumnSettings
**Tier:** Pattern helper
───────────────────────────── Column settings ─────────────────────────────
Content of the "Columns" drawer (Figma Table configuration): Cooper search for a column by description, "Shown in table"
(drag to reorder, eye to hide — the column hides at once but stays listed), "Suggested by Cooper" (+ adds the column).
Props: columns [{ key, title, hidden }] in table order, onChange(columns), suggestions [{ key, title }], onAdd(suggestion),
searchSuggestions (strings for the Cooper search list), findColumn(query) → Promise|array of suggestions (default: title match).
`function ColumnSettings({ columns = [], onChange, suggestions = [], onAdd, findColumn, className })`

### RecordPreview
**Tier:** Pattern helper
───────────────────────────── Record preview ─────────────────────────────
Preview sidebar for "table with preview" (Figma uses panel-organism): record ID, Details (navigates), ✕ closes.
The table stays fully interactive while it is open; a new preview replaces the current one.
Props: id (record code), onDetails, onClose, children (preview content), width (default 380).
`function RecordPreview({ id, onDetails, onClose, children, width = 'var(--layout-region-panel)', className })`

### DataTable
**Tier:** Pattern helper
Every table behaviour on the Table pattern page, composed around IFS.Table (the kit table is not modified).
Props:
  columns: IFS.Table columns plus
    kind text|date|number — sorting only on date/number columns (Figma rule); text columns get chips, numbers a range.
    filter: 'chips' | 'presets' (date presets + custom period) | 'chips+period' | 'range' | 'search-chips' | false (default: chips for text, range for number, presets for date)
    filterValue(row) → value or array of values for chips; value(row) → number/Date for range/date/sort (default row[key]).
    filterOptions [{ value, label }] (default: values present in the rows — only values that exist are shown), maxChips (default 8).
    name: true marks the name column (pin, drag, folder icon, truncation, rename, preview). truncate end|middle|start|wrap|segment.
  rows / defaultRows / onRowsChange (pins, rank and renames write back), rowKey ('id').
  variant standard|ranked — standard: default order = defaultSort, sort cycles ↓/↑ with no "off"; ranked: manual order + pins,
    sort is a temporary override ↓ → ↑ → off, rows drag to re-rank, pinned rows stay on top.
  defaultSort { key, dir }, filterTabs { variant: 'segmented'|'tabs', items: [{ value, label, match(row) }], defaultValue },
  search { placeholder, suggestions, noResults (suggestion labels), match(row, query), delay } — Cooper search over the rows,
  onOpen(row) (row click), onPreview(row) + previewId (eye button on hover), rowActions(row) → Menu items,
  follow (show icon-button-following in the actions column), onRename(row, name) (double-click the name; must be unique),
  collaboration: handled by columns with render → CollaborationBadge.
  configurable { suggestions: [{ key, title, ...column, value(row) }] } → toolbar settings button + Columns drawer,
  title / collapsible / defaultCollapsed / headerAction (section header of a table card on a page with several tables),
  maxHeight (fixed-height card, default 600 when `fixedHeight`) + Show more / Show less, progressive { pageSize } (single-table pages),
  loading (skeleton rows), toolbarOutside (library pages: tabs + search sit above the card),
  pageTop { title, description, eyebrow, actions } (library pages: render IFS.PageHeader above the card with the table's tab filter and search in it).
  Row selection + batch actions (DD-A5, owner Dec 10; the Carbon / Cloudscape / Polaris pattern), an optional variant, off by default:
    selectable adds a leading checkbox column: the header checkbox selects every row shown (indeterminate while only some are selected);
    each row's checkbox is named "Select {name}". selected (array of row ids) + onSelectionChange(ids), or defaultSelected (uncontrolled).
    With one or more selected, the batch bar takes the toolbar's place at the top of the card: "{n} selected" (said politely when it
    changes), batchActions [{ label, icon, onClick(ids, { clear }), danger, primary }] as kit Buttons S (Secondary; at most one primary:
    true is Primary, rule 14.2; danger ones last, rule 14.9) and Cancel (clears the selection; so does Esc in the bar).
    Selected rows take the selected fill (--color-state-selected, rule 7.1). Ids not in the rows are ignored.
`function DataTable({ columns: colsProp = [], rows, defaultRows = [], onRowsChange, rowKey = 'id', variant = 'standard', defaultSort, filterTabs, search, onOpen, onPreview, previewId, rowActions, follow, onRename, configurable, title, collapsible, defaultCollapsed = false, headerAction, fixedHeight, maxHeight = 600, progressive, loading, toolbarOutside, pageTop, emptyText, selectable, selected: selectedProp, defaultSelected = [], onSelectionChange, batchActions = [], className, style })`

## patterns-trace

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/patterns-trace.jsx

### useIssueReport
**Tier:** Pattern helper
Pattern helper: issue-report state hook — built on React state (no Figma component). Controller for both panels. Issues: [{ id, kind, title, description, gate, solutions: [{ id, title, description,
recommended }], upload, answer, okay, status }]. The card layout follows the data (Figma "the system decides"):
solutions → "Solutions" list; upload / answer → the action buttons; okay → a single **Mark as reviewed** button (acknowledges a non-blocking warning or note; audit run 2 B-09, decided Nov 26).
status = { applied (solution id), answer (text), file (name), uploading, viewed } — any of the first four (or viewed)
resolves the issue. gates = [{ id, label }] for the readiness rows; an issue with `gate` counts against that gate.
Returns state + actions; pass it as `controller` to the components below.
`function useIssueReport({ issues = [], kinds = CONFIDENCE_KINDS, gates = [], defaultKind, uploadDelay = 1200, onResolvedAll } = {})`

### IssueSolution
**Tier:** Pattern helper
------------------------------------------------------------------------------------------ 
Pattern helper: solution / applied / answered row — built from ContentCard, Icon, IconButton. Patterns (30:73116 recommended, 30:73123 plain,
30:76630 applied, 30:78117 answered). M card, 12 padding, radius 8, --color-border-soft stroke. recommended = Cooper's pick:
cooper-system-icon (Insight) + "cooper/Insight/text" gradient title on --color-cooper-background-soft.
Props: title, description, recommended, onSelect (click applies it), onUndo (shows the arrow-back-up icon-button;
Figma "the cancel button appears on hover"), undoLabel, loading (Figma uploading state, 40px; the one skeleton look, L1), state (gallery: hover).
`function IssueSolution({ title, description, recommended, onSelect, onUndo, undoLabel = 'Cancel', loading, state, className, ...rest })`

### IssueListItem
**Tier:** Pattern helper
Pattern helper: "All" list row — built from ContentCard, Counter, Icon. Patterns (30:75771 / 12:177000): counter-atom S with the position,
the issue title (Body/M/regular, --color-text-soft) and a 12px status-success-filled when resolved. Click opens the item.
`function IssueListItem({ number, title, resolved, onClick, state, className, ...rest })`

### IssueAnswerField
**Tier:** Pattern helper
Pattern helper: My-answer input — built from TextField M (State=Typing, ✕ + ✓ on the right). Patterns (30:77533).
Enter or ✓ submits, Esc or ✕ cancels. Props: value / defaultValue / onChange, onSubmit(text), onCancel, placeholder (none by default, rule 8.46; the name is "My answer").
`function IssueAnswerField({ value, defaultValue = '', onChange, onSubmit, onCancel, placeholder, autoFocus = true, className })`

### IssueKindSwitch
**Tier:** Pattern helper
------------------------------------------------------------------------------------------ 
Pattern helper: issue-kind switch — built from SegmentedControl. Segmented control between issue kinds (Figma: segmented-control-organism with counters; M, rule 14.15). Hidden when only one kind has
items (Figma: "when one of the types is completely missing, the segmented control is hidden").
`function IssueKindSwitch({ controller: c, className })`

### IssueNavigator
**Tier:** Pattern helper
Pattern helper: item-by-item walkthrough — built from Pager (progress="resolved"), IssueSolution, IssueListItem, IssueAnswerField, Button. The walkthrough (Figma: pagination-organism + title + card). detail view: pager (n / total, % resolved,
"All", ‹ ›), the issue, then its card; list view ("All"): numbered rows, a click opens that item.
Props: controller (useIssueReport), solutionsLabel / appliedLabel / answeredLabel (captions), accept (file picker).
`function IssueNavigator({ controller: c, accept, className })`

### ConfidenceGates
**Tier:** Pattern helper
------------------------------------------------------------------------------------------ 
Pattern helper: approval-readiness gates — built from ProgressRing, Status (kind readiness), Indicator, Tooltip. "Approval readiness" + one status-readiness-molecule per gate (Figma: content-card top slot, 30:73048). Passed gates read
"Passed"; open ones show an XS indicator per kind, "resolved/total", with the kind as tooltip ("The tooltip appears on hover").
`function ConfidenceGates({ controller: c, label = 'Approval readiness', className })`

### SystemConfidence
**Tier:** Pattern helper
Pattern helper: System Confidence panel — built from Panel, ContentCard, ConfidenceGates, IssueKindSwitch, IssueNavigator. Patterns (30:72985) — the author's right-hand panel on Review screens: approval readiness
(gates) and the open questions / warnings to walk through. Panel (sidebar-organism) holding one content card.
Props: controller, title, expanded / defaultExpanded / onExpandedChange (collapsed → 48px rail with status dot),
onEvidence (round Cooper button), accept (upload types).
`function SystemConfidence({ controller: c, title = 'System confidence', expanded, defaultExpanded = true, onExpandedChange, onEvidence, accept, className, style })`

### TraceReport
**Tier:** Pattern helper
Pattern helper: Trace Report — built from Drawer / Panel, IssueKindSwitch, IssueNavigator, Button. Patterns (12:176606 drawer, 12:176205 sidebar) — appears after a change the system considers
incorrect. type drawer = floating drawer-organism over a canvas (collapse only, never closes); sidebar = Panel (collapse
to rail). onUndo adds the footer "Undo" (Tertiary L) that reverts the change. Closes itself: the parent unmounts it when
controller.allResolved (use useIssueReport onResolvedAll).
Props: controller, type drawer|sidebar, title, expanded / defaultExpanded / onExpandedChange, onUndo, accept, className, style.
`function TraceReport({ controller: c, type = 'drawer', title = 'Trace report', expanded, defaultExpanded = true, onExpandedChange, onUndo, accept, className, style })`

### CONFIDENCE_KINDS
**Tier:** Pattern helper
------------------------------------------------------------------------------------------ 
Default issue kinds. value = issue.kind; indicator = Indicator type in the readiness rows; progress = word after the
percentage in the pager ("resolved" for issues that need a fix, "reviewed" for read-and-acknowledge ones, matching **Mark as reviewed**).
`const CONFIDENCE_KINDS = [ { value: 'question', label: 'Open questions', indicator: 'red', tooltip: 'Errors', progress: 'resolved', dot: 'error' }, { value: 'warning', label: 'Warnings', indicator: 'orange', tooltip: 'Warnings', progress: 'reviewed', dot: 'warning' }, ]; const TRACE_KINDS = [ { value: 'error', label: 'Errors', indicator: 'red', tooltip: 'Errors', progress: 'resolved', dot: 'error' }, { value: 'warning', label: 'Warnings', indicator: 'orange', tooltip: 'Warnings', progress: 'resolved', dot: 'warning' }, { value: 'note', label: 'Notes', indicator: 'gray', tooltip: 'Notes', progress: 'reviewed' }, ];  const isDone = s => !!(s && (s.applied || s.answer || s.file || s.viewed)); `

### TRACE_KINDS
**Tier:** Pattern helper
`const TRACE_KINDS = [ { value: 'error', label: 'Errors', indicator: 'red', tooltip: 'Errors', progress: 'resolved', dot: 'error' }, { value: 'warning', label: 'Warnings', indicator: 'orange', tooltip: 'Warnings', progress: 'resolved', dot: 'warning' }, { value: 'note', label: 'Notes', indicator: 'gray', tooltip: 'Notes', progress: 'reviewed' }, ];  const isDone = s => !!(s && (s.applied || s.answer || s.file || s.viewed));  // Pattern helper: issue-report state hook — built on React state (no Figma component). Controller for both panels. Issues: [{ id, kind, title, description, gate, solutions: [{ id, title, description, // recommended }], upload, answer, okay, status }]. The card layout follows the data (Figma "the system decides"): // solutions → "Solutions" list; upload / answer → the action buttons; okay → a single **Mark as reviewed** button (acknowledges a non-blocking warning or n`

## patterns-widget-builder

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/patterns-widget-builder.jsx

### StatCardsRow
**Tier:** Component
**In handovers:** placed 93× (Build, Command) · usual: Type 1 row 100%
`function StatCardsRow(props)`

### PreviewWidgetCard
**Tier:** Component
**In handovers:** only inside other components (38×); don't place on its own
------------------------------------------------------------------------------------------ 
Figma: preview-widget-card-organism (key c30262b5a98acb4175dc9c5a891d9198ce782de6; Patterns copy 331:492728)
The thumbnail inside a widget card: a 7px sentence-case heading over a skeleton of the chart the widget adds.
Figma draws the skeleton as a raster image; here it is drawn with blank blocks (no data, never focusable).
Props: type strategic-objectives | framework-coverage | portfolio | investment-value, title (heading; defaults per type).
`function PreviewWidgetCard({ type = 'strategic-objectives', title, className, ...rest })`

### WidgetCard
**Tier:** Component
**In handovers:** placed 38× (Build, Value) · usual: Number 1 100%
------------------------------------------------------------------------------------------ 
Figma: widget-card-organism (key 7e67813d92e4e29cec4c7b5b790211a2cdcf1531; Patterns copy 331:492745)
One entry in the Widgets drawer: title, description, "+ Add" (Secondary S) and a preview.
Figma Number=1…4 picks the preview (PreviewWidgetCard type); State=Drag is the card lifted under the cursor.
Props: title, description, preview (PreviewWidgetCard type or a node), previewTitle, addLabel (default "Add"), onAdd,
state default | drag, badge (Badge props; Figma badge-atom, hidden by default), onGrab(event) = pointer-down on the card
(start a drag; the card body is the grab area — Figma shows the grab cursor over the preview).
`function WidgetCard({ title, description, preview = 'strategic-objectives', previewTitle, addLabel = 'Add', onAdd, state, badge, onGrab, className, style, ...rest })`

### ResizeHandle
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
------------------------------------------------------------------------------------------ 
Figma: resize-handle (key 190c6106f062702dcf8eefb3cab150c14bc6d4ed; Patterns copy 413:44028)
"Arrows show only the directions that are still possible" (Figma description).
Props: arrows both | right | left (Figma Both / Right only / Left only), none (no arrows: dragging, or nothing possible).
22×64: a 3px white/500 bar with the arrows centred on it.
`function ResizeHandle({ arrows = 'both', className, style, ...rest })`

### DropIndicator
**Tier:** Component
**In handovers:** placed 4× (Build) · usual: Property 1=Default (100%)
------------------------------------------------------------------------------------------ 
Figma: drop-indicator-atom (key f78ffb9697f561fefbb73cd30090fb5e9adc8501; Patterns copy 413:43575)
The thin purple line that marks where a dragged widget would land: a 4px ring + 1px line (--color-border-accent-purple).
Props: orientation horizontal (between rows → new row; Figma's only variant) | vertical (inside a row → insert; the
pattern notes ask for it — drawn as the same atom turned 90°).
`function DropIndicator({ orientation = 'horizontal', className, style, ...rest })`

### WidgetViewChangePosition
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
------------------------------------------------------------------------------------------ 
Figma: widget-view-change-position (Patterns local component 331:509936)
The compact chip a widget collapses into while its position is being changed (follows the cursor).
Props: title (H4, sentence case, --color-text-softer). The ghost icon-button carries the drag mark.
`function WidgetViewChangePosition({ title, className, ...rest })`

### WidgetFrame
**Tier:** Pattern helper
Pattern: WidgetFrame — the frame every widget on a dashboard / report is drawn in. It is the kit's chart frame
(DataVizCard variant chart: the chart card inset, rule 10.2; its header, Cooper button; on hover ⋮⋮ + "Edit with Cooper") plus the
widget ⋮ menu. Figma draws widgets as content-card-organism (Size M) with this header in its top slot.
Props: title, children (body), state hover | drag | ghost (forced), menu = [{ label, icon, onClick, disabled, items }],
onEditWithCooper, onCooper, grabProps (spread on the ⋮⋮ handle), bare (body has no padding — kit charts bring their own; a single
component child gets `bare` too, so a kit chart drops its own frame and header: DataVizCard bare).
`function WidgetFrame({ title, children, state, menu, onEditWithCooper, onCooper, grabProps, bare, className, style, ...rest })`

### WidgetBoard
**Tier:** Pattern helper
------------------------------------------------------------------------------------------ 
Pattern: WidgetBoard — widgets on a 3-column grid in rows of 1–3, with the Widget Builder rules:
Auto / Fill widths (1/3 · 1/2 · 2/3 · 3/3), same height in a row, resize by edge handles (snap, limits, reflow),
drag & drop by ⋮⋮ (indicator line → drop zone after 300 ms, blocked rows with tooltips, Esc cancels), ⋮ menu
(Move, Resize S/M/L, Share, Remove), toast with Undo. A dashboard is one untitled section; a report has many titled sections.
Props:
  value / defaultValue / onChange(layout) — layout = { sections: [{ id, title, rows: [{ id, items: [widgetId], widths: null | [sixths] }] }] }
  widgets = { [id]: { kind: 'text'|'chart'|'metrics'|'wide', title, render(ctx) → node, bare } }
    render gets { state } and returns the widget body; `bare` = body brings its own padding (kit charts).
    kind 'metrics' renders render() without a frame (a stat-cards block: 3/3, no handle, not draggable).
  editable (Draft; default true: handles, ⋮⋮ and menus). During every drag both show at once: the raised ghost card follows
  the pointer (source faded to 30%) and the "Drop here to place" zone marks the current drop target.
  moveMessage(widget) / removeMessage(widget) → toast title, onRemove(id), external = { id, kind, title, pointer } to drop
  a widget that comes from outside (Widgets drawer), onExternalDrop(id, placed:boolean).
Imperative-free: everything is state; undo restores the previous layout.
`function WidgetBoard({ value, defaultValue, onChange, widgets, editable = true, moveMessage, removeMessage, onRemove, external, onExternalDrop, className, style })`

### WidgetsDrawer
**Tier:** Pattern helper
------------------------------------------------------------------------------------------ 
Pattern: WidgetsDrawer — "Widgets" side drawer: smart search (filters by title/description) + WidgetCard list.
Each card can be added (+ Add) or dragged onto the board (the drawer steps aside while dragging).
Props: open / onOpenChange, items = [{ id, title, description, preview, kind }], onAdd(item), onGrab(item, event),
title (default "Widgets"), description, searching (forced "searching" state, gallery).
`function WidgetsDrawer({ open, onOpenChange, items = [], onAdd, onGrab, title = 'Widgets', description = 'You can add or drag widgets below to your dashboards.', className, style })`

### widgetLayoutEngine
**Tier:** Pattern helper
`function makeEngine(widgets)`

## selection

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/selection.jsx

### Menu
**Tier:** Component
**In handovers:** placed 82× (Build, Value, Command, Explore, Plan) · usual: State=Default (54%)
Figma: single-select-list-molecule (445715ff…, 153:62054) of single-select-list-atom (1e822b07…, 153:61939), Size S (32):
4px padding, radius 4, the level 2 dark glass (--color-surface-elevation-1, black 85; SP6 Nov 30, Q1 Dec 1), the solid level 2 edge --color-border-floating (Q2, Dec 1), --blur-80;
rows Body/M/regular in --color-text at rest, on hover and when picked (3-E4, owner Dec 8); hover = --color-state-menu-hover (Dark white 20, Light the normal hover).
Menu is the one shared list (owner Dec 8): menu buttons open it; Select, MultiSelect and Combobox open the same list look (OptionList above), with the same
option variants (1 line, or 2 lines with a description, the check on the first line: 3-E, 3-E5), group titles (12 bold capitals, 3-E2) and a divider before each new group.
A dropdown of commands anchored to a trigger. Rendered at the end of <body> (Floating), so no scrolling or blurred parent clips it.
Props: items = [{ label, icon, shortcut (Figma show-shortcut), description (Figma description line), danger, disabled, reason (tooltip on
a disabled item), selected (check), prefix (node before the label), items (submenu), keepOpen, onClick(item, event), hidden }
  | { divider: true } | { title: 'Group' } (a list group title: not focusable, a divider is added before every one but the first, 3-E)],
trigger (element; gets aria-haspopup/aria-expanded and the pressed look) or anchor (DOMRect or element, for menus opened elsewhere)
or inline (just the list, in place: galleries and custom popovers),
open / defaultOpen / onOpenChange, onSelect(item), align end|start, position down|up (flips when there is no room),
size s (200, action menus) | l (320 = popover width, items with descriptions), label (accessible name).
more (true or a label): the standard "more actions" trigger, a ghost S IconButton with ⋯ (system-dots-horizont; owner Dec 10, DD-U6: kept,
Figma's ⋮ swaps in the Figma pass).
Item extras: destructive (red, moved last after a divider), copy (a "Copy link" item: shows "Copied" ✓ for 2 s and stays open),
submenu (same as items), href (4-A, Dec 9: the item is a link, for a menu of pages). width (px) only for a one-off fixed width; prefer size.
The one menu of the kit (2.0.3: replaces ActionMenu, CommentMenu, CooperMenu and the comment/thread ⋯ menus).
Keyboard: ↑/↓ move, Home/End, Enter/Space run, → / ← open / close a submenu, Esc closes and refocuses the trigger, a letter moves to the next item
starting with it (typeahead, 3-G).
`function Menu({ items = [], trigger, more, anchor, inline = false, open, defaultOpen = false, onOpenChange, onSelect, align = 'end', position = 'down', size = 's', width, label = 'Menu', className, style })`

### Select
**Tier:** Component
**In handovers:** placed 13× (Explore) · usual: Size m (32) 100%
Figma: single-select-organism (3273:26820) = single-select-atom (789:18085) + single-select-list-molecule (153:62054)
Props: options (strings or {value,label,icon,disabled,description}; description = a 2-line option (3-E, owner Dec 8); {title:'Group'} = a group title, with a divider
added before every one but the first (the shared Menu list, 3-E); {divider:true} draws a separator; {action:true,label,icon,danger,onClick} is a
command row such as "Remove" (danger = red) that runs onClick and closes without selecting), value/defaultValue/onChange(value, option), open/defaultOpen/onOpenChange,
size m|l|xl (field height), variant default|quiet (3-D, owner Dec 8: quiet = the text-style trigger for toolbars and footers, at the M height,
with the open fill while its list is open; size="s" is a deprecated alias for one release), label (m / l: drawn above the field and names it,
with the * when required; xl: prefix; quiet: text, audit final H1),
description (under the field at m / l / xl, linked with aria-describedby; an error message replaces it, and shows on quiet too, with its icon), placeholder (none by default: an empty Select shows nothing, rule 8.46; an example value only),
iconLeft, clearable (Figma show-remove-select, default true), loading, error (a message shown under the field, or true to show the description as
the error: edge, icon and message together, rule 9.3), warning (2-C, Dec 8: a message with the triangle icon; the edge stays), required (rule 14.4: * after the visible label + aria-required),
disabled, readOnly (2-A, Dec 7: the quiet box, no caret, still focusable; also while a form saves), listPosition down|up (Figma "List position"), listTitle (e.g. "Suggested"), listSize s|l, state hover|focus|open (gallery).
`function Select(props) { return <SelectBase {...props} multi={false} />; }`

### MultiSelect
**Tier:** Component
**In handovers:** placed 48× (Plan, Build) · usual: Size m (40) 86%
Figma: multiple-select-organism (3273:33904) = multiple-select-atom (3200:7897) + multiple-select-list-molecule (3273:33695)
Same props as Select; value is an array. 3-F (owner Dec 8): the tags stay inside the field; as many as fit (at most maxTags, default 5), then "+N"
with the hidden names as its tooltip. The quiet variant shows "N selected". List stays open while picking.
Selected on top (2.0.11, SC-16, owner Dec 8): the list opens with the picks first under "Selected" with the count (selectedTitle), then the rest
(under listTitle, or after a divider; the options' own groups kept); the order is a snapshot on open, nothing moves while it is open.
searchable (2.0.11, Figma multiple-combobox-organism 3375:17604, SC-14 to SC-17; owner Dec 8): a search input in the field. The tags show
until you type; the query replaces them while typing and an empty query brings them back (the picks stay); ✕ clears the query first.
The list opens on click or tap, typing, ↓ or Alt+↓, never on Tab (rule 14.26); Space or Enter toggles the active option and the list
stays open; Backspace in an empty search removes the last pick (Undo toast); the result and picked counts are announced.
listTitle defaults to "Suggested", resultsTitle "Results" while typing, emptyTitle, filter(option, query).
`function MultiSelect(props) { return <SelectBase {...props} multi={true} />; }`

### Combobox
**Tier:** Component
**In handovers:** only inside other components (4×); don't place on its own
Figma: signle-combobox-organism (3375:5415). Type to filter.
Props: options, value/defaultValue/onChange(value, option), defaultOpen, defaultQuery, size m|l|xl, label (above at m / l, as Select), description, placeholder (none by default, rule 8.46),
iconLeft, clearable, loading, error, warning (as Select), required (* after the visible label + aria-required, rule 14.4),
disabled, listPosition, listTitle ("Suggested", shown before typing), resultsTitle ("Results", while typing),
emptyTitle / emptyText / suggestions (Figma "No results" state: heading, hint and suggestion chips that fill the query;
emptyTitle defaults to No results for “<query>”, rule 8.51),
filter(option, query), state. While loading and open, the list shows Figma's "Searching..." panel.
`function Combobox({ options = [], value, defaultValue = null, onChange, defaultOpen = false, defaultQuery = null, size = 'm', label, placeholder, iconLeft, clearable = true, loading, error, warning, disabled, required, listPosition = 'down', listTitle = 'Suggested', resultsTitle = 'Results', listSize = 's', emptyTitle, emptyText = 'You might be looking for', suggestions = [], optionsLoading, state, className, style, id, filter = (o, q) => o.label.toLowerCase().includes(q.toLowerCase()), description, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy, onFocus, onBlur, ...rest })`

### SegmentedControl
**Tier:** Component
**In handovers:** placed 511× (Build, Explore, Command, Plan, Value) · usual: Number 2 48% / 4 27% · Size s 100% · type 4 72%
Figma: segmented-control-organism (1387:244501) built from segmented-control-atom (1387:244511)
Props: options = [{ value, label, iconLeft, iconRight, counter, disabled, state }] (strings allowed), value/defaultValue/onChange,
size m (default; outer 40 / 36 / 32: segments at the control height plus a 2px track) | s (only in tight fixed-height bars such as the page and thin header, rule 14.15; outer 32 / 28 / 28: segments at the s height, 24 in Comfortable, decided Nov 26); fullWidth (stretches to its container; segments share the width equally). Arrow keys move the selection (radio group).
iconOnly (2.0.6, D1): each option shows only its icon (o.icon or o.iconLeft, 16) in a square segment; o.label becomes the accessible name
and its IFS.Tooltip (2.0.11, SO-2: was a native title). o.indicator (2.0.11, SO-1; Figma show-indicator) = the 6 px dot for new or updated
content, warning|danger|success|info (true = info), as on Chip; o.indicatorLabel names it for screen readers ("New"). M size: the segments are squares 4 smaller than the control height inside the 2 track, so the control is --size-control-m outside.
Every option needs a name: a visible label, or ariaLabel when it shows only an icon (a console warning says which, audit final H3).
narrowSelect (audit final M10, decided Nov 26): with counts on any option, below 600 (content area, or the window outside AppShell) the
same choice renders as a Select, "Label (count)", because the counted control doesn't fit; default on when an option has a counter.
Pass false where the screen builds its own narrow form. The Select takes the group's aria-label / aria-labelledby; a console warning when
a counted control has neither, because its narrow Select would have no name (audit round 4 H4, WCAG 4.1.2).
`function SegmentedControl({ options = [], value, defaultValue, onChange, size = 'm' /* M by default; headers pass S (rule 14.15, Nov 26) */, fullWidth = false, iconOnly = false, narrowSelect, className, ...rest })`

### Chip
**Tier:** Component
**In handovers:** placed 634× (Value, Explore, Build) · usual: active no 80% · Select false 76%
Figma: chips (832:235895)
Props: children = label, selected/defaultSelected/onChange(selected) (Figma Select=True|False), iconLeft, iconRight (icon names),
indicator warning|danger|success|info (Figma "Show indicator"), counter (Figma show-counter), onRemove (input chips: the ✕, default
system-close; Delete/Backspace also removes; its name is "Remove {label}", SO-5), disabled, state hover|pressed|focus.
kind (C-3, owner Dec 8: chips that behave differently are told apart):
  selection (default): a filter value that toggles on and off (aria-pressed);
  input: a value someone chose (the Global Search type pill, Search scope; applied filters never show as chips, SR-4): the selected fill plus the ✕ (Figma removable chip); it never
    toggles and has no aria-pressed; its only action is remove (the ✕, Delete or Backspace, onRemove);
  suggestion (2.0.11, SO-4; Figma Usage: a suggestion "runs once"): no on state, no aria-pressed, no ✕; it only calls onClick.
A selection chip with onRemove is deprecated (until 3.0): it warns once and behaves as input. Never mix kinds in one group.
`function Chip({ children, kind: kindProp = 'selection', selected, defaultSelected = false, onChange, iconLeft, iconRight, indicator, counter, onRemove: onRemoveProp, disabled, state, className, onClick, onKeyDown, ...rest })`

### ChipRow
**Tier:** Component
---------- ChipRow ----------
A row of chips that stays on one line. By use (B5, owner Dec 9; rule 14.5):
- quick filters people click (the default; Home, Study, the Global Search type chips): the row scrolls sideways (wheel, trackpad, touch,
  Tab to a chip) with a fade on the side that has more; never "+N", so every preset stays one click away and in place.
- fold: chips that show values already set and can only be removed (input chips with ✕, like the MultiSelect values in a field): the chips that
  fit show; the rest go behind a "+N" chip that opens a compact Popover (size="s", "More filters" with the count and ✕, 3-B2) listing them,
  each still removable (not a tooltip: a tooltip cannot hold buttons, WCAG 1.4.13). The "+N" sits outside the clipped row, so its popover is
  never clipped.
Tables filter with their column filters by default; a chip filter row is only for a special table (or a map) that needs filters beyond its
columns (rule 14.5). Never a row of applied filters: those live behind the filter button, which shows the dot (SR-4, owner Dec 9).
Props: children (Chip elements, each with a key), label (accessible name of the group, default "Filters"), fold (the "+N" mode, above),
moreTitle (popover title, default "More filters"), moreLabel(n) (the +N chip's accessible name, default "n more filters").
`function ChipRow({ children, label = 'Filters', fold = false, moreTitle = 'More filters', moreLabel = n => `${n} more filters`, className, style, ...rest })`

### Calendar
**Tier:** Component
**In handovers:** placed 3× (Build, Command) · usual: type calendar 100%
Figma: date-picker-molecule (3406:9510) with date-atom (1440:5201) cells
Props: value/defaultValue/onChange (Date; with range=true {start, end}), month/defaultMonth/onMonthChange (any Date in that month),
today (Date), events ({ 'YYYY-MM-DD': ['danger','warning','info'] }), weekStartsOn (default: the user's locale, IFS.format.weekStart(); 0 = Sunday, 1 = Monday), min/max (Dates).
Keyboard: arrows move a day/week, PageUp/PageDown change month (Shift: a year), Home/End week start/end, Enter/Space select.
Month and year view (2.0.11, SO-9; Figma anatomy item 1): the month title is a button that opens a grid of the 12 months with the year
and previous / next year; picking a month goes back to its days; Esc goes back without a change; the change is announced.
Year grid (owner Dec 8, SO-9): in the month view the year title opens a grid of 12 years in the same panel (no popover on a popover);
the arrows step 12 years; pick a year, then a month, then a day. Keys: arrows (3 columns), PageUp / PageDown 12 years, Home / End, Enter; Esc goes back a level.
disabledDates (owner Dec 8, SO-U1): the days a screen blocks (none by default; the kit never fixes dates such as holidays): an array of Dates or 'YYYY-MM-DD' strings, or a function (date) → true.
Blocked days (and days outside min / max) stay focusable for the arrow keys, look disabled, are named "…, unavailable" and cannot be picked.
`function Calendar({ value, defaultValue = null, onChange, range = false, month, defaultMonth, onMonthChange, today = new Date(), events = {}, weekStartsOn: weekStartProp, min, max, disabledDates, autoFocus, fill, className, ...rest })`

### DatePicker
**Tier:** Component
DatePicker = select trigger (single-select-atom look) + Calendar popup (date-picker-molecule 3406:9510).
Props: value/defaultValue/onChange (Date or {start,end} with range), open/defaultOpen/onOpenChange, size m|l|xl, variant default|quiet (as Select; size="s" a deprecated alias), label (above at m / l, as Select), description, warning (as Select),
placeholder (none by default: an empty DatePicker shows nothing, rule 8.46), required (* after the visible label + aria-required, rule 14.4),
format(date) → string, range, clearable, iconLeft (default system-calendar-date; null hides it), showApply (Figma show-apply-button:
picks stay a draft until the full-width Apply button commits them; off by default: a range commits on its second click, owner Dec 8,
SO-10 reverted; opt in where a screen needs it), applyLabel, error, disabled, listPosition down|up, state,
plus Calendar props (today, events, min, max).
typeable (2.0.11, SO-8; Figma "the date can always be typed"; default true, false on the quiet variant): the field is a text input; a typed
date is read on Enter or when leaving the field (parse(text) → Date | null; default: the locale's numeric order, ISO, or a month name), the
calendar moves to it while typing, and a date it can't read, or one outside min / max, shows the field error. A range is typed as two dates
with "–" between them. Click or type: the calendar opens and focus stays in the field; ↓ (or Alt+↓) moves focus into the calendar.
`function DatePicker({ value, defaultValue = null, onChange, open, defaultOpen = false, onOpenChange, size: sizeProp = 'm', variant, label, placeholder, format = d => IFS.format.date(d), parse = dpParse, range = false, clearable = true, typeable: typeableProp, iconLeft = 'system-calendar-date', showApply: showApplyProp, applyLabel = 'Apply', error, warning, disabled, required, listPosition = 'down', state, today, events, min, max, disabledDates, className, style, id, description, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy, onFocus, onBlur, ...rest })`

### TimePicker
**Tier:** Component
Figma: Time picker (Composition 15497:12972, anatomy 15497:13020, Usage 15497:13040, A11y 15497:13085), 2.0.11 (SO-22).
A typeable field (the select-family field shell, clock icon) whose list suggests round times; any valid time can be typed, a pick is never forced.
Props: value "HH:mm" (24-hour, or null) / defaultValue / onChange(value), label ("Time"), placeholder, size m (default) | l | xl,
step (minutes between suggestions, default 15: :00 :15 :30 :45), min / max ("HH:mm"), hour12 (default: as the locale writes times, rule 8.30),
format(value) (default IFS.format.time; with hour12 set, the locale's time in that clock), clearable, error, warning, disabled, required, description, listPosition, aria-label.
The list: an AM / PM SegmentedControl on top (12-hour locales only; the 24-hour list has no switch), then the suggestions narrowed by what is
typed, with a check on the applied time. Keys: ↓ / ↑ move through the suggestions, Enter picks (or reads the typed time), Esc closes and keeps the typed time (TP-2), a / p switch the period.
The accessible name adds the format (", hh:mm" or ", hh:mm AM or PM"); a time that cannot be read is explained under the field. Not for durations:
use a NumberField with a unit.
`function TimePicker({ value, defaultValue = null, onChange, label = 'Time', placeholder, size = 'm', step = 15, min, max, hour12: hour12Prop, format: formatProp, clearable = true, error, warning, disabled, required, description, listPosition = 'down', state, className, style, id, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy, onFocus, onBlur, ...rest })`

## states

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/states.jsx

### RegionState
**Tier:** Component
**In handovers:** placed 2× (Build) · usual: Size frame 2147228119 100%
Figma: empty-state-organism (3782:18464); renamed RegionState (G6-4, owner Dec 10: it covers every state a region can be in, not only
empty). IFS.EmptyState is a deprecated alias until 3.0. Classes keep ifs-empty until the class-prefix sweep.
Figma has no cause/size variants (one placeholder axis "Size=Frame 2147228119" + six booleans); the canvas notes define
the causes and two sizes, so they are props here. Each cause sets the defaults Figma draws for it; any part can be overridden.
Props: cause first-run|empty-container|all-done|error|no-access|no-results-similar|no-results|loading (notes' "When" column),
size section|full (Section = inside a card/panel, hugs; Full = page/main region, fills and centres),
heading (required; with cause="loading" it is the loading text, default "Loading…"), body, icon (media icon name; null hides media = show-media-icon), tone neutral|success|warning,
suggestions (array of labels → chips = show-suggestion-chips), onSuggestion(label),
primaryAction / secondaryAction = { label, icon, onClick, type } (show-primary-button / show-tertiary-button; secondary is Tertiary).
cause="loading" (G6-4, Dec 10; was the stacked Spinner, empty-state-spinner-molecule 3782:24081): the disc with the loader ring and
the text below, no buttons, announced politely; announce={false} drops the live role inside a region that already announces (Skeleton loading).
`function RegionState({ cause = 'first-run', size = 'section', heading, body, icon, tone, suggestions, onSuggestion, primaryAction, secondaryAction, announce = true, className, ...rest })`

### EmptyState
**Tier:** Component
EmptyState: the old name of RegionState (owner Dec 10, G6-4), deprecated until 3.0 (warns once): use RegionState.
`function EmptyState(props)`

### Spinner
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
The loader ring (system-loader): eight still lines, one at a time grows outward (rule 7.2). The building block of InlineLoading,
RegionState cause="loading" and Button loading.
Props: ring (G6-4, Dec 10: the bare ring only, aria-hidden; size 12 | 16 | 24, default 16).
Without ring, Spinner keeps its old output for the callers that use it (the 40 disc + ring + text below, polite): that stacked look is
RegionState cause="loading" now; use that in new screens. text (default "Loading…", the ellipsis character, rule 8.23), showText,
announce=false (no live role of its own inside a region that already announces; rule 9.9).
`function Spinner({ ring, size = 16, text = 'Loading…', showText = true, announce = true, className, ...rest })`

### InlineLoading
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: empty-state-loading-more-molecule (3782:24082); renamed InlineLoading (G6-4, owner Dec 10). A small loader and text in a line:
the end of a list that is appending items ("Loading more…"), a panel row, saving ("Saving…"). Polite.
Props: children = the text (default "Loading…"). IFS.LoadingMore is a deprecated alias until 3.0 (its default text stays "Loading more…").
`function InlineLoading({ children = 'Loading…', className, ...rest })`

### LoadingMore
**Tier:** Component
LoadingMore: the old name of InlineLoading (owner Dec 10, G6-4), deprecated until 3.0 (warns once): use InlineLoading.
`function LoadingMore({ children = 'Loading more…', ...props })`

### Skeleton
**Tier:** Component
Skeleton (G6-5, owner Dec 10: one component; LoadingRegion folded in). Not a Figma component. Content States › Skeleton defines
skeletons as blank shapes built inside the component that owns the async data (stat card, content card, table cells already have
Figma Loading variants: use those).
One skeleton look (L1, Nov 24): static shapes on the skeleton fill (--color-background-skeleton, which reads --color-background-neutral-soft
in both themes, G6-5) with a slow pulse (.ifs-sk); every Loading variant uses the same.
Alone: a shape. Props: width, height, shape bar|circle|block|field. Always aria-hidden, never focusable, never contains text.
shape="field" (2.0.11, IF-19; Figma Form card "loading shows skeletons in place of the fields"): a label bar over a box at the field
height; size l (default) | m picks the box height (--size-control-l / -m); width = the field width.
Wrapped around content (rule 7.2: skeletons only in the component that owns the data; rule 8.23): pass `loading` and the loaded content
as children. Props: loading, skeleton (node shown while loading — a Loading variant or Skeleton shapes; omit for an unknown shape →
RegionState cause="loading"), delay (ms before the skeleton shows; fast loads never flash, default 300), minDuration (ms it stays once
shown, default 300), label (announced "Loading <label>" / "Loaded"), children = loaded content (or the region state — decided by the
caller after loading).
Which indicator, when (L2, rule 8.23): under 300 ms nothing · 300 ms–10 s with a known layout → skeleton, kept at least 300 ms ·
unknown shape → RegionState cause="loading" (an action → Button loading) · over 10 s → determinate progress saying what and how far,
Cancel where possible, the page stays usable · appending to a list → InlineLoading.
`function Skeleton({ loading, children, width = '100%', height = 16, shape = 'bar', size = 'l', className, style, ...rest })`

### LoadingRegion
**Tier:** Component
LoadingRegion: the old name of Skeleton wrapped around content (owner Dec 10, G6-5), deprecated until 3.0 (warns once): use
<Skeleton loading={…} skeleton={…}>content</Skeleton>.
`function LoadingRegion({ loading, ...props })`

### FtaButton
**Tier:** Component
**In handovers:** placed 239× (Explore, Value, Command) · usual: Stroke true 100% · style no 100%
Figma: FTA button (67:4758) — the Cooper FAB.
Props: stroke (Figma Stroke: true = 48px glass ring for non-black surfaces; false = bare 32px sphere for black footers/bottom sheets),
indicator (Show indicator), label (tooltip + accessible name; default "Ask Cooper", owner Dec 10 (W-1): the button names its action, the assistant stays "Cooper"; was "Cooper"; Figma tooltip "{label}" with a hotkey), hotkey (default IFS.cooperHotkey: Ctrl+. or
⌘. by platform, Nov 25; Figma's "/" moved to search, rule 9.18), state hover|pressed|focus (gallery),
disabled, onClick. The FAB hides while Cooper chat is open (one entry point).
AC-10 (Figma refresh Dec 9): with `indicator` the accessible name adds ", new insight" (the dot alone is not read); the tooltip stays plain.
tooltipColor: "grey" on a black surface (FB-8; the bar's orb passes it).
`function FtaButton({ stroke = true, indicator = true, label = 'Ask Cooper' /* owner Dec 10 (W-1) */, hotkey = IFS.cooperHotkey, tooltip = true, tooltipColor, state, className, ...rest })`

### PromptButton
**Tier:** Component
**In handovers:** placed 53× (Value) · usual: size m 75%
Figma: prompt-button (67:2937) — quick Cooper prompt next to the FAB.
Props: size l|m, children = Prompt label, state hover|pressed|focus (gallery), disabled, onClick.
AC-A1 (owner Dec 10, 10-C A): the label behaves as Button's (1-B4): the rest colour on hover, --color-text-soft while pressed (states.css).
`function PromptButton({ size = 'm', state, children, className, ...rest })`

### CooperChip
**Tier:** Component
**In handovers:** placed 41× (Build) · usual: State=Hover (98%)
Figma: cooper-chip-atom (3501:23480) — in-context marker where Cooper has a recommendation; click opens it.
Props: children (default "1 recommendation"), selected/defaultSelected/onChange (Figma State=Selected while its recommendation is open),
disabled, state hover|focus (gallery), onClick.
`function CooperChip({ children = '1 recommendation', selected, defaultSelected = false, onChange, state, className, onClick, ...rest })`

### ZoomSlider
**Tier:** Component
zoom-slider-atom (3275:483), used in the Explore bottom sheet. value 0–100 (Figma "%"), keyboard ←/→.
`function ZoomSlider({ value, defaultValue = 20, onChange, label = 'Zoom', className })`

### ContextBar
**Tier:** Component
**In handovers:** placed 2,128× (Value, Build, Plan, Command, Explore) · usual: In progress true 97%
Figma: value-bottom-sheet-organism (789:37502); renamed ContextBar (owner Dec 9, 4-E; was BottomSheet).
One entity's context documents at the bottom of the content area (Cooper's context, N Documents, upload), 40 tall, full width,
in AppShell's `bottom` slot, on every page inside one entity (rule 14.18). The orb and prompts sit in it only so the two don't clash.
Pages with no entity (PageHeader pages: Home, libraries, lists) have no bar: the orb and prompts float at the bottom end (AppShell `cooper`, 4-E2).
Props: prompts (labels → PromptButton M), onPrompt(label), showPrompts (default true), showCooper (default true), onCooper (FAB click),
cooperIndicator (FAB Show indicator; Figma bars turn it off), inProgress (shows the coverage bar), coverage 0–100, cooperContext (default true),
documents = { label, icon, onClick } (tertiary M), onUpload (omit on an Active framework = read-only), left (replaces the whole left side,
e.g. DocumentsContext). type: "documents" (default; "value" is the old name and still works); "base" is deprecated until 3.0 (warns once:
pages with no entity float the orb instead); "explore" is deprecated until 3.0 (warns once: use MapBar).
Narrow widths (e.g. 600px): the left side shrinks first (the coverage bar), then the prompts hide; the FAB and buttons never get cut.
`function ContextBar({ type = 'documents', prompts = [], onPrompt, showPrompts = true, showCooper = true, onCooper, cooperIndicator = false, inProgress = false, coverage = 0, cooperContext = true, documents, onUpload, left, className, ...rest })`

### MapBar
**Tier:** Component
Figma: explore-bottom-sheet (72:4676); its own part MapBar (owner Dec 9, B2; was BottomSheet / ContextBar type="explore").
The Explore / Study map bar: map fields, zoom, last sync, map tools, and the orb. It reuses the bar shell.
Props: fields [{ key, label, options, value, zoom }], values / onFieldChange(key, value), zoom / defaultZoom / onZoomChange, lastSync,
tools [{ icon, label, onClick }] (ghost S icon buttons), left (replaces the whole left side), prompts / onPrompt / showPrompts / showCooper /
onCooper / cooperIndicator as ContextBar. Narrow: the map fields scroll sideways, then the prompts hide; the FAB and map tools never get cut.
`function MapBar({ fields = DEFAULT_MAP_FIELDS, values, onFieldChange, zoom, defaultZoom = 20, onZoomChange, lastSync, tools = DEFAULT_MAP_TOOLS, prompts = [], onPrompt, showPrompts = true, showCooper = true, onCooper, cooperIndicator = false, left, className, ...rest })`

### BottomSheet
**Tier:** Component
BottomSheet: the old name of ContextBar (owner Dec 9, 4-E), deprecated until 3.0 (warns once). type explore → MapBar, base → the
deprecated base bar, documents / value → ContextBar.
`function BottomSheet({ type = 'base', ...props })`

### CooperFloat
**Tier:** Component
4-E2 (owner Dec 9): on a page with no entity the orb and prompts float at the bottom end (PromptButton M + FtaButton), no bar.
AppShell renders it from its `cooper` prop and gives the content bottom padding so nothing hides under it.
`function CooperFloat({ prompts = [], onPrompt, showPrompts = true, onCooper, cooperIndicator = false, className })`

## surfaces

Examples (read before using any component below — shows the data shapes props expect): https://shinyc01.github.io/catalyst-design-system-2/src/gallery/surfaces.jsx

### Tooltip
**Tier:** Component
**In handovers:** placed 122× (Value, Explore, Build, Plan, Command) · usual: Color black 67% · Type bottom 69% · Arrow center 60%
Figma: tooltip-organism (67:6151)
Props: content (Figma Label / Content slot), hotkey (hotkey-atom text, e.g. "⌘/"; absent = show-hotkey off),
color black|grey ("grey (for black bg)"), type bottom|top|left|right = side the ARROW is on
(bottom → bubble sits above the trigger, the default), arrow left|center|right (top/bottom only).
Wraps one trigger child; shows after the 300ms pointer wait (M3) and at once on keyboard focus. Rule 14.11 (UI tooltip, WCAG 1.4.13,
Nov 26): hoverable (the pointer can move from the trigger onto the bubble and rest there), a short grace before it closes
(--motion-duration-100, so the 4 px gap between trigger and bubble doesn't close it), and Esc closes it from anywhere while it is shown
(a document listener; focus and pointer stay where they are). Closing itself is instant (no fade).
open/onOpenChange to control. `inline` renders the bubble alone (gallery).
Anchored mode (2.0.11, Figma spec check SC-1 / SC-2 / SC-7 / IF-4): pass `anchor` (an element, a ref or a function that returns the element)
and no children: nothing is wrapped, and the bubble renders at the end of <body>, fixed to the anchor, so a scrolling or clipped parent
(a select list, the tags in a field) never cuts it. It listens to the anchor's own hover (the same 300 wait and 100 grace, and the bubble is
hoverable); `active` shows it at once while true (keyboard focus on a field, the keyboard-active option); `when(el)` is checked at show
time (IFS.isTruncated for a cut-off value). Default side (owner Dec 10, FB-U1): above the anchor (type "bottom", arrow at the start), below
it when there is no room; pass type="top" for below (a screen picks another side when the bubble would cover what people need to read).
beside (SC-2, owner Dec 8): an element (or a function that returns it), such as the select list: the bubble sits beside it on its end
side, level with the anchor, so it covers no other rows; with no room there it falls back to below / above. onBubbleHover(bool) tells a
host that tracks hover itself (listen={false}) when the pointer is on the bubble, so the bubble stays hoverable (WCAG 1.4.13).
FB-6 (Figma refresh Dec 9): while shown, the anchored bubble adds its id to the anchor's aria-describedby (removed when it hides), except
when its text is the anchor's accessible name already; describe={false} turns this off (IconButton: the tooltip is its label).
`function Tooltip(props)`

### InlineNotification
**Tier:** Component
Figma: alert-organism (1440:5440); renamed InlineNotification (A17, owner Dec 9: "Alert" wasn't clear). IFS.Alert is a deprecated alias until 3.0.
A message about this region that needs your attention while you view it (rule 14.12); it sits inline at the full width of its region.
Props: type info|warning|error (info added Dec 9; success = Figma variant only, screens never use it, rule 14.12), title, children = Body text,
the status icon (16) ALWAYS shows (owner Dec 10, 6-A: error and warning must not differ by colour alone, WCAG 1.4.1); showIcon is
deprecated until 3.0 (accepted and ignored), action = button label (Secondary S, owner Dec 10: never Primary, rule 14.2; absent = show-button off), onAction, onClose (shows the close
icon-button; Figma show-close-icon), closable=false to hide it. Look K (J's tint and faint line + a soft glow outside) and the aligned layout (owner Dec 10); the status icon is 16 (owner Dec 10: 12
looked too small). The classes stay .ifs-alert*.
`function InlineNotification({ type: t = 'error', title, children, showIcon /* deprecated (owner Dec 10, 6-A): ignored, the icon always shows */, action, onAction, onClose, closable = true, className, ...rest })`

### Alert
**Tier:** Component
**In handovers:** placed 6× (Explore, Value) · usual: Type success 83%
Alert: the old name of InlineNotification (owner Dec 9, A17), deprecated until 3.0 (warns once): use InlineNotification.
`function Alert(props)`

### ToastNotification
**Tier:** Component
**In handovers:** placed 59× (Build, Value, Command, Explore) · usual: Property 1=primary (69%)
Figma: snackbar-organism (3795:29459); renamed ToastNotification (owner Dec 10). IFS.Snackbar is a deprecated alias until 3.0.
The toast notification (A17, owner Dec 9): the result of your own action (a title, e.g. "Optimization completed", an optional action
such as Undo) or something done elsewhere or by someone else (avatar + title; when it closes by itself it stays in the tray as a NotificationCard).
Props: title (Label/M/medium; no place or time), avatar = Avatar props (someone else's event; size m, 32),
status warning|error (the status icon, 16, before the text; default none, no bar or glow: option A, muted),
secondaryAction / primaryAction = { label, onClick } (both Secondary S since Dec 10: a notification never adds a Primary, rule 14.2;
add iconLeft, e.g. Undo → 'arrow-back-up'),
onClose (the close icon-button, "Dismiss"; showClose=false hides it). children = one body line, only when it helps (owner Dec 10: e.g. why an upload was refused; was title only); it starts under the title.
Use IFS.toast({...same props, duration}) to show one top-end (timing: rule 14.12). The ToastNotification has no live role of its own (G5): the
message reaches screen readers through IFS.announce (the always-present live regions, rule 9.19), so it is never read twice or missed.
`function ToastNotification({ title, children, avatar, status: s, secondaryAction, primaryAction, onClose, showClose = true, className, ...rest })`

### Snackbar
**Tier:** Component
Snackbar: the old name of ToastNotification (owner Dec 10), deprecated until 3.0 (warns once): use ToastNotification.
`function Snackbar(props)`

### toast
**Tier:** Component
toast({ title, description, primaryAction, secondaryAction, duration, announce }) → id. announce = the text read to screen readers
(default: the title and description's text). toast.dismiss(id). toast.command() = a command the page
made outside the DOM events the kit listens to (e.g. a client-side route change). The message is announced politely (IFS.announce).
`function surfToast(opts)`

### useToast
**Tier:** Component
Hook form: const show = useToast(); show({ title: 'Saved' })
`function useToast() { return surfToast; }`

### useToastTiming
**Tier:** Component
The one toast timing (rule 14.12), for IFS.toast and any pattern that shows its own ToastNotification (Documents feedback):
useToastTiming({ action, duration, onClose }) → handlers to spread on the toast's wrapper (hover / focus hold it).
restart (FB-12): a changing value starts the timer again from the full time (IFS.toast with the same title and text as one showing).
`function useToastTiming({ action, duration, onClose, order, restart, stay })`

### useSnackbar
**Tier:** Component
useSnackbar: the old name of useToast, kept as an alias.
`function useSnackbar() { return useToast(); }`

### useSnackbarTiming
**Tier:** Component
useSnackbarTiming: the old name of useToastTiming, kept as an alias.
`function useSnackbarTiming(opts) { return useToastTiming(opts); }`

### Overlay
**Tier:** Component
**In handovers:** placed 197× (Value, Build, Plan, Explore, Command) · usual: Type base 98%
Figma: overlay-background (338:21403)
One overlay (SF-7, owner Dec 9): --color-overlay-screen, no blur. Props: type strong | base (kept until 3.0; both draw the same), onClick, inline (absolute, not fixed).
`function Overlay({ type = 'strong', inline, className, ...rest })`

### Modal
**Tier:** Component
**In handovers:** placed 93× (Build, Explore, Plan) · usual: Color modal 100%
Figma: modal-organism (4169:208596)
Props: open / defaultOpen / onOpenChange, title (Header Slot), children (Content slot),
secondaryAction / primaryAction = { label, onClick, disabled, disabledReason (AC-U6, rule 9.10), iconLeft } (Secondary L + Primary L, 5-A owner Dec 9; split footer),
footer (custom footer node, replaces the two buttons), dismissible=false hides ✕ and blocks Esc/overlay close,
overlay strong|base (the one overlay; both draw the same) | none, size s|m|l (5-B, owner Dec 9, by task; rule 3.17): s 400 (default; a confirmation or one decision, at most 1–2 fields),
m 600 (a form with several fields), l 880 (wide content: a table, a compare view); every size caps at the viewport minus the page margin.
width: deprecated until 3.0 (warns once; use size). inline (renders the card in place without overlay — gallery).
`function Modal({ open, defaultOpen, onOpenChange, title, children, secondaryAction, primaryAction, footer, dismissible = true, overlay = 'strong', size = 's', width, inline, className, style })`

### Drawer
**Tier:** Component
**In handovers:** placed 1× (Build) · usual: Expanded true 100%
Figma: drawer-organism (4394:21241)
Props: open / defaultOpen / onOpenChange, title (Header slot), expanded / defaultExpanded=true / onExpandedChange
(Figma Expanded; False = header only), collapsible (show the diagonal collapse/expand button),
showClose (show-button-close), tabs (node, show-tabs), subtitle + segmented (node, show-subtitle /
show-segmented-control), children (Content slot), side right|left, overlay none|strong|base,
height, inline (renders in place — gallery). Esc closes.
dismissible (default true; SF-5, rule 14.14 "blocking"): false hides ✕ and collapse, and Esc and the overlay click do nothing, until the
screen closes it (open=false) when the task is done.
Three states (SF-U1, owner Dec 9; the same logic as the Cooper chat, orb → small → large): folded (expanded=false: header only), small
(today's width, --layout-region-panel 380) and large (the large panel width, --layout-region-panel-l 600). size / defaultSize small|large /
onSizeChange; resizable (default true) shows the second header button that switches small ↔ large.
actions (node): header controls before the drawer's own buttons, as on Panel (e.g. the notification tray's "Mark all as read" + filter).
`function Drawer({ open, defaultOpen, onOpenChange, title, expanded, defaultExpanded = true, onExpandedChange, collapsible = true, showClose = true, dismissible = true, size, defaultSize = 'small', onSizeChange, resizable = true, tabs, subtitle, segmented, actions, children, side = 'right', overlay = 'none', height, inline, className, style })`

### Panel
**Tier:** Component
**In handovers:** no handover screen uses it yet (may be newer than the handovers)
Figma: panel-organism (4305:365421); collapsed rail = sidebar-organism View=Collapsed as the pattern screens draw it.
Props: title, actions (node, header right, before the buttons), expanded / defaultExpanded=true / onExpandedChange
(Figma Expanded: 380px ↔ 48px rail holding only the ←| expand button), dot error|warning (status dot on the rail's button:
red = errors / open questions, orange = warnings only), showEvidence (show-evidence-chain, circle Tertiary S icon-button),
onEvidence, onClose (shows ✕ instead of the collapse toggle; the panel then never collapses), collapsible (default true: every panel can fold;
false only when a screen is specifically asked to stay open: no toggle, always open; rule 3.18, Nov 20), full (fills the content area),
children (Content slot). Lives in the page layout: no scrim, no focus trap.
Name (SF-3): the open panel's region is named by its title (aria-labelledby on the h2), a string or a node; the rail by aria-label.
`function Panel({ title, actions, expanded, defaultExpanded = true, onExpandedChange, dot, showEvidence = true, onEvidence, onClose, collapsible = true, full, children, className, style })`

### Popover
**Tier:** Component
**In handovers:** placed 16× (Build, Command) · usual: State=Default (100%)
Figma: popover-organism (4394:56471)
Props: trigger (element; click toggles), open / defaultOpen / onOpenChange, align start|end,
title (Title slot; absent = show-title off), count (counter-atom), showClose,
search (show-search: true or placeholder string), searchValue / onSearchChange(value) to control it (onSearch = alias),
the field is the kit Search (5-P1, Dec 9: ✕ once it has text, Esc clears), onFilter (show-filter: the in-field FilterButton; filtersApplied = its dot),
children (Content slot), width, inline (renders the card alone — gallery). Esc / outside click / ✕ close.
Name (SF-4): role="dialog" is named by the title (aria-labelledby, a string or a node); with no title, by the trigger. An inline popover
with no title takes aria-label / aria-labelledby from the screen.
size m (default) | s: the compact popover for small pick lists (3-B compact popover, owner Dec 8): 280 wide, a compact header (title Label/M in
text soft, a 16 counter, no divider) and tighter content; the title stays optional. ChipRow's "+N" uses it.
`function Popover({ trigger, open, defaultOpen, onOpenChange, align = 'start', size = 'm', title, count, showClose = true, search, searchValue, onSearchChange, onSearch, onFilter, filtersApplied, children, width, inline, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledby, className, style })`

### FloatingBar
**Tier:** Component
**In handovers:** placed 121× (Explore) · usual: floating bar (100%)
Figma: floating-bar-organism (7405:22521)
Props: category (type label, e.g. "Folder"), categoryIcon (default "chat-folder"), item (name or "3 items selected"),
badge (node next to the item, e.g. an indicator), secondaryAction / primaryAction = { label, onClick }
(Secondary M + Primary M, SF-U3) or actions (node), onClose (✕ and Escape — clears the selection),
open (default true), inline (in place instead of fixed top-centre — gallery).
Keyboard (SF-2, the ARIA toolbar pattern, as ToolGroup): one tab stop; ← / → (mirrored in RTL) and Home / End move across its buttons and ✕.
Announced (SF-1, rule 9.19): when the bar appears, or its item text changes while it is open, the item text is said once, politely
(IFS.announce); other re-renders say nothing. An inline bar (gallery) is not announced.
`function FloatingBar({ category, categoryIcon = 'chat-folder', item, badge, secondaryAction, primaryAction, actions, onClose, open = true, inline, className, style })`

