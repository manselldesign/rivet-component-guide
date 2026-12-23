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

Shared rules: square track and knob, no radius, no border. Every switch has a 1px white outline outside it (`border/outline-fixed`, same as Badge), so it stands out on dark and crimson backgrounds. The knob sits on the Off side (left) or the On side (right), and the On/Off word is centered in the space beside it. Off: track `text/strong`, knob `background/default`, close icon `icon-color/strong`, word `background/strong`. On: track `background/success-strong`, knob `component/switch/knob-on` (white on Light, cream on Dark and Crimson, same cream as the Strong button), check icon `background/success-strong`, word `component/switch/label-text-on`. Danger on: track and check `background/danger-strong`, word `component/switch/label-text-danger`. Disabled: whole switch at 40% opacity. Focus: 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the track (`focus/ring-offset`). Hover (not disabled): the track turns one step darker. Off `component/switch/track-off-hover`, On `component/switch/track-on-hover`, Danger on `component/switch/track-danger-hover`; the On check matches the track. The knob slides 150ms ease-out; no motion with reduced motion. No separate Mobile values.

| Element | Medium | Small | X-small |
| --- | --- | --- | --- |
| Track | 80 × 40px, height `component/button/height-medium`; `spacing/4` padding all sides (4px) | 68 × 32px, height `component/button/height-small`; `spacing/4` padding all sides (4px) | 56 × 24px, height `component/button/height-x-small`; `spacing/4` padding all sides (4px) |
| Knob | 32 × 32px | 24 × 24px | 16 × 16px |
| Icon | 16px `rvt-close` / `rvt-check` | 16px `rvt-close` / `rvt-check` | 12px `rvt-close-12` / `rvt-check-12` |
| Knob to word | `spacing/4` (4px) | Same | Same |
| On/Off word | `heading/2xs/strong` (12 / 16px, weight 700, width 110% `font/width/semi-expanded`, heading axes), centered | Same | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/switch) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Corner radius** | Pill (fully rounded track and knob) | Square, no radius | Remove the radius from the track and knob |
| **Sizes** | Default and "Medium" examples both 78x40; Small 53x24 | Medium 80 × 40 (32px knob), Small 68 × 32 (24px knob), X-small 56 × 24 (16px knob); 4px padding (`spacing/4`) at every size | Fix Medium (renders as Large); set widths 80/68/56 |
| **On/Off label** | 16/24 350 (14/20 at the smallest size) | `heading/2xs/strong` 12/16, 700, at every size | Smaller, bolder label |
| **Knob icon** | 16px in every size, even the 24px-tall switch (18px knob) | Close (off) / check (on): 16px at Medium and Small, 12px at X-small | Use the 12px icon at X-small |
| **On state knob** | Knob runs 4px past the track's right edge | Knob fully inside the track, 4px inset | Keep the knob 4px inside the track |
