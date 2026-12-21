# SimpleCalendar — Telegram Mini App (@ksojaleniy_bot)

Календарь с заметками внутри Telegram. Заметки сохраняются в `localStorage` и синхронизируются через `Telegram.WebApp.CloudStorage`.

## Вариант A — Cloudflare Workers (рекомендуется, 0 ₽)
1. Залей репозиторий `SimpleCalendar` в Cloudflare Workers (Connect to Git → репо `SimpleCalendar`).
2. После деплоя открой в браузере:
   ```text
   https://<твой-worker>.workers.dev/setup