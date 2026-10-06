import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import { Telegraf, Markup } from 'telegraf';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT || 3000);
const BOT_TOKEN = process.env.BOT_TOKEN;
const WEBAPP_URL = process.env.WEBAPP_URL;
if (!BOT_TOKEN || !WEBAPP_URL) throw new Error('BOT_TOKEN and WEBAPP_URL are required');

const db = new Database(path.join(__dirname, 'clicker.db'));
db.pragma('journal_mode = WAL');
db.exec(`CREATE TABLE IF NOT EXISTS users (telegram_id TEXT PRIMARY KEY, username TEXT, first_name TEXT, coins INTEGER NOT NULL DEFAULT 0, click_level INTEGER NOT NULL DEFAULT 1, auto_level INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL)`);

const app = express();
app.use(express.json({ limit: '64kb' }));
app.use('/assets', express.static(path.join(root, 'assets'), { maxAge: '7d' }));
app.use(express.static(path.join(root, 'web')));

function validateInitData(initData) {
  if (!initData || typeof initData !== 'string') return null;
  const params = new URLSearchParams(initData);
  const hash = params.get('hash');
  if (!hash) return null;
  params.delete('hash');
  const dataCheckString = [...params.entries()].sort(([a],[b]) => a.localeCompare(b)).map(([k,v]) => `${k}=${v}`).join('\n');
  const secret = crypto.createHmac('sha256', 'WebAppData').update(BOT_TOKEN).digest();
  const calculated = crypto.createHmac('sha256', secret).update(dataCheckString).digest('hex');
  if (!crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(calculated))) return null;
  const authDate = Number(params.get('auth_date'));
  if (!authDate || Math.abs(Date.now()/1000 - authDate) > 86400) return null;
  try { return JSON.parse(params.get('user') || '{}'); } catch { return null; }
}

function auth(req, res, next) {
  const user = validateInitData(req.get('X-Telegram-Init-Data'));
  if (!user?.id) return res.status(401).json({ error: 'Unauthorized' });
  req.tgUser = user;
  next();
}

const getUser = db.prepare('SELECT * FROM users WHERE telegram_id=?');
const createUser = db.prepare('INSERT INTO users (telegram_id, username, first_name, updated_at) VALUES (?,?,?,?)');
function ensureUser(u) {
  let row = getUser.get(String(u.id));
  if (!row) { createUser.run(String(u.id), u.username || '', u.first_name || '', Date.now()); row = getUser.get(String(u.id)); }
  return row;
}

function accrue(row) {
  const now = Date.now();
  const elapsed = Math.max(0, Math.floor((now - row.updated_at) / 1000));
  if (elapsed > 0 && row.auto_level > 0) {
    db.prepare('UPDATE users SET coins=coins+?, updated_at=? WHERE telegram_id=?').run(elapsed * row.auto_level, now, row.telegram_id);
    row = getUser.get(row.telegram_id);
  }
  return row;
}

function state(row) {
  row = accrue(row);
  const clickValue = row.click_level;
  const autoPerSec = row.auto_level;
  const clickCost = Math.floor(25 * Math.pow(1.65, row.click_level - 1));
  const autoCost = Math.floor(50 * Math.pow(1.8, row.auto_level));
  return { coins: row.coins, clickValue, autoPerSec, clickLevel: row.click_level, autoLevel: row.auto_level, clickCost, autoCost };
}

app.get('/api/state', auth, (req,res) => { const row=ensureUser(req.tgUser); res.json(state(row)); });

app.post('/api/click', auth, (req,res) => {
  const row=accrue(ensureUser(req.tgUser));
  const now=Date.now();
  // One click request may grant at most the current click value; server remains source of truth.
  db.prepare('UPDATE users SET coins=coins+?, updated_at=? WHERE telegram_id=?').run(row.click_level, now, String(req.tgUser.id));
  res.json(state(getUser.get(String(req.tgUser.id))));
});

app.post('/api/buy', auth, (req,res) => {
  const kind=req.body?.kind;
  const id=String(req.tgUser.id);
  const row=ensureUser(req.tgUser);
  const cost = kind==='click' ? Math.floor(25*Math.pow(1.65,row.click_level-1)) : kind==='auto' ? Math.floor(50*Math.pow(1.8,row.auto_level)) : null;
  if (!cost) return res.status(400).json({error:'Bad upgrade'});
  if (row.coins < cost) return res.status(400).json({error:'Not enough coins'});
  if (kind==='click') db.prepare('UPDATE users SET coins=coins-?, click_level=click_level+1, updated_at=? WHERE telegram_id=?').run(cost,Date.now(),id);
  else db.prepare('UPDATE users SET coins=coins-?, auto_level=auto_level+1, updated_at=? WHERE telegram_id=?').run(cost,Date.now(),id);
  res.json(state(getUser.get(id)));
});

app.get('/health', (_,res)=>res.json({ok:true}));

const bot = new Telegraf(BOT_TOKEN);
bot.start((ctx)=>ctx.reply('Открывай кликер 👇', Markup.inlineKeyboard([[Markup.button.webApp('🚀 Открыть кликер', WEBAPP_URL)]])));
bot.command('app', (ctx)=>ctx.reply('Твой кликер 👇', Markup.inlineKeyboard([[Markup.button.webApp('🚀 Открыть', WEBAPP_URL)]])));
bot.catch((err)=>console.error('Bot error',err));
bot.launch().then(()=>console.log('Bot started'));

app.listen(PORT, ()=>console.log(`HTTP server on :${PORT}`));
process.once('SIGINT',()=>bot.stop('SIGINT'));
process.once('SIGTERM',()=>bot.stop('SIGTERM'));
