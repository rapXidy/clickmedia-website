# AGENT.md

Guidance for AI coding agents (and humans) working on this repo.

## Project
Marketing site for **ClickMedia Producciones**, an audiovisual production company run by **Michael Maldonado** (London, UK, +44 7466 305502). It is an English rebuild of https://clickmediaproducciones.com/ (originally Spanish), using film material from https://michael-gt-maldonado.myportfolio.com/work.

## Layout
- `frontend/`: React 18 + Vite + React Router 6. Plain CSS in `src/styles/global.css` (design tokens on `:root`).
- `backend/`: Express 4 (ESM). Routes in `src/routes`, middleware in `src/middleware`, config in `src/config.js`.
- Root `package.json`: convenience scripts (`install:all`, `dev`, `build`, `start`).

## Commands
- `npm run install:all`, then `npm run dev` (web :5173, api :4000; Vite proxies `/api`).
- `npm run build` builds the frontend into `frontend/dist`.

## Conventions
- **All user-facing copy lives in `frontend/src/content/en.js`.** Never hard-code text in components (a few validation strings in `Forms.jsx` mirror the backend and should move into the dictionary during localization).
- Default language is **English**. Planned: French and Spanish dictionaries (`fr.js`, `es.js`, same shape as `en.js`), a `LanguageProvider`, and auto-detection from `navigator.languages` / a region hint, with a visible language switcher. English stays the fallback.
- Components: function components + hooks, one component per file in `components/` (page sections are grouped in `Sections.jsx`). Pages are lazy-loaded in `App.jsx`.
- Images go through `SmartImage` (lazy loading + fallback). Never use a bare `<img>` for remote assets.
- Styling: use the CSS variables; keep visible focus states and `prefers-reduced-motion`; stay responsive down to 360px.

## Error handling rules
- Frontend: `ErrorBoundary` wraps the app and each route; network calls go through `api/client.js` (timeout, typed `ApiError`); forms show field-level and form-level messages in `aria-live` regions.
- Backend: throw `AppError(message, status, details)`; wrap async handlers in `asyncHandler`; validate bodies with `validate(zodSchema)`; every failure returns `{ error: { message, status, fields? } }` via `errorHandler`. Never leak stack traces in production. Process-level handlers and graceful shutdown are in `server.js`.
- Forms have a honeypot field (`website`) and the API is rate-limited (20 requests / 15 min / IP).

## Security
- Do not commit `.env`. Secrets (SMTP) are read in `backend/src/config.js` only.
- Keep `helmet`, CORS allow-list (`CORS_ORIGIN`) and the 10 kb body limit.
- External embeds: only Adobe Portfolio players (`www-ccv.adobe.io`) via lazy-loaded `<iframe>`.

## Known gaps / TODO
- Localization (fr/es + auto-detect) not yet implemented.
- Images are hot-linked from the original sites; self-host them in `frontend/public/images` for production.
- Film titles for The Decision and Meditation were matched from the portfolio's page order; verify the embed IDs.
- No automated tests yet (suggested: Vitest + Testing Library; Supertest for the API).
