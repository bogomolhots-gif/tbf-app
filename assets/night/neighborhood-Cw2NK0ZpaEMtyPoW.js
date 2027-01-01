import{O as e,j as t,t as n}from"./club-BiVHoevQYLu5NNw5.js";import{n as r,r as i}from"./street-residents-Cmx1OOlWMxLWBaSb.js";const a=e=>String(e??``).replace(/[&<>"']/gu,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),o=new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`short`,timeZone:`UTC`}),s=new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`long`,year:`numeric`,timeZone:`UTC`}),c=new Intl.NumberFormat(`ru-RU`),l=e=>o.format(new Date(e+`T12:00:00Z`)),u=e=>`<time datetime="${a(e)}">${s.format(new Date(e+`T12:00:00Z`))}</time>`,d=[384,768,1152,1536],f=e=>d.map(t=>`/tbf-app/night/art/${e}-${t}.webp ${t}w`).join(`, `),p={city:{name:`Старый город`,task:`Раскрыть дело ночи`,href:`#mystery`,art:`pixel-district-clear`},pier:{name:`Набережная`,task:`Записать сигнал причала`,href:`#riverside/pier`,art:`pixel-riverside`},theater:{name:`Театральный квартал`,task:`Устроить встречу у театра`,href:`#theater/program`,art:`pixel-theater`}},m={rain:`После дождя отражение фонаря у будки видно из-под арки. Ступени к катеру ещё мокрые.`,fog:`В тумане слышно, как вёсла стучат о борт. Зелёный фонарь виден с причала, латунный висит со стороны лестницы.`,snow:`Дежурная расчищает снег от лестницы до будки. На перилах остались узкие дорожки от рукавиц.`,clear:`Под аркой слышно, как поезд уходит к складам. На воде отражаются зелёный фонарь и огни из окон Медного этажа.`};function h(e){let t=e.spots.filter(({text:e})=>e).length;return`<a class="panel case-teaser" href="#mystery"><i aria-hidden="true"></i>
    <span><small>${e.status===`solved`?`Дело раскрыто`:`Дело ночи · Улики `+t+` из `+e.spots.length}</small><strong>${a(e.title)}</strong></span><span aria-hidden="true">›</span></a>`}function g(e){return!e||e.postcard?``:`<a class="panel case-teaser dock-teaser" href="#riverside/pier"><i aria-hidden="true"></i>
    <span><small>Три вспышки на Набережной</small><strong>Журнал причала</strong></span><span aria-hidden="true">›</span></a>`}function _(e,t=``){if(!e)return``;let n=e.stops.filter(({date:e})=>e).length+Number(e.shifts.length===e.shiftTarget);return`<a class="panel case-teaser monthly-teaser" href="#calendar${t?`/`+t:``}/route"><i aria-hidden="true"></i>
    <span><small>Маршрут месяца · ${e.earned?`собран`:`${n} из ${e.stops.length+1}`}</small><strong>${a(e.name)}</strong></span><span aria-hidden="true">›</span></a>`}function v(e,t,n,r,i=e){let a=`<span><strong>${e}</strong><small>${t}</small></span>${n}`;return`<li class="panel monthly-stop">${r?`<a href="${r}" aria-label="${i}">${a}</a>`:`<div>${a}</div>`}</li>`}function y(e,{day:t,displayedId:n}){let r=`<div class="page-heading chronicle-heading calendar-heading"><h1 tabindex="-1" data-focus>Маршрут месяца</h1>
    <a href="#calendar${e?`/`+e.month:``}" class="return-link">В календарь</a></div>`;if(!e)return r+`<section class="panel sidebar-panel"><p>Маршрут за этот месяц недоступен.</p><a class="button secondary" href="#calendar/route">Текущий маршрут</a></section>`;let i=e.month===t.slice(0,7),o=n===e.id,s=e.shifts.length,c=`${s} из ${e.shiftTarget}`;return`${r}<div class="monthly-route">
    <section class="panel monthly-postcard" data-earned="${!!e.earned}">
      <div class="monthly-picture" aria-hidden="true">${e.stops.map(({id:e})=>`<img src="/tbf-app/night/art/${p[e].art}-384.webp" width="384" height="256" alt="">`).join(``)}</div>
      <div class="monthly-caption">
        <h2>${a(e.name)}</h2><p>${a(e.description)}</p>
        ${e.earned?`<p class="monthly-earned">Открытка найдена ${u(e.earned)}</p>`:`<p class="monthly-date">${i?`До конца `+l(e.last)+` по МСК`:`Месяц завершён`}</p>`}
      </div>
    </section>
    <ul class="monthly-stops" aria-label="Задачи маршрута">
      ${v(`Три зачётные смены`,`В любые дни месяца`,`<span>${c}</span>`,s<e.shiftTarget&&i?`#daily`:``,`К смене дня, сыграно `+c)}
      ${e.stops.map(({id:e,date:t})=>{let n=p[e],r=t?`<time datetime="${t}">✓ ${l(t)}</time>`:i?``:`<span>Пропуск</span>`;return v(n.task,n.name,r,!t&&i?n.href:``)}).join(``)}
    </ul>
    ${e.earned?`<div class="inline-actions monthly-actions">
      <button type="button" class="button primary" data-action="mystery-display" data-item="${a(e.id)}" data-displayed="${o}">${o?`Снять с полки`:`Поставить открытку в зале`}</button>
      <a class="button secondary" href="#postcards">В альбом</a></div>`:``}
  </div>`}function b(e,{canMark:t=!1}={}){return!e||!t&&!e.total?``:`<section class="panel guestbook" data-guestbook aria-labelledby="guestbook-heading">
    <div class="story-heading-line"><h2 id="guestbook-heading">Книга гостей</h2><span>За 7 ночей</span></div>
    ${t?`<p>Что тебе запомнилось в зале?</p>`:``}
    <ul>${e.tags.map(({id:n,label:r,count:i})=>`<li>
      ${t?`<button type="button" class="button secondary" data-action="guest-mark" data-mark="${a(n)}" aria-pressed="${n===e.selected}">
        ${a(r)} <strong>${i}</strong></button>`:`<span>${a(r)} <strong>${i}</strong></span>`}
    </li>`).join(``)}</ul>
    ${t&&e.selected?`<button type="button" class="guest-clear" data-action="guest-mark" data-mark="">Снять отметку</button>`:``}
    ${t?`<p class="guest-message" aria-live="polite"></p>`:``}
  </section>`}function x(e){return`<nav class="filters district-switch" aria-label="Кварталы города">${Object.entries(r).map(([t,{tab:n,short:r}])=>`<a href="#${t}" aria-label="${n}"${e===t?` aria-current="page"`:``}>
      <span class="district-full" aria-hidden="true">${n}</span><span class="district-compact" aria-hidden="true">${r}</span>
    </a>`).join(``)}</nav>`}function S({weather:e,theme:t,art:n,fallback:r,alt:o,label:s,spots:c,footer:l,markers:u=``,district:d=`city`,day:p,residentNote:m,letter:h}){let g=i(d,p,m,h);return`<section class="panel district-map" aria-label="${s}">
    <div class="district-cover" data-palette="${a(t?.id??`amber`)}" data-street-district="${d}" data-street-stage tabindex="0" role="group"
      aria-label="Прогулка по улице. Коснись мостовой или используй стрелки. Enter открывает ближайший вход.">
      <picture class="district-art"${n?` data-detailed-art`:``}>
        ${n?`<source type="image/webp" srcset="${f(n)}" sizes="(max-width: 795px) 94vw, 690px">`:``}
        <img src="/tbf-app/night/art/${r}.png" width="384" height="256" alt="${o}" fetchpriority="high">
      </picture>
      <div class="street-weather" data-weather="${a(e.id)}" aria-hidden="true"></div>
      <span class="district-weather">${a(e.label)}</span>
      ${u}
      <span class="district-avatar" data-street-player aria-hidden="true"><canvas width="18" height="28"></canvas></span>
      ${c}
      ${g.actor}
    </div>
    <p class="street-controls" aria-hidden="true"><span>Стрелки / WASD · Enter</span><span>Коснись мостовой, чтобы идти</span></p>
    <div data-street-book hidden></div>
    <div class="district-footer">${l}</div>
    ${g.dialog}
  </section>`}function C({player:e,mystery:t,neighbor:n,progress:r,weather:i,theme:o,letter:s}){let l=n?`#venue/`+encodeURIComponent(n.id):`#rating/week`,u=n?.name??`Лига недели`;return S({weather:i,theme:o,art:`pixel-district-`+(i.id===`rain`||i.id===`snow`?i.id:`clear`),fallback:`pixel-district`,label:`Улица и входы в заведения`,alt:`Два вечерних зала и доска объявлений.`,day:t.day,residentNote:t.stamp?`Открытка «${t.stamp.name}» уже у тебя. Я оставлю на доске следующее дело после полуночи.`:``,letter:s,spots:`<a class="district-spot district-own" href="#room" aria-label="Войти в ${a(e.name)}"><i aria-hidden="true"></i><span>Твой зал</span></a>
      <a class="district-spot district-case" href="#mystery"><i aria-hidden="true"></i><span>Дело ночи</span></a>
      <a class="district-spot district-visit" href="${l}" aria-label="${n?`Посетить `+a(u):`Лига недели`}"
        title="${a(n?.demo?`Демо-зал «`+u+`»`:u)}"><i aria-hidden="true"></i><span>${a(u)}</span></a>`,footer:`<div><span>${t.status===`solved`?`Дело раскрыто`:`На доске сегодня`}</span>
      <a href="#mystery">${a(t.title)}</a></div>
      <a href="#rating/week" class="button secondary">${r.nights?c.format(r.score)+` · Лига недели`:`Лига недели`}</a>`})}function w(e){return e?e.postcard?`<section class="dock-signal dock-solved" tabindex="-1">
    <h3>Сигнал записан</h3><p>${a(e.solution)}</p>
    <p>Открытка «${a(e.postcard.name)}» в альбоме.</p>
    <a class="side-link" href="#postcards">Альбом открыток <span aria-hidden="true">›</span></a>
  </section>`:`<section class="dock-signal">
    <h3>${a(e.heading)}</h3><p>${a(e.detail)}</p>
    <p>Латунный фонарь у лестницы. Зелёный у лодки.</p>
    <ul class="dock-clues">${e.clues.map(t=>`<li${t===e.feedback?` data-different`:``}>${a(t)}</li>`).join(``)}</ul>
    ${e.feedback?`<p class="dock-feedback" tabindex="-1" role="status">Проверь выделенную запись. <span class="sr-only">${a(e.feedback)}</span></p>`:``}
    <div class="dock-choices" role="group" aria-label="В каком порядке мигнули фонари?">
      ${e.choices.map(({id:e,label:t,lights:n})=>`<button type="button" class="button secondary dock-choice" data-action="dock-signal" data-choice="${a(e)}">
        <span aria-hidden="true" class="dock-swatches">${n.map(e=>`<i data-lamp="${e===1?`green`:`brass`}"></i>`).join(``)}</span>
        <span>${a(t)}</span></button>`).join(``)}
    </div>
  </section>`:``}function T({weather:e,event:t,openPier:n,dock:r,day:i,letter:o}){let s=t?l(t.day):``,c=S({weather:e,art:`pixel-riverside`,fallback:`pixel-riverside`,district:`riverside`,label:`Лестница, причал и Медный этаж`,alt:`Каменная лестница, лодка у будки с двумя фонарями и вход с зелёными дверями.`,day:i,residentNote:r?.postcard?`Спасибо за сигнал. Забирай открытку «${r.postcard.name}» с собой.`:``,letter:o,markers:n&&r?`<i class="dock-light" data-lamp="brass" aria-hidden="true"></i><i class="dock-light" data-lamp="green" aria-hidden="true"></i>`:``,spots:`<a class="district-spot district-own" href="#city" aria-label="По лестнице в Старый город"><i aria-hidden="true"></i><span>К лестнице</span></a>
      <a class="district-spot district-case" href="#riverside/pier" aria-label="Осмотреть причал"${n?` aria-current="location"`:``}><i aria-hidden="true"></i><span>Причал</span></a>
      <a class="district-spot district-visit" href="#venue/copper" aria-label="Посетить Медный этаж" title="Демо-зал «Медный этаж»"><i aria-hidden="true"></i><span>Медный этаж</span></a>`,footer:`<div><span>${r?.postcard?`Сигнал записан`:`Будка у воды`}</span><a href="#riverside/pier">Журнал причала</a></div>
      ${t?`<a class="button secondary" href="#agenda">Афиша · ${s}</a>`:``}`});return`<div class="page-heading district-heading"><h1 data-focus tabindex="-1">Набережная</h1></div>
    ${x(`riverside`)}
    <div class="district-layout">
      ${c}
      <aside class="district-side">
        ${n?`<section class="panel dock-notes" aria-labelledby="dock-notes-title">
          <h2 id="dock-notes-title" data-district-focus tabindex="-1">Журнал причала</h2><p class="weather-note">${m[e.id]??m.clear}</p>
          ${w(r)}
          ${t?`<a class="side-link" href="#agenda">${a(t.name)} · ${s} <span aria-hidden="true">›</span></a>`:``}
          <a class="return-link" href="#riverside">К мостовой</a>
        </section>`:`<section class="panel dock-notes"><h2>Под железным мостом</h2>
          <p>Поезда над причалом уходят к старым складам. По пятницам у окна «Медного этажа» рисуют огни на другом берегу.</p>
        </section>`}
      </aside>
    </div>`}function E({weather:e,program:t,openProgram:n,letter:r}){let i=S({weather:e,art:`pixel-theater`,fallback:`pixel-theater`,district:`theater`,label:`Арка, театральная афиша и Полумрак`,alt:`Арка со ступенями, театральная витрина и вход с бархатными шторами.`,day:t.day,residentNote:t.visit?`Мы передали записку к столику в «Полумраке». К окончанию встречи она уже там.`:``,letter:r,spots:`<a class="district-spot district-own" href="#city" aria-label="Через арку в Старый город"><i aria-hidden="true"></i><span>К арке</span></a>
      <a class="district-spot district-case" href="#theater/program" aria-label="Открыть театральную афишу"${n?` aria-current="location"`:``}><i aria-hidden="true"></i><span>Афиша</span></a>
      <a class="district-spot district-visit" href="#venue/polumrak" aria-label="Посетить Полумрак" title="Демо-зал «Полумрак»"><i aria-hidden="true"></i><span>Полумрак</span></a>`,footer:`<div><span>Сегодня на сцене</span><a href="#theater/program">${a(t.title)}</a></div>`});return`<div class="page-heading district-heading theater-heading"><h1 data-focus tabindex="-1">Театральный квартал</h1></div>
    ${x(`theater`)}
    <div class="district-layout">
      ${i}
      <aside class="district-side">
        ${n?`<section class="panel dock-notes theater-program">
          <h2 data-district-focus tabindex="-1">${a(t.title)}</h2>
          ${t.echo?`<div class="theater-echo"><small>После прошлой встречи</small><p>${a(t.echo)}</p></div>`:``}
          ${t.visit?`<div class="theater-arranged" tabindex="-1"><strong>${a(t.visit.label)}</strong>
            <p>Загляни к столику в «Полумраке», чтобы узнать, как прошла встреча.</p>
            <a class="button secondary" href="#venue/polumrak" data-district-venue>Зайти в «Полумрак»</a>
          </div>`:`<p>${a(t.request)}</p>
            <div class="theater-choices" role="group" aria-label="Договорённость после спектакля">
              ${t.choices.map(({id:e,label:t,hint:n})=>`<button type="button" class="button secondary" data-action="theater-arrange" data-choice="${a(e)}">
                <strong>${a(t)}</strong><span>${a(n)}</span>
              </button>`).join(``)}
            </div>`}
          <a class="return-link" href="#theater">К площади</a>
        </section>`:`<section class="panel dock-notes"><h2>После последнего звонка</h2>
          <p>У витрины остаётся программка. Из боковой двери актёры выходят прямо к «Полумраку».</p>
        </section>`}
      </aside>
    </div>`}function D(e){return`<button type="button" class="button secondary" data-action="record-preview" data-item="${a(e.id)}" aria-label="Послушать «${a(e.name)}»">Послушать</button>`}function O(e,t){return`<ul class="workshop-tracks">${e.map(e=>`<li>
    <strong>${a(e.name)}</strong><p>${a(e.description)}</p>
    <div class="workshop-actions">${D(e)}
      <button type="button" class="button secondary" data-action="record-select" data-item="${a(e.id)}"
        aria-pressed="${t?.id===e.id}"${e.canTake?``:` disabled`}>${t?.id===e.id?`На полке`:`На полку`}</button>
    </div></li>`).join(``)}</ul>`}function k({weather:e,workshop:t,openWorkshop:n,letter:r}){let i=S({weather:e,art:`pixel-factory`,fallback:`pixel-factory`,district:`factory`,label:`Ворота, мастерская пластинок и Тихий час`,alt:`Фабричные ворота, окно мастерской с золотой пластинкой и сиреневая дверь.`,day:t.day,residentNote:t.selected?`«${t.selected.name}» теперь у тебя в зале. Гости могут послушать эту запись.`:``,letter:r,spots:`<a class="district-spot district-own" href="#city" aria-label="Через ворота в Старый город"><i aria-hidden="true"></i><span>К воротам</span></a>
      <a class="district-spot district-case" href="#factory/workshop" aria-label="Открыть мастерскую пластинок"${n?` aria-current="location"`:``}><i aria-hidden="true"></i><span>Пластинки</span></a>
      <a class="district-spot district-visit" href="#venue/quiet" aria-label="Посетить Тихий час" title="Демо-зал «Тихий час»"><i aria-hidden="true"></i><span>Тихий час</span></a>`,footer:`<div><span>Подборка вечера</span><a href="#factory/workshop">${a(t.today[0].name)}</a></div>`});return`<div class="page-heading district-heading theater-heading"><h1 data-focus tabindex="-1">Фабричный район</h1></div>
    ${x(`factory`)}
    <div class="district-layout">
      ${i}
      <aside class="district-side">
        ${n?`<section class="panel dock-notes workshop" aria-label="Пластинки">
          <h2 data-district-focus tabindex="-1">Мастерская пластинок</h2>
          <p>${t.count} из ${t.total} в коллекции. ${t.count===t.total?`Можно поставить любую запись из коллекции.`:`Одну новую пластинку можно забрать за ночь.`}</p>
          ${O(t.today,t.selected)}
          ${t.archive.length?`<details><summary>Из коллекции</summary>${O(t.archive,t.selected)}</details>`:``}
          ${t.selected?`<button type="button" class="button secondary workshop-remove" data-action="record-select">Убрать с полки</button>`:``}
          <p class="record-status" role="status"></p><a class="return-link" href="#factory">На мостовую</a>
        </section>`:`<section class="panel dock-notes"><h2>Верстак у окна</h2>
          <p>Рабочие приносят сюда пробные записи. Из «Тихого часа» слышно, как игла касается пластинки.</p>
        </section>`}
      </aside>
    </div>`}function A(e){return`<a href="#district" class="panel ballot-link"><span class="ballot-lamp" data-palette="${a(e?.id??`amber`)}" aria-hidden="true"></span>
    <span><strong>Свет улицы</strong><small>Голосование на следующую неделю</small></span><span aria-hidden="true">›</span></a>`}function j(e){return e?`<a href="#agenda" class="panel ballot-link agenda-link"><i class="agenda-mark" aria-hidden="true"></i>
    <span><strong>Афиша города</strong><small>${l(e.day)} · ${a(e.name)}</small></span><span aria-hidden="true">›</span></a>`:``}function M(e,t,n){return`<div class="page-heading district-heading"><h1 data-focus tabindex="-1">Афиша города</h1>
    <div class="inline-actions"><a class="return-link" href="#city">На улицу</a><a class="button secondary" href="#room/business">К клубу</a></div></div>
    <ol class="agenda-list">${e.map(e=>{let r=e.day===t;return`<li class="panel agenda-event" ${r?`data-agenda-today`:``}${e.arc?` data-agenda-story`:``}>
        <div class="agenda-meta"><time datetime="${a(e.day)}">${r?`Сегодня · `:``}${l(e.day)}</time>
          <span>${a(e.district)}</span></div>
        <h2>${a(e.name)}</h2><p>${a(e.intro)}</p>
        ${r?`<a href="#daily" class="button ${n?`secondary`:`primary`}">${n?`Итог смены`:`К смене дня`}</a>`:``}
      </li>`}).join(``)}</ol>`}function N(e){let t=`<div class="page-heading district-heading ballot-heading"><h1 tabindex="-1" data-focus>Свет улицы</h1><a href="#city" class="return-link">На улицу</a></div>`;if(!e)return t+`<section class="panel sidebar-panel"><p>Не удалось открыть голосование.</p><button type="button" class="button secondary" data-action="refresh">Обновить</button></section>`;let{next:n,active:r,options:i,canVote:o,selected:s,total:u}=e,d=`<time datetime="${a(n)}T00:00:00+03:00">${l(n)}, 00:00 МСК</time>`;return`${t}
    <section class="panel ballot-summary">
      <span class="ballot-lamp" data-palette="${a(r.id)}" aria-hidden="true"></span>
      <div><p>Сейчас на улице</p><h2>${a(r.name)}</h2></div>
      <p>Следующее оформление включится ${d}.</p>
    </section>
    <div class="ballot-label"><h2>Оформление на выбор</h2><span>Голосов · ${c.format(u)}</span></div>
    ${o?``:`<p class="ballot-help">Закрой одну зачётную смену на этой неделе, чтобы голосовать. <a href="#daily">К смене ›</a></p>`}
    <ul class="ballot-options" aria-label="Варианты оформления">${i.map(e=>{let t=`<span class="ballot-swatch" data-palette="${a(e.id)}" aria-hidden="true"><img src="/tbf-app/night/art/pixel-district-clear-384.webp" width="384" height="256" alt=""></span>
        <span class="ballot-copy"><strong>${a(e.name)}</strong><small>${a(e.description)}</small></span>
        <span class="ballot-count"><small class="sr-only">Голосов </small>${c.format(e.count)}</span>`;return`<li>${o?`<button type="button" class="ballot-option" data-action="district-vote" data-theme="${a(e.id)}" aria-pressed="${s===e.id}">${t}</button>`:`<div class="ballot-option">${t}</div>`}</li>`}).join(``)}</ul>
    <div class="ballot-controls">
      <p class="ballot-status" id="ballot-status" role="status">${s?`Твой голос · `+a(i.find(({id:e})=>e===s)?.name):``}</p>
      <button type="button" class="ballot-refresh" data-action="refresh">Обновить голоса</button>
    </div>
    <details class="ballot-rules"><summary>Правила голосования</summary><p>Один голос на зал. Его можно перенести до понедельника. При равенстве остаётся «Тёплый свет».</p></details>`}function P(e,t,{closed:n=!1}={}){if(!e)return``;let{score:r=0,nights:i=0,best:o=[],rank:s}=t??{},u=l(e.start)+` — `+l(e.end),d=n?s?`Место №`+c.format(s)+` в лиге.`:`За неделю у тебя нет зачётных баллов.`:i===e.size?`Следующая сильная смена может заменить самый низкий результат.`:`В зачёт входят три лучшие смены недели.`;return`<section class="panel week-panel">
    <div><span>${u}</span><h2>${n?`Твой итог`:`Твой зачёт`}</h2></div>
    <strong class="week-score">${c.format(r)} <small>баллов</small></strong>
    <ul class="week-best" aria-label="Три лучшие смены">
      ${Array.from({length:e.size},(e,t)=>o[t]??null).map(e=>e?`<li><span>${l(e.day)}</span><strong>${c.format(e.score)}</strong></li>`:`<li><span>${n?`Смена`:`Свободное место`}</span><strong>—</strong></li>`).join(``)}
    </ul>
    <p>${d}</p>
    ${n&&s>=1&&s<=3?`<button type="button" class="button secondary week-proof" data-action="week-proof" data-item="${a(e.start)}">Сертификат места</button>`:``}
  </section>`}function F({mystery:t,style:n,decorations:r,currentPlace:i,tablePortraits:o,nextAction:s}){let c=t.spots.filter(({text:e})=>e).length,u=t.spots.length,d=t.spots.find(({text:e})=>!e),f=t.status===`solved`,p=t.collection;return`<div class="page-heading district-heading"><h1 tabindex="-1" data-focus>Дело ночи</h1><a class="button secondary" href="#city">На улицу</a></div>
    <div class="lobby-layout">
      <div class="lobby-column">
        <section class="panel room-world clue-room" aria-label="Места с уликами">
          ${e({style:n,activePlace:f?null:d?.id,currentPlace:i,decorations:r,postcard:t.displayedPostcard,tablePortraits:o,seatedGuests:!!o})}
          <p class="room-note" id="mystery-note" aria-live="polite">${f?`Следующее дело появится после полуночи по Москве.`:`Загляни к столику, стойке и полке.`}</p>
        </section>
        ${p.length?`<section class="panel postcards">
          <div class="story-heading-line"><h2>Открытки района</h2><span>${t.totalSolved}</span></div>
          <ul>${p.map(e=>`<li data-postcard-icon="${a(e.icon)}"><i aria-hidden="true"></i><div><strong>${a(e.name)}</strong><small>${a(e.description)}</small></div></li>`).join(``)}</ul>
          <a class="side-link" href="#chronicle">Хроника клуба <span aria-hidden="true">›</span></a>
        </section>`:``}
      </div>
      <div class="lobby-column">
        <section class="panel case-file" aria-labelledby="case-title">
          <div class="story-heading-line"><span>${l(t.day)}</span><span>Улики ${c} из ${u}</span></div>
          <h2 id="case-title" tabindex="-1">${a(t.title)}</h2>
          <p>${a(t.premise)}</p>
          <ol class="case-clues">${t.spots.map(e=>`<li class="${e.text?`clue-found`:``}" data-clue="${a(e.id)}" tabindex="-1">
            <i aria-hidden="true"></i><div><strong>${a(e.label)}</strong><span>${e.text?a(e.text):`Здесь можно найти улику`}</span></div>
          </li>`).join(``)}</ol>
          <h3>${a(t.prompt)}</h3>
          ${f?`<div class="case-solved" tabindex="-1"><strong>Дело раскрыто</strong><p>${a(t.solution)}</p>
            ${t.stamp?`<p>В коллекции «${a(t.stamp.name)}».</p>`:``}
            ${s||t.totalSolved===1?`<div class="case-actions">
              ${s?`<a class="button primary" href="${a(s.href)}">${a(s.label)}</a>`:``}
              ${t.totalSolved===1?`<a class="button secondary" href="#decor/counter">Посмотреть ночное радио</a>`:``}
            </div>`:``}</div>`:t.status===`ready`?`<div class="story-decisions">
              ${t.choices.map(e=>`<button type="button" data-action="mystery-solve" data-choice="${a(e.id)}" class="button story-choice">${a(e.label)}</button>`).join(``)}
              </div>`:`<p class="case-hint">Собери три улики, чтобы ответить.</p>`}
          ${!f&&t.feedback?`<p class="case-feedback" role="status" tabindex="-1">${a(t.feedback)}</p>`:``}
          <a class="side-link case-album-link" href="#postcards">Альбом открыток <span aria-hidden="true">›</span></a>
        </section>
      </div>
    </div>`}function I(e){let t=`<div class="page-heading district-heading album-heading"><h1 tabindex="-1" data-focus>Альбом открыток</h1>
    <a href="#mystery" class="return-link">К делу</a></div>`;if(!e)return t+`<section class="panel sidebar-panel"><p>Не удалось открыть альбом.</p><button type="button" class="button secondary" data-action="refresh">Обновить</button></section>`;let{found:r,total:i,cards:o,displayedId:s}=e;return`${t}
    <section class="panel album-progress">
      <div class="album-summary"><h2>${r===i?`Альбом собран`:`Разные открытки`}</h2><strong>${r} из ${i}</strong></div>
      <div class="album-slots" aria-hidden="true">
        ${Array.from({length:i},(e,t)=>`<i${o[t]?` data-icon="${a(o[t].icon)}"`:``}></i>`).join(``)}
      </div>
      ${r?``:`<p>Где найти открытки</p>
        <nav class="postcard-links" aria-label="Где найти открытки">
          <a href="#mystery">Дело ночи</a><a href="#riverside/pier">Журнал причала</a><a href="#calendar/route">Маршрут месяца</a>
        </nav>`}
    </section>
    ${r?`<ul class="album-grid">${o.map(e=>`<li class="panel album-card" data-icon="${a(e.icon)}">
      <div class="album-card-art" aria-hidden="true">${n(e.icon)}</div>
      <div class="album-card-copy">
        <h3>${a(e.name)}</h3><p>${a(e.description)}</p>
        <p class="album-find">Найдена ${u(e.dates[0])}</p>
        ${e.dates.length>1?`<details class="album-dates"><summary>Предыдущие даты · ${c.format(e.dates.length-1)}</summary>
          <ul>${e.dates.slice(1).map(e=>`<li>${u(e)}</li>`).join(``)}</ul></details>`:``}
        <div class="album-actions">
          <button type="button" class="button secondary album-display" data-action="mystery-display" data-item="${a(e.id)}"
            data-displayed="${e.id===s}">${e.id===s?`Снять с полки`:`Поставить в зале`}</button>
          <button type="button" class="button secondary" data-action="postcard-proof" data-item="${a(e.id)}"
            aria-label="Сертификат открытки «${a(e.name)}»">Сертификат</button>
        </div>
      </div>
    </li>`).join(``)}</ul>`:``}`}function L(n,r,i,o,{managed:s=!1}={}){let c=n.slots.find(({id:e})=>e===r)??n.slots[0],l=n.current[c.id];return`<div class="page-heading district-heading"><h1 tabindex="-1" data-focus>Оформление зала</h1><a href="${s?`#room/business/walk`:`#room`}" class="button secondary">В зал</a></div>
    <div class="lobby-layout decor-layout">
      <div class="lobby-column decor-preview-column">
        <section class="panel room-world decor-preview" aria-label="Как выглядит оформление">
          ${e({style:i,decorations:n.placed,postcard:o})}
          <div class="decor-preview-caption"><p class="room-note">${s?`Текущее оформление клуба.`:`Так зал видят посетители.`}</p>
            ${s?``:`<a href="#rewards">Интерьеры</a>`}</div>
        </section>
      </div>
      <section class="panel decor-workshop">
        <div class="filters" aria-label="Место для оформления">
          ${n.slots.map(({id:e,name:t})=>`<button type="button" aria-pressed="${e===c.id}" data-action="decor-slot" data-slot="${a(e)}">${a(t)}</button>`).join(``)}
        </div>
        <ul class="decor-options">
          ${c.options.map(e=>`<li><div${c.id===`table`?` class="decor-table-option"`:``}>${c.id===`table`?t(e.id):``}<div>
            <strong>${a(e.name)}</strong><p>${a(e.description)}</p></div></div>
            ${e.id===l?`<span class="decor-chosen">Стоит в зале</span>`:e.unlocked?`<button type="button" class="button secondary" data-action="decor-place" data-slot="${a(c.id)}" data-item="${a(e.id)}" aria-label="Поставить ${a(e.name)}">Поставить</button>`:`<span class="decor-locked">${a(e.requirement)}</span>`}</li>`).join(``)}
        </ul>
        ${l?`<button type="button" class="button secondary" data-action="decor-place" data-slot="${a(c.id)}" data-item="">Убрать украшение</button>`:``}
        <p class="decor-message" id="decor-message" aria-live="polite"></p>
      </section>
    </div>`}export{j as agendaLink,M as agendaPage,C as cityStreet,L as decorationPage,N as districtBallot,A as districtLink,x as districts,g as dockTeaser,k as factoryPage,b as guestbookPanel,_ as monthlyRouteLink,y as monthlyRoutePage,F as mysteryPage,h as mysteryTeaser,I as postcardAlbum,P as progressOfWeek,D as recordPreview,T as riversidePage,f as streetSrcset,E as theaterPage};