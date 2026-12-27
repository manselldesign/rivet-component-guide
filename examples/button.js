/* Rivet 3 Guide: Button example (dochub page #button).
   Builds the example's markup (demos['button'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: P (index.html); esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-button example: one row per size, largest first. Leading icon = rvt-magnifying-glass, trailing = rvt-chevron-down (opens a menu), icon only = rvt-plus. */
  const BTN_ICON = {
    search: 'M7 2a5 5 0 1 0 0 10A5 5 0 0 0 7 2ZM0 7a7 7 0 1 1 12.606 4.192l3.101 3.1-1.414 1.415-3.1-3.1A7 7 0 0 1 0 7Z', // rvt-magnifying-glass
    plus: 'M7 7V.5h2V7h6.5v2H9v6.5H7V9H.5V7H7Z' // rvt-plus
  };
  const BTN_ICON12 = {
    search: 'M8.796 5.417a3.38 3.38 0 1 0-6.76 0 3.38 3.38 0 0 0 6.76 0m2 0a5.36 5.36 0 0 1-.936 3.03l2.103 2.102-1.414 1.414L8.446 9.86a5.38 5.38 0 1 1 2.35-4.443', // rvt-magnifying-glass-12
    chevronDown: 'M11.52 4.426 6 9.096.48 4.427l1.29-1.528L6 6.477l4.23-3.579z', // rvt-chevron-down-12
    plus: 'M7 1v4h4v2H7v4H5V7H1V5h4V1z' // rvt-plus-12
  };
  const buttonEl = (style, size, {label, lead, trail, iconOnly, disabled}) => {
    const small = size === 'sm' || size === 'xs';
    /* Icon-only Small keeps the 16px glyph; every other Small and Extra-small icon is 12px. */
    const glyph = name => (small && !(iconOnly && size === 'sm'))
      ? `<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${BTN_ICON12[name]}"/></svg>`
      : `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${name === 'chevronDown' ? P.chevronDown : BTN_ICON[name]}"/></svg>`;
    const cls = `rvt-button rvt-button--${style} rvt-button--${size}${iconOnly ? ' rvt-button--icon-only' : ''}`;
    const attrs = `${iconOnly ? ` aria-label="${esc(label)}"` : ''}${trail ? ' aria-haspopup="menu" aria-expanded="false"' : ''}${disabled ? ' disabled' : ''}`;
    const inner = iconOnly ? glyph(lead) : `${lead ? glyph(lead) : ''}<span>${esc(label)}</span>${trail ? glyph(trail) : ''}`;
    return `<button class="${cls}" type="button"${attrs}>${inner}</button>`;
  };
  /* tag: the small label above each button, naming what it shows. */
  const BUTTON_ROW = [
    {tag: 'Default', label: 'Submit application'},
    {tag: 'Leading icon', label: 'Search programs', lead: 'search'},
    {tag: 'Trailing icon', label: 'More actions', trail: 'chevronDown'},
    {tag: 'Icon', label: 'Add to schedule', lead: 'plus', iconOnly: true},
    {tag: 'Disabled', label: 'Save & continue', disabled: true}
  ];

    /* rvt-button: Size is the variant (Large, Medium, Small, Extra-small, largest first) and the Tone radio picks Strong, Normal or Subtle.
       The stage shows one row of five labelled buttons. Buttons hug their labels and the component has no Breakpoint=Desktop frame,
       so each size is capped at its own row width (measured, rounded up to the next 10px); the row wraps on narrow screens. */
    demos.button = {
      maxWidth: 830, // Extra-large row (822px measured)
      variantLabel: 'Select size', // the dropdown picks the size, so it says so (default label is "Select type")
      variants: [
        {id: 'lg', label: 'Large'},
        {id: 'md', label: 'Medium', maxWidth: 820}, // 814px measured
        {id: 'sm', label: 'Small', maxWidth: 710}, // 703px measured
        {id: 'xs', label: 'Extra-small', maxWidth: 660} // 655px measured
      ],
      option: {id: 'style', label: 'Tone', choices: [
        {id: 'strong', label: 'Strong'},
        {id: 'normal', label: 'Normal'},
        {id: 'subtle', label: 'Subtle'}
      ]},
      html: (size, style) => `<ul class="rvt-button-row">${BUTTON_ROW.map(b => `<li class="rvt-button-item">${buttonEl(style || 'strong', size, b)}<span class="rvt-button-item__label" aria-hidden="true">${esc(b.tag)}</span></li>`).join('')}</ul>`
    };
