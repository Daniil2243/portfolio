# Northfield Supply

Fictional WordPress development concept. Installed locally under WordPress Playground (PHP 8.3 and SQLite). See runtime evidence under qa/wordpress. No persistent hosted PHP demo is claimed.

## Local setup
Install Docker with Compose. In this directory create an untracked .env file containing DB_PASSWORD and DB_ROOT_PASSWORD, both unique random values. Export WP_ADMIN_PASSWORD with a unique password. Run `sh setup.sh` in Bash or WSL. Visit http://localhost:8082 and http://localhost:8082/wp-admin/ (user portfolioadmin). Mail sandbox: http://localhost:8022. Only loopback ports are exposed. Use fictional data. Do not deploy this local setup publicly.

Edit pages in Pages, edit navigation in Appearance > Menus, and verify the changes on the site. Edit Products, test quantity changes, stock, DEMO10 coupon and a fictional checkout using the demo order method. No real payments. Original product illustrations (not photography), sample USD tax rate, category/price/search controls are included; see runtime evidence for incomplete checkout and filtering verification.

Versions use upstream image tags and current free WordPress.org plugins. Exact resolved versions are printed by setup; pin tested versions before production. Requires network access for images/plugins. `docker compose down` stops the site; `docker compose down -v` deletes demo data.

## Additional validation pending
Docker/MariaDB and Mailpit, exhaustive browser/admin interactions, accessibility and security review. This is not a production-ready deployment.
