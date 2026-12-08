# Textarea

## What it is
A larger field where readers type answers that run longer than one line, like a comment or a short essay. Readers can drag the corner to make it taller.

- Research interests on an application
- Comments on an event or course survey
- A message on a contact form
- A personal statement or short essay

## When to use it
- Use it for answers of a sentence or more, like "Tell us about your research interests"
- Use it for open feedback, like comments on an event or a course survey
- Use it when you can't predict how long the answer will be

## When not to use it
- Don't use it for short answers, like a name or email. Use a text input instead
- Don't use it when readers pick from set choices. Use a select input, radio buttons or checkboxes instead
- Don't use it to collect long formatted documents, like a full personal statement. Use a file input instead

## Types

### Status
- **Default:** Use it before the reader has answered, or when there's nothing to report
- **Info:** Use it to add a helpful note, like what a strong answer includes
- **Success:** Use it to confirm an answer was saved
- **Warning:** Use it when an answer may cause a problem, like going over a suggested length
- **Danger:** Use it when the reader must fix something, like a required answer left empty

### State
- **Default:** The field at rest
- **Focus:** Shows a ring around the field when a reader tabs to it or clicks it. Never remove it

### Optional parts
- **Label:** the question above the field. Keep it on
- **Helper text:** a short hint, like "500 characters max"
- **Value:** the reader's text inside the field. Turn it on to show a filled-in example

## Writing tips
- Ask a clear question in the label, like "Why are you interested in this program?"
- Give a length limit in helper text so readers can plan their answer
- Size the field to match the answer you expect. A taller box invites a longer answer
- Don't use the field's placeholder text for instructions. It disappears when readers type
- In error messages, say what to fix, like "Enter at least 50 characters"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** Every status has an icon and a message, not only a color
- **Content:** The label stays visible while readers type
- **Content:** Helper text gives the length limit before readers type
- **Content:** Errors say what went wrong and how to fix it
- **Developer:** Readers can use the field with only a keyboard
- **Developer:** Screen readers hear the label, helper text and error
- **Developer:** What readers typed stays in the field after an error

---

## Developer spec checklist

**Width:** the whole field fills its container (`width: 100%`), and the page layout's form column sets the width, up to 640px. The label, helper text and status message fill that width, so every field in a form lines up on both edges.

**Shared rules**

- **Field:** no fill, no radius, 1px `component/input/border` on all sides
- **Value:** `body/sm/regular` (16 / 24px), `component/input/text`
- **Resize handle:** readers drag the corner to make the field taller (`resize: vertical`, never shorter than 164px; the width always fills the container). The grip is `rvt-resize-12` (12px), `component/input/icon`, 2px in from the right and bottom, drawn over the browser's own grip
- **Focus:** 2px `border/accent-strong` ring, 2px outside the field
- **Label:** `heading/sm/strong` (16 / 20px, weight 700, width 110%), `text/strong`, `text/required` asterisk
- **Status messages:** `rvt-alert` (Inline) between the label and helper text, `spacing/8` above and below
- **Helper text:** `body/xs/regular` (14 / 20px), `text/default`, `spacing/4` above the field
- **Mobile:** sizes don't change

| Element | Value |
| --- | --- |
| Label to helper text, no status message | `spacing/8` (8px) |
| Field height | 164px, no token |
| Field padding | `spacing/16` top and bottom (16px), `spacing/12` left and right (12px) |

### Status messages

Status messages are the same `rvt-alert` (Type Inline, Breakpoint Desktop) used in Text input and Select input. See those pages for their colors and spacing.
