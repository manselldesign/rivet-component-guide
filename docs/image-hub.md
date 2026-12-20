# Image hub

## What it is
One photo, or a group of three, that shows what a place, program or event feels like. It can open with a short statement and end with a caption.

- Campus life overviews
- Residence hall or facility pages
- Research lab or studio pages
- Event recaps

## When to use it
- Set the scene on a landing page, like a school or campus life overview
- When several photos together tell the story better than one, like a residence hall or a research lab
- With a short statement that links readers onward, like "Explore student organizations"

## When not to use it
- A large photo gallery or event album
- Photos that carry key information, like dates or deadlines. Put that in text

## Types

### Layout
- **Landscape:** When the main photo is wide, like a campus view or a crowd at an event
- **Portrait:** When the main photo is tall, like a person, a building or a tree
- **Single:** When one strong photo says enough, like a new building or a commencement moment. Pick the shape that fits the photo: square, 3:2, 2:1 or 4:5

### Position
Landscape and Portrait only.

- **Start:** When the main photo should come first, on top or on the left
- **End:** Vary the rhythm when a page has more than one image hub

### Optional parts
- **Intro:** a one or two sentence statement with a link. Use it only on landing-like pages
- **Space around it on a page:** with an intro, the page always gives the image hub `layout/section-edge` (128px, 72px on mobile) above it and above the section after it, whatever the themes around it. Without an intro (a photo in running text) it gets the normal gaps
- **Caption:** a photo credit or a short description of the photos as a group
- Landscape and Portrait always use all three photos

## Writing tips
- **Intro:** One or two sentences that end with a clear link
- **Link text:** Say where it goes, like "Explore degree programs"
- **Caption:** Credit the photographer when required
- **Alt text:** Say what each photo shows, like "Students studying in the library"

## Animation

> [!warning] Developer review needed
> Can this fade be built without doing accessibility harm? Please confirm before building it, and flag anything that should change.
> 
> **Why animate?** A little motion brings key parts of the page to life in a simple way. It also gets ahead of stakeholder requests to "make it move" by giving them one approved pattern.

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

**Shared rules**

- **Markup:** a `figure`: intro paragraph, then the images in the order they appear, then a `figcaption`
- **Grid:** Landscape and Portrait have three images in two columns. Single has one full-width image at its own shape, no modifier class
- **Shapes:** small images 1:1. Landscape main 2:1 across both columns. Portrait main 1:2 down both rows; its column is `calc(50% - 2px)` so the shapes stay exact at every width
- **Position End:** the main image goes last: below the squares on Landscape, right column on Portrait
- **Width:** fills the content container; the left edge lines up with the content. From 768px up it runs into the right margin: 40px (`spacing/responsive/md`) on full-width pages, 16px (`spacing/16`) beside side navigation
- **Photos:** `object-fit: cover`. Files from the Image Production Template at 1x: main 1320 × 660, squares 656 × 656, portrait main 660 × 1320. Placeholders: `Fixed-aspect-ratio-spacer`
- **No intro:** images start at the top, no space above

| Element | Desktop | Mobile |
| --- | --- | --- |
| Intro text | `editorial/xl/strong` (54 / 56px, weight 600), `text/brand` | `editorial/xl/strong` (36 / 36px, weight 600), `text/brand` |
| Intro links | `link/serif-xl/strong` (54 / 56px, weight 600), `text/accent`, 4px underline (7.5% of the text size, whole pixels). Same size, line height and weight as the intro text | `link/serif-xl/strong` (36 / 36px, weight 600), `text/accent`, 3px underline. Same as the intro text |
| Intro links, hover | `text/brand-strong`, underline thickens to 6px (11% of the text size, whole pixels), 150ms ease-out (no motion when reduced motion is on) | Same, 4px |
| Intro links, focus | 2px `border/accent-strong` outline, 2px outside (`focus-ring-offset`) | Same |
| Gap, intro to images | `spacing/responsive/lg` (48px), below intro | `spacing/responsive/lg` (36px), below intro |
| Gap between images | `spacing/8` (8px), rows and columns | `spacing/8` (8px), rows and columns |
| Gap, images to caption | `spacing/16` (16px), above caption | `spacing/16` (16px), above caption |
| Caption | `tag/md/regular` (14 / 20px, weight 350, tracking 0.5px `font/tracking/sm`), `text/default` | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/image-hub) differs from this spec, in the order of the component. Checked December 15, 2026, on all three examples (one image, three images, teaser) in Light, Dark and Crimson, at Desktop and Mobile. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.12`, `@rivet-iu/tokens@1.0.0-alpha.2`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Intro text weight** | 350 (`--rvt-font-36-fluid-serif` uses `--rvt-font-weight-normal`) | 600 (`font/weight/600`) for the whole intro | Set the weight to bold after the `font` shorthand, not just on the link |
| **Intro line height, Mobile** | 40px at the smallest (`--rvt-size-40-56`), 41.6px at 375px | 36px on Mobile, 56px on Desktop (`type/line-height/responsive-36-56`, not in Rivet core yet) | Add a fluid 36 to 56px line height to Rivet tokens |
| **Intro max width** | 45ch (`--rvt-line-length-short`), about 1361px at 54px, so it never limits the width | 1160px (not in Rivet core yet) | Cap the intro at 1160px; add a line-length token to Rivet tokens |
| **Intro links, hover underline** | Stays 4px (`0.075em`) | Thickens to 6px on Desktop, 4px on Mobile (11% of the text size, whole pixels) | Add the hover thickness |
| **Intro links, hover motion** | None (`transition: all` at 0s) | 150ms ease-out, no motion when reduced motion is on | Animate the color and underline |
| **Intro links, focus ring** | 2px offset (`--rvt-size-2`, from the shared `:focus-visible` rule) | No offset | Set the offset to 0 on intro links. The 2px width and color already match |
| **Gap, intro to images** | 64px (`--rvt-spacing-xxl`) | 48px Desktop, 36px Mobile (`spacing/responsive/lg`, not in Rivet core yet) | Add the responsive spacing token to Rivet tokens |
| **Caption type** | 12 / 16px (`--rvt-font-12-mono`, from the shared `figcaption` rule) | 14 / 20px, weight 350 (`tag/md/regular`, not in Rivet core yet) | `--rvt-font-14-mono` is 14 / 16px; use it with a 20px line height or add the token |
| **Caption letter spacing** | Normal | 0.5px (`font/tracking/sm`, not in Rivet core yet) | Add the tracking token to Rivet tokens |
| **Intro example copy** | No space before the link (`about<a>`) | A space before the link | Fix the example text |

Already matching: 8px between images (`--rvt-spacing-xs`), 2:1, 1:1 and 1:2 image shapes with `object-fit: cover`, 16px above the caption (`--rvt-spacing-sm`), the 54px Desktop intro size (`--rvt-size-36-54`), the link hover color `#6d0808` (`--rvt-color-brand-dark`), the 2px focus ring color, Single at the photo's own shape, and the theme colors (Light `#900` intro and links; Dark and Crimson white intro and caption with `#faf6ef` links).

## CMS suggestions

Suggestions for how this component's fields could work in the WCMS (Cascade CMS), top to bottom. Fields marked ↳ only appear after the choice above them is turned on.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge">Yes</span> | | Only with a teaser. Without one, it follows the page theme |
| Show teaser? | Checkbox | | A statement with a link above the photos, for landing-like pages |
| ↳ Theme | Dropdown: Light, Crimson | <span class="rvt-badge">Required</span> | Section background. Suggested: Light |
| ↳ Teaser | Rich text: bold, italic, link | <span class="rvt-badge">Required</span> | About 45 words: one or two sentences ending with a link, like "Explore student life" |
| Layout | Dropdown: Landscape, Portrait, Single | <span class="rvt-badge">Required</span> | Pick the one that fits the main photo. Suggested: Landscape |
| ↳ Position | Radio: Start, End | <span class="rvt-badge">Required</span> | Landscape and Portrait. Where the main photo sits. End varies the rhythm |
| ↳ Photos, exactly 3 | Repeatable group: Image (file chooser), Alt text | <span class="rvt-badge">Required</span> | Landscape and Portrait. Main photo first. Sizes below |
| ↳ Shape | Dropdown: Square, 3:2, 2:1, 4:5 | <span class="rvt-badge">Required</span> | Single only. Pick the shape that fits the photo. Suggested: 3:2 |
| ↳ Image | File chooser | <span class="rvt-badge">Required</span> | Single only. JPG or WEBP, 1700px wide |
| ↳ Alt text | Text | <span class="rvt-badge">Required</span> | Single only. What the photo shows |
| Show caption? | Checkbox | | A photo credit or a short note on the photos as a group |
| ↳ Caption | Text | <span class="rvt-badge">Required</span> | Under 120 characters. Don't repeat the alt text |

**Layout dropdown.**

| Option | Note in the dropdown |
| --- | --- |
| Landscape | Three photos, main one wide |
| Portrait | Three photos, main one tall |
| Single | One photo |

**Photo sizes.**

| Layout | Upload size |
| --- | --- |
| Landscape | Main photo 1700 × 850px. Others 850 × 850px |
| Portrait | Main photo 850 × 1700px. Others 850 × 850px |
| Single | 1700px wide, at the shape picked |

### On layouts

| Layout | What changes |
| --- | --- |
| Index Page | Suggested: teaser on, Light, Landscape, Start, caption on |
| Details Page | Suggested: Single, no teaser. Follows the page theme |

### Set by the template (no fields)

- Breakpoint: set by the screen size
- Space around it: with a teaser, the page always gives it `layout/section-edge` above it and above the next section. Without one, normal gaps
- Photo crops: each photo fills its frame
- The fade-in animation
- The `figure` and `figcaption` markup

### Developer notes

| Field | Cascade field | Identifier |
| --- | --- | --- |
| Show teaser? | Checkbox | `showTeaser` |
| Theme | Dropdown | `theme` |
| Teaser | WYSIWYG | `teaser` |
| Layout | Dropdown | `layout` |
| Position | Radio (Start, End) | `position` |
| Photos | Group, multiple, min 3, max 3 | `images` |
| Image | File | `image` |
| Alt text | Text | `alt` |
| Shape | Dropdown | `shape` |
| Show caption? | Checkbox | `showCaption` |
| Caption | Text | `caption` |
