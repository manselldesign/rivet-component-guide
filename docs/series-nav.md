# Series nav

## What it is
A pair of links at the end of a page that take readers to the previous or next page in a series. Each link shows the direction and the title of the page it leads to.

- Chapters of an online orientation guide
- A multi-part news story
- Lessons in a training course
- Steps in a how-to guide that spans pages

## When to use it
- Use it on pages that belong to an ordered set, like the chapters of an online orientation guide
- Use it for a news story told in several parts
- Place it at the bottom of the page, after the main content

## When not to use it
- Don't use it to move through search results or a long list. Use pagination instead
- Don't use it to suggest related pages, like other stories from the same department. Use cards instead
- Don't use it as the main way around a site. Use the header or breadcrumbs instead
- Don't use it for steps in a form. Use the form's own buttons instead

## Types

### State
- **Default:** The link at rest
- **Hover:** The background turns light cream when a reader points at a link, the same as pagination. The border stays
- **Focus:** A dark red ring outlines the link when a keyboard user tabs to it

### Optional parts
- **Previous and Next links:** Show only Next on the first page of a series and only Previous on the last. The remaining link stretches to fill the space

## Writing tips
- Use the real page title so readers know where they'll land, like "Part 2: Finding your advisor"
- Keep titles to three lines or less. Longer titles get cut off
- Keep the labels "Previous" and "Next" so readers recognize them across the site

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Labels and arrows pass contrast in Light, Dark and Crimson
- **Content:** Each link names the page it goes to, not just "Next"
- **Developer:** It is a `nav` with a label, like "Previous and next"
- **Developer:** The arrows are hidden from screen readers. The words "Previous" and "Next" are read

---

## Developer spec checklist

**Shared rules**

- **Links (`rvt-series-nav__item`):** `background/default`, 1px `border/default` drawn inside, no radius. The two links share one line. If one is hidden, the other fills the width
- **Hover:** fill turns `background/tint`, 150ms ease-out, no underline, border stays (same as pagination)
- **Focus:** 2px `border/accent-strong` ring just outside, no offset
- **Label:** `tag/md/strong` (14 / 20px, weight 600, Roboto Mono, tracking 0.5px `--rvt-font-tracking-sm`), `text/accent`. 12px `icon/accent` arrow, `spacing/8` gap: before Previous, after Next
- **Title:** `action/xl/strong-fixed` (20 / 24px, weight 600, width 110%), `text/default`, left-aligned, 3 lines max, then an ellipsis

| Element | Desktop | Mobile |
| --- | --- | --- |
| Layout | Side by side, equal widths | Stacked, Previous on top |
| Link padding | `spacing/24` top and bottom (24px), `spacing/responsive/xs` left and right (32px) | `spacing/responsive/xs` all sides (24px) |
| Label to title | `spacing/12` (12px) | `spacing/8` (8px) |

### Desktop and mobile
- **Desktop:** Previous and Next sit side by side
- **Mobile:** Previous stacks above Next

