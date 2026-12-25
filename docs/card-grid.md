# Card grid

> [!note] New grid types for Feature and News cards
> Two new grid types break up pages that would otherwise be rows of same-size cards. Each works with one card type only:
> - **Dynamic:** Feature cards only
> - **Lead + list:** News cards only
>
> Every other card type uses 2, 3 or 4 across.

## What it is

A row of cards of one kind, with an optional intro. It gives every row of cards on a page the same setup: one kind of card, the same gaps and the same rules for wrapping, so layouts and the CMS can treat a card row as one section.

- Majors in an area of study, three across
- Upcoming events or news on a Card Grid page
- Academics, Campus life and Admissions near the top of the home page
- Related content at the bottom of a Details page

## When to use it

- A set of equal choices people compare, like student services or admissions counselors
- A page that's mostly cards, like a Card Grid page of events
- A few big highlights or one top story with recent ones, using Dynamic or Lead + list

## When not to use it

- More than 12 cards. Add a second grid with its own heading, or use a Card Grid page
- Cards of different kinds. Each grid holds one card type
- A contact card. It has its own spot in the footer block
- A heading with no cards. Use a [Section intro](#section-intro-default)

### What it holds

- **Intro, optional:** an eyebrow, a title, a short description and a link, above the cards. It's the [Section intro](#section-intro-default) placed inside the grid, so section headings match across the page. The intro sets its own alignment (Left or Centered) and link; the grid only turns it on or off
- **Grid type:** how the cards are arranged. 2 across, 3 across, 4 across, Dynamic (Feature cards only) or Lead + list (News cards only)
- **Cards:** how many cards the grid shows. The choices follow the grid type
- **In the CMS:** Grid type is Even rows, Dynamic (Feature cards) or Lead + list (News cards). With Even rows, Cards per row picks 2, 3 or 4 across
- **Card:** one card type for the whole grid: Default, Compact, Feature, News, Event or Profile. The contact card isn't part of the grid; it has its own spot in the footer block
- **Side menu:** set by the page. Beside a side menu the grid is narrower and shows fewer cards across

## Types

- **2, 3 or 4 across:** even rows of same-size cards. Any card type. Cards come in full rows: 2, 4 or 6; 3, 6 or 9; 4, 8 or 12
- **4 across is for full-width rows only:** pages with no side menu, where the row is 1280px wide or more. In narrower rows, like the Details page text column, use 2 across. Four cards then sit 2 and 2, never 3 plus 1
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
- **Beside a side menu, 2 across at most.** A leftover card sits on its own row, left-aligned, the same width as the others. News cards are the exception: 3 across when there's room
- **Themeable:** the grid picks its theme (Light, Dark or Crimson). The cards inside follow it
- **Related content** in the footer block is always a grid of two Default cards that show only the tag and the title

## Writing tips

- **Intro title:** Says what the cards are, like "Upcoming events" or "Related content". Under 40 characters
- **Intro description:** Two short sentences at most
- **Intro button:** Says where it goes, like "See all events"
- **Links:** Link every card in a grid, or none. Default and Compact cards with no link work for facts, like program benefits
- **Cards:** Follow the writing tips on each card's own page

## On a page

- **Heading:** use the grid's own intro, not a separate [Section intro](#section-intro-default) above it. The heading has to travel with the cards, since CMS editors can't group two components
- **Width:** card rows that sit with text (Details pages, related content) stop at 920px. Card rows on Index and Card Grid pages use the full content width
- **Space above:** the page sets it. `layout/section-gap-heading` when the grid opens with its intro title, `layout/section-gap` when it doesn't. The grid has no outside space of its own
- **Headings go in order:** the intro title is an `h2` on a page, and card titles follow under it

## Animation

> [!warning] Developer review needed
> Can this be built without doing accessibility harm? Please confirm before building it, and flag anything that should change.
> 
> **Why animate?** A little motion brings key parts of the page to life in a simple way. It also gets ahead of stakeholder requests to "make it move" by giving them one approved pattern.

The intro and each card rise into place once, as they scroll into view. Proposed until the IU accessibility review.

| Part | Behavior |
| --- | --- |
| Trigger | Starts when it is 10% of a screen from scrolling into view (`IntersectionObserver`, `rootMargin: 0px 0px 10% 0px`). Plays once and never replays on scroll |
| What moves | The intro rises as one block, then each card rises on its own. The grid, its lines and its spacing never change. Parts with their own animation keep it, so nothing moves twice |
| Motion | Rises from 24px below and fades in, from `translateY(24px)` and opacity 0 to its resting place, 0.6s, `cubic-bezier(.22, 1, .36, 1)`. Transform and opacity only, so nothing around it shifts |
| Order | Blocks that come into view together follow in reading order, 0.12s apart, at most 3 steps (0.36s) |
| Already on screen | Anything on screen when the page opens just shows, with no motion |
| Jumps and keyboard | After a jump (a link to a section, or find-in-page) and on keyboard focus, it shows at once with no motion |
| Reduced motion | With `prefers-reduced-motion: reduce`: nothing is hidden, and nothing moves or fades |
| Fallbacks | Without JavaScript or `IntersectionObserver`, and when printing, everything shows at once |
| Screen readers | Content is in the page from the start, so screen readers read it whether or not it has come in |

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Cards pass contrast on the grid's theme in Light, Dark and Crimson
- **Content:** The intro title says what the cards are, like "Upcoming events"
- **Developer:** The grid is a list (`ul`), so screen readers announce how many cards there are
- **Developer:** Card titles sit one level below the intro title
- **Developer:** In Dynamic and Lead + list, the reading order matches the visual order: card 1 first, then the rest

---

## Developer spec checklist

### Options at a glance

Build every option below. The CMS and the page template set them, so editors never pick classes.

| Option | Values | Card types | Number of cards | Class | Set by |
| --- | --- | --- | --- | --- | --- |
| **Grid type** | 2 across | Any | 2, 4 or 6 | `--cols-2` | CMS: Cards per row 2 (Even rows) |
| | 3 across (default) | Any | 3, 6 or 9 | `--cols-3` (or no modifier) | CMS: Cards per row 3 (Even rows) |
| | 4 across | Any | 4, 8 or 12 | `--cols-4` | CMS: Cards per row 4 (Even rows) |
| | Dynamic | Feature only | 2, 3 or 4 | `--dynamic` | CMS: Grid type Dynamic |
| | Lead + list | News only | 3 or 4 | `--lead-list` | CMS: Grid type Lead + list |
| **Card** | Default, Compact, Feature, News, Event, Profile | One type per grid | | The card's own class | CMS: Card type |
| **Card source** | Pick cards / Automatic page feed | Any | Feed: 1, 2 or 3 full rows | | CMS: Card source, Number of rows |
| **Side menu** | On / Off | Any | | `--side-menu` | The page template |
| **Intro** | On / Off | Any | | | CMS: Show intro? |
| **Intro alignment** | Left / Centered. An option of the intro, not the grid | Any | | On the intro: `rvt-section-intro--left` / `--centered` | CMS: Alignment (under Show intro?) |
| **Intro link** | On / Off. One Normal, Large link beside the intro, aligned right. An option of the intro, not the grid | Any | | | CMS: Show button? (under Show intro?) |
| **Theme** | Light, Dark, Crimson | Any | | The section's theme class | CMS: section theme |

**Shared rules**

- **Grid:** no background, border or shadow, and no outside margin
- **Cards:** keep their own specs
- **Structure:** `rvt-card-grid` holds the optional intro (the shared `rvt-section-intro` block, the same markup as a Section intro) and then the cards list, `ul.rvt-card-grid__list` with one `li` per card
- **Modifiers:** the CMS "Grid type" puts one modifier on the list (`rvt-card-grid__list--cols-3`, `--dynamic`, `--lead-list`). The page template adds `--side-menu` on pages with a side menu
- **Columns:** follow the row's own width (CSS container queries), not the window

| Element | Desktop | Mobile |
| --- | --- | --- |
| Intro | Optional. Eyebrow, `h2` title, description and link. Left or Centered. The shared intro block, the same as the Section intro: title `display/md/strong`, tracking `font/tracking/tight` (−0.5px), `spacing/12` (12px) above the description. `spacing/responsive/xs` between the intro and the cards (32px) | `spacing/responsive/xs` (24px) |
| Gap | `spacing/16` between cards, in both directions (16px). Feature cards `spacing/4` (4px). News cards: rows `spacing/48` apart (48px, date to the next photo); columns stay `spacing/16`. Lead + list keeps `spacing/16` | Same; News cards `spacing/48` apart |
| 2 across | `--cols-2`. 2 cards across from 600px of row width. Cards: 2, 4 or 6 | One across |
| 3 across | `--cols-3` (same as no modifier). 2 across from 600px of row width, 3 from 900px. Cards: 3, 6 or 9 | One across |
| 4 across | `--cols-4`. 2 across from 600px of row width, 3 from 900px, 4 from 1280px. Cards: 4, 8 or 12 | One across |
| Dynamic | `--dynamic`. Feature cards only; the template sets each card's orientation from the count. 2 cards: two wide. 3: one wide, two tall below. 4: one wide, three tall below (beside a side menu: wide, two tall, wide). From 600px of row width | One card per row |
| Lead + list | `--lead-list`. News cards only, 3 or 4 cards. From 900px of row width: two equal columns, `spacing/16` apart. Card 1 is Vertical (`li.rvt-card-grid__lead`) in the left column. The other cards are Horizontal (180px square photo), stacked at the top of the right column `spacing/16` apart, with no Featured badge or tags. Every card keeps its own height: card 1 doesn't stretch to match the list, and the list doesn't stretch to match card 1. Under 900px every card stacks, card 1 first | Every card stacks, card 1 first |
| Side menu | `--side-menu`. 2 across at most (2, 3 and 4 across). A leftover card sits on its own row, left-aligned, the same width as the others. News cards (open, no box): the normal column rule instead, 3 across from 900px of row width (3 and 4 across). Dynamic and Lead + list keep their own rules | Not used |
| Equal heights | Every card in a row stretches to the tallest one. Vertical cards share three rows with their neighbors (CSS subgrid): picture, main text, foot. Every foot starts at the same height, so the first meta line lines up; tags flow below it. Without subgrid, the foot is pinned to the card's bottom. News cards are open (no box), so each date sits right under its own title instead | One card per row |
| Card limit | Up to 12 cards in one grid | Same |
| Theme | Section theme: Light, Dark or Crimson. Cards inherit it | Same |
| Related content | Two Default cards, two across, tag and title only, intro with the title "Related content" only | Stacked |

### Build checklist

Check each one in the build before marking the card grid done.

- [ ] 2, 3 and 4 across, each at its full card counts (2, 4, 6 / 3, 6, 9 / 4, 8, 12)
- [ ] Columns change with the grid's own width, not the window: 2 across from 600px, 3 from 900px, 4 from 1280px
- [ ] Dynamic with 2, 3 and 4 Feature cards, with and without a side menu
- [ ] Lead + list with 3 and 4 News cards; stacks below 900px of row width
- [ ] Side menu: 2 across at most; a leftover card sits alone on the left at the same width. News: 3 across from 900px of row width
- [ ] News rows `spacing/48` apart; each date right under its title
- [ ] Every card type: Default, Compact, Feature, News, Event, Profile
- [ ] Equal heights: cards in a row match the tallest, and the first meta line lines up across the row
- [ ] Gap 16px, Feature cards 4px
- [ ] Intro on and off, Left and Centered, link on and off
- [ ] Mobile: one card across (Dynamic and Lead + list stack in order, card 1 first)
- [ ] Up to 12 cards; Light, Dark and Crimson
- [ ] Reading order matches the visual order; the grid is a `ul`

### Before and after: sandbox vs. design

Checked against the sandbox build on December 20, 2026, at 375 to 1536px wide. The sandbox has no card grid, only two general grids: [`rvt-grid`](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/grid) and `rvt-card-grid` (used on its Card grid layout pages). [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Component** | Two general grids: `rvt-grid` (`--2`, `--3`, `--4`, `--sidebar`, `--collapse`) and `rvt-card-grid` (auto-fit columns) | One card grid with the options above | Build one card grid component; keep `rvt-grid` for page layout only |
| **Intro** | Not part of either grid. Section intro has no card slot | Optional intro in the grid (eyebrow, `h2` title, description, link; Left or Centered), `spacing/responsive/xs` above the cards (32px, 24px on Mobile) | Add the optional intro |
| **Gap** | `rvt-grid`: 24px (`--rvt-spacing-md`), 32px from 1024px (`--rvt-spacing-lg`). `rvt-card-grid`: 40px (`--rvt-spacing-xl`), Feature cards 16px (`--rvt-spacing-sm`) | 16px (`spacing/16`) both ways; Feature cards 4px (`spacing/4`) | Use `--rvt-spacing-sm`; Feature cards `--rvt-spacing-xxs` |
| **What the columns follow** | The window (`rvt-grid` media queries at 800, 1024 and 1280px, `--rvt-breakpoint-md/lg/xl`), or auto-fit with a 22rem (352px) minimum card (`rvt-card-grid`) | The grid's own width: 2 across from 600px, 3 from 900px, 4 from 1280px | Use container queries on the grid |
| **2, 3 and 4 across** | `--2`: 2 from 800px. `--3`: 2 from 800, 3 from 1024. `--4`: 2 from 800, 3 from 1024, 4 from 1280 (window widths) | `--cols-2`, `--cols-3`, `--cols-4` with the grid-width steps above | Rename the modifiers and switch to grid-width steps |
| **Number of cards** | Any number | Full rows only (2, 4, 6 / 3, 6, 9 / 4, 8, 12); up to 12 | Limit the counts in the template |
| **Dynamic (Feature cards)** | Not built | `--dynamic`: 2 cards = two wide; 3 = one wide, two tall; 4 = one wide, three tall (beside a side menu: wide, two tall, wide). From 600px of grid width | Build the Dynamic type |
| **Lead + list (News cards)** | Not built. The sandbox News page lists News cards in even rows | `--lead-list`: 3 or 4 News cards. From 900px: two equal columns, card 1 Vertical on the left, the rest Horizontal (180px photo) stacked on the right, `spacing/16` apart | Build the Lead + list type |
| **Side menu** | Not built | `--side-menu`: 2 across at most; a leftover card sits alone on the left at the same width. News cards: 3 across from 900px of row width | Add the side menu modifier |
| **News rows** | `rvt-card-grid`: 40px (`--rvt-spacing-xl`) between rows | `spacing/48` between rows of News cards (date to the next photo); columns `spacing/16` | Give News grids their own row gap |
| **Equal heights** | Each card fills the row height (`height: 100%`), but text rows inside cards don't line up | Cards share three rows (picture, main text, foot) with CSS subgrid, so every first meta line starts at the same height | Add the subgrid rows |
| **Extra grid types** | `--sidebar` (1/3 + 2/3) and `--collapse` (no gap) | Not part of the card grid | Keep them on `rvt-grid` for page layout; don't use them for cards |

## CMS suggestions

Suggestions for how the card grid's fields could work in the WCMS (Cascade CMS), top to bottom. Fields marked ↳ only appear after the choice above them is turned on.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge">Yes</span> | | Pick its theme in the Theme field below |
| Theme | Dropdown: Light, Crimson | <span class="rvt-badge">Required</span> | Light for most sections. Crimson for the one or two that matter most |
| Show intro? | Checkbox | | A heading and a sentence or two above the cards |
| ↳ Alignment | Radio: Left, Centered | | Left for most sections. Centered for short, high-level ones |
| ↳ Eyebrow | Text | | 1–2 words |
| ↳ Title | Text | <span class="rvt-badge">Required</span> | Under 40 characters. Says what the cards are |
| ↳ Teaser | Rich text: bold, italic, link | | About 40 words at most |
| ↳ Show button? | Checkbox | | One link to see more, like "All news" |
| ↳ Label, Link | Text, Link chooser | <span class="rvt-badge">Required</span> | Start the label with a verb |
| Cards per row | Radio: 2, 3, 4 | | Even rows only. Full rows: 2, 4 or 6 / 3, 6 or 9 / 4, 8 or 12 |
| Card source | Radio: Pick cards, Automatic page feed | | A feed lists pages from a folder, newest first |
| ↳ Card type | Dropdown | <span class="rvt-badge">Required</span> | One type for every card in the grid |
| ↳ Grid type (Feature cards) | Radio: Dynamic, Even rows | | Dynamic mixes wide and tall cards, 2 to 4 |
| ↳ Grid type (News cards) | Radio: Lead + list, Even rows | | Lead + list puts one top story beside a short list, 3 or 4 |
| ↳ Cards | Repeatable group | <span class="rvt-badge">Required</span> | Dynamic 2 to 4, Lead + list 3 or 4, Even rows full rows up to 12 |
| ↳ Folder | Link chooser | <span class="rvt-badge">Required</span> | Feed only. Pages in this folder become cards |
| ↳ Number of rows | Dropdown: 1, 2, 3 | <span class="rvt-badge">Required</span> | Feed only. Cards = rows × cards per row |

**Card type dropdown.**

| Option | Note in the dropdown |
| --- | --- |
| Feature | Large card for a topic or category, like an area of study |
| Default | All-purpose card for pages, programs, resources or highlights |
| News | A story or announcement, with its date |
| Event | An upcoming event, with its date, time and place |
| Profile | A person, like a faculty or staff member |
| Compact | Smaller card for highlights, like program benefits, or a few quick links |

### On layouts

| Layout | What changes |
| --- | --- |
| Index Page | Suggested: Feature cards, Dynamic, with an intro |
| Card Grid Page | Card types: Category, images and Category, stickers (Feature cards), Default, Event, News, Profile. One card type for the whole page |
| Details Page and Profile Details Page | Stops at 920px. Suggested: News or Compact, two or three across, no intro |
| Every layout | Related content in the footer block: two Default cards, tag and title only |

### Set by the template (no fields)

- Side menu: the page template adds it; 2 across at most beside a side menu
- Columns follow the grid's own width; phones show one card per row
- Equal card heights, gaps and the leftover-card rule
- Feeds always use even rows (no Dynamic or Lead + list)

### Developer notes

| Field | Cascade field | Identifier |
| --- | --- | --- |
| Theme | Dropdown | `theme` |
| Show intro? | Checkbox | `showIntro` |
| Alignment | Radio | `introAlignment` |
| Eyebrow, Title, Teaser | Text, Text, WYSIWYG | `introEyebrow`, `introTitle`, `introTeaser` |
| Show button? | Checkbox, group of Label + Link | `showLinks`, `links` |
| Cards per row | Radio | `cardsPerRow` |
| Card source | Radio | `source` |
| Card type | Dropdown | `cardType` |
| Grid type | Radio | `gridLayout` |
| Cards | Group, multiple | `cards` |
| Folder | Link chooser | `folder` |
| Number of rows | Dropdown | `rows` |
