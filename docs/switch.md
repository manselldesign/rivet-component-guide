# Switch

## What it is
An on/off control for a setting that takes effect the moment someone flips it.

- Text and email alert settings
- Notification options in a student account
- Privacy choices, like a confidential directory listing
- Display settings in a web app

## When to use it
- A setting that saves right away, like "Text me when a class is canceled"
- One choice with two clear states, on and off

## When not to use it
- Answers sent with a form. Use a checkbox instead
- Picking one of several options. Use radio buttons instead
- Starting an action, like submitting a request. Use a button instead

## Types

### Size
- **Medium (40px):** Most settings lists
- **Small (32px):** Tighter lists, like a settings panel
- **X-small (24px):** Inside tables or dense rows

Sizes match buttons and form fields by height: a Medium switch lines up with a Medium text input.

### Intent
- **Normal:** On turns the track green. Use it for most settings
- **Danger:** On turns the track red. Use it when turning a setting on has serious effects, like making a student record confidential

### States
- **On and off:** Start on the setting's real current state
- **Hover:** The track turns a shade darker under the pointer
- **Disabled:** Only when the setting can't change, and say why in the helper text, like "IU Notify alerts are required"

## Optional parts
- **Label:** The setting's name, above the switch. Keep it on. Hide it only when a table column or nearby heading already names the setting, and give the switch an `aria-label`
- **Helper text:** Only when readers need more, like what turning it on does or why it can't change

## Writing tips
- **Label:** Name the setting, not the action, like "Email me financial aid updates"
- **On and Off:** The switch shows these words. Don't repeat them in the label
- **Helper text:** One short line, like "Texts go to the mobile number in One.IU"
- **Danger:** Explain the effect in the helper text before someone turns it on

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Track, knob and words pass contrast in Light, Dark and Crimson
- **Design:** On and off differ by position, icon and word, not color alone
- **Content:** Each switch has a visible label that names the setting
- **Developer:** Use a button with `role="switch"` and `aria-checked`, named by its visible label (`<label for>`), with helper text tied by `aria-describedby`
- **Developer:** Space and Enter flip the switch, and the change saves without a separate button
- **Developer:** Screen readers announce the new state after each change

---

## Developer spec checklist

**Width:** the label and helper text fill the form column, up to 640px. The track keeps its size. See [Form fields](#form-fields) in Foundations.

Read-only: none. Show a value that can't be changed as text, not in a field, and don't use `readonly`. See [Form fields](#form-fields) in Foundations.

Long text: the label and helper text wrap onto more lines and are never cut off. On and Off are fixed words, so the track never changes size.

**Shared rules**

- **Label:** above the switch, `text/strong`. Clicking it flips the switch
- **Helper text:** optional, under the label, `body/xs/regular` (14 / 20px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`, `spacing/4` (4px) above the track
- **Shape:** square track and knob, no radius, no border
- **Outline:** 1px white outline outside every switch (`border/outline-fixed`, same as Badge), so it stands out on dark and crimson backgrounds
- **Knob and word:** the knob sits on the Off side (left) or the On side (right). The On/Off word is centered in the space beside it
- **Motion:** the knob slides 150ms ease-out. No motion with reduced motion
- **Mobile:** same values as Desktop

| State | Track | Knob | Icon | On/Off word |
| --- | --- | --- | --- | --- |
| **Off** | `text/strong` | `background/default` | Close, `icon-color/strong` | `background/strong` |
| **On** | `background/success-strong` | `component/switch/knob-on` (white on Light; cream on Dark and Crimson, same as the Strong button) | Check, `background/success-strong` | `component/switch/label-text-on` |
| **Danger on** | `background/danger-strong` | Same as On | Check, `background/danger-strong` | `component/switch/label-text-danger` |
| **Hover, Off** | `component/switch/track-off-hover` | Same as Off | Same as Off | Same as Off |
| **Hover, On** | `component/switch/track-on-hover` | Same as On | Check matches the track | Same as On |
| **Hover, Danger on** | `component/switch/track-danger-hover` | Same as On | Check matches the track | Same as Danger on |
| **Focus** | 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the track (`focus/ring-offset`) | No change | No change | No change |
| **Disabled** | Track at 40% opacity, with its knob, icon and word. No hover. Label and helper text stay at full strength | Same | Same | Same |

| Element | Medium | Small | X-small |
| --- | --- | --- | --- |
| Label | `heading/sm/strong` (16 / 20px, weight 700, width 110% `font/width/semi-expanded`, heading axes) | Same | Same |
| Label to helper text (or track) | `spacing/8` (8px) | `spacing/4` (4px) | `spacing/4` (4px) |
| Helper text to track | `spacing/4` (4px) | Same | Same |
| Track | 80 × 40px, height `component/button/height-medium`; `spacing/4` padding all sides (4px) | 68 × 32px, height `component/button/height-small`; `spacing/4` padding all sides (4px) | 56 × 24px, height `component/button/height-x-small`; `spacing/4` padding all sides (4px) |
| Knob | 32 × 32px | 24 × 24px | 16 × 16px |
| Icon | `size/icon/md` (16px) `rvt-close` / `rvt-check` | `size/icon/md` (16px) `rvt-close` / `rvt-check` | `size/icon/sm` (12px) `rvt-close-12` / `rvt-check-12` |
| Knob to word | `spacing/4` (4px) | Same | Same |
| On/Off word | `heading/xs/strong` (14 / 20px, weight 700, width 110% `font/width/semi-expanded`, heading axes), centered | Same | Same |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/switch) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Corner radius** | Pill (fully rounded track and knob) | Square, no radius | Remove the radius from the track and knob |
| **Sizes** | Default and "Medium" examples both 78x40; Small 53x24 | Medium 80 × 40 (32px knob), Small 68 × 32 (24px knob), X-small 56 × 24 (16px knob); 4px padding (`spacing/4`) at every size | Fix Medium (renders as Large); set widths 80/68/56 |
| **On/Off label** | 16/24 350 (14/20 at the smallest size) | `heading/xs/strong` 14/20, 700, at every size | 14/20 at every size, bolder |
| **Knob icon** | 16px in every size, even the 24px-tall switch (18px knob) | Close (off) / check (on): 16px at Medium and Small, 12px at X-small | Use the 12px icon at X-small |
| **On state knob** | Knob runs 4px past the track's right edge | Knob fully inside the track, 4px inset | Keep the knob 4px inside the track |
