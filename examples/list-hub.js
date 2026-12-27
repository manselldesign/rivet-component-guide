/* Rivet 3 Guide: List hub example (dochub page #list-hub).
   Builds the example's markup (demos['list-hub'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); P, P12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-list-hub example content: IU Bloomington degrees and majors with the degree level as the badge (Default, links), and what you need to apply (Checklist).
     Every item shows every optional part (tag, description, two metadata lines, a badge), the same parts on every item. */
  const LIST_HUB = {
    links: {
      eyebrow: 'Degrees and majors',
      items: [
        {tag: 'Kelley School of Business', title: 'Finance', desc: 'Learn how companies raise, invest and manage money, with hands-on work in Kelley’s trading room.', meta: [['Degree:', 'B.S. in Business'], ['Format:', 'On campus']], badge: 'Bachelor’s'},
        {tag: 'Luddy School of Informatics, Computing, and Engineering', title: 'Computer Science', desc: 'Build software, study algorithms and pick a focus like AI, security or systems.', meta: [['Degree:', 'B.S.'], ['Format:', 'On campus']], badge: 'Bachelor’s'},
        {tag: 'The Media School', title: 'Journalism', desc: 'Report, write and produce stories for IU Student Media from your first semester.', meta: [['Degree:', 'B.A. in Journalism'], ['Format:', 'On campus']], badge: 'Bachelor’s'},
        {tag: 'O’Neill School of Public and Environmental Affairs', title: 'Public Affairs', desc: 'Prepare to lead in government and nonprofits, with a concentration you choose.', meta: [['Degree:', 'M.P.A.'], ['Format:', 'On campus']], badge: 'Master’s'},
        {tag: 'Jacobs School of Music', title: 'Music Performance', desc: 'Train with Jacobs faculty and perform in recitals, ensembles and operas each year.', meta: [['Degree:', 'D.M.'], ['Format:', 'On campus']], badge: 'Doctoral'}
      ]
    },
    checklist: {
      eyebrow: 'What you need to apply',
      items: [
        {tag: 'Application', title: 'Common App or Apply Indiana application', desc: 'Pick one. IU reads both the same way.', meta: [['Early action:', 'November 1'], ['Regular:', 'February 1']], badge: 'Required'},
        {tag: 'Academics', title: 'High school transcript', desc: 'Your counselor sends it, or you can upload an unofficial copy for now.', meta: [['Send by:', 'Your deadline'], ['From:', 'Your school']], badge: 'Required'},
        {tag: 'Writing', title: 'Personal essay', desc: 'One essay of up to 400 words about why you want to come to IU.', meta: [['Length:', 'Up to 400 words'], ['Where:', 'Your application']], badge: 'Required'},
        {tag: 'Fee', title: 'Application fee or fee waiver', desc: 'Pay online, or ask your counselor for a waiver if the fee is a hardship.', meta: [['Fee:', '$65'], ['Waivers:', 'Available']], badge: 'Required'},
        {x: true, tag: 'Testing', title: 'SAT or ACT scores', desc: 'IU Bloomington is test-optional. Send scores only if you want them considered.', meta: [['Policy:', 'Test-optional'], ['Send by:', 'Your deadline']], badge: 'Optional'}
      ]
    },
    toc: ['Admission requirements', 'How to apply', 'Deadlines', 'Cost and financial aid', 'Visit campus'],
    text: {kicker: 'Academics', headline: 'Find your program', lede: 'Browse IU Bloomington degrees by school and level, from bachelor’s to doctoral.', link: 'See all programs'},
    image: {src: 'img/layout-details-nursing-study.webp', alt: 'Four IU nursing students in crimson scrubs study together at a table by a sunny window.'}
  };
  const listHubItem = (it, checklist, compact) => {
    const parts = `${it.desc ? `<p class="rvt-list-hub__desc">${esc(it.desc)}</p>` : ''}
        ${it.meta ? `<dl class="rvt-list-hub__meta">${it.meta.map(m => `<div><dt>${esc(m[0])}</dt> <dd>${esc(m[1])}</dd></div>`).join('')}</dl>` : ''}
        ${it.badge ? `<div class="rvt-list-hub__badges"><span class="rvt-badge">${esc(it.badge)}</span></div>` : ''}`;
    const tag = it.tag ? `<p class="rvt-list-hub__tag">${esc(it.tag)}</p>` : '';
    if (checklist) return `<li class="rvt-list-hub__item">${tag}
        <div class="rvt-list-hub__head"><span class="rvt-list-hub__marker${it.x ? ' rvt-list-hub__marker--x' : ''}" aria-hidden="true"><svg viewBox="0 0 ${compact ? '12 12' : '16 16'}" focusable="false"><path d="${(compact ? P12 : P)[it.x ? 'close' : 'check']}"/></svg></span><span class="rvt-list-hub__title"><span class="sr-only">${it.x ? 'Not needed: ' : 'Needed: '}</span>${esc(it.title)}</span></div>
        ${parts}</li>`;
    return `<li class="rvt-list-hub__item">${tag}
        <a class="rvt-list-hub__link" href="#"><span class="rvt-list-hub__arrow" aria-hidden="true"><svg viewBox="0 0 ${compact ? '12 12' : '16 16'}" focusable="false"><path d="${compact ? P12.arrowRight : P.arrowRight}"/></svg></span><span class="rvt-list-hub__label">${esc(it.title)}</span></a>
        ${parts}</li>`;
  };
  /* layout: single | image | text | toc; checklist: Type=Checklist; compact: Spacing=Compact. */
  const listHubEl = (layout, checklist, compact) => {
    const cls = `rvt-list-hub${layout === 'image' || layout === 'text' ? ' rvt-list-hub--split' : ''}${layout === 'toc' ? ' rvt-list-hub--toc' : ''}${checklist ? ' rvt-list-hub--checklist' : ''}${compact ? ' rvt-list-hub--compact' : ''}`;
    if (layout === 'toc') return `<div class="rvt-list-hub-wrap"><nav class="${cls}" aria-labelledby="lh-eyebrow">
      <p class="rvt-list-hub__eyebrow" id="lh-eyebrow">On this page</p>
      <ul class="rvt-list-hub__items">${LIST_HUB.toc.map(t => `<li class="rvt-list-hub__item"><a class="rvt-list-hub__link" href="#"><span class="rvt-list-hub__arrow" aria-hidden="true"><svg viewBox="0 0 12 12" focusable="false"><path d="${P12.arrowRight}"/></svg></span><span class="rvt-list-hub__label">${esc(t)}</span></a></li>`).join('')}</ul>
    </nav></div>`;
    const data = checklist ? LIST_HUB.checklist : LIST_HUB.links;
    const list = `<div class="rvt-list-hub__list">
        <p class="rvt-list-hub__eyebrow" id="lh-eyebrow">${esc(data.eyebrow)}</p>
        <ul class="rvt-list-hub__items" aria-labelledby="lh-eyebrow">${data.items.map(it => listHubItem(it, checklist, compact)).join('')}</ul>
      </div>`;
    const lead = layout === 'image'
      ? `<figure class="rvt-list-hub__media"><img src="${LIST_HUB.image.src}" alt="${esc(LIST_HUB.image.alt)}" width="1320" height="660"></figure>`
      : layout === 'text'
        ? `<div class="rvt-list-hub__intro"><div class="rvt-list-hub__intro-text"><p class="rvt-list-hub__kicker">${esc(LIST_HUB.text.kicker)}</p><h3 class="rvt-list-hub__headline">${esc(LIST_HUB.text.headline)}</h3><p class="rvt-list-hub__lede">${esc(LIST_HUB.text.lede)}</p></div>
          <a class="rvt-link rvt-link--normal rvt-link--lg" href="#">${esc(LIST_HUB.text.link)}<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P.arrowRight}"/></svg></a></div>`
        : '';
    const tagName = checklist ? 'section' : 'nav';
    return `<div class="rvt-list-hub-wrap"><${tagName} class="${cls}" aria-labelledby="lh-eyebrow">${lead}${list}</${tagName}></div>`;
  };

    /* rvt-list-hub: Layout and Type share the type dropdown (Figma order: Single list hub, Image with links, Text with links, TOC, then the three Checklist layouts;
       TOC has no Checklist). Size (Default, Compact) is the radio. Capped at each Figma Breakpoint=Desktop frame: 1400px, except Single list hub Compact (480px)
       and TOC (800px). */
    demos['list-hub'] = {
      maxWidth: 920, // text width, like the Details Page layout (Figma Desktop frame is 1400px)
      variantLabel: 'Select type',
      variants: [
        {id: 'single', label: 'Single list hub', maxWidthByOption: {compact: 480}}, // Figma Breakpoint=Desktop, Single list hub, Spacing=Compact frame: 480px
        {id: 'image', label: 'Image with links'},
        {id: 'text', label: 'Text with links'},
        {id: 'toc', label: 'Table of contents', maxWidth: 800}, // Figma Breakpoint=Desktop, Layout=TOC frame: 800px (both spacings)
        {id: 'single-checklist', label: 'Single list hub, Checklist', maxWidthByOption: {compact: 480}},
        {id: 'image-checklist', label: 'Image with links, Checklist'},
        {id: 'text-checklist', label: 'Text with links, Checklist'}
      ],
      option: {id: 'size', label: 'Spacing', choices: [
        {id: 'default', label: 'Normal'},
        {id: 'compact', label: 'Compact'}
      ]},
      html: (v, size) => { const [layout, type] = (v || 'single').split('-'); return listHubEl(layout, type === 'checklist', size === 'compact'); },
      /* Sample links stay on the page. */
      wire: stage => stage.querySelectorAll('.rvt-list-hub a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
