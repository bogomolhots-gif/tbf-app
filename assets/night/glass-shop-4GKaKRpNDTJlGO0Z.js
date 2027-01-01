import{a as e,c as t,i as n,l as r,n as i,o as a,paintLight as o,paintPanel as s,paintShop as c,r as l,s as u}from"./glass-art-B8dLqJue2pSxq5ek.js";import{n as d}from"./street-residents-Cmx1OOlWMxLWBaSb.js";const f=[`Верхний левый`,`Верхний правый`,`Нижний левый`,`Нижний правый`],p=(e,t,n=!1)=>`<button type="button" class="button ${n?`primary`:`secondary`}" data-glass-act="${e}">${t}</button>`,m=e=>`<p role="alert">${e}</p>`,h=`<canvas width="32" height="32" data-glass-picture aria-hidden="true"></canvas>`,g=e=>`<canvas data-glass-lamp="${e}" aria-hidden="true"></canvas>`,_=(e,t)=>e.display===t?p(`remove`,`Снять с потолка`):p(`hang`,`Повесить в зале`,!0);function v(e){return`<section class="glass-shop" aria-labelledby="glass-title"><style>
.glass-shop { max-width: 565px; margin-inline: auto; overflow-wrap: anywhere; scroll-margin-block-start: calc(60px + var(--safe-top,0px)) }
.glass-shop :is(h1,h2,p) { margin: 0 }
.glass-shop canvas { display: block; image-rendering: pixelated; height: auto }
.glass-shop :is(button,a) { touch-action: manipulation; scroll-margin-block: 70px 82px }
.glass-shop .button { min-height: 46px; text-align: center; white-space: normal; line-height: 1.24; padding: 9px }
.glass-shop small { font-size: .84rem; color: #bfcde4 }
.glass-header, .glass-summary, .glass-label { display: flex; justify-content: space-between; gap: 5px 10px; align-items: center }
.glass-header { margin-bottom: 8px }
.glass-header h1 { font-size: clamp(1.2rem,5.6vw,1.8rem) }
.glass-header a { flex-shrink: 0 }
.glass-scene { overflow: hidden; border-radius: 8px; border: 1px solid #6f5167; background: #31243f; margin-bottom: 9px }
.glass-scene canvas { width: 100% }
.glass-summary { flex-wrap: wrap; padding: 8px 10px; font-size: .93rem }
.glass-summary strong { color: var(--night-brass) }
.glass-people { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 5px; margin-bottom: 9px }
.glass-people button { min-height: 53px; display: grid; align-content: center; gap: 3px; justify-items: center; padding: 5px 2px;
  color: var(--paper); background: #262840; border-radius: 6px; border: 1px solid #444d69; font-weight: 720; font-size: .95rem }
.glass-people small { font-size: .77rem; font-weight: 570 }
.glass-people button[aria-pressed=true] { border-color: var(--tone); box-shadow: inset 0 0 0 1px var(--tone); color: var(--tone) }
.glass-people button[data-owned] small { color: #7de8d1 }
.glass-prompt, .glass-controls, .glass-swatches, .glass-item { display: grid; grid-template-columns: minmax(0,1fr); gap: 9px }
.glass-prompt { border-radius: 8px; border: 1px solid #4a4968; background: #1e2238; padding: 12px; line-height: 1.36; font-size: .95rem }
.glass-label { color: var(--tone); font-weight: 650; font-size: .88rem; flex-wrap: wrap }
.glass-prompt h2 { font-size: 1.2rem; line-height: 1.15 }
.glass-tools { display: grid; grid-template-columns: minmax(0,1.5fr) minmax(0,1fr); gap: 11px; align-items: center }
.glass-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 4px; max-width: 238px }
.glass-grid button { aspect-ratio: 1; background: #17192e; padding: 2px; border-radius: 4px; border: 2px solid #7d7896; position: relative; min-width: 0 }
.glass-grid canvas { width: 100% }
.glass-grid button[disabled] { border-color: var(--night-mint); opacity: 1 }
.glass-grid button:not([disabled])::after { content: "↻"; position: absolute; right: 3px; bottom: 3px; color: white; font-size: 18px;
  font-family: system-ui; line-height: 22px; background: #14142de6; border-radius: 50%; width: 22px; text-align:center }
.glass-grid[data-done] { gap: 0; border: 3px solid var(--night-mint) }
.glass-grid[data-done] button { padding: 0; border: 0; border-radius: 0 }
.glass-swatches { justify-items: center; text-align: center; gap: 5px; font-size: .92rem }
.glass-swatches canvas { width: min(76%,98px) }
.glass-swatches strong, .glass-item strong { color: var(--tone) }
.glass-swap { display: grid; grid-template-columns: minmax(0,1fr) 16px minmax(0,1fr); gap: 5px; place-items: center }
.glass-swap > b { color: var(--night-brass); font-size: 1.4rem }
.glass-item { border-radius: 6px; padding: 9px 5px; text-align: center; justify-items: center; background: #151929; width: 100%; gap: 4px }
.glass-item canvas { height: 85px; width: auto; max-width: 98% }
.glass-shop footer { margin-block: 11px; line-height: 1.4 }
.glass-shop [role=alert] { color: #ffc098; margin-block: 9px }
.glass-garland { display: grid; gap: 7px; padding-block-start: 9px; border-top: 1px dashed #646486 }
.glass-garland canvas { width: 75%; max-width: 244px; margin-inline: auto }
@media (max-width: 359px) {
  .glass-prompt { padding: 8px }
  .glass-tools { gap: 8px }
  .glass-people small { font-size: .71rem }
}
</style>
    <header class="glass-header"><div><small>Обмен с персонажами</small>
      <h1 id="glass-title" data-focus tabindex="-1">Лавка фонарей</h1></div>
      <a href="#city" class="button secondary">В город</a></header>
    <div data-glass-shop aria-busy="true">Открываем сумку…</div>
    <footer><small>Фонари видны только тебе. Перед очисткой браузера или сменой устройства сохрани копию лавки для этого профиля. Обмен не затрагивает кассу или награды.</small></footer>
    <a href="#glass/copy" class="button secondary">Сохранить или восстановить лавку</a>
    ${e.liveClock||e.service||e.complaint?`<a href="#room/business" class="button secondary">Вернуться к текущей смене</a>`:``}</section>`}function y(e,t){let n=u(e),r=e.filter(e=>e===0).length;return`<h2 tabindex="-1">Панно «${t.title}»</h2>
    <p>${n?`Панно готово. Положи его в сумку, чтобы обменять его на фонарь.`:`«`+t.ask+`»`}</p>
    <div class="glass-tools">
      <div class="glass-grid" role="group" aria-label="Четыре части панно"${n?` data-done`:``}>
        ${e.map((e,t)=>`<button type="button" data-glass-part="${t}" aria-label="${f[t]} фрагмент. ${e?`Повернуть вправо`:`Готов`}"${e?``:` disabled`}>
          <canvas width="16" height="16" aria-hidden="true"></canvas></button>`).join(``)}
      </div>
      <div class="glass-swatches"><small>Образец</small>${h}
        <strong role="status">${r} из 4</strong>
        <small>${n?`Готово`:`Касайся частей, чтобы повернуть. Верные встанут на место.`}</small></div>
    </div>
    ${n?p(`pack`,`Положить в сумку`,!0):`<small>Собери панно и обменяй его на фонарь «`+t.lamp+`» для своего зала.</small>`}`}function b(e,t){let n=r[e];return`<h2 tabindex="-1">${t?`Подтверждаешь обмен?`:`Панно в сумке`}</h2>
    <div class="glass-swap">
      <div class="glass-item"><small>Отдаёшь</small>${h}<strong>${n.title}</strong></div>
      <b aria-hidden="true">→</b>
      <div class="glass-item"><small>Получаешь</small>${g(e)}<strong>${n.lamp}</strong></div>
    </div>
    <p>${t?`Панно уйдёт из сумки. Обмен окончательный. Снимать и вешать фонарь можно сколько угодно.`:`За это панно получишь фонарь для своего зала. Собери четыре фонаря, чтобы повесить их вместе.`}</p>
    ${t?p(`swap`,`Подтвердить обмен`,!0)+p(`cancel`,`Оставить в сумке`):p(`offer`,`Предложить обмен`,!0)}`}function x(e,t){let a=e.display,o=r[t],s=e.items.findIndex(e=>e!==`lamp`);return`<h2 tabindex="-1">Фонарь «${o.lamp}»</h2>
    <div class="glass-item">${g(t)}<strong>${a===t?`В зале`:`В коллекции`}</strong></div>
    <p>«${o.reply}»</p>
    <div class="glass-controls">
      ${_(e,t)}
      ${i(e)?`<div class="glass-garland">
        <strong>${l(n)}</strong>${g(n)}
        <small>${a===n?`Все четыре фонаря висят в зале.`:`Коллекция полная. Теперь можно повесить все фонари вместе.`}</small>
        ${p(a===n?`unstring`:`string`,a===n?`Снять гирлянду`:`Повесить гирлянду`,!0)}
      </div>`:p(`next`,`Дальше · `+d[r[s].place].name)}
      <a href="#room" class="button secondary">Посмотреть свой зал</a>
      ${a===null?``:`<small>На потолке «`+l(a)+`». При замене прежнее украшение останется в коллекции.</small>`}
    </div>`}function S(e,t,i=!1,a=``){let o=e.items[t],s=r[t],c=d[s.place];return`<div class="glass-scene"><canvas width="320" height="112" data-glass-scene aria-hidden="true"></canvas>
      <div class="glass-summary"><strong>Фонари · ${e.items.filter(e=>e===`lamp`).length} из 4</strong><span>В сумке · ${e.items.filter(e=>e===`bag`).length}</span></div></div>
    <div class="glass-people" role="group" aria-label="Жители города">
      ${r.map(({place:r,color:i},a)=>{let o=e.items[a],s=o===`lamp`?e.display===a||e.display===n?`В зале`:`Фонарь`:o===`bag`?`В сумке`:u(o)?`Готово`:`Сборка`;return`<button type="button" style="--tone:${i}" data-glass-person="${a}" aria-pressed="${a===t}"${o===`lamp`?` data-owned`:``}>
          ${d[r].name}<small>${s}</small></button>`}).join(``)}
    </div>
    ${a?m(a):``}
    <article class="glass-prompt" style="--tone:${s.color}">
      <div class="glass-label">${c.name} · ${c.district}</div>
      ${Array.isArray(o)?y(o,s):o===`bag`?b(t,i):x(e,t)}
    </article>`}function C(i,l,f){let h=i.querySelector(`[data-glass-shop]`),g=h.ownerDocument.defaultView,_=new g.AbortController,v={signal:_.signal},y=()=>!_.signal.aborted&&h.isConnected&&f(),b,x,C=!1,w=!1,T=!1,E;function D({focus:e=!1,part:t,note:n=``}={}){h.innerHTML=S(b,x,C,n);let i=b.items[x];c(h.querySelector(`[data-glass-scene]`),d[r[x].place].name,b.items,x);let a=h.querySelector(`[data-glass-picture]`);a&&s(a,x);let l=[...h.querySelectorAll(`[data-glass-part]`)];if(l.forEach((e,t)=>s(e.firstElementChild,x,t,i[t])),h.querySelectorAll(`[data-glass-lamp]`).forEach(e=>o(e,Number(e.dataset.glassLamp))),Number.isInteger(t)&&l.length){let e=l[t].disabled?l.find(e=>!e.disabled)??h.querySelector(`[data-glass-act]`):l[t];e?.focus({preventScroll:!0}),u(i)&&e?.scrollIntoView({block:`nearest`,behavior:`instant`})}else e&&(h.querySelector(`h2`).focus({preventScroll:!0}),h.querySelector(`.glass-people`).scrollIntoView({block:`start`,behavior:`instant`}))}async function O(n){if(!y())return;if(w){n||(T=!0);return}w=!0,h.setAttribute(`aria-busy`,`true`);let r=await a(l,b,n,y);if(r.committed&&t(g,l,r.state),y()){if(w=!1,h.setAttribute(`aria-busy`,`false`),r.error)C=!1,h.innerHTML=m(r.error)+p(`retry`,`Проверить сумку`);else{let t=!b,i=b&&JSON.stringify(b)!==JSON.stringify(r.state);if(b=r.state,t&&(x=b.active),(t||i||n||!h.querySelector(`article`))&&(C=!1,D({focus:!!n,part:n?.part,note:r.note||(!n&&i?`Сумка обновилась в другой вкладке.`:``)})),!n)try{let t=e(l);b.display===null?g.localStorage.removeItem(t):g.localStorage.setItem(t,String(b.revision))}catch{}}T&&(T=!1,O())}}h.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t||t.disabled||!h.contains(t)||!y()||w)return;let{glassAct:r,glassPerson:i,glassPart:a}=t.dataset;if(r===`retry`)return void O();if(b){if(a!==void 0)return void O({type:`turn`,index:x,part:Number(a)});if(!(E&&e.detail&&e.timeStamp>=E.time&&e.timeStamp-E.time<350&&Math.hypot(e.clientX-E.x,e.clientY-E.y)<24)){if(E=e.detail?{time:e.timeStamp,x:e.clientX,y:e.clientY}:null,i!==void 0||r===`next`)x=r===`next`?b.items.findIndex(e=>e!==`lamp`):Number(i),C=!1;else if(r===`offer`||r===`cancel`)C=r===`offer`;else if(r===`swap`&&!C)return;else if(r===`string`||r===`unstring`)return void O({type:r===`string`?`hang`:`remove`,index:n});else return void O({type:r,index:x});D({focus:!0})}}},v);let k;if(typeof g.BroadcastChannel==`function`)try{k=new g.BroadcastChannel(`night-glass`),k.onmessage=t=>{t.data===e(l)&&O()}}catch{}return g.document.addEventListener(`visibilitychange`,()=>{g.document.hidden||O()},v),g.addEventListener(`pageshow`,()=>void O(),v),g.addEventListener(`storage`,t=>{(t.key===null||t.key===e(l))&&O()},v),O(),()=>{_.abort(),k?.close()}}export{C as mountShop,v as shopFrame,S as shopView};