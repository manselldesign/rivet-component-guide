/* Rivet 3 Guide: Alert example (dochub page #alert).
   Builds the example's markup (demos['alert'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); P, icon12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* Intent order on this example: Normal, Info, Success, Warning, Danger (matches Figma and the Intent dropdown). Only Info and Success can be dismissed. */
  const ALERTS = [
    {status: 'default', word: 'Notice', glyph: 'bell', title: 'Offices closed November 26–27',
      desc: 'IU Bloomington offices close for Thanksgiving. Online services stay open.',
      list: ['Bursar payments still post online', 'Libraries keep reduced hours', 'Advising reopens November 30'],
      actions: ['See holiday hours', 'View campus calendar'], inline: 'Offices close at noon on Friday.'},
    {status: 'info', word: 'Info', glyph: 'info', close: true, title: 'New advising hours',
      desc: 'Advising now meets Monday through Thursday, 9 a.m. to 6 p.m., in Wells Library.',
      list: ['Walk-ins are welcome until 4 p.m.', 'Virtual appointments are on Fridays', 'Bring your student ID'],
      actions: ['Book an appointment', 'See all hours'], inline: 'Advising hours changed for fall.'},
    {status: 'success', word: 'Success', glyph: 'check', close: true, title: 'Application submitted',
      desc: 'We received your application for fall admission. A confirmation email is on its way.',
      list: ['Application fee paid', 'Transcript received', 'Essay uploaded'],
      actions: ['View application status', 'Print summary'], inline: 'Your email address was saved.'},
    {status: 'warning', word: 'Warning', glyph: 'minus', title: 'Deadline is coming up',
      desc: 'Early action applications are due November 1. Finish these steps to be considered.',
      list: ['Send your high school transcript', 'Add one letter of recommendation', 'Pay the application fee'],
      actions: ['Finish application', 'Review checklist'], inline: 'Your session ends in 5 minutes.'},
    {status: 'danger', word: 'Error', glyph: 'exclamation', title: 'Payment didn’t go through',
      desc: 'We couldn’t process your enrollment deposit. Update your payment method to hold your spot.',
      list: ['Check the card number and expiration date', 'Confirm your billing address', 'Try a different payment method'],
      actions: ['Update payment', 'Contact the Bursar'], inline: 'Enter a valid IU email address.'}
  ];
  const closeBtn = (a, size) => a.close ? `<button class="rvt-alert__close" type="button" aria-label="Dismiss ${esc(a.word.toLowerCase())} alert">${size === 12 ? icon12('close') : `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P.close}"/></svg>`}</button>` : '';
  const alertBlock = (a, cta) => `
    <div class="rvt-alert rvt-alert--${a.status}" role="region" aria-labelledby="alert-title-${a.status}" tabindex="-1">
      <div class="rvt-alert__block">
        <div class="rvt-alert__head">
          <span class="rvt-alert__badge" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="${P[a.glyph]}"/></svg></span>
          <h3 class="rvt-alert__title" id="alert-title-${a.status}"><span class="sr-only">${esc(a.word)}: </span>${esc(a.title)}</h3>
        </div>
        <p class="rvt-alert__desc">${esc(a.desc)}</p>
      </div>
      <ul class="rvt-alert__list">${a.list.map(li => `<li>${esc(li)}</li>`).join('')}</ul>
      ${cta ? `<div class="rvt-alert__actions"><button class="rvt-alert__btn rvt-alert__btn--primary" type="button">${esc(a.actions[0])}</button><button class="rvt-alert__btn rvt-alert__btn--secondary" type="button">${esc(a.actions[1])}</button></div>` : ''}
      ${closeBtn(a, 16)}
    </div>`;
  const alertInline = a => `
    <div class="rvt-alert rvt-alert--inline rvt-alert--${a.status}${a.close ? ' has-close' : ''}" tabindex="-1">
      <span class="rvt-alert__slot" aria-hidden="true"><span class="rvt-alert__badge">${icon12(a.glyph)}</span></span>
      <p class="rvt-alert__message"><span class="sr-only">${esc(a.word)}: </span>${esc(a.inline)}</p>
      ${closeBtn(a, 12)}
    </div>`;

    /* Components with more than one variant list them in `variants`; the example adds a "Select type" dropdown next to the theme tabs.
       A variant can carry its own maxWidth (its Desktop frame width); html(variantId) builds the stage for that variant. */
    demos.alert = {
      maxWidth: 1400, // Figma rvt-alert, Breakpoint=Desktop, Type=Default and Buttons frame width
      variants: [
        {id: 'default', label: 'Default'},
        {id: 'buttons', label: 'Buttons'},
        {id: 'inline', label: 'Inline', maxWidth: 520} // Figma rvt-alert, Breakpoint=Desktop, Type=Inline frame width
      ],
      html: v => `<div class="rvt-alert-stack">${ALERTS.map(a => v === 'inline' ? alertInline(a) : alertBlock(a, v === 'buttons')).join('')}</div>`,
      wire: stage => {
        stage.querySelectorAll('.rvt-alert__close').forEach(btn => btn.addEventListener('click', () => {
          const alert = btn.closest('.rvt-alert');
          alert.hidden = true;
          /* Move focus to the next alert still showing, or the stage, so keyboard users don't lose their place. */
          const rest = [...stage.querySelectorAll('.rvt-alert:not([hidden])')];
          (rest.find(el => alert.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) || rest[0] || stage).focus();
        }));
      }
    };
