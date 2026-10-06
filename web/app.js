const tg = window.Telegram?.WebApp;
tg?.ready();
tg?.expand();

const $ = id => document.getElementById(id);
const clickBtn = $('clickBtn');
const coin = $('coin');
let state = { coins: 0, clickValue: 1, autoPerSec: 0, clickCost: 25, autoCost: 50 };
let busy = false;

function render(s) {
  state = s;
  $('coins').textContent = s.coins.toLocaleString('ru-RU');
  $('balance').textContent = s.coins.toLocaleString('ru-RU');
  $('clickValue').textContent = s.clickValue;
  $('clickCost').textContent = s.clickCost.toLocaleString('ru-RU');
  $('autoCost').textContent = s.autoCost.toLocaleString('ru-RU');
}

function toast(message) {
  const el = $('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(window._toast);
  window._toast = setTimeout(() => el.classList.remove('show'), 1300);
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'X-Telegram-Init-Data': tg?.initData || '',
      ...(options.headers || {})
    }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Ошибка сервера');
  return data;
}

clickBtn.onclick = async () => {
  if (busy) return;
  busy = true;
  coin.classList.add('pop');
  setTimeout(() => coin.classList.remove('pop'), 130);
  try { render(await api('/api/click', { method: 'POST', body: '{}' })); }
  catch (e) { toast(e.message); }
  finally { busy = false; }
};

document.querySelectorAll('[data-buy]').forEach(button => {
  button.onclick = async () => {
    try {
      render(await api('/api/buy', { method: 'POST', body: JSON.stringify({ kind: button.dataset.buy }) }));
      toast('Улучшение куплено ✦');
    } catch (e) { toast(e.message); }
  };
});

async function boot() {
  try { render(await api('/api/state')); }
  catch (e) { toast('Открой кликер из Telegram'); }
}
boot();
