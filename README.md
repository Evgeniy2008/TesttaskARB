# Ad Campaigns Tracker

Міні-додаток для обліку рекламних кампаній, подій і розрахунку CTR.

## Локальний запуск

1. Імпортуй БД:
   - відкрий MySQL і виконай (database.sql)

2. Перевір налаштування БД у [api/config/config.php](api/config/config.php):
   - `host`, `name`, `user`, `pass`

3. Запусти OpenServer:
   - домен проєкту: `http://websiteForTask`

4. Запусти фронтенд:
   - перейди в [frontend](frontend)
   - виконай:
     - `npm install`
     - `npm run dev`

5. Відкрий застосунок:
   - `http://localhost:5173`

## Налаштування CORS

Щоб фронтенд коректно звертався до API, у [api/config/config.php](api/config/config.php) в блоці `cors.allowed_origins` мають бути дозволені адреси фронтенда, наприклад:

- `http://localhost:5173` (Vite dev)
- `http://localhost:3000` (альтернатива)
- `http://websiteForTask` (домен OpenServer)

Якщо запускаєш фронтенд на іншому порту або домені, додай його в цей список і перезапусти OpenServer.

## API

- `POST /api/campaigns` — створити кампанію
- `GET /api/campaigns` — список кампаній
- `POST /api/events` — записати подію
- `GET /api/stats` — статистика за кампаніями