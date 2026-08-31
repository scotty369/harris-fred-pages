# Construction Economic Indicators (GitHub Pages)

A React + TypeScript dashboard of FRED (Federal Reserve Economic Data) series
relevant to a construction company — material costs (lumber, steel, concrete,
general construction materials PPI), labor market, financing rates, and
construction activity (housing starts, permits, spending). No backend — it's
a static site you can deploy straight to GitHub Pages.

## About the API key

There's no server here, so the FRED API key is baked into the JS bundle at
build time and is visible to anyone who opens your deployed site (view
source / network tab). This is fine for a free, low-stakes FRED key, but:

- Never use a key you also use elsewhere or care about protecting.
- FRED keys are free and instant to generate: https://fred.stlouisfed.org/docs/api/api_key.html
- If you'd rather not expose it at all, the fix is adding a tiny backend
  (a Cloudflare Worker, Vercel/Netlify function, or the Azure version of
  this project) that holds the key server-side.

Also: FRED does not send CORS headers on its API, so some browsers may
block these requests when called directly from client-side code. If you see
network errors, that's likely why — the workaround requires a proxy (see above).

## Local development

```bash
npm install
cp .env.example .env
# edit .env and set VITE_FRED_API_KEY
npm run dev
```

Open http://localhost:5173

## Deploying to GitHub Pages

1. Push this repo to GitHub.
2. In your repo: Settings -> Pages -> Source -> GitHub Actions.
3. Add your key as a repo secret: Settings -> Secrets and variables ->
   Actions -> New repository secret, name it VITE_FRED_API_KEY, paste
   your key.
4. Push to main. The included workflow
   (.github/workflows/deploy-pages.yml) builds the site and publishes it
   to Pages automatically.
5. Your site will be live at https://<your-username>.github.io/<repo-name>/

No Azure, no server, no separate hosting account needed beyond GitHub itself.

## Customizing the indicators

Edit src/seriesConfig.ts to add, remove, or change which FRED series
appear on the dashboard.
