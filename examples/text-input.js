/* Rivet 3 Guide: Text input example (dochub page #text-input).
   Builds the example's markup (demos['text-input'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); icon, icon12 (index.html); BTN_ICON (examples/button.js).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-text-input example. Intent order follows the component: Normal, Info, Success, Warning, Danger, stacked 32px apart. Each status is its own question.
     Default shows both optional icons as a course search: the magnifying glass before the text and an x that clears it (hidden while the field is empty).
     Info and Success messages can be dismissed, as in the component. Danger is required and invalid. */
  const TEXT_INPUTS = [
    {status: 'default', type: 'search', search: true, label: 'Search courses', value: 'ENG-W 131',
      helper: 'Try a course number or a subject, like biology.'},
    {status: 'info', word: 'Info', glyph: 'info', close: true, label: 'University ID', value: '0001234567', inputmode: 'numeric',
      message: 'Find your University ID in One.IU under Profile.', helper: '10 digits, no spaces.'},
    {status: 'success', word: 'Success', glyph: 'check', close: true, label: 'Preferred first name', value: 'Alex', autocomplete: 'given-name',
      message: 'Your preferred name was saved.', helper: 'This name shows in Canvas and on class rosters.'},
    {status: 'warning', word: 'Warning', glyph: 'minus', type: 'email', label: 'Email address', value: 'alex.rivera@gmail.com', autocomplete: 'email',
      message: 'This isn’t an IU email. Use your iu.edu address to sign in.', helper: 'Use the email you check most.'},
    {status: 'danger', word: 'Error', glyph: 'exclamation', required: true, type: 'tel', label: 'Phone number', value: '812-855', autocomplete: 'tel',
      message: 'Enter a 10-digit phone number, like 812-855-4848.', helper: 'Include your area code.'}
  ];
  /* A native <input>, so typing, autofill and screen readers work for free. The status message and helper text are read with the field;
     Danger marks it required and invalid. Icons are 16px Rivet glyphs (rvt-magnifying-glass, rvt-close). */
  const textInput = (g, size) => {
    const id = `ti-${size}-${g.status}`;
    const notes = [`${id}-help`, g.message && `${id}-msg`].filter(Boolean).join(' '); // read in the order they show: helper text, then the message
    return `<div class="rvt-text-input rvt-text-input--${size}${g.message ? ' rvt-text-input--has-status' : ''}">
      <label class="rvt-text-input__label" for="${id}">${esc(g.label)}${g.required ? ' <span class="rvt-text-input__required" aria-hidden="true">*</span>' : ''}</label>
      <div class="rvt-text-input__content">
        <p class="rvt-text-input__helper" id="${id}-help">${esc(g.helper)}</p>
        ${g.message ? `<div class="rvt-alert rvt-alert--inline rvt-alert--${g.status}${g.close ? ' has-close' : ''}" id="${id}-msg" tabindex="-1">
          <span class="rvt-alert__slot" aria-hidden="true">${alertIcon(g.glyph)}</span>
          <p class="rvt-alert__message"><span class="sr-only">${esc(g.word)}: </span>${esc(g.message)}</p>
          ${g.close ? `<button class="rvt-alert__close" type="button" aria-label="Dismiss ${esc(g.word.toLowerCase())} message">${icon12('close')}</button>` : ''}
        </div>` : ''}
        <div class="rvt-text-input__field">
          ${g.search ? `<svg class="rvt-text-input__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${BTN_ICON.search}"/></svg>` : ''}
          <input class="rvt-text-input__input" id="${id}" type="${g.type || 'text'}" value="${esc(g.value)}" aria-describedby="${notes}"${g.inputmode ? ` inputmode="${g.inputmode}"` : ''}${g.autocomplete ? ` autocomplete="${g.autocomplete}"` : ''}${g.required ? ' required aria-required="true"' : ''}${g.status === 'danger' ? ' aria-invalid="true"' : ''}>
          ${g.search ? `<button class="rvt-text-input__clear" type="button" aria-label="Clear search" aria-controls="${id}">${icon('close')}</button>` : ''}
        </div>
      </div>
    </div>`;
  };

    /* rvt-text-input: Size is the dropdown (Large, Medium, Small). Each size shows every intent (Normal, Info, Success, Warning, Danger) stacked 32px apart. */
    demos['text-input'] = {
      maxWidth: 640, // Figma rvt-text-input, every frame (all sizes and statuses) is 640px wide, the form column width
      variantLabel: 'Select size', // the dropdown picks the Size
      variants: [
        {id: 'lg', label: 'Large'},
        {id: 'md', label: 'Medium'},
        {id: 'sm', label: 'Small'}
      ],
      html: size => `<div class="rvt-text-input-stack">${TEXT_INPUTS.map(g => textInput(g, size || 'lg')).join('')}</div>`,
      wire: stage => {
        stage.querySelectorAll('.rvt-alert__close').forEach(btn => btn.addEventListener('click', () => {
          const alert = btn.closest('.rvt-alert');
          const group = btn.closest('.rvt-text-input');
          const field = group.querySelector('.rvt-text-input__input');
          alert.hidden = true;
          /* The field moves up into the message's place; focus goes to the field so keyboard users keep their place. */
          group.classList.remove('rvt-text-input--has-status');
          field.setAttribute('aria-describedby', field.getAttribute('aria-describedby').split(' ').filter(x => x !== alert.id).join(' '));
          field.focus();
        }));
        /* Clicking the field's padding or icon puts the cursor in the input. */
        stage.querySelectorAll('.rvt-text-input__field').forEach(f => f.addEventListener('mousedown', e => {
          if (e.target === f || e.target.closest('.rvt-text-input__icon')) { e.preventDefault(); f.querySelector('.rvt-text-input__input').focus(); }
        }));
        /* The clear button empties the search and hands focus back to the field; it hides while the field is empty and comes back once readers type. */
        stage.querySelectorAll('.rvt-text-input__clear').forEach(btn => {
          const field = btn.closest('.rvt-text-input__field').querySelector('.rvt-text-input__input');
          const sync = () => { btn.hidden = !field.value; };
          field.addEventListener('input', sync);
          btn.addEventListener('click', () => { field.value = ''; sync(); field.focus(); });
          sync();
        });
        /* The sample search stays on the page. */
        stage.querySelectorAll('.rvt-text-input__input').forEach(f => f.addEventListener('keydown', e => { if (e.key === 'Enter') e.preventDefault(); }));
      }
    };
