# Публикация VELORA через GitHub и Vercel

Итог: сайт с постоянной ссылкой вида `https://velora-xxxx.vercel.app`, который открывается у любого человека. Бесплатного тарифа Vercel (Hobby) достаточно. Реальных платежей в проекте нет: оформление заказа демонстрационное.

## Что понадобится
- Аккаунт на https://github.com
- Аккаунт на https://vercel.com (удобнее всего войти через GitHub)
- Установленные Node.js 24.x и Git (проект фиксирует Node.js 24.x в package.json и .nvmrc)

## 1. Проверьте проект локально
```bash
unzip velora.zip && cd velora
npm install
npm run test:routes   # проверка всех страниц, должно закончиться строкой «Все маршруты ... без ошибок»
npm run build         # создаёт папку dist
npm run preview       # откройте http://localhost:4173 и проверьте сайт
```

## 2. Загрузите проект на GitHub
1. На github.com нажмите **New repository**, назовите его `velora-store`, оставьте пустым (без README и .gitignore), нажмите **Create repository**.
2. В папке проекта выполните (подставьте свой адрес репозитория):
```bash
git init
git add .
git commit -m "VELORA: первая версия"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГИН/velora-store.git
git push -u origin main
```
Файл `.gitignore` уже исключает `node_modules` и `dist`, поэтому они не загрузятся.

## 3. Подключите репозиторий к Vercel
1. На vercel.com нажмите **Add New… → Project**.
2. Нажмите **Import** рядом с `velora-store` (при первом входе разрешите Vercel доступ к GitHub).
3. Проверьте настройки (обычно они определяются сами из `vercel.json`):
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Node.js Version: 24.x (Settings → Build and Deployment). В `package.json` и `.nvmrc` также задана версия 24
   - Root Directory: пусто (`package.json` и `index.html` должны лежать в корне репозитория)
4. Нажмите **Deploy**. Через 1–2 минуты появится ссылка на сайт.

## 4. Проверьте опубликованный сайт
Откройте напрямую (вставив адрес в новую вкладку) и обновите страницу клавишей F5:
- `/catalog`, `/catalog?cat=sofas`
- `/product/sora`
- `/cart`, `/favorites`, `/checkout`
- `/about`, `/contacts`

Все страницы должны открываться, а несуществующий адрес показывает страницу «Такой страницы нет». Это обеспечивает правило перенаправления в `vercel.json`.

Затем проверьте на телефоне: меню, добавление в корзину, перезагрузка (корзина сохраняется).

## 5. Постоянная ссылка и домен
- Ссылка `*.vercel.app` остаётся постоянной. Изменить имя: **Project → Settings → Domains → Edit**.
- Свой домен: **Settings → Domains → Add**, затем внесите DNS-записи, которые покажет Vercel.

## 6. Как обновлять сайт
Внесите изменения и выполните:
```bash
git add . && git commit -m "Описание изменений" && git push
```
Vercel сам соберёт и опубликует новую версию. Каждое обновление можно откатить: **Deployments → … → Promote to Production** на предыдущей сборке.

## Частые проблемы
| Симптом | Решение |
|---|---|
| 404 при обновлении страницы | Убедитесь, что `vercel.json` лежит в корне репозитория и загружен на GitHub |
| Сборка падает | Откройте лог в Deployments. Выполните `npm run build` локально, исправьте ошибку и сделайте `git push` |
| Пустая страница | Проверьте, что Output Directory — `dist`, и откройте консоль браузера (F12) |
| Другая версия Node или ошибка про Node.js 20 | Settings → Build and Deployment → Node.js Version → 24.x. Node.js 20 на Vercel отключён |
| Ошибка про `/src/main.jsx` или `index.html` не найден | 1) В репозитории `package.json` и `index.html` должны быть в корне, а не внутри вложенной папки `velora/`. Если они во вложенной папке, укажите её в Settings → Build and Deployment → Root Directory. 2) Файл должен называться ровно `main.jsx` (не `Main.jsx`): на Vercel регистр букв важен. Перед сборкой это проверяет `scripts/check-structure.mjs` |
| Нет шрифтов | Шрифты загружаются с Google Fonts; без интернета используются Georgia и системный шрифт |

## Важно знать
- Корзина и избранное хранятся в браузере каждого посетителя (`localStorage`): между устройствами они не синхронизируются.
- Заказы и сообщения из формы контактов никуда не отправляются. Для реального магазина нужен сервер и платёжный провайдер.
- Иллюстрации товаров векторные. Фотографии добавьте в папку `public/images` и подключите по инструкции в `README.md`.
