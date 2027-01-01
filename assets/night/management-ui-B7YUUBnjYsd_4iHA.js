import{$ as e,A as t,C as n,D as r,E as i,G as a,H as o,K as s,O as c,Q as l,S as u,V as d,W as f,Z as p,_ as m,a as h,at as g,b as _,c as v,ct as y,d as b,dt as x,f as S,ft as C,h as w,k as T,l as E,lt as D,m as O,n as ee,o as k,ot as A,p as te,pt as j,q as ne,r as M,s as re,st as ie,tt as ae,u as oe,ut as se,v as ce,w as le,x as ue,y as de,z as N}from"./club-ijJ4KD-rTHjh7_w5.js";import{renderManagementInventory as fe}from"./management-inventory-DpNFw4ZtduAjCFol.js";import{renderTobaccoOrder as pe}from"./management-tobacco-CR9NJJbojp9I5jvn.js";const me=`#management/interior/plan`;function he(e,t,n){let r=([e,t])=>`style="--x:${e/3.84}%;--y:${(t-113)/1.32}%"`;return`<div class="hall-diagram" data-diagram="${t}" aria-hidden="true"><i class="hall-diagram-counter"></i>
    <i class="hall-diagram-booth"></i>${d(e,t,n).slice(0,t===`tables`||n?3:2).map(e=>`<i class="hall-diagram-table" ${r(e)}></i>`).join(``)}
    ${t===`pass`?`<i class="hall-diagram-cart" ${r([o.x,o.y])}></i>`:``}</div>`}function ge(e,t){return`<dl class="hall-metrics">${e.map(([e,n])=>`<div><dt>${t(e)}</dt><dd>${t(n)}</dd></div>`).join(``)}</dl>`}function _e(e,t){if(!e.hallPlan)return``;let{layout:n,focus:r}=e.hallPlan.current;return`<a class="panel hall-plan-link" href="${me}">${j(`club`)}<span><strong>План зала</strong>
    <small>${t(A(n).title)} · ${t(g(r).title)}</small></span><span aria-hidden="true">›</span></a>`}function ve(e,t,{e:n,count:r,money:i}){let a=e.hallPlan;if(!a)return`<article class="panel management-card"><p>Расстановка и приоритеты команды откроются после аренды первого зала.</p>
    <a class="button secondary" href="#management/interior">К улучшениям</a></article>`;let{current:o,layouts:s,focuses:c}=a,{id:l,style:u}=e.premises.current,d=`data-location="${n(e.locations.activeId)}" data-premises="${n(l)}"`,f=(e,r,i,a)=>a?`<span class="hall-selected">Выбрано</span>`:`<button class="button secondary" type="button" data-action="management-hall-plan" data-setting="${e}" data-item="${r}" ${d}
      aria-label="Выбрать «${n(i)}»"${t?` disabled`:``}>Выбрать</button>`,p=e.staff.filter(({onDuty:e,roleId:t})=>e&&[`master`,`manager`,`host`,`waiter`].includes(t)),m=p.length>1&&p.some(({roleId:e})=>e===`master`||e===`manager`);return`<div class="hall-plan" data-hall-plan>
    ${t?`<p class="hall-plan-note">Закончи смену, чтобы изменить план.</p>`:``}
    ${t?``:P(o,d,a.movable,e.forecast?.capacity,u)}
    <section class="hall-plan-section" aria-labelledby="hall-set-layout">
      <header><h2 id="hall-set-layout">Расстановка</h2><p>Прогноз на сегодня при текущем меню.</p></header>
      ${s.map(({id:e,title:t,description:a,estimate:s,last:c})=>{let l=e===o.layout;return`<article class="panel hall-option" data-hall-layout="${e}" data-selected="${l}">
          <div class="hall-option-head">${he(u,e,l?o.positions:void 0)}<div><h3 tabindex="-1">${n(t)}</h3><p>${n(a)}</p></div></div>
          <div class="hall-option-stats">${ge([[`Мест`,r(s.capacity)],[`До подачи`,r(s.minutes)+` мин`],[`Прибыль`,i(s.profit)]],n)}
            ${f(`layout`,e,t,l)}</div>
          ${c?`<small>Смена №${r(c.number)} · ${r(c.guests)} гост. · ${i(c.profit)}</small>`:``}</article>`}).join(``)}
    </section>
    <section class="hall-plan-section" aria-labelledby="hall-set-focus">
      <header><h2 id="hall-set-focus">Работа команды</h2><p>Кто подхватит заказ при очереди.</p>
        ${m?``:`<small>Приоритеты работают, когда мастер или управляющий делит смену с другим сотрудником зала.</small>`}</header>
      ${c.map(({id:e,title:t,description:r,icon:i})=>`<article class="panel hall-focus" data-hall-focus="${e}" data-selected="${e===o.focus}">
        ${j(i)}<div><h3 tabindex="-1">${n(t)}</h3><p>${n(r)}</p></div>${f(`focus`,e,t,e===o.focus)}</article>`).join(``)}
    </section>
    <a class="button secondary" href="#room/business">Вернуться в клуб</a>
  </div>`}function ye(e,t,{e:n,count:r,money:i}){if(!e.hallPlan)return``;let{layout:a,focus:o}=e.hallPlan,s=e.orderRounds,c=e=>e==null?`—`:r(Math.round(e/100)/10)+` с`,l=(e,t)=>e===`layout`?A(t.layout)?.title:g(t.focus)?.title,u=e=>`${r(e.guests)} гост. · ${r(e.minutes)} мин · ${i(e.profit)}`;return`<section class="hall-shift-result" data-hall-plan-result aria-label="Работа зала">
    <header><div><h3>Работа зала</h3><p>${n(A(a).title)} · ${n(g(o).title)}</p></div>
      <a class="management-back" href="${me}">План зала ›</a></header>
    ${s?`${ge([[`Приём командой`,r(s.accepted)+` / `+r(s.tables)],[`Среднее ожидание`,c(s.meanMs)],[`Мастер принял`,r(s.master)]],n)}
      ${s.waited?`<p>Ждали дольше · ${r(s.waited)} стол.</p>`:``}`:``}
    ${t?.current.number===e.number?`<details class="management-breakdown hall-compare" data-hall-comparison="${t.type}">
      <summary>Сравнить две смены</summary><p>Тариф, цены и формат совпадают. ${t.type===`focus`?`Время до приёма заказа.`:`Время до подачи в минутах.`}</p>
      <dl>${[t.previous,t.current].map(e=>`<div>
        <dt>${n(l(t.type,e))} · №${r(e.number)}</dt>
        <dd>${n(t.type===`focus`?`Приём ${c(e.orderRounds.meanMs)} · мастер ${r(e.orderRounds.master)} из ${r(e.orderRounds.accepted)} · пропущено замен ${r(e.coalRounds?.missed??0)}`:u(e))}</dd></div>`).join(``)}</dl>
    </details>`:``}
  </section>`}function P({layout:e,positions:t},n,r,i,a){let o=r?`data-action="management-hall-plan" data-setting="positions"`:`data-preview-plan`,s=D(t,e,a)?null:t;return`<section class="panel hall-editor hall-plan-section" data-hall-editor aria-labelledby="hall-positions-title">
    <header><div class="hall-editor-title"><h2 id="hall-positions-title" tabindex="-1">Столики</h2>
      <button type="button" data-compare-draft hidden></button>
      <button type="button" data-variants aria-expanded="false" aria-controls="hall-variants">Варианты</button></div>
      <p data-editor-hint>${A(e).title} · Перетащи столик или нажми на него и укажи место.</p>
      <p data-recovery-hint hidden></p>
      <p data-variants-hint hidden>${A(e).title} · Варианты на этом устройстве. Просмотр не меняет зал.</p></header>
    <div class="hall-blueprint" data-map>
      <span class="hall-bar">Бар</span><span class="hall-booth">Диван · 1</span><span class="hall-aisle">↑</span>
      ${e===`pass`?`<span class="hall-cart" aria-label="Стойка подачи">≡</span>`:``}
      ${[2,3,4].map(e=>`<button class="hall-pair" type="button" aria-label="Столик ${e}"
        data-pair="${e}" data-reserve="${i<=(e-1)*2}">${e}</button>`).join(``)}
    </div>
    <div class="hall-move" role="group" aria-label="Сдвинуть выбранный столик">
      <strong data-selection></strong>${[[`←`,`влево`],[`↑`,`вверх`],[`↓`,`вниз`],[`→`,`вправо`]].map(([e,t],n)=>`<button type="button" data-nudge="${n}" aria-label="Сдвинуть ${t}">${e}</button>`).join(``)}
    </div>
    <p data-map-note role="status"></p>
    <div class="hall-map-actions">
      <button class="button secondary" type="button" data-reset>По умолчанию</button>
      <button class="button secondary" type="button" data-undo>Отменить</button>
      <button class="button primary" type="button" data-save ${o} ${n} data-layout="${e}"
        data-previous="${JSON.stringify(s)}" disabled>${r?`Сохранить расстановку`:`Сохранить на устройстве`}</button>
    </div>
    <div class="hall-variants" data-hall-recovery hidden>
      <div class="hall-variant-row">
        <button type="button" class="button secondary" data-discard-draft>Оставить план</button>
        <button type="button" class="button primary" data-restore-draft>В черновик</button>
      </div>
    </div>
    <div class="hall-variants" id="hall-variants" hidden>
      <div class="hall-variant-list" role="group" aria-label="Сравнить с черновиком" data-variant-list></div>
      <div class="hall-variant-row" data-variant-create>
        <input type="text" aria-label="Название варианта" autocomplete="off" maxlength="22" data-variant-name>
        <button type="button" class="button secondary" data-variant-add>Запомнить</button>
      </div>
      <div class="hall-variant-row" data-variant-actions hidden>
        <button type="button" class="button secondary" data-variant-remove>Удалить</button>
        <button type="button" class="button primary" data-variant-restore>В черновик</button>
      </div>
      <div class="hall-variant-row" data-variant-confirm hidden>
        <button type="button" class="button secondary" data-variant-cancel>Отмена</button>
        <button type="button" class="button secondary" data-variant-delete>Да, удалить</button>
      </div>
    </div>
    <small data-editor-hint>${r?`У каждого варианта зала свой план.`:`Предпросмотр только на этом устройстве. Сервер не получает координаты.`}
      В смене столики появляются по мере заполнения зала. Перестановка не меняет число мест и темп работы.</small>
  </section>`}const F={ArrowLeft:[-4,0],ArrowUp:[0,-4],ArrowDown:[0,4],ArrowRight:[4,0]},I=(e,t)=>e[0]===t[0]&&e[1]===t[1];function L(e,t,n,{draft:r,draw:i,restore:a,guard:o}){let s=t=>e.querySelector(t),c=s(`[data-variants]`),l=s(`#hall-variants`),u=s(`[data-variant-list]`),d=s(`[data-variant-name]`),f=s(`[data-variant-add]`),p=s(`[data-variant-restore]`),m=y(t.id,n),h=-1,g=()=>{l.hidden=!0,c.setAttribute(`aria-expanded`,`false`),c.textContent=m.error?`Варианты`:`Варианты · ${m.items.length}/3`,i()};function _(e=-1,{error:t=``,message:n=``,confirm:a=!1}={}){h=e;let o=m.items[h],c=(e,t)=>I(e,r()[t]),l=o?.points.flatMap((e,t)=>c(e,t)?[]:[t+2]),f=m.items.find(e=>e.points.every(c)),g=m.items.length===3;u.hidden=!m.items.length,Array.from(u.children).forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t-1===h))),d.placeholder=m.suggestedName??``,s(`[data-variant-create]`).hidden=!!(o||f||g||m.error),s(`[data-variant-actions]`).hidden=!o||a,s(`[data-variant-confirm]`).hidden=!a,p.disabled=!l?.length;let _=`Запомни черновик под своим названием.`;a?_=`Удалить «${o.name}» с устройства?`:o?_=l.length>1?`Сдвинуты столики `+l.join(`, `)+`.`:l.length?`Сдвинут столик `+l[0]+`.`:`Совпадает с черновиком.`:f?_=`Черновик совпадает с «${f.name}».`:g&&(_=`Чтобы освободить место, выбери и удали один вариант.`),i(m.error||t,n||_,o?.points)}function v(t){u.replaceChildren(),[`Черновик`,...m.items.map(e=>e.name)].forEach((t,n)=>{let r=e.ownerDocument.createElement(`button`);r.type=`button`,r.textContent=t,r.addEventListener(`click`,()=>_(n-1)),u.append(r)}),_(-1,{message:t})}c.addEventListener(`click`,()=>{if(!l.hidden)return g();m=y(t.id,n),l.hidden=!1,c.setAttribute(`aria-expanded`,`true`),c.textContent=`‹ К плану`,v()}),e.addEventListener(`keydown`,e=>{e.key!==`Escape`||l.hidden||(e.preventDefault(),g(),c.focus({preventScroll:!0}))}),f.addEventListener(`click`,()=>{let e=m.add(d.value,r());if(e)return _(-1,{error:e});d.value=``,v(`Копия сохранена на этом устройстве.`),u.lastElementChild.focus({preventScroll:!0})}),d.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.isComposing&&(e.preventDefault(),f.click())}),s(`[data-variant-remove]`).addEventListener(`click`,()=>{_(h,{confirm:!0}),s(`[data-variant-cancel]`).focus({preventScroll:!0})}),s(`[data-variant-cancel]`).addEventListener(`click`,()=>{_(h),s(`[data-variant-remove]`).focus({preventScroll:!0})}),s(`[data-variant-delete]`).addEventListener(`click`,()=>{let e=m.remove(h);if(e)return _(h,{error:e});v(`Копия удалена. Черновик не изменился.`),c.focus({preventScroll:!0})}),p.addEventListener(`click`,e=>{let t=m.items[h];t&&(o(e),g(),a(t.points,`«${t.name}» в черновике. Можно отменить.`),s(`#hall-positions-title`).focus({preventScroll:!0}))}),g()}function be(e,{player:t,management:n}){let r=e.querySelector(`[data-hall-editor]`);if(!r)return;let{current:i,movable:a}=n.hallPlan,{layout:o,positions:s}=i,c=e=>r.querySelector(e),l=c(`[data-map]`),u=c(`[data-map-note]`),f=c(`[data-save]`),p=c(`#hall-variants`),m=r.querySelectorAll(`[data-editor-hint], .hall-move, .hall-map-actions`),h=[...l.querySelectorAll(`[data-pair]`)],{style:g}=n.premises.current,_=d(g,o),v=(D(s,o,g)?x(t.id,n,o):s)??_,y=v,b=0,S,C=ie(t.id,n,v),w=C?.draft,T=!1,E=[],O;r.closest(`[data-hall-plan]`).addEventListener(`click`,e=>{if(O){if(!e.detail||e.timeStamp-O.timeStamp>=350||Math.hypot(e.clientX-O.x,e.clientY-O.y)>20||!e.target.closest(`[data-save], [data-action]`)){O=null;return}e.preventDefault(),e.stopPropagation(),c(`#hall-positions-title`).focus({preventScroll:!0})}},!0);let ee=e=>{O=e.detail&&{timeStamp:e.timeStamp,x:e.clientX,y:e.clientY}},k=(e=``,t=``,n=y)=>{let i=JSON.stringify(y)!==JSON.stringify(v),a=!p.hidden||!!w;w&&(n=T?v:w,c(`[data-compare-draft]`).textContent=T?`Показать черновик`:`Показать план`,t=T?`План клуба · отличия выделены`:`Твой черновик · отличия выделены`);let o=T?w:y;l.inert=a;for(let e of m)e.hidden=a;c(`[data-variants-hint]`).hidden=p.hidden,c(`[data-variants]`).disabled=!!S,h.forEach((e,t)=>{e.style.setProperty(`--x`,n[t][0]/3.84+`%`),e.style.setProperty(`--y`,(n[t][1]-126)/1.26+`%`),e.setAttribute(`aria-pressed`,String(!a&&t===b)),e.toggleAttribute(`data-moved`,a&&!I(n[t],o[t]))}),c(`[data-selection]`).textContent=`Столик `+(b+2),c(`[data-undo]`).disabled=!E.length||!!S,c(`[data-reset]`).disabled=JSON.stringify(y)===JSON.stringify(_)||!!S,f.disabled=a||!i||!!e||!!S,f.dataset.item=JSON.stringify(JSON.stringify(y)===JSON.stringify(_)?null:y),r.dataset.blocked=String(!!e);let s=e||t||(i?`Проход свободен. Сохрани изменения.`:`Зелёная полоса — проход от входа.`);u.textContent!==s&&(u.textContent=s)},A=(e,t=y,n=``)=>{let r=D(e,o,g);!r&&JSON.stringify(e)!==JSON.stringify(t)&&(C?.remember(e),E.push(t),E.length>40&&E.shift()),y=r?t:e,k(r,n)},te=e=>y.map((t,n)=>n===b?e:t),j=([e,t])=>A(te([y[b][0]+e,y[b][1]+t])),ne=e=>{let t=l.getBoundingClientRect();return[Math.round((e.clientX-t.left)*384/t.width),126+Math.round((e.clientY-t.top)*126/t.height)]};l.addEventListener(`pointerdown`,e=>{if(l.inert||S||!e.isPrimary||e.button!==0)return;let t=h.indexOf(e.target);t<0||(b=t,S={start:ne(e),before:y,id:e.pointerId},e.target.setPointerCapture(e.pointerId),k())}),l.addEventListener(`pointermove`,e=>{S?.id===e.pointerId&&(y=te(ne(e).map((e,t)=>S.before[b][t]+e-S.start[t])),k(D(y,o,g)))}),l.addEventListener(`pointerup`,e=>{if(S?.id!==e.pointerId)return;let{before:t}=S;S=null,A(y,t)}),l.addEventListener(`lostpointercapture`,e=>{S?.id===e.pointerId&&(y=S.before,S=null,k())}),l.addEventListener(`click`,e=>{if(l.inert||S)return;let t=h.indexOf(e.target);t<0?A(te(ne(e))):b!==t&&(b=t,k())}),l.addEventListener(`keydown`,e=>{let t=h.indexOf(e.target);l.inert||S||t<0||!Object.hasOwn(F,e.key)||(e.preventDefault(),b=t,j(F[e.key]))});for(let e of r.querySelectorAll(`[data-nudge]`))e.addEventListener(`click`,()=>{S||j(Object.values(F)[e.dataset.nudge])});if(c(`[data-undo]`).addEventListener(`click`,()=>{y=E.pop()??v,C?.remember(y),k()}),c(`[data-reset]`).addEventListener(`click`,()=>A(_)),C&&f.addEventListener(`click`,()=>C.remember(y,!0)),w){let e=c(`[data-compare-draft]`),t=c(`[data-recovery-hint]`);t.textContent=C.conflict?`План клуба изменился. Сравни его с черновиком.`:`Остался черновик. Продолжить расстановку?`;let n=n=>{e.hidden=!n,t.hidden=!n,c(`[data-hall-recovery]`).hidden=!n,c(`[data-variants]`).hidden=n};n(!0),e.addEventListener(`click`,()=>{w&&(T=!T,k())});function r(e,t){if(!w)return;ee(e);let r=w;w=null,T=!1,n(!1),t?A(r,v,`Черновик восстановлен. Проверь и сохрани.`):(C.remember(v),k(``,`Оставлен план клуба.`)),c(`#hall-positions-title`).focus({preventScroll:!0})}c(`[data-restore-draft]`).addEventListener(`click`,e=>r(e,!0)),c(`[data-discard-draft]`).addEventListener(`click`,e=>r(e,!1))}a||f.addEventListener(`click`,()=>{let e=se(t.id,n,o);try{if(!e)throw Error();f.dataset.item===`null`?localStorage.removeItem(e):localStorage.setItem(e,f.dataset.item)}catch{k(`Устройство не разрешило сохранить план.`);return}v=y,E.length=0,k(``,`Сохранено на этом устройстве.`)}),L(r,t,n,{draft:()=>y,draw:k,guard:ee,restore:(e,t)=>A(e,y,t)})}const R=[`tea-counter`,`order-board`,`wash-station`,`tables`,`repair`,`shelf`];function z(e,t,n){return`data-item="${n(t.id)}" data-location="${n(e.locations.activeId)}" data-premises="${n(e.premises.current.id)}"
    data-level="${t.level}" data-total="${t.cost}"`}function xe(e,t,{e:n,count:r,money:i,investment:a}){let o={tables:e=>e.estimate?r(e.estimate.capacity)+` мест после покупки`:``,repair:()=>`Больше комфорта и ниже расходы на зал`,shelf:e=>e.targetSlots?r(e.targetSlots)+` мест на полке`:``};return`<div class="hall-upgrades" aria-label="Карточки улучшений">
    ${e.upgrades.toSorted((e,t)=>R.indexOf(e.id)-R.indexOf(t.id)).map(s=>{let c=s.cost==null,l=s.nextBenefit||(c?s.benefit:o[s.id]?.(s))||s.description,u=c?``:i(s.cost);return`<article class="hall-upgrade-card" data-upgrade-card="${n(s.id)}" data-installed="${s.level>0}">
        <div class="hall-upgrade-plate"><span class="hall-upgrade-level"><span class="sr-only">Уровень</span><span aria-hidden="true">Ур.</span> ${r(s.level)}/${r(s.maxLevel)}</span></div>
        <h2 tabindex="-1">${n(s.name)}</h2>
        <p class="hall-upgrade-benefit">${n(l)}</p>
        ${s.nextAppearance?`<p class="hall-upgrade-look">${n(s.nextAppearance)}</p>`:``}
        <div class="hall-upgrade-actions">
          ${a(s.estimate,`Прогноз`)}
          ${c?`<a class="hall-upgrade-ready" href="#room/business/walk">Установлено</a>`:s.available&&!t?`<button type="button" class="button primary" data-action="management-upgrade"
              ${z(e,s,n)} aria-label="${n(s.name)} · до уровня ${r(s.level+1)} за ${n(u)}">
              ${s.level?`Ур. `+r(s.level+1)+` за`:`Купить`} ${n(u).replace(` ₽`,`\xA0₽`)}</button>`:`<p class="hall-upgrade-lock"><b>${n(u)}</b><small>${t?`После закрытия смены.`:n(s.reason)}</small></p>`}
        </div>
      </article>`}).join(``)}
  </div>`}const B={darkside:`дарксайд дарк сайд dark side`,musthave:`мастхэв мастхев маст хэв маст хев must have`,tangiers:`танжирс танжерс танж`,sebero:`себеро сиберо`,adalya:`адалия адалья`,fumari:`фумари`,chabacco:`чабакко чабако`,brusko:`бруско`,element:`элемент`,satyr:`сатир`,duft:`дуфт`,spectrum:`спектрум`,"original-virginia":`ориджинал вирджиния`,burn:`берн бёрн`,blackburn:`блэкберн блэкбёрн блэк берн`,"daily-hookah":`дейли хука`},V=e=>String(e??``).normalize(`NFKC`).toLocaleLowerCase(`ru`).replaceAll(`ё`,`е`).replace(/[\p{P}\p{S}]+/gu,` `).replace(/\s+/gu,` `).trim(),Se=e=>V([e.brandId,e.brand,...e.brandAliases??[],B[e.brandId],e.line,e.name,...e.previousNames??[],e.variantCode,e.searchNotes].filter(Boolean).join(` `)),Ce=new Intl.DateTimeFormat(`ru-RU`,{month:`long`,year:`numeric`,timeZone:`UTC`}),we=new Intl.DateTimeFormat(`ru-RU`,{month:`short`,day:`numeric`,timeZone:`UTC`}),H=new Intl.PluralRules(`ru-RU`),U={one:`аромат`,few:`аромата`,many:`ароматов`},W={season:`Сезонный микс`,drop:`Из подборки месяца`,brand:`Любимый аромат`,booking:`Заказ к брони`},G=e=>Ce.format(new Date(e+`-01T12:00:00Z`)).replace(/ г\.$/u,``);function K(t,n,r,i,a,o){return`<div data-flavor-picker><label for="${t}">${r}</label>
    ${i>32?`<input id="${t}-query" type="search" placeholder="Название, бренд или линейка" aria-label="Поиск · ${r}" aria-controls="${t}" autocomplete="off" data-picker-query>`:``}
    <select id="${t}" name="${n}" aria-describedby="${t}-lot" required><option value="">Выбрать аромат</option>
      ${a?.portions>0?`<option value="${o(a.id)}" selected>${o(e(a))}</option>`:``}
    </select>
    <small data-picker-lot id="${t}-lot"></small>
    ${i>32?`<small data-picker-status role="status"></small><button class="button secondary" type="button" data-picker-more hidden>Показать ещё</button>`:``}</div>`}function Te(e,t,n,r=32){let i=V(t).split(/\s+/u).filter(Boolean),a=i.length?e.filter(e=>i.every(t=>e.search.includes(t))):e,o=a.slice(0,r),s=n&&a.find(e=>e.id===n);return s&&!o.includes(s)&&(o[o.length-1]=s),{options:o,selected:s?.id??``,count:a.length}}function Ee(t,n,r,i){let a=t.querySelector(`select`),o=t.querySelector(`[data-picker-query]`),s=t.querySelector(`[data-picker-more]`),c=t.querySelector(`[data-picker-status]`),l=t.querySelector(`[data-picker-lot]`),u=r?.limit??32;o&&(o.value=r?.query??``);function d(){let e=a.value&&n.find(e=>e.id===a.value),t=e&&M(e.id)!==e.id;l.textContent=e&&(t||a.name!==`flavor`)?[t?`Прежняя партия`:``,e.line!==`Основная`&&e.line,e.variantCode,e.portions+` порц.`].filter(Boolean).join(` · `):``}a.addEventListener(`change`,d);function f(t){let r=Te(n,o?.value??``,t,u),l=r.options.map(t=>{let n=M(t.id)===t.id?``:` · прежняя партия`,r=a.name===`flavor`?` · `+t.portions+` порц.`:``;return new Option(e(t)+n+r,t.id)});a.replaceChildren(new Option(`Выбрать аромат`,``),...l),a.value=r.selected,d(),s&&(s.hidden=l.length>=r.count,c.textContent=r.count?s.hidden?o.value?`Найдено · `+r.count:``:`Показано `+l.length+` из `+r.count+`.`:`Ароматы не найдены.`),a.name===`flavor`&&i(a.form)}return f(r?.value??a.value),o?.addEventListener(`input`,()=>{u=32,f(a.value)}),o?.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.isComposing&&(e.preventDefault(),a.focus())}),s?.addEventListener(`click`,()=>{u+=32,f(a.value),s.hidden&&a.focus()}),()=>({value:a.value,query:o?.value??``,limit:u})}function De(e,t,n,r){let{flavors:i,locations:a}=t.management,o=t.player.id+`/`+a.activeId,s=i.signature?.recipe,c=JSON.stringify(s&&[s.price,...s.flavors.map(e=>e.id)]),l=n?.key===o?n:null,u;function d(){return u??=i.brands.flatMap(e=>e.flavors.filter(e=>e.portions>0).map(e=>({...e,search:Se(e)})))}function f(e,t,n,i=!1){if(!e)return()=>null;let a=[...e.querySelectorAll(`[data-flavor-picker]`)],o=a[0]?.querySelector(`select`).form,s=n?t:null,c,l=()=>{if(!e.open||!o||c)return;s?.to&&[...o.elements.to.options].some(e=>e.value===s.to)&&(o.elements.to.value=s.to),s?.price&&[...o.elements.price.options].some(e=>e.value===s.price)&&(o.elements.price.value=s.price);let t=i?d().filter(e=>!e.unavailableForMix):d();c=a.map((e,n)=>Ee(e,t,s?.fields?.[n],r));let n=o.elements.portions;n&&s?.portions&&!n.disabled&&Number(s.portions)<=Number(n.max)&&(n.value=s.portions);let l=s?.focus&&o.ownerDocument.getElementById(s.focus);l&&o.contains(l)&&(l.focus({preventScroll:!0}),l.type===`search`&&s.cursor!=null&&l.setSelectionRange(s.cursor,s.cursor))};return e.addEventListener(`toggle`,l),t?.open&&(e.open=!0),l(),()=>{if(!c)return{...s,open:e.open};let t=o.ownerDocument.activeElement;return{open:e.open,fields:c.map(e=>e()),to:o.elements.to?.value,price:o.elements.price?.value,portions:o.elements.portions?.value,focus:o.contains(t)?t.id:``,cursor:t.type===`search`?t.selectionStart:null}}}let p=f(e.querySelector(`[data-signature-panel]`),l?.signature,l?.recipeKey===c,!0),m=f(e.querySelector(`[data-stock-transfer-panel]`),l?.transfer,!0);return()=>({key:o,recipeKey:c,signature:p(),transfer:m()})}function Oe(t,{e:n,count:r}){let{transfer:i,lastTransfer:a}=t.flavors;return i?`<details class="panel management-card management-transfer" data-stock-transfer-panel>
    <summary>Передать аромат в другое заведение</summary>
    ${a?`<p data-stock-transfer-receipt tabindex="-1"><strong>${n(e(a))}</strong>
      · ${r(a.portions)} порц. ${a.direction===`out`?`отправлено в`:`получено из`} «${n(a.club)}».</p>`:``}
    ${t.liveClock||t.service||t.complaint?`<p>Ароматы можно отправить после закрытия текущей смены.</p>`:t.flavors.totalFlavors?`<form data-stock-transfer data-from="${n(t.locations.activeId)}">
          <label for="stock-transfer-to">Куда</label>
          <select id="stock-transfer-to" name="to" required><option value="">Выбрать заведение</option>
            ${i.recipients.map(({id:e,name:t})=>`<option value="${n(e)}">${n(t)}</option>`).join(``)}
          </select>
          ${K(`stock-transfer-flavor`,`flavor`,`Какой аромат`,t.flavors.totalFlavors,null,n)}
          <label for="stock-transfer-amount">Сколько порций</label>
          <input id="stock-transfer-amount" name="portions" type="number" inputmode="numeric" min="1" step="1" required disabled>
          <small data-stock-transfer-limit aria-live="polite"></small>
          <button class="button secondary" type="submit" disabled>Передать</button>
        </form>`:`<p>На этой полке пока нет ароматов для передачи.</p>`}
  </details>`:``}function ke(e,t,{e:n,count:r,money:i,jar:a}){if(!e)return``;let{progress:o,reward:s,today:c,nextFlavor:l,completedMonths:u}=e,d=o.filter(({day:e})=>e).length,f=d===o.length,p=(e,t)=>`<button type="button" class="button secondary" data-action="management-proof"
    data-item="tasting-${n(e)}">${n(t)}</button>`;return`<details class="panel management-card management-tasting" data-tasting-month="${n(t)}">
    <summary><span>Дегустация месяца</span><strong data-tasting-progress>${r(d)} / ${r(o.length)}</strong></summary>
    <p>${f?`Дегустация пройдена. В кассу добавлено ${i(s)}.`:`Подай по порции каждого аромата из подборки. В зачёт идёт один аромат в день. Премия за полный набор ${i(s)}.`}</p>
    ${!f&&c?`<p class="management-good">Аромат за сегодня уже в зачёте.</p>`:``}
    <ul aria-label="Подборка дегустации">${o.map(({id:e,brand:t,name:r,day:i,tone:o})=>`<li data-tasting-flavor="${n(e)}"${i?` data-tasted`:``}>
      ${a(o)}<div><strong>${n(t)}</strong><small>${n(r)}</small></div>
      ${i?`<time class="management-good" datetime="${n(i)}">${n(we.format(new Date(i)))}</time>`:e===l?`<span class="management-good" data-tasting-next>В плане</span>`:`<span>Ждёт заказа</span>`}</li>`).join(``)}</ul>
    ${f?p(t,`Сертификат выпуска`):``}
    ${u.length?`<details class="management-breakdown"><summary>Собранные выпуски</summary>
      <div class="management-tasting-history" data-tasting-history>${u.map(e=>p(e,G(e))).join(``)}</div></details>`:``}
  </details>`}function Ae(t,n,r,{e:i,count:a,money:o}){if(!t)return``;let{recipe:s,prices:c,seasonalPairs:l,suspended:u}=t,d=n.length,f=d>=2&&n.some(e=>M(e.id)!==M(n[0].id)),p=t.sameIngredient?`В рецепте две партии одного аромата. Выбери два разных аромата.`:`Аромат из прежнего рецепта недоступен. Выбери замену, чтобы вернуть микс в меню.`;return`<details class="panel management-card management-transfer management-signature" data-signature-panel>
    <summary>Микс заведения${s?` · в меню`:u?` · на паузе`:``}</summary>
    ${u?`<p class="management-unavailable">${p}</p>`:``}
    ${s?`<div class="management-signature-result" data-signature-mix tabindex="-1">
      <strong>${i(s.forecast.name)}</strong>
      <p>${i(s.strength)} · ${s.inSeason?`сезонное сочетание`:`сочетание вне сезона`} · доплата ${o(s.price)}.</p>
      <p data-signature-estimate>По прогнозу ${a(s.forecast.served)} из ${a(s.forecast.ordered)} заказов
        · доплаты ${o(s.forecast.revenue)}.</p>
      ${s.flavors.some(({portions:e})=>!e)?`<p class="management-unavailable">Один из ароматов закончился на полке.</p>`:``}
    </div>`:`<p>Смешай два аромата с полки и добавь свой микс в меню.</p>`}
    <p>На один заказ уходит по порции каждого аромата. Сезонные сочетания заказывают чаще.</p>
    <details class="management-fold"><summary>Книга миксов · рецепты сезона</summary>
      ${t.recipes.map(({name:t,price:n,ingredients:a})=>{let s=a.filter(({portions:e})=>!e);return`<article class="management-card"><strong>${i(t)}</strong>
          <small>${a.map(t=>i(e(t))).join(` + `)} · +${o(n)}</small>
          ${r?``:s.length?s.map(e=>`<a class="management-back" href="#management/supply/order/${i(e.id)}">Заказать · ${i(e.name)} ›</a>`).join(``):`<form data-signature-mix-form><input type="hidden" name="first" value="${i(a[0].id)}">
              <input type="hidden" name="second" value="${i(a[1].id)}"><input type="hidden" name="price" value="${n}">
              <button type="submit" class="button secondary">В меню</button></form>`}</article>`}).join(``)}</details>
    <p class="management-signature-season">Сейчас в сезон ${l.map(i).join(`, `)}.</p>
    ${r?`<p>Меню можно изменить после закрытия смены.</p>`:f||s||u?`<form data-signature-mix-form>
        ${f?K(`signature-first`,`first`,`Первый аромат`,d,s?.flavors[0],i)+K(`signature-second`,`second`,`Второй аромат`,d,s?.flavors[1],i)+`<label for="signature-price">Доплата к цене заказа</label>
          <select name="price" id="signature-price">${c.map(e=>`<option value="${e}"${e===s?.price?` selected`:``}>
            + ${o(e)}</option>`).join(``)}</select>
          <button type="submit" class="button primary">Сохранить микс</button>`:`<p>Для нового микса нужны два аромата в наличии.</p>`}
        ${s||u?`<button type="submit" class="button secondary" value="remove" formnovalidate>Убрать из меню</button>`:``}
      </form>`:`<p>Сначала пополни полку двумя разными ароматами.</p>`}
  </details>`}function je(t,{e:n,count:r,money:i,metrics:a,supplyTabs:o}){let s=t.flavors,c=t.upgrades.find(({id:e})=>e===`shelf`),{requests:u,exact:d,requested:f,assortment:m}=t.forecast.mix,h=u.filter(({count:e})=>e>0),g=new Map(s.brands.flatMap(({flavors:e})=>e.map(e=>[e.id,e]))),_=[...g.values()].filter(e=>e.portions>0&&e.unavailableForMix),v=t.liveClock||t.service||t.complaint,y=s.brands.filter(e=>e.inStock>0).toSorted((e,t)=>t.inStock-e.inStock).slice(0,8),b=(s.localFavorites??[]).map(e=>g.get(e)).filter(Boolean),x=(t,r)=>t.available?`<button type="button" class="button secondary"
    data-action="management-flavor-buy" data-item="${n(t.id)}" data-month="${n(s.month)}" data-total="${t.price}"
    aria-label="${n(`Купить «`+e(t)+`» за `+i(t.price))}">${n(r)}</button>`:``,S=(e,i)=>(s.transfer?.incoming?.[e]??[]).map(a=>{let o=Math.min(i,a.portions);return`<button type="button" class="button secondary" data-action="management-collect-stock" data-item="${n(e)}"
      data-from="${n(a.id)}" data-to="${n(t.locations.activeId)}" data-portions="${o}" data-day="${n(t.day)}">
      Забрать ${r(o)} порц. из «${n(a.name)}»</button>`}).join(``),C=t.booking,w=C?.flavor&&g.get(C.flavor.id),T=w&&!h.some(({id:e})=>e===`booking`),E=e=>`<i class="management-flavor-jar" data-tone="${n(e)}" aria-hidden="true"></i>`,D=(e,t=!1)=>{let a=h.some(({flavor:t})=>t===e.id);return`<article class="${t?`panel management-card management-drop`:`management-flavor-item`}" data-flavor-card="${n(e.id)}"
      tabindex="-1"${e.portions?` data-in-stock`:``}>
      <div class="management-flavor-name">${t?E(e.tone):``}<div>
        ${t||e.line||e.variantCode?`<small>`+n([t?p(e):e.line,e.variantCode].filter(Boolean).join(` · `))+`</small>`:``}
        <strong>${n(e.name)}</strong>
        <small>${n(l(e))}</small>
        <small>В игре · ${n(e.taste)} · ${n(e.strengthName)}${e.month&&e.month!==s.month?` · `+n(G(e.month)):``}</small>
      </div></div>
      <div class="management-flavor-item-footer"><span class="${e.portions?`management-good`:`management-unavailable`}">На полке ${r(e.portions)} порц.</span>
        ${a?`<span class="management-flavor-requested">Просили сегодня</span>`:``}</div>
      ${x(e,`+ `+r(e.pack)+` порц. за `+i(e.price))}
      ${!e.available&&e.reason?`<small>${n(e.reason)}</small>`:``}
    </article>`},O=({profiles:e,exact:t,count:a})=>t===a?``:e.map(e=>{let t=[...g.values()].filter(t=>t.profile===e&&!t.unavailableForMix),o=h.filter(({flavor:t,profiles:n})=>t&&n.includes(e)).reduce((e,t)=>e+t.exact,0),s=t.reduce((e,t)=>e+t.portions,0)-o,c=t.filter(({available:e})=>e).toSorted((e,t)=>e.price-t.price)[0];return`<div class="management-flavor-hint"><small>${n(t[0]?.taste??`Сезонный аромат`)} · ${r(s)} порц. для микса</small>
        ${s<a&&c?x(c,c.name+` · `+i(c.price)):``}</div>`}).join(``),ee=t=>{let a=g.get(t.flavor),o=`${r(t.exact)} из ${r(t.count)}`;return`<li class="management-flavor-request" data-mix-request="${n(t.id)}"
      data-ready="${t.exact===t.count}">
      <div class="management-title-row"><strong>${t.local?`Любимый аромат района`:W[t.id]}</strong><span>Попадания · ${o}</span></div>
      <p><q>${n(t.voice)}</q></p>
      <p class="management-request-target">${n(e({...a??{},...t}))}</p>
      <small>${n(t.strengthName)} по крепости</small>
      ${a&&t.exact<t.count?S(a.id,t.count-t.exact)+x(a,`+ `+r(a.pack)+` порц. за `+i(a.price)):``}
      ${t.id===`season`?O(t):``}
    </li>`};return`<section class="management-list" aria-label="Полка ароматов">${o}
    <article class="panel management-card management-shelf-overview">
      <div class="management-title-row"><h2 tabindex="-1" data-shelf-heading>Полка ароматов</h2><span>${n(s.season)}</span></div>
      ${a([`Бренды`,r(s.totalBrands)],[`Места на полке`,`${r(s.totalFlavors)} / ${r(s.capacity)}`],[`Порции`,r(s.totalPortions)])}
      <p class="management-shelf-income" data-shelf-income>
        <strong>Точные заказы по прогнозу · ${r(d)} из ${r(f)}</strong>
        ${m?.rate?`<span>За выбор ароматов · ${i(m.rate)} сверху за каждый точный заказ. Прогноз ${i(m.revenue)}.</span>`:`<span>Добавь разные ароматы, чтобы получать доплату за точные заказы.</span>`}
      </p>
      <ul class="management-stock-strip" aria-label="Бренды на полке">${y.map(({name:e,tone:t,inStock:i})=>`<li data-stocked="${i>0}">${E(t)}<strong>${n(e)}</strong>
          <small>${r(i)} ${U[H.select(i)]}</small></li>`).join(``)}</ul>
      <p>Покупку сразу списываем из кассы. На сезонный микс уходят две порции разных ароматов.</p>
      <a class="button secondary" href="#management/supply/order">${s.recommendation?`Закупка под гостей`:`Оформить заказ табака`}</a>
      ${_.length?`<details class="management-fold" data-unavailable-stock>
        <summary>Недоступные остатки · ${r(_.length)}</summary>
        <p>Эти ароматы занимают места на полке и не участвуют в миксах.${v?` Списание доступно после смены.`:``}</p>
        ${_.map(i=>`<details class="management-fold">
          <summary>${n(e(i))} · ${r(i.portions)} порц.</summary>
          <p>${n(i.reason)}</p>
          ${v?``:`<p>Списать весь остаток и освободить одно место? Порции и деньги вернуть нельзя.</p>
          <button type="button" class="button secondary" data-action="management-flavor-discard"
            data-location="${n(t.locations.activeId)}" data-item="${n(i.id)}" data-portions="${i.portions}">
            Списать ${r(i.portions)} порц. без возврата</button>`}
        </details>`).join(``)}
      </details>`:``}
      ${b.length?`<details class="management-fold" data-district-favorites>
        <summary>Что чаще заказывают в этом районе</summary><ul class="management-forecast-mixes">
          ${b.map(t=>`<li data-district-flavor="${n(t.id)}"><div><strong>${n(e(t))}</strong>
            <small>На полке ${r(t.portions)} порц.</small></div>${x(t,`+ `+r(t.pack)+` порц. за `+i(t.price))}</li>`).join(``)}
        </ul></details>`:``}
      ${c&&(c.targetSlots||c.appearance)?`<details class="management-fold" data-shelf-expansion${s.totalFlavors>=s.capacity-2?` open`:``}>
        <summary>${c.targetSlots?`Расширить полку`:`Установленный стеллаж`}</summary>
        <div class="management-card">${c.appearance?`<p>${n(c.appearance)}</p>`:``}
          ${c.targetSlots?`<p>Мест для ароматов ${r(s.capacity)} → ${r(c.targetSlots)}.</p>
            ${c.available?`<button type="button" class="button secondary" data-action="management-upgrade"
              ${z(t,c,n)}>Расширить за ${i(c.cost)}</button>`:`<p>На расширение нужно ${i(c.cost)}.</p>`}`:``}
          ${c.appearance?`<a class="management-back" href="#room/business/walk">Посмотреть в зале ›</a>`:``}
        </div></details>`:``}
    </article>
    ${Ae(s.signature,[...g.values()].filter(e=>e.portions>0&&!e.unavailableForMix),v,{e:n,count:r,money:i})}
    ${Oe(t,{e:n,count:r})}
    ${T?`<article class="panel management-card" data-booking-flavor-shelf>
      <h2 tabindex="-1">Заказ к брони ${C.today?`на сегодня`:`на завтра`}</h2>
      <p>${n(C.name)} просит «${n(e(w))}».</p>
      ${C.flavor.held?`<p class="management-good">Порция отложена для стола.</p>`:w.portions?`<p>На полке ${r(w.portions)} порц.</p>`:S(w.id,1)+(x(w,`+ `+r(w.pack)+` порц. за `+i(w.price))||`<p>${n(w.reason)}</p>`)}
    </article>`:``}
    <section class="panel management-card management-flavor-requests" aria-labelledby="management-flavor-requests">
      <h2 id="management-flavor-requests" tabindex="-1">Гости просят на эту смену</h2>
      ${h.length?`<ul>${h.map(ee).join(``)}</ul>`:`<p>На этот вечер нет запросов.</p>`}
    </section>
    <div class="management-section-heading"><h2>Подборка месяца</h2><p>${n(G(s.month))}</p></div>
    ${ke(s.tasting,s.month,{e:n,count:r,money:i,jar:E})}
    ${s.drops.map(e=>D(e,!0)).join(``)}
    ${y.length?`<div class="management-section-heading"><h2>Ароматы на полке</h2>
      <a class="management-back" href="#management/supply/order/stocked">Найти на полке · ${r(s.totalFlavors)} ›</a></div>`:``}
    ${y.map(({id:e,name:t,tone:i,flavors:a,inStock:o})=>`<details class="panel management-card management-flavor-brand"
      data-flavor-brand="${n(e)}">
      <summary>${E(i)}<strong>${n(t)}</strong><small>${r(o)} на полке</small></summary>
      <div class="management-flavor-grid">
        ${a.filter(({portions:e})=>e>0).toSorted((e,t)=>t.portions-e.portions).slice(0,8).map(e=>D(e)).join(``)}
      </div><a class="management-back" href="#management/supply/order">Поиск по всему каталогу ›</a>
    </details>`).join(``)}
  </section>`}function Me(e,{count:t,money:n}){return e?`<aside class="panel management-card management-table-repair" data-table-repair>
    <h2>Столик повреждён</h2>
    <p>Закрыто ${t(e.seats)} места. После ремонта они вернутся в прогноз.</p>
    ${e.available?`<button type="button" class="button primary" data-action="management-fix-table"
      data-total="${e.price}">Починить за ${n(e.price)}</button>`:`<p class="management-unavailable">Для ремонта нужно ${n(e.price)}.</p>`}
  </aside>`:``}function Ne(e,{e:t,count:n,money:r,signedMoney:i,metrics:a,supplyTabs:o}){let{current:s,coal:c,stoves:l,coals:u,damage:d,spare:f,risks:p}=e.station,{serving:m}=e.forecast,h=e=>a([`Подача`,n(e.minutes)+` мин`],[`С опозданием`,n(e.late)],[`Довольны`,n(e.liked),`good`],[`Прибыль`,i(e.profit),e.profit>=0?`good`:`bad`]),g=(e,n)=>e.installed?`<p class="management-good">Установлена</p>`:e.available?`<button type="button" class="button primary" data-action="management-stove" data-item="${t(e.id)}"
      data-total="${e.price}">Установить за ${r(e.price)}</button>`:e.price<s.price?`<p class="management-unavailable">Заменена</p>`:`<p class="management-unavailable">${r(e.price)} · ${t(e.reason??n)}</p>`;return`<section class="management-list" aria-label="Печь и уголь">${o}
    <article class="panel management-card management-station-overview">
      <h2>Печь и уголь</h2>
      <p>${t(s.name)} · ${t(c.name)}</p>
      ${a([`Средняя подача`,n(m.minutes)+` мин`],[`Заказов с опозданием`,n(m.late)])}
    </article>
    <h2 class="management-section-heading">Печи</h2>
    ${l.map(e=>`<article class="panel management-card management-stove" data-stove-card="${t(e.id)}"
      tabindex="-1"${e.installed?` data-current`:``}>
      <div class="management-title-row"><h3>${t(e.name)}</h3><span>Заказов за раз · ${n(e.batch)}</span></div>
      ${h(e.estimate)}
      ${g(e,`Следующая ступень`)}
    </article>`).join(``)}
    <h2 class="management-section-heading">Уголь на смену</h2>
    ${u.map(e=>`<article class="panel management-card management-coal" data-coal-card="${t(e.id)}"${e.id===c.id?` data-current`:``}>
      <div class="management-title-row"><h3>${t(e.name)}</h3><span class="management-staff-grade" role="img"
        aria-label="Качество ${e.stars} из 5">${`★`.repeat(e.stars)}${`☆`.repeat(5-e.stars)}</span></div>
      <p>${t(e.note)} ${e.extraCost?i(e.extraCost)+` за заказ.`:`По цене поставки.`}</p>
      ${h(e.estimate)}
      <button type="button" class="button secondary" aria-pressed="${e.id===c.id}" aria-disabled="${e.id===c.id}"
        data-action="management-coal" data-item="${t(e.id)}">${e.id===c.id?`Уголь выбран`:`Выбрать уголь`}</button>
    </article>`).join(``)}
    <article class="panel management-card management-station-spares">
      <h2>Запасная колба</h2>
      <p>При поломке команда поставит запасную колбу. После замены запас можно пополнить.</p>
      <p class="management-good" data-spare-stock>В шкафу · ${n(f.quantity)} / ${n(f.limit)}</p>
      ${f.available?`<button type="button" class="button secondary" data-action="management-spare-flask"
          data-total="${f.price}">Купить за ${r(f.price)}</button>`:`<p class="management-unavailable">${f.quantity>=f.limit?`Шкаф заполнен.`:`Нужно `+r(f.price)+`.`}</p>`}
      ${e.shifts>=3?`<details class="management-investment"><summary>Риск поломки колбы и столика</summary>
        <div class="management-investment-body">${a([`Колба у мастера`,n(p.master)+`%`],[`Колба у гостя`,n(p.guest)+`%`],[`Повреждение столика`,n(p.tipped)+`%`])}</div>
      </details>`:``}
    </article>
    ${Me(d,{count:n,money:r})}
  </section>`}const Pe=e=>Math.max(-2,Math.min(3,e)),Fe=e=>!!(e.liveClock||e.service||e.complaint),Ie=[`kept`,`broken`,`absence`,`cover`,`unknown`],Le=e=>e.outcome===`kept`?e.choice===`pair`?2:1:e.outcome===`broken`?-1:0,Re=e=>Pe(e.trust+Le(e))-e.trust,q=e=>e.staff.filter(e=>e.hired),J=(e,t)=>q(e).filter(e=>e.name===t).length===1,ze=[`mila`,`artem`,`nika`,`dana`,`timur`,`vera`];function Be(e,t,n){let{memberIds:r,members:i}=t?.staffing??{};return n?Array.isArray(r)?r.includes(n.id):Array.isArray(i)?i.includes(n.name)?ze.includes(n.id)&&J(e,n.name)?!0:null:!1:null:null}function Ve(e,t,n){return t.id===`absence`&&(t.employeeId?t.employeeId===n.id:t.staff===n.name&&J(e,n.name))}function He(e,t,n){if(n.outcome||n.shift>e.shifts)return n;let r=e.lastShift?.number===n.shift?e.lastShift:e.journal?.find(e=>e.number===n.shift),i=n.choice===`pair`?q(e).find(e=>e.id===n.partner):null,a=r?.staffing?.events??[],o=Be(e,r,t),s=n.choice===`pair`?Be(e,r,i):!0,c;return c=a.some(n=>Ve(e,n,t)||i&&Ve(e,n,i))?`absence`:o===null||s===null?`unknown`:n.choice===`rest`&&o&&a.some(n=>n.id===`absence`&&n.replacement===t.name&&J(e,t.name))?`cover`:(n.choice===`rest`?!o:o&&s)?`kept`:`broken`,{...n,outcome:c}}const Ue={mila:[`Я помню, кто любит окно, а кому мешает свет. Доверишь мне сегодня список гостей?`,`Хочу встречать постоянных гостей без списка. Давай попробуем, а после закроемся и сравним записи?`],artem:[`Три заказа одновременно — и всё в голове. Можно сегодня разложить карточки вдоль стойки по порядку?`,`У меня появилась система меток для заказов. Покажу её остальным, если выйду сегодня.`],nika:[`Я замечаю, когда за столом ищут глазами официанта. Хочу сама вести дальний ряд. Как решим?`,`Договоримся о знаке рукой? Если столик ждёт, сразу подхвачу заказ.`],dana:[`Если две брони придут разом, я разведу их по времени. Кто у дверей сегодня?`,`Попробую заранее разбить очередь на небольшие компании. Хочешь проверить вместе?`],timur:[`Люблю, когда есть время поговорить с гостем о любимых ароматах. Где я сегодня?`,`Есть идея для постоянных гостей. Дай мне время на разговор до первого заказа.`],vera:[`Я обхожу полный зал по кругу. Так ни один стол не останется без внимания. Выхожу?`,`Хочу научить кого-нибудь из команды моему маршруту. Сегодня получится?`]},We={host:`Кто сегодня встречает гостей у входа?`,master:`Сегодня доверишь мне заказы у стойки?`,waiter:`Кто сегодня возьмёт дальние столики?`,manager:`Нужен кто-то, кто спокойно разберёт сложные вопросы в зале. Возьмусь?`,cook:`Хочу сверить очередь на кухне с залом. Работаю сегодня?`};function Ge(e){let t=e.character??{};return t.mood===`aggressive`?`Я говорю прямо. Если перегну палку, дай знак.`:t.effort===`lazy`?`Я лучше работаю, когда могу спокойно закончить одно дело за раз.`:t.mood===`friendly`?`Хочу, чтобы у людей осталось тёплое воспоминание о нас.`:`Хочу заранее знать, на что рассчитывать.`}function Ke(e,t,n){let r=e.lastShift,i=r?.staffing?.events??[],a=J(e,t.name),o=Be(e,r,t),s=`После смены №`+r?.number,c=i.find(e=>e.employeeId?e.employeeId===t.id:a&&e.staff===t.name);if(c?.id===`absence`)return[s,`У меня сорвался выход. Могу вернуть доверие делом или пока остаться в резерве. Как решим?`];if(o&&a&&i.some(e=>e.id===`absence`&&e.replacement===t.name))return[s,`В прошлый раз пришлось выйти на подмену. Давай теперь заранее договоримся про мой график.`];if(o&&c?.id===`conflict`)return[s,`Из-за моего резкого ответа спор услышал весь зал. Дашь мне шанс всё исправить?`];if(o&&c?.id===`shortage`)return[s,`Касса не сошлась. Хочу ещё раз пройтись по чекам вместе. Рассчитываешь на меня сегодня?`];if(r?.training?.staff===t.id)return[s,`Курс позади. Давай проверим на смене, чему удалось научиться?`];if(o&&r.floorDecisions?.some(e=>e.staff?.id===t.id&&e.coached))return[s,`Спасибо за подсказку в зале. Можно на этот раз попробовать самостоятельно?`];if(o&&a&&r.adaptedStaff?.includes(t.name))return[s,`Теперь я здесь как дома. Хочу помочь кому-нибудь из новичков. Договоримся о смене?`];if(n<0)return[`Вернуть доверие`,`Мне важно, чтобы слова совпадали с графиком. Скажи честно, что будет сегодня?`];if(n===1)return[`Первое доверие`,`Ты держишь слово. `+(We[t.roleId]??`Какие планы на вечер?`)];let l=ze.includes(t.id)?Ue[t.id][Number(n>=2)]:(n>=2?`С тобой можно говорить открыто. `:Ge(t)+` `)+(We[t.roleId]??`Какие планы на вечер?`);return[n>=2?`По душам`:t.onDuty?`Перед открытием`:`Из резерва`,l]}function qe(e){if(!e||e.length>512)return null;try{let t=JSON.parse(e);if(!Number.isSafeInteger(t.shift)||t.shift<1||!Number.isInteger(t.trust)||t.trust!==Pe(t.trust)||![`work`,`rest`,`pair`].includes(t.choice)||t.choice===`pair`&&(typeof t.partner!=`string`||!t.partner||t.partner.length>120)||t.outcome!==void 0&&!Ie.includes(t.outcome))return null;let n=t.previous,r=n&&n.shift===t.shift-1&&n.shift>0&&Ie.includes(n.outcome)&&Number.isInteger(n.trust)&&n.trust===Pe(n.trust)&&[`work`,`rest`,`pair`].includes(n.choice)?{shift:n.shift,choice:n.choice,trust:n.trust,outcome:n.outcome}:null;return{shift:t.shift,trust:t.trust,choice:t.choice,...r?{previous:r}:{},...t.choice===`pair`?{partner:t.partner}:{},...t.outcome?{outcome:t.outcome}:{}}}catch{return null}}function Je(e,t,n,r=()=>localStorage){let i=t.locations?.activeId;if(!e||!i||!n.hired||!n.id||!Number.isSafeInteger(t.shifts))return null;let a=`night:staff:1:`+JSON.stringify([e,i,n.id]),o,s,c=``;try{o=r().getItem(a);let e=qe(o);if(o!==null&&!e&&(c=`Прошлый разговор не удалось прочитать. Можно договориться заново.`),e&&(s=He(t,n,e),s!==e&&r().getItem(a)===o)){let e=JSON.stringify(s);r().setItem(a,e),o=e}}catch{c=`Память устройства недоступна. Договорённость не сохранится.`}let l=s?Re(s):0,u=(s?.trust??0)+l,d=!!(s&&!s.outcome),f=d?q(t).find(e=>e.id===s.partner):q(t).filter(e=>e.roleId!==n.roleId).sort((e,t)=>Number(t.onDuty)-Number(e.onDuty))[0],p=d||Fe(t)?[]:[`work`,`rest`,...u>0&&f?[`pair`]:[]];function m(e){if(!p.includes(e)||Fe(t))return`Разговор уже закончился.`;let n={shift:t.shifts+1,choice:e,trust:u,...e===`pair`?{partner:f.id}:{}};if(s?.outcome&&s.shift===t.shifts){let{shift:e,choice:t,trust:r,outcome:i}=s;n.previous={shift:e,choice:t,trust:r,outcome:i}}try{return r().getItem(a)===o?(r().setItem(a,JSON.stringify(n)),``):`Ответ уже изменился в другой вкладке.`}catch{return`Устройство не сохранило ответ. Проверь доступ к памяти.`}}return{key:a,person:n,record:s,partner:f,pending:d,choices:p,choose:m,trust:u,delta:l,error:c,scene:Ke(t,n,u)}}const Y={kept:`Слово сдержано`,broken:`Планы разошлись`,absence:`Срыв выхода`,cover:`Экстренная подмена`,unknown:`Недостаточно данных`},Ye={work:`Выход в смену`,rest:`Резерв`,pair:`Работа в паре`},Xe={work:`Тогда готовлюсь к открытию. Проверь, что я в списке.`,rest:`Хорошо, останусь на связи на случай подмены.`,pair:`Договорились. Перед открытием распределим работу.`},X=e=>e>0?`+`+e:e===0?`0`:`−`+Math.abs(e),Ze=e=>[`Сомнение`,`Осторожность`,`Знакомство`,`Симпатия`,`Доверие`,`Взаимопонимание`][e+2],Qe=e=>!!(e.liveClock||e.service||e.complaint);function $e({record:e,delta:t}){let n=Y[e.outcome],r={absence:`Выход сорвался, доверие прежнее.`,cover:`Пришлось заменить коллегу. На доверии это не сказалось.`,unknown:`В журнале нет точного состава. Доверие прежнее.`,broken:`«Мы ведь договаривались иначе. Хочу знать, что могу на тебя рассчитывать».`,kept:e.choice===`pair`?`«Спасибо, мы вышли вместе. Теперь у нас свой ритм».`:e.choice===`rest`?`«Спасибо за передышку. Я это запомню».`:`«Спасибо за место в команде. На тебя можно положиться».`}[e.outcome];return`<aside data-talk-outcome="${e.outcome}">
    <strong>Смена №${e.shift} · ${n}</strong>
    <p>${Ye[e.choice]}. ${r}</p>${t?`<b>Доверие ${X(t)}</b>`:``}
  </aside>`}function et(e,t){return`<button type="button" class="button secondary" data-talk-roster="${t(e.id)}">График · ${t(e.name)}</button>`}function tt(e,{person:t,partner:n,record:r},i){let a=r.choice===`pair`,o=r.choice===`rest`?!t.onDuty:t.onDuty&&(!a||n?.onDuty),s=[t,...a&&n?[n]:[]],c=s.map(e=>i(e.name)+(e.onDuty?` в смене`:` в резерве`)).join(`, `);return`<p class="staff-talk-quote">«${Xe[r.choice]}»</p>
    <strong>Смена №${r.shift} · ${Ye[r.choice]}${a&&n?` · `+i(n.name):``}</strong>
    ${Qe(e)?`<p>Зал открыт. Подведём итог после закрытия.</p>`:a&&!n?`<p>Напарника больше нет в этом клубе. Доверие не изменится.</p>`:`<p data-talk-ready="${!!o}">${o?`План совпадает`:`Проверь график`}. ${c}.</p>
          <div class="staff-talk-actions">${s.map(e=>et(e,i)).join(``)}</div>
          <small>Доверие изменится по итогам смены. Срыв выхода и экстренная подмена без штрафа.</small>`}`}function nt(e,t,n){let{person:r,trust:i,scene:a,choices:o,record:s,partner:c}=t,l={work:[`Рассчитываю на тебя`,`Выйти на смену`],rest:[`Сегодня оставлю в резерве`,`Пропустить смену`],pair:[`Ставлю вас в пару`,`Выйти вместе · `+n(c?.name??``)]},u=e=>Math.min(3-i,e===`pair`?2:1);return`<div class="staff-talk-person" tabindex="-1" data-talk-focus>
      ${T(r,e.uniform?.current?.id)}
      <div><strong>${n(r.name)}</strong><small>${n(r.role)} · ${r.onDuty?`В смене`:`В резерве`}</small>
        <span data-talk-trust="${i}">${Ze(i)} · доверие ${X(i)}</span></div>
    </div>
    ${t.pending?tt(e,t,n):`${s?$e(t):``}
      ${Qe(e)?`<p>Поговорите о следующем вечере после закрытия смены.</p>`:`
        <p class="staff-talk-quote"><small>${n(a[0])}</small>«${n(a[1])}»</p>
        <strong>Что пообещаешь на смену №${e.shifts+1}?</strong>
        <small>График меняешь сам в карточках сотрудников. За нарушенное обещание доверие снижается на 1, минимум −2.</small>
        <div class="staff-talk-choices">${o.map(e=>`<button type="button" data-talk-choice="${e}">
          <strong>${l[e][0]}</strong><small>${l[e][1]}</small>
          <b>${u(e)?`+`+u(e):`макс.`}</b></button>`).join(``)}</div>
        ${i<=0?`<small>При доверии +1 можно пообещать смену в паре с коллегой другой профессии.</small>`:c?``:`<small>Для работы в паре нужен ещё один сотрудник другой профессии.</small>`}
      `}`}`}function rt(e,t,n){let r=t.flatMap(({person:t,record:n})=>{let r=n?.outcome?n:n?.previous;return r&&r.shift===e.lastShift?.number?[{person:t,record:r,delta:Re(r)}]:[]});return r.length?`<aside class="staff-talk-report"><strong>Обещания команде</strong>
    ${r.map(e=>`<p>${n(e.person.name)} · ${Y[e.record.outcome]} · ${e.delta?`доверие `+X(e.delta):`без изменений`}</p>`).join(``)}
    <small>Записи на этом устройстве</small><a class="management-back" href="#management/team">Поговорить с командой ›</a>
  </aside>`:``}let Z;function it(e,t,n,r){let a=e.querySelector(`[data-staff-talks], [data-staff-promises-report]`);if(!a||!t||!n.locations?.activeId)return;let o=n.staff.filter(e=>e.hired);if(!o.length)return;let s=()=>o.map(e=>Je(t,n,e)).filter(Boolean),c=s();if(!c.length)return;if(a.hasAttribute(`data-staff-promises-report`)){a.innerHTML=rt(n,c,r),a.hidden=!a.innerHTML;return}let l=JSON.stringify([t,n.locations.activeId]),u=c.find(e=>l===Z?.scope&&e.person.id===Z.id)??c.find(e=>e.pending)??c.find(e=>e.record?.shift===n.shifts)??c[0];a.innerHTML=`<details class="staff-talk"><summary>${Qe(n)?`Разговоры команды`:`Поговорить с командой`}<span data-talk-summary></span></summary>
    <div class="staff-talk-book">
      ${c.length>1?`<select aria-label="С кем поговорить" data-talk-select>
        ${c.map(e=>`<option value="${r(e.person.id)}"${e===u?` selected`:``}>${r(e.person.name)} · ${r(e.person.role)}</option>`).join(``)}
      </select>`:``}
      <small>Разговоры и доверие хранятся на этом устройстве отдельно для каждого профиля и клуба. На кассу и показатели смены они не влияют.</small>
      <p role="status" hidden></p>
      <div class="staff-talk-page"></div>
    </div></details>`;let d=a.querySelector(`.staff-talk-page`),f=a.querySelector(`[data-talk-summary]`),p=a.querySelector(`[role="status"]`);function m(e){let{person:t,record:a,pending:o,scene:s,error:c}=u;f.textContent=t.name+` · `+(o?`Смена №`+a.shift+` · `+Ye[a.choice]:a?Y[a.outcome]:s[0]),p.textContent=e||c||``,p.hidden=!p.textContent,d.innerHTML=nt(n,u,r),i(d)}function h(e){if(!e.target.matches(`[data-talk-select]`))return;let t=s().find(t=>t.person.id===e.target.value);t&&(u=t,Z={scope:l,id:u.person.id},m())}let g;function _(e){!g||e.detail===0||e.timeStamp<g.time||e.timeStamp-g.time>=350||Math.hypot(e.clientX-g.x,e.clientY-g.y)>24||(e.preventDefault(),e.stopPropagation())}function v(r){let i=r.target.closest(`button`);if(!i||!a.contains(i))return;if(i.hasAttribute(`data-talk-roster`)){let t=[...e.querySelectorAll(`[data-roster-card]`)].find(e=>e.dataset.staffCard===i.dataset.talkRoster);if(!t)return;let n=t.closest(`details`);n&&(n.open=!0),t.focus({preventScroll:!0}),t.scrollIntoView({block:`center`,behavior:`instant`});return}if(!i.hasAttribute(`data-talk-choice`))return;g=r.detail?{time:r.timeStamp,x:r.clientX,y:r.clientY}:null;let o=u.choose(i.dataset.talkChoice);u=Je(t,n,u.person),Z={scope:l,id:u.person.id},m(o);let s=d.querySelector(`[data-talk-focus]`);s.focus({preventScroll:!0}),s.scrollIntoView({block:`nearest`,behavior:`instant`})}return m(),e.addEventListener(`click`,_,!0),a.addEventListener(`change`,h),a.addEventListener(`click`,v),()=>{e.removeEventListener(`click`,_,!0),a.removeEventListener(`change`,h),a.removeEventListener(`click`,v)}}function at(e,{count:t,money:n}){let{averageProfit:r,occupancy:i}=e;return r==null?``:`<p class="market-performance">${r<0?`Убыток`:`Прибыль`} за смену <strong class="${r<0?`management-bad`:r>0?`management-good`:``}">${n(Math.abs(r))}</strong>${i==null?``:` · Занято ${t(i)}% мест`}</p>`}function ot(e,{e:t,count:n,money:r},i){let{valuation:a,assets:o,price:s,cash:c,fund:l}=e,{percent:u,base:d,basePercent:f,shifts:p,satisfaction:m,factors:h}=a;return`<details class="market-valuation"><summary>Как сложилась цена</summary>
    <dl class="market-breakdown"><div><dt>База · 65% стоимости замены активов</dt><dd>${r(d)}</dd></div>
      <div><dt>Ставка до поправок</dt><dd>${n(f)}%</dd></div>
      ${h.map(({label:e,delta:r})=>`<div><dt>${t(e)}</dt><dd class="${r>0?`management-good`:r<0?`management-bad`:``}">${r<0?`−`:r>0?`+`:``}${n(Math.abs(r))} п. п.</dd></div>`).join(``)}
      <div><dt>Оценка · ${n(u)}% базы</dt><dd>${r(s)}</dd></div>
      <div><dt>${i?`Остаток кассы`:`Касса приобретаемого клуба`}</dt><dd>${r(c)}</dd></div>
      ${l?`<div><dt>Накоплено в фонде</dt><dd>${r(l)}</dd></div>`:``}</dl>
    ${p?`<p>Смен в оценке · ${n(p)}${m==null?``:` · Довольны ${n(m)}% гостей`}.</p>`:`<p>У клуба ещё нет смен для оценки результатов.</p>`}
    ${a.history?.length?`<details class="market-evenings"><summary>Смены, вошедшие в оценку</summary>
      <ul>${a.history.map(e=>`<li><span><time datetime="${t(e.day)}">${t(e.day.split(`-`).reverse().join(`.`))}</time> · ${e.source===`seller`?`До покупки`:`Твоя смена`}</span>
        <strong class="${e.profit<0?`management-bad`:e.profit>0?`management-good`:``}">${r(e.profit)}</strong></li>`).join(``)}</ul></details>`:``}
    ${o.length?`<p><strong>В составе клуба</strong> · ${o.map(t).join(` · `)}</p>`:``}
  </details>`}const st=(e,t,{price:n,total:r},i)=>`data-day="${i(e)}" data-location="${i(t)}" data-price="${n}" data-total="${r}"`;function ct(e,{e:t,count:n,money:r,picture:i,certificateTitle:a,date:o}){let s=e.locations.market;if(!s)return``;let{day:c,location:l,offers:u,sale:d,last:f}=s,p=f?.kind===`sell`&&f.venue===f.recipient;return`<details class="panel management-card venue-market" data-venue-market>
    <summary>Купить или продать заведение</summary>
    ${f?`<aside class="market-receipt" data-market-receipt="${t(f.kind)}" tabindex="-1">
    <strong>${f.kind===`buy`?`Куплено`:`Продано`} · ${t(f.name)}</strong>
    <p>${f.kind===`buy`?`Оплачено ${r(f.total)}.`:p?`В кассе гаража после сделки · ${r(f.total)}.`:`В кассу «${t(f.recipientName)}» поступило ${r(f.total)}.`}</p>
  </aside>`:``}<section aria-labelledby="market-buy-heading"><h3 id="market-buy-heading">Готовые заведения</h3>
      <p>Покупка из кассы «${t(e.locations.activeName)}». Доступно ${r(e.balance)}.</p>
      ${u.length?u.map(e=>`<article class="market-listing" data-market-offer="${t(e.id)}">
        <div class="market-listing-title">${e.style?`<div class="market-thumb" aria-hidden="true">${i(e.style)}</div>`:``}
          <div><h4>${t(e.name)}</h4><small>${t(e.district)}</small></div></div>
        <p class="market-asking"><span>К оплате</span><strong>${r(e.total)}</strong></p>
        ${at(e.valuation,{count:n,money:r})}
        ${ot(e,{e:t,count:n,money:r},!1)}
        ${e.available?`<button type="button" class="button secondary" data-action="management-market-buy" data-item="${t(e.id)}" ${st(c,l,e,t)} aria-label="Купить «${t(e.name)}» за ${r(e.total)}">Купить</button>`:`<p class="market-unavailable">${t(e.reason)}</p>`}
      </article>`).join(``):`<p>Сегодня предложений нет.</p>`}
    </section>
    ${d?`<section class="market-sale" data-market-sale="${t(d.id)}" aria-labelledby="market-sale-title">
      <h3 id="market-sale-title">Продажа своего клуба</h3><h4>${t(d.name)}</h4>
      ${d.available||d.valuation.base>0?`<p class="market-asking"><span>${d.returnsToGarage?`Касса гаража после продажи`:`К получению`}</span><strong>${r(d.total)}</strong></p>
        ${at(d.valuation,{count:n,money:r})}
        ${ot(d,{e:t,count:n,money:r},!0)}`:``}
      ${d.available?`<button type="button" class="button secondary" data-action="venue-review-sale" aria-haspopup="dialog">Посмотреть условия продажи</button>
        <p data-sale-error role="alert" class="management-risk-text" hidden></p>
        <dialog class="name-dialog market-sale-dialog" data-sale-confirm aria-labelledby="sale-confirm-title" aria-describedby="sale-confirm-impact">
          <h2 id="sale-confirm-title">Продать «${t(d.name)}»?</h2>
          <p class="night-dialog-pane" tabindex="0" id="sale-confirm-impact">${d.returnsToGarage?`Ты вернёшься в пустой гараж. За сам клуб получишь ${r(d.price)}. С учётом остатка денег в кассе гаража будет ${r(d.total)}.`:`Этот филиал уйдёт из твоей сети. Цена клуба · ${r(d.price)}. Вместе с остатком денег в кассу «${t(d.recipientName)}» поступит ${r(d.total)}.`}</p>
          <div class="dialog-actions"><button type="button" class="button secondary" data-action="venue-keep-club" autofocus>Оставить клуб</button>
            <button type="button" class="button primary" data-action="management-market-sell" ${st(c,d.id,d,t)}>Продать за ${r(d.price)}</button></div>
        </dialog>`:`<p class="market-unavailable">${t(d.reason)}</p>`}
    </section>`:``}
    ${s.certificates?.length?`<details class="market-certificates" data-market-certificates><summary>Сертификаты проданных клубов · ${n(s.certificates.length)}</summary>
      <ul>${s.certificates.map(e=>`<li><button type="button" class="button secondary" data-action="management-proof" data-item="${t(e.id)}" data-proof-venue="${t(e.venue)}">
        <strong>${t(a(e.id))}</strong><small>${t(e.name)} · <time datetime="${t(e.day)}">${t(o(e.day))}</time></small></button></li>`).join(``)}</ul>
    </details>`:``}
  </details>`}const lt=`(max-width: 640px) calc(100vw - 56px), 410px`,ut=[[`evening`,`Меню и брони`],[`supply`,`Закупки`],[`interior`,`Зал`],[`team`,`Команда`],[`awards`,`Премии`]],dt={satisfaction:`Сравни отзывы при разных тарифах. Ремонт и подготовленная команда помогают гостям остаться довольными.`,returnRate:`Хорошие отзывы приводят новых постоянных гостей. Проверь, сколько из них побывало в последних сменах.`,margin:`Открой расходы за вечер. Сравни выручку после смены с оплатой команды, поставками и содержанием зала.`},ft={liked:`Понравилось`,disliked:`Не понравилось`,"turned-away":`Не хватило мест`},pt={first:`Первый визит`,regular:`Постоянный гость`},mt={exact:`Подали заказанный аромат.`,substituted:`Подобрали близкий аромат.`,fallback:`Подали другой аромат.`},Q=new Intl.DateTimeFormat(`ru-RU`,{month:`short`,day:`numeric`,timeZone:`UTC`}),$=new Intl.DateTimeFormat(`ru-RU`,{dateStyle:`long`,timeZone:`UTC`}),ht=new Intl.DateTimeFormat(`ru-RU`,{month:`long`,year:`numeric`,timeZone:`UTC`}),gt=new Intl.DateTimeFormat(`ru-RU`,{weekday:`short`,day:`numeric`,month:`short`,timeZone:`UTC`}),_t=[`Пн`,`Вт`,`Ср`,`Чт`,`Пт`,`Сб`,`Вс`],vt=e=>`#management/awards/visit/`+encodeURIComponent(e),yt=e=>`#management/awards/visit-player/`+encodeURIComponent(e);function bt({canInteract:e,favorite:t,guestbook:n},{e:r,count:i}){return!e&&!n?``:`<section class="panel management-card management-room-social" data-player-room-social
      aria-label="${n?`Книга гостей`:`Избранное`}">
    <div class="management-room-social-heading">
      ${n?`<div><h2>Книга гостей</h2>${e?`<p>Оставь залу один анонимный комплимент.</p>`:``}</div>`:``}
      ${e?`<button class="button secondary" type="button" data-action="room-favorite" data-favorite="${t}">
        ${j(`star`)}${t?`Убрать из избранного`:`Сохранить зал`}</button>`:``}
    </div>
    ${n?`<ul class="management-room-reactions" aria-label="Комплименты залу">
      ${n.reactions.map(({id:t,label:a,count:o})=>{let s=`<span>${r(a)}</span><b>${i(o)}</b>`;return`<li>${e?`<button type="button" data-action="room-reaction" data-reaction="${r(t)}"
          aria-pressed="${n.selected===t}">${s}</button>`:`<div>${s}</div>`}</li>`}).join(``)}
    </ul>`:``}
  </section>`}function xt(e,t,{e:n,count:r}){let i=new Set(t.map(({id:e})=>e)),a=e.filter(({id:e})=>!i.has(e)),o=e=>`<ul class="management-player-rooms">${e.map(({id:e,name:t,place:r})=>`<li><a href="${yt(e)}"><strong>${n(t)}</strong><small>${n(r)}</small><span aria-hidden="true">›</span></a></li>`).join(``)}</ul>`;return`<article class="panel management-card management-room-directory">
    <section aria-labelledby="favorite-rooms-title">
      <h2 id="favorite-rooms-title">${j(`star`)}Избранные залы</h2>
      ${t.length?o(t):`<p>Сохрани понравившийся зал во время визита.</p>`}
    </section>
    <section aria-labelledby="open-rooms-title">
      <h2 id="open-rooms-title">${j(`door`)}Открытые залы</h2>
      ${a.length?o(a.slice(0,6)):`<p>${e.length?`Все открытые залы уже в избранном.`:`Другие игроки пока не открыли залы.`}</p>`}
      ${a.length>6?`<details><summary>Ещё залы · ${r(a.length-6)}</summary>${o(a.slice(6))}</details>`:``}
    </section>
  </article>`}function St(i,o,{escapeHtml:l,money:d,digits:p,awardBoard:g,russiaBoard:y,awardVisit:x,playerRoom:w,calendarData:D,selectedCalendarDay:A,weekData:j,selectedPlanDay:M,previewBranch:ie,staffRole:se,priceTariff:me,inventoryTab:he,certificateTitle:ge=()=>`Сертификат клуба`}){let P=e=>p.format(e),F=e=>d(e).replace(` ₽`,`\xA0₽`);if(o===`inventory`)return fe(i,he,{e:l,count:P,money:F});let I=!!(i.liveClock||i.service||i.complaint),L=e=>`${e<0?`−`:`+`}${F(Math.abs(e))}`,be=e=>e?`<p data-shift-weather="${l(e.id)}"><strong>${l(e.label)}${e.demand?` · ${e.demand<0?`−`:`+`}${P(Math.abs(e.demand))} к спросу`:``}</strong>${e.reason?` · ${l(e.reason)}`:``}</p>`:``,R=e=>e==null?`—`:`${P(e)} из 5`,z=e=>`<h2>${l(e)}</h2>`,B=(e,t,n=t)=>`<button type="button" class="button secondary"
    data-action="management-proof" data-item="${e}" aria-label="${l(n)}">${l(t)}</button>`,V=(...e)=>`<dl class="management-metrics">${e.map(([e,t,n])=>`<div><dt>${l(e)}</dt><dd${n?` class="management-${n}"`:``}>${l(t)}</dd></div>`).join(``)}</dl>`,Se=(e,t,n)=>{if(!e)return``;let{forecast:r}=i,a=t=>`${P(r[t])} → ${P(e[t])}`,{profitDelta:o,paybackShifts:s}=e,c=o>0?`good`:o<0?`bad`:`unavailable`;return`<details class="management-investment"><summary>${l(t)}</summary>
      <div class="management-investment-body">
        ${V([`Мест`,a(`capacity`)],[`Гостей`,a(`guests`)],[`Довольны`,a(`liked`)],...n?[[`Настроение команды`,P(n.morale)+` из 100`],[`Средняя подача`,P(n.minutes)+` мин`]]:[],...n?.teamwork==null?[]:[[`Сыгранность`,P(n.teamwork)+` из 100`]],[`Разница в прибыли`,o?L(o):F(0),c])}
        ${s?`<p>Смен до окупаемости при таком же вечере · <strong>${P(s)}</strong></p>`:``}
      </div></details>`},Ce={players:`awards`,jobs:`team`,bowls:`supply`,supplies:`supply`,flavors:`supply`,station:`supply`,tobacco:`supply`,certificates:`interior`,kitchen:`interior`,uniform:`team`,report:`evening`,cash:`evening`,calendar:`evening`,weekly:`evening`,prices:`evening`,planning:`evening`}[o]??o,we=ut.filter(([e])=>e!==`awards`||i[e]).map(([e,t])=>`<a href="#management${e===`evening`?``:`/${e}`}"${e===Ce?` aria-current="page"`:``}>${t}</a>`).join(``),H=`<nav class="management-award-tabs" aria-label="Таблицы премий">
    <a href="#management/awards/russia"${o===`russia`?` aria-current="page"`:``}>Россия</a>
    <a href="#management/awards"${o===`awards`?` aria-current="page"`:``}>Заведения мира</a>
    <a href="#management/awards/players"${o===`players`?` aria-current="page"`:``}>Клубы игроков</a>
  </nav>`;if(o===`russia`)return de(y,{e:l,count:P,tabs:H});let U=`<nav class="management-award-tabs management-supply-tabs" aria-label="Закупки клуба">
    <a href="#management/supply/flavors"${o===`flavors`?` aria-current="page"`:``}>Полка ароматов</a>
    <a href="#management/supply/order"${o===`tobacco`?` aria-current="page"`:``}>Заказ табака</a>
    <a href="#management/supply/station"${o===`station`?` aria-current="page"`:``}>Печь и уголь</a>
    <a href="#management/supply"${o===`supply`?` aria-current="page"`:``}>Кальяны</a>
    <a href="#management/supply/bowls"${o===`bowls`?` aria-current="page"`:``}>Чаши</a>
    ${i.supplies?`<a href="#management/supply/stock"${o===`supplies`?` aria-current="page"`:``}>Расходники</a>`:``}
  </nav>`,W={e:l,count:P,money:F,signedMoney:L,metrics:V,supplyTabs:U};function G(e){return`<details class="management-breakdown"><summary>Выручка и расходы</summary><dl>
      ${e.lines.map(({label:e,amount:t})=>`<div><dt>${l(e)}</dt><dd>${L(t)}</dd></div>`).join(``)}
      ${e.tax&&!e.tax.amount?`<div><dt>Игровой налог на прибыль</dt><dd>0 ₽</dd></div>`:``}
      <div><dt>Итого за вечер</dt><dd class="management-${e.profit>=0?`good`:`bad`}">${L(e.profit)}</dd></div>
    </dl>${e.tax?`<p>Налог ${P(e.tax.rate)}% с прибыли после расходов. За эту смену база ${F(e.tax.base)}.</p>`:``}</details>`}function K(e){return e.menuOrders?`<ul class="management-order-split" aria-label="Заказы по тарифам">${e.menuOrders.map(({name:e,price:t,guests:n,liked:r,served:i})=>`<li><strong>${l(e)}${Number.isFinite(t)?` · `+F(t):``}</strong>
        <small>${i==null?`Заказов `+P(n):`Подали `+P(i)+` из `+P(n)} · Довольны ${P(r)}</small></li>`).join(``)}</ul>`:e.orderPrice?`<p data-shift-order-price>Цена кальяна <strong>${F(e.orderPrice)}</strong></p>`:``}function Te(e){if(!e.teamFinish)return``;let{orders:t,coal:n,calls:r}=e.teamFinish;return`<p data-team-finish-summary><strong>После передачи команде</strong><br>${[t&&`Столиков с принятыми заказами `+P(t),n&&`Замен угля `+P(n),r&&`Завершённых вызовов `+P(r)].filter(Boolean).join(` · `)||`Смена завершилась.`}</p>`}function Ee({guestFeedback:e,tariff:t}){if(!e?.notes.length)return``;let{notes:n,returned:r,joined:i,lapsed:a}=e,o=[[`Вернулись`,r],[`Стали постоянными`,i],[`Стали заходить реже`,a]],s=n.some(({kind:e})=>e===`turned-away`),c=n.some(({kind:e})=>e===`disliked`);return`<section class="management-feedback" aria-labelledby="management-feedback">
      <h3 id="management-feedback">Что сказали гости</h3>
      <ul class="management-reviews">${n.map(({name:e,kind:t,visitor:n,text:r})=>`
        <li data-review="${l(t)}">
          <div class="management-review-by"><strong>${l(e)}</strong><span>${l(ft[t])}</span></div>
          <p><q>${l(r)}</q></p>
          ${pt[n]?`<small>${l(pt[n])}</small>`:``}
        </li>`).join(``)}</ul>
      ${o.some(([,e])=>e.length)?`<dl class="management-guest-changes">${o.filter(([,e])=>e.length).map(([e,t])=>`<div><dt>${l(e)}</dt><dd>${l(t.join(`, `))}</dd></div>`).join(``)}</dl>`:``}
      ${s?`<a class="management-back" href="#management/interior">Больше мест в зале <span aria-hidden="true">›</span></a>`:c&&t===`premium`?`<a class="management-back" href="#management/team">Найм и обучение команды <span aria-hidden="true">›</span></a>`:``}
    </section>`}function De(){return i.regularGuests?.length?`<details class="panel management-card management-guests"><summary>Постоянные гости · ${P(i.regularGuests.length)}</summary>
      <ul class="management-guest-list">${i.regularGuests.map(({name:t,visits:n,lastDay:r,favorite:a})=>`
        <li><canvas class="floor-guest" width="20" height="20" data-regular-portrait="${l(t)}" aria-hidden="true"></canvas>
          <strong>${l(t)}</strong>${n>0?`<small>Визитов в журнале ${P(n)} · ${r===i.day?`сегодня`:Q.format(new Date(r))}</small>`:``}
          ${a?`<small>Любит «${l(e(a))}»</small>`:``}</li>`).join(``)}</ul></details>`:``}function Oe(e){if(!e.mix||!e.serving)return``;let{mix:t,serving:n,coalRounds:r,tableOrderResults:i}=e;return`<section class="management-shift-service" aria-label="Миксы и подача">
      <h3>Миксы и подача</h3>
      ${V([`Попали в запрос`,`${P(t.exact)} из ${P(t.requested)}`,`good`],[`Заменили аромат`,P(t.substituted)],[`Подали базовый микс`,P(t.fallback-(t.mistakes??0))],...t.mistakes?[[`Ошибки аромата`,P(t.mistakes),`bad`]]:[],[`Средняя подача`,P(n.minutes)+` мин`],[`Дольше нормы`,P(n.late)],...n.coalLate?[[`Задержки замены угля`,P(n.coalLate),`bad`]]:[],[`Доплаты за миксы`,L(t.revenue+(t.assortment?.revenue??0))])}
      <p>${l(n.stove)} · ${l(n.coal)}</p>
      ${i?`<div data-table-order-results><h4>Заказы у столиков</h4>
        <p>Подали <strong>${P(i.served)}</strong> · Попросили любимый микс <strong>${P(i.favorites)}</strong></p>
        ${i.unserved?`<p>Ушли без заказа <strong>${P(i.unserved)}</strong></p>`:``}
        ${i.mistakes?`<p>Исправлено ошибок <strong>${P(i.remade)} из ${P(i.mistakes)}</strong></p>`:``}</div>`:``}
      ${r?`<div data-coal-rounds><h4>Замена угля за смену</h4>
        <p>При обходе <strong>${P(r.automatic)}</strong> · По вызову <strong>${P(r.called)}</strong> ·
        Не успели <strong>${P(r.missed)}</strong></p>
        ${r.missed?`<a class="management-back" href="#management/supply/station">Подобрать уголь на следующую смену ›</a>`:``}</div>`:``}
      ${t.signature?`<p data-signature-receipt><strong>Микс заведения · ${l(t.signature.name)}</strong><br>
        Подали ${P(t.signature.served)} из ${P(t.signature.ordered)} · доплаты ${F(t.signature.revenue)}.</p>`:``}
      ${ke(e)}
      ${t.used.length?`<details class="management-investment"><summary>Что израсходовали с полки</summary>
        <ul class="management-stock-used">${t.used.map(({brand:e,name:t,portions:n})=>`<li><span>${l(e)} · ${l(t)}</span><strong>${P(n)} порц.</strong></li>`).join(``)}</ul></details>`:``}
    </section>`}function ke(e,t=!1){if(!e.strengths)return``;let n=e.strengths.reduce((e,t)=>e+t.requested-t.matched,0);return`<div class="management-strength-orders">
      <table aria-label="Заказы по крепости">
        <thead><tr><th scope="col">Крепость</th><th scope="col">Заказ</th>
          <th scope="col">Подача</th><th scope="col">Точно</th></tr></thead>
        <tbody>${e.strengths.map(({id:e,name:t,requested:n,served:r,matched:i})=>`<tr data-strength="${l(e)}">
          <th scope="row">${l(t)}</th><td>${P(n)}</td><td>${P(r)}</td><td>${P(i)}</td></tr>`).join(``)}</tbody>
      </table>
      <p>${t?`Потребуется замена`:`Подали другую крепость`} · ${P(n)}</p>
    </div>`}function Ae(e){let t=e.forecastAtOpen;if(!t)return``;let n={guests:e.guests,liked:e.liked,minutes:e.serving.minutes,profit:e.profit},r=[[`guests`,`Гостей`,P],[`liked`,`Довольны`,P],[`minutes`,`Средняя подача`,e=>P(e)+` мин`],[`profit`,`Прибыль`,e=>e?L(e):F(0)]],i=[e.inspection?.status===`seized`?`Проверка изъяла партию`:``,...(e.inspections??[]).filter(({status:e})=>e===`corrected`).map(({title:e})=>e),...(e.staffing?.events??[]).map(({title:e})=>e),e.incident?.title,e.serviceMove?.id===`keep`?``:e.serviceMove?.label,e.complaint?.cost||e.complaint?.recovered?`Решение по жалобе гостя`:``].filter(Boolean);return`<details class="management-breakdown" data-evening-comparison>
      <summary>План и факт</summary><p>Прогноз до открытия → итог смены</p>
      <dl>${r.map(([e,r,i])=>`<div data-evening-field="${e}"><dt>${r}</dt>
        <dd>${l(i(t[e]))} <span aria-hidden="true">→</span> ${l(i(n[e]))}</dd></div>`).join(``)}</dl>
      ${i.length?`<ul>${[...new Set(i)].map(e=>`<li>${l(e)}</li>`).join(``)}</ul>`:``}
    </details>`}function Pe(t){let n=i.awards?.countedShifts?.find(({day:e})=>e===t.day),r=n?n.number===t.number?`Эта смена вошла в зачёт премий.`:n.number==null?`За этот день в зачёте премий уже есть смена.`:`За ${Q.format(new Date(n.day))} в зачёт пошла смена №${P(n.number)}.`:``,o=t.queueReturn,c=o?.members?.filter(e=>e.seated).map(e=>e.name).join(`, `),u=o?.members?.filter(e=>!e.seated).map(e=>e.name).join(`, `);return`<div class="management-report">
      <div class="management-report-summary" id="management-result" tabindex="-1">
        ${oe(t,{count:P,money:F})}
      ${ne(t,{e:l,money:F})}
      ${_(t.standardResult,l)}
      ${m(t.missionCrates,l)}
        ${E(t.incident,l)}
        ${re(t.adaptedStaff,l)}
        ${Te(t)}
        ${a(t.floorDecisions,{e:l,detailed:!0,feedback:t.guestFeedback})}
        ${ae(t.neon)}
        ${o?.members?`<p data-shift-queue-return>Из вчерашней очереди · сели ${P(o.seated)} из ${P(o.guests)}.
          ${c?l(c)+`.`:``}${u?` Без места · `+l(u)+`.`:``}</p>`:``}
        ${t.serviceMove?`<p>${l(t.serviceMove.result)}</p>`:``}
        ${t.menuOrderSales?`<p data-menu-order-sales>Кальяны принесли <strong>${F(t.menuOrderSales.actual)}</strong> при плане ${F(t.menuOrderSales.expected)}. Расходники учтены в затратах смены.</p>`:``}
        ${Ae(t)}
      </div>
      ${s(t,{count:P})}
      ${O(t.marketing,{e:l,count:P,money:F})}
      ${S(t.development,{e:l,money:F})}
      ${t.networkGoal?`<div class="fund-result" data-network-goal-receipt><strong>${l(t.networkGoal.name)}</strong>
        <p>${t.networkGoal.reward?`Цель сети выполнена. В кассу первого заведения поступило `+F(t.networkGoal.reward)+`.`:`Смена пошла в зачёт этого заведения. Дней с результатом · `+P(t.networkGoal.dates)+`.`}</p>
        <a class="management-back" href="#management/locations">К заведениям ›</a></div>`:``}
      ${t.networkGoalMiss?`<div class="fund-result" data-network-goal-miss><strong>${l(t.networkGoalMiss.name)} · вне зачёта</strong>
        <p>${t.networkGoalMiss.checks.map(({metric:e,actual:t,target:n})=>e===`guests`?`Гостей `+P(t)+` из `+P(n):e===`profit`?`Чистая прибыль `+F(t)+` при цели `+F(n):`Довольны `+P(t)+`% при цели `+P(n)+`%`).join(` · `)}.</p></div>`:``}
      ${r?`<p class="management-credited-shift" data-award-receipt>${l(r)}
        <a class="management-back" href="#management/awards">К премиям <span aria-hidden="true">›</span></a></p>`:``}
      ${v(i,{e:l,count:P,money:F})}
      <div data-staff-promises-report hidden></div>
      ${le(i,t,l)}
      <a class="button primary" href="#room/business">Вернуться в клуб</a>
      ${ye(t,i.hallPlan?.comparison,{e:l,count:P,money:F})}
      <details class="management-fold"><summary>Гости, заказы и расходы</summary>
      <div class="management-card">
      <p>${l(t.name)} · ${l(i.menu.find(({id:e})=>e===t.tariff)?.name??``)}</p>
      ${t.inspections?t.inspections.map(({id:e,title:t,status:n,detail:r,cost:i,href:a,actionLabel:o})=>`<aside class="management-story-note management-inspection" data-inspection="${l(n)}" data-agency="${l(e)}">
          <strong>${l(t)}</strong><p>${l(r)}</p>
          ${i?`<p>Расход · ${F(i)}</p>`:``}
          ${a?`<a class="management-back" href="${l(a)}">${l(o)} ›</a>`:``}</aside>`).join(``):t.inspection?`<aside class="management-story-note management-inspection" data-inspection="${l(t.inspection.status)}">
        <strong>Проверка Роспотребнадзора</strong>
        ${t.inspection.status===`seized`?`<p>Изъята вся партия · ${P(t.inspection.units)} ед. на ${F(t.inspection.loss)}. Для гостей купили запас с документами.</p>`:`<p>Документы в порядке. Партия осталась в клубе.</p>`}</aside>`:``}
      ${t.incident?`<aside class="management-story-note management-incident" data-incident="${l(t.incident.id)}">
        <strong>${l(t.incident.title)}</strong>
        ${t.incident.actor?`<p>Кальянный мастер · ${l(t.incident.actor)}</p>`:``}
        <p>${l(t.incident.detail)}</p>
        ${t.incident.cost?`<p>Расход · ${F(t.incident.cost)}</p>`:``}
        ${t.incident.brokenBowl?`<a class="management-back" href="#management/supply/bowls">К чашам ›</a>`:t.incident.id===`tipped`&&i.station.damage?`<a class="management-back" href="#management/interior">Починить столик ›</a>`:[`master-flask`,`guest-flask`].includes(t.incident.id)&&!i.station.spare.inStock?`<a class="management-back" href="#management/supply/station">Купить запасную колбу ›</a>`:t.incident.actor?`<a class="management-back" href="#management/team">Посмотреть график команды ›</a>`:``}
      </aside>`:``}
      ${t.staffing?.events?.length?`<section class="management-staff-report" aria-label="Что случилось в команде">
        <h3>Что случилось в команде</h3>
        ${t.staffing.events.map(({id:e,title:t,staff:n,detail:r,cost:i})=>`<aside class="management-story-note" data-staff-event="${l(e)}">
          <strong>${l(t)}</strong><p>${l(n)}</p><p>${l(r)}</p>
          ${i?`<p>Потери · ${F(i)}</p>`:``}</aside>`).join(``)}
        <a class="management-back" href="#management/team">График и сверка кассы ›</a>
      </section>`:``}
      ${t.complaint?`<aside class="management-story-note management-complaint-result" data-complaint-result="${l(t.complaint.cause)}">
        <strong>Разговор с гостем</strong>
        <p>${l(t.complaint.guest)} · ${l(t.complaint.title)}</p>
        <p>${t.complaint.manager?l(t.complaint.manager)+` · `:``}${l(t.complaint.response)}</p>
        ${V([`Изменили мнение`,P(t.complaint.recovered)+` из `+P(t.complaint.table)],[`Расход на решение`,F(t.complaint.cost)])}
      </aside>`:``}
      ${t.rhythm?`<aside class="management-story-note" data-rhythm-reward="${t.rhythm.amount?`won`:`lost`}">
        <strong>Ритм зала · ${t.rhythm.amount?L(t.rhythm.amount):`серия прервалась`}</strong>
        <p>${t.rhythm.amount?`${P(t.rhythm.level)} из 3. Бонус поступил в кассу отдельно от прибыли.`:t.rhythm.reason===`team`?`Гостю ответила команда. Бонус не начислен.`:t.rhythm.reason===`missed`?`Время на ответ истекло. Бонус не начислен.`:`Ты выбрал другой ответ. Бонус не начислен.`}</p>
      </aside>`:``}
      ${t.weeklyBonus?`<a class="management-story-note management-weekly-reward" href="#management/weekly">
        <strong>Задача недели выполнена · ${L(t.weeklyBonus.amount)}</strong><span>${l(t.weeklyBonus.title)}</span></a>`:``}
      ${t.tastingBonus?`<a class="management-story-note management-weekly-reward" href="#management/supply/flavors" data-tasting-bonus>
        <strong>${l(t.tastingBonus.title)} · ${L(t.tastingBonus.amount)}</strong><span>Поданы все ароматы подборки.</span></a>`:t.tastingFlavor?`<p data-tasting-receipt>В зачёте месяца · ${l(e(t.tastingFlavor))}.</p>`:``}
      ${t.premises?`<p>Помещение · ${l(t.premises.name)}</p>`:``}
      ${be(t.weather)}
      ${t.staffing?.members.length?`<p>В смене · ${l(t.staffing.members.join(`, `))}</p>`:``}
      ${t.crew?`<p data-crew-morale>Настроение команды <strong>${P(t.crew.morale)} из 100</strong>.
        ${t.crew.manager?`Управляющий в смене · ${l(t.crew.manager)}.`:``}</p>`:``}
      ${t.crew?.teamwork?.score==null?``:`<p data-shift-teamwork>Сыгранность в этой смене <strong>${P(t.crew.teamwork.score)} из 100</strong>.</p>`}
      ${t.crew?.teamwork?.trainedMentor?`<p data-shift-mentored>Наставник ускорил адаптацию новичков.</p>`:``}
      ${t.supplyOrder&&t.inspection?.status!==`seized`?`<p>Расходники · ${l(t.supplyOrder.supplier)} · из партии на ${P(t.supplyOrder.units)} гостей</p>`:``}
      ${t.secondRoomPlan?`<p>Второй зал · ${l(i.progression?.secondRoomPlan?.options.find(({id:e})=>e===t.secondRoomPlan)?.name??``)}</p>`:``}
      ${t.kitchen?`<aside class="management-story-note" data-kitchen-report><strong>${l(t.kitchen.name)}</strong>
        ${t.kitchen.menuId?`<p data-kitchen-report-menu="${l(t.kitchen.menuId)}">${l(t.kitchen.menu)}</p>`:``}
        <p>${t.kitchen.cook?`Повар ${l(t.kitchen.cook)}. Кухня выполнила ${P(t.kitchen.served)} из ${P(t.kitchen.ordered)} заказов. Выручка ${F(t.kitchen.revenue)}.`:`Кухня была закрыта. Повар в смену не вышел.`}</p>
        ${t.kitchen.assisted?`<p data-kitchen-assisted>Одно блюдо выдали после помощи на выдаче.</p>`:``}</aside>`:``}
      ${t.uniform?`<p data-uniform-report>${l(t.uniform.name)} в смене. Уход обошёлся в ${F(t.uniform.care)}.</p>`:``}
      ${V([`Гостей`,P(t.guests)],[`Понравилось`,P(t.liked),`good`],[`Не понравилось`,P(t.disliked),`bad`],[t.queueReturn?.members?`Постоянных`:`Вернулись`,P(t.regulars)],[`Новых постоянных`,P(t.newRegulars),`good`],[`Не хватило мест`,P(t.turnedAway)])}
      ${K(t)}
      ${t.workbench?`<p data-workbench-receipt>${l(t.workbench.bowl.name)} · ${l(t.workbench.packing.name)}
        ${t.workbench.care.used?` · `+l(t.workbench.care.name)+` · 1 доза`:``}</p>`:``}
      ${Oe(t)}
      ${t.booking?`<aside class="management-story-note management-reservation" aria-label="Итог бронирования">
        <strong>${t.booking.attended?`Гости по брони`:`Компания не поместилась`}</strong>
        <p>${l(t.booking.name)} · стол на ${P(t.booking.seats)} гостя</p>
        ${t.booking.flavor?`<p data-booking-flavor-result="${l(t.booking.flavor.status)}">
          Просили «${l(e(t.booking.flavor))}». ${mt[t.booking.flavor.status]}</p>`:``}</aside>`:``}
      ${t.groupBooking?`<aside class="management-story-note management-reservation" data-group-booking-result>
        <strong>${l(t.groupBooking.title)}</strong>
        <p>${t.groupBooking.organizer?l(t.groupBooking.organizer)+` · `:``}${P(t.groupBooking.seats)} гостей.
          ${t.groupBooking.seated?`Вся компания села.`:`Компания осталась без стола.`}</p>
        ${t.groupBooking.missing.map(e=>`<p>${l(e)}</p>`).join(``)}
        <p>Доплата ${F(t.groupBooking.fee)}. Подготовка ${F(t.groupBooking.preparation)}.</p>
      </aside>`:``}
      ${o&&!o.members?`<p data-shift-queue-return>Из вчерашней очереди вернулись ${P(o.guests)}.
        ${o.seated?`Для компании нашли стол.`:`Компания снова ушла из-за тесной посадки.`}</p>`:``}
      ${Ee(t)}
      ${i.reviews?.last?.number===t.number&&i.reviews.last.count?`<a class="management-back" href="#management/reviews">
        Оценки за этот вечер · ${R(i.reviews.last.average)} <span aria-hidden="true">›</span></a>`:``}
      ${t.guests>0&&t.guestFeedback?.notes.length&&t.premises?.id===i.premises?.current.id?`<a class="management-back" href="#room/business/table">В зал к гостям <span aria-hidden="true">›</span></a>`:``}
      ${t.training?`<aside class="management-story-note"><strong>Обучение завершено</strong>
        <p>${l(t.training.staffName)} · ${l(t.training.name)}</p></aside>`:``}
      ${G(t)}
      </div></details>
    </div>`}function Fe(){return i.lastShift?Pe(i.lastShift):`<div class="management-report"><p>Прими первых гостей, и здесь появятся итоги смены.</p>
          <a class="button primary" href="#room/business">Вернуться в клуб</a></div>`}function Ie(e,t,n){if(!t)return``;let r=n===`lastMonth`,i=r?30:7,a=e=>e?L(e):F(0),o=({from:e,through:t})=>`${Q.format(new Date(e))} – ${Q.format(new Date(t))}`,s=e=>e.previous?.shifts?`<small class="management-network-trend" data-period-change>К прошлым 30 дням ${a(e.profit-e.previous.profit)}</small>`:``;return`<details class="panel management-card management-network-summary" name="network-period" ${r?`data-network-month`:`data-network-week`}>
      <summary>${r?`Сравнить заведения за 30 дней`:`Итоги сети за 7 дней`}</summary>
      <p>${l(o(t))}</p>
      ${V([`Работало клубов`,P(t.venues)],[`Смены`,P(t.shifts)],[`Гостей`,P(t.guests)],[`Прибыль смен`,a(t.profit),t.profit>=0?`good`:`bad`])}
      ${r?`<p>${t.previous.shifts?`Прибыль смен за прошлые 30 дней (${l(o(t.previous))}) ${a(t.previous.profit)}.`:`За предыдущие 30 дней записей о сменах пока нет.`}</p>`:``}
      <table aria-label="Фактические результаты заведений за ${i} дней">
        <thead><tr><th scope="col">Заведение</th><th scope="col">Гостей</th><th scope="col">Прибыль</th></tr></thead>
        <tbody>${e.map(e=>{let{id:t,name:i,rent:o}=e,c=e[n];return`<tr data-network-result="${l(t)}">
            <th scope="row"><strong>${l(i)}</strong>
              <small>${c.shifts?P(c.shifts)+` смен · `+P(Math.round(100*c.liked/Math.max(1,c.guests)))+`% довольны`:`Пока без смен`}</small>
              ${r?`<small>Аренда сейчас ${F(o)} / смена</small>`:``}</th>
            <td>${P(c.guests)}</td>
            <td class="management-${c.profit>=0?`good`:`bad`}">${a(c.profit)}${s(c)}</td>
          </tr>`}).join(``)}</tbody>
      </table>
      ${r?`<p>В прибыли смен учтены расходы и начисленный игровой налог.</p>`:``}
    </details>`}function Le(e,t){let n={guest:`Гость ждёт управляющего`,service:`Идёт смена`,ready:`Прогноз на вечер`,complete:`Смена проведена`},r={guest:`Ответить гостю`,service:`Продолжить`,ready:`Подготовить`,complete:`Итоги`},a=Object.keys(n),o={guest:`guest`,service:`room`,ready:`room`,complete:`report`},s={guest:`#management/guest`,room:`#room/business`,report:`#management/report`};return`<section class="panel management-card management-network-today" aria-labelledby="network-today-title">
      <h2 id="network-today-title">Смены сегодня</h2>
      <ul>${e.toSorted((e,t)=>a.indexOf(e.today.status)-a.indexOf(t.today.status)).map(({id:e,name:a,today:c})=>{let{status:u,day:d,guests:f,profit:p,turnedAway:m}=c,h=d===i.day?``:` · `+Q.format(new Date(d)),g=p==null?``:` · `+(p?L(p):F(0)),_=u===`ready`&&m>0?` · без места `+P(m):``,v=r[u]+` · `+a;return`<li data-network-today="${l(e)}" data-status="${u}">
          <div><strong>${l(a)}</strong><small>${n[u]}${l(h)} · гостей ${P(f)}${l(g+_)}</small></div>
          ${e===t?`<a class="button secondary" href="${s[o[u]]}" aria-label="${l(v)}">${r[u]}</a>`:`<button type="button" class="button secondary" data-action="management-select-location" data-item="${l(e)}"
              data-location-destination="${o[u]}" aria-label="${l(v)}">${r[u]}</button>`}
        </li>`}).join(``)}</ul>
    </section>`}function Re(e){if(!e)return``;let t=e.options.find(t=>t.id===e.selectedId),n=ht.format(new Date(e.month+`-01T12:00:00Z`));return`<section class="panel management-card network-goal" data-network-goal="${l(e.selectedId??``)}">
      <span class="ad-context">Цель сети · ${l(n)}</span>
      <h2 id="network-goal-heading" tabindex="-1">${t?l(t.name):`Какую цель поставить сети?`}</h2>
      ${e.plannedAhead?`<p class="network-goal-start">${t?`Цель выбрана заранее.`:`Можно спланировать следующий месяц.`}
        Зачёт с ${l(new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`long`,timeZone:`UTC`}).format(new Date(e.startsOn)))}.</p>`:``}
      ${e.completed?`<p class="management-good">Выполнено · ${l(Q.format(new Date(e.awardedDay)))}. Первое заведение получило ${F(e.reward)}.</p>`:`<p>Нужны ${P(e.requiredDates)} разных дня с результатом в каждом из двух заведений.</p>`}
      ${t?`${e.completed?``:`<p>${l(t.description)} Премия · ${F(t.reward)}.</p>`}
        <ul class="network-goal-venues">${e.venues.map(t=>`<li><strong>${l(t.name)}</strong>
          <span>${P(Math.min(t.dates.length,e.requiredDates))} / ${P(e.requiredDates)} дней</span></li>`).join(``)}</ul>`:`<div class="network-goal-options">${e.options.map(t=>`<div><h3>${l(t.name)}</h3><p>${l(t.description)}</p>
          <button type="button" class="button secondary" data-action="management-network-goal" data-month="${l(e.month)}" data-item="${l(t.id)}" aria-label="Выбрать цель «${l(t.name)}»">Выбрать · ${F(t.reward)}</button></div>`).join(``)}</div>`}
      ${e.previous?`<small>Прошлая премия · ${l(e.previous.name)} · ${F(e.previous.reward)}</small>`:``}
    </section>`}function q(){let{activeId:e,activeName:t,clubs:n,lastWeek:r,lastMonth:a,offers:o}=i.locations,s=n.filter(({id:t})=>t!==e),u=i.cash?.operations?.[0],d=`<details class="panel management-card management-transfer" data-transfer-panel>
      <summary>Перевод между клубами</summary>
      ${u?.kind===`transfer`?`<p class="management-good" data-transfer-receipt tabindex="-1" role="status">
        ${l(Q.format(new Date(u.day)))} · ${l(u.title)} · <strong>${L(u.amount)}</strong></p>`:``}
      ${I?`<p>Закончи текущую смену, чтобы перевести деньги из этой кассы.</p>`:i.balance<1?`<p>В кассе текущего клуба нет денег для перевода.</p>`:`
          <p>Из кассы «${l(t)}» доступно ${F(i.balance)}.</p>
          <form data-location-transfer data-from="${l(e)}">
            <label for="transfer-to">Куда</label>
            <select id="transfer-to" name="to" required><option value="">Выбрать заведение</option>
              ${s.map(({id:e,name:t,district:n})=>`<option value="${l(e)}">${l(t)} · ${l(n)}</option>`).join(``)}
            </select>
            <label for="transfer-amount">Сумма в игровых рублях</label>
            <input id="transfer-amount" name="amount" type="number" inputmode="numeric" min="1" max="${i.balance}" step="1" required>
            <button type="submit" class="button primary">Перевести</button>
          </form>`}
      <a class="management-back management-cash-link" href="#management/cash">Операции текущей кассы <span aria-hidden="true">›</span></a>
    </details>`;return`<section class="management-list" aria-label="Мои заведения">
      ${ct(i,{e:l,count:P,money:F,certificateTitle:ge,date:e=>$.format(new Date(e)),picture:e=>c(e,{sizes:`80px`,lazy:!0})})}
      ${r?Le(n,e):``}
      ${Re(i.networkGoal)}
      ${Ie(n,r,`lastWeek`)}
      ${Ie(n,a,`lastMonth`)}
      ${s.length?d:``}
      ${n.map(({id:t,name:n,premises:r,style:i,district:a,balance:o,shifts:s,guests:u,profit:d,rating:f,waitingGuest:p,openShift:m,today:h})=>`<article class="panel management-card management-location"
        data-location="${l(t)}"${t===e?` data-current`:``}>
        <div class="management-location-cover">${c(i??N(r),{sizes:lt,lazy:!0})}</div>
        <div class="management-title-row"><h3>${l(n)}</h3>${t===e?`<span class="management-good">Выбран</span>`:``}</div>
        <p>${l(a)}</p>
        ${!h&&p?`<p class="management-risk-text">Гость ждёт управляющего.</p>`:``}
        ${!h&&m?`<p class="management-risk-text">Идёт смена. В зале ждут решения.</p>`:``}
        ${V([`Касса`,F(o)],[`Оценка гостей`,R(f)],[`Смен`,P(s)],[`Последняя смена`,d==null?`—`:`${P(u)} гостей · ${L(d)}`])}
        ${t===e?`<a class="button secondary" href="#room/business">В зал</a>`:`<button type="button" class="button secondary" data-action="management-select-location" data-item="${l(t)}"
              aria-label="${l(`В зал · `+n)}">В зал</button>`}
      </article>`).join(``)}
      ${o.length?`<div class="management-section-heading"><h2>Открыть заведение</h2><p>Оплата из кассы «${l(t)}».</p></div>`:``}
      ${o.map(({id:e,name:t,district:n,description:r,style:i,specialty:a,deposit:o,capital:s,total:u,rent:d,baseSeats:f,day:p,available:m,reason:h,estimate:g})=>`<article class="panel management-card management-location-offer" data-location-offer="${l(e)}">
          <header class="management-lease-preview${a?` management-lease-preview--large`:``}">
            ${c(i??N(e),{sizes:a?lt:`110px`,lazy:!!a})}
            <div><h3>${l(t)}</h3><p>${l(n.name)} · ${l(n.rhythm)}</p></div></header>
          <p>${l(r)}</p>
          ${a?`<p class="management-property-specialty">${l(a)}</p>`:`<p>${l(n.guests)}</p>`}
          ${V([`Мест в зале`,P(f)],[`Аренда за вечер`,F(d)],[`Залог`,F(o)],[`В кассу филиала`,F(s)],[`Всего на открытие`,F(u)])}
          ${g?`<p class="management-lease-estimate">Прогноз первой смены
            <span>${P(g.guests)} гостей · ${L(g.profit)} после расходов</span></p>
            <a class="management-back" href="#management/forecast/branch/${l(e)}">Прогноз на неделю ›</a>`:``}
          ${m?`<button type="button" class="button primary" data-action="management-open-location" data-item="${l(e)}"
            data-day="${l(p)}" data-total="${u}" aria-label="${l(`Открыть «`+t+`» за `+F(u))}">Открыть за ${F(u)}</button>`:`<p class="management-unavailable">${l(h)}</p>`}
        </article>`).join(``)}
    </section>`}function J(){let{sample:e,award:t,comments:n,windowDays:r}=i.reviews,a=(e,t)=>{let r=n.filter(t=>t.kind===e);return r.length?`<section class="panel management-card" aria-label="${t}"><h2>${t}</h2><ul class="management-map-comments">
        ${r.map(({name:e,rating:t,day:n,text:r})=>`<li><div class="management-title-row"><strong>${l(e)}</strong>
          <span><b aria-label="${t} из 5">${t} ★</b> · <time datetime="${l(n)}">${l(Q.format(new Date(n)))}</time></span></div>
          <p><q>${l(r)}</q></p></li>`).join(``)}
      </ul></section>`:``};return`<div class="management-list management-reviews">
      <section class="panel management-card management-reviews-overview" aria-labelledby="management-map-ratings">
        <div class="management-title-row"><h2 id="management-map-ratings">Яндекс Карты в игре</h2><span>${l(i.locations.activeName)}</span></div>
        <p>Оценки гостей за последние ${P(r)} дней.</p>
        ${V([`Средняя оценка`,R(e.average)],[`Оценили`,P(e.count)])}
        ${e.count?`<ol class="management-rating-breakdown" aria-label="Распределение оценок">
          ${e.counts.toReversed().map((t,n)=>`<li><span>${5-n} ★</span>
            <meter value="${t}" max="${e.count}" aria-label="${5-n} из 5 · ${P(t)}"></meter><strong>${P(t)}</strong></li>`).join(``)}
        </ol>`:`<p>Первые оценки появятся после смены с гостями.</p>`}
        <aside class="management-story-note management-map-award"${t.day?` data-earned`:``}>
          <strong>${l(t.title)} · игровая награда</strong>
      ${t.day?`<p>Получена ${l(Q.format(new Date(t.day)))}. Табличка на полке в зале.</p>`:`<p>Собери ${P(t.minReviews)} оценок за ${P(t.minDays)} разных дня с рейтингом ${P(t.target)} и выше.</p>
              <small>Дней с оценками ${P(e.days)} из ${P(t.minDays)}</small>`}
        </aside>
      </section>
      ${a(`liked`,`Понравилось`)}${a(`disliked`,`Не понравилось`)}
    </div>`}function ze(){let{operations:e,openingBalance:t,shiftsNet:n,invested:r,bonuses:a,transfersNet:o}=i.cash,s=e=>e?L(e):F(0),c=e=>e>0?`good`:e<0?`bad`:`unavailable`;return`<section class="panel management-card management-cash" aria-labelledby="management-cash-title">
      <div class="management-title-row"><h2 id="management-cash-title">Касса клуба</h2>
        <a class="management-back management-cash-link" href="#management/calendar">Календарь смен <span aria-hidden="true">›</span></a></div>
      ${e.length?`<p>Последние операции · ${P(e.length)}</p>`:`<p>Здесь появятся результаты смен и покупки клуба.</p>`}
      ${V([`Сейчас в кассе`,F(i.balance)],[`Остаток до операций`,F(t)],[`Результат смен`,s(n),c(n)],[`Вложения в клуб`,F(r)],...a?[[`Бонусы и премии`,L(a),`good`]]:[],...i.cash.fundsNet?[[`Переводы по фонду`,s(i.cash.fundsNet),c(i.cash.fundsNet)]]:[],...i.cash.marketNet?[[`Сделки с заведениями`,s(i.cash.marketNet),c(i.cash.marketNet)]]:[],...o===void 0?[]:[[`Переводы между клубами`,s(o),c(o)]])}
      ${i.development?`<a class="management-back" href="#management/development">Фонд развития ›</a>`:``}
      ${e.length?`<ol class="management-cash-entries">${e.map(({day:e,title:t,amount:n,balance:r,kind:i})=>`<li data-cash-kind="${l(i)}">
          <div><strong>${l(t)}</strong><time datetime="${l(e)}">${l(Q.format(new Date(e)))}</time></div>
          <div><b class="management-${c(n)}">${s(n)}</b><small>Остаток ${F(r)}</small></div>
        </li>`).join(``)}</ol>`:``}
      ${i.liveClock||i.complaint||i.service?``:`<div data-rewarded-placement hidden></div>`}
    </section>`}function Be(){let{start:e,end:t,available:n,daysNeeded:r,dates:a,selected:o,completed:s,offers:c}=i.weeklyGoal,u=c.find(({id:e})=>e===o),d=e=>Q.format(new Date(e)),f=a.includes(i.day),p=s?`Премия в кассе`:f?`Сегодняшний вечер уже засчитан`:u?.fits?`Текущий план подходит`:u?`Текущий план пока не подходит`:``,m=u&&(a.length||!n)?[u]:n?c:[];return`<section class="panel management-card management-weekly" aria-labelledby="management-weekly-title">
      <div class="management-title-row"><h2 id="management-weekly-title" tabindex="-1">Задача недели</h2>
        <span>${l(d(e))} — ${l(d(t))} · МСК</span></div>
      ${u?`<div class="management-weekly-progress">
        ${V([`Дней в зачёте`,`${P(a.length)} из ${P(r)}`],[`Премия`,F(u.reward),s?`good`:``])}
        <progress max="${r}" value="${a.length}" aria-label="Вечера в зачёте"></progress>
        <strong class="${p&&(s||f||u.fits)?`management-good`:`management-unavailable`}">${l(p)}</strong>
        ${a.length?`<ul class="management-weekly-dates" aria-label="Дни в зачёте">${a.map(e=>`<li><time datetime="${l(e)}">${l(d(e))}</time></li>`).join(``)}</ul>`:``}</div>`:``}
      ${!u&&!n?`<p>На этой неделе осталось меньше трёх дней. Новые задачи откроются в понедельник.</p>`:s?``:`<p>Проведи три подходящих вечера в разные дни. За неделю можно получить одну премию.</p>`}
      <div class="management-weekly-offers">${m.map(({id:t,title:r,requirement:i,reward:a,fits:s})=>`<article${t===o?` data-selected`:``}>
        <div class="management-title-row"><h3>${l(r)}</h3><strong>${L(a)}</strong></div>
        <p>${l(i)}</p>
        ${t===o?``:`<p class="management-${s?`good`:`unavailable`}">${s?`Текущий план подходит`:`Нужно изменить план вечера`}</p>
          ${n?`<button type="button" class="button secondary" data-action="management-weekly-goal" data-item="${l(t)}"
            data-week="${l(e)}" aria-label="${l(`Выбрать задачу «`+r+`»`)}">${u?`Сменить задачу`:`Выбрать задачу`}</button>`:``}`}
      </article>`).join(``)}</div>
      <a class="button ${u&&!s?`primary`:`secondary`}" href="#management">К вечеру</a>
    </section>`}function Ve(){if(!D)return`<section class="panel management-card"><h2>Календарь недоступен</h2>
      <a class="button secondary" href="#management/calendar">К текущему месяцу</a></section>`;let{day:e,month:t,firstWeekday:n,dayCount:r,previousMonth:a,nextMonth:o,trackedDays:s,windowDays:c,days:u}=D,d=new Map(u.map(e=>[e.day,e])),f=d.get(`${t}-${A}`)??u.at(-1),p=(e,t=``)=>`#management/calendar/`+e+(t?`/`+t:``),m=Array.from({length:r},(n,r)=>{let i=String(r+1).padStart(2,`0`),a=`${t}-${i}`,o=d.get(a),s=a===e?` data-today`:``;if(!o)return`<span class="management-calendar-cell"${s}>${r+1}</span>`;let c=a===f?.day?` aria-current="true"`:``,u=o.profit>=0?`gain`:`loss`;return`<a class="management-calendar-cell" href="${p(t,i)}"${s}${c} data-calendar-result="${u}"
        aria-label="${l($.format(new Date(a))+`, смен `+P(o.shifts))}">${r+1}</a>`}).join(``),h=u.reduce((e,t)=>e+t.profit,0),g=h?L(h):F(0);return`<div class="management-calendar-layout">
      <section class="panel management-card" aria-labelledby="management-calendar-title">
        <h2 id="management-calendar-title">Календарь смен</h2>
        ${V([`Дней со сменами за год`,`${P(s)} / ${P(c)}`],[`Прибыль по сменам месяца`,g,h<0?`bad`:`good`])}
        <nav class="management-calendar-month" aria-label="Месяцы смен">
          ${a?`<a href="${p(a)}" aria-label="Предыдущий месяц">‹</a>`:`<span></span>`}
          <strong>${l(ht.format(new Date(t+`-01`)))}</strong>
          ${o?`<a href="${p(o)}" aria-label="Следующий месяц">›</a>`:`<span></span>`}
        </nav>
        <div class="management-calendar-grid" aria-label="Дни месяца">
          ${_t.map(e=>`<span class="management-calendar-weekday">${e}</span>`).join(``)}
          ${`<span aria-hidden="true"></span>`.repeat(n)}${m}
        </div>
        <div class="inline-actions"><a class="button secondary" href="#management">К вечеру</a>
          ${i.premises.current.id===`garage`?``:`<a class="management-back" href="#management/forecast">Спрос на неделю ›</a>`}</div>
      </section>
      ${f?`<section class="panel management-card" aria-labelledby="management-calendar-report">
        <h2 id="management-calendar-report" tabindex="-1">${l($.format(new Date(f.day)))}</h2>
        ${V([`Смен`,P(f.shifts)],[`Гостей`,P(f.guests)],[`Понравилось`,P(f.liked)],[`Не понравилось`,P(f.guests-f.liked)],[`Визитов постоянников`,P(f.regulars)],[`Прибыль`,f.profit?L(f.profit):F(0),f.profit<0?`bad`:`good`])}
        ${A?`<a class="button secondary" href="${p(t)}">К месяцу</a>`:``}
      </section>`:``}
    </div>`}function He(e){if(I)return``;let t=i.jobs.roles.map(e=>({...e,members:i.staff.filter(({hired:t,roleId:n})=>t&&n===e.id)})).filter(({members:e})=>e.length);return t.length?`<details class="management-transfer" data-staff-plan-panel><summary>Назначить команду на этот вечер</summary>
      <form data-staff-plan data-date="${l(e.day)}">
        ${t.map(({id:t,name:n,members:r})=>`<label for="staff-plan-${t}">${l(n)}</label>
          <select name="${t}" id="staff-plan-${t}">
            <option value="">Обычный состав</option>
            <option value="off"${e.staffPlan?.[t]===null?` selected`:``}>Выходной</option>
            ${r.map(n=>`<option value="${l(n.id)}"${e.staffPlan?.[t]===n.id?` selected`:``}>
              ${l(n.name)} · ${F(n.wage)}</option>`).join(``)}
          </select>`).join(``)}
        <button class="button secondary" type="submit">Сохранить состав</button>
      </form>
    </details>`:``}function Ue(e){return!i.priceBoard.length||I?``:`<details class="management-transfer" data-price-plan-panel>
      <summary>Цены на этот вечер${e.pricePlan?` · есть план`:``}</summary>
      <form data-price-plan data-date="${l(e.day)}">
        ${i.priceBoard.map(({id:t,name:n,current:r,options:i})=>`<label>${l(n)}
          <select name="${l(t)}"><option value="">Обычная цена · ${F(r)}</option>
            ${i.map(({price:n})=>`<option value="${n}"${e.pricePlan?.[t]===n?` selected`:``}>${F(n)}</option>`).join(``)}
          </select></label>`).join(``)}
        <button type="submit" class="button secondary">Сохранить цены на вечер</button>
      </form>
    </details>`}function We(e,t){let n=e.kitchenMenu;if(!n||I)return``;let r=n.options.find(({id:e})=>e===n.selected);return`<details class="management-transfer" data-kitchen-plan-panel>
      <summary>Кухня · ${l(r.name)}</summary>
      ${r.estimate?`<p>Заказы кухни и прибыль клуба с меню «${l(t.name)}».</p>
        <table aria-label="Сравнение меню кухни" data-forecast-kitchen>
          <thead><tr><th scope="col">Блюда</th><th scope="col">Заказы</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${n.options.map(({id:e,name:t,estimate:r})=>`<tr data-forecast-kitchen-menu="${l(e)}"${e===n.selected?` data-selected`:``}>
            <th scope="row">${l(t)}</th><td>${P(r.served)} из ${P(r.ordered)}</td>
            <td class="management-${r.profit>=0?`good`:`bad`}">${L(r.profit)}</td></tr>`).join(``)}</tbody>
        </table>`:`<p>На этот вечер повара нет в графике.</p>`}
      <form data-kitchen-plan data-date="${l(e.day)}">
        <label for="kitchen-plan-choice">Блюда на этот вечер</label>
        <select name="menu" id="kitchen-plan-choice">
          <option value="">Меню кухни по умолчанию</option>
          ${n.options.map(({id:e,name:t})=>`<option value="${l(e)}"${n.plan===e?` selected`:``}>${l(t)}</option>`).join(``)}
        </select>
        <button class="button secondary" type="submit">Сохранить меню кухни</button>
      </form>
    </details>`}function Ge({mixes:t},n){if(!t?.requested)return``;let r=new Map(i.flavors.brands.flatMap(({flavors:e})=>e).map(e=>[e.id,e])),a=t.requests.map(t=>{let{id:a,flavor:o,strengthName:s,count:c,exact:u}=t,d=r.get(o),f=!d&&o?.startsWith(`mix-`)&&i.flavors.totalFlavors<i.flavors.capacity,p=a===`season`?`#management/supply/flavors`:d?.available||f?`#management/supply/order/`+encodeURIComponent(o):null,m=p?`<a class="management-back" href="${l(p)}">${a===`season`?`Открыть полку`:`К позиции в заказе`} ›</a>`:``;return`<li data-forecast-mix="${l(a)}">
        <div><strong>${l(e({...d??{},...t}))}</strong>
          <small>${l(s)} · Точных ${P(u)} из ${P(c)}</small></div>
        ${!n&&u<c?m:``}
      </li>`}).join(``);return`<details class="management-fold" data-forecast-flavors>
      <summary>Ароматы на этот вечер · ${P(t.exact)} из ${P(t.requested)}</summary>
      <div class="management-card"><p>Попадания в запросы по текущим запасам.</p><ul class="management-forecast-mixes">${a}</ul></div>
    </details>`}function Ke(){if(!j)return`<section class="panel management-card"><h2>Прогноз недоступен</h2></section>`;let{day:e,place:t,days:n,preview:r}=j,a=n.find(e=>e.day===M)??n[0],o=a.menus.find(({id:e})=>e===a.tariff),s=e=>e?L(e):F(0),c=e=>`#management/forecast/`+(r?`branch/`+r.id+`/`:``)+e,u=e=>e>=0?`good`:`bad`;return`<div class="management-list management-week-forecast">
      <section class="panel management-card" aria-labelledby="week-venue">
        <h2 id="week-venue">${l(t.name)}</h2>
        <p>${l(t.district)} · ${l(t.rhythm)}</p>
        ${r?`<p data-branch-preview="${l(r.id)}">Открытие ${F(r.total)} · аренда за смену ${F(r.rent)}.</p>
          <p>Прогноз с начальными запасами, ценами и командой филиала.</p>
          <div class="management-transfer"><label for="branch-preview-picker">Сравнить другое помещение</label>
          <select id="branch-preview-picker" data-branch-preview-picker>${i.locations.offers.map(({id:e,name:t})=>`<option value="${l(e)}"${e===r.id?` selected`:``}>${l(t)}</option>`).join(``)}</select></div>`:`<p>Расчёт использует текущие запасы и цены. Для каждого вечера учтены выбранные меню и команда.</p>`}
        <table aria-label="Прогноз по дням">
          <thead><tr><th scope="col">Вечер</th><th scope="col">Гостей</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${n.map(t=>{let n=t.menus.find(({id:e})=>e===t.tariff),r=t.kitchenMenu?.options.find(({id:e})=>e===t.kitchenMenu.plan);return`<tr data-forecast-day="${l(t.day)}"${t.day===a.day?` data-selected`:``}>
              <th scope="row"><a href="${c(t.day)}"${t.day===a.day?` aria-current="date"`:``}>
                <span><time datetime="${l(t.day)}">${t.day===e?`Сегодня`:l(gt.format(new Date(t.day)))}</time>
                ${t.weather||t.plan?`<small class="management-week-menu">${t.weather?`<span data-forecast-weather="${l(t.weather.id)}">${l(t.weather.label)}</span>`:``}${t.weather&&t.plan?` · `:``}
                  ${t.plan?`<span data-planned-menu>${l(n.name)}</span>`:``}</small>`:``}
                ${r?`<small class="management-week-menu" data-planned-kitchen>${l(r.name)}</small>`:``}
                ${t.groupBooking?`<small class="management-week-menu">Бронь на ${P(t.groupBooking.seats)}</small>`:``}</span></a></th>
              <td>${P(n.guests)}</td><td class="management-${u(n.profit)}">${s(n.profit)}</td></tr>`}).join(``)}</tbody>
        </table>
      </section>
      <section class="panel management-card" data-forecast-selected="${l(a.day)}" aria-labelledby="management-plan-day">
        <h2 id="management-plan-day" tabindex="-1">${l($.format(new Date(a.day)))}</h2>
        ${be(a.weather)}
        ${!r&&i.returningFromQueue?.day===a.day?`<p data-planned-queue-return>${i.returningFromQueue.members?`Резерв из очереди · `+l(i.returningFromQueue.members.map(e=>e.name).join(`, `)):`Из вчерашней очереди придут `+P(i.returningFromQueue.guests)+` гостя`}.</p>`:``}
        ${a.groupBooking?`<p data-planned-group><strong>${l(a.groupBooking.title)}</strong> · ${P(a.groupBooking.seats)} гостей по брони.
          ${a.groupBooking.missing.length?l(a.groupBooking.missing[0]):`Условия по прогнозу выполнены.`}</p>`:``}
        ${V([`Хотят прийти`,P(o.demand)],[`Мест в зале`,P(o.capacity)],[`Не хватит мест`,P(o.turnedAway)],[`Средняя подача`,P(o.minutes)+` мин`])}
        ${!r&&a.day===i.day&&i.marketing?`<a class="management-back" href="#management/marketing">Реклама и отзывы ›</a>`:``}
        ${Ge(a,r)}
        ${a.team.length||a.staffPlan?`<p data-planned-staff>${a.team.length?l(a.team.join(`, `)):`Ведёшь смену сам`}
          · Оплата команды ${F(o.wages)}</p>`:``}
        <table aria-label="Сравнение меню" data-forecast-menus>
          <thead><tr><th scope="col">Меню</th><th scope="col">Довольны</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${a.menus.map(({id:e,name:t,guests:n,liked:r,profit:i})=>{let o=e===`mixed`?`${F(a.prices.economy)} / ${F(a.prices.premium)}`:F(a.prices[e]);return`<tr data-forecast-menu="${e}"${e===a.tariff?` data-selected`:``}>
              <th scope="row">${l(t)}<small class="management-week-menu">${l(o)}</small></th><td>${P(r)} из ${P(n)}</td>
              <td class="management-${u(i)}">${s(i)}</td></tr>`}).join(``)}</tbody>
        </table>
        ${r||I?``:`<div class="management-transfer">
          <form data-menu-plan data-date="${l(a.day)}">
            <label for="menu-plan-choice">Меню на этот день</label>
            <select id="menu-plan-choice" name="tariff">
              <option value="">Обычное меню клуба</option>
              ${a.menus.map(({id:e,name:t})=>`<option value="${e}"${e===a.plan?` selected`:``}>${l(t)}</option>`).join(``)}
            </select>
            <button type="submit" class="button primary">Сохранить план</button>
          </form>
        </div>`}
        ${r?``:Ue(a)}
        ${r?``:He(a)}
        ${r?``:We(a,o)}
        ${!r&&i.priceBoard.length?`<a class="button secondary" href="#management/prices">К ценам меню</a>`:``}
      </section>
    </div>`}function qe(e){let t=i.premises.current;return`<article class="panel management-card management-complaint" data-complaint="${l(e.cause)}" aria-labelledby="management-complaint-title">
      <div class="management-complaint-cover">${c(N(t.id),{sizes:`560px`})}</div>
      <h2 id="management-complaint-title" tabindex="-1">${l(e.title)}</h2>
      <div class="management-complaint-voice">
        <blockquote><p>${l(e.voice)}</p><footer>${l(e.guest)}</footer></blockquote>
      </div>
      ${e.manager?`<p>Управляющий в смене · <strong>${l(e.manager)}</strong></p>`:`<p>Ты подходишь к столику как управляющий.</p>`}
      <p>Выбери ответ, чтобы завершить смену.</p>
      <div class="management-complaint-choices" role="group" aria-label="Решение управляющего">
        ${e.choices.map(({id:t,label:n,cost:r,recovered:i,available:a,delegatedLabel:o})=>`<button type="button" class="management-menu-option management-complaint-choice" data-action="management-complaint"
            data-case-id="${l(e.id)}" data-choice="${l(t)}"${a?``:` aria-disabled="true"`}>
            <span><strong>${l(n)}</strong><b>${r?F(r):`Без расходов`}</b></span>
            ${o?`<small>${l(o)}</small>`:``}
            <small>${a?`Изменят мнение `+P(i)+` из `+P(e.table)+`.`:`Не хватает денег в кассе.`}</small>
          </button>`).join(``)}
      </div>
    </article>`}function Je(){let e=i.groupBooking;if(!e)return``;let{id:t,accepted:n,day:r,organizer:a,title:o,text:s,requirement:c,fee:u,preparation:d,estimate:f,repeat:p}=e,m=Q.format(new Date(r));return`<details class="management-fold" data-group-booking="${n?`confirmed`:`offer`}"${p&&!n?` open`:``}>
      <summary>${p?`Повторная бронь`:`Групповая бронь`} · ${l(m)}</summary>
      <div class="management-card">
        <h3>${l(o)}</h3><p><q>${l(s)}</q> · ${l(a)}</p>
        <p>${l(c)}</p>
        ${V([`За выполнение`,F(u)],[`Подготовка`,F(d)],[`Прибыль смены по прогнозу`,L(f.profit),f.profit>=0?`good`:`bad`])}
        ${f.missing.length?`<ul class="management-group-warnings">${f.missing.map(e=>`<li>${l(e)}</li>`).join(``)}</ul>`:`<p class="management-good">Прогноз соответствует условиям.</p>`}
        <button type="button" class="button ${n?`secondary`:`primary`}" data-action="management-group-booking"
          data-item="${l(t)}" data-enabled="${!n}">${n?`Отменить бронь`:`Принять групповую бронь`}</button>
        ${n?` <a class="management-back" href="#management/forecast/${l(r)}">План на этот вечер ›</a>`:``}
      </div>
    </details>`}function Y(){if(i.complaint)return qe(i.complaint);if(i.liveClock||i.service)return`<div class="management-dashboard">
      <p>В зале идёт смена. Вернись к гостям, чтобы закончить её.</p>
      <a class="button primary" href="#room/business">Продолжить смену</a>
    </div>`;let e=i.forecast,t=i.awards,n=i.supplies?.offers.find(({id:e})=>e===i.supplies.selection),r=e.profit===0?`По прогнозу выручка покроет расходы.`:`${e.profit>0?`Ожидаемая прибыль`:`Возможный убыток`} ${F(Math.abs(e.profit))}.`;return`<div class="management-dashboard">
      <section class="management-forecast" aria-labelledby="management-forecast">
        <h2 id="management-forecast">Если открыть клуб сейчас</h2>
        <p>Гостей ожидается <strong>${P(e.guests)}</strong>. ${l(r)}</p>
        ${i.openingBudget?k(i,{e:l,count:P,money:F}):`<button type="button" class="button primary management-start" data-action="management-shift" data-quick="true" data-day="${l(i.day)}">Открыть двери · ${f(i.shiftSeconds??i.shiftMinutes*60)}</button>`}
        ${i.marketing?`<a class="management-back" href="#management/marketing">Выбрать рекламу ›</a>`:``}
        ${i.premises.current.id===`garage`?``:`<a class="management-back" href="#management/forecast">Спрос на неделю ›</a>`}
      </section>
      <div class="management-shift-options">
      ${Je()}
      <details class="management-fold" data-shift-settings="menu">
        <summary id="management-menu">Изменить цены</summary>
        <div class="management-menus" role="group" aria-labelledby="management-menu">
          <p class="body-copy">Посмотри, как цена повлияет на число гостей и прибыль.</p>
          ${i.menuPlan?`<p class="management-plan-effect" data-current-menu-plan>Меню запланировано на сегодня.
            <a href="#management/forecast/${l(i.day)}">План недели ›</a></p>`:``}
          ${i.menu.map(e=>`<button type="button" class="management-menu-option" data-action="management-menu"
            data-item="${l(e.id)}" aria-pressed="${i.tariff===e.id}" aria-disabled="${i.tariff===e.id}">
            <span><strong>${l(e.name)}</strong><b>${e.prices?e.prices.map(({price:e})=>F(e)).join(` · `):F(e.price)}</b></span>
            <small>${l(e.description)}</small>
            ${e.estimate?`<span class="management-menu-estimate">
              <small>Гости ${P(e.estimate.guests)}</small><small>Довольны ${P(e.estimate.liked)}</small>
              <small class="management-${e.estimate.profit>=0?`good`:`bad`}">${L(e.estimate.profit)}</small>
              ${e.estimate.turnedAway>0?`<small>Без места ${P(e.estimate.turnedAway)}</small>`:``}
              ${e.awardScore==null?``:`<small class="management-menu-award">Премии ${P(e.awardScore)} / 100</small>`}</span>`:``}
          </button>`).join(``)}
          ${i.priceBoard?.length?`<a class="management-back management-cash-link" href="#management/prices">Установить свои цены <span aria-hidden="true">›</span></a>`:``}
        </div>
      </details>
      <details class="management-fold" data-shift-settings="forecast"><summary>${i.booking?`Проверить бронь и прогноз`:`Проверить прогноз`}</summary>
        <div class="management-card">
          ${z(e.name)}
          <p>${l(e.description)}</p><p>${l(i.premises.current.district.rhythm)}</p>
          ${be(e.weather)}
          ${V([`Мест`,P(e.capacity)],[`Одобрят`,`${P(e.liked)} из ${P(e.guests)}`,`good`],[`Не хватит мест`,P(e.turnedAway)])}
          ${h(i.booking,{e:l,count:P,capacity:e.capacity},!0)}
          <div class="management-service-links">
            <a href="#management/supply/flavors"><small>Точные миксы</small><strong>${P(e.mix.exact)} из ${P(e.mix.requested)}</strong></a>
            <a href="#management/supply/station"><small>Подача</small><strong>${P(e.serving.minutes)} мин</strong></a>
          </div>
          ${K(e)}
          <details class="management-investment"><summary>Заказы по крепости</summary>
            <div class="management-investment-body">${ke(e,!0)}
            <a class="management-back" href="#management/supply/order">Пополнить запас ›</a></div></details>
          ${i.weeklyGoal?`<a class="management-back" href="#management/weekly">Задача недели
            ${i.weeklyGoal.selected?` · `+P(i.weeklyGoal.dates.length)+` из `+P(i.weeklyGoal.daysNeeded):``}
            <span aria-hidden="true">›</span></a>`:``}
          ${t?.nextShift?`<a class="management-back" href="#management/awards">
            Зачётный вечер · прогноз ${P(t.nextShift.score)} из 100 <span aria-hidden="true">›</span></a>`:``}
          ${t?.countedToday?`<a class="management-back" href="#management/awards">Сегодняшний результат в зачёте <span aria-hidden="true">›</span></a>`:``}
          ${e.supplyOrder?`<a class="management-back" href="#management/supply/stock">
            Расходники · ${l(e.supplyOrder.supplier)} <span aria-hidden="true">›</span></a>`:``}
          ${n?.documents===!1?`<p class="management-risk-text">При изъятии партии прогноз прибыли ${L(n.estimate.inspectedProfit)}.</p>`:``}
          ${(e.inspections??[]).map(e=>`<p data-planned-inspection>Плановый визит · ${l(e.title)}.
            ${e.cost?`В прогнозе учтено ${F(e.cost)}. <a class="management-back" href="${l(e.href)}">${l(e.actionLabel)} ›</a>`:`Зал готов.`}</p>`).join(``)}
          ${G(e)}
        </div>
      </details>
      ${i.shifts?`<details class="management-fold" data-shift-settings="history"><summary>Что было в прошлые смены</summary>
        <div class="management-card">
          ${i.lastShift?`<a class="management-back management-cash-link" href="#management/report">Итоги последней смены</a>`:``}
          ${De()}
          ${i.journal.length>1?`<details class="panel management-card management-journal"><summary>Журнал вечеров</summary><ol>
            ${i.journal.slice(1).map(e=>`<li><div><strong>№${P(e.number)} · ${l(e.name)}</strong>
              <small>${P(e.guests)} гостей · ${P(e.liked)} довольны</small></div><b>${L(e.profit)}</b></li>`).join(``)}
          </ol></details>`:``}
          <a class="management-back management-cash-link" href="#management/calendar">Календарь смен</a>
        </div></details>`:``}
      </div>
    </div>`}function Ye(){let e=i.priceBoard??[];if(!e.length)return`<article class="panel management-card">
      <p>Свои цены можно установить после первой аренды.</p>
      <a class="button primary" href="#room/business">Вернуться в гараж</a>
    </article>`;let t=e.find(({id:e})=>e===(me??i.tariff))??e[0],n=I;return`<section class="management-price-board" aria-label="Цены за кальян">
      <nav class="management-award-tabs management-price-tabs" aria-label="Тарифы">
        ${e.map(({id:e,name:n})=>`<a href="#management/prices/${e}"${e===t.id?` aria-current="page"`:``}>${l(n)}</a>`).join(``)}
      </nav>
      <article class="panel management-card" data-price-board="${l(t.id)}">
        <h2>Цена за кальян</h2>
        <p>Сравнение обычных цен для меню «${l(t.menu)}».</p>
        ${t.planned==null?``:`<p data-active-planned-price>На сегодня в плане ${F(t.planned)}.
          <a href="#management/forecast/${l(i.day)}">Изменить цену вечера ›</a></p>`}
        ${n?`<p class="management-risk-text">Цены можно выбрать после закрытия смены.</p>`:``}
        <div class="management-menus" role="group" aria-label="Доступные цены">
          ${t.options.map(({price:e,estimate:{guests:r,demand:i,liked:a,profit:o}})=>{let s=e===t.current;return`<button type="button" class="management-menu-option management-price-option" data-action="management-menu-price"
              data-item="${l(t.id)}" data-total="${e}" aria-pressed="${s}" aria-disabled="${n||s}">
              <span><strong>${F(e)}</strong>${s?`<small>Обычная цена</small>`:``}</span>
              <span class="management-menu-estimate"><small>Довольны ${P(a)} из ${P(r)}</small>
                ${i>r?`<small>Без места ${P(i-r)}</small>`:``}
                <small class="management-${o<0?`bad`:`good`}" data-price-profit>Прибыль ${L(o)}</small></span>
            </button>`}).join(``)}
        </div>
      </article>
    </section>`}function Xe(e,t){let n=i.equipmentTransfers?.recipients[e.id];if(!n?.length)return``;let r=n.filter(({reason:e})=>!e);return`<details class="management-transfer" data-equipment-move="${l(e.id)}">
      <summary>Перевезти в другой зал</summary>
      ${r.length?`<form data-equipment-transfer data-from="${l(i.locations.activeId)}" data-kind="${t}" data-item="${l(e.id)}">
        <label>Куда
          <select name="to" required><option value="">Выбрать заведение</option>
            ${r.map(({id:e,name:t})=>`<option value="${l(e)}">${l(t)}</option>`).join(``)}
          </select>
        </label>
        <button type="submit" class="button secondary">Перевезти</button>
      </form>`:n.every(({reason:e})=>e===n[0].reason)?`<p>${l(n[0].reason)}</p>`:`<ul>${n.map(({name:e,reason:t})=>`<li>${l(e)} · ${l(t)}</li>`).join(``)}</ul>`}
    </details>`}function X(e){let t=i.equipmentTransfers?.last;if(t?.kind!==e)return``;let n=t.direction===`out`;return`<aside class="panel management-card management-transfer" data-equipment-transfer-receipt tabindex="-1">
      <strong>${n?`Инвентарь отправлен`:`Инвентарь получен`}</strong>
      <p>${l(t.name)} · ${n?`в`:`из`} «${l(t.club)}»</p>
      ${n?`<button type="button" class="button secondary" data-action="management-select-location" data-item="${l(t.location)}"
        data-location-destination="room">Перейти в этот зал</button>`:`<a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>`}
    </aside>`}function Ze(){let e=i.roomDecor?.some(({slot:e,id:t})=>e===`table`&&t===`hookah-starter`),n=(e,t)=>`<button type="button" class="button secondary" data-action="decor-place"
      data-slot="table" data-item="${l(e)}" aria-label="${l(`Поставить «`+t+`» на столик`)}">Поставить на столик</button>`,r=(e,t)=>`<li${e.id===t.bestOffer?` data-best-price`:``}><div><strong>${l(e.supplier)}</strong>
      ${e.id===t.bestOffer?`<small class="management-good">Самая низкая цена с учётом доставки</small>`:``}
      <p>${F(e.price)} за модель · ${l(e.deliveryLabel)}${e.delivery?` ${F(e.delivery)}`:``}</p>
      <small>Гарантия ${P(e.warrantyMonths)} мес. · На складе ${P(e.stock)}</small></div>
      ${e.available?`<button type="button" class="button secondary" data-action="management-buy" data-item="${l(e.id)}"
        data-day="${l(i.day)}" data-total="${e.total}" aria-label="Купить ${l(t.name)} у поставщика ${l(e.supplier)} за ${F(e.total)}">Купить за ${F(e.total)}</button>`:`<div class="management-offer-total"><strong>Итого ${F(e.total)}</strong>
          <small>${e.total>i.balance?`Не хватает `+F(e.total-i.balance):l(e.reason)}</small></div>`}</li>`;return`<section class="management-list" aria-label="Модели и поставщики">
      ${i.bowls?U:``}
      ${X(`hookah`)}
      ${i.starterGear?`<article class="panel management-card management-current-gear" data-equipment="hookah-brass">
        <header class="management-model">${t(`hookah-starter`)}<div>${z(`Старый кальян`)}
          <p>Колба из старой банки, шланг держится на изоленте. Достался вместе с гаражом.</p></div></header>
        ${e?`<p class="management-good" data-model-equipped tabindex="-1">Стоит на столике</p>`:n(`hookah-brass`,`Старый кальян`)}
      </article>`:``}
      ${i.equipment.map(e=>{let i=e.offers.find(({id:t})=>t===e.bestOffer),a=i?`Прогноз при покупке за `+F(i.total):`Прогноз после установки`;return`<article class="panel management-card" data-equipment="${l(e.id)}">
        <header class="management-model">${t(e.id)}
          <div><span>${l(e.brand)}</span>${z(e.name)}<p>${l(e.description)}</p></div></header>
        ${e.presentationRate?`<p class="management-plan-effect" data-presentation-rate>Дополнительная подача · ${F(e.presentationRate)} за заказ
          ${e.presentation?`<br>По прогнозу ${P(e.presentation.orders)} заказов на ${F(e.presentation.revenue)}`:``}</p>`:``}
        ${Se(e.estimate,a)}
        ${e.owned?`<footer class="management-purchased"><div><strong>В клубе · ${P(e.quantity)} шт.</strong>
          <p>${l(e.purchase.supplier)} · ${e.warrantyDays>0?`гарантия ещё `+P(e.warrantyDays)+` дн.`:`гарантия закончилась`}</p>
          ${e.equipped?`<p class="management-good" data-model-equipped tabindex="-1">Стоит на столике</p>`:``}</div>
          ${e.equipped?`<a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>`:n(e.id,e.name)}</footer>
          <details class="management-fold"><summary>Купить ещё один</summary><ol class="management-offers">
            ${e.offers.map(t=>r(t,e)).join(``)}</ol></details>
          ${Xe(e,`hookah`)}`:`<ol class="management-offers">
          ${e.offers.map(t=>r(t,e)).join(``)}
        </ol>`}
      </article>`}).join(``)}
    </section>`}function Qe(){return i.bowls?`<section class="management-list" aria-label="Чаши клуба">${U}
      ${X(`bowl`)}
      ${i.bowls.options.map(e=>`<article class="panel management-card" data-bowl-item="${l(e.id)}">
        <header class="management-model">
          <i class="management-bowl" data-visual="${l(e.visual)}" aria-hidden="true"></i>
          <div><span>${l(e.brand)}</span>${z(e.name)}<p>${l(e.description)}</p></div></header>
        <p class="management-plan-effect">${l(e.effectText)}</p>
        ${e.supplier?`<p>${l(e.supplier)} · ${F(e.price)}</p>`:``}
        ${e.equipped?`<p class="management-good">Стоит на кальяне</p>`:e.owned?`<button type="button" class="button secondary" data-action="management-equip-bowl" data-item="${l(e.id)}">Поставить</button>`:e.available?`<button type="button" class="button secondary" data-action="management-buy-bowl" data-item="${l(e.id)}"
              data-total="${e.price}" data-quote="${l(e.quote)}">Купить за ${F(e.price)}</button>`:`<p class="management-unavailable">${l(e.reason)}</p>`}
        ${e.purchase?Xe(e,`bowl`):``}
      </article>`).join(``)}
    </section>`:Ze()}function $e(){if(!i.supplies)return Ze();let{selection:e,offers:t}=i.supplies,n=t=>{let n=t.documents===!1;return`<article class="panel management-card management-supply-option" data-supply-option="${l(t.id)}"${n?` data-risk`:``}>
        <div class="management-title-row">${z(t.name)}${t.supplier?`<span>${l(t.supplier)}</span>`:``}</div>
        <p>${l(t.description)}</p>
        ${n?V([`Партия`,P(t.stock)+` ед.`],[`За единицу`,F(t.unitPrice)],[`Вся партия с доставкой`,F(t.stock*t.unitPrice+t.fee)],[`Прибыль при изъятии`,L(t.estimate.inspectedProfit),t.estimate.inspectedProfit>=0?`unavailable`:`bad`]):t.supplier?V([`Партия на гостей`,P(t.stock)],[`Скидка на гостя`,F(t.discount)],[`Получение партии`,F(t.fee)],[t.estimate.netSavings>=0?`Экономия за вечер`:`Доплата за вечер`,F(Math.abs(t.estimate.netSavings)),t.estimate.netSavings>=0?`good`:`bad`]):``}
        ${V([`Довольны по прогнозу`,P(t.estimate.liked)],[n?`Прибыль без изъятия`:`Прибыль по прогнозу`,L(t.estimate.profit),t.estimate.profit>=0?`good`:`bad`])}
        ${t.estimate.cashShortfall?`<p class="management-risk-text">Для запаса на проверку нужно ещё ${F(t.estimate.cashShortfall)}.</p>`:``}
        <button type="button" class="button ${e===t.id?`secondary`:`primary`}" data-action="management-supplies"
          data-item="${l(t.id)}" data-quote="${l(t.quote)}" aria-pressed="${e===t.id}" aria-disabled="${e===t.id}">
          ${e===t.id?`Выбрано на вечер`:`Выбрать на вечер`}</button>
      </article>`};return`<section class="management-list" aria-label="Расходники клуба">${U}
      <article class="panel management-card management-supply-overview">
        <h2>Расходники на вечер</h2>
        <p>Расходы попадут в чек смены. Сверх партии действует обычная цена.</p>
      </article>
      <h2 class="management-section-heading">С документами</h2>
      ${t.filter(({documents:e})=>e).map(n).join(``)}
      <div class="management-section-heading"><h2>Без документов</h2>
        <p>Вероятность игровой проверки в этом районе · ${P(i.premises.current.district.inspectionRate)}%. При проверке изымут всю партию и придётся оплатить замену.</p></div>
      ${t.filter(({documents:e})=>!e).map(n).join(``)}
    </section>`}function et(){return`<section class="management-list" aria-label="Улучшения зала">
      ${Me(i.station.damage,W)}
      ${_e(i,l)}
      ${ue(i.standards,l)}
      ${xe(i,I,{e:l,count:P,money:F,investment:Se})}
      <details class="panel management-card room-furnishings">
        <summary>Декор <small>Установлено ${i.furnishings?.filter(({installed:e})=>e).length??0} / ${i.furnishings?.length??0}</small></summary>
        <ul>${(i.furnishings??[]).map(({id:e,name:t,note:n,cost:r,installed:a})=>`<li>
          <div><strong>${l(t)}</strong><small>${l(n)}</small></div>
          ${a?`<span>В зале</span>`:`<button class="button secondary" type="button" data-action="management-upgrade" data-item="${l(e)}"
            aria-label="Купить ${l(t)} за ${F(r)}"${r>i.balance||I?` disabled`:``}>${F(r)}</button>`}</li>`).join(``)}</ul>
        <a class="management-back" href="#room/business/walk">Посмотреть зал ›</a>
      </details>
      <article class="panel management-card">
        ${z(`Кухня`)}
        <p>${i.kitchen.current?l(i.kitchen.current.name):`Добавь горячие закуски к меню клуба.`}</p>
        <a class="button secondary" href="#management/interior/kitchen">Кухня и повар</a>
      </article>
      ${rt()}
      ${Z()}
      <a class="button secondary management-link" href="#decor/club">Оформить зал</a>
    </section>`}function tt(){let{current:e,next:t,cook:n,menu:r}=i.kitchen,a=i.forecast.kitchen,o=i.staff.filter(({hired:e,roleId:t})=>e&&t===`cook`),s=o.find(({id:e})=>e===n?.id),c=I,u=s?i.uniform.current.care:0,d=a&&[[`Выручка`,a.revenue],[`Продукты`,-a.ingredients],[`Ставка повара`,-(s?.wage??0)],[`Содержание кухни`,-a.upkeep],...u?[[`Уход за формой повара`,-u]]:[]],f=d?.reduce((e,[,t])=>e+t,0);return`<section class="management-list" aria-label="Оборудование и работа кухни">
      ${e?`<article class="panel management-card" data-kitchen="${l(e.id)}" tabindex="-1">
        ${z(e.name)}<p>${l(a?.menu??e.menu)}</p>
        ${s?`<div class="management-person management-kitchen-cook">
          ${T(s,i.uniform.current.id)}
          <div><small class="management-good">Повар в графике</small><strong>${l(s.name)}</strong>
            <small>${P(s.stars)} из 5 звёзд · ${F(s.wage)} за смену</small></div>
        </div>`:`<p>Кухня закрыта, пока повара нет в смене.</p>`}
        ${s?V([`Заказы по прогнозу`,`${P(a.served)} из ${P(a.ordered)}`],[`Результат кухни`,L(f),f<0?`bad`:`good`]):``}
        ${r?.plan?`<p class="management-plan-effect" data-current-kitchen-plan>Блюда запланированы на сегодня.</p>`:``}
        ${r&&!c?`<details class="management-investment" data-kitchen-menu>
          <summary>Меню кухни · ${l(r.options.find(({id:e})=>e===r.selected).name)}</summary>
          <div class="management-choices management-investment-body">${r.options.map(({id:e,name:t,description:n,estimate:i})=>{let a=e===r.selected;return`<button type="button" class="management-menu-option" data-action="management-kitchen-menu" data-item="${l(e)}"
              aria-pressed="${a}" aria-disabled="${a}"><strong>${l(t)}</strong><small>${l(n)}</small>
              ${i?`<span class="management-menu-estimate"><small>${P(i.served)} из ${P(i.ordered)} заказов</small>
                <small>Выручка кухни ${F(i.revenue)}</small><small>Прибыль клуба ${L(i.profit)}</small></span>`:``}</button>`}).join(``)}</div>
        </details>`:``}
        <details class="management-breakdown"><summary>Доходы и расходы кухни</summary><dl>
          ${[...d,[`Итого по кухне`,f]].map(([e,t])=>`<div><dt>${l(e)}</dt><dd>${L(t)}</dd></div>`).join(``)}
        </dl></details>
        ${!c&&!s?o.length?`<div class="management-cook-controls">
          ${o.map(({id:e,name:t})=>`<button type="button" class="button primary" data-action="management-staff-schedule"
            data-item="${l(e)}" data-enabled="true">${l(t)} · в смену</button>`).join(``)}</div>`:`<a class="button primary" href="#management/team/jobs/cook">Найти повара</a>`:``}
        <div class="inline-actions">
          <a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>
          ${s?`<a class="button secondary" href="#management/team">График</a>`:``}
          ${c?``:`<a class="button secondary" href="#management/forecast/${l(i.day)}">Меню по дням</a>`}
        </div>
      </article>`:``}
      ${t?`<article class="panel management-card" data-kitchen-offer="${l(t.id)}">
        ${z(t.name)}
        <p>${l(t.menu)}. Содержание ${F(t.upkeep)} за смену.</p>
        ${t.estimate?.kitchenOrders==null?`<p>Для работы кухни нужен повар.</p>`:V([`Заказов за смену`,`${P(a?.served??0)} → ${P(t.estimate.kitchenOrders)}`],[`Изменение прибыли клуба`,L(t.estimate.profitDelta),t.estimate.profitDelta<0?`bad`:`good`])}
        ${c?`<p>Оборудование можно установить после смены.</p>`:t.available?`<button type="button" class="button primary" data-action="management-kitchen" data-item="${l(t.id)}" data-total="${t.price}">
            ${e?`Расширить за `:`Оборудовать за `}${F(t.price)}</button>`:`<p class="management-unavailable">${l(t.reason)}</p>`}
      </article>`:``}
    </section>`}function nt(){let e=i.staff.filter(({onDuty:e})=>e),t=[e.find(({roleId:e})=>e!==`cook`),e.find(({roleId:e})=>e===`cook`)].filter(Boolean);t.length||t.push({id:`wardrobe-waiter`,roleId:`waiter`});let n=I;return`<section class="management-list management-wardrobe-list" aria-label="Комплекты формы команды">
      ${n?`<p class="management-facility-note">Сменить форму можно после закрытия смены.</p>`:``}
      ${i.uniform.options.map(r=>{let{guests:i,liked:a,profit:o,kitchenOrders:s}=r.estimate;return`<article class="panel management-card management-wardrobe" data-uniform-option="${l(r.id)}"${r.installed?` data-uniform-equipped`:``} tabindex="-1">
          <div class="management-wardrobe-header">
            <div>${z(r.name)}${r.installed?`<small class="management-good">Выбрано</small>`:``}</div>
            <div class="management-uniform-preview">${t.map(e=>T(e,r.id)).join(``)}</div>
          </div>
          ${r.id===`personal`?``:`<p>${l(r.description)}</p>`}
          ${V([`Довольны по прогнозу`,`${P(a)} из ${P(i)}`],[`Прибыль клуба`,L(o),o<0?`bad`:`good`])}
          <p class="management-wardrobe-cost"><span>Уход <strong>${F(r.shiftCare)}</strong> за смену</span>
            ${s==null?``:`<span>Заказы кухни <strong>${P(s)}</strong></span>`}</p>
          ${r.installed&&e.length?`<a class="management-back" href="#room/business/walk">Посмотреть команду в зале ›</a>`:r.installed||n?``:r.available?`<button type="button" class="button secondary" data-action="management-uniform" data-item="${l(r.id)}" data-total="${r.cost}">
                ${r.owned?`Надеть комплект`:`Купить за `+F(r.cost)}</button>`:`<p class="management-unavailable">Нужно ${F(r.cost)}. Не хватает денег в кассе.</p>`}
        </article>`}).join(``)}
    </section>`}function rt(){if(!i.premises)return``;let{current:e,next:t,offers:n=t?[t]:[]}=i.premises,r=n.some(({specialty:e})=>e);return`<article class="panel management-card management-leases">
      <div class="management-title-row">${z(e.name)}<a class="management-back" href="#room/business/walk">Посмотреть ›</a></div>
      <p>${l(e.description)}</p>
      <p>${l(e.district.name)} · ${l(e.district.guests)}</p>
      ${e.specialty?`<p class="management-property-specialty">${l(e.specialty)}</p>`:``}
      ${V([`Мест в помещении`,P(e.baseSeats)],[`Аренда за вечер`,F(e.rent)])}
      ${n.length?`${r?`<details class="management-fold management-lease-choices">
        <summary>Сравнить помещения · ${P(n.length)}</summary>`:`<h3>Варианты переезда</h3>`}
        <div class="management-lease-offers">
        ${n.map(e=>`<section class="management-lease-offer" data-premises-offer="${l(e.id)}">
          <header class="management-lease-preview${e.specialty?` management-lease-preview--large`:``}">
            ${c(e.style??N(e.id),{sizes:e.specialty?lt:`100px`,lazy:r})}
            <div><h4>${l(e.name)}</h4>${e.specialty?`<p>${l(e.district.name)} · ${l(e.district.rhythm)}</p>`:``}</div>
          </header>
          <p>${l(e.description)}</p>
          ${e.specialty?`<p class="management-property-specialty">${l(e.specialty)}</p>`:``}
          ${V([`Залог`,F(e.total)],[`Аренда за вечер`,F(e.rent)],[`Мест в помещении`,P(e.baseSeats)],[`Смены для переезда`,`${P(Math.min(i.shifts,e.minShifts))} из ${P(e.minShifts)}`])}
          ${e.estimate?`<p class="management-lease-estimate">Прогноз при текущем меню
            <span>${P(e.estimate.guests)} гостей · ${P(e.estimate.liked)} довольны · ${L(e.estimate.profit)}</span></p>`:``}
          ${e.available?`<button type="button" class="button primary" data-action="management-lease" data-item="${l(e.id)}"
            data-day="${l(e.day)}" data-total="${e.total}">Арендовать за ${F(e.total)}</button>`:`<p>${l(e.reason)}</p>`}
        </section>`).join(``)}
      </div>${r?`</details>`:``}`:``}
    </article>`}function Z(){let e=i.progression;if(!e)return``;let{stage:t,expansion:n,establishment:r,milestones:a,secondRoomPlan:o}=e,s=e=>`<ul class="management-goals">${e.map(({label:e,current:t,target:n,met:r})=>`<li><span class="management-${r?`good`:`unavailable`}" aria-hidden="true">${r?`✓`:`○`}</span>
      <span>${l(e)}</span><strong>${P(t)} / ${P(n)}</strong></li>`).join(``)}</ul>`;return`<article class="panel management-card management-growth">
      <div class="management-title-row">${z(t.name)}<span>Развитие заведения</span></div>
      ${t.id===`starter`?`<h3>Стать клубом района</h3>${s(r.requirements)}`:``}
      <h3 tabindex="-1" data-expansion-focus>${n.open?`Второй зал открыт`:`Открыть второй зал`}</h3>
      ${n.open?`<a class="button secondary" href="#room/second">Посмотреть второй зал</a>
        ${o?`<div class="management-second-room">
          <h3 id="management-second-room-plan">Как работает зал</h3>
          <p>Режим сохраняется для следующих смен.</p>
          <div class="management-menus" role="group" aria-labelledby="management-second-room-plan">
            ${o.options.map(({id:e,name:t,description:n,extraSeats:r,shiftCost:i,estimate:a})=>{let s=e===o.selected;return`<button type="button" class="management-menu-option" data-action="management-second-room" data-item="${e}"
                aria-pressed="${s}" aria-disabled="${s}">
                <span><strong>${l(t)}</strong><b>${F(i)} за вечер</b></span>
                ${n?`<small>${l(n)}</small>`:``}
                <span class="management-menu-estimate"><small>Мест ${P(a.capacity)}${r?` (+${P(r)})`:``}</small>
                  <small>Гостей ${P(a.guests)}</small><small>Довольны ${P(a.liked)}</small>
                  <small class="management-${a.profit>=0?`good`:`bad`}">${L(a.profit)}</small></span>
              </button>`}).join(``)}
          </div>
        </div>`:``}`:`<p>+${P(n.extraSeats)} мест за вечер · ${F(n.shiftCost)} за полную посадку</p>${s(n.requirements)}
        ${n.available?`<button type="button" class="button primary" data-action="management-expand" data-total="${n.cost}">Открыть за ${F(n.cost)}</button>`:`<p>${F(n.cost)} на открытие · ${l(n.reason)}</p>`}`}
      <div class="inline-actions management-certificates">
        <a class="button secondary" href="#management/certificates">Сертификаты клуба</a>
        ${a?.establishedDay?B(`district-club`,`Сертификат клуба района`):``}
        ${a?.secondRoomDay?B(`second-room`,`Сертификат второго зала`):``}
      </div>
    </article>`}function it(){let e=i.progression,t=e?.milestones;return`<section class="panel management-card" aria-labelledby="management-certificates-title">
      <h2 id="management-certificates-title">Сертификаты клуба</h2>
      <p>Скачай подписанный сертификат в JSON. При желании добавь адрес подключённого TON-кошелька.</p>
      <ul class="management-certificate-grid">${[[`first-lease`,`Первый договор аренды`,t?.firstLeaseDay,`Арендуй первый зал.`,!!(i.premises&&i.premises.current.id!==`garage`)],[`district-club`,`Клуб района`,t?.establishedDay,`Проведи три смены и собери пять постоянных гостей.`,e&&e.stage.id!==`starter`],...[[`branch-story`,`Второй адрес`,t?.branchStoryDay],[`club-story`,`Клуб на виду`,t?.clubStoryDay],[`neighbor-story`,`Свет в соседнем окне`,t?.neighborStoryDay]].filter(([,,e])=>e),[`second-room`,`Два зала`,t?.secondRoomDay,`Открой второй зал в разделе «Зал».`,e?.expansion.open]].map(([e,t,n,r,i])=>`<li${n?` data-earned`:``}>
          <h3>${l(t)}</h3>
          ${n?`<p class="management-good"><time datetime="${l(n)}">${l($.format(new Date(n+`T12:00:00Z`)))}</time></p>
            ${B(e,`Открыть сертификат`,`Открыть сертификат «${t}»`)}`:`<p>${l(i?`В сохранении нет даты достижения.`:r)}</p>`}
        </li>`).join(``)}</ul>
      ${i.awards?.trophies?.length?`<h3>Кубки среди заведений мира</h3>
        <ul class="management-certificate-grid">${i.awards.trophies.map(({id:e,title:t,day:n,score:r})=>`<li data-earned>
          <h4>${l(t)}</h4>
          <p class="management-good">${P(r)} из 100 · <time datetime="${l(n)}">${l($.format(new Date(n)))}</time></p>
          ${B(`award-`+e,`Открыть сертификат`,`Открыть сертификат «${t}»`)}
        </li>`).join(``)}</ul>`:``}
    </section>`}function at(){if(!i.training)return``;let{active:e,courses:t}=i.training;return`<article class="panel management-card management-training">
      <div class="management-title-row">${z(`Обучение команды`)}</div>
      ${e?`<aside class="management-story-note"><strong>${l(e.staffName)} · ${l(e.name)}</strong>
        <p>${P(e.completedShifts)} из ${P(e.totalShifts)} смен пройдено</p>
        ${e.paused?`<p>Курс продолжится, когда сотрудник вернётся в смену.</p>`:``}</aside>`:``}
      <ol class="management-offers">${t.map(e=>`<li><div>
        <strong>${l(e.name)} · ${l(e.staffName)}</strong><p>${l(e.description)}</p>
        <small>${P(e.shifts)} смены · ${l(e.benefit)}</small></div>
        ${e.available?`<button type="button" class="button secondary" data-action="management-train"
          data-item="${l(e.id)}" data-staff="${l(e.staff)}" data-total="${e.cost}">Начать за ${F(e.cost)}</button>`:`<span class="management-${e.status===`completed`?`good`:`unavailable`}">${l(e.reason)}</span>`}
        </li>`).join(``)}</ol>
    </article>`}function ot(){let e=i.awards;if(!e)return Y();let{sample:t,diagnostic:n,nextShift:r,trophies:a=[],countedShifts:o=[]}=e,s=e.enabled?`<button type="button" class="button secondary" data-action="management-awards" data-enabled="false">Приостановить участие</button>`:`<button type="button" class="button primary" data-action="management-awards" data-enabled="true">Участвовать в премиях</button>`;return`<section class="management-list management-awards" aria-label="Премии кальянных заведений">
      ${H}
      <article class="panel management-card management-awards-overview">
        <div class="management-title-row">${z(`Премии кальянных`)}<span>Город · Край · Страна</span></div>
        <p>После вступления засчитывается первый сыгранный вечер за московский день. Таблицы учитывают последние ${P(e.windowDays)} дней.</p>
        ${e.enabled?V([`Дней в зачёте`,`${P(t.days)} · минимум ${P(e.minDays)}`],[`Баллы клуба`,t.score==null?`—`:`${P(t.score)} из 100`],[`Довольны`,`${P(t.satisfaction)}%`,`good`],[`Вернулись`,`${P(t.returnRate)}%`]):`<p>Начни участие и проведи вечера в ${P(e.minDays)} разных дня, чтобы получить место в таблицах.</p>`}
        ${e.enabled&&!e.eligible?`<p>Зачёт открыт. Твоё место появится после ${P(e.minDays)} разных дней со сменами.</p>`:``}
        ${e.countedToday?`<p class="management-good">Сегодняшний результат уже в зачёте.</p>`:``}
        ${o.length?`<details class="management-breakdown management-award-days"><summary>Зачётные дни</summary><dl>
          ${o.map(({day:e,number:t})=>`<div><dt><time datetime="${l(e)}">${l(Q.format(new Date(e)))}</time></dt>
            <dd>${t==null?`Смена засчитана`:`Смена №${P(t)}`}</dd></div>`).join(``)}
        </dl></details>`:``}
        ${n?`<aside class="management-story-note"><strong>${l(n.name)} · минус ${P(n.lostPoints)} балла</strong>
          <p>${l(dt[n.id])}</p></aside>`:``}
        <details class="management-breakdown"><summary>За что начисляются баллы</summary><dl>
          ${e.criteria.map(({id:e,name:t,weight:n,target:r})=>`<div><dt>${l(t)}${e===`satisfaction`?``:`, максимум при ${P(r)}%`}</dt><dd>${P(n)} баллов</dd></div>`).join(``)}
        </dl></details>
        ${s}
        ${a.length?`<div class="inline-actions management-certificates">
          <a class="button secondary" href="#room/business/walk">Кубки в зале · ${P(a.length)}</a>
          <a class="button secondary" href="#management/certificates">Сертификаты</a></div>`:`<p>Первое место среди заведений мира по итогам зачётного вечера приносит кубок в зал.</p>`}
      </article>
      ${r?`<article class="panel management-card management-award-forecast" aria-labelledby="management-award-forecast">
        <h2 id="management-award-forecast">Прогноз на зачётный вечер</h2>
        ${V([`Баллы клуба`,`${P(r.score)} из 100`,`good`],[`Дней в зачёте`,r.days<e.minDays?`${P(r.days)} из ${P(e.minDays)}`:P(r.days)])}
        ${r.ranks.length?`<p>Места среди заведений мира</p>
          ${V(...r.ranks.map(({id:e,name:t,rank:n})=>[e===`region`?`Край`:t,`№${P(n)}`]))}`:``}
        <a class="button secondary" href="#management">К подготовке смены</a>
      </article>`:``}
      ${e.venueDirectory?.length?`<details class="panel management-card management-scouting">
        <summary>Посетить заведения мира</summary>
        <ul>${e.venueDirectory.map(({id:e,name:t,place:n})=>`<li><a href="${vt(e)}">
          <strong>${l(t)}</strong><small>${l(n)}</small></a></li>`).join(``)}</ul>
      </details>`:``}
      ${e.leagues.map(e=>st(e)).join(``)}
    </section>`}function st(e,t=null){let{id:n,name:r,place:i,top:a,bottom:o,personal:s,award:c,total:u}=e,d=e=>`<ol class="management-ranking">${e.map(e=>{let t=e.id===`your-club`,n=t?`Твой клуб`:e.place,r=e.simulated?vt(e.id):e.roomId?yt(e.roomId):null,i=`<strong>${l(e.name)}${r?` <span aria-hidden="true">›</span>`:``}</strong><small>${l(n)}</small>`,a=r?`<a class="management-competitor-link" href="${r}">${i}</a>`:i;return`<li${t?` class="management-ranking-own"`:``}><span>${P(e.rank)}.</span>
        <div>${a}</div><b>${P(e.score)}</b></li>`}).join(``)}</ol>`,f=o.length>0&&s?.rank===o[0].rank&&s.rank>1;return`<article class="panel management-card management-league" data-league="${l(n)}">
      <div class="management-title-row">${z(n===`region`?`Край`:r)}<span>Клубов в зачёте · ${P(u)}</span></div>
      ${i?`<p>${l(i)}</p>`:``}
      ${c?`<strong class="management-good">${l(c)}</strong>`:``}
      ${s?`<p>Твоё место <b>№${P(s.rank)}</b>${f?` · последнее место`:``}</p>`:``}
      ${t&&u<t?`<p>Титул разыгрывается, когда в зачёте есть ${P(t)} клуба.</p>`:``}
      ${a.length?`<div class="management-standings"><div><h3>Лучшие результаты</h3>${d(a)}</div>
        ${o.length?`<div><h3>Худшие результаты</h3>${d(o)}</div>`:``}</div>`:``}
    </article>`}function St(){let e=w?`#management/awards/players`:`#management/awards`,t=w?`К клубам игроков`:`К премиям`;if(!x)return`<div class="annex-layout"><section class="panel management-card">
      <h1 tabindex="-1" data-focus>Заведение недоступно</h1>
      <a class="button secondary" href="${e}">${t}</a></section></div>`;let{club:n,day:i,shiftChallenge:a,social:o}=x,{name:s,place:c,id:u,sample:d,showcase:f}=n,p=w?N(n.premises):n.style,m=ee(i,u,p);return`<div class="annex-layout management-competitor">
      <header class="page-heading lobby-heading"><div><span>${l(c)}</span><h1 tabindex="-1" data-focus>${l(s)}</h1></div>
        <a class="button secondary" href="${e}">${t}</a></header>
      <section class="panel room-world" aria-label="${l(s)}">
        ${r({style:p,decorations:n.decorations,bowl:n.bowl,improvements:n.improvements,floorLayout:n.floorLayout,floorPositions:n.floorPositions,...f?{kitchen:f.kitchen,weather:f.weather,station:{stove:f.stove,flavors:f.flavors,rack:f.rack,publicShelf:!0,workbench:{accessories:f.accessories??[]}}}:{},seatedGuests:!0,tablePortraits:m.portraits})}
        ${f?`<ul class="management-room-team" aria-label="Оснащение зала">
          <li>${l(f.stove.name)}</li>${f.kitchen?`<li>${l(f.kitchen.name)}</li>`:``}
          ${(f.accessories??[]).map(({name:e})=>`<li>${l(e)}</li>`).join(``)}</ul>`:``}
        <p class="room-note" data-award-venue-note aria-live="polite">${l(n.entrance)}</p>
      </section>
      ${w&&o?.canInteract===!1?``:C()}
      ${o?bt(o,{e:l,count:P}):``}
      ${f?.flavors.length?`<details class="panel management-card management-scouting" data-award-shelf>
        <summary>Ароматы на полке · ${P(f.flavors.length)}</summary>
        <ul class="management-room-team">${f.flavors.map(({brand:e,name:t})=>`<li><b>${l(t)}</b> · ${l(e)}</li>`).join(``)}</ul>
      </details>`:``}
      ${a?`<section class="panel management-card management-competitor-stats" aria-labelledby="room-match-title">
        <h2 id="room-match-title">Вызов клуба</h2><p>Проведи смену у себя. Вместе с хозяином зала соберите три звезды на общей открытке.</p>
        ${V([`Баллы за смену · `+Q.format(new Date(i)),`${P(a.score)} из 100`],[`Гостей приняли`,P(a.guests)])}
        <button type="button" class="button primary" data-action="room-challenge" data-day="${l(i)}">
          К вызову</button>
      </section>`:``}
      ${d?`<section class="panel management-card management-competitor-stats" aria-labelledby="management-comp-score">
        <h2 id="management-comp-score">Результаты заведения</h2>
        ${w?V([`Баллы`,`${P(d.score)} из 100`]):`<p>Зачёт с ${l(Q.format(new Date(n.from)))} по ${l(Q.format(new Date(i)))}</p>
          ${V([`Баллы`,`${P(d.score)} из 100`],[`Довольны`,`${P(d.satisfaction)}%`],[`Постоянные гости`,`${P(d.returnRate)}%`],[`Доля прибыли`,`${P(d.margin)}%`])}`}
      </section>`:``}
    </div>`}function Ct(){if(!g)return`<section class="management-list management-awards" aria-label="Клубы игроков">${H}
      <article class="panel management-card management-awards-overview"><h2>Таблица недоступна</h2>
        <button type="button" class="button secondary" data-action="refresh">Обновить</button></article></section>`;let{publication:e,minimumClubs:t,leagues:n,openRooms:r=[],favoriteRooms:i=[]}=g,a=e.cities.find(({id:t})=>t===e.city);return`<section class="management-list management-awards" aria-label="Клубы игроков">${H}
      ${xt(r,i,{e:l,count:P})}
      <article class="panel management-card management-awards-overview">
        <div class="management-title-row">${z(`Премии среди игроков`)}
          <button type="button" class="button secondary" data-action="refresh">Обновить</button></div>
        <p>Здесь соревнуются клубы игроков. В городе, крае и стране сравниваются первые смены за московский день по тем же правилам.</p>
        ${e.published?`<p class="management-good">Твой клуб участвует · ${l(a.name)}, ${l(a.regionName)}</p>
          <section class="management-story-note management-player-room" aria-labelledby="player-room-title">
            <h3 id="player-room-title">Визиты в твой зал</h3>
            <p>Гости увидят интерьер, оборудование, витрину ароматов и баллы премии.</p>
            <div class="inline-actions"><button type="button" class="button secondary" data-action="management-awards-room"
              data-enabled="${!e.roomId}">${e.roomId?`Закрыть зал для гостей`:`Открыть зал для гостей`}</button>
              ${e.roomId?`<a class="button secondary" href="${yt(e.roomId)}">Посмотреть открытый зал</a>`:``}</div>
            ${e.roomId?`<div class="management-room-challenges">
              <h4>Книга гостей</h4>
              <p>Гости смогут оставить залу анонимный комплимент.</p>
              <button type="button" class="button secondary" data-action="management-awards-guestbook" data-enabled="${!e.guestbook}">
                ${e.guestbook?`Выключить книгу гостей`:`Включить книгу гостей`}</button></div>
              <div class="management-room-challenges">
              <h4>Вызовы из зала</h4>
              <p>Посетители смогут ответить на результат твоей сегодняшней смены своей сменой. Ответ появится в «Моём клубе».</p>
              <button type="button" class="button secondary" data-action="management-awards-challenges" data-enabled="${!e.challenges}">
                ${e.challenges?`Выключить вызовы`:`Включить вызовы`}</button></div>`:``}
          </section>
          <button type="button" class="button secondary" data-action="management-awards-profile" data-enabled="false">Скрыть клуб из таблиц</button>`:e.enabled?`<div class="management-awards-application" data-awards-application>
            ${a?`<p>Город клуба · <strong>${l(a.name)}</strong></p>`:`<label for="award-home">Игровой город клуба</label><select id="award-home" required>
                <option value="">Выбрать город</option>${e.cities.map(({id:e,name:t,regionName:n})=>`<option value="${l(e)}">${l(t)} · ${l(n)}</option>`).join(``)}</select>
                <p>Выбор города закрепится за клубом после вступления.</p>`}
            <p>Другие игроки увидят название твоего клуба, вымышленный город и баллы.</p>
            <button type="button" class="button primary" data-action="management-awards-profile" data-enabled="true">Включить участие среди игроков</button>
          </div>`:`<p>Участие по сменам сейчас приостановлено.</p>
            <a class="button secondary" href="#management/awards">Открыть зачёт премий</a>`}
      </article>
      ${n.map(e=>st(e,t)).join(``)}
    </section>`}let wt=i.premises?.current;if(o===`visit`)return St();let Tt=()=>je(i,W),Et=()=>Ne(i,W),Dt=()=>pe(i,W),Ot={e:l,count:P,money:F,signedMoney:L,metrics:V,investment:Se},kt={evening:Y,supply:Ze,bowls:Qe,supplies:$e,flavors:Tt,station:Et,tobacco:Dt,interior:et,hallPlan:()=>ve(i,I,{e:l,count:P,money:F}),kitchen:tt,team:()=>n(i,at(),Ot),jobs:()=>u(i,se??null,Ot),uniform:nt,prices:Ye,awards:ot,players:Ct,certificates:it,report:Fe,cash:ze,calendar:Ve,planning:Ke,weekly:Be,locations:q,reviews:J,marketing:()=>te(i,{e:l,count:P,money:F}),development:()=>b(i,{e:l,count:P,money:F}),standards:()=>ce(i,{e:l,count:P,money:F})},At=o===`kitchen`||o===`uniform`,jt=o===`prices`,Mt=o===`interior`||o===`hallPlan`,Nt=[`evening`,`report`,`planning`,`marketing`,`development`,`standards`].includes(o)||Mt||At||jt,Pt={report:`Итоги смены`,marketing:`Реклама`,development:`Фонд развития`,standards:`Стандарты клуба`,interior:`Улучшения зала`,hallPlan:`План зала`,kitchen:`Кухня`,uniform:`Форма команды`,prices:`Цены клуба`,planning:ie?`Прогноз до аренды`:`Спрос на неделю`,supply:`Оборудование`,bowls:`Чаши клуба`,supplies:`Расходники`,station:`Печи и уголь`,flavors:`Полка ароматов`,tobacco:`Закупки`,team:`Команда`,jobs:`Биржа труда`,awards:`Премии`,players:`Клубы игроков`,certificates:`Достижения`,cash:`Касса`,calendar:`Календарь смен`,weekly:`Итоги недели`,locations:`Мои заведения`,reviews:`Отзывы гостей`,evening:i.complaint?`Разговор с гостем`:`Подготовка к смене`}[o]??`Управление клубом`,Ft=`<details class="management-fold management-sections-menu" data-shift-settings="sections">
    <summary>Разделы клуба</summary>
    <nav class="management-tabs"${i.awards?` data-awards`:``} aria-label="Управление клубом">${we}</nav>
    <div class="management-header-links">
      <a class="management-back management-cash-link" href="#management/locations"${o===`locations`?` aria-current="page"`:``}>Заведения <span>${P(i.locations.clubs.length)}</span></a>
      <a class="management-back management-cash-link" href="#management/reviews"${o===`reviews`?` aria-current="page"`:``}>Отзывы <span>${R(i.reviews.sample.average)}</span></a>
      ${i.cash&&o!==`cash`?`<a class="management-back management-cash-link" href="#management/cash">Касса и операции</a>`:``}
    </div>
  </details>`;return`<div class="management-shell${Nt?` management-shell-focused`:``}">
    <header class="${Nt?`management-compact-heading`:`management-banner panel`}">
      <div>${o===`report`?``:ie?`<a class="management-back management-cash-link" href="#management/locations">‹ К списку заведений</a>`:o===`hallPlan`?`<a class="management-back management-cash-link" href="#management/interior">‹ Улучшения зала</a>`:jt||o===`planning`?`<a class="management-back management-cash-link" href="#management">‹ К подготовке смены</a>`:`<a class="management-back management-cash-link" href="#room/business">‹ К клубу</a>`}
        <h1 tabindex="-1" data-focus>${Pt}</h1>
        ${At||Mt?`<p class="management-facility-balance">В кассе ${F(i.balance)}</p>`:jt?`<p class="management-facility-balance">${l(i.locations.activeName)} · ${l(wt.district.name)}</p>`:Nt?``:`<p><strong>${l(i.locations.activeName)}</strong> · ${l(wt.district.name)}</p>`}</div>
      ${Nt||o===`cash`?``:V([`Игровая касса`,F(i.balance)],[`Постоянных гостей`,P(i.regulars)])}
    </header>
    ${Nt?``:Ft}
    ${i.complaint&&o!==`evening`?`<a class="management-complaint-resume panel" href="#management">Продолжить разговор с гостем ›</a>`:``}
    ${(i.service||i.liveClock)&&o!==`evening`?`<a class="management-complaint-resume panel" href="#room/business">В зале идёт смена · вернуться к гостям ›</a>`:``}
    ${kt[o]()}
    ${o===`evening`||At||Mt?Ft:``}
  </div>`}export{St as managementPage,N as managementRoomStyle,be as mountHallEditor,De as mountShelfPickers,it as mountStaffTalk,bt as renderPlayerRoomSocial,w as updateFundEstimate};