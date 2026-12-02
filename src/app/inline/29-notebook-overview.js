/* Notebook overview setting: cards in a row.
   Saved value 1-5 is a fixed count, 0 is Flexible (as many as fit). Flexible is also the default when nothing is saved yet. Every screen size caps it:
   phones (<=600px) 2, tablets (601-1024px) 4, desktops (>1024px) 5. */
(function(){
 var u=null;try{u=JSON.parse(localStorage.getItem("streaks-ui")||"null")}catch(e){}
 UI.nbov=u&&Number.isInteger(u.nbov)&&u.nbov>=0&&u.nbov<=5?u.nbov:0;
 function cap(){var w=innerWidth;return w<=600?2:w<=1024?4:5}
 window.nbCap=cap;
 window.nbCols=function(w){
  var c=cap(),v=UI.nbov;
  if(v>0)return Math.min(v,c);
  var ph=innerWidth<=600,GAP=ph?10:14,MIN=ph?200:240; /* phones: 200px minimum keeps Flexible at one comfortable column in portrait; 2 is still available as a fixed choice */
  w=w||(document.getElementById("wgrid")||{}).clientWidth||innerWidth;
  return Math.max(1,Math.min(c,Math.floor((w+GAP)/(MIN+GAP))))};
 function paint(){
  var c=cap(),n=window.nbCols(),v=UI.nbov;
  document.documentElement.dataset.nbn=n;
  document.querySelectorAll("#unbov [data-nbov]").forEach(function(b){
   var k=+b.dataset.nbov,on=k===v;
   b.classList.toggle("ghost",!on);b.setAttribute("aria-pressed",on);
   b.disabled=k>c;b.title=k>c?"Not available at this screen size (max "+c+")":(k===0?"Fit as many cards as the width allows":"")});
  var t=document.getElementById("unbovn");
  if(t)t.textContent=(v===0?"Flexible: ":"")+"Showing "+n+" in a row on this screen"+(v>c?" ("+v+" is too many here, so it is capped at "+c+")":"")+"."}
 var box=document.getElementById("unbov");
 if(box)box.addEventListener("click",function(e){var b=e.target.closest("[data-nbov]");if(!b||b.disabled)return;UI.nbov=+b.dataset.nbov;saveUI();paint();render()});
 paint();
 var rq=0;addEventListener("resize",function(){if(rq)return;rq=requestAnimationFrame(function(){rq=0;paint()})});
 /* bottom fade only while there is more to scroll to */
 var q=0;function fade(){q=0;var g=document.getElementById("wgrid");if(g)g.classList.toggle("more",g.scrollHeight-g.scrollTop-g.clientHeight>4)}
 function soon(){if(!q)q=requestAnimationFrame(fade)}
 document.addEventListener("scroll",soon,true);addEventListener("resize",soon);
 new MutationObserver(soon).observe(document.getElementById("main"),{childList:true,subtree:true});
 soon();
})();
