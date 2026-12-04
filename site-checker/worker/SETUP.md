# Turn on the Site Checker

Two parts, about 15 minutes total. You do this once.

## Part 1: Get a Claude API key (5 minutes)

A key is like a password that lets the checker use Claude. It's separate from your claude.ai subscription.

1. Go to **platform.claude.com** and sign in. Your usual email is fine.
2. Add money: click **Billing**, then **Buy credits**. The smallest amount is $5, which covers about 70 page checks.
3. Click **API keys**, then **Create key**. Name it `site-checker`.
4. Click **Copy**. The key starts with `sk-ant-`.
5. Paste it into a private note for a minute. Don't email it or post it. You won't be able to see it again in the Console.

## Part 2: Make the Worker (10 minutes)

The Worker is a small helper that reads the page and talks to Claude, so your key never shows up on the dochub.

1. Go to **dash.cloudflare.com** and click **Sign up**. Use any email. It's free.
2. In the left menu, click **Workers & Pages** (it may say **Compute (Workers)**).
3. Click **Create**, then **Start with Hello World!** (or **Create Worker**).
4. Name it `rivet-site-checker` and click **Deploy**.
5. Click **Edit code**.
6. In a new browser tab, open **manselldesign.github.io/rivet-component-guide/site-checker/worker/worker.js**. Select all the text (Cmd+A) and copy it (Cmd+C).
7. Go back to the Cloudflare code editor. Select all the code there (Cmd+A), paste (Cmd+V), then click **Deploy**.
8. Go back to your Worker's page and open **Settings**, then **Variables and Secrets**.
9. Click **Add**:
   - Type: **Secret**
   - Name: `ANTHROPIC_API_KEY`
   - Value: paste your Claude key
   - Click **Deploy** (or **Save**).
10. At the top of the Worker's page, copy its address. It looks like `https://rivet-site-checker.yourname.workers.dev`.

## Last step

Send that address to Claude, and Claude will connect it to the dochub.

(Or do it yourself: open `site-checker/config.json` in the dochub folder and paste the address between the quotes: `"workerUrl": "https://rivet-site-checker.yourname.workers.dev"`.)

## Good to know
- The key stays on Cloudflare. Nobody visiting the dochub can see it.
- The Worker only answers the dochub.
- Each check costs about 7 cents. When the credits run out, the checker still runs its rule checks without Claude.
- To turn it all off, delete the Worker in Cloudflare, or delete the key in the Claude Console.
- Gemini still works too: add a `GEMINI_API_KEY` secret instead of the Claude one.
