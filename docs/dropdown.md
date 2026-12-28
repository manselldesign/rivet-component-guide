# Dropdown

## What it is
A short menu that opens from a button or a header link, like an account menu with "My profile" and "Sign out".

- An account menu in a student portal
- A "Resources" menu in a site header
- Row actions in a staff tool
- Sharing or export options in a web app

## When to use it
- Group a few related links under one button, like "Resources" in a department header
- An account or settings menu in a web app, like a student portal
- When the options are links or actions, not form answers

## When not to use it
- To pick an answer in a form. Use a select input or radio buttons instead
- The main way around the site. Show important links on the page
- More than about 10 items in one menu. Split them into groups or a separate page

## Types

### Breakpoint
- **Desktop and Mobile:** App dropdowns come in both, with the same sizes and spacing. Header dropdowns are Desktop only, because on Mobile the header links move into the menu

### Type
- **App:** Comes with its own button. Use it in web apps and tools, like an account menu
- **Header:** Just the menu. It opens from the small arrow button beside a link in the site header. The link itself still goes to its page

### Alignment
- **Left:** The menu lines up with the left edge of its button. Use it for buttons on the left of the page
- **Right:** The menu lines up with the right edge. Use it for buttons near the right edge, so it doesn't run off the screen

### Open
- **Closed and Open:** App dropdowns show just the button when closed. Header dropdowns only come Open

### Optional parts
- **Groups:** Include only what you need: a profile header, link groups with or without a title, and action buttons
- **Button:** Hide it only when something else on the page opens the menu

## Writing tips
- **Button:** Name what's inside, like "Resources" or the person's name, not "Menu"
- **Items:** Two or three words, like "My courses"
- **Order:** Most-used items first
- **Actions:** Last, in their own group, like "Sign out"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Content:** The button names what's inside, not "Menu"
- **Content:** Items stay in the same order on every page
- **Developer:** It opens on click or keyboard, never only on hover
- **Developer:** Arrow keys move through items and Escape closes it
- **Developer:** Screen readers hear whether the menu is open or closed
- **Developer:** Focus returns to the button when the menu closes

---

## Developer spec checklist

Disabled: none on menu items: leave out any action the person can't take. The App type's button keeps the [Button](#button) Disabled look.

Empty and loading: no loading state; the items are known when the page opens. No items: leave out the Dropdown button.

Layering: the open menu sits at 20, over the header and the page. See [Layering](#layering) in Foundations.

Long text: menu items wrap onto more lines inside the 300px menu and are never cut off. The button label stays on one line, like [Button](#button).

**Shared rules**

- **Menu:** `background/raised` fill, no radius, `spacing/8` below what opens it
- **Selected item:** always bold, in every state (default, hover and focus), and sized so the bold doesn't shift the item. Every other item stays regular
- **Mobile:** App dropdowns use the same values on Desktop and Mobile. The Header type is Desktop only

| State | Text style | Color | Underline |
| --- | --- | --- | --- |
| **Hover (every menu)** | `action/sm/regular` | `text/accent` (crimson on Light) | Yes |
| **Selected** | `action/sm/strong` | `text/accent` | Yes |

Motion: opening fades in and moves 6px down into place in 300ms on `cubic-bezier(0.32, 0.08, 0.24, 1)`; closing is instant. Keep the menu on its own layer (`will-change: opacity, transform`) so the text doesn't flicker when the motion starts and ends. With reduced motion the menu just appears. The arrow swaps between down and up, it doesn't spin.

Keyboard: Enter, Space or the down arrow on the button opens the menu and moves focus to the first item. Up and down arrows, Home and End move through the items. Escape closes it and returns focus to the button. Tabbing out or clicking outside closes it. Focus on an item shows a 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the item (`focus/ring-offset`). The button carries `aria-expanded` and `aria-controls`.

| Element | App | Header |
| --- | --- | --- |
| Button | `rvt-button` (form, Strong, Large), `spacing/8` above the menu | 20px square arrow button, `spacing/4` after the header link: 12px `rvt-chevron-down-12` (`rvt-chevron-up-12` when open), `icon-color/strong`, 1px `component/button/form-border` (the Normal button's outline: dark on Light, light on Dark and Crimson) drawn inside; `background/tint` on hover and when open; focus 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside (`focus/ring-offset`) |
| Menu | `shadow/md`; `spacing/12` between groups, `spacing/12` top padding, `spacing/8` bottom padding | `shadow/md`, no border; `spacing/8` sides and `component/dropdown/header-padding-y` (10px) top and bottom. The 10px is optical: with 32px items it leaves `spacing/16` between the text and every edge; hugs its longest item. The menu sits 16px left of its link, so the menu's links line up on the left with the header link above them |
| Profile header | `spacing/16` sides; 64px `rvt-avatar`, `spacing/8` below it; name `heading/sm/strong` (16 / 20px, weight 700, width 110% `font/width/semi-expanded`, heading axes), `spacing/4` below it; subtitle `body/sm/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`); both `text/strong` | — |
| Group title | 32px tall, `spacing/16` sides; `heading/sm/strong` (16 / 20px, weight 700, width 110% `font/width/semi-expanded`, heading axes), `text/strong` | — |
| Item | 28px tall, `spacing/16` sides; `action/sm/regular` (14 / 20px, weight 350, width 110% `font/width/semi-expanded`), `text/strong`, `background/default` | 32px tall, `spacing/8` sides; `action/sm/regular` (14 / 20px, weight 350, width 110% `font/width/semi-expanded`), `text/strong` |
| Item hover | `action/sm/regular`, `text/accent`, underline | Same |
| Selected item | `action/sm/strong` (14 / 20px, weight 600, width 110% `font/width/semi-expanded`), `text/accent`, underline | Same |
| Action item | 32px tall, `spacing/16` sides, 16px icon, `spacing/4` gap; `action/sm/regular` (14 / 20px, weight 350, width 110% `font/width/semi-expanded`), always underlined. Text and icon are always the same color: `text/strong` + `icon-color/strong`; on hover `text/accent` + `icon-color/accent` | — |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/dropdown) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Menu item** | 14/20, 8px top/bottom, 16px sides (36px row) | `action/sm/regular` 14/20, 28px tall: 4px top/bottom (`spacing/4`), 16px sides (`spacing/16`) | Shorter rows: 28px |
| **Selected item** | No example | `action/sm/strong` 14/20, `text/accent` crimson | Add selected style |
| **Group heading** | 16/24, 600, 125%; 16px top, 4px bottom padding | `heading/sm/strong` 16/20, 700, 110%; 32px row | Tighter heading |
| **Focus ring** | 2px #6d0808 outline, 2px outside the item | 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the item (`focus/ring-offset`) | None (matches) |
| **User header** | No example | Avatar 64 + name `heading/sm/strong` + subtitle 16/24 | Add example or drop from design |
