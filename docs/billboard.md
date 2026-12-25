# Billboard

## What it is
A large block that pairs a big image with a short title, a sentence or two and links, to spotlight one section of the site.

- Spotlight a featured program on a school home page
- Promote an admissions deadline or campus visit
- Break up a long landing page with a strong image
- Lead readers to a major campaign or initiative

## When to use it
- Spotlight one key destination, like an admissions deadline or a featured program
- Break up a long page with a strong visual moment
- When you have a good image that supports the message

## When not to use it
- Routine news or event lists. Use a card or list instead
- More than 3 billboards in a row. They compete and lose impact
- Without a meaningful image

## Types

### Links
- **Single:** When there's one clear next step, like "Apply now"
- **Multiple:** When there are a few related pages, like "Tuition", "Financial aid" and "Scholarships"

### Order
- Image on the left, text on the right
- Image on the right. Alternate this to vary rhythm when a page has more than one billboard

### The image
- **Upload:** One landscape photo. No cropping needed
- **Wide layouts:** Shows as a square beside the text
- **Narrow layouts:** Shows as a 3:2 banner above the text, the same shape as the feature card
- **Crop:** Automatic. It keeps the top-middle of the photo, where faces usually are
- **Best photos:** Subject near the top-middle with a little room around it
- **Avoid:** Subjects at the far left or right, and text or logos near the edges. They get trimmed in the square

## Writing tips
- **Title:** Under 40 characters
- **Description:** About 200 characters, 2 or 3 short sentences. Longer copy towers over the picture beside a side menu
- **Eyebrow:** The small label above the title. Use the section or topic, like "Admissions"
- **Links:** 4 at most. Say where they go. Avoid "Click here" or "Learn more"
- **Alt text:** Describe the image, not the title

### Examples

<div class="ex">
<figure class="ex-item">
<img src="img/billboard-bad-v2.jpg" alt="Billboard with the eyebrow Get IU football tickets, a four-line title about the excitement and tradition of Hoosier football, a 16-line description paragraph, and a long button that reads Learn more about tickets and game day.">
<h3>Why this doesn't work</h3>
<ul class="checklist x">
<li>The eyebrow should be the department or program name</li>
<li>The title is twice as long as it should be</li>
<li>The description is a wall of text most people will skip</li>
<li>The button label is long and doesn't stand out</li>
</ul>
</figure>
<figure class="ex-item">
<img src="img/billboard-good.jpg" alt="Billboard with the tag Athletics, the title Game day starts at Memorial Stadium, a two-sentence description saying tickets are on sale now, and a Get tickets button.">
<h3>Why this works</h3>
<ul class="checklist">
<li>The title is short and easy to read at a glance</li>
<li>The description gets to the point in two sentences</li>
<li>The tag names the topic in one word</li>
<li>The button says exactly what happens next</li>
</ul>
</figure>
</div>

## Animation

> [!warning] Developer review needed
> Can this be built without doing accessibility harm? Please confirm before building it, and flag anything that should change.
> 
> **Why animate?** A little motion brings key parts of the page to life in a simple way. It also gets ahead of stakeholder requests to "make it move" by giving them one approved pattern.

The billboard rises into place once, as it scrolls into view. Proposed until the IU accessibility review.

| Part | Behavior |
| --- | --- |
| Trigger | Starts when it is 10% of a screen from scrolling into view (`IntersectionObserver`, `rootMargin: 0px 0px 10% 0px`). Plays once and never replays on scroll |
| What moves | The whole billboard (photo, text and button) rises as one block |
| Motion | Rises from 24px below and fades in, from `translateY(24px)` and opacity 0 to its resting place, 0.6s, `cubic-bezier(.22, 1, .36, 1)`. Transform and opacity only, so nothing around it shifts |
| Order | Blocks that come into view together follow in reading order, 0.12s apart, at most 3 steps (0.36s) |
| Already on screen | Anything on screen when the page opens just shows, with no motion |
| Jumps and keyboard | After a jump (a link to a section, or find-in-page) and on keyboard focus, it shows at once with no motion |
| Reduced motion | With `prefers-reduced-motion: reduce`: nothing is hidden, and nothing moves or fades |
| Fallbacks | Without JavaScript or `IntersectionObserver`, and when printing, everything shows at once |
| Screen readers | Content is in the page from the start, so screen readers read it whether or not it has come in |

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and links pass contrast in Light, Dark and Crimson
- **Content:** The photo has alt text that describes the image, not the title
- **Content:** Link labels say where they go, without "Learn more"
- **Developer:** The title is a real heading in the page's heading order
- **Developer:** Each link is a real link with a visible focus ring

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

**Shared rules**

- **Button or links:** **either** one button **or** a list of links, never both. Pick one per billboard
- **Required parts:** the image, title, description and link. The eyebrow is optional
- **Image:** one image serves both layouts. The slot changes shape (1:1 beside the text, 3:2 above it) and the photo is cropped to fit automatically

Breakpoint: the billboard changes on its own width, not the screen's. It has three steps: wide at 1100px or wider, a middle step from 800 to 1099px (every page with a side menu, and tablets), and stacked under 800px.

Rule: the picture keeps the 824 : 544 split (about 60%) at every side-by-side width, framed inside the panel. When the text gets tight, the type gets smaller first, then the picture gives way (the text column never goes under 280px).

Rule: type is fluid. It scales smoothly with the space it has, always in whole pixels, with line heights on the 4px grid. Side by side, it follows the width of the text column (280px to 480px). Stacked, the title follows the billboard's width and body text stays 16 / 24. Browsers without CSS `round()` keep the fixed token sizes.

Rule: each list hub row stays centered between its lines at every type size (the arrow slot matches the text's line height).

| Element | Wide (1100px and up) | Middle step (800 to 1099px) | Stacked (under 800px) |
| --- | --- | --- | --- |
| Layout | Two columns, image and content, `spacing/responsive/xs` (32px) between | Same | Stacked, image above content |
| Columns | Image column and content split 824 : 544 (about 60 : 40) | Same; content never goes under 280px | Full width |
| Reversed | Image column moves to the right | Same | No change (stacked) |
| Background | `background/strong` | Same | Same |
| Image | 1:1, framed: `spacing/24` (24px) top, bottom and outer side, bottom-aligned | 1:1, framed `spacing/24`, **top-aligned**: when the text runs taller, the extra space falls below the picture | Full width, 3:2, framed: `spacing/20` (20px) top, left and right |
| Image crop | `object-fit: cover`, anchored at `--image-focus` (default top centre). Authors never crop by hand; a page can move the focal point per image | Same | Same |
| Content padding | `spacing/responsive/lg` (48px) top, outer side and bottom, content bottom-aligned. No fixed height: the billboard grows to fit whichever column is taller | `spacing/responsive/xs` (32px) top, outer side and bottom, content bottom-aligned | `spacing/responsive/xs` (24px) all sides |
| Eyebrow | `tag/sm/caps` (12 / 16px), `text/brand`, `spacing/4` below. Optional | Same | Same |
| Title | `display/sm/strong`, tracking `font/tracking/tight` (−0.5px), `text/brand`. Fluid by text column: 20 / 24 at 280px up to 29 / 36 at 480px | Same rule (about 22 to 26px) | Fluid by billboard width: 20 / 24 at 375px, about 24 / 28 at 799px |
| Description | `body/sm/regular`, `text/default`, `spacing/16` above. Fluid by text column: 14 / 20 at 280px up to 16 / 24 at 480px | Same rule (14 or 15px) | 16 / 24 |
| Single link | `rvt-link` Large, `component/button/height-large` (48px), `spacing/responsive/xs` above | Same | Hugs its label, left aligned, `spacing/responsive/xs` (24px) sides and below |
| Multiple links | `rvt-list-hub` Compact, `spacing/responsive/xs` above, items `spacing/12` above and below; no line below the last item and no padding under it. Title fluid like the description | Items `spacing/8` above and below | Items `spacing/12`, full width, `spacing/responsive/xs` (24px) sides and below |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/billboard) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Outer layout** | 24px padding all round, 24px gap (image 756, 804 tall at 1440) | No outer padding; image panel padded 24px (`spacing/24`) top/bottom/outer side, 32px gap between image and text (`spacing/responsive/xs`, 32 / 24 mobile); image 800x800; text panel padded 48px bottom + inner side (`spacing/responsive/lg` 48/36, not in Rivet core yet) | Rework padding |
| **Title size** | 29/32 at every width (700) | `display/sm/strong` 29/36 desktop, 20/24 mobile, 700, −0.5px tracking | Line height 36, scale on mobile |
| **Eyebrow tracking** | 1.44px (0.12em) | 2px (`tag/sm/caps`) | Add a 2px tracking token: affects every eyebrow missing |
| **Space above description** | 24px | 16px (`spacing/16`) | Reduce |
| **Space above links** | 32px + 12px list margin = 44px | 32px, 24 mobile (`spacing/responsive/xs`) | Remove 12px list margin |
| **List-hub row** | 16px padding all sides, 57px tall | 12px top/bottom (`spacing/12`), 0 sides, 48px tall | Tighten rows |
| **List-hub link text** | 600, 125% width, 8px icon gap, icon 16? | `action/lg/strong` 16/24 600, 110%; 12px arrow in 16px column + 4px gap (`spacing/4`); `text/strong` | Width 125%->110%, gap 8->4 |
| **Single link (button)** | 40px tall, 7/13px padding (action) | Large link: 48px tall, 0 16px padding, 8px gap | Use the Large (48px) link |
| **Mobile image** | Image inset 24px top and sides; text 24px padding | image inset 20px top/sides (`spacing/20`), text 24px padding | Inset the image 20px (`spacing/20`), not 24px |

## CMS suggestions

Suggestions for how this component's fields could work in the WCMS (Cascade CMS), top to bottom. Fields marked ↳ only appear after the choice above them is turned on.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge">Yes</span> | | Pick its theme in Theme below |
| Theme | Dropdown: Light, Crimson | <span class="rvt-badge">Required</span> | Section background. Suggested: Crimson |
| Image | File chooser | <span class="rvt-badge">Required</span> | JPG or WEBP, 1600 × 1600px |
| Alt text | Text (one line) | <span class="rvt-badge">Required</span> | What the photo shows, not the title |
| Reversed? | Checkbox | | Moves the photo to the right. Alternate sides when a page has several |
| Eyebrow | Text (one line) | | 1–2 words. The section or topic, like "Admissions" |
| Title | Text (one line) | <span class="rvt-badge">Required</span> | Under 40 characters. Easy to read at a glance |
| Description | Text area | <span class="rvt-badge">Required</span> | About 200 characters: 2 or 3 short sentences |
| Links | Dropdown: Single, Multiple | <span class="rvt-badge">Required</span> | A button or a list, never both. Suggested: Single |
| ↳ Button label | Text (one line) | <span class="rvt-badge">Required</span> | Single only. Say what happens next, like "Get tickets" |
| ↳ Button link | Link chooser (page, file or external) | <span class="rvt-badge">Required</span> | Single only |
| ↳ Links, 2 or more | Repeatable group: Title (text), Link (link chooser) | <span class="rvt-badge">Required</span> | Multiple only. 4 at most. Each title says where it goes, like "Financial aid" |

**Links dropdown.**

| Option | Note in the dropdown |
| --- | --- |
| Single | One button for one clear next step |
| Multiple | A short list of related links, 4 at most |

### On layouts

| Layout | What changes |
| --- | --- |
| Index Page | Suggested theme: Crimson. No more than 3 billboards in a row |

### Set by the template (no fields)

- Side by side or stacked: set by the billboard's width (stacked under 800px; from 800 to 1099px the photo is top-aligned and list items tighten)
- Type sizes: fluid, set by the space the text has
- The photo crop: square and framed beside the text, 3:2 above it, keeping the top-middle of the photo
- Link styles: Single is an extra-large button, Multiple is a compact list with arrows
- Hover and focus
- Spacing

### Developer notes

| Field | Cascade field | Identifier |
| --- | --- | --- |
| Theme | Dropdown | `theme` |
| Image | File | `image` |
| Alt text | Text | `alt` |
| Reversed? | Checkbox | `reversed` |
| Eyebrow | Text. Empty hides the eyebrow (`hasEyebrow` off) | `eyebrow` |
| Title | Text, max 40 characters | `title` |
| Description | Text area, max 200 characters, required | `description` |
| Links | Dropdown (Single, Multiple) | `linkType` |
| Button label | Text | `buttonLabel` |
| Button link | Link | `buttonLink` |
| Links | Group, multiple, min 2 (no hard max; 4 suggested in the help text) | `links` |
| Title | Text | `title` |
| Link | Link | `link` |
