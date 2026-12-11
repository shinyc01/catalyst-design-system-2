# Catalyst Design System 2.0.17 — components and patterns

The catalogue: which component to use for what, then how the patterns work. Rules live in [rules.md](rules.md) and are referenced by number, not repeated. Full props: [`dist/api.md`](../dist/api.md). Figma keys, node ids, variant axes and review items: [figma.json](figma.json).

How to read an entry: `### <Figma set name> · <kit component>` (no kit name = a building block inside another component, or not built). **Use** / **Don't** / **Notes** follow. Organisms are what screens place; atoms and molecules are their parts, placed directly only when no organism covers the need. Sets with no Figma canvas guidance (their entries are inferred) are listed in [figma.json](figma.json) → `libraryIssues`. Sizes are Spacious / Comfortable / Compact; what density changes and never changes: rule 3.11 (heights on the ladder, rule 3.5; shape, rule 4.1; tokens by their new names, rule 11.6).

## Pick the right component

| Need | Use | Not |
|---|---|---|
| An action on this screen | `Button` (types: rule 14.2) | a link |
| A move to another page (open an object, go to a screen, an action done on another page) | `LinkButton` (rule 14.1; 1-L1, owner Dec 7) | `Button`, `Button href` (deprecated) |
| An action where a label won't fit | `IconButton` + tooltip | `Button` without label |
| 2–4 directional actions on a canvas node | `CircularMenu` | a menu |
| Open Cooper | `FtaButton`; quick prompts `PromptButton` | — |
| Single-line / multi-line text | `TextField` / `TextArea` | — |
| An amount or a count | `NumberField` (2-B, Dec 8) | `TextField` |
| Phone number | `PhoneField` | `TextField` |
| Search (default: tables, libraries, pages) | `SmartSearch` (AI search: keywords or natural language) | — |
| Simple keyword search, when the use case needs no AI (column filters, small lists) | `Search` | — |
| A form on a page (sign-in too) | a title and fields on a `ContentCard` (FormCard retired, 2-F, Dec 8) | `Modal` (blocking task) |
| One of 2–5 options, all visible | `SegmentedControl` | `Tabs` (peer views of a page) |
| One of many options | `Select`; typeable or long → `Combobox` | `SegmentedControl` |
| Several options | `MultiSelect`; typeable or long → multiple combobox | a `Checkbox` list |
| A few labelled options in a form, any number | `CheckboxGroup` (3-A, Dec 8) | `MultiSelect` (long lists) |
| Immediate on/off setting | `Switch` | `Checkbox` (selecting items) |
| One of a few labelled options in a form | `Radio` / `RadioGroup` | `SegmentedControl` |
| Value on a scale or range | `Slider` | `TextField` |
| Date or range | `DatePicker` / `Calendar` | `TextField` |
| Time of day | `TimePicker` (2.0.11) | `NumberField` with a unit (durations) |
| Filter choice, chosen value or suggestion, clickable (never applied filters, SR-4) | `Chip` | `Badge` (read-only) |
| A row of quick-filter chips (only where a table or map needs filters beyond its column filters, rule 14.5) | `ChipRow` (one line: quick filters scroll with a fade; removable set values `fold` into "+N", B5) | chips that wrap and push the content down; a row of applied-filter chips (they live behind the filter button, SR-4) |
| Read-only category (Badge) or status (Indicator, Status) | `Badge`, `Indicator` | `Chip` |
| Status that matters (risk, health) | `Status kind="risk"` | `Indicator` with no text (dot only) |
| Readiness / completion gate | `Status kind="readiness"` | `Status kind="risk"` |
| Stages (L1) / a stage's sections or one entity's own pages (L2, rule 14.19) | `NavBar` / `SideNav` | `Tabs` |
| Peer views in a page; table filter on a library page | `Tabs` | `SegmentedControl` |
| Where an item is in its lifecycle | `StageProgress` (non-interactive; was `Stepper`) | `Tabs`, `ProgressBar` |
| Go up a level | `EntityHeader onBack` + `backLabel` "Back to {parent}" (rule 14.1) | `Breadcrumb` |
| A whole trail, only where a screen truly needs it | `Breadcrumb` | — |
| Step through items one at a time | `Pager` | table pagination |
| Short hint on hover / focus | `Tooltip` | `Popover` (interactive) |
| Info / warning / error about this region, while you view it | `InlineNotification` (was `Alert`) | `ToastNotification` (the result of the user's own action, Undo) |
| News the user didn't cause (approved, finished) | Notification (`NotificationCard` in the tray) + a live `ToastNotification` with the person's avatar | a success `InlineNotification` (rule 14.12) |
| Blocking task | `Modal` | `Drawer` |
| Larger on-demand task, same view | `Drawer` | `Panel` (always on) |
| Always-on side context | `Panel` | `Drawer` |
| Small anchored list, picker or mini-form | `Popover` (small pick lists: `size="s"`); commands `Menu` | `Tooltip`, `Drawer` |
| A group of tools on a map or canvas (pick one, or actions) | `ToolGroup` | `SegmentedControl` (switching a view) |
| Actions on a map selection | `FloatingBar` | page header actions |
| Any content card | `ContentCard` (M main, S nested) | legacy card sets |
| One key metric | `StatCard` (`cards` for a row of them) | `ContentCard` |
| Records | `DataTable` (static: `Table`) | card lists |
| Nothing to show | `RegionState` | a blank region, an inline notification |
| Loading | `Skeleton loading` in the owning component; `RegionState cause="loading"` for an unknown shape; `InlineLoading` at the end of a list or for saving | — |
| Chart on a dashboard | `DataVizCard` + a core chart | legacy named charts |
| Layout spacing in a screen | `Stack`, `Inline` | hand-written flex + gap |
| Comment on a canvas object | `CommentPin` → `CommentThread` | `Tooltip` |

## Action

Family note: `button` and `icon-button` have no atom/molecule split. `circular-button-molecule` is part of `circular-button-organism` (`CircularMenu`; folded Dec 7, owner). **Icon button presets** (owner Dec 7: the name for the ready-made icon buttons; kit code names unchanged): `NotificationButton`, `CommentButton`, `FilterButton`, `ArrowButton` (with an indicator dot), `FollowButton` (DataTable) and `EvidenceButton` (Evidence chain). They take the IconButton looks below.

Looks (owner Dec 7; rule 7.1): Ghost and Tertiary hover and press with the control set (`--color-state-control-hover` / `-pressed`: Dark white 15 / 10, Light muted purple 500 at 15 / 20; 1-B3 D). Secondary has its own fill and edge (`--color-background-button-secondary*`, `--color-border-button*`: Dark white 20 + core 600 edge, hover white 30 + core 750, pressed white 5; Light muted purple 10 / 20 / 40 with a muted purple 200 / 300 edge; 1-B7 I, 1-B6 B). Tertiary has its own edge roles, so Light shows an edge too (`--color-border-button-tertiary*`: Light core 850, hover 750, pressed 900; 1-B1 B3). While pressed, Secondary, Tertiary and Ghost labels turn `--color-text-soft` (Light Secondary core 200; 1-B4 D), and their icon buttons' icons turn `--color-icon-soft` (AC-7, Dec 10). The Ghost icon is `--color-icon-soft` at rest and while pressed and `--color-icon` on hover (AC-6); tool toggles keep their own colours. **Opens a menu, popover or panel:** a trigger with `aria-haspopup="menu"` + `aria-expanded="true"` (`Menu` sets both) takes the open fill while the menu shows; so does a trigger with `aria-haspopup="dialog"` + `aria-expanded="true"` while its popover or panel shows (2.0.10, 11-F; owner Nov 30: fill only, no line): `Popover` sets both on its `trigger`, and `CollaboratorsButton`, the `DocumentsContext` documents button and the approval table's filter funnel get them. The look is one step above its hover: Ghost / Tertiary Dark white 20, Light muted purple 500 at 40 (`--color-state-control-open`); Secondary Dark white 40, Light 40 (`--color-background-button-secondary-open`); Primary Light muted purple 400, Dark keeps pressed (`--color-background-button-primary-open`); the label keeps its rest colour; a down caret at the end (`iconRight` `arrow-caret-down-filled` or `arrow-chevron-down`) turns up while open (200 ms, none with reduced motion).

### button · `Button`
Use: Every action on this screen (rule 14.1; 1-L1, owner Dec 7). A move to another page is a `LinkButton` (below). Types and sizes: rule 14.2; icon sizes: rule 6.1. `loading` while its action runs: the loader replaces the left icon, `iconRight` hides, `aria-busy`, not clickable, label stays (rule 7.1); "{label}, loading" is announced once, politely, when it turns on (AC-1, AC-2). `disabled` + `disabledReason`: focusable, the reason in a tooltip and always as the button's screen-reader description; a permanent reason (a permission) also as visible text near the button (rule 9.10). `disabled` with no `disabledReason` warns once per page in the console (AC-U6, owner Dec 10; `LinkButton`, `IconButton` and `AddNodeButton` too, one shared warning); `disabledReason={false}` marks a plain use rule 9.10 allows (an empty send box) and keeps it quiet. Cooper type at rest (1-B2 D, owner Dec 7): the glow sits 120% down, Dark in cooper 600, Light 110% across; hover and press unchanged.
Deprecated: `href` (2.0.9, until 3.0; warns once): use `LinkButton`. It still renders `<a href>` with the Ghost look.
Don't: Links inside user-authored content or to external resources — those stay links.

### link-button · `LinkButton`
Use (1-L1, owner Dec 7; rule 14.1; not in Figma yet): a move to another page with the Button look on a real link (`<a href>`): open an object, go to a screen, or an action that happens on another page. Types and sizes as `Button` (default Ghost, M). `arrow-right` at the end (flips in RTL) says it happens on another page; the label says where it goes ("Open scenario", "Go to budgets") or names the action ("Edit budget"). `external` (or `target="_blank"`): a page that opens in a new tab shows `chat-external-link` instead, adds visually hidden "(opens in a new tab)" and `rel="noopener noreferrer"`. `disabled` stays a link (`<a aria-disabled>`, no href); `disabledReason` as on Button (rule 9.10).
Don't: Actions on this screen (`Button`); text links in a sentence (rule 8.14); going up a level (`EntityHeader onBack`, rule 14.1).

### icon-button · `IconButton`
Use: An action in a dense context where a label won't fit. Tooltip + aria-label: rule 9.2. Usual: ghost square S, the code default since 2.0.7 (was M; map tool buttons and the context-bar upload pass `size="m"`). Looks: the family note above.
Tooltip (AC-3, Dec 10): the `label` shows in the kit `Tooltip` (never a native title), above the button, after the pointer wait and at once on keyboard focus; nothing wraps the button. `tooltip` = a string or node to show instead of the label, or `false` for none; `hotkey`; `tooltipColor="grey"` on black surfaces. It hides while the button's own menu or popover is open. `loading`: the loader replaces the icon, `aria-busy`, clicks ignored, announced once (AC-4). `disabled` + `disabledReason`: focusable (`aria-disabled`), the tooltip shows the label and the reason, the reason is always its description (AC-5, rule 9.10).
Tool toggle on (1-I1, owner Dec 7; one on at a time, e.g. map tools: `state="pressed"` + `aria-pressed`): a solid fill and no line: Dark core 750 with a black icon, pressed core 600; Light muted purple 400 with a white icon, pressed muted purple 500 (`--color-background-toggle-on*`, `--color-icon-toggle-on`); hover keeps it. Toggles that can be on many at once (the row pin, `FollowButton`) take `.ifs-icon-toggle`: off = the outline icon, always shown in `--color-icon-toggle-off` (Dark and Light core 550; never darker on row hover or focus); on = the filled icon (`chat-pin-filled`, `bookmark-filled`) in the ghost icon colour; they hover like any ghost icon button.
Evidence (`EvidenceButton`, 1-E1 L6, owner Dec 7, decided for now): `cooper-evidence-icon` is a dot field in one colour; while hovered or focused it loops (5.25 s, `--motion-loop-evidence`): the data twinkle, turn and gather into the Cooper dot (Dark cooper 400, Light cooper-light 600, `--color-cooper-evidence-hover`) and open back out; none with reduced motion.

### circular-button-molecule · `CircularButton`
Part of `CircularMenu` (folded Dec 7, owner: never placed alone). **Deprecated:** `IFS.CircularButton` still works until 3.0 (warns once); pass `actions` to `CircularMenu`. The direction buttons are described there.

### circular-button-organism · `CircularMenu`
Use: A small fixed set (2–4) of related actions tied to a point on a canvas/map node, each with direction + keyboard shortcut, for fast repeat use.
Keyboard (AC-8, AC-9, Dec 10): a single-key shortcut (no Mod / Ctrl / Alt) works only outside text fields and while shortcuts are on (`IFS.shortcutAllowed`, rule 9.18); focus goes back to where it was on Esc and after an action.
Direction buttons (the folded `circular-button-molecule`): the Secondary button fills (`--color-background-button-secondary*`): Dark rest white 20, hover 30, pressed 5 (D3, unchanged); Light rest muted purple 10, hover 20, pressed muted purple 500 at 40 (1-C1 C, owner Dec 7); `--color-border-strong` edge and white ink in every state; hotkey text-soft at rest and pressed, white on hover. Keys: the Keyboard shortcuts section of the Interaction foundation.
Don't: More than ~4 actions; actions not memorable by position; primary page actions (those belong in toolbars/labelled buttons).

### header-pattern main action · `SplitButton`
Use (pattern helper, approval chain): the page's main action with a caret menu of related actions (Approve ▾ → Request revisions). Built from Button + IconButton + Menu.
Looks (1-S1 B + Stronger + Flip, 1-S2 B; owner Dec 7): Secondary = one outline round the whole button and one full-height divider in the Secondary edge colour; the halves lose their own edges and hover / press fill that half only. Primary keeps its two fills with the 1 px gap. Open: the caret half takes the open fill (Secondary Dark white 40, Light muted purple 500 at 40; Primary Light muted purple 400, Dark pressed) and the caret turns to point up (200 ms standard ease; none with reduced motion). The focused half sits on top, so its whole focus ring shows (rule 7.3).

### icon-button-notification · `NotificationButton`
Use: The bell in `NavBar`; True shows the unread dot. Its `system-notification` 16 was redrawn 1.15× about the middle (owner Dec 7) to match the other presets.

### icon-button-comment · `CommentButton`
Use: Opening comments; True shows a new-comment dot.

### icon-button-arrow · `ArrowButton`
Use: An arrow icon button with indicator dot.

### icon-button-filter · `FilterButton`
Use: Opening a filter surface; dot = filters applied.

### FTA button · `FtaButton`
Use: The Cooper FAB. Stroke/no-stroke depends on the surface: on a non-black surface (Explore) vs. on a black footer (Value). Hides while the chat is open (Cooper rule 3). Its label is "Ask Cooper" (owner Dec 10, W-1; was "Cooper"): the accessible name, and the tooltip "Ask Cooper" with the shortcut (Ctrl+. / ⌘.); the assistant itself stays "Cooper". With `indicator` its name adds ", new insight" (AC-10); on a black bar its tooltip is grey (`tooltipColor`, FB-8).

### prompt-button · `PromptButton`
Use: Quick prompt placed near the Cooper FAB for fast interaction. A row of prompts is a group named "Suggested questions" (AC-12: the context bar, the floating corner and the empty chat panel). The label behaves as Button's (AC-A1, owner Dec 10; 1-B4): it keeps `--color-text` on hover and turns `--color-text-soft` while pressed.
Don't: General actions — use `button`.

### value-map-button · `ValueMapButton`
Use: Canvas view commands: Fit (zoom to show all, view only), Expand all, Collapse all.
Notes: Floating vertical overlay on the canvas: plain buttons in a box (Q4, decided Dec 1). They are commands, not modes, so no button shows as selected or pressed and none is a segmented control. The map's pick-one selection tools (`MapToolbar`: lasso, select area) keep their on state.

### explore-map-button-base
Use: Building block for `explore-map-button`.

### explore-map-button · `MapToolbar`, `MapToolCluster`, `MapToolButton`, `MapToolDivider`
Use: The Explore map's floating tool bar.
Notes: Its clusters keep their hairline dividers; a new group of tools is a `ToolGroup` (entry `tool group`). On a map the clusters take map glass (rule 4.2).
Keyboard (AC-13, Dec 10): one tab stop for the whole stack; ↑ / ↓ move across every cluster, Home / End (WAI-ARIA toolbar, rule 9.15). `zoomInDisabled` / `zoomOutDisabled` at the zoom limit (AC-14: `true` or a reason; the button stays focusable and its tooltip says why). `openPanel` ("layers" | "settings"): Layers and Map settings carry `aria-haspopup="dialog"` + `aria-expanded` and take the open look while their panel is open (AC-A2); `MapToolButton` takes `haspopup` + `expanded` for custom tools.

### tool group · `ToolGroup`
Use: A group of tools on a map or canvas (3-C, owner Dec 8; no Figma set yet): ghost `IconButton`s size M in one box (the map cluster look: soft line, shadow, blur, 2 padding; on a map, map glass: Dark black 40 on a declared dark map, black 85 on a light, imagery or undeclared map, Light white 85, rule 4.2). `orientation` vertical (default) or horizontal. `mode="single"`: pick one, one tool stays on (`aria-pressed`, the shared tool-on look); `mode="actions"` (default): plain buttons with no selected state (zoom, layers). Keyboard: one tab stop, arrow keys along the group, Home / End (WAI-ARIA toolbar, rule 9.15). Hover, press, focus and the tooltip are every icon button's.
Don't: Switching a view (use `SegmentedControl`); a single command (an `IconButton`).

### node-button · `NodeHoverActions`
Use: Contextual control shown on hover over a framework node; the action depends on node type/state (collapsed → Expand, expanded → Collapse). Acts on that node only.
Shown by `NodeCard hoverActions` (AC-15, Dec 10): beside the node on its end side while the pointer is on the node or the menu and while focus is in the card; a short grace lets the pointer cross the gap; Esc closes it (focus back to the node). Keyboard (AC-16, rule 9.7): one tab stop, ↑ / ↓, Home / End, Enter or Space runs an action. Rows are 24 high (Figma's "32" is a slip, figma-differences).
Don't: Global toolbar actions.

### add-node-button · `AddNodeButton`
Use: Creating a new (grey, provisional) subnode on the framework canvas; confirmed via its check icon. After confirm or cancel, focus goes back to the button (AC-17). `disabled` + `disabledReason`: focusable, the reason in a tooltip and as its description (AC-18, rule 9.10).
Edge (owner Dec 10, AC-U5; WCAG 1.4.11): the dashed edge at rest is `--color-border-input-strong` (4.04 Dark, 3.54 Light on the page; was `--color-border`, 2.04 / 1.26); hover `--color-border-input-strong-hover`, at least as strong; disabled keeps `--color-border`.

## Inputs

Grouped by use (owner Dec 8; was "Inputs & Forms" and "Selection"): **fields** (TextField, NumberField, TextArea, PhoneField, Select, MultiSelect, Combobox, DatePicker), **choices** (Checkbox, Radio, Switch, Slider, SegmentedControl, Chip) and **pickers** (IconPicker, Weekday, Calendar). Search and SmartSearch are their own group (next section). Organisms are the fields to place. `checkbox`, `radio-button`, `switch`, `slider` have atom (bare control) → molecule (control + label); use the molecule in forms. The molecule variants suit secondary contexts (drawers, modals). A form is a title and fields on a `ContentCard` (FormCard retired, 2-F, Dec 8; sign-in too).

The select family: the `-atom` sets are the closed field and list rows; `-list-molecule` is the popup list; place the organisms. Size by surface: rule 14.3. Time Picker and Filter have no Figma component set; the kit builds them as `TimePicker` and `FilterPanel` (2.0.11).

Every field (owner Dec 7 + Dec 8; rules 14.20–14.24): **label** = Label/M/medium in `--color-text-label` (= `--color-text`) at every size and in every state but disabled (3-J); descriptions and hints stay `--color-text-soft`. **Error** = the danger edge, icon and message together (`error="message"`, or `error` with a `description` that becomes the message; an error with no message warns in the console, rule 9.3). **Warning** (`warning="message"`, 2-C) = the triangle icon `status-warning-triangle-filled` + the message in `--color-text-warning`, the edge unchanged, saving allowed; error wins. **Read-only** (`readOnly`, 2-A) = the quiet box: no fill, no bottom line, a soft outline (`--color-border-soft`), full-contrast text, still focusable and copyable. On `TextField`, `TextArea`, `NumberField`, `PhoneField`, `Select`, `MultiSelect`, `Combobox` (no read-only yet) and `DatePicker` (warning).

### text-field-organism · `TextField`
Use: Single-line input. L full-page forms, M drawers, modals, embedded surfaces (rule 14.3). Cooper filled a value: `cooper` shows the Cooper mark until the first edit (IF-5). **Cooper writing** (IF-U3, owner Dec 8): no loader; the text types itself into the field letter by letter, with a typing caret at its end, the way Claude writes a document. The screen only grows `value` as chunks stream in, with `cooperWriting` on; the kit buffers them and types the text at an even pace matched to how fast it arrives, staying about one chunk behind, so there are no pauses between chunks even when they arrive unevenly (owner Dec 8). Meanwhile the field shows the Cooper mark, is `aria-busy` and read-only. When `cooperWriting` turns off, the rest types out at the same pace, the caret goes and `cooperDoneLabel` is said once after the last letter (default "Cooper finished writing {label}"). Reduced motion: each chunk shows as it arrives, no caret. `IFS.useTypewriter(text, on)` is the same reveal for custom surfaces. Pass `cooper` after it so the mark stays until the first edit. The same on `TextArea`; `generating` is the old name and means the same (also on `PhoneField`). No Filled-active state (IF-U1): the field looks Filled at rest and Active while you are in it. `required`: the * marker after the label (aria-hidden) and the native `required` (rule 14.4); the same prop on `TextArea`, `PhoneField`, `Select`, `Combobox` and `DatePicker`. `suffix` holds a code or unit (rule 8.26) in `--color-text-soft` (fix, Dec 8). `error`, `warning`, `readOnly`: the family rules above. For amounts and counts use `NumberField`.
Boundary (G2 C3, Nov 25; every field family: Select, Combobox, MultiSelect, DatePicker, RangeField, RoleSelect; Search and SmartSearch draw the same colours as a full 1 px inside edge with no fill, SR-8, owner Dec 9): rounded fill with a straight 1 px `--color-border-input-strong` (solid #737373 since Dec 3, was 30%) line along the bottom, hover `-strong-hover` (#8c8c8c); active (focused, typing or list open; Dec 3) `--color-border-input-focus` (#999999), so you can tell which field you are on; in the error state the boundary is the danger outline alone, and the icon and message still follow (rule 7.1); focus = the ring plus the #999999 line; disabled keeps a solid #262626 line (`--color-border-input-disabled`) (rule 9.14).
2.0.11 (Figma spec check): `clearable` (a ghost S ✕ "Clear" while filled; Esc clears too, IF-1); `iconRight` takes up to two icons at L (IF-2); L icons are 16 (IF-3); `hint` draws `FieldHint`, an ⓘ button with its tooltip (IF-4); a Cooper value clears its mark on the first edit and calls `onCooperChange(false)` (IF-5). `TextArea` takes `suffix` (IF-6). Inside a busy `Form` every kit field is read-only (IF-18). Form helpers: `RequiredNote` (IF-17), `IFS.focusFirstError(container)` (IF-20), `Skeleton shape="field"` (IF-19).

### number-field · `NumberField`
Use: Amounts and counts in a form (2-B, owner Dec 7 + Dec 8; no Figma component yet, built on the TextField shell). Follows the number rules: tabular figures (2.11); thousands separators when you leave the field, plain digits while you type (8.27); a true minus (8.25); the code or unit as `suffix` (8.26; `format="money"` shows the currency code); money shows the exact amount in the field and the compact amount under it from $10,000 ("$2.4M", 8.25). Start-aligned in the field; tables stay end-aligned (rule 14.22). ↑ / ↓ step by `step` (Shift: 10 steps). `min` / `max` give the normal field error ("Enter an amount of $0 or more"); your `error` wins.
Props: `value` / `defaultValue` (number or null) / `onChange(number | null, event)`, `format` number|money, `currency`, `min`, `max`, `step`, `decimals`, `suffix`, and every TextField prop (`size`, `label`, `description`, `error`, `warning`, `readOnly`, `disabled`, `required`).

### mobile-number-field-organism · `PhoneField`
Use: Phone numbers; supports country/region selection and international format. L full page, M compact. `warning` and `readOnly` as every field (read-only: the country can't change and its caret goes).
The number input uses `autocomplete="tel-national"`, because the country is picked separately (IF-U4, owner Dec 8). 2.0.11: the country list has a "Search countries" field (name, code or dial code; IF-7); `onChange` info adds `complete` and `message` ("Enter a N-digit number", IF-8).

### text-area-organism · `TextArea`
Use: Multi-line text. L full page (starts 140 tall), M compact (starts 100). Width 140–400px. Grows with the text up to `maxHeight`, then scrolls inside; it never grows without end (2-D, owner Dec 8). No edit icon (IF-U2, owner Dec 8). Set `maxHeight` per use: a page form larger (default 400 at L), a dialog or chat input smaller (default 160 at M). `maxLength` shows the count "n / max" at the end of the description line, only when there is a limit; past it the count turns red and the field shows "Shorten it to {max} characters" (the limit isn't enforced while typing, so pasted text can be shortened).

### single-select-atom · `Select`
Use: The closed dropdown field; part of `single-select-organism`. Use alone only for quiet toolbar / footer selectors (`variant="quiet"`) or XL view selectors.

### single-select-list-atom · `Select`, `Menu`
Use: One option row in a single-select popup: the shared Menu list row (see `menu · Menu` under Surfaces).

### single-select-list-molecule · `Select`, `Menu`
Use: The option popup. Group headers only when the list mixes kinds or sources (Recent / Suggested / Results).
Code: the shared Menu list (owner Dec 8; the full entry is `menu · Menu` under Surfaces): `Select`, `MultiSelect` and `Combobox` open it as their option list, menu buttons as a command menu anchored to a trigger (rule 14.9; sizes and the 4 offset rule 3.8). Motion: the list opens with a 2 drop in 100 and fades out in 50 (rule 5.1). Items take an icon, shortcut, description (a 2-line option), danger, disabled with a reason, a selected check, dividers, group titles and submenus; `Select` options take `description` and `{ title }` groups too. Pattern helpers such as SplitButton are built on it.

### single-select-organism · `Select`
Use: Choosing one option from a list. Empty, it shows nothing: no default placeholder (rule 8.46). `required` marks it (rule 14.4).
Don't: 2–5 options that should all be visible — use `segmented-control-organism`; long lists the user needs to type into — use `signle-combobox-organism`.

Field shell (2.0.7, final audit H1; also `MultiSelect`, `Combobox`, `DatePicker`): `label` shows above the field at m / l (prefix at xl, placeholder text on the quiet variant), `required` draws the *; `description`, an `error` message or a `warning` sits under it at m / l / xl, linked with `aria-describedby` (the quiet variant shows only an error message, with its icon: final check Nov 30); a console warning when there is no `label`, `aria-label` or `aria-labelledby`. The list's `aria-controls` is set only while open.
Sizes and variant (3-D, owner Dec 8): `size` m | l | xl is the field height; `variant="quiet"` is the text-style trigger for toolbars and footers (M height, no box), which takes the open fill `--color-state-control-open` while its list is open, as menu triggers do; field Selects (M, L, XL) keep their brighter line instead. `size="s"` is a **deprecated alias** of `variant="quiet"` for one release (2.0.9; one console warning). Select picks a value and shows it; a menu button runs actions and its label never changes; both open the shared menu list. XL takes the same solid field line as M / L (decided Dec 3). `readOnly`: the quiet box, no caret, still focusable (2-A).
2.0.11: a cut-off value or option shows in a Tooltip (SC-1, SC-2; never a native title). The option tooltip sits beside the list on its end side, level with the option, so it covers no rows; with no room there it goes below or above; it is hoverable like every kit tooltip (owner Dec 8, WCAG 1.4.13); the list shows a group title and 6 rows before it scrolls and flips up when there is no room (SC-3, SC-4); options take `flag`, `suffix`, `status` + `statusLabel`, `shortcut`, `iconRight` (SC-6).

### multiple-select-atom · `MultiSelect`
Use: The closed multi-select field showing chips + "+N"; part of `multiple-select-organism`.

### multiple-select-list-atom · `MultiSelect`
Use: One checkable option row in a multi-select popup.

### multiple-select-list-molecule · `MultiSelect`
Use: The multi-select option popup.

### multiple-select-organism · `MultiSelect`
Use: Choosing several options.
Notes: Editing happens in the popup (keyboard: rule 9.7). ✕ / Delete clears all, recoverable via an Undo toast. The tags stay inside the field; as many as fit (at most `maxTags`), then "+N" with the hidden names as its tooltip (3-F, Dec 8). The quiet variant shows "N selected".
Selected on top (2.0.11, SC-16, owner Dec 8): the list opens with the picks first under "Selected" with the count, then the rest; the order is a snapshot taken on open, so nothing moves while it is open, and it re-sorts on the next open.
2.0.11: "+N" and the quiet "N selected" show the hidden names in a Tooltip on hover and keyboard focus (SC-7, SC-8); the picked count is said once picking pauses (SC-10); clearing two or more values shows an Undo toast (SC-9); `optionsLoading` draws skeleton rows (SC-5).

### signle-combobox-organism · `Combobox`
Use: Single choice where the user types to filter the list.
Notes: "No results" shows the headline with the query; suggestions only when real fallbacks exist. Popup sizes to content.
Opening (owner Dec 8, rule 14.26; SC-U2): the list opens on a click or tap on the field, on typing, and on ↓ or Alt+↓; never when focus arrives by Tab or by code. Esc closes it and focus stays in the field. The same for `MultiSelect searchable` and `TimePicker`.
2.0.11: the result count is said once typing pauses (SC-12); ✕ clears a typed query first, then the value (SC-11); the no-results chips are suggestion chips; a cut-off value shows in a Tooltip (SC-13).

### multiple-combobox-organism · `MultiSelect searchable`
Use: Several choices with type-to-filter (long lists).
Code (2.0.11, owner Dec 8; SC-14 to SC-17): `MultiSelect searchable`: one field and one list with MultiSelect (the tags, "+N" and its tooltip, Clear all with Undo, Selected on top). While typing the field shows the query, not the tags; an empty query brings them back and the picks stay; ✕ clears the query first. Space or Enter toggles and the list stays open; Backspace in an empty search removes the last pick (Undo toast); the result and picked counts are announced. Groups: "Selected" with the count, then "Suggested" (`listTitle`), "Results" while typing (`resultsTitle`).
Opening: rule 14.26.
### checkbox-atom · `Checkbox`
Use: Bare checkbox inside tables, list rows and cards; supports indeterminate for parent rows.

### checkbox-molecule · `Checkbox`, `CheckboxGroup`
Use: Labelled checkbox in forms — selecting any number of items. A single checkbox can carry its own `error` (the message under the box in Body/M, with the icon; the box takes the danger edge).
Don't: An immediate on/off setting — use `switch-molecule`.
Group (3-A, owner Dec 8): `CheckboxGroup` is a fieldset: `label` (the field label, 3-J), * when `required`, `description` = the hint under it in Body/M (the field description style); an `error` replaces the hint in place (icon + text) and the boxes take the danger edge. `options` or `<Checkbox value>` children; `value` is an array.
2.0.11: `description` (hint under the label, Body/M text soft; an error replaces it; IF-13). Option labels are Body/M/regular in `--color-text` (IF-14, owner Dec 8: Label M was too strong); the `Switch` label too (rule 14.20). `Radio` and `RadioGroup` options take `description` too (IF-15).

### radio-button-atom · `Radio`
Use: Bare radio inside list rows (e.g. single-select filter categories).

### radio-button-molecule · `Radio`, `RadioGroup`
Use: Labelled exclusive choice among a few options in a form.
Group (3-J / 3-A, owner Dec 8): `RadioGroup`'s `label` is visible (a fieldset legend, the field label look; it was only the accessible name), with `description`, `error` and `required` as `CheckboxGroup`; the circles take the danger edge in error. A group a visible heading already names passes `aria-label` instead.

### switch-atom · `Switch`
Use: Bare toggle inside cards/rows (e.g. map layer cards).

### switch-molecule · `Switch`
Use: Labelled on/off setting that applies immediately.
2.0.11: `loading` (pending: a loader in the knob, aria-busy, clicks ignored until it settles; IF-16).

### sliter-atom · `Slider`
Use: The slider thumb; building block only.

### slider-molecule · `SliderTrack`
Use: Default = one thumb, zero is the floor, fill length = magnitude. Range = two thumbs, choosing an interval. Centered = zero in the middle, fill left for negative, right for positive.

### slider-organism · `Slider`
Use: A slider as a form field, with title, value and hint; put the right `slider-molecule` type in its slot. The title is the control label (Label/M/medium, 14, `--color-text-label`; was 16 in text softer, 3-J, Dec 8).

### segmented-control-atom
Use: One segment; building block.

### segmented-control-organism · `SegmentedControl`
Use: Picking one of 2–5 always-visible options, usually switching a view mode in a card, drawer or chart header. Size: rule 14.15; M is the code default (decided Nov 26); S only in tight header bars.
Notes: `iconOnly` (2.0.6) shows each option's icon only, 16 in a square segment, with `label` as the accessible name and tooltip; M is `--size-control-m` outside. Used for the chart card's Chart / Table switch (rule 10.2).
Don't: More than 5 options — use `single-select-organism`.

Narrow (2.0.7, rule 14.6): with counters it becomes a `Select` ("Label (count)") below 600; `narrowSelect` turns this on or off (`DataTable` passes `false` and keeps its own pair). Every option needs `label` or `ariaLabel` (console warning otherwise). States: rule 7.1 (selected: the clear fill `--color-state-segmented-selected`, owner Dec 10, with its `--color-border-strong` outline; hover and press keep the fill and the outline).
2.0.11: icon-only segments name themselves in a Tooltip (SO-2); `o.indicator` + `o.indicatorLabel` (SO-1); an icon beside a label is 16, as in icon-only segments (SO-U3).

### chips · `Chip`
Use: A clickable token for one value. Three kinds (C-3, owner Dec 8), never mixed in one group: **selection** (default) = a filter value that toggles on and off (`aria-pressed`); **input** (`kind="input"`) = a value someone chose, such as the Global Search type pill (`Search scope`; SR-4, owner Dec 9: applied filters never show as chips, they live behind the filter button): the selected fill plus the ✕, it never toggles and has no `aria-pressed`, its only action is remove (the ✕, Delete or Backspace; `onRemove`; the ✕ is named "Remove {label}"); **suggestion** (`kind="suggestion"`) = a next action or prompt that runs once, no ✕, no checked state. `onRemove` on a selection chip is deprecated (until 3.0): it warns once and behaves as input. `MultiSelect` keeps its own tags. Group logic: rule 14.5.
Don't: Read-only labels (→ badge).
In a row (B5, owner Dec 9): selection chips (preset quick filters) scroll sideways with a fade, never "+N"; input chips (removable set values) fold into "+N" (`ChipRow fold`; inside a MultiSelect field its tags do the same).
2.0.11: `kind="suggestion"` (a one-shot pick: no pressed state, no ✕; SO-4); the ✕ is named "Remove {label}" (SO-5).

### chip row · `ChipRow`
Use: A row of chips that stays on one line (kit-only), by use (B5, owner Dec 9; rule 14.5). **Quick filters people click** (the default; Home, Study, the Global Search type chips): the row scrolls sideways (wheel, trackpad, touch, or Tab to a chip) with a fade on the side that has more, never "+N". **Removable set values** (`fold`; input chips): the chips that fit show, the rest go behind a "+N" chip that opens the compact popover (`Popover size="s"`, `moreTitle`, the count and ✕) listing them, each still removable (never a tooltip: it cannot hold buttons; 3-B, owner Dec 8). Never a row of applied filters (SR-4, owner Dec 9): applied filters live behind the filter button, which shows the dot while any is on. The +N sits outside the clipped row. Children are `Chip`s with keys; `label` names the group.
Don't: Filter a table that its column filters already cover: tables filter with their column filters by default; a chip row is only for a special table or a map that needs filters beyond its columns (rule 14.5).

### cooper-chip-atom · `CooperChip`
Use: In-context marker where Cooper has a recommendation for something that already exists (node, asset, field, row); click opens the recommendation.

### icon-picker-atom · `IconPicker`
Use: One selectable icon cell; building block.

### icon-picker-variants · `IconPicker`
Use: Icon grid content; building block.

### icon-picker-organism · `IconPicker`
Use: Choosing an icon for a user-created object (e.g. chat folder) from a curated set; single-select. Place it inside `popover-organism`. The grid takes as many 44 columns as fit (8 gap) and stretches edge to edge across its container, at least 4 wide (owner Dec 8); `columns` fixes the count.
2.0.11: items may be `{ name, label, disabled }`; `disabled` on the picker; it picks the first icon when nothing is chosen (SO-14); every icon has a name (SO-15), shown in the kit `Tooltip` on hover and keyboard focus, not the native `title` (IP-1); the set includes the flame (SO-16).

### weekday-atom · `Weekday`, `Weekdays`
Use: Weekday header cell in the calendar; names and first day from the locale (rule 8.29).

### date-atom · `Calendar`
Use: One day cell in the calendar.

### date-picker-molecule · `Calendar`, `DatePicker`
Use: Single date: clicking a day commits and closes, no Apply. Range: the second click commits the range, no Apply (owner Dec 8; `showApply` opts in). The field is typeable and stays in sync with the grid; the header opens a month/year view.
Header (owner Dec 8; Fluent 2 / SAP / Ant pattern, research in figma-spec-check/CALENDAR-HEADER-RESEARCH.md): the title is the kit ghost `Button` S in Heading/H4 (owner Dec 8: one step below H3), the arrows the kit ghost `IconButton` S (`arrow-chevron-left` / `-right`, named in the kit Tooltip); no caret in any view and no custom header buttons. The title's label lines up with the day grid's start edge and the arrow icon with its end edge: the buttons are pulled out by their own padding, so the hover fill reaches outward (owner Dec 8). Title: "December 2026" in the day view (named "…, choose month and year", `aria-expanded` false), "2026" in the month view ("…, choose a year"), "2016 – 2027" in the year grid ("…, back to days"; a click returns to the day view). Arrows: "Previous / Next month" in the day view, "Previous / Next year" in the month view, "Previous / Next 12 years" in the year grid. A polite live region says the visible title when it changes. Keys: PageUp / PageDown a month, Shift+PageUp / PageDown a year (APG). `fill` takes the full card width (Home calendar): date cells keep 32 and spread.
2.0.11 code: `typeable` (default on, off for quiet; Enter or leaving the field reads it; `parse` for other formats; SO-8), `showApply` (opt-in, off by default: SO-10 reverted, owner Dec 8), the title steps through the views in the same popover, never a popover on a popover (SO-9): days → months → a 12-year grid; picking a year goes to its months, picking a month to its days (year, then month, then day). The ‹ › arrows stay (by month, by year, by 12 years); in the grids the arrow keys move across rows, PageUp / PageDown by year (months) or 12 years (years), Esc goes back one view. The picked fill fits its cell.
`disabledDates` (SO-U1): an array of dates (`Date` or "YYYY-MM-DD") or a function `date => true`. The kit blocks no dates itself: which days are unavailable depends on the screen and the user, so the screen passes them in. Those days look disabled, stay reachable by the arrow keys, are read "…, unavailable" and cannot be picked; a typed one shows "{date} is not available. Choose another date". `min` / `max` work the same way.


### time picker · `TimePicker`
Use: A time of day in a form or filter (2.0.11, SO-22; Figma Time picker composition 15497:12972). Not for durations: use `NumberField` with a unit.
Behaviour: typeable (any valid time; a pick is never forced); the list suggests round times (`step`, default 15) narrowed by what is typed, with a ✓ on the applied time; in 12-hour locales an AM / PM `SegmentedControl` sits on top of the list (a / p also switch it). The time shows as the locale writes it (rule 8.30); `value` is "HH:mm". The accessible name adds the format; a time that cannot be read is explained under the field.
Esc closes the list and keeps the typed time, applying it when it reads, as `DatePicker` does (TP-2).
Props: `value` / `defaultValue` / `onChange`, `label` ("Time"), `size` m | l | xl, `step`, `min` / `max`, `hour12`, `format`, plus the field props.
## Search

Its own group (owner Dec 8): `Search` and `SmartSearch`.

### search-regular-organism · `Search`
Use: Simple keyword/name search where the use case needs no AI (column filters, small lists). The default search is `SmartSearch`; which one is the screen's call by use case (Nov 20).
Every surface (5-P1, owner Dec 9): a search in a popover, panel, drawer, modal or a list menu (the PhoneField country list, Cooper's chat search) is this `Search`, full width there, never a hand-made field; it shows the in-field `FilterButton` (`filter`, `filtersApplied` for the dot) only when that list has filters, none in a pick list. `Popover search` and `onFilter` draw it. `inputRef` and `onKeyDown` let a list search keep its own keys (↑ ↓ Enter run first). 5-P1 covers `Search` only (owner Dec 10, NV-19): `SmartSearch` (the 248 pill in the map bar, with voice and clear) keeps the filter button beside it, as Figma draws it.
Scope filter (2-E, owner Dec 8; SR-4, owner Dec 9: Global Search only): `scope` is the Global Search type pill at the start of the field (only "Assets", set by a type chip, Tab or a prefix), drawn as the kit's removable `Chip`; its ✕, Delete on the chip or Backspace in the empty field call `onScopeRemove`. Part of Search, not its own component; no other search shows a chip in the field.
Filter button (SR-1, SR-9, owner Dec 9): `filter` draws the kit `FilterButton` (Tertiary S, 16 icon); `filtersApplied` shows its dot while any filter is on, popover open or closed (SR-4: applied filters live behind the button, never as chips). The magnifier is 16 (SR-7).
Width (SR-6, owner Dec 9; rule 3.17): 360 by default and in a page or table toolbar, 248 in the map bar, full width inside a panel, drawer, popover or column filter. The same for `SmartSearch`.
Boundary (SR-8, owner Dec 9): a full 1 px inside edge in the field line colours (rest `--color-border-input-strong`, hover `-strong-hover`, active `--color-border-input-focus`, disabled `--color-border-input-disabled`), no fill and no bottom line; the focus ring (rule 7.3) sits on top on any focus. The same for `SmartSearch`; text fields, selects and the rest keep the fill and bottom line.

### smart-search-organism · `SmartSearch`
Use: The default search (AI search): keywords or natural-language queries, where the system interprets intent instead of only matching names.
Dec 9 (owner): the focus ring on any focus, a click included (SR-5, rule 7.3); suggestions open on a click, typing, ↓ or Alt+↓, never when focus arrives by Tab or by code (SR-3, rule 14.26); the voice / keyboard button is the kit Tertiary S, round, 16 icon (SR-9); width and boundary as `Search` (SR-6, SR-8).
Filter (owner Dec 10, NV-19): the filter button sits beside `SmartSearch`, never in the field (the pill already holds voice and clear); the in-field `FilterButton` of 5-P1 is `Search` only.
Notes: Keep it visually distinct from column filters.
2.0.11: "Listening" and "Stopped listening" are said (IF-10); `recording` keeps the listening look with a trailing "…" while words arrive (IF-11). `Search` takes `resultCount` (said politely, IF-9).

## Navigation

Family note: Atoms are items; organisms are the containers with slots.

### navigation-panel-atom · `NavItem`
Use: One sidebar row, the Figma atom: section (Parent), sub-section (Child), group header (Subtitle, `NavSubtitle`). `SideNav` draws its rows with `Tree` since 2.0.12; `NavItem` stays for a hand-built row (`href` makes it a link).
Notes: States as every nav row (rule 7.1, A8 owner Dec 9): rest `--color-text-soft`, hover `--color-state-control-hover`, pressed and current `--color-state-control-pressed`, current with `--color-text`; no start-edge line (4-N1; the nav bar item the same). The child corner arrow is gone. `NavSubtitle` is the group title: it shares the list group title type with menus (12 bold capitals, `--color-text-group-title`; 3-E3, owner Dec 8) and keeps its own room (30 high, 12 above, 4 below; rows stay 40). A divider sits between groups: above every subtitle that follows other rows (a `SideNav` section, or a `NavSubtitle` placed after nav items).

### navigation-panel-organism · `SideNav`
Use: Level 2 navigation (what it lists and when it shows: rule 14.19). One sidebar for all levels; only the list changes. Only its header (level title + collapse) is sticky when the list scrolls (built NV-4, Dec 10: it stays at the top on the chrome background). Exactly one item is current. Folding: rule 3.19.
Build (A8, owner Dec 9): `SideNav` is the shell (title, collapse, sections with `NavSubtitle`, the Content slot); its rows are a `Tree` with no icons, 40 high (`size="m"`, `--size-nav-row`). Items: `{ id, label, href, children, disabled, cooper, action }`; a row with `children` is a group (with `href` its label opens the page and only the caret opens it; without, the whole row opens it); `{ type: 'section', label, action, items }` is a titled section. The Plan folder tree is `SideNav icons size="s"`. `type: 'submenu'` items and `SideNavTree` are deprecated until 3.0 (they warn once). `hasNew` (NV-U2) puts a dot on the collapsed rail's expand button for the rare case that a page inside changed; no default use.

### Tree · `Tree` (kit-only)
Use: A tree anywhere: the side nav rows, the Plan folder tree, a tree in a panel or picker. Any depth; `icons` (folder icons, all or none per level: `true`, or an array by depth). Size (B4, owner Dec 9): `s` (default, `--size-control-m` rows) everywhere; `m` (`--size-nav-row`) for a tree next to SideNav rows.
Notes: States, caret and guide line: rule 7.1 (nav rows). The caret is its own `--size-control-s` button (`aria-expanded`, "Expand {name}" / "Collapse {name}"); the folder icon sits `--space-50` low to meet the label's visual centre. Keyboard: in navigation rows are links or buttons and carets are buttons (Tab order); `role="tree"` gives the ARIA tree pattern for a data tree (one tab stop, ↑ ↓ move, → open / in, ← close / up, Home / End, Enter or Space picks).

### tab · `Tabs`
Use: One tab; use `show-counter` for table filter tabs. A tab with 0 items stays enabled and shows "0" (NV-U3, owner Dec 10; rule 14.6); Figma's disabled "0" tab is not used.

### tab-organism · `Tabs`
Use: Switching between peer views of one page; also the library table filter with counts (rule 14.6).
Overflow (4-B / 4-B2, owner Dec 9): tabs never scroll. The tabs that don't fit go into "More" on every device: it sits right after the last visible tab, looks like a tab ("More" + 16 chevron) and shows no count; it opens the kit `Menu` with each hidden tab and its count. The selected tab always stays in the row (picking a hidden one swaps it into the last visible place). `moreLabel` renames it.
Panels (NV-6, Dec 10): each tab has an id; put the content in `TabPanel tabsId={Tabs id} value={tab value}` (`role="tabpanel"`, named by its tab, a tab stop while it holds nothing focusable); a tab points to its panel (`aria-controls`) when the panel is on the page. Counters are read as part of the name, "Open, 12", in the row and in the More menu (NV-7).
Don't: Stage or section navigation, or step progress.

### canvas-container-atom · `CanvasColumn`
Use: One column label (240×26, e.g. "Enterprise Goals") inside `canvas-header`. Not the mini-map (not in the DS, rule 14.16).

### canvas-header · `CanvasColumns`
Use: Column header strip across a framework canvas (Enterprise goals · Value framework · …), placed under the `EntityHeader` on map views. Renamed from `CanvasHeader` (B1, owner Dec 9: it is not a page header); `CanvasHeader` is an alias until 3.0 (warns once). Each column label is a heading (`headingLevel`, default 2; NV-11); a cut name gets the kit Tooltip and is focusable while cut (NV-12); the strip sticks to the top of its scrolling area (NV-13).

### sunkey-canvas-header · `Sankey`
Use: Column header for the Sankey canvas view.

### stepper-organism + stepper-molecule · `StageProgress`
Use: A lifecycle progress indicator, not an interactive stepper (owner Nov 30, 4-D): it shows which stage is done, which one you're in and which are still ahead; any number of stages. Not clickable, no focus, disabled or error stage; a button or completion event moves it on (rule 14.10). Height 38 / 38 / 34 (Spacious 38), so the thin header is 46 / 46 / 42; every stage is a fixed 128, in its own row and in the header (A5 and B3, owner Dec 9; was: fit labels, at least 88, in the header); a cut name gets the ellipsis and the kit Tooltip with the full name on hover and focus (rule 8.72: names fit 128, one word where possible). When `current` or a stage's status changes after the first render it is announced once, politely ("Approval, in progress"; NV-9).
Deprecated (2.0.10, until 3.0; each warns once): `Stepper` (the old name), `Step` (the stage is part of `StageProgress`; pass `steps`), and `active` (the highlight fill is removed, so it does nothing).
States (S3, Nov 24): in progress = the one solid white bar (`--color-border-selected`), white icon, Label/M/medium; completed = check, bar and label in solid #cccccc, core 750 (Dec 3; was white 75%) (`--color-icon-completed`, bar `--color-border-completed`, label `--color-text-completed`; Dec 3), regular label; not started = faint bar, dotted icon and label both soft grey (`--color-icon-soft` / `--color-text-soft`, solid), regular (Dec 3: completed and not started share one weight).

### breadcrumb-atom · `Crumb`
Use: One crumb; building block. Height `--size-control-s` (4-T1), Label/M medium (NV-8); with `href` a link, a button only for an in-page action (4-A). The current crumb is plain text (`aria-current="page"`), not focusable (NV-U5). `type="next"` is deprecated until 3.0 (warns once): the trail ends at the current page (NV-U6).

### breadcrumb-organism · `Breadcrumb`
Use: The whole trail, only where a screen truly needs it; going up one level is the page header's back button (rule 14.1). Keyboard: rule 9.8. Items take `href` (links; Ctrl / ⌘-click opens a new tab). The trail ends at the current page (items after `current` are not shown). From 5 levels the middle folds (4-C, owner Dec 9): first, "…" (ghost S, "Show hidden levels", opening the kit `Menu` with each hidden level as a link, in order), parent, current.

### pagination-organism · `Pager`
Use: A record pager for item-by-item content (Trace report). Never for tables (rule 14.6).
Notes (2.0.7): `item` (default "issue") names what it pages: buttons "Previous {item}" / "Next {item}", and a screen-reader count "{Item} 1 of 2" (the visible "1 / 2" is hidden from it). At an end the button is `aria-disabled` (focus stays on it, a click does nothing; NV-10).

## Feedback

### tooltip-organism · `Tooltip`
Use: A short non-interactive label on hover and focus (text, status, date, avatar, metadata), 4 from its trigger, `--z-index-tooltip` above toasts. Rules 14.11, 9.2.
Motion: fades in over 100 after the 300 pointer wait; at once on keyboard focus; closes at once (rule 5.1) after a 100 grace once the pointer has left the trigger and the bubble.
Behaviour (2.0.7, WCAG 1.4.13): hoverable (the pointer can rest on the bubble), Esc closes it from anywhere while shown (rule 14.11, UI version).
Text (rule 8.48): 1–2 short sentences, about 150 characters at most; it wraps inside the 20rem bubble (2.0.7, was one line); a disabled reason says why and what unlocks it ("Only portfolio owners can publish"). Body/M/regular (owner Dec 10, FB-1): Figma uses Label/M/medium; the kit keeps regular because tooltips are sentences.
Side (owner Dec 10, FB-U1): one default, above the trigger, in both modes (wrapped and anchored); it flips below when there is no room above. A screen may pick another side (`type`) when the bubble would cover what people need to read there (it depends on what is around). The option tooltip of a list keeps its own place (beside the list, rule 14.11).
Don't: Essential content, headings, links, buttons or forms (→ popover).
Anchored mode (2.0.11): `anchor` (an element, ref or function) shows the bubble for that element without wrapping it, in a portal; above by default (FB-U1, owner Dec 10; was below), below when there is no room; `when(el)` (e.g. `IFS.isTruncated`) and `active` (keyboard focus) decide when. Used for cut-off values, "+N" tags and icon-only segments.
Figma refresh (Dec 10): bubble padding `--space-100` `--space-200` (28 high, FB-2), `--space-150` before the hotkey (FB-3), hotkey Body/S/regular (FB-4), no blur on the bubble or arrow (FB-9). A top / bottom wrapped tooltip flips and keeps 8 from the window edge like the anchored one (FB-5); it shows at once only on keyboard focus, a click waits like hover (FB-7). An anchored tooltip adds itself to its trigger's description unless it repeats the name (FB-6). On black surfaces (ContextBar, MapBar, the bar's Cooper orb) the tooltip is `grey` (FB-8).

### alert-organism · `InlineNotification`
Use: Rule 14.12. Only for something about the page you are viewing that blocks what you are trying to do, or is too important to miss (A17, Dec 9; reworded Dec 10). Something from another page or the background, such as an upload that fails after you moved on, is a toast. Types: `info`, `warning`, `error` (info added Dec 9). It sits inline at the full width of the region it is about, at its top, not a floating box. The status icon always shows (owner Dec 10, 6-A): error and warning must not differ by colour alone (WCAG 1.4.1). Warning is the triangle `status-warning-triangle-filled`, info is `status-info-filled`. `showIcon` is deprecated until 3.0: it is accepted and ignored. Look K (owner Dec 10): the status tint (`--color-background-*-soft`), a faint status line (`--color-border-*-soft`) and a soft glow just outside (`--shadow-notification-*`). Layout (Dec 10): `--space-stack` padding on every side; the 16 status icon, then the title, body and action all starting where the title starts; the ✕ on the title's first line, its icon on the padding edge. The status icon is as far from the title as from the edge. The action is a Secondary S button, never Primary (rule 14.2; Dec 10).
Renamed from `Alert` (Dec 9; the old name wasn't clear): `IFS.Alert` still works, deprecated until 3.0 (warns once). Classes stay `.ifs-alert*` until the look is decided.

### snackbar-organism · `ToastNotification`
Use: Rule 14.12; show one with `IFS.toast`. The toast notification (A17, owner Dec 9) covers two cases: the result of your own action (a title, no avatar, e.g. "Optimization completed"; an optional action such as Undo) and something done elsewhere or by someone else (`avatar`, Avatar M 32, + title; when it closes by itself it stays in the tray as a `NotificationCard`). The title (Label/M/medium): no place or time. `children` is one body line, only when it helps, such as why an upload was refused (owner Dec 10; it was title only); it starts under the title, not under the icon. `status="warning"|"error"` adds that status icon before the text (option A, muted: no bar or glow); default none. The icon, the avatar and the actions centre on the title's first line; the text takes all the room the actions leave (Dec 10). Its buttons are Secondary S, never Primary (rule 14.2), and sit below the text where the title starts; padding `--space-stack`, as the inline notification (Dec 10). The close is a ghost icon button, "Dismiss". Width 25rem (400), at most 100%. Placement: the one top-end stack, rule 4.2 (one page margin in, below the header, 8 apart, newest on top).
Timing (rule 14.12, G5): warning and error toasts stay until closed (O3, owner Dec 11); otherwise with an action at least 10 s, then until the user's next command elsewhere (a click on a control, an edit, a navigation); without one 5 s by default (5–7 s); hover and focus hold it; Esc closes the newest one without moving focus (rule 9.6); one action toast at a time; `IFS.toast` with the same title and text as one still showing restarts that one's timer instead of adding a second (FB-12, Dec 10). A pattern that renders its own `ToastNotification` uses `IFS.useToastTiming({ action, duration, onClose })`. No live role of its own: `IFS.toast` announces it (rule 9.19).
Motion: slides in 16 from the end side over 100; closes with a fade and 16 back to the end side in 50 (rule 5.1).

## Surfaces

Family note: all surfaces are organisms with a free content slot; the slot holds any content with its own spacing.

### modal-organism · `Modal`
Use: Rule 14.13. Examples: confirm a collaborator and role, a critical decision, a short Save/Cancel form.
Footer (5-A, owner Dec 9): Secondary L + Primary L (no Tertiary), at the end of the footer, each hugging its label (rule 14.13).
Size (5-B, owner Dec 9; rule 3.17): `size="s"` 400 (the default: a confirmation or one decision, at most 1–2 fields), `"m"` 600 (a form with several fields), `"l"` 880 (wide content: a table, a compare view); every size caps at the viewport minus the page margin. `width` is deprecated until 3.0 (warns once).
Focus (rules 9.17–9.18): opens on its first field, else its title (never ✕); traps Tab and makes the page behind `inert`; returns focus to the trigger (or its nearest container) on close. A drawer with a scrim does the same.
Motion: rises 2 over 200 and the scrim fades in over 200; both fade out in 100 (rule 5.1).
Overlay (B8, owner Dec 9; Figma overlay-background 338:21403): the dimming scrim is part of the Modal, set with its `overlay` prop: on (default) or `none`. There is one overlay everywhere (SF-7, owner Dec 9): `--color-overlay-screen` (Dark black 60, Light black 40), no blur; `strong` and `base` stay accepted until 3.0 and draw the same. It has no page of its own; `IFS.Overlay` stays in the kit for the Modal and the Cooper panel, its only two uses.

### floating-bar-organism · `FloatingBar`
Use: Contextual action bar, top-centre, shown while something is selected on the map: what is selected + actions (the alternative is Secondary M, then one Primary M; SF-U3, owner Dec 9; rule 14.2) + ✕ to clear.
Notes: Multi-select shows a count and only actions valid for the whole set.
Keyboard (SF-2): an ARIA toolbar named after the selection, as `ToolGroup`: one tab stop; ← / → (mirrored in RTL) and Home / End move across its buttons and ✕; Esc clears the selection.
Announced (SF-1, rule 9.19): when the bar appears, or its item text changes while it is open, the item text ("675 assets") is said once, politely (`IFS.announce`); nothing on other re-renders. An `inline` bar (gallery) is not announced.

### panel-organism · `Panel`
Use: Rule 14.14. Examples: confidence rail, inspector, reading pane. Full height, a divider (not a shadow) on its edge; widths and mode rules 3.17–3.18.
Over mode (A13, owner Dec 9): a Panel over the content (`panelMode="over"`, or the rail expanded over a narrow content area) takes the floating glass in Dark too, as the Drawer: `--color-surface-elevation-1` + `--blur-glass` (level 2, rule 4.2). Collapsed rail (SF-U2): one button, expand with the status dot; no evidence button (figma-differences).
Name (SF-3): the open panel's region is named by its title through `aria-labelledby`, whether `title` is a string or a node; the collapsed rail, which shows no title, keeps `aria-label` with the title's text.

### popover-organism · `Popover`
Use: Rule 14.14 (width rule 3.17). Trigger: gets `aria-haspopup="dialog"` and `aria-expanded`; while the popover shows, a `Button` or `IconButton` trigger takes the open look (as menu triggers; 2.0.10, 11-F). Examples: detail preview, small picker, quick action list, view switcher, display settings, searchable list behind a count ("16 documents").
`size="s"` (owner Dec 8, 3-B compact popover): for small pick lists such as the chip row's "+N": 280 wide (`--layout-popover-width-s`), a compact header (8 / 8 / 4 / 12, no divider; the title Label/M/medium in `--color-text-soft`; a 16 counter in Label/S/medium; ✕), content 4 / 12 / 12; the title stays optional.
Motion: drops 2 over 100, 4 from its trigger; fades out in 50 (rules 5.1, 3.8).
Name (SF-4): `role="dialog"` is named by its title (`aria-labelledby`, a string or a node); with no title, by its trigger (the trigger keeps its own `id`, else gets one). An `inline` popover with no title takes `aria-label` or `aria-labelledby`. Focus moves to its first field, else to its title (rules 9.17–9.18), never to the trigger that names it.

### menu · `Menu`
Use: The one shared list (owner Dec 8): the items, groups, dividers, checks and keys that menu buttons (`Menu` with a `trigger` or `more`), `Select`, `MultiSelect` and `Combobox` open; it sits with `Popover` among the containers and overlays. Rules 14.9 (the list), 9.7 (keys), 3.8 (offsets). Figma: `single-select-list-molecule` and `-atom` (Selection).
Options (3-E, 3-E4, 3-E5): 1 line, or 2 lines with a `description` (pick by content; size `l` for descriptions); text in `--color-text` at rest, on hover and when picked; only the row fill marks hover (`--color-state-menu-hover`: Dark white 20, Light the normal hover) and only the check marks the pick, on the first line of a 2-line row; descriptions `--color-text-soft`, unchanged on hover.
Groups (3-E, 3-E2): `{ title }` draws a list group title (12 bold capitals, tracking +0.3, `--color-text-group-title`: Dark #999, Light core 450; extra space above, not hoverable) and the list adds a divider before every group title but the first.
Trigger: gets `aria-haspopup="menu"` and `aria-expanded`; its open look is the menu trigger open look (buttons).
Overflow icon (owner Dec 10, DD-U6): `more` draws the horizontal ⋯ (`system-dots-horizont`), as every kit overflow; Figma's vertical ⋮ swaps to ⋯ in the Figma pass.

### drawer-organism · `Drawer`
Use: Rule 14.14. Example: node details on the map. Three states (SF-U1, owner Dec 9; the Cooper chat's logic, orb → small → large): folded (header only), small (380, `--layout-region-panel`) and large (600, the large panel width `--layout-region-panel-l`); a second header button switches small ↔ large (`size` / `defaultSize` / `onSizeChange`, `resizable`). It never fills the content area. `floating` sits one `--layout-float-inset` in, below the header and above the context bar (rule 3.18).
Blocking (SF-5, rule 14.14): `dismissible={false}` hides ✕ and collapse, and Esc and the overlay click do nothing; the screen closes it (`open={false}`) when the task is done. Informative: `collapsible={false}` (close only); actionable: the default (collapse + close).
Motion: slides in from its edge over 200; slides back out in 100; reduced motion fades (rules 5.1, 9.11).
`actions` (node, Dec 10): header controls before the drawer's own buttons, as on `Panel` (the notification tray's "Mark all as read" + filter).

### canvas-background · `CanvasBackground`
Use: The infinite, pannable, zoomable ground plane for map-first and node-graph views (Value framework, Explore map).
`baseMap` dark | light | imagery (G3): what the map image is, so map glass picks black 40 (matches the theme) or black 85 (doesn't); an `image` with no `baseMap` is undeclared and takes the safe black 85 (rule 4.2).
`summary` (SF-6, Dec 10): a short text of what the canvas shows ("12 nodes in 3 columns, 2 with errors"), visually hidden and the canvas's description (WCAG 1.1.1).
Don't: Document-flow pages — those use the 12-column grid.

### move-and-drop-background · `DropZone`
Use: Dashboard edit mode: widgets become draggable tiles and the background shows the dashed drop zone.

## Data Display

Place `content-card-organism`, `stat-card-organism` and `table-card-organism`. Status, table and activity sets go atom → molecule → organism; place organisms and molecules.

### badge-atom · `Badge`
No fill (DD-1, Dec 10): `color="ghost"` (Figma Color=Ghost, S only); `"false"` / `false` still work until 3.0.
Use: A small read-only marker of a category attached to another object (Critical / Recommended; a goal, a type, a tag); for status use `Indicator` (or `Status` for risk, readiness, approval) (owner Dec 10, Badge-1). Badge colours are category colours, rule 1.1; the colour props (status words included) keep working. Heights S / M / L = ladder xs / s / m (rule 3.5); S is the code default since 2.0.7 (was M). Rules 2.10, 1.1.
Width (owner Dec 10, 6-C): at most 12.5rem (200); a longer label ends in an ellipsis and the full text shows as a tooltip (the native `title`, string labels, only while cut: a badge is not focusable, so the kit Tooltip can't be used). The DOM text stays whole, so screen readers read the full label.
One neutral badge, the white look with no edge (owner Dec 10, Badge-2; supersedes 6-D): its fill is `--color-background-badge-neutral` (Dark `--color-background-neutral`, Light `--color-background-neutral-soft`). `color="black"` is a deprecated alias of white until 3.0 (draws the white look, warns once); `borderless` has nothing left to drop.
Red and info badge text read their own roles, `--color-text-badge-danger` and `--color-text-badge-info` (owner Dec 10, 7-B1 B): one palette step stronger than the shared text role (Dark red danger 300; Light red danger 700, info info 800; Dark info = `--color-text-info`), so a badge keeps 4.5:1 on a hovered or pressed table row, where its see-through tint stacks on the row fill.
Badge = category, `Indicator` = status (owner Dec 10, 6-H): `indicator` (the badge's own status dot) is deprecated until 3.0 (still drawn, warns once). Put an `Indicator` (dot + label) next to the badge instead.
Don't: The primary content (→ text). Don't badge everything. Don't put a status dot in a badge (→ an `Indicator` next to it).

### avatar-atom · `Avatar`
Use: The avatar face (initials colour, image, Cooper); building block.

### avatar-organism · `Avatar`
Use: A person or Cooper anywhere in the UI (header user menu, cards, comments).
`AvatarGroup` (owner Dec 10, DD-U1 + DD-A2; part of Avatar, Figma's Usage text): several people in a fixed width. At most `max` avatars (default 4), overlapping slightly, each with a ring of the surface colour (`--avatar-group-ring`, default `--color-surface-primary`), then a "+N" chip the size of the avatars (Label medium, `--color-background-neutral-soft`) named "and N more". "+N" is a button that opens the compact `Popover` listing the hidden people (avatar + name). Props: `people` (Avatar props: `name`, `initials`, `type`, `src`), `size` (as Avatar), `max`, `onPersonClick(person, index)` (optional: the avatars and listed people become buttons), `label` (the group's name, default "People"; also the popover title). The group is `role="group"`; each visible avatar keeps its name for screen readers.

### cursor-atom · `CollaboratorCursor`, `LiveCursors`
Use: Live multiplayer cursor with name label; one stable colour per user (rule 10.1). Real positions (`positions`, or `x` / `y`) follow each update in 100 ms; `simulate` (made-up movement) glides 1.4 s, for demos only (rule 5.1).
Figma refresh (Dec 10): cursors are hidden from screen readers (`label` makes one a named image; DD-8); a person off the visible layer is parked at its edge with the pointer turned toward them (DD-5); a cursor fades out when the person leaves or goes idle (`idle`; reduced motion: no fade; DD-6); "{name} joined" / "{name} left" is announced politely, gathered over a second (DD-7).

### content-card-organism · `ContentCard`
Use: Every content card (content, selectable, settings, link, media; rule 14.8); vary it with props. A form is a title and fields on a ContentCard, sign-in too (FormCard retired, 2-F, Dec 8): `title`, the fields in `bottom`, the actions after them (Cancel tertiary, the primary last; rule 14.2). A slot's children can shrink (`min-width:0`), so a form column never grows past the card (Dec 8). M in primary areas, dashboards and full-width lists; S nested in drawers, side panels, popovers and dense lists. Short info beside the title ("9d left", a count, a date) goes in `meta`, not the description (rule 14.17).
Clickable (5-C, owner Dec 9): with `onClick` or `href` and buttons (or slots, a control, the icon button), the card uses the stretched-target pattern, as NodeCard, FileCard and NotificationCard: the title is one real link (`href`) or button (`onClick`) stretched over the card, and the other buttons sit beside it as their own tab stops; never a button inside a button. No visual change. One main action per card; the title says where it goes; 1–2 extra buttons at most; no second link to the same place.
Title (CD-3, rule 2.12): a string title stays on one line with "…"; when it is cut, the kit `Tooltip` shows the full title on hover and on keyboard focus (the open button, the card, or, on a card that does nothing, the cut title itself, which then takes focus). A node title keeps its own layout.
Control (CD-1): a `Checkbox`, `Radio` or `Switch` in `control` with no label of its own is named by the card title (`aria-labelledby`); give it children or `aria-label` only when its name is not the title.
Drag (CD-4): `draggable` makes the card a real drag source (HTML drag; `onDragStart` / `onDragEnd`) with the drag look while it is dragged, and a keyboard move as the chart card's (rule 10.2): the card is a tab stop, Space picks it up, the arrow keys move it one grid step (`onMove({ col, row })`), Space drops it, Esc cancels (`onMoveEnd({ col, row, cancelled })`), every step announced. Where it lands is the screen's job (Figma draws the Drag state only). A draggable card with `onClick` always uses the stretched target.

### stat-card-organism · `StatCard`
Use: One key metric, or a row of them: title + value + optional trend or badge; `compare` for from → to. Size M by default (Nov 25) and the only size on dashboards and in the widget builder, there with the description inline; `size="s"` for dense page layouts (rule 2.6). Read-only: no hover, focus, selected or disabled; only a loading skeleton. Type: rules 2.4, 2.6.
Dashboards and the widget builder (Nov 25): one variant only, `size="m" descriptionPosition="inline"` (never mixed with below-description cards or with S). Its height comes from its content (`--space-inset` all round, title → value `--space-inset`) and is the dashboard row unit `--size-data-viz-row` (116 / 100 / 84). The description (inline or below) is `--color-text-soft`; keep inline descriptions short (they never wrap or truncate).
Edge (B1, owner Dec 9; replaces A13's "no edge"): the thin inside line at rest that every card draws (rule 4.2). It is read-only, so no hover or selected look depends on the edge.
Screen readers (CD-5, WCAG 1.4.1): the trend is read "Up 3 %" / "Down 3 %" (hidden text before the value; the arrow alone shows the direction on screen) and the `compare` arrow as "to".
Row of stat cards (B7, owner Dec 9; Figma stat-cards-row 12:104002): `StatCard cards={[...]}` draws the row, equal width on the grid: `rows={1}` every card on one line, `rows={2}` two per line. StatCard and the row are one component; `StatCardsRow` (the old row) is a deprecated alias until 3.0 (warns once).

### marker-atom · `TimelineMarker`
Use: Timeline marker (icon/avatar circle); building block of `activity-organism`.

### connector-atom · `TimelineConnector`
Use: Line between timeline markers; building block.

### activity-organism · `TimelineItem`, `Timeline`
Use: The timeline base: build any activity/timeline entry type from slots (rule 14.8).

Legacy cards (rule 14.8). Legacy sets with no kit component: question-card, portfolio-card, submodel-card, impact-usage-card, photo-item, photo-gallery, capex-card, create-card, duplicate-framework-card. Kit-built legacy cards follow.
Recipes for the legacy sets (K13, owner Dec 8; CD-20, Dec 10): build them from kit parts, no new component.
- portfolio-card (1440:5847): `ContentCard` with the portfolio name as the title (link to the portfolio), one cut-off line of key figures as the description ("$2.14B · 87 investments · …"), and a `Badge` at the end for its mode ("Auto-action"); loading = the ContentCard skeleton.
- create-card (1557:2849): `ContentCard` with `onClick`, the title saying what it does ("Upload a document") and a description of what happens next; the arrow shows on hover; disabled gives the reason (rule 9.10).
- duplicate-framework-card (2479:26951): `ContentCard` with a `Checkbox` in `control` (named by the title) for picking one or several frameworks; disabled gives the reason.
- capex-card (2095:9245): a folding `ContentCard` (caret + title + `Checkbox` in the head; open: description, a `Badge` for the goal it aligns with, then sections of `StatCard` S values and label / value rows).
- impact-usage-card (1440:5297): `Status kind="readiness"` for the state plus a `ProgressBar` (with its value) under a title; no card of its own.
- submodel-card (2670:6376): the `NodeCard` family on the canvas; in a side list, `SidebarNodeCard`.

### version-card · `VersionCard`
Use: A version entry with change list.
`onClick` (CD-15, Dec 10) opens the version: one button stretched over the card (`openLabel`, default the label), with the focus ring; the buttons sit above it. Without it the card has no hover or pressed fill.

### file-card · `FileCard`
Use: An uploaded document.

With `onClick` (2.0.7, final audit M4) the open action is one button stretched over the card, the actions its siblings; the loading card is `role="img"` ("Loading {name}"). Pressing it shows the `--color-surface-raised-pressed` step (CD-14, Dec 10).

### stat-capital-flow-card · `StatCard compare`
Use: Capital-flow metric.

### collaborator · `Collaborator`
Use: A collaborator row with invite status (the collaboration panel's own row is `CollaboratorRow`, a pattern part). A specific component (Figma lists it under Specific; CD-19, Dec 10), not a legacy card.
The row is a group named by the person, not a tab stop; its role select and buttons are the actions, and the row shows the focus ring while one of them has keyboard focus (CD-13).
Not clickable (owner Dec 10, CD-U3): the row has no Pressed state; Figma's Pressed variant is dropped (Figma clean-up list).

### user-card · `UserCard`
Use: An assigned person / owner. The badge follows `type` by default: "Assigned" / "Owner" (CD-12). With `onClick` the open action is one button stretched over the card, Edit its sibling (CD-11). `draggable` and / or `onMove` / `onMoveEnd` make the handle a "Move {name}" button with the keyboard move (Space, arrows, Space, Esc; announced; CD-10).

### source-card · `SourceCard`
Use: Evidence/source behind a Cooper answer. `date` sits at the end of the head row in soft text (CD-16); `content="image"` shows `src` with required `alt` (CD-17; a map thumbnail comes with the phase 2 Explore panels).

### sidebar-node-card · `SidebarNodeCard`
Use: Draggable node in a side list, dropped onto the canvas. A specific component (Figma lists it under Specific; CD-19, Dec 10). `onAdd` (CD-9): Enter, Space or a click places the node without dragging and announces "{title} added to the canvas" (`addedMessage` to change or silence it).

### node-card · `NodeCard`
Use: The node on the framework/map canvas — the named exception that earns its own component because of canvas behaviour (drag/connect, map-tied selection).

Structure (2.0.7, final audit M4): selecting is one `aria-pressed` button stretched over the card (`.ifs-node-card__main`, named "{type}, {title}", e.g. "Strategic objective, Grid reliability"; CD-6, Dec 10); Open, Delete, the checkbox and edit buttons are its siblings. The skeleton is `role="img"`.
Move (CD-7): with `draggable`, `onMove` or `onMoveEnd` the handle is a "Move {title}" button: Space picks the node up, arrows move it one step, Space drops, Esc cancels, each announced. Pressed (CD-8): a solid node keeps its type fill and its edge steps up to `--color-border` (`state="pressed"` in the gallery).

### approval-chain-timeline · `ApprovalChain`
Use: One step in the display-only approval history in `ActivityPanel` (rule 14.9).

### version-history-timeline · `VersionHistory`
Use: A version-history entry.

### activity-timeline · `Timeline`
Use: Activity feed entry.

### status-indicator-atom · `Indicator` (no text)
Use: Colour-only dot for category/identity (legend, series marker, online dot); rule 1.1. `neutral` is the readable grey (`--color-icon-softer`). It is `Indicator` with no children (G6-6, owner Dec 10; was `StatusIndicator`, an alias until 3.0 that keeps `state`, `stroke`, `label`): give it a `label` for screen readers, or `aria-hidden` when a word next to it carries the meaning (rule 9.3).

### status-risk-atom · `Status kind="risk"`
Use: Icon + colour status for risk, health or process state; the default for meaningful status.

### status-readiness-atom · `Status kind="readiness"`
Use: Readiness/completion gates: ready, passed, waiting, not begun (StageProgress stages, checklists, approval gates).

### indicator-molecule · `Indicator`
Use: Dot + text status label (e.g. "● Active" next to a page title), or the dot alone with no text (above). Types: the status words (rule 1.1; hue words still work); `archive` = neutral dot + `--color-text-softer`.
`announce` (opt-in, DD-4, Dec 10; also on `Status`): when the status changes or leaves loading after the first render, the new label is announced once, politely (WCAG 4.1.3). Use it where the change matters while the user is on the page.

### status-readiness-molecule · `Status kind="readiness"` (layout row)
Use: Labelled readiness row (label + readiness icon/text).
Notes: the text at the row's end is `end` (2.0.7; `right` still works, deprecated until 3.0, rule 11.4); or `indicators` for XS status indicators.

### status-risk-molecule · `Status kind="risk"` (layout chip)
Use: Interactive risk status chip on cards, rows, assets.

### status (Patterns 12:210060) · `Status kind="approval"` (layout mark)
Use: The 32 state mark in the approval chain's first column: approved, needs revision (rejected), awaiting (time to notify), not acted yet (empty).
Notes: One `Status` for all three (G6-7, owner Dec 10): `kind` risk | readiness | approval sets the words and marks, `layout` chip | row | mark where it sits (default per kind: chip, row, mark). `RiskStatus`, `ReadinessStatus` and `ApprovalStatus` are aliases until 3.0. One icon table, each mark one meaning (rule 1.1): `status-success-filled` done / approved · `status-warning-triangle-filled` at risk · `status-error-filled` failed / blocked / rejected · `clock-filled` waiting on a person · dashed ring in progress · dotted ring + dot the current step · `status-neutral-filled` no state yet (not acted, not begun) · a skeleton circle while loading. The approval timeline marker (`ApprovalChain`) reads the same table.

### hotkey-atom · `Hotkey`
Folded into the Interaction foundation (owner Dec 7): see Interaction → Keyboard shortcuts (where each shortcut shows, how to write it, rule 8.41; the rules, 9.18). The kit keeps `IFS.Hotkey`, the key label inside the CircularMenu direction buttons.

### counter-atom · `Counter`
Use: Numeric count on tabs, chips, segmented controls.
With `indicator` the dot is also said in words after the number, `indicatorLabel` (default "new": "12, new"; DD-19, Dec 10).
Size (owner Dec 10, 6-E): the counter hugs its text, no fixed 18 / 24 box. S = Label/S/medium (`--font-label-s-medium`), M = Label/M/medium (`--font-label-m-medium`); the height is the line height, `--space-150` at the sides, never narrower than tall. Both follow density. Every counter in the kit (DataCounter, the tab, select, popover and node-card counters) shares this one shape.
Maximum (owner Dec 10, 6-F): exact up to 999; from 1,000 compact in the user's language (1.2K, 12K, 120K, 1.2M), with the exact number ("1,548") in the accessible name and a tooltip. Not "99+" (99 is too low). `exact` shows the full number where it must. Tables keep exact numbers (they don't use Counter).

### table-sort-atom · `Table`
Use: Per-column sort control; one active sort at a time, active column shows ↑/↓. No disabled state (DD-U5, owner Dec 10): a column that can't sort has no sort control; Figma's Disabled variant is dropped.

### table-filter-atom · `Table`
Use: Per-column funnel filter, composable with tab filters.
`ColumnFilter` (2.0.11): everything applies at once (owner Dec 8, rule 14.5): chips on click, From / To on Enter or leaving the field, the custom period on its second click; no Apply or Reset, Clear all resets. The body scrolls under the fixed header with an edge shadow (SO-20, `maxHeight`); the filter count (and `resultCount`) is said politely (SO-21). It is `FilterPanel`'s `column` kind (one surface, SO-U5): `<FilterPanel kind="column">` takes the same props, and the `ColumnFilter` name keeps working. It filters its own column only, with no link to other filters (owner Dec 8).


### filter panel · `FilterPanel`
Use: The filter surface for a map or a special table that needs filters beyond its columns (rule 14.5; tables filter with their column filters). Same list surface as `ColumnFilter` (2.0.11; Figma Filter 15494:12716).
Kinds: `column` (the column filter, same props as `ColumnFilter`; SO-U5) · `simple` (chips, instant, "All" first) · `categories` (labelled chip groups, instant: groups combine as AND, multi groups as OR, a single group returns to its `defaultValue` such as Sort by "Newest"; an active group has its own ✕; SO-17; a group with `kind: 'sort'` is a sort, not a filter: it never adds to the count, FP-2) · `fields` (instant, owner Dec 8; was deferred, SO-18: `children(values, set, errors)` draws the fields; a pick applies at once, a typed value on Enter or leaving the field; `validate` errors show and keep an invalid value from applying, Enter moves focus to the first, rule 14.4; no Apply or Reset).
Common: header with the count (filter values only; sorts never count, FP-2) and Clear all, a scrolling body under the fixed header with edge shadows (`maxHeight`, SO-20), the count and `resultCount` said politely (SO-21).
### table-header-molecule · `Table`
Use: Sticky column header: short, muted labels in sentence case; align to the column's content.

### table-cell-atom · `Table`
Use: Every table cell; pick Type by content. Text start-aligned, numbers end-aligned with consistent decimals, dates start-aligned in one format. A missing value renders "—", read "No value"; zero is never a dash (rule 8.25).

### group-row-molecule · `Table`
Use: Collapsible group row in a grouped table (`groupBy`). Three states: open (caret down, rows shown), collapsed (caret, rows hidden), locked (lock icon, can't open, a short `note` says when it opens). The end of the row shows the row count, or a status (`groupInfo` → `end`). The screen decides each group's state; groups don't have to open one after another. `headerPerGroup` puts the column header under each open group (sectioned table).

### content-row-molecule · `Table`
Use: A table row (header or content) holding cells.

### table-card-organism · `Table`, `DataTable`
Use: Every data table (`Table`; `DataTable` adds the Table pattern's behaviour). Rules 3.7, 3.22, 14.6–14.7. Selected rows: a 2 outline (rule 1.1; the row open in the preview, `selectedId`). Ticked rows (DataTable `selectable`, DD-A5, owner Dec 10): a checkbox column, the selected fill and a batch bar in the toolbar's place (Table pattern rule 18).
Figma refresh (Dec 10): a column with no `width` takes its width from its type (rule 3.22; DD-10); `loading` (+ `loadingRows`, default 5) draws skeleton cells shaped by column type with `aria-busy` (DataTable passes its `loading`; DD-13); a column `hint` adds a 16 question-hint button ("About {title}") after the title with the text in the kit Tooltip (DD-14).

### notification-card · `NotificationCard`
Use: Notification tray card, updates only (owner Dec 10: no "Action required", no critical mark, no buttons; to-dos live on Home; the old props `critical`, `status`, `actions`, `actionRequired`, `actionLabel` do nothing and warn once). Type = what happened (`grouped` gives the Cooper avatar); Read = the unread dot and a hidden "Unread" (the same text colours in both; CD-U2); a card turns Read once it is opened (the screen sets `read`; CD-A1, Dec 10). The same layout as the toast notification with an avatar (A17, owner Dec 9): title Label/M/medium, avatar 32, standard inset. No close; it keeps details, place, time and the unread dot.
Notifications handover (acAfLbn5qy49dNNMouadUR, Dec 10): fill `--color-surface-notification` (hover `-hover`, pressed `-pressed`; owner Dec 10: Dark white 10 → 15 → 10, Light white 60 → 75 → 50, owner Dec 11), one step lighter than a raised card, wherever the card shows (the tray, Home's activity list). Place and time `--color-text-soft`. `tag` shows the category ("My work", "Mentions", "Collaboration", "Follows") in the title row; leave it out inside a category tab. Title 2 lines at most, details and place one line each, then … (the ID comes first, so it stays visible). **Unavailable** (`unavailable`: the item was deleted; handover 2:118507, e.g. "L. Nguyen deleted INV-2025-0733" · "Removed from the plan"): the kit's disabled look (rule 7.1 table), never opacity (rule 1.4): the disabled fill, `--color-text-disabled` / `--color-icon-disabled`, the "Unavailable" tag, no dot, no hover, not clickable. **Grouped** (`group`): several updates on one item are one card with a stack of two layers behind it (`--color-surface-notification-layer`: Dark white 15, one step above the card; Light white 20, below the white 40 card, closer to the tray (owner Dec 10); the counter on the avatar is solid, `--color-background-notification-count`, Dark core 150 / Light white. Dark white 15 reads as clearly as Light; Light the card fill), each 12 (`--space-300`) lower and narrower on each side; always two layers, however many updates; the counter on the avatar (`count`) gives the number. Clicking the collapsed card expands it (its title is the expand button, `aria-expanded`; `expanded` / `defaultExpanded` / `onExpandedChange`); a Tertiary S "Show less" with the chevron up, at the end of the group's top line (owner Dec 10: never at the bottom, so nobody scrolls to close a group), collapses it and returns focus to the card; cards inside an open group drop the item code from their place line. Two layouts, picked by `summary` (owner Dec 10): **plain stack** (no `summary`): the card is the newest update as written, `group` = the others (`count` defaults to N); expanded, a small heading with the item name (`heading`, default the first part of `meta`, e.g. "INV-2025-0842"; Label/S/medium, no capitals) with "Show less" at the end of that line, then every update as its own full-width card (own hover and click), 8 apart. **Cooper summary** (`summary` = its title, or an object of card props; the old `type="grouped"` also means this): `group` = all N updates; expanded, one panel in the card fill with no hover of its own: the summary on top as a row (the nested rows' shape, padding and hover; its `onClick` opens the item), "Show less" right under it at the end (the only way to collapse it), then the updates nested inside (a card in a card), 8 in and apart. Collapsed, the dot shows while any update is unread; expanded, each card shows its own. Reading (owner Dec 10): expanding a group reads it (`onGroupRead(group)`; it replaces the handover note that expanding never changed the dots); no per-card read button (owner Dec 10: not in Figma, not wanted); opening an item reads it; Mark all as read reads everything in view. Expanding or reading never changes the count, order or headline; reading an update removes only its dot.
Notes: Sits loose on the page, outside any documented frame.

## Data Visualisation

Build charts from the base atoms and a core chart type inside `DataVizCard` + `DataVizHeader` (rules 14.8, 10.1; the data viz rules are section 10, decided Nov 24, built in 2.0.6).

Base (building blocks; atoms/molecules) and chart containers:

### data-viz-card-organism · `DataVizCard`
Use: The card that holds any chart on a dashboard; Drag for dashboard edit mode.
With `onClick` (2.0.7, final audit M4) the title is the one button, stretched over the card; the actions are its siblings.
Anatomy (`variant="chart"`, drawn by every core chart; rule 10.2): inset on all four sides, stack gap between header · plot · legend. Header (items 9 and 11, Nov 25): `title` (H4, `--color-text`) with an optional one-line `subtitle` (Body/M, `--color-text-soft`, ellipsis + full text on hover) under it · the chart's own control · [hover / focus: Edit with Cooper (its own button on cards 416 px and wider; the first ⋯ item below that), ⋯ (Move, then `menuItems`), `actions`] · Chart / Table switch (icon-only `SegmentedControl` M, when `onViewChange` is set) · Evidence button (always visible). The 6-dot drag handle sits in the start inset on hover / keyboard focus; the title never moves. `description` is screen-reader text (`aria-describedby`, and the top of the table view), never shown on the card (with the table view it is the text alternative, WCAG 1.1.1; there is no visible setting, removed Nov 30).
Moving (item 9, `movable`, default true): drag from the whole header (grab cursor, 4 px threshold, buttons excluded; `onDragEnd({ dx, dy })`); keyboard: the card is a tab stop, Space picks it up, arrows move one grid step (`onMove({ col, row })`), Space drops, Esc cancels (`onMoveEnd({ col, row, cancelled })`); "Move" in ⋯ does the same; every step is announced. Where the card lands is the dashboard pattern's job (phase 2).
Size (rule 10.3): `size` default (`--size-data-viz-card`, 3 dashboard rows + 2 page gaps: 380 / 332 / 284 at a 16 gap) | large (2 default cards + the page gap); the plot fills what is left (and the subtitle line when there is none). `autoHeight` for the `height` escape hatch; `bare` fills its frame. `legendPlacement` below | beside (pie, donut). `hideControls` hides the switch and Evidence (no data, rule 10.10).

`legendPosition` (below | beside, 2.0.7) is the one name, as on the charts; `legendPlacement` is its deprecated alias until 3.0 (release.md).
### data-viz-header-molecule · `DataVizHeader`
Use: Chart title row with optional view toggle or button. `viewSwitch` sits after the hover row and before `slot` (Evidence), so it never moves when the hover row shows. `subtitle` (chart card): one line under the title; the controls stay on the title row (`.ifs-dv-header__controls`).

### data-viz-modal-organism · `DataVizTooltip`
Use: Chart tooltip / info pop-up showing exact values on hover.
Notes: `variant="chart"` is content-sized (12–20rem); charts place it beside the mark, 8 away, end side first, or above it when neither side has room (rule 10.6); it follows the pointer across the data, swaps to the next point, stays while the pointer is over the plot, Esc closes it (rule 14.11, chart version). Rows: `items` = [{ label, value, color, shape }], `shape` square | line | dashed | dot = the legend swatch of that series. Swatches show only when more than one row has a colour. Spacing: `--space-inset` start and end, `--space-300` top and bottom, `--space-150` title → rows, `--space-100` between rows.

### indicator-atom · `DataVizIndicator`
Use: Target/selection marker on a chart (e.g. bullet-chart target).

### value-label-atom · `ValueLabel`
Use: Axis or data value label.

### line-atom · `DataVizLine`
Use: Gridline / reference line; dashed for reference lines and the peer median. A dash never means forecast or plan: forecast is unmarked and a plan on a line is a thin 1 px line in the strong neutral (rule 10.13, decided Nov 27). Chart reference lines (budget cap, target, threshold), actual, plan and forecast: rule 10.13.

### legend-swatch-atom · `LegendSwatch`
Use: One legend entry (`LegendSwatch`; `Legend` for a whole legend). Rules 10.1, 10.5.
Notes: `shape` (2.0.6) matches the mark: square (bars, areas, slices, cells, default) · line · dashed (lines) · dot (scatter). `color` = a categorical slot (1–12), `'other'`, `'neutral'` or a data-viz token. Hover only; a hovered entry dims the other series.

### bar-atom · `DataVizBar`
Use: One bar; Background = the meter track. `color` = a categorical slot (default 1); hover keeps the colour, Out of focus dims it (Dark darkens, Light mixes with the card; never transparent, rule 10.6).

### grouped-bar-molecule · `DataVizGroupedBar`
Use: Grouped bars: compare series across the same categories (4 or fewer read best, rule 10.9); Progress=True = meter bar against a max. Segments take the categorical slots 1, 2, 3 … in order.

### donut-chart-atom · `DonutChart`
Use: Building block of `DonutChart` (share of a whole); legend and labels: rule 10.5.

### radar-chart-atom
Use: Comparing 3–6 options across 5–8 criteria; hover dims the other polygons, never transparent (rule 10.6).

### progress-bar-molecule · `ProgressBar`
Use: Linear progress for measurable work (uploads, steps). `value` takes the real value, any number 0–100 (DV-U7, owner Dec 10): Figma's fixed steps (0, 10, 20, 40, 50, 60, 80, 100) are drawing variants only; never round a value to them.
Long tasks (owner Dec 10, 6-B; rule 8.23: over 10 s, say what and how far): `title` (Label/M/medium, `--color-text`, above the bar at the start; it names the progressbar, else `label`), `valueText` (at the end of the same row, `--color-text-soft`, tabular, e.g. "520 of 1,240"; absent with `showValue`, the % shows there), `helper` (Body/S/regular below, `--color-text-soft`), `indeterminate` (unknown length: a ~30% segment slides from start to end, looping; with reduced motion a still partial bar; no `aria-valuenow`), `status="error"` (the bar keeps its value, the fill `--color-icon-danger`, the helper `--color-text-danger`). No success state: a toast says it finished. With none of these it is the plain bar as before.
Track (owner Dec 10, 6-R1 E): bar and ring share one track, `--color-border` (the line role) in both themes (Light 1.61, Dark 2.04 on cards; tertiary was 1.17 / 1.59, too faint). The gauge track is group 8 (8-G1) and may follow later.
`announce` (opt-in, DV-1, Dec 10): a polite live region says the label and the milestone once each at 25, 50, 75 and 100 %; nothing while indeterminate.

### progress-ring-molecule · `ProgressRing`
Use: Circular progress in tight spaces (cards, KPI tiles).
`showValue` (DV-2, owner Dec 10; off by default): the rounded % beside the ring at the inline end (`--space-100` gap, Label/M/medium, `--color-text-soft`, tabular), hidden from screen readers (the ring has `aria-valuenow`). `announce` as on ProgressBar (DV-1). The track is `--color-border`, shared with the bar (6-R1 E).

### evidence-strength-bar-molecule · `EvidenceStrength`
Use: Strength of evidence behind a Cooper recommendation, mapped to Reject/Review/Approve.

### sankey-header · `SankeyHeader`
Use: Column header of a Sankey chart; building block.

### sankey-atom · `SankeyNode`
Use: One Sankey node; building block.

### sankey-chart · `Sankey`
Use: Sankey canvas body; building block of `sankey-organism`.

### sankey-organism · `Sankey`
Use: Flow: how a total splits through stages (budget allocation, value decomposition, goal → objective → model lineage); band width = value.
Figma refresh (Dec 10): `compact` (the 24-high strip, Figma Expanded=False) and the zoom ruler under the strip (`ruler`; NV-14); column names in `--color-text-soft` (NV-15: at least 4.5:1 on page, card and card in card, Dark and Light); focus highlights a path as hover does and a source block is a tab stop (DV-10); with `onNodeClick` nodes are buttons, Enter / Space (DV-11); with more than one source block a period legend under the strip (each source's colour and `period`; DV-13); the body scrolls when the content is taller than `height`, strip and Fit stay put (DV-14); `node.disabled` is passed on (DV-15).

### timiline-phase-molecule · `TimelinePhase`
Use: One phase row of the Gantt; building block.

### timeline-chart-organism · `TimelineChart`
Use: Gantt: tasks/phases on a time axis (e.g. investment phases across a 5-year plan); shows sequential vs parallel work.
Notes: A phase row expands and collapses with a caret `IconButton` S; the phase name is plain text, not a button (rule 6.2).
Figma refresh (Dec 10): the phase header can take `sort` + `onSort`, `filter` ({ applied, onClick }) and `hint`, all off by default (DV-16); a bar is focusable and shows the kit Tooltip with its name and "start – end" on hover and focus, the other bars dim (DV-17); rows take the hover fill (DV-18); each phase and task row says its dates in hidden text, "Q1 2027 to Q2 2027", from the axis or `startLabel` / `endLabel` (DV-19).
The DS timeline / Gantt (owner Dec 10, DV-A1): Catalyst needs it for investments, so it is in the DS (rule 14.16 no longer lists it). Editing in the chart (dragging or resizing bars) is not built yet: open: editable timeline (owner Dec 10), to design in group 9.

Core chart types. All share the states Default, Hover, Cooper, Loading, Empty (no data), No results and Error, each at the card's height (rule 10.10; `state`, `onRetry`, `onClearFilters`), and the props `title`, `subtitle`, `description` (screen-reader only), `size` (default | large), `valueTicks` (2–8 value-axis intervals, default 4), `view` / `onViewChange`, `onCooper`, `onEditWithCooper`, `actions`, `menuItems`, `movable` / `onMove` / `onMoveEnd` / `onDragEnd`, `bare`, `height` (escape hatch), `legendPosition` (2.0.7: `below` | `beside`; unset = the type's default, rule 10.5). Column, bar, grouped, stacked, line and area charts take `references = [{ value, label }]`: dashed `--color-border-strong` lines labelled at the end, in the legend and the table (rule 10.13). Give the same entity the same `color` on every chart of a screen (rule 10.12). Series take the categorical slots in order (keep it to 8: guidance; lines colour up to 12; stacks and slices fold into "Other", rule 10.7). Types with no kit component: radar (box plot and treemap are built, marked Beta).

### chart-column · `ColumnChart`
Use: One measure across few or time-ordered categories ("which is biggest"); zero-based, one colour (slot 1). Legend only with a reference or plan (one series = no legend); the radius sits on the end away from the baseline. Bars are always solid: forecast is the default and unmarked (rule 10.13, decided Nov 27). `forecastFrom` (the last actual point, index or label, as `LineChart`) draws a "Today" line after that column and a faint "Actual" zone behind the past columns; the tooltip says "Actual" and the table marks those rows "(actual)" (the words are props, whole strings for translation: `actualLabel`, `todayLabel`, `actualSuffix`). `plan: <number>` on a datum draws the plan as a short line across that bar in the strong neutral (`--color-text`), named "Plan" in the legend (a flat line key), tooltip and table; the value axis includes it. Deprecated: `forecast: true` and `plan: true` (both draw a normal solid bar; without `forecastFrom`, Today stands before the first `forecast` datum) and `forecastLabel`.
Peer range (DV-22, Dec 10; also on `BarChart`): `range = { low, high }` on a datum draws a `--color-data-viz-band` band behind the peer-median tick, named "Peer range" in the legend, tooltip and table (rule 10.13).

### chart-bar · `BarChart`
Use: Horizontal bars for many categories, long labels or rankings (sort biggest → smallest). Also the answer when column labels would need rotating (rule 10.4).

### chart-grouped-column · `GroupedColumnChart`
Use: A few series side by side per category; every series and group is drawn (4 or fewer read best), legend below, consistent series order; bars at least `--size-data-viz-bar-min` with a 1 gap and groups at least `--size-data-viz-group-gap-min` apart, otherwise the plot scrolls sideways under a fixed value axis (rule 10.9). `forecastFrom` adds the Actual zone and the Today line, and `plan: <number>` on a datum a plan line across the whole group, as on `ColumnChart` (DV-N1, Nov 30; off unless the screen sets them; rule 10.13).

### chart-stacked-column · `StackedColumnChart`
Use: Composition of a total per category; the one stacked-column component (rule 10.9). Up to 8 named segments + one grey "Other" (5 or fewer read best), most important on the baseline, a 1 card-colour gap, only the outer end rounded; legend below in stack order; the tooltip lists the named segments top to bottom, then "Other" with its total and each folded series under it. `levels` (2.0.7, rule 10.7): each column is a group with levels inside: the group's dark slot on the baseline and its family's ramp upwards (every other step up to 4 levels, every step up to 8, then Other); the legend shows the levels in the hovered column's ramp. `forecastFrom` adds the Actual zone and the Today line, as on `ColumnChart` (DV-N1, Nov 30; off unless the screen sets it; rule 10.13).

### chart-line · `LineChart`
Use: Change over time — spend/burn tracking, actual vs forecast (every line solid; forecast is unmarked, rule 10.13), trend and rate of change. `endLabels` (default on) names each line at its end; when the names collide or don't fit, a vertical legend sits on the end side of the plot (line / dashed swatches), in the order the lines end (top line first), or below when that would leave the plot under half the card (DV-N2); no points by default (`series.points`), and on hover every line shows its point at the hovered position (A34); the tooltip lists the series by value at the hovered point, highest first. Every line up to 12 has its own colour (keep it to 8: guidance); the 13th and later grey with one "Other" entry. Missing values (2.0.7): the line breaks at a gap, a lone value is a dot, the tooltip says "No data"; `connectGaps` joins across with a dotted bridge (rule 10.10). `forecastFrom` (the last actual point, index or label) draws a "Today" line there and a faint "Actual" zone behind the past points; the tooltip says "Actual" and the table marks those rows "(actual)" (rule 10.13; `actualLabel`, `todayLabel`, `actualSuffix` change the words). `plan: true` on a series draws it as a thin 1 px line in the strong neutral (`--color-text`), with a line key; `dashed` draws a dashed line: the person's choice, solid by default; the kit never assigns a dash or a meaning to it (A33, rule 10.13). `curve` (DV-U3, owner Dec 10): `"straight"` (default; period data, a straight segment never invents values) or `"smooth"` (a monotone curve along x that never overshoots a point; only for a continuous trend, never period totals; rule 10.13); the dotted `connectGaps` bridge stays straight. A KPI headline (Figma draws a big number above the plot) is screen content: the chart `subtitle` or a `StatCard` beside it, not a chart part (DV-U2, owner Dec 10).

### chart-area · `AreaChart`
Use: Cumulative volume over time; zero-based; names at the line ends, or a vertical legend on the end side when they collide (square swatches). Gaps, `connectGaps`, `forecastFrom`, `plan` series (a line, no fill), `references` and `curve` (straight by default, `smooth` for a continuous trend, DV-U3) as `LineChart` (the fill breaks at a gap).

### chart-histogram · `HistogramChart`
Use: Distribution of one measure across bins.

### chart-pie · `PieChart`
Use: Parts of one whole with few slices. Prefer `chart-donut` (documented). Legend: a list beside the chart, names only (DV-U4b, owner Dec 10; rule 10.5): a slice too small for its ring label shows its % at the end of its row, and an amount (not a share) shows in every row; `legendValue` auto (default) | none | value; share labels on the bigger slices, in white or black by contrast; up to 7 slices + "Other"; colours follow the displayed order.

### chart-donut · `DonutChart`
Use: Share of a whole; slices largest → smallest clockwise from top; the legend is a list beside the chart, names only, plus the % of a slice too small for its ring label, or the amount when the value is an amount (DV-U4b, owner Dec 10; `legendValue`; rule 10.5); up to 7 slices + "Other"; colours follow the displayed order (slot 1 = largest). One layout for every donut, whatever its slice count: the list, never names and values on the ring (DV-U4, owner Dec 10; Figma's 2–3 slice layout is not used). Hover: the hovered slice stays in place and the others dim, no pop-out (DV-U5, rule 10.6).

### chart-scatter · `ScatterChart`
Use: Relationship between two measures; clusters and outliers. Legend below (dot swatches); every point has a 24 hit area (rule 3.9).

### chart-bubble · `BubbleChart`
Use: Scatter with a third measure as size; the legend carries a size key (smallest and largest).

### chart-heatmap · `HeatmapChart`
Use: Ordered magnitude across a matrix, using a sequential ramp (`ramp` violet default | indigo | azure | teal | terracotta | rose, the ramp of the entity the chart shows; `classes` 5 or 9; rule 10.8). The legend is a scale bar below. Often the large card.

### chart-box-plot · `BoxPlotChart`
**Beta, not reviewed (owner Dec 10):** may change (DV-7; built from the Figma shots, not yet through the data-viz review).
Use: Comparing distributions side by side. Per category a box from Q1 to Q3 in slot 1 with the median line (`--color-data-viz-reference`), whiskers from min to max (outliers excluded) and outlier rings; an optional peer box beside it (`peer = { q1, median, q3 }`, the white reference colour, legend "Peer Q1–Q3 · median"). Zero-based value axis; hover or focus a category and the others dim (rule 10.6); the tooltip gives the median (with `delta`), Q1 to Q3, the outlier count and the peer median; the table view lists min, Q1, median, Q3, max, outliers and peer median. States as every chart (empty: pass `emptyTitle` "Insufficient data" / `emptyText`).

### chart-radar
Use: Profile of 3–6 options across 5–8 criteria.

### chart-waterfall · `WaterfallChart`
Use: Bridge from a start value to an end value through increments. Totals neutral; increases and decreases on the diverging pair: the better side azure, the worse side rose (`better` = `increase` default, for value bridges · `decrease` for cost or risk bridges · `none` when there is no good or bad: increases rose, decreases azure); always signed + / − (rule 10.8).

### chart-treemap · `TreemapChart`
**Beta, not reviewed (owner Dec 10):** may change (DV-8; built from the Figma shots, not yet through the data-viz review).
Use: Hierarchical part-to-whole by area. Squarified tiles, grouped by `group` (groups laid out first, then their items, so a group stays together), a 1 card-colour gap between tiles. Each group takes a family (`groups[].color`, as `StackedColumnChart levels`); its biggest item takes the family's dark colour (the legend swatch) and the next ones step up the ramp. The legend names the groups (hovering one dims the others). Name and value sit inside a tile when they fit, in `--color-text` or `--color-text-inverse` by contrast (rule 10.11); hover or focus a tile and the others dim; the tooltip gives the value (with `delta`) and its `details` breakdown; arrow keys move between tiles. The table view lists item, group, value and share.

### chart-gauge · `GaugeChart`
Use: One KPI against one reference value; the arc in slot 1, as thick as the donut ring, `--radius-mark` ends; the centre metric is the StatCard S value (rule 10.11).

### chart-funnel · `FunnelChart`
Use: Drop-off across ordered stages.

Legacy and domain charts (Chart List frame; no kit component; keys in figma.json). Built before the base; use one only to match an existing screen, otherwise build from the base + a core type. Each charts the metric in its name: chart-portfolio (by weight or budget), chart-projects, chart-strategic-objectives-breakdown, chart-strategic-objectives (five sets with the same name), chart-coverage-measure, Capex burn by quarter, chart-framework-coverage, investment value, scatter chart (use `chart-scatter`), the admin charts (chart-draft-disposition, chart-brief-to-decision, chart-cooper-findings, chart-needs-you-flags), the sponsor charts (chart-capital-by-cycle, chart-decisions-by-source, chart-benefits-realized, chart-risk-reduction) and the dashboard charts (planned-vs-actual, retained-risk-by-feeder, outage-minutes-vs-peers, capex-variance-by-project, feeders-by-outage-minutes, cost-per-km-vs-peer-range).

## Shell (pattern page)

### global-header
Use: An older 48 nav bar in some pattern screens. Use `NavBar` instead.

### nav-bar-organism · `NavBar`
Use: Level 1 navigation between product stages; one on every screen (Nav bar pattern).

### nav-bar-page-atom · `NavBarItem`
Use: One stage tab in the nav bar; building block. States (A6, owner Dec 9; the ghost buttons, as the SideNav rows): the other stages rest in `--color-text-soft` and turn `--color-text` on hover (pressed stays soft); hover `--color-state-control-hover`, pressed `--color-state-control-pressed`; the current stage (`aria-current="page"`) `--color-state-control-pressed` + `--color-text` (rule 7.1). With `href` it renders a link (rule 7.1, 4-A).

### logo · `Logo`
Use: IFS Copperleaf logo in the nav bar and log-in screen.

### sidebar-pattern · `SideNav`
Use: The ready-made L2 sidebar (rule 14.19); each stage or entity supplies its own page list.

### header-pattern · `EntityHeader`
Use: Figma's header pattern with toggles for StageProgress (Figma's show-stepper), canvas header, Cooper recommendation and collaborators; build it with `EntityHeader`.

### page-header-pattern · `EntityHeader`
Use: Level 3 page header; build it with `EntityHeader`.

### page-header · `EntityHeader`
Use: The thin header inside one entity (rules 12.1, 12.3). Was the thin `PageHeader` until 2.0.12 (B1, owner Dec 9). `variant="map"` is the Explore and Study map bar (was `ExploreHeader`, a deprecated alias until 3.0 that warns once): the small Smart Search + round filter button at the start, collaborators and comments at the end (rules 12.1, 12.6).
Notes: `onBack` + `backLabel` (2.0.7, default "Back"): the back button goes up one level and is named for where it goes, "Back to {parent}"; the name is also its tooltip (rule 14.1). An icon-only `views` switch is named by the header (group "View", each option from its icon or label).

### page-top · `PageHeader`
Use: The intro of a broad page (rule 12.1). **Name change in 2.0.12 (B1, owner Dec 9):** `PageHeader` now means this broad-page header (it was `PageTop`, a deprecated alias until 3.0 that warns once); the thin header inside one entity is `EntityHeader`. The CSS classes keep `ifs-page-top` / `ifs-page-header` until the prefix rename. DataTable's `pageTop` prop keeps its name and renders a `PageHeader`. Also the Home intro (Cooper eyebrow, no button) and the Build page (title, Tabs L and "Create ▾", no search). The description is Label/M/medium in `--color-text-soft` (NV-20).
Don't: A single object's page (→ `EntityHeader`).

### explore-header-pattern · `EntityHeader variant="map"`
Use: The Explore and Study map bar (rules 12.1, 12.6); see `EntityHeader`. `cooper` (a `CooperChip`) sits first on the end side, before collaborators and comments (NV-18).

### value-bottom-sheet-organism · `ContextBar`
Use: One entity's context documents at the bottom of the content area: Cooper's context, N Documents, upload (where: rule 14.18); read-only (no upload) once a framework is Active. The orb and prompts sit in it only so the two don't clash. Renamed from `BottomSheet` (4-E, owner Dec 9); `BottomSheet` is a deprecated alias until 3.0 (warns once). `type="documents"` is the default (`"value"` still works); `type="base"` is deprecated until 3.0: a page with no entity has no bar (4-E2), and passes AppShell `cooper={{ prompts, onPrompt, onCooper }}` so the orb and prompts (`PromptButton` M + `FtaButton`) float at the bottom end and the content gets bottom padding (`CooperFloat`).
Don't: Pages with no entity (PageHeader pages: Home, libraries, lists); the map bar (→ `MapBar`).

### explore-bottom-sheet · `MapBar`
Use: The Explore / Study map bar: map fields, zoom, last sync, map tools, the orb (B2, owner Dec 9). It reuses the bar shell. `ContextBar type="explore"` and `BottomSheet type="explore"` are deprecated aliases until 3.0.

## Content States (pattern page)

### empty-state-organism · `RegionState`
Use: Every state a region can be in when it has no content to show (G6-4, owner Dec 10; was `EmptyState`, an alias until 3.0): first run, empty, all done, error, no access, no results, loading. With content to show: heading (required) + optional icon, body, suggestion chips, one primary + one secondary action. Cause and size: rule 7.2; copy: rule 8.22. Errors (L3): a load failure shows `cause="error"` (section) in the frame of the region that failed, `size="full"` only when the whole page has nothing; partial data keeps its content with a warning `InlineNotification` above it; load errors keep the warning icon and tone, danger is for destructive actions and field validation. The look of these states is part of the phase 2 icon and small-visual language (NQ1, rules section 15); 2.0.8 keeps today's look.
The icon sits on a soft neutral radial disc (`--color-background-neutral` to transparent, both themes; G6-3, owner Dec 10).

### Skeleton · `Skeleton`
Use: One skeleton look for every loading variant (L1, Nov 24): static shapes on `--color-background-skeleton` (Figma background/elevation-1/secondary) with a slow pulse, opacity 1 → 0.5 → 1 on `--motion-loop-pulse` (1.6 s, linear); no shimmer. The class is `.ifs-sk`; every Loading variant (stat, content, file, user and version cards, avatar, badge, indicator, readiness, chart, home-row card, node card, trace solution, table cells) uses it. Reduced motion: no pulse, the shapes stay. `Skeleton` alone draws a shape, only for an owning component without a Loading variant; `Skeleton loading` wraps the component that owns the async data: it waits 300 ms, keeps the skeleton at least 300 ms, announces, then swaps in the content (G6-5, owner Dec 10; `LoadingRegion` is an alias until 3.0). The fill `--color-background-skeleton` reads `--color-background-neutral-soft` in both themes (G6-5). Which indicator, when: rule 8.23.

### empty-state-spinner-molecule · `RegionState cause="loading"`
Use: Indeterminate or shapeless waits where no layout can be previewed: the disc with the loader ring and the text below (default "Loading…"), no buttons, announced politely (G6-4, owner Dec 10). `announce={false}` drops its live role inside a region that already announces (`Skeleton loading` does this, rule 9.9).
Notes: `Spinner ring` is the bare loader ring, the building block. `Spinner` with no options keeps its old output (disc + text, polite) for the callers that use it; new screens use `RegionState cause="loading"`.

### empty-state-loading-more-molecule · `InlineLoading`
Use: A small loader and text in a line: the end of a list that is appending items ("Loading more…"), a panel row, saving ("Saving…"). Was `LoadingMore` (G6-4, owner Dec 10), an alias until 3.0.

### progress-bar-loading · `ProgressBar showValue`
Use: Measurable work (uploads, steps, known duration). For long tasks add `title`, `valueText`, `helper`, `indeterminate` or `status="error"` (6-B, see ProgressBar).

## Comments (pattern page)

### comment-input-atom · `CommentComposer`
Use: The comment input pill; modes switch without clearing the draft; Cooper mode has an orange border (attribution).

### comment-input-molecule · `CommentComposer`
Use: Input + current-user avatar; used inline on the canvas next to an anchor.

### comment-input-organism · `CommentComposer`
Use: Molecule + stacked thread indicators; used at anchored threads with history.

### comment-pin-organism · `CommentPin`
Use: Canvas anchor for a thread, attached to an entity; hover = preview only, click opens the thread.

### comment-popover-organism · `CommentThread`
Use: Full thread opened in place from a pin: header (ID, ⋯, resolve ✓, ✕), replies, input docked at the bottom.

### comment-content-card · `Comment`
Use: One reply inside a thread.

### comment-drawer-card · `CommentDrawerCard`
Use: A thread entry in the Comments panel/drawer list.

## Cooper (pattern page)

### agent-window-organism · `AgentWindow`
Use: Floating panel where Cooper surfaces recommendations and the user accepts or rejects them; opened from the Cooper badge or by Cooper itself (Cooper rule 14; when Cooper speaks first: rule 8.70).

### chat-collapsed-bar-organism · `ChatCollapsedBar`
Use: Cooper chat size S — the default when chat opens; quick exchanges.

### chat-compact-panel-organism · `ChatCompactPanel`
Use: Cooper chat size M — enlarged from S for longer threads.

### chat-full-panel-organism · `ChatFullPanel`
Use: Cooper chat size L — full workspace with folders and history. `ChatCompactPanel` and `ChatFullPanel` draw Cooper's limits line under the input, not the small collapsed bar (decided Nov 26; "Cooper can make mistakes. Check the sources before you decide.", `CooperLimitsNote`, rule 8.66; `limitsNote` false hides it only where another surface says it).

### agent-bottom-sheet
Use: Bottom sheet while Cooper is analysing.

### speaking-control-molecule · `SpeakingControl`
Use: Voice-conversation control; "Paused" stops speech while generation continues.

### text-message-input-molecule · `TextMessageInput`
Use: Text input footer of Cooper chat.

### voice-message-input-molecule · `VoiceMessageInput`
Use: Voice input: speak, pause, message auto-sends.

## Map (pattern page)

### card-asset-organism
Use: Asset summary tile (name · type · corridor) with risk indicator.

### card-layer-organism
Use: Toggle card that turns a map layer on/off.

### card-category-layer-organism
Use: Layer category card with active count ("1/5 layers on").

### map-pin-teardrop · `MapPin`
Use: Default location marker for one asset on an exact spot. Other pins on the page (`map-pin-dot`, `-square`, `-pole`, `-defect`, `-flow`) cover counts, clusters, readings, defects and direction.
Status: `MapPin` takes the five C1 words, `neutral` · `danger` · `warning` · `success` · `info` (`error` = old name for danger). Fills (G2 option B, Nov 25): neutral `--color-icon-map-pin-neutral` (#737373) and danger `--color-icon-map-pin-danger` (#e5001e) with white glyphs and counts; warning keeps its fill with a black glyph and count. The dot pin `MapPinDot` keeps a 24 px hit area by itself (`--size-target-min`; `scale` = the transform scale of a scaled preview, so the target stays 24 on screen; rule 3.9) and takes `danger` · `warning` · `neutral` (old-name aliases: `error` draws danger, `success` and `info` draw neutral; rule 1.1).

### map-status-risk
Use: Planning-risk severity on a map asset (icon + %).

### map-status-event
Use: Live measured value on a map asset (real-time state, not planning risk).

### object-card-molecule
Use: Scrollable grouped list of map objects ranked by risk.

### locationItem
Use: Single-select row to pick/confirm a location.

### hierarchy-slider-pattern
Use: Map hierarchy level slider.

## Other pattern pages

### log-in-form-pattern
Use: The auth form: SSO first, "or sign in with email", email + password, Forgot password / Remember me, Sign in, footer links.

### home-row-card-organism, review-investment-table, review-data-visualisation · `HomeRowCard`, `TableReview`, `InvestmentValueImpact`
Use: Ready-made Home and Review screen sections.
`HomeRowCard` hover tools (HR-1, Figma Hover variant): on hover and on keyboard focus inside the card, the 6-dot drag handle appears beside the rank (with `onMove`) and a ⋯ `Menu` (ghost IconButton S, "More actions") before the open button (`menu` = Menu items; Move up / Move down come first with `onMove`). Both sit beside the stretched open button; hidden with opacity, so Tab reaches them.
`HomeRowCard` reorder (HR-2, WCAG 2.1.1 / 2.5.7; the move model of rule 10.2): `onMove(from, to)` with 0-based positions; the queue owns the order and re-renders (key rows by id). Drag the handle (a `DropIndicator` marks the gap); or on the focused handle Space picks the row up, ↑ / ↓ move it one place (`onMove` at every step), Space drops it and Esc puts it back; or Move up / Move down in ⋯. Every step is announced ("… moved to position 2 of 4"). `index` / `count` give the position; without them the card counts its sibling cards.
Notes: `InvestmentValueImpact` below 320 px of card width shows its distribution as horizontal bars (`BarChart`), label and value always showing, in the loss / no change / gain colours (Q7, decided Dec 1); at 320 and wider, the seven columns.

## Icons

215 icon component sets plus 22 standalone icon components. Names are kebab-case, prefixed by family: `arrow-*` (arrow-left, arrow-chevron-down, arrow-trend-up …), `chat-*` (chat-folder, chat-microphone-voice …), and so on. Almost every set has one variant axis `size` with values from `24 | 16 | 12` (94 sets have 24/16 only; the rest also 12). Exceptions: one set with `State=[Default|Insight|Smart search]`, one with `Type=[strong|medium|low]`. Sizes: rule 6.1. Names: `dist/icons.txt`. Names follow Figma's fixed names (IC-U1, Dec 10): `system-bolt-off`, `map-risk-earthquake`, `map-tool-bar-bezier-curve`, `status-archived-filled`, `asset-type-*` (`asset-type-solar-farm`, `asset-type-wind-turbine` …), `log-out`, `gantt`, `arrow-up-left`, `status-close-filled`, `flag-filled`, `player-play-filled`; the old names (`sustem-bolt-off`, `asset type-*`, `log out`, `Gantt`, `icon-arrow-down-left`, `Frame`, `flag-2` …) still work until 3.0 and warn once. `player-pause-filled` keeps the triangle art until 3.0 (in Figma it is the two bars, the kit's `player-pause-fiiled`); use `player-play-filled` for play. New: `status-neutral-filled`; 12 and 16 of `system-dots-horizont`, `system-dots-vertical`, `system-volume-off`, and 12 of `system-drag-and-drop`, `system-edit-rename` (IC-1, IC-2, IC-U2). `system-mail-user` is gone (not in Figma, unused; IC-6).

## Layout (code only, not Figma components)

### AppShell · `AppShell`
Use: The product shell: nav bar, side nav, page header, content, optional panel, `bottom` (the ContextBar inside an entity, or the MapBar) or `cooper` (the floating orb on a page with no entity, 4-E2) (rule 3.20). `panelMode` push | over (rule 3.18). Renders the "Skip to content" link as the first tab stop (`skipLabel`, rule 9.16). `title` + `module` set the browser tab title "{title} – {module} – IFS Copperleaf" (rule 9.27).

### Stack and Inline · `Stack`, `Inline`
Use: Layout spacing between things in a screen (rule 3.12). Layout helpers, not components (B10, owner Dec 9): documented in Foundations › Spacing.

### scroll-bar-atom · `ScrollArea`, `ScrollBar`
Use: Custom scrollbar inside scrolling surfaces (popover, drawer): an 8 track with a 4 bar in place of the native scrollbar. The thumb is its own role `--color-scroll-thumb` (DD-U2, owner Dec 9), as the kit scrollbar (`.ifs-scroll`) of panels, drawers, popovers and modals. Dark = core 450 (was `--color-background-neutral`, 1.26–1.62:1): 4.04 on the page, 3.63 raised, 3.18 raised in raised, 4.38 on the drawer / popover glass (WCAG 1.4.11). Light = core 550 (owner Dec 9). It can still be dragged. Keyboard (DD-20, WCAG 2.1.1): while the content overflows and nothing inside can take focus, the viewport is a tab stop (the arrow keys scroll it), a named region with `label` or `aria-labelledby` (a visible heading's id); with neither it warns once in the console. A helper, not a component (B9, owner Dec 9): the scrollbar look is documented in Foundations › Layout; `ScrollBar` draws the bar alone for static mocks.

### Formatting · `IFS.format`
Use: Every number, amount, percentage, date, time and fiscal year a screen shows (rules section 8).

## Patterns

How components work together, from the Figma file IFS Design System Patterns. Each pattern: what it's for, its parts (kit components), and the behaviour rules that are not in [rules.md](rules.md). Pattern helpers (DataTable, CooperChat, WidgetBoard …) implement a pattern's rules and are allowed; say so in a plan. Examples in Storybook are demo screens to learn from, not to copy wholesale. Figma sources, consolidated legacy sets and open Figma questions per pattern are in [figma.json](figma.json).

| Pattern | Use when the screen involves… | Main parts |
|---|---|---|
| Nav bar | the app shell: stages, sidebars per stage, collapsed nav, the notification tray | NavBar, SideNav, Tree, EntityHeader variant="map", NotificationTray |
| Table | any list of records: filters with counts, search, sort, ranking, rename, preview, columns | DataTable, ColumnFilter, TableToolbar, SmartSearch |
| Cooper | the AI assistant: chat sizes, answers, history and folders, recommendations | CooperChat, ChatCompactPanel, ChatFullPanel, CooperMessage, HistoryPanel, CooperRecommendations |
| Documents | Cooper's document context in the ContextBar: upload, remove, read-only, errors | DocumentsContext, DocumentsPopover, DocumentRow, ContextBar |
| Widget builder | dashboards and reports made of widgets: add, reorder, resize, undo | WidgetBoard, WidgetFrame, WidgetsDrawer, StatCard, WidgetCard |
| Collaboration | people on a record: invite, roles, reminders, remove | CollaboratorsMenu, CollaboratorsPanel, InviteCollaboratorModal |
| Comments | comments on canvas nodes: pins, threads, mentions, resolve, the drawer | CommentPin, CommentDrawerCard, CommentsPanel, CommentCallout |
| Approval chain | review and approval: approve, request revisions, push, publish | ApprovalChainTable, ApprovalChainPanel, ReadinessEvaluation, SplitButton |
| Confidence, trace & readiness | system confidence gates, the trace report, readiness evaluation | SystemConfidence, TraceReport, useIssueReport, Pager |
| Evidence chain | why a Cooper value is trusted: confidence zones, rationale, peer benchmark | EvidenceChainDrawer, SourceCard, PeerBenchmark, EvidenceStrength |
| Activity & versions | activity log, version history, comparing versions | ActivityPanel, VersionHistory, CompareHeader, CompareView |

### Pattern: Nav bar

**For:** the Level 1 bar that switches between stages, and what each stage brings: its own sidebar (or none), header, content and context bar (or the floating orb). On every product screen.
**Parts:** `NavBar` (logo, stage tabs `NavBarItem`, search / settings / notifications, avatar; collapse: rule 12.7) · the bell's `NotificationTray` (`Drawer` + `SegmentedControl` + `NotificationCard`) · per stage: Home and the Build library no sidebar; Value `SideNav`; Plan `SideNav icons size="s"` (a folder `Tree` + "Ad hoc plans" with ＋); Explore no sidebar, `EntityHeader variant="map"` under the bar; Build and Plan entity steps also dock the System confidence panel on the right, open at the start (rule 3.18); Explore a 48 right-panel rail. Content: Home = `PageHeader` (Cooper eyebrow, H2 greeting, Tabs with counts, SmartSearch), "Decisions to review" + `SegmentedControl` M, the ranked `HomeRowCard` list, a right column with Cooper's results, milestone `ProgressBar` and `Calendar` (rule 3.14); Value = `PageHeader` + the standard `DataTable` (tabs and search in `PageHeader`, outside the card); Build = `PageHeader` with `Tabs` L (Idea Pad / Investments) + the ranked `DataTable` with the segmented filter; Explore = map with `MapPinDot` clusters, `MapToolbar` (views top start, default view bottom start), `FtaButton`; Plan = title, description and owner, planning-cycle cards, `StatCard cards`, affected-area map. Bottom: `ContextBar` by rule 14.18 (Explore: `MapBar`); a stage page with no entity: the floating Cooper orb with two screen-specific prompts (`AppShell cooper`).
**Rules:**
1. One bar on every screen (rule 3.20): logo at the start, actions at the end, exactly one stage active.
2. Stage order is fixed: Home, Value, Explore, Build, Plan, Results (the first stage is "Home", value `home`; owner Dec 10, W-3: was "Command", and `command` stays accepted as an alias).
3. Sidebar: rule 14.19; without one the content takes the full width.
4. Switching a stage changes the whole shell below the bar. The current tab: the selected fill and the full-strength label, no start line (rule 7.1).
5. Sidebar rows: Value picks a section (title and table change). Plan: a row selects that plan and expands its folder; the caret toggles a folder without selecting; the current folder gets the selected fill and the full-strength label, with no start line and no outline on the open path (rule 7.1). `arrow-bar-left` / `-right` collapse and expand the sidebar.
6. The hamburger list (rule 12.7) opens 4 under the button; picking a stage closes it.
7. Home list: `HomeRowCard` is the one card on all four tabs (My works / Decisions / Conversations / Following); the tabs change the list. Only the top card is Primary (gradient stroke, media); the rest Secondary. Metrics CPV and V/C; titles and descriptions truncate to one line. States: default, hover (`--color-surface-raised-hover` fill; with `onMove` / `menu` the drag handle and ⋯ show on hover and focus, HR-1), pressed (`--color-surface-raised-pressed`), focus (focus ring); below 600 it stacks (rank and text, the title on up to 2 lines, the metrics beneath, the media art hidden, the arrow last), loading (skeleton bars, no media, arrow disabled). The priority segmented control filters the list; nothing at a priority shows the all-done empty state. Opening a decision goes to the stage on its badge.
8. Notifications (handover acAfLbn5qy49dNNMouadUR, Dec 10): the bell opens `NotificationTray`, one drawer on every stage; the bell's dot (`NavBar hasNotifications`) means "new since the tray was last opened": opening the tray clears it, new arrivals light it again, the cards keep their own unread dots (owner Dec 10, as Salesforce, LinkedIn); while it is open the bell has the open look (`NavBar notificationsOpen`: `--color-state-control-open`, aria-expanded) (`--layout-region-panel-m`, 440, the medium panel step, owner Dec 10; fill `--color-surface-notification-tray`: Dark the level 2 glass, Light the page colour at 85% with blur; the popover layer; a panel, not a popover (owner Dec 10, a popover was tried and dropped): it is docked (owner Dec 10: floating at the page margin or 16 in looked unanchored): flush under the nav bar and against the window's end edge, full height, no radius, its edge line on the start side, the level 2 shadow; it slides in from the end edge, and the bell stays visible; outside click or Esc closes it, the bell toggles it (`anchor`)): title, "Mark all as read" (Tertiary S) and the filter in the header; the category tabs (`SegmentedControl`, full width: All, My work, Mentions, Collaboration, Follows; when they don’t fit they scroll sideways like the quick-filter `ChipRow`, never wrap or squeeze, and the selected tab scrolls into view); one continuous list of `NotificationCard`s, newest first, no Today / Yesterday labels; the end line "That’s everything from the last 30 days." (`--color-text-soft`) The bell has two states only, no dot or a red dot (something arrived since the tray was last opened; opening the tray clears it, even if no card is read). A card's dot = the item isn't opened yet; it clears when the item is opened from anywhere (tray, toast notification, email, Home). Owned items surface every meaningful event; collaborations and follows only milestone outcomes (one notification when an approval moves forward, not one per approver). Updates on one item group into one card (`group`, see `NotificationCard`); a group counts only the updates in the selected period. Back in the list nothing moves. Mark all as read: no toast, no undo; it reads what is in view (tab and filters), keeps order, grouping and counts, and is disabled when nothing in view is unread. Empty: one line and a link to settings, and each category has its own message.

### Pattern: Table

**For:** any list of records (libraries such as Idea Pad, Strategy Framework, Value Framework, Value Models; relationship tables on detail pages). Use `DataTable`; bare `Table` only for a static table.
**Parts:** `DataTable` card around `Table` · `TableToolbar` (40): the row filter at the start (`SegmentedControl` M in the card, or `Tabs` in `PageHeader` on library pages, rule 14.6), at the end `SmartSearch`, a divider and a Tertiary S `IconButton` (`system-filter-settings`) for the Columns drawer · `ColumnFilter` (list + `Chip`s; `DatePicker`, `Search` or From/To fields by column) · cells: `Indicator`, `Badge`, `CollaborationBadge`, `TruncatedText`, `Avatar`, `ProgressBar` · row controls: pin `IconButton` and drag handle (ranked), preview `IconButton` (eye), `Menu more`, `FollowButton`, `DropIndicator` while dragging · row selection (optional, `selectable`): a leading `Checkbox` column and the batch bar ("{n} selected", `Button` S batch actions, Cancel) in the toolbar's place · `RecordPreview` (`over` panel) · Columns drawer (`Drawer` + `ColumnSettings` with `ContentCard` S rows) · `RegionState`, `Skeleton` cells, `InlineLoading`, `toast`.
**Rules:**
1. Display: a table that is the only or last block loads more rows as you scroll (`progressive`); with several tables or blocks, each sits in a 600 card with Show more / Show less (`fixedHeight`). Loading = skeleton rows in the card; toolbar, tabs and header stay live.
2. Tab and segment counts follow the search. Every tab stays visible and clickable with its count, 0 included, during a search too (NV-U3b, owner Dec 10; rule 14.6): no tab hides or disables at 0; a 0 tab opens the table's "No results" state.
3. Only date and number columns sort. Text columns are narrowed with the column filter. Headers show only the controls a column supports. Empty dates and numbers sort last in both directions.
4. Two table types on one component. **Standard:** default order Last modified, newest first; sort toggles ↓ ↔ ↑, no "off"; no pin, rank or drag. **Ranked** (Build library): the user's manual order with pinned rows on top; sort is a temporary override ↓ → ↑ → off. Turn ranking on only where users set priorities.
5. Pins: the pin shows on every row, never hover-only (owner Dec 7): off = the outline `chat-pin` in `--color-icon-toggle-off`, never darker on row hover or focus; pinned = `chat-pin-filled` (hover: Unpin); no limit; a new pin joins the bottom of the pinned group; while sorted, pinned and unpinned groups sort separately. Dragging within a zone reorders; across zones pins or unpins; a thin drop line marks the spot. Drag is off while a sort, search or filter is active.
6. Filters: chips for a finite vocabulary (status, type, owner, segment); a From/To range for numbers, currency, percentages and dates; never both on one column. Chips show only values present in the table, about 6–8 at most (smart search covers the rest); Ideas and Collaboration chips are generated by AI from keywords or frequent values; users don't manage them. The default is All; picking a chip deselects All. The header shows "Filter n" and Clear all; the funnel shows a dot while active; click outside closes.
7. Chips + period (Horizon, Modified) combine with AND. A horizon matches when it overlaps the period. Modified presets: Last 7 / 30 / 90 days and This year, from today in the user's time zone, one at a time. Custom periods include both ends and apply on their second click (rule 14.5).
8. Ranges: bounds optional and inclusive ("from X up", "up to X"); arrows step one unit (1, 0.1 for ratios, $0.1M for currency) and repeat while held; a value applies live and commits on blur.
9. Clear filters resets every column filter, not the search or the tab. Filters also clear one column at a time.
10. Search: suggested questions on a click or typing (never on Tab, SR-3) → type → Enter → "Searching…" row → results. No match: "No results for “{term}”" with suggestion chips, every tab still clickable showing 0 (NV-U3b), header hidden. Filters with no match keep the header and show `RegionState` "No matches for these filters / Try a different term, or clear filters to see everything." + Clear filters; tab counts show 0 (rule 8.51).
11. Collaboration badge: opens the record where the request came from; the label names what's expected ("View reply"); its tooltip is read-only (who, what, when) and follows the badge; several requests show a count and open the newest.
12. Name truncation is a per-tenant setting: end, middle (≈50/50), start, wrap to 2 lines, or segment (whole words removed from the middle). Display-only; every mode has the full-name tooltip; the INV code under the name never truncates.
13. Row: hover highlights; click opens the record; double-click the name renames inline (the name must be unique, or the save is blocked with an error; confirm with a toast + Undo, rule 14.12); ⋯ opens more actions; the eye opens the preview.
14. More actions: each library sets its list (it may depend on status); omitted vs disabled: rule 9.10; destructive last (rule 14.9).
15. Preview: the eye on hover opens a side panel with ID, details and ✕; the table stays usable; a new preview replaces the open one; row click still opens the record page.
16. Columns drawer: Cooper search ("Search columns"); shown columns drag to reorder and hide with the eye (both apply at once; hidden columns stay in the list); "Suggested by Cooper" + adds a column, whose cells load before values appear.
17. Don't put interactive content in the collaboration tooltip.
18. Row selection and batch actions (DD-A5, owner Dec 10; Carbon, Cloudscape, Polaris): an available variant of `DataTable`, off by default; use it when people act on many records at once (archive, export, move, delete several). `selectable` adds a leading checkbox column: each row's box is named "Select {name}"; the header box selects every row shown and is indeterminate while only some are. `selected` (row ids) + `onSelectionChange`, or `defaultSelected`. While one or more rows are selected, the batch bar takes the toolbar's place at the top of the card: "{n} selected" (announced politely when it changes), the `batchActions` as Secondary S buttons (at most one `primary`, rule 14.2; `danger` actions last, rule 14.9) and Cancel, which clears the selection, as does Esc in the bar (focus goes to the header box). Selected rows take the selected fill (`--color-state-selected`, rule 7.1); the row still opens on click and the checkbox never opens it. Per-row actions (⋯) stay. No Figma art yet.

### Pattern: Cooper

**For:** the AI assistant on every stage screen: asking about the current screen, Cooper's proactive recommendations, and past conversations. Always over the content area of an AppShell screen (the full chat floats one page margin in, rule 3.18); never docked, a modal or a full page.
**Parts:** entry = the prompts (`PromptButton`) and orb in the `ContextBar`, or floating at the bottom end on a page with no entity (AppShell `cooper`, 4-E2): prompts (`PromptButton`) + `FtaButton`, shortcut Ctrl+. / ⌘. (by platform, `IFS.cooperHotkey`; "/" is search, rule 9.18) · three sizes: `ChatCollapsedBar` (320 pill above the context bar), `ChatCompactPanel` (320×360 floating; it opens from the orb's spot, above the context bar, rule 3.20), `ChatFullPanel` (floating a level above the page, rule 3.18); each with `ChatHeader`, `TextMessageInput` or `VoiceMessageInput`, `Attachment` · conversation: `UserMessage`, `CooperMessage` (`CooperProgress`, `ChatCard`, `ChatLink`, `Button`) · history: `HistoryPanel` (240, beside the full panel, inside the same floating panel) with `FolderItem`, `SectionHeader`, `ChatHistoryCard`; `FolderContent`; `HistorySearch` + `SearchChatHistoryCard`; `Modal` + `ConfirmDeleteCard`; create folder `Modal` + `TextField` + `IconPicker` · recommendations: `CooperChip` in `EntityHeader` → `AgentWindow` (`SpeakingControl`, `RecommendationGroup`, `RecommendationItem`, `RecommendationDetail`, `RecommendationImpact`) · behaviour: `CooperChat`, `CooperHistory`, `CooperRecommendations`.
**Rules:**
1. Opens in voice mode ("Listening…", decided Nov 26) by "Hey Cooper", Ctrl+. / ⌘. or the avatar; the keyboard icon switches to text ("Ask Cooper"; "Ask a follow-up" in a conversation, rule 8.46, the chat-input exception), the mic back. In voice mode the transcript shows large while the user speaks. A prompt chip sends at once.
2. "Hey Cooper": the avatar expands into the inline field, a sound plays, the chips hide; Cooper doesn't reply by voice. After ~1.5s of silence the question sends and the floating window opens; after ~6s with nothing said, it collapses back.
3. Sizes: bar → expand on hover (tooltip "Expand to floating window") → compact; the window icon switches compact ↔ full panel. − or a click outside collapses to the avatar; it never closes completely. While the chat is open the context bar (or the floating orb) hides its chips and avatar (`display:none`; one entry point at a time): the orb turns into the chat.
4. The full panel resizes from its edge up to a maximum; the bar and floating window can be dragged anywhere. The chat never overlaps a widget it generates (the widget appears on the other side).
5. Sending from the bar opens the compact panel. An answer goes Analysing ("Step 2 of 3: Reviewing framework structure…", rule 8.71; never "n/total" in a sentence, rule 8.35) → Streaming → Answered; Send becomes Stop meanwhile. Step total is 2 for a simple question, 3–4 for building a widget or alternative; only the step text changes.
6. A message has four blocks: "Analyzed your request" (collapsed once complete), content (always), follow-ups, clarifying options. Empty blocks hide with their header; follow-ups hide while options show. Picking one sends it as the user's message; the user can also type their own answer.
7. Stop during Analysing: the progress freezes, "Stopped", no answer, Try again resends. Stop during Streaming: the partial answer stays, blocks that hadn't rendered stay hidden, and Regenerate is offered. Stop never deletes the user's message.
8. Errors (rule 8.62): "Cooper couldn’t finish this answer." or "You’re offline. Cooper will answer when you reconnect.", each with a retry icon (tooltip "Try again"); a stopped answer says "You stopped this answer." with Regenerate (Try again when it stopped while analysing); offline questions resend when the connection returns; a partial answer stays above the line.
9. The chat title is "New chat" until the first answer; then Cooper names it.
10. Input: typing shows Send; multi-line (radius 4, `--radius-control`) moves the buttons below; files by + or drag onto the panel (any number; the input grows to 400 then scrolls; ✕ removes a file; a file can send without text). Hover your message to copy or edit; saving an edit resends.
11. History: Search, Start a new chat (the chat header button says the short "New chat"; a chat isn't a record, so not Create, words.md), smart folders, your folders (See all after 3), chats grouped Today / This week / Earlier. Chat ⋯: Pin, Rename, Move to folder, Select, Delete. Section ⋯: chats Select, Delete all; folders Create folder, Select, Delete all. Select mode adds a footer (Move, Delete, "Selected n ✕"); Cancel clears the selection. ✕ on an item in a Delete or Move dialog only deselects it.
12. Smart folders (Reminders, Recommendations, Trash) are system-managed; deleted chats stay in Trash 30 days. Users create, rename, give an icon to, bulk move and delete their own folders; deleting a folder never deletes its chats.
13. Show the history panel only beside the full panel; from the compact window the history button first switches to the full panel.
14. Recommendations: chip → window grouped by framework column → expand an item (description, impact, Explore) → Shape walks through them (Back, Decline, and a button naming the change: `RecommendationDetail applyLabel`, default the recommendation title, never "Do it", rule 8.60) → a progress line naming the change ("Applying to framework structure…", rule 8.71) → "I added … N more to review."; after the last, "I made all the recommended changes." and the window closes. Every recommendation is saved as a chat in Recommendations. Decline removes it and updates the count (the chip disappears at 0; "Decline all" only with more than one); declined items stay in history. Each shows the two impact metrics the backend marks. Cooper never auto-commits.
15. Recommendations and the chat are never open together; "Ask" switches to the chat.
16. After a canvas change Cooper opens with a working message, then a result and Undo; Undo discards only Cooper's recalculation.
17. Selecting text anywhere offers "Ask Cooper to explain" (opens the chat with the text in context). A closed walkthrough resumes where it stopped; "Start over" restarts it.

### Pattern: Documents

**For:** the files attached to a record (investment, value framework) that build Cooper's context. They live in the ContextBar, never on their own page; not a general file manager.
**Parts:** `ContextBar` with `DocumentsContext` ("Cooper’s context", optional coverage `ProgressBar`, documents Tertiary M `Button`, Upload Tertiary M `IconButton`) · `DocumentsPopover` (`Popover` "Documents" + `Counter`, search, ✕) of `DocumentRow`s (`FileCard` row: name, upload date; hover ⋯ Download / Remove when editable, Download when read-only; error rows Remove + Try again; uploading rows skeleton) · `DocumentsDropArea` (`DropZone` + `NodeCard type="document"` ghosts while dragging) · `DocumentsFeedback` (error `ToastNotification`s, `status="error"`, newest on top, in the one top-end toast stack below the page header, rule 4.2; the removal toast with Undo goes through `IFS.toast`, rule 14.12) · state `useDocuments({ defaultDocuments, editable, required })`.
**Rules:**
1. The button reads "1 document" / "N documents" (an ICU plural) and is hidden at 0. The popover opens 4 above the context bar, clear of canvas tools, at most 360 tall: 1–7 documents no scroll, 8–9 scroll, 10+ search appears. Newest upload first. Search filters by name; no match "No results for “{query}”" with no counter.
2. A row opens a preview in a separate window; Download downloads; ✕, Esc or outside click closes the popover.
3. Attach by Upload (multiple files) or by dropping files on the content (purple dashed overlay while dragging). Each file is checked first; a rejected file never enters the list or the count. Accepted files show as loading rows and the button icon spins; on success the count goes up and the list opens with the new file on top.
4. Rejection messages (error `ToastNotification`, `role="alert"`; nothing is left to fix, so it closes on the next action or ✕, rule 14.12): title «Can’t add “{file}”» + body «Supported formats are {list}.» (PDF, DOCX, XLSX, PPTX, TXT, CSV) or «The file is {size}, the limit is {limit}.» (25 MB, no Retry); several: title «{n} of {total} files added» + body «{m} files were skipped: unsupported format or too large.» (an ICU plural) + See details.
5. Network failure: the row stays with "Didn’t upload" + Try again, uncounted and outside Cooper's context until it uploads; retry resends that file, one row at a time; completed files stay; the row goes only when removed.
6. Remove (editable): the row goes, the count drops, toast "Document removed" + Undo (rule 14.12).
7. Empty: depends on whether Cooper's context is required to leave the stage. Required: coverage bar + Upload (the bar fills as documents are processed; 25% per usable document). Optional: Upload only. The counter appears with the first document and the list replaces the empty state; at 100% coverage the empty state gives way to the normal state.
8. Editable up to publication; read-only once Active, Scheduled or Archived: no Upload, drop or ⋯ (rule 9.10); rows keep Download; search and counter still work; the list never disappears. To change documents, create a new version.
9. Long names truncate in the middle, never wrap; rows keep one height; the date never truncates; the tooltip anchors to the row.

### Pattern: Widget builder

**For:** a page of widgets people arrange: add from a catalog, reorder by drag, resize on a 3-column grid, remove. A dashboard (widgets on the page, one grid) or a report (blocks inside sections, one grid per section); same widgets and rules. Editing only while the page is in Draft.
**Parts:** `AppShell` + `NavBar` + `SideNav` + `EntityHeader` + `ContextBar` (optional `Panel`) · page intro with a secondary "Widgets" button · `StatCard cards` (the metrics block) · `WidgetBoard` (grid engine) of `WidgetFrame`s (the chart card header, rule 10.2: title, hover 6-dot handle, "Edit with Cooper", ⋯ menu) with kit charts inside (`bare`) · drag feedback: ghost (`WidgetFrame state="ghost"`, or `WidgetCard state="drag"` from the drawer), source at 30%, `DropIndicator`, then `DropZone` "+ Drop here to place", `Tooltip` for a blocked drop · resize: `ResizeHandle`, `Tooltip` · `WidgetsDrawer` (`Drawer` + search + `WidgetCard`s with `PreviewWidgetCard`) · `toast` + Undo.
**Rules:**
1. A section is a 3-column grid with a page gap (rule 3.14); widths only 1/3, 1/2, 2/3 or 3/3. A row holds 1–3 widgets, never spans sections, never leaves an empty column (the last widget fills the rest), and its widgets share the tallest height (height is never resized by hand).
2. Auto widths: 1 → 3/3; 2 → 1/2 + 1/2; 3 → 1/3 each; chart + text → 2/3 + 1/3; chart + chart → 1/2 + 1/2, locked. A row of 2 may be 1/2 + 1/2, 1/3 + 2/3 or 2/3 + 1/3. Manual widths last until the count or order changes or the divider is double-clicked (→ Auto). Width is saved with the edition, the same for everyone.
3. Limits: metrics block (1–3 stat cards of equal width) 3/3 only, no handle, not draggable; text 1/3–3/3; chart min 1/2, resizable only next to a text widget; wide chart or table 3/3 (proposed in Figma).
4. Add: Widgets → drawer (`push`) → "+ Add" places the widget and removes its card, toast `"<name>" widget added` + Undo; or drag the card in (the drawer steps aside). The drawer search filters by description; no match → empty state.
5. Move: drag from the whole header (rule 10.2; the 6-dot handle shows on hover; buttons excluded; starts after ~4px, a click doesn't; decided Nov 25, the `WidgetFrame` code still drags from ⋮⋮ with a ⋮ menu until the pattern is rebuilt in phase 2) → ghost follows, source fades → indicator line (vertical in a row = insert, horizontal between rows = new row; nothing moves) → resting ~300ms or hovering the line opens the zone at final size and the row reflows to Auto (a new-row zone is full width at the dragged widget's height; a taller widget grows the row; moving away collapses it) → release. Ghost and zone always show together. Toast `"<name>" widget moved` / "Block moved" + Undo. Report blocks can move between sections. Without dragging (SF-8, Dec 10; WCAG 2.1.1 / 2.5.7): the ⋯ menu's Move › Move left / right (inside the row) and Move up / down (into a row of its own; an only widget passes the next row), each announced: "“Revenue” moved to row 2, position 1".
6. Blocked drops (no line, no slot, tooltip): full row ("Row is full: 3 widgets at most", "Row is full: 2 widgets at most with a chart"), the min doesn't fit, or next to metrics ("Metrics take the whole row"); then only the lines above and below are targets. On release source and target rows go Auto; an empty row disappears; ~200ms animation.
7. Resize: a handle on edge hover only (8 hit zone each side), never in the ~40 header zone; the hovered widget keeps its Hover actions, and resizing switches it to Drag state and hides them; arrows show only possible directions (none → no handle, default cursor); a divider is shared (the start widget's width, the other takes the rest); no handle on the first widget's start edge; the section's end edge only shrinks; chart rows have no edge handles. Past a limit: "Maximum / Minimum width reached" in a tooltip above the handle, without cancelling. Release snaps to the nearest step (under half a step → back). Double-click the divider → Auto. Also ⋯ → Resize → S (1/3) / M (2/3) / L (3/3) with the same limits.
8. Widening pushes neighbours that no longer fit to the next row (or a new row); shrinking pulls the next widget up if its min fits, otherwise (last in the section, or the next is a chart) the widget can't shrink; charts never move rows by a resize.
9. Remove: ⋯ → Remove (the code still shows ⋮ until phase 2), the row reflows, toast `"<name>" widget removed` + Undo (toasts: rule 14.12). Esc or releasing outside a target cancels (ghost flies back, no toast); Esc during a resize restores widths.

### Pattern: Collaboration

**For:** the owner of a record invites people, sets access (Editor or Viewer), edits the Cooper brief they receive, reminds people who haven't accepted, and removes people. Entry is always the collaborators indicator in the page header; not a page or a drawer.
**Parts:** `CollaboratorsButton` (Tertiary S, `users-group`, "joined/invited") next to `CommentButton` · `CollaboratorsPanel` (`Popover` 320 "Collaborators" + `Search` named "Invite by name or role" (placeholder an example name) + `RoleFilter` (`IconButton` Secondary M + a multi-select list with `Checkbox`) + `CollaboratorSection`s of `CollaboratorRow`s: `Avatar` M (awaiting = dashed; online = green dot), name + job role, then one control: `Badge` Owner, `RoleSelect` (Editor / Viewer / Remove), ghost "+", or on awaiting rows the reminder bell / disabled "Notified") · `InviteCollaboratorModal`, `RemoveCollaboratorModal` · `toast` · `CollaboratorCursor`, `LiveCursors` · `useCollaboration`, `CollaboratorsMenu` (drop into `EntityHeader` actions).
**Rules:**
1. One owner per record, not transferable; the owner grants Editor or Viewer only.
2. The panel is never empty (the owner is always listed first, "(you)"). Sections: People with access, Awaiting, Suggested by Cooper; empty sections hide.
3. The indicator counts invited collaborators, not approvers or reviewers: "joined / invited", both including the owner (1/1 alone).
4. Search: empty focus shows Suggested by Cooper + Recently; typing matches name or job role; only people not yet on the record; no match shows suggestion chips of people who can be invited. The role filter narrows to roles; clearing every role returns to All.
5. Invite: "+" → "Invite collaborator" dialog (access defaults to Editor; Cooper's brief pre-filled and editable) → **Invite** → under Awaiting, invited count +1. Clicking a collaborator opens the same dialog to edit ("Edit collaborator"; the title is the screen's text, `title` prop); Save is always on (rule 14.4): with no change it just closes the dialog.
6. Remove: role select → Remove → "Remove this collaborator?" (revokes the invite) → gone, count −1. Always confirmed.
7. Push: an awaiting row shows the bell 24h after the last notification (sending the invite counts). Push sends an in-app notification and email (both deep-link to the invitation's Accept / Decline), attributed to the owner, reusing the invite and brief (no new invite, no count change); toast "Reminder sent" + "You can send another in 24 hours."; the row then shows a disabled "Notified". At most 1 per invitee per 24h.
8. Auto-reminders: system-sent after N days (§15 Open), impersonal, repeat at intervals then stop; manual and auto reminders are never merged. All reminders stop (queued ones are cancelled) when the invitee accepts or declines, is removed or replaced, or the record is archived; every reminder is logged in Activity ("A. Singh resent the invitation to …"); notification preferences apply (email off → in-app only).
9. Collaboration events reach Home as notifications and cards that open the record at the anchor.
10. Live cursors show only other online, joined people, in their avatar's colour (rule 10.1); nobody sees their own.

### Pattern: Comments

**For:** threaded comments anchored to elements of a canvas (framework map): pins, a thread callout opened in place, and a Comments drawer listing every thread. Not for Cooper chat or activity history.
**Parts:** `CommentPin`, `CommentDrawerCard`, `CommentThread`, `Comment`, `CommentComposer`, `Drawer`, `SegmentedControl`, `SmartSearch`, `RegionState`, `Menu`, `Badge`, `NodeCard`, `NodeHoverActions` · helpers: `CommentsPanel` (drawer list, filter, search, empty states), `CommentCallout` (thread + ⋯ + @-mention picker + resolved look), `CommentMentionMenu`, `useCommentThreads`, `searchComments`.
**Rules:**
1. Comments mode: the header comment button or C opens the drawer; comment cursor over the canvas, default cursor over the drawer. The mode stays on after sending; closing the drawer (✕) turns it off.
2. Place: click the canvas → composer at the click, anchored to the nearest node → Enter sends (new pin, new row on top with a blue dot); Esc cancels.
3. Collapsed nodes show one roll-up pin (Inactive avatar with the thread count); expanding (node hover action, or clicking the roll-up pin) zooms to the node and shows each thread's author pin; collapsing returns.
4. Hover a pin: preview only (author, time, 3 lines, replies). Click a pin or row: the canvas scrolls to the anchor, the callout opens there, the row is Selected, unread cleared. One callout at a time; Esc or ✕ closes it.
5. Blue dot = unread; opening marks it read (it can stay unresolved). The comment button shows a dot while any unresolved thread is unread.
6. Drawer rows never expand and show only the first comment, truncated.
7. Reply in the callout (voice input works in the composer); `@` opens the people picker (↑/↓, Enter or Tab picks); posted mentions show as a Badge with the mention icon. Your own reply: ⋯ → Edit (field with Cancel + Send, no mention button) / Delete (confirm "Delete this comment?", body "The comment is deleted for all collaborators.": no "cannot be undone", since an Undo follows, rule 8.24; then "Comment deleted" + Undo).
8. Resolve: ✓ in the callout header or on row hover (tooltip "Resolve"); the next unresolved thread opens. Resolved threads: callout header ⋯ (Unresolve, Copy link) + ✕, Inactive avatars, text not dimmed, composer kept; drawer card Type=Resolved (no dot, no chip, ⋯ on hover); pins Read style.
9. Types are Action required, Question, Info; only Action required shows a chip; resolved threads show none. The type still drives filters and counts.
10. Search ("Search comments") filters the current tab (author, status, type, time, element, text); it doesn't answer in chat. Copy link → "✓ Copied" for 2s.
11. Empty: all resolved → "All comments have been resolved / Ready to proceed to review."; no match → "No results for “{term}”" + suggestion chip; none resolved → "No resolved comments".

### Pattern: Approval chain

**For:** the Approve stage of a framework or investment (Input → Shape → Review → Approve). Reviewers see the impact and a readiness evaluation and approve or request revisions; the owner follows each reviewer, nudges late ones, and publishes once all approve or sends back for review.
**Parts:** `EntityHeader` (status `Indicator` xs: Draft / Shaping neutral, Pending approval warning, Needs revision danger, Ready to publish info, Active success; `SegmentedControl` S; `StageProgress`; actions "3/5", comments, "Approval chain" (reviewer only), `SplitButton`) · main column: `StatCard cards` (one `compare` card + three), `Tabs`, `InvestmentValueImpact`, `TableReview` · reviewer `Panel` "Readiness evaluation" (`ReadinessEvaluation`, `ReadinessSection`, `ReadinessFacts`, `ProgressRing`, `Status kind="readiness"`) · `ApprovalChainPanel` (forms and panel mode: rule 3.18) around `ApprovalChainTable` (on `Table`: `Status kind="approval"` rail, user cells, notes, filter, push) · `Modal` confirmations · `toast`.
**Rules:**
1. The readiness panel lists only the gates, checks and metrics that exist for this case.
2. Approve and Request revisions always go through a confirm modal. Approve: "Approve this framework?" → toast "Framework approved" + Undo, the button becomes **Approved** (disabled), the row turns success; the Approval chain button stays. Request revisions (caret menu, G9 R26: was "Request more information") takes a note → status Needs revision, toast "Revisions requested" (description "Sent back to {author}.") + Undo, button **Revisions requested** (disabled) until the author sends it for approval again; the Approval chain button hides; the row turns rejected, the note becomes its comment and the author sees it in the activity log.
3. Full-screen chain collapses the Readiness sidebar; full screen adds Comment, Last notified and an action column once any row has data.
4. Publish stays disabled until every reviewer approves; then status Ready to publish → "Publish this framework?" → **Publish** (the short verb: the title names the object, rule 8.24) → Active, toast "…is now active", button **Published**. A reviewer's revision request shows their comment and a **Shape** action (back to Shaping); **Send for review** ("Send this framework for review?" → **Send for review**) resets reviewers and the status to Pending approval.
5. A replaced reviewer shows old › new avatar with an ⓘ tooltip "This reviewer was replaced by another stakeholder."
6. Notes: approvers note their own row; the owner can note any row; only the author edits or deletes; click outside saves, Esc cancels. Compact chain clamps notes to 4 lines.
7. The Comment column shows exactly what the approver wrote at decision time and updates when they edit it; empty if nothing. Never invent text.
8. Push: only clock (awaiting) rows; manual push is attributed to the owner, has no threshold, 1 per reviewer per 24h; it stamps Last notified; the "Notified" tooltip shows a live countdown (hours rounded up, minutes under 1h). A reviewer pending for N days (§15 Open) is notified in-app (bell + toast) and by email; auto-reminders then every N days, 3 at most, impersonal. All stop when the reviewer acts, the version is withdrawn, the reviewer is replaced or the approval closes. Every push is logged in Activity; notification preferences apply.
9. Person filter (the column is "Person", rule 8.9): only with more than 3 approvers; applies live; chips (All, Approved, Awaiting, Rejected, Needs revision) are multi-select and All resets them; search matches name or role (✕ clears it); chips and search combine; the counter = 1 per chip other than All + 1 for a non-empty query; Clear all resets both; no match keeps the filter open with "No matches for these filters"; outside click closes. Awaiting also matches not-acted rows.
10. **Several stages on one page** (Plan › Approve: Executive, Technical, Financial): one `ApprovalChainTable` with `stages`, not one table per stage. Each stage is a group row of the table (name, then status + done/total at the end; the column header under each open stage). A stage is open, folded or locked as the case needs: locked shows a lock and when it opens ("Opens when Executive is approved"); a fully approved stage folds. The kit writes each stage's status itself: Approved (all approved), Needs revision (anyone rejected or requested revisions), else Under review; a stage's `collapsed` sets how it starts. Panel and timeline: rule 14.9.

### Pattern: Confidence, trace & readiness

**For:** three right-hand panels with the system's verdict on a framework. **System confidence**: for the author on the work steps inside an entity (where, and open at the start: rule 3.18): readiness by gate + open questions and warnings. **Trace report**: a reaction to a user change the system considers incorrect (errors, warnings, notes, one at a time). **Readiness evaluation**: for a stakeholder reviewing someone else's framework (see Approval chain).
**Parts:** `useIssueReport({ issues, kinds, gates, onResolvedAll })` with `CONFIDENCE_KINDS` (Open questions, Warnings) or `TRACE_KINDS` (Errors, Warnings, Notes) · `SystemConfidence` = `Panel` + `ContentCard` with `ConfidenceGates` (`ProgressRing`, a `Status kind="readiness"` per gate with XS `Indicator`s and tooltips), `IssueKindSwitch` (`SegmentedControl` M with counters), `IssueNavigator` · `TraceReport` `type="drawer"` (floating over the canvas, collapse only) or `type="sidebar"` (`Panel`), footer Undo (Tertiary L) · `IssueNavigator`: `Pager progress="resolved"`, issue title (H3) and description, then solutions (`IssueSolution`), Upload file / My answer (`IssueAnswerField`), a single **Mark as reviewed**, or the Applied / Answered card; "All" lists `IssueListItem`s · collapsed rail `Panel expanded={false}` with `dot`.
**Rules:**
1. Danger (red) = open questions or errors; warning (orange) = warnings. The rail dot follows (none when all is OK). The Approval readiness total matches the segmented counters.
2. A kind with no items hides from the segmented control; Trace report hides the control once one kind is left.
3. ‹ › walk the list (disabled at the ends); All shows the numbered list. "1 / 2" is a position and resets when the list or filter changes; "(n% resolved)" is progress across the list and doesn't.
4. Resolving: pick a solution ("Applied"), save My answer or upload a file (a skeleton row, then "Answered"), or select **Mark as reviewed**. Warnings and notes count as "reviewed"; questions and errors as "resolved". A resolved item gets a check; its gate turns Passed when all its items are resolved; the readiness % and the "resolved/total" indicators update. Undo on an Applied / Answered card (on hover) reopens it.
5. The card layout is chosen by the system: solutions with or without a description; Upload, My answer and Mark as reviewed only when needed (rule 9.10). The recommended solution is Cooper's pick: Cooper insight icon, gradient title, cooper-base fill.
6. Collapse: System confidence and the sidebar Trace report collapse to the rail; the drawer Trace report to its header only. Trace report can't be closed or its items dismissed, only collapsed; it closes by itself when everything is resolved; footer Undo reverts the change. Same cards and buttons as System confidence; sidebar or floating drawer by screen.
7. Send for approval always works (rule 14.4): with items still open it shows the first one and announces how many are left; at 100% every gate is Passed and it sends.
8. Readiness evaluation is built from the case's data (no fixed template; reviewer notes are `SourceCard type="user"`, the header a `SplitButton` Approve ▾ → Request revisions): approved view "Ready to approve", blocked view (for example 40%, "Budget envelope exceeded", a red gate and an extra section); sections expand one at a time; Request revisions sets Needs revision.
9. Don't use System confidence for a reviewer (→ Readiness evaluation) or Trace report for a standing audit.

### Pattern: Evidence chain

**For:** Cooper's glass box: the sources and reasoning behind one value Cooper filled in, and how sure Cooper is. On every field, block or card Cooper wrote; not for human content or as a document viewer.
**Parts:** `EvidenceButton` (circle Tertiary S, `cooper-evidence-icon`, 16, loops while hovered or focused: 1-E1 L6; in a card header via `DataVizCard header.slot` or `ContentCard iconButton`; on a panel `Panel showEvidence onEvidence`) · `EvidenceChainDrawer` (`over`; title "Evidence chain", ✕ only): `EvidenceStrength` (captions `<70% Reject` · `{value}% Review` · `>90% Approve`), `SegmentedControl` M full width Rationale | Peer benchmark, `EvidenceSection`s of `SourceCard`s, `PeerBenchmark` (description, summary rows, "Typical scope" with `LegendSwatch` + `VerticalBarChartItem`; `RegionState` when there's too little data) · `SourceCard` (`type="file"` a Tertiary S button with the source name that opens the source, icon optional; `type="user"` avatar + name, for a person's input; `content="quote"` excerpt with a start rule, `content="text"` paragraph; optional info `Badge`) · `evidenceZone(value)`.
**Rules:**
1. The trigger shows wherever Cooper-written content exists, at every confidence level (never hidden because confidence is high).
2. From a card: the drawer floats over the content area top-end, one `--layout-float-inset` (the page margin, rule 3.18) in from the page header, the end edge and the context bar; the screen places it (`Drawer floating` uses the same inset). Another card's button switches the chain; the same button, ✕ or Esc closes it and focus returns. From System confidence: it opens in the panel's place, below the nav bar, over the page header, ending one `--layout-float-inset` above the bottom sheet. One chain at a time; its trigger shows as expanded.
3. Confidence zones set what Cooper does: under 70% Reject (Cooper doesn't apply; a reviewer decides), 70–90% Review (Cooper fills in and waits for a person), over 90% Approve (applied automatically; the chain stays available). Exactly 90 is Review; Approve starts above 90 (2.0.4). Every value carries its own confidence.
4. The drawer layout is the same in every zone: only the marker and the behaviour change.
5. Rationale is never empty: Why it's flagged → Decisions → Considered but not included; sections separated by a 1px top rule, each with `--space-inset` above its content and `--space-stack` between its parts and a Label/M/medium title; cards 8 apart.
6. Peer benchmark compares records of the same type, age band and duty. It is the only tab that can be empty: "Peer benchmark isn't available", no action; the tab stays rendered and selectable. The tab choice persists while the drawer is open.
7. Never a modal with a scrim.

### Pattern: Activity & versions

**For:** a record's history: the activity log, saved versions, the approval chain, and comparing two versions or benchmarks. `ActivityPanel` wherever a record offers "Activity"; `CompareView` for a framework's Compare view.
**Parts:** `ActivityPanel` (`over` panel, 380, "Activity", ✕): `SegmentedControl` M Version history | Approval chain, `SmartSearch` with suggested questions, `VersionHistory` (version cards on the timeline base: title, "Current" `Badge`, description, last-activity author `Avatar` XS and time, ⋯ `Menu`; expanded: nested `Timeline` of entries with type `Badge` Comment / Action / Auto-action, Cooper `Avatar type="cooper"`), `ApprovalChain` (display only), `RegionState`, `Modal`, `toast` · `CompareView`: `CompareHeader` + `CompareDropdown` (`CompareDropdownList`), four `StatCard`s with `compare`, `Sankey` with current and baseline sources.
**Rules:**
1. Open from a library row ⋯ › Activity, or the entity header's title menu ▾ (after the ID; rule 12.1).
2. The segmented control exists only when both views have content. A record with no approval process (e.g. a study) opens on Version history with no control (`approvals={undefined}`). A record with a process but no chain yet keeps it and shows "No approval chain yet / Approvers appear here after you send this framework for approval.".
3. Search filters the panel (author, date, status, what changed: "What did A. Singh do?", "Show comments only", "What did Cooper change automatically?"; also version names, descriptions, authors, dates and log text); matching versions expand to the matching entries. It never answers in a chat bubble. No match: "No results for “{term}”" + chips (rule 8.51); ✕ clears.
4. Versions: collapsed, newest first; ⋯ on hover; the caret opens the version's full log (the author row hides). Each card shows the last person who changed that version. Click a card or name to open that version read-only.
5. ⋯ Compare: the current version is the baseline for any other version; the current version compares with the previous one.
6. ⋯ Duplicate creates a new framework in Draft from that version and opens it in the map with StageProgress at Input/Shape (a new framework, not a version).
7. ⋯ Rename changes only the version label (the framework keeps its name): the title becomes an input with ✕ and ✓ (Enter applies, Esc or ✕ cancels and keeps the original name); a name already used by another of the record's versions turns it red, disables ✓ and shows the message in its tooltip; success shows a toast + Undo (rule 14.12).
8. ⋯ Restore (not on the current version): "Restore this version?" → a new draft from that version, which must go through approval; history is unchanged, never an in-place rollback.
9. Approval chain rows are display-only (no hover, no pointer); the search filters them ("Who hasn't responded yet?").
10. Compare: pick a baseline (Top benchmarks, Versions, All frameworks); the stat cards and Sankey update; ✕ clears it (current values only, one Sankey source).
11. Push reminders follow the Approval chain pattern rule 8.
