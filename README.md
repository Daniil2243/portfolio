# Daniil Unkovskiy · Portfolio

[Русская версия](https://daniil2243.github.io/portfolio/) · [English site](https://daniil2243.github.io/portfolio/en/) · [Projects](https://daniil2243.github.io/portfolio/en/catalog/)

GitHub Pages serves the repository root. Edit the bilingual project table in `tools/portfolio/projects.tsv`, then run `python3 tools/portfolio/build.py`. Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root for local review. Open localhost on port 8000. Use localhost or HTTPS for Web Crypto.

The case studies distinguish fictional demos from the Yambda experiment. The four WordPress demos use temporary, independent WordPress Playground installations. PHP sources and blueprints are under `wordpress/`. Use `npx @wp-playground/cli server --blueprint wordpress/dental/blueprint.json --login` locally. For a normal WordPress installation, zip the dental theme folder, install and activate it on a fresh demo site. The theme seeds sample services once. Never expose automatic login on a public server. The old HTML exports are archived under en/wordpress-demos and are not linked as live CMS projects.

Gran Turismo has a browser-local inventory editor. Orbit CRM stores guest data separately from encrypted local user profiles, and exports unencrypted JSON. Do not use personal data. No live reservations, emails, payments or shared customer databases are connected. The Bitrix and Tilda cases use external hosting. Check availability before sharing the temporary Bitrix demo.

Screenshots are in work/. See media/SOURCES.md for imagery and fonts. Legacy QA files predate this release.
