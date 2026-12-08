# Steps

## What it is
A numbered row of steps that shows readers where they are in a longer process and what comes next. Each step has a short label, and the current step stands out.

- An online application with several sections
- A scholarship or financial aid form
- Event or course registration
- Account setup in a web app

## When to use it
- Use it for a process with a clear order, like an online application with four sections
- Use it when readers benefit from knowing how much is left, like a scholarship form
- Use it to show the status of each step, like which parts of a registration are complete

## When not to use it
- Don't use it for content readers can read in any order. Use tabs or headings instead
- Don't use it for more than about seven steps. Group them or split the process
- Don't use it for pages in a series of articles. Use series nav instead
- Don't use it for one or two steps. Plain headings are enough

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
- **Default:** Use it for most processes. Steps sit in a row with a line between them
- **Vertical:** Use it in narrow spaces or on phones, like a sidebar. Steps stack top to bottom

### Step status
- **Default:** A step the reader hasn't reached yet or that has nothing to report. Shows its number
- **Success:** A step that's complete. Shows a check mark
- **Warning:** A step that needs attention but won't block the reader. Shows a minus
- **Danger:** A step with a problem the reader must fix, like a missing document. Shows an exclamation mark

### Selected
- **Selected:** The step the reader is on now. Mark only one step at a time

## Writing tips
- Keep labels to four words or less, like "Contact details"
- Start labels with a noun or verb and keep the pattern the same across steps
- Don't rely on color alone. Pair status colors with an icon so everyone can tell them apart
- Tell screen reader users which step they're on, like "Step 2 of 5, current"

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
| Number | `action/lg/regular` (16 / 24px, weight 350, width 110% `--rvt-font-width-semi-expanded`); selected `action/lg/strong` (weight 600) | Same |
| Icon (status steps) | 16px, centered in the circle | 16px, centered in the circle |
| Circle side padding | `spacing/4` (4px) left and right | `spacing/4` (4px) top and bottom |
| Connector line | 1px `border/default`, fills the space on each side of the circle | 1px `border/default`, 16px long, under each circle except the last |
| Gap, circle to label | `spacing/8` (8px), label below | `spacing/8` (8px), label to the right |
| Step width | Equal columns that share the row (CSS grid, `1fr` each); on Mobile each column is as wide as the widest step and the row scrolls | Hugs its label |
| Label padding | None on Desktop; `spacing/12` (12px) left and right on Mobile | None |
| Label | `action/sm/regular` (14 / 20px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`, centered; wraps inside its step on Desktop (steps align to the top, so circles stay level), one line on Mobile; selected `action/sm/strong` (weight 600), `text/strong` | Same, left aligned |

| Step status | Circle | Number or icon |
| --- | --- | --- |
| Default | `background/default` fill, 1px `border/default` | Number, `text/strong` |
| Default, selected | `background/inverse` fill (main black in Light, white in Dark and Crimson), 1px `border/ring` outside | Number, `text/inverse` |
| Success | `background/success-strong`, 1px `border/ring` outside | `rvt-check`, `component/steps/indicator-text-fixed` |
| Warning | `background/warning-strong`, 1px `border/ring` outside | `rvt-minus`, `component/steps/indicator-text-warning` |
| Danger | `background/danger-strong`, 1px `border/ring` outside | `rvt-exclamation-mark`, `component/steps/indicator-text-fixed` |

A selected Success, Warning or Danger step keeps its circle and icon; only the label turns strong. The `border/ring` (white in every theme) sits outside the circle, so it adds nothing to the size; leave room for it (and the focus ring) inside any scroller.
