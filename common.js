(function(){
  var preview=/[?&]preview=1/.test(location.search), D=window.STORE_DATA;
  if(preview){try{var dr=JSON.parse(localStorage.getItem("rs_draft")||"null");if(dr)D=dr}catch(e){}}
  var S=D.settings; var DF=window.DRAVO_DEFAULTS||{};
  Object.keys(DF).forEach(function(k){if(S[k]==null||(S[k]===""&&!(S.aboutCopyVersion&&k==="aboutHighlights")))S[k]=DF[k]});
  if(!S.aboutCopyVersion&&window.DRAVO_ABOUT_V2)Object.assign(S,window.DRAVO_ABOUT_V2);
  var NAME=String(S.name||"DRAVO").toUpperCase();
  var root=document.documentElement.style;
  var LIGHT={bg:"#f6f4fb",card:"#ffffff",text:"#1a1433",muted:"#5b5578"},TH_KEY="dravo_theme_v1",light=false;
  try{light=localStorage.getItem(TH_KEY)==="light"}catch(e){}
  function eff(k){return light&&LIGHT[k]?LIGHT[k]:S[k]}
  // Prices use their actual surface colour, never the editable accent.
  function contrastOn(colour){
    var c=document.createElement("canvas").getContext("2d");c.fillStyle="#1a1433";c.fillStyle=colour||"#1a1433";
    var rgb=c.fillStyle;
    if(/^#[0-9a-f]{6}$/i.test(rgb))rgb=[1,3,5].map(function(i){return parseInt(rgb.slice(i,i+2),16)});
    else {var a=rgb.match(/[\d.]+/g);rgb=a?a.slice(0,3).map(Number):[26,20,51]}
    var L=rgb.map(function(x){x/=255;return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)});
    var lum=.2126*L[0]+.7152*L[1]+.0722*L[2];
    return (lum+.05)/.05 >= 1.05/(lum+.05)?"#000000":"#ffffff";
  }
  function applyTheme(){
    document.documentElement.setAttribute("data-theme",light?"light":"dark");
    ["primary","accent","bg","card","text"].forEach(function(k){var v=eff(k);if(v)root.setProperty("--"+k,v)});
    if(light)root.setProperty("--muted",LIGHT.muted);else root.removeProperty("--muted");
    root.setProperty("--price-card",contrastOn(eff("card")));
    root.setProperty("--price-page",contrastOn(eff("bg")));
    root.setProperty("--accent-ink",contrastOn(S.accent));
    var m=document.querySelector('meta[name=theme-color]');if(m)m.content=eff("bg");
  }
  applyTheme();
  function socialUrl(k){var u=String(S[k+"Url"]||"").trim();if(!u||!S[k+"Visible"])return "";
    try{var a=new URL(u);return a.protocol==="https:"||a.protocol==="http:"?a.href:""}catch(e){return ""}}
  var $=function(i){return document.getElementById(i)};
  var esc=function(s){var d=document.createElement("div");d.textContent=s==null?"":s;return d.innerHTML.replace(/"/g,"&quot;")};
  var q=preview?"?preview=1":"";
  function href(page,extra){var p=page+(extra?"?"+extra+(preview?"&preview=1":""):q);return p}
  function wa(t){var n=String(S.whatsapp).replace(/\D/g,"");if(n.indexOf("0")==0)n="20"+n.slice(1);return "https://wa.me/"+n+"?text="+encodeURIComponent(t)}
  function final(p){var d=Math.max(+p.discount||0,+S.globalDiscount||0);return {d:d,price:Math.round(p.price*(100-d)/100)}}
  function ph(){return "data:image/svg+xml;utf8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'><rect width='400' height='500' fill='"+S.card+"'/><circle cx='200' cy='230' r='90' fill='"+S.primary+"' opacity='.5'/><path d='M150 170l-50 30 20 40 25-12v102h110V228l25 12 20-40-50-30q-15 22-50 22t-50-22z' fill='white' opacity='.35'/></svg>")}
  function byId(id){return D.products.filter(function(p){return p.id==id})[0]}
  function cats(){var c=[];(S.categories||[]).forEach(function(x){if(D.products.some(function(p){return p.category==x}))c.push(x)});D.products.forEach(function(p){if(p.category&&c.indexOf(p.category)<0)c.push(p.category)});return c}

  var ICON_WA='<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.2-.7-2.7-1.1-4.4-3.8-4.6-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.1.5.1.6-.1l.9-1.1c.2-.2.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.3z"/></svg>';
  var CART_KEY="dravo_cart_v1";
  function readCart(){try{var c=JSON.parse(localStorage.getItem(CART_KEY)||"[]");return Array.isArray(c)?c.filter(function(x){return x&&typeof x.id==='string'&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=99}).map(function(x){return {id:x.id,size:String(x.size||""),qty:x.qty}}):[]}catch(e){return []}}
  function writeCart(c){localStorage.setItem(CART_KEY,JSON.stringify(c));updateCount();window.dispatchEvent(new Event('dravo-cart-change'))}
  function updateCount(){var n=readCart().reduce(function(a,x){return a+x.qty},0),el=document.getElementById('cartCount');if(el)el.textContent=n}
  function addCart(id,size,qty){var p=byId(id);if(!p||p.soldOut)return false;size=size||"";if(p.sizes&&p.sizes.length&&p.sizes.indexOf(size)<0)return false;
    var c=readCart(),x=c.find(function(x){return x.id===id&&x.size===size});if(x)x.qty=Math.min(99,x.qty+(qty||1));else c.push({id:id,size:size,qty:qty||1});writeCart(c);return true}
  function pickCart(id,source,buyNow){var p=byId(id);if(!p||p.soldOut)return;
    if(p.sizes&&p.sizes.length){if(source&&source.closest('.pinfo')&&window.DRAVO_SIZE){var z=window.DRAVO_SIZE();if(z===false)return;if(addCart(id,z)){if(buyNow)location.href=href("checkout.html");else notifyCart()}return}
      var old=document.getElementById('sizeCart');if(old)old.remove();var m=document.createElement('div');m.className='modal';m.id='sizeCart';m.innerHTML='<div class="mbox"><h3>اختار مقاس '+esc(p.name)+'</h3><div class="sizes cart-sizes">'+p.sizes.map(function(z){return '<button class="sz" data-cart-size="'+esc(z)+'">'+esc(z)+'</button>'}).join('')+'</div><p class="field-hint">اختار المقاس لإضافة المنتج للسلة.</p><button class="btn ghost sm" data-cart-close>إلغاء</button></div>';m.dataset.product=id;if(buyNow)m.dataset.buyNow='1';document.body.appendChild(m);
    }else if(addCart(id,'')){if(buyNow)location.href=href('checkout.html');else notifyCart()}
  }
  function notifyCart(){var n=document.getElementById('cartToast');if(n)n.remove();n=document.createElement('div');n.id='cartToast';n.className='cart-toast';n.setAttribute('role','status');n.innerHTML='تمت الإضافة للسلة <a href="'+href('cart.html')+'">عرض السلة</a>';document.body.appendChild(n);setTimeout(function(){n.remove()},3000)}
  document.addEventListener('click',function(e){var buy=e.target.closest('[data-buy]');if(buy){e.preventDefault();pickCart(buy.dataset.buy,buy,true);return}var a=e.target.closest('[data-cart-add]');if(a){pickCart(a.dataset.cartAdd,a);return}var z=e.target.closest('[data-cart-size]');if(z){var m=document.getElementById('sizeCart');if(addCart(m.dataset.product,z.dataset.cartSize)){var go=m.dataset.buyNow;m.remove();if(go)location.href=href('checkout.html');else notifyCart()}}if(e.target.closest('[data-cart-close]')||e.target.id==='sizeCart'){var m=document.getElementById('sizeCart');if(m)m.remove()}});
  window.addEventListener('storage',function(e){if(e.key===CART_KEY){updateCount();window.dispatchEvent(new Event('dravo-cart-change'))}});
  var page=document.body.dataset.page;
  document.title=(document.body.dataset.title?document.body.dataset.title+" | ":"")+NAME;
  /* chrome */
  var FAV_KEY="dravo_fav_v1";
  function readFav(){try{var f=JSON.parse(localStorage.getItem(FAV_KEY)||"[]");return Array.isArray(f)?f.filter(function(x){return typeof x==="string"&&byId(x)}):[]}catch(e){return []}}
  function isFav(id){return readFav().indexOf(id)>=0}
  function toggleFav(id){var f=readFav(),i=f.indexOf(id),on=i<0;if(on)f.push(id);else f.splice(i,1);try{localStorage.setItem(FAV_KEY,JSON.stringify(f))}catch(e){}paintFav();window.dispatchEvent(new Event("dravo-fav-change"));return on}
  var HEART='<svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5 6.4 5c2 0 3.6 1.1 5.6 3.2C14 6.1 15.600 5 17.600 5 21 5 22.800 8.600 21.500 11.800 19.500 16.400 12 21 12 21z"/></svg>';
  function favBtn(id,label){var on=isFav(id);return '<button type="button" class="fav-btn'+(label?' inline':'')+(on?' on':'')+'" data-fav="'+esc(id)+'" aria-pressed="'+on+'" aria-label="'+(on?'شيل من المفضلة':'ضيف للمفضلة')+'">'+HEART+(label?'<span>'+(on?'في المفضلة':'ضيف للمفضلة')+'</span>':'')+'</button>'}
  function paintFav(){var f=readFav(),n=document.getElementById("favCount");if(n)n.textContent=f.length;
    document.querySelectorAll("[data-fav]").forEach(function(b){var on=f.indexOf(b.dataset.fav)>=0,s=b.querySelector("span");b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",on?"شيل من المفضلة":"ضيف للمفضلة");if(s)s.textContent=on?"في المفضلة":"ضيف للمفضلة"})}
  document.addEventListener("click",function(e){var b=e.target.closest("[data-fav]");if(!b)return;e.preventDefault();var on=toggleFav(b.dataset.fav);var n=document.getElementById("cartToast");if(n)n.remove();n=document.createElement("div");n.id="cartToast";n.className="cart-toast";n.setAttribute("role","status");n.innerHTML=(on?"اتضاف للمفضلة ":"اتشال من المفضلة ")+'<a href="'+href("favorites.html")+'">المفضلة</a>';document.body.appendChild(n);setTimeout(function(){n.remove()},2500)});
  window.addEventListener("storage",function(e){if(e.key===FAV_KEY){paintFav();window.dispatchEvent(new Event("dravo-fav-change"))}});
  var nav=[["index.html","الرئيسية","home"],["index.html#shop","المنتجات","shop"],["about.html","من نحن","about"],["orders.html","طلباتي","orders"],["contact.html","تواصل معنا","contact"]];
  var hdr='<div class="ann'+(S.announcement?'':' hide')+'">'+esc(S.announcement)+'</div><header><div class="bar"><a class="logo" href="'+href("index.html")+'">'+esc(NAME)+'</a><nav class="nav" id="nav">'+nav.map(function(n){var h=n[0].indexOf("#")>0?href("index.html")+"#shop":href(n[0]);
    if(n[2]==="shop"){return '<div class="dd" id="dd"><a href="'+h+'" class="ddt'+(page=="home"||page=="shop"?' on':'')+'" id="ddt" aria-haspopup="true" aria-expanded="false">'+n[1]+' <svg class="caret" width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg></a><div class="ddm" id="ddm"><a href="'+href("index.html","cat="+encodeURIComponent("الكل"))+'#shop">كل المنتجات</a>'+cats().map(function(k){return '<a href="'+href("index.html","cat="+encodeURIComponent(k))+'#shop">'+esc(k)+'</a>'}).join("")+'</div></div>'}
    return '<a href="'+h+'"'+(n[2]==page?' class="on"':'')+'>'+n[1]+'</a>'}).join("")+'</nav><a class="fav-header" href="'+href("favorites.html")+'" aria-label="المفضلة">'+HEART+'<span id="favCount">0</span></a><a class="cart-header" href="'+href("cart.html")+'" aria-label="سلة التسوق"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 3h3l2 12h12l2-9H6M9 20h.01M18 20h.01" stroke-linecap="round" stroke-linejoin="round"/></svg><span id="cartCount">0</span></a><button class="burger" id="burger" aria-label="menu"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></header>';
  $("hdr").innerHTML=hdr;updateCount();
  $("burger").onclick=function(){$("nav").classList.toggle("open")};paintFav();
  (function(){var b=document.createElement("button");b.type="button";b.id="themeBtn";b.className="theme-btn";var nv=$("nav");if(nv)nv.appendChild(b);var SUN='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/></svg>',MOON='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.800A9 9 0 1 1 11.200 3a7 7 0 0 0 9.800 9.800z"/></svg>';
    function paint(){b.title=light?"الوضع الداكن":"الوضع الفاتح";b.innerHTML=(light?MOON:SUN)+"<span>"+(light?"الوضع الداكن":"الوضع الفاتح")+"</span>";b.setAttribute("aria-label",b.title)}
    b.onclick=function(){light=!light;try{localStorage.setItem(TH_KEY,light?"light":"dark")}catch(e){}applyTheme();paint()};paint()})();
  (function(){var dd=$("dd"),t=$("ddt");if(!dd)return;function desk(){return (window.matchMedia("(min-width:760px)").matches&&!window.matchMedia("(pointer:coarse)").matches)}
    function set(o){dd.classList.toggle("open",o);t.setAttribute("aria-expanded",o)}
    t.addEventListener("click",function(e){if(desk())return;e.preventDefault();set(!dd.classList.contains("open"))});
    dd.addEventListener("mouseenter",function(){if(desk())set(true)});dd.addEventListener("mouseleave",function(){if(desk())set(false)});
    dd.addEventListener("focusin",function(){if(desk())set(true)});
    document.addEventListener("click",function(e){if(!dd.contains(e.target))set(false)});
    document.addEventListener("keydown",function(e){if(e.key==="Escape"){set(false);t.focus()}})})();
  var ftr='<div class="fwrap"><div><div class="logo">'+esc(NAME)+'</div><p class="cat">'+esc(S.tagline)+'</p></div><div class="flinks">'+nav.map(function(n){var h=n[0].indexOf("#")>0?href("index.html")+"#shop":href(n[0]);return '<a href="'+h+'">'+n[1]+'</a>'}).join("")+'</div><div class="cat">واتساب: <span dir="ltr">'+esc(S.whatsapp)+'</span></div></div><div class="copy">'+esc(NAME)+' - '+new Date().getFullYear()+'</div>';
  var socialLinks=[["instagram","Instagram"],["facebook","Facebook"]].map(function(a){var u=socialUrl(a[0]);return u?'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+a[1]+'</a>':""}).join("");
  if(socialLinks)ftr+='<div class="social-links" aria-label="حسابات التواصل الاجتماعي">'+socialLinks+'</div>';
  $("ftr").innerHTML=ftr;
  var TT_INLINE="<svg width=\"20\" height=\"23\" viewBox=\"0 0 24 28\" aria-hidden=\"true\"><path d=\"M14 2h4c.3 3 1.9 4.7 5 5v4c-1.8 0-3.5-.5-5-1.5V19a7 7 0 1 1-7-7v4a3 3 0 1 0 3 3V2z\" fill=\"white\"/><path d=\"M14 2v17a3 3 0 0 1-5 2\" fill=\"none\" stroke=\"#25f4ee\" stroke-width=\"1.5\"/><path d=\"M18 3c.8 2.5 2 3.5 5 4\" fill=\"none\" stroke=\"#fe2c55\" stroke-width=\"1.5\"/></svg>";
  var ttContact=socialUrl("tiktok");
  if(ttContact){
    var contactAnchor=$("wab");
    if(contactAnchor){var group=document.createElement("div");group.className="contact-actions";contactAnchor.parentNode.insertBefore(group,contactAnchor);group.appendChild(contactAnchor);var tla=document.createElement("a");tla.className="btn tiktok-contact big";tla.href=ttContact;tla.target="_blank";tla.rel="noopener noreferrer";tla.innerHTML=TT_INLINE+'<span>تابعنا على TikTok</span>';group.appendChild(tla)}
    var footContact=document.querySelector("#ftr .fwrap>div:last-child");
    if(footContact){var fl=document.createElement("a");fl.href=ttContact;fl.target="_blank";fl.rel="noopener noreferrer";fl.className="inline-tiktok";fl.innerHTML=TT_INLINE+'<span>TikTok</span>';footContact.appendChild(fl)}
  }

  var fab=document.createElement("a");fab.className="fab";fab.target="_blank";fab.rel="noopener";fab.setAttribute("aria-label","واتساب");fab.href=wa("السلام عليكم، عايز أستفسر عن منتجات "+NAME);fab.innerHTML=ICON_WA;document.body.appendChild(fab);
  var tt=socialUrl("tiktok");
  if(tt){var tf=document.createElement("a");tf.className="fab fab-tiktok";tf.target="_blank";tf.rel="noopener noreferrer";tf.href=tt;tf.setAttribute("aria-label","TikTok");
    tf.innerHTML='<svg width="29" height="32" viewBox="0 0 24 28" aria-hidden="true"><defs><path id="tt-note" d="M14 2h4c.3 3 1.9 4.7 5 5v4c-1.8 0-3.5-.5-5-1.5V19a7 7 0 1 1-7-7v4a3 3 0 1 0 3 3V2z"/></defs><use href="#tt-note" fill="#25f4ee" transform="translate(-1 1)"/><use href="#tt-note" fill="#fe2c55" transform="translate(1 0)"/><use href="#tt-note" fill="#fff"/></svg>';
    document.body.appendChild(tf)}
  // Keep floating shortcuts clear of payment QR codes and order controls.
  var floatQueued=false;
  function safeFloats(){floatQueued=false;var targets=document.querySelectorAll('.qr,#qr,.btns,.contact-actions,.pay,.cart-summary,.cart-item,.about-list');
    document.querySelectorAll('.fab').forEach(function(f){var r=f.getBoundingClientRect(),blocked=false;
      targets.forEach(function(t){var a=t.getBoundingClientRect();if(r.left<a.right+6&&r.right>a.left-6&&r.top<a.bottom+6&&r.bottom>a.top-6)blocked=true});
      f.classList.toggle('fab-obscured',blocked);
    });
  }
  function queueFloats(){if(!floatQueued){floatQueued=true;requestAnimationFrame(safeFloats)}}
  window.addEventListener('scroll',queueFloats,{passive:true});window.addEventListener('resize',queueFloats);
  window.addEventListener('load',queueFloats);new MutationObserver(queueFloats).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});queueFloats();
  if(preview){var b=document.createElement("div");b.className="note";b.style.cssText="margin:0;border-radius:0;text-align:center";b.textContent="معاينة المسودة، الزوار مش بيشوفوا ده قبل النشر";document.body.insertBefore(b,document.body.firstChild)}
  /* product card */
  function low(p){var n=p&&p.stock;if(p&&p.soldOut)return "";if(n===""||n===null||n===undefined||typeof n==="boolean")return "";n=Math.floor(Number(n));if(!isFinite(n)||n<1)return "";return '<span class="low-stock">'+(n==1?"باقي قطعة واحدة":n==2?"باقي قطعتين":n<=10?"باقي "+n+" قطع":"باقي "+n+" قطعة")+'</span>'}
  function card(p){var f=final(p),img=p.images&&p.images[0]||ph();
    return '<div class="card">'+favBtn(p.id)+'<a class="pic" href="'+href("product.html","id="+encodeURIComponent(p.id))+'"><img loading="lazy" src="'+esc(img)+'" alt="'+esc(p.name)+'">'+(p.soldOut?'<span class="badge so">خلص</span>':f.d?'<span class="badge">-'+f.d+'%</span>':'')+'</a><div class="info"><span class="cat">'+esc(p.category)+'</span><h3><a href="'+href("product.html","id="+encodeURIComponent(p.id))+'">'+esc(p.name)+'</a></h3><div class="price"><b>'+f.price+' ج</b>'+(f.d?'<s>'+p.price+' ج</s>':'')+'</div>'+low(p)+'<div class="btns"><a class="btn" href="'+href("product.html","id="+encodeURIComponent(p.id))+'">عرض المنتج</a>'+(p.soldOut?'':'<button class="btn cart-add" data-cart-add="'+esc(p.id)+'">أضف للسلة</button><button class="btn wa" data-buy="'+esc(p.id)+'">اطلب الآن</button>')+'</div></div></div>'}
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
    if(t.dataset.pay){var p=byId(t.dataset.pay);var sz=window.DRAVO_SIZE&&window.DRAVO_SIZE();if(sz===false)return;if(addCart(p.id,sz))location.href=href("checkout.html")}});
  function link(e){var a=e.target.closest&&e.target.closest("[data-w]");if(!a)return;var p=byId(a.dataset.w),f=final(p),s=window.DRAVO_SIZE&&page=="product"?window.DRAVO_SIZE(true):null;
    a.href=wa("السلام عليكم، عايز أطلب: "+p.name+(s?" - مقاس "+s:"")+" - السعر "+f.price+" ج")}
  ["mousedown","touchstart","focusin"].forEach(function(ev){document.addEventListener(ev,link,{passive:true})});
  window.DRAVO={D:D,S:S,NAME:NAME,$:$,esc:esc,href:href,wa:wa,final:final,ph:ph,byId:byId,cats:cats,card:card,low:low,openPay:openPay,cp:cp,preview:preview,socialUrl:socialUrl,cart:{read:readCart,write:writeCart,add:addCart},favBtn:favBtn,favs:readFav,isFav:isFav};
})();
