/* Rivet 3 Guide: Switch example (dochub page #switch).
   Builds the example's markup (demos['switch'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: P, P12 (index.html); esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-switch example data. Each switch has a visible label above it (<label for>); helper text explains a Danger switch or says why one is disabled. */
  const SWITCHES = [
    {title: 'Normal', status: 'default', items: [
      {on: false, label: 'Text me when a class is canceled', helper: 'Texts go to the mobile number in One.IU.'},
      {on: true, label: 'Email me financial aid updates'},
      {on: false, disabled: true, label: 'Share my schedule with my advisor', helper: 'Available once you have an assigned advisor.'},
      {on: true, disabled: true, label: 'IU Notify emergency alerts', helper: 'IU Notify alerts are required.'}
    ]},
    {title: 'Danger', status: 'danger', items: [
      {on: false, label: 'Make my directory listing confidential', helper: 'Hides your name, email and phone in the IU directory.'},
      {on: true, label: 'Cancel my spring meal plan', helper: 'Unused meal points go back to your bursar account.'},
      {on: false, disabled: true, label: 'Withdraw my housing application', helper: 'The withdrawal deadline has passed.'},
      {on: true, disabled: true, label: 'Close my IU email account', helper: 'Only UITS can reopen a closed account.'}
    ]}
  ];
  const switchEl = (s, size, status, id) => {
    const mark = n => size === 'sm'
      ? `<svg class="rvt-switch__${n}" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${P12[n]}"/></svg>`
      : `<svg class="rvt-switch__${n}" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P[n]}"/></svg>`;
    return `<button type="button" class="rvt-switch${size === 'md' ? '' : ` rvt-switch--${size}`}${status === 'danger' ? ' rvt-switch--danger' : ''}" id="${id}" role="switch" aria-checked="${s.on}"${s.helper ? ` aria-describedby="${id}-help"` : ''}${s.disabled ? ' disabled' : ''}><span class="rvt-switch__knob">${mark('close')}${mark('check')}</span><span class="rvt-switch__text" aria-hidden="true"><span class="rvt-switch__on">On</span><span class="rvt-switch__off">Off</span></span></button>`;
  };
  /* One switch with its label (and helper text, if any) above the track. */
  const switchField = (s, size, status, id) => `<li class="rvt-switch-field${size === 'md' ? '' : ` rvt-switch-field--${size}`}"><label class="rvt-switch-field__label" for="${id}">${esc(s.label)}</label><div class="rvt-switch-field__content">${s.helper ? `<p class="rvt-switch-field__helper" id="${id}-help">${esc(s.helper)}</p>` : ''}${switchEl(s, size, status, id)}</div></li>`;
  /* Switch only (Has label off, no helper text): the track alone. With no visible label it is named by aria-label instead. */
  const switchBare = (s, size, status, id) => `<li class="rvt-switch-field${size === 'md' ? '' : ` rvt-switch-field--${size}`}">${switchEl({...s, helper: ''}, size, status, id).replace('role="switch"', `role="switch" aria-label="${esc(s.label)}"`)}</li>`;

    /* rvt-switch: Size is the dropdown (Medium 40px, Small 32px, X-small 24px; same names and heights as buttons and fields). Each size shows both intents
       (Normal, Danger) side by side as labeled groups (fieldset + legend), each a list of Off, On, then both disabled. Every switch has its visible label above it;
       clicking the label, clicking the switch or Space/Enter flips it (role="switch", aria-checked).
       View: With label, or Switch only (the track alone, named by aria-label), Figma's Has label off. Capped at 640px, the Figma rvt-switch frame width. */
    demos.switch = {
      maxWidth: 640, // Figma rvt-switch, every frame is 640px wide, the form column width (like rvt-text-input)
      variantLabel: 'Select size', // the dropdown picks the size
      variants: [
        {id: 'md', label: 'Medium'},
        {id: 'sm', label: 'Small'},
        {id: 'xs', label: 'X-small'}
      ],
      option: {id: 'view', label: 'View', choices: [ // With label (Has label on) or Switch only (Has label off, the track alone)
        {id: 'label', label: 'With label'},
        {id: 'only', label: 'Switch only'}
      ]},
      html: (size = 'md', view = 'label') => `<div class="rvt-switch-rows">${SWITCHES.map(g => `<fieldset class="rvt-switch-group"><legend class="rvt-switch-group__title">${esc(g.title)}</legend><ul class="rvt-switch-list">${g.items.map((s, i) => (view === 'only' ? switchBare : switchField)(s, size || 'md', g.status, `sw-${size || 'md'}-${g.status}-${i}`)).join('')}</ul></fieldset>`).join('')}</div>`,
      wire: stage => {
        stage.querySelectorAll('.rvt-switch').forEach(sw => sw.addEventListener('click', () => {
          if (sw.disabled) return;
          sw.setAttribute('aria-checked', sw.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
        }));
      }
    };
