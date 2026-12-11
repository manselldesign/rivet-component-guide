# Callout

## What it is
A highlighted box for one thing on a page, like a deadline, a featured program or a contact, with a sticker or photo and up to two links.

- Point to one next step, like registering for orientation
- Feature a person, like a department contact
- Highlight an upcoming deadline
- Break up a long page with one key message

## When to use it
- Point readers to one important next step, like registering for orientation
- Feature a person, like a department contact or a faculty spotlight
- Break up a long page with one key message

## When not to use it
- Urgent warnings or errors. Use an alert instead
- Several callouts in a row. Pick the one that matters most
- A list of items. Use cards or a list instead

## Types

### Tone
- **Strong:** Filled cream background. Use for the most important message on the page
- **Normal:** White background with a thin border. Use for supporting messages

### Layout
- **Sticker:** An illustration. Use for general messages, like "Applications are open"
- **Avatar:** A person's photo. Use when the message is about someone, like "Meet your advisor"

### Orientation
- **Left:** Picture beside the text. Use in wide areas of the page
- **Top:** Picture above the text. Use in narrower columns

## Writing tips
- **Title:** Under 40 characters
- **Description:** One or two short sentences
- **Tag:** The small label above the title. Use a category, like "Admissions" or "Event"
- **Links:** Say where they go, like "View the schedule". Avoid "Learn more"
- **Alt text:** Describe photos unless they're only decorative

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text, links and the border pass contrast in Light, Dark and Crimson, in both tones
- **Content:** The title says the key message on its own
- **Content:** Stickers are decorative. Avatars have alt text with the person's name
- **Developer:** The title sits in the page's heading order
- **Developer:** Buttons stack on phones without changing their order

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

In a page layout: the callout has no outside space and is an open component. It has no theme setting of its own: it follows the page theme. On a Crimson page the box keeps its own darker fill inside the crimson.

### Desktop and mobile
- **Desktop:** Use on larger screens
- **Mobile:** Use on phones. Everything stacks and the buttons stack, each sized to its label

### Layout by device

| Element | Desktop | Mobile |
| --- | --- | --- |
| Container padding | `spacing/responsive/3xl` (80px) all sides | `spacing/responsive/xs` (24px) top and sides, `spacing/responsive/md` (32px) bottom |
| Sticker | 80px, Crimson, with container | 64px, Crimson, with container |
| Avatar | `rvt-avatar` 80px, same size as the sticker | `rvt-avatar` 64px, same size as the sticker |
| Media-to-text gap | Left: `spacing/responsive/xs` (32px). Top: `spacing/24` (24px) | `spacing/20` (20px) |
| Text column offset (Left only) | `spacing/8` above | None |
| Eyebrow (tag) | `tag/sm/caps` (12 / 16px), `font/tracking/xl` (2px), `spacing/4` below | Same |
| Title | `display/xs/strong` (26 / 32px, weight 700, width 110% `--rvt-font-width-semi-expanded`) | `display/xs/strong` (20 / 24px) |
| Description | `body/sm/regular` (16 / 24px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `spacing/12` (12px) above, max width `layout/reading-width` (800px) | Same |
| Button row | `spacing/responsive/xs` (32px) above | `spacing/responsive/xs` (24px on Mobile) above |
| Buttons | `rvt-link` Normal, Extra-large, side by side, `spacing/16` gap | Stacked, each button hugs its label, left aligned, `spacing/16` gap |
| Optional parts | Eyebrow, description, primary and secondary button can each be hidden | Same |

### Color by tone

| Element | Strong | Normal |
| --- | --- | --- |
| Background | `background/strong` | `background/default` |
| Border | None | `border/default` (1px) |
| Corner radius | 0 | 0 |
| Eyebrow and title | `text/brand` | `text/brand` |
| Description | `text/brand` | `text/default` |
