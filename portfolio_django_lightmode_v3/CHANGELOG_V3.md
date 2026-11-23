# V3 — React Light/Dark Mode integration (23 November 2026)

- Started with the **updated React upload (`portfolio (2).zip`)**, rather than replacing its new theme-aware styles with the old frontend.
- Restored Django-backed content hydration, API-driven visibility, project images/galleries, profile image/branding support, SEO metadata, and contact message persistence from V2.
- Kept the new Light Mode switch, localStorage preference, animations, responsive CSS, Arabic and English labels, and theme-aware globe/device styles.
- Added separate accent and hover colors for the Dark and Light modes in Django Admin. The site defaults to Light Mode as in the new uploaded frontend.
- Added migration `0003_light_theme_and_tool_color.py`; updates the default GitHub icon color to an adaptive CSS variable while preserving other customized tool colors.
- Added a safe `sync_ui_labels` command to add missing toggle translations to databases seeded before Light Mode, without overwriting existing translations.
- Updated the seed fixture from the latest supplied React data and labels; existing database content is **never** automatically overwritten by this seed.
- Added Node CMS compatibility tests and extra Django model/admin/API tests.

**Updating from V2:** Back up the database, media directory and `.env` files first; replace code, run `python manage.py migrate` and `python manage.py sync_ui_labels`, then install dependencies/build/test locally. See README_AR.md.
