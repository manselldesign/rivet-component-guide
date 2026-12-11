# Sidenav – Drilldown

## What it is
A side menu that shows the pages in one section of a site, one level at a time, with a back link to the parent section.

- Admissions sites with many sections
- Large school or college sites
- Policy libraries
- Help centers with nested topics

## When to use it
- On sites with several levels of pages, like an admissions site with sections for applying, visiting and paying
- Show readers where they are inside a section
- Next to the page content, not in place of it

## When not to use it
- On a small site with only a few pages. Use the header links instead
- Pages that must be read in order. Use series nav instead
- To jump between headings on one long page. Use links to those headings instead

## Types

### Levels
- **One:** Shows one level of pages under a back link. It's the only option for now

### Item state
- **Default:** A page in this section
- **Selected:** The page the reader is on. It's red and underlined so readers can see where they are. It has no arrow
- **Hover:** The title turns red and underlines when a reader points at it, and the arrow turns red. A selected item stays as it is
- **Focus:** The title turns red and underlines, with a red ring around the item for keyboard users

### Optional parts
- **Arrow:** Show it only on items that open more pages. Leave it off for items that go straight to a page

## Writing tips
- **Titles:** Match the pages they lead to
- **Length:** Short, ideally one line
- **Back link:** Long names wrap onto a second line and push the menu down
- **Top:** The section name, like "Visit IU". The back link names the section above it, like "Admissions"
- **Selected:** One item only

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** The current page is marked by more than color
- **Developer:** It is a `nav` with a label, and the current page uses `aria-current="page"`
- **Developer:** The back control is a `button` or link with a clear name, like "Back to Admissions"
- **Developer:** Focus moves to the new list after drilling in or out

---

## Developer spec checklist

Shared rules: The menu is 280px wide with a `background/default` fill and a 1px `border/default` line on its right edge, drawn inside the 280px so it takes no space. It has `spacing/20` padding on top (20px) and `spacing/24` on the sides and bottom (24px), which leaves 232px for content. Every size sits on the 4px grid: lines are drawn inside, never added. Every text style here uses width 110% (`--rvt-font-width-semi-expanded`). Underlines are 1px, at the font's own position. Sizes don't change on Mobile.

| Element | Spec |
| --- | --- |
| Back link | 24px tall on one line: `spacing/2` (2px) above and below a 20px line. A long label wraps and is never cut; each extra line adds 20px (two lines: 44px). The arrow stays on the first line. 12px `rvt-arrow-left` in `icon/strong`, `spacing/8` (8px) to the label. Label `action/sm/strong` (14 / 20px, weight 600, width 110%), `text/strong`. Hover and focus: label and arrow `text/inverse-strong`, no underline |
| Section title | `spacing/20` (20px) below the back link, so it starts 64px from the top. `body/sm/strong` (16 / 24px, weight 600, width 110%), `text/strong`. `spacing/12` (12px) to a 1px `border/default` line, drawn inside (36px tall) |
| Item | `spacing/12` (12px) top and bottom, no left padding, `spacing/4` (4px) on the right when there's no arrow, then a 1px `border/default` line under every item, including the last, drawn inside, so each one-line item takes 44px. Items sit right under the title line |
| Item to arrow | `spacing/8` (8px) |
| Arrow (optional) | 12px `rvt-chevron-right` in `icon/strong`, in a 20px-tall box so it centers on the title's first line. The selected item never has one |

| Element | Default | Hover | Selected | Selected hover | Focus |
| --- | --- | --- | --- | --- | --- |
| Title | `action/sm/regular` (14 / 20px, weight 350, width 110%), `text/strong` | `action/sm/regular`, `text/accent`, underline | `action/sm/regular`, `text/accent`, underline | Same as Selected | `action/sm/regular`, `text/accent`, underline |
| Arrow | `icon/strong` | `icon/accent` | None | None | `icon/accent` |
| Ring | None | None | None | None | 2px `border/accent`, `spacing/2` (2px) outside the item |

Changes are instant, with no transition. The page the reader is on uses `aria-current="page"`. Items that open more pages are buttons; after opening one, or going back, focus moves to the new section title.

In a page layout, the title starts 64px from the top of the menu (20px padding, 24px back link, 20px gap), so it lines up with the hero's breadcrumbs.

**Rule: when the back link wraps.** The menu moves down and the `spacing/20` gap under the back link always stays, so nothing gets cramped. On those pages the title doesn't have to line up with the breadcrumbs.
