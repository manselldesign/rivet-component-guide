# Radio

## What it is
A group of options where readers can pick only one. Every choice stays visible, so readers can compare them before they decide.

- Pick a campus on an application
- Preferred contact method
- Enrollment status, like full- or part-time
- Choose one session time for an event

## When to use it
- When readers must choose exactly one option, like a campus for an application
- When there are about two to six options, like a preferred contact method
- When readers benefit from seeing every option at once, like enrollment status

## When not to use it
- When readers can pick more than one. Use checkboxes instead
- A long list, like every country. Use a dropdown instead
- A single yes or no setting. Use one checkbox instead

## Default or Inline?
**How long are the options?**

| Behind the question | Examples | Use |
| --- | --- | --- |
| Options are a few words or longer | "Friday, June 11", "Bloomington campus" | Default |
| Some options need a description line | A meal plan with what it includes | Default |
| There are five or six options | Enrollment terms over the next two years | Default |
| Two to four options of one or two words | "Yes" and "No" | Inline |
| Short answers readers know right away | "Email", "Text", "Phone", "Mail" | Inline |
| A quick question in a short form | "Full-time" or "Part-time" | Inline |

## Types

### Type
- **Default:** Most forms. Options stack one per line, so they're easy to scan
- **Inline:** Two to four short options, like "Yes" and "No". Options sit side by side

### Status
- **Default:** Use it before the reader has answered, or when there's nothing to report
- **Info:** Add a helpful note, like when a choice can be changed later. Readers can dismiss it
- **Success:** Confirm an answer was accepted. Readers can dismiss it
- **Warning:** When a choice may cause a problem, like a late application fee
- **Danger:** When the reader must fix something, like a required question left blank

### Optional parts
- **Label:** Leave it out only when the page heading already asks the question
- **Helper text:** A short hint under the label, only when readers need it, like when the answer can still change
- **Option description:** A line of detail under an option, only when its label alone isn't clear, like what a meal plan includes
- **Disabled option:** Only when a choice exists but can't be picked right now. Say why in its description

## Writing tips
- **Label:** A clear question, like "Which campus will you attend?"
- **Options:** Short, starting with the key word
- **Every case:** Cover them all. Add "Other" or "None of these" if needed
- **Order:** Logical, like most common first or by date
- **Preselect:** Only when most readers would choose that option
- **Disabled:** Say why, in helper text or the description

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** Selected and unselected look different without relying on color
- **Content:** The label asks one clear question
- **Content:** Options cover every case, so no reader gets stuck
- **Content:** Errors say what went wrong and how to fix it
- **Developer:** Clicking the label selects the option
- **Developer:** Arrow keys move between options
- **Developer:** Screen readers hear the question with each option
- **Developer:** The reader's choice stays selected after an error

---

## Developer spec checklist

**Width:** the whole field fills its container (`width: 100%`), and the page layout's form column sets the width, up to 640px. The label, helper text and status message fill that width, so every field in a form lines up on both edges. Each option hugs its text (the click target is the box or circle plus its label); Inline options sit side by side and wrap to the next line, `spacing/12` (12px) between lines.

Shared rules: the same specs apply on Desktop and Mobile. Required labels end with an asterisk in `text/required`. Status messages use the Inline `rvt-alert` and sit between the label and the options; Info and Success messages have a 12px close button. Options are native radio inputs that share one name, inside a `radiogroup` named by the label, so arrow keys move between them. A disabled option shows its circle at 40% opacity. The option text and description stay at full opacity. No hover state.

| Element | Default | Inline |
| --- | --- | --- |
| Label | `heading/sm/strong` (16 / 20px, weight 700, width 110% `font/width/semi-expanded`, heading axes), `text/strong` | Same |
| Gap between label, status message and options | `spacing/8` (8px) | Same |
| Status message | Inline `rvt-alert`, `spacing/4` (4px) padding; Info and Success have a 12px close button `spacing/4` from the top right | Same |
| Helper text | `body/xs/regular` (14 / 20px, weight 350, width 110% `font/width/semi-expanded`), `text/default`; off by default | Same |
| Gap, helper text to options | `spacing/4` (4px) | Same |
| Options, space above | `spacing/4` (4px) when a status message shows (12px from the message in total); otherwise 0 | Same |
| Unchecked circle | 20 × 20px, 1px `border/strong` ring, no fill; set `spacing/2` (2px) down so it centers on the option text's first line | Same |
| Checked circle | 1px `border/accent` ring with a 12px `background/brand` dot | Same |
| Hover | Instant. Unchecked: the circle fills with `background/tint`. Checked: the dot turns `background/accent`. None when disabled | Same |
| Focus | 2px `border/accent-strong` ring 2px outside the circle (`focus-ring-offset`) | Same |
| Disabled | Circle at 40% opacity, checked or not; text stays at full opacity | Same |
| Gap, circle to option text | `spacing/8` (8px) | Same |
| Option text | `action/lg/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`), `text/strong` | Same |
| Gap, option text to description | None, the description sits right under the option text | Same |
| Option description | `body/xs/regular` (14 / 20px, weight 350, width 110% `font/width/semi-expanded`), `text/default`, 28px left indent (20px circle + `spacing/8`) to line up with the option text | Same |
| Gap between options | `spacing/12` (12px), stacked | `spacing/24` (24px), side by side; wrapped rows `spacing/12` apart (12px) |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/radio) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Option text color** | #343c42 | `text/strong` #1f2528 (checkbox labels stay `text/default` #343c42) | Darken radio labels |
| **Group label, spacing** | Same as Checkbox | Same as Checkbox | See Checkbox rows |
| **Status message** | No example | Alert above the options | Add status examples |
