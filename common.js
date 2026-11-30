(function(){
  var preview=/[?&]preview=1/.test(location.search), D=window.STORE_DATA;
  if(preview){try{var dr=JSON.parse(localStorage.getItem("rs_draft")||"null");if(dr)D=dr}catch(e){}}
  var S=D.settings; var DF=window.DRAVO_DEFAULTS||{};
  Object.keys(DF).forEach(function(k){if(S[k]==null||S[k]==="")S[k]=DF[k]});
  var NAME=String(S.name||"DRAVO").toUpperCase();
  var root=document.documentElement.style;
  ["primary","accent","bg","card","text"].forEach(function(k){if(S[k])root.setProperty("--"+k,S[k])});
  var $=function(i){return document.getElementById(i)};
  var esc=function(s){var d=document.createElement("div");d.textContent=s==null?"":s;return d.innerHTML};
  var q=preview?"?preview=1":"";
  function href(page,extra){var p=page+(extra?"?"+extra+(preview?"&preview=1":""):q);return p}
  function wa(t){var n=String(S.whatsapp).replace(/\D/g,"");if(n.indexOf("0")==0)n="20"+n.slice(1);return "https://wa.me/"+n+"?text="+encodeURIComponent(t)}
  function final(p){var d=Math.max(+p.discount||0,+S.globalDiscount||0);return {d:d,price:Math.round(p.price*(100-d)/100)}}
  function ph(){return "data:image/svg+xml;utf8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'><rect width='400' height='500' fill='"+S.card+"'/><circle cx='200' cy='230' r='90' fill='"+S.primary+"' opacity='.5'/><path d='M150 170l-50 30 20 40 25-12v102h110V228l25 12 20-40-50-30q-15 22-50 22t-50-22z' fill='white' opacity='.35'/></svg>")}
  function byId(id){return D.products.filter(function(p){return p.id==id})[0]}
  function cats(){var c=[];(S.categories||[]).forEach(function(x){if(D.products.some(function(p){return p.category==x}))c.push(x)});D.products.forEach(function(p){if(p.category&&c.indexOf(p.category)<0)c.push(p.category)});return c}
  var GEAR="";
  var ICON_WA='<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.2-.7-2.7-1.1-4.4-3.8-4.6-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.1.5.1.6-.1l.9-1.1c.2-.2.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.3z"/></svg>';
  var page=document.body.dataset.page;
  document.title=(document.body.dataset.title?document.body.dataset.title+" | ":"")+NAME;
  /* chrome */
  var nav=[["index.html","الرئيسية","home"],["index.html#shop","المنتجات","shop"],["about.html","من نحن","about"],["contact.html","تواصل معنا","contact"]];
  var hdr='<div class="ann'+(S.announcement?'':' hide')+'">'+esc(S.announcement)+'</div><header><div class="bar"><a class="logo" href="'+href("index.html")+'">'+esc(NAME)+'</a><nav class="nav" id="nav">'+nav.map(function(n){var h=n[0].indexOf("#")>0?href("index.html")+"#shop":href(n[0]);return '<a href="'+h+'"'+(n[2]==page?' class="on"':'')+'>'+n[1]+'</a>'}).join("")+'</nav><button class="burger" id="burger" aria-label="menu"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></header>';
  $("hdr").innerHTML=hdr;
  $("burger").onclick=function(){$("nav").classList.toggle("open")};
  var ftr='<div class="fwrap"><div><div class="logo">'+esc(NAME)+'</div><p class="cat">'+esc(S.tagline)+'</p></div><div class="flinks">'+nav.map(function(n){var h=n[0].indexOf("#")>0?href("index.html")+"#shop":href(n[0]);return '<a href="'+h+'">'+n[1]+'</a>'}).join("")+'</div><div class="cat">واتساب: <span dir="ltr">'+esc(S.whatsapp)+'</span></div></div><div class="copy">'+esc(NAME)+' - '+new Date().getFullYear()+'</div>';
  $("ftr").innerHTML=ftr;
  var fab=document.createElement("a");fab.className="fab";fab.target="_blank";fab.rel="noopener";fab.setAttribute("aria-label","واتساب");fab.href=wa("السلام عليكم، عايز أستفسر عن منتجات "+NAME);fab.innerHTML=ICON_WA;document.body.appendChild(fab);
  if(preview){var b=document.createElement("div");b.className="note";b.style.cssText="position:fixed;bottom:0;left:0;right:0;z-index:50;margin:0";b.textContent="معاينة المسودة، الزوار مش بيشوفوا ده قبل النشر";document.body.appendChild(b)}
  /* product card */
  function card(p){var f=final(p),img=p.images&&p.images[0]||ph();
    return '<div class="card"><a class="pic" href="'+href("product.html","id="+encodeURIComponent(p.id))+'"><img loading="lazy" src="'+esc(img)+'" alt="'+esc(p.name)+'">'+(p.soldOut?'<span class="badge so">خلص</span>':f.d?'<span class="badge">-'+f.d+'%</span>':'')+'</a><div class="info"><span class="cat">'+esc(p.category)+'</span><h3><a href="'+href("product.html","id="+encodeURIComponent(p.id))+'">'+esc(p.name)+'</a></h3><div class="price"><b>'+f.price+' ج</b>'+(f.d?'<s>'+p.price+' ج</s>':'')+'</div><div class="btns"><a class="btn" href="'+href("product.html","id="+encodeURIComponent(p.id))+'">عرض المنتج</a>'+(p.soldOut?'':'<a class="btn wa" target="_blank" rel="noopener" data-w="'+esc(p.id)+'">تواصل واتس</a>')+'</div></div></div>'}
  /* pay modal */
  var curP=null,curSize=null;
  function openPay(p,size){curP=p;curSize=size;closePay();var m=document.createElement("div");m.className="modal";m.id="pm";m.innerHTML='<div class="mbox"><h3>'+esc(p.name)+(size?' - '+esc(size):'')+'</h3><div class="price" style="justify-content:center"><b>'+final(p).price+' ج</b></div><div class="opts"><button class="btn" data-m="i">Instapay</button><button class="btn" data-m="v">فودافون كاش</button></div><div id="pbody" class="cat">اختار طريقة الدفع</div><br><button class="btn ghost sm" data-close>إغلاق</button></div>';document.body.appendChild(m)}
  function closePay(){var m=$("pm");if(m)m.remove()}
  function showM(k){var o=document.querySelectorAll("#pm .opts .btn");o[0].classList.toggle("on",k=="i");o[1].classList.toggle("on",k=="v");var f=final(curP).price,b=$("pbody");
    var done='<p class="cat">بعد التحويل ابعت لقطة الشاشة على الواتس عشان نأكد الطلب.</p><a class="btn wa" target="_blank" rel="noopener" href="'+wa("السلام عليكم، حولت "+f+" ج لـ "+curP.name+(curSize?" - مقاس "+curSize:"")+" - ده إيصال التحويل")+'">ابعت الإيصال على واتس</a>';
    b.innerHTML=k=="i"?'<p>امسح الكود من تطبيق Instapay أو انسخ العنوان</p><img class="qr" src="'+esc(S.instapayQr||"qr-instapay.jpg")+'" alt="Instapay QR"><code>'+esc(S.instapay)+'</code><button class="btn ghost sm" data-cp="'+esc(S.instapay)+'">نسخ العنوان</button>'+done:'<p>حول على رقم فودافون كاش</p><code>'+esc(S.vodafone)+'</code><button class="btn ghost sm" data-cp="'+esc(S.vodafone)+'">نسخ الرقم</button>'+done}
  function cp(t,b){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).catch(function(){var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();document.execCommand("copy");a.remove()});var o=b.textContent;b.textContent="تم النسخ";setTimeout(function(){b.textContent=o},1500)}
  document.addEventListener("click",function(e){var t=e.target;
    if(t.dataset.close!=null||t.className=="modal")closePay();
    if(t.dataset.m)showM(t.dataset.m);
    if(t.dataset.cp)cp(t.dataset.cp,t);
    if(t.dataset.pay){var p=byId(t.dataset.pay);var sz=window.DRAVO_SIZE&&window.DRAVO_SIZE();if(sz===false)return;openPay(p,sz)}});
  function link(e){var a=e.target.closest&&e.target.closest("[data-w]");if(!a)return;var p=byId(a.dataset.w),f=final(p),s=window.DRAVO_SIZE&&page=="product"?window.DRAVO_SIZE(true):null;
    a.href=wa("السلام عليكم، عايز أطلب: "+p.name+(s?" - مقاس "+s:"")+" - السعر "+f.price+" ج")}
  ["mousedown","touchstart","focusin"].forEach(function(ev){document.addEventListener(ev,link,{passive:true})});
  window.DRAVO={D:D,S:S,NAME:NAME,$:$,esc:esc,href:href,wa:wa,final:final,ph:ph,byId:byId,cats:cats,card:card,openPay:openPay,cp:cp,preview:preview};
})();
