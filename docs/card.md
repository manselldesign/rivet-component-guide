# Card

## What it is
A box that previews one page, like a resource, service or degree program, and links to it. Without a link, it highlights a short fact, like a program benefit.

- Degree programs inside a topic
- Resources and services on a landing page
- Related pages at the end of an article
- Student tools or forms people choose from
- Program highlights, like "Flexible schedule" or "Same IU degree" (no link)

## Which card should I use?

Start with one question: what does the card lead to?

- **A group of things:** Feature card. A doorway to a topic, like "Mental health support". Clicking it opens a page with more cards
- **One thing:** The card that matches what it is
  - **An event** with a date, time and place: Event card
  - **A news story** or announcement: News card
  - **A person**, like a faculty member or advisor: Profile card
  - **An office or department** people need to reach: Contact card
  - **Anything else**, like a resource, degree program, service or page: Default card

### How they work together

A mental health section might use every card:

| On this page | You show | Use |
| --- | --- | --- |
| Mental health landing page | Topics: Counseling, Crisis support, Wellness workshops | Feature |
| Counseling page | Services: Individual counseling, Group therapy, After-hours support | Default |
| Counseling page | An upcoming stress management workshop | Event |
| Counseling page | Counselors and their specialties | Profile |
| Counseling page | The counseling center's address, phone and hours | Contact |
| Counseling page | A story about the new wellness space | News |

Degree programs work the same way. "Arts and Humanities" is a Feature card, and each degree inside it, like "BA in English", is a Default card.

### Rules of thumb

- A card that opens a list of more cards is a Feature card
- Don't mix Feature and Default cards in the same row. They sit on different levels
- An item with a date, a person or contact details gets the matching card, so that information shows in the same place every time

## When to use it
- List several items people can choose from, like upcoming events or program options
- Preview news stories or blog posts on a landing page
- Point to related pages at the end of an article
- Without a link, highlight a few key facts, like a program's benefits

## When not to use it
- A topic that leads to more cards. Use a Feature card instead
- One important message. Use a callout instead
- Extra links or buttons inside a card. When it has a link, the whole card is the link
- Linked and unlinked cards in the same row
- Different card layouts or styles in the same row

## Types

### Layout
- **Image:** A photo on top or to the side. Use when a picture helps people choose, like an event or a building
- **Sticker:** An illustration. Use when you don't have a good photo
- **Plain:** Text only. Use for simple lists, like policies or resources

### Style
- Outlined is the main style. Save Raised for cards that need to stand out
- **Outlined:** A thin border. Use it for most cards, in grids and lists
- **Raised:** A soft shadow that deepens slightly on hover. Use it for a featured item, or to lift a card off a colored or busy background

### Orientation
- **Vertical:** Picture above the text. Use in grids of two to four cards
- **Horizontal:** Picture beside the text. Use for single-column lists, like search results

### Size
- **Default:** In most places
- **Compact:** Tighter spacing and smaller text. Use in sidebars or long lists

## Writing tips
- **Title:** One or two lines that say what's on the page
- **Description:** One or two short sentences
- **Tag:** The small label above the title. Use a category, like "Event" or "News"
- **Featured badge:** One card at most
- **Metadata line:** Dates and locations, like "Oct 24 · Franklin Hall"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and tags pass contrast in Light, Dark and Crimson
- **Content:** Every title makes sense on its own, since people scan cards as a list
- **Content:** Photos have alt text, or are marked decorative when the title says it all
- **Developer:** A linked card is one link, named by its title, with no links nested inside it
- **Developer:** A card without a link has no hover or focus state, so it doesn't look clickable
- **Developer:** The focus ring shows around the whole card
- **Developer:** Card titles follow the heading order of the section they sit in

---

## Developer spec checklist

### Desktop and mobile
- **Desktop:** Use on larger screens
- **Mobile:** Use on phones. Horizontal cards stack like vertical ones

### Size

| Element | Default | Compact |
| --- | --- | --- |
| Card padding | `spacing/24` all sides (24px), Desktop and Mobile | `spacing/16` all sides |
| Background | `background/raised` | `background/raised` |
| Image (Vertical) | 3:2, full width, `spacing/responsive/xs` below (24px on Mobile) | 3:2, full width, `spacing/24` below |
| Image (Horizontal, Desktop) | 3:2 (240 × 160px), `spacing/responsive/xs` to text | Same |
| Sticker (Vertical) | 64px (56px on Mobile), `spacing/responsive/3xs` below (16px; 12px on Mobile) | 48px, `spacing/8` below (8px) |
| Sticker (Horizontal, Desktop) | 64px, `spacing/responsive/3xs` to text (16px) | 48px, `spacing/8` to text (8px) |
| Sticker colors | Circle `color/brand/light`, art `color/brand/main`, fill `color/base/ultra-light` (same in every theme) | Same |
| Featured badge | `rvt-badge` Default, Strong, `spacing/12` below | Same |
| Eyebrow (tag) | `tag/sm/regular` (12 / 16px), `text/brand`, `spacing/4` below | Same |
| Title | `action/xl/strong` (20 / 24px; 18 / 24px on Mobile), `text/strong` | `action/lg/strong` (16 / 24px), `text/strong` |
| Arrow icon | `rvt-arrow-right` 16px, `spacing/16` from title, centered on the first title line (24px box, 4px from top) | `rvt-arrow-right-12` 12px, `spacing/16` from title; sits in a 24px box with 0.5px top padding so the line is 12.25px from the top of the first title line |
| Description | `body/sm/regular` (16 / 24px), `text/default`, `spacing/16` above | `body/xs/regular` (14 / 20px), `spacing/8` above |
| List | `rvt-list` Medium, `body/sm/regular` (16 / 24px), `spacing/16` above | `rvt-list` Small, `body/xs/regular` (14 / 20px), `spacing/8` above |
| Footer block | `spacing/24` above, `spacing/16` between metadata and tags | `spacing/16` above, `spacing/16` between |
| Metadata | `tag/sm/regular` (12 / 16px), `text/default` | Same |
| Tags | `rvt-badge` Default, Subtle, `spacing/8` gap, wraps | Same |
| In a grid | Vertical cards in the same row line up: the bottom group starts at the same height in every card (CSS `grid-template-rows: subgrid`). The card's main text sits in a `__main` wrapper before the bottom group; tags flow below and the cards still stretch to the row's height | Same |
| Optional parts | Featured badge, eyebrow, description, list, metadata, tags | Same |

### Style and state

| Element | Outlined | Raised |
| --- | --- | --- |
| Border | `border/default` (1px) | None |
| Shadow | None | `shadow/sm` |
| Corner radius | 0 | 0 |
| Card, hover | No change | Shadow deepens one step to `shadow/md` while the pointer is anywhere on the card. Fades over 150ms; instant when the user has reduced motion on |
| Title, hover | When the pointer is anywhere on the card: `text/accent` with the standard underline (2px, at the font's own underline position, no offset). Instant, no transition | Same |
| Arrow, hover | `icon/accent`, together with the title | Same |
| Focus | 2px `border/accent-strong` ring, 2px outside the card (`focus-ring-offset`) | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/card) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Title** | 20/28, 600, width 125%; mobile 18.2/24.4 (fluid, not whole pixels) | `action/xl/strong` 20/24 desktop, 18/24 mobile, 600, 110% | Line height 28->24, width 125%->110%, snap mobile to 18/24 |
| **Title to arrow gap** | 8px | 16px (`spacing/16`) | Increase |
| **List inside card** | 12px between items | rvt-list Md: 8px (`spacing/8`) | Reduce |
| **Tags row** | Small square buttons (rvt-button size=small, 1px #1f2528 border) | Subtle Default badges (pill, #faf6ef fill, #edddc4 border) | Use badges, not buttons |
| **Meta to tags** | 0px | 16px (`spacing/16`) | Add space |
| **Eyebrow** | 12/16 mono | `tag/sm/regular` 12/16, 0.5px tracking, not caps | Add 0.5px tracking (To confirm in sandbox) |
| **Sticker to text (horizontal)** | 24px | 16px desktop, 12px mobile (`spacing/responsive/3xs`, not in Rivet core yet) | Reduce; new token |

Already matching: 24px padding (`--rvt-spacing-md`), 12px under badge, 4px eyebrow-to-title, 16px above description and list, 24px above meta, 64px sticker, white raised background, outlined border #edddc4.
