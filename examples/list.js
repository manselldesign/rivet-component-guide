/* Rivet 3 Guide: List example (dochub page #list).
   Builds the example's markup (demos['list'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-list sample content and builder. A parent with nested items is written [parent, [children]]; the nested list sits inside the parent's <li>. */
  const LIST_SAMPLES = {
    unordered: ['Your Crimson Card or another photo ID', ['Your IU username and passphrase', ['Set up Duo two-step login before you arrive', 'Bring the phone you use for Duo']], 'Comfortable shoes for the campus tour'],
    ordered: ['Accept your offer of admission', ['Complete the housing application', ['Rank your top three residence halls', 'Choose a roommate or ask to be matched']], 'Watch your email for your room assignment'],
    plain: ['Office of Admissions, 940 E. Seventh St.', ['Monday to Friday, 8 a.m. to 5 p.m.', ['Open until 7 p.m. during orientation week', 'Closed on university holidays']], 'Saturday visits by appointment'],
    inline: ['Admissions', 'Financial aid', 'Housing', 'Dining', 'Advising', 'Career services'],
    definition: [
      ['Credit hour', 'A unit that measures your time in class. Most courses are three credit hours, about three hours in class each week.'],
      ['Major', 'Your main area of study. You can explore before you declare one, as long as you declare by the end of your second year.'],
      ['Minor', 'A second area of study with fewer required courses. Many students add one to round out their major.'],
      ['Prerequisite', 'A course you need to finish before you can enroll in a more advanced one.']
    ]
  };
  const listItems = (items, tag) => items.map(it => Array.isArray(it)
    ? `<li>${esc(it[0])}<${tag}>${it[1].map(t => `<li>${esc(t)}</li>`).join('')}</${tag}></li>`
    : `<li>${esc(it)}</li>`).join('');
  const listEl = (kind, size, alert) => {
    const cls = `rvt-list${size === 'lg' ? '' : ` rvt-list--${size}`}${alert ? ' rvt-list--alert' : ''}${['plain', 'inline', 'definition'].includes(kind) ? ` rvt-list--${kind}` : ''}`;
    if (kind === 'definition') return `<dl class="${cls}">${LIST_SAMPLES.definition.map(([t, d]) => `<div class="rvt-list__pair"><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>`;
    const tag = kind === 'ordered' ? 'ol' : 'ul';
    return `<${tag} class="${cls}"${kind === 'inline' ? ' aria-label="Topics"' : ''}>${listItems(LIST_SAMPLES[kind], tag)}</${tag}>`;
  };

    /* rvt-list: List type is the dropdown (Unordered, Ordered, Plain, Inline, Definition, in Figma order) and the Size radio picks Small, Medium or Large.
       Medium Unordered, Ordered and Plain also come in the Alert type, so the stage stacks Default, then Alert, each with a small label under it.
       Capped at the Figma Desktop frame width (every Breakpoint=Desktop variant is 704px). */
    demos.list = {
      maxWidth: 704, // Figma rvt-list, Breakpoint=Desktop frame width (all Desktop variants)
      variantLabel: 'Select list type', // the dropdown picks the List type
      variants: [
        {id: 'unordered', label: 'Unordered'},
        {id: 'ordered', label: 'Ordered'},
        {id: 'plain', label: 'Plain'},
        {id: 'inline', label: 'Inline'},
        {id: 'definition', label: 'Definition'}
      ],
      option: {id: 'size', label: 'Size', choices: [
        {id: 'sm', label: 'X-small'},
        {id: 'md', label: 'Small'},
        {id: 'lg', label: 'Medium'}
      ]},
      html: (kind, size) => {
        kind = kind || 'unordered'; size = size || 'sm';
        const withAlert = size === 'md' && ['unordered', 'ordered', 'plain'].includes(kind);
        if (!withAlert) return listEl(kind, size, false);
        return `<div class="rvt-list-stack">${[false, true].map(alert =>
          `<figure class="rvt-list-example">${listEl(kind, size, alert)}<figcaption class="rvt-list-example__label" aria-hidden="true">${alert ? 'Alert' : 'Default'}</figcaption></figure>`).join('')}</div>`;
      }
    };
