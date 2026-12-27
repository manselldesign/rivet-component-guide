/* Rivet 3 Guide: Input group example (dochub page #input-group).
   Builds the example's markup (demos['input-group'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); BTN_ICON (examples/button.js).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-input-group sample content: site search, a course look-up, an IU email field and a website field on an admissions site.
     Each type is shown at every size, Large first. Button types have no visible label, so the text box is named by aria-label. */
  const IG_SIZES = [
    {id: 'lg', label: 'Large', btn: 'lg'},
    {id: 'md', label: 'Medium', btn: 'md'},
    {id: 'sm', label: 'Small', btn: 'sm'}
  ];
  const IG = {
    'button-append': {kind: 'button', side: 'append', icon: true, name: 'Search the admissions site', value: 'Financial aid deadlines', type: 'search', action: 'Search'},
    'button-prepend': {kind: 'button', side: 'prepend', name: 'Course number', value: 'CSCI-C 211', type: 'text', action: 'Look up'},
    'label-append': {kind: 'label', side: 'append', label: 'IU email address:', value: 'jdoe', type: 'text', fixed: '@iu.edu', auto: 'username'},
    'label-prepend': {kind: 'label', side: 'prepend', label: 'Website:', value: 'admissions.indiana.edu', type: 'text', fixed: 'https://', auto: 'url'}
  };
  const inputGroupEl = (typeId, size, i) => {
    const t = IG[typeId] || IG['button-append'];
    const id = `ig-${typeId}-${size.id}`;
    const input = `<input class="rvt-input-group__input" id="${id}" type="${t.type}" value="${esc(t.value)}"${t.kind === 'button' ? ` aria-label="${esc(t.name)}"` : ` aria-describedby="${id}-fixed"`}${t.auto ? ` autocomplete="${t.auto}"` : ''} spellcheck="false">`;
    const addon = t.kind === 'button'
      ? `<button class="rvt-button rvt-button--${size.btn} rvt-button--strong" type="submit">${esc(t.action)}</button>`
      : `<span class="rvt-input-group__addon" id="${id}-fixed">${esc(t.fixed)}</span>`;
    const icon = t.icon ? `<svg class="rvt-input-group__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${BTN_ICON.search}"/></svg>` : '';
    const value = t.icon ? `<span class="rvt-input-group__value">${icon}${input}</span>` : input;
    const field = `<div class="rvt-input-group__field">${t.side === 'prepend' ? addon + value : value + addon}</div>`;
    const cls = `rvt-input-group rvt-input-group--${t.kind} rvt-input-group--${t.side} rvt-input-group--${size.id}`;
    const group = t.kind === 'button'
      ? `<form class="${cls}" role="search" aria-label="${esc(t.name)}, ${size.label.toLowerCase()}" novalidate>${field}</form>`
      : `<div class="${cls}"><label class="rvt-input-group__label" for="${id}">${esc(t.label)}</label>${field}</div>`;
    return `<li class="rvt-input-group-item">${group}<span class="rvt-input-group-item__label" aria-hidden="true">${size.label}</span></li>`;
  };

    /* rvt-input-group: Type is the dropdown (Button, Append; Button, Prepend; Label, Append; Label, Prepend, in Figma order);
       the stage stacks every Size (Large, Medium, Small) for the chosen type, spacing/24 apart, each with a small label under it.
       The component has no Breakpoint=Desktop frame; every symbol is a fixed 640px wide, so that is the cap. */
    demos['input-group'] = {
      maxWidth: 640, // Figma rvt-input-group symbols, 640px wide at every size (no Breakpoint=Desktop frame)
      variantLabel: 'Select type',
      variants: [
        {id: 'button-append', label: 'Button, Append'},
        {id: 'button-prepend', label: 'Button, Prepend'},
        {id: 'label-append', label: 'Label, Append'},
        {id: 'label-prepend', label: 'Label, Prepend'}
      ],
      html: type => `<ul class="rvt-input-group-stack">${IG_SIZES.map((s, i) => inputGroupEl(type, s, i)).join('')}</ul>`,
      /* The sample searches stay on the page. */
      wire: stage => stage.querySelectorAll('form.rvt-input-group').forEach(f => f.addEventListener('submit', e => e.preventDefault()))
    };
