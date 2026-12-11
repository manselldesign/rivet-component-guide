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
- **Description:** One short paragraph
- **Eyebrow:** The small label above the title. Use the section or topic, like "Admissions"
- **Links:** Say where they go. Avoid "Click here" or "Learn more"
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

Shared rules: a billboard has **either** one button **or** a list of links, never both. Pick one per billboard. The eyebrow is optional; the image, title, description and link are not. One image serves both layouts: the slot changes shape (1:1 beside the text, 3:2 above it) and the photo is cropped to fit automatically.

Breakpoint: the billboard changes on its own width, not the screen's. It has three steps: side by side at 1200px or wider, a middle step from 640 to 1199px, and stacked under 640px. The middle step and the stacked layout use the Mobile token values, even on a wide screen.

Rule: the picture is flush with the panel's edges only at 1200px and wider, where it fills the panel's full height. At every narrower step (every page with a side menu, and tablets) it sits inside the panel with a frame: when the text runs taller than the picture, the frame above the picture grows with it.

Rule: when the text gets tight, the picture gives way first. In the middle step the picture slims to 40% and the type drops to its Mobile size, so long copy still fits.

| Element | Side by side (1200px and up) | Middle step (640 to 1199px) | Stacked (under 640px) |
| --- | --- | --- | --- |
| Layout | Two columns, image and content, `spacing/responsive/xs` (32px) between | Two columns, `spacing/responsive/xs` (24px) between | Stacked, image above content |
| Columns | Image column and content split 824 : 544 (about 60 : 40) | Image column and content split 2 : 3 (the image is 40%); content never goes under 280px | Full width |
| Reversed | Image column moves to the right | Image column moves to the right | No change (stacked) |
| Background | `background/strong` | Same | Same |
| Image | At least 1:1. Flush with the panel's top, bottom and outer edge, filling the panel's height; when the text runs taller, the picture crops taller to match | 1:1, framed: `spacing/24` (24px) top, bottom and outer side, bottom-aligned; the frame above it grows when the text is taller | Full width, 3:2, framed: `spacing/20` (20px) top, left and right |
| Image crop | `object-fit: cover`, anchored at `--image-focus` (default `50% 25%`, top third centre). Authors never crop by hand; a page can move the focal point per image | Same | Same |
| Content padding | `spacing/responsive/lg` (48px) top, outer side and bottom, content bottom-aligned. No fixed height: the billboard grows to fit whichever column is taller, so the text never runs past the top edge | `spacing/responsive/xs` (24px) top, outer side and bottom, content bottom-aligned | `spacing/responsive/xs` (24px) all sides, so the text block and the links sit inside the same 24px frame |
| Eyebrow | `tag/sm/caps` (12 / 16px), `text/brand`, `spacing/8` below | Same | Same |
| Title | `display/xs/strong` (26 / 32px), `text/brand` | `display/xs/strong` (20 / 24px, the Mobile size) | `display/xs/strong` (20 / 24px) |
| Description | `body/sm/regular` (16 / 24px), `text/default`, `spacing/16` (16px) above | Same | Same |
| Single link | `rvt-link` Extra-large, `component/button/height-xl` (48px), `spacing/responsive/xs` above | Same, `spacing/responsive/xs` (24px) above | Hugs its label, left aligned, `spacing/responsive/xs` (24px) sides and below |
| Multiple links | `rvt-list-hub` Compact, `spacing/responsive/xs` above; no line below the last item and no padding under it | Same, `spacing/responsive/xs` (24px) above | `rvt-list-hub` Compact, full width, `spacing/responsive/xs` (24px) sides and below; no line below the last item |

## CMS suggestions

Suggestions for how this component's fields could work in the WCMS (Cascade CMS), top to bottom. Fields marked ↳ only appear after the choice above them is turned on.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge">Yes</span> | | Pick its theme in the Theme field below |
| Theme | Dropdown: Light, Crimson | <span class="rvt-badge">Required</span> | Background color of this section. Suggested: Crimson |
| Image | File chooser | <span class="rvt-badge">Required</span> | JPG or WEBP, 1600 × 1600px. |
| Alt text | Text (one line) | <span class="rvt-badge">Required</span> | Say what the photo shows, not the title |
| Reversed? | Checkbox | | Moves the photo to the right. Alternate sides when a page has more than one billboard |
| Eyebrow | Text (one line) | | The section or topic, 1–2 words, like "Admissions". Left blank, it's hidden |
| Title | Text (one line), 40 characters | <span class="rvt-badge">Required</span> | Short and easy to read at a glance |
| Description | Text area, 200 characters | <span class="rvt-badge">Required</span> | One to three short sentences |
| Links | Dropdown: Single, Multiple | <span class="rvt-badge">Required</span> | A button or a list, never both. Suggested: Single |
| ↳ Button label | Text (one line) | <span class="rvt-badge">Required</span> | Single only. Say what happens next, like "Get tickets" |
| ↳ Button link | Link chooser (page, file or external) | <span class="rvt-badge">Required</span> | Single only |
| ↳ Links, 2 to 5 | Repeatable group: Title (text), Link (link chooser) | <span class="rvt-badge">Required</span> | Multiple only. Titles say where each link goes, like "Financial aid" |

**Links dropdown.**

| Option | Note in the dropdown |
| --- | --- |
| Single | One button for one clear next step |
| Multiple | A short list of 2 to 5 related links |

### On layouts

| Layout | What changes |
| --- | --- |
| Index Page | Suggested theme: Crimson. No more than 3 billboards in a row |

### Set by the template (no fields)

- Side by side or stacked: set by the billboard's width (stacked under 640px; from 640 to 1199px the photo slims to 40%, is framed, and the title uses its Mobile size)
- The photo crop: square beside the text (flush with the panel at 1200px and wider, framed below that), 3:2 above it, keeping the top-middle of the photo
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
| Links | Group, multiple, min 2, max 5 | `links` |
| Title | Text | `title` |
| Link | Link | `link` |
