# Naming map

Checked 12/28/26 against the published Figma library and `@rivet-iu/core` 3.0.0-alpha.13.

## How to read it

- **Figma property:** the option a designer picks on the component
- **Code:** the attribute, HTML or CSS that does the same job
- **Status:** where the pair stands today

| Status | Meaning |
| --- | --- |
| Matches | Same attribute and options in Figma and code |
| Values differ | Same attribute. The options don't line up yet |
| Proposed | Code hasn't moved this component to v3 yet. Use this name unless the developer picks another |
| To decide | No shared attribute fits. The developer names it |
| No attribute | What's inside, native HTML or CSS handles it |
| Code only | Code has it; Figma doesn't |

## Shared rules

These hold on every component, so the component tables below skip them.

| Figma property | Code | Example |
| --- | --- | --- |
| Intent | `intent` | `<rvt-badge intent="danger">` |
| Tone | `tone` | `<rvt-button tone="strong">` |
| Size (Large, Medium, Small, X-small) | `size` | `<rvt-button size="small">` |
| Spacing (Normal, Compact) | `spacing` | `<rvt-table spacing="compact">` |
| Type (one at a time) | `type` | `<rvt-link type="social">` |
| On/off options that can combine (Striped) | `trait`, words split by spaces | `<rvt-table trait="cells striped">` |
| Icon, sticker or platform pick | `name` | `<rvt-icon name="chevron-left">` |
| "Has …" toggles | The part is in the HTML or left out. No attribute | An alert with no close button has no close `<button>` |
| Text (Title, Body, Label) | The text itself. Text with no matching HTML element gets `data-rvt-part` | `<span data-rvt-part="month">Nov</span>` |
| State (Hover, Focus, Active, Disabled) | Native CSS states. No attribute | `:hover`, `:focus-visible`, `:active`, `disabled` |
| Open, On, Selected | Native attributes. No attribute | `open`, `checked`, `aria-expanded`, `aria-current` |
| Breakpoint (Desktop, Mobile) | CSS media or container queries. No attribute | — |
| Theme mode (Light, Dark, Crimson), set on the frame. No component has a Color property | Theme class on the component or its section | `class="rvt-theme-crimson"` |

**Values**

- **Case:** lowercase with dashes. `X-small` becomes `x-small`
- **Defaults:** Normal and Default are the code default. Leave the attribute off
- **True/False:** a `trait` word when True, nothing when False

**Code-only pieces:** `<rvt-eyebrow>`, `<rvt-icon>` and `<rvt-sr-only>` sit inside components. Figma draws them as text and icons, so they have no Figma property.

## Components

Only properties that change how a component looks or works. Breakpoint, theme, State, "Has …" toggles and text follow the shared rules.

### Alert

Code: `rvt-alert` (v2, classes today). [Alert page](#alert)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Default, Buttons, Inline | `type`: `buttons`, `inline` | Proposed |
| Intent | Normal, Info, Success, Warning, Danger | `intent` | Proposed |

### Avatar

Code: `rvt-avatar` (v2, classes today). [Avatar page](#avatar)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Layout | Image, No image, Initials | What's inside: a photo, initials or neither | No attribute |
| Size | 32px to 224px (10 sizes) | `size`. The size words (`small`, `large`) don't stretch to 10 sizes | To decide |

### Badge

Code: `<rvt-badge>` (v3). [Badge page](#badge)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Intent | Normal, Info, Success, Warning, Danger | `intent` | Matches |
| Tone | Strong, Normal | `tone` | Matches |
| Layout | Default, Icon only | Icon only: an `<rvt-icon>` plus an `<rvt-sr-only>` label | No attribute |

### Billboard

Code: `rvt-billboard` (v2, classes today). [Billboard page](#billboard)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Links | Single, Multiple | One link or a list of links | No attribute |
| Reversed | False, True | `trait="reversed"` | Proposed |

### Button

Code: `<rvt-button>` (v3). [Button page](#button)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Tone | Strong, Normal, Subtle | `tone` | Matches |
| Size | Large, Medium, Small, X-small | `size`. Code has `extra-large`, `large`, `medium`, `small`; no `x-small` | Values differ |
| Layout | Default, Icon only | Icon only: an `<rvt-icon>` plus an `<rvt-sr-only>` label | No attribute |
| (none) | Full width | `trait="stretch"` | Code only |

### Callout

Code: `rvt-callout` (v2, classes today). [Callout page](#callout)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Tone | Strong, Normal | `tone` | Proposed |
| Orientation | Vertical, Horizontal | `type="horizontal"` | Proposed |
| Layout | Sticker, Avatar | A sticker or an avatar inside | No attribute |

### Card

Code: `rvt-card` (v2, classes today). [Card page](#card)

Every card is one `rvt-card` in code. Naming the card kind (Event, News, Profile) is also to decide.

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Spacing | Normal, Compact | `spacing` | Proposed |
| Layout | Image, Sticker, Plain | An image, a sticker or neither inside | No attribute |
| Style | Outlined, Raised | `tone` or `type` | To decide |
| Orientation | Vertical, Horizontal | `type="horizontal"`, if Style becomes `tone` | To decide |

### Card-contact

Code: `rvt-card` (v2, classes today). [Card-contact page](#card-contact)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Orientation | Vertical, Horizontal | Same as Card | To decide |
| Layout | Default, Avatar | An avatar inside or not | No attribute |

### Card-event

Code: `rvt-card` (v2, classes today). [Card-event page](#card-event)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Layout | Image, Date, Plain | An image, a calendar tile or neither inside | No attribute |
| Style | Outlined, Raised | Same as Card | To decide |
| Orientation | Vertical, Horizontal | Same as Card | To decide |

### Card-feature

Code: `rvt-card` (v2, classes today). [Card-feature page](#card-feature)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Layout | Image, Sticker, Plain | An image, a sticker or neither inside | No attribute |
| Orientation | Vertical, Horizontal | Same as Card | To decide |

### Card-news

Code: `rvt-card` (v2, classes today). [Card-news page](#card-news)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Layout | Image, Sticker, Plain | An image, a sticker or neither inside | No attribute |
| Orientation | Vertical, Horizontal | Same as Card | To decide |

No Style choice since 12/25/26: News cards have one open style (no box), so code needs no style attribute or modifier for them.

### Card-profile

Code: `rvt-card` (v2, classes today). [Card-profile page](#card-profile)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Layout | Image, No image, Plain | A photo, an empty avatar or neither inside | No attribute |
| Style | Outlined, Raised | Same as Card | To decide |
| Orientation | Vertical, Horizontal | Same as Card | To decide |

### Card grid

Code: `rvt-card-grid` (dochub classes today; not in `@rivet-iu/core` yet). [Card grid page](#card-grid). Checked 12/25/26.

The intro is a [Section intro](#section-intro-default) inside the grid. Its Alignment and link follow that component. Has intro adds or leaves out the whole intro block.

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Grid type | 2 across, 3 across, 4 across, Dynamic (Feature cards only), Lead + list (News cards only) | `type`. Classes today: `rvt-card-grid__list--cols-2`, `--cols-3`, `--cols-4`, `--dynamic`, `--lead-list` | To decide |
| Card | Feature, Default, Compact, News, Profile, Event | Which card is inside | No attribute |
| Cards | 2, 3, 4, 6, 8, 9, 12 | How many `li` are in the list | No attribute |
| Has side menu | False, True | `rvt-card-grid__list--side-menu` (class today), added by the page template | To decide |

### Checkbox

Code: `rvt-checkbox` (v2, classes today). [Checkbox page](#checkbox)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Default, Inline | `type="inline"` | Proposed |
| Intent | Normal, Info, Success, Warning, Danger | `intent` | Proposed |

### Dialog

Code: `rvt-dialog` (v2, classes today). [Dialog page](#dialog)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Default, Modal | Native: open the `<dialog>` with `show()` or `showModal()` | No attribute |
| Purpose | Default, Form, Success, Warning and Destructive confirmation | `intent`: `success`, `warning`, `danger`. Form: a form inside | To decide |

### Disclosure

Code: `rvt-disclosure` (v2, classes today). [Disclosure page](#disclosure)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Open | False, True | Native: `open` on `<details>` | No attribute |

### Dropdown

Code: `rvt-dropdown` (v2, classes today). [Dropdown page](#dropdown)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Header, App | `type` | Proposed |
| Alignment | Left, Right | Which edge the menu lines up with | To decide |
| Open | True, False | Native: `aria-expanded` on the button | No attribute |

### Empty state

Code: `rvt-empty-state` (v2, classes today). [Empty state page](#empty-state)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Files added | False, True | The file list is in the HTML or not | No attribute |

### File input

Code: `rvt-file` (v2, classes today). [File input page](#file-input)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Uploaded | False, True | The file list is in the HTML or not | No attribute |

### Header

Code: `rvt-header` (v2, classes today). [Header page](#header)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Default, App | `type="app"` | Proposed |
| Nav item: Selected | False, True | Native: `aria-current="true"` on the link to the current section | No attribute |
| Nav item: Label, Label (hover), Label (selected) | text | One link text in code. Figma keeps one per look: regular, hover, bold current section | No attribute |

### Hero – Callout

Code: `rvt-hero` (v2, classes today). [Hero – Callout page](#hero-callout)

Every hero is one `rvt-hero` in code. Naming the hero kind (Callout, Split, Statement) is also to decide.

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Columns | 1, 2 | Follows the hero card: 2 columns when there is one | To decide |

### Hero – Profile

Code: `rvt-hero` (v2, classes today). [Hero – Profile page](#hero-profile)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Layout | Default, Contact | Contact info inside or not | No attribute |
| Columns | 1, 2 | Same as Hero – Callout | To decide |

### Hero – Split

Code: `rvt-hero` (v2, classes today). [Hero – Split page](#hero-split)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Has list hub | True, False | The list hub is in the HTML or not. CSS sets the text alignment | No attribute |

### Hero – Statement

Code: `rvt-hero` (v2, classes today). [Hero – Statement page](#hero-statement)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Layout | Triple image, Double image, Single image | How many images are inside | No attribute |

### Image hub

Code: `rvt-image-hub` (v2, classes today). [Image hub page](#image-hub)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Layout | Portrait, Landscape, Single | `type` | To decide |
| Position | End, Start | `trait="reversed"`, like Billboard | To decide |

### Input group

Code: `rvt-input-group` (v2, classes today). [Input group page](#input-group)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Button, Label | A button or a label inside | No attribute |
| Position | Append, Prepend | Order in the HTML: after or before the input | No attribute |
| Size | Large, Medium, Small | `size` | Proposed |

### Link

Code: `<rvt-link>` (v3). [Link page](#link)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Social, Link | `type`: Link is `action`, Social is `social`. Code also has `skip` | Values differ |
| Tone | Strong, Normal, Subtle | `tone`. Code allows it only with `type="action"` | Matches |
| Size | Large, Medium, Small, X-small | `size`. Code has `x-large`, `large`, `medium`, `small`; no `x-small` | Values differ |
| Layout | Icon only, Default | Icon only: an `<rvt-icon>` plus an `<rvt-sr-only>` label | No attribute |
| Link type | Internal, In-page, External | The `href` sets the arrow: `#id` is in-page, another site is external | To decide |
| Platform | Email, Link, Bluesky, YouTube, X, LinkedIn, Instagram, Facebook, None | `name` on the icon: `<rvt-icon name="bluesky">` | Proposed |
| (none) | Full width | `trait="stretch"` | Code only |

### List

Code: `rvt-list` (v2, classes today). [List page](#list)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Default, Alert | `type="alert"` | Proposed |
| Size | Medium, Small, X-small | `size` | Proposed |
| List type | Unordered, Ordered, Inline, Definition, Plain | Native `<ul>`, `<ol>`, `<dl>`. Inline and Plain need a name | To decide |

### List hub

Code: `rvt-list-hub` (v2, classes today). [List hub page](#list-hub)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Layout | TOC, Single list hub, Text with links, Image with links | `type` | To decide |
| Type | Default, Checklist | Clashes with Layout for `type` | To decide |
| Spacing | Normal, Compact | `spacing` | Proposed |

### Loading indicator

Code: `<rvt-loader>` (v3). [Loading indicator page](#loading-indicator)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Size | X-large, Large, X-small | `size`. Code has 7 short keys, `xxs` to `xxl` | Values differ |
| Motion | Default, Reduced | CSS: `prefers-reduced-motion` | No attribute |

### Quote

Code: `rvt-quote` (v2, classes today). [Quote page](#quote)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Layout | Default, Avatar | An avatar inside or not | No attribute |
| Size | Impact, Compact | Not size words, so `size` doesn't fit | To decide |

### Radio

Code: `rvt-radio` (v2, classes today). [Radio page](#radio)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Default, Inline | `type="inline"` | Proposed |
| Intent | Normal, Info, Success, Warning, Danger | `intent` | Proposed |

### Section intro – Default

Code: `rvt-section-intro` (v2, classes today). [Section intro – Default page](#section-intro-default)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Alignment | Left, Centered | v2 uses a `--centered` class today | To decide |

### Select input

Code: `rvt-select` (v2, classes today). [Select input page](#select-input)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Intent | Normal, Info, Success, Warning, Danger | `intent` | Proposed |
| Size | Large, Medium, Small | `size` | Proposed |

### Stat group

Code: `rvt-stat-group` (v2, classes today). [Stat group page](#stat-group)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Full width, Side nav | CSS: the space it sits in sets the layout | No attribute |

### Steps

Code: `rvt-steps` (v2, classes today). [Steps page](#steps)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Default, Vertical | `type="vertical"` | Proposed |

### Subnav

Code: `rvt-subnav` (v2, classes today). [Subnav page](#subnav)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Has icons | False, True | Each item has an icon in the HTML or not | No attribute |

### Switch

Code: `rvt-switch` (v2, classes today). [Switch page](#switch)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Size | Medium, Small, X-small | `size` | Proposed |
| Intent | Normal, Danger | `intent` | Proposed |
| On | True, False | Native: `aria-checked` or `checked` | No attribute |
| Has label, Label | True, False; text | A `<label for>` above the switch names it. Keep it on | No attribute |
| Has helper text, Helper text | False, True; text | A `<p>` under the label, tied to the switch with `aria-describedby` | No attribute |

### Table

Code: `<rvt-table>` (v3). [Table page](#table)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Default, App | Code has no `type`. It has `tone` and `trait="cells"` | To decide |
| Striped | False, True | `trait="striped"` | Matches |
| Spacing | Normal, Compact | `spacing` | Matches |
| (none) | Normal, Strong, Subtle | `tone` | Code only |
| (none) | Cell borders | `trait="cells"` | Code only |

### Tabs

Code: `rvt-tabs` (v2, classes today). [Tabs page](#tabs)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Contained, Segmented | `type` | Proposed |

### Text essay

Code: `rvt-text-essay` (v2, classes today). [Text essay page](#text-essay)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Columns | 1, 2 | A column count, not a look | To decide |

### Text input

Code: `rvt-text-input` (v2, classes today). [Text input page](#text-input)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Intent | Normal, Info, Success, Warning, Danger | `intent` | Proposed |
| Size | Large, Medium, Small | `size` | Proposed |

### Textarea

Code: `rvt-textarea` (v2, classes today). [Textarea page](#textarea)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Intent | Normal, Info, Success, Warning, Danger | `intent` | Proposed |

### Timeline

Code: `rvt-timeline` (v2, classes today). [Timeline page](#timeline)

| Figma property | Options | Code | Status |
| --- | --- | --- | --- |
| Type | Default, Centered | `type="centered"` | Proposed |

### Breakpoint and toggles only

| Component | Code |
| --- | --- |
| [Accordion](#accordion) | `rvt-accordion` (v2). Items are `<details>` |
| [Breadcrumbs](#breadcrumbs) | `<rvt-breadcrumbs>` (v3). Native `aria-current="page"` on the last item |
| [Calendar tile](#calendar-tile) | `rvt-cal` (v2). Parts: `month`, `day`, `year` |
| [Footer](#footer) | `rvt-footer` (v2) |
| [Hero – Feature](#hero-feature) | `rvt-hero` (v2) |
| [Pagination](#pagination) | `<rvt-pagination>` (v3). Native `aria-current="page"` and `rel`: `first`, `prev`, `next`, `last` |
| [Series nav](#series-nav) | `<rvt-series-nav>` (v3). Native `rel`: `prev`, `next` |
| [Sidenav – Drilldown](#sidenav-drilldown) | `rvt-drilldown` (v2). Native `aria-current="page"` on the current item. The item's Label, Label (hover/focus) and Label (selected) are one text in code |
