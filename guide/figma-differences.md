# Figma and the kit: where they differ

The coded kit and the prototypes built on it are the source of truth (direction, Nov 30); the Figma file "Catalyst Design System 2.0" is a reference. This is the one record of where Figma and the kit differ, to pull up for a future audit or the Figma pass (rule 11.1). The code carries no markers for these; add a row here instead.

Columns: where in the kit · what Figma has · what the kit does · why or what to do in Figma.

## Gradient stops (CG1, decided Nov 30; rule 1.3)

Every gradient in the kit reads colour roles. Figma's gradient paint styles read primitives; in the Figma pass, bind each style's stops to the kit's roles below (Light = Dark until the Light pass).

| Gradient (kit) | Stops (roles) |
|---|---|
| Cooper button (`button.css`) | `--color-cooper-button-rim-center` → `-rim`; `--color-cooper-button-glow` (`-hover`, `-pressed`) → `-glow-edge`; over `--color-cooper-button-shade` |
| Cooper glass glow (`patterns-cooper.css`, `states.css` ContextBar and MapBar) | `--color-cooper-glow-center` → `--color-cooper-glow-edge` |
| Cooper text and ring (Cooper chip, Cooper titles, Cooper card and field rings) | `--color-cooper-text` → `--color-text` |
| Cooper chat fade (`patterns-cooper.css`) | transparent → `--color-cooper-insight-strong` |
| Cooper avatar art (`data.css`) | `--color-cooper-art-light` → `-pink` → `-copper` → `-violet` |
| Card sheen (canvas node cards on hover / drag) | `--color-background-sheen-from` → `--color-background-sheen-to` |
| Avatar rim | `--color-background-sheen` → `--color-background-transparent` |
| Avatar loading | `--color-background-neutral-strong` → `--color-background-neutral-stronger` |
| File tile art (`activity.css`) | `--color-background-accent-purple-glow` → transparent, over `--color-background-neutral` |
| Home list primary card stroke (`HomeRowCard`) | `--color-border-on-solid` → `--color-cooper-border` |
| Empty and status state media (`states.css`) | `--color-background-accent-grey-strong` → `--color-background-transparent`; success / warning: transparent → `--color-background-accent-dark-green-strong` / `-dark-amber-strong` |
| Circular menu sector (`extras.css`) | `--color-background-accent-purple-strong` → `--color-background-accent-purple` |
| Cooper progress text shimmer | `--color-text-softer` → `--color-text` → `--color-text-softer` |
| Area chart fill | the series colour, 45% → 0 |

## Decisions Nov 30 where the kit and Figma differ

| Where | Figma | Kit | Figma pass |
|---|---|---|---|
| Typography `Label/M/UPPER` (TP1, rule 2.3) | a style, still used (4,584 uses) | gone (no style, token or class) | keep it as a retired style until 3.0; mark it retired, never on new work |
| Typography paragraph spacing (TP2, rule 2.13) | 8 on Body L / M / S and Label/S/medium | 0 (spacing tokens do it) | set paragraph spacing to 0 |
| Layout page margins (LP4, rule 3.13) | only the lg pair (24 / 20) | every breakpoint (xs 16 / 16 … xl 32 / 32) | add xl 32 / 32 and md 24 / 16 (the 1280 check frame); mark xs and sm code-only |
| Layout card title row (LP1, rule 3.5) | Flexy's `control/card-title-row` 32 / 28 / 24 (a suggestion, not in the 2.0 file) | minimum `--size-control-s` 28 / 24 / 24, no new token | bind the card title row to `size/control-s`; don't add the Flexy variable |
| Layout panel maximum (LP2, rule 3.17) | — | half the content area (600 at 1440 with the side nav) | note it on the Layout page if a frame shows a panel maximum |
| Layout page gap beside a pushed panel (LP3, rule 3.16) | frames use the window breakpoint | the gap and side-column span follow the content area | frames with a pushed panel use the gap of the content area's width |
| Shape `border/width/emphasis` description (SP1, rule 4.1) | "drag outline and comment-pin focus" | the drag outline, the Cooper ring and the selected ring | rewrite the description |
| Shape avatar rim (SP4) | 1.5 (`border-width/150`) | 1 | snap the avatar rim to 1; mark `border-width/150` and `radius/150` deprecated until 3.0 |
| Shape lifted chart card (SP3, rule 4.2) | level 3 shadow, no blur | level 3 shadow, white 5 fill + glass blur 80, top layer | add the blur to the card's drag state |
| Shape level 2 fill (SP6, rule 4.2) | menus and select lists on `surface/elevation-2` (grey 600); popover on `elevation-1`; `surface/elevation-1` is black 60; the compare list on `surface/secondary` (white 5), the table search modal on black 5 | every level 2 surface on `surface/elevation-1` (black 85, Q1 Dec 1; was 80 from H1 Nov 30) + blur 80, the toast notification and drawer too, and the compare list and table search modal (A11Y H3, Dec 1) | set `surface/elevation-1` to `black/alpha-85` (Q1, decided Dec 1); rebind menus, select lists, date picker, snackbar, drawer, compare list and search modal fills to `surface/elevation-1` |
| Level 2 edge (Q2, decided Dec 1; rule 4.2) | level 2 surfaces draw a white 10 (see-through) stroke or none | role `--color-border-floating` (`core/200`; `core/300` for one day, Dec 10, taken back Dec 11): a solid 1 px edge outside every level 2 glass surface, inside `--elevation-floating`, also on the Cooper chat, the agent window, history search and over panels (owner, Dec 1) | add the variable `color/border/floating` (→ `core/200`) and set it as the 1 px outside stroke of menus, popovers, select lists, date picker, snackbar, floating drawer and bar, compare list, search modal, Cooper chat, agent window, Cooper history search and over panels |
| Text links (Q3, decided Dec 1; rules 1.1, 8.14) | links drawn in blue | `--color-text-link` is `currentColor` (the colour of the text around it), underline always on | draw text links in the surrounding text colour with an underline; keep blue for info only |
| Canvas view tools (Q4, decided Dec 1; `ValueMapButton`) | value-map-button has a Selected variant (the last action shows pressed) | plain buttons in a box, no selected or pressed state | stop using the Selected variant (retire it at 3.0); the map's selection tools keep their on state |
| Cooper highlight names (Q8, decided Dec 1) | `cooper/highlight/purple-strong` is 24%, `purple-base` 60% (backwards) | names swapped, values kept: `--color-cooper-highlight-purple-strong` 60%, `--color-cooper-highlight-purple` 24%; the old `--element-cooper-highlight-*` aliases keep their original colour | swap the two variable names (bound layers keep their look) |
| Shape effect classes (SP5) | elevation 1 / 2 / 3 effect styles | `.fx-elevation-*`, `.fx-floating` deprecated until 3.0 | none (the effect styles stay; the classes were code-only) |
| Motion and Iconography old frames (A35) | the Motion page "Motion Specs" frames (×2) and the old Icon Rules frame `2929:15712` | rules 5.1 and 6.1 | move them to the archive page; only the current frames stay |
| Motion collaborator cursor (MP1, rule 5.1) | — | real positions follow each update in 100 ms; the 1.4 s wander is demo-only | note it on the Motion frame |
| The loader (Dec 3, rules 5.1 and 7.2; `system-loader`) | the old dotted icon, shown rotating | eight still lines: one at a time grows outward (1.75 → 2.5 on the 16 grid) and turns full colour, then fades back over the next four, clockwise, 1.6 s a round; resting lines 35% | redraw `system-loader` 12 / 16 / 24 as eight lines from radius 3.5 to 5.25, one at 6 and full colour; note the motion on the Motion frame |
| Field active state (Dec 3; every field family) | an Active / Filled-active state | while you are in a field (focused, typing, list open) the bottom line is solid #999999 (`--color-border-input-focus`), plus the focus ring | draw Active as the rest field with the #999999 line |
| StageProgress labels (Dec 3; `StageProgress`, was `Stepper`) | completed and not-started labels in other colours and weights than their icons | completed label solid #cccccc like its check (`--color-text-completed`); completed and not started both regular; in progress medium; not-started dotted icon soft grey like its label; completed colours solid #cccccc, core 750 (rule 1.4) | match the label colours, set both to regular, use solid greys |
| RiskStatus Evaluated (Dec 3) | an Evaluated / info type (purple icon, blue text) | removed: success, warning, danger only | mark the variant deprecated; nothing in the kit uses it |
| Page background and state fills (Dec 3; rule 4.2, 7.1) | page `surface/primary` black; hover white 15, selected 10, card hover 15, card pressed 10 | page #0f0f0f (core 60); hover white 8 (`--color-state-hover`, `--color-surface-raised-hover`), selected and card pressed white 5, rest-10 parts hover 20 (`--color-state-strong-hover`); ring and focus gaps #0f0f0f; reduced-transparency twins #1a1a1a (core 100) and #333333 (core 200) | Figma: set the page and every frame background to core 60 #0f0f0f, point hover at white 8 and selected at white 5 (existing variables) |
| Purple text (Dec 3; `--color-text-accent-purple`, rule 9.14) | `text/accent-purple` #8366f7 | purple 400 #9c85f9: 4.66 or more on every surface, including a hovered card in a card (never on hover or 10 / 15 fills, rule 9.12) | Figma: point the text role at purple 400 |
| Field line solid (Dec 3; rule 1.4, 9.14; every field family) | bottom line white 30, hover 40, active 55, disabled 5 | solid #737373 (core 450), hover #8c8c8c (core 550), active #999999 (core 600), disabled #262626 (core 150) | Figma: point `border/input-strong`, `-strong-hover`, `-focus` and `-disabled` at the solid greys |
| Outlines solid (Dec 3; rule 1.4) | border roles in white alpha (soft 10, base 20, strong 40, control 60 / 85, selected 50 / 60 / 75, input 10 / 40, softer 5, soft hover 8, control pressed 15) and data-viz baseline 30 / target 90 | solid existing steps: 3:1 lines keep their page look (strong and input hover core 450, selected soft 550, control and selected pressed 600, selected hover 750, control hover and target 850); decorative edges keep their look on a card (Dec 3: soft core 200, base 300), kept in Dark (owner Dec 10 moved them one step lighter, DD-U3; owner Dec 11 took it back: base core 300, floating edge core 200; soft hover core 400, F3, confirmed Dec 11); softer core 200 (Dec 4; 150 was too faint; the same step as soft), control pressed 200; the input edge and the data-viz baseline take core 300 #4d4d4d, so the edge shows on the field's own fill (5c69492); the secondary button edge reads `--color-border` (base) | Figma: point each border variable at its grey step |
| Disabled text and icons (Dec 4) | core 300 #4d4d4d | core 400 #666666 (owner Dec 4: too faint) |
| Fields while a form saves (Dec 3; every field, `Select`; FormCard retired Dec 8) | fields dimmed while submitting | the fields lock read-only (since Dec 7 the read-only quiet box, row below) and are never dimmed; the primary button's loader is the saving signal; `Select` has `readOnly` | draw the submitting state with normal fields and the loading button |
| Chip remove ✕ hover (Dec 3, rule 1.4; `Chip`) | the ✕ at 70% opacity on hover | solid `--color-icon-soft` (#cccccc) on hover | point the hover ✕ at `icon/soft` |
| Disabled Cooper chip icon (Dec 3, rule 1.4; `CooperChip`) | the icon at 50% opacity | solid `--color-icon-disabled`, the same grey as its label | point the disabled icon at `icon/disabled` |
| Sankey dimmed nodes (Dec 3, rule 10; `Sankey`) | other nodes at 40% opacity on hover | they dim like every other chart (`--color-data-viz-dim-filter`), never see-through; High Contrast keeps the 40% fade | draw dimmed nodes solid like the chart marks (Dark darker, Light mixed with the card), not see-through |
| Investment value impact gridlines (Dec 3, rule 10.4; `InvestmentValueImpact`) | dashed 3 / 5 gridlines at 50% | solid 1 px `--color-border` gridlines, the zero line `--color-border-strong`, like every chart | redraw the gridlines solid |
| States current / on second cue (Q1, rule 7.1) | likely the 10 fill only (not checked in Figma) | a 1 px 40% start-edge line on the selected list row and Cooper history rows (an on tool toggle: the 1-I1 solid fill since Dec 7, below). No nav row has the line: not the nav item and nav bar item (4-N1, owner Dec 4), and not the side nav and Tree rows (A8, owner Dec 9: the current row is its fill and full-strength label) | add the line to the list and history row variants only |
| Field error icon (IS-6, rule 7.1) | likely the message only (not checked in Figma) | `status-error-filled` (16) before the message, on every field shell and on the quiet Select | add the icon to the error variants |
| Focus ring offset (IP4, rule 7.3) | likely written out per component (not checked in Figma) | `--focus-ring-offset` / `-offset-s`, the ring outside a 4 or 2 px ring | add the effect styles |
| Line chart hover points (A34, rule 10.6) | likely points on the first series only (not checked in Figma) | no points by default; every line shows its point at the hovered position | update the line chart frames |
| Narrow chart card fallbacks (DV-N2, rules 10.5, 10.6, 10.13) | likely not drawn (not checked in Figma) | legend below, tooltip above the mark (it may rise past the card), "Actual" dropped in a card about 240 wide | add a narrow card frame |
| Toast notification timing (#26, rule 14.12) | likely 6 s in the notes (not checked in Figma) | 5 s by default without an action (5–7 s); Esc closes the newest | update the snackbar notes |
| Reduced-transparency twin of the modal and lifted chart card (A11Y H2, Nov 30; rule 4.2) | no reduced-transparency mode | code-only role `--color-surface-secondary-solid` (#0d0d0d, white 5 on black) | none (Figma has no such mode); keep it code-only |
| Widget builder size bars (TK-9, Nov 30; renamed Dec 1, TD-4) | likely a raw grey (not checked in Figma) | code-only role `--color-background-size-option-selected` (#999; the old `-on` name is an alias until 3.0) | bind the bars to the role if it is added as a variable, or keep it code-only |
| Live cursors (`LiveCursors`, Collaboration pattern; closed Nov 30, rules section 15) | no component | a decided code-only component: cursors show on framework canvases | add a cursor-layer component, or note it as code-only |
| Field labels (3-J, owner Dec 8; rule 14.20; every control) | field labels in text softer (Dark #999), Label/L at L; Select XL prefix text soft; slider title Label/L 16; radio groups without a visible label | one label: Label/M/medium (14/500) in `--color-text-label` (= `color/text`) at every size and state but disabled; slider title 14; `RadioGroup` draws a visible legend | redraw every control label with Label/M/medium in `color/text`; add a label to the radio group frames |
| Read-only fields (2-A, owner Dec 7; rule 14.23; every field family) | no read-only state, or the rest field | the quiet box: no fill, no bottom line, a 1 px `--color-border-soft` outline, full-contrast text, no caret on a select; the focus ring stays | add a Read-only state to the field, select and phone sets |
| Field warning (2-C, owner Dec 8; rule 14.21) | error only | `warning`: the new icon `status-warning-triangle-filled` (16; the warning fills, so `icon/warning`) + the message in `text/warning`; the edge unchanged | add the triangle icon to the icon set and a Warning state to the field sets |
| NumberField (2-B, owner Dec 7 + Dec 8; rule 14.22) | no component (a text field with a suffix) | `NumberField`: tabular figures, start-aligned, separators on leaving, the compact amount under money from $10,000, true minus, code or unit suffix, range errors | add a number field component on the text-field shell |
| TextArea height and count (2-D, owner Dec 8; rule 14.24) | fixed L 140 / M 100, a right-text slot | grows to `maxHeight` (400 page, 160 dialog or chat by default), then scrolls; "n / max" at the end of the description line only with a limit, red past it | draw the grown and the counted states |
| Field suffix (fix, Dec 8; `TextField`, `NumberField`) | the suffix ("USD") in the on-solid soft text role (Light 1.41:1) | `--color-text-soft` (Light 8.45, Dark 10.73) | point the suffix text at `text/soft` |
| Select XL line (decided Dec 3, built Dec 8) | a 10% outline, no bottom line | the same solid field line as M / L (rest `border/input-strong`, hover, active, disabled; error = the danger outline) | redraw XL with the bottom line |
| Quiet Select and its open fill (3-D, owner Dec 8; rule 14.3) | Select size S | `variant="quiet"` (the old size S, a deprecated alias for one release); while open the field takes `--color-state-control-open` (Dark white 20, Light muted purple 500 at 40), as menu triggers | rename the S size to a Quiet variant and add the Open state fill |
| Search scope filter (2-E, owner Dec 8) | "Show type badge" (a Badge) | the removable `Chip` (selected) after the search icon; ✕, Delete on the chip or Backspace in the empty field removes it | swap the badge for the removable chip |
| Checkbox and radio groups (3-A, owner Dec 8; rule 14.25) | Error + hint on the single controls | a fieldset: group label (the control label) with *, hint in Body/M, an error that replaces the hint (icon + text), danger edges on the boxes; `CheckboxGroup` is new | add group frames with hint and error |
| FormCard (2-F, owner Dec 8) | form-card-organism | retired: a form is a title and fields on a `ContentCard`, sign-in too | mark form-card-organism deprecated |

## Button decisions Dec 7 (component review, built 2.0.9) where the kit and Figma differ

| Where | Figma | Kit | Figma pass |
|---|---|---|---|
| Tertiary edge in Light (1-B1 B3; `button.css`) | Light tertiary without an edge | `--color-border-button-tertiary` (`-hover`, `-pressed`): Light core 850, hover core 750, pressed core 900; Dark core 300 / 450 / 200 (they read `--color-border`, `-strong`, `-soft`) | add the edge to the Light tertiary button and icon button; bind the new roles |
| Ghost and Tertiary hover and press, the control set (1-B3 D; rule 7.1) | hover white 8 / pressed 5 (Light muted purple 10 / 15) | `--color-state-control-hover` / `-pressed`: Dark white 15 / 10, Light muted purple 500 at 15 / 20 (rows and menus keep the rule 7.1 tokens) | add the two roles; point Ghost and Tertiary button / icon-button hover and pressed at them |
| Soft pressed label (1-B4 D) | soft label on the Secondary pressed (Nov 30) | Secondary, Tertiary and Ghost labels `--color-text-soft` while pressed; Light Secondary core 200 (`--color-text-button-secondary-pressed`) | add the soft label to Tertiary and Ghost pressed; Light Secondary pressed label core 200 |
| Secondary looks (1-B5 F + 1-B7 I, 1-B6 B; owner Dec 4 pressed) | Dark rest white 10 with the base edge, hover 20; Light no edge, pressed muted purple 15 | `--color-background-button-secondary*`, `--color-border-button*`: Dark rest white 20 + core 600 edge, hover white 30 + core 750, pressed white 5; Light muted purple 10 / 20 / 40 with a muted purple 200 / 300 edge | update the Secondary variants and bind the roles |
| Cooper button at rest (1-B2 D) | glow centre 88% down, 99% across; Dark glow cooper 500 | 120% down in both themes; Dark glow cooper 600 at rest (hover still 500); Light 110% across (RTL mirrored) | move the resting glow; Dark rest glow cooper 600 |
| SplitButton (1-S1 B + Stronger + Flip, 1-S2 B) | two separate buttons with a 1 px gap, each with its own edge; open = pressed | Secondary: one outline round the whole button and one full-height divider in the Secondary edge colour, hover / press fill one half; open caret Dark white 40, Light muted purple 500 at 40 (Light Primary muted purple 400); the caret turns up while open (200 ms); the focused half sits on top | redraw the Secondary split button; add an Open variant with the turned caret |
| Menu trigger open (owner Dec 7; replaces the Nov 30 selected fill; popover and panel triggers too, 2.0.10, 11-F) | open = pressed (or not drawn) | one step above hover while the menu, popover or panel shows (the CollaboratorsButton, the documents button, any `Popover` trigger), fill only, no line: Ghost / Tertiary `--color-state-control-open` (Dark white 20, Light muted purple 500 at 40), Secondary white 40 / 40, Primary Light muted purple 400 (Dark pressed); rest label colour; a down caret turns up | add an Open state to Button and IconButton (⋯ More, Create ▾) |
| Tool toggle on (1-I1 MO) | selected fill white 10 (no second cue drawn) | solid fill, no line: Dark core 750 + black icon (pressed core 600), Light muted purple 400 + white icon (pressed 500); `--color-background-toggle-on*`, `--color-icon-toggle-on` | redraw the icon-button Selected / On variant |
| Row pin and follow (owner Dec 7; `DataTable`, `FollowButton`) | pin hover-only, the outline pin when pinned too; off icon in the ghost icon colour | always shown; off `--color-icon-toggle-off` (core 550 in both themes), never darker on row hover or focus; on = the filled icon (`chat-pin-filled`, `bookmark-filled`) in the ghost icon colour | add `chat-pin-filled` (16, 24) to the icon set; show the pin on every row; off colour core 550 |
| Notification bell 16 (owner Dec 7; `system-notification`) | 9.9 × 11.1, centred at 7.5 | redrawn 1.15× about the middle (centred at 8), stroke 1.5 | redraw the 16 icon at that size |
| Evidence icon and hover (1-E1 L6, decided for now; `EvidenceButton`) | `cooper-evidence` with an amber radial gradient (strong / medium / low) | one-colour dot field at 16 (centre r 1.33; inner 8 r .75 at .65; outer 12 r .55 at .35 / .2); hovered or focused it loops 5.25 s (`--motion-loop-evidence`), the Cooper dot in `--color-cooper-evidence-hover` (Dark cooper 400, Light cooper-light 600); none with reduced motion | replace the icon; note the loop on the EvidenceButton frame |
| LinkButton (1-L1) | no component (moves drawn as Ghost buttons) | `LinkButton`: the Button look on `<a href>` with `arrow-right` at the end; external = `chat-external-link` + hidden "(opens in a new tab)"; `Button href` deprecated | add a LinkButton (or a Button "Link" property) with the end icons |
| CircularMenu direction buttons in Light (1-C1 C) | Light rest / hover / pressed from the Dark white ladder | the Secondary fills: Light muted purple 10, hover 20, pressed muted purple 500 at 40 (Dark unchanged) | update the Light circular-button-molecule |

## Menu, navigation and containers (owner Dec 4 and Dec 8, 2.0.9)

| Where | Figma | Kit | Figma pass |
|---|---|---|---|
| List group titles (3-E2, 3-E2b, 3-E3; rules 2.3, 2.8, 2.9) | menu section titles Label/M/medium, nav subtitle Label/M/medium (14/500) in sentence case | one style, List group title: 12 bold 700, tracking +0.3, capitals (the string stays sentence case), `--color-text-group-title` (Dark #999, Light core 450 #737373); new token `--font-weight-bold` 700, Inter loads 400–700 | add the Inter Bold style and a "List group title" text style (12 / 700 / +0.3, upper case); use it in menus, select lists and the side nav |
| Menu and select list options (3-E4, menu Dark-only; rule 14.9) | option text soft, white on hover; hover the normal hover fill; descriptions text softer, soft on hover | option text `--color-text` at rest, on hover and when picked; hover `--color-state-menu-hover` (Dark white 20, Light the normal hover); descriptions `--color-text-soft`, unchanged on hover | update the list atoms' text and hover fills; add the menu hover variable |
| 2-line options and the check (3-E, 3-E5) | one option variant; the check centred | two variants, 1 line or 2 lines with a description; in a 2-line row the check sits on the first line | add the 2-line variant with the check at the top |
| List groups (3-E, 3-E3) | a section title, no divider; the side nav has no divider between groups | a divider before every group title but the first, in menus and select lists; the side nav has none (owner Dec 10, evening) | add the divider to the list molecule only |
| Current nav item (4-N1, owner Dec 4; rule 7.1) | the 10 fill (the kit drew a start-edge line since Nov 30) | the current page fill `--color-state-nav-current` (A15, owner Dec 9: Dark white 20, Light 20; the nav rows on the chrome have their own roles, `--color-state-nav-hover` / `-pressed` / `-current`) and the full-strength label, no start-edge line, on the nav item, the side nav's Tree rows and the nav bar item | no line on the Active variants; bind the fills to the nav roles |
| Compact popover (3-B, 3-B2; rule 14.14) | one popover size (header 12 padding with a divider, title H4) | `Popover size="s"`: 280 wide, header 8 / 8 / 4 / 12 with no divider, title Label/M/medium text soft, counter 16 in Label/S, content 4 / 12 / 12; title optional | add a Size=S variant to popover-organism |
| Chip row overflow (3-B; rule 14.5) | no chip row | `ChipRow`: one line, the rest behind a "+N" chip that opens the compact popover with each chip removable | draw the filter row with +N |
| ToolGroup (3-C, 3-C2; rule 14.9) | no component (map tool clusters, value-map-button) | `ToolGroup`: ghost icon buttons M in the map cluster box, vertical or horizontal, pick one (the tool-on look) or actions; map glass on a map | add a tool-group component (both orientations, both modes) |
| Explore panel on a map (3-C3; rule 4.2) | the Drawer keeps level 2 (black 85) on a map | the Drawer joins the map glass list: Dark black 40 on a declared dark map, black 85 on light, imagery or undeclared maps; Light white 85 | note the map glass on the drawer's map frames |

## Owner decisions of Nov 30 built in 2.0.10

| Where | Figma | Kit | Figma pass |
|---|---|---|---|
| StageProgress (4-D, owner Nov 30, built 2.0.10; rule 14.10) | named Stepper (`stepper-organism` / `stepper-molecule`), with Active=Yes (a highlight fill), Focus and Disabled variants; the header pattern's stepper is 4 × 88 | renamed `StageProgress` (`Stepper` / `Step` deprecated aliases until 3.0); no highlight fill (`active` does nothing); no focus, disabled or error stage (it is not a control); the stage is 38 / 38 / 34 (Spacious 38), so the thin header is 46 / 46 / 42; every stage is a fixed 128 wide, in the header too (A5 and B3, owner Dec 9; replaces 4-D's "hug, at least 88"); a cut name gets "…" and the kit Tooltip | rename the component to StageProgress (Figma pass); drop Active=Yes, Focus and Disabled; make every stage 128 in the header pattern |
| Cooper history button open (10-F fix 1, owner Nov 30, built 2.0.10) | not checked in Figma | while the history panel is open: the selected fill only (the 1 px bottom line the kit drew since Nov 30 is gone) | check the chat header's history button has no on-line |

## Figma spec check built in 2.0.11 (Dec 8)

The kit followed the Figma interaction specs (reports in `prototypes/phase1-prep/figma-spec-check/`). These rows are where the kit still differs, or where Figma left a choice open.

| Where | Figma | Kit | Figma pass |
|---|---|---|---|
| Option tooltip (SC-2) | a tooltip on a cut-off option | beside the list on its end side (below / above when there is no room), hoverable (owner Dec 8) | note the placement on the list spec |
| Calendar header (owner Dec 8) | the title has a caret (▾, ▴ while the month or year view is open) | no caret in any view; the title is the kit ghost Button S and the arrows the kit ghost IconButton S | remove the caret, use the button components |
| Chip kinds (C-3) | one removable chip | `kind="input"` (a chosen value, remove only, no toggle) apart from the toggling selection chip | draw the input chip as its own variant |
| Calendar month and year views (SO-9) | a month / year view from the title | the title steps days → months → a 12-year grid in the same popover (owner Dec 8); the arrows step by month, year or 12 years | add a year-grid frame |
| Disabled dates (SO-U1) | not drawn | `disabledDates` (dates or a function): the disabled day look, read "unavailable" | add a disabled date atom |
| IconPicker names (SO-15) | only "Folder" is named | Folder, Book, Heart, Briefcase, Pin, Building, Calendar, Star, Mail, Light bulb, Location, Trend, Person, Flame | name the icon-picker variants the same |
| IconPicker disabled (SO-13) | icon `color/icon/soft` | `--color-icon-disabled` with the softer border | bind the disabled atom to icon/disabled |
| TimePicker AM / PM (SO-22, U-6) | the switch is always drawn | shown only in 12-hour locales | add a 24-hour frame without the switch |
| TimePicker field (SO-22) | `text-field-organism` | the select-family field shell (the same look, plus the list button) | none |
| Filter panel (SO-17, SO-18, SO-U5) | Filter composition, no component set | `FilterPanel` kinds column / simple / categories / fields on one surface, all instant with no Apply or Reset (owner Dec 8); sort groups never count (FP-2) | make it a component set if the owner wants it in Figma |
| Combobox list opening (SC-U2, owner Dec 8; rule 14.26) | "opens on focus" (Anatomy 6, 15459:11557) | opens on click, tap, typing, ↓ or Alt+↓; never on Tab or by code | change the anatomy note to match |
| Multiple combobox (SC-14 to SC-17) | its own component set (3375:17604) | `MultiSelect searchable`: the MultiSelect field and list with a search input | none (one list, one trigger) |
| Panel collapsed rail (SF-U2, owner Dec 9) | two buttons: the evidence button above the expand button (4305:365420) | one button: expand, with the status dot; no evidence button on the rail | drop the evidence button from the rail |
| Drawer sizes (SF-U1, owner Dec 9) | Expanded true / false | folded, small (380) and large (600, the large panel width), a second header button switches small ↔ large | add a Size=Large variant and the button |
| Modal and FloatingBar alternative action (5-A part, SF-U3, owner Dec 9) | Tertiary | Secondary, then one Primary (rule 14.2) | swap the button type |
| Filter edge shadow (SO-20) | a shadow at a cut-off edge | `--color-shadow-elevation-1`, 2 down, 8 blur | bind to an effect style |

## Figma refresh built in 2.0.12 (Dec 10)

The Dec 9 Figma refresh (reports in `prototypes/phase1-prep/figma-spec-check-dec9/`). Rows where the kit keeps its own value, or where Figma's text is a slip.

| Where | Figma | Kit | Figma pass |
|---|---|---|---|
| Node action rows (AC-U3; `NodeHoverActions`) | the Accessibility line says "Each action is 32 high" | 24 high, as every Figma variant draws them; 24 meets WCAG 2.5.8 | fix the Accessibility line to 24 (the 32 is a slip) |
| Overlay (SF-7 and SF-9, owner Dec 9; `Overlay`) | two: Base black 30, no blur, and Strong black 60 with blur 40 (338:21418, 210:77071) | one: `--color-overlay-screen` (Dark black 60, Light black 40), no blur; `type` still takes `strong` / `base` and both draw the same | merge the two variants into one, no blur |
| Modal sizes (5-B and SF-9, owner Dec 9; `Modal`) | 440 and 600 (15563:14163) | `size` s 400, m 600, l 880 | add the three sizes |
| Modal footer (5-A and SF-9, owner Dec 9; `Modal`) | the drawing stretches two 194 buttons across the footer (4169:208948); its Usage text says end-aligned | Secondary + Primary L, end-aligned, hugging their labels, as the Usage text | redraw the footer hugging at the end |
| Notification card Read / Unread (CD-U2; `NotificationCard`) | the Usage line says unread has "higher contrast"; the variants draw the same text colours | the same text colours in both; the unread dot and a hidden "Unread" carry the difference (not colour alone, WCAG 1.4.1) | reword the Usage line: the dot marks unread |

## Group 6 decisions built in 2.0.13 (owner Dec 10)

| Where | Figma | Kit | Figma pass |
|---|---|---|---|
| Region state and spinner disc (G6-3 B; `RegionState`, `Spinner`) | the "avatarBase" disc: a grey radial darkest in the centre (grey 1000), the same in both modes | a soft neutral radial, `--color-background-neutral` to transparent, both themes (success and warning tones unchanged) | redraw the disc's radial on `background/neutral` |
| Component names (G6-4 to G6-7) | empty-state-organism, empty-state-spinner-molecule, empty-state-loading-more-molecule, status-indicator-atom, status-risk-molecule, status-readiness-molecule, status | `RegionState` (the spinner molecule is its `cause="loading"`), `InlineLoading`, `Indicator` with no text, one `Status` (`kind` risk / readiness / approval, `layout` chip / row / mark); `Skeleton` also wraps content | rename the sets to match; the spinner molecule becomes a RegionState variant |
| Skeleton fill in Light (G6-5 B; `--color-background-skeleton`) | Light `@white/alpha-10` | `--color-background-neutral-soft` in both themes | point the Light skeleton variable at `background/neutral-soft` |
| Approval "not acted yet" (G6-7; `Status kind="approval" type="empty"`) | a dashed ring (the same ring means "in progress" in the readiness molecule) | `status-neutral-filled` (rule 1.1 neutral: no state yet); the dashed ring means "in progress" only | swap the empty variant's ring for the neutral status icon |
| Approval timeline rejected (G6-7; `ApprovalChain` marker) | `status-close-filled` (the old "Frame" icon) | `status-error-filled`, as the approval mark and rule 1.1 (failed, blocked, rejected) | swap the icon in the rejected marker |
| Readiness loading (G6-7; `Status kind="readiness" type="loading"`) | the dashed ring beside the skeleton label | a skeleton circle | draw the loading icon as a skeleton circle |

## Figma flags answered Dec 10 (owner, built in 2.0.13)

Flags from `prototypes/phase1-prep/figma-spec-check-dec9/FLAGS.md`.

| Where | Figma | Kit | Figma pass |
|---|---|---|---|
| Tooltip text (FB-1; `Tooltip`) | Label/M/medium | Body/M/regular: tooltips are sentences | set the tooltip text to Body/M/regular |
| Tooltip side (FB-U1; `Tooltip`) | the Usage text says below; the default variant is above | above by default in both modes, below when there is no room; a screen may pick another side | change the Usage text to "above, below when there is no room" |
| Overflow icon (DD-U6; `Menu more`, every ⋯) | vertical ⋮ | horizontal ⋯ (`system-dots-horizont`) | swap ⋮ for ⋯ |
| Avatar group (DD-U1 + DD-A2; `AvatarGroup`) | the Usage text describes a group; the drawing is one avatar | at most 4 overlapping avatars with a surface ring, then "+N" ("and N more") opening the rest in the compact popover | draw the group with "+N" |
| Add node edge (AC-U5; `AddNodeButton`) | asks for 3:1 | the dashed edge at rest is `--color-border-input-strong` (3:1), hover `--color-border-input-strong-hover` | bind the dashed strokes to border/input-strong (and -hover) |

## Smaller Figma flags answered Dec 10 (owner, built in 2.0.13)

The "Others" flags in `prototypes/phase1-prep/figma-spec-check-dec9/FLAGS.md`.

| Where | Figma | Kit | Figma pass |
|---|---|---|---|
| Disabled with no reason (AC-U6; `Button`, `LinkButton`, `IconButton`, `AddNodeButton`) | "always say why in a tooltip" | `disabledReason` shows why; with no reason the kit warns once per page in the console; the plain uses rule 9.10 allows stay (`disabledReason={false}`) | none |
| Prompt label (AC-A1, 10-C A; `PromptButton`) | white label on Hover and on Pressed | white on hover; `--color-text-soft` while pressed, the buttons' press cue (1-B4), for consistency. Pressed differs from Figma | set the Pressed label to text/soft |
| Filter tab with 0 items (NV-U3; `Tabs`, `SegmentedControl` counts) | a disabled "0" tab | enabled and clickable, shows "0" (rule 14.6) | drop the disabled "0" tab from the filter examples |
| Table row selection (DD-A5; `DataTable selectable`) | none | an optional variant: a checkbox column, the selected fill, a batch bar ("{n} selected", batch actions, Cancel) in the toolbar's place | draw it from the kit when the table page is next updated |
| Sort disabled (DD-U5; `Table` sort) | a Disabled variant of table-sort-atom | none: a column that can't sort has no sort control | drop the Disabled variant (clean-up list below) |
| Line chart headline (DV-U2; `LineChart`) | a KPI headline above the plot | not a chart part: the screen says it in the chart subtitle or a `StatCard` | move the headline out of the chart example |
| Line shape (DV-U3; `LineChart`, `AreaChart`) | smooth lines | straight by default (period data never invents values); `curve="smooth"` (monotone, never overshoots) for continuous trends | redraw the examples straight; a smooth variant may stay for trends |
| Donut layout (DV-U4; `DonutChart`) | labels on the ring for 2–3 slices | one layout for every donut: the list beside it (rule 10.5) | drop the ring-label layout |
| Donut hover (DV-U5; `DonutChart`) | the hovered slice pops out (hidden ring) | the others dim, the slice stays in place (rule 10.6) | drop the pop-out ring |
| Progress values (DV-U7; `ProgressBar`) | fixed steps 0 / 10 / 20 / 40 / 50 / 60 / 80 / 100 | any real value 0–100 | keep the steps as examples only; note that any value works |
| Dark lines (`--color-border-soft`, `--color-border`, `--color-border-floating`, `--color-border-on-overlay`) | soft `core/200`, base `core/300`, floating edge `core/200` | the same steps (DD-U3 moved them one step lighter on Dec 10; owner Dec 11 took it back); no line at rest below `core/200`, so the compare dropdown edge is `core/200` (was `core/120`); soft hover `core/400` (F3, Dec 10; confirmed Dec 11) | point `color/border/soft-hover` at `core/400`; the rest unchanged |
| Neutral badge (Badge-2; `Badge`) | White and Black variants; Black with a hidden stroke | one neutral badge, the white look with no edge; Dark fill `--color-background-neutral` (white 15), Light unchanged; `color="black"` is an alias of white until 3.0 | drop the Black variant; set the Dark White fill to background/neutral |
| Cooper entry label (W-1; `FtaButton`) | tooltip "{label}" = "Cooper" | "Ask Cooper" with the shortcut (Ctrl+. / ⌘.); the assistant itself stays "Cooper" | rename the button label and tooltip |
| Pie and donut legend (DV-U4b; `PieChart`, `DonutChart`) | the list beside the chart with each slice's value | names only (the % sits on the slice); a slice too small for its label shows its % in its row; an amount (not a share) shows in every row | drop the values from the legend rows of share donuts |
| Table tabs during a search (NV-U3b; `DataTable`) | tabs at 0 disabled when a search finds nothing; 0 tabs hidden | every tab visible and clickable with its count, 0 included; a 0 tab opens the "No results" state | show 0 tabs enabled in the search examples |

## Figma clean-up list (archive at the Figma clean-up)

Hidden or leftover layers and variants the kit doesn't build. They are not parts of the component; archive them at the Figma clean-up (BUILD-2.0.12 A13, owner Dec 9).

| Component (Figma) | Leftover | Decision |
|---|---|---|
| Node card, User type (`NodeCard`) | hidden second badge, error icon and capex-card layers | CD-U1, owner Dec 10: leftovers, not built |
| Source card (`SourceCard`) | hidden "Label" layer | CD-U4, owner Dec 10: never shown and not a variant, not built |
| table-sort-atom (`Table`) | the Disabled variant | DD-U5, owner Dec 10: not built |
| collaborator (`Collaborator`) | the Pressed variant | CD-U3, owner Dec 10: the row is not clickable, no Pressed state; not built |

## Raw values in Figma (K-N2, decided Nov 30; rule 11.1)

Where Figma has a raw, unbound number or colour and the kit uses the nearest token (these were `/* raw in Figma */` markers in the code until Nov 30). In the Figma pass, bind each to the kit's token, or leave it and keep the row.

| Kit file · selector | Kit value (the token it reads) | Note |
|---|---|---|
| `activity.css` · `.ifs-composer--multi .ifs-composer__row` | `padding:var(--size-14) var(--space-400) 0` | 14 |
| `activity.css` · `.ifs-comment-edit__field` | `padding:var(--size-14) var(--space-400)` | 14 |
| `activity.css` · `.ifs-file-card__tile` | `background:radial-gradient(circle at 30% 20%,var(--color-background-accent-purple-glow),transparent 70%)` | blurred "Lights" group |
| `canvas.css` · `.ifs-node-card--solid:hover` | `background:linear-gradient(135deg,var(--color-background-sheen-from),var(--color-background-sheen-to))` |  |
| `canvas.css` · `.ifs-canvas` | `background-image:radial-gradient(circle,var(--color-background-neutral-softer) 1.4px,transparent 1.6px)` | pattern dot |
| `charts.css` · `.ifs-dv-header__drag` | `color:var(--color-icon-handle)` |  |
| `charts.css` · `.ifs-chart__refline` | `stroke:var(--color-data-viz-reference)` |  |
| `charts.css` · `.ifs-evidence__seg::before` | `background:repeating-linear-gradient(90deg,var(--seg) 0 2px,transparent 2px 4px)` | dot spacing |
| `data.css` · `.ifs-avatar__base::before` | `background:linear-gradient(180deg,var(--color-background-sheen),var(--color-background-transparent))` |  |
| `data.css` · `.ifs-avatar__base::after` | `background:linear-gradient(0deg,var(--color-background-neutral-strong),var(--color-background-neutral-stronger))` |  |
| `data.css` · `.ifs-avatar--cooper` | `--av-fill:radial-gradient(circle at 35% 30%,var(--color-cooper-art-light) 0,var(--color-cooper-art-pink) 22%,var(--color-cooper-art-copper) 55%,var(--color-cooper-art-violet) 120%)` |  |
| `extras.css` · `.ifs-phone__flag` | `border-radius:var(--size-1)` |  |
| `navigation.css` · `.ifs-tab` | `gap:var(--space-150)` |  |
| `navigation.css` · `.ifs-stage` (was `.ifs-step`) | `gap:var(--space-150)` |  |
| `navigation.css` · `.ifs-canvas-column` | `padding:0 var(--space-500)` |  |
| `navigation.css` · `.ifs-canvas-column__inner` | `gap:var(--space-150)` |  |
| `navigation.css` · `.ifs-navbar` | `gap:var(--space-500)` |  |
| `navigation.css` · `.ifs-navbar__left` | `gap:var(--space-600)` |  |
| `navigation.css` · `.ifs-navbar__item` | `padding:var(--space-150) var(--space-250)` |  |
| `patterns-activity.css` · `.ifs-compare-dd__field` | `box-shadow:inset 0 0 0 var(--border-width-default) var(--color-border-on-overlay)` |  |
| `patterns-activity.css` · `.ifs-compare-header__label` | `color:var(--color-text-soft)` (owner Dec 11; was `--color-text-on-solid-softer`) | (#ffffff @ 75%) |
| `patterns-approval.css` · `.ifs-ivi__axis` | `min-width:23px` | grows to the widest tick (F-30) |
| `patterns-approval.css` · `.ifs-ivi__axis` | `padding-bottom:var(--space-600)` |  |
| `patterns-approval.css` · `.ifs-split-button` | `gap:var(--size-1)` |  |
| `patterns-comments.css` · `.ifs-cpin--open` | `border-radius:var(--size-20) var(--size-20) var(--size-20) var(--radius-mark)` |  |
| `patterns-comments.css` · `.ifs-cpin--open .ifs-cpin__avatars` | `gap:var(--space-150)` |  |
| `patterns-comments.css` · `.ifs-cpin__body` | `gap:var(--space-150)` |  |
| `patterns-comments.css` · `.ifs-cdcard__buttons` | `gap:var(--space-150)` |  |
| `patterns-comments.css` · `.ifs-cdcard__comment` | `gap:var(--space-150)` |  |
| `patterns-comments.css` · `.ifs-cdcard__where` | `gap:var(--space-150)` |  |
| `patterns-documents.css` · `.ifs-pin-pole__label` | `-webkit-text-stroke:var(--border-width-selected) var(--color-border-pin-label)` | 1px OUTSIDE text stroke |
| `patterns-documents.css` · `.ifs-pin-pole__label` | `text-shadow:var(--shadow-pin-label)` (`0 0 4px` `--color-shadow-label`) | the label glow; a shadow token since the final check (TK-7, Nov 30) |
| `patterns-cooper.css` · `.ifs-msg-input--multi .ifs-msg-input__field` | `padding:var(--size-14) var(--space-400) var(--space-150)` | 14 (final check TK-24) |
| `patterns-cooper.css` · `.ifs-cooper-msg__reasoning ul` | `padding-inline:var(--size-18) 0` | 18 (final check TK-24) |
| `patterns-cooper.css` · `.ifs-chat-bar--multi .ifs-chat-bar__field` | `padding:var(--space-300) var(--size-14) 0` | 14 (final check TK-24) |
| `patterns-nav-bar.css` · `.ifs-home-row-card__rank` | `padding:var(--size-18) var(--space-400)` | 18 |
| `patterns-nav-bar.css` · `.ifs-nav-tree__children` | `padding-inline-start:var(--size-18)` |  |
| `patterns-table.css` · `.ifs-data-table--ranked .ifs-table__th:first-child` | `padding-inline-start:calc(var(--space-50) + var(--size-24) + var(--space-100))` | 2px cell pad + 24px pin + 4px gap |
| `states.css` · `.ifs-coverage` | `gap:var(--space-250)` |  |
| `states.css` · `.ifs-map-field__row` | `gap:var(--space-50)` |  |
| `src/gallery/patterns-evidence.jsx` · `SCOPE_COLORS` | data-viz categorical 1 · 3 · 5 · 7 | Figma's peer-benchmark scope bars are raw hex; rose 8 matched a token exactly |

## Token renames for the Figma pass (K-N1, decided Nov 30; rule 11.6)

Every token starts with a type word from one list. The code moved 53 names (old names stay as aliases until 3.0); the Figma variables and effect styles that exist should take the same names. The full list is `tools/figma/rename-map.tsv` (rows marked "rename (type word, K-N1)": old Figma path → new Figma path, old CSS → new CSS). Main ones: `page/margin` → `layout/page-margin`, `page/gap` → `layout/page-gap`, `float-inset` → `layout/float-inset`, the menu widths `layout/menu-width-s|l` (not in the 2.0 file yet; Flexy used this path), the region, table-column and breakpoint names under `layout/…` (code-only today), the effect styles `drop-shadow/*` and `inner-shadow/*` → `shadow/*`, `effect/data-viz/dim` → `color/data-viz/dim-filter`. Local helpers (`--slot-*`, `--span-*`, `--panel-cols`, `--cooper-compact-*`, `--map-glass`) are not tokens and have no Figma variable.
