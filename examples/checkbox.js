/* Rivet 3 Guide: Checkbox example (dochub page #checkbox).
   Builds the example's markup (demos['checkbox'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); icon12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-checkbox example. Intent order follows the component: Normal, Info, Success, Warning, Danger, stacked 32px apart. Each status is its own question;
     `stacked` and `inline` hold the options for each Type. o = [label, {checked, disabled, desc}]. */
  const CHECKBOXES = [
    {status: 'default', label: 'Which programs interest you?', helper: 'Pick all that apply.',
      stacked: [['Nursing', {checked: true}], ['Public health'], ['Informatics', {desc: 'Covers data science, cybersecurity and design.'}], ['Music', {disabled: true, desc: 'Fall auditions are full. Spring opens in October.'}]],
      inline: [['Nursing', {checked: true}], ['Public health'], ['Informatics'], ['Music', {disabled: true}]]},
    {status: 'info', word: 'Info', glyph: 'info', label: 'What should we email you about?', message: 'You can change these any time in your profile.',
      stacked: [['Account and billing notices', {checked: true, disabled: true, desc: 'Every student gets these.'}], ['Application updates', {checked: true}], ['Campus events'], ['Scholarship deadlines']],
      inline: [['Billing', {checked: true, disabled: true}], ['Application', {checked: true}], ['Events'], ['Scholarships']]},
    {status: 'success', word: 'Success', glyph: 'check', label: 'Which visit days work for you?', message: 'Your visit days were saved.',
      stacked: [['Friday, October 9', {checked: true}], ['Saturday, October 10', {checked: true}], ['Friday, October 23', {desc: 'Includes a tour of the residence halls.'}], ['Saturday, October 24']],
      inline: [['October 9', {checked: true}], ['October 10', {checked: true}], ['October 23'], ['October 24']]},
    {status: 'warning', word: 'Warning', glyph: 'minus', label: 'Which residence halls interest you?', message: 'Briscoe fills early. Add a second choice.',
      stacked: [['Briscoe', {checked: true}], ['Forest'], ['McNutt', {desc: 'Closest to the Kelley School of Business.'}], ['Teter']],
      inline: [['Briscoe', {checked: true}], ['Forest'], ['McNutt'], ['Teter']]},
    {status: 'danger', word: 'Error', glyph: 'exclamation', required: true, label: 'Which terms are you applying for?', helper: 'You can apply for more than one term.', message: 'Pick at least one term to continue.',
      stacked: [['Fall'], ['Spring'], ['Summer', {desc: 'Summer classes start in May or June.'}], ['Winter']],
      inline: [['Fall'], ['Spring'], ['Summer'], ['Winter']]}
  ];
  const checkboxGroup = (g, type) => {
    const id = `cb-${type}-${g.status}`;
    const notes = [g.helper && `${id}-help`, g.message && `${id}-msg`].filter(Boolean).join(' '); // read in the order they show: helper text, then the message
    return `<div class="rvt-checkbox rvt-checkbox--${type}${g.message ? ' rvt-checkbox--has-status' : ''}" role="group" aria-labelledby="${id}-label"${notes ? ` aria-describedby="${notes}"` : ''}>
      <p class="rvt-checkbox__legend" id="${id}-label">${esc(g.label)}${g.required ? ' <span class="rvt-checkbox__required" aria-hidden="true">*</span><span class="sr-only"> (required)</span>' : ''}</p>
      <div class="rvt-checkbox__content">
        ${g.helper ? `<p class="rvt-checkbox__helper" id="${id}-help">${esc(g.helper)}</p>` : ''}
        ${g.message ? `<div class="rvt-alert rvt-alert--inline rvt-alert--${g.status}" id="${id}-msg">
          <span class="rvt-alert__slot" aria-hidden="true">${alertIcon(g.glyph)}</span>
          <p class="rvt-alert__message"><span class="sr-only">${esc(g.word)}: </span>${esc(g.message)}</p>
        </div>` : ''}
        <div class="rvt-checkbox__options">${g[type === 'inline' ? 'inline' : 'stacked'].map(([label, o = {}], i) => `
          <div class="rvt-checkbox__item">
            <label class="rvt-checkbox__option"><input class="rvt-checkbox__input" type="checkbox" name="${id}"${o.checked ? ' checked' : ''}${o.disabled ? ' disabled' : ''}${o.desc ? ` aria-describedby="${id}-desc-${i}"` : ''}><span class="rvt-checkbox__label">${esc(label)}</span></label>
            ${o.desc ? `<p class="rvt-checkbox__desc" id="${id}-desc-${i}">${esc(o.desc)}</p>` : ''}
          </div>`).join('')}
        </div>
      </div>
    </div>`;
  };

    /* rvt-checkbox: Type is the dropdown (Default, Inline). The stage shows every Intent (Normal, Info, Success, Warning, Danger) stacked 32px apart for the chosen type.
       Every form control fills its container; the layout's form column sets the width, up to 640px (every rvt-checkbox frame is 640 wide, 2026-12-01). Native checkboxes: Tab to move, Space to check. */
    demos.checkbox = {
      maxWidth: 640, // Figma rvt-checkbox, every frame (Default and Inline) is 640px wide, the form column width
      variantLabel: 'Select type', // the dropdown picks the Type
      variants: [
        {id: 'default', label: 'Default'},
        {id: 'inline', label: 'Inline'}
      ],
      html: type => `<div class="rvt-checkbox-stack">${CHECKBOXES.map(g => checkboxGroup(g, type === 'inline' ? 'inline' : 'default')).join('')}</div>`
    };
