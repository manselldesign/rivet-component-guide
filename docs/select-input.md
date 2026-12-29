# Select input

## What it is
A field that opens a list of options so readers can pick one, saving space when there are too many choices to show at once.

- Pick a state or country
- Choose a college or school
- Filters on an event listing
- Choose a term or semester

## When to use it
- When readers pick one option from a long list, like a state or country
- When space is tight, like a filter bar on an event listing
- When most readers know the answer, like their college or school

## When not to use it
- Two to six options. Use radio buttons so every choice is visible
- When readers can pick more than one. Use checkboxes instead
- Actions, like "Download" or "Share". Use a button or dropdown menu instead
- When readers need to type their own answer. Use a text input instead

## Types

### Size
- **Large:** Main forms, like an application or registration
- **Medium:** Most forms and settings
- **Small:** In dense layouts like dashboards, such as filtering a table of course enrollments

### Intent
- **Normal:** Use it before the reader has answered, or when there's nothing to report
- **Info:** Add a helpful note, like where to find a term code
- **Success:** Confirm a choice was saved
- **Warning:** When a choice may cause a problem, like a full course section
- **Danger:** When the reader must fix something, like a required field left empty

### State
- **Default:** The field at rest
- **Hover:** The field fills with a light cream tint under the pointer
- **Focus:** Shows a ring around the field when a reader tabs to it or clicks it. Never remove it
- **Disabled:** The field fades. Use it only when the field can't be filled yet, and say why in the helper text

### Optional parts
- **Label:** the question above the field. Keep it on
- **Helper text:** a short hint, like "Choose the campus you plan to attend"
- **Leading icon:** a small icon before the value, like a magnifying glass for search
- **Trailing icon:** the down arrow that shows the field opens a list. Keep it on

## Writing tips
- **Label:** A short noun or question, like "State" or "Which campus?"
- **First option:** Neutral, like "Select a campus", not a real choice
- **Order:** One readers expect, like alphabetical or by date
- **Option text:** Short, so it fits without cutting off
- **Key detail:** First in each option

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** Every status has an icon and a message, not only a color
- **Content:** The label says what to choose and stays visible
- **Content:** Options use plain words readers already know
- **Content:** Errors say what went wrong and how to fix it
- **Developer:** The list opens and a choice can be made with a keyboard alone
- **Developer:** Screen readers hear the label, the choice and any error
- **Developer:** The reader's choice stays selected after an error

---

## Developer spec checklist

**Width:** the field fills the form column, up to 640px. See [Form fields](#form-fields) in Foundations.

Read-only: none. Show a value that can't be changed as text, not in a field, and don't use `readonly`. See [Form fields](#form-fields) in Foundations.

Empty and loading: options come with the page. If they wait on another answer, show the field Disabled with helper text like "Loading programs…" until they arrive. No options: leave the field out.

Long text: the label, helper text and status messages wrap onto more lines and are never cut off. In the closed field, the chosen option stays on one line and ends with "…" when it doesn't fit (`text-overflow: ellipsis`). The open list shows every option in full.

**Shared rules**

- **Field:** no fill, no radius, 1px `component/input/border` border on all sides. In Danger status the border is 1px `component/input/border-danger` (`border/danger-fixed` on Light, `border/danger` on Dark and Crimson), so the field itself shows the error; Info, Success and Warning keep `component/input/border`
- **Value:** `component/input/text`
- **Icons:** both 16px, `component/input/icon`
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
| Gap, icon to value to arrow | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/8` (8px) |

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

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/select) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Label** | 14/20, 600 | `heading/sm/strong` 16/20, 700 | Same as Text input |
| **Status message, Medium/Small sizes, helper** | Not shown | Alert right above the field, after the helper text; Large/Medium/Small 48/40/32; helper 14/20 | Same as Text input |
