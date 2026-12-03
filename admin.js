(function(){
var $=function(i){return document.getElementById(i)};
var D; try{D=JSON.parse(localStorage.getItem("rs_draft")||"null")}catch(e){}
var fromDraft=!!D; if(!D)D=JSON.parse(JSON.stringify(window.STORE_DATA));
if(!Array.isArray(D.discountCodes))D.discountCodes=[];
var S=D.settings, tab="products", dirty=false;
var DF=window.DRAVO_DEFAULTS||{};Object.keys(DF).forEach(function(k){if(S[k]==null||(S[k]===""&&!(S.aboutCopyVersion&&k==="aboutHighlights")))S[k]=DF[k]});
  if(!S.aboutCopyVersion&&window.DRAVO_ABOUT_V2)Object.assign(S,window.DRAVO_ABOUT_V2);
var esc=function(s){var d=document.createElement("div");d.textContent=s==null?"":s;return d.innerHTML.replace(/"/g,"&quot;")};
async function hash(u,t){var b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("rs:"+u.trim().toLowerCase()+":"+t));return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")}
function gh(){try{var g=JSON.parse(localStorage.getItem("rs_gh")||"null");return g&&g.repo&&g.token?g:null}catch(e){return null}}
function setMsg(t,ok){var d=$("dirty");d.classList.remove("hide");var out=t;if(t.indexOf('التعديلات محفوظة في متصفحك بس')===0||t.indexOf('فيه تعديلات محفوظة')===0)out='محفوظ محليًا · افتح نشر لرفعه';else if(t.indexOf('تم النشر.')===0)out='تم النشر بنجاح';else if(t.indexOf('جاري تجهيز النشر')===0)out='محفوظ · جاري تجهيز النشر';d.textContent=out;d.style.borderColor=ok===false?"#dc2626":ok?"#22c55e":"";}
var timer=null,busy=false,again=false;
function save(){localStorage.setItem("rs_modified",new Date().toISOString());localStorage.setItem("rs_draft",JSON.stringify(D));dirty=true;refreshDashboard();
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
      if(pr.ok){localStorage.setItem("rs_last_publish",new Date().toISOString());refreshDashboard();dirty=false;setMsg("تم النشر. التعديلات هتظهر للزوار خلال دقايق.",true);break}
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
function start(){$("login").classList.add("hide");$("app").classList.remove("hide");$("atitle").textContent=String(S.name||"DRAVO").toUpperCase()+" - إدارة";tabs();draw();refreshDashboard()}
$("out").onclick=function(){sessionStorage.removeItem("rs_in");location.reload()};
var TABS=[["products","المنتجات"],["sale","الخصومات"],["look","الشكل"],["info","الدفع والتواصل"],["shipping","الشحن"],["publish","نشر"],["pass","الحساب"]];
function dateText(t){if(!t)return "لا يوجد نشر مسجل";return new Date(t).toLocaleString("ar-EG",{dateStyle:"medium",timeStyle:"short"})}
function exportData(){var b=new Blob(["window.STORE_DATA = "+JSON.stringify(D,null,1)+";\n"],{type:"text/javascript"}),x=document.createElement("a"),u=URL.createObjectURL(b);x.href=u;x.download="data.js";x.click();setTimeout(function(){URL.revokeObjectURL(u)},1000)}
function refreshDashboard(){var v=$("dashboard");if(!v)return;var discounted=D.products.filter(function(p){return Math.max(+p.discount||0,+S.globalDiscount||0)>0}).length;
 v.innerHTML='<div class="stat"><span>المنتجات</span><b>'+D.products.length+'</b></div><div class="stat"><span>الأقسام</span><b>'+cats().length+'</b></div><div class="stat"><span>عليها خصم</span><b>'+discounted+'</b></div><div class="stat publish-stat"><span>آخر نشر</span><strong>'+esc(dateText(localStorage.getItem("rs_last_publish")))+'</strong><div class="quick-actions"><button class="btn sm" id="quickpublish">نشر الآن</button><button class="btn ghost sm" id="quickbackup">نسخة احتياطية</button></div></div>';
 $("quickpublish").onclick=function(){if(gh())publish();else{tab="publish";edit=null;tabs();draw()}};$("quickbackup").onclick=exportData;
}
function tabs(){$("tabs").innerHTML=TABS.map(function(t){return '<button class="chip'+(t[0]==tab?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</button>'}).join("")}
document.addEventListener("click",function(e){var t=e.target.dataset&&e.target.dataset.t;if(t){tab=t;edit=null;tabs();draw();refreshDashboard()}});
var edit=null;
function cats(){var c=(S.categories||[]).slice();D.products.forEach(function(p){if(p.category&&c.indexOf(p.category)<0)c.push(p.category)});return c}
function draw(){var v=$("view");({products:pProducts,sale:pSale,look:pLook,info:pInfo,shipping:pShipping,publish:pPublish,pass:pPass})[tab](v);decorate(v)}
function decorate(v){
 var summaries={products:["إدارة المنتجات والأقسام","اضغط تعديل لتغيير صور المنتج وسعره ومقاساته. حفظ المنتج يحفظ المسودة، ولو GitHub مربوط ينشر تلقائيًا."],sale:["إدارة الخصومات","خصم عام للمتجر أو نسبة مستقلة لكل منتج. التغييرات محفوظة عند تغيير الحقل."],look:["شكل الموقع ومحتواه","غير نصوص الواجهة وصفحات التعريف والألوان والصور. افتح معاينة لرؤية المسودة."],info:["الطلب والدفع وحسابات التواصل","كل أرقام التواصل وبيانات التحويل وروابط السوشيال ميديا في مكان واحد."],publish:["حفظ التعديلات ونشرها","المسودة في هذا المتصفح فقط. بعد ربط GitHub، كل تغيير يُنشر تلقائيًا في data.js."],pass:["حساب الإدارة","بيانات الدخول خاصة بلوحة الإدارة ولا تظهر في صفحات المتجر."]};
 summaries.shipping=["الشحن",""];var a=summaries[tab];v.insertAdjacentHTML("afterbegin",'<div class="admin-guide"><h2>'+a[0]+'</h2><p class="section-intro">'+a[1]+'</p></div>');
 v.querySelectorAll('[data-k]').forEach(function(e){if(!e.id)e.id='field-'+e.dataset.k;var l=e.previousElementSibling;if(l&&l.tagName==='LABEL')l.htmlFor=e.id});
 var custom={so:"فعّله ليظهر المنتج غير متاح وتختفي أزرار الطلب له.",files:"ارفع صورة أو أكثر. يتم تصغير الصور وتخزينها في بيانات المتجر، فقلل العدد والحجم لسرعة التحميل.",url:"رابط مباشر لصورة يبدأ بـ https://، ثم اخرج من الحقل لإضافتها.",hf:"صورة خلفية الواجهة في الرئيسية. زر شيل الصورة يعيد الخلفية الملونة.",qf:"صورة رمز التحويل التي تظهر في نافذة Instapay وصفحة التواصل.",g1:"اسم حساب GitHub واسم المستودع، مثل adelx36-sys/Dravo. ليس رابط الموقع.",g2:"الفرع المنشور على GitHub Pages، غالبًا main.",g3:"التوكن يُحفظ في هذا المتصفح فقط ولا يدخل في data.js. يحتاج Contents: Read and write للمستودع المطلوب.",nu:"اسم الدخول للوحة الإدارة فقط. تغييره يحتاج كلمة سر جديدة مع الحفظ.",n1:"كلمة سر جديدة من 8 أحرف على الأقل. لا تكتبها إلا لو هتغير بيانات الدخول."};
 Object.keys(custom).forEach(function(id){var e=$(id);if(e&&v.contains(e)){var at=e.type==='checkbox'?e.parentElement:e;at.insertAdjacentHTML("afterend",hint(custom[id]))}});
 v.querySelectorAll('textarea[data-k]').forEach(function(e){e.insertAdjacentHTML("afterend",hint(HINTS[e.dataset.k]||"وصف المنتج في صفحته الخاصة."))});
 v.querySelectorAll('[data-pd]').forEach(function(e){e.setAttribute("aria-label","نسبة خصم المنتج");e.parentElement.insertAdjacentHTML("beforeend",hint("خصم هذا المنتج فقط. 0 يلغي الخصم الخاص."))});
 compactAdmin(v);
}
function helpFold(el){if(el.closest('.micro-help'))return;var t=el.textContent.trim();if(!t){el.remove();return}var d=document.createElement('details');d.className='micro-help';var summary=document.createElement('summary');summary.textContent='؟';summary.setAttribute('aria-label','مساعدة');el.parentNode.insertBefore(d,el);d.appendChild(summary);d.appendChild(el)}
function foldGroup(node,title,open){if(node.dataset.folded)return;node.dataset.folded='1';var head=document.createElement('button');head.type='button';head.className='fold-head';head.setAttribute('aria-expanded',open?'true':'false');var label=document.createElement('span');label.textContent=title;head.appendChild(label);head.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>');var body=document.createElement('div');body.className='fold-body';body.hidden=!open;while(node.firstChild)body.appendChild(node.firstChild);node.appendChild(head);node.appendChild(body);head.onclick=function(){var on=head.getAttribute('aria-expanded')==='true';head.setAttribute('aria-expanded',!on);body.hidden=on};}
function compactAdmin(v){
 var guide=v.querySelector('.admin-guide .section-intro');if(guide)guide.remove();
 v.querySelectorAll('.section-intro').forEach(helpFold);
 v.querySelectorAll('.field-hint').forEach(function(e){if(e.hasAttribute('data-date-confirm'))return;if(e.textContent.trim().split(/\s+/).length>6)helpFold(e)});
 // Separate backup and reset into independent collapsed groups.
 if(tab==='publish'){var reset=document.getElementById('rs');if(reset){var panel=reset.closest('.panel'),h=Array.from(panel.children).find(function(n){return n.tagName==='H2'&&n.textContent.indexOf('رجوع')>=0});if(h){var other=document.createElement('div');other.className='panel';var node=h;while(node){var next=node.nextSibling;other.appendChild(node);node=next}panel.after(other)}}}
 // Fold each social account and coupon, keeping their controls intact.
 v.querySelectorAll('.social-setting').forEach(function(n){var h=n.querySelector('h3'),t=h?h.textContent:'حساب تواصل';if(h)h.remove();foldGroup(n,t,false)});
 v.querySelectorAll('.code-editor').forEach(function(n,i){var c=D.discountCodes[i];foldGroup(n,(c?c.code:'كود خصم')+' · '+(c?codeStatus(c):''),false)});
 // Each category or setting group is a single, quiet card.
 Array.from(v.children).filter(function(n){return n.classList.contains('panel')}).forEach(function(n,i){
  var h=n.querySelector(':scope > h2'),nested=n.querySelector(':scope > div > h2'),t=h?h.textContent:nested?nested.textContent:'إعدادات';
  if(h)h.remove();else if(nested)nested.remove();
  var most=(tab==='sale'?i===2:i===0);foldGroup(n,t,most);
 });
 // Long standalone notices only appear when requested.
 v.querySelectorAll('.fold-body>.note').forEach(function(e){if(e.textContent.length>100)helpFold(e)});
}
var HINTS={
 name:"اسم البراند في رأس الموقع وتذييله ورسائل الطلب. يظهر بحروف كبيرة دائمًا.",
 tagline:"الجملة التعريفية القصيرة تحت اسم البراند في التذييل.",
 heroTitle:"العنوان الكبير في أول الصفحة الرئيسية.",heroSub:"الجملة تحت العنوان الكبير في الصفحة الرئيسية.",
 announcement:"الشريط أعلى كل الصفحات. اتركه فارغًا لإخفائه.",
 aboutTitle:"العنوان الرئيسي في صفحة من نحن.",aboutText:"نص صفحة من نحن. كل سطر فقرة جديدة.",
 aboutHighlights:"البطاقات القصيرة في صفحة من نحن. افصل كل ميزة بعلامة |.",
 contactTitle:"العنوان الرئيسي في صفحة تواصل معنا.",contactText:"المقدمة أعلى صفحة تواصل معنا.",
 primary:"لون الأزرار الرئيسية وجزء من تدرج شعار البراند.",accent:"لون التمييز للشارات والتفاصيل. السعر يختار لونًا مقروءًا تلقائيًا ولا يتأثر به.",
 bg:"خلفية صفحات المتجر. لون السعر في صفحة المنتج يتكيف معها تلقائيًا.",card:"خلفية كروت المنتجات والدفع. السعر يتكيف معها تلقائيًا.",text:"لون الكتابة الرئيسية. اختار لونًا واضحًا على الخلفية والكروت.",
 whatsapp:"رقم طلبات واتساب المستخدم في أزرار الطلب والتواصل بكل الصفحات.",
 codNote:"تفاصيل الدفع عند الاستلام في الرئيسية وصفحة المنتج والتواصل.",
 instapay:"عنوان التحويل في أقسام الدفع وزر النسخ ورسالة الدفع.",vodafone:"رقم التحويل في فودافون كاش وزر نسخ الرقم.",
 shippingNote:"معلومة الشحن التي تظهر في الرئيسية وصفحة المنتج والتواصل.",
 shippingCairoGiza:"مصاريف الشحن للقاهرة والجيزة، تُدفع مقدمًا كعربون. اكتب 0 للشحن المجاني.",shippingOther:"مصاريف الشحن لباقي المحافظات، تُدفع مقدمًا كعربون.",freeShippingThreshold:"إجمالي المنتجات بعد كود الخصم الذي يبدأ منه الشحن المجاني. 0 يلغي العرض.",governorates:"قائمة محافظات نموذج الطلب. افصل بعلامة |، واحتفظ باسم القاهرة والجيزة كما هما لتطبيق سعرهما.",
 globalDiscount:"كل منتج يأخذ الأكبر بين خصمه وخصم المتجر، وليس مجموعهما. اكتب 0 للإلغاء.",
 category:"القسم الذي يظهر فيه المنتج ضمن فلاتر الرئيسية.",price:"السعر الأصلي بالجنيه قبل تطبيق أي خصم.",
 discount:"نسبة الخصم لهذا المنتج. اكتب 0 لعدم وجود خصم خاص.",sizesTxt:"المقاسات المتاحة في صفحة المنتج. افصل بفاصلة، واتركه فارغًا لو بدون مقاسات."
};
function hint(t){return '<small class="field-hint">'+t+'</small>'}
function enf(l,k,o,ta){o=o||S;var v=esc(o[k]||"");return '<label>'+l+' (English)</label>'+(ta?'<textarea data-k="'+k+'" rows="'+ta+'" dir="ltr" placeholder="English (optional)">'+v+'</textarea>':'<input data-k="'+k+'" dir="ltr" placeholder="English (optional)" value="'+v+'">')+hint('بيظهر للزائر لما يختار English. لو سيبته فاضي: الموقع بيترجم الجمل المعروفة لوحده، وغير كده بيعرض النص العربي.')}
function inp(l,k,o,type){o=o||S;return '<label>'+l+'</label><input '+(type?'type="'+type+'" ':'')+'data-k="'+k+'" value="'+esc(o[k])+'">'+hint(o===S?HINTS[k]||'يظهر في صفحات المتجر.':k==='name'?'اسم المنتج في الكارت وصفحة المنتج ورسالة الطلب.':HINTS[k]||'تفاصيل هذا المنتج.')}
function bind(v,o,after){v.querySelectorAll("[data-k]").forEach(function(el){el.onchange=function(){var val=el.value;if(el.type=="number"){val=+val;if(!Number.isFinite(val)||val<0){el.setCustomValidity("اكتب رقمًا صحيحًا لا يقل عن صفر");el.reportValidity();return}el.setCustomValidity("")}o[el.dataset.k]=val;save();if(after)after()}})}
/* products */
function pProducts(v){
  if(edit){var p=edit;
    v.innerHTML='<div class="panel"><h2>'+(p._new?"منتج جديد":"تعديل منتج")+'</h2>'+inp("اسم المنتج","name",p)+enf("اسم المنتج","name_en",p)+inp("القسم (مثال: تيشيرتات)","category",p)+enf("القسم","category_en",p)+
    '<div class="two"><div>'+inp("السعر (جنيه)","price",p,"number")+'</div><div>'+inp("خصم %","discount",p,"number")+'</div></div>'+
    inp("المقاسات (افصل بفاصلة: M,L,XL)","sizesTxt",p)+'<label>الكمية المتاحة (اختياري)</label><input type="number" min="0" id="stk" placeholder="سيبها فاضية لو مش عايز تعرض كمية" value="'+(p.stock===undefined||p.stock===null||p.stock===""?"":esc(p.stock))+'"><small class="stock-hint">الرقم ده بيظهر للعميل "باقي X قطعة" تحت السعر. سيبه فاضي لو مش عايز يظهر حاجة.</small>'+'<label>الوصف</label><textarea data-k="desc" rows="3">'+esc(p.desc)+'</textarea>'+enf("الوصف","desc_en",p,3)+'<label>نص يظهر تحت القطعة (اختياري)</label><input data-k="caption" maxlength="60" placeholder="مثال: قطن 100% · قصّة أوفر سايز" value="'+esc(p.caption||"")+'"><small class="field-hint">سطر قصير يظهر تحت اسم القطعة لما العميل يقف عليها بالماوس أو يدوس عليها. سيبه فاضي لو مش عايزه.</small>'+enf("النص تحت القطعة","caption_en",p)+
    '<label><input type="checkbox" id="so" style="width:auto" '+(p.soldOut?"checked":"")+'> المنتج خلص</label>'+
    '<label>الصور (ارفع من الموبايل أو الصق لينك)</label><input type="file" id="files" accept="image/*" multiple><input id="url" placeholder="لينك صورة" style="margin-top:6px">'+
    '<div class="thumbs">'+p.images.map(function(s,i){return '<div><img src="'+esc(s)+'"><button data-rm="'+i+'">x</button></div>'}).join("")+'</div>'+
    '<details class="cv-fold"'+(p.capImg?' open':'')+'><summary>كاب أو إكسسوار جنب القطعة (اختياري)</summary><small class="field-hint">ارفع صورة الكاب (يفضل خلفية شفافة PNG) وهتظهر على الرف جنب القطعة من تحت ناحية اليمين، وجنبها سعرها. سيبها فاضية لو القطعة ملهاش كاب.</small><label>صورة الكاب</label><input type="file" id="capf" accept="image/*"><div id="capth" class="thumbs"></div><div class="two"><div><label>سعر الكاب (جنيه)</label><input type="number" min="0" data-k="capPrice" placeholder="مثال: 250" value="'+esc(p.capPrice==null?"":p.capPrice)+'"></div><div><label>اسم الكاب (اختياري)</label><input data-k="capName" maxlength="30" placeholder="مثال: كاب DRAVO" value="'+esc(p.capName||"")+'"></div></div></details>'+
    '<details class="cv-fold"><summary>ألوان القطعة وصورة الضهر (اختياري)</summary>'+
    '<small class="field-hint">دي بتظهر لما العميل يدوس على القطعة في الشماعة: يقدر يلفها بين الوش والضهر ويغير لونها من علامات الألوان. لو القطعة ملهاش ضهر ولا ألوان، سيب الجزء ده فاضي وهتفضل ظاهرة زي ما هي.</small>'+
    '<label>صورة الضهر (للون الأساسي)</label><input type="file" id="bk" accept="image/*"><div id="bkth" class="thumbs"></div>'+
    '<label style="margin-top:12px">ألوان تانية للقطعة</label><div id="clrs"></div><button class="btn ghost sm" id="addclr" type="button" style="margin-top:8px">+ أضف لون</button></details>'+'<details class="cv-fold"><summary>زوايا القطعة (تأثير 3D - اختياري)</summary>'+'<small class="field-hint">ارفع من 2 لـ 6 صور للقطعة من زوايا مختلفة (وش، نص جنب، جنب، ضهر). في اللمسة الكبيرة، العميل يقدر يسحب القطعة بصباعه أو بالماوس وهي بتلف بين الزوايا. لو مرفعتش زوايا، هيشتغل الوش والضهر لو موجودين زي ما هما.</small>'+'<input type="file" id="angs" accept="image/*" multiple><div id="angth" class="thumbs"></div></details>'+
    '<div style="display:flex;gap:8px;margin-top:14px"><button class="btn" id="ok">حفظ</button><button class="btn ghost" id="no">إلغاء</button></div></div>';
    v.querySelectorAll("[data-k]").forEach(function(el){el.onchange=function(){p[el.dataset.k]=el.type=="number"?+el.value:el.value}});
    $("so").onchange=function(){p.soldOut=this.checked};$("stk").onchange=function(){var t=String(this.value).trim();if(t==="")delete p.stock;else{var n=Math.max(0,Math.floor(Number(t)));if(isFinite(n))p.stock=n}};
    $("url").onchange=function(){if(this.value.trim()){p.images.push(this.value.trim());pProducts(v);decorate(v)}};
    $("files").onchange=async function(){for(var f of this.files)p.images.push(await shrink(f,900,.78));pProducts(v);decorate(v)};
    v.querySelectorAll("[data-rm]").forEach(function(b){b.onclick=function(){p.images.splice(+b.dataset.rm,1);pProducts(v);decorate(v)}});
    function drawBk(){$("bkth").innerHTML=p.back?'<div><img src="'+esc(p.back)+'"><button data-rmbk>x</button></div>':"";var bb=$("bkth").querySelector("[data-rmbk]");if(bb)bb.onclick=function(){delete p.back;drawBk()}}
    function drawCap(){$("capth").innerHTML=p.capImg?'<div><img src="'+esc(p.capImg)+'"><button data-rmcap>x</button></div>':"";var cb=$("capth").querySelector("[data-rmcap]");if(cb)cb.onclick=function(){delete p.capImg;delete p.capPrice;delete p.capName;drawCap()}}
    $("capf").onchange=async function(){if(this.files[0]){p.capImg=await shrink(this.files[0],420,.85,/png|webp|gif/.test(this.files[0].type));drawCap()}this.value=""};drawCap();
    $("bk").onchange=async function(){if(this.files[0]){p.back=await shrink(this.files[0],900,.78);drawBk()}this.value=""};
    function drawClrs(){if(p.colors&&!p.colors.length)delete p.colors;
     $("clrs").innerHTML=(p.colors||[]).map(function(c,i){
      return '<div class="cv-row"><div class="cv-head"><input type="color" data-csw="'+i+'" value="'+esc(c.swatch||"#000000")+'" title="علامة اللون"><input data-cn="'+i+'" placeholder="اسم اللون (مثال: أبيض)" value="'+esc(c.name||"")+'"><button class="btn danger sm" data-crm="'+i+'" type="button">حذف</button></div>'+
      '<div class="cv-imgs"><div class="cv-img"><span>صورة الوش</span>'+(c.front?'<img src="'+esc(c.front)+'">':'')+'<label class="btn ghost sm">ارفع وش<input type="file" accept="image/*" data-cf="'+i+'" hidden></label>'+(c.front?'<button class="btn ghost sm" data-cfx="'+i+'" type="button">شيل</button>':'')+'</div>'+
      '<div class="cv-img"><span>صورة الضهر (اختياري)</span>'+(c.back?'<img src="'+esc(c.back)+'">':'')+'<label class="btn ghost sm">ارفع ضهر<input type="file" accept="image/*" data-cb="'+i+'" hidden></label>'+(c.back?'<button class="btn ghost sm" data-cbx="'+i+'" type="button">شيل</button>':'')+'</div></div></div>'}).join("")||'<small class="field-hint">مفيش ألوان مضافة. دوس "+ أضف لون" لو للقطعة لون تاني.</small>';
     $("clrs").querySelectorAll("[data-csw]").forEach(function(el){el.onchange=function(){p.colors[+el.dataset.csw].swatch=el.value}});
     $("clrs").querySelectorAll("[data-cn]").forEach(function(el){el.onchange=function(){p.colors[+el.dataset.cn].name=el.value}});
     $("clrs").querySelectorAll("[data-crm]").forEach(function(el){el.onclick=function(){p.colors.splice(+el.dataset.crm,1);drawClrs()}});
     $("clrs").querySelectorAll("[data-cf]").forEach(function(el){el.onchange=async function(){if(el.files[0]){p.colors[+el.dataset.cf].front=await shrink(el.files[0],900,.78);drawClrs()}}});
     $("clrs").querySelectorAll("[data-cb]").forEach(function(el){el.onchange=async function(){if(el.files[0]){p.colors[+el.dataset.cb].back=await shrink(el.files[0],900,.78);drawClrs()}}});
     $("clrs").querySelectorAll("[data-cfx]").forEach(function(el){el.onclick=function(){delete p.colors[+el.dataset.cfx].front;drawClrs()}});
     $("clrs").querySelectorAll("[data-cbx]").forEach(function(el){el.onclick=function(){delete p.colors[+el.dataset.cbx].back;drawClrs()}})}
    $("addclr").onclick=function(){p.colors=p.colors||[];p.colors.push({name:"",swatch:"#000000"});drawClrs()};
    function drawAng(){$("angth").innerHTML=(p.angles||[]).map(function(src,i){return '<div><img src="'+esc(src)+'"><button data-rmang="'+i+'">x</button></div>'}).join("")||'<small class="field-hint">مفيش زوايا مضافة.</small>';$("angth").querySelectorAll("[data-rmang]").forEach(function(b){b.onclick=function(){p.angles.splice(+b.dataset.rmang,1);if(!p.angles.length)delete p.angles;drawAng()}})}
    $("angs").onchange=async function(){p.angles=p.angles||[];for(var f of this.files){if(p.angles.length>=6)break;p.angles.push(await shrink(f,900,.78))}drawAng();this.value=""};
    drawBk();drawClrs();drawAng();
    $("no").onclick=function(){edit=null;pProducts(v);decorate(v)};
    $("ok").onclick=function(){if(!p.name){alert("اكتب اسم المنتج");return}
      p.sizes=(p.sizesTxt||"").split(/[,،]/).map(function(s){return s.trim()}).filter(Boolean);delete p.sizesTxt;
      if(p.colors){p.colors=p.colors.filter(function(c){return c&&(c.name||c.front||c.back)});if(!p.colors.length)delete p.colors}
      if(p._new){delete p._new;D.products.unshift(p)}else{var i=D.products.findIndex(function(x){return x.id==p.id});D.products[i]=p}
      save();edit=null;pProducts(v);decorate(v)};
    return}
  v.innerHTML='<div class="product-tools"><div><label for="productSearch">ابحث عن منتج</label><input id="productSearch" type="search" placeholder="الاسم أو القسم">'+hint('بحث سريع داخل المنتجات. لا يغير بيانات المتجر.')+'</div><div><label for="categoryFilter">فلتر القسم</label><select id="categoryFilter"><option value="">كل الأقسام</option>'+cats().map(function(c){return '<option value="'+esc(c)+'">'+esc(c)+'</option>'}).join('')+'</select>'+hint('اعرض منتجات قسم واحد أو كل المنتجات.')+'</div></div><p class="cat hide" id="noResults">مفيش منتجات مطابقة للبحث.</p><button class="btn ghost sm" id="addc"  style="margin-bottom:12px">+ قسم جديد</button><button class="btn sm" id="addacc" style="margin-bottom:12px;margin-inline-start:8px">+ إضافة إكسسوار (كاب وغيره)</button><small class="field-hint" style="display:block;margin-bottom:10px">بيعمل قسم "إكسسوارات" لو مش موجود، وتضيف فيه الكاب أو أي إكسسوار كمنتج مستقل بسعره وصورته. القسم بيظهر للعملاء لما تضيف فيه منتج.</small>'+cats().map(function(c){var L=D.products.filter(function(p){return p.category==c});
   return '<div class="panel"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0">'+esc(c)+' ('+L.length+')</h2><button class="btn sm" data-add="'+esc(c)+'">+ إضافة</button></div>'+L.map(function(p){return '<div class="list-item product-row" data-search="'+esc((p.name+' '+p.category).toLowerCase())+'" data-category="'+esc(p.category)+'">'+(p.images[0]?'<img src="'+esc(p.images[0])+'">':'<div class="ph"></div>')+'<div class="t"><b>'+esc(p.name)+'</b><div class="cat">'+p.price+' ج'+(p.discount?' | خصم '+p.discount+'%':'')+(p.soldOut?' | خلص':'')+'</div></div><div class="product-actions"><button class="btn ghost sm" data-e="'+p.id+'">تعديل</button><button class="btn ghost sm" data-dup="'+p.id+'">نسخ</button><button class="btn danger sm" data-d="'+p.id+'">حذف</button></div></div>'}).join("")+'</div>'}).join("");
  function filterProducts(){var q=$("productSearch").value.trim().toLowerCase(),c=$("categoryFilter").value,n=0;v.querySelectorAll('.product-row').forEach(function(e){var show=(!q||e.dataset.search.indexOf(q)>=0)&&(!c||e.dataset.category===c);e.classList.toggle('hide',!show);if(show)n++});v.querySelectorAll('.panel').forEach(function(e){e.classList.toggle('hide',!!e.querySelector('.product-row')&&!e.querySelector('.product-row:not(.hide)'))});$("noResults").classList.toggle('hide',n>0)}
  $("productSearch").oninput=filterProducts;$("categoryFilter").onchange=filterProducts;
  v.querySelectorAll('[data-dup]').forEach(function(b){b.onclick=function(){var original=D.products.find(function(x){return x.id===b.dataset.dup});edit=JSON.parse(JSON.stringify(original));edit._new=1;edit.id='p'+Date.now();edit.name=original.name+' - نسخة';edit.sizesTxt=(original.sizes||[]).join(',');pProducts(v);decorate(v)}});
  $("addacc").onclick=function(){var n="إكسسوارات";S.categories=cats();if(S.categories.indexOf(n)<0){S.categories.push(n);save()}edit={_new:1,id:"p"+Date.now(),name:"",category:n,price:0,discount:0,images:[],sizesTxt:"",desc:"",soldOut:false};pProducts(v);decorate(v)};
  $("addc").onclick=function(){var n=prompt("اسم القسم الجديد");if(n&&n.trim()){S.categories=cats();S.categories.push(n.trim());save();pProducts(v);decorate(v)}};
  v.querySelectorAll("[data-add]").forEach(function(b){b.onclick=function(){edit={_new:1,id:"p"+Date.now(),name:"",category:b.dataset.add,price:0,discount:0,images:[],sizesTxt:"",desc:"",soldOut:false};pProducts(v);decorate(v)}});
  v.querySelectorAll("[data-e]").forEach(function(b){b.onclick=function(){var p=D.products.filter(function(x){return x.id==b.dataset.e})[0];edit=JSON.parse(JSON.stringify(p));edit.sizesTxt=(p.sizes||[]).join(",");pProducts(v);decorate(v)}});
  v.querySelectorAll("[data-d]").forEach(function(b){b.onclick=function(){if(confirm("تحذف المنتج؟")){D.products=D.products.filter(function(x){return x.id!=b.dataset.d});save();pProducts(v);decorate(v)}}});
}
function shrink(file,max,q,png){return new Promise(function(res){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);res(png?c.toDataURL("image/png"):c.toDataURL("image/jpeg",q))};im.src=r.result};r.readAsDataURL(file)})}
/* sale */
function pSale(v){
  v.innerHTML='<div class="panel"><h2>خصم على كل المتجر</h2><p class="cat">لو حطيت خصم عام، كل منتج بياخد الأكبر بين خصمه وخصم المتجر. اتركه 0 لإلغائه.</p>'+inp("خصم المتجر كله %","globalDiscount",S,"number")+'</div><div class="panel"><h2>خصم لكل منتج</h2>'+
  D.products.map(function(p){return '<div class="list-item"><div class="t"><b>'+esc(p.name)+'</b><div class="cat">'+p.price+' ج</div></div><input type="number" min="0" max="90" value="'+(p.discount||0)+'" data-pd="'+p.id+'" style="width:80px"> %</div>'}).join("")+'</div>';
  drawCodes(v);bind(v,S);v.querySelectorAll("[data-pd]").forEach(function(el){el.onchange=function(){D.products.filter(function(x){return x.id==el.dataset.pd})[0].discount=+el.value;save()}});
}
function cairoInput(iso){if(!iso)return '';var d=new Date(iso);if(!Number.isFinite(d.getTime()))return '';var parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(d),o={};parts.forEach(function(p){o[p.type]=p.value});return o.year+'-'+o.month+'-'+o.day+'T'+o.hour+':'+o.minute}
function cairoISO(wall){if(!wall)return '';var t=Date.parse(wall+'Z');for(var i=0;i<3;i++){var seen=Date.parse(cairoInput(new Date(t).toISOString())+'Z');t+=Date.parse(wall+'Z')-seen}if(cairoInput(new Date(t).toISOString())!==wall)return null;return new Date(t).toISOString()}
function arabicDate(iso){if(!iso||!Number.isFinite(Date.parse(iso)))return '';return new Intl.DateTimeFormat('ar-EG',{timeZone:'Africa/Cairo',day:'numeric',month:'long',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true}).format(new Date(iso))}
function dateConfirm(c,k){return (k==='startsAt'?'يبدأ: ':'ينتهي: ')+(c[k]?arabicDate(c[k]):k==='startsAt'?'فور تفعيل الكود، بدون موعد بداية محدد':'بدون موعد انتهاء محدد')+'، بتوقيت القاهرة'}
function refreshDateConfirm(e){var row=e.closest('[data-code-row]'),c=D.discountCodes[+row.dataset.codeRow];row.querySelectorAll('[data-date-confirm]').forEach(function(x){x.textContent=dateConfirm(c,x.dataset.dateConfirm)})}
function codeStatus(c){var now=Date.now();if(!c.active)return 'غير نشط';if(c.endsAt&&now>=Date.parse(c.endsAt))return 'منتهي';if(c.startsAt&&now<Date.parse(c.startsAt))return 'مجدول، لم يبدأ';return 'نشط الآن'}
function refreshCodeStatus(){document.querySelectorAll('[data-code-status]').forEach(function(e){var c=D.discountCodes[+e.dataset.codeStatus];if(c){e.textContent=codeStatus(c);var h=e.closest('.code-editor');if(h&&h.querySelector('.fold-head>span'))h.querySelector('.fold-head>span').textContent=c.code+' · '+codeStatus(c)}})}
setInterval(refreshCodeStatus,30000);
function drawCodes(v){
 var box=document.createElement('section');box.className='panel';box.id='discountCodes';
 box.innerHTML='<h2>أكواد الخصم</h2><p class="section-intro">الخصم يُطبق على إجمالي المنتجات بعد خصوماتها، بدون الشحن. الأكواد تُنشر داخل data.js ويمكن للزوار قراءتها. حدّد وقت البداية والانتهاء بتوقيت القاهرة. يوقف الموقع الكود تلقائيًا عند الانتهاء، حسب ساعة جهاز العميل.</p><div id="codeList">'+D.discountCodes.map(function(c,i){return '<div class="code-editor" data-code-row="'+i+'"><p class="note">الحالة: <b data-code-status="'+i+'">'+codeStatus(c)+'</b></p><label>الكود</label><input data-code-field="code" dir="ltr" value="'+esc(c.code)+'">'+hint('حروف أو أرقام بدون مسافات. العميل يكتبه في السلة، بدون فرق بين الحروف الكبيرة والصغيرة.')+'<div class="two"><div><label>نوع الخصم</label><select data-code-field="type"><option value="percent" '+(c.type==='percent'?'selected':'')+'>نسبة مئوية</option><option value="fixed" '+(c.type==='fixed'?'selected':'')+'>مبلغ بالجنيه</option></select>'+hint('نسبة من إجمالي المنتجات، أو مبلغ ثابت يُخصم منه.')+'</div><div><label>قيمة الخصم</label><input type="number" min="0.01" step="0.01" data-code-field="value" value="'+esc(c.value)+'">'+hint('النسبة من 0 إلى 100. الخصم الثابت لا يزيد عن إجمالي المنتجات.')+'</div></div><div class="two"><div><label>بداية الصلاحية، اختياري</label><input lang="ar-EG" dir="ltr" type="datetime-local" data-code-field="startsAt" value="'+cairoInput(c.startsAt)+'">'+'<p class="field-hint" data-date-confirm="startsAt">'+dateConfirm(c,'startsAt')+'</p>'+hint('التاريخ والوقت بتوقيت القاهرة. فارغ = يبدأ فور تفعيله.')+'</div><div><label>انتهاء الصلاحية، اختياري</label><input lang="ar-EG" dir="ltr" type="datetime-local" data-code-field="endsAt" value="'+cairoInput(c.endsAt)+'">'+'<p class="field-hint" data-date-confirm="endsAt">'+dateConfirm(c,'endsAt')+'</p>'+hint('يتوقف تلقائيًا عند هذه اللحظة بتوقيت القاهرة. فارغ = بدون انتهاء.')+'</div></div><details><summary class="cat">إعداد إضافي: حد الاستخدام المحلي، اختياري وغير مضمون</summary><label>أقصى عدد مرات الاستخدام</label><input type="number" min="1" step="1" data-code-field="maxUses" value="'+esc(c.maxUses||'')+'">'+hint('فاضي = بدون حد. في الموقع الثابت، العداد لهذا المتصفح فقط ويزيد عند فتح واتساب، ولا يؤكد إرسال الطلب.')+'</details><label class="switch"><input type="checkbox" data-code-field="active" '+(c.active?'checked':'')+'>الكود نشط</label>'+hint('إيقافه يمنع تطبيق الكود بعد نشر التغيير.')+'<button class="btn danger sm" data-code-remove="'+i+'">حذف الكود</button></div>'}).join('')+'</div><button class="btn" id="newCode">إضافة كود</button>';
 v.appendChild(box);
 box.querySelectorAll('[data-code-field]').forEach(function(e){e.onchange=function(){var i=+e.closest('[data-code-row]').dataset.codeRow,k=e.dataset.codeField,c=D.discountCodes[i],value=e.type==='checkbox'?e.checked:e.value.trim();
   if(k==='startsAt'||k==='endsAt'){value=cairoISO(value);if(value===null){e.setCustomValidity('وقت غير صالح في توقيت القاهرة. اختار وقتًا آخر.');e.reportValidity();return}var start=k==='startsAt'?value:c.startsAt,end=k==='endsAt'?value:c.endsAt;if(start&&end&&Date.parse(start)>=Date.parse(end)){e.setCustomValidity('وقت الانتهاء لازم يكون بعد وقت البداية.');e.reportValidity();return}}
   if(k==='code'){value=value.toUpperCase();if(!/^[A-Z0-9_-]+$/.test(value)||D.discountCodes.some(function(x,j){return j!==i&&String(x.code).toUpperCase()===value})){e.setCustomValidity('الكود غير صالح أو مكرر. استخدم حروف إنجليزية وأرقام بدون مسافات.');e.reportValidity();return}}
   if(k==='value'){value=Number(value);if(!Number.isFinite(value)||value<=0||(c.type==='percent'&&value>100)){e.setCustomValidity('اكتب قيمة صحيحة. النسبة لا تزيد عن 100.');e.reportValidity();return}}
   if(k==='maxUses'){value=value===''?null:Number(value);if(value!==null&&(!Number.isInteger(value)||value<1)){e.setCustomValidity('اكتب عددًا صحيحًا أكبر من صفر، أو اتركه فاضي.');e.reportValidity();return}}
   if(k==='type'&&value==='percent'&&+c.value>100){alert('قلل القيمة إلى 100 أو أقل قبل اختيار النسبة المئوية');e.value=c.type;return}
   e.setCustomValidity('');c[k]=value;save();refreshCodeStatus();refreshDateConfirm(e);if(k==='code')e.value=value;
 };e.oninput=function(){e.setCustomValidity('');if(e.dataset.codeField==='startsAt'||e.dataset.codeField==='endsAt')e.onchange()}});
 box.querySelectorAll('[data-code-remove]').forEach(function(e){e.onclick=function(){if(confirm('تحذف الكود؟')){D.discountCodes.splice(+e.dataset.codeRemove,1);save();draw()}}});
 $('newCode').onclick=function(){var i=1;while(D.discountCodes.some(function(c){return c.code==='DRAVO'+i}))i++;D.discountCodes.push({code:'DRAVO'+i,type:'percent',value:10,maxUses:null,active:false});save();draw()};
}
/* look */
function pLook(v){
  v.innerHTML='<div class="panel"><h2>المظهر والأحجام</h2><p class="section-intro">كبّر أو صغّر السعر وحجم القطع على الرف. بيتغير في الموقع بعد النشر من غير ما ترفع ملفات.</p>'+[["tagScale","حجم تاج السعر",50,160,100],["pieceScale","حجم القطع (التيشيرتات والهوديز) على الرف",70,130,100],["capScale","حجم الكاب جنب القطعة",50,200,100]].map(function(r){var v0=Math.round(+S[r[0]]||r[4]);return '<label>'+r[1]+'</label><div class="scale-row" style="display:flex;gap:8px;align-items:center"><button type="button" class="btn ghost sm" data-sc="'+r[0]+'" data-d="-5" aria-label="أصغر">−</button><input type="range" min="'+r[2]+'" max="'+r[3]+'" step="5" value="'+v0+'" data-scr="'+r[0]+'" style="flex:1;padding:0"><button type="button" class="btn ghost sm" data-sc="'+r[0]+'" data-d="5" aria-label="أكبر">+</button><b data-scv="'+r[0]+'" style="min-width:48px;text-align:center">'+v0+'%</b><button type="button" class="btn ghost sm" data-sc="'+r[0]+'" data-d="reset">الأصلي</button></div>'}).join("")+'<button type="button" class="btn ghost sm" id="scAll" style="margin-top:12px">رجّع كل الأحجام للأصلي</button><small class="field-hint">100% هو الحجم الحالي. التغيير بيظهر بعد ما تنشر.</small></div>'+
  '<div class="panel"><h2>نصوص الرئيسية واللوحة والشعار</h2>'+inp("اسم المتجر","name")+inp("الشعار تحت الاسم","tagline")+enf("الشعار تحت الاسم","tagline_en")+inp("كلمة اللوحة فوق الدولاب (سيبها فاضية = DRAVO)","wardrobeSign")+enf("كلمة اللوحة فوق الدولاب","wardrobeSign_en")+inp("عنوان الواجهة","heroTitle")+enf("عنوان الواجهة","heroTitle_en")+inp("نص الواجهة","heroSub")+enf("نص الواجهة","heroSub_en")+inp("شريط الإعلان (فاضي لإخفائه)","announcement")+enf("شريط الإعلان","announcement_en")+'</div>'+
  '<div class="panel"><h2>نصوص من نحن والتواصل</h2>'+inp("عنوان من نحن","aboutTitle")+enf("عنوان من نحن","aboutTitle_en")+'<label>نص من نحن (كل سطر فقرة)</label><textarea data-k="aboutText" rows="5">'+esc(S.aboutText)+'</textarea>'+enf("نص من نحن (كل سطر فقرة، بنفس ترتيب العربي)","aboutText_en",S,5)+inp("ميزات قصيرة (افصل بـ | )","aboutHighlights")+inp("نص زر صفحة من نحن","aboutCta")+enf("نص زر صفحة من نحن","aboutCta_en")+inp("عنوان صفحة التواصل","contactTitle")+enf("عنوان صفحة التواصل","contactTitle_en")+'<label>نص صفحة التواصل</label><textarea data-k="contactText" rows="3">'+esc(S.contactText)+'</textarea>'+enf("نص صفحة التواصل","contactText_en",S,3)+'</div>'+
  '<div class="panel"><h2>ألوان المتجر</h2><p class="section-intro">السعر يظل مقروءًا تلقائيًا مهما كان لون التمييز. التغيير لا يمس بيانات المنتجات.</p><div class="two"><div>'+inp("اللون الأساسي","primary",S,"color")+'</div><div>'+inp("لون التمييز","accent",S,"color")+'</div><div>'+inp("الخلفية","bg",S,"color")+'</div><div>'+inp("لون الكروت","card",S,"color")+'</div><div>'+inp("لون الكتابة","text",S,"color")+'</div></div><button class="btn ghost sm" id="rst" style="margin-top:10px">رجّع الألوان الافتراضية</button></div>'+
  '<div class="panel"><h2>صورة الواجهة</h2><input type="file" id="hf" accept="image/*"><button class="btn ghost sm" id="hx" style="margin-top:8px">شيل الصورة</button></div>';
  (function(){function set(k,val){var r=v.querySelector('[data-scr="'+k+'"]');val=Math.max(+r.min,Math.min(+r.max,val));r.value=val;v.querySelector('[data-scv="'+k+'"]').textContent=val+"%";if(val===100)delete S[k];else S[k]=val;save()}
  v.querySelectorAll("[data-scr]").forEach(function(r){r.oninput=function(){set(r.dataset.scr,+r.value)}});
  var ra=v.querySelector("#scAll");if(ra)ra.onclick=function(){["tagScale","pieceScale","capScale"].forEach(function(k){set(k,100)})};
  v.querySelectorAll("[data-sc]").forEach(function(bt){bt.onclick=function(){var k=bt.dataset.sc,r=v.querySelector('[data-scr="'+k+'"]');set(k,bt.dataset.d==="reset"?100:(+r.value)+(+bt.dataset.d))}})})();
  bind(v,S);$("hf").onchange=async function(){if(!this.files[0])return;S.heroImage=await shrink(this.files[0],1400,.7);save();alert("تمت إضافة الصورة")};
  $("hx").onclick=function(){S.heroImage="";save()};
  $("rst").onclick=function(){if(!confirm("ترجع الألوان الخمسة الافتراضية؟ ألوانك الحالية هتتغير."))return;Object.assign(S,{primary:"#7c3aed",accent:"#f59e0b",bg:"#0f0b1e",card:"#1a1433",text:"#f5f3ff"});save();pLook(v);decorate(v)};
}
function pShipping(v){v.innerHTML='<div class="panel" id="shippingSettings"></div>';drawShipping();var extra=document.createElement('div');extra.className='panel';extra.innerHTML='<h2>الشحن المجاني</h2>';var input=v.querySelector('[data-k=freeShippingThreshold]');if(input){var label=input.previousElementSibling,help=input.nextElementSibling;extra.appendChild(label);extra.appendChild(input);if(help)extra.appendChild(help)}v.appendChild(extra);bind(v,S)}
function pInfo(v){
 v.innerHTML='<div class="panel"><h2>الطلب والتواصل</h2>'+inp("رقم واتساب الطلبات","whatsapp")+inp("تفاصيل الشحن","shippingNote")+enf("تفاصيل الشحن","shippingNote_en")+inp("الدفع عند الاستلام","codNote")+enf("الدفع عند الاستلام","codNote_en")+'</div>'+
 '<div class="panel"><h2>بيانات التحويل والدفع</h2>'+inp("عنوان Instapay","instapay")+inp("رقم فودافون كاش","vodafone")+'<label for="qf">صورة QR الخاصة بـ Instapay</label><img src="'+esc(S.instapayQr||"qr-instapay.jpg")+'" alt="رمز التحويل الحالي" style="width:140px;background:#fff;border-radius:10px"><input type="file" id="qf" accept="image/*" style="margin-top:8px"></div>'+
 '<div class="panel"><h2>روابط السوشيال ميديا</h2><p class="section-intro">TikTok يظهر فوق زر واتساب العائم في كل الصفحات. كل حساب مفعّل يظهر أيضًا أسفل الموقع. الرابط الفارغ مخفي حتى لو زر الإظهار مفعّل.</p>'+
 [["tiktok","TikTok"],["instagram","Instagram"],["facebook","Facebook"]].map(function(a){var k=a[0],n=a[1];return '<div class="social-setting"><h3>'+n+'</h3><label for="'+k+'Url">رابط حساب '+n+'</label><input type="url" dir="ltr" id="'+k+'Url" data-k="'+k+'Url" value="'+esc(S[k+"Url"]||"")+'" placeholder="https://"><small class="field-hint">الصق رابط الحساب كاملًا من التطبيق. يبدأ بـ https://. '+(k==="tiktok"?'يستخدمه الزر العائم ورابط التذييل.':'يظهر رابطه أسفل كل صفحات الموقع.')+'</small><label class="switch"><input type="checkbox" data-social="'+k+'" '+(S[k+"Visible"]?'checked':'')+'>إظهار '+n+' على الموقع</label>'+hint('إيقافه يخفي الحساب بدون حذف الرابط المحفوظ.')+'</div>'}).join('')+'</div>';
 bind(v,S);v.querySelectorAll('[data-social]').forEach(function(e){e.onchange=function(){S[e.dataset.social+'Visible']=e.checked;save()}});
 v.querySelectorAll('input[type=url]').forEach(function(e){e.onchange=function(){var u=e.value.trim();if(u){try{var x=new URL(u);if(!/^https?:$/.test(x.protocol))throw Error()}catch(err){e.setCustomValidity('اكتب رابطًا كاملًا يبدأ بـ https://');e.reportValidity();return}}e.setCustomValidity('');S[e.dataset.k]=u;if(u){var key=e.dataset.k.replace(/Url$/,'');S[key+'Visible']=true;var toggle=v.querySelector('[data-social='+key+']');if(toggle)toggle.checked=true}save()};e.oninput=function(){e.setCustomValidity('')}});
 $("qf").onchange=async function(){if(!this.files[0])return;S.instapayQr=await shrink(this.files[0],700,.9);save();pInfo(v);decorate(v)};
}
function drawShipping(){var box=$('shippingSettings');if(!Array.isArray(S.shippingRates))S.shippingRates=[];
 box.innerHTML='<h2>شحن السلة، سعر كل محافظة</h2><p class="section-intro">الدفع عند الاستلام مع دفع الشحن مقدمًا كعربون. عدّل اسم المحافظة أو سعرها من الجدول، ثم اخرج من الحقل لحفظه. 0 يعني شحن مجاني لهذه المحافظة.</p><div class="shipping-table"><div class="shipping-table-head"><b>المحافظة</b><b>الشحن بالجنيه</b><span></span></div>'+S.shippingRates.map(function(r,i){return '<div class="shipping-rate"><input aria-label="اسم المحافظة" data-region="'+i+'" value="'+esc(r.name)+'"><input aria-label="سعر الشحن" type="number" min="0" step="0.01" data-rate="'+i+'" value="'+esc(r.price)+'"><button class="btn danger sm" data-delete-region="'+i+'">حذف</button></div>'}).join('')+'</div><button class="btn ghost sm" id="addRegion">إضافة محافظة أو منطقة</button>'+hint('كل صف يظهر في اختيار المحافظة أثناء الطلب. الاسم لازم يكون مختلفًا وغير فارغ.')+inp('حد الشحن المجاني، اختياري','freeShippingThreshold',S,'number');
 box.querySelectorAll('[data-region]').forEach(function(e){e.onchange=function(){var n=e.value.trim(),i=+e.dataset.region;if(!n||S.shippingRates.some(function(r,j){return i!==j&&r.name===n})){e.setCustomValidity('اسم المحافظة فارغ أو مكرر');e.reportValidity();return}e.setCustomValidity('');S.shippingRates[i].name=n;save()};e.oninput=function(){e.setCustomValidity('')}});
 box.querySelectorAll('[data-rate]').forEach(function(e){e.onchange=function(){var n=+e.value;if(!e.value||!Number.isFinite(n)||n<0){e.setCustomValidity('اكتب سعرًا لا يقل عن صفر');e.reportValidity();return}e.setCustomValidity('');S.shippingRates[+e.dataset.rate].price=n;save()};e.oninput=function(){e.setCustomValidity('')}});
 box.querySelectorAll('[data-delete-region]').forEach(function(e){e.onclick=function(){if(confirm('تحذف المحافظة من خيارات الشحن؟')){S.shippingRates.splice(+e.dataset.deleteRegion,1);save();draw()}}});
 $('addRegion').onclick=function(){var n=prompt('اسم المحافظة أو المنطقة الجديدة');if(!n||!n.trim())return;n=n.trim();if(S.shippingRates.some(function(r){return r.name===n})){alert('الاسم موجود بالفعل');return}S.shippingRates.push({name:n,price:100});save();draw()};
}
/* publish */
function pPublish(v){
  var g=JSON.parse(localStorage.getItem("rs_gh")||"{}");
  v.innerHTML='<div class="panel"><h2>النشر التلقائي (GitHub)</h2><div class="note">بعد الربط، أي حفظ بيتنشر لوحده ويظهر للزوار خلال دقايق. التوكن بيتخزن في متصفحك بس، ومش بيدخل في ملفات الموقع.</div>'+
  '<label>اسم الريبو (مثال: adel/dravo)</label><input id="g1" dir="ltr" value="'+esc(g.repo||"")+'"><label>الفرع</label><input id="g2" dir="ltr" value="'+esc(g.branch||"main")+'"><label>التوكن (Fine-grained، صلاحية Contents: Read and write)</label><input id="g3" type="password" dir="ltr" value="'+esc(g.token||"")+'" autocomplete="off">'+
  '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn" id="gs">حفظ الربط ونشر الآن</button><button class="btn ghost" id="gx">فصل الربط</button></div></div>'+
  '<div class="panel"><h2>نسخة احتياطية وتنزيل يدوي</h2><p class="section-intro">ينزّل بيانات المنتجات والإعدادات الحالية باسم data.js. احتفظ بها في مكان آمن، فهي تشمل بيانات الدخول للإدارة، لكنها لا تشمل توكن GitHub. لا يتضمن التنزيل ملفات تصميم الموقع.</p><button class="btn ghost" id="dl">تنزيل data.js وارفعه يدوي</button><h2 style="margin-top:20px">رجوع للنسخة المنشورة</h2><p class="section-intro">يمسح المسودة من هذا المتصفح فقط. نزّل نسخة احتياطية قبل المسح لو محتاج تحتفظ بتعديلاتك.</p><button class="btn ghost" id="rs">امسح المسودة وارجع لـ data.js المرفوع</button></div>';
  $("gs").onclick=function(){var r=$("g1").value.trim().replace(/^https?:\/\/github.com\//,"").replace(/\/$/,""),t=$("g3").value.trim();if(!/^[^\/\s]+\/[^\/\s]+$/.test(r)||!t){alert("اكتب اسم الريبو بالشكل user/repo والتوكن");return}
    localStorage.setItem("rs_gh",JSON.stringify({repo:r,branch:$("g2").value.trim()||"main",token:t}));publish()};
  $("gx").onclick=function(){localStorage.removeItem("rs_gh");pPublish(v);decorate(v)};
  $("dl").onclick=exportData;
  $("rs").onclick=function(){if(confirm("هتضيع التعديلات اللي ما اتنشرتش. متأكد؟")){localStorage.removeItem("rs_draft");location.reload()}};
}
function pPass(v){v.innerHTML='<div class="panel"><h2>بيانات الدخول</h2><label>اسم المستخدم</label><input id="nu" value="'+esc(S.adminUser)+'"><label>كلمة السر الجديدة</label><input type="password" id="n1"><button class="btn" id="cp" style="margin-top:10px">حفظ</button><p class="cat" style="margin-top:10px">بعد التغيير انشر data.js عشان تثبت.</p></div>';
  $("cp").onclick=async function(){var u=$("nu").value.trim(),p=$("n1").value;if(!u||p.length<8){alert("اكتب اسم مستخدم وكلمة سر 8 حروف على الأقل");return}S.adminUser=u;S.passHash=await hash(u,p);save();alert("تم")}}
if(sessionStorage.getItem("rs_in")&&S.passHash)start();else showLogin();
})();
