# Section intro – Default

## What it is
A heading block that opens a section of a page, with an optional tag, short introduction and button. The content it introduces sits right below and moves with it.

- News and events on a college home page
- Featured programs on an admissions page
- A list of degrees on a school page
- Campus facts on a "Why IU" page

## When to use it
- Start a new topic on a long page, like "Student life" on a campus home page
- Introduce a row of cards, like recent news or featured programs
- Introduce a list or a set of stats, like degrees offered or campus numbers
- Point readers to a page with more, like "See all events"

## When not to use it
- At the top of a page. Use a hero instead
- A small heading inside text. Use a regular heading instead
- The page's one big marketing message. Use a Text essay instead
- Two section intros with nothing between them

## Types

### Content
- **Card row:** Show a few items side by side, like featured programs or recent news
- **List hub:** A longer list of links, like degrees and majors
- **Stat group:** A few big numbers, like class size or financial aid
- **Intro only:** When the heading and introduction are enough, like a short section on a department page

### Cards
One kind of card for the whole row. Never mix kinds.
- **Feature cards:** Big, image-led highlights, like "Find your people"
- **News cards:** Stories with a date, like campus news
- **Default cards:** Resources and services, like advising or housing

### Grid layout (Feature cards)
- **Dynamic:** Mixes wide and tall cards, so a short row of big highlights doesn't look like a list. Up to 4 cards. Suggested on Index pages
- **All vertical:** Same-size cards in even rows. Up to 12 cards. Suggested on Card grid pages

### Columns
- **3 columns:** Most rows. It fits three to six cards
- **2 columns:** Two big items, like a pair of programs
- **4 columns:** Many small items on a page with no side menu
- **Sidebar:** One item next to a bigger one, like an event beside a news story

### Alignment
- **Left:** Most sections. The button sits to the right of the text on desktop
- **Centered:** Short, high-level sections, like news on a home page

### Optional parts
- **Tag:** a short label above the title, like "Admissions"
- **Body:** one or two sentences of introduction
- **Button:** one link to see more
- Add only the parts you have content for

## Writing tips
- **Title:** Under 40 characters
- **Introduction:** Two short sentences
- **Button:** Say where it goes, like "See all events"
- **One button only:** Put extra links in the content below
- **No repeats:** Don't repeat the page title in the section title

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and buttons pass contrast in Light, Dark and Crimson
- **Content:** The title says what the section is about
- **Developer:** The title sits in the page's heading order
- **Developer:** Cards in the intro follow the same rules as cards: one link each, named by the title

---

## Developer spec checklist

Shared rules: the section intro has no outside space. The page sets the space above and below it (see the layout spacing rules). The tag, title and body are the shared intro block, also used by List hub (Text with links), so a change to one changes both. The intro and its content are one unit, so a CMS editor can't separate them. The content area holds one card row, one `rvt-list-hub` or one `rvt-stat-group`, or nothing. The button is `rvt-link`, sized to its label on Desktop and Mobile.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Section padding | None (`spacing/0`). The page sets the space around it | Same |
| Meta | `tag/sm/caps` (12 / 16px, weight 350, Roboto Mono, tracking `font/tracking/xl`, all caps), `text/brand`, `spacing/4` (4px) below | Same |
| Title | `display/md/strong` (36 / 40px, weight 700, width 110% `font/width/semi-expanded`), `text/brand`, up to 920px wide | `display/md/strong` (23 / 28px), `text/brand`, full width |
| Body | `body/base/regular` (18 / 28px, weight 350, width 110% `font/width/semi-expanded`), `text/default`, up to 800px wide (`layout/reading-width`), `spacing/responsive/3xs` (16px) above | `body/base/regular` (16 / 24px), `spacing/responsive/3xs` (12px) above, full width |
| Gap, text to button | Left: `spacing/responsive/2xl` (64px), side by side, button bottom-aligned with the text. Centered: `spacing/responsive/xs` (32px), stacked | `spacing/responsive/xs` (24px), stacked |
| Button | `rvt-link`, Normal, Large: 48px tall (`component/button/height-lg`), `spacing/16` (16px) sides, `action/lg/strong` (16 / 24px, weight 600, width 110%), `text/accent`, 1px `border/accent` drawn inside, 16px arrow `spacing/8` (8px) after the label | Same |
| Gap, intro to content | `spacing/responsive/xs` (32px) | `spacing/responsive/xs` (24px) |
| Intro hidden | Content starts at the top, no space above | Same |
| Content hidden | Intro only, no space below | Same |

### Card row

The card row is part of the section intro, not a component editors pick on its own. Every card in a row is the same kind: `rvt-card` (Vertical, Image, Outlined), `rvt-card-feature` (Vertical, Image) or `rvt-card-news` (Vertical, Image, Outlined). Cards drop the Featured badge and tags. Each card fills its cell, and cards in a row share the tallest card's height. Use CSS grid.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Gap between cards, rows and columns | `spacing/16` (16px) | `spacing/16` (16px) |
| Columns | Follow the row's own width, not the window: 1 under 600px, 2 from 600px, 3 from 900px, 4 from 1280px (4-column rows only) | 1 |
| Sidebar | From 900px of row width: 1/3 + 2/3 (`1fr 2fr`). The wide cell holds a horizontal `rvt-card` | 1, stacked |
| Leftover card | Wraps below, flush left, the same width as the others | Full width |
| Feature cards, All vertical | Every card Vertical. The column rules above | 1 |
| Feature cards, Dynamic (`rvt-section-intro__grid--dynamic`) | The template sets each card's orientation from the count. 1 or 2 cards: Horizontal, one per row. 3: Horizontal, Vertical, Vertical; from 600px of row width card 1 runs across the top, cards 2 and 3 sit side by side. 4: Horizontal, Vertical, Vertical, Horizontal; cards 1 and 4 run across, 2 and 3 side by side. On a page with no side navigation, from 900px: card 1 across, cards 2, 3 and 4 three across | 1, every card |
| Gap, feature cards | `spacing/4` (4px) | `spacing/4` (4px) |
| Card padding | `spacing/24` (24px) all sides | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/section-intro) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Title** | 36/40, 750, 87.5%; mobile 27/29.2 (fluid, not whole pixels) | `display/md/strong` 36/40 desktop, 23/28 mobile, 700, width 100% | Weight 700, width 100%, snap mobile to 23/28 |
| **Eyebrow** | 1.44px tracking | `tag/sm/caps` 2px | Add a 2px tracking token: affects every eyebrow |
| **Description, centred** | 18px | `body/sm/regular` 16/24 | Smaller in centred layout |
| **Left layout** | Stacked, max 690px | Title column and description column side by side, 64px gap (`spacing/responsive/2xl`) | Two-column left layout |
| **Space above buttons** | 40px | 32px desktop, 24px mobile (`spacing/responsive/xs`) | Reduce |
| **Buttons** | 40px links | Link Size=Xl, 48px | Use 48px links |
