/* Rivet 3 Guide: Empty state example (dochub page #empty-state).
   Builds the example's markup (demos['empty-state'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: DIALOG_STICKER (examples/dialog.js); esc (index.html); icon12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-empty-state sample content: a transcript upload on an admissions application. Stickers: Rivet bell and check (rivet-stickers, 80 x 80), Crimson with container. */
  const ES_STICKER = {
    bell: {fill: 'M36 17a4 4 0 0 1 8 0v.504C50.9 19.28 56 25.544 56 33v11a4 4 0 0 0 4 4h2v10H43.874a4.002 4.002 0 0 1-7.748 0H18V48h2a4 4 0 0 0 4-4V33c0-7.455 5.1-13.72 12-15.496V17Z',
      art: ['M32 33c0-4.694 3.306-8 8-8v-2c-5.799 0-10 4.201-10 10h2Z', 'M36 17a4 4 0 0 1 8 0v.504C50.9 19.28 56 25.544 56 33v11a4 4 0 0 0 4 4h2v10H43.874a4.002 4.002 0 0 1-7.748 0H18V48h2a4 4 0 0 0 4-4V33c0-7.455 5.1-13.72 12-15.496V17ZM20 50v6h40v-6H20Zm4.472-2h31.056A5.978 5.978 0 0 1 54 44V33c0-7.732-6.268-14-14-14s-14 6.268-14 14v11a5.978 5.978 0 0 1-1.528 4ZM42 17a2 2 0 1 0-4 0v.124a16.158 16.158 0 0 1 4 0V17Z']},
    check: {fill: DIALOG_STICKER.fill, art: [DIALOG_STICKER.success, DIALOG_STICKER.ring]}
  };
  const ES_FILES = ['high-school-transcript.pdf', 'college-transcript.pdf'];
  const ES = {
    empty: {sticker: 'bell', title: () => 'You haven’t added any transcripts', body: 'Drag and drop or browse PDF files up to 10 MB to add.',
      secondary: 'See file requirements', primary: 'Browse files'},
    files: {sticker: 'check', title: n => `You’ve added ${n} ${n === 1 ? 'file' : 'files'}`, body: 'Drag and drop or browse more files to add.',
      secondary: 'Add more files', primary: 'Upload files'}
  };
  let esFiles = ES_FILES.slice();
  let esAfter = null; // what to announce and focus after the stage re-renders: {say, focus}
  const esSticker = name => `<span class="rvt-empty-state__sticker"><svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><path class="fill" d="${ES_STICKER[name].fill}"/>${ES_STICKER[name].art.map(d => `<path class="art" d="${d}"/>`).join('')}</svg></span>`;
  const emptyStateEl = type => {
    const t = ES[type] || ES.empty;
    const files = type === 'files';
    if (files && !esFiles.length) esFiles = ES_FILES.slice();
    return `<div class="rvt-empty-state" data-type="${files ? 'files' : 'empty'}">
      ${esSticker(t.sticker)}
      <div class="rvt-empty-state__content">
        <div class="rvt-empty-state__text">
          <h3 class="rvt-empty-state__title" tabindex="-1">${esc(t.title(esFiles.length))}</h3>
          <p class="rvt-empty-state__body">${esc(t.body)}</p>
          ${files ? `<ul class="rvt-empty-state__files" aria-label="Added files">${esFiles.map(f =>
            `<li><button class="rvt-button rvt-button--xs rvt-button--normal rvt-empty-state__file" type="button" data-file="${esc(f)}" aria-label="Remove ${esc(f)}">${icon12('close')}<span>${esc(f)}</span></button></li>`).join('')}</ul>` : ''}
        </div>
        <div class="rvt-empty-state__actions">
          <button class="rvt-button rvt-button--md rvt-button--strong" type="button"${files ? '' : ' data-es-browse'}>${esc(t.primary)}</button>
          <button class="rvt-button rvt-button--md rvt-button--normal" type="button">${esc(t.secondary)}</button>
        </div>
      </div>
      <p class="sr-only" role="status" aria-live="polite"></p>
    </div>`;
  };
  /* Remove a file chip: the title count updates, focus moves to the next chip (or the one before), and screen readers hear what changed.
     Removing the last file switches the example to Empty; Browse files there adds the sample files back. */
  const wireEmptyState = stage => {
    const es = stage.querySelector('.rvt-empty-state');
    if (!es) return;
    const status = es.querySelector('[role="status"]');
    const sel = document.getElementById('demo-variant');
    const switchTo = (type, after) => {
      esAfter = after;
      if (sel) { sel.value = type; sel.dispatchEvent(new Event('change')); }
    };
    if (esAfter) {
      const a = esAfter; esAfter = null;
      const el = a.focus && es.querySelector(a.focus);
      if (el) el.focus();
      setTimeout(() => { status.textContent = a.say; }, 100);
    }
    es.querySelectorAll('.rvt-empty-state__file').forEach(btn => btn.addEventListener('click', () => {
      const name = btn.dataset.file;
      esFiles = esFiles.filter(f => f !== name);
      if (!esFiles.length) { switchTo('empty', {say: `Removed ${name}. No files added.`, focus: '[data-es-browse]'}); return; }
      const li = btn.closest('li');
      const next = (li.nextElementSibling || li.previousElementSibling).querySelector('button');
      li.remove();
      es.querySelector('.rvt-empty-state__title').textContent = ES.files.title(esFiles.length);
      next.focus();
      status.textContent = `Removed ${name}. ${ES.files.title(esFiles.length)}.`;
    }));
    const browse = es.querySelector('[data-es-browse]');
    if (browse) browse.addEventListener('click', () => {
      esFiles = ES_FILES.slice();
      switchTo('files', {say: `${ES.files.title(esFiles.length)}.`, focus: '.rvt-empty-state__file'});
    });
  };

    demos['empty-state'] = {
      maxWidth: 1024, // Figma rvt-empty-state, Breakpoint=Desktop frame width (Files Added=False and True are both 1024px)
      variantLabel: 'Select type', // the dropdown picks the Type
      variants: [
        {id: 'empty', label: 'Empty'},
        {id: 'files', label: 'With files'}
      ],
      html: type => { if (type !== 'files' && !esAfter) esFiles = ES_FILES.slice(); return emptyStateEl(type === 'files' ? 'files' : 'empty'); },
      wire: wireEmptyState
    };
