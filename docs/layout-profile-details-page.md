## What it is

A page about one person: who they are, what they do and how to reach them.

- A faculty member's page in a school or department
- An admissions counselor's page
- A staff member who leads a program or office
- A student or alum featured in a series

## When to use it

- One person needs a page of their own
- Readers want to contact or meet that person
- The person is part of a series, like a team of counselors
- Add side navigation when the page has sibling pages in a section

## When not to use it

- A list of people: use the Card Grid Page with profile cards
- An office or service: use the Details Page with a contact card
- A short bio on another page: use a profile card

## Types

- **With side navigation:** For pages inside a section, like Admissions. The menu stays put while the page scrolls
- **Without side navigation:** For standalone pages. Adds "On this page" links under the hero

On Mobile, both are one column with no side navigation and no "On this page" links.

## What goes where

One column, top to bottom. The hero always starts the page and the footer block always ends it.

| Section | Width | Can reorder? | Optional? |
| --- | --- | --- | --- |
| Hero – Profile, Contact type, with breadcrumbs | Full width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| On this page (Desktop, without side navigation) | Text width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| Text block | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Quote | Full width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Image hub | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| News cards, two across | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Series nav | Text width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| Related content, two cards | Text width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| Contact cards, up to 3 | Text width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| Quick links | Text width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| Footer | Full width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |

## CMS suggestions

Suggested starting setup. Editors can change any of it. Each name opens that component's CMS suggestions. **Hide** lists the parts turned off.

### Hero

Always first. Can't be moved or removed.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Hero](#hero-profile/cms) | Profile: Contact, breadcrumbs in the eyebrow's spot | Light | Nothing | <span class="rvt-badge">Yes</span> |

Use Profile: Default when the person has no public contact details.

### Main page content

Editors can add, move, repeat and remove these. Shown in the example's order.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [List hub](#list-hub/cms) | On this page: Single list hub, Compact, "On this page" eyebrow | Light | <ul><li>Description</li><li>Metadata</li><li>Badge</li></ul> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| [Text block](#text-block/cms) | Text width | Light | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| [Quote](#quote/cms) | Impact; Compact beside the side navigation | Crimson | Photo | <span class="rvt-badge">Yes</span> |
| [Image hub](#image-hub/cms) | Single, photo only | Light | Intro | <span class="rvt-badge">Yes</span> only with an intro |
| [Card grid](#card-grid/cms) | News, two across, no intro | Light | Badge | <span class="rvt-badge">Yes</span> |
| [Series nav](#series-nav/cms) | Previous and Next | Light | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |

Up to 12 cards per card grid.

### Card types

> [!default] Card notes in the CMS
> Picking a card type shows a short note on what it's for.

| Card type | Component | Hide | Note in the dropdown |
| --- | --- | --- | --- |
| News | [Card – news](#card-news/cms) | <ul><li>Tags</li><li>Badge</li></ul> | A story about this person or their work, with its date |
| Default | [Card](#card/cms) | <ul><li>Image</li><li>Description</li><li>Bottom row</li><li>Badge</li></ul> | A related page, shown by its section tag and title |

### Footer block

Same on every layout. Always last, in this order. Only the footer is required. Quick links and the footer share one theme (Light or Crimson), picked on each page. Related content and contact cards are always Light.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Card grid](#card-grid/cms) | Related content: Default cards, two across, "Related content" title | Light, always | <ul><li>Image</li><li>Description</li><li>Bottom row</li><li>Badge</li></ul> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span>, always Light |
| [Contact card](#card-contact/cms) | 1 contact: Horizontal. 2–3: Vertical, side by side | Light, always | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span>, always Light |
| [List hub](#list-hub/cms) | Quick links: Single list hub, "Quick links" eyebrow | Follows the block | <ul><li>Description</li><li>Metadata</li><li>Badge</li></ul> | <span class="rvt-badge">Yes</span> with the block |
| [Footer](#footer/cms) | Default | Follows the block | Nothing | <span class="rvt-badge">Yes</span> with the block |

- **Contact cards:** Up to 3
- **Quick links:** One site-wide list, or set per page
- **Header buttons:** The site's buttons (like Visit and Apply), set for this page, or none. See [Header](#header/cms)
- **Footer block theme:** One setting for quick links and the footer together, picked on each page: Crimson here, Light or Crimson
- **Header, side navigation and breadcrumbs:** Come from the site and template

## Layout tips

- **Page title:** The person's name, as it appears on their business card
- **Role:** Their title, plus what they cover, like "northeast Indiana"
- **Headings:** Use their first name, like "About Jordan"
- **On this page:** Link to each section heading, in order
- **Series nav:** Previous and next people in the same group, like other counselors
- **Heading space:** Don't add any. The layout handles it

## Accessibility checklist
Check these before the page goes live.

- **Design:** Headings go in order, with the person's name as the one page title
- **Design:** Nothing is cut off or overlapping at any screen width
- **Content:** The headshot has alt text with the person's name
- **Content:** Series nav titles name the person and their role
- **Developer:** Header, side navigation, main content and footer are separate landmarks
- **Developer:** The series nav is a `nav` with its own label, like "Previous and next counselors"
- **Developer:** Reading and tab order follow the column, top to bottom

## Developer spec checklist

### Page shell

| Element | Desktop, with side navigation | Desktop, without side navigation | Mobile |
| --- | --- | --- | --- |
| Header | Full width, stays at the top. Always Light, from the site settings | Same | Same |
| Side navigation | 280px, pinned left under the header, full height. 1px `--rvt-border-default` on the right. Light unless the whole page is Dark | None | None |
| Content column | Fills the space right of the menu | Full width | Full width |
| Page container | 1160px column beside the 280px menu (1440 total), 1080px of content. Wider screens: the column centers beside the menu | 1440px box (1392px of content), centered. Header, footer and color bands span the window | Full width |
| Gutter | `spacing/responsive/md` each side (left from the menu border) | `spacing/24` each side, tablet too | `spacing/16` each side |

### Sections

| Element | Desktop | Mobile |
| --- | --- | --- |
| Order | Hero, On this page, sections, series nav, footer block | Same, without On this page |
| Spacing rule | Space goes on top only. Components have no outside space | Same |
| Space above the hero | `layout/page-top` (96px) | `layout/page-top` (60px) |
| Hero | Profile, Contact type. Breadcrumbs in the eyebrow's spot, `spacing/8` above the name | Trail wraps. Photo 128px |
| On this page | Single list hub, Compact, titles and arrows only. Without side navigation only | Hidden |
| Gap, same theme | `layout/section-gap` (80px) | 44px |
| Gap above a section heading | `layout/section-gap-heading` (96px), carried by the heading | 56px |
| Section heading to its first paragraph | `spacing/24` (24px). Other paragraphs, including under H3s, keep `spacing/16` | 16px |
| Gap, theme change | `layout/section-edge` (128px) on each side | 72px |
| Quote | `layout/section-edge` (128px) above it and above the next section | 72px |
| Image hub | Photo only: normal gaps | Same |
| Themes | Themeable sections pick their own theme; the rest follow the page. Here the quote is Crimson | Same |
| Text width | 920px cap: text blocks, list hubs, news cards, series nav, contact cards | Full content width |
| Content width | Image hubs. Ends at the header buttons' right edge | Full content width |
| Full width | Hero border, quote and footer backgrounds run edge to edge. Content stays flush left | Same |
| Quote size | Impact without side navigation; Compact beside it | Impact |
| Two cards side by side | `spacing/16` apart. Stack under 600px of row width | Stacked, 16px apart |
| Series nav | Previous and Next side by side. One link fills the width | Stacked |
| Footer block | Related content (two Default cards, tag and title only), contact cards, quick links (single list hub, titles and arrows only), footer. Contact cards: 1 = Horizontal; 2–3 = Vertical, `spacing/16` apart, wrapping under 280px each | Contact cards stack |
| Footer block theme | Quick links and footer: Crimson here, picked on each page | Same |
| Footer | With side navigation: from the menu border to the window edge. Without: spans the window, `spacing/24` gutter | Page gutter |
