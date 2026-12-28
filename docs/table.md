# Table

## What it is
A grid of rows and columns that lets readers compare facts side by side, like tuition by program. Each row is one item and each column is one detail.

- Tuition by program
- Office hours by department
- Degree comparisons, like credit hours and format
- Records to review in a staff tool

## When to use it
- When readers need to compare the same details across several items, like credit hours, format and start date for each degree
- In staff tools where people review and act on records, like a list of applications to approve

## When not to use it
- Page layout or to line up text and images. Use cards or a grid instead
- One item's details. Use a list instead
- Content readers read top to bottom, like steps or a news story

## Default or App?
**Will readers act on the rows, or only read them?**

| Behind the table | Examples | Use |
| --- | --- | --- |
| Facts readers compare on a public page | Tuition by program, credit hours by degree | Default |
| A schedule or list readers look up | Office hours by department, orientation dates | Default |
| Plain text in every cell, no actions | A fee schedule, residence hall rates | Default |
| Records staff review and approve | Applications to review, transcript requests | App |
| Items staff edit, delete or select in bulk | Newsletters the office sends, event sign-up lists | App |
| Rows that need a person, a status or icons | Advisor assignments with a status for each student | App |

## Types

### Type
- **Default:** Plain text data on public pages, like a fee schedule
- **App:** In staff tools. Rows can hold a checkbox, a person with their photo, a status badge and action icons like edit and delete

### Spacing
- **Normal:** Most tables. Rows have room to breathe
- **Compact:** Long tables in staff tools, where seeing more rows at once matters more than space

### Striped
- **Striped:** Wide or long tables so readers can follow a row across. Every other row gets a light tint
- **Not striped:** Short tables with only a few rows

## Writing tips
- **Column headers:** Short, naming the detail: "Start date", not "When does it start?"
- **First column:** The item's name, like the program or the person
- **Cells:** Short. Link to a full page instead of writing a paragraph
- **Format:** The same down a column, like "Aug. 24, 2026" for every date
- **Action icons:** Add a screen reader label, like "Edit application"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson, striped rows too
- **Design:** Status badges use words, not only a color
- **Content:** Column headers are short and name the detail
- **Developer:** Screen readers hear the column and row header with each cell
- **Developer:** Sideways scrolling works with a keyboard alone
- **Developer:** Action icons have a text label for screen readers
- **Developer:** Each action icon has a 24 × 24px tap area, even though the icon is 16px

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), the scroll fade at the right edge appears and disappears instantly, with no transition.

Disabled: none for rows, cells and action icons: leave out an action the person can't take. If a row can't be selected, leave its checkbox out. Row checkboxes keep their own Checkbox hover and focus looks (see [States](#states) in Foundations).

Empty and loading, for tables filled by data: the header row always stays. Zero rows: an [Empty state](#empty-state) under the header, across all columns, with a next step like "Clear filters". Loading: a Large [Loading indicator](#loading-indicator) (48px), centered where the rows go.

**Shared rules**

- **Colors:** all theme tokens, following the section's theme (no color choice). Header row `component/table-header/background` with `component/table-header/text`. Body `background/default`; striped rows alternate with `background/tint`
- **Borders:** 1px `border/default` around the table and between rows, square corners
- **Padding:** header and body cells in a column share left and right padding. Rows have `spacing/8` left and right; in a `<table>` add it to the first and last cells
- **Mobile:** `width: 100%`. Scrolls sideways only when the columns overflow. Only the first column is sticky
- **Cell:** the hidden `_rvt-table-cell` component

| Element | Desktop Normal | Mobile Normal | Compact (both devices) |
| --- | --- | --- | --- |
| Header cell padding | `spacing/16` (16px) top and bottom, `spacing/20` (20px) left and right | `spacing/16` (16px) top and bottom, `spacing/20` (20px) left and right | `spacing/8` (8px) top and bottom, `spacing/12` (12px) left and right |
| Header label | `tag/md/regular` (14 / 20px) | `tag/md/regular` (14 / 20px) | `tag/md/regular` (14 / 20px) |
| Body cell padding | `spacing/24` (24px) top and bottom, `spacing/20` (20px) left and right | `spacing/20` (20px) top and bottom, `spacing/20` (20px) left and right | `spacing/8` (8px) top and bottom, `spacing/12` (12px) left and right |
| Gap inside a cell | `spacing/12` (12px) | `spacing/12` (12px) | `spacing/12` (12px) |
| Main item text (first column) | `body/sm/strong` (16 / 24px), `text/strong` | `body/xs/strong` (14 / 20px), `text/strong` | `body/xs/strong` (14 / 20px), `text/strong` |
| Default text (Default and App) | `body/sm/regular` (16 / 24px), `text/default` | `body/xs/regular` (14 / 20px), `text/default` | `body/xs/regular` (14 / 20px), `text/default` |

Mobile scrolling and the sticky first column:

| Element | Mobile spec |
| --- | --- |
| Table width | Fills the screen (`width: 100%`); columns size to their content |
| Column minimum width | 180px for every column after the first |
| First column | Fixed 140px; stays in place while the rest scrolls (`position: sticky; left: 0`) |
| First column divider | 1px `border/default` on its right edge, body rows only. The header cell has no divider, so the header reads as one solid bar |
| Header fill | `component/table-header/background` fills every header cell edge to edge, including the sticky one, at every scroll position. Use separate cell borders (`border-collapse: separate; border-spacing: 0`) with row lines on the cells, not collapsed borders, so the sticky column has no gaps or flicker |
| Header row | Scrolls with the table; only the first column is sticky |
| App type | The checkbox column (`left: 0`) and the first column (`left` = checkbox column width: 48px Normal, 40px Compact) both stay in place; the first column carries the divider |
| Layering | Sticky body cells (`z-index: 1`) above scrolling cells; sticky header cells (`2`) above body cells; header cells of the sticky columns (`3`) above all cells. The table keeps these to itself (`isolation: isolate`), so they never cover the header or a menu. See [Layering](#layering) in Foundations. |
| Scroll only when needed | `overflow-x: auto` on the table's wrapper, which also needs to be keyboard-focusable and named for screen readers |
| Scroll fade | While there's more to the right, the last 64px (`spacing/64`) of the wrapper fades out to the page: a `mask-image` gradient on the wrapper, so there is no shadow color and it looks the same in every theme. Eases in and out over 0.2s, goes away at the end of the scroll and never shows when the table fits. No transition for readers who turn off motion |

App type parts (same on every size and device unless noted). Default text follows the main table above:

| Element | Spec |
| --- | --- |
| Checkbox | 20 × 20px box, centered vertically in its row, no right padding on its cell (the next cell's padding is the gap); border `border/strong`. Each row's checkbox works on its own; there is no select-all. The header cell above the checkboxes is empty, with a screen-reader-only label "Select" so the column still has a name |
| Column widths (Desktop, Normal and Compact) | Title 200px, Owner 400px, Subscribers 200px, Status 250px, Actions fills the rest (shares of the full table). The checkbox column only takes the box's own width plus the row and cell padding on its left |
| Cell alignment | Every cell is centred vertically |
| User cell padding (Mobile Normal) | `spacing/16` (16px) top and bottom, `spacing/20` (20px) left and right |
| User avatar | Normal 40 × 40px, Compact 32 × 32px; `spacing/8` (8px) gap to the name |
| User name and email | Desktop Normal `body/sm/regular` (16 / 24px); Mobile and Compact `body/xs/regular` (14 / 20px); `text/default`; email can be turned off |
| Status | `rvt-badge` (Normal, Strong) |
| Action icons | 16px `rvt-pencil`, `rvt-trash`, ellipsis, `icon-color/strong`, `spacing/12` (12px) apart. Each is a button with a text label for screen readers, like "Edit Admit News"; focus is a 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside (`focus/ring-offset`) |
| Action icon tap area | Each button's tap area is 24 × 24px: the 16px icon plus `spacing/4` (4px) on every side, invisible (for example an empty `::before` with `inset: -4px`), so it meets the 24px minimum target size (WCAG 2.5.8) without changing the look. The 12px gap keeps neighbouring tap areas 4px apart. The focus ring stays around the 16px icon |
| Arrow icon | 16px, `icon-color/strong` |

### Desktop and mobile
- **Mobile:** On phones the table fills the screen width. It only scrolls sideways when the columns can't fit, so keep tables to the columns readers need
  - When it does scroll, the first column stays in place so readers can always see which row they're on. That's another reason to put the item's name in the first column
  - On the App type the checkbox stays in place with the first column
  - The header color always fills every header cell, including the first one, while the table scrolls
  - The right edge softly fades out to show there's more to see. The fade goes away once readers reach the last column, and never shows when the table fits

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/table) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Header row** | Beige (#faf6ef) fill, sans 14/20 600 dark text | Crimson fill (`component/table-header/background`), white `tag/md/regular` mono 14/20, 0.5px tracking | Make the header crimson with mono labels |
| **Header cell padding** | 16px top/bottom, 24px sides | 16px top/bottom, 20px sides (`spacing/20`); 40px tall on mobile | Sides 24->20 |
| **Row edges** | Cells touch the table border | 8px inset at each end of a row (`spacing/8`) | Add the row inset |
| **Column dividers** | 1px vertical lines between cells | Horizontal row lines only | Remove the vertical lines |
| **Cell types** | Text and links | Also checkbox, arrow, user, status and icon cells; App type with 96px rows | Add cell types as needed |
