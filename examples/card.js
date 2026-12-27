/* Rivet 3 Guide: Card example (dochub page #card).
   Builds the example's markup (demos['card'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); P, icon12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-card example: one card per Layout, each with IU student-services copy (Image = student football tickets, reusing the billboard photo;
     Sticker = bike registration with the rivet-stickers bike; Plain = the FAFSA priority date). Every part is shown: Featured badge, eyebrow, description,
     list, metadata and tags. The photo sits beside a title that already says what it shows, so its alt text is empty. */
  const BIKE = {fill: 'M54.5 19a4.5 4.5 0 0 1 0 9H53v-2h1.5a2.5 2.5 0 0 0 0-5H43.496l7.623 18.421A9.997 9.997 0 0 1 54 39c5.523 0 10 4.477 10 10s-4.477 10-10 10-10-4.477-10-10a9.998 9.998 0 0 1 5.27-8.813l-2.997-7.246-12.067 10.342A9.954 9.954 0 0 1 36 49c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10c1.481 0 2.888.322 4.152.9L24.4 26H21v-2h10.303l3.252 2.168-1.11 1.664L30.697 26h-4.132l6.475 15.648 12.428-10.652L40.504 19H54.5Z', art: 'M54.5 19H40.504l4.964 11.996L33.04 41.648 26.565 26h4.132l2.748 1.832 1.11-1.664L31.303 24H21v2h3.4l5.752 13.9A9.964 9.964 0 0 0 26 39c-5.523 0-10 4.477-10 10s4.477 10 10 10 10-4.477 10-10a9.954 9.954 0 0 0-1.794-5.717l12.067-10.342 2.998 7.246A9.998 9.998 0 0 0 44 49c0 5.523 4.477 10 10 10s10-4.477 10-10-4.477-10-10-10a9.997 9.997 0 0 0-2.881.421L43.496 21H54.5a2.5 2.5 0 0 1 0 5H53v2h1.5a4.5 4.5 0 0 0 0-9Zm-4.46 23.047 3.036 7.335 1.848-.764-3.035-7.336a8 8 0 1 1-1.848.765Zm-18.664 1.028-6.027 5.166 1.302 1.518 6.027-5.166a8 8 0 1 1-1.302-1.518Z'};
  const CARDS = {
    image: {eyebrow: 'Athletics', title: 'Get your student season tickets for football',
      desc: 'Full-time Bloomington students can buy one pass that covers every home game. Passes go on sale in early summer.',
      list: ['All home games at Memorial Stadium', 'Seats in the student section', 'Tickets on your phone'],
      meta: 'Starts Sep 5', tags: ['Athletics', 'Students', 'Tickets']},
    sticker: {eyebrow: 'Transportation', title: 'Register your bike before you bring it to campus',
      desc: 'Registration is free and helps campus police return a lost or stolen bike. It takes about five minutes online.',
      list: ['Free for students and staff', 'Get a permit sticker for your frame', 'Update it if you sell your bike'],
      meta: 'Open year-round', tags: ['Transportation', 'Students', 'Free']},
    plain: {eyebrow: 'Financial aid', title: 'File your FAFSA by the April 15 priority date',
      desc: 'Students who file by the priority date are considered for the most grants and scholarships. You can update it later.',
      list: ['Have your tax information ready', 'Add IU to your list of schools', 'Watch your IU email for next steps'],
      meta: 'Due Apr 15', tags: ['Financial aid', 'Deadlines']}
  };
  const cardMedia = layout => layout === 'image'
    ? `<div class="rvt-card__media"><img class="rvt-card__image" src="img/billboard-example.jpg" width="900" height="900" alt=""></div>`
    : layout === 'sticker'
      ? `<div class="rvt-card__media"><span class="rvt-card__sticker"><svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><path class="fill" d="${BIKE.fill}"/><path class="art" d="${BIKE.art}"/></svg></span></div>`
      : '';
  const cardEl = (orientation, layout, size, style) => {
    const c = CARDS[layout];
    const compact = size === 'compact';
    return `<article class="rvt-card rvt-card--${orientation} rvt-card--${layout} rvt-card--${style}${compact ? ' rvt-card--compact' : ''}">
      ${cardMedia(layout)}
      <div class="rvt-card__body">
        <div class="rvt-card__main">
        <span class="rvt-badge rvt-card__featured">Featured</span>
        <p class="rvt-card__eyebrow">${esc(c.eyebrow)}</p>
        <div class="rvt-card__head">
          <h3 class="rvt-card__title"><a class="rvt-card__link" href="#card"><span class="rvt-card__link-text">${esc(c.title)}</span></a></h3>
          <span class="rvt-card__arrow" aria-hidden="true">${compact ? icon12('arrowRight') : `<svg viewBox="0 0 16 16" focusable="false"><path d="${P.arrowRight}"/></svg>`}</span>
        </div>
        <p class="rvt-card__desc">${esc(c.desc)}</p>
        <ul class="rvt-card__list">${c.list.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>
        <div class="rvt-card__foot">
          <p class="rvt-card__meta">${esc(c.meta)}</p>
          <ul class="rvt-card__tags" aria-label="Tags">${c.tags.map(t => `<li class="rvt-badge rvt-badge--subtle">${esc(t)}</li>`).join('')}</ul>
        </div>
      </div>
    </article>`;
  };

    /* rvt-card: Orientation and Layout share the type dropdown (Figma order: Vertical then Horizontal; Image, Sticker, Plain); Style (Outlined, Raised) is the radio.
       Every type shows both spacings, Normal then Compact, labelled underneath. Vertical cards sit side by side: two 440px Breakpoint=Desktop frames, spacing/responsive/xs apart (912px).
       Horizontal cards stack, each capped at its 1200px Breakpoint=Desktop frame. */
    demos.card = {
      maxWidth: 912, // two Figma rvt-card, Breakpoint=Desktop, Orientation=Vertical frames (440px) spacing/responsive/xs apart
      variants: [
        {id: 'vertical-image', label: 'Vertical, Image'},
        {id: 'vertical-sticker', label: 'Vertical, Sticker'},
        {id: 'vertical-plain', label: 'Vertical, Plain'},
        {id: 'horizontal-image', label: 'Horizontal, Image', maxWidth: 1200}, // Figma rvt-card, Breakpoint=Desktop, Orientation=Horizontal frame width
        {id: 'horizontal-sticker', label: 'Horizontal, Sticker', maxWidth: 1200},
        {id: 'horizontal-plain', label: 'Horizontal, Plain', maxWidth: 1200}
      ],
      option: {id: 'style', label: 'Style', choices: [
        {id: 'outlined', label: 'Outlined'},
        {id: 'raised', label: 'Raised'}
      ]},
      html: (v, style) => {
        const [orientation, layout] = (v || 'vertical-image').split('-');
        return `<ul class="rvt-card-set rvt-card-set--${orientation}">${['default', 'compact'].map(size => `<li class="rvt-card-set__item">${cardEl(orientation, layout, size, style || 'outlined')}<span class="rvt-card-set__label" aria-hidden="true">${size === 'compact' ? 'Compact' : 'Normal'}</span></li>`).join('')}</ul>`;
      },
      /* Sample links stay on the page. */
      wire: stage => stage.querySelectorAll('.rvt-card__link').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
