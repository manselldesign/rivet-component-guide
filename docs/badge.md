# Badge

## What it is
A small label that shows the status or category of something at a glance, like "Open", "Full" or "New".

- Event status, like "Sold out" or "Free"
- Course format, like "Online" or "Hybrid"
- Application status in a student portal
- New or updated items on a policy page

## When to use it
- Show status, like an event that's "Sold out" or an application that's "Submitted"
- Tag items in a list, like "Online" or "Hybrid" on course listings
- Point out something new or changed, like "Updated" on a policy page

## When not to use it
- Anything people need to click. Use a button or link instead
- Messages longer than a couple of words. Use an alert instead
- Several badges on one item. Pick the one that matters most

## Types

### Status
- **Default:** Neutral tags, like a category or format
- **Info:** Helpful notes, like "New" or "Updated"
- **Success:** Good or finished states, like "Open" or "Approved"
- **Warning:** When something needs attention soon, like "Closing soon"
- **Danger:** Problems or closed states, like "Full" or "Canceled"

### Style
- **Strong:** When the status needs to stand out. Use it sparingly
- **Subtle:** In lists or pages with many badges, so they don't compete

### Layout
- **Default:** Icon and text. Use this in most cases
- **Icon only:** Only in tight spaces where nearby text already makes the meaning clear

## Writing tips
- **Length:** One or two words
- **Consistency:** The same words for the same status across the site
- **Status:** Say it in words. Don't rely on color alone
- **Icon only:** Add a text label for screen readers, like "Warning"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text passes contrast on every status color in Light, Dark and Crimson
- **Developer:** Icon-only badges have a hidden text label, like "Warning"
- **Content:** Labels are one or two words, like "New" or "Online"
- **Developer:** Badges are plain text, not buttons or links

---

## Developer spec checklist

### Layout

| Element | Default | Icon only |
| --- | --- | --- |
| Size | Hug width, 24px tall | 24 × 24px fixed, content centered |
| Padding | `spacing/12` (12px) left and right, 0 top and bottom | n/a |
| Corner radius | `border-radius/full` | `border-radius/full` |
| Border (Subtle only) | 1px inside | 1px inside |
| Outline (all badges) | 1px white outline outside the badge, `border/outline-fixed`. Same in Light, Dark and Crimson | Same |
| Icon | 12 × 12px, can be hidden | 12 × 12px |
| Icon to label gap | `spacing/4` (4px) | n/a |
| Label | `heading/xs/strong` (14 / 20px) | n/a |

### Color

Badges look the same in Light, Dark and Crimson. Every badge has a 1px white outline outside it (`border/outline-fixed`), so it stands out on dark and crimson backgrounds.

| Status | Style | Background | Border | Label and icon |
| --- | --- | --- | --- | --- |
| Default | Strong | `component/badge/default-strong-background` | none | `component/badge/default-strong-text` / `-icon` |
| Default | Subtle | `component/badge/default-subtle-background` | `component/badge/default-subtle-border` | `component/badge/default-subtle-text` / `-icon` |
| Info | Strong | `component/badge/info-strong-background` | none | `component/badge/info-strong-text` / `-icon` |
| Info | Subtle | `component/badge/info-subtle-background` | `component/badge/info-subtle-border` | `component/badge/info-subtle-text` / `-icon` |
| Success | Strong | `component/badge/success-strong-background` | none | `component/badge/success-strong-text` / `-icon` |
| Success | Subtle | `component/badge/success-subtle-background` | `component/badge/success-subtle-border` | `component/badge/success-subtle-text` / `-icon` |
| Warning | Strong | `component/badge/warning-strong-background` | none | `component/badge/warning-strong-text` / `-icon` |
| Warning | Subtle | `component/badge/warning-subtle-background` | `component/badge/warning-subtle-border` | `component/badge/warning-subtle-text` / `-icon` |
| Danger | Strong | `component/badge/danger-strong-background` | none | `component/badge/danger-strong-text` / `-icon` |
| Danger | Subtle | `component/badge/danger-subtle-background` | `component/badge/danger-subtle-border` | `component/badge/danger-subtle-text` / `-icon` |

Icon only uses the same colors as Default.

### Icons

| Status | Icon |
| --- | --- |
| Default | `rvt-star` (swappable) |
| Info | `rvt-info` |
| Success | `rvt-check` |
| Warning | `rvt-minus` |
| Danger | `rvt-exclamation-mark` |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/badge) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Badge icon** | 16x16 rvt-icon | 12x12 (rvt-*-12 icons) | Use 12px icons |
| **Icon-only layout** | no example in sandbox | 24x24 circle, icon 12 | To confirm: add Icon only example |
| **Label weight/width** | 600, 112.5% (`--rvt-font-14-bold`) | `heading/xs/strong` 14/20 700, 110% | Change everywhere: affects every component |
