(function(){var X=DRAVO,S=X.S,D=X.D,$=X.$,esc=X.esc;
 $("ht").textContent=S.heroTitle;$("hs").textContent=S.heroSub;
 if(S.heroImage){var h=$("hero");h.style.backgroundImage="url("+S.heroImage+")";h.classList.add("img")}
 $("perks").innerHTML=[["الدفع عند الاستلام",S.codNote&&S.codNote!="متاح"?S.codNote:"متاح"],["الشحن",S.shippingNote],["الطلب","بضغطة واتساب"]].map(function(p){return '<div class="perk"><b>'+esc(p[0])+'</b><span>'+esc(p[1])+'</span></div>'}).join("");
 var cats=["الكل"].concat(X.cats()),cur="الكل",qs="",sortBy="";
 var view="cats";try{var pc=new URLSearchParams(location.search).get("cat");if(pc&&cats.indexOf(pc)>=0){cur=pc;view="list"}}catch(e){}
 var catGrid=document.createElement("div");catGrid.className="cat-grid";catGrid.id="catGrid";
 var backBtn=document.createElement("button");backBtn.type="button";backBtn.className="btn ghost sm back-cats";backBtn.textContent="← كل الأقسام";
 function catImg(c){var m=S.categoryImages;if(m&&typeof m==="object"&&typeof m[c]==="string"&&/^(data:image\/|https?:\/\/)/.test(m[c]))return m[c];var p=D.products.filter(function(x){return x.category==c&&x.images&&x.images[0]})[0];return p?p.images[0]:X.ph()}
 function catCount(c){return D.products.filter(function(x){return x.category==c}).length}
 function drawCats(){catGrid.innerHTML=X.cats().map(function(c){return '<button type="button" class="cat-card" data-pick="'+esc(c)+'"><img loading="lazy" src="'+esc(catImg(c))+'" alt=""><span class="cat-name">'+esc(c)+'</span><span class="cat-n">'+catCount(c)+' منتج</span></button>'}).join("")+'<button type="button" class="cat-card cat-all" data-pick="الكل"><span class="cat-name">كل المنتجات</span><span class="cat-n">'+D.products.length+' منتج</span></button>'}
 function setView(){var l=view=="list";catGrid.hidden=l;backBtn.hidden=!l;tools.hidden=!l;$("chips").hidden=!l;$("grid").hidden=!l}
 var tools=document.createElement("div");tools.className="shop-tools";tools.innerHTML='<input id="q" type="search" placeholder="دور على منتج..." aria-label="بحث"><select id="sortBy" aria-label="ترتيب"><option value="">الترتيب: الافتراضي</option><option value="lo">السعر: الأقل أولًا</option><option value="hi">السعر: الأعلى أولًا</option><option value="sale">الخصومات أولًا</option></select>';
 $("chips").parentNode.insertBefore(tools,$("chips"));$("chips").parentNode.insertBefore(catGrid,tools);$("chips").parentNode.insertBefore(backBtn,tools);
 $("q").oninput=function(){qs=this.value.trim().toLowerCase();render()};$("sortBy").onchange=function(){sortBy=this.value;render()};
 function chips(){$("chips").innerHTML=cats.map(function(c){return '<button class="chip'+(c==cur?' on':'')+'" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join("")}
 function render(){var L=D.products.filter(function(p){return (cur=="الكل"||p.category==cur)&&(!qs||(String(p.name)+" "+String(p.category)+" "+String(p.desc||"")).toLowerCase().indexOf(qs)>=0)});
  if(sortBy)L=L.slice().sort(function(a,b){var fa=X.final(a),fb=X.final(b);return sortBy=="lo"?fa.price-fb.price:sortBy=="hi"?fb.price-fa.price:fb.d-fa.d});$("grid").innerHTML=L.length?L.map(X.card).join(""):'<div class="empty" style="grid-column:1/-1">لا توجد منتجات في هذا القسم</div>'}
 document.addEventListener("click",function(e){if(e.target.dataset.c){cur=e.target.dataset.c;chips();render()}
  var pk=e.target.closest&&e.target.closest("[data-pick]");if(pk){cur=pk.dataset.pick;view="list";chips();render();setView();$("shop").scrollIntoView()}
  if(e.target===backBtn){view="cats";setView();$("shop").scrollIntoView()}});
 drawCats();chips();render();setView();
 $("abt").textContent=S.aboutTitle;$("abp").textContent=String(S.aboutText).split("\n")[0];$("abl").href=X.href("about.html");
 $("cod").textContent=S.codNote||"متاح";$("pi").textContent=S.instapay;$("pv").textContent=S.vodafone;$("shipn").textContent=S.shippingNote;
 var contact=document.createElement("div");contact.className="row home-contact";
 var waLink=document.createElement("a");waLink.className="btn wa";waLink.target="_blank";waLink.rel="noopener";waLink.href=X.wa("السلام عليكم، عايز أستفسر عن منتجات "+X.NAME);waLink.textContent="راسلنا على واتساب";contact.appendChild(waLink);
 var tt=X.socialUrl("tiktok");if(tt){var ta=document.createElement("a");ta.className="btn tiktok-contact";ta.href=tt;ta.target="_blank";ta.rel="noopener noreferrer";ta.textContent="تابعنا على TikTok";contact.appendChild(ta)}
 $("shipn").closest('.pay').appendChild(contact);
 $("cpi").onclick=function(){X.cp(S.instapay,this)};$("cpv").onclick=function(){X.cp(S.vodafone,this)};
})();
