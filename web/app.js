const tg=window.Telegram?.WebApp; tg?.ready(); tg?.expand();
const $=id=>document.getElementById(id); const clickBtn=$('clickBtn'), coin=$('coin');
let state={coins:0,clickValue:1,autoPerSec:0,clickCost:25,autoCost:50}; let busy=false;
function render(s){state=s;$('coins').textContent=s.coins.toLocaleString('ru-RU');$('balance').textContent=s.coins.toLocaleString('ru-RU');$('clickValue').textContent=s.clickValue;$('clickCost').textContent=s.clickCost.toLocaleString('ru-RU');$('autoCost').textContent=s.autoCost.toLocaleString('ru-RU');}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('show');clearTimeout(window._toast);window._toast=setTimeout(()=>e.classList.remove('show'),1300)}
async function api(path,opts={}){const r=await fetch(path,{...opts,headers:{'Content-Type':'application/json','X-Telegram-Init-Data':tg?.initData||''}});const d=await r.json();if(!r.ok)throw new Error(d.error||'Ошибка');return d}
clickBtn.onclick=async()=>{if(busy)return;busy=true;coin.style.transform='scale(.92)';setTimeout(()=>coin.style.transform='',100);try{render(await api('/api/click',{method:'POST',body:'{}'}));}catch(e){toast(e.message)}finally{busy=false}};
document.querySelectorAll('[data-buy]').forEach(b=>b.onclick=async()=>{try{render(await api('/api/buy',{method:'POST',body:JSON.stringify({kind:b.dataset.buy})}));toast('Улучшение куплено ✦')}catch(e){toast(e.message)}});
async function boot(){try{render(await api('/api/state'));}catch(e){toast('Открой приложение из Telegram')}}boot();
// Visual auto-income; the server should be extended with timestamp-based accrual for production-grade offline income.
setInterval(()=>{if(state.autoPerSec>0){state.coins+=state.autoPerSec;render(state)}},1000);
