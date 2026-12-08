# File input

## What it is
A file input lets people attach a file to a form, like a letter of recommendation, a transcript or a résumé. It shows a button to pick a file, then lists what they picked.

- Application documents, like transcripts
- Letters of recommendation
- Scholarship or award requests
- Résumés on a job or internship form

## When to use it
- Use it when people need to send a document with a form, like an application or a scholarship request
- Use it for a small number of files picked from their device

## When not to use it
- Don't use it when you can ask for the information in a text field instead
- Don't use it for large batches or drag-and-drop uploads. Use an empty state upload area instead
- Don't use it to share a link. Use a text input instead

## Types

### Before and after a file is picked
- **No file yet:** Before a file is picked. The button says "Choose file" and a status badge says "No file selected"
- **File picked:** After a file is picked. The button says "Change file" and each file shows as a chip with its name and an × to remove it

### Optional parts
- Helper text is shown by default. Use it to list accepted file types and size, like "PDF or Word, up to 10 MB", and leave it out only when the page already states them right above
- Leave out the label only when a heading right above already names the file

## Writing tips
- Name the document in the label, like "Letter of recommendation", not "Upload"
- Mark required uploads with an asterisk, the same way as other fields in the form
- State file limits in the helper text before people pick a file, not only in an error
- Show the full file name with its extension, like "transcript-2026.pdf", so people can check they picked the right one

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Content:** Helper text lists file types and size before readers choose
- **Content:** Readers know which documents they need before they start
- **Content:** Errors name the file and say how to fix it
- **Developer:** Readers can choose, change and remove a file with only a keyboard
- **Developer:** Screen readers hear when a file is added or removed
- **Developer:** Chosen files stay attached after an error elsewhere in the form

---

## Developer spec checklist

**Width:** the whole field fills its container (`width: 100%`), and the page layout's form column sets the width, up to 640px. The label, helper text and status message fill that width, so every field in a form lines up on both edges. The button and file chips hug their text.

Shared rules: Button is `rvt-button` (Type Form, Style Strong, Size Large: `component/button/height-lg`, 40px tall on Desktop and Mobile). Status is `rvt-badge` (Status Warning, Style Subtle). Each file chip is `rvt-button` (Type Form, Style Normal, Size Small) with a close icon that removes the file. Helper text is on by default, the same as other form fields. No outer padding on any breakpoint: the field fills its container and the page provides the side margins. Label, helper text and spacing match every other form field.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Label | `heading/sm/strong` (16 / 20px, weight 700, width 110% `--rvt-font-width-semi-expanded`, heading axes), `text/strong`; asterisk `text/required`; `spacing/8` below (8px) | Same |
| Helper text | `body/xs/regular` (14 / 20px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`; `spacing/4` below (4px) | Same |
| Button | `rvt-button` Form, Strong, Large with the leading 16px `rvt-upload` icon, `action/lg/strong` (16 / 24px, weight 600, width 110%) | Same |
| Status | `rvt-badge` Warning, Subtle with the 12px `rvt-minus` icon, `heading/xs/strong` (14 / 20px, weight 700, width 110%, heading axes) | Same |
| Button and status or files | Side by side, `spacing/16` gap (16px) | Stacked, button hugs its label, `spacing/16` gap (16px) |
| File chips | In a row that wraps, `spacing/8` gap (8px) | Same |
| File chip | `rvt-button` Form, Normal, Small (`component/button/height-sm`, 24px tall): `spacing/8` left and right (8px), `spacing/4` icon to name (4px), leading 12px `rvt-close` icon, `action/sm/strong` (14 / 20px, weight 600, width 110% `--rvt-font-width-semi-expanded`), 1px `component/button/form-border` drawn inside | Same |
| File chip states | Same as the Normal button: hover, pressed and focus come from `rvt-button`. Each chip is a button named "Remove" plus the file name | Same |

### Desktop and mobile
- **Desktop:** Button and status sit side by side
- **Mobile:** The button stays the width of its label and the status or files sit below it

