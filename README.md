# اختبار القهوة (qahwa-quiz)

Quiz site in Egyptian Arabic: «إنت شبه أنهي نوع قهوة؟» — 6 questions, 6 results,
shareable result pages with per-result Open Graph images.

- Live: https://qahwa-quiz.yaqeen-studio.workers.dev
- Short link: https://is.gd/qahwa

## Structure
- `src/data.js` — questions + results (single source of truth)
- `src/style.css` — shared styles
- `src/index.template.html` — quiz app (client-side)
- `src/index.js` — Worker: renders `/r/<result>/<code>` with server-side OG tags
- `build.mjs` — inlines CSS/data into `public/index.html`, emits `src/style.js`
- `tools/make-cards.mjs` — renders the 1200x630 share cards (needs local Chrome + Noto Arabic fonts)
- `public/` — deployed assets (index.html, share images)

## Build & deploy
```
node build.mjs
node tools/make-cards.mjs      # optional: regenerate share images (local Chrome)
npx wrangler deploy
```
CI deploys on push to `main` via wrangler-action (secrets: CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID).
