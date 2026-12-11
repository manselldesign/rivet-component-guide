# Sidenav – Tree

## What it is
A side menu that shows the pages in one section as an expanding outline, so readers see the whole path to the page they're on.

- Graduate school sites with programs and courses
- Documentation or handbook sites
- Policy sites with nested sections
- Research center sites with projects

## When to use it
- When readers benefit from seeing where a page sits, like a graduate school site with programs, then requirements, then courses
- Show readers where they are inside a section
- Next to the page content, not in place of it

## When not to use it
- On a small site with only a few pages. Use the header links instead
- When the outline would get long and hard to scan. Use sidenav drilldown to show one level at a time instead
- Pages that must be read in order. Use series nav instead

## Types

### Levels
- **One to Five:** Shows how many levels are open. Open only the path to the current page, and keep the rest closed

### Item state
- **Default:** A page in this section
- **Selected:** The page the reader is on. It's bold and red so readers can see where they are
- **Hover:** The title underlines when a reader points at it, on both default and selected items
- **Open and closed:** The arrow points down when a group is closed and up when it's open

### Optional parts
- **Arrow:** Show it only on items that have pages under them. Leave it off for items that go straight to a page

## Writing tips
- **Titles:** Match the pages they lead to
- **Length:** Short, ideally one line. Deeper levels have less room
- **Top:** The section name, like "In this section" or "Graduate programs"
- **Selected:** One item only

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** The current page is marked by more than color
- **Design:** Open and closed branches show a different icon
- **Developer:** It is a `nav` with a label, and the current page uses `aria-current="page"`
- **Developer:** Branch toggles are `button` elements with `aria-expanded`

---

## Developer spec checklist

**Shared rules**

- **Menu:** `background/default`, `spacing/24` padding above
- **Section title:** `tag/md/caps` (14 / 20px), `text/brand`, `spacing/12` before the first item
- **Borders:** items overlap (-1px gap) so neighbors share one 1px `border/default` line. An open item keeps only its top border; its group has none, and the last one closes it with a bottom border. Selected items have no border
- **Arrow:** 24px `background/strong` button, 12px `icon/strong` chevron. Down when closed, up when open
- **Indents:** one spacing step per level, so they shrink on Mobile. Nothing else changes size

| Element | Default | Hover | Selected | Selected hover |
| --- | --- | --- | --- | --- |
| Title | `action/sm/regular` (14 / 20px), `text/default` | `action/sm/regular` (14 / 20px), `text/strong`, underline | `action/sm/strong` (14 / 20px), `text/accent` | `action/sm/strong` (14 / 20px), `text/accent`, underline |
| Title to arrow | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/4` (4px) | `spacing/4` (4px) |

| Element | Top-level or open item | Item inside an open group |
| --- | --- | --- |
| Padding | `spacing/12` top and bottom (12px), `spacing/8` right (8px) | `spacing/8` top and bottom (8px), `spacing/8` right (8px) |
| Minimum height | 48px (no token) | 40px (no token) |

| Level | Left padding (indent) |
| --- | --- |
| One | `spacing/16` (16px) |
| Two | `spacing/responsive/xs` (32px, 24px on Mobile) |
| Three | `spacing/responsive/lg` (48px, 36px on Mobile) |
| Four | `spacing/responsive/2xl` (64px, 48px on Mobile) |
| Five | `spacing/responsive/3xl` (80px, 60px on Mobile) |
