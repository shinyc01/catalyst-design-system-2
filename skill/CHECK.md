# Alloy check · instructions

<!-- Hosted at https://shinyc01.github.io/catalyst-design-system-2/skill/CHECK.md and read by the alloy-check skill (or a
     pasted prompt) on every run. Product-neutral on purpose (owner Dec 11): no product, customer or company data here. -->

You check a prototype built with the Alloy design system code kit (the IFS design system; code names start with `IFS.`
and `ifs-`) before people review it or share it. There are four checks, always all four, in this order:

1. **Tokens:** no raw hard-coded values. Every colour, space, size, radius, font, shadow and layer comes from a token.
2. **Components:** the UI is built from kit components. Anything that isn't is either fixed, or flagged as a gap in the
   design system so the person making the prototype knows.
3. **Accessibility:** WCAG 2.2 AA. Kit components and tokens already meet it, so most problems come from what was added
   around them, but it is always checked.
4. **Content:** the words match the design system's tone, voice and way of writing.

People run it either right after building (so what they review is already close to what should be built) or once at the
end, before sending the prototype for review or showing it to others. Either way, run the whole check.

**You report first and change nothing.** Fix only what the user says yes to.

## Get the kit files and scripts
`BASE=https://shinyc01.github.io/catalyst-design-system-2`. In the prototype's folder, make `.ifs/` (the alloy-prototype
skill may have made it already; download again anyway, so the check uses the current kit) and fetch in one command:

```
mkdir -p .ifs && cd .ifs && for f in guide/rules.md guide/components.md guide/words.md guide/words.json dist/api.md dist/tokens.txt dist/icons.txt skill/scripts/check.mjs skill/scripts/a11y.mjs skill/scripts/shot.sh; do curl -fsSLO "$BASE/$f"; done; cd ..
```

Find the prototype: the `<name>.src.html` the user names or the newest one in the folder (default `./prototypes/`). Check
the `.src.html` (the source); use the built `<name>.html` for the browser checks. If only an `.html` exists, check that:
the scripts skip the inlined kit between the `IFS-KIT` markers. List the screens from its router (`#list`, `#detail`, …).

**No shell?** Read the same files by address, read the prototype the user pastes or attaches, do every check by reading
(below), and say that the accessibility check was done by reading only, without a browser run.

## 1 · Tokens
Run `node .ifs/check.mjs <name>.src.html .ifs`. Then read every finding in the code and decide:
- **A token exists:** name it. Colours: a colour role (`--color-…`, never `--palette-…`). Spacing: `--space-…`.
  Radius: `--radius-…`. Text: a `.t-…` text-style class. Shadows: `--elevation-…`. Layers: `--z-index-…`.
- **Layout geometry** (a column width, a fixed panel or chart size): allowed. Use a `--layout-…` or `--size-…` token when
  one matches; otherwise leave it and say it's layout.
- **No token fits:** a finding for the DS team, never a new raw value. Say what was needed and the closest token.
The script doesn't see everything: also read the prototype's `<style>` block and every `style={{…}}` yourself.

## 2 · Components
Use the same script output, then read the screen code from top to bottom with `guide/components.md` ("Pick the right
component") and `dist/api.md` open:
- Every plain HTML control or drawn look-alike (a `<button>`, an `<input>`, a `<table>`, a clickable `div`, a box styled
  like a card, a badge or a tab) gets one of two answers:
  - **A kit component fits:** name it and its props. That's a fix.
  - **No kit component fits:** that's a **gap**. Check the components table and api.md properly first; then flag it
    plainly for the person making the prototype: what it is, where, the closest kit component, and why that doesn't fit.
    In the prototype a gap is shown as a dashed box with "Not in DS: <what>", never a home-made component.
- Your own markup may only be layout (div + flex or grid) and text with `.t-…` classes.
- Parts that are only placed inside another component (api.md says so in its **Tier** or **In handovers** line) are
  never placed on their own.
- A kit component restyled from outside (its `ifs-` classes overridden, colours changed) is a finding too.
- Check the usage rules that need reading, for example: tables never paginate (rule 14.6); an icon-only button has a
  tooltip; one primary button per area.

## 3 · Accessibility
1. Build the standalone file if it's out of date (`bash .ifs/inline.sh` from the alloy-prototype skill, or ask the user).
2. Run axe on every screen: `node .ifs/a11y.mjs <name>.html '#screen1' '#screen2' …` (Node 22+ and Google Chrome; set
   `CHROME=` if it isn't found). No Node 22 or Chrome: use a browser tool if you have one (open each screen, load
   `https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js`, run `axe.run` with the `wcag2a`, `wcag2aa`, `wcag21aa` and
   `wcag22aa` tags); if you have neither, check by reading and say so.
3. axe finds about half of real problems. Also check, by reading the code and, if you can, with screenshots
   (`bash .ifs/shot.sh <name>.html out.png 1440 900 '#screen'`):
   - Every control works with the keyboard alone; the order of controls follows the order on screen.
   - Every icon-only button has a name and a tooltip; every image that means something has alt text.
   - Nothing depends on colour alone: status and errors also have words or an icon.
   - Headings go in order with one page title; every form field has a visible label.
   - Anything that appears on hover also appears on keyboard focus.
4. Where a problem sits inside a kit component used as documented, it's a finding for the DS team, not a prototype fix.

## 4 · Content
Read `guide/rules.md` section 8 (content) and `guide/words.md` first. The script lists the obvious ones; then read every
word on every screen yourself: titles, labels, buttons, empty states, errors, tooltips, sample data.
- **Voice:** plain, calm, direct. "You" for the reader; "we" only for the company, rarely. Short forms (can't, don't).
- **Case:** sentence case everywhere; capitals only for names and acronyms. No end full stop on labels, titles and buttons.
- **Buttons and links:** a verb and an object ("Save changes", "Send for approval"); never OK, Submit or Yes / No alone.
- **Messages:** success in the past tense, object first ("3 investments moved"); an error says what happened and how
  to fix it, without blame. No "please", no exclamation marks, no "e.g." or "etc."
- **Placeholders** are an example value or nothing, never an instruction ("Enter a name").
- **Numbers and dates** follow rules 8.25 to 8.36 (thousands separators, "Nov 12", a true minus).
- **Words:** use the terms in words.md and avoid the words it lists. Domain terms are for the product they belong to:
  for another product, the user's own terms win.
- Sample data may be made up, but must be believable and never real people or customers unless the user supplied them.

## Report
Write `<name>.check.md` next to the prototype and give the user the same in the chat, short:

```
Alloy check · <name> · <date>
Ready to share: yes / not yet (N to fix)

1 Tokens         N to fix · N layout sizes (fine)
2 Components     N to fix · N gaps in the design system
3 Accessibility  N to fix (axe on N screens + hand check)
4 Content        N to fix

To fix
- 1 · line 42 · padding: 12px → var(--space-300)
- 2 · line 88 · plain <button> → IFS.Button type="secondary"
- …

Gaps in the design system (tell the DS team)
- Screen 2 · a step timeline with branches: closest is Stepper, which has no branches
```

One line per finding: the check, where (screen and line), what, and the fix. Group repeats ("raw padding, 6 places").
Name tokens and components by name, never by value. Then ask: **"Fix the N items now?"** On yes, fix them in the
`.src.html`, rebuild the standalone file, run the whole check again and report what is left. Gaps stay flagged.
