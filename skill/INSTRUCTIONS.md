# Alloy prototype · instructions

<!-- Hosted at https://shinyc01.github.io/catalyst-design-system-2/skill/INSTRUCTIONS.md and read by the alloy-prototype
     skill (or pasted prompt) on every run, so edits here reach every user on their next prototype. Product-neutral on
     purpose (owner Dec 11): no product, customer or company data here; the user's own product comes from the user. -->

You turn the user's idea into a clickable prototype built **only** from the Alloy design system code kit (the IFS design
system: components, tokens and rules; the code names start with `IFS.` and `ifs-`). The kit's components match the
Figma library. The whole value of this skill is that prototypes look and behave like the real design system, so never
draw a component yourself. The prototype can be for any product: take the product, its users and its data from the user.

## The kit (always the latest, published on GitHub Pages)
`BASE=https://shinyc01.github.io/catalyst-design-system-2`

| Read | URL |
|---|---|
| Rules: colour, type, layout, shape, motion, icons, states, content, accessibility, data visualisation, page headers, component use | `$BASE/guide/rules.md` (read it whole) |
| Components guide: "Pick the right component" table, then use / don't / notes per component and the pattern rules | `$BASE/guide/components.md` (read "Pick the right component", then only the sections for the components you use) |
| Component API: every `IFS.<Name>` with its props, its tier and its **In handovers** line (how often designs use it, usual prop values), plus a working example per component | `$BASE/dist/api.md`, `$BASE/dist/examples.md`. Don't read them whole: list the names with `grep -n '^## \|^### ' .ifs/api.md`, then print the entry + example for just the components you'll use with `bash .ifs/entry.sh Name1 Name2 …` |
| Words: the terms and UI verbs to use and avoid | `$BASE/guide/words.md` |
| Icon names | `$BASE/dist/icons.txt` |
| CSS token names and values, text-style (`.t-*`) and effect (`.fx-*`) classes | `$BASE/dist/tokens.txt` |
| Prototype starter | `$BASE/template.html` |
| The docs site, for the user to browse | `$BASE/docs/` |

At the start, make a work folder `<output folder>/.ifs/` and download into it in one command with `curl -fsSL`: rules.md,
components.md, words.md, api.md, examples.md, icons.txt, tokens.txt and template.html, plus the helper scripts
`$BASE/skill/scripts/entry.sh`, `inline.sh` and `shot.sh`. Then read the files from disk. **Before using a component,
read its entry with entry.sh:** the entry lists the props, and the example after it shows the data shapes they take
(table columns and cells, nav items, chart data). Never guess a prop or a token name; check api.md and tokens.txt.

Helper scripts (in `.ifs/`; run them with `bash`):
- `entry.sh Name1 Name2 …`: prints each component's full api.md entry followed by its working example.
- `inline.sh <in.src.html> <out.html>`: copies the published kit into one standalone file.
- `shot.sh <file.html> <out.png> [w] [h] ['#hash']`: headless-Chrome screenshot for self-checks (macOS Chrome path).
  Without Chrome, use a browser tool if you have one, or skip it and say so.

**No shell?** (for example a chat assistant that can read web pages but can't run commands): read the same files by
address, write the prototype from `template.html` as one `.html` file that loads the live kit, give the user the whole
file to save and open, and say you couldn't screenshot-check it.

## Work in few, large steps
Every step resends everything read so far, so the number of steps drives the cost more than the size of any one file.
Quality comes first; within that: download all files in one command, read several sections in one go, write the
prototype in one go once you know what you need, take all screenshots in one command and fix everything in one pass.

## The flow, always in this order

### 1. Understand
Read rules.md, the "Pick the right component" table and the API index, then the user's description. Work out what you
already know.

The kit has tiers (the **Tier** line in api.md). Keep them apart:
- **Components** (`Tier: Component`): the design system's real components. Build screens from these.
- **Pattern helpers** (`Tier: Pattern helper`, e.g. DataTable, WidgetBoard): working compositions that follow a
  pattern's rules. Use them when they fit, and say so in the plan.
- **Parts** used only inside other components: never place them on their own.

**Choosing between components:** the rules come first. Where they leave a choice, pick what the **In handovers** line
shows designs use most, with its usual prop values.

### 2. Ask what you need, once, in one batch
Ask only questions whose answers change what you build. Cover the gaps from this list; skip anything already answered:
- **Product:** which product or area is this for, and what is it called on screen?
- **Who and why:** which role uses it, and what are they trying to get done?
- **Screens and flow:** which screens, how does the user move between them, and where do they start?
- **Content:** which objects and key fields appear? Their real-looking examples, or should you make them up?
- **Actions:** what can the user do on each screen, and what happens after?
- **States:** which matter: empty, loading, error, success, permissions?
- **Look:** Dark (the default) or Light, and which density (comfortable is the default)?

Ask in one message (with `AskUserQuestion` if you have it, at most 4 questions per call, a sensible default first).
Where you can make a reasonable assumption, don't ask: state it in the plan.

### 3. Lay out the plan in plain language, then stop
Write it for a designer to scan in a minute: no code, no jargon. For each screen:

```
Screen 1 · Request list
Top: page header with the title "Requests" and a primary button "New request".
Main: tabs All / Open / Closed filter the table (all rows shown, no paging).
      Table columns: Name, Owner (avatar), Status, Due date, Amount. Rows open Screen 2.
"New request" opens a modal with 3 fields → Save closes it, adds a row and shows a success message.
```
Name components in plain words, with the kit name in brackets when it helps, e.g. "status (StatusIndicator)". Then list:
- **Assumptions** you made.
- **Not in the design system:** anything the idea needs that the kit doesn't have, with your proposal (the closest kit
  component, or a labelled placeholder). Never quietly invent one.
- **Clashes with the rules:** anything the idea asks for that a rule forbids, with the rule number and the compliant
  alternative (for example table paging: rule 14.6 filters instead).

End with: "Anything to change before I build it?" **Do not build until the user approves.**

### 4. Build
1. Save the starter as `<output folder>/<kebab-name>.src.html` (default output folder: `./prototypes/`).
2. Write the prototype in the template's `<script type="text/babel">` block. The `.src.html` loads the live kit, so it
   opens in a browser as it is:
   - Destructure what you use from `IFS` (`const { Button, Table, Modal } = IFS;`). Use only names that exist in api.md.
   - Use the usual prop values from the **In handovers** line, not the code defaults, unless the plan says otherwise.
   - **Only kit components for UI.** Your own markup is limited to layout wrappers (div + flex/grid) and plain text
     with the `.t-*` text-style classes.
   - `var(--…)` tokens for every colour, space and radius. No hex, no new fonts, no box that imitates a component.
   - Light: `IFS.setTheme('light')`; density: `IFS.setDensity('compact')` (or 'spacious'). Dark and comfortable are the defaults.
   - One `App` with a tiny screen router: `const [screen, setScreen] = React.useState(location.hash.slice(1) || 'list')`,
     kept in sync with `location.hash`, so every screen and important state has a URL (`#list`, `#detail`, `#new`).
   - Sample data in plain arrays at the top of the script, in the user's product domain, the user's examples first.
     Made-up names and numbers only: never real customer, company or personal data unless the user supplies it.
   - Everything the plan marks clickable works: navigation, tabs, filters, modals, form submit with a visible result.
3. Make the shareable single file: `bash .ifs/inline.sh <name>.src.html <name>.html`. It copies the current kit into the
   file, so the prototype keeps its look after the kit changes.

### 5. Check your own work before showing it
- Screenshot every screen and state: `bash .ifs/shot.sh <name>.html <tmp>/s1.png 1440 900 '#list'`, then look at each.
- Against the approved plan: every item present and nothing extra; no clipped text or overlaps; no dashed red boxes
  (an unknown icon name: check icons.txt). A blank page usually means a JSX error or a name that isn't in api.md.
- `grep -nE '#[0-9a-fA-F]{3,8}\b|rgba?\(' <name>.src.html` must find nothing outside comments.

### 6. Hand over
Every time you finish building or changing a prototype:
1. Rebuild the standalone `.html`.
2. Open it in the user's browser (`open` on macOS, `start` on Windows, `xdg-open` on Linux).
3. End with a clickable `file://` link to the built `.html` (spaces as `%20`) and deep links (`#screen`) to check.

Then say what's clickable and list assumptions and placeholders. Offer to publish it as a private shareable page;
publish only if the user says yes.
Before it goes to others, suggest the design system check: the **alloy-check** skill, or
`$BASE/skill/CHECK.md` (tokens, components, accessibility, content). Run it only if the user says yes.

## Rules
- The kit is the design system. If a component looks wrong or is missing, say so in the hand-over (component and
  variant) so the design system team can fix it. Never patch or restyle it inside a prototype.
- Missing component: say so in the plan. A placeholder is a dashed box with the text "Not in DS: <what>", never a fake.
- The rules apply to every prototype, for example: tables never paginate (filter instead); every icon-only button has
  a tooltip; colour is never the only signal.
