# NIVEEN CAR

Arabic automotive showroom and lightweight CRM, built with React, Vite, Express and SQLite (Node.js 22.5+).

## Run

```sh
npm install
npm run dev
```

Open the Vite URL. The first visit to `/admin` allows creation of the administrator username and password; do this immediately on a private deployment. Inventory, leads and the account are stored in `niveen.db` (or the `DB_PATH` environment variable). The included vehicles, prices, USD currency and photos are illustrative, not verified dealership inventory.

For production: `npm run build && npm start`. Set `PORT` and optionally `DB_PATH`. Use HTTPS, persistent storage and restrict access to initial setup. Sessions are held in memory and expire after eight hours or a server restart. Back up the SQLite database. This starter needs a production security review (including login rate limiting, secure proxy/cookie configuration, account recovery and operational monitoring) before public deployment.

## GitHub Pages preview

The Pages workflow builds a static demo at `/Niveen-car/`, including sample inventory and filters. GitHub Pages cannot run Express or SQLite: lead submission and the CRM are intentionally unavailable in this preview. Deploy the Node server with persistent storage to use those features. The workflow runs on main and the current preview branch; the `github-pages` environment must allow the deploying branch.
