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
- **Large:** Use it in most settings lists
- **Medium:** Use it in tighter lists, like a settings panel
- **Small:** Use it inside tables or dense rows

### Status
- **Default:** On turns the track green. Use it for most settings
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

Shared rules: square track and knob, no radius, no border. Every switch has a 1px white ring outside it (`border/ring`, same as Badge), so it stands out on dark and crimson backgrounds. The knob sits on the Off side (left) or the On side (right), and the On/Off word is centered in the space beside it. Off: track `component/switch/track-off` (dark on Light, cream on Dark and Crimson, same as the Strong button), knob `background/default`, close icon `icon/strong`, word `background/strong`. On: track `background/success-strong`, knob `component/switch/knob-on` (white on Light, cream on Dark and Crimson), check icon `background/success-strong`, word `component/switch/label-text-on`. Danger on: track and check `background/danger-strong`, word `component/switch/label-text-danger`. Disabled: whole switch at 40% opacity. Focus: 2px `border/accent-strong` ring right outside the track, no offset. Hover (not disabled): the track turns one step darker. Off `component/switch/track-off-hover`, On `component/switch/track-on-hover`, Danger on `component/switch/track-danger-hover`; the On check matches the track. The knob slides 150ms ease-out; no motion with reduced motion. No separate Mobile values.

| Element | Large | Medium | Small |
| --- | --- | --- | --- |
| Track | 80 × 40px; `spacing/4` padding all sides (4px) | 68 × 32px; 3px padding all sides | 56 × 24px; 3px padding all sides |
| Knob | 32 × 32px | 26 × 26px | 18 × 18px |
| Icon | 16px `rvt-close` / `rvt-check` | 14px `rvt-close` / `rvt-check` | 12px `rvt-close-12` / `rvt-check-12` |
| Knob to word | `spacing/4` (4px) | Same | Same |
| On/Off word | `heading/2xs/strong` (12 / 16px, weight 700, width 110% `--rvt-font-width-semi-expanded`, heading axes), centered | Same | Same |
