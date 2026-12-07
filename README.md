# Anas Yaghi — Portfolio (React + Django)

**Live:** https://portfolio-v3.anasyaghi99.workers.dev/

My personal portfolio: a React front end with a Django back end that works as a CMS, so all content is edited from the Django Admin.

## Features

- React + Vite front end, deployed on Cloudflare Workers
- Light / dark theme
- Arabic and English (RTL / LTR)
- Django Admin CMS for projects, images, skills, messages and site settings
- Content loaded from the Django API, with a built-in fallback

## Structure

```
portfolio_django_lightmode_v3/
├── backend/    Django project (CMS + API)
└── frontend/   React app (Vite)
```

## Run locally

**Backend**

```bash
cd portfolio_django_lightmode_v3/backend
python -m venv .venv
.venv\Scripts\activate        # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py seed_portfolio
python manage.py createsuperuser
python manage.py runserver
```

**Frontend**

```bash
cd portfolio_django_lightmode_v3/frontend
npm install
cp .env.example .env
npm run dev
```

Full setup guide (Arabic): [README_AR.md](portfolio_django_lightmode_v3/README_AR.md)
