# Daniil Unkovskiy — Web Developer Portfolio

Responsive websites, interactive browser tools, and independent WordPress development concepts. This branch is for review; the Russian portfolio on `main` has not been changed or merged.

- Russian live portfolio: https://daniil2243.github.io/portfolio/
- English deployment target (after owner approval): https://daniil2243.github.io/portfolio/en/
- Author: [Daniil Unkovskiy](https://github.com/Daniil2243) · [Email](mailto:danilunkovskij@gmail.com)
- [Russian documentation](README.ru.md)

## Projects

| Project | Type | English preview |
|---|---|---|
| Northfield Supply | WooCommerce concept | [Static WordPress export](en/wordpress-demos/northfield/index.html) · [Case study](en/case-studies/northfield/) |
| Harbor Digital Studio | Elementor concept | [Static WordPress export](en/wordpress-demos/harbor/index.html) · [Case study](en/case-studies/harbor/) |
| Oakline Home Services | Gutenberg / PHP concept | [Static WordPress export](en/wordpress-demos/oakline/index.html) · [Case study](en/case-studies/oakline/) |
| FrameSystem | Digital product website | [Demo](en/projects/landings/video-lesson/) |
| Math Trainer | Interactive educational app | [Demo](en/projects/apps/math-trainer/) |
| FORMA | Interactive estimator | [Demo](en/projects/landings/forma/) |
| LUMI | Wellness website | [Demo](en/projects/landings/lumi/) |
| Say Hello! | Language school | [Demo](en/projects/landings/sayhello/) |
| MOVE / 01 | Fitness website | [Demo](en/projects/landings/move/) |
| Aura Event | Event website | [Demo](en/projects/landings/aura-event/) |
| Milk & Bean | Cafe website | [Demo](en/projects/landings/coffee/) |
| Print Point | Print service website | [Demo](en/projects/websites/print-point/) |
| Heatline | HVAC service website | [Demo](en/projects/websites/heatline/) |

These are independent educational or fictional commercial concepts; no client history, business metrics or live payment integrations are claimed.

## Preview locally

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/en/. The Russian portfolio is the repository root. HTTP is required for the ES-module math trainer. The English practice collection is separately worded and retains the archive as further reading, not as a claim of publication permission. FrameSystem's animated preview and sample checklist are demonstrations, not a paid course; no email or payment is actually sent.

## WordPress source and local setup

| Project | Runtime port | Mailpit | Instructions |
|---|---|---|---|
| Oakline | 8081 | 8021 | [setup](wordpress/oakline/) |
| Northfield | 8082 | 8022 | [setup](wordpress/northfield/) |
| Harbor | 8083 | 8023 | [setup](wordpress/harbor/) |

Each Docker setup uses its own database, loopback port, theme, seed script, and untracked credentials. Do not deploy local admin credentials or test checkout publicly.

For a disposable alternative, install Node.js and the Playground CLI with `npm install --no-save @wp-playground/cli` in a local checkout, then run `node tools/playground-local.mjs oakline` (or `northfield`, `harbor`). The script uses curl and unzip and starts a local auto-login instance; never expose it publicly.

All three WordPress projects were booted using PHP 8.3 in WordPress Playground with SQLite during review (not the MariaDB Docker environment). The public static exports contain actual WordPress front-end markup, adapted for static hosting, with server-dependent controls disabled. Screenshots in `qa/wordpress` are from the local applications. The local runtime is not a publicly hosted WordPress instance.

## Repository map

- `en/`: English portfolio, case studies, localized browser applications, screenshots and static WordPress previews.
- `projects/`, `assets/`, `index.html`: original Russian portfolio; preserved.
- `wordpress/`: PHP themes, demo plugins, seeds, Compose and setup instructions.
- `tools/`: static and browser QA and original illustration generator.
- `qa/`: actual checks and runtime evidence; see [review report](qa/REPORT.md).

## Tests

```sh
python3 tools/check_english.py
node tools/check_math.mjs
# Install playwright in a disposable local environment and run its browser installer.
# Start the static server in another terminal, then:
node tools/browser-check.cjs
```

Lighthouse and browser reports are local observations, not a guarantee of production metrics. Native Docker/MariaDB and Mailpit require an environment with Docker installed. See the review report for unresolved tests.

## Publishing

GitHub Pages hosts static files only, not PHP or MySQL. Review the branch and draft PR first; after the owner approves a merge, configure Pages to serve the repository root. The English entry point is `/en/`. Static exports are explicitly labeled, and demo pages use `noindex`. To host a persistent WordPress backend, provision an appropriate WordPress-capable host and remove test credentials/processes; do not expose these local instances as production stores.

No hosting plans, domain names, licenses or payment processing were purchased.
