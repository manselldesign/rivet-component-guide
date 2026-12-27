/* Rivet 3 Guide: Card-profile example (dochub page #card-profile).
   Builds the example's markup (demos['card-profile'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: CC_ICON (examples/card-contact.js); TRIDENT (examples/avatar.js); esc (index.html); P (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-card-profile example: one person per Layout. Image reuses the avatar example photo (decorative beside the name, so its alt text is empty);
     No Image shows the IU trident avatar (also decorative); Plain has no avatar. Every optional part is shown. 16px glyphs from rivet-icons (envelope, phone, device, user). */
  const PROFILES = {
    image: {tag: 'Office of Admissions', name: 'Ava Carter', role: 'Senior Admissions Counselor',
      email: 'acarter@iu.edu', phone: '(812) 855-0663', web: 'admissions.indiana.edu/counselors', pronouns: 'She/her',
      tags: ['Campus visits', 'Transfer students', 'Scholarships', 'Central Indiana']},
    'no-image': {tag: 'Student Financial Aid', name: 'Riley Chen', role: 'Financial Aid Advisor',
      email: 'rchen@iu.edu', phone: '(812) 855-6500', web: 'studentaid.iu.edu', pronouns: 'She/her',
      tags: ['FAFSA', 'Grants', 'Work-study']},
    plain: {tag: 'College of Arts and Sciences', name: 'Sam Patel', role: 'Academic Advisor for first-year students',
      email: 'spatel@iu.edu', phone: '(812) 855-1647', web: 'college.indiana.edu/advising', pronouns: 'He/him',
      tags: ['Course planning', 'Exploring majors', 'Study abroad']}
  };
  const cpIcon = name => `<svg class="rvt-card-profile__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${CC_ICON[name]}"/></svg>`;
  const cardProfileEl = (orientation, layout, style) => {
    const c = PROFILES[layout];
    const media = layout === 'image'
      ? `<div class="rvt-card-profile__media"><span class="rvt-avatar"><img src="img/avatar-example.jpg" width="600" height="600" alt=""></span></div>`
      : layout === 'no-image'
        ? `<div class="rvt-card-profile__media" aria-hidden="true"><span class="rvt-avatar"><svg viewBox="7 7 27 34" focusable="false"><path d="${TRIDENT}"/></svg></span></div>`
        : '';
    return `<article class="rvt-card-profile rvt-card-profile--${orientation} rvt-card-profile--${layout} rvt-card-profile--${style}">
      ${media}
      <div class="rvt-card-profile__body">
        <div class="rvt-card-profile__main">
        <p class="rvt-card-profile__tag">${esc(c.tag)}</p>
        <div class="rvt-card-profile__head">
          <h3 class="rvt-card-profile__name"><a class="rvt-card-profile__link" href="#card-profile"><span class="rvt-card-profile__link-text">${esc(c.name)}</span></a></h3>
          <span class="rvt-card-profile__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="${P.arrowRight}"/></svg></span>
        </div>
        <p class="rvt-card-profile__role">${esc(c.role)}</p>
        <ul class="rvt-card-profile__details">
          <li class="rvt-card-profile__detail">${cpIcon('envelope')}<a class="rvt-card-profile__detail-link" href="mailto:${esc(c.email)}"><span class="sr-only">Email: </span>${esc(c.email)}</a></li>
          <li class="rvt-card-profile__detail">${cpIcon('phone')}<a class="rvt-card-profile__detail-link" href="tel:+1${c.phone.replace(/\D/g, '')}"><span class="sr-only">Phone: </span>${esc(c.phone)}</a></li>
          <li class="rvt-card-profile__detail">${cpIcon('device')}<a class="rvt-card-profile__detail-link" href="https://${esc(c.web)}"><span class="sr-only">Website: </span>${esc(c.web)}</a></li>
          <li class="rvt-card-profile__detail rvt-card-profile__detail--pronouns">${cpIcon('user')}<span class="rvt-card-profile__pronouns-label">Pronouns:</span><span>${esc(c.pronouns)}</span></li>
        </ul>
        </div>
        <div class="rvt-card-profile__foot">
          <p class="rvt-card-profile__label" id="cp-tags-${layout}">Area(s) of expertise:</p>
          <ul class="rvt-card-profile__tags" aria-labelledby="cp-tags-${layout}">${c.tags.map(t => `<li class="rvt-badge rvt-badge--subtle">${esc(t)}</li>`).join('')}</ul>
        </div>
      </div>
    </article>`;
  };

    /* rvt-card-profile: Orientation and Layout share the type dropdown (Figma order: Image, No Image, Plain for Vertical, then for Horizontal); Style is the radio.
       Each type is capped at its Breakpoint=Desktop frame width: Vertical 440px, Horizontal 1200px. Under 768px Horizontal stacks like Vertical. */
    demos['card-profile'] = {
      maxWidth: 440, // Figma rvt-card-profile, Breakpoint=Desktop, Orientation=Vertical frame width
      variants: [
        {id: 'vertical-image', label: 'Vertical, Image'},
        {id: 'vertical-no-image', label: 'Vertical, No Image'},
        {id: 'vertical-plain', label: 'Vertical, Plain'},
        {id: 'horizontal-image', label: 'Horizontal, Image', maxWidth: 1200}, // Figma rvt-card-profile, Breakpoint=Desktop, Orientation=Horizontal frame width
        {id: 'horizontal-no-image', label: 'Horizontal, No Image', maxWidth: 1200},
        {id: 'horizontal-plain', label: 'Horizontal, Plain', maxWidth: 1200}
      ],
      option: {id: 'style', label: 'Style', choices: [
        {id: 'outlined', label: 'Outlined'},
        {id: 'raised', label: 'Raised'}
      ]},
      html: (v, style) => {
        const id = v || 'vertical-image';
        const i = id.indexOf('-');
        return cardProfileEl(id.slice(0, i), id.slice(i + 1), style || 'outlined');
      },
      /* Sample links stay on the page. */
      wire: stage => stage.querySelectorAll('.rvt-card-profile a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
