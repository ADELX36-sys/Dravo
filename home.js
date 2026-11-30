(function(){var X=DRAVO,S=X.S,D=X.D,$=X.$,esc=X.esc;
 $("ht").textContent=S.heroTitle;$("hs").textContent=S.heroSub;
 if(S.heroImage){var h=$("hero");h.style.backgroundImage="url("+S.heroImage+")";h.classList.add("img")}
 $("perks").innerHTML=[["الدفع عند الاستلام",S.codNote&&S.codNote!="متاح"?S.codNote:"متاح"],["الشحن",S.shippingNote],["الطلب","بضغطة واتساب"]].map(function(p){return '<div class="perk"><b>'+esc(p[0])+'</b><span>'+esc(p[1])+'</span></div>'}).join("");
 var cats=["الكل"].concat(X.cats()),cur="الكل";
 function chips(){$("chips").innerHTML=cats.map(function(c){return '<button class="chip'+(c==cur?' on':'')+'" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join("")}
 function render(){var L=D.products.filter(function(p){return cur=="الكل"||p.category==cur});$("grid").innerHTML=L.length?L.map(X.card).join(""):'<div class="empty" style="grid-column:1/-1">لا توجد منتجات في هذا القسم</div>'}
 document.addEventListener("click",function(e){if(e.target.dataset.c){cur=e.target.dataset.c;chips();render()}});
 chips();render();
 $("abt").textContent=S.aboutTitle;$("abp").textContent=String(S.aboutText).split("\n")[0];$("abl").href=X.href("about.html");
 $("cod").textContent=S.codNote||"متاح";$("pi").textContent=S.instapay;$("pv").textContent=S.vodafone;$("shipn").textContent=S.shippingNote;
 $("cpi").onclick=function(){X.cp(S.instapay,this)};$("cpv").onclick=function(){X.cp(S.vodafone,this)};
})();
