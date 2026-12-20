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

### Status
- **Default:** Use it before the reader has answered, or when there's nothing to report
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

**Width:** the whole field fills its container (`width: 100%`), and the page layout's form column sets the width, up to 640px. The label, helper text and status message fill that width, so every field in a form lines up on both edges.

Shared rules: No fill and no radius, with a 1px `component/input/border` border on all sides. Value text is `component/input/text`. Both icons are 16px and `component/input/icon`, `spacing/8` (8px) from the value. Focus adds a 2px `border/accent-strong` ring, 2px outside the field. Hover fills the field with `background/tint`, instantly (no fade). Disabled: the field (border, value and icons) at 40% opacity with `cursor: not-allowed`, no hover or focus; the label, helper text and status message stay at full strength. The label is `text/strong` with a `text/required` asterisk. Status messages use `rvt-alert` (Inline) and sit between the label and the helper text, `spacing/8` (8px) above and below. Helper text is `body/xs/regular` (14 / 20px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`, `spacing/4` (4px) above the field. Sizes don't change on Mobile.

| Element | Large | Medium | Small |
| --- | --- | --- | --- |
| Label | `heading/sm/strong` (16 / 20px, weight 700, width 110% `font/width/semi-expanded`, heading axes) | Same | Same |
| Label to helper text, no status message | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/4` (4px) |
| Field height | `component/input/height-lg` (48px) | `component/input/height-md` (40px) | `component/input/height-sm` (32px) |
| Field padding | `spacing/12` left and right (12px) | `spacing/12` left and right (12px) | `spacing/8` left and right (8px) |
| Value text | `body/sm/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`) | `body/sm/regular` (16 / 24px, weight 350, width 110%) | `body/xs/regular` (14 / 20px, weight 350, width 110%) |
| Gap, icon to value to icon | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/8` (8px) |

### Status messages

Shared rules: The status message is an `rvt-alert` (Type Inline, Breakpoint Desktop) in every status except Default. It spans the field's full width and is the same at every size. Padding is `spacing/4` (4px) on all sides and the 1px border is drawn inside, so a one-line message is 32px tall. There's a `spacing/8` gap (8px) between the icon and message. The message is `body/xs/regular` (14 / 20px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`. Links are `link/xs/regular` (14 / 20px), underlined. The status icon is a 24px badge with a 12px glyph.

| Element | Info | Success | Warning | Danger |
| --- | --- | --- | --- | --- |
| Background | `background/info-subtle` | `background/success-subtle` | `background/warning-subtle` | `background/danger-subtle` |
| Border | 1px `border/info` | 1px `border/success` | 1px `border/warning` | 1px `border/danger` |
| Icon badge | `background/info-strong` | `background/success-strong`, `border/success-fixed` outline | `background/warning-strong` | `background/danger-strong` |
| Icon glyph | `color/base/ultra-light` | `color/base/ultra-light` | `color/base/main` | `color/base/ultra-light` |
| Close button | 12px, `icon/strong`, hover `component/button/form-text-hover` | 12px, `icon/strong`, hover `component/button/form-text-hover` | None | None |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/text-input) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Label** | 14/20, 600 | `heading/sm/strong` 16/20, 700 | Larger label |
| **Status message** | Inline message below the field (16px icon, 8px gap), field tinted (e.g. #f5fff6) with a 2px colored border | Status alert (32px, 12px icon, close button) under the label and above the helper text; the field keeps its default border | Move the message into an alert above the helper text; stop tinting the field |
| **Sizes** | Only 48px shown | Lg 48 / Md 40 / Sm 32 (`component/input/height-`*, not in Rivet core yet) | Add Md and Sm |
| **Helper text** | No example | `body/xs/regular` 14/20, 4px below the field | Add helper text example |

Already matching: 48px Lg height, 1px #1f2528 border (`component/input/border`), 16/24 text #343c42, 8px label-to-field.
