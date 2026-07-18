# FryLedger Web

Sibling React (Vite) app for the [MONGO-CRUD](../MONGO-CRUD) Lahore fries API.

## Run

Terminal 1 — API (`MONGO-CRUD`):

```bash
cd ../MONGO-CRUD
npm run dev
```

Terminal 2 — UI:

```bash
npm install
npm run dev
```

Open http://localhost:5173. Vite proxies `/api` and `/uploads` to `http://localhost:5000`.

Optional: set `VITE_API_URL` in `.env` if the API is not on localhost:5000 (leave empty when using the proxy).

## Features

- Public timeline with fries photos
- Register / login (JWT in localStorage)
- Create, edit, delete your own fries logs (multipart image upload)
