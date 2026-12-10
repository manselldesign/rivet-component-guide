# Pagination

## What it is
A row of page numbers and arrows that splits a long list of results into pages. Readers can see where they are and jump to the next page or a specific one.

- News archives
- Event listings
- Search results
- Course or people directories

## When to use it
- Use it when a list is too long for one page, like news archives or event listings
- Use it for search results, like a course or people directory
- Use it when readers may want to return to a specific page

## When not to use it
- Don't use it for fewer than about 10 items. Show them all on one page
- Don't use it to move through steps in a form. Use Back and Next buttons instead
- Don't use it inside small spaces like cards or sidebars

## Types

### Item types
- **Page number:** Links to that page. The current page is filled in red
- **First and Last:** Jump to the start or end of the results
- **Back and Forward:** Move one page at a time
- **Ellipsis:** Shows that pages are skipped between numbers

## Writing tips
- Keep the labels "First" and "Last" so they're short and clear
- Show the current page and a few pages on each side, not every page number
- Show how many results there are above the list, like "Showing 1–10 of 85 events"
- Keep the current page number visible so readers know where they are
- Give the arrow buttons labels like "Next page" for screen readers

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** The current page stands out without relying on color
- **Design:** Buttons are large enough to tap on a phone
- **Content:** Readers see how many results there are
- **Developer:** Arrow buttons have a label for screen readers, like "Next page"
- **Developer:** Screen readers hear which page is current
- **Developer:** Readers can move through pages with only a keyboard

---

## Developer spec checklist

Shared rules: items have square corners and a 1px `border/default` border. Items sit side by side in one row. Hover adds a `background/tint` fill. Focus adds a 2px `border/accent-strong` ring, 2px outside the item. The current page keeps the 1px border inside the item, so it reads the same size as the others: `border/default` on Light (the same pale line as its neighbors, crimson fill inside), `border/accent` on Dark and Crimson (token `component/pagination/border-selected`); on Light it uses a `background/brand` fill and `text/inverse` text, on Dark and Crimson a `background/tint` fill and `text/strong` text (tokens `component/pagination/background-selected`, `text-selected` and `icon-selected` switch per theme). Arrows and the ellipsis use `icon/strong`. The ellipsis is not a link: no fill and no border, just the dots, and it shows only on a side where pages are skipped. On the first page, First and Back stay in place but do nothing (`aria-disabled="true"`, no hover fill); the same goes for Forward and Last on the last page.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Item order | First, Back, Ellipsis, page numbers, Ellipsis, Forward, Last. At most 3 page numbers: the current page and one on each side. Each Ellipsis shows only on a side where pages are skipped | Same |
| Item size | 32 × 32px; First and Last are 32px tall and as wide as their content | Same |
| Gap between items | `spacing/4` (4px) | Same |
| First and Last padding | `spacing/16` (16px), left and right | `spacing/12` (12px), left and right |
| Icons | 16px (`rvt-chevrons-left`, `rvt-chevron-left`, `rvt-ellipsis` and right-facing pairs) | 12px (the `-12` versions) |
| Gap, icon to text in First and Last | `spacing/8` (8px) | `spacing/4` (4px) |
| First and Last text | `action/lg/strong` (16 / 24px, weight 600, width 110% `--rvt-font-width-semi-expanded`), `text/strong` | `action/sm/strong` (14 / 20px, weight 600, width 110% `--rvt-font-width-semi-expanded`), `text/strong` |
| Page number text | `action/lg/strong` (16 / 24px, weight 600, width 110% `--rvt-font-width-semi-expanded`), `text/default` | `action/lg/strong` (16 / 24px, weight 600, width 110% `--rvt-font-width-semi-expanded`), `text/default` |
| Hover | `background/tint` fill, 150ms ease-out; the border stays | Same |
| Current page | 1px border inside the item (`component/pagination/border-selected`: `border/default` on Light, `border/accent` on Dark and Crimson), so it reads 32 x 32 like every other item, `aria-current="page"`. Light: `background/brand` fill, `text/inverse` text. Dark and Crimson: `background/tint` fill, `text/strong` text; the line is what marks it, since the fill is close to the section color | Same |
| Focus | 2px `border/accent-strong` ring, 2px outside the item | Same |
| Ellipsis | No fill, no border; dots in `icon/strong`, in a 32 x 32 box with no gap on either side (it sits right against its neighbors). Shows only on a side where pages are skipped (none on page 1 of 3). Not a link; screen readers hear "More pages" | Same |

### Desktop and mobile
- **Desktop:** Use it on larger screens
- **Mobile:** Use it on phones. Same 32px items, with smaller icons and First and Last text so the row fits

