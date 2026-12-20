# Pagination

## What it is
A row of page numbers and arrows that splits a long list into pages, so readers see where they are and jump to another page.

- News archives
- Event listings
- Search results
- Course or people directories

## When to use it
- When a list is too long for one page, like news archives or event listings
- Search results, like a course or people directory
- When readers may want to return to a specific page

## When not to use it
- Fewer than about 10 items. Show them all on one page
- To move through steps in a form. Use Back and Next buttons instead
- Inside small spaces like cards or sidebars

## Types

### Item types
- **Page number:** Links to that page. The current page is filled in red
- **First and Last:** Jump to the start or end of the results
- **Back and Forward:** Move one page at a time
- **Ellipsis:** Shows that pages are skipped between numbers

## Writing tips
- **First and Last:** Keep these labels. They're short and clear
- **Page numbers:** Show the current page and a few on each side, not every number
- **Result count:** Show it above the list, like "Showing 1–10 of 85 events"
- **Current page:** Keep it visible, so readers know where they are
- **Arrows:** Add screen reader labels, like "Next page"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** The current page stands out without relying on color
- **Design:** Buttons are large enough to tap on a phone
- **Content:** Readers see how many results there are
- **Developer:** Arrow buttons have a label for screen readers, like "Next page"
- **Developer:** Screen readers hear which page is current
- **Developer:** Pages can be reached with a keyboard alone

---

## Developer spec checklist

Shared rules: items have square corners and a 1px `border/default` border. Items sit side by side in one row. Hover adds a `background/tint` fill. Focus adds a 2px `border/accent-strong` ring, 2px outside the item. The current page keeps its 1px border inside the item, (token `component/pagination/border-selected` = `border/brand-contrast`: crimson on Light, matching the fill; white on Dark and Crimson), so it is the same 32px size as the others; on Light it uses a `background/brand` fill and `text/inverse` text, on Dark and Crimson a `background/tint` fill and `text/strong` text (tokens `component/pagination/background-selected`, `text-selected` and `icon-selected` switch per theme). Arrows and the ellipsis use `icon/strong`. The ellipsis is not a link: no fill and no border, just the dots, and it shows only on a side where pages are skipped. On the first page, First and Back are left out, since there is nothing before it; on the last page, Forward and Last are left out.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Item order | First, Back, Ellipsis, page numbers, Ellipsis, Forward, Last. At most 3 page numbers: the current page and one on each side. Each Ellipsis shows only on a side where pages are skipped. On the first page, leave out First and Back; on the last page, leave out Forward and Last | Same |
| Item size | 32 × 32px; First and Last are 32px tall and as wide as their content | 32 × 32px for every item; First and Last are icon-only |
| Gap between items | `spacing/4` (4px) | Same |
| First and Last padding | `spacing/16` (16px), left and right | None (icon centered in the 32px square) |
| Icons | 16px (`rvt-chevrons-left`, `rvt-chevron-left`, `rvt-ellipsis` and right-facing pairs) | 12px (the `-12` versions) |
| Gap, icon to text in First and Last | `spacing/4` (4px) | No text |
| First and Last text | `action/sm/strong` (14 / 20px, weight 600, width 110% `font/width/semi-expanded`), `text/strong` | Hidden; the links keep their names "First page" and "Last page, page N" for screen readers |
| Page number text | `action/sm/strong` (14 / 20px, weight 600, width 110% `font/width/semi-expanded`), `text/default` | Same |
| Hover | `background/tint` fill, 150ms ease-out; the border stays | Same |
| Current page | 1px border inside the item (`component/pagination/border-selected` = `border/brand-contrast`: crimson on Light, white on Dark and Crimson), so it is 32 x 32 like every other item, `aria-current="page"`. Light: `background/brand` fill, `text/inverse` text. Dark and Crimson: `background/tint` fill, `text/strong` text; the line is what marks it, since the fill is close to the section color | Same |
| Focus | 2px `border/accent-strong` ring, 2px outside the item | Same |
| Ellipsis | No fill, no border; dots in `icon/strong`, in a 32 x 32 box with no gap on either side (it sits right against its neighbors). Shows only on a side where pages are skipped (none on page 1 of 3). Not a link; screen readers hear "More pages" | Same |

### Desktop and mobile
- **Desktop:** Use it on larger screens
- **Mobile:** Use it on phones. Same 32px items and 14px text, with smaller icons; First and Last show only their icons so the row fits on one line

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/pagination) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Item size** | 40px tall | 32x32 (number items) | Smaller items |
| **Label type** | 16/24, 600 | `action/sm/strong` 14/20 | Smaller labels |
| **First / Last padding** | 11px + 1px border | 16px sides (`spacing/16`), 4px icon gap | Wider padding |
| **Mobile** | Same as desktop | First/Last/Back/Forward become 32x32 icon-only buttons with 12px chevrons | Add mobile layout |

Already matching: 1px #edddc4 borders, crimson selected page, 16px chevrons on desktop.
