(function(){var X=DRAVO,$=X.$;
 function render(){var L=X.favs().map(X.byId).filter(Boolean);
  $("grid").innerHTML=L.length?L.map(X.card).join(""):'<div class="empty" style="grid-column:1/-1"><h2>مفيش حاجة في المفضلة لسه</h2><p>دوس على القلب في أي منتج عشان يتحفظ هنا.</p><a class="btn" href="'+X.href("index.html")+'#shop">تسوق الآن</a></div>'}
 window.addEventListener("dravo-fav-change",render);render();
})();
