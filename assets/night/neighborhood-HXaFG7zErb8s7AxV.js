import{E as e,k as t,t as n}from"./club-DgzLaUpTJ0Cc_38A.js";import{n as r}from"./street-residents-XKnlsnUDJUoaqUiO.js";const i=e=>String(e??``).replace(/[&<>"']/gu,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),a=new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`short`,timeZone:`UTC`}),o=new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`long`,year:`numeric`,timeZone:`UTC`}),s=new Intl.NumberFormat(`ru-RU`),c=e=>a.format(new Date(e+`T12:00:00Z`)),l=e=>`<time datetime="${i(e)}">${o.format(new Date(e+`T12:00:00Z`))}</time>`,u=[384,768,1152,1536],d=e=>u.map(t=>`/tbf-app/night/art/${e}-${t}.webp ${t}w`).join(`, `),f={city:{name:`Старый город`,task:`Раскрыть дело ночи`,href:`#mystery`,art:`pixel-district-clear`},pier:{name:`Набережная`,task:`Записать сигнал причала`,href:`#riverside/pier`,art:`pixel-riverside`},theater:{name:`Театральный квартал`,task:`Устроить встречу у театра`,href:`#theater/program`,art:`pixel-theater`}},p={rain:`После дождя отражение фонаря у будки видно из-под арки. Ступени к катеру ещё мокрые.`,fog:`В тумане слышно, как вёсла стучат о борт. Зелёный фонарь виден с причала, латунный висит со стороны лестницы.`,snow:`Дежурная расчищает снег от лестницы до будки. На перилах остались узкие дорожки от рукавиц.`,clear:`Под аркой слышно, как поезд уходит к складам. На воде отражаются зелёный фонарь и огни из окон Медного этажа.`};function m(e){let t=e.spots.filter(({text:e})=>e).length;return`<a class="panel case-teaser" href="#mystery"><i aria-hidden="true"></i>
    <span><small>${e.status===`solved`?`Дело раскрыто`:`Дело ночи · Улики `+t+` из `+e.spots.length}</small><strong>${i(e.title)}</strong></span><span aria-hidden="true">›</span></a>`}function h(e){return!e||e.postcard?``:`<a class="panel case-teaser dock-teaser" href="#riverside/pier"><i aria-hidden="true"></i>
    <span><small>Три вспышки на Набережной</small><strong>Журнал причала</strong></span><span aria-hidden="true">›</span></a>`}function g(e,t=``){if(!e)return``;let n=e.stops.filter(({date:e})=>e).length+Number(e.shifts.length===e.shiftTarget);return`<a class="panel case-teaser monthly-teaser" href="#calendar${t?`/`+t:``}/route"><i aria-hidden="true"></i>
    <span><small>Маршрут месяца · ${e.earned?`собран`:`${n} из ${e.stops.length+1}`}</small><strong>${i(e.name)}</strong></span><span aria-hidden="true">›</span></a>`}function _(e,t,n,r,i=e){let a=`<span><strong>${e}</strong><small>${t}</small></span>${n}`;return`<li class="panel monthly-stop">${r?`<a href="${r}" aria-label="${i}">${a}</a>`:`<div>${a}</div>`}</li>`}function v(e,{day:t,displayedId:n}){let r=`<div class="page-heading chronicle-heading calendar-heading"><h1 tabindex="-1" data-focus>Маршрут месяца</h1>
    <a href="#calendar${e?`/`+e.month:``}" class="return-link">В календарь</a></div>`;if(!e)return r+`<section class="panel sidebar-panel"><p>Маршрут за этот месяц недоступен.</p><a class="button secondary" href="#calendar/route">Текущий маршрут</a></section>`;let a=e.month===t.slice(0,7),o=n===e.id,s=e.shifts.length,u=`${s} из ${e.shiftTarget}`;return`${r}<div class="monthly-route">
    <section class="panel monthly-postcard" data-earned="${!!e.earned}">
      <div class="monthly-picture" aria-hidden="true">${e.stops.map(({id:e})=>`<img src="/tbf-app/night/art/${f[e].art}-384.webp" width="384" height="256" alt="">`).join(``)}</div>
      <div class="monthly-caption">
        <h2>${i(e.name)}</h2><p>${i(e.description)}</p>
        ${e.earned?`<p class="monthly-earned">Открытка найдена ${l(e.earned)}</p>`:`<p class="monthly-date">${a?`До конца `+c(e.last)+` по МСК`:`Месяц завершён`}</p>`}
      </div>
    </section>
    <ul class="monthly-stops" aria-label="Задачи маршрута">
      ${_(`Три зачётные смены`,`В любые дни месяца`,`<span>${u}</span>`,s<e.shiftTarget&&a?`#daily`:``,`К смене дня, сыграно `+u)}
      ${e.stops.map(({id:e,date:t})=>{let n=f[e],r=t?`<time datetime="${t}">✓ ${c(t)}</time>`:a?``:`<span>Пропуск</span>`;return _(n.task,n.name,r,!t&&a?n.href:``)}).join(``)}
    </ul>
    ${e.earned?`<div class="inline-actions monthly-actions">
      <button type="button" class="button primary" data-action="mystery-display" data-item="${i(e.id)}" data-displayed="${o}">${o?`Снять с полки`:`Поставить открытку в зале`}</button>
      <a class="button secondary" href="#postcards">В альбом</a></div>`:``}
  </div>`}function y(e,{canMark:t=!1}={}){return!e||!t&&!e.total?``:`<section class="panel guestbook" data-guestbook aria-labelledby="guestbook-heading">
    <div class="story-heading-line"><h2 id="guestbook-heading">Книга гостей</h2><span>За 7 ночей</span></div>
    ${t?`<p>Что тебе запомнилось в зале?</p>`:``}
    <ul>${e.tags.map(({id:n,label:r,count:a})=>`<li>
      ${t?`<button type="button" class="button secondary" data-action="guest-mark" data-mark="${i(n)}" aria-pressed="${n===e.selected}">
        ${i(r)} <strong>${a}</strong></button>`:`<span>${i(r)} <strong>${a}</strong></span>`}
    </li>`).join(``)}</ul>
    ${t&&e.selected?`<button type="button" class="guest-clear" data-action="guest-mark" data-mark="">Снять отметку</button>`:``}
    ${t?`<p class="guest-message" aria-live="polite"></p>`:``}
  </section>`}function b(e){return`<nav class="filters district-switch" aria-label="Кварталы города">${[[`city`,`Старый город`,`Старый город`],[`riverside`,`Набережная`,`Причал`],[`theater`,`У театра`,`Театр`],[`factory`,`Фабричный район`,`Завод`]].map(([t,n,r])=>`<a href="#${t}" aria-label="${n}"${e===t?` aria-current="page"`:``}>
      <span class="district-full" aria-hidden="true">${n}</span><span class="district-compact" aria-hidden="true">${r}</span>
    </a>`).join(``)}</nav>`}function x({weather:e,theme:t,art:n,fallback:a,alt:o,label:s,spots:c,footer:l,markers:u=``,district:f=`city`,day:p,residentNote:m,letter:h}){let g=r(f,p,m,h);return`<section class="panel district-map" aria-label="${s}">
    <div class="district-cover" data-palette="${i(t?.id??`amber`)}" data-street-district="${f}" data-street-stage tabindex="0" role="group"
      aria-label="Прогулка по улице. Коснись мостовой или используй стрелки. Enter открывает ближайший вход.">
      <picture class="district-art"${n?` data-detailed-art`:``}>
        ${n?`<source type="image/webp" srcset="${d(n)}" sizes="(max-width: 795px) 94vw, 690px">`:``}
        <img src="/tbf-app/night/art/${a}.png" width="384" height="256" alt="${o}" fetchpriority="high">
      </picture>
      <div class="street-weather" data-weather="${i(e.id)}" aria-hidden="true"></div>
      <span class="district-weather">${i(e.label)}</span>
      ${u}
      <span class="district-avatar" data-street-player aria-hidden="true"><canvas width="18" height="28"></canvas></span>
      ${c}
      ${g.actor}
    </div>
    <p class="street-controls" aria-hidden="true"><span>Стрелки / WASD · Enter</span><span>Коснись мостовой, чтобы идти</span></p>
    <div class="district-footer">${l}</div>
    ${g.dialog}
  </section>`}function S({player:e,mystery:t,neighbor:n,progress:r,weather:a,theme:o,letter:c}){let l=n?`#venue/`+encodeURIComponent(n.id):`#rating/week`,u=n?.name??`Лига недели`;return x({weather:a,theme:o,art:`pixel-district-`+(a.id===`rain`||a.id===`snow`?a.id:`clear`),fallback:`pixel-district`,label:`Улица и входы в заведения`,alt:`Два вечерних зала и доска объявлений.`,day:t.day,residentNote:t.stamp?`Открытка «${t.stamp.name}» уже у тебя. Я оставлю на доске следующее дело после полуночи.`:``,letter:c,spots:`<a class="district-spot district-own" href="#room" aria-label="Войти в ${i(e.name)}"><i aria-hidden="true"></i><span>Твой зал</span></a>
      <a class="district-spot district-case" href="#mystery"><i aria-hidden="true"></i><span>Дело ночи</span></a>
      <a class="district-spot district-visit" href="${l}" aria-label="${n?`Посетить `+i(u):`Лига недели`}"
        title="${i(n?.demo?`Демо-зал «`+u+`»`:u)}"><i aria-hidden="true"></i><span>${i(u)}</span></a>`,footer:`<div><span>${t.status===`solved`?`Дело раскрыто`:`На доске сегодня`}</span>
      <a href="#mystery">${i(t.title)}</a></div>
      <a href="#rating/week" class="button secondary">${r.nights?s.format(r.score)+` · Лига недели`:`Лига недели`}</a>`})}function C(e){return e?e.postcard?`<section class="dock-signal dock-solved" tabindex="-1">
    <h3>Сигнал записан</h3><p>${i(e.solution)}</p>
    <p>Открытка «${i(e.postcard.name)}» в альбоме.</p>
    <a class="side-link" href="#postcards">Альбом открыток <span aria-hidden="true">›</span></a>
  </section>`:`<section class="dock-signal">
    <h3>${i(e.heading)}</h3><p>${i(e.detail)}</p>
    <p>Латунный фонарь у лестницы. Зелёный у лодки.</p>
    <ul class="dock-clues">${e.clues.map(t=>`<li${t===e.feedback?` data-different`:``}>${i(t)}</li>`).join(``)}</ul>
    ${e.feedback?`<p class="dock-feedback" tabindex="-1" role="status">Проверь выделенную запись. <span class="sr-only">${i(e.feedback)}</span></p>`:``}
    <div class="dock-choices" role="group" aria-label="В каком порядке мигнули фонари?">
      ${e.choices.map(({id:e,label:t,lights:n})=>`<button type="button" class="button secondary dock-choice" data-action="dock-signal" data-choice="${i(e)}">
        <span aria-hidden="true" class="dock-swatches">${n.map(e=>`<i data-lamp="${e===1?`green`:`brass`}"></i>`).join(``)}</span>
        <span>${i(t)}</span></button>`).join(``)}
    </div>
  </section>`:``}function w({weather:e,event:t,openPier:n,dock:r,day:a,letter:o}){let s=t?c(t.day):``,l=x({weather:e,art:`pixel-riverside`,fallback:`pixel-riverside`,district:`riverside`,label:`Лестница, причал и Медный этаж`,alt:`Каменная лестница, лодка у будки с двумя фонарями и вход с зелёными дверями.`,day:a,residentNote:r?.postcard?`Спасибо за сигнал. Забирай открытку «${r.postcard.name}» с собой.`:``,letter:o,markers:n&&r?`<i class="dock-light" data-lamp="brass" aria-hidden="true"></i><i class="dock-light" data-lamp="green" aria-hidden="true"></i>`:``,spots:`<a class="district-spot district-own" href="#city" aria-label="По лестнице в Старый город"><i aria-hidden="true"></i><span>К лестнице</span></a>
      <a class="district-spot district-case" href="#riverside/pier" aria-label="Осмотреть причал"${n?` aria-current="location"`:``}><i aria-hidden="true"></i><span>Причал</span></a>
      <a class="district-spot district-visit" href="#venue/copper" aria-label="Посетить Медный этаж" title="Демо-зал «Медный этаж»"><i aria-hidden="true"></i><span>Медный этаж</span></a>`,footer:`<div><span>${r?.postcard?`Сигнал записан`:`Будка у воды`}</span><a href="#riverside/pier">Журнал причала</a></div>
      ${t?`<a class="button secondary" href="#agenda">Афиша · ${s}</a>`:``}`});return`<div class="page-heading district-heading"><h1 data-focus tabindex="-1">Набережная</h1></div>
    ${b(`riverside`)}
    <div class="district-layout">
      ${l}
      <aside class="district-side">
        ${n?`<section class="panel dock-notes" aria-labelledby="dock-notes-title">
          <h2 id="dock-notes-title" data-district-focus tabindex="-1">Журнал причала</h2><p class="weather-note">${p[e.id]??p.clear}</p>
          ${C(r)}
          ${t?`<a class="side-link" href="#agenda">${i(t.name)} · ${s} <span aria-hidden="true">›</span></a>`:``}
          <a class="return-link" href="#riverside">К мостовой</a>
        </section>`:`<section class="panel dock-notes"><h2>Под железным мостом</h2>
          <p>Поезда над причалом уходят к старым складам. По пятницам у окна «Медного этажа» рисуют огни на другом берегу.</p>
        </section>`}
      </aside>
    </div>`}function T({weather:e,program:t,openProgram:n,letter:r}){let a=x({weather:e,art:`pixel-theater`,fallback:`pixel-theater`,district:`theater`,label:`Арка, театральная афиша и Полумрак`,alt:`Арка со ступенями, театральная витрина и вход с бархатными шторами.`,day:t.day,residentNote:t.visit?`Мы передали записку к столику в «Полумраке». К окончанию встречи она уже там.`:``,letter:r,spots:`<a class="district-spot district-own" href="#city" aria-label="Через арку в Старый город"><i aria-hidden="true"></i><span>К арке</span></a>
      <a class="district-spot district-case" href="#theater/program" aria-label="Открыть театральную афишу"${n?` aria-current="location"`:``}><i aria-hidden="true"></i><span>Афиша</span></a>
      <a class="district-spot district-visit" href="#venue/polumrak" aria-label="Посетить Полумрак" title="Демо-зал «Полумрак»"><i aria-hidden="true"></i><span>Полумрак</span></a>`,footer:`<div><span>Сегодня на сцене</span><a href="#theater/program">${i(t.title)}</a></div>`});return`<div class="page-heading district-heading theater-heading"><h1 data-focus tabindex="-1">Театральный квартал</h1></div>
    ${b(`theater`)}
    <div class="district-layout">
      ${a}
      <aside class="district-side">
        ${n?`<section class="panel dock-notes theater-program">
          <h2 data-district-focus tabindex="-1">${i(t.title)}</h2>
          ${t.echo?`<div class="theater-echo"><small>После прошлой встречи</small><p>${i(t.echo)}</p></div>`:``}
          ${t.visit?`<div class="theater-arranged" tabindex="-1"><strong>${i(t.visit.label)}</strong>
            <p>Загляни к столику в «Полумраке», чтобы узнать, как прошла встреча.</p>
            <a class="button secondary" href="#venue/polumrak" data-district-venue>Зайти в «Полумрак»</a>
          </div>`:`<p>${i(t.request)}</p>
            <div class="theater-choices" role="group" aria-label="Договорённость после спектакля">
              ${t.choices.map(({id:e,label:t,hint:n})=>`<button type="button" class="button secondary" data-action="theater-arrange" data-choice="${i(e)}">
                <strong>${i(t)}</strong><span>${i(n)}</span>
              </button>`).join(``)}
            </div>`}
          <a class="return-link" href="#theater">К площади</a>
        </section>`:`<section class="panel dock-notes"><h2>После последнего звонка</h2>
          <p>У витрины остаётся программка. Из боковой двери актёры выходят прямо к «Полумраку».</p>
        </section>`}
      </aside>
    </div>`}function E(e){return`<button type="button" class="button secondary" data-action="record-preview" data-item="${i(e.id)}" aria-label="Послушать «${i(e.name)}»">Послушать</button>`}function D(e,t){return`<ul class="workshop-tracks">${e.map(e=>`<li>
    <strong>${i(e.name)}</strong><p>${i(e.description)}</p>
    <div class="workshop-actions">${E(e)}
      <button type="button" class="button secondary" data-action="record-select" data-item="${i(e.id)}"
        aria-pressed="${t?.id===e.id}"${e.canTake?``:` disabled`}>${t?.id===e.id?`На полке`:`На полку`}</button>
    </div></li>`).join(``)}</ul>`}function O({weather:e,workshop:t,openWorkshop:n,letter:r}){let a=x({weather:e,art:`pixel-factory`,fallback:`pixel-factory`,district:`factory`,label:`Ворота, мастерская пластинок и Тихий час`,alt:`Фабричные ворота, окно мастерской с золотой пластинкой и сиреневая дверь.`,day:t.day,residentNote:t.selected?`«${t.selected.name}» теперь у тебя в зале. Гости могут послушать эту запись.`:``,letter:r,spots:`<a class="district-spot district-own" href="#city" aria-label="Через ворота в Старый город"><i aria-hidden="true"></i><span>К воротам</span></a>
      <a class="district-spot district-case" href="#factory/workshop" aria-label="Открыть мастерскую пластинок"${n?` aria-current="location"`:``}><i aria-hidden="true"></i><span>Пластинки</span></a>
      <a class="district-spot district-visit" href="#venue/quiet" aria-label="Посетить Тихий час" title="Демо-зал «Тихий час»"><i aria-hidden="true"></i><span>Тихий час</span></a>`,footer:`<div><span>Подборка вечера</span><a href="#factory/workshop">${i(t.today[0].name)}</a></div>`});return`<div class="page-heading district-heading theater-heading"><h1 data-focus tabindex="-1">Фабричный район</h1></div>
    ${b(`factory`)}
    <div class="district-layout">
      ${a}
      <aside class="district-side">
        ${n?`<section class="panel dock-notes workshop" aria-label="Пластинки">
          <h2 data-district-focus tabindex="-1">Мастерская пластинок</h2>
          <p>${t.count} из ${t.total} в коллекции. ${t.count===t.total?`Можно поставить любую запись из коллекции.`:`Одну новую пластинку можно забрать за ночь.`}</p>
          ${D(t.today,t.selected)}
          ${t.archive.length?`<details><summary>Из коллекции</summary>${D(t.archive,t.selected)}</details>`:``}
          ${t.selected?`<button type="button" class="button secondary workshop-remove" data-action="record-select">Убрать с полки</button>`:``}
          <p class="record-status" role="status"></p><a class="return-link" href="#factory">На мостовую</a>
        </section>`:`<section class="panel dock-notes"><h2>Верстак у окна</h2>
          <p>Рабочие приносят сюда пробные записи. Из «Тихого часа» слышно, как игла касается пластинки.</p>
        </section>`}
      </aside>
    </div>`}function k(e){return`<a href="#district" class="panel ballot-link"><span class="ballot-lamp" data-palette="${i(e?.id??`amber`)}" aria-hidden="true"></span>
    <span><strong>Свет улицы</strong><small>Голосование на следующую неделю</small></span><span aria-hidden="true">›</span></a>`}function A(e){return e?`<a href="#agenda" class="panel ballot-link agenda-link"><i class="agenda-mark" aria-hidden="true"></i>
    <span><strong>Афиша города</strong><small>${c(e.day)} · ${i(e.name)}</small></span><span aria-hidden="true">›</span></a>`:``}function j(e,t,n){return`<div class="page-heading district-heading"><h1 data-focus tabindex="-1">Афиша города</h1>
    <div class="inline-actions"><a class="return-link" href="#city">На улицу</a><a class="button secondary" href="#room/business">К клубу</a></div></div>
    <ol class="agenda-list">${e.map(e=>{let r=e.day===t;return`<li class="panel agenda-event" ${r?`data-agenda-today`:``}${e.arc?` data-agenda-story`:``}>
        <div class="agenda-meta"><time datetime="${i(e.day)}">${r?`Сегодня · `:``}${c(e.day)}</time>
          <span>${i(e.district)}</span></div>
        <h2>${i(e.name)}</h2><p>${i(e.intro)}</p>
        ${r?`<a href="#daily" class="button ${n?`secondary`:`primary`}">${n?`Итог смены`:`К смене дня`}</a>`:``}
      </li>`}).join(``)}</ol>`}function M(e){let t=`<div class="page-heading district-heading ballot-heading"><h1 tabindex="-1" data-focus>Свет улицы</h1><a href="#city" class="return-link">На улицу</a></div>`;if(!e)return t+`<section class="panel sidebar-panel"><p>Не удалось открыть голосование.</p><button type="button" class="button secondary" data-action="refresh">Обновить</button></section>`;let{next:n,active:r,options:a,canVote:o,selected:l,total:u}=e,d=`<time datetime="${i(n)}T00:00:00+03:00">${c(n)}, 00:00 МСК</time>`;return`${t}
    <section class="panel ballot-summary">
      <span class="ballot-lamp" data-palette="${i(r.id)}" aria-hidden="true"></span>
      <div><p>Сейчас на улице</p><h2>${i(r.name)}</h2></div>
      <p>Следующее оформление включится ${d}.</p>
    </section>
    <div class="ballot-label"><h2>Оформление на выбор</h2><span>Голосов · ${s.format(u)}</span></div>
    ${o?``:`<p class="ballot-help">Закрой одну зачётную смену на этой неделе, чтобы голосовать. <a href="#daily">К смене ›</a></p>`}
    <ul class="ballot-options" aria-label="Варианты оформления">${a.map(e=>{let t=`<span class="ballot-swatch" data-palette="${i(e.id)}" aria-hidden="true"><img src="/tbf-app/night/art/pixel-district-clear-384.webp" width="384" height="256" alt=""></span>
        <span class="ballot-copy"><strong>${i(e.name)}</strong><small>${i(e.description)}</small></span>
        <span class="ballot-count"><small class="sr-only">Голосов </small>${s.format(e.count)}</span>`;return`<li>${o?`<button type="button" class="ballot-option" data-action="district-vote" data-theme="${i(e.id)}" aria-pressed="${l===e.id}">${t}</button>`:`<div class="ballot-option">${t}</div>`}</li>`}).join(``)}</ul>
    <div class="ballot-controls">
      <p class="ballot-status" id="ballot-status" role="status">${l?`Твой голос · `+i(a.find(({id:e})=>e===l)?.name):``}</p>
      <button type="button" class="ballot-refresh" data-action="refresh">Обновить голоса</button>
    </div>
    <details class="ballot-rules"><summary>Правила голосования</summary><p>Один голос на зал. Его можно перенести до понедельника. При равенстве остаётся «Тёплый свет».</p></details>`}function N(e,t,{closed:n=!1}={}){if(!e)return``;let{score:r=0,nights:a=0,best:o=[],rank:l}=t??{},u=c(e.start)+` — `+c(e.end),d=n?l?`Место №`+s.format(l)+` в лиге.`:`За неделю у тебя нет зачётных баллов.`:a===e.size?`Следующая сильная смена может заменить самый низкий результат.`:`В зачёт входят три лучшие смены недели.`;return`<section class="panel week-panel">
    <div><span>${u}</span><h2>${n?`Твой итог`:`Твой зачёт`}</h2></div>
    <strong class="week-score">${s.format(r)} <small>баллов</small></strong>
    <ul class="week-best" aria-label="Три лучшие смены">
      ${Array.from({length:e.size},(e,t)=>o[t]??null).map(e=>e?`<li><span>${c(e.day)}</span><strong>${s.format(e.score)}</strong></li>`:`<li><span>${n?`Смена`:`Свободное место`}</span><strong>—</strong></li>`).join(``)}
    </ul>
    <p>${d}</p>
    ${n&&l>=1&&l<=3?`<button type="button" class="button secondary week-proof" data-action="week-proof" data-item="${i(e.start)}">Сертификат места</button>`:``}
  </section>`}function P({mystery:t,style:n,decorations:r,currentPlace:a,tablePortraits:o,nextAction:s}){let l=t.spots.filter(({text:e})=>e).length,u=t.spots.length,d=t.spots.find(({text:e})=>!e),f=t.status===`solved`,p=t.collection;return`<div class="page-heading district-heading"><h1 tabindex="-1" data-focus>Дело ночи</h1><a class="button secondary" href="#city">На улицу</a></div>
    <div class="lobby-layout">
      <div class="lobby-column">
        <section class="panel room-world clue-room" aria-label="Места с уликами">
          ${e({style:n,activePlace:f?null:d?.id,currentPlace:a,decorations:r,postcard:t.displayedPostcard,tablePortraits:o,seatedGuests:!!o})}
          <p class="room-note" id="mystery-note" aria-live="polite">${f?`Следующее дело появится после полуночи по Москве.`:`Загляни к столику, стойке и полке.`}</p>
        </section>
        ${p.length?`<section class="panel postcards">
          <div class="story-heading-line"><h2>Открытки района</h2><span>${t.totalSolved}</span></div>
          <ul>${p.map(e=>`<li data-postcard-icon="${i(e.icon)}"><i aria-hidden="true"></i><div><strong>${i(e.name)}</strong><small>${i(e.description)}</small></div></li>`).join(``)}</ul>
          <a class="side-link" href="#chronicle">Хроника клуба <span aria-hidden="true">›</span></a>
        </section>`:``}
      </div>
      <div class="lobby-column">
        <section class="panel case-file" aria-labelledby="case-title">
          <div class="story-heading-line"><span>${c(t.day)}</span><span>Улики ${l} из ${u}</span></div>
          <h2 id="case-title" tabindex="-1">${i(t.title)}</h2>
          <p>${i(t.premise)}</p>
          <ol class="case-clues">${t.spots.map(e=>`<li class="${e.text?`clue-found`:``}" data-clue="${i(e.id)}" tabindex="-1">
            <i aria-hidden="true"></i><div><strong>${i(e.label)}</strong><span>${e.text?i(e.text):`Здесь можно найти улику`}</span></div>
          </li>`).join(``)}</ol>
          <h3>${i(t.prompt)}</h3>
          ${f?`<div class="case-solved" tabindex="-1"><strong>Дело раскрыто</strong><p>${i(t.solution)}</p>
            ${t.stamp?`<p>В коллекции «${i(t.stamp.name)}».</p>`:``}
            ${s||t.totalSolved===1?`<div class="case-actions">
              ${s?`<a class="button primary" href="${i(s.href)}">${i(s.label)}</a>`:``}
              ${t.totalSolved===1?`<a class="button secondary" href="#decor/counter">Посмотреть ночное радио</a>`:``}
            </div>`:``}</div>`:t.status===`ready`?`<div class="story-decisions">
              ${t.choices.map(e=>`<button type="button" data-action="mystery-solve" data-choice="${i(e.id)}" class="button story-choice">${i(e.label)}</button>`).join(``)}
              </div>`:`<p class="case-hint">Собери три улики, чтобы ответить.</p>`}
          ${!f&&t.feedback?`<p class="case-feedback" role="status" tabindex="-1">${i(t.feedback)}</p>`:``}
          <a class="side-link case-album-link" href="#postcards">Альбом открыток <span aria-hidden="true">›</span></a>
        </section>
      </div>
    </div>`}function F(e){let t=`<div class="page-heading district-heading album-heading"><h1 tabindex="-1" data-focus>Альбом открыток</h1>
    <a href="#mystery" class="return-link">К делу</a></div>`;if(!e)return t+`<section class="panel sidebar-panel"><p>Не удалось открыть альбом.</p><button type="button" class="button secondary" data-action="refresh">Обновить</button></section>`;let{found:r,total:a,cards:o,displayedId:c}=e;return`${t}
    <section class="panel album-progress">
      <div class="album-summary"><h2>${r===a?`Альбом собран`:`Разные открытки`}</h2><strong>${r} из ${a}</strong></div>
      <div class="album-slots" aria-hidden="true">
        ${Array.from({length:a},(e,t)=>`<i${o[t]?` data-icon="${i(o[t].icon)}"`:``}></i>`).join(``)}
      </div>
      ${r?``:`<p>Где найти открытки</p>
        <nav class="postcard-links" aria-label="Где найти открытки">
          <a href="#mystery">Дело ночи</a><a href="#riverside/pier">Журнал причала</a><a href="#calendar/route">Маршрут месяца</a>
        </nav>`}
    </section>
    ${r?`<ul class="album-grid">${o.map(e=>`<li class="panel album-card" data-icon="${i(e.icon)}">
      <div class="album-card-art" aria-hidden="true">${n(e.icon)}</div>
      <div class="album-card-copy">
        <h3>${i(e.name)}</h3><p>${i(e.description)}</p>
        <p class="album-find">Найдена ${l(e.dates[0])}</p>
        ${e.dates.length>1?`<details class="album-dates"><summary>Предыдущие даты · ${s.format(e.dates.length-1)}</summary>
          <ul>${e.dates.slice(1).map(e=>`<li>${l(e)}</li>`).join(``)}</ul></details>`:``}
        <div class="album-actions">
          <button type="button" class="button secondary album-display" data-action="mystery-display" data-item="${i(e.id)}"
            data-displayed="${e.id===c}">${e.id===c?`Снять с полки`:`Поставить в зале`}</button>
          <button type="button" class="button secondary" data-action="postcard-proof" data-item="${i(e.id)}"
            aria-label="Сертификат открытки «${i(e.name)}»">Сертификат</button>
        </div>
      </div>
    </li>`).join(``)}</ul>`:``}`}function I(n,r,a,o,{managed:s=!1}={}){let c=n.slots.find(({id:e})=>e===r)??n.slots[0],l=n.current[c.id];return`<div class="page-heading district-heading"><h1 tabindex="-1" data-focus>Оформление зала</h1><a href="${s?`#room/business/walk`:`#room`}" class="button secondary">В зал</a></div>
    <div class="lobby-layout decor-layout">
      <div class="lobby-column decor-preview-column">
        <section class="panel room-world decor-preview" aria-label="Как выглядит оформление">
          ${e({style:a,decorations:n.placed,postcard:o})}
          <div class="decor-preview-caption"><p class="room-note">${s?`Текущее оформление клуба.`:`Так зал видят посетители.`}</p>
            ${s?``:`<a href="#rewards">Интерьеры</a>`}</div>
        </section>
      </div>
      <section class="panel decor-workshop">
        <div class="filters" aria-label="Место для оформления">
          ${n.slots.map(({id:e,name:t})=>`<button type="button" aria-pressed="${e===c.id}" data-action="decor-slot" data-slot="${i(e)}">${i(t)}</button>`).join(``)}
        </div>
        <ul class="decor-options">
          ${c.options.map(e=>`<li><div${c.id===`table`?` class="decor-table-option"`:``}>${c.id===`table`?t(e.id):``}<div>
            <strong>${i(e.name)}</strong><p>${i(e.description)}</p></div></div>
            ${e.id===l?`<span class="decor-chosen">Стоит в зале</span>`:e.unlocked?`<button type="button" class="button secondary" data-action="decor-place" data-slot="${i(c.id)}" data-item="${i(e.id)}" aria-label="Поставить ${i(e.name)}">Поставить</button>`:`<span class="decor-locked">${i(e.requirement)}</span>`}</li>`).join(``)}
        </ul>
        ${l?`<button type="button" class="button secondary" data-action="decor-place" data-slot="${i(c.id)}" data-item="">Убрать украшение</button>`:``}
        <p class="decor-message" id="decor-message" aria-live="polite"></p>
      </section>
    </div>`}export{A as agendaLink,j as agendaPage,S as cityStreet,I as decorationPage,M as districtBallot,k as districtLink,b as districts,h as dockTeaser,O as factoryPage,y as guestbookPanel,g as monthlyRouteLink,v as monthlyRoutePage,P as mysteryPage,m as mysteryTeaser,F as postcardAlbum,N as progressOfWeek,E as recordPreview,w as riversidePage,d as streetSrcset,T as theaterPage};