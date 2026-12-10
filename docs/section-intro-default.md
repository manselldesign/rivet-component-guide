# Section intro – Default

## What it is
A heading block that opens a section of a page, with an optional tag, short introduction and button. The content it introduces, like a row of cards, a list or stats, sits right below it and moves with it.

- News and events on a college home page
- Featured programs on an admissions page
- A list of degrees on a school page
- Campus facts on a "Why IU" page

## When to use it
- Use it to start a new topic on a long page, like "Student life" on a campus home page
- Use it to introduce a row of cards, like recent news or featured programs
- Use it to introduce a list or a set of stats, like degrees offered or campus numbers
- Use it to point readers to a page with more, like "See all events"

## When not to use it
- Don't use it at the top of a page. Use a hero instead
- Don't use it for a small heading inside text. Use a regular heading instead
- Don't use it for the page's one big marketing message. Use a Text essay instead
- Don't stack two section intros with nothing between them

## Types

### Content
- **Card row:** Use it to show a few items side by side, like featured programs or recent news
- **List hub:** Use it for a longer list of links, like degrees and majors
- **Stat group:** Use it for a few big numbers, like class size or financial aid
- **Intro only:** Use it when the heading and introduction are enough, like a short section on a department page

### Cards
Pick one kind of card for the whole row. Don't mix kinds in one row.
- **Feature cards:** Use them for big, image-led highlights, like "Find your people"
- **News cards:** Use them for stories with a date, like campus news
- **Default cards:** Use them for resources and services, like advising or housing

### Columns
- **3 columns:** Use it for most rows. It fits three to six cards
- **2 columns:** Use it for two big items, like a pair of programs
- **4 columns:** Use it for many small items on a page with no side menu
- **Sidebar:** Use it for one item next to a bigger one, like an event beside a news story

### Alignment
- **Left:** Use it for most sections. The button sits to the right of the text on desktop
- **Centered:** Use it for short, high-level sections, like news on a home page

### Optional parts
- **Tag:** a short label above the title, like "Admissions"
- **Body:** one or two sentences of introduction
- **Button:** one link to see more
- Add only the parts you have content for

## Writing tips
- Keep titles under 40 characters
- Keep the introduction to two short sentences
- Write button labels that say where they go, like "See all events"
- Use one button only. Put extra links in the content below
- Don't repeat the page title in the section title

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
| Meta | `tag/sm/caps` (12 / 16px, weight 350, Roboto Mono, tracking `--rvt-font-tracking-xl`, all caps), `text/brand`, `spacing/4` (4px) below | Same |
| Title | `display/md/strong` (36 / 40px, weight 700, width 110% `--rvt-font-width-semi-expanded`), `text/brand`, up to 920px wide | `display/md/strong` (23 / 28px), `text/brand`, full width |
| Body | `body/base/regular` (18 / 28px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`, up to 800px wide (`layout/reading-width`), `spacing/responsive/3xs` (16px) above | `body/base/regular` (16 / 24px), `spacing/responsive/3xs` (12px) above, full width |
| Gap, text to button | Left: `spacing/responsive/2xl` (64px), side by side, button bottom-aligned with the text. Centered: `spacing/responsive/xs` (32px), stacked | `spacing/responsive/xs` (24px), stacked |
| Button | `rvt-link`, Normal, Extra-large: 48px tall (`component/button/height-xl`), `spacing/16` (16px) sides, `action/lg/strong` (16 / 24px, weight 600, width 110%), `text/accent`, 1px `border/accent` drawn inside, 16px arrow `spacing/8` (8px) after the label | Same |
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
| Card padding | `spacing/24` (24px) all sides | Same |
