/* Rivet 3 Guide: Select input example (dochub page #select-input).
   Builds the example's markup (demos['select-input'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); icon, icon12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-select-input example. Intent order follows the component: Normal, Info, Success, Warning, Danger, stacked 32px apart. Each status is its own question;
     the first option is what the field shows. Info and Success messages can be dismissed, as in the component. Danger is required and starts on its neutral first option. */
  const SELECTS = [
    {status: 'default', label: 'Which campus will you attend?', helper: 'Choose the campus you plan to attend.',
      options: ['Select a campus', 'Bloomington', 'Indianapolis', 'Columbus', 'Fort Wayne', 'South Bend']},
    {status: 'info', word: 'Info', glyph: 'info', close: true, label: 'Which term will you start?', message: 'Not sure yet? Your admissions counselor can help.',
      helper: 'You can change this until May 1.', options: ['Fall 2027', 'Spring 2028', 'Summer 2028']},
    {status: 'success', word: 'Success', glyph: 'check', close: true, label: 'Which orientation session will you attend?', message: 'Your orientation session was saved.',
      helper: 'Sessions run from 9 a.m. to 4 p.m.', options: ['Friday, June 11', 'Friday, June 18', 'Friday, June 25', 'Friday, July 9']},
    {status: 'warning', word: 'Warning', glyph: 'minus', label: 'Which section of ENG-W 131 do you want?', message: 'This section is almost full. Pick a backup too.',
      helper: 'Sections fill in the order students register.', options: ['Section 4021, Mon and Wed 9 a.m.', 'Section 4022, Tue and Thu 11 a.m.', 'Section 4023, online']},
    {status: 'danger', word: 'Error', glyph: 'exclamation', required: true, label: 'What state do you live in?', message: 'Choose your state to continue.',
      helper: 'We use this to check in-state tuition.', options: ['Select a state', 'Illinois', 'Indiana', 'Kentucky', 'Michigan', 'Ohio']}
  ];
  /* A native <select>, so the list opens and picks with the keyboard and screen readers hear the label, choice and message for free.
     The status message and helper text are read with the field; Danger marks it required and invalid. */
  const selectInput = (g, size) => {
    const id = `si-${size}-${g.status}`;
    const notes = [`${id}-help`, g.message && `${id}-msg`].filter(Boolean).join(' '); // read in the order they show: helper text, then the message
    return `<div class="rvt-select-input rvt-select-input--${size}${g.message ? ' rvt-select-input--has-status' : ''}">
      <label class="rvt-select-input__label" for="${id}">${esc(g.label)}${g.required ? ' <span class="rvt-select-input__required" aria-hidden="true">*</span>' : ''}</label>
      <div class="rvt-select-input__content">
        <p class="rvt-select-input__helper" id="${id}-help">${esc(g.helper)}</p>
        ${g.message ? `<div class="rvt-alert rvt-alert--inline rvt-alert--${g.status}${g.close ? ' has-close' : ''}" id="${id}-msg" tabindex="-1">
          <span class="rvt-alert__slot" aria-hidden="true">${alertIcon(g.glyph)}</span>
          <p class="rvt-alert__message"><span class="sr-only">${esc(g.word)}: </span>${esc(g.message)}</p>
          ${g.close ? `<button class="rvt-alert__close" type="button" aria-label="Dismiss ${esc(g.word.toLowerCase())} message">${icon12('close')}</button>` : ''}
        </div>` : ''}
        <span class="rvt-select"><select class="rvt-select__input" id="${id}" aria-describedby="${notes}"${g.required ? ' required aria-required="true"' : ''}${g.status === 'danger' ? ' aria-invalid="true"' : ''}>${g.options.map(o => `<option>${esc(o)}</option>`).join('')}</select><span class="rvt-select__icon" aria-hidden="true">${icon('chevronDown')}</span></span>
      </div>
    </div>`;
  };

    /* rvt-select-input: Size is the dropdown (Large, Medium, Small). Each size shows every intent (Normal, Info, Success, Warning, Danger) stacked 32px apart. */
    demos['select-input'] = {
      maxWidth: 640, // Figma rvt-select-input, every frame (all sizes and statuses) is 640px wide, the form column width
      variantLabel: 'Select size', // the dropdown picks the Size
      variants: [
        {id: 'lg', label: 'Large'},
        {id: 'md', label: 'Medium'},
        {id: 'sm', label: 'Small'}
      ],
      html: size => `<div class="rvt-select-input-stack">${SELECTS.map(g => selectInput(g, size || 'lg')).join('')}</div>`,
      wire: stage => {
        stage.querySelectorAll('.rvt-alert__close').forEach(btn => btn.addEventListener('click', () => {
          const alert = btn.closest('.rvt-alert');
          const group = btn.closest('.rvt-select-input');
          const field = group.querySelector('.rvt-select__input');
          alert.hidden = true;
          /* The field moves up into the message's place; focus goes to the field so keyboard users keep their place. */
          group.classList.remove('rvt-select-input--has-status');
          field.setAttribute('aria-describedby', field.getAttribute('aria-describedby').split(' ').filter(x => x !== alert.id).join(' '));
          field.focus();
        }));
      }
    };
