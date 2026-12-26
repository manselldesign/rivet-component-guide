# Switch

## What it is
An on/off control for a setting that takes effect the moment someone flips it.

- Text and email alert settings
- Notification options in a student account
- Privacy choices, like a confidential directory listing
- Display settings in a web app

## When to use it
- Use it for a setting that saves right away, like "Text me when a class is canceled"
- Use it for one choice with two clear states, on and off

## When not to use it
- Don't use it for answers sent with a form. Use a checkbox instead
- Don't use it to pick one of several options. Use radio buttons instead
- Don't use it to start an action, like submitting a request. Use a button instead

## Types

### Size
- **Medium (40px):** Use it in most settings lists
- **Small (32px):** Use it in tighter lists, like a settings panel
- **X-small (24px):** Use it inside tables or dense rows

Size names match buttons and form fields by height, so a Medium switch lines up with a Medium text input.

### Intent
- **Normal:** On turns the track green. Use it for most settings
- **Danger:** On turns the track red. Use it when turning a setting on has serious effects, like making a student record confidential

### States
- **On and off:** Start on the setting's real current state
- **Hover:** The track turns a shade darker under the pointer
- **Disabled:** Only when the setting can't change, and say why nearby, like "IU Notify alerts are required"

## Writing tips
- **Label:** Name the setting, not the action, like "Email me financial aid updates"
- **On and Off:** The switch shows these words. Don't repeat them in the label
- **Danger:** Explain the effect next to the switch before someone turns it on

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Track, knob and words pass contrast in Light, Dark and Crimson
- **Design:** On and off differ by position, icon and word, not color alone
- **Content:** Each switch has a visible label that names the setting
- **Developer:** Use a button with `role="switch"` and `aria-checked`, tied to its visible label
- **Developer:** Space and Enter flip the switch, and the change saves without a separate button
- **Developer:** Screen readers announce the new state after each change

---

## Developer spec checklist

Read-only: none. Show a value that can't be changed as text, not in a field, and don't use `readonly`. See [Form fields](#form-fields) in Foundations.

**Shared rules**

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
| **Disabled** | Whole switch at 40% opacity. No hover | Same | Same | Same |

| Element | Medium | Small | X-small |
| --- | --- | --- | --- |
| Track | 80 × 40px, height `component/button/height-medium`; `spacing/4` padding all sides (4px) | 68 × 32px, height `component/button/height-small`; `spacing/4` padding all sides (4px) | 56 × 24px, height `component/button/height-x-small`; `spacing/4` padding all sides (4px) |
| Knob | 32 × 32px | 24 × 24px | 16 × 16px |
| Icon | 16px `rvt-close` / `rvt-check` | 16px `rvt-close` / `rvt-check` | 12px `rvt-close-12` / `rvt-check-12` |
| Knob to word | `spacing/4` (4px) | Same | Same |
| On/Off word | `heading/2xs/strong` (12 / 16px, weight 700, width 110% `font/width/semi-expanded`, heading axes), centered | Same | Same |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/switch) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Corner radius** | Pill (fully rounded track and knob) | Square, no radius | Remove the radius from the track and knob |
| **Sizes** | Default and "Medium" examples both 78x40; Small 53x24 | Medium 80 × 40 (32px knob), Small 68 × 32 (24px knob), X-small 56 × 24 (16px knob); 4px padding (`spacing/4`) at every size | Fix Medium (renders as Large); set widths 80/68/56 |
| **On/Off label** | 16/24 350 (14/20 at the smallest size) | `heading/2xs/strong` 12/16, 700, at every size | Smaller, bolder label |
| **Knob icon** | 16px in every size, even the 24px-tall switch (18px knob) | Close (off) / check (on): 16px at Medium and Small, 12px at X-small | Use the 12px icon at X-small |
| **On state knob** | Knob runs 4px past the track's right edge | Knob fully inside the track, 4px inset | Keep the knob 4px inside the track |
