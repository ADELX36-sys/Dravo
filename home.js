(function(){var X=DRAVO,S=X.S,D=X.D,$=X.$,esc=X.esc,t=X.t,offer=X.offer;
var AR=document.documentElement.lang==="ar",CART_I='<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.4l2.2 10.2a1.6 1.6 0 0 0 1.6 1.3h8.1a1.6 1.6 0 0 0 1.6-1.2L20.5 8H6.1"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg>';
 function bt(){return AR?"شراء":"Buy now"}
 (function(){var st=document.createElement("style");st.textContent=".st-buy{width:100%;font-size:17px;font-weight:800;padding:13px 16px;border:0;border-radius:12px;cursor:pointer;background:var(--accent);color:var(--accent-ink,#1c1000);box-shadow:0 8px 22px color-mix(in srgb,var(--accent) 40%,transparent);transition:transform .15s,box-shadow .15s,filter .15s;display:flex;justify-content:center;gap:8px;align-items:center;margin-top:10px}.st-buy:hover{transform:translateY(-2px);box-shadow:0 12px 28px color-mix(in srgb,var(--accent) 60%,transparent);filter:brightness(1.08)}.st-buy:active{transform:none}.st-buy b{font-weight:800;opacity:.9}.rail-stage .st-add{width:100%;font-size:14px;padding:9px 14px;margin-top:8px;background:transparent;color:var(--text);border:1.5px solid #ffffff55;border-radius:12px;display:flex;justify-content:center;gap:8px;align-items:center;cursor:pointer;transition:background .15s,border-color .15s,transform .15s}.rail-stage .st-add:hover{background:#ffffff1f;border-color:var(--primary);transform:translateY(-1px)}.st-add .ic{flex:none}.st-fav .fav-btn.inline{position:static;width:auto;height:auto;border-radius:99px;padding:6px 14px;gap:6px;font-size:13px;display:inline-flex;align-items:center;background:transparent;color:var(--text);border:1px solid #00000033}.st-fav .fav-btn.inline.on{color:#1f5cff;border-color:#1f5cff}";document.head.appendChild(st)})();
["contextmenu","dragstart","selectstart"].forEach(function(ev){document.addEventListener(ev,function(e){if(e.target.closest&&e.target.closest(".rails,.rail-stage .st-garment,.rail-stage .st-badge"))e.preventDefault()},true)});
(function(){var st=document.createElement("style");st.textContent=".rail-dim,html[data-theme=light] .rail-dim{background:radial-gradient(120% 120% at 25% 20%,color-mix(in srgb,color-mix(in srgb,var(--primary) 40%,var(--bg)) 94%,transparent) 0%,color-mix(in srgb,var(--bg) 96%,transparent) 60%,color-mix(in srgb,#000 30%,var(--bg)) 100%)}.st-garment::before{background:radial-gradient(ellipse at center,color-mix(in srgb,var(--accent) 55%,transparent),color-mix(in srgb,var(--primary) 35%,transparent) 52%,transparent 72%)}.st-spin{background:color-mix(in srgb,var(--card) 92%,transparent)}.rails,.rails *,.rail-stage .st-garment,.rail-stage .st-garment *,.rail-stage .st-badge{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}.rails img,.rail-stage .st-garment img{-webkit-user-drag:none;user-drag:none;pointer-events:none}.rails{-webkit-touch-callout:none}.hang{--face:0deg}@media(hover:hover) and (pointer:fine){.hang:hover,.hang:focus-visible{transform:translateY(-8px) scale(1.16) rotateX(var(--tx,0deg)) rotateY(var(--ty,0deg));z-index:6;transition:transform .5s cubic-bezier(.25,1.5,.45,1)}.hang:hover .gm,.hang:focus-visible .gm{filter:brightness(1.12) saturate(1.1)}}";document.head.appendChild(st)})();
 $("ht").textContent=S.heroTitle;$("hs").textContent=S.heroSub;
 if(S.heroImage){var h=$("hero");h.style.backgroundImage="url("+S.heroImage+")";h.classList.add("img")}
 $("perks").innerHTML=[[t("perkCod"),S.codNote&&S.codNote!="متاح"?S.codNote:t("available")],[t("perkShip"),AR||S.shippingNote!="الشحن لكل المحافظات، والتفاصيل واتساب"?S.shippingNote:"All governorates, details on WhatsApp"],[t("perkOrder"),t("perkOrderVal")]].map(function(p){return '<div class="perk"><b>'+esc(p[0])+'</b><span>'+esc(p[1])+'</span></div>'}).join("");
 var cats=[t("all")].concat(X.cats()),cur=t("all"),qs="",sortBy="";try{var pc=new URLSearchParams(location.search).get("cat");if(pc&&cats.indexOf(pc)>=0)cur=pc}catch(e){}
 var tools=document.createElement("div");tools.className="shop-tools";tools.innerHTML='<input id="q" type="search" placeholder="'+t('searchPh')+'" aria-label="'+t('searchAria')+'"><select id="sortBy" aria-label="'+t('sortAria')+'"><option value="">'+t('sortDefault')+'</option><option value="lo">'+t('sortLo')+'</option><option value="hi">'+t('sortHi')+'</option><option value="sale">'+t('sortSale')+'</option></select>';
 $("chips").parentNode.insertBefore(tools,$("chips"));
 $("q").oninput=function(){qs=this.value.trim().toLowerCase();render()};$("sortBy").onchange=function(){sortBy=this.value;render()};
 function chips(){$("chips").innerHTML=cats.map(function(c){return '<button class="chip'+(c==cur?' on':'')+'" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join("")}
 /* cut the product out of its photo background (flood fill from the photo edges) */
 var cutCache={};
 function cutout(src,cb){if(cutCache[src]!==undefined){cb(cutCache[src]);return}
  var im=new Image();
  im.onload=function(){try{
   var w=im.width,h=im.height,cv=document.createElement("canvas");cv.width=w;cv.height=h;
   var x=cv.getContext("2d");x.drawImage(im,0,0);
   var d=x.getImageData(0,0,w,h),px=d.data,N=w*h;
   var r0=0,g0=0,b0=0,n0=0;
   [[3,3],[w-4,3],[3,h-4],[w-4,h-4]].forEach(function(c){for(var dy=0;dy<3;dy++)for(var dx=0;dx<3;dx++){var i=((c[1]+dy)*w+c[0]+dx)*4;r0+=px[i];g0+=px[i+1];b0+=px[i+2];n0++}});
   r0/=n0;g0/=n0;b0/=n0;
   var T=62*62,bg=new Uint8Array(N),st=[];
   function match(i){var o=i*4,dr=px[o]-r0,dg=px[o+1]-g0,db=px[o+2]-b0;return dr*dr+dg*dg+db*db<T}
   function push(i){if(!bg[i]&&match(i)){bg[i]=1;st.push(i)}}
   for(var ix=0;ix<w;ix++){push(ix);push((h-1)*w+ix)}
   for(var iy=0;iy<h;iy++){push(iy*w);push(iy*w+w-1)}
   while(st.length){var i=st.pop(),ixx=i%w;
    if(ixx>0)push(i-1);if(ixx<w-1)push(i+1);if(i>=w)push(i-w);if(i<N-w)push(i+w)}
   var edge=new Uint8Array(N);
   for(var i2=0;i2<N;i2++){if(!bg[i2]){var ix2=i2%w;
    if((ix2>0&&bg[i2-1])||(ix2<w-1&&bg[i2+1])||(i2>=w&&bg[i2-w])||(i2<N-w&&bg[i2+w]))edge[i2]=1}}
   for(var i3=0;i3<N;i3++){if(bg[i3])px[i3*4+3]=0;else if(edge[i3])px[i3*4+3]=150}
   x.putImageData(d,0,0);
   var out=cv.toDataURL("image/png");cutCache[src]=out;cb(out);
  }catch(e){cutCache[src]=src;cb(src)}};
  im.onerror=function(){cutCache[src]=src;cb(src)};
  im.src=src}

 /* wardrobe rail: pieces hang on a rod; first tap lifts one forward with a detail card */
 function railCard(p){var f=X.final(p),img=p.images&&p.images[0]||X.ph();
  return '<div class="hang" role="button" tabindex="0" aria-label="'+esc(p.name)+'" data-pid="'+esc(p.id)+'">'
   +'<span class="hglow"></span><span class="peg"></span><span class="hgr"><span class="hk"></span><span class="hbar"></span></span>'
   +'<span class="gm"><span class="gmf"><img class="gf" loading="lazy" src="'+esc(img)+'" alt="'+esc(p.name)+'"><img class="gb" alt="" style="display:none"></span>'+(p.soldOut?'<span class="badge so">'+t('soldOut')+'</span>':'')+'</span>'
   +'<span class="ptag"><span class="pstr"></span><span class="tg"><b>'+f.price+' '+t('cur')+'</b>'+(f.d?'<i>'+offer(f.d)+'</i><s>'+p.price+' '+t('cur')+'</s>':'')+'</span></span>'
   +'<span class="hname">'+esc(p.name)+'</span>'+(p.caption?'<span class="hcap">'+esc(p.caption)+'</span>':'')+X.low(p)+(p.capImg?'<span class="hcapimg"><img loading="lazy" src="'+esc(p.capImg)+'" alt="'+esc(p.capName||"Cap")+'">'+(p.capPrice?'<b>'+esc(p.capPrice)+' '+t('cur')+'</b>':'')+'</span>':'')+'</div>'}
 var fine=window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches;
 function liftId(g){var l=g.querySelector(".hang.lift");return l?l.dataset.pid:null}
 function unlift(g){g.classList.remove("lifted");var l=g.querySelector(".hang.lift");if(l)l.classList.remove("lift")}
 function fillStage(g,p,idx){var st=g.querySelector(".rail-stage"),f=X.final(p);
  st.dataset.cidx=idx;
  var ang=(p.angles&&p.angles.length>1)?p.angles:null;
  st._ang=ang;st._ai=0;
  var spin=st.querySelector(".st-spin");
  if(spin){spin.style.display=ang?"":"none";if(ang)spin.textContent=t("spinHint")}
  if(ang){st.querySelector(".st-fb").style.display="none";cutout(ang[0],function(u){st.querySelector(".gf").src=u});st.querySelector(".gb").style.display="none"}
  var c=idx>=0&&p.colors?p.colors[idx]:null;
  var front=c&&c.front||(p.images&&p.images[0])||X.ph();
  var back=c&&c.back||p.back||"";
  if(!ang){cutout(front,function(u){st.querySelector(".gf").src=u});
   var gb=st.querySelector(".gb");
   if(back){cutout(back,function(u){gb.src=u});gb.style.display=""}else{gb.removeAttribute("src");gb.style.display="none"}}
  st.querySelector(".st-garment").classList.remove("flipped");
  st.querySelector(".st-badge").innerHTML=p.soldOut?'<span class="badge so">'+t('soldOut')+'</span>':f.d?'<span class="htag"><span class="htstr"></span><span class="htt"><b>'+f.price+' '+t('cur')+'</b><i>'+offer(f.d)+'</i><s>'+p.price+' '+t('cur')+'</s></span></span>':"";
  st.querySelector(".st-name").textContent=p.name;
  var cap=st.querySelector(".st-cap");if(cap){cap.textContent=p.caption||"";cap.style.display=p.caption?"":"none"}
  var dsc=String(p.desc||"").split("\n")[0].trim();
  var de=st.querySelector(".st-desc");de.textContent=dsc;de.style.display=dsc?"":"none";
  st.querySelector(".st-price").innerHTML='<b>'+f.price+' '+t('cur')+'</b>'+(f.d?'<s>'+p.price+' '+t('cur')+'</s>':'');
  var fb=st.querySelector(".st-fb");fb.style.display=back?"":"none";
  fb.querySelectorAll("button").forEach(function(b){b.classList.toggle("on",b.dataset.fb=="f")});
  var cols=st.querySelector(".st-colors");
  if(p.colors&&p.colors.length){
   cols.style.display="";var html='<span class="sws">';
   p.colors.forEach(function(cl,i){html+='<button type="button" data-sw="'+i+'" class="'+(i===idx?"on":"")+'" style="background:'+esc(cl.swatch||"#000000")+'" aria-label="'+esc(cl.name||(t('colorN')+' '+(i+1)))+'"></button>'});
   html+='</span><span class="sw-name">'+esc(idx<0?t('baseColor'):(p.colors[idx].name||""))+"</span>";
   cols.innerHTML=html;
  }else{cols.style.display="none";cols.innerHTML=""}
  var szs=st.querySelector(".st-sizes");
  if(p.sizes&&p.sizes.length){szs.style.display="";szs.innerHTML='<span class="sz-label">'+t('size')+':</span>'+p.sizes.map(function(z){return '<button type="button" class="sz" data-sz="'+esc(z)+'">'+esc(z)+'</button>'}).join("")+'<small class="sz-hint">'+t('pickSizeFirst')+'</small>'}
  else{szs.style.display="none";szs.innerHTML=""}
  var add=st.querySelector(".st-add");
  if(p.soldOut){add.style.display="none";st.querySelector(".st-buy").style.display="none";st.querySelector(".st-so").style.display=""}
  else{add.style.display="";st.querySelector(".st-so").style.display="none";add.disabled=false;add.innerHTML=CART_I+'<span>'+t('addToCart')+'</span>';var sf=st.querySelector(".st-fav");if(sf)sf.innerHTML=X.favBtn(p.id,true);var by=st.querySelector(".st-buy");by.style.display="";by.innerHTML=bt()+' · <b>'+f.price+' '+t('cur')+'</b>';r18sync(st,p)}
}
 function lift(g,h){unlift(g);g.classList.add("lifted");h.classList.add("lift");
  var p=X.byId(h.dataset.pid);if(!p)return;
  fillStage(g,p,-1);
  try{h.scrollIntoView({behavior:"smooth",block:"center",inline:"center"})}catch(e){}}
 function stageEl(){return '<div class="rail-dim"></div><div class="rail-stage">'
  +'<div class="st-garment"><span class="st-rod"></span><span class="peg"></span><span class="hgr"><span class="hk"></span><span class="hbar"></span></span>'
  +'<span class="gm"><span class="gmf"><img class="gf" alt=""><img class="gb" alt="" style="display:none"></span><span class="st-badge"></span></span><span class="st-spin" style="display:none"></span></div>'
  +'<div class="st-card"><h3 class="st-name"></h3><p class="st-cap"></p><p class="st-desc"></p><div class="st-price"></div><div class="st-fav"></div>'
  +'<div class="st-fb"><button type="button" data-fb="f" class="on">'+t('front')+'</button><button type="button" data-fb="b">'+t('back')+'</button></div>'
  +'<div class="st-colors"></div><div class="st-sizes" data-hint="'+t('pickSizeBefore')+'"></div>'
  +'<button type="button" class="st-buy"></button><button type="button" class="btn st-add"></button><div class="st-so cat" style="display:none">'+t('stageSoldOut')+'</div>'
  +'<button type="button" class="st-x" data-hangback aria-label="'+t('hangBack')+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></div>'}
 function tilt(g){var st=g.querySelector(".rail-stage");
  if(!st._spin){st._spin=1;var down=false,sx=0,si=0;
   st.addEventListener("pointerdown",function(e){var gar=e.target.closest(".st-garment");if(!gar||!st._ang)return;down=true;sx=e.clientX;si=st._ai;gar.classList.add("spin")});
   st.addEventListener("pointermove",function(e){if(!down||!st._ang)return;var n=st._ang.length;
    var step=Math.round((sx-e.clientX)/46);var i=((si+step)%n+n)%n;
    if(i!==st._ai){st._ai=i;var gf=st.querySelector(".gf");cutout(st._ang[i],function(u){gf.src=u})}});
   ["pointerup","pointercancel","pointerleave"].forEach(function(ev){st.addEventListener(ev,function(){down=false;var gar=st.querySelector(".st-garment");if(gar)gar.classList.remove("spin")})})}

  g.addEventListener("click",function(e){
   if(e.target.closest(".rail-dim")||e.target.closest("[data-hangback]")){unlift(g);return}
   if(!e.target.closest(".rail-stage"))return;
   var pid=liftId(g);if(!pid)return;var p=X.byId(pid);if(!p)return;
   var fb=e.target.closest("[data-fb]");if(fb){var on=fb.dataset.fb=="b";st.querySelector(".st-garment").classList.toggle("flipped",on);
    fb.parentNode.querySelectorAll("button").forEach(function(b){b.classList.toggle("on",b==fb)});return}
   var sw=e.target.closest("[data-sw]");if(sw){var i=+sw.dataset.sw;fillStage(g,p,i===+st.dataset.cidx?-1:i);return}
   var sz=e.target.closest("[data-sz]");if(sz){sz.parentNode.querySelectorAll("[data-sz]").forEach(function(b){b.classList.toggle("on",b==sz)});szs_clear(g);r18sync(st,X.byId(g.querySelector(".lift")&&g.querySelector(".lift").dataset.pid)||{sizes:[1]});return}
   var ab=e.target.closest(".st-add,.st-buy");if(ab){var sel=st.querySelector("[data-sz].on"),buy=ab.classList.contains("st-buy");
    if(p.sizes&&p.sizes.length&&!sel){var row=st.querySelector(".st-sizes");row.classList.add("req");try{row.scrollIntoView({block:"center",behavior:"smooth"})}catch(_){}setTimeout(function(){row.classList.remove("req")},1800);return}
    if(X.cart.add(p.id,sel?sel.dataset.sz:"",1)){if(buy){location.href=X.href("checkout.html")}else{var old=ab.innerHTML;ab.innerHTML=CART_I+'<span>'+t("addedShort")+'</span>';ab.disabled=true;setTimeout(function(){ab.innerHTML=old;ab.disabled=false},1800)}}
    return}
  });
  document.addEventListener("keydown",function(e){if(e.key==="Escape")unlift(g)});
  g.querySelectorAll(".hang").forEach(function(h){
  h.addEventListener("click",function(e){
   if(h.classList.contains("lift"))return;
   lift(g,h)});
  h.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();lift(g,h)}});
  h.addEventListener("pointerdown",function(){h.classList.add("fwd")});
  ["pointerup","pointercancel","pointerleave"].forEach(function(ev){h.addEventListener(ev,function(){h.classList.remove("fwd")})});
  if(!fine)return;
  h.addEventListener("pointermove",function(e){var r=h.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   h.style.setProperty("--ty",(x*9).toFixed(2)+"deg");h.style.setProperty("--tx",(-y*7).toFixed(2)+"deg")});
  h.addEventListener("pointerleave",function(){h.style.setProperty("--tx","0deg");h.style.setProperty("--ty","0deg")})})}
 function szs_clear(g){var r=g.querySelector(".st-sizes");if(r)r.classList.remove("req")}
 var isAcc=function(p){return /^\s*(إكسسوار|اكسسوار|كاب|accessor|caps?\b)/i.test(String(p.category||""))};
 function fillRail(g,L){g.className="rails";g.innerHTML='<div class="rail-in"><span class="rcap"></span>'+L.map(railCard).join("")+'<span class="rcap b"></span></div>'+stageEl();tilt(g);dragScroll(g);railCut(g)}
 function render(){var all=cur==t("all");var M=D.products.filter(function(p){return (all||p.category==cur)&&(!qs||(String(p._ar||"")+" "+String(p.name)+" "+String(p.category)+" "+String(p.desc||"")).toLowerCase().indexOf(qs)>=0)});
  var A=[];if(all){A=M.filter(isAcc);M=M.filter(function(p){return !isAcc(p)})}
  var srt=function(L){return sortBy?L.slice().sort(function(a,b){var fa=X.final(a),fb=X.final(b);return sortBy=="lo"?fa.price-fb.price:sortBy=="hi"?fb.price-fa.price:fb.d-fa.d}):L};
  M=srt(M);A=srt(A);
  var g=$("grid"),sec=document.getElementById("acc-sec"),wt=document.getElementById("wd-top");
  if(!sec){sec=document.createElement("section");sec.id="acc-sec";sec.innerHTML='<h2 class="acc-h"></h2><div class="acc-rails"></div>';g.parentNode.insertBefore(sec,g.nextSibling)}
  if(A.length){sec.style.display="";sec.querySelector(".acc-h").textContent=(t("all")=="All"?"Accessories":"إكسسوارات");var ag=sec.querySelector(".acc-rails");fillRail(ag,A)}else{sec.style.display="none"}
  if(!M.length){if(wt)wt.style.display="none";if(A.length){g.className="";g.innerHTML="";return}g.className="grid";g.innerHTML='<div class="empty" style="grid-column:1/-1">'+t('emptyCat')+'</div>';return}
  if(wt)wt.style.display="";
  fillRail(g,M);wdTop(g)}
 function wdTop(g){var pr=g.parentNode;if(!pr)return;var e=document.getElementById("wd-top");if(!e){e=document.createElement("div");e.id="wd-top";e.setAttribute("aria-hidden","true");pr.insertBefore(e,g)}var tx=((typeof S!=="undefined"&&S.wardrobeSign)||"DRAVO");e.innerHTML='<div class="wd-in"><span class="wd-sign"></span></div><div class="wd-board"></div>';e.querySelector(".wd-sign").textContent=tx}
 function railCut(g){g.querySelectorAll('.hang .gf').forEach(function(im){var s=im.getAttribute('src');if(!s||s.indexOf('data:image/svg')===0)return;
  cutout(s,function(u){if(u&&u!==s){im.src=u;var box=im.closest('.gm');if(box)box.classList.add('cut')}})})}
 /* drag the rail sideways with the mouse (touch scrolls natively); a drag must not lift a piece */
 function dragScroll(g){if(g._drag)return;g._drag=1;
  var down=false,sx=0,sl=0,moved=false;
  g.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse")return;down=true;moved=false;sx=e.clientX;sl=g.scrollLeft});
  window.addEventListener("pointermove",function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>4){moved=true;g.classList.add("drag")}
   g.scrollLeft=getComputedStyle(g).direction==="rtl"?sl+dx:sl-dx});
  window.addEventListener("pointerup",function(){down=false;setTimeout(function(){g.classList.remove("drag")},50)});
  g.addEventListener("click",function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true)}
 document.addEventListener("click",function(e){if(e.target.dataset.c){cur=e.target.dataset.c;chips();render()}});
   chips();render();
 $("abt").textContent=S.aboutTitle;$("abp").textContent=String(S.aboutText).split("\n")[0];$("abl").href=X.href("about.html");
 $("cod").textContent=S.codNote||t("available");$("pi").textContent=S.instapay;$("pv").textContent=S.vodafone;$("shipn").textContent=S.shippingNote;
 var contact=document.createElement("div");contact.className="row home-contact";
 var waLink=document.createElement("a");waLink.className="btn wa";waLink.target="_blank";waLink.rel="noopener";waLink.href=X.wa("السلام عليكم، عايز أستفسر عن منتجات "+X.NAME);waLink.textContent=t("msgUs");contact.appendChild(waLink);
 var tt=X.socialUrl("tiktok");if(tt){var ta=document.createElement("a");ta.className="btn tiktok-contact";ta.href=tt;ta.target="_blank";ta.rel="noopener noreferrer";ta.textContent=t("followTikTok");contact.appendChild(ta)}
 $("shipn").closest('.pay').appendChild(contact);
 $("cpi").onclick=function(){X.cp(S.instapay,this)};$("cpv").onclick=function(){X.cp(S.vodafone,this)};
})();

/* rail-11 wardrobe (mobile) */
(function(){var st=document.createElement("style");st.textContent="@media(max-width:700px){.rails{background:linear-gradient(90deg,#6b4023,#8a5a32 40%,#6b4023);padding:0 10px;border-radius:4px;box-shadow:0 14px 30px #00000040;margin:6px 0;position:relative}.rail-in{display:grid!important;grid-template-columns:1fr;gap:0!important;padding:0!important;background:linear-gradient(#f6eddc,#eadfca);box-shadow:inset 8px 0 12px #5a3a1c44,inset -8px 0 12px #5a3a1c44;overflow:hidden;align-items:stretch}.rail-in .hang{width:100%!important;margin:0!important;padding:22px 96px 38px 80px!important;transform:none;box-sizing:border-box}.rail-in .hang::before{inset-inline:0!important;top:8px!important;height:9px;border-radius:0;background:linear-gradient(180deg,#b9bed2,#6b7089 55%,#3d4157);box-shadow:0 3px 5px #0006,inset 0 1px 0 #fff8}.rail-in .hang::after{content:\"\";display:block!important;position:absolute;bottom:0;left:0;right:0;top:auto;width:auto;height:18px;border-radius:0;filter:none;opacity:1;transform:none;inset-inline:0;background:linear-gradient(#c28a52,#9a6a3a 40%,#6a4222 85%,#4a2c14);box-shadow:0 6px 10px #0000004d,inset 0 1px 0 #fff5}.rail-in .hang .ptag{inset-inline-end:6px!important;top:30px;zoom:.72}}";document.head.appendChild(st)})();

/* rail-13 warm glow + cap */
(function(){var st=document.createElement("style");st.textContent=".hglow{position:absolute;left:50%;top:22%;width:150%;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle,#9db9fff0 0,#c3d4ffaa 34%,#dce6ff33 52%,transparent 68%);pointer-events:none;z-index:0;filter:blur(6px)}.hang.has-cap,.hang:has(.hcapimg){margin-inline-end:0}.hcapimg{position:absolute;inset-inline-end:-30px;bottom:34px;width:68px;display:flex;flex-direction:column;align-items:center;gap:3px;z-index:3;pointer-events:none}.hcapimg img{width:100%;height:auto;display:block;filter:drop-shadow(0 6px 6px #00000066)}.hcapimg b{font-size:11px;font-weight:800;color:#141414;background:#fff;border-radius:999px;padding:2px 8px;box-shadow:0 2px 6px #00000033;white-space:nowrap}@media(min-width:701px){.rails .hang{margin-inline-end:26px}.rails .hang:has(.hcapimg){margin-inline-end:58px}}@media(max-width:700px){.rails{background:linear-gradient(90deg,#6b4023,#8a5a32 40%,#6b4023)}.rail-in{background:#d9e2f2}.rail-in .hang{background:linear-gradient(180deg,#ffcf8fcc 0,#ffe3b866 14%,#ffe3b81a 34%,transparent 52%)}.rail-in .hang::before{box-shadow:0 8px 18px #6f9bff99,0 3px 5px #0006,inset 0 1px 0 #fff8}.rail-in .hang .hglow{width:115%;top:14%}.rail-in .hcapimg{inset-inline-end:10px;bottom:26px;width:62px}}";document.head.appendChild(st)})();

/* rail-13 top shelf sign */
(function(){var st=document.createElement("style");st.textContent="#wd-top{position:relative;margin:6px auto 0;max-width:420px}#wd-top .wd-in{display:flex;justify-content:center;align-items:flex-end;height:74px;padding:0 10px;background:radial-gradient(60% 90% at 50% 100%,#b7ccffcc,#d9e2f2 70%)}#wd-top .wd-sign{font-weight:900;font-style:italic;letter-spacing:.04em;font-size:22px;line-height:1;color:#fff;background:#141414;border:2px solid #3b3b3b;border-radius:6px;padding:11px 26px;margin-bottom:-1px;box-shadow:0 0 22px #6f9bff88,0 6px 10px #0006;max-width:80%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;unicode-bidi:plaintext}#wd-top .wd-board{height:18px;background:linear-gradient(#c28a52,#9a6a3a 40%,#6a4222 85%,#4a2c14);box-shadow:0 6px 10px #0000004d,inset 0 1px 0 #fff5}@media(min-width:701px){#wd-top{max-width:none;margin:10px 0 0}#wd-top .wd-in{background:radial-gradient(40% 120% at 50% 100%,#b7ccffcc,transparent 75%);height:86px}#wd-top .wd-board{height:14px;border-radius:3px}}@media(max-width:700px){#wd-top{max-width:none;margin:6px 0 0;padding:0 10px;background:linear-gradient(90deg,#6b4023,#8a5a32 40%,#6b4023);border-radius:4px 4px 0 0}#wd-top .wd-in{box-shadow:inset 8px 0 12px #5a3a1c44,inset -8px 0 12px #5a3a1c44}#wd-top+.rails{margin-top:0!important}}";document.head.appendChild(st)})();

/* rail-14 cap shadow */
(function(){var st=document.createElement("style");st.textContent=".hcapimg{isolation:isolate}.hcapimg img{filter:drop-shadow(0 5px 5px #0000005c) drop-shadow(0 1px 1px #00000040)}.hcapimg::before{content:\"\";position:absolute;left:50%;bottom:20px;width:82%;height:12px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at center,#0000006e,transparent 70%);filter:blur(3px);z-index:-1}";document.head.appendChild(st)})();

/* rail-14 separate accessories section */
(function(){var st=document.createElement("style");st.textContent=".acc-h{margin:34px 0 12px;font-size:22px;font-weight:900;text-align:center;letter-spacing:.02em}#acc-sec{margin-top:10px;padding-top:6px;border-top:2px dashed #00000022}";document.head.appendChild(st)})();

/* rail-15 compact sign, bigger pieces, restored hover/press */
(function(){var st=document.createElement("style");st.textContent="@media(max-width:700px){.rail-in{overflow-x:clip;overflow-y:visible}.rail-in .hang{padding:30px 46px 40px!important}.rail-in .hang.fwd,.rail-in .hang:hover,.rail-in .hang:focus-visible{transform:none!important;translate:none!important;z-index:6}.rail-in .hang .gm{transition:transform .5s cubic-bezier(.3,1.45,.45,1),filter .4s,box-shadow .4s}.rail-in .hang.fwd .gm,.rail-in .hang:hover .gm{transform:translateY(-8px) scale(1.1) rotateY(0deg)!important;box-shadow:0 20px 34px #00000070,0 0 46px #6f9bffb0!important}.rail-in .hang.fwd .gm.cut,.rail-in .hang:hover .gm.cut{box-shadow:none!important;filter:drop-shadow(0 14px 16px #000000a0) drop-shadow(0 0 22px #6f9bffe0)}.rail-in .hang.fwd .hglow,.rail-in .hang:hover .hglow{filter:blur(4px) brightness(1.15)}.rail-in .hcapimg{width:54px;inset-inline-end:6px}#wd-top .wd-in{height:42px;box-shadow:inset 8px 0 12px #5a3a1c44,inset -8px 0 12px #5a3a1c44}#wd-top .wd-sign{font-size:15px;padding:6px 20px;border-width:1px;margin-bottom:6px}#wd-top .wd-board{height:10px}.rails .rail-in{margin-top:0}}@media(min-width:701px){#wd-top .wd-in{height:56px}#wd-top .wd-sign{font-size:17px;padding:7px 22px;margin-bottom:6px}#wd-top .wd-board{height:10px}}";document.head.appendChild(st)})();

/* rail-16 price tag never covers the piece */
(function(){var st=document.createElement("style");st.textContent="@media(min-width:701px){.rails .hang .ptag{top:-4px;inset-inline-end:-16px;zoom:.6;z-index:7}}@media(max-width:700px){.rail-in .hang .ptag{top:24px;zoom:.62;z-index:7}}";document.head.appendChild(st)})();

/* rail-17 admin sizes */
(function(){var X=window.DRAVO;if(!X||!X.S)return;var cl=function(v,a,b){v=+v||100;return Math.min(b,Math.max(a,v))/100};var ts=cl(X.S.tagScale,50,160),ps=cl(X.S.pieceScale,70,130),cs=cl(X.S.capScale,50,200);if(ts===1&&ps===1&&cs===1)return;
var pad=Math.max(8,Math.round(46-(ps*100-100)*.9)),hw=Math.round(152*ps);
var c="@media(min-width:701px){.rails .hang{flex:0 0 "+hw+"px;width:"+hw+"px}.rails .hang .ptag{zoom:"+(.6*ts).toFixed(3)+"}.rails .hcapimg{width:"+Math.round(68*cs)+"px}}@media(max-width:700px){.rail-in .hang{padding-left:"+pad+"px!important;padding-right:"+pad+"px!important}.rail-in .hang .ptag{zoom:"+(.62*ts).toFixed(3)+"}.rail-in .hcapimg{width:"+Math.round(54*cs)+"px!important}}";
var st=document.createElement("style");st.textContent=c;document.head.appendChild(st)})();

/* rail-18: dim buy/add until size picked; sizes never hidden */
function r18sync(st,p){var need=p&&p.sizes&&p.sizes.length&&!st.querySelector("[data-sz].on");st.querySelectorAll(".st-buy,.st-add").forEach(function(b){b.classList.toggle("nosz",!!need);b.setAttribute("aria-disabled",need?"true":"false")});var h=st.querySelector(".sz-hint");}
(function(){var s=document.createElement("style");s.textContent=".st-card>*{flex-shrink:0}.st-card{max-height:88vh;max-height:88dvh;-webkit-overflow-scrolling:touch}.st-sizes .sz{padding:7px 14px;font-size:15px;min-width:42px;min-height:38px}.st-sizes .sz-label{font-weight:700}.st-buy.nosz,.rail-stage .st-add.nosz{opacity:.42;filter:grayscale(.6);box-shadow:none;transform:none}.st-buy.nosz:hover,.rail-stage .st-add.nosz:hover{transform:none;box-shadow:none;filter:grayscale(.6);background:inherit}.st-buy,.rail-stage .st-add{transition:opacity .25s,filter .25s,box-shadow .25s,transform .15s}.st-sizes.req{outline:2px solid #1f5cff;outline-offset:4px;border-radius:10px}";document.head.appendChild(s)})();
