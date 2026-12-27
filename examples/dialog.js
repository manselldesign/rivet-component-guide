/* Rivet 3 Guide: Dialog example (dochub page #dialog).
   Builds the example's markup (demos['dialog'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); icon (index.html); checkboxGroup (examples/checkbox.js).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-dialog sample content. The status stickers are the Rivet check, minus and x stickers (rivet-stickers, 80 x 80). */
  const DIALOG_STICKER = {
    fill: 'M40 16c-13.255 0-24 10.745-24 24s10.745 24 24 24 24-10.745 24-24-10.745-24-24-24Z',
    ring: 'M40 16c-13.255 0-24 10.745-24 24s10.745 24 24 24 24-10.745 24-24-10.745-24-24-24ZM18 40c0-12.15 9.85-22 22-22s22 9.85 22 22-9.85 22-22 22-22-9.85-22-22Z',
    success: 'm34.951 49.463 16.756-16.756-1.414-1.414-15.244 15.244-6.296-7.195-1.506 1.317 7.704 8.804Z',
    warning: 'M28 41h24v-2H28v2Z',
    danger: 'M30.293 31.707 38.586 40l-8.293 8.293 1.414 1.414L40 41.414l8.293 8.293 1.414-1.414L41.414 40l8.293-8.293-1.414-1.414L40 38.586l-8.293-8.293-1.414 1.414Z'
  };
  const DIALOGS = [
    {id: 'default', open: 'Open default', close: true, title: 'Sign out of One.IU?',
      body: 'You’ll need to log in again to see your tasks and saved searches.', secondary: 'Stay signed in', primary: 'Sign out'},
    {id: 'success', open: 'Open success', status: 'success', word: 'Success', close: true, title: 'Application submitted',
      body: 'We emailed a copy to your IU account. You can check your status from your dashboard any time.', secondary: 'View application', primary: 'Back to dashboard'},
    {id: 'warning', open: 'Open warning', status: 'warning', word: 'Warning', close: true, title: 'Leave without saving?',
      body: 'Your housing preferences haven’t been saved. If you leave now, your changes will be lost.', secondary: 'Keep editing', primary: 'Leave without saving'},
    {id: 'danger', open: 'Open destructive', status: 'danger', word: 'Warning', close: false, title: 'Delete saved application?',
      body: 'This removes your draft for fall admission. This can’t be undone.', secondary: 'Cancel', primary: 'Delete application'},
    {id: 'form', open: 'Open form', form: true, close: true, title: 'Book a study room',
      body: 'Add a few details so we can hold the right room for you.', secondary: 'Cancel', primary: 'Book room'}
  ];
  const DIALOG_FORM = {
    library: {label: 'Library', helper: 'Pick the library closest to you.', options: ['Herman B Wells Library', 'Education Library', 'Sciences Library', 'Business/SPEA Library']},
    notes: {label: 'What are you working on?', helper: '200 characters max.'},
    length: {label: 'How long do you need the room?', helper: 'Rooms can be held for up to 3 hours.', options: ['1 hour', '2 hours', '3 hours']},
    needs: {status: 'default', required: true, label: 'What do you need in the room?',
      stacked: [['Whiteboard', {checked: true}], ['Large display'], ['Video conferencing', {desc: 'Includes a camera and microphone for hybrid meetings.'}], ['Wheelchair-accessible table']]}
  };
  const dialogRequired = '<span class="rvt-dialog__required" aria-hidden="true">*</span><span class="sr-only"> (required)</span>';
  const dialogSelect = (id, f) => `<div class="rvt-dialog__field">
      <label class="rvt-dialog__label" for="${id}">${esc(f.label)} ${dialogRequired}</label>
      <div class="rvt-dialog__control">
        <p class="rvt-dialog__helper" id="${id}-help">${esc(f.helper)}</p>
        <span class="rvt-select"><select class="rvt-select__input" id="${id}" aria-required="true" aria-describedby="${id}-help">${f.options.map(o => `<option>${esc(o)}</option>`).join('')}</select><span class="rvt-select__icon" aria-hidden="true">${icon('chevronDown')}</span></span>
      </div>
    </div>`;
  const dialogForm = id => `${dialogSelect(`${id}-library`, DIALOG_FORM.library)}
    <div class="rvt-dialog__field">
      <label class="rvt-dialog__label" for="${id}-notes">${esc(DIALOG_FORM.notes.label)} ${dialogRequired}</label>
      <div class="rvt-dialog__control">
        <p class="rvt-dialog__helper" id="${id}-notes-help">${esc(DIALOG_FORM.notes.helper)}</p>
        <textarea class="rvt-dialog__textarea" id="${id}-notes" maxlength="200" aria-required="true" aria-describedby="${id}-notes-help"></textarea>
      </div>
    </div>
    ${dialogSelect(`${id}-length`, DIALOG_FORM.length)}
    ${checkboxGroup(DIALOG_FORM.needs, 'default')}`;
  /* One dialog. Type=Modal is a native <dialog> (opened with showModal()); Type=Default is the same box in the page. */
  const dialogEl = (d, type) => {
    const id = `dialog-${d.id}`;
    const modal = type === 'modal';
    const cls = `rvt-dialog${d.status ? ` rvt-dialog--confirm rvt-dialog--${d.status}` : ''}${d.form ? ' rvt-dialog--form' : ''}`;
    const inner = `<div class="rvt-dialog__header">
        ${d.status ? `<span class="rvt-dialog__sticker"><svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><path class="fill" d="${DIALOG_STICKER.fill}"/><path class="art" d="${DIALOG_STICKER[d.status]}"/><path class="art" d="${DIALOG_STICKER.ring}"/></svg></span>` : ''}
        <h3 class="rvt-dialog__title" id="${id}-title">${d.status ? `<span class="sr-only">${esc(d.word)}: </span>` : ''}${esc(d.title)}</h3>
        ${d.close ? `<button class="rvt-dialog__close" type="button" aria-label="Close" data-dialog-close>${icon('close')}</button>` : ''}
      </div>
      <div class="rvt-dialog__content">
        <p class="rvt-dialog__body" id="${id}-desc">${esc(d.body)}</p>
        ${d.form ? dialogForm(id) : ''}
        <div class="rvt-dialog__actions">
          <button class="rvt-button rvt-button--md rvt-button--normal" type="button" data-dialog-close${modal && !d.close ? ' autofocus' : ''}>${esc(d.secondary)}</button>
          <button class="rvt-button rvt-button--md rvt-button--strong" type="button" data-dialog-close>${esc(d.primary)}</button>
        </div>
      </div>`;
    return modal
      ? `<dialog class="${cls}" id="${id}" aria-labelledby="${id}-title" aria-describedby="${id}-desc"${d.close ? '' : ' data-must-choose'}>${inner}</dialog>`
      : `<div class="${cls}" role="dialog" aria-labelledby="${id}-title" aria-describedby="${id}-desc">${inner}</div>`;
  };
  /* Modal: each button opens its dialog over the page. Any button inside closes it; Escape closes it too, except the destructive one, where people must choose.
     Clicking the overlay never closes it. */
  const wireDialogs = stage => {
    stage.querySelectorAll('[data-dialog-open]').forEach(b => b.addEventListener('click', () => {
      const dlg = stage.querySelector('#' + b.dataset.dialogOpen);
      if (dlg && !dlg.open) dlg.showModal();
    }));
    stage.querySelectorAll('dialog.rvt-dialog').forEach(dlg => {
      dlg.querySelectorAll('[data-dialog-close]').forEach(b => b.addEventListener('click', () => dlg.close()));
      /* Tab wraps from the last control back to the first (and Shift+Tab the other way), so focus never leaves the dialog. */
      dlg.addEventListener('keydown', e => {
        if (e.key !== 'Tab') return;
        const items = [...dlg.querySelectorAll('button, select, textarea, input')].filter(el => !el.disabled);
        const first = items[0], last = items[items.length - 1], at = document.activeElement;
        if (e.shiftKey && (at === first || at === dlg)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
      });
      if (dlg.hasAttribute('data-must-choose')) {
        dlg.addEventListener('cancel', e => e.preventDefault());
        dlg.addEventListener('keydown', e => { if (e.key === 'Escape') e.preventDefault(); });
      }
    });
  };

    demos.dialog = {
      maxWidth: 640, // Figma rvt-dialog, Breakpoint=Desktop, Type=Default frame width
      variantLabel: 'Select type', // the dropdown picks the Type
      variants: [
        {id: 'default', label: 'Default'},
        {id: 'modal', label: 'Modal', maxWidth: 780} // no frame for the row of buttons: measured row width 771.5px, rounded up
      ],
      html: type => type === 'modal'
        ? `<div class="rvt-dialog-triggers">${DIALOGS.map(d => `<button class="rvt-button rvt-button--md rvt-button--normal" type="button" aria-haspopup="dialog" data-dialog-open="dialog-${d.id}">${esc(d.open)}</button>`).join('')}</div>
          ${DIALOGS.map(d => dialogEl(d, 'modal')).join('')}`
        : `<div class="rvt-dialog-stack">${DIALOGS.map(d => dialogEl(d, 'default')).join('')}</div>`,
      wire: wireDialogs
    };
