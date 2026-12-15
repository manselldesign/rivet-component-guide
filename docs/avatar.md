# Avatar

## What it is
A small circle that shows who a person is: a photo, initials, or the IU trident when there's neither.

- Faculty and staff profile cards
- Bylines on news stories
- Comment or message threads in a web app
- The signed-in account menu in a web app

## When to use it
- Next to a person's name, like a faculty profile, contact card or news byline
- When a face or initials help people recognize someone quickly

## When not to use it
- Departments, schools or programs. Use an image or the IU logo instead
- As decoration or for photos of places and events. Use an image instead

## Types

### Layout
- **Image:** When you have a clear, current photo of the person
- **Initials:** When there's no photo but you know the person's name
- **No image:** When there's no photo and no name, for example a placeholder before a profile is filled in

### Size
- **32–48px:** In tight spaces like lists, comments and bylines
- **56px:** In small spots that need a little more presence than 48px
- **64–96px:** On contact and profile cards
- **128–224px:** As the main image at the top of a profile page

## Writing tips
- **Photo:** A square, recent headshot with the face centered, so the circle doesn't crop the head
- **Initials:** Up to two, first and last name ("JM")
- **Alt text:** The person's name, like "Photo of Jenn Mansell"
- **Name already beside it:** Skip the alt text, so screen readers don't say the name twice
- **Size:** The same for every person in a list

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Initials pass contrast on every background color
- **Content:** Photos of people have alt text with the person's name, unless the name is already next to it
- **Developer:** Decorative avatars next to a name are hidden from screen readers (empty alt)

---

## Developer spec checklist

### All sizes

| Element | Spec |
| --- | --- |
| Shape | Circle, `border-radius/full` |
| Background (all layouts) | `background/brand-container` |
| Image | Image fill, covers the full circle |
| Initials text color | `color/brand/main` |
| No image trident | `color/brand/main`, height is half the avatar size |
| Content alignment | Centered vertically and horizontally |

### By size

| Size | Initials style | No image trident |
| --- | --- | --- |
| 32px | `component/avatar/32` (14 / 14px) | 13 × 16px |
| 40px | `component/avatar/40` (16 / 16px) | 16 × 20px |
| 48px | `component/avatar/48` (20 / 20px) | 19 × 24px |
| 56px | `component/avatar/56` (24 / 24px) | 22 × 28px |
| 64px | `component/avatar/64` (28 / 28px) | 25 × 32px |
| 80px | `component/avatar/80` (36 / 36px) | 32 × 40px |
| 96px | `component/avatar/96` (48 / 48px) | 38 × 48px |
| 128px | `component/avatar/128` (56 / 56px) | 51 × 64px |
| 160px | `component/avatar/160` (72 / 72px) | 63 × 80px |
| 224px | `component/avatar/224` (108 / 108px) | 88 × 112px |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/avatar) differs from this spec, in the order of the component. Checked December 15, 2026, on the Image, Initials and Responsive examples, in Light, Dark and Crimson. Token names are from Rivet core (`@rivet-iu/core@3.0.0-alpha.12`, `@rivet-iu/tokens@1.0.0-alpha.2`).

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Sizes** | 6 sizes: 32, 48, 64, 96, 128, 160px | 10 sizes: 32, 40, 48, 56, 64, 80, 96, 128, 160, 224px | Add the 4 missing sizes, with their responsive versions |
| **40px size** | Missing | 40px (`--rvt-size-40`) | Add a size modifier |
| **56px size** | Missing | 56px (`--rvt-size-56`) | Add a size modifier |
| **80px size** | Missing (only the quote sets it) | 80px (`--rvt-size-80`) | Add a size modifier and point the quote to it |
| **224px size** | Missing (only the profile hero sets it, as 32px × 7) | 224px (not in Rivet core yet) | Add a size token and modifier, and point the hero to it |
| **Image** | Full width, height set to auto | Photo fills the circle and crops to it | Set the height to 100% and `object-fit: cover`, so photos that aren't square still fill the circle |
| **Initials size** | Set as 43.75% of the avatar width | A set size for each avatar size, as in the "By size" table | Use the set sizes. Three sizes are off today (below) |
| **Initials, 48px avatar** | 21px | 20px (`--rvt-size-20`) | Change the size |
| **Initials, 96px avatar** | 42px | 48px (`--rvt-size-48`) | Change the size |
| **Initials, 160px avatar** | 70px | 72px (not in Rivet core yet) | Add a 72px size token |
| **Initials, new sizes** | None | 40px: 16px (`--rvt-size-16`), 56px: 24px (`--rvt-size-24`), 80px: 36px (`--rvt-size-36`), 224px: 108px (`--rvt-size-108`) | Set these with the new size modifiers |
| **Initials width** | 112.5% (picked up from the page) | 100% (`--rvt-font-width-normal`) | Set the initials to normal width |
| **Initials type tokens** | None | `component/avatar/type-48` to `type-224` | Not in Rivet core yet. Add them, or map them to the size tokens above |
| **No image layout** | Not built | IU trident in `--rvt-color-brand-main`, half the avatar's height, centered | Build the No image layout |

Already matching: circle shape (`--rvt-border-radius-circle`), initials color (`--rvt-color-brand-main`), weight 600 (`--rvt-font-weight-bold`), line height 1, centered content, and the same colors in Light, Dark and Crimson.

## CMS suggestions

Suggestions for how this component's fields could work in the WCMS (Cascade CMS), top to bottom. Fields marked ↳ only appear after the choice above them is turned on.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | | Looks the same on every theme |
| Layout | Dropdown: Image, Initials, No image | <span class="rvt-badge">Required</span> | Photo first. Initials when there's no photo |
| ↳ Image | File chooser | <span class="rvt-badge">Required</span> | A clear, square headshot, 450 × 450px |
| ↳ Alt text | Text (one line) | | Under 60 characters, like "Photo of Jenn Mansell". Leave blank when the name is beside it |
| ↳ Initials | Text (one line) | <span class="rvt-badge">Required</span> | 2 characters at most. First and last name, like "JM" |
| Size | Dropdown: 32px, 40px, 48px, 56px, 64px, 80px, 96px, 128px, 160px, 224px | <span class="rvt-badge">Required</span> | Same size for every person in a list |

**Layout dropdown.**

| Option | Note in the dropdown |
| --- | --- |
| Image | A round photo of the person |
| Initials | Their initials, when there's no photo |
| No image | The IU trident, when there's no photo or name |

**Size dropdown.**

| Option | Note in the dropdown |
| --- | --- |
| 32px, 40px, 48px | Tight spaces like lists, comments and bylines |
| 56px | Small spots that need a little more presence |
| 64px, 80px, 96px | Contact and profile cards |
| 128px, 160px, 224px | The main image at the top of a profile page |

### On layouts

| Layout | What changes |
| --- | --- |
| All layouts | Not added on its own. It comes inside the contact card, profile card, quote and profile hero, which set its size. Editors only add the photo or initials there |

### Set by the template (no fields)

- Colors: the same light crimson circle and crimson initials or trident on every theme
- Photo cropping to the circle
- Desktop or mobile sizing, when the component around it changes size by screen

### Developer notes

| Field | Cascade field | Identifier |
| --- | --- | --- |
| Layout | Dropdown | `layout` |
| Image | File chooser | `image` |
| Alt text | Text, max 60 characters. Empty gives empty alt | `alt` |
| Initials | Text, max 2 characters | `initials` |
| Size | Dropdown | `size` |
