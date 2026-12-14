# Портфолио — Даниил Унковский

Живая версия: https://daniil2243.github.io/portfolio/

## Структура репозитория

- `index.html` — главная страница портфолио (10 проектов, Open Graph превью, контакты)
- `assets/` — оптимизированные обложки проектов (1280×860)
- `projects/landings/` — лендинги и страницы запуска онлайн-продуктов:
  - `video-lesson/` — страница онлайн-урока + PDF-гайда с выбором оплаты (РФ / весь мир) и сценарием автовыдачи
  - `lumi/` — студия ухода
  - `sayhello/` — онлайн-школа английского
  - `forma/` — студия интерьера
  - `move/` — фитнес-клуб
  - `aura-event/` — event-агентство
  - `coffee/` — кофейня
- `projects/websites/` — многоблочные сайты услуг с калькуляторами и каталогами:
  - `print-point/` — типография
  - `heatline/` — инженерная компания
- `projects/apps/` — интерактивные веб-приложения:
  - `math-trainer/` — олимпиадный математический тренажёр (ES-модули)

## Локальный просмотр

```bash
python -m http.server 8000
```

Откройте http://localhost:8000/ в браузере (для `math-trainer` требуется локальный HTTP-сервер из-за ES-модулей).

## English edition (review branch)

Preview locally: `python -m http.server 8000`, then open http://localhost:8000/en/. The public site on main is unchanged. The English page includes eight translated demo interfaces, two original Russian demos explicitly labelled RU (FrameSystem and Math Trainer), and three WordPress source implementations. Original screenshots are retained and identified as such.

### WordPress source projects

| Project | Local URL | Mail sandbox | Setup |
|---|---|---|---|
| Oakline Home Services | http://localhost:8081 | http://localhost:8021 | [README](wordpress/oakline/README.md) |
| Northfield Supply | http://localhost:8082 | http://localhost:8022 | [README](wordpress/northfield/README.md) |
| Harbor Digital Studio | http://localhost:8083 | http://localhost:8023 | [README](wordpress/harbor/README.md) |

Each setup uses its own database, local-only port, PHP theme, seed script, and untracked credentials. WordPress cannot run on GitHub Pages. None of these projects is claimed to be live or tested in a running WordPress environment.

### Before publishing

- Translate FrameSystem and Math Trainer, check task attribution and publication rights.
- Generate screenshots of actual English interfaces and WordPress frontend/admin.
- Run the static and runtime validation below, verify PHP lint and Docker setup, resolve any failures.
- Northfield: add product imagery, advanced filters and explicit sample tax rates; test checkout and stock changes.
- Harbor: verify editing seeded Elementor sections and create reusable templates.
- Confirm the preferred English spelling of the name. Review accessibility, mobile layouts, case studies and links.
- Merge into main only after owner approval; GitHub Pages must be configured to serve the repository root. Host WordPress separately if desired.

Run `python tools/check_english.py` from the repository root for basic static checks (not browser or runtime tests).
