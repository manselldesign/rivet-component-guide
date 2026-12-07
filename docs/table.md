# Table

## What it is
A grid of rows and columns that lets readers compare facts side by side, like tuition by program or office hours by department. Each row is one item and each column is one detail about it.

- Tuition by program
- Office hours by department
- Degree comparisons, like credit hours and format
- Records to review in a staff tool

## When to use it
- Use it when readers need to compare the same details across several items, like credit hours, format and start date for each degree
- Use it in staff tools where people review and act on records, like a list of applications to approve

## When not to use it
- Don't use it for page layout or to line up text and images. Use cards or a grid instead
- Don't use it for one item's details. Use a list instead
- Don't use it for content readers read top to bottom, like steps or a news story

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
- **Default:** Use it for plain text data on public pages, like a fee schedule
- **App:** Use it in staff tools. Rows can hold a checkbox, a person with their photo, a status badge and action icons like edit and delete

### Size
- **Default:** Use it for most tables. Rows have room to breathe
- **Compact:** Use it for long tables in staff tools, where seeing more rows at once matters more than space

### Striped
- **Striped:** Use it for wide or long tables so readers can follow a row across. Every other row gets a light tint
- **Not striped:** Use it for short tables with only a few rows

## Writing tips
- Write short column headers that name the detail, like "Start date", not "When does it start?"
- Put the item's name in the first column, like the program or the person
- Keep each cell short. Link to a full page instead of writing a paragraph
- Use the same format down a column, like "Aug. 24, 2026" for every date
- Give action icons a text label for screen readers, like "Edit application"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson, striped rows too
- **Design:** Status badges use words, not only a color
- **Content:** Column headers are short and name the detail
- **Developer:** Screen readers hear the column and row header with each cell
- **Developer:** Readers can scroll sideways with only a keyboard
- **Developer:** Action icons have a text label for screen readers

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), the scroll fade at the right edge appears and disappears instantly, with no transition.

Shared rules: every table color follows the theme of the section it sits in (header row, rows and striped rows are all theme tokens), so there is no color choice. Header and body cells in a column share the same left and right padding so text lines up. 1px `border/default` around the table and between rows, square corners. Header row uses `component/table-header/background` with `component/table-header/text`. Body rows use `background/default`; striped rows alternate with `background/tint`. Rows have `spacing/8` (8px) padding left and right; in a `<table>` add it to the first and last cell's own padding. On Mobile the table is `width: 100%` and scrolls sideways only when its columns overflow, and down inside itself only when it's taller than 80% of the screen; never add scrolling when everything fits. The table cell is the hidden `_rvt-table-cell` component.

| Element | Desktop Default | Mobile Default | Compact (both devices) |
| --- | --- | --- | --- |
| Header cell padding | `spacing/16` (16px) top and bottom, `spacing/20` (20px) left and right | `spacing/16` (16px) top and bottom, `spacing/20` (20px) left and right | `spacing/8` (8px) top and bottom, `spacing/12` (12px) left and right |
| Header label | `tag/md/regular` (14 / 20px) | `tag/md/regular` (14 / 20px) | `tag/sm/regular` (12 / 16px) |
| Body cell padding | `spacing/24` (24px) top and bottom, `spacing/20` (20px) left and right | `spacing/20` (20px) top and bottom, `spacing/20` (20px) left and right | `spacing/8` (8px) top and bottom, `spacing/12` (12px) left and right |
| Gap inside a cell | `spacing/12` (12px) | `spacing/12` (12px) | `spacing/12` (12px) |
| Main item text (first column) | `body/sm/strong` (16 / 24px), `text/strong` | `body/xs/strong` (14 / 20px), `text/strong` | `body/xs/strong` (14 / 20px), `text/strong` |
| Default text (Default and App) | `body/sm/regular` (16 / 24px), `text/default` | `body/xs/regular` (14 / 20px), `text/default` | `body/xs/regular` (14 / 20px), `text/default` |

Scrolling, the sticky header row and the sticky first column (Desktop and Mobile):

| Element | Spec |
| --- | --- |
| Table width | Fills its column (`width: 100%`); columns size to their content |
| Column minimum width | Mobile: 180px for every column after the first |
| First column | Stays in place while the rest scrolls sideways (`position: sticky; left: 0`) on every screen size. Mobile: fixed 140px wide |
| First column divider | 1px `border/default` on its right edge, body rows only. Mobile: always. Desktop: only once the columns have scrolled, so a table that fits keeps its normal look. The header cell has no divider, so the header reads as one solid bar |
| Header fill | `component/table-header/background` fills every header cell edge to edge, including the sticky one, at every scroll position. Use separate cell borders (`border-collapse: separate; border-spacing: 0`) with row lines on the cells, not collapsed borders, so the sticky column has no gaps or flicker |
| Header row | Stays at the top while the rows scroll (`position: sticky; top: 0` on every header cell). Sticky only works inside the element that scrolls, so on every screen size the wrapper scrolls in both directions (`overflow: auto`) with `max-height: 80svh` (`80vh` fallback); shorter tables never scroll down inside it |
| App type | The checkbox column (`left: 0`) and the first column (`left` = checkbox column width: 48px Default, 40px Compact) both stay in place; the first column carries the divider |
| Layering | Sticky body cells (`z-index: 1`) above scrolling cells; sticky header cells (`2`) above body cells; header cells of the sticky columns (`3`) above all cells |
| Scroll only when needed | `overflow-x: auto` on the table's wrapper, which also needs to be keyboard-focusable and named for screen readers |
| Scroll fade | While there's more to the right, the last 64px (`spacing/64`) of the wrapper fades out to the page: a `mask-image` gradient on the wrapper, so there is no shadow color and it looks the same in every theme. Eases in and out over 0.2s, goes away at the end of the scroll and never shows when the table fits. No transition for readers who turn off motion |

App type parts (same on every size and device unless noted). Default text follows the main table above:

| Element | Spec |
| --- | --- |
| Checkbox | 20 × 20px box, no right padding on its cell (the next cell's padding is the gap); header checkbox border `component/table-header/border`, body `border/strong`. Header checkbox checks or clears every row; when only some rows are checked it shows a dash (indeterminate). Checked header checkbox: `component/table-header/border` fill with a `component/table-header/background` check |
| Column widths (Desktop, Default and Compact) | Title 200px, Owner 400px, Subscribers 200px, Status 250px, Actions fills the rest (shares of the full table). The checkbox column only takes the box's own width plus the row and cell padding on its left |
| Cell alignment | Every cell is centred vertically |
| User cell padding (Mobile Default) | `spacing/16` (16px) top and bottom, `spacing/20` (20px) left and right |
| User avatar | 32 × 32px, `spacing/8` (8px) gap to the name |
| User name and email | Desktop Default `body/sm/regular` (16 / 24px); Mobile and Compact `body/xs/regular` (14 / 20px); `text/default`; email can be turned off |
| Status | `rvt-badge` (Default, Strong) |
| Action icons | 16px `rvt-pencil`, `rvt-trash`, ellipsis, `icon/strong`, `spacing/12` (12px) apart. Each is a button with a text label for screen readers, like "Edit Admit News"; focus is a 2px `border/accent-strong` ring |
| Arrow icon | 16px, `icon/strong` |

### Desktop and mobile
- **Long tables (every screen size):** A table taller than about 80% of the screen scrolls inside its own box, and the header row stays at the top so readers always know which column they're in. A table wider than its space scrolls sideways with the first column (and on the App type, the checkbox) staying in place. Tables that fit never scroll and look the same as before
- **Mobile:** On phones the table fills the screen width. It only scrolls sideways when the columns can't fit, so keep tables to the columns readers need
  - When it does scroll, the first column stays in place so readers can always see which row they're on. That's another reason to put the item's name in the first column
  - The header row stays at the top while readers scroll down a long table, so they can always see which column they're in. On the App type the checkbox stays in place with the first column
  - The header color always fills every header cell, including the first one, while the table scrolls
  - The right edge softly fades out to show there's more to see. The fade goes away once readers reach the last column, and never shows when the table fits

