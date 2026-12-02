/* ===== Dialogs: Basics / Advanced tabs (phase 8.2b) =====
   Long forms keep only what you need to save something on the first tab. Extras move to an
   Advanced tab, which shows a dot when it already holds something (milestones, a reminder, a note...).
   Every dialog opens on Basics again. The element order and ids stay the same, so the existing
   open/save code is untouched. */
function dlgTabs(id,advIds,hasAdv){var d=document.getElementById(id);if(!d||d.dataset.tabs)return;d.dataset.tabs="1";
 var h=d.querySelector("h2"),act=[...d.children].filter(function(c){return c.classList.contains("row")}).pop();if(!h||!act)return;
 var adv=document.createElement("div"),bas=document.createElement("div");adv.className="dpane dadv";bas.className="dpane dbas";
 adv.id=id+"-adv";bas.id=id+"-bas";adv.setAttribute("role","tabpanel");bas.setAttribute("role","tabpanel");
 var tb=document.createElement("div");tb.className="dtb";tb.setAttribute("role","tablist");tb.setAttribute("aria-label","Form sections");
 tb.innerHTML='<button type="button" role="tab" data-dt="b" aria-selected="true" aria-controls="'+bas.id+'">Basics</button><button type="button" role="tab" data-dt="a" aria-selected="false" aria-controls="'+adv.id+'">Advanced<i class="dtdot" hidden></i></button>';
 var kids=[...d.children].filter(function(c){return c!==h&&c!==act});
 var inAdv=function(c){return advIds.some(function(s){return c.matches(s)||c.querySelector(s)||(c.tagName==="LABEL"&&s==="#"+c.htmlFor)})};
 h.after(tb);tb.after(bas);bas.after(adv);
 kids.forEach(function(c){if(c.id&&/err$/.test(c.id))return;(inAdv(c)?adv:bas).appendChild(c)});
 var err=d.querySelector('[id$="err"]');if(err)adv.after(err);
 var set=function(a){d.classList.toggle("adv",a);tb.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-selected",String((b.dataset.dt==="a")===a))})};
 tb.addEventListener("click",function(e){var b=e.target.closest("[data-dt]");if(b)set(b.dataset.dt==="a")});
 tb.addEventListener("keydown",function(e){if(e.key==="ArrowLeft"||e.key==="ArrowRight"){var a=!d.classList.contains("adv");set(a);tb.querySelector('[data-dt="'+(a?"a":"b")+'"]').focus();e.preventDefault()}});
 var dot=tb.querySelector(".dtdot"),refresh=function(){try{dot.hidden=!hasAdv()}catch(e){dot.hidden=true}};
 new MutationObserver(function(){if(d.open){set(false);setTimeout(refresh,0)}}).observe(d,{attributes:true,attributeFilter:["open"]});
 d.addEventListener("change",refresh);d.addEventListener("click",function(e){if(e.target.closest(".dadv"))setTimeout(refresh,0)})}
(function(){
 var num=function(id){var e=document.getElementById(id);return e?parseInt(e.textContent,10)||0:0},val=function(id){var e=document.getElementById(id);return e?e.value:""},idx=function(id){var e=document.getElementById(id);return e?e.selectedIndex:0};
 /* goal: name, why, date and colour first; icon, milestones and links under Advanced */
 dlgTabs("gdlg",["#gil",".stpw","#gmn2","#gmp","#gma2","#ghn","#ghp","#gtn","#gtp","#gdnote"],function(){return num("gmn2")+num("ghn")+num("gtn")>0||document.querySelectorAll("#gmp input").length>0});
 /* countdown: type, name, date and time first; colour, repeat, reminder and note under Advanced */
 var c=document.getElementById("cdfc");if(c&&c.parentNode&&c.parentNode.parentNode&&c.parentNode.parentNode.classList.contains("g2")){var w=document.createElement("div");w.className="cdcw";c.parentNode.parentNode.after(w);w.appendChild(c.parentNode)}
 dlgTabs("cddlg",[".cdcw","#cdfrp","#cdfrm","#cdfno"],function(){return idx("cdfrm")>0||idx("cdfrp")>0||!!val("cdfno").trim()});
})();
