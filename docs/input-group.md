# Input group

## What it is
Joins a text field with a button or fixed label, like a search box with a "Search" button or an email field that ends in "@iu.edu".

- Site search in a header or page
- Newsletter sign-up
- IU email fields that end in "@iu.edu"
- Web address fields that start with "https://"

## When to use it
- A single-field action, like site search or a newsletter sign-up
- When part of the answer is fixed, like an IU email domain or a "https://" web address

## When not to use it
- Forms with several fields. Use text inputs with a submit button below instead
- To hide instructions. Put those in the label or helper text

## Types

### Type
- **Button:** The field ends or starts with an action button, like "Search" or "Subscribe"
- **Label:** The field ends or starts with fixed text people don't type, like "@iu.edu"

### Append
- **Append:** The button or label sits after the field. Use it in most cases
- **Prepend:** The button or label sits before the field, like "https://"

### Size
- **Large:** In most forms and page search
- **Medium:** In tighter spaces, like a sidebar
- **Small:** In dense areas, like a table filter

### State
- **Default:** The field at rest
- **Hover:** The field fills with a light cream tint under the pointer. The button keeps its own hover
- **Focus:** Shows a ring around the field and its button or label. Never remove it
- **Disabled:** The field and its button or label fade together. Say why in the helper text

### Optional parts
- **Label:** The field's name above it. Keep it on unless the button or a heading already makes the field clear
- **Leading icon:** An icon at the start of the field, like a magnifying glass for search
- **Helper text:** A short tip under the label, like "Use your IU email"

## Writing tips
- **Button:** Start with a verb, like "Search" or "Subscribe"
- **Length:** One or two words for button and label text
- **Placeholder:** Only as an example, never as the label

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Content:** The field has a label, even if only screen readers hear it
- **Content:** The button says what it does, like "Search"
- **Content:** Errors say what went wrong and how to fix it
- **Developer:** Typing and sending work with a keyboard alone
- **Developer:** Screen readers hear the fixed text, like "@iu.edu", with the field
- **Developer:** What readers typed stays in the field after an error

---

## Developer spec checklist

**Width:** the whole field fills its container (`width: 100%`), and the page layout's form column sets the width, up to 640px. The label, helper text and status message fill that width, so every field in a form lines up on both edges.

Shared rules: 1px `component/input/border` border on all sides, no radius. The button or label shares the field's height and sits flush inside the border. Focus adds a 2px `border/accent-strong` ring outside the field. Hover fills the field with `background/tint`, instantly; the button keeps its own `rvt-button` hover, and a label keeps its fill. Disabled: the whole field, button or label included, at 40% opacity with `cursor: not-allowed`, no hover or focus; the label above and helper text stay at full strength. Field text is `component/input/text`. Label above the field is `heading/sm/strong` (16 / 20px, weight 700, width 110% `--rvt-font-width-semi-expanded`, heading axes) at every size, `text/strong`, `spacing/8` below (8px); helper text sits `spacing/4` above the field (4px). Sizes don't change on Mobile.

| Element | Large | Medium | Small |
| --- | --- | --- | --- |
| Field height | `component/input/height-lg` (48px) | `component/input/height-md` (40px) | `component/input/height-sm` (32px) |
| Field padding | `spacing/12` on the text side (12px), `spacing/0` on the button or label side | `spacing/12` (12px), `spacing/0` | `spacing/8` (8px), `spacing/0` |
| Field text | `body/sm/regular` (16 / 24px) | `body/sm/regular` (16 / 24px) | `body/xs/regular` (14 / 20px) |
| Gap, leading icon to text | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/8` (8px) |
| Gap, text to button or label | `spacing/12` (12px) | `spacing/12` (12px) | `spacing/12` (12px) |
| Button size | `rvt-button` Size Large (48px) | Size Medium (40px) | Size Small (32px) |
| Button padding and text | `spacing/16` left and right (16px), `action/lg/strong` | `spacing/16` (16px), `action/lg/strong` | `spacing/12` (12px), `action/sm/strong` |
| Button type | Style Strong, `component/button/form-background` | Same | Same |
| Label type | Style Normal, `background/strong` fill, 1px `component/input/border` on the side facing the field | Same | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/input-group) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Attached button height** | 40px inside a 48px field | 48px, same height as the field (Size Lg) | Match the button to the field size |
| **Prepended dropdown button** | 40px | 48px | Same |
| **Visible label** | Visually hidden label | Type=Label shows `heading/sm/strong` 16/20 label above, 8px gap | To confirm: show the label in the Label examples |

Already matching: 1px #1f2528 border, -1px overlap so borders don't double, 16/24 text, 8px padding.
