(function(){var X=DRAVO,S=X.S,D=X.D,$=X.$,esc=X.esc;
 var id=new URLSearchParams(location.search).get("id"),p=X.byId(id),size=null;
 if(!p){$("pg").innerHTML='<div class="empty">المنتج مش موجود. <a class="btn" href="'+X.href("index.html")+'#shop">كل المنتجات</a></div>';document.title="DRAVO";return}
 document.title=p.name+" | "+X.NAME;
 var recent=[];try{recent=JSON.parse(localStorage.getItem("dravo_recent_v1")||"[]");if(!Array.isArray(recent))recent=[]}catch(e){}
 var seen=recent.filter(function(i){return i!=p.id}).map(X.byId).filter(Boolean).slice(0,4);
 try{localStorage.setItem("dravo_recent_v1",JSON.stringify([p.id].concat(recent.filter(function(i){return i!=p.id})).slice(0,8)))}catch(e){}
 var f=X.final(p),imgs=p.images&&p.images.length?p.images:[X.ph()];
 var rel=D.products.filter(function(x){return x.id!=p.id&&x.category==p.category}).slice(0,4);
 if(rel.length<2)rel=D.products.filter(function(x){return x.id!=p.id}).slice(0,4);
 $("pg").innerHTML='<p class="crumb"><a href="'+X.href("index.html")+'">الرئيسية</a> / <a href="'+X.href("index.html")+'#shop">المنتجات</a> / '+esc(p.name)+'</p>'+
 '<div class="pd"><div class="gal"><div class="pic big"><img id="mainimg" src="'+esc(imgs[0])+'" alt="'+esc(p.name)+'">'+(p.soldOut?'<span class="badge so">خلص</span>':f.d?'<span class="badge">-'+f.d+'%</span>':'')+'</div>'+(imgs.length>1?'<div class="thumbs2">'+imgs.map(function(s,i){return '<img data-i="'+i+'" src="'+esc(s)+'" alt="">'}).join("")+'</div>':'')+'</div>'+
 '<div class="pinfo"><span class="cat">'+esc(p.category)+'</span><h1>'+esc(p.name)+'</h1>'+X.favBtn(p.id,true)+'<div class="price big"><b>'+f.price+' ج</b>'+(f.d?'<s>'+p.price+' ج</s>':'')+'</div><p class="prose">'+esc(p.desc)+'</p>'+
 ((p.sizes&&p.sizes.length)?'<div class="cat">المقاس</div><div class="sizes" id="sizes">'+p.sizes.map(function(s){return '<button class="sz" data-s="'+esc(s)+'">'+esc(s)+'</button>'}).join("")+'</div><p class="hint" id="hint"></p>':'')+
 (p.soldOut?'<span class="btn ghost">غير متاح حاليًا</span>':'<div class="btns col"><button class="btn cart-add" data-cart-add="'+esc(p.id)+'">أضف للسلة</button><button class="btn wa" data-buy="'+esc(p.id)+'">اطلب الآن</button><button class="btn" data-pay="'+esc(p.id)+'">إتمام الشراء</button></div>')+
 '<div class="pay small"><div class="row"><span>الدفع عند الاستلام</span><span>'+esc(S.codNote||"متاح")+'</span></div><div class="row"><span>'+esc(S.shippingNote)+'</span></div></div></div></div>'+
 (rel.length?'<h2 class="sec">منتجات تانية</h2><div class="grid">'+rel.map(X.card).join("")+'</div>':'')+
 (seen.length?'<h2 class="sec">شفتها قريب</h2><div class="grid">'+seen.map(X.card).join("")+'</div>':'');
 function need(){var h=$("hint");if(h){h.textContent="اختار المقاس الأول";h.scrollIntoView({block:"center"})}}
 window.DRAVO_SIZE=function(silent){if(!(p.sizes&&p.sizes.length))return null;if(size)return size;if(silent)return null;need();return false};
 document.addEventListener("click",function(e){var t=e.target;
  if(t.dataset.s){size=t.dataset.s;document.querySelectorAll(".sz").forEach(function(b){b.classList.toggle("on",b.dataset.s==size)});$("hint").textContent=""}
  if(t.dataset.i){$("mainimg").src=t.src}
  var w=t.closest&&t.closest("[data-w]");if(w&&p.sizes&&p.sizes.length&&!size&&$("sizes")){e.preventDefault();need()}
 },true);
})();
