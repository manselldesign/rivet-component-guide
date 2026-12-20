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

### Status
- **Default:** Use it before the reader has answered, or when there's nothing to report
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

**Width:** the whole field fills its container (`width: 100%`), and the page layout's form column sets the width, up to 640px. The label, helper text and status message fill that width, so every field in a form lines up on both edges.

Shared rules: No fill and no radius, with a 1px `component/input/border` border on all sides. Value text is `component/input/text`. Both icons are 16px and `component/input/icon`. Focus adds a 2px `border/accent-strong` ring 2px outside the field (`focus-ring-offset`). Hover fills the field with `background/tint`, instantly (no fade). Disabled: the field (border, value and icons) at 40% opacity with `cursor: not-allowed`, no hover or focus; the label, helper text and status message stay at full strength. The label is `text/strong` with a `text/required` asterisk. Status messages use `rvt-alert` (Inline) and sit between the label and the helper text, `spacing/8` (8px) above and below. Helper text is `body/xs/regular` (14 / 20px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`, `spacing/4` (4px) above the field. Sizes don't change on Mobile.

| Element | Large | Medium | Small |
| --- | --- | --- | --- |
| Label | `heading/sm/strong` (16 / 20px, weight 700, width 110% `font/width/semi-expanded`, heading axes) | Same | Same |
| Label to helper text, no status message | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/4` (4px) |
| Field height | `component/input/height-lg` (48px) | `component/input/height-md` (40px) | `component/input/height-sm` (32px) |
| Field padding | `spacing/12` left and right (12px) | `spacing/12` left and right (12px) | `spacing/8` left and right (8px) |
| Value text | `body/sm/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`) | `body/sm/regular` (16 / 24px, weight 350, width 110%) | `body/xs/regular` (14 / 20px, weight 350, width 110%) |
| Gap, icon to value to arrow | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/8` (8px) |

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

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/select) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Label** | 14/20, 600 | `heading/sm/strong` 16/20, 700 | Same as Text input |
| **Status message, Md/Sm sizes, helper** | Not shown | Alert above, Lg/Md/Sm 48/40/32, helper 14/20 | Same as Text input |

Already matching: 48px height, 1px #1f2528 border, 16/24 text, 16px chevron, 40px right padding for the chevron.
