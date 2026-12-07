# Card grid — internal use

A working tool for the design system team, not an official Rivet component. It gives every row of cards on a page the same setup: one kind of card, the same gaps and the same rules for wrapping, so layouts and the CMS can treat a card row as one section.

## What it holds

- **Intro, optional:** a tag, a title, a short description and a button, above the cards. Left or Centered
- **Cards:** one card type for the whole grid: Default, Compact, Feature, News, Event or Profile. The contact card isn't part of the grid; it has its own spot in the footer block
- **Columns:** 2, 3 or 4 across

## Rules

- **One kind of card per grid.** Never mix card types in one row
- **Up to 12 cards in one grid.** Need more? Use a second grid with its own heading, or a Card Grid Page
- **Every card in a row is as tall as the tallest one,** and each card's bottom content (tags, meta) starts at the same place
- **The whole card is the link,** unless the card has other links inside it. Default and Compact cards can also have no link, to highlight facts like program benefits. Keep every card in a grid linked, or none
- **The grid wraps on its own:** 3 or 4 across when the row is 900px or wider, 2 from 600px, 1 below. Columns follow the row's own width, not the screen
- **Themeable:** the grid picks its theme (Light, Dark or Crimson). The cards inside follow it
- **Related content** in the footer block is always a grid of two Default cards that show only the tag and the title

## On a page

- **Width:** card rows that sit with text (Details pages, related content) stop at 920px. Card rows on Index and Card Grid pages use the full content width
- **Space above:** the page sets it. `layout/section-gap-heading` when the grid opens with its intro title, `layout/section-gap` when it doesn't. The grid has no outside space of its own
- **Headings go in order:** the intro title is an `h2` on a page, and card titles follow under it

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Cards pass contrast on the grid's theme in Light, Dark and Crimson
- **Content:** The intro title says what the cards are, like "Upcoming events"
- **Developer:** The grid is a list (`ul`), so screen readers announce how many cards there are
- **Developer:** Card titles sit one level below the intro title

---

## Developer spec checklist

Shared rules: no background, border or shadow on the grid itself. No outside margin. Cards keep their own specs.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Intro | Optional. Tag, `h2` title, description and button. Left or Centered. `spacing/responsive/xs` between the intro and the cards (32px) | `spacing/responsive/xs` (24px) |
| Cards | One card type for the whole grid. CSS grid, 2, 3 or 4 columns, `spacing/16` apart in both directions (16px). Every card in a row stretches to the tallest one | One column, `spacing/16` apart (16px) |
| Wrapping | Follows the row's own width: 900px or wider shows the chosen columns (3 or 4), 600 to 899px two across, under 600px one | One across |
| Card limit | Up to 12 cards in one grid (4 across × 3 rows at most) | Same |
| Theme | Section theme: Light, Dark or Crimson. Cards inherit it | Same |
| Related content | Two Default cards, two across, tag and title only, intro with the title "Related content" only | Stacked |
