(function(){var X=DRAVO,S=X.S,$=X.$,esc=X.esc;
 $("t").textContent=S.aboutTitle;
 var lines=String(S.aboutText).split("\n").filter(Boolean),html='',list=false;
 lines.forEach(function(l){var isBullet=/^(🔥|✨|💰|📲)/u.test(l);if(isBullet&&!list){html+='<ul class="about-list">';list=true}if(!isBullet&&list){html+='</ul>';list=false}
 if(isBullet){var i=l.indexOf(':');html+='<li><b>'+esc(l.slice(0,i+1))+'</b>'+esc(l.slice(i+1))+'</li>'}else html+='<p'+(l.indexOf('Wear Your Identity.')>=0?' class="about-tagline"':'')+'>'+esc(l)+'</p>'});
 if(list)html+='</ul>';$("txt").innerHTML=html;
 $("perks").innerHTML=String(S.aboutHighlights||'').split("|").map(function(s){return s.trim()}).filter(Boolean).map(function(s){return '<div class="perk"><b>'+esc(s)+'</b></div>'}).join("");
 $("go").href=X.href("index.html")+"#shop";$("go").textContent=S.aboutCta||"شوف المنتجات";
})();
