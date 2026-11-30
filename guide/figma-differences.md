# Figma and the kit: where they differ

The coded kit and the prototypes built on it are the source of truth (direction, Nov 30); the Figma file "Catalyst Design System 2.0" is a reference. This is the one record of where Figma and the kit differ, to pull up for a future audit or the Figma pass (rule 11.1). The code carries no markers for these; add a row here instead.

Columns: where in the kit · what Figma has · what the kit does · why or what to do in Figma.

## Gradient stops (CG1, decided Nov 30; rule 1.3)

Every gradient in the kit reads colour roles. Figma's gradient paint styles read primitives; in the Figma pass, bind each style's stops to the kit's roles below (Light = Dark until the Light pass).

| Gradient (kit) | Stops (roles) |
|---|---|
| Cooper button (`button.css`) | `--color-cooper-button-rim-center` → `-rim`; `--color-cooper-button-glow` (`-hover`, `-pressed`) → `-glow-edge`; over `--color-cooper-button-shade` |
| Cooper glass glow (`patterns-cooper.css`, `states.css` Cooper bar) | `--color-cooper-glow-center` → `--color-cooper-glow-edge` |
| Cooper text and ring (Cooper chip, Cooper titles, Cooper card and field rings) | `--color-cooper-text` → `--color-text` |
| Cooper chat fade (`patterns-cooper.css`) | transparent → `--color-cooper-insight-strong` |
| Cooper avatar art (`data.css`) | `--color-cooper-art-light` → `-pink` → `-copper` → `-violet` |
| Card sheen (canvas node cards on hover / drag) | `--color-background-sheen-from` → `--color-background-sheen-to` |
| Avatar rim | `--color-background-sheen` → `--color-background-transparent` |
| Avatar loading | `--color-background-neutral-strong` → `--color-background-neutral-stronger` |
| File tile art (`activity.css`) | `--color-background-accent-purple-glow` → transparent, over `--color-background-neutral` |
| Command list primary card stroke (`HomeRowCard`) | `--color-border-on-solid` → `--color-cooper-border` |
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
| Shape level 2 fill (SP6, rule 4.2) | menus and select lists on `surface/elevation-2` (grey 600); popover on `elevation-1` | every level 2 surface on `surface/elevation-1` (black 60) + blur 80, the snackbar and drawer too | rebind menus, select lists, date picker, snackbar and drawer fills to `surface/elevation-1` |
| Shape effect classes (SP5) | elevation 1 / 2 / 3 effect styles | `.fx-elevation-*`, `.fx-floating` deprecated until 3.0 | none (the effect styles stay; the classes were code-only) |
| Motion and Iconography old frames (A35) | the Motion page "Motion Specs" frames (×2) and the old Icon Rules frame `2929:15712` | rules 5.1 and 6.1 | move them to the archive page; only the current frames stay |
| Motion collaborator cursor (MP1, rule 5.1) | — | real positions follow each update in 100 ms; the 1.4 s wander is demo-only | note it on the Motion frame |
