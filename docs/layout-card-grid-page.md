## What it is

A page for browsing many items of one kind: a hero, one featured card, then rows of cards with page numbers.

- Areas of study or programs, like "Explore areas of study"
- Offices or services, like "Student services"
- Events, like "Events at IU Bloomington"
- A news archive or staff directory

## When to use it

- Readers scan and compare many items of one kind
- Each item has its own page
- Add page numbers when the list won't fit on one page
- Add side navigation when the page sits in a section with a menu

## When not to use it

- One topic with a long explanation: use the Details Page
- A home or section front page: use the Index Page
- 12 cards or fewer: use a card grid on a Details Page
- Mixed kinds of cards: use one card type per page

## Types

- **With side navigation:** For a page inside a section, like "Student services". This page is current in the menu; the section is current in the header
- **Without side navigation:** Content centers under a full-width header

On Mobile, both are one column with no side navigation.

### Card types

Pick one card type for the whole page.

- **Category, images:** Feature cards with a photo, for broad topics like areas of study
- **Category, stickers:** Feature cards with a sticker, when there's no good photo
- **Default, images:** Photo, title, description and a detail. For services, offices or resources
- **Default, stickers:** Same card with a sticker, when there's no good photo
- **Event:** Date, time, place and tags
- **News:** Date. For a news archive
- **Profile:** Photo, role, contact details and expertise. For a directory

The featured card is always a feature card with a photo.

## What goes where

One column, top to bottom. The hero always starts the page and the footer block always ends it.

| Order | Section | Width |
| --- | --- | --- |
| 1 | Hero callout, with breadcrumbs, on Crimson | Content width |
| 2 | Featured card, wide | Content width |
| 3 | Card grid: intro and six cards, three across (two with side navigation) | Content width |
| 4 | Card grid: intro and three cards, three across (two with side navigation) | Content width |
| 5 | Pagination, in the card grid's section | Content width |
| 6 | Related content: heading and two cards | Content width |
| 7 | Contact cards, up to 3 | Content width with side navigation; up to 920px, flush left, without |
| 8 | Quick links | Content width |
| 9 | Footer | Full width |

## CMS suggestions

Suggested starting setup. Editors can change any of it. Each name opens that component's CMS suggestions. **Hide** lists the parts turned off.

### Hero

Always first. Can't be moved or removed.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Hero](#hero-callout/cms) | Callout, breadcrumbs in the eyebrow's spot | Crimson | Nothing | <span class="rvt-badge">Yes</span> |

### Main page content

Editors can add, move, repeat and remove these. Shown in the example's order.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Card](#card-feature/cms) | Featured card: Feature, Horizontal, Image, with the Featured badge | Light | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| [Card grid](#card-grid/cms) | One card type for the page, three across, intro with no button | Light | Badge | <span class="rvt-badge">Yes</span> |
| [Card grid](#card-grid/cms) | Same card type, three across | Light | Badge | <span class="rvt-badge">Yes</span> |
| [Pagination](#pagination/cms) | Default | Light, from the card grid above it | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |

Up to 12 cards per card grid. Cards follow their grid's theme.

### Card types

> [!default] Card notes in the CMS
> Picking a card type shows a short note on what it's for.

| Card type | Component | Hide | Note in the dropdown |
| --- | --- | --- | --- |
| Category | [Card – feature](#card-feature/cms) | Badge | A broad topic that leads to more pages, with a photo or sticker |
| Default | [Card](#card/cms) | <ul><li>List</li><li>Tags</li><li>Badge</li></ul> | All-purpose card for pages, programs, resources or highlights, with a photo or sticker |
| Event | [Card – event](#card-event/cms) | Badge | An upcoming event, with its date, time and place |
| News | [Card – news](#card-news/cms) | <ul><li>Tags</li><li>Badge</li></ul> | A story or announcement, with its date |
| Profile | [Card – profile](#card-profile/cms) | Nothing | A person, like a faculty or staff member |

The contact card isn't listed. It lives in the footer block.

### Footer block

Same on every layout. Always last, in this order. Only the footer is required. Quick links and the footer share one theme (Light or Crimson), picked on each page. Related content and contact cards are always Light. On this page, quick links and the footer are Crimson.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Card grid](#card-grid/cms) | Related content: Default cards, two across, "Related content" title | Light, always | <ul><li>Image</li><li>Description</li><li>Bottom row</li><li>Badge</li></ul> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span>, always Light |
| [Contact card](#card-contact/cms) | 1 contact: Horizontal. 2–3: Vertical, side by side | Light, always | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span>, always Light |
| [List hub](#list-hub/cms) | Quick links: Image with links, "Quick links" eyebrow | Follows the block | <ul><li>Description</li><li>Metadata</li><li>Badge</li></ul> | <span class="rvt-badge">Yes</span> with the block |
| [Footer](#footer/cms) | Default | Follows the block | Nothing | <span class="rvt-badge">Yes</span> with the block |

- **Contact cards:** Up to 3
- **Quick links:** One site-wide list, or set per page
- **Header buttons:** The site's buttons (like Visit and Apply), set for this page, or none. See [Header](#header/cms)
- **Footer block theme:** One setting for quick links and the footer together, picked on each page: Crimson (suggested here, after the Light card sections) or Light. Related content and contact cards are always Light. They have no theme setting
- **Header, side navigation and breadcrumbs:** Come from the site and template

## Layout tips

- **Lead with the best:** Use the featured card for the item most readers want
- **Group the cards:** Split long lists into grids with short headings, like "Indiana" and "Outside Indiana"
- **Keep cards even:** Write titles and descriptions of similar length
- **Page numbers:** Show the current page, one page on each side, plus First and Last
- **Start and end:** On page 1, leave out First and Back. On the last page, leave out Forward and Last

## Accessibility checklist
Check these before the page goes live.

- **Design:** Headings go in order: page title in the hero, then one per card grid and related content
- **Design:** Text on the Crimson hero meets WCAG 2.1 AA contrast in every theme
- **Design:** Nothing is cut off or overlapping at any screen width
- **Content:** Card photos that only repeat the title have empty alt text. Photos that add meaning get alt text
- **Content:** Link text says where it goes, like "Browse all majors", not "Read more"
- **Developer:** Each card is one link and one tab stop. Links inside contact and profile cards are their own tab stops
- **Developer:** Pagination is a labeled `nav`, the current page has `aria-current="page"`, and arrow buttons have labels like "Next page"
- **Developer:** Header, side navigation, main content and footer are separate landmarks

## Developer spec checklist

### Page shell

| Element | Desktop, with side navigation | Desktop, without side navigation | Mobile |
| --- | --- | --- | --- |
| Header | Full width, stays at the top. Always Light, from the site settings. The page's section is current | Same | Same |
| Side navigation | 280px, pinned left under the header. 1px `--rvt-border-default` on the right. This page is current. Light unless the whole page is Dark | None | None |
| Page container | Content column beside the menu, 1080px of content at 1440px. Wider screens: the column centers beside the menu | 1440px box (1392px of content), centered. Header and footer span the window | Full width |
| Gutter | `spacing/responsive/md` each side | `spacing/24` each side. Content ends at the header's Search button | `spacing/16` each side |

### Sections

| Element | Desktop | Mobile |
| --- | --- | --- |
| Spacing rule | Space goes on top only, so sections can be added, removed or reordered | Same |
| Hero | Hero callout: breadcrumbs in the eyebrow's spot, headline as the page's `h1`, body, two buttons, callout card. Crimson on a Light page; follows the page on Dark and Crimson. `layout/page-top` (96px) above | 60px above |
| Space after the hero | The hero callout is edged. Theme change below: the color stops on its bottom line (0) and the next section gets `layout/section-edge` (128px). Same theme: `layout/section-gap` (80px) | 72px or 44px |
| Featured card | `rvt-card-feature`, Horizontal, Image, Featured badge, eyebrow, `h2` title, description, arrow. Full content width | Vertical, full width |
| Card grids | Intro (meta, `h2` title, body; no button), cards `spacing/responsive/xs` below. Without side navigation: three across. With side navigation: two across. `spacing/16` apart both ways. Under 900px of row width: two across. Under 600px: one. `layout/section-gap-heading` (96px) above | Stacked, 24px apart. 56px above |
| Cards | One type for both grids. Category: `rvt-card-feature` (Vertical, Image or Sticker, no badge), Grid layout All vertical. Default: `rvt-card` (Vertical, Image or Sticker, Outlined; a photo, or a contained Rivet 3 sticker that fits each card; eyebrow, title, description, meta; no badge, list or tags). Event: `rvt-card-event` (Vertical, Image, Outlined; date, time, place, tags). News: `rvt-card-news` (Vertical, Image, Outlined; date, external link arrow, no tags). Profile: `rvt-card-profile` (Vertical, Image, Outlined; all details, expertise tags). Cards match the tallest in the row; bottom content (meta, tags) lines up across the row | Same |
| Pagination | `rvt-pagination`, centered: First, Back, Ellipsis, pages, Ellipsis, Forward, Last. The example shows page 4 of 12 (3, 4, 5); on page 1, First and Back stay in place but do nothing (the same goes for Forward and Last on the last page). 32px items, `spacing/4` apart, 14px text. Same theme as the card grid above it (Light). `layout/section-gap` (80px) above | 32px items, `spacing/4` apart; First and Last are icon-only so the row fits on one line. 44px above |
| Related content | Title only ("Related content", `h2`), then two `rvt-card` (Vertical, Plain, Raised; section eyebrow and title only), `spacing/16` apart. Always Light, so it follows the Light pagination with `layout/section-gap-heading` (96px) above | Stacked. 72px above |
| Contact card | `rvt-card-contact`, Horizontal, Default. With side navigation: full content width. Without: up to 920px, flush left. `layout/section-gap` (80px) above | Full width. 44px above |
| Quick links | `rvt-list-hub`, Image with links, "Quick links" eyebrow, titles with the arrow only. Full content width. Takes the footer block theme (Crimson here), so it starts with `layout/section-edge` (128px) inside the Crimson, after the Light contact card | Stacked. 48px above |
| Footer | Takes the footer block theme (Crimson here), picked on each page. `layout/section-gap` (80px) above | 44px above |
| Section themes | Each section picks its own. The example's switcher shows: **Light**: hero through pagination Light, related content and the contact card Light (always), quick links and the footer Crimson (the footer block theme). **Dark**: all Dark. **Crimson**: all Crimson except related content and the contact card, which are always Light. Edged components (stat group, hero callout) get no edge space on their lined side | Same |
