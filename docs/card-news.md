# Card-news

## What it is
A news card previews one story, like a research discovery, a faculty award or a campus update. It shows the headline and a category, and links to the full story. People click anywhere on the card to open it.

- Recent stories on a school or department home page
- A news feed or "In the news" section
- Related stories at the end of an article
- Research highlights on a lab or center page

## When to use it
- Use it to list recent stories on a school or department home page
- Use it in a news feed or an "In the news" section
- Use it to point to related stories at the end of an article

## When not to use it
- Don't use it for an upcoming event. Use the Event card instead
- Don't use it for a resource, service or program. Use the Default card instead
- Don't add extra links or buttons inside a card. The whole card is already the link

## Types

### Layout
- **Image:** Use it when the story has a strong photo
- **Sticker:** An illustration. Use it when there's no photo but a sticker fits the topic
- **Plain:** Text only. Use it in long feeds or sidebars

### Style
- Use Outlined as the main style. Save Raised for cards that need to stand out
- **Outlined:** A thin border. Use it for most cards, in grids and lists
- **Raised:** A soft shadow. Use it for a featured item, or to lift a card off a colored or busy background

### Orientation
- **Vertical:** Use it in grids of two to four cards across
- **Horizontal:** Picture beside the text. Use it in a single-column list of stories. It stacks to vertical on phones

### Optional parts
- Include only the details you have: badge, top category, arrow, bottom details and tags
- Use the badge for one short label, like "Featured"
- Use the bottom line for the date, like "Oct 14, 2026"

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
- Keep headlines short, about three lines
- Write the headline as the news, not a label: "Biology team maps a new gene", not "Research update"
- Use one category per card, like "Research" or "Awards"
- Write dates the same way on every card

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text, date and tags pass contrast in Light, Dark and Crimson
- **Content:** Headlines make sense on their own
- **Content:** Photos have alt text, or are marked decorative
- **Developer:** The whole card is one link, named by its headline
- **Developer:** Dates use a `time` element with a full `datetime` value

---

## Developer spec checklist

Shared rules: Outlined = 1px `border/default` border, no shadow, no radius. Raised = `shadow/sm`, no border. On hover anywhere on a Raised card the shadow deepens one step to `shadow/md` (150ms fade; instant with reduced motion). Both use `background/raised` fill. Hover, when the pointer is anywhere on the card: title turns `text/accent` with the standard underline (2px, at the font's own underline position, no offset), instantly (no transition). Horizontal cards stack like Vertical on Mobile.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Card padding | `spacing/24` all sides (24px) | `spacing/24` all sides (24px) |
| Image (Vertical) | Full width, 3:2, `spacing/responsive/xs` below | Full width, 3:2, `spacing/24` below |
| Image (Horizontal) | 180 × 180px, `spacing/responsive/xs` gap to text column | Stacks like Vertical |
| Sticker (Vertical) | 64px sticker, `spacing/16` below (16px) | 56px sticker, `spacing/16` below (16px) |
| Sticker (Horizontal) | 64px sticker, `spacing/16` gap to text column | Stacks like Vertical |
| Text column (Horizontal) | `spacing/4` top | — |
| Top badge | Strong badge, `heading/xs/strong` (14 / 20px), `spacing/12` below | Same |
| Top metadata | `tag/sm/regular` (12 / 16px), `text/brand`, 2px in from the left, `spacing/4` below | Same |
| Title | `editorial/sm/strong` (23 / 28px, weight 600, Crimson Pro, no width or axis settings), `text/strong` | `editorial/sm/strong` (20 / 24px) |
| Title (Horizontal) | Up to 750px wide | Stacks like Vertical |
| Arrow icon | 16px `rvt-arrow-right`, `icon/strong`, `spacing/16` gap from title, centered on the first title line (6px from top; 7px on Horizontal) | Same, 4px from top |
| Bottom group | Own toggle. `spacing/24` above, `spacing/16` gap | Same |
| Bottom metadata | `tag/sm/regular` (12 / 16px), `text/default` | Same |
| Tags row | Own toggle. Subtle badges, `spacing/8` gap, wraps | Same |
| In a grid | Vertical cards in the same row line up: the bottom group starts at the same height in every card (CSS `grid-template-rows: subgrid`). The card's main text sits in a `__main` wrapper before the bottom group; tags flow below and the cards still stretch to the row's height | Same |
| Hover | When the pointer is anywhere on the card: title turns `text/accent` with the standard underline (2px, at the font's own underline position, no offset) and the arrow turns `icon/accent`. Instant, no transition. The border stays | Same |
| Focus | 2px `border/accent-strong` ring right outside the card, no gap | Same |
