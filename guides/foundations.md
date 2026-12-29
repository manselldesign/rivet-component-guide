# Foundations

## The type scale
Rivet uses one size scale for all text. The base is **18px body text** on desktop.

| Range | Sizes (px) | How the steps grow |
| --- | --- | --- |
| Small | 12, 14, 16 | 2px steps. Small text needs even, predictable steps |
| Reading | **18**, 20, 23, 26, 29 | About **1.125×** each step (a "major second"), rounded to whole pixels. Close steps keep long pages calm and even |
| Display | 42, 48, 54, 68 | Bigger jumps, so display text stands clearly apart from headings. 42, 48 and 54 are 6px apart; 68 is only for the homepage hero (Hero – Statement) |

**Hero titles** come in two levels: the homepage hero, `display/2xl/caps` (68 / 36), and every other page hero, `display/xl/*` (54 / 29). Each hero keeps one title size on every page, whatever the title's length. The CMS suggests 50 characters or fewer for all-caps hero headlines, and no em dashes. Section headings, `display/md/strong` (42 / 23), sit one step below.

## Line height
- Every line height sits on a **4px grid**, so text lines up with the spacing tokens
- **Body, action, tag and link text share one line height per size:** 12px is 16, 14px is 20, 16px is 24, 18px is 28. Headings at the same size are tighter (16/20, 20/24, 23/28), and single-line component text can match its size
- **Body text** gets room to breathe: about 1.35–1.55× its size (18/28, 16/24, 14/20, 29/40)
- **Headings** are tighter: about 1.1–1.25× (36/40, 29/36, 20/24)
- **Large display text** (42–68px) is tightest: about 1.0–1.15× (68/68, 54/56, 48/52, 42/48), so big lines read as one block. Smaller display sizes (23–29px) use heading line heights
- **Single-line component text** (avatar initials, lockups, required marker) mostly uses a line height equal to its size, so it centers exactly in its container
- **Documented exceptions.** These differ from the tracks on purpose; build them exactly as listed:
    - Every display size that drops to 29px is 29/32 on mobile (`display/xl/caps`, `display/xl/strong`, `display/lg/strong`, `editorial/xl/strong`, `link/serif-xl/strong`), so big headlines stay compact on small screens
    - `heading/2xl/strong` (the page H2) is 23/32 on mobile, so section headings have room when they wrap on narrow screens
    - `body/md/*` is 18/24 on mobile
    - The logo lockup name is 15/17 (14/16 on mobile) and stat numbers are 42/44, set for optical fit
- Each text style's description in Figma names its track and any exception

## Mobile sizes
Sizes 16px and under never change. Larger text shrinks so it fits a narrow screen, and the line height drops with it, staying on the 4px grid. Between a 375px and a 1024px screen, these sizes glide from one to the other (see **Smooth scaling** under Page containers).

| Group | What happens on mobile | Example (desktop → mobile) |
| --- | --- | --- |
| Body | Drops one step | 18 → 16, 20 → 18, 29 → 26 |
| Heading | Settles at 20–23px | 36 → 23, 26 → 23, 23 → 20 |
| Display and editorial | Shrinks the most, to about 55% of the desktop size; nothing is larger than 36px. `editorial/md/strong` (29px) stays 29 | 68 → 36, 54 → 29, 48 → 29, 42 → 23, 29 → 23, 26 → 20, 23 → 20 |
| Action, tag, small text | Stays the same, except `action/xl/strong` (20 → 18). `action/xl/strong-fixed` stays 20 | 16 → 16, 14 → 14 |

## Fonts
| Font | Used for | Why |
| --- | --- | --- |
| Roboto Flex | Display, headings, body, actions, links | One variable font for nearly everything, so weight and width can be tuned exactly |
| Roboto Mono | Tags | Even letter widths make short labels and metadata read as labels, not sentences |
| Crimson Pro | Editorial | A serif for storytelling moments, like quotes and feature intros |

### Variable font settings
Roboto Flex is a variable font, so each style sets a few axes explicitly. These are the complete settings, by group. Anything not listed is at the font's default.

| Group | Weight (`wght`) | Width (`wdth`) | Extra axes | Tracking | Case |
| --- | --- | --- | --- | --- | --- |
| Display, strong | 700 | 100% | `YTAS` 720, `YTLC` 530 | −0.5px (`font/tracking/tight`) | as written |
| Display, caps | 825 | 100% | `slnt` -10 | none | uppercase |
| Heading | 700 | 110% | `YTAS` 720, `YTLC` 530 | none | as written |
| Body | 350 regular, 600 strong | 110% | none | none | as written |
| Action | 350 regular, 600 strong | 110% | none | none | as written |
| Link (sans) | 350 | 110% | none | none | as written, underlined |
| Tag (Roboto Mono) | 375 regular and caps, 600 strong | n/a | none | 0.5px; 2px for caps | caps styles uppercase |
| Editorial (Crimson Pro) | 600 | n/a | none | none | as written |
| Component: avatar | 600 | 100% | none | none | as written |
| Component: required marker | 700 | 110% | `slnt` -10 | none | as written |
| Component: number | 825 strong, 350 regular | 150% | none | none | as written |
| Component: lockup | 700 names, 600 titles, 350 campus name | 90% unit name, 40% titles and campus name | none | 0.25px on the two titles | titles and campus name uppercase |

**Underlines, everywhere:** every text underline (hover, focus, selected and current-page states) is 2px, at the font's own underline position, with no offset: `text-decoration-thickness: 2px; text-underline-position: from-font; text-underline-offset: 0`.

**Inline links** (2026-12-10): links that sit in text and are underlined at rest (card details, contact info, accordion text, hero profile details) use a 1px underline at rest. On hover and keyboard focus they take the Link (Normal) hover: `text/brand-strong` and a 2px underline, with a 150ms color fade (instant with reduced motion). Same underline position, no offset.

One exception: the image hub intro links use an underline that grows with their large serif text: 7.5% of the text size at rest and 11% on hover, rounded to whole pixels (4px and 6px on desktop, 3px and 4px on phones).

- **Weights** are exact numbers: 350 regular, 375 regular and caps tags (12px mono reads thin at 350), 600 strong, 700 bold (headings and display), 825 extra-heavy (caps accents and big numbers)
- **Width 110%** on headings, body, actions and links makes letters slightly wider and more open, and gives Rivet its look. Links match body text so they sit flush inside a paragraph
- **Width 100%** on all display text. Strong display is already large and bold, so it keeps its normal width. Caps display's heavy, slanted capitals are already wide
- **Taller ascenders and lowercase** (`YTAS` 720, `YTLC` 530) on headings and strong display text make large text read more clearly. Caps display text doesn't need them: it has no lowercase, and the slant does the work instead
- **Slant** -10 on caps display text is the one slanted style in the system

Weight, width, slant and optical size are variables (`font/weight/*`, `font/width/*`, `font/slant/standard`, `font/optical-size/standard`). The ascender and lowercase heights are set on each heading and display style directly.

## Style groups
| Group | Sizes | Rationale |
| --- | --- | --- |
| Display | 23–68 | For hero and marketing moments. Sizes run `2xl` (68 / 68px, Hero – Statement only), `xl` (54 / 56px, every other page hero), `lg` (48 / 52px), `md` (42 / 48px, section headings), `sm`, `xs`, `2xs` (23 / 28px, the smallest, for card titles). Tight leading so big lines hold together. `caps` is a slanted, extra-heavy accent |
| Heading | 14–36 | Builds the page structure. Bold and slightly wide so headings stay distinct from body text at every size |
| Body | 14–29 | For reading. Regular, strong and italic share the same size and line height, so adding emphasis never shifts the layout |
| Action | 14–20 | For buttons and controls. Semibold signals "you can click this." `strong-fixed` has tighter leading for compact controls |
| Tag | 12–16 | Mono with added letter spacing (0.5px, 2px for caps) for badges, labels and metadata. Same line heights as body text at each size (12/16, 14/20, 16/24) Rule: tags are only for eyebrows, badges and metadata (dates, categories, notes). Descriptive text, like a stat's description, uses a heading or body style. Eyebrow to title: a 12px eyebrow (`tag/sm/caps`) sits `spacing/4` (4px) above its title; a 14px eyebrow (`tag/md/caps`, heroes and Text essay) sits `spacing/8` (8px) above. Same on Desktop and Mobile |
| Editorial | 23–54 | Serif voice for storytelling: quotes, pull quotes and feature intros |
| Link | 14–18, plus `serif-xl` (54) | Same size, line height and width as body text, so inline links sit cleanly inside a paragraph. `link/serif-xl/strong` matches `editorial/xl/strong` for links inside large editorial intros |
| Component | Varies | One-off styles tied to a single component, like avatar initials, lockups, stat numbers and the required marker. They size to the component, not the scale |

**12px is only for tags.** Eyebrows and metadata, like card tags and dates, use the 12px tag styles. **Every eyebrow is caps** (the short label above a title): `tag/sm/caps` on cards, list hub items, section intros, Billboard and Callout; `tag/md/caps` on heroes and Text essay. Metadata and labels below a title (dates, "Tags:") stay `tag/sm/regular`, sentence case. Everything else people read uses 14px or larger: labels inside app components (like the Switch's On/Off word or a table header), captions and tooltips.

## Spacing

Every space in Rivet follows three rules. If you remember nothing else, remember these:

1. **Space goes on top.** Each item sets the space above itself, never below. The gap between two things is always the top space of the second one, so you can add, remove or reorder anything and the rhythm holds.
2. **Components only space their insides.** Padding and gaps inside a component use `spacing/*` tokens. A component never adds space outside itself.
3. **The page spaces the sections.** The space between sections comes from four `layout/*` tokens, chosen by what the next section is and whether the theme changes.

Every value is a token, so Mobile sizes apply on their own. Never add your own mobile overrides.

### Spacing tokens

There are two sets. **Fixed** tokens are the same size on every screen, and the number in the name is the size. **Responsive** tokens tighten on Mobile, gliding from their Mobile size at 375px to their Desktop size at 1024px (see **Smooth scaling** under Page containers). When in doubt, use fixed.

| Fixed | Size (every screen) |
| --- | --- |
| `spacing/0`, `/2`, `/4`, `/6`, `/8`, `/12`, `/16`, `/20`, `/24` | 0, 2, 4, 6, 8, 12, 16, 20, 24 |
| `spacing/28`, `/32`, `/36`, `/40`, `/48`, `/56`, `/64` | 28, 32, 36, 40, 48, 56, 64 |
| `spacing/80`, `/96`, `/128`, `/160`, `/192` | 80, 96, 128, 160, 192 |

| Responsive | Desktop | Mobile |
| --- | --- | --- |
| `spacing/responsive/3xs` | 16 | 12 |
| `spacing/responsive/2xs` | 28 | 24 |
| `spacing/responsive/xs` | 32 | 24 |
| `spacing/responsive/sm` | 36 | 28 |
| `spacing/responsive/md` | 40 | 32 |
| `spacing/responsive/lg` | 48 | 36 |
| `spacing/responsive/xl` | 56 | 44 |
| `spacing/responsive/2xl` | 64 | 48 |
| `spacing/responsive/3xl` | 80 | 60 |
| `spacing/responsive/4xl` | 96 | 72 |
| `spacing/responsive/5xl` | 128 | 96 |
| `spacing/responsive/6xl` | 160 | 120 |
| `spacing/responsive/7xl` | 192 | 144 |

- **Component use only:** `spacing/2` and `spacing/6` are for fine-tuning inside components. Don't use them for layouts or new designs. They're hidden from the Figma library.
- **Optical alignment only:** `optical/0-5`, `optical/1`, `optical/1-5` and `optical/2-5` are tiny nudges that line an icon or text up with the first line of text. They're hidden from the Figma library. In code, align with flexbox and line height instead of copying them.
- **Use fixed** for small, tight space that should look the same everywhere: inside buttons, cards, tags and inputs, gaps between cards (`spacing/16`), and page gutters.
- **Use responsive** for big padding that would waste room on a phone, like the inside of heroes and billboards.
- **Headline to description:** hero headlines (48px) get 16px. Section headings get `spacing/12` at every size: the Section intro, Card grid intro and List hub share one intro piece, and the Callout matches it. Cards also use `spacing/12`.
- In code: `--rvt-spacing-32`, `--rvt-spacing-responsive-xs`.

### Page spacing (between sections)

The page, not the component, sets the space between sections. It always sits on top of the lower section. Each `layout/*` token has its own Mobile value.

```
  Header
     ↕  layout/page-top ............. 96 / 60   above the hero
  Hero
     ↕  layout/section-gap .......... 80 / 44   same theme as the section above
  Section
     ↕  layout/section-gap-heading .. 96 / 56   the section opens with a heading
  Section that opens with a heading
     ↕  layout/section-edge ......... 128 / 72  the theme changes (each side, in its own colour)
  Crimson section                                or a feature: quote, text essay, image hub with an intro
     ↕  0 ........................... 0         next to an edged component (stat group, footer):
  Stat group                                     the colour ends on its line
     ↕  layout/section-gap .......... 80 / 44
  Footer
```

| Token | When | Desktop | Mobile |
| --- | --- | --- | --- |
| `layout/page-top` | Header to the hero | 96 | 60 |
| `layout/section-gap` | Same theme as the section above | 80 | 48 |
| `layout/section-gap-heading` | Same theme, and the section opens with a heading (section intro, list hub, card grid with intro, text block section heading) | 96 | 60 |
| `layout/section-edge` | The theme changes next to an open component (text, photos, cards): each side gets it, in its own colour | 128 | 72 |
| `layout/section-edge` | Feature sections, always (quote, text essay, image hub with an intro): above them and above the section after them | 128 | 72 |
| 0 | The theme changes next to an edged component (stat group, hero callout, footer): the colour ends on its line | 0 | 0 |

In code: compare each section's theme with the one before and after it, and add `--rvt-layout-section-edge` only where it differs. Feature sections always get it.

### Inside text (text blocks)

| Item | Space above | Desktop | Mobile |
| --- | --- | --- | --- |
| Section heading | `layout/section-gap-heading` | 96 | 60 |
| Paragraph right under a section heading | `spacing/24` | 24 | 24 |
| H2 | `spacing/responsive/lg` | 48 | 36 |
| H3 | `spacing/responsive/md` | 40 | 32 |
| Paragraph (any other), list | `spacing/16` | 16 | 16 |
| Button group | `spacing/24` | 24 | 24 |
| Component (image hub, quote, note, list hub, table, accordion, stats, cards) | `spacing/responsive/xs` | 32 | 24 |

### Everything else

- **Page gutters:** `spacing/16` on Mobile, `spacing/24` from 768px up, 40 beside the side menu (Desktop only).
- **Card grids:** cards sit `spacing/16` apart, both ways. Up to 12 cards per grid.
- **Footer block:** related content (opens with a heading), then contact cards, quick links and the footer, each `layout/section-gap` above.
- **Paragraph spacing** (`--rvt-type-paragraph-spacing-xs` to `-06`: 16, 24, 32, 40, 48, 64; steps 03 and 04 are 24 and 32 on Mobile) is the space between paragraphs inside a text style.
- **Radius:** `border-radius/sm` 2, `/md` 4, `/lg` 8, `/full` (pills, circles).

## Component sizes

Every sized control uses one scale. A size name always means the same height, so a Medium button sits flush beside a Medium field.

| Size | Height | Token | Code | Used by |
| --- | --- | --- | --- | --- |
| Large | 48px | `control/height/large` | `size="large"` | Button, action link, text input, select input, input group, contained tabs (Desktop) |
| Medium (default) | 40px | `control/height/medium` | `size="medium"`, or leave `size` off | All of the above, plus switch and contained tabs (Mobile) |
| Small | 32px | `control/height/small` | `size="small"` | Button, action link, fields, input group, switch, segmented tabs |
| X-small | 24px | `control/height/x-small` | `size="x-small"` | Button, action link, social links, switch |

- **Name sizes in words.** Use Large, Medium, Small and X-small, never Lg, Md, Sm or Xs. In code, the same words are lowercase (`x-small`), like the CSS `font-size` keywords.
- **Component height tokens point here.** `component/button/height-*`, `component/input/height-*` and `component/tabs/container-height-*` all use the same size words and point to `control/height/*`. Change a height once and every control follows.
- **Sizes outside the control scale use the same words.** The loading indicator is X-small (24px), Large (48px) or X-large (64px). Text components such as List and Text essay follow the type scale: Medium = `base`, Small = `sm`, X-small = `xs`, Large = `lg`.
- **Avatars keep pixel names** (32px to 224px), because they have more sizes than the scale.

## Page containers

How every page is built, from the outside in: the window, the header and footer, the page box, then the content and text inside it. Same rules on every page and every layout.

### Breakpoints

| Name | Window width | Token | What changes |
| --- | --- | --- | --- |
| Mobile | under 768px | | 16px gutters. Header shows the Menu button; the section links and side menu move into the full-screen menu |
| Tablet | 768px to 1023px | `breakpoint/md` (768) | 24px gutters. Still no side menu |
| Desktop | 1024px to 1535px | `breakpoint/lg` (1024) | 24px gutters. Section links show in the header; pages that have one show the 280px side menu |
| Wide | 1536px and up | `breakpoint/2xl` (1536) | The page box stops growing and centers in the window |

### Smooth scaling

Each responsive token has two values: Mobile and Desktop. On the site, sizes don't jump at 768px. They glide from the Mobile value to the Desktop value as the screen widens, always in whole pixels.

| Screen width | Responsive tokens |
| --- | --- |
| 375px and under | Mobile value |
| 376px to 1023px | In between, growing with the screen |
| 1024px and up | Desktop value |

- **What glides:** responsive spacing, responsive type sizes and line heights, page spacing (`layout/section-gap`, `layout/section-gap-heading`, `layout/section-edge`, `layout/page-top`) and paragraph spacing `md` and `lg`. Example: `layout/section-gap` is 44px at 375, 56px at 600, 66px at 767 and 80px from 1024
- **What stays put:** fixed tokens, page gutters (16, 24, 40), the list hub indent (it follows its icon, which switches at 768px) and font width
- **Heroes, Callout and Billboard:** they switch to their Mobile layout by their own width, so their sizes glide by their own width too. In a narrow column on a wide screen, they get the in-between sizes that fit the column
- **Layout still switches:** columns, stacking, the Menu button and the side menu change at the breakpoints above. Only sizes glide
- **End values:** the Mobile and Desktop values are the ones in Figma and in the spec tables. Smooth scaling only fills in the widths between them

In code, load `generated/rivet-tokens-fluid.css` after `generated/rivet-tokens.css`. Each token becomes `round(nearest, clamp(Mobile, Mobile + (width − 375px) × (Desktop − Mobile) ÷ 649, Desktop), 1px)`. The width is the screen (`100vw`), or the component's own width (`100cqi`) inside heroes, Callout and Billboard, whose wrapper has `container-type: inline-size`. Browsers without CSS `round()` keep the switch at 768px. The file is generated from `rivet-tokens.css`, so never edit it by hand.

### Header and footer

- Always `width: 100%` of the window. **No `max-width`, no centering.** They scale with the window and never shift between pages or widths.
- Side padding: `padding-inline: var(--rvt-layout-gutter)` (24px, 16px under 768px). The lockup sits 24px from the left edge and the last header item 24px from the right edge on every page.
- The footer uses the same padding, so its left edge lines up with the header lockup.

### Page box (the main content)

| | No side menu | With side menu (1024px and up) | Mobile |
| --- | --- | --- | --- |
| Box | `max-width: 1536px` (`layout/page-max`), centered | 280px side menu (`layout/side-menu-width`), then a column `max-width: 1256px` (`layout/column-max`), centered in the space beside the menu | `width: 100%` |
| Padding | 24px left, 24px right (`layout/gutter`) | 40px left (from the menu's border), 40px right (`layout/gutter-side-menu`) | 16px left, 16px right |
| Content width (max) | 1488px | 1176px | window − 32px |

- Up to 1536px the page box fills the window. **Wider than 1536px it centers**, with equal space on both sides. Beside a side menu, the menu stays at the left edge and the column centers in the space to its right.
- 1536px is the common wide-desktop size and the standard `2xl` container width, so most laptops and desktops see the full design with no empty bands.
- Only the page box has side padding. **Components and sections never add their own side padding**; they fill the content width (`width: 100%`).
- The side menu is `position: sticky` under the header, full height, with a 1px `--rvt-border-default` on its right edge.

```css
.site-header, .site-footer { padding-inline: var(--rvt-layout-gutter); }   /* full width, no max-width */

.page {
  max-width: var(--rvt-layout-page-max);          /* 1536px */
  margin-inline: auto;                             /* centers above 1536px */
  padding-inline: var(--rvt-layout-gutter);       /* 24px, 16px on Mobile */
}
@media (min-width: 1024px) {
  .has-side-menu { display: grid; grid-template-columns: var(--rvt-layout-side-menu-width) minmax(0, 1fr); }
  .has-side-menu .page {
    max-width: var(--rvt-layout-column-max);      /* 1256px */
    padding-inline: var(--rvt-layout-gutter-side-menu); /* 40px each side */
  }
}
```

**Card rows at these widths**
- Columns follow the row's own width: 2 from 600px, 3 from 900px, 4 from 1280px (4 across only). Cards sit spacing/16 apart.
- Without a side menu: 3 across gives three 485px cards, 4 across gives four 360px cards.
- Beside a side menu: 2 cards per row at most, whatever the grid type (two 580px cards). A leftover card sits on its own row, flush left, the same width as the others.

### Inside the content: what fills and what stops

Wide things fill the content width. Text stops at a cap so it stays easy to read. The cap goes on the element itself, never on the page box.

| What | `max-width` | Use it on |
| --- | --- | --- |
| Full width | none (`width: 100%`) | Heroes, image hubs, card rows and grids, stat groups, the quote band, card grids, section intros |
| Text column | `920px` (`layout/text-width`) | Text blocks, tables, list hubs, the contact card, and cards that sit with text |
| Reading width | `var(--rvt-layout-reading-width)` (800px) | Paragraphs in the 18px and 16px body styles (`body/base/regular`, `body/sm/regular` and their strong and italic versions) |
| Reading width, small | `var(--rvt-layout-reading-width-sm)` (640px) | Paragraphs in the 14px body styles (`body/xs/regular` and its strong and italic versions), and the form column |
| Forms | `640px` on the form column | Form controls and their alerts are `width: 100%` of the column |

```css
.text-block, .table-wrap, .list-hub { max-width: var(--rvt-layout-text-width); }
.text-block p { max-width: var(--rvt-layout-reading-width); }
.form-column { max-width: var(--rvt-layout-reading-width-sm); }
.form-column input, .form-column select, .form-column textarea { width: 100%; }
```

**How to handle text**
- **Cap paragraphs, not containers.** `max-width` goes on the `p` (or the description element). Grids, images, tables and cards keep their own widths.
- **Fill up to the cap.** Text is `width: 100%` until it hits the cap, so phones and narrow columns need no extra rules.
- **Flush left.** Capped text stays left-aligned with the content. Only centered components (text essay, Hero – Statement) center it, with `margin-inline: auto`.
- **No cap on:** headings, display text, quotes and other editorial text, short one-line labels, and table cells. Headings wrap with `text-wrap: balance`.
- **About 13–15 words a line** at 800px. Don't widen the cap to fit more text; let it wrap.

### Full-bleed bands

Some backgrounds and rules run past the gutter (the quote band, stat group lines, the hero bottom rule). Draw the band on a wrapper or a pseudo-element; the **content inside stays in the page box** and lines up with everything else.
- Without a side menu: edge to edge of the window.
- With a side menu: from the menu's right border to the window's right edge. Never under the side menu.
- Hero bottom rule: starts flush with the content on the left; only the right end runs to the window edge.

### Tokens

Every container size is a token, so nothing here needs a hard-coded number:

| Token | Value | What it sets |
| --- | --- | --- |
| `layout/page-max` | 1536 | Page box, no side menu |
| `layout/gutter` | 24 (16 on Mobile) | Side padding of the page box, header and footer |
| `layout/side-menu-width` | 280 | Side menu |
| `layout/column-max` | 1256 | Column beside the side menu |
| `layout/gutter-side-menu` | 40 (16 on Mobile) | Side padding of the column beside the side menu |
| `layout/text-width` | 920 | Text column |
| `layout/reading-width` / `-sm` | 800 / 640 | Paragraph caps, form column |
| `breakpoint/md` / `lg` / `2xl` | 768 / 1024 / 1536 | Tablet, Desktop, Wide |

Page spacing stays on `layout/page-top`, `layout/section-gap`, `layout/section-gap-heading` and `layout/section-edge`.

## Theming

Every component works in all three themes: Light, Dark and Crimson. That doesn't mean every component gets a theme setting. In Site Builder, editors pick a theme for a **section**, and everything inside that section follows it.

### Who gets a theme setting

| Group | Theme setting for editors | Components |
| --- | --- | --- |
| Section-level | Yes: Light, Dark or Crimson | Heroes, stat group, quote, text essay, image hub, billboard, list hub, card grid, section intro |
| Inside a section | No: follows its section | Cards, callouts, buttons, links, badges, form fields, alerts, tables, accordion, tabs, steps, timeline, breadcrumbs, pagination, contact card, empty state |
| Page frame | No: fixed rule | Header bar and side menu: Light, unless the whole page is set to Dark. Footer: follows the page |

### Why sections, not components
- Editors only see a theme choice on the big blocks they move around, where colour shapes the page
- Nobody can make one crimson card in a row of white cards, or a dark button on a crimson band
- The page spacing rules compare sections, so they keep working however the page is rearranged
- A page type can turn the setting off. Details pages may allow few or no section themes (still to be decided)

### Open and edged components
When the theme changes between two sections, each side gets `layout/section-edge` (128px, 72px on phones) of its own colour. Only the stat group is edged: its own full-width lines start and end it, so the colour ends right on its line, with no space. Every other component is open, including the callout and billboard: their boxes keep their own darker fill inside a coloured section.

### Rules for builders
- One theme class on the section wrapper (`rvt-theme-light`, `rvt-theme-dark` or `rvt-theme-crimson`). Everything inside uses `--rvt-` theme tokens, so it switches on its own
- Components never carry their own colour choice. The table header, the footer and the cards all follow the theme they sit in
- Check text and borders against WCAG 2.1 AA in all three themes
- In Figma, the theme is a variable mode set on the section frame or instance, never a "Color" option inside a component

## States

- **Inside another component:** a component placed in another one keeps its own hover, focus, active and disabled looks, exactly as on its own page. The outer component never restyles them. The buttons in a Dialog are Buttons, the buttons in a Timeline or Text essay are Links, and the cards in a Card grid keep each card's own hover. Each page's "States:" or "Disabled:" line names what it holds.
- **Everything else:** disabled, read-only, empty and loading, and long text are on each component page. The full list is in `handoff/component-api.json` (`sharedRules.states`).

## Motion

Motion: talk to the IU accessibility team before building it. Until then, build without it. Every component works and looks finished with no motion. Each component page says what moves; the rules below apply to every page that points here.

### Why it moves

| Motion | Why | Risk |
| --- | --- | --- |
| Hover and focus fades | Feedback: shows the pointer or keyboard is on something clickable, without a harsh color snap | Lowest: only color changes, nothing moves |
| Card lift | Shows the whole card is clickable, not just its title | Low: the shadow changes, the card stays put |
| Scroll reveal | Gives long pages a calm, finished feel and leads the eye down the page. It's also a built-in, accessible answer when a unit asks for "something that moves", so sites don't add heavier effects of their own (parallax, slide-ins, auto-play) | Highest: decorative and scroll-triggered |

### Hover and focus fades

Hover and focus changes (color, underline, shadow or fill) fade in about 150ms. Each component page gives its own timing.

- **Reduced motion:** when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), every hover and focus change happens instantly, with no 150ms fade
- **Other motion** (accordion panels, tabs, dropdowns, dialogs, the loading indicator) says on its own page what happens with reduced motion

### Scroll reveal

Section intros, card grids, billboards, callouts and list hubs rise into place once, as they scroll into view. Each page's Animation section says what moves; everything else follows this table.

| Part | Behavior |
| --- | --- |
| Trigger | Starts when it is 10% of a screen from scrolling into view (`IntersectionObserver`, `rootMargin: 0px 0px 10% 0px`). Plays once and never replays on scroll |
| Motion | Rises from 24px below and fades in, from `translateY(24px)` and opacity 0 to its resting place, 0.6s, `cubic-bezier(.22, 1, .36, 1)`. Transform and opacity only, so nothing around it shifts |
| Order | Blocks that come into view together follow in reading order, 0.12s apart, at most 3 steps (0.36s) |
| Already on screen | Anything on screen when the page opens just shows, with no motion |
| Jumps and keyboard | After a jump (a link to a section, or find-in-page) and on keyboard focus, it shows at once with no motion |
| Reduced motion | With `prefers-reduced-motion: reduce`: nothing is hidden, and nothing moves or fades |
| Fallbacks | Without JavaScript or `IntersectionObserver`, and when printing, everything shows at once |
| Screen readers | Content is in the page from the start, so screen readers read it whether or not it has come in |
| Site-wide off | One site-wide setting turns the reveal off. Everything then just shows |

## Layering

What sits on top of what, bottom to top. The numbers are suggestions, spaced to leave room; set and name them in code.

| Order | Layer | What's in it | Suggested `z-index` |
| --- | --- | --- | --- |
| 1 | Page content | Everything, by default | 0 |
| 2 | Inside a component | Table frozen cells, the card click area, focus rings. Each component keeps these to itself (`isolation: isolate`), so they never cover the header or a menu | 1–3 |
| 3 | Header | Its menus open over the page below | 10 |
| 4 | Dropdown menu | Over the header and the page | 20 |
| 5 | Back to top button | Pinned bottom right | 30 |
| 6 | Mobile full-screen menu | Covers the page, back to top included | 40 |
| 7 | Dialog and its overlay | A native `<dialog>` opened with `showModal()` sits in the browser's top layer, above everything. No `z-index` | Top layer |

The dochub examples use these numbers.

## Form fields

### Order

Every field stacks the same way, top to bottom: label, helper text, status message, then the field. In checkbox and radio groups, the status message sits right above the options.

- **Why:** the message sits next to the answer it's about, so people see it as they reach the field. Screen readers hear the parts in the same order: point `aria-describedby` at the helper text first, then the message
- **Spacing:** label to the next part `spacing/8` (`spacing/4` on Small fields). Helper text to the field `spacing/4`. A status message gets `spacing/8` above and below
- **Hidden parts leave no gap:** with no helper text, the message comes right after the label. With no message, the helper text sits `spacing/4` above the field

Applies to text input, textarea, select input, checkbox and radio. Input group, file input and switch have no status message.

### Width

The whole field fills its container (`width: 100%`), and the page layout's form column sets the width, up to 640px. The label, helper text and status message fill that width, so every field in a form lines up on both edges.

Applies to text input, textarea, select input, input group, checkbox, radio and file input. Each page adds anything of its own, like options that hug their text.

### Read-only values

Rivet has no read-only field. When someone can see a value but not change it, show it as text, not inside a field.

- **Label:** `heading/sm/strong`, the same as a field label
- **Value:** below the label, `body/sm/regular`, `text/strong`, `spacing/8` below the label (the same gap as label to helper text)
- **Choices:** a checkbox, radio or switch answer shows as words, like "Email updates: Yes"
- **Can it change somewhere else?** Give the section one Edit button that opens the fields. Not one per value
- **Disabled is different:** use it only when a field can't be used right now, and say why nearby
- **Code:** don't use the `readonly` attribute on Rivet fields. It still looks and reads like a field people can change

Applies to text input, textarea, select input, input group, file input, checkbox, radio and switch.

### Theme

Put forms in Light or Dark sections. Never use the Crimson theme for a section that holds a form. On crimson, fields turn into cream outlines and status messages lose their colors, and a form is where people most need the clearest surface.

Applies to every form field, on its own or in a form. The rest of the theme rules are under Theming, above.

## Using these in code
Each text style is one shorthand token: `--rvt-font-` plus the style name, with `/` turned into `-`. For example, `body/base/regular` becomes `--rvt-font-body-base-regular`. The shorthand sets weight, size, line height and family, and switches to the mobile values on its own.

The width and extra axes are separate properties, so set them next to the shorthand. The `font` shorthand resets `font-stretch`, so the width has to come after it.

| Group | After the `font` shorthand, also set |
| --- | --- |
| Display, strong | `font-stretch: var(--rvt-font-width-normal); font-variation-settings: var(--rvt-font-axes-heading); letter-spacing: var(--rvt-font-tracking-tight)` |
| Display, caps | `font-stretch: var(--rvt-font-width-normal); font-variation-settings: var(--rvt-font-axes-display-caps); text-transform: uppercase` |
| Heading | `font-stretch: var(--rvt-font-width-semi-expanded); font-variation-settings: var(--rvt-font-axes-heading)` |
| Body, Action | `font-stretch: var(--rvt-font-width-semi-expanded)` |
| Link (sans) | `font-stretch: var(--rvt-font-width-semi-expanded); text-decoration: underline` |
| Tag | `letter-spacing: var(--rvt-font-tracking-sm)`; caps styles `letter-spacing: var(--rvt-font-tracking-xl); text-transform: uppercase` |
| Editorial, Link (serif) | Nothing for editorial. Serif link: `text-decoration: underline` |
| Component: avatar | Nothing (normal width) |
| Component: required marker | `font-stretch: var(--rvt-font-width-semi-expanded); font-variation-settings: "slnt" var(--rvt-font-slant-standard)` |
| Component: number | `font-stretch: var(--rvt-component-stat-number-width)` (150%) |
| Component: lockup | Unit name `font-stretch: var(--rvt-component-lockup-unit-name-width)` (90%); unit title, campus title and campus name `font-stretch: var(--rvt-component-lockup-title-width)` (40%); both titles `letter-spacing: var(--rvt-font-tracking-xs)`; titles and campus name `text-transform: uppercase` |

```css
.rvt-accordion__trigger {
  font: var(--rvt-font-action-xl-strong);
  font-stretch: var(--rvt-font-width-semi-expanded);
}
h2 {
  font: var(--rvt-font-heading-2xl-strong);
  font-stretch: var(--rvt-font-width-semi-expanded);
  font-variation-settings: var(--rvt-font-axes-heading);
}
```

Load Roboto Flex with the `wght`, `wdth`, `slnt`, `YTAS` and `YTLC` axes, or the extra settings do nothing. Every style, with its desktop and mobile values and exactly what to set, is listed in the [token guide](#token-changes).

## Before and after tables

Each component page's developer specs end with a Before and after table. It lists every place the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/) differs from the design spec, in the order of the component.

| Column | What it shows |
| --- | --- |
| Element | The part being compared |
| Before (sandbox build) | What the build does now, in Rivet core code names |
| After (design spec) | What it should be, in design token names |
| What to change | The fix, in Rivet core code names |

- **Code names:** From `@rivet-iu/core@3.0.0-alpha.13` and `@rivet-iu/tokens@1.0.0-alpha.3`. Pages checked before December 18, 2026, used core alpha.12 and tokens alpha.2. Each page names its check date.
- **Token names:** The [Figma vs. code report](#figma-code-report) maps each design token to its code name.
- **Two differences on every component:** Bold text is 600 in code and 700 in the design. The semi-expanded font width renders at 112.5% in code and 110% in the design.

## Token details
The tokens are built in three tiers. Each tier answers a different question, and a token's name tells you which tier it belongs to.

### Tier 1: Foundation (`color/…`, `spacing/…`, `type/…`)
**What colors and sizes exist?** Raw values with no opinion about use. `color/brand/main` is simply `#990000`. The ramps run ultra-dark to ultra-light for `brand` and `base`, plus the four status families. Nothing in a component points here directly; foundation values only feed the semantic tier. The color primitives are hidden from the Figma library, so designers pick from the semantic and component tiers.

### Tier 2: Semantic (`text/…`, `icon/…`, `background/…`, `border/…`)
**What is this thing for?** Each name is a role, and each role has a value for every theme (Light, Dark and Crimson). This is the tier that makes theming work: a component bound to `text/strong` gets the right color in every theme without changing.

| Group | Meaning | Modifiers |
| --- | --- | --- |
| `text/…` | Color of words | `default` body copy; `strong` headings and labels; `inverse` on dark or brand fills; `brand` identity crimson (white in the dark themes); `accent` interactive crimson (cream in the dark themes), also the default link color; `link-subtle` and `link-strong` the other two link weights; `required` asterisks; `info`, `success`, `warning`, `danger` status copy |
| `icon/…` | Same roles as text, for glyphs | Mirrors `text`, so an icon beside a label always matches it |
| `background/…` | Fills behind content | `default` the page; `tint` grouped areas; `strong` hover fills; `raised` cards with a shadow; `muted` the quiet dark surface; `brand` crimson fill; `inverse` dark on light, light on dark; `<status>-subtle`, `-container` and `-strong` the three strengths of each status fill |
| `border/…` | Lines and rules | `default` dividers, panels and cards (clickable boxes such as pagination items and contained tabs use `component/button/form-border`, the Normal button's outline; the header menu arrow box keeps `default` so the nav stays quiet; accordion rows count as panels and keep `default` too: the full-width row, plus icon, hover tint and pointer cursor show they open); `strong` inputs and emphasis; `accent` interactive outlines; `accent-strong` hover borders and, through `focus/ring-color`, the keyboard focus ring; `outline-fixed` the white 1px outline around badges, switches and filled Steps circles (same in every theme); `brand` decorative crimson rules; `on-brand` lines on crimson fills; status borders |
| `-fixed` | Same value in every theme | Used where a status color must not shift, like badges and step indicators |

Two rules keep this tier honest. A semantic token only ever points at a foundation token, never at a hex value. And `brand` means identity, while `accent` means "you can click this"; they look the same in Light and part ways in Dark and Crimson.

### Tier 3: Component (`component/<name>/…`)
**What is special about this one component?** Created only when a component needs something the semantic tier cannot say: a value that differs from the generic role per theme (`component/tabs/text-selected`, `component/pagination/border-selected`) or a size that belongs to one component (`component/tabs/segmented-height`, `component/button/height-medium`). Component tokens alias semantic tokens, never raw colors. They are the exception, not the habit.

### Reading any token
Every name is `tier / role / modifier`. `text/link-subtle` reads as "a text color, for links, the quiet version." When a new need comes up: if it can be named with an existing role, it is semantic; if it only makes sense inside one component, it is a component token; if it is a brand-new color, it goes in foundation first and gets a semantic name second. In code every token is `--rvt-` plus the Figma name with `/` turned into `-`, and the full list is in the [token guide](#token-changes).
