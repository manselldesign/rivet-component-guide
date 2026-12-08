# Image hub

## What it is
One photo, or a group of three, that shows what a place, program or event feels like. It can open with a short statement and end with a caption.

- Campus life overviews
- Residence hall or facility pages
- Research lab or studio pages
- Event recaps

## When to use it
- Use it to set the scene on a landing page, like a school or campus life overview
- Use it when several photos together tell the story better than one, like a residence hall or a research lab
- Use it with a short statement that links readers onward, like "Learn more about student organizations"

## When not to use it
- Don't use it for a large photo gallery or event album
- Don't use photos that carry key information, like dates or deadlines. Put that in text

## Types

### Layout
- **Landscape:** Use it when the main photo is wide, like a campus view or a crowd at an event
- **Portrait:** Use it when the main photo is tall, like a person, a building or a tree
- **Single:** Use it when one strong photo says enough, like a new building or a commencement moment. Pick the shape that fits the photo: square, 3:2, 2:1 or 4:5

### Position
Landscape and Portrait only.

- **Start:** Use it when the main photo should come first, on top or on the left
- **End:** Use it to vary the rhythm when a page has more than one image hub

### Optional parts
- **Intro:** a one or two sentence statement with a link. Use it only on landing-like pages
- **Space around it on a page:** with an intro, the page always gives the image hub `layout/section-edge` (128px, 72px on mobile) above it and above the section after it, whatever the themes around it. Without an intro (a photo in running text) it gets the normal gaps
- **Caption:** a photo credit or a short description of the photos as a group
- Landscape and Portrait always use all three photos

## Writing tips
- Keep the intro to one or two sentences and end with a clear link
- Write link text that says where it goes, like "Explore degree programs"
- Credit the photographer in the caption when required
- Describe what each photo shows in its alt text, like "Students studying in the library"

## Animation

> [!warning] Developer review needed
> Can this fade be built without doing accessibility harm? Please confirm before building it, and flag anything that should change.

The component fades in once, the first time it reaches the screen. Text only fades. Photos also rise slightly and open upward as they fade in.

| Part | Behavior |
| --- | --- |
| Trigger | Each part starts fading when it enters the viewport (`IntersectionObserver`). It plays once and never replays on scroll |
| Text | Opacity 0 to 1, 1s, `cubic-bezier(.25, .6, .3, 1)` |
| Photos | Over 1.6s with `cubic-bezier(.22, 1, .36, 1)`: opacity 0 to 1, rise from 20px below (`translateY(20px)` to `0`) and open from the bottom up (`clip-path: inset(10% 0 0 0)` to `inset(0)`). Each photo moves on its own; the grid and spacing never change |
| Order | The intro text, then each photo in reading order, then the caption, 0.12s apart. |
| Reduced motion | With `prefers-reduced-motion: reduce`, a 0.3s fade with no delays. Photos don't rise or open |
| Fallbacks | Without JavaScript or `IntersectionObserver`, and when printing, everything shows at once. Anything that gets keyboard focus shows immediately |
| Screen readers | Content is in the page from the start, so screen readers read it whether or not it has faded in |

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Caption and intro text pass contrast in Light, Dark and Crimson
- **Content:** Every photo has alt text that says what it shows
- **Content:** The caption doesn't repeat the alt text
- **Developer:** The photos and caption sit in a `figure` with a `figcaption`
- **Developer:** The intro link has a visible focus ring

---

## Developer spec checklist

Shared rules: built as a `figure` with the intro paragraph first, then the images, then a `figcaption`. Landscape and Portrait always have three images in a two-column grid. Single has one full-width image at its own aspect ratio, with no modifier class. Position End puts the main image last: under the two squares on Landscape, in the second column on Portrait. The images are written in the order they appear. The small images are square (1:1). The Landscape main image is 2:1 and spans both columns. The Portrait main image spans both rows and fills their height. Its column is half the width minus a quarter of the image gap (`calc(50% - 2px)`), which keeps it exactly 1:2 and the small images exactly 1:1 at every width. The image hub fills the page content container and, from 768px up, runs into the right margin: 40px (spacing/responsive/md) on full-width pages, 1320px wide on a 1440 page; 16px (spacing/16) beside side navigation, so it stops 24px from the window edge, the same distance the logo and side menu sit from the left edge (1092px wide on a 1440 page). The left edge always lines up with the content. Photo files come from the Image Production Template at 1x: main 1320 × 660, squares 656 × 656, portrait main 660 × 1320. Images use object-fit cover. With no intro, the images start at the top with no space above. Images use `Fixed-aspect-ratio-spacer` placeholders.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Intro text | `editorial/xl/strong` (54 / 56px, weight 600), `text/brand` | `editorial/xl/strong` (36 / 36px, weight 600), `text/brand` |
| Intro links | `link/serif-xl/strong` (54 / 56px, weight 600), `text/accent`, underlined. Same size, line height and weight as the intro text | `link/serif-xl/strong` (36 / 36px, weight 600), `text/accent`, underlined. Same as the intro text |
| Intro links, hover | `text/brand-strong`, underline thickens from 1px to 3px, 150ms ease-out (no motion when reduced motion is on) | Same |
| Intro links, focus | 2px `border/accent-strong` outline, no offset | Same |
| Gap, intro to images | `spacing/responsive/lg` (48px), below intro | `spacing/responsive/lg` (36px), below intro |
| Gap between images | `spacing/8` (8px), rows and columns | `spacing/8` (8px), rows and columns |
| Gap, images to caption | `spacing/16` (16px), above caption | `spacing/16` (16px), above caption |
| Caption | `tag/md/regular` (14 / 20px, weight 350, tracking 1px `--rvt-font-tracking-lg`), `text/default` | Same |
