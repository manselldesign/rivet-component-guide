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
