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

### Intent
- **Normal:** Neutral tags, like a category or format
- **Info:** Helpful notes, like "New" or "Updated"
- **Success:** Good or finished states, like "Open" or "Approved"
- **Warning:** When something needs attention soon, like "Closing soon"
- **Danger:** Problems or closed states, like "Full" or "Canceled"

### Tone
- **Strong:** When the status needs to stand out. Use it sparingly
- **Normal:** In lists or pages with many badges, so they don't compete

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

Long text: the text stays on one line and the badge grows wider. It wraps only when it runs out of room, and is never cut off. A wrapped badge grows taller (24px works as a minimum height). Suggested limit: 20 characters. The CMS shows a counter but doesn't block longer text.

### Layout

| Element | Default | Icon only |
| --- | --- | --- |
| Size | Hug width, 24px tall | 24 × 24px fixed, content centered |
| Padding | `spacing/12` (12px) left and right, 0 top and bottom | n/a |
| Corner radius | `border-radius/full` | `border-radius/full` |
| Border (Normal tone only) | `border-width/thin` (1px), inside | `border-width/thin` (1px), inside |
| Outline (all badges) | 1px white outline outside the badge, `border/outline-fixed`. Same in Light, Dark and Crimson | Same |
| Icon | `size/icon/sm` (12 × 12px), can be hidden | `size/icon/sm` (12 × 12px) |
| Icon to label gap | `spacing/4` (4px) | n/a |
| Label | `heading/xs/strong` (14 / 20px) | n/a |

### Color

Badges look the same in Light, Dark and Crimson, including badges inside other components, like the Featured badge on a card. Every badge has a 1px white outline outside it (`border/outline-fixed`), so it stands out on dark and crimson backgrounds.

| Intent | Tone | Background | Border | Label and icon |
| --- | --- | --- | --- | --- |
| Normal | Strong | `component/badge/normal-strong-background` | none | `component/badge/normal-strong-foreground` |
| Normal | Normal | `component/badge/normal-background` | `component/badge/normal-border` | `component/badge/normal-foreground` |
| Info | Strong | `component/badge/info-strong-background` | none | `component/badge/info-strong-foreground` |
| Info | Normal | `component/badge/info-background` | `component/badge/info-border` | `component/badge/info-foreground` |
| Success | Strong | `component/badge/success-strong-background` | none | `component/badge/success-strong-foreground` |
| Success | Normal | `component/badge/success-background` | `component/badge/success-border` | `component/badge/success-foreground` |
| Warning | Strong | `component/badge/warning-strong-background` | none | `component/badge/warning-strong-foreground` |
| Warning | Normal | `component/badge/warning-background` | `component/badge/warning-border` | `component/badge/warning-foreground` |
| Danger | Strong | `component/badge/danger-strong-background` | none | `component/badge/danger-strong-foreground` |
| Danger | Normal | `component/badge/danger-background` | `component/badge/danger-border` | `component/badge/danger-foreground` |

Icon only uses the same colors as Default.

### Icons

| Intent | Icon |
| --- | --- |
| Normal | `rvt-star` (swappable) |
| Info | `rvt-info` |
| Success | `rvt-check` |
| Warning | `rvt-minus` |
| Danger | `rvt-exclamation-mark` |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/badge) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Badge icon** | 16x16 rvt-icon | 12x12 (rvt-*-12 icons) | Use 12px icons |
| **Icon-only layout** | no example in sandbox | 24x24 circle, icon 12 | Add an Icon only example |
| **Label weight/width** | 600, 112.5% (`--rvt-font-14-bold`) | `heading/xs/strong` 14/20 700, 110% | Change everywhere: affects every component |
