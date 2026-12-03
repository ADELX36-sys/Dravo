/* Defaults merged into settings only where the store data leaves a field empty. */
window.DRAVO_DEFAULTS=window.DRAVO_DEFAULTS||{};
/* DRAVO palette: warm off-white + black + vermilion. Applied in memory only while the saved store colors are still the five old factory colors (never touches data.js, never overrides colors he picked). */
(function(){try{var S=window.STORE_DATA&&window.STORE_DATA.settings;if(!S)return;
var OLD={primary:"#7c3aed",accent:"#f59e0b",bg:"#0f0b1e",card:"#1a1433",text:"#f5f3ff"},NEW={primary:"#111111",accent:"#e8410c",bg:"#f5f0e8",card:"#ffffff",text:"#141414"};
var same=Object.keys(OLD).every(function(k){return String(S[k]||"").toLowerCase()===OLD[k]});
if(same)Object.assign(S,NEW);
var LIGHTP=String(S.bg).toLowerCase()===NEW.bg;
window.DRAVO_PALETTE=NEW;
var st=document.createElement("style");st.textContent=".ann{background:var(--accent);color:var(--accent-ink,#fff)}";if(LIGHTP)st.textContent+=":root{--muted:#6b6256}.hero p,.teaser p,.prose{color:#4a4338}.section-intro{color:#6b6256}.chip.on{color:#fff}.fav-btn{background:#ffffffe6;color:#141414;border-color:#00000033}.fav-btn.on{color:#ff3b5c}header,.card,.perk,.teaser,.nav,.order-card,.oc,.list-item{border-color:#0000001c!important}input,textarea,select{border-color:#00000033}";document.head.appendChild(st)}catch(e){}})();
