/* Rivet 3 Guide: Accordion example (dochub page #accordion).
   Builds the example's markup (demos['accordion'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  const ACCORDION_ITEMS = [
    {title: 'How do I request an official transcript?', open: true, body: '<p>Order transcripts through One.IU under <a href="#">Student Records</a>. Electronic copies usually arrive within one business day; mailed copies take five to seven.</p>'},
    {title: 'When is the application deadline?', body: '<p>Early action applications are due November 1. The regular deadline is February 1 for fall admission.</p>'},
    {title: 'Can I change my major after I enroll?', body: '<p>Yes. Most schools let you declare or change a major through your academic advisor once you have completed your first semester.</p>'},
    {title: 'What financial aid is available?', body: '<p>File the FAFSA by April 15 to be considered for grants, scholarships, work-study and loans.</p>'}
  ];

    demos.accordion = {
      maxWidth: 850, // Figma rvt-accordion, Breakpoint=Desktop frame width
      html: () => `<div class="rvt-accordion" data-rvt-accordion>${ACCORDION_ITEMS.map((it, i) => `
        <div class="rvt-accordion__item">
          <h3 class="rvt-accordion__heading">
            <button class="rvt-accordion__trigger" type="button" id="acc-trigger-${i}" aria-expanded="${!!it.open}" aria-controls="acc-panel-${i}">
              <span class="rvt-accordion__title">${esc(it.title)}</span>
              <span class="rvt-accordion__icon" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M15 9H1V7H15V9Z"/><path class="is-plus" d="M9 1V7H15V9H9V15H7V9H1V7H7V1H9Z"/></svg></span>
            </button>
          </h3>
          <div class="rvt-accordion__panel${it.open ? ' is-open' : ''}" id="acc-panel-${i}" role="region" aria-labelledby="acc-trigger-${i}"${it.open ? '' : ' aria-hidden="true"'}>
            <div><div class="rvt-accordion__body">${it.body}</div></div>
          </div>
        </div>`).join('')}</div>`,
      wire: root => {
        const acc = root.querySelector('[data-rvt-accordion]');
        if (!acc) return;
        const triggers = [...acc.querySelectorAll('.rvt-accordion__trigger')];
        const toggle = (btn, open) => {
          const panel = document.getElementById(btn.getAttribute('aria-controls'));
          btn.setAttribute('aria-expanded', String(open));
          panel.classList.toggle('is-open', open);
          if (open) panel.removeAttribute('aria-hidden'); else panel.setAttribute('aria-hidden', 'true');
        };
        acc.addEventListener('click', e => {
          const btn = e.target.closest('.rvt-accordion__trigger');
          if (btn) toggle(btn, btn.getAttribute('aria-expanded') !== 'true');
        });
        acc.addEventListener('keydown', e => {
          const i = triggers.indexOf(document.activeElement);
          if (i < 0) return;
          const next = {ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: triggers.length - 1}[e.key];
          if (next === undefined) return;
          e.preventDefault();
          triggers[(next + triggers.length) % triggers.length].focus();
        });
      }
    };
