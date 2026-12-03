(function(){var X=DRAVO,S=X.S,D=X.D,$=X.$,esc=X.esc,t=X.t;
 var id=new URLSearchParams(location.search).get("id"),p=X.byId(id),size=null;
 if(!p){$("pg").innerHTML='<div class="empty">'+t('notFound')+' <a class="btn" href="'+X.href("index.html")+'#shop">'+t('allProducts')+'</a></div>';document.title="DRAVO";return}
 document.title=p.name+" | "+X.NAME;
 var recent=[];try{recent=JSON.parse(localStorage.getItem("dravo_recent_v1")||"[]");if(!Array.isArray(recent))recent=[]}catch(e){}
 var seen=recent.filter(function(i){return i!=p.id}).map(X.byId).filter(Boolean).slice(0,4);
 try{localStorage.setItem("dravo_recent_v1",JSON.stringify([p.id].concat(recent.filter(function(i){return i!=p.id})).slice(0,8)))}catch(e){}
 var f=X.final(p),imgs=p.images&&p.images.length?p.images:[X.ph()];
 var rel=D.products.filter(function(x){return x.id!=p.id}).sort(function(a,b){var sa=a.category==p.category?0:1,sb=b.category==p.category?0:1;return sa-sb||Math.abs(a.price-p.price)-Math.abs(b.price-p.price)}).slice(0,4);
 var isPants=/بنط|بنطل|بناطيل|جينز|شورت/.test(p.category+" "+p.name);
 var guide=isPants?{h:[t("thSize"),t("thWaist"),t("thLength")],r:[["28","72","98"],["30","77","100"],["32","82","102"],["34","87","104"],["36","92","106"]]}:{h:[t("thSize"),t("thChest"),t("thLength")],r:[["S","98","68"],["M","104","70"],["L","110","72"],["XL","116","74"],["XXL","122","76"]]};
 var pageUrl=location.origin+location.pathname+"?id="+encodeURIComponent(p.id);
 $("pg").innerHTML='<p class="crumb"><a href="'+X.href("index.html")+'">'+t('navHome')+'</a> / <a href="'+X.href("index.html")+'#shop">'+t('navShop')+'</a> / '+esc(p.name)+'</p>'+
 '<div class="pd"><div class="gal"><div class="pic big"><img id="mainimg" src="'+esc(imgs[0])+'" alt="'+esc(p.name)+'">'+(p.soldOut?'<span class="badge so">'+t('soldOut')+'</span>':f.d?'<span class="badge">-'+f.d+'%</span>':'')+'</div>'+(imgs.length>1?'<div class="thumbs2">'+imgs.map(function(s,i){return '<img data-i="'+i+'" src="'+esc(s)+'" alt="">'}).join("")+'</div>':'')+'</div>'+
 '<div class="pinfo"><span class="cat">'+esc(p.category)+'</span><h1>'+esc(p.name)+'</h1>'+X.favBtn(p.id,true)+'<div class="price big"><b>'+f.price+' '+t('cur')+'</b>'+(f.d?'<s>'+p.price+' '+t('cur')+'</s>':'')+'</div>'+X.low(p)+'<p class="prose">'+esc(p.desc)+'</p>'+
 ((p.sizes&&p.sizes.length)?'<div class="cat">'+t('size')+'</div><div class="sizes" id="sizes">'+p.sizes.map(function(s){return '<button class="sz" data-s="'+esc(s)+'">'+esc(s)+'</button>'}).join("")+'</div><p class="hint" id="hint"></p>':'')+
 (p.soldOut?'<span class="btn ghost">'+t('unavailable')+'</span>':'<div class="btns col"><button class="btn cart-add" data-cart-add="'+esc(p.id)+'">'+t('addToCart')+'</button><button class="btn" data-pay="'+esc(p.id)+'">'+t('checkoutL')+'</button></div>')+
 '<div class="p-actions"><button type="button" class="btn ghost sm" id="sgBtn">'+t('sizeGuide')+'</button><a class="btn ghost sm" id="askWa" target="_blank" rel="noopener">'+t('askAbout')+'</a></div><div class="pay small"><div class="row"><span>'+t('cod')+'</span><span>'+esc(S.codNote||"متاح")+'</span></div><div class="row"><span>'+esc(S.shippingNote)+'</span></div></div></div></div>'+
 (rel.length?'<h2 class="sec">'+t('similar')+'</h2><div class="grid">'+rel.map(X.card).join("")+'</div>':'')+
 (seen.length?'<h2 class="sec">'+t('recent')+'</h2><div class="grid">'+seen.map(X.card).join("")+'</div>':'');
 var sg=$("sgBtn"),imgFile=null;
 $("askWa").onclick=function(){var s=window.DRAVO_SIZE(true);try{var iq=JSON.parse(localStorage.getItem("dravo_inquiries_v1")||"[]");if(!Array.isArray(iq))iq=[];iq=iq.filter(function(x){return x.id!=p.id});iq.unshift({id:p.id,name:p.name,size:s||"",ts:Date.now()});localStorage.setItem("dravo_inquiries_v1",JSON.stringify(iq.slice(0,30)))}catch(e){}this.href=X.wa("السلام عليكم، عندي سؤال عن: "+p.name+(s?" - مقاس "+s:"")+"\n"+pageUrl)};
 sg.onclick=function(){var o=document.getElementById("sgModal");if(o)o.remove();var m=document.createElement("div");m.className="modal";m.id="sgModal";m.innerHTML='<div class="mbox sg-box"><h3>'+t('sizeGuide')+'</h3><table class="sg"><thead><tr>'+guide.h.map(function(h){return "<th>"+h+"</th>"}).join("")+'</tr></thead><tbody>'+guide.r.map(function(r){return "<tr>"+r.map(function(c){return "<td>"+c+"</td>"}).join("")+"</tr>"}).join("")+'</tbody></table><p class="field-hint">'+t('sgNote')+'</p><button class="btn ghost sm" id="sgClose">'+t('close')+'</button></div>';document.body.appendChild(m);m.onclick=function(e){if(e.target===m||e.target.id==="sgClose")m.remove()}};
 function need(){var h=$("hint");if(h){h.textContent=t("pickSizeFirst");h.scrollIntoView({block:"center"})}}
 window.DRAVO_SIZE=function(silent){if(!(p.sizes&&p.sizes.length))return null;if(size)return size;if(silent)return null;need();return false};
 document.addEventListener("click",function(e){var t=e.target;
  if(t.dataset.s){size=t.dataset.s;document.querySelectorAll(".sz").forEach(function(b){b.classList.toggle("on",b.dataset.s==size)});$("hint").textContent=""}
  if(t.dataset.i){$("mainimg").src=t.src}
  var w=t.closest&&t.closest("[data-w]");if(w&&p.sizes&&p.sizes.length&&!size&&$("sizes")){e.preventDefault();need()}
 },true);
})();

/* rail-18 */
(function(){var s=document.createElement("style");s.textContent=".btn.nosz{opacity:.42;filter:grayscale(.6);box-shadow:none}.btn{transition:opacity .25s,filter .25s}.sizes .sz{padding:8px 14px;min-height:40px}";document.head.appendChild(s);
function sync(){var pr=window.DRAVO&&0;var has=document.getElementById("sizes");var on=document.querySelector(".sz.on");document.querySelectorAll("[data-pay],[data-cart-add]").forEach(function(b){b.classList.toggle("nosz",!!(has&&!on))})}
document.addEventListener("click",function(){setTimeout(sync,0)});setTimeout(sync,0);setTimeout(sync,400)})();
