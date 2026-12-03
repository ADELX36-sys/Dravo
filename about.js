(function(){var X=DRAVO,S=X.S,$=X.$,esc=X.esc,t=X.t;
 $("t").textContent=S.aboutTitle||t("navAbout");
 var lines=String(S.aboutText||"").split("\n").map(function(l){return l.trim()}).filter(Boolean);
 $("txt").innerHTML=lines.map(function(l){return "<p>"+esc(l)+"</p>"}).join("");
 $("perks").innerHTML=[[t("perkCod"),S.codNote||t("available")],[t("perkShip"),S.shippingNote],[t("perkOrder"),t("perkOrderVal")]].map(function(p){return '<div class="perk"><b>'+esc(p[0])+'</b><span>'+esc(p[1])+'</span></div>'}).join("");
 $("go").href=X.href("index.html")+"#shop";
})();
