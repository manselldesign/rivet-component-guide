# List

## What it is
A group of related items shown with bullets, numbers or no markers, so readers can scan them quickly.

- What to bring to orientation
- Steps to apply for housing
- Program requirements
- Terms and meanings in a glossary

## When to use it
- When you have three or more related items, like what to bring to orientation
- A numbered list when order matters, like the steps to apply for housing
- A definition list for terms and their meanings, like a glossary on a degree program page

## When not to use it
- One or two items. Write a sentence instead
- To compare items across several details. Use a table instead
- Long paragraphs. Break them into sections with headings

## Types

### List type
- **Unordered:** When order doesn't matter, like campus dining options
- **Ordered:** Steps in sequence, like registering for classes
- **Plain:** Short items that don't need markers, like a department's office hours
- **Inline:** A few short items in a row, like related links under a news story
- **Definition:** A term followed by its explanation, like "Credit hour" and what it means

### Size
- **X-small:** In tight spaces, like sidebars and cards
- **Small:** Most page content
- **Medium:** Use it next to larger body text, like a program page introduction

### Type
- **Default:** In regular page content. Bullets and numbers use the brand color
- **Alert:** Use it inside an alert message. Bullets and numbers match the text color

### Nested items
- **Nested item:** An item that belongs under the one above, like sub-steps
- Nest one level only

## Writing tips
- **Lead-in:** Introduce the list with a short sentence
- **Parallel:** Start every item the same way, like all verbs or all nouns
- **Length:** Short, ideally one line
- **Periods:** On all items or none
- **Real lists:** Build them with the editor's list tool, not typed dashes, so screen readers announce how many items there are

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Bullets, numbers and text pass contrast in Light, Dark and Crimson
- **Content:** Use numbers only when the order matters
- **Developer:** Uses real `ul` or `ol` elements, with nested lists inside their parent item

---

## Developer spec checklist

Shared rules: lists fill their container. Items stack with `spacing/8` (8px) between them. Bullets are squares, filled for top-level items and a 1px outline for nested items, centered on the first line of the item. Nested lists sit inside their parent item, `spacing/8` below it, and nested ordered items count with lowercase letters, starting again at a. (`list-style: lower-alpha` or `counter(…, lower-alpha)`), so the two levels never look alike. Definition lists have no start indent. Default bullets use `icon-color/brand` and numbers `text/brand`. Alert bullets use `icon-color/default` and numbers `text/default`. Item text uses `text/default`.

| Element | X-small | Small | Medium |
| --- | --- | --- | --- |
| Item text | `body/xs/regular` (14 / 20px) | `body/sm/regular` (16 / 24px) | `body/base/regular` (18 / 28px) |
| Number | `body/xs/strong` (14 / 20px) | `body/sm/strong` (16 / 24px) | `body/base/strong` (18 / 28px) |
| Number column | 12px, numbers right-aligned | 12px, numbers right-aligned | 12px, numbers right-aligned |
| Bullet size | 5 × 5px, 8px from the top of the line | 6 × 6px, centered on the line | 6 × 6px, centered on the line |
| Gap, bullet or number to text | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/12` (12px) |
| Top-level indent | `spacing/24` (24px), left | `spacing/24` (24px), left | `spacing/24` (24px), left |
| Nested indent, Desktop | `spacing/responsive/md` (40px), left | `spacing/responsive/md` (40px), left | `spacing/responsive/2xl` (64px), left |
| Nested indent, Mobile | `spacing/responsive/md` (32px), left | `spacing/responsive/md` (32px), left | `spacing/responsive/2xl` (48px), left |
| Inline, gap between items | `spacing/24` (24px) | `spacing/24` (24px) | `spacing/24` (24px) |
| Inline, gap between wrapped lines | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/8` (8px) |
| Definition term | `body/xs/strong` (14 / 20px), `text/strong` | `body/sm/strong` (16 / 24px), `text/strong` | `body/base/strong` (18 / 28px), `text/strong` |
| Definition description | `body/xs/regular` (14 / 20px) | `body/sm/regular` (16 / 24px) | `body/base/regular` (18 / 28px) |
| Gap, term to description | `spacing/4` (4px) | `spacing/4` (4px) | `spacing/8` (8px) |
| Gap between definition pairs | `spacing/20` (20px) | `spacing/20` (20px) | `spacing/20` (20px) |

| Element | Alert (Small only) |
| --- | --- |
| Item text and number | `body/sm/regular` (16 / 24px) / `body/sm/strong` (16 / 24px), `text/default` |
| Top-level indent | 0 |
| Nested indent | `spacing/24` (24px), left |
| Gap, bullet or number to text | `spacing/8` (8px) |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/list) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Space between items (Small)** | 12px | 8px (`spacing/8`) | Reduce |
| **Bullet indent** | 32px list padding + 4px item padding | 6px square bullet + 8px gap (Small); nested lists 24px in (`spacing/24`) | Use the design bullet column (see Text essay for drawn square bullets) |
| **Ordered numbers** | Regular weight | `body/sm/strong` 16/24 (bold numbers) | Bold the numbers |
| **Description list** | Term 600; 4px to description | `body/base/strong` 16/24 term (700), 8px to description, 20px between groups (Medium) | Increase gaps |
| **Sizes** | One size | X-small / Small / Medium (Medium 18/28 text; size words follow the type scale: Medium = base, Small = sm, X-small = xs) | Add size options |
