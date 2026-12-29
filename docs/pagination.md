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
- **First and Last:** Icon-only buttons that jump to the start or end of the results
- **Back and Forward:** Move one page at a time
- **Ellipsis:** Shows that pages are skipped between numbers

## Writing tips
- **Page numbers:** Show the current page and a few on each side, not every number
- **Result count:** Show it above the list, like "Showing 1–10 of 85 events"
- **Current page:** Keep it visible, so readers know where they are
- **Arrows:** Add screen reader labels, like "Next page", "First page" and "Last page, page 12"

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

Disabled: none. Leave out what can't be used: page 1 has no First or Back, the last page has no Forward or Last.

**Shared rules**

- **Items:** square corners, 1px `component/button/form-border` (the Normal button's outline: dark on Light, light on Dark and Crimson) border, side by side in one row
- **Arrows and ellipsis:** `icon-color/strong`
- **Ellipsis:** not a link: no fill, no border, just the dots. It shows only on a side where pages are skipped
- **First and last page:** the first page leaves out First and Back, since there is nothing before it. The last page leaves out Forward and Last
- **Screen readers:** First and Last are icon-only, so their links carry the names "First page" and "Last page, page N"
- **Current page tokens:** `component/pagination/background-selected` = `background/brand` in every theme (crimson on Light, cream on Dark and Crimson). `text-selected`, `icon-selected` and `border-selected` switch per theme. The border is drawn inside, so the current page stays 32px like the others

| State | Fill | Border | Text and icons |
| --- | --- | --- | --- |
| **Hover** | `background/tint` | No change | No change |
| **Focus** | No change | Adds a 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the item (`focus/ring-offset`) | No change |
| **Current page, Light** | `background/brand` | 1px, crimson (matches the fill) | `text/inverse` |
| **Current page, Dark and Crimson** | `background/brand` (cream) | 1px `component/button/form-border` (cream, matches the fill) | `component/tabs/text-selected` (dark) |

| Element | Desktop | Mobile |
| --- | --- | --- |
| Item order | First, Back, Ellipsis, page numbers, Ellipsis, Forward, Last. At most 3 page numbers: the current page and one on each side. Each Ellipsis shows only on a side where pages are skipped. On the first page, leave out First and Back; on the last page, leave out Forward and Last | Same |
| Item size | 32 × 32px for every item. First and Last are icon-only squares, with no text | Same |
| Gap between items | `spacing/4` (4px) | Same |
| Item border | 1px `component/button/form-border` (the Normal button's outline: dark on Light, light on Dark and Crimson), inside the 32px box. The Ellipsis has none, and the current page uses `component/pagination/border-selected` | Same |
| Icons | `size/icon/md` (16px): `rvt-chevrons-left`, `rvt-chevron-left`, `rvt-ellipsis`, `rvt-chevron-right`, `rvt-chevrons-right` | `size/icon/sm` (12px): the `-12` versions |
| Page number text | `action/sm/strong` (14 / 20px, weight 600, width 110% `font/width/semi-expanded`), `text/default` | Same |
| Hover | `background/tint` fill, 150ms ease-out; the border stays | Same |
| Reduced motion | Hover and focus changes happen instantly. See [Motion](#motion) in Foundations. | Same |
| Current page | A solid fill, the same look as the current step and the selected tab. `background/brand` fill in every theme. Light: crimson fill, `text/inverse` text, `border/brand-contrast` line. Dark and Crimson: cream fill, `component/tabs/text-selected` text, `component/button/form-border` line. The 1px line sits inside the item, so it is 32 x 32 like every other item. `aria-current="page"`. Against the section: 8.9:1 Light, 14.4:1 Dark, 8.3:1 Crimson | Same |
| Focus | 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the item (`focus/ring-offset`) | Same |
| Ellipsis | No fill, no border; dots in `icon-color/strong`, in a 32 x 32 box with no gap on either side (it sits right against its neighbors). Shows only on a side where pages are skipped (none on page 1 of 3). Not a link, so it has no hover, focus or current-page state; screen readers hear "More pages" | Same |

### Desktop and mobile
- **Desktop:** Use it on larger screens
- **Mobile:** Use it on phones. Same 32px items and 14px text, with smaller icons

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/pagination) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Item size** | 40px tall | 32x32 (number items) | Smaller items |
| **Label type** | 16/24, 600 | `action/sm/strong` 14/20 | Smaller labels |
| **First / Last** | Icon plus "First" / "Last" text, 11px + 1px border sides | Icon-only 32 × 32 squares (16px `rvt-chevrons-left` / `-right`, 12px on Mobile), no text; names kept for screen readers | Drop the text and make them squares |
| **Mobile** | Same as desktop | Same 32x32 squares with 12px chevrons | Add mobile icon size |
