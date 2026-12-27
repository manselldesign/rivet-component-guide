/* Rivet 3 Guide: Badge example (dochub page #badge).
   Builds the example's markup (demos['badge'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: icon12 (index.html); esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  const BADGES = [
    {status: 'default', glyph: 'star', label: 'Online'},
    {status: 'info', glyph: 'info', label: 'New'},
    {status: 'success', glyph: 'check', label: 'Open'},
    {status: 'warning', glyph: 'minus', label: 'Closing soon'},
    {status: 'danger', glyph: 'exclamation', label: 'Full'}
  ];
  const badgeEl = (b, style, iconOnly) => {
    const cls = `rvt-badge rvt-badge--${b.status}${style === 'subtle' ? ' rvt-badge--subtle' : ''}${iconOnly ? ' rvt-badge--icon-only' : ''}`;
    return iconOnly
      ? `<span class="${cls}">${icon12(b.glyph)}<span class="sr-only">${esc(b.label)}</span></span>`
      : `<span class="${cls}">${icon12(b.glyph)}${esc(b.label)}</span>`;
  };

    /* rvt-badge: Tone (Strong, Normal) is the radio. Statuses sit inline in one row, like the theme showcase: the Default layout (icon + label) row, then the Icon Only row.
       Badges hug their content, so the cap is the Figma theme showcase row width (the component has no Breakpoint=Desktop frame). */
    demos.badge = {
      maxWidth: 492, // Figma Badge page, theme-showcase "Badges" row width; the spacing/16 row (489px) still fits (no Breakpoint=Desktop frame)
      /* Tone is always a radio, never the dropdown; Badge has no other axis, so there is no dropdown. */
      option: {id: 'style', label: 'Tone', choices: [
        {id: 'strong', label: 'Strong'},
        {id: 'subtle', label: 'Normal'}
      ]},
      html: (_, style) => `<div class="rvt-badge-rows">${[false, true].map(io => `<p class="rvt-badge-row">${BADGES.map(b => badgeEl(b, style || 'strong', io)).join('')}</p>`).join('')}</div>`
    };
