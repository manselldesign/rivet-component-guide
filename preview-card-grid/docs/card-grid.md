# Card grid

A row of cards of one kind, with an optional intro. It gives every row of cards on a page the same setup: one kind of card, the same gaps and the same rules for wrapping, so layouts and the CMS can treat a card row as one section.

> [!note] New grid types for Feature and News cards
> Two new grid types break up pages that would otherwise be rows of same-size cards. Each works with one card type only:
> - **Dynamic:** Feature cards only
> - **Lead + list:** News cards only
>
> Every other card type uses 2, 3 or 4 across.

## What it holds

- **Intro, optional:** a tag, a title, a short description and a link, above the cards. Left or Centered
- **Grid type:** how the cards are arranged. 2 across, 3 across, 4 across, Dynamic (Feature cards only) or Lead + list (News cards only)
- **Cards:** how many cards the grid shows. The choices follow the grid type
- **In the CMS:** Grid type is Even rows, Dynamic (Feature cards) or Lead + list (News cards). With Even rows, Cards per row picks 2, 3 or 4 across
- **Card:** one card type for the whole grid: Default, Compact, Feature, News, Event or Profile. The contact card isn't part of the grid; it has its own spot in the footer block
- **Side menu:** set by the page. Beside a side menu the grid is narrower and shows fewer cards across

## Types

- **2, 3 or 4 across:** even rows of same-size cards. Any card type. Cards come in full rows: 2, 4 or 6; 3, 6 or 9; 4, 8 or 12
- **Dynamic (Feature cards only):** mixes one wide card with tall ones, so a short row of big highlights doesn't read like a list. 2, 3 or 4 cards
- **Lead + list (News cards only):** one big story on the left and a short list of stories on the right. 3 or 4 cards

## Even rows, Dynamic or Lead + list?

**Is one card more important than the rest?**

| Behind the grid | Examples | Use |
| --- | --- | --- |
| A set of equal choices people compare | Majors in an area of study, student services, admissions counselors | 2, 3 or 4 across |
| A page that's mostly cards | A Card Grid page of events or news | 2, 3 or 4 across |
| A few big topics near the top of a page | Academics, Campus life and Admissions on the home page | Dynamic |
| Three or four highlights that shouldn't look like a list | Ways to visit campus: tours, open houses, virtual visits | Dynamic |
| One top story and a few recent ones | IU Bloomington news on the home page | Lead + list |
| A school's latest news, newest first | Kelley School of Business news | Lead + list |

## Rules

- **One kind of card per grid.** Never mix card types in one row
- **Up to 12 cards in one grid.** Need more? Use a second grid with its own heading, or a Card Grid Page
- **Every card in a row is as tall as the tallest one.** Each card's meta (date, details) starts on the same line, so a longer title never leaves a gap at the bottom of one card
- **The whole card is the link,** unless the card has other links inside it. Default and Compact cards can also have no link, to highlight facts like program benefits. Keep every card in a grid linked, or none
- **The grid wraps on its own:** columns follow the row's own width, not the screen
- **Beside a side menu, 2 across at most.** A leftover card sits on its own row, left-aligned, the same width as the others
- **Themeable:** the grid picks its theme (Light, Dark or Crimson). The cards inside follow it
- **Related content** in the footer block is always a grid of two Default cards that show only the tag and the title

## On a page

- **In a section intro:** turn the grid's own intro off. The [Section intro](#section-intro-default) gives the heading
- **Width:** card rows that sit with text (Details pages, related content) stop at 920px. Card rows on Index and Card Grid pages use the full content width
- **Space above:** the page sets it. `layout/section-gap-heading` when the grid opens with its intro title, `layout/section-gap` when it doesn't. The grid has no outside space of its own
- **Headings go in order:** the intro title is an `h2` on a page, and card titles follow under it

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Cards pass contrast on the grid's theme in Light, Dark and Crimson
- **Content:** The intro title says what the cards are, like "Upcoming events"
- **Developer:** The grid is a list (`ul`), so screen readers announce how many cards there are
- **Developer:** Card titles sit one level below the intro title
- **Developer:** In Dynamic and Lead + list, the reading order matches the visual order: card 1 first, then the rest

---

## Developer spec checklist

Shared rules: no background, border or shadow on the grid itself. No outside margin. Cards keep their own specs. The CMS "Grid type" puts one modifier on the grid (`rvt-section-intro__grid`); the page template adds `--side-menu` on pages with a side menu. Columns follow the row's own width (CSS container queries), not the window.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Intro | Optional. Tag, `h2` title, description and link. Left or Centered. `spacing/responsive/xs` between the intro and the cards (32px) | `spacing/responsive/xs` (24px) |
| Gap | `spacing/16` between cards, in both directions (16px). Feature cards `spacing/4` (4px) | Same |
| 2 across | `--cols-2`. 2 cards across from 600px of row width. Cards: 2, 4 or 6 | One across |
| 3 across | `--cols-3` (same as no modifier). 2 across from 600px of row width, 3 from 900px. Cards: 3, 6 or 9 | One across |
| 4 across | `--cols-4`. 2 across from 600px of row width, 3 from 900px, 4 from 1280px. Cards: 4, 8 or 12 | One across |
| Dynamic | `--dynamic`. Feature cards only; the template sets each card's orientation from the count. 2 cards: two wide. 3: one wide, two tall below. 4: one wide, three tall below (beside a side menu: wide, two tall, wide). From 600px of row width | One card per row |
| Lead + list | `--lead-list`. News cards only, 3 or 4 cards. From 900px of row width: two equal columns, `spacing/16` apart. Card 1 is Vertical (`li.rvt-section-intro__lead`) in the left column. The other cards are Horizontal (180px square photo), stacked at the top of the right column `spacing/16` apart, with no Featured badge or tags. Every card keeps its own height: card 1 doesn't stretch to match the list, and the list doesn't stretch to match card 1. Under 900px every card stacks, card 1 first | Every card stacks, card 1 first |
| Side menu | `--side-menu`. 2 across at most (2, 3 and 4 across). A leftover card sits on its own row, left-aligned, the same width as the others. Dynamic and Lead + list keep their own rules | Not used |
| Equal heights | Every card in a row stretches to the tallest one. Vertical cards share three rows with their neighbors (CSS subgrid): picture, main text, foot. Every foot starts at the same height, so the first meta line lines up; tags flow below it. Without subgrid, the foot is pinned to the card's bottom | One card per row |
| Card limit | Up to 12 cards in one grid | Same |
| Theme | Section theme: Light, Dark or Crimson. Cards inherit it | Same |
| Related content | Two Default cards, two across, tag and title only, intro with the title "Related content" only | Stacked |
