# Браузерные проверки

Для локального прогона нужны Python 3 и Node.js 20 или новее. Из корня репозитория:

```sh
python3 scripts/build.py
npm ci
npx playwright install chrome webkit
npm test
```

Playwright поднимает локальный сервер для `build/site/index.html`. В Chrome и WebKit с профилем iPhone 13 проверяются поиск школы, проход к ступеням, подход к «Доброму дяде», вход и выход по E. Автономный `build/shebekino.html` проверяется через `file://` с отключёнными HTTP-запросами.

Скриншоты маршрутов и трассировки ошибок лежат в `build/browser-results/`. Отчёт открывается из `build/browser-report/index.html`.

В проверке PR артефакт `shebekino-preview` содержит сайт с ресурсами и автономный HTML. Чтобы открыть сайт после скачивания, распакуй архив и запусти `python3 -m http.server --directory site 8000` в папке с распакованными файлами. Скриншоты и отчёт находятся в артефакте `shebekino-browser-report`.
