(function(){var X=DRAVO,$=X.$,esc=X.esc;
 function read(){try{var o=JSON.parse(localStorage.getItem("dravo_orders_v1")||"[]");return Array.isArray(o)?o:[]}catch(e){return []}}
 function money(n){return (Math.round(n*100)/100).toLocaleString("en-US",{maximumFractionDigits:2})+" ج"}
 function date(t){try{return new Date(t).toLocaleString("ar-EG",{dateStyle:"medium",timeStyle:"short"})}catch(e){return ""}}
 function render(){var L=read();
  $("list").innerHTML=L.length?L.map(function(o,i){return '<article class="order-card"><div class="order-head"><b dir="ltr">'+esc(o.ref)+'</b><span class="cat">'+esc(date(o.ts))+'</span></div><ul class="order-items">'+o.items.map(function(it){return '<li><span>'+esc(it.name)+(it.size?' - '+esc(it.size):'')+' × '+it.qty+'</span><b>'+money(it.price*it.qty)+'</b></li>'}).join("")+'</ul><div class="order-total"><span>الإجمالي شامل الشحن'+(o.gov?' ('+esc(o.gov)+')':'')+'</span><b>'+money(o.total)+'</b></div><p class="field-hint">الأسعار وقت الطلب. لو اتغيرت هتظهر الأسعار الحالية عند إعادة الطلب.</p><div class="order-actions"><button class="btn sm" data-re="'+i+'">اطلب تاني</button><button class="cart-remove" data-del="'+i+'">حذف من القايمة</button></div></article>'}).join(""):'<div class="empty"><h2>مفيش طلبات لسه</h2><p>أي طلب تبعته من الجهاز ده هيظهر هنا.</p><a class="btn" href="'+X.href("index.html")+'#shop">تسوق الآن</a></div>'}
 document.addEventListener("click",function(e){var re=e.target.closest("[data-re]"),de=e.target.closest("[data-del]"),L=read();
  if(de){L.splice(+de.dataset.del,1);localStorage.setItem("dravo_orders_v1",JSON.stringify(L));render()}
  if(re){var o=L[+re.dataset.re],ok=0,skip=[];o.items.forEach(function(it){var p=X.byId(it.id);if(p&&!p.soldOut&&X.cart.add(it.id,it.size,it.qty))ok++;else skip.push(it.name)});
   if(ok&&!skip.length){location.href=X.href("cart.html")}
   else{var m=document.getElementById("reMsg");if(m)m.remove();m=document.createElement("p");m.id="reMsg";m.className="cart-error";m.setAttribute("role","alert");m.textContent=ok?"اتضافت المنتجات المتاحة. مش متاح دلوقتي: "+skip.join("، "):"المنتجات دي مش متاحة دلوقتي: "+skip.join("، ");re.closest(".order-card").appendChild(m);if(ok)setTimeout(function(){location.href=X.href("cart.html")},2500)}}});
 render();
})();
