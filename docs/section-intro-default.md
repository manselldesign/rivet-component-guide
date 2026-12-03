# Section intro – Default

## What it is
A heading block that opens a section of a page, with an optional tag, short introduction and button. It can also introduce an image or a grid of cards that sits below it.

- Start a new topic on a long page
- Introduce a group of cards, like upcoming events
- Lead into a photo or image hub
- Point to a page with more, like "See all programs"

## When to use it
- Use it to start a new topic on a long page, like "Student life" on a campus home page
- Use it to introduce a group of cards, like upcoming events or recent news
- Use it to point readers to a page with more, like "See all programs"

## When not to use it
- Don't use it at the top of a page. Use a hero instead
- Don't use it for a small heading inside text. Use a regular heading instead
- Don't stack two section intros with nothing between them

## Types

### Layout
- **Plain:** Use it when the heading and introduction are enough, like a short section on a department page
- **Image:** Use it when one large image or video sets the scene, like a campus tour
- **Featured card grid:** Use it to show three highlights side by side, like featured programs.
- **Default card grid:** Use it for one main event plus recent news, like a college news section.

### Alignment
- **Left:** Use it for most sections. The button sits to the right of the text on desktop
- **Centered:** Use it for short, high-level sections, like a page's closing call to action

### Optional parts
- **Meta:** a short tag above the title, like "Admissions"
- **Title:** the section heading. Keep it on in almost every case
- **Body:** one or two sentences of introduction
- **Button:** one link to see more
- Add only the parts you have content for

## Writing tips
- Keep titles under 40 characters
- Keep the introduction to two short sentences
- Write button labels that say where they go, like "See all events"
- Use one button only. Put extra links in the content below
- Don't repeat the page title in the section title

---

## Developer spec checklist

Shared rules: the tag, title and body are the shared intro block, also used by List hub (Text with links), so a change to one changes both. The section uses a `background/default` fill. On Mobile, everything stacks and the button sits below the text. Cards use `rvt-card-feature`, `rvt-card-event` and `rvt-card-news`. Images use `rvt-image-hub`. The button is `rvt-link`, sized to its label on Desktop and Mobile.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Section padding, top | `spacing/160` (160px) | `spacing/64` (48px) |
| Section padding, bottom | `spacing/160` (160px). Image layout: `spacing/80` (80px) | `spacing/64` (48px). Image layout: `spacing/32` (24px) |
| Section padding, sides | `spacing/80` (80px) | `spacing/24` (24px) |
| Text width | Title up to 920px wide, body up to 800px | Full width |
| Meta | `tag/sm/caps` (12 / 16px, weight 350, Roboto Mono, tracking `--rvt-font-tracking-xl`, all caps), `text/brand`, `spacing/8` (8px) below | Same |
| Title | `display/md/strong` (36 / 40px, weight 700, width 100% `--rvt-font-width-normal`, heading axes), `text/brand`, up to 920px wide | `display/md/strong` (23 / 28px), `text/brand`, full width |
| Body | `body/sm/regular` (16 / 24px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`, up to 800px wide (`layout/reading-width`), `spacing/12` (12px) above | Same, full width |
| Button | `rvt-link`, Normal, Extra-large: 48px tall (`component/button/height-xl`), `spacing/16` (16px) sides, `action/lg/strong` (16 / 24px, weight 600, width 110%), `text/accent`, 1px `border/accent` drawn inside, 16px arrow `spacing/8` (8px) after the label | Same |
| Gap, text to button | Left: `spacing/64` (64px), side by side, button bottom-aligned with the text. Centered: `spacing/32` (32px), stacked | `spacing/32` (24px), stacked |
| Gap, intro to image or cards | `spacing/32` (32px) | `spacing/24` (24px) |
| Image layout | `rvt-image-hub`, Landscape, Start, no intro or caption | Same |
| Featured card grid | Three `rvt-card-feature` (Vertical, Image), no badge, equal width | Stacked, full width |
| Default card grid | One `rvt-card-event` (Horizontal, Date, Outlined, time and place only, no badge or tags) across the full width, then three `rvt-card-news` (Vertical, Image, Outlined, date only, no badge or tags) | Stacked, full width |
| Gap, event card to news cards | `spacing/32` (32px) | `spacing/24` (24px) |
| Gap between cards (rows and columns), both grids | `spacing/32` (32px) at 1024px windows and wider | `spacing/24` (24px) |
| Columns | Follow the row's own width: 3 across from 960px, 2 across from 600px (a third card wraps below, flush left, the same width), 1 under 600px | 1 across |
