# Breadcrumbs

## What it is
A short trail of links at the top of a page that shows where it sits in the site and lets people step back up.

- Program pages inside a school or college site
- Policy pages deep in an office site
- Course or research pages several levels down
- Pages people often reach straight from search

## When to use it
- On pages two or more levels deep, like a program page inside a school site
- When people often land on a page from search and need to find their way to related pages

## When not to use it
- On the homepage or top-level pages
- To show steps in a process, like an application form. Use steps instead
- As the main navigation. Keep the header or side navigation

## Types

### Parts of the trail
- **Home:** The house icon. Always first, and links to the site's homepage
- **Earlier pages:** Links to the pages above this one, in order
- **Current page:** Bold and not a link

## Where it goes
- **In the hero:** On Hero – Callout and Hero – Profile, breadcrumbs take the eyebrow's spot above the headline, the same place on every page
- **Long trails:** On desktop the trail stays on one row and scrolls sideways. On phones it wraps onto more lines

## Writing tips
- **Names:** Match the navigation and page titles
- **Length:** Keep each step short: "Admissions" not "Undergraduate Admissions Information"
- **Structure:** Show the site's real structure, not the path a person clicked
- **Home icon:** Add a screen reader label, like "Home"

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

Focus (Home and earlier pages): 2px `border/accent-strong` ring, 2px outside the link. The chevron stays outside the ring.

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/breadcrumbs) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Home item** | 16px home icon + "Home" text (59px) | Home icon only, 12px (rvt-home-12), 28px item with chevron | Drop the visible "Home" label (keep it for screen readers) and use the 12px icon |
| **Chevron color** | first chevron #990000, the rest #343c42 | To confirm: design chevrons follow the item color | Make all chevrons one color |
| **Text width** | 112.5% | `action/sm` 110% | Change everywhere: affects every component |

the design shows the breadcrumb item only, so the full row's width and wrapping weren't compared.

Already matching: 14/20 text, visited links 350 weight #343c42 (`text/link-subtle`, not in core), current page 600 #1f2528 (`text/strong`), 4px gap (`--rvt-spacing-xxs`).
