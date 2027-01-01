import{c as e,d as t,l as n,o as r,paintLight as i,paintPanel as a,r as o,s,t as c,u as l}from"./glass-art-C1_QbqNLHdWHV0xU.js";const u=/^(KNL1\.[a-zA-Z0-9_-]{16}\.((?:[0-3]{4}|[BL])(?:-(?:[0-3]{4}|[BL])){3})\.([0-3])([0-4X]))\.([a-zA-Z0-9_-]{43})$/u,d=`Не удалось прочитать копию. Вставь код целиком или выбери файл лавки.`,f=`В этом браузере проверка копии недоступна. Открой игру по защищённому адресу.`,p=e=>btoa(String.fromCharCode(...e)).replaceAll(`+`,`-`).replaceAll(`/`,`_`).replace(/=+$/u,``),m=e=>e===`lamp`?`L`:e===`bag`?`B`:e.join(``),h=e=>e===`L`?`lamp`:e===`B`?`bag`:[...e].map(Number);async function g(e,t){let n=new TextEncoder().encode(JSON.stringify([`night:lamp-copy`,e,t]));return p(new Uint8Array(await crypto.subtle.digest(`SHA-256`,n)))}async function _(e,n){if(!e||!t(n)||!n.revision)return{error:`Сначала собери хотя бы часть панно.`};try{let t=[`KNL1`,p(crypto.getRandomValues(new Uint8Array(12))),n.items.map(m).join(`-`),String(n.active)+(n.display??`X`)].join(`.`);return{code:t+`.`+await g(e,t)}}catch{return{error:f}}}async function v(e,t){if(!e||typeof t!=`string`||t.length>256)return{error:d};let n=u.exec(t.replace(/\s/gu,``));if(!n)return{error:d};let[,r,i,a,o,s]=n;try{if(await g(e,r)!==s)return{error:`Копия другого профиля или код повреждён. Сумка не изменилась.`}}catch{return{error:f}}let l=c(i.split(`-`).map(h),Number(a),o===`X`?null:Number(o));return l?.revision?{saved:l}:{error:d}}const y=(e,t,n=!1)=>`<button type="button" class="button ${n?`primary`:`secondary`}" data-copy-action="${e}">${t}</button>`,b=`<p role="status" data-copy-status></p>`,x=y(`home`,`Назад`),S=`<a href="#glass" class="button secondary">Открыть лавку</a>`;function C(e){return`<section class="lamp-copy" aria-labelledby="copy-title"><style>
.lamp-copy { max-width: 550px; margin-inline: auto; overflow-wrap: anywhere; scroll-margin-block-start: calc(60px + var(--safe-top,0px)) }
.lamp-copy :is(h1,h2,p) { margin: 0 }
.lamp-copy header, .copy-totals { display: flex; align-items: center; justify-content: space-between; gap: 6px }
.lamp-copy header { margin-bottom: 12px }
.lamp-copy h1 { font-size: clamp(1.3rem,5.6vw,1.8rem) }
.lamp-copy h2 { font-size: 1.22rem; line-height: 1.18 }
.lamp-copy header a { flex-shrink: 0 }
.lamp-copy small { color: #bfcde4; font-size: .86rem; line-height: 1.36 }
.lamp-copy .button { min-height: 46px; text-align: center; white-space: normal; padding: 9px; line-height: 1.2; touch-action: manipulation }
.lamp-copy :is(button,a,textarea) { scroll-margin-block: 70px 84px }
.lamp-copy [data-copy-body], .copy-card { display: grid; grid-template-columns: minmax(0,1fr); gap: 10px }
.copy-card { padding: 13px; background: #20233b; border: 1px solid #494d70; border-radius: 8px; line-height: 1.4; font-size: .96rem }
.copy-card label { display: grid; gap: 5px; font-size: .91rem; font-weight: 680; color: var(--night-mint) }
.lamp-copy .copy-card textarea.copy-code {
  display:block; width:100%; min-width:0; padding:10px; min-height:8.4em; background:#14172a; color:var(--paper);
  border:1px solid #5b6282; border-radius:6px; font:16px/1.35 ui-monospace,monospace; word-break:break-all;
  user-select:text; -webkit-user-select:text; resize:vertical
}
.copy-code:focus-visible { outline: 2px solid var(--night-brass); outline-offset: 2px }
.lamp-copy .copy-card textarea.copy-code[readonly] { color:#ffe4a8 }
.copy-totals { flex-wrap:wrap; padding:10px 12px; color:var(--night-brass); font-weight:700; font-size:.94rem }
.copy-card [role=status] { color: var(--night-mint); font-size:.9rem }
.copy-card [role=status]:empty { display: none }
.copy-card [role=alert] { color: #ffba97; scroll-margin-block: 70px 84px }
.copy-case { background:#31253e; border:1px solid #704f64; border-radius:8px; overflow:hidden }
.copy-case-art { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:7px; padding:9px 11px 11px;
  background:linear-gradient(180deg,#985957 0 4%,#4a2d49 4% 10%,#774856 10% 88%,#ac6761 88% 95%,#462939 95%) }
.copy-slot { position:relative; display:grid; place-items:center; min-height:82px; background:linear-gradient(#1b1630,#39233c);
  border:3px solid #382332; border-radius:5px; box-shadow:0 2px #e4996c,inset 0 3px #100f236b }
.copy-slot::after { content:""; position:absolute; bottom:-7px; width:16px; height:7px; border:1px solid #392033;
  background:linear-gradient(#ffe49e 0 28%,#df915a 28% 72%,#7c4750 72%) }
.copy-slot canvas { max-width:100%; width:auto; height:76px; image-rendering:pixelated }
.copy-slot [data-copy-panel] { width:80%; height:auto; max-width:65px }
.copy-slot [data-dim] { opacity:.42; filter:saturate(.6) }
.copy-changes { display:grid; gap:7px; list-style:none; margin:0; padding:0 }
.copy-changes li { display:grid; gap:2px; padding:7px 10px; background:#171b2e; border-radius:5px; border-left:3px solid #515875 }
.copy-changes [data-advance] { border-color:var(--night-mint) }
.copy-changes [data-advance] strong { color:var(--night-mint) }
.copy-changes small { font-size:.86rem }
.copy-fields { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,8.6rem),1fr)); gap:8px }
.lamp-copy footer { margin-block: 12px }
@media(max-width:359px) {
  .copy-card { padding:10px }
  .copy-slot { min-height:62px }
  .copy-slot canvas { height:60px }
  .copy-totals { padding:8px }
}
</style>
    <header><div><small>Лавка фонарей</small><h1 data-focus tabindex="-1" id="copy-title">Копия лавки</h1></div>
      <a href="#glass" class="button secondary">В лавку</a></header>
    <div data-copy-body aria-busy="true">Проверяем сумку…</div>
    <footer><small>Копия работает только для этого профиля. Клуб, деньги и награды в неё не входят. Храни код у себя.</small></footer>
    ${e.liveClock||e.service||e.complaint?`<a href="#room/business" class="button secondary">Вернуться к текущей смене</a>`:``}</section>`}function w(e){let t=e.items.filter(e=>e===`lamp`).length,n=e.items.filter(e=>e===`bag`).length;return`<div class="copy-case">
    <div class="copy-case-art" aria-hidden="true">${e.items.map((e,t)=>`<div class="copy-slot">${e===`lamp`?`<canvas data-copy-lamp="`+t+`"></canvas>`:`<canvas data-copy-panel="`+t+`" width="32" height="32"`+(e===`bag`||s(e)?``:` data-dim`)+`></canvas>`}</div>`).join(``)}</div>
    <div class="copy-totals"><span>Фонари · ${t} из 4</span><span>В сумке · ${n}</span></div>
  </div>`}function T(e){return`${w(e)}<div class="copy-card"><h2 tabindex="-1">На этом устройстве</h2>
    <p>Сохрани сборку панно, содержимое сумки и фонари. На другом устройстве войди в тот же профиль и открой «Копию лавки».</p>
    ${e.revision?y(`export`,`Создать копию`,!0):`<small>Сумка пока пуста. Свою копию можно создать после первого поворота стекла.</small>`}
    ${y(`import`,`Восстановить из копии`,!e.revision)}
    <small>Новые ходы в файле не появятся сами. Перед сменой браузера создай свежую копию.</small>
    ${b}</div>`}function E(e){return`${w(e)}<div class="copy-card"><h2 tabindex="-1">Сохрани копию</h2>
    <p>Скачай файл или скопируй код и сохрани его в своих заметках.</p>
    <label>Код лавки<textarea class="copy-code" data-copy-code readonly spellcheck="false" autocomplete="off"></textarea></label>
    <div class="copy-fields">${y(`clipboard`,`Скопировать`,!0)}
      <a class="button secondary" download="lamp-case.txt" data-copy-download>Скачать файл</a></div>
    ${b}${x}</div>`}function D(){return`<div class="copy-card"><h2 tabindex="-1">Прочитать копию</h2>
    <p>Выбери сохранённый файл или вставь весь код. Сначала увидишь, что изменится.</p>
    <input type="file" accept=".txt,text/plain" hidden data-copy-file>
    ${y(`file`,`Выбрать файл`)}
    <label>Код лавки<textarea class="copy-code" data-copy-input placeholder="KNL1.…" spellcheck="false" autocorrect="off"
      autocomplete="off" autocapitalize="off"></textarea></label>
    ${b}${y(`check`,`Проверить копию`,!0)}${x}</div>`}function O(e,t){if(e===`lamp`)return`Фонарь «`+n[t].lamp+`»`;if(e===`bag`)return`В сумке`;if(s(e))return`Собрано`;let r=e.reduce((e,r,i)=>e+(r||4)-n[t].angles[i],0),i=n[t].angles.reduce((e,t)=>e+4-t,0);return r?`Сборка · ${r} из ${i}`:`Не начато`}function k(e,t){let r=l(e,t);if(!r)return A(`Данные лавки не удалось объединить. Ничего не изменилось.`);if(r===e)return`${w(e)}<div class="copy-card"><h2 tabindex="-1">Всё уже на месте</h2>
    <p>Твой прогресс совпадает с копией или опережает её. Сумка и оформление остались прежними.</p>${S}${x}</div>`;let i=e.items.map((e,t)=>{let i=O(e,t),a=O(r.items[t],t);return`<li${i===a?``:` data-advance`}><strong>${n[t].title}</strong>
      <small>${i===a?i+` · без изменений`:i+` → `+a}</small></li>`}).join(``),a=e.revision?`Оформление зала останется прежним.`:r.display===null?``:`В зале появится «`+o(r.display)+`».`;return`<div class="copy-card"><h2 tabindex="-1">После восстановления</h2>
    ${w(r)}<ul class="copy-changes">${i}</ul>
    <small>Сохраним все повороты с обоих устройств. Обменённые панно не вернутся в сумку. ${a}</small>
    ${y(`confirm`,`Подтвердить восстановление`,!0)}${y(`home`,`Отмена`)}</div>`}function A(e){return`<div class="copy-card"><h2 tabindex="-1">Копия не применена</h2><p role="alert">${e}</p>
    ${y(`home`,`Проверить сумку`,!0)}</div>`}function j(t,n,o){let s=t.querySelector(`.lamp-copy`),c=s.querySelector(`[data-copy-body]`),l=c.ownerDocument.defaultView,u=new l.AbortController,d={signal:u.signal},f=()=>!u.signal.aborted&&c.isConnected&&o(),p=!1,m,h,g;function b(){m&&l.URL.revokeObjectURL(m),m=null}function C(e,t=!0){b(),h=null,c.innerHTML=e,c.querySelectorAll(`[data-copy-lamp]`).forEach(e=>i(e,Number(e.dataset.copyLamp))),c.querySelectorAll(`[data-copy-panel]`).forEach(e=>a(e,Number(e.dataset.copyPanel))),t&&(c.querySelector(`h2`)?.focus({preventScroll:!0}),s.scrollIntoView({block:`start`,behavior:`instant`}))}function O(e,t=!1){let n=c.querySelector(`[data-copy-status]`);n&&(n.setAttribute(`role`,t?`alert`:`status`),n.textContent=e,t&&n.scrollIntoView({block:`nearest`,behavior:`instant`}))}async function j(e){let t=await v(n,e);if(!f())return;if(t.error)return O(t.error,!0);let i=await r(n);if(f()){if(i.error)return C(A(i.error));C(k(i.state,t.saved)),c.querySelector(`[data-copy-action="confirm"]`)&&(h={local:i.state,saved:t.saved})}}async function M(){if(!h)return;let{local:t,saved:i}=h;h=null;let a=await r(n,t,{type:`restore`,owner:n,saved:i},f);if(a.committed&&e(l,n,a.state),f()){if(a.error)return C(A(a.error));if(!a.committed){C(`<div class="copy-card"><h2 tabindex="-1">Сумка изменилась</h2>
        <p role="alert">После проверки в лавке появились изменения. Копия не применена.</p>
        ${y(`compare`,`Сравнить заново`,!0)}${x}</div>`),h={saved:i};return}C(`${w(a.state)}<div class="copy-card"><h2 tabindex="-1">Лавка восстановлена</h2>
      <p>Прогресс сохранён в этом браузере. Теперь можно вернуться к сборке или повесить фонари.</p>
      ${S}${a.state.display===null?``:`<a href="#room" class="button secondary">Посмотреть зал</a>`}</div>`)}}async function N(e,t){if(!(!f()||p)){p=!0,c.setAttribute(`aria-busy`,`true`);try{if(e===`import`)return C(D());if(e===`file`)return c.querySelector(`[data-copy-file]`).click();if(e===`read`){if(!t||t.size>256||!t.size)return O(`Выбери небольшой текстовый файл, сохранённый в лавке.`,!0);let e=await t.text();return f()?await j(e):void 0}if(e===`check`)return await j(c.querySelector(`[data-copy-input]`).value);if(e===`confirm`)return await M();if(e===`clipboard`){let e=c.querySelector(`[data-copy-code]`);try{await l.navigator.clipboard.writeText(e.value),f()&&O(`Код скопирован. Сохрани его у себя.`)}catch{if(!f())return;e.focus(),e.select(),e.setSelectionRange(0,e.value.length),O(`Код выделен. Выбери «Скопировать» в меню телефона.`)}return}let i=await r(n);if(!f())return;if(i.error)return C(A(i.error));if(e===`compare`&&h?.saved){let e=h.saved;C(k(i.state,e)),c.querySelector(`[data-copy-action="confirm"]`)&&(h={local:i.state,saved:e});return}if(e!==`export`)return C(T(i.state),e!==`start`);let a=await _(n,i.state);if(!f())return;if(a.error)return O(a.error,!0);C(E(i.state));let o=c.querySelector(`[data-copy-code]`);o.value=a.code,o.style.height=o.scrollHeight+3+`px`,o.getBoundingClientRect().bottom>l.innerHeight-110&&o.scrollIntoView({block:`center`,behavior:`instant`});let s=c.querySelector(`[data-copy-download]`);try{m=l.URL.createObjectURL(new l.Blob([a.code],{type:`text/plain;charset=utf-8`})),s.href=m}catch{s.remove()}}catch{f()&&C(A(`Не удалось прочитать данные. Проверь файл и повтори попытку.`))}finally{p=!1,f()&&c.setAttribute(`aria-busy`,`false`)}}}return c.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-copy-action]`);!t||!c.contains(t)||!f()||p||g&&e.detail&&e.timeStamp>=g.time&&e.timeStamp-g.time<350&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<24||(g=e.detail?{time:e.timeStamp,x:e.clientX,y:e.clientY}:null,N(t.dataset.copyAction))},d),c.addEventListener(`change`,e=>{if(!e.target.matches(`[data-copy-file]`))return;let t=e.target.files?.[0];e.target.value=``,t&&N(`read`,t)},d),N(`start`),()=>{u.abort(),b(),h=null}}export{C as copyFrame,j as mountLampCopy,k as previewCopy};