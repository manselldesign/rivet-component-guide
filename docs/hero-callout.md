# Hero – Callout

## What it is
The callout hero is the default hero, the banner at the top of most pages. It shows the page title and a short intro, with an optional card that highlights one thing, like a deadline or an upcoming event.

- Details pages across a site
- Office and service pages
- Program pages with a timely deadline
- Event or campaign pages with one next step

## When to use it
- Use it at the top of most pages, like a details page
- Use the card to point people to one timely next step, like "Applications close March 1"

## When not to use it
- Don't use it to introduce a person. Use Hero – Profile instead
- Don't use more than one hero on a page

## Types

### Layout
- **Side by side:** Text on the left, card on the right. Use it in full-width pages
- **Stacked:** The card sits under the text. Use it in narrower content areas
- On phones, both layouts stack into one column, so there is no separate phone version of either

### Optional parts
- **Breadcrumbs:** The trail to this page, above the headline. Leave them out only on top-level pages and the homepage
- **Body:** One short paragraph of intro
- **Buttons:** Leave them out when the page has no clear next step
- **Second button:** Add it only when there's a real second action
- **Hero card:** Leave it out when there's nothing timely to feature

## Writing tips
- Keep headlines under 40 characters
- Keep the intro to one short paragraph
- Keep the card title under 78 characters, or 3 lines
- Keep the card description to one or two short sentences
- Start buttons with a verb, like "Apply now" or "Register"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text, buttons and the card pass contrast in Light, Dark and Crimson
- **Content:** The title is the page's one `h1` and says what the page is about
- **Content:** Button labels start with a verb and say what happens
- **Developer:** Breadcrumbs come before the title in reading order
- **Developer:** On phones, the reading order matches the visual order

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

Shared rules: Background `background/default`, with a 1px `border/default` line along the bottom that starts flush with the content on the left and runs past the right padding to the right edge at any screen width. The left and right outer padding is the page's layout gutter: the hero's content always lines up flush left with the main content of the page. Content sits in the same centered 1392px content container as the page layouts (full-width pages, no side nav). Primary button is `rvt-link` (Style Strong) with `background/brand`; secondary has a 1px `border/accent` border. The card is `rvt-card`, Compact size, Raised style (`background/raised`, `shadow/sm`); see Card for its full spec. Headline max width 920px; body max width `layout/reading-width` (800px).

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

