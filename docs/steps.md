# Steps

## What it is
A numbered row of steps that shows readers where they are in a longer process and what comes next.

- An online application with several sections
- A scholarship or financial aid form
- Event or course registration
- Account setup in a web app

## When to use it
- A process with a clear order, like an online application with four sections
- When readers benefit from knowing how much is left, like a scholarship form
- Show the status of each step, like which parts of a registration are complete

## When not to use it
- Content readers can read in any order. Use tabs or headings instead
- More than about seven steps. Group them or split the process
- Pages in a series of articles. Use series nav instead
- One or two steps. Plain headings are enough

## Default or Vertical?
**Is there room for every step side by side?**

| Behind the steps | Examples | Use |
| --- | --- | --- |
| A full-width page with a short process | Undergraduate application, five sections | Default |
| A form that fills the main column | Scholarship application | Default |
| A process with three to five short labels | Orientation sign-up | Default |
| A narrow sidebar beside the form | Financial aid checklist in the side menu | Vertical |
| Long step labels that would crowd a row | Housing contract with detailed section names | Vertical |
| A small panel or dialog | Account setup in a web app | Vertical |

## Types

### Type
- **Default:** Most processes. Steps sit in a row with a line between them
- **Vertical:** In narrow spaces or on phones, like a sidebar. Steps stack top to bottom

### Intent
- **Normal:** A step the reader hasn't reached yet or that has nothing to report. Shows its number
- **Success:** A step that's complete. Shows a check mark
- **Warning:** A step that needs attention but won't block the reader. Shows a minus
- **Danger:** A step with a problem the reader must fix, like a missing document. Shows an exclamation mark

### Selected
- **Selected:** The step the reader is on now. Mark only one step at a time

## Writing tips
- **Labels:** Four words or less, like "Contact details"
- **Pattern:** Start labels with a noun or verb, the same way across steps
- **Status:** Pair colors with an icon. Don't rely on color alone
- **Screen readers:** Say which step readers are on, like "Step 2 of 5, current"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** The current step and each status are clear without color
- **Content:** Readers know what they need before they start
- **Content:** Labels say what each step asks for
- **Developer:** Screen readers hear the step number, total and status
- **Developer:** Going back a step never clears what readers entered
- **Developer:** Readers are warned before time runs out and can ask for more

---

## Developer spec checklist

Shared rules: circles are full round. The current step uses the strong weight and `aria-current="step"`. In the Default row every step gets the same width, so the circles are evenly spaced, and every label reserves the width of its bold version, so moving the current step never shifts the row. Steps without a status show their number; Success, Warning and Danger always show their icon (`rvt-check`, `rvt-minus`, `rvt-exclamation-mark`), so status never relies on color alone. Sizes don't change on Mobile. When the Default row doesn't fit, it scrolls sideways like Subnav: no scrollbar, it runs to the screen edge on Mobile, the scroll fade shows while there's more, and the current step starts in view.

| Element | Default (row) | Vertical |
| --- | --- | --- |
| Circle | 40 × 40px | 32 × 32px |
| Number | `action/lg/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`); selected `action/lg/strong` (weight 600) | Same |
| Icon (status steps) | 16px, centered in the circle | 16px, centered in the circle |
| Circle side padding | `spacing/4` (4px) left and right | `spacing/4` (4px) top and bottom |
| Connector line | 1px `border/default`, fills the space on each side of the circle | 1px `border/default`, 16px long, under each circle except the last |
| Gap, circle to label | `spacing/8` (8px), label below | `spacing/8` (8px), label to the right |
| Step width | Equal columns that share the row (CSS grid, `1fr` each); on Mobile each column is as wide as the widest step and the row scrolls | Hugs its label |
| Label padding | None on Desktop; `spacing/12` (12px) left and right on Mobile | None |
| Label | `action/sm/regular` (14 / 20px, weight 350, width 110% `font/width/semi-expanded`), `text/default`, centered; wraps inside its step on Desktop (steps align to the top, so circles stay level), one line on Mobile; selected `action/sm/strong` (weight 600), `text/strong` | Same, left aligned |

| Step status | Circle | Number or icon |
| --- | --- | --- |
| Normal | `background/default` fill, 1px `border/default` | Number, `text/strong` |
| Normal, selected | `background/inverse` fill (main black in Light, white in Dark and Crimson), 1px `border/outline-fixed` outside | Number, `text/inverse` |
| Success | `background/success-strong`, 1px `border/outline-fixed` outside | `rvt-check`, `component/steps/indicator-text-fixed` |
| Warning | `background/warning-strong`, 1px `border/outline-fixed` outside | `rvt-minus`, `component/steps/indicator-text-warning` |
| Danger | `background/danger-strong`, 1px `border/outline-fixed` outside | `rvt-exclamation-mark`, `component/steps/indicator-text-fixed` |

A selected Success, Warning or Danger step keeps its circle and icon; only the label turns strong. The `border/outline-fixed` (white in every theme) sits outside the circle, so it adds nothing to the size; leave room for it (and the focus ring) inside any scroller.

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/steps) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Order of number and label** | Label above the circle | Circle first, label 8px below (`spacing/8`) | Put the label under the number |
| **Circle size** | 32px | 40px circle on Default steps; Vertical steps keep 32px | Use a 40px circle on Default steps |
| **Status steps** | Colored circle still shows the number | Success, warning, danger show a 16px icon (check, minus, exclamation) instead of the number | Swap numbers for icons |
| **Number type** | 16/24, 600, white on crimson for all steps | Unselected: `action/lg/regular` 16/24 `text/strong`; selected: `action/lg/strong`, `text/inverse` | Only the current step is filled |
| **Label type** | 14/20 regular for all | Unselected `action/sm/regular` 14/20 `text/default`; selected `action/sm/strong` `text/strong` | Bold the current label |
| **Vertical spacing** | 32px between steps | 40px number + label row (`spacing/8` gap), then a 16px connector: 16px between steps | Tighter: 16px between steps |
