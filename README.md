# Catalyst Design System 2.0

The coded Catalyst Design System 2.0, the source of truth from Nov 30: it starts from the IFS Design System Figma library (`atgUmwcA1AE5sjFoWBT7ar`); where a decision differs, the kit wins, new components come only when decided, and each difference is recorded in [guide/figma-differences.md](guide/figma-differences.md) (rule 11.5). With user-selectable density and a type and spacing scale set against best-in-class design systems. Current version: **2.0.7**. Releases follow [guide/release.md](guide/release.md) (SemVer from 2.1.0).

## Use it

| What | Where |
|---|---|
| Prototype bundle (exposes `window.IFS` and `window.Catalyst`) | `dist/ifs-ds.js`, `dist/ifs-ds.css` |
| Over the CDN, pinned (use this in a product) | `https://cdn.jsdelivr.net/gh/shinyc01/catalyst-design-system-2@v2.0.7/dist/ifs-ds.js` (and `.css`), once tag `v2.0.7` is on GitHub |
| Over the CDN, latest build (GitHub Pages on `main`; prototypes only, it changes with every merge) | `https://shinyc01.github.io/catalyst-design-system-2/dist/ifs-ds.js` (and `.css`) |
| Prototype starter | `template.html` |
| Storybook (every component, density switch in the toolbar) | https://shinyc01.github.io/catalyst-design-system-2/dist/storybook/ |
| Demo: six Catalyst screens, Display settings behind the gear icon | https://shinyc01.github.io/catalyst-design-system-2/demo/ |

**Start here (2.0.7).** 1. Pin a version: the tag URL above, never the latest build ([guide/release.md](guide/release.md)). 2. Copy `template.html` and change the two kit URLs to the pinned ones. 3. Read [guide/rules.md](guide/rules.md), then [guide/components.md](guide/components.md), [dist/api.md](dist/api.md) for props and [guide/words.md](guide/words.md) for the words.

Every component is `IFS.<Name>` (for example `IFS.Button`, `IFS.DataTable`); `IFS.format` formats numbers, money and dates; `IFS.Stack` / `IFS.Inline` lay out screens.

**Load it** (as in `template.html`): React, then the kit, then your screen.

```html
<script src="https://unpkg.com/react@18.3.1/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js"></script>
<script src="https://unpkg.com/@babel/standalone@7.26.4/babel.min.js"></script> <!-- only if you write JSX in the page -->
<link rel="stylesheet" href="https://shinyc01.github.io/catalyst-design-system-2/dist/ifs-ds.css">
<script src="https://shinyc01.github.io/catalyst-design-system-2/dist/ifs-ds.js"></script>
<div id="root"></div>
<script type="text/babel" data-presets="react">/* your screen: IFS.Button, IFS.DataTable … */</script>
```

**Density.** Three levels, as a user setting: Spacious, Comfortable (default), Compact (rule 3.11 in `guide/rules.md`). Density changes type, component heights, the room inside containers and fixed table column widths; never the page frame, icons, radius, borders, elevation, colour or motion.

| | Spacious | Comfortable | Compact |
|---|---|---|---|
| Body text (`--font-size-m`) | 16/24 | 14/20 | 12/16 |
| Heights `--size-control-xs` · `s` · `m` · `l` · `xl` | 24 · 28 · 36 · 44 · 52 | 20 · 24 · 32 · 40 · 48 | 20 · 24 · 28 · 32 · 40 |
| Container padding (`--space-inset`) | 20 | 16 | 12 |
| Table row (`--size-table-row`) | 64 | 52 | 40 |
| Fixed table columns (`--layout-density-scale`) | 1.2 | 1.05 | 0.95 |

Icons are drawn at 12 / 16 / 24 in every density (rule 6.1).

**Fonts.** Inter and JetBrains Mono ship with the kit (`fonts/`, copied to `dist/fonts/`; rule 2.1): no third-party request, so a strict Content Security Policy needs only `font-src 'self'` (plus `data:` for single-file prototypes, which embed them). If they fail to load, a metric-matched Arial / Courier New fallback keeps the layout steady.

**User settings the kit reads** (the product builds the settings screen): density (`IFS.setDensity`), lite glass (every glass blur 10, for low-end machines and remote desktops: `IFS.setOrgGlass('lite')` for the organisation's default, `IFS.setGlass(…)` for a person's own choice, which wins), good vs bad colours (`IFS.setOrgDiverging('red-green')` for the organisation's default, `IFS.setDiverging(…)` for a person's own choice, which wins; default azure ↔ rose), single-key shortcuts on / off (`IFS.setShortcuts('off')`), the formatting options in `IFS.format.configure`, and the investment / project name (`IFS.format.configure({ entity: 'project' })`, read through `IFS.term`). The "Cooper suggestions" setting (rule 8.70, personal, on by default) has no kit hook yet.

**Token names.** Every token starts with its type word and matches its Figma path (`color/text/soft` → `--color-text-soft`; rule 11.6). The old names (`--text-primary`, `--control-h-m` …) still work as aliases until 3.0; `dist/tokens.txt` lists the new names, then the deprecated ones; `dist/tokens.json` is DTCG 2025.10 with `$deprecated`, its groups nested like the Figma paths (`color.text.link`, `color.border.input.strong`, `color.data-viz.categorical.1`; since 2.0.8 the code-only colours too); the full old → new list is `tools/figma/rename-map.tsv`.

## Files

| File | What it holds |
|---|---|
| `guide/rules.md` | The rulebook in the 11 foundation categories (colour, typography, layout and space, shape and depth, motion, iconography, interaction and states, content, accessibility, data visualisation, tokens and system), then page headers, map slots, component use and open questions; an old → new number table at the end (renumbered Nov 25) |
| `guide/components.md` | The catalogue: which component for what, and the patterns |
| `guide/words.md`, `guide/words.json` | The word list (rule 8.43): terms with definitions, UI verbs, words we don't use; the JSON is the source (`tools/gen-words.mjs`), both ship in `dist/` |
| `guide/release.md` | Releases and versioning: SemVer from 2.1.0, deprecation, changelog headings, upgrades |
| `guide/figma-differences.md` | Where Figma and the kit differ: the Figma pass list (rule 11.1) |
| `guide/figma.json` | Figma keys, node ids and variant axes per component; pattern sources; Figma review items (Storybook warnings) |
| `guide/tiers.json`, `guide/usage.json` | Data for the generators (component tiers; handover usage counts) |
| `dist/api.md` | Every component's props (generated) |
| `dist/icons.txt`, `dist/tokens.txt`, `dist/tokens.json` | Icon names; every token with its value, new names then deprecated aliases; the same as DTCG JSON (generated) |
| `src/tokens.css`, `src/foundations/*.css` | Tokens: colour roles, type, spacing, layout, motion; primitives in `palette.css`, old names in `deprecated.css`; `tokens.css` also holds the `.t-*` text-style and `.fx-*` effect classes |
| `src/icons.js` | `window.IFS_ICONS`: SVG markup per icon and size, exported from Figma |
| `src/components/<family>.css + .jsx` | Components, one pair per Figma family; `index.js` is the entry, `registry.js` the shared `IFS` object |
| `src/gallery/<family>.jsx` | Every variant and state; the source of the Storybook stories |
| `src/stories/` | Generated by `tools/gen-stories.mjs`; don't edit |
| `src/docs/*.mdx` | Hand-written Storybook pages |
| `src/docs/Foundations.stories.jsx` | Storybook › Foundations: colour, type, spacing, sizes, layout, shape. Read live from the CSS (all three densities side by side), so it never needs updating |
| `fonts/` | Self-hosted Inter and JetBrains Mono (woff2; sources, checksums and licence in `fonts/README.md`) |
| `build.mjs` | esbuild → `dist/ifs-ds.js` + `dist/ifs-ds.css` + `dist/fonts/`; `inline` makes single-file prototypes (fonts embedded) |
| `tools/` | Generators, `extract-spec.js` (exact Figma specs), `check-direction.mjs` (RTL progress), `shot.sh` (screenshots), agent briefs |

## Versions

- **2.0.1** (Nov 17–18, 2026): type and spacing. Two-layer type tokens and 16 styles; Small is rare and Compact Small is 11; no uppercase style; one `--space-*` scale with density roles (`inset`, `stack`, `section`); fixed table rows and headers; page grid by screen width.
- **2.0.2** (Nov 18–19): layout. Breakpoints 600 / 1024 / 1440 / 1920 with 12 columns; cards on columns, panels at fixed sizes (380 / 600); Flexy's Figma integration.
- **2.0.3** (Nov 19):
  - Code in rem, Figma in px.
  - New spacing roles `inset-l` and `table-x`; table header text centred, no cell padding.
  - Title levels by role (PageTop, thin headers, cards, charts, HomeRowCard); no H1 for numbers; Label/M/UPPER removed.
  - Round 1 sizes (chips, search, Smart Search, phone picker, checkbox / radio rows, badges); Compact small controls; minimum target size; icon-only controls are IconButtons.
  - Panels by job (`push` / `over`); side nav folds by available space; the grid follows the content area.
  - Three page headers and their narrow behaviour.
  - Map slots: one panel per side, no map minimum, top and bottom bars nudged by panels, narrow overlay and sheet.
  - One Menu, one StatCard, one NavBar, one EvidenceButton, one legend; charts use data-viz colours only.
  - Calendar from the locale; tables scroll with column minimums; reflow at 400% in scope; start / end instead of left / right.
  - Docs merged into `guide/rules.md` and `guide/components.md` (values live there).

- **2.0.4** (Nov 20):
  - Side nav shows the pages of where you are; none on a stepper flow inside an entity.
  - Page container `.ifs-page` (page margin on all four sides).
  - Thin header height from its content; entity header = back, name, ID, title menu ▾ (Activity), status, the same on every step.
  - Workflow panels (System confidence) start open; extra-information panels start folded.
  - Card title row = title · meta · actions (`ContentCard meta`); stat card S by default (`StatCard` with no `size`), `size="m"` only for a key-figure row at the top of the page with no title above.
  - Cooper bar by page (`BottomSheet type="documents"` inside an entity).
  - Table groups open / collapsed / locked; `ApprovalChainTable stages` for several approval stages.
  - The kit places the map's top and bottom bars itself (`placeMapSlots`), no flash; StagedAppShell removed; Storybook Foundations pages.
  - Workflow panels start open, and every panel can fold (`Panel collapsible={false}` only when a screen is asked to stay open).
  - Feedback: Alerts are error or warning only; success = snackbar for the user's own action, notification (tray + live snackbar) for news.
  - Small `SegmentedControl` at the control height outside, with full-height hit layers; widgets a page gap apart; the full Cooper chat floats one page margin in (over).
  - `SmartSearch` is the default search; modal footers have one Primary; Evidence 90% is Review; collaboration Save always on; component text is the screen's content.

- **2.0.5** (Nov 24):
  - Foundations (Nov 23): size ladder and nested insets; shape (border-width and radius roles, odd widths snap to 1); four elevation levels (page, raised, floating, modal) with z-index bands; naming (one word per meaning, old names kept as aliases until 3.0, tokens.json in DTCG); the colour fold onto one palette; number, money and date formatting; motion tokens and the open/close map with one reduced-motion rule.
  - States and components (Nov 24): one focus ring on every control; loading (one dotted loader, one pulsing skeleton); rebalanced status scales with five status words; the map pin (`MapPinDot` danger · warning · neutral); the stepper's completed steps; record preview as a push panel.
  - Foundations restructured into 11 categories (Colour, Typography, Layout and space, Shape and depth, Motion, Iconography and imagery, Interaction and states, Accessibility, Content, Data visualisation, Tokens and system), matched in the Figma file.
  - Data viz moved to 2.0.6 (the widget builder pattern later moved to phase 2).

- **2.0.6** (Nov 25): the remaining foundations. Changelog headings per `guide/release.md` from here on.
  - **Added**
    - Data viz foundation (rule 10.1 and section 10): the chart card, heights on the dashboard row unit `--size-data-viz-row` (116 / 100 / 84), axes, legends, hover and tooltip, the v2g categorical palette, sequential and diverging ramps, stacks and bars, states, one chart text scale (`--font-label-s-medium`), chart-point targets (G8).
    - Chart header: H4 title with an optional one-line `subtitle`; `description` for screen readers; the drag handle, drag from the header and keyboard move (Space, arrows, Esc; "Move" in ⋯); Edit with Cooper folds into ⋯ below 416 px. Rule 10.12: the same entity keeps the same colour across a screen's charts.
    - Forced colours (G1, rule 9.13): strokes become outlines, selection is Highlight, glass turns solid, data colours keep an edge; charts follow Power BI's high-contrast model.
    - Contrast targets (G2, rule 9.14); primitives `--palette-danger-350`, `--palette-danger-550`, `--palette-core-450`, `--palette-core-165`, `--palette-collaboration-user-1…15`; roles `--color-border-input-strong` (+ `-hover`), `--color-icon-map-pin-neutral|danger`, `--color-cooper-background-stronger`.
    - Glass (G3, rule 4.2 materials table): `--color-surface-map-glass`, `data-base-map` / `CanvasBackground baseMap` / `IFS.setBaseMap`, solid twins for reduced transparency, lite glass (`data-glass="lite"`, `IFS.setGlass`, `--blur-glass`).
    - Keyboard and focus (G4, rules 9.15–9.18): skip link in `AppShell`, focus on open goes to the first field or the title, return focus to the trigger's nearest container, `inert` behind modals and scrim drawers, switchable single-key shortcuts (`IFS.setShortcuts`, `IFS.shortcutAllowed`).
    - Status messages (G5, rule 9.19): `IFS.announce` with two live regions in the page from load; `IFS.useSnackbarTiming`; `toast.command()`.
    - Self-hosted fonts (G6, rule 2.1) with metric-matched fallbacks. Release policy (G7, `guide/release.md`).
    - Rule 10.7, groups with levels: a stacked group keeps its dark categorical slot and its levels step lighter on that slot's ramp (2 · 4 · 6 · 8); the dark slots now reference ramp step 2. Rule 11.6: `-solid` documented as the opaque-twin suffix.
  - **Changed**
    - Chart card title H4 in `--color-text` (was Label/M/medium, text tertiary); default chart card = 3 dashboard rows + 2 page gaps (380 / 332 / 284 at a 16 gap; replaces item 6's S-inline unit).
    - Dashboards use the M stat card with the description inline (rule 2.6); its title → value gap is `--space-inset`; stat card descriptions `--color-text-soft`.
    - Snackbar timing (rule 14.12): with an action at least 10 s, then until the next command; without one 6 s; one action snackbar at a time. The Snackbar has no live role of its own.
    - Fields (C3): a 30% bottom line instead of the outline (hover 40); error = danger outline only. Switch off 40% edge (hover 60); slider track 40% when its value is hidden; segmented selected item and date-range days get a 40% outline.
    - `--color-text-danger` → red 350; live text that used the disabled colour → text-softer; overlay placeholders, menu descriptions on hover and attachment meta → text-soft; light data-viz bars take black labels; collaboration colours (direction 5 at 5%, user 13 olive) with white initials on every user; map pins option B; comment pins white meta, Cooper pin cooper 600; NodeCard counter = the tag chip; solid NodeCard caption stays white 85 when selected.
    - Every glass blur 80 reads `--blur-glass`.
    - The Chart / Table switch is `SegmentedControl` M with square icon segments (D1 had S).
    - `StatCard` default size is M (was S since 2.0.4); S is an option for dense page layouts (rule 2.6).
    - Every chart-card header title is H4 in `--color-text`, the older organism `DataVizCard` (and so `WidgetFrame`) too; stat card titles stay Label/M/medium in text-soft.
    - Keyboard: "/" focuses the global search (the convention); Cooper opens with Ctrl+. / ⌘. (`IFS.cooperHotkey` in its tooltip); single-key shortcuts are switchable (rule 9.18).
    - Map glass on a map that doesn't declare its base map is the safe black 85; only a declared matching map gets black 40 (rule 4.2).
    - Investment value impact: loss / gain on the diverging pair (loss pink, gain azure; was red / green); `TimelinePhase color` takes a categorical slot (family names still work).
    - `guide/rules.md` regrouped into the 11 foundation categories (A15), then page headers, map slots, component use and open; the old → new number table is at the end of the file.
  - **Deprecated** (until 3.0)
    - The pre-2.0.6 data-viz colour group roles `--color-data-viz-<group>-data-N` (and the older `--data-viz-<group>-data-N`), `data-1…10`, and group-name `color` values on charts → categorical slots and the sequential / diverging ramps (aliases in `src/foundations/deprecated.css`).
  - **Removed**
    - The Google Fonts `@import` from the kit (prototypes may still load Google Fonts themselves).
  - **Fixed**
    - Icons with clip paths or gradients (e.g. `cooper-evidence-icon`) get unique ids per instance, so every instance draws its own art.
    - A `Spinner` inside `LoadingRegion` no longer announces twice.
- **2.0.7** (Nov 26): content foundations and components.
  - **Added**
    - Rule 10.13 reference and forecast lines (Carbon, Atlassian convention): `references = [{ value, label }]` on `ColumnChart`, `BarChart`, `GroupedColumnChart`, `StackedColumnChart`, `LineChart` and `AreaChart` (1 px dashed `--color-border-strong`, labelled at the end, in the legend and the table view); `LineChart forecastFrom` (dashed after today, a "Today" marker, "Forecast" in legend, tooltip and table); `forecast: true` on a `ColumnChart` datum (hatched in the series colour, see Changed).
    - `StackedColumnChart levels`: groups with levels inside (rule 10.7): the group's dark slot on the baseline and its family's ramp upwards (every other step up to 4 levels, every step up to 8, then Other). The demo dashboard uses it instead of the bar atoms.
    - Line and area charts: missing values break the line, a lone value is a dot, the tooltip says "No data"; `connectGaps` joins across with a dotted bridge (rule 10.10).
    - `legendPosition` (`below` | `beside`) on every core chart; unset keeps the type's default (rule 10.5).
    - `--color-background-neutral-strong-hover` (white 30), the CircularButton hover.
    - `.ifs-page--wide`: tables, dashboards and maps cap content at `--layout-max-content-width-wide` (2240) instead of 1600 (rule 3.15).
    - Rules: 11.8 strings ready for translation; 9.14 text spacing (WCAG 1.4.12); 9.20 interim table keyboard rule until the phase 2 grid; a 1280 × 720 check frame next to 1440 × 810 (rule 3.13).
    - Good vs bad colours setting: the organisation picks the default (`IFS.setOrgDiverging('red-green')`), each person may override it (`IFS.setDiverging`, remembered; `null` goes back to the organisation's), e.g. someone with red-green colour blindness; `data-diverging="red-green"` swaps every diverging chart to red (worse) ↔ green (better); default azure ↔ rose (rule 10.8, a user setting).
    - Content foundations (G9, decided Nov 26): rules 8.33–8.42 grammar and mechanics (names, acronyms, numbers and dates in text, lists, "and" not "&", no slash or N/A, punctuation with the Oxford comma, curly quotes and "…", shortcuts, re- words), 8.43–8.44 word list, 8.45–8.51 help text (the help ladder, placeholders as an example value, descriptions, tooltips, term definitions, teaching, empty-state text), 8.52–8.56 messages by surface, 8.57–8.65 Cooper's voice; 9.21–9.26 accessible text (names, images, chart text, maps, screen-reader-only text, no sensory instructions); 9.19 gets the announcement wording. Appended, so no older number moved.
    - Word list: `guide/words.md` and `guide/words.json`, shipped as `dist/words.md` and `dist/words.json` (40 terms with definition, don't-use list and notes, 25 UI verbs, 44 words we don't use). 30 definitions are `confirmed: false` until a product owner pass. "Investment" notes the organisation setting that renames it "project" (an admin sets it); "project" is no longer banned. `words.json` is the source; `node tools/gen-words.mjs` writes `words.md` (`--check` to verify).
    - `RecommendationDetail applyLabel`: the confirm button names the change (default the recommendation's title; rule 8.60).
    - Required marker (audit run 2 C1, rule 14.4): `required` on `TextField`, `TextArea`, `PhoneField`, `Select`, `Combobox` and `DatePicker` draws an asterisk after the label (`RequiredMark`, hidden from screen readers) and sets the native `required` / `aria-required`; `FormCard` fields are required unless `required: false`, and the form shows "Fields marked * are required." at the top (WCAG 3.3.2). Optional fields may be shown again.
    - `ColumnChart plan: true` (rule 10.13, IBCS): a planned value outlined in the series colour, no fill; `planLabel`, `forecastLabel`.
    - Cooper's limits (rule 8.66): `CooperLimitsNote`, the standing line "Cooper can make mistakes. Check the sources before you decide." under the input of both chat panels (`limitsNote`). Rules 8.66 (also the one-time first-open card) and 8.67 (rating answers; not in the kit until it has icons and a Figma component).
    - `IFS.format.plural(count, { one, other, … })` (ICU-style plural forms, rule 11.8) and `IFS.term('investment', { count, capital })` fed by `IFS.format.configure({ entity: 'project' })` (an organisation setting, an admin sets it); the approval, Cooper, widget-builder patterns and the demo take the entity word from it.
    - `AppShell title module`: the browser tab title "{page} – {module} – IFS Copperleaf" (rule 9.27, WCAG 2.4.2); the demo screens set it.
    - `AppShell product`: the tab title ends with the product's own name (default "IFS Copperleaf"; rule 9.27).
    - `Button href`: a move renders as a link with the Ghost look (rule 14.1).
    - `RemoveCollaboratorModal body` (the screen names its record; default "They lose access.").
    - Rules (audit run 2, decided Nov 26): 8.68 positive checkbox and switch labels, 8.69 "by Cooper" outside the chat, 8.70 when Cooper speaks first (the "Cooper suggestions" user setting), 8.71 Cooper's progress text names real work, 9.27 page titles, the text-growth table in 11.8; 9.10 permanent disabled reasons also as visible text.
  - **Changed**
    - SegmentedControl (Nov 26): small options are 24 px again (28 / 24 / 24 by density; the control 4 taller), and M is the default everywhere; S only in the page and thin headers (rule 14.15).
    - Disabled actions (rules 14.4, 9.10, Nov 26): an incomplete form or a fixable missing step never disables the primary action; on submit the page scrolls to and focuses the first problem (a summary with links only across pages, tabs or steps); grey out only for permissions, work in progress or an empty single text box, with `Button disabledReason` (focusable, a tooltip says why). Trace "Send for approval" now shows the first open item instead of staying disabled; approval Publish says "Publishes when every reviewer approves (n of m so far)".
    - Table card filter with counts becomes a Select below 600 px (WCAG 1.4.10).
    - Voice (rules 8.1–8.6, G9, Nov 26): trustworthy, precise, empowering; reads like a well-prepared briefing; the person decides; bad news plain with the way out; short forms except legal and high-stakes text; Cooper is a sidekick that calls people by first name, gives one line of why and is never sycophantic.
    - Categorical palette (rule 10.7): six families in colour-wheel order, violet → indigo → azure → teal → terracotta → rose, each a dark then its light partner; violet is slot 1, the base colour of every dashboard. All 12 stay distinct in normal and colour-blind vision; every slot clears info blue, Cooper copper and the status colours. Values in `foundations/palette.css`.
    - Sequential ramps (rule 10.8): one 9-step ramp per family, step 2 = its dark slot; the default ramp is violet (was azure) and a single-hue chart uses the ramp of the entity it shows (rule 10.12). `HeatmapChart ramp` defaults to `violet`.
    - Diverging: azure ↔ rose (rose replaces pink; same sides as 2.0.6).
    - Rule 10.12: one colour key per screen: entities in more than one chart take the dark slots first (and own that ramp), other charts take the free slots in order, reuse only when all 12 are taken.
    - Rule 10.7: levels inside a group use the whole ramp (every other step up to 4 levels, every step up to 8, then Other); black labels from step 3.
    - Tooltips (rule 14.11, WCAG 1.4.13): two versions. UI tooltips are hoverable (the pointer can rest on the bubble), close after a 100 ms grace (`--motion-duration-100`), and Esc closes them from anywhere; chart tooltips follow the pointer across the data and stay while it is over the plot.
    - `IconButton` and `Badge` default to size S (was M), as rules 6.2 and 14.15 say (SegmentedControl went to S and back to M the same day, see above); the map tool buttons, the bottom-sheet upload button and the Chart / Table switch pass M.
    - CircularButton D3: rest white 20, hover white 30, pressed `--color-state-pressed` (5, rule 7.1), a `--color-border-strong` edge and white ink in every state, hotkey text-soft (white on hover). The circular fills leave the held list (rule 11.6).
    - `DataTable` hover-only row actions hide with opacity, so Tab always reaches them (rule 9.20).
    - The empty, loading and error look restyle (rule 7.2) moves to Flexy's icon and small-visual exploration: no look has been decided, so 2.0.7 keeps today's look.
    - Case (rule 2.9, G9 C1): sentence case everywhere, titles, headings, navigation, confirmations and empty states included (was Title Case for titles, headings and navigation); rules 8.18, 8.22 and 8.24 examples follow, with curly quotes. Gallery and demo titles, tabs, segments, column headers and role labels follow; record, people and document names keep their case.
    - Buttons never truncate (rule 2.12): the layout changes instead.
    - Rule 8.9 term list: investment (renamable), program (an investment type), budget = a spend constraint and constraint the umbrella, alternative never "option", people not users, the send-back pair. Rule 8.10: the short verb when the object is clear, the full action for Cooper, bulk actions and other items. Rule 8.14: link text. Rule 8.21: there is no info alert (rule 14.12); neutral information goes in a description, a status or a page-top warning Alert.
    - Send-back (G9 C12, R26): "Request more information" / "Request more info" becomes **Request revisions** (gallery, demo and docs; behaviour kept); the status is **Needs revision** (`ApprovalChainTable` stage status was "Changes requested"); the snackbar "Revisions requested" with the description "Sent back to {name}.".
    - `FormCard`: no "Submit" default; `primaryAction.label` falls back to "Save".
    - Form errors (audit run 2 B-02 / B-03, rules 8.18, 9.19, 14.4): `FormCard` shows each error inline, scrolls to and focuses the first and announces one polite count ("3 fields need attention", plural-safe: "1 field needs attention"); the summary list on a single page is gone. Assertive only for a blocking error that appears without focus moving.
    - Confirmation buttons (B-01, rules 8.24, 8.52): the short verb ("Delete", "Publish", "Remove"), since the title names the object; the gallery publish / send dialogs drop "Are you sure…" and "Publish now" / "Send now"; the comment delete and collaborator remove dialogs follow.
    - Placeholders (B-10, rule 8.46): never instructions. `Select`, `Combobox`, `DatePicker`, `CompareDropdown`, `AddNodeButton` and the trace answer field have no default placeholder (was "Select…", "Search item", "Select date", "Select framework", "Type…", "My answer"); `SmartSearch` defaults to "Search" (was "Ask anything…"), the column filter to "Search"; screens say what they search ("Search ideas", "Search comments").
    - Counts (B-12, rule 8.35): "3/5" only inside a compact pill or button; accessible names say "3 of 5" (`CollaboratorsButton`, trace gate indicators, approval stage counters).
    - Create, not New (B-24, rule 14.2, words.md): every create button says **Create**; the demo Build page has "Create ▾" (a Menu: Idea, Program).
    - Trace (B-09): the warning button "Okay" is **Mark as reviewed**; warnings and notes count as "reviewed".
    - Rule 10.13 actual / plan / forecast (R1 + A11Y M2, IBCS): forecast bars are hatched in the series colour (were the light partner slot, which could clash with rule 10.12); plan bars outlined; in forced colours plan and forecast get a dashed outline and dashed legend keys stay dashed.
    - Chart states (B-05, B-18): empty "Not enough data yet" (the screen passes when the data will appear), error body "The server didn’t respond. Try again in a minute.", the skeleton is named "Loading {title}", the plot never falls back to the name "Chart".
    - Accessibility (audit run 2): `disabledReason` is always the button's description (M1); the chart tooltip stays inside the window and wraps (L1); Cooper answer buttons wrap (L2); the chart tooltip has an edge in forced colours (L6); "View reply from {name}" (L7); documents pin dots get a 24 px hit area, the dot unchanged (M3; `--pd-hit` for a scaled map).
    - Copy (audit run 2 A): no em dashes as sentence punctuation, sentence-case "Add collaborator" (later "Invite collaborator", see the rules and words line below) and "3 documents", no "~", "vs" or "&" in sample sentences, words.md notes that the reviewer's disabled "Revisions requested" is the action's past tense (B-14).
    - Tokens (audit run 2 T2): `.ifs-page--wide` redeclares the grid spans for the 2240 cap; the demo table and dashboard screens use it; `--layout-max-content-width` moves to layout.css; TimelinePhase old group names draw the same colours as charts; the canvas pan gap reads `--size-64`.
    - `ApprovalChainTable`: the "User" column is "Person"; the reminder snackbar reads "Reminder sent" + "You can send another in N hours."
    - No-results headings name the search ("No results for “WDRM-2”") or the filters ("No matches for these filters"): `Combobox` (`emptyTitle` default), `ActivityPanel`, `ApprovalChainTable`, `CommentsPanel`, Cooper history search, `DataTable`, the documents popover and the widget drawer ("No widgets match “…”").
    - Cooper strings (rules 8.61, 8.62): "You stopped this answer.", "Cooper couldn’t finish this answer.", "You’re offline. Cooper will answer when you reconnect."; the chat placeholder "Ask Cooper" (was "Write anything, I’m reading"); recommendation notes without hype.
    - `Tooltip` text wraps inside the 20rem bubble (rule 8.48; was one line).
    - Placeholders: `Search`, `Popover search`, the NavBar search and the documents popover say "Search" or what they search (was "Search for..."); "Search by name or role"; no "e.g." Kit strings use curly quotes, "…", "Document removed", "Try uploading again", "This year".
    - One state pattern (final audit decision 2, Nov 26; rule 7.1): four state tokens, `--color-state-hover` (white 15), `--color-state-strong-hover` (20, on a rest fill of 15), `--color-state-pressed` (5, always) and `--color-state-selected` (10, white label). Every interactive component keeps only its rest fill and takes hover, pressed and current from them: buttons (ghost, secondary, tertiary), header items, NavItem, Tab and crumb pressed, SegmentedControl (the selected segment is 10 and keeps its outline on hover), chips, select options, menu items, nav-tree rows, Cooper history rows, comment, user and node cards, drag handles, Switch off, Prompt, CircularButton pressed. White ladders and disabled fills are unchanged.
    - Go up a level (final audit decision 3): the page header's back button, named for its destination with the new `PageHeader backLabel` ("Back to Value frameworks"; default "Back"); `Breadcrumb` only where a screen needs the whole trail (rule 14.1, the Pick table).
    - Accessibility (final audit, A11Y H1, H3–H9 and M / L): the Select family draws its label, description and error at m / l with the * marker (`description` prop, `error` as a string); icon-only view switches in page headers are named; HomeRowCard media is `inert`; no real text in the disabled grey; the Sankey source label is black on violet 4; FormCard reflows at 320; Cooper history "See all" and the rename field show the focus ring; `MapPinDot` keeps a 24 px target by itself (`scale`); cards with a main action and inner buttons (HomeRowCard, CollaboratorRow, CommentDrawerCard, NodeCard, NotificationCard, FileCard, the Cooper history rows) use one stretched button with the actions as siblings; counted SegmentedControls become a Select below 600 (`narrowSelect`); popovers and menus stay inside a 320 window; `Pager item` gives "Previous issue" / "Next issue" and an "Issue 1 of 2" count; `DataVizCard legendPosition` (was `legendPlacement`, kept as a deprecated alias).
    - Rules and words (final audit, decided Nov 26): decided rules win over the code, code that differs is a bug (rules.md intro); 8.4 defines a formal confirmation, which says "This cannot be undone." in full, and 8.24 drops that sentence where an Undo follows; 8.53 allows Cooper's chat line plus the Undo snackbar; 8.46 allows "Ask Cooper" / "Ask a follow-up" in a chat input; 2.12's per-element list decides wrapping (11.8 follows it); 8.66 the limits line in the compact and full chat panels only; reference and "Today" labels in Body/S (10.11, 10.13); dashes on a line mean forecast only, a plan is a thin outlined line (10.13); 9.10 a bulk action is disabled until something is selected, with the reason; Add inside the object on screen, Create for a standalone record (8.12, words.md); "Invite" for new collaborators; "New chat" stays (a chat isn't a record); counted SegmentedControls become a Select below 600 px wherever they are (14.6). Rule and doc text that had fallen behind the code is fixed, and the guides no longer point at files outside the kit.
  - **Deprecated** (until 3.0)
    - `ReadinessStatus right` → `end` (rule 11.4); `right` still works. `ReadinessEvaluation checks[].right` → `end` likewise.
    - `--element-button-circular-fill-default | hover | pressed` (T2-4): no longer read by the kit; aliases of `--color-background-neutral-strong`, `-strong-hover` and `--color-state-pressed` until 3.0 (listed as deprecated in tokens.txt and tokens.json).
    - `--color-data-viz-sequential-orchid | pink | yellow | cyan-*` (and the same `HeatmapChart ramp` values): aliases of violet, rose, terracotta and azure until 3.0 (guide/release.md: deprecated names are removed only in a major).
    - `DataVizCard legendPlacement` → `legendPosition` (the name every chart uses); `legendPlacement` still works.
  - **Fixed**
    - `dist/tokens.json` (T3-1, T3-6, T3-7): references to a token that also has children name its root (`{color.text.$root}`), so all 64 deprecated aliases resolve; the generator fails when any reference doesn't resolve. Counts are `number`, the `*-filter` and effect tokens are marked CSS filters, the focus rings are `shadow`; the description says the values are CSS strings (Tokens Studio and Style Dictionary read them as is). Label/S/medium nests like every other text style.
    - Cooper: the voice prompt says "Listening…" (decision 7); the chat's end padding grows with the measured input bar, so the last answer actions clear it (A11Y H2).
    - Accessibility (post-build axe sweep): `CommentComposer` `aria-multiline`; `Combobox` keeps `aria-controls` valid while "Searching…"; an unnamed `Avatar` is `aria-hidden`; dimmed `DataVizBar` values and `MapPinDot` counts stay readable; `ExploreHeader` rises to the popover layer, so its lists are never drawn under the next element (A11Y L8); `PeerBenchmark` is a `dl`; `DocumentRow` names its rows; `BottomSheet` explore has no "{label}" default.
    - Stroke widths in components read the roles `--border-width-selected` (2) and `--border-width-emphasis` (4).
    - Audit round 4 (Nov 26 night): `--color-state-current` → `--color-state-selected` and `--color-state-hover-strong` → `--color-state-strong-hover` (rule 11.6; new in 2.0.7, so no alias), nested under `color.state` in tokens.json; the deprecated element-* state names point at the state tokens. The selected segment keeps its 40% outline on hover and press; the remaining cards, rows, options and toggles follow rule 7.1 (hover, pressed); hairlines read `--border-width-default`. The current nav-tree row keeps its focus ring; table filter buttons are named from plain text (`filterLabel`); a counted `SegmentedControl` warns when it has no name; the full Cooper panel and `HomeRowCard` reflow at 320; the keyboard-active option gets the inset ring; `NodeCard`'s button covers the card; a `FileCard` without `onClick` is no Tab stop; the gallery back buttons name their destination.
- **2.0.8** (unreleased).
  - **Added**
    - `ColumnChart forecastFrom` (the last actual point, as `LineChart`) and, on `ColumnChart`, `LineChart` and `AreaChart`, the actual zone: a faint zone behind the past periods, labelled "Actual", ending at the "Today" line; drawn only when the chart has past and future periods (rule 10.13). New role `--color-data-viz-actual-zone` (white 5).
    - `ColumnChart plan: <number>` on a datum: the plan as a short line across the bar (3 px, a little wider than the bar) in the strong neutral `--color-text`, "Plan" in the legend (a line key, like the mark), tooltip and table; the value axis includes it. `LineChart` / `AreaChart` `plan: true` on a series: a thin 1 px line in the same neutral.
    - `IFS.setOrgGlass('full' | 'lite')`: the organisation's lite glass default (decided Nov 27, rule 4.2); `IFS.setGlass` stays the person's own choice, which wins (`null` goes back to the organisation's), the same pattern as good vs bad colours.
    - Glass blur roles `--blur-glass-strong` (100), `--blur-glass-soft` (40), `--blur-glass-softer` (20), next to `--blur-glass` (80): every backdrop blur above 10 reads one.
    - Role `--color-text-placeholder` (`--color-text-softer`; `--color-text-soft` on hover surfaces): every field placeholder reads it (rule 8.46).
    - Roles `--color-border-accent-blue` (info 500, was the held `--border-blue`) and `--color-border-control-pressed` (white 15, the checkbox and radio off border when pressed; was two held names), same values (Nov 30).
    - `--layout-large-panel-width` (600, Figma `layout/large-panel-width`); `--layout-region-panel-l`, the name to use (rule 3.17), reads it, same value (it reused the modal width).
    - `ColumnChart`, `LineChart` and `AreaChart` `actualLabel`, `todayLabel` and `actualSuffix`: the words "Actual", "Today" and "(actual)" as whole strings, ready for translation (rule 11.8).
    - Field errors show the danger icon `status-error-filled` (16) before the message, in the danger colour, on every field shell (TextField, TextArea, the select family, PhoneField; `IFS.FieldErrorIcon`), as rules 7.1, 9.3 and 9.14 say (IS-6, decided Nov 30): 4.48:1 or more on the page, cards and level 2 glass (4.45 on a modal).
    - `--focus-ring-offset` (the focus ring outside a 4 px ring) and `--focus-ring-offset-s` (outside a 2 px ring): the Cooper field and Cooper comment composer no longer write the ring out; same look (IP4, decided Nov 30; rule 7.3).
    - Rule 7.3, the focus ring (IP3, decided Nov 30): moved out of rule 11.5, which points to it.
    - `StackedColumnChart` and `GroupedColumnChart` `forecastFrom` (the Actual zone and the Today line, with `actualLabel`, `todayLabel`, `actualSuffix`) and `GroupedColumnChart` `plan: <number>` on a datum (one plan line across the group, `planLabel`), the same look as `ColumnChart`; off unless the screen sets them (DV-N1, decided Nov 30; rule 10.13).
  - **Changed**
    - Rule 10.13 actual / plan / forecast (decided Nov 27, replaces the Nov 26 hatch / outline / dash): our software is for planning, so forecast is the default and unmarked; bars and lines are always solid in the series colour. `LineChart forecastFrom` no longer dashes the lines after Today and drops the "Forecast" legend key; the tooltip of a past period says "Actual" and the table marks past rows "(actual)" instead of future rows "(forecast)". Rule 8.40's status-mark examples follow.
    - Lite glass (`data-glass="lite"`) lowers every glass blur to 10, not just 80: the blur 100, 40 and 20 surfaces too (the Cooper button on hover, buttons, the pager, step tooltips, canvas tools, file tiles, pins, the strong scrim, the risk status pill, the circular menu hub); fills stay the same (decided Nov 27, USER-SETTINGS row 12).
    - Placeholders on hover surfaces (a hovered or focused card or row; the level 2 menus, select lists, popovers, the calendar and column filter) use `--color-text-soft`: 5.91:1 on a hovered card in a card (was 3.31), 10.9 on the level 2 glass (WCAG 1.4.3, decided Nov 27).
    - `dist/tokens.json`: the code-only colour keys nest like their Figma paths (`color.text-link` → `color.text.link`, `color.border-input-strong` → `color.border.input.strong`, `color.data-viz-categorical-1` → `color.data-viz.categorical.1`); CSS names don't change.
    - Field hover border `--color-border-input-hover` 20 → 40, so hover reads apart from the rest border (Nov 30). It shows on popover search, `RoleSelect` and select-list rows; text fields draw their 30 → 40 bottom line, unchanged.
    - Rule 4.2: glass over light content (a photo, a document preview, an embedded page) uses the solid twin (Nov 27). Rule 8.24: no danger button; the confirm and the specific verb do the job (Nov 27).
    - The selected documents bar (`VerticalBarChartItem` active) draws a selected ring on the ring-gap black, not the focus blue (rule 7.3); `state="selected"` forces it (`"active"` still works).
    - `Tabs`, `SegmentedControl` and `Calendar`: Left and Right swap in right-to-left.
    - `HomeRowCard` shows no Open arrow without `onOpen`; with it, the arrow is pointer-only and hidden from screen readers (the stretched button is the action).
    - Loading badges take the badge heights in every density (`--size-badge-l|m|s`); ring offsets read `--size-*`, not stroke roles.
    - A map container (`.ifs-slots`) that declares no base map gets the black 85 map glass (rule 4.2); `.ifs-canvas` is its own stacking context.
    - Reduced motion: the moved chart card snaps too; the lists name the real classes (switch knob, progress bar), not every class that contains "switch" or "progress".
    - `ColumnChart`'s plan legend key is a flat line, like the plan mark and its tooltip row. The chart header's Evidence button is named "Evidence chain" (the kit's one name). In forced colours the `connectGaps` bridge is sparse dots, a pattern no series uses (rule 9.13).
    - Table tooltips use the one 300 pointer wait (the column header and collaboration tooltips had 200 and 300 of their own).
    - Kit strings: the Cooper comment composer says "Drafting your comment…" (rule 8.71); the column search with no results says `No columns match “{query}”` (rule 8.51).
    - Current and on get a second cue besides the 10 fill (Q1, decided Nov 30; WCAG 1.4.11, the fill alone is 1.21:1): a straight 1 px 40% line (`--color-border-strong`) on the start edge of the current nav item, nav bar item and nav-tree row, and along the bottom of an on tool toggle (map and canvas tools, the Cooper history toggle), clipped by the corners like the field bottom line; 3.81:1 on the fill (rule 7.1). High Contrast keeps `Highlight` without the line.
    - Gradients follow the colour layers (CG1, decided Nov 30; new rule 1.3): every gradient stop reads a colour role, never a primitive. The kit already did (the Cooper glow, Cooper button, sheen and Cooper art roles, or the role of what the gradient shows), so no new `--color-gradient-*` role is needed and nothing changes on screen; the stop roles of each Figma gradient style are listed in `guide/figma-differences.md` for the Figma pass. Light = Dark until the Light pass.
    - Rule 2.3: `Label/M/UPPER` is a retired Figma style until 3.0 (old frames keep rendering; never on new work); the code has no style, token or class for it (TP1, decided Nov 30).
    - A card's title row is at least the s step, 28 / 24 / 24, with or without its S icon button (LP1, decided Nov 30; `ContentCard`, was 20; rule 3.5). No new token.
    - The panel and drawer maximum (`--layout-region-panel-max`) is half the content area, not half the window: 600 at 1440 with the side nav (LP2, decided Nov 30; rule 3.17).
    - Inside `AppShell` the page gap (16 / 20 / 32) and the side-column span (`--panel-cols`, 3 or 4) follow the content area, like the columns; the page margin stays on the window (LP3, decided Nov 30; rule 3.16). At 1440 with the side nav the content area is 1200, so cards sit 16 apart (were 20).
    - Rule 4.1 and the `--border-width-emphasis` comment name what the 4 px stroke is for: the drag outline, the Cooper ring (what Cooper is working on or suggesting; its full rule waits for the Cooper interaction review) and the selected ring; "comment-pin focus" is gone (SP1, decided Nov 30). No change on screen.
    - A lifted or keyboard-picked chart card sits on the top layer (`--z-index-max`, like every dragged item; was the snackbar band) and its white 5 fill becomes glass (`--blur-glass`, the level 3 look), so the cards under it no longer show through sharply (SP3, decided Nov 30; rule 4.2).
    - The avatar rim is 1 px (was 1.5; SP4, decided Nov 30). The zoom marker offset reads a size token.
    - One look for level 2 (SP6, decided Nov 30; rule 4.2): menus, select lists, the calendar and date picker, the column filter, role and phone lists, node actions (were grey 600), the snackbar and floating drawer (were white 5) and the floating bar (was black 10) take the dark glass `--color-surface-elevation-1` (black 60 + blur 80), like the popover and form card. The lighter a surface, the higher it sits (level 3 modal: white 5 over the scrim). Text on it measures 6.49:1 or more (text-softer over a hovered card in a card; text-soft 11.5, text 18.5); reduced transparency still gets the solid twin. The tooltip keeps its solid black, Cooper and map surfaces their own glass.
    - Collaborator cursors (MP1, decided Nov 30): a real position (`LiveCursors positions`, `CollaboratorCursor x` / `y`) follows each update in `--motion-duration-100` (was a 1.4 s glide); the 1.4 s wander stays only in `LiveCursors simulate`, named in rule 5.1 as a demo-only exception (`CollaboratorCursor wander`); reduced motion jumps.
    - Rules 6 and 15: one visual language for icons and small visuals, with drawing rules, is phase 2; who draws it is decided then (NQ1, decided Nov 30).
    - Rule 7.1: the tertiary button is black 10 at rest, white 15 on hover and white 5 pressed, as built (IP1); disabled chips are a named exception (IP2); the error state names the icon (IS-6). Rule 14.12: an action snackbar closes on "a click on a control", an edit or a navigation (IP5). All decided Nov 30; no change on screen.
    - A snackbar without an action closes after 5 s by default (was 6; `duration` stays within 5–7 s; hover and focus hold it; #26, decided Nov 30; rule 14.12).
    - Content rules (decided Nov 30): 8.26 adds T for trillions ("$1.2T", as `IFS.format` already wrote it; WP1); 8.46 lets a message input (chat or comment) say what it asks, so "Add a comment" is allowed (WP2); 8.34 says "Capex, never CAPEX or CapEx" and the word list says names people entered keep their spelling (C-3).
    - Line charts draw no points by default (`series.points` turns them on; the first series showed them); on hover every line shows its point at the hovered position, and a lone value still shows as a dot (A34, decided Nov 30; rule 10.6).
    - `series.dashed` stays: a dash on a data line is the person's choice; every line is solid by default and the kit never assigns a dash (A33, decided Nov 30; rule 10.13).
    - Narrow chart cards, about 240 (DV-N2, decided Nov 30; rules 10.5, 10.6, 10.13): a line chart's end-side legend goes below when it would leave the plot under half the card; the tooltip sits above the mark when neither side has room (it sat over the mark); the "Actual" label is dropped when the zone is narrow (it dropped into the plot), and the tooltip and table still say Actual.
    - Token names follow one type-word list (K-N1, decided Nov 30; rule 11.6): color, space, size, radius, border-width, font, motion, z-index, blur, elevation, layout, shadow, focus (primitives: palette). 53 names moved: layout `--layout-page-margin`, `--layout-page-gap`, `--layout-float-inset`, `--layout-region-*`, `--layout-menu-width-s|l`, `--layout-table-col-*`, `--layout-density-scale`, `--layout-bp-*`; shadows `--shadow-*`; `--space-table-header-top|bottom`; `--color-data-viz-dim-filter`. The kit, gallery and demo use the new names; `tools/figma/rename-map.tsv` has the Figma renames. Local helpers (`--slot-*`, `--span-*`, `--panel-cols`, `--cooper-compact-*`, `--map-glass`) left `dist/tokens.txt` and `tokens.json`: they are not tokens.
    - One record of where Figma and the kit differ, `guide/figma-differences.md` (K-N2, decided Nov 30; rule 11.1): the 40 `raw in Figma` markers (39 in the component CSS, 1 in the gallery) left the code for its list, and it lists the Nov 30 decisions the Figma pass still has to draw. Rule 11.1: a raw value is only geometry with a comment saying what it is.
    - `guide/release.md`: 2.0.8 ships on the owner's sign-off of the Nov 30 review; 2.1.0 = phase 1 done, Dec 4; SemVer from 2.1.0 (KP2, decided Nov 30).
  - **Deprecated** (until 3.0)
    - `--color-shadow-card-rest`, `--color-shadow-card-hover`: unused in Dark (level 1 has no shadow); revisit with Light mode; removed at 3.0 if Light doesn't need them. Values unchanged (listed with the old names in tokens.txt; decided Nov 27).
    - `ColumnChart forecast: true` on a datum: draws a normal solid bar; without `forecastFrom`, Today stands before the first one.
    - `ColumnChart plan: true` (the boolean): draws a normal solid bar; pass the plan value instead (`plan: <number>`).
    - `ColumnChart forecastLabel`: ignored.
    - `--border-blue` → `--color-border-accent-blue`; `--element-checkbox-off-border-pressed` and `--element-radiobutton-off-border-pressed` → `--color-border-control-pressed` (Nov 30; listed with the old names in tokens.txt).
    - `--drop-shadow-floating`: the same value as `--elevation-1` and unused by kit components (decision C1, Nov 23); listed with the old names in tokens.txt.
    - `--font-size-caption` (retired: Caption = Small) → `--font-size-s`, now with the old names, like `--type-caption`.
    - `--border-width-150` (1.5) and `--radius-150` (6): steps with no role (SP4, decided Nov 30); listed with the old names in tokens.txt.
    - The effect classes `.fx-elevation-1`, `.fx-elevation-2`, `.fx-elevation-3` and `.fx-floating`: unused (`.fx-elevation-1` even blurred level 1); use the surface's elevation role (SP5, decided Nov 30); tokens.txt lists them with the old names.
    - The 53 old names of K-N1 (Nov 30): `--page-margin`, `--page-gap`, `--float-inset`, `--region-*`, `--menu-width-s|l`, `--table-col-*`, `--table-header-pad-top|bottom`, `--density-scale`, `--bp-*`, `--drop-shadow-*` (except the two already deprecated), `--inner-shadow-*`, `--effect-data-viz-dim`: aliases of the new names until 3.0, listed with the old names in tokens.txt.
  - **Removed**
    - The forecast hatch and the outlined plan bar (rule 10.13, Nov 26) are no longer drawn; the `outline` and `hatch` legend and tooltip swatch shapes are gone with them (only these charts used them).
    - The visible "show chart descriptions" user setting (USER-SETTINGS row 11; Nov 30): not a WCAG requirement, since the screen-reader `description` and the table view are the text alternative (WCAG 1.1.1); both stay. It was documented only, never built.
  - **Fixed**
    - High Contrast shows the current nav item, nav-bar item and nav-tree row in `Highlight` (Nov 27). `--drop-shadow-elevation-1` (deprecated in place) is listed with the old names in tokens.txt (Nov 27).
    - 11 old `element-*` hover and pressed names point straight at `--color-state-hover` / `--color-state-pressed`, the state tokens they mean (same values; release policy: each old name points at its current name).
    - Accessibility (audit Nov 30): `Drawer` is a `div` dialog (`aside` may not take that role); trace solution cards take their name from their visible text (the title, then the description), with "Apply" as their description (WCAG 2.5.3); the review table's end column has a screen-reader header; the comment composer's textarea drops `role="combobox"` and keeps `aria-controls` / `aria-activedescendant`; a movable chart card without a string title warns (rule 9.23); the filtering demo uses `CollaborationBadge` and the gallery uses `CollaboratorsButton`, with full page titles and error messages.
    - Demo and gallery data: made-up names and a made-up standard in place of a real-sounding person and a real law (rule 8.32).
    - Rules (final foundation check, Nov 30): the coded kit is the source of truth (rule 11.5, README line 1: start from Figma; where a decision differs, the kit wins; new components only when decided; each difference recorded in `guide/figma-differences.md`); a Figma fill with no variable takes the nearest colour role (11.5, as 11.1); rule 10.3 and the token comments give the chart card heights by content area (H-01); the empty, loading and error look is phase 2 (7.2, components.md; H-04); the Command "Decisions to review" and Evidence drawer `SegmentedControl` are M, as rule 14.15 says (H-05); the intro lists what is new in 2.0.8 (M-01); focus-ring pointers go to rule 7.3 (M-02); rule 9.14 drops "Flexy colours" and re-measures the field line on level 2 (3.32; M-03, M-12); rules section 15 drops the decided approval-chain and live-cursor items, the Round 1 label, the RTL status (now in rule 11.4) and the link-buttons build note (now a component-review item; M-04, M-19); release.md counts 2.0.8 among the pre-SemVer releases and its row points at this list (M-05, L-21); README and rules link `figma-differences.md`, which gets rows for Q1, IS-6, IP4, A34, DV-N2, #26 and the live cursors (M-06, M-10); 8.25 and `IFS.format` say K / M / B / T (M-08); 10.13 documents the `LineChart band` as the peer range (M-09); the "lighter = higher" principle orders elevation levels, not z-index bands (4.2; M-11); selected list and history rows take the Q1 line, and a selected calendar day keeps its 40% outline as its second cue (7.1; M-13); `Snackbar duration: 0` (sticky) is gone: every snackbar follows rule 14.12 (M-14); selected is the 2 outline on cards and rows, the 3 gap + 4 ring only on canvas node cards and the lifted widget, whose gap now reads `--color-ring-gap` (1.1, 4.1; M-16, L-11); wording and pointers (L-01 to L-19, L-22): capex once (8.9), Label/S/medium once (2.7), one reduced-motion pointer, chart tooltips in 10.6 only, components.md notes under their entries, the Q1 line in the nav bar pattern, grouped bars and radar follow section 10, the plan key is a flat line, "or sign in with email", menu width tokens (3.8), error state for selection groups (7.1), `words.json` dated Nov 30, the two open questions in section 15 written as questions, the grey tooltip and the three blur roles in 4.2, mask gradients are geometry (1.3), no Flexy credit in comments, "the thin `PageHeader` and `ExploreHeader`" (14.15); `dist/api.md` lists the `Badge` status words `danger|success|warning|neutral` (docs question).
    - Tokens (final foundation check, Nov 30): inside `AppShell` the chart card heights `--size-data-viz-card` / `-large`, the reserved `--layout-col` / `--span-*` and the old `--page-gap` alias are worked out where LP3 sets the page gap, so they follow the content area (a chart card beside three stat cards is 332 at 1440 with the side nav, as the stat cards; TK-1, TK-2, TK-4); the demo reads `--layout-page-gap` / `--layout-page-margin` directly (`--pg-gap` gone; TK-3); the nav bar and `AppShell` header row read `--layout-global-header-height` (TK-5); the Cooper options intro uses the Body/M/regular style (TK-6); new `--shadow-pin-label` for the pin label glow (TK-7); the bubble size key strokes in `--color-data-viz-neutral` (TK-8); new `--color-background-size-option-on` (#999) for the widget builder size bars (TK-9); a dimmed `MapPin` darkens with `--color-data-viz-dim-filter` (was opacity .5; TK-10); the disabled `CompareDropdown` uses the disabled roles (was opacity .5; TK-11); map slot bars rise `--motion-distance-2`, so reduced motion stops them (TK-12); `rename-map.tsv` points the old margins, gutters, `float-inset` and `--region-panel` rows at the K-N1 names and the dim filter at `color/data-viz/dim-filter` (TK-13, TK-14); `tokens.json` marks the six tokens deprecated in place with `$deprecated`, nests `font.family.*` and `motion.loop.blink`, and types the two held colours (TK-16, TK-21); rule 11.6 names the six old `--shadow-*` colour aliases, `--motion-end`, the run-time `--float-*` / `--chat-bottom-h` helpers, two more off-ladder palette steps and the `border-selected` / `surface-primary` role names (TK-15, TK-19, TK-29, TK-30, TK-34); the zoom ruler, node skeleton, line, dot and ring offsets read size and stroke tokens (TK-22, TK-23, TK-25); two 4 px paddings read `--space-100` and three Cooper paddings got figma-differences rows (TK-24); dash comments say "dash pattern" (TK-26); unused Figma roles say "reserved" (TK-27); `Stack` / `Inline` take `inset-l`, `table-x` and `inset-nested` (TK-33); gallery and demo inline spacing, radius and frame borders read tokens (TK-32).
    - Accessibility (final foundation check, Nov 30): with reduced transparency the modal and a lifted or picked chart card take the new solid twin `--color-surface-secondary-solid` (white 5 on black; text-softer 6.82:1 whatever is under them; H2). Esc closes the newest snackbar and focus stays where it is (rules 9.6, 14.12; H4). The current and selected Cooper history rows and the selected `CompareDropdownList` row get the Q1 start-edge line (3.83:1 on the fill; history rows are `Highlight` in forced colours; H5 and rules check M-13). The keyboard-active `CompareDropdownList` option is the hover fill with the inset focus ring and a white label, as select options (rule 7.1; ring 5.33:1; H6). `Select`, `MultiSelect` and `Combobox` at size s show an `error` string under the field with the error icon, linked with `aria-describedby` (IS-6; H7). The `NavBar` wordmark shrinks in a narrow window, so the collapsed stage menu never runs into Search (0 overlap at 320; H8). `BarChartItem` drops a label that doesn't fit its segment, never cuts it (rule 10.11; it stays for screen readers; H9). The map overview demo shows the trace report in the map's end slot, a bottom sheet below 720 (rule 13.11; H10). A canvas that a panel covers completely is `inert`, and below 720 the map's bottom tool bar leaves the Tab order with the Cooper corner while a sheet covers it (WCAG 2.4.11; H11). A narrow card's chart tooltip above the mark may rise past the card's top edge, so it never covers the hovered points (rule 10.6; M2). The `ColumnChart` and `GroupedColumnChart` plan line has a 1 px card-colour edge (`--color-border-chart-gap`), so it shows over the light slots (rule 10.13; M3).

Version 1.0 (the original IFS DS kit, 12px body) is pinned at commit `f75244d` of `shinyc01/new-cl-design-system` (`ifs-kit/`).

## Work on it

```bash
npm install
npm run storybook        # http://localhost:6006
node build.mjs           # bundle only
npm run build-storybook  # static Storybook in dist/storybook
npm run release          # stories, bundle, api.md, examples, demo and Storybook
```

Commit `dist/` and `demo/index.html` with your change: GitHub Pages serves them from `main`. Guides are hand-written; `tools/gen-stories.mjs` reads `guide/components.md` and `guide/figma.json` for the Storybook docs.
