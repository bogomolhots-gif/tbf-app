import{$ as e,B as t,C as n,D as r,E as i,G as a,J as o,K as s,O as c,Q as l,R as u,S as d,U as f,V as p,W as m,X as h,Y as g,_,a as v,b as y,c as b,d as x,et as S,f as C,h as w,k as T,l as E,m as D,n as ee,o as te,p as ne,r as O,s as re,u as ie,v as ae,w as oe,x as se,y as ce}from"./club-DqmtigZ-J059XRlP.js";import{renderManagementInventory as le}from"./management-inventory-D1n-UqYOifyt0BrB.js";import{renderTobaccoOrder as ue}from"./management-tobacco-CVywdW6rxomF6E3I.js";const k=[`tea-counter`,`order-board`,`wash-station`,`tables`,`repair`,`shelf`];function A(e,t,n){return`data-item="${n(t.id)}" data-location="${n(e.locations.activeId)}" data-premises="${n(e.premises.current.id)}"
    data-level="${t.level}" data-total="${t.cost}"`}function de(e,t,{e:n,count:r,money:i,investment:a}){let o={tables:e=>e.estimate?r(e.estimate.capacity)+` мест после покупки`:``,repair:()=>`Больше комфорта и ниже расходы на зал`,shelf:e=>e.targetSlots?r(e.targetSlots)+` мест на полке`:``};return`<div class="hall-upgrades" aria-label="Карточки улучшений">
    ${e.upgrades.toSorted((e,t)=>k.indexOf(e.id)-k.indexOf(t.id)).map(s=>{let c=s.cost==null,l=s.nextBenefit||(c?s.benefit:o[s.id]?.(s))||s.description,u=c?``:i(s.cost);return`<article class="hall-upgrade-card" data-upgrade-card="${n(s.id)}" data-installed="${s.level>0}">
        <div class="hall-upgrade-plate"><span class="hall-upgrade-level"><span class="sr-only">Уровень</span><span aria-hidden="true">Ур.</span> ${r(s.level)}/${r(s.maxLevel)}</span></div>
        <h2 tabindex="-1">${n(s.name)}</h2>
        <p class="hall-upgrade-benefit">${n(l)}</p>
        ${s.nextAppearance?`<p class="hall-upgrade-look">${n(s.nextAppearance)}</p>`:``}
        <div class="hall-upgrade-actions">
          ${a(s.estimate,`Прогноз`)}
          ${c?`<a class="hall-upgrade-ready" href="#room/business/walk">Установлено</a>`:s.available&&!t?`<button type="button" class="button primary" data-action="management-upgrade"
              ${A(e,s,n)} aria-label="${n(s.name)} · до уровня ${r(s.level+1)} за ${n(u)}">
              ${s.level?`Ур. `+r(s.level+1)+` за`:`Купить`} ${n(u).replace(` ₽`,`\xA0₽`)}</button>`:`<p class="hall-upgrade-lock"><b>${n(u)}</b><small>${t?`После закрытия смены.`:n(s.reason)}</small></p>`}
        </div>
      </article>`}).join(``)}
  </div>`}const j={darkside:`дарксайд дарк сайд dark side`,musthave:`мастхэв мастхев маст хэв маст хев must have`,tangiers:`танжирс танжерс танж`,sebero:`себеро сиберо`,adalya:`адалия адалья`,fumari:`фумари`,chabacco:`чабакко чабако`,brusko:`бруско`,element:`элемент`,satyr:`сатир`,duft:`дуфт`,spectrum:`спектрум`,"original-virginia":`ориджинал вирджиния`,burn:`берн бёрн`,blackburn:`блэкберн блэкбёрн блэк берн`,"daily-hookah":`дейли хука`},M=e=>String(e??``).normalize(`NFKC`).toLocaleLowerCase(`ru`).replaceAll(`ё`,`е`).replace(/[\p{P}\p{S}]+/gu,` `).replace(/\s+/gu,` `).trim(),N=e=>M([e.brandId,e.brand,...e.brandAliases??[],j[e.brandId],e.line,e.name,...e.previousNames??[],e.variantCode,e.searchNotes].filter(Boolean).join(` `)),fe=new Intl.DateTimeFormat(`ru-RU`,{month:`long`,year:`numeric`,timeZone:`UTC`}),pe=new Intl.DateTimeFormat(`ru-RU`,{month:`short`,day:`numeric`,timeZone:`UTC`}),me=new Intl.PluralRules(`ru-RU`),he={one:`аромат`,few:`аромата`,many:`ароматов`},P={season:`Сезонный микс`,drop:`Из подборки месяца`,brand:`Любимый аромат`,booking:`Заказ к брони`},F=e=>fe.format(new Date(e+`-01T12:00:00Z`)).replace(/ г\.$/u,``);function I(e,t,n,r,i,a){return`<div data-flavor-picker><label for="${e}">${n}</label>
    ${r>32?`<input id="${e}-query" type="search" placeholder="Название, бренд или линейка" aria-label="Поиск · ${n}" aria-controls="${e}" autocomplete="off" data-picker-query>`:``}
    <select id="${e}" name="${t}" aria-describedby="${e}-lot" required><option value="">Выбрать аромат</option>
      ${i?.portions>0?`<option value="${a(i.id)}" selected>${a(h(i))}</option>`:``}
    </select>
    <small data-picker-lot id="${e}-lot"></small>
    ${r>32?`<small data-picker-status role="status"></small><button class="button secondary" type="button" data-picker-more hidden>Показать ещё</button>`:``}</div>`}function L(e,t,n,r=32){let i=M(t).split(/\s+/u).filter(Boolean),a=i.length?e.filter(e=>i.every(t=>e.search.includes(t))):e,o=a.slice(0,r),s=n&&a.find(e=>e.id===n);return s&&!o.includes(s)&&(o[o.length-1]=s),{options:o,selected:s?.id??``,count:a.length}}function R(e,t,n,r){let i=e.querySelector(`select`),a=e.querySelector(`[data-picker-query]`),o=e.querySelector(`[data-picker-more]`),s=e.querySelector(`[data-picker-status]`),c=e.querySelector(`[data-picker-lot]`),l=n?.limit??32;a&&(a.value=n?.query??``);function u(){let e=i.value&&t.find(e=>e.id===i.value),n=e&&O(e.id)!==e.id;c.textContent=e&&(n||i.name!==`flavor`)?[n?`Прежняя партия`:``,e.line!==`Основная`&&e.line,e.variantCode,e.portions+` порц.`].filter(Boolean).join(` · `):``}i.addEventListener(`change`,u);function d(e){let n=L(t,a?.value??``,e,l),c=n.options.map(e=>{let t=O(e.id)===e.id?``:` · прежняя партия`,n=i.name===`flavor`?` · `+e.portions+` порц.`:``;return new Option(h(e)+t+n,e.id)});i.replaceChildren(new Option(`Выбрать аромат`,``),...c),i.value=n.selected,u(),o&&(o.hidden=c.length>=n.count,s.textContent=n.count?o.hidden?a.value?`Найдено · `+n.count:``:`Показано `+c.length+` из `+n.count+`.`:`Ароматы не найдены.`),i.name===`flavor`&&r(i.form)}return d(n?.value??i.value),a?.addEventListener(`input`,()=>{l=32,d(i.value)}),a?.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.isComposing&&(e.preventDefault(),i.focus())}),o?.addEventListener(`click`,()=>{l+=32,d(i.value),o.hidden&&i.focus()}),()=>({value:i.value,query:a?.value??``,limit:l})}function z(e,t,n,r){let{flavors:i,locations:a}=t.management,o=t.player.id+`/`+a.activeId,s=i.signature?.recipe,c=JSON.stringify(s&&[s.price,...s.flavors.map(e=>e.id)]),l=n?.key===o?n:null,u;function d(){return u??=i.brands.flatMap(e=>e.flavors.filter(e=>e.portions>0).map(e=>({...e,search:N(e)})))}function f(e,t,n,i=!1){if(!e)return()=>null;let a=[...e.querySelectorAll(`[data-flavor-picker]`)],o=a[0]?.querySelector(`select`).form,s=n?t:null,c,l=()=>{if(!e.open||!o||c)return;s?.to&&[...o.elements.to.options].some(e=>e.value===s.to)&&(o.elements.to.value=s.to),s?.price&&[...o.elements.price.options].some(e=>e.value===s.price)&&(o.elements.price.value=s.price);let t=i?d().filter(e=>!e.unavailableForMix):d();c=a.map((e,n)=>R(e,t,s?.fields?.[n],r));let n=o.elements.portions;n&&s?.portions&&!n.disabled&&Number(s.portions)<=Number(n.max)&&(n.value=s.portions);let l=s?.focus&&o.ownerDocument.getElementById(s.focus);l&&o.contains(l)&&(l.focus({preventScroll:!0}),l.type===`search`&&s.cursor!=null&&l.setSelectionRange(s.cursor,s.cursor))};return e.addEventListener(`toggle`,l),t?.open&&(e.open=!0),l(),()=>{if(!c)return{...s,open:e.open};let t=o.ownerDocument.activeElement;return{open:e.open,fields:c.map(e=>e()),to:o.elements.to?.value,price:o.elements.price?.value,portions:o.elements.portions?.value,focus:o.contains(t)?t.id:``,cursor:t.type===`search`?t.selectionStart:null}}}let p=f(e.querySelector(`[data-signature-panel]`),l?.signature,l?.recipeKey===c,!0),m=f(e.querySelector(`[data-stock-transfer-panel]`),l?.transfer,!0);return()=>({key:o,recipeKey:c,signature:p(),transfer:m()})}function B(e,{e:t,count:n}){let{transfer:r,lastTransfer:i}=e.flavors;return r?`<details class="panel management-card management-transfer" data-stock-transfer-panel>
    <summary>Передать аромат в другое заведение</summary>
    ${i?`<p data-stock-transfer-receipt tabindex="-1"><strong>${t(h(i))}</strong>
      · ${n(i.portions)} порц. ${i.direction===`out`?`отправлено в`:`получено из`} «${t(i.club)}».</p>`:``}
    ${e.liveClock||e.service||e.complaint?`<p>Ароматы можно отправить после закрытия текущей смены.</p>`:e.flavors.totalFlavors?`<form data-stock-transfer data-from="${t(e.locations.activeId)}">
          <label for="stock-transfer-to">Куда</label>
          <select id="stock-transfer-to" name="to" required><option value="">Выбрать заведение</option>
            ${r.recipients.map(({id:e,name:n})=>`<option value="${t(e)}">${t(n)}</option>`).join(``)}
          </select>
          ${I(`stock-transfer-flavor`,`flavor`,`Какой аромат`,e.flavors.totalFlavors,null,t)}
          <label for="stock-transfer-amount">Сколько порций</label>
          <input id="stock-transfer-amount" name="portions" type="number" inputmode="numeric" min="1" step="1" required disabled>
          <small data-stock-transfer-limit aria-live="polite"></small>
          <button class="button secondary" type="submit" disabled>Передать</button>
        </form>`:`<p>На этой полке пока нет ароматов для передачи.</p>`}
  </details>`:``}function V(e,t,{e:n,count:r,money:i,jar:a}){if(!e)return``;let{progress:o,reward:s,today:c,nextFlavor:l,completedMonths:u}=e,d=o.filter(({day:e})=>e).length,f=d===o.length,p=(e,t)=>`<button type="button" class="button secondary" data-action="management-proof"
    data-item="tasting-${n(e)}">${n(t)}</button>`;return`<details class="panel management-card management-tasting" data-tasting-month="${n(t)}">
    <summary><span>Дегустация месяца</span><strong data-tasting-progress>${r(d)} / ${r(o.length)}</strong></summary>
    <p>${f?`Дегустация пройдена. В кассу добавлено ${i(s)}.`:`Подай по порции каждого аромата из подборки. В зачёт идёт один аромат в день. Премия за полный набор ${i(s)}.`}</p>
    ${!f&&c?`<p class="management-good">Аромат за сегодня уже в зачёте.</p>`:``}
    <ul aria-label="Подборка дегустации">${o.map(({id:e,brand:t,name:r,day:i,tone:o})=>`<li data-tasting-flavor="${n(e)}"${i?` data-tasted`:``}>
      ${a(o)}<div><strong>${n(t)}</strong><small>${n(r)}</small></div>
      ${i?`<time class="management-good" datetime="${n(i)}">${n(pe.format(new Date(i)))}</time>`:e===l?`<span class="management-good" data-tasting-next>В плане</span>`:`<span>Ждёт заказа</span>`}</li>`).join(``)}</ul>
    ${f?p(t,`Сертификат выпуска`):``}
    ${u.length?`<details class="management-breakdown"><summary>Собранные выпуски</summary>
      <div class="management-tasting-history" data-tasting-history>${u.map(e=>p(e,F(e))).join(``)}</div></details>`:``}
  </details>`}function H(e,t,n,{e:r,count:i,money:a}){if(!e)return``;let{recipe:o,prices:s,seasonalPairs:c,suspended:l}=e,u=t.length,d=u>=2&&t.some(e=>O(e.id)!==O(t[0].id)),f=e.sameIngredient?`В рецепте две партии одного аромата. Выбери два разных аромата.`:`Аромат из прежнего рецепта недоступен. Выбери замену, чтобы вернуть микс в меню.`;return`<details class="panel management-card management-transfer management-signature" data-signature-panel>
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
        ${d?I(`signature-first`,`first`,`Первый аромат`,u,o?.flavors[0],r)+I(`signature-second`,`second`,`Второй аромат`,u,o?.flavors[1],r)+`<label for="signature-price">Доплата к цене заказа</label>
          <select name="price" id="signature-price">${s.map(e=>`<option value="${e}"${e===o?.price?` selected`:``}>
            + ${a(e)}</option>`).join(``)}</select>
          <button type="submit" class="button primary">Сохранить микс</button>`:`<p>Для нового микса нужны два аромата в наличии.</p>`}
        ${o||l?`<button type="submit" class="button secondary" value="remove" formnovalidate>Убрать из меню</button>`:``}
      </form>`:`<p>Сначала пополни полку двумя разными ароматами.</p>`}
  </details>`}function ge(e,{e:t,count:n,money:r,metrics:i,supplyTabs:a}){let s=e.flavors,c=e.upgrades.find(({id:e})=>e===`shelf`),{requests:l,exact:u,requested:d,assortment:f}=e.forecast.mix,p=l.filter(({count:e})=>e>0),m=new Map(s.brands.flatMap(({flavors:e})=>e.map(e=>[e.id,e]))),_=[...m.values()].filter(e=>e.portions>0&&e.unavailableForMix),v=e.liveClock||e.service||e.complaint,y=s.brands.filter(e=>e.inStock>0).toSorted((e,t)=>t.inStock-e.inStock).slice(0,8),b=(s.localFavorites??[]).map(e=>m.get(e)).filter(Boolean),x=(e,n)=>e.available?`<button type="button" class="button secondary"
    data-action="management-flavor-buy" data-item="${t(e.id)}" data-month="${t(s.month)}" data-total="${e.price}"
    aria-label="${t(`Купить «`+h(e)+`» за `+r(e.price))}">${t(n)}</button>`:``,S=(r,i)=>(s.transfer?.incoming?.[r]??[]).map(a=>{let o=Math.min(i,a.portions);return`<button type="button" class="button secondary" data-action="management-collect-stock" data-item="${t(r)}"
      data-from="${t(a.id)}" data-to="${t(e.locations.activeId)}" data-portions="${o}" data-day="${t(e.day)}">
      Забрать ${n(o)} порц. из «${t(a.name)}»</button>`}).join(``),C=e.booking,w=C?.flavor&&m.get(C.flavor.id),T=w&&!p.some(({id:e})=>e===`booking`),E=e=>`<i class="management-flavor-jar" data-tone="${t(e)}" aria-hidden="true"></i>`,D=(e,i=!1)=>{let a=p.some(({flavor:t})=>t===e.id);return`<article class="${i?`panel management-card management-drop`:`management-flavor-item`}" data-flavor-card="${t(e.id)}"
      tabindex="-1"${e.portions?` data-in-stock`:``}>
      <div class="management-flavor-name">${i?E(e.tone):``}<div>
        ${i||e.line||e.variantCode?`<small>`+t([i?o(e):e.line,e.variantCode].filter(Boolean).join(` · `))+`</small>`:``}
        <strong>${t(e.name)}</strong>
        <small>${t(g(e))}</small>
        <small>В игре · ${t(e.taste)} · ${t(e.strengthName)}${e.month&&e.month!==s.month?` · `+t(F(e.month)):``}</small>
      </div></div>
      <div class="management-flavor-item-footer"><span class="${e.portions?`management-good`:`management-unavailable`}">На полке ${n(e.portions)} порц.</span>
        ${a?`<span class="management-flavor-requested">Просили сегодня</span>`:``}</div>
      ${x(e,`+ `+n(e.pack)+` порц. за `+r(e.price))}
      ${!e.available&&e.reason?`<small>${t(e.reason)}</small>`:``}
    </article>`},ee=({profiles:e,exact:i,count:a})=>i===a?``:e.map(e=>{let i=[...m.values()].filter(t=>t.profile===e&&!t.unavailableForMix),o=p.filter(({flavor:t,profiles:n})=>t&&n.includes(e)).reduce((e,t)=>e+t.exact,0),s=i.reduce((e,t)=>e+t.portions,0)-o,c=i.filter(({available:e})=>e).toSorted((e,t)=>e.price-t.price)[0];return`<div class="management-flavor-hint"><small>${t(i[0]?.taste??`Сезонный аромат`)} · ${n(s)} порц. для микса</small>
        ${s<a&&c?x(c,c.name+` · `+r(c.price)):``}</div>`}).join(``),te=e=>{let i=m.get(e.flavor),a=`${n(e.exact)} из ${n(e.count)}`;return`<li class="management-flavor-request" data-mix-request="${t(e.id)}"
      data-ready="${e.exact===e.count}">
      <div class="management-title-row"><strong>${e.local?`Любимый аромат района`:P[e.id]}</strong><span>Попадания · ${a}</span></div>
      <p><q>${t(e.voice)}</q></p>
      <p class="management-request-target">${t(h({...i??{},...e}))}</p>
      <small>${t(e.strengthName)} по крепости</small>
      ${i&&e.exact<e.count?S(i.id,e.count-e.exact)+x(i,`+ `+n(i.pack)+` порц. за `+r(i.price)):``}
      ${e.id===`season`?ee(e):``}
    </li>`};return`<section class="management-list" aria-label="Полка ароматов">${a}
    <article class="panel management-card management-shelf-overview">
      <div class="management-title-row"><h2 tabindex="-1" data-shelf-heading>Полка ароматов</h2><span>${t(s.season)}</span></div>
      ${i([`Бренды`,n(s.totalBrands)],[`Места на полке`,`${n(s.totalFlavors)} / ${n(s.capacity)}`],[`Порции`,n(s.totalPortions)])}
      <p class="management-shelf-income" data-shelf-income>
        <strong>Точные заказы по прогнозу · ${n(u)} из ${n(d)}</strong>
        ${f?.rate?`<span>За выбор ароматов · ${r(f.rate)} сверху за каждый точный заказ. Прогноз ${r(f.revenue)}.</span>`:`<span>Добавь разные ароматы, чтобы получать доплату за точные заказы.</span>`}
      </p>
      <ul class="management-stock-strip" aria-label="Бренды на полке">${y.map(({name:e,tone:r,inStock:i})=>`<li data-stocked="${i>0}">${E(r)}<strong>${t(e)}</strong>
          <small>${n(i)} ${he[me.select(i)]}</small></li>`).join(``)}</ul>
      <p>Покупку сразу списываем из кассы. На сезонный микс уходят две порции разных ароматов.</p>
      <a class="button secondary" href="#management/supply/order">${s.recommendation?`Закупка под гостей`:`Оформить заказ табака`}</a>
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
      ${c&&(c.targetSlots||c.appearance)?`<details class="management-fold" data-shelf-expansion${s.totalFlavors>=s.capacity-2?` open`:``}>
        <summary>${c.targetSlots?`Расширить полку`:`Установленный стеллаж`}</summary>
        <div class="management-card">${c.appearance?`<p>${t(c.appearance)}</p>`:``}
          ${c.targetSlots?`<p>Мест для ароматов ${n(s.capacity)} → ${n(c.targetSlots)}.</p>
            ${c.available?`<button type="button" class="button secondary" data-action="management-upgrade"
              ${A(e,c,t)}>Расширить за ${r(c.cost)}</button>`:`<p>На расширение нужно ${r(c.cost)}.</p>`}`:``}
          ${c.appearance?`<a class="management-back" href="#room/business/walk">Посмотреть в зале ›</a>`:``}
        </div></details>`:``}
    </article>
    ${H(s.signature,[...m.values()].filter(e=>e.portions>0&&!e.unavailableForMix),v,{e:t,count:n,money:r})}
    ${B(e,{e:t,count:n})}
    ${T?`<article class="panel management-card" data-booking-flavor-shelf>
      <h2 tabindex="-1">Заказ к брони ${C.today?`на сегодня`:`на завтра`}</h2>
      <p>${t(C.name)} просит «${t(h(w))}».</p>
      ${C.flavor.held?`<p class="management-good">Порция отложена для стола.</p>`:w.portions?`<p>На полке ${n(w.portions)} порц.</p>`:S(w.id,1)+(x(w,`+ `+n(w.pack)+` порц. за `+r(w.price))||`<p>${t(w.reason)}</p>`)}
    </article>`:``}
    <section class="panel management-card management-flavor-requests" aria-labelledby="management-flavor-requests">
      <h2 id="management-flavor-requests" tabindex="-1">Гости просят на эту смену</h2>
      ${p.length?`<ul>${p.map(te).join(``)}</ul>`:`<p>На этот вечер нет запросов.</p>`}
    </section>
    <div class="management-section-heading"><h2>Подборка месяца</h2><p>${t(F(s.month))}</p></div>
    ${V(s.tasting,s.month,{e:t,count:n,money:r,jar:E})}
    ${s.drops.map(e=>D(e,!0)).join(``)}
    ${y.length?`<div class="management-section-heading"><h2>Ароматы на полке</h2>
      <a class="management-back" href="#management/supply/order/stocked">Найти на полке · ${n(s.totalFlavors)} ›</a></div>`:``}
    ${y.map(({id:e,name:r,tone:i,flavors:a,inStock:o})=>`<details class="panel management-card management-flavor-brand"
      data-flavor-brand="${t(e)}">
      <summary>${E(i)}<strong>${t(r)}</strong><small>${n(o)} на полке</small></summary>
      <div class="management-flavor-grid">
        ${a.filter(({portions:e})=>e>0).toSorted((e,t)=>t.portions-e.portions).slice(0,8).map(e=>D(e)).join(``)}
      </div><a class="management-back" href="#management/supply/order">Поиск по всему каталогу ›</a>
    </details>`).join(``)}
  </section>`}function _e(e,{count:t,money:n}){return e?`<aside class="panel management-card management-table-repair" data-table-repair>
    <h2>Столик повреждён</h2>
    <p>Закрыто ${t(e.seats)} места. После ремонта они вернутся в прогноз.</p>
    ${e.available?`<button type="button" class="button primary" data-action="management-fix-table"
      data-total="${e.price}">Починить за ${n(e.price)}</button>`:`<p class="management-unavailable">Для ремонта нужно ${n(e.price)}.</p>`}
  </aside>`:``}function ve(e,{e:t,count:n,money:r,signedMoney:i,metrics:a,supplyTabs:o}){let{current:s,coal:c,stoves:l,coals:u,damage:d,spare:f,risks:p}=e.station,{serving:m}=e.forecast,h=e=>a([`Подача`,n(e.minutes)+` мин`],[`С опозданием`,n(e.late)],[`Довольны`,n(e.liked),`good`],[`Прибыль`,i(e.profit),e.profit>=0?`good`:`bad`]),g=(e,n)=>e.installed?`<p class="management-good">Установлена</p>`:e.available?`<button type="button" class="button primary" data-action="management-stove" data-item="${t(e.id)}"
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
    ${_e(d,{count:n,money:r})}
  </section>`}const U=`#management/interior/plan`;function ye(e,n){let r=([e,t])=>`style="--x:${e/3.84}%;--y:${(t-113)/1.32}%"`;return`<div class="hall-diagram" data-diagram="${n}" aria-hidden="true"><i class="hall-diagram-counter"></i>
    <i class="hall-diagram-booth"></i>${t(e,n).slice(0,n===`tables`?3:2).map(e=>`<i class="hall-diagram-table" ${r(e)}></i>`).join(``)}
    ${n===`pass`?`<i class="hall-diagram-cart" ${r([p.x,p.y])}></i>`:``}</div>`}function W(e,t){return`<dl class="hall-metrics">${e.map(([e,n])=>`<div><dt>${t(e)}</dt><dd>${t(n)}</dd></div>`).join(``)}</dl>`}function be(t,n){if(!t.hallPlan)return``;let{layout:r,focus:i}=t.hallPlan.current;return`<a class="panel hall-plan-link" href="${U}">${s(`club`)}<span><strong>План зала</strong>
    <small>${n(S(r).title)} · ${n(e(i).title)}</small></span><span aria-hidden="true">›</span></a>`}function xe(e,t,{e:n,count:r,money:i}){let a=e.hallPlan;if(!a)return`<article class="panel management-card"><p>Расстановка и приоритеты команды откроются после аренды первого зала.</p>
    <a class="button secondary" href="#management/interior">К улучшениям</a></article>`;let{current:o,layouts:c,focuses:l}=a,{id:u,style:d}=e.premises.current,f=`data-location="${n(e.locations.activeId)}" data-premises="${n(u)}"`,p=(e,r,i,a)=>a?`<span class="hall-selected">Выбрано</span>`:`<button class="button secondary" type="button" data-action="management-hall-plan" data-setting="${e}" data-item="${r}" ${f}
      aria-label="Выбрать «${n(i)}»"${t?` disabled`:``}>Выбрать</button>`,m=e.staff.filter(({onDuty:e,roleId:t})=>e&&[`master`,`manager`,`host`,`waiter`].includes(t)),h=m.length>1&&m.some(({roleId:e})=>e===`master`||e===`manager`);return`<div class="hall-plan" data-hall-plan>
    ${t?`<p class="hall-plan-note">Закончи смену, чтобы изменить план.</p>`:``}
    <section class="hall-plan-section" aria-labelledby="hall-set-layout">
      <header><h2 id="hall-set-layout">Расстановка</h2><p>Прогноз на сегодня при текущем меню.</p></header>
      ${c.map(({id:e,title:t,description:a,estimate:s,last:c})=>{let l=e===o.layout;return`<article class="panel hall-option" data-hall-layout="${e}" data-selected="${l}">
          <div class="hall-option-head">${ye(d,e)}<div><h3 tabindex="-1">${n(t)}</h3><p>${n(a)}</p></div></div>
          <div class="hall-option-stats">${W([[`Мест`,r(s.capacity)],[`До подачи`,r(s.minutes)+` мин`],[`Прибыль`,i(s.profit)]],n)}
            ${p(`layout`,e,t,l)}</div>
          ${c?`<small>Смена №${r(c.number)} · ${r(c.guests)} гост. · ${i(c.profit)}</small>`:``}</article>`}).join(``)}
    </section>
    <section class="hall-plan-section" aria-labelledby="hall-set-focus">
      <header><h2 id="hall-set-focus">Работа команды</h2><p>Кто подхватит заказ при очереди.</p>
        ${h?``:`<small>Приоритеты работают, когда мастер или управляющий делит смену с другим сотрудником зала.</small>`}</header>
      ${l.map(({id:e,title:t,description:r,icon:i})=>`<article class="panel hall-focus" data-hall-focus="${e}" data-selected="${e===o.focus}">
        ${s(i)}<div><h3 tabindex="-1">${n(t)}</h3><p>${n(r)}</p></div>${p(`focus`,e,t,e===o.focus)}</article>`).join(``)}
    </section>
    <a class="button secondary" href="#room/business">Вернуться в клуб</a>
  </div>`}function Se(t,n,{e:r,count:i,money:a}){if(!t.hallPlan)return``;let{layout:o,focus:s}=t.hallPlan,c=t.orderRounds,l=e=>e==null?`—`:i(Math.round(e/100)/10)+` с`,u=(t,n)=>t===`layout`?S(n.layout)?.title:e(n.focus)?.title,d=e=>`${i(e.guests)} гост. · ${i(e.minutes)} мин · ${a(e.profit)}`;return`<section class="hall-shift-result" data-hall-plan-result aria-label="Работа зала">
    <header><div><h3>Работа зала</h3><p>${r(S(o).title)} · ${r(e(s).title)}</p></div>
      <a class="management-back" href="${U}">План зала ›</a></header>
    ${c?`${W([[`Приём командой`,i(c.accepted)+` / `+i(c.tables)],[`Среднее ожидание`,l(c.meanMs)],[`Мастер принял`,i(c.master)]],r)}
      ${c.waited?`<p>Ждали дольше · ${i(c.waited)} стол.</p>`:``}`:``}
    ${n?.current.number===t.number?`<details class="management-breakdown hall-compare" data-hall-comparison="${n.type}">
      <summary>Сравнить две смены</summary><p>Тариф, цены и формат совпадают. ${n.type===`focus`?`Время до приёма заказа.`:`Время до подачи в минутах.`}</p>
      <dl>${[n.previous,n.current].map(e=>`<div>
        <dt>${r(u(n.type,e))} · №${i(e.number)}</dt>
        <dd>${r(n.type===`focus`?`Приём ${l(e.orderRounds.meanMs)} · мастер ${i(e.orderRounds.master)} из ${i(e.orderRounds.accepted)} · пропущено замен ${i(e.coalRounds?.missed??0)}`:d(e))}</dd></div>`).join(``)}</dl>
    </details>`:``}
  </section>`}function G(e,{count:t,money:n}){let{averageProfit:r,occupancy:i}=e;return r==null?``:`<p class="market-performance">${r<0?`Убыток`:`Прибыль`} за смену <strong class="${r<0?`management-bad`:r>0?`management-good`:``}">${n(Math.abs(r))}</strong>${i==null?``:` · Занято ${t(i)}% мест`}</p>`}function K(e,{e:t,count:n,money:r},i){let{valuation:a,assets:o,price:s,cash:c,fund:l}=e,{percent:u,base:d,basePercent:f,shifts:p,satisfaction:m,factors:h}=a;return`<details class="market-valuation"><summary>Как сложилась цена</summary>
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
  </details>`}const q=(e,t,{price:n,total:r},i)=>`data-day="${i(e)}" data-location="${i(t)}" data-price="${n}" data-total="${r}"`;function Ce(e,{e:t,count:n,money:r,picture:i,certificateTitle:a,date:o}){let s=e.locations.market;if(!s)return``;let{day:c,location:l,offers:u,sale:d,last:f}=s,p=f?.kind===`sell`&&f.venue===f.recipient;return`<details class="panel management-card venue-market" data-venue-market>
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
        ${G(e.valuation,{count:n,money:r})}
        ${K(e,{e:t,count:n,money:r},!1)}
        ${e.available?`<button type="button" class="button secondary" data-action="management-market-buy" data-item="${t(e.id)}" ${q(c,l,e,t)} aria-label="Купить «${t(e.name)}» за ${r(e.total)}">Купить</button>`:`<p class="market-unavailable">${t(e.reason)}</p>`}
      </article>`).join(``):`<p>Сегодня предложений нет.</p>`}
    </section>
    ${d?`<section class="market-sale" data-market-sale="${t(d.id)}" aria-labelledby="market-sale-title">
      <h3 id="market-sale-title">Продажа своего клуба</h3><h4>${t(d.name)}</h4>
      ${d.available||d.valuation.base>0?`<p class="market-asking"><span>${d.returnsToGarage?`Касса гаража после продажи`:`К получению`}</span><strong>${r(d.total)}</strong></p>
        ${G(d.valuation,{count:n,money:r})}
        ${K(d,{e:t,count:n,money:r},!0)}`:``}
      ${d.available?`<button type="button" class="button secondary" data-action="venue-review-sale" aria-haspopup="dialog">Посмотреть условия продажи</button>
        <p data-sale-error role="alert" class="management-risk-text" hidden></p>
        <dialog class="name-dialog market-sale-dialog" data-sale-confirm aria-labelledby="sale-confirm-title" aria-describedby="sale-confirm-impact">
          <h2 id="sale-confirm-title">Продать «${t(d.name)}»?</h2>
          <p class="night-dialog-pane" tabindex="0" id="sale-confirm-impact">${d.returnsToGarage?`Ты вернёшься в пустой гараж. За сам клуб получишь ${r(d.price)}. С учётом остатка денег в кассе гаража будет ${r(d.total)}.`:`Этот филиал уйдёт из твоей сети. Цена клуба · ${r(d.price)}. Вместе с остатком денег в кассу «${t(d.recipientName)}» поступит ${r(d.total)}.`}</p>
          <div class="dialog-actions"><button type="button" class="button secondary" data-action="venue-keep-club" autofocus>Оставить клуб</button>
            <button type="button" class="button primary" data-action="management-market-sell" ${q(c,d.id,d,t)}>Продать за ${r(d.price)}</button></div>
        </dialog>`:`<p class="market-unavailable">${t(d.reason)}</p>`}
    </section>`:``}
    ${s.certificates?.length?`<details class="market-certificates" data-market-certificates><summary>Сертификаты проданных клубов · ${n(s.certificates.length)}</summary>
      <ul>${s.certificates.map(e=>`<li><button type="button" class="button secondary" data-action="management-proof" data-item="${t(e.id)}" data-proof-venue="${t(e.venue)}">
        <strong>${t(a(e.id))}</strong><small>${t(e.name)} · <time datetime="${t(e.day)}">${t(o(e.day))}</time></small></button></li>`).join(``)}</ul>
    </details>`:``}
  </details>`}const J=`(max-width: 640px) calc(100vw - 56px), 410px`,we=[[`evening`,`Меню и брони`],[`supply`,`Закупки`],[`interior`,`Зал`],[`team`,`Команда`],[`awards`,`Премии`]],Te={satisfaction:`Сравни отзывы при разных тарифах. Ремонт и подготовленная команда помогают гостям остаться довольными.`,returnRate:`Хорошие отзывы приводят новых постоянных гостей. Проверь, сколько из них побывало в последних сменах.`,margin:`Открой расходы за вечер. Сравни выручку после смены с оплатой команды, поставками и содержанием зала.`},Ee={liked:`Понравилось`,disliked:`Не понравилось`,"turned-away":`Не хватило мест`},De={first:`Первый визит`,regular:`Постоянный гость`},Oe={exact:`Подали заказанный аромат.`,substituted:`Подобрали близкий аромат.`,fallback:`Подали другой аромат.`},Y=new Intl.DateTimeFormat(`ru-RU`,{month:`short`,day:`numeric`,timeZone:`UTC`}),X=new Intl.DateTimeFormat(`ru-RU`,{dateStyle:`long`,timeZone:`UTC`}),ke=new Intl.DateTimeFormat(`ru-RU`,{month:`long`,year:`numeric`,timeZone:`UTC`}),Ae=new Intl.DateTimeFormat(`ru-RU`,{weekday:`short`,day:`numeric`,month:`short`,timeZone:`UTC`}),je=[`Пн`,`Вт`,`Ср`,`Чт`,`Пт`,`Сб`,`Вс`],Me=e=>`#management/awards/visit/`+encodeURIComponent(e),Z=e=>`#management/awards/visit-player/`+encodeURIComponent(e);function Ne({canInteract:e,favorite:t,guestbook:n},{e:r,count:i}){return!e&&!n?``:`<section class="panel management-card management-room-social" data-player-room-social
      aria-label="${n?`Книга гостей`:`Избранное`}">
    <div class="management-room-social-heading">
      ${n?`<div><h2>Книга гостей</h2>${e?`<p>Оставь залу один анонимный комплимент.</p>`:``}</div>`:``}
      ${e?`<button class="button secondary" type="button" data-action="room-favorite" data-favorite="${t}">
        ${s(`star`)}${t?`Убрать из избранного`:`Сохранить зал`}</button>`:``}
    </div>
    ${n?`<ul class="management-room-reactions" aria-label="Комплименты залу">
      ${n.reactions.map(({id:t,label:a,count:o})=>{let s=`<span>${r(a)}</span><b>${i(o)}</b>`;return`<li>${e?`<button type="button" data-action="room-reaction" data-reaction="${r(t)}"
          aria-pressed="${n.selected===t}">${s}</button>`:`<div>${s}</div>`}</li>`}).join(``)}
    </ul>`:``}
  </section>`}function Pe(e,t,{e:n,count:r}){let i=new Set(t.map(({id:e})=>e)),a=e.filter(({id:e})=>!i.has(e)),o=e=>`<ul class="management-player-rooms">${e.map(({id:e,name:t,place:r})=>`<li><a href="${Z(e)}"><strong>${n(t)}</strong><small>${n(r)}</small><span aria-hidden="true">›</span></a></li>`).join(``)}</ul>`;return`<article class="panel management-card management-room-directory">
    <section aria-labelledby="favorite-rooms-title">
      <h2 id="favorite-rooms-title">${s(`star`)}Избранные залы</h2>
      ${t.length?o(t):`<p>Сохрани понравившийся зал во время визита.</p>`}
    </section>
    <section aria-labelledby="open-rooms-title">
      <h2 id="open-rooms-title">${s(`door`)}Открытые залы</h2>
      ${a.length?o(a.slice(0,6)):`<p>${e.length?`Все открытые залы уже в избранном.`:`Другие игроки пока не открыли залы.`}</p>`}
      ${a.length>6?`<details><summary>Ещё залы · ${r(a.length-6)}</summary>${o(a.slice(6))}</details>`:``}
    </section>
  </article>`}function Q(e,t,{escapeHtml:o,money:s,digits:p,awardBoard:g,russiaBoard:S,awardVisit:w,playerRoom:O,calendarData:k,selectedCalendarDay:A,weekData:j,selectedPlanDay:M,previewBranch:N,staffRole:fe,priceTariff:pe,inventoryTab:me,certificateTitle:he=()=>`Сертификат клуба`}){let P=e=>p.format(e),F=e=>s(e).replace(` ₽`,`\xA0₽`);if(t===`inventory`)return le(e,me,{e:o,count:P,money:F});let I=!!(e.liveClock||e.service||e.complaint),L=e=>`${e<0?`−`:`+`}${F(Math.abs(e))}`,R=e=>e?`<p data-shift-weather="${o(e.id)}"><strong>${o(e.label)}${e.demand?` · ${e.demand<0?`−`:`+`}${P(Math.abs(e.demand))} к спросу`:``}</strong>${e.reason?` · ${o(e.reason)}`:``}</p>`:``,z=e=>e==null?`—`:`${P(e)} из 5`,B=e=>`<h2>${o(e)}</h2>`,V=(e,t,n=t)=>`<button type="button" class="button secondary"
    data-action="management-proof" data-item="${e}" aria-label="${o(n)}">${o(t)}</button>`,H=(...e)=>`<dl class="management-metrics">${e.map(([e,t,n])=>`<div><dt>${o(e)}</dt><dd${n?` class="management-${n}"`:``}>${o(t)}</dd></div>`).join(``)}</dl>`,U=(t,n,r)=>{if(!t)return``;let{forecast:i}=e,a=e=>`${P(i[e])} → ${P(t[e])}`,{profitDelta:s,paybackShifts:c}=t,l=s>0?`good`:s<0?`bad`:`unavailable`;return`<details class="management-investment"><summary>${o(n)}</summary>
      <div class="management-investment-body">
        ${H([`Мест`,a(`capacity`)],[`Гостей`,a(`guests`)],[`Довольны`,a(`liked`)],...r?[[`Настроение команды`,P(r.morale)+` из 100`],[`Средняя подача`,P(r.minutes)+` мин`]]:[],...r?.teamwork==null?[]:[[`Сыгранность`,P(r.teamwork)+` из 100`]],[`Разница в прибыли`,s?L(s):F(0),l])}
        ${c?`<p>Смен до окупаемости при таком же вечере · <strong>${P(c)}</strong></p>`:``}
      </div></details>`},ye={players:`awards`,jobs:`team`,bowls:`supply`,supplies:`supply`,flavors:`supply`,station:`supply`,tobacco:`supply`,certificates:`interior`,kitchen:`interior`,uniform:`team`,report:`evening`,cash:`evening`,calendar:`evening`,weekly:`evening`,prices:`evening`,planning:`evening`}[t]??t,W=we.filter(([t])=>t!==`awards`||e[t]).map(([e,t])=>`<a href="#management${e===`evening`?``:`/${e}`}"${e===ye?` aria-current="page"`:``}>${t}</a>`).join(``),G=`<nav class="management-award-tabs" aria-label="Таблицы премий">
    <a href="#management/awards/russia"${t===`russia`?` aria-current="page"`:``}>Россия</a>
    <a href="#management/awards"${t===`awards`?` aria-current="page"`:``}>Заведения мира</a>
    <a href="#management/awards/players"${t===`players`?` aria-current="page"`:``}>Клубы игроков</a>
  </nav>`;if(t===`russia`)return ce(S,{e:o,count:P,tabs:G});let K=`<nav class="management-award-tabs management-supply-tabs" aria-label="Закупки клуба">
    <a href="#management/supply/flavors"${t===`flavors`?` aria-current="page"`:``}>Полка ароматов</a>
    <a href="#management/supply/order"${t===`tobacco`?` aria-current="page"`:``}>Заказ табака</a>
    <a href="#management/supply/station"${t===`station`?` aria-current="page"`:``}>Печь и уголь</a>
    <a href="#management/supply"${t===`supply`?` aria-current="page"`:``}>Кальяны</a>
    <a href="#management/supply/bowls"${t===`bowls`?` aria-current="page"`:``}>Чаши</a>
    ${e.supplies?`<a href="#management/supply/stock"${t===`supplies`?` aria-current="page"`:``}>Расходники</a>`:``}
  </nav>`,q={e:o,count:P,money:F,signedMoney:L,metrics:H,supplyTabs:K};function Q(e){return`<details class="management-breakdown"><summary>Выручка и расходы</summary><dl>
      ${e.lines.map(({label:e,amount:t})=>`<div><dt>${o(e)}</dt><dd>${L(t)}</dd></div>`).join(``)}
      ${e.tax&&!e.tax.amount?`<div><dt>Игровой налог на прибыль</dt><dd>0 ₽</dd></div>`:``}
      <div><dt>Итого за вечер</dt><dd class="management-${e.profit>=0?`good`:`bad`}">${L(e.profit)}</dd></div>
    </dl>${e.tax?`<p>Налог ${P(e.tax.rate)}% с прибыли после расходов. За эту смену база ${F(e.tax.base)}.</p>`:``}</details>`}function Fe(e){return e.menuOrders?`<ul class="management-order-split" aria-label="Заказы по тарифам">${e.menuOrders.map(({name:e,price:t,guests:n,liked:r,served:i})=>`<li><strong>${o(e)}${Number.isFinite(t)?` · `+F(t):``}</strong>
        <small>${i==null?`Заказов `+P(n):`Подали `+P(i)+` из `+P(n)} · Довольны ${P(r)}</small></li>`).join(``)}</ul>`:e.orderPrice?`<p data-shift-order-price>Цена кальяна <strong>${F(e.orderPrice)}</strong></p>`:``}function Ie(e){if(!e.teamFinish)return``;let{orders:t,coal:n,calls:r}=e.teamFinish;return`<p data-team-finish-summary><strong>После передачи команде</strong><br>${[t&&`Столиков с принятыми заказами `+P(t),n&&`Замен угля `+P(n),r&&`Завершённых вызовов `+P(r)].filter(Boolean).join(` · `)||`Смена завершилась.`}</p>`}function Le({guestFeedback:e,tariff:t}){if(!e?.notes.length)return``;let{notes:n,returned:r,joined:i,lapsed:a}=e,s=[[`Вернулись`,r],[`Стали постоянными`,i],[`Стали заходить реже`,a]],c=n.some(({kind:e})=>e===`turned-away`),l=n.some(({kind:e})=>e===`disliked`);return`<section class="management-feedback" aria-labelledby="management-feedback">
      <h3 id="management-feedback">Что сказали гости</h3>
      <ul class="management-reviews">${n.map(({name:e,kind:t,visitor:n,text:r})=>`
        <li data-review="${o(t)}">
          <div class="management-review-by"><strong>${o(e)}</strong><span>${o(Ee[t])}</span></div>
          <p><q>${o(r)}</q></p>
          ${De[n]?`<small>${o(De[n])}</small>`:``}
        </li>`).join(``)}</ul>
      ${s.some(([,e])=>e.length)?`<dl class="management-guest-changes">${s.filter(([,e])=>e.length).map(([e,t])=>`<div><dt>${o(e)}</dt><dd>${o(t.join(`, `))}</dd></div>`).join(``)}</dl>`:``}
      ${c?`<a class="management-back" href="#management/interior">Больше мест в зале <span aria-hidden="true">›</span></a>`:l&&t===`premium`?`<a class="management-back" href="#management/team">Найм и обучение команды <span aria-hidden="true">›</span></a>`:``}
    </section>`}function Re(){return e.regularGuests?.length?`<details class="panel management-card management-guests"><summary>Постоянные гости · ${P(e.regularGuests.length)}</summary>
      <ul class="management-guest-list">${e.regularGuests.map(({name:t,visits:n,lastDay:r,favorite:i})=>`
        <li><canvas class="floor-guest" width="20" height="20" data-regular-portrait="${o(t)}" aria-hidden="true"></canvas>
          <strong>${o(t)}</strong>${n>0?`<small>Визитов в журнале ${P(n)} · ${r===e.day?`сегодня`:Y.format(new Date(r))}</small>`:``}
          ${i?`<small>Любит «${o(h(i))}»</small>`:``}</li>`).join(``)}</ul></details>`:``}function ze(e){if(!e.mix||!e.serving)return``;let{mix:t,serving:n,coalRounds:r,tableOrderResults:i}=e;return`<section class="management-shift-service" aria-label="Миксы и подача">
      <h3>Миксы и подача</h3>
      ${H([`Попали в запрос`,`${P(t.exact)} из ${P(t.requested)}`,`good`],[`Заменили аромат`,P(t.substituted)],[`Подали базовый микс`,P(t.fallback-(t.mistakes??0))],...t.mistakes?[[`Ошибки аромата`,P(t.mistakes),`bad`]]:[],[`Средняя подача`,P(n.minutes)+` мин`],[`Дольше нормы`,P(n.late)],...n.coalLate?[[`Задержки замены угля`,P(n.coalLate),`bad`]]:[],[`Доплаты за миксы`,L(t.revenue+(t.assortment?.revenue??0))])}
      <p>${o(n.stove)} · ${o(n.coal)}</p>
      ${i?`<div data-table-order-results><h4>Заказы у столиков</h4>
        <p>Подали <strong>${P(i.served)}</strong> · Попросили любимый микс <strong>${P(i.favorites)}</strong></p>
        ${i.unserved?`<p>Ушли без заказа <strong>${P(i.unserved)}</strong></p>`:``}
        ${i.mistakes?`<p>Исправлено ошибок <strong>${P(i.remade)} из ${P(i.mistakes)}</strong></p>`:``}</div>`:``}
      ${r?`<div data-coal-rounds><h4>Замена угля за смену</h4>
        <p>При обходе <strong>${P(r.automatic)}</strong> · По вызову <strong>${P(r.called)}</strong> ·
        Не успели <strong>${P(r.missed)}</strong></p>
        ${r.missed?`<a class="management-back" href="#management/supply/station">Подобрать уголь на следующую смену ›</a>`:``}</div>`:``}
      ${t.signature?`<p data-signature-receipt><strong>Микс заведения · ${o(t.signature.name)}</strong><br>
        Подали ${P(t.signature.served)} из ${P(t.signature.ordered)} · доплаты ${F(t.signature.revenue)}.</p>`:``}
      ${Be(e)}
      ${t.used.length?`<details class="management-investment"><summary>Что израсходовали с полки</summary>
        <ul class="management-stock-used">${t.used.map(({brand:e,name:t,portions:n})=>`<li><span>${o(e)} · ${o(t)}</span><strong>${P(n)} порц.</strong></li>`).join(``)}</ul></details>`:``}
    </section>`}function Be(e,t=!1){if(!e.strengths)return``;let n=e.strengths.reduce((e,t)=>e+t.requested-t.matched,0);return`<div class="management-strength-orders">
      <table aria-label="Заказы по крепости">
        <thead><tr><th scope="col">Крепость</th><th scope="col">Заказ</th>
          <th scope="col">Подача</th><th scope="col">Точно</th></tr></thead>
        <tbody>${e.strengths.map(({id:e,name:t,requested:n,served:r,matched:i})=>`<tr data-strength="${o(e)}">
          <th scope="row">${o(t)}</th><td>${P(n)}</td><td>${P(r)}</td><td>${P(i)}</td></tr>`).join(``)}</tbody>
      </table>
      <p>${t?`Потребуется замена`:`Подали другую крепость`} · ${P(n)}</p>
    </div>`}function Ve(e){let t=e.forecastAtOpen;if(!t)return``;let n={guests:e.guests,liked:e.liked,minutes:e.serving.minutes,profit:e.profit},r=[[`guests`,`Гостей`,P],[`liked`,`Довольны`,P],[`minutes`,`Средняя подача`,e=>P(e)+` мин`],[`profit`,`Прибыль`,e=>e?L(e):F(0)]],i=[e.inspection?.status===`seized`?`Проверка изъяла партию`:``,...(e.inspections??[]).filter(({status:e})=>e===`corrected`).map(({title:e})=>e),...(e.staffing?.events??[]).map(({title:e})=>e),e.incident?.title,e.serviceMove?.id===`keep`?``:e.serviceMove?.label,e.complaint?.cost||e.complaint?.recovered?`Решение по жалобе гостя`:``].filter(Boolean);return`<details class="management-breakdown" data-evening-comparison>
      <summary>План и факт</summary><p>Прогноз до открытия → итог смены</p>
      <dl>${r.map(([e,r,i])=>`<div data-evening-field="${e}"><dt>${r}</dt>
        <dd>${o(i(t[e]))} <span aria-hidden="true">→</span> ${o(i(n[e]))}</dd></div>`).join(``)}</dl>
      ${i.length?`<ul>${[...new Set(i)].map(e=>`<li>${o(e)}</li>`).join(``)}</ul>`:``}
    </details>`}function He(t){let n=e.awards?.countedShifts?.find(({day:e})=>e===t.day),r=n?n.number===t.number?`Эта смена вошла в зачёт премий.`:n.number==null?`За этот день в зачёте премий уже есть смена.`:`За ${Y.format(new Date(n.day))} в зачёт пошла смена №${P(n.number)}.`:``,i=t.queueReturn,s=i?.members?.filter(e=>e.seated).map(e=>e.name).join(`, `),c=i?.members?.filter(e=>!e.seated).map(e=>e.name).join(`, `);return`<div class="management-report">
      <div class="management-report-summary" id="management-result" tabindex="-1">
        ${ie(t,{count:P,money:F})}
      ${a(t,{e:o,money:F})}
      ${y(t.standardResult,o)}
      ${_(t.missionCrates,o)}
        ${E(t.incident,o)}
        ${re(t.adaptedStaff,o)}
        ${Ie(t)}
        ${m(t.floorDecisions,{e:o,detailed:!0,feedback:t.guestFeedback})}
        ${l(t.neon)}
        ${i?.members?`<p data-shift-queue-return>Из вчерашней очереди · сели ${P(i.seated)} из ${P(i.guests)}.
          ${s?o(s)+`.`:``}${c?` Без места · `+o(c)+`.`:``}</p>`:``}
        ${t.serviceMove?`<p>${o(t.serviceMove.result)}</p>`:``}
        ${t.menuOrderSales?`<p data-menu-order-sales>Кальяны принесли <strong>${F(t.menuOrderSales.actual)}</strong> при плане ${F(t.menuOrderSales.expected)}. Расходники учтены в затратах смены.</p>`:``}
        ${Ve(t)}
      </div>
      ${D(t.marketing,{e:o,count:P,money:F})}
      ${C(t.development,{e:o,money:F})}
      ${t.networkGoal?`<div class="fund-result" data-network-goal-receipt><strong>${o(t.networkGoal.name)}</strong>
        <p>${t.networkGoal.reward?`Цель сети выполнена. В кассу первого заведения поступило `+F(t.networkGoal.reward)+`.`:`Смена пошла в зачёт этого заведения. Дней с результатом · `+P(t.networkGoal.dates)+`.`}</p>
        <a class="management-back" href="#management/locations">К заведениям ›</a></div>`:``}
      ${t.networkGoalMiss?`<div class="fund-result" data-network-goal-miss><strong>${o(t.networkGoalMiss.name)} · вне зачёта</strong>
        <p>${t.networkGoalMiss.checks.map(({metric:e,actual:t,target:n})=>e===`guests`?`Гостей `+P(t)+` из `+P(n):e===`profit`?`Чистая прибыль `+F(t)+` при цели `+F(n):`Довольны `+P(t)+`% при цели `+P(n)+`%`).join(` · `)}.</p></div>`:``}
      ${r?`<p class="management-credited-shift" data-award-receipt>${o(r)}
        <a class="management-back" href="#management/awards">К премиям <span aria-hidden="true">›</span></a></p>`:``}
      ${b(e,{e:o,count:P,money:F})}
      ${oe(e,t,o)}
      <a class="button primary" href="#room/business">Вернуться в клуб</a>
      ${Se(t,e.hallPlan?.comparison,{e:o,count:P,money:F})}
      <details class="management-fold"><summary>Гости, заказы и расходы</summary>
      <div class="management-card">
      <p>${o(t.name)} · ${o(e.menu.find(({id:e})=>e===t.tariff)?.name??``)}</p>
      ${t.inspections?t.inspections.map(({id:e,title:t,status:n,detail:r,cost:i,href:a,actionLabel:s})=>`<aside class="management-story-note management-inspection" data-inspection="${o(n)}" data-agency="${o(e)}">
          <strong>${o(t)}</strong><p>${o(r)}</p>
          ${i?`<p>Расход · ${F(i)}</p>`:``}
          ${a?`<a class="management-back" href="${o(a)}">${o(s)} ›</a>`:``}</aside>`).join(``):t.inspection?`<aside class="management-story-note management-inspection" data-inspection="${o(t.inspection.status)}">
        <strong>Проверка Роспотребнадзора</strong>
        ${t.inspection.status===`seized`?`<p>Изъята вся партия · ${P(t.inspection.units)} ед. на ${F(t.inspection.loss)}. Для гостей купили запас с документами.</p>`:`<p>Документы в порядке. Партия осталась в клубе.</p>`}</aside>`:``}
      ${t.incident?`<aside class="management-story-note management-incident" data-incident="${o(t.incident.id)}">
        <strong>${o(t.incident.title)}</strong>
        ${t.incident.actor?`<p>Кальянный мастер · ${o(t.incident.actor)}</p>`:``}
        <p>${o(t.incident.detail)}</p>
        ${t.incident.cost?`<p>Расход · ${F(t.incident.cost)}</p>`:``}
        ${t.incident.brokenBowl?`<a class="management-back" href="#management/supply/bowls">К чашам ›</a>`:t.incident.id===`tipped`&&e.station.damage?`<a class="management-back" href="#management/interior">Починить столик ›</a>`:[`master-flask`,`guest-flask`].includes(t.incident.id)&&!e.station.spare.inStock?`<a class="management-back" href="#management/supply/station">Купить запасную колбу ›</a>`:t.incident.actor?`<a class="management-back" href="#management/team">Посмотреть график команды ›</a>`:``}
      </aside>`:``}
      ${t.staffing?.events?.length?`<section class="management-staff-report" aria-label="Что случилось в команде">
        <h3>Что случилось в команде</h3>
        ${t.staffing.events.map(({id:e,title:t,staff:n,detail:r,cost:i})=>`<aside class="management-story-note" data-staff-event="${o(e)}">
          <strong>${o(t)}</strong><p>${o(n)}</p><p>${o(r)}</p>
          ${i?`<p>Потери · ${F(i)}</p>`:``}</aside>`).join(``)}
        <a class="management-back" href="#management/team">График и сверка кассы ›</a>
      </section>`:``}
      ${t.complaint?`<aside class="management-story-note management-complaint-result" data-complaint-result="${o(t.complaint.cause)}">
        <strong>Разговор с гостем</strong>
        <p>${o(t.complaint.guest)} · ${o(t.complaint.title)}</p>
        <p>${t.complaint.manager?o(t.complaint.manager)+` · `:``}${o(t.complaint.response)}</p>
        ${H([`Изменили мнение`,P(t.complaint.recovered)+` из `+P(t.complaint.table)],[`Расход на решение`,F(t.complaint.cost)])}
      </aside>`:``}
      ${t.rhythm?`<aside class="management-story-note" data-rhythm-reward="${t.rhythm.amount?`won`:`lost`}">
        <strong>Ритм зала · ${t.rhythm.amount?L(t.rhythm.amount):`серия прервалась`}</strong>
        <p>${t.rhythm.amount?`${P(t.rhythm.level)} из 3. Бонус поступил в кассу отдельно от прибыли.`:t.rhythm.reason===`team`?`Гостю ответила команда. Бонус не начислен.`:t.rhythm.reason===`missed`?`Время на ответ истекло. Бонус не начислен.`:`Ты выбрал другой ответ. Бонус не начислен.`}</p>
      </aside>`:``}
      ${t.weeklyBonus?`<a class="management-story-note management-weekly-reward" href="#management/weekly">
        <strong>Задача недели выполнена · ${L(t.weeklyBonus.amount)}</strong><span>${o(t.weeklyBonus.title)}</span></a>`:``}
      ${t.tastingBonus?`<a class="management-story-note management-weekly-reward" href="#management/supply/flavors" data-tasting-bonus>
        <strong>${o(t.tastingBonus.title)} · ${L(t.tastingBonus.amount)}</strong><span>Поданы все ароматы подборки.</span></a>`:t.tastingFlavor?`<p data-tasting-receipt>В зачёте месяца · ${o(h(t.tastingFlavor))}.</p>`:``}
      ${t.premises?`<p>Помещение · ${o(t.premises.name)}</p>`:``}
      ${R(t.weather)}
      ${t.staffing?.members.length?`<p>В смене · ${o(t.staffing.members.join(`, `))}</p>`:``}
      ${t.crew?`<p data-crew-morale>Настроение команды <strong>${P(t.crew.morale)} из 100</strong>.
        ${t.crew.manager?`Управляющий в смене · ${o(t.crew.manager)}.`:``}</p>`:``}
      ${t.crew?.teamwork?.score==null?``:`<p data-shift-teamwork>Сыгранность в этой смене <strong>${P(t.crew.teamwork.score)} из 100</strong>.</p>`}
      ${t.crew?.teamwork?.trainedMentor?`<p data-shift-mentored>Наставник ускорил адаптацию новичков.</p>`:``}
      ${t.supplyOrder&&t.inspection?.status!==`seized`?`<p>Расходники · ${o(t.supplyOrder.supplier)} · из партии на ${P(t.supplyOrder.units)} гостей</p>`:``}
      ${t.secondRoomPlan?`<p>Второй зал · ${o(e.progression?.secondRoomPlan?.options.find(({id:e})=>e===t.secondRoomPlan)?.name??``)}</p>`:``}
      ${t.kitchen?`<aside class="management-story-note" data-kitchen-report><strong>${o(t.kitchen.name)}</strong>
        ${t.kitchen.menuId?`<p data-kitchen-report-menu="${o(t.kitchen.menuId)}">${o(t.kitchen.menu)}</p>`:``}
        <p>${t.kitchen.cook?`Повар ${o(t.kitchen.cook)}. Кухня выполнила ${P(t.kitchen.served)} из ${P(t.kitchen.ordered)} заказов. Выручка ${F(t.kitchen.revenue)}.`:`Кухня была закрыта. Повар в смену не вышел.`}</p>
        ${t.kitchen.assisted?`<p data-kitchen-assisted>Одно блюдо выдали после помощи на выдаче.</p>`:``}</aside>`:``}
      ${t.uniform?`<p data-uniform-report>${o(t.uniform.name)} в смене. Уход обошёлся в ${F(t.uniform.care)}.</p>`:``}
      ${H([`Гостей`,P(t.guests)],[`Понравилось`,P(t.liked),`good`],[`Не понравилось`,P(t.disliked),`bad`],[t.queueReturn?.members?`Постоянных`:`Вернулись`,P(t.regulars)],[`Новых постоянных`,P(t.newRegulars),`good`],[`Не хватило мест`,P(t.turnedAway)])}
      ${Fe(t)}
      ${t.workbench?`<p data-workbench-receipt>${o(t.workbench.bowl.name)} · ${o(t.workbench.packing.name)}
        ${t.workbench.care.used?` · `+o(t.workbench.care.name)+` · 1 доза`:``}</p>`:``}
      ${ze(t)}
      ${t.booking?`<aside class="management-story-note management-reservation" aria-label="Итог бронирования">
        <strong>${t.booking.attended?`Гости по брони`:`Компания не поместилась`}</strong>
        <p>${o(t.booking.name)} · стол на ${P(t.booking.seats)} гостя</p>
        ${t.booking.flavor?`<p data-booking-flavor-result="${o(t.booking.flavor.status)}">
          Просили «${o(h(t.booking.flavor))}». ${Oe[t.booking.flavor.status]}</p>`:``}</aside>`:``}
      ${t.groupBooking?`<aside class="management-story-note management-reservation" data-group-booking-result>
        <strong>${o(t.groupBooking.title)}</strong>
        <p>${t.groupBooking.organizer?o(t.groupBooking.organizer)+` · `:``}${P(t.groupBooking.seats)} гостей.
          ${t.groupBooking.seated?`Вся компания села.`:`Компания осталась без стола.`}</p>
        ${t.groupBooking.missing.map(e=>`<p>${o(e)}</p>`).join(``)}
        <p>Доплата ${F(t.groupBooking.fee)}. Подготовка ${F(t.groupBooking.preparation)}.</p>
      </aside>`:``}
      ${i&&!i.members?`<p data-shift-queue-return>Из вчерашней очереди вернулись ${P(i.guests)}.
        ${i.seated?`Для компании нашли стол.`:`Компания снова ушла из-за тесной посадки.`}</p>`:``}
      ${Le(t)}
      ${e.reviews?.last?.number===t.number&&e.reviews.last.count?`<a class="management-back" href="#management/reviews">
        Оценки за этот вечер · ${z(e.reviews.last.average)} <span aria-hidden="true">›</span></a>`:``}
      ${t.guests>0&&t.guestFeedback?.notes.length&&t.premises?.id===e.premises?.current.id?`<a class="management-back" href="#room/business/table">В зал к гостям <span aria-hidden="true">›</span></a>`:``}
      ${t.training?`<aside class="management-story-note"><strong>Обучение завершено</strong>
        <p>${o(t.training.staffName)} · ${o(t.training.name)}</p></aside>`:``}
      ${Q(t)}
      </div></details>
    </div>`}function Ue(){return e.lastShift?He(e.lastShift):`<div class="management-report"><p>Прими первых гостей, и здесь появятся итоги смены.</p>
          <a class="button primary" href="#room/business">Вернуться в клуб</a></div>`}function We(e,t,n){if(!t)return``;let r=n===`lastMonth`,i=r?30:7,a=e=>e?L(e):F(0),s=({from:e,through:t})=>`${Y.format(new Date(e))} – ${Y.format(new Date(t))}`,c=e=>e.previous?.shifts?`<small class="management-network-trend" data-period-change>К прошлым 30 дням ${a(e.profit-e.previous.profit)}</small>`:``;return`<details class="panel management-card management-network-summary" name="network-period" ${r?`data-network-month`:`data-network-week`}>
      <summary>${r?`Сравнить заведения за 30 дней`:`Итоги сети за 7 дней`}</summary>
      <p>${o(s(t))}</p>
      ${H([`Работало клубов`,P(t.venues)],[`Смены`,P(t.shifts)],[`Гостей`,P(t.guests)],[`Прибыль смен`,a(t.profit),t.profit>=0?`good`:`bad`])}
      ${r?`<p>${t.previous.shifts?`Прибыль смен за прошлые 30 дней (${o(s(t.previous))}) ${a(t.previous.profit)}.`:`За предыдущие 30 дней записей о сменах пока нет.`}</p>`:``}
      <table aria-label="Фактические результаты заведений за ${i} дней">
        <thead><tr><th scope="col">Заведение</th><th scope="col">Гостей</th><th scope="col">Прибыль</th></tr></thead>
        <tbody>${e.map(e=>{let{id:t,name:i,rent:s}=e,l=e[n];return`<tr data-network-result="${o(t)}">
            <th scope="row"><strong>${o(i)}</strong>
              <small>${l.shifts?P(l.shifts)+` смен · `+P(Math.round(100*l.liked/Math.max(1,l.guests)))+`% довольны`:`Пока без смен`}</small>
              ${r?`<small>Аренда сейчас ${F(s)} / смена</small>`:``}</th>
            <td>${P(l.guests)}</td>
            <td class="management-${l.profit>=0?`good`:`bad`}">${a(l.profit)}${c(l)}</td>
          </tr>`}).join(``)}</tbody>
      </table>
      ${r?`<p>В прибыли смен учтены расходы и начисленный игровой налог.</p>`:``}
    </details>`}function Ge(t,n){let r={guest:`Гость ждёт управляющего`,service:`Идёт смена`,ready:`Прогноз на вечер`,complete:`Смена проведена`},i={guest:`Ответить гостю`,service:`Продолжить`,ready:`Подготовить`,complete:`Итоги`},a=Object.keys(r),s={guest:`guest`,service:`room`,ready:`room`,complete:`report`},c={guest:`#management/guest`,room:`#room/business`,report:`#management/report`};return`<section class="panel management-card management-network-today" aria-labelledby="network-today-title">
      <h2 id="network-today-title">Смены сегодня</h2>
      <ul>${t.toSorted((e,t)=>a.indexOf(e.today.status)-a.indexOf(t.today.status)).map(({id:t,name:a,today:l})=>{let{status:u,day:d,guests:f,profit:p,turnedAway:m}=l,h=d===e.day?``:` · `+Y.format(new Date(d)),g=p==null?``:` · `+(p?L(p):F(0)),_=u===`ready`&&m>0?` · без места `+P(m):``,v=i[u]+` · `+a;return`<li data-network-today="${o(t)}" data-status="${u}">
          <div><strong>${o(a)}</strong><small>${r[u]}${o(h)} · гостей ${P(f)}${o(g+_)}</small></div>
          ${t===n?`<a class="button secondary" href="${c[s[u]]}" aria-label="${o(v)}">${i[u]}</a>`:`<button type="button" class="button secondary" data-action="management-select-location" data-item="${o(t)}"
              data-location-destination="${s[u]}" aria-label="${o(v)}">${i[u]}</button>`}
        </li>`}).join(``)}</ul>
    </section>`}function Ke(e){if(!e)return``;let t=e.options.find(t=>t.id===e.selectedId),n=ke.format(new Date(e.month+`-01T12:00:00Z`));return`<section class="panel management-card network-goal" data-network-goal="${o(e.selectedId??``)}">
      <span class="ad-context">Цель сети · ${o(n)}</span>
      <h2 id="network-goal-heading" tabindex="-1">${t?o(t.name):`Какую цель поставить сети?`}</h2>
      ${e.plannedAhead?`<p class="network-goal-start">${t?`Цель выбрана заранее.`:`Можно спланировать следующий месяц.`}
        Зачёт с ${o(new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`long`,timeZone:`UTC`}).format(new Date(e.startsOn)))}.</p>`:``}
      ${e.completed?`<p class="management-good">Выполнено · ${o(Y.format(new Date(e.awardedDay)))}. Первое заведение получило ${F(e.reward)}.</p>`:`<p>Нужны ${P(e.requiredDates)} разных дня с результатом в каждом из двух заведений.</p>`}
      ${t?`${e.completed?``:`<p>${o(t.description)} Премия · ${F(t.reward)}.</p>`}
        <ul class="network-goal-venues">${e.venues.map(t=>`<li><strong>${o(t.name)}</strong>
          <span>${P(Math.min(t.dates.length,e.requiredDates))} / ${P(e.requiredDates)} дней</span></li>`).join(``)}</ul>`:`<div class="network-goal-options">${e.options.map(t=>`<div><h3>${o(t.name)}</h3><p>${o(t.description)}</p>
          <button type="button" class="button secondary" data-action="management-network-goal" data-month="${o(e.month)}" data-item="${o(t.id)}" aria-label="Выбрать цель «${o(t.name)}»">Выбрать · ${F(t.reward)}</button></div>`).join(``)}</div>`}
      ${e.previous?`<small>Прошлая премия · ${o(e.previous.name)} · ${F(e.previous.reward)}</small>`:``}
    </section>`}function qe(){let{activeId:t,activeName:n,clubs:i,lastWeek:a,lastMonth:s,offers:c}=e.locations,l=i.filter(({id:e})=>e!==t),d=e.cash?.operations?.[0],f=`<details class="panel management-card management-transfer" data-transfer-panel>
      <summary>Перевод между клубами</summary>
      ${d?.kind===`transfer`?`<p class="management-good" data-transfer-receipt tabindex="-1" role="status">
        ${o(Y.format(new Date(d.day)))} · ${o(d.title)} · <strong>${L(d.amount)}</strong></p>`:``}
      ${I?`<p>Закончи текущую смену, чтобы перевести деньги из этой кассы.</p>`:e.balance<1?`<p>В кассе текущего клуба нет денег для перевода.</p>`:`
          <p>Из кассы «${o(n)}» доступно ${F(e.balance)}.</p>
          <form data-location-transfer data-from="${o(t)}">
            <label for="transfer-to">Куда</label>
            <select id="transfer-to" name="to" required><option value="">Выбрать заведение</option>
              ${l.map(({id:e,name:t,district:n})=>`<option value="${o(e)}">${o(t)} · ${o(n)}</option>`).join(``)}
            </select>
            <label for="transfer-amount">Сумма в игровых рублях</label>
            <input id="transfer-amount" name="amount" type="number" inputmode="numeric" min="1" max="${e.balance}" step="1" required>
            <button type="submit" class="button primary">Перевести</button>
          </form>`}
      <a class="management-back management-cash-link" href="#management/cash">Операции текущей кассы <span aria-hidden="true">›</span></a>
    </details>`;return`<section class="management-list" aria-label="Мои заведения">
      ${Ce(e,{e:o,count:P,money:F,certificateTitle:he,date:e=>X.format(new Date(e)),picture:e=>r(e,{sizes:`80px`,lazy:!0})})}
      ${a?Ge(i,t):``}
      ${Ke(e.networkGoal)}
      ${We(i,a,`lastWeek`)}
      ${We(i,s,`lastMonth`)}
      ${l.length?f:``}
      ${i.map(({id:e,name:n,premises:i,style:a,district:s,balance:c,shifts:l,guests:d,profit:f,rating:p,waitingGuest:m,openShift:h,today:g})=>`<article class="panel management-card management-location"
        data-location="${o(e)}"${e===t?` data-current`:``}>
        <div class="management-location-cover">${r(a??u(i),{sizes:J,lazy:!0})}</div>
        <div class="management-title-row"><h3>${o(n)}</h3>${e===t?`<span class="management-good">Выбран</span>`:``}</div>
        <p>${o(s)}</p>
        ${!g&&m?`<p class="management-risk-text">Гость ждёт управляющего.</p>`:``}
        ${!g&&h?`<p class="management-risk-text">Идёт смена. В зале ждут решения.</p>`:``}
        ${H([`Касса`,F(c)],[`Оценка гостей`,z(p)],[`Смен`,P(l)],[`Последняя смена`,f==null?`—`:`${P(d)} гостей · ${L(f)}`])}
        ${e===t?`<a class="button secondary" href="#room/business">В зал</a>`:`<button type="button" class="button secondary" data-action="management-select-location" data-item="${o(e)}"
              aria-label="${o(`В зал · `+n)}">В зал</button>`}
      </article>`).join(``)}
      ${c.length?`<div class="management-section-heading"><h2>Открыть заведение</h2><p>Оплата из кассы «${o(n)}».</p></div>`:``}
      ${c.map(({id:e,name:t,district:n,description:i,style:a,specialty:s,deposit:c,capital:l,total:d,rent:f,baseSeats:p,day:m,available:h,reason:g,estimate:_})=>`<article class="panel management-card management-location-offer" data-location-offer="${o(e)}">
          <header class="management-lease-preview${s?` management-lease-preview--large`:``}">
            ${r(a??u(e),{sizes:s?J:`110px`,lazy:!!s})}
            <div><h3>${o(t)}</h3><p>${o(n.name)} · ${o(n.rhythm)}</p></div></header>
          <p>${o(i)}</p>
          ${s?`<p class="management-property-specialty">${o(s)}</p>`:`<p>${o(n.guests)}</p>`}
          ${H([`Мест в зале`,P(p)],[`Аренда за вечер`,F(f)],[`Залог`,F(c)],[`В кассу филиала`,F(l)],[`Всего на открытие`,F(d)])}
          ${_?`<p class="management-lease-estimate">Прогноз первой смены
            <span>${P(_.guests)} гостей · ${L(_.profit)} после расходов</span></p>
            <a class="management-back" href="#management/forecast/branch/${o(e)}">Прогноз на неделю ›</a>`:``}
          ${h?`<button type="button" class="button primary" data-action="management-open-location" data-item="${o(e)}"
            data-day="${o(m)}" data-total="${d}" aria-label="${o(`Открыть «`+t+`» за `+F(d))}">Открыть за ${F(d)}</button>`:`<p class="management-unavailable">${o(g)}</p>`}
        </article>`).join(``)}
    </section>`}function Je(){let{sample:t,award:n,comments:r,windowDays:i}=e.reviews,a=(e,t)=>{let n=r.filter(t=>t.kind===e);return n.length?`<section class="panel management-card" aria-label="${t}"><h2>${t}</h2><ul class="management-map-comments">
        ${n.map(({name:e,rating:t,day:n,text:r})=>`<li><div class="management-title-row"><strong>${o(e)}</strong>
          <span><b aria-label="${t} из 5">${t} ★</b> · <time datetime="${o(n)}">${o(Y.format(new Date(n)))}</time></span></div>
          <p><q>${o(r)}</q></p></li>`).join(``)}
      </ul></section>`:``};return`<div class="management-list management-reviews">
      <section class="panel management-card management-reviews-overview" aria-labelledby="management-map-ratings">
        <div class="management-title-row"><h2 id="management-map-ratings">Яндекс Карты в игре</h2><span>${o(e.locations.activeName)}</span></div>
        <p>Оценки гостей за последние ${P(i)} дней.</p>
        ${H([`Средняя оценка`,z(t.average)],[`Оценили`,P(t.count)])}
        ${t.count?`<ol class="management-rating-breakdown" aria-label="Распределение оценок">
          ${t.counts.toReversed().map((e,n)=>`<li><span>${5-n} ★</span>
            <meter value="${e}" max="${t.count}" aria-label="${5-n} из 5 · ${P(e)}"></meter><strong>${P(e)}</strong></li>`).join(``)}
        </ol>`:`<p>Первые оценки появятся после смены с гостями.</p>`}
        <aside class="management-story-note management-map-award"${n.day?` data-earned`:``}>
          <strong>${o(n.title)} · игровая награда</strong>
      ${n.day?`<p>Получена ${o(Y.format(new Date(n.day)))}. Табличка на полке в зале.</p>`:`<p>Собери ${P(n.minReviews)} оценок за ${P(n.minDays)} разных дня с рейтингом ${P(n.target)} и выше.</p>
              <small>Дней с оценками ${P(t.days)} из ${P(n.minDays)}</small>`}
        </aside>
      </section>
      ${a(`liked`,`Понравилось`)}${a(`disliked`,`Не понравилось`)}
    </div>`}function Ye(){let{operations:t,openingBalance:n,shiftsNet:r,invested:i,bonuses:a,transfersNet:s}=e.cash,c=e=>e?L(e):F(0),l=e=>e>0?`good`:e<0?`bad`:`unavailable`;return`<section class="panel management-card management-cash" aria-labelledby="management-cash-title">
      <div class="management-title-row"><h2 id="management-cash-title">Касса клуба</h2>
        <a class="management-back management-cash-link" href="#management/calendar">Календарь смен <span aria-hidden="true">›</span></a></div>
      ${t.length?`<p>Последние операции · ${P(t.length)}</p>`:`<p>Здесь появятся результаты смен и покупки клуба.</p>`}
      ${H([`Сейчас в кассе`,F(e.balance)],[`Остаток до операций`,F(n)],[`Результат смен`,c(r),l(r)],[`Вложения в клуб`,F(i)],...a?[[`Бонусы и премии`,L(a),`good`]]:[],...e.cash.fundsNet?[[`Переводы по фонду`,c(e.cash.fundsNet),l(e.cash.fundsNet)]]:[],...e.cash.marketNet?[[`Сделки с заведениями`,c(e.cash.marketNet),l(e.cash.marketNet)]]:[],...s===void 0?[]:[[`Переводы между клубами`,c(s),l(s)]])}
      ${e.development?`<a class="management-back" href="#management/development">Фонд развития ›</a>`:``}
      ${t.length?`<ol class="management-cash-entries">${t.map(({day:e,title:t,amount:n,balance:r,kind:i})=>`<li data-cash-kind="${o(i)}">
          <div><strong>${o(t)}</strong><time datetime="${o(e)}">${o(Y.format(new Date(e)))}</time></div>
          <div><b class="management-${l(n)}">${c(n)}</b><small>Остаток ${F(r)}</small></div>
        </li>`).join(``)}</ol>`:``}
      ${e.liveClock||e.complaint||e.service?``:`<div data-rewarded-placement hidden></div>`}
    </section>`}function Xe(){let{start:t,end:n,available:r,daysNeeded:i,dates:a,selected:s,completed:c,offers:l}=e.weeklyGoal,u=l.find(({id:e})=>e===s),d=e=>Y.format(new Date(e)),f=a.includes(e.day),p=c?`Премия в кассе`:f?`Сегодняшний вечер уже засчитан`:u?.fits?`Текущий план подходит`:u?`Текущий план пока не подходит`:``,m=u&&(a.length||!r)?[u]:r?l:[];return`<section class="panel management-card management-weekly" aria-labelledby="management-weekly-title">
      <div class="management-title-row"><h2 id="management-weekly-title" tabindex="-1">Задача недели</h2>
        <span>${o(d(t))} — ${o(d(n))} · МСК</span></div>
      ${u?`<div class="management-weekly-progress">
        ${H([`Дней в зачёте`,`${P(a.length)} из ${P(i)}`],[`Премия`,F(u.reward),c?`good`:``])}
        <progress max="${i}" value="${a.length}" aria-label="Вечера в зачёте"></progress>
        <strong class="${p&&(c||f||u.fits)?`management-good`:`management-unavailable`}">${o(p)}</strong>
        ${a.length?`<ul class="management-weekly-dates" aria-label="Дни в зачёте">${a.map(e=>`<li><time datetime="${o(e)}">${o(d(e))}</time></li>`).join(``)}</ul>`:``}</div>`:``}
      ${!u&&!r?`<p>На этой неделе осталось меньше трёх дней. Новые задачи откроются в понедельник.</p>`:c?``:`<p>Проведи три подходящих вечера в разные дни. За неделю можно получить одну премию.</p>`}
      <div class="management-weekly-offers">${m.map(({id:e,title:n,requirement:i,reward:a,fits:c})=>`<article${e===s?` data-selected`:``}>
        <div class="management-title-row"><h3>${o(n)}</h3><strong>${L(a)}</strong></div>
        <p>${o(i)}</p>
        ${e===s?``:`<p class="management-${c?`good`:`unavailable`}">${c?`Текущий план подходит`:`Нужно изменить план вечера`}</p>
          ${r?`<button type="button" class="button secondary" data-action="management-weekly-goal" data-item="${o(e)}"
            data-week="${o(t)}" aria-label="${o(`Выбрать задачу «`+n+`»`)}">${u?`Сменить задачу`:`Выбрать задачу`}</button>`:``}`}
      </article>`).join(``)}</div>
      <a class="button ${u&&!c?`primary`:`secondary`}" href="#management">К вечеру</a>
    </section>`}function Ze(){if(!k)return`<section class="panel management-card"><h2>Календарь недоступен</h2>
      <a class="button secondary" href="#management/calendar">К текущему месяцу</a></section>`;let{day:t,month:n,firstWeekday:r,dayCount:i,previousMonth:a,nextMonth:s,trackedDays:c,windowDays:l,days:u}=k,d=new Map(u.map(e=>[e.day,e])),f=d.get(`${n}-${A}`)??u.at(-1),p=(e,t=``)=>`#management/calendar/`+e+(t?`/`+t:``),m=Array.from({length:i},(e,r)=>{let i=String(r+1).padStart(2,`0`),a=`${n}-${i}`,s=d.get(a),c=a===t?` data-today`:``;if(!s)return`<span class="management-calendar-cell"${c}>${r+1}</span>`;let l=a===f?.day?` aria-current="true"`:``,u=s.profit>=0?`gain`:`loss`;return`<a class="management-calendar-cell" href="${p(n,i)}"${c}${l} data-calendar-result="${u}"
        aria-label="${o(X.format(new Date(a))+`, смен `+P(s.shifts))}">${r+1}</a>`}).join(``),h=u.reduce((e,t)=>e+t.profit,0),g=h?L(h):F(0);return`<div class="management-calendar-layout">
      <section class="panel management-card" aria-labelledby="management-calendar-title">
        <h2 id="management-calendar-title">Календарь смен</h2>
        ${H([`Дней со сменами за год`,`${P(c)} / ${P(l)}`],[`Прибыль по сменам месяца`,g,h<0?`bad`:`good`])}
        <nav class="management-calendar-month" aria-label="Месяцы смен">
          ${a?`<a href="${p(a)}" aria-label="Предыдущий месяц">‹</a>`:`<span></span>`}
          <strong>${o(ke.format(new Date(n+`-01`)))}</strong>
          ${s?`<a href="${p(s)}" aria-label="Следующий месяц">›</a>`:`<span></span>`}
        </nav>
        <div class="management-calendar-grid" aria-label="Дни месяца">
          ${je.map(e=>`<span class="management-calendar-weekday">${e}</span>`).join(``)}
          ${`<span aria-hidden="true"></span>`.repeat(r)}${m}
        </div>
        <div class="inline-actions"><a class="button secondary" href="#management">К вечеру</a>
          ${e.premises.current.id===`garage`?``:`<a class="management-back" href="#management/forecast">Спрос на неделю ›</a>`}</div>
      </section>
      ${f?`<section class="panel management-card" aria-labelledby="management-calendar-report">
        <h2 id="management-calendar-report" tabindex="-1">${o(X.format(new Date(f.day)))}</h2>
        ${H([`Смен`,P(f.shifts)],[`Гостей`,P(f.guests)],[`Понравилось`,P(f.liked)],[`Не понравилось`,P(f.guests-f.liked)],[`Визитов постоянников`,P(f.regulars)],[`Прибыль`,f.profit?L(f.profit):F(0),f.profit<0?`bad`:`good`])}
        ${A?`<a class="button secondary" href="${p(n)}">К месяцу</a>`:``}
      </section>`:``}
    </div>`}function Qe(t){if(I)return``;let n=e.jobs.roles.map(t=>({...t,members:e.staff.filter(({hired:e,roleId:n})=>e&&n===t.id)})).filter(({members:e})=>e.length);return n.length?`<details class="management-transfer" data-staff-plan-panel><summary>Назначить команду на этот вечер</summary>
      <form data-staff-plan data-date="${o(t.day)}">
        ${n.map(({id:e,name:n,members:r})=>`<label for="staff-plan-${e}">${o(n)}</label>
          <select name="${e}" id="staff-plan-${e}">
            <option value="">Обычный состав</option>
            <option value="off"${t.staffPlan?.[e]===null?` selected`:``}>Выходной</option>
            ${r.map(n=>`<option value="${o(n.id)}"${t.staffPlan?.[e]===n.id?` selected`:``}>
              ${o(n.name)} · ${F(n.wage)}</option>`).join(``)}
          </select>`).join(``)}
        <button class="button secondary" type="submit">Сохранить состав</button>
      </form>
    </details>`:``}function $e(t){return!e.priceBoard.length||I?``:`<details class="management-transfer" data-price-plan-panel>
      <summary>Цены на этот вечер${t.pricePlan?` · есть план`:``}</summary>
      <form data-price-plan data-date="${o(t.day)}">
        ${e.priceBoard.map(({id:e,name:n,current:r,options:i})=>`<label>${o(n)}
          <select name="${o(e)}"><option value="">Обычная цена · ${F(r)}</option>
            ${i.map(({price:n})=>`<option value="${n}"${t.pricePlan?.[e]===n?` selected`:``}>${F(n)}</option>`).join(``)}
          </select></label>`).join(``)}
        <button type="submit" class="button secondary">Сохранить цены на вечер</button>
      </form>
    </details>`}function et(e,t){let n=e.kitchenMenu;if(!n||I)return``;let r=n.options.find(({id:e})=>e===n.selected);return`<details class="management-transfer" data-kitchen-plan-panel>
      <summary>Кухня · ${o(r.name)}</summary>
      ${r.estimate?`<p>Заказы кухни и прибыль клуба с меню «${o(t.name)}».</p>
        <table aria-label="Сравнение меню кухни" data-forecast-kitchen>
          <thead><tr><th scope="col">Блюда</th><th scope="col">Заказы</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${n.options.map(({id:e,name:t,estimate:r})=>`<tr data-forecast-kitchen-menu="${o(e)}"${e===n.selected?` data-selected`:``}>
            <th scope="row">${o(t)}</th><td>${P(r.served)} из ${P(r.ordered)}</td>
            <td class="management-${r.profit>=0?`good`:`bad`}">${L(r.profit)}</td></tr>`).join(``)}</tbody>
        </table>`:`<p>На этот вечер повара нет в графике.</p>`}
      <form data-kitchen-plan data-date="${o(e.day)}">
        <label for="kitchen-plan-choice">Блюда на этот вечер</label>
        <select name="menu" id="kitchen-plan-choice">
          <option value="">Меню кухни по умолчанию</option>
          ${n.options.map(({id:e,name:t})=>`<option value="${o(e)}"${n.plan===e?` selected`:``}>${o(t)}</option>`).join(``)}
        </select>
        <button class="button secondary" type="submit">Сохранить меню кухни</button>
      </form>
    </details>`}function tt({mixes:t},n){if(!t?.requested)return``;let r=new Map(e.flavors.brands.flatMap(({flavors:e})=>e).map(e=>[e.id,e])),i=t.requests.map(t=>{let{id:i,flavor:a,strengthName:s,count:c,exact:l}=t,u=r.get(a),d=!u&&a?.startsWith(`mix-`)&&e.flavors.totalFlavors<e.flavors.capacity,f=i===`season`?`#management/supply/flavors`:u?.available||d?`#management/supply/order/`+encodeURIComponent(a):null,p=f?`<a class="management-back" href="${o(f)}">${i===`season`?`Открыть полку`:`К позиции в заказе`} ›</a>`:``;return`<li data-forecast-mix="${o(i)}">
        <div><strong>${o(h({...u??{},...t}))}</strong>
          <small>${o(s)} · Точных ${P(l)} из ${P(c)}</small></div>
        ${!n&&l<c?p:``}
      </li>`}).join(``);return`<details class="management-fold" data-forecast-flavors>
      <summary>Ароматы на этот вечер · ${P(t.exact)} из ${P(t.requested)}</summary>
      <div class="management-card"><p>Попадания в запросы по текущим запасам.</p><ul class="management-forecast-mixes">${i}</ul></div>
    </details>`}function nt(){if(!j)return`<section class="panel management-card"><h2>Прогноз недоступен</h2></section>`;let{day:t,place:n,days:r,preview:i}=j,a=r.find(e=>e.day===M)??r[0],s=a.menus.find(({id:e})=>e===a.tariff),c=e=>e?L(e):F(0),l=e=>`#management/forecast/`+(i?`branch/`+i.id+`/`:``)+e,u=e=>e>=0?`good`:`bad`;return`<div class="management-list management-week-forecast">
      <section class="panel management-card" aria-labelledby="week-venue">
        <h2 id="week-venue">${o(n.name)}</h2>
        <p>${o(n.district)} · ${o(n.rhythm)}</p>
        ${i?`<p data-branch-preview="${o(i.id)}">Открытие ${F(i.total)} · аренда за смену ${F(i.rent)}.</p>
          <p>Прогноз с начальными запасами, ценами и командой филиала.</p>
          <div class="management-transfer"><label for="branch-preview-picker">Сравнить другое помещение</label>
          <select id="branch-preview-picker" data-branch-preview-picker>${e.locations.offers.map(({id:e,name:t})=>`<option value="${o(e)}"${e===i.id?` selected`:``}>${o(t)}</option>`).join(``)}</select></div>`:`<p>Расчёт использует текущие запасы и цены. Для каждого вечера учтены выбранные меню и команда.</p>`}
        <table aria-label="Прогноз по дням">
          <thead><tr><th scope="col">Вечер</th><th scope="col">Гостей</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${r.map(e=>{let n=e.menus.find(({id:t})=>t===e.tariff),r=e.kitchenMenu?.options.find(({id:t})=>t===e.kitchenMenu.plan);return`<tr data-forecast-day="${o(e.day)}"${e.day===a.day?` data-selected`:``}>
              <th scope="row"><a href="${l(e.day)}"${e.day===a.day?` aria-current="date"`:``}>
                <span><time datetime="${o(e.day)}">${e.day===t?`Сегодня`:o(Ae.format(new Date(e.day)))}</time>
                ${e.weather||e.plan?`<small class="management-week-menu">${e.weather?`<span data-forecast-weather="${o(e.weather.id)}">${o(e.weather.label)}</span>`:``}${e.weather&&e.plan?` · `:``}
                  ${e.plan?`<span data-planned-menu>${o(n.name)}</span>`:``}</small>`:``}
                ${r?`<small class="management-week-menu" data-planned-kitchen>${o(r.name)}</small>`:``}
                ${e.groupBooking?`<small class="management-week-menu">Бронь на ${P(e.groupBooking.seats)}</small>`:``}</span></a></th>
              <td>${P(n.guests)}</td><td class="management-${u(n.profit)}">${c(n.profit)}</td></tr>`}).join(``)}</tbody>
        </table>
      </section>
      <section class="panel management-card" data-forecast-selected="${o(a.day)}" aria-labelledby="management-plan-day">
        <h2 id="management-plan-day" tabindex="-1">${o(X.format(new Date(a.day)))}</h2>
        ${R(a.weather)}
        ${!i&&e.returningFromQueue?.day===a.day?`<p data-planned-queue-return>${e.returningFromQueue.members?`Резерв из очереди · `+o(e.returningFromQueue.members.map(e=>e.name).join(`, `)):`Из вчерашней очереди придут `+P(e.returningFromQueue.guests)+` гостя`}.</p>`:``}
        ${a.groupBooking?`<p data-planned-group><strong>${o(a.groupBooking.title)}</strong> · ${P(a.groupBooking.seats)} гостей по брони.
          ${a.groupBooking.missing.length?o(a.groupBooking.missing[0]):`Условия по прогнозу выполнены.`}</p>`:``}
        ${H([`Хотят прийти`,P(s.demand)],[`Мест в зале`,P(s.capacity)],[`Не хватит мест`,P(s.turnedAway)],[`Средняя подача`,P(s.minutes)+` мин`])}
        ${!i&&a.day===e.day&&e.marketing?`<a class="management-back" href="#management/marketing">Реклама и отзывы ›</a>`:``}
        ${tt(a,i)}
        ${a.team.length||a.staffPlan?`<p data-planned-staff>${a.team.length?o(a.team.join(`, `)):`Ведёшь смену сам`}
          · Оплата команды ${F(s.wages)}</p>`:``}
        <table aria-label="Сравнение меню" data-forecast-menus>
          <thead><tr><th scope="col">Меню</th><th scope="col">Довольны</th><th scope="col">Прибыль</th></tr></thead>
          <tbody>${a.menus.map(({id:e,name:t,guests:n,liked:r,profit:i})=>{let s=e===`mixed`?`${F(a.prices.economy)} / ${F(a.prices.premium)}`:F(a.prices[e]);return`<tr data-forecast-menu="${e}"${e===a.tariff?` data-selected`:``}>
              <th scope="row">${o(t)}<small class="management-week-menu">${o(s)}</small></th><td>${P(r)} из ${P(n)}</td>
              <td class="management-${u(i)}">${c(i)}</td></tr>`}).join(``)}</tbody>
        </table>
        ${i||I?``:`<div class="management-transfer">
          <form data-menu-plan data-date="${o(a.day)}">
            <label for="menu-plan-choice">Меню на этот день</label>
            <select id="menu-plan-choice" name="tariff">
              <option value="">Обычное меню клуба</option>
              ${a.menus.map(({id:e,name:t})=>`<option value="${e}"${e===a.plan?` selected`:``}>${o(t)}</option>`).join(``)}
            </select>
            <button type="submit" class="button primary">Сохранить план</button>
          </form>
        </div>`}
        ${i?``:$e(a)}
        ${i?``:Qe(a)}
        ${i?``:et(a,s)}
        ${!i&&e.priceBoard.length?`<a class="button secondary" href="#management/prices">К ценам меню</a>`:``}
      </section>
    </div>`}function rt(t){let n=e.premises.current;return`<article class="panel management-card management-complaint" data-complaint="${o(t.cause)}" aria-labelledby="management-complaint-title">
      <div class="management-complaint-cover">${r(u(n.id),{sizes:`560px`})}</div>
      <h2 id="management-complaint-title" tabindex="-1">${o(t.title)}</h2>
      <div class="management-complaint-voice">
        <blockquote><p>${o(t.voice)}</p><footer>${o(t.guest)}</footer></blockquote>
      </div>
      ${t.manager?`<p>Управляющий в смене · <strong>${o(t.manager)}</strong></p>`:`<p>Ты подходишь к столику как управляющий.</p>`}
      <p>Выбери ответ, чтобы завершить смену.</p>
      <div class="management-complaint-choices" role="group" aria-label="Решение управляющего">
        ${t.choices.map(({id:e,label:n,cost:r,recovered:i,available:a,delegatedLabel:s})=>`<button type="button" class="management-menu-option management-complaint-choice" data-action="management-complaint"
            data-case-id="${o(t.id)}" data-choice="${o(e)}"${a?``:` aria-disabled="true"`}>
            <span><strong>${o(n)}</strong><b>${r?F(r):`Без расходов`}</b></span>
            ${s?`<small>${o(s)}</small>`:``}
            <small>${a?`Изменят мнение `+P(i)+` из `+P(t.table)+`.`:`Не хватает денег в кассе.`}</small>
          </button>`).join(``)}
      </div>
    </article>`}function it(){let t=e.groupBooking;if(!t)return``;let{id:n,accepted:r,day:i,organizer:a,title:s,text:c,requirement:l,fee:u,preparation:d,estimate:f,repeat:p}=t,m=Y.format(new Date(i));return`<details class="management-fold" data-group-booking="${r?`confirmed`:`offer`}"${p&&!r?` open`:``}>
      <summary>${p?`Повторная бронь`:`Групповая бронь`} · ${o(m)}</summary>
      <div class="management-card">
        <h3>${o(s)}</h3><p><q>${o(c)}</q> · ${o(a)}</p>
        <p>${o(l)}</p>
        ${H([`За выполнение`,F(u)],[`Подготовка`,F(d)],[`Прибыль смены по прогнозу`,L(f.profit),f.profit>=0?`good`:`bad`])}
        ${f.missing.length?`<ul class="management-group-warnings">${f.missing.map(e=>`<li>${o(e)}</li>`).join(``)}</ul>`:`<p class="management-good">Прогноз соответствует условиям.</p>`}
        <button type="button" class="button ${r?`secondary`:`primary`}" data-action="management-group-booking"
          data-item="${o(n)}" data-enabled="${!r}">${r?`Отменить бронь`:`Принять групповую бронь`}</button>
        ${r?` <a class="management-back" href="#management/forecast/${o(i)}">План на этот вечер ›</a>`:``}
      </div>
    </details>`}function at(){if(e.complaint)return rt(e.complaint);if(e.liveClock||e.service)return`<div class="management-dashboard">
      <p>В зале идёт смена. Вернись к гостям, чтобы закончить её.</p>
      <a class="button primary" href="#room/business">Продолжить смену</a>
    </div>`;let t=e.forecast,n=e.awards,r=e.supplies?.offers.find(({id:t})=>t===e.supplies.selection),i=t.profit===0?`По прогнозу выручка покроет расходы.`:`${t.profit>0?`Ожидаемая прибыль`:`Возможный убыток`} ${F(Math.abs(t.profit))}.`;return`<div class="management-dashboard">
      <section class="management-forecast" aria-labelledby="management-forecast">
        <h2 id="management-forecast">Если открыть клуб сейчас</h2>
        <p>Гостей ожидается <strong>${P(t.guests)}</strong>. ${o(i)}</p>
        ${e.openingBudget?te(e,{e:o,count:P,money:F}):`<button type="button" class="button primary management-start" data-action="management-shift" data-quick="true" data-day="${o(e.day)}">Открыть двери · ${f(e.shiftSeconds??e.shiftMinutes*60)}</button>`}
        ${e.marketing?`<a class="management-back" href="#management/marketing">Выбрать рекламу ›</a>`:``}
        ${e.premises.current.id===`garage`?``:`<a class="management-back" href="#management/forecast">Спрос на неделю ›</a>`}
      </section>
      <div class="management-shift-options">
      ${it()}
      <details class="management-fold" data-shift-settings="menu">
        <summary id="management-menu">Изменить цены</summary>
        <div class="management-menus" role="group" aria-labelledby="management-menu">
          <p class="body-copy">Посмотри, как цена повлияет на число гостей и прибыль.</p>
          ${e.menuPlan?`<p class="management-plan-effect" data-current-menu-plan>Меню запланировано на сегодня.
            <a href="#management/forecast/${o(e.day)}">План недели ›</a></p>`:``}
          ${e.menu.map(t=>`<button type="button" class="management-menu-option" data-action="management-menu"
            data-item="${o(t.id)}" aria-pressed="${e.tariff===t.id}" aria-disabled="${e.tariff===t.id}">
            <span><strong>${o(t.name)}</strong><b>${t.prices?t.prices.map(({price:e})=>F(e)).join(` · `):F(t.price)}</b></span>
            <small>${o(t.description)}</small>
            ${t.estimate?`<span class="management-menu-estimate">
              <small>Гости ${P(t.estimate.guests)}</small><small>Довольны ${P(t.estimate.liked)}</small>
              <small class="management-${t.estimate.profit>=0?`good`:`bad`}">${L(t.estimate.profit)}</small>
              ${t.estimate.turnedAway>0?`<small>Без места ${P(t.estimate.turnedAway)}</small>`:``}
              ${t.awardScore==null?``:`<small class="management-menu-award">Премии ${P(t.awardScore)} / 100</small>`}</span>`:``}
          </button>`).join(``)}
          ${e.priceBoard?.length?`<a class="management-back management-cash-link" href="#management/prices">Установить свои цены <span aria-hidden="true">›</span></a>`:``}
        </div>
      </details>
      <details class="management-fold" data-shift-settings="forecast"><summary>${e.booking?`Проверить бронь и прогноз`:`Проверить прогноз`}</summary>
        <div class="management-card">
          ${B(t.name)}
          <p>${o(t.description)}</p><p>${o(e.premises.current.district.rhythm)}</p>
          ${R(t.weather)}
          ${H([`Мест`,P(t.capacity)],[`Одобрят`,`${P(t.liked)} из ${P(t.guests)}`,`good`],[`Не хватит мест`,P(t.turnedAway)])}
          ${v(e.booking,{e:o,count:P,capacity:t.capacity},!0)}
          <div class="management-service-links">
            <a href="#management/supply/flavors"><small>Точные миксы</small><strong>${P(t.mix.exact)} из ${P(t.mix.requested)}</strong></a>
            <a href="#management/supply/station"><small>Подача</small><strong>${P(t.serving.minutes)} мин</strong></a>
          </div>
          ${Fe(t)}
          <details class="management-investment"><summary>Заказы по крепости</summary>
            <div class="management-investment-body">${Be(t,!0)}
            <a class="management-back" href="#management/supply/order">Пополнить запас ›</a></div></details>
          ${e.weeklyGoal?`<a class="management-back" href="#management/weekly">Задача недели
            ${e.weeklyGoal.selected?` · `+P(e.weeklyGoal.dates.length)+` из `+P(e.weeklyGoal.daysNeeded):``}
            <span aria-hidden="true">›</span></a>`:``}
          ${n?.nextShift?`<a class="management-back" href="#management/awards">
            Зачётный вечер · прогноз ${P(n.nextShift.score)} из 100 <span aria-hidden="true">›</span></a>`:``}
          ${n?.countedToday?`<a class="management-back" href="#management/awards">Сегодняшний результат в зачёте <span aria-hidden="true">›</span></a>`:``}
          ${t.supplyOrder?`<a class="management-back" href="#management/supply/stock">
            Расходники · ${o(t.supplyOrder.supplier)} <span aria-hidden="true">›</span></a>`:``}
          ${r?.documents===!1?`<p class="management-risk-text">При изъятии партии прогноз прибыли ${L(r.estimate.inspectedProfit)}.</p>`:``}
          ${(t.inspections??[]).map(e=>`<p data-planned-inspection>Плановый визит · ${o(e.title)}.
            ${e.cost?`В прогнозе учтено ${F(e.cost)}. <a class="management-back" href="${o(e.href)}">${o(e.actionLabel)} ›</a>`:`Зал готов.`}</p>`).join(``)}
          ${Q(t)}
        </div>
      </details>
      ${e.shifts?`<details class="management-fold" data-shift-settings="history"><summary>Что было в прошлые смены</summary>
        <div class="management-card">
          ${e.lastShift?`<a class="management-back management-cash-link" href="#management/report">Итоги последней смены</a>`:``}
          ${Re()}
          ${e.journal.length>1?`<details class="panel management-card management-journal"><summary>Журнал вечеров</summary><ol>
            ${e.journal.slice(1).map(e=>`<li><div><strong>№${P(e.number)} · ${o(e.name)}</strong>
              <small>${P(e.guests)} гостей · ${P(e.liked)} довольны</small></div><b>${L(e.profit)}</b></li>`).join(``)}
          </ol></details>`:``}
          <a class="management-back management-cash-link" href="#management/calendar">Календарь смен</a>
        </div></details>`:``}
      </div>
    </div>`}function ot(){let t=e.priceBoard??[];if(!t.length)return`<article class="panel management-card">
      <p>Свои цены можно установить после первой аренды.</p>
      <a class="button primary" href="#room/business">Вернуться в гараж</a>
    </article>`;let n=t.find(({id:t})=>t===(pe??e.tariff))??t[0],r=I;return`<section class="management-price-board" aria-label="Цены за кальян">
      <nav class="management-award-tabs management-price-tabs" aria-label="Тарифы">
        ${t.map(({id:e,name:t})=>`<a href="#management/prices/${e}"${e===n.id?` aria-current="page"`:``}>${o(t)}</a>`).join(``)}
      </nav>
      <article class="panel management-card" data-price-board="${o(n.id)}">
        <h2>Цена за кальян</h2>
        <p>Сравнение обычных цен для меню «${o(n.menu)}».</p>
        ${n.planned==null?``:`<p data-active-planned-price>На сегодня в плане ${F(n.planned)}.
          <a href="#management/forecast/${o(e.day)}">Изменить цену вечера ›</a></p>`}
        ${r?`<p class="management-risk-text">Цены можно выбрать после закрытия смены.</p>`:``}
        <div class="management-menus" role="group" aria-label="Доступные цены">
          ${n.options.map(({price:e,estimate:{guests:t,demand:i,liked:a,profit:s}})=>{let c=e===n.current;return`<button type="button" class="management-menu-option management-price-option" data-action="management-menu-price"
              data-item="${o(n.id)}" data-total="${e}" aria-pressed="${c}" aria-disabled="${r||c}">
              <span><strong>${F(e)}</strong>${c?`<small>Обычная цена</small>`:``}</span>
              <span class="management-menu-estimate"><small>Довольны ${P(a)} из ${P(t)}</small>
                ${i>t?`<small>Без места ${P(i-t)}</small>`:``}
                <small class="management-${s<0?`bad`:`good`}" data-price-profit>Прибыль ${L(s)}</small></span>
            </button>`}).join(``)}
        </div>
      </article>
    </section>`}function st(t,n){let r=e.equipmentTransfers?.recipients[t.id];if(!r?.length)return``;let i=r.filter(({reason:e})=>!e);return`<details class="management-transfer" data-equipment-move="${o(t.id)}">
      <summary>Перевезти в другой зал</summary>
      ${i.length?`<form data-equipment-transfer data-from="${o(e.locations.activeId)}" data-kind="${n}" data-item="${o(t.id)}">
        <label>Куда
          <select name="to" required><option value="">Выбрать заведение</option>
            ${i.map(({id:e,name:t})=>`<option value="${o(e)}">${o(t)}</option>`).join(``)}
          </select>
        </label>
        <button type="submit" class="button secondary">Перевезти</button>
      </form>`:r.every(({reason:e})=>e===r[0].reason)?`<p>${o(r[0].reason)}</p>`:`<ul>${r.map(({name:e,reason:t})=>`<li>${o(e)} · ${o(t)}</li>`).join(``)}</ul>`}
    </details>`}function ct(t){let n=e.equipmentTransfers?.last;if(n?.kind!==t)return``;let r=n.direction===`out`;return`<aside class="panel management-card management-transfer" data-equipment-transfer-receipt tabindex="-1">
      <strong>${r?`Инвентарь отправлен`:`Инвентарь получен`}</strong>
      <p>${o(n.name)} · ${r?`в`:`из`} «${o(n.club)}»</p>
      ${r?`<button type="button" class="button secondary" data-action="management-select-location" data-item="${o(n.location)}"
        data-location-destination="room">Перейти в этот зал</button>`:`<a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>`}
    </aside>`}function lt(){let t=e.roomDecor?.some(({slot:e,id:t})=>e===`table`&&t===`hookah-starter`),n=(e,t)=>`<button type="button" class="button secondary" data-action="decor-place"
      data-slot="table" data-item="${o(e)}" aria-label="${o(`Поставить «`+t+`» на столик`)}">Поставить на столик</button>`,r=(t,n)=>`<li${t.id===n.bestOffer?` data-best-price`:``}><div><strong>${o(t.supplier)}</strong>
      ${t.id===n.bestOffer?`<small class="management-good">Самая низкая цена с учётом доставки</small>`:``}
      <p>${F(t.price)} за модель · ${o(t.deliveryLabel)}${t.delivery?` ${F(t.delivery)}`:``}</p>
      <small>Гарантия ${P(t.warrantyMonths)} мес. · На складе ${P(t.stock)}</small></div>
      ${t.available?`<button type="button" class="button secondary" data-action="management-buy" data-item="${o(t.id)}"
        data-day="${o(e.day)}" data-total="${t.total}" aria-label="Купить ${o(n.name)} у поставщика ${o(t.supplier)} за ${F(t.total)}">Купить за ${F(t.total)}</button>`:`<div class="management-offer-total"><strong>Итого ${F(t.total)}</strong>
          <small>${t.total>e.balance?`Не хватает `+F(t.total-e.balance):o(t.reason)}</small></div>`}</li>`;return`<section class="management-list" aria-label="Модели и поставщики">
      ${e.bowls?K:``}
      ${ct(`hookah`)}
      ${e.starterGear?`<article class="panel management-card management-current-gear" data-equipment="hookah-brass">
        <header class="management-model">${T(`hookah-starter`)}<div>${B(`Старый кальян`)}
          <p>Колба из старой банки, шланг держится на изоленте. Достался вместе с гаражом.</p></div></header>
        ${t?`<p class="management-good" data-model-equipped tabindex="-1">Стоит на столике</p>`:n(`hookah-brass`,`Старый кальян`)}
      </article>`:``}
      ${e.equipment.map(e=>{let t=e.offers.find(({id:t})=>t===e.bestOffer),i=t?`Прогноз при покупке за `+F(t.total):`Прогноз после установки`;return`<article class="panel management-card" data-equipment="${o(e.id)}">
        <header class="management-model">${T(e.id)}
          <div><span>${o(e.brand)}</span>${B(e.name)}<p>${o(e.description)}</p></div></header>
        ${e.presentationRate?`<p class="management-plan-effect" data-presentation-rate>Дополнительная подача · ${F(e.presentationRate)} за заказ
          ${e.presentation?`<br>По прогнозу ${P(e.presentation.orders)} заказов на ${F(e.presentation.revenue)}`:``}</p>`:``}
        ${U(e.estimate,i)}
        ${e.owned?`<footer class="management-purchased"><div><strong>В клубе · ${P(e.quantity)} шт.</strong>
          <p>${o(e.purchase.supplier)} · ${e.warrantyDays>0?`гарантия ещё `+P(e.warrantyDays)+` дн.`:`гарантия закончилась`}</p>
          ${e.equipped?`<p class="management-good" data-model-equipped tabindex="-1">Стоит на столике</p>`:``}</div>
          ${e.equipped?`<a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>`:n(e.id,e.name)}</footer>
          <details class="management-fold"><summary>Купить ещё один</summary><ol class="management-offers">
            ${e.offers.map(t=>r(t,e)).join(``)}</ol></details>
          ${st(e,`hookah`)}`:`<ol class="management-offers">
          ${e.offers.map(t=>r(t,e)).join(``)}
        </ol>`}
      </article>`}).join(``)}
    </section>`}function ut(){return e.bowls?`<section class="management-list" aria-label="Чаши клуба">${K}
      ${ct(`bowl`)}
      ${e.bowls.options.map(e=>`<article class="panel management-card" data-bowl-item="${o(e.id)}">
        <header class="management-model">
          <i class="management-bowl" data-visual="${o(e.visual)}" aria-hidden="true"></i>
          <div><span>${o(e.brand)}</span>${B(e.name)}<p>${o(e.description)}</p></div></header>
        <p class="management-plan-effect">${o(e.effectText)}</p>
        ${e.supplier?`<p>${o(e.supplier)} · ${F(e.price)}</p>`:``}
        ${e.equipped?`<p class="management-good">Стоит на кальяне</p>`:e.owned?`<button type="button" class="button secondary" data-action="management-equip-bowl" data-item="${o(e.id)}">Поставить</button>`:e.available?`<button type="button" class="button secondary" data-action="management-buy-bowl" data-item="${o(e.id)}"
              data-total="${e.price}" data-quote="${o(e.quote)}">Купить за ${F(e.price)}</button>`:`<p class="management-unavailable">${o(e.reason)}</p>`}
        ${e.purchase?st(e,`bowl`):``}
      </article>`).join(``)}
    </section>`:lt()}function dt(){if(!e.supplies)return lt();let{selection:t,offers:n}=e.supplies,r=e=>{let n=e.documents===!1;return`<article class="panel management-card management-supply-option" data-supply-option="${o(e.id)}"${n?` data-risk`:``}>
        <div class="management-title-row">${B(e.name)}${e.supplier?`<span>${o(e.supplier)}</span>`:``}</div>
        <p>${o(e.description)}</p>
        ${n?H([`Партия`,P(e.stock)+` ед.`],[`За единицу`,F(e.unitPrice)],[`Вся партия с доставкой`,F(e.stock*e.unitPrice+e.fee)],[`Прибыль при изъятии`,L(e.estimate.inspectedProfit),e.estimate.inspectedProfit>=0?`unavailable`:`bad`]):e.supplier?H([`Партия на гостей`,P(e.stock)],[`Скидка на гостя`,F(e.discount)],[`Получение партии`,F(e.fee)],[e.estimate.netSavings>=0?`Экономия за вечер`:`Доплата за вечер`,F(Math.abs(e.estimate.netSavings)),e.estimate.netSavings>=0?`good`:`bad`]):``}
        ${H([`Довольны по прогнозу`,P(e.estimate.liked)],[n?`Прибыль без изъятия`:`Прибыль по прогнозу`,L(e.estimate.profit),e.estimate.profit>=0?`good`:`bad`])}
        ${e.estimate.cashShortfall?`<p class="management-risk-text">Для запаса на проверку нужно ещё ${F(e.estimate.cashShortfall)}.</p>`:``}
        <button type="button" class="button ${t===e.id?`secondary`:`primary`}" data-action="management-supplies"
          data-item="${o(e.id)}" data-quote="${o(e.quote)}" aria-pressed="${t===e.id}" aria-disabled="${t===e.id}">
          ${t===e.id?`Выбрано на вечер`:`Выбрать на вечер`}</button>
      </article>`};return`<section class="management-list" aria-label="Расходники клуба">${K}
      <article class="panel management-card management-supply-overview">
        <h2>Расходники на вечер</h2>
        <p>Расходы попадут в чек смены. Сверх партии действует обычная цена.</p>
      </article>
      <h2 class="management-section-heading">С документами</h2>
      ${n.filter(({documents:e})=>e).map(r).join(``)}
      <div class="management-section-heading"><h2>Без документов</h2>
        <p>Вероятность игровой проверки в этом районе · ${P(e.premises.current.district.inspectionRate)}%. При проверке изымут всю партию и придётся оплатить замену.</p></div>
      ${n.filter(({documents:e})=>!e).map(r).join(``)}
    </section>`}function ft(){return`<section class="management-list" aria-label="Улучшения зала">
      ${_e(e.station.damage,q)}
      ${be(e,o)}
      ${se(e.standards,o)}
      ${de(e,I,{e:o,count:P,money:F,investment:U})}
      <details class="panel management-card room-furnishings">
        <summary>Декор <small>Установлено ${e.furnishings?.filter(({installed:e})=>e).length??0} / ${e.furnishings?.length??0}</small></summary>
        <ul>${(e.furnishings??[]).map(({id:t,name:n,note:r,cost:i,installed:a})=>`<li>
          <div><strong>${o(n)}</strong><small>${o(r)}</small></div>
          ${a?`<span>В зале</span>`:`<button class="button secondary" type="button" data-action="management-upgrade" data-item="${o(t)}"
            aria-label="Купить ${o(n)} за ${F(i)}"${i>e.balance||I?` disabled`:``}>${F(i)}</button>`}</li>`).join(``)}</ul>
        <a class="management-back" href="#room/business/walk">Посмотреть зал ›</a>
      </details>
      <article class="panel management-card">
        ${B(`Кухня`)}
        <p>${e.kitchen.current?o(e.kitchen.current.name):`Добавь горячие закуски к меню клуба.`}</p>
        <a class="button secondary" href="#management/interior/kitchen">Кухня и повар</a>
      </article>
      ${ht()}
      ${gt()}
      <a class="button secondary management-link" href="#decor/club">Оформить зал</a>
    </section>`}function pt(){let{current:t,next:n,cook:r,menu:i}=e.kitchen,a=e.forecast.kitchen,s=e.staff.filter(({hired:e,roleId:t})=>e&&t===`cook`),l=s.find(({id:e})=>e===r?.id),u=I,d=l?e.uniform.current.care:0,f=a&&[[`Выручка`,a.revenue],[`Продукты`,-a.ingredients],[`Ставка повара`,-(l?.wage??0)],[`Содержание кухни`,-a.upkeep],...d?[[`Уход за формой повара`,-d]]:[]],p=f?.reduce((e,[,t])=>e+t,0);return`<section class="management-list" aria-label="Оборудование и работа кухни">
      ${t?`<article class="panel management-card" data-kitchen="${o(t.id)}" tabindex="-1">
        ${B(t.name)}<p>${o(a?.menu??t.menu)}</p>
        ${l?`<div class="management-person management-kitchen-cook">
          ${c(l,e.uniform.current.id)}
          <div><small class="management-good">Повар в графике</small><strong>${o(l.name)}</strong>
            <small>${P(l.stars)} из 5 звёзд · ${F(l.wage)} за смену</small></div>
        </div>`:`<p>Кухня закрыта, пока повара нет в смене.</p>`}
        ${l?H([`Заказы по прогнозу`,`${P(a.served)} из ${P(a.ordered)}`],[`Результат кухни`,L(p),p<0?`bad`:`good`]):``}
        ${i?.plan?`<p class="management-plan-effect" data-current-kitchen-plan>Блюда запланированы на сегодня.</p>`:``}
        ${i&&!u?`<details class="management-investment" data-kitchen-menu>
          <summary>Меню кухни · ${o(i.options.find(({id:e})=>e===i.selected).name)}</summary>
          <div class="management-choices management-investment-body">${i.options.map(({id:e,name:t,description:n,estimate:r})=>{let a=e===i.selected;return`<button type="button" class="management-menu-option" data-action="management-kitchen-menu" data-item="${o(e)}"
              aria-pressed="${a}" aria-disabled="${a}"><strong>${o(t)}</strong><small>${o(n)}</small>
              ${r?`<span class="management-menu-estimate"><small>${P(r.served)} из ${P(r.ordered)} заказов</small>
                <small>Выручка кухни ${F(r.revenue)}</small><small>Прибыль клуба ${L(r.profit)}</small></span>`:``}</button>`}).join(``)}</div>
        </details>`:``}
        <details class="management-breakdown"><summary>Доходы и расходы кухни</summary><dl>
          ${[...f,[`Итого по кухне`,p]].map(([e,t])=>`<div><dt>${o(e)}</dt><dd>${L(t)}</dd></div>`).join(``)}
        </dl></details>
        ${!u&&!l?s.length?`<div class="management-cook-controls">
          ${s.map(({id:e,name:t})=>`<button type="button" class="button primary" data-action="management-staff-schedule"
            data-item="${o(e)}" data-enabled="true">${o(t)} · в смену</button>`).join(``)}</div>`:`<a class="button primary" href="#management/team/jobs/cook">Найти повара</a>`:``}
        <div class="inline-actions">
          <a class="button secondary" href="#room/business/walk">Посмотреть в зале</a>
          ${l?`<a class="button secondary" href="#management/team">График</a>`:``}
          ${u?``:`<a class="button secondary" href="#management/forecast/${o(e.day)}">Меню по дням</a>`}
        </div>
      </article>`:``}
      ${n?`<article class="panel management-card" data-kitchen-offer="${o(n.id)}">
        ${B(n.name)}
        <p>${o(n.menu)}. Содержание ${F(n.upkeep)} за смену.</p>
        ${n.estimate?.kitchenOrders==null?`<p>Для работы кухни нужен повар.</p>`:H([`Заказов за смену`,`${P(a?.served??0)} → ${P(n.estimate.kitchenOrders)}`],[`Изменение прибыли клуба`,L(n.estimate.profitDelta),n.estimate.profitDelta<0?`bad`:`good`])}
        ${u?`<p>Оборудование можно установить после смены.</p>`:n.available?`<button type="button" class="button primary" data-action="management-kitchen" data-item="${o(n.id)}" data-total="${n.price}">
            ${t?`Расширить за `:`Оборудовать за `}${F(n.price)}</button>`:`<p class="management-unavailable">${o(n.reason)}</p>`}
      </article>`:``}
    </section>`}function mt(){let t=e.staff.filter(({onDuty:e})=>e),n=[t.find(({roleId:e})=>e!==`cook`),t.find(({roleId:e})=>e===`cook`)].filter(Boolean);n.length||n.push({id:`wardrobe-waiter`,roleId:`waiter`});let r=I;return`<section class="management-list management-wardrobe-list" aria-label="Комплекты формы команды">
      ${r?`<p class="management-facility-note">Сменить форму можно после закрытия смены.</p>`:``}
      ${e.uniform.options.map(e=>{let{guests:i,liked:a,profit:s,kitchenOrders:l}=e.estimate;return`<article class="panel management-card management-wardrobe" data-uniform-option="${o(e.id)}"${e.installed?` data-uniform-equipped`:``} tabindex="-1">
          <div class="management-wardrobe-header">
            <div>${B(e.name)}${e.installed?`<small class="management-good">Выбрано</small>`:``}</div>
            <div class="management-uniform-preview">${n.map(t=>c(t,e.id)).join(``)}</div>
          </div>
          ${e.id===`personal`?``:`<p>${o(e.description)}</p>`}
          ${H([`Довольны по прогнозу`,`${P(a)} из ${P(i)}`],[`Прибыль клуба`,L(s),s<0?`bad`:`good`])}
          <p class="management-wardrobe-cost"><span>Уход <strong>${F(e.shiftCare)}</strong> за смену</span>
            ${l==null?``:`<span>Заказы кухни <strong>${P(l)}</strong></span>`}</p>
          ${e.installed&&t.length?`<a class="management-back" href="#room/business/walk">Посмотреть команду в зале ›</a>`:e.installed||r?``:e.available?`<button type="button" class="button secondary" data-action="management-uniform" data-item="${o(e.id)}" data-total="${e.cost}">
                ${e.owned?`Надеть комплект`:`Купить за `+F(e.cost)}</button>`:`<p class="management-unavailable">Нужно ${F(e.cost)}. Не хватает денег в кассе.</p>`}
        </article>`}).join(``)}
    </section>`}function ht(){if(!e.premises)return``;let{current:t,next:n,offers:i=n?[n]:[]}=e.premises,a=i.some(({specialty:e})=>e);return`<article class="panel management-card management-leases">
      <div class="management-title-row">${B(t.name)}<a class="management-back" href="#room/business/walk">Посмотреть ›</a></div>
      <p>${o(t.description)}</p>
      <p>${o(t.district.name)} · ${o(t.district.guests)}</p>
      ${t.specialty?`<p class="management-property-specialty">${o(t.specialty)}</p>`:``}
      ${H([`Мест в помещении`,P(t.baseSeats)],[`Аренда за вечер`,F(t.rent)])}
      ${i.length?`${a?`<details class="management-fold management-lease-choices">
        <summary>Сравнить помещения · ${P(i.length)}</summary>`:`<h3>Варианты переезда</h3>`}
        <div class="management-lease-offers">
        ${i.map(t=>`<section class="management-lease-offer" data-premises-offer="${o(t.id)}">
          <header class="management-lease-preview${t.specialty?` management-lease-preview--large`:``}">
            ${r(t.style??u(t.id),{sizes:t.specialty?J:`100px`,lazy:a})}
            <div><h4>${o(t.name)}</h4>${t.specialty?`<p>${o(t.district.name)} · ${o(t.district.rhythm)}</p>`:``}</div>
          </header>
          <p>${o(t.description)}</p>
          ${t.specialty?`<p class="management-property-specialty">${o(t.specialty)}</p>`:``}
          ${H([`Залог`,F(t.total)],[`Аренда за вечер`,F(t.rent)],[`Мест в помещении`,P(t.baseSeats)],[`Смены для переезда`,`${P(Math.min(e.shifts,t.minShifts))} из ${P(t.minShifts)}`])}
          ${t.estimate?`<p class="management-lease-estimate">Прогноз при текущем меню
            <span>${P(t.estimate.guests)} гостей · ${P(t.estimate.liked)} довольны · ${L(t.estimate.profit)}</span></p>`:``}
          ${t.available?`<button type="button" class="button primary" data-action="management-lease" data-item="${o(t.id)}"
            data-day="${o(t.day)}" data-total="${t.total}">Арендовать за ${F(t.total)}</button>`:`<p>${o(t.reason)}</p>`}
        </section>`).join(``)}
      </div>${a?`</details>`:``}`:``}
    </article>`}function gt(){let t=e.progression;if(!t)return``;let{stage:n,expansion:r,establishment:i,milestones:a,secondRoomPlan:s}=t,c=e=>`<ul class="management-goals">${e.map(({label:e,current:t,target:n,met:r})=>`<li><span class="management-${r?`good`:`unavailable`}" aria-hidden="true">${r?`✓`:`○`}</span>
      <span>${o(e)}</span><strong>${P(t)} / ${P(n)}</strong></li>`).join(``)}</ul>`;return`<article class="panel management-card management-growth">
      <div class="management-title-row">${B(n.name)}<span>Развитие заведения</span></div>
      ${n.id===`starter`?`<h3>Стать клубом района</h3>${c(i.requirements)}`:``}
      <h3 tabindex="-1" data-expansion-focus>${r.open?`Второй зал открыт`:`Открыть второй зал`}</h3>
      ${r.open?`<a class="button secondary" href="#room/second">Посмотреть второй зал</a>
        ${s?`<div class="management-second-room">
          <h3 id="management-second-room-plan">Как работает зал</h3>
          <p>Режим сохраняется для следующих смен.</p>
          <div class="management-menus" role="group" aria-labelledby="management-second-room-plan">
            ${s.options.map(({id:e,name:t,description:n,extraSeats:r,shiftCost:i,estimate:a})=>{let c=e===s.selected;return`<button type="button" class="management-menu-option" data-action="management-second-room" data-item="${e}"
                aria-pressed="${c}" aria-disabled="${c}">
                <span><strong>${o(t)}</strong><b>${F(i)} за вечер</b></span>
                ${n?`<small>${o(n)}</small>`:``}
                <span class="management-menu-estimate"><small>Мест ${P(a.capacity)}${r?` (+${P(r)})`:``}</small>
                  <small>Гостей ${P(a.guests)}</small><small>Довольны ${P(a.liked)}</small>
                  <small class="management-${a.profit>=0?`good`:`bad`}">${L(a.profit)}</small></span>
              </button>`}).join(``)}
          </div>
        </div>`:``}`:`<p>+${P(r.extraSeats)} мест за вечер · ${F(r.shiftCost)} за полную посадку</p>${c(r.requirements)}
        ${r.available?`<button type="button" class="button primary" data-action="management-expand" data-total="${r.cost}">Открыть за ${F(r.cost)}</button>`:`<p>${F(r.cost)} на открытие · ${o(r.reason)}</p>`}`}
      <div class="inline-actions management-certificates">
        <a class="button secondary" href="#management/certificates">Сертификаты клуба</a>
        ${a?.establishedDay?V(`district-club`,`Сертификат клуба района`):``}
        ${a?.secondRoomDay?V(`second-room`,`Сертификат второго зала`):``}
      </div>
    </article>`}function _t(){let t=e.progression,n=t?.milestones;return`<section class="panel management-card" aria-labelledby="management-certificates-title">
      <h2 id="management-certificates-title">Сертификаты клуба</h2>
      <p>Скачай подписанный сертификат в JSON. При желании добавь адрес подключённого TON-кошелька.</p>
      <ul class="management-certificate-grid">${[[`first-lease`,`Первый договор аренды`,n?.firstLeaseDay,`Арендуй первый зал.`,!!(e.premises&&e.premises.current.id!==`garage`)],[`district-club`,`Клуб района`,n?.establishedDay,`Проведи три смены и собери пять постоянных гостей.`,t&&t.stage.id!==`starter`],...[[`branch-story`,`Второй адрес`,n?.branchStoryDay],[`club-story`,`Клуб на виду`,n?.clubStoryDay],[`neighbor-story`,`Свет в соседнем окне`,n?.neighborStoryDay]].filter(([,,e])=>e),[`second-room`,`Два зала`,n?.secondRoomDay,`Открой второй зал в разделе «Зал».`,t?.expansion.open]].map(([e,t,n,r,i])=>`<li${n?` data-earned`:``}>
          <h3>${o(t)}</h3>
          ${n?`<p class="management-good"><time datetime="${o(n)}">${o(X.format(new Date(n+`T12:00:00Z`)))}</time></p>
            ${V(e,`Открыть сертификат`,`Открыть сертификат «${t}»`)}`:`<p>${o(i?`В сохранении нет даты достижения.`:r)}</p>`}
        </li>`).join(``)}</ul>
      ${e.awards?.trophies?.length?`<h3>Кубки среди заведений мира</h3>
        <ul class="management-certificate-grid">${e.awards.trophies.map(({id:e,title:t,day:n,score:r})=>`<li data-earned>
          <h4>${o(t)}</h4>
          <p class="management-good">${P(r)} из 100 · <time datetime="${o(n)}">${o(X.format(new Date(n)))}</time></p>
          ${V(`award-`+e,`Открыть сертификат`,`Открыть сертификат «${t}»`)}
        </li>`).join(``)}</ul>`:``}
    </section>`}function vt(){if(!e.training)return``;let{active:t,courses:n}=e.training;return`<article class="panel management-card management-training">
      <div class="management-title-row">${B(`Обучение команды`)}</div>
      ${t?`<aside class="management-story-note"><strong>${o(t.staffName)} · ${o(t.name)}</strong>
        <p>${P(t.completedShifts)} из ${P(t.totalShifts)} смен пройдено</p>
        ${t.paused?`<p>Курс продолжится, когда сотрудник вернётся в смену.</p>`:``}</aside>`:``}
      <ol class="management-offers">${n.map(e=>`<li><div>
        <strong>${o(e.name)} · ${o(e.staffName)}</strong><p>${o(e.description)}</p>
        <small>${P(e.shifts)} смены · ${o(e.benefit)}</small></div>
        ${e.available?`<button type="button" class="button secondary" data-action="management-train"
          data-item="${o(e.id)}" data-staff="${o(e.staff)}" data-total="${e.cost}">Начать за ${F(e.cost)}</button>`:`<span class="management-${e.status===`completed`?`good`:`unavailable`}">${o(e.reason)}</span>`}
        </li>`).join(``)}</ol>
    </article>`}function yt(){let t=e.awards;if(!t)return at();let{sample:n,diagnostic:r,nextShift:i,trophies:a=[],countedShifts:s=[]}=t,c=t.enabled?`<button type="button" class="button secondary" data-action="management-awards" data-enabled="false">Приостановить участие</button>`:`<button type="button" class="button primary" data-action="management-awards" data-enabled="true">Участвовать в премиях</button>`;return`<section class="management-list management-awards" aria-label="Премии кальянных заведений">
      ${G}
      <article class="panel management-card management-awards-overview">
        <div class="management-title-row">${B(`Премии кальянных`)}<span>Город · Край · Страна</span></div>
        <p>После вступления засчитывается первый сыгранный вечер за московский день. Таблицы учитывают последние ${P(t.windowDays)} дней.</p>
        ${t.enabled?H([`Дней в зачёте`,`${P(n.days)} · минимум ${P(t.minDays)}`],[`Баллы клуба`,n.score==null?`—`:`${P(n.score)} из 100`],[`Довольны`,`${P(n.satisfaction)}%`,`good`],[`Вернулись`,`${P(n.returnRate)}%`]):`<p>Начни участие и проведи вечера в ${P(t.minDays)} разных дня, чтобы получить место в таблицах.</p>`}
        ${t.enabled&&!t.eligible?`<p>Зачёт открыт. Твоё место появится после ${P(t.minDays)} разных дней со сменами.</p>`:``}
        ${t.countedToday?`<p class="management-good">Сегодняшний результат уже в зачёте.</p>`:``}
        ${s.length?`<details class="management-breakdown management-award-days"><summary>Зачётные дни</summary><dl>
          ${s.map(({day:e,number:t})=>`<div><dt><time datetime="${o(e)}">${o(Y.format(new Date(e)))}</time></dt>
            <dd>${t==null?`Смена засчитана`:`Смена №${P(t)}`}</dd></div>`).join(``)}
        </dl></details>`:``}
        ${r?`<aside class="management-story-note"><strong>${o(r.name)} · минус ${P(r.lostPoints)} балла</strong>
          <p>${o(Te[r.id])}</p></aside>`:``}
        <details class="management-breakdown"><summary>За что начисляются баллы</summary><dl>
          ${t.criteria.map(({id:e,name:t,weight:n,target:r})=>`<div><dt>${o(t)}${e===`satisfaction`?``:`, максимум при ${P(r)}%`}</dt><dd>${P(n)} баллов</dd></div>`).join(``)}
        </dl></details>
        ${c}
        ${a.length?`<div class="inline-actions management-certificates">
          <a class="button secondary" href="#room/business/walk">Кубки в зале · ${P(a.length)}</a>
          <a class="button secondary" href="#management/certificates">Сертификаты</a></div>`:`<p>Первое место среди заведений мира по итогам зачётного вечера приносит кубок в зал.</p>`}
      </article>
      ${i?`<article class="panel management-card management-award-forecast" aria-labelledby="management-award-forecast">
        <h2 id="management-award-forecast">Прогноз на зачётный вечер</h2>
        ${H([`Баллы клуба`,`${P(i.score)} из 100`,`good`],[`Дней в зачёте`,i.days<t.minDays?`${P(i.days)} из ${P(t.minDays)}`:P(i.days)])}
        ${i.ranks.length?`<p>Места среди заведений мира</p>
          ${H(...i.ranks.map(({id:e,name:t,rank:n})=>[e===`region`?`Край`:t,`№${P(n)}`]))}`:``}
        <a class="button secondary" href="#management">К подготовке смены</a>
      </article>`:``}
      ${t.venueDirectory?.length?`<details class="panel management-card management-scouting">
        <summary>Посетить заведения мира</summary>
        <ul>${t.venueDirectory.map(({id:e,name:t,place:n})=>`<li><a href="${Me(e)}">
          <strong>${o(t)}</strong><small>${o(n)}</small></a></li>`).join(``)}</ul>
      </details>`:``}
      ${t.leagues.map(e=>bt(e)).join(``)}
    </section>`}function bt(e,t=null){let{id:n,name:r,place:i,top:a,bottom:s,personal:c,award:l,total:u}=e,d=e=>`<ol class="management-ranking">${e.map(e=>{let t=e.id===`your-club`,n=t?`Твой клуб`:e.place,r=e.simulated?Me(e.id):e.roomId?Z(e.roomId):null,i=`<strong>${o(e.name)}${r?` <span aria-hidden="true">›</span>`:``}</strong><small>${o(n)}</small>`,a=r?`<a class="management-competitor-link" href="${r}">${i}</a>`:i;return`<li${t?` class="management-ranking-own"`:``}><span>${P(e.rank)}.</span>
        <div>${a}</div><b>${P(e.score)}</b></li>`}).join(``)}</ol>`,f=s.length>0&&c?.rank===s[0].rank&&c.rank>1;return`<article class="panel management-card management-league" data-league="${o(n)}">
      <div class="management-title-row">${B(n===`region`?`Край`:r)}<span>Клубов в зачёте · ${P(u)}</span></div>
      ${i?`<p>${o(i)}</p>`:``}
      ${l?`<strong class="management-good">${o(l)}</strong>`:``}
      ${c?`<p>Твоё место <b>№${P(c.rank)}</b>${f?` · последнее место`:``}</p>`:``}
      ${t&&u<t?`<p>Титул разыгрывается, когда в зачёте есть ${P(t)} клуба.</p>`:``}
      ${a.length?`<div class="management-standings"><div><h3>Лучшие результаты</h3>${d(a)}</div>
        ${s.length?`<div><h3>Худшие результаты</h3>${d(s)}</div>`:``}</div>`:``}
    </article>`}function xt(){let e=O?`#management/awards/players`:`#management/awards`,t=O?`К клубам игроков`:`К премиям`;if(!w)return`<div class="annex-layout"><section class="panel management-card">
      <h1 tabindex="-1" data-focus>Заведение недоступно</h1>
      <a class="button secondary" href="${e}">${t}</a></section></div>`;let{club:n,day:r,shiftChallenge:a,social:s}=w,{name:c,place:l,id:d,sample:f,showcase:p}=n,m=O?u(n.premises):n.style,h=ee(r,d,m);return`<div class="annex-layout management-competitor">
      <header class="page-heading lobby-heading"><div><span>${o(l)}</span><h1 tabindex="-1" data-focus>${o(c)}</h1></div>
        <a class="button secondary" href="${e}">${t}</a></header>
      <section class="panel room-world" aria-label="${o(c)}">
        ${i({style:m,decorations:n.decorations,bowl:n.bowl,improvements:n.improvements,floorLayout:n.floorLayout,...p?{kitchen:p.kitchen,weather:p.weather,station:{stove:p.stove,flavors:p.flavors,rack:p.rack,publicShelf:!0,workbench:{accessories:p.accessories??[]}}}:{},seatedGuests:!0,tablePortraits:h.portraits})}
        ${p?`<ul class="management-room-team" aria-label="Оснащение зала">
          <li>${o(p.stove.name)}</li>${p.kitchen?`<li>${o(p.kitchen.name)}</li>`:``}
          ${(p.accessories??[]).map(({name:e})=>`<li>${o(e)}</li>`).join(``)}</ul>`:``}
        <p class="room-note" data-award-venue-note aria-live="polite">${o(n.entrance)}</p>
      </section>
      ${s?Ne(s,{e:o,count:P}):``}
      ${p?.flavors.length?`<details class="panel management-card management-scouting" data-award-shelf>
        <summary>Ароматы на полке · ${P(p.flavors.length)}</summary>
        <ul class="management-room-team">${p.flavors.map(({brand:e,name:t})=>`<li><b>${o(t)}</b> · ${o(e)}</li>`).join(``)}</ul>
      </details>`:``}
      ${a?`<section class="panel management-card management-competitor-stats" aria-labelledby="room-match-title">
        <h2 id="room-match-title">Вызов клуба</h2>
        ${H([`Баллы за смену · `+Y.format(new Date(r)),`${P(a.score)} из 100`],[`Гостей приняли`,P(a.guests)])}
        <button type="button" class="button primary" data-action="room-challenge" data-day="${o(r)}">
          К вызову</button>
      </section>`:``}
      ${f?`<section class="panel management-card management-competitor-stats" aria-labelledby="management-comp-score">
        <h2 id="management-comp-score">Результаты заведения</h2>
        ${O?H([`Баллы`,`${P(f.score)} из 100`]):`<p>Зачёт с ${o(Y.format(new Date(n.from)))} по ${o(Y.format(new Date(r)))}</p>
          ${H([`Баллы`,`${P(f.score)} из 100`],[`Довольны`,`${P(f.satisfaction)}%`],[`Постоянные гости`,`${P(f.returnRate)}%`],[`Доля прибыли`,`${P(f.margin)}%`])}`}
      </section>`:``}
    </div>`}function St(){if(!g)return`<section class="management-list management-awards" aria-label="Клубы игроков">${G}
      <article class="panel management-card management-awards-overview"><h2>Таблица недоступна</h2>
        <button type="button" class="button secondary" data-action="refresh">Обновить</button></article></section>`;let{publication:e,minimumClubs:t,leagues:n,openRooms:r=[],favoriteRooms:i=[]}=g,a=e.cities.find(({id:t})=>t===e.city);return`<section class="management-list management-awards" aria-label="Клубы игроков">${G}
      ${Pe(r,i,{e:o,count:P})}
      <article class="panel management-card management-awards-overview">
        <div class="management-title-row">${B(`Премии среди игроков`)}
          <button type="button" class="button secondary" data-action="refresh">Обновить</button></div>
        <p>Здесь соревнуются клубы игроков. В городе, крае и стране сравниваются первые смены за московский день по тем же правилам.</p>
        ${e.published?`<p class="management-good">Твой клуб участвует · ${o(a.name)}, ${o(a.regionName)}</p>
          <section class="management-story-note management-player-room" aria-labelledby="player-room-title">
            <h3 id="player-room-title">Визиты в твой зал</h3>
            <p>Гости увидят интерьер, оборудование, витрину ароматов и баллы премии.</p>
            <div class="inline-actions"><button type="button" class="button secondary" data-action="management-awards-room"
              data-enabled="${!e.roomId}">${e.roomId?`Закрыть зал для гостей`:`Открыть зал для гостей`}</button>
              ${e.roomId?`<a class="button secondary" href="${Z(e.roomId)}">Посмотреть открытый зал</a>`:``}</div>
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
            ${a?`<p>Город клуба · <strong>${o(a.name)}</strong></p>`:`<label for="award-home">Игровой город клуба</label><select id="award-home" required>
                <option value="">Выбрать город</option>${e.cities.map(({id:e,name:t,regionName:n})=>`<option value="${o(e)}">${o(t)} · ${o(n)}</option>`).join(``)}</select>
                <p>Выбор города закрепится за клубом после вступления.</p>`}
            <p>Другие игроки увидят название твоего клуба, вымышленный город и баллы.</p>
            <button type="button" class="button primary" data-action="management-awards-profile" data-enabled="true">Включить участие среди игроков</button>
          </div>`:`<p>Участие по сменам сейчас приостановлено.</p>
            <a class="button secondary" href="#management/awards">Открыть зачёт премий</a>`}
      </article>
      ${n.map(e=>bt(e,t)).join(``)}
    </section>`}let Ct=e.premises?.current;if(t===`visit`)return xt();let wt=()=>ge(e,q),Tt=()=>ve(e,q),Et=()=>ue(e,q),Dt={e:o,count:P,money:F,signedMoney:L,metrics:H,investment:U},Ot={evening:at,supply:lt,bowls:ut,supplies:dt,flavors:wt,station:Tt,tobacco:Et,interior:ft,hallPlan:()=>xe(e,I,{e:o,count:P,money:F}),kitchen:pt,team:()=>n(e,vt(),Dt),jobs:()=>d(e,fe??null,Dt),uniform:mt,prices:ot,awards:yt,players:St,certificates:_t,report:Ue,cash:Ye,calendar:Ze,planning:nt,weekly:Xe,locations:qe,reviews:Je,marketing:()=>ne(e,{e:o,count:P,money:F}),development:()=>x(e,{e:o,count:P,money:F}),standards:()=>ae(e,{e:o,count:P,money:F})},kt=t===`kitchen`||t===`uniform`,At=t===`prices`,jt=t===`interior`||t===`hallPlan`,$=[`evening`,`report`,`planning`,`marketing`,`development`,`standards`].includes(t)||jt||kt||At,Mt={report:`Итоги смены`,marketing:`Реклама`,development:`Фонд развития`,standards:`Стандарты клуба`,interior:`Улучшения зала`,hallPlan:`План зала`,kitchen:`Кухня`,uniform:`Форма команды`,prices:`Цены клуба`,planning:N?`Прогноз до аренды`:`Спрос на неделю`,supply:`Оборудование`,bowls:`Чаши клуба`,supplies:`Расходники`,station:`Печи и уголь`,flavors:`Полка ароматов`,tobacco:`Закупки`,team:`Команда`,jobs:`Биржа труда`,awards:`Премии`,players:`Клубы игроков`,certificates:`Достижения`,cash:`Касса`,calendar:`Календарь смен`,weekly:`Итоги недели`,locations:`Мои заведения`,reviews:`Отзывы гостей`,evening:e.complaint?`Разговор с гостем`:`Подготовка к смене`}[t]??`Управление клубом`,Nt=`<details class="management-fold management-sections-menu" data-shift-settings="sections">
    <summary>Разделы клуба</summary>
    <nav class="management-tabs"${e.awards?` data-awards`:``} aria-label="Управление клубом">${W}</nav>
    <div class="management-header-links">
      <a class="management-back management-cash-link" href="#management/locations"${t===`locations`?` aria-current="page"`:``}>Заведения <span>${P(e.locations.clubs.length)}</span></a>
      <a class="management-back management-cash-link" href="#management/reviews"${t===`reviews`?` aria-current="page"`:``}>Отзывы <span>${z(e.reviews.sample.average)}</span></a>
      ${e.cash&&t!==`cash`?`<a class="management-back management-cash-link" href="#management/cash">Касса и операции</a>`:``}
    </div>
  </details>`;return`<div class="management-shell${$?` management-shell-focused`:``}">
    <header class="${$?`management-compact-heading`:`management-banner panel`}">
      <div>${t===`report`?``:N?`<a class="management-back management-cash-link" href="#management/locations">‹ К списку заведений</a>`:t===`hallPlan`?`<a class="management-back management-cash-link" href="#management/interior">‹ Улучшения зала</a>`:At||t===`planning`?`<a class="management-back management-cash-link" href="#management">‹ К подготовке смены</a>`:`<a class="management-back management-cash-link" href="#room/business">‹ К клубу</a>`}
        <h1 tabindex="-1" data-focus>${Mt}</h1>
        ${kt||jt?`<p class="management-facility-balance">В кассе ${F(e.balance)}</p>`:At?`<p class="management-facility-balance">${o(e.locations.activeName)} · ${o(Ct.district.name)}</p>`:$?``:`<p><strong>${o(e.locations.activeName)}</strong> · ${o(Ct.district.name)}</p>`}</div>
      ${$||t===`cash`?``:H([`Игровая касса`,F(e.balance)],[`Постоянных гостей`,P(e.regulars)])}
    </header>
    ${$?``:Nt}
    ${e.complaint&&t!==`evening`?`<a class="management-complaint-resume panel" href="#management">Продолжить разговор с гостем ›</a>`:``}
    ${(e.service||e.liveClock)&&t!==`evening`?`<a class="management-complaint-resume panel" href="#room/business">В зале идёт смена · вернуться к гостям ›</a>`:``}
    ${Ot[t]()}
    ${t===`evening`||kt||jt?Nt:``}
  </div>`}export{Q as managementPage,u as managementRoomStyle,z as mountShelfPickers,Ne as renderPlayerRoomSocial,w as updateFundEstimate};