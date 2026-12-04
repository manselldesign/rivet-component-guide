# Set up the Site Checker Worker

About 10 minutes, once. You need a free Cloudflare account and a Gemini API key.

## 1. Get a Gemini API key
1. Go to https://aistudio.google.com/apikey and sign in with your IU Google account.
2. Click **Create API key** and copy it.
3. If AI Studio says your IU account can't use it, sign in with a personal Google account instead. The checker only sends public web pages, so nothing internal leaves IU.

## 2. Make the Worker
1. Go to https://dash.cloudflare.com and sign up or log in.
2. Open **Workers & Pages**, click **Create**, then **Create Worker**. Name it `rivet-site-checker` and click **Deploy**.
3. Click **Edit code**. Delete everything in the editor, paste in all of `worker.js` from this folder, then click **Deploy**.

## 3. Add the key
1. In the Worker, open **Settings**, then **Variables and secrets**.
2. Click **Add**, pick **Secret**, name it `GEMINI_API_KEY`, paste your key and save.
3. Optional: add a plain variable `GEMINI_MODEL` if you want a different Gemini model. It uses `gemini-flash-latest` by default.

## 4. Connect it to the dochub
1. Copy the Worker's address from the top of its page. It looks like `https://rivet-site-checker.<your-name>.workers.dev`.
2. Open it in a browser. You should see `{"ok":true,"gemini":true,...}`.
3. Paste the address into `site-checker/config.json` in the dochub folder:

```json
{ "workerUrl": "https://rivet-site-checker.<your-name>.workers.dev" }
```

That's it. The Site Checker page picks it up on the next load.

## Good to know
- The key stays on Cloudflare. The dochub page never sees it.
- The Worker only answers requests from the dochub (`manselldesign.github.io`) and from `localhost`.
- Each check is one Gemini request. Google's free tier has daily limits. If you hit them, the checker still runs its rule checks without Gemini.
- To turn Gemini off, delete the `GEMINI_API_KEY` secret. To turn the whole thing off, delete the Worker.
