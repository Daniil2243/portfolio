# Oakline Home Services

Fictional WordPress development concept. Source implementation; installation and browser checks have not yet been run. No hosted demo is claimed.

## Local setup
Install Docker with Compose. In this directory create an untracked .env file containing DB_PASSWORD and DB_ROOT_PASSWORD, both unique random values. Export WP_ADMIN_PASSWORD with a unique password. Run `sh setup.sh` in Bash or WSL. Visit http://localhost:8081 and http://localhost:8081/wp-admin/ (user portfolioadmin). Mail sandbox: http://localhost:8021. Only loopback ports are exposed. Use fictional data. Do not deploy this local setup publicly.

Edit pages in Pages, edit navigation in Appearance > Menus, and verify the changes on the site. Edit Services in the admin. Submit a fictional quote and inspect Mailpit.

Versions use upstream image tags and current free WordPress.org plugins. Exact resolved versions are printed by setup; pin tested versions before production. Requires network access for images/plugins. `docker compose down` stops the site; `docker compose down -v` deletes demo data.

## Validation pending
Runtime install, PHP lint, browser and admin checks, screenshots, accessibility and security review. This is not a production-ready deployment.
