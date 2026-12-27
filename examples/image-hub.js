/* Rivet 3 Guide: Image hub example (dochub page #image-hub).
   Builds the example's markup (demos['image-hub'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-image-hub example: a figure with the intro first, then the images in the order they appear, then the caption.
     Landscape and Single share one set of photos, Portrait has its own (a main photo that crops well to a tall shape). */
  const IMAGE_HUB = {
    wide: {
      intro: 'Every spring, thousands of Hoosiers cross the stage at <a href="#">commencement</a> and step into what comes next. <a href="#">Explore our degree programs</a>.',
      caption: 'Photos: Indiana University. Graduates celebrate commencement in Bloomington.',
      main: {src: 'img/layout-details-commencement.webp', alt: 'Two graduates in caps and gowns hug at commencement in Memorial Stadium.'},
      small: [
        {src: 'img/layout-details-stadium.webp', alt: 'Graduates in caps and gowns walk into Memorial Stadium for commencement.'},
        {src: 'img/layout-details-diploma.webp', alt: 'A smiling graduate holds up a crimson Indiana University diploma cover.'}
      ]
    },
    tall: {
      intro: 'Game days bring the whole campus together at <a href="#">Memorial Stadium</a>, from the first kickoff to the last play. <a href="#">Learn more about IU sports</a>.',
      caption: 'Photos: Indiana University. Indiana football at Memorial Stadium.',
      main: {src: 'img/billboard-example.jpg', alt: 'An Indiana football player in a crimson number 80 jersey points ahead during a game.'},
      small: [
        {src: 'img/hero-statement-helmet.jpg', alt: 'Close-up of an Indiana football player in a crimson helmet with a white face mask.'},
        {src: 'img/hero-statement-jersey.jpg', alt: 'An Indiana football player\u2019s crimson jersey and white glove as he points down the field.'}
      ]
    }
  };
  const imageHubEl = (layout, position) => {
    const d = IMAGE_HUB[layout === 'portrait' ? 'tall' : 'wide'];
    const img = (im, main) => `<img class="rvt-image-hub__img${main ? ' rvt-image-hub__img--main' : ''}" src="${esc(im.src)}" alt="${esc(im.alt)}">`;
    const small = layout === 'single' ? [] : d.small.map(im => img(im, false));
    const images = position === 'end' ? [...small, img(d.main, true)] : [img(d.main, true), ...small];
    const cls = layout === 'single' ? 'rvt-image-hub' : `rvt-image-hub rvt-image-hub--${layout}${position === 'end' ? ' rvt-image-hub--end' : ''}`;
    return `<figure class="${cls}">
      <p class="rvt-image-hub__intro">${d.intro}</p>
      <div class="rvt-image-hub__images">${images.join('')}</div>
      <figcaption class="rvt-image-hub__caption">${esc(d.caption)}</figcaption>
    </figure>`;
  };

    /* rvt-image-hub: Layout is the dropdown, with Position folded in (Landscape and Portrait have Start and End; Single has one image, so no position). */
    demos['image-hub'] = {
      maxWidth: 1488, // full content width: the 1536 page box minus the spacing/24 gutters (2026-12-20)
      variantLabel: 'Select layout', // the dropdown picks the Layout and Position
      variants: [
        {id: 'landscape-start', label: 'Landscape, Start'},
        {id: 'landscape-end', label: 'Landscape, End'},
        {id: 'portrait-start', label: 'Portrait, Start'},
        {id: 'portrait-end', label: 'Portrait, End'},
        {id: 'single', label: 'Single'}
      ],
      html: v => { const [layout, position] = (v || 'landscape-start').split('-'); return imageHubEl(layout, position || 'start'); },
      /* Sample links stay on the page. */
      wire: stage => stage.querySelectorAll('.rvt-image-hub a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
