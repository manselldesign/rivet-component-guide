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
- **Developer:** When the row scrolls, it can be scrolled with the keyboard alone
- **Developer:** Going back a step never clears what readers entered
- **Developer:** Readers are warned before time runs out and can ask for more

---

## Developer spec checklist

Disabled: none. Steps not reached yet keep the unselected look; they're never faded.

States: steps can't be clicked, so they have no hover or focus look; the current step is marked with `aria-current="step"`, not a link. When the Default row is too wide and scrolls, the row itself becomes one keyboard stop, named "Steps, scroll sideways" (`tabindex="0"`, `role="region"`), with the focus ring (`focus/ring-width`, `focus/ring-color`) on the row's edge and no offset. When every step fits, the row is not a keyboard stop.

**Shared rules**

- **Circles:** full round
- **Current step:** strong weight and `aria-current="step"`
- **Spacing:** in the Default row every step gets the same width, so the circles are evenly spaced. Every label reserves the width of its bold version, so moving the current step never shifts the row
- **Status:** steps without a status show their number. Success, Warning and Danger always show their icon (`rvt-check`, `rvt-minus`, `rvt-exclamation-mark`), so status never relies on color alone
- **Overflow:** when the Default row doesn't fit, it scrolls sideways like Subnav: no scrollbar, it runs to the screen edge on Mobile, the scroll fade shows while there's more, and the current step starts in view
- **Mobile:** sizes don't change

| Element | Default (row) | Vertical |
| --- | --- | --- |
| Circle | 40 × 40px | 32 × 32px |
| Number | `action/lg/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`); selected `action/lg/strong` (weight 600) | Same |
| Icon (status steps) | `size/icon/md` (16px), centered in the circle | `size/icon/md` (16px), centered in the circle |
| Circle side padding | `spacing/4` (4px) left and right | `spacing/4` (4px) top and bottom |
| Connector line | 1px `border/default`, fills the space on each side of the circle | 1px `border/default`, 16px long, under each circle except the last |
| Gap, circle to label | `spacing/8` (8px), label below | `spacing/8` (8px), label to the right |
| Step width | Equal columns that share the row (CSS grid, `1fr` each); on Mobile each column is as wide as the widest step and the row scrolls | Hugs its label |
| Label padding | None on Desktop; `spacing/12` (12px) left and right on Mobile | None |
| Label | `action/sm/regular` (14 / 20px, weight 350, width 110% `font/width/semi-expanded`), `text/default`, centered; wraps inside its step on Desktop (steps align to the top, so circles stay level), one line on Mobile; selected `action/sm/strong` (weight 600), `text/strong` | Same, left aligned |

| Step status | Circle | Number or icon |
| --- | --- | --- |
| Normal | `background/default` fill, 1px `border/default` | Number, `text/strong` |
| Normal, selected | `background/brand` fill (crimson in Light, the light brand tint in Dark and Crimson; the same fill as a selected tab), 1px `border/outline-fixed` outside | Number, `component/tabs/text-selected` (the selected tab's text) |
| Success | `background/success-strong`, 1px `border/outline-fixed` outside | `rvt-check`, `component/steps/indicator-text-fixed` |
| Warning | `background/warning-strong`, 1px `border/outline-fixed` outside | `rvt-minus`, `component/steps/indicator-text-warning` |
| Danger | `background/danger-strong`, 1px `border/outline-fixed` outside | `rvt-exclamation-mark`, `component/steps/indicator-text-fixed` |

A selected Success, Warning or Danger step keeps its circle and icon; only the label turns strong. The `border/outline-fixed` (white in every theme) sits outside the circle, so it adds nothing to the size; leave room for it (and the focus ring) inside any scroller.

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/steps) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Order of number and label** | Label above the circle | Circle first, label 8px below (`spacing/8`) | Put the label under the number |
| **Circle size** | 32px | 40px circle on Default steps; Vertical steps keep 32px | Use a 40px circle on Default steps |
| **Status steps** | Colored circle still shows the number | Success, warning, danger show a 16px icon (check, minus, exclamation) instead of the number | Swap numbers for icons |
| **Number type** | 16/24, 600, white on crimson for all steps | Unselected: `action/lg/regular` 16/24 `text/strong`; selected: `action/lg/strong`, `component/tabs/text-selected` on `background/brand` | Only the current step is filled |
| **Label type** | 14/20 regular for all | Unselected `action/sm/regular` 14/20 `text/default`; selected `action/sm/strong` `text/strong` | Bold the current label |
| **Vertical spacing** | 32px between steps | 40px number + label row (`spacing/8` gap), then a 16px connector: 16px between steps | Tighter: 16px between steps |
