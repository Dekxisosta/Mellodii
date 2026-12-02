/* Planner cover colour + binding (stored in the same UI settings as everything else) */
(function(){
 var C=["off","accent","brown","black","burgundy","forest","tan"],B=["none","rings","yarn"],u=null;
 try{u=JSON.parse(localStorage.getItem("streaks-ui")||"null")}catch(e){}
 UI.bkc=u&&C.indexOf(u.bkc)>-1?u.bkc:"accent";
 UI.bkb=u&&B.indexOf(u.bkb)>-1?u.bkb:"none";
 UI.bkm=!(u&&u.bkm===false);
 UI.jdeco=!(u&&u.jdeco===false);
 function paint(){var r=document.documentElement,a=document.getElementById("ubkc"),b=document.getElementById("ubkb"),m=document.getElementById("ubkm");
  r.dataset.bkc=UI.bkc;r.dataset.bkb=UI.bkb;UI.bkm?delete r.dataset.bkm:r.dataset.bkm="off";if(a)a.value=UI.bkc;if(b)b.value=UI.bkb;if(m)m.checked=UI.bkm;UI.jdeco?delete r.dataset.jdeco:r.dataset.jdeco="off";var j=document.getElementById("ujdeco");if(j)j.checked=UI.jdeco}
 var m=document.getElementById("ubkm"),jd=document.getElementById("ujdeco");
 if(jd)jd.addEventListener("change",function(){UI.jdeco=jd.checked;saveUI();paint()});
 if(m)m.addEventListener("change",function(){UI.bkm=m.checked;saveUI();paint()});
 var a=document.getElementById("ubkc"),b=document.getElementById("ubkb");
 if(a)a.addEventListener("change",function(){UI.bkc=C.indexOf(a.value)>-1?a.value:"accent";saveUI();paint()});
 if(b)b.addEventListener("change",function(){UI.bkb=B.indexOf(b.value)>-1?b.value:"none";saveUI();paint()});
 paint();
})();
