# Vue Auth App (Vite + Vue 3 + Pinia + Vue Router)

Короткая инструкция, чтобы запустить проект локально в VS Code.

## Требования
- Node.js (рекомендуется LTS) — скачай с https://nodejs.org/
- Git не обязателен

## Запуск (копировать в терминал VS Code, в папке проекта)
1. Установить зависимости:
   ```bash
   npm install
   ```
2. Запустить dev-сервер:
   ```bash
   npm run dev
   ```
3. Открыть в браузере: http://localhost:5173

## Структура
- `src/main.js` — точка входа
- `src/router/index.js` — маршруты + защита /dashboard
- `src/store/auth.js` — Pinia store (хранит user в localStorage)
- `src/api/authAPI.js` — реализация backend (по умолчанию — localStorage). Замените на реальный API при необходимости.
- `src/components` — формы регистрации/логина
- `src/views` — страницы

## Заменить на реальный backend
В `src/api/authAPI.js` находятся функции `register` и `login`. Сейчас они работают через localStorage.
Если работодатель дал `authAPI` (адрес и формат), замените реализацию, используя `fetch` или `axios`.
