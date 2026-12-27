/* Rivet 3 Guide: Avatar example (dochub page #avatar).
   Builds the example's markup (demos['avatar'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-avatar example. The IU trident is the lockup mark's trident path, cropped to its own 27 x 34 box. */
  const AVATAR_SIZES = [32, 40, 48, 56, 64, 80, 96, 128, 160, 224];
  const TRIDENT = 'M25 11.5V14H27V28.5H23V9.5H25V7H16V9.5H18V28.5H14V14H16V11.5H7V14H9V30.5L12.5 34H18V37.5H16V41H25V37.5H23V34H28.5L32 30.5V14H34V11.5H25Z';
  const avatarEl = (layout, n) => {
    const cls = `rvt-avatar rvt-avatar--${n}`;
    if (layout === 'initials') return `<span class="${cls}" role="img" aria-label="Ava Carter"><span class="rvt-avatar__initials" aria-hidden="true">AC</span></span>`;
    if (layout === 'no-image') return `<span class="${cls}" role="img" aria-label="No profile photo"><svg viewBox="7 7 27 34" aria-hidden="true" focusable="false"><path d="${TRIDENT}"/></svg></span>`;
    return `<span class="${cls}"><img src="img/avatar-example.jpg" width="600" height="600" alt="Ava Carter"></span>`;
  };

    /* rvt-avatar: Layout is the variant (Image, No Image, Initials, in Figma order). Every size sits inline in one row, smallest first.
       The row (32 + 40 + 48 + 64 + 80 + 96 + 128 + 160 + 224px with spacing/16 between) is 1000px, so all nine fit the dochub content column (no Breakpoint=Desktop frame). */
    demos.avatar = {
      maxWidth: 1000, // all nine sizes in one row, spacing/16 apart (avatars have no Breakpoint=Desktop frame)
      variants: [
        {id: 'image', label: 'Image'},
        {id: 'no-image', label: 'No Image'},
        {id: 'initials', label: 'Initials'}
      ],
      html: v => `<p class="rvt-avatar-row">${AVATAR_SIZES.map(n => avatarEl(v, n)).join('')}</p>`
    };
