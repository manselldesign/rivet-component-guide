# File input

## What it is
Lets people attach a file to a form, like a transcript or résumé. A button picks the file, then a list shows what they picked.

- Application documents, like transcripts
- Letters of recommendation
- Scholarship or award requests
- Résumés on a job or internship form

## When to use it
- When people need to send a document with a form, like an application or a scholarship request
- A small number of files picked from their device

## When not to use it
- When you can ask for the information in a text field instead
- Large batches or drag-and-drop uploads. Use an empty state upload area instead
- To share a link. Use a text input instead

## Types

### Before and after a file is picked
- **No file yet:** Before a file is picked. The button says "Choose file" and a status badge says "No file selected"
- **File picked:** After a file is picked. The button says "Change file" and each file shows as a chip with its name and an × to remove it

### State
- **Default:** Ready for a file
- **Hover:** The button darkens under the pointer, the same as every Strong button
- **Focus:** A ring shows around the button when a reader tabs to it. Never remove it
- **Disabled:** The button fades and can't be clicked. Use it only when uploads aren't open yet, and say why in the helper text

### Optional parts
- **Helper text:** Shown by default. List accepted file types and size, like "PDF or Word, up to 10 MB". Leave it out only when the page states them right above
- **Label:** Leave it out only when a heading right above already names the file

## Writing tips
- **Label:** Name the document, like "Letter of recommendation", not "Upload"
- **Required:** Mark with an asterisk, like other fields in the form
- **Limits:** State them in the helper text before people pick a file, not only in an error
- **File name:** Show it in full with its extension, like "transcript-2026.pdf", so people can check their pick

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Content:** Helper text lists file types and size before readers choose
- **Content:** Readers know which documents they need before they start
- **Content:** Errors name the file and say how to fix it
- **Developer:** A file can be chosen, changed and removed with a keyboard alone
- **Developer:** Screen readers hear when a file is added or removed
- **Developer:** Chosen files stay attached after an error elsewhere in the form

---

## Developer spec checklist

**Width:** the field fills the form column, up to 640px. See [Form fields](#form-fields) in Foundations. The button and file chips hug their text.

Read-only: none. Show a value that can't be changed as text, not in a field, and don't use `readonly`. See [Form fields](#form-fields) in Foundations.

**Shared rules**

- **Button:** `rvt-button` (Type Form, Tone Strong, Size Medium: `component/button/height-medium`, 40px tall on Desktop and Mobile)
- **Status:** `rvt-badge` (Intent Warning, Tone Normal)
- **File chips:** `rvt-button` (Type Form, Tone Normal, Size X-small), with a close icon that removes the file
- **Helper text:** on by default, like other form fields
- **Disabled:** the button is disabled (`rvt-button` at 40% opacity, `cursor: not-allowed`). The label, helper text and status badge stay at full strength
- **Padding:** none on any breakpoint. The field fills its container and the page sets the side margins
- **Field parts:** label, helper text and spacing match every other form field

| Element | Desktop | Mobile |
| --- | --- | --- |
| Label | `heading/sm/strong` (16 / 20px, weight 700, width 110% `font/width/semi-expanded`, heading axes), `text/strong`; asterisk `text/required`; `spacing/8` below (8px) | Same |
| Helper text | `body/xs/regular` (14 / 20px, weight 350, width 110% `font/width/semi-expanded`), `text/default`; `spacing/4` below (4px) | Same |
| Button | `rvt-button` Form, Strong, Medium with the leading 16px `rvt-upload` icon, `action/lg/strong` (16 / 24px, weight 600, width 110%) | Same |
| Button focus | Uses the `rvt-button` focus ring: 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the button's box (`focus/ring-offset`), square corners. Keyboard focus lands on the button; the label and helper text are tied to it | Same |
| Status | `rvt-badge` Warning intent, Normal tone, with the 12px `rvt-minus` icon, `heading/xs/strong` (14 / 20px, weight 700, width 110%, heading axes) | Same |
| Button and status or files | Side by side, `spacing/16` gap (16px) | Stacked, button hugs its label, `spacing/16` gap (16px) |
| File chips | In a row that wraps, `spacing/8` gap (8px) | Same |
| File chip | `rvt-button` Form, Normal, Extra-small (`component/button/height-x-small`, 24px tall): `spacing/8` left and right (8px), `spacing/4` icon to name (4px), leading 12px `rvt-close` icon, `action/sm/strong` (14 / 20px, weight 600, width 110% `font/width/semi-expanded`), 1px `component/button/form-border` drawn inside | Same |
| File chip states | Same as the Normal button: hover, pressed and focus come from `rvt-button`. Each chip is a button named "Remove" plus the file name | Same |

### Desktop and mobile
- **Desktop:** Button and status sit side by side
- **Mobile:** The button stays the width of its label and the status or files sit below it

