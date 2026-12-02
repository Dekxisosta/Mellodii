/* ===== Focus roll as a gacha machine (phase 8.2) =====
   Pull the crank: the capsules rattle, names shuffle, one capsule drops into the tray, pops open and
   reveals today's focus with a rarity. Uses the planner's saved pick (bkRl) so the old die and this
   machine never disagree. Reduced motion skips straight to the result. */
var gcFresh,gcBusy;
function GC_PRI(){return{high:"#e5537a",med:"#f0a020",low:"#2fa66a"}}
function GC_POS(){return[[42,40],[64,34],[84,46],[34,62],[56,58],[78,68],[46,80],[68,84],[90,64],[30,40]]}
function gcCol(x){if(x.k==="h"){var h=hbid(x.id);return h&&h.color||"var(--acc)"}var t=(S.tasks||[]).find(function(t){return t.id===x.id});return t&&GC_PRI()[t.pri]||"#6c7bd8"}
function gcRar(x){if(x.k==="h"){var h=hbid(x.id),c=h?streaks(h).cur:0;return c>=7?3:c>=2?2:1}
 var t=(S.tasks||[]).find(function(t){return t.id===x.id});if(!t)return 1;return t.pri==="high"||(t.due&&t.due<TODAY)?3:t.pri==="med"?2:1}
function GC_RN(){return["","Common","Rare","Super rare"]}
function gcSub(x){if(x.k==="h"){var h=hbid(x.id);if(!h)return"Habit";var c=streaks(h).cur;return(h.cat?esc(h.cat)+" · ":"")+(c?c+"-day streak, keep it alive":"start a streak today")}
 var t=(S.tasks||[]).find(function(t){return t.id===x.id});return t&&t.due?(t.due<TODAY?"Task · overdue since "+esc(t.due):t.due===TODAY?"Task · due today":"Task · due "+esc(t.due)):"Task"}
function gcIc(x,z){return x.ic?icon(x.ic,z):sv(x.k==="h"?"star":"check",z,2.4)}
function gcMachine(pool){var FIL=["var(--p2)","var(--p3)","var(--p4)","var(--p5)","var(--p1)"],src=pool.slice(0,10);if(pool.length)while(src.length<10)src.push({fill:FIL[src.length%5]});
 var caps=src.map(function(x,i){var p=GC_POS()[i],c=x.fill||gcCol(x);
  return`<g class="gcc${x.fill?" gcf":""}" style="--i:${i}" transform="translate(${p[0]} ${p[1]})"><g class="gci"><circle r="9" fill="#fff" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/><path d="M-9 0A9 9 0 0 1 9 0Z" fill="${c}"/><path d="M-9 0H9" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/><circle cx="-3.5" cy="-4" r="2" fill="#fff" opacity=".7"/></g></g>`}).join("");
 return`<svg class="gcsvg" viewBox="0 0 120 150" width="120" height="150" aria-hidden="true">
<ellipse cx="60" cy="146" rx="44" ry="4" fill="rgba(0,0,0,.08)"/>
<circle cx="60" cy="56" r="46" fill="color-mix(in srgb,var(--acc) 7%,var(--panel))" stroke="var(--line)" stroke-width="4"/>
<g class="gcglobe">${caps}</g>
<path d="M28 30a40 40 0 0 1 22-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>
<rect x="34" y="96" width="52" height="10" rx="4" fill="color-mix(in srgb,var(--acc) 70%,#000)"/>
<rect x="20" y="102" width="80" height="42" rx="12" fill="color-mix(in srgb,var(--acc) 72%,#000)"/>
<rect x="20" y="100" width="80" height="40" rx="12" fill="var(--acc)"/>
<rect x="30" y="108" width="16" height="10" rx="3" fill="color-mix(in srgb,var(--acc) 60%,#000)"/><path d="M38 110v6" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>
<rect x="48" y="122" width="26" height="16" rx="6" fill="color-mix(in srgb,var(--acc) 45%,#000)"/>
<g class="gccrank" transform="translate(84 116)"><g><rect x="-2.5" y="-15" width="5" height="15" rx="2.5" fill="#fff"/><circle cx="0" cy="-15" r="4.5" fill="#ffd34d" stroke="rgba(0,0,0,.2)"/></g><circle r="7" fill="#fff" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/></g>
</svg>`}
function bkGacha(R){if(!R||R.fk!==TODAY||bkTab!=="today"||bkOff!==0)return"";var it=bkItems(TODAY),pool=it.pend,all=pool.concat(it.done);if(!all.length)return"";
 var cur=bkRl&&bkRl.d===TODAY?all.find(function(x){return x.k===bkRl.k&&x.id===bkRl.id}):null,n=pool.length,res="",fr=gcFresh;gcFresh=false;
 var go=function(t){return`<button type="button" class="btn gcgo" data-groll="1">${sv("star",16,2.4)}${t}</button>`};
 if(cur&&!cur.on){var r=gcRar(cur),act=cur.k==="h"?`data-bkc="${cur.id}|${TODAY}"`:`data-fdone="${cur.id}"`;
  res=`<div class="gccard r${r}${fr?" rev":""}" style="--gcc:${gcCol(cur)}"><span class="gcrays" aria-hidden="true"></span><div class="gcrar"><span class="gcst">${"★".repeat(r)}<i>${"★".repeat(3-r)}</i></span>${GC_RN()[r]}</div><div class="gcnm"><span class="gcic">${gcIc(cur,22)}</span><b>${esc(cur.n)}</b></div><small class="gcsub">${gcSub(cur)}</small><div class="gcbt"><button type="button" class="btn" ${act}>${sv("check",15,3)}Mark done</button>${n>1?`<button type="button" class="btn ghost" data-groll="1">Pull again</button>`:""}</div></div>`}
 else if(n)res=`<div class="gcidle"><b>${cur?"Nice, "+esc(cur.n)+" is done.":"Not sure where to start?"}</b><p>${cur?"Pull the next capsule when you’re ready.":"Pull a capsule and do whatever comes out. "+n+" thing"+(n===1?"":"s")+" left today."}</p>${go(cur?"Pull the next one":"Pull a capsule")}</div>`;
 else res=`<div class="gcidle"><b>The machine is empty.</b><p>Everything on today’s page is done. Enjoy the rest of the day.</p></div>`;
 return`<section class="bks gch" id="gch"><h3>Focus roll <span class="tag">${n?n+" inside":"empty"}</span></h3><div class="gcm"><button type="button" class="gcmac" ${n?'data-groll="1"':"disabled"} aria-label="Turn the crank to pull a capsule">${gcMachine(pool)}<span class="gcdrop" aria-hidden="true"><i class="t"></i><i class="b"></i></span><span class="gcburst" aria-hidden="true"></span></button><div class="gcres" id="gcres" aria-live="polite">${res}</div></div></section>`}
function gcGo(){if(gcBusy)return;var pool=bkItems(TODAY).pend;if(!pool.length)return;
 var opts=pool.length>1&&bkRl?pool.filter(function(x){return!(x.k===bkRl.k&&x.id===bkRl.id)}):pool,pick=opts[Math.floor(Math.random()*opts.length)];
 var land=function(){bkRl={d:TODAY,k:pick.k,id:pick.id,f:1};try{localStorage.setItem("streaks-bkfocus",JSON.stringify(bkRl))}catch(e){}gcBusy=false;gcFresh=true;render();var c=document.querySelector("#gch .gccard .btn");if(c)c.focus({preventScroll:true})};
 var sec=document.getElementById("gch");gcBusy=true;
 if(!sec||matchMedia("(prefers-reduced-motion: reduce)").matches)return land();
 sec.querySelectorAll("[data-groll],[data-bkc],[data-fdone]").forEach(function(b){b.disabled=true});
 var res=document.getElementById("gcres"),drop=sec.querySelector(".gcdrop");drop.style.setProperty("--gcc",gcCol(pick));
 res.innerHTML=`<div class="gcroll"><small>Shuffling capsules…</small><b id="gcnm">${esc(pool[0].n)}</b></div>`;
 sec.classList.add("spin");
 var el=0,dl=60,ix=-1;(function step(){if(el>=1050){var n=document.getElementById("gcnm");if(n){n.textContent="…";n.parentNode.classList.add("hold")}return}
  var k;do{k=Math.floor(Math.random()*pool.length)}while(pool.length>1&&k===ix);ix=k;var n=document.getElementById("gcnm");if(n)n.textContent=pool[k].n;el+=dl;setTimeout(step,dl);dl*=1.12})();
 setTimeout(function(){sec.classList.add("drop")},1050);
 setTimeout(function(){sec.classList.add("open")},1650);
 setTimeout(land,2100)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-groll]");if(b&&!b.disabled){e.preventDefault();gcGo()}});

/* ===== Journal dressing: washi tape and stickers on the planner pages =====
   Pure decoration in a layer with pointer-events:none, placed in page corners and margins so nothing
   it overlaps ever stops a tap. Settings > Appearance can hide it (html[data-jdeco=off]). */
function JSTK(){return{
 star:'<svg viewBox="0 0 48 48"><path d="M24 4l6 12.5 13.6 2-9.8 9.6 2.3 13.6L24 35.3l-12.1 6.4 2.3-13.6-9.8-9.6 13.6-2z" fill="#ffc83d" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/><path d="M24 10l4.4 9.2 9.9 1.4" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></svg>',
 heart:'<svg viewBox="0 0 48 48"><path d="M24 42S6 31 6 18.5C6 12 11 7.5 16.5 7.5c3.6 0 6 1.9 7.5 4.3 1.5-2.4 3.9-4.3 7.5-4.3C37 7.5 42 12 42 18.5 42 31 24 42 24 42z" fill="#ff6b9a" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/><path d="M13 16c.6-2.4 2.4-4 4.6-4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75"/></svg>',
 flower:'<svg viewBox="0 0 48 48"><g stroke="#fff" stroke-width="4" paint-order="stroke"><circle cx="24" cy="12" r="8" fill="#9b8cff"/><circle cx="35.4" cy="20.3" r="8" fill="#9b8cff"/><circle cx="31" cy="33.7" r="8" fill="#9b8cff"/><circle cx="17" cy="33.7" r="8" fill="#9b8cff"/><circle cx="12.6" cy="20.3" r="8" fill="#9b8cff"/></g><circle cx="24" cy="24" r="7" fill="#ffd34d" stroke="#fff" stroke-width="2"/></svg>',
 smile:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19" fill="#5fd38d" stroke="#fff" stroke-width="4" paint-order="stroke"/><circle cx="17.5" cy="20" r="2.6" fill="#1d3b2a"/><circle cx="30.5" cy="20" r="2.6" fill="#1d3b2a"/><path d="M16 28c4.5 5 11.5 5 16 0" fill="none" stroke="#1d3b2a" stroke-width="3" stroke-linecap="round"/><circle cx="13" cy="26" r="2.6" fill="#ff8fb1" opacity=".7"/><circle cx="35" cy="26" r="2.6" fill="#ff8fb1" opacity=".7"/></svg>',
 cup:'<svg viewBox="0 0 48 48"><g stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><path d="M9 18h24v13a9 9 0 0 1-9 9h-6a9 9 0 0 1-9-9z" fill="#ffffff"/><path d="M33 21h3a5 5 0 0 1 0 10h-3" fill="none" stroke="#c9a37a" stroke-width="3.5"/></g><path d="M9 18h24v13a9 9 0 0 1-9 9h-6a9 9 0 0 1-9-9z" fill="#f4e4d0" stroke="#c9a37a" stroke-width="2.5"/><path d="M15 10c-1.5 2 1.5 3 0 5M21 8c-1.5 2 1.5 3 0 5M27 10c-1.5 2 1.5 3 0 5" fill="none" stroke="#c9a37a" stroke-width="2" stroke-linecap="round"/><path d="M17 27c2 1.5 6 1.5 8 0" stroke="#8a5a3c" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
 spark:'<svg viewBox="0 0 48 48"><path d="M24 4c1.6 9.5 6.5 14.4 16 16-9.5 1.6-14.4 6.5-16 16-1.6-9.5-6.5-14.4-16-16 9.5-1.6 14.4-6.5 16-16z" fill="#5ac8fa" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/></svg>'
}}
function jDeco(side){var t=function(c,cls){return`<i class="jtape ${cls}" style="--tc:${c}"></i>`},s=function(k,cls){return`<i class="jstk ${cls}">${JSTK()[k]}</i>`};
 return`<div class="jdeco" aria-hidden="true">${side==="l"?t("var(--ta,#ffb3c7)","jt1")+t("var(--tc,#b8e0d2)","jt2")+s("star","js1")+s("heart","js2")+s("cup","js3"):t("var(--tb,#c9c2ff)","jt3")+t("var(--td,#ffe08a)","jt4")+s("flower","js4")+s("smile","js5")+s("spark","js6")}</div>`}
