import{$ as e,A as t,C as n,Ct as r,D as i,K as a,O as o,Q as s,S as c,St as l,W as u,Y as d,Z as f,_ as p,_t as m,a as h,b as g,bt as _,c as v,ct as y,d as b,dt as x,et as S,f as C,gt as w,h as T,ht as E,j as D,k as ee,l as te,lt as O,m as ne,n as k,nt as A,o as j,ot as M,p as N,r as P,rt as F,s as I,st as L,tt as re,u as R,v as z,vt as B,w as ie,x as ae,xt as oe,y as se,yt as ce}from"./club-D6VE4s0dHvdbn0Qz.js";import{renderManagementInventory as le}from"./management-inventory-nYgAAStM6pN1GstV.js";import{renderTobaccoOrder as ue}from"./management-tobacco-prKEQpAnIBoRsWg4.js";const V=`#management/interior/plan`;function H(e,t,n){let r=([e,t])=>`style="--x:${e/3.84}%;--y:${(t-113)/1.32}%"`;return`<div class="hall-diagram" data-diagram="${t}" aria-hidden="true"><i class="hall-diagram-counter"></i>
    <i class="hall-diagram-booth"></i>${a(e,t,n).slice(0,t===`tables`||n?3:2).map(e=>`<i class="hall-diagram-table" ${r(e)}></i>`).join(``)}
    ${t===`pass`?`<i class="hall-diagram-cart" ${r([d.x,d.y])}></i>`:``}</div>`}function U(e,t){return`<dl class="hall-metrics">${e.map(([e,n])=>`<div><dt>${t(e)}</dt><dd>${t(n)}</dd></div>`).join(``)}</dl>`}function de(e,t){if(!e.hallPlan)return``;let{layout:n,focus:i}=e.hallPlan.current;return`<a class="panel hall-plan-link" href="${V}">${r(`club`)}<span><strong>План зала</strong>
    <small>${t(w(n).title)} · ${t(E(i).title)}</small></span><span aria-hidden="true">›</span></a>`}function fe(e,t,{e:n,count:i,money:a}){let o=e.hallPlan;if(!o)return`<article class="panel management-card"><p>Расстановка и приоритеты команды откроются после аренды первого зала.</p>
    <a class="button secondary" href="#management/interior">К улучшениям</a></article>`;let{current:s,layouts:c,focuses:l}=o,{id:u,style:d}=e.premises.current,f=`data-location="${n(e.locations.activeId)}" data-premises="${n(u)}"`,p=(e,r,i,a)=>a?`<span class="hall-selected">Выбрано</span>`:`<button class="button secondary" type="button" data-action="management-hall-plan" data-setting="${e}" data-item="${r}" ${f}
      aria-label="Выбрать «${n(i)}»"${t?` disabled`:``}>Выбрать</button>`,m=e.staff.filter(({onDuty:e,roleId:t})=>e&&[`master`,`manager`,`host`,`waiter`].includes(t)),h=m.length>1&&m.some(({roleId:e})=>e===`master`||e===`manager`);return`<div class="hall-plan" data-hall-plan>
    ${t?`<p class="hall-plan-note">Закончи смену, чтобы изменить план.</p>`:``}
    ${t?``:W(s,f,o.movable,e.forecast?.capacity,d)}
    <section class="hall-plan-section" aria-labelledby="hall-set-layout">
      <header><h2 id="hall-set-layout">Расстановка</h2><p>Прогноз на сегодня при текущем меню.</p></header>
      ${c.map(({id:e,title:t,description:r,estimate:o,last:c})=>{let l=e===s.layout;return`<article class="panel hall-option" data-hall-layout="${e}" data-selected="${l}">
          <div class="hall-option-head">${H(d,e,l?s.positions:void 0)}<div><h3 tabindex="-1">${n(t)}</h3><p>${n(r)}</p></div></div>
          <div class="hall-option-stats">${U([[`Мест`,i(o.capacity)],[`До подачи`,i(o.minutes)+` мин`],[`Прибыль`,a(o.profit)]],n)}
            ${p(`layout`,e,t,l)}</div>
          ${c?`<small>Смена №${i(c.number)} · ${i(c.guests)} гост. · ${a(c.profit)}</small>`:``}</article>`}).join(``)}
    </section>
    <section class="hall-plan-section" aria-labelledby="hall-set-focus">
      <header><h2 id="hall-set-focus">Работа команды</h2><p>Кто подхватит заказ при очереди.</p>
        ${h?``:`<small>Приоритеты работают, когда мастер или управляющий делит смену с другим сотрудником зала.</small>`}</header>
      ${l.map(({id:e,title:t,description:i,icon:a})=>`<article class="panel hall-focus" data-hall-focus="${e}" data-selected="${e===s.focus}">
        ${r(a)}<div><h3 tabindex="-1">${n(t)}</h3><p>${n(i)}</p></div>${p(`focus`,e,t,e===s.focus)}</article>`).join(``)}
    </section>
    <a class="button secondary" href="#room/business">Вернуться в клуб</a>
  </div>`}function pe(e,t,{e:n,count:r,money:i}){if(!e.hallPlan)return``;let{layout:a,focus:o}=e.hallPlan,s=e.orderRounds,c=e=>e==null?`—`:r(Math.round(e/100)/10)+` с`,l=(e,t)=>e===`layout`?w(t.layout)?.title:E(t.focus)?.title,u=e=>`${r(e.guests)} гост. · ${r(e.minutes)} мин · ${i(e.profit)}`;return`<section class="hall-shift-result" data-hall-plan-result aria-label="Работа зала">
    <header><div><h3>Работа зала</h3><p>${n(w(a).title)} · ${n(E(o).title)}</p></div>
      <a class="management-back" href="${V}">План зала ›</a></header>
    ${s?`${U([[`Приём командой`,r(s.accepted)+` / `+r(s.tables)],[`Среднее ожидание`,c(s.meanMs)],[`Мастер принял`,r(s.master)]],n)}
      ${s.waited?`<p>Ждали дольше · ${r(s.waited)} стол.</p>`:``}`:``}
    ${t?.current.number===e.number?`<details class="management-breakdown hall-compare" data-hall-comparison="${t.type}">
      <summary>Сравнить две смены</summary><p>Тариф, цены и формат совпадают. ${t.type===`focus`?`Время до приёма заказа.`:`Время до подачи в минутах.`}</p>
      <dl>${[t.previous,t.current].map(e=>`<div>
        <dt>${n(l(t.type,e))} · №${r(e.number)}</dt>
        <dd>${n(t.type===`focus`?`Приём ${c(e.orderRounds.meanMs)} · мастер ${r(e.orderRounds.master)} из ${r(e.orderRounds.accepted)} · пропущено замен ${r(e.coalRounds?.missed??0)}`:u(e))}</dd></div>`).join(``)}</dl>
    </details>`:``}
  </section>`}function W({layout:e,positions:t},n,r,i,a){let o=r?`data-action="management-hall-plan" data-setting="positions"`:`data-preview-plan`,s=ce(t,e,a)?null:t;return`<section class="panel hall-editor hall-plan-section" data-hall-editor aria-labelledby="hall-positions-title">
    <header><div class="hall-editor-title"><h2 id="hall-positions-title" tabindex="-1">Столики</h2>
      <button type="button" data-compare-draft hidden></button>
      <button type="button" data-variants aria-expanded="false" aria-controls="hall-variants">Варианты</button></div>
      <p data-editor-hint data-placement-hint>${w(e).title} · Перетащи столик или нажми на него и укажи место.</p>
      <p data-recovery-hint hidden></p>
      <p data-variants-hint hidden>${w(e).title} · Варианты на этом устройстве. Просмотр не меняет зал.</p></header>
    <div class="hall-views" role="group" aria-label="Вид зала">
      <button type="button" aria-pressed="true" data-hall-view="plan">Схема</button>
      <button type="button" aria-pressed="false" data-hall-view="room">В зале · обход</button>
    </div>
    <div class="hall-preview" data-hall-preview hidden></div>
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
    <button class="button secondary" type="button" data-hall-before hidden>Сравнить с планом</button>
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
      <button type="button" class="button secondary" data-variant-bin hidden></button>
      <div class="hall-variant-row" data-variant-create>
        <input type="text" aria-label="Название варианта" autocomplete="off" maxlength="22" data-variant-name>
        <button type="button" class="button secondary" data-variant-add>Запомнить</button>
      </div>
      <div class="hall-variant-row" data-variant-actions hidden>
        <button type="button" class="button secondary" data-variant-remove>Удалить</button>
        <button type="button" class="button secondary" data-variant-recover hidden>Вернуть в список</button>
        <button type="button" class="button primary" data-variant-restore>В черновик</button>
      </div>
      <div class="hall-variant-row" data-variant-confirm hidden>
        <button type="button" class="button secondary" data-variant-cancel>Отмена</button>
        <button type="button" class="button secondary" data-variant-delete>Да, удалить</button>
      </div>
    </div>
    <small data-editor-hint>${r?`У каждого варианта зала свой план.`:`Предпросмотр только на этом устройстве. Сервер не получает координаты.`}
      В смене столики появляются по мере заполнения зала. Перестановка не меняет число мест и темп работы.</small>
  </section>`}const G={ArrowLeft:[-4,0],ArrowUp:[0,-4],ArrowDown:[0,4],ArrowRight:[4,0]},K=(e,t)=>e[0]===t[0]&&e[1]===t[1];function q(e,t,n,{draft:r,draw:i,restore:a,guard:o}){let s=t=>e.querySelector(t),c=s(`[data-variants]`),l=s(`#hall-variants`),u=s(`[data-variant-list]`),d=s(`[data-variant-name]`),f=s(`[data-variant-add]`),p=s(`[data-variant-restore]`),m=s(`[data-variant-bin]`),h=s(`[data-variant-recover]`),g=B(t.id,n),_=-1,v=()=>{l.hidden=!0,c.setAttribute(`aria-expanded`,`false`),c.textContent=g.error?`Варианты`:`Варианты · ${g.items.length}/3`,i()};function y(e=-1,{error:t=``,message:n=``,confirm:a=!1}={}){_=e;let o=_===-2,c=o?g.deleted:g.items[_],l=(e,t)=>K(e,r()[t]),f=c?.points.flatMap((e,t)=>l(e,t)?[]:[t+2]),v=g.items.find(e=>e.points.every(l)),y=g.items.length===3;u.hidden=!g.items.length&&!g.deleted,m.hidden=!g.deleted,m.textContent=g.deleted?`Последнее удаление · `+g.deleted.name:``,m.setAttribute(`aria-pressed`,String(o)),s(`[data-variant-remove]`).hidden=o,h.hidden=!o,h.disabled=y,Array.from(u.children).forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t-1===_))),d.placeholder=g.suggestedName??``,s(`[data-variant-create]`).hidden=!!(c||v||y||g.error),s(`[data-variant-actions]`).hidden=!c||a,s(`[data-variant-confirm]`).hidden=!a,p.disabled=!f?.length;let b=`Запомни черновик под своим названием.`;a?b=`Удалить «${c.name}»? `+(g.deleted?`Эта копия заменит удалённую «${g.deleted.name}».`:`Копию можно вернуть до следующего удаления.`):o?b=y?`Список заполнен. Можно вернуть копию в черновик.`:`Можно вернуть копию в список или открыть её в черновике.`:c?b=f.length>1?`Сдвинуты столики `+f.join(`, `)+`.`:f.length?`Сдвинут столик `+f[0]+`.`:`Совпадает с черновиком.`:v?b=`Черновик совпадает с «${v.name}».`:y&&(b=`Чтобы освободить место, выбери и удали один вариант.`),i(g.error||t,n||b,c?.points)}function b(t){u.replaceChildren(),[`Черновик`,...g.items.map(e=>e.name)].forEach((t,n)=>{let r=e.ownerDocument.createElement(`button`);r.type=`button`,r.textContent=t,r.addEventListener(`click`,()=>y(n-1)),u.append(r)}),y(-1,{message:t})}m.addEventListener(`click`,()=>{g.deleted&&y(-2)}),h.addEventListener(`click`,e=>{if(_!==-2||!g.deleted)return;o(e);let t=g.recover();if(t)return y(_,{error:t});b(),y(g.items.length-1,{message:`Вариант снова в списке. Черновик не изменился.`}),u.lastElementChild.focus({preventScroll:!0})}),c.addEventListener(`click`,()=>{if(!l.hidden)return v();g=B(t.id,n),l.hidden=!1,c.setAttribute(`aria-expanded`,`true`),c.textContent=`‹ К плану`,b()}),e.addEventListener(`keydown`,e=>{e.key!==`Escape`||l.hidden||(e.preventDefault(),v(),c.focus({preventScroll:!0}))}),f.addEventListener(`click`,()=>{let e=g.add(d.value,r());if(e)return y(-1,{error:e});d.value=``,b(`Копия сохранена на этом устройстве.`),u.lastElementChild.focus({preventScroll:!0})}),d.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.isComposing&&(e.preventDefault(),f.click())}),s(`[data-variant-remove]`).addEventListener(`click`,()=>{y(_,{confirm:!0}),s(`[data-variant-cancel]`).focus({preventScroll:!0})}),s(`[data-variant-cancel]`).addEventListener(`click`,()=>{y(_),s(`[data-variant-remove]`).focus({preventScroll:!0})}),s(`[data-variant-delete]`).addEventListener(`click`,()=>{let e=g.remove(_);if(e)return y(_,{error:e});b(`Копия удалена. Её можно вернуть до следующего удаления.`),c.focus({preventScroll:!0})}),p.addEventListener(`click`,e=>{let t=_===-2?g.deleted:g.items[_];t&&(o(e),v(),a(t.points,`«${t.name}» в черновике. Можно отменить.`),s(`#hall-positions-title`).focus({preventScroll:!0}))}),v()}function me(e,{player:t,management:n}){let r=e.querySelector(`[data-hall-editor]`);if(!r)return;let{current:i,movable:o}=n.hallPlan,{layout:s,positions:c}=i,l=e=>r.querySelector(e),u=l(`[data-map]`),d=l(`[data-map-note]`),f=l(`[data-save]`),p=l(`#hall-variants`),h=l(`[data-hall-preview]`),g=l(`[data-hall-before]`),v=l(`[data-hall-view="room"]`),y=l(`[data-hall-view="plan"]`),b=l(`[data-placement-hint]`),x=b.textContent,S,C=!1,w=!1,T=!1,E=!1,D,ee=r.querySelectorAll(`[data-editor-hint], .hall-move, .hall-map-actions`),te=[...u.querySelectorAll(`[data-pair]`)],{style:O}=n.premises.current,ne=a(O,s),k=(ce(c,s,O)?oe(t.id,n,s):c)??ne,A=k,j=0,M,N=m(t.id,n,k),P=N?.draft,F=!1,I=[],L;r.closest(`[data-hall-plan]`).addEventListener(`click`,e=>{if(L){if(!e.detail||e.timeStamp-L.timeStamp>=350||Math.hypot(e.clientX-L.x,e.clientY-L.y)>20||!e.target.closest(`[data-save], [data-action]`)){L=null;return}e.preventDefault(),e.stopPropagation(),l(`#hall-positions-title`).focus({preventScroll:!0})}},!0);let re=e=>{L=e.detail&&{timeStamp:e.timeStamp,x:e.clientX,y:e.clientY}},R=(e=``,t=``,n=A)=>{D=[e,t,n];let i=JSON.stringify(A)!==JSON.stringify(k),a=!p.hidden||!!P||E;E&&(n=k,t=`Сохранённый план · отличия от черновика выделены.`),P&&(n=F?k:P,l(`[data-compare-draft]`).textContent=F?`Показать черновик`:`Показать план`,t=F?`План клуба · отличия выделены`:`Твой черновик · отличия выделены`);let s=F?P:a?A:k;v.disabled=!!M||C,b.textContent=T?`Выбери столик. Стрелки сдвигают его в черновике.`:x,g.hidden=!i||!p.hidden||!!P||!!M,g.textContent=E?`К черновику`:`Сравнить с планом`,u.inert=a;for(let e of ee)e.hidden=a;if(l(`[data-variants-hint]`).hidden=p.hidden,l(`[data-variants]`).disabled=!!M||E,te.forEach((e,t)=>{e.style.setProperty(`--x`,n[t][0]/3.84+`%`),e.style.setProperty(`--y`,(n[t][1]-126)/1.26+`%`),e.setAttribute(`aria-pressed`,String(!a&&t===j)),e.toggleAttribute(`data-moved`,a&&!K(n[t],s[t]))}),T){let e=o?`План клуба`:`План на устройстве`,t=E||F?[e,`Черновик`]:p.hidden?[`Черновик`,e]:[`Вариант`,`Черновик`];S.paint(n,s,j,t)}l(`[data-selection]`).textContent=`Столик `+(j+2),l(`[data-undo]`).disabled=!I.length||!!M,l(`[data-reset]`).disabled=JSON.stringify(A)===JSON.stringify(ne)||!!M,f.disabled=a||!i||!!e||!!M,f.dataset.item=JSON.stringify(JSON.stringify(A)===JSON.stringify(ne)?null:A),r.dataset.blocked=String(!!e);let c=e||t||(i?`Проход свободен. Сохрани изменения.`:T?`Пробный обход не меняет прогноз или кассу.`:`Зелёная полоса — проход от входа.`);d.textContent!==c&&(d.textContent=c)},z=(e,t=A,n=``)=>{let r=ce(e,s,O);!r&&JSON.stringify(e)!==JSON.stringify(t)&&(N?.remember(e),I.push(t),I.length>40&&I.shift()),A=r?t:e,R(r,n)},B=e=>A.map((t,n)=>n===j?e:t),ie=([e,t])=>z(B([A[j][0]+e,A[j][1]+t])),ae=e=>{M||(j=e,P||!p.hidden||E?R(...D):R())};function se(e){T=e,T||S?.stop(),u.hidden=T,h.hidden=!T,y.setAttribute(`aria-pressed`,String(!T)),v.setAttribute(`aria-pressed`,String(T)),R(...D)}v.addEventListener(`click`,async()=>{if(!(M||T||C)){if(w=!0,!S){C=!0,v.setAttribute(`aria-busy`,`true`);try{let{mountHallWalk:e}=await import(`./hall-walk-BM4gyScakjMDMkum.js`);if(!r.isConnected||!w)return;S=e(h,n,ae,re)}catch{w&&(d.textContent=`Зал не загрузился. Можно продолжить на схеме или повторить.`);return}finally{C=!1,v.disabled=!!M,v.removeAttribute(`aria-busy`)}}!M&&w&&se(!0)}}),y.addEventListener(`click`,()=>{w=!1,T&&se(!1)}),g.addEventListener(`click`,e=>{M||P||!p.hidden||(re(e),E=!E,R())});let le=e=>{let t=u.getBoundingClientRect();return[Math.round((e.clientX-t.left)*384/t.width),126+Math.round((e.clientY-t.top)*126/t.height)]};u.addEventListener(`pointerdown`,e=>{if(u.inert||M||!e.isPrimary||e.button!==0)return;let t=te.indexOf(e.target);t<0||(j=t,M={start:le(e),before:A,id:e.pointerId},e.target.setPointerCapture(e.pointerId),R())}),u.addEventListener(`pointermove`,e=>{M?.id===e.pointerId&&(A=B(le(e).map((e,t)=>M.before[j][t]+e-M.start[t])),R(ce(A,s,O)))}),u.addEventListener(`pointerup`,e=>{if(M?.id!==e.pointerId)return;let{before:t}=M;M=null,z(A,t)}),u.addEventListener(`lostpointercapture`,e=>{M?.id===e.pointerId&&(A=M.before,M=null,R())}),u.addEventListener(`click`,e=>{if(u.inert||M)return;let t=te.indexOf(e.target);t<0?z(B(le(e))):j!==t&&(j=t,R())}),u.addEventListener(`keydown`,e=>{let t=te.indexOf(e.target);u.inert||M||t<0||!Object.hasOwn(G,e.key)||(e.preventDefault(),j=t,ie(G[e.key]))});for(let e of r.querySelectorAll(`[data-nudge]`))e.addEventListener(`click`,()=>{M||ie(Object.values(G)[e.dataset.nudge])});if(l(`[data-undo]`).addEventListener(`click`,()=>{A=I.pop()??k,N?.remember(A),R()}),l(`[data-reset]`).addEventListener(`click`,()=>z(ne)),N&&f.addEventListener(`click`,()=>N.remember(A,!0)),P){let e=l(`[data-compare-draft]`),t=l(`[data-recovery-hint]`);t.textContent=N.conflict?`План клуба изменился. Сравни его с черновиком.`:`Остался черновик. Продолжить расстановку?`;let n=n=>{e.hidden=!n,t.hidden=!n,l(`[data-hall-recovery]`).hidden=!n,l(`[data-variants]`).hidden=n};n(!0),e.addEventListener(`click`,()=>{P&&(F=!F,R())});function r(e,t){if(!P)return;re(e);let r=P;P=null,F=!1,n(!1),t?z(r,k,`Черновик восстановлен. Проверь и сохрани.`):(N.remember(k),R(``,`Оставлен план клуба.`)),l(`#hall-positions-title`).focus({preventScroll:!0})}l(`[data-restore-draft]`).addEventListener(`click`,e=>r(e,!0)),l(`[data-discard-draft]`).addEventListener(`click`,e=>r(e,!1))}o||f.addEventListener(`click`,()=>{let e=_(t.id,n,s);try{if(!e)throw Error();f.dataset.item===`null`?localStorage.removeItem(e):localStorage.setItem(e,f.dataset.item)}catch{R(`Устройство не разрешило сохранить план.`);return}k=A,I.length=0,R(``,`Сохранено на этом устройстве.`)}),q(r,t,n,{draft:()=>A,draw:R,guard:re,restore:(e,t)=>z(e,A,t)})}const J=[`tea-counter`,`order-board`,`wash-station`,`tables`,`repair`,`shelf`];function he(e,t,n){return`data-item="${n(t.id)}" data-location="${n(e.locations.activeId)}" data-premises="${n(e.premises.current.id)}"
    data-level="${t.level}" data-total="${t.cost}"`}function ge(e,t,{e:n,count:r,money:i,investment:a}){let o={tables:e=>e.estimate?r(e.estimate.capacity)+` мест после покупки`:``,repair:()=>`Больше комфорта и ниже расходы на зал`,shelf:e=>e.targetSlots?r(e.targetSlots)+` мест на полке`:``};return`<div class="hall-upgrades" aria-label="Карточки улучшений">
    ${e.upgrades.toSorted((e,t)=>J.indexOf(e.id)-J.indexOf(t.id)).map(s=>{let c=s.cost==null,l=s.nextBenefit||(c?s.benefit:o[s.id]?.(s))||s.description,u=c?``:i(s.cost);return`<article class="hall-upgrade-card" data-upgrade-card="${n(s.id)}" data-installed="${s.level>0}">
        <div class="hall-upgrade-plate"><span class="hall-upgrade-level"><span class="sr-only">Уровень</span><span aria-hidden="true">Ур.</span> ${r(s.level)}/${r(s.maxLevel)}</span></div>
        <h2 tabindex="-1">${n(s.name)}</h2>
        <p class="hall-upgrade-benefit">${n(l)}</p>
        ${s.nextAppearance?`<p class="hall-upgrade-look">${n(s.nextAppearance)}</p>`:``}
        <div class="hall-upgrade-actions">
          ${a(s.estimate,`Прогноз`)}
          ${c?`<a class="hall-upgrade-ready" href="#room/business/walk">Установлено</a>`:s.available&&!t?`<button type="button" class="button primary" data-action="management-upgrade"
              ${he(e,s,n)} aria-label="${n(s.name)} · до уровня ${r(s.level+1)} за ${n(u)}">
              ${s.level?`Ур. `+r(s.level+1)+` за`:`Купить`} ${n(u).replace(` ₽`,`\xA0₽`)}</button>`:`<p class="hall-upgrade-lock"><b>${n(u)}</b><small>${t?`После закрытия смены.`:n(s.reason)}</small></p>`}
        </div>
      </article>`}).join(``)}
  </div>`}const _e={darkside:`дарксайд дарк сайд dark side`,musthave:`мастхэв мастхев маст хэв маст хев must have`,tangiers:`танжирс танжерс танж`,sebero:`себеро сиберо`,adalya:`адалия адалья`,fumari:`фумари`,chabacco:`чабакко чабако`,brusko:`бруско`,element:`элемент`,satyr:`сатир`,duft:`дуфт`,spectrum:`спектрум`,"original-virginia":`ориджинал вирджиния`,burn:`берн бёрн`,blackburn:`блэкберн блэкбёрн блэк берн`,"daily-hookah":`дейли хука`},ve=e=>String(e??``).normalize(`NFKC`).toLocaleLowerCase(`ru`).replaceAll(`ё`,`е`).replace(/[\p{P}\p{S}]+/gu,` `).replace(/\s+/gu,` `).trim(),ye=e=>ve([e.brandId,e.brand,...e.brandAliases??[],_e[e.brandId],e.line,e.name,...e.previousNames??[],e.variantCode,e.searchNotes].filter(Boolean).join(` `)),be=new Intl.DateTimeFormat(`ru-RU`,{month:`long`,year:`numeric`,timeZone:`UTC`}),xe=new Intl.DateTimeFormat(`ru-RU`,{month:`short`,day:`numeric`,timeZone:`UTC`}),Se=new Intl.PluralRules(`ru-RU`),Ce={one:`аромат`,few:`аромата`,many:`ароматов`},we={season:`Сезонный микс`,drop:`Из подборки месяца`,brand:`Любимый аромат`,booking:`Заказ к брони`},Te=e=>be.format(new Date(e+`-01T12:00:00Z`)).replace(/ г\.$/u,``);function Ee(e,t,n,r,i,a){return`<div data-flavor-picker><label for="${e}">${n}</label>
    ${r>32?`<input id="${e}-query" type="search" placeholder="Название, бренд или линейка" aria-label="Поиск · ${n}" aria-controls="${e}" autocomplete="off" data-picker-query>`:``}
    <select id="${e}" name="${t}" aria-describedby="${e}-lot" required><option value="">Выбрать аромат</option>
      ${i?.portions>0?`<option value="${a(i.id)}" selected>${a(O(i))}</option>`:``}
    </select>
    <small data-picker-lot id="${e}-lot"></small>
    ${r>32?`<small data-picker-status role="status"></small><button class="button secondary" type="button" data-picker-more hidden>Показать ещё</button>`:``}</div>`}function De(e,t,n,r=32){let i=ve(t).split(/\s+/u).filter(Boolean),a=i.length?e.filter(e=>i.every(t=>e.search.includes(t))):e,o=a.slice(0,r),s=n&&a.find(e=>e.id===n);return s&&!o.includes(s)&&(o[o.length-1]=s),{options:o,selected:s?.id??``,count:a.length}}function Oe(e,t,n,r){let i=e.querySelector(`select`),a=e.querySelector(`[data-picker-query]`),o=e.querySelector(`[data-picker-more]`),s=e.querySelector(`[data-picker-status]`),c=e.querySelector(`[data-picker-lot]`),l=n?.limit??32;a&&(a.value=n?.query??``);function u(){let e=i.value&&t.find(e=>e.id===i.value),n=e&&P(e.id)!==e.id;c.textContent=e&&(n||i.name!==`flavor`)?[n?`Прежняя партия`:``,e.line!==`Основная`&&e.line,e.variantCode,e.portions+` порц.`].filter(Boolean).join(` · `):``}i.addEventListener(`change`,u);function d(e){let n=De(t,a?.value??``,e,l),c=n.options.map(e=>{let t=P(e.id)===e.id?``:` · прежняя партия`,n=i.name===`flavor`?` · `+e.portions+` порц.`:``;return new Option(O(e)+t+n,e.id)});i.replaceChildren(new Option(`Выбрать аромат`,``),...c),i.value=n.selected,u(),o&&(o.hidden=c.length>=n.count,s.textContent=n.count?o.hidden?a.value?`Найдено · `+n.count:``:`Показано `+c.length+` из `+n.count+`.`:`Ароматы не найдены.`),i.name===`flavor`&&r(i.form)}return d(n?.value??i.value),a?.addEventListener(`input`,()=>{l=32,d(i.value)}),a?.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.isComposing&&(e.preventDefault(),i.focus())}),o?.addEventListener(`click`,()=>{l+=32,d(i.value),o.hidden&&i.focus()}),()=>({value:i.value,query:a?.value??``,limit:l})}function ke(e,t,n,r){let{flavors:i,locations:a}=t.management,o=t.player.id+`/`+a.activeId,s=i.signature?.recipe,c=JSON.stringify(s&&[s.price,...s.flavors.map(e=>e.id)]),l=n?.key===o?n:null,u;function d(){return u??=i.brands.flatMap(e=>e.flavors.filter(e=>e.portions>0).map(e=>({...e,search:ye(e)})))}function f(e,t,n,i=!1){if(!e)return()=>null;let a=[...e.querySelectorAll(`[data-flavor-picker]`)],o=a[0]?.querySelector(`select`).form,s=n?t:null,c,l=()=>{if(!e.open||!o||c)return;s?.to&&[...o.elements.to.options].some(e=>e.value===s.to)&&(o.elements.to.value=s.to),s?.price&&[...o.elements.price.options].some(e=>e.value===s.price)&&(o.elements.price.value=s.price);let t=i?d().filter(e=>!e.unavailableForMix):d();c=a.map((e,n)=>Oe(e,t,s?.fields?.[n],r));let n=o.elements.portions;n&&s?.portions&&!n.disabled&&Number(s.portions)<=Number(n.max)&&(n.value=s.portions);let l=s?.focus&&o.ownerDocument.getElementById(s.focus);l&&o.contains(l)&&(l.focus({preventScroll:!0}),l.type===`search`&&s.cursor!=null&&l.setSelectionRange(s.cursor,s.cursor))};return e.addEventListener(`toggle`,l),t?.open&&(e.open=!0),l(),()=>{if(!c)return{...s,open:e.open};let t=o.ownerDocument.activeElement;return{open:e.open,fields:c.map(e=>e()),to:o.elements.to?.value,price:o.elements.price?.value,portions:o.elements.portions?.value,focus:o.contains(t)?t.id:``,cursor:t.type===`search`?t.selectionStart:null}}}let p=f(e.querySelector(`[data-signature-panel]`),l?.signature,l?.recipeKey===c,!0),m=f(e.querySelector(`[data-stock-transfer-panel]`),l?.transfer,!0);return()=>({key:o,recipeKey:c,signature:p(),transfer:m()})}function Ae(e,{e:t,count:n}){let{transfer:r,lastTransfer:i}=e.flavors;return r?`<details class="panel management-card management-transfer" data-stock-transfer-panel>
    <summary>Передать аромат в другое заведение</summary>
    ${i?`<p data-stock-transfer-receipt tabindex="-1"><strong>${t(O(i))}</strong>
      · ${n(i.portions)} порц. ${i.direction===`out`?`отправлено в`:`получено из`} «${t(i.club)}».</p>`:``}
    ${e.liveClock||e.service||e.complaint?`<p>Ароматы можно отправить после закрытия текущей смены.</p>`:e.flavors.totalFlavors?`<form data-stock-transfer data-from="${t(e.locations.activeId)}">
          <label for="stock-transfer-to">Куда</label>
          <select id="stock-transfer-to" name="to" required><option value="">Выбрать заведение</option>
            ${r.recipients.map(({id:e,name:n})=>`<option value="${t(e)}">${t(n)}</option>`).join(``)}
          </select>
          ${Ee(`stock-transfer-flavor`,`flavor`,`Какой аромат`,e.flavors.totalFlavors,null,t)}
          <label for="stock-transfer-amount">Сколько порций</label>
          <input id="stock-transfer-amount" name="portions" type="number" inputmode="numeric" min="1" step="1" required disabled>
          <small data-stock-transfer-limit aria-live="polite"></small>
          <button class="button secondary" type="submit" disabled>Передать</button>
        </form>`:`<p>На этой полке пока нет ароматов для передачи.</p>`}
  </details>`:``}function je(e,t,{e:n,count:r,money:i,jar:a}){if(!e)return``;let{progress:o,reward:s,today:c,nextFlavor:l,completedMonths:u}=e,d=o.filter(({day:e})=>e).length,f=d===o.length,p=(e,t)=>`<button type="button" class="button secondary" data-action="management-proof"
    data-item="tasting-${n(e)}">${n(t)}</button>`;return`<details class="panel management-card management-tasting" data-tasting-month="${n(t)}">
    <summary><span>Дегустация месяца</span><strong data-tasting-progress>${r(d)} / ${r(o.length)}</strong></summary>
    <p>${f?`Дегустация пройдена. В кассу добавлено ${i(s)}.`:`Подай по порции каждого аромата из подборки. В зачёт идёт один аромат в день. Премия за полный набор ${i(s)}.`}</p>
    ${!f&&c?`<p class="management-good">Аромат за сегодня уже в зачёте.</p>`:``}
    <ul aria-label="Подборка дегустации">${o.map(({id:e,brand:t,name:r,day:i,tone:o})=>`<li data-tasting-flavor="${n(e)}"${i?` data-tasted`:``}>
      ${a(o)}<div><strong>${n(t)}</strong><small>${n(r)}</small></div>
      ${i?`<time class="management-good" datetime="${n(i)}">${n(xe.format(new Date(i)))}</time>`:e===l?`<span class="management-good" data-tasting-next>В плане</span>`:`<span>Ждёт заказа</span>`}</li>`).join(``)}</ul>
    ${f?p(t,`Сертификат выпуска`):``}
    ${u.length?`<details class="management-breakdown"><summary>Собранные выпуски</summary>
      <div class="management-tasting-history" data-tasting-history>${u.map(e=>p(e,Te(e))).join(``)}</div></details>`:``}
  </details>`}function Me(e,t,n,{e:r,count:i,money:a}){if(!e)return``;let{recipe:o,prices:s,seasonalPairs:c,suspended:l}=e,u=t.length,d=u>=2&&t.some(e=>P(e.id)!==P(t[0].id)),f=e.sameIngredient?`В рецепте две партии одного аромата. Выбери два разных аромата.`:`Аромат из прежнего рецепта недоступен. Выбери замену, чтобы вернуть микс в меню.`;return`<details class="panel management-card management-transfer management-signature" data-signature-panel>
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
          <small>${i.map(e=>r(O(e))).join(` + `)} · +${a(t)}</small>
          ${n?``:o.length?o.map(e=>`<a class="management-back" href="#management/supply/order/${r(e.id)}">Заказать · ${r(e.name)} ›</a>`).join(``):`<form data-signature-mix-form><input type="hidden" name="first" value="${r(i[0].id)}">
              <input type="hidden" name="second" value="${r(i[1].id)}"><input type="hidden" name="price" value="${t}">
              <button type="submit" class="button secondary">В меню</button></form>`}</article>`}).join(``)}</details>
    <p class="management-signature-season">Сейчас в сезон ${c.map(r).join(`, `)}.</p>
    ${n?`<p>Меню можно изменить после закрытия смены.</p>`:d||o||l?`<form data-signature-mix-form>
        ${d?Ee(`signature-first`,`first`,`Первый аромат`,u,o?.flavors[0],r)+Ee(`signature-second`,`second`,`Второй аромат`,u,o?.flavors[1],r)+`<label for="signature-price">Доплата к цене заказа</label>
          <select name="price" id="signature-price">${s.map(e=>`<option value="${e}"${e===o?.price?` selected`:``}>
            + ${a(e)}</option>`).join(``)}</select>
          <button type="submit" class="button primary">Сохранить микс</button>`:`<p>Для нового микса нужны два аромата в наличии.</p>`}
        ${o||l?`<button type="submit" class="button secondary" value="remove" formnovalidate>Убрать из меню</button>`:``}
      </form>`:`<p>Сначала пополни полку двумя разными ароматами.</p>`}
  </details>`}function Ne(e,{e:t,count:n,money:r,metrics:i,supplyTabs:a}){let o=e.flavors,s=e.upgrades.find(({id:e})=>e===`shelf`),{requests:c,exact:l,requested:u,assortment:d}=e.forecast.mix,f=c.filter(({count:e})=>e>0),p=new Map(o.brands.flatMap(({flavors:e})=>e.map(e=>[e.id,e]))),m=[...p.values()].filter(e=>e.portions>0&&e.unavailableForMix),h=e.liveClock||e.service||e.complaint,g=o.brands.filter(e=>e.inStock>0).toSorted((e,t)=>t.inStock-e.inStock).slice(0,8),_=(o.localFavorites??[]).map(e=>p.get(e)).filter(Boolean),v=(e,n)=>e.available?`<button type="button" class="button secondary"
    data-action="management-flavor-buy" data-item="${t(e.id)}" data-month="${t(o.month)}" data-total="${e.price}"
    aria-label="${t(`Купить «`+O(e)+`» за `+r(e.price))}">${t(n)}</button>`:``,b=(r,i)=>(o.transfer?.incoming?.[r]??[]).map(a=>{let o=Math.min(i,a.portions);return`<button type="button" class="button secondary" data-action="management-collect-stock" data-item="${t(r)}"
      data-from="${t(a.id)}" data-to="${t(e.locations.activeId)}" data-portions="${o}" data-day="${t(e.day)}">
      Забрать ${n(o)} порц. из «${t(a.name)}»</button>`}).join(``),x=e.booking,S=x?.flavor&&p.get(x.flavor.id),C=S&&!f.some(({id:e})=>e===`booking`),w=e=>`<i class="management-flavor-jar" data-tone="${t(e)}" aria-hidden="true"></i>`,T=(e,i=!1)=>{let a=f.some(({flavor:t})=>t===e.id);return`<article class="${i?`panel management-card management-drop`:`management-flavor-item`}" data-flavor-card="${t(e.id)}"
      tabindex="-1"${e.portions?` data-in-stock`:``}>
      <div class="management-flavor-name">${i?w(e.tone):``}<div>
        ${i||e.line||e.variantCode?`<small>`+t([i?L(e):e.line,e.variantCode].filter(Boolean).join(` · `))+`</small>`:``}
        <strong>${t(e.name)}</strong>
        <small>${t(y(e))}</small>
        <small>В игре · ${t(e.taste)} · ${t(e.strengthName)}${e.month&&e.month!==o.month?` · `+t(Te(e.month)):``}</small>
      </div></div>
      <div class="management-flavor-item-footer"><span class="${e.portions?`management-good`:`management-unavailable`}">На полке ${n(e.portions)} порц.</span>
        ${a?`<span class="management-flavor-requested">Просили сегодня</span>`:``}</div>
      ${v(e,`+ `+n(e.pack)+` порц. за `+r(e.price))}
      ${!e.available&&e.reason?`<small>${t(e.reason)}</small>`:``}
    </article>`},E=({profiles:e,exact:i,count:a})=>i===a?``:e.map(e=>{let i=[...p.values()].filter(t=>t.profile===e&&!t.unavailableForMix),o=f.filter(({flavor:t,profiles:n})=>t&&n.includes(e)).reduce((e,t)=>e+t.exact,0),s=i.reduce((e,t)=>e+t.portions,0)-o,c=i.filter(({available:e})=>e).toSorted((e,t)=>e.price-t.price)[0];return`<div class="management-flavor-hint"><small>${t(i[0]?.taste??`Сезонный аромат`)} · ${n(s)} порц. для микса</small>
        ${s<a&&c?v(c,c.name+` · `+r(c.price)):``}</div>`}).join(``),D=e=>{let i=p.get(e.flavor),a=`${n(e.exact)} из ${n(e.count)}`;return`<li class="management-flavor-request" data-mix-request="${t(e.id)}"
      data-ready="${e.exact===e.count}">
      <div class="management-title-row"><strong>${e.local?`Любимый аромат района`:we[e.id]}</strong><span>Попадания · ${a}</span></div>
      <p><q>${t(e.voice)}</q></p>
      <p class="management-request-target">${t(O({...i??{},...e}))}</p>
      <small>${t(e.strengthName)} по крепости</small>
      ${i&&e.exact<e.count?b(i.id,e.count-e.exact)+v(i,`+ `+n(i.pack)+` порц. за `+r(i.price)):``}
      ${e.id===`season`?E(e):``}
    </li>`};return`<section class="management-list" aria-label="Полка ароматов">${a}
    <article class="panel management-card management-shelf-overview">
      <div class="management-title-row"><h2 tabindex="-1" data-shelf-heading>Полка ароматов</h2><span>${t(o.season)}</span></div>
      ${i([`Бренды`,n(o.totalBrands)],[`Места на полке`,`${n(o.totalFlavors)} / ${n(o.capacity)}`],[`Порции`,n(o.totalPortions)])}
      <p class="management-shelf-income" data-shelf-income>
        <strong>Точные заказы по прогнозу · ${n(l)} из ${n(u)}</strong>
        ${d?.rate?`<span>За выбор ароматов · ${r(d.rate)} сверху за каждый точный заказ. Прогноз ${r(d.revenue)}.</span>`:`<span>Добавь разные ароматы, чтобы получать доплату за точные заказы.</span>`}
      </p>
      <ul class="management-stock-strip" aria-label="Бренды на полке">${g.map(({name:e,tone:r,inStock:i})=>`<li data-stocked="${i>0}">${w(r)}<strong>${t(e)}</strong>
          <small>${n(i)} ${Ce[Se.select(i)]}</small></li>`).join(``)}</ul>
      <p>Покупку сразу списываем из кассы. На сезонный микс уходят две порции разных ароматов.</p>
      <a class="button secondary" href="#management/supply/order">${o.recommendation?`Закупка под гостей`:`Оформить заказ табака`}</a>
      ${m.length?`<details class="management-fold" data-unavailable-stock>
        <summary>Недоступные остатки · ${n(m.length)}</summary>
        <p>Эти ароматы занимают места на полке и не участвуют в миксах.${h?` Списание доступно после смены.`:``}</p>
        ${m.map(r=>`<details class="management-fold">
          <summary>${t(O(r))} · ${n(r.portions)} порц.</summary>
          <p>${t(r.reason)}</p>
          ${h?``:`<p>Списать весь остаток и освободить одно место? Порции и деньги вернуть нельзя.</p>
          <button type="button" class="button secondary" data-action="management-flavor-discard"
            data-location="${t(e.locations.activeId)}" data-item="${t(r.id)}" data-portions="${r.portions}">
            Списать ${n(r.portions)} порц. без возврата</button>`}
        </details>`).join(``)}
      </details>`:``}
      ${_.length?`<details class="management-fold" data-district-favorites>
        <summary>Что чаще заказывают в этом районе</summary><ul class="management-forecast-mixes">
          ${_.map(e=>`<li data-district-flavor="${t(e.id)}"><div><strong>${t(O(e))}</strong>
            <small>На полке ${n(e.portions)} порц.</small></div>${v(e,`+ `+n(e.pack)+` порц. за `+r(e.price))}</li>`).join(``)}
        </ul></details>`:``}
      ${s&&(s.targetSlots||s.appearance)?`<details class="management-fold" data-shelf-expansion${o.totalFlavors>=o.capacity-2?` open`:``}>
        <summary>${s.targetSlots?`Расширить полку`:`Установленный стеллаж`}</summary>
        <div class="management-card">${s.appearance?`<p>${t(s.appearance)}</p>`:``}
          ${s.targetSlots?`<p>Мест для ароматов ${n(o.capacity)} → ${n(s.targetSlots)}.</p>
            ${s.available?`<button type="button" class="button secondary" data-action="management-upgrade"
              ${he(e,s,t)}>Расширить за ${r(s.cost)}</button>`:`<p>На расширение нужно ${r(s.cost)}.</p>`}`:``}
          ${s.appearance?`<a class="management-back" href="#room/business/walk">Посмотреть в зале ›</a>`:``}
        </div></details>`:``}
    </article>
    ${Me(o.signature,[...p.values()].filter(e=>e.portions>0&&!e.unavailableForMix),h,{e:t,count:n,money:r})}
    ${Ae(e,{e:t,count:n})}
    ${C?`<article class="panel management-card" data-booking-flavor-shelf>
      <h2 tabindex="-1">Заказ к брони ${x.today?`на сегодня`:`на завтра`}</h2>
      <p>${t(x.name)} просит «${t(O(S))}».</p>
      ${x.flavor.held?`<p class="management-good">Порция отложена для стола.</p>`:S.portions?`<p>На полке ${n(S.portions)} порц.</p>`:b(S.id,1)+(v(S,`+ `+n(S.pack)+` порц. за `+r(S.price))||`<p>${t(S.reason)}</p>`)}
    </article>`:``}
    <section class="panel management-card management-flavor-requests" aria-labelledby="management-flavor-requests">
      <h2 id="management-flavor-requests" tabindex="-1">Гости просят на эту смену</h2>
      ${f.length?`<ul>${f.map(D).join(``)}</ul>`:`<p>На этот вечер нет запросов.</p>`}
    </section>
    <div class="management-section-heading"><h2>Подборка месяца</h2><p>${t(Te(o.month))}</p></div>
    ${je(o.tasting,o.month,{e:t,count:n,money:r,jar:w})}
    ${o.drops.map(e=>T(e,!0)).join(``)}
    ${g.length?`<div class="management-section-heading"><h2>Ароматы на полке</h2>
      <a class="management-back" href="#management/supply/order/stocked">Найти на полке · ${n(o.totalFlavors)} ›</a></div>`:``}
    ${g.map(({id:e,name:r,tone:i,flavors:a,inStock:o})=>`<details class="panel management-card management-flavor-brand"
      data-flavor-brand="${t(e)}">
      <summary>${w(i)}<strong>${t(r)}</strong><small>${n(o)} на полке</small></summary>
      <div class="management-flavor-grid">
        ${a.filter(({portions:e})=>e>0).toSorted((e,t)=>t.portions-e.portions).slice(0,8).map(e=>T(e)).join(``)}
      </div><a class="management-back" href="#management/supply/order">Поиск по всему каталогу ›</a>
    </details>`).join(``)}
  </section>`}function Pe(e,{count:t,money:n}){return e?`<aside class="panel management-card management-table-repair" data-table-repair>
    <h2>Столик повреждён</h2>
    <p>Закрыто ${t(e.seats)} места. После ремонта они вернутся в прогноз.</p>
    ${e.available?`<button type="button" class="button primary" data-action="management-fix-table"
      data-total="${e.price}">Починить за ${n(e.price)}</button>`:`<p class="management-unavailable">Для ремонта нужно ${n(e.price)}.</p>`}
  </aside>`:``}function Fe(e,{e:t,count:n,money:r,signedMoney:i,metrics:a,supplyTabs:o}){let{current:s,coal:c,stoves:l,coals:u,damage:d,spare:f,risks:p}=e.station,{serving:m}=e.forecast,h=e=>a([`Подача`,n(e.minutes)+` мин`],[`С опозданием`,n(e.late)],[`Довольны`,n(e.liked),`good`],[`Прибыль`,i(e.profit),e.profit>=0?`good`:`bad`]),g=(e,n)=>e.installed?`<p class="management-good">Установлена</p>`:e.available?`<button type="button" class="button primary" data-action="management-stove" data-item="${t(e.id)}"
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
    ${Pe(d,{count:n,money:r})}
  </section>`}const Ie=e=>Math.max(-2,Math.min(3,e)),Le=e=>!!(e.liveClock||e.service||e.complaint),Re=[`kept`,`broken`,`absence`,`cover`,`unknown`],ze=e=>e.outcome===`kept`?e.choice===`pair`?2:1:e.outcome===`broken`?-1:0,Be=e=>Ie(e.trust+ze(e))-e.trust,Ve=e=>e.staff.filter(e=>e.hired),He=(e,t)=>Ve(e).filter(e=>e.name===t).length===1,Ue=[`mila`,`artem`,`nika`,`dana`,`timur`,`vera`];function We(e,t,n){let{memberIds:r,members:i}=t?.staffing??{};return n?Array.isArray(r)?r.includes(n.id):Array.isArray(i)?i.includes(n.name)?Ue.includes(n.id)&&He(e,n.name)?!0:null:!1:null:null}function Ge(e,t,n){return t.id===`absence`&&(t.employeeId?t.employeeId===n.id:t.staff===n.name&&He(e,n.name))}function Ke(e,t,n){let{staff:r,guest:i,table:a,seat:o,visitorId:s,dispatchIssue:c}=t??{},l=e?.staffing?.memberIds;return!!(r?.id&&r.id===n.id&&r.name&&r.name===n.name&&r.role&&r.role===n.role&&t.choice===n.id&&typeof i==`string`&&i&&typeof s==`string`&&s&&Number.isInteger(o)&&o>=0&&Math.floor(o/2)===a&&t.moment===`service-`+c&&Number.isFinite(t.at)&&Array.isArray(l)&&l.filter(e=>e===n.id).length===1&&[`late`,`heat`,`remake`,`unhappy`].some(e=>c===e+`/`+s)&&e.floorDecisions.filter(e=>e?.dispatchIssue===c).length===1)}function qe(e,t,n){let r=e.lastShift;if(!r||!Number.isSafeInteger(t)||t<1||t!==e.shifts||r.number!==t||Le(e)||!Array.isArray(r.floorDecisions)||!Number.isSafeInteger(n)||n<0)return null;let i=r.floorDecisions[n];if(!i?.dispatchIssue||!i.staff?.id||!Array.isArray(e.staff))return null;let a=e.staff.filter(e=>e?.hired&&e.id===i.staff.id);if(a.length!==1||!Ke(r,i,a[0]))return null;let[o]=a,s=i.dispatchIssue.split(`/`)[0],c=null,l;for(let n of Array.isArray(e.journal)?e.journal:[]){if(!Number.isSafeInteger(n?.number)||n.number<=(c??0)||n.number>=t||!Array.isArray(n.floorDecisions))continue;let e=n.floorDecisions.findLast(e=>typeof e?.dispatchIssue==`string`&&e.dispatchIssue.startsWith(s+`/`)&&Ke(n,e,o));e&&(c=n.number,l=e)}let u=e=>s===`late`&&Number.isFinite(e?.orderAdvancedMs)&&e.orderAdvancedMs>0?Math.round(e.orderAdvancedMs/1e3):0,d=u(i),f=u(l),p=d&&f?`Раньше плана на ${d} с. В смену №${c} — на ${f} с.`:d?`Заказ приняли на ${d} с раньше плана.`:i.likedDelta>0?`Гость снова доволен.`:``,m={late:`Заказ`,heat:`Замена угля`,unhappy:`Просьба гостя`,remake:`Переделка`}[s],h=o.character;return{person:o,decision:i,task:m,reply:o.id===`artem`?`Я отмечаю, кто ждёт дольше всех. Продолжим так завтра?`:o.id===`timur`?`Люблю, когда можно подойти и поговорить. Дашь мне время на такие обходы?`:h?.mood===`aggressive`?`Я сразу перехожу к делу. Больше всего мешает, когда двое берутся за один стол.`:h?.mood===`friendly`?`Сначала спрашиваю, всё ли хорошо. Так проще заметить, кому ещё нужна помощь.`:h?.effort===`lazy`?`Мне удобнее закончить один вызов и только потом брать другой.`:o.roleId===`manager`?`Пока я в зале, можно спокойно распределить остальные вызовы.`:`Сверяю номер стола с заказом. Тогда можно не тратить время на поиски.`,prior:c,shift:t,index:n,outcome:p}}function Je(e,t,n){if(n.outcome||n.shift>e.shifts)return n;let r=e.lastShift?.number===n.shift?e.lastShift:e.journal?.find(e=>e.number===n.shift),i=n.choice===`pair`?Ve(e).find(e=>e.id===n.partner):null,a=r?.staffing?.events??[],o=We(e,r,t),s=n.choice===`pair`?We(e,r,i):!0,c;return c=a.some(n=>Ge(e,n,t)||i&&Ge(e,n,i))?`absence`:o===null||s===null?`unknown`:n.choice===`rest`&&o&&a.some(n=>n.id===`absence`&&n.replacement===t.name&&He(e,t.name))?`cover`:(n.choice===`rest`?!o:o&&s)?`kept`:`broken`,{...n,outcome:c}}const Ye={mila:[`Я помню, кто любит окно, а кому мешает свет. Доверишь мне сегодня список гостей?`,`Хочу встречать постоянных гостей без списка. Давай попробуем, а после закроемся и сравним записи?`],artem:[`Три заказа одновременно — и всё в голове. Можно сегодня разложить карточки вдоль стойки по порядку?`,`У меня появилась система меток для заказов. Покажу её остальным, если выйду сегодня.`],nika:[`Я замечаю, когда за столом ищут глазами официанта. Хочу сама вести дальний ряд. Как решим?`,`Договоримся о знаке рукой? Если столик ждёт, сразу подхвачу заказ.`],dana:[`Если две брони придут разом, я разведу их по времени. Кто у дверей сегодня?`,`Попробую заранее разбить очередь на небольшие компании. Хочешь проверить вместе?`],timur:[`Люблю, когда есть время поговорить с гостем о любимых ароматах. Где я сегодня?`,`Есть идея для постоянных гостей. Дай мне время на разговор до первого заказа.`],vera:[`Я обхожу полный зал по кругу. Так ни один стол не останется без внимания. Выхожу?`,`Хочу научить кого-нибудь из команды моему маршруту. Сегодня получится?`]},Xe={host:`Кто сегодня встречает гостей у входа?`,master:`Сегодня доверишь мне заказы у стойки?`,waiter:`Кто сегодня возьмёт дальние столики?`,manager:`Нужен кто-то, кто спокойно разберёт сложные вопросы в зале. Возьмусь?`,cook:`Хочу сверить очередь на кухне с залом. Работаю сегодня?`};function Ze(e){let t=e.character??{};return t.mood===`aggressive`?`Я говорю прямо. Если перегну палку, дай знак.`:t.effort===`lazy`?`Я лучше работаю, когда могу спокойно закончить одно дело за раз.`:t.mood===`friendly`?`Хочу, чтобы у людей осталось тёплое воспоминание о нас.`:`Хочу заранее знать, на что рассчитывать.`}function Qe(e,t,n){let r=e.lastShift,i=r?.staffing?.events??[],a=He(e,t.name),o=We(e,r,t),s=`После смены №`+r?.number,c=i.find(e=>e.employeeId?e.employeeId===t.id:a&&e.staff===t.name);if(c?.id===`absence`)return[s,`У меня сорвался выход. Могу вернуть доверие делом или пока остаться в резерве. Как решим?`];if(o&&a&&i.some(e=>e.id===`absence`&&e.replacement===t.name))return[s,`В прошлый раз пришлось выйти на подмену. Давай теперь заранее договоримся про мой график.`];if(o&&c?.id===`conflict`)return[s,`Из-за моего резкого ответа спор услышал весь зал. Дашь мне шанс всё исправить?`];if(o&&c?.id===`shortage`)return[s,`Касса не сошлась. Хочу ещё раз пройтись по чекам вместе. Рассчитываешь на меня сегодня?`];if(r?.training?.staff===t.id)return[s,`Курс позади. Давай проверим на смене, чему удалось научиться?`];let l=r?.floorDecisions?.find(e=>e.moment===`trainee-table`&&e.staff?.id===t.id&&e.staff.name===t.name&&o!==!1);if(l&&o&&a&&r.adaptedStaff?.includes(t.name))return[s,`Теперь я здесь как дома. Хочу показать следующему новичку, как найти столик. Возьмёшь меня в смену?`];if(l?.choice===`tags`)return[s,`По номеркам легко сверять заказ. Можно сегодня мне показать их остальным?`];if(l?.choice===`team`)return[s,`С тем столиком помогла команда. Выйду ещё раз и попробую без подсказки?`];if(l?.choice===`lead`)return[s,`Спасибо за подсказку. В этот раз я поведу, а ты проверишь маршрут. Договорились?`];if(o&&r.floorDecisions?.some(e=>e.staff?.id===t.id&&e.coached))return[s,`Спасибо за подсказку в зале. Можно на этот раз попробовать самостоятельно?`];if(o&&a&&r.adaptedStaff?.includes(t.name))return[s,`Теперь я здесь как дома. Хочу помочь кому-нибудь из новичков. Договоримся о смене?`];if(n<0)return[`Вернуть доверие`,`Мне важно, чтобы слова совпадали с графиком. Скажи честно, что будет сегодня?`];if(n===1)return[`Первое доверие`,`Ты держишь слово. `+(Xe[t.roleId]??`Какие планы на вечер?`)];let u=Ue.includes(t.id)?Ye[t.id][Number(n>=2)]:(n>=2?`С тобой можно говорить открыто. `:Ze(t)+` `)+(Xe[t.roleId]??`Какие планы на вечер?`);return[n>=2?`По душам`:t.onDuty?`Перед открытием`:`Из резерва`,u]}function $e(e){let t=e.lastShift;if(!Number.isSafeInteger(t?.number)||t.number<1||t.number!==e.shifts||Le(e))return null;let n=t.floorDecisions?.find(e=>e.moment===`trainee-table`);if(!n?.staff?.id||!n.guest||![`lead`,`tags`,`team`].includes(n.choice))return null;let r=e.staff?.find(e=>e.hired&&e.id===n.staff.id&&e.name===n.staff.name);if(!r||We(e,t,r)===!1)return null;let{worked:i,goal:a}=r.adaptation??{},{capacity:o}=t,{seat:s,guest:c,choice:l}=n;if(!Number.isSafeInteger(i)||!Number.isSafeInteger(a)||i<1||i>a||a<1||!Number.isSafeInteger(o)||o<3||!Number.isSafeInteger(s)||s<0||s>=o)return null;let u=Math.floor(s/2)+1,d=Math.ceil(o/2),f=Math.max(1,Math.min(u-1,d-2)),p=e=>e*2>o?String(o):2*e-1+` и `+2*e,m=l===`tags`,h=m?`Подпишу столик №`+u+`. Какие места на номерке?`:`В заказе место №`+(s+1)+`. К какому столику подойти?`,g=Array.from({length:Math.min(3,d)},(e,t)=>{let n=f+t;return{table:n,label:m?p(n):`№`+n,hint:`Столик №`+n+` · `+(2*n>o?`место `:`места `)+p(n)+`. Попробуй ещё.`}}),_={mila:`Лицо, имя, столик. Теперь всё на месте!`,artem:`На карточке обведу столик. Место оставлю в углу.`,nika:`Поворот запомнила. Оттуда и стойку видно!`,dana:`Проставлю места и на листе брони.`,timur:`Успею и заказ донести, и поздороваться.`,vera:`Добавлю этот столик в свой круг.`},v=Object.hasOwn(_,r.id)?_[r.id]:r.character?.mood===`aggressive`?`Теперь ясно. Дальше без подсказок!`:r.character?.effort===`lazy`?`Один раз запишу и больше не запутаюсь.`:`Если кто-то запутается, я подскажу.`;return{person:r,guest:c,choice:l,table:u,seat:s+1,question:h,options:g,reply:v,coached:l===`lead`&&n.coached===!0}}function et(e){if(!e||e.length>512)return null;try{let t=JSON.parse(e);if(!Number.isSafeInteger(t.shift)||t.shift<1||!Number.isInteger(t.trust)||t.trust!==Ie(t.trust)||![`work`,`rest`,`pair`].includes(t.choice)||t.choice===`pair`&&(typeof t.partner!=`string`||!t.partner||t.partner.length>120)||t.outcome!==void 0&&!Re.includes(t.outcome))return null;let n=t.previous,r=n&&n.shift===t.shift-1&&n.shift>0&&Re.includes(n.outcome)&&Number.isInteger(n.trust)&&n.trust===Ie(n.trust)&&[`work`,`rest`,`pair`].includes(n.choice)?{shift:n.shift,choice:n.choice,trust:n.trust,outcome:n.outcome}:null;return{shift:t.shift,trust:t.trust,choice:t.choice,...r?{previous:r}:{},...t.choice===`pair`?{partner:t.partner}:{},...t.outcome?{outcome:t.outcome}:{}}}catch{return null}}function tt(e,t,n,r=()=>localStorage){let i=t.locations?.activeId;if(!e||!i||!n.hired||!n.id||!Number.isSafeInteger(t.shifts))return null;let a=`night:staff:1:`+JSON.stringify([e,i,n.id]),o,s,c=``;try{o=r().getItem(a);let e=et(o);if(o!==null&&!e&&(c=`Прошлый разговор не удалось прочитать. Можно договориться заново.`),e&&(s=Je(t,n,e),s!==e&&r().getItem(a)===o)){let e=JSON.stringify(s);r().setItem(a,e),o=e}}catch{c=`Память устройства недоступна. Договорённость не сохранится.`}let l=s?Be(s):0,u=(s?.trust??0)+l,d=!!(s&&!s.outcome),f=!!(s&&s.shift>t.shifts+Number(d)),p=d?Ve(t).find(e=>e.id===s.partner):Ve(t).filter(e=>e.roleId!==n.roleId).sort((e,t)=>Number(t.onDuty)-Number(e.onDuty))[0],m=d||f||Le(t)?[]:[`work`,`rest`,...u>0&&p?[`pair`]:[]],h=()=>r().getItem(a)===o;function g(e){if(!m.includes(e)||Le(t))return`Разговор уже закончился.`;let n={shift:t.shifts+1,choice:e,trust:u,...e===`pair`?{partner:p.id}:{}};if(s?.outcome&&s.shift===t.shifts){let{shift:e,choice:t,trust:r,outcome:i}=s;n.previous={shift:e,choice:t,trust:r,outcome:i}}try{return h()?(r().setItem(a,JSON.stringify(n)),``):`Ответ уже изменился в другой вкладке.`}catch{return`Устройство не сохранило ответ. Проверь доступ к памяти.`}}return{key:a,person:n,record:s,partner:p,pending:d,ahead:f,current:h,choices:m,choose:g,trust:u,delta:l,error:c,scene:Qe(t,n,u)}}const Y=(e,t,...n)=>({pick:e,turn:t,options:n}),X=(e,t,n,r)=>({reply:e,stamp:t,ending:n,recall:r}),Z=(e,t,...n)=>({title:e,intro:t,routes:n}),nt={mila:Z(`Стол у окна`,`Седьмой столик люблю за свет. А наша постоянная гостья села туда и весь вечер щурилась. На моей схеме возле семёрки сердечко. Стереть?`,Y(`Оставь сердечко, спросим гостью`,`Она ответила. Ей нравятся фары за стеклом, только в сумерках от них устают глаза. Что рисуем?`,X(`Добавим месяц рядом`,`Месяц`,`Возле сердечка появился тонкий месяц. Теперь я знаю, когда предложить место у окна.`,`Семёрку держу для поздних гостей. Помнишь наш месяц?`),X(`Дадим ей самой поставить знак`,`Светлячок`,`На обратной стороне схемы гостья нарисовала светлячка. Будет показывать его, когда захочет к окну.`,`Сегодня буду спрашивать. Тот светлячок многому меня научил.`)),Y(`Сотри и посмотри с её места`,`Вот оно! В окне отражается наша лампа. Я вижу две стойки и ни одной улицы.`,X(`Повернём лампу к стене`,`Тёплый круг`,`Свет лёг круглым пятном на стену. Со стула впервые видно улицу целиком.`,`Лампу у семёрки проверю лично. С тех пор всегда сажусь на место гостя.`),X(`Развернём стул наискосок`,`Пол-оборота`,`Стул скрипнул, блик исчез. Рисую на схеме стрелку, чтобы другие тоже догадались.`,`Моя стрелка у семёрки на месте. Теперь замечаю даже угол стула.`))),artem:Z(`Карточка без номера`,`У меня всё по порядку, а на дне лотка лежит карточка без номера. Только три косые черты. Кажется, это мой почерк.`,Y(`Вспомним, что было на стойке`,`Три чашки для своих после закрытия. Точно! Хотел угостить ребят чаем, а сам про них забыл.`,X(`Заварим сейчас`,`Три чашки`,`Поставили три чашки на край стойки. Впервые мне не захотелось смотреть на часы.`,`Для наших трёх чашек место оставлю, как тогда.`),X(`Сделай из неё закладку`,`Закладка`,`Вложил карточку в конец стопки. Дойду до неё и позову всех на чай.`,`До закладки далеко, но теперь и про своих помню.`)),Y(`Спроси команду про метки`,`Оказалось, у нас трое так отмечают разное. Я считаю порции, остальные — столы и минуты.`,X(`Покажи свою систему`,`Шифр стойки`,`Нарисовал образец на крышке лотка. Объяснять оказалось приятнее, чем спорить.`,`Я готов ещё раз показать свой шифр стойки.`),X(`Пусть каждый придумает значок`,`Три знака`,`Стол, песочные часы и чашка. Три рисунка поместились на одной карточке.`,`Помнишь наши три знака? Люблю, когда у каждого есть голос.`))),nika:Z(`Тихий сигнал`,`От дальней стены машу рукой. Кто-то здоровается в ответ, а мне всего-то нужна помощь с подносом.`,Y(`Придумай свой жест`,`Коснусь пальцами плеча. Поднос в другой руке. А как понять, что меня заметили?`,X(`Я кивну в ответ`,`Кивок`,`Попробовали через весь зал. Один кивок, и мне уже не хочется торопиться.`,`Если коснусь плеча, жду твоего кивка.`),X(`Коллега повторит жест`,`Зеркало`,`С двух концов зала коснулись плеча одновременно. Как будто смотрю в зеркало.`,`У меня теперь есть своё зеркало на другом конце зала.`)),Y(`Найдём точку, где тебя видно`,`У колонны видно стойку, но стоит кому-то встать у двери — и меня снова не видно.`,X(`Проверим проход по центру`,`Просвет`,`Два шага к центру, и вся стойка как на ладони. Даже с полным подносом удобно.`,`Если понадобится помощь, шагну в наш просвет.`),X(`Позови меня постоять у двери`,`Пост у двери`,`Поменялись местами, и стало ясно, почему меня не замечали. Теперь встречаемся у двери.`,`Спасибо, что тогда поменялись местами. Загляни к двери ещё.`))),dana:Z(`Две брони`,`Смотрю на лист перед завтрашним вечером. Две компании просят один диван на одно время. По телефону обе сказали «мы ненадолго».`,Y(`Сначала уточним время`,`Одни ждут поезд, другие встречают друзей с вокзала. Между ними ровно десять минут.`,X(`Начерти две полосы времени`,`Две полосы`,`На листе две ровные полоски. В промежутке хватит места даже на короткий перерыв.`,`До открытия сверю полосы времени. Люблю видеть весь вечер сразу.`),X(`Отметь время отправления`,`Билет`,`В углу листа рисую маленький билет. Напомню гостям о поезде, когда буду провожать.`,`Маленький билет на листе напоминает мне, что у гостей свои планы.`)),Y(`Узнай, зачем им этот диван`,`Одним нужна розетка, другим — тишина. Есть свободный угол у сцены.`,X(`Проверь розетку в углу`,`Заряд`,`Телефон загорелся. Первая компания рада углу у сцены, вторая забирает диван.`,`После той истории даже зарядку ношу с собой.`),X(`Уточни, будет ли музыка`,`Пауза`,`На сцене весь вечер тихо. Второй компании там даже уютнее, чем на диване.`,`Теперь сперва загляну в афишу, как тогда с двумя бронями.`))),timur:Z(`Запах каникул`,`Гость попросил вспомнить аромат его каникул. У меня целая тетрадь названий, но такого там нет.`,Y(`Спроси, где он просыпался`,`У бабушки на веранде. За окном сад, а на столе что-то остывает. С чего продолжить?`,X(`Расспроси про сад`,`Сад`,`Оказывается, он собирал смородину. Рядом с новой записью рисую резной лист.`,`После того смородинового листа часто начинаю разговор с сада.`),X(`Расспроси про завтрак`,`Пирог`,`Вспомнил яблочный пирог с корицей. В тетради появилась первая страница с рисунком еды.`,`Теперь, как с тем пирогом, ищу за словами целую историю.`)),Y(`Дай ему тетрадь и карандаш`,`Нарисовал костёр и кружку. Напротив оставил пустой квадрат для меня.`,X(`Нарисуй свой любимый аромат`,`Две истории`,`Рядом с кружкой рисую мандарин. Сидим и спорим, у кого каникулы были длиннее.`,`Хочешь, сегодня и твой рисунок добавим к тому мандарину?`),X(`Предложи дать рисунку имя`,`Июль`,`«Июль после дождя». Название осталось в квадрате. Гость просил сохранить этот лист.`,`Страница про июль со мной. Иногда одного названия хватает.`))),vera:Z(`Слепой угол`,`Я хожу по кругу и всегда успеваю. А когда показываю путь новичку, он теряет из виду столик за колонной.`,Y(`Дай новичку провести тебя`,`Теперь вижу! На первом повороте я уже знаю, куда смотреть, а у него прямо перед глазами яркая вывеска.`,X(`Пусть начнёт за колонной`,`Обратный круг`,`Пошли с конца, и на этот раз он сам повёл меня к последнему столу.`,`Помнишь обратный круг? Теперь начинаю обучение с него.`),X(`Назови ориентир у стола`,`Маяк`,`Виден краешек синей вазы. Договорились звать её маяком.`,`Сегодня проверю, виден ли наш синий маяк.`)),Y(`Нарисуй маршрут на салфетке`,`На бумаге весь зал помещается в ладони. Осталось придумать, как напомнить про дальний стол.`,X(`Поставь точку у колонны`,`Синяя точка`,`Новичок сложил салфетку так, что осталась видна одна синяя точка. Сунул в карман на удачу.`,`Положу ещё пару салфеток с точкой в карман.`),X(`Оставь карту ему для правок`,`Новая тропа`,`Мне вернули салфетку с коротким путём вдоль стены. Теперь у меня самой есть чему учиться.`,`Сегодня хочу проверить нашу тропу вдоль стены.`))),cook:Z(`Последний звонок`,`У окна выдачи висит звонок. Из-за музыки в зале не всегда слышно, когда пора забирать горячее.`,Y(`Попробуй другой ритм`,`Два коротких звона слышно с порога. Как отделим первый заказ от второго?`,X(`Разведём их паузой`,`Такт`,`В тишине между сигналами слышны шаги к выдаче. У кухни появился свой ритм.`,`Помню про наш такт у выдачи.`),X(`Позовём по имени`,`Перекличка`,`Со стороны зала отозвались сразу. Приятно слышать знакомые голоса.`,`Хочу снова позвать всех по имени.`)),Y(`Обойдёмся без звука`,`Есть две яркие салфетки. Видно даже с другого конца зала.`,X(`Сложи их флажком`,`Флаг`,`Когда флажок над окном, к нему уже спешат. Колокольчик пока отдыхает.`,`Флажок готов, можно работать тихо.`),X(`Отметь две зоны выдачи`,`Два окна`,`На одной стороне ждут горячее, на другой — закуски. Хватило двух салфеток.`,`Салфетки для наших двух окон на месте.`))),manager:Z(`Последнее слово`,`В блокноте остался вопрос от команды. Как закончить спор с гостем, если каждый хочет сказать последнее слово?`,Y(`Давай разыграем спор`,`Я сыграю гостя. «Уже второй раз напоминаю про наш стол!» Что ответишь?`,X(`«Слышу вас. Проверю лично»`,`Своя роль`,`Сразу стало легче. Завтра предложу команде тоже побыть на месте гостя.`,`Давай ещё порепетируем роли, когда будет время.`),X(`«Пойдём со мной к столу»`,`Шаг рядом`,`Даже в репетиции легче говорить, когда идёшь рядом. Запишу этот приём.`,`Как и на репетиции, попробую идти рядом с гостем.`)),Y(`Собери ответы команды`,`Одни хотят дать гостю высказаться, другие сразу предлагают решение. Что записать в блокнот?`,X(`Сначала выслушаем`,`Поля`,`На полях появилось место для слов гостя. Начну с них.`,`На полях блокнота оставляю место для гостей.`),X(`По одному решению от каждого`,`Веер`,`Получился целый веер вариантов. Даже у самых тихих нашлось что добавить.`,`Веер идей со мной. Хорошо, когда можно выбирать.`)))},rt={host:`dana`,master:`timur`,waiter:`nika`,manager:`manager`,cook:`cook`};function it(e){if(Object.hasOwn(nt,e.id)&&![`cook`,`manager`].includes(e.id))return nt[e.id];let t=nt[Object.hasOwn(rt,e.roleId)?rt[e.roleId]:`manager`],n=e.character??{},r=n.mood===`aggressive`?`Скажу без обиняков. `:n.effort===`lazy`?`Давай разберём одну вещь. `:n.mood===`friendly`?`Только не смейся, ладно? `:``;return{...t,intro:r+t.intro}}const at={kept:{work:`Спасибо за обещанный выход в смену.`,rest:`Спасибо за обещанный вечер в резерве.`,pair:`Смена в паре получилась, как мы и договаривались.`},broken:{work:`Мне обещали выход, но в списке меня не было.`,rest:`Мы говорили о резерве, а пришлось выйти.`,pair:`Мы договаривались о паре, но вместе не вышли.`},absence:{work:`Из-за срыва выхода наш план на смену не сбылся.`,rest:`О резерве договорились, но выход сорвался.`,pair:`Хотели работать в паре, а выход сорвался.`},cover:{rest:`Вместо обещанного резерва пришлось выйти на подмену.`}},ot=e=>at[e.outcome][e.choice],st=e=>Number.isSafeInteger(e?.shift)&&e.shift>0&&typeof e.outcome==`string`&&Object.hasOwn(at,e.outcome)&&typeof e.choice==`string`&&Object.hasOwn(at[e.outcome],e.choice),ct=e=>e===0||e===1,lt=(e,t,n)=>e.some(e=>e.first===t&&e.second===n),ut=(e,t)=>[0,1].some(n=>!lt(e,t,n)),dt=(e,t)=>st(t)&&t.shift>(e.at(-1)?.shift??0)&&ct(t.first)&&ut(e,t.first),ft=({shift:e,outcome:t,choice:n,first:r})=>({shift:e,outcome:t,choice:n,first:r});function pt(e){let t=[];if(e===null)return{notes:t};if(!e||e.length>1024)return null;let n=JSON.parse(e);if(!Array.isArray(n?.notes)||n.notes.length>4)return null;for(let e of n.notes){if(!dt(t,e)||!ct(e.second)||lt(t,e.first,e.second))return null;t.push({...ft(e),second:e.second})}return Object.hasOwn(n,`active`)?!dt(t,n.active)||Object.hasOwn(n.active,`second`)?null:{notes:t,active:ft(n.active)}:{notes:t}}function mt(e,t,n=()=>localStorage){let r=`night:staff-after:1:`+e.key.slice(14),i,a;try{i=n().getItem(r),a=pt(i)}catch{}if(!a)return{key:r,error:`Альбом на устройстве недоступен. Старые записи оставлены без изменений.`};let{notes:o,active:s}=a,c=o.at(-1);if((s??c)?.shift>t.shifts||e.ahead)return{key:r,error:`Другая вкладка уже видела следующую смену. Обнови игру, чтобы продолжить.`};let l=e.record?.outcome?e.record:e.record?.previous,u=!e.error&&st(l)&&l.shift<=t.shifts&&l.shift>(c?.shift??0)&&o.length<4,d=s??(u?ft(l):null),f=it(e.person),p=e=>f.routes[e.first].options[e.second],m=e=>ct(e)&&(s?!lt(o,s.first,e):ut(o,e)),h=`Ответ изменился в другой вкладке. Сверь записи в альбоме.`;function g(t){if(!d||!m(t))return`Этот вариант уже есть в альбоме.`;let a=s?{notes:[...o,{...s,second:t}]}:{notes:o,active:{...d,first:t}};try{if(!e.current()||n().getItem(r)!==i)return h;let t=JSON.stringify(a);return n().setItem(r,t),n().getItem(r)===t?``:h}catch{return`Ответ не сохранился. Проверь доступ к памяти устройства.`}}return{key:r,notes:o,scene:d,chapter:f,last:c,ending:p,available:m,answer:g}}const ht={kept:`Слово сдержано`,broken:`Планы разошлись`,absence:`Срыв выхода`,cover:`Экстренная подмена`,unknown:`Недостаточно данных`},gt={work:`Выход в смену`,rest:`Резерв`,pair:`Работа в паре`},_t={work:`Тогда готовлюсь к открытию. Проверь, что я в списке.`,rest:`Хорошо, останусь на связи на случай подмены.`,pair:`Договорились. Перед открытием распределим работу.`},vt=e=>e>0?`+`+e:e===0?`0`:`−`+Math.abs(e),yt=e=>[`Сомнение`,`Осторожность`,`Знакомство`,`Симпатия`,`Доверие`,`Взаимопонимание`][e+2],Q=e=>!!(e.liveClock||e.service||e.complaint);function bt({record:e,delta:t}){let n=ht[e.outcome],r={absence:`Выход сорвался, доверие прежнее.`,cover:`Пришлось заменить коллегу. На доверии это не сказалось.`,unknown:`В журнале нет точного состава. Доверие прежнее.`,broken:`«Мы ведь договаривались иначе. Хочу знать, что могу на тебя рассчитывать».`,kept:e.choice===`pair`?`«Спасибо, мы вышли вместе. Теперь у нас свой ритм».`:e.choice===`rest`?`«Спасибо за передышку. Я это запомню».`:`«Спасибо за место в команде. На тебя можно положиться».`}[e.outcome];return`<aside data-talk-outcome="${e.outcome}">
    <strong>Смена №${e.shift} · ${n}</strong>
    <p>${gt[e.choice]}. ${r}</p>${t?`<b>Доверие ${vt(t)}</b>`:``}
  </aside>`}function xt(e,t){return`<button type="button" class="button secondary" data-talk-roster="${t(e.id)}">График · ${t(e.name)}</button>`}function St(e,{person:t,partner:n,record:r},i){let a=r.choice===`pair`,o=r.choice===`rest`?!t.onDuty:t.onDuty&&(!a||n?.onDuty),s=[t,...a&&n?[n]:[]],c=s.map(e=>i(e.name)+(e.onDuty?` в смене`:` в резерве`)).join(`, `);return`<p class="staff-talk-quote">«${_t[r.choice]}»</p>
    <strong>Смена №${r.shift} · ${gt[r.choice]}${a&&n?` · `+i(n.name):``}</strong>
    ${Q(e)?`<p>Зал открыт. Подведём итог после закрытия.</p>`:a&&!n?`<p>Напарника больше нет в этом клубе. Доверие не изменится.</p>`:`<p data-talk-ready="${!!o}">${o?`План совпадает`:`Проверь график`}. ${c}.</p>
          <div class="staff-talk-actions">${s.map(e=>xt(e,i)).join(``)}</div>
          <small>Доверие изменится по итогам смены. Срыв выхода и экстренная подмена без штрафа.</small>`}`}function Ct(e,t){return`<svg viewBox="0 0 124 26" shape-rendering="crispEdges" aria-hidden="true" focusable="false">
    <path fill="#101629" d="M0 0h124v26H0z"/>
    <path fill="#395071" d="M1 0h44v18H1z"/><path fill="#aba3c0" d="M3 11h3V8h4v6h6V6h6v6h3V8h5v5h5v-2h10v7H3z"/>
    <path fill="#23304b" d="M1 14h6v-4h5v4h5V8h7v8h4v-5h7v3h10v4H1z"/>
    <path fill="#ffe1a3" d="M19 11h1v2h-1zM22 9h1v2h-1zM30 13h1v2h-1zM34 4h1v1h-1zM6 4h1v1H6zM9 12h1v1H9z"/>
    <path fill="#11192f" d="M14 0h2v18h-2zM32 0h2v18h-2zM0 16h45v2H0z"/>
    <path fill="#713f48" d="M0 18h124v8H0z"/><path fill="#b7745a" d="M0 18h124v1H0zM1 23h21v1H1zM91 22h28v1H91z"/>
    <path fill="#ffb951" d="M33 3h7v2h2v4h-11V5h2zM36 9h1v9h-1zM33 17h7v1h-7z"/>
    <path fill="#ffe7a0" d="M33 6h3v2h-3zM31 9h11v1h-11zM24 19h23v1H24z"/>
    <path fill="#1e1e32" d="M44 6h36v18H44z"/><path fill="#ca7257" d="M45 6h34v17H45z"/>
    <path fill="#ffc888" d="M47 4h13v1h2v16h-2v-1H47z"/><path fill="#ffe4ab" d="M63 5h2V4h12v16H65v1h-2z"/>
    <path fill="#754346" d="M49 8h9v1h-9zM49 11h8v1h-8zM49 14h5v1h-5z"/>
    ${t===1?``:`<path fill="#754346" d="M66 8h8v1h-8zM66 11h6v1h-6z"/>`}
    ${t===3?`<path fill="#c94a58" d="M71 14h3v1h1v3h-1v1h-3v-1h-1v-3h1z"/>`:``}
    ${[`#ffc66f`,`#83e7c7`,`#ff9289`,`#acc1ff`].map((t,n)=>`<g transform="translate(${83+n*10} 7)">
      <path fill="${n<e?t:`#4d536f`}" d="M2 0h4v1h1v1h1v4H7v1H6v3L4 9l-2 1V7H1V6H0V2h1V1h1z"/>
      <path fill="${n<e?`#fff1be`:`#242b43`}" d="M3 2h2v1h1v2H5v1H3V5H2V3h1z"/></g>`).join(``)}
  </svg>`}function wt(e,t){if(!e)return``;if(e.error)return`<small>${t(e.error)}</small>`;let{chapter:n,notes:r,scene:i,last:a,ending:o}=e;if(!i&&!a)return``;let s=n.routes[i?.first],c=i?s?2:1:3,l=a&&o(a),u=i?`<p>${s?`<small>Твой ответ · ${t(s.pick)}</small>«${t(s.turn)}»`:`«${t(ot(i))} ${t(n.intro)}»`}</p>
      <div class="staff-after-options">${(s?.options??n.routes).map((n,r)=>`<button type="button" data-after-pick="${r}"${e.available(r)?``:` disabled`}>${t(n.reply??n.pick)}
          ${e.available(r)?``:`<small>Уже в альбоме</small>`}</button>`).join(``)}</div>
      <small>${s?`Ответ определит развязку.`:r.length?`Новая смена открыла другой вариант истории.`:`Два решения откроют запись в личном альбоме и изменят следующий разговор.`} Доверие зависит от итога обещания.</small>`:`<strong data-after-stamp>${t(l.stamp)}</strong><p>«${t(l.ending)}»</p>`;return`<section class="staff-after" tabindex="-1" data-after-step="${c}" aria-label="После закрытия">
    ${Ct(r.length,c)}
    ${i&&a&&!s?`<p><small>Развязка №${a.shift} · ${t(l.stamp)}</small>«${t(l.ending)}»</p>`:``}
    <div><small>После закрытия · №${(i??a).shift} · ${i?`Шаг\xA0`+c+`/2`:`Развязка`}</small>
      <strong>${t(n.title)}</strong></div>
    ${u}
    ${r.length?`<details class="staff-notes"><summary>Личный альбом · ${r.length} из 4</summary>
      ${[...r].reverse().map(e=>`<div data-after-note="${e.shift}"><strong>№${e.shift} · ${t(o(e).stamp)}</strong>
        <small>${gt[e.choice]} · ${ht[e.outcome]}</small>
        <p>${t(n.routes[e.first].pick)} → ${t(o(e).reply)}</p><p>«${t(o(e).ending)}»</p></div>`).join(``)}
      <small>${r.length===4?`Все развязки собраны.`:`Другие развязки открываются после следующих обещаний с известным итогом.`}
        Альбом хранится в этом браузере.</small></details>`:``}
  </section>`}function Tt(e,n,r){if(!n.dispatchIssue)return``;let i=qe?.(e,e.lastShift?.number,e.lastShift?.floorDecisions?.indexOf(n));if(!i)return``;let{person:a,task:o,prior:s,shift:c,index:l}=i,u=s?`Похожий вызов в смену №${s}`:o+` · столик `+(n.table+1);return`<a class="call-reply" data-call-reply href="#management/team/call/${c}/${l}">
    ${t(a,e.uniform?.current?.id)}
    <span><b>${r(a.name)}</b><small>${r(u)}</small>Обсудить смену ›</span></a>`}function Et(e,t){let{task:n,decision:r,shift:i,prior:a,outcome:o}=e;return`<aside data-call-memory>
    <a class="management-back" href="#management/report">‹ Итоги смены №${i}</a>
    <strong>${n} · столик ${r.table+1} · ${t(r.guest)}</strong>
    ${o?`<small>${t(o)}</small>`:a?`<small>Такой вызов уже был в смену №${a}.</small>`:``}</aside>`}function Dt(e,n,r){let{person:i,trust:a,scene:o,choices:s,record:c,partner:l}=n,u={work:[`Рассчитываю на тебя`,`Выйти на смену`],rest:[`Сегодня оставлю в резерве`,`Пропустить смену`],pair:[`Ставлю вас в пару`,`Выйти вместе · `+r(l?.name??``)]},d=e=>Math.min(3-a,e===`pair`?2:1);return`<div class="staff-talk-person" tabindex="-1" data-talk-focus>
      ${t(i,e.uniform?.current?.id)}
      <div><strong>${r(i.name)}</strong><small>${r(i.role)} · ${i.onDuty?`В смене`:`В резерве`}</small>
        <span data-talk-trust="${a}">${yt(a)} · доверие ${vt(a)}</span></div>
    </div>
    ${n.call&&!n.ahead?Et(n.call,r):``}
    ${!n.pending&&c&&!n.ahead?bt(n):``}
    ${wt(n.after,r)}
    ${n.ahead?``:n.pending?St(e,n,r):`
      ${Q(e)?`<p>Поговорите о следующем вечере после закрытия смены.</p>`:`
        <p class="staff-talk-quote"><small>${r(o[0])}</small>${n.after?.last?`<span data-after-recall>«${r(n.after.ending(n.after.last).recall)}»</span>`:``}«${r(o[1])}»</p>
        <strong>Что пообещаешь на смену №${e.shifts+1}?</strong>
        <small>График меняешь сам в карточках сотрудников. За нарушенное обещание доверие снижается на 1, минимум −2.</small>
        <div class="staff-talk-choices">${s.map(e=>`<button type="button" data-talk-choice="${e}">
          <strong>${u[e][0]}</strong><small>${u[e][1]}</small>
          <b>${d(e)?`+`+d(e):`макс.`}</b></button>`).join(``)}</div>
        ${a<=0?`<small>При доверии +1 можно пообещать смену в паре с коллегой другой профессии.</small>`:l?``:`<small>Для работы в паре нужен ещё один сотрудник другой профессии.</small>`}
      `}`}`}function Ot(e,n){let r=$e(e);if(!r)return``;let{person:i,guest:a,choice:o,question:s,options:c,coached:l}=r,{worked:u,goal:d}=i.adaptation,f=o===`tags`?`Номерки`:o===`team`?`Помощь команды`:`Общий маршрут`;return`<section class="staff-lesson" data-trainee-lesson="${o}" aria-label="Разбор с новичком">
    <div class="staff-talk-person">
      ${t(i,e.uniform?.current?.id)}
      <div><small>Разбор · ${f}</small><strong>${n(i.name)}</strong>
        <span>Адаптация · ${u}/${d}${u===d?` · освоено`:``}</span></div>
    </div>
    ${l?`<small>За помощь в зале уже учтён дополнительный шаг адаптации.</small>`:``}
    <p><b>Гость · ${n(a)}</b>«${n(s)}»</p>
    <div class="staff-lesson-tables">
      ${c.map(({table:e,label:t})=>`<button type="button" data-lesson-table="${e}">
        <svg viewBox="0 0 34 15" width="68" height="30" shape-rendering="crispEdges" aria-hidden="true">
          <path fill="#bd7260" d="M1 4h6v10H1zM27 4h6v10h-6z"/><path fill="#ffa975" d="M2 5h4v5H2zM28 5h4v5h-4z"/>
          <path fill="#804447" d="M8 3h18v9H8zM10 12h2v3h-2zM22 12h2v3h-2z"/>
          <path fill="#ffca82" d="M8 2h18v8H8z"/><path fill="#d47b56" d="M9 3h16v6H9z"/>
          <path fill="#fff5c3" d="M14 0h6v6h-6z"/><path fill="#72394b" d="M15 2h4v1h-4z"/>
          <path class="staff-lesson-mark" fill="#70f9d1" d="M11 7h3v2h2V7h2V5h2V3h3v4h-2v2h-2v2h-2v2h-3v-2h-2V9h-1z"/>
        </svg>${n(t)}</button>`).join(``)}
    </div>
    <p role="status" aria-atomic="true">Места идут парами. У первого столика — 1 и 2.</p>
    <small>Тренировка без таймера. Итог смены и доверие не меняются.</small>
  </section>`}function kt(e,t){let n=e.querySelector(`[data-trainee-lesson]`);if(!n)return;let r=$e(t);if(!r)return;let i=n.querySelector(`[role="status"]`),a=n.querySelectorAll(`[data-lesson-table]`);n.onclick=e=>{let t=e.target.closest(`[data-lesson-table]`);if(!t||n.hasAttribute(`data-solved`))return;let o=r.options.find(e=>e.table===Number(t.dataset.lessonTable));if(o){if(o.table!==r.table){t.dataset.answer=`retry`,i.textContent=o.hint;return}n.setAttribute(`data-solved`,``),t.dataset.answer=`correct`;for(let e of a)e.setAttribute(`aria-disabled`,`true`);i.textContent=`Верно! Столик №`+r.table+` · место №`+r.seat+`. «`+r.reply+`»`}}}function At(e,t,n){let r=t.flatMap(({person:t,record:n,after:r})=>{let i=n?.outcome?n:n?.previous;return i&&i.shift===e.lastShift?.number?[{person:t,record:i,delta:Be(i),after:r}]:[]});return r.length?`<aside class="staff-talk-report"><strong>Обещания команде</strong>
    ${r.map(e=>`<p>${n(e.person.name)} · ${ht[e.record.outcome]} · ${e.delta?`доверие `+vt(e.delta):`без изменений`}
      ${e.after?.scene?`<small>После закрытия · ${n(e.after.chapter.title)}</small>`:e.after?.last?.shift===e.record.shift?`<small>В альбоме · ${n(e.after.ending(e.after.last).stamp)}</small>`:``}</p>`).join(``)}
    <small>Записи на этом устройстве</small><a class="management-back" href="#management/team">Поговорить с командой ›</a>
  </aside>`:``}let jt,Mt;function Nt(e,t,n,r,a={}){kt(e,n);let o=e.querySelector(`[data-staff-talks], [data-staff-promises-report]`);if(!o||!t||!n.locations?.activeId)return;let s=n.staff.filter(e=>e.hired);if(!s.length)return;let c=a.callShift?qe?.(n,a.callShift,a.callIndex):null,l=e=>{let r=tt(t,n,e);return r&&(r.after=mt(r,n)),r&&c?.person?.id===e.id&&(r.call=c,!r.record&&[`Перед открытием`,`Из резерва`].includes(r.scene[0])&&(r.scene=[`После вызова`,c.reply])),r},u=()=>s.map(l).filter(Boolean),d=u();if(!d.length)return;let f=(e,t)=>t===null||t===e.key||t===e.after.key;if(o.hasAttribute(`data-staff-promises-report`)){let t=e=>{o.innerHTML=At(n,e,r),o.hidden=!o.innerHTML},i=e=>{d.some(t=>f(t,e.key))&&t(u())};t(d);for(let t of e.querySelectorAll(`[data-call-reply]`))t.addEventListener(`click`,e=>{Mt=e.detail?{time:e.timeStamp,x:e.clientX,y:e.clientY}:null});return window.addEventListener(`storage`,i),()=>window.removeEventListener(`storage`,i)}let p=JSON.stringify([t,n.locations.activeId]),m=d.find(e=>e.call)??d.find(e=>p===jt?.scope&&e.person.id===jt.id)??d.find(e=>e.after.scene)??d.find(e=>e.pending)??d.find(e=>e.record?.shift===n.shifts)??d[0];o.innerHTML=`<details class="staff-talk"><summary>${Q(n)?`Разговоры команды`:`Поговорить с командой`}<span data-talk-summary></span></summary>
    <div class="staff-talk-book">
      ${d.length>1?`<select aria-label="С кем поговорить" data-talk-select>
        ${d.map(e=>`<option value="${r(e.person.id)}"${e===m?` selected`:``}>${r(e.person.name)} · ${r(e.person.role)}${e.after.scene?` · История`:``}</option>`).join(``)}
      </select>`:``}
      <small>Разговоры и доверие хранятся на этом устройстве отдельно для каждого профиля и клуба. На кассу и показатели смены они не влияют.</small>
      <p role="status" hidden></p>
      <div class="staff-talk-page"></div>
    </div></details>`;let h=o.querySelector(`.staff-talk-page`),g=o.querySelector(`[data-talk-summary]`),_=o.querySelector(`[role="status"]`);function v(e){let{person:t,record:a,pending:s,scene:c,error:l}=m;g.textContent=t.name+` · `+(m.ahead?`Обнови игру`:m.after.scene?`После закрытия · `+m.after.chapter.title:s?`Смена №`+a.shift+` · `+gt[a.choice]:a?ht[a.outcome]:c[0]);let u=o.querySelector(`[data-talk-select] option:checked`);u&&(u.textContent=t.name+` · `+t.role+(m.after.scene?` · История`:``)),_.textContent=e||l||``,_.hidden=!_.textContent,h.innerHTML=Dt(n,m,r),i(h)}function y(e){if(!e.target.matches(`[data-talk-select]`))return;let t=u().find(t=>t.person.id===e.target.value);t&&(m=t,jt={scope:p,id:m.person.id},v())}function b(e){f(m,e.key)&&(m=l(m.person),v(`Разговор обновлён в другой вкладке.`))}let x=c?Mt:null;Mt=null;function S(e){!x||e.detail===0||e.timeStamp<x.time||e.timeStamp-x.time>=350||Math.hypot(e.clientX-x.x,e.clientY-x.y)>24||(e.preventDefault(),e.stopPropagation())}let C=!1,w=!1;async function T(t){let n=t.target.closest(`button`);if(!n||!o.contains(n))return;if(n.hasAttribute(`data-talk-roster`)){let t=[...e.querySelectorAll(`[data-roster-card]`)].find(e=>e.dataset.staffCard===n.dataset.talkRoster);if(!t)return;let r=t.closest(`details`);r&&(r.open=!0),t.focus({preventScroll:!0}),t.scrollIntoView({block:`center`,behavior:`instant`});return}let r=n.hasAttribute(`data-after-pick`);if(!r&&!n.hasAttribute(`data-talk-choice`)||C||n.disabled)return;x=t.detail?{time:t.timeStamp,x:t.clientX,y:t.clientY}:null;let i=m,a=()=>!w&&o.isConnected&&m===i&&h.contains(n),s=()=>a()&&(r?i.after.answer(Number(n.dataset.afterPick)):i.choose(n.dataset.talkChoice));C=!0;let c;try{c=navigator.locks?.request?await navigator.locks.request(i.key,s):s()}catch{c=`Запись недоступна. Попробуй ещё раз.`}finally{C=!1}if(!a())return;m=l(i.person),jt={scope:p,id:m.person.id},v(c);let u=c?_:r&&h.querySelector(`[data-after-step]`)||h.querySelector(`[data-talk-focus]`);c&&(_.tabIndex=-1),u.focus({preventScroll:!0}),u.scrollIntoView({block:r?`start`:`nearest`,behavior:`instant`})}return v(),m.call&&(o.querySelector(`details`).open=!0,o.querySelector(`summary`).setAttribute(`data-call-focus`,``)),e.addEventListener(`click`,S,!0),o.addEventListener(`change`,y),o.addEventListener(`click`,T),window.addEventListener(`storage`,b),()=>{w=!0,window.removeEventListener(`storage`,b),e.removeEventListener(`click`,S,!0),o.removeEventListener(`change`,y),o.removeEventListener(`click`,T)}}function Pt(e,{count:t,money:n}){let{averageProfit:r,occupancy:i}=e;return r==null?``:`<p class="market-performance">${r<0?`Убыток`:`Прибыль`} за смену <strong class="${r<0?`management-bad`:r>0?`management-good`:``}">${n(Math.abs(r))}</strong>${i==null?``:` · Занято ${t(i)}% мест`}</p>`}function Ft(e,{e:t,count:n,money:r},i){let{valuation:a,assets:o,price:s,cash:c,fund:l}=e,{percent:u,base:d,basePercent:f,shifts:p,satisfaction:m,factors:h}=a;return`<details class="market-valuation"><summary>Как сложилась цена</summary>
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
  </details>`}const It=(e,t,{price:n,total:r},i)=>`data-day="${i(e)}" data-location="${i(t)}" data-price="${n}" data-total="${r}"`;function Lt(e,{e:t,count:n,money:r,picture:i,certificateTitle:a,date:o}){let s=e.locations.market;if(!s)return``;let{day:c,location:l,offers:u,sale:d,last:f}=s,p=f?.kind===`sell`&&f.venue===f.recipient;return`<details class="panel management-card venue-market" data-venue-market>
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
        ${Pt(e.valuation,{count:n,money:r})}
        ${Ft(e,{e:t,count:n,money:r},!1)}
        ${e.available?`<button type="button" class="button secondary" data-action="management-market-buy" data-item="${t(e.id)}" ${It(c,l,e,t)} aria-label="Купить «${t(e.name)}» за ${r(e.total)}">Купить</button>`:`<p class="market-unavailable">${t(e.reason)}</p>`}
      </article>`).join(``):`<p>Сегодня предложений нет.</p>`}
    </section>
    ${d?`<section class="market-sale" data-market-sale="${t(d.id)}" aria-labelledby="market-sale-title">
      <h3 id="market-sale-title">Продажа своего клуба</h3><h4>${t(d.name)}</h4>
      ${d.available||d.valuation.base>0?`<p class="market-asking"><span>${d.returnsToGarage?`Касса гаража после продажи`:`К получению`}</span><strong>${r(d.total)}</strong></p>
        ${Pt(d.valuation,{count:n,money:r})}
        ${Ft(d,{e:t,count:n,money:r},!0)}`:``}
      ${d.available?`<button type="button" class="button secondary" data-action="venue-review-sale" aria-haspopup="dialog">Посмотреть условия продажи</button>
        <p data-sale-error role="alert" class="management-risk-text" hidden></p>
        <dialog class="name-dialog market-sale-dialog" data-sale-confirm aria-labelledby="sale-confirm-title" aria-describedby="sale-confirm-impact">
          <h2 id="sale-confirm-title">Продать «${t(d.name)}»?</h2>
          <p class="night-dialog-pane" tabindex="0" id="sale-confirm-impact">${d.returnsToGarage?`Ты вернёшься в пустой гараж. За сам клуб получишь ${r(d.price)}. С учётом остатка денег в кассе гаража будет ${r(d.total)}.`:`Этот филиал уйдёт из твоей сети. Цена клуба · ${r(d.price)}. Вместе с остатком денег в кассу «${t(d.recipientName)}» поступит ${r(d.total)}.`}</p>
          <div class="dialog-actions"><button type="button" class="button secondary" data-action="venue-keep-club" autofocus>Оставить клуб</button>
            <button type="button" class="button primary" data-action="management-market-sell" ${It(c,d.id,d,t)}>Продать за ${r(d.price)}</button></div>
        </dialog>`:`<p class="market-unavailable">${t(d.reason)}</p>`}
    </section>`:``}
    ${s.certificates?.length?`<details class="market-certificates" data-market-certificates><summary>Сертификаты проданных клубов · ${n(s.certificates.length)}</summary>
      <ul>${s.certificates.map(e=>`<li><button type="button" class="button secondary" data-action="management-proof" data-item="${t(e.id)}" data-proof-venue="${t(e.venue)}">
        <strong>${t(a(e.id))}</strong><small>${t(e.name)} · <time datetime="${t(e.day)}">${t(o(e.day))}</time></small></button></li>`).join(``)}</ul>
    </details>`:``}
  </details>`}const Rt=f??(()=>[]),zt=`(max-width: 640px) calc(100vw - 56px), 410px`,Bt=[[`evening`,`Меню и брони`],[`supply`,`Закупки`],[`interior`,`Зал`],[`team`,`Команда`],[`awards`,`Премии`]],Vt={satisfaction:`Сравни отзывы при разных тарифах. Ремонт и подготовленная команда помогают гостям остаться довольными.`,returnRate:`Хорошие отзывы приводят новых постоянных гостей. Проверь, сколько из них побывало в последних сменах.`,margin:`Открой расходы за вечер. Сравни выручку после смены с оплатой команды, поставками и содержанием зала.`},Ht={liked:`Понравилось`,disliked:`Не понравилось`,"turned-away":`Не хватило мест`},Ut={first:`Первый визит`,regular:`Постоянный гость`},Wt={exact:`Подали заказанный аромат.`,substituted:`Подобрали близкий аромат.`,fallback:`Подали другой аромат.`},$=new Intl.DateTimeFormat(`ru-RU`,{month:`short`,day:`numeric`,timeZone:`UTC`}),Gt=new Intl.DateTimeFormat(`ru-RU`,{dateStyle:`long`,timeZone:`UTC`}),Kt=new Intl.DateTimeFormat(`ru-RU`,{month:`long`,year:`numeric`,timeZone:`UTC`}),qt=new Intl.DateTimeFormat(`ru-RU`,{weekday:`short`,day:`numeric`,month:`short`,timeZone:`UTC`}),Jt=[`Пн`,`Вт`,`Ср`,`Чт`,`Пт`,`Сб`,`Вс`],Yt=e=>`#management/awards/visit/`+encodeURIComponent(e),Xt=e=>`#management/awards/visit-player/`+encodeURIComponent(e);function Zt(e,t){let n=Rt(e);if(!n.length||t?.day!==e.day||!e.countedToday||t.shiftFormat?.ranked===!1||!Number.isSafeInteger(t.number)||!Array.isArray(e.countedShifts)||!e.countedShifts.some(e=>e?.day===t.day&&e.number===t.number))return;let{sample:r,criteria:i}=e;if(!Number.isSafeInteger(r?.guests)||r.guests<1||!Number.isSafeInteger(r.liked)||r.liked<0||r.liked>r.guests||!Array.isArray(i)||i.length!==3||!Number.isSafeInteger(t.guests)||t.guests<0||t.guests>r.guests||!Number.isSafeInteger(t.liked)||t.liked<0||t.liked>Math.min(t.guests,r.liked)||![r.regulars,r.profit,r.revenue].every(Number.isFinite)||![`satisfaction`,`returnRate`,`margin`].every(e=>i.some(t=>t?.id===e&&Number.isFinite(t.weight)&&t.weight>0&&Number.isFinite(t.target)&&t.target>0)))return;let a=(t.floorDecisions??[]).filter(e=>Number.isSafeInteger(e?.likedDelta)&&e.likedDelta),o=(e,t)=>t>0?100*e/t:0,s=e=>{let t={satisfaction:o(e,r.guests),returnRate:o(r.regulars,r.guests),margin:o(r.profit,r.revenue)},n=i.reduce((e,{id:n,weight:r,target:i})=>e+r*Math.max(0,Math.min(1,t[n]/i)),0);return Math.round(n*10)/10};return s(r.liked)===r.score?{decisions:a,rivals:n,simulate:e=>{let n=a.reduce((t,n,r)=>t+(e.has(r)?n.likedDelta:0),0),i=Math.max(0,Math.min(t.guests,t.liked-n)),o=r.liked-t.liked+i;return{liked:o,score:e.size?s(o):r.score}}}:void 0}function Qt(e,t,n){let{awards:i,lastShift:a}=e,o=Zt(i,a);if(!o)return``;let{decisions:s,rivals:c}=o,{days:l,score:u,guests:d}=i.sample;return`<section class="city-comparison" data-city-review aria-label="Сравнить с игровыми клубами города">
    <header>${r(`award`)}<strong>Премии · Город</strong><small>Дней · ${n(l)}</small></header>
    <div class="city-windows" aria-hidden="true">
      <i></i><svg width="84" height="42" viewBox="0 0 42 21" shape-rendering="crispEdges">
        <path fill="#ffe2a9" d="M22 1h5v2h2v5h-2v2h-5V8h-2V3h2zM5 4h1v1H5zM35 2h1v1h-1zM14 8h1v1h-1z"/>
        <path fill="#444269" d="M0 9h6V6h5v10h7v-4h3v7h6v-2h3V9h3V7h5v7h4v7H0z"/>
        <path fill="#14172b" d="M0 13h8v4h5v-6h5v8h6v-5h7v4h3v-6h8v9H0z"/>
        <path fill="#fcb070" d="M1 15h2v1H1zM9 10h1v2H9zM15 13h1v1h-1zM27 16h1v2h-1zM35 14h2v1h-2z"/>
      </svg><i></i>
    </div>
    <div role="status" aria-atomic="true">
      <div class="city-scores"><span><small data-city-label>Твой зачёт</small><b data-city-score>${n(u)}</b></span>
        <span><small data-city-name>${t(c[0].name)}</small><b data-city-target>${n(c[0].score)}</b></span></div>
      <strong data-city-gap></strong><small data-city-likes></small>
    </div>
    <label>Игровой соперник
      <select data-city-rival>${c.map((e,r)=>`<option value="${r}">${t(e.name)} · ${n(e.score)}</option>`).join(``)}</select>
    </label>
    ${i.eligible?``:`<small>Место в таблице с ${n(i.minDays)}-го дня.</small>`}
    ${s.length?`<fieldset><legend>Как повлияли решения?</legend>
      <small>Сними галочку, чтобы убрать реакцию гостей.</small>
      ${s.map((e,r)=>`<label><input type="checkbox" checked data-city-pick="${r}">
        <span>${t(e.label??e.title)}<small>${t(e.guest??e.title)}</small></span><b>${e.likedDelta>0?`+`:``}${n(e.likedDelta)}</b></label>`).join(``)}
      <button type="button" class="button secondary" data-city-reset>Вернуть итог · ${n(u)}</button>
    </fieldset><small>Проба не меняет зачёт и кассу.</small>`:`<small>За смену решения в зале не изменили число довольных гостей. В расчёте ${n(d)} гостей.</small>`}
  </section>`}function $t(e,t){let n=e.querySelector(`[data-city-review]`);if(!n)return;let r=Zt(t.awards,t.lastShift);if(!r)return;let i=new Intl.NumberFormat(`ru-RU`),a=e=>n.querySelector(`[data-city-`+e+`]`),o=[...n.querySelectorAll(`[data-city-pick]`)],s=()=>{let e=r.rivals[a(`rival`).selectedIndex]??r.rivals[0],s=new Set(o.flatMap((e,t)=>e.checked?[]:[t])),{score:c,liked:l}=r.simulate(s),u=Math.round((c-e.score)*10)/10;a(`label`).textContent=s.size?`Пробный расчёт`:`Твой зачёт`,a(`name`).textContent=e.name,a(`score`).textContent=i.format(c),a(`target`).textContent=i.format(e.score),a(`gap`).textContent=u?(u>0?`Впереди на `:`Отставание · `)+i.format(Math.abs(u)):`Поровну`,a(`likes`).textContent=`Довольны `+i.format(l)+` из `+i.format(t.awards.sample.guests),n.style.setProperty(`--my-lights`,c+`%`),n.style.setProperty(`--city-lights`,e.score+`%`),n.toggleAttribute(`data-ahead`,u>=0)};n.onchange=s,o.length&&(a(`reset`).onclick=()=>{for(let e of o)e.checked=!0;s()}),s()}function en(e,t,n){if(!n||!Array.isArray(e.journal))return;let{number:r,day:i}=n,a=e.journal.find(e=>e?.number===r&&e.day===i)?.queueReturn;if(a?.day!==i||!Array.isArray(a.members))return;let o=a.members.filter(e=>e?.name===t&&e.seated===!0);if(o.length!==1||!Number.isSafeInteger(o[0].id))return;let s=e.journal.filter(e=>Number.isSafeInteger(e?.number)&&e.number>0&&e.number<r&&e.floorInvitation?.day===i&&Array.isArray(e.floorInvitation.members)&&e.floorInvitation.members.some(e=>e?.id===o[0].id&&e.name===t));if(s.length===1)return s[0].number}function tn(e){let{lastShift:t,regularGuests:n,booking:r}=e;if(!t||t.number!==e.shifts||!Array.isArray(n)||e.liveClock||e.service||e.complaint||!S)return null;let i=[];for(let r of n){let n=S(e,r?.name);n[0]?.number===t.number&&i.push({person:r,visits:n,invited:en(e,r.name,n.find(e=>e.queued))})}if(!i.length)return null;let a=r?.id&&r.day>=e.day&&i.some(e=>e.person.name===r.name)?r:null;if(!a&&!i.some(e=>e.invited||e.visits.length>1))return null;let o=t.guestFeedback?.notes,s=i.length>1&&Array.isArray(o)&&i.find(e=>{let t=e.visits[0];return t.choice&&t.quote&&o.filter(e=>e?.text===t.quote).length===1}),c=t.number%i.length;return{guests:[...i.slice(c),...i.slice(0,c)],request:a,clue:s||null}}function nn(e,t){let n=tn(e);if(!n)return``;let r=n.clue?`Узнай гостя по отзыву`:n.request?n.request.name+(n.request.confirmed?` · стол забронирован`:` просит стол`):`Вспомни прошлые встречи`;return`<details class="management-fold guest-diary" data-guest-diary>
    <summary><span>Знакомые лица · ${n.guests.length}<small>${t(r)}</small></span></summary>
    <div class="guest-book"></div></details>`}function rn({person:e,visits:t,invited:n},r){let i=n&&t.find(e=>e.queued),a=[...t].reverse().map(e=>{let t=e.booked?`По брони`:e.queued?`Из очереди за стол`:e.joined?`В числе постоянных`:`Новая встреча`,a=e.choice?.roomEffect?.label;return`${e===i?`<li data-guest-invitation><b>№${n}</b><div>Приглашение у двери</div></li>`:``}
      <li data-guest-visit="${e.number}"><b>№${e.number}</b><div>${t}${e.joined&&(e.queued||e.booked)?` · теперь среди постоянных`:``}
      ${e.choice?.label?`<small>Твой выбор · ${r(e.choice.label)}${a?` → `+r(a):``}</small>`:``}</div></li>`});return`<strong>${r(e.name)} · визитов в журнале ${e.visits}</strong>
    <ol aria-label="Последние встречи">${a.join(``)}</ol>
    ${e.favorite?.name?`<p>Любимый аромат · ${r(e.favorite.name)}</p>`:``}`}function an(e,t,n){let r=e.querySelector(`[data-guest-diary]`);if(!r)return;let i=r.querySelector(`.guest-book`);r.ontoggle=()=>{if(!r.open||!r.isConnected||i.childElementCount)return;let e=tn(t);if(!e)return;let{guests:a,clue:o,request:s}=e,c=s&&{one:`место`,few:`места`}[new Intl.PluralRules(`ru`).select(s.seats)];i.innerHTML=`${o?`<p class="guest-question"><b>Кто оставил отзыв?</b>
        <q>${n(o.visits[0].quote)}</q></p>`:``}
      ${a.length===1?`<canvas class="guest-solo" width="20" height="20" aria-hidden="true"></canvas>`:`<div class="guest-faces" role="group" aria-label="Гости смены">${a.map(({person:e},t)=>`<button type="button" data-guest-pick="${t}" aria-pressed="false"><canvas width="20" height="20" aria-hidden="true"></canvas>
          ${n(e.name)}</button>`).join(``)}</div>`}
      <div role="status" aria-atomic="true" data-guest-answer></div>
      <div class="guest-card" data-guest-card aria-live="polite"></div>
      ${s?`<a class="guest-request" href="#management/booking" data-guest-booking="${n(s.id)}">
        <span>${n(s.name)} · ${s.confirmed?`бронь подтверждена`:`просит стол`}
        <small>${s.today?`Сегодня`:`Завтра`} · ${n(s.seats)} ${c||`мест`} · К брони</small></span><b aria-hidden="true">›</b></a>`:``}`;let l=[...i.querySelectorAll(`[data-guest-pick]`)],u=i.querySelector(`[data-guest-answer]`),d=i.querySelector(`[data-guest-card]`),f,p=!1,m=e=>{e!==f&&(f=e,l.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(a[n]===e))),d.innerHTML=rn(e,n),p?u.textContent=`Автор отзыва · `+o.person.name:o&&(p=e===o,u.textContent=p?`Верно! Это `+e.person.name+`.`:`Автор отзыва — другой гость. Попробуй ещё.`,u.toggleAttribute(`data-solved`,p)))};a.length===1&&M(i.querySelector(`.guest-solo`),a[0].person.name,`smile`),l.forEach((e,t)=>{let n=a[t];M(e.querySelector(`canvas`),n.person.name,`smile`),e.onclick=()=>m(n)}),o||m(a.find(e=>e.person.name===s?.name)??a[0])}}function on({canInteract:e,favorite:t,guestbook:n},{e:i,count:a}){return!e&&!n?``:`<section class="panel management-card management-room-social" data-player-room-social
      aria-label="${n?`Книга гостей`:`Избранное`}">
    <div class="management-room-social-heading">
      ${n?`<div><h2>Книга гостей</h2>${e?`<p>Оставь залу один анонимный комплимент.</p>`:``}</div>`:``}
      ${e?`<button class="button secondary" type="button" data-action="room-favorite" data-favorite="${t}">
        ${r(`star`)}${t?`Убрать из избранного`:`Сохранить зал`}</button>`:``}
    </div>
    ${n?`<ul class="management-room-reactions" aria-label="Комплименты залу">
      ${n.reactions.map(({id:t,label:r,count:o})=>{let s=`<span>${i(r)}</span><b>${a(o)}</b>`;return`<li>${e?`<button type="button" data-action="room-reaction" data-reaction="${i(t)}"
          aria-pressed="${n.selected===t}">${s}</button>`:`<div>${s}</div>`}</li>`}).join(``)}
    </ul>`:``}
  </section>`}function sn(e,t,{e:n,count:i}){let a=new Set(t.map(({id:e})=>e)),o=e.filter(({id:e})=>!a.has(e)),s=e=>`<ul class="management-player-rooms">${e.map(({id:e,name:t,place:r})=>`<li><a href="${Xt(e)}"><strong>${n(t)}</strong><small>${n(r)}</small><span aria-hidden="true">›</span></a></li>`).join(``)}</ul>`;return`<article class="panel management-card management-room-directory">
    <section aria-labelledby="favorite-rooms-title">
      <h2 id="favorite-rooms-title">${r(`star`)}Избранные залы</h2>
      ${t.length?s(t):`<p>Сохрани понравившийся зал во время визита.</p>`}
    </section>
    <section aria-labelledby="open-rooms-title">
      <h2 id="open-rooms-title">${r(`door`)}Открытые залы</h2>
      ${o.length?s(o.slice(0,6)):`<p>${e.length?`Все открытые залы уже в избранном.`:`Другие игроки пока не открыли залы.`}</p>`}
      ${o.length>6?`<details><summary>Ещё залы · ${i(o.length-6)}</summary>${s(o.slice(6))}</details>`:``}
    </section>
  </article>`}function cn(r,i,{escapeHtml:a,money:d,digits:f,awardBoard:m,russiaBoard:_,awardVisit:y,playerRoom:S,calendarData:w,selectedCalendarDay:T,weekData:E,selectedPlanDay:M,previewBranch:P,staffRole:L,priceTariff:B,inventoryTab:oe,certificateTitle:ce=()=>`Сертификат клуба`}){let V=e=>f.format(e),H=e=>d(e).replace(` ₽`,`\xA0₽`);if(i===`inventory`)return le(r,oe,{e:a,count:V,money:H});let U=!!(r.liveClock||r.service||r.complaint),W=e=>`${e<0?`−`:`+`}${H(Math.abs(e))}`,G=e=>e?`<p data-shift-weather="${a(e.id)}"><strong>${a(e.label)}${e.demand?` · ${e.demand<0?`−`:`+`}${V(Math.abs(e.demand))} к спросу`:``}</strong>${e.reason?` · ${a(e.reason)}`:``}</p>`:``,K=e=>e==null?`—`:`${V(e)} из 5`,q=e=>`<h2>${a(e)}</h2>`,me=(e,t,n=t)=>`<button type="button" class="button secondary"
    data-action="management-proof" data-item="${e}" aria-label="${a(n)}">${a(t)}</button>`,J=(...e)=>`<dl class="management-metrics">${e.map(([e,t,n])=>`<div><dt>${a(e)}</dt><dd${n?` class="management-${n}"`:``}>${a(t)}</dd></div>`).join(``)}</dl>`,he=(e,t,n)=>{if(!e)return``;let{forecast:i}=r,o=t=>`${V(i[t])} → ${V(e[t])}`,{profitDelta:s,paybackShifts:c}=e,l=s>0?`good`:s<0?`bad`:`unavailable`;return`<details class="management-investment"><summary>${a(t)}</summary>
      <div class="management-investment-body">
        ${J([`Мест`,o(`capacity`)],[`Гостей`,o(`guests`)],[`Довольны`,o(`liked`)],...n?[[`Настроение команды`,V(n.morale)+` из 100`],[`Средняя подача`,V(n.minutes)+` мин`]]:[],...n?.teamwork==null?[]:[[`Сыгранность`,V(n.teamwork)+` из 100`]],[`Разница в прибыли`,s?W(s):H(0),l])}
        ${c?`<p>Смен до окупаемости при таком же вечере · <strong>${V(c)}</strong></p>`:``}
      </div></details>`},_e={players:`awards`,jobs:`team`,bowls:`supply`,supplies:`supply`,flavors:`supply`,station:`supply`,tobacco:`supply`,certificates:`interior`,kitchen:`interior`,uniform:`team`,report:`evening`,cash:`evening`,calendar:`evening`,weekly:`evening`,prices:`evening`,planning:`evening`}[i]??i,ve=Bt.filter(([e])=>e!==`awards`||r[e]).map(([e,t])=>`<a href="#management${e===`evening`?``:`/${e}`}"${e===_e?` aria-current="page"`:``}>${t}</a>`).join(``),ye=`<nav class="management-award-tabs" aria-label="Таблицы премий">
    <a href="#management/awards/russia"${i===`russia`?` aria-current="page"`:``}>Россия</a>
    <a href="#management/awards"${i===`awards`?` aria-current="page"`:``}>Заведения мира</a>
    <a href="#management/awards/players"${i===`players`?` aria-current="page"`:``}>Клубы игроков</a>
  </nav>`;if(i===`russia`)return se(_,{e:a,count:V,tabs:ye});let be=`<nav class="management-award-tabs management-supply-tabs" aria-label="Закупки клуба">
    <a href="#management/supply/flavors"${i===`flavors`?` aria-current="page"`:``}>Полка ароматов</a>
    <a href="#management/supply/order"${i===`tobacco`?` aria-current="page"`:``}>Заказ табака</a>
    <a href="#management/supply/station"${i===`station`?` aria-current="page"`:``}>Печь и уголь</a>
    <a href="#management/supply"${i===`supply`?` aria-current="page"`:``}>Кальяны</a>
    <a href="#management/supply/bowls"${i===`bowls`?` aria-current="page"`:``}>Чаши</a>
    ${r.supplies?`<a href="#management/supply/stock"${i===`supplies`?` aria-current="page"`:``}>Расходники</a>`:``}
  </nav>`,xe={e:a,count:V,money:H,signedMoney:W,metrics:J,supplyTabs:be};function Se(e){return`<details class="management-breakdown"><summary>Выручка и расходы</summary><dl>
      ${e.lines.map(({label:e,amount:t})=>`<div><dt>${a(e)}</dt><dd>${W(t)}</dd></div>`).join(``)}
      ${e.tax&&!e.tax.amount?`<div><dt>Игровой налог на прибыль</dt><dd>0 ₽</dd></div>`:``}
      <div><dt>Итого за вечер</dt><dd class="management-${e.profit>=0?`good`:`bad`}">${W(e.profit)}</dd></div>
    </dl>${e.tax?`<p>Налог ${V(e.tax.rate)}% с прибыли после расходов. За эту смену база ${H(e.tax.base)}.</p>`:``}</details>`}function Ce(e){return e.menuOrders?`<ul class="management-order-split" aria-label="Заказы по тарифам">${e.menuOrders.map(({name:e,price:t,guests:n,liked:r,served:i})=>`<li><strong>${a(e)}${Number.isFinite(t)?` · `+H(t):``}</strong>
        <small>${i==null?`Заказов `+V(n):`Подали `+V(i)+` из `+V(n)} · Довольны ${V(r)}</small></li>`).join(``)}</ul>`:e.orderPrice?`<p data-shift-order-price>Цена кальяна <strong>${H(e.orderPrice)}</strong></p>`:``}function we(e){if(!e.teamFinish)return``;let{orders:t,coal:n,calls:r}=e.teamFinish;return`<p data-team-finish-summary><strong>После передачи команде</strong><br>${[t&&`Столиков с принятыми заказами `+V(t),n&&`Замен угля `+V(n),r&&`Завершённых вызовов `+V(r)].filter(Boolean).join(` · `)||`Смена завершилась.`}</p>`}function Te({guestFeedback:e,tariff:t}){if(!e?.notes.length)return``;let{notes:n,returned:r,joined:i,lapsed:o}=e,s=[[`Вернулись`,r],[`Стали постоянными`,i],[`Стали заходить реже`,o]],c=n.some(({kind:e})=>e===`turned-away`),l=n.some(({kind:e})=>e===`disliked`);return`<section class="management-feedback" aria-labelledby="management-feedback">
      <h3 id="management-feedback">Что сказали гости</h3>
      <ul class="management-reviews">${n.map(({name:e,kind:t,visitor:n,text:r})=>`
        <li data-review="${a(t)}">
          <div class="management-review-by"><strong>${a(e)}</strong><span>${a(Ht[t])}</span></div>
          <p><q>${a(r)}</q></p>
          ${Ut[n]?`<small>${a(Ut[n])}</small>`:``}
        </li>`).join(``)}</ul>
      ${s.some(([,e])=>e.length)?`<dl class="management-guest-changes">${s.filter(([,e])=>e.length).map(([e,t])=>`<div><dt>${a(e)}</dt><dd>${a(t.join(`, `))}</dd></div>`).join(``)}</dl>`:``}
      ${c?`<a class="management-back" href="#management/interior">Больше мест в зале <span aria-hidden="true">›</span></a>`:l&&t===`premium`?`<a class="management-back" href="#management/team">Найм и обучение команды <span aria-hidden="true">›</span></a>`:``}
    </section>`}function Ee(){return r.regularGuests?.length?`<details class="panel management-card management-guests"><summary>Постоянные гости · ${V(r.regularGuests.length)}</summary>
      <ul class="management-guest-list">${r.regularGuests.map(({name:e,visits:t,lastDay:n,favorite:i})=>`
        <li><canvas class="floor-guest" width="20" height="20" data-regular-portrait="${a(e)}" aria-hidden="true"></canvas>
          <strong>${a(e)}</strong>${t>0?`<small>Визитов в журнале ${V(t)} · ${n===r.day?`сегодня`:$.format(new Date(n))}</small>`:``}
          ${i?`<small>Любит «${a(O(i))}»</small>`:``}</li>`).join(``)}</ul></details>`:``}function De(e){if(!e.mix||!e.serving)return``;let{mix:t,serving:n,coalRounds:r,tableOrderResults:i}=e;return`<section class="management-shift-service" aria-label="Миксы и подача">
      <h3>Миксы и подача</h3>
      ${J([`Попали в запрос`,`${V(t.exact)} из ${V(t.requested)}`,`good`],[`Заменили аромат`,V(t.substituted)],[`Подали базовый микс`,V(t.fallback-(t.mistakes??0))],...t.mistakes?[[`Ошибки аромата`,V(t.mistakes),`bad`]]:[],[`Средняя подача`,V(n.minutes)+` мин`],[`Дольше нормы`,V(n.late)],...n.coalLate?[[`Задержки замены угля`,V(n.coalLate),`bad`]]:[],[`Доплаты за миксы`,W(t.revenue+(t.assortment?.revenue??0))])}
      <p>${a(n.stove)} · ${a(n.coal)}</p>
      ${i?`<div data-table-order-results><h4>Заказы у столиков</h4>
        <p>Подали <strong>${V(i.served)}</strong> · Попросили любимый микс <strong>${V(i.favorites)}</strong></p>
        ${i.unserved?`<p>Ушли без заказа <strong>${V(i.unserved)}</strong></p>`:``}
        ${i.mistakes?`<p>Исправлено ошибок <strong>${V(i.remade)} из ${V(i.mistakes)}</strong></p>`:``}</div>`:``}
      ${r?`<div data-coal-rounds><h4>Замена угля за смену</h4>
        <p>При обходе <strong>${V(r.automatic)}</strong> · По вызову <strong>${V(r.called)}</strong> ·
        Не успели <strong>${V(r.missed)}</strong></p>
        ${r.missed?`<a class="management-back" href="#management/supply/station">Подобрать уголь на следующую смену ›</a>`:``}</div>`:``}
      ${t.signature?`<p data-signature-receipt><strong>Микс заведения · ${a(t.signature.name)}</strong><br>
        Подали ${V(t.signature.served)} из ${V(t.signature.ordered)} · доплаты ${H(t.signature.revenue)}.</p>`:``}
      ${Oe(e)}
      ${t.used.length?`<details class="management-investment"><summary>Что израсходовали с полки</summary>
        <ul class="management-stock-used">${t.used.map(({brand:e,name:t,portions:n})=>`<li><span>${a(e)} · ${a(t)}</span><strong>${V(n)} порц.</strong></li>`).join(``)}</ul></details>`:``}
    </section>`}function Oe(e,t=!1){if(!e.strengths)return``;let n=e.strengths.reduce((e,t)=>e+t.requested-t.matched,0);return`<div class="management-strength-orders">
      <table aria-label="Заказы по крепости">
        <thead><tr><th scope="col">Крепость</th><th scope="col">Заказ</th>
          <th scope="col">Подача</th><th scope="col">Точно</th></tr></thead>
        <tbody>${e.strengths.map(({id:e,name:t,requested:n,served:r,matched:i})=>`<tr data-strength="${a(e)}">
          <th scope="row">${a(t)}</th><td>${V(n)}</td><td>${V(r)}</td><td>${V(i)}</td></tr>`).join(``)}</tbody>
      </table>
      <p>${t?`Потребуется замена`:`Подали другую крепость`} · ${V(n)}</p>
    </div>`}function ke(e){let t=e.forecastAtOpen;if(!t)return``;let n={guests:e.guests,liked:e.liked,minutes:e.serving.minutes,profit:e.profit},r=[[`guests`,`Гостей`,V],[`liked`,`Довольны`,V],[`minutes`,`Средняя подача`,e=>V(e)+` мин`],[`profit`,`Прибыль`,e=>e?W(e):H(0)]],i=[e.inspection?.status===`seized`?`Проверка изъяла партию`:``,...(e.inspections??[]).filter(({status:e})=>e===`corrected`).map(({title:e})=>e),...(e.staffing?.events??[]).map(({title:e})=>e),e.incident?.title,e.serviceMove?.id===`keep`?``:e.serviceMove?.label,e.complaint?.cost||e.complaint?.recovered?`Решение по жалобе гостя`:``].filter(Boolean);return`<details class="management-breakdown" data-evening-comparison>
      <summary>План и факт</summary><p>Прогноз до открытия → итог смены</p>
      <dl>${r.map(([e,r,i])=>`<div data-evening-field="${e}"><dt>${r}</dt>
        <dd>${a(i(t[e]))} <span aria-hidden="true">→</span> ${a(i(n[e]))}</dd></div>`).join(``)}</dl>
      ${i.length?`<ul>${[...new Set(i)].map(e=>`<li>${a(e)}</li>`).join(``)}</ul>`:``}
    </details>`}function Ae(t){let n=r.awards?.countedShifts?.find(({day:e})=>e===t.day),i=n?n.number===t.number?`Эта смена вошла в зачёт премий.`:n.number==null?`За этот день в зачёте премий уже есть смена.`:`За ${$.format(new Date(n.day))} в зачёт пошла смена №${V(n.number)}.`:``,o=t.queueReturn,s=o?.members?.filter(e=>e.seated).map(e=>e.name).join(`, `),c=o?.members?.filter(e=>!e.seated).map(e=>e.name).join(`, `),l=o?.members?.filter(e=>e.seated&&t.guestFeedback?.joined?.includes(e.name)).map(e=>e.name).join(`, `);return`<div class="management-report">
      <div class="management-report-summary" id="management-result" tabindex="-1">
        ${R(t,{count:V,money:H})}
      ${F(t,{e:a,money:H})}
      ${g(t.standardResult,a)}
      ${p(t.missionCrates,a)}
        ${te(t.incident,a)}
        ${I(t.adaptedStaff,a)}
        ${we(t)}
        ${re(t.floorDecisions,{e:a,detailed:!0,feedback:t.guestFeedback,staffReply:e=>Tt?.(r,e,a)})}
        ${x(t.neon)}
        ${e?.(t.floorInvitation,a)??``}
        ${o?.members?`<p data-shift-queue-return>Из вчерашней очереди · сели ${V(o.seated)} из ${V(o.guests)}.
          ${s?a(s)+`.`:``}${c?` Без места · `+a(c)+`.`:``}
          ${l?`<strong>Теперь среди постоянных · ${a(l)}</strong>`:``}</p>`:``}
        ${t.serviceMove?`<p>${a(t.serviceMove.result)}</p>`:``}
        ${t.menuOrderSales?`<p data-menu-order-sales>Кальяны принесли <strong>${H(t.menuOrderSales.actual)}</strong> при плане ${H(t.menuOrderSales.expected)}. Расходники учтены в затратах смены.</p>`:``}
        ${ke(t)}
      </div>
      ${Ot(r,a)}
      ${Qt(r,a,V)}
      ${nn(r,a)}
      ${A(t,{count:V})}
      ${ne(t.marketing,{e:a,count:V,money:H})}
      ${C(t.development,{e:a,money:H})}
      ${t.networkGoal?`<div class="fund-result" data-network-goal-receipt><strong>${a(t.networkGoal.name)}</strong>
        <p>${t.networkGoal.reward?`Цель сети выполнена. В кассу первого заведения поступило `+H(t.networkGoal.reward)+`.`:`Смена пошла в зачёт этого заведения. Дней с результатом · `+V(t.networkGoal.dates)+`.`}</p>
        <a class="management-back" href="#management/locations">К заведениям ›</a></div>`:``}
      ${t.networkGoalMiss?`<div class="fund-result" data-network-goal-miss><strong>${a(t.networkGoalMiss.name)} · вне зачёта</strong>
        <p>${t.networkGoalMiss.checks.map(({metric:e,actual:t,target:n})=>e===`guests`?`Гостей `+V(t)+` из `+V(n):e===`profit`?`Чистая прибыль `+H(t)+` при цели `+H(n):`Довольны `+V(t)+`% при цели `+V(n)+`%`).join(` · `)}.</p></div>`:``}
      ${i?`<p class="management-credited-shift" data-award-receipt>${a(i)}
        <a class="management-back" href="#management/awards">К премиям <span aria-hidden="true">›</span></a></p>`:``}
      ${v(r,{e:a,count:V,money:H})}
      <div data-staff-promises-report hidden></div>
      ${ie(r,t,a)}
      <a class="button primary" href="#room/business">Вернуться в клуб</a>
      ${pe(t,r.hallPlan?.comparison,{e:a,count:V,money:H})}
      <details class="management-fold"><summary>Гости, заказы и расходы</summary>
      <div class="management-card">
      <p>${a(t.name)} · ${a(r.menu.find(({id:e})=>e===t.tariff)?.name??``)}</p>
      ${t.inspections?t.inspections.map(({id:e,title:t,status:n,detail:r,cost:i,href:o,actionLabel:s})=>`<aside class="management-story-note management-inspection" data-inspection="${a(n)}" data-agency="${a(e)}">
          <strong>${a(t)}</strong><p>${a(r)}</p>
          ${i?`<p>Расход · ${H(i)}</p>`:``}
          ${o?`<a class="management-back" href="${a(o)}">${a(s)} ›</a>`:``}</aside>`).join(``):t.inspection?`<aside class="management-story-note management-inspection" data-inspection="${a(t.inspection.status)}">
        <strong>Проверка Роспотребнадзора</strong>
        ${t.inspection.status===`seized`?`<p>Изъята вся партия · ${V(t.inspection.units)} ед. на ${H(t.inspection.loss)}. Для гостей купили запас с документами.</p>`:`<p>Документы в порядке. Партия осталась в клубе.</p>`}</aside>`:``}
      ${t.incident?`<aside class="management-story-note management-incident" data-incident="${a(t.incident.id)}">
        <strong>${a(t.incident.title)}</strong>
        ${t.incident.actor?`<p>Кальянный мастер · ${a(t.incident.actor)}</p>`:``}
        <p>${a(t.incident.detail)}</p>
        ${t.incident.cost?`<p>Расход · ${H(t.incident.cost)}</p>`:``}
        ${t.incident.brokenBowl?`<a class="management-back" href="#management/supply/bowls">К чашам ›</a>`:t.incident.id===`tipped`&&r.station.damage?`<a class="management-back" href="#management/interior">Починить столик ›</a>`:[`master-flask`,`guest-flask`].includes(t.incident.id)&&!r.station.spare.inStock?`<a class="management-back" href="#management/supply/station">Купить запасную колбу ›</a>`:t.incident.actor?`<a class="management-back" href="#management/team">Посмотреть график команды ›</a>`:``}
      </aside>`:``}
      ${t.staffing?.events?.length?`<section class="management-staff-report" aria-label="Что случилось в команде">
        <h3>Что случилось в команде</h3>
        ${t.staffing.events.map(({id:e,title:t,staff:n,detail:r,cost:i})=>`<aside class="management-story-note" data-staff-event="${a(e)}">
          <strong>${a(t)}</strong><p>${a(n)}</p><p>${a(r)}</p>
          ${i?`<p>Потери · ${H(i)}</p>`:``}</aside>`).join(``)}
        <a class="management-back" href="#management/team">График и сверка кассы ›</a>
      </section>`:``}
      ${t.complaint?`<aside class="management-story-note management-complaint-result" data-complaint-result="${a(t.complaint.cause)}">
        <strong>Разговор с гостем</strong>
        <p>${a(t.complaint.guest)} · ${a(t.complaint.title)}</p>
        <p>${t.complaint.manager?a(t.complaint.manager)+` · `:``}${a(t.complaint.response)}</p>
        ${J([`Изменили мнение`,V(t.complaint.recovered)+` из `+V(t.complaint.table)],[`Расход на решение`,H(t.complaint.cost)])}
      </aside>`:``}
      ${t.rhythm?`<aside class="management-story-note" data-rhythm-reward="${t.rhythm.amount?`won`:`lost`}">
        <strong>Ритм зала · ${t.rhythm.amount?W(t.rhythm.amount):`серия прервалась`}</strong>
        <p>${t.rhythm.amount?`${V(t.rhythm.level)} из 3. Бонус поступил в кассу отдельно от прибыли.`:t.rhythm.reason===`team`?`Гостю ответила команда. Бонус не начислен.`:t.rhythm.reason===`missed`?`Время на ответ истекло. Бонус не начислен.`:`Ты выбрал другой ответ. Бонус не начислен.`}</p>
      </aside>`:``}
      ${t.weeklyBonus?`<a class="management-story-note management-weekly-reward" href="#management/weekly">
        <strong>Задача недели выполнена · ${W(t.weeklyBonus.amount)}</strong><span>${a(t.weeklyBonus.title)}</span></a>`:``}
      ${t.tastingBonus?`<a class="management-story-note management-weekly-reward" href="#management/supply/flavors" data-tasting-bonus>
        <strong>${a(t.tastingBonus.title)} · ${W(t.tastingBonus.amount)}</strong><span>Поданы все ароматы подборки.</span></a>`:t.tastingFlavor?`<p data-tasting-receipt>В зачёте месяца · ${a(O(t.tastingFlavor))}.</p>`:``}
      ${t.premises?`<p>Помещение · ${a(t.premises.name)}</p>`:``}
      ${G(t.weather)}
      ${t.staffing?.members.length?`<p>В смене · ${a(t.staffing.members.join(`, `))}</p>`:``}
      ${t.crew?`<p data-crew-morale>Настроение команды <strong>${V(t.crew.morale)} из 100</strong>.
        ${t.crew.manager?`Управляющий в смене · ${a(t.crew.manager)}.`:``}</p>`:``}
      ${t.crew?.teamwork?.score==null?``:`<p data-shift-teamwork>Сыгранность в этой смене <strong>${V(t.crew.teamwork.score)} из 100</strong>.</p>`}
      ${t.crew?.teamwork?.trainedMentor?`<p data-shift-mentored>Наставник ускорил адаптацию новичков.</p>`:``}
      ${t.supplyOrder&&t.inspection?.status!==`seized`?`<p>Расходники · ${a(t.supplyOrder.supplier)} · из партии на ${V(t.supplyOrder.units)} гостей</p>`:``}
      ${t.secondRoomPlan?`<p>Второй зал · ${a(r.progression?.secondRoomPlan?.options.find(({id:e})=>e===t.secondRoomPlan)?.name??``)}</p>`:``}
      ${t.kitchen?`<aside class="management-story-note" data-kitchen-report><strong>${a(t.kitchen.name)}</strong>
        ${t.kitchen.menuId?`<p data-kitchen-report-menu="${a(t.kitchen.menuId)}">${a(t.kitchen.menu)}</p>`:``}
        <p>${t.kitchen.cook?`Повар ${a(t.kitchen.cook)}. Кухня выполнила ${V(t.kitchen.served)} из ${V(t.kitchen.ordered)} заказов. Выручка ${H(t.kitchen.revenue)}.`:`Кухня была закрыта. Повар в смену не вышел.`}</p>
        ${t.kitchen.assisted?`<p data-kitchen-assisted>Одно блюдо выдали после помощи на выдаче.</p>`:``}</aside>`:``}
      ${t.uniform?`<p data-uniform-report>${a(t.uniform.name)} в смене. Уход обошёлся в ${H(t.uniform.care)}.</p>`:``}
      ${J([`Гостей`,V(t.guests)],[`Понравилось`,V(t.liked),`good`],[`Не понравилось`,V(t.disliked),`bad`],[t.queueReturn?.members?`Постоянных`:`Вернулись`,V(t.regulars)],[`Новых постоянных`,V(t.newRegulars),`good`],[`Не хватило мест`,V(t.turnedAway)])}
      ${Ce(t)}
      ${t.workbench?`<p data-workbench-receipt>${a(t.workbench.bowl.name)} · ${a(t.workbench.packing.name)}
        ${t.workbench.care.used?` · `+a(t.workbench.care.name)+` · 1 доза`:``}</p>`:``}
      ${De(t)}
      ${t.booking?`<aside class="management-story-note management-reservation" aria-label="Итог бронирования">
        <strong>${t.booking.attended?`Гости по брони`:`Компания не поместилась`}</strong>
        <p>${a(t.booking.name)} · стол на ${V(t.booking.seats)} гостя</p>
        ${t.booking.flavor?`<p data-booking-flavor-result="${a(t.booking.flavor.status)}">
          Просили «${a(O(t.booking.flavor))}». ${Wt[t.booking.flavor.status]}</p>`:``}</aside>`:``}
      ${t.groupBooking?`<aside class="management-story-note management-reservation" data-group-booking-result>
        <strong>${a(t.groupBooking.title)}</strong>
        <p>${t.groupBooking.organizer?a(t.groupBooking.organizer)+` · `:``}${V(t.groupBooking.seats)} гостей.
          ${t.groupBooking.seated?`Вся компания села.`:`Компания осталась без стола.`}</p>
        ${t.groupBooking.missing.map(e=>`<p>${a(e)}</p>`).join(``)}
        <p>Доплата ${H(t.groupBooking.fee)}. Подготовка ${H(t.groupBooking.preparation)}.</p>
      </aside>`:``}
      ${o&&!o.members?`<p data-shift-queue-return>Из вчерашней очереди вернулись ${V(o.guests)}.
        ${o.seated?`Для компании нашли стол.`:`Компания снова ушла из-за тесной посадки.`}</p>`:``}
      ${Te(t)}
      ${r.reviews?.last?.number===t.number&&r.reviews.last.count?`<a class="management-back" href="#management/reviews">
        Оценки за этот вечер · ${K(r.reviews.last.average)} <span aria-hidden="true">›</span></a>`:``}
      ${t.guests>0&&t.guestFeedback?.notes.length&&t.premises?.id===r.premises?.current.id?`<a class="management-back" href="#room/business/table">В зал к гостям <span aria-hidden="true">›</span></a>`:``}
      ${t.training?`<aside class="management-story-note"><strong>Обучение завершено</strong>
        <p>${a(t.training.staffName)} · ${a(t.training.name)}</p></aside>`:``}
      ${Se(t)}
      </div></details>
    </div>`}function je(){return r.lastShift?Ae(r.lastShift):`<div class="management-report"><p>Прими первых гостей, и здесь появятся итоги смены.</p>
          <a class="button primary" href="#room/business">Вернуться в клуб</a></div>`}function Me(e,t,n){if(!t)return``;let r=n===`lastMonth`,i=r?30:7,o=e=>e?W(e):H(0),s=({from:e,through:t})=>`${$.format(new Date(e))} – ${$.format(new Date(t))}`,c=e=>e.previous?.shifts?`<small class="management-network-trend" data-period-change>К прошлым 30 дням ${o(e.profit-e.previous.profit)}</small>`:``;return`<details class="panel management-card management-network-summary" name="network-period" ${r?`data-network-month`:`data-network-week`}>
      <summary>${r?`Сравнить заведения за 30 дней`:`Итоги сети за 7 дней`}</summary>
      <p>${a(s(t))}</p>
      ${J([`Работало клубов`,V(t.venues)],[`Смены`,V(t.shifts)],[`Гостей`,V(t.guests)],[`Прибыль смен`,o(t.profit),t.profit>=0?`good`:`bad`])}
      ${r?`<p>${t.previous.shifts?`Прибыль смен за прошлые 30 дней (${a(s(t.previous))}) ${o(t.previous.profit)}.`:`За предыдущие 30 дней записей о сменах пока нет.`}</p>`:``}
      <table aria-label="Фактические результаты заведений за ${i} дней">
        <thead><tr><th scope="col">Заведение</th><th scope="col">Гостей</th><th scope="col">Прибыль</th></tr></thead>
        <tbody>${e.map(e=>{let{id:t,name:i,rent:s}=e,l=e[n];return`<tr data-network-result="${a(t)}">
            <th scope="row"><strong>${a(i)}</strong>
              <small>${l.shifts?V(l.shifts)+` смен · `+V(Math.round(100*l.liked/Math.max(1,l.guests)))+`% довольны`:`Пока без смен`}</small>
              ${r?`<small>Аренда сейчас ${H(s)} / смена</small>`:``}</th>
            <td>${V(l.guests)}</td>
            <td class="management-${l.profit>=0?`good`:`bad`}">${o(l.profit)}${c(l)}</td>
          </tr>`}).join(``)}</tbody>
      </table>
      ${r?`<p>В прибыли смен учтены расходы и начисленный игровой налог.</p>`:``}
    </details>`}function Ie(e,t){let n={guest:`Гость ждёт управляющего`,service:`Идёт смена`,ready:`Прогноз на вечер`,complete:`Смена проведена`},i={guest:`Ответить гостю`,service:`Продолжить`,ready:`Подготовить`,complete:`Итоги`},o=Object.keys(n),s={guest:`guest`,service:`room`,ready:`room`,complete:`report`},c={guest:`#management/guest`,room:`#room/business`,report:`#management/report`};return`<section class="panel management-card management-network-today" aria-labelledby="network-today-title">
      <h2 id="network-today-title">Смены сегодня</h2>
      <ul>${e.toSorted((e,t)=>o.indexOf(e.today.status)-o.indexOf(t.today.status)).map(({id:e,name:o,today:l})=>{let{status:u,day:d,guests:f,profit:p,turnedAway:m}=l,h=d===r.day?``:` · `+$.format(new Date(d)),g=p==null?``:` · `+(p?W(p):H(0)),_=u===`ready`&&m>0?` · без места `+V(m):``,v=i[u]+` · `+o;return`<li data-network-today="${a(e)}" data-status="${u}">
          <div><strong>${a(o)}</strong><small>${n[u]}${a(h)} · гостей ${V(f)}${a(g+_)}</small></div>
          ${e===t?`<a class="button secondary" href="${c[s[u]]}" aria-label="${a(v)}">${i[u]}</a>`:`<button type="button" class="button secondary" data-action="management-select-location" data-item="${a(e)}"
              data-location-destination="${s[u]}" aria-label="${a(v)}">${i[u]}</button>`}
        </li>`}).join(``)}</ul>
    </section>`}function Le(e){if(!e)return``;let t=e.options.find(t=>t.id===e.selectedId),n=Kt.format(new Date(e.month+`-01T12:00:00Z`));return`<section class="panel management-card network-goal" data-network-goal="${a(e.selectedId??``)}">
      <span class="ad-context">Цель сети · ${a(n)}</span>
      <h2 id="network-goal-heading" tabindex="-1">${t?a(t.name):`Какую цель поставить сети?`}</h2>
      ${e.plannedAhead?`<p class="network-goal-start">${t?`Цель выбрана заранее.`:`Можно спланировать следующий месяц.`}
        Зачёт с ${a(new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`long`,timeZone:`UTC`}).format(new Date(e.startsOn)))}.</p>`:``}
      ${e.completed?`<p class="management-good">Выполнено · ${a($.format(new Date(e.awardedDay)))}. Первое заведение получило ${H(e.reward)}.</p>`:`<p>Нужны ${V(e.requiredDates)} разных дня с результатом в каждом из двух заведений.</p>`}
      ${t?`${e.completed?``:`<p>${a(t.description)} Премия · ${H(t.reward)}.</p>`}
        <ul class="network-goal-venues">${e.venues.map(t=>`<li><strong>${a(t.name)}</strong>
          <span>${V(Math.min(t.dates.length,e.requiredDates))} / ${V(e.requiredDates)} дней</span></li>`).join(``)}</ul>`:`<div class="network-goal-options">${e.options.map(t=>`<div><h3>${a(t.name)}</h3><p>${a(t.description)}</p>
          <button type="button" class="button secondary" data-action="management-network-goal" data-month="${a(e.month)}" data-item="${a(t.id)}" aria-label="Выбрать цель «${a(t.name)}»">Выбрать · ${H(t.reward)}</button></div>`).join(``)}</div>`}
      ${e.previous?`<small>Прошлая премия · ${a(e.previous.name)} · ${H(e.previous.reward)}</small>`:``}
    </section>`}function Re(){let{activeId:e,activeName:t,clubs:n,lastWeek:i,lastMonth:o,offers:s}=r.locations,c=n.filter(({id:t})=>t!==e),l=r.cash?.operations?.[0],d=`<details class="panel management-card management-transfer" data-transfer-panel>
      <summary>Перевод между клубами</summary>
      ${l?.kind===`transfer`?`<p class="management-good" data-transfer-receipt tabindex="-1" role="status">
        ${a($.format(new Date(l.day)))} · ${a(l.title)} · <strong>${W(l.amount)}</strong></p>`:``}
      ${U?`<p>Закончи текущую смену, чтобы перевести деньги из этой кассы.</p>`:r.balance<1?`<p>В кассе текущего клуба нет денег для перевода.</p>`:`
          <p>Из кассы «${a(t)}» доступно ${H(r.balance)}.</p>
          <form data-location-transfer data-from="${a(e)}">
            <label for="transfer-to">Куда</label>
            <select id="transfer-to" name="to" required><option value="">Выбрать заведение</option>
              ${c.map(({id:e,name:t,district:n})=>`<option value="${a(e)}">${a(t)} · ${a(n)}</option>`).join(``)}
            </select>
            <label for="transfer-amount">Сумма в игровых рублях</label>
            <input id="transfer-amount" name="amount" type="number" inputmode="numeric" min="1" max="${r.balance}" step="1" required>
            <button type="submit" class="button primary">Перевести</button>
          </form>`}
      <a class="management-back management-cash-link" href="#management/cash">Операции текущей кассы <span aria-hidden="true">›</span></a>
    </details>`;return`<section class="management-list" aria-label="Мои заведения">
      ${Lt(r,{e:a,count:V,money:H,certificateTitle:ce,date:e=>Gt.format(new Date(e)),picture:e=>ee(e,{sizes:`80px`,lazy:!0})})}
      ${i?Ie(n,e):``}
      ${Le(r.networkGoal)}
      ${Me(n,i,`lastWeek`)}
      ${Me(n,o,`lastMonth`)}
      ${c.length?d:``}
      ${n.map(({id:t,name:n,premises:r,style:i,district:o,balance:s,shifts:c,guests:l,profit:d,rating:f,waitingGuest:p,openShift:m,today:h})=>`<article class="panel management-card management-location"
        data-location="${a(t)}"${t===e?` data-current`:``}>
        <div class="management-location-cover">${ee(i??u(r),{sizes:zt,lazy:!0})}</div>
        <div class="management-title-row"><h3>${a(n)}</h3>${t===e?`<span class="management-good">Выбран</span>`:``}</div>
        <p>${a(o)}</p>
        ${!h&&p?`<p class="management-risk-text">Гость ждёт управляющего.</p>`:``}
        ${!h&&m?`<p class="management-risk-text">Идёт смена. В зале ждут решения.</p>`:``}
        ${J([`Касса`,H(s)],[`Оценка гостей`,K(f)],[`Смен`,V(c)],[`Последняя смена`,d==null?`—`:`${V(l)} гостей · ${W(d)}`])}
        ${t===e?`<a class="button secondary" href="#room/business">В зал</a>`:`<button type="button" class="button secondary" data-action="management-select-location" data-item="${a(t)}"
              aria-label="${a(`В зал · `+n)}">В зал</button>`}
      </article>`).join(``)}
      ${s.length?`<div class="management-section-heading"><h2>Открыть заведение</h2><p>Оплата из кассы «${a(t)}».</p></div>`:``}
      ${s.map(({id:e,name:t,district:n,description:r,style:i,specialty:o,deposit:s,capital:c,total:l,rent:d,baseSeats:f,day:p,available:m,reason:h,estimate:g})=>`<article class="panel management-card management-location-offer" data-location-offer="${a(e)}">
          <header class="management-lease-preview${o?` management-lease-preview--large`:``}">
            ${ee(i??u(e),{sizes:o?zt:`110px`,lazy:!!o})}
            <div><h3>${a(t)}</h3><p>${a(n.name)} · ${a(n.rhythm)}</p></div></header>
          <p>${a(r)}</p>
          ${o?`<p class="management-property-specialty">${a(o)}</p>`:`<p>${a(n.guests)}</p>`}
          ${J([`Мест в зале`,V(f)],[`Аренда за вечер`,H(d)],[`Залог`,H(s)],[`В кассу филиала`,H(c)],[`Всего на открытие`,H(l)])}
          ${g?`<p class="management-lease-estimate">Прогноз первой смены
            <span>${V(g.guests)} гостей · ${W(g.profit)} после расходов</span></p>
            <a class="management-back" href="#management/forecast/branch/${a(e)}">Прогноз на неделю ›</a>`:``}
          ${m?`<button type="button" class="button primary" data-action="management-open-location" data-item="${a(e)}"
            data-day="${a(p)}" data-total="${l}" aria-label="${a(`Открыть «`+t+`» за `+H(l))}">Открыть за ${H(l)}</button>`:`<p class="management-unavailable">${a(h)}</p>`}
        </article>`).join(``)}
    </section>`}function ze(){let{sample:e,award:t,comments:n,windowDays:i}=r.reviews,o=(e,t)=>{let r=n.filter(t=>t.kind===e);return r.length?`<section class="panel management-card" aria-label="${t}"><h2>${t}</h2><ul class="management-map-comments">
        ${r.map(({name:e,rating:t,day:n,text:r})=>`<li><div class="management-title-row"><strong>${a(e)}</strong>
          <span><b aria-label="${t} из 5">${t} ★</b> · <time datetime="${a(n)}">${a($.format(new Date(n)))}</time></span></div>
          <p><q>${a(r)}</q></p></li>`).join(``)}
      </ul></section>`:``};return`<div class="management-list management-reviews">
      <section class="panel management-card management-reviews-overview" aria-labelledby="management-map-ratings">
        <div class="management-title-row"><h2 id="management-map-ratings">Яндекс Карты в игре</h2><span>${a(r.locations.activeName)}</span></div>
        <p>Оценки гостей за последние ${V(i)} дней.</p>
        ${J([`Средняя оценка`,K(e.average)],[`Оценили`,V(e.count)])}
        ${e.count?`<ol class="management-rating-breakdown" aria-label="Распределение оценок">
          ${e.counts.toReversed().map((t,n)=>`<li><span>${5-n} ★</span>
            <meter value="${t}" max="${e.count}" aria-label="${5-n} из 5 · ${V(t)}"></meter><strong>${V(t)}</strong></li>`).join(``)}
        </ol>`:`<p>Первые оценки появятся после смены с гостями.</p>`}
        <aside class="management-story-note management-map-award"${t.day?` data-earned`:``}>
          <strong>${a(t.title)} · игровая награда</strong>
      ${t.day?`<p>Получена ${a($.format(new Date(t.day)))}. Табличка на полке в зале.</p>`:`<p>Собери ${V(t.minReviews)} оценок за ${V(t.minDays)} разных дня с рейтингом ${V(t.target)} и выше.</p>
              <small>Дней с оценками ${V(e.days)} из ${V(t.minDays)}</small>`}
        </aside>
      </section>
      ${o(`liked`,`Понравилось`)}${o(`disliked`,`Не понравилось`)}
    </div>`}function Be(){let{operations:e,openingBalance:t,shiftsNet:n,invested:i,bonuses:o,transfersNet:s}=r.cash,c=e=>e?W(e):H(0),l=e=>e>0?`good`:e<0?`bad`:`unavailable`;return`<section class="panel management-card management-cash" aria-labelledby="management-cash-title">
      <div class="management-title-row"><h2 id="management-cash-title">Касса клуба</h2>
        <a class="management-back management-cash-link" href="#management/calendar">Календарь смен <span aria-hidden="true">›</span></a></div>
      ${e.length?`<p>Последние операции · ${V(e.length)}</p>`:`<p>Здесь появятся результаты смен и покупки клуба.</p>`}
      ${J([`Сейчас в кассе`,H(r.balance)],[`Остаток до операций`,H(t)],[`Результат смен`,c(n),l(n)],[`Вложения в клуб`,H(i)],...o?[[`Бонусы и премии`,W(o),`good`]]:[],...r.cash.fundsNet?[[`Переводы по фонду`,c(r.cash.fundsNet),l(r.cash.fundsNet)]]:[],...r.cash.marketNet?[[`Сделки с заведениями`,c(r.cash.marketNet),l(r.cash.marketNet)]]:[],...s===void 0?[]:[[`Переводы между клубами`,c(s),l(s)]])}
      ${r.development?`<a class="management-back" href="#management/development">Фонд развития ›</a>`:``}
      ${e.length?`<ol class="management-cash-entries">${e.map(({day:e,title:t,amount:n,balance:r,kind:i})=>`<li data-cash-kind="${a(i)}">
          <div><strong>${a(t)}</strong><time datetime="${a(e)}">${a($.format(new Date(e)))}</time></div>
          <div><b class="management-${l(n)}">${c(n)}</b><small>Остаток ${H(r)}</small></div>
        </li>`).join(``)}</ol>`:``}
      ${r.liveClock||r.complaint||r.service?``:`<div data-rewarded-placement hidden></div>`}
    </section>`}function Ve(){let{start:e,end:t,available:n,daysNeeded:i,dates:o,selected:s,completed:c,offers:l}=r.weeklyGoal,u=l.find(({id:e})=>e===s),d=e=>$.format(new Date(e)),f=o.includes(r.day),p=c?`Премия в кассе`:f?`Сегодняшний вечер уже засчитан`:u?.fits?`Текущий план подходит`:u?`Текущий план пока не подходит`:``,m=u&&(o.length||!n)?[u]:n?l:[];return`<section class="panel management-card management-weekly" aria-labelledby="management-weekly-title">
      <div class="management-title-row"><h2 id="management-weekly-title" tabindex="-1">Задача недели</h2>
        <span>${a(d(e))} — ${a(d(t))} · МСК</span></div>
      ${u?`<div class="management-weekly-progress">
        ${J([`Дней в зачёте`,`${V(o.length)} из ${V(i)}`],[`Премия`,H(u.reward),c?`good`:``])}
        <progress max="${i}" value="${o.length}" aria-label="Вечера в зачёте"></progress>
        <strong class="${p&&(c||f||u.fits)?`management-good`:`management-unavailable`}">${a(p)}</strong>
        ${o.length?`<ul class="management-weekly-dates" aria-label="Дни в зачёте">${o.map(e=>`<li><time datetime="${a(e)}">${a(d(e))}</time></li>`).join(``)}</ul>`:``}</div>`:``}
      ${!u&&!n?`<p>На этой неделе осталось меньше трёх дней. Новые задачи откроются в понедельник.</p>`:c?``:`<p>Проведи три подходящих вечера в разные дни. За неделю можно получить одну премию.</p>`}
      <div class="management-weekly-offers">${m.map(({id:t,title:r,requirement:i,reward:o,fits:c})=>`<article${t===s?` data-selected`:``}>
        <div class="management-title-row"><h3>${a(r)}</h3><strong>${W(o)}</strong></div>
        <p>${a(i)}</p>
        ${t===s?``:`<p class="management-${c?`good`:`unavailable`}">${c?`Текущий план подходит`:`Нужно изменить план вечера`}</p>
          ${n?`<button type="button" class="button secondary" data-action="management-weekly-goal" data-item="${a(t)}"
            data-week="${a(e)}" aria-label="${a(`Выбрать задачу «`+r+`»`)}">${u?`Сменить задачу`:`Выбрать задачу`}</button>`:``}`}
      </article>`).join(``)}</div>
      <a class="button ${u&&!c?`primary`:`secondary`}" href="#management">К вечеру</a>
    </section>`}function He(){if(!w)return`<section class="panel management-card"><h2>Календарь недоступен</h2>
      <a class="button secondary" href="#management/calendar">К текущему месяцу</a></section>`;let{day:e,month:t,firstWeekday:n,dayCount:i,previousMonth:o,nextMonth:s,trackedDays:c,windowDays:l,days:u}=w,d=new Map(u.map(e=>[e.day,e])),f=d.get(`${t}-${T}`)??u.at(-1),p=(e,t=``)=>`#management/calendar/`+e+(t?`/`+t:``),m=Array.from({length:i},(n,r)=>{let i=String(r+1).padStart(2,`0`),o=`${t}-${i}`,s=d.get(o),c=o===e?` data-today`:``;if(!s)return`<span class="management-calendar-cell"${c}>${r+1}</span>`;let l=o===f?.day?` aria-current="true"`:``,u=s.profit>=0?`gain`:`loss`;return`<a class="management-calendar-cell" href="${p(t,i)}"${c}${l} data-calendar-result="${u}"
        aria-label="${a(Gt.format(new Date(o))+`, смен `+V(s.shifts))}">${r+1}</a>`}).join(``),h=u.reduce((e,t)=>e+t.profit,0),g=h?W(h):H(0);return`<div class="management-calendar-layout">
      <section class="panel management-card" aria-labelledby="management-calendar-title">
        <h2 id="management-calendar-title">Календарь смен</h2>
        ${J([`Дней со сменами за год`,`${V(c)} / ${V(l)}`],[`Прибыль по сменам месяца`,g,h<0?`bad`:`good`])}
        <nav class="management-calendar-month" aria-label="Месяцы смен">
          ${o?`<a href="${p(o)}" aria-label="Предыдущий месяц">‹</a>`:`<span></span>`}
          <strong>${a(Kt.format(new Date(t+`-01`)))}</strong>
          ${s?`<a href="${p(s)}" aria-label="Следующий месяц">›</a>`:`<span></span>`}
        </nav>
        <div class="management-calendar-grid" aria-label="Дни месяца">
          ${Jt.map(e=>`<span class="management-calendar-weekday">${e}</span>`).join(``)}
          ${`<span aria-hidden="true"></span>`.repeat(n)}${m}
        </div>
        <div class="inline-actions"><a class="button secondary" href="#management">К вечеру</a>
          ${r.premises.current.id===`garage`?``:`<a class="management-back" href="#management/forecast">Спрос на неделю ›</a>`}</div>
      </section>
      ${f?`<section class="panel management-card" aria-labelledby="management-calendar-report">
        <h2 id="management-calendar-report" tabindex="-1">${a(Gt.format(new Date(f.day)))}</h2>
        ${J([`Смен`,V(f.shifts)],[`Гостей`,V(f.guests)],[`Понравилось`,V(f.liked)],[`Не понравилось`,V(f.guests-f.liked)],[`Визитов постоянников`,V(f.regulars)],[`Прибыль`,f.profit?W(f.profit):H(0),f.profit<0?`bad`:`good`])}
        ${T?`<a class="button secondary" href="${p(t)}">К месяцу</a>`:``}
      </section>`:``}
    </div>`}function Ue(e){if(U)return``;let t=r.jobs.roles.map(e=>({...e,members:r.staff.filter(({hired:t,roleId:n})=>t&&n===e.id)})).filter(({members:e})=>e.length);return t.length?`<details class="management-transfer" data-staff-plan-panel><summary>Назначить команду на этот вечер</summary>
      <form data-staff-plan data-date="${a(e.day)}">
        ${t.map(({id:t,name:n,members:r})=>`<label for="staff-plan-${t}">${a(n)}</label>
          <select name="${t}" id="staff-plan-${t}">
            <option value="">Обычный состав</option>
            <option value="off"${e.staffPlan?.[t]===null?` selected`:``}>Выходной</option>
            ${r.map(n=>`<option value="${a(n.id)}"${e.staffPlan?.[t]===n.id?` selected`:``}>
              ${a(n.name)} · ${H(n.wage)}</option>`).join(``)}
          </select>`).join(``)}
        <button class="button secondary" type="submit">Сохранить состав</button>
      </form>
    </details>`:``}function We(e){return!r.priceBoard.length||U?``:`<details class="management-transfer" data-price-plan-panel>
      <summary>Цены на этот вечер${e.pricePlan?` · есть план`:``}</summary>
      <form data-price-plan data-date="${a(e.day)}">
        ${r.priceBoard.map(({id:t,name:n,current:r,options:i})=>`<label>${a(n)}
          <select name="${a(t)}"><option value="">Обычная цена · ${H(r)}</option>
            ${i.map(({price:n})=>`<option value="${n}"${e.pricePlan?.[t]===n?` selected`:``}>${H(n)}</option>`).join(``)}
          </select></label>`).join(``)}
        <button type="submit" class="button secondary">Сохранить цены на вечер</button>
      </form>
    </details>`}function Ge(e,t){let n=e.kitchenMenu;if(!n||U)return``;let r=n.options.find(({id:e})=>e===n.selected);return`<details class="management-transfer" data-kitchen-plan-panel>
      <summary>Кухня · ${a(r.name)}</summary>
      ${r.estimate?`<p>Заказы кухни и прибыль клуба с меню «${a(t.name)}».</p>
        <table aria-label="Сравнение меню кухни" data-forecast-kitchen>
          <thead><tr><th scope="col">Блюда</th><th scope="col">Заказы</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${n.options.map(({id:e,name:t,estimate:r})=>`<tr data-forecast-kitchen-menu="${a(e)}"${e===n.selected?` data-selected`:``}>
            <th scope="row">${a(t)}</th><td>${V(r.served)} из ${V(r.ordered)}</td>
            <td class="management-${r.profit>=0?`good`:`bad`}">${W(r.profit)}</td></tr>`).join(``)}</tbody>
        </table>`:`<p>На этот вечер повара нет в графике.</p>`}
      <form data-kitchen-plan data-date="${a(e.day)}">
        <label for="kitchen-plan-choice">Блюда на этот вечер</label>
        <select name="menu" id="kitchen-plan-choice">
          <option value="">Меню кухни по умолчанию</option>
          ${n.options.map(({id:e,name:t})=>`<option value="${a(e)}"${n.plan===e?` selected`:``}>${a(t)}</option>`).join(``)}
        </select>
        <button class="button secondary" type="submit">Сохранить меню кухни</button>
      </form>
    </details>`}function Ke({mixes:e},t){if(!e?.requested)return``;let n=new Map(r.flavors.brands.flatMap(({flavors:e})=>e).map(e=>[e.id,e])),i=e.requests.map(e=>{let{id:i,flavor:o,strengthName:s,count:c,exact:l}=e,u=n.get(o),d=!u&&o?.startsWith(`mix-`)&&r.flavors.totalFlavors<r.flavors.capacity,f=i===`season`?`#management/supply/flavors`:u?.available||d?`#management/supply/order/`+encodeURIComponent(o):null,p=f?`<a class="management-back" href="${a(f)}">${i===`season`?`Открыть полку`:`К позиции в заказе`} ›</a>`:``;return`<li data-forecast-mix="${a(i)}">
        <div><strong>${a(O({...u??{},...e}))}</strong>
          <small>${a(s)} · Точных ${V(l)} из ${V(c)}</small></div>
        ${!t&&l<c?p:``}
      </li>`}).join(``);return`<details class="management-fold" data-forecast-flavors>
      <summary>Ароматы на этот вечер · ${V(e.exact)} из ${V(e.requested)}</summary>
      <div class="management-card"><p>Попадания в запросы по текущим запасам.</p><ul class="management-forecast-mixes">${i}</ul></div>
    </details>`}function qe(){if(!E)return`<section class="panel management-card"><h2>Прогноз недоступен</h2></section>`;let{day:e,place:t,days:n,preview:i}=E,o=n.find(e=>e.day===M)??n[0],s=o.menus.find(({id:e})=>e===o.tariff),c=e=>e?W(e):H(0),l=e=>`#management/forecast/`+(i?`branch/`+i.id+`/`:``)+e,u=e=>e>=0?`good`:`bad`;return`<div class="management-list management-week-forecast">
      <section class="panel management-card" aria-labelledby="week-venue">
        <h2 id="week-venue">${a(t.name)}</h2>
        <p>${a(t.district)} · ${a(t.rhythm)}</p>
        ${i?`<p data-branch-preview="${a(i.id)}">Открытие ${H(i.total)} · аренда за смену ${H(i.rent)}.</p>
          <p>Прогноз с начальными запасами, ценами и командой филиала.</p>
          <div class="management-transfer"><label for="branch-preview-picker">Сравнить другое помещение</label>
          <select id="branch-preview-picker" data-branch-preview-picker>${r.locations.offers.map(({id:e,name:t})=>`<option value="${a(e)}"${e===i.id?` selected`:``}>${a(t)}</option>`).join(``)}</select></div>`:`<p>Расчёт использует текущие запасы и цены. Для каждого вечера учтены выбранные меню и команда.</p>`}
        <table aria-label="Прогноз по дням">
          <thead><tr><th scope="col">Вечер</th><th scope="col">Гостей</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${n.map(t=>{let n=t.menus.find(({id:e})=>e===t.tariff),r=t.kitchenMenu?.options.find(({id:e})=>e===t.kitchenMenu.plan);return`<tr data-forecast-day="${a(t.day)}"${t.day===o.day?` data-selected`:``}>
              <th scope="row"><a href="${l(t.day)}"${t.day===o.day?` aria-current="date"`:``}>
                <span><time datetime="${a(t.day)}">${t.day===e?`Сегодня`:a(qt.format(new Date(t.day)))}</time>
                ${t.weather||t.plan?`<small class="management-week-menu">${t.weather?`<span data-forecast-weather="${a(t.weather.id)}">${a(t.weather.label)}</span>`:``}${t.weather&&t.plan?` · `:``}
                  ${t.plan?`<span data-planned-menu>${a(n.name)}</span>`:``}</small>`:``}
                ${r?`<small class="management-week-menu" data-planned-kitchen>${a(r.name)}</small>`:``}
                ${t.groupBooking?`<small class="management-week-menu">Бронь на ${V(t.groupBooking.seats)}</small>`:``}</span></a></th>
              <td>${V(n.guests)}</td><td class="management-${u(n.profit)}">${c(n.profit)}</td></tr>`}).join(``)}</tbody>
        </table>
      </section>
      <section class="panel management-card" data-forecast-selected="${a(o.day)}" aria-labelledby="management-plan-day">
        <h2 id="management-plan-day" tabindex="-1">${a(Gt.format(new Date(o.day)))}</h2>
        ${G(o.weather)}
        ${!i&&r.returningFromQueue?.day===o.day?`<p data-planned-queue-return>${r.returningFromQueue.members?`Резерв из очереди · `+a(r.returningFromQueue.members.map(e=>e.name).join(`, `)):`Из вчерашней очереди придут `+V(r.returningFromQueue.guests)+` гостя`}.</p>`:``}
        ${o.groupBooking?`<p data-planned-group><strong>${a(o.groupBooking.title)}</strong> · ${V(o.groupBooking.seats)} гостей по брони.
          ${o.groupBooking.missing.length?a(o.groupBooking.missing[0]):`Условия по прогнозу выполнены.`}</p>`:``}
        ${J([`Хотят прийти`,V(s.demand)],[`Мест в зале`,V(s.capacity)],[`Не хватит мест`,V(s.turnedAway)],[`Средняя подача`,V(s.minutes)+` мин`])}
        ${!i&&o.day===r.day&&r.marketing?`<a class="management-back" href="#management/marketing">Реклама и отзывы ›</a>`:``}
        ${Ke(o,i)}
        ${o.team.length||o.staffPlan?`<p data-planned-staff>${o.team.length?a(o.team.join(`, `)):`Ведёшь смену сам`}
          · Оплата команды ${H(s.wages)}</p>`:``}
        <table aria-label="Сравнение меню" data-forecast-menus>
          <thead><tr><th scope="col">Меню</th><th scope="col">Довольны</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${o.menus.map(({id:e,name:t,guests:n,liked:r,profit:i})=>{let s=e===`mixed`?`${H(o.prices.economy)} / ${H(o.prices.premium)}`:H(o.prices[e]);return`<tr data-forecast-menu="${e}"${e===o.tariff?` data-selected`:``}>
              <th scope="row">${a(t)}<small class="management-week-menu">${a(s)}</small></th><td>${V(r)} из ${V(n)}</td>
              <td class="management-${u(i)}">${c(i)}</td></tr>`}).join(``)}</tbody>
        </table>
        ${i||U?``:`<div class="management-transfer">
          <form data-menu-plan data-date="${a(o.day)}">
            <label for="menu-plan-choice">Меню на этот день</label>
            <select id="menu-plan-choice" name="tariff">
              <option value="">Обычное меню клуба</option>
              ${o.menus.map(({id:e,name:t})=>`<option value="${e}"${e===o.plan?` selected`:``}>${a(t)}</option>`).join(``)}
            </select>
            <button type="submit" class="button primary">Сохранить план</button>
          </form>
        </div>`}
        ${i?``:We(o)}
        ${i?``:Ue(o)}
        ${i?``:Ge(o,s)}
        ${!i&&r.priceBoard.length?`<a class="button secondary" href="#management/prices">К ценам меню</a>`:``}
      </section>
    </div>`}function Je(e){let t=r.premises.current;return`<article class="panel management-card management-complaint" data-complaint="${a(e.cause)}" aria-labelledby="management-complaint-title">
      <div class="management-complaint-cover">${ee(u(t.id),{sizes:`560px`})}</div>
      <h2 id="management-complaint-title" tabindex="-1">${a(e.title)}</h2>
      <div class="management-complaint-voice">
        <blockquote><p>${a(e.voice)}</p><footer>${a(e.guest)}</footer></blockquote>
      </div>
      ${e.manager?`<p>Управляющий в смене · <strong>${a(e.manager)}</strong></p>`:`<p>Ты подходишь к столику как управляющий.</p>`}
      <p>Выбери ответ, чтобы завершить смену.</p>
      <div class="management-complaint-choices" role="group" aria-label="Решение управляющего">
        ${e.choices.map(({id:t,label:n,cost:r,recovered:i,available:o,delegatedLabel:s})=>`<button type="button" class="management-menu-option management-complaint-choice" data-action="management-complaint"
            data-case-id="${a(e.id)}" data-choice="${a(t)}"${o?``:` aria-disabled="true"`}>
            <span><strong>${a(n)}</strong><b>${r?H(r):`Без расходов`}</b></span>
            ${s?`<small>${a(s)}</small>`:``}
            <small>${o?`Изменят мнение `+V(i)+` из `+V(e.table)+`.`:`Не хватает денег в кассе.`}</small>
          </button>`).join(``)}
      </div>
    </article>`}function Ye(){let e=r.groupBooking;if(!e)return``;let{id:t,accepted:n,day:i,organizer:o,title:s,text:c,requirement:l,fee:u,preparation:d,estimate:f,repeat:p}=e,m=$.format(new Date(i));return`<details class="management-fold" data-group-booking="${n?`confirmed`:`offer`}"${p&&!n?` open`:``}>
      <summary>${p?`Повторная бронь`:`Групповая бронь`} · ${a(m)}</summary>
      <div class="management-card">
        <h3>${a(s)}</h3><p><q>${a(c)}</q> · ${a(o)}</p>
        <p>${a(l)}</p>
        ${J([`За выполнение`,H(u)],[`Подготовка`,H(d)],[`Прибыль смены по прогнозу`,W(f.profit),f.profit>=0?`good`:`bad`])}
        ${f.missing.length?`<ul class="management-group-warnings">${f.missing.map(e=>`<li>${a(e)}</li>`).join(``)}</ul>`:`<p class="management-good">Прогноз соответствует условиям.</p>`}
        <button type="button" class="button ${n?`secondary`:`primary`}" data-action="management-group-booking"
          data-item="${a(t)}" data-enabled="${!n}">${n?`Отменить бронь`:`Принять групповую бронь`}</button>
        ${n?` <a class="management-back" href="#management/forecast/${a(i)}">План на этот вечер ›</a>`:``}
      </div>
    </details>`}function Xe(){if(r.complaint)return Je(r.complaint);if(r.liveClock||r.service)return`<div class="management-dashboard">
      <p>В зале идёт смена. Вернись к гостям, чтобы закончить её.</p>
      <a class="button primary" href="#room/business">Продолжить смену</a>
    </div>`;let e=r.forecast,t=r.awards,n=r.supplies?.offers.find(({id:e})=>e===r.supplies.selection),i=e.profit===0?`По прогнозу выручка покроет расходы.`:`${e.profit>0?`Ожидаемая прибыль`:`Возможный убыток`} ${H(Math.abs(e.profit))}.`;return`<div class="management-dashboard">
      <section class="management-forecast" aria-labelledby="management-forecast">
        <h2 id="management-forecast">Если открыть клуб сейчас</h2>
        <p>Гостей ожидается <strong>${V(e.guests)}</strong>. ${a(i)}</p>
        ${r.openingBudget?j(r,{e:a,count:V,money:H}):`<button type="button" class="button primary management-start" data-action="management-shift" data-quick="true" data-day="${a(r.day)}">Открыть двери · ${s(r.shiftSeconds??r.shiftMinutes*60)}</button>`}
        ${r.marketing?`<a class="management-back" href="#management/marketing">Выбрать рекламу ›</a>`:``}
        ${r.premises.current.id===`garage`?``:`<a class="management-back" href="#management/forecast">Спрос на неделю ›</a>`}
      </section>
      <div class="management-shift-options">
      ${Ye()}
      <details class="management-fold" data-shift-settings="menu">
        <summary id="management-menu">Изменить цены</summary>
        <div class="management-menus" role="group" aria-labelledby="management-menu">
          <p class="body-copy">Посмотри, как цена повлияет на число гостей и прибыль.</p>
          ${r.menuPlan?`<p class="management-plan-effect" data-current-menu-plan>Меню запланировано на сегодня.
            <a href="#management/forecast/${a(r.day)}">План недели ›</a></p>`:``}
          ${r.menu.map(e=>`<button type="button" class="management-menu-option" data-action="management-menu"
            data-item="${a(e.id)}" aria-pressed="${r.tariff===e.id}" aria-disabled="${r.tariff===e.id}">
            <span><strong>${a(e.name)}</strong><b>${e.prices?e.prices.map(({price:e})=>H(e)).join(` · `):H(e.price)}</b></span>
            <small>${a(e.description)}</small>
            ${e.estimate?`<span class="management-menu-estimate">
              <small>Гости ${V(e.estimate.guests)}</small><small>Довольны ${V(e.estimate.liked)}</small>
              <small class="management-${e.estimate.profit>=0?`good`:`bad`}">${W(e.estimate.profit)}</small>
              ${e.estimate.turnedAway>0?`<small>Без места ${V(e.estimate.turnedAway)}</small>`:``}
              ${e.awardScore==null?``:`<small class="management-menu-award">Премии ${V(e.awardScore)} / 100</small>`}</span>`:``}
          </button>`).join(``)}
          ${r.priceBoard?.length?`<a class="management-back management-cash-link" href="#management/prices">Установить свои цены <span aria-hidden="true">›</span></a>`:``}
        </div>
      </details>
      <details class="management-fold" data-shift-settings="forecast"><summary>${r.booking?`Проверить бронь и прогноз`:`Проверить прогноз`}</summary>
        <div class="management-card">
          ${q(e.name)}
          <p>${a(e.description)}</p><p>${a(r.premises.current.district.rhythm)}</p>
          ${G(e.weather)}
          ${J([`Мест`,V(e.capacity)],[`Одобрят`,`${V(e.liked)} из ${V(e.guests)}`,`good`],[`Не хватит мест`,V(e.turnedAway)])}
          ${h(r.booking,{e:a,count:V,capacity:e.capacity},!0)}
          <div class="management-service-links">
            <a href="#management/supply/flavors"><small>Точные миксы</small><strong>${V(e.mix.exact)} из ${V(e.mix.requested)}</strong></a>
            <a href="#management/supply/station"><small>Подача</small><strong>${V(e.serving.minutes)} мин</strong></a>
          </div>
          ${Ce(e)}
          <details class="management-investment"><summary>Заказы по крепости</summary>
            <div class="management-investment-body">${Oe(e,!0)}
            <a class="management-back" href="#management/supply/order">Пополнить запас ›</a></div></details>
          ${r.weeklyGoal?`<a class="management-back" href="#management/weekly">Задача недели
            ${r.weeklyGoal.selected?` · `+V(r.weeklyGoal.dates.length)+` из `+V(r.weeklyGoal.daysNeeded):``}
            <span aria-hidden="true">›</span></a>`:``}
          ${t?.nextShift?`<a class="management-back" href="#management/awards">
            Зачётный вечер · прогноз ${V(t.nextShift.score)} из 100 <span aria-hidden="true">›</span></a>`:``}
          ${t?.countedToday?`<a class="management-back" href="#management/awards">Сегодняшний результат в зачёте <span aria-hidden="true">›</span></a>`:``}
          ${e.supplyOrder?`<a class="management-back" href="#management/supply/stock">
            Расходники · ${a(e.supplyOrder.supplier)} <span aria-hidden="true">›</span></a>`:``}
          ${n?.documents===!1?`<p class="management-risk-text">При изъятии партии прогноз прибыли ${W(n.estimate.inspectedProfit)}.</p>`:``}
          ${(e.inspections??[]).map(e=>`<p data-planned-inspection>Плановый визит · ${a(e.title)}.
            ${e.cost?`В прогнозе учтено ${H(e.cost)}. <a class="management-back" href="${a(e.href)}">${a(e.actionLabel)} ›</a>`:`Зал готов.`}</p>`).join(``)}
          ${Se(e)}
        </div>
      </details>
      ${r.shifts?`<details class="management-fold" data-shift-settings="history"><summary>Что было в прошлые смены</summary>
        <div class="management-card">
          ${r.lastShift?`<a class="management-back management-cash-link" href="#management/report">Итоги последней смены</a>`:``}
          ${Ee()}
          ${r.journal.length>1?`<details class="panel management-card management-journal"><summary>Журнал вечеров</summary><ol>
            ${r.journal.slice(1).map(e=>`<li><div><strong>№${V(e.number)} · ${a(e.name)}</strong>
              <small>${V(e.guests)} гостей · ${V(e.liked)} довольны</small></div><b>${W(e.profit)}</b></li>`).join(``)}
          </ol></details>`:``}
          <a class="management-back management-cash-link" href="#management/calendar">Календарь смен</a>
        </div></details>`:``}
      </div>
    </div>`}function Ze(){let e=r.priceBoard??[];if(!e.length)return`<article class="panel management-card">
      <p>Свои цены можно установить после первой аренды.</p>
      <a class="button primary" href="#room/business">Вернуться в гараж</a>
    </article>`;let t=e.find(({id:e})=>e===(B??r.tariff))??e[0],n=U;return`<section class="management-price-board" aria-label="Цены за кальян">
      <nav class="management-award-tabs management-price-tabs" aria-label="Тарифы">
        ${e.map(({id:e,name:n})=>`<a href="#management/prices/${e}"${e===t.id?` aria-current="page"`:``}>${a(n)}</a>`).join(``)}
      </nav>
      <article class="panel management-card" data-price-board="${a(t.id)}">
        <h2>Цена за кальян</h2>
        <p>Сравнение обычных цен для меню «${a(t.menu)}».</p>
        ${t.planned==null?``:`<p data-active-planned-price>На сегодня в плане ${H(t.planned)}.
          <a href="#management/forecast/${a(r.day)}">Изменить цену вечера ›</a></p>`}
        ${n?`<p class="management-risk-text">Цены можно выбрать после закрытия смены.</p>`:``}
        <div class="management-menus" role="group" aria-label="Доступные цены">
          ${t.options.map(({price:e,estimate:{guests:r,demand:i,liked:o,profit:s}})=>{let c=e===t.current;return`<button type="button" class="management-menu-option management-price-option" data-action="management-menu-price"
              data-item="${a(t.id)}" data-total="${e}" aria-pressed="${c}" aria-disabled="${n||c}">
              <span><strong>${H(e)}</strong>${c?`<small>Обычная цена</small>`:``}</span>
              <span class="management-menu-estimate"><small>Довольны ${V(o)} из ${V(r)}</small>
                ${i>r?`<small>Без места ${V(i-r)}</small>`:``}
                <small class="management-${s<0?`bad`:`good`}" data-price-profit>Прибыль ${W(s)}</small></span>
            </button>`}).join(``)}
        </div>
      </article>
    </section>`}function Qe(e,t){let n=r.equipmentTransfers?.recipients[e.id];if(!n?.length)return``;let i=n.filter(({reason:e})=>!e);return`<details class="management-transfer" data-equipment-move="${a(e.id)}">
      <summary>Перевезти в другой зал</summary>
      ${i.length?`<form data-equipment-transfer data-from="${a(r.locations.activeId)}" data-kind="${t}" data-item="${a(e.id)}">
        <label>Куда
          <select name="to" required><option value="">Выбрать заведение</option>
            ${i.map(({id:e,name:t})=>`<option value="${a(e)}">${a(t)}</option>`).join(``)}
          </select>
        </label>
        <button type="submit" class="button secondary">Перевезти</button>
      </form>`:n.every(({reason:e})=>e===n[0].reason)?`<p>${a(n[0].reason)}</p>`:`<ul>${n.map(({name:e,reason:t})=>`<li>${a(e)} · ${a(t)}</li>`).join(``)}</ul>`}
    </details>`}function $e(e){let t=r.equipmentTransfers?.last;if(t?.kind!==e)return``;let n=t.direction===`out`;return`<aside class="panel management-card management-transfer" data-equipment-transfer-receipt tabindex="-1">
      <strong>${n?`Инвентарь отправлен`:`Инвентарь получен`}</strong>
      <p>${a(t.name)} · ${n?`в`:`из`} «${a(t.club)}»</p>
      ${n?`<button type="button" class="button secondary" data-action="management-select-location" data-item="${a(t.location)}"
        data-location-destination="room">Перейти в этот зал</button>`:`<a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>`}
    </aside>`}function et(){let e=r.roomDecor?.some(({slot:e,id:t})=>e===`table`&&t===`hookah-starter`),t=(e,t)=>`<button type="button" class="button secondary" data-action="decor-place"
      data-slot="table" data-item="${a(e)}" aria-label="${a(`Поставить «`+t+`» на столик`)}">Поставить на столик</button>`,n=(e,t)=>`<li${e.id===t.bestOffer?` data-best-price`:``}><div><strong>${a(e.supplier)}</strong>
      ${e.id===t.bestOffer?`<small class="management-good">Самая низкая цена с учётом доставки</small>`:``}
      <p>${H(e.price)} за модель · ${a(e.deliveryLabel)}${e.delivery?` ${H(e.delivery)}`:``}</p>
      <small>Гарантия ${V(e.warrantyMonths)} мес. · На складе ${V(e.stock)}</small></div>
      ${e.available?`<button type="button" class="button secondary" data-action="management-buy" data-item="${a(e.id)}"
        data-day="${a(r.day)}" data-total="${e.total}" aria-label="Купить ${a(t.name)} у поставщика ${a(e.supplier)} за ${H(e.total)}">Купить за ${H(e.total)}</button>`:`<div class="management-offer-total"><strong>Итого ${H(e.total)}</strong>
          <small>${e.total>r.balance?`Не хватает `+H(e.total-r.balance):a(e.reason)}</small></div>`}</li>`;return`<section class="management-list" aria-label="Модели и поставщики">
      ${r.bowls?be:``}
      ${$e(`hookah`)}
      ${r.starterGear?`<article class="panel management-card management-current-gear" data-equipment="hookah-brass">
        <header class="management-model">${D(`hookah-starter`)}<div>${q(`Старый кальян`)}
          <p>Колба из старой банки, шланг держится на изоленте. Достался вместе с гаражом.</p></div></header>
        ${e?`<p class="management-good" data-model-equipped tabindex="-1">Стоит на столике</p>`:t(`hookah-brass`,`Старый кальян`)}
      </article>`:``}
      ${r.equipment.map(e=>{let r=e.offers.find(({id:t})=>t===e.bestOffer),i=r?`Прогноз при покупке за `+H(r.total):`Прогноз после установки`;return`<article class="panel management-card" data-equipment="${a(e.id)}">
        <header class="management-model">${D(e.id)}
          <div><span>${a(e.brand)}</span>${q(e.name)}<p>${a(e.description)}</p></div></header>
        ${e.presentationRate?`<p class="management-plan-effect" data-presentation-rate>Дополнительная подача · ${H(e.presentationRate)} за заказ
          ${e.presentation?`<br>По прогнозу ${V(e.presentation.orders)} заказов на ${H(e.presentation.revenue)}`:``}</p>`:``}
        ${he(e.estimate,i)}
        ${e.owned?`<footer class="management-purchased"><div><strong>В клубе · ${V(e.quantity)} шт.</strong>
          <p>${a(e.purchase.supplier)} · ${e.warrantyDays>0?`гарантия ещё `+V(e.warrantyDays)+` дн.`:`гарантия закончилась`}</p>
          ${e.equipped?`<p class="management-good" data-model-equipped tabindex="-1">Стоит на столике</p>`:``}</div>
          ${e.equipped?`<a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>`:t(e.id,e.name)}</footer>
          <details class="management-fold"><summary>Купить ещё один</summary><ol class="management-offers">
            ${e.offers.map(t=>n(t,e)).join(``)}</ol></details>
          ${Qe(e,`hookah`)}`:`<ol class="management-offers">
          ${e.offers.map(t=>n(t,e)).join(``)}
        </ol>`}
      </article>`}).join(``)}
    </section>`}function tt(){return r.bowls?`<section class="management-list" aria-label="Чаши клуба">${be}
      ${$e(`bowl`)}
      ${r.bowls.options.map(e=>`<article class="panel management-card" data-bowl-item="${a(e.id)}">
        <header class="management-model">
          <i class="management-bowl" data-visual="${a(e.visual)}" aria-hidden="true"></i>
          <div><span>${a(e.brand)}</span>${q(e.name)}<p>${a(e.description)}</p></div></header>
        <p class="management-plan-effect">${a(e.effectText)}</p>
        ${e.supplier?`<p>${a(e.supplier)} · ${H(e.price)}</p>`:``}
        ${e.equipped?`<p class="management-good">Стоит на кальяне</p>`:e.owned?`<button type="button" class="button secondary" data-action="management-equip-bowl" data-item="${a(e.id)}">Поставить</button>`:e.available?`<button type="button" class="button secondary" data-action="management-buy-bowl" data-item="${a(e.id)}"
              data-total="${e.price}" data-quote="${a(e.quote)}">Купить за ${H(e.price)}</button>`:`<p class="management-unavailable">${a(e.reason)}</p>`}
        ${e.purchase?Qe(e,`bowl`):``}
      </article>`).join(``)}
    </section>`:et()}function Y(){if(!r.supplies)return et();let{selection:e,offers:t}=r.supplies,n=t=>{let n=t.documents===!1;return`<article class="panel management-card management-supply-option" data-supply-option="${a(t.id)}"${n?` data-risk`:``}>
        <div class="management-title-row">${q(t.name)}${t.supplier?`<span>${a(t.supplier)}</span>`:``}</div>
        <p>${a(t.description)}</p>
        ${n?J([`Партия`,V(t.stock)+` ед.`],[`За единицу`,H(t.unitPrice)],[`Вся партия с доставкой`,H(t.stock*t.unitPrice+t.fee)],[`Прибыль при изъятии`,W(t.estimate.inspectedProfit),t.estimate.inspectedProfit>=0?`unavailable`:`bad`]):t.supplier?J([`Партия на гостей`,V(t.stock)],[`Скидка на гостя`,H(t.discount)],[`Получение партии`,H(t.fee)],[t.estimate.netSavings>=0?`Экономия за вечер`:`Доплата за вечер`,H(Math.abs(t.estimate.netSavings)),t.estimate.netSavings>=0?`good`:`bad`]):``}
        ${J([`Довольны по прогнозу`,V(t.estimate.liked)],[n?`Прибыль без изъятия`:`Прибыль по прогнозу`,W(t.estimate.profit),t.estimate.profit>=0?`good`:`bad`])}
        ${t.estimate.cashShortfall?`<p class="management-risk-text">Для запаса на проверку нужно ещё ${H(t.estimate.cashShortfall)}.</p>`:``}
        <button type="button" class="button ${e===t.id?`secondary`:`primary`}" data-action="management-supplies"
          data-item="${a(t.id)}" data-quote="${a(t.quote)}" aria-pressed="${e===t.id}" aria-disabled="${e===t.id}">
          ${e===t.id?`Выбрано на вечер`:`Выбрать на вечер`}</button>
      </article>`};return`<section class="management-list" aria-label="Расходники клуба">${be}
      <article class="panel management-card management-supply-overview">
        <h2>Расходники на вечер</h2>
        <p>Расходы попадут в чек смены. Сверх партии действует обычная цена.</p>
      </article>
      <h2 class="management-section-heading">С документами</h2>
      ${t.filter(({documents:e})=>e).map(n).join(``)}
      <div class="management-section-heading"><h2>Без документов</h2>
        <p>Вероятность игровой проверки в этом районе · ${V(r.premises.current.district.inspectionRate)}%. При проверке изымут всю партию и придётся оплатить замену.</p></div>
      ${t.filter(({documents:e})=>!e).map(n).join(``)}
    </section>`}function X(){return`<section class="management-list" aria-label="Улучшения зала">
      ${Pe(r.station.damage,xe)}
      ${de(r,a)}
      ${ae(r.standards,a)}
      ${ge(r,U,{e:a,count:V,money:H,investment:he})}
      <details class="panel management-card room-furnishings">
        <summary>Декор <small>Установлено ${r.furnishings?.filter(({installed:e})=>e).length??0} / ${r.furnishings?.length??0}</small></summary>
        <ul>${(r.furnishings??[]).map(({id:e,name:t,note:n,cost:i,installed:o})=>`<li>
          <div><strong>${a(t)}</strong><small>${a(n)}</small></div>
          ${o?`<span>В зале</span>`:`<button class="button secondary" type="button" data-action="management-upgrade" data-item="${a(e)}"
            aria-label="Купить ${a(t)} за ${H(i)}"${i>r.balance||U?` disabled`:``}>${H(i)}</button>`}</li>`).join(``)}</ul>
        <a class="management-back" href="#room/business/walk">Посмотреть зал ›</a>
      </details>
      <article class="panel management-card">
        ${q(`Кухня`)}
        <p>${r.kitchen.current?a(r.kitchen.current.name):`Добавь горячие закуски к меню клуба.`}</p>
        <a class="button secondary" href="#management/interior/kitchen">Кухня и повар</a>
      </article>
      ${rt()}
      ${it()}
      <a class="button secondary management-link" href="#decor/club">Оформить зал</a>
    </section>`}function Z(){let{current:e,next:n,cook:i,menu:o}=r.kitchen,s=r.forecast.kitchen,c=r.staff.filter(({hired:e,roleId:t})=>e&&t===`cook`),l=c.find(({id:e})=>e===i?.id),u=U,d=l?r.uniform.current.care:0,f=s&&[[`Выручка`,s.revenue],[`Продукты`,-s.ingredients],[`Ставка повара`,-(l?.wage??0)],[`Содержание кухни`,-s.upkeep],...d?[[`Уход за формой повара`,-d]]:[]],p=f?.reduce((e,[,t])=>e+t,0);return`<section class="management-list" aria-label="Оборудование и работа кухни">
      ${e?`<article class="panel management-card" data-kitchen="${a(e.id)}" tabindex="-1">
        ${q(e.name)}<p>${a(s?.menu??e.menu)}</p>
        ${l?`<div class="management-person management-kitchen-cook">
          ${t(l,r.uniform.current.id)}
          <div><small class="management-good">Повар в графике</small><strong>${a(l.name)}</strong>
            <small>${V(l.stars)} из 5 звёзд · ${H(l.wage)} за смену</small></div>
        </div>`:`<p>Кухня закрыта, пока повара нет в смене.</p>`}
        ${l?J([`Заказы по прогнозу`,`${V(s.served)} из ${V(s.ordered)}`],[`Результат кухни`,W(p),p<0?`bad`:`good`]):``}
        ${o?.plan?`<p class="management-plan-effect" data-current-kitchen-plan>Блюда запланированы на сегодня.</p>`:``}
        ${o&&!u?`<details class="management-investment" data-kitchen-menu>
          <summary>Меню кухни · ${a(o.options.find(({id:e})=>e===o.selected).name)}</summary>
          <div class="management-choices management-investment-body">${o.options.map(({id:e,name:t,description:n,estimate:r})=>{let i=e===o.selected;return`<button type="button" class="management-menu-option" data-action="management-kitchen-menu" data-item="${a(e)}"
              aria-pressed="${i}" aria-disabled="${i}"><strong>${a(t)}</strong><small>${a(n)}</small>
              ${r?`<span class="management-menu-estimate"><small>${V(r.served)} из ${V(r.ordered)} заказов</small>
                <small>Выручка кухни ${H(r.revenue)}</small><small>Прибыль клуба ${W(r.profit)}</small></span>`:``}</button>`}).join(``)}</div>
        </details>`:``}
        <details class="management-breakdown"><summary>Доходы и расходы кухни</summary><dl>
          ${[...f,[`Итого по кухне`,p]].map(([e,t])=>`<div><dt>${a(e)}</dt><dd>${W(t)}</dd></div>`).join(``)}
        </dl></details>
        ${!u&&!l?c.length?`<div class="management-cook-controls">
          ${c.map(({id:e,name:t})=>`<button type="button" class="button primary" data-action="management-staff-schedule"
            data-item="${a(e)}" data-enabled="true">${a(t)} · в смену</button>`).join(``)}</div>`:`<a class="button primary" href="#management/team/jobs/cook">Найти повара</a>`:``}
        <div class="inline-actions">
          <a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>
          ${l?`<a class="button secondary" href="#management/team">График</a>`:``}
          ${u?``:`<a class="button secondary" href="#management/forecast/${a(r.day)}">Меню по дням</a>`}
        </div>
      </article>`:``}
      ${n?`<article class="panel management-card" data-kitchen-offer="${a(n.id)}">
        ${q(n.name)}
        <p>${a(n.menu)}. Содержание ${H(n.upkeep)} за смену.</p>
        ${n.estimate?.kitchenOrders==null?`<p>Для работы кухни нужен повар.</p>`:J([`Заказов за смену`,`${V(s?.served??0)} → ${V(n.estimate.kitchenOrders)}`],[`Изменение прибыли клуба`,W(n.estimate.profitDelta),n.estimate.profitDelta<0?`bad`:`good`])}
        ${u?`<p>Оборудование можно установить после смены.</p>`:n.available?`<button type="button" class="button primary" data-action="management-kitchen" data-item="${a(n.id)}" data-total="${n.price}">
            ${e?`Расширить за `:`Оборудовать за `}${H(n.price)}</button>`:`<p class="management-unavailable">${a(n.reason)}</p>`}
      </article>`:``}
    </section>`}function nt(){let e=r.staff.filter(({onDuty:e})=>e),n=[e.find(({roleId:e})=>e!==`cook`),e.find(({roleId:e})=>e===`cook`)].filter(Boolean);n.length||n.push({id:`wardrobe-waiter`,roleId:`waiter`});let i=U;return`<section class="management-list management-wardrobe-list" aria-label="Комплекты формы команды">
      ${i?`<p class="management-facility-note">Сменить форму можно после закрытия смены.</p>`:``}
      ${r.uniform.options.map(r=>{let{guests:o,liked:s,profit:c,kitchenOrders:l}=r.estimate;return`<article class="panel management-card management-wardrobe" data-uniform-option="${a(r.id)}"${r.installed?` data-uniform-equipped`:``} tabindex="-1">
          <div class="management-wardrobe-header">
            <div>${q(r.name)}${r.installed?`<small class="management-good">Выбрано</small>`:``}</div>
            <div class="management-uniform-preview">${n.map(e=>t(e,r.id)).join(``)}</div>
          </div>
          ${r.id===`personal`?``:`<p>${a(r.description)}</p>`}
          ${J([`Довольны по прогнозу`,`${V(s)} из ${V(o)}`],[`Прибыль клуба`,W(c),c<0?`bad`:`good`])}
          <p class="management-wardrobe-cost"><span>Уход <strong>${H(r.shiftCare)}</strong> за смену</span>
            ${l==null?``:`<span>Заказы кухни <strong>${V(l)}</strong></span>`}</p>
          ${r.installed&&e.length?`<a class="management-back" href="#room/business/walk">Посмотреть команду в зале ›</a>`:r.installed||i?``:r.available?`<button type="button" class="button secondary" data-action="management-uniform" data-item="${a(r.id)}" data-total="${r.cost}">
                ${r.owned?`Надеть комплект`:`Купить за `+H(r.cost)}</button>`:`<p class="management-unavailable">Нужно ${H(r.cost)}. Не хватает денег в кассе.</p>`}
        </article>`}).join(``)}
    </section>`}function rt(){if(!r.premises)return``;let{current:e,next:t,offers:n=t?[t]:[]}=r.premises,i=n.some(({specialty:e})=>e);return`<article class="panel management-card management-leases">
      <div class="management-title-row">${q(e.name)}<a class="management-back" href="#room/business/walk">Посмотреть ›</a></div>
      <p>${a(e.description)}</p>
      <p>${a(e.district.name)} · ${a(e.district.guests)}</p>
      ${e.specialty?`<p class="management-property-specialty">${a(e.specialty)}</p>`:``}
      ${J([`Мест в помещении`,V(e.baseSeats)],[`Аренда за вечер`,H(e.rent)])}
      ${n.length?`${i?`<details class="management-fold management-lease-choices">
        <summary>Сравнить помещения · ${V(n.length)}</summary>`:`<h3>Варианты переезда</h3>`}
        <div class="management-lease-offers">
        ${n.map(e=>`<section class="management-lease-offer" data-premises-offer="${a(e.id)}">
          <header class="management-lease-preview${e.specialty?` management-lease-preview--large`:``}">
            ${ee(e.style??u(e.id),{sizes:e.specialty?zt:`100px`,lazy:i})}
            <div><h4>${a(e.name)}</h4>${e.specialty?`<p>${a(e.district.name)} · ${a(e.district.rhythm)}</p>`:``}</div>
          </header>
          <p>${a(e.description)}</p>
          ${e.specialty?`<p class="management-property-specialty">${a(e.specialty)}</p>`:``}
          ${J([`Залог`,H(e.total)],[`Аренда за вечер`,H(e.rent)],[`Мест в помещении`,V(e.baseSeats)],[`Смены для переезда`,`${V(Math.min(r.shifts,e.minShifts))} из ${V(e.minShifts)}`])}
          ${e.estimate?`<p class="management-lease-estimate">Прогноз при текущем меню
            <span>${V(e.estimate.guests)} гостей · ${V(e.estimate.liked)} довольны · ${W(e.estimate.profit)}</span></p>`:``}
          ${e.available?`<button type="button" class="button primary" data-action="management-lease" data-item="${a(e.id)}"
            data-day="${a(e.day)}" data-total="${e.total}">Арендовать за ${H(e.total)}</button>`:`<p>${a(e.reason)}</p>`}
        </section>`).join(``)}
      </div>${i?`</details>`:``}`:``}
    </article>`}function it(){let e=r.progression;if(!e)return``;let{stage:t,expansion:n,establishment:i,milestones:o,secondRoomPlan:s}=e,c=e=>`<ul class="management-goals">${e.map(({label:e,current:t,target:n,met:r})=>`<li><span class="management-${r?`good`:`unavailable`}" aria-hidden="true">${r?`✓`:`○`}</span>
      <span>${a(e)}</span><strong>${V(t)} / ${V(n)}</strong></li>`).join(``)}</ul>`;return`<article class="panel management-card management-growth">
      <div class="management-title-row">${q(t.name)}<span>Развитие заведения</span></div>
      ${t.id===`starter`?`<h3>Стать клубом района</h3>${c(i.requirements)}`:``}
      <h3 tabindex="-1" data-expansion-focus>${n.open?`Второй зал открыт`:`Открыть второй зал`}</h3>
      ${n.open?`<a class="button secondary" href="#room/second">Посмотреть второй зал</a>
        ${s?`<div class="management-second-room">
          <h3 id="management-second-room-plan">Как работает зал</h3>
          <p>Режим сохраняется для следующих смен.</p>
          <div class="management-menus" role="group" aria-labelledby="management-second-room-plan">
            ${s.options.map(({id:e,name:t,description:n,extraSeats:r,shiftCost:i,estimate:o})=>{let c=e===s.selected;return`<button type="button" class="management-menu-option" data-action="management-second-room" data-item="${e}"
                aria-pressed="${c}" aria-disabled="${c}">
                <span><strong>${a(t)}</strong><b>${H(i)} за вечер</b></span>
                ${n?`<small>${a(n)}</small>`:``}
                <span class="management-menu-estimate"><small>Мест ${V(o.capacity)}${r?` (+${V(r)})`:``}</small>
                  <small>Гостей ${V(o.guests)}</small><small>Довольны ${V(o.liked)}</small>
                  <small class="management-${o.profit>=0?`good`:`bad`}">${W(o.profit)}</small></span>
              </button>`}).join(``)}
          </div>
        </div>`:``}`:`<p>+${V(n.extraSeats)} мест за вечер · ${H(n.shiftCost)} за полную посадку</p>${c(n.requirements)}
        ${n.available?`<button type="button" class="button primary" data-action="management-expand" data-total="${n.cost}">Открыть за ${H(n.cost)}</button>`:`<p>${H(n.cost)} на открытие · ${a(n.reason)}</p>`}`}
      <div class="inline-actions management-certificates">
        <a class="button secondary" href="#management/certificates">Сертификаты клуба</a>
        ${o?.establishedDay?me(`district-club`,`Сертификат клуба района`):``}
        ${o?.secondRoomDay?me(`second-room`,`Сертификат второго зала`):``}
      </div>
    </article>`}function at(){let e=r.progression,t=e?.milestones;return`<section class="panel management-card" aria-labelledby="management-certificates-title">
      <h2 id="management-certificates-title">Сертификаты клуба</h2>
      <p>Скачай подписанный сертификат в JSON. При желании добавь адрес подключённого TON-кошелька.</p>
      <ul class="management-certificate-grid">${[[`first-lease`,`Первый договор аренды`,t?.firstLeaseDay,`Арендуй первый зал.`,!!(r.premises&&r.premises.current.id!==`garage`)],[`district-club`,`Клуб района`,t?.establishedDay,`Проведи три смены и собери пять постоянных гостей.`,e&&e.stage.id!==`starter`],...[[`branch-story`,`Второй адрес`,t?.branchStoryDay],[`club-story`,`Клуб на виду`,t?.clubStoryDay],[`neighbor-story`,`Свет в соседнем окне`,t?.neighborStoryDay]].filter(([,,e])=>e),[`second-room`,`Два зала`,t?.secondRoomDay,`Открой второй зал в разделе «Зал».`,e?.expansion.open]].map(([e,t,n,r,i])=>`<li${n?` data-earned`:``}>
          <h3>${a(t)}</h3>
          ${n?`<p class="management-good"><time datetime="${a(n)}">${a(Gt.format(new Date(n+`T12:00:00Z`)))}</time></p>
            ${me(e,`Открыть сертификат`,`Открыть сертификат «${t}»`)}`:`<p>${a(i?`В сохранении нет даты достижения.`:r)}</p>`}
        </li>`).join(``)}</ul>
      ${r.awards?.trophies?.length?`<h3>Кубки среди заведений мира</h3>
        <ul class="management-certificate-grid">${r.awards.trophies.map(({id:e,title:t,day:n,score:r})=>`<li data-earned>
          <h4>${a(t)}</h4>
          <p class="management-good">${V(r)} из 100 · <time datetime="${a(n)}">${a(Gt.format(new Date(n)))}</time></p>
          ${me(`award-`+e,`Открыть сертификат`,`Открыть сертификат «${t}»`)}
        </li>`).join(``)}</ul>`:``}
    </section>`}function ot(){if(!r.training)return``;let{active:e,courses:t}=r.training;return`<article class="panel management-card management-training">
      <div class="management-title-row">${q(`Обучение команды`)}</div>
      ${e?`<aside class="management-story-note"><strong>${a(e.staffName)} · ${a(e.name)}</strong>
        <p>${V(e.completedShifts)} из ${V(e.totalShifts)} смен пройдено</p>
        ${e.paused?`<p>Курс продолжится, когда сотрудник вернётся в смену.</p>`:``}</aside>`:``}
      <ol class="management-offers">${t.map(e=>`<li><div>
        <strong>${a(e.name)} · ${a(e.staffName)}</strong><p>${a(e.description)}</p>
        <small>${V(e.shifts)} смены · ${a(e.benefit)}</small></div>
        ${e.available?`<button type="button" class="button secondary" data-action="management-train"
          data-item="${a(e.id)}" data-staff="${a(e.staff)}" data-total="${e.cost}">Начать за ${H(e.cost)}</button>`:`<span class="management-${e.status===`completed`?`good`:`unavailable`}">${a(e.reason)}</span>`}
        </li>`).join(``)}</ol>
    </article>`}function st(){let e=r.awards;if(!e)return Xe();let t=Rt(e)[0],{sample:n,diagnostic:i,nextShift:o,trophies:s=[],countedShifts:c=[]}=e,l=e.enabled?`<button type="button" class="button secondary" data-action="management-awards" data-enabled="false">Приостановить участие</button>`:`<button type="button" class="button primary" data-action="management-awards" data-enabled="true">Участвовать в премиях</button>`;return`<section class="management-list management-awards" aria-label="Премии кальянных заведений">
      ${ye}
      <article class="panel management-card management-awards-overview">
        <div class="management-title-row">${q(`Премии кальянных`)}<span>Город · Край · Страна</span></div>
        <p>После вступления засчитывается первый сыгранный вечер за московский день. Таблицы учитывают последние ${V(e.windowDays)} дней.</p>
        ${e.enabled?J([`Дней в зачёте`,`${V(n.days)} · минимум ${V(e.minDays)}`],[`Баллы клуба`,n.score==null?`—`:`${V(n.score)} из 100`],[`Довольны`,`${V(n.satisfaction)}%`,`good`],[`Вернулись`,`${V(n.returnRate)}%`]):`<p>Начни участие и проведи вечера в ${V(e.minDays)} разных дня, чтобы получить место в таблицах.</p>`}
        ${e.enabled&&!e.eligible?`<p>Зачёт открыт. Твоё место появится после ${V(e.minDays)} разных дней со сменами.</p>`:``}
        ${e.countedToday?`<p class="management-good">Сегодняшний результат уже в зачёте.</p>`:``}
        ${c.length?`<details class="management-breakdown management-award-days"><summary>Зачётные дни</summary><dl>
          ${c.map(({day:e,number:t})=>`<div><dt><time datetime="${a(e)}">${a($.format(new Date(e)))}</time></dt>
            <dd>${t==null?`Смена засчитана`:`Смена №${V(t)}`}</dd></div>`).join(``)}
        </dl></details>`:``}
        ${i?`<aside class="management-story-note"><strong>${a(i.name)} · минус ${V(i.lostPoints)} балла</strong>
          <p>${a(Vt[i.id])}</p></aside>`:``}
        <details class="management-breakdown"><summary>За что начисляются баллы</summary><dl>
          ${e.criteria.map(({id:e,name:t,weight:n,target:r})=>`<div><dt>${a(t)}${e===`satisfaction`?``:`, максимум при ${V(r)}%`}</dt><dd>${V(n)} баллов</dd></div>`).join(``)}
        </dl></details>
        ${l}
        ${s.length?`<div class="inline-actions management-certificates">
          <a class="button secondary" href="#room/business/walk">Кубки в зале · ${V(s.length)}</a>
          <a class="button secondary" href="#management/certificates">Сертификаты</a></div>`:`<p>Первое место среди заведений мира по итогам зачётного вечера приносит кубок в зал.</p>`}
      </article>
      ${o?`<article class="panel management-card management-award-forecast" aria-labelledby="management-award-forecast">
        <h2 id="management-award-forecast">Прогноз на зачётный вечер</h2>
        ${t?`<p data-city-goal>Игровой соперник дня · «${a(t.name)}» · ${V(t.score)} из 100.
          После смены сравни в отчёте, как отзывы изменили разрыв.</p>`:``}
        ${J([`Баллы клуба`,`${V(o.score)} из 100`,`good`],[`Дней в зачёте`,o.days<e.minDays?`${V(o.days)} из ${V(e.minDays)}`:V(o.days)])}
        ${o.ranks.length?`<p>Места среди заведений мира</p>
          ${J(...o.ranks.map(({id:e,name:t,rank:n})=>[e===`region`?`Край`:t,`№${V(n)}`]))}`:``}
        <a class="button secondary" href="#management">К подготовке смены</a>
      </article>`:``}
      ${e.venueDirectory?.length?`<details class="panel management-card management-scouting">
        <summary>Посетить заведения мира</summary>
        <ul>${e.venueDirectory.map(({id:e,name:t,place:n})=>`<li><a href="${Yt(e)}">
          <strong>${a(t)}</strong><small>${a(n)}</small></a></li>`).join(``)}</ul>
      </details>`:``}
      ${e.leagues.map(e=>ct(e)).join(``)}
    </section>`}function ct(e,t=null){let{id:n,name:r,place:i,top:o,bottom:s,personal:c,award:l,total:u}=e,d=e=>`<ol class="management-ranking">${e.map(e=>{let t=e.id===`your-club`,n=t?`Твой клуб`:e.place,r=e.simulated?Yt(e.id):e.roomId?Xt(e.roomId):null,i=`<strong>${a(e.name)}${r?` <span aria-hidden="true">›</span>`:``}</strong><small>${a(n)}</small>`,o=r?`<a class="management-competitor-link" href="${r}">${i}</a>`:i;return`<li${t?` class="management-ranking-own"`:``}><span>${V(e.rank)}.</span>
        <div>${o}</div><b>${V(e.score)}</b></li>`}).join(``)}</ol>`,f=s.length>0&&c?.rank===s[0].rank&&c.rank>1;return`<article class="panel management-card management-league" data-league="${a(n)}">
      <div class="management-title-row">${q(n===`region`?`Край`:r)}<span>Клубов в зачёте · ${V(u)}</span></div>
      ${i?`<p>${a(i)}</p>`:``}
      ${l?`<strong class="management-good">${a(l)}</strong>`:``}
      ${c?`<p>Твоё место <b>№${V(c.rank)}</b>${f?` · последнее место`:``}</p>`:``}
      ${t&&u<t?`<p>Титул разыгрывается, когда в зачёте есть ${V(t)} клуба.</p>`:``}
      ${o.length?`<div class="management-standings"><div><h3>Лучшие результаты</h3>${d(o)}</div>
        ${s.length?`<div><h3>Худшие результаты</h3>${d(s)}</div>`:``}</div>`:``}
    </article>`}function lt(){let e=S?`#management/awards/players`:`#management/awards`,t=S?`К клубам игроков`:`К премиям`;if(!y)return`<div class="annex-layout"><section class="panel management-card">
      <h1 tabindex="-1" data-focus>Заведение недоступно</h1>
      <a class="button secondary" href="${e}">${t}</a></section></div>`;let{club:n,day:r,shiftChallenge:i,social:s}=y,{name:c,place:d,id:f,sample:p,showcase:m}=n,h=S?u(n.premises):n.style,g=k(r,f,h);return`<div class="annex-layout management-competitor">
      <header class="page-heading lobby-heading"><div><span>${a(d)}</span><h1 tabindex="-1" data-focus>${a(c)}</h1></div>
        <a class="button secondary" href="${e}">${t}</a></header>
      <section class="panel room-world" aria-label="${a(c)}">
        ${o({style:h,decorations:n.decorations,bowl:n.bowl,improvements:n.improvements,floorLayout:n.floorLayout,floorPositions:n.floorPositions,...m?{kitchen:m.kitchen,weather:m.weather,station:{stove:m.stove,flavors:m.flavors,rack:m.rack,publicShelf:!0,workbench:{accessories:m.accessories??[]}}}:{},seatedGuests:!0,tablePortraits:g.portraits})}
        ${m?`<ul class="management-room-team" aria-label="Оснащение зала">
          <li>${a(m.stove.name)}</li>${m.kitchen?`<li>${a(m.kitchen.name)}</li>`:``}
          ${(m.accessories??[]).map(({name:e})=>`<li>${a(e)}</li>`).join(``)}</ul>`:``}
        <p class="room-note" data-award-venue-note aria-live="polite">${a(n.entrance)}</p>
      </section>
      ${S&&s?.canInteract===!1?``:l()}
      ${s?on(s,{e:a,count:V}):``}
      ${m?.flavors.length?`<details class="panel management-card management-scouting" data-award-shelf>
        <summary>Ароматы на полке · ${V(m.flavors.length)}</summary>
        <ul class="management-room-team">${m.flavors.map(({brand:e,name:t})=>`<li><b>${a(t)}</b> · ${a(e)}</li>`).join(``)}</ul>
      </details>`:``}
      ${i?`<section class="panel management-card management-competitor-stats" aria-labelledby="room-match-title">
        <h2 id="room-match-title">Вызов клуба</h2><p>Проведи смену у себя. Вместе с хозяином зала соберите три звезды на общей открытке.</p>
        ${J([`Баллы за смену · `+$.format(new Date(r)),`${V(i.score)} из 100`],[`Гостей приняли`,V(i.guests)])}
        <button type="button" class="button primary" data-action="room-challenge" data-day="${a(r)}">
          К вызову</button>
      </section>`:``}
      ${p?`<section class="panel management-card management-competitor-stats" aria-labelledby="management-comp-score">
        <h2 id="management-comp-score">Результаты заведения</h2>
        ${S?J([`Баллы`,`${V(p.score)} из 100`]):`<p>Зачёт с ${a($.format(new Date(n.from)))} по ${a($.format(new Date(r)))}</p>
          ${J([`Баллы`,`${V(p.score)} из 100`],[`Довольны`,`${V(p.satisfaction)}%`],[`Постоянные гости`,`${V(p.returnRate)}%`],[`Доля прибыли`,`${V(p.margin)}%`])}`}
      </section>`:``}
    </div>`}function ut(){if(!m)return`<section class="management-list management-awards" aria-label="Клубы игроков">${ye}
      <article class="panel management-card management-awards-overview"><h2>Таблица недоступна</h2>
        <button type="button" class="button secondary" data-action="refresh">Обновить</button></article></section>`;let{publication:e,minimumClubs:t,leagues:n,openRooms:r=[],favoriteRooms:i=[]}=m,o=e.cities.find(({id:t})=>t===e.city);return`<section class="management-list management-awards" aria-label="Клубы игроков">${ye}
      ${sn(r,i,{e:a,count:V})}
      <article class="panel management-card management-awards-overview">
        <div class="management-title-row">${q(`Премии среди игроков`)}
          <button type="button" class="button secondary" data-action="refresh">Обновить</button></div>
        <p>Здесь соревнуются клубы игроков. В городе, крае и стране сравниваются первые смены за московский день по тем же правилам.</p>
        ${e.published?`<p class="management-good">Твой клуб участвует · ${a(o.name)}, ${a(o.regionName)}</p>
          <section class="management-story-note management-player-room" aria-labelledby="player-room-title">
            <h3 id="player-room-title">Визиты в твой зал</h3>
            <p>Гости увидят интерьер, оборудование, витрину ароматов и баллы премии.</p>
            <div class="inline-actions"><button type="button" class="button secondary" data-action="management-awards-room"
              data-enabled="${!e.roomId}">${e.roomId?`Закрыть зал для гостей`:`Открыть зал для гостей`}</button>
              ${e.roomId?`<a class="button secondary" href="${Xt(e.roomId)}">Посмотреть открытый зал</a>`:``}</div>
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
            ${o?`<p>Город клуба · <strong>${a(o.name)}</strong></p>`:`<label for="award-home">Игровой город клуба</label><select id="award-home" required>
                <option value="">Выбрать город</option>${e.cities.map(({id:e,name:t,regionName:n})=>`<option value="${a(e)}">${a(t)} · ${a(n)}</option>`).join(``)}</select>
                <p>Выбор города закрепится за клубом после вступления.</p>`}
            <p>Другие игроки увидят название твоего клуба, вымышленный город и баллы.</p>
            <button type="button" class="button primary" data-action="management-awards-profile" data-enabled="true">Включить участие среди игроков</button>
          </div>`:`<p>Участие по сменам сейчас приостановлено.</p>
            <a class="button secondary" href="#management/awards">Открыть зачёт премий</a>`}
      </article>
      ${n.map(e=>ct(e,t)).join(``)}
    </section>`}let dt=r.premises?.current;if(i===`visit`)return lt();let ft=()=>Ne(r,xe),pt=()=>Fe(r,xe),mt=()=>ue(r,xe),ht={e:a,count:V,money:H,signedMoney:W,metrics:J,investment:he},gt={evening:Xe,supply:et,bowls:tt,supplies:Y,flavors:ft,station:pt,tobacco:mt,interior:X,hallPlan:()=>fe(r,U,{e:a,count:V,money:H}),kitchen:Z,team:()=>n(r,ot(),ht),jobs:()=>c(r,L??null,ht),uniform:nt,prices:Ze,awards:st,players:ut,certificates:at,report:je,cash:Be,calendar:He,planning:qe,weekly:Ve,locations:Re,reviews:ze,marketing:()=>N(r,{e:a,count:V,money:H}),development:()=>b(r,{e:a,count:V,money:H}),standards:()=>z(r,{e:a,count:V,money:H})},_t=i===`kitchen`||i===`uniform`,vt=i===`prices`,yt=i===`interior`||i===`hallPlan`,Q=[`evening`,`report`,`planning`,`marketing`,`development`,`standards`].includes(i)||yt||_t||vt,bt={report:`Итоги смены`,marketing:`Реклама`,development:`Фонд развития`,standards:`Стандарты клуба`,interior:`Улучшения зала`,hallPlan:`План зала`,kitchen:`Кухня`,uniform:`Форма команды`,prices:`Цены клуба`,planning:P?`Прогноз до аренды`:`Спрос на неделю`,supply:`Оборудование`,bowls:`Чаши клуба`,supplies:`Расходники`,station:`Печи и уголь`,flavors:`Полка ароматов`,tobacco:`Закупки`,team:`Команда`,jobs:`Биржа труда`,awards:`Премии`,players:`Клубы игроков`,certificates:`Достижения`,cash:`Касса`,calendar:`Календарь смен`,weekly:`Итоги недели`,locations:`Мои заведения`,reviews:`Отзывы гостей`,evening:r.complaint?`Разговор с гостем`:`Подготовка к смене`}[i]??`Управление клубом`,xt=`<details class="management-fold management-sections-menu" data-shift-settings="sections">
    <summary>Разделы клуба</summary>
    <nav class="management-tabs"${r.awards?` data-awards`:``} aria-label="Управление клубом">${ve}</nav>
    <div class="management-header-links">
      <a class="management-back management-cash-link" href="#management/locations"${i===`locations`?` aria-current="page"`:``}>Заведения <span>${V(r.locations.clubs.length)}</span></a>
      <a class="management-back management-cash-link" href="#management/reviews"${i===`reviews`?` aria-current="page"`:``}>Отзывы <span>${K(r.reviews.sample.average)}</span></a>
      ${r.cash&&i!==`cash`?`<a class="management-back management-cash-link" href="#management/cash">Касса и операции</a>`:``}
    </div>
  </details>`;return`<div class="management-shell${Q?` management-shell-focused`:``}">
    <header class="${Q?`management-compact-heading`:`management-banner panel`}">
      <div>${i===`report`?``:P?`<a class="management-back management-cash-link" href="#management/locations">‹ К списку заведений</a>`:i===`hallPlan`?`<a class="management-back management-cash-link" href="#management/interior">‹ Улучшения зала</a>`:vt||i===`planning`?`<a class="management-back management-cash-link" href="#management">‹ К подготовке смены</a>`:`<a class="management-back management-cash-link" href="#room/business">‹ К клубу</a>`}
        <h1 tabindex="-1" data-focus>${bt}</h1>
        ${_t||yt?`<p class="management-facility-balance">В кассе ${H(r.balance)}</p>`:vt?`<p class="management-facility-balance">${a(r.locations.activeName)} · ${a(dt.district.name)}</p>`:Q?``:`<p><strong>${a(r.locations.activeName)}</strong> · ${a(dt.district.name)}</p>`}</div>
      ${Q||i===`cash`?``:J([`Игровая касса`,H(r.balance)],[`Постоянных гостей`,V(r.regulars)])}
    </header>
    ${Q?``:xt}
    ${r.complaint&&i!==`evening`?`<a class="management-complaint-resume panel" href="#management">Продолжить разговор с гостем ›</a>`:``}
    ${(r.service||r.liveClock)&&i!==`evening`?`<a class="management-complaint-resume panel" href="#room/business">В зале идёт смена · вернуться к гостям ›</a>`:``}
    ${gt[i]()}
    ${i===`evening`||_t||yt?xt:``}
  </div>`}export{Zt as cityReview,tn as guestDiary,cn as managementPage,u as managementRoomStyle,$t as mountCityReview,an as mountGuestDiary,me as mountHallEditor,ke as mountShelfPickers,Nt as mountStaffTalk,on as renderPlayerRoomSocial,T as updateFundEstimate};