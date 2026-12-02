/* profile page: click the avatar to add or edit the picture */
(function(){
 function g(i){return document.getElementById(i)}
 function open(){
  if(!S.profile.pic){pavCard=true;g("ppf").click();return}
  g("avdl").hidden=false;g("avdlg").showModal()}
 document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-pav]");if(!a)return;e.preventDefault();open()});
 document.addEventListener("keydown",function(e){if(e.key!=="Enter"&&e.key!==" ")return;var a=e.target.closest&&e.target.closest("[data-pav]");if(!a||e.target!==a)return;e.preventDefault();open()});
 g("avx").onclick=function(){g("avdlg").close()};
 g("avrep").onclick=function(){g("avdlg").close();pavCard=true;g("ppf").click()};
 g("avpos").onclick=function(){g("avdlg").close();rpOpen("avatar","card")};
 g("avfr").onclick=function(){g("avdlg").close();openProf();try{secPick(g("pnav"),g("pbody"),"psec-id")}catch(x){}};
 g("avdl").onclick=function(){if(S.profile.pic)dlImg(S.profile.pic,((S.profile.name||"").trim()||"profile")+"-picture");g("avdlg").close()};
 g("avrm").onclick=function(){S.profile.pic="";S.profile.picPos=null;save();g("avdlg").close();render()};
})();
/* profile editor: drag the preview to move the picture or the frame, plus sliders */
(function(){
 var mode="pic",dr=null,movedAt=0;
 function g(i){return document.getElementById(i)}
 function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
 function setMode(m){mode=m;document.querySelectorAll("#padj [data-adj]").forEach(function(b){b.classList.toggle("ghost",b.dataset.adj!==m)});var w=g("ppw");if(w)w.dataset.adj=m}
 window.ppSync=function(){try{
  var hasP=!!pdat,hasF=!!pfr,pp=pnorm(pdatPos),f=frNorm(pfT);
  if(mode==="pic"&&!hasP&&hasF)setMode("frame");if(mode==="frame"&&!hasF&&hasP)setMode("pic");
  var zb=g("ppzbox");if(zb)zb.hidden=!hasP;var fa=g("pfadj");if(fa)fa.hidden=!hasF;
  var set=function(id,v,t){var e=g(id);if(e&&document.activeElement!==e)e.value=v;var l=g(id+"v");if(l)l.textContent=t};
  set("ppz",Math.round(pp.z*100),Math.round(pp.z*100)+"%");
  set("pfs",Math.round(f.s*100),Math.round(f.s*100)+"%");
  set("pfx",Math.round(f.x),(f.x>0?"+":"")+Math.round(f.x));
  set("pfy",Math.round(f.y),(f.y>0?"+":"")+Math.round(f.y));
  var w=g("ppw");if(w&&!w.dataset.adj)w.dataset.adj=mode;
 }catch(e){}};
 document.addEventListener("pointerdown",function(e){var w=e.target.closest&&e.target.closest("#ppw");if(!w||e.button>0)return;
  if(mode==="pic"&&!pdat)return;if(mode==="frame"&&!pfr)return;
  var r=w.getBoundingClientRect();dr={x:e.clientX,y:e.clientY,w:Math.max(40,r.width),p:pnorm(pdatPos),f:frNorm(pfT),id:e.pointerId,moved:false};
  try{w.setPointerCapture(e.pointerId)}catch(x){}w.classList.add("drag");e.preventDefault()});
 document.addEventListener("pointermove",function(e){if(!dr||e.pointerId!==dr.id)return;
  var dx=e.clientX-dr.x,dy=e.clientY-dr.y;if(Math.abs(dx)+Math.abs(dy)>2)dr.moved=true;
  if(mode==="pic"){pdatPos={x:clamp(dr.p.x-dx/dr.w*100,0,100),y:clamp(dr.p.y-dy/dr.w*100,0,100),z:dr.p.z};drawPp()}
  else{pfT={s:dr.f.s,x:clamp(dr.f.x+dx/dr.w*100,-50,50),y:clamp(dr.f.y+dy/dr.w*100,-50,50)};drawFrame()}});
 function end(e){if(!dr||(e&&e.pointerId!==dr.id))return;if(dr.moved)movedAt=Date.now();var w=g("ppw");if(w)w.classList.remove("drag");dr=null}
 document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end);
 document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-adj]");if(a&&a.closest("#padj")){setMode(a.dataset.adj);return}
  if(e.target.closest&&e.target.closest("#pfreset")){pfT=frNorm();drawFrame();return}
  if(Date.now()-movedAt<250&&e.target.closest&&e.target.closest("#ppw")){e.stopPropagation()}},true);
 document.addEventListener("input",function(e){var id=e.target&&e.target.id;if(!id)return;var v=+e.target.value;
  if(id==="ppz"){var p=pnorm(pdatPos);pdatPos={x:p.x,y:p.y,z:clamp(v/100,1,3)};drawPp()}
  else if(id==="pfs"||id==="pfx"||id==="pfy"){var f=frNorm(pfT);if(id==="pfs")f.s=clamp(v/100,.5,2);if(id==="pfx")f.x=clamp(v,-50,50);if(id==="pfy")f.y=clamp(v,-50,50);pfT=f;drawFrame()}});
 var d=g("pdlg");if(d)d.addEventListener("toggle",function(){if(d.open){setMode(pdat||!pfr?"pic":"frame");window.ppSync()}});
})();
/* settings: dashboard summary chips + Data overview (counts, storage, last backup) */
(function(){
 var LB="hobbiva-lastbackup";
 function cnt(x){return Array.isArray(x)?x.length:x&&typeof x==="object"?Object.keys(x).length:0}
 function esc2(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
 function fmtB(n){return n<1024?n+" B":n<1048576?(n/1024).toFixed(n<10240?1:0)+" KB":(n/1048576).toFixed(2)+" MB"}
 function ago(t){var d=Math.floor((Date.now()-t)/864e5);return d<=0?"Today":d===1?"Yesterday":d+" days ago"}
 function dashSum(){var el=document.getElementById("dashsum");if(!el)return;
  var on=0,tot=0;try{PLUG.forEach(function(q){tot++;if(plug(q[0]))on++})}catch(e){}
  var dd={min:"Minimal",std:"Default",full:"Power user"}[UI.dd]||"Custom";
  var chip=function(b,l){return'<div class="sst"><b>'+esc2(b)+'</b><span>'+esc2(l)+'</span></div>'};
  var ps=document.getElementById("plansum");if(ps){var tx={off:"Flat",ruled:"Ruled",grid:"Grid",dot:"Dotted"},sel=document.getElementById("upnt"),fp=document.getElementById("ufp"),
   pc=function(b,l){return'<div class="sst"><b>'+esc2(b)+'</b><span>'+esc2(l)+'</span></div>'};
   ps.innerHTML=pc(sel?(tx[sel.value]||sel.value):"Flat","Paper")+pc(UI.strip?(UI.sth||72)+"px":"None","Image strip")+pc(fp&&fp.selectedOptions[0]?fp.selectedOptions[0].textContent:"Default","Accent font")}
  el.innerHTML=chip(dd,"Dashboard style")+(tot?chip(on+" of "+tot,"Features on"):"")+chip(UI.den==="compact"?"Compact":"Comfortable","Density")+chip(UI.pd?"Shown":"Hidden","Priorities & difficulty")}
 function dataSum(){var el=document.getElementById("dov");if(!el)return;
  var logs=0,first="";try{Object.keys(S.logs||{}).sort().forEach(function(k){var n=cnt(S.logs[k]);if(n){logs+=n;if(!first)first=k}})}catch(e){}
  var lb=0;try{lb=+localStorage.getItem(LB)||0}catch(e){}
  var stale=!lb||Date.now()-lb>30*864e5,t=function(b,l,c){return'<div class="dt'+(c?" "+c:"")+'"><b>'+esc2(b)+'</b><span>'+esc2(l)+'</span></div>'};
  var tiles=[t(cnt(S.habits),"Habits"),t(logs.toLocaleString(),"Check-ins"),t(cnt(S.tasks),"Tasks"),t(cnt(S.journal),"Journal entries")];
  if(cnt(S.goals))tiles.push(t(cnt(S.goals),"Goals"));
  if(cnt(S.notes))tiles.push(t(cnt(S.notes),"Notes"));
  if(first)tiles.push(t(first,"Tracking since"));
  tiles.push(t(lb?ago(lb):"Never","Last backup export",stale?"warn":"ok"));
  el.innerHTML=tiles.join("");
  var m=document.getElementById("dmeter"),ml=document.getElementById("dmeterl");
  if(m&&ml){var ch=0;try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);ch+=k.length+(localStorage.getItem(k)||"").length}}catch(e){}
   var LIM=5e6,pc=Math.min(100,ch/LIM*100);m.className="meter"+(pc>=90?" full":pc>=70?" hi":"");m.firstElementChild.style.width=Math.max(2,pc).toFixed(1)+"%";
   ml.textContent="About "+fmtB(ch*2)+" used of a typical 5 MB browser limit ("+Math.round(pc)+"%)."+(pc>=70?" Getting full: export a backup and free up GIF space.":"");
   m.setAttribute("aria-label",Math.round(pc)+"% of browser storage used")}}
 function all(){try{dashSum();dataSum()}catch(e){console.error("mellodii: settings overview failed",e)}}
 var d=document.getElementById("udlg");
 if(d){d.addEventListener("toggle",all);d.addEventListener("click",function(){setTimeout(all,60)});d.addEventListener("change",function(){setTimeout(all,60)})}
 document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#exp,#expj");if(b){try{localStorage.setItem(LB,String(Date.now()))}catch(x){}setTimeout(all,400)}});
})();
/* ring tooltip: stays inside the visible area of #main and the viewport.
   Prefers below + right-aligned, flips above when there is no room, clamps sideways, shrinks if needed.
   Uses absolute offsets (not fixed) because .bkw is a containment context. */
(function(){
 var M=10,G=8;
 function place(ring){
  var tip=ring&&ring.querySelector(".bkrtip");if(!tip)return;
  var de=document.documentElement,main=document.getElementById("main"),
   b={l:0,t:0,r:de.clientWidth,b:innerHeight};
  if(main){var m=main.getBoundingClientRect();
   b={l:Math.max(b.l,m.left),t:Math.max(b.t,m.top),r:Math.min(b.r,m.left+main.clientWidth),b:Math.min(b.b,m.bottom)}}
  tip.style.maxWidth=Math.max(120,b.r-b.l-2*M)+"px";
  tip.style.maxHeight=Math.max(80,b.b-b.t-2*M)+"px";
  var w=tip.offsetWidth,h=tip.offsetHeight,rr=ring.getBoundingClientRect(),
   x=Math.min(Math.max(rr.right-w,b.l+M),b.r-M-w),
   below=b.b-rr.bottom-G-M,above=rr.top-b.t-G-M,
   side=h<=below?"b":h<=above?"t":(below>=above?"b":"t"),
   y=side==="b"?rr.bottom+G:rr.top-G-h;
  y=Math.min(Math.max(y,b.t+M),Math.max(b.t+M,b.b-M-h));
  tip.dataset.side=side;
  tip.style.right="auto";tip.style.bottom="auto";tip.style.marginTop="0";
  tip.style.left=(x-rr.left)+"px";tip.style.top=(y-rr.top)+"px";
 }
 function onEnter(e){var r=e.target.closest&&e.target.closest(".bkring");if(r)place(r)}
 function again(){var r=document.querySelector(".bkring:hover,.bkring:focus-within");if(r)place(r)}
 document.addEventListener("mouseover",onEnter);
 document.addEventListener("focusin",onEnter);
 document.addEventListener("scroll",again,true);
 addEventListener("resize",again);
})();
/* Today header extras: what makes up the big count */
/* same three tiles as Today, counted over the week, month or year on the page */
function bkPulseR(R){var L=hOn()?AH():[],tiles="",tile=function(v,l){return'<div class="bkmt"><b>'+v+'<small>'+(arguments[2]||"")+'</small></b><span>'+l+'</span></div>'};
 var mk=function(a,b,l){return'<div class="bkmt"><b>'+a+'<small>/'+b+'</small></b><span>'+l+'</span></div>'};
 if(L.length){var a=rngA(L,R.f,R.t),mx=0;L.forEach(function(x){mx=Math.max(mx,streaks(x).cur)});tiles+=mk(a[0],a[1],"Habits")}
 if(plug("tasks")){var T=S.tasks.filter(function(t){return!t.park}),dn=T.filter(function(t){return t.dt&&t.dt>=R.fk&&t.dt<=R.tk}).length,op=T.filter(function(t){return t.col!=="done"&&t.due&&t.due>=R.fk&&t.due<=R.tk}).length;tiles+=mk(dn,dn+op,"Tasks")}
 if(L.length)tiles+='<div class="bkmt"><b>'+mx+'<small>d</small></b><span>Streak</span></div>';
 if(!tiles)return"";
 return'<div class="bkmx"><div class="bkmts">'+tiles+'</div></div>'}
function bkPulse(R){if(bkTab!=="today")return bkPulseR(R);var L=hOn()?AH():[],it=bkItems(R.fk),tiles="";
 var tile=function(v,l){return'<div class="bkmt"><b>'+v+'</b><span>'+l+'</span></div>'},part=function(k){var d=it.done.filter(function(x){return x.k===k}).length;return[d,d+it.pend.filter(function(x){return x.k===k}).length]};
 if(L.length){var a=part("h"),mx=0;L.forEach(function(x){mx=Math.max(mx,streaks(x).cur)});tiles+=tile(a[0]+"<small>/"+a[1]+"</small>","Habits")}
 if(plug("tasks")){var t=part("t");tiles+=tile(t[0]+"<small>/"+t[1]+"</small>","Tasks")}
 if(L.length){tiles+=tile(mx+"<small>d</small>","Streak");
}
 if(!tiles)return"";
 return'<div class="bkmx"><div class="bkmts">'+tiles+'</div></div>'}
function bkBigNote(R){var L=hOn()?AH():[],isT=bkTab==="today",rl=null,done,total,unit,note,spark=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z"/></svg>`;
 if(isT){var it=bkItems(R.fk);done=it.done.length;total=it.pend.length+done;unit=bkOff===0?"things done today":"things done that day";
  var nx="";try{var ev=typeof cdItems==="function"?cdItems().filter(function(c){return!c.past&&c.nk===R.fk}).sort(function(a,b){return a.days-b.days})[0]:null;if(ev)nx=" Next up: "+ev.name+" "+cdShort(ev)+"."}catch(e){}
  var rem=it.pend.length;
  note=!total?"Nothing on this page yet. Add a habit or task to get started.":!rem?"Everything is done. Enjoy the rest of the day.":rem+" to go, starting with "+it.pend[0].n+". One at a time."+nx}
 else{var a=L.length?rngA(L,R.f,R.t):[0,0],mx=0;done=a[0];total=a[1];unit="habit check-ins done";L.forEach(function(h){mx=Math.max(mx,streaks(h).cur)});
  note=(total?Math.round(done/total*100)+"% of habits done":"No habits scheduled")+(mx?" · best streak "+mx+" day"+(mx===1?"":"s"):"")+"."}
 var mob=window.matchMedia&&matchMedia("(max-width:600px)").matches;
 /* phones: the roll controls share a row with the progress ring instead of sitting at the bottom of the note */
 return`<div class="bkbig">${mob&&isT&&bkOff===0?"":`<b>${done}</b><span>of ${total}</span><small>${unit}</small>`}${mob?(isT?`${bkPulse(R)}<div class="bkrr bkunder">${bkRing(R)}${bkStk(1)}</div>`:`<div class="bkrr">${bkRing(R)}${bkStk(1)}</div>`):`${bkRing(R)}${bkStk(1)}${bkPulse(R)}`}</div><div class="bknote">${spark}<span id="bkrn">${rl&&rl.txt?rl.txt:esc(note)}</span>${rl?rl.ctl:""}</div>`}
try{matchMedia("(max-width:600px)").addEventListener("change",()=>{try{render()}catch(e){}})}catch(e){}
function bkSched(R){var it=[];try{it=typeof cdItems==="function"?cdItems().filter(function(c){return!c.past}).sort(function(a,b){return a.days-b.days}):[]}catch(e){it=[]}
 var inR=it.filter(function(c){return c.nk>=R.fk&&c.nk<=R.tk}),L=(inR.length?inR:it).slice(0,5);
 return`<section class="bks"><div class="bksh"><h2>${inR.length?"Schedule":"Coming up"}</h2><span>${L.length?L.length+" thing"+(L.length===1?"":"s"):""}</span></div>${L.length?L.map(function(c){return`<button type="button" class="bksc" data-gg="cal" style="--c:${c.color||"var(--acc)"}"><b>${esc(c.name)}</b><small>${esc(cdShort(c))}</small></button>`}).join(""):`<p class="mini" style="padding:0 0 8px">Nothing scheduled.</p>`}${plug("cal")?`<button type="button" class="bkadd" data-gg="cal">+ Add an event</button>`:""}</section>`}
function bk14(){if(!hOn())return"";var L=AH();if(!L.length)return"";var n=pd(TODAY),mx=1,D=[],i;
 for(i=13;i>=0;i--){var k=dk(addD(n,-i)),s=dayStats(k,L);mx=Math.max(mx,s[1]);D.push({k:k,d:s[0],t:s[1]})}
 return`<section class="bks"><h3>Your last 14 days</h3><div class="bk14">${D.map(function(x){return`<div class="c${x.k===TODAY?" t":""}" title="${x.k}: ${x.d} of ${x.t}"><div class="p" style="height:${Math.round(x.t/mx*100)}%"><i style="height:${x.t?Math.round(x.d/x.t*100):0}%"></i></div></div>`}).join("")}</div><div class="bk14l">${D.map(function(x){return`<span>${pd(x.k).toLocaleDateString("en",{weekday:"narrow"})}</span>`}).join("")}</div><div class="bkleg"><span><i class="a"></i>done</span><span><i class="b"></i>planned</span><em>last 14 days</em></div></section>`}
function bkTrend(){if(!hOn())return"";var H=AH();if(!H.length)return"";var d0=pd(TODAY),pc=function(x){return x==null?"–":Math.round(x*100)+"%"},
 tw=rng(H,addD(d0,-6),d0),lw=rng(H,addD(d0,-13),addD(d0,-7)),m30=rng(H,addD(d0,-29),d0),dl=tw!=null&&lw!=null?Math.round((tw-lw)*100):null,
 days=[];for(var i=13;i>=0;i--)days.push(dk(addD(d0,-i)));
 var chip=function(b,l){return`<div class="bkst"><b>${b}</b><span>${l}</span></div>`};
 var rows=H.map(function(h){var c=h.color||"var(--acc)";return`<div class="bktr"><span class="bkgi" style="color:${c}">${icon(h.icon,16)}</span><span class="bkt" title="${esc(h.name)}">${esc(h.name)}</span><span class="bktd">${days.map(function(k){var s=stat(h,k);return`<i title="${k}: ${s}" style="background:${s==="done"?c:s==="skip"?"var(--line)":"var(--cell)"};${s==="off"?"opacity:.35":""}"></i>`}).join("")}</span><span class="bkp">${pc(rng([h],addD(d0,-13),d0))}</span></div>`}).join("");
 return`<section class="bks"><h3>Last 14 days</h3><div class="bksts">${chip(pc(tw),"last 7 days"+(dl==null?"":" · "+(dl>=0?"+":"")+dl+" pts"))}${chip(pc(lw),"7 days before")}${chip(pc(m30),"last 30 days")}</div>${rows}</section>`}
function bkStk(k){var W='stroke="#fff" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke"',
 star=`<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" style="fill:color-mix(in srgb,var(--pd) 55%,#fff)" ${W}/></svg>`,
 heart=`<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 21s-7-4.6-9.3-9C1.1 8.7 3 5.5 6.2 5.5c2 0 3.4 1.1 5.8 3.2 2.4-2.1 3.8-3.2 5.8-3.2 3.2 0 5.1 3.2 3.5 6.5C19 16.4 12 21 12 21z" style="fill:color-mix(in srgb,var(--pa) 70%,#fff)" ${W}/></svg>`,
 planet=`<svg viewBox="0 0 28 24" width="28" height="24" aria-hidden="true"><ellipse cx="14" cy="12" rx="12" ry="4.2" transform="rotate(-18 14 12)" fill="none" stroke="#fff" stroke-width="4.6"/><circle cx="14" cy="12" r="6.6" style="fill:color-mix(in srgb,var(--pc) 65%,#fff)" ${W}/><ellipse cx="14" cy="12" rx="12" ry="4.2" transform="rotate(-18 14 12)" fill="none" style="stroke:color-mix(in srgb,var(--pa) 70%,#fff)" stroke-width="1.8" stroke-dasharray="0 0"/><path d="M8.6 10.6a6 6 0 0 1 4-3.4" stroke="#fff" stroke-width="1.4" stroke-linecap="round" fill="none"/></svg>`,
 moon=`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" style="fill:color-mix(in srgb,var(--pb) 60%,#fff)" ${W}/></svg>`;
 return`<span class="bkstk" aria-hidden="true">${k===1?heart+star:k===2?planet+star:moon+heart}</span>`}
function stripPos(){return UI.stpos?pnorm(UI.stpos):pnorm({x:50,y:UI.stp,z:1})}
function stripSrc(){if(!UI.strip)return"";const pr=UI.strip.indexOf("p:")===0?STRIP_PRESETS.find(x=>"p:"+x.id===UI.strip):null;return pr?pr.d:UI.strip}
function bkStrip(x){if(!UI.strip)return"";const src=stripSrc();if(!src)return"";const ps=pstyle(stripPos());return`<div class="bkstrip" role="img" aria-label="Planner banner image" style="height:${UI.sth}px"><img src="${src}" alt="" draggable="false"${ps?` style="${ps}"`:""}>${x||""}<button type="button" class="bksp" data-stedit="1" aria-label="Edit banner image"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>Edit</button></div>`}
function rpStrip(el){const src=stripSrc();if(!src)return;const pos=stripPos();rp={k:"strip",src,x:pos.x,y:pos.y,z:pos.z,from:"strip"};const f=$("#rqf");f.className="rpf cov";el=el||document.querySelector(".bkstrip");if(el&&el.offsetWidth>0)rpFit(el);else{const m=$("#main"),w=m&&m.clientWidth?Math.min(m.clientWidth,1100):900;f.style.aspectRatio=(w/UI.sth).toFixed(4)}$("#rpt").textContent="Reposition banner image";$("#rph").textContent="Drag the image to move it in any direction, or use the slider to zoom. The frame has the same shape as the banner at its current size.";const im=$("#rpi");im.onload=rpDraw;im.src=src;rpDraw();$("#rpdlg").showModal();f.focus({preventScroll:true})}
document.addEventListener("click",e=>{const b=e.target.closest("[data-stpos]");if(!b)return;e.preventDefault();rpStrip(b.closest(".bkstrip"))});
/* planner banner: Edit = reposition or change the image (presets or your own upload) */
(()=>{let dlg=null;
 const css=document.createElement("style");css.textContent=".stedl{border:1px solid var(--line);border-radius:16px;padding:16px;background:var(--panel);color:var(--ink);width:min(440px,calc(100vw - 24px));max-height:86dvh;overflow:auto;box-shadow:0 14px 44px rgba(0,0,0,.35)}.stedl::backdrop{background:rgba(0,0,0,.5)}.stedl h2{margin:0 0 12px;font-size:calc(18px*var(--tsz,1))}.stedl .ustrg{margin:8px 0 14px}.stedl .row{display:flex;flex-wrap:wrap;gap:8px}.stedl .lbl{font-weight:700;font-size:calc(12px*var(--tsz,1));color:var(--mute)}";document.head.appendChild(css);
 function draw(){const g=dlg.querySelector(".ustrg");g.innerHTML=STRIP_PRESETS.map(x=>`<button type="button" data-ps="${x.id}" aria-pressed="${UI.strip==="p:"+x.id}"><i style="background-image:url('${x.t||x.d}')"></i>${x.name}</button>`).join("")}
 function open(){if(!dlg){dlg=document.createElement("dialog");dlg.className="stedl";dlg.setAttribute("aria-label","Edit banner image");
  dlg.innerHTML='<h2>Edit banner</h2><div class="row"><button type="button" class="btn sm" data-a="pos">Reposition</button><button type="button" class="btn ghost sm" data-a="up">Upload image</button></div><p class="lbl" style="margin:14px 0 0">Change image</p><div class="ustrg"></div><div class="row" style="justify-content:space-between"><button type="button" class="btn ghost sm" data-a="rm">Remove banner</button><button type="button" class="btn sm" data-a="x">Done</button></div>';
  document.body.appendChild(dlg);
  dlg.addEventListener("click",e=>{const b=e.target.closest("button");if(!b){if(e.target===dlg)dlg.close();return}
   if(b.dataset.ps){UI.strip="p:"+b.dataset.ps;UI.stpos=null;saveUI();draw();render();return}
   const a=b.dataset.a;if(a==="x")dlg.close();
   else if(a==="pos"){dlg.close();rpStrip(document.querySelector(".bkstrip"))}
   else if(a==="up"){dlg.close();const f=document.getElementById("ustripf");if(f)f.click()}
   else if(a==="rm"){UI.strip="";UI.stpos=null;saveUI();dlg.close();render()}})}
  draw();dlg.showModal()}
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-stedit]");if(!b)return;e.preventDefault();open()})})();

function bkPages(R){var mqP=!!(window.matchMedia&&matchMedia("(max-width:600px)").matches),tkS=bkTasks(R),n=bkFoot(R),isT=bkTab==="today",gr="",nm=(S.profile&&S.profile.name||"").trim(),hr=new Date().getHours();
 if(isT&&bkOff===0)gr="Good "+(hr<12?"morning":hr<18?"afternoon":"evening")+(nm?", "+nm:"");
 var eb=isT?R.f.toLocaleDateString("en",{weekday:"long"})+" · "+R.f.toLocaleDateString("en",{month:"long",day:"numeric"}):R.sub;
 var ctl=`<div class="bkctl"><button type="button" data-bkn="-1" aria-label="Previous">‹</button><button type="button" data-bkn="0" ${bkOff===0?"disabled":""}>Now</button><button type="button" data-bkn="1" aria-label="Next">›</button></div>`,onImg=!!(window.matchMedia&&matchMedia("(max-width:600px)").matches&&UI.strip&&stripSrc());
 var dated=isT&&!!bkRing(R),moved=!mqP;

 /* phase 8.2: the left page is for doing (focus, top 3, habits, tasks), the right page for looking back and ahead
    (mood, schedule, goals, trends, notebook, profile, shortcuts). Same sections as before, grouped by purpose, so
    the two pages come out about the same height on wide screens. On phones the pages stack, so the right page opens
    with the quick mood check-in and the profile card moves down; the first page's footer is left out there. */
 var head=`${bkStrip(onImg?ctl:"")}${mqP&&isT&&bkOff===0?(onImg?"":`<div class="bkhd" style="justify-content:flex-end">${ctl}</div>`):`<div class="bkhd"><div>${dated?"":`<div class="bkeb"><i></i>${esc(eb)}</div>`}<h2>${esc(gr||R.label)}</h2></div>${onImg?"":ctl}</div>`}`;
 /* phase 8.2b: what gets used most sits first. Left page: greeting, today's count, the habit checklist and tasks, then Top 3.
    Right page: profile stays on top, then the daily check-ins (mood, focus roll), what's coming, and the look-back last.
    On phones the focus roll follows the tasks. Washi tape and stickers sit in a decoration layer that never takes clicks. */
 var gc=typeof bkGacha==="function"?bkGacha(R):"",dc=typeof jDeco==="function"?jDeco:function(){return""};
 var L=`${dc("l")}${head}${bkBigNote(R)}${bkHabits(R)}${tkS}${mqP?bkGoals()+bkNotebook()+gc:""}${isT?bkTop3(R):""}${mqP?"":`<div class="bkft"><b>${esc(n)}</b>${bkStk(3)}<span>mellodii · planner</span></div>`}`;
 var Rr=dc("r")+(mqP?`${bkMoodSec(R)}${bkSched(R)}${bkProfile()}`:`${bkProfile()}${bkGoals()}${bkNotebook()}${bkMoodSec(R)}${gc}${bkSched(R)}`)+`${bkJump()}<div class="bkft"><b>${esc(R.label)}</b>${bkStk(2)}<span>${esc(R.sub)}</span></div>`;
 return[L,Rr]}
try{matchMedia("(max-width:600px)").addEventListener("change",function(){if(view==="dash")render()})}catch(e){}
function bkClean(h){return h.replace(/ id="[^"]*"/g,"")}
function vBook(){var R=bkRange(),an=bkAnim,dir=bkDir;bkAnim=false;
 var tabs=BKT.map(function(t){return`<button type="button" role="tab" id="bkt-${t[0]}" aria-selected="${bkTab===t[0]}" data-bkt="${t[0]}" style="--bm:${t[2]};--bt:${t[3]}">${t[1]}</button>`}).join("");
 var pg=bkPages(R),over="",wide=false,yr=R.f.getFullYear(),selM=bkTab==="year"?-1:R.f.getMonth(),MC=["var(--ta)","var(--tb)","var(--tc)","var(--td)"],mo="";for(var mi=0;mi<12;mi++)mo+=`<button type="button" data-bkgo="${yr}-${String(mi+1).padStart(2,"0")}|month" aria-current="${mi===selM}" aria-label="${new Date(yr,mi,1).toLocaleDateString("en",{month:"long"})} ${yr}" style="--mc:${MC[mi%4]}">${new Date(yr,mi,1).toLocaleDateString("en",{month:"short"})}</button>`;
 return gsuCard()+
 `<div class="bkw"><div class="bk"><nav class="bkmk" role="tablist" aria-label="Planner range">${tabs}${plug("cal")?`<button type="button" data-gg="cal" style="--bm:var(--ta)">Calendar</button>`:""}</nav><nav class="bkmo" aria-label="Months">${mo}</nav><div class="bkcov"><div class="bkbook" role="tabpanel" aria-labelledby="bkt-${bkTab}"><div class="bkpg bkl">${pg[0]}</div><div class="bkpg bkr">${pg[1]}</div><i class="bkrib" aria-hidden="true"></i><i class="bkbind" aria-hidden="true"></i></div></div></div></div>`}
document.addEventListener("click",function(e){if(view!=="dash"||dtab!=="today")return;var t=e.target.closest&&e.target.closest("[data-bkt],[data-bkn],[data-bkgo],[data-bkc],[data-bkj]");if(!t||t===document.documentElement||t===document.body)return;var d=t.dataset;
 if(d.bkt){if(bkTab!==d.bkt){var ti=function(k){return BKT.findIndex(function(x){return x[0]===k})};bkDir=ti(d.bkt)>ti(bkTab)?1:-1;bkTab=d.bkt;bkOff=0;bkAnim=true;render()}return}
 if(d.bkn!=null&&d.bkn!==""){var v=+d.bkn;bkDir=v===0?(bkOff>0?-1:1):v;bkOff=v===0?0:bkOff+v;bkAnim=true;render();return}
 if(d.bkgo){var p=d.bkgo.split("|"),n=new Date();if(p[1]==="today")bkOff=D.days(pd(p[0]),pd(TODAY));else{var ym=p[0].split("-");bkOff=(+ym[0]-n.getFullYear())*12+(+ym[1]-1-n.getMonth())}bkTab=p[1];bkDir=1;bkAnim=true;render();return}
 if(d.bkc){var q=d.bkc.split("|"),hb=hbid(q[0]);if(hb&&(hb.type==="num"||hb.type==="dur"||hb.type==="yn"))qOpen(q[0],q[1],t);else toggle(q[1],q[0]);return}
 if(d.bkj){jd=d.bkj;view="journal";render();$("#main").scrollTop=0}});

$("#prof").onclick=()=>{view="profile";render();$("#main").scrollTop=0};
$("#pup").onclick=()=>{pavCard=false;$("#ppf").click()};$("#gifgc").onclick=()=>gifGC(true);$("#pdl").onclick=()=>{if(pdat)dlImg(pdat,($("#pn").value.trim()||"profile")+"-picture");else uiAlert("No picture to download yet.")};$("#pcdl").onclick=()=>{if(pcov)dlImg(pcov,"cover");else uiAlert("No cover photo to download yet.")};
$("#ppf").onchange=e=>{const f=e.target.files[0];e.target.value="";if(!f){pavCard=false;return}const card=pavCard;pavCard=false;readImg(f,400,d=>{if(card){const prev=S.profile.pic,prevP=S.profile.picPos;S.profile.pic=d;S.profile.picPos=pnorm();try{localStorage.setItem("streaks-v1",sJson())}catch(err){S.profile.pic=prev;S.profile.picPos=prevP;return uiAlert("That photo is too large to store in this browser. Try a smaller one.")}save();render();rpOpen("avatar","card");return}pdat=d;pdatPos=pnorm();drawPp();$("#ppos").hidden=false})};
$("#prm").onclick=()=>{pdat="";pdatPos=null;drawPp()};
$("#pn").oninput=()=>{if(!pdat)drawPp()};$("#pbio").oninput=()=>{$("#pbioc").textContent=$("#pbio").value.length+"/280"};
$("#pfk").onclick=e=>{const b=e.target.closest("[data-fr]");if(!b)return;const k=b.dataset.fr;if(k==="custom"&&!pfimg)return $("#pff").click();pfr=k;drawFrame()};
$("#pfu").onclick=()=>$("#pff").click();
$("#pff").onchange=e=>{const f=e.target.files[0];e.target.value="";if(!f)return;if(isGif(f))return readGif(f,"frame",d=>{pfimg=d;pfr="custom";drawFrame()});const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{if(!im.width||!im.height)return uiAlert("That image could not be used.");const N=256,k=Math.min(N/im.width,N/im.height),w=im.width*k,h=im.height*k,c=document.createElement("canvas");c.width=c.height=N;c.getContext("2d").drawImage(im,(N-w)/2,(N-h)/2,w,h);pfimg=c.toDataURL("image/png");pfr="custom";drawFrame()};im.onerror=()=>uiAlert("That file could not be read as an image.");im.src=r.result};r.readAsDataURL(f)};
$("#pcu").onclick=()=>{pcT="dlg";$("#pcf").click()};
$("#pcr").onclick=()=>{pcov="";pcovPos=null;drawCov()};
$("#pcf").onchange=e=>{const f=e.target.files[0];e.target.value="";if(!f)return;readCover(f,d=>{if(pcT==="dlg"){pcov=d;pcovPos=pnorm();drawCov();return}const prev=S.profile.cover,prevP=S.profile.coverPos;S.profile.cover=d;S.profile.coverPos=pnorm();try{localStorage.setItem("streaks-v1",sJson())}catch(err){S.profile.cover=prev;S.profile.coverPos=prevP;return uiAlert("That photo is too large to store in this browser. Try a smaller one.")}save();render();if(pcT==="card")rpOpen("cover","card")})};
$("#pcx").onclick=()=>$("#pdlg").close();
$("#psv").onclick=()=>{S.profile={name:$("#pn").value.trim().slice(0,30),bio:$("#pbio").value.trim().slice(0,280),pic:pdat,picPos:pdat?pnorm(pdatPos):null,title:ptits[0]||"",titles:ptits.slice(0,TMAX),cover:pcov,coverPos:pcov?pnorm(pcovPos):null,frame:pfr==="custom"&&!pfimg?"":pfr,frameImg:pfr==="custom"?pfimg:"",frameT:pfr?frNorm(pfT):null};save();$("#pdlg").close();render()};

function fxTick(){if(!fx){clearInterval(fxi);fxi=null;return}const l=Math.max(0,Math.round((fx.end-Date.now())/1000)),c=document.querySelector("[data-clock]");if(c)c.textContent=String(Math.floor(l/60)).padStart(2,"0")+":"+String(l%60).padStart(2,"0");if(l<=0){clearInterval(fxi);fxi=null;fx=null;fxDone=true;if(view==="tasks")render()}}
$("#main").addEventListener("click",async e=>{const g=a=>e.target.closest(a);let b;
 if(b=g("[data-tv]")){S.tview=b.dataset.tv;save();return render()}
 if(b=g("[data-treopen]")){const t=tk(b.dataset.treopen);if(t){setCol(t,"todo");save();render()}return}
 if(b=g("[data-thdel]")){const id=b.dataset.thdel;if(await uiConfirm("Delete this finished task permanently?")){dropTask(id);S.tasks=S.tasks.filter(t=>t.id!==id);save();render()}return}
 if(g("[data-thclr]")){const n=S.tasks.filter(t=>t.col==="done").length;if(n&&await uiConfirm(`Permanently delete all ${n} finished task${n===1?"":"s"}? This cannot be undone.`)){clearDoneLinks();S.tasks.filter(t=>t.col==="done").forEach(t=>dropTask(t.id));S.tasks=S.tasks.filter(t=>t.col!=="done");save();render()}return}
 if(g("[data-adhd]")){S.adhd=!S.adhd;save();return render()}
 if(b=g("[data-tdone]")){const t=tk(b.dataset.tdone);setCol(t,t.col==="done"?"todo":"done");save();return render()}
 if(b=g("[data-sub]")){const[i,x]=b.dataset.sub.split("|"),t=tk(i);t.subs[+x].d=!t.subs[+x].d;tkLog(t,"subtask",(t.subs[+x].d?"Checked off \u201c":"Unchecked \u201c")+t.subs[+x].t+"\u201d");save();return render()}
 if(b=g("[data-fdone]")){setCol(tk(b.dataset.fdone),"done");fid=null;fmsg="Nice work!";save();return render()}
 if(b=g("[data-fskip]")){tk(b.dataset.fskip).sk=Date.now();fid=null;save();return render()}
 if(b=g("[data-fpick]")){fid=b.dataset.fpick;const pt=tk(fid);if(pt){delete pt.park;save()}return render()}
 if(b=g("[data-ftimer]")){clearInterval(fxi);fxi=null;const v=b.dataset.ftimer;if(v==="stop")fx=null;else{fx={end:Date.now()+ +v*60000};fxDone=false;fxi=setInterval(fxTick,500)}return render()}
 if(g("[data-tclear]")){const L=S.tasks.filter(t=>t.col==="done"&&!t.ar),n=L.length;if(n&&await uiConfirm(`Clear ${n} done task${n===1?"":"s"} from the board? They stay in History.`,{ok:"Clear",title:"Clear done tasks?",danger:false})){clearDoneLinks();L.forEach(t=>t.ar=1);save();render()}}});
$("#main").addEventListener("keydown",e=>{const a=e.target.dataset&&e.target.dataset.addsub;if(a&&e.key==="Enter"&&e.target.value.trim()){const t=tk(a);t.subs=t.subs||[];t.subs.push({t:e.target.value.trim(),d:false});save();render();const n=document.querySelector("[data-addsub]");if(n)n.focus()}});
$("#main").addEventListener("input",e=>{if(e.target.id==="tq"){tq=e.target.value;$("#tbody").innerHTML=tBody()}if(e.target.id==="jq"){jq=e.target.value;jpg=0;$("#jlist").innerHTML=jlist()}});
$("#main").addEventListener("change",e=>{if(e.target.id==="tsort"){S.tsort=e.target.value;save();$("#tbody").innerHTML=tBody()}if(e.target.id==="jfc"){jfc=e.target.value;$("#jlist").innerHTML=jlist()}if(e.target.id==="jcat"){const j=jent();j.cat=e.target.value;save();render()}});

let hkeep=null;
const catN=c=>S.habits.filter(h=>h.cat===c).length+Object.values(S.journal).filter(j=>j.cat===c).length,cerr=m=>{$("#cerr").textContent=m||""};
const catErr=(n,ex)=>!n?"Name can’t be empty.":n.toLowerCase()===UNC.toLowerCase()?"That name is reserved.":S.cats.some(c=>c!==ex&&c.toLowerCase()===n.toLowerCase())?"That category already exists.":"";
function drawCm(){$("#clist").innerHTML=S.cats.map(c=>`<div class="row" style="margin-bottom:8px"><input type="text" value="${esc(c)}" data-cr="${esc(c)}" maxlength="24" style="flex:1" aria-label="Rename category ${esc(c)}"><span class="mini" style="padding:0;white-space:nowrap">${catN(c)} item${catN(c)===1?"":"s"}</span><button class="btn ghost sm" data-cd="${esc(c)}">Delete</button></div>`).join("")+`<div class="row" style="margin-bottom:8px;opacity:.7"><input type="text" value="${UNC}" disabled style="flex:1" aria-label="Fallback category"><span class="mini" style="padding:0;white-space:nowrap">fallback</span></div>`}
document.addEventListener("click",e=>{if(e.target.closest("[data-cm]")){hkeep=null;cerr();drawCm();$("#cdlg").showModal()}});
function addCatUi(){const n=$("#cnew").value.trim().slice(0,24),er=catErr(n,null);if(er)return cerr(er);S.cats.push(n);if(view==="habits"){hsel=n;hpg=0;hsave()}$("#cnew").value="";cerr();save();syncCats();drawCm();render()}
$("#cadd").onclick=addCatUi;$("#cnew").onkeydown=e=>{if(e.key==="Enter")addCatUi()};
$("#clist").addEventListener("change",e=>{const i=e.target.dataset.cr;if(i==null)return;const n=e.target.value.trim().slice(0,24),er=catErr(n,i);if(er){cerr(er);e.target.value=i;return}cerr();if(n===i)return;
 S.cats[S.cats.indexOf(i)]=n;S.habits.forEach(h=>{if(h.cat===i)h.cat=n});Object.values(S.journal).forEach(j=>{if(j.cat===i)j.cat=n});if(jfc===i)jfc=n;if(hsel===i){hsel=n;hsave()}if($("#dlg").open&&$("#hcat").value===i)hkeep=n;save();syncCats();drawCm();render()});
$("#clist").addEventListener("click",async e=>{const b=e.target.closest("[data-cd]");if(!b)return;const c=b.dataset.cd,n=catN(c);if(!await uiConfirm(`Delete “${c}”?`+(n?` ${n} item${n===1?"":"s"} will move to ${UNC}.`:"")))return;
 S.habits.forEach(h=>{if(h.cat===c)h.cat=UNC});Object.values(S.journal).forEach(j=>{if(j.cat===c)j.cat=UNC});S.cats=S.cats.filter(x=>x!==c);if(jfc===c)jfc="";if(hsel===c){hsel="";hsave()}if($("#dlg").open&&$("#hcat").value===c)hkeep=UNC;save();syncCats();drawCm();render()});
$("#cx").onclick=()=>$("#cdlg").close();
$("#cdlg").addEventListener("close",()=>{syncCats();if($("#dlg").open){const v=hkeep||$("#hcat").value;$("#hcat").innerHTML=catOpts("");$("#hcat").value=allCats().includes(v)?v:UNC}render()});
(()=>{let t=null;try{t=localStorage.getItem("streaks-theme")}catch(e){}if(!t&&matchMedia("(prefers-color-scheme: dark)").matches)t="dark";setTheme(t||"light",false)})();
/* ZIP backup: data.json holds everything except media; every photo, GIF, sticker image and custom sound is a separate file under media/, referenced as "media:media/0001.png" */
const MEXT={"image/jpeg":"jpg","image/png":"png","image/gif":"gif","image/webp":"webp","image/svg+xml":"svg","audio/mpeg":"mp3","audio/mp3":"mp3","audio/wav":"wav","audio/x-wav":"wav","audio/ogg":"ogg","audio/webm":"webm","audio/mp4":"m4a","audio/x-m4a":"m4a","audio/aac":"aac"},MMIME={};Object.keys(MEXT).forEach(k=>{if(!MMIME[MEXT[k]])MMIME[MEXT[k]]=k});
const DURE=/^data:((?:image|audio)\/[\w.+-]+)(?:;[^,;]*)*;base64,/i;
function zWalk(o,fn){(function w(n){if(n&&typeof n==="object")for(const k in n){const v=n[k];if(typeof v==="string")fn(n,k,v);else w(v)}})(o)}
/* Builds the backup zip without downloading it, so Google Drive backup can upload the same file */
async function zipBuild(){
 const root=JSON.parse(sJson()),jobs=[];root.themes=stList();root.appearance=stLookGet();root.ui=stUIGet();zWalk(root,(o,k,v)=>{if(v.startsWith("gif:")||DURE.test(v))jobs.push([o,k,v])});
 const files=[],mime={},seen=new Map();let n=0,lost=0;
 for(const[o,k,v]of jobs){if(seen.has(v)){o[k]=seen.get(v);continue}
  let bytes,mt;
  if(v.startsWith("gif:")){const rec=GDB?await GDB.gifs.get(v.slice(4)):null;if(!rec){lost++;continue}bytes=new Uint8Array(await rec.blob.arrayBuffer());mt=rec.blob.type||"image/gif"}
  else{const m=DURE.exec(v);mt=m[1].toLowerCase();const b=atob(v.slice(m[0].length));bytes=new Uint8Array(b.length);for(let i=0;i<b.length;i++)bytes[i]=b.charCodeAt(i)}
  const ext=MEXT[mt]||(mt.split("/")[1]||"bin").replace(/[^a-z0-9]/gi,"").slice(0,5)||"bin",name="media/"+String(++n).padStart(4,"0")+"."+ext;
  files.push({name,bytes});mime[name]=mt;seen.set(v,"media:"+name);o[k]="media:"+name}
 const man={app:"mellodii",format:"zip",version:1,exported_at:new Date().toISOString(),media:mime};
 return{blob:mkZip([{name:"manifest.json",text:JSON.stringify(man,null,1)},{name:"data.json",text:JSON.stringify(root,null,1)}].concat(files)),lost}}
async function zipExport(){try{const{blob,lost}=await zipBuild();
 dl(blob,"mellodii-backup-"+TODAY+".zip");
 if(lost)uiAlert(lost+" GIF"+(lost===1?" was":"s were")+" missing from browser storage, so "+(lost===1?"it isn’t":"they aren’t")+" in this backup.","Backup created with gaps")
}catch(e){uiAlert("Couldn’t create the backup"+(e&&e.message?" ("+e.message+")":"")+". Nothing was exported.","Export failed")}}
async function zipRead(file){const ents=await readZip(file,true),dec=new TextDecoder(),by={};ents.forEach(e=>by[e.name]=e);
 const de=by["data.json"];if(!de)throw new Error("This zip has no data.json. It isn’t a Mellodii backup.");
 const d=JSON.parse(dec.decode(de.bytes));if(!d||!d.habits)throw new Error("data.json isn’t a Mellodii backup.");
 let man={};try{man=by["manifest.json"]?JSON.parse(dec.decode(by["manifest.json"].bytes)):{}}catch(e){}
 const mm=man&&man.media&&typeof man.media==="object"?man.media:{},cache=new Map();let miss=0,jobs=[];zWalk(d,(o,k,v)=>{if(v.startsWith("media:"))jobs.push([o,k,v])});
 for(const[o,k,v]of jobs){const nm=v.slice(6);if(cache.has(nm)){o[k]=cache.get(nm);continue}const e=by[nm];let out="";
  if(!e)miss++;else{const ext=(nm.split(".").pop()||"").toLowerCase(),mt=mm[nm]||MMIME[ext]||"application/octet-stream",blob=new Blob([e.bytes],{type:mt});
   out=mt==="image/gif"&&GDB?await gifPut(blob):await blobToData(blob)}
  cache.set(nm,out);o[k]=out}
 return{d,miss}}
var stNote="";
/* Brings the saved themes and the on-screen theme in from a backup. Each step is separate so one failure can't stop the rest, and stNote says what happened. */
function stBackupThemes(th,lk){stNote="";if(!((Array.isArray(th)&&th.length)||lk))return;const bits=[],er=e=>(e&&e.message)||String(e);
 try{if(Array.isArray(th)&&th.length){const r=stAdd(th);bits.push(r.add+" added"+(r.dup?", "+r.dup+" already saved":"")+(r.bad?", "+r.bad+" invalid":"")+(r.over?", "+r.over+" over the limit of 50":""))}}catch(e){bits.push("couldn’t add them ("+er(e)+")")}
 try{stSync()}catch(e){bits.push("couldn’t register them ("+er(e)+")")}
 try{stLookSet(lk)}catch(e){bits.push("couldn’t apply the theme ("+er(e)+")")}
 try{if(!saveUI())bits.push("couldn’t save them in this browser (storage may be full), so they will be gone after a reload")}catch(e){bits.push("couldn’t save them ("+er(e)+")")}
 try{drawThemes();if(typeof drawCC==="function")drawCC()}catch(e){bits.push("couldn’t redraw the theme list ("+er(e)+")")}
 stNote=(bits.length?"Saved themes: "+bits.join("; ")+". ":"")+"Theme on screen: "+ccTheme()+"."}
/* Every customization (fonts, density, scale, paper, nav/sidebar styles, gradients, backgrounds, strip, levels...) lives in UI. Export it whole, minus the saved themes (exported separately), and remember the saved theme ids so per-theme color tweaks can be matched back up. */
function stUIGet(){const u=JSON.parse(JSON.stringify(UI));delete u.st;u.stIds=UI.st.map(o=>o.id);return u}
var UIRELOAD=false;
function stUIRestore(u,th){if(!u||typeof u!=="object"||Array.isArray(u))return;
 const idm={};if(Array.isArray(th)&&Array.isArray(u.stIds))th.forEach((t,i)=>{const m=stFind(t);if(m&&typeof u.stIds[i]==="string")idm[u.stIds[i]]=m.id});
 const cc=Object.assign({},UI.cc);if(u.cc&&typeof u.cc==="object")for(const k in u.cc){const nk=idm[k]||k;if(THEMES.some(x=>x.id===nk))cc[nk]=u.cc[k]}
 const m=Object.assign({},u);delete m.stIds;m.st=UI.st;m.cc=cc;
 try{localStorage.setItem("streaks-ui",JSON.stringify(m));UIRELOAD=true}catch(e){stNote=(stNote?stNote+" ":"")+"Appearance settings couldn’t be saved (storage may be full)."}}
async function impDone(msgs){for(const[m,t]of msgs){if(m)await uiAlert(m,t)}if(UIRELOAD){UIRELOAD=false;location.reload()}}
function applyBackup(d){if(MD.ready&&!MD.backupOk(d))throw new Error("Not a usable Mellodii backup.");const th=d&&d.themes,lk=d&&d.appearance,ux=d&&d.ui;if(d){delete d.themes;delete d.appearance;delete d.ui}
 stBackupThemes(th,lk);
 try{stUIRestore(ux,th)}catch(e){}
 S=d;S.stickers=S.stickers||[];S.journal=S.journal||{};S.logs=S.logs||{};migrate();save();render();gifStat()}
$("#expj").onclick=async()=>{let t;try{const o=JSON.parse(sJson());o.themes=stList();o.appearance=stLookGet();o.ui=stUIGet();t=JSON.stringify(o)}catch(e){t=sJson()}const ids=[...new Set([...t.matchAll(/"gif:([^"]+)"/g)].map(m=>m[1]))];
 try{for(const id of ids){const rec=await GDB.gifs.get(id);if(!rec)continue;t=t.split('"gif:'+id+'"').join(JSON.stringify(await blobToData(rec.blob)))}}catch(e){return uiAlert("Couldn’t read your GIFs for the backup"+(e&&e.message?" ("+e.message+")":"")+". Nothing was exported.")}
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"application/json"}));a.download="mellodii-backup-"+TODAY+".json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
$("#imp").onclick=()=>$("#impf").click();
$("#exp").onclick=zipExport;
$("#impf").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
 let pk="";try{pk=await f.slice(0,2).text()}catch(x){}
 if(pk==="PK"||/\.zip$/i.test(f.name)){let r;try{r=await zipRead(f)}catch(x){return x&&x.name==="QuotaExceededError"?gifFail(x,"import cancelled, nothing was changed"):uiAlert((x&&x.message)||"That zip couldn’t be read.","Couldn’t import")}
  try{applyBackup(r.d)}catch(x){return uiAlert("That zip isn’t a usable Mellodii backup.","Couldn’t import")}
  impDone([[impSummary(),"Backup imported"],[r.miss?r.miss+" media file"+(r.miss===1?" was":"s were")+" missing from the zip, so those images are blank.":"","Imported with gaps"]]);return}
 const rd=new FileReader();rd.onload=async()=>{let d;try{d=JSON.parse(rd.result);if(!d.habits||(MD.ready&&!MD.backupOk(d)))throw 0}catch(x){return uiAlert("That file is not a Mellodii backup.","Couldn’t import")}
  if(GDB){try{await gifAdopt(d)}catch(x){return gifFail(x,"import cancelled, nothing was changed")}}
  try{applyBackup(d);impDone([[impSummary(),"Backup imported"]])}catch(x){uiAlert("That file is not a Mellodii backup.","Couldn’t import")}};rd.readAsText(f)};
