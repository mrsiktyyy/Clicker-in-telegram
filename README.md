# Telegram Clicker Mini App

## Structure
```text
clicker-bot/
├── server/
│   ├── index.js
│   └── package.json
├── web/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── assets/
│   └── wallpaper.jpg   # put your 16:9 wallpaper here
├── .env.example
├── .gitignore
└── README.md
```

## Run
1. Copy `.env.example` to `.env` and set `BOT_TOKEN` and `WEBAPP_URL`.
2. Put your wallpaper at `assets/wallpaper.jpg` (optional; CSS falls back to a dark gradient).
3. `cd server && npm install && npm start`
4. Host the `web` directory over HTTPS. Set `WEBAPP_URL` to the public Mini App URL.
5. Start the bot and open the Mini App from Telegram.

The server validates Telegram WebApp `initData` before serving/updating player data. SQLite is used for persistent coins/upgrades.

## Important security note
Never commit the bot token to GitHub or frontend files. Because a bot token was shared in chat, revoke/regenerate it in BotFather before deploying and put the new token only in `.env`.

## Production note
The database is server-side and Telegram `initData` is verified with the bot token. Auto-income is accrued server-side from elapsed time, so refreshing the page does not create free coins.
