/* Rivet 3 Guide: Form (internal use only) example (dochub page #form).
   Builds the example's markup (demos['form'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: textInput (examples/text-input.js); selectInput (examples/select-input.js); radioGroup (examples/radio.js); textareaEl (examples/textarea.js); checkboxGroup (examples/checkbox.js); esc (index.html); alertBlock (examples/alert.js); buttonEl (examples/button.js).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-form example: a parking permit request, built from the dochub's own field builders (text input, select, radio, checkbox, textarea),
     the Default alert and Large buttons. Header type is the dropdown (Plain, Filled). Each field gets its own id; the sticker is the
     Rivet parking-pass-iu sticker (★Rivet 3 Stickers, stickers/rivet-stickers.json). */
  const FORM_STICKER = `<g transform="matrix(3.168 0 0 3.168 -10647.9871 -666.0001)"><path d="M3368.72 215.28H3378.82V218.436H3374.88L3374.78 218.31C3374.55 218.003 3374.18 217.805 3373.77 217.805C3373.07 217.805 3372.51 218.37 3372.51 219.068C3372.51 219.765 3373.07 220.33 3373.77 220.33C3374.18 220.33 3374.55 220.133 3374.78 219.825L3374.88 219.699H3378.82V230.432H3368.72V215.28Z" class="fill"/><path d="M3373.45 226.328V222.224H3374.09V226.328H3375.35V223.171H3375.98V226.644L3375.66 226.959H3374.09V228.222H3373.45V226.959H3371.88L3371.56 226.644V223.171H3372.19V226.328H3373.45Z" class="art"/><path d="M3368.72 215.28H3378.82V218.436H3374.88L3374.78 218.31C3374.55 218.003 3374.18 217.805 3373.77 217.805C3373.07 217.805 3372.51 218.37 3372.51 219.068C3372.51 219.765 3373.07 220.33 3373.77 220.33C3374.18 220.33 3374.55 220.133 3374.78 219.825L3374.88 219.699H3378.82V230.432H3368.72V215.28ZM3378.19 215.911V217.805H3375.18C3374.84 217.418 3374.33 217.174 3373.77 217.174C3372.72 217.174 3371.88 218.022 3371.88 219.068C3371.88 220.114 3372.72 220.962 3373.77 220.962C3374.33 220.962 3374.84 220.717 3375.18 220.33H3378.19V229.8H3369.35V215.911H3378.19Z" fill-rule="evenodd" clip-rule="evenodd" class="art"/></g>`;
  const FORM = {
    title: 'Request a student parking permit',
    desc: 'For IU Bloomington students who park on campus. Have your license plate and vehicle registration ready.',
    alert: {status: 'warning', word: 'Warning', glyph: 'minus', title: 'Fall permits go on sale August 4',
      desc: 'Requests sent before then are for summer parking only.',
      list: ['Summer permits end August 15', 'Fall permits start August 16', 'Refunds take 7 to 10 business days']},
    sections: [
      {title: 'Your details', note: 'We only use these details to issue your permit and contact you about it.', required: true,
        subtitle: 'Contact information', fields: [
          f => uniqField(textInput({status: 'default', required: true, label: 'University ID', value: '', inputmode: 'numeric', helper: '10 digits, no spaces.'}, 'lg'), 'ti-lg-default', f),
          f => uniqField(textInput({status: 'default', required: true, type: 'email', label: 'IU email address', value: '', autocomplete: 'email', helper: 'We send your permit receipt here.'}, 'lg'), 'ti-lg-default', f),
          f => uniqField(selectInput({status: 'default', required: true, label: 'Where do you live?', helper: 'This sets which permits you can buy.',
            options: ['Select one', 'Residence hall', 'Off-campus housing', 'At home, commuting']}, 'lg'), 'si-lg-default', f)
        ]},
      {title: 'Your vehicle', subtitle: 'Vehicle details', fields: [
          f => uniqField(textInput({status: 'danger', word: 'Error', glyph: 'exclamation', required: true, label: 'License plate', value: 'ABC 123',
            message: 'Enter your plate without spaces, like ABC123.', helper: 'Letters and numbers only.'}, 'lg'), 'ti-lg-danger', f),
          f => uniqField(selectInput({status: 'warning', word: 'Warning', glyph: 'minus', required: true, label: 'State on your plate',
            message: 'Out-of-state plates need a copy of your registration.', helper: 'Pick the state your car is registered in.',
            options: ['Illinois', 'Indiana', 'Kentucky', 'Michigan', 'Ohio']}, 'lg'), 'si-lg-warning', f),
          f => uniqField(textInput({status: 'default', label: 'Make and model', value: '', helper: 'Like Honda Civic.'}, 'lg'), 'ti-lg-default', f)
        ]},
      {title: 'Your permit', subtitle: 'Permit choice', fields: [
          f => uniqField(radioGroup({status: 'default', required: true, label: 'Which permit do you need?', helper: 'You can switch permits once each term.',
            stacked: [['Commuter', {checked: true, desc: 'Park in any commuter lot on campus.'}], ['Residence hall', {desc: 'Park in the lot assigned to your hall.'}], ['Motorcycle']]}, 'default'), 'rd-default-default', f),
          f => uniqField(textareaEl({status: 'default', label: 'Anything we should know?', value: '', maxlength: 300,
            helper: 'Like an accessible parking need. 300 characters max.'}), 'ta-default', f),
          f => uniqField(checkboxGroup({status: 'default', required: true, label: 'Parking rules',
            stacked: [['I have read the IU Bloomington parking rules']]}, 'default'), 'cb-default-default', f)
        ]}
    ],
    primary: 'Submit request', secondary: 'Save draft'
  };
  /* The builders name ids after their status; give every field its own so labels, messages and helper text stay paired. */
  const uniqField = (html, prefix, id) => html.split(prefix).join(id);
  const formEl = header => `<form class="rvt-form${header === 'filled' ? ' rvt-form--filled' : ''}" aria-labelledby="form-title" novalidate>
      <div class="rvt-form__header">
        <span class="rvt-form__sticker" aria-hidden="true"><svg viewBox="0 0 80 80" focusable="false">${FORM_STICKER}</svg></span>
        <div class="rvt-form__titles">
          <h3 class="rvt-form__title" id="form-title">${esc(FORM.title)}</h3>
          <p class="rvt-form__desc">${esc(FORM.desc)}</p>
        </div>
      </div>
      <div class="rvt-form__body">
        ${alertBlock(FORM.alert, false)}
        <div class="rvt-form__sections">${FORM.sections.map((sec, i) => `
          <fieldset class="rvt-form__section">
            <legend class="rvt-form__legend"><h4 class="rvt-form__section-title">${esc(sec.title)}</h4></legend>
            ${sec.note ? `<p class="rvt-form__note">${esc(sec.note)}</p>` : ''}
            ${sec.required ? '<p class="rvt-form__required-note"><span class="rvt-form__required-mark" aria-hidden="true">*</span> Indicates a required field.</p>' : ''}
            <div class="rvt-form__subsection">
              ${sec.subtitle ? `<h5 class="rvt-form__subsection-title">${esc(sec.subtitle)}</h5>` : ''}
              <div class="rvt-form__fields">${sec.fields.map((fn, j) => fn(`form-s${i + 1}-f${j + 1}`)).join('')}</div>
            </div>
          </fieldset>`).join('')}
        </div>
        <div class="rvt-form__actions">${buttonEl('strong', 'lg', {label: FORM.primary})}${buttonEl('normal', 'lg', {label: FORM.secondary})}</div>
      </div>
    </form>`;

    /* rvt-form: Header type is the dropdown (Plain, Filled), in Figma order. The fields are real controls; the form never sends. */
    demos.form = {
      maxWidth: 768, // Figma _rvt-form, Breakpoint=Desktop frame width (fields fill its 640px column)
      variantLabel: 'Select type', // the dropdown picks the Header type
      variants: [
        {id: 'plain', label: 'Plain'},
        {id: 'filled', label: 'Filled'}
      ],
      html: header => formEl(header === 'filled' ? 'filled' : 'plain'),
      wire: stage => stage.querySelectorAll('form.rvt-form').forEach(f => f.addEventListener('submit', e => e.preventDefault()))
    };
