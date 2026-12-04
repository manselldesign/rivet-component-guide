# Turn on the Site Checker

Two parts, about 15 minutes total. You do this once.

## Part 1: Get a Gemini key (5 minutes)

A key is like a password that lets the checker use Gemini.

1. Go to **aistudio.google.com/apikey**
2. Sign in with your IU Google account.
   - If it says your account can't use it, sign in with a personal Google account instead. That's fine: the checker only reads public web pages.
3. Click **Create API key**.
4. If it asks you to pick a project, choose any one, or click **Create project**.
5. Click **Copy** next to the key. It's a long string of letters and numbers.
6. Paste it somewhere private for a minute, like a note to yourself. Don't email it or post it.

## Part 2: Make the Worker (10 minutes)

The Worker is a small helper that reads the page and talks to Gemini, so your key never shows up on the dochub.

1. Go to **dash.cloudflare.com** and click **Sign up**. Use any email. It's free.
2. In the left menu, click **Compute (Workers)** or **Workers & Pages**.
3. Click **Create**, then **Start with Hello World!** (or **Create Worker**).
4. Name it `rivet-site-checker` and click **Deploy**.
5. Click **Edit code**.
6. In a new browser tab, open **manselldesign.github.io/rivet-component-guide/site-checker/worker/worker.js**. Select all the text (Cmd+A) and copy it (Cmd+C).
7. Go back to the Cloudflare code editor. Select all the code there (Cmd+A), paste (Cmd+V), then click **Deploy**.
8. Go back to your Worker's page and open **Settings**, then **Variables and Secrets**.
9. Click **Add**:
   - Type: **Secret**
   - Name: `GEMINI_API_KEY`
   - Value: paste your Gemini key
   - Click **Deploy** (or **Save**).
10. At the top of the Worker's page, copy its address. It looks like `https://rivet-site-checker.yourname.workers.dev`.

## Last step

Send that address to Claude, and Claude will connect it to the dochub.

(Or do it yourself: open `site-checker/config.json` in the dochub folder and paste the address between the quotes: `"workerUrl": "https://rivet-site-checker.yourname.workers.dev"`.)

## Good to know
- The Gemini key stays on Cloudflare. Nobody visiting the dochub can see it.
- The Worker only answers the dochub.
- Google's free tier has a daily limit. If you hit it, the checker still runs its rule checks without Gemini.
- To turn it all off, delete the Worker in Cloudflare.
