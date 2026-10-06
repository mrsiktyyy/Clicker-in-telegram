# Vercel deployment

1. Залей содержимое проекта в GitHub.
2. В Vercel импортируй репозиторий.
3. **Root Directory оставь пустым / `.`** — НЕ выбирай `server`.
4. Framework Preset: Other.
5. Build Command: пусто.
6. Output Directory: пусто.
7. Добавь Environment Variable:
   - `BOT_TOKEN` = новый токен бота
8. Deploy.
9. Открой `https://твой-домен.vercel.app/` — главная страница должна открываться.

Важно: этот Vercel-вариант использует serverless API. Хранилище пользователей в нём временное и может сбрасываться при холодном старте. Для постоянного прогресса позже подключи Vercel Postgres/Redis или другую внешнюю БД.
