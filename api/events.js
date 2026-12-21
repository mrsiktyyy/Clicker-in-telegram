import crypto from 'crypto';
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

function getUser(initData) {
  try {
    const p = new URLSearchParams(initData);
    const hash = p.get('hash');
    p.delete('hash');
    const check = [...p.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join('\n');
    const secret = crypto.createHmac('sha256', 'WebAppData').update(process.env.BOT_TOKEN).digest();
    const calc = crypto.createHmac('sha256', secret).update(check).digest('hex');
    return calc === hash ? JSON.parse(p.get('user')) : null;
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  const u = getUser(req.headers['x-init-data'] || '');
  if (!u) return res.status(401).json({ error: 'unauthorized' });

  if (req.method === 'GET') {
    const rows = await sql`select id, title, starts_at from events where user_id = ${u.id} order by starts_at`;
    return res.json(rows);
  }
  if (req.method === 'POST') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const rows = await sql`insert into events (user_id, title, starts_at) values (${u.id}, ${body.title}, ${body.starts_at}) returning id, title, starts_at`;
    return res.json(rows[0]);
  }
  if (req.method === 'DELETE') {
    await sql`delete from events where id = ${req.query.id} and user_id = ${u.id}`;
    return res.json({ ok: true });
  }
  res.status(405).end();
}
