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
- **Card grid:** Show a few items side by side, like featured programs or recent news
- **List hub:** A longer list of links, like degrees and majors
- **Stat group:** A few big numbers, like class size or financial aid
- **Intro only:** When the heading and introduction are enough, like a short section on a department page

### Cards
One kind of card for the whole grid. Never mix kinds. The [Card grid](#card-grid) sets the grid type and how many cards show.
- **Feature cards:** Big, image-led highlights, like "Find your people". Dynamic mixes wide and tall cards
- **News cards:** Stories with a date, like campus news. Lead + list puts one top story beside a short list
- **Default cards:** Resources and services, like advising or housing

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

## Animation

> [!warning] Developer review needed
> Can this be built without doing accessibility harm? Please confirm before building it, and flag anything that should change.
> 
> **Why animate?** A little motion brings key parts of the page to life in a simple way. It also gets ahead of stakeholder requests to "make it move" by giving them one approved pattern.

The intro rises into place once, as it scrolls into view. Proposed until the IU accessibility review.

| Part | Behavior |
| --- | --- |
| Trigger | Starts when it is 10% of a screen from scrolling into view (`IntersectionObserver`, `rootMargin: 0px 0px 10% 0px`). Plays once and never replays on scroll |
| What moves | The intro (eyebrow, title, description and buttons) rises as one block. Cards under it each rise on their own, like the Card grid. Parts with their own animation, like the stat group, keep it |
| Motion | Rises from 24px below and fades in, from `translateY(24px)` and opacity 0 to its resting place, 0.6s, `cubic-bezier(.22, 1, .36, 1)`. Transform and opacity only, so nothing around it shifts |
| Order | Blocks that come into view together follow in reading order, 0.12s apart, at most 3 steps (0.36s) |
| Already on screen | Anything on screen when the page opens just shows, with no motion |
| Jumps and keyboard | After a jump (a link to a section, or find-in-page) and on keyboard focus, it shows at once with no motion |
| Reduced motion | With `prefers-reduced-motion: reduce`: nothing is hidden, and nothing moves or fades |
| Fallbacks | Without JavaScript or `IntersectionObserver`, and when printing, everything shows at once |
| Screen readers | Content is in the page from the start, so screen readers read it whether or not it has come in |

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and buttons pass contrast in Light, Dark and Crimson
- **Content:** The title says what the section is about
- **Developer:** The title sits in the page's heading order
- **Developer:** Cards in the intro follow the same rules as cards: one link each, named by the title

---

## Developer spec checklist

**Shared rules**

- **Outside space:** none. The page sets the space above and below it (see the layout spacing rules)
- **Intro block:** the tag, title and body are the shared intro block, also used by List hub (Text with links), so a change to one changes both
- **One unit:** the intro and its content are one unit, so a CMS editor can't separate them
- **Content area:** one `rvt-card-grid` (intro off), one `rvt-list-hub` or one `rvt-stat-group`, or nothing
- **Button:** `rvt-link`, sized to its label on Desktop and Mobile

| Element | Desktop | Mobile |
| --- | --- | --- |
| Section padding | None (`spacing/0`). The page sets the space around it | Same |
| Meta | `tag/sm/caps` (12 / 16px, weight 350, Roboto Mono, tracking `font/tracking/xl`, all caps), `text/brand`, `spacing/4` (4px) below | Same |
| Title | `display/md/strong` (36 / 40px, weight 700, width 100% `font/width/normal`), tracking `font/tracking/tight` (−0.5px), `text/brand`, up to 920px wide | `display/md/strong` (23 / 28px), `text/brand`, full width |
| Body | `body/base/regular` (18 / 28px, weight 350, width 110% `font/width/semi-expanded`), `text/default`, up to 800px wide (`layout/reading-width`), `spacing/12` (12px) above | `body/base/regular` (16 / 24px), `spacing/12` (12px) above, full width |
| Gap, text to button | Left: `spacing/responsive/2xl` (64px), side by side, button bottom-aligned with the text. Centered: `spacing/responsive/xs` (32px), stacked | `spacing/responsive/xs` (24px), stacked |
| Button | `rvt-link`, Normal, Large: 48px tall (`component/button/height-large`), `spacing/16` (16px) sides, `action/lg/strong` (16 / 24px, weight 600, width 110%), `text/accent`, 1px `border/accent` drawn inside, 16px arrow `spacing/8` (8px) after the label | Same |
| Gap, intro to content | `spacing/responsive/xs` (32px) | `spacing/responsive/xs` (24px) |
| Intro hidden | Content starts at the top, no space above | Same |
| Content hidden | Intro only, no space below | Same |

### Card grid

The content area holds an `rvt-card-grid` with its own intro off, so the section intro is the only heading. Grid types, card counts, columns, gaps and equal heights all follow the [Card grid](#card-grid) spec.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Card grid | `rvt-card-grid`, intro off. Any grid type and card count from the Card grid spec | Same |
| Cards | Feature, News or Default. One kind per grid | Same |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/section-intro) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Title** | 36/40, 750, 87.5%; mobile 27/29.2 (fluid, not whole pixels) | `display/md/strong` 36/40 desktop, 23/28 mobile, 700, width 100%, −0.5px tracking | Weight 700, width 100%, snap mobile to 23/28 |
| **Eyebrow** | 1.44px tracking | `tag/sm/caps` 2px | Add a 2px tracking token: affects every eyebrow |
| **Description, centred** | 18px | `body/sm/regular` 16/24 | Smaller in centred layout |
| **Left layout** | Stacked, max 690px | Title column and description column side by side, 64px gap (`spacing/responsive/2xl`) | Two-column left layout |
| **Space above buttons** | 40px | 32px desktop, 24px mobile (`spacing/responsive/xs`) | Reduce |
| **Buttons** | 40px links | Large link, 48px | Use 48px links |
