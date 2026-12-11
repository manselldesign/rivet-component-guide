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
- **Selected:** The page the reader is on. It's bold, red and underlined so readers can see where they are
- **Hover:** The title turns red and underlines when a reader points at it, and the arrow turns red. A selected item stays as it is
- **Focus:** The title turns dark red and underlines, with a dark red ring around the item for keyboard users

### Optional parts
- **Arrow:** Show it only on items that open more pages. Leave it off for items that go straight to a page

## Writing tips
- **Titles:** Match the pages they lead to
- **Length:** Short, ideally one line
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

Shared rules: The menu is 280px wide with a `background/default` fill and a 1px `border/default` line on its right edge, inside the 280px. It has `spacing/20` padding on top (20px) and `spacing/24` on the sides and bottom (24px), plus the 1px line on the right. Every text style here uses width 110% (`--rvt-font-width-semi-expanded`). Underlines are 1px, at the font's own position. Sizes don't change on Mobile.

| Element | Spec |
| --- | --- |
| Back link | 24px tall. 12px `rvt-arrow-left` in `icon/default`, `spacing/4` (4px) to the label. Label `action/sm/strong` (14 / 20px, weight 600, width 110%), `text/default`. Hover and focus: label and arrow `text/brand-strong`, no underline |
| Section title | `spacing/responsive/sm` (36px) below the back link. `body/sm/strong` (16 / 24px, weight 600, width 110%), `text/strong`. `spacing/12` (12px) to a 1px `border/default` line, drawn inside (36px tall) |
| Item | `spacing/12` (12px) top and bottom, no side padding, then a 1px `border/default` line under every item, including the last, so each one-line item takes 45px. Items sit right under the title line |
| Item to arrow | `spacing/8` (8px) |
| Arrow (optional) | 12px `rvt-chevron-right` in `icon/default`, centered on the title's first line |

| Element | Default | Hover | Selected | Selected hover | Focus |
| --- | --- | --- | --- | --- | --- |
| Title | `action/sm/regular` (14 / 20px, weight 350, width 110%), `text/default` | `action/sm/regular`, `text/accent`, underline | `action/sm/strong` (14 / 20px, weight 600, width 110%), `text/accent`, underline | Same as Selected | `text/brand-strong`, underline (bold if selected) |
| Arrow | `icon/default` | `icon/accent` | `icon/accent` | `icon/accent` | `icon/accent` |
| Ring | None | None | None | None | 2px `border/accent-strong`, `spacing/2` (2px) outside the item |

Changes are instant, with no transition. The page the reader is on uses `aria-current="page"`. Items that open more pages are buttons; after opening one, or going back, focus moves to the new section title.

In a page layout, the menu's top space and the space from the back link to the title are both `spacing/responsive/sm` (36px), so the title lines up with the hero's breadcrumbs.
