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

Reduced motion: hover and focus changes happen instantly. See [Motion](#motion) in Foundations.

Disabled: none. Every crumb is a working link. The current page is bold text, not a faded link.

### Trail

| Element | Spec |
| --- | --- |
| Layout | Horizontal. In a hero on Desktop: one row (`flex-wrap: nowrap`), scrolls sideways when it doesn't fit (`overflow-x: auto`, scrollbar hidden, links reachable with Tab). On Mobile: wraps to more lines |
| Gap between items | `spacing/4` (4px), also between wrapped lines |
| Placement | In Hero – Callout and Hero – Profile, in the eyebrow's spot, `spacing/8` (8px) above the headline. No separate breadcrumbs row under the hero |
| Separator | `rvt-chevron-right` 12 × 12px, `icon-color/brand`, `spacing/4` (4px) after each item except the current page |

### Items

| Element | Default | Hover |
| --- | --- | --- |
| Home icon | `rvt-home` 12 × 12px, `icon-color/link-subtle`, `spacing/4` (4px) above and below | `icon-color/accent-strong`, 2px underline (`border/width/thick`) in the same color, `optical/1` (1px) up from the link's bottom edge, so it sits just under the icon and lines up with the text links' underline |
| Earlier page link | `action/sm/regular` (14 / 20px), `text/link-subtle`, no underline | `text/brand-strong`, underlined |
| Separators | `icon-color/brand` | No change |
| Current page | `action/sm/strong` (14 / 20px), `text/strong`, not a link | No change |

Focus (Home and earlier pages): 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the link (`focus/ring-offset`). The chevron stays outside the ring.

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/breadcrumbs) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Home item** | 16px home icon + "Home" text (59px) | Home icon only, 12px (rvt-home-12), 28px item with chevron | Drop the visible "Home" label (keep it for screen readers) and use the 12px icon |
| **Chevron color** | first chevron #990000, the rest #343c42 | Every chevron `icon-color/brand` (crimson); link text stays `text/link-subtle` | Make every chevron `icon-color/brand` |
| **Text width** | 112.5% | `action/sm/regular` (links) and `action/sm/strong` (current page), 110% | Change everywhere: affects every component |

the design shows the breadcrumb item only, so the full row's width and wrapping weren't compared.
