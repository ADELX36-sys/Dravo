(function(){var X=DRAVO,S=X.S,$=X.$;
 $("t").textContent=S.contactTitle;$("txt").textContent=S.contactText;
 $("wab").href=X.wa("السلام عليكم، عايز أستفسر عن منتجات "+X.NAME);
 $("cod").textContent=S.codNote||"متاح";$("pi").textContent=S.instapay;$("pv").textContent=S.vodafone;$("shipn").textContent=S.shippingNote;
 $("qr").src=S.instapayQr||"qr-instapay.jpg";
 $("cpi").onclick=function(){X.cp(S.instapay,this)};$("cpv").onclick=function(){X.cp(S.vodafone,this)};
})();
