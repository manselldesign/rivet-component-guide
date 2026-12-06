## What it is

The front door of a site or a section. A hero sets the tone, then rows of stats, cards, stories, billboards and news show what the place is like and point readers to the pages inside it, down to the footer. It works like a home page: its job is to make people want to explore.

- A campus home page, like IU Bloomington's, written for prospective students
- A school or college home page, like "Kelley School of Business"
- A section landing page, like "Admissions" or "Campus life"
- Any page whose main job is to welcome readers and send them deeper into the site

## When to use it

- Use it for a home page or the first page of a section, when readers need an overview and a way in
- Use it when the section has several kinds of content to show: programs, stories, news and quick links
- Use it with side navigation when the section has its own menu of pages
- The home page (the site's root) is always one column. Never add side navigation to it

## When not to use it

- Don't use it for one topic that needs long explanation. Use the Details Page instead
- Don't use it for a long list of items to browse. Use a card grid page instead
- Don't use it for a person. Use a profile page instead

## Types

- **Home page, without side navigation:** The page content is centered under a full-width header. The home page (the site's root) always uses this type. The header already lists the top-level sections, so a side menu would only repeat it
- **Section page, with side navigation:** For the first page of a section, like "Admissions". The section's menu sits on the left and stays in place while the page scrolls. The menu title is this page, so no item in the menu is marked current. The section is current in the header

On Mobile both types look the same: one column, no side navigation.

### Hero types

- **Statement, one, two or three images:** A centered headline over one wide photo or a row of photos, with an optional card for a deadline or news item. Use it when photos tell the story
- **Feature:** A headline with an "On this page" list beside a wide photo. Use it when readers need a quick way to jump down the page
- **Split:** Text on one side and a tall photo on the other, with an "On this page" list. Use it for a section with a strong single image

Index pages are top-level pages, so the hero has no breadcrumbs.

## What goes where

Everything under the header sits in one column, top to bottom in this order. Optional sections can be left out. Sections that can be reordered can move or repeat as the content needs. The hero always starts the page. The footer block always ends it (related content, contact card, quick links, footer); this example uses quick links and the footer.

| Section | Width | Can reorder? | Optional? |
| --- | --- | --- | --- |
| Hero (Statement, Feature or Split) | Full width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| Stat group | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Section intro with featured cards, three across | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Text essay, one column | Centered, in its own 640px column | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Image hub | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| List hub, text with links | Content width, on a Crimson band | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Billboards | Content width, on the same Crimson band as the list hub | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Section intro with news cards, three across | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Quote | Full width, edge to edge | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Callout | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| List hub, quick links | Content width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| Footer | Full width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |

## CMS suggestions

Our preferred starting setup for this page type. Editors can change any of it in the CMS: swap types, change themes, show or hide parts, and add, move or remove sections. Each name opens that component's CMS suggestions in a new window. **Hide** lists the parts turned off in this setup.

### Hero

Always first. Pick one hero type.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Hero](#hero-statement/cms) | Statement, one image | Crimson | Nothing | <span class="rvt-badge">Yes</span> |

Other hero types on this layout: [Hero – Feature](#hero-feature/cms), [Hero – Split](#hero-split/cms).

### Main page content

Sections editors can add, move, repeat and remove, shown in the order of the example.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Stat group](#stat-group/cms) | Four across; two by two beside the side navigation | Crimson | Nothing | <span class="rvt-badge">Yes</span> |
| [Card grid](#card-grid/cms) | Feature, Left, three across, with intro and button | Light | Badge | <span class="rvt-badge">Yes</span> |
| [Text Essay](#text-essay/cms) | One column | Light | Nothing | <span class="rvt-badge">Yes</span> |
| [Image hub](#image-hub/cms) | With an intro | Light | Nothing | <span class="rvt-badge">Yes</span> only with an intro |
| [List hub](#list-hub/cms) | Text with links | Crimson | Nothing | <span class="rvt-badge">Yes</span> |
| [Billboard](#billboard/cms) | Stacked | Crimson | Nothing | <span class="rvt-badge">Yes</span> |
| [Card grid](#card-grid/cms) | News, Centered, three across, with intro and button | Light | Badge | <span class="rvt-badge">Yes</span> |
| [Quote](#quote/cms) | Impact; Compact beside the side navigation | Crimson | Photo | <span class="rvt-badge">Yes</span> |
| [Callout](#callout/cms) | Default | Light | Nothing | <span class="rvt-badge">Yes</span> |

Up to 12 cards in one card grid.

### Card types

> [!default] Card notes in the CMS
> When an editor picks a card type, a quick note shows what that card is for, so the choice is easy.

| Card type | Component | Hide | Note in the dropdown |
| --- | --- | --- | --- |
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

- Line every section up on the same left and right edges. Card rows, list hubs, billboards, the callout and quick links all use the full content width
- Keep long lines comfortable to read. Long text stops at the reading width on its own, so don't stretch it
- Keep the text essay short: a title, one or two paragraphs and up to two buttons. It stays in its own 640px column, centered on the page
- Write for the people you most want to reach. On a home page, that's usually prospective students: lead with what life at IU is like, then how to visit and apply
- Let the quote run edge to edge. Its text still lines up with the rest of the page
- The footer block always ends the page, the same on every layout: related content, the contact card (up to 3), quick links, then the footer. Quick links use the list hub with an image, titles with the arrow only. They can be one universal list for the whole site or set per page
- Show three cards in a row. Every card in a row is as tall as the tallest one. On tablets the cards go two across so they never get squeezed
- Cards have 24px of padding on every side
- When a section starts with its own heading, it gets more space above it so the page reads in clear chunks

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Headings go in order, with one page title in the hero and one heading for each section
- **Design:** Text on the Crimson band meets WCAG 2.1 AA contrast in every theme
- **Design:** Nothing is cut off or overlapping at any screen width
- **Content:** Every photo has alt text that says what matters in it. Photos beside a title that already says what they show can have empty alt text
- **Content:** Link and button text says where it goes, like "See all majors", not "Read more"
- **Developer:** Header, side navigation, main content and footer are separate landmarks
- **Developer:** Reading and tab order follow the single column, top to bottom
- **Developer:** Each card is one link, so it is one tab stop

## Developer spec checklist

### Page shell

| Element | Desktop, with side navigation | Desktop, without side navigation | Mobile |
| --- | --- | --- | --- |
| Header | Full width, stays at the top. Light theme, whatever the sections below it use; it turns Dark only when the whole page is set to Dark (same rule as the side navigation) | Same | Same |
| Side navigation | Pinned to the left under the header, full height, 1px `--rvt-border-default` on its right edge. No item is current: the menu title is this page. Light theme, whatever the sections beside it use; it turns Dark only when the whole page is set to Dark | None | None |
| Content column | Fills the space to the right of the side navigation | Full width | Full width |
| Page container | 1160px column after the 280px side menu (280 + 1160 = 1440), 1080px of content. On screens wider than 1440px the column centers in the space to the right of the menu; the header spans the window and the footer spans the space beside the menu | 1440px page box (1392px of content), centered in the window on screens wider than 1440px. The header and footer span the full window (content at the `spacing/24` gutter), so they grow past the page box; color bands also run the full window width | Full width |
| Gutter | `spacing/40` left and right (40px; left is measured from the side menu's border) | `spacing/24` left and right (24px). Tablet (768 to 1023px) too | `spacing/16` left and right (16px) |

### Sections

| Element | Desktop | Mobile |
| --- | --- | --- |
| Order | One column: hero, stat group, featured cards, text essay, image hub, Crimson band (list hub, billboards), news cards, quote, callout, quick links, footer | Same |
| Hero | Statement (one, two or three images), Feature or Split, with every optional part on. The headline is the page's `h1`. No breadcrumbs | Same |
| Spacing rule | Top only. Every section carries the space above it and nothing has space below, so sections can be added, removed or reordered | Same |
| Space above each section | Every section picks its own theme (Light, Dark or Crimson). The page sets all space between sections, always on top; components have no outside space. Same theme as the section above: `layout/section-gap` (80px). Where the theme changes, each side of the change pads its own side: `layout/section-edge` (128px) next to an open component, none next to an edged one (stat group): the colour ends on its own line. A coloured section that is the last one before the footer still gets `layout/section-edge` inside its colour at the bottom; the footer has its own top line (edged), so it adds no space there | Same theme: `layout/section-gap` (48px). Theme change: `layout/section-edge` (72px) open, 0 edged |
| Space above the hero | `layout/page-top` (96px), with or without side navigation; with side navigation the menu starts lower so its title lines up with the hero's first line. The hero itself has no top or bottom space | `layout/page-top` (60px) |
| Section that opens with a section heading | Section intros and list hubs: `layout/section-gap-heading` above (96px) | `layout/section-gap-heading` (60px) |
| Feature sections: quote, text essay, image hub with an intro | Always `layout/section-edge` (128px) above them and above the section after them, even when the themes around them are the same, so they always have room to breathe. Where the theme does change, the normal theme-change rule applies on each side. A plain photo image hub (no intro, in running text) keeps the normal gaps | `layout/section-edge` (72px) |
| Open and edged components | The stat group and the hero callout are edged (the hero callout from 2026-12-05): its own full-width lines start and end it, so a theme change sits right on its line (0). Every other component is open and gets `layout/section-edge` of its section's colour around it when the theme changes, including the callout (on a Crimson section the callout box keeps its darker fill inside the crimson), list hubs and card rows (2026-12-04) | Same, with `layout/section-edge` (72px) |
| Content width | Stat group, card rows, list hubs, billboards, callout and quick links use the full content width, so every section shares the same left and right edges | Full content width |
| Stat group | Full width type without side navigation (four across); Side nav type with it (two by two). Stickers and the note on. Its lines run edge to edge; content is flush left with the page | Stacked |
| Featured cards | Section intro (Featured card grid, Left): meta, title, body, then the button on the right, bottom-aligned, `spacing/64` from the text. Three `rvt-card-feature` (Image) cards, `spacing/16` apart (16px), `spacing/32` below the intro, no Featured badge. Columns follow the row's own width: under 900px (tablets, or beside the side menu on smaller screens) the cards go two across and a third card wraps below, flush left, the same width as the first; under 600px they stack | Stacked, button below the text, cards `spacing/24` apart (24px) |
| Section themes | There is no page theme: each section picks its own, like in the CMS. The example's theme switcher shows three setups: **Light**: the hero and stat group, the list hub and billboards, and the quote are Crimson, everything else Light. **Dark**: every section is Dark (Crimson sections take the Dark treatment). **Crimson**: every section is Crimson. On Dark and Crimson nothing changes colour, so only the normal gaps apply. Where two neighbouring sections have different themes, both sides get edge space, set by the component at that end: **open** components (bare text, photos or cards: image hub, quote, text essay, card rows) `layout/section-edge` (128px); **edged** components (with their own full-width lines: stat group) no edge space: the colour stops exactly on the component's own line. Neighbours with the same theme never add edge space. The first section starts with the space above the hero instead. Developer view: each section has a theme setting; compare it with the section before and after, and add edge space only where it differs | Open 72px, edged 0 |
| Text essay | One column, centered: sticker (96px), eyebrow, title, paragraphs and up to two buttons. Keep it simple: no subheading or list. Everything sits in one 640px column, centered, including the body text | Full width, sticker 64px |
| Image hub | Landscape, Start, with intro and caption. Full content width, ending at the header buttons | Full content width |
| List hub, text with links | Intro (kicker, `h2` headline, lede, button) on the left and the "On this page" links on the right. Links only | Stacked |
| Billboards | Two billboards, `spacing/64` apart (64px): the first with a list of links, the second reversed with one button. Titles are `h2` | Stacked, `spacing/64` apart (48px) |
| News cards | Section intro (Default card grid, Centered): meta, title and button, stacked and centered, `spacing/32` above the cards. Three `rvt-card-news` (Image, Outlined) cards, `spacing/16` apart (16px), with the external link arrow, the date and no tag badges. Under 900px of row width they go two across (a third wraps below, flush left); under 600px they stack, `spacing/24` apart | Stacked, `spacing/24` apart (24px) |
| Quote | Size follows the columns: **Impact** on one-column pages (no side navigation), **Compact** beside the side navigation. Background runs edge to edge; content is flush left with the other sections. Crimson on a Light page; follows the page on Dark and Crimson | Impact (mobile is always one column) |
| Callout | Sticker, Strong, Left. Title is `h2` | Stacked |
| Quick links | List hub, image with links, eyebrow "Quick links", links only. Always the last section before the footer | Stacked |
| Footer | Footer theme is one site-wide setting (Light, Dark or Crimson), so every page inherits it; Light in these examples. With side navigation: spans the whole space to the right of the menu (from the menu border to the window edge), content at the page gutter. Without side navigation: spans the full window like the header, `spacing/24` gutter, flush left with the header lockup | Page gutter, same as the header |
| Reading width | Long body text (section intro bodies, hero intros, list hub ledes) stops at `layout/reading-width` (800px). Only the text is capped | Fills the screen |
