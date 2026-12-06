## What it is

A long-form page for one topic. A hero introduces the page, then sections of text, images and cards stack in a single column down to the footer.

- A program or service page, like "Apply for financial aid"
- A policy or process page readers come back to
- An office page with contact details at the end
- Any page where one topic needs room to be explained

## When to use it

- Use it when one topic needs several sections to explain
- Use it when readers will scroll and scan, not jump between views
- Use it with side navigation when the page belongs to a section with sibling pages

## When not to use it

- Don't use it for a list of many items to browse. Use a card grid page instead
- Don't use it for a person. Use a profile page instead
- Don't use it for a site's home page

## Types

- **With side navigation:** The section menu sits on the left and stays in place while the page scrolls. Use it for pages inside a section, like Admissions
- **Without side navigation:** The page content is centered under a full-width header. Use it for standalone pages

On Mobile both types look the same: one column, no side navigation.

## What goes where

Everything under the header sits in one column, top to bottom in this order. Optional sections can be left out. Sections that can be reordered can move or repeat as the content needs. The hero always starts the page; the breadcrumbs sit inside it, in the eyebrow's spot. The footer block always ends it: related content, the contact card, quick links and the footer, in that order.

| Section | Width | Can reorder? | Optional? |
| --- | --- | --- | --- |
| Hero – Callout | Full width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| Image hub | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Text block | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Stat group | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Callout, Default only (Strong, Left, Sticker) | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Quote | Full width, edge to edge | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Card-news, two side by side | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Heading and table | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Heading and accordion | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Text block with cards, three across | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Heading and cards, two side by side (related content) | Text width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| Card-contact, up to 3 | Text width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| List hub, quick links | Text width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| Quote | Size follows the columns: **Impact** on one-column pages (no side navigation), **Compact** beside the side navigation. Background runs edge to edge; content is flush left with the other sections | Impact (mobile is always one column) |
| Footer | Full width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |

## CMS suggestions

Our preferred starting setup for this page type. Editors can change any of it in the CMS: swap types, change themes, show or hide parts, and add, move or remove sections. Each name opens that component's CMS suggestions in a new window. **Hide** lists the parts turned off in this setup.

### Hero

Always first. Can't be moved or removed.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Hero](#hero-callout/cms) | Callout, breadcrumbs in the eyebrow's spot | Light | Nothing | <span class="rvt-badge">Yes</span> |

### Main page content

Sections editors can add, move, repeat and remove, shown in the order of the example.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Image hub](#image-hub/cms) | Single, photo only | Light | Intro | <span class="rvt-badge">Yes</span> only with an intro |
| [Text block](#text-block/cms) | Text width | Light | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| [Stat group](#stat-group/cms) | Four across; two by two beside the side navigation | Light | Nothing | <span class="rvt-badge">Yes</span> |
| [Callout](#callout/cms) | Default: Strong, Left, Sticker | Light | Nothing | <span class="rvt-badge">Yes</span> |
| [Quote](#quote/cms) | Impact; Compact beside the side navigation | Crimson | Photo | <span class="rvt-badge">Yes</span> |
| [Card grid](#card-grid/cms) | News, two across, no intro | Light | Badge | <span class="rvt-badge">Yes</span> |
| [Table](#table/cms) | Default, under a heading | Light | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| [Accordion](#accordion/cms) | Default, under a heading | Light | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| [Card grid](#card-grid/cms) | In a text block: Compact, three across, no intro | Light | Badge | <span class="rvt-badge">Yes</span> |

Up to 12 cards in one card grid.

### Card types

> [!default] Card notes in the CMS
> When an editor picks a card type, a quick note shows what that card is for, so the choice is easy.

| Card type | Component | Hide | Note in the dropdown |
| --- | --- | --- | --- |
| Compact | [Card](#card/cms) | <ul><li>Image</li><li>List</li><li>Bottom row</li><li>Badge</li></ul> | Small text-only card for short lists of links |
| Default | [Card](#card/cms) | <ul><li>List</li><li>Tags</li><li>Badge</li></ul> | All-purpose card with a photo, for pages, programs or resources |
| Feature | [Card – feature](#card-feature/cms) | Badge | Large card for a topic or category, like an area of study |
| News | [Card – news](#card-news/cms) | <ul><li>Tags</li><li>Badge</li></ul> | A story or announcement, with its date |
| Event | [Card – event](#card-event/cms) | Badge | An upcoming event, with its date, time and place |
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

- Keep text, cards, tables and lists at text width so lines stay easy to read
- Keep long lines comfortable to read. Long text stops at the reading width on its own, so don't stretch it
- Let images and stats use the full content width
- Use only the Default callout (Strong tone, sticker on the left) on Details pages. It uses the full content width
- Let the quote run edge to edge. Its text still lines up with the rest of the page
- Start with the hero (its breadcrumbs are built in), end with the footer
- The footer block always ends the page, the same on every layout: related content, the contact card (up to 3), quick links, then the footer. Quick links use the list hub with an image, titles with the arrow only. They can be one universal list for the whole site or set per page
- Use up to 12 cards in one card grid. If you need more, use a Card Grid Page instead
- When a section starts with its own heading, don't add extra space above it

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Headings go in order, with one page title in the hero
- **Design:** Nothing is cut off or overlapping at any screen width
- **Content:** Each section makes sense when read on its own
- **Developer:** Header, side navigation, main content and footer are separate landmarks
- **Developer:** Reading and tab order follow the single column, top to bottom
- **Developer:** The side navigation scrolls on its own when it is taller than the screen

## Developer spec checklist

### Page shell

| Element | Desktop, with side navigation | Desktop, without side navigation | Mobile |
| --- | --- | --- | --- |
| Header | Full width, stays at the top. Light theme, whatever the sections below it use; it turns Dark only when the whole page is set to Dark (same rule as the side navigation) | Same | Same |
| Side navigation | 280px wide, pinned to the left under the header, full height, 1px `--rvt-border-default` on its right edge. Light theme, whatever the sections beside it use; it turns Dark only when the whole page is set to Dark | None | None |
| Content column | Fills the space to the right of the side navigation | Full width | Full width |
| Page container | 1160px column after the 280px side menu (280 + 1160 = 1440), 1080px of content. On screens wider than 1440px the column centers in the space to the right of the menu; the header spans the window and the footer spans the space beside the menu | 1440px page box (1392px of content), centered in the window on screens wider than 1440px. The header and footer span the full window (content at the `spacing/24` gutter), so they grow past the page box; color bands also run the full window width | Full width |
| Gutter | `spacing/40` left and right (40px; left is measured from the side menu's border) | `spacing/24` left and right (24px). Tablet (768 to 1023px) too | `spacing/16` left and right (16px) |

### Sections

| Element | Desktop | Mobile |
| --- | --- | --- |
| Order | One column: hero (with its breadcrumbs), sections, footer | Same |
| Spacing rule | Top only. Every section carries the space above it and nothing has space below, so sections can be added, removed or reordered | Same |
| Breadcrumbs | In the hero, in the eyebrow's spot, `spacing/8` above the headline. No separate breadcrumbs row under the hero. The space above the hero is `spacing/96` (96px), with or without side navigation. With side navigation the menu starts `spacing/36` below the header (36px) and the menu title sits `spacing/36` under Back, so it lines up with the breadcrumbs, 96px below the header. One row; a long trail scrolls sideways | Hero keeps `spacing/40` (32px) on top; the trail wraps onto more lines |
| Space above each section | Themeable sections (see CMS suggestions) pick their own theme; the rest follow the page theme. The page sets all space between sections, always on top; components have no outside space. Same theme as the section above: `layout/section-gap` (80px), or `layout/section-gap-heading` (96px) above a section with a heading. Where the theme changes (in this example, around the Crimson quote): `layout/section-edge` (128px) on each side of the change, because the quote and its neighbours are open components; next to an edged component (stat group) none, so the colour ends on its own line. A coloured section that is the last one before the footer still gets `layout/section-edge` inside its colour at the bottom; the footer has its own top line (edged), so it adds no space there | Same theme: `layout/section-gap` (48px), `layout/section-gap-heading` (60px). Theme change: `layout/section-edge` (72px) each side (0 next to an edged component) |
| Space above the hero | `layout/page-top` (96px), with or without side navigation; the menu title lines up with the breadcrumbs. The hero itself has no top or bottom space | `layout/page-top` (60px) |
| Section that opens with a section heading | `layout/section-gap-heading` above the section (96px). The heading itself has no space above when it comes first | `layout/section-gap-heading` (60px) |
| Feature sections: quote, text essay, image hub with an intro | Always `layout/section-edge` (128px) above them and above the section after them, even when the themes around them are the same, so they always have room to breathe. Where the theme does change, the normal theme-change rule applies on each side. A plain photo image hub (no intro, in running text) keeps the normal gaps | `layout/section-edge` (72px) |
| Open and edged components | The stat group and the hero callout are edged (the hero callout from 2026-12-05): its own full-width lines start and end it, so a theme change sits right on its line (0). Every other component is open and gets `layout/section-edge` of its section's colour around it when the theme changes, including the callout (on a Crimson section the callout box keeps its darker fill inside the crimson), list hubs and card rows (2026-12-04) | Same, with `layout/section-edge` (72px) |
| Main headline inside running text (after a paragraph, list or other content in the same text block) | `spacing/80` above (80px) | 60px |
| Text width | Text blocks, tables, list hubs, the contact card and cards that sit with text (two side by side, or cards in a text block) are capped at 920px | Full content width |
| Reading width | Long body text (paragraphs, list hub and accordion text, hero intros) stops at `layout/reading-width` (800px), so lines stay comfortable to read. Small 14px body text uses `layout/reading-width-sm` (640px). Only the text is capped: its section, images, tables and cards keep their widths, and text stays flush left | Fills the screen (narrower than the cap) |
| Card grids | A row of three or more cards (like a section intro card grid) uses the full content width; every card in the row is as tall as the tallest one | Stacked, full content width |
| Content width | Stat groups use the full content width. Image hubs use the full content width too. Everything ends at the same right edge as the header buttons (24px from the edge) | Image hubs use the full content width |
| Full width | Hero, quote and footer backgrounds and borders run edge to edge. Their content lines up flush left with the other sections | Same |
| Footer | Footer theme is one site-wide setting (Light, Dark or Crimson), so every page inherits it; Light in these examples. With side navigation: spans the whole space to the right of the menu (from the menu border to the window edge), content at the page gutter. Without side navigation: spans the full window like the header, `spacing/24` gutter, flush left with the header lockup | Page gutter, same as the header |
| Footer block | Same on every layout, in this order: related content (two Default cards, tag and title only), contact card (one: Horizontal; two or three: Vertical, side by side, `spacing/16` apart, wrapping under 280px each), quick links (list hub with an image, titles and arrows only; one universal list or set per page), footer. Each part keeps its own space above | Same; contact cards stack |
| Side by side | Two cards in a row, `spacing/16` apart (16px); they stack when the row is under 600px wide | Stacked, `spacing/16` apart (16px) |
| Cards in a text block | Compact, Raised cards (Plain or Sticker, the eyebrow is optional), three across, `spacing/16` apart (16px), each row as tall as its tallest card. `spacing/32` above (32px). No more than 12 cards in one grid | Stacked, `spacing/16` apart (16px). `spacing/32` above (24px) |
