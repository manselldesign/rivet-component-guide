/* Rivet 3 Guide: Disclosure example (dochub page #disclosure).
   Builds the example's markup (demos['disclosure'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: P (index.html); esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* ---------- Component examples, one builder per slug ----------
     Each returns the markup for the example stage; wire() adds the behaviour after it is in the page. */
  // rvt-disclosure example: one optional detail each, short IU financial aid copy. The first starts open to show both states.
  const DISCLOSURE_ITEMS = [
    {title: 'What counts as a dependent?', open: true,
     body: 'A dependent is usually a child or other person who lives with you and gets more than half of their support from you. If you aren\'t sure, contact Student Financial Aid before you submit.'},
    {title: 'What happens to my aid if I drop a class?',
     body: 'Dropping below 12 credit hours can lower your aid. Talk with Student Financial Aid before you drop so you know how your award will change.'}
  ];
  const DIS_CHEVRON_RIGHT = 'M6.263 15.146 12.31 8 6.263.854 4.737 2.146 9.69 8l-4.953 5.854 1.526 1.292Z'; // rvt-chevron-right (16px), from rivet-icons

    demos.disclosure = {
      maxWidth: 811, // Figma rvt-disclosure symbol width (Open=False / Open=True, 811px; no Breakpoint frame, same on Desktop and Mobile)
      html: () => DISCLOSURE_ITEMS.map((it, i) => `<div class="rvt-disclosure" data-rvt-disclosure>
          <button class="rvt-disclosure__toggle" type="button" id="dis-toggle-${i}" aria-expanded="${!!it.open}" aria-controls="dis-panel-${i}">
            <span class="rvt-disclosure__icon" aria-hidden="true"><svg class="is-right" viewBox="0 0 16 16" focusable="false"><path d="${DIS_CHEVRON_RIGHT}"/></svg><svg class="is-down" viewBox="0 0 16 16" focusable="false"><path d="${P.chevronDown}"/></svg></span>
            <span class="rvt-disclosure__title">${esc(it.title)}</span>
          </button>
          <div class="rvt-disclosure__panel${it.open ? ' is-open' : ''}" id="dis-panel-${i}"${it.open ? '' : ' aria-hidden="true"'}>
            <div><p class="rvt-disclosure__body">${esc(it.body)}</p></div>
          </div>
        </div>`).join(''),
      wire: root => {
        root.querySelectorAll('[data-rvt-disclosure]').forEach(d => {
          const btn = d.querySelector('.rvt-disclosure__toggle');
          const panel = d.querySelector('.rvt-disclosure__panel');
          btn.addEventListener('click', () => {
            const open = btn.getAttribute('aria-expanded') !== 'true';
            btn.setAttribute('aria-expanded', String(open));
            panel.classList.toggle('is-open', open);
            if (open) panel.removeAttribute('aria-hidden'); else panel.setAttribute('aria-hidden', 'true');
          });
        });
      }
    };
