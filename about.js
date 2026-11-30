(function(){var X=DRAVO,S=X.S,$=X.$,esc=X.esc;
 $("t").textContent=S.aboutTitle;
 $("txt").innerHTML=String(S.aboutText).split("\n").filter(Boolean).map(function(l){return "<p>"+esc(l)+"</p>"}).join("");
 $("perks").innerHTML=String(S.aboutHighlights).split("|").map(function(s){return s.trim()}).filter(Boolean).map(function(s){return '<div class="perk"><b>'+esc(s)+'</b></div>'}).join("");
 $("go").href=X.href("index.html")+"#shop";
})();
