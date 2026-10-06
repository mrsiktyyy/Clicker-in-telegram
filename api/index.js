import crypto from 'node:crypto';

const BOT_TOKEN = process.env.BOT_TOKEN;
const users = globalThis.__clickerUsers ??= new Map();

function json(res, status, data) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8');
  return res.end(JSON.stringify(data));
}

function validateInitData(initData) {
  if (!BOT_TOKEN || !initData) return null;
  const params = new URLSearchParams(initData);
  const hash = params.get('hash');
  if (!hash) return null;
  params.delete('hash');
  const check = [...params.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join('\n');
  const secret = crypto.createHmac('sha256', 'WebAppData').update(BOT_TOKEN).digest();
  const calculated = crypto.createHmac('sha256', secret).update(check).digest('hex');
  if (hash.length !== calculated.length || !crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(calculated))) return null;
  const authDate = Number(params.get('auth_date'));
  if (!authDate || Math.abs(Date.now() / 1000 - authDate) > 86400) return null;
  try { return JSON.parse(params.get('user') || '{}'); } catch { return null; }
}

function getUser(tg) {
  const id = String(tg.id);
  let u = users.get(id);
  if (!u) {
    u = { id, username: tg.username || '', firstName: tg.first_name || '', coins: 0, clickLevel: 1, autoLevel: 0, updatedAt: Date.now() };
    users.set(id, u);
  }
  const now = Date.now();
  const elapsed = Math.max(0, Math.floor((now - u.updatedAt) / 1000));
  if (elapsed && u.autoLevel) u.coins += elapsed * u.autoLevel;
  u.updatedAt = now;
  return u;
}

function state(u) {
  return {
    coins: Math.floor(u.coins),
    clickValue: u.clickLevel,
    autoPerSec: u.autoLevel,
    clickLevel: u.clickLevel,
    autoLevel: u.autoLevel,
    clickCost: Math.floor(25 * Math.pow(1.65, u.clickLevel - 1)),
    autoCost: Math.floor(50 * Math.pow(1.8, u.autoLevel))
  };
}

export default function handler(req, res) {
  const tg = validateInitData(req.headers['x-telegram-init-data']);
  if (!tg?.id) return json(res, 401, { error: 'Открой приложение из Telegram' });
  const u = getUser(tg);
  const path = req.url.split('?')[0];

  if (req.method === 'GET' && (path === '/api' || path === '/api/state')) return json(res, 200, state(u));
  if (req.method === 'GET' && path === '/api/health') return json(res, 200, { ok: true });

  if (req.method === 'POST' && path === '/api/click') {
    u.coins += u.clickLevel;
    u.updatedAt = Date.now();
    return json(res, 200, state(u));
  }

  if (req.method === 'POST' && path === '/api/buy') {
    let body = req.body;
    if (typeof body === 'string') { try { body = JSON.parse(body); } catch {} }
    const kind = body?.kind;
    const cost = kind === 'click' ? Math.floor(25 * Math.pow(1.65, u.clickLevel - 1)) : kind === 'auto' ? Math.floor(50 * Math.pow(1.8, u.autoLevel)) : 0;
    if (!cost) return json(res, 400, { error: 'Неизвестное улучшение' });
    if (u.coins < cost) return json(res, 400, { error: 'Недостаточно монет' });
    u.coins -= cost;
    if (kind === 'click') u.clickLevel++;
    else u.autoLevel++;
    u.updatedAt = Date.now();
    return json(res, 200, state(u));
  }

  return json(res, 404, { error: 'Not found' });
}
