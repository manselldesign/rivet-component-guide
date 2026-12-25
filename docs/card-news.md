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
One style, open: no box. The photo and text sit right on the page, and the date sits right under its headline. To feature a top story, use the Lead + list grid type instead.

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
- **Headline:** Short, about three lines. The arrow follows the last word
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

**Shared rules**

- **Open card:** no border, shadow, fill, radius or inner padding. The photo and text sit on the page
- **Hover on title:** when the pointer is anywhere on the card, the title turns `text/accent` with the standard underline (2px, at the font's own underline position, no offset), 150ms ease-out fade
- **Mobile:** Horizontal cards stack like Vertical

| Element | Desktop | Mobile |
| --- | --- | --- |
| Card padding | None (open card) | None |
| Image (Vertical) | Full width, 3:2, `spacing/24` below (24px) | Full width, 3:2, `spacing/16` below (16px) |
| Image (Horizontal) | 180 × 180px, `spacing/24` gap to text column (24px) | Stacks like Vertical |
| Sticker (Vertical) | 64px sticker, `spacing/responsive/3xs` below (16px) | 56px sticker, `spacing/responsive/3xs` below (12px) |
| Sticker (Horizontal) | 64px sticker, `spacing/responsive/3xs` gap to text column (16px) | Stacks like Vertical |
| Text column (Horizontal) | `spacing/4` top | — |
| Top badge | Strong badge, `heading/xs/strong` (14 / 20px), `spacing/12` below | Same |
| Top metadata | `tag/sm/regular` (12 / 16px), `text/brand`, 2px in from the left, `spacing/4` below | Same |
| Title | `editorial/sm/strong` (23 / 28px, weight 600, Crimson Pro, no width or axis settings), `text/strong`. Wraps "pretty" (CSS `text-wrap: pretty`): lines run full, no lone last word | `editorial/sm/strong` (20 / 24px) |
| Title size | Sizes to the card's text column: 20px at 290px wide up to 23px from 350px (whole pixels), never above `editorial/sm`; line height 1.2em on the 4px grid. Text column is a size container (`container: cn / inline-size`) | Same, capped at 20 / 24px |
| Title (Horizontal) | Up to 750px wide | Stacks like Vertical |
| Arrow icon | 16px `rvt-arrow-right`, `icon-color/strong`, `spacing/8` after the last word of the title, inline (`vertical-align: -1px`). The last two words and the arrow sit in one no-wrap span, so the arrow never sits alone on a line | Same |
| Bottom group | Own toggle. `spacing/16` above (16px), `spacing/16` gap. The date sits right under its own title | Same |
| Bottom metadata | `tag/sm/regular` (12 / 16px), `text/default` | Same |
| Tags row | Own toggle. Normal-tone badges, `spacing/8` gap, wraps | Same |
| In a grid | Each date hugs its own title; dates don't line up across the row (open cards only; boxed cards keep the row rule). Rows `spacing/48` apart (48px, date to the next photo). Beside a side menu, 3 across from 900px of row width (3 and 4 across). Lead + list keeps its `spacing/16` list | Every card `spacing/48` apart |
| Hover | When the pointer is anywhere on the card: title turns `text/accent` with the standard underline (2px, at the font's own underline position, no offset) and the arrow turns `icon-color/accent`. Fades over 150ms ease-out | Same |
| Animation (proposed) | Photos only, not stickers: the photo grows to 1.04 inside its frame (the frame clips it) on hover, on devices that can hover, and on keyboard focus (the same trigger as the focus ring). `motion/duration/slower` (400ms), `motion/easing/emphasized`. Transform only, so nothing around it shifts. With reduced motion: no motion. The arrow, text and card box never move. Pending the IU accessibility review | Same |
| Focus | 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the card (`focus/ring-offset`) | Same |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/card/card-news) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Title weight** | 350 (Crimson Pro) | `editorial/sm/strong` 600 | Make the serif title semibold |
| **Title mobile** | 23/28 at every width | 20/24 on mobile | Scale on mobile |
| **Tags** | Small square buttons | Normal-tone badges | Same as Card |
| **Card box** | Raised: white fill, shadow, 24px padding around the text and photo | Open: no fill, border, shadow or padding; the photo and text sit on the page | Drop the box on News cards (Outlined and Raised retired, 12/25/26) |
| **Arrow** | At the card's right edge, beside the title | `spacing/8` after the title's last word, kept with the last two words | Move the arrow into the title's no-wrap end span |
