# Button

## What it is

A button does something on the page people are already on, with one click. Buttons never end in an arrow, and on light pages they are black.

- Submit or save a form
- Open a dialog, menu or file picker
- Apply filters to a list of results
- Start a download or export

## When to use it

- Use it when the click changes something right here, like saving a form
- Use it to open something on the same page, like a dialog or a menu
- Use it to start a process, like an export

## When not to use it

- Don't use it to take people to another page. Use a link instead
- Don't use more than one Strong button in a section
- Don't use it for a list of related pages. Use a list hub instead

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

Large is the default. Go bigger or smaller only to match how roomy the layout is.

| Size | Use it for | Example |
| --- | --- | --- |
| Extra large | Roomy marketing pages and heroes | "Get started" on a landing page |
| Large (default) | Forms and main page content | "Submit application" |
| Medium | Filter sidebars and compact headers | "Apply filters" |
| Small | Tables and dense dashboards | "Export" in a table row |

### Icons

Most buttons only need words. Use one icon at most.

- **Leading icon:** Before the words, for actions people know by sight, like Search, Delete or Edit
- **Trailing icon:** A down chevron after the words, only when the button opens a menu. Straight arrows ({{icon:arrow-right}}) belong to links
- **Icon only:** A square button with no words, only for small, familiar actions like Close, and only when space is tight

## Writing tips

- Start with an action word, like "Save changes" or "Apply filters"
- Keep it to one to four words
- Say exactly what will happen. "Delete row" is clear. "Click here" and "OK" are not
- Make the click do what the label says

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Every style passes contrast in Light, Dark and Crimson, including disabled text that still needs to be read
- **Design:** Buttons and links look different by more than color: links have the arrow
- **Content:** Labels say what happens, without "Click here"
- **Developer:** Uses a real `button` element, so Enter and Space both work
- **Developer:** Icon-only buttons have a hidden text label, like "Close"
- **Developer:** The focus ring shows on every style and is never removed

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

Buttons inside app components (Alert buttons, Dialog, File input, Empty state) are always Large (`component/button/height-lg`, 40px), never Extra-large.

Buttons keep the same height on Desktop and Mobile: every size uses its own fixed `component/button/height-*` token, so nothing shrinks on phones.

Button groups: Desktop places buttons side by side with the Strong button last (right), `spacing/16` gap. Mobile stacks them with the Strong button first (top), `spacing/8` gap; each button hugs its label. Exception: Dialog buttons stack full width.

Focus (all styles): 2px `border/accent-strong` ring, 2px outside the button's box, square corners. Subtle buttons keep the same box as Normal buttons (same height and padding, border transparent), so the ring has the same breathing room on every style.

Links styled as buttons are a separate component, `rvt-link`. See the Link page.

### Size (Default and Icon only)

| Element | Extra-large | Large | Medium | Small |
| --- | --- | --- | --- | --- |
| Height | `component/button/height-xl` (48px) | `component/button/height-lg` (40px) | `component/button/height-md` (32px) | `component/button/height-sm` (24px) |
| Padding left/right (Strong, Normal) | `spacing/16` | `spacing/16` | `spacing/12` | `spacing/8` |
| Padding (Subtle) | Same as Normal: the box is identical, the border is just invisible | same | same | same |
| Corner radius | 0 | 0 | 0 | 0 |
| Leading or trailing icon | 16px | 16px | 12px | 12px |
| Icon-to-text gap | `spacing/8` | `spacing/8` | `spacing/8` | `spacing/4` |
| Label | `action/lg/strong` (16 / 24px) | `action/lg/strong` (16 / 24px) | `action/sm/strong` (14 / 20px) | `action/sm/strong` (14 / 20px) |
| Icon only (square) | `component/button/height-xl` (48 × 48px) | `component/button/height-lg` (40 × 40px) | `component/button/height-md` (32 × 32px) | `component/button/height-sm` (24 × 24px) |
| Icon only, icon size | 16px, centered | 16px, centered | 16px, centered | 12px, centered |

### Color by style

| Element | Strong | Normal | Subtle |
| --- | --- | --- | --- |
| Background | `component/button/form-background` | none | none |
| Background, hover | `component/button/form-background-hover` | none | none |
| Background, active (pressed) | `component/button/form-background-hover` | `background/strong` | `background/strong` |
| Border | none | `component/button/form-border` (1px inside) | none |
| Border, hover | none | `component/button/form-border-hover` | none |
| Text and icon | `text/on-brand-alt` | `component/button/form-text` | `component/button/form-text-subtle` |
| Text and icon, hover | `text/on-brand-alt` | `component/button/form-text-hover` | `component/button/form-text-hover` |
| Active (pressed) ring | 2px `border/on-brand-alt` outer, 2px `component/button/form-border-hover` inner | same | same |
| Disabled | Default colors at 40% opacity | same | same |
