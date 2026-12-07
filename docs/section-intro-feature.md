# Section intro – Feature

## What it is
A large, centered marketing statement that sums up why a page matters. It gives one big message room to breathe, with an optional tag, introduction, button and image.

- "Why IU" on an admissions page
- A program's main value statement
- A campaign or big announcement
- A school's mission on its home page

## When to use it
- Use it for the page's one key marketing message, like "Why IU" on an admissions page
- Use it to make a bold promise or value statement, like what makes a program different
- Use it to lead into a campaign or big announcement, like a new school opening

## When not to use it
- Don't use it more than once on a page. A second one competes with the first
- Don't use it for everyday sections or to switch topics. Use Section intro – Default instead
- Don't use it for instructions or facts, like deadlines. Keep it to a marketing message
- Don't use it at the very top of a page. Use a hero instead

## Types

### Layout
- **Plain:** Use it when the words carry the message on their own
- **Image:** Use it when a photo or video adds meaning below the text, like students on campus

### Optional parts
- **Trident:** the IU mark above the text. Use it on official university messages
- **Meta:** a short tag above the title, like "Research"
- **Line:** a short divider under the title
- **Body:** one or two short paragraphs
- **Button:** one link to learn more
- **Image:** the photo or video below, in the Image layout
- Turn on only what you have

## Writing tips
- Keep titles under 40 characters so they stay big and readable
- Keep the body to two short paragraphs
- Write button labels that say where they go, like "Explore research"
- Use one button only
- Give images alt text that describes what matters in the photo

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and buttons pass contrast in Light, Dark and Crimson
- **Content:** The title says what the section is about
- **Content:** The photo has alt text, or is decorative
- **Developer:** The title sits in the page's heading order

---

## Developer spec checklist

Shared rules: everything is centered and stacked, on a `background/default` fill. Title, tag and body text use `text/brand`. The button is `rvt-link`, sized to its label. Images use `rvt-media-hub` and sit below the text.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Section padding, top | `spacing/responsive/5xl` (128px) | `spacing/responsive/lg` (36px) |
| Section padding, bottom | `spacing/responsive/5xl` (128px). Image layout: `spacing/responsive/3xl` (80px) | `spacing/responsive/lg` (36px). Image layout: `spacing/responsive/xs` (24px) |
| Section padding, sides | `spacing/responsive/3xl` (80px) | `spacing/24` (24px) |
| Trident | `icon/brand`, `spacing/24` (24px) below | Same |
| Meta | `tag/sm/caps` (12 / 16px), `spacing/12` (12px) below | Same |
| Title | `display/xl/strong` (54 / 56px) | `display/xl/strong` (36 / 36px) |
| Line | 4px `border/brand-alt`, `spacing/responsive/xs` (32px) above | 4px `border/brand-alt`, `spacing/24` (24px) above |
| Body | `body/xl/regular` (26 / 36px), `spacing/responsive/xs` (32px) above | `body/md/regular` (18 / 24px), `spacing/24` (24px) above |
| Button, space above | `spacing/responsive/2xl` (64px) | `spacing/responsive/md` (32px) |
| Gap, text to image | `spacing/responsive/lg` (48px) | `spacing/responsive/lg` (36px) |
