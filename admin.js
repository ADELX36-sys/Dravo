(function(){
var $=function(i){return document.getElementById(i)};
var D; try{D=JSON.parse(localStorage.getItem("rs_draft")||"null")}catch(e){}
var fromDraft=!!D; if(!D)D=JSON.parse(JSON.stringify(window.STORE_DATA));
var S=D.settings, tab="products", dirty=false;
var DF=window.DRAVO_DEFAULTS||{};Object.keys(DF).forEach(function(k){if(S[k]==null||S[k]==="")S[k]=DF[k]});
var esc=function(s){var d=document.createElement("div");d.textContent=s==null?"":s;return d.innerHTML};
async function hash(u,t){var b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("rs:"+u.trim().toLowerCase()+":"+t));return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")}
function gh(){try{var g=JSON.parse(localStorage.getItem("rs_gh")||"null");return g&&g.repo&&g.token?g:null}catch(e){return null}}
function setMsg(t,ok){var d=$("dirty");d.classList.remove("hide");d.textContent=t;d.style.borderColor=ok===false?"#dc2626":ok?"#22c55e":"";}
var timer=null,busy=false,again=false;
function save(){localStorage.setItem("rs_draft",JSON.stringify(D));dirty=true;
  if(gh()){setMsg("جاري تجهيز النشر...");clearTimeout(timer);timer=setTimeout(publish,2000)}
  else setMsg("التعديلات محفوظة في متصفحك بس. اربط GitHub من تبويب نشر عشان تظهر للزوار تلقائيًا، أو نزّل data.js وارفعه.")}
function b64(str){var by=new TextEncoder().encode(str),s="";for(var i=0;i<by.length;i+=8000)s+=String.fromCharCode.apply(null,by.subarray(i,i+8000));return btoa(s)}
async function publish(){
  var g=gh();if(!g){setMsg("اربط GitHub الأول من تبويب نشر",false);return}
  if(busy){again=true;return}busy=true;setMsg("جاري النشر...");
  try{
    var url="https://api.github.com/repos/"+g.repo+"/contents/data.js",H={Authorization:"Bearer "+g.token,Accept:"application/vnd.github+json"},br=g.branch||"main";
    var body=b64("window.STORE_DATA = "+JSON.stringify(D,null,1)+";\n");
    for(var tries=0;tries<2;tries++){
      var r=await fetch(url+"?ref="+encodeURIComponent(br),{headers:H,cache:"no-store"}),sha;
      if(r.status==200)sha=(await r.json()).sha;else if(r.status!=404)throw new Error(r.status==401?"التوكن غلط أو منتهي":r.status==403?"التوكن ملوش صلاحية":("خطأ "+r.status));
      var pr=await fetch(url,{method:"PUT",headers:Object.assign({"Content-Type":"application/json"},H),body:JSON.stringify({message:"update store",content:body,branch:br,sha:sha})});
      if(pr.ok){dirty=false;setMsg("تم النشر. التعديلات هتظهر للزوار خلال دقايق.",true);break}
      if(pr.status==409||pr.status==422){if(tries==1)throw new Error("تعارض في الملف، جرب تاني");continue}
      throw new Error(pr.status==404?"الريبو أو الفرع مش موجود، راجع الاسم":pr.status==401?"التوكن غلط أو منتهي":pr.status==403?"التوكن ملوش صلاحية Contents: write":("خطأ "+pr.status));
    }
  }catch(e){setMsg("فشل النشر: "+e.message+" (التعديلات محفوظة عندك)",false)}
  busy=false;if(again){again=false;publish()}
}
if(fromDraft&&!gh())setMsg("فيه تعديلات محفوظة في متصفحك ولسه ما اتنشرتش. اربط GitHub من تبويب نشر.");
/* login */
function showLogin(){
  $("login").classList.remove("hide");$("app").classList.add("hide");
  var first=!S.passHash;
  $("ltitle").textContent=first?"أول مرة: اختار اسم مستخدم وكلمة سر":"دخول الأدمن";
  $("lsub").textContent=first?"اختار اسم مستخدم وكلمة سر قوية (8 حروف على الأقل). هتحتاجهم كل مرة.":"";
  $("pw2w").classList.toggle("hide",!first);$("lbtn").textContent=first?"حفظ ودخول":"دخول";
  $("lbtn").onclick=async function(){
    var p=$("pw").value,u=$("un").value.trim();$("lerr").textContent="";if(!u){$("lerr").textContent="اكتب اسم المستخدم";return}
    if(first){if(p.length<8){$("lerr").textContent="كلمة السر قصيرة";return}
      if(p!==$("pw2").value){$("lerr").textContent="الكلمتين مش زي بعض";return}
      S.adminUser=u;S.passHash=await hash(u,p);save();sessionStorage.setItem("rs_in","1");start()}
    else if(await hash(u,p)===S.passHash){sessionStorage.setItem("rs_in","1");start()}
    else $("lerr").textContent="اسم المستخدم أو كلمة السر غلط";
  };
  $("un").onkeydown=$("pw").onkeydown=function(e){if(e.key=="Enter")$("lbtn").click()};
}
function start(){$("login").classList.add("hide");$("app").classList.remove("hide");$("atitle").textContent=S.name+" - إدارة";tabs();draw()}
$("out").onclick=function(){sessionStorage.removeItem("rs_in");location.reload()};
var TABS=[["products","المنتجات"],["sale","الخصومات"],["look","الشكل"],["info","الدفع والتواصل"],["publish","نشر"],["pass","الحساب"]];
function tabs(){$("tabs").innerHTML=TABS.map(function(t){return '<button class="chip'+(t[0]==tab?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</button>'}).join("")}
document.addEventListener("click",function(e){var t=e.target.dataset&&e.target.dataset.t;if(t){tab=t;edit=null;tabs();draw()}});
var edit=null;
function cats(){var c=(S.categories||[]).slice();D.products.forEach(function(p){if(p.category&&c.indexOf(p.category)<0)c.push(p.category)});return c}
function draw(){var v=$("view");({products:pProducts,sale:pSale,look:pLook,info:pInfo,publish:pPublish,pass:pPass})[tab](v)}
function inp(l,k,o,type){o=o||S;return '<label>'+l+'</label><input '+(type?'type="'+type+'" ':'')+'data-k="'+k+'" value="'+esc(o[k])+'">'}
function bind(v,o,after){v.querySelectorAll("[data-k]").forEach(function(el){el.onchange=function(){var val=el.value;if(el.type=="number")val=+val;o[el.dataset.k]=val;save();if(after)after()}})}
/* products */
function pProducts(v){
  if(edit){var p=edit;
    v.innerHTML='<div class="panel"><h2>'+(p._new?"منتج جديد":"تعديل منتج")+'</h2>'+inp("اسم المنتج","name",p)+inp("القسم (مثال: تيشيرتات)","category",p)+
    '<div class="two"><div>'+inp("السعر (جنيه)","price",p,"number")+'</div><div>'+inp("خصم %","discount",p,"number")+'</div></div>'+
    inp("المقاسات (افصل بفاصلة: M,L,XL)","sizesTxt",p)+'<label>الوصف</label><textarea data-k="desc" rows="3">'+esc(p.desc)+'</textarea>'+
    '<label><input type="checkbox" id="so" style="width:auto" '+(p.soldOut?"checked":"")+'> المنتج خلص</label>'+
    '<label>الصور (ارفع من الموبايل أو الصق لينك)</label><input type="file" id="files" accept="image/*" multiple><input id="url" placeholder="لينك صورة" style="margin-top:6px">'+
    '<div class="thumbs">'+p.images.map(function(s,i){return '<div><img src="'+esc(s)+'"><button data-rm="'+i+'">x</button></div>'}).join("")+'</div>'+
    '<div style="display:flex;gap:8px;margin-top:14px"><button class="btn" id="ok">حفظ</button><button class="btn ghost" id="no">إلغاء</button></div></div>';
    v.querySelectorAll("[data-k]").forEach(function(el){el.onchange=function(){p[el.dataset.k]=el.type=="number"?+el.value:el.value}});
    $("so").onchange=function(){p.soldOut=this.checked};
    $("url").onchange=function(){if(this.value.trim()){p.images.push(this.value.trim());pProducts(v)}};
    $("files").onchange=async function(){for(var f of this.files)p.images.push(await shrink(f,900,.78));pProducts(v)};
    v.querySelectorAll("[data-rm]").forEach(function(b){b.onclick=function(){p.images.splice(+b.dataset.rm,1);pProducts(v)}});
    $("no").onclick=function(){edit=null;pProducts(v)};
    $("ok").onclick=function(){if(!p.name){alert("اكتب اسم المنتج");return}
      p.sizes=(p.sizesTxt||"").split(/[,،]/).map(function(s){return s.trim()}).filter(Boolean);delete p.sizesTxt;
      if(p._new){delete p._new;D.products.unshift(p)}else{var i=D.products.findIndex(function(x){return x.id==p.id});D.products[i]=p}
      save();edit=null;pProducts(v)};
    return}
  v.innerHTML='<button class="btn ghost sm" id="addc" style="margin-bottom:12px">+ قسم جديد</button>'+cats().map(function(c){var L=D.products.filter(function(p){return p.category==c});
   return '<div class="panel"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0">'+esc(c)+' ('+L.length+')</h2><button class="btn sm" data-add="'+esc(c)+'">+ إضافة</button></div>'+L.map(function(p){return '<div class="list-item">'+(p.images[0]?'<img src="'+esc(p.images[0])+'">':'<div class="ph"></div>')+'<div class="t"><b>'+esc(p.name)+'</b><div class="cat">'+p.price+' ج'+(p.discount?' | خصم '+p.discount+'%':'')+(p.soldOut?' | خلص':'')+'</div></div><button class="btn ghost sm" data-e="'+p.id+'">تعديل</button><button class="btn danger sm" data-d="'+p.id+'">حذف</button></div>'}).join("")+'</div>'}).join("");
  $("addc").onclick=function(){var n=prompt("اسم القسم الجديد");if(n&&n.trim()){S.categories=cats();S.categories.push(n.trim());save();pProducts(v)}};
  v.querySelectorAll("[data-add]").forEach(function(b){b.onclick=function(){edit={_new:1,id:"p"+Date.now(),name:"",category:b.dataset.add,price:0,discount:0,images:[],sizesTxt:"",desc:"",soldOut:false};pProducts(v)}});
  v.querySelectorAll("[data-e]").forEach(function(b){b.onclick=function(){var p=D.products.filter(function(x){return x.id==b.dataset.e})[0];edit=JSON.parse(JSON.stringify(p));edit.sizesTxt=(p.sizes||[]).join(",");pProducts(v)}});
  v.querySelectorAll("[data-d]").forEach(function(b){b.onclick=function(){if(confirm("تحذف المنتج؟")){D.products=D.products.filter(function(x){return x.id!=b.dataset.d});save();pProducts(v)}}});
}
function shrink(file,max,q){return new Promise(function(res){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",q))};im.src=r.result};r.readAsDataURL(file)})}
/* sale */
function pSale(v){
  v.innerHTML='<div class="panel"><h2>خصم على كل المتجر</h2><p class="cat">لو حطيت خصم عام، كل منتج بياخد الأكبر بين خصمه وخصم المتجر. اتركه 0 لإلغائه.</p>'+inp("خصم المتجر كله %","globalDiscount",S,"number")+'</div><div class="panel"><h2>خصم لكل منتج</h2>'+
  D.products.map(function(p){return '<div class="list-item"><div class="t"><b>'+esc(p.name)+'</b><div class="cat">'+p.price+' ج</div></div><input type="number" min="0" max="90" value="'+(p.discount||0)+'" data-pd="'+p.id+'" style="width:80px"> %</div>'}).join("")+'</div>';
  bind(v,S);v.querySelectorAll("[data-pd]").forEach(function(el){el.onchange=function(){D.products.filter(function(x){return x.id==el.dataset.pd})[0].discount=+el.value;save()}});
}
/* look */
function pLook(v){
  v.innerHTML='<div class="panel"><h2>النصوص</h2>'+inp("اسم المتجر","name")+inp("الشعار تحت الاسم","tagline")+inp("عنوان الواجهة","heroTitle")+inp("نص الواجهة","heroSub")+inp("شريط الإعلان (فاضي لإخفائه)","announcement")+'</div>'+
  '<div class="panel"><h2>صفحة من نحن وتواصل معنا</h2>'+inp("عنوان من نحن","aboutTitle")+'<label>نص من نحن (كل سطر فقرة)</label><textarea data-k="aboutText" rows="5">'+esc(S.aboutText)+'</textarea>'+inp("ميزات قصيرة (افصل بـ | )","aboutHighlights")+inp("عنوان صفحة التواصل","contactTitle")+'<label>نص صفحة التواصل</label><textarea data-k="contactText" rows="3">'+esc(S.contactText)+'</textarea></div>'+
  '<div class="panel"><h2>الألوان</h2><div class="two"><div>'+inp("اللون الأساسي","primary",S,"color")+'</div><div>'+inp("لون التمييز","accent",S,"color")+'</div><div>'+inp("الخلفية","bg",S,"color")+'</div><div>'+inp("لون الكروت","card",S,"color")+'</div><div>'+inp("لون الكتابة","text",S,"color")+'</div></div><button class="btn ghost sm" id="rst" style="margin-top:10px">رجّع الألوان الافتراضية</button></div>'+
  '<div class="panel"><h2>صورة الواجهة</h2><input type="file" id="hf" accept="image/*"><button class="btn ghost sm" id="hx" style="margin-top:8px">شيل الصورة</button></div>';
  bind(v,S);$("hf").onchange=async function(){S.heroImage=await shrink(this.files[0],1400,.7);save();alert("تمت إضافة الصورة")};
  $("hx").onclick=function(){S.heroImage="";save()};
  $("rst").onclick=function(){Object.assign(S,{primary:"#7c3aed",accent:"#f59e0b",bg:"#0f0b1e",card:"#1a1433",text:"#f5f3ff"});save();pLook(v)};
}
function pInfo(v){v.innerHTML='<div class="panel"><h2>التواصل والدفع</h2>'+inp("رقم واتس الطلبات","whatsapp")+inp("الدفع عند الاستلام","codNote")+inp("Instapay","instapay")+inp("فودافون كاش","vodafone")+inp("ملاحظة الشحن","shippingNote")+'<label>صورة QR الخاصة بـ Instapay</label><img src="'+esc(S.instapayQr||"qr-instapay.jpg")+'" style="width:140px;background:#fff;border-radius:10px"><input type="file" id="qf" accept="image/*" style="margin-top:8px"></div>';bind(v,S);$("qf").onchange=async function(){S.instapayQr=await shrink(this.files[0],700,.9);save();pInfo(v)}}
/* publish */
function pPublish(v){
  var g=JSON.parse(localStorage.getItem("rs_gh")||"{}");
  v.innerHTML='<div class="panel"><h2>النشر التلقائي (GitHub)</h2><div class="note">بعد الربط، أي حفظ بيتنشر لوحده ويظهر للزوار خلال دقايق. التوكن بيتخزن في متصفحك بس، ومش بيدخل في ملفات الموقع.</div>'+
  '<label>اسم الريبو (مثال: adel/dravo)</label><input id="g1" dir="ltr" value="'+esc(g.repo||"")+'"><label>الفرع</label><input id="g2" dir="ltr" value="'+esc(g.branch||"main")+'"><label>التوكن (Fine-grained، صلاحية Contents: Read and write)</label><input id="g3" type="password" dir="ltr" value="'+esc(g.token||"")+'" autocomplete="off">'+
  '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn" id="gs">حفظ الربط ونشر الآن</button><button class="btn ghost" id="gx">فصل الربط</button></div></div>'+
  '<div class="panel"><h2>بدون GitHub</h2><button class="btn ghost" id="dl">تنزيل data.js وارفعه يدوي</button><h2 style="margin-top:20px">رجوع للنسخة المنشورة</h2><button class="btn ghost" id="rs">امسح المسودة وارجع لـ data.js المرفوع</button></div>';
  $("gs").onclick=function(){var r=$("g1").value.trim().replace(/^https?:\/\/github.com\//,"").replace(/\/$/,""),t=$("g3").value.trim();if(!/^[^\/\s]+\/[^\/\s]+$/.test(r)||!t){alert("اكتب اسم الريبو بالشكل user/repo والتوكن");return}
    localStorage.setItem("rs_gh",JSON.stringify({repo:r,branch:$("g2").value.trim()||"main",token:t}));publish()};
  $("gx").onclick=function(){localStorage.removeItem("rs_gh");pPublish(v)};
  $("dl").onclick=function(){var b=new Blob(["window.STORE_DATA = "+JSON.stringify(D,null,1)+";\n"],{type:"text/javascript"}),x=document.createElement("a");x.href=URL.createObjectURL(b);x.download="data.js";x.click()};
  $("rs").onclick=function(){if(confirm("هتضيع التعديلات اللي ما اتنشرتش. متأكد؟")){localStorage.removeItem("rs_draft");location.reload()}};
}
function pPass(v){v.innerHTML='<div class="panel"><h2>بيانات الدخول</h2><label>اسم المستخدم</label><input id="nu" value="'+esc(S.adminUser)+'"><label>كلمة السر الجديدة</label><input type="password" id="n1"><button class="btn" id="cp" style="margin-top:10px">حفظ</button><p class="cat" style="margin-top:10px">بعد التغيير انشر data.js عشان تثبت.</p></div>';
  $("cp").onclick=async function(){var u=$("nu").value.trim(),p=$("n1").value;if(!u||p.length<8){alert("اكتب اسم مستخدم وكلمة سر 8 حروف على الأقل");return}S.adminUser=u;S.passHash=await hash(u,p);save();alert("تم")}}
if(sessionStorage.getItem("rs_in")&&S.passHash)start();else showLogin();
})();
