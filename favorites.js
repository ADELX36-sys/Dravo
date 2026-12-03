(function(){var X=DRAVO,$=X.$,t=X.t;
 function render(){var L=X.favs().map(X.byId).filter(Boolean);
  $("grid").innerHTML=L.length?L.map(X.card).join(""):'<div class="empty" style="grid-column:1/-1"><h2>'+t('emptyFavH')+'</h2><p>'+t('emptyFavP')+'</p><a class="btn" href="'+X.href("index.html")+'#shop">'+t('shopNow')+'</a></div>'}
 window.addEventListener("dravo-fav-change",render);render();
})();
