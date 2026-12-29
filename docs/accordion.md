## What it is

A stacked list of titles that open to show more, so readers read only what they need.

- FAQs on an admissions or financial aid page
- Course requirements broken out by year
- Office policies grouped by topic
- Long program details that need to stay short on mobile

## When to use it

- When readers only need some of the information on the page, like FAQs on an admissions page
- Several related sections too long to show at once, like course requirements by year
- Shorten long pages on mobile, where scrolling past everything is tiring

## When not to use it

- Content everyone needs to read, like an application deadline. Put it on the page
- Just one item. Show the content instead
- To move between separate views of the same content. Use tabs instead
- Content readers compare side by side. Show it all at once

## Types

One type. Desktop and Mobile work the same way; only the title is smaller on Mobile (18px instead of 20px).

## States

- **Closed:** Shows the title and a plus icon
- **Open:** Shows the title, a minus icon and the content below
- **Hover:** The row gets a subtle tinted background so readers know it's clickable
- **Focus:** A 2px ring appears around the header when a reader tabs to it. Never remove it

## Writing tips

- **Titles:** Short and specific: "How do I request a transcript?" not "Transcripts"
- **Scanning:** Each title makes sense on its own. Readers skim them as a list
- **Content:** Short. If it runs several screens, give it its own page
- **Key information:** Never only inside a closed item. Some readers never open them
- **Order:** By what readers need most, not alphabetical by default

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** Open and closed show a different icon, not only a color
- **Content:** Each title makes sense on its own
- **Content:** Nothing everyone needs is hidden in a closed item
- **Developer:** The whole title row opens and closes with Enter or Space
- **Developer:** Screen readers hear whether an item is open or closed
- **Developer:** Nothing animates when readers ask for less motion

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), panels open and close instantly, with no height or fade animation, and hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

Disabled: none. Every item opens. If an item has nothing to show, leave it out.

Long text: titles and panel text wrap onto more lines and the item grows taller; nothing is cut off. The plus or minus icon stays lined up with the title's first line.

### Accordion item


| Element | Desktop | Mobile |
| --- | --- | --- |
| Item border | 1px `border/default`, all sides; items share one 1px rule where they meet (no doubled line). Keeps `border/default` on purpose: an accordion is a panel, not a clickable box (see `border/…` in Foundations). | Same |
| Background, default | None | None |
| Header padding | `spacing/24` all sides (24px); when open, `spacing/16` below (16px from title to body) | Same |
| Title | `action/xl/strong` (20 / 24px, weight 600, width 110% `font/width/semi-expanded`), `text/strong` | `action/xl/strong` (18 / 24px) |
| Gap, title to icon | `spacing/16` (16px) | `spacing/16` (16px) |
| Icon | `rvt-plus` (closed) / `rvt-minus` (open), 16px, `icon-color/strong`, `spacing/4` above (4px) to align with first line of title | Same |
| Whole header is the click target | Yes, rendered as a `button` | Same |
| Body padding (open only) | `spacing/24` left, right and bottom (24px); none on top | Same |
| Body text | `body/sm/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`), `text/default`, text max width `layout/reading-width` (800px) | Same (16 / 24px) |
| Body links | `text/accent`, 1px underline at rest; hover and focus `text/brand-strong` with a 2px underline, 150ms color fade (the inline link style). Underline at the font's own position, no offset | Same |
| Background, hover | `background/tint`, applies to whole item, open or closed; 150ms ease-out fade | Same |
| Focus | 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the header button (`focus/ring-offset`) (global `:focus-visible`) | Same |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/accordion) on December 10, 2026, in Light, Dark and Crimson. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Item border, Light** | `#efdfc8` (`--rvt-border`, uses `--rvt-color-brand-light`) | `border/default` | Update the `--rvt-color-brand-light` value in Rivet tokens to `#edddc4` |
| **Item border, Dark** | `#efdfc8`, same as Light | `border/default` (Dark theme) | Apply the theme class so `--rvt-border` follows the theme |
| **Item border, Crimson** | `#efdfc8`, same as Light | `border/default` (Crimson theme) | Rivet core's Crimson border is black; use `--rvt-color-brand-extra-dark` in Crimson |
| **Title width** | 125% (`--rvt-font-width-expanded`, built into `--rvt-font-18-fluid-bold`) | 110% (`font/width/semi-expanded`) | Keep `--rvt-font-18-fluid-bold`, set the width to `--rvt-font-width-semi-expanded`. A semi-expanded bold fluid token is not in Rivet core yet |
| **Space under the title, open** | 24px (`--rvt-spacing-md` padding under the header button) | 16px (`spacing/16`) | When an item is open, set the header button's bottom padding to `--rvt-spacing-sm`. Closed items keep `--rvt-spacing-md` |
| **Semi-expanded width value** | 112.5% (`--rvt-font-width-semi-expanded` is the CSS keyword `semi-expanded`) | 110% | Update the `--rvt-font-width-semi-expanded` value in Rivet tokens to `110%` |
| **Body max width** | None, so lines run the full width | 800px (`layout/reading-width`, not in Rivet core yet) | Add the max width; add a reading-width token to Rivet tokens |
| **Focus ring, Dark and Crimson** | `#efdfc8` (`--rvt-color-theme-accent-strong`) | `focus/ring-color` (`border/accent-strong`): #EDDDC4 (`color/brand/light`) on Dark and Crimson | Use `focus/ring-color` (#EDDDC4, a shade off #efdfc8) |

## CMS suggestions

Suggestions for how this component's fields could work in the WCMS (Cascade CMS), top to bottom.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | No | | Follows the page theme |
| Items, 2 or more | Repeatable group | Required | Order them by what readers need most |
| Title | Text (one line) | Required | A short, specific question, like "How do I request a transcript?" |
| Body | WYSIWYG rich text (bold, italic, link, lists) | Required | A few short paragraphs at most. Longer content needs its own page |

### On layouts

| Layout | What changes |
| --- | --- |
| Details Page | Sits under a section heading, at text width |

### Set by the template (no fields)

- Open or closed: every item starts closed, and readers open the ones they need
- Hover and focus
- Desktop or mobile sizing, set by the screen size
- Spacing, borders and the plus and minus icons

### Developer notes

| Field | Cascade field | Identifier |
| --- | --- | --- |
| Items | Group, multiple, min 2 | `items` |
| Title | Text | `title` |
| Body | WYSIWYG | `body` |
