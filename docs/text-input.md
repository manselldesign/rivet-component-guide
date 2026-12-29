# Text input

## What it is
A field where readers type a short answer, like a name, email address or search term.

- Names and email addresses on a form
- Student ID or phone number
- Search for a course or person
- Short answers that don't fit a list

## When to use it
- Short answers that fit on one line, like a first name or student ID
- Search, like finding a course or a department contact
- When the answer can't be picked from a list, like a phone number

## When not to use it
- Long answers, like a personal statement. Use a textarea instead
- When readers pick from a set list. Use a select input, radio buttons or checkboxes instead
- To upload documents, like transcripts. Use a file input instead

## Types

### Size
- **Large:** Main forms and single-field screens, like login or a site search bar
- **Medium:** Most forms, like an event registration or a settings page
- **Small:** In dense layouts, like filtering a table of course enrollments

### Intent
- **Normal:** Use it before the reader has answered, or when there's nothing to report
- **Info:** Add a helpful note, like where to find a university ID number
- **Success:** Confirm an answer was accepted, like an available username
- **Warning:** When an answer may cause a problem, like an email outside the university
- **Danger:** When the reader must fix something, like a required field left empty

### State
- **Default:** The field at rest
- **Hover:** The field fills with a light cream tint under the pointer
- **Focus:** Shows a ring around the field when a reader tabs to it or clicks it. Never remove it
- **Disabled:** The field fades. Use it only when the field can't be filled yet, and say why in the helper text

## Optional parts
- **Label:** The question above the field. Keep it on
- **Helper text:** Only when readers need a hint or a format, like "Use your IU email address"
- **Leading icon:** Only when it shows what the field is for, like a magnifying glass for search
- **Trailing icon:** Only when it does something, like an "x" that clears a search

## Writing tips
- **Label:** A short noun or question, like "Email" or "What's your major?"
- **Format rules:** In helper text, like "MM/DD/YYYY", not only in an error
- **Placeholder:** Never the label. It disappears when readers type
- **Required:** Mark with an asterisk and say so at the top of the form
- **Errors:** Say what to fix, like "Enter an email ending in iu.edu"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** Every status has an icon and a message, not only a color
- **Content:** The label stays visible while readers type
- **Content:** Helper text gives the format before readers type
- **Content:** Errors say what went wrong and how to fix it
- **Developer:** The field works with a keyboard alone
- **Developer:** Screen readers hear the label, helper text and error
- **Developer:** What readers typed stays in the field after an error

---

## Developer spec checklist

**Width:** the field fills the form column, up to 640px. See [Form fields](#form-fields) in Foundations.

Read-only: none. Show a value that can't be changed as text, not in a field, and don't use `readonly`. See [Form fields](#form-fields) in Foundations.

Long text: the label, helper text and status messages wrap onto more lines and are never cut off. What readers type stays on one line and scrolls inside the field, as a native input does.

**Shared rules**

- **Field:** no fill, no radius, 1px `component/input/border` border on all sides. In Danger status the border is 1px `component/input/border-danger` (`border/danger-fixed` on Light, `border/danger` on Dark and Crimson), so the field itself shows the error; Info, Success and Warning keep `component/input/border`
- **Value:** `component/input/text`
- **Icons:** both 16px, `component/input/icon`, `spacing/8` (8px) from the value
- **Label:** `text/strong`, with a `text/required` asterisk
- **Status messages:** `rvt-alert` (Inline), right above the field, after the helper text, `spacing/8` (8px) above and below. See [Form fields](#form-fields) in Foundations
- **Helper text:** `body/xs/regular` (14 / 20px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`, `spacing/4` (4px) above the field (`spacing/8` above a status message)
- **Mobile:** sizes don't change

| State | Field |
| --- | --- |
| **Hover** | Fills with `background/tint`, 150ms ease-out fade |
| **Reduced motion** | Hover and focus changes happen instantly. See [Motion](#motion) in Foundations. |
| **Focus** | Adds a 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the field (`focus/ring-offset`) |
| **Disabled** | Border, value and icons at 40% opacity, `cursor: not-allowed`, no hover or focus. Label, helper text and status message stay at full strength |

| Element | Large | Medium | Small |
| --- | --- | --- | --- |
| Label | `heading/sm/strong` (16 / 20px, weight 700, width 110% `font/width/semi-expanded`, heading axes) | Same | Same |
| Label to the next part (helper text, status message or field) | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/4` (4px) |
| Field height | `component/input/height-large` (48px) | `component/input/height-medium` (40px) | `component/input/height-small` (32px) |
| Field padding | `spacing/12` left and right (12px) | `spacing/12` left and right (12px) | `spacing/8` left and right (8px) |
| Value text | `body/sm/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`) | `body/sm/regular` (16 / 24px, weight 350, width 110%) | `body/xs/regular` (14 / 20px, weight 350, width 110%) |
| Gap, icon to value to icon | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/8` (8px) |

### Status messages

**Shared rules**

- **Component:** `rvt-alert` (Type Inline, Breakpoint Desktop) for every intent except Normal
- **Width:** spans the field's full width, the same at every size
- **Padding:** `spacing/4` (4px) top, right and bottom; `spacing/8` (8px) on the left, so the icon clears the status bar. The border and bar are drawn inside, so a one-line message is 32px tall
- **Status bar:** 4px on the left edge, `component/alert/bar-{status}` (the strong status color on Light, the border color on Dark and Crimson). Same as every [Alert](#alert)
- **Icon to message:** `spacing/4` (4px) gap
- **Message:** `body/xs/strong` (14 / 20px, weight 600, width 110% `--rvt-font-width-semi-expanded`), `text/default`. Bold, so it stands apart from the regular-weight helper text
- **Links:** `link/xs/regular` (14 / 20px), underlined
- **Status icon:** 16px outline icon (`size/icon/md`), no circle behind it, centered in a 24 × 24px slot

| Element | Info | Success | Warning | Danger |
| --- | --- | --- | --- | --- |
| Background | `background/info-subtle` | `background/success-subtle` | `background/warning-subtle` | `background/danger-subtle` |
| Border | 1px `border/info` | 1px `border/success` | 1px `border/warning` | 1px `border/danger` |
| Field border | 1px `component/input/border` | 1px `component/input/border` | 1px `component/input/border` | 1px `component/input/border-danger` |
| Icon | `rvt-info-circle` | `rvt-check-circle` | `rvt-minus-circle` | `rvt-exclamation-circle` |
| Icon color | `icon-color/info` | `icon-color/success` | `icon-color/warning` (charcoal on Light) | `icon-color/danger` |
| Close button | 12px, `icon-color/strong`, hover `component/button/form-text-hover` | 12px, `icon-color/strong`, hover `component/button/form-text-hover` | None | None |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/text-input) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Label** | 14/20, 600 | `heading/sm/strong` 16/20, 700 | Larger label |
| **Status message** | Inline message below the field (16px icon, 8px gap), field tinted (e.g. #f5fff6) with a 2px colored border | Status alert (32px, 16px outline icon, close button) right above the field, after the helper text; the field keeps its default border | Move the message into an alert right above the field; stop tinting the field |
| **Sizes** | Only 48px shown | Large 48 / Medium 40 / Small 32 (`control/height/*`, not in Rivet core yet) | Add Medium and Small |
| **Helper text** | No example | `body/xs/regular` 14/20, 4px above the field | Add helper text example |
