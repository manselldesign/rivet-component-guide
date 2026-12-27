/* Rivet 3 Guide: File input example (dochub page #file-input).
   Builds the example's markup (demos['file-input'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); icon12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-file-input sample content: a letter of recommendation on an admissions application. */
  const FI_UPLOAD = 'M7 4.174V11h2V4.174l2.608 2.236 1.302-1.518L8 .682l-4.91 4.21L4.392 6.41 7 4.174Z M3 13v-3H1v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3h-2v3H3Z'; // rvt-upload (16px), from rivet-icons
  const FI_SAMPLE = ['letter-ms-lee.pdf', 'letter-coach-ortiz.pdf'];
  const FI = {label: 'Letter of recommendation', helper: 'PDF or Word, up to 10 MB', empty: 'No file selected'};
  let fiFiles = FI_SAMPLE.slice();
  let fiAfter = null; // what to announce and focus after the stage re-renders: {say, focus}
  const fileInputEl = type => {
    const picked = type === 'picked';
    if (picked && !fiFiles.length) fiFiles = FI_SAMPLE.slice();
    return `<div class="rvt-file-input" role="group" aria-labelledby="fi-label">
      <p class="rvt-file-input__label" id="fi-label">${esc(FI.label)} <span class="rvt-file-input__required" aria-hidden="true">*</span><span class="sr-only"> (required)</span></p>
      <div class="rvt-file-input__control">
        <p class="rvt-file-input__helper" id="fi-help">${esc(FI.helper)}</p>
        <input type="file" id="fi-input" accept=".pdf,.doc,.docx" multiple hidden tabindex="-1">
        <div class="rvt-file-input__row">
          <button class="rvt-button rvt-button--md rvt-button--strong" type="button" data-fi-choose aria-describedby="fi-help${picked ? '' : ' fi-status'}"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${FI_UPLOAD}"/></svg>${picked ? 'Change file' : 'Choose file'}</button>
          ${picked
            ? `<ul class="rvt-file-input__files" aria-label="Chosen files">${fiFiles.map(f =>
                `<li><button class="rvt-button rvt-button--xs rvt-button--normal rvt-file-input__file" type="button" data-file="${esc(f)}" aria-label="Remove ${esc(f)}">${icon12('close')}<span>${esc(f)}</span></button></li>`).join('')}</ul>`
            : `<span class="rvt-badge rvt-badge--subtle rvt-badge--warning" id="fi-status">${icon12('minus')}<span>${esc(FI.empty)}</span></span>`}
        </div>
      </div>
      <p class="sr-only" role="status" aria-live="polite"></p>
    </div>`;
  };
  /* Choose file / Change file opens the device's file picker (a real file input); picked files show as chips.
     Remove a chip to drop that file; removing the last one goes back to No file yet. Screen readers hear every change. */
  const wireFileInput = stage => {
    const fi = stage.querySelector('.rvt-file-input');
    if (!fi) return;
    const status = fi.querySelector('[role="status"]');
    const input = fi.querySelector('#fi-input');
    const sel = document.getElementById('demo-variant');
    const show = (type, after) => {
      fiAfter = after;
      if (sel && sel.value !== type) { sel.value = type; sel.dispatchEvent(new Event('change')); }
      else { stage.innerHTML = fileInputEl(type); wireFileInput(stage); }
    };
    if (fiAfter) {
      const a = fiAfter; fiAfter = null;
      const el = a.focus && fi.querySelector(a.focus);
      if (el) el.focus();
      setTimeout(() => { status.textContent = a.say; }, 100);
    }
    fi.querySelector('[data-fi-choose]').addEventListener('click', () => input.click());
    input.addEventListener('change', () => {
      const names = [...input.files].map(f => f.name);
      if (!names.length) return;
      fiFiles = names;
      show('picked', {say: `Added ${names.join(', ')}.`, focus: '[data-fi-choose]'});
    });
    fi.querySelectorAll('.rvt-file-input__file').forEach(btn => btn.addEventListener('click', () => {
      const name = btn.dataset.file;
      fiFiles = fiFiles.filter(f => f !== name);
      if (!fiFiles.length) { show('none', {say: `Removed ${name}. ${FI.empty}.`, focus: '[data-fi-choose]'}); return; }
      const li = btn.closest('li');
      const next = (li.nextElementSibling || li.previousElementSibling).querySelector('button');
      li.remove();
      next.focus();
      status.textContent = `Removed ${name}.`;
    }));
  };

    /* rvt-file-input: Type is the dropdown (No file yet, File picked). Choose file opens the real file picker; remove a chip to drop a file.
       Like every form control it fills its container, capped at the 640px form column (Figma Breakpoint=Desktop frames are 640 wide, 2026-12-01); the button and file chips hug their text. */
    demos['file-input'] = {
      maxWidth: 640, // Figma rvt-file-input, Breakpoint=Desktop frame width (form column)
      variantLabel: 'Select type', // the dropdown picks the Type
      variants: [
        {id: 'none', label: 'No file yet'},
        {id: 'picked', label: 'File picked'}
      ],
      html: type => { if (type !== 'picked' && !fiAfter) fiFiles = FI_SAMPLE.slice(); return fileInputEl(type === 'picked' ? 'picked' : 'none'); },
      wire: wireFileInput
    };
