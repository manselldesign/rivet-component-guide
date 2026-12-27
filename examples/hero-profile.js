/* Rivet 3 Guide: Hero – Profile example (dochub page #hero-profile).
   Builds the example's markup (demos['hero-profile'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: P, P12 (index.html); esc (index.html); CC_SOCIAL (examples/card-contact.js).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-hero-profile example: one admissions counselor. Layout Default or Contact (adds the details grid).
     On a real page the name is the page's h1; here it is an h3 so the dochub page keeps its own heading order. */
  const HERO_PROFILE = {
    crumbs: [['About', 'Staff directory'], 'Ava Carter'], name: 'Ava Carter', credentials: 'M.Ed.', role: 'Senior Admissions Counselor',
    actions: ['Schedule a meeting', 'Email Ava'],
    phone: '(812) 855-0661', email: 'acarter@iu.edu', address: '940 E. Seventh St., Bloomington, IN 47405',
    hours: 'Mon–Fri, 9:00am – 5:00pm', pronouns: 'She/her'
  };
  /* Breadcrumbs in a hero (2026-12-01): rvt-breadcrumbs takes the eyebrow's spot on Hero – Callout and Hero – Profile, spacing/8 below.
     Desktop: one row; a long trail scrolls sideways. Mobile: it wraps. Home is always first and the current page is last (not a link). */
  const heroCrumbs = (trail, current) => {
    const sep = `<svg class="rvt-breadcrumbs__sep" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${P12.chevronRight}"/></svg>`;
    return `<nav class="rvt-breadcrumbs rvt-hero-crumbs" aria-label="Breadcrumbs"><ol class="rvt-breadcrumbs__list">
      <li class="rvt-breadcrumbs__item"><a class="rvt-breadcrumbs__home" href="#" aria-label="Home"><svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${P12.home}"/></svg></a>${sep}</li>
      ${trail.map(t => `<li class="rvt-breadcrumbs__item"><a class="rvt-breadcrumbs__link" href="#">${esc(t)}</a>${sep}</li>`).join('')}
      <li class="rvt-breadcrumbs__item"><span class="rvt-breadcrumbs__current" aria-current="page">${esc(current)}</span></li>
    </ol></nav>`;
  };
  const heroProfileEl = layout => {
    const h = HERO_PROFILE, contact = layout === 'contact';
    const byName = Object.fromEntries(CC_SOCIAL.map(s => [s.name, s]));
    const social = [{name: 'Email', d: P12.envelope}, byName.Bluesky, byName.LinkedIn, byName.X, byName.Facebook];
    const item = (label, value) => `<li class="rvt-hero-profile__detail"><p class="rvt-hero-profile__label">${esc(label)}</p>${value}</li>`;
    const val = v => `<p class="rvt-hero-profile__value">${v}</p>`;
    return `<div class="rvt-hero-profile-wrap"><div class="rvt-hero-profile rvt-hero-profile--${contact ? 'contact' : 'default'}">
      <div class="rvt-hero-profile__inner">
        ${heroCrumbs(...h.crumbs)}
        <div class="rvt-hero-profile__text">
          <h3 class="rvt-hero-profile__name">${esc(h.name)}</h3>
          <p class="rvt-hero-profile__credentials">${esc(h.credentials)}</p>
          <p class="rvt-hero-profile__role">${esc(h.role)}</p>
          <div class="rvt-hero-profile__actions">${h.actions.map((t, i) => `<a class="rvt-hero-profile__button${i === 0 ? ' rvt-hero-profile__button--strong' : ''}" href="#hero-profile">${esc(t)}<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P.arrowRight}"/></svg></a>`).join('')}</div>
        </div>
        <div class="rvt-hero-profile__media">
          <a class="rvt-hero-profile__download" href="img/avatar-example.jpg" download aria-label="Download ${esc(h.name)}'s headshot"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P.download}"/></svg><span class="rvt-tooltip" aria-hidden="true">Download headshot</span></a>
          <span class="rvt-avatar rvt-avatar--224"><img src="img/avatar-example.jpg" width="600" height="600" alt="${esc(h.name)}"></span>
        </div>
      </div>
      ${contact ? `<ul class="rvt-hero-profile__details" aria-label="Contact details">
        ${item('Phone', val(`<a href="tel:+1${h.phone.replace(/\D/g, '')}">${esc(h.phone)}</a>`))}
        ${item('Email', val(`<a href="mailto:${esc(h.email)}">${esc(h.email)}</a>`))}
        ${item('Location', val(`<a href="#hero-profile">${esc(h.address)}<span class="sr-only"> (opens a map)</span></a>`))}
        ${item('Office hours', val(esc(h.hours)))}
        ${item('Pronouns', val(esc(h.pronouns)))}
        ${item('Social', `<ul class="rvt-hero-profile__social">${social.map(s => `<li><a class="rvt-hero-profile__social-link" href="#hero-profile" aria-label="${s.name === 'Email' ? `Email ${esc(h.name)}` : `${esc(h.name)} on ${esc(s.name)}`}"><svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path${s.evenodd ? ' fill-rule="evenodd"' : ''} d="${s.d}"/></svg></a></li>`).join('')}</ul>`)}
      </ul>` : ''}
    </div></div>`;
  };

    /* rvt-hero-profile: Layout is the dropdown (Default, Contact). Under 768px of room the hero switches to Mobile (container query).
       Width (Full width, With sidebar) only changes the page gutter, which the dochub content column already provides, so it is not a choice here. */
    demos['hero-profile'] = {
      maxWidth: 1488, // full content width: the 1536 page box minus the spacing/24 gutters (2026-12-20)
      variantLabel: 'Select layout', // the dropdown picks the Layout
      variants: [
        {id: 'default', label: 'Default'},
        {id: 'contact', label: 'Contact'}
      ],
      html: layout => heroProfileEl(layout === 'contact' ? 'contact' : 'default'),
      /* Sample links stay on the page. */
      wire: stage => {
        stage.querySelectorAll('.rvt-hero-profile a').forEach(a => a.addEventListener('click', e => e.preventDefault()));
        /* Tooltip: Esc hides it until the pointer leaves or focus moves away. */
        const dl = stage.querySelector('.rvt-hero-profile__download');
        if (!dl) return;
        const reset = () => dl.classList.remove('is-tooltip-dismissed');
        dl.addEventListener('keydown', e => { if (e.key === 'Escape') dl.classList.add('is-tooltip-dismissed'); });
        dl.addEventListener('mouseleave', reset); dl.addEventListener('blur', reset);
      }
    };
