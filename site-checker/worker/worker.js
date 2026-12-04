/*
  Site Checker Idea: Cloudflare Worker
  ------------------------------------
  Two jobs, nothing else:
    POST /fetch    { url }       -> fetches one public web page and returns its HTML (browsers can't do this from the dochub themselves)
    POST /analyze  { page, ... } -> asks Claude (or Gemini) for the content analysis and edits, using the prompt built here

  The API key lives only here, as a Worker secret. It is never sent to the browser.
  The Worker builds the prompt itself and only accepts the page data the checker sends, so it can't be used as a general AI proxy.

  Settings (Cloudflare dashboard > Worker > Settings > Variables and secrets). Add ONE key:
    ANTHROPIC_API_KEY  secret: uses Claude (model CLAUDE_MODEL, default claude-sonnet-5-5)
    GEMINI_API_KEY     secret: uses Gemini (model GEMINI_MODEL, default gemini-3.5-flash-lite), only if there's no Claude key
    ALLOWED_ORIGINS    optional, comma separated, defaults to the dochub
*/

const DEFAULT_ORIGINS = ['https://manselldesign.github.io'];
const MAX_HTML = 3_000_000;      // bytes of page HTML we'll pass back
const MAX_PAYLOAD = 400_000;     // bytes of page data we'll send to Gemini
const FETCH_TIMEOUT = 15_000;
const AI_TIMEOUT = 60_000;

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGINS ? env.ALLOWED_ORIGINS.split(',') : DEFAULT_ORIGINS).map(s => s.trim()).filter(Boolean);
    const okOrigin = allowed.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    const cors = {
      'Access-Control-Allow-Origin': okOrigin ? origin : allowed[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin'
    };
    const json = (body, status = 200) => new Response(JSON.stringify(body), {status, headers: {...cors, 'Content-Type': 'application/json'}});

    if (request.method === 'OPTIONS') return new Response(null, {status: 204, headers: cors});
    const path = new URL(request.url).pathname.replace(/\/+$/, '');
    if (request.method === 'GET' && (path === '' || path === '/health')) { const ai = provider(env); return json({ok: true, ai: ai ? ai.name : null, model: ai ? ai.model : null}); }
    if (request.method !== 'POST') return json({error: 'Use POST.'}, 405);
    if (!okOrigin) return json({error: 'This checker only answers the Rivet dochub.'}, 403);

    let body;
    try { body = await request.json(); } catch { return json({error: 'Send JSON.'}, 400); }

    try {
      if (path === '/fetch') return json(await fetchPage(body.url));
      if (path === '/analyze') {
        if (!provider(env)) return json({error: 'No AI key is set on the Worker yet.'}, 501);
        return json(await analyze(body, env));
      }
      return json({error: 'Unknown path.'}, 404);
    } catch (e) {
      return json({error: e.message || String(e)}, e.status || 500);
    }
  }
};

/* ---------- /fetch ---------- */
async function fetchPage(raw) {
  let url;
  try { url = new URL(String(raw || '').trim()); } catch { throw httpError(400, 'That is not a full web address. Start it with https://'); }
  if (!/^https?:$/.test(url.protocol)) throw httpError(400, 'Only http and https pages can be checked.');
  const host = url.hostname.toLowerCase();
  if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal') || /^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(host) || /^172\.(1[6-9]|2\d|3[01])\./.test(host) || host.includes(':'))
    throw httpError(400, 'Only public pages can be checked.');

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT);
  let res;
  try {
    res = await fetch(url.toString(), {redirect: 'follow', signal: ctrl.signal, headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; RivetSiteChecker/0.1; +https://manselldesign.github.io/rivet-component-guide/)',
      'Accept': 'text/html,application/xhtml+xml'
    }});
  } catch (e) {
    throw httpError(502, e.name === 'AbortError' ? 'The page took too long to answer.' : 'The page could not be reached.');
  } finally { clearTimeout(timer); }
  if (!res.ok) throw httpError(502, `The page answered with an error (${res.status}).`);
  const type = res.headers.get('Content-Type') || '';
  if (!/html/i.test(type)) throw httpError(415, 'That address is not a web page (HTML).');
  let html = await res.text();
  const truncated = html.length > MAX_HTML;
  if (truncated) html = html.slice(0, MAX_HTML);
  return {url: res.url || url.toString(), status: res.status, truncated, html};
}

/* ---------- /analyze ---------- */
async function analyze(body, env) {
  const size = JSON.stringify(body).length;
  if (size > MAX_PAYLOAD) throw httpError(413, 'This page is too long to analyze in one go.');
  const page = body.page || {};
  if (!Array.isArray(page.blocks) || !page.blocks.length) throw httpError(400, 'No page content was sent.');

  const ai = provider(env);
  const prompt = buildPrompt(body);
  const text = ai.name === 'Claude' ? await askClaude(env, ai.model, prompt) : await askGeminiWithFallback(env, ai, prompt);
  const parsed = parseJson(text);
  if (!parsed) throw httpError(502, `${ai.name} sent back something that was not readable. Try again.`);
  return {provider: ai.name, model: ai.model, result: parsed};
}

/* Which AI to use: Claude if its key is set, otherwise Gemini. */
function provider(env) {
  if (env.ANTHROPIC_API_KEY) return {name: 'Claude', model: env.CLAUDE_MODEL || 'claude-sonnet-5-5'};
  if (env.GEMINI_API_KEY) return {name: 'Gemini', model: env.GEMINI_MODEL || 'gemini-3.5-flash-lite'};
  return null;
}

async function timed(url, init, who) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), AI_TIMEOUT);
  let res;
  try { res = await fetch(url, {...init, signal: ctrl.signal}); }
  catch (e) { throw httpError(504, e.name === 'AbortError' ? `${who} took too long to answer.` : `${who} could not be reached.`); }
  finally { clearTimeout(timer); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw httpError(502, `${who} error: ` + ((data.error && data.error.message) || res.status));
  return data;
}

async function askClaude(env, model, prompt) {
  const data = await timed('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {'Content-Type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01'},
    body: JSON.stringify({model, max_tokens: 8000, system: SYSTEM, messages: [{role: 'user', content: prompt}]})
  }, 'Claude');
  return (data.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
}

/* Gemini's free tier often answers "high demand" (503) or "too many requests" (429). Try the chosen model, then other free models,
   with a short wait between tries, and stop after ~100 seconds in total. ai.model is updated to the one that answered. */
const GEMINI_FALLBACKS = ['gemini-3.5-flash-lite', 'gemini-2.5-flash-lite', 'gemini-2.5-flash', 'gemini-flash-latest'];
async function askGeminiWithFallback(env, ai, prompt) {
  const models = [...new Set([ai.model, ...GEMINI_FALLBACKS])];
  const start = Date.now();
  let last;
  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      if (Date.now() - start > 100_000) break;
      try { const text = await askGemini(env, model, prompt); ai.model = model; return text; }
      catch (e) {
        last = e;
        const busy = /high demand|overloaded|unavailable|resource.?exhausted|quota|rate limit|429|503/i.test(e.message);
        if (!busy) break;                      // too slow, missing or refused: try the next model
        await new Promise(r => setTimeout(r, 2000 * (attempt + 1)));
      }
    }
  }
  throw last || httpError(502, 'Gemini did not answer.');
}

async function askGemini(env, model, prompt) {
  const data = await timed(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY},
    body: JSON.stringify({systemInstruction: {parts: [{text: SYSTEM}]}, contents: [{role: 'user', parts: [{text: prompt}]}], generationConfig: {responseMimeType: 'application/json'}})
  }, 'Gemini');
  return (((data.candidates || [])[0] || {}).content || {}).parts?.map(p => p.text || '').join('') || '';
}

const SYSTEM = `You are a senior content strategist reviewing ONE page of an Indiana University website for the Rivet 3 design system team.
You review content and content strategy only: purpose, audience, structure, headings, copy, links, calls to action and image alt text.
Do not comment on site-wide navigation, performance, technical SEO, backlinks or visual design.

Ground every point in the guidance you are given (Rivet dochub docs, IU Site Builder docs, Nielsen Norman Group articles). Cite sources ONLY by the source ids provided. Never invent a source.

Content integrity (strict):
- Keep the author's voice, facts, names, numbers, dates and meaning.
- Never add a claim, statistic, program detail, date, deadline, price or name that is not already on the page.
- Change only what improves clarity, structure, hierarchy and scannability. If a block is fine, leave it alone.
- Edited text must stay in the page's own language and tone. Keep links in place: reuse the same href values, only the visible link text may change.

How you write (strict):
- Write like a sharp, practical human content strategist. Plain words, short sentences, specific points.
- No filler, no hype, no throat-clearing. Never use: delve, tapestry, testament, game-changer, "in today's fast-paced world", "it's important to note", unlock, elevate, seamless, leverage, embark, robust, myriad, plethora, "dive in".
- No em dashes. No groups of three adjectives for rhythm. No exclamation marks.

Answer with one JSON object only, matching the schema in the request: no markdown fences, no text before or after it.`;

function buildPrompt(body) {
  const {page, findings = [], rules = [], sources = {}} = body;
  const blockLines = page.blocks.map(b => {
    if (b.type === 'image') return `[${b.id}] IMAGE alt=${b.alt === null ? '(missing)' : JSON.stringify(b.alt)}${b.caption ? ' caption=' + JSON.stringify(b.caption) : ''}`;
    if (b.type === 'list' || b.type === 'links') return `[${b.id}] ${b.type === 'links' ? 'LINK LIST' : (b.ordered ? 'NUMBERED LIST' : 'BULLET LIST')}\n` + b.items.map(it => `  [${it.id}] ${it.html}`).join('\n');
    if (b.type === 'cta') return `[${b.id}] BUTTON-STYLE LINK: ${b.label} -> ${b.href}`;
    if (b.type === 'heading') return `[${b.id}] H${b.level}: ${b.html}`;
    return `[${b.id}] ${b.type.toUpperCase()}: ${b.html}`;
  }).join('\n');
  const ruleLines = rules.map(r => `- ${r.id} (${r.area}): ${r.title}. ${r.check} Sources: ${r.sources.join(', ')}`).join('\n');
  const sourceLines = Object.entries(sources).map(([id, s]) => `- ${id}: ${s.group}, ${s.label}`).join('\n');
  const findingLines = findings.map(f => `- ${f.ruleId}: ${f.status}${f.note ? ' (' + f.note + ')' : ''}${f.blocks && f.blocks.length ? ' blocks ' + f.blocks.join(', ') : ''}`).join('\n');

  return `PAGE
URL: ${page.url}
Browser tab title: ${page.title || '(none)'}
Meta description: ${page.description || '(none)'}
Word count: ${page.words}

CONTENT BLOCKS (in order; ids in brackets; inline HTML keeps <a href>, <strong>, <em>)
${blockLines}

AUTOMATED RULE RESULTS (already checked by code; use them, don't contradict them)
${findingLines}

RULES
${ruleLines}

SOURCES (cite by id only)
${sourceLines}

TASK
1. Work out the page's goal and main audience from its content. Say which Site Builder page type fits best and why.
2. Say what works and what is unclear or works against the page goal, tied to rules and sources.
3. Propose concrete edits to specific blocks. Only edit where a rule or the page goal calls for it. Keep every fact. Keep hrefs.
4. Write a stakeholder checklist: one line per recommendation, plus a plain why that names the guideline.

Edit operations (use exactly these):
- {"op":"replace","id":"<block or item id>","html":"<new inline HTML>"}  for text, headings, list items, link list items and button labels
- {"op":"alt","id":"<image block id>","alt":"<new alt text, or empty string if decorative>"}
- {"op":"level","id":"<heading id>","level":2}  fix a heading level
- {"op":"split","id":"<paragraph id>","parts":["<inline HTML>","<inline HTML>"]}  one idea per paragraph; together the parts must keep all of the original content
- {"op":"to_list","id":"<paragraph id>","lead":"<optional intro sentence>","items":["...","..."],"ordered":false}  turn a packed series into a list
- {"op":"add_heading","before":"<block id>","level":2,"text":"<heading>"}  add a heading built only from words and ideas already in that section

Return JSON in this shape:
{
  "summary": "2 to 3 sentences: what the page is for, who it's for, and the biggest content problem",
  "pageGoal": "one sentence",
  "audience": "one short phrase",
  "pageType": {"fit": "Index|Card Grid|Details|Profile|Timeline", "why": "one sentence", "sources": ["sb-choosing"]},
  "works": [{"title": "short", "detail": "one or two sentences", "sources": ["..."]}],
  "issues": [{"title": "short", "detail": "one or two sentences", "severity": "high|medium|low", "rule": "<rule id or empty>", "blocks": ["b3"], "sources": ["..."]}],
  "edits": [{"op": "...", "...": "...", "why": "one sentence", "rule": "<rule id>", "sources": ["..."]}],
  "checklist": [{"item": "imperative, under 12 words", "why": "one sentence naming the guideline", "rule": "<rule id>", "sources": ["..."]}]
}`;
}

function parseJson(text) {
  const t = String(text || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  try { return JSON.parse(t); } catch {}
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a >= 0 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch {} }
  return null;
}

function httpError(status, message) { const e = new Error(message); e.status = status; return e; }
