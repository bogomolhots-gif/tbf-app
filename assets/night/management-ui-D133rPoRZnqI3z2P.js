import{B as e,C as t,D as n,E as r,G as i,K as a,O as o,Q as s,R as c,S as l,U as u,V as d,W as f,X as p,Z as m,_ as h,a as g,at as _,b as v,c as y,ct as b,d as x,dt as S,et as C,f as w,ft as T,h as E,it as D,k as O,l as k,lt as ee,m as A,n as j,o as te,ot as ne,p as M,r as N,s as re,st as ie,u as ae,ut as oe,v as se,w as ce,x as le,y as ue}from"./club-BCRUplI0Fu11GIUf.js";import{renderManagementInventory as de}from"./management-inventory-236P6M0T0Xyp43cu.js";import{renderTobaccoOrder as fe}from"./management-tobacco-DM9AbvupO1f64_wF.js";const P=`#management/interior/plan`;function pe(t,n,r){let i=([e,t])=>`style="--x:${e/3.84}%;--y:${(t-113)/1.32}%"`;return`<div class="hall-diagram" data-diagram="${n}" aria-hidden="true"><i class="hall-diagram-counter"></i>
    <i class="hall-diagram-booth"></i>${e(t,n,r).slice(0,n===`tables`||r?3:2).map(e=>`<i class="hall-diagram-table" ${i(e)}></i>`).join(``)}
    ${n===`pass`?`<i class="hall-diagram-cart" ${i([d.x,d.y])}></i>`:``}</div>`}function F(e,t){return`<dl class="hall-metrics">${e.map(([e,n])=>`<div><dt>${t(e)}</dt><dd>${t(n)}</dd></div>`).join(``)}</dl>`}function me(e,t){if(!e.hallPlan)return``;let{layout:n,focus:r}=e.hallPlan.current;return`<a class="panel hall-plan-link" href="${P}">${T(`club`)}<span><strong>План зала</strong>
    <small>${t(_(n).title)} · ${t(D(r).title)}</small></span><span aria-hidden="true">›</span></a>`}function he(e,t,{e:n,count:r,money:i}){let a=e.hallPlan;if(!a)return`<article class="panel management-card"><p>Расстановка и приоритеты команды откроются после аренды первого зала.</p>
    <a class="button secondary" href="#management/interior">К улучшениям</a></article>`;let{current:o,layouts:s,focuses:c}=a,{id:l,style:u}=e.premises.current,d=`data-location="${n(e.locations.activeId)}" data-premises="${n(l)}"`,f=(e,r,i,a)=>a?`<span class="hall-selected">Выбрано</span>`:`<button class="button secondary" type="button" data-action="management-hall-plan" data-setting="${e}" data-item="${r}" ${d}
      aria-label="Выбрать «${n(i)}»"${t?` disabled`:``}>Выбрать</button>`,p=e.staff.filter(({onDuty:e,roleId:t})=>e&&[`master`,`manager`,`host`,`waiter`].includes(t)),m=p.length>1&&p.some(({roleId:e})=>e===`master`||e===`manager`);return`<div class="hall-plan" data-hall-plan>
    ${t?`<p class="hall-plan-note">Закончи смену, чтобы изменить план.</p>`:``}
    ${t?``:_e(o,d,a.movable,e.forecast?.capacity,u)}
    <section class="hall-plan-section" aria-labelledby="hall-set-layout">
      <header><h2 id="hall-set-layout">Расстановка</h2><p>Прогноз на сегодня при текущем меню.</p></header>
      ${s.map(({id:e,title:t,description:a,estimate:s,last:c})=>{let l=e===o.layout;return`<article class="panel hall-option" data-hall-layout="${e}" data-selected="${l}">
          <div class="hall-option-head">${pe(u,e,l?o.positions:void 0)}<div><h3 tabindex="-1">${n(t)}</h3><p>${n(a)}</p></div></div>
          <div class="hall-option-stats">${F([[`Мест`,r(s.capacity)],[`До подачи`,r(s.minutes)+` мин`],[`Прибыль`,i(s.profit)]],n)}
            ${f(`layout`,e,t,l)}</div>
          ${c?`<small>Смена №${r(c.number)} · ${r(c.guests)} гост. · ${i(c.profit)}</small>`:``}</article>`}).join(``)}
    </section>
    <section class="hall-plan-section" aria-labelledby="hall-set-focus">
      <header><h2 id="hall-set-focus">Работа команды</h2><p>Кто подхватит заказ при очереди.</p>
        ${m?``:`<small>Приоритеты работают, когда мастер или управляющий делит смену с другим сотрудником зала.</small>`}</header>
      ${c.map(({id:e,title:t,description:r,icon:i})=>`<article class="panel hall-focus" data-hall-focus="${e}" data-selected="${e===o.focus}">
        ${T(i)}<div><h3 tabindex="-1">${n(t)}</h3><p>${n(r)}</p></div>${f(`focus`,e,t,e===o.focus)}</article>`).join(``)}
    </section>
    <a class="button secondary" href="#room/business">Вернуться в клуб</a>
  </div>`}function ge(e,t,{e:n,count:r,money:i}){if(!e.hallPlan)return``;let{layout:a,focus:o}=e.hallPlan,s=e.orderRounds,c=e=>e==null?`—`:r(Math.round(e/100)/10)+` с`,l=(e,t)=>e===`layout`?_(t.layout)?.title:D(t.focus)?.title,u=e=>`${r(e.guests)} гост. · ${r(e.minutes)} мин · ${i(e.profit)}`;return`<section class="hall-shift-result" data-hall-plan-result aria-label="Работа зала">
    <header><div><h3>Работа зала</h3><p>${n(_(a).title)} · ${n(D(o).title)}</p></div>
      <a class="management-back" href="${P}">План зала ›</a></header>
    ${s?`${F([[`Приём командой`,r(s.accepted)+` / `+r(s.tables)],[`Среднее ожидание`,c(s.meanMs)],[`Мастер принял`,r(s.master)]],n)}
      ${s.waited?`<p>Ждали дольше · ${r(s.waited)} стол.</p>`:``}`:``}
    ${t?.current.number===e.number?`<details class="management-breakdown hall-compare" data-hall-comparison="${t.type}">
      <summary>Сравнить две смены</summary><p>Тариф, цены и формат совпадают. ${t.type===`focus`?`Время до приёма заказа.`:`Время до подачи в минутах.`}</p>
      <dl>${[t.previous,t.current].map(e=>`<div>
        <dt>${n(l(t.type,e))} · №${r(e.number)}</dt>
        <dd>${n(t.type===`focus`?`Приём ${c(e.orderRounds.meanMs)} · мастер ${r(e.orderRounds.master)} из ${r(e.orderRounds.accepted)} · пропущено замен ${r(e.coalRounds?.missed??0)}`:u(e))}</dd></div>`).join(``)}</dl>
    </details>`:``}
  </section>`}function _e({layout:e,positions:t},n,r,i,a){let o=r?`data-action="management-hall-plan" data-setting="positions"`:`data-preview-plan`,s=b(t,e,a)?null:t;return`<section class="panel hall-editor hall-plan-section" data-hall-editor aria-labelledby="hall-positions-title">
    <header><div class="hall-editor-title"><h2 id="hall-positions-title" tabindex="-1">Столики</h2>
      <button type="button" data-compare-draft hidden></button>
      <button type="button" data-variants aria-expanded="false" aria-controls="hall-variants">Варианты</button></div>
      <p data-editor-hint>${_(e).title} · Перетащи столик или нажми на него и укажи место.</p>
      <p data-recovery-hint hidden></p>
      <p data-variants-hint hidden>${_(e).title} · Варианты на этом устройстве. Просмотр не меняет зал.</p></header>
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
  </section>`}const I={ArrowLeft:[-4,0],ArrowUp:[0,-4],ArrowDown:[0,4],ArrowRight:[4,0]},L=(e,t)=>e[0]===t[0]&&e[1]===t[1];function R(e,t,n,{draft:r,draw:i,restore:a,guard:o}){let s=t=>e.querySelector(t),c=s(`[data-variants]`),l=s(`#hall-variants`),u=s(`[data-variant-list]`),d=s(`[data-variant-name]`),f=s(`[data-variant-add]`),p=s(`[data-variant-restore]`),m=ie(t.id,n),h=-1,g=()=>{l.hidden=!0,c.setAttribute(`aria-expanded`,`false`),c.textContent=m.error?`Варианты`:`Варианты · ${m.items.length}/3`,i()};function _(e=-1,{error:t=``,message:n=``,confirm:a=!1}={}){h=e;let o=m.items[h],c=(e,t)=>L(e,r()[t]),l=o?.points.flatMap((e,t)=>c(e,t)?[]:[t+2]),f=m.items.find(e=>e.points.every(c)),g=m.items.length===3;u.hidden=!m.items.length,Array.from(u.children).forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t-1===h))),d.placeholder=m.suggestedName??``,s(`[data-variant-create]`).hidden=!!(o||f||g||m.error),s(`[data-variant-actions]`).hidden=!o||a,s(`[data-variant-confirm]`).hidden=!a,p.disabled=!l?.length;let _=`Запомни черновик под своим названием.`;a?_=`Удалить «${o.name}» с устройства?`:o?_=l.length>1?`Сдвинуты столики `+l.join(`, `)+`.`:l.length?`Сдвинут столик `+l[0]+`.`:`Совпадает с черновиком.`:f?_=`Черновик совпадает с «${f.name}».`:g&&(_=`Чтобы освободить место, выбери и удали один вариант.`),i(m.error||t,n||_,o?.points)}function v(t){u.replaceChildren(),[`Черновик`,...m.items.map(e=>e.name)].forEach((t,n)=>{let r=e.ownerDocument.createElement(`button`);r.type=`button`,r.textContent=t,r.addEventListener(`click`,()=>_(n-1)),u.append(r)}),_(-1,{message:t})}c.addEventListener(`click`,()=>{if(!l.hidden)return g();m=ie(t.id,n),l.hidden=!1,c.setAttribute(`aria-expanded`,`true`),c.textContent=`‹ К плану`,v()}),e.addEventListener(`keydown`,e=>{e.key!==`Escape`||l.hidden||(e.preventDefault(),g(),c.focus({preventScroll:!0}))}),f.addEventListener(`click`,()=>{let e=m.add(d.value,r());if(e)return _(-1,{error:e});d.value=``,v(`Копия сохранена на этом устройстве.`),u.lastElementChild.focus({preventScroll:!0})}),d.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.isComposing&&(e.preventDefault(),f.click())}),s(`[data-variant-remove]`).addEventListener(`click`,()=>{_(h,{confirm:!0}),s(`[data-variant-cancel]`).focus({preventScroll:!0})}),s(`[data-variant-cancel]`).addEventListener(`click`,()=>{_(h),s(`[data-variant-remove]`).focus({preventScroll:!0})}),s(`[data-variant-delete]`).addEventListener(`click`,()=>{let e=m.remove(h);if(e)return _(h,{error:e});v(`Копия удалена. Черновик не изменился.`),c.focus({preventScroll:!0})}),p.addEventListener(`click`,e=>{let t=m.items[h];t&&(o(e),g(),a(t.points,`«${t.name}» в черновике. Можно отменить.`),s(`#hall-positions-title`).focus({preventScroll:!0}))}),g()}function z(t,{player:n,management:r}){let i=t.querySelector(`[data-hall-editor]`);if(!i)return;let{current:a,movable:o}=r.hallPlan,{layout:s,positions:c}=a,l=e=>i.querySelector(e),u=l(`[data-map]`),d=l(`[data-map-note]`),f=l(`[data-save]`),p=l(`#hall-variants`),m=i.querySelectorAll(`[data-editor-hint], .hall-move, .hall-map-actions`),h=[...u.querySelectorAll(`[data-pair]`)],{style:g}=r.premises.current,_=e(g,s),v=(b(c,s,g)?oe(n.id,r,s):c)??_,y=v,x=0,S,C=ne(n.id,r,v),w=C?.draft,T=!1,E=[],D;i.closest(`[data-hall-plan]`).addEventListener(`click`,e=>{if(D){if(!e.detail||e.timeStamp-D.timeStamp>=350||Math.hypot(e.clientX-D.x,e.clientY-D.y)>20||!e.target.closest(`[data-save], [data-action]`)){D=null;return}e.preventDefault(),e.stopPropagation(),l(`#hall-positions-title`).focus({preventScroll:!0})}},!0);let O=e=>{D=e.detail&&{timeStamp:e.timeStamp,x:e.clientX,y:e.clientY}},k=(e=``,t=``,n=y)=>{let r=JSON.stringify(y)!==JSON.stringify(v),a=!p.hidden||!!w;w&&(n=T?v:w,l(`[data-compare-draft]`).textContent=T?`Показать черновик`:`Показать план`,t=T?`План клуба · отличия выделены`:`Твой черновик · отличия выделены`);let o=T?w:y;u.inert=a;for(let e of m)e.hidden=a;l(`[data-variants-hint]`).hidden=p.hidden,l(`[data-variants]`).disabled=!!S,h.forEach((e,t)=>{e.style.setProperty(`--x`,n[t][0]/3.84+`%`),e.style.setProperty(`--y`,(n[t][1]-126)/1.26+`%`),e.setAttribute(`aria-pressed`,String(!a&&t===x)),e.toggleAttribute(`data-moved`,a&&!L(n[t],o[t]))}),l(`[data-selection]`).textContent=`Столик `+(x+2),l(`[data-undo]`).disabled=!E.length||!!S,l(`[data-reset]`).disabled=JSON.stringify(y)===JSON.stringify(_)||!!S,f.disabled=a||!r||!!e||!!S,f.dataset.item=JSON.stringify(JSON.stringify(y)===JSON.stringify(_)?null:y),i.dataset.blocked=String(!!e);let s=e||t||(r?`Проход свободен. Сохрани изменения.`:`Зелёная полоса — проход от входа.`);d.textContent!==s&&(d.textContent=s)},A=(e,t=y,n=``)=>{let r=b(e,s,g);!r&&JSON.stringify(e)!==JSON.stringify(t)&&(C?.remember(e),E.push(t),E.length>40&&E.shift()),y=r?t:e,k(r,n)},j=e=>y.map((t,n)=>n===x?e:t),te=([e,t])=>A(j([y[x][0]+e,y[x][1]+t])),M=e=>{let t=u.getBoundingClientRect();return[Math.round((e.clientX-t.left)*384/t.width),126+Math.round((e.clientY-t.top)*126/t.height)]};u.addEventListener(`pointerdown`,e=>{if(u.inert||S||!e.isPrimary||e.button!==0)return;let t=h.indexOf(e.target);t<0||(x=t,S={start:M(e),before:y,id:e.pointerId},e.target.setPointerCapture(e.pointerId),k())}),u.addEventListener(`pointermove`,e=>{S?.id===e.pointerId&&(y=j(M(e).map((e,t)=>S.before[x][t]+e-S.start[t])),k(b(y,s,g)))}),u.addEventListener(`pointerup`,e=>{if(S?.id!==e.pointerId)return;let{before:t}=S;S=null,A(y,t)}),u.addEventListener(`lostpointercapture`,e=>{S?.id===e.pointerId&&(y=S.before,S=null,k())}),u.addEventListener(`click`,e=>{if(u.inert||S)return;let t=h.indexOf(e.target);t<0?A(j(M(e))):x!==t&&(x=t,k())}),u.addEventListener(`keydown`,e=>{let t=h.indexOf(e.target);u.inert||S||t<0||!Object.hasOwn(I,e.key)||(e.preventDefault(),x=t,te(I[e.key]))});for(let e of i.querySelectorAll(`[data-nudge]`))e.addEventListener(`click`,()=>{S||te(Object.values(I)[e.dataset.nudge])});if(l(`[data-undo]`).addEventListener(`click`,()=>{y=E.pop()??v,C?.remember(y),k()}),l(`[data-reset]`).addEventListener(`click`,()=>A(_)),C&&f.addEventListener(`click`,()=>C.remember(y,!0)),w){let e=l(`[data-compare-draft]`),t=l(`[data-recovery-hint]`);t.textContent=C.conflict?`План клуба изменился. Сравни его с черновиком.`:`Остался черновик. Продолжить расстановку?`;let n=n=>{e.hidden=!n,t.hidden=!n,l(`[data-hall-recovery]`).hidden=!n,l(`[data-variants]`).hidden=n};n(!0),e.addEventListener(`click`,()=>{w&&(T=!T,k())});function r(e,t){if(!w)return;O(e);let r=w;w=null,T=!1,n(!1),t?A(r,v,`Черновик восстановлен. Проверь и сохрани.`):(C.remember(v),k(``,`Оставлен план клуба.`)),l(`#hall-positions-title`).focus({preventScroll:!0})}l(`[data-restore-draft]`).addEventListener(`click`,e=>r(e,!0)),l(`[data-discard-draft]`).addEventListener(`click`,e=>r(e,!1))}o||f.addEventListener(`click`,()=>{let e=ee(n.id,r,s);try{if(!e)throw Error();f.dataset.item===`null`?localStorage.removeItem(e):localStorage.setItem(e,f.dataset.item)}catch{k(`Устройство не разрешило сохранить план.`);return}v=y,E.length=0,k(``,`Сохранено на этом устройстве.`)}),R(i,n,r,{draft:()=>y,draw:k,guard:O,restore:(e,t)=>A(e,y,t)})}const B=[`tea-counter`,`order-board`,`wash-station`,`tables`,`repair`,`shelf`];function V(e,t,n){return`data-item="${n(t.id)}" data-location="${n(e.locations.activeId)}" data-premises="${n(e.premises.current.id)}"
    data-level="${t.level}" data-total="${t.cost}"`}function ve(e,t,{e:n,count:r,money:i,investment:a}){let o={tables:e=>e.estimate?r(e.estimate.capacity)+` мест после покупки`:``,repair:()=>`Больше комфорта и ниже расходы на зал`,shelf:e=>e.targetSlots?r(e.targetSlots)+` мест на полке`:``};return`<div class="hall-upgrades" aria-label="Карточки улучшений">
    ${e.upgrades.toSorted((e,t)=>B.indexOf(e.id)-B.indexOf(t.id)).map(s=>{let c=s.cost==null,l=s.nextBenefit||(c?s.benefit:o[s.id]?.(s))||s.description,u=c?``:i(s.cost);return`<article class="hall-upgrade-card" data-upgrade-card="${n(s.id)}" data-installed="${s.level>0}">
        <div class="hall-upgrade-plate"><span class="hall-upgrade-level"><span class="sr-only">Уровень</span><span aria-hidden="true">Ур.</span> ${r(s.level)}/${r(s.maxLevel)}</span></div>
        <h2 tabindex="-1">${n(s.name)}</h2>
        <p class="hall-upgrade-benefit">${n(l)}</p>
        ${s.nextAppearance?`<p class="hall-upgrade-look">${n(s.nextAppearance)}</p>`:``}
        <div class="hall-upgrade-actions">
          ${a(s.estimate,`Прогноз`)}
          ${c?`<a class="hall-upgrade-ready" href="#room/business/walk">Установлено</a>`:s.available&&!t?`<button type="button" class="button primary" data-action="management-upgrade"
              ${V(e,s,n)} aria-label="${n(s.name)} · до уровня ${r(s.level+1)} за ${n(u)}">
              ${s.level?`Ур. `+r(s.level+1)+` за`:`Купить`} ${n(u).replace(` ₽`,`\xA0₽`)}</button>`:`<p class="hall-upgrade-lock"><b>${n(u)}</b><small>${t?`После закрытия смены.`:n(s.reason)}</small></p>`}
        </div>
      </article>`}).join(``)}
  </div>`}const H={darkside:`дарксайд дарк сайд dark side`,musthave:`мастхэв мастхев маст хэв маст хев must have`,tangiers:`танжирс танжерс танж`,sebero:`себеро сиберо`,adalya:`адалия адалья`,fumari:`фумари`,chabacco:`чабакко чабако`,brusko:`бруско`,element:`элемент`,satyr:`сатир`,duft:`дуфт`,spectrum:`спектрум`,"original-virginia":`ориджинал вирджиния`,burn:`берн бёрн`,blackburn:`блэкберн блэкбёрн блэк берн`,"daily-hookah":`дейли хука`},U=e=>String(e??``).normalize(`NFKC`).toLocaleLowerCase(`ru`).replaceAll(`ё`,`е`).replace(/[\p{P}\p{S}]+/gu,` `).replace(/\s+/gu,` `).trim(),W=e=>U([e.brandId,e.brand,...e.brandAliases??[],H[e.brandId],e.line,e.name,...e.previousNames??[],e.variantCode,e.searchNotes].filter(Boolean).join(` `)),G=new Intl.DateTimeFormat(`ru-RU`,{month:`long`,year:`numeric`,timeZone:`UTC`}),ye=new Intl.DateTimeFormat(`ru-RU`,{month:`short`,day:`numeric`,timeZone:`UTC`}),be=new Intl.PluralRules(`ru-RU`),K={one:`аромат`,few:`аромата`,many:`ароматов`},q={season:`Сезонный микс`,drop:`Из подборки месяца`,brand:`Любимый аромат`,booking:`Заказ к брони`},J=e=>G.format(new Date(e+`-01T12:00:00Z`)).replace(/ г\.$/u,``);function Y(e,t,n,r,i,a){return`<div data-flavor-picker><label for="${e}">${n}</label>
    ${r>32?`<input id="${e}-query" type="search" placeholder="Название, бренд или линейка" aria-label="Поиск · ${n}" aria-controls="${e}" autocomplete="off" data-picker-query>`:``}
    <select id="${e}" name="${t}" aria-describedby="${e}-lot" required><option value="">Выбрать аромат</option>
      ${i?.portions>0?`<option value="${a(i.id)}" selected>${a(s(i))}</option>`:``}
    </select>
    <small data-picker-lot id="${e}-lot"></small>
    ${r>32?`<small data-picker-status role="status"></small><button class="button secondary" type="button" data-picker-more hidden>Показать ещё</button>`:``}</div>`}function xe(e,t,n,r=32){let i=U(t).split(/\s+/u).filter(Boolean),a=i.length?e.filter(e=>i.every(t=>e.search.includes(t))):e,o=a.slice(0,r),s=n&&a.find(e=>e.id===n);return s&&!o.includes(s)&&(o[o.length-1]=s),{options:o,selected:s?.id??``,count:a.length}}function Se(e,t,n,r){let i=e.querySelector(`select`),a=e.querySelector(`[data-picker-query]`),o=e.querySelector(`[data-picker-more]`),c=e.querySelector(`[data-picker-status]`),l=e.querySelector(`[data-picker-lot]`),u=n?.limit??32;a&&(a.value=n?.query??``);function d(){let e=i.value&&t.find(e=>e.id===i.value),n=e&&N(e.id)!==e.id;l.textContent=e&&(n||i.name!==`flavor`)?[n?`Прежняя партия`:``,e.line!==`Основная`&&e.line,e.variantCode,e.portions+` порц.`].filter(Boolean).join(` · `):``}i.addEventListener(`change`,d);function f(e){let n=xe(t,a?.value??``,e,u),l=n.options.map(e=>{let t=N(e.id)===e.id?``:` · прежняя партия`,n=i.name===`flavor`?` · `+e.portions+` порц.`:``;return new Option(s(e)+t+n,e.id)});i.replaceChildren(new Option(`Выбрать аромат`,``),...l),i.value=n.selected,d(),o&&(o.hidden=l.length>=n.count,c.textContent=n.count?o.hidden?a.value?`Найдено · `+n.count:``:`Показано `+l.length+` из `+n.count+`.`:`Ароматы не найдены.`),i.name===`flavor`&&r(i.form)}return f(n?.value??i.value),a?.addEventListener(`input`,()=>{u=32,f(i.value)}),a?.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.isComposing&&(e.preventDefault(),i.focus())}),o?.addEventListener(`click`,()=>{u+=32,f(i.value),o.hidden&&i.focus()}),()=>({value:i.value,query:a?.value??``,limit:u})}function Ce(e,t,n,r){let{flavors:i,locations:a}=t.management,o=t.player.id+`/`+a.activeId,s=i.signature?.recipe,c=JSON.stringify(s&&[s.price,...s.flavors.map(e=>e.id)]),l=n?.key===o?n:null,u;function d(){return u??=i.brands.flatMap(e=>e.flavors.filter(e=>e.portions>0).map(e=>({...e,search:W(e)})))}function f(e,t,n,i=!1){if(!e)return()=>null;let a=[...e.querySelectorAll(`[data-flavor-picker]`)],o=a[0]?.querySelector(`select`).form,s=n?t:null,c,l=()=>{if(!e.open||!o||c)return;s?.to&&[...o.elements.to.options].some(e=>e.value===s.to)&&(o.elements.to.value=s.to),s?.price&&[...o.elements.price.options].some(e=>e.value===s.price)&&(o.elements.price.value=s.price);let t=i?d().filter(e=>!e.unavailableForMix):d();c=a.map((e,n)=>Se(e,t,s?.fields?.[n],r));let n=o.elements.portions;n&&s?.portions&&!n.disabled&&Number(s.portions)<=Number(n.max)&&(n.value=s.portions);let l=s?.focus&&o.ownerDocument.getElementById(s.focus);l&&o.contains(l)&&(l.focus({preventScroll:!0}),l.type===`search`&&s.cursor!=null&&l.setSelectionRange(s.cursor,s.cursor))};return e.addEventListener(`toggle`,l),t?.open&&(e.open=!0),l(),()=>{if(!c)return{...s,open:e.open};let t=o.ownerDocument.activeElement;return{open:e.open,fields:c.map(e=>e()),to:o.elements.to?.value,price:o.elements.price?.value,portions:o.elements.portions?.value,focus:o.contains(t)?t.id:``,cursor:t.type===`search`?t.selectionStart:null}}}let p=f(e.querySelector(`[data-signature-panel]`),l?.signature,l?.recipeKey===c,!0),m=f(e.querySelector(`[data-stock-transfer-panel]`),l?.transfer,!0);return()=>({key:o,recipeKey:c,signature:p(),transfer:m()})}function we(e,{e:t,count:n}){let{transfer:r,lastTransfer:i}=e.flavors;return r?`<details class="panel management-card management-transfer" data-stock-transfer-panel>
    <summary>Передать аромат в другое заведение</summary>
    ${i?`<p data-stock-transfer-receipt tabindex="-1"><strong>${t(s(i))}</strong>
      · ${n(i.portions)} порц. ${i.direction===`out`?`отправлено в`:`получено из`} «${t(i.club)}».</p>`:``}
    ${e.liveClock||e.service||e.complaint?`<p>Ароматы можно отправить после закрытия текущей смены.</p>`:e.flavors.totalFlavors?`<form data-stock-transfer data-from="${t(e.locations.activeId)}">
          <label for="stock-transfer-to">Куда</label>
          <select id="stock-transfer-to" name="to" required><option value="">Выбрать заведение</option>
            ${r.recipients.map(({id:e,name:n})=>`<option value="${t(e)}">${t(n)}</option>`).join(``)}
          </select>
          ${Y(`stock-transfer-flavor`,`flavor`,`Какой аромат`,e.flavors.totalFlavors,null,t)}
          <label for="stock-transfer-amount">Сколько порций</label>
          <input id="stock-transfer-amount" name="portions" type="number" inputmode="numeric" min="1" step="1" required disabled>
          <small data-stock-transfer-limit aria-live="polite"></small>
          <button class="button secondary" type="submit" disabled>Передать</button>
        </form>`:`<p>На этой полке пока нет ароматов для передачи.</p>`}
  </details>`:``}function Te(e,t,{e:n,count:r,money:i,jar:a}){if(!e)return``;let{progress:o,reward:s,today:c,nextFlavor:l,completedMonths:u}=e,d=o.filter(({day:e})=>e).length,f=d===o.length,p=(e,t)=>`<button type="button" class="button secondary" data-action="management-proof"
    data-item="tasting-${n(e)}">${n(t)}</button>`;return`<details class="panel management-card management-tasting" data-tasting-month="${n(t)}">
    <summary><span>Дегустация месяца</span><strong data-tasting-progress>${r(d)} / ${r(o.length)}</strong></summary>
    <p>${f?`Дегустация пройдена. В кассу добавлено ${i(s)}.`:`Подай по порции каждого аромата из подборки. В зачёт идёт один аромат в день. Премия за полный набор ${i(s)}.`}</p>
    ${!f&&c?`<p class="management-good">Аромат за сегодня уже в зачёте.</p>`:``}
    <ul aria-label="Подборка дегустации">${o.map(({id:e,brand:t,name:r,day:i,tone:o})=>`<li data-tasting-flavor="${n(e)}"${i?` data-tasted`:``}>
      ${a(o)}<div><strong>${n(t)}</strong><small>${n(r)}</small></div>
      ${i?`<time class="management-good" datetime="${n(i)}">${n(ye.format(new Date(i)))}</time>`:e===l?`<span class="management-good" data-tasting-next>В плане</span>`:`<span>Ждёт заказа</span>`}</li>`).join(``)}</ul>
    ${f?p(t,`Сертификат выпуска`):``}
    ${u.length?`<details class="management-breakdown"><summary>Собранные выпуски</summary>
      <div class="management-tasting-history" data-tasting-history>${u.map(e=>p(e,J(e))).join(``)}</div></details>`:``}
  </details>`}function Ee(e,t,n,{e:r,count:i,money:a}){if(!e)return``;let{recipe:o,prices:c,seasonalPairs:l,suspended:u}=e,d=t.length,f=d>=2&&t.some(e=>N(e.id)!==N(t[0].id)),p=e.sameIngredient?`В рецепте две партии одного аромата. Выбери два разных аромата.`:`Аромат из прежнего рецепта недоступен. Выбери замену, чтобы вернуть микс в меню.`;return`<details class="panel management-card management-transfer management-signature" data-signature-panel>
    <summary>Микс заведения${o?` · в меню`:u?` · на паузе`:``}</summary>
    ${u?`<p class="management-unavailable">${p}</p>`:``}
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
          <small>${i.map(e=>r(s(e))).join(` + `)} · +${a(t)}</small>
          ${n?``:o.length?o.map(e=>`<a class="management-back" href="#management/supply/order/${r(e.id)}">Заказать · ${r(e.name)} ›</a>`).join(``):`<form data-signature-mix-form><input type="hidden" name="first" value="${r(i[0].id)}">
              <input type="hidden" name="second" value="${r(i[1].id)}"><input type="hidden" name="price" value="${t}">
              <button type="submit" class="button secondary">В меню</button></form>`}</article>`}).join(``)}</details>
    <p class="management-signature-season">Сейчас в сезон ${l.map(r).join(`, `)}.</p>
    ${n?`<p>Меню можно изменить после закрытия смены.</p>`:f||o||u?`<form data-signature-mix-form>
        ${f?Y(`signature-first`,`first`,`Первый аромат`,d,o?.flavors[0],r)+Y(`signature-second`,`second`,`Второй аромат`,d,o?.flavors[1],r)+`<label for="signature-price">Доплата к цене заказа</label>
          <select name="price" id="signature-price">${c.map(e=>`<option value="${e}"${e===o?.price?` selected`:``}>
            + ${a(e)}</option>`).join(``)}</select>
          <button type="submit" class="button primary">Сохранить микс</button>`:`<p>Для нового микса нужны два аромата в наличии.</p>`}
        ${o||u?`<button type="submit" class="button secondary" value="remove" formnovalidate>Убрать из меню</button>`:``}
      </form>`:`<p>Сначала пополни полку двумя разными ароматами.</p>`}
  </details>`}function De(e,{e:t,count:n,money:r,metrics:i,supplyTabs:a}){let o=e.flavors,c=e.upgrades.find(({id:e})=>e===`shelf`),{requests:l,exact:u,requested:d,assortment:f}=e.forecast.mix,h=l.filter(({count:e})=>e>0),g=new Map(o.brands.flatMap(({flavors:e})=>e.map(e=>[e.id,e]))),_=[...g.values()].filter(e=>e.portions>0&&e.unavailableForMix),v=e.liveClock||e.service||e.complaint,y=o.brands.filter(e=>e.inStock>0).toSorted((e,t)=>t.inStock-e.inStock).slice(0,8),b=(o.localFavorites??[]).map(e=>g.get(e)).filter(Boolean),x=(e,n)=>e.available?`<button type="button" class="button secondary"
    data-action="management-flavor-buy" data-item="${t(e.id)}" data-month="${t(o.month)}" data-total="${e.price}"
    aria-label="${t(`Купить «`+s(e)+`» за `+r(e.price))}">${t(n)}</button>`:``,S=(r,i)=>(o.transfer?.incoming?.[r]??[]).map(a=>{let o=Math.min(i,a.portions);return`<button type="button" class="button secondary" data-action="management-collect-stock" data-item="${t(r)}"
      data-from="${t(a.id)}" data-to="${t(e.locations.activeId)}" data-portions="${o}" data-day="${t(e.day)}">
      Забрать ${n(o)} порц. из «${t(a.name)}»</button>`}).join(``),C=e.booking,w=C?.flavor&&g.get(C.flavor.id),T=w&&!h.some(({id:e})=>e===`booking`),E=e=>`<i class="management-flavor-jar" data-tone="${t(e)}" aria-hidden="true"></i>`,D=(e,i=!1)=>{let a=h.some(({flavor:t})=>t===e.id);return`<article class="${i?`panel management-card management-drop`:`management-flavor-item`}" data-flavor-card="${t(e.id)}"
      tabindex="-1"${e.portions?` data-in-stock`:``}>
      <div class="management-flavor-name">${i?E(e.tone):``}<div>
        ${i||e.line||e.variantCode?`<small>`+t([i?p(e):e.line,e.variantCode].filter(Boolean).join(` · `))+`</small>`:``}
        <strong>${t(e.name)}</strong>
        <small>${t(m(e))}</small>
        <small>В игре · ${t(e.taste)} · ${t(e.strengthName)}${e.month&&e.month!==o.month?` · `+t(J(e.month)):``}</small>
      </div></div>
      <div class="management-flavor-item-footer"><span class="${e.portions?`management-good`:`management-unavailable`}">На полке ${n(e.portions)} порц.</span>
        ${a?`<span class="management-flavor-requested">Просили сегодня</span>`:``}</div>
      ${x(e,`+ `+n(e.pack)+` порц. за `+r(e.price))}
      ${!e.available&&e.reason?`<small>${t(e.reason)}</small>`:``}
    </article>`},O=({profiles:e,exact:i,count:a})=>i===a?``:e.map(e=>{let i=[...g.values()].filter(t=>t.profile===e&&!t.unavailableForMix),o=h.filter(({flavor:t,profiles:n})=>t&&n.includes(e)).reduce((e,t)=>e+t.exact,0),s=i.reduce((e,t)=>e+t.portions,0)-o,c=i.filter(({available:e})=>e).toSorted((e,t)=>e.price-t.price)[0];return`<div class="management-flavor-hint"><small>${t(i[0]?.taste??`Сезонный аромат`)} · ${n(s)} порц. для микса</small>
        ${s<a&&c?x(c,c.name+` · `+r(c.price)):``}</div>`}).join(``),k=e=>{let i=g.get(e.flavor),a=`${n(e.exact)} из ${n(e.count)}`;return`<li class="management-flavor-request" data-mix-request="${t(e.id)}"
      data-ready="${e.exact===e.count}">
      <div class="management-title-row"><strong>${e.local?`Любимый аромат района`:q[e.id]}</strong><span>Попадания · ${a}</span></div>
      <p><q>${t(e.voice)}</q></p>
      <p class="management-request-target">${t(s({...i??{},...e}))}</p>
      <small>${t(e.strengthName)} по крепости</small>
      ${i&&e.exact<e.count?S(i.id,e.count-e.exact)+x(i,`+ `+n(i.pack)+` порц. за `+r(i.price)):``}
      ${e.id===`season`?O(e):``}
    </li>`};return`<section class="management-list" aria-label="Полка ароматов">${a}
    <article class="panel management-card management-shelf-overview">
      <div class="management-title-row"><h2 tabindex="-1" data-shelf-heading>Полка ароматов</h2><span>${t(o.season)}</span></div>
      ${i([`Бренды`,n(o.totalBrands)],[`Места на полке`,`${n(o.totalFlavors)} / ${n(o.capacity)}`],[`Порции`,n(o.totalPortions)])}
      <p class="management-shelf-income" data-shelf-income>
        <strong>Точные заказы по прогнозу · ${n(u)} из ${n(d)}</strong>
        ${f?.rate?`<span>За выбор ароматов · ${r(f.rate)} сверху за каждый точный заказ. Прогноз ${r(f.revenue)}.</span>`:`<span>Добавь разные ароматы, чтобы получать доплату за точные заказы.</span>`}
      </p>
      <ul class="management-stock-strip" aria-label="Бренды на полке">${y.map(({name:e,tone:r,inStock:i})=>`<li data-stocked="${i>0}">${E(r)}<strong>${t(e)}</strong>
          <small>${n(i)} ${K[be.select(i)]}</small></li>`).join(``)}</ul>
      <p>Покупку сразу списываем из кассы. На сезонный микс уходят две порции разных ароматов.</p>
      <a class="button secondary" href="#management/supply/order">${o.recommendation?`Закупка под гостей`:`Оформить заказ табака`}</a>
      ${_.length?`<details class="management-fold" data-unavailable-stock>
        <summary>Недоступные остатки · ${n(_.length)}</summary>
        <p>Эти ароматы занимают места на полке и не участвуют в миксах.${v?` Списание доступно после смены.`:``}</p>
        ${_.map(r=>`<details class="management-fold">
          <summary>${t(s(r))} · ${n(r.portions)} порц.</summary>
          <p>${t(r.reason)}</p>
          ${v?``:`<p>Списать весь остаток и освободить одно место? Порции и деньги вернуть нельзя.</p>
          <button type="button" class="button secondary" data-action="management-flavor-discard"
            data-location="${t(e.locations.activeId)}" data-item="${t(r.id)}" data-portions="${r.portions}">
            Списать ${n(r.portions)} порц. без возврата</button>`}
        </details>`).join(``)}
      </details>`:``}
      ${b.length?`<details class="management-fold" data-district-favorites>
        <summary>Что чаще заказывают в этом районе</summary><ul class="management-forecast-mixes">
          ${b.map(e=>`<li data-district-flavor="${t(e.id)}"><div><strong>${t(s(e))}</strong>
            <small>На полке ${n(e.portions)} порц.</small></div>${x(e,`+ `+n(e.pack)+` порц. за `+r(e.price))}</li>`).join(``)}
        </ul></details>`:``}
      ${c&&(c.targetSlots||c.appearance)?`<details class="management-fold" data-shelf-expansion${o.totalFlavors>=o.capacity-2?` open`:``}>
        <summary>${c.targetSlots?`Расширить полку`:`Установленный стеллаж`}</summary>
        <div class="management-card">${c.appearance?`<p>${t(c.appearance)}</p>`:``}
          ${c.targetSlots?`<p>Мест для ароматов ${n(o.capacity)} → ${n(c.targetSlots)}.</p>
            ${c.available?`<button type="button" class="button secondary" data-action="management-upgrade"
              ${V(e,c,t)}>Расширить за ${r(c.cost)}</button>`:`<p>На расширение нужно ${r(c.cost)}.</p>`}`:``}
          ${c.appearance?`<a class="management-back" href="#room/business/walk">Посмотреть в зале ›</a>`:``}
        </div></details>`:``}
    </article>
    ${Ee(o.signature,[...g.values()].filter(e=>e.portions>0&&!e.unavailableForMix),v,{e:t,count:n,money:r})}
    ${we(e,{e:t,count:n})}
    ${T?`<article class="panel management-card" data-booking-flavor-shelf>
      <h2 tabindex="-1">Заказ к брони ${C.today?`на сегодня`:`на завтра`}</h2>
      <p>${t(C.name)} просит «${t(s(w))}».</p>
      ${C.flavor.held?`<p class="management-good">Порция отложена для стола.</p>`:w.portions?`<p>На полке ${n(w.portions)} порц.</p>`:S(w.id,1)+(x(w,`+ `+n(w.pack)+` порц. за `+r(w.price))||`<p>${t(w.reason)}</p>`)}
    </article>`:``}
    <section class="panel management-card management-flavor-requests" aria-labelledby="management-flavor-requests">
      <h2 id="management-flavor-requests" tabindex="-1">Гости просят на эту смену</h2>
      ${h.length?`<ul>${h.map(k).join(``)}</ul>`:`<p>На этот вечер нет запросов.</p>`}
    </section>
    <div class="management-section-heading"><h2>Подборка месяца</h2><p>${t(J(o.month))}</p></div>
    ${Te(o.tasting,o.month,{e:t,count:n,money:r,jar:E})}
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
  </section>`}function Oe(e,{count:t,money:n}){return e?`<aside class="panel management-card management-table-repair" data-table-repair>
    <h2>Столик повреждён</h2>
    <p>Закрыто ${t(e.seats)} места. После ремонта они вернутся в прогноз.</p>
    ${e.available?`<button type="button" class="button primary" data-action="management-fix-table"
      data-total="${e.price}">Починить за ${n(e.price)}</button>`:`<p class="management-unavailable">Для ремонта нужно ${n(e.price)}.</p>`}
  </aside>`:``}function ke(e,{e:t,count:n,money:r,signedMoney:i,metrics:a,supplyTabs:o}){let{current:s,coal:c,stoves:l,coals:u,damage:d,spare:f,risks:p}=e.station,{serving:m}=e.forecast,h=e=>a([`Подача`,n(e.minutes)+` мин`],[`С опозданием`,n(e.late)],[`Довольны`,n(e.liked),`good`],[`Прибыль`,i(e.profit),e.profit>=0?`good`:`bad`]),g=(e,n)=>e.installed?`<p class="management-good">Установлена</p>`:e.available?`<button type="button" class="button primary" data-action="management-stove" data-item="${t(e.id)}"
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
    ${Oe(d,{count:n,money:r})}
  </section>`}function Ae(e,{count:t,money:n}){let{averageProfit:r,occupancy:i}=e;return r==null?``:`<p class="market-performance">${r<0?`Убыток`:`Прибыль`} за смену <strong class="${r<0?`management-bad`:r>0?`management-good`:``}">${n(Math.abs(r))}</strong>${i==null?``:` · Занято ${t(i)}% мест`}</p>`}function je(e,{e:t,count:n,money:r},i){let{valuation:a,assets:o,price:s,cash:c,fund:l}=e,{percent:u,base:d,basePercent:f,shifts:p,satisfaction:m,factors:h}=a;return`<details class="market-valuation"><summary>Как сложилась цена</summary>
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
  </details>`}const Me=(e,t,{price:n,total:r},i)=>`data-day="${i(e)}" data-location="${i(t)}" data-price="${n}" data-total="${r}"`;function Ne(e,{e:t,count:n,money:r,picture:i,certificateTitle:a,date:o}){let s=e.locations.market;if(!s)return``;let{day:c,location:l,offers:u,sale:d,last:f}=s,p=f?.kind===`sell`&&f.venue===f.recipient;return`<details class="panel management-card venue-market" data-venue-market>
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
        ${Ae(e.valuation,{count:n,money:r})}
        ${je(e,{e:t,count:n,money:r},!1)}
        ${e.available?`<button type="button" class="button secondary" data-action="management-market-buy" data-item="${t(e.id)}" ${Me(c,l,e,t)} aria-label="Купить «${t(e.name)}» за ${r(e.total)}">Купить</button>`:`<p class="market-unavailable">${t(e.reason)}</p>`}
      </article>`).join(``):`<p>Сегодня предложений нет.</p>`}
    </section>
    ${d?`<section class="market-sale" data-market-sale="${t(d.id)}" aria-labelledby="market-sale-title">
      <h3 id="market-sale-title">Продажа своего клуба</h3><h4>${t(d.name)}</h4>
      ${d.available||d.valuation.base>0?`<p class="market-asking"><span>${d.returnsToGarage?`Касса гаража после продажи`:`К получению`}</span><strong>${r(d.total)}</strong></p>
        ${Ae(d.valuation,{count:n,money:r})}
        ${je(d,{e:t,count:n,money:r},!0)}`:``}
      ${d.available?`<button type="button" class="button secondary" data-action="venue-review-sale" aria-haspopup="dialog">Посмотреть условия продажи</button>
        <p data-sale-error role="alert" class="management-risk-text" hidden></p>
        <dialog class="name-dialog market-sale-dialog" data-sale-confirm aria-labelledby="sale-confirm-title" aria-describedby="sale-confirm-impact">
          <h2 id="sale-confirm-title">Продать «${t(d.name)}»?</h2>
          <p class="night-dialog-pane" tabindex="0" id="sale-confirm-impact">${d.returnsToGarage?`Ты вернёшься в пустой гараж. За сам клуб получишь ${r(d.price)}. С учётом остатка денег в кассе гаража будет ${r(d.total)}.`:`Этот филиал уйдёт из твоей сети. Цена клуба · ${r(d.price)}. Вместе с остатком денег в кассу «${t(d.recipientName)}» поступит ${r(d.total)}.`}</p>
          <div class="dialog-actions"><button type="button" class="button secondary" data-action="venue-keep-club" autofocus>Оставить клуб</button>
            <button type="button" class="button primary" data-action="management-market-sell" ${Me(c,d.id,d,t)}>Продать за ${r(d.price)}</button></div>
        </dialog>`:`<p class="market-unavailable">${t(d.reason)}</p>`}
    </section>`:``}
    ${s.certificates?.length?`<details class="market-certificates" data-market-certificates><summary>Сертификаты проданных клубов · ${n(s.certificates.length)}</summary>
      <ul>${s.certificates.map(e=>`<li><button type="button" class="button secondary" data-action="management-proof" data-item="${t(e.id)}" data-proof-venue="${t(e.venue)}">
        <strong>${t(a(e.id))}</strong><small>${t(e.name)} · <time datetime="${t(e.day)}">${t(o(e.day))}</time></small></button></li>`).join(``)}</ul>
    </details>`:``}
  </details>`}const X=`(max-width: 640px) calc(100vw - 56px), 410px`,Pe=[[`evening`,`Меню и брони`],[`supply`,`Закупки`],[`interior`,`Зал`],[`team`,`Команда`],[`awards`,`Премии`]],Fe={satisfaction:`Сравни отзывы при разных тарифах. Ремонт и подготовленная команда помогают гостям остаться довольными.`,returnRate:`Хорошие отзывы приводят новых постоянных гостей. Проверь, сколько из них побывало в последних сменах.`,margin:`Открой расходы за вечер. Сравни выручку после смены с оплатой команды, поставками и содержанием зала.`},Ie={liked:`Понравилось`,disliked:`Не понравилось`,"turned-away":`Не хватило мест`},Le={first:`Первый визит`,regular:`Постоянный гость`},Re={exact:`Подали заказанный аромат.`,substituted:`Подобрали близкий аромат.`,fallback:`Подали другой аромат.`},Z=new Intl.DateTimeFormat(`ru-RU`,{month:`short`,day:`numeric`,timeZone:`UTC`}),Q=new Intl.DateTimeFormat(`ru-RU`,{dateStyle:`long`,timeZone:`UTC`}),ze=new Intl.DateTimeFormat(`ru-RU`,{month:`long`,year:`numeric`,timeZone:`UTC`}),Be=new Intl.DateTimeFormat(`ru-RU`,{weekday:`short`,day:`numeric`,month:`short`,timeZone:`UTC`}),Ve=[`Пн`,`Вт`,`Ср`,`Чт`,`Пт`,`Сб`,`Вс`],He=e=>`#management/awards/visit/`+encodeURIComponent(e),Ue=e=>`#management/awards/visit-player/`+encodeURIComponent(e);function We({canInteract:e,favorite:t,guestbook:n},{e:r,count:i}){return!e&&!n?``:`<section class="panel management-card management-room-social" data-player-room-social
      aria-label="${n?`Книга гостей`:`Избранное`}">
    <div class="management-room-social-heading">
      ${n?`<div><h2>Книга гостей</h2>${e?`<p>Оставь залу один анонимный комплимент.</p>`:``}</div>`:``}
      ${e?`<button class="button secondary" type="button" data-action="room-favorite" data-favorite="${t}">
        ${T(`star`)}${t?`Убрать из избранного`:`Сохранить зал`}</button>`:``}
    </div>
    ${n?`<ul class="management-room-reactions" aria-label="Комплименты залу">
      ${n.reactions.map(({id:t,label:a,count:o})=>{let s=`<span>${r(a)}</span><b>${i(o)}</b>`;return`<li>${e?`<button type="button" data-action="room-reaction" data-reaction="${r(t)}"
          aria-pressed="${n.selected===t}">${s}</button>`:`<div>${s}</div>`}</li>`}).join(``)}
    </ul>`:``}
  </section>`}function Ge(e,t,{e:n,count:r}){let i=new Set(t.map(({id:e})=>e)),a=e.filter(({id:e})=>!i.has(e)),o=e=>`<ul class="management-player-rooms">${e.map(({id:e,name:t,place:r})=>`<li><a href="${Ue(e)}"><strong>${n(t)}</strong><small>${n(r)}</small><span aria-hidden="true">›</span></a></li>`).join(``)}</ul>`;return`<article class="panel management-card management-room-directory">
    <section aria-labelledby="favorite-rooms-title">
      <h2 id="favorite-rooms-title">${T(`star`)}Избранные залы</h2>
      ${t.length?o(t):`<p>Сохрани понравившийся зал во время визита.</p>`}
    </section>
    <section aria-labelledby="open-rooms-title">
      <h2 id="open-rooms-title">${T(`door`)}Открытые залы</h2>
      ${a.length?o(a.slice(0,6)):`<p>${e.length?`Все открытые залы уже в избранном.`:`Другие игроки пока не открыли залы.`}</p>`}
      ${a.length>6?`<details><summary>Ещё залы · ${r(a.length-6)}</summary>${o(a.slice(6))}</details>`:``}
    </section>
  </article>`}function Ke(e,d,{escapeHtml:p,money:m,digits:_,awardBoard:b,russiaBoard:T,awardVisit:E,playerRoom:D,calendarData:ee,selectedCalendarDay:ne,weekData:N,selectedPlanDay:ie,previewBranch:oe,staffRole:P,priceTariff:pe,inventoryTab:F,certificateTitle:_e=()=>`Сертификат клуба`}){let I=e=>_.format(e),L=e=>m(e).replace(` ₽`,`\xA0₽`);if(d===`inventory`)return de(e,F,{e:p,count:I,money:L});let R=!!(e.liveClock||e.service||e.complaint),z=e=>`${e<0?`−`:`+`}${L(Math.abs(e))}`,B=e=>e?`<p data-shift-weather="${p(e.id)}"><strong>${p(e.label)}${e.demand?` · ${e.demand<0?`−`:`+`}${I(Math.abs(e.demand))} к спросу`:``}</strong>${e.reason?` · ${p(e.reason)}`:``}</p>`:``,V=e=>e==null?`—`:`${I(e)} из 5`,H=e=>`<h2>${p(e)}</h2>`,U=(e,t,n=t)=>`<button type="button" class="button secondary"
    data-action="management-proof" data-item="${e}" aria-label="${p(n)}">${p(t)}</button>`,W=(...e)=>`<dl class="management-metrics">${e.map(([e,t,n])=>`<div><dt>${p(e)}</dt><dd${n?` class="management-${n}"`:``}>${p(t)}</dd></div>`).join(``)}</dl>`,G=(t,n,r)=>{if(!t)return``;let{forecast:i}=e,a=e=>`${I(i[e])} → ${I(t[e])}`,{profitDelta:o,paybackShifts:s}=t,c=o>0?`good`:o<0?`bad`:`unavailable`;return`<details class="management-investment"><summary>${p(n)}</summary>
      <div class="management-investment-body">
        ${W([`Мест`,a(`capacity`)],[`Гостей`,a(`guests`)],[`Довольны`,a(`liked`)],...r?[[`Настроение команды`,I(r.morale)+` из 100`],[`Средняя подача`,I(r.minutes)+` мин`]]:[],...r?.teamwork==null?[]:[[`Сыгранность`,I(r.teamwork)+` из 100`]],[`Разница в прибыли`,o?z(o):L(0),c])}
        ${s?`<p>Смен до окупаемости при таком же вечере · <strong>${I(s)}</strong></p>`:``}
      </div></details>`},ye={players:`awards`,jobs:`team`,bowls:`supply`,supplies:`supply`,flavors:`supply`,station:`supply`,tobacco:`supply`,certificates:`interior`,kitchen:`interior`,uniform:`team`,report:`evening`,cash:`evening`,calendar:`evening`,weekly:`evening`,prices:`evening`,planning:`evening`}[d]??d,be=Pe.filter(([t])=>t!==`awards`||e[t]).map(([e,t])=>`<a href="#management${e===`evening`?``:`/${e}`}"${e===ye?` aria-current="page"`:``}>${t}</a>`).join(``),K=`<nav class="management-award-tabs" aria-label="Таблицы премий">
    <a href="#management/awards/russia"${d===`russia`?` aria-current="page"`:``}>Россия</a>
    <a href="#management/awards"${d===`awards`?` aria-current="page"`:``}>Заведения мира</a>
    <a href="#management/awards/players"${d===`players`?` aria-current="page"`:``}>Клубы игроков</a>
  </nav>`;if(d===`russia`)return ue(T,{e:p,count:I,tabs:K});let q=`<nav class="management-award-tabs management-supply-tabs" aria-label="Закупки клуба">
    <a href="#management/supply/flavors"${d===`flavors`?` aria-current="page"`:``}>Полка ароматов</a>
    <a href="#management/supply/order"${d===`tobacco`?` aria-current="page"`:``}>Заказ табака</a>
    <a href="#management/supply/station"${d===`station`?` aria-current="page"`:``}>Печь и уголь</a>
    <a href="#management/supply"${d===`supply`?` aria-current="page"`:``}>Кальяны</a>
    <a href="#management/supply/bowls"${d===`bowls`?` aria-current="page"`:``}>Чаши</a>
    ${e.supplies?`<a href="#management/supply/stock"${d===`supplies`?` aria-current="page"`:``}>Расходники</a>`:``}
  </nav>`,J={e:p,count:I,money:L,signedMoney:z,metrics:W,supplyTabs:q};function Y(e){return`<details class="management-breakdown"><summary>Выручка и расходы</summary><dl>
      ${e.lines.map(({label:e,amount:t})=>`<div><dt>${p(e)}</dt><dd>${z(t)}</dd></div>`).join(``)}
      ${e.tax&&!e.tax.amount?`<div><dt>Игровой налог на прибыль</dt><dd>0 ₽</dd></div>`:``}
      <div><dt>Итого за вечер</dt><dd class="management-${e.profit>=0?`good`:`bad`}">${z(e.profit)}</dd></div>
    </dl>${e.tax?`<p>Налог ${I(e.tax.rate)}% с прибыли после расходов. За эту смену база ${L(e.tax.base)}.</p>`:``}</details>`}function xe(e){return e.menuOrders?`<ul class="management-order-split" aria-label="Заказы по тарифам">${e.menuOrders.map(({name:e,price:t,guests:n,liked:r,served:i})=>`<li><strong>${p(e)}${Number.isFinite(t)?` · `+L(t):``}</strong>
        <small>${i==null?`Заказов `+I(n):`Подали `+I(i)+` из `+I(n)} · Довольны ${I(r)}</small></li>`).join(``)}</ul>`:e.orderPrice?`<p data-shift-order-price>Цена кальяна <strong>${L(e.orderPrice)}</strong></p>`:``}function Se(e){if(!e.teamFinish)return``;let{orders:t,coal:n,calls:r}=e.teamFinish;return`<p data-team-finish-summary><strong>После передачи команде</strong><br>${[t&&`Столиков с принятыми заказами `+I(t),n&&`Замен угля `+I(n),r&&`Завершённых вызовов `+I(r)].filter(Boolean).join(` · `)||`Смена завершилась.`}</p>`}function Ce({guestFeedback:e,tariff:t}){if(!e?.notes.length)return``;let{notes:n,returned:r,joined:i,lapsed:a}=e,o=[[`Вернулись`,r],[`Стали постоянными`,i],[`Стали заходить реже`,a]],s=n.some(({kind:e})=>e===`turned-away`),c=n.some(({kind:e})=>e===`disliked`);return`<section class="management-feedback" aria-labelledby="management-feedback">
      <h3 id="management-feedback">Что сказали гости</h3>
      <ul class="management-reviews">${n.map(({name:e,kind:t,visitor:n,text:r})=>`
        <li data-review="${p(t)}">
          <div class="management-review-by"><strong>${p(e)}</strong><span>${p(Ie[t])}</span></div>
          <p><q>${p(r)}</q></p>
          ${Le[n]?`<small>${p(Le[n])}</small>`:``}
        </li>`).join(``)}</ul>
      ${o.some(([,e])=>e.length)?`<dl class="management-guest-changes">${o.filter(([,e])=>e.length).map(([e,t])=>`<div><dt>${p(e)}</dt><dd>${p(t.join(`, `))}</dd></div>`).join(``)}</dl>`:``}
      ${s?`<a class="management-back" href="#management/interior">Больше мест в зале <span aria-hidden="true">›</span></a>`:c&&t===`premium`?`<a class="management-back" href="#management/team">Найм и обучение команды <span aria-hidden="true">›</span></a>`:``}
    </section>`}function we(){return e.regularGuests?.length?`<details class="panel management-card management-guests"><summary>Постоянные гости · ${I(e.regularGuests.length)}</summary>
      <ul class="management-guest-list">${e.regularGuests.map(({name:t,visits:n,lastDay:r,favorite:i})=>`
        <li><canvas class="floor-guest" width="20" height="20" data-regular-portrait="${p(t)}" aria-hidden="true"></canvas>
          <strong>${p(t)}</strong>${n>0?`<small>Визитов в журнале ${I(n)} · ${r===e.day?`сегодня`:Z.format(new Date(r))}</small>`:``}
          ${i?`<small>Любит «${p(s(i))}»</small>`:``}</li>`).join(``)}</ul></details>`:``}function Te(e){if(!e.mix||!e.serving)return``;let{mix:t,serving:n,coalRounds:r,tableOrderResults:i}=e;return`<section class="management-shift-service" aria-label="Миксы и подача">
      <h3>Миксы и подача</h3>
      ${W([`Попали в запрос`,`${I(t.exact)} из ${I(t.requested)}`,`good`],[`Заменили аромат`,I(t.substituted)],[`Подали базовый микс`,I(t.fallback-(t.mistakes??0))],...t.mistakes?[[`Ошибки аромата`,I(t.mistakes),`bad`]]:[],[`Средняя подача`,I(n.minutes)+` мин`],[`Дольше нормы`,I(n.late)],...n.coalLate?[[`Задержки замены угля`,I(n.coalLate),`bad`]]:[],[`Доплаты за миксы`,z(t.revenue+(t.assortment?.revenue??0))])}
      <p>${p(n.stove)} · ${p(n.coal)}</p>
      ${i?`<div data-table-order-results><h4>Заказы у столиков</h4>
        <p>Подали <strong>${I(i.served)}</strong> · Попросили любимый микс <strong>${I(i.favorites)}</strong></p>
        ${i.unserved?`<p>Ушли без заказа <strong>${I(i.unserved)}</strong></p>`:``}
        ${i.mistakes?`<p>Исправлено ошибок <strong>${I(i.remade)} из ${I(i.mistakes)}</strong></p>`:``}</div>`:``}
      ${r?`<div data-coal-rounds><h4>Замена угля за смену</h4>
        <p>При обходе <strong>${I(r.automatic)}</strong> · По вызову <strong>${I(r.called)}</strong> ·
        Не успели <strong>${I(r.missed)}</strong></p>
        ${r.missed?`<a class="management-back" href="#management/supply/station">Подобрать уголь на следующую смену ›</a>`:``}</div>`:``}
      ${t.signature?`<p data-signature-receipt><strong>Микс заведения · ${p(t.signature.name)}</strong><br>
        Подали ${I(t.signature.served)} из ${I(t.signature.ordered)} · доплаты ${L(t.signature.revenue)}.</p>`:``}
      ${Ee(e)}
      ${t.used.length?`<details class="management-investment"><summary>Что израсходовали с полки</summary>
        <ul class="management-stock-used">${t.used.map(({brand:e,name:t,portions:n})=>`<li><span>${p(e)} · ${p(t)}</span><strong>${I(n)} порц.</strong></li>`).join(``)}</ul></details>`:``}
    </section>`}function Ee(e,t=!1){if(!e.strengths)return``;let n=e.strengths.reduce((e,t)=>e+t.requested-t.matched,0);return`<div class="management-strength-orders">
      <table aria-label="Заказы по крепости">
        <thead><tr><th scope="col">Крепость</th><th scope="col">Заказ</th>
          <th scope="col">Подача</th><th scope="col">Точно</th></tr></thead>
        <tbody>${e.strengths.map(({id:e,name:t,requested:n,served:r,matched:i})=>`<tr data-strength="${p(e)}">
          <th scope="row">${p(t)}</th><td>${I(n)}</td><td>${I(r)}</td><td>${I(i)}</td></tr>`).join(``)}</tbody>
      </table>
      <p>${t?`Потребуется замена`:`Подали другую крепость`} · ${I(n)}</p>
    </div>`}function Ae(e){let t=e.forecastAtOpen;if(!t)return``;let n={guests:e.guests,liked:e.liked,minutes:e.serving.minutes,profit:e.profit},r=[[`guests`,`Гостей`,I],[`liked`,`Довольны`,I],[`minutes`,`Средняя подача`,e=>I(e)+` мин`],[`profit`,`Прибыль`,e=>e?z(e):L(0)]],i=[e.inspection?.status===`seized`?`Проверка изъяла партию`:``,...(e.inspections??[]).filter(({status:e})=>e===`corrected`).map(({title:e})=>e),...(e.staffing?.events??[]).map(({title:e})=>e),e.incident?.title,e.serviceMove?.id===`keep`?``:e.serviceMove?.label,e.complaint?.cost||e.complaint?.recovered?`Решение по жалобе гостя`:``].filter(Boolean);return`<details class="management-breakdown" data-evening-comparison>
      <summary>План и факт</summary><p>Прогноз до открытия → итог смены</p>
      <dl>${r.map(([e,r,i])=>`<div data-evening-field="${e}"><dt>${r}</dt>
        <dd>${p(i(t[e]))} <span aria-hidden="true">→</span> ${p(i(n[e]))}</dd></div>`).join(``)}</dl>
      ${i.length?`<ul>${[...new Set(i)].map(e=>`<li>${p(e)}</li>`).join(``)}</ul>`:``}
    </details>`}function je(t){let n=e.awards?.countedShifts?.find(({day:e})=>e===t.day),r=n?n.number===t.number?`Эта смена вошла в зачёт премий.`:n.number==null?`За этот день в зачёте премий уже есть смена.`:`За ${Z.format(new Date(n.day))} в зачёт пошла смена №${I(n.number)}.`:``,o=t.queueReturn,c=o?.members?.filter(e=>e.seated).map(e=>e.name).join(`, `),l=o?.members?.filter(e=>!e.seated).map(e=>e.name).join(`, `);return`<div class="management-report">
      <div class="management-report-summary" id="management-result" tabindex="-1">
        ${ae(t,{count:I,money:L})}
      ${a(t,{e:p,money:L})}
      ${v(t.standardResult,p)}
      ${h(t.missionCrates,p)}
        ${k(t.incident,p)}
        ${re(t.adaptedStaff,p)}
        ${Se(t)}
        ${f(t.floorDecisions,{e:p,detailed:!0,feedback:t.guestFeedback})}
        ${C(t.neon)}
        ${o?.members?`<p data-shift-queue-return>Из вчерашней очереди · сели ${I(o.seated)} из ${I(o.guests)}.
          ${c?p(c)+`.`:``}${l?` Без места · `+p(l)+`.`:``}</p>`:``}
        ${t.serviceMove?`<p>${p(t.serviceMove.result)}</p>`:``}
        ${t.menuOrderSales?`<p data-menu-order-sales>Кальяны принесли <strong>${L(t.menuOrderSales.actual)}</strong> при плане ${L(t.menuOrderSales.expected)}. Расходники учтены в затратах смены.</p>`:``}
        ${Ae(t)}
      </div>
      ${i(t,{count:I})}
      ${A(t.marketing,{e:p,count:I,money:L})}
      ${w(t.development,{e:p,money:L})}
      ${t.networkGoal?`<div class="fund-result" data-network-goal-receipt><strong>${p(t.networkGoal.name)}</strong>
        <p>${t.networkGoal.reward?`Цель сети выполнена. В кассу первого заведения поступило `+L(t.networkGoal.reward)+`.`:`Смена пошла в зачёт этого заведения. Дней с результатом · `+I(t.networkGoal.dates)+`.`}</p>
        <a class="management-back" href="#management/locations">К заведениям ›</a></div>`:``}
      ${t.networkGoalMiss?`<div class="fund-result" data-network-goal-miss><strong>${p(t.networkGoalMiss.name)} · вне зачёта</strong>
        <p>${t.networkGoalMiss.checks.map(({metric:e,actual:t,target:n})=>e===`guests`?`Гостей `+I(t)+` из `+I(n):e===`profit`?`Чистая прибыль `+L(t)+` при цели `+L(n):`Довольны `+I(t)+`% при цели `+I(n)+`%`).join(` · `)}.</p></div>`:``}
      ${r?`<p class="management-credited-shift" data-award-receipt>${p(r)}
        <a class="management-back" href="#management/awards">К премиям <span aria-hidden="true">›</span></a></p>`:``}
      ${y(e,{e:p,count:I,money:L})}
      ${ce(e,t,p)}
      <a class="button primary" href="#room/business">Вернуться в клуб</a>
      ${ge(t,e.hallPlan?.comparison,{e:p,count:I,money:L})}
      <details class="management-fold"><summary>Гости, заказы и расходы</summary>
      <div class="management-card">
      <p>${p(t.name)} · ${p(e.menu.find(({id:e})=>e===t.tariff)?.name??``)}</p>
      ${t.inspections?t.inspections.map(({id:e,title:t,status:n,detail:r,cost:i,href:a,actionLabel:o})=>`<aside class="management-story-note management-inspection" data-inspection="${p(n)}" data-agency="${p(e)}">
          <strong>${p(t)}</strong><p>${p(r)}</p>
          ${i?`<p>Расход · ${L(i)}</p>`:``}
          ${a?`<a class="management-back" href="${p(a)}">${p(o)} ›</a>`:``}</aside>`).join(``):t.inspection?`<aside class="management-story-note management-inspection" data-inspection="${p(t.inspection.status)}">
        <strong>Проверка Роспотребнадзора</strong>
        ${t.inspection.status===`seized`?`<p>Изъята вся партия · ${I(t.inspection.units)} ед. на ${L(t.inspection.loss)}. Для гостей купили запас с документами.</p>`:`<p>Документы в порядке. Партия осталась в клубе.</p>`}</aside>`:``}
      ${t.incident?`<aside class="management-story-note management-incident" data-incident="${p(t.incident.id)}">
        <strong>${p(t.incident.title)}</strong>
        ${t.incident.actor?`<p>Кальянный мастер · ${p(t.incident.actor)}</p>`:``}
        <p>${p(t.incident.detail)}</p>
        ${t.incident.cost?`<p>Расход · ${L(t.incident.cost)}</p>`:``}
        ${t.incident.brokenBowl?`<a class="management-back" href="#management/supply/bowls">К чашам ›</a>`:t.incident.id===`tipped`&&e.station.damage?`<a class="management-back" href="#management/interior">Починить столик ›</a>`:[`master-flask`,`guest-flask`].includes(t.incident.id)&&!e.station.spare.inStock?`<a class="management-back" href="#management/supply/station">Купить запасную колбу ›</a>`:t.incident.actor?`<a class="management-back" href="#management/team">Посмотреть график команды ›</a>`:``}
      </aside>`:``}
      ${t.staffing?.events?.length?`<section class="management-staff-report" aria-label="Что случилось в команде">
        <h3>Что случилось в команде</h3>
        ${t.staffing.events.map(({id:e,title:t,staff:n,detail:r,cost:i})=>`<aside class="management-story-note" data-staff-event="${p(e)}">
          <strong>${p(t)}</strong><p>${p(n)}</p><p>${p(r)}</p>
          ${i?`<p>Потери · ${L(i)}</p>`:``}</aside>`).join(``)}
        <a class="management-back" href="#management/team">График и сверка кассы ›</a>
      </section>`:``}
      ${t.complaint?`<aside class="management-story-note management-complaint-result" data-complaint-result="${p(t.complaint.cause)}">
        <strong>Разговор с гостем</strong>
        <p>${p(t.complaint.guest)} · ${p(t.complaint.title)}</p>
        <p>${t.complaint.manager?p(t.complaint.manager)+` · `:``}${p(t.complaint.response)}</p>
        ${W([`Изменили мнение`,I(t.complaint.recovered)+` из `+I(t.complaint.table)],[`Расход на решение`,L(t.complaint.cost)])}
      </aside>`:``}
      ${t.rhythm?`<aside class="management-story-note" data-rhythm-reward="${t.rhythm.amount?`won`:`lost`}">
        <strong>Ритм зала · ${t.rhythm.amount?z(t.rhythm.amount):`серия прервалась`}</strong>
        <p>${t.rhythm.amount?`${I(t.rhythm.level)} из 3. Бонус поступил в кассу отдельно от прибыли.`:t.rhythm.reason===`team`?`Гостю ответила команда. Бонус не начислен.`:t.rhythm.reason===`missed`?`Время на ответ истекло. Бонус не начислен.`:`Ты выбрал другой ответ. Бонус не начислен.`}</p>
      </aside>`:``}
      ${t.weeklyBonus?`<a class="management-story-note management-weekly-reward" href="#management/weekly">
        <strong>Задача недели выполнена · ${z(t.weeklyBonus.amount)}</strong><span>${p(t.weeklyBonus.title)}</span></a>`:``}
      ${t.tastingBonus?`<a class="management-story-note management-weekly-reward" href="#management/supply/flavors" data-tasting-bonus>
        <strong>${p(t.tastingBonus.title)} · ${z(t.tastingBonus.amount)}</strong><span>Поданы все ароматы подборки.</span></a>`:t.tastingFlavor?`<p data-tasting-receipt>В зачёте месяца · ${p(s(t.tastingFlavor))}.</p>`:``}
      ${t.premises?`<p>Помещение · ${p(t.premises.name)}</p>`:``}
      ${B(t.weather)}
      ${t.staffing?.members.length?`<p>В смене · ${p(t.staffing.members.join(`, `))}</p>`:``}
      ${t.crew?`<p data-crew-morale>Настроение команды <strong>${I(t.crew.morale)} из 100</strong>.
        ${t.crew.manager?`Управляющий в смене · ${p(t.crew.manager)}.`:``}</p>`:``}
      ${t.crew?.teamwork?.score==null?``:`<p data-shift-teamwork>Сыгранность в этой смене <strong>${I(t.crew.teamwork.score)} из 100</strong>.</p>`}
      ${t.crew?.teamwork?.trainedMentor?`<p data-shift-mentored>Наставник ускорил адаптацию новичков.</p>`:``}
      ${t.supplyOrder&&t.inspection?.status!==`seized`?`<p>Расходники · ${p(t.supplyOrder.supplier)} · из партии на ${I(t.supplyOrder.units)} гостей</p>`:``}
      ${t.secondRoomPlan?`<p>Второй зал · ${p(e.progression?.secondRoomPlan?.options.find(({id:e})=>e===t.secondRoomPlan)?.name??``)}</p>`:``}
      ${t.kitchen?`<aside class="management-story-note" data-kitchen-report><strong>${p(t.kitchen.name)}</strong>
        ${t.kitchen.menuId?`<p data-kitchen-report-menu="${p(t.kitchen.menuId)}">${p(t.kitchen.menu)}</p>`:``}
        <p>${t.kitchen.cook?`Повар ${p(t.kitchen.cook)}. Кухня выполнила ${I(t.kitchen.served)} из ${I(t.kitchen.ordered)} заказов. Выручка ${L(t.kitchen.revenue)}.`:`Кухня была закрыта. Повар в смену не вышел.`}</p>
        ${t.kitchen.assisted?`<p data-kitchen-assisted>Одно блюдо выдали после помощи на выдаче.</p>`:``}</aside>`:``}
      ${t.uniform?`<p data-uniform-report>${p(t.uniform.name)} в смене. Уход обошёлся в ${L(t.uniform.care)}.</p>`:``}
      ${W([`Гостей`,I(t.guests)],[`Понравилось`,I(t.liked),`good`],[`Не понравилось`,I(t.disliked),`bad`],[t.queueReturn?.members?`Постоянных`:`Вернулись`,I(t.regulars)],[`Новых постоянных`,I(t.newRegulars),`good`],[`Не хватило мест`,I(t.turnedAway)])}
      ${xe(t)}
      ${t.workbench?`<p data-workbench-receipt>${p(t.workbench.bowl.name)} · ${p(t.workbench.packing.name)}
        ${t.workbench.care.used?` · `+p(t.workbench.care.name)+` · 1 доза`:``}</p>`:``}
      ${Te(t)}
      ${t.booking?`<aside class="management-story-note management-reservation" aria-label="Итог бронирования">
        <strong>${t.booking.attended?`Гости по брони`:`Компания не поместилась`}</strong>
        <p>${p(t.booking.name)} · стол на ${I(t.booking.seats)} гостя</p>
        ${t.booking.flavor?`<p data-booking-flavor-result="${p(t.booking.flavor.status)}">
          Просили «${p(s(t.booking.flavor))}». ${Re[t.booking.flavor.status]}</p>`:``}</aside>`:``}
      ${t.groupBooking?`<aside class="management-story-note management-reservation" data-group-booking-result>
        <strong>${p(t.groupBooking.title)}</strong>
        <p>${t.groupBooking.organizer?p(t.groupBooking.organizer)+` · `:``}${I(t.groupBooking.seats)} гостей.
          ${t.groupBooking.seated?`Вся компания села.`:`Компания осталась без стола.`}</p>
        ${t.groupBooking.missing.map(e=>`<p>${p(e)}</p>`).join(``)}
        <p>Доплата ${L(t.groupBooking.fee)}. Подготовка ${L(t.groupBooking.preparation)}.</p>
      </aside>`:``}
      ${o&&!o.members?`<p data-shift-queue-return>Из вчерашней очереди вернулись ${I(o.guests)}.
        ${o.seated?`Для компании нашли стол.`:`Компания снова ушла из-за тесной посадки.`}</p>`:``}
      ${Ce(t)}
      ${e.reviews?.last?.number===t.number&&e.reviews.last.count?`<a class="management-back" href="#management/reviews">
        Оценки за этот вечер · ${V(e.reviews.last.average)} <span aria-hidden="true">›</span></a>`:``}
      ${t.guests>0&&t.guestFeedback?.notes.length&&t.premises?.id===e.premises?.current.id?`<a class="management-back" href="#room/business/table">В зал к гостям <span aria-hidden="true">›</span></a>`:``}
      ${t.training?`<aside class="management-story-note"><strong>Обучение завершено</strong>
        <p>${p(t.training.staffName)} · ${p(t.training.name)}</p></aside>`:``}
      ${Y(t)}
      </div></details>
    </div>`}function Me(){return e.lastShift?je(e.lastShift):`<div class="management-report"><p>Прими первых гостей, и здесь появятся итоги смены.</p>
          <a class="button primary" href="#room/business">Вернуться в клуб</a></div>`}function Ke(e,t,n){if(!t)return``;let r=n===`lastMonth`,i=r?30:7,a=e=>e?z(e):L(0),o=({from:e,through:t})=>`${Z.format(new Date(e))} – ${Z.format(new Date(t))}`,s=e=>e.previous?.shifts?`<small class="management-network-trend" data-period-change>К прошлым 30 дням ${a(e.profit-e.previous.profit)}</small>`:``;return`<details class="panel management-card management-network-summary" name="network-period" ${r?`data-network-month`:`data-network-week`}>
      <summary>${r?`Сравнить заведения за 30 дней`:`Итоги сети за 7 дней`}</summary>
      <p>${p(o(t))}</p>
      ${W([`Работало клубов`,I(t.venues)],[`Смены`,I(t.shifts)],[`Гостей`,I(t.guests)],[`Прибыль смен`,a(t.profit),t.profit>=0?`good`:`bad`])}
      ${r?`<p>${t.previous.shifts?`Прибыль смен за прошлые 30 дней (${p(o(t.previous))}) ${a(t.previous.profit)}.`:`За предыдущие 30 дней записей о сменах пока нет.`}</p>`:``}
      <table aria-label="Фактические результаты заведений за ${i} дней">
        <thead><tr><th scope="col">Заведение</th><th scope="col">Гостей</th><th scope="col">Прибыль</th></tr></thead>
        <tbody>${e.map(e=>{let{id:t,name:i,rent:o}=e,c=e[n];return`<tr data-network-result="${p(t)}">
            <th scope="row"><strong>${p(i)}</strong>
              <small>${c.shifts?I(c.shifts)+` смен · `+I(Math.round(100*c.liked/Math.max(1,c.guests)))+`% довольны`:`Пока без смен`}</small>
              ${r?`<small>Аренда сейчас ${L(o)} / смена</small>`:``}</th>
            <td>${I(c.guests)}</td>
            <td class="management-${c.profit>=0?`good`:`bad`}">${a(c.profit)}${s(c)}</td>
          </tr>`}).join(``)}</tbody>
      </table>
      ${r?`<p>В прибыли смен учтены расходы и начисленный игровой налог.</p>`:``}
    </details>`}function qe(t,n){let r={guest:`Гость ждёт управляющего`,service:`Идёт смена`,ready:`Прогноз на вечер`,complete:`Смена проведена`},i={guest:`Ответить гостю`,service:`Продолжить`,ready:`Подготовить`,complete:`Итоги`},a=Object.keys(r),o={guest:`guest`,service:`room`,ready:`room`,complete:`report`},s={guest:`#management/guest`,room:`#room/business`,report:`#management/report`};return`<section class="panel management-card management-network-today" aria-labelledby="network-today-title">
      <h2 id="network-today-title">Смены сегодня</h2>
      <ul>${t.toSorted((e,t)=>a.indexOf(e.today.status)-a.indexOf(t.today.status)).map(({id:t,name:a,today:c})=>{let{status:l,day:u,guests:d,profit:f,turnedAway:m}=c,h=u===e.day?``:` · `+Z.format(new Date(u)),g=f==null?``:` · `+(f?z(f):L(0)),_=l===`ready`&&m>0?` · без места `+I(m):``,v=i[l]+` · `+a;return`<li data-network-today="${p(t)}" data-status="${l}">
          <div><strong>${p(a)}</strong><small>${r[l]}${p(h)} · гостей ${I(d)}${p(g+_)}</small></div>
          ${t===n?`<a class="button secondary" href="${s[o[l]]}" aria-label="${p(v)}">${i[l]}</a>`:`<button type="button" class="button secondary" data-action="management-select-location" data-item="${p(t)}"
              data-location-destination="${o[l]}" aria-label="${p(v)}">${i[l]}</button>`}
        </li>`}).join(``)}</ul>
    </section>`}function Je(e){if(!e)return``;let t=e.options.find(t=>t.id===e.selectedId),n=ze.format(new Date(e.month+`-01T12:00:00Z`));return`<section class="panel management-card network-goal" data-network-goal="${p(e.selectedId??``)}">
      <span class="ad-context">Цель сети · ${p(n)}</span>
      <h2 id="network-goal-heading" tabindex="-1">${t?p(t.name):`Какую цель поставить сети?`}</h2>
      ${e.plannedAhead?`<p class="network-goal-start">${t?`Цель выбрана заранее.`:`Можно спланировать следующий месяц.`}
        Зачёт с ${p(new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`long`,timeZone:`UTC`}).format(new Date(e.startsOn)))}.</p>`:``}
      ${e.completed?`<p class="management-good">Выполнено · ${p(Z.format(new Date(e.awardedDay)))}. Первое заведение получило ${L(e.reward)}.</p>`:`<p>Нужны ${I(e.requiredDates)} разных дня с результатом в каждом из двух заведений.</p>`}
      ${t?`${e.completed?``:`<p>${p(t.description)} Премия · ${L(t.reward)}.</p>`}
        <ul class="network-goal-venues">${e.venues.map(t=>`<li><strong>${p(t.name)}</strong>
          <span>${I(Math.min(t.dates.length,e.requiredDates))} / ${I(e.requiredDates)} дней</span></li>`).join(``)}</ul>`:`<div class="network-goal-options">${e.options.map(t=>`<div><h3>${p(t.name)}</h3><p>${p(t.description)}</p>
          <button type="button" class="button secondary" data-action="management-network-goal" data-month="${p(e.month)}" data-item="${p(t.id)}" aria-label="Выбрать цель «${p(t.name)}»">Выбрать · ${L(t.reward)}</button></div>`).join(``)}</div>`}
      ${e.previous?`<small>Прошлая премия · ${p(e.previous.name)} · ${L(e.previous.reward)}</small>`:``}
    </section>`}function Ye(){let{activeId:t,activeName:r,clubs:i,lastWeek:a,lastMonth:o,offers:s}=e.locations,l=i.filter(({id:e})=>e!==t),u=e.cash?.operations?.[0],d=`<details class="panel management-card management-transfer" data-transfer-panel>
      <summary>Перевод между клубами</summary>
      ${u?.kind===`transfer`?`<p class="management-good" data-transfer-receipt tabindex="-1" role="status">
        ${p(Z.format(new Date(u.day)))} · ${p(u.title)} · <strong>${z(u.amount)}</strong></p>`:``}
      ${R?`<p>Закончи текущую смену, чтобы перевести деньги из этой кассы.</p>`:e.balance<1?`<p>В кассе текущего клуба нет денег для перевода.</p>`:`
          <p>Из кассы «${p(r)}» доступно ${L(e.balance)}.</p>
          <form data-location-transfer data-from="${p(t)}">
            <label for="transfer-to">Куда</label>
            <select id="transfer-to" name="to" required><option value="">Выбрать заведение</option>
              ${l.map(({id:e,name:t,district:n})=>`<option value="${p(e)}">${p(t)} · ${p(n)}</option>`).join(``)}
            </select>
            <label for="transfer-amount">Сумма в игровых рублях</label>
            <input id="transfer-amount" name="amount" type="number" inputmode="numeric" min="1" max="${e.balance}" step="1" required>
            <button type="submit" class="button primary">Перевести</button>
          </form>`}
      <a class="management-back management-cash-link" href="#management/cash">Операции текущей кассы <span aria-hidden="true">›</span></a>
    </details>`;return`<section class="management-list" aria-label="Мои заведения">
      ${Ne(e,{e:p,count:I,money:L,certificateTitle:_e,date:e=>Q.format(new Date(e)),picture:e=>n(e,{sizes:`80px`,lazy:!0})})}
      ${a?qe(i,t):``}
      ${Je(e.networkGoal)}
      ${Ke(i,a,`lastWeek`)}
      ${Ke(i,o,`lastMonth`)}
      ${l.length?d:``}
      ${i.map(({id:e,name:r,premises:i,style:a,district:o,balance:s,shifts:l,guests:u,profit:d,rating:f,waitingGuest:m,openShift:h,today:g})=>`<article class="panel management-card management-location"
        data-location="${p(e)}"${e===t?` data-current`:``}>
        <div class="management-location-cover">${n(a??c(i),{sizes:X,lazy:!0})}</div>
        <div class="management-title-row"><h3>${p(r)}</h3>${e===t?`<span class="management-good">Выбран</span>`:``}</div>
        <p>${p(o)}</p>
        ${!g&&m?`<p class="management-risk-text">Гость ждёт управляющего.</p>`:``}
        ${!g&&h?`<p class="management-risk-text">Идёт смена. В зале ждут решения.</p>`:``}
        ${W([`Касса`,L(s)],[`Оценка гостей`,V(f)],[`Смен`,I(l)],[`Последняя смена`,d==null?`—`:`${I(u)} гостей · ${z(d)}`])}
        ${e===t?`<a class="button secondary" href="#room/business">В зал</a>`:`<button type="button" class="button secondary" data-action="management-select-location" data-item="${p(e)}"
              aria-label="${p(`В зал · `+r)}">В зал</button>`}
      </article>`).join(``)}
      ${s.length?`<div class="management-section-heading"><h2>Открыть заведение</h2><p>Оплата из кассы «${p(r)}».</p></div>`:``}
      ${s.map(({id:e,name:t,district:r,description:i,style:a,specialty:o,deposit:s,capital:l,total:u,rent:d,baseSeats:f,day:m,available:h,reason:g,estimate:_})=>`<article class="panel management-card management-location-offer" data-location-offer="${p(e)}">
          <header class="management-lease-preview${o?` management-lease-preview--large`:``}">
            ${n(a??c(e),{sizes:o?X:`110px`,lazy:!!o})}
            <div><h3>${p(t)}</h3><p>${p(r.name)} · ${p(r.rhythm)}</p></div></header>
          <p>${p(i)}</p>
          ${o?`<p class="management-property-specialty">${p(o)}</p>`:`<p>${p(r.guests)}</p>`}
          ${W([`Мест в зале`,I(f)],[`Аренда за вечер`,L(d)],[`Залог`,L(s)],[`В кассу филиала`,L(l)],[`Всего на открытие`,L(u)])}
          ${_?`<p class="management-lease-estimate">Прогноз первой смены
            <span>${I(_.guests)} гостей · ${z(_.profit)} после расходов</span></p>
            <a class="management-back" href="#management/forecast/branch/${p(e)}">Прогноз на неделю ›</a>`:``}
          ${h?`<button type="button" class="button primary" data-action="management-open-location" data-item="${p(e)}"
            data-day="${p(m)}" data-total="${u}" aria-label="${p(`Открыть «`+t+`» за `+L(u))}">Открыть за ${L(u)}</button>`:`<p class="management-unavailable">${p(g)}</p>`}
        </article>`).join(``)}
    </section>`}function Xe(){let{sample:t,award:n,comments:r,windowDays:i}=e.reviews,a=(e,t)=>{let n=r.filter(t=>t.kind===e);return n.length?`<section class="panel management-card" aria-label="${t}"><h2>${t}</h2><ul class="management-map-comments">
        ${n.map(({name:e,rating:t,day:n,text:r})=>`<li><div class="management-title-row"><strong>${p(e)}</strong>
          <span><b aria-label="${t} из 5">${t} ★</b> · <time datetime="${p(n)}">${p(Z.format(new Date(n)))}</time></span></div>
          <p><q>${p(r)}</q></p></li>`).join(``)}
      </ul></section>`:``};return`<div class="management-list management-reviews">
      <section class="panel management-card management-reviews-overview" aria-labelledby="management-map-ratings">
        <div class="management-title-row"><h2 id="management-map-ratings">Яндекс Карты в игре</h2><span>${p(e.locations.activeName)}</span></div>
        <p>Оценки гостей за последние ${I(i)} дней.</p>
        ${W([`Средняя оценка`,V(t.average)],[`Оценили`,I(t.count)])}
        ${t.count?`<ol class="management-rating-breakdown" aria-label="Распределение оценок">
          ${t.counts.toReversed().map((e,n)=>`<li><span>${5-n} ★</span>
            <meter value="${e}" max="${t.count}" aria-label="${5-n} из 5 · ${I(e)}"></meter><strong>${I(e)}</strong></li>`).join(``)}
        </ol>`:`<p>Первые оценки появятся после смены с гостями.</p>`}
        <aside class="management-story-note management-map-award"${n.day?` data-earned`:``}>
          <strong>${p(n.title)} · игровая награда</strong>
      ${n.day?`<p>Получена ${p(Z.format(new Date(n.day)))}. Табличка на полке в зале.</p>`:`<p>Собери ${I(n.minReviews)} оценок за ${I(n.minDays)} разных дня с рейтингом ${I(n.target)} и выше.</p>
              <small>Дней с оценками ${I(t.days)} из ${I(n.minDays)}</small>`}
        </aside>
      </section>
      ${a(`liked`,`Понравилось`)}${a(`disliked`,`Не понравилось`)}
    </div>`}function Ze(){let{operations:t,openingBalance:n,shiftsNet:r,invested:i,bonuses:a,transfersNet:o}=e.cash,s=e=>e?z(e):L(0),c=e=>e>0?`good`:e<0?`bad`:`unavailable`;return`<section class="panel management-card management-cash" aria-labelledby="management-cash-title">
      <div class="management-title-row"><h2 id="management-cash-title">Касса клуба</h2>
        <a class="management-back management-cash-link" href="#management/calendar">Календарь смен <span aria-hidden="true">›</span></a></div>
      ${t.length?`<p>Последние операции · ${I(t.length)}</p>`:`<p>Здесь появятся результаты смен и покупки клуба.</p>`}
      ${W([`Сейчас в кассе`,L(e.balance)],[`Остаток до операций`,L(n)],[`Результат смен`,s(r),c(r)],[`Вложения в клуб`,L(i)],...a?[[`Бонусы и премии`,z(a),`good`]]:[],...e.cash.fundsNet?[[`Переводы по фонду`,s(e.cash.fundsNet),c(e.cash.fundsNet)]]:[],...e.cash.marketNet?[[`Сделки с заведениями`,s(e.cash.marketNet),c(e.cash.marketNet)]]:[],...o===void 0?[]:[[`Переводы между клубами`,s(o),c(o)]])}
      ${e.development?`<a class="management-back" href="#management/development">Фонд развития ›</a>`:``}
      ${t.length?`<ol class="management-cash-entries">${t.map(({day:e,title:t,amount:n,balance:r,kind:i})=>`<li data-cash-kind="${p(i)}">
          <div><strong>${p(t)}</strong><time datetime="${p(e)}">${p(Z.format(new Date(e)))}</time></div>
          <div><b class="management-${c(n)}">${s(n)}</b><small>Остаток ${L(r)}</small></div>
        </li>`).join(``)}</ol>`:``}
      ${e.liveClock||e.complaint||e.service?``:`<div data-rewarded-placement hidden></div>`}
    </section>`}function Qe(){let{start:t,end:n,available:r,daysNeeded:i,dates:a,selected:o,completed:s,offers:c}=e.weeklyGoal,l=c.find(({id:e})=>e===o),u=e=>Z.format(new Date(e)),d=a.includes(e.day),f=s?`Премия в кассе`:d?`Сегодняшний вечер уже засчитан`:l?.fits?`Текущий план подходит`:l?`Текущий план пока не подходит`:``,m=l&&(a.length||!r)?[l]:r?c:[];return`<section class="panel management-card management-weekly" aria-labelledby="management-weekly-title">
      <div class="management-title-row"><h2 id="management-weekly-title" tabindex="-1">Задача недели</h2>
        <span>${p(u(t))} — ${p(u(n))} · МСК</span></div>
      ${l?`<div class="management-weekly-progress">
        ${W([`Дней в зачёте`,`${I(a.length)} из ${I(i)}`],[`Премия`,L(l.reward),s?`good`:``])}
        <progress max="${i}" value="${a.length}" aria-label="Вечера в зачёте"></progress>
        <strong class="${f&&(s||d||l.fits)?`management-good`:`management-unavailable`}">${p(f)}</strong>
        ${a.length?`<ul class="management-weekly-dates" aria-label="Дни в зачёте">${a.map(e=>`<li><time datetime="${p(e)}">${p(u(e))}</time></li>`).join(``)}</ul>`:``}</div>`:``}
      ${!l&&!r?`<p>На этой неделе осталось меньше трёх дней. Новые задачи откроются в понедельник.</p>`:s?``:`<p>Проведи три подходящих вечера в разные дни. За неделю можно получить одну премию.</p>`}
      <div class="management-weekly-offers">${m.map(({id:e,title:n,requirement:i,reward:a,fits:s})=>`<article${e===o?` data-selected`:``}>
        <div class="management-title-row"><h3>${p(n)}</h3><strong>${z(a)}</strong></div>
        <p>${p(i)}</p>
        ${e===o?``:`<p class="management-${s?`good`:`unavailable`}">${s?`Текущий план подходит`:`Нужно изменить план вечера`}</p>
          ${r?`<button type="button" class="button secondary" data-action="management-weekly-goal" data-item="${p(e)}"
            data-week="${p(t)}" aria-label="${p(`Выбрать задачу «`+n+`»`)}">${l?`Сменить задачу`:`Выбрать задачу`}</button>`:``}`}
      </article>`).join(``)}</div>
      <a class="button ${l&&!s?`primary`:`secondary`}" href="#management">К вечеру</a>
    </section>`}function $e(){if(!ee)return`<section class="panel management-card"><h2>Календарь недоступен</h2>
      <a class="button secondary" href="#management/calendar">К текущему месяцу</a></section>`;let{day:t,month:n,firstWeekday:r,dayCount:i,previousMonth:a,nextMonth:o,trackedDays:s,windowDays:c,days:l}=ee,u=new Map(l.map(e=>[e.day,e])),d=u.get(`${n}-${ne}`)??l.at(-1),f=(e,t=``)=>`#management/calendar/`+e+(t?`/`+t:``),m=Array.from({length:i},(e,r)=>{let i=String(r+1).padStart(2,`0`),a=`${n}-${i}`,o=u.get(a),s=a===t?` data-today`:``;if(!o)return`<span class="management-calendar-cell"${s}>${r+1}</span>`;let c=a===d?.day?` aria-current="true"`:``,l=o.profit>=0?`gain`:`loss`;return`<a class="management-calendar-cell" href="${f(n,i)}"${s}${c} data-calendar-result="${l}"
        aria-label="${p(Q.format(new Date(a))+`, смен `+I(o.shifts))}">${r+1}</a>`}).join(``),h=l.reduce((e,t)=>e+t.profit,0),g=h?z(h):L(0);return`<div class="management-calendar-layout">
      <section class="panel management-card" aria-labelledby="management-calendar-title">
        <h2 id="management-calendar-title">Календарь смен</h2>
        ${W([`Дней со сменами за год`,`${I(s)} / ${I(c)}`],[`Прибыль по сменам месяца`,g,h<0?`bad`:`good`])}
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
          ${e.premises.current.id===`garage`?``:`<a class="management-back" href="#management/forecast">Спрос на неделю ›</a>`}</div>
      </section>
      ${d?`<section class="panel management-card" aria-labelledby="management-calendar-report">
        <h2 id="management-calendar-report" tabindex="-1">${p(Q.format(new Date(d.day)))}</h2>
        ${W([`Смен`,I(d.shifts)],[`Гостей`,I(d.guests)],[`Понравилось`,I(d.liked)],[`Не понравилось`,I(d.guests-d.liked)],[`Визитов постоянников`,I(d.regulars)],[`Прибыль`,d.profit?z(d.profit):L(0),d.profit<0?`bad`:`good`])}
        ${ne?`<a class="button secondary" href="${f(n)}">К месяцу</a>`:``}
      </section>`:``}
    </div>`}function et(t){if(R)return``;let n=e.jobs.roles.map(t=>({...t,members:e.staff.filter(({hired:e,roleId:n})=>e&&n===t.id)})).filter(({members:e})=>e.length);return n.length?`<details class="management-transfer" data-staff-plan-panel><summary>Назначить команду на этот вечер</summary>
      <form data-staff-plan data-date="${p(t.day)}">
        ${n.map(({id:e,name:n,members:r})=>`<label for="staff-plan-${e}">${p(n)}</label>
          <select name="${e}" id="staff-plan-${e}">
            <option value="">Обычный состав</option>
            <option value="off"${t.staffPlan?.[e]===null?` selected`:``}>Выходной</option>
            ${r.map(n=>`<option value="${p(n.id)}"${t.staffPlan?.[e]===n.id?` selected`:``}>
              ${p(n.name)} · ${L(n.wage)}</option>`).join(``)}
          </select>`).join(``)}
        <button class="button secondary" type="submit">Сохранить состав</button>
      </form>
    </details>`:``}function tt(t){return!e.priceBoard.length||R?``:`<details class="management-transfer" data-price-plan-panel>
      <summary>Цены на этот вечер${t.pricePlan?` · есть план`:``}</summary>
      <form data-price-plan data-date="${p(t.day)}">
        ${e.priceBoard.map(({id:e,name:n,current:r,options:i})=>`<label>${p(n)}
          <select name="${p(e)}"><option value="">Обычная цена · ${L(r)}</option>
            ${i.map(({price:n})=>`<option value="${n}"${t.pricePlan?.[e]===n?` selected`:``}>${L(n)}</option>`).join(``)}
          </select></label>`).join(``)}
        <button type="submit" class="button secondary">Сохранить цены на вечер</button>
      </form>
    </details>`}function nt(e,t){let n=e.kitchenMenu;if(!n||R)return``;let r=n.options.find(({id:e})=>e===n.selected);return`<details class="management-transfer" data-kitchen-plan-panel>
      <summary>Кухня · ${p(r.name)}</summary>
      ${r.estimate?`<p>Заказы кухни и прибыль клуба с меню «${p(t.name)}».</p>
        <table aria-label="Сравнение меню кухни" data-forecast-kitchen>
          <thead><tr><th scope="col">Блюда</th><th scope="col">Заказы</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${n.options.map(({id:e,name:t,estimate:r})=>`<tr data-forecast-kitchen-menu="${p(e)}"${e===n.selected?` data-selected`:``}>
            <th scope="row">${p(t)}</th><td>${I(r.served)} из ${I(r.ordered)}</td>
            <td class="management-${r.profit>=0?`good`:`bad`}">${z(r.profit)}</td></tr>`).join(``)}</tbody>
        </table>`:`<p>На этот вечер повара нет в графике.</p>`}
      <form data-kitchen-plan data-date="${p(e.day)}">
        <label for="kitchen-plan-choice">Блюда на этот вечер</label>
        <select name="menu" id="kitchen-plan-choice">
          <option value="">Меню кухни по умолчанию</option>
          ${n.options.map(({id:e,name:t})=>`<option value="${p(e)}"${n.plan===e?` selected`:``}>${p(t)}</option>`).join(``)}
        </select>
        <button class="button secondary" type="submit">Сохранить меню кухни</button>
      </form>
    </details>`}function rt({mixes:t},n){if(!t?.requested)return``;let r=new Map(e.flavors.brands.flatMap(({flavors:e})=>e).map(e=>[e.id,e])),i=t.requests.map(t=>{let{id:i,flavor:a,strengthName:o,count:c,exact:l}=t,u=r.get(a),d=!u&&a?.startsWith(`mix-`)&&e.flavors.totalFlavors<e.flavors.capacity,f=i===`season`?`#management/supply/flavors`:u?.available||d?`#management/supply/order/`+encodeURIComponent(a):null,m=f?`<a class="management-back" href="${p(f)}">${i===`season`?`Открыть полку`:`К позиции в заказе`} ›</a>`:``;return`<li data-forecast-mix="${p(i)}">
        <div><strong>${p(s({...u??{},...t}))}</strong>
          <small>${p(o)} · Точных ${I(l)} из ${I(c)}</small></div>
        ${!n&&l<c?m:``}
      </li>`}).join(``);return`<details class="management-fold" data-forecast-flavors>
      <summary>Ароматы на этот вечер · ${I(t.exact)} из ${I(t.requested)}</summary>
      <div class="management-card"><p>Попадания в запросы по текущим запасам.</p><ul class="management-forecast-mixes">${i}</ul></div>
    </details>`}function it(){if(!N)return`<section class="panel management-card"><h2>Прогноз недоступен</h2></section>`;let{day:t,place:n,days:r,preview:i}=N,a=r.find(e=>e.day===ie)??r[0],o=a.menus.find(({id:e})=>e===a.tariff),s=e=>e?z(e):L(0),c=e=>`#management/forecast/`+(i?`branch/`+i.id+`/`:``)+e,l=e=>e>=0?`good`:`bad`;return`<div class="management-list management-week-forecast">
      <section class="panel management-card" aria-labelledby="week-venue">
        <h2 id="week-venue">${p(n.name)}</h2>
        <p>${p(n.district)} · ${p(n.rhythm)}</p>
        ${i?`<p data-branch-preview="${p(i.id)}">Открытие ${L(i.total)} · аренда за смену ${L(i.rent)}.</p>
          <p>Прогноз с начальными запасами, ценами и командой филиала.</p>
          <div class="management-transfer"><label for="branch-preview-picker">Сравнить другое помещение</label>
          <select id="branch-preview-picker" data-branch-preview-picker>${e.locations.offers.map(({id:e,name:t})=>`<option value="${p(e)}"${e===i.id?` selected`:``}>${p(t)}</option>`).join(``)}</select></div>`:`<p>Расчёт использует текущие запасы и цены. Для каждого вечера учтены выбранные меню и команда.</p>`}
        <table aria-label="Прогноз по дням">
          <thead><tr><th scope="col">Вечер</th><th scope="col">Гостей</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${r.map(e=>{let n=e.menus.find(({id:t})=>t===e.tariff),r=e.kitchenMenu?.options.find(({id:t})=>t===e.kitchenMenu.plan);return`<tr data-forecast-day="${p(e.day)}"${e.day===a.day?` data-selected`:``}>
              <th scope="row"><a href="${c(e.day)}"${e.day===a.day?` aria-current="date"`:``}>
                <span><time datetime="${p(e.day)}">${e.day===t?`Сегодня`:p(Be.format(new Date(e.day)))}</time>
                ${e.weather||e.plan?`<small class="management-week-menu">${e.weather?`<span data-forecast-weather="${p(e.weather.id)}">${p(e.weather.label)}</span>`:``}${e.weather&&e.plan?` · `:``}
                  ${e.plan?`<span data-planned-menu>${p(n.name)}</span>`:``}</small>`:``}
                ${r?`<small class="management-week-menu" data-planned-kitchen>${p(r.name)}</small>`:``}
                ${e.groupBooking?`<small class="management-week-menu">Бронь на ${I(e.groupBooking.seats)}</small>`:``}</span></a></th>
              <td>${I(n.guests)}</td><td class="management-${l(n.profit)}">${s(n.profit)}</td></tr>`}).join(``)}</tbody>
        </table>
      </section>
      <section class="panel management-card" data-forecast-selected="${p(a.day)}" aria-labelledby="management-plan-day">
        <h2 id="management-plan-day" tabindex="-1">${p(Q.format(new Date(a.day)))}</h2>
        ${B(a.weather)}
        ${!i&&e.returningFromQueue?.day===a.day?`<p data-planned-queue-return>${e.returningFromQueue.members?`Резерв из очереди · `+p(e.returningFromQueue.members.map(e=>e.name).join(`, `)):`Из вчерашней очереди придут `+I(e.returningFromQueue.guests)+` гостя`}.</p>`:``}
        ${a.groupBooking?`<p data-planned-group><strong>${p(a.groupBooking.title)}</strong> · ${I(a.groupBooking.seats)} гостей по брони.
          ${a.groupBooking.missing.length?p(a.groupBooking.missing[0]):`Условия по прогнозу выполнены.`}</p>`:``}
        ${W([`Хотят прийти`,I(o.demand)],[`Мест в зале`,I(o.capacity)],[`Не хватит мест`,I(o.turnedAway)],[`Средняя подача`,I(o.minutes)+` мин`])}
        ${!i&&a.day===e.day&&e.marketing?`<a class="management-back" href="#management/marketing">Реклама и отзывы ›</a>`:``}
        ${rt(a,i)}
        ${a.team.length||a.staffPlan?`<p data-planned-staff>${a.team.length?p(a.team.join(`, `)):`Ведёшь смену сам`}
          · Оплата команды ${L(o.wages)}</p>`:``}
        <table aria-label="Сравнение меню" data-forecast-menus>
          <thead><tr><th scope="col">Меню</th><th scope="col">Довольны</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${a.menus.map(({id:e,name:t,guests:n,liked:r,profit:i})=>{let o=e===`mixed`?`${L(a.prices.economy)} / ${L(a.prices.premium)}`:L(a.prices[e]);return`<tr data-forecast-menu="${e}"${e===a.tariff?` data-selected`:``}>
              <th scope="row">${p(t)}<small class="management-week-menu">${p(o)}</small></th><td>${I(r)} из ${I(n)}</td>
              <td class="management-${l(i)}">${s(i)}</td></tr>`}).join(``)}</tbody>
        </table>
        ${i||R?``:`<div class="management-transfer">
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
        ${!i&&e.priceBoard.length?`<a class="button secondary" href="#management/prices">К ценам меню</a>`:``}
      </section>
    </div>`}function at(t){let r=e.premises.current;return`<article class="panel management-card management-complaint" data-complaint="${p(t.cause)}" aria-labelledby="management-complaint-title">
      <div class="management-complaint-cover">${n(c(r.id),{sizes:`560px`})}</div>
      <h2 id="management-complaint-title" tabindex="-1">${p(t.title)}</h2>
      <div class="management-complaint-voice">
        <blockquote><p>${p(t.voice)}</p><footer>${p(t.guest)}</footer></blockquote>
      </div>
      ${t.manager?`<p>Управляющий в смене · <strong>${p(t.manager)}</strong></p>`:`<p>Ты подходишь к столику как управляющий.</p>`}
      <p>Выбери ответ, чтобы завершить смену.</p>
      <div class="management-complaint-choices" role="group" aria-label="Решение управляющего">
        ${t.choices.map(({id:e,label:n,cost:r,recovered:i,available:a,delegatedLabel:o})=>`<button type="button" class="management-menu-option management-complaint-choice" data-action="management-complaint"
            data-case-id="${p(t.id)}" data-choice="${p(e)}"${a?``:` aria-disabled="true"`}>
            <span><strong>${p(n)}</strong><b>${r?L(r):`Без расходов`}</b></span>
            ${o?`<small>${p(o)}</small>`:``}
            <small>${a?`Изменят мнение `+I(i)+` из `+I(t.table)+`.`:`Не хватает денег в кассе.`}</small>
          </button>`).join(``)}
      </div>
    </article>`}function ot(){let t=e.groupBooking;if(!t)return``;let{id:n,accepted:r,day:i,organizer:a,title:o,text:s,requirement:c,fee:l,preparation:u,estimate:d,repeat:f}=t,m=Z.format(new Date(i));return`<details class="management-fold" data-group-booking="${r?`confirmed`:`offer`}"${f&&!r?` open`:``}>
      <summary>${f?`Повторная бронь`:`Групповая бронь`} · ${p(m)}</summary>
      <div class="management-card">
        <h3>${p(o)}</h3><p><q>${p(s)}</q> · ${p(a)}</p>
        <p>${p(c)}</p>
        ${W([`За выполнение`,L(l)],[`Подготовка`,L(u)],[`Прибыль смены по прогнозу`,z(d.profit),d.profit>=0?`good`:`bad`])}
        ${d.missing.length?`<ul class="management-group-warnings">${d.missing.map(e=>`<li>${p(e)}</li>`).join(``)}</ul>`:`<p class="management-good">Прогноз соответствует условиям.</p>`}
        <button type="button" class="button ${r?`secondary`:`primary`}" data-action="management-group-booking"
          data-item="${p(n)}" data-enabled="${!r}">${r?`Отменить бронь`:`Принять групповую бронь`}</button>
        ${r?` <a class="management-back" href="#management/forecast/${p(i)}">План на этот вечер ›</a>`:``}
      </div>
    </details>`}function st(){if(e.complaint)return at(e.complaint);if(e.liveClock||e.service)return`<div class="management-dashboard">
      <p>В зале идёт смена. Вернись к гостям, чтобы закончить её.</p>
      <a class="button primary" href="#room/business">Продолжить смену</a>
    </div>`;let t=e.forecast,n=e.awards,r=e.supplies?.offers.find(({id:t})=>t===e.supplies.selection),i=t.profit===0?`По прогнозу выручка покроет расходы.`:`${t.profit>0?`Ожидаемая прибыль`:`Возможный убыток`} ${L(Math.abs(t.profit))}.`;return`<div class="management-dashboard">
      <section class="management-forecast" aria-labelledby="management-forecast">
        <h2 id="management-forecast">Если открыть клуб сейчас</h2>
        <p>Гостей ожидается <strong>${I(t.guests)}</strong>. ${p(i)}</p>
        ${e.openingBudget?te(e,{e:p,count:I,money:L}):`<button type="button" class="button primary management-start" data-action="management-shift" data-quick="true" data-day="${p(e.day)}">Открыть двери · ${u(e.shiftSeconds??e.shiftMinutes*60)}</button>`}
        ${e.marketing?`<a class="management-back" href="#management/marketing">Выбрать рекламу ›</a>`:``}
        ${e.premises.current.id===`garage`?``:`<a class="management-back" href="#management/forecast">Спрос на неделю ›</a>`}
      </section>
      <div class="management-shift-options">
      ${ot()}
      <details class="management-fold" data-shift-settings="menu">
        <summary id="management-menu">Изменить цены</summary>
        <div class="management-menus" role="group" aria-labelledby="management-menu">
          <p class="body-copy">Посмотри, как цена повлияет на число гостей и прибыль.</p>
          ${e.menuPlan?`<p class="management-plan-effect" data-current-menu-plan>Меню запланировано на сегодня.
            <a href="#management/forecast/${p(e.day)}">План недели ›</a></p>`:``}
          ${e.menu.map(t=>`<button type="button" class="management-menu-option" data-action="management-menu"
            data-item="${p(t.id)}" aria-pressed="${e.tariff===t.id}" aria-disabled="${e.tariff===t.id}">
            <span><strong>${p(t.name)}</strong><b>${t.prices?t.prices.map(({price:e})=>L(e)).join(` · `):L(t.price)}</b></span>
            <small>${p(t.description)}</small>
            ${t.estimate?`<span class="management-menu-estimate">
              <small>Гости ${I(t.estimate.guests)}</small><small>Довольны ${I(t.estimate.liked)}</small>
              <small class="management-${t.estimate.profit>=0?`good`:`bad`}">${z(t.estimate.profit)}</small>
              ${t.estimate.turnedAway>0?`<small>Без места ${I(t.estimate.turnedAway)}</small>`:``}
              ${t.awardScore==null?``:`<small class="management-menu-award">Премии ${I(t.awardScore)} / 100</small>`}</span>`:``}
          </button>`).join(``)}
          ${e.priceBoard?.length?`<a class="management-back management-cash-link" href="#management/prices">Установить свои цены <span aria-hidden="true">›</span></a>`:``}
        </div>
      </details>
      <details class="management-fold" data-shift-settings="forecast"><summary>${e.booking?`Проверить бронь и прогноз`:`Проверить прогноз`}</summary>
        <div class="management-card">
          ${H(t.name)}
          <p>${p(t.description)}</p><p>${p(e.premises.current.district.rhythm)}</p>
          ${B(t.weather)}
          ${W([`Мест`,I(t.capacity)],[`Одобрят`,`${I(t.liked)} из ${I(t.guests)}`,`good`],[`Не хватит мест`,I(t.turnedAway)])}
          ${g(e.booking,{e:p,count:I,capacity:t.capacity},!0)}
          <div class="management-service-links">
            <a href="#management/supply/flavors"><small>Точные миксы</small><strong>${I(t.mix.exact)} из ${I(t.mix.requested)}</strong></a>
            <a href="#management/supply/station"><small>Подача</small><strong>${I(t.serving.minutes)} мин</strong></a>
          </div>
          ${xe(t)}
          <details class="management-investment"><summary>Заказы по крепости</summary>
            <div class="management-investment-body">${Ee(t,!0)}
            <a class="management-back" href="#management/supply/order">Пополнить запас ›</a></div></details>
          ${e.weeklyGoal?`<a class="management-back" href="#management/weekly">Задача недели
            ${e.weeklyGoal.selected?` · `+I(e.weeklyGoal.dates.length)+` из `+I(e.weeklyGoal.daysNeeded):``}
            <span aria-hidden="true">›</span></a>`:``}
          ${n?.nextShift?`<a class="management-back" href="#management/awards">
            Зачётный вечер · прогноз ${I(n.nextShift.score)} из 100 <span aria-hidden="true">›</span></a>`:``}
          ${n?.countedToday?`<a class="management-back" href="#management/awards">Сегодняшний результат в зачёте <span aria-hidden="true">›</span></a>`:``}
          ${t.supplyOrder?`<a class="management-back" href="#management/supply/stock">
            Расходники · ${p(t.supplyOrder.supplier)} <span aria-hidden="true">›</span></a>`:``}
          ${r?.documents===!1?`<p class="management-risk-text">При изъятии партии прогноз прибыли ${z(r.estimate.inspectedProfit)}.</p>`:``}
          ${(t.inspections??[]).map(e=>`<p data-planned-inspection>Плановый визит · ${p(e.title)}.
            ${e.cost?`В прогнозе учтено ${L(e.cost)}. <a class="management-back" href="${p(e.href)}">${p(e.actionLabel)} ›</a>`:`Зал готов.`}</p>`).join(``)}
          ${Y(t)}
        </div>
      </details>
      ${e.shifts?`<details class="management-fold" data-shift-settings="history"><summary>Что было в прошлые смены</summary>
        <div class="management-card">
          ${e.lastShift?`<a class="management-back management-cash-link" href="#management/report">Итоги последней смены</a>`:``}
          ${we()}
          ${e.journal.length>1?`<details class="panel management-card management-journal"><summary>Журнал вечеров</summary><ol>
            ${e.journal.slice(1).map(e=>`<li><div><strong>№${I(e.number)} · ${p(e.name)}</strong>
              <small>${I(e.guests)} гостей · ${I(e.liked)} довольны</small></div><b>${z(e.profit)}</b></li>`).join(``)}
          </ol></details>`:``}
          <a class="management-back management-cash-link" href="#management/calendar">Календарь смен</a>
        </div></details>`:``}
      </div>
    </div>`}function ct(){let t=e.priceBoard??[];if(!t.length)return`<article class="panel management-card">
      <p>Свои цены можно установить после первой аренды.</p>
      <a class="button primary" href="#room/business">Вернуться в гараж</a>
    </article>`;let n=t.find(({id:t})=>t===(pe??e.tariff))??t[0],r=R;return`<section class="management-price-board" aria-label="Цены за кальян">
      <nav class="management-award-tabs management-price-tabs" aria-label="Тарифы">
        ${t.map(({id:e,name:t})=>`<a href="#management/prices/${e}"${e===n.id?` aria-current="page"`:``}>${p(t)}</a>`).join(``)}
      </nav>
      <article class="panel management-card" data-price-board="${p(n.id)}">
        <h2>Цена за кальян</h2>
        <p>Сравнение обычных цен для меню «${p(n.menu)}».</p>
        ${n.planned==null?``:`<p data-active-planned-price>На сегодня в плане ${L(n.planned)}.
          <a href="#management/forecast/${p(e.day)}">Изменить цену вечера ›</a></p>`}
        ${r?`<p class="management-risk-text">Цены можно выбрать после закрытия смены.</p>`:``}
        <div class="management-menus" role="group" aria-label="Доступные цены">
          ${n.options.map(({price:e,estimate:{guests:t,demand:i,liked:a,profit:o}})=>{let s=e===n.current;return`<button type="button" class="management-menu-option management-price-option" data-action="management-menu-price"
              data-item="${p(n.id)}" data-total="${e}" aria-pressed="${s}" aria-disabled="${r||s}">
              <span><strong>${L(e)}</strong>${s?`<small>Обычная цена</small>`:``}</span>
              <span class="management-menu-estimate"><small>Довольны ${I(a)} из ${I(t)}</small>
                ${i>t?`<small>Без места ${I(i-t)}</small>`:``}
                <small class="management-${o<0?`bad`:`good`}" data-price-profit>Прибыль ${z(o)}</small></span>
            </button>`}).join(``)}
        </div>
      </article>
    </section>`}function lt(t,n){let r=e.equipmentTransfers?.recipients[t.id];if(!r?.length)return``;let i=r.filter(({reason:e})=>!e);return`<details class="management-transfer" data-equipment-move="${p(t.id)}">
      <summary>Перевезти в другой зал</summary>
      ${i.length?`<form data-equipment-transfer data-from="${p(e.locations.activeId)}" data-kind="${n}" data-item="${p(t.id)}">
        <label>Куда
          <select name="to" required><option value="">Выбрать заведение</option>
            ${i.map(({id:e,name:t})=>`<option value="${p(e)}">${p(t)}</option>`).join(``)}
          </select>
        </label>
        <button type="submit" class="button secondary">Перевезти</button>
      </form>`:r.every(({reason:e})=>e===r[0].reason)?`<p>${p(r[0].reason)}</p>`:`<ul>${r.map(({name:e,reason:t})=>`<li>${p(e)} · ${p(t)}</li>`).join(``)}</ul>`}
    </details>`}function ut(t){let n=e.equipmentTransfers?.last;if(n?.kind!==t)return``;let r=n.direction===`out`;return`<aside class="panel management-card management-transfer" data-equipment-transfer-receipt tabindex="-1">
      <strong>${r?`Инвентарь отправлен`:`Инвентарь получен`}</strong>
      <p>${p(n.name)} · ${r?`в`:`из`} «${p(n.club)}»</p>
      ${r?`<button type="button" class="button secondary" data-action="management-select-location" data-item="${p(n.location)}"
        data-location-destination="room">Перейти в этот зал</button>`:`<a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>`}
    </aside>`}function dt(){let t=e.roomDecor?.some(({slot:e,id:t})=>e===`table`&&t===`hookah-starter`),n=(e,t)=>`<button type="button" class="button secondary" data-action="decor-place"
      data-slot="table" data-item="${p(e)}" aria-label="${p(`Поставить «`+t+`» на столик`)}">Поставить на столик</button>`,r=(t,n)=>`<li${t.id===n.bestOffer?` data-best-price`:``}><div><strong>${p(t.supplier)}</strong>
      ${t.id===n.bestOffer?`<small class="management-good">Самая низкая цена с учётом доставки</small>`:``}
      <p>${L(t.price)} за модель · ${p(t.deliveryLabel)}${t.delivery?` ${L(t.delivery)}`:``}</p>
      <small>Гарантия ${I(t.warrantyMonths)} мес. · На складе ${I(t.stock)}</small></div>
      ${t.available?`<button type="button" class="button secondary" data-action="management-buy" data-item="${p(t.id)}"
        data-day="${p(e.day)}" data-total="${t.total}" aria-label="Купить ${p(n.name)} у поставщика ${p(t.supplier)} за ${L(t.total)}">Купить за ${L(t.total)}</button>`:`<div class="management-offer-total"><strong>Итого ${L(t.total)}</strong>
          <small>${t.total>e.balance?`Не хватает `+L(t.total-e.balance):p(t.reason)}</small></div>`}</li>`;return`<section class="management-list" aria-label="Модели и поставщики">
      ${e.bowls?q:``}
      ${ut(`hookah`)}
      ${e.starterGear?`<article class="panel management-card management-current-gear" data-equipment="hookah-brass">
        <header class="management-model">${O(`hookah-starter`)}<div>${H(`Старый кальян`)}
          <p>Колба из старой банки, шланг держится на изоленте. Достался вместе с гаражом.</p></div></header>
        ${t?`<p class="management-good" data-model-equipped tabindex="-1">Стоит на столике</p>`:n(`hookah-brass`,`Старый кальян`)}
      </article>`:``}
      ${e.equipment.map(e=>{let t=e.offers.find(({id:t})=>t===e.bestOffer),i=t?`Прогноз при покупке за `+L(t.total):`Прогноз после установки`;return`<article class="panel management-card" data-equipment="${p(e.id)}">
        <header class="management-model">${O(e.id)}
          <div><span>${p(e.brand)}</span>${H(e.name)}<p>${p(e.description)}</p></div></header>
        ${e.presentationRate?`<p class="management-plan-effect" data-presentation-rate>Дополнительная подача · ${L(e.presentationRate)} за заказ
          ${e.presentation?`<br>По прогнозу ${I(e.presentation.orders)} заказов на ${L(e.presentation.revenue)}`:``}</p>`:``}
        ${G(e.estimate,i)}
        ${e.owned?`<footer class="management-purchased"><div><strong>В клубе · ${I(e.quantity)} шт.</strong>
          <p>${p(e.purchase.supplier)} · ${e.warrantyDays>0?`гарантия ещё `+I(e.warrantyDays)+` дн.`:`гарантия закончилась`}</p>
          ${e.equipped?`<p class="management-good" data-model-equipped tabindex="-1">Стоит на столике</p>`:``}</div>
          ${e.equipped?`<a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>`:n(e.id,e.name)}</footer>
          <details class="management-fold"><summary>Купить ещё один</summary><ol class="management-offers">
            ${e.offers.map(t=>r(t,e)).join(``)}</ol></details>
          ${lt(e,`hookah`)}`:`<ol class="management-offers">
          ${e.offers.map(t=>r(t,e)).join(``)}
        </ol>`}
      </article>`}).join(``)}
    </section>`}function ft(){return e.bowls?`<section class="management-list" aria-label="Чаши клуба">${q}
      ${ut(`bowl`)}
      ${e.bowls.options.map(e=>`<article class="panel management-card" data-bowl-item="${p(e.id)}">
        <header class="management-model">
          <i class="management-bowl" data-visual="${p(e.visual)}" aria-hidden="true"></i>
          <div><span>${p(e.brand)}</span>${H(e.name)}<p>${p(e.description)}</p></div></header>
        <p class="management-plan-effect">${p(e.effectText)}</p>
        ${e.supplier?`<p>${p(e.supplier)} · ${L(e.price)}</p>`:``}
        ${e.equipped?`<p class="management-good">Стоит на кальяне</p>`:e.owned?`<button type="button" class="button secondary" data-action="management-equip-bowl" data-item="${p(e.id)}">Поставить</button>`:e.available?`<button type="button" class="button secondary" data-action="management-buy-bowl" data-item="${p(e.id)}"
              data-total="${e.price}" data-quote="${p(e.quote)}">Купить за ${L(e.price)}</button>`:`<p class="management-unavailable">${p(e.reason)}</p>`}
        ${e.purchase?lt(e,`bowl`):``}
      </article>`).join(``)}
    </section>`:dt()}function pt(){if(!e.supplies)return dt();let{selection:t,offers:n}=e.supplies,r=e=>{let n=e.documents===!1;return`<article class="panel management-card management-supply-option" data-supply-option="${p(e.id)}"${n?` data-risk`:``}>
        <div class="management-title-row">${H(e.name)}${e.supplier?`<span>${p(e.supplier)}</span>`:``}</div>
        <p>${p(e.description)}</p>
        ${n?W([`Партия`,I(e.stock)+` ед.`],[`За единицу`,L(e.unitPrice)],[`Вся партия с доставкой`,L(e.stock*e.unitPrice+e.fee)],[`Прибыль при изъятии`,z(e.estimate.inspectedProfit),e.estimate.inspectedProfit>=0?`unavailable`:`bad`]):e.supplier?W([`Партия на гостей`,I(e.stock)],[`Скидка на гостя`,L(e.discount)],[`Получение партии`,L(e.fee)],[e.estimate.netSavings>=0?`Экономия за вечер`:`Доплата за вечер`,L(Math.abs(e.estimate.netSavings)),e.estimate.netSavings>=0?`good`:`bad`]):``}
        ${W([`Довольны по прогнозу`,I(e.estimate.liked)],[n?`Прибыль без изъятия`:`Прибыль по прогнозу`,z(e.estimate.profit),e.estimate.profit>=0?`good`:`bad`])}
        ${e.estimate.cashShortfall?`<p class="management-risk-text">Для запаса на проверку нужно ещё ${L(e.estimate.cashShortfall)}.</p>`:``}
        <button type="button" class="button ${t===e.id?`secondary`:`primary`}" data-action="management-supplies"
          data-item="${p(e.id)}" data-quote="${p(e.quote)}" aria-pressed="${t===e.id}" aria-disabled="${t===e.id}">
          ${t===e.id?`Выбрано на вечер`:`Выбрать на вечер`}</button>
      </article>`};return`<section class="management-list" aria-label="Расходники клуба">${q}
      <article class="panel management-card management-supply-overview">
        <h2>Расходники на вечер</h2>
        <p>Расходы попадут в чек смены. Сверх партии действует обычная цена.</p>
      </article>
      <h2 class="management-section-heading">С документами</h2>
      ${n.filter(({documents:e})=>e).map(r).join(``)}
      <div class="management-section-heading"><h2>Без документов</h2>
        <p>Вероятность игровой проверки в этом районе · ${I(e.premises.current.district.inspectionRate)}%. При проверке изымут всю партию и придётся оплатить замену.</p></div>
      ${n.filter(({documents:e})=>!e).map(r).join(``)}
    </section>`}function mt(){return`<section class="management-list" aria-label="Улучшения зала">
      ${Oe(e.station.damage,J)}
      ${me(e,p)}
      ${le(e.standards,p)}
      ${ve(e,R,{e:p,count:I,money:L,investment:G})}
      <details class="panel management-card room-furnishings">
        <summary>Декор <small>Установлено ${e.furnishings?.filter(({installed:e})=>e).length??0} / ${e.furnishings?.length??0}</small></summary>
        <ul>${(e.furnishings??[]).map(({id:t,name:n,note:r,cost:i,installed:a})=>`<li>
          <div><strong>${p(n)}</strong><small>${p(r)}</small></div>
          ${a?`<span>В зале</span>`:`<button class="button secondary" type="button" data-action="management-upgrade" data-item="${p(t)}"
            aria-label="Купить ${p(n)} за ${L(i)}"${i>e.balance||R?` disabled`:``}>${L(i)}</button>`}</li>`).join(``)}</ul>
        <a class="management-back" href="#room/business/walk">Посмотреть зал ›</a>
      </details>
      <article class="panel management-card">
        ${H(`Кухня`)}
        <p>${e.kitchen.current?p(e.kitchen.current.name):`Добавь горячие закуски к меню клуба.`}</p>
        <a class="button secondary" href="#management/interior/kitchen">Кухня и повар</a>
      </article>
      ${_t()}
      ${vt()}
      <a class="button secondary management-link" href="#decor/club">Оформить зал</a>
    </section>`}function ht(){let{current:t,next:n,cook:r,menu:i}=e.kitchen,a=e.forecast.kitchen,s=e.staff.filter(({hired:e,roleId:t})=>e&&t===`cook`),c=s.find(({id:e})=>e===r?.id),l=R,u=c?e.uniform.current.care:0,d=a&&[[`Выручка`,a.revenue],[`Продукты`,-a.ingredients],[`Ставка повара`,-(c?.wage??0)],[`Содержание кухни`,-a.upkeep],...u?[[`Уход за формой повара`,-u]]:[]],f=d?.reduce((e,[,t])=>e+t,0);return`<section class="management-list" aria-label="Оборудование и работа кухни">
      ${t?`<article class="panel management-card" data-kitchen="${p(t.id)}" tabindex="-1">
        ${H(t.name)}<p>${p(a?.menu??t.menu)}</p>
        ${c?`<div class="management-person management-kitchen-cook">
          ${o(c,e.uniform.current.id)}
          <div><small class="management-good">Повар в графике</small><strong>${p(c.name)}</strong>
            <small>${I(c.stars)} из 5 звёзд · ${L(c.wage)} за смену</small></div>
        </div>`:`<p>Кухня закрыта, пока повара нет в смене.</p>`}
        ${c?W([`Заказы по прогнозу`,`${I(a.served)} из ${I(a.ordered)}`],[`Результат кухни`,z(f),f<0?`bad`:`good`]):``}
        ${i?.plan?`<p class="management-plan-effect" data-current-kitchen-plan>Блюда запланированы на сегодня.</p>`:``}
        ${i&&!l?`<details class="management-investment" data-kitchen-menu>
          <summary>Меню кухни · ${p(i.options.find(({id:e})=>e===i.selected).name)}</summary>
          <div class="management-choices management-investment-body">${i.options.map(({id:e,name:t,description:n,estimate:r})=>{let a=e===i.selected;return`<button type="button" class="management-menu-option" data-action="management-kitchen-menu" data-item="${p(e)}"
              aria-pressed="${a}" aria-disabled="${a}"><strong>${p(t)}</strong><small>${p(n)}</small>
              ${r?`<span class="management-menu-estimate"><small>${I(r.served)} из ${I(r.ordered)} заказов</small>
                <small>Выручка кухни ${L(r.revenue)}</small><small>Прибыль клуба ${z(r.profit)}</small></span>`:``}</button>`}).join(``)}</div>
        </details>`:``}
        <details class="management-breakdown"><summary>Доходы и расходы кухни</summary><dl>
          ${[...d,[`Итого по кухне`,f]].map(([e,t])=>`<div><dt>${p(e)}</dt><dd>${z(t)}</dd></div>`).join(``)}
        </dl></details>
        ${!l&&!c?s.length?`<div class="management-cook-controls">
          ${s.map(({id:e,name:t})=>`<button type="button" class="button primary" data-action="management-staff-schedule"
            data-item="${p(e)}" data-enabled="true">${p(t)} · в смену</button>`).join(``)}</div>`:`<a class="button primary" href="#management/team/jobs/cook">Найти повара</a>`:``}
        <div class="inline-actions">
          <a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>
          ${c?`<a class="button secondary" href="#management/team">График</a>`:``}
          ${l?``:`<a class="button secondary" href="#management/forecast/${p(e.day)}">Меню по дням</a>`}
        </div>
      </article>`:``}
      ${n?`<article class="panel management-card" data-kitchen-offer="${p(n.id)}">
        ${H(n.name)}
        <p>${p(n.menu)}. Содержание ${L(n.upkeep)} за смену.</p>
        ${n.estimate?.kitchenOrders==null?`<p>Для работы кухни нужен повар.</p>`:W([`Заказов за смену`,`${I(a?.served??0)} → ${I(n.estimate.kitchenOrders)}`],[`Изменение прибыли клуба`,z(n.estimate.profitDelta),n.estimate.profitDelta<0?`bad`:`good`])}
        ${l?`<p>Оборудование можно установить после смены.</p>`:n.available?`<button type="button" class="button primary" data-action="management-kitchen" data-item="${p(n.id)}" data-total="${n.price}">
            ${t?`Расширить за `:`Оборудовать за `}${L(n.price)}</button>`:`<p class="management-unavailable">${p(n.reason)}</p>`}
      </article>`:``}
    </section>`}function gt(){let t=e.staff.filter(({onDuty:e})=>e),n=[t.find(({roleId:e})=>e!==`cook`),t.find(({roleId:e})=>e===`cook`)].filter(Boolean);n.length||n.push({id:`wardrobe-waiter`,roleId:`waiter`});let r=R;return`<section class="management-list management-wardrobe-list" aria-label="Комплекты формы команды">
      ${r?`<p class="management-facility-note">Сменить форму можно после закрытия смены.</p>`:``}
      ${e.uniform.options.map(e=>{let{guests:i,liked:a,profit:s,kitchenOrders:c}=e.estimate;return`<article class="panel management-card management-wardrobe" data-uniform-option="${p(e.id)}"${e.installed?` data-uniform-equipped`:``} tabindex="-1">
          <div class="management-wardrobe-header">
            <div>${H(e.name)}${e.installed?`<small class="management-good">Выбрано</small>`:``}</div>
            <div class="management-uniform-preview">${n.map(t=>o(t,e.id)).join(``)}</div>
          </div>
          ${e.id===`personal`?``:`<p>${p(e.description)}</p>`}
          ${W([`Довольны по прогнозу`,`${I(a)} из ${I(i)}`],[`Прибыль клуба`,z(s),s<0?`bad`:`good`])}
          <p class="management-wardrobe-cost"><span>Уход <strong>${L(e.shiftCare)}</strong> за смену</span>
            ${c==null?``:`<span>Заказы кухни <strong>${I(c)}</strong></span>`}</p>
          ${e.installed&&t.length?`<a class="management-back" href="#room/business/walk">Посмотреть команду в зале ›</a>`:e.installed||r?``:e.available?`<button type="button" class="button secondary" data-action="management-uniform" data-item="${p(e.id)}" data-total="${e.cost}">
                ${e.owned?`Надеть комплект`:`Купить за `+L(e.cost)}</button>`:`<p class="management-unavailable">Нужно ${L(e.cost)}. Не хватает денег в кассе.</p>`}
        </article>`}).join(``)}
    </section>`}function _t(){if(!e.premises)return``;let{current:t,next:r,offers:i=r?[r]:[]}=e.premises,a=i.some(({specialty:e})=>e);return`<article class="panel management-card management-leases">
      <div class="management-title-row">${H(t.name)}<a class="management-back" href="#room/business/walk">Посмотреть ›</a></div>
      <p>${p(t.description)}</p>
      <p>${p(t.district.name)} · ${p(t.district.guests)}</p>
      ${t.specialty?`<p class="management-property-specialty">${p(t.specialty)}</p>`:``}
      ${W([`Мест в помещении`,I(t.baseSeats)],[`Аренда за вечер`,L(t.rent)])}
      ${i.length?`${a?`<details class="management-fold management-lease-choices">
        <summary>Сравнить помещения · ${I(i.length)}</summary>`:`<h3>Варианты переезда</h3>`}
        <div class="management-lease-offers">
        ${i.map(t=>`<section class="management-lease-offer" data-premises-offer="${p(t.id)}">
          <header class="management-lease-preview${t.specialty?` management-lease-preview--large`:``}">
            ${n(t.style??c(t.id),{sizes:t.specialty?X:`100px`,lazy:a})}
            <div><h4>${p(t.name)}</h4>${t.specialty?`<p>${p(t.district.name)} · ${p(t.district.rhythm)}</p>`:``}</div>
          </header>
          <p>${p(t.description)}</p>
          ${t.specialty?`<p class="management-property-specialty">${p(t.specialty)}</p>`:``}
          ${W([`Залог`,L(t.total)],[`Аренда за вечер`,L(t.rent)],[`Мест в помещении`,I(t.baseSeats)],[`Смены для переезда`,`${I(Math.min(e.shifts,t.minShifts))} из ${I(t.minShifts)}`])}
          ${t.estimate?`<p class="management-lease-estimate">Прогноз при текущем меню
            <span>${I(t.estimate.guests)} гостей · ${I(t.estimate.liked)} довольны · ${z(t.estimate.profit)}</span></p>`:``}
          ${t.available?`<button type="button" class="button primary" data-action="management-lease" data-item="${p(t.id)}"
            data-day="${p(t.day)}" data-total="${t.total}">Арендовать за ${L(t.total)}</button>`:`<p>${p(t.reason)}</p>`}
        </section>`).join(``)}
      </div>${a?`</details>`:``}`:``}
    </article>`}function vt(){let t=e.progression;if(!t)return``;let{stage:n,expansion:r,establishment:i,milestones:a,secondRoomPlan:o}=t,s=e=>`<ul class="management-goals">${e.map(({label:e,current:t,target:n,met:r})=>`<li><span class="management-${r?`good`:`unavailable`}" aria-hidden="true">${r?`✓`:`○`}</span>
      <span>${p(e)}</span><strong>${I(t)} / ${I(n)}</strong></li>`).join(``)}</ul>`;return`<article class="panel management-card management-growth">
      <div class="management-title-row">${H(n.name)}<span>Развитие заведения</span></div>
      ${n.id===`starter`?`<h3>Стать клубом района</h3>${s(i.requirements)}`:``}
      <h3 tabindex="-1" data-expansion-focus>${r.open?`Второй зал открыт`:`Открыть второй зал`}</h3>
      ${r.open?`<a class="button secondary" href="#room/second">Посмотреть второй зал</a>
        ${o?`<div class="management-second-room">
          <h3 id="management-second-room-plan">Как работает зал</h3>
          <p>Режим сохраняется для следующих смен.</p>
          <div class="management-menus" role="group" aria-labelledby="management-second-room-plan">
            ${o.options.map(({id:e,name:t,description:n,extraSeats:r,shiftCost:i,estimate:a})=>{let s=e===o.selected;return`<button type="button" class="management-menu-option" data-action="management-second-room" data-item="${e}"
                aria-pressed="${s}" aria-disabled="${s}">
                <span><strong>${p(t)}</strong><b>${L(i)} за вечер</b></span>
                ${n?`<small>${p(n)}</small>`:``}
                <span class="management-menu-estimate"><small>Мест ${I(a.capacity)}${r?` (+${I(r)})`:``}</small>
                  <small>Гостей ${I(a.guests)}</small><small>Довольны ${I(a.liked)}</small>
                  <small class="management-${a.profit>=0?`good`:`bad`}">${z(a.profit)}</small></span>
              </button>`}).join(``)}
          </div>
        </div>`:``}`:`<p>+${I(r.extraSeats)} мест за вечер · ${L(r.shiftCost)} за полную посадку</p>${s(r.requirements)}
        ${r.available?`<button type="button" class="button primary" data-action="management-expand" data-total="${r.cost}">Открыть за ${L(r.cost)}</button>`:`<p>${L(r.cost)} на открытие · ${p(r.reason)}</p>`}`}
      <div class="inline-actions management-certificates">
        <a class="button secondary" href="#management/certificates">Сертификаты клуба</a>
        ${a?.establishedDay?U(`district-club`,`Сертификат клуба района`):``}
        ${a?.secondRoomDay?U(`second-room`,`Сертификат второго зала`):``}
      </div>
    </article>`}function yt(){let t=e.progression,n=t?.milestones;return`<section class="panel management-card" aria-labelledby="management-certificates-title">
      <h2 id="management-certificates-title">Сертификаты клуба</h2>
      <p>Скачай подписанный сертификат в JSON. При желании добавь адрес подключённого TON-кошелька.</p>
      <ul class="management-certificate-grid">${[[`first-lease`,`Первый договор аренды`,n?.firstLeaseDay,`Арендуй первый зал.`,!!(e.premises&&e.premises.current.id!==`garage`)],[`district-club`,`Клуб района`,n?.establishedDay,`Проведи три смены и собери пять постоянных гостей.`,t&&t.stage.id!==`starter`],...[[`branch-story`,`Второй адрес`,n?.branchStoryDay],[`club-story`,`Клуб на виду`,n?.clubStoryDay],[`neighbor-story`,`Свет в соседнем окне`,n?.neighborStoryDay]].filter(([,,e])=>e),[`second-room`,`Два зала`,n?.secondRoomDay,`Открой второй зал в разделе «Зал».`,t?.expansion.open]].map(([e,t,n,r,i])=>`<li${n?` data-earned`:``}>
          <h3>${p(t)}</h3>
          ${n?`<p class="management-good"><time datetime="${p(n)}">${p(Q.format(new Date(n+`T12:00:00Z`)))}</time></p>
            ${U(e,`Открыть сертификат`,`Открыть сертификат «${t}»`)}`:`<p>${p(i?`В сохранении нет даты достижения.`:r)}</p>`}
        </li>`).join(``)}</ul>
      ${e.awards?.trophies?.length?`<h3>Кубки среди заведений мира</h3>
        <ul class="management-certificate-grid">${e.awards.trophies.map(({id:e,title:t,day:n,score:r})=>`<li data-earned>
          <h4>${p(t)}</h4>
          <p class="management-good">${I(r)} из 100 · <time datetime="${p(n)}">${p(Q.format(new Date(n)))}</time></p>
          ${U(`award-`+e,`Открыть сертификат`,`Открыть сертификат «${t}»`)}
        </li>`).join(``)}</ul>`:``}
    </section>`}function bt(){if(!e.training)return``;let{active:t,courses:n}=e.training;return`<article class="panel management-card management-training">
      <div class="management-title-row">${H(`Обучение команды`)}</div>
      ${t?`<aside class="management-story-note"><strong>${p(t.staffName)} · ${p(t.name)}</strong>
        <p>${I(t.completedShifts)} из ${I(t.totalShifts)} смен пройдено</p>
        ${t.paused?`<p>Курс продолжится, когда сотрудник вернётся в смену.</p>`:``}</aside>`:``}
      <ol class="management-offers">${n.map(e=>`<li><div>
        <strong>${p(e.name)} · ${p(e.staffName)}</strong><p>${p(e.description)}</p>
        <small>${I(e.shifts)} смены · ${p(e.benefit)}</small></div>
        ${e.available?`<button type="button" class="button secondary" data-action="management-train"
          data-item="${p(e.id)}" data-staff="${p(e.staff)}" data-total="${e.cost}">Начать за ${L(e.cost)}</button>`:`<span class="management-${e.status===`completed`?`good`:`unavailable`}">${p(e.reason)}</span>`}
        </li>`).join(``)}</ol>
    </article>`}function xt(){let t=e.awards;if(!t)return st();let{sample:n,diagnostic:r,nextShift:i,trophies:a=[],countedShifts:o=[]}=t,s=t.enabled?`<button type="button" class="button secondary" data-action="management-awards" data-enabled="false">Приостановить участие</button>`:`<button type="button" class="button primary" data-action="management-awards" data-enabled="true">Участвовать в премиях</button>`;return`<section class="management-list management-awards" aria-label="Премии кальянных заведений">
      ${K}
      <article class="panel management-card management-awards-overview">
        <div class="management-title-row">${H(`Премии кальянных`)}<span>Город · Край · Страна</span></div>
        <p>После вступления засчитывается первый сыгранный вечер за московский день. Таблицы учитывают последние ${I(t.windowDays)} дней.</p>
        ${t.enabled?W([`Дней в зачёте`,`${I(n.days)} · минимум ${I(t.minDays)}`],[`Баллы клуба`,n.score==null?`—`:`${I(n.score)} из 100`],[`Довольны`,`${I(n.satisfaction)}%`,`good`],[`Вернулись`,`${I(n.returnRate)}%`]):`<p>Начни участие и проведи вечера в ${I(t.minDays)} разных дня, чтобы получить место в таблицах.</p>`}
        ${t.enabled&&!t.eligible?`<p>Зачёт открыт. Твоё место появится после ${I(t.minDays)} разных дней со сменами.</p>`:``}
        ${t.countedToday?`<p class="management-good">Сегодняшний результат уже в зачёте.</p>`:``}
        ${o.length?`<details class="management-breakdown management-award-days"><summary>Зачётные дни</summary><dl>
          ${o.map(({day:e,number:t})=>`<div><dt><time datetime="${p(e)}">${p(Z.format(new Date(e)))}</time></dt>
            <dd>${t==null?`Смена засчитана`:`Смена №${I(t)}`}</dd></div>`).join(``)}
        </dl></details>`:``}
        ${r?`<aside class="management-story-note"><strong>${p(r.name)} · минус ${I(r.lostPoints)} балла</strong>
          <p>${p(Fe[r.id])}</p></aside>`:``}
        <details class="management-breakdown"><summary>За что начисляются баллы</summary><dl>
          ${t.criteria.map(({id:e,name:t,weight:n,target:r})=>`<div><dt>${p(t)}${e===`satisfaction`?``:`, максимум при ${I(r)}%`}</dt><dd>${I(n)} баллов</dd></div>`).join(``)}
        </dl></details>
        ${s}
        ${a.length?`<div class="inline-actions management-certificates">
          <a class="button secondary" href="#room/business/walk">Кубки в зале · ${I(a.length)}</a>
          <a class="button secondary" href="#management/certificates">Сертификаты</a></div>`:`<p>Первое место среди заведений мира по итогам зачётного вечера приносит кубок в зал.</p>`}
      </article>
      ${i?`<article class="panel management-card management-award-forecast" aria-labelledby="management-award-forecast">
        <h2 id="management-award-forecast">Прогноз на зачётный вечер</h2>
        ${W([`Баллы клуба`,`${I(i.score)} из 100`,`good`],[`Дней в зачёте`,i.days<t.minDays?`${I(i.days)} из ${I(t.minDays)}`:I(i.days)])}
        ${i.ranks.length?`<p>Места среди заведений мира</p>
          ${W(...i.ranks.map(({id:e,name:t,rank:n})=>[e===`region`?`Край`:t,`№${I(n)}`]))}`:``}
        <a class="button secondary" href="#management">К подготовке смены</a>
      </article>`:``}
      ${t.venueDirectory?.length?`<details class="panel management-card management-scouting">
        <summary>Посетить заведения мира</summary>
        <ul>${t.venueDirectory.map(({id:e,name:t,place:n})=>`<li><a href="${He(e)}">
          <strong>${p(t)}</strong><small>${p(n)}</small></a></li>`).join(``)}</ul>
      </details>`:``}
      ${t.leagues.map(e=>St(e)).join(``)}
    </section>`}function St(e,t=null){let{id:n,name:r,place:i,top:a,bottom:o,personal:s,award:c,total:l}=e,u=e=>`<ol class="management-ranking">${e.map(e=>{let t=e.id===`your-club`,n=t?`Твой клуб`:e.place,r=e.simulated?He(e.id):e.roomId?Ue(e.roomId):null,i=`<strong>${p(e.name)}${r?` <span aria-hidden="true">›</span>`:``}</strong><small>${p(n)}</small>`,a=r?`<a class="management-competitor-link" href="${r}">${i}</a>`:i;return`<li${t?` class="management-ranking-own"`:``}><span>${I(e.rank)}.</span>
        <div>${a}</div><b>${I(e.score)}</b></li>`}).join(``)}</ol>`,d=o.length>0&&s?.rank===o[0].rank&&s.rank>1;return`<article class="panel management-card management-league" data-league="${p(n)}">
      <div class="management-title-row">${H(n===`region`?`Край`:r)}<span>Клубов в зачёте · ${I(l)}</span></div>
      ${i?`<p>${p(i)}</p>`:``}
      ${c?`<strong class="management-good">${p(c)}</strong>`:``}
      ${s?`<p>Твоё место <b>№${I(s.rank)}</b>${d?` · последнее место`:``}</p>`:``}
      ${t&&l<t?`<p>Титул разыгрывается, когда в зачёте есть ${I(t)} клуба.</p>`:``}
      ${a.length?`<div class="management-standings"><div><h3>Лучшие результаты</h3>${u(a)}</div>
        ${o.length?`<div><h3>Худшие результаты</h3>${u(o)}</div>`:``}</div>`:``}
    </article>`}function Ct(){let e=D?`#management/awards/players`:`#management/awards`,t=D?`К клубам игроков`:`К премиям`;if(!E)return`<div class="annex-layout"><section class="panel management-card">
      <h1 tabindex="-1" data-focus>Заведение недоступно</h1>
      <a class="button secondary" href="${e}">${t}</a></section></div>`;let{club:n,day:i,shiftChallenge:a,social:o}=E,{name:s,place:l,id:u,sample:d,showcase:f}=n,m=D?c(n.premises):n.style,h=j(i,u,m);return`<div class="annex-layout management-competitor">
      <header class="page-heading lobby-heading"><div><span>${p(l)}</span><h1 tabindex="-1" data-focus>${p(s)}</h1></div>
        <a class="button secondary" href="${e}">${t}</a></header>
      <section class="panel room-world" aria-label="${p(s)}">
        ${r({style:m,decorations:n.decorations,bowl:n.bowl,improvements:n.improvements,floorLayout:n.floorLayout,floorPositions:n.floorPositions,...f?{kitchen:f.kitchen,weather:f.weather,station:{stove:f.stove,flavors:f.flavors,rack:f.rack,publicShelf:!0,workbench:{accessories:f.accessories??[]}}}:{},seatedGuests:!0,tablePortraits:h.portraits})}
        ${f?`<ul class="management-room-team" aria-label="Оснащение зала">
          <li>${p(f.stove.name)}</li>${f.kitchen?`<li>${p(f.kitchen.name)}</li>`:``}
          ${(f.accessories??[]).map(({name:e})=>`<li>${p(e)}</li>`).join(``)}</ul>`:``}
        <p class="room-note" data-award-venue-note aria-live="polite">${p(n.entrance)}</p>
      </section>
      ${D&&o?.canInteract===!1?``:S()}
      ${o?We(o,{e:p,count:I}):``}
      ${f?.flavors.length?`<details class="panel management-card management-scouting" data-award-shelf>
        <summary>Ароматы на полке · ${I(f.flavors.length)}</summary>
        <ul class="management-room-team">${f.flavors.map(({brand:e,name:t})=>`<li><b>${p(t)}</b> · ${p(e)}</li>`).join(``)}</ul>
      </details>`:``}
      ${a?`<section class="panel management-card management-competitor-stats" aria-labelledby="room-match-title">
        <h2 id="room-match-title">Вызов клуба</h2><p>Проведи смену у себя. Вместе с хозяином зала соберите три звезды на общей открытке.</p>
        ${W([`Баллы за смену · `+Z.format(new Date(i)),`${I(a.score)} из 100`],[`Гостей приняли`,I(a.guests)])}
        <button type="button" class="button primary" data-action="room-challenge" data-day="${p(i)}">
          К вызову</button>
      </section>`:``}
      ${d?`<section class="panel management-card management-competitor-stats" aria-labelledby="management-comp-score">
        <h2 id="management-comp-score">Результаты заведения</h2>
        ${D?W([`Баллы`,`${I(d.score)} из 100`]):`<p>Зачёт с ${p(Z.format(new Date(n.from)))} по ${p(Z.format(new Date(i)))}</p>
          ${W([`Баллы`,`${I(d.score)} из 100`],[`Довольны`,`${I(d.satisfaction)}%`],[`Постоянные гости`,`${I(d.returnRate)}%`],[`Доля прибыли`,`${I(d.margin)}%`])}`}
      </section>`:``}
    </div>`}function wt(){if(!b)return`<section class="management-list management-awards" aria-label="Клубы игроков">${K}
      <article class="panel management-card management-awards-overview"><h2>Таблица недоступна</h2>
        <button type="button" class="button secondary" data-action="refresh">Обновить</button></article></section>`;let{publication:e,minimumClubs:t,leagues:n,openRooms:r=[],favoriteRooms:i=[]}=b,a=e.cities.find(({id:t})=>t===e.city);return`<section class="management-list management-awards" aria-label="Клубы игроков">${K}
      ${Ge(r,i,{e:p,count:I})}
      <article class="panel management-card management-awards-overview">
        <div class="management-title-row">${H(`Премии среди игроков`)}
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
    </section>`}let Tt=e.premises?.current;if(d===`visit`)return Ct();let Et=()=>De(e,J),Dt=()=>ke(e,J),Ot=()=>fe(e,J),kt={e:p,count:I,money:L,signedMoney:z,metrics:W,investment:G},At={evening:st,supply:dt,bowls:ft,supplies:pt,flavors:Et,station:Dt,tobacco:Ot,interior:mt,hallPlan:()=>he(e,R,{e:p,count:I,money:L}),kitchen:ht,team:()=>t(e,bt(),kt),jobs:()=>l(e,P??null,kt),uniform:gt,prices:ct,awards:xt,players:wt,certificates:yt,report:Me,cash:Ze,calendar:$e,planning:it,weekly:Qe,locations:Ye,reviews:Xe,marketing:()=>M(e,{e:p,count:I,money:L}),development:()=>x(e,{e:p,count:I,money:L}),standards:()=>se(e,{e:p,count:I,money:L})},jt=d===`kitchen`||d===`uniform`,Mt=d===`prices`,Nt=d===`interior`||d===`hallPlan`,$=[`evening`,`report`,`planning`,`marketing`,`development`,`standards`].includes(d)||Nt||jt||Mt,Pt={report:`Итоги смены`,marketing:`Реклама`,development:`Фонд развития`,standards:`Стандарты клуба`,interior:`Улучшения зала`,hallPlan:`План зала`,kitchen:`Кухня`,uniform:`Форма команды`,prices:`Цены клуба`,planning:oe?`Прогноз до аренды`:`Спрос на неделю`,supply:`Оборудование`,bowls:`Чаши клуба`,supplies:`Расходники`,station:`Печи и уголь`,flavors:`Полка ароматов`,tobacco:`Закупки`,team:`Команда`,jobs:`Биржа труда`,awards:`Премии`,players:`Клубы игроков`,certificates:`Достижения`,cash:`Касса`,calendar:`Календарь смен`,weekly:`Итоги недели`,locations:`Мои заведения`,reviews:`Отзывы гостей`,evening:e.complaint?`Разговор с гостем`:`Подготовка к смене`}[d]??`Управление клубом`,Ft=`<details class="management-fold management-sections-menu" data-shift-settings="sections">
    <summary>Разделы клуба</summary>
    <nav class="management-tabs"${e.awards?` data-awards`:``} aria-label="Управление клубом">${be}</nav>
    <div class="management-header-links">
      <a class="management-back management-cash-link" href="#management/locations"${d===`locations`?` aria-current="page"`:``}>Заведения <span>${I(e.locations.clubs.length)}</span></a>
      <a class="management-back management-cash-link" href="#management/reviews"${d===`reviews`?` aria-current="page"`:``}>Отзывы <span>${V(e.reviews.sample.average)}</span></a>
      ${e.cash&&d!==`cash`?`<a class="management-back management-cash-link" href="#management/cash">Касса и операции</a>`:``}
    </div>
  </details>`;return`<div class="management-shell${$?` management-shell-focused`:``}">
    <header class="${$?`management-compact-heading`:`management-banner panel`}">
      <div>${d===`report`?``:oe?`<a class="management-back management-cash-link" href="#management/locations">‹ К списку заведений</a>`:d===`hallPlan`?`<a class="management-back management-cash-link" href="#management/interior">‹ Улучшения зала</a>`:Mt||d===`planning`?`<a class="management-back management-cash-link" href="#management">‹ К подготовке смены</a>`:`<a class="management-back management-cash-link" href="#room/business">‹ К клубу</a>`}
        <h1 tabindex="-1" data-focus>${Pt}</h1>
        ${jt||Nt?`<p class="management-facility-balance">В кассе ${L(e.balance)}</p>`:Mt?`<p class="management-facility-balance">${p(e.locations.activeName)} · ${p(Tt.district.name)}</p>`:$?``:`<p><strong>${p(e.locations.activeName)}</strong> · ${p(Tt.district.name)}</p>`}</div>
      ${$||d===`cash`?``:W([`Игровая касса`,L(e.balance)],[`Постоянных гостей`,I(e.regulars)])}
    </header>
    ${$?``:Ft}
    ${e.complaint&&d!==`evening`?`<a class="management-complaint-resume panel" href="#management">Продолжить разговор с гостем ›</a>`:``}
    ${(e.service||e.liveClock)&&d!==`evening`?`<a class="management-complaint-resume panel" href="#room/business">В зале идёт смена · вернуться к гостям ›</a>`:``}
    ${At[d]()}
    ${d===`evening`||jt||Nt?Ft:``}
  </div>`}export{Ke as managementPage,c as managementRoomStyle,z as mountHallEditor,Ce as mountShelfPickers,We as renderPlayerRoomSocial,E as updateFundEstimate};