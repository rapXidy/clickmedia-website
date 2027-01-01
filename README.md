# ClickMedia Producciones – React rebuild (English)

```
/frontend  React 18 + Vite + React Router (UI, all copy in src/content/en.js)
/backend   Node + Express API (contact form, newsletter) with validation, rate limiting, central error handling
```

## Run locally
```bash
npm run install:all
cp backend/.env.example backend/.env      # add SMTP details to send real email
cp frontend/.env.example frontend/.env
npm run dev                                # web: http://localhost:5173  api: http://localhost:4000
```
Without SMTP settings the API logs messages to the console in development and returns a clear 503 in production.

Set `CONTACT_TO` to the business inbox and `SMTP_FROM` to the SMTP sender. For Gmail, set `SMTP_HOST=smtp.gmail.com`, use port `587`, and set `SMTP_USER` and `SMTP_PASS` to the Gmail address and its app password. Each contact email includes the form fields and uses the customer's email as its reply address. Restart the backend after editing `backend/.env`.

## Production
`npm run build` outputs `frontend/dist`. Serve it from any static host and point `VITE_API_URL` at the API, or set `SERVE_FRONTEND=true` in `backend/.env` to let Express serve `frontend/dist`.

## Images
Images are loaded from the original ClickMedia site and Michael Maldonado's Adobe Portfolio. To host them yourself, download them into `frontend/public/images` and update the URLs in `src/content/en.js`. Every image falls back to a styled placeholder if it fails to load.
