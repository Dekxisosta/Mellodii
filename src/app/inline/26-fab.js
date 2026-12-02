(function(){
 function closeFab(keep){document.querySelectorAll("details.wfab[open]").forEach(function(d){if(d!==keep)d.removeAttribute("open")})}
 document.addEventListener("click",function(e){closeFab(e.target.closest?e.target.closest("details.wfab"):null)},true);
 document.addEventListener("keydown",function(e){if(e.key==="Escape")closeFab(null)});
 try{matchMedia("(max-width:820px),(pointer:coarse) and (max-width:1100px)").addEventListener("change",function(){if(view==="write"&&wv==="edit")render()})}catch(x){}
 document.addEventListener("pointerdown",function(e){var d=document.querySelector(".wdd[open]");if(d&&e.target.closest&&!e.target.closest(".wdd"))d.open=false},true);
 document.addEventListener("toggle",function(e){var t=e.target;if(t&&t.classList&&(t.classList.contains("wopts")||t.classList.contains("wdd")))wOptsOpen=t.open},true);
 try{matchMedia("(max-width:820px),(pointer:coarse) and (max-width:1100px)").addEventListener("change",function(){if(typeof view!=="undefined"&&view==="write")render()})}catch(e){}
 /* in the editor the bar's results show in the Library sheet, so open it */
 document.addEventListener("focusin",function(e){
  var t=e.target;if(!t||t.id!=="wqm"||typeof wv==="undefined"||wv!=="edit")return;
  var b=document.querySelector(".wlibt");if(!b)return;
  t.blur();b.click();
  setTimeout(function(){var q=document.getElementById("wq");if(q)q.focus()},60)});
})();
