/* Rivet 3 Guide: Card-contact example (dochub page #card-contact).
   Builds the example's markup (demos['card-contact'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); P (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-card-contact example: Default = the Office of Admissions (chat-bubbles sticker, rivet-stickers); Avatar = a named admissions counselor
     (reuses the avatar example photo; it sits beside her name, so its alt text is empty). Pronouns only make sense for a person, so only the Avatar card has them.
     16px glyphs from rivet-icons (envelope, phone, device, user, clock); 12px social glyphs from the Rivet rvt-link Social icons. */
  const CC_ICON = {
    envelope: 'M0 2v12h16V2H0Zm2 2.023V4h12v.023L8 7.356 2 4.023ZM2 6.31l6 3.333 6-3.333V12H2V6.31Z',
    phone: 'M4 1h1l1.5 5L5 7c0 2 2 4 4 4l1-1.5 5 1.5v1a3 3 0 0 1-3 3C5 15 1 10 1 4a3 3 0 0 1 3-3Z',
    device: 'M1 0a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h5v1H2v2h6V9H2V2h10v4h2V1a1 1 0 0 0-1-1H1Z M10 7a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1h-5Zm1 7V9h3v5h-3Z',
    user: 'M8 0a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM6 4a2 2 0 1 1 4 0 2 2 0 0 1-4 0Zm0 5a3 3 0 0 0-3 3v4h10v-4a3 3 0 0 0-3-3H6Zm-1 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2H5v-2Z',
    chevronUp: 'M15.146 10.737 8 4.69.854 10.737l1.292 1.526L8 7.31l5.854 4.953 1.292-1.526Z',
    clock: 'M9 7.586V4H7v4.414l2.5 2.5L10.914 9.5 9 7.586Z M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0ZM2 8a6 6 0 1 1 12 0A6 6 0 0 1 2 8Z'
  };
  const CC_SOCIAL = [
    {name: 'Bluesky', d: 'M6 5.899C5.457 4.842 3.977 2.872 2.6 1.902 1.283.969.78 1.132.45 1.279.07 1.452 0 2.039 0 2.382s.19 2.827.313 3.24c.407 1.367 1.857 1.83 3.19 1.684l.207-.027-.207.027C1.547 7.596-.19 8.309 2.09 10.846c2.507 2.596 3.433-.557 3.91-2.154.477 1.597 1.027 4.637 3.867 2.154C12 8.692 10.453 7.596 8.497 7.306l-.207-.027.207.027c1.333.15 2.783-.314 3.19-1.684.123-.413.313-2.893.313-3.24s-.07-.93-.45-1.103c-.33-.15-.833-.31-2.15.62C8.023 2.869 6.543 4.839 6 5.896Z'},
    {name: 'X', d: 'M7.142 5.079 11.609 0h-1.059L6.671 4.41 3.573 0H0l4.685 6.668L0 11.994h1.059l4.096-4.657 3.272 4.657H12L7.141 5.079Zm-1.45 1.648-.475-.664L1.44.779h1.626l3.048 4.264.475.664 3.962 5.543H8.925L5.692 6.727Z'},
    {name: 'Facebook', d: 'M12 6.036C12 2.702 9.314 0 6 0S0 2.702 0 6.036C0 9.05 2.194 11.547 5.062 12V7.782H3.539V6.036h1.523V4.706c0-1.512.896-2.348 2.267-2.348.656 0 1.343.118 1.343.118v1.485h-.757c-.745 0-.977.466-.977.943v1.132h1.664l-.266 1.745H6.938V12C9.806 11.547 12 9.05 12 6.036Z'},
    {name: 'YouTube', d: 'M10.675 2.049c.516.139.925.547 1.063 1.063C11.992 4.051 12 6 12 6s0 1.956-.254 2.888a1.51 1.51 0 0 1-1.063 1.063C9.751 10.206 6 10.206 6 10.206s-3.751 0-4.683-.255A1.51 1.51 0 0 1 .254 8.888C0 7.949 0 6 0 6s0-1.949.246-2.881a1.51 1.51 0 0 1 1.063-1.062c.932-.254 4.683-.262 4.683-.262s3.751 0 4.683.254ZM7.91 6 4.798 7.802V4.198L7.91 6Z', evenodd: true},
    {name: 'LinkedIn', d: 'M11.4 1.394v9.212a.794.794 0 0 1-.794.794H1.394a.794.794 0 0 1-.794-.794V1.394C.6.954.954.6 1.394.6h9.212c.44 0 .794.354.794.794ZM3.776 4.73H2.188v5.082h1.588V4.73Zm.143-1.748a.915.915 0 0 0-.908-.921h-.029a.921.921 0 1 0 0 1.842.915.915 0 0 0 .937-.892v-.029Zm5.893 3.742c0-1.528-.972-2.122-1.938-2.122a1.808 1.808 0 0 0-1.607.82h-.045V4.73H4.729v5.082h1.589V7.109a1.06 1.06 0 0 1 .953-1.137h.06c.505 0 .88.317.88 1.118v2.722h1.588l.013-3.088Z'}
  ];
  const CHAT_BUBBLES = {
    fill: 'M16 25a5 5 0 0 1 5-5h20a5 5 0 0 1 5 5v10h13a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5h-.586L54 61.414 49.586 57H39a5 5 0 0 1-5-5V42h-3.586L26 46.414 21.586 42H21a5 5 0 0 1-5-5V25Z',
    art: 'M26 31a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm7 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm5 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm18 15a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm-9-2a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm-5 2a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z M16 25a5 5 0 0 1 5-5h20a5 5 0 0 1 5 5v10h13a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5h-.586L54 61.414 49.586 57H39a5 5 0 0 1-5-5V42h-3.586L26 46.414 21.586 42H21a5 5 0 0 1-5-5V25Zm18 15a5 5 0 0 1 5-5h5V25a3 3 0 0 0-3-3H21a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h1.414L26 43.586 29.586 40H34Zm5-3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h11.414L54 58.586 57.586 55H59a3 3 0 0 0 3-3V40a3 3 0 0 0-3-3H39Z'
  };
  const CONTACTS = {
    default: {tag: 'Bloomington campus', title: 'Office of Admissions', address: ['940 E. Seventh St., Room 100', 'Bloomington, IN 47405'],
      email: 'admissions@iu.edu', phone: '(812) 855-0661', web: 'admissions.indiana.edu',
      hours: [['Monday', '8:00am – 5:00pm'], ['Tuesday', '8:00am – 5:00pm'], ['Wednesday', '8:00am – 5:00pm'], ['Thursday', '8:00am – 5:00pm'],
        ['Friday', '8:00am – 5:00pm'], ['Saturday', '9:00am – 12:00pm'], ['Sunday', 'Closed']],
      buttons: [{label: 'Schedule a campus visit', external: false}, {label: 'Get directions', external: true}]},
    avatar: {tag: 'Admissions counselor', title: 'Ava Carter', address: ['940 E. Seventh St., Room 112', 'Bloomington, IN 47405'],
      email: 'acarter@iu.edu', phone: '(812) 855-0662', web: 'admissions.indiana.edu/counselors', pronouns: 'She/her',
      hours: [['Monday', '9:00am – 4:00pm'], ['Tuesday', '9:00am – 4:00pm'], ['Wednesday', '9:00am – 4:00pm'], ['Thursday', '9:00am – 4:00pm'],
        ['Friday', '9:00am – 12:00pm'], ['Saturday', 'Closed'], ['Sunday', 'Closed']],
      buttons: [{label: 'Book a meeting', external: false}, {label: 'Get directions', external: true}]}
  };
  const ccIcon = name => `<svg class="rvt-card-contact__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${CC_ICON[name]}"/></svg>`;
  const cardContactEl = variant => {
    const [orientation, layout] = variant.split('-');
    const c = CONTACTS[layout];
    const media = layout === 'avatar'
      ? `<span class="rvt-avatar rvt-avatar--80"><img src="img/avatar-example.jpg" width="600" height="600" alt=""></span>`
      : `<span class="rvt-card-contact__sticker"><svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><path class="fill" d="${CHAT_BUBBLES.fill}"/><path class="art" d="${CHAT_BUBBLES.art}"/></svg></span>`;
    return `<article class="rvt-card-contact rvt-card-contact--${orientation} rvt-card-contact--${layout}" aria-labelledby="cc-title">
      <div class="rvt-card-contact__media">${media}</div>
      <div class="rvt-card-contact__body">
        <div class="rvt-card-contact__main">
          <p class="rvt-card-contact__tag">${esc(c.tag)}</p>
          <h3 class="rvt-card-contact__title" id="cc-title">${esc(c.title)}</h3>
          <address class="rvt-card-contact__address">${c.address.map(esc).join('<br>')}</address>
          <div class="rvt-card-contact__hours">
            <button class="rvt-card-contact__hours-toggle" type="button" aria-expanded="false" aria-controls="cc-hours">
              <svg class="is-clock" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${CC_ICON.clock}"/></svg>Hours<svg class="is-down" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P.chevronDown}"/></svg><svg class="is-up" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${CC_ICON.chevronUp}"/></svg>
            </button>
            <div class="rvt-card-contact__hours-panel" id="cc-hours" aria-hidden="true"><div><div class="rvt-card-contact__week-wrap">
              <dl class="rvt-card-contact__week">${c.hours.map(([d, t]) => `<div class="rvt-card-contact__day"><dt>${esc(d)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>
              <p class="rvt-card-contact__note">Holidays may affect these hours <span aria-hidden="true">*</span></p>
            </div></div></div>
          </div>
        </div>
        <div class="rvt-card-contact__details">
          <ul class="rvt-card-contact__info">
            <li class="rvt-card-contact__row">${ccIcon('envelope')}<a class="rvt-card-contact__link" href="mailto:${esc(c.email)}"><span class="sr-only">Email: </span>${esc(c.email)}</a></li>
            <li class="rvt-card-contact__row">${ccIcon('phone')}<a class="rvt-card-contact__link" href="tel:+1${c.phone.replace(/\D/g, '')}"><span class="sr-only">Phone: </span>${esc(c.phone)}</a></li>
            <li class="rvt-card-contact__row">${ccIcon('device')}<a class="rvt-card-contact__link" href="https://${esc(c.web)}"><span class="sr-only">Website: </span>${esc(c.web)}</a></li>
            ${c.pronouns ? `<li class="rvt-card-contact__row rvt-card-contact__row--pronouns">${ccIcon('user')}<span class="rvt-card-contact__label">Pronouns:</span><span class="rvt-card-contact__value">${esc(c.pronouns)}</span></li>` : ''}
          </ul>
          <div class="rvt-card-contact__social">
            <p class="rvt-card-contact__social-label" id="cc-social">Social:</p>
            <ul class="rvt-card-contact__social-list" aria-labelledby="cc-social">${CC_SOCIAL.map(s => `<li><a class="rvt-card-contact__social-link" href="#card-contact" aria-label="${esc(c.title)} on ${esc(s.name)}"><svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path${s.evenodd ? ' fill-rule="evenodd"' : ''} d="${s.d}"/></svg></a></li>`).join('')}</ul>
          </div>
          <div class="rvt-card-contact__actions">${c.buttons.map(b => `<a class="rvt-card-contact__button" href="#card-contact">${esc(b.label)}${b.external ? '<span class="sr-only"> (opens a map)</span>' : ''}<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${b.external ? P.arrowUpRight : P.arrowRight}"/></svg></a>`).join('')}</div>
        </div>
      </div>
    </article>`;
  };

    /* rvt-card-contact: Orientation and Layout share the type dropdown (Figma order: Vertical Default, Horizontal Default, Vertical Avatar, Horizontal Avatar). No Style axis, so no radio.
       Each type is capped at its Breakpoint=Desktop frame width: Vertical 440px, Horizontal 960px. Under 768px Horizontal stacks like Vertical. */
    demos['card-contact'] = {
      maxWidth: 440, // Figma rvt-card-contact, Breakpoint=Desktop, Orientation=Vertical frame width
      variants: [
        {id: 'vertical-default', label: 'Vertical, Default'},
        {id: 'horizontal-default', label: 'Horizontal, Default', maxWidth: 920}, // text width, like the Details Page layout (Figma Horizontal frame is 960px)
        {id: 'vertical-avatar', label: 'Vertical, Avatar'},
        {id: 'horizontal-avatar', label: 'Horizontal, Avatar', maxWidth: 920}
      ],
      html: v => cardContactEl(v || 'vertical-default'),
      wire: stage => {
        /* Sample links stay on the page. */
        stage.querySelectorAll('.rvt-card-contact a').forEach(a => a.addEventListener('click', e => e.preventDefault()));
        const btn = stage.querySelector('.rvt-card-contact__hours-toggle');
        if (!btn) return;
        btn.addEventListener('click', () => {
          const open = btn.getAttribute('aria-expanded') !== 'true';
          const panel = document.getElementById(btn.getAttribute('aria-controls'));
          btn.setAttribute('aria-expanded', String(open));
          panel.classList.toggle('is-open', open);
          if (open) panel.removeAttribute('aria-hidden'); else panel.setAttribute('aria-hidden', 'true');
        });
      }
    };
