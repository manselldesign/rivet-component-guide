# Textarea

## What it is
A larger field for answers longer than one line, like a comment or a short essay. Readers can drag the corner to make it taller.

- Research interests on an application
- Comments on an event or course survey
- A message on a contact form
- A personal statement or short essay

## When to use it
- Answers of a sentence or more, like "Describe your research interests"
- Open feedback, like comments on an event or a course survey
- When you can't predict how long the answer will be

## When not to use it
- Short answers, like a name or email. Use a text input instead
- When readers pick from set choices. Use a select input, radio buttons or checkboxes instead
- To collect long formatted documents, like a full personal statement. Use a file input instead

## Types

### Status
- **Default:** Use it before the reader has answered, or when there's nothing to report
- **Info:** Add a helpful note, like what a strong answer includes
- **Success:** Confirm an answer was saved
- **Warning:** When an answer may cause a problem, like going over a suggested length
- **Danger:** When the reader must fix something, like a required answer left empty

### State
- **Default:** The field at rest
- **Hover:** The field fills with a light cream tint under the pointer
- **Focus:** Shows a ring around the field when a reader tabs to it or clicks it. Never remove it
- **Disabled:** The field fades. Use it only when the field can't be filled yet, and say why in the helper text

### Optional parts
- **Label:** The question above the field. Keep it on
- **Helper text:** A short hint, like "500 characters max"
- **Value:** The reader's text inside the field. Turn it on to show a filled-in example

## Writing tips
- **Label:** A clear question, like "Why are you interested in this program?"
- **Length limit:** In helper text, so readers can plan their answer
- **Size:** Match the answer you expect. A taller box invites a longer answer
- **Placeholder:** Never for instructions. It disappears when readers type
- **Errors:** Say what to fix, like "Enter at least 50 characters"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** Every status has an icon and a message, not only a color
- **Content:** The label stays visible while readers type
- **Content:** Helper text gives the length limit before readers type
- **Content:** Errors say what went wrong and how to fix it
- **Developer:** The field works with a keyboard alone
- **Developer:** Screen readers hear the label, helper text and error
- **Developer:** What readers typed stays in the field after an error

---

## Developer spec checklist

**Width:** the whole field fills its container (`width: 100%`), and the page layout's form column sets the width, up to 640px. The label, helper text and status message fill that width, so every field in a form lines up on both edges.

**Shared rules**

- **Field:** no fill, no radius, 1px `component/input/border` on all sides
- **Value:** `body/sm/regular` (16 / 24px), `component/input/text`
- **Resize handle:** readers drag the corner to make the field taller (`resize: vertical`, never shorter than 160px; the width always fills the container). The grip is `rvt-resize-12` (12px), `component/input/icon`, 2px in from the right and bottom, drawn over the browser's own grip
- **Hover:** the field fills with `background/tint`, with a 150ms ease-out fade
- **Focus:** 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the field (`focus/ring-offset`)
- **Disabled:** the field (border, value and grip) at 40% opacity, `cursor: not-allowed`, no hover, focus or resizing. Label, helper text and status message stay at full strength
- **Label:** `heading/sm/strong` (16 / 20px, weight 700, width 110%), `text/strong`, `text/required` asterisk
- **Status messages:** `rvt-alert` (Inline) between the label and helper text, `spacing/8` above and below
- **Helper text:** `body/xs/regular` (14 / 20px), `text/default`, `spacing/4` above the field
- **Mobile:** sizes don't change

| Element | Value |
| --- | --- |
| Label to helper text, no status message | `spacing/8` (8px) |
| Field height | 160px, no token |
| Field padding | `spacing/12` (12px) on every side, so the text lines up with Text input and Select |

### Status messages

Status messages are the same `rvt-alert` (Type Inline, Breakpoint Desktop) used in Text input and Select input. See those pages for their colors and spacing.

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/textarea) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Label, status message, helper** | Same as Text input | Same as Text input | See Text input rows |
| **Field height** | 120px | 160px, and never shorter when resized | Taller field |
| **Field padding** | 8px on every side | `spacing/12` (12px) on every side, so the text lines up with Text input and Select | More padding |
| **Resize handle** | Browser default grip; resizes in both directions | 12px resize icon (rvt-resize-12); resizes taller or shorter only (`resize: vertical`), the width always fills the container | Resize vertically only. Optional: custom handle |
