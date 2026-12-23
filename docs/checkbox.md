# Checkbox

## What it is
Lets people pick one or more options from a list, like programs they're interested in. Each box works on its own.

- Request-for-information forms
- Event registration choices
- Email or newsletter preferences
- Filters on a search or listing page

## When to use it
- When people can pick any number of options, including none
- A single yes-or-no choice, like "Email me event updates"
- In forms, like a request-for-information or event registration form

## When not to use it
- When people must pick exactly one option. Use radio buttons instead
- A setting that changes something right away. Use a switch instead
- A very long list, like every degree program. Use a searchable list instead

## Types

### Type
- **Default:** Options stacked in a column. Use it in most forms
- **Inline:** Options in one row. Use it for two to four short options, like "Undergraduate" and "Graduate"

### Intent
- **Normal:** No message. Use it in most cases
- **Info:** A neutral tip above the options, like "Pick all that apply"
- **Success:** Confirms the answer is fine
- **Warning:** Points out something to double-check
- **Danger:** An error to fix, like "Pick at least one program"

### Options
- **Checked and unchecked:** Each option shows its own state. Start everything unchecked unless the person chose it before
- **Indeterminate:** Only on a "select all" box when some, not all, of its options are checked, like in a table
- **Hover:** The box tints under the pointer, so readers know it's clickable
- **Description:** A short line under an option. Use it when the label alone isn't clear
- **Disabled:** Only when an option can't be picked yet, and say why nearby

### Optional parts
- **Helper text:** A short hint under the group label, like "Pick all that apply"
- **Group label:** Leave it out only when a heading already asks the question
- **Red asterisk:** Marks a required question

## Writing tips
- **Group label:** A short question, like "Which programs interest you?"
- **Options:** Short and parallel, like "Nursing" and "Public health"
- **Style:** Start with a capital letter and skip the period
- **Errors:** Say how to fix it, not just what went wrong

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** Checked and unchecked look different without relying on color
- **Content:** The group label asks one clear question
- **Content:** Errors say how to fix it, like "Pick at least one program"
- **Developer:** Clicking the label checks the box, not only the small square
- **Developer:** Options check and uncheck with a keyboard alone
- **Developer:** Screen readers hear the group label with each option
- **Developer:** Choices stay checked after an error

---

## Developer spec checklist

**Width:** the whole field fills its container (`width: 100%`), and the page layout's form column sets the width, up to 640px. The label, helper text and status message fill that width, so every field in a form lines up on both edges. Each option hugs its text (the click target is the box or circle plus its label); Inline options sit side by side and wrap to the next line, `spacing/12` (12px) between lines.

Shared rules: Box 20 × 20px, no radius, set `spacing/2` (2px) down so it centers on the first line of the label. Unchecked: 1px `border/strong` border drawn inside, no fill. Checked: `background/brand` fill, 1px `border/accent` border, 16px check icon in `icon-color/knockout`. Disabled: box at 40% opacity, checked or unchecked; a disabled unchecked box shows a 16px minus icon in `icon-color/strong`. Focus: 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the box (`focus/ring-offset`). Hover (150ms ease-out fade): an unchecked box fills with `background/tint`; a checked or indeterminate box turns `background/accent-strong`. No hover when disabled. Indeterminate (set in code with `input.indeterminate = true` on a "select all" box): `background/brand` fill, 1px `border/accent` border, 16px minus icon in `icon-color/knockout`; screen readers announce it as "mixed". Label, status message, helper text and spacing match every other form field. No separate Mobile values.

| Element | Default | Inline |
| --- | --- | --- |
| Group label | `heading/sm/strong` (16 / 20px, weight 700, width 110% `font/width/semi-expanded`, heading axes), `text/strong`; asterisk `text/required`; `spacing/8` below (8px) | Same |
| Status message | Inline `rvt-alert` between label and options; options sit `spacing/8` (8px) below it, the same as Radio | Same |
| Helper text | `body/xs/regular` (14 / 20px, weight 350, width 110% `font/width/semi-expanded`), `text/default`; `spacing/4` below (4px); off by default | Same |
| Options group | Stacked, `spacing/12` between options (12px) | One row, `spacing/24` between options (24px); wrapped rows `spacing/12` apart (12px) |
| Box to label | `spacing/8` gap | Same |
| Gap between options | `spacing/12` (12px), stacked. Inline type: `spacing/24` (24px) side by side, wrapped rows `spacing/12` apart (the same as Radio) | Same |
| Option label | `action/lg/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`), `text/strong` (same as Radio option text) | Same |
| Description | `body/xs/regular` (14 / 20px, weight 350, width 110% `font/width/semi-expanded`), `text/default`, 28px left indent (20px box + `spacing/8`) to line up with the label, right under the label with no gap | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/checkbox) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Group label (legend)** | 16/24, 600 | `heading/sm/strong` 16/20, 700 | Line height 24->20, weight 700 |
| **Label to options** | 12px | 8px (`spacing/8`) | Reduce |
| **Status message** | No example | Info/Success/Warning/Danger alert above the options (32px, 12px icons) | Add status examples |
