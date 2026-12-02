(function(){
 function pos(){var m=document.getElementById("mw");if(m)document.documentElement.style.setProperty("--gsu-l",Math.round(m.getBoundingClientRect().left+(innerWidth<=600?14:20))+"px")}
 function shut(){if(!gsuOpen)return;gsuOpen=false;var w=document.querySelector(".gsu-fab-w");if(w){w.classList.remove("open");var b=w.querySelector(".gsu-fab");if(b)b.setAttribute("aria-expanded","false")}}
 pos();addEventListener("resize",pos);
 try{var m=document.getElementById("mw");if(m)new ResizeObserver(pos).observe(m)}catch(e){}
 document.addEventListener("click",function(e){if(!gsuOpen)return;var t=e.target;if(t.closest&&(t.closest(".gsu-fab-w")||t.closest(".gsu-wel")))return;shut()},true);
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&gsuOpen&&!document.querySelector(".gsu-wel")){shut();var b=document.querySelector(".gsu-fab");if(b)b.focus()}});
})();
