# FC Career Lab

A Next.js + React + TypeScript starter application for building EA Sports FC Career Mode challenges.

## Included in this build

- Responsive dark football-analytics interface with mobile navigation.
- Four separate game-version profiles (FC 24–FC 27).
- FC 27 is deliberately marked provisional; unsupported mechanics are not invented.
- Career setup wizard with career type, club selection, random club and combined challenge philosophies.
- Challenge generator with difficulty-scaled rules, tactical identity, recruitment policy, financial rules, objectives and recovery mechanics.
- Custom rule editor with basic contradiction checks.
- Club explorer with searchable starter catalogue and archetype filters.
- Tactical overview that distinguishes FC 24's pre-FC IQ system from later FC IQ profiles.
- Youth scouting configuration screen.
- Moneyball recruitment policy builder (does not fabricate player data).
- My Careers save library using browser localStorage.
- Manual progress tracker.

## Run locally

Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm start
```

## Important data notes

The included club list is a small, illustrative starter dataset. Club availability, league placement and database membership differ by edition and squad update. Expand `data/clubs.ts` with a verified per-edition catalogue before treating it as exhaustive.

Game profiles live in `data/gameVersions.ts`. Keep version-specific mechanics there and in the generation layer. FC 27 is intentionally provisional until its exact mechanics are verified. Do not turn speculative features into confirmed options.

## Persistence

Career blueprints persist in the current browser via localStorage. This is device/browser-local storage, not cloud sync. Supabase authentication and database persistence are not configured in this first scaffold.

## Suggested next production steps

1. Add a verified club/league dataset keyed by game version.
2. Add unit tests for generation, contradiction detection and version capability guards.
3. Persist progress history and objectives as part of each saved career.
4. Add Supabase authentication and row-level security for cross-device saves.
5. Expand tactical editing with version-specific formations, roles and instructions.
6. Add export/import JSON for portable saves.
7. Run accessibility, browser and device QA before deployment.

## Independence

FC Career Lab is an independent fan-made planning tool and is not affiliated with EA SPORTS or Electronic Arts. EA SPORTS FC and related marks belong to their respective owners.

## Android / phone support

The app includes responsive phone layouts, a compact bottom navigation bar, touch-friendly controls, safe-area spacing, and an installable PWA manifest with app icons. It is designed to run in mobile Chrome as well as desktop browsers.

To install on Android after deploying the app to an HTTPS host:
1. Open the deployed FC Career Lab URL in Chrome.
2. Open Chrome's three-dot menu.
3. Choose **Install app** or **Add to Home screen** (the wording depends on the device/browser).
4. Launch FC Career Lab from the new home-screen icon.

The service worker caches the app entry page and same-origin static assets after they are visited. This is a basic offline fallback, not a guarantee that every route or first-time visit works offline. Career saves remain in that browser's local storage and do not automatically sync between devices.
