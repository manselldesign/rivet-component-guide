## What it is

A long-form page for one topic: a hero, then stacked sections of text, images and cards.

- A program or service page, like "Apply for financial aid"
- A policy or process page readers come back to
- An office page with contact details
- Any topic that needs room to explain

## When to use it

- One topic needs several sections
- Readers will scroll and scan
- Add side navigation when the page has sibling pages in a section

## When not to use it

- Many items to browse: use the Card Grid Page
- A person: use a profile page
- A site's home page: use the Index Page

## Types

- **With side navigation:** For pages inside a section, like Admissions. The menu stays put while the page scrolls
- **Without side navigation:** For standalone pages. Content centers under a full-width header

On Mobile, both are one column with no side navigation.

## What goes where

One column, top to bottom. The hero always starts the page and the footer block always ends it.

| Section | Width | Can reorder? | Optional? |
| --- | --- | --- | --- |
| Hero – Callout, with breadcrumbs | Full width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| Image hub | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Text block | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Stat group | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Note (Default alert) | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Quote | Full width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| News cards, two across | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Heading and table | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Heading and accordion | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Text block with compact cards, three across | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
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
| [Hero](#hero-callout/cms) | Callout, breadcrumbs in the eyebrow's spot | Light | Nothing | <span class="rvt-badge">Yes</span> |

### Main page content

Editors can add, move, repeat and remove these. Shown in the example's order.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Image hub](#image-hub/cms) | Single, photo only | Light | Intro | <span class="rvt-badge">Yes</span> only with an intro |
| [Text block](#text-block/cms) | Text width | Light | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| [Stat group](#stat-group/cms) | Four across; two by two beside the side navigation | Light | Nothing | <span class="rvt-badge">Yes</span> |
| [Note](#alert/cms) | Default alert: Info, title and body | Light | List | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| [Quote](#quote/cms) | Impact; Compact beside the side navigation | Crimson | Photo | <span class="rvt-badge">Yes</span> |
| [Card grid](#card-grid/cms) | News, two across, no intro | Light | Badge | <span class="rvt-badge">Yes</span> |
| [Table](#table/cms) | Default, under a heading | Light | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| [Accordion](#accordion/cms) | Default, under a heading | Light | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| [Card grid](#card-grid/cms) | In a text block: Compact, three across, no intro | Light | Badge | <span class="rvt-badge">Yes</span> |

Up to 12 cards per card grid.

### Card types

> [!default] Card notes in the CMS
> Picking a card type shows a short note on what it's for.

| Card type | Component | Hide | Note in the dropdown |
| --- | --- | --- | --- |
| Compact | [Card](#card/cms) | <ul><li>Image</li><li>List</li><li>Bottom row</li><li>Badge</li></ul> | Smaller card for highlights, like program benefits, or a few quick links |
| Default | [Card](#card/cms) | <ul><li>List</li><li>Tags</li><li>Badge</li></ul> | All-purpose card for pages, programs, resources or highlights |
| Feature | [Card – feature](#card-feature/cms) | Badge | Large card for a topic or category, like an area of study |
| News | [Card – news](#card-news/cms) | <ul><li>Tags</li><li>Badge</li></ul> | A story or announcement, with its date |
| Event | [Card – event](#card-event/cms) | Badge | An upcoming event, with its date, time and place |
| Profile | [Card – profile](#card-profile/cms) | Nothing | A person, like a faculty or staff member |

The contact card isn't listed. It lives in the footer block.

### Footer block

Same on every layout. Always last, in this order. Only the footer is required. Quick links and the footer share one theme (Light or Crimson), picked on each page. Related content and contact cards are always Light.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Card grid](#card-grid/cms) | Related content: Default cards, two across, "Related content" title | Light, always | <ul><li>Image</li><li>Description</li><li>Bottom row</li><li>Badge</li></ul> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span>, always Light |
| [Contact card](#card-contact/cms) | 1 contact: Horizontal. 2–3: Vertical, side by side | Light, always | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span>, always Light |
| [List hub](#list-hub/cms) | Quick links: Image with links, "Quick links" eyebrow | Follows the block | <ul><li>Description</li><li>Metadata</li><li>Badge</li></ul> | <span class="rvt-badge">Yes</span> with the block |
| [Footer](#footer/cms) | Default | Follows the block | Nothing | <span class="rvt-badge">Yes</span> with the block |

- **Contact cards:** Up to 3
- **Quick links:** One site-wide list, or set per page
- **Header buttons:** The site's buttons (like Visit and Apply), set for this page, or none. See [Header](#header/cms)
- **Footer block theme:** One setting for quick links and the footer together, picked on each page: Light (suggested) or Crimson. Related content and contact cards are always Light. They have no theme setting
- **Header, side navigation and breadcrumbs:** Come from the site and template

## Layout tips

- **Text width:** Text, cards, tables and lists
- **Full content width:** Images and stats
- **Notes:** Use the Default alert for something readers shouldn't miss, like a deadline. Details pages don't use callouts
- **Quote:** Runs edge to edge
- **Cards:** Up to 12 per grid. Need more? Use the Card Grid Page
- **Heading space:** Don't add any. The layout handles it

## Accessibility checklist
Check these before the page goes live.

- **Design:** Headings go in order, with one page title in the hero
- **Design:** Nothing is cut off or overlapping at any screen width
- **Content:** Each section makes sense on its own
- **Developer:** Header, side navigation, main content and footer are separate landmarks
- **Developer:** Reading and tab order follow the column, top to bottom
- **Developer:** The side navigation scrolls on its own when taller than the screen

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
| Order | Hero, sections, footer block | Same |
| Spacing rule | Space goes on top only. Components have no outside space, so sections can be added, removed or reordered | Same |
| Space above the hero | `layout/page-top` (96px). The hero has no top or bottom space of its own | `layout/page-top` (60px) |
| Breadcrumbs | In the hero, in the eyebrow's spot, `spacing/8` above the headline. One row; long trails scroll sideways. No breadcrumbs row under the hero. With side navigation the menu (Sidenav – Drilldown) has `spacing/40` above Back and `spacing/28` under it, so its title starts 92px below the header and lines up with the breadcrumbs. If the Back label wraps, the menu moves down, the gap under Back stays and the title no longer has to line up | Trail wraps |
| Gap, same theme | `layout/section-gap` (80px) | 44px |
| Gap above a section heading | `layout/section-gap-heading` (96px). In a text block the section heading carries this space itself, so the section adds nothing more | 56px |
| Gap, theme change | `layout/section-edge` (128px) on each side, in that side's color. 0 next to an edged component: the color ends on its line | 72px; 0 edged |
| Edged vs open | Edged (own full-width lines): stat group, hero callout. Everything else is open, including notes, list hubs and card rows | Same |
| Last section before the footer | If colored, keeps `layout/section-edge` inside its color at the bottom. The footer is edged, so it adds none. Related content and contact cards are always Light. When quick links take a different color than the section above, they start with `layout/section-edge` inside their color | 72px |
| Feature sections | Quote, text essay, image hub with an intro: always `layout/section-edge` (128px) above them and above the next section, even with no theme change. A plain photo image hub keeps normal gaps | 72px |
| Themes | Themeable sections (see CMS suggestions) pick their own theme; the rest follow the page. Here the quote is Crimson | Same |
| Section heading to its first paragraph | `spacing/24` (24px). Other paragraphs, including under H3s, keep `spacing/16` | 16px |
| Section heading inside running text | `layout/section-gap-heading` above (96px), the same as any section heading | 56px |
| Text width | 920px cap: text blocks, tables, list hubs, contact cards, and cards that sit with text | Full content width |
| Reading width | Body text stops at `layout/reading-width` (800px); 14px text at `layout/reading-width-sm` (640px). Only the text is capped; it stays flush left | Fills the screen |
| Content width | Stat groups and image hubs. Everything ends at the header buttons' right edge (24px from the edge) | Image hubs: full content width |
| Full width | Hero, quote and footer backgrounds and borders run edge to edge. Content stays flush left | Same |
| Quote | Impact without side navigation; Compact beside it | Impact |
| Card rows | Rows of three or more use the full content width. Cards match the tallest in the row | Stacked |
| Two cards side by side | `spacing/16` apart. Stack under 600px of row width | Stacked, 16px apart |
| Cards in a text block | Compact, Raised (Plain or Sticker, eyebrow optional), three across, `spacing/16` apart, `spacing/responsive/xs` above. Rows match the tallest card. Up to 12 per grid | Stacked, 16px apart, 24px above |
| Footer block | Related content (two Default cards, tag and title only), contact cards, quick links (list hub with an image, titles and arrows only), footer. Contact cards: 1 = Horizontal; 2–3 = Vertical, `spacing/16` apart, wrapping under 280px each | Contact cards stack |
| Footer | Takes the footer block theme (Light here), picked on each page. With side navigation: from the menu border to the window edge, content at the page gutter. Without: spans the window, `spacing/24` gutter, flush left with the header lockup | Page gutter |
