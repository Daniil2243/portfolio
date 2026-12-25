"""Build both languages, all case pages and the sitemap from one project list."""
from pathlib import Path
from html import escape
import os
os.chdir(Path(__file__).resolve().parents[2])
ROOT='https://daniil2243.github.io/portfolio/'
GH='https://github.com/Daniil2243'
SRC=GH+'/portfolio/tree/main/'
items=[s.split('|') for s in Path('tools/portfolio/projects.tsv').read_text().splitlines()]
assert all(len(i)==13 for i in items)
colors='c1c8d4 add8cf c4ceee d8c6af c3cdaa b5b9aa dac59b d2c7bd b6c1a9 cdc3e3 b2c3b6 c3c9a7 d2b89a 707773 dfc2bd c7c0f6 c2a598 b9c8ce a1b7b2 bfc2a9 d9e8cd cbc8ed'.split()
fincore_index=next(i for i, entry in enumerate(items) if entry[0]=='fincore')
astra_index=next(i for i, entry in enumerate(items) if entry[0]=='astra-glass')
standard_projects=[i for i in range(len(items)) if i not in (fincore_index,astra_index)]
project_order=[fincore_index,astra_index,*standard_projects]
external={'bitrix':'https://cd944994-bitrix-uymds.tw1.ru/atelier.php','sever':'https://think-kept-ragwort.tilda.ws/','tish':'https://think-kept-ragwort.tilda.ws/tish-studio'}
urls=[]
arrow='<svg class="arrow" aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 19 19 5M5 5h14v14"/></svg>'
def page(path,title,desc,inner,img='autos',theme=''):
 global r
 full=langpath+path
 r='../'*full.count('/') or './'
 urls.append(ROOT+full)
 h=escape(title);d=escape(desc)
 head=f'''<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{h}</title><meta name="description" content="{d}">
<link rel="canonical" href="{ROOT+full}"><link rel="alternate" hreflang="ru" href="{ROOT+path}"><link rel="alternate" hreflang="en" href="{ROOT}en/{path}"><link rel="alternate" hreflang="x-default" href="{ROOT+path}">
<meta property="og:title" content="{h}"><meta property="og:description" content="{d}"><meta property="og:type" content="website"><meta property="og:url" content="{ROOT+full}"><meta property="og:image" content="{ROOT}work/{img}.webp"><meta property="og:locale" content="{t('ru_RU','en_US')}">
<link rel="icon" href="{r}media/mark.svg"><link rel="preload" href="{r}media/onest-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{r}media/type.css"><link rel="stylesheet" href="{r}media/studio.css"></head>'''
 home=r+langpath
 site=f'''<body id="top" {theme}><a class="skip" href="#main">{t('К содержанию','Skip to content')}</a>
<header><a class="identity" href="{home}"><img alt="" width="56" height="36" src="{r}media/mark.svg">{name}</a>
<nav aria-label="{t('Навигация','Main')}"><a href="{home}catalog/">{t('Все проекты','All work')}</a><a href="{home}#services">{t('Услуги','Services')}</a><a href="#contact">{t('Контакты','Contact')}</a><details class="mobile"><summary>{t('Меню','Menu')}</summary><div><a href="{home}catalog/">{t('Все проекты','Projects')}</a><a href="{home}#services">{t('Услуги','Services')}</a><a href="#contact">{t('Контакты','Contact')}</a></div></details><a class="language" hreflang="{other}" lang="{other}" href="{r+otherpath+path}">{other.upper()}</a></nav></header>
<main id="main">{inner.replace('ROOT/',r).replace('HOME/',home)}</main>
<footer id="contact"><div><h2>{t('Обсудим проект?','Have a project in mind?')}</h2><p>{t('Напишите, что нужно сделать и к какому сроку. Если есть макет или действующий сайт, приложите ссылку.','Tell me what you need and when you need it. A link to a design or an existing site is a helpful starting point.')}</p>
<div class="contact-links"><a class="link" href="https://t.me/johanny224">Telegram {arrow}</a><a class="link" href="mailto:danilunkovskij@gmail.com">danilunkovskij@gmail.com {arrow}</a><a class="link" href="{GH}">GitHub {arrow}</a></div>
<div class="bottom"><span>© {name}</span><a href="#top">{t('Наверх','Back to top')} ↑</a></div></div></footer></body></html>'''
 if en:
  for key,*_ in items:
   if Path('en/work/'+key+'.webp').exists():
    site=site.replace(r+'work/'+key,r+'en/work/'+key)
    head=head.replace(ROOT+'work/'+key,ROOT+'en/work/'+key)
 f=Path(full,'index.html');f.parent.mkdir(exist_ok=True,parents=True);f.write_text(head+site)
def label(n):return n.split('~')[-1 if en else 0]
def card(i,feature=False):
 k,n,tags,tech,price,*fields=items[i];h='h3' if feature else 'h2'
 rank=project_order.index(i)
 attrs='fetchpriority="high"' if rank==0 else ('' if rank==1 else 'loading="lazy"')
 return f'''<a class="card" href="HOME/case-studies/{k}/" data-tags="{tags}" style="--paper:#{colors[i]}"><span class="picture"><img src="ROOT/work/{k}-sm.webp" srcset="ROOT/work/{k}-sm.webp 720w, ROOT/work/{k}.webp 1440w" sizes="(max-width:670px) 80vw, {'40vw' if feature else '30vw'}" width="1440" height="960" {attrs} alt=""></span>
<div class="row-title"><{h}>{escape(label(n))}</{h}>{arrow}</div><p>{fields[en]}</p></a>'''

def build_astra(i, tech, category, summary, solution, role):
 titles=[t('Концепция Astra Glass','Astra Glass concept'),
  t('Три темы оформления','Three visual themes'),
  t('Работающие сборки','Working builds'),
  t('Замеры производительности','Performance measurements'),
  t('Три идеи для рекламы','Three advertising concepts')]
 figures=[]
 selectors=[]
 for number,title in enumerate(titles,1):
  src=f'ROOT/work/astra-glass/astra-ru-{number:02}.png'
  priority='fetchpriority="high"' if number==1 else 'loading="lazy"'
  figures.append(f'''<figure data-astra-slide>
   <a href="{src}"><img src="{src}" width="1920" height="1080" {priority} alt="{title}"></a>
   <figcaption>{number} / {len(titles)} · {title}</figcaption>
  </figure>''')
  selectors.append(f'<button type="button" data-astra-select="{number-1}" aria-label="{title}">{number}</button>')
 rows=[(t('Реализация','Implementation'),solution),(t('Моя работа','My contribution'),role),(t('Технологии','Technology'),tech)]
 details=''.join(f'<div><dt>{key}</dt><dd>{escape(value)}</dd></div>' for key,value in rows)
 note=t('Нажмите на слайд, чтобы открыть его в полном размере.','The slides are in Russian. Select an image to open it at full size.')
 page('case-studies/astra-glass/','Astra Glass · '+category+' — '+name,summary,f'''<article class="case"><div class="crumb"><a href="HOME/catalog/">← {t('Все проекты','All projects')}</a><span class="muted">0.5 Preview</span></div>
 <div class="intro"><div><span>{category}</span><h1>Astra Glass</h1></div><div><p>{summary}</p><div class="actions"><a class="btn" href="#slides">{t('Смотреть презентацию','View presentation')} ↓</a></div></div></div>
 <section id="slides" class="astra-slides" aria-labelledby="astra-slides-title" data-astra-deck>
  <h2 id="astra-slides-title">{t('Презентация','Presentation')}</h2>
  <p class="muted">{note}</p>
  <div aria-live="polite">{''.join(figures)}</div>
  <div class="astra-controls" data-astra-controls hidden>
   <button type="button" data-astra-step="-1" aria-label="{t('Предыдущий слайд','Previous slide')}">←</button>
   <div role="group" aria-label="{t('Выбрать слайд','Select slide')}">{''.join(selectors)}</div>
   <button type="button" data-astra-step="1" aria-label="{t('Следующий слайд','Next slide')}">→</button>
  </div>
 </section>
 <dl>{details}</dl>
 <a class="case-nav" href="HOME/case-studies/autos/">{t('Далее','Next')} · Gran Turismo →</a></article><script src="ROOT/media/astra-slides.js" defer></script>''','astra-glass',f'style="--paper:#{colors[i]}"')

def build_fincore(i, tech, category, summary, workflows):
 repo=GH+'/FinCore'
 readme=t('README.md','README_EN.md')
 actions=f'<a class="btn" href="{repo}">{t("Исходный код","Source code")} {arrow}</a><a class="link" href="{repo}/blob/main/{readme}">{t("Документация","Documentation")} {arrow}</a>'
 has_recording=Path('work/fincore-demo.mp4').exists()
 desktop_alt=t('Панель счетов и операций','Account and activity dashboard') if has_recording else t('Вход на компьютере','Desktop sign-in')
 mobile_alt=t('Панель на телефоне','Mobile dashboard') if has_recording else t('Регистрация на телефоне','Mobile registration')
 screens=''.join(f'<a href="ROOT/work/fincore{suffix}.webp"><img src="ROOT/work/fincore{suffix}.webp" width="{w}" height="{h}" alt="FinCore · {alt}"></a>' for suffix,w,h,alt in [('',1440,960,desktop_alt),('-mobile',390,844,mobile_alt)])
 video=''
 if has_recording:
  actions+=f'<a class="link" href="#demo">{t("Видео работы","Recorded demo")} {arrow}</a>'
  video=f'''<section id="demo" aria-labelledby="demo-title"><h2 id="demo-title">{t('Запись работы приложения','Application walkthrough')}</h2>
  <p>{t('На записи видно, как сделать перевод, найти его в истории, пополнить счёт через симулятор платёжного провайдера и проверить журнал действий. Приложение запущено локально с NestJS, PostgreSQL и Redis.','The recording shows a transfer, transaction search, a deposit through the simulated payment provider, and the audit log. It was captured in a local build with NestJS, PostgreSQL, and Redis.')}</p>
  <video controls playsinline preload="metadata" width="1440" height="960" style="display:block;width:100%;height:auto" poster="ROOT/work/fincore.webp"><source src="ROOT/work/fincore-demo.mp4" type="video/mp4">{t('Браузер не поддерживает встроенное видео.','Your browser cannot play the embedded video.')}</video>
  <p><a class="link" href="ROOT/work/fincore-demo.mp4">{t('Открыть видеофайл','Open the video file')} {arrow}</a></p></section>'''
 rows=[(t('Технологии','Technology'),tech),(t('Сценарии','Workflows'),workflows),
  (t('Учёт операций','Financial records'),t('Суммы хранятся в целых центах. PostgreSQL блокирует строки счетов в порядке их идентификаторов. Списание, зачисление и проводки сохраняются в одной транзакции. Ключ идемпотентности связывает повтор запроса с исходной операцией.','Amounts use integer cents. PostgreSQL acquires account row locks in account ID order. Debits, credits, and accounting entries commit in the same transaction. An idempotency key ties retries to the original operation.')),
  (t('Безопасность','Security'),t('Сервер проверяет права доступа к счетам и роли пользователей. Access token хранится в памяти браузера, а refresh token передаётся в HttpOnly cookie. Redis применяется для кеша аналитики и ограничения частоты запросов.','The server checks account access and user roles. The browser keeps the access token in memory and sends the refresh token in an HttpOnly cookie. Redis supports analytics caching and rate limiting.')),
  (t('Платёжный сценарий','Payment flow'),t('Пользователь создаёт виртуальное пополнение. Симулятор отправляет подписанное webhook-событие. Сервер обрабатывает событие и завершает операцию или фиксирует отказ.','A user creates a virtual deposit. The simulator sends a signed webhook event. The server processes the event and completes the operation or records a decline.')),
  (t('Запуск и API','Local setup and API'),t('Docker Compose запускает React, NestJS, PostgreSQL и Redis. Swagger доступен в запущенной сборке по пути /api/docs. Все суммы и данные демонстрационные.','Docker Compose starts React, NestJS, PostgreSQL, and Redis. Swagger is available at /api/docs in the running application. All balances and records are for demonstration.'))]
 details=''.join(f'<div><dt>{key}</dt><dd>{escape(value)}</dd></div>' for key,value in rows)
 page('case-studies/fincore/','FinCore · '+category+' — '+name,summary,f'''<article class="case"><div class="crumb"><a href="HOME/catalog/">← {t('Все проекты','All projects')}</a><span class="muted">{t('Демонстрационный проект','Demo project')}</span></div>
 <div class="intro"><div><span>{category}</span><h1>FinCore</h1></div><div><p>{summary}</p><div class="actions">{actions}</div></div></div>
 <div class="screens">{screens}</div>{video}<dl id="architecture">{details}</dl>
 <a class="case-nav" href="HOME/case-studies/autos/">{t('Далее','Next')} · Gran Turismo →</a></article>''','fincore',f'style="--paper:#{colors[i]}"')
for en in [0,1]:
 t=lambda a,b:b if en else a
 lang=t('ru','en');other=t('en','ru');langpath=t('','en/');otherpath=t('en/','')
 name=t('Даниил Унковский','Daniil Unkovskiy')
 services=[
 ('Сайты под ключ','Websites from planning to launch','Продумываю разделы, собираю страницы, подключаю формы и публикую сайт на вашем домене.','I plan the structure, build responsive pages, connect forms and publish the site on your domain.'),
 ('Вёрстка по Figma','Figma implementation','Переношу макет в HTML, CSS и JavaScript. Проверяю, как работают меню, формы и состояния элементов на разных экранах.','I turn designs into responsive HTML, CSS and JavaScript and test menus, forms and interaction states at different screen sizes.'),
 ('Интернет-магазины и каталоги','Online stores and catalogs','Настраиваю категории, фильтры, карточки товаров и корзину. Подбираю CMS с учётом того, кто обновляет каталог.','I build categories, filters, product pages and carts, and choose a CMS that fits the way your team updates inventory.'),
 ('Доработка сайта','Updates and maintenance','Исправляю ошибки вёрстки, ускоряю загрузку изображений и добавляю разделы на существующий сайт.','I fix layout issues, reduce image load times and extend existing sites.'),
 ('Веб-приложения','Web applications','Разрабатываю калькуляторы, личные кабинеты и инструменты для работы с заявками.','I build quote calculators, account areas and tools for tracking incoming requests.'),
 ('Автоматизация процессов','Workflow automation','Пишу скрипты на Python для повторяющихся задач, от обработки выгрузок до подготовки отчётов.','I write Python scripts to process recurring exports and generate reports.'),
 ('Интеграции и данные','Integrations and data','Соединяю формы с внешними сервисами через API, проверяю данные перед импортом и настраиваю выгрузку.','I connect forms to external APIs, validate incoming records and set up exports.')]
 service=''.join(f'<details><summary>{s[en]}</summary><p>{s[en+2]}</p></details>' for s in services)
 intro=t('Я Даниил, веб-разработчик. Делаю сайты и магазины, помогаю компаниям принимать заявки и автоматизировать работу с данными.','I’m Daniil, a web developer. I build websites, online stores and tools that help teams manage leads and automate data work.')
 page('',name+t(' — веб-разработчик · сайты и приложения',' — Web Developer · Websites and Apps'),intro,f'''
 <section class="lead"><h1>{t('Сайты и приложения<br><em>для бизнеса.</em>','Websites &amp; apps<br><em>for businesses.</em>')}</h1>
 <div class="bio"><p>{intro}</p><div class="actions"><a class="btn" href="#work">{t('Смотреть проекты','Explore work')} <span aria-hidden="true">↓</span></a><a class="link" href="#contact">{t('Связаться','Get in touch')} {arrow}</a></div></div></section>
 <section id="work"><div class="heading"><h2>{t('Избранные проекты','Selected work')}</h2><a href="HOME/catalog/">{t('Все проекты','All projects')} →</a></div>
 <div class="pairs">{''.join(card(i,True) for i in project_order[:8])}</div><div class="more"><a href="HOME/catalog/" class="btn">{t('Весь каталог','View all projects')} →</a></div></section>
 <section id="services"><h2>{t('Услуги','Services')}</h2><div>{service}</div></section>''')
 groups=[('all','Все','All'),('web','Веб-сайты','Websites'),('shop','Интернет-магазины','E-commerce'),('apps','Веб-приложения','Web apps'),('desktop','Приложения для ПК','Desktop apps'),('wp','WordPress','WordPress'),('bitrix','1С-Битрикс','1C-Bitrix'),('tilda','Tilda','Tilda'),('python','Python и автоматизация','Python & automation'),('ai','AI/ML','AI/ML')]
 filters=''.join(f'<button data-group="{g[0]}" aria-pressed="{str(i==0).lower()}">{g[1+en]}</button>' for i,g in enumerate(groups))
 page('catalog/',t('Каталог проектов','Project directory')+' · '+name,t('Демонстрационные сайты, веб-приложения, CMS и эксперимент по машинному обучению.','Explore working demos, web apps, content management systems and machine learning research.'),f'''
 <div class="catalog"><div class="crumb"><a href="HOME/">← {t('На главную','Home')}</a></div><h1>{t('Все проекты','All projects')}</h1>
 <div class="filters" role="group" aria-label="{t('Категория','Category')}">{filters}<output aria-live="polite"></output></div>
 <div class="pairs">{''.join(card(i) for i in project_order)}</div></div><script src="ROOT/media/catalog.js" defer></script>''')
 for i,(k,n,tags,tech,price,*f) in enumerate(items):
  title=label(n);category,task,solution,role=f[en::2]
  if k=='fincore':
   build_fincore(i,tech,task,solution,role)
   continue
  if k=='astra-glass':
   build_astra(i,tech,category,task,solution,role)
   continue
  cms='wp' in tags
  source=None
  if k in external:demo=external[k]
  elif cms:
   source=SRC+'wordpress/'+k
   demo='https://playground.wordpress.net/?blueprint-url='+ROOT+'wordpress/'+('dental-en' if k=='dental' and en else k)+'/blueprint.json'
  else:
   kind='apps' if k in ['math-trainer','yambda','line','autos'] else 'websites' if k in ['heatline','print-point'] else 'landings'
   path=langpath+f'projects/{kind}/{k}/'
   demo='ROOT/'+path;source=SRC+path
  if k=='yambda':source=GH+'/yambda-gpt2-rl'
  btn=t('Запустить WordPress','Launch WordPress') if cms else t('Открыть проект','Open project')
  actions=f'<a class="btn" href="{demo}">{btn} {arrow}</a>'
  if source:actions+=f'<a class="link" href="{source}">GitHub {arrow}</a>'
  kind=t('Исследование','Research') if k=='yambda' else t('Демопроект','Demo project')
  rows=[(t('Задача','Brief'),task),(t('Решение','Solution'),solution),(t('Моя работа','My contribution'),role),(t('Технологии','Technology'),tech)]
  if cms:rows.append((t('Как открыть','How to try it'),t('WordPress Playground загрузит PHP и базу данных в браузере. Первый запуск может занять минуту. Правки доступны только в этой сессии.','WordPress Playground loads PHP and a database in your browser. Allow a minute for setup. Edits are local to this session.')))
  if price!='0':
   quote=t(['','10–20 тыс. ₽','15–35 тыс. ₽','30–65 тыс. ₽','50–110 тыс. ₽'],['','$250–500','$400–850','$800–1,600','$1,200–2,800'])[int(price)]
   rows.append((t('Ориентир по бюджету','Indicative budget'),quote+t(' за похожий объём. Лицензии, хостинг и внешние интеграции оцениваются отдельно.',' for a similar scope. Hosting, licenses and external integrations are quoted separately.')))
  note=t('',' · Russian demo') if k in external else ''
  position=standard_projects.index(i)
  adjacent=items[standard_projects[(position+1)%len(standard_projects)]]
  screens=''.join(f'<a href="ROOT/work/{k}{s}.webp"><img src="ROOT/work/{k}{s}.webp" width="{w}" height="{h}" alt="{escape(title)} · {alt}"></a>' for s,w,h,alt in [('',1440,960,t('Экран компьютера','Desktop view')),('-mobile',390,844,t('Мобильный экран','Mobile view'))])
  details=''.join(f'<div><dt>{key}</dt><dd>{escape(value)}</dd></div>' for key,value in rows)
  page('case-studies/'+k+'/',title+' · '+category+' — '+name,task,f'''<article class="case"><div class="crumb"><a href="HOME/catalog/">← {t('Все проекты','All projects')}</a><span class="muted">{kind}{note}</span></div>
 <div class="intro"><div><span>{category}</span><h1>{escape(title)}</h1></div><div><p>{task}</p><div class="actions">{actions}</div></div></div>
 <div class="screens">{screens}</div><dl>{details}</dl><a class="case-nav" href="HOME/case-studies/{adjacent[0]}/">{t('Далее','Next')} · {label(adjacent[1])} →</a></article>''',k,f'style="--paper:#{colors[i]}"')
def sitemap(locations):
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{u}</loc></url>\n' for u in locations)+'</urlset>'
Path('sitemap.xml').write_text(sitemap(urls))
Path('en/sitemap.xml').write_text(sitemap([u for u in urls if '/en/' in u]))
