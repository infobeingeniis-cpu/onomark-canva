# ONOMARK Check — Canva app

Check the brand name you are designing against live trademarks in the
**United States and Canada**, without leaving the Canva editor: verdict
(`conflict` / `high_risk` / `review` / `clear`), up to 10 explained matches
(owner, classes, status, similarity), credits charged and remaining balance.

Powered by the [ONOMARK API](https://onomark.com/developers/). The app is
free; each check consumes credits from **your own** ONOMARK account with the
API key you paste in the app (stored only in your browser's local storage).

- Get a key (25 free trial credits, no card): https://onomark.com/developers/panel/
- Support: support@onomark.com

## What it does

- Type the name, or select the text of your logo/name in the design and press
  **Use selected text as the name** (Selection API, read-only).
- If an image is selected, the app says so and offers **Export this design as
  PNG** (`requestExport`). The ONOMARK check is name-based; the exported PNG
  pairs with the full report at onomark.com.
- Pick the registers (US, Canada, or both) and press **Check this name**.
- Errors are explicit: invalid key (401), insufficient credits (402),
  revoked key (403), rate limit (429), source unavailable (502 — the charge
  is fully refunded).

A trademark name check costs **100 credits** (50 at higher monthly volume).
The 25 free trial credits cover the API's validation endpoints; a credit
pack is needed for trademark checks.

## Project shape (Canva Apps SDK, current)

- `src/index.tsx` registers the **Design Editor intent** with
  `prepareDesignEditor` from `@canva/intents/design`, synchronously at load.
- `src/intents/design_editor/` holds the intent: `index.tsx` renders the app
  inside `AppUiProvider`; `app.tsx` is the panel, built only with
  `@canva/app-ui-kit` components.
- Selection is read with the stable `selection.registerOnChange` API from
  `@canva/design`. We deliberately avoid `@canva/app-hooks`: on npm it only
  exists as a beta, and Canva does not release public apps built on preview
  APIs.
- `canva-app.json` (manifest schema v1) enrolls `design_editor` and declares
  a single mandatory permission: `canva:design:content:read` (selection read
  + design export). Nothing else is requested.
- `src/api.ts` is the ONOMARK client (same contract as the public SDKs).
- `src/strings.ts` holds every UI string; `translations/en.json` mirrors
  them — it is the file Canva asks you to upload for localization before
  review.

## Run it locally

You need a Canva app shell first (one time, with Xavier's Canva account —
see LISTING.md):

```bash
npm install -g @canva/cli@latest
canva login
canva apps create "ONOMARK Check" --template="hello_world" --distribution="public" --git
```

Then either work inside the folder the CLI created and copy this repo's
`src/`, `canva-app.json` and `translations/` over it, or point the Developer
Portal at this project:

```bash
npm install
npm run build     # produces dist/app.js (the single bundle Canva loads, ≤ 5 MB)
canva apps start  # local dev server on http://localhost:8080
```

In the Developer Portal: **Your apps → ONOMARK Check → Inside Canva →
Code upload → App source → Development URL** = `http://localhost:8080`,
then **Preview**, open a design, and test (paste your `onmk_…` key, try
`NIKE` for a conflict verdict or an invented name for a clear one).

## Publish to the Apps Marketplace (account step — not done yet)

Submission requires Xavier's Canva account; see **LISTING.md** for the exact
step-by-step, the ready-to-paste listing copy, the assets and the testing
instructions for Canva's reviewers.

## License

MIT. The API itself is a paid service under the
[ONOMARK Terms of Service](https://onomark.com/terms/).
