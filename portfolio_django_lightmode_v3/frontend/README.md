# React Portfolio — Django-connected Light/Dark Mode

This is the updated uploaded React/Vite frontend, integrated with the Django CMS backend (`../backend`). It keeps the uploaded sand/blue light mode, black/lime dark mode and language toggle.

- `npm install` then `npm run dev` (`http://localhost:5173`)
- Start Django on `http://127.0.0.1:8000` so Vite's `/api` proxy can read content and submit messages.
- For a separately hosted backend, configure `VITE_API_BASE_URL` in `.env` before building.
- `npm run test:cms` runs dependency-free Node integration checks for the content hydration and theme CSS rules.
- `npm run build` builds the production frontend after installing dependencies.

See `../README_AR.md` for the Windows setup and V2→V3 database migration steps.
