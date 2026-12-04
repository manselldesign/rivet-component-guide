/* Site Checker Idea (prototype)
   One page, content and content strategy only. Flow:
   1. Get the page: the Cloudflare Worker fetches it (browsers can't load another site's HTML), or the person pastes the HTML.
   2. Pull the main content out into blocks (headings, paragraphs, lists, link lists, button-style links, images, quotes, tables).
   3. Run the rules in site-checker/rules.json in code.
   4. Ask Gemini (through the Worker) for the analysis, edits and checklist, grounded in the same rules and sources.
   5. Check every edit for content integrity (no new numbers, no dropped links, no banned phrases, no lost content) and hold back any that fail.
   6. Render the results with the guide's own styles, and the before and after pages with the guide's own components (frame mode).
   Helpers from index.html come in through window.RivetGuide, set just before route(). */
(() => {
  const BASE = 'site-checker/';
  const STORE = 'rvt-site-checker-last';
  let config = null, rulesDoc = null;
  let state = null; // {url, siteName, title, before, after, edits, findings, ai, model}
  const RG = () => window.RivetGuide;

  /* ---------- small helpers ---------- */
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const plain = html => { const d = new DOMParser().parseFromString(`<body>${html || ''}</body>`, 'text/html'); return (d.body.textContent || '').replace(/\s+/g, ' ').trim(); };
  const words = s => (String(s).match(/\S+/g) || []).length;
  const sentences = s => String(s).split(/(?<=[.!?])\s+(?=["“‘(]?[A-Z0-9])/).map(x => x.trim()).filter(Boolean);
  const cleanInline = html => (window.DOMPurify ? DOMPurify.sanitize(String(html || ''), {ALLOWED_TAGS: ['a', 'strong', 'em'], ALLOWED_ATTR: ['href']}) : esc(plain(html)))
    .replace(/href="(?!https?:)[^"]*"/g, 'href="#"');
  const hrefsOf = html => [...String(html || '').matchAll(/<a href="([^"]*)"/g)].map(m => m[1]);
  const numbersOf = s => (String(s).match(/\d[\d,.:/]*/g) || []).map(n => n.replace(/[.,:/]+$/, ''));
  const normHref = h => String(h || '').replace(/#.*$/, '').replace(/\/(index\.html?)?$/, '').toLowerCase();
  const loadJson = async path => { const r = await fetch(BASE + path, {cache: 'no-store'}); if (!r.ok) throw new Error(path + ' ' + r.status); return r.json(); };
  async function ensureConfig() {
    if (!rulesDoc) rulesDoc = await loadJson('rules.json');
    if (!config) { try { config = await loadJson('config.json'); } catch (e) { config = {workerUrl: ''}; } }
  }
  const ruleById = id => (rulesDoc.rules || []).find(r => r.id === id);
  const sourceLinks = ids => (ids || []).filter(id => rulesDoc.sources[id]).map(id => {
    const s = rulesDoc.sources[id];
    return `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.group === 'NN/g' ? 'NN/g: ' + s.label : s.group === 'Site Builder' ? 'Site Builder: ' + s.label : s.label)}</a>`;
  }).join(', ');
  const worker = () => String((config && config.workerUrl) || '').replace(/\/+$/, '');

  /* ---------- 1. Get the page ---------- */
  async function getPage(url) {
    if (!worker()) throw new Error('The Worker isn’t connected yet, so the page can’t be fetched. Paste the page’s HTML below instead, or follow site-checker/worker/SETUP.md.');
    const r = await fetch(worker() + '/fetch', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({url})});
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || 'The page could not be fetched.');
    return data;
  }

  /* ---------- 2. Pull the main content into blocks ---------- */
  const BLOCK_TAGS = 'p,h1,h2,h3,h4,h5,h6,ul,ol,dl,img,picture,table,blockquote,figure,div,section,article,main,aside,header,footer,nav';
  function extract(html, pageUrl) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const abs = h => { try { const u = new URL(h, pageUrl); return /^https?:$/.test(u.protocol) ? u.href : ''; } catch (e) { return ''; } };
    const title = (doc.querySelector('title') ? doc.querySelector('title').textContent : '').replace(/\s+/g, ' ').trim();
    const metaD = doc.querySelector('meta[name="description"]');
    const metaS = doc.querySelector('meta[property="og:site_name"]');
    let host = ''; try { host = new URL(pageUrl).hostname; } catch (e) {}
    let root = doc.querySelector('main, [role="main"]');
    const fromBody = !root;
    if (!root) root = doc.querySelector('article') || doc.body;
    root.querySelectorAll('script,style,noscript,template,iframe,svg,canvas,form,dialog,.sr-only,.visually-hidden,.rvt-sr-only').forEach(n => n.remove());
    root.querySelectorAll('nav,aside,[role="navigation"],[role="complementary"],[role="search"],.rvt-breadcrumbs').forEach(n => n.remove());
    if (fromBody) root.querySelectorAll('header,footer,[role="banner"],[role="contentinfo"]').forEach(n => n.remove());

    const blocks = []; let n = 0;
    const nextId = () => 'b' + (++n);
    const textOf = el => (el.textContent || '').replace(/\s+/g, ' ').trim();
    const inline = node => {
      let s = '';
      node.childNodes.forEach(c => {
        if (c.nodeType === 3) { s += esc(c.data.replace(/\s+/g, ' ')); return; }
        if (c.nodeType !== 1) return;
        const t = c.tagName.toLowerCase();
        if (t === 'br') { s += ' '; return; }
        if (['ul', 'ol', 'img', 'picture', 'table', 'button'].includes(t) && t !== 'button') return;
        const inner = inline(c);
        if (t === 'a' && c.getAttribute('href')) { const h = abs(c.getAttribute('href')); s += h ? `<a href="${esc(h)}">${inner}</a>` : inner; return; }
        if ((t === 'strong' || t === 'b') && inner.trim()) { s += `<strong>${inner}</strong>`; return; }
        if ((t === 'em' || t === 'i') && inner.trim()) { s += `<em>${inner}</em>`; return; }
        s += inner;
      });
      return s.replace(/\s+/g, ' ');
    };
    const isCta = a => {
      const cls = (a.getAttribute('class') || '') + ' ' + (a.getAttribute('role') || '');
      return /(^|[\s_-])(btn|button|cta)([\s_-]|$)/i.test(cls) && textOf(a).length > 0 && textOf(a).length < 80 && !a.querySelector('p,h1,h2,h3,h4,h5,h6,ul,ol,div,img');
    };
    const pushCta = a => blocks.push({id: nextId(), type: 'cta', label: textOf(a), href: abs(a.getAttribute('href') || '')});
    const pushPara = el => {
      const kids = [...el.children];
      if (kids.length === 1 && kids[0].tagName === 'A' && isCta(kids[0]) && textOf(el) === textOf(kids[0])) return pushCta(kids[0]);
      const h = inline(el).trim();
      if (plain(h)) blocks.push({id: nextId(), type: 'para', html: h});
    };
    const pushImg = (img, caption) => {
      let src = img.getAttribute('src') || img.getAttribute('data-src') || '';
      if (!src || src.startsWith('data:')) { const ss = img.getAttribute('srcset') || img.getAttribute('data-srcset') || ''; if (ss) src = ss.split(',')[0].trim().split(/\s+/)[0]; }
      src = abs(src);
      const w = +img.getAttribute('width'), hh = +img.getAttribute('height');
      if (!src || (w && w <= 2) || (hh && hh <= 2)) return;
      blocks.push({id: nextId(), type: 'image', src, alt: img.hasAttribute('alt') ? img.getAttribute('alt').trim() : null, caption: caption || ''});
    };
    const pushList = (el, ordered) => {
      const lis = [...el.children].filter(c => c.tagName === 'LI');
      if (!lis.length) return;
      const id = nextId();
      const linkOnly = lis.length >= 2 && lis.every(li => { const a = li.querySelector('a[href]'); return a && textOf(a).length >= textOf(li).length * 0.9; });
      const items = [];
      lis.forEach(li => {
        if (linkOnly) { const a = li.querySelector('a[href]'); items.push({id: `${id}.${items.length + 1}`, html: esc(textOf(a)), href: abs(a.getAttribute('href'))}); return; }
        const h = inline(li).trim();
        if (plain(h)) items.push({id: `${id}.${items.length + 1}`, html: h});
        li.querySelectorAll(':scope > ul > li, :scope > ol > li').forEach(sub => { const s = inline(sub).trim(); if (plain(s)) items.push({id: `${id}.${items.length + 1}`, html: s, sub: true}); });
      });
      if (items.length) blocks.push({id, type: linkOnly ? 'links' : 'list', ordered: !!ordered, items});
    };
    const visit = el => {
      for (const ch of el.children) {
        const t = ch.tagName.toLowerCase();
        if (blocks.length > 260) return;
        if (/^h[1-6]$/.test(t)) { const h = inline(ch).trim(); if (plain(h)) blocks.push({id: nextId(), type: 'heading', level: +t[1], html: h}); continue; }
        if (t === 'p') { pushPara(ch); continue; }
        if (t === 'ul' || t === 'ol') { pushList(ch, t === 'ol'); continue; }
        if (t === 'dl') {
          const id = nextId(), items = [];
          ch.querySelectorAll('dt').forEach(dt => { const dd = dt.nextElementSibling; items.push({id: `${id}.${items.length + 1}`, html: `<strong>${inline(dt).trim()}</strong> ${dd && dd.tagName === 'DD' ? inline(dd).trim() : ''}`}); });
          if (items.length) blocks.push({id, type: 'list', ordered: false, items});
          continue;
        }
        if (t === 'img') { pushImg(ch); continue; }
        if (t === 'picture') { const img = ch.querySelector('img'); if (img) pushImg(img); continue; }
        if (t === 'figure') {
          const cap = ch.querySelector('figcaption') ? textOf(ch.querySelector('figcaption')) : '';
          const imgs = ch.querySelectorAll('img');
          if (imgs.length) { imgs.forEach(img => pushImg(img, cap)); continue; }
          const bq = ch.querySelector('blockquote');
          if (bq) { blocks.push({id: nextId(), type: 'quote', html: inline(bq).trim(), by: cap}); continue; }
          visit(ch); continue;
        }
        if (t === 'blockquote') { const h = inline(ch).trim(); if (plain(h)) blocks.push({id: nextId(), type: 'quote', html: h, by: ''}); continue; }
        if (t === 'table') {
          const rows = ch.querySelectorAll('tr').length;
          const head = [...ch.querySelectorAll('tr:first-child th, thead th')].map(textOf).filter(Boolean).slice(0, 6);
          blocks.push({id: nextId(), type: 'table', rows, html: esc(`Table with ${rows} rows${head.length ? ': ' + head.join(', ') : ''}`)});
          continue;
        }
        if (t === 'a' && isCta(ch)) { pushCta(ch); continue; }
        const direct = [...ch.childNodes].some(c => c.nodeType === 3 && c.data.trim());
        if (direct && !ch.querySelector(BLOCK_TAGS)) { pushPara(ch); continue; }
        visit(ch);
      }
    };
    visit(root);
    const text = blocks.map(b => b.type === 'list' || b.type === 'links' ? b.items.map(i => plain(i.html)).join(' ') : b.type === 'cta' ? b.label : b.type === 'image' || b.type === 'table' ? '' : plain(b.html)).join(' ');
    return {url: pageUrl, title, description: metaD ? (metaD.getAttribute('content') || '').trim() : '', siteName: metaS ? (metaS.getAttribute('content') || '').trim() : host, words: words(text), blocks};
  }

  /* ---------- 3. Rules in code ---------- */
  const VAGUE_LINK = /^(click here|here|learn more|read more|more|more info|more information|this link|link|details|continue|go|this page|find out more|see more|view more)[.!:]?$/i;
  const LONE_VERB = /^(explore|discover|learn|connect|engage|partner|go|click|start|submit|more|view|see)[.!]?$/i;
  const GENERIC_HEADING = /^(overview|introduction|intro|welcome|information|more information|more info|details|general information|other|other information|miscellaneous|resources|links|summary|additional information|important information)[.:]?$/i;
  const WELCOME = /^(welcome|this page|on this page|here you will|here you'll|thank you for visiting|this website|this site)\b/i;
  const sectionsOf = blocks => { const out = [[]]; blocks.forEach(b => { if (b.type === 'heading' && b.level <= 2 && out[out.length - 1].length) out.push([]); out[out.length - 1].push(b); }); return out; };
  const linksOf = blocks => {
    const out = [];
    blocks.forEach(b => {
      const add = (html, ctx) => [...String(html).matchAll(/<a href="([^"]*)">([\s\S]*?)<\/a>/g)].forEach(m => out.push({href: m[1], label: plain(m[2]), block: ctx}));
      if (b.type === 'links') b.items.forEach(i => out.push({href: i.href, label: plain(i.html), block: i.id}));
      else if (b.type === 'cta') out.push({href: b.href, label: b.label, block: b.id, cta: true});
      else if (b.type === 'list') b.items.forEach(i => add(i.html, i.id));
      else if (b.html) add(b.html, b.id);
    });
    return out;
  };
  const splitHalf = html => {
    if (/<[a-z]/i.test(html)) return null; // only split plain text, so no link or emphasis is cut in two
    const ss = sentences(plain(html));
    if (ss.length < 2) return null;
    const total = words(ss.join(' ')); let acc = 0, cut = 1;
    for (let i = 0; i < ss.length - 1; i++) { acc += words(ss[i]); if (acc >= total / 2) { cut = i + 1; break; } cut = i + 1; }
    return [esc(ss.slice(0, cut).join(' ')), esc(ss.slice(cut).join(' '))];
  };

  function runRules(page) {
    const B = page.blocks, F = [];
    const add = (ruleId, status, note, blocks, extra) => F.push({ruleId, status, note: note || '', blocks: blocks || [], ...(extra || {})});
    const heads = B.filter(b => b.type === 'heading');
    const paras = B.filter(b => b.type === 'para');
    const links = linksOf(B);
    const imgs = B.filter(b => b.type === 'image');

    // one-h1
    const h1 = heads.filter(h => h.level === 1);
    if (h1.length === 1) add('one-h1', 'pass', 'One H1: “' + plain(h1[0].html) + '”');
    else if (!h1.length) add('one-h1', 'fail', 'No H1 found in the main content.');
    else add('one-h1', 'fail', `${h1.length} H1s found.`, h1.slice(1).map(h => h.id), {fixes: h1.slice(1).map(h => ({op: 'level', id: h.id, level: 2, why: 'Only the page title should be an H1.', rule: 'one-h1'}))});

    // heading-order
    { let prev = 0, prevFixed = 0; const bad = [], fixes = [];
      heads.forEach(h => {
        if (prev && h.level > prev + 1) { bad.push(h.id); const lvl = Math.min(h.level, prevFixed + 1); fixes.push({op: 'level', id: h.id, level: Math.max(2, lvl), why: `H${h.level} follows an H${prev}, so it skips a level.`, rule: 'heading-order'}); prevFixed = Math.max(2, lvl); }
        else prevFixed = h.level;
        prev = h.level;
      });
      add('heading-order', bad.length ? 'fail' : 'pass', bad.length ? `${bad.length} heading${bad.length > 1 ? 's skip' : ' skips'} a level.` : 'Headings go in order.', bad, {fixes}); }

    // heading-clear
    { const bad = heads.filter(h => GENERIC_HEADING.test(plain(h.html)) || plain(h.html).length > 70);
      add('heading-clear', bad.length ? 'warn' : 'pass', bad.length ? bad.map(h => '“' + plain(h.html) + '”').slice(0, 4).join(', ') : 'Headings are specific.', bad.map(h => h.id)); }

    // heading-density
    { let run = 0, start = null; const bad = [];
      B.forEach(b => {
        if (b.type === 'heading') { if (run > 300) bad.push(start); run = 0; start = b.id; return; }
        if (b.type === 'para' || b.type === 'quote') run += words(plain(b.html));
        if (b.type === 'list') run += words(b.items.map(i => plain(i.html)).join(' '));
        if (!start) start = b.id;
      });
      if (run > 300) bad.push(start);
      add('heading-density', bad.length ? 'warn' : 'pass', bad.length ? `${bad.length} stretch${bad.length > 1 ? 'es' : ''} of 300+ words without a heading.` : 'Text is broken up with headings.', bad.filter(Boolean)); }

    // front-load
    { const i1 = B.findIndex(b => b.type === 'heading' && b.level === 1);
      const first = B.slice(i1 + 1).find(b => b.type === 'para');
      if (!first) add('front-load', 'na', 'No intro paragraph found.');
      else { const t = plain(first.html), w = words(t), welcome = WELCOME.test(t);
        add('front-load', (w > 50 || welcome) ? 'warn' : 'pass', welcome ? 'The intro opens with a welcome or “this page”.' : w > 50 ? `The intro is ${w} words.` : `The intro is ${w} words and gets to the point.`, (w > 50 || welcome) ? [first.id] : []); } }

    // paragraph-length
    { const bad = paras.filter(p => words(plain(p.html)) > 80);
      add('paragraph-length', bad.length ? 'warn' : 'pass', bad.length ? `${bad.length} paragraph${bad.length > 1 ? 's run' : ' runs'} over 80 words.` : 'Paragraphs are short.', bad.map(p => p.id),
        {fixes: bad.map(p => { const parts = splitHalf(p.html); return parts ? {op: 'split', id: p.id, parts, why: `${words(plain(p.html))} words in one paragraph. Split where the idea changes.`, rule: 'paragraph-length'} : null; }).filter(Boolean)}); }

    // sentence-length
    { const all = paras.flatMap(p => sentences(plain(p.html)).map(s => ({s, id: p.id})));
      const avg = all.length ? all.reduce((a, x) => a + words(x.s), 0) / all.length : 0;
      const long = all.filter(x => words(x.s) > 40);
      const bad = avg > 25 || long.length;
      add('sentence-length', all.length ? (bad ? 'warn' : 'pass') : 'na', all.length ? `Average sentence: ${Math.round(avg)} words${long.length ? `; ${long.length} over 40` : ''}.` : 'No running text.', [...new Set(long.map(x => x.id))]); }

    // use-lists
    { const bad = paras.filter(p => { const t = plain(p.html); return (t.split(';').length - 1) >= 3 || ((t.split(',').length - 1) >= 5 && words(t) > 35); });
      add('use-lists', bad.length ? 'warn' : 'pass', bad.length ? `${bad.length} paragraph${bad.length > 1 ? 's pack' : ' packs'} a series into one sentence.` : 'Series are already lists or short.', bad.map(p => p.id)); }

    // page-length
    { const toc = B.slice(0, 8).some(b => b.type === 'links' || (b.type === 'heading' && /on this page/i.test(plain(b.html))));
      add('page-length', page.words > 1000 && !toc ? 'warn' : 'pass', page.words > 1000 ? (toc ? `${page.words} words, with an overview near the top.` : `${page.words} words and no overview near the top.`) : `${page.words} words.`); }

    // link-text, link-url-text, link-duplicates, link-groups
    { const vague = links.filter(l => VAGUE_LINK.test(l.label));
      add('link-text', vague.length ? 'fail' : (links.length ? 'pass' : 'na'), vague.length ? vague.slice(0, 5).map(l => '“' + l.label + '”').join(', ') : links.length ? 'Link labels say where they go.' : 'No links found.', [...new Set(vague.map(l => l.block))]);
      const urls = links.filter(l => /^(https?:\/\/|www\.)/i.test(l.label));
      add('link-url-text', urls.length ? 'warn' : (links.length ? 'pass' : 'na'), urls.length ? `${urls.length} link${urls.length > 1 ? 's show' : ' shows'} a raw web address.` : 'No raw web addresses as link text.', [...new Set(urls.map(l => l.block))]);
      const byLabel = {};
      links.forEach(l => { const k = l.label.toLowerCase(); if (!k) return; (byLabel[k] = byLabel[k] || {label: l.label, hrefs: new Set(), blocks: []}); byLabel[k].hrefs.add(normHref(l.href)); byLabel[k].blocks.push(l.block); });
      const dup = Object.values(byLabel).filter(x => x.hrefs.size > 1 && !VAGUE_LINK.test(x.label));
      add('link-duplicates', dup.length ? 'warn' : (links.length ? 'pass' : 'na'), dup.length ? dup.slice(0, 4).map(d => `“${d.label}” goes to ${d.hrefs.size} places`).join('; ') : 'Each label goes to one place.', dup.flatMap(d => d.blocks));
      const groups = B.filter(b => b.type === 'links');
      const longItems = groups.flatMap(g => g.items.filter(i => plain(i.html).length > 40 || VAGUE_LINK.test(plain(i.html))));
      add('link-groups', groups.length ? (longItems.length ? 'warn' : 'pass') : 'na', groups.length ? (longItems.length ? `${longItems.length} link list item${longItems.length > 1 ? 's are' : ' is'} long or vague.` : 'Link lists are short and scannable.') : 'No link lists.', longItems.map(i => i.id)); }

    // cta-focus, cta-label
    { const ctas = B.filter(b => b.type === 'cta');
      const crowded = sectionsOf(B).filter(s => s.filter(b => b.type === 'cta').length > 2);
      add('cta-focus', ctas.length ? (crowded.length ? 'warn' : 'pass') : 'na', ctas.length ? (crowded.length ? `${crowded.length} section${crowded.length > 1 ? 's have' : ' has'} three or more button-style links.` : 'Each section has one clear next step.') : 'No button-style links found.', crowded.flatMap(s => s.filter(b => b.type === 'cta').map(b => b.id)));
      const badLabels = ctas.filter(c => words(c.label) > 4 || LONE_VERB.test(c.label));
      add('cta-label', ctas.length ? (badLabels.length ? 'warn' : 'pass') : 'na', badLabels.length ? badLabels.slice(0, 4).map(c => '“' + c.label + '”').join(', ') : ctas.length ? 'Button labels are short and specific.' : 'No button-style links found.', badLabels.map(c => c.id)); }

    // alt-missing, alt-quality
    { const missing = imgs.filter(i => i.alt === null);
      add('alt-missing', imgs.length ? (missing.length ? 'fail' : 'pass') : 'na', imgs.length ? (missing.length ? `${missing.length} of ${imgs.length} images have no alt attribute.` : `All ${imgs.length} images have alt text or are marked decorative.`) : 'No images in the main content.', missing.map(i => i.id));
      const PREFIX = /^(an? )?(image|photo|photograph|picture|graphic|img)( of)?[:\s-]+/i;
      const weak = imgs.filter(i => i.alt && (PREFIX.test(i.alt) || /\.(jpe?g|png|gif|webp|svg|avif)$/i.test(i.alt) || i.alt.length > 150));
      add('alt-quality', imgs.some(i => i.alt) ? (weak.length ? 'warn' : 'pass') : 'na', weak.length ? `${weak.length} alt text${weak.length > 1 ? 's need' : ' needs'} work.` : 'Alt text is short and descriptive.', weak.map(i => i.id),
        {fixes: weak.filter(i => PREFIX.test(i.alt) && i.alt.length <= 150).map(i => { const a = i.alt.replace(PREFIX, ''); return {op: 'alt', id: i.id, alt: a.charAt(0).toUpperCase() + a.slice(1), why: 'Screen readers already say it’s an image.', rule: 'alt-quality'}; })}); }

    // title-tag
    { const t = page.title || '';
      const sep = /\s[|–—-]\s|\s:\s/.test(t);
      const site = page.siteName && t.toLowerCase().includes(page.siteName.toLowerCase()) && t.trim().toLowerCase() !== page.siteName.toLowerCase();
      add('title-tag', !t ? 'warn' : (sep || site) ? 'warn' : 'pass', !t ? 'No browser tab title.' : (sep || site) ? `“${t}” includes more than the page name.` : `“${t}”`); }

    // page-type (a first guess; Gemini refines it)
    { const pW = paras.reduce((a, p) => a + words(plain(p.html)), 0);
      const linkItems = B.filter(b => b.type === 'links').reduce((a, g) => a + g.items.length, 0);
      const stepish = heads.filter(h => /^(step\s*\d|\d{4}\b)/i.test(plain(h.html))).length >= 3 || B.some(b => b.type === 'list' && b.ordered && b.items.length >= 4);
      const profile = /\b(professor|lecturer|director|ph\.?d\.?|education|research interests|office hours)\b/i.test(B.map(b => plain(b.html || '')).join(' ')) && page.words < 900 && heads.length < 8;
      const guess = stepish ? 'Timeline' : profile ? 'Profile' : (linkItems >= 10 && pW < 400) ? 'Card Grid' : (B.filter(b => b.type === 'cta').length >= 2 || linkItems >= 6) && pW < 700 ? 'Index' : 'Details';
      add('page-type', 'info', `Looks like a ${guess} Page.`, [], {guess}); }

    return F;
  }

  /* ---------- 4. Gemini through the Worker ---------- */
  async function askGemini(page, findings) {
    if (!worker()) return {skipped: 'The Worker isn’t connected, so Gemini wasn’t asked. You’re seeing the rule checks only.'};
    const slim = page.blocks.map(b => {
      const x = {...b};
      if (x.html) x.html = x.html.slice(0, 2400);
      if (x.items) x.items = x.items.slice(0, 40).map(i => ({...i, html: i.html.slice(0, 600)}));
      if (x.type === 'image') delete x.src;
      return x;
    });
    const body = {
      page: {url: page.url, title: page.title, description: page.description, words: page.words, blocks: slim},
      findings: findings.map(f => ({ruleId: f.ruleId, status: f.status, note: f.note, blocks: f.blocks.slice(0, 12)})),
      rules: rulesDoc.rules.map(r => ({id: r.id, area: r.area, title: r.title, check: r.check, sources: r.sources})),
      sources: Object.fromEntries(Object.entries(rulesDoc.sources).map(([k, s]) => [k, {group: s.group, label: s.label}]))
    };
    try {
      const r = await fetch(worker() + '/analyze', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
      const data = await r.json().catch(() => ({}));
      if (!r.ok) return {skipped: (data.error || 'Gemini didn’t answer.') + ' You’re seeing the rule checks only.'};
      return {model: data.model, ...data.result};
    } catch (e) { return {skipped: 'Gemini couldn’t be reached. You’re seeing the rule checks only.'}; }
  }

  /* ---------- 5. Edits: integrity checks, then apply ---------- */
  const findBlock = (blocks, id) => {
    for (const b of blocks) {
      if (b.id === id) return {block: b};
      if (b.items) { const it = b.items.find(i => i.id === id); if (it) return {block: b, item: it}; }
    }
    return null;
  };
  const textAt = (blocks, id) => { const f = findBlock(blocks, id); if (!f) return ''; if (f.item) return f.item.html; if (f.block.type === 'cta') return esc(f.block.label); if (f.block.type === 'image') return esc(f.block.alt || ''); return f.block.html || ''; };
  const sectionTextFor = (blocks, id) => { const secs = sectionsOf(blocks); const s = secs.find(sec => sec.some(b => b.id === id)) || []; return s.map(b => b.items ? b.items.map(i => i.html).join(' ') : (b.html || b.label || '')).join(' '); };

  function checkEdit(e, blocks) {
    const flags = [];
    const before = e.op === 'add_heading' ? sectionTextFor(blocks, e.before) : textAt(blocks, e.id);
    const afterHtml = e.op === 'split' ? (e.parts || []).join(' ') : e.op === 'to_list' ? [e.lead || '', ...(e.items || [])].join(' ') : e.op === 'add_heading' ? esc(e.text || '') : e.op === 'alt' ? esc(e.alt || '') : (e.html || '');
    const bT = plain(before).toLowerCase(), aT = plain(afterHtml).toLowerCase();
    if (e.op !== 'level' && e.op !== 'alt') {
      const bn = new Set(numbersOf(bT));
      const added = numbersOf(aT).filter(x => !bn.has(x));
      if (added.length) flags.push('Adds a number or date not on the page: ' + [...new Set(added)].slice(0, 3).join(', '));
      const bh = hrefsOf(before).map(normHref), ah = new Set(hrefsOf(afterHtml).map(normHref));
      if (bh.some(h => !ah.has(h))) flags.push('Drops a link that’s on the page');
      if (hrefsOf(afterHtml).some(h => !bh.includes(normHref(h)))) flags.push('Adds a link that isn’t on the page');
      if ((e.op === 'split' || e.op === 'to_list') && words(aT) < words(bT) * 0.7) flags.push('Leaves out part of the original text');
    }
    const banned = (rulesDoc.bannedPhrases || []).filter(p => aT.includes(p.toLowerCase()) && !bT.includes(p.toLowerCase()));
    if (banned.length) flags.push('Uses a phrase on the no-AI-writing list: ' + banned.join(', '));
    if (/—/.test(plain(afterHtml)) && !/—/.test(plain(before))) flags.push('Adds an em dash');
    return flags;
  }

  function normalizeEdits(ai, ruleFixes, blocks) {
    const valid = new Set(); blocks.forEach(b => { valid.add(b.id); (b.items || []).forEach(i => valid.add(i.id)); });
    const OPS = ['replace', 'alt', 'level', 'split', 'to_list', 'add_heading'];
    const aiEdits = (ai && Array.isArray(ai.edits) ? ai.edits : []).filter(e => e && OPS.includes(e.op) && valid.has(e.op === 'add_heading' ? e.before : e.id)).map(e => {
      const x = {...e, from: 'gemini', sources: (e.sources || []).filter(s => rulesDoc.sources[s])};
      if (x.html) x.html = cleanInline(x.html);
      if (x.parts) x.parts = x.parts.map(cleanInline).filter(p => plain(p));
      if (x.items) x.items = x.items.map(cleanInline).filter(p => plain(p));
      if (x.lead) x.lead = cleanInline(x.lead);
      if (x.text) x.text = plain(x.text);
      if (x.alt != null) x.alt = plain(x.alt);
      if (x.op === 'level') x.level = Math.min(6, Math.max(1, +x.level || 2));
      return x;
    });
    const key = e => e.op === 'add_heading' ? 'h:' + e.before : e.id;
    const taken = new Set(aiEdits.map(key));
    const fromRules = ruleFixes.filter(f => !taken.has(key(f))).map(f => ({...f, from: 'rules', sources: (ruleById(f.rule) || {}).sources || []}));
    return [...aiEdits, ...fromRules].map(e => { const flags = checkEdit(e, blocks); return {...e, flags, held: flags.length > 0}; });
  }

  function applyEdits(blocks, edits) {
    let out = JSON.parse(JSON.stringify(blocks));
    const live = edits.filter(e => !e.held);
    const order = {level: 0, replace: 0, alt: 0, split: 1, to_list: 1, add_heading: 2};
    live.slice().sort((a, b) => order[a.op] - order[b.op]).forEach(e => {
      if (e.op === 'add_heading') { const i = out.findIndex(b => b.id === e.before); if (i >= 0) out.splice(i, 0, {id: e.before + '-h', type: 'heading', level: +e.level || 2, html: esc(e.text), changed: true}); return; }
      const f = findBlock(out, e.id); if (!f) return;
      const b = f.block;
      if (e.op === 'replace') { if (f.item) { f.item.html = f.block.type === 'links' ? esc(plain(e.html)) : e.html; f.item.changed = true; } else if (b.type === 'cta') { b.label = plain(e.html); b.changed = true; } else if ('html' in b) { b.html = e.html; b.changed = true; } }
      if (e.op === 'alt' && b.type === 'image') { b.alt = e.alt; b.changed = true; }
      if (e.op === 'level' && b.type === 'heading') { b.level = e.level; b.changed = true; }
      if (e.op === 'split' && b.type === 'para' && !f.item) { const i = out.indexOf(b); out.splice(i, 1, ...e.parts.map((p, k) => ({id: `${b.id}-${k + 1}`, type: 'para', html: p, changed: true}))); }
      if (e.op === 'to_list' && b.type === 'para' && !f.item) { const i = out.indexOf(b); const rep = []; if (e.lead && plain(e.lead)) rep.push({id: b.id + '-lead', type: 'para', html: e.lead, changed: true}); rep.push({id: b.id + '-list', type: 'list', ordered: !!e.ordered, changed: true, items: e.items.map((it, k) => ({id: `${b.id}-list.${k + 1}`, html: it}))}); out.splice(i, 1, ...rep); }
    });
    return out;
  }

  /* ---------- 6a. Before and after pages (frame mode), built only from the guide's components ---------- */
  const ARROW16 = () => RG().P.arrowRight;
  function blockHtml(b) {
    const R = RG();
    if (b.type === 'heading') {
      const map = {1: ['h1', 'rvt-text-block__h1'], 2: ['h2', 'rvt-text-block__h1'], 3: ['h3', 'rvt-text-block__h2']};
      const [tag, cls] = map[b.level] || ['h' + b.level, 'rvt-text-block__h3'];
      return `<${tag} class="${cls}">${b.html}</${tag}>`;
    }
    if (b.type === 'para') return `<p>${b.html}</p>`;
    if (b.type === 'list') { const tag = b.ordered ? 'ol' : 'ul'; return `<${tag} class="rvt-list">${b.items.map(i => `<li><span>${i.html}</span></li>`).join('')}</${tag}>`; }
    if (b.type === 'links') return R.lpListHub(b.items.map(i => ({title: plain(i.html)})), {compact: true, label: 'Links'});
    if (b.type === 'image') return `<figure class="rvt-image-hub rvt-image-hub--single"><div class="rvt-image-hub__images"><img class="rvt-image-hub__img rvt-image-hub__img--main" src="${esc(b.src)}"${b.alt === null ? '' : ` alt="${esc(b.alt)}"`} loading="lazy" referrerpolicy="no-referrer"></div>${b.caption ? `<figcaption class="rvt-image-hub__caption">${esc(b.caption)}</figcaption>` : ''}</figure>`;
    if (b.type === 'quote') return R.lpQuote(plain(b.html), b.by || '', '').replace(/<figcaption class="rvt-quote__by">\s*<span class="rvt-quote__name"><\/span><span class="rvt-quote__title"><\/span><\/figcaption>/, '');
    if (b.type === 'table') return R.lpPlaceholder(plain(b.html), 160);
    return '';
  }
  /* Button-style links in a row follow the Link docs: Normal first, the Strong one last on Desktop, spacing/16 apart. */
  const ctaGroup = list => `<div class="sc-link-group">${list.map((c, i) => `<a class="rvt-link rvt-link--xl rvt-link--${i === list.length - 1 ? 'strong' : 'normal'}" href="#"><span>${esc(c.label)}</span><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${ARROW16()}"/></svg></a>`).join('')}</div>`;

  function pageHtml(blocks, meta) {
    const R = RG();
    let rest = blocks.slice();
    let title = meta.title || 'Page', body = '';
    const i1 = rest.findIndex(b => b.type === 'heading' && b.level === 1);
    if (i1 >= 0) {
      title = plain(rest[i1].html); rest.splice(i1, 1);
      const nx = rest[i1];
      if (nx && nx.type === 'para' && words(plain(nx.html)) <= 60) { body = plain(nx.html); rest.splice(i1, 1); }
    }
    /* The page title and intro sit in the default hero (Hero – Callout, no card), as Site Builder does with the Display name. */
    let hero = R.heroCalloutEl('side', {crumbs: [[], title], title, body, actions: [], card: {eyebrow: '', title: '', desc: ''}});
    hero = R.lpH(hero, 'rvt-hero-callout__title', 1).replace(/<div class="rvt-hero-callout__card">[\s\S]*?<\/article>\s*<\/div>/, '').replace(/<div class="rvt-hero-callout__actions"><\/div>/, '');
    if (!body) hero = hero.replace(/<p class="rvt-hero-callout__body"><\/p>/, '');
    const sections = [];
    let cur = [];
    rest.forEach(b => { if (b.type === 'heading' && b.level <= 2 && cur.length) { sections.push(cur); cur = []; } cur.push(b); });
    if (cur.length) sections.push(cur);
    const secHtml = sec => {
      let html = '', ctas = [];
      const flush = () => { if (ctas.length) { html += ctaGroup(ctas); ctas = []; } };
      sec.forEach(b => { if (b.type === 'cta') { ctas.push(b); return; } flush(); html += blockHtml(b); });
      flush();
      return html;
    };
    return `<main class="lp sc-page">
      <div class="wrap">${hero}</div>
      ${sections.map(s => R.lpNarrow(`<div class="rvt-text-block">${secHtml(s)}</div>`)).join('')}
    </main>`;
  }

  function frameState() {
    const pick = w => { try { return w && w !== window && w.SiteChecker && w.SiteChecker.state(); } catch (e) { return null; } };
    let s = pick(window.parent) || pick(window.opener);
    if (!s) { try { s = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch (e) { s = null; } }
    return s;
  }
  function framePage(q) {
    const s = frameState();
    if (!s) return `<main class="lp"><div class="wrap"><p class="sc-frame-empty">Run a check on the Site Checker Idea page first, then open this view again.</p></div></main>`;
    const view = q.get('view') === 'before' ? 'before' : 'after';
    return pageHtml(view === 'before' ? s.before : s.after, {title: s.title});
  }

  /* ---------- 6b. The checker page ---------- */
  const alertBox = (kind, title, desc) => {
    const R = RG(), ic = {info: 'info', warning: 'minus', danger: 'exclamation', success: 'check'}[kind] || 'info'; // same icons as the guide's notes (ALERT_ICON)
    const path = R.P[ic] || R.P.info || '';
    return `<div class="rvt-alert rvt-alert--${kind} rvt-alert--note" role="note"><div class="rvt-alert__block"><div class="rvt-alert__head"><span class="rvt-alert__badge" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="${path}"/></svg></span><p class="rvt-alert__title">${esc(title)}</p></div>${desc ? `<p class="rvt-alert__desc">${desc}</p>` : ''}</div></div>`;
  };
  const marker = x => `<span class="rvt-list-hub__marker" aria-hidden="true"><svg viewBox="0 0 12 12" focusable="false"><path d="${RG().P12[x ? 'close' : 'check']}"/></svg></span>`;
  const tableWrap = (label, head, rows) => `<div class="table-wrap" role="region" tabindex="0" aria-label="${esc(label)}"><table><thead><tr>${head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const blockLabel = (blocks, id) => {
    const f = findBlock(blocks, id); if (!f) return esc(id);
    const b = f.block, n = blocks.filter(x => x.type === b.type).indexOf(b) + 1;
    const name = {heading: 'H' + b.level, para: 'Paragraph ' + n, list: 'List ' + n, links: 'Link list ' + n, cta: 'Button link', image: 'Image ' + n, quote: 'Quote', table: 'Table'}[b.type] || b.type;
    return f.item ? `${name}, item ${f.block.items.indexOf(f.item) + 1}` : name;
  };
  const editNow = (e, blocks) => e.op === 'add_heading' ? '<em>(no heading)</em>' : e.op === 'level' ? 'H' + (findBlock(blocks, e.id) || {block: {}}).block.level + ': ' + esc(plain(textAt(blocks, e.id))) : e.op === 'alt' ? (((findBlock(blocks, e.id) || {}).block || {}).alt === null ? '<em>(no alt attribute)</em>' : esc(textAt(blocks, e.id) ? plain(textAt(blocks, e.id)) : '(empty)')) : esc(plain(textAt(blocks, e.id)));
  const editNew = e => e.op === 'add_heading' ? `H${e.level || 2}: ${esc(e.text)}` : e.op === 'level' ? `Make it an H${e.level}` : e.op === 'alt' ? (e.alt ? esc(e.alt) : '<em>Empty alt (decorative)</em>') :
    e.op === 'split' ? e.parts.map((p, i) => `<strong>¶${i + 1}</strong> ${esc(plain(p))}`).join('<br><br>') : e.op === 'to_list' ? `${e.lead ? esc(plain(e.lead)) + '<br>' : ''}${e.items.map(i => '• ' + esc(plain(i))).join('<br>')}` : esc(plain(e.html));

  /* Plain text a suggestion's Copy button puts on the clipboard. Level changes have nothing to paste, and held-back edits aren't offered for copying. */
  const editCopyText = e => e.op === 'replace' ? plain(e.html) : e.op === 'alt' ? (e.alt || '') : e.op === 'add_heading' ? (e.text || '') :
    e.op === 'split' ? e.parts.map(plain).join('\n\n') : e.op === 'to_list' ? [e.lead ? plain(e.lead) : '', ...e.items.map((it, i) => (e.ordered ? (i + 1) + '. ' : '- ') + plain(it))].filter(Boolean).join('\n') : '';
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {} ta.remove(); return ok;
    }
  }

  /* Share link: the whole report, compressed, after #site-checker/r= in the address. The part after # never leaves the browser,
     so nothing is stored on a server and opening the link doesn't call Gemini again. */
  const SHARE = 'site-checker/r=';
  const b64url = bytes => { let bin = ''; bytes.forEach(b => { bin += String.fromCharCode(b); }); return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64url = str => { const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(bin, c => c.charCodeAt(0)); };
  async function packReport(st) {
    const json = new TextEncoder().encode(JSON.stringify(st));
    if (!window.CompressionStream) return 'j' + b64url(json);
    const out = await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer();
    return 'z' + b64url(new Uint8Array(out));
  }
  async function unpackReport(code) {
    const kind = code[0], bytes = unb64url(code.slice(1));
    const raw = kind === 'z' ? await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer() : bytes;
    return JSON.parse(new TextDecoder().decode(raw));
  }
  const reportLink = async () => location.origin + location.pathname + '#' + SHARE + await packReport(state);

  function render(app) {
    const R = RG();
    document.title = 'Site Checker Idea · Rivet 3 Guide';
    /* Page design (03 Details Page Type, node 12358:26514): the guide's header, then Section / Hero (layout/space-above-hero 96 above, page gutter)
       holding rvt-empty-state: bell sticker, title, body, and an rvt-input-group (Large, button appended) as its one action. Always the Dark theme. */
    app.innerHTML = `
      <main class="sc-page">
        <section class="wrap sc-hero" aria-labelledby="sc-title">
          <div class="rvt-empty-state sc-empty">
            ${R.esSticker('bell')}
            <div class="rvt-empty-state__content">
              <div class="rvt-empty-state__text">
                <h1 class="rvt-empty-state__title" id="sc-title">Which page do you want to check?</h1>
                <p class="rvt-empty-state__body" id="sc-intro">Paste the address of one page. You’ll get content edits, a checklist for stakeholders and a before and after view, based on Site Builder, Rivet and NN/g guidance.</p>
              </div>
              <div class="rvt-empty-state__actions">
                <form class="rvt-input-group rvt-input-group--button rvt-input-group--append rvt-input-group--lg sc-input" id="sc-form" role="search" aria-label="Check a page" novalidate>
                  <div class="rvt-input-group__field">
                    <input class="rvt-input-group__input" id="sc-url" name="url" type="url" inputmode="url" autocomplete="url" spellcheck="false" placeholder="https://bloomington.iu.edu/your-page" aria-label="Page address" aria-describedby="sc-intro">
                    <button class="rvt-button rvt-button--xl rvt-button--strong sc-submit" id="sc-submit" type="submit"><span class="sc-submit__label">Check page</span></button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
        <div class="wrap detail sc-body"><article class="doc"><div class="prose sc">
          <div class="rvt-disclosure sc-paste" data-rvt-disclosure>
            <button class="rvt-disclosure__toggle" type="button" id="sc-paste-toggle" aria-expanded="false" aria-controls="sc-paste-panel">
              <span class="rvt-disclosure__icon" aria-hidden="true"><svg class="is-right" viewBox="0 0 16 16" focusable="false"><path d="M6.263 15.146 12.31 8 6.263.854 4.737 2.146 9.69 8l-4.953 5.854 1.526 1.292Z"/></svg><svg class="is-down" viewBox="0 0 16 16" focusable="false"><path d="${R.P.chevronDown}"/></svg></span>
              <span class="rvt-disclosure__title">Page behind a login? Paste its HTML instead</span>
            </button>
            <div class="rvt-disclosure__panel" id="sc-paste-panel" aria-hidden="true"><div>
              <p class="rvt-disclosure__body">Open the page in your browser, choose View Page Source, copy everything and paste it here. Keep the page address above so its links still work, then select Check page.</p>
              <label class="field-label sc-paste__label" for="sc-html">Page HTML</label>
              <textarea class="rvt-dialog__textarea sc-paste__input" id="sc-html" spellcheck="false"></textarea>
            </div></div>
          </div>
          <div id="sc-status" role="status" aria-live="polite"></div>
          <div id="sc-results" class="prose"></div>
        </div></article></div>
      </main>`;
    wire(app);
    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash.startsWith(SHARE)) {
      ensureConfig().then(() => unpackReport(hash.slice(SHARE.length))).then(st => {
        state = {...st, shared: true};
        try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {}
        app.querySelector('#sc-url').value = state.url || '';
        renderResults();
      }).catch(() => setStatus(alertBox('danger', 'This report link didn’t open', 'The link may have been cut off when it was copied. Ask for it again, or run the check yourself.')));
      return;
    }
    const last = state || (() => { try { return JSON.parse(localStorage.getItem(STORE) || 'null'); } catch (e) { return null; } })();
    if (last && last.findings) { state = last; app.querySelector('#sc-url').value = last.url || ''; ensureConfig().then(renderResults).catch(() => {}); }
  }

  function wire(app) {
    const form = app.querySelector('#sc-form');
    const tog = app.querySelector('#sc-paste-toggle'), panel = app.querySelector('#sc-paste-panel');
    tog.addEventListener('click', () => {
      const open = tog.getAttribute('aria-expanded') !== 'true';
      tog.setAttribute('aria-expanded', String(open)); panel.classList.toggle('is-open', open);
      if (open) panel.removeAttribute('aria-hidden'); else panel.setAttribute('aria-hidden', 'true');
    });
    form.addEventListener('submit', e => { e.preventDefault(); run(); });
  }
  function wireShare(share) {
    share.addEventListener('click', async () => {
      let ok = false;
      try { ok = await copyText(await reportLink()); } catch (e) {}
      const label = share.querySelector('.sc-share__label');
      label.textContent = ok ? 'Link copied' : 'Couldn’t copy the link';
      document.getElementById('sc-share-status').textContent = ok ? 'Link to this report copied.' : 'Couldn’t copy the link.';
      clearTimeout(share._t); share._t = setTimeout(() => { label.textContent = 'Copy link to report'; }, 2000);
    });
  }

  const setStatus = html => { const s = document.getElementById('sc-status'); if (s) s.innerHTML = html; };
  async function run() {
    const urlEl = document.getElementById('sc-url'), htmlEl = document.getElementById('sc-html'), btn = document.getElementById('sc-submit');
    let url = (urlEl.value || '').trim();
    const pasted = (htmlEl.value || '').trim();
    if (url && !/^https?:\/\//i.test(url)) url = 'https://' + url;
    try { if (url) new URL(url); } catch (e) { url = ''; }
    if (!url && !pasted) { setStatus(alertBox('warning', 'Add a page address', 'Type the full address of the page, starting with https://.')); urlEl.focus(); return; }
    btn.disabled = true; btn.setAttribute('aria-busy', 'true');
    document.getElementById('sc-results').innerHTML = '';
    try {
      await ensureConfig();
      let html = pasted, finalUrl = url || 'https://example.edu/';
      if (!pasted) { setStatus(alertBox('info', 'Getting the page…', esc(url))); const got = await getPage(url); html = got.html; finalUrl = got.url || url; }
      const page = extract(html, finalUrl);
      if (!page.blocks.length) throw new Error('No readable content was found on that page. If it builds its content with JavaScript, paste the HTML from the browser’s Elements panel instead.');
      const findings = runRules(page);
      setStatus(alertBox('info', worker() ? 'Asking Gemini for edits…' : 'Running the rule checks…', 'This usually takes 10 to 30 seconds.'));
      const ai = await askGemini(page, findings);
      const ruleFixes = findings.flatMap(f => f.fixes || []);
      const edits = normalizeEdits(ai, ruleFixes, page.blocks);
      state = {url: finalUrl, siteName: page.siteName, title: page.title, words: page.words, description: page.description,
        counts: {headings: page.blocks.filter(b => b.type === 'heading').length, links: linksOf(page.blocks).length, images: page.blocks.filter(b => b.type === 'image').length},
        before: page.blocks, after: applyEdits(page.blocks, edits), edits, findings: findings.map(f => ({...f, fixes: undefined})), ai, checked: new Date().toISOString()};
      try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {}
      if (location.hash !== '#site-checker') history.replaceState(null, '', '#site-checker');
      setStatus(ai.skipped ? alertBox('warning', 'Rule checks only', esc(ai.skipped)) : '');
      renderResults();
      const h = document.getElementById('sc-results-title'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({preventScroll: false}); }
    } catch (e) {
      setStatus(alertBox('danger', 'That page couldn’t be checked', esc(e.message || String(e))));
    } finally { btn.disabled = false; btn.removeAttribute('aria-busy'); }
  }

  function renderResults() {
    const R = RG(), s = state, out = document.getElementById('sc-results');
    if (!out || !s) return;
    const checkedOn = s.checked ? new Date(s.checked).toLocaleDateString(undefined, {month: 'long', day: 'numeric', year: 'numeric'}) : '';
    setStatus(s.shared ? alertBox('info', 'Shared report', `Checked${checkedOn ? ' on ' + esc(checkedOn) : ''}. The page may have changed since. Select Check page to run it again.`) : document.getElementById('sc-status').innerHTML);
    const ai = s.ai || {};
    const F = s.findings;
    const ruleF = id => F.find(f => f.ruleId === id);
    const pt = ruleF('page-type');
    const fails = F.filter(f => f.status === 'fail' || f.status === 'warn');
    const passes = F.filter(f => f.status === 'pass');

    /* What works: rules that pass, plus Gemini's notes */
    const works = [
      ...(ai.works || []).map(w => ({title: plain(w.title), detail: plain(w.detail), sources: w.sources})),
      ...passes.map(f => { const r = ruleById(f.ruleId); return {title: r.title, detail: f.note, sources: r.sources}; })
    ];
    /* What needs work: Gemini issues (merged with the rule they name), then the rule findings Gemini didn't cover. Highest severity first. */
    const covered = new Set((ai.issues || []).map(i => i.rule).filter(Boolean));
    const sev = {high: 0, fail: 0, medium: 1, warn: 1, low: 2};
    const issues = [
      ...(ai.issues || []).map(i => { const f = i.rule && ruleF(i.rule); return {title: plain(i.title), detail: plain(i.detail) + (f && f.note ? ` (${f.note})` : ''), sev: i.severity || 'medium', sources: (i.sources || []).length ? i.sources : ((ruleById(i.rule) || {}).sources || []), where: [...new Set([...(i.blocks || []), ...((f && f.blocks) || [])])]}; }),
      ...fails.filter(f => !covered.has(f.ruleId)).map(f => { const r = ruleById(f.ruleId); return {title: r.title, detail: `${f.note} ${r.why}`, sev: f.status, sources: r.sources, where: f.blocks}; })
    ].sort((a, b) => (sev[a.sev] ?? 1) - (sev[b.sev] ?? 1));
    const where = ids => ids && ids.length ? ` <span class="sc-where">${ids.slice(0, 4).map(id => blockLabel(s.before, id)).join(', ')}${ids.length > 4 ? ' and more' : ''}</span>` : '';
    const hub = (items, x, label) => items.length ? `<ul class="rvt-list-hub rvt-list-hub--${x ? 'x' : 'check'} rvt-list-hub--examples sc-hub" aria-label="${esc(label)}">${items.map(it =>
      `<li>${marker(x)}<span class="rvt-list-hub__title">${esc(it.title)}<span class="sc-detail">${esc(it.detail)}${x ? where(it.where) : ''}</span>${it.sources && it.sources.length ? `<span class="sc-src">${sourceLinks(it.sources)}</span>` : ''}</span>${x && it.sev ? `<span class="rvt-badge rvt-badge--subtle${/high|fail/.test(it.sev) ? ' rvt-badge--danger' : ''}">${/high|fail/.test(it.sev) ? 'High' : /low/.test(it.sev) ? 'Low' : 'Medium'}</span>` : ''}</li>`).join('')}</ul>` : '<p>Nothing to list here.</p>';

    /* Edits table */
    const edits = s.edits || [];
    const editRows = edits.map((e, i) => [
      esc(e.op === 'add_heading' ? 'Before ' + blockLabel(s.before, e.before) : blockLabel(s.before, e.id)),
      editNow(e, s.before),
      editNew(e) + (!e.held && editCopyText(e) ? `<span class="sc-copy-row"><button class="rvt-button rvt-button--sm rvt-button--normal sc-copy" type="button" data-copy="${i}" aria-label="Copy suggestion for ${esc(e.op === 'add_heading' ? 'new heading' : blockLabel(s.before, e.id))}"><span class="sc-copy__label">Copy</span></button></span>` : '') + (e.held ? `<span class="sc-held">${e.flags.map(f => `<span class="rvt-badge rvt-badge--subtle rvt-badge--danger">Held back</span> ${esc(f)}`).join('<br>')}</span>` : ''),
      esc(plain(e.why || '')) + (e.sources && e.sources.length ? `<span class="sc-src">${sourceLinks(e.sources)}</span>` : '')
    ]);
    const held = edits.filter(e => e.held).length;

    /* Checklist: Gemini's, or built from the rule findings */
    const checklist = (ai.checklist && ai.checklist.length ? ai.checklist.map(c => ({item: plain(c.item), why: plain(c.why), sources: (c.sources || []).filter(x => rulesDoc.sources[x]), area: (ruleById(c.rule) || {}).area || 'Content'}))
      : fails.map(f => { const r = ruleById(f.ruleId); return {item: r.title, why: r.why, sources: r.sources, area: r.area}; }));

    const fit = ai.pageType && ai.pageType.fit ? ai.pageType.fit : (pt && pt.guess) || 'Details';
    const glance = [
      ['Page', `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title || s.url)}</a>`],
      ...(ai.pageGoal ? [['Page goal', esc(plain(ai.pageGoal))]] : []),
      ...(ai.audience ? [['Main audience', esc(plain(ai.audience))]] : []),
      ['Best page type', `${esc(fit)} Page${ai.pageType && ai.pageType.why ? '. ' + esc(plain(ai.pageType.why)) : ''}`],
      ['Content', `${s.words} words, ${s.counts.headings} headings, ${s.counts.links} links, ${s.counts.images} images`],
      ['Rule checks', `${passes.length} pass, ${fails.length} to fix`],
      ['Edits', `${edits.length} suggested${held ? `, ${held} held back for review` : ''}`],
      ['Checked with', ai.skipped ? 'Rule checks only' : `Rule checks and Gemini (${esc(ai.model || 'Gemini')})`]
    ];
    const groups = {};
    Object.values(rulesDoc.sources).forEach(src => (groups[src.group] = groups[src.group] || []).push(src));

    out.innerHTML = `
      <div class="sc-report-bar">
        <p class="sc-report-bar__page">Report for <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title || s.url)}</a></p>
        <button class="rvt-button rvt-button--lg rvt-button--normal sc-share" id="sc-share" type="button"><span class="sc-share__label">Copy link to report</span></button>
        <span class="sr-only" id="sc-share-status" role="status" aria-live="polite"></span>
      </div>
      <h2 id="sc-results-title">At a glance</h2>
      ${ai.summary ? `<p>${esc(plain(ai.summary))}</p>` : ''}
      ${tableWrap('At a glance', ['Item', 'Result'], glance.map(r => [`<strong>${r[0]}</strong>`, r[1]]))}

      <h2>What works</h2>
      ${hub(works, false, 'What works')}

      <h2>What needs work</h2>
      ${hub(issues, true, 'What needs work')}

      <h2>Suggested edits</h2>
      <p>Each edit keeps the page’s facts and voice. Edits that would add a number, drop a link or use stock AI phrasing are held back and left out of the after view.</p>
      ${edits.length ? tableWrap('Suggested edits', ['Where', 'Now', 'Suggested', 'Why'], editRows) : '<p>No edits suggested.</p>'}

      <h2>Stakeholder checklist</h2>
      <p>A quick list to review with the page owner. Each line says why it matters and where the guidance comes from.</p>
      <ul class="rvt-list-hub rvt-list-hub--check rvt-list-hub--a11y sc-checklist" aria-label="Stakeholder checklist">${checklist.map(c =>
        `<li>${marker(false)}<span class="rvt-list-hub__title">${esc(c.item)}<span class="sc-detail">${esc(c.why)}</span>${c.sources.length ? `<span class="sc-src">${sourceLinks(c.sources)}</span>` : ''}</span><span class="rvt-badge rvt-badge--subtle">${esc(c.area)}</span></li>`).join('')}</ul>
      <p class="sr-only" id="sc-copy-status" role="status" aria-live="polite"></p>
      <p class="sc-actions"><button class="rvt-button rvt-button--md rvt-button--normal" type="button" id="sc-copy">Copy checklist</button> <span class="sc-copied" id="sc-copied" role="status"></span></p>

      <h2 id="sc-ba-title">Before and after</h2>
      <p>The page’s own content, placed in Rivet components with the guide’s styles. Switch between the page as it is and the page with the edits applied.</p>
      <div class="demo sc-demo" role="group" aria-labelledby="sc-ba-title">
        <div class="demo-controls">
          <div class="demo-control"><label class="demo-switch-label" for="sc-view">Select view</label>
            <span class="rvt-select"><select class="rvt-select__input" id="sc-view" aria-controls="demo-stage"><option value="after">After edits</option><option value="before">Before edits</option></select><span class="rvt-select__icon" aria-hidden="true">${R.icon('chevronDown')}</span></span></div>
          <div class="demo-control demo-control--end"><a class="btn demo-action" id="demo-action" href="#" target="_blank" rel="noopener">Open full size${R.icon('arrowUpRight')}</a></div>
        </div>
        <div class="demo-stage" id="demo-stage" role="tabpanel" tabindex="-1" aria-label="Before and after view">${frameEl('after')}</div>
      </div>

      <h2>Guidance used</h2>
      ${Object.entries(groups).map(([g, list]) => `<h3>${esc(g)}</h3><ul>${list.map(src => `<li><a href="${esc(src.url)}" target="_blank" rel="noopener">${esc(src.label)}</a></li>`).join('')}</ul>`).join('')}`;

    wireShare(out.querySelector('#sc-share'));
    const stage = out.querySelector('#demo-stage');
    R.wireLayoutFrame(stage);
    out.querySelector('#sc-view').addEventListener('change', e => { stage.innerHTML = frameEl(e.target.value); R.wireLayoutFrame(stage); });
    out.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
      const ok = await copyText(editCopyText(edits[+btn.dataset.copy]));
      const label = btn.querySelector('.sc-copy__label');
      label.textContent = ok ? 'Copied' : 'Couldn’t copy';
      document.getElementById('sc-copy-status').textContent = ok ? 'Suggestion copied.' : 'Couldn’t copy. Select the text and copy it instead.';
      clearTimeout(btn._t); btn._t = setTimeout(() => { label.textContent = 'Copy'; }, 2000);
    }));
    out.querySelector('#sc-copy').addEventListener('click', async () => {
      const text = `Content checklist: ${s.title || s.url}\n${s.url}\n\n` + checklist.map(c => `[ ] ${c.item}\n    Why: ${c.why}${c.sources.length ? `\n    Source: ${c.sources.map(id => rulesDoc.sources[id].group + ', ' + rulesDoc.sources[id].label + ' ' + rulesDoc.sources[id].url).join('; ')}` : ''}`).join('\n\n');
      const ok = await copyText(text);
      document.getElementById('sc-copied').textContent = ok ? 'Copied.' : 'Couldn’t copy. Select the list and copy it instead.';
    });
  }
  const frameEl = view => {
    const src = `?frame=site-checker-view&view=${view}&theme=${encodeURIComponent(RG().getTheme())}`;
    return `<div class="layout-example"><div class="layout-frame"><iframe data-layout-frame title="${view === 'after' ? 'After edits' : 'Before edits'}: ${esc(state.title || state.url)}" src="${src}"></iframe></div></div>`;
  };

  window.SiteChecker = {render, framePage, frameState, state: () => state,
    _test: {extract, runRules, normalizeEdits, applyEdits, pageHtml, ensureConfig, setRules: r => { rulesDoc = r; }}};
})();
