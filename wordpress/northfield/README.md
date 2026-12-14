# Northfield Supply

Fictional WordPress development concept. Source implementation; installation and browser checks have not yet been run. No hosted demo is claimed.

## Local setup
Install Docker with Compose. In this directory create an untracked .env file containing DB_PASSWORD and DB_ROOT_PASSWORD, both unique random values. Export WP_ADMIN_PASSWORD with a unique password. Run `sh setup.sh` in Bash or WSL. Visit http://localhost:8082 and http://localhost:8082/wp-admin/ (user portfolioadmin). Mail sandbox: http://localhost:8022. Only loopback ports are exposed. Use fictional data. Do not deploy this local setup publicly.

Edit pages in Pages, edit navigation in Appearance > Menus, and verify the changes on the site. Edit Products, test quantity changes, stock, DEMO10 coupon and a fictional checkout using the demo order method. No real payments. Product photography, tax rates and advanced filters are not implemented yet.

Versions use upstream image tags and current free WordPress.org plugins. Exact resolved versions are printed by setup; pin tested versions before production. Requires network access for images/plugins. `docker compose down` stops the site; `docker compose down -v` deletes demo data.

## Validation pending
Runtime install, PHP lint, browser and admin checks, screenshots, accessibility and security review. This is not a production-ready deployment.
