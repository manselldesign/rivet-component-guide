# Button

## What it is

Does something on the page people are already on, in one click. Buttons never end in an arrow and are black on light pages.

- Submit or save a form
- Open a dialog, menu or file picker
- Apply filters to a list of results
- Start a download or export

## When to use it

- When the click changes something right here, like saving a form
- Open something on the same page, like a dialog or a menu
- Start a process, like an export

## When not to use it

- To take people to another page. Use a link instead
- More than one Strong button in a section
- A list of related pages. Use a list hub instead

## Button or link?

**Ask: what happens when someone clicks it?** Something happens here: button. The person goes somewhere: link. Links end in an arrow and are crimson on light pages. Buttons never have an arrow.

| On click | Examples | Use |
| --- | --- | --- |
| Submits a form | "Submit application", "Save and continue" | Button |
| Changes something on the screen | "Apply filters", "Delete row" | Button |
| Opens something on the same page | A dialog, a menu, a file picker | Button |
| Starts a process | "Export", "Download image" | Button |
| Goes to another page, site or spot on this page | "Apply now", "See deadlines" | Link |

## Types

### Style

- **Strong:** The most important action in a section. One per section, so people know the next step at a glance
- **Normal:** Secondary actions, like "Cancel" next to "Save", or routine actions on their own
- **Subtle:** Low-priority actions that shouldn't compete for attention, like "Close" on a menu

### Size

Medium is the default. Go bigger or smaller only to match how roomy the layout is. Size names match the form fields by height, so a button next to a field uses the field's size: a Medium button sits beside a Medium text input at the same 40px.

| Size | Use it for | Example |
| --- | --- | --- |
| Large (48px) | Roomy marketing pages and heroes | "Get started" on a landing page |
| Medium (40px, default) | Forms and main page content | "Submit application" |
| Small (32px) | Filter sidebars and compact headers | "Apply filters" |
| Extra small (24px) | Tables and dense dashboards | "Export" in a table row |

### Icons

Most buttons only need words. Use one icon at most.

- **Leading icon:** Before the words, for actions people know by sight, like Search, Delete or Edit
- **Trailing icon:** A down chevron after the words, only when the button opens a menu. Straight arrows ({{icon:arrow-right}}) belong to links
- **Icon only:** A square button with no words, only for small, familiar actions like Close, and only when space is tight

## Writing tips

- **Start:** An action word, like "Save changes" or "Apply filters"
- **Length:** One to four words
- **Be exact:** "Delete row" is clear. "Click here" and "OK" are not
- **Match:** The click does what the label says

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Every style passes contrast in Light, Dark and Crimson, including disabled text
- **Design:** Buttons and links look different by more than color: links have the arrow
- **Content:** Labels say what happens, without "Click here"
- **Developer:** Uses a real `button` element, so Enter and Space both work
- **Developer:** Icon-only buttons have a hidden text label, like "Close"
- **Developer:** The focus ring shows on every style and is never removed

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

Buttons inside app components (Alert buttons, Dialog, File input, Empty state) are always Medium (`component/button/height-md`, 40px), never Large.

Buttons keep the same height on Desktop and Mobile: every size uses its own fixed `component/button/height-*` token, so nothing shrinks on phones.

Button groups: Desktop places buttons side by side with the Strong button last (right), `spacing/16` gap. Mobile stacks them with the Strong button first (top), `spacing/8` gap; each button hugs its label. Exception: Dialog buttons stack full width.

Focus (all styles): 2px `border/accent-strong` ring, 2px outside the button's box, square corners. Subtle buttons keep the same box as Normal buttons (same height and padding, border transparent), so the ring has the same breathing room on every style.

Links styled as buttons are a separate component, `rvt-link`. See the Link page.

### Size (Default and Icon only)

| Element | Large | Medium | Small | Extra-small |
| --- | --- | --- | --- | --- |
| Height | `component/button/height-lg` (48px) | `component/button/height-md` (40px) | `component/button/height-sm` (32px) | `component/button/height-xs` (24px) |
| Padding left/right (Strong, Normal) | `spacing/16` | `spacing/16` | `spacing/12` | `spacing/8` |
| Padding (Subtle) | Same as Normal: the box is identical, the border is just invisible | same | same | same |
| Corner radius | 0 | 0 | 0 | 0 |
| Leading or trailing icon | 16px | 16px | 12px | 12px |
| Icon-to-text gap | `spacing/8` | `spacing/8` | `spacing/8` | `spacing/4` |
| Label | `action/lg/strong` (16 / 24px) | `action/lg/strong` (16 / 24px) | `action/sm/strong` (14 / 20px) | `action/sm/strong` (14 / 20px) |
| Icon only (square) | `component/button/height-lg` (48 × 48px) | `component/button/height-md` (40 × 40px) | `component/button/height-sm` (32 × 32px) | `component/button/height-xs` (24 × 24px) |
| Icon only, icon size | 16px, centered | 16px, centered | 16px, centered | 12px, centered |

### Color by style

| Element | Strong | Normal | Subtle |
| --- | --- | --- | --- |
| Background | `component/button/form-background` | none | none |
| Background, hover | `component/button/form-background-hover` | none | none |
| Background, active (pressed) | `component/button/form-background-hover` | `background/strong` | `background/strong` |
| Border | none | `component/button/form-border` (1px inside) | none |
| Border, hover | none | `component/button/form-border-hover` | none |
| Text and icon | `text/knockout` | `component/button/form-text` | `component/button/form-text-subtle` |
| Text and icon, hover | `text/knockout` | `component/button/form-text-hover` | `component/button/form-text-hover` |
| Active (pressed) ring | 2px `border/knockout` outer, 2px `component/button/form-border-hover` inner | same | same |
| Disabled | Default colors at 40% opacity | same | same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/button) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Side padding, Xl (48px)** | 18px (17 + 1px border) | 16px (`spacing/16`) | Reduce by 2px |
| **Side padding, Lg (40px)** | 14px (13 + 1px border) | 16px (`spacing/16`) | Increase by 2px |
| **Icon, Sm (24px)** | 16px glyph in a 20px box | 12px icon (rvt-*-12) | Use 12px icons at Sm |
| **Icon-only Md/Sm boxes** | icon box 20px | Icon only: 32x32 / 24x24 with 16 / 12px icon | To confirm sizes in the Icon only column |

Already matching: heights 48/40/32/24, Md 12px and Sm 8px padding, 8px gap (4px at Sm), 16/24 and 14/20 600 labels, strong #1f2528 fill, normal 1px #1f2528 border, subtle text #343c42.
