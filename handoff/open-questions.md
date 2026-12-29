# Rivet 3 open questions

Decisions that are yours to make. Each one lists what Figma has, what code has (`@rivet-iu/core` 3.0.0-alpha.13), and design's suggestion where there is one. Read `README.md` first.

- **How to answer:** reply with the question number (OQ-01, OQ-02 …) and your choice. Design records it here and, after you hand back, renames Figma to match.
- **Until you decide:** build Figma's values. Names are yours either way.
- Figma read 12/25/26. Things the design didn't show (disabled and read-only states, long text, empty and loading lists, layering, motion) are in "Not in the design yet" (OQ-47–51). Ideas design wants your view on before anything is built are in the last section (OQ-52 on).

## Sizes and units

### OQ-01 Control size names
The four heights are the same in both; the names are shifted by one step.

| Height | Figma | Code: button |
|---|---|---|
| 48 | Large | `extra-large` |
| 40 | Medium (the default) | no attribute (the default); `large` has no rule of its own |
| 32 | Small | `medium` |
| 24 | X-small | `small` |

Link: code has `small`, `medium`, `large` and `x-large`, and no `x-small`. Loading indicator: Figma has X-small 24, Large 48, X-large 64; code has seven keys, `xxs` to `xxl`.

**Design suggests:** Figma's names, so every control (button, link, inputs, switch, tabs) shares one scale and `medium` is always the default 40. Tokens: `control/height/large|medium|small|x-small`.

### OQ-02 Type sizes in rem or px
Figma works in px. Code already uses rem. Rem follows the reader's browser text-size setting and looks the same at default settings. If you choose rem, it covers every type size and line height, and `generated/rivet-tokens.css` and the daily token sync would switch to rem for type. Figma stays in px either way.

**Design suggests:** your call. Design has no preference.

### OQ-03 Smooth scaling
Figma has a Desktop and a Mobile value for each responsive size. The dochub offers `generated/rivet-tokens-fluid.css`: 43 sizes glide from the Mobile value at 375px to the Desktop value at 1024px instead of switching at 768px. Your code already glides some type sizes the same way (for example `--rvt-size-40-56`).

**Design suggests:** adopt `rivet-tokens-fluid.css` (it's live on the dochub), or keep the 768px switch.

### OQ-04 Later: a simpler smooth-scaling formula
CSS `progress()` (Baseline since September 2026) can replace the `clamp()` math: same result, easier to read. Keep the `clamp()` version as the fallback for older browsers.

**Design suggests:** optional, whenever it suits you.

### OQ-05 Breakpoints
| | Figma | Code |
|---|---|---|
| Mobile to tablet | `breakpoint/md` 768 | `--rvt-breakpoint-md` 50rem (800) |
| Desktop | `breakpoint/lg` 1024 | `--rvt-breakpoint-lg` 64rem (1024) |
| Page max | `breakpoint/2xl` 1536 | `--rvt-breakpoint-xxl` 90rem (1440) |

Code also has `sm` 480 and `xl` 1280, which Figma doesn't use.

**Design suggests:** 768 and 1536, to match the layouts. The 1536 page width is settled design (the container standard).

### OQ-06 Spacing names: numbers or t-shirt sizes
Figma names fixed spacing by its size (`spacing/16` = 16px on every screen) and uses t-shirt names only for responsive spacing that tightens on Mobile (`spacing/responsive/md`). Code uses t-shirt names for fixed spacing (`--rvt-spacing-sm` = 16px, `md` = 24px).

**Design suggests:** numbers for fixed spacing, so a t-shirt name always means "changes by screen size".

## Tokens

### OQ-07 Bold weight: 700 or 600
Figma has 350, 600, 700 and 825. Display headings use 700. Code has `normal` 350, `bold` 600, `black` 750 and `extra-black` 825, and no 700.

**Design suggests:** add 700 and retire 750, which no Figma style uses.

### OQ-08 Font width: 110% or 112.5%
Figma `font/width/semi-expanded` is 110%. Code uses the keyword `semi-expanded`, which is 112.5%. Figma `font/width/expanded` is 115% Desktop and 125% Mobile; the code keyword `expanded` is 125%.

**Design suggests:** Figma's percentages as numbers, not keywords.

### OQ-09 Six shadows or four
Figma has six: `shadow/xs`, `sm`, `md`, `lg`, `xl`, `2xl`, each with a color per theme. Code has four: `subtle`, `base`, `standard` and `heavy` (`base` and `standard` are the same).

**Design suggests:** Figma's six. They were widened so white cards show on white.

### OQ-10 Status colors code doesn't have yet
Figma has a `hover` color for info, success, warning and danger, plus a `deep` color for warning and danger: six in all. Code has main, border, container and background only.

**Design suggests:** add the six, named like the rest (`--rvt-color-danger-hover`).

### OQ-11 New token groups
Figma has groups code doesn't have yet: `layout/*` (page width, gutters, side menu width, section gaps), `focus/*` (ring width, offset, color), `control/height/*`, `size/icon/*` and `motion/*` (durations, easing). They're marked Proposed in `tokens.json`.

**Design suggests:** add them under the proposed names, or tell design your names.

### OQ-12 One code name for several design roles
24 code names each cover two or more Figma tokens that happen to share a value today: 80 Figma tokens in all. For example, `--rvt-color-theme-background` stands for `background/default`, `text/knockout`, `icon-color/knockout` and `border/knockout`. `tokens.json` lists each Figma token with its code name.

**Design suggests:** keep the roles separate, so changing one (a border, say) doesn't change the others.

### OQ-13 Names that exist only in code
244 code names have no Figma token: the older color ramps (black, blue, crimson, gold, green, orange, purple), `--rvt-letter-spacing-wide`, the `--rvt-size-*` scale, z-index, widths and line lengths, plus icons, stickers and graphics. They're listed in `tokens.json` under `codeOnly`.

**Design suggests:** keep icons, stickers and graphics (they come from the Icons and Stickers Figma libraries). The rest is your call.

### OQ-14 Smooth type sizes that start from a different Mobile size
Two of your gliding sizes start from a different Mobile value than Figma:

| Figma token | Figma | Code |
|---|---|---|
| `type/size/responsive/23-36` | 23 → 36 | `--rvt-size-26-36`: 26 → 36 |
| `type/line-height/responsive/32-56` | 32 → 56 | `--rvt-size-36-56`: 36 → 56 |

**Design suggests:** Figma's values (build Figma's values until you decide).

### OQ-15 A spacing token used as a height
The dropdown item's height is bound to `spacing/responsive/2xs` (28 Desktop, 24 Mobile): a spacing token used for a height.

**Design suggests:** a height token of its own when you build Dropdown, or keep it.

## Motion

### OQ-16 Animation
The dochub has three kinds of motion:
- 150ms color and underline fades on hover
- cards that lift on hover and keyboard focus: Outlined takes the Raised shadow, Raised deepens to `shadow/md` (200ms)
- a gentle reveal as sections scroll into view: rise 24px and fade, 600ms

All three follow strict rules: nothing moves with reduced motion turned on, hover motion only on devices that can hover, keyboard users see what mouse users see, nothing loops. Your code has almost no animation today.

Why each one is there:

| Motion | Why | Risk |
|---|---|---|
| Hover and focus fades | Feedback: shows the pointer or keyboard is on something clickable, without a harsh color snap | Lowest: color only, nothing moves |
| Card lift | Shows the whole card is clickable, not just its title | Low: the shadow changes, the card stays put |
| Gentle reveal | Gives long pages a calm, finished feel and leads the eye down the page. It is also a built-in, accessible answer when a unit asks for "something that moves", so sites don't add heavier effects of their own (parallax, slide-ins, auto-play) | Highest: decorative, and scroll-triggered |

**Design decided (12/26/26):** the motion spec is final from design's side, reduced-motion versions included. Before anyone builds it, design and development talk to the IU accessibility team first. Until then, build every component without motion: everything works and looks finished without it. Build the gentle reveal so one site-wide setting turns it off (everything then just shows), so it can be dropped without rework.

**Built 12/26/26:** Foundations › Motion starts with "talk to the IU accessibility team before building it; until then, build without it", has this table as "Why it moves", and a "Site-wide off" row in the scroll reveal table. The 9 animated pages point there in one line; the "Developer review needed" boxes are gone.

## Components

### OQ-17 One element for every card, one for every hero
Code has one `rvt-card` and one `rvt-hero`. Figma has six card kinds (Default, Contact, Event, Feature, News, Profile) and five hero kinds (Callout, Feature, Profile, Split, Statement). How should code tell them apart: a `type`, separate elements, or only by what's inside?

**Design suggests:** your call. The kind decides which parts a card or hero can hold (see `toggles` in `component-api.json`).

### OQ-18 Card grid in core
`rvt-card-grid` exists only on the dochub today (classes, not in `@rivet-iu/core`). Will it go into core, and as a custom element? Its intro is a Section intro placed inside the grid.

### OQ-19 Icons: the `name` attribute
Figma icon, sticker and social platform picks map to `name` on `<rvt-icon>` (`<rvt-icon name="bluesky">`). Confirm `name` is the attribute you want.

### OQ-20 Small notes for when you build
- **Hero – Split** stays a variant, not an on/off toggle (design decided 12/26/26): without a list hub its text is centered; with one, it's bottom-aligned. A toggle can't change alignment. Figma shows the True/False variant to designers as a switch anyway; in code it's just whether the list hub is in the HTML.
- **Subnav** "Has icons" is one Figma setting, but in code each item has its own icon or not.
- **Sidenav – Drilldown** focus rings use `border/accent` in Figma (it's a prototype), not the `focus/*` tokens.
- **Image hub** intro links: the spec and Figma disagree on the focus ring offset. Figma wins until the spec is fixed.

### Naming questions from the Naming map

26 Figma properties where no shared attribute fits yet. The suggestions are design's; the names are yours. Same rows as the To decide entries in `component-api.json` and on the dochub Naming map page.

| # | Component | Figma property (options) | Design suggests | Note |
|---|---|---|---|---|
| OQ-21 | Avatar | Size (32px, 40px, 48px, 64px, 80px, 96px, 128px, 160px, 224px, 56px) | `size`: `32px`, `40px`, `48px`, `64px`, `80px`, `96px`, `128px`, `160px`, `224px`, `56px` | The size words (small, large) don't stretch to 10 sizes |
| OQ-22 | Card | Style (Outlined, Raised) | `tone` or `type`: `outlined`, `raised` | — |
| OQ-23 | Card | Orientation (Vertical, Horizontal) | `type`: `horizontal` | `type="horizontal"`, if Style becomes tone |
| OQ-24 | Card grid | Grid type (2 across, 3 across, 4 across, Dynamic (Feature cards only), Lead + list (News cards only)) | `type`: `2-across`, `3-across`, `4-across`, `dynamic`, `lead-list` | Classes today: `rvt-card-grid__list--cols-2`, `--cols-3`, `--cols-4`, `--dynamic`, `--lead-list` |
| OQ-25 | Card grid | Has side menu (False, True) | No name yet | `rvt-card-grid__list--side-menu` (class today), added by the page template |
| OQ-26 | Card-contact | Orientation (Vertical, Horizontal) | `type`: `horizontal` | `type="horizontal"`, if Style becomes tone |
| OQ-27 | Card-event | Style (Outlined, Raised) | `tone` or `type`: `outlined`, `raised` | — |
| OQ-28 | Card-event | Orientation (Vertical, Horizontal) | `type`: `horizontal` | `type="horizontal"`, if Style becomes tone |
| OQ-29 | Card-feature | Orientation (Vertical, Horizontal) | `type`: `horizontal` | `type="horizontal"`, if Style becomes tone |
| OQ-30 | Card-news | Orientation (Vertical, Horizontal) | `type`: `horizontal` | `type="horizontal"`, if Style becomes tone |
| OQ-31 | Card-profile | Style (Outlined, Raised) | `tone` or `type`: `outlined`, `raised` | — |
| OQ-32 | Card-profile | Orientation (Vertical, Horizontal) | `type`: `horizontal` | `type="horizontal"`, if Style becomes tone |
| OQ-33 | Dialog | Purpose (Default, Form, Success confirmation, Warning confirmation, Destructive confirmation) | `intent`: `success`, `warning`, `danger` | Form: a form inside |
| OQ-34 | Dropdown | Alignment (Left, Right) | No name yet | Which edge the menu lines up with |
| OQ-35 | Hero – Callout | Columns (1, 2) | No name yet | Follows the hero card: 2 columns when there is one |
| OQ-36 | Hero – Profile | Columns (1, 2) | No name yet | Same as Hero – Callout |
| OQ-37 | Image hub | Layout (Portrait, Landscape, Single) | `type`: `portrait`, `landscape`, `single` | — |
| OQ-38 | Image hub | Position (End, Start) | `trait`: `reversed` | `trait="reversed"`, like Billboard |
| OQ-39 | Link | Link type (Internal, In-page, External) | No name yet | The href sets the arrow: `#id` is in-page, another site is external |
| OQ-40 | List | List type (Unordered, Ordered, Inline, Definition, Plain) | No name yet | Native `<ul>`, `<ol>`, `<dl>`. Inline and Plain need a name |
| OQ-41 | List hub | Layout (TOC, Single list hub, Text with links, Image with links) | `type`: `toc`, `single-list-hub`, `text-with-links`, `image-with-links` | — |
| OQ-42 | List hub | Type (Default, Checklist) | `type`: `checklist` | Clashes with Layout for type |
| OQ-43 | Quote | Size (Impact, Compact) | No name yet | Not size words, so size doesn't fit |
| OQ-44 | Section intro – Default | Alignment (Left, Centered) | No name yet | v2 uses a `--centered` class today |
| OQ-45 | Table | Type (Default, App) | No name yet | Code has no type. It has tone and `trait="cells"` |
| OQ-46 | Text essay | Columns (1, 2) | No name yet | A column count, not a look |

## Not in the design yet

Things Figma didn't show (disabled and read-only states, long text, empty and loading lists, layering). Design decided each one on 12/26/26 (**Design decided**). Motion is in OQ-16. Build these unless you see a problem; reply with the number if you do. OQ-47–51 are on the dochub spec pages now (built 12/26/26), and so is the Switch label.

### OQ-47 Disabled: only where Figma has it
Figma has a Disabled look on Button, Link, Text input, Select input, Textarea, Input group, File input, Switch, Checkbox and Radio. Nothing else has one.

**Design decided:** no disabled state anywhere else. Tabs, Accordion, Disclosure, Dropdown menu items, Subnav, Pagination, cards, heroes and every other content part leave out anything that can't be used, instead of greying it out (Pagination already hides First and Back on page 1). A Button inside another component (Dialog, Alert, the Dropdown button) keeps Button's Disabled look.

**Built 12/26/26:** every spec page without its own Disabled look now has a "Disabled:" line saying what to leave out.

### OQ-48 Long text
Figma shows most text wrapping onto more lines. Where it showed one line that just keeps getting wider, nothing said what happens when space runs out.

**Design decided:**
- **Wraps, never cut off (as Figma shows):** Accordion, Disclosure, Dialog (it already scrolls inside when taller than the screen), Quote, Stat group, Timeline, Empty state, Dropdown menu items (the menu stays 300px wide), every field label and helper text, and the Contact card's name, office, address and pronouns.
- **Button, stand-alone Link, Badge:** one line that grows wider. Only when it reaches the edge of its space does the text wrap onto a second line. Never cut off. A Link's arrow stays with its last word (same as news card titles). Suggested limits: Button and Link 30 characters, Badge 20. The CMS shows each limit in the help text with a live counter that warns past it; editors can still save.
- **Select input, closed field:** the chosen option stays on one line and is cut off with "…" at the field's edge. The open list shows the full text.
- **Text fields:** typed text stays on one line and scrolls inside the field (browser default).
- **Contact card email and website:** wrap anywhere in the address (`overflow-wrap: anywhere`), since they have no spaces.
- **Switch:** gets a visible label above it, like Text input (same label style, optional helper text). Long labels wrap. New in Figma.
- **No long text possible:** Calendar tile, Switch On and Off, Contact card hours.
- **Already set:** Card – Event and Series nav titles stop at 3 lines, then "…".

**Built 12/26/26:** a "Long text:" line at the top of the spec on the 17 pages that had none (Button, Link, Badge, Text input, Select input, Input group, Dropdown, Accordion, Disclosure, Dialog, Switch, Quote, Stat group, Timeline, Calendar tile, Contact card, Empty state). The CMS help and counters are on every button, link and card tag field (30 / 30 / 20 characters). The Switch label is in Figma (`Has label` / `Label`, `Has helper text` / `Helper text`), the Switch page and `component-api.json`.

### OQ-49 Read-only form fields
Figma has no read-only look on Text input, Textarea, Select input, Input group, File input, Checkbox, Radio or Switch.

**Design decided:** Rivet has no read-only field. A value someone can see but not change is shown as plain text: its label (`heading/sm/strong`) with the value below it (`body/sm/regular`, `text/strong`), not inside a field. If the value can change elsewhere, the section gets one Edit button. Use Disabled only for a field that can't be used right now, and say why nearby. Don't use the `readonly` attribute on Rivet fields. (This follows the NSW, Queensland, VA and Cloudscape guidance: read-only fields look editable and confuse people.)

**Built 12/26/26:** Foundations › Form fields › Read-only values has the full rule; the 8 form pages point to it.

### OQ-50 Empty and loading
Figma shows every list full. Nothing says what happens with zero items or while data loads.

**Design decided:**
- **Card grid and List hub (Site Builder):** the CMS publishes finished pages, so there is no loading state. With zero items (for example an "Automatic page feed" whose folder is empty), the whole component is hidden, intro included: never an empty heading on a public page. The CMS help tells editors an empty feed hides the section.
- **Table (app data):** the header row always stays. Zero rows: an Empty state sits under the header across all columns, with a next step like "Clear filters". Loading: a Large Loading indicator, centered where the rows go.
- **Dropdown menu:** items are known when the page opens, so there is no loading state. No items: don't show the Dropdown button.
- **Select input:** options come with the page. If they must load after another answer, the field shows as Disabled with helper text like "Loading programs…" until they arrive (Disabled only with the reason nearby, see OQ-49). No options: don't show the field.

**Built 12/26/26:** an "Empty and loading" line on Card grid, List hub, Table, Dropdown and Select input; the Card grid Folder help in the CMS warns that an empty folder hides the section.

### OQ-51 Layering (what sits on top of what)
Only the Table page said how things stack. The dochub builds use 2 (header), 5 (dropdown menu), 40 (back to top) and the browser's top layer (dialog).

**Design decided:** this order, bottom to top. The numbers are suggestions, spaced to leave room. Name and set them as you like.

| # | Layer | What's in it | Suggested |
|---|---|---|---|
| 1 | Page content | Everything, by default | 0 |
| 2 | Inside a component | Table frozen cells, card click area, focus rings. Each component keeps these inside itself (`isolation: isolate`), so they never cover the header or a menu | 1–3 |
| 3 | Header | Its menus sit over the page below | 10 |
| 4 | Dropdown menu | Over the header and the page | 20 |
| 5 | Back to top button | Pinned bottom right | 30 |
| 6 | Mobile full-screen menu | Covers the page, back to top included | 40 |
| 7 | Dialog + overlay | Native `<dialog>` with `showModal()`: the browser's top layer, always above everything | top layer |

**Built 12/26/26:** Foundations › Layering (`#layering`) has this table; Header, Dropdown, Dialog and Table point to it. The dochub example code uses these numbers (12/27/26).

## Ideas to check with you (12/28/26)

Not in the design. Build today's design; reply with the number if you have a view.

### OQ-52 Breadcrumbs on phones: a back link to the parent page?
Today: on phones every level shows and the trail wraps onto new lines. A 6-level trail takes 3 lines at 390px and pushes the page title down (on Hero – Callout the trail sits in the eyebrow's spot, right above the title).

**Design's idea (updated 12/29/26):** below 768px, show only a back link to the parent page: a 12px chevron pointing left, then the parent's name, like "‹ Undergraduate degrees". Same link style as today's trail. From 768px up, nothing changes: the full trail on one row. The same pattern is used by the U.S. Web Design System and the NSW and Queensland government design systems.

**Question for you and the IU accessibility team:** does this work for keyboard, screen reader and zoom users? Things to settle: whether the full trail stays in the page for screen readers or the phone version is a single link, how it's announced (still a "Breadcrumb" navigation landmark), and whether people lose too much context by not seeing the higher levels. If it doesn't work, the earlier idea is the fallback: the whole trail on one line that scrolls sideways, with the same scroll fade as Steps and Subnav. If neither works, the trail keeps wrapping. Don't build either until this is answered.

### OQ-53 Alert buttons (later)
Today: a confirm that destroys something ("Delete application") uses the black Strong button. Only the dialog title is red.

**Design may add later:** an alert style for Button, in the danger colors the tokens already have, for a stronger visual warning on destructive actions. Not in the design yet, so build today's Strong button. Tell design if your code already has a danger or critical button style.
