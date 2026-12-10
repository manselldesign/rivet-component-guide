## What it is

A stacked list of titles that each open to show more content. Readers scan the titles and open only the ones they need.

- FAQs on an admissions or financial aid page
- Course requirements broken out by year
- Office policies grouped by topic
- Long program details that need to stay short on mobile

## When to use it

- Use it when readers only need some of the information on the page, like FAQs on an admissions page
- Use it when you have several related sections that are each too long to show at once, like course requirements by year
- Use it to shorten long pages on mobile, where scrolling past everything is tiring

## When not to use it

- Don't use it for content everyone needs to read, like an application deadline. Put it on the page
- Don't use it for just one item. Show the content instead
- Don't use it to move between separate views of the same content. Use tabs instead
- Don't hide content readers will want to compare side by side

## States

- **Closed:** Shows the title and a plus icon
- **Open:** Shows the title, a minus icon and the content below
- **Hover:** The row gets a subtle tinted background so readers know it's clickable
- **Focus:** A 2px ring appears around the header when a reader tabs to it. Never remove it

## Writing tips

- Keep titles short and specific, like "How do I request a transcript?" not "Transcripts"
- Make each title make sense on its own. Readers skim them as a list
- Keep the content inside each item short. If it runs several screens long, give it its own page
- Don't put key information only inside a closed item. Some readers never open them
- Order items by what readers need most, not alphabetically by default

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

### Accordion item


| Element | Desktop | Mobile |
| --- | --- | --- |
| Item border | 1px `--rvt-border-default` (`#edddc4`), all sides; items share one 1px rule where they meet (no doubled line) | Same |
| Background, default | None | None |
| Header padding | `spacing/24` all sides (24px); when open, `spacing/16` below (16px from title to body) | Same |
| Title | `action/xl/strong` (20 / 24px, weight 600, width 110% `--rvt-font-width-semi-expanded`), `--rvt-text-strong` (`#1f2528`) | `action/xl/strong` (18 / 24px) |
| Gap, title to icon | `spacing/16` (16px) | `spacing/16` (16px) |
| Icon | `rvt-plus` (closed) / `rvt-minus` (open), 16px, `--rvt-icon-strong`, `spacing/4` above (4px) to align with first line of title | Same |
| Whole header is the click target | Yes, rendered as a `button` | Same |
| Body padding (open only) | `spacing/24` left, right and bottom (24px); none on top | Same |
| Body text | `body/sm/regular` (16 / 24px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `--rvt-text-default` (`#343c42`), text max width `layout/reading-width` (800px) | Same (16 / 24px) |
| Body links | `text/link`, 1px underline at rest; hover and focus `text/brand-strong` with a 2px underline, 150ms color fade (the inline link style). Underline at the font's own position, no offset | Same |
| Background, hover | `--rvt-background-tint` (`#fdfaf7`), applies to whole item, open or closed | Same |
| Focus | 2px `--rvt-border-accent-strong` outline, 2px offset, around the header button (global `:focus-visible`) | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/accordion) differs from this spec, in the order of the component. Checked December 10, 2026, in Light, Dark and Crimson. Token names are from Rivet core (`@rivet-iu/core@3.0.0-alpha.12`, `@rivet-iu/tokens@1.0.0-alpha.2`).

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Item border, Light** | `#efdfc8` (`--rvt-border`, uses `--rvt-color-brand-light`) | `#edddc4` (`--rvt-border`) | Update the `--rvt-color-brand-light` value in Rivet tokens to `#edddc4` |
| **Item border, Dark** | `#efdfc8`, same as Light | `#000000` (`--rvt-border`, Dark theme) | Apply the theme class so `--rvt-border` follows the theme |
| **Item border, Crimson** | `#efdfc8`, same as Light | `#510606` (`--rvt-color-brand-extra-dark`) | Rivet core's Crimson border is black; use `--rvt-color-brand-extra-dark` in Crimson |
| **Title width** | 125% (`--rvt-font-width-expanded`, built into `--rvt-font-18-fluid-bold`) | 110% (`--rvt-font-width-semi-expanded`) | Keep `--rvt-font-18-fluid-bold`, set the width to `--rvt-font-width-semi-expanded`. A semi-expanded bold fluid token is not in Rivet core yet |
| **Space under the title, open** | 24px (`--rvt-spacing-md` padding under the header button) | 16px (`--rvt-spacing-sm`) | When an item is open, set the header button's bottom padding to `--rvt-spacing-sm`. Closed items keep `--rvt-spacing-md` |
| **Semi-expanded width value** | 112.5% (`--rvt-font-width-semi-expanded` is the CSS keyword `semi-expanded`) | 110% | Update the `--rvt-font-width-semi-expanded` value in Rivet tokens to `110%` |
| **Body max width** | None, so lines run the full width | 800px (`layout/reading-width`, not in Rivet core yet) | Add the max width; add a reading-width token to Rivet tokens |
| **Focus ring, Dark and Crimson** | `#efdfc8` (`--rvt-color-theme-accent-strong`) | To confirm: the design shows focus in Light only | Leave as is for now |

Already matching: the rest of the padding (`--rvt-spacing-md`, `--rvt-spacing-sm`), the gap from title to icon (`--rvt-spacing-xxs`), the plus and minus icons, title size, body text size (16 / 24px at every screen size), text colors (`--rvt-color-theme-text-strong`, `--rvt-color-theme-text`), the hover tint in all three themes (`--rvt-color-theme-background-light`), and the Light focus ring. The sandbox already uses Rivet core token names.

## CMS suggestions

Suggestions for how this component's fields could work in the WCMS (Cascade CMS), top to bottom.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | | Follows the page theme |
| Items, 2 or more | Repeatable group | <span class="rvt-badge">Required</span> | Add, move, duplicate and delete items. Order them by what readers need most |
| Title | Text (one line) | <span class="rvt-badge">Required</span> | A short, specific question or topic, like "How do I request a transcript?" |
| Body | WYSIWYG rich text (bold, italic, link, lists) | <span class="rvt-badge">Required</span> | Keep it short. If it runs several screens long, give it its own page |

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
