# Link

## What it is

Looks like a button but takes people somewhere: another page, another spot on this page or another site. Links with words end in an arrow and are crimson on light pages.

- "Apply now" or "Request info" on a landing page
- Next steps at the end of a section
- A link to another IU site
- A jump to a section further down the page

## When to use it

- When the click goes somewhere, like the application page
- Make a key next step stand out more than a plain text link would
- Social links are only for IU's official accounts, usually in a footer or contact card

## When not to use it

- When the click does something here, like saving or filtering. Use a button instead
- More than one Strong link in a section
- "Learn more" or "Click here" as the label. Name the destination

## Link or button?

**Ask: what happens when someone clicks it?** The person goes somewhere: link. Something happens here: button. Buttons are black and never have an arrow.

| On click | Examples | Use |
| --- | --- | --- |
| Opens another page on the site | "Apply now" | Link |
| Jumps to a spot on the same page | "See deadlines" | Link |
| Opens another website | "Visit the Bursar" | Link |
| Does something here: submits, saves, filters, opens a menu | "Submit application", "Apply filters" | Button |

## Types

### Arrow

The arrow tells people what kind of trip they're about to take. Pick the one that matches.

- **Internal ({{icon:arrow-right}}):** Another page on the same site. The most common, like "View all events"
- **In-page ({{icon:arrow-down}}):** A section further down this page, like "Jump to FAQs"
- **External ({{icon:arrow-up-right}}):** A different website, like "Register on Eventbrite"

### Tone

- **Strong:** The most important destination in a section. One per section
- **Normal:** Secondary destinations, like "View all programs" next to "Apply now"
- **Subtle:** Low-priority destinations, like "Back to all news" at the end of a story

### Size

Medium is the default. Go bigger or smaller only to match how roomy the layout is. Size names match Button and the form fields by height (Large 48px, Medium 40px, Small 32px, X-small 24px).

| Size | Use it for | Example |
| --- | --- | --- |
| Large (48px) | Roomy marketing pages and heroes | "Apply now" in a hero |
| Medium (40px, default) | Main page content, cards and sidebars | "Schedule an appointment" on a contact card |
| Small (32px) | Compact areas, like search results | "View program" on each result |
| X-small (24px) | Tables and dense layouts | "Details" in a table row |

On marketing pages where Large is the norm, still use Medium inside cards, sidebars and text blocks.

### Icon only

A square link with just the arrow, no words. Use it only in tight spots where the words nearby already make the destination clear, like the end of a table row. Only arrows: other icons break the "arrow means go somewhere" signal.

### Social

A small outlined square with a social logo: Email, Facebook, Instagram, LinkedIn, X, YouTube, Bluesky, or a generic link icon for anything else.

## Writing tips

- **Label:** Name the destination, like "View all events" or "Go to your dashboard"
- **Length:** One to four words
- **Be specific:** "Download the guide" is clear. "Click here" and "Learn more" are not
- **External:** Use the External arrow and say where it goes

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Every style passes contrast in Light, Dark and Crimson
- **Design:** Links and buttons look different by more than color: links have the arrow
- **Content:** Each label makes sense on its own, without "Click here" or "Learn more"
- **Content:** External links say where they go
- **Developer:** Uses a real `a` element with an `href`, never a `button`
- **Developer:** Icon-only and social links have a hidden text label, like "IU on Instagram"
- **Developer:** Links that open a new tab say so to screen readers

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

Links keep the same height on Desktop and Mobile: every size uses its own fixed `component/button/height-*` token, so nothing shrinks on phones.

Link groups: Desktop places buttons side by side with the Strong button last (right), `spacing/16` gap. Mobile stacks them with the Strong button first (top), `spacing/16` gap (the same as side by side); each button hugs its label.

Marketing components (heroes, billboards): Strong button first on Desktop and Mobile.

Focus (all tones): 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the button's box (`focus/ring-offset`), square corners. Subtle buttons keep the same box as Normal buttons (same height and padding, border transparent), so the ring has the same breathing room on every style.

There is no Active (pressed) state on any Link.

The arrow is set by the link type, never chosen separately: Internal `rvt-arrow-right`, In-page `rvt-arrow-down`, External `rvt-arrow-up-right`. This applies to Links with words and to Icon only. There is no icon option; other icons are not allowed.

Every link type (Internal, In-page, External) comes in every style, size and state (Default, Hover, Disabled, Focus), with words and as Icon only.

Buttons that act on the current page are a separate component, `rvt-button`. See the Button page.

### Size (Default and Icon only)

| Element | Large (48px) | Medium (40px) | Small (32px) | Extra-small (24px) |
| --- | --- | --- | --- | --- |
| Height | `component/button/height-large` (48px) | `component/button/height-medium` (40px) | `component/button/height-small` (32px) | `component/button/height-x-small` (24px) |
| Padding left/right (Strong, Normal) | `spacing/16` | `spacing/16` | `spacing/12` | `spacing/8` |
| Padding (Subtle) | Same as Normal: the box is identical, the border is just invisible | same | same | same |
| Corner radius | 0 | 0 | 0 | 0 |
| Label | `action/lg/strong` (16 / 24px) | `action/lg/strong` (16 / 24px) | `action/sm/strong` (14 / 20px) | `action/sm/strong` (14 / 20px) |
| Label-to-arrow gap | `spacing/8` | `spacing/8` | `spacing/8` | `spacing/4` |
| Arrow icon | 16px, after label | 16px, after label | 12px, after label (`rvt-arrow-*-12`) | 12px, after label (`rvt-arrow-*-12`) |
| Icon only (square) | `component/button/height-large` (48 × 48px) | `component/button/height-medium` (40 × 40px) | `component/button/height-small` (32 × 32px) | `component/button/height-x-small` (24 × 24px) |
| Icon only, icon size | 16px, centered | 16px, centered | 16px, centered | 12px, centered |

### Color by style

| Element | Strong | Normal | Subtle |
| --- | --- | --- | --- |
| Background | `background/brand` | none | none |
| Background, hover | `background/accent-strong` | none | none |
| Border | none | `border/accent` (1px inside) | none (transparent 1px border in code so the box matches Normal) |
| Border, hover | none | `border/accent-strong` | none |
| Text | `text/knockout` | `text/accent` | `text/accent` |
| Text, hover | `text/knockout` | `text/brand-strong` | `text/brand-strong` |
| Arrow icon | `icon-color/knockout` | `icon-color/accent` | `icon-color/accent` |
| Arrow icon, hover | `icon-color/knockout` | `icon-color/accent-strong` | `icon-color/accent-strong` |
| Arrow by link type | Internal `rvt-arrow-right`, In-page `rvt-arrow-down`, External `rvt-arrow-up-right` | same | same |
| Disabled | Internal arrow, default colors at 40% opacity | same | same |

### Social

Social buttons use the Normal style's colors and states.

| Element | Spec |
| --- | --- |
| Size | 24 × 24px square, 0 padding |
| Corner radius | 0 |
| Background | none (all states) |
| Border | `border/accent` (1px inside) |
| Border, hover | `border/accent-strong` |
| Icon | 12px platform icon, centered, `icon-color/accent` |
| Icon, hover | `icon-color/accent-strong` |
| Focus | Same focus ring as every button: 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the box (`focus/ring-offset`), square corners |
| States | Default, Hover, Focus |
| Platforms | Email, Facebook, Instagram, LinkedIn, X, YouTube, Bluesky, Link |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/link) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Side padding, Large / Medium** | 18px / 14px (padding + 1px border) | 16px (`spacing/16`) at both | Same fix as Button |
| **Arrow icon, Small and Extra-small** | 16px | 12px (rvt-arrow-right-12) | Use 12px icons at Small and Extra-small |
| **Social links** | Email, Bluesky, Facebook, Instagram, LinkedIn, YouTube, X | Platform icons: Email, Bluesky, YouTube, X, LinkedIn, Instagram, Facebook | None (same set) |
