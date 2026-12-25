# Card-event

## What it is
Previews one event, like a lecture, open house or performance, with its date, time and place, and links to the full event page.

- Upcoming events on a department home page
- Event listings and calendar pages
- Lecture series or performance seasons
- Related events at the end of a news story

## When to use it
- List upcoming events, like on a department or calendar page
- When each event has its own page with full details
- When people need the date, time and place at a glance

## When not to use it
- A resource, service or program. Use the Default card instead
- A news story about an event that already happened. Use the News card instead
- A deadline with no time or place, like an application due date
- Extra links or buttons inside a card. The whole card is already the link

## Image, Date or Plain?
**What do you have to show for the event?**

| Behind the card | Examples | Use |
| --- | --- | --- |
| A good photo of the event itself | The spring football game, a theater performance | Image |
| A photo of the speaker or venue | A guest lecture, an open house at the welcome center | Image |
| No photo, and the date is what people plan around | Admitted student day, commencement | Date |
| A one-time session people need to save the date for | New student orientation, a registration info night | Date |
| A long list of similar events | Weekly FAFSA workshops, daily campus tours | Plain |
| A few events in a tight space | Related events beside a news story | Plain |

## Types

### Layout
- **Image:** When you have a good photo of the event, speaker or venue
- **Date:** When there's no photo. A large calendar tile shows the month, day and year
- **Plain:** In long lists, like a weekly events feed, where images would slow people down

### Style
- Outlined is the main style. Save Raised for cards that need to stand out
- **Outlined:** A thin border. Use it for most cards, in grids and lists
- **Raised:** A soft shadow. Use it for a featured item, or to lift a card off a colored or busy background

### Orientation
- **Vertical:** In grids of two to four cards across
- **Horizontal:** In a single-column list of events. It stacks to vertical on phones

### Optional parts
- **Details:** Include only what you have: badge, tag, date, time, location and tags
- **Unknown details:** Leave them out. Don't write "TBD"
- **Badge:** One short label, like "Featured" or "Free"

## How they work together

A performing arts section might use every card:

| On this page | You show | Use |
| --- | --- | --- |
| Arts landing page | Topics: Concerts, Theater, Exhibitions | Feature |
| Concerts page | Venues and ticket info: Auer Hall, Musical Arts Center, Student tickets | Default |
| Concerts page | An upcoming symphony orchestra concert | Event |
| Concerts page | Guest conductors and faculty performers | Profile |
| Concerts page | The box office's address, phone and hours | Contact |
| Concerts page | A story about last season's opera premiere | News |

An events calendar page works the same way. It lists Event cards, often in Horizontal orientation, sorted by date.

## Writing tips
- **Title length:** Under 78 characters, about three lines
- **Title:** The event name, not the date. The date has its own line
- **Dates:** The same format on every card, like "Jun 21, 2025"
- **Location:** The building and campus, like "Indianapolis Campus Center"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text, date and tags pass contrast in Light, Dark and Crimson
- **Content:** Dates and times are written in full for screen readers
- **Content:** Photos have alt text, or are marked decorative
- **Developer:** The whole card is one link, named by its title
- **Developer:** Dates use a `time` element with a full `datetime` value

---

## Developer spec checklist

**Shared rules**

- **Fill:** `background/raised` on both types
- **Link:** the whole card is one link
- **Title:** cuts off with an ellipsis after three lines
- **Mobile:** Horizontal cards stack like Vertical

| Type | Border | Shadow | Radius | Hover (anywhere on the card) |
| --- | --- | --- | --- | --- |
| **Outlined** | 1px `border/default` | None | None | No change |
| **Raised** | None | `shadow/sm` | None | Shadow deepens to `shadow/md`, 150ms fade, instant with reduced motion |

| Element | Desktop | Mobile |
| --- | --- | --- |
| Card padding | `spacing/24` all sides (24px) | `spacing/24` all sides (24px) |
| Image (Vertical) | Full width, 3:2, `spacing/responsive/xs` below | Full width, 3:2, `spacing/24` below |
| Image (Horizontal) | 180 × 180px, `spacing/responsive/xs` gap to text column | Stacks like Vertical |
| Date tile (Vertical) | `rvt-calendar-tile` content at 150% (month and year 24 / 36px, day 63 / 66px), centered on a 3:2 `background/strong` block, `spacing/responsive/xs` below | Same, `spacing/24` below |
| Date tile (Horizontal) | `rvt-calendar-tile` 128 × 128px, `spacing/24` gap to text column | `rvt-calendar-tile` 128 × 128px on its own (no 3:2 block), left aligned, `spacing/24` below; the rest stacks like Vertical |
| Text column (Horizontal) | `spacing/4` top | — |
| Top badge | Strong badge, `heading/xs/strong` (14 / 20px), `spacing/12` below | Same |
| Top metadata | `tag/sm/regular` (12 / 16px), `text/brand`, `spacing/4` below | Same |
| Title | `action/xl/strong` (20 / 24px, weight 600, width 110% `font/width/semi-expanded`), `text/strong` | `action/xl/strong` (18 / 24px) |
| Title (Horizontal) | Up to 800px wide | Stacks like Vertical |
| Arrow icon | 16px `rvt-arrow-right`, `icon-color/strong`, `spacing/16` gap from title, centered on the first title line (24px box, 4px from top) | Same |
| Details group | 24px above (`spacing/12` + `spacing/12`), `spacing/12` between rows | Same |
| Detail row | 16px icon (calendar, clock, map pin) centered in a box as tall as one text line (`type/line-height/24`, 24px), `spacing/8` gap; icons `icon-color/default`; text `body/sm/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`), `text/default` | Same |
| Bottom group | Label and tags show and hide together. `spacing/24` above, `spacing/16` gap | Same |
| Bottom label | "Tags:" `tag/sm/regular` (12 / 16px), `text/default` | Same |
| Tags row | Normal-tone badges, `spacing/8` gap, wraps | Same |
| In a grid | Vertical cards in the same row line up: the bottom group starts at the same height in every card (CSS `grid-template-rows: subgrid`). The card's main text sits in a `__main` wrapper before the bottom group; tags flow below and the cards still stretch to the row's height | Same |
| Hover | When the pointer is anywhere on the card: title turns `text/accent` with the standard underline (2px, at the font's own underline position, no offset) and the arrow turns `icon-color/accent`. Fades over 150ms ease-out. The border or shadow stays | Same |
| Animation (proposed) | Photos only, not stickers: the photo grows to 1.04 inside its frame (the frame clips it) on hover, on devices that can hover, and on keyboard focus (the same trigger as the focus ring). `motion/duration/slower` (400ms), `motion/easing/emphasized`. Transform only, so nothing around it shifts. With reduced motion: no motion. The arrow, text and card box never move. Pending the IU accessibility review | Same |
| Focus | 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the card (`focus/ring-offset`) | Same |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/card/card-event) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Card title, tags, eyebrow** | Same as Card | Same as Card | See Card rows (title 20/24 110%, badges for tags, 16px meta-to-tags) |
| **Space above details** | 16px | 12px (`spacing/12`) | Reduce |
| **Between detail rows** | 8px | 12px (`spacing/12`) | Increase |
| **Time row** | Not shown (date + location only) | Date, time and location rows (calendar, clock, map-pin 16px) | Add the time row (clock icon) to the examples |
