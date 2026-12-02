(function(){var X=DRAVO,S=X.S,D=X.D,$=X.$,esc=X.esc;
 var id=new URLSearchParams(location.search).get("id"),p=X.byId(id),size=null;
 if(!p){$("pg").innerHTML='<div class="empty">المنتج مش موجود. <a class="btn" href="'+X.href("index.html")+'#shop">كل المنتجات</a></div>';document.title="DRAVO";return}
 document.title=p.name+" | "+X.NAME;
 var recent=[];try{recent=JSON.parse(localStorage.getItem("dravo_recent_v1")||"[]");if(!Array.isArray(recent))recent=[]}catch(e){}
 var seen=recent.filter(function(i){return i!=p.id}).map(X.byId).filter(Boolean).slice(0,4);
 try{localStorage.setItem("dravo_recent_v1",JSON.stringify([p.id].concat(recent.filter(function(i){return i!=p.id})).slice(0,8)))}catch(e){}
 var f=X.final(p),imgs=p.images&&p.images.length?p.images:[X.ph()];
 var rel=D.products.filter(function(x){return x.id!=p.id}).sort(function(a,b){var sa=a.category==p.category?0:1,sb=b.category==p.category?0:1;return sa-sb||Math.abs(a.price-p.price)-Math.abs(b.price-p.price)}).slice(0,4);
 var isPants=/بنط|بنطل|بناطيل|جينز|شورت/.test(p.category+" "+p.name);
 var guide=isPants?{h:["المقاس","الخصر (سم)","الطول (سم)"],r:[["28","72","98"],["30","77","100"],["32","82","102"],["34","87","104"],["36","92","106"]]}:{h:["المقاس","الصدر (سم)","الطول (سم)"],r:[["S","98","68"],["M","104","70"],["L","110","72"],["XL","116","74"],["XXL","122","76"]]};
 var pageUrl=location.origin+location.pathname+"?id="+encodeURIComponent(p.id);
 $("pg").innerHTML='<p class="crumb"><a href="'+X.href("index.html")+'">الرئيسية</a> / <a href="'+X.href("index.html")+'#shop">المنتجات</a> / '+esc(p.name)+'</p>'+
 '<div class="pd"><div class="gal"><div class="pic big"><img id="mainimg" src="'+esc(imgs[0])+'" alt="'+esc(p.name)+'">'+(p.soldOut?'<span class="badge so">خلص</span>':f.d?'<span class="badge">-'+f.d+'%</span>':'')+'</div>'+(imgs.length>1?'<div class="thumbs2">'+imgs.map(function(s,i){return '<img data-i="'+i+'" src="'+esc(s)+'" alt="">'}).join("")+'</div>':'')+'</div>'+
 '<div class="pinfo"><span class="cat">'+esc(p.category)+'</span><h1>'+esc(p.name)+'</h1>'+X.favBtn(p.id,true)+'<div class="price big"><b>'+f.price+' ج</b>'+(f.d?'<s>'+p.price+' ج</s>':'')+'</div><p class="prose">'+esc(p.desc)+'</p>'+
 ((p.sizes&&p.sizes.length)?'<div class="cat">المقاس</div><div class="sizes" id="sizes">'+p.sizes.map(function(s){return '<button class="sz" data-s="'+esc(s)+'">'+esc(s)+'</button>'}).join("")+'</div><p class="hint" id="hint"></p>':'')+
 (p.soldOut?'<span class="btn ghost">غير متاح حاليًا</span>':'<div class="btns col"><button class="btn cart-add" data-cart-add="'+esc(p.id)+'">أضف للسلة</button><button class="btn wa" data-buy="'+esc(p.id)+'">اطلب الآن</button><button class="btn" data-pay="'+esc(p.id)+'">إتمام الشراء</button></div>')+
 '<div class="p-actions"><button type="button" class="btn ghost sm" id="sgBtn">جدول المقاسات</button><a class="btn ghost sm" id="askWa" target="_blank" rel="noopener">اسأل عن المنتج</a><button type="button" class="btn sm" id="shareImg">شارك بالصورة</button><a class="btn ghost sm" id="shareWa" target="_blank" rel="noopener">شارك على واتساب</a></div><div class="pay small"><div class="row"><span>الدفع عند الاستلام</span><span>'+esc(S.codNote||"متاح")+'</span></div><div class="row"><span>'+esc(S.shippingNote)+'</span></div></div></div></div>'+
 (rel.length?'<h2 class="sec">منتجات شبيهة</h2><div class="grid">'+rel.map(X.card).join("")+'</div>':'')+
 (seen.length?'<h2 class="sec">شفتها قريب</h2><div class="grid">'+seen.map(X.card).join("")+'</div>':'');
 var sg=$("sgBtn"),imgFile=null;
 (function(){var src=imgs[0];if(!/^data:image\//.test(src)&&!/^https?:/.test(src))return;fetch(src).then(function(r){return r.blob()}).then(function(b){var ext=(b.type.split("/")[1]||"jpg").replace("jpeg","jpg");imgFile=new File([b],"DRAVO-"+p.id+"."+ext,{type:b.type||"image/jpeg"})}).catch(function(){})})();
 $("shareImg").onclick=function(){var txt=p.name+" - "+X.final(p).price+" ج\n"+pageUrl,btn=this;
  function fallback(){window.open("https://wa.me/?text="+encodeURIComponent(txt),"_blank","noopener")}
  try{if(navigator.share&&imgFile&&navigator.canShare&&navigator.canShare({files:[imgFile]})){navigator.share({files:[imgFile],title:p.name,text:txt}).catch(function(e){if(e&&e.name!=="AbortError")fallback()});return}}catch(e){}
  fallback()};
 $("shareWa").onclick=function(){this.href="https://wa.me/?text="+encodeURIComponent(p.name+" - "+X.final(p).price+" ج\n"+pageUrl)};
 $("askWa").onclick=function(){var s=window.DRAVO_SIZE(true);this.href=X.wa("السلام عليكم، عندي سؤال عن: "+p.name+(s?" - مقاس "+s:"")+"\n"+pageUrl)};
 sg.onclick=function(){var o=document.getElementById("sgModal");if(o)o.remove();var m=document.createElement("div");m.className="modal";m.id="sgModal";m.innerHTML='<div class="mbox sg-box"><h3>جدول المقاسات</h3><table class="sg"><thead><tr>'+guide.h.map(function(h){return "<th>"+h+"</th>"}).join("")+'</tr></thead><tbody>'+guide.r.map(function(r){return "<tr>"+r.map(function(c){return "<td>"+c+"</td>"}).join("")+"</tr>"}).join("")+'</tbody></table><p class="field-hint">القياسات تقريبية. لو مش متأكد من مقاسك كلمنا على واتساب.</p><button class="btn ghost sm" id="sgClose">إغلاق</button></div>';document.body.appendChild(m);m.onclick=function(e){if(e.target===m||e.target.id==="sgClose")m.remove()}};
 function need(){var h=$("hint");if(h){h.textContent="اختار المقاس الأول";h.scrollIntoView({block:"center"})}}
 window.DRAVO_SIZE=function(silent){if(!(p.sizes&&p.sizes.length))return null;if(size)return size;if(silent)return null;need();return false};
 document.addEventListener("click",function(e){var t=e.target;
  if(t.dataset.s){size=t.dataset.s;document.querySelectorAll(".sz").forEach(function(b){b.classList.toggle("on",b.dataset.s==size)});$("hint").textContent=""}
  if(t.dataset.i){$("mainimg").src=t.src}
  var w=t.closest&&t.closest("[data-w]");if(w&&p.sizes&&p.sizes.length&&!size&&$("sizes")){e.preventDefault();need()}
 },true);
})();
