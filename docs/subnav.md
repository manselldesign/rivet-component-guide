# Subnav

## What it is
A row of links that moves readers between the pages in one section of a site, with the current page underlined.

- A school's About, Faculty, Programs and Contact pages
- An office's service pages
- A program's overview, courses and careers pages
- A research center's sections

## When to use it
- A section with a handful of related pages, like a school's About, Faculty, Programs and Contact pages
- Below a section header so readers can jump between pages without going back to the main menu
- When every page in the section is equally important

## When not to use it
- The whole site. Use the header instead
- Deep sections with many levels. Use the side navigation instead
- To switch views of the same content on one page. Use tabs instead
- Steps in a process. Use steps instead

## Types

### State
- **Default:** A link at rest
- **Hover:** The thick line grows up out of the row line and the link text (and icon) turn the accent color when a reader points at it. Desktop only. The selected link doesn't change on hover
- **Selected:** The current page. Shows a thick line under the link and stronger, accent-colored text. Mark only one link
- **Focus:** A 2px dark ring just inside the link's edge when a keyboard user tabs to it. On the selected link it sits over the thick line

## Optional parts
- **Icon:** A small icon before each link name, only when it helps readers recognize the pages, like Profile, Notifications and Settings in an app. Use one on every link or none

## Writing tips
- **Link names:** One or two words, like "Faculty" or "Apply"
- **Wording:** Match the page titles they lead to
- **Order:** Most visited pages first. Some links scroll out of view on phones
- **Length:** Keep the list short. More than about eight links gets hard to scan

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** The current item is marked by more than color
- **Developer:** It is a `nav` with a label, and the current item uses `aria-current="page"`
- **Developer:** On phones, every item can still be reached with the keyboard
- **Developer:** Every link has a visible focus ring

---

## Developer spec checklist

Shared rules: a 1px `border/default` line runs under the whole row and stays visible on hover. It starts flush with the content on the left and runs past the page padding to the right edge of the screen (only the right end scales infinitely). Each link hugs its text, so its width comes from the label plus padding. When the links don't fit, the row scrolls sideways (no visible scrollbar) all the way to the screen edge, with the last links fading out at the right edge while there's more to see.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Link height | `spacing/48` (48px) | `spacing/32` (32px) |
| Link padding | `spacing/24` (24px) left and right | `spacing/16` (16px) left and right |
| Icon (optional) | 16px Rivet icon before the label, `spacing/8` (8px) gap, `icon-color/strong`; `icon-color/accent` when selected or hovered. On every link or none | Same |
| Link text | `action/sm/regular` (14 / 20px, weight 350, width 110% `font/width/semi-expanded`), `text/strong`, centered | Same |
| Selected text | `action/sm/strong` (14 / 20px, weight 600, width 110% `font/width/semi-expanded`), `text/accent` | Same |
| Selected line | 4px `border/accent` at the bottom of the link, inside its height | Same |
| Row line | 1px `border/default` under the whole row, under the selected line; runs past the page padding to the right edge of the screen | Same |
| Hover | On links that aren't selected: the 4px `border/accent` line grows up from the bottom edge (200ms ease-out) and the text and icon turn `text/accent` / `icon-color/accent`; no fill. With reduced motion it changes instantly | None |
| Scroll fade | When the row scrolls and there's more to the right, the last 64px (`spacing/64`) of the links fade out to the page (a mask, no shadow color), easing in and out over 200ms; hidden when the links fit | Same |
| Focus | 2px `focus/ring-color` ring (`focus/ring-width`), drawn inside the link's edge (offset −2px: minus `focus/ring-width`), so it never covers the next link; on the selected link it sits over the selected line | Same |
| Markup | `nav` with an `aria-label`, a `ul` of links, `aria-current="page"` on the current link; icons are decorative (`aria-hidden="true"`) | Same |

### Desktop and mobile
- **Desktop:** Links sit side by side, each as wide as its text
- **Mobile:** Links keep their natural width and the row scrolls sideways, so readers can swipe to see more

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/subnav) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Item size** | 52px tall, 16px padding all round, plus 4px list padding | 48px tall, 24px sides (`spacing/24`), no list padding | Change padding |
| **Selected item** | 14/20, weight 600, #990000, 4px #990000 bar at the bottom | `action/sm/strong` 14/20 crimson with a 4px crimson bar at the bottom (`border/accent`) | None (matches) |
