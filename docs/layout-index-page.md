## What it is

The front door of a site or section. It shows what the place is like and sends readers deeper.

- A campus home page, like IU Bloomington's
- A school home page, like "Kelley School of Business"
- A section landing page, like "Admissions" or "Campus life"
- Any page that welcomes readers and points them inward

## When to use it

- A home page or the first page of a section
- The section has several kinds of content: programs, stories, news, links
- Add side navigation when the section has its own menu. Never on the home page

## When not to use it

- One topic with a long explanation: use the Details Page
- A long list to browse: use the Card Grid Page
- A person: use a profile page

## Types

- **Home page, without side navigation:** Always used for the site root. The header already lists the sections
- **Section page, with side navigation:** For the first page of a section, like "Admissions". The menu title is this page, so no menu item is current. The section is current in the header

On Mobile, both are one column with no side navigation.

### Hero types

- **Statement (one, two or three images):** Centered headline over edge-to-edge photos, with an optional card for a deadline or news. Use when photos tell the story
- **Feature:** Headline and "On this page" list beside a wide photo. Use when readers need to jump down the page
- **Split:** Text beside a tall photo, with an "On this page" list. Use with one strong image

No breadcrumbs: index pages are top-level.

## What goes where

One column, top to bottom. The hero always starts the page and the footer block always ends it (this example uses quick links and the footer).

| Section | Width | Can reorder? | Optional? |
| --- | --- | --- | --- |
| Hero (Statement, Feature or Split) | Full width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| Stat group | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Text essay | Centered, 640px | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Featured cards with intro, Dynamic grid | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| List hub, image with links | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Image hub | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Billboards | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| News cards with intro, three across | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Quote | Full width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Callout | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Quick links | Content width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| Footer | Full width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |

## CMS suggestions

Suggested starting setup. Editors can change any of it. Each name opens that component's CMS suggestions. **Hide** lists the parts turned off.

### Hero

Always first. Pick one hero type.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Hero](#hero-statement/cms) | Statement, one image | Crimson | Nothing | <span class="rvt-badge">Yes</span> |

Other hero types: [Hero – Feature](#hero-feature/cms), [Hero – Split](#hero-split/cms).

### Main page content

Editors can add, move, repeat and remove these. Shown in the example's order.

| Component | Type | Theme | Hide | Themeable? |
| --- | --- | --- | --- | --- |
| [Stat group](#stat-group/cms) | Four across; two by two beside the side navigation | Crimson | Nothing | <span class="rvt-badge">Yes</span> |
| [Text Essay](#text-essay/cms) | One column | Light | Nothing | <span class="rvt-badge">Yes</span> |
| [Card grid](#card-grid/cms) | Feature, Left, Grid layout Dynamic (up to 4 cards), with intro and button | Light | Badge | <span class="rvt-badge">Yes</span> |
| [List hub](#list-hub/cms) | Image with links, 5 links | Light | Nothing | <span class="rvt-badge">Yes</span> |
| [Image hub](#image-hub/cms) | With an intro | Light | Nothing | <span class="rvt-badge">Yes</span> only with an intro |
| [Billboard](#billboard/cms) | Stacked | Light | Nothing | <span class="rvt-badge">Yes</span> |
| [Card grid](#card-grid/cms) | News, Centered, three across, with intro and button | Light | Badge | <span class="rvt-badge">Yes</span> |
| [Quote](#quote/cms) | Impact; Compact beside the side navigation | Crimson | Photo | <span class="rvt-badge">Yes</span> |
| [Callout](#callout/cms) | Default | Light | Nothing | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |

Up to 12 cards per card grid.

### Card types

> [!default] Card notes in the CMS
> Picking a card type shows a short note on what it's for.

| Card type | Component | Hide | Note in the dropdown |
| --- | --- | --- | --- |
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

- **Edges:** Line every section up on the same left and right edges
- **Text essay:** Short: a title, one or two paragraphs, up to two buttons
- **Heart:** Write the text essay as a statement, not a notice. Save deadlines and numbers for a callout
- **Audience:** Write for the main one. On a home page that's usually prospective students: life at IU first, then visit and apply
- **Cards:** Three per row. Tablets show two
- **Quote:** Runs edge to edge

## Accessibility checklist
Check these before the page goes live.

- **Design:** Headings go in order: one page title in the hero, one heading per section
- **Design:** Text on the Crimson band meets WCAG 2.1 AA contrast in every theme
- **Design:** Nothing is cut off or overlapping at any screen width
- **Content:** Photos have alt text that says what matters. Photos next to a title that already says it can have empty alt text
- **Content:** Link and button text says where it goes, like "See all majors", not "Read more"
- **Developer:** Header, side navigation, main content and footer are separate landmarks
- **Developer:** Reading and tab order follow the column, top to bottom
- **Developer:** Each card is one link and one tab stop

## Developer spec checklist

### Page shell

| Element | Desktop, with side navigation | Desktop, without side navigation | Mobile |
| --- | --- | --- | --- |
| Header | Full width, stays at the top. Always Light, from the site settings | Same | Same |
| Side navigation | 280px, pinned left under the header, full height. 1px `--rvt-border-default` on the right. No current item: the menu title is this page. Light unless the whole page is Dark | None | None |
| Content column | Fills the space right of the menu | Full width | Full width |
| Page container | 1160px column beside the 280px menu (1440 total), 1080px of content. Wider screens: the column centers beside the menu | 1440px box (1392px of content), centered. Header, footer and color bands span the window | Full width |
| Gutter | `spacing/responsive/md` each side (left from the menu border) | `spacing/24` each side, tablet too | `spacing/16` each side |

### Sections

| Element | Desktop | Mobile |
| --- | --- | --- |
| Order | Crimson band (hero, stat group), text essay, featured cards, list hub, image hub, billboards, news cards, Crimson quote, callout, quick links, footer | Same |
| Spacing rule | Space goes on top only. Components have no outside space, so sections can be added, removed or reordered | Same |
| Space above the hero | `layout/page-top` (96px). With side navigation the menu starts lower so its title lines up with the hero's first line. The hero has no top or bottom space of its own | `layout/page-top` (60px) |
| Hero | Statement (one, two or three images), Feature or Split, all optional parts on. Headline is the page's `h1`. No breadcrumbs | Same |
| Gap, same theme | `layout/section-gap` (80px) | 44px |
| Gap above a section heading | Section intros and list hubs: `layout/section-gap-heading` (96px) | 56px |
| Gap, theme change | `layout/section-edge` (128px) on each side, in that side's color. 0 next to an edged component: the color ends on its line | 72px; 0 edged |
| Edged vs open | Edged (own full-width lines): stat group, hero callout. Everything else is open, including the callout (keeps its darker box on Crimson), list hubs and card rows | Same |
| Last section before the footer | If colored, keeps `layout/section-edge` inside its color at the bottom. The footer is edged, so it adds none. Related content and contact cards are always Light. When quick links take a different color than the section above, they start with `layout/section-edge` inside their color | 72px |
| Feature sections | Quote, text essay, image hub with an intro: always `layout/section-edge` (128px) above them and above the next section, even with no theme change. A plain photo image hub keeps normal gaps | 72px |
| Section themes | No page theme: each section picks its own. The example's switcher shows: **Light**: hero, stat group, the band (list hub, billboards) and quote are Crimson; the rest Light. **Dark**: all Dark (Crimson takes the Dark treatment). **Crimson**: all Crimson. To build: compare each section's theme with its neighbours and add edge space only where it differs | Open 72px, edged 0 |
| Content width | Stat group, card rows, list hubs, billboards, callout and quick links all share the same left and right edges | Full content width |
| Reading width | Long body text (section intros, hero intros, list hub ledes) stops at `layout/reading-width` (800px). Only the text is capped | Fills the screen |
| Stat group | Four across without side navigation; two by two with it. Stickers and note on. Lines run edge to edge; content flush left | Stacked |
| Featured cards | Section intro (Featured card grid, Left): meta, title, body, button on the right, bottom-aligned, `spacing/responsive/2xl` from the text. `rvt-card-feature` (Image) cards in the Dynamic grid layout, `spacing/4` apart, `spacing/responsive/xs` below the intro, no Featured badge. 3 cards: one wide card across the top, two below. 4 cards: one wide card on top, three below (two below and one wide at the bottom with side navigation). 2 or fewer: wide cards, one per row. Under 600px of row width: stacked | Stacked, button below the text, cards 24px apart |
| Card padding | 24px on every side | Same |
| Text essay | Centered, one 640px column: sticker (96px), eyebrow, title, paragraphs, up to two buttons. No subheading or list | Full width, sticker 64px |
| Image hub | Landscape, Start, with intro and caption. Full content width, ending at the header buttons | Full content width |
| List hub, image with links | Photo on the left, eyebrow and 5 links on the right (degree levels in the example). Links only. A list hub holds up to 5 links | Stacked |
| Billboards | Two, `spacing/responsive/2xl` apart: the first with a list of links, the second reversed with one button. Titles are `h2` | Stacked, 48px apart |
| News cards | Section intro (Default card grid, Centered): meta, title and button, centered, `spacing/responsive/xs` above the cards. Three `rvt-card-news` (Image, Outlined), `spacing/16` apart, with the external link arrow and date, no tag badges. Under 900px: two across. Under 600px: stacked | Stacked, 24px apart |
| Quote | Impact without side navigation; Compact beside it. Background edge to edge, content flush left. Crimson on a Light page; follows the page on Dark and Crimson | Impact |
| Callout | Sticker, Strong, Left. Title is `h2` | Stacked |
| Quick links | List hub, image with links, "Quick links" eyebrow, links only. Always last before the footer | Stacked |
| Footer | Takes the footer block theme (Light here), picked on each page. With side navigation: from the menu border to the window edge, content at the page gutter. Without: spans the window, `spacing/24` gutter, flush left with the header lockup | Page gutter |
