# Card-news

## What it is
Previews one story, like a research discovery, a faculty award or a campus update, with its headline and category, and links to the full story.

- Recent stories on a school or department home page
- A news feed or "In the news" section
- Related stories at the end of an article
- Research highlights on a lab or center page

## When to use it
- List recent stories on a school or department home page
- In a news feed or an "In the news" section
- Point to related stories at the end of an article

## When not to use it
- An upcoming event. Use the Event card instead
- A resource, service or program. Use the Default card instead
- Extra links or buttons inside a card. The whole card is already the link

## Types

### Layout
- **Image:** When the story has a strong photo
- **Sticker:** An illustration. Use it when there's no photo but a sticker fits the topic
- **Plain:** Text only. Use it in long feeds or sidebars

### Style
- Outlined is the main style. Save Raised for cards that need to stand out
- **Outlined:** A thin border. Use it for most cards, in grids and lists
- **Raised:** A soft shadow. Use it for a featured item, or to lift a card off a colored or busy background

### Orientation
- **Vertical:** In grids of two to four cards across
- **Horizontal:** Picture beside the text. Use it in a single-column list of stories. It stacks to vertical on phones

### Grid type
Set on the [Card grid](#card-grid), not the card.
- **Lead + list:** 3 or 4 cards. The top story runs big on the left; the rest stack beside it as Horizontal cards with no tags. Suggested for top news on Index pages
- **Even rows (2, 3 or 4 across):** Up to 12 same-size cards. Suggested for Card Grid pages

### Optional parts
- **Details:** Include only what you have: badge, top category, arrow, bottom details and tags
- **Badge:** One short label, like "Featured"
- **Bottom line:** The date, like "Oct 14, 2026"

## How they work together

A research section might use every card:

| On this page | You show | Use |
| --- | --- | --- |
| Research landing page | Topics: Health sciences, Climate, Data science | Feature |
| Health sciences page | Labs and centers: Cancer Center, Brain Health Lab, Core facilities | Default |
| Health sciences page | An upcoming research symposium | Event |
| Health sciences page | Lead researchers and their projects | Profile |
| Health sciences page | The research office's address, phone and hours | Contact |
| Health sciences page | A story about a new grant for Alzheimer's research | News |

A school news page works the same way. It lists News cards, newest first.

## Writing tips
- **Headline:** Short, about three lines
- **Say the news:** "Biology team maps a new gene", not "Research update"
- **Category:** One per card, like "Research" or "Awards"
- **Dates:** The same format on every card

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text, date and tags pass contrast in Light, Dark and Crimson
- **Content:** Headlines make sense on their own
- **Content:** Photos have alt text, or are marked decorative
- **Developer:** The whole card is one link, named by its headline
- **Developer:** Dates use a `time` element with a full `datetime` value

---

## Developer spec checklist

Shared rules: Outlined = 1px `border/default` border, no shadow, no radius. Raised = `shadow/sm`, no border. On hover anywhere on a Raised card the shadow deepens one step to `shadow/md` (150ms fade; instant with reduced motion). Both use `background/raised` fill. Hover, when the pointer is anywhere on the card: title turns `text/accent` with the standard underline (2px, at the font's own underline position, no offset), with a 150ms ease-out fade. Horizontal cards stack like Vertical on Mobile.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Card padding | `spacing/24` all sides (24px) | `spacing/24` all sides (24px) |
| Image (Vertical) | Full width, 3:2, `spacing/responsive/xs` below | Full width, 3:2, `spacing/24` below |
| Image (Horizontal) | 180 × 180px, `spacing/responsive/xs` gap to text column | Stacks like Vertical |
| Sticker (Vertical) | 64px sticker, `spacing/responsive/3xs` below (16px) | 56px sticker, `spacing/responsive/3xs` below (12px) |
| Sticker (Horizontal) | 64px sticker, `spacing/responsive/3xs` gap to text column (16px) | Stacks like Vertical |
| Text column (Horizontal) | `spacing/4` top | — |
| Top badge | Strong badge, `heading/xs/strong` (14 / 20px), `spacing/12` below | Same |
| Top metadata | `tag/sm/regular` (12 / 16px), `text/brand`, 2px in from the left, `spacing/4` below | Same |
| Title | `editorial/sm/strong` (23 / 28px, weight 600, Crimson Pro, no width or axis settings), `text/strong` | `editorial/sm/strong` (20 / 24px) |
| Title (Horizontal) | Up to 750px wide | Stacks like Vertical |
| Arrow icon | 16px `rvt-arrow-right`, `icon-color/strong`, `spacing/16` gap from title, centered on the first title line (6px from top; 7px on Horizontal) | Same, 4px from top |
| Bottom group | Own toggle. `spacing/24` above, `spacing/16` gap | Same |
| Bottom metadata | `tag/sm/regular` (12 / 16px), `text/default` | Same |
| Tags row | Own toggle. Normal-tone badges, `spacing/8` gap, wraps | Same |
| In a grid | Vertical cards in the same row line up: the bottom group starts at the same height in every card (CSS `grid-template-rows: subgrid`). The card's main text sits in a `__main` wrapper before the bottom group; tags flow below and the cards still stretch to the row's height | Same |
| Hover | When the pointer is anywhere on the card: title turns `text/accent` with the standard underline (2px, at the font's own underline position, no offset) and the arrow turns `icon-color/accent`. Fades over 150ms ease-out. The border stays | Same |
| Focus | 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the card (`focus/ring-offset`) | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/card/card-news) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Title weight** | 350 (Crimson Pro) | `editorial/sm/strong` 600 | Make the serif title semibold |
| **Title mobile** | 23/28 at every width | 20/24 on mobile | Scale on mobile |
| **Tags** | Small square buttons | Normal-tone badges | Same as Card |
