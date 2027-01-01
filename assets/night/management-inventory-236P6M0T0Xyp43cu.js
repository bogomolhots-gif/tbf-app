import{A as e,ft as t,g as n,i as r,j as i}from"./club-BCRUplI0Fu11GIUf.js";const a=[[`bowls`,`Чаши`,`bowl`],[`packing`,`Забивка`,`packing`],[`accessories`,`Аксессуары`,`tongs`],[`care`,`Уход`,`brush`]];function o(o,s,{e:c,count:l,money:u,duel:d,ownedOnly:f=!1}){let{workbench:p,bowls:m,forecast:h,balance:g}=o,_=!!(o.liveClock||o.service||o.complaint),v=m.options.find(({equipped:e})=>e),y=o.missions&&!d?[...a,[`crates`,`Лутбоксы`,`crate`]]:a,b=y.some(([e])=>e===s)?s:`bowls`,x=d?`/duel/`+c(d):``,S=d?`<a class="management-back" href="#duel/${c(d)}">‹ К вызову</a>`:`<a class="management-back" href="#room/business">‹ В зал</a>`,C=e=>u(e).replace(` ₽`,`\xA0₽`),w=(e,t,n,{name:r,total:i,quote:a,disabled:o=!1}={})=>`<button type="button" class="button secondary${i>0?` inventory-buy`:``}"
    data-action="management-${e}" data-item="${c(t)}"${i==null?``:` data-total="${i}"`}
    ${a?` data-quote="${c(a)}"`:``}${r?` aria-label="${c(i>0?`Купить «${r}» за ${n}`:`${n} · ${r}`)}"`:``}
    ${o||_?` disabled`:``}>${i>0?`<small>Купить</small>`:``}${c(n)}</button>`,T=({id:t,icon:n,name:r,note:i,active:a,status:o,actions:s})=>`<li class="inventory-item" data-inventory-item="${c(t)}"${a?` data-equipped`:``}>
    ${e(n??t)}
    <div class="inventory-item-info"><strong>${c(r)}</strong>${i?`<small>${c(i)}</small>`:``}
      ${o?`<small class="inventory-status">${c(o)}</small>`:``}</div>
    ${s?`<div class="inventory-actions">${s}</div>`:``}
  </li>`,E=new Map(p.packings.map(({id:e,name:t})=>[e,t])),D={bowls:()=>m.options.filter(e=>!f||e.owned).map(e=>{let{id:t,name:n,visual:r,equipped:i,owned:a,available:o,reason:s}=e;return T({id:t,icon:r,name:n,active:i,note:[e.effects.suppliesSavings?`−`+C(e.effects.suppliesSavings)+` / гость`:``,e.packing?.length?e.packing.map(e=>E.get(e)).join(` / `):e.effects.service?`+`+l(e.effects.service)+` к сервису`:``].filter(Boolean).join(` · `),status:a?(i?`Установлена`:`На полке`)+` · `+l(e.quantity)+` шт.`:o?``:s,actions:(!i&&a?w(`equip-bowl`,t,`Поставить`,{name:n}):``)+(e.price?w(`buy-bowl`,t,C(e.price),{name:n,total:e.price,quote:e.quote,disabled:!o}):``)})}),packing:()=>p.packings.map(({id:e,name:t,note:n,active:r,locked:i,estimate:a})=>T({id:e,name:t,note:a?.fit?n+` · подходит к чаше`:n,active:r,status:i?`Испытай три комплекта`:a?l(a.liked)+` / `+l(a.guests)+` довольны · `+l(a.minutes)+` мин`:``,actions:r?`<span class="inventory-active">Выбрана</span>`:w(`pack`,e,`Выбрать`,{name:t,disabled:i})})),accessories:()=>p.accessories.filter(e=>!f||e.owned).map(({id:e,name:t,note:n,price:r,equipped:i,owned:a,reason:o})=>T({id:e,name:t,note:n,active:i,status:i?`Установлен`:o,actions:w(`accessory`,e,i?`Снять`:a?`Поставить`:C(r),{name:t,total:a?0:r,disabled:!!o})})),care:()=>p.care.options.map(({id:e,name:t,price:n,units:r,power:i,stock:a,canBuy:o})=>{let s=e===p.care.selected;return T({id:e,name:t,note:n?l(a)+` доз · до −`+l(i)+` налёта`:`До −`+l(i)+` налёта`,active:s,status:s?n&&e!==h.workbench.care.id?`В запасе · от `+l(p.care.minDirt)+` налёта`:`Выбрано`:``,actions:(s||n&&!a?``:w(`care`,e,`Выбрать`,{name:t}))+(n?w(`care-buy`,e,C(n),{name:t,total:n,disabled:!o})+`<small>${l(r)} доз</small>`:``)})})}[b]?.(),O=[`bowls`,`accessories`].includes(b),k=o.missions?.crates.reduce((e,t)=>e+t.count,0)??0,A=p.care.dirt,j={light:`Лёгких`,medium:`Средних`,strong:`Крепких`};return`<section class="inventory-page" data-inventory="${b}" aria-labelledby="inventory-title">
    <header class="inventory-heading"><div>${S}
      <div class="inventory-title">${t(`crate`)}<h1 id="inventory-title" tabindex="-1" data-focus>Инвентарь</h1></div></div>
      <strong>${t(`coins`)}${C(g)}</strong></header>
    ${b===`crates`?``:`<div class="inventory-equipped">
      ${e(v.visual)}
      <div><strong>${c(v.name)}</strong><small>${c(p.packing.name)} · ${l(h.serving.minutes)} мин</small></div>
      <div class="inventory-projection"><small>Прогноз смены</small><strong>${l(h.liked)} / ${l(h.guests)} довольны</strong></div>
    </div>`}
    <nav class="inventory-tabs inventory-categories" aria-label="Категории инвентаря">${y.map(([e,n,r])=>`<a
      href="#inventory/${e}${x}"${e===b?` aria-current="page"`:``}>${t(r)}<span>${n}</span>
      ${e===`crates`&&k?`<b aria-label="К открытию ${l(k)}">${l(k)}</b>`:``}</a>`).join(``)}</nav>
    ${_?`<a class="management-back" href="#room/business">Вернуться в зал ›</a>`:``}
    ${b===`bowls`&&!d&&!_?i(o.atelier,!0)+r(o.atelier):``}
    ${O?`<nav class="inventory-filters" aria-label="Вещи в наличии"><a href="#inventory/${b}${x}"
      ${f?``:` aria-current="page"`}>Каталог</a><a href="#inventory/${b}/owned${x}"
      ${f?`aria-current="page"`:``}>В клубе</a></nav>`:``}
    ${b===`care`?`<div class="inventory-progress"><label for="workbench-dirt">Налёт ${l(A)} / ${l(p.care.maxDirt)}</label>
      <progress id="workbench-dirt" value="${A}" max="${p.care.maxDirt}"></progress></div>`:``}
    ${b===`packing`?`<div class="inventory-progress" aria-label="Крепость ожидаемых заказов">
      ${h.strengths.map(({id:e,requested:t})=>`<span>${j[e]} <b>${l(t)}</b></span>`).join(``)}
    </div><p class="inventory-experience">Испытано комплектов · ${l(p.mastery.learned)}${p.mastery.learned<p.mastery.required?` / `+l(p.mastery.required):``}</p>`:``}
    ${b===`crates`?n(o,{e:c,count:l,money:u,busy:_}):`${D.length?`<ul class="inventory-grid">${D.join(``)}</ul>`:`<p class="inventory-empty">В этой категории пока нет вещей клуба.</p>`}
        <div class="inventory-links"><a href="#management/supply">${t(`flask`)}Кальяны</a><a href="#management/supply/station">${t(`coal`)}Печи и уголь</a>
        <a href="#management/supply/order">${t(`shelf`)}Табак</a></div>`}
  </section>`}export{o as renderManagementInventory};