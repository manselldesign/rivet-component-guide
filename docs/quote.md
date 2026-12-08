# Quote

## What it is
A quote pulls out a short statement from a real person, with their name and title underneath. It adds a human voice to a page and backs up your message with someone's own words.

- A student or alum voice on a program page
- A faculty member on a research page
- A memorable line in a news feature
- A donor or partner on a campaign page

## When to use it
- Use it to share a student, alum or faculty voice on a program page, like a graduate describing their internship
- Use it to break up a long news story or feature with one memorable line
- Use it when the person agreed to be quoted and you can name them

## When not to use it
- Don't use it to highlight your own message or a key fact. Use a callout instead
- Don't use it for anonymous or made-up quotes
- Don't stack several quotes in a row. Pick the strongest one

## Types

### Size
- **Impact:** Large type with lots of space around it. Use it as a standalone moment between sections
- **Compact:** Smaller type and tighter spacing. Use it inside a story or next to other content
- **On a page layout:** one-column pages (no side navigation, and every page on mobile) use Impact; pages with side navigation use Compact on desktop
- **Space around it on a page:** the page always gives the quote `layout/section-edge` (128px, 72px on mobile) above it and above the section after it, whatever the themes around it, so it never feels squished. When the quote is on its own color (for example Crimson on a Light page), it also gets `layout/section-edge` inside the color at the top and bottom, including when it is the last section before the footer

### Layout
- **Default:** Shows a quotation mark icon above the quote. Use it when you don't have a good photo of the person
- **Avatar:** Shows the person's photo above the quote. Use it when seeing the person builds trust, like a student testimonial

## Writing tips
- Keep quotes to one or two sentences. Use Compact if it runs longer
- Quote the person's exact words. Trim, but don't reword
- Give the full name, then a title, class year or school, like "Class of 2025, Kelley School of Business"
- Use a clear, well-lit headshot for the avatar. The name under the quote already names the photo, so the photo needs no alt text

## Animation

> [!warning] Developer review needed
> Can this fade be built without doing accessibility harm? Please confirm before building it, and flag anything that should change.

The component fades in once, the first time it reaches the screen. Nothing moves, blurs or scales: only opacity changes.

| Part | Behavior |
| --- | --- |
| Trigger | Each part starts fading when it enters the viewport (`IntersectionObserver`). It plays once and never replays on scroll |
| Fade | Opacity 0 to 1, 1s, `cubic-bezier(.25, .6, .3, 1)` |
| Order | The quote mark, then the quote, then the name and title, 0.12s apart. |
| Reduced motion | With `prefers-reduced-motion: reduce`, a 0.3s fade with no delays |
| Fallbacks | Without JavaScript or `IntersectionObserver`, and when printing, everything shows at once. Anything that gets keyboard focus shows immediately |
| Screen readers | Content is in the page from the start, so screen readers read it whether or not it has faded in |

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Quote and name pass contrast in Light, Dark and Crimson
- **Content:** The quote is the person's exact words, with their name
- **Developer:** Uses `blockquote` for the quote and `figcaption` for the name
- **Developer:** The quotation mark icon is hidden from screen readers. The photo has empty alt text, since the name is right there

---

## Developer spec checklist

Shared rules: Background `background/default`. Quote, name and title use `text/brand`. Default layout shows the quote icon in `icon/brand` (2px stroke); Avatar layout uses `rvt-avatar` with `background/brand-container`. Everything stacks in one left-aligned column (`flex-direction: column; align-items: flex-start`). The quote sits flush left with the page's main content: on a full-width band the background runs edge to edge and the content sits in the page container, so it takes the layout's side padding. The icon's 2px outline stays 2px at every size (`vector-effect: non-scaling-stroke`). Markup: a `<figure>` with the quote in `<blockquote>` and the name and title in `<figcaption>`; the icon is decorative (`aria-hidden="true"`) and the photo has empty alt text because the name sits right under it. The quote has no outside space (top and bottom 0): on a page, where its theme differs from its neighbours, the page adds `layout/section-edge` on each side of the change (the quote is an open component; 128px, 72px on Mobile). When the quote has the same theme as the section above it, nothing changes color: it takes the normal gap above it, `layout/section-gap` (80px, 48px on Mobile).

| Element | Desktop Impact | Desktop Compact | Mobile Impact | Mobile Compact |
| --- | --- | --- | --- | --- |
| Padding | None top and bottom (the page sets it); sides follow the page container (24px gutter) | None top and bottom (the page sets it); sides follow the page container (24px gutter) | None top and bottom (the page sets it); sides follow the page container (16px gutter) | None top and bottom (the page sets it); sides follow the page container (16px gutter) |
| Quote icon | 85 × 64px | 64 × 48px | 53 × 40px | 53 × 40px |
| Avatar | 128px | 80px | 64px | 64px |
| Gap from icon or avatar to quote | `spacing/24` (24px) | `spacing/20` (20px) | `spacing/16` (16px) | `spacing/20` (20px) |
| Gap from quote to name | `spacing/responsive/xs` (32px) | `spacing/24` (24px) | `spacing/responsive/xs` (24px) | `spacing/24` (24px) |
| Quote | `editorial/xl/strong` (54 / 56px, weight 600), up to 1160px wide | `editorial/md/strong` (29 / 36px, weight 600), up to 985px wide | `editorial/xl/strong` (36 / 36px, weight 600) | `editorial/md/strong` (29 / 36px, weight 600) |
| Name | `body/sm/strong` (16 / 24px, weight 600, width 110% `--rvt-font-width-semi-expanded`) | `body/sm/strong` (16 / 24px, weight 600, width 110%) | `body/sm/strong` (16 / 24px, weight 600, width 110%) | `body/sm/strong` (16 / 24px, weight 600, width 110%) |
| Title or school | `body/base/regular` (18 / 28px, weight 350, width 110%) | `body/base/regular` (18 / 28px, weight 350, width 110%) | `body/base/regular` (16 / 24px, weight 350, width 110%) | `body/base/regular` (16 / 24px, weight 350, width 110%) |
