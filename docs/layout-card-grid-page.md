## What it is

A page for browsing many items of one kind. A hero introduces the topic, one featured card points to the most important item, then rows of cards show the rest, with page numbers when there are more than fit on one page. Related content, a contact card and quick links end the page, above the footer.

- A list of areas of study or programs, like "Explore areas of study"
- A directory of offices or services, like "Student services"
- An events listing, like "Events at IU Bloomington"
- A news archive or a staff directory, like "Meet your admissions counselors"

## When to use it

- Use it when readers need to scan and compare many items of the same kind
- Use it when every item has its own page, and the card is the way in
- Use it with page numbers when the list is too long for one page
- Use it with side navigation when the page sits inside a section with its own menu

## When not to use it

- Don't use it for one topic that needs long explanation. Use the Details Page instead
- Don't use it for a home page or the first page of a section. Use the Index Page instead
- Don't use it for 12 cards or fewer. Put them on a Details Page as a card grid instead
- Don't mix kinds of cards in one grid. Every card in a row is the same kind

## Types

- **With side navigation:** For a page inside a section, like "Student services" in Campus life. The section's menu sits on the left and marks this page as current. The section is current in the header
- **Without side navigation:** The page content is centered under a full-width header

On Mobile both types look the same: one column, no side navigation.

### Card types

Pick one card type for the whole page. Both card grids use it.

- **Category, images:** Feature cards with a photo. Use them for broad topics that lead to more pages, like areas of study
- **Category, stickers:** Feature cards with a Rivet sticker instead of a photo. Use them when there's no good photo for each topic
- **Default:** Cards with a photo, a title, a short description and a detail under it. Use them for services, offices or resources
- **Event:** Event cards with the date, time, place and tags. Use them for an events listing
- **News:** News cards with the date. Use them for a news archive
- **Profile:** Profile cards with a photo, role, contact details and areas of expertise. Use them for a staff or faculty directory

The featured card is always a feature card with a photo, whatever the card type.

## What goes where

Everything under the header sits in one column, top to bottom in this order. The hero always starts the page. The footer block always ends the page: related content, the contact card, quick links and the footer.

| Order | Section | Width |
| --- | --- | --- |
| 1 | Hero callout, with breadcrumbs, on a Crimson section | Content width |
| 2 | Featured card, wide | Content width |
| 3 | Card grid: section intro and six cards, three across | Content width |
| 4 | Card grid: section intro and three cards, three across | Content width |
| 5 | Pagination | Content width |
| 6 | Related content: heading and two cards | Content width |
| 7 | Contact card, up to 3 | Content width with side navigation; up to 920px, flush left, without it |
| 8 | Quick links: list hub with an image | Content width |
| 9 | Footer | Full width |

## CMS suggestions

Our preferred starting setup for this page type. Editors can change any of it in the CMS: swap types, change themes, show or hide parts, and add, move or remove sections. Each name opens that component's CMS suggestions in a new window. **Hide** lists the parts turned off in this setup.

### Hero

Always first. Can't be moved or removed.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Hero](#hero-callout/cms) | Callout, breadcrumbs in the eyebrow's spot | Crimson | Nothing | <span class="rvt-badge">Yes</span> |

### Main page content

Sections editors can add, move, repeat and remove, shown in the order of the example.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Card](#card-feature/cms) | Featured card: Feature, Horizontal, Image, with the Featured badge | Light | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| [Card grid](#card-grid/cms) | One card type for the page, three across, intro with no button | Light | Badge | <span class="rvt-badge">Yes</span> |
| [Card grid](#card-grid/cms) | Same card type, three across | Light | Badge | <span class="rvt-badge">Yes</span> |
| [Pagination](#pagination/cms) | Default | Light | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |

Up to 12 cards in one card grid. Cards follow their card grid's theme.

### Card types

> [!default] Card notes in the CMS
> When an editor picks a card type, a quick note shows what that card is for, so the choice is easy.

| Card type | Component | Hide | Note in the dropdown |
| --- | --- | --- | --- |
| Category | [Card – feature](#card-feature/cms) | Badge | A broad topic that leads to more pages, with a photo or sticker |
| Default | [Card](#card/cms) | <ul><li>List</li><li>Tags</li><li>Badge</li></ul> | All-purpose card with a photo, for pages, programs or resources |
| Event | [Card – event](#card-event/cms) | Badge | An upcoming event, with its date, time and place |
| News | [Card – news](#card-news/cms) | <ul><li>Tags</li><li>Badge</li></ul> | A story or announcement, with its date |
| Profile | [Card – profile](#card-profile/cms) | Nothing | A person, like a faculty or staff member |

The contact card isn't in the card type list. It has its own spot in the footer block.

### Footer block

The same on every layout. It always ends the page, in this order. Every part is optional except the footer.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Card grid](#card-grid/cms) | Related content: Default cards, two across, "Related content" title | Light | <ul><li>Image</li><li>Description</li><li>Bottom row</li><li>Badge</li></ul> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| [Contact card](#card-contact/cms) | One contact: Horizontal. Two or three: Vertical, side by side | Light | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| [List hub](#list-hub/cms) | Quick links: Image with links, "Quick links" eyebrow. One universal list or set per page | Light | <ul><li>Description</li><li>Metadata</li><li>Badge</li></ul> | <span class="rvt-badge">Yes</span> |
| [Footer](#footer/cms) | Default | Light | Nothing | <span class="rvt-badge">Yes</span> site-wide: one theme for the whole site |

Up to 3 contact cards. One shows as the wide horizontal card; two or three switch to vertical cards side by side. Quick links can be one universal list, set once with the important links people might want at the bottom of every page, or set page by page. The footer's theme is a single site setting, so every page inherits it. The header, side navigation and breadcrumbs come from the site and the template.

## Layout tips

- **Line it up:** Every section shares the same left and right edges. With side navigation the contact card fills the content column too. Without it, the contact card is narrower and stays flush left
- **Show the best first:** Use the featured card for the one item most readers want, like the most popular program or the next big event
- **Group the cards:** Split a long list into card grids with their own short heading, like "Indiana" and "Outside Indiana"
- **Keep cards even:** Write titles and descriptions of about the same length, so rows look tidy. Every card in a row is as tall as the tallest one
- **Use page numbers for long lists:** Show the current page with a page on each side, plus First and Last
- **Line up the bottom of every card:** Cards in a row are the same height, and each card's bottom group (meta, tags) sits at the card's bottom, so it starts on the same line across the row
- **End the page the same way every time:** The footer block always ends the page, the same on every layout: related content, the contact card (up to 3), quick links, then the footer. Quick links use the list hub with an image, titles with the arrow only. They can be one universal list for the whole site or set per page
- **Let the hero end on its line:** On a Crimson or Dark section, the colour stops on the hero's own bottom line, like the stat group. The section after it gets the extra space

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Headings go in order: the page title in the hero, then one heading for each card grid and for related content
- **Design:** Text on the Crimson hero meets WCAG 2.1 AA contrast in every theme
- **Design:** Nothing is cut off or overlapping at any screen width
- **Content:** Card photos that only repeat the card title have empty alt text. Photos that add meaning get alt text
- **Content:** Link text says where it goes, like "Browse all majors", not "Read more"
- **Developer:** Each card is one link, so it is one tab stop. Links inside contact and profile cards are their own tab stops
- **Developer:** Pagination is a `nav` with its own label, the current page has `aria-current="page"`, and the arrow buttons have labels like "Next page"
- **Developer:** Header, side navigation, main content and footer are separate landmarks

## Developer spec checklist

### Page shell

| Element | Desktop, with side navigation | Desktop, without side navigation | Mobile |
| --- | --- | --- | --- |
| Header | Full width, stays at the top. Light theme unless the whole page is set to Dark. The page's section is current | Same | Same |
| Side navigation | Pinned to the left under the header, 280px, 1px `--rvt-border-default` on its right edge. This page is the current item. Light theme unless the whole page is set to Dark | None | None |
| Page container | Content column to the right of the side menu, 1080px of content at 1440px. Wider than 1440px, the column centers in the space beside the menu | 1440px page box (1392px of content), centered. The header and footer span the full window | Full width |
| Gutter | `spacing/40` left and right | `spacing/24` left and right. Content ends at the header's Search button | `spacing/16` left and right |

### Sections

| Element | Desktop | Mobile |
| --- | --- | --- |
| Spacing rule | Top only. Every section carries the space above it, so sections can be added, removed or reordered | Same |
| Hero | Hero callout with breadcrumbs (in the eyebrow's spot), headline as the page's `h1`, body, two buttons and the callout card. Its section is Crimson on a Light page and follows the page on Dark and Crimson. `layout/page-top` (96px) above it | `layout/page-top` (60px) |
| Space after the hero | The hero callout is edged, like the stat group: its own bottom line ends it. Where the theme changes below it, the colour stops exactly on that line (0), and the next section gets `layout/section-edge` (128px) above it. Same theme below: `layout/section-gap` (80px) | Same, with `layout/section-edge` (72px) or `layout/section-gap` (48px) |
| Featured card | `rvt-card-feature`, Horizontal, Image, with the Featured badge, eyebrow, title (`h2`), description and arrow. Full content width | Vertical, full width |
| Card grids | Section intro (meta, `h2` title, body; no button), then the cards, `spacing/32` below the intro. Three across, `spacing/16` apart in both directions. Under 900px of row width, two across; under 600px, one per row. `layout/section-gap-heading` (96px) above each | Stacked, `spacing/24` apart. `layout/section-gap-heading` (60px) above |
| Cards | One card type for both grids. Category: `rvt-card-feature` (Vertical, Image or Sticker, no badge). Default: `rvt-card` (Vertical, Image, Outlined; eyebrow, title, description, meta; no badge, list or tags). Event: `rvt-card-event` (Vertical, Image, Outlined; date, time, place, tags). News: `rvt-card-news` (Vertical, Image, Outlined; date, external link arrow, no tags). Profile: `rvt-card-profile` (Vertical, Image, Outlined; every detail and expertise tags) | Same |
| Pagination | `rvt-pagination`, centered in the content column: First, Back, Ellipsis, page numbers, Ellipsis, Forward, Last. 48px items, `spacing/8` apart. `layout/section-gap` (80px) above | 36px items, `spacing/4` apart; the row wraps. `layout/section-gap` (48px) above |
| Related content | Section intro with the title only ("Related content", `h2`), then two `rvt-card` (Vertical, Plain, Raised; the section eyebrow and title only), side by side, `spacing/16` apart. `layout/section-gap-heading` (96px) above | Stacked. 60px above |
| Contact card | `rvt-card-contact`, Horizontal, Default. With side navigation, the full content width, like the card grids and related content. Without it, up to 920px wide, flush left with the page content. `layout/section-gap` (80px) above | Full width. 48px above |
| Quick links | `rvt-list-hub`, Image with links, eyebrow "Quick links", titles with the arrow only. Full content width. `layout/section-gap` (80px) above. One universal list for the site, or set per page | Stacked. 48px above |
| Footer | Footer theme is one site-wide setting (Light, Dark or Crimson), so every page inherits it; Light in these examples. `layout/section-gap` (80px) above | 48px above |
| Section themes | Each section picks its own theme. The example's theme switcher shows three setups: **Light**: the hero is Crimson, everything else Light. **Dark**: every section is Dark. **Crimson**: every section is Crimson; nothing changes colour, so only the normal gaps apply. Edged components (stat group, hero callout) have no edge space on their lined side | Same |
