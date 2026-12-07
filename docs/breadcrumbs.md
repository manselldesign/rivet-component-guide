# Breadcrumbs

## What it is
A short trail of links at the top of a page that shows where the page sits in your site. People can click any step to go back up a level.

- Program pages inside a school or college site
- Policy pages deep in an office site
- Course or research pages several levels down
- Pages people often reach straight from search

## When to use it
- Use it on pages that sit two or more levels deep, like a program page inside a school inside a college site
- Use it when people often land on a page from search and need to find their way to related pages

## When not to use it
- Don't use it on your homepage or on top-level pages
- Don't use it to show steps in a process, like an application form. Use steps instead
- Don't use it as the main navigation. Keep your header or side navigation

## Types

### Parts of the trail
- **Home:** The house icon. Always the first link and takes people to your site's homepage
- **Earlier pages:** Links to the pages above this one, in order
- **Current page:** The page people are on. It's bold and isn't a link

## Where it goes
- **In the hero:** On Hero – Callout and Hero – Profile the breadcrumbs sit in the eyebrow's spot, right above the headline, so they're in the same place on every page
- **Long trails:** On desktop the trail stays on one row and scrolls sideways. On phones it wraps onto more lines

## Writing tips
- Use the same page names people see in your navigation and page titles
- Keep each step short, like "Admissions" not "Undergraduate Admissions Information"
- Show the site's real structure, not the path a person clicked through
- Give the home icon a screen reader label, like "Home"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Separators and the current page pass contrast on every hero color
- **Developer:** The trail is a `nav` with the label "Breadcrumb" and an ordered list
- **Developer:** The current page is marked with `aria-current="page"` and isn't a link
- **Developer:** Separators are hidden from screen readers

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

### Trail

| Element | Spec |
| --- | --- |
| Layout | Horizontal. In a hero on Desktop: one row (`flex-wrap: nowrap`), scrolls sideways when it doesn't fit (`overflow-x: auto`, scrollbar hidden, links reachable with Tab). On Mobile: wraps to more lines |
| Gap between items | `spacing/4` (4px), also between wrapped lines |
| Placement | In Hero – Callout and Hero – Profile, in the eyebrow's spot, `spacing/8` (8px) above the headline. No separate breadcrumbs row under the hero |
| Separator | `rvt-chevron-right` 12 × 12px, `icon/brand`, `spacing/4` (4px) after each item except the current page |

### Items

| Element | Default | Hover |
| --- | --- | --- |
| Home icon | `rvt-home` 12 × 12px, `icon/link-subtle`, `spacing/4` (4px) above and below | `icon/accent-strong`, 1px `border/accent-strong` line below |
| Earlier page link | `action/sm/regular` (14 / 20px), `text/link-subtle`, no underline | `text/brand-strong`, underlined |
| Separators | `icon/brand` | No change |
| Current page | `action/sm/strong` (14 / 20px), `text/strong`, not a link | No change |
