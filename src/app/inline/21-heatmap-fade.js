/* heatmaps have no scrollbar: fade the edges that still have more behind them, and let a mouse drag them sideways */
(()=>{let q=0;const upd=h=>{const m=h.scrollWidth-h.clientWidth;h.classList.toggle("sl",m>1&&h.scrollLeft>1);h.classList.toggle("sr",m>1&&h.scrollLeft<m-1)};
const all=()=>document.querySelectorAll(".heat").forEach(upd);
const run=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;all()})};
document.addEventListener("scroll",e=>{if(e.target.classList&&e.target.classList.contains("heat"))upd(e.target)},true);
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});addEventListener("resize",run);addEventListener("load",run);run();
let d=null;
document.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button!==0)return;const h=e.target.closest&&e.target.closest(".heat");if(!h||h.scrollWidth<=h.clientWidth)return;d={h:h,x:e.clientX,l:h.scrollLeft,m:false}});
document.addEventListener("pointermove",e=>{if(!d)return;const dx=e.clientX-d.x;if(!d.m&&Math.abs(dx)>4){d.m=true;d.h.classList.add("drag")}if(d.m)d.h.scrollLeft=d.l-dx});
const end=()=>{if(d){d.h.classList.remove("drag");d=null}};addEventListener("pointerup",end);addEventListener("pointercancel",end)})();
