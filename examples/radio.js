/* Rivet 3 Guide: Radio example (dochub page #radio).
   Builds the example's markup (demos['radio'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); icon12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-radio-input example. Intent order follows the component: Normal, Info, Success, Warning, Danger, stacked 32px apart. Each status is its own question;
     `stacked` and `inline` hold the options for each Type. o = [label, {checked, disabled, desc}]. Info and Success messages can be dismissed, as in the component. */
  const RADIOS = [
    {status: 'default', label: 'Which campus will you attend?', helper: 'You can change your campus until May 1.',
      stacked: [['Bloomington', {checked: true}], ['Indianapolis'], ['South Bend', {desc: 'Small classes, a short walk from downtown.'}], ['Northwest', {disabled: true, desc: 'Fall applications are closed. Spring opens in August.'}]],
      inline: [['Bloomington', {checked: true}], ['Indianapolis'], ['South Bend'], ['Northwest', {disabled: true}]]},
    {status: 'info', word: 'Info', glyph: 'info', close: true, label: 'How should we contact you?', message: 'You can change this any time in your profile.',
      stacked: [['Email', {checked: true}], ['Text message'], ['Phone call', {desc: 'We call weekdays between 9 a.m. and 5 p.m. Eastern.'}], ['Mail']],
      inline: [['Email', {checked: true}], ['Text'], ['Phone'], ['Mail']]},
    {status: 'success', word: 'Success', glyph: 'check', close: true, label: 'Which orientation session will you attend?', message: 'Your orientation session was saved.',
      stacked: [['Friday, June 11', {checked: true}], ['Friday, June 18'], ['Friday, June 25', {desc: 'Includes a program for parents and families.'}], ['Friday, July 9']],
      inline: [['June 11', {checked: true}], ['June 18'], ['June 25'], ['July 9']]},
    {status: 'warning', word: 'Warning', glyph: 'minus', label: 'What will your enrollment status be?', message: 'Part-time students may get less financial aid.',
      stacked: [['Full-time', {desc: '12 or more credit hours each term.'}], ['Part-time', {checked: true}], ['Online only'], ['Not sure yet']],
      inline: [['Full-time'], ['Part-time', {checked: true}], ['Online'], ['Not sure']]},
    {status: 'danger', word: 'Error', glyph: 'exclamation', required: true, label: 'Which term are you applying for?', helper: 'Deadlines differ by term.', message: 'Pick a term to continue.',
      stacked: [['Fall 2027'], ['Spring 2028'], ['Summer 2028', {desc: 'Summer classes start in May or June.'}], ['Not sure yet']],
      inline: [['Fall'], ['Spring'], ['Summer'], ['Not sure']]}
  ];
  /* Native radios sharing one name, so arrow keys move between options and only one is picked. The radiogroup names the question;
     the status message and helper text are read with it. Danger marks the group required and invalid. */
  const radioGroup = (g, type) => {
    const id = `rd-${type}-${g.status}`;
    const notes = [g.helper && `${id}-help`, g.message && `${id}-msg`].filter(Boolean).join(' '); // read in the order they show: helper text, then the message
    return `<div class="rvt-radio-input rvt-radio-input--${type}${g.message ? ' rvt-radio-input--has-status' : ''}" role="radiogroup" aria-labelledby="${id}-label"${notes ? ` aria-describedby="${notes}"` : ''}${g.required ? ' aria-required="true"' : ''}${g.status === 'danger' ? ' aria-invalid="true"' : ''}>
      <p class="rvt-radio-input__legend" id="${id}-label">${esc(g.label)}${g.required ? ' <span class="rvt-radio-input__required" aria-hidden="true">*</span><span class="sr-only"> (required)</span>' : ''}</p>
      <div class="rvt-radio-input__content">
        ${g.helper ? `<p class="rvt-radio-input__helper" id="${id}-help">${esc(g.helper)}</p>` : ''}
        ${g.message ? `<div class="rvt-alert rvt-alert--inline rvt-alert--${g.status}${g.close ? ' has-close' : ''}" id="${id}-msg" tabindex="-1">
          <span class="rvt-alert__slot" aria-hidden="true">${alertIcon(g.glyph)}</span>
          <p class="rvt-alert__message"><span class="sr-only">${esc(g.word)}: </span>${esc(g.message)}</p>
          ${g.close ? `<button class="rvt-alert__close" type="button" aria-label="Dismiss ${esc(g.word.toLowerCase())} message">${icon12('close')}</button>` : ''}
        </div>` : ''}
        <div class="rvt-radio-input__options">${g[type === 'inline' ? 'inline' : 'stacked'].map(([label, o = {}], i) => `
          <div class="rvt-radio-input__item">
            <label class="rvt-radio-input__option"><input class="rvt-radio__input" type="radio" name="${id}" value="${i}"${o.checked ? ' checked' : ''}${o.disabled ? ' disabled' : ''}${o.desc ? ` aria-describedby="${id}-desc-${i}"` : ''}><span class="rvt-radio-input__label">${esc(label)}</span></label>
            ${o.desc ? `<p class="rvt-radio-input__desc" id="${id}-desc-${i}">${esc(o.desc)}</p>` : ''}
          </div>`).join('')}
        </div>
      </div>
    </div>`;
  };

    /* rvt-dialog: Type is the dropdown (Default, Modal). Default shows every purpose (Default, Success, Warning, Destructive, Form) stacked 32px apart.
       Modal shows one button per purpose; each opens a working modal over the dimmed page. */
    /* rvt-radio-input: Type is the dropdown (Default, Inline). Each type shows every intent (Normal, Info, Success, Warning, Danger) stacked 32px apart. */
    demos.radio = {
      maxWidth: 640, // Figma rvt-radio, every frame (Default and Inline) is 640px wide, the form column width
      variantLabel: 'Select type', // the dropdown picks the Type
      variants: [
        {id: 'default', label: 'Default'},
        {id: 'inline', label: 'Inline'}
      ],
      html: type => `<div class="rvt-radio-input-stack">${RADIOS.map(g => radioGroup(g, type === 'inline' ? 'inline' : 'default')).join('')}</div>`,
      wire: stage => {
        stage.querySelectorAll('.rvt-alert__close').forEach(btn => btn.addEventListener('click', () => {
          const alert = btn.closest('.rvt-alert');
          const group = btn.closest('.rvt-radio-input');
          alert.hidden = true;
          /* Options move up into the message's place; focus goes to the group's picked (or first) option so keyboard users keep their place. */
          group.classList.remove('rvt-radio-input--has-status');
          const notes = (group.getAttribute('aria-describedby') || '').split(' ').filter(x => x && x !== alert.id).join(' ');
          notes ? group.setAttribute('aria-describedby', notes) : group.removeAttribute('aria-describedby');
          (group.querySelector('.rvt-radio__input:checked') || group.querySelector('.rvt-radio__input:not(:disabled)')).focus();
        }));
      }
    };
