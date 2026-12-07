# Subnav

## What it is
A row of links that moves readers between the pages inside one section of a site. The page they're on is underlined so they always know where they are.

- A school's About, Faculty, Programs and Contact pages
- An office's service pages
- A program's overview, courses and careers pages
- A research center's sections

## When to use it
- Use it for a section with a handful of related pages, like a school's About, Faculty, Programs and Contact pages
- Use it below a section header so readers can jump between pages without going back to the main menu
- Use it when every page in the section is equally important

## When not to use it
- Don't use it for the whole site. Use the header instead
- Don't use it for deep sections with many levels. Use the side navigation instead
- Don't use it to switch views of the same content on one page. Use tabs instead
- Don't use it for steps in a process. Use steps instead

## Types

### State
- **Default:** A link at rest
- **Hover:** The thick line grows up out of the row line and the link text (and icon) turn the accent color when a reader points at it. Desktop only
- **Selected:** The current page. Shows a thick line under the link and stronger, accent-colored text. Mark only one link
- **Focus:** A 2px dark outline around the link when a keyboard user tabs to it. On the selected link it wraps the thick line too

## Optional parts
- **Icon:** Add a small icon before each link name only when it helps readers recognize the pages at a glance, like Profile, Notifications and Settings in an app. Use an icon on every link or none, never a mix

## Writing tips
- Keep link names to one or two words, like "Faculty" or "Apply"
- Use the same words as the page titles they lead to
- Put the most visited pages first, since some links scroll out of view on phones
- Keep the list short. More than about eight links gets hard to scan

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
| Icon (optional) | 16px Rivet icon before the label, `spacing/8` (8px) gap, `icon/strong`; `icon/accent` when selected or hovered. On every link or none | Same |
| Link text | `action/sm/regular` (14 / 20px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/strong`, centered | Same |
| Selected text | `action/sm/strong` (14 / 20px, weight 600, width 110% `--rvt-font-width-semi-expanded`), `text/accent` | Same |
| Selected line | 4px `border/accent` at the bottom of the link, inside its height | Same |
| Row line | 1px `border/default` under the whole row, under the selected line; runs past the page padding to the right edge of the screen | Same |
| Hover | On links that aren't selected: the 4px `border/accent` line grows up from the bottom edge (200ms ease-out) and the text and icon turn `text/accent` / `icon/accent`; no fill. With reduced motion it changes instantly | None |
| Scroll fade | When the row scrolls and there's more to the right, the last 64px (`spacing/64`) of the links fade out to the page (a mask, no shadow color), easing in and out over 200ms; hidden when the links fit | Same |
| Focus | 2px `border/accent-strong` outline outside the link, no offset; on the selected link it wraps the selected line | Same |
| Markup | `nav` with an `aria-label`, a `ul` of links, `aria-current="page"` on the current link; icons are decorative (`aria-hidden="true"`) | Same |

### Desktop and mobile
- **Desktop:** Links sit side by side, each as wide as its text
- **Mobile:** Links keep their natural width and the row scrolls sideways, so readers can swipe to see more

