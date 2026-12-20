# Series nav

## What it is
A pair of links at the end of a page that lead to the previous or next page in a series, each showing the direction and the page title.

- Chapters of an online orientation guide
- A multi-part news story
- Lessons in a training course
- Steps in a how-to guide that spans pages

## When to use it
- On pages that belong to an ordered set, like the chapters of an online orientation guide
- A news story told in several parts
- At the bottom of the page, after the main content

## When not to use it
- To move through search results or a long list. Use pagination instead
- To suggest related pages, like other stories from the same department. Use cards instead
- As the main way around a site. Use the header or breadcrumbs instead
- Steps in a form. Use the form's own buttons instead

## Types

### State
- **Default:** The link at rest
- **Hover:** The background turns light cream when a reader points at a link, the same as pagination. The border stays
- **Focus:** A dark red ring outlines the link when a keyboard user tabs to it

### Optional parts
- **Previous and Next links:** Show only Next on the first page of a series and only Previous on the last. The remaining link stretches to fill the space

## Writing tips
- **Titles:** The real page title, so readers know where they'll land, like "Part 2: Finding your advisor"
- **Length:** Three lines or less. Longer titles get cut off
- **Labels:** Keep "Previous" and "Next", so readers recognize them across the site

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
- **Focus:** 2px `border/accent-strong` ring 2px outside (`focus-ring-offset`)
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

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/series-nav) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **"Previous / Next" label** | Mono 14/16, weight 350, caps, 1.68px tracking | `tag/md/strong` mono 14/20, weight 600, 0.5px tracking, `text/accent` | Line height 20, weight 600, tracking 0.5px |
| **Title** | 20/24, 600, 125%, #343c42 | `action/xl/strong-fixed` 20/24, 600, 110%, `text/default` | Width 125%->110% |
| **Label to title** | 8px | 12px desktop (`spacing/12`), 8px mobile | 12px on desktop |
| **Padding** | 24px all sides | 24px top/bottom, 32px sides desktop (`spacing/responsive/xs`), 24px mobile | Wider sides on desktop |
| **Arrow** | 16px arrow in the label row | 12px arrows (rvt-arrow-left-12 / right-12) | Use 12px arrows |

Already matching: two cells with shared 1px #edddc4 borders, white background, stacked on mobile.
