# VELORA — интернет-магазин мебели (демо)

React + Vite + React Router + localStorage.

    npm install
    npm run dev       # разработка, http://localhost:5173
    npm run build     # продакшн-сборка в dist/

Структура: `src/pages` (страницы), `src/components` (шапка, карточка, иллюстрации),
`src/context/Store.jsx` (корзина и избранное с сохранением), `src/data/products.js` (каталог).

Иллюстрации мебели — векторные (`src/components/Art.jsx`). Чтобы подключить фотографии,
добавьте поле `image` в товары и замените `<Art />` на `<img />` в `ProductCard.jsx` и `Product.jsx`.
Для статического хостинга настройте перенаправление всех путей на `index.html`.
