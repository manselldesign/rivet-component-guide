# Hero – Callout

## What it is
The default hero: the banner at the top of most pages, with the page title, a short intro and an optional card for one timely thing, like a deadline.

- Details pages across a site
- Office and service pages
- Program pages with a timely deadline
- Event or campaign pages with one next step

## When to use it
- At the top of most pages, like a details page
- The card points people to one timely next step, like "Applications close March 1"

## When not to use it
- To introduce a person. Use Hero – Profile instead
- More than one hero on a page

## Types

### Layout
- **Side by side:** Text on the left, card on the right. Use it in full-width pages
- **Stacked:** The card sits under the text. Use it in narrower content areas
- On phones, both layouts stack into one column. There is no separate phone version

### Optional parts
- **Breadcrumbs:** The trail to this page, above the headline. Leave them out only on top-level pages and the homepage
- **Body:** One short paragraph of intro
- **Buttons:** Leave them out when the page has no clear next step
- **Second button:** Add it only when there's a real second action
- **Hero card:** Leave it out when there's nothing timely to feature

## Writing tips
- **Headline:** Under 40 characters
- **Intro:** One short paragraph
- **Card title:** Under 78 characters, or 3 lines
- **Card description:** One or two short sentences
- **Buttons:** Start with a verb, like "Apply now" or "Register"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text, buttons and the card pass contrast in Light, Dark and Crimson
- **Content:** The title is the page's one `h1` and says what the page is about
- **Content:** Button labels start with a verb and say what happens
- **Developer:** Breadcrumbs come before the title in reading order
- **Developer:** On phones, the reading order matches the visual order
- **Developer:** Breadcrumb links and buttons are reachable with Tab, in reading order, each with a visible focus ring

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

**Shared rules**

- **Background:** `background/default`, with a 1px `border/default` bottom line that starts flush with the content and runs to the right page edge
- **Container:** centered 1488px content container. Side padding is the page gutter, so content lines up with the page's main content
- **Max widths:** headline 920px, body `layout/reading-width` (800px)
- **Buttons:** primary `rvt-link` Strong (`background/brand`); secondary has a 1px `border/accent` border
- **Card:** `rvt-card`, Compact, Raised (`background/raised`, `shadow/sm`). See Card for its full spec

| Element | Side by side | Stacked | Mobile |
| --- | --- | --- | --- |
| Outer padding | `spacing/responsive/4xl` top (96px), `spacing/responsive/3xl` left and right (80px), `spacing/responsive/4xl` bottom (96px) | `spacing/responsive/4xl` top and left (96px), `spacing/responsive/3xl` right (80px), `spacing/responsive/4xl` bottom (96px) | `spacing/responsive/md` top (32px), `spacing/24` left and right (24px), `spacing/responsive/lg` bottom (36px) |
| Breadcrumbs | `rvt-breadcrumbs` in the eyebrow's spot, `spacing/8` below (8px), so the headline sits where it does on every hero. One row: a trail too long for the row scrolls sideways (no wrapping; links stay reachable with Tab). With side navigation the layout sets the hero's top padding to `spacing/responsive/3xl` (80px) so the 20px breadcrumb row centers on the menu title (see Details Page layout) | Same | Wraps onto more lines when it doesn't fit; `spacing/8` below (8px) |
| Headline | `display/lg/strong` (48 / 52px), `text/brand`. Fluid: the size follows the hero's width in a straight line, from 29px at 375px to 48px at 1024px or wider, always a whole pixel; line height is 1.1 times the size, snapped to the 4px grid | Same | `display/lg/strong` (29 / 32px) at 375px |
| Body | `body/base/regular` (18 / 28px), `text/default`; `spacing/16` above (16px). Fluid with the headline: 16px at 375px of hero width to 18px at 1024px or wider, always a whole pixel (16 / 24, 17 / 24, 18 / 28px) | Same | `body/base/regular` (16 / 24px) at 375px; `spacing/16` above (16px) |
| Buttons | Side by side, `spacing/responsive/md` above (40px), `spacing/16` gap between buttons and between rows when they wrap (16px), `spacing/16` left and right padding (16px) | Same | Stacked, each button hugs its label, left aligned, `spacing/responsive/md` above (32px), `spacing/16` gap (16px) |
| Text to card | `spacing/responsive/2xl` gap (64px); card 440px wide, aligned to the bottom. With less than 1200px of room the card wraps under the text, `spacing/responsive/2xl` above it, still 440px wide | `spacing/responsive/2xl` above the card (64px); card 440px wide | `spacing/responsive/lg` above the card (36px); card up to 440px wide, full width when there is less room |
| Card padding | `spacing/16` all sides (16px) | Same | Same |
| Card eyebrow | `tag/sm/regular` (12 / 16px), `text/brand`, `spacing/4` below (4px) | Same | Same |
| Card title | `action/lg/strong` (16 / 24px), `text/strong`; `rvt-arrow-right-12` icon (12px), `spacing/16` from title | Same | Same |
| Card description | `body/xs/regular` (14 / 20px), `text/default`, `spacing/8` above (8px) | Same | Same |

### Desktop and mobile
- **Desktop:** Buttons sit side by side
- **Mobile:** Everything stacks, with buttons sized to their labels and the card last

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/hero/hero-callout) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Eyebrow** | Mono 14/16, 1.68px tracking; shrinks to 12.2px on mobile | No eyebrow. `rvt-breadcrumbs` sits in its spot, `spacing/8` below (8px) | Remove the eyebrow and show the breadcrumbs in its place |
| **Mobile type** | Fluid sizes that land on fractions (e.g. title 30.9/34.0, intro 16.2/24.4) | Whole-pixel mobile sizes from each text style (e.g. 29/32, 16/24) | Snap fluid type to whole pixels / the design's mobile sizes |
| **Buttons** | 40px action links | Large link, 48px | Use 48px links in every hero |
| **Title to intro** | 20px | 24px (`spacing/24`); Callout 16px (`spacing/16`) | Change per hero |
| **Headline** | 48/52, 750, 87.5% | `display/lg/strong` 48/52, 700, width 100%; 29/32 mobile | Weight 700, width 87.5%->100% |
| **Title to intro** | 20px | 16px | Reduce |
| **Bottom space** | None: 0px below the content (the sandbox's theme band adds the space) | 96px below the hero content (`spacing/responsive/4xl`) | Add the 96px bottom space |
