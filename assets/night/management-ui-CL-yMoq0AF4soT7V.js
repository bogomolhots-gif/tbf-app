import{$ as e,B as t,C as n,D as r,E as i,G as a,K as o,O as s,R as c,S as l,U as u,V as d,W as f,X as p,Y as m,Z as h,_ as g,a as _,at as v,b as y,c as b,ct as x,d as S,et as C,f as w,h as T,it as E,k as D,l as O,m as k,n as A,nt as ee,o as j,ot as M,p as N,r as P,rt as F,s as te,st as ne,tt as I,u as re,v as ie,w as ae,x as oe,y as se}from"./club-NXqejGV4r_KNhmub.js";import{renderManagementInventory as ce}from"./management-inventory-CUUCHJosNHiyykEb.js";import{renderTobaccoOrder as le}from"./management-tobacco-C18y2NxbPS58hn31.js";const ue=`#management/interior/plan`;function de(e,n,r){let i=([e,t])=>`style="--x:${e/3.84}%;--y:${(t-113)/1.32}%"`;return`<div class="hall-diagram" data-diagram="${n}" aria-hidden="true"><i class="hall-diagram-counter"></i>
    <i class="hall-diagram-booth"></i>${t(e,n,r).slice(0,n===`tables`||r?3:2).map(e=>`<i class="hall-diagram-table" ${i(e)}></i>`).join(``)}
    ${n===`pass`?`<i class="hall-diagram-cart" ${i([d.x,d.y])}></i>`:``}</div>`}function fe(e,t){return`<dl class="hall-metrics">${e.map(([e,n])=>`<div><dt>${t(e)}</dt><dd>${t(n)}</dd></div>`).join(``)}</dl>`}function pe(e,t){if(!e.hallPlan)return``;let{layout:n,focus:r}=e.hallPlan.current;return`<a class="panel hall-plan-link" href="${ue}">${x(`club`)}<span><strong>План зала</strong>
    <small>${t(I(n).title)} · ${t(C(r).title)}</small></span><span aria-hidden="true">›</span></a>`}function me(e,t,{e:n,count:r,money:i}){let a=e.hallPlan;if(!a)return`<article class="panel management-card"><p>Расстановка и приоритеты команды откроются после аренды первого зала.</p>
    <a class="button secondary" href="#management/interior">К улучшениям</a></article>`;let{current:o,layouts:s,focuses:c}=a,{id:l,style:u}=e.premises.current,d=`data-location="${n(e.locations.activeId)}" data-premises="${n(l)}"`,f=(e,r,i,a)=>a?`<span class="hall-selected">Выбрано</span>`:`<button class="button secondary" type="button" data-action="management-hall-plan" data-setting="${e}" data-item="${r}" ${d}
      aria-label="Выбрать «${n(i)}»"${t?` disabled`:``}>Выбрать</button>`,p=e.staff.filter(({onDuty:e,roleId:t})=>e&&[`master`,`manager`,`host`,`waiter`].includes(t)),m=p.length>1&&p.some(({roleId:e})=>e===`master`||e===`manager`);return`<div class="hall-plan" data-hall-plan>
    ${t?`<p class="hall-plan-note">Закончи смену, чтобы изменить план.</p>`:``}
    ${t?``:ge(o,d,a.movable,e.forecast?.capacity,u)}
    <section class="hall-plan-section" aria-labelledby="hall-set-layout">
      <header><h2 id="hall-set-layout">Расстановка</h2><p>Прогноз на сегодня при текущем меню.</p></header>
      ${s.map(({id:e,title:t,description:a,estimate:s,last:c})=>{let l=e===o.layout;return`<article class="panel hall-option" data-hall-layout="${e}" data-selected="${l}">
          <div class="hall-option-head">${de(u,e,l?o.positions:void 0)}<div><h3 tabindex="-1">${n(t)}</h3><p>${n(a)}</p></div></div>
          <div class="hall-option-stats">${fe([[`Мест`,r(s.capacity)],[`До подачи`,r(s.minutes)+` мин`],[`Прибыль`,i(s.profit)]],n)}
            ${f(`layout`,e,t,l)}</div>
          ${c?`<small>Смена №${r(c.number)} · ${r(c.guests)} гост. · ${i(c.profit)}</small>`:``}</article>`}).join(``)}
    </section>
    <section class="hall-plan-section" aria-labelledby="hall-set-focus">
      <header><h2 id="hall-set-focus">Работа команды</h2><p>Кто подхватит заказ при очереди.</p>
        ${m?``:`<small>Приоритеты работают, когда мастер или управляющий делит смену с другим сотрудником зала.</small>`}</header>
      ${c.map(({id:e,title:t,description:r,icon:i})=>`<article class="panel hall-focus" data-hall-focus="${e}" data-selected="${e===o.focus}">
        ${x(i)}<div><h3 tabindex="-1">${n(t)}</h3><p>${n(r)}</p></div>${f(`focus`,e,t,e===o.focus)}</article>`).join(``)}
    </section>
    <a class="button secondary" href="#room/business">Вернуться в клуб</a>
  </div>`}function he(e,t,{e:n,count:r,money:i}){if(!e.hallPlan)return``;let{layout:a,focus:o}=e.hallPlan,s=e.orderRounds,c=e=>e==null?`—`:r(Math.round(e/100)/10)+` с`,l=(e,t)=>e===`layout`?I(t.layout)?.title:C(t.focus)?.title,u=e=>`${r(e.guests)} гост. · ${r(e.minutes)} мин · ${i(e.profit)}`;return`<section class="hall-shift-result" data-hall-plan-result aria-label="Работа зала">
    <header><div><h3>Работа зала</h3><p>${n(I(a).title)} · ${n(C(o).title)}</p></div>
      <a class="management-back" href="${ue}">План зала ›</a></header>
    ${s?`${fe([[`Приём командой`,r(s.accepted)+` / `+r(s.tables)],[`Среднее ожидание`,c(s.meanMs)],[`Мастер принял`,r(s.master)]],n)}
      ${s.waited?`<p>Ждали дольше · ${r(s.waited)} стол.</p>`:``}`:``}
    ${t?.current.number===e.number?`<details class="management-breakdown hall-compare" data-hall-comparison="${t.type}">
      <summary>Сравнить две смены</summary><p>Тариф, цены и формат совпадают. ${t.type===`focus`?`Время до приёма заказа.`:`Время до подачи в минутах.`}</p>
      <dl>${[t.previous,t.current].map(e=>`<div>
        <dt>${n(l(t.type,e))} · №${r(e.number)}</dt>
        <dd>${n(t.type===`focus`?`Приём ${c(e.orderRounds.meanMs)} · мастер ${r(e.orderRounds.master)} из ${r(e.orderRounds.accepted)} · пропущено замен ${r(e.coalRounds?.missed??0)}`:u(e))}</dd></div>`).join(``)}</dl>
    </details>`:``}
  </section>`}function ge({layout:e,positions:t},n,r,i,a){let o=r?`data-action="management-hall-plan" data-setting="positions"`:`data-preview-plan`,s=E(t,e,a)?null:t;return`<section class="panel hall-editor hall-plan-section" data-hall-editor aria-labelledby="hall-positions-title">
    <header><div class="hall-editor-title"><h2 id="hall-positions-title" tabindex="-1">Столики</h2>
      <button type="button" data-compare-draft hidden></button>
      <button type="button" data-variants aria-expanded="false" aria-controls="hall-variants">Варианты</button></div>
      <p data-editor-hint>${I(e).title} · Перетащи столик или нажми на него и укажи место.</p>
      <p data-recovery-hint hidden></p>
      <p data-variants-hint hidden>${I(e).title} · Варианты на этом устройстве. Просмотр не меняет зал.</p></header>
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
  </section>`}const L={ArrowLeft:[-4,0],ArrowUp:[0,-4],ArrowDown:[0,4],ArrowRight:[4,0]},R=(e,t)=>e[0]===t[0]&&e[1]===t[1];function z(e,t,n,{draft:r,draw:i,restore:a,guard:o}){let s=t=>e.querySelector(t),c=s(`[data-variants]`),l=s(`#hall-variants`),u=s(`[data-variant-list]`),d=s(`[data-variant-name]`),f=s(`[data-variant-add]`),p=s(`[data-variant-restore]`),m=F(t.id,n),h=-1,g=()=>{l.hidden=!0,c.setAttribute(`aria-expanded`,`false`),c.textContent=m.error?`Варианты`:`Варианты · ${m.items.length}/3`,i()};function _(e=-1,{error:t=``,message:n=``,confirm:a=!1}={}){h=e;let o=m.items[h],c=(e,t)=>R(e,r()[t]),l=o?.points.flatMap((e,t)=>c(e,t)?[]:[t+2]),f=m.items.find(e=>e.points.every(c)),g=m.items.length===3;u.hidden=!m.items.length,Array.from(u.children).forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t-1===h))),d.placeholder=m.suggestedName??``,s(`[data-variant-create]`).hidden=!!(o||f||g||m.error),s(`[data-variant-actions]`).hidden=!o||a,s(`[data-variant-confirm]`).hidden=!a,p.disabled=!l?.length;let _=`Запомни черновик под своим названием.`;a?_=`Удалить «${o.name}» с устройства?`:o?_=l.length>1?`Сдвинуты столики `+l.join(`, `)+`.`:l.length?`Сдвинут столик `+l[0]+`.`:`Совпадает с черновиком.`:f?_=`Черновик совпадает с «${f.name}».`:g&&(_=`Чтобы освободить место, выбери и удали один вариант.`),i(m.error||t,n||_,o?.points)}function v(t){u.replaceChildren(),[`Черновик`,...m.items.map(e=>e.name)].forEach((t,n)=>{let r=e.ownerDocument.createElement(`button`);r.type=`button`,r.textContent=t,r.addEventListener(`click`,()=>_(n-1)),u.append(r)}),_(-1,{message:t})}c.addEventListener(`click`,()=>{if(!l.hidden)return g();m=F(t.id,n),l.hidden=!1,c.setAttribute(`aria-expanded`,`true`),c.textContent=`‹ К плану`,v()}),e.addEventListener(`keydown`,e=>{e.key!==`Escape`||l.hidden||(e.preventDefault(),g(),c.focus({preventScroll:!0}))}),f.addEventListener(`click`,()=>{let e=m.add(d.value,r());if(e)return _(-1,{error:e});d.value=``,v(`Копия сохранена на этом устройстве.`),u.lastElementChild.focus({preventScroll:!0})}),d.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.isComposing&&(e.preventDefault(),f.click())}),s(`[data-variant-remove]`).addEventListener(`click`,()=>{_(h,{confirm:!0}),s(`[data-variant-cancel]`).focus({preventScroll:!0})}),s(`[data-variant-cancel]`).addEventListener(`click`,()=>{_(h),s(`[data-variant-remove]`).focus({preventScroll:!0})}),s(`[data-variant-delete]`).addEventListener(`click`,()=>{let e=m.remove(h);if(e)return _(h,{error:e});v(`Копия удалена. Черновик не изменился.`),c.focus({preventScroll:!0})}),p.addEventListener(`click`,e=>{let t=m.items[h];t&&(o(e),g(),a(t.points,`«${t.name}» в черновике. Можно отменить.`),s(`#hall-positions-title`).focus({preventScroll:!0}))}),g()}function B(e,{player:n,management:r}){let i=e.querySelector(`[data-hall-editor]`);if(!i)return;let{current:a,movable:o}=r.hallPlan,{layout:s,positions:c}=a,l=e=>i.querySelector(e),u=l(`[data-map]`),d=l(`[data-map-note]`),f=l(`[data-save]`),p=l(`#hall-variants`),m=i.querySelectorAll(`[data-editor-hint], .hall-move, .hall-map-actions`),h=[...u.querySelectorAll(`[data-pair]`)],{style:g}=r.premises.current,_=t(g,s),y=(E(c,s,g)?M(n.id,r,s):c)??_,b=y,x=0,S,C=ee(n.id,r,y),w=C?.draft,T=!1,D=[],O;i.closest(`[data-hall-plan]`).addEventListener(`click`,e=>{if(O){if(!e.detail||e.timeStamp-O.timeStamp>=350||Math.hypot(e.clientX-O.x,e.clientY-O.y)>20||!e.target.closest(`[data-save], [data-action]`)){O=null;return}e.preventDefault(),e.stopPropagation(),l(`#hall-positions-title`).focus({preventScroll:!0})}},!0);let k=e=>{O=e.detail&&{timeStamp:e.timeStamp,x:e.clientX,y:e.clientY}},A=(e=``,t=``,n=b)=>{let r=JSON.stringify(b)!==JSON.stringify(y),a=!p.hidden||!!w;w&&(n=T?y:w,l(`[data-compare-draft]`).textContent=T?`Показать черновик`:`Показать план`,t=T?`План клуба · отличия выделены`:`Твой черновик · отличия выделены`);let o=T?w:b;u.inert=a;for(let e of m)e.hidden=a;l(`[data-variants-hint]`).hidden=p.hidden,l(`[data-variants]`).disabled=!!S,h.forEach((e,t)=>{e.style.setProperty(`--x`,n[t][0]/3.84+`%`),e.style.setProperty(`--y`,(n[t][1]-126)/1.26+`%`),e.setAttribute(`aria-pressed`,String(!a&&t===x)),e.toggleAttribute(`data-moved`,a&&!R(n[t],o[t]))}),l(`[data-selection]`).textContent=`Столик `+(x+2),l(`[data-undo]`).disabled=!D.length||!!S,l(`[data-reset]`).disabled=JSON.stringify(b)===JSON.stringify(_)||!!S,f.disabled=a||!r||!!e||!!S,f.dataset.item=JSON.stringify(JSON.stringify(b)===JSON.stringify(_)?null:b),i.dataset.blocked=String(!!e);let s=e||t||(r?`Проход свободен. Сохрани изменения.`:`Зелёная полоса — проход от входа.`);d.textContent!==s&&(d.textContent=s)},j=(e,t=b,n=``)=>{let r=E(e,s,g);!r&&JSON.stringify(e)!==JSON.stringify(t)&&(C?.remember(e),D.push(t),D.length>40&&D.shift()),b=r?t:e,A(r,n)},N=e=>b.map((t,n)=>n===x?e:t),P=([e,t])=>j(N([b[x][0]+e,b[x][1]+t])),F=e=>{let t=u.getBoundingClientRect();return[Math.round((e.clientX-t.left)*384/t.width),126+Math.round((e.clientY-t.top)*126/t.height)]};u.addEventListener(`pointerdown`,e=>{if(u.inert||S||!e.isPrimary||e.button!==0)return;let t=h.indexOf(e.target);t<0||(x=t,S={start:F(e),before:b,id:e.pointerId},e.target.setPointerCapture(e.pointerId),A())}),u.addEventListener(`pointermove`,e=>{S?.id===e.pointerId&&(b=N(F(e).map((e,t)=>S.before[x][t]+e-S.start[t])),A(E(b,s,g)))}),u.addEventListener(`pointerup`,e=>{if(S?.id!==e.pointerId)return;let{before:t}=S;S=null,j(b,t)}),u.addEventListener(`lostpointercapture`,e=>{S?.id===e.pointerId&&(b=S.before,S=null,A())}),u.addEventListener(`click`,e=>{if(u.inert||S)return;let t=h.indexOf(e.target);t<0?j(N(F(e))):x!==t&&(x=t,A())}),u.addEventListener(`keydown`,e=>{let t=h.indexOf(e.target);u.inert||S||t<0||!Object.hasOwn(L,e.key)||(e.preventDefault(),x=t,P(L[e.key]))});for(let e of i.querySelectorAll(`[data-nudge]`))e.addEventListener(`click`,()=>{S||P(Object.values(L)[e.dataset.nudge])});if(l(`[data-undo]`).addEventListener(`click`,()=>{b=D.pop()??y,C?.remember(b),A()}),l(`[data-reset]`).addEventListener(`click`,()=>j(_)),C&&f.addEventListener(`click`,()=>C.remember(b,!0)),w){let e=l(`[data-compare-draft]`),t=l(`[data-recovery-hint]`);t.textContent=C.conflict?`План клуба изменился. Сравни его с черновиком.`:`Остался черновик. Продолжить расстановку?`;let n=n=>{e.hidden=!n,t.hidden=!n,l(`[data-hall-recovery]`).hidden=!n,l(`[data-variants]`).hidden=n};n(!0),e.addEventListener(`click`,()=>{w&&(T=!T,A())});function r(e,t){if(!w)return;k(e);let r=w;w=null,T=!1,n(!1),t?j(r,y,`Черновик восстановлен. Проверь и сохрани.`):(C.remember(y),A(``,`Оставлен план клуба.`)),l(`#hall-positions-title`).focus({preventScroll:!0})}l(`[data-restore-draft]`).addEventListener(`click`,e=>r(e,!0)),l(`[data-discard-draft]`).addEventListener(`click`,e=>r(e,!1))}o||f.addEventListener(`click`,()=>{let e=v(n.id,r,s);try{if(!e)throw Error();f.dataset.item===`null`?localStorage.removeItem(e):localStorage.setItem(e,f.dataset.item)}catch{A(`Устройство не разрешило сохранить план.`);return}y=b,D.length=0,A(``,`Сохранено на этом устройстве.`)}),z(i,n,r,{draft:()=>b,draw:A,guard:k,restore:(e,t)=>j(e,b,t)})}const V=[`tea-counter`,`order-board`,`wash-station`,`tables`,`repair`,`shelf`];function H(e,t,n){return`data-item="${n(t.id)}" data-location="${n(e.locations.activeId)}" data-premises="${n(e.premises.current.id)}"
    data-level="${t.level}" data-total="${t.cost}"`}function _e(e,t,{e:n,count:r,money:i,investment:a}){let o={tables:e=>e.estimate?r(e.estimate.capacity)+` мест после покупки`:``,repair:()=>`Больше комфорта и ниже расходы на зал`,shelf:e=>e.targetSlots?r(e.targetSlots)+` мест на полке`:``};return`<div class="hall-upgrades" aria-label="Карточки улучшений">
    ${e.upgrades.toSorted((e,t)=>V.indexOf(e.id)-V.indexOf(t.id)).map(s=>{let c=s.cost==null,l=s.nextBenefit||(c?s.benefit:o[s.id]?.(s))||s.description,u=c?``:i(s.cost);return`<article class="hall-upgrade-card" data-upgrade-card="${n(s.id)}" data-installed="${s.level>0}">
        <div class="hall-upgrade-plate"><span class="hall-upgrade-level"><span class="sr-only">Уровень</span><span aria-hidden="true">Ур.</span> ${r(s.level)}/${r(s.maxLevel)}</span></div>
        <h2 tabindex="-1">${n(s.name)}</h2>
        <p class="hall-upgrade-benefit">${n(l)}</p>
        ${s.nextAppearance?`<p class="hall-upgrade-look">${n(s.nextAppearance)}</p>`:``}
        <div class="hall-upgrade-actions">
          ${a(s.estimate,`Прогноз`)}
          ${c?`<a class="hall-upgrade-ready" href="#room/business/walk">Установлено</a>`:s.available&&!t?`<button type="button" class="button primary" data-action="management-upgrade"
              ${H(e,s,n)} aria-label="${n(s.name)} · до уровня ${r(s.level+1)} за ${n(u)}">
              ${s.level?`Ур. `+r(s.level+1)+` за`:`Купить`} ${n(u).replace(` ₽`,`\xA0₽`)}</button>`:`<p class="hall-upgrade-lock"><b>${n(u)}</b><small>${t?`После закрытия смены.`:n(s.reason)}</small></p>`}
        </div>
      </article>`}).join(``)}
  </div>`}const U={darkside:`дарксайд дарк сайд dark side`,musthave:`мастхэв мастхев маст хэв маст хев must have`,tangiers:`танжирс танжерс танж`,sebero:`себеро сиберо`,adalya:`адалия адалья`,fumari:`фумари`,chabacco:`чабакко чабако`,brusko:`бруско`,element:`элемент`,satyr:`сатир`,duft:`дуфт`,spectrum:`спектрум`,"original-virginia":`ориджинал вирджиния`,burn:`берн бёрн`,blackburn:`блэкберн блэкбёрн блэк берн`,"daily-hookah":`дейли хука`},W=e=>String(e??``).normalize(`NFKC`).toLocaleLowerCase(`ru`).replaceAll(`ё`,`е`).replace(/[\p{P}\p{S}]+/gu,` `).replace(/\s+/gu,` `).trim(),G=e=>W([e.brandId,e.brand,...e.brandAliases??[],U[e.brandId],e.line,e.name,...e.previousNames??[],e.variantCode,e.searchNotes].filter(Boolean).join(` `)),K=new Intl.DateTimeFormat(`ru-RU`,{month:`long`,year:`numeric`,timeZone:`UTC`}),ve=new Intl.DateTimeFormat(`ru-RU`,{month:`short`,day:`numeric`,timeZone:`UTC`}),ye=new Intl.PluralRules(`ru-RU`),q={one:`аромат`,few:`аромата`,many:`ароматов`},J={season:`Сезонный микс`,drop:`Из подборки месяца`,brand:`Любимый аромат`,booking:`Заказ к брони`},Y=e=>K.format(new Date(e+`-01T12:00:00Z`)).replace(/ г\.$/u,``);function X(e,t,n,r,i,a){return`<div data-flavor-picker><label for="${e}">${n}</label>
    ${r>32?`<input id="${e}-query" type="search" placeholder="Название, бренд или линейка" aria-label="Поиск · ${n}" aria-controls="${e}" autocomplete="off" data-picker-query>`:``}
    <select id="${e}" name="${t}" aria-describedby="${e}-lot" required><option value="">Выбрать аромат</option>
      ${i?.portions>0?`<option value="${a(i.id)}" selected>${a(h(i))}</option>`:``}
    </select>
    <small data-picker-lot id="${e}-lot"></small>
    ${r>32?`<small data-picker-status role="status"></small><button class="button secondary" type="button" data-picker-more hidden>Показать ещё</button>`:``}</div>`}function be(e,t,n,r=32){let i=W(t).split(/\s+/u).filter(Boolean),a=i.length?e.filter(e=>i.every(t=>e.search.includes(t))):e,o=a.slice(0,r),s=n&&a.find(e=>e.id===n);return s&&!o.includes(s)&&(o[o.length-1]=s),{options:o,selected:s?.id??``,count:a.length}}function xe(e,t,n,r){let i=e.querySelector(`select`),a=e.querySelector(`[data-picker-query]`),o=e.querySelector(`[data-picker-more]`),s=e.querySelector(`[data-picker-status]`),c=e.querySelector(`[data-picker-lot]`),l=n?.limit??32;a&&(a.value=n?.query??``);function u(){let e=i.value&&t.find(e=>e.id===i.value),n=e&&P(e.id)!==e.id;c.textContent=e&&(n||i.name!==`flavor`)?[n?`Прежняя партия`:``,e.line!==`Основная`&&e.line,e.variantCode,e.portions+` порц.`].filter(Boolean).join(` · `):``}i.addEventListener(`change`,u);function d(e){let n=be(t,a?.value??``,e,l),c=n.options.map(e=>{let t=P(e.id)===e.id?``:` · прежняя партия`,n=i.name===`flavor`?` · `+e.portions+` порц.`:``;return new Option(h(e)+t+n,e.id)});i.replaceChildren(new Option(`Выбрать аромат`,``),...c),i.value=n.selected,u(),o&&(o.hidden=c.length>=n.count,s.textContent=n.count?o.hidden?a.value?`Найдено · `+n.count:``:`Показано `+c.length+` из `+n.count+`.`:`Ароматы не найдены.`),i.name===`flavor`&&r(i.form)}return d(n?.value??i.value),a?.addEventListener(`input`,()=>{l=32,d(i.value)}),a?.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.isComposing&&(e.preventDefault(),i.focus())}),o?.addEventListener(`click`,()=>{l+=32,d(i.value),o.hidden&&i.focus()}),()=>({value:i.value,query:a?.value??``,limit:l})}function Se(e,t,n,r){let{flavors:i,locations:a}=t.management,o=t.player.id+`/`+a.activeId,s=i.signature?.recipe,c=JSON.stringify(s&&[s.price,...s.flavors.map(e=>e.id)]),l=n?.key===o?n:null,u;function d(){return u??=i.brands.flatMap(e=>e.flavors.filter(e=>e.portions>0).map(e=>({...e,search:G(e)})))}function f(e,t,n,i=!1){if(!e)return()=>null;let a=[...e.querySelectorAll(`[data-flavor-picker]`)],o=a[0]?.querySelector(`select`).form,s=n?t:null,c,l=()=>{if(!e.open||!o||c)return;s?.to&&[...o.elements.to.options].some(e=>e.value===s.to)&&(o.elements.to.value=s.to),s?.price&&[...o.elements.price.options].some(e=>e.value===s.price)&&(o.elements.price.value=s.price);let t=i?d().filter(e=>!e.unavailableForMix):d();c=a.map((e,n)=>xe(e,t,s?.fields?.[n],r));let n=o.elements.portions;n&&s?.portions&&!n.disabled&&Number(s.portions)<=Number(n.max)&&(n.value=s.portions);let l=s?.focus&&o.ownerDocument.getElementById(s.focus);l&&o.contains(l)&&(l.focus({preventScroll:!0}),l.type===`search`&&s.cursor!=null&&l.setSelectionRange(s.cursor,s.cursor))};return e.addEventListener(`toggle`,l),t?.open&&(e.open=!0),l(),()=>{if(!c)return{...s,open:e.open};let t=o.ownerDocument.activeElement;return{open:e.open,fields:c.map(e=>e()),to:o.elements.to?.value,price:o.elements.price?.value,portions:o.elements.portions?.value,focus:o.contains(t)?t.id:``,cursor:t.type===`search`?t.selectionStart:null}}}let p=f(e.querySelector(`[data-signature-panel]`),l?.signature,l?.recipeKey===c,!0),m=f(e.querySelector(`[data-stock-transfer-panel]`),l?.transfer,!0);return()=>({key:o,recipeKey:c,signature:p(),transfer:m()})}function Ce(e,{e:t,count:n}){let{transfer:r,lastTransfer:i}=e.flavors;return r?`<details class="panel management-card management-transfer" data-stock-transfer-panel>
    <summary>Передать аромат в другое заведение</summary>
    ${i?`<p data-stock-transfer-receipt tabindex="-1"><strong>${t(h(i))}</strong>
      · ${n(i.portions)} порц. ${i.direction===`out`?`отправлено в`:`получено из`} «${t(i.club)}».</p>`:``}
    ${e.liveClock||e.service||e.complaint?`<p>Ароматы можно отправить после закрытия текущей смены.</p>`:e.flavors.totalFlavors?`<form data-stock-transfer data-from="${t(e.locations.activeId)}">
          <label for="stock-transfer-to">Куда</label>
          <select id="stock-transfer-to" name="to" required><option value="">Выбрать заведение</option>
            ${r.recipients.map(({id:e,name:n})=>`<option value="${t(e)}">${t(n)}</option>`).join(``)}
          </select>
          ${X(`stock-transfer-flavor`,`flavor`,`Какой аромат`,e.flavors.totalFlavors,null,t)}
          <label for="stock-transfer-amount">Сколько порций</label>
          <input id="stock-transfer-amount" name="portions" type="number" inputmode="numeric" min="1" step="1" required disabled>
          <small data-stock-transfer-limit aria-live="polite"></small>
          <button class="button secondary" type="submit" disabled>Передать</button>
        </form>`:`<p>На этой полке пока нет ароматов для передачи.</p>`}
  </details>`:``}function we(e,t,{e:n,count:r,money:i,jar:a}){if(!e)return``;let{progress:o,reward:s,today:c,nextFlavor:l,completedMonths:u}=e,d=o.filter(({day:e})=>e).length,f=d===o.length,p=(e,t)=>`<button type="button" class="button secondary" data-action="management-proof"
    data-item="tasting-${n(e)}">${n(t)}</button>`;return`<details class="panel management-card management-tasting" data-tasting-month="${n(t)}">
    <summary><span>Дегустация месяца</span><strong data-tasting-progress>${r(d)} / ${r(o.length)}</strong></summary>
    <p>${f?`Дегустация пройдена. В кассу добавлено ${i(s)}.`:`Подай по порции каждого аромата из подборки. В зачёт идёт один аромат в день. Премия за полный набор ${i(s)}.`}</p>
    ${!f&&c?`<p class="management-good">Аромат за сегодня уже в зачёте.</p>`:``}
    <ul aria-label="Подборка дегустации">${o.map(({id:e,brand:t,name:r,day:i,tone:o})=>`<li data-tasting-flavor="${n(e)}"${i?` data-tasted`:``}>
      ${a(o)}<div><strong>${n(t)}</strong><small>${n(r)}</small></div>
      ${i?`<time class="management-good" datetime="${n(i)}">${n(ve.format(new Date(i)))}</time>`:e===l?`<span class="management-good" data-tasting-next>В плане</span>`:`<span>Ждёт заказа</span>`}</li>`).join(``)}</ul>
    ${f?p(t,`Сертификат выпуска`):``}
    ${u.length?`<details class="management-breakdown"><summary>Собранные выпуски</summary>
      <div class="management-tasting-history" data-tasting-history>${u.map(e=>p(e,Y(e))).join(``)}</div></details>`:``}
  </details>`}function Te(e,t,n,{e:r,count:i,money:a}){if(!e)return``;let{recipe:o,prices:s,seasonalPairs:c,suspended:l}=e,u=t.length,d=u>=2&&t.some(e=>P(e.id)!==P(t[0].id)),f=e.sameIngredient?`В рецепте две партии одного аромата. Выбери два разных аромата.`:`Аромат из прежнего рецепта недоступен. Выбери замену, чтобы вернуть микс в меню.`;return`<details class="panel management-card management-transfer management-signature" data-signature-panel>
    <summary>Микс заведения${o?` · в меню`:l?` · на паузе`:``}</summary>
    ${l?`<p class="management-unavailable">${f}</p>`:``}
    ${o?`<div class="management-signature-result" data-signature-mix tabindex="-1">
      <strong>${r(o.forecast.name)}</strong>
      <p>${r(o.strength)} · ${o.inSeason?`сезонное сочетание`:`сочетание вне сезона`} · доплата ${a(o.price)}.</p>
      <p data-signature-estimate>По прогнозу ${i(o.forecast.served)} из ${i(o.forecast.ordered)} заказов
        · доплаты ${a(o.forecast.revenue)}.</p>
      ${o.flavors.some(({portions:e})=>!e)?`<p class="management-unavailable">Один из ароматов закончился на полке.</p>`:``}
    </div>`:`<p>Смешай два аромата с полки и добавь свой микс в меню.</p>`}
    <p>На один заказ уходит по порции каждого аромата. Сезонные сочетания заказывают чаще.</p>
    <details class="management-fold"><summary>Книга миксов · рецепты сезона</summary>
      ${e.recipes.map(({name:e,price:t,ingredients:i})=>{let o=i.filter(({portions:e})=>!e);return`<article class="management-card"><strong>${r(e)}</strong>
          <small>${i.map(e=>r(h(e))).join(` + `)} · +${a(t)}</small>
          ${n?``:o.length?o.map(e=>`<a class="management-back" href="#management/supply/order/${r(e.id)}">Заказать · ${r(e.name)} ›</a>`).join(``):`<form data-signature-mix-form><input type="hidden" name="first" value="${r(i[0].id)}">
              <input type="hidden" name="second" value="${r(i[1].id)}"><input type="hidden" name="price" value="${t}">
              <button type="submit" class="button secondary">В меню</button></form>`}</article>`}).join(``)}</details>
    <p class="management-signature-season">Сейчас в сезон ${c.map(r).join(`, `)}.</p>
    ${n?`<p>Меню можно изменить после закрытия смены.</p>`:d||o||l?`<form data-signature-mix-form>
        ${d?X(`signature-first`,`first`,`Первый аромат`,u,o?.flavors[0],r)+X(`signature-second`,`second`,`Второй аромат`,u,o?.flavors[1],r)+`<label for="signature-price">Доплата к цене заказа</label>
          <select name="price" id="signature-price">${s.map(e=>`<option value="${e}"${e===o?.price?` selected`:``}>
            + ${a(e)}</option>`).join(``)}</select>
          <button type="submit" class="button primary">Сохранить микс</button>`:`<p>Для нового микса нужны два аромата в наличии.</p>`}
        ${o||l?`<button type="submit" class="button secondary" value="remove" formnovalidate>Убрать из меню</button>`:``}
      </form>`:`<p>Сначала пополни полку двумя разными ароматами.</p>`}
  </details>`}function Ee(e,{e:t,count:n,money:r,metrics:i,supplyTabs:a}){let o=e.flavors,s=e.upgrades.find(({id:e})=>e===`shelf`),{requests:c,exact:l,requested:u,assortment:d}=e.forecast.mix,f=c.filter(({count:e})=>e>0),g=new Map(o.brands.flatMap(({flavors:e})=>e.map(e=>[e.id,e]))),_=[...g.values()].filter(e=>e.portions>0&&e.unavailableForMix),v=e.liveClock||e.service||e.complaint,y=o.brands.filter(e=>e.inStock>0).toSorted((e,t)=>t.inStock-e.inStock).slice(0,8),b=(o.localFavorites??[]).map(e=>g.get(e)).filter(Boolean),x=(e,n)=>e.available?`<button type="button" class="button secondary"
    data-action="management-flavor-buy" data-item="${t(e.id)}" data-month="${t(o.month)}" data-total="${e.price}"
    aria-label="${t(`Купить «`+h(e)+`» за `+r(e.price))}">${t(n)}</button>`:``,S=(r,i)=>(o.transfer?.incoming?.[r]??[]).map(a=>{let o=Math.min(i,a.portions);return`<button type="button" class="button secondary" data-action="management-collect-stock" data-item="${t(r)}"
      data-from="${t(a.id)}" data-to="${t(e.locations.activeId)}" data-portions="${o}" data-day="${t(e.day)}">
      Забрать ${n(o)} порц. из «${t(a.name)}»</button>`}).join(``),C=e.booking,w=C?.flavor&&g.get(C.flavor.id),T=w&&!f.some(({id:e})=>e===`booking`),E=e=>`<i class="management-flavor-jar" data-tone="${t(e)}" aria-hidden="true"></i>`,D=(e,i=!1)=>{let a=f.some(({flavor:t})=>t===e.id);return`<article class="${i?`panel management-card management-drop`:`management-flavor-item`}" data-flavor-card="${t(e.id)}"
      tabindex="-1"${e.portions?` data-in-stock`:``}>
      <div class="management-flavor-name">${i?E(e.tone):``}<div>
        ${i||e.line||e.variantCode?`<small>`+t([i?m(e):e.line,e.variantCode].filter(Boolean).join(` · `))+`</small>`:``}
        <strong>${t(e.name)}</strong>
        <small>${t(p(e))}</small>
        <small>В игре · ${t(e.taste)} · ${t(e.strengthName)}${e.month&&e.month!==o.month?` · `+t(Y(e.month)):``}</small>
      </div></div>
      <div class="management-flavor-item-footer"><span class="${e.portions?`management-good`:`management-unavailable`}">На полке ${n(e.portions)} порц.</span>
        ${a?`<span class="management-flavor-requested">Просили сегодня</span>`:``}</div>
      ${x(e,`+ `+n(e.pack)+` порц. за `+r(e.price))}
      ${!e.available&&e.reason?`<small>${t(e.reason)}</small>`:``}
    </article>`},O=({profiles:e,exact:i,count:a})=>i===a?``:e.map(e=>{let i=[...g.values()].filter(t=>t.profile===e&&!t.unavailableForMix),o=f.filter(({flavor:t,profiles:n})=>t&&n.includes(e)).reduce((e,t)=>e+t.exact,0),s=i.reduce((e,t)=>e+t.portions,0)-o,c=i.filter(({available:e})=>e).toSorted((e,t)=>e.price-t.price)[0];return`<div class="management-flavor-hint"><small>${t(i[0]?.taste??`Сезонный аромат`)} · ${n(s)} порц. для микса</small>
        ${s<a&&c?x(c,c.name+` · `+r(c.price)):``}</div>`}).join(``),k=e=>{let i=g.get(e.flavor),a=`${n(e.exact)} из ${n(e.count)}`;return`<li class="management-flavor-request" data-mix-request="${t(e.id)}"
      data-ready="${e.exact===e.count}">
      <div class="management-title-row"><strong>${e.local?`Любимый аромат района`:J[e.id]}</strong><span>Попадания · ${a}</span></div>
      <p><q>${t(e.voice)}</q></p>
      <p class="management-request-target">${t(h({...i??{},...e}))}</p>
      <small>${t(e.strengthName)} по крепости</small>
      ${i&&e.exact<e.count?S(i.id,e.count-e.exact)+x(i,`+ `+n(i.pack)+` порц. за `+r(i.price)):``}
      ${e.id===`season`?O(e):``}
    </li>`};return`<section class="management-list" aria-label="Полка ароматов">${a}
    <article class="panel management-card management-shelf-overview">
      <div class="management-title-row"><h2 tabindex="-1" data-shelf-heading>Полка ароматов</h2><span>${t(o.season)}</span></div>
      ${i([`Бренды`,n(o.totalBrands)],[`Места на полке`,`${n(o.totalFlavors)} / ${n(o.capacity)}`],[`Порции`,n(o.totalPortions)])}
      <p class="management-shelf-income" data-shelf-income>
        <strong>Точные заказы по прогнозу · ${n(l)} из ${n(u)}</strong>
        ${d?.rate?`<span>За выбор ароматов · ${r(d.rate)} сверху за каждый точный заказ. Прогноз ${r(d.revenue)}.</span>`:`<span>Добавь разные ароматы, чтобы получать доплату за точные заказы.</span>`}
      </p>
      <ul class="management-stock-strip" aria-label="Бренды на полке">${y.map(({name:e,tone:r,inStock:i})=>`<li data-stocked="${i>0}">${E(r)}<strong>${t(e)}</strong>
          <small>${n(i)} ${q[ye.select(i)]}</small></li>`).join(``)}</ul>
      <p>Покупку сразу списываем из кассы. На сезонный микс уходят две порции разных ароматов.</p>
      <a class="button secondary" href="#management/supply/order">${o.recommendation?`Закупка под гостей`:`Оформить заказ табака`}</a>
      ${_.length?`<details class="management-fold" data-unavailable-stock>
        <summary>Недоступные остатки · ${n(_.length)}</summary>
        <p>Эти ароматы занимают места на полке и не участвуют в миксах.${v?` Списание доступно после смены.`:``}</p>
        ${_.map(r=>`<details class="management-fold">
          <summary>${t(h(r))} · ${n(r.portions)} порц.</summary>
          <p>${t(r.reason)}</p>
          ${v?``:`<p>Списать весь остаток и освободить одно место? Порции и деньги вернуть нельзя.</p>
          <button type="button" class="button secondary" data-action="management-flavor-discard"
            data-location="${t(e.locations.activeId)}" data-item="${t(r.id)}" data-portions="${r.portions}">
            Списать ${n(r.portions)} порц. без возврата</button>`}
        </details>`).join(``)}
      </details>`:``}
      ${b.length?`<details class="management-fold" data-district-favorites>
        <summary>Что чаще заказывают в этом районе</summary><ul class="management-forecast-mixes">
          ${b.map(e=>`<li data-district-flavor="${t(e.id)}"><div><strong>${t(h(e))}</strong>
            <small>На полке ${n(e.portions)} порц.</small></div>${x(e,`+ `+n(e.pack)+` порц. за `+r(e.price))}</li>`).join(``)}
        </ul></details>`:``}
      ${s&&(s.targetSlots||s.appearance)?`<details class="management-fold" data-shelf-expansion${o.totalFlavors>=o.capacity-2?` open`:``}>
        <summary>${s.targetSlots?`Расширить полку`:`Установленный стеллаж`}</summary>
        <div class="management-card">${s.appearance?`<p>${t(s.appearance)}</p>`:``}
          ${s.targetSlots?`<p>Мест для ароматов ${n(o.capacity)} → ${n(s.targetSlots)}.</p>
            ${s.available?`<button type="button" class="button secondary" data-action="management-upgrade"
              ${H(e,s,t)}>Расширить за ${r(s.cost)}</button>`:`<p>На расширение нужно ${r(s.cost)}.</p>`}`:``}
          ${s.appearance?`<a class="management-back" href="#room/business/walk">Посмотреть в зале ›</a>`:``}
        </div></details>`:``}
    </article>
    ${Te(o.signature,[...g.values()].filter(e=>e.portions>0&&!e.unavailableForMix),v,{e:t,count:n,money:r})}
    ${Ce(e,{e:t,count:n})}
    ${T?`<article class="panel management-card" data-booking-flavor-shelf>
      <h2 tabindex="-1">Заказ к брони ${C.today?`на сегодня`:`на завтра`}</h2>
      <p>${t(C.name)} просит «${t(h(w))}».</p>
      ${C.flavor.held?`<p class="management-good">Порция отложена для стола.</p>`:w.portions?`<p>На полке ${n(w.portions)} порц.</p>`:S(w.id,1)+(x(w,`+ `+n(w.pack)+` порц. за `+r(w.price))||`<p>${t(w.reason)}</p>`)}
    </article>`:``}
    <section class="panel management-card management-flavor-requests" aria-labelledby="management-flavor-requests">
      <h2 id="management-flavor-requests" tabindex="-1">Гости просят на эту смену</h2>
      ${f.length?`<ul>${f.map(k).join(``)}</ul>`:`<p>На этот вечер нет запросов.</p>`}
    </section>
    <div class="management-section-heading"><h2>Подборка месяца</h2><p>${t(Y(o.month))}</p></div>
    ${we(o.tasting,o.month,{e:t,count:n,money:r,jar:E})}
    ${o.drops.map(e=>D(e,!0)).join(``)}
    ${y.length?`<div class="management-section-heading"><h2>Ароматы на полке</h2>
      <a class="management-back" href="#management/supply/order/stocked">Найти на полке · ${n(o.totalFlavors)} ›</a></div>`:``}
    ${y.map(({id:e,name:r,tone:i,flavors:a,inStock:o})=>`<details class="panel management-card management-flavor-brand"
      data-flavor-brand="${t(e)}">
      <summary>${E(i)}<strong>${t(r)}</strong><small>${n(o)} на полке</small></summary>
      <div class="management-flavor-grid">
        ${a.filter(({portions:e})=>e>0).toSorted((e,t)=>t.portions-e.portions).slice(0,8).map(e=>D(e)).join(``)}
      </div><a class="management-back" href="#management/supply/order">Поиск по всему каталогу ›</a>
    </details>`).join(``)}
  </section>`}function De(e,{count:t,money:n}){return e?`<aside class="panel management-card management-table-repair" data-table-repair>
    <h2>Столик повреждён</h2>
    <p>Закрыто ${t(e.seats)} места. После ремонта они вернутся в прогноз.</p>
    ${e.available?`<button type="button" class="button primary" data-action="management-fix-table"
      data-total="${e.price}">Починить за ${n(e.price)}</button>`:`<p class="management-unavailable">Для ремонта нужно ${n(e.price)}.</p>`}
  </aside>`:``}function Oe(e,{e:t,count:n,money:r,signedMoney:i,metrics:a,supplyTabs:o}){let{current:s,coal:c,stoves:l,coals:u,damage:d,spare:f,risks:p}=e.station,{serving:m}=e.forecast,h=e=>a([`Подача`,n(e.minutes)+` мин`],[`С опозданием`,n(e.late)],[`Довольны`,n(e.liked),`good`],[`Прибыль`,i(e.profit),e.profit>=0?`good`:`bad`]),g=(e,n)=>e.installed?`<p class="management-good">Установлена</p>`:e.available?`<button type="button" class="button primary" data-action="management-stove" data-item="${t(e.id)}"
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
    ${De(d,{count:n,money:r})}
  </section>`}function ke(e,{count:t,money:n}){let{averageProfit:r,occupancy:i}=e;return r==null?``:`<p class="market-performance">${r<0?`Убыток`:`Прибыль`} за смену <strong class="${r<0?`management-bad`:r>0?`management-good`:``}">${n(Math.abs(r))}</strong>${i==null?``:` · Занято ${t(i)}% мест`}</p>`}function Ae(e,{e:t,count:n,money:r},i){let{valuation:a,assets:o,price:s,cash:c,fund:l}=e,{percent:u,base:d,basePercent:f,shifts:p,satisfaction:m,factors:h}=a;return`<details class="market-valuation"><summary>Как сложилась цена</summary>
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
  </details>`}const je=(e,t,{price:n,total:r},i)=>`data-day="${i(e)}" data-location="${i(t)}" data-price="${n}" data-total="${r}"`;function Me(e,{e:t,count:n,money:r,picture:i,certificateTitle:a,date:o}){let s=e.locations.market;if(!s)return``;let{day:c,location:l,offers:u,sale:d,last:f}=s,p=f?.kind===`sell`&&f.venue===f.recipient;return`<details class="panel management-card venue-market" data-venue-market>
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
        ${ke(e.valuation,{count:n,money:r})}
        ${Ae(e,{e:t,count:n,money:r},!1)}
        ${e.available?`<button type="button" class="button secondary" data-action="management-market-buy" data-item="${t(e.id)}" ${je(c,l,e,t)} aria-label="Купить «${t(e.name)}» за ${r(e.total)}">Купить</button>`:`<p class="market-unavailable">${t(e.reason)}</p>`}
      </article>`).join(``):`<p>Сегодня предложений нет.</p>`}
    </section>
    ${d?`<section class="market-sale" data-market-sale="${t(d.id)}" aria-labelledby="market-sale-title">
      <h3 id="market-sale-title">Продажа своего клуба</h3><h4>${t(d.name)}</h4>
      ${d.available||d.valuation.base>0?`<p class="market-asking"><span>${d.returnsToGarage?`Касса гаража после продажи`:`К получению`}</span><strong>${r(d.total)}</strong></p>
        ${ke(d.valuation,{count:n,money:r})}
        ${Ae(d,{e:t,count:n,money:r},!0)}`:``}
      ${d.available?`<button type="button" class="button secondary" data-action="venue-review-sale" aria-haspopup="dialog">Посмотреть условия продажи</button>
        <p data-sale-error role="alert" class="management-risk-text" hidden></p>
        <dialog class="name-dialog market-sale-dialog" data-sale-confirm aria-labelledby="sale-confirm-title" aria-describedby="sale-confirm-impact">
          <h2 id="sale-confirm-title">Продать «${t(d.name)}»?</h2>
          <p class="night-dialog-pane" tabindex="0" id="sale-confirm-impact">${d.returnsToGarage?`Ты вернёшься в пустой гараж. За сам клуб получишь ${r(d.price)}. С учётом остатка денег в кассе гаража будет ${r(d.total)}.`:`Этот филиал уйдёт из твоей сети. Цена клуба · ${r(d.price)}. Вместе с остатком денег в кассу «${t(d.recipientName)}» поступит ${r(d.total)}.`}</p>
          <div class="dialog-actions"><button type="button" class="button secondary" data-action="venue-keep-club" autofocus>Оставить клуб</button>
            <button type="button" class="button primary" data-action="management-market-sell" ${je(c,d.id,d,t)}>Продать за ${r(d.price)}</button></div>
        </dialog>`:`<p class="market-unavailable">${t(d.reason)}</p>`}
    </section>`:``}
    ${s.certificates?.length?`<details class="market-certificates" data-market-certificates><summary>Сертификаты проданных клубов · ${n(s.certificates.length)}</summary>
      <ul>${s.certificates.map(e=>`<li><button type="button" class="button secondary" data-action="management-proof" data-item="${t(e.id)}" data-proof-venue="${t(e.venue)}">
        <strong>${t(a(e.id))}</strong><small>${t(e.name)} · <time datetime="${t(e.day)}">${t(o(e.day))}</time></small></button></li>`).join(``)}</ul>
    </details>`:``}
  </details>`}const Ne=`(max-width: 640px) calc(100vw - 56px), 410px`,Pe=[[`evening`,`Меню и брони`],[`supply`,`Закупки`],[`interior`,`Зал`],[`team`,`Команда`],[`awards`,`Премии`]],Fe={satisfaction:`Сравни отзывы при разных тарифах. Ремонт и подготовленная команда помогают гостям остаться довольными.`,returnRate:`Хорошие отзывы приводят новых постоянных гостей. Проверь, сколько из них побывало в последних сменах.`,margin:`Открой расходы за вечер. Сравни выручку после смены с оплатой команды, поставками и содержанием зала.`},Ie={liked:`Понравилось`,disliked:`Не понравилось`,"turned-away":`Не хватило мест`},Le={first:`Первый визит`,regular:`Постоянный гость`},Re={exact:`Подали заказанный аромат.`,substituted:`Подобрали близкий аромат.`,fallback:`Подали другой аромат.`},Z=new Intl.DateTimeFormat(`ru-RU`,{month:`short`,day:`numeric`,timeZone:`UTC`}),Q=new Intl.DateTimeFormat(`ru-RU`,{dateStyle:`long`,timeZone:`UTC`}),ze=new Intl.DateTimeFormat(`ru-RU`,{month:`long`,year:`numeric`,timeZone:`UTC`}),Be=new Intl.DateTimeFormat(`ru-RU`,{weekday:`short`,day:`numeric`,month:`short`,timeZone:`UTC`}),Ve=[`Пн`,`Вт`,`Ср`,`Чт`,`Пт`,`Сб`,`Вс`],He=e=>`#management/awards/visit/`+encodeURIComponent(e),Ue=e=>`#management/awards/visit-player/`+encodeURIComponent(e);function We({canInteract:e,favorite:t,guestbook:n},{e:r,count:i}){return!e&&!n?``:`<section class="panel management-card management-room-social" data-player-room-social
      aria-label="${n?`Книга гостей`:`Избранное`}">
    <div class="management-room-social-heading">
      ${n?`<div><h2>Книга гостей</h2>${e?`<p>Оставь залу один анонимный комплимент.</p>`:``}</div>`:``}
      ${e?`<button class="button secondary" type="button" data-action="room-favorite" data-favorite="${t}">
        ${x(`star`)}${t?`Убрать из избранного`:`Сохранить зал`}</button>`:``}
    </div>
    ${n?`<ul class="management-room-reactions" aria-label="Комплименты залу">
      ${n.reactions.map(({id:t,label:a,count:o})=>{let s=`<span>${r(a)}</span><b>${i(o)}</b>`;return`<li>${e?`<button type="button" data-action="room-reaction" data-reaction="${r(t)}"
          aria-pressed="${n.selected===t}">${s}</button>`:`<div>${s}</div>`}</li>`}).join(``)}
    </ul>`:``}
  </section>`}function Ge(e,t,{e:n,count:r}){let i=new Set(t.map(({id:e})=>e)),a=e.filter(({id:e})=>!i.has(e)),o=e=>`<ul class="management-player-rooms">${e.map(({id:e,name:t,place:r})=>`<li><a href="${Ue(e)}"><strong>${n(t)}</strong><small>${n(r)}</small><span aria-hidden="true">›</span></a></li>`).join(``)}</ul>`;return`<article class="panel management-card management-room-directory">
    <section aria-labelledby="favorite-rooms-title">
      <h2 id="favorite-rooms-title">${x(`star`)}Избранные залы</h2>
      ${t.length?o(t):`<p>Сохрани понравившийся зал во время визита.</p>`}
    </section>
    <section aria-labelledby="open-rooms-title">
      <h2 id="open-rooms-title">${x(`door`)}Открытые залы</h2>
      ${a.length?o(a.slice(0,6)):`<p>${e.length?`Все открытые залы уже в избранном.`:`Другие игроки пока не открыли залы.`}</p>`}
      ${a.length>6?`<details><summary>Ещё залы · ${r(a.length-6)}</summary>${o(a.slice(6))}</details>`:``}
    </section>
  </article>`}function Ke(t,d,{escapeHtml:p,money:m,digits:v,awardBoard:x,russiaBoard:C,awardVisit:T,playerRoom:E,calendarData:ee,selectedCalendarDay:M,weekData:P,selectedPlanDay:F,previewBranch:I,staffRole:ue,priceTariff:de,inventoryTab:fe,certificateTitle:ge=()=>`Сертификат клуба`}){let L=e=>v.format(e),R=e=>m(e).replace(` ₽`,`\xA0₽`);if(d===`inventory`)return ce(t,fe,{e:p,count:L,money:R});let z=!!(t.liveClock||t.service||t.complaint),B=e=>`${e<0?`−`:`+`}${R(Math.abs(e))}`,V=e=>e?`<p data-shift-weather="${p(e.id)}"><strong>${p(e.label)}${e.demand?` · ${e.demand<0?`−`:`+`}${L(Math.abs(e.demand))} к спросу`:``}</strong>${e.reason?` · ${p(e.reason)}`:``}</p>`:``,H=e=>e==null?`—`:`${L(e)} из 5`,U=e=>`<h2>${p(e)}</h2>`,W=(e,t,n=t)=>`<button type="button" class="button secondary"
    data-action="management-proof" data-item="${e}" aria-label="${p(n)}">${p(t)}</button>`,G=(...e)=>`<dl class="management-metrics">${e.map(([e,t,n])=>`<div><dt>${p(e)}</dt><dd${n?` class="management-${n}"`:``}>${p(t)}</dd></div>`).join(``)}</dl>`,K=(e,n,r)=>{if(!e)return``;let{forecast:i}=t,a=t=>`${L(i[t])} → ${L(e[t])}`,{profitDelta:o,paybackShifts:s}=e,c=o>0?`good`:o<0?`bad`:`unavailable`;return`<details class="management-investment"><summary>${p(n)}</summary>
      <div class="management-investment-body">
        ${G([`Мест`,a(`capacity`)],[`Гостей`,a(`guests`)],[`Довольны`,a(`liked`)],...r?[[`Настроение команды`,L(r.morale)+` из 100`],[`Средняя подача`,L(r.minutes)+` мин`]]:[],...r?.teamwork==null?[]:[[`Сыгранность`,L(r.teamwork)+` из 100`]],[`Разница в прибыли`,o?B(o):R(0),c])}
        ${s?`<p>Смен до окупаемости при таком же вечере · <strong>${L(s)}</strong></p>`:``}
      </div></details>`},ve={players:`awards`,jobs:`team`,bowls:`supply`,supplies:`supply`,flavors:`supply`,station:`supply`,tobacco:`supply`,certificates:`interior`,kitchen:`interior`,uniform:`team`,report:`evening`,cash:`evening`,calendar:`evening`,weekly:`evening`,prices:`evening`,planning:`evening`}[d]??d,ye=Pe.filter(([e])=>e!==`awards`||t[e]).map(([e,t])=>`<a href="#management${e===`evening`?``:`/${e}`}"${e===ve?` aria-current="page"`:``}>${t}</a>`).join(``),q=`<nav class="management-award-tabs" aria-label="Таблицы премий">
    <a href="#management/awards/russia"${d===`russia`?` aria-current="page"`:``}>Россия</a>
    <a href="#management/awards"${d===`awards`?` aria-current="page"`:``}>Заведения мира</a>
    <a href="#management/awards/players"${d===`players`?` aria-current="page"`:``}>Клубы игроков</a>
  </nav>`;if(d===`russia`)return se(C,{e:p,count:L,tabs:q});let J=`<nav class="management-award-tabs management-supply-tabs" aria-label="Закупки клуба">
    <a href="#management/supply/flavors"${d===`flavors`?` aria-current="page"`:``}>Полка ароматов</a>
    <a href="#management/supply/order"${d===`tobacco`?` aria-current="page"`:``}>Заказ табака</a>
    <a href="#management/supply/station"${d===`station`?` aria-current="page"`:``}>Печь и уголь</a>
    <a href="#management/supply"${d===`supply`?` aria-current="page"`:``}>Кальяны</a>
    <a href="#management/supply/bowls"${d===`bowls`?` aria-current="page"`:``}>Чаши</a>
    ${t.supplies?`<a href="#management/supply/stock"${d===`supplies`?` aria-current="page"`:``}>Расходники</a>`:``}
  </nav>`,Y={e:p,count:L,money:R,signedMoney:B,metrics:G,supplyTabs:J};function X(e){return`<details class="management-breakdown"><summary>Выручка и расходы</summary><dl>
      ${e.lines.map(({label:e,amount:t})=>`<div><dt>${p(e)}</dt><dd>${B(t)}</dd></div>`).join(``)}
      ${e.tax&&!e.tax.amount?`<div><dt>Игровой налог на прибыль</dt><dd>0 ₽</dd></div>`:``}
      <div><dt>Итого за вечер</dt><dd class="management-${e.profit>=0?`good`:`bad`}">${B(e.profit)}</dd></div>
    </dl>${e.tax?`<p>Налог ${L(e.tax.rate)}% с прибыли после расходов. За эту смену база ${R(e.tax.base)}.</p>`:``}</details>`}function be(e){return e.menuOrders?`<ul class="management-order-split" aria-label="Заказы по тарифам">${e.menuOrders.map(({name:e,price:t,guests:n,liked:r,served:i})=>`<li><strong>${p(e)}${Number.isFinite(t)?` · `+R(t):``}</strong>
        <small>${i==null?`Заказов `+L(n):`Подали `+L(i)+` из `+L(n)} · Довольны ${L(r)}</small></li>`).join(``)}</ul>`:e.orderPrice?`<p data-shift-order-price>Цена кальяна <strong>${R(e.orderPrice)}</strong></p>`:``}function xe(e){if(!e.teamFinish)return``;let{orders:t,coal:n,calls:r}=e.teamFinish;return`<p data-team-finish-summary><strong>После передачи команде</strong><br>${[t&&`Столиков с принятыми заказами `+L(t),n&&`Замен угля `+L(n),r&&`Завершённых вызовов `+L(r)].filter(Boolean).join(` · `)||`Смена завершилась.`}</p>`}function Se({guestFeedback:e,tariff:t}){if(!e?.notes.length)return``;let{notes:n,returned:r,joined:i,lapsed:a}=e,o=[[`Вернулись`,r],[`Стали постоянными`,i],[`Стали заходить реже`,a]],s=n.some(({kind:e})=>e===`turned-away`),c=n.some(({kind:e})=>e===`disliked`);return`<section class="management-feedback" aria-labelledby="management-feedback">
      <h3 id="management-feedback">Что сказали гости</h3>
      <ul class="management-reviews">${n.map(({name:e,kind:t,visitor:n,text:r})=>`
        <li data-review="${p(t)}">
          <div class="management-review-by"><strong>${p(e)}</strong><span>${p(Ie[t])}</span></div>
          <p><q>${p(r)}</q></p>
          ${Le[n]?`<small>${p(Le[n])}</small>`:``}
        </li>`).join(``)}</ul>
      ${o.some(([,e])=>e.length)?`<dl class="management-guest-changes">${o.filter(([,e])=>e.length).map(([e,t])=>`<div><dt>${p(e)}</dt><dd>${p(t.join(`, `))}</dd></div>`).join(``)}</dl>`:``}
      ${s?`<a class="management-back" href="#management/interior">Больше мест в зале <span aria-hidden="true">›</span></a>`:c&&t===`premium`?`<a class="management-back" href="#management/team">Найм и обучение команды <span aria-hidden="true">›</span></a>`:``}
    </section>`}function Ce(){return t.regularGuests?.length?`<details class="panel management-card management-guests"><summary>Постоянные гости · ${L(t.regularGuests.length)}</summary>
      <ul class="management-guest-list">${t.regularGuests.map(({name:e,visits:n,lastDay:r,favorite:i})=>`
        <li><canvas class="floor-guest" width="20" height="20" data-regular-portrait="${p(e)}" aria-hidden="true"></canvas>
          <strong>${p(e)}</strong>${n>0?`<small>Визитов в журнале ${L(n)} · ${r===t.day?`сегодня`:Z.format(new Date(r))}</small>`:``}
          ${i?`<small>Любит «${p(h(i))}»</small>`:``}</li>`).join(``)}</ul></details>`:``}function we(e){if(!e.mix||!e.serving)return``;let{mix:t,serving:n,coalRounds:r,tableOrderResults:i}=e;return`<section class="management-shift-service" aria-label="Миксы и подача">
      <h3>Миксы и подача</h3>
      ${G([`Попали в запрос`,`${L(t.exact)} из ${L(t.requested)}`,`good`],[`Заменили аромат`,L(t.substituted)],[`Подали базовый микс`,L(t.fallback-(t.mistakes??0))],...t.mistakes?[[`Ошибки аромата`,L(t.mistakes),`bad`]]:[],[`Средняя подача`,L(n.minutes)+` мин`],[`Дольше нормы`,L(n.late)],...n.coalLate?[[`Задержки замены угля`,L(n.coalLate),`bad`]]:[],[`Доплаты за миксы`,B(t.revenue+(t.assortment?.revenue??0))])}
      <p>${p(n.stove)} · ${p(n.coal)}</p>
      ${i?`<div data-table-order-results><h4>Заказы у столиков</h4>
        <p>Подали <strong>${L(i.served)}</strong> · Попросили любимый микс <strong>${L(i.favorites)}</strong></p>
        ${i.unserved?`<p>Ушли без заказа <strong>${L(i.unserved)}</strong></p>`:``}
        ${i.mistakes?`<p>Исправлено ошибок <strong>${L(i.remade)} из ${L(i.mistakes)}</strong></p>`:``}</div>`:``}
      ${r?`<div data-coal-rounds><h4>Замена угля за смену</h4>
        <p>При обходе <strong>${L(r.automatic)}</strong> · По вызову <strong>${L(r.called)}</strong> ·
        Не успели <strong>${L(r.missed)}</strong></p>
        ${r.missed?`<a class="management-back" href="#management/supply/station">Подобрать уголь на следующую смену ›</a>`:``}</div>`:``}
      ${t.signature?`<p data-signature-receipt><strong>Микс заведения · ${p(t.signature.name)}</strong><br>
        Подали ${L(t.signature.served)} из ${L(t.signature.ordered)} · доплаты ${R(t.signature.revenue)}.</p>`:``}
      ${Te(e)}
      ${t.used.length?`<details class="management-investment"><summary>Что израсходовали с полки</summary>
        <ul class="management-stock-used">${t.used.map(({brand:e,name:t,portions:n})=>`<li><span>${p(e)} · ${p(t)}</span><strong>${L(n)} порц.</strong></li>`).join(``)}</ul></details>`:``}
    </section>`}function Te(e,t=!1){if(!e.strengths)return``;let n=e.strengths.reduce((e,t)=>e+t.requested-t.matched,0);return`<div class="management-strength-orders">
      <table aria-label="Заказы по крепости">
        <thead><tr><th scope="col">Крепость</th><th scope="col">Заказ</th>
          <th scope="col">Подача</th><th scope="col">Точно</th></tr></thead>
        <tbody>${e.strengths.map(({id:e,name:t,requested:n,served:r,matched:i})=>`<tr data-strength="${p(e)}">
          <th scope="row">${p(t)}</th><td>${L(n)}</td><td>${L(r)}</td><td>${L(i)}</td></tr>`).join(``)}</tbody>
      </table>
      <p>${t?`Потребуется замена`:`Подали другую крепость`} · ${L(n)}</p>
    </div>`}function ke(e){let t=e.forecastAtOpen;if(!t)return``;let n={guests:e.guests,liked:e.liked,minutes:e.serving.minutes,profit:e.profit},r=[[`guests`,`Гостей`,L],[`liked`,`Довольны`,L],[`minutes`,`Средняя подача`,e=>L(e)+` мин`],[`profit`,`Прибыль`,e=>e?B(e):R(0)]],i=[e.inspection?.status===`seized`?`Проверка изъяла партию`:``,...(e.inspections??[]).filter(({status:e})=>e===`corrected`).map(({title:e})=>e),...(e.staffing?.events??[]).map(({title:e})=>e),e.incident?.title,e.serviceMove?.id===`keep`?``:e.serviceMove?.label,e.complaint?.cost||e.complaint?.recovered?`Решение по жалобе гостя`:``].filter(Boolean);return`<details class="management-breakdown" data-evening-comparison>
      <summary>План и факт</summary><p>Прогноз до открытия → итог смены</p>
      <dl>${r.map(([e,r,i])=>`<div data-evening-field="${e}"><dt>${r}</dt>
        <dd>${p(i(t[e]))} <span aria-hidden="true">→</span> ${p(i(n[e]))}</dd></div>`).join(``)}</dl>
      ${i.length?`<ul>${[...new Set(i)].map(e=>`<li>${p(e)}</li>`).join(``)}</ul>`:``}
    </details>`}function Ae(n){let r=t.awards?.countedShifts?.find(({day:e})=>e===n.day),i=r?r.number===n.number?`Эта смена вошла в зачёт премий.`:r.number==null?`За этот день в зачёте премий уже есть смена.`:`За ${Z.format(new Date(r.day))} в зачёт пошла смена №${L(r.number)}.`:``,s=n.queueReturn,c=s?.members?.filter(e=>e.seated).map(e=>e.name).join(`, `),l=s?.members?.filter(e=>!e.seated).map(e=>e.name).join(`, `);return`<div class="management-report">
      <div class="management-report-summary" id="management-result" tabindex="-1">
        ${re(n,{count:L,money:R})}
      ${o(n,{e:p,money:R})}
      ${y(n.standardResult,p)}
      ${g(n.missionCrates,p)}
        ${O(n.incident,p)}
        ${te(n.adaptedStaff,p)}
        ${xe(n)}
        ${f(n.floorDecisions,{e:p,detailed:!0,feedback:n.guestFeedback})}
        ${e(n.neon)}
        ${s?.members?`<p data-shift-queue-return>Из вчерашней очереди · сели ${L(s.seated)} из ${L(s.guests)}.
          ${c?p(c)+`.`:``}${l?` Без места · `+p(l)+`.`:``}</p>`:``}
        ${n.serviceMove?`<p>${p(n.serviceMove.result)}</p>`:``}
        ${n.menuOrderSales?`<p data-menu-order-sales>Кальяны принесли <strong>${R(n.menuOrderSales.actual)}</strong> при плане ${R(n.menuOrderSales.expected)}. Расходники учтены в затратах смены.</p>`:``}
        ${ke(n)}
      </div>
      ${a(n,{count:L})}
      ${k(n.marketing,{e:p,count:L,money:R})}
      ${w(n.development,{e:p,money:R})}
      ${n.networkGoal?`<div class="fund-result" data-network-goal-receipt><strong>${p(n.networkGoal.name)}</strong>
        <p>${n.networkGoal.reward?`Цель сети выполнена. В кассу первого заведения поступило `+R(n.networkGoal.reward)+`.`:`Смена пошла в зачёт этого заведения. Дней с результатом · `+L(n.networkGoal.dates)+`.`}</p>
        <a class="management-back" href="#management/locations">К заведениям ›</a></div>`:``}
      ${n.networkGoalMiss?`<div class="fund-result" data-network-goal-miss><strong>${p(n.networkGoalMiss.name)} · вне зачёта</strong>
        <p>${n.networkGoalMiss.checks.map(({metric:e,actual:t,target:n})=>e===`guests`?`Гостей `+L(t)+` из `+L(n):e===`profit`?`Чистая прибыль `+R(t)+` при цели `+R(n):`Довольны `+L(t)+`% при цели `+L(n)+`%`).join(` · `)}.</p></div>`:``}
      ${i?`<p class="management-credited-shift" data-award-receipt>${p(i)}
        <a class="management-back" href="#management/awards">К премиям <span aria-hidden="true">›</span></a></p>`:``}
      ${b(t,{e:p,count:L,money:R})}
      ${ae(t,n,p)}
      <a class="button primary" href="#room/business">Вернуться в клуб</a>
      ${he(n,t.hallPlan?.comparison,{e:p,count:L,money:R})}
      <details class="management-fold"><summary>Гости, заказы и расходы</summary>
      <div class="management-card">
      <p>${p(n.name)} · ${p(t.menu.find(({id:e})=>e===n.tariff)?.name??``)}</p>
      ${n.inspections?n.inspections.map(({id:e,title:t,status:n,detail:r,cost:i,href:a,actionLabel:o})=>`<aside class="management-story-note management-inspection" data-inspection="${p(n)}" data-agency="${p(e)}">
          <strong>${p(t)}</strong><p>${p(r)}</p>
          ${i?`<p>Расход · ${R(i)}</p>`:``}
          ${a?`<a class="management-back" href="${p(a)}">${p(o)} ›</a>`:``}</aside>`).join(``):n.inspection?`<aside class="management-story-note management-inspection" data-inspection="${p(n.inspection.status)}">
        <strong>Проверка Роспотребнадзора</strong>
        ${n.inspection.status===`seized`?`<p>Изъята вся партия · ${L(n.inspection.units)} ед. на ${R(n.inspection.loss)}. Для гостей купили запас с документами.</p>`:`<p>Документы в порядке. Партия осталась в клубе.</p>`}</aside>`:``}
      ${n.incident?`<aside class="management-story-note management-incident" data-incident="${p(n.incident.id)}">
        <strong>${p(n.incident.title)}</strong>
        ${n.incident.actor?`<p>Кальянный мастер · ${p(n.incident.actor)}</p>`:``}
        <p>${p(n.incident.detail)}</p>
        ${n.incident.cost?`<p>Расход · ${R(n.incident.cost)}</p>`:``}
        ${n.incident.brokenBowl?`<a class="management-back" href="#management/supply/bowls">К чашам ›</a>`:n.incident.id===`tipped`&&t.station.damage?`<a class="management-back" href="#management/interior">Починить столик ›</a>`:[`master-flask`,`guest-flask`].includes(n.incident.id)&&!t.station.spare.inStock?`<a class="management-back" href="#management/supply/station">Купить запасную колбу ›</a>`:n.incident.actor?`<a class="management-back" href="#management/team">Посмотреть график команды ›</a>`:``}
      </aside>`:``}
      ${n.staffing?.events?.length?`<section class="management-staff-report" aria-label="Что случилось в команде">
        <h3>Что случилось в команде</h3>
        ${n.staffing.events.map(({id:e,title:t,staff:n,detail:r,cost:i})=>`<aside class="management-story-note" data-staff-event="${p(e)}">
          <strong>${p(t)}</strong><p>${p(n)}</p><p>${p(r)}</p>
          ${i?`<p>Потери · ${R(i)}</p>`:``}</aside>`).join(``)}
        <a class="management-back" href="#management/team">График и сверка кассы ›</a>
      </section>`:``}
      ${n.complaint?`<aside class="management-story-note management-complaint-result" data-complaint-result="${p(n.complaint.cause)}">
        <strong>Разговор с гостем</strong>
        <p>${p(n.complaint.guest)} · ${p(n.complaint.title)}</p>
        <p>${n.complaint.manager?p(n.complaint.manager)+` · `:``}${p(n.complaint.response)}</p>
        ${G([`Изменили мнение`,L(n.complaint.recovered)+` из `+L(n.complaint.table)],[`Расход на решение`,R(n.complaint.cost)])}
      </aside>`:``}
      ${n.rhythm?`<aside class="management-story-note" data-rhythm-reward="${n.rhythm.amount?`won`:`lost`}">
        <strong>Ритм зала · ${n.rhythm.amount?B(n.rhythm.amount):`серия прервалась`}</strong>
        <p>${n.rhythm.amount?`${L(n.rhythm.level)} из 3. Бонус поступил в кассу отдельно от прибыли.`:n.rhythm.reason===`team`?`Гостю ответила команда. Бонус не начислен.`:n.rhythm.reason===`missed`?`Время на ответ истекло. Бонус не начислен.`:`Ты выбрал другой ответ. Бонус не начислен.`}</p>
      </aside>`:``}
      ${n.weeklyBonus?`<a class="management-story-note management-weekly-reward" href="#management/weekly">
        <strong>Задача недели выполнена · ${B(n.weeklyBonus.amount)}</strong><span>${p(n.weeklyBonus.title)}</span></a>`:``}
      ${n.tastingBonus?`<a class="management-story-note management-weekly-reward" href="#management/supply/flavors" data-tasting-bonus>
        <strong>${p(n.tastingBonus.title)} · ${B(n.tastingBonus.amount)}</strong><span>Поданы все ароматы подборки.</span></a>`:n.tastingFlavor?`<p data-tasting-receipt>В зачёте месяца · ${p(h(n.tastingFlavor))}.</p>`:``}
      ${n.premises?`<p>Помещение · ${p(n.premises.name)}</p>`:``}
      ${V(n.weather)}
      ${n.staffing?.members.length?`<p>В смене · ${p(n.staffing.members.join(`, `))}</p>`:``}
      ${n.crew?`<p data-crew-morale>Настроение команды <strong>${L(n.crew.morale)} из 100</strong>.
        ${n.crew.manager?`Управляющий в смене · ${p(n.crew.manager)}.`:``}</p>`:``}
      ${n.crew?.teamwork?.score==null?``:`<p data-shift-teamwork>Сыгранность в этой смене <strong>${L(n.crew.teamwork.score)} из 100</strong>.</p>`}
      ${n.crew?.teamwork?.trainedMentor?`<p data-shift-mentored>Наставник ускорил адаптацию новичков.</p>`:``}
      ${n.supplyOrder&&n.inspection?.status!==`seized`?`<p>Расходники · ${p(n.supplyOrder.supplier)} · из партии на ${L(n.supplyOrder.units)} гостей</p>`:``}
      ${n.secondRoomPlan?`<p>Второй зал · ${p(t.progression?.secondRoomPlan?.options.find(({id:e})=>e===n.secondRoomPlan)?.name??``)}</p>`:``}
      ${n.kitchen?`<aside class="management-story-note" data-kitchen-report><strong>${p(n.kitchen.name)}</strong>
        ${n.kitchen.menuId?`<p data-kitchen-report-menu="${p(n.kitchen.menuId)}">${p(n.kitchen.menu)}</p>`:``}
        <p>${n.kitchen.cook?`Повар ${p(n.kitchen.cook)}. Кухня выполнила ${L(n.kitchen.served)} из ${L(n.kitchen.ordered)} заказов. Выручка ${R(n.kitchen.revenue)}.`:`Кухня была закрыта. Повар в смену не вышел.`}</p>
        ${n.kitchen.assisted?`<p data-kitchen-assisted>Одно блюдо выдали после помощи на выдаче.</p>`:``}</aside>`:``}
      ${n.uniform?`<p data-uniform-report>${p(n.uniform.name)} в смене. Уход обошёлся в ${R(n.uniform.care)}.</p>`:``}
      ${G([`Гостей`,L(n.guests)],[`Понравилось`,L(n.liked),`good`],[`Не понравилось`,L(n.disliked),`bad`],[n.queueReturn?.members?`Постоянных`:`Вернулись`,L(n.regulars)],[`Новых постоянных`,L(n.newRegulars),`good`],[`Не хватило мест`,L(n.turnedAway)])}
      ${be(n)}
      ${n.workbench?`<p data-workbench-receipt>${p(n.workbench.bowl.name)} · ${p(n.workbench.packing.name)}
        ${n.workbench.care.used?` · `+p(n.workbench.care.name)+` · 1 доза`:``}</p>`:``}
      ${we(n)}
      ${n.booking?`<aside class="management-story-note management-reservation" aria-label="Итог бронирования">
        <strong>${n.booking.attended?`Гости по брони`:`Компания не поместилась`}</strong>
        <p>${p(n.booking.name)} · стол на ${L(n.booking.seats)} гостя</p>
        ${n.booking.flavor?`<p data-booking-flavor-result="${p(n.booking.flavor.status)}">
          Просили «${p(h(n.booking.flavor))}». ${Re[n.booking.flavor.status]}</p>`:``}</aside>`:``}
      ${n.groupBooking?`<aside class="management-story-note management-reservation" data-group-booking-result>
        <strong>${p(n.groupBooking.title)}</strong>
        <p>${n.groupBooking.organizer?p(n.groupBooking.organizer)+` · `:``}${L(n.groupBooking.seats)} гостей.
          ${n.groupBooking.seated?`Вся компания села.`:`Компания осталась без стола.`}</p>
        ${n.groupBooking.missing.map(e=>`<p>${p(e)}</p>`).join(``)}
        <p>Доплата ${R(n.groupBooking.fee)}. Подготовка ${R(n.groupBooking.preparation)}.</p>
      </aside>`:``}
      ${s&&!s.members?`<p data-shift-queue-return>Из вчерашней очереди вернулись ${L(s.guests)}.
        ${s.seated?`Для компании нашли стол.`:`Компания снова ушла из-за тесной посадки.`}</p>`:``}
      ${Se(n)}
      ${t.reviews?.last?.number===n.number&&t.reviews.last.count?`<a class="management-back" href="#management/reviews">
        Оценки за этот вечер · ${H(t.reviews.last.average)} <span aria-hidden="true">›</span></a>`:``}
      ${n.guests>0&&n.guestFeedback?.notes.length&&n.premises?.id===t.premises?.current.id?`<a class="management-back" href="#room/business/table">В зал к гостям <span aria-hidden="true">›</span></a>`:``}
      ${n.training?`<aside class="management-story-note"><strong>Обучение завершено</strong>
        <p>${p(n.training.staffName)} · ${p(n.training.name)}</p></aside>`:``}
      ${X(n)}
      </div></details>
    </div>`}function je(){return t.lastShift?Ae(t.lastShift):`<div class="management-report"><p>Прими первых гостей, и здесь появятся итоги смены.</p>
          <a class="button primary" href="#room/business">Вернуться в клуб</a></div>`}function Ke(e,t,n){if(!t)return``;let r=n===`lastMonth`,i=r?30:7,a=e=>e?B(e):R(0),o=({from:e,through:t})=>`${Z.format(new Date(e))} – ${Z.format(new Date(t))}`,s=e=>e.previous?.shifts?`<small class="management-network-trend" data-period-change>К прошлым 30 дням ${a(e.profit-e.previous.profit)}</small>`:``;return`<details class="panel management-card management-network-summary" name="network-period" ${r?`data-network-month`:`data-network-week`}>
      <summary>${r?`Сравнить заведения за 30 дней`:`Итоги сети за 7 дней`}</summary>
      <p>${p(o(t))}</p>
      ${G([`Работало клубов`,L(t.venues)],[`Смены`,L(t.shifts)],[`Гостей`,L(t.guests)],[`Прибыль смен`,a(t.profit),t.profit>=0?`good`:`bad`])}
      ${r?`<p>${t.previous.shifts?`Прибыль смен за прошлые 30 дней (${p(o(t.previous))}) ${a(t.previous.profit)}.`:`За предыдущие 30 дней записей о сменах пока нет.`}</p>`:``}
      <table aria-label="Фактические результаты заведений за ${i} дней">
        <thead><tr><th scope="col">Заведение</th><th scope="col">Гостей</th><th scope="col">Прибыль</th></tr></thead>
        <tbody>${e.map(e=>{let{id:t,name:i,rent:o}=e,c=e[n];return`<tr data-network-result="${p(t)}">
            <th scope="row"><strong>${p(i)}</strong>
              <small>${c.shifts?L(c.shifts)+` смен · `+L(Math.round(100*c.liked/Math.max(1,c.guests)))+`% довольны`:`Пока без смен`}</small>
              ${r?`<small>Аренда сейчас ${R(o)} / смена</small>`:``}</th>
            <td>${L(c.guests)}</td>
            <td class="management-${c.profit>=0?`good`:`bad`}">${a(c.profit)}${s(c)}</td>
          </tr>`}).join(``)}</tbody>
      </table>
      ${r?`<p>В прибыли смен учтены расходы и начисленный игровой налог.</p>`:``}
    </details>`}function qe(e,n){let r={guest:`Гость ждёт управляющего`,service:`Идёт смена`,ready:`Прогноз на вечер`,complete:`Смена проведена`},i={guest:`Ответить гостю`,service:`Продолжить`,ready:`Подготовить`,complete:`Итоги`},a=Object.keys(r),o={guest:`guest`,service:`room`,ready:`room`,complete:`report`},s={guest:`#management/guest`,room:`#room/business`,report:`#management/report`};return`<section class="panel management-card management-network-today" aria-labelledby="network-today-title">
      <h2 id="network-today-title">Смены сегодня</h2>
      <ul>${e.toSorted((e,t)=>a.indexOf(e.today.status)-a.indexOf(t.today.status)).map(({id:e,name:a,today:c})=>{let{status:l,day:u,guests:d,profit:f,turnedAway:m}=c,h=u===t.day?``:` · `+Z.format(new Date(u)),g=f==null?``:` · `+(f?B(f):R(0)),_=l===`ready`&&m>0?` · без места `+L(m):``,v=i[l]+` · `+a;return`<li data-network-today="${p(e)}" data-status="${l}">
          <div><strong>${p(a)}</strong><small>${r[l]}${p(h)} · гостей ${L(d)}${p(g+_)}</small></div>
          ${e===n?`<a class="button secondary" href="${s[o[l]]}" aria-label="${p(v)}">${i[l]}</a>`:`<button type="button" class="button secondary" data-action="management-select-location" data-item="${p(e)}"
              data-location-destination="${o[l]}" aria-label="${p(v)}">${i[l]}</button>`}
        </li>`}).join(``)}</ul>
    </section>`}function Je(e){if(!e)return``;let t=e.options.find(t=>t.id===e.selectedId),n=ze.format(new Date(e.month+`-01T12:00:00Z`));return`<section class="panel management-card network-goal" data-network-goal="${p(e.selectedId??``)}">
      <span class="ad-context">Цель сети · ${p(n)}</span>
      <h2 id="network-goal-heading" tabindex="-1">${t?p(t.name):`Какую цель поставить сети?`}</h2>
      ${e.plannedAhead?`<p class="network-goal-start">${t?`Цель выбрана заранее.`:`Можно спланировать следующий месяц.`}
        Зачёт с ${p(new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`long`,timeZone:`UTC`}).format(new Date(e.startsOn)))}.</p>`:``}
      ${e.completed?`<p class="management-good">Выполнено · ${p(Z.format(new Date(e.awardedDay)))}. Первое заведение получило ${R(e.reward)}.</p>`:`<p>Нужны ${L(e.requiredDates)} разных дня с результатом в каждом из двух заведений.</p>`}
      ${t?`${e.completed?``:`<p>${p(t.description)} Премия · ${R(t.reward)}.</p>`}
        <ul class="network-goal-venues">${e.venues.map(t=>`<li><strong>${p(t.name)}</strong>
          <span>${L(Math.min(t.dates.length,e.requiredDates))} / ${L(e.requiredDates)} дней</span></li>`).join(``)}</ul>`:`<div class="network-goal-options">${e.options.map(t=>`<div><h3>${p(t.name)}</h3><p>${p(t.description)}</p>
          <button type="button" class="button secondary" data-action="management-network-goal" data-month="${p(e.month)}" data-item="${p(t.id)}" aria-label="Выбрать цель «${p(t.name)}»">Выбрать · ${R(t.reward)}</button></div>`).join(``)}</div>`}
      ${e.previous?`<small>Прошлая премия · ${p(e.previous.name)} · ${R(e.previous.reward)}</small>`:``}
    </section>`}function Ye(){let{activeId:e,activeName:n,clubs:i,lastWeek:a,lastMonth:o,offers:s}=t.locations,l=i.filter(({id:t})=>t!==e),u=t.cash?.operations?.[0],d=`<details class="panel management-card management-transfer" data-transfer-panel>
      <summary>Перевод между клубами</summary>
      ${u?.kind===`transfer`?`<p class="management-good" data-transfer-receipt tabindex="-1" role="status">
        ${p(Z.format(new Date(u.day)))} · ${p(u.title)} · <strong>${B(u.amount)}</strong></p>`:``}
      ${z?`<p>Закончи текущую смену, чтобы перевести деньги из этой кассы.</p>`:t.balance<1?`<p>В кассе текущего клуба нет денег для перевода.</p>`:`
          <p>Из кассы «${p(n)}» доступно ${R(t.balance)}.</p>
          <form data-location-transfer data-from="${p(e)}">
            <label for="transfer-to">Куда</label>
            <select id="transfer-to" name="to" required><option value="">Выбрать заведение</option>
              ${l.map(({id:e,name:t,district:n})=>`<option value="${p(e)}">${p(t)} · ${p(n)}</option>`).join(``)}
            </select>
            <label for="transfer-amount">Сумма в игровых рублях</label>
            <input id="transfer-amount" name="amount" type="number" inputmode="numeric" min="1" max="${t.balance}" step="1" required>
            <button type="submit" class="button primary">Перевести</button>
          </form>`}
      <a class="management-back management-cash-link" href="#management/cash">Операции текущей кассы <span aria-hidden="true">›</span></a>
    </details>`;return`<section class="management-list" aria-label="Мои заведения">
      ${Me(t,{e:p,count:L,money:R,certificateTitle:ge,date:e=>Q.format(new Date(e)),picture:e=>r(e,{sizes:`80px`,lazy:!0})})}
      ${a?qe(i,e):``}
      ${Je(t.networkGoal)}
      ${Ke(i,a,`lastWeek`)}
      ${Ke(i,o,`lastMonth`)}
      ${l.length?d:``}
      ${i.map(({id:t,name:n,premises:i,style:a,district:o,balance:s,shifts:l,guests:u,profit:d,rating:f,waitingGuest:m,openShift:h,today:g})=>`<article class="panel management-card management-location"
        data-location="${p(t)}"${t===e?` data-current`:``}>
        <div class="management-location-cover">${r(a??c(i),{sizes:Ne,lazy:!0})}</div>
        <div class="management-title-row"><h3>${p(n)}</h3>${t===e?`<span class="management-good">Выбран</span>`:``}</div>
        <p>${p(o)}</p>
        ${!g&&m?`<p class="management-risk-text">Гость ждёт управляющего.</p>`:``}
        ${!g&&h?`<p class="management-risk-text">Идёт смена. В зале ждут решения.</p>`:``}
        ${G([`Касса`,R(s)],[`Оценка гостей`,H(f)],[`Смен`,L(l)],[`Последняя смена`,d==null?`—`:`${L(u)} гостей · ${B(d)}`])}
        ${t===e?`<a class="button secondary" href="#room/business">В зал</a>`:`<button type="button" class="button secondary" data-action="management-select-location" data-item="${p(t)}"
              aria-label="${p(`В зал · `+n)}">В зал</button>`}
      </article>`).join(``)}
      ${s.length?`<div class="management-section-heading"><h2>Открыть заведение</h2><p>Оплата из кассы «${p(n)}».</p></div>`:``}
      ${s.map(({id:e,name:t,district:n,description:i,style:a,specialty:o,deposit:s,capital:l,total:u,rent:d,baseSeats:f,day:m,available:h,reason:g,estimate:_})=>`<article class="panel management-card management-location-offer" data-location-offer="${p(e)}">
          <header class="management-lease-preview${o?` management-lease-preview--large`:``}">
            ${r(a??c(e),{sizes:o?Ne:`110px`,lazy:!!o})}
            <div><h3>${p(t)}</h3><p>${p(n.name)} · ${p(n.rhythm)}</p></div></header>
          <p>${p(i)}</p>
          ${o?`<p class="management-property-specialty">${p(o)}</p>`:`<p>${p(n.guests)}</p>`}
          ${G([`Мест в зале`,L(f)],[`Аренда за вечер`,R(d)],[`Залог`,R(s)],[`В кассу филиала`,R(l)],[`Всего на открытие`,R(u)])}
          ${_?`<p class="management-lease-estimate">Прогноз первой смены
            <span>${L(_.guests)} гостей · ${B(_.profit)} после расходов</span></p>
            <a class="management-back" href="#management/forecast/branch/${p(e)}">Прогноз на неделю ›</a>`:``}
          ${h?`<button type="button" class="button primary" data-action="management-open-location" data-item="${p(e)}"
            data-day="${p(m)}" data-total="${u}" aria-label="${p(`Открыть «`+t+`» за `+R(u))}">Открыть за ${R(u)}</button>`:`<p class="management-unavailable">${p(g)}</p>`}
        </article>`).join(``)}
    </section>`}function Xe(){let{sample:e,award:n,comments:r,windowDays:i}=t.reviews,a=(e,t)=>{let n=r.filter(t=>t.kind===e);return n.length?`<section class="panel management-card" aria-label="${t}"><h2>${t}</h2><ul class="management-map-comments">
        ${n.map(({name:e,rating:t,day:n,text:r})=>`<li><div class="management-title-row"><strong>${p(e)}</strong>
          <span><b aria-label="${t} из 5">${t} ★</b> · <time datetime="${p(n)}">${p(Z.format(new Date(n)))}</time></span></div>
          <p><q>${p(r)}</q></p></li>`).join(``)}
      </ul></section>`:``};return`<div class="management-list management-reviews">
      <section class="panel management-card management-reviews-overview" aria-labelledby="management-map-ratings">
        <div class="management-title-row"><h2 id="management-map-ratings">Яндекс Карты в игре</h2><span>${p(t.locations.activeName)}</span></div>
        <p>Оценки гостей за последние ${L(i)} дней.</p>
        ${G([`Средняя оценка`,H(e.average)],[`Оценили`,L(e.count)])}
        ${e.count?`<ol class="management-rating-breakdown" aria-label="Распределение оценок">
          ${e.counts.toReversed().map((t,n)=>`<li><span>${5-n} ★</span>
            <meter value="${t}" max="${e.count}" aria-label="${5-n} из 5 · ${L(t)}"></meter><strong>${L(t)}</strong></li>`).join(``)}
        </ol>`:`<p>Первые оценки появятся после смены с гостями.</p>`}
        <aside class="management-story-note management-map-award"${n.day?` data-earned`:``}>
          <strong>${p(n.title)} · игровая награда</strong>
      ${n.day?`<p>Получена ${p(Z.format(new Date(n.day)))}. Табличка на полке в зале.</p>`:`<p>Собери ${L(n.minReviews)} оценок за ${L(n.minDays)} разных дня с рейтингом ${L(n.target)} и выше.</p>
              <small>Дней с оценками ${L(e.days)} из ${L(n.minDays)}</small>`}
        </aside>
      </section>
      ${a(`liked`,`Понравилось`)}${a(`disliked`,`Не понравилось`)}
    </div>`}function Ze(){let{operations:e,openingBalance:n,shiftsNet:r,invested:i,bonuses:a,transfersNet:o}=t.cash,s=e=>e?B(e):R(0),c=e=>e>0?`good`:e<0?`bad`:`unavailable`;return`<section class="panel management-card management-cash" aria-labelledby="management-cash-title">
      <div class="management-title-row"><h2 id="management-cash-title">Касса клуба</h2>
        <a class="management-back management-cash-link" href="#management/calendar">Календарь смен <span aria-hidden="true">›</span></a></div>
      ${e.length?`<p>Последние операции · ${L(e.length)}</p>`:`<p>Здесь появятся результаты смен и покупки клуба.</p>`}
      ${G([`Сейчас в кассе`,R(t.balance)],[`Остаток до операций`,R(n)],[`Результат смен`,s(r),c(r)],[`Вложения в клуб`,R(i)],...a?[[`Бонусы и премии`,B(a),`good`]]:[],...t.cash.fundsNet?[[`Переводы по фонду`,s(t.cash.fundsNet),c(t.cash.fundsNet)]]:[],...t.cash.marketNet?[[`Сделки с заведениями`,s(t.cash.marketNet),c(t.cash.marketNet)]]:[],...o===void 0?[]:[[`Переводы между клубами`,s(o),c(o)]])}
      ${t.development?`<a class="management-back" href="#management/development">Фонд развития ›</a>`:``}
      ${e.length?`<ol class="management-cash-entries">${e.map(({day:e,title:t,amount:n,balance:r,kind:i})=>`<li data-cash-kind="${p(i)}">
          <div><strong>${p(t)}</strong><time datetime="${p(e)}">${p(Z.format(new Date(e)))}</time></div>
          <div><b class="management-${c(n)}">${s(n)}</b><small>Остаток ${R(r)}</small></div>
        </li>`).join(``)}</ol>`:``}
      ${t.liveClock||t.complaint||t.service?``:`<div data-rewarded-placement hidden></div>`}
    </section>`}function Qe(){let{start:e,end:n,available:r,daysNeeded:i,dates:a,selected:o,completed:s,offers:c}=t.weeklyGoal,l=c.find(({id:e})=>e===o),u=e=>Z.format(new Date(e)),d=a.includes(t.day),f=s?`Премия в кассе`:d?`Сегодняшний вечер уже засчитан`:l?.fits?`Текущий план подходит`:l?`Текущий план пока не подходит`:``,m=l&&(a.length||!r)?[l]:r?c:[];return`<section class="panel management-card management-weekly" aria-labelledby="management-weekly-title">
      <div class="management-title-row"><h2 id="management-weekly-title" tabindex="-1">Задача недели</h2>
        <span>${p(u(e))} — ${p(u(n))} · МСК</span></div>
      ${l?`<div class="management-weekly-progress">
        ${G([`Дней в зачёте`,`${L(a.length)} из ${L(i)}`],[`Премия`,R(l.reward),s?`good`:``])}
        <progress max="${i}" value="${a.length}" aria-label="Вечера в зачёте"></progress>
        <strong class="${f&&(s||d||l.fits)?`management-good`:`management-unavailable`}">${p(f)}</strong>
        ${a.length?`<ul class="management-weekly-dates" aria-label="Дни в зачёте">${a.map(e=>`<li><time datetime="${p(e)}">${p(u(e))}</time></li>`).join(``)}</ul>`:``}</div>`:``}
      ${!l&&!r?`<p>На этой неделе осталось меньше трёх дней. Новые задачи откроются в понедельник.</p>`:s?``:`<p>Проведи три подходящих вечера в разные дни. За неделю можно получить одну премию.</p>`}
      <div class="management-weekly-offers">${m.map(({id:t,title:n,requirement:i,reward:a,fits:s})=>`<article${t===o?` data-selected`:``}>
        <div class="management-title-row"><h3>${p(n)}</h3><strong>${B(a)}</strong></div>
        <p>${p(i)}</p>
        ${t===o?``:`<p class="management-${s?`good`:`unavailable`}">${s?`Текущий план подходит`:`Нужно изменить план вечера`}</p>
          ${r?`<button type="button" class="button secondary" data-action="management-weekly-goal" data-item="${p(t)}"
            data-week="${p(e)}" aria-label="${p(`Выбрать задачу «`+n+`»`)}">${l?`Сменить задачу`:`Выбрать задачу`}</button>`:``}`}
      </article>`).join(``)}</div>
      <a class="button ${l&&!s?`primary`:`secondary`}" href="#management">К вечеру</a>
    </section>`}function $e(){if(!ee)return`<section class="panel management-card"><h2>Календарь недоступен</h2>
      <a class="button secondary" href="#management/calendar">К текущему месяцу</a></section>`;let{day:e,month:n,firstWeekday:r,dayCount:i,previousMonth:a,nextMonth:o,trackedDays:s,windowDays:c,days:l}=ee,u=new Map(l.map(e=>[e.day,e])),d=u.get(`${n}-${M}`)??l.at(-1),f=(e,t=``)=>`#management/calendar/`+e+(t?`/`+t:``),m=Array.from({length:i},(t,r)=>{let i=String(r+1).padStart(2,`0`),a=`${n}-${i}`,o=u.get(a),s=a===e?` data-today`:``;if(!o)return`<span class="management-calendar-cell"${s}>${r+1}</span>`;let c=a===d?.day?` aria-current="true"`:``,l=o.profit>=0?`gain`:`loss`;return`<a class="management-calendar-cell" href="${f(n,i)}"${s}${c} data-calendar-result="${l}"
        aria-label="${p(Q.format(new Date(a))+`, смен `+L(o.shifts))}">${r+1}</a>`}).join(``),h=l.reduce((e,t)=>e+t.profit,0),g=h?B(h):R(0);return`<div class="management-calendar-layout">
      <section class="panel management-card" aria-labelledby="management-calendar-title">
        <h2 id="management-calendar-title">Календарь смен</h2>
        ${G([`Дней со сменами за год`,`${L(s)} / ${L(c)}`],[`Прибыль по сменам месяца`,g,h<0?`bad`:`good`])}
        <nav class="management-calendar-month" aria-label="Месяцы смен">
          ${a?`<a href="${f(a)}" aria-label="Предыдущий месяц">‹</a>`:`<span></span>`}
          <strong>${p(ze.format(new Date(n+`-01`)))}</strong>
          ${o?`<a href="${f(o)}" aria-label="Следующий месяц">›</a>`:`<span></span>`}
        </nav>
        <div class="management-calendar-grid" aria-label="Дни месяца">
          ${Ve.map(e=>`<span class="management-calendar-weekday">${e}</span>`).join(``)}
          ${`<span aria-hidden="true"></span>`.repeat(r)}${m}
        </div>
        <div class="inline-actions"><a class="button secondary" href="#management">К вечеру</a>
          ${t.premises.current.id===`garage`?``:`<a class="management-back" href="#management/forecast">Спрос на неделю ›</a>`}</div>
      </section>
      ${d?`<section class="panel management-card" aria-labelledby="management-calendar-report">
        <h2 id="management-calendar-report" tabindex="-1">${p(Q.format(new Date(d.day)))}</h2>
        ${G([`Смен`,L(d.shifts)],[`Гостей`,L(d.guests)],[`Понравилось`,L(d.liked)],[`Не понравилось`,L(d.guests-d.liked)],[`Визитов постоянников`,L(d.regulars)],[`Прибыль`,d.profit?B(d.profit):R(0),d.profit<0?`bad`:`good`])}
        ${M?`<a class="button secondary" href="${f(n)}">К месяцу</a>`:``}
      </section>`:``}
    </div>`}function et(e){if(z)return``;let n=t.jobs.roles.map(e=>({...e,members:t.staff.filter(({hired:t,roleId:n})=>t&&n===e.id)})).filter(({members:e})=>e.length);return n.length?`<details class="management-transfer" data-staff-plan-panel><summary>Назначить команду на этот вечер</summary>
      <form data-staff-plan data-date="${p(e.day)}">
        ${n.map(({id:t,name:n,members:r})=>`<label for="staff-plan-${t}">${p(n)}</label>
          <select name="${t}" id="staff-plan-${t}">
            <option value="">Обычный состав</option>
            <option value="off"${e.staffPlan?.[t]===null?` selected`:``}>Выходной</option>
            ${r.map(n=>`<option value="${p(n.id)}"${e.staffPlan?.[t]===n.id?` selected`:``}>
              ${p(n.name)} · ${R(n.wage)}</option>`).join(``)}
          </select>`).join(``)}
        <button class="button secondary" type="submit">Сохранить состав</button>
      </form>
    </details>`:``}function tt(e){return!t.priceBoard.length||z?``:`<details class="management-transfer" data-price-plan-panel>
      <summary>Цены на этот вечер${e.pricePlan?` · есть план`:``}</summary>
      <form data-price-plan data-date="${p(e.day)}">
        ${t.priceBoard.map(({id:t,name:n,current:r,options:i})=>`<label>${p(n)}
          <select name="${p(t)}"><option value="">Обычная цена · ${R(r)}</option>
            ${i.map(({price:n})=>`<option value="${n}"${e.pricePlan?.[t]===n?` selected`:``}>${R(n)}</option>`).join(``)}
          </select></label>`).join(``)}
        <button type="submit" class="button secondary">Сохранить цены на вечер</button>
      </form>
    </details>`}function nt(e,t){let n=e.kitchenMenu;if(!n||z)return``;let r=n.options.find(({id:e})=>e===n.selected);return`<details class="management-transfer" data-kitchen-plan-panel>
      <summary>Кухня · ${p(r.name)}</summary>
      ${r.estimate?`<p>Заказы кухни и прибыль клуба с меню «${p(t.name)}».</p>
        <table aria-label="Сравнение меню кухни" data-forecast-kitchen>
          <thead><tr><th scope="col">Блюда</th><th scope="col">Заказы</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${n.options.map(({id:e,name:t,estimate:r})=>`<tr data-forecast-kitchen-menu="${p(e)}"${e===n.selected?` data-selected`:``}>
            <th scope="row">${p(t)}</th><td>${L(r.served)} из ${L(r.ordered)}</td>
            <td class="management-${r.profit>=0?`good`:`bad`}">${B(r.profit)}</td></tr>`).join(``)}</tbody>
        </table>`:`<p>На этот вечер повара нет в графике.</p>`}
      <form data-kitchen-plan data-date="${p(e.day)}">
        <label for="kitchen-plan-choice">Блюда на этот вечер</label>
        <select name="menu" id="kitchen-plan-choice">
          <option value="">Меню кухни по умолчанию</option>
          ${n.options.map(({id:e,name:t})=>`<option value="${p(e)}"${n.plan===e?` selected`:``}>${p(t)}</option>`).join(``)}
        </select>
        <button class="button secondary" type="submit">Сохранить меню кухни</button>
      </form>
    </details>`}function rt({mixes:e},n){if(!e?.requested)return``;let r=new Map(t.flavors.brands.flatMap(({flavors:e})=>e).map(e=>[e.id,e])),i=e.requests.map(e=>{let{id:i,flavor:a,strengthName:o,count:s,exact:c}=e,l=r.get(a),u=!l&&a?.startsWith(`mix-`)&&t.flavors.totalFlavors<t.flavors.capacity,d=i===`season`?`#management/supply/flavors`:l?.available||u?`#management/supply/order/`+encodeURIComponent(a):null,f=d?`<a class="management-back" href="${p(d)}">${i===`season`?`Открыть полку`:`К позиции в заказе`} ›</a>`:``;return`<li data-forecast-mix="${p(i)}">
        <div><strong>${p(h({...l??{},...e}))}</strong>
          <small>${p(o)} · Точных ${L(c)} из ${L(s)}</small></div>
        ${!n&&c<s?f:``}
      </li>`}).join(``);return`<details class="management-fold" data-forecast-flavors>
      <summary>Ароматы на этот вечер · ${L(e.exact)} из ${L(e.requested)}</summary>
      <div class="management-card"><p>Попадания в запросы по текущим запасам.</p><ul class="management-forecast-mixes">${i}</ul></div>
    </details>`}function it(){if(!P)return`<section class="panel management-card"><h2>Прогноз недоступен</h2></section>`;let{day:e,place:n,days:r,preview:i}=P,a=r.find(e=>e.day===F)??r[0],o=a.menus.find(({id:e})=>e===a.tariff),s=e=>e?B(e):R(0),c=e=>`#management/forecast/`+(i?`branch/`+i.id+`/`:``)+e,l=e=>e>=0?`good`:`bad`;return`<div class="management-list management-week-forecast">
      <section class="panel management-card" aria-labelledby="week-venue">
        <h2 id="week-venue">${p(n.name)}</h2>
        <p>${p(n.district)} · ${p(n.rhythm)}</p>
        ${i?`<p data-branch-preview="${p(i.id)}">Открытие ${R(i.total)} · аренда за смену ${R(i.rent)}.</p>
          <p>Прогноз с начальными запасами, ценами и командой филиала.</p>
          <div class="management-transfer"><label for="branch-preview-picker">Сравнить другое помещение</label>
          <select id="branch-preview-picker" data-branch-preview-picker>${t.locations.offers.map(({id:e,name:t})=>`<option value="${p(e)}"${e===i.id?` selected`:``}>${p(t)}</option>`).join(``)}</select></div>`:`<p>Расчёт использует текущие запасы и цены. Для каждого вечера учтены выбранные меню и команда.</p>`}
        <table aria-label="Прогноз по дням">
          <thead><tr><th scope="col">Вечер</th><th scope="col">Гостей</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${r.map(t=>{let n=t.menus.find(({id:e})=>e===t.tariff),r=t.kitchenMenu?.options.find(({id:e})=>e===t.kitchenMenu.plan);return`<tr data-forecast-day="${p(t.day)}"${t.day===a.day?` data-selected`:``}>
              <th scope="row"><a href="${c(t.day)}"${t.day===a.day?` aria-current="date"`:``}>
                <span><time datetime="${p(t.day)}">${t.day===e?`Сегодня`:p(Be.format(new Date(t.day)))}</time>
                ${t.weather||t.plan?`<small class="management-week-menu">${t.weather?`<span data-forecast-weather="${p(t.weather.id)}">${p(t.weather.label)}</span>`:``}${t.weather&&t.plan?` · `:``}
                  ${t.plan?`<span data-planned-menu>${p(n.name)}</span>`:``}</small>`:``}
                ${r?`<small class="management-week-menu" data-planned-kitchen>${p(r.name)}</small>`:``}
                ${t.groupBooking?`<small class="management-week-menu">Бронь на ${L(t.groupBooking.seats)}</small>`:``}</span></a></th>
              <td>${L(n.guests)}</td><td class="management-${l(n.profit)}">${s(n.profit)}</td></tr>`}).join(``)}</tbody>
        </table>
      </section>
      <section class="panel management-card" data-forecast-selected="${p(a.day)}" aria-labelledby="management-plan-day">
        <h2 id="management-plan-day" tabindex="-1">${p(Q.format(new Date(a.day)))}</h2>
        ${V(a.weather)}
        ${!i&&t.returningFromQueue?.day===a.day?`<p data-planned-queue-return>${t.returningFromQueue.members?`Резерв из очереди · `+p(t.returningFromQueue.members.map(e=>e.name).join(`, `)):`Из вчерашней очереди придут `+L(t.returningFromQueue.guests)+` гостя`}.</p>`:``}
        ${a.groupBooking?`<p data-planned-group><strong>${p(a.groupBooking.title)}</strong> · ${L(a.groupBooking.seats)} гостей по брони.
          ${a.groupBooking.missing.length?p(a.groupBooking.missing[0]):`Условия по прогнозу выполнены.`}</p>`:``}
        ${G([`Хотят прийти`,L(o.demand)],[`Мест в зале`,L(o.capacity)],[`Не хватит мест`,L(o.turnedAway)],[`Средняя подача`,L(o.minutes)+` мин`])}
        ${!i&&a.day===t.day&&t.marketing?`<a class="management-back" href="#management/marketing">Реклама и отзывы ›</a>`:``}
        ${rt(a,i)}
        ${a.team.length||a.staffPlan?`<p data-planned-staff>${a.team.length?p(a.team.join(`, `)):`Ведёшь смену сам`}
          · Оплата команды ${R(o.wages)}</p>`:``}
        <table aria-label="Сравнение меню" data-forecast-menus>
          <thead><tr><th scope="col">Меню</th><th scope="col">Довольны</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${a.menus.map(({id:e,name:t,guests:n,liked:r,profit:i})=>{let o=e===`mixed`?`${R(a.prices.economy)} / ${R(a.prices.premium)}`:R(a.prices[e]);return`<tr data-forecast-menu="${e}"${e===a.tariff?` data-selected`:``}>
              <th scope="row">${p(t)}<small class="management-week-menu">${p(o)}</small></th><td>${L(r)} из ${L(n)}</td>
              <td class="management-${l(i)}">${s(i)}</td></tr>`}).join(``)}</tbody>
        </table>
        ${i||z?``:`<div class="management-transfer">
          <form data-menu-plan data-date="${p(a.day)}">
            <label for="menu-plan-choice">Меню на этот день</label>
            <select id="menu-plan-choice" name="tariff">
              <option value="">Обычное меню клуба</option>
              ${a.menus.map(({id:e,name:t})=>`<option value="${e}"${e===a.plan?` selected`:``}>${p(t)}</option>`).join(``)}
            </select>
            <button type="submit" class="button primary">Сохранить план</button>
          </form>
        </div>`}
        ${i?``:tt(a)}
        ${i?``:et(a)}
        ${i?``:nt(a,o)}
        ${!i&&t.priceBoard.length?`<a class="button secondary" href="#management/prices">К ценам меню</a>`:``}
      </section>
    </div>`}function at(e){let n=t.premises.current;return`<article class="panel management-card management-complaint" data-complaint="${p(e.cause)}" aria-labelledby="management-complaint-title">
      <div class="management-complaint-cover">${r(c(n.id),{sizes:`560px`})}</div>
      <h2 id="management-complaint-title" tabindex="-1">${p(e.title)}</h2>
      <div class="management-complaint-voice">
        <blockquote><p>${p(e.voice)}</p><footer>${p(e.guest)}</footer></blockquote>
      </div>
      ${e.manager?`<p>Управляющий в смене · <strong>${p(e.manager)}</strong></p>`:`<p>Ты подходишь к столику как управляющий.</p>`}
      <p>Выбери ответ, чтобы завершить смену.</p>
      <div class="management-complaint-choices" role="group" aria-label="Решение управляющего">
        ${e.choices.map(({id:t,label:n,cost:r,recovered:i,available:a,delegatedLabel:o})=>`<button type="button" class="management-menu-option management-complaint-choice" data-action="management-complaint"
            data-case-id="${p(e.id)}" data-choice="${p(t)}"${a?``:` aria-disabled="true"`}>
            <span><strong>${p(n)}</strong><b>${r?R(r):`Без расходов`}</b></span>
            ${o?`<small>${p(o)}</small>`:``}
            <small>${a?`Изменят мнение `+L(i)+` из `+L(e.table)+`.`:`Не хватает денег в кассе.`}</small>
          </button>`).join(``)}
      </div>
    </article>`}function ot(){let e=t.groupBooking;if(!e)return``;let{id:n,accepted:r,day:i,organizer:a,title:o,text:s,requirement:c,fee:l,preparation:u,estimate:d,repeat:f}=e,m=Z.format(new Date(i));return`<details class="management-fold" data-group-booking="${r?`confirmed`:`offer`}"${f&&!r?` open`:``}>
      <summary>${f?`Повторная бронь`:`Групповая бронь`} · ${p(m)}</summary>
      <div class="management-card">
        <h3>${p(o)}</h3><p><q>${p(s)}</q> · ${p(a)}</p>
        <p>${p(c)}</p>
        ${G([`За выполнение`,R(l)],[`Подготовка`,R(u)],[`Прибыль смены по прогнозу`,B(d.profit),d.profit>=0?`good`:`bad`])}
        ${d.missing.length?`<ul class="management-group-warnings">${d.missing.map(e=>`<li>${p(e)}</li>`).join(``)}</ul>`:`<p class="management-good">Прогноз соответствует условиям.</p>`}
        <button type="button" class="button ${r?`secondary`:`primary`}" data-action="management-group-booking"
          data-item="${p(n)}" data-enabled="${!r}">${r?`Отменить бронь`:`Принять групповую бронь`}</button>
        ${r?` <a class="management-back" href="#management/forecast/${p(i)}">План на этот вечер ›</a>`:``}
      </div>
    </details>`}function st(){if(t.complaint)return at(t.complaint);if(t.liveClock||t.service)return`<div class="management-dashboard">
      <p>В зале идёт смена. Вернись к гостям, чтобы закончить её.</p>
      <a class="button primary" href="#room/business">Продолжить смену</a>
    </div>`;let e=t.forecast,n=t.awards,r=t.supplies?.offers.find(({id:e})=>e===t.supplies.selection),i=e.profit===0?`По прогнозу выручка покроет расходы.`:`${e.profit>0?`Ожидаемая прибыль`:`Возможный убыток`} ${R(Math.abs(e.profit))}.`;return`<div class="management-dashboard">
      <section class="management-forecast" aria-labelledby="management-forecast">
        <h2 id="management-forecast">Если открыть клуб сейчас</h2>
        <p>Гостей ожидается <strong>${L(e.guests)}</strong>. ${p(i)}</p>
        ${t.openingBudget?j(t,{e:p,count:L,money:R}):`<button type="button" class="button primary management-start" data-action="management-shift" data-quick="true" data-day="${p(t.day)}">Открыть двери · ${u(t.shiftSeconds??t.shiftMinutes*60)}</button>`}
        ${t.marketing?`<a class="management-back" href="#management/marketing">Выбрать рекламу ›</a>`:``}
        ${t.premises.current.id===`garage`?``:`<a class="management-back" href="#management/forecast">Спрос на неделю ›</a>`}
      </section>
      <div class="management-shift-options">
      ${ot()}
      <details class="management-fold" data-shift-settings="menu">
        <summary id="management-menu">Изменить цены</summary>
        <div class="management-menus" role="group" aria-labelledby="management-menu">
          <p class="body-copy">Посмотри, как цена повлияет на число гостей и прибыль.</p>
          ${t.menuPlan?`<p class="management-plan-effect" data-current-menu-plan>Меню запланировано на сегодня.
            <a href="#management/forecast/${p(t.day)}">План недели ›</a></p>`:``}
          ${t.menu.map(e=>`<button type="button" class="management-menu-option" data-action="management-menu"
            data-item="${p(e.id)}" aria-pressed="${t.tariff===e.id}" aria-disabled="${t.tariff===e.id}">
            <span><strong>${p(e.name)}</strong><b>${e.prices?e.prices.map(({price:e})=>R(e)).join(` · `):R(e.price)}</b></span>
            <small>${p(e.description)}</small>
            ${e.estimate?`<span class="management-menu-estimate">
              <small>Гости ${L(e.estimate.guests)}</small><small>Довольны ${L(e.estimate.liked)}</small>
              <small class="management-${e.estimate.profit>=0?`good`:`bad`}">${B(e.estimate.profit)}</small>
              ${e.estimate.turnedAway>0?`<small>Без места ${L(e.estimate.turnedAway)}</small>`:``}
              ${e.awardScore==null?``:`<small class="management-menu-award">Премии ${L(e.awardScore)} / 100</small>`}</span>`:``}
          </button>`).join(``)}
          ${t.priceBoard?.length?`<a class="management-back management-cash-link" href="#management/prices">Установить свои цены <span aria-hidden="true">›</span></a>`:``}
        </div>
      </details>
      <details class="management-fold" data-shift-settings="forecast"><summary>${t.booking?`Проверить бронь и прогноз`:`Проверить прогноз`}</summary>
        <div class="management-card">
          ${U(e.name)}
          <p>${p(e.description)}</p><p>${p(t.premises.current.district.rhythm)}</p>
          ${V(e.weather)}
          ${G([`Мест`,L(e.capacity)],[`Одобрят`,`${L(e.liked)} из ${L(e.guests)}`,`good`],[`Не хватит мест`,L(e.turnedAway)])}
          ${_(t.booking,{e:p,count:L,capacity:e.capacity},!0)}
          <div class="management-service-links">
            <a href="#management/supply/flavors"><small>Точные миксы</small><strong>${L(e.mix.exact)} из ${L(e.mix.requested)}</strong></a>
            <a href="#management/supply/station"><small>Подача</small><strong>${L(e.serving.minutes)} мин</strong></a>
          </div>
          ${be(e)}
          <details class="management-investment"><summary>Заказы по крепости</summary>
            <div class="management-investment-body">${Te(e,!0)}
            <a class="management-back" href="#management/supply/order">Пополнить запас ›</a></div></details>
          ${t.weeklyGoal?`<a class="management-back" href="#management/weekly">Задача недели
            ${t.weeklyGoal.selected?` · `+L(t.weeklyGoal.dates.length)+` из `+L(t.weeklyGoal.daysNeeded):``}
            <span aria-hidden="true">›</span></a>`:``}
          ${n?.nextShift?`<a class="management-back" href="#management/awards">
            Зачётный вечер · прогноз ${L(n.nextShift.score)} из 100 <span aria-hidden="true">›</span></a>`:``}
          ${n?.countedToday?`<a class="management-back" href="#management/awards">Сегодняшний результат в зачёте <span aria-hidden="true">›</span></a>`:``}
          ${e.supplyOrder?`<a class="management-back" href="#management/supply/stock">
            Расходники · ${p(e.supplyOrder.supplier)} <span aria-hidden="true">›</span></a>`:``}
          ${r?.documents===!1?`<p class="management-risk-text">При изъятии партии прогноз прибыли ${B(r.estimate.inspectedProfit)}.</p>`:``}
          ${(e.inspections??[]).map(e=>`<p data-planned-inspection>Плановый визит · ${p(e.title)}.
            ${e.cost?`В прогнозе учтено ${R(e.cost)}. <a class="management-back" href="${p(e.href)}">${p(e.actionLabel)} ›</a>`:`Зал готов.`}</p>`).join(``)}
          ${X(e)}
        </div>
      </details>
      ${t.shifts?`<details class="management-fold" data-shift-settings="history"><summary>Что было в прошлые смены</summary>
        <div class="management-card">
          ${t.lastShift?`<a class="management-back management-cash-link" href="#management/report">Итоги последней смены</a>`:``}
          ${Ce()}
          ${t.journal.length>1?`<details class="panel management-card management-journal"><summary>Журнал вечеров</summary><ol>
            ${t.journal.slice(1).map(e=>`<li><div><strong>№${L(e.number)} · ${p(e.name)}</strong>
              <small>${L(e.guests)} гостей · ${L(e.liked)} довольны</small></div><b>${B(e.profit)}</b></li>`).join(``)}
          </ol></details>`:``}
          <a class="management-back management-cash-link" href="#management/calendar">Календарь смен</a>
        </div></details>`:``}
      </div>
    </div>`}function ct(){let e=t.priceBoard??[];if(!e.length)return`<article class="panel management-card">
      <p>Свои цены можно установить после первой аренды.</p>
      <a class="button primary" href="#room/business">Вернуться в гараж</a>
    </article>`;let n=e.find(({id:e})=>e===(de??t.tariff))??e[0],r=z;return`<section class="management-price-board" aria-label="Цены за кальян">
      <nav class="management-award-tabs management-price-tabs" aria-label="Тарифы">
        ${e.map(({id:e,name:t})=>`<a href="#management/prices/${e}"${e===n.id?` aria-current="page"`:``}>${p(t)}</a>`).join(``)}
      </nav>
      <article class="panel management-card" data-price-board="${p(n.id)}">
        <h2>Цена за кальян</h2>
        <p>Сравнение обычных цен для меню «${p(n.menu)}».</p>
        ${n.planned==null?``:`<p data-active-planned-price>На сегодня в плане ${R(n.planned)}.
          <a href="#management/forecast/${p(t.day)}">Изменить цену вечера ›</a></p>`}
        ${r?`<p class="management-risk-text">Цены можно выбрать после закрытия смены.</p>`:``}
        <div class="management-menus" role="group" aria-label="Доступные цены">
          ${n.options.map(({price:e,estimate:{guests:t,demand:i,liked:a,profit:o}})=>{let s=e===n.current;return`<button type="button" class="management-menu-option management-price-option" data-action="management-menu-price"
              data-item="${p(n.id)}" data-total="${e}" aria-pressed="${s}" aria-disabled="${r||s}">
              <span><strong>${R(e)}</strong>${s?`<small>Обычная цена</small>`:``}</span>
              <span class="management-menu-estimate"><small>Довольны ${L(a)} из ${L(t)}</small>
                ${i>t?`<small>Без места ${L(i-t)}</small>`:``}
                <small class="management-${o<0?`bad`:`good`}" data-price-profit>Прибыль ${B(o)}</small></span>
            </button>`}).join(``)}
        </div>
      </article>
    </section>`}function lt(e,n){let r=t.equipmentTransfers?.recipients[e.id];if(!r?.length)return``;let i=r.filter(({reason:e})=>!e);return`<details class="management-transfer" data-equipment-move="${p(e.id)}">
      <summary>Перевезти в другой зал</summary>
      ${i.length?`<form data-equipment-transfer data-from="${p(t.locations.activeId)}" data-kind="${n}" data-item="${p(e.id)}">
        <label>Куда
          <select name="to" required><option value="">Выбрать заведение</option>
            ${i.map(({id:e,name:t})=>`<option value="${p(e)}">${p(t)}</option>`).join(``)}
          </select>
        </label>
        <button type="submit" class="button secondary">Перевезти</button>
      </form>`:r.every(({reason:e})=>e===r[0].reason)?`<p>${p(r[0].reason)}</p>`:`<ul>${r.map(({name:e,reason:t})=>`<li>${p(e)} · ${p(t)}</li>`).join(``)}</ul>`}
    </details>`}function ut(e){let n=t.equipmentTransfers?.last;if(n?.kind!==e)return``;let r=n.direction===`out`;return`<aside class="panel management-card management-transfer" data-equipment-transfer-receipt tabindex="-1">
      <strong>${r?`Инвентарь отправлен`:`Инвентарь получен`}</strong>
      <p>${p(n.name)} · ${r?`в`:`из`} «${p(n.club)}»</p>
      ${r?`<button type="button" class="button secondary" data-action="management-select-location" data-item="${p(n.location)}"
        data-location-destination="room">Перейти в этот зал</button>`:`<a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>`}
    </aside>`}function dt(){let e=t.roomDecor?.some(({slot:e,id:t})=>e===`table`&&t===`hookah-starter`),n=(e,t)=>`<button type="button" class="button secondary" data-action="decor-place"
      data-slot="table" data-item="${p(e)}" aria-label="${p(`Поставить «`+t+`» на столик`)}">Поставить на столик</button>`,r=(e,n)=>`<li${e.id===n.bestOffer?` data-best-price`:``}><div><strong>${p(e.supplier)}</strong>
      ${e.id===n.bestOffer?`<small class="management-good">Самая низкая цена с учётом доставки</small>`:``}
      <p>${R(e.price)} за модель · ${p(e.deliveryLabel)}${e.delivery?` ${R(e.delivery)}`:``}</p>
      <small>Гарантия ${L(e.warrantyMonths)} мес. · На складе ${L(e.stock)}</small></div>
      ${e.available?`<button type="button" class="button secondary" data-action="management-buy" data-item="${p(e.id)}"
        data-day="${p(t.day)}" data-total="${e.total}" aria-label="Купить ${p(n.name)} у поставщика ${p(e.supplier)} за ${R(e.total)}">Купить за ${R(e.total)}</button>`:`<div class="management-offer-total"><strong>Итого ${R(e.total)}</strong>
          <small>${e.total>t.balance?`Не хватает `+R(e.total-t.balance):p(e.reason)}</small></div>`}</li>`;return`<section class="management-list" aria-label="Модели и поставщики">
      ${t.bowls?J:``}
      ${ut(`hookah`)}
      ${t.starterGear?`<article class="panel management-card management-current-gear" data-equipment="hookah-brass">
        <header class="management-model">${D(`hookah-starter`)}<div>${U(`Старый кальян`)}
          <p>Колба из старой банки, шланг держится на изоленте. Достался вместе с гаражом.</p></div></header>
        ${e?`<p class="management-good" data-model-equipped tabindex="-1">Стоит на столике</p>`:n(`hookah-brass`,`Старый кальян`)}
      </article>`:``}
      ${t.equipment.map(e=>{let t=e.offers.find(({id:t})=>t===e.bestOffer),i=t?`Прогноз при покупке за `+R(t.total):`Прогноз после установки`;return`<article class="panel management-card" data-equipment="${p(e.id)}">
        <header class="management-model">${D(e.id)}
          <div><span>${p(e.brand)}</span>${U(e.name)}<p>${p(e.description)}</p></div></header>
        ${e.presentationRate?`<p class="management-plan-effect" data-presentation-rate>Дополнительная подача · ${R(e.presentationRate)} за заказ
          ${e.presentation?`<br>По прогнозу ${L(e.presentation.orders)} заказов на ${R(e.presentation.revenue)}`:``}</p>`:``}
        ${K(e.estimate,i)}
        ${e.owned?`<footer class="management-purchased"><div><strong>В клубе · ${L(e.quantity)} шт.</strong>
          <p>${p(e.purchase.supplier)} · ${e.warrantyDays>0?`гарантия ещё `+L(e.warrantyDays)+` дн.`:`гарантия закончилась`}</p>
          ${e.equipped?`<p class="management-good" data-model-equipped tabindex="-1">Стоит на столике</p>`:``}</div>
          ${e.equipped?`<a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>`:n(e.id,e.name)}</footer>
          <details class="management-fold"><summary>Купить ещё один</summary><ol class="management-offers">
            ${e.offers.map(t=>r(t,e)).join(``)}</ol></details>
          ${lt(e,`hookah`)}`:`<ol class="management-offers">
          ${e.offers.map(t=>r(t,e)).join(``)}
        </ol>`}
      </article>`}).join(``)}
    </section>`}function ft(){return t.bowls?`<section class="management-list" aria-label="Чаши клуба">${J}
      ${ut(`bowl`)}
      ${t.bowls.options.map(e=>`<article class="panel management-card" data-bowl-item="${p(e.id)}">
        <header class="management-model">
          <i class="management-bowl" data-visual="${p(e.visual)}" aria-hidden="true"></i>
          <div><span>${p(e.brand)}</span>${U(e.name)}<p>${p(e.description)}</p></div></header>
        <p class="management-plan-effect">${p(e.effectText)}</p>
        ${e.supplier?`<p>${p(e.supplier)} · ${R(e.price)}</p>`:``}
        ${e.equipped?`<p class="management-good">Стоит на кальяне</p>`:e.owned?`<button type="button" class="button secondary" data-action="management-equip-bowl" data-item="${p(e.id)}">Поставить</button>`:e.available?`<button type="button" class="button secondary" data-action="management-buy-bowl" data-item="${p(e.id)}"
              data-total="${e.price}" data-quote="${p(e.quote)}">Купить за ${R(e.price)}</button>`:`<p class="management-unavailable">${p(e.reason)}</p>`}
        ${e.purchase?lt(e,`bowl`):``}
      </article>`).join(``)}
    </section>`:dt()}function pt(){if(!t.supplies)return dt();let{selection:e,offers:n}=t.supplies,r=t=>{let n=t.documents===!1;return`<article class="panel management-card management-supply-option" data-supply-option="${p(t.id)}"${n?` data-risk`:``}>
        <div class="management-title-row">${U(t.name)}${t.supplier?`<span>${p(t.supplier)}</span>`:``}</div>
        <p>${p(t.description)}</p>
        ${n?G([`Партия`,L(t.stock)+` ед.`],[`За единицу`,R(t.unitPrice)],[`Вся партия с доставкой`,R(t.stock*t.unitPrice+t.fee)],[`Прибыль при изъятии`,B(t.estimate.inspectedProfit),t.estimate.inspectedProfit>=0?`unavailable`:`bad`]):t.supplier?G([`Партия на гостей`,L(t.stock)],[`Скидка на гостя`,R(t.discount)],[`Получение партии`,R(t.fee)],[t.estimate.netSavings>=0?`Экономия за вечер`:`Доплата за вечер`,R(Math.abs(t.estimate.netSavings)),t.estimate.netSavings>=0?`good`:`bad`]):``}
        ${G([`Довольны по прогнозу`,L(t.estimate.liked)],[n?`Прибыль без изъятия`:`Прибыль по прогнозу`,B(t.estimate.profit),t.estimate.profit>=0?`good`:`bad`])}
        ${t.estimate.cashShortfall?`<p class="management-risk-text">Для запаса на проверку нужно ещё ${R(t.estimate.cashShortfall)}.</p>`:``}
        <button type="button" class="button ${e===t.id?`secondary`:`primary`}" data-action="management-supplies"
          data-item="${p(t.id)}" data-quote="${p(t.quote)}" aria-pressed="${e===t.id}" aria-disabled="${e===t.id}">
          ${e===t.id?`Выбрано на вечер`:`Выбрать на вечер`}</button>
      </article>`};return`<section class="management-list" aria-label="Расходники клуба">${J}
      <article class="panel management-card management-supply-overview">
        <h2>Расходники на вечер</h2>
        <p>Расходы попадут в чек смены. Сверх партии действует обычная цена.</p>
      </article>
      <h2 class="management-section-heading">С документами</h2>
      ${n.filter(({documents:e})=>e).map(r).join(``)}
      <div class="management-section-heading"><h2>Без документов</h2>
        <p>Вероятность игровой проверки в этом районе · ${L(t.premises.current.district.inspectionRate)}%. При проверке изымут всю партию и придётся оплатить замену.</p></div>
      ${n.filter(({documents:e})=>!e).map(r).join(``)}
    </section>`}function mt(){return`<section class="management-list" aria-label="Улучшения зала">
      ${De(t.station.damage,Y)}
      ${pe(t,p)}
      ${oe(t.standards,p)}
      ${_e(t,z,{e:p,count:L,money:R,investment:K})}
      <details class="panel management-card room-furnishings">
        <summary>Декор <small>Установлено ${t.furnishings?.filter(({installed:e})=>e).length??0} / ${t.furnishings?.length??0}</small></summary>
        <ul>${(t.furnishings??[]).map(({id:e,name:n,note:r,cost:i,installed:a})=>`<li>
          <div><strong>${p(n)}</strong><small>${p(r)}</small></div>
          ${a?`<span>В зале</span>`:`<button class="button secondary" type="button" data-action="management-upgrade" data-item="${p(e)}"
            aria-label="Купить ${p(n)} за ${R(i)}"${i>t.balance||z?` disabled`:``}>${R(i)}</button>`}</li>`).join(``)}</ul>
        <a class="management-back" href="#room/business/walk">Посмотреть зал ›</a>
      </details>
      <article class="panel management-card">
        ${U(`Кухня`)}
        <p>${t.kitchen.current?p(t.kitchen.current.name):`Добавь горячие закуски к меню клуба.`}</p>
        <a class="button secondary" href="#management/interior/kitchen">Кухня и повар</a>
      </article>
      ${_t()}
      ${vt()}
      <a class="button secondary management-link" href="#decor/club">Оформить зал</a>
    </section>`}function ht(){let{current:e,next:n,cook:r,menu:i}=t.kitchen,a=t.forecast.kitchen,o=t.staff.filter(({hired:e,roleId:t})=>e&&t===`cook`),c=o.find(({id:e})=>e===r?.id),l=z,u=c?t.uniform.current.care:0,d=a&&[[`Выручка`,a.revenue],[`Продукты`,-a.ingredients],[`Ставка повара`,-(c?.wage??0)],[`Содержание кухни`,-a.upkeep],...u?[[`Уход за формой повара`,-u]]:[]],f=d?.reduce((e,[,t])=>e+t,0);return`<section class="management-list" aria-label="Оборудование и работа кухни">
      ${e?`<article class="panel management-card" data-kitchen="${p(e.id)}" tabindex="-1">
        ${U(e.name)}<p>${p(a?.menu??e.menu)}</p>
        ${c?`<div class="management-person management-kitchen-cook">
          ${s(c,t.uniform.current.id)}
          <div><small class="management-good">Повар в графике</small><strong>${p(c.name)}</strong>
            <small>${L(c.stars)} из 5 звёзд · ${R(c.wage)} за смену</small></div>
        </div>`:`<p>Кухня закрыта, пока повара нет в смене.</p>`}
        ${c?G([`Заказы по прогнозу`,`${L(a.served)} из ${L(a.ordered)}`],[`Результат кухни`,B(f),f<0?`bad`:`good`]):``}
        ${i?.plan?`<p class="management-plan-effect" data-current-kitchen-plan>Блюда запланированы на сегодня.</p>`:``}
        ${i&&!l?`<details class="management-investment" data-kitchen-menu>
          <summary>Меню кухни · ${p(i.options.find(({id:e})=>e===i.selected).name)}</summary>
          <div class="management-choices management-investment-body">${i.options.map(({id:e,name:t,description:n,estimate:r})=>{let a=e===i.selected;return`<button type="button" class="management-menu-option" data-action="management-kitchen-menu" data-item="${p(e)}"
              aria-pressed="${a}" aria-disabled="${a}"><strong>${p(t)}</strong><small>${p(n)}</small>
              ${r?`<span class="management-menu-estimate"><small>${L(r.served)} из ${L(r.ordered)} заказов</small>
                <small>Выручка кухни ${R(r.revenue)}</small><small>Прибыль клуба ${B(r.profit)}</small></span>`:``}</button>`}).join(``)}</div>
        </details>`:``}
        <details class="management-breakdown"><summary>Доходы и расходы кухни</summary><dl>
          ${[...d,[`Итого по кухне`,f]].map(([e,t])=>`<div><dt>${p(e)}</dt><dd>${B(t)}</dd></div>`).join(``)}
        </dl></details>
        ${!l&&!c?o.length?`<div class="management-cook-controls">
          ${o.map(({id:e,name:t})=>`<button type="button" class="button primary" data-action="management-staff-schedule"
            data-item="${p(e)}" data-enabled="true">${p(t)} · в смену</button>`).join(``)}</div>`:`<a class="button primary" href="#management/team/jobs/cook">Найти повара</a>`:``}
        <div class="inline-actions">
          <a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>
          ${c?`<a class="button secondary" href="#management/team">График</a>`:``}
          ${l?``:`<a class="button secondary" href="#management/forecast/${p(t.day)}">Меню по дням</a>`}
        </div>
      </article>`:``}
      ${n?`<article class="panel management-card" data-kitchen-offer="${p(n.id)}">
        ${U(n.name)}
        <p>${p(n.menu)}. Содержание ${R(n.upkeep)} за смену.</p>
        ${n.estimate?.kitchenOrders==null?`<p>Для работы кухни нужен повар.</p>`:G([`Заказов за смену`,`${L(a?.served??0)} → ${L(n.estimate.kitchenOrders)}`],[`Изменение прибыли клуба`,B(n.estimate.profitDelta),n.estimate.profitDelta<0?`bad`:`good`])}
        ${l?`<p>Оборудование можно установить после смены.</p>`:n.available?`<button type="button" class="button primary" data-action="management-kitchen" data-item="${p(n.id)}" data-total="${n.price}">
            ${e?`Расширить за `:`Оборудовать за `}${R(n.price)}</button>`:`<p class="management-unavailable">${p(n.reason)}</p>`}
      </article>`:``}
    </section>`}function gt(){let e=t.staff.filter(({onDuty:e})=>e),n=[e.find(({roleId:e})=>e!==`cook`),e.find(({roleId:e})=>e===`cook`)].filter(Boolean);n.length||n.push({id:`wardrobe-waiter`,roleId:`waiter`});let r=z;return`<section class="management-list management-wardrobe-list" aria-label="Комплекты формы команды">
      ${r?`<p class="management-facility-note">Сменить форму можно после закрытия смены.</p>`:``}
      ${t.uniform.options.map(t=>{let{guests:i,liked:a,profit:o,kitchenOrders:c}=t.estimate;return`<article class="panel management-card management-wardrobe" data-uniform-option="${p(t.id)}"${t.installed?` data-uniform-equipped`:``} tabindex="-1">
          <div class="management-wardrobe-header">
            <div>${U(t.name)}${t.installed?`<small class="management-good">Выбрано</small>`:``}</div>
            <div class="management-uniform-preview">${n.map(e=>s(e,t.id)).join(``)}</div>
          </div>
          ${t.id===`personal`?``:`<p>${p(t.description)}</p>`}
          ${G([`Довольны по прогнозу`,`${L(a)} из ${L(i)}`],[`Прибыль клуба`,B(o),o<0?`bad`:`good`])}
          <p class="management-wardrobe-cost"><span>Уход <strong>${R(t.shiftCare)}</strong> за смену</span>
            ${c==null?``:`<span>Заказы кухни <strong>${L(c)}</strong></span>`}</p>
          ${t.installed&&e.length?`<a class="management-back" href="#room/business/walk">Посмотреть команду в зале ›</a>`:t.installed||r?``:t.available?`<button type="button" class="button secondary" data-action="management-uniform" data-item="${p(t.id)}" data-total="${t.cost}">
                ${t.owned?`Надеть комплект`:`Купить за `+R(t.cost)}</button>`:`<p class="management-unavailable">Нужно ${R(t.cost)}. Не хватает денег в кассе.</p>`}
        </article>`}).join(``)}
    </section>`}function _t(){if(!t.premises)return``;let{current:e,next:n,offers:i=n?[n]:[]}=t.premises,a=i.some(({specialty:e})=>e);return`<article class="panel management-card management-leases">
      <div class="management-title-row">${U(e.name)}<a class="management-back" href="#room/business/walk">Посмотреть ›</a></div>
      <p>${p(e.description)}</p>
      <p>${p(e.district.name)} · ${p(e.district.guests)}</p>
      ${e.specialty?`<p class="management-property-specialty">${p(e.specialty)}</p>`:``}
      ${G([`Мест в помещении`,L(e.baseSeats)],[`Аренда за вечер`,R(e.rent)])}
      ${i.length?`${a?`<details class="management-fold management-lease-choices">
        <summary>Сравнить помещения · ${L(i.length)}</summary>`:`<h3>Варианты переезда</h3>`}
        <div class="management-lease-offers">
        ${i.map(e=>`<section class="management-lease-offer" data-premises-offer="${p(e.id)}">
          <header class="management-lease-preview${e.specialty?` management-lease-preview--large`:``}">
            ${r(e.style??c(e.id),{sizes:e.specialty?Ne:`100px`,lazy:a})}
            <div><h4>${p(e.name)}</h4>${e.specialty?`<p>${p(e.district.name)} · ${p(e.district.rhythm)}</p>`:``}</div>
          </header>
          <p>${p(e.description)}</p>
          ${e.specialty?`<p class="management-property-specialty">${p(e.specialty)}</p>`:``}
          ${G([`Залог`,R(e.total)],[`Аренда за вечер`,R(e.rent)],[`Мест в помещении`,L(e.baseSeats)],[`Смены для переезда`,`${L(Math.min(t.shifts,e.minShifts))} из ${L(e.minShifts)}`])}
          ${e.estimate?`<p class="management-lease-estimate">Прогноз при текущем меню
            <span>${L(e.estimate.guests)} гостей · ${L(e.estimate.liked)} довольны · ${B(e.estimate.profit)}</span></p>`:``}
          ${e.available?`<button type="button" class="button primary" data-action="management-lease" data-item="${p(e.id)}"
            data-day="${p(e.day)}" data-total="${e.total}">Арендовать за ${R(e.total)}</button>`:`<p>${p(e.reason)}</p>`}
        </section>`).join(``)}
      </div>${a?`</details>`:``}`:``}
    </article>`}function vt(){let e=t.progression;if(!e)return``;let{stage:n,expansion:r,establishment:i,milestones:a,secondRoomPlan:o}=e,s=e=>`<ul class="management-goals">${e.map(({label:e,current:t,target:n,met:r})=>`<li><span class="management-${r?`good`:`unavailable`}" aria-hidden="true">${r?`✓`:`○`}</span>
      <span>${p(e)}</span><strong>${L(t)} / ${L(n)}</strong></li>`).join(``)}</ul>`;return`<article class="panel management-card management-growth">
      <div class="management-title-row">${U(n.name)}<span>Развитие заведения</span></div>
      ${n.id===`starter`?`<h3>Стать клубом района</h3>${s(i.requirements)}`:``}
      <h3 tabindex="-1" data-expansion-focus>${r.open?`Второй зал открыт`:`Открыть второй зал`}</h3>
      ${r.open?`<a class="button secondary" href="#room/second">Посмотреть второй зал</a>
        ${o?`<div class="management-second-room">
          <h3 id="management-second-room-plan">Как работает зал</h3>
          <p>Режим сохраняется для следующих смен.</p>
          <div class="management-menus" role="group" aria-labelledby="management-second-room-plan">
            ${o.options.map(({id:e,name:t,description:n,extraSeats:r,shiftCost:i,estimate:a})=>{let s=e===o.selected;return`<button type="button" class="management-menu-option" data-action="management-second-room" data-item="${e}"
                aria-pressed="${s}" aria-disabled="${s}">
                <span><strong>${p(t)}</strong><b>${R(i)} за вечер</b></span>
                ${n?`<small>${p(n)}</small>`:``}
                <span class="management-menu-estimate"><small>Мест ${L(a.capacity)}${r?` (+${L(r)})`:``}</small>
                  <small>Гостей ${L(a.guests)}</small><small>Довольны ${L(a.liked)}</small>
                  <small class="management-${a.profit>=0?`good`:`bad`}">${B(a.profit)}</small></span>
              </button>`}).join(``)}
          </div>
        </div>`:``}`:`<p>+${L(r.extraSeats)} мест за вечер · ${R(r.shiftCost)} за полную посадку</p>${s(r.requirements)}
        ${r.available?`<button type="button" class="button primary" data-action="management-expand" data-total="${r.cost}">Открыть за ${R(r.cost)}</button>`:`<p>${R(r.cost)} на открытие · ${p(r.reason)}</p>`}`}
      <div class="inline-actions management-certificates">
        <a class="button secondary" href="#management/certificates">Сертификаты клуба</a>
        ${a?.establishedDay?W(`district-club`,`Сертификат клуба района`):``}
        ${a?.secondRoomDay?W(`second-room`,`Сертификат второго зала`):``}
      </div>
    </article>`}function yt(){let e=t.progression,n=e?.milestones;return`<section class="panel management-card" aria-labelledby="management-certificates-title">
      <h2 id="management-certificates-title">Сертификаты клуба</h2>
      <p>Скачай подписанный сертификат в JSON. При желании добавь адрес подключённого TON-кошелька.</p>
      <ul class="management-certificate-grid">${[[`first-lease`,`Первый договор аренды`,n?.firstLeaseDay,`Арендуй первый зал.`,!!(t.premises&&t.premises.current.id!==`garage`)],[`district-club`,`Клуб района`,n?.establishedDay,`Проведи три смены и собери пять постоянных гостей.`,e&&e.stage.id!==`starter`],...[[`branch-story`,`Второй адрес`,n?.branchStoryDay],[`club-story`,`Клуб на виду`,n?.clubStoryDay],[`neighbor-story`,`Свет в соседнем окне`,n?.neighborStoryDay]].filter(([,,e])=>e),[`second-room`,`Два зала`,n?.secondRoomDay,`Открой второй зал в разделе «Зал».`,e?.expansion.open]].map(([e,t,n,r,i])=>`<li${n?` data-earned`:``}>
          <h3>${p(t)}</h3>
          ${n?`<p class="management-good"><time datetime="${p(n)}">${p(Q.format(new Date(n+`T12:00:00Z`)))}</time></p>
            ${W(e,`Открыть сертификат`,`Открыть сертификат «${t}»`)}`:`<p>${p(i?`В сохранении нет даты достижения.`:r)}</p>`}
        </li>`).join(``)}</ul>
      ${t.awards?.trophies?.length?`<h3>Кубки среди заведений мира</h3>
        <ul class="management-certificate-grid">${t.awards.trophies.map(({id:e,title:t,day:n,score:r})=>`<li data-earned>
          <h4>${p(t)}</h4>
          <p class="management-good">${L(r)} из 100 · <time datetime="${p(n)}">${p(Q.format(new Date(n)))}</time></p>
          ${W(`award-`+e,`Открыть сертификат`,`Открыть сертификат «${t}»`)}
        </li>`).join(``)}</ul>`:``}
    </section>`}function bt(){if(!t.training)return``;let{active:e,courses:n}=t.training;return`<article class="panel management-card management-training">
      <div class="management-title-row">${U(`Обучение команды`)}</div>
      ${e?`<aside class="management-story-note"><strong>${p(e.staffName)} · ${p(e.name)}</strong>
        <p>${L(e.completedShifts)} из ${L(e.totalShifts)} смен пройдено</p>
        ${e.paused?`<p>Курс продолжится, когда сотрудник вернётся в смену.</p>`:``}</aside>`:``}
      <ol class="management-offers">${n.map(e=>`<li><div>
        <strong>${p(e.name)} · ${p(e.staffName)}</strong><p>${p(e.description)}</p>
        <small>${L(e.shifts)} смены · ${p(e.benefit)}</small></div>
        ${e.available?`<button type="button" class="button secondary" data-action="management-train"
          data-item="${p(e.id)}" data-staff="${p(e.staff)}" data-total="${e.cost}">Начать за ${R(e.cost)}</button>`:`<span class="management-${e.status===`completed`?`good`:`unavailable`}">${p(e.reason)}</span>`}
        </li>`).join(``)}</ol>
    </article>`}function xt(){let e=t.awards;if(!e)return st();let{sample:n,diagnostic:r,nextShift:i,trophies:a=[],countedShifts:o=[]}=e,s=e.enabled?`<button type="button" class="button secondary" data-action="management-awards" data-enabled="false">Приостановить участие</button>`:`<button type="button" class="button primary" data-action="management-awards" data-enabled="true">Участвовать в премиях</button>`;return`<section class="management-list management-awards" aria-label="Премии кальянных заведений">
      ${q}
      <article class="panel management-card management-awards-overview">
        <div class="management-title-row">${U(`Премии кальянных`)}<span>Город · Край · Страна</span></div>
        <p>После вступления засчитывается первый сыгранный вечер за московский день. Таблицы учитывают последние ${L(e.windowDays)} дней.</p>
        ${e.enabled?G([`Дней в зачёте`,`${L(n.days)} · минимум ${L(e.minDays)}`],[`Баллы клуба`,n.score==null?`—`:`${L(n.score)} из 100`],[`Довольны`,`${L(n.satisfaction)}%`,`good`],[`Вернулись`,`${L(n.returnRate)}%`]):`<p>Начни участие и проведи вечера в ${L(e.minDays)} разных дня, чтобы получить место в таблицах.</p>`}
        ${e.enabled&&!e.eligible?`<p>Зачёт открыт. Твоё место появится после ${L(e.minDays)} разных дней со сменами.</p>`:``}
        ${e.countedToday?`<p class="management-good">Сегодняшний результат уже в зачёте.</p>`:``}
        ${o.length?`<details class="management-breakdown management-award-days"><summary>Зачётные дни</summary><dl>
          ${o.map(({day:e,number:t})=>`<div><dt><time datetime="${p(e)}">${p(Z.format(new Date(e)))}</time></dt>
            <dd>${t==null?`Смена засчитана`:`Смена №${L(t)}`}</dd></div>`).join(``)}
        </dl></details>`:``}
        ${r?`<aside class="management-story-note"><strong>${p(r.name)} · минус ${L(r.lostPoints)} балла</strong>
          <p>${p(Fe[r.id])}</p></aside>`:``}
        <details class="management-breakdown"><summary>За что начисляются баллы</summary><dl>
          ${e.criteria.map(({id:e,name:t,weight:n,target:r})=>`<div><dt>${p(t)}${e===`satisfaction`?``:`, максимум при ${L(r)}%`}</dt><dd>${L(n)} баллов</dd></div>`).join(``)}
        </dl></details>
        ${s}
        ${a.length?`<div class="inline-actions management-certificates">
          <a class="button secondary" href="#room/business/walk">Кубки в зале · ${L(a.length)}</a>
          <a class="button secondary" href="#management/certificates">Сертификаты</a></div>`:`<p>Первое место среди заведений мира по итогам зачётного вечера приносит кубок в зал.</p>`}
      </article>
      ${i?`<article class="panel management-card management-award-forecast" aria-labelledby="management-award-forecast">
        <h2 id="management-award-forecast">Прогноз на зачётный вечер</h2>
        ${G([`Баллы клуба`,`${L(i.score)} из 100`,`good`],[`Дней в зачёте`,i.days<e.minDays?`${L(i.days)} из ${L(e.minDays)}`:L(i.days)])}
        ${i.ranks.length?`<p>Места среди заведений мира</p>
          ${G(...i.ranks.map(({id:e,name:t,rank:n})=>[e===`region`?`Край`:t,`№${L(n)}`]))}`:``}
        <a class="button secondary" href="#management">К подготовке смены</a>
      </article>`:``}
      ${e.venueDirectory?.length?`<details class="panel management-card management-scouting">
        <summary>Посетить заведения мира</summary>
        <ul>${e.venueDirectory.map(({id:e,name:t,place:n})=>`<li><a href="${He(e)}">
          <strong>${p(t)}</strong><small>${p(n)}</small></a></li>`).join(``)}</ul>
      </details>`:``}
      ${e.leagues.map(e=>St(e)).join(``)}
    </section>`}function St(e,t=null){let{id:n,name:r,place:i,top:a,bottom:o,personal:s,award:c,total:l}=e,u=e=>`<ol class="management-ranking">${e.map(e=>{let t=e.id===`your-club`,n=t?`Твой клуб`:e.place,r=e.simulated?He(e.id):e.roomId?Ue(e.roomId):null,i=`<strong>${p(e.name)}${r?` <span aria-hidden="true">›</span>`:``}</strong><small>${p(n)}</small>`,a=r?`<a class="management-competitor-link" href="${r}">${i}</a>`:i;return`<li${t?` class="management-ranking-own"`:``}><span>${L(e.rank)}.</span>
        <div>${a}</div><b>${L(e.score)}</b></li>`}).join(``)}</ol>`,d=o.length>0&&s?.rank===o[0].rank&&s.rank>1;return`<article class="panel management-card management-league" data-league="${p(n)}">
      <div class="management-title-row">${U(n===`region`?`Край`:r)}<span>Клубов в зачёте · ${L(l)}</span></div>
      ${i?`<p>${p(i)}</p>`:``}
      ${c?`<strong class="management-good">${p(c)}</strong>`:``}
      ${s?`<p>Твоё место <b>№${L(s.rank)}</b>${d?` · последнее место`:``}</p>`:``}
      ${t&&l<t?`<p>Титул разыгрывается, когда в зачёте есть ${L(t)} клуба.</p>`:``}
      ${a.length?`<div class="management-standings"><div><h3>Лучшие результаты</h3>${u(a)}</div>
        ${o.length?`<div><h3>Худшие результаты</h3>${u(o)}</div>`:``}</div>`:``}
    </article>`}function Ct(){let e=E?`#management/awards/players`:`#management/awards`,t=E?`К клубам игроков`:`К премиям`;if(!T)return`<div class="annex-layout"><section class="panel management-card">
      <h1 tabindex="-1" data-focus>Заведение недоступно</h1>
      <a class="button secondary" href="${e}">${t}</a></section></div>`;let{club:n,day:r,shiftChallenge:a,social:o}=T,{name:s,place:l,id:u,sample:d,showcase:f}=n,m=E?c(n.premises):n.style,h=A(r,u,m);return`<div class="annex-layout management-competitor">
      <header class="page-heading lobby-heading"><div><span>${p(l)}</span><h1 tabindex="-1" data-focus>${p(s)}</h1></div>
        <a class="button secondary" href="${e}">${t}</a></header>
      <section class="panel room-world" aria-label="${p(s)}">
        ${i({style:m,decorations:n.decorations,bowl:n.bowl,improvements:n.improvements,floorLayout:n.floorLayout,floorPositions:n.floorPositions,...f?{kitchen:f.kitchen,weather:f.weather,station:{stove:f.stove,flavors:f.flavors,rack:f.rack,publicShelf:!0,workbench:{accessories:f.accessories??[]}}}:{},seatedGuests:!0,tablePortraits:h.portraits})}
        ${f?`<ul class="management-room-team" aria-label="Оснащение зала">
          <li>${p(f.stove.name)}</li>${f.kitchen?`<li>${p(f.kitchen.name)}</li>`:``}
          ${(f.accessories??[]).map(({name:e})=>`<li>${p(e)}</li>`).join(``)}</ul>`:``}
        <p class="room-note" data-award-venue-note aria-live="polite">${p(n.entrance)}</p>
      </section>
      ${E&&o?.canInteract===!1?``:ne()}
      ${o?We(o,{e:p,count:L}):``}
      ${f?.flavors.length?`<details class="panel management-card management-scouting" data-award-shelf>
        <summary>Ароматы на полке · ${L(f.flavors.length)}</summary>
        <ul class="management-room-team">${f.flavors.map(({brand:e,name:t})=>`<li><b>${p(t)}</b> · ${p(e)}</li>`).join(``)}</ul>
      </details>`:``}
      ${a?`<section class="panel management-card management-competitor-stats" aria-labelledby="room-match-title">
        <h2 id="room-match-title">Вызов клуба</h2><p>Проведи смену у себя. Вместе с хозяином зала соберите три звезды на общей открытке.</p>
        ${G([`Баллы за смену · `+Z.format(new Date(r)),`${L(a.score)} из 100`],[`Гостей приняли`,L(a.guests)])}
        <button type="button" class="button primary" data-action="room-challenge" data-day="${p(r)}">
          К вызову</button>
      </section>`:``}
      ${d?`<section class="panel management-card management-competitor-stats" aria-labelledby="management-comp-score">
        <h2 id="management-comp-score">Результаты заведения</h2>
        ${E?G([`Баллы`,`${L(d.score)} из 100`]):`<p>Зачёт с ${p(Z.format(new Date(n.from)))} по ${p(Z.format(new Date(r)))}</p>
          ${G([`Баллы`,`${L(d.score)} из 100`],[`Довольны`,`${L(d.satisfaction)}%`],[`Постоянные гости`,`${L(d.returnRate)}%`],[`Доля прибыли`,`${L(d.margin)}%`])}`}
      </section>`:``}
    </div>`}function wt(){if(!x)return`<section class="management-list management-awards" aria-label="Клубы игроков">${q}
      <article class="panel management-card management-awards-overview"><h2>Таблица недоступна</h2>
        <button type="button" class="button secondary" data-action="refresh">Обновить</button></article></section>`;let{publication:e,minimumClubs:t,leagues:n,openRooms:r=[],favoriteRooms:i=[]}=x,a=e.cities.find(({id:t})=>t===e.city);return`<section class="management-list management-awards" aria-label="Клубы игроков">${q}
      ${Ge(r,i,{e:p,count:L})}
      <article class="panel management-card management-awards-overview">
        <div class="management-title-row">${U(`Премии среди игроков`)}
          <button type="button" class="button secondary" data-action="refresh">Обновить</button></div>
        <p>Здесь соревнуются клубы игроков. В городе, крае и стране сравниваются первые смены за московский день по тем же правилам.</p>
        ${e.published?`<p class="management-good">Твой клуб участвует · ${p(a.name)}, ${p(a.regionName)}</p>
          <section class="management-story-note management-player-room" aria-labelledby="player-room-title">
            <h3 id="player-room-title">Визиты в твой зал</h3>
            <p>Гости увидят интерьер, оборудование, витрину ароматов и баллы премии.</p>
            <div class="inline-actions"><button type="button" class="button secondary" data-action="management-awards-room"
              data-enabled="${!e.roomId}">${e.roomId?`Закрыть зал для гостей`:`Открыть зал для гостей`}</button>
              ${e.roomId?`<a class="button secondary" href="${Ue(e.roomId)}">Посмотреть открытый зал</a>`:``}</div>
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
            ${a?`<p>Город клуба · <strong>${p(a.name)}</strong></p>`:`<label for="award-home">Игровой город клуба</label><select id="award-home" required>
                <option value="">Выбрать город</option>${e.cities.map(({id:e,name:t,regionName:n})=>`<option value="${p(e)}">${p(t)} · ${p(n)}</option>`).join(``)}</select>
                <p>Выбор города закрепится за клубом после вступления.</p>`}
            <p>Другие игроки увидят название твоего клуба, вымышленный город и баллы.</p>
            <button type="button" class="button primary" data-action="management-awards-profile" data-enabled="true">Включить участие среди игроков</button>
          </div>`:`<p>Участие по сменам сейчас приостановлено.</p>
            <a class="button secondary" href="#management/awards">Открыть зачёт премий</a>`}
      </article>
      ${n.map(e=>St(e,t)).join(``)}
    </section>`}let Tt=t.premises?.current;if(d===`visit`)return Ct();let Et=()=>Ee(t,Y),Dt=()=>Oe(t,Y),Ot=()=>le(t,Y),kt={e:p,count:L,money:R,signedMoney:B,metrics:G,investment:K},At={evening:st,supply:dt,bowls:ft,supplies:pt,flavors:Et,station:Dt,tobacco:Ot,interior:mt,hallPlan:()=>me(t,z,{e:p,count:L,money:R}),kitchen:ht,team:()=>n(t,bt(),kt),jobs:()=>l(t,ue??null,kt),uniform:gt,prices:ct,awards:xt,players:wt,certificates:yt,report:je,cash:Ze,calendar:$e,planning:it,weekly:Qe,locations:Ye,reviews:Xe,marketing:()=>N(t,{e:p,count:L,money:R}),development:()=>S(t,{e:p,count:L,money:R}),standards:()=>ie(t,{e:p,count:L,money:R})},jt=d===`kitchen`||d===`uniform`,Mt=d===`prices`,Nt=d===`interior`||d===`hallPlan`,$=[`evening`,`report`,`planning`,`marketing`,`development`,`standards`].includes(d)||Nt||jt||Mt,Pt={report:`Итоги смены`,marketing:`Реклама`,development:`Фонд развития`,standards:`Стандарты клуба`,interior:`Улучшения зала`,hallPlan:`План зала`,kitchen:`Кухня`,uniform:`Форма команды`,prices:`Цены клуба`,planning:I?`Прогноз до аренды`:`Спрос на неделю`,supply:`Оборудование`,bowls:`Чаши клуба`,supplies:`Расходники`,station:`Печи и уголь`,flavors:`Полка ароматов`,tobacco:`Закупки`,team:`Команда`,jobs:`Биржа труда`,awards:`Премии`,players:`Клубы игроков`,certificates:`Достижения`,cash:`Касса`,calendar:`Календарь смен`,weekly:`Итоги недели`,locations:`Мои заведения`,reviews:`Отзывы гостей`,evening:t.complaint?`Разговор с гостем`:`Подготовка к смене`}[d]??`Управление клубом`,Ft=`<details class="management-fold management-sections-menu" data-shift-settings="sections">
    <summary>Разделы клуба</summary>
    <nav class="management-tabs"${t.awards?` data-awards`:``} aria-label="Управление клубом">${ye}</nav>
    <div class="management-header-links">
      <a class="management-back management-cash-link" href="#management/locations"${d===`locations`?` aria-current="page"`:``}>Заведения <span>${L(t.locations.clubs.length)}</span></a>
      <a class="management-back management-cash-link" href="#management/reviews"${d===`reviews`?` aria-current="page"`:``}>Отзывы <span>${H(t.reviews.sample.average)}</span></a>
      ${t.cash&&d!==`cash`?`<a class="management-back management-cash-link" href="#management/cash">Касса и операции</a>`:``}
    </div>
  </details>`;return`<div class="management-shell${$?` management-shell-focused`:``}">
    <header class="${$?`management-compact-heading`:`management-banner panel`}">
      <div>${d===`report`?``:I?`<a class="management-back management-cash-link" href="#management/locations">‹ К списку заведений</a>`:d===`hallPlan`?`<a class="management-back management-cash-link" href="#management/interior">‹ Улучшения зала</a>`:Mt||d===`planning`?`<a class="management-back management-cash-link" href="#management">‹ К подготовке смены</a>`:`<a class="management-back management-cash-link" href="#room/business">‹ К клубу</a>`}
        <h1 tabindex="-1" data-focus>${Pt}</h1>
        ${jt||Nt?`<p class="management-facility-balance">В кассе ${R(t.balance)}</p>`:Mt?`<p class="management-facility-balance">${p(t.locations.activeName)} · ${p(Tt.district.name)}</p>`:$?``:`<p><strong>${p(t.locations.activeName)}</strong> · ${p(Tt.district.name)}</p>`}</div>
      ${$||d===`cash`?``:G([`Игровая касса`,R(t.balance)],[`Постоянных гостей`,L(t.regulars)])}
    </header>
    ${$?``:Ft}
    ${t.complaint&&d!==`evening`?`<a class="management-complaint-resume panel" href="#management">Продолжить разговор с гостем ›</a>`:``}
    ${(t.service||t.liveClock)&&d!==`evening`?`<a class="management-complaint-resume panel" href="#room/business">В зале идёт смена · вернуться к гостям ›</a>`:``}
    ${At[d]()}
    ${d===`evening`||jt||Nt?Ft:``}
  </div>`}export{Ke as managementPage,c as managementRoomStyle,B as mountHallEditor,Se as mountShelfPickers,We as renderPlayerRoomSocial,T as updateFundEstimate};