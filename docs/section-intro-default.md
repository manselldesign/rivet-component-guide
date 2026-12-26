# Section intro – Default

## What it is
A heading block that opens a section of a page, with an optional eyebrow, short introduction and button.

- "Student life" on a campus home page
- A section that opens with a video or an accordion
- A short section on a department page
- "See all events" at the start of an events section

## When to use it
- Start a new topic on a long page, like "Student life" on a campus home page
- Introduce content that has no heading of its own, like a video or an accordion
- Point readers to a page with more, like "See all events"

## When not to use it
- At the top of a page. Use a hero instead
- A small heading inside text. Use a regular heading instead
- The page's one big marketing message. Use a Text essay instead
- Above a card grid. Turn on the [Card grid](#card-grid)'s own intro instead
- Above a list hub. Use the [List hub](#list-hub) Text with links type instead
- Two section intros with nothing between them

## Types

### Alignment
- **Left:** Most sections. The button sits to the right of the text on desktop
- **Centered:** Short, high-level sections, like a welcome on a home page

### Optional parts
- **Eyebrow:** a short label above the title, like "Admissions"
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
| What moves | The whole intro (eyebrow, title, description and button) rises as one block |
| Everything else | The shared scroll reveal: trigger, motion, order, reduced motion, fallbacks and screen readers. See [Motion](#motion) in Foundations |

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and buttons pass contrast in Light, Dark and Crimson
- **Content:** The title says what the section is about
- **Developer:** The title sits in the page's heading order

---

## Developer spec checklist

**Shared rules**

- **Outside space:** none. The page sets the space above and below it (see the layout spacing rules)
- **Stands alone:** nothing goes inside it. What it introduces is the next component on the page
- **Intro block:** the eyebrow, title and body are the shared intro block, also used by the Card grid intro and List hub (Text with links), so a change to one changes all three
- **Button:** `rvt-link`, sized to its label on Desktop and Mobile

| Element | Desktop | Mobile |
| --- | --- | --- |
| Section padding | None (`spacing/0`). The page sets the space around it | Same |
| Eyebrow | `tag/sm/caps` (12 / 16px, weight 350, Roboto Mono, tracking `font/tracking/xl`, all caps), `text/brand`, `spacing/4` (4px) below | Same |
| Title | `display/md/strong` (42 / 48px, weight 700, width 100% `font/width/normal`), tracking `font/tracking/tight` (−0.5px), `text/brand`, up to 920px wide | `display/md/strong` (23 / 28px), `text/brand`, full width |
| Body | `body/base/regular` (18 / 28px, weight 350, width 110% `font/width/semi-expanded`), `text/default`, up to 800px wide (`layout/reading-width`), `spacing/12` (12px) above | `body/base/regular` (16 / 24px), `spacing/12` (12px) above, full width |
| Gap, text to button | Left: `spacing/responsive/2xl` (64px), side by side, button bottom-aligned with the text. Centered: `spacing/responsive/xs` (32px), stacked | `spacing/responsive/xs` (24px), stacked |
| Button | `rvt-link`, Normal, Large: 48px tall (`component/button/height-large`), `spacing/16` (16px) sides, `action/lg/strong` (16 / 24px, weight 600, width 110%), `text/accent`, 1px `border/accent` drawn inside, 16px arrow `spacing/8` (8px) after the label | Same |
| Button hidden | No gap left where the button was | Same |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/section-intro) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Title** | 36/40, 750, 87.5%; mobile 27/29.2 (fluid, not whole pixels) | `display/md/strong` 42/48 desktop, 23/28 mobile, 700, width 100%, −0.5px tracking | Bigger desktop (36 → 42), weight 700, width 100%, snap mobile to 23/28 |
| **Eyebrow** | 1.44px tracking | `tag/sm/caps` 2px | Add a 2px tracking token: affects every eyebrow |
| **Description, centred** | 18px | `body/sm/regular` 16/24 | Smaller in centred layout |
| **Left layout** | Stacked, max 690px | Title column and description column side by side, 64px gap (`spacing/responsive/2xl`) | Two-column left layout |
| **Space above buttons** | 40px | 32px desktop, 24px mobile (`spacing/responsive/xs`) | Reduce |
| **Buttons** | 40px links | Large link, 48px | Use 48px links |
