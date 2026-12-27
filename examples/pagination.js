/* Rivet 3 Guide: Pagination example (dochub page #pagination).
   Builds the example's markup (demos['pagination'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* ---------- Card Grid Page (2026-12-05) ----------
     One page for browsing many items of one kind. Order (as in the layout): hero (Hero callout, on a Crimson section), featured card (Horizontal), card grid
     (section intro + five cards, so the last row is uneven), card grid 2 (section intro + three cards), pagination, then the footer block: related content (two cards), contact card, quick links, footer.
     "Card type" picks which cards fill both grids: Category (feature cards with images or stickers), Default, Event, News or Profile. Each card type is its own
     sample page with "fake real" IU Bloomington content. Card photos are decorative stand-ins from this guide (Jenn picks final images). */
  /* rvt-pagination, built from its Developer spec checklist: First, Back, Ellipsis, page numbers, Ellipsis, Forward, Last (First and Last icon-only, 2026-12-20). 32px items Desktop and Mobile (2026-12-10). */
  const PG_ICON = {
    first: ['M0.585785 8.00015L7 14.4144L8.41421 13.0002L3.41421 8.00015L8.41421 3.00015L7 1.58594L0.585785 8.00015Z', 'M6.58578 8.00015L13 14.4144L14.4142 13.0002L9.41421 8.00015L14.4142 3.00015L13 1.58594L6.58578 8.00015Z'],
    back: ['M9.73661 0.854492L3.69005 8.00044L9.73661 15.1464L11.2634 13.8545L6.30995 8.00044L11.2634 2.14638L9.73661 0.854492Z'],
    ellipsis: ['M4 8C4 9.10457 3.10457 10 2 10C0.895431 10 0 9.10457 0 8C0 6.89543 0.895431 6 2 6C3.10457 6 4 6.89543 4 8Z', 'M10 8C10 9.10457 9.10457 10 8 10C6.89543 10 6 9.10457 6 8C6 6.89543 6.89543 6 8 6C9.10457 6 10 6.89543 10 8Z', 'M14 10C15.1046 10 16 9.10457 16 8C16 6.89543 15.1046 6 14 6C12.8954 6 12 6.89543 12 8C12 9.10457 12.8954 10 14 10Z'],
    forward: ['M6.26341 15.1464L12.31 8.00043L6.26341 0.854492L4.73663 2.14638L9.69007 8.00043L4.73663 13.8545L6.26341 15.1464Z'],
    last: ['M9.41418 8.00015L2.99997 1.58594L1.58575 3.00015L6.58576 8.00015L1.58575 13.0002L2.99997 14.4144L9.41418 8.00015Z', 'M15.4142 8.00015L8.99997 1.58594L7.58575 3.00015L12.5858 8.00015L7.58576 13.0002L8.99997 14.4144L15.4142 8.00015Z']
  };
  const PG_ICON12 = {
    first: ['M7.03906 2.25L3.28906 6L7.03906 9.75L5.625 11.1641L0.460938 6L5.625 0.835938L7.03906 2.25Z', 'M11.5391 2.25L7.78906 6L11.5391 9.75L10.125 11.1641L4.96094 6L10.125 0.835938L11.5391 2.25Z'],
    back: ['M9.10156 1.77148L5.52246 6.00098L9.10156 10.2305L7.57422 11.5215L2.90332 6.00098L7.57422 0.480469L9.10156 1.77148Z'],
    ellipsis: ['M3 6C3 6.82843 2.32843 7.5 1.5 7.5C0.671573 7.5 0 6.82843 0 6C0 5.17157 0.671573 4.5 1.5 4.5C2.32843 4.5 3 5.17157 3 6Z', 'M7.5 6C7.5 6.82843 6.82843 7.5 6 7.5C5.17157 7.5 4.5 6.82843 4.5 6C4.5 5.17157 5.17157 4.5 6 4.5C6.82843 4.5 7.5 5.17157 7.5 6Z', 'M12 6C12 6.82843 11.3284 7.5 10.5 7.5C9.67157 7.5 9 6.82843 9 6C9 5.17157 9.67157 4.5 10.5 4.5C11.3284 4.5 12 5.17157 12 6Z'],
    forward: ['M9.09668 6.00098L4.42578 11.5215L2.89844 10.2305L6.47656 6.00098L2.89844 1.77148L4.42578 0.480469L9.09668 6.00098Z'],
    last: ['M11.5391 6L6.375 11.1641L4.96094 9.75L8.71094 6L4.96094 2.25L6.375 0.835938L11.5391 6Z', 'M7.03906 6L1.875 11.1641L0.460938 9.75L4.21094 6L0.460938 2.25L1.875 0.835938L7.03906 6Z']
  };
  /* Both icon sizes are in the markup; CSS shows the 16px set from 768px up and the 12px set on phones. */
  const pgIcon = name => `<svg class="rvt-pagination__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">${PG_ICON[name].map(d => `<path d="${d}"/>`).join('')}</svg>`
    + `<svg class="rvt-pagination__icon rvt-pagination__icon--sm" viewBox="0 0 12 12" aria-hidden="true" focusable="false">${PG_ICON12[name].map(d => `<path d="${d}"/>`).join('')}</svg>`;
  /* Real-world order (2026-12-10): an Ellipsis shows only on a side where pages are skipped; First and Back are left out on page 1, Forward and Last on the last page. */
  const pgGap = `<li><span class="rvt-pagination__item rvt-pagination__item--gap">${pgIcon('ellipsis')}<span class="sr-only">More pages</span></span></li>`;
  const paginationEl = (current, pages, last, label) => { const atStart = current === 1, atEnd = current === last; return `<nav class="rvt-pagination" aria-label="${esc(label)}">
      <ul class="rvt-pagination__list" role="list">
        ${atStart ? '' : `<li><a class="rvt-pagination__item" href="#" aria-label="First page">${pgIcon('first')}</a></li>
        <li><a class="rvt-pagination__item" href="#" aria-label="Previous page">${pgIcon('back')}</a></li>`}
        ${pages[0] > 1 ? pgGap : ''}
        ${pages.map(n => n === current
          ? `<li><a class="rvt-pagination__item rvt-pagination__item--current" href="#" aria-current="page"><span class="sr-only">Page </span>${n}</a></li>`
          : `<li><a class="rvt-pagination__item" href="#"><span class="sr-only">Page </span>${n}</a></li>`).join('')}
        ${pages[pages.length - 1] < last ? pgGap : ''}
        ${atEnd ? '' : `<li><a class="rvt-pagination__item" href="#" aria-label="Next page">${pgIcon('forward')}</a></li>
        <li><a class="rvt-pagination__item" href="#" aria-label="Last page, page ${last}">${pgIcon('last')}</a></li>`}
      </ul>
    </nav>`; };
  /* Pagination example on its details page: a working row. Every item is a real link (href="?page=N"); the example stops the link and
     re-renders instead. The current page has aria-current="page"; a visually hidden live line tells screen readers the new page. */
  const PG_TOTAL = 12;
  const pgDemoEl = current => {
    const start = Math.max(1, Math.min(current - 1, PG_TOTAL - 2)), end = Math.min(PG_TOTAL, start + 2); // three numbers max
    const pages = Array.from({length: end - start + 1}, (_, k) => start + k);
    const a = (go, cls, label, inner, key) => {
      const off = go === current;
      return `<li><a class="rvt-pagination__item${cls}" href="?page=${go}" data-pg="${go}" data-pg-key="${key}" aria-label="${label}"${off ? ' aria-disabled="true"' : ''}>${inner}</a></li>`;
    };
    const gap = `<li><span class="rvt-pagination__item rvt-pagination__item--gap">${pgIcon('ellipsis')}<span class="sr-only">More pages</span></span></li>`;
    return `<nav class="rvt-pagination" aria-label="Events, pages">
      <ul class="rvt-pagination__list" role="list">
        ${current === 1 ? '' : a(1, '', 'First page', pgIcon('first'), 'first')}
        ${current === 1 ? '' : a(current - 1, '', 'Previous page', pgIcon('back'), 'back')}
        ${start > 1 ? gap : ''}
        ${pages.map(n => n === current
          ? `<li><a class="rvt-pagination__item rvt-pagination__item--current" href="?page=${n}" data-pg="${n}" data-pg-key="p${n}" aria-current="page"><span class="sr-only">Page </span>${n}</a></li>`
          : `<li><a class="rvt-pagination__item" href="?page=${n}" data-pg="${n}" data-pg-key="p${n}"><span class="sr-only">Page </span>${n}</a></li>`).join('')}
        ${end < PG_TOTAL ? gap : ''}
        ${current === PG_TOTAL ? '' : a(current + 1, '', 'Next page', pgIcon('forward'), 'forward')}
        ${current === PG_TOTAL ? '' : a(PG_TOTAL, '', `Last page, page ${PG_TOTAL}`, pgIcon('last'), 'last')}
      </ul>
    </nav>
    <p class="sr-only" aria-live="polite" data-pg-status></p>`;
  };
  function wirePgDemo(stage) {
    stage.addEventListener('click', e => {
      const link = e.target.closest('a[data-pg]');
      if (!link || !stage.contains(link)) return;
      e.preventDefault();
      if (link.getAttribute('aria-disabled') === 'true' || link.hasAttribute('aria-current')) return;
      const go = +link.dataset.pg, key = link.dataset.pgKey;
      stage.innerHTML = pgDemoEl(go);
      /* Keep the keyboard where the reader was: on the arrow or First/Last they used, or on the new current page. */
      /* If that control is now gone (First/Back on page 1, Forward/Last on the last page), focus moves to the current page. */
      const again = (/^p\d+$/.test(key) ? null : stage.querySelector(`[data-pg-key="${key}"]`)) || stage.querySelector('[aria-current="page"]');
      if (again) again.focus();
      stage.querySelector('[data-pg-status]').textContent = `Page ${go} of ${PG_TOTAL}`;
    });
  }

    /* rvt-pagination: one working row of event listing pages (12 pages). No type dropdown: Breakpoint is responsive and the item types
       (page number, First and Last, Back and Forward, Ellipsis) are the parts of one row. Page 1 is current on every visit.
       Shows at most three page numbers around the current page; an Ellipsis appears only on a side where pages are skipped. */
    demos.pagination = {
      maxWidth: 432, // Figma Desktop row is 401 (14px text, spacing/4 icon gap since 2026-12-10; was 417) (32px items, spacing/4 apart, 3 numbers max, no gap beside the Ellipsis); browsers set First/Last a few px wider than Figma, so a little room keeps the row on one line (2026-12-10)
      html: () => pgDemoEl(1),
      wire: wirePgDemo
    };
