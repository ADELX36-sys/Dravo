/* Defaults merged into settings only where the store data leaves a field empty. */
window.DRAVO_DEFAULTS=window.DRAVO_DEFAULTS||{};
/* DRAVO palette: warm off-white + black + electric blue. Applied in memory only while the saved store colors are still the five old factory colors (never touches data.js, never overrides colors he picked). */
(function(){try{var S=window.STORE_DATA&&window.STORE_DATA.settings;if(!S)return;
var OLD={primary:"#7c3aed",accent:"#f59e0b",bg:"#0f0b1e",card:"#1a1433",text:"#f5f3ff"},NEW={primary:"#111111",accent:"#1f5cff",bg:"#f5f0e8",card:"#ffffff",text:"#141414"};
var same=Object.keys(OLD).every(function(k){return String(S[k]||"").toLowerCase()===OLD[k]});
if(same)Object.assign(S,NEW);else if(String(S.accent).toLowerCase()==="#e8410c"&&String(S.bg).toLowerCase()===NEW.bg)S.accent=NEW.accent;
var LIGHTP=String(S.bg).toLowerCase()===NEW.bg;
window.DRAVO_PALETTE=NEW;
var st=document.createElement("style");st.textContent=".ann{background:var(--accent);color:var(--accent-ink,#fff)}";if(LIGHTP)st.textContent+=":root{--muted:#6b6256}.hero p,.teaser p,.prose{color:#4a4338}.section-intro{color:#6b6256}.chip.on{color:#fff}.fav-btn{background:#ffffffe6;color:#141414;border-color:#00000033}.fav-btn.on{color:#ff3b5c}header,.card,.perk,.teaser,.nav,.order-card,.oc,.list-item{border-color:#0000001c!important}input,textarea,select{border-color:#00000033}";document.head.appendChild(st)}catch(e){}})();

/* Site-wide safety: hide a missing Instapay QR image instead of showing a broken icon; add a favicon. */
(function(){try{document.addEventListener("error",function(e){var i=e.target;if(i&&i.tagName==="IMG"&&(i.classList.contains("qr")||i.id==="qr")&&!i.dataset.gone){i.dataset.gone="1";i.style.display="none"}},true);
if(!document.querySelector('link[rel~="icon"]')){var l=document.createElement("link");l.rel="icon";l.href="data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='#111'/><text x='32' y='45' font-size='38' font-weight='900' text-anchor='middle' fill='#1f5cff' font-family='Arial,sans-serif'>D</text></svg>");document.head.appendChild(l)}}catch(e){}})();

/* English texts for store content. Runs only for visitors in English (never in the admin). Order: his own English field (*_en) wins, then the built-in translation of his current texts, then the Arabic original. data.js is never changed. */
(function(){try{
if(/admin(\.html)?$/.test(location.pathname))return;
if(localStorage.getItem("dravo_lang_v1")==="ar")return;
var D=window.STORE_DATA;if(!D||!D.settings)return;var S=D.settings;
var TR={"تيشيرت Basic اسود":"Basic Black T-shirt","تيشيرت بولو اسود":"Black Polo T-shirt","تيشيرت أوفر سايز أسود":"Black Oversized T-shirt","هودي اسود":"Black Hoodie","بنطلون كارجو اسود":"Black Cargo Pants","جاكيت جينز ازرق":"Blue Denim Jacket",
"تيشيرت قطن 100%":"100% cotton t-shirt","تيشيرت بولو قطن 100%":"100% cotton polo t-shirt","قطن 100%، قصة واسعة مريحة.":"100% cotton, relaxed oversized fit.","خامة تقيلة وداخل مبطن.":"Heavy fabric with a soft lined interior.","جيوب جانبية وقصة عملية.":"Side cargo pockets and a practical fit.","جينز ثقيل بتصميم كلاسيك.":"Heavyweight denim with a classic design.",
"تيشيرتات":"T-shirts","هوديز":"Hoodies","بناطيل":"Pants","جاكيتات":"Jackets","شورتات":"Shorts","اكسسوارات":"Accessories","إكسسوارات":"Accessories","إكسسوار":"Accessory","كاب":"Cap","كابات":"Caps",
"ستايل عصري بأسعار تنافسية🔥":"Modern style at competitive prices 🔥","خليك مختلف، والباقي مجرد تقليد. 🔥":"Be different, the rest is just imitation. 🔥","تشكيلة جديدة كل أسبوع، والطلب بضغطة زر":"New pieces every week, order with one tap",
"استمتع بأقوى العروض والخصومات على منتجاتنا بخصومات تصل إلى 50%!":"Enjoy our best offers, with discounts up to 50% off!","الشحن لكل المحافظات، والتفاصيل واتساب":"We ship to all governorates, details on WhatsApp","متاح":"Available",
"عن DRAVO":"About DRAVO","تواصل معنا":"Contact us","عندك سؤال عن مقاس أو طلب؟ كلمنا على واتساب وهنرد عليك.":"Have a question about a size or an order? Message us on WhatsApp and we will get back to you.","اختار ستايلك، وخلّي حضورك يتكلم.":"Pick your style and let your presence speak.",
"مش مجرد لبس... دي هويتك، وده ستايلك.":"It is not just clothes... it is your identity, and your style.",
"في DRAVO بنؤمن إن الأناقة مش محتاجة تكون غالية، وإن كل شخص يستحق يعبّر عن نفسه بستايل يميّزه.":"At DRAVO we believe elegance does not have to be expensive, and everyone deserves to express themselves with a style that sets them apart.",
"علشان كده بنقدملك مجموعة مختارة من الملابس العصرية اللي بتجمع بين التصميم المميز، الجودة، والأسعار المناسبة.":"That is why we bring you a selected range of modern clothing that combines distinctive design, quality and fair prices.",
"بنحرص دايمًا على تجديد تشكيلتنا وإضافة قطع جديدة تواكب أحدث صيحات الموضة، علشان تلاقي دايمًا اللوك اللي يشبهك.":"We keep refreshing our collection with new pieces that follow the latest trends, so you can always find the look that fits you.",
"ليه تختار DRAVO؟":"Why choose DRAVO?",
"🔥 ستايل يميّزك: تصميمات عصرية تناسب ذوقك وشخصيتك.":"🔥 A style that sets you apart: modern designs that suit your taste and personality.",
"✨ اختيارات مميزة: تشكيلة متنوعة لكل يوم ولكل مناسبة.":"✨ Great choices: a varied range for every day and every occasion.",
"💰 أسعار تناسبك: أناقة وشياكة من غير ما تدفع أكتر.":"💰 Prices that suit you: look sharp without paying more.",
"📲 طلب بكل سهولة: اختار القطعة اللي عجبتك واطلبها مباشرة عن طريق واتساب.":"📲 Easy ordering: pick the piece you like and order it directly on WhatsApp.",
"DRAVO — Wear Your Identity.":"DRAVO — Wear Your Identity."};
function pick(o,k){var e=o[k+"_en"];if(typeof e==="string"&&e.trim())return e;var v=o[k];if(typeof v!=="string")return v;if(TR[v])return TR[v];return v}
function lines(o,k){var e=o[k+"_en"];if(typeof e==="string"&&e.trim())return e;var v=o[k];if(typeof v!=="string")return v;return v.split("\n").map(function(l){var t=l.trim();return TR[t]||l}).join("\n")}
var cmap={};(D.products||[]).forEach(function(p){if(p.category&&p.category_en&&String(p.category_en).trim())cmap[p.category]=String(p.category_en).trim()});
function cat(c){return cmap[c]||TR[c]||c}
["tagline","wardrobeSign","heroTitle","heroSub","announcement","shippingNote","codNote","aboutTitle","aboutCta","contactTitle","contactText"].forEach(function(k){if(S[k]!=null)S[k]=pick(S,k)});
if(S.aboutText!=null)S.aboutText=lines(S,"aboutText");
if(Array.isArray(S.categories))S.categories=S.categories.map(cat);
(D.products||[]).forEach(function(p){p._ar=[p.name,p.category,p.desc,p.caption].join(" ");["name","desc","caption"].forEach(function(k){if(p[k]!=null)p[k]=pick(p,k)});if(p.category)p.category=cat(p.category)});
var st2=document.createElement("style");st2.textContent=".st-name,.st-cap,.st-desc,.pinfo h1,.pinfo p,.info h3,.info p,.card h3,.hname,.hcap{unicode-bidi:plaintext}.st-name,.st-cap,.st-desc,.pinfo h1,.pinfo p{text-align:start}";document.head.appendChild(st2);
}catch(e){}})();

/* rail-19: no red anywhere, blue instead */
(function(){var s=document.createElement('style');s.textContent='.btn.danger,.badge.so,.thumbs button,.fav-header span{background:#0b2a7a!important;color:#fff!important}.fav-btn.on,.st-fav .fav-btn.inline.on,.fav-btn:hover{color:#1f5cff!important;border-color:#1f5cff!important}.fav-btn.on svg{fill:#1f5cff!important}.hint,.cart-remove,.cart-error,.sz-hint{color:#8fb0ff!important}html[data-theme=light] .cart-remove,html[data-theme=light] .cart-error,html[data-theme=light] .hint,html[data-theme=light] .sz-hint{color:#1d4ed8!important}.st-sizes.req [data-sz]{border-color:#1f5cff!important}.st-sizes.req{outline-color:#1f5cff!important}.low-stock{background:#1f5cff22!important;color:#4a7dff!important;border-color:#1f5cff55!important}html[data-theme=light] .low-stock{color:#1d4ed8!important;background:#1f5cff1a!important}.tg i,.st-badge .htt i{color:#1f5cff!important}.admin-page .chip.on{background:#1f5cff28!important;color:#dbe6ff!important;box-shadow:inset -3px 0 #1f5cff!important}#lerr{color:#6f9bff!important}';document.head.appendChild(s)})();
