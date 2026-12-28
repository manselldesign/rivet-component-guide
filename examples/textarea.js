/* Rivet 3 Guide: Textarea example (dochub page #textarea).
   Builds the example's markup (demos['textarea'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); icon12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-textarea example. Intent order follows the component: Normal, Info, Success, Warning, Danger, stacked 32px apart. Each status is its own question.
     Default is empty, as readers first see it. Info and Success messages can be dismissed, as in the component. Danger is required, empty and invalid. */
  const TEXTAREAS = [
    {status: 'default', label: 'Why are you interested in this program?', value: '', maxlength: 500,
      helper: '500 characters max.'},
    {status: 'info', word: 'Info', glyph: 'info', close: true, label: 'Research interests', maxlength: 300,
      value: 'I want to study how small towns in southern Indiana plan for flooding.',
      message: 'Name a faculty member whose work fits yours.', helper: '300 characters max.'},
    {status: 'success', word: 'Success', glyph: 'check', close: true, label: 'Comments about the event', maxlength: 500,
      value: 'The panel on study abroad was really helpful. More time for questions would be great.',
      message: 'Your comments were saved.', helper: '500 characters max.'},
    {status: 'warning', word: 'Warning', glyph: 'minus', label: 'Tell us about yourself',
      value: 'I grew up in Columbus, Indiana, and worked at my family’s hardware store through high school. That job taught me how to talk with people, keep track of orders and solve problems on the spot. In college I want to keep building those skills while I study business and design, and I hope to join a few student organizations along the way. I also want to spend a summer abroad and work with a local business while I’m there.',
      message: 'This is over the suggested 50 words. Shorter answers are easier to review.', helper: 'Suggested length: 50 words.'},
    {status: 'danger', word: 'Error', glyph: 'exclamation', required: true, label: 'What do you plan to study?', value: '', maxlength: 500,
      message: 'Enter at least 50 characters about your plans.', helper: '50 to 500 characters.'}
  ];
  /* A native <textarea>, so typing, autofill and screen readers work for free. The status message and helper text are read with the field;
     Danger marks it required and invalid. The grip is the 12px Rivet resize glyph (rvt-resize-12), decorative. */
  const TEXTAREA_GRIP = 'm11.707 7.707-4 4-1.414-1.414 4-4zm-.5-4.5-8 8-1.414-1.414 8-8z'; // rvt-resize-12
  const textareaEl = g => {
    const id = `ta-${g.status}`;
    const notes = [`${id}-help`, g.message && `${id}-msg`].filter(Boolean).join(' '); // read in the order they show: helper text, then the message
    return `<div class="rvt-textarea${g.message ? ' rvt-textarea--has-status' : ''}">
      <label class="rvt-textarea__label" for="${id}">${esc(g.label)}${g.required ? ' <span class="rvt-textarea__required" aria-hidden="true">*</span>' : ''}</label>
      <div class="rvt-textarea__content">
        <p class="rvt-textarea__helper" id="${id}-help">${esc(g.helper)}</p>
        ${g.message ? `<div class="rvt-alert rvt-alert--inline rvt-alert--${g.status}${g.close ? ' has-close' : ''}" id="${id}-msg" tabindex="-1">
          <span class="rvt-alert__slot" aria-hidden="true">${alertIcon(g.glyph)}</span>
          <p class="rvt-alert__message"><span class="sr-only">${esc(g.word)}: </span>${esc(g.message)}</p>
          ${g.close ? `<button class="rvt-alert__close" type="button" aria-label="Dismiss ${esc(g.word.toLowerCase())} message">${icon12('close')}</button>` : ''}
        </div>` : ''}
        <div class="rvt-textarea__field">
          <textarea class="rvt-textarea__input" id="${id}" aria-describedby="${notes}"${g.maxlength ? ` maxlength="${g.maxlength}"` : ''}${g.required ? ' required aria-required="true"' : ''}${g.status === 'danger' ? ' aria-invalid="true"' : ''}>${esc(g.value)}</textarea>
          <svg class="rvt-textarea__grip" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${TEXTAREA_GRIP}"/></svg>
        </div>
      </div>
    </div>`;
  };

    /* rvt-textarea: one type, so no dropdown. Every intent (Normal, Info, Success, Warning, Danger) stacked 32px apart. */
    demos.textarea = {
      maxWidth: 640, // Figma rvt-textarea, every frame (all statuses and states) is 640px wide, the form column width
      html: () => `<div class="rvt-textarea-stack">${TEXTAREAS.map(textareaEl).join('')}</div>`,
      wire: stage => {
        stage.querySelectorAll('.rvt-alert__close').forEach(btn => btn.addEventListener('click', () => {
          const alert = btn.closest('.rvt-alert');
          const group = btn.closest('.rvt-textarea');
          const field = group.querySelector('.rvt-textarea__input');
          alert.hidden = true;
          group.classList.remove('rvt-textarea--has-status');
          /* The field moves up into the message's place; focus goes to the field so keyboard users keep their place. */
          field.setAttribute('aria-describedby', field.getAttribute('aria-describedby').split(' ').filter(x => x !== alert.id).join(' '));
          field.focus();
        }));
      }
    };
