(function(){
 var mq=matchMedia("(max-width:600px)");
 function segEnd(g){g.classList.toggle("end",g.scrollLeft+g.clientWidth>=g.scrollWidth-2);g.classList.toggle("st",g.scrollLeft>2)}
 function fix(){var m=document.getElementById("main");if(!m)return;
  var cal=false;try{cal=view==="tasks"&&S.tlay==="cal"&&tview()==="board"&&!S.adhd}catch(e){}
  m.classList.toggle("tl-cal",cal);var tp=false;try{tp=view==="tasks"}catch(e){}m.classList.toggle("tl-pg",tp);var cb=m.querySelector("[data-tclear]");if(cb){cb.setAttribute("aria-label","Clear done tasks");cb.title="Clear done tasks"}var so=m.querySelector("#tsort");if(so)so.title="Sort tasks";
  var g=m.querySelector('.jseg[aria-label="Board layout"]');
  if(g){if(cal&&mq.matches){var w=m.querySelector(".twn,.twm");if(w&&w.nextElementSibling!==g)w.after(g)}
   if(!g._sc){g._sc=1;g.addEventListener("scroll",function(){segEnd(g)},{passive:true})}segEnd(g);
   }}
 var _r=window.render,lk="",lsc=0;
 function bkey(){try{return view==="tasks"?[S.tlay,tview(),typeof twOff!=="undefined"?twOff:0].join("|"):""}catch(e){return""}}
 function sets(el,v){var sn=el.style.scrollSnapType;el.style.scrollSnapType="none";el.scrollLeft=v;el.style.scrollSnapType=sn}
 window.render=function(){var m0=document.getElementById("main"),c0=m0&&m0.querySelector(".kb,.twg"),k0=bkey(),v0=c0?c0.scrollLeft:null,r=_r.apply(this,arguments);fix();
  try{var c=document.querySelector("#tbody .kb,#tbody .twg"),k=bkey();
   if(c&&mq.matches){if(k&&k===k0&&v0!=null)sets(c,v0);
    else if(S.tlay==="week"){var t=c.querySelector(".twt");if(t)sets(c,Math.max(0,t.offsetLeft-(parseFloat(getComputedStyle(document.getElementById("main")).getPropertyValue("--mpx"))||18)))}}}catch(e){}
  return r};
 try{mq.addEventListener("change",function(){if(typeof view!=="undefined"&&view==="tasks")render()})}catch(e){}
 fix();
})();
