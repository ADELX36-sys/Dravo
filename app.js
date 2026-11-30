(function(){
  var D=window.STORE_DATA, preview=/[?&]preview=1/.test(location.search);
  if(preview){try{var d=JSON.parse(localStorage.getItem("rs_draft")||"null");if(d)D=d;}catch(e){}}
  var S=D.settings, root=document.documentElement.style;
  ["primary","accent","bg","card","text"].forEach(function(k){if(S[k])root.setProperty("--"+(k=="text"?"text":k),S[k]);});
  document.title=S.name+" | "+S.tagline;
  var $=function(i){return document.getElementById(i)};
  var esc=function(s){var d=document.createElement("div");d.textContent=s==null?"":s;return d.innerHTML};
  var wa=function(t){var n=String(S.whatsapp).replace(/\D/g,"");if(n.indexOf("0")==0)n="20"+n.slice(1);return "https://wa.me/"+n+"?text="+encodeURIComponent(t)};
  function final(p){var d=Math.max(+p.discount||0,+S.globalDiscount||0);return {d:d,price:Math.round(p.price*(100-d)/100)}}
  function ph(p){var c=S.primary;return "data:image/svg+xml;utf8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'><rect width='400' height='500' fill='"+S.card+"'/><circle cx='200' cy='230' r='90' fill='"+c+"' opacity='.5'/><path d='M150 170l-50 30 20 40 25-12v102h110V228l25 12 20-40-50-30q-15 22-50 22t-50-22z' fill='white' opacity='.35'/></svg>")}
  $("logo").textContent=S.name; $("ann").textContent=S.announcement; if(!S.announcement)$("ann").classList.add("hide");
  $("ht").textContent=S.heroTitle;$("hs").textContent=S.heroSub;
  if(S.heroImage){var h=$("hero");h.style.backgroundImage="url("+S.heroImage+")";h.classList.add("img")}
  $("hbtn").href=wa("السلام عليكم، عايز أستفسر عن منتجات "+S.name);
  $("fab").href=$("hbtn").href;
  $("cod").textContent=S.codNote||"متاح";$("pi").textContent=S.instapay;$("pv").textContent=S.vodafone;$("shipn").textContent=S.shippingNote;
  $("cpi").onclick=function(){cp(S.instapay,this)};$("cpv").onclick=function(){cp(S.vodafone,this)};
  function cp(t,b){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).catch(function(){var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();document.execCommand("copy");a.remove()});var o=b.textContent;b.textContent="تم النسخ";setTimeout(function(){b.textContent=o},1500)}
  $("foot").textContent=S.name+" - "+new Date().getFullYear();
  var cats=["الكل"],cur="الكل",sel={};
  (S.categories||[]).forEach(function(c){if(D.products.some(function(p){return p.category==c}))cats.push(c)});D.products.forEach(function(p){if(p.category&&cats.indexOf(p.category)<0)cats.push(p.category)});
  function chips(){$("chips").innerHTML=cats.map(function(c){return '<button class="chip'+(c==cur?' on':'')+'" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join("")}
  function render(){
    var L=D.products.filter(function(p){return cur=="الكل"||p.category==cur});
    $("grid").innerHTML=L.length?L.map(function(p){var f=final(p),img=p.images&&p.images[0]||ph(p);
      return '<div class="card"><div class="pic"><img loading="lazy" src="'+esc(img)+'" alt="'+esc(p.name)+'">'+(p.soldOut?'<span class="badge so">خلص</span>':f.d?'<span class="badge">-'+f.d+'%</span>':'')+'</div><div class="info"><span class="cat">'+esc(p.category)+'</span><h3>'+esc(p.name)+'</h3><div class="price"><b>'+f.price+' ج</b>'+(f.d?'<s>'+p.price+' ج</s>':'')+'</div><p class="cat">'+esc(p.desc)+'</p>'+
      ((p.sizes&&p.sizes.length)?'<div class="sizes">'+p.sizes.map(function(s){return '<button class="sz'+(sel[p.id]==s?' on':'')+'" data-p="'+p.id+'" data-s="'+esc(s)+'">'+esc(s)+'</button>'}).join("")+'</div>':'')+
      (p.soldOut?'<span class="btn ghost" style="text-align:center">غير متاح</span>':'<div class="btns"><a class="btn wa" target="_blank" rel="noopener" data-w="'+p.id+'">تواصل واتس</a><button class="btn" data-pay="'+p.id+'">للدفع</button></div>')+'</div></div>'}).join(""):'<div class="empty" style="grid-column:1/-1">لا توجد منتجات في هذا القسم</div>';
  }
  document.addEventListener("click",function(e){
    var t=e.target;
    if(t.dataset.pay)openPay(t.dataset.pay);
    if(t.dataset.close!=null||t.className=="modal")closePay();
    if(t.dataset.m)showM(t.dataset.m);
    if(t.dataset.cp)cp(t.dataset.cp,t);
    if(t.dataset.c){cur=t.dataset.c;chips();render()}
    if(t.dataset.s){sel[t.dataset.p]=t.dataset.s;render()}
  });
  document.addEventListener("mousedown",link);document.addEventListener("touchstart",link,{passive:true});document.addEventListener("focusin",link);
  function link(e){var a=e.target.closest&&e.target.closest("[data-w]");if(!a)return;var p=D.products.filter(function(x){return x.id==a.dataset.w})[0],f=final(p),s=sel[p.id];
    a.href=wa("السلام عليكم، عايز أطلب: "+p.name+(s?" - مقاس "+s:"")+" - السعر "+f.price+" ج")}
  var curP=null;
  function openPay(id){curP=D.products.filter(function(x){return x.id==id})[0];var m=document.createElement("div");m.className="modal";m.id="pm";m.innerHTML='<div class="mbox"><h3>'+esc(curP.name)+'</h3><div class="price" style="justify-content:center"><b>'+final(curP).price+' ج</b></div><div class="opts"><button class="btn" data-m="i">Instapay</button><button class="btn" data-m="v">فودافون كاش</button></div><div id="pbody" class="cat">اختار طريقة الدفع</div><br><button class="btn ghost sm" data-close>إغلاق</button></div>';document.body.appendChild(m)}
  function closePay(){var m=$("pm");if(m)m.remove()}
  function showM(k){var o=document.querySelectorAll("#pm .opts .btn");o[0].classList.toggle("on",k=="i");o[1].classList.toggle("on",k=="v");var f=final(curP).price,b=$("pbody");
    var done='<p class="cat">بعد التحويل ابعت لقطة الشاشة على الواتس عشان نأكد الطلب.</p><a class="btn wa" target="_blank" rel="noopener" href="'+wa("السلام عليكم، حولت "+f+" ج لـ "+curP.name+" - ده إيصال التحويل")+'">ابعت الإيصال على واتس</a>';
    b.innerHTML=k=="i"?'<p>امسح الكود من تطبيق Instapay أو انسخ العنوان</p><img class="qr" src="'+esc(S.instapayQr||"qr-instapay.jpg")+'" alt="Instapay QR"><code>'+esc(S.instapay)+'</code><button class="btn ghost sm" data-cp="'+esc(S.instapay)+'">نسخ العنوان</button>'+done
     :'<p>حول على رقم فودافون كاش</p><code>'+esc(S.vodafone)+'</code><button class="btn ghost sm" data-cp="'+esc(S.vodafone)+'">نسخ الرقم</button>'+done}
  chips();render();
  if(preview){var b=document.createElement("div");b.className="note";b.style.cssText="position:fixed;bottom:0;left:0;right:0;z-index:50;margin:0";b.textContent="معاينة المسودة، الزوار مش بيشوفوا ده قبل ما ترفع data.js";document.body.appendChild(b)}
})();
