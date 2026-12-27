/* Rivet 3 Guide: Link example (dochub page #link).
   Builds the example's markup (demos['link'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: P, P12 (index.html); esc (index.html); CC_SOCIAL (examples/card-contact.js); FOOTER_INSTAGRAM (examples/footer.js).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-link example. The arrow is set by the link type: Internal arrow-right, In-page arrow-down, External arrow-up-right.
     Medium and Small use the 12px arrows; icon-only Medium keeps 16px. Disabled links have no href and aria-disabled="true". */
  const LINK_ARROW = {internal: 'arrowRight', 'in-page': 'arrowDown', external: 'arrowUpRight'};
  /* Sample copy per link type: the words, the icon-only link's hidden name, and extra hidden words for screen readers. */
  const LINK_TYPES = {
    internal: {label: 'Apply now', icon: 'View program details'},
    'in-page': {label: 'See deadlines', icon: 'Jump to deadlines'},
    external: {label: 'Visit the Bursar', icon: 'Bursar website', sr: ' (opens another site)'}
  };
  const LINK_SIZES = [{id: 'lg', tag: 'Large'}, {id: 'md', tag: 'Medium'}, {id: 'sm', tag: 'Small'}, {id: 'xs', tag: 'Extra-small'}];
  const linkEl = (style, size, type, {iconOnly, disabled} = {}) => {
    const t = LINK_TYPES[type], name = LINK_ARROW[type];
    const small = size === 'xs' || (size === 'sm' && !iconOnly);
    const glyph = small
      ? `<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${P12[name]}"/></svg>`
      : `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P[name]}"/></svg>`;
    const cls = `rvt-link rvt-link--${style} rvt-link--${size}${iconOnly ? ' rvt-link--icon-only' : ''}`;
    const href = disabled ? ' role="link" aria-disabled="true"' : ' href="#link"';
    const sr = t.sr ? `<span class="sr-only">${esc(t.sr)}</span>` : '';
    const inner = iconOnly ? `<span class="sr-only">${esc(t.icon)}</span>${sr}${glyph}` : `<span>${esc(t.label)}</span>${sr}${glyph}`;
    return `<a class="${cls}"${href}>${inner}</a>`;
  };
  /* One column per size plus Disabled (Large): the link with words over the icon-only link, labelled underneath. */
  const linkTypeRow = (type, style) => `<ul class="rvt-link-row">${LINK_SIZES.concat([{id: 'md', tag: 'Disabled', disabled: true}]).map(z =>
    `<li class="rvt-link-item">${linkEl(style, z.id, type, {disabled: z.disabled})}${linkEl(style, z.id, type, {iconOnly: true, disabled: z.disabled})}<span class="rvt-link-item__label" aria-hidden="true">${esc(z.tag)}</span></li>`).join('')}</ul>`;
  /* Social: Figma order. 12px platform glyphs (CC_SOCIAL, the footer's Instagram, rvt-envelope-12, rvt-link-12). */
  const LINK_SOCIAL = () => {
    const byName = Object.fromEntries(CC_SOCIAL.map(x => [x.name, x]));
    return [{name: 'Email', d: P12.envelope}, byName.Facebook, FOOTER_INSTAGRAM, byName.LinkedIn, byName.X, byName.YouTube, byName.Bluesky,
      {name: 'Link', d: 'M0 6a4 4 0 0 1 4-4h1v2H4a2 2 0 1 0 0 4h1v2H4a4 4 0 0 1-4-4m10 0a2 2 0 0 0-2-2H7V2h1a4 4 0 0 1 0 8H7V8h1a2 2 0 0 0 2-2 M4 5h4v2H4z'}];
  };
  const SOCIAL_NAME = {Email: 'Email the Office of Admissions', Facebook: 'IU on Facebook', Instagram: 'IU on Instagram', LinkedIn: 'IU on LinkedIn', X: 'IU on X', YouTube: 'IU on YouTube', Bluesky: 'IU on Bluesky', Link: 'IU news website'};
  const linkSocialRow = () => `<ul class="rvt-link-social">${LINK_SOCIAL().map(x =>
    `<li class="rvt-link-item"><a class="rvt-link rvt-link--normal rvt-link--xs rvt-link--icon-only" href="#link"><span class="sr-only">${esc(SOCIAL_NAME[x.name])}</span><svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path${x.evenodd ? ' fill-rule="evenodd" clip-rule="evenodd"' : ''} d="${x.d}"/></svg></a><span class="rvt-link-item__label" aria-hidden="true">${esc(x.name)}</span></li>`).join('')}</ul>`;

    /* rvt-link: laid out like Button. Type is the dropdown (Internal, In-page, External, Social) and the Tone radio picks Strong, Normal or Subtle.
       Link types show every size with words and as icon only, plus Disabled; Social shows the eight platforms and hides the Style radio (noOption).
       Links hug their labels and the component has no Breakpoint=Desktop frame, so each type is capped at its measured row width,
       rounded up with room for the web font; the row wraps on narrow screens. */
    demos.link = {
      maxWidth: 730, // Internal row (715px measured)
      variants: [
        {id: 'internal', label: 'Internal'},
        {id: 'in-page', label: 'In-page', maxWidth: 860}, // 843px measured
        {id: 'external', label: 'External', maxWidth: 900}, // 884px measured
        {id: 'social', label: 'Social', maxWidth: 720, noOption: true} // 703px measured
      ],
      option: {id: 'style', label: 'Tone', choices: [
        {id: 'strong', label: 'Strong'},
        {id: 'normal', label: 'Normal'},
        {id: 'subtle', label: 'Subtle'}
      ]},
      html: (type, style) => (type || 'internal') === 'social' ? linkSocialRow() : linkTypeRow(type || 'internal', style || 'strong'),
      /* Sample links stay on the page; the disabled links do nothing. */
      wire: stage => stage.querySelectorAll('.rvt-link').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
