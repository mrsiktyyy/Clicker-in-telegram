const BOT_TOKEN = "8840950304:AAHeOEW1W-1e_FKA-tV-Fxh8DxfqK-UNf9g";
const BOT_USERNAME = "ksojaleniy_bot";

const CALENDAR_HTML = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
<title>SimpleCalendar</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
:root {
  --bg: var(--tg-theme-bg-color, #121110);
  --card: var(--tg-theme-secondary-bg-color, #1e1d1b);
  --text: var(--tg-theme-text-color, #f4f2ed);
  --hint: var(--tg-theme-hint-color, #8d8982);
  --accent: var(--tg-theme-button-color, #de7a5a);
  --accent-text: var(--tg-theme-button-text-color, #ffffff);
  --border: rgba(255, 255, 255, 0.08);
  --glow: rgba(222, 122, 90, 0.22);
}
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
html, body { margin: 0; padding: 0; min-height: 100%; background: var(--bg); color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, sans-serif;
  overscroll-behavior: none; -webkit-font-smoothing: antialiased; }
body::before { content: ""; position: fixed; inset: 0; pointer-events: none;
  background: radial-gradient(480px 280px at 50% -10%, var(--glow), transparent 70%),
              radial-gradient(360px 240px at 100% 100%, rgba(90,120,222,0.08), transparent 70%); }
.app { position: relative; max-width: 520px; margin: 0 auto; padding: 14px 14px 28px; }
.hero { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 14px; }
.hero__hello { font-size: 13px; color: var(--hint); margin-bottom: 3px; }
.hero__title { font-size: 24px; font-weight: 760; letter-spacing: -0.03em; line-height: 1.1; }
.sync-pill { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; border-radius: 999px;
  background: var(--card); border: 1px solid var(--border); font-size: 11.5px; color: var(--hint); white-space: nowrap; }
.sync-dot { width: 7px; height: 7px; border-radius: 50%; background: #30d158; box-shadow: 0 0 8px rgba(48,209,88,.6); }
.card { background: var(--card); border: 1px solid var(--border); border-radius: 22px; padding: 14px;
  box-shadow: 0 18px 50px rgba(0,0,0,.28); }
.topbar { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; }
.month-title { font-size: 19px; font-weight: 720; letter-spacing: -0.02em; }
.month-sub { font-size: 11.5px; color: var(--hint); margin-top: 2px; }
.nav { display: flex; align-items: center; gap: 6px; }
.nav button, .today-btn { height: 36px; border-radius: 12px; background: rgba(255,255,255,.04);
  border: 1px solid var(--border); color: var(--text); font-size: 14px; font-weight: 650; cursor: pointer;
  display: grid; place-items: center; }
.nav button { width: 36px; font-size: 20px; }
.today-btn { padding: 0 11px; font-size: 12.5px; color: var(--hint); }
.weekdays, .days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; }
.weekdays { margin-bottom: 5px; }
.weekday { text-align: center; font-size: 11px; font-weight: 700; color: var(--hint); padding: 4px 0; text-transform: uppercase; }
.weekday.weekend { color: #c87a63; }
.day { aspect-ratio: 1/1; border-radius: 14px; background: rgba(255,255,255,.035); border: 1px solid transparent;
  color: var(--text); font-size: 15px; font-weight: 550; display: flex; align-items: center; justify-content: center;
  position: relative; cursor: pointer; user-select: none; transition: transform .1s, border-color .15s, background .15s; }
.day:active { transform: scale(.92); }
.day--other { opacity: .28; }
.day--weekend { color: #eba08b; }
.day--today { background: linear-gradient(135deg, var(--accent), #f09a76); color: var(--accent-text); font-weight: 760;
  box-shadow: 0 8px 22px var(--glow); }
.day--selected { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent), 0 8px 20px var(--glow); }
.day--has-note::after { content: ""; position: absolute; bottom: 5px; width: 5px; height: 5px; border-radius: 50%; background: var(--accent); }
.day--today.day--has-note::after { background: var(--accent-text); }
.panel { margin-top: 12px; padding: 14px; border-radius: 18px; background: rgba(255,255,255,.035); border: 1px solid var(--border); }
.panel__head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 9px; }
.panel__date { font-size: 14px; font-weight: 700; }
.panel__del { font-size: 12px; color: #ff6b6b; background: none; border: none; cursor: pointer; }
.panel textarea { width: 100%; min-height: 92px; padding: 11px 12px; border-radius: 13px; border: 1px solid var(--border);
  background: rgba(0,0,0,.28); color: var(--text); font: inherit; font-size: 15px; line-height: 1.45; resize: vertical; outline: none; }
.panel textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--glow); }
.panel__actions { display: flex; gap: 8px; margin-top: 10px; }
.save-btn { flex: 1; padding: 12px; border-radius: 13px; border: none; background: linear-gradient(135deg, var(--accent), #f09a76);
  color: var(--accent-text); font-size: 15px; font-weight: 720; cursor: pointer; }
.cancel-btn { padding: 12px 14px; border-radius: 13px; border: 1px solid var(--border); background: transparent; color: var(--hint);
  font-size: 14px; font-weight: 600; cursor: pointer; }
.hint-row { margin-top: 12px; text-align: center; font-size: 11.5px; color: var(--hint); }
</style>
</head>
<body>
<div class="app">
  <div class="hero">
    <div>
      <div class="hero__hello" id="helloText">SimpleCalendar</div>
      <div class="hero__title">Календарь</div>
    </div>
    <div class="sync-pill"><span class="sync-dot"></span><span id="syncText">Синхронизация</span></div>
  </div>
  <div class="card">
    <div class="topbar">
      <div>
        <div class="month-title" id="monthTitle">—</div>
        <div class="month-sub" id="monthSub">—</div>
      </div>
      <div class="nav">
        <button class="today-btn" id="todayBtn" type="button">Сегодня</button>
        <button id="prevBtn" type="button">‹</button>
        <button id="nextBtn" type="button">›</button>
      </div>
    </div>
    <div class="weekdays" id="weekdays"></div>
    <div class="days" id="days"></div>
    <div class="panel" id="panel" hidden>
      <div class="panel__head">
        <div class="panel__date" id="panelDate">—</div>
        <button class="panel__del" id="deleteBtn" type="button">Удалить</button>
      </div>
      <textarea id="noteInput" placeholder="Заметка, задача или событие на этот день..."></textarea>
      <div class="panel__actions">
        <button class="save-btn" id="saveBtn" type="button">Сохранить</button>
        <button class="cancel-btn" id="cancelBtn" type="button">Закрыть</button>
      </div>
    </div>
  </div>
  <div class="hint-row">Свайп влево/вправо — переключение месяцев</div>
</div>
<script>
var tg = window.Telegram && window.Telegram.WebApp;
if (tg) { try { tg.ready(); tg.expand(); if (tg.setHeaderColor) tg.setHeaderColor("#121110"); if (tg.setBackgroundColor) tg.setBackgroundColor("#121110"); } catch(e) {} }
var STORAGE_KEY = "simple_calendar_notes_v2";
var WEEKDAYS = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];
var MONTHS = ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];
var notes = {};
try { notes = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch(e) { notes = {}; }
var view = new Date(); view.setDate(1);
var selectedDate = null;
var daysEl = document.getElementById("days");
var weekdaysEl = document.getElementById("weekdays");
var monthTitleEl = document.getElementById("monthTitle");
var monthSubEl = document.getElementById("monthSub");
var panelEl = document.getElementById("panel");
var panelDateEl = document.getElementById("panelDate");
var noteInput = document.getElementById("noteInput");
var helloTextEl = document.getElementById("helloText");
var syncTextEl = document.getElementById("syncText");
function haptic(t) { try { if (!tg || !tg.HapticFeedback) return; if (t==="select") tg.HapticFeedback.selectionChanged(); if (t==="success") tg.HapticFeedback.notificationOccurred("success"); if (t==="tap") tg.HapticFeedback.impactOccurred("light"); } catch(e) {} }
function persistLocal() { localStorage.setItem(STORAGE_KEY, JSON.stringify(notes)); }
function dateKey(y,m,d) { return y + "-" + String(m+1).padStart(2,"0") + "-" + String(d).padStart(2,"0"); }
function sameDay(a,b) { return a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate(); }
function formatLongDate(d) { return String(d.getDate()).padStart(2,"0") + " " + MONTHS[d.getMonth()] + " " + d.getFullYear(); }
function renderWeekdays() { if (weekdaysEl.children.length) return; WEEKDAYS.forEach(function(n,i){ var el=document.createElement("div"); el.className="weekday"+(i>=5?" weekend":""); el.textContent=n; weekdaysEl.appendChild(el); }); }
function countMonthNotes(y,m) { var c=0, p=y+"-"+String(m+1).padStart(2,"0")+"-"; for (var k in notes) if (k.indexOf(p)===0 && notes[k]) c++; return c; }
function render() {
  renderWeekdays();
  var y=view.getFullYear(), m=view.getMonth();
  monthTitleEl.textContent = MONTHS[m] + " " + y;
  var c = countMonthNotes(y,m);
  monthSubEl.textContent = c ? ("Заметок в месяце: " + c) : "Заметок пока нет";
  daysEl.innerHTML = "";
  var first = new Date(y,m,1);
  var startDow = first.getDay() - 1; if (startDow < 0) startDow = 6;
  var daysInMonth = new Date(y,m+1,0).getDate();
  var daysInPrev = new Date(y,m,0).getDate();
  var today = new Date();
  for (var i=0; i<42; i++) {
    var idx=i-startDow, dayNum, dateY, dateM, isOther;
    if (idx<0) { dayNum=daysInPrev+idx+1; dateY=m===0?y-1:y; dateM=m===0?11:m-1; isOther=true; }
    else if (idx>=daysInMonth) { dayNum=idx-daysInMonth+1; dateY=m===11?y+1:y; dateM=m===11?0:m+1; isOther=true; }
    else { dayNum=idx+1; dateY=y; dateM=m; isOther=false; }
    var btn=document.createElement("button"); btn.type="button"; btn.className="day";
    if (isOther) btn.classList.add("day--other");
    var dateObj=new Date(dateY,dateM,dayNum), dow=dateObj.getDay();
    if (dow===0 || dow===6) btn.classList.add("day--weekend");
    if (sameDay(dateObj,today)) btn.classList.add("day--today");
    if (selectedDate && sameDay(dateObj,selectedDate)) btn.classList.add("day--selected");
    var key=dateKey(dateY,dateM,dayNum);
    if (notes[key]) btn.classList.add("day--has-note");
    btn.textContent=dayNum;
    (function(obj,other,ty,tm){ btn.addEventListener("click", function(){ selectedDate=obj; if (other) view=new Date(ty,tm,1); haptic("select"); render(); openPanel(obj); }); })(dateObj,isOther,dateY,dateM);
    daysEl.appendChild(btn);
  }
}
function openPanel(d) {
  var k=dateKey(d.getFullYear(),d.getMonth(),d.getDate());
  panelEl.hidden=false; panelDateEl.textContent=formatLongDate(d); noteInput.value=notes[k]||"";
  document.getElementById("deleteBtn").style.display = notes[k] ? "inline-block" : "none";
}
function saveCurrentNote() {
  if (!selectedDate) return;
  var k=dateKey(selectedDate.getFullYear(),selectedDate.getMonth(),selectedDate.getDate());
  var v=noteInput.value.trim();
  if (v) { notes[k]=v; if (tg && tg.CloudStorage && tg.CloudStorage.setItem) tg.CloudStorage.setItem("note_"+k,v,function(){}); }
  else { delete notes[k]; if (tg && tg.CloudStorage && tg.CloudStorage.removeItem) tg.CloudStorage.removeItem("note_"+k,function(){}); }
  persistLocal(); haptic("success"); render(); syncTextEl.textContent="Сохранено";
}
function syncFromCloud() {
  if (!tg || !tg.CloudStorage || !tg.CloudStorage.getKeys) { syncTextEl.textContent="Локально"; return; }
  syncTextEl.textContent="Синхронизация…";
  tg.CloudStorage.getKeys(function(err,keys){
    if (err || !keys) { syncTextEl.textContent="Локально"; return; }
    var nk=keys.filter(function(k){ return k.indexOf("note_")===0; });
    if (!nk.length) { syncTextEl.textContent="Telegram Cloud"; return; }
    var p=nk.length;
    nk.forEach(function(fk){ tg.CloudStorage.getItem(fk,function(e,val){ if (!e && val) notes[fk.slice(5)]=val; p--; if (p===0) { persistLocal(); render(); syncTextEl.textContent="Telegram Cloud"; } }); });
  });
}
document.getElementById("prevBtn").addEventListener("click", function(){ view.setMonth(view.getMonth()-1); haptic("tap"); render(); });
document.getElementById("nextBtn").addEventListener("click", function(){ view.setMonth(view.getMonth()+1); haptic("tap"); render(); });
document.getElementById("todayBtn").addEventListener("click", function(){ var n=new Date(); view=new Date(n.getFullYear(),n.getMonth(),1); selectedDate=n; haptic("tap"); render(); openPanel(n); });
document.getElementById("saveBtn").addEventListener("click", saveCurrentNote);
document.getElementById("cancelBtn").addEventListener("click", function(){ panelEl.hidden=true; selectedDate=null; render(); });
document.getElementById("deleteBtn").addEventListener("click", function(){ noteInput.value=""; saveCurrentNote(); panelEl.hidden=true; });
var sx=0, sy=0;
daysEl.addEventListener("touchstart", function(e){ var t=e.changedTouches[0]; sx=t.clientX; sy=t.clientY; }, {passive:true});
daysEl.addEventListener("touchend", function(e){ var t=e.changedTouches[0]; var dx=t.clientX-sx, dy=t.clientY-sy; if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) { if (dx<0) view.setMonth(view.getMonth()+1); else view.setMonth(view.getMonth()-1); haptic("tap"); render(); } }, {passive:true});
if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) { var u=tg.initDataUnsafe.user; helloTextEl.textContent="Привет, " + (u.first_name || u.username || "друг") + "!"; }
render(); syncFromCloud();
</script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = url.origin;

    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
      return new Response(CALENDAR_HTML, {
        headers: { "content-type": "text/html; charset=UTF-8", "cache-control": "no-store" },
      });
    }

    if (request.method === "GET" && (url.pathname === "/setup" || url.pathname === "/api/setup")) {
      return await handleSetup(origin);
    }

    if (request.method === "GET" && url.pathname === "/health") {
      const me = await tgApi("getMe");
      const wh = await tgApi("getWebhookInfo");
      return json({ ok: true, origin, bot: me.result, webhook: wh.result });
    }

    if (request.method === "POST" && (url.pathname === "/webhook" || url.pathname === "/")) {
      let update;
      try { update = await request.json(); }
      catch { return new Response("bad json", { status: 400 }); }

      try { await handleUpdate(update, env, origin); }
      catch (e) { console.error(e); }

      return new Response("ok");
    }

    return new Response("SimpleCalendar bot @ksojaleniy_bot is running", { status: 200 });
  },
};

async function tgApi(method, payload) {
  const opts = { method: payload ? "POST" : "GET", headers: {} };
  if (payload) {
    opts.headers["content-type"] = "application/json";
    opts.body = JSON.stringify(payload);
  }
  const res = await fetch("https://api.telegram.org/bot" + BOT_TOKEN + "/" + method, opts);
  try { return await res.json(); }
  catch { return { ok: false, description: "non-json response" }; }
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=UTF-8" },
  });
}

async function handleSetup(origin) {
  const appUrl = origin + "/";
  const webhookUrl = origin + "/webhook";

  const setWh = await tgApi("setWebhook", {
    url: webhookUrl,
    allowed_updates: ["message", "edited_message"],
    drop_pending_updates: true,
  });

  const menu = await tgApi("setChatMenuButton", {
    menu_button: {
      type: "web_app",
      text: "Календарь",
      web_app: { url: appUrl },
    },
  });

  const cmds = await tgApi("setMyCommands", {
    commands: [
      { command: "calendar", description: "Открыть календарь" },
      { command: "start", description: "Запустить бота" },
    ],
  });

  const me = await tgApi("getMe");

  const html = "<!DOCTYPE html><html lang='ru'><head><meta charset='utf-8'>" +
    "<meta name='viewport' content='width=device-width,initial-scale=1'>" +
    "<title>Setup</title><style>body{background:#121110;color:#f4f2ed;font-family:system-ui;padding:24px;}" +
    "pre{background:#1e1d1b;padding:14px;border-radius:12px;overflow:auto;font-size:12px;}" +
    "a{color:#de7a5a}</style></head><body>" +
    "<h2>SimpleCalendar · @ksojaleniy_bot</h2>" +
    "<p><b>Webhook:</b> " + (setWh.ok ? "✅ установлен" : "❌ " + JSON.stringify(setWh)) + "</p>" +
    "<p><b>Кнопка меню:</b> " + (menu.ok ? "✅ Календарь" : "❌ " + JSON.stringify(menu)) + "</p>" +
    "<p><b>Mini App URL:</b> <a href='" + appUrl + "'>" + appUrl + "</a></p>" +
    "<pre>" + JSON.stringify({ setupWebhook: setWh, menuButton: menu, commands: cmds, bot: me.result }, null, 2) + "</pre>" +
    "<p>Открой бота в Telegram: <a href='https://t.me/ksojaleniy_bot'>@ksojaleniy_bot</a> → /start</p>" +
    "</body></html>";

  return new Response(html, { headers: { "content-type": "text/html; charset=UTF-8" } });
}

async function handleUpdate(update, env, origin) {
  const msg = update.message || update.edited_message;
  if (!msg) return;

  const chatId = msg.chat.id;
  const text = (msg.text || "").trim();
  const appUrl = (env && env.WEBAPP_URL) ? env.WEBAPP_URL : (origin + "/");
  const firstName = (msg.from && msg.from.first_name) ? msg.from.first_name : "друг";

  const kb = {
    inline_keyboard: [[
      { text: "📅 Открыть календарь", web_app: { url: appUrl } }
    ]]
  };

  if (text === "/start" || text.startsWith("/start@") || text.startsWith("/start ")) {
    await tgApi("sendMessage", {
      chat_id: chatId,
      text: "Привет, " + firstName + "! 👋\nНажми кнопку ниже, чтобы открыть SimpleCalendar.",
      reply_markup: kb,
    });
    return;
  }

  if (text === "/calendar" || text.startsWith("/calendar@")) {
    await tgApi("sendMessage", {
      chat_id: chatId,
      text: "Открываю календарь — жми кнопку:",
      reply_markup: kb,
    });
    return;
  }

  if (text === "/help") {
    await tgApi("sendMessage", {
      chat_id: chatId,
      text: "Команды:\n/start — запуск\n/calendar — открыть календарь\n\nТакже календарь открывается кнопкой меню слева от поля ввода.",
      reply_markup: kb,
    });
    return;
  }

  await tgApi("sendMessage", {
    chat_id: chatId,
    text: "Напиши /calendar или нажми кнопку ниже.",
    reply_markup: kb,
  });
}