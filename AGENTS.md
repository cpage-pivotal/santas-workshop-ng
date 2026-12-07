# Santa's Workshop (Angular): notes for agents

A small Angular 22 app (Angular Material 3, zoneless, standalone components, signals). There is no backend: the
data is seed data in the services, and a small Express server only serves the build.

## Build and test

- `npm install`, then `npm test` runs every test (Angular's with Vitest, then the server's with `node --test`). It must pass before a change is done.
- `npm run build` must succeed too: it is what staging runs on Cloud Foundry (`heroku-postbuild`).
- `npm run dev` starts `ng serve` on http://localhost:4200. `npm start` serves the production build on http://localhost:8080; it needs `npm run build` first.
- `npm start` runs the Express server. Do not point it at a development server: it is what the Node buildpack starts.

## Layout

Application code is by feature under `src/app/`:

| Folder | What it holds | Routes |
|---|---|---|
| `children/` | children on the list, nice or naughty, and their page | `/children`, `/children/:id` |
| `toys/` | the toy catalog and its stock | `/toys` |
| `wishes/` | what each child asked for, and how far the elves have got | (on a child's page) |
| `home/` | the front page's summary | `/` |
| `testing/` | helpers shared by the specs | |

- Each feature folder holds its model (`child.ts`), seed data (`children.seed.ts`), service, components and specs. Routes are in `app.routes.ts`, lazy with `loadComponent`.
- Services are `providedIn: 'root'` and keep state in signals. Components are standalone, `OnPush`, use `inject()`, signal `input()`, and `@if` / `@for`.
- Styles take colours, type and shape from Material 3 system tokens (`var(--mat-sys-...)`); the theme is in `src/styles.scss`. No hard-coded colours.
- `server/` is the Express server (`app.mjs` is the app, `main.mjs` listens on `PORT`) and its test.
- Specs sit next to what they test (`*.spec.ts`).

## Conventions in this repository

- Seed data is part of the tests: a test that counts or orders rows relies on the `*.seed.ts` files. Update both together.
- Keep the app runnable with no bound services: it is deployed as-is to a Cloud Foundry dev space for review. `manifest.yml` says how.
- The app has no authentication and no persistence; a reload starts from the seed again.
