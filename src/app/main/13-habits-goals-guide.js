/* guide + achievements sidebar tooltips (collapsed rail): rich card, distinct from the main sidebar's dark pill */
function gtipHide(){var t=document.getElementById("gtip");if(t)t.hidden=true}
function gtipShow(el){var l=el.closest(".glay");if(!l||!l.classList.contains("gc")||innerWidth<=600)return gtipHide();
 var t=document.getElementById("gtip"),isB=el.classList.contains("gnb"),name=isB?el.querySelector("span").textContent:(el.getAttribute("aria-label")||""),
  grp=isB&&el.closest(".gng")&&el.closest(".gng").querySelector(".gnl"),cn=isB&&el.querySelector(".gnc"),ic=el.querySelector("svg");
 t.innerHTML=(ic?'<span class="gti">'+ic.outerHTML+'</span>':"")+'<span class="gtt"><b></b>'+(grp||cn?'<small></small>':"")+"</span>";
 t.querySelector("b").textContent=name;var sm=t.querySelector("small");if(sm)sm.textContent=[grp&&grp.textContent,cn&&cn.textContent].filter(Boolean).join(" · ");
 t.hidden=false;var z=+getComputedStyle(document.documentElement).getPropertyValue("--ui")||1,r=el.getBoundingClientRect(),w=t.getBoundingClientRect(),
  x=r.right+12,y=r.top+r.height/2-w.height/2;y=Math.max(6,Math.min(innerHeight-w.height-6,y));t.style.left=x/z+"px";t.style.top=y/z+"px"}
document.addEventListener("mouseover",function(e){var el=e.target.closest&&e.target.closest(".gside .gnb,.gside .gcoll");if(el)gtipShow(el);else gtipHide()});
document.addEventListener("focusin",function(e){var el=e.target.closest&&e.target.closest(".gside .gnb,.gside .gcoll");if(el&&e.target.matches(":focus-visible"))gtipShow(el)});
document.addEventListener("focusout",gtipHide);document.addEventListener("touchstart",gtipHide,{passive:true});
document.addEventListener("keydown",function(e){if(e.key==="Escape")gtipHide()});
document.addEventListener("scroll",gtipHide,true);
/* instant custom tooltips (icons-only sidebar) */
function tipHide(){const t=$("#tip");t.hidden=true}
function tipShow(el){if(document.documentElement.dataset.nav!=="icons"||!el.dataset.tip)return tipHide();const tip=$("#tip");tip.textContent=el.dataset.tip;tip.hidden=false;
 const z=+getComputedStyle(document.documentElement).getPropertyValue("--ui")||1,r=el.getBoundingClientRect(),t=tip.getBoundingClientRect(),bot=innerWidth<=600;let x,y;
 if(bot){x=r.left+r.width/2-t.width/2;y=r.top-t.height-10;tip.dataset.side="t"}else{x=r.right+10;y=r.top+r.height/2-t.height/2;tip.dataset.side="r"}
 x=Math.max(6,Math.min(innerWidth-t.width-6,x));y=Math.max(6,y);tip.style.left=x/z+"px";tip.style.top=y/z+"px"}
const NBT=".nbar .dtabs>button,.nbar .htabs button";
function tipBelow(el){const txt=(el.textContent||"").trim();if(!txt)return tipHide();const tip=$("#tip");tip.textContent=txt;tip.hidden=false;
 const z=+getComputedStyle(document.documentElement).getPropertyValue("--ui")||1,r=el.getBoundingClientRect(),t=tip.getBoundingClientRect();
 let x=r.left+r.width/2-t.width/2;x=Math.max(6,Math.min(innerWidth-t.width-6,x));tip.dataset.side="b";tip.style.left=x/z+"px";tip.style.top=(r.bottom+10)/z+"px"}
const nbTip=e=>{if(document.documentElement.dataset.nbl!=="icons"||innerWidth<=600)return false;const b=e.target.closest&&e.target.closest(NBT);if(!b)return false;tipBelow(b);return true};
document.addEventListener("mouseover",e=>{const el=e.target.closest&&e.target.closest("[data-tip]");if(el)tipShow(el);else if(!nbTip(e))tipHide()});
document.addEventListener("focusin",e=>{nbTip(e)});document.addEventListener("focusout",()=>tipHide());
document.addEventListener("focusin",e=>{const el=e.target.closest&&e.target.closest("[data-tip]");if(el&&e.target.matches(":focus-visible"))tipShow(el)});
document.addEventListener("focusout",tipHide);
document.addEventListener("touchstart",tipHide,{passive:true});
document.addEventListener("keydown",e=>{if(e.key==="Escape")tipHide()});
/* collapsible habit text */
function fitText(){document.querySelectorAll("[data-xp]").forEach(el=>{const open=xpd.has(el.dataset.xp),ov=open||[el,el.querySelector(".t"),el.querySelector("small")].some(x=>x&&x.scrollWidth>x.clientWidth+1);
 if(ov){el.dataset.ov="1";el.setAttribute("role","button");el.tabIndex=0;el.setAttribute("aria-expanded",String(open))}else{delete el.dataset.ov;el.removeAttribute("role");el.removeAttribute("tabindex");el.removeAttribute("aria-expanded")}})}
$("#main").addEventListener("click",e=>{const b=e.target.closest("[data-xp]");if(!b||!b.dataset.ov)return;const id=b.dataset.xp,row=b.closest(".hb");xpd.has(id)?xpd.delete(id):xpd.add(id);if(row)row.classList.toggle("xp",xpd.has(id));b.setAttribute("aria-expanded",String(xpd.has(id)))});
$("#main").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches("[data-xp][data-ov]")){e.preventDefault();e.target.click()}});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitText);
/* number stepper in the entry dialog */
function nsz(h){const t=h.target||1;return h.type==="dur"?(t>=120?10:5):t>=1000?100:t>=200?25:t>=50?5:1}
function evUpd(){const h=hbid(ek.id),v=+($("#ev").value||0),t=h.target||1,u=h.type==="dur"?"min":(h.unit||"");$("#evbar").style.width=Math.min(100,v/t*100)+"%";$("#evpt").textContent=v+" / "+t+(u?" "+u:"")+" · "+Math.round(v/t*100)+"%"}
function evSet(v){v=Math.max(0,Math.round(v*100)/100);$("#ev").value=v;evUpd()}
function evBuild(h){const z=nsz(h),t=h.target||1,u=h.type==="dur"?"min":(h.unit||"");$("#evq").innerHTML=`<button type="button" class="fch" data-nq="${z}">+${z}</button><button type="button" class="fch" data-nq="${z*5}">+${z*5}</button><button type="button" class="fch" data-nq="t">Set to goal (${t}${u?" "+esc(u):""})</button><button type="button" class="fch" data-nq="0">Reset</button>`;evUpd()}
(()=>{const cur=()=>+($("#ev").value||0),step=d=>evSet(cur()+d*nsz(hbid(ek.id)));let hold=null,rep=null;
 const stop=()=>{clearTimeout(hold);clearInterval(rep);hold=rep=null};
 $("#evw").addEventListener("pointerdown",e=>{const b=e.target.closest("[data-ns]");if(!b||e.button>0)return;e.preventDefault();const d=+b.dataset.ns;step(d);stop();hold=setTimeout(()=>{rep=setInterval(()=>step(d),80)},420)});
 addEventListener("pointerup",stop);addEventListener("pointercancel",stop);document.querySelectorAll(".ns-b").forEach(b=>b.addEventListener("pointerleave",stop));
 $("#evw").addEventListener("click",e=>{const b=e.target.closest("[data-ns]");if(b&&e.detail===0)step(+b.dataset.ns);const q=e.target.closest("[data-nq]");if(!q)return;const v=q.dataset.nq;if(v==="t")evSet(hbid(ek.id).target||1);else if(v==="0")evSet(0);else evSet(cur()+ +v)});
 $("#ev").addEventListener("input",evUpd);
 $("#ev").addEventListener("keydown",e=>{if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();step(e.key==="ArrowUp"?1:-1)}});
 $("#edlg").addEventListener("close",stop)})();

/* ---- quick entry popover for number, duration and yes/no habits (Habits tab, planner grids, calendar, book) ---- */
var qs=null,qp=null,qrc=null,qpp=null; /* qpp: where the popover was dragged to. Once moved it stays open until closed with the X, so it can sit beside whatever you are doing */
const qch=h=>{const z=nsz(h);return h.type==="dur"?[z,z*3,z*6]:z===1?[1,2,5]:z===5?[5,10,25]:z===25?[25,50,100]:[z,z*2,z*5]};
function qClose(){if(qp)qp.remove();qp=null;qs=null;qpp=null;document.removeEventListener("pointerdown",qOut,true);document.removeEventListener("keydown",qKey,true);removeEventListener("resize",qPlace)}
function qOut(e){if(qp&&!qpp&&!qp.contains(e.target))qClose()}
function qKey(e){if(e.key==="Escape"&&qp){e.stopPropagation();qClose()}}
function qDrag(e){if(!qp||e.button>0||e.target.closest("button,input"))return;const r=qp.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;qp.classList.add("drag");
 const mv=ev=>{if(!qp)return;qpp={x:Math.min(Math.max(0,ev.clientX-dx),innerWidth-qp.offsetWidth),y:Math.min(Math.max(0,ev.clientY-dy),innerHeight-qp.offsetHeight)};qPlace()},
  up=()=>{removeEventListener("pointermove",mv);removeEventListener("pointerup",up);removeEventListener("pointercancel",up);if(qp)qp.classList.remove("drag")};
 addEventListener("pointermove",mv);addEventListener("pointerup",up);addEventListener("pointercancel",up);e.preventDefault();mv(e)}
function qPlace(){if(!qp)return;
 if(qpp){qp.classList.remove("sheet");qp.classList.add("pin");qp.style.right=qp.style.bottom="auto";qp.style.left=Math.min(Math.max(0,qpp.x),Math.max(0,innerWidth-qp.offsetWidth))+"px";qp.style.top=Math.min(Math.max(0,qpp.y),Math.max(0,innerHeight-qp.offsetHeight))+"px";return}
 qp.classList.remove("pin");qp.style.right=qp.style.bottom="";if(!qrc)return;const r=qrc,w=qp.offsetWidth,hh=qp.offsetHeight,vw=innerWidth,vh=innerHeight;if(vw<560){qp.classList.add("sheet");qp.style.left=qp.style.top="";return}qp.classList.remove("sheet");const x=Math.min(Math.max(8,r.left+r.width/2-w/2),vw-w-8);let y=r.bottom+8;if(y+hh>vh-8)y=Math.max(8,r.top-hh-8);qp.style.left=x+"px";qp.style.top=y+"px"}
function qOpen(id,d,anchor){const h=hbid(id);if(!h)return;const pin=qp&&qpp?{...qpp}:null;qClose();if(pin)qpp=pin;qs={id,d};const r=anchor&&anchor.getBoundingClientRect?anchor.getBoundingClientRect():{left:innerWidth/2,right:innerWidth/2,top:innerHeight/3,bottom:innerHeight/3,width:0,height:0};qrc={left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};
 qp=document.createElement("div");qp.className="hqp";qp.setAttribute("role","dialog");qp.setAttribute("aria-label","Log "+h.name);document.body.appendChild(qp);
 qp.addEventListener("click",qClick);qp.addEventListener("pointerdown",e=>{if(e.target.closest(".hqh"))qDrag(e)});qp.addEventListener("change",qChange);document.addEventListener("pointerdown",qOut,true);document.addEventListener("keydown",qKey,true);addEventListener("resize",qPlace);qDraw(true)}
function qHtml(h,id,d,head){
 const e=E(d,id)||{},nt=h.type==="num"||h.type==="dur",t=h.target||1,v=e.v||0,u=h.type==="dur"?"min":(h.unit||""),st=e.st,z=nsz(h),pct=Math.min(100,Math.round(v/t*100)),
  dt=pd(d).toLocaleDateString("en",{weekday:"short",month:"short",day:"numeric"});
 const body=nt?`<div class="hqv"><b>${h.type==="dur"?durTxt(v):v}</b><span>/ ${t}${u?" "+esc(u):""}</span><em>${pct}%</em></div><div class="hpg lg"><i style="width:${pct}%"></i></div>${h.type==="dur"?qTm(h,id,d):""}<div class="hqr"><button type="button" class="hqb" data-qa="add:${-z}" aria-label="Decrease by ${z}">−</button><input class="hqi" type="number" min="0" step="any" inputmode="decimal" value="${v?Math.round(v*100)/100:""}" placeholder="0" aria-label="Value${u?" in "+esc(u):""}"><button type="button" class="hqb" data-qa="add:${z}" aria-label="Increase by ${z}">+</button></div><div class="hqc">${qch(h).map(n=>`<button type="button" data-qa="add:${n}">+${n}</button>`).join("")}<button type="button" class="g" data-qa="goal">Reach goal</button></div>`
  :`<div class="hqyn"><button type="button" class="y${st==="done"?" on":""}" data-qa="done" aria-pressed="${st==="done"}">${sv("check",18,3)}Yes</button><button type="button" class="n${st==="no"?" on":""}" data-qa="no" aria-pressed="${st==="no"}">${sv("cross",18,3)}No</button></div>`;
 return(head?`<div class="hqh" title="Drag to move. A moved popover stays open until you close it."><span class="hqic">${icon(h.icon,18)}</span><div><b>${esc(h.name)}</b><small>${esc(dt)}${d===TODAY?" · today":""}</small></div><button type="button" class="hqx" data-qa="close" aria-label="Close">${sv("cross",14,2.5)}</button></div>`:"")+body+`<div class="hqf"><button type="button" data-qa="skip" class="${st==="skip"?"on":""}">${st==="skip"?"Undo rest day":"Rest day"}</button><button type="button" data-qa="clear">Clear</button><button type="button" data-qa="more">Note &amp; details</button></div>`}
function qDraw(first){if(!qp||!qs)return;const{id,d}=qs,h=hbid(id);if(!h)return qClose();
 const a=document.activeElement,keep=a&&qp.contains(a)?(a.dataset.qa||(a.classList.contains("hqi")?"input":"")):"";
 qp.innerHTML=qHtml(h,id,d,true);
 qp.style.setProperty("--hc",h.color||"var(--acc)");qp.style.setProperty("--onhc",onc(h.color||"#4f5bd5"));qPlace();
 if(first||!keep){const f=qp.querySelector(".hqi")||qp.querySelector(".hqyn button");if(f){f.focus({preventScroll:true});if(first&&f.select)f.select()}}
 else{const f=keep==="input"?qp.querySelector(".hqi"):qp.querySelector('[data-qa="'+keep+'"]');if(f)f.focus({preventScroll:true})}}
function qVal(h,id,d,v){const o=E(d,id)||{};v=Math.max(0,Math.round(v*1000)/1000);const st=v>=(h.target||1)?"done":v>0?"part":null;setE(d,id,{...o,v:v||null,st,tm:st==="done"?(o.tm||(d===TODAY?nowHM():null)):null})}
function qDo(id,d,k){const h=hbid(id),o=E(d,id)||{};if(!h)return;
 if(k.indexOf("add:")===0)qVal(h,id,d,(o.v||0)+ +k.slice(4));
 else if(k==="goal")qVal(h,id,d,h.target||1);
 else if(k==="done"||k==="no"){if(o.st===k)setE(d,id,{...o,st:null,tm:null});else setE(d,id,{...o,st:k,v:null,tm:k==="done"?(o.tm||(d===TODAY?nowHM():null)):null})}
 else if(k==="skip"){if(o.st==="skip")setE(d,id,{...o,st:null});else setE(d,id,{...o,st:"skip",v:null,tm:null})}
 else if(k==="tstart")htAct(id,d,"start");else if(k==="tpause")htAct(id,d,"toggle");else if(k==="tstop")htAct(id,d,"stop");else if(k==="tdisc")htAct(id,d,"discard");else if(k.indexOf("ttrim:")===0)htAct(id,d,"trim:"+k.slice(6));
 else if(k==="clear")setE(d,id,{...o,st:null,v:null,tm:null})}
function qClick(e){const b=e.target.closest("[data-qa]");if(!b||!qs)return;const{id,d}=qs,k=b.dataset.qa;if(!hbid(id))return qClose();
 if(k==="close")return qClose();
 if(k==="more"){qClose();return openEd(id,d)}
 qDo(id,d,k);save();render();qDraw()}
/* the same panel, built into each Number, Duration and Yes/No card on the Habits tab */
$("#main").addEventListener("click",e=>{const b=e.target.closest("[data-qa]"),box=b&&b.closest(".hbq");if(!box)return;const[id,d]=box.dataset.hbq.split("|"),k=b.dataset.qa;if(k==="more")return openEd(id,d);qDo(id,d,k);save();render();if(qp)qDraw()});
$("#main").addEventListener("change",e=>{const box=e.target.closest&&e.target.closest(".hbq");if(!box||!e.target.classList.contains("hqi"))return;const[id,d]=box.dataset.hbq.split("|"),h=hbid(id);if(!h)return;qVal(h,id,d,e.target.value===""?0:+e.target.value);save();render();if(qp)qDraw()});
function qTm(h,id,d){const t=HT[id];
 if(!t)return`<div class="hqt"><span class="hqtl">${sv("clock",16,2)}Timer</span><button type="button" class="g" data-qa="tstart">${sv("play",13,2.5)}Start</button></div>`;
 const run=!!t.start;return`<div class="hqt"><span class="hqtc" data-htc="${id}">${htClk(htMs(t))}</span><button type="button" data-qa="tpause">${sv(run?"pause":"play",13,2.5)}${run?"Pause":"Resume"}</button><button type="button" class="g" data-qa="tstop">${sv("stop",13,2.5)}Log</button><button type="button" data-qa="tdisc" aria-label="Discard timer" title="Discard">${sv("cross",12,2.5)}</button><span class="hqtr"><span>Shave off</span><button type="button" data-qa="ttrim:10">−10s</button><button type="button" data-qa="ttrim:30">−30s</button><button type="button" data-qa="ttrim:60">−1m</button></span>${t.d!==d?`<small>Logging to ${esc(t.d)}</small>`:""}</div>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-hta]");if(!b)return;const[i,a]=b.dataset.hta.split("|");htAct(i,TODAY,a);render();if(qp)qDraw()});
htFloat();setInterval(htTick,1000);
function qChange(e){if(!e.target.classList.contains("hqi")||!qs)return;const{id,d}=qs,h=hbid(id);if(!h)return;const raw=e.target.value;qVal(h,id,d,raw===""?0:+raw);save();render();qDraw()}
/* ---- goals: many-to-many links with habits and tasks. The goal owns the link lists (hids, tids). ---- */
var gdM=[],gtab="active",goalEd=null,gdH=new Set(),gdT=new Set(),gdIc="i:flag",gHs=new Set(),gTs=new Set();
var GICONS=["flag","target","mountain","star","heart","bolt","book","dumbbell","brush","music","sun","leaf","coffee","home","trophy","clock","bike","shoe","apple","utensils","pill","bed","smile","brain","yoga","wind","cloud","umbrella","tree","flower","paw","code","phone","gamepad","camera","mic","headphones","palette","cap","briefcase","wallet","cart","gift","globe","plane","car","compass","pin","bell","bulb","rocket","sparkles","crown","medal","shield","hourglass","repeat","bookmark","mail","chat","lock","eye"].map(function(n){return"i:"+n});
var GSTAT=[["active","Active"],["done","Achieved"],["archived","Archived"]];
Object.assign(P,{archive:"M3 5h18v4H3zM5 9v10h14V9M10 13h4"});var GSI={active:"target",done:"trophy",archived:"archive"};
function gst(g){return g.status||"active"}
function gsortFn(a,b){var x=a.due||"9999",y=b.due||"9999";return x<y?-1:x>y?1:0}
function goalsOfHabit(id){return S.goals.filter(function(g){return(g.hids||[]).includes(id)}).map(function(g){return g.id})}
function goalsOfTask(id){return S.goals.filter(function(g){return(g.tids||[]).includes(id)}).map(function(g){return g.id})}
function setLinks(k,id,set){var f=k==="h"?"hids":"tids";S.goals.forEach(function(g){g[f]=g[f]||[];var has=g[f].includes(id),want=set.has(g.id);if(want&&!has)g[f].push(id);else if(!want&&has)g[f]=g[f].filter(function(x){return x!==id})})}
function unlinkAll(k,id){var f=k==="h"?"hids":"tids";S.goals.forEach(function(g){if(g[f])g[f]=g[f].filter(function(x){return x!==id})})}
function dropTask(id){var t=tk(id),dn=!!t&&t.col==="done";S.goals.forEach(function(g){if(dn&&(g.tids||[]).includes(id))g.cleared=(g.cleared||0)+1});unlinkAll("t",id)}
function clearDoneLinks(){var ds=S.tasks.filter(function(t){return t.col==="done"}).map(function(t){return t.id});
  S.goals.forEach(function(g){var hit=(g.tids||[]).filter(function(x){return ds.includes(x)});if(hit.length){g.cleared=(g.cleared||0)+hit.length;g.tids=g.tids.filter(function(x){return!ds.includes(x)})}})}
function goalWin(g){var now=new Date(),w0=addD(now,-29);return{now:now,st:g.start&&g.start>dk(w0)?pd(g.start):w0}}
function goalProg(g){
  var on=plug("tasks"),T=on?(g.tids||[]).map(tk).filter(Boolean):[],cl=on?(g.cleared||0):0,td=T.filter(function(t){return t.col==="done"}).length+cl,tt=T.length+cl,
   H=(g.hids||[]).map(hbid).filter(function(h){return h&&!h.archived}),w=goalWin(g),r=H.length?rngA(H,w.st,w.now):[0,0],
   tr=tt?td/tt:null,hr=r[1]?r[0]/r[1]:null,MS=g.ms||[],md=MS.filter(function(m){return m.done}).length,mr=MS.length?md/MS.length:null,parts=[tr,hr,mr].filter(function(x){return x!=null}),
   p=gst(g)==="done"?1:parts.length?parts.reduce(function(a,b){return a+b},0)/parts.length:null;
  return{p:p,tr:tr,hr:hr,td:td,tt:tt,hb:r[1],mr:mr,md:md,mt:MS.length}}
function goalTags(k,id){if(!plug("goals"))return"";var f=k==="h"?"hids":"tids",L=S.goals.filter(function(g){return gst(g)==="active"&&(g[f]||[]).includes(id)});if(!L.length)return"";
  return`<span class="gtags">${L.slice(0,3).map(g=>`<span class="gtag" title="Goal: ${esc(g.name)}"><i style="background:${g.color}"></i><span>${esc(g.name)}</span></span>`).join("")}${L.length>3?`<span class="gtag" title="${esc(L.slice(3).map(g=>g.name).join(", "))}">+${L.length-3}</span>`:""}</span>`}
function gDue(g){if(!g.due)return"";var d=D.days(pd(g.due),pd(TODAY)),od=d<0;
  return`<span class="tag" style="${od?"color:#e0527a;border-color:#e0527a":""}">${od?"Overdue "+(-d)+"d":d===0?"Due today":d+"d left"} · ${esc(g.due)}</span>`}
function gring(p,c){var r=34,C=2*Math.PI*r;
  return`<svg viewBox="0 0 84 84" width="84" height="84" role="img" aria-label="${p==null?"No progress yet":Math.round(p*100)+"% complete"}"><circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--cell)" stroke-width="9"/>${p?`<circle cx="42" cy="42" r="${r}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(C*p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 42 42)"/>`:""}<text x="42" y="47" text-anchor="middle" style="font-size:16px;font-weight:700;fill:var(--ink)">${p==null?"–":Math.round(p*100)+"%"}</text></svg>`}
function gCard(g){
  var s=gst(g),P=goalProg(g),w=goalWin(g),H=(g.hids||[]).map(hbid).filter(Boolean),
   T=(plug("tasks")?(g.tids||[]).map(tk).filter(Boolean):[]).sort(function(a,b){return(a.col==="done")-(b.col==="done")}),TM=6;
  var hrow=function(h){var r=rngA([h],w.st,w.now),d=stat(h,TODAY),sub=h.archived?"archived":(d==="done"?"done today · ":d==="pend"?"due today · ":"")+(r[1]?Math.round(r[0]/r[1]*100)+"%":"–")+" · "+streaks(h).cur+"d streak";
    return`<div class="gl${h.archived?" dim":""}"><span class="gic" style="color:${h.color}">${icon(h.icon,16)}</span><span class="gln">${esc(h.name)}</span><small>${sub}</small></div>`};
  var trow=function(t){return`<div class="gl${t.col==="done"?" dn":""}"><input type="checkbox" data-gtk="${t.id}" ${t.col==="done"?"checked":""} aria-label="Mark ${esc(t.title)} done"><span class="gln">${esc(t.title)}</span><small>${t.col==="done"?"":t.col==="doing"?"in progress":esc(t.due||"")}</small></div>`};
  var hs=H.length?H.map(hrow).join(""):`<p class="mini" style="padding:0">No habits linked yet.</p>`,
   ts=T.length?T.slice(0,TM).map(trow).join("")+(T.length>TM?`<p class="mini" style="padding:6px 0 0">+${T.length-TM} more. Open Edit to see them all.</p>`:""):`<p class="mini" style="padding:0">No tasks linked yet.</p>`;
  var MS=(g.ms||[]).slice().sort(function(a,b){return(a.done-b.done)||(a.due||"9999").localeCompare(b.due||"9999")}),nx=MS.find(function(m){return!m.done}),
   mtr=MS.length?`<div class="mtr" aria-hidden="true">${(g.ms||[]).map(function(m,i){return(i?`<u class="${m.done?"on":""}"></u>`:"")+`<i class="${m.done?"on":""}"></i>`}).join("")}</div>`:"",
   mrow=function(m){var od=!m.done&&m.due&&m.due<TODAY;return`<div class="gl${m.done?" dn":""}"><input type="checkbox" data-gms="${g.id}|${m.id}" ${m.done?"checked":""} aria-label="Mark milestone ${esc(m.name)} reached"><span class="gln">${esc(m.name)}</span><small style="${od?"color:#e0527a":""}">${m.done?"reached "+esc(m.doneAt||""):m.due?(od?"overdue · ":"")+esc(m.due):""}</small></div>`},
   ms=(MS.length?mtr+MS.map(mrow).join(""):`<p class="mini" style="padding:0">No milestones yet.</p>`)+(s==="active"?`<input type="text" class="gma" data-gma="${g.id}" maxlength="60" placeholder="Add a milestone and press Enter" aria-label="Add a milestone">`:""),
   live=H.filter(function(h){return!h.archived}).length,
   sum=`<div class="gsum"><span>Milestones: ${P.mt?`${P.md} of ${P.mt} reached`+(nx?` · next: ${esc(nx.name)}`:""):"none yet"}</span>${plug("tasks")?`<span>Tasks: ${P.tt?`${P.td} of ${P.tt} done`:"none linked"}</span>`:""}${hOn()?`<span>Habits: ${P.hr!=null?`${Math.round(P.hr*100)}% consistent, ${dk(w.st)>dk(addD(w.now,-29))?"since the goal started":"last 30 days"}`:live?"nothing scheduled yet":"none linked"}</span>`:""}</div>`,
   tags=(s==="done"?`<span class="tag">Achieved ${esc(g.doneAt||"")}</span>`:s==="archived"?`<span class="tag">Archived</span>`:gDue(g)),
   acts=s==="active"?`<button class="btn sm" data-gst="${g.id}|done">Mark achieved</button>${hOn()?`<button class="btn ghost sm" data-gaddh="${g.id}">+ Habit</button>`:""}${plug("tasks")?`<button class="btn ghost sm" data-gaddt="${g.id}">+ Task</button>`:""}<button class="btn ghost sm" data-gedit="${g.id}">Edit</button><button class="btn ghost sm" data-gst="${g.id}|archived">Archive</button>`:
    s==="done"?`<button class="btn ghost sm" data-gst="${g.id}|active">Reopen</button><button class="btn ghost sm" data-gedit="${g.id}">Edit</button><button class="btn ghost sm" data-gst="${g.id}|archived">Archive</button>`:
    `<button class="btn ghost sm" data-gst="${g.id}|active">Restore</button><button class="btn ghost sm" data-gedit="${g.id}">Edit</button>`;
  return`<div class="card gcard" style="--gc:${g.color}"><div class="gtop"><div class="gring">${gring(P.p,g.color)}</div><div class="gcm"><h2><span class="gic">${icon(g.icon||"i:flag",18)}</span>${esc(g.name)}</h2>${g.why?`<p class="gwhy">${esc(g.why)}</p>`:""}<div class="gtg">${tags}</div>${sum}</div></div><div class="gsec"><div class="gst"><span>Milestones</span><span>${P.mt?P.md+" / "+P.mt:0}</span></div>${ms}</div>${hOn()?`<div class="gsec"><div class="gst"><span>Habits</span><span>${H.length}</span></div>${hs}</div>`:""}${plug("tasks")?`<div class="gsec"><div class="gst"><span>Tasks</span><span>${T.length}</span></div>${ts}</div>`:""}<div class="gacts">${acts}</div></div>`}
function vGoals(){
  var A=S.goals,cnt=function(k){return A.filter(function(g){return gst(g)===k}).length},act=A.filter(function(g){return gst(g)==="active"}),
   pr=act.map(function(g){return goalProg(g).p}).filter(function(x){return x!=null}),avg=pr.length?pr.reduce(function(a,b){return a+b},0)/pr.length:null,
   soon=act.filter(function(g){return g.due&&pd(g.due)-pd(TODAY)<=14*864e5}).length,
   L=A.filter(function(g){return gst(g)===gtab}).sort(gtab==="done"?function(a,b){return(b.doneAt||"").localeCompare(a.doneAt||"")}:gsortFn);
  var tabs=`<div class="row wrap gtabs" style="gap:8px;margin:0 0 20px" role="group" aria-label="Goal status">${GSTAT.map(([k,l])=>`<button class="btn sm ${gtab===k?"":"ghost"}" data-gtab="${k}" aria-pressed="${gtab===k}" aria-label="${l} (${cnt(k)})" title="${l}"><span class="gti" aria-hidden="true">${sv(GSI[k],16,2)}</span><span class="gtl">${l}</span> <span class="gtc"><span class="gtp">(</span>${cnt(k)}<span class="gtp">)</span></span></button>`).join("")}</div>`;
  var none=!A.length?`<div class="card empty">No goals yet. A goal is something you are working towards.${hOn()||plug("tasks")?` Link ${[hOn()&&"the habits you repeat",plug("tasks")&&"the tasks you finish"].filter(Boolean).join(" and ")}, and its progress follows them.`:" Set milestones and tick them off as you go."}<br><br><button class="btn" data-gnew="1">${sv("plus",16,2.5)}New goal</button></div>`:
   `<div class="card empty">${gtab==="active"?"No active goals.":gtab==="done"?"No achieved goals yet.":"Nothing archived."}</div>`;
  return NBbare()+head("Goals","Say what you are working towards, then set milestones"+(hOn()||plug("tasks")?" and link the "+[hOn()&&"habits",plug("tasks")&&"tasks"].filter(Boolean).join(" and ")+" that get you there. One "+[hOn()&&"habit",plug("tasks")&&"task"].filter(Boolean).join(" or ")+" can serve several goals.":"."),`<button class="btn" data-gnew="1">${sv("plus",16,2.5)}New goal</button>`,"ghd")+
   (A.length?xkpi([[act.length,"active goals"],[cnt("done"),"achieved"],[xpc(avg),"average progress"],[soon,"due within 14 days"]]).replace('class="grid kpi"','class="grid kpi gkpi"')+tabs:"")+
   (L.length?`<div class="gg">${L.map(gCard).join("")}</div>`:none)}
function goalsCard(){
  var A=S.goals.filter(function(g){return gst(g)==="active"}).sort(gsortFn);if(!A.length)return"";
  return`<div class="card tcard"><div class="row between wrap" style="margin-bottom:6px"><h2 style="margin:0">Goals</h2><button class="btn ghost sm" data-gview="1">All goals</button></div>${A.slice(0,4).map(g=>{var P=goalProg(g),pc=P.p==null?0:Math.round(P.p*100);
   return`<div class="gl"><i class="gdot" style="background:${g.color}"></i><span class="gln">${esc(g.name)}</span>${g.due?`<small>${(function(){var d=D.days(pd(g.due),pd(TODAY));return d<0?"overdue":d+"d left"})()}</small>`:""}<span class="pbar" aria-hidden="true"><i style="width:${pc}%;background:${g.color}"></i></span><b style="width:40px;text-align:right">${P.p==null?"–":pc+"%"}</b></div>`}).join("")}${A.length>4?`<p class="mini" style="padding:8px 0 0">+${A.length-4} more on the Goals page.</p>`:""}</div>`}
/* chips in the habit and task dialogs (the other side of the many-to-many) */
function drawGPick(k){var set=k==="h"?gHs:gTs,box=$(k==="h"?"#hgl":"#tgl"),lb=box.previousElementSibling,on=plug("goals");box.style.display=on?"":"none";if(lb)lb.style.display=on?"":"none";if(!on)return;var L=S.goals.filter(function(g){return gst(g)==="active"||set.has(g.id)});
  box.innerHTML=L.length?L.map(g=>`<button type="button" class="fch gch ${set.has(g.id)?"on":""}" data-gp="${k}|${g.id}" aria-pressed="${set.has(g.id)}"><i class="gdot" style="background:${g.color}"></i>${esc(g.name)}</button>`).join(""):`<span class="mini" style="padding:0">No goals yet. Create one on the Goals page, then link it here.</span>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-gp]");if(!b)return;const[k,id]=b.dataset.gp.split("|"),set=k==="h"?gHs:gTs;set.has(id)?set.delete(id):set.add(id);drawGPick(k)});

/* guide page */
var gOpen=new Set(["start","habits"]);
var gCol=(function(){try{return localStorage.getItem("streaks-gcol")==="1"}catch(e){return false}})();
var guideTab=(function(){try{return localStorage.getItem("streaks-gtab")||"Getting started"}catch(e){return"Getting started"}})();
function vGuide(){
 const L=(a)=>"<ul>"+a.map(x=>"<li>"+x+"</li>").join("")+"</ul>",tip=t=>`<div class="gtip">${t}</div>`,
  hasLog=Object.values(S.logs||{}).some(d=>d&&Object.keys(d).length),
  items=gsuSteps(true).map(x=>[x.t,x.done,'data-gsu="'+x.id+'"',x.btn,x.sub]),dn=items.filter(i=>i[1]).length,
  chk=`<div class="gsu-bar" role="img" aria-label="${dn} of ${items.length} steps done"><i style="width:${Math.round(dn/items.length*100)}%"></i></div><div class="gcl">${items.map(i=>`<div class="gcr ${i[1]?"ok":""}"><span class="gdt">${i[1]?sv("check",12,3.5):""}</span><span class="gt">${i[0]}<small>${i[4]}</small></span>${i[1]?"":`<button class="btn ghost sm" ${i[2]}>${i[3]}</button>`}</div>`).join("")}</div>`,
  fl=[[0,"0 days"],[1,"1 to 2"],[3,"3 to 6"],[7,"7 to 29"],[30,"30+"]].map(x=>`<div>${fire(x[0],34)}${x[1]}</div>`).join(""),
  dl=["easy","moderate","challenging","extreme"].map(d=>dtag({diff:d})).join(" "),
  G=[
  ["start","Quick start","rocket",`<p>${dn===items.length?"You have done every setup step. Nice work.":"Work through these in any order. They tick themselves off as you go."} (${dn} of ${items.length})</p>${chk}<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:12px">${gsuHidden()?`<button type="button" class="btn ghost sm" data-gsushow="1">Show this checklist on Today</button>`:""}<button type="button" class="btn ghost sm" data-gsuwel="1">Replay the welcome</button></div>`],
  ["habits","Build habits that stick","target",`<p>Everything starts on the <b>Habits</b> page. Press <b>New habit</b> and choose how it should be tracked:</p>${L([
   "<b>Type</b>: Checkbox or Yes/No for simple habits. Number target (8 glasses) and Duration (20 min) let you log partial progress with the − and + buttons.",
   "<b>Schedule</b>: every day, weekdays, weekends, selected days, or every N days. Only scheduled days count toward your adherence, so rest days never hurt you.",
   "<b>Difficulty</b>: "+dl+" Harder habits count for more in weighted stats.",
   "<b>Category</b>: group habits into tabs on the Habits page. Use <b>Manage categories</b> to add your own.",
   "<b>Skip and notes</b>: tap the pencil on a Today card to skip a day on purpose or leave a note. Skipped days appear hatched and keep your streak safe."])}<p>Drag the grip on the Habits page to put the habits you track most on top. <b>Configure layout</b> switches between detailed cards and a compact list (15 per page).</p>${tip("Start smaller than feels useful. A habit you do on a bad day beats a perfect one you drop.")}`],
  ["today","Today and the focus roll","sun",`<p><b>Planner</b> opens as a book. Pick Today, Week, Month or Year from the tabs next to the Planner badge at the top. Tick the checkbox to complete a habit, or use − / + for number and duration habits. Your ring shows how much of today is done.</p>${L([
   "<b>Focus roll</b>: not sure where to start? Roll the dice and it picks one habit you still have to do today.",
   "<b>Mood check</b>: the face row in the sidebar logs how you feel today.",
   "<b>Left today badge</b>: when switched on in Settings, the number on the Planner icon is how many habits remain."])}${tip("Let the dice decide when you feel stuck. Starting is the hard part, and the roll takes the choosing out of it.")}`],
  ["streaks","Streaks and the fire","flame",`<p>A streak counts consecutive scheduled days you completed a habit. Miss a scheduled day and it resets. Skipped days and unscheduled days do not break it. The fire next to each streak grows as it does:</p><div class="gleg">${fl}</div><p>The <b>Streaks</b> tab in Insights ranks your habits by current and best streak and warns you about streaks at risk today.</p>`],
  ["goals","Goals and milestones","flag",`<p>A goal is something bigger than one habit. On <b>Goals</b> you can:</p>${L([
   "Add milestones, which are checkpoints with an optional date. Tick them as you reach them, or type a new one straight into the card.",
   "Link as many habits"+(plug("tasks")?" and tasks":"")+" as you like. One habit can serve several goals.",
   "Watch the progress ring. It blends milestones reached"+(plug("tasks")?", tasks done":"")+" and how consistent the linked habits were over the last 30 days.",
   "Press <b>Mark achieved</b> when you are done. Goals move to the Achieved tab."])}${tip("Aim for three to five milestones per goal. Fewer feels vague, more feels like a to-do list.")}`],
  ["tasks",plug("tasks")?"Tasks and the timer":"The timer","board",`${plug("tasks")?`<p><b>Tasks</b> are one-off steps. Use the Board (To do, In progress, Done) or the List, and drag cards between columns. Turn on <b>ADHD mode</b> to see one task at a time with short sprints.</p><p>Give a task a <b>sticker</b> and any number of <b>colored labels</b>. Labels are only colors: press <b>Edit legend</b> to say what each one means, and tap a color in the legend to show just those tasks.</p>`:""}<p>The <b>Timer</b> page has three tabs: <b>Pomodoros</b>, <b>Timers</b> and a <b>Sound library</b>. Press <b>Sound</b> on any timer to choose what it rings with and how loud. Link a timer to a duration habit and your focused minutes are logged for you${plug("tasks")?", or link it to a task to check it off when it ends. ":". "}Press <b>Focus</b> on a timer for a full-screen view of just that timer, with a Back button to return.</p>`],
  ["journal","Journal","journal",`<p>Write as many entries as you like each day. Add a mood, stickers and a cover photo, and sort them into categories. Entries count toward your achievements.</p>${tip("When a habit goes badly, write one line about why. Patterns show up faster than you expect.")}`],
  ["insights","Insights and dashboard tabs","chart",`<p>The <b>Planner</b>’s Week and Month pages hold your check-in grids. The <b>Check-in notes</b> tab on the Habits page lists every note and skip reason you logged on a habit. All the analytics live in <b>Insights</b>: Overview, Consistency, Correlations, Streaks, Trends, Breakdown, Timeline, Weekly report, Monthly retro, Year, Tasks and Notebook.</p>${L([
   "Adherence is completed divided by scheduled. Skipped days are left out.",
   "Use <b>Fill demo data</b> in Settings under Data to see how the charts look with history, then press <b>Remove demo data</b> there when you are done. The sample check-ins are removed, along with any achievements they unlocked."])}`],
  ["ach","Achievements and titles","star",`<p>Milestones like streaks, check-ins, journal entries and goals unlock <b>achievements</b>. Each one is also a <b>title</b> you can equip on your profile, and rank titles unlock as your total grows. Open <b>Edit profile</b> to equip up to three titles in the order you like, and to choose a picture, cover and frame.</p>`],
  ["schedule","Timetable and time blocks","hourglass",`<p>On <b>Calendar</b>, the <b>Timetable</b> tab is your week laid out hour by hour. Use it to show when you are free.</p>${L([
   "<b>Paint it</b>: pick Available, Tentative or Busy, then click or drag across the grid. Pick Erase to clear. Click a day name or a time to paint a whole day or row.",
   "<b>Blocks</b>: pick <b>Block</b> and drag over the grid to make one joined slot with a name, like University, Calculus or Work. Drag across several days to make the same block on each of them. <b>Add block</b> opens the same form without dragging.",
   "<b>Block form</b>: name (with quick picks), days, from and to times, colour, and <b>Counts as</b>. Busy, Tentative or Available blocks feed into your weekly totals and the “next free” card. “Don’t change my availability” keeps it a plain label.",
   "<b>Import CSV</b> adds many blocks at once from lines like “Calculus,Mon Wed Fri,9:00,10:30,busy,,Room 204” (colour and location are optional). <b>Edit or delete</b> a block by clicking it. While you are inside one, the “right now” card shows its name.",
   "<b>Move and quick actions</b>: drag a block to move it to another day or time. Dropping it somewhere invalid, such as off the grid or on top of another block, leaves it where it was. If a block covers several days, only the day you drag moves. <b>Right-click</b> a block for Edit, Duplicate, Copy and Delete. <b>Duplicate</b> attaches a copy to your pointer: left-click (or tap) the spot you want, or press Esc to cancel.",
   "<b>Resize, copy and paste</b>: drag the handles at the top or bottom of a block to change its time on every day it covers. <b>Copy</b> in the block form (or Ctrl/⌘+C on a selected block) copies it, and <b>Paste block</b> (or Ctrl/⌘+V) opens a new block with the same details so you can pick other days or times. Copied blocks are also stored as CSV text, so you can paste them into <b>Import CSV</b>.",
   "<b>Day starts, Day ends, Slot, Time format (AM / PM or 24-hour) and Week starts</b> change what the grid shows. Quick fill gives you Weekdays 9 to 5 or Evenings and weekends. Clear all removes painted cells but keeps your blocks."])}${tip("Make one block per lecture or subject, then use Counts as Busy so your free time shows up on its own.")}<button class="btn ghost sm" data-gg="sched">Open Timetable</button>`],
  ["calendar","Calendar and countdowns","calm",`<p>The <b>Calendar</b> puts everything with a date in one place. Switch between <b>Month, Week and Day</b>.</p><p>Pick a section at the top: <b>Calendar</b>, <b>Timetable</b> or <b>Countdowns</b>. Countdowns also show up on the calendar itself, on the day they fall (repeating ones on every occurrence). Use the <b>Countdowns</b> filter to hide them there.</p><p>The <b>Countdowns</b> section counts down to dates and events. Each one has a type, colour, name, date, optional time, a repeat rule, an optional reminder and a note. The tabs sort them into Upcoming, Custom, Dates, ${plug("goals")?"Goals, ":""}Events and Passed. Tap a countdown in the calendar to edit it, or add one on a specific day from the Day view.</p>`],
  ["notes","Notes","note",`<p><b>Notes</b> is for quick things that do not belong in a habit or the journal.</p>${L([
   "<b>Pin</b> what matters so it stays on top.",
   "File notes into <b>categories</b> (use the Categories button to manage them) and tag them with <b>labels</b>. Type a label and press Enter.",
   "<b>Drag</b> notes into any order, or sort by recently edited, newest, title or category.",
   "<b>Search</b> looks through titles, text and labels. When you are reading a note, press <b>E</b> to edit it."])}`],
  ["theme","Themes and colours","palette",`<p>Open <b>Settings, Theme and colors</b>. Everything here changes right away.</p>${L([
   "<b>Theme</b>: Light, Dark, Midnight, Forest, Grape, Mocha, Black (OLED), Rose, Sand, Ocean, five pastels (Blush, Lavender, Peach, Sky, Seafoam) and High contrast.",
   "<b>Navbar theme and Sidebar theme</b>: give the top bar and the side menu their own look, separate from the page.",
   "<b>Item colors</b>: colour the navbar and sidebar items with a rainbow, alternating colours or colours you pick yourself.",
   "<b>Gradients</b>: turn on a navbar or sidebar gradient, choose your colours and angle. While it is on, it replaces that bar’s theme.",
   "<b>Export and import</b>: in the colour editor under Saved themes, export one theme or all of them to a file and import them on another device.",
   "<b>Background colour</b>: use the theme’s own, or pick a colour. <b>Reset look</b> at the bottom of Settings puts the look back to default."])}${tip("Try High contrast or a pastel for a calmer screen. You can change it any time and nothing is lost.")}<button class="btn ghost sm" data-gg="settings">Open settings</button>`],
  ["bg","Background image","camera",`<p>Put your own picture behind every page. Find it under <b>Settings, Theme and colors, Background</b>.</p>${L([
   "<b>Choose image</b> to upload one. It is shrunk and stored in this browser only. <b>Remove image</b> takes it away.",
   "<b>Image dimming</b>: 0 to 100%. Raise it until text is easy to read. At 100% the image is fully covered by your background colour.",
   "<b>Image blur</b>: 0 to 40 px softens the picture.",
   "<b>Glass effect</b>: Off to 100%. Cards stay solid by default. The glass effect frosts them over the image so it shows through.",
   "The dimming, blur and glass controls switch on once you have chosen an image."])}${tip("A busy photo reads best with some dimming and a little blur. A calm one can go lighter.")}<button class="btn ghost sm" data-gg="settings">Open settings</button>`],
  ["stickers","Stickers and icons","sticker",`<p>Stickers are the little pictures you pick for habits, goals, journal entries and your profile. Every picker has the same rail of categories along the top.</p>${L([
   "<b>Built-in icons</b> are sorted into categories. <b>All</b> shows everything, and <b>Uploads</b> holds your own pictures.",
   "<b>Add your own</b>: open Uploads and press the <b>+</b> tile. GIFs stay animated.",
   "<b>Your own categories</b>: press the sliders button at the end of the rail to create sticker categories, rename them or delete them. Deleting one keeps its stickers under Uploads. These are separate from habit categories.",
   "<b>Edit an uploaded sticker</b>: right-click it, or press its pencil. You can rename it, move it to a category, replace or download the image, see where it is used, or delete it.",
   "<b>Favorites</b>: press the star on a sticker to keep it. There is no limit, and your favorites sit at the top of every sticker picker.","<b>Manage everything in one place</b>: Settings > Stickers and Settings > Sounds list your uploaded stickers and custom timer sounds so you can add, rename, edit or delete them. Built-in stickers and sounds can’t be deleted."])}`],
  ["profile","Profile, frames and titles","user",`<p>Press your name at the top of the sidebar to open your profile page, then <b>Edit profile</b> to set up your card.</p>${L([
   "<b>Picture</b>: upload one, then use Reposition to drag and zoom. GIFs stay animated (up to 5 MB).",
   "<b>Frame</b>: pick a built-in one, or upload a transparent PNG or GIF (up to 5 MB). It sits centred over your picture.",
   "<b>Cover photo</b>: add one and reposition it, or keep the theme gradient.",
   "<b>Titles</b>: equip up to three titles you have earned from Achievements. They show on your card in the order you pick, and the first one also shows beside your name in the sidebar."])}`],
  ["custom","Settings at a glance","sliders",`<p>Open <b>Settings</b> from the sidebar. Besides themes and the background image, you can change:</p>${L([
   "<b>Typography</b>: heading, subheading and text fonts, and the planner’s accent font moved to the Planner category.",
   "<b>Layout</b>: Comfortable or Compact density, the left-today badge, the Habits page layout (Detailed or Compact) and the interface scale from 75% to 150%.",
   "<b>Dashboard</b>: how much it shows (Minimal, Comfortable or Detailed), and which features show in the sidebar. Your data is kept when a feature is hidden.",
   "<b>ADHD-friendly</b>: calm view, quick capture and gentle reminders (see below).",
   (plug("goals")?"<b>Habit &amp; goal packs</b>: add ready-made bundles of habits and goals in one go, or save your own habits and goals as a pack.":"<b>Habit packs</b>: add ready-made bundles of habits in one go, or save your own habits as a pack."),
   "<b>Data</b>: backups and CSV, covered in Your data."])}<button class="btn ghost sm" data-gg="settings">Open settings</button>`],
  ["adhd","ADHD-friendly tools","brain",`<p>All of these are optional and off by default${plug("tasks")?", apart from the capture button":""}. Find them in <b>Settings, ADHD-friendly</b>.</p>${L([
   "<b>Calm view on Today</b>: shows only the next three things. Tap <b>Show everything</b> to see the rest.",
   ...(plug("tasks")?["<b>Quick capture</b>: press <b>C</b> anywhere, or use the round + button, to jot a thought down. It lands in a Tasks inbox you can sort later."]:[]),
   "<b>Gentle reminders</b>: set a morning, afternoon and evening time. Leave one empty to skip it. They only show while mellodii is open in a tab. Allow notifications first.",
   ...(plug("tasks")?["<b>Tasks ADHD mode</b>: one task at a time with short sprints.","<b>Break it down</b>: split a big task into small steps. Make the first step almost silly-small."]:[])])}`],
  ["data","Your data","shield",`<p>Everything is stored in this browser only. There are no accounts and nothing is sent anywhere. That also means clearing site data erases it. Find these under <b>Settings, Data</b>.</p>${L([
   "<b>Full backup (ZIP)</b>: your data as JSON plus every photo, GIF, sticker and custom sound as its own file. <b>JSON only</b> gives one file with the media inside it.",
   "<b>Import</b> takes a .zip or an older .json backup and replaces your current data.",
   "<b>Export as CSV</b>: pick the sections you want and open them in Excel or Google Sheets. <b>Import from CSV</b> shows a preview before anything changes, and the examples show the columns.",
   "<b>GIF storage</b>: GIFs live in browser storage. <b>Free up GIF space</b> removes ones nothing uses."])}${tip("Export once a week. It takes a few seconds and is the only safety net.")}`],
  ["tips","Habit tips that work","bulb",L([
   "<b>Anchor it</b> to something you already do. After coffee, I read for 5 minutes.",
   "<b>Never miss twice</b>. One missed day is noise, two is the start of a new habit.",
   "<b>Cap your list</b>. Three to five habits you actually finish beat fifteen you scatter across.",
   "<b>Match difficulty to energy</b>. Keep a few easy wins to protect your streaks on hard days.",
   "<b>Review weekly</b>. Check Insights on Sunday and change one thing: a smaller target, a different day or a better time."])]
 ];
 const GC=[["Getting started",["start"]],["Habits and tracking",["habits","today","streaks","insights"]],["Goals and planning",["goals","tasks","schedule","calendar"]],["Journal and notes",["journal","notes"]],["Make it yours",["theme","bg","stickers","custom"]],["Profile and rewards",["profile","ach"]],["Focus and wellbeing",["adhd"]],["Data and tips",["data","tips"]]],gm={};G.forEach(g=>gm[g[0]]=g);
 const grp=GC.map(([n,ids])=>[n,ids.filter(i=>(i!=="goals"||plug("goals"))&&(i!=="tasks"||plug("tasks")||plug("timer"))).map(i=>gm[i]).filter(Boolean)]).filter(x=>x[1].length),sec=g=>`<details class="card gd" id="gd-${g[0]}" data-gd="${g[0]}" ${gOpen.has(g[0])?"open":""}><summary>${sv(g[2],18)}<span>${g[1]}</span></summary><div class="gb">${g[3]}</div></details>`;
 const gHead=head("Guide","Short how-tos to get the most out of mellodii, grouped by topic. Open any section, or jump straight to one.");
 const mob=matchMedia("(max-width:600px)").matches;
 if(!mob){return `<div class="glay${gCol?" gc":""}"><button type="button" class="gbar" data-gtoggle aria-expanded="false" aria-controls="gside"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span class="gbt"><small>Topics</small><b id="gcur">${grp[0][1][0][1]}</b></span></button><div class="gscrim" data-gtoggle></div><nav class="gside" id="gside" aria-label="Guide topics"><div class="gsh"><b>Topics</b><button type="button" class="gsx" data-gtoggle aria-label="Close topics">×</button></div><button type="button" class="gcoll" data-gcol aria-pressed="${gCol}" aria-label="${gCol?"Show topic names":"Collapse topics"}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${gCol?"M9 6l6 6-6 6":"M15 6l-6 6 6 6"}"/></svg><span>Collapse</span></button>${grp.map(([n,l])=>`<div class="gng"><span class="gnl">${n}</span>${l.map(g=>`<button type="button" class="gnb" data-gj="${g[0]}" >${sv(g[2],15)}<span>${g[1]}</span></button>`).join("")}</div>`).join("")}</nav><div class="gmain">${gHead}${grp.map(([n,l])=>`<section class="gsc" aria-label="${n}"><h2 class="gch">${n}</h2><div class="guide">${l.map(sec).join("")}</div></section>`).join("")}</div></div>`}
 if(!grp.some(x=>x[0]===guideTab))guideTab=grp[0][0];
 const gc=grp.find(x=>x[0]===guideTab);if(!gc[1].some(x=>gOpen.has(x[0])))gOpen.add(gc[1][0][0]);
 const gbar=NB(sv(gc[1][0][2],18,2)+"<span>"+esc(gc[0])+"</span>",'<div class="dtabs" role="tablist" aria-label="Guide topics">'+grp.map(([n,l])=>'<button type="button" role="tab" data-gtab="'+esc(n)+'" aria-selected="'+(n===guideTab)+'" class="'+(n===guideTab?"on":"")+'" tabindex="'+(n===guideTab?0:-1)+'">'+sv(l[0][2],18,2)+"<span>"+esc(n)+"</span></button>").join("")+"</div>");
 return gbar+`<div class="amain">${gHead}<section class="gsc" aria-label="${esc(gc[0])}"><h2 class="gch">${esc(gc[0])}</h2><div class="guide">${gc[1].map(sec).join("")}</div></section></div>`}
$("#main").addEventListener("toggle",e=>{const d=e.target;if(!d.matches||!d.matches("details[data-gd]"))return;d.open?gOpen.add(d.dataset.gd):gOpen.delete(d.dataset.gd)},true);
$("#main").addEventListener("click",e=>{const g=a=>e.target.closest(a);let b;
 if(b=g("[data-gg]")){const v=b.dataset.gg;if(v==="settings"){openSettings();return}view=v;render();$("#main").scrollTop=0;return}
 if(b=g("[data-aj]")){const el=document.getElementById("ach-"+b.dataset.aj);if(el)el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});return}
 if(b=g("[data-gj]")){const id=b.dataset.gj;gOpen.add(id);const d=document.getElementById("gd-"+id);if(d){d.open=true;d.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})}}
 if(b=g("[data-atab]")){achTab=b.dataset.atab;try{localStorage.setItem("streaks-atab",achTab)}catch(x){}render();$("#main").scrollTop=0;const t=document.querySelector(".dtabs .on");if(t)t.focus({preventScroll:true});return}
 if(b=g("[data-gtab]")){guideTab=b.dataset.gtab;try{localStorage.setItem("streaks-gtab",guideTab)}catch(x){}render();$("#main").scrollTop=0;const t=document.querySelector(".dtabs .on");if(t)t.focus({preventScroll:true});return}
});


(function(){var m=$("#main"),L=function(){return m.querySelector(".glay")};
function setOpen(o){var l=L();if(!l)return;l.classList.toggle("open",o);var b=l.querySelector(".gbar");if(b)b.setAttribute("aria-expanded",o)}
m.addEventListener("click",function(e){if(e.target.closest("[data-gcol]")){var l0=L();if(!l0)return;gCol=!gCol;try{localStorage.setItem("streaks-gcol",gCol?"1":"0")}catch(x){}l0.classList.toggle("gc",gCol);var cb=l0.querySelector(".gcoll");if(cb){var t=gCol?"Show topic names":"Collapse topics";cb.setAttribute("aria-pressed",gCol);cb.setAttribute("aria-label",t);cb.querySelector("path").setAttribute("d",gCol?"M9 6l6 6-6 6":"M15 6l-6 6 6 6")}gtipHide();return}
if(e.target.closest("[data-gtoggle]")){var l=L();if(l)setOpen(!l.classList.contains("open"));return}
 if(e.target.closest(".gnb"))setOpen(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){var l=L();if(l&&l.classList.contains("open"))setOpen(false)}});
var raf=0;function spy(){raf=0;var l=L();if(!l)return;var mr=m.getBoundingClientRect(),mx=m.scrollHeight-m.clientHeight,pr=mx>0?Math.max(0,Math.min(1,m.scrollTop/mx)):0,top=mr.top+90+pr*Math.max(0,m.clientHeight-110),cur=null;l.querySelectorAll("details.gd,[data-asec]").forEach(function(d){if(d.getBoundingClientRect().top<=top)cur=d});
 if(!cur)cur=l.querySelector("details.gd,[data-asec]");if(!cur)return;var id=cur.dataset.gd||cur.dataset.asec;
 l.querySelectorAll(".gnb").forEach(function(b){var on=(b.dataset.gj||b.dataset.aj)===id;b.classList.toggle("on",on);if(on)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current")});
 var c=l.querySelector("#gcur"),a=l.querySelector('.gnb[data-gj="'+id+'"] span,.gnb[data-aj="'+id+'"] span');if(c&&a)c.textContent=a.textContent}
m.addEventListener("scroll",function(){if(!raf)raf=requestAnimationFrame(spy)},{passive:true});
new MutationObserver(function(){if(L())spy()}).observe(m,{childList:true})})();
(function(){try{matchMedia("(max-width:600px)").addEventListener("change",function(){if(view==="ach"||view==="guide")render()})}catch(e){}})();
/* achievements: collapse / expand a group card */
(function(){var m=$("#main");
function save(){try{localStorage.setItem("streaks-acol",JSON.stringify([...achCol]))}catch(e){}}
function set(c,on){var k=c.dataset.asec,h=c.querySelector(".ach-h[data-acol]");if(on)achCol.add(k);else achCol.delete(k);c.classList.toggle("acol",on);if(h)h.setAttribute("aria-expanded",!on)}
function tog(h){var c=h.closest(".asec");if(!c)return;set(c,!c.classList.contains("acol"));save()}
m.addEventListener("click",function(e){var all=e.target.closest("[data-acolall]");
 if(all){var on=all.dataset.acolall==="1";m.querySelectorAll(".card.asec[data-asec]").forEach(function(c){set(c,on)});save();return}
 var h=e.target.closest(".ach-h[data-acol]");if(h)tog(h)});
m.addEventListener("keydown",function(e){if(e.key!=="Enter"&&e.key!==" ")return;var h=e.target.closest&&e.target.closest(".ach-h[data-acol]");if(h&&e.target===h){e.preventDefault();tog(h)}})})();
/* timetable blocks: press and hold (touch or pen) = right-click menu */
(function(){var tm=0,hd=0,st=null,lp=false,eat=0;
function clr(){clearTimeout(tm);clearTimeout(hd);st=null;document.querySelectorAll("#wkbox .wkhold").forEach(function(n){n.classList.remove("wkhold")})}
document.addEventListener("pointerdown",function(e){clr();lp=false;
 if(e.pointerType==="mouse"||e.button!==0||(typeof wkPl!=="undefined"&&wkPl)||(typeof wkRz!=="undefined"&&wkRz))return;
 var el=e.target.closest&&e.target.closest(".wkb");if(!el||e.target.closest(".wkrz"))return;
 st={x:e.clientX,y:e.clientY,el:el};
 hd=setTimeout(function(){if(st)st.el.classList.add("wkhold")},140);
 tm=setTimeout(function(){if(!st)return;var el=st.el,x=st.x,y=st.y;st=null;
  var b=(S.wk.blocks||[]).find(function(q){return q.id===el.dataset.wkb});if(!b)return;
  var r=el.getBoundingClientRect(),p=wkPos(r.left+r.width/2,r.top+r.height/2);if(!p.ok)return;
  lp=true;try{if(navigator.vibrate)navigator.vibrate(14)}catch(z){}
  wkMenu(b,wkOrder()[p.ci],x,y)},480)},true);
document.addEventListener("pointermove",function(e){if(st&&Math.hypot(e.clientX-st.x,e.clientY-st.y)>10)clr()},true);
["pointerup","pointercancel"].forEach(function(n){document.addEventListener(n,function(){clr();if(lp){eat=Date.now()+600;lp=false}},true)});
document.addEventListener("click",function(e){if(Date.now()<eat&&e.target.closest&&e.target.closest(".wkb")){e.preventDefault();e.stopPropagation();eat=0}},true);
try{matchMedia("(max-width:600px)").addEventListener("change",function(){if(view==="cal"&&calMode==="sched")render()})}catch(e){}})();
/* goal dialog */
function gprow(k,id,ic,name,sub,on,dim){return`<label class="gp${dim?" dim":""}"><input type="checkbox" data-gk="${k}|${id}" ${on?"checked":""}>${ic}<span class="gpn">${esc(name)}</span>${sub?`<small>${esc(sub)}</small>`:""}</label>`}
function gCount(){$("#ghn").textContent=gdH.size?gdH.size+" linked":"";$("#gtn").textContent=gdT.size?gdT.size+" linked":""}
function drawGIcons(){drawGCur();if(!stIsOpen("goal"))return;const A=allSt(),okG=v=>v.startsWith("s:")||GICONS.includes(v);$("#gfav").innerHTML=favRow("data-fg",okG);$("#gi").innerHTML=catPicker(GICONS,gCat,"data-gc",s=>{const n=A.indexOf(s),att=`data-gi="${s}" aria-pressed="${s===gdIc}" title="${esc(stname(s))}"`;return n<0?`<button type="button" class="stk ${s===gdIc?"sel":""}" ${att}>${icon(s)}</button>`:stw(s,n,att,s===gdIc)},upTile('data-up="1"'),"No uploads yet. Use the + tile to add one.")}
function drawGoalDlg(){
  drawGIcons();
  const H=S.habits.filter(h=>!h.archived||gdH.has(h.id));
  $("#ghp").innerHTML=H.length?H.map(h=>gprow("h",h.id,`<span class="gic" style="color:${h.color}">${icon(h.icon,16)}</span>`,h.name,h.archived?"archived":h.cat,gdH.has(h.id),h.archived)).join(""):`<p class="mini" style="padding:8px">No habits yet. Create one on the Habits page.</p>`;
  const ton=plug("tasks"),gtl=$("#gtp").previousElementSibling,gnt=$("#gdnote");$("#gtp").style.display=ton?"":"none";if(gtl)gtl.style.display=ton?"":"none";if(gnt)gnt.textContent=ton?"A habit or task can serve more than one goal. You can also link goals from the habit and task dialogs.":"A habit can serve more than one goal. You can also link goals from the habit dialog.";
  const T=[...S.tasks].sort((a,b)=>(a.col==="done")-(b.col==="done")),cn=c=>(COLS.find(x=>x[0]===c)||["",""])[1];
  $("#gtp").innerHTML=T.length?T.map(t=>gprow("t",t.id,"",t.title,cn(t.col),gdT.has(t.id),t.col==="done")).join(""):`<p class="mini" style="padding:8px">No tasks yet. Create one on the Tasks page.</p>`;
  gCount()}
function drawGM(focusLast){const b=$("#gmp");b.innerHTML=gdM.map((m,i)=>`<div class="gmr" data-i="${i}"><input type="checkbox" data-gmd ${m.done?"checked":""} aria-label="Reached"><input type="text" data-gmn maxlength="60" value="${esc(m.name)}" placeholder="Milestone, e.g. First 5K run" aria-label="Milestone name"><input type="date" data-gmu value="${esc(m.due||"")}" aria-label="Milestone date"><button type="button" class="btn ghost sm" data-gmx aria-label="Remove milestone">×</button></div>`).join("");$("#gmn2").textContent=gdM.length?gdM.length+" set":"";if(focusLast){const x=b.querySelectorAll("[data-gmn]");if(x.length)x[x.length-1].focus()}}
function gmAdd(){gdM.push({id:uid(),name:"",due:"",done:false,doneAt:""});drawGM(true)}
$("#gma2").onclick=gmAdd;
$("#gmp").addEventListener("input",e=>{const r=e.target.closest(".gmr");if(!r)return;const m=gdM[+r.dataset.i];if(!m)return;if(e.target.matches("[data-gmn]"))m.name=e.target.value;else if(e.target.matches("[data-gmu]"))m.due=e.target.value;else if(e.target.matches("[data-gmd]")){m.done=e.target.checked;m.doneAt=m.done?(m.doneAt||TODAY):""}});
$("#gmp").addEventListener("click",e=>{const x=e.target.closest("[data-gmx]");if(!x)return;gdM.splice(+x.closest(".gmr").dataset.i,1);drawGM()});
$("#gmp").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches("[data-gmn]")){e.preventDefault();if(e.target.value.trim())gmAdd()}});
function openGoal(id){goalEd=id?S.goals.find(g=>g.id===id):null;const g=goalEd||{};gdM=(g.ms||[]).map(m=>({...m}));
  $("#gdt").textContent=goalEd?"Edit goal":"New goal";$("#gn").value=g.name||"";$("#gw").value=g.why||"";$("#gdu").value=g.due||"";$("#gc").value=g.color||PAL[S.goals.length%PAL.length];
  gdIc=g.icon||"i:flag";gdH=new Set(g.hids||[]);gdT=new Set(g.tids||[]);$("#gdl").style.display=goalEd?"":"none";drawGoalDlg();drawGM();$("#gdlg").showModal();$("#gn").focus()}
$("#gfav").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.fv!==undefined){toggleFav(allSt()[+b.dataset.fv]);render();return drawGIcons()}if(b.dataset.fg!==undefined){const v=favList()[+b.dataset.fg];if(v){gdIc=v;drawGCur();stClose()}}};
$("#gi").onclick=e=>{if(e.target.closest("[data-up]"))return $("#upf").click();const c=e.target.closest("[data-gc]");if(c){gCat=c.dataset.gc;return drawGIcons()}const fv=e.target.closest("[data-fv]");if(fv){toggleFav(allSt()[+fv.dataset.fv]);render();return drawGIcons()}const sk=e.target.closest("[data-ske]");if(sk)return openSk(sk.dataset.ske);const b=e.target.closest("[data-gi]");if(!b)return;gdIc=b.dataset.gi;$("#gi").querySelectorAll("[data-gi]").forEach(x=>{const on=x.dataset.gi===gdIc;x.classList.toggle("sel",on);x.setAttribute("aria-pressed",on)});drawGCur();stClose()};
$("#gdlg").addEventListener("change",e=>{const c=e.target.closest&&e.target.closest("[data-gk]");if(!c)return;const[k,id]=c.dataset.gk.split("|"),set=k==="h"?gdH:gdT;c.checked?set.add(id):set.delete(id);gCount()});
$("#gn").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();$("#gsv").click()}};
$("#gcx").onclick=()=>$("#gdlg").close();
$("#gsv").onclick=()=>{const n=$("#gn").value.trim();if(!n){$("#gn").focus();return}
  const o={name:n.slice(0,60),why:$("#gw").value.trim().slice(0,240),due:$("#gdu").value,color:$("#gc").value,icon:gdIc,hids:[...gdH].filter(hbid),tids:[...gdT].filter(tk),ms:gdM.filter(m=>m.name.trim()).map(m=>({id:m.id,name:m.name.trim().slice(0,60),due:m.due||"",done:!!m.done,doneAt:m.done?(m.doneAt||TODAY):""}))};
  if(goalEd)Object.assign(goalEd,o);else{S.goals.push({id:uid(),status:"active",start:TODAY,cleared:0,...o});gtab="active"}
  save();$("#gdlg").close();render()};
$("#gdl").onclick=async ()=>{if(goalEd&&await uiConfirm(`Delete the goal “${goalEd.name}”? Its habits and tasks are kept.`)){S.goals=S.goals.filter(g=>g!==goalEd);save();$("#gdlg").close();render()}};
$("#main").addEventListener("keydown",e=>{const t=e.target;if(e.key!=="Enter"||!t.matches||!t.matches("[data-gma]"))return;e.preventDefault();const n=t.value.trim(),x=S.goals.find(q=>q.id===t.dataset.gma);if(!n||!x)return;x.ms=x.ms||[];x.ms.push({id:uid(),name:n.slice(0,60),due:"",done:false,doneAt:""});save();render();const f=document.querySelector('[data-gma="'+x.id+'"]');if(f)f.focus()});
$("#main").addEventListener("click",e=>{const g=a=>e.target.closest(a);let b;
  if(g("[data-gnew]"))return openGoal();
  if(b=g("[data-gedit]"))return openGoal(b.dataset.gedit);
  if(b=g("[data-gtab]")){gtab=b.dataset.gtab;return render()}
  if(b=g("[data-gst]")){const[i,s]=b.dataset.gst.split("|"),x=S.goals.find(q=>q.id===i);if(x){x.status=s;if(s==="done")x.doneAt=TODAY;else delete x.doneAt;save();render()}return}
  if(b=g("[data-gms]")){const[gi,mi]=b.dataset.gms.split("|"),x=S.goals.find(q=>q.id===gi),m=x&&(x.ms||[]).find(q=>q.id===mi);if(m){m.done=!m.done;m.doneAt=m.done?TODAY:"";save();render()}return}
  if(b=g("[data-gtk]")){const t=tk(b.dataset.gtk);if(t){setCol(t,t.col==="done"?"todo":"done");save();render()}return}
  if(b=g("[data-gaddh]")){openDlg();gHs.add(b.dataset.gaddh);drawGPick("h");return}
  if(b=g("[data-gaddt]")){openTk();gTs.add(b.dataset.gaddt);drawGPick("t");return}
  if(g("[data-gview]")){view="goals";render()}});

/* ---- Countdowns: custom countdowns, important dates, event reminders and goal deadlines ---- */
var CDK={custom:["Countdown","hourglass"],date:["Important date","star"],event:["Event","bell"],goal:["Goal deadline","flag"]};
var CDT=[["up","Upcoming"],["custom","Custom"],["date","Dates"],["goal","Goals"],["event","Events"],["past","Passed"]];
var CDR=[[-1,"No reminder"],[0,"On the day"],[1,"1 day before"],[2,"2 days before"],[3,"3 days before"],[7,"1 week before"],[14,"2 weeks before"],[30,"1 month before"]];
var CDREP=[["none","Doesn’t repeat"],["weekly","Every week"],["monthly","Every month"],["yearly","Every year"]];
var cdtab="up",cdEd=null;
try{var cdv=localStorage.getItem("streaks-cdtab");if(CDT.some(function(x){return x[0]===cdv}))cdtab=cdv}catch(e){}
var cdNow=function(){return dk(new Date())};
var cdNK=function(){return cdtab==="date"?"date":cdtab==="event"?"event":"custom"};
function cdNext(c,now){
  var d=c.date;if(!c.rep||c.rep==="none")return d;
  var t=pd(d),f=pd(now);if(t>=f)return d;
  if(c.rep==="weekly"){var n=Math.ceil(D.days(f,t)/7);return dk(addD(t,n*7))}
  var m=t.getMonth(),dd=t.getDate();
  if(c.rep==="monthly"){var yy=f.getFullYear(),mm=f.getMonth();
    for(var i=0;i<3;i++){var dim=D.dim(yy,mm),x=new Date(yy,mm,Math.min(dd,dim));if(x>=f)return dk(x);mm++;if(mm>11){mm=0;yy++}}
    return d}
  for(var y=f.getFullYear();y<f.getFullYear()+9;y++){var dm=D.dim(y,m),z=new Date(y,m,Math.min(dd,dm));if(z>=f)return dk(z)}
  return d}
function cdItems(){
  var now=cdNow(),out=[];
  S.cds.forEach(function(c){out.push(Object.assign({},c,{ro:false}))});
  (plug("goals")?S.goals:[]).filter(function(g){return gst(g)==="active"}).forEach(function(g){
    if(g.due)out.push({id:"g:"+g.id,kind:"goal",name:g.name,date:g.due,time:"",rep:"none",remind:7,color:g.color,note:"",ro:true,gid:g.id});
    (g.ms||[]).filter(function(m){return!m.done&&m.due}).forEach(function(m){out.push({id:"m:"+g.id+"|"+m.id,kind:"goal",name:m.name,sub:g.name,date:m.due,time:"",rep:"none",remind:3,color:g.color,note:"",ro:true,gid:g.id})})});
  return out.map(function(c){
    var nk=cdNext(c,now),tgt=new Date(nk+"T"+(c.time||"00:00")),ms=tgt-new Date(),days=D.days(pd(nk),pd(now)),rep=c.rep&&c.rep!=="none";
    return Object.assign({},c,{nk:nk,tgt:tgt,ms:ms,days:days,past:!rep&&(days<0||(days===0&&!!c.time&&ms<0))})})}
var cdDue=function(c){return!c.past&&c.remind>=0&&c.days<=c.remind};
var cdTm=function(t){return new Date("1970-01-01T"+t).toLocaleTimeString("en",{hour:"numeric",minute:"2-digit"})};
var cdHM=function(ms){return Math.floor(ms/36e5)+"h "+Math.floor(ms%36e5/6e4)+"m"};
function cdBig(c){
  var a=Math.abs(c.days);
  if(c.past)return a===0?["0","today"]:[String(a),"day"+(a===1?"":"s")+" ago"];
  if(c.days===0)return c.time&&c.ms>0?[cdHM(c.ms),"left today"]:["Today",""];
  return[String(c.days),"day"+(c.days===1?"":"s")+" left"]}
var cdShort=function(c){return c.days===0?"today"+(c.time?" at "+cdTm(c.time):""):c.days===1?"tomorrow":"in "+c.days+" days"};
function cdCard1(c){
  var k=CDK[c.kind]||CDK.custom,bg=cdBig(c),rep=c.rep&&c.rep!=="none",
   when=pd(c.nk).toLocaleDateString("en",{weekday:"short",day:"numeric",month:"short",year:"numeric"})+(c.time?" · "+cdTm(c.time):""),
   yrs=c.rep==="yearly"?(+c.nk.slice(0,4))-(+c.date.slice(0,4)):0,
   tags='<span class="tag">'+k[0]+"</span>"+(rep?'<span class="tag">'+CDREP.find(function(r){return r[0]===c.rep})[1].toLowerCase()+"</span>":"")+(yrs>0?'<span class="tag">year '+yrs+"</span>":"")+(cdDue(c)?'<span class="tag cdrem">Reminder</span>':""),
   from=pd(c.created||c.date),tot=pd(c.date)-from,pr="";
  if(c.kind==="custom"&&!c.past&&tot>0){var p=Math.max(0,Math.min(1,(pd(cdNow())-from)/tot));pr='<div class="pbar cdpr" aria-hidden="true"><i style="width:'+Math.round(p*100)+"%;background:"+c.color+'"></i></div><p class="mini" style="padding:6px 0 0">'+Math.round(p*100)+"% of the way there</p>"}
  var acts=c.ro?'<button class="btn ghost sm" data-gedit="'+c.gid+'">Open goal</button>':'<button class="btn ghost sm" data-cdedit="'+c.id+'">Edit</button>'+(c.past?'<button class="btn ghost sm" data-cddel="'+c.id+'">Remove</button>':"");
  return'<div class="card cdc'+(c.past?" cdp":"")+'" style="--gc:'+esc(c.color)+'"><div class="cdtop"><div class="cdn'+(bg[0].length>4?" s":"")+'"><b>'+esc(bg[0])+"</b><span>"+bg[1]+'</span></div><div class="gcm"><h2><span class="gic" style="color:'+esc(c.color)+'">'+sv(k[1],18)+"</span>"+esc(c.name)+"</h2>"+(c.sub?'<p class="gwhy" style="margin:0 0 2px">Goal: '+esc(c.sub)+"</p>":"")+'<p class="gwhy" style="margin:0 0 8px">'+esc(when)+'</p><div class="gtg">'+tags+"</div></div></div>"+(c.note?'<p class="cdnote">'+esc(c.note)+"</p>":"")+pr+'<div class="gacts">'+acts+"</div></div>"}
function vCd(){
  if(cdtab==="goal"&&!plug("goals"))cdtab="up";
  var L=cdItems(),up=L.filter(function(c){return!c.past}),pa=L.filter(function(c){return c.past}),
   cnt=function(k){return k==="up"?up.length:k==="past"?pa.length:up.filter(function(c){return c.kind===k}).length},
   shown=cdtab==="past"?pa.sort(function(a,b){return b.tgt-a.tgt}):(cdtab==="up"?up:up.filter(function(c){return c.kind===cdtab})).sort(function(a,b){return a.tgt-b.tgt}),
   nx=up.slice().sort(function(a,b){return a.tgt-b.tgt})[0],
   R=up.filter(cdDue).sort(function(a,b){return a.tgt-b.tgt}),
   banner=R.length?'<div class="card cdbn" role="status"><h2>'+sv("bell",18)+" Coming up</h2>"+R.slice(0,6).map(function(c){return'<div class="gl"><i class="gdot" style="background:'+esc(c.color)+'"></i><span class="gln">'+esc(c.name)+"</span><small>"+cdShort(c)+"</small></div>"}).join("")+"</div>":"",
   tabs='<div class="row wrap" style="gap:8px;margin:0 0 20px" role="group" aria-label="Countdown filter">'+CDT.filter(function(t){return t[0]!=="goal"||plug("goals")}).map(function(t){return'<button class="btn sm '+(cdtab===t[0]?"":"ghost")+'" data-cdtab="'+t[0]+'" aria-pressed="'+(cdtab===t[0])+'">'+t[1]+" ("+cnt(t[0])+")"+"</button>"}).join("")+"</div>",
   nk=cdtab==="date"?"date":cdtab==="event"?"event":"custom",
   none='<div class="card empty">'+(cdtab==="goal"?"No goal deadlines yet. They appear here on their own from the target date and milestone dates you set on a goal.<br><br><button class=\"btn\" data-gnew=\"1\">"+sv("plus",16,2.5)+"New goal</button>":cdtab==="past"?"Nothing has passed yet.":!L.length?"No countdowns yet. Count down to a trip, a launch, a birthday or anything else you are looking forward to.<br><br><button class=\"btn\" data-cdnew=\""+nk+"\">"+sv("plus",16,2.5)+"New countdown</button>":"Nothing here right now.")+"</div>";
  return xkpi([[up.length,"upcoming"],[nx?(nx.days<=0?"Today":nx.days+"d"):"–","until the next one"],[up.filter(function(c){return c.days<=7}).length,"within 7 days"],[pa.length,"passed"]])+banner+tabs+
   (shown.length?'<div class="gg">'+shown.map(cdCard1).join("")+"</div>":none)}
function cdCard(){
  var R=cdItems().filter(cdDue).sort(function(a,b){return a.tgt-b.tgt});if(!R.length)return"";
  return'<div class="card tcard"><div class="row between wrap" style="margin-bottom:6px"><h2 style="margin:0">Coming up</h2><button class="btn ghost sm" data-cdview="1">All countdowns</button></div>'+R.slice(0,4).map(function(c){return'<div class="gl"><i class="gdot" style="background:'+esc(c.color)+'"></i><span class="gln">'+esc(c.name)+"</span><small>"+cdShort(c)+"</small></div>"}).join("")+(R.length>4?'<p class="mini" style="padding:8px 0 0">+'+(R.length-4)+" more in Calendar › Countdowns.</p>":"")+"</div>"}
/* dialog */
function cdSync(){var k=$("#cdfk").value;$("#cdftw").style.display=k==="date"?"none":"";$("#cdfrw").style.display=k==="custom"?"none":""}
function openCd(id,kind,date){
  cdEd=id?S.cds.find(function(c){return c.id===id}):null;var c=cdEd||{};
  $("#cdfdt").textContent=cdEd?"Edit countdown":"New countdown";
  $("#cdfk").innerHTML=["custom","date","event"].map(function(k){return'<option value="'+k+'">'+CDK[k][0]+"</option>"}).join("");$("#cdfk").value=c.kind||kind||"custom";
  $("#cdfrp").innerHTML=CDREP.map(function(r){return'<option value="'+r[0]+'">'+r[1]+"</option>"}).join("");$("#cdfrp").value=c.rep||"none";
  $("#cdfrm").innerHTML=CDR.map(function(r){return'<option value="'+r[0]+'">'+r[1]+"</option>"}).join("");
  $("#cdfrm").value=String(cdEd?c.remind:({custom:-1,date:7,event:1})[$("#cdfk").value]);
  $("#cdfn").value=c.name||"";$("#cdfd").value=c.date||date||dk(addD(new Date(),7));$("#cdftm").value=c.time||"";$("#cdfc").value=c.color||PAL[S.cds.length%PAL.length];$("#cdfno").value=c.note||"";
  $("#cdferr").textContent="";$("#cdfdl").style.display=cdEd?"":"none";cdSync();$("#cddlg").showModal();$("#cdfn").focus()}
$("#cdfk").onchange=function(){cdSync();if(!cdEd)$("#cdfrm").value=String(({custom:-1,date:7,event:1})[$("#cdfk").value])};
$("#cdx").onclick=function(){$("#cddlg").close()};
$("#cdfn").onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();$("#cdsv").click()}};
$("#cdsv").onclick=function(){
  var n=$("#cdfn").value.trim(),d=$("#cdfd").value,k=$("#cdfk").value,er=$("#cdferr");
  if(!n){er.textContent="Give it a name.";$("#cdfn").focus();return}
  if(!d){er.textContent="Pick a date.";$("#cdfd").focus();return}
  var o={kind:k,name:n.slice(0,60),date:d,time:k==="date"?"":$("#cdftm").value,rep:k==="custom"?"none":$("#cdfrp").value,remind:+$("#cdfrm").value,color:$("#cdfc").value,note:$("#cdfno").value.trim().slice(0,240)};
  if(cdEd)Object.assign(cdEd,o);else S.cds.push(Object.assign({id:uid(),created:cdNow()},o));
  if(cdtab!=="up"&&cdtab!==k)cdtab="up";
  save();$("#cddlg").close();render()};
$("#cdfdl").onclick=async function(){if(cdEd&&await uiConfirm("Delete “"+cdEd.name+"”?")){S.cds=S.cds.filter(function(c){return c!==cdEd});save();$("#cddlg").close();render()}};
$("#main").addEventListener("click",async function(e){
  var g=function(a){return e.target.closest(a)},b;
  if(b=g("[data-cdnew]"))return openCd(null,b.dataset.cdnew,b.dataset.cddate||"");
  if(b=g("[data-cdedit]"))return openCd(b.dataset.cdedit);
  if(b=g("[data-cddel]")){var c=S.cds.find(function(x){return x.id===b.dataset.cddel});if(c&&await uiConfirm("Remove “"+c.name+"”?")){S.cds=S.cds.filter(function(x){return x!==c});save();render()}return}
  if(b=g("[data-cdtab]")){cdtab=b.dataset.cdtab;try{localStorage.setItem("streaks-cdtab",cdtab)}catch(x){}return render()}
  if(g("[data-cdview]")){view="cal";calMode="cd";try{localStorage.setItem("streaks-calm","cd")}catch(x){}render()}});
setInterval(function(){if(view==="cal"&&calMode==="cd"&&!document.querySelector("dialog[open]"))render()},60000);

/* ---- Weekly schedule: configurable timetable of availability (a section of the Calendar page) ---- */
var WKD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],WKS=[[1,"Available","avail"],[2,"Tentative","maybe"],[3,"Busy","busy"],[0,"Erase","erase"]],wkMode=1,wkDrag=null,wkBd=null;
var wkCfg=false,wkMore=false,wkRz=null,wkRzT=0,wbClip=null,wkMv=null,wkPl=null,wkPlTm=0,wkCmOn=null,wkToastT=0;
var wkv=function(d,u){return S.wk.cells[d+"|"+u]||0};
var wkEff=function(d,u){var bs=S.wk.blocks||[];for(var i=0;i<bs.length;i++){var b=bs[i];if(b.m&&u>=b.s&&u<b.e&&b.days.indexOf(d)>=0)return b.m}return wkv(d,u)};
var wkBlockAt=function(d,u){var bs=S.wk.blocks||[];for(var i=0;i<bs.length;i++){var b=bs[i];if(u>=b.s&&u<b.e&&b.days.indexOf(d)>=0)return b}return null};
var wkHM=function(u){var m=u*30,h=Math.floor(m/60),mi=m%60,mm=String(mi).padStart(2,"0");if(S.wk.fmt===12){var h12=h%24,ap=h12<12?"am":"pm";h12=h12%12||12;return h12+":"+mm+ap}return String(h).padStart(2,"0")+":"+mm};
var wkHr=function(h){return wkHM(h*2)};
var wkOrder=function(){return S.wk.ws===1?[1,2,3,4,5,6,0]:[0,1,2,3,4,5,6]};
var wkUnits=function(){var o=[],st=S.wk.step===60?2:1;for(var u=S.wk.h0*2;u<S.wk.h1*2;u+=st)o.push(u);return o};
var wkSet=function(d,u,v){var us=S.wk.step===60?[u,u+1]:[u];us.forEach(function(x){var k=d+"|"+x;if(v)S.wk.cells[k]=v;else delete S.wk.cells[k]})};
var wkP=null,wkLock=false,wkTap=null,WKST=[0,3,4];
function wkMob(){try{return matchMedia("(max-width:600px)").matches}catch(e){return false}}
function wkVis(all){if(!wkMob())return all;if(wkP==null){var i=all.indexOf(new Date().getDay()),b=0;WKST.forEach(function(x){if(x<=i)b=x});wkP=b}wkP=Math.max(0,Math.min(4,wkP));return all.slice(wkP,wkP+3)}
function wkPager(all){if(!wkMob())return"";var v=all.slice(wkP,wkP+3),i=WKST.indexOf(wkP);return'<div class="wkpg"><button type="button" class="btn ghost sm" data-wkpg="-1" aria-label="Earlier days"'+(wkP<=0?" disabled":"")+'>‹</button><b>'+WKD[v[0]]+" – "+WKD[v[v.length-1]]+'</b><button type="button" class="btn ghost sm" data-wkpg="1" aria-label="Later days"'+(wkP>=4?" disabled":"")+'>›</button><button type="button" class="btn sm'+(wkLock?"":" ghost")+'" data-wklock="1" aria-pressed="'+wkLock+'" title="On: drag across the grid to paint. Off: tap one slot at a time and scroll freely">Drag to paint</button></div>'}
/* phone: fold the secondary timetable tools and the how-to into collapsible sections */
function wkCtl(ctrl,pre){if(!wkMob())return ctrl+pre;
 var mk='<button type="button" class="btn ghost sm" data-wkpaste',ix=ctrl.indexOf(mk);if(ix<0)return ctrl+pre;
 var A=ctrl.slice(0,ix),B=ctrl.slice(ix,ctrl.length-6);
 return A+'<button type="button" class="btn ghost sm wkmoreb" data-wkmore="1" aria-expanded="'+wkMore+'">More tools<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(wkMore?"M6 15l6-6 6 6":"M6 9l6 6 6-6")+'"/></svg></button>'+(wkMore?'<div class="wkmore">'+B+pre+'</div>':"")+"</div>"}
function wkTune(out){var hl=out.replace('<p class="mini" style="padding:12px 0 0">Pick','<details class="wkhelp"><summary>How to use the timetable</summary><p class="mini" style="padding:8px 0 0">Pick');if(hl!==out&&!wkMob()){var e=hl.indexOf('</p>',hl.indexOf('class="wkhelp"'));if(e>-1)hl=hl.slice(0,e+4)+'</details>'+hl.slice(e+4)}if(!wkMob())return hl;
 return out.replace('<p class="mini" style="padding:12px 0 0">','<details class="wkhelp"><summary>How to use the timetable</summary><p class="mini" style="padding:8px 0 0">')
  .replace("Click a block to edit or delete it","Tap a block to edit or delete it").replace("and right-click it for quick actions such as Duplicate","and press and hold it for quick actions such as Duplicate, Copy and Delete")
  .replace("Click or drag across the grid","Tap or drag across the grid").replace("Click a day name or a time","Tap a day name or a time")
  .replace("with a dashed edge; hover one to bring it to the front and see what it overlaps.</p>","with a dashed edge.</p></details>")}
function wkSum(a,t,b,st,nxt){var tail=nxt==="Now"?"right now":nxt==="–"?"nothing free set":"next free "+nxt;
  return'<div class="wksum"><div class="wksc"><span><i class="wkd wk1"></i><b>'+a+'</b> free</span><span><i class="wkd wk2"></i><b>'+t+'</b> maybe</span><span><i class="wkd wk3"></i><b>'+b+'</b> busy</span></div><div class="wkss"><b>'+esc(st)+'</b> · '+tail+"</div></div>"}
function wkInner(){
  var W=S.wk,ord=wkOrder(),U=wkUnits(),now=new Date(),td=now.getDay(),nu=Math.floor((now.getHours()*60+now.getMinutes())/30),
   tot=[0,0,0,0],dayTot={};ord.forEach(function(d){dayTot[d]=0;for(var u=W.h0*2;u<W.h1*2;u++){var v=wkEff(d,u);if(v){tot[v]++;if(v===1)dayTot[d]++}}});var ordAll=ord;ord=wkVis(ord);
  var cur=wkEff(td,nu),nxt="–",curB=wkBlockAt(td,nu);
  if(cur===1){nxt="Now"}else{for(var i=1;i<=7*48;i++){var uu=(nu+i)%48,dd=(td+Math.floor((nu+i)/48))%7;if(wkEff(dd,uu)===1){nxt=(i<48-nu?"":WKD[dd]+" ")+wkHM(uu);break}}}
  var st=curB?curB.name+(curB.loc?" · "+curB.loc:""):cur===1?"Available":cur===2?"Tentative":cur===3?"Busy":"Not set",
   hrs=function(n){var h=n/2;return(h%1?h.toFixed(1):h)+"h"},
   opts=function(from,sel,lab){return[...Array(24).keys()].map(function(h){h+=from;return'<option value="'+h+'"'+(h===sel?" selected":"")+">"+lab(h)+"</option>"}).join("")},
   ctrl='<div class="card wkc"><div class="wkm" role="group" aria-label="Paint mode">'+WKS.map(function(m){return'<button type="button" class="btn sm '+(wkMode===m[0]?"":"ghost")+'" data-wkm="'+m[0]+'" aria-pressed="'+(wkMode===m[0])+'">'+(m[0]?'<i class="wkd wk'+m[0]+'"></i>':"")+m[1]+"</button>"}).join("")+'<button type="button" class="btn sm '+(wkMode===4?"":"ghost")+'" data-wkm="4" aria-pressed="'+(wkMode===4)+'"><i class="wkd wk4"></i>Block</button></div>'+
   '<button type="button" class="btn sm" data-wkblk="new">'+sv("plus",14,2.5)+'Add block</button>'+'<button type="button" class="btn ghost sm" data-wkpaste="1" title="Paste a copied block (Ctrl/Cmd+V)">Paste block</button><button type="button" class="btn ghost sm" data-wkcsv="1">Import CSV</button>'+
   '<button type="button" class="btn ghost sm" data-wkcfg="1" aria-expanded="'+wkCfg+'" aria-controls="wkcfg">'+sv("settings",14,2.2)+'Settings</button>'+
   '<div class="wkcfg" id="wkcfg"'+(wkCfg?"":" hidden")+'><label class="wkf">Day starts<select data-wkset="h0" style="width:auto">'+opts(0,W.h0,function(h){return wkHr(h)})+'</select></label>'+
   '<label class="wkf">Day ends<select data-wkset="h1" style="width:auto">'+opts(1,W.h1,function(h){return wkHr(h)+(h===24?" (midnight)":"")})+'</select></label>'+
   '<label class="wkf">Slot<select data-wkset="step" style="width:auto"><option value="60"'+(W.step===60?" selected":"")+'>1 hour</option><option value="30"'+(W.step===30?" selected":"")+'>30 minutes</option></select></label>'+
   '<label class="wkf">Time format<select data-wkset="fmt" style="width:auto"><option value="12'+(W.fmt===12?'" selected':'"')+'>AM / PM</option><option value="24'+(W.fmt===24?'" selected':'"')+'>24-hour</option></select></label>'+
   '<label class="wkf">Week starts<select data-wkset="ws" style="width:auto"><option value="1"'+(W.ws===1?" selected":"")+'>Monday</option><option value="0"'+(W.ws===0?" selected":"")+'>Sunday</option></select></label></div></div>',
   pre='<div class="row wrap" style="gap:8px;margin:0 0 14px"><span class="mini" style="padding:0">Quick fill</span><button type="button" class="btn ghost sm" data-wkpre="office">Weekdays 9 to 5</button><button type="button" class="btn ghost sm" data-wkpre="eve">Evenings and weekends</button><button type="button" class="btn ghost sm" data-wkpre="clear">Clear all</button></div>',
   head='<div class="wkr wkhd"><span style="grid-area:1/1"></span>'+ord.map(function(d,ci){return'<button type="button" class="wkh'+(d===td?" tdy":"")+'" style="grid-area:1/'+(ci+2)+'" data-wkday="'+d+'" title="Paint the whole day">'+WKD[d]+"<small>"+(dayTot[d]?hrs(dayTot[d]):"")+"</small></button>"}).join("")+"</div>",
   rows=U.map(function(u,ri){var hr=u%2===0;return'<div class="wkr"><button type="button" class="wkt'+(hr?"":" half")+'" style="grid-area:'+(ri+2)+'/1" data-wkrow="'+u+'" title="Paint the whole row">'+wkHM(u)+"</button>"+ord.map(function(d,ci){var v=wkv(d,u),isNow=d===td&&nu>=u&&nu<u+(W.step===60?2:1),nm=(WKS.find(function(m){return v&&m[0]===v})||[0,"Not set"])[1];return'<button type="button" class="wkx wk'+v+(isNow?" now":"")+(W.step===30?" s30":"")+'" style="grid-area:'+(ri+2)+"/"+(ci+2)+'" data-wk="'+d+"|"+u+'" aria-label="'+WKD[d]+" "+wkHM(u)+", "+nm+'"></button>'}).join("")+"</div>"}).join("");
  var su=W.step===60?2:1,base=W.h0*2,top=W.h1*2,nR=U.length||1,pitch=wkMob()?(W.step===60?39:29):(W.step===60?33:23),
   blk=ord.map(function(d,ci){
    var it=[];(W.blocks||[]).forEach(function(b){if(b.days.indexOf(d)<0)return;var a=Math.max(b.s,base),z=Math.min(b.e,top);if(z>a)it.push({b:b,a:a,z:z,l:0,n:1,sp:1,ov:[]})});
    if(!it.length)return"";
    it.sort(function(p,q){return p.a-q.a||q.z-p.z});
    var cl=[],cur=null;
    it.forEach(function(x){if(!cur||x.a>=cur.end){cur={end:x.z,m:[]};cl.push(cur)}cur.end=Math.max(cur.end,x.z);cur.m.push(x)});
    cl.forEach(function(c){var ends=[];
     c.m.forEach(function(x){var l=0;while(l<ends.length&&ends[l]>x.a)l++;ends[l]=x.z;x.l=l});
     c.m.forEach(function(x){x.n=ends.length;var sp=1;
      for(var l=x.l+1;l<ends.length;l++){if(c.m.some(function(y){return y!==x&&y.l===l&&y.a<x.z&&y.z>x.a}))break;sp++}
      x.sp=sp;x.ov=c.m.filter(function(y){return y!==x&&y.a<x.z&&y.z>x.a})})});
    return'<div class="wkov" style="grid-area:2/'+(ci+2)+'/span '+nR+'/span 1">'+it.map(function(x){
     var b=x.b,len=(x.z-x.a)/su,tiny=len*pitch-3<44,lcRoom=len*pitch-3>=60,
      pw=x.sp*100/x.n,w=x.n===1?"100%":(x.l+x.sp>=x.n?"calc("+pw+"%)":"calc("+pw+"% - 2px)"),
      st="top:calc((100% + 3px) / "+nR+" * "+((x.a-base)/su)+");height:calc((100% + 3px) / "+nR+" * "+len+" - 3px);left:"+(x.l?(x.l*100/x.n)+"%":"0")+";width:"+w+";--bc:"+b.color,
      tt=b.name+(b.loc?" @ "+b.loc:"")+" "+wkHM(b.s)+"–"+wkHM(b.e)+(x.ov.length?". Overlaps "+x.ov.map(function(y){return y.b.name}).join(", "):"")+". Click to edit";
     return'<button type="button" class="wkb'+(tiny?" tiny":"")+(x.n>1?" ov":"")+(x.n>2?" nar":"")+'" data-wkb="'+esc(b.id)+'" style="'+st+'" title="'+esc(tt)+'">'+(b.s>=base?'<i class="wkrz t" data-wkrz="t" title="Drag to change the start time"></i>':"")+'<b>'+esc(b.name)+"</b><small>"+wkHM(b.s)+"–"+wkHM(b.e)+"</small>"+(b.loc&&lcRoom?'<small class="wkbl">'+esc(b.loc)+"</small>":"")+(b.e<=top?'<i class="wkrz b" data-wkrz="b" title="Drag to change the end time"></i>':"")+"</button>"}).join("")+"</div>"}).join("");
  var out=(wkMob()?wkSum(hrs(tot[1]),hrs(tot[2]),hrs(tot[3]),st,nxt):xkpi([[hrs(tot[1]),"available per week"],[hrs(tot[2]),"tentative"],[hrs(tot[3]),"busy"],[st,nxt==="Now"?"right now":nxt==="–"?"nothing free set":"next free: "+nxt]]))+wkCtl(ctrl,pre)+
   '<div class="card">'+wkPager(ordAll)+'<div class="wkw'+(wkLock?" wkpaint":"")+'"><div class="wkg" role="group" aria-label="Weekly availability timetable">'+head+rows+blk+'</div></div><p class="mini" style="padding:12px 0 0">Pick <b>Block</b> and drag over the grid to make one joined block with a name, like University or a subject. Click a block to edit or delete it, drag it to move it, drag the handles at its top or bottom edge to resize it (moving and resizing snap to 30 minutes, even with 1-hour rows), and right-click it for quick actions such as Duplicate. Click or drag across the grid to paint with the selected mode. Painting a cell that already has that mode clears it. Click a day name or a time to paint a whole day or row. Times outside the range keep what you set. Blocks sit at their exact times, so a 7:30 commute no longer covers the hour around it. Blocks that truly overlap share the column side by side with a dashed edge; hover one to bring it to the front and see what it overlaps.</p></div>';return wkTune(out)}
function vWk(){return'<div id="wkbox">'+wkInner()+"</div>"}
function drawWk(){var b=$("#wkbox");if(b)b.innerHTML=wkInner()}
function wkBdMark(){if(!wkBd)return;var o=wkOrder(),i1=o.indexOf(wkBd.d),i2=o.indexOf(wkBd.d2),su=S.wk.step===60?2:1,lo=Math.min(wkBd.u,wkBd.u2),hi=Math.max(wkBd.u,wkBd.u2)+su-1;
  document.querySelectorAll(".wkx").forEach(function(c){var q=/^(\d)\|(\d+)$/.exec(c.dataset.wk),i=o.indexOf(+q[1]),u=+q[2];c.classList.toggle("bsel",i>=Math.min(i1,i2)&&i<=Math.max(i1,i2)&&u+su-1>=lo&&u<=hi)})}
function wkCell(el,val){var m=/^(\d)\|(\d+)$/.exec(el.dataset.wk);wkSet(+m[1],+m[2],val);el.className="wkx wk"+val+(el.classList.contains("now")?" now":"")+(S.wk.step===30?" s30":"")}
(function(){
  var main=$("#main");
  main.addEventListener("pointerdown",function(e){var c=e.target.closest&&e.target.closest(".wkx");if(!c||e.button>0)return;if(e.pointerType==="touch"&&wkMob()&&!wkLock){wkTap={c:c,x:e.clientX,y:e.clientY,t:Date.now()};return}e.preventDefault();try{c.releasePointerCapture(e.pointerId)}catch(x){}
    if(wkMode===4){var q=/^(\d)\|(\d+)$/.exec(c.dataset.wk);wkBd={d:+q[1],u:+q[2],d2:+q[1],u2:+q[2]};wkBdMark();return}
    var m=/^(\d)\|(\d+)$/.exec(c.dataset.wk),cur=wkv(+m[1],+m[2]),val=cur===wkMode?0:wkMode;wkDrag={val:val,last:c.dataset.wk};wkCell(c,val)});
  document.addEventListener("pointermove",function(e){if(wkBd){var el0=document.elementFromPoint(e.clientX,e.clientY),c0=el0&&el0.closest&&el0.closest(".wkx,.wkb");if(c0&&c0.dataset.wk){var q0=/^(\d)\|(\d+)$/.exec(c0.dataset.wk);if(+q0[1]!==wkBd.d2||+q0[2]!==wkBd.u2){wkBd.d2=+q0[1];wkBd.u2=+q0[2];wkBdMark()}}return}
    if(!wkDrag)return;var el=document.elementFromPoint(e.clientX,e.clientY),c=el&&el.closest&&el.closest(".wkx");if(!c||c.dataset.wk===wkDrag.last)return;wkDrag.last=c.dataset.wk;wkCell(c,wkDrag.val)});
  document.addEventListener("pointermove",function(e){if(wkTap&&(Math.abs(e.clientX-wkTap.x)>8||Math.abs(e.clientY-wkTap.y)>8))wkTap=null});
  document.addEventListener("pointercancel",function(){wkTap=null});
  document.addEventListener("pointerup",function(e){var T=wkTap;wkTap=null;if(!T||Date.now()-T.t>600||!T.c.isConnected)return;var q=/^(\d)\|(\d+)$/.exec(T.c.dataset.wk),d=+q[1],u=+q[2];if(wkMode===4){wbOpen({days:[d],s:u,e:Math.min(48,u+(S.wk.step===60?2:1))});return}wkSet(d,u,wkv(d,u)===wkMode?0:wkMode);save();drawWk()});
  var end=function(){if(!wkDrag)return;wkDrag=null;save();drawWk()};
  document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end);
  var bend=function(e){if(!wkBd)return;var B=wkBd;wkBd=null;if(e.type==="pointercancel"){drawWk();return}var o=wkOrder(),i1=o.indexOf(B.d),i2=o.indexOf(B.d2),su=S.wk.step===60?2:1,a=Math.min(B.u,B.u2),z=Math.max(B.u,B.u2)+su;wbOpen({days:o.slice(Math.min(i1,i2),Math.max(i1,i2)+1),s:a,e:Math.min(48,z)})};
  document.addEventListener("pointerup",bend);document.addEventListener("pointercancel",bend);
  main.addEventListener("click",function(e){var g=function(a){return e.target.closest(a)},b,W=S.wk,ord=wkOrder();
    if(g(".wkrz")||(wkRzT&&Date.now()-wkRzT<350))return;
    if(g("[data-wkmore]")){wkMore=!wkMore;drawWk();var mb0=document.querySelector("[data-wkmore]");if(mb0)mb0.focus();return}
    if(g("[data-wkcfg]")){wkCfg=!wkCfg;drawWk();var cb=document.querySelector("[data-wkcfg]");if(cb)cb.focus();return}
    if(g("[data-wkpaste]")){wbPaste();return}
    if(b=g("[data-wkpg]")){var ix=WKST.indexOf(wkP);if(ix<0)ix=WKST.findIndex(function(x){return x>=wkP});wkP=WKST[Math.max(0,Math.min(WKST.length-1,ix+ +b.dataset.wkpg))];return drawWk()}
    if(g("[data-wklock]")){wkLock=!wkLock;return drawWk()}
    if(b=g("[data-wkb]")){wbOpen(null,b.dataset.wkb);return}
    if(g("[data-wkcsv]")){wcOpen();return}
    if(g("[data-wkblk]")){wbOpen({days:[1,2,3,4,5].filter(function(d){return ord.indexOf(d)>=0}).slice(0,5),s:Math.max(0,W.h0*2),e:Math.min(48,W.h0*2+2)});return}
    if((b=g(".wkx"))&&e.detail===0){var m=/^(\d)\|(\d+)$/.exec(b.dataset.wk);wkSet(+m[1],+m[2],wkv(+m[1],+m[2])===wkMode?0:wkMode);save();drawWk();var f=document.querySelector('[data-wk="'+m[1]+"|"+m[2]+'"]');if(f)f.focus();return}
    if(b=g("[data-wkm]")){wkMode=+b.dataset.wkm;return drawWk()}
    if(b=g("[data-wkrow]")){var u=+b.dataset.wkrow,all=ord.every(function(d){return wkv(d,u)===wkMode});ord.forEach(function(d){wkSet(d,u,all?0:wkMode)});save();return drawWk()}
    if(b=g("[data-wkday]")){var d=+b.dataset.wkday,us=wkUnits(),all2=us.every(function(u){return wkv(d,u)===wkMode});us.forEach(function(u){wkSet(d,u,all2?0:wkMode)});save();return drawWk()}
    if(b=g("[data-wkpre]")){var k=b.dataset.wkpre;W.cells={};if(k!=="clear"){for(var d2=0;d2<7;d2++)for(var u2=0;u2<48;u2++){var h=u2/2,wd=d2>0&&d2<6,v=0;if(k==="office"&&wd&&h>=9&&h<17)v=1;if(k==="eve"&&((wd&&h>=18&&h<22)||(!wd&&h>=9&&h<22)))v=1;if(v)W.cells[d2+"|"+u2]=v}
      if(k==="office"){W.h0=Math.min(W.h0,8);W.h1=Math.max(W.h1,18)}if(k==="eve"){W.h0=Math.min(W.h0,9);W.h1=Math.max(W.h1,22)}}
      save();return drawWk()}});
  main.addEventListener("change",function(e){var t=e.target.closest&&e.target.closest("[data-wkset]");if(!t)return;var W=S.wk,k=t.dataset.wkset,v=+t.value;
    if(k==="h0"){W.h0=v;if(W.h1<=v)W.h1=Math.min(24,v+1)}else if(k==="h1"){W.h1=v;if(W.h0>=v)W.h0=Math.max(0,v-1)}else if(k==="step")W.step=v===30?30:60;else if(k==="ws")W.ws=v===0?0:1;else if(k==="fmt")W.fmt=v===12?12:24;
    save();drawWk()});
})();


/* ---- Weekly schedule blocks: named, joined time slots (University, a subject, work) ---- */
var wbEd=null,wbDays=[],wbCol="#4f5bd5",WBC=["#4f5bd5","#2a9fd6","#2fa37a","#e59a1e","#e0527a","#9b5de5","#0d8a80","#7a8499"],WBN=["University","Class","Study","Work","Commute"];
function wbDraw(){var o=wkOrder();
  $("#wbdays").innerHTML=o.map(function(d){return'<button type="button" class="wbd'+(wbDays.indexOf(d)>=0?" on":"")+'" data-wbday="'+d+'" aria-pressed="'+(wbDays.indexOf(d)>=0)+'">'+WKD[d]+"</button>"}).join("");
  wbSum();$("#wbcols").innerHTML=WBC.map(function(c){return'<button type="button" class="wbc'+(c===wbCol?" on":"")+'" data-wbcol="'+c+'" style="background:'+c+'" aria-label="Colour '+c+'" aria-pressed="'+(c===wbCol)+'"></button>'}).join("");
  $("#wbnm").innerHTML=WBN.map(function(n){return'<button type="button" class="btn ghost sm" data-wbn="'+n+'">'+n+"</button>"}).join("")}
function wbOpen(pre,id){var b=id?(S.wk.blocks||[]).find(function(x){return x.id===id}):null;if(id&&!b)return;wbEd=b?b.id:null;pre=b||pre||{};
  wbDays=(pre.days||[]).slice();wbCol=pre.color||WBC[(S.wk.blocks||[]).length%WBC.length];
  var so="",eo="";for(var u=0;u<=48;u++){var t=wkHM(u);if(u<48)so+='<option value="'+u+'">'+t+"</option>";if(u>0)eo+='<option value="'+u+'">'+t+"</option>"}
  $("#wbs").innerHTML=so;$("#wbe").innerHTML=eo;$("#wbs").value=pre.s==null?18:pre.s;$("#wbe").value=pre.e==null?20:pre.e;
  $("#wbn").value=b?b.name:(pre.name||"");$("#wbloc").value=(b?b.loc:pre.loc)||"";$("#wbm").value=String(b?b.m:(pre.m==null?3:pre.m));$("#wbcp").style.display=b?"":"none";$("#wberr").textContent="";$("#wbdel").style.display=b?"":"none";$("#wbt").textContent=b?"Edit block":"New block";
  var mo=$("#wbdlg .wbmore");if(mo)mo.open=!wkMob();wbDraw();wbSum();if(!$("#wbdlg").open)$("#wbdlg").showModal();if(!wkMob()||!b)$("#wbn").focus()}
function wbSum(){var s=$("#wbsum"),m=$("#wbm");if(!s||!m)return;s.innerHTML='<i class="wbsd" style="background:'+wbCol+'"></i>Colour &amp; counts as<small>'+esc(m.options[m.selectedIndex].text.replace("Don’t change my availability","Label only"))+"</small>"}
function wbSave(){var n=$("#wbn").value.trim().slice(0,30),s0=+$("#wbs").value,e0=+$("#wbe").value,er=$("#wberr");
  if(!n){er.textContent="Give the block a name.";return}if(!wbDays.length){er.textContent="Pick at least one day.";return}if(e0<=s0){er.textContent="The end time has to be after the start.";return}
  var o={id:wbEd||uid(),name:n,color:wbCol,days:wbDays.slice().sort(function(a,b){return a-b}),s:s0,e:e0,m:+$("#wbm").value||0},lc=$("#wbloc").value.trim().slice(0,60);if(lc)o.loc=lc;S.wk.blocks=S.wk.blocks||[];
  var i=S.wk.blocks.findIndex(function(x){return x.id===o.id});if(i<0)S.wk.blocks.push(o);else S.wk.blocks[i]=o;save();$("#wbdlg").close();drawWk()}
(function(){var d=$("#wbdlg");
  d.addEventListener("click",function(e){var b;if(b=e.target.closest("[data-wbday]")){var x=+b.dataset.wbday,i=wbDays.indexOf(x);if(i<0)wbDays.push(x);else wbDays.splice(i,1);wbDraw();return}
    if(b=e.target.closest("[data-wbcol]")){wbCol=b.dataset.wbcol;wbDraw();return}
    if(b=e.target.closest("[data-wbn]")){$("#wbn").value=b.dataset.wbn;return}});
  $("#wbsave").onclick=wbSave;$("#wbm").addEventListener("change",wbSum);$("#wbcx").onclick=function(){d.close()};
  $("#wbdel").onclick=async function(){var b=(S.wk.blocks||[]).find(function(x){return x.id===wbEd});if(!b)return;if(!await uiConfirm("Delete “"+b.name+"”?"))return;S.wk.blocks=S.wk.blocks.filter(function(x){return x.id!==wbEd});save();d.close();drawWk()};
  d.addEventListener("keydown",function(e){if(e.key==="Enter"&&(e.target.id==="wbn"||e.target.id==="wbloc")){e.preventDefault();wbSave()}});
  d.addEventListener("close",function(){drawWk()})})();


/* ---- Weekly schedule blocks: CSV import ---- */
var WCD={sun:0,sunday:0,mon:1,monday:1,tue:2,tues:2,tuesday:2,wed:3,weds:3,wednesday:3,thu:4,thur:4,thurs:4,thursday:4,fri:5,friday:5,sat:6,saturday:6},
 WCM={busy:3,tentative:2,maybe:2,available:1,free:1,none:0,"":3,"-":0,label:0,plain:0};
function wcRows(t){var rows=[],row=[],f="",q=false,i=0,dl=/\t/.test(t)?"\t":",";t=t.replace(/^\uFEFF/,"");
  for(;i<t.length;i++){var c=t[i];
    if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
    else if(c==='"'&&!f.trim())q=true;
    else if(c===dl){row.push(f);f=""}
    else if(c==="\n"||c==="\r"){if(c==="\r"&&t[i+1]==="\n")i++;row.push(f);rows.push(row);row=[];f=""}
    else f+=c}
  row.push(f);rows.push(row);return rows.filter(function(r,n){return r.some(function(x){return x.trim()})}).map(function(r){return r.map(function(x){return x.trim()})})}
function wcTime(v){v=String(v||"").trim().toLowerCase().replace(/\s+/g,"");var m=/^(\d{1,2})(?::?(\d{2}))?(am|pm|a|p)?$/.exec(v);if(!m)return null;
  var h=+m[1],mi=+(m[2]||0),ap=m[3];if(mi>59)return null;
  if(ap){if(h<1||h>12)return null;h=h%12+(ap[0]==="p"?12:0)}
  if(h>24||(h===24&&mi))return null;var u=Math.round((h*60+mi)/30);return u>48?null:u}
function wcDays(v){v=String(v||"").trim().toLowerCase();if(!v)return null;
  if(/^(daily|everyday|every day|all|week|7)$/.test(v))return[0,1,2,3,4,5,6];
  if(/^(weekdays?|workdays?)$/.test(v))return[1,2,3,4,5];
  if(/^(weekends?)$/.test(v))return[0,6];
  var out=[],ok=true,parts=v.split(/[\s,;/|&+]+|\band\b/).filter(Boolean);
  parts.forEach(function(p){if(!ok)return;var r=/^([a-z]+)\s*(?:-|–|—|to)\s*([a-z]+)$/.exec(p);
    if(r&&WCD[r[1]]!=null&&WCD[r[2]]!=null){var a=WCD[r[1]],b=WCD[r[2]],k=a;for(var n=0;n<7;n++){if(out.indexOf(k)<0)out.push(k);if(k===b)break;k=(k+1)%7}}
    else if(WCD[p]!=null){if(out.indexOf(WCD[p])<0)out.push(WCD[p])}
    else ok=false});
  return ok&&out.length?out.sort(function(a,b){return a-b}):null}
/* columns: name, days, from, to, counts as, colour, location. A header row maps them by name instead, in any order. */
var WCH={name:/^(name|block|title|subject|class|course)$/,days:/^(days?|weekdays?)$/,s:/^(from|start|starts|start time|begin)$/,e:/^(to|end|ends|end time|until|finish)$/,
 m:/^(counts as|counts|type|status|availability)$/,col:/^(colou?r|hex)$/,loc:/^(location|room|place|where|venue|building|loc)$/};
function wcCols(r){var c={},hit=0;r.forEach(function(h,i){h=String(h||"").trim().toLowerCase();for(var k in WCH)if(c[k]==null&&WCH[k].test(h)){c[k]=i;hit++;break}});
  return hit>=2&&c.name!=null?c:null}
function wcParse(t){var rows=wcRows(t),res=[],err=[],c0=(S.wk.blocks||[]).length,C={name:0,days:1,s:2,e:3,m:4,col:5,loc:6};
  rows.forEach(function(r,n){var ln=n+1;
    if(n===0&&wcTime(r[2])==null&&/name|block|title|day|from|start|location|room/i.test(r.join(" "))){var hc=wcCols(r);if(hc)C=hc;return}
    var v=function(k){return C[k]==null?"":String(r[C[k]]||"").trim()};
    var nm=v("name").slice(0,30).trim(),d=wcDays(v("days")),s0=wcTime(v("s")),e0=wcTime(v("e")),mk=v("m").toLowerCase(),col=v("col"),lc=v("loc").slice(0,60);
    r=[v("name"),v("days"),v("s"),v("e"),v("m"),v("col")];
    if(!nm)return err.push("Line "+ln+": the name is empty.");
    if(!d)return err.push("Line "+ln+": couldn’t read the days “"+(r[1]||"")+"”.");
    if(s0==null||s0>=48)return err.push("Line "+ln+": couldn’t read the start time “"+(r[2]||"")+"”.");
    if(e0==null||e0===0)return err.push("Line "+ln+": couldn’t read the end time “"+(r[3]||"")+"”.");
    if(e0<=s0)return err.push("Line "+ln+": the end time has to be after the start.");
    if(!(mk in WCM))return err.push("Line "+ln+": counts as “"+r[4]+"” should be busy, tentative, available or none.");
    if(col&&col[0]!=="#")col="#"+col;
    if(col&&!/^#[0-9a-f]{6}$/i.test(col))return err.push("Line "+ln+": colour “"+r[5]+"” should look like #4f5bd5.");
    var o={id:uid(),name:nm,color:col||WBC[(c0+res.length)%WBC.length],days:d,s:s0,e:e0,m:WCM[mk]};if(lc)o.loc=lc;res.push(o)});
  return{blocks:res,errors:err}}
function wcOpen(){$("#wcta").value="";$("#wcfile").value="";$("#wcrep").checked=false;wcCheck();var d=$("#wcdlg");if(!d.open)d.showModal();$("#wcta").focus()}
function wcCheck(){var t=$("#wcta").value,go=$("#wcgo"),sm=$("#wcsum"),ul=$("#wcerr");ul.innerHTML="";
  if(!t.trim()){sm.textContent="Paste CSV above or choose a file.";go.disabled=true;go.textContent="Import";return}
  var r=wcParse(t);r.errors.slice(0,20).forEach(function(m){var li=document.createElement("li");li.textContent=m;ul.appendChild(li)});
  if(r.errors.length>20){var li=document.createElement("li");li.textContent="…and "+(r.errors.length-20)+" more.";ul.appendChild(li)}
  sm.textContent=r.blocks.length+" block"+(r.blocks.length===1?"":"s")+" ready"+(r.errors.length?", "+r.errors.length+" line"+(r.errors.length===1?"":"s")+" skipped:":".");
  go.disabled=!r.blocks.length;go.textContent=r.blocks.length?"Import "+r.blocks.length:"Import"}
(function(){var d=$("#wcdlg");
  $("#wcta").addEventListener("input",wcCheck);
  $("#wcfile").addEventListener("change",function(){var f=this.files&&this.files[0];if(!f)return;
    if(f.size>500000){$("#wcsum").textContent="That file is too large for a schedule.";return}
    var fr=new FileReader();fr.onload=function(){$("#wcta").value=String(fr.result||"");wcCheck()};fr.onerror=function(){$("#wcsum").textContent="Couldn’t read that file."};fr.readAsText(f)});
  var wcS=function(){return $("#wcsp").textContent};
  $("#wcsc").onclick=function(){var b=this,t=wcS(),ok=function(){b.textContent="Copied";setTimeout(function(){b.textContent="Copy"},1500)},fb=function(){var r=document.createRange();r.selectNodeContents($("#wcsp"));var se=getSelection();se.removeAllRanges();se.addRange(r);try{document.execCommand("copy")&&ok()}catch(e){}};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb()};
  $("#wcsu").onclick=function(){$("#wcta").value=wcS();wcCheck();$("#wcta").focus()};
  $("#wccx").onclick=function(){d.close()};
  $("#wcgo").onclick=function(){var r=wcParse($("#wcta").value);if(!r.blocks.length)return;
    S.wk.blocks=($("#wcrep").checked?[]:(S.wk.blocks||[])).concat(r.blocks);save();d.close();drawWk()}})();


/* ---- Weekly schedule blocks: resize handles, copy and paste ---- */
function wc24(u){var m=u*30;return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0")}
function wbCsvRow(b){var q=function(v){v=String(v);return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  return[q(b.name),q(b.days.slice().sort(function(a,c){return a-c}).map(function(d){return WKD[d]}).join(" ")),wc24(b.s),wc24(b.e),{3:"busy",2:"tentative",1:"available",0:"none"}[b.m],b.color].concat(b.loc?[q(b.loc)]:[]).join(",")}
function wbCopy(b){if(!b)return false;wbClip={name:b.name,color:b.color,days:b.days.slice(),s:b.s,e:b.e,m:b.m,loc:b.loc};
  try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(wbCsvRow(b)).catch(function(){})}catch(x){}return true}
function wbPasteText(t){var r=wcParse(String(t||""));
  if(r.blocks.length===1){var x=r.blocks[0];wbOpen({name:x.name,color:x.color,days:x.days,s:x.s,e:x.e,m:x.m,loc:x.loc});return true}
  if(r.blocks.length>1){wcOpen();$("#wcta").value=t;wcCheck();return true}return false}
function wbPaste(){if(wbClip){wbOpen({name:wbClip.name,color:wbClip.color,days:wbClip.days.slice(),s:wbClip.s,e:wbClip.e,m:wbClip.m,loc:wbClip.loc});return}
  var fail=function(){uiAlert("Nothing to paste yet. Copy a block first, or copy CSV lines like “Calculus,Mon Wed,9:00,10:30,busy”.","Nothing to paste")};
  if(navigator.clipboard&&navigator.clipboard.readText)navigator.clipboard.readText().then(function(t){if(!wbPasteText(t))fail()},fail);else fail()}
(function(){
  var find=function(id){return(S.wk.blocks||[]).find(function(x){return x.id===id})};
  $("#wbcp").onclick=function(){var b=find(wbEd);if(!b)return;wbCopy(b);var el=this;el.textContent="Copied";setTimeout(function(){el.textContent="Copy"},1500)};
  document.addEventListener("pointerdown",function(e){var h=e.target.closest&&e.target.closest(".wkrz");if(!h||(e.button!=null&&e.button>0))return;
    var bt=h.closest("[data-wkb]"),b=bt&&find(bt.dataset.wkb);if(!b)return;e.preventDefault();e.stopPropagation();
    wkRz={id:b.id,edge:h.dataset.wkrz,moved:false};document.body.style.userSelect="none"},true);
  document.addEventListener("pointermove",function(e){if(!wkRz)return;var b=find(wkRz.id);if(!b)return;
    var ts=document.querySelectorAll(".wkt[data-wkrow]");if(!ts.length)return;
    var su=S.wk.step===60?2:1,base=S.wk.h0*2,top=S.wk.h1*2,y=e.clientY,t=ts[ts.length-1];
    for(var i=0;i<ts.length;i++){if(y<ts[i].getBoundingClientRect().bottom){t=ts[i];break}}
    var r=t.getBoundingClientRect(),u=+t.dataset.wkrow,bd=u+Math.round(Math.max(0,Math.min(1,(y-r.top)/(r.height||1)))*su),n;
    if(wkRz.edge==="t"){n=Math.max(base,Math.min(bd,b.e-1));if(n!==b.s){b.s=n;wkRz.moved=true;drawWk()}}
    else{n=Math.min(top,Math.max(bd,b.s+1));if(n!==b.e){b.e=n;wkRz.moved=true;drawWk()}}});
  var stop=function(){if(!wkRz)return;if(wkRz.moved)save();wkRz=null;wkRzT=Date.now();document.body.style.userSelect=""};
  document.addEventListener("pointerup",stop);document.addEventListener("pointercancel",stop);
  var free=function(e){var t=e.target;return!document.querySelector("dialog[open]")&&$("#wkbox")&&!(t&&t.closest&&t.closest("input,textarea,select,[contenteditable]"))};
  document.addEventListener("keydown",function(e){if(!(e.ctrlKey||e.metaKey)||e.altKey||e.shiftKey||String(e.key).toLowerCase()!=="c"||!free(e))return;
    var bt=e.target.closest&&e.target.closest("[data-wkb]"),b=bt&&find(bt.dataset.wkb);if(!b)return;e.preventDefault();wbCopy(b)});
  document.addEventListener("paste",function(e){if(!free(e))return;var t=(e.clipboardData&&e.clipboardData.getData("text"))||"";
    if(wbPasteText(t)){e.preventDefault();return}if(wbClip){e.preventDefault();wbPaste()}})
})();


/* ---- Weekly schedule blocks: drag to move, right-click menu, duplicate-and-place ---- */
function wkPos(x,y){var hs=document.querySelectorAll(".wkh[data-wkday]"),ts=document.querySelectorAll(".wkt[data-wkrow]");if(!hs.length||!ts.length)return{ok:false};
  var ci=-1,ri=-1,i,r;for(i=0;i<hs.length;i++){r=hs[i].getBoundingClientRect();if(x>=r.left-1.5&&x<r.right+1.5){ci=i;break}}
  var ry=0;for(i=0;i<ts.length;i++){r=ts[i].getBoundingClientRect();if(y>=r.top-1.5&&y<r.bottom+1.5){ri=i;ry=Math.max(0,Math.min(1,(y-r.top)/(r.height||1)));break}}
  return ci<0||ri<0?{ok:false}:{ok:true,ci:ci,ri:ri,u:wkUnits()[ri]+(S.wk.step===60&&ry>=.5?1:0)}}
function wkArea(s,e,ci){var W=S.wk,su=W.step===60?2:1,base=W.h0*2,a=Math.max(s,base),z=Math.min(e,W.h1*2);if(z<=a)return"";
  var r1=Math.floor((a-base)/su)+2,r2=Math.ceil((z-base)/su)+2;return r1+"/"+(ci+2)+"/span "+Math.max(1,r2-r1)+"/span 1"}
function wkCheck(day,s,e,ign,ignDay){if(s<0||e>48||e<=s)return"It doesn’t fit inside the day.";var bs=S.wk.blocks||[];
  for(var i=0;i<bs.length;i++){var b=bs[i];if(b.days.indexOf(day)<0||(b.id===ign&&day===ignDay))continue;if(b.s<e&&b.e>s)return"It would overlap “"+b.name+"” ("+wkHM(b.s)+"–"+wkHM(b.e)+")."}return null}
function wkGhost(s,e,ci,ok,name,color){var g=document.querySelector(".wkg");if(!g)return;var el=document.getElementById("wkgh");
  if(!el||el.parentNode!==g){if(el)el.remove();el=document.createElement("div");el.id="wkgh";g.appendChild(el)}
  var W=S.wk,su=W.step===60?2:1,base=W.h0*2,a=Math.max(s,base),z=Math.min(e,W.h1*2),nR=wkUnits().length||1;if(z<=a){el.style.display="none";return}
  el.style.display="";el.className="wkgw";el.style.gridArea="2/"+(ci+2)+"/span "+nR+"/span 1";
  el.innerHTML='<div class="wkgh'+(ok?"":" bad")+'" style="top:calc((100% + 3px) / '+nR+' * '+((a-base)/su)+');height:calc((100% + 3px) / '+nR+' * '+((z-a)/su)+' - 3px);--bc:'+color+'"><b>'+esc(name)+"</b><small>"+wkHM(s)+"–"+wkHM(e)+"</small></div>"}
function wkGhostOff(){var el=document.getElementById("wkgh");if(el)el.remove()}
function wkHint(t,bad,x,y){var h=document.getElementById("wkhint");if(!h){h=document.createElement("div");h.id="wkhint";h.setAttribute("role","status");document.body.appendChild(h)}
  h.textContent=t;h.className=bad?"bad":"";h.style.display="block";var w=h.offsetWidth,hh=h.offsetHeight;h.style.left=Math.max(6,Math.min(innerWidth-w-6,x+16))+"px";h.style.top=Math.max(6,Math.min(innerHeight-hh-6,y+18))+"px"}
function wkHintOff(){var h=document.getElementById("wkhint");if(h)h.style.display="none"}
function wkToast(t,bad){wkHint(t,bad,innerWidth/2-140,innerHeight-90);clearTimeout(wkToastT);wkToastT=setTimeout(wkHintOff,2800)}
var wkLbl=function(d,s,e){return WKD[d]+" "+wkHM(s)+"–"+wkHM(e)};

/* duplicate: the copy rides on the pointer until the person left-clicks a spot */
function wkPlRes(x,y){var p=wkPos(x,y);if(!p.ok)return{ok:false,out:true,msg:"Move over the timetable grid, then left-click the spot you want."};
  var s=p.u,e=s+wkPl.len,d=wkOrder()[p.ci],msg=wkCheck(d,s,e,null,null);return{ok:!msg,msg:msg,day:d,s:s,e:e,ci:p.ci}}
function wkPlUpdate(x,y){if(!wkPl)return;var r=wkPlRes(x,y);if(r.out){wkGhostOff();wkHint(r.msg,true,x,y);return}
  wkGhost(r.s,r.e,r.ci,r.ok,wkPl.name,wkPl.color);wkHint(r.ok?"Left-click to place · "+wkLbl(r.day,r.s,r.e):"Can’t place here: "+r.msg,!r.ok,x,y)}
function wkPlCancel(){if(!wkPl)return;wkPl=null;clearInterval(wkPlTm);document.body.classList.remove("wk-placing");wkGhostOff();wkHintOff();var n=document.getElementById("wkpl");if(n)n.remove()}
function wkPlStart(b,day,x,y){wkPlCancel();wkPl={name:b.name,color:b.color,m:b.m,loc:b.loc,len:b.e-b.s};document.body.classList.add("wk-placing");
  var n=document.createElement("div");n.id="wkpl";n.setAttribute("role","status");
  n.innerHTML="<div><b>Duplicating “"+esc(b.name)+"” ("+wkHM(b.s)+"–"+wkHM(b.e)+")</b>Left-click (or tap) the spot where you want it: the copy’s top edge snaps to the nearest 30 minutes where you click. Spots that overlap another block or fall outside the grid are refused. Press Esc or right-click to cancel.</div><button type=\"button\" class=\"btn ghost sm\" id=\"wkplx\">Cancel</button>";
  document.body.appendChild(n);n.querySelector("#wkplx").onclick=wkPlCancel;
  wkPlTm=setInterval(function(){if(!document.getElementById("wkbox"))wkPlCancel()},400);if(x!=null)wkPlUpdate(x,y)}
function wkPlPlace(x,y){if(!wkPl)return;var r=wkPlRes(x,y);if(!r.ok){wkToast("Not placed. "+(r.msg||""),true);return}
  S.wk.blocks=S.wk.blocks||[];S.wk.blocks.push({id:uid(),name:wkPl.name,color:wkPl.color,days:[r.day],s:r.s,e:r.e,m:wkPl.m,loc:wkPl.loc});save();wkPlCancel();drawWk();wkToast("Placed “"+S.wk.blocks[S.wk.blocks.length-1].name+"” on "+wkLbl(r.day,r.s,r.e)+".")}

/* right-click quick actions */
function wkMenuOff(){var m=document.getElementById("wkcm");if(m)m.remove();wkCmOn=null}
function wkMenu(b,day,x,y){wkMenuOff();wkHintOff();var multi=b.days.length>1,m=document.createElement("div");m.id="wkcm";m.setAttribute("role","menu");
  var it=[["edit","Edit…"],["dup",(multi?"Duplicate "+WKD[day]:"Duplicate")+"<small>then "+(wkMob()?"tap":"left-click")+" the spot to place it</small>"],["copy","Copy"]];
  if(multi)it.push(["rmday","Remove "+WKD[day]+" from this block"]);it.push(["del","Delete block","danger"]);
  m.innerHTML='<div class="t">'+esc(b.name)+" · "+wkLbl(day,b.s,b.e)+"</div>"+it.map(function(i){return'<button type="button" role="menuitem" data-wkcma="'+i[0]+'"'+(i[2]?' class="danger"':"")+"><span>"+i[1]+"</span></button>"}).join("");
  document.body.appendChild(m);wkCmOn={id:b.id,day:day};var w=m.offsetWidth,h=m.offsetHeight;m.style.left=Math.max(6,Math.min(innerWidth-w-6,x))+"px";m.style.top=Math.max(6,Math.min(innerHeight-h-6,y))+"px";m.querySelector("button").focus()}
(function(){
  var find=function(id){return(S.wk.blocks||[]).find(function(x){return x.id===id})};
  /* ---- drag to move ---- */
  var mvRes=function(m,x,y){var p=wkPos(x,y);if(!p.ok)return{ok:false,out:true,msg:"Drop it on the grid."};var su=S.wk.step===60?2:1,d=wkOrder()[p.ci],dl=p.u-m.u0,s=m.s0+dl,e=m.e0+dl,msg=wkCheck(d,s,e,m.id,m.day);
    return{ok:!msg,msg:msg,day:d,s:s,e:e,ci:p.ci,same:d===m.day&&s===m.s0}};
  var mvOff=function(){if(!wkMv)return;if(wkMv.el)wkMv.el.classList.remove("wkdim");wkMv=null;document.body.classList.remove("wk-moving");document.body.style.userSelect="";wkGhostOff();wkHintOff()};
  document.addEventListener("pointerdown",function(e){if(wkPl||wkRz||e.button!==0||e.ctrlKey||e.pointerType==="touch")return;
    var el=e.target.closest&&e.target.closest(".wkb");if(!el||e.target.closest(".wkrz"))return;var b=find(el.dataset.wkb),p=wkPos(e.clientX,e.clientY);if(!b||!p.ok)return;
    wkMv={id:b.id,day:wkOrder()[p.ci],s0:b.s,e0:b.e,u0:p.u,el:el,x:e.clientX,y:e.clientY,on:false,res:null,name:b.name,color:b.color}});
  document.addEventListener("pointermove",function(e){if(wkPl){wkPlUpdate(e.clientX,e.clientY);return}if(!wkMv)return;
    if(!wkMv.on){if(Math.hypot(e.clientX-wkMv.x,e.clientY-wkMv.y)<5)return;wkMv.on=true;wkMv.el.classList.add("wkdim");document.body.classList.add("wk-moving");document.body.style.userSelect="none";wkMenuOff()}
    var r=wkMv.res=mvRes(wkMv,e.clientX,e.clientY);if(r.out){wkGhostOff();wkHint(r.msg,true,e.clientX,e.clientY);return}
    wkGhost(r.s,r.e,r.ci,r.ok,wkMv.name,wkMv.color);wkHint(r.ok?(r.same?"Original spot":"Release to move · "+wkLbl(r.day,r.s,r.e)):"Can’t drop here: "+r.msg,!r.ok,e.clientX,e.clientY)});
  var up=function(e){if(!wkMv)return;var m=wkMv,was=m.on;if(was&&e.type==="pointerup")m.res=mvRes(m,e.clientX,e.clientY);var r=m.res;mvOff();if(!was)return;wkRzT=Date.now();
    if(e.type==="pointercancel"||!r)return;if(!r.ok){wkToast("Not moved. "+r.msg,true);return}if(r.same)return;
    var b=find(m.id);if(!b)return;S.wk.blocks=S.wk.blocks||[];
    if(b.days.length===1){b.days=[r.day];b.s=r.s;b.e=r.e}else{b.days=b.days.filter(function(d){return d!==m.day});S.wk.blocks.push({id:uid(),name:b.name,color:b.color,days:[r.day],s:r.s,e:r.e,m:b.m,loc:b.loc})}
    save();drawWk()};
  document.addEventListener("pointerup",up);document.addEventListener("pointercancel",up);
  /* ---- placing a duplicate: take over pointer and clicks on the grid ---- */
  document.addEventListener("pointerdown",function(e){if(!wkPl||!(e.target.closest&&e.target.closest(".wkg")))return;e.stopPropagation()},true);
  document.addEventListener("click",function(e){if(!wkPl)return;var t=e.target;if(t.closest&&t.closest("#wkpl"))return;
    if(t.closest&&t.closest(".wkg")){e.preventDefault();e.stopPropagation();wkPlPlace(e.clientX,e.clientY);return}
    if(t.closest&&t.closest("button,a,[role=tab],input,select,textarea,label,summary"))wkPlCancel()},true);
  /* ---- right-click menu ---- */
  document.addEventListener("contextmenu",function(e){if(wkPl){e.preventDefault();wkPlCancel();return}
    var el=e.target.closest&&e.target.closest(".wkb");if(!el){wkMenuOff();return}var b=find(el.dataset.wkb);if(!b)return;e.preventDefault();
    var r=el.getBoundingClientRect(),p=wkPos(r.left+r.width/2,r.top+r.height/2);if(!p.ok)return;var kb=!e.clientX&&!e.clientY;
    wkMenu(b,wkOrder()[p.ci],kb?r.left+12:e.clientX,kb?r.top+12:e.clientY)});
  document.addEventListener("pointerdown",function(e){if(wkCmOn&&!(e.target.closest&&e.target.closest("#wkcm")))wkMenuOff()},true);
  window.addEventListener("resize",wkMenuOff);window.addEventListener("blur",wkMenuOff);document.addEventListener("scroll",wkMenuOff,true);
  document.addEventListener("click",async function(e){var bt=e.target.closest&&e.target.closest("[data-wkcma]");if(!bt||!wkCmOn)return;e.preventDefault();
    var c=wkCmOn,b=find(c.id),act=bt.dataset.wkcma;wkMenuOff();if(!b)return;
    if(act==="edit")wbOpen(null,b.id);
    else if(act==="dup")wkPlStart(b,c.day,e.clientX||null,e.clientY||null);
    else if(act==="copy"){wbCopy(b);wkToast("Copied “"+b.name+"”. Use Paste block to add it.")}
    else if(act==="rmday"){b.days=b.days.filter(function(d){return d!==c.day});save();drawWk()}
    else if(act==="del"){if(!await uiConfirm("Delete “"+b.name+"”"+(b.days.length>1?" on all its days":"")+"?"))return;S.wk.blocks=S.wk.blocks.filter(function(x){return x.id!==b.id});save();drawWk()}});
  document.addEventListener("keydown",function(e){var m=document.getElementById("wkcm");
    if(e.key==="Escape"){if(wkMv&&wkMv.on){e.preventDefault();mvOff();wkRzT=Date.now()}else if(wkPl){e.preventDefault();wkPlCancel()}else if(m){e.preventDefault();wkMenuOff()}return}
    if(m&&(e.key==="ArrowDown"||e.key==="ArrowUp")){e.preventDefault();var bs=[].slice.call(m.querySelectorAll("button")),i=bs.indexOf(document.activeElement);i=(i+(e.key==="ArrowDown"?1:-1)+bs.length)%bs.length;bs[i].focus()}
    else if(m&&e.key==="Tab")wkMenuOff()})
})();

/* ---- Timetable hover tips: day and time on empty cells, current time on the chess piece ---- */
(function(){
  var FD=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],on=false;
  var hm=function(m){var h=Math.floor(m/60)%24,mi=String(m%60).padStart(2,"0");if(S.wk.fmt===12){var ap=h<12?"am":"pm";return(h%12||12)+":"+mi+ap}return String(h).padStart(2,"0")+":"+mi};
  var off=function(){if(on){on=false;wkHintOff()}};
  document.addEventListener("pointermove",function(e){
    if(e.pointerType&&e.pointerType!=="mouse"&&e.pointerType!=="pen"){return}
    if(wkMv||wkPl||wkDrag||wkBd||wkRz||e.buttons){off();return}
    var el=e.target.closest&&e.target.closest(".wkg .wkx");if(!el){off();return}
    var q=/^(\d)\|(\d+)$/.exec(el.dataset.wk||"");if(!q){off();return}
    var r=el.getBoundingClientRect(),k=r.width/(el.offsetWidth||r.width),t;
    if(el.classList.contains("now")&&e.clientX>=r.right-36*k&&e.clientX<=r.right-4*k&&e.clientY>=r.bottom-33*k&&e.clientY<=r.bottom-1*k){
      var n=new Date();t="Now · "+hm(n.getHours()*60+n.getMinutes())}
    else{var u=+q[2],su=S.wk.step===60?2:1;t=FD[+q[1]]+" · "+hm(u*30)+"–"+hm((u+su)*30)}
    on=true;wkHint(t,false,e.clientX,e.clientY)});
  document.addEventListener("pointerdown",off,true);
  document.addEventListener("scroll",off,true);
  document.addEventListener("pointerleave",off);
})();

/* ---- ADHD-friendly layer: calm view, task breakdown, gentle nudges, flexible rescheduling, quick capture ---- */
var calmAll=false,bdTarget=null;
var adTm=function(){return dk(addD(new Date(),1))};
/* what could I do next? urgent tasks first, then open habits */
function adPicks(){
  var k=dk(new Date()),T=(plug("tasks")?S.tasks:[]).filter(function(t){return t.col!=="done"&&!t.park&&(t.col==="doing"||(t.due&&t.due<=k)||t.pri==="high")}),
   rk=function(t){return t.due&&t.due<=k?0:t.col==="doing"?1:2};
  T.sort(function(a,b){return rk(a)-rk(b)||(a.due||"9999").localeCompare(b.due||"9999")});
  var H=AH().filter(function(h){return stat(h,TODAY)==="pend"});
  var nm=function(t){return{k:"t",t:t,name:t.title}};
  return[].concat(T.filter(function(t){return rk(t)<2}).map(nm),H.map(function(h){return{k:"h",h:h,name:h.name}}),T.filter(function(t){return rk(t)===2}).map(nm))}
function vCalm(){
  var P=adPicks(),top=P.slice(0,3),more=P.length-top.length,st=dayStats(TODAY),nd=new Date(),
   date=nd.toLocaleDateString("en",{weekday:"long",month:"long",day:"numeric"}),
   row=function(p){return p.k==="h"?'<div class="hl">'+habitRow(p.h,TODAY)+"</div>":'<div class="tr"><div style="flex:1;min-width:0"><b>'+esc(p.t.title)+"</b>"+dueTag(p.t)+"</div>"+priTag(p.t)+'<button class="btn sm" data-fdone="'+p.t.id+'">✓ Done</button></div>'};
  return head(date,st[1]?st[0]+" of "+st[1]+" habits done today":"A light day",'<button class="btn ghost sm" data-calm="all">Show everything</button>',"today")+
   '<div class="card calm"><h2>Start here</h2><p class="sub" style="margin:0 0 10px">'+(top.length?"Just these. Everything else can wait.":"You’re clear for now. Rest"+(plug("tasks")&&S.cap!==false?", or capture something with the + button.":"."))+"</p>"+top.map(row).join("")+(more>0?'<p class="mini" style="padding:12px 0 0">+'+more+" more waiting. They’ll keep.</p>":"")+"</div>"}
$("#qcb").innerHTML=sv("plus",24,2.5);
var _vToday=window.vToday;
window.vToday=function(){if(PLUG.every(q=>!plug(q[0])))return vAllOff();const bk=S.calm&&calmAll?'<div class="row" style="margin:0 0 14px"><button class="btn ghost sm" data-calm="on">Back to calm view</button></div>':"";if(S.calm&&!calmAll)return vCalm();return bk+vBook()};
/* Dashboard when every feature is off: explain and point at the feature picker */
function vAllOff(){const nd=new Date(),pnm=(plug("profile")?S.profile.name||"":"").trim(),
 date=`<span class="dwk">${nd.toLocaleDateString("en",{weekday:"long"})} · ${nd.getFullYear()}</span>${nd.toLocaleDateString("en",{month:"long",day:"numeric"})}`;
 return head(date,"Nothing to show yet","","today")+
 `<div class="card empty" id="alloff"><h2 style="margin:0 0 8px">Your dashboard is looking empty</h2><p style="margin:0 0 16px">Every feature is switched off, so there is nothing to show here. Turn a few back on to fill it up. Your data is kept and returns with them.</p><button type="button" class="btn" data-feat="1">Choose features</button></div>`}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("[data-feat]"))openSettings("uplg")});
/* Today page when the Habits feature is off: no habit cards, rings or stats */
function vNoHab(){const nd=new Date(),
 date=`<span class="dwk">${nd.toLocaleDateString("en",{weekday:"long"})} · ${nd.getFullYear()}</span>${nd.toLocaleDateString("en",{month:"long",day:"numeric"})}`,
 pnm=(plug("profile")?S.profile.name||"":"").trim(),
 act=`<div class="row" style="gap:14px;align-items:flex-start;flex-wrap:wrap"><div class="row" style="gap:8px;flex-wrap:wrap">${plug("journal")?`<button class="btn ghost sm" data-q="journal">Today’s journal</button>`:""}${plug("cal")?`<button class="btn ghost sm" data-q="cal">${sv("calm",15,2)}Calendar</button><button class="btn ghost sm" data-q="sched">${sv("hourglass",15,2)}Schedule</button>`:""}</div></div>`,
 T=plug("tasks")?adPicks().filter(p=>p.k==="t").slice(0,5):[];
 return head(date,"Here is what is on today",act,"today")+
 gsuCard()+
 (T.length?`<div class="card"><h2>Immediate priorities</h2>${T.map(p=>`<div class="tr"><div style="flex:1;min-width:0"><b>${esc(p.t.title)}</b>${dueTag(p.t)}</div>${priTag(p.t)}<button class="btn sm" data-fdone="${p.t.id}">✓ Done</button></div>`).join("")}</div>`:"")+
 (plug("goals")?goalsCard():"")+(plug("cd")?cdCard():"")}
function safe(f,fb){try{return f()}catch(e){console.error("mellodii: dashboard detail view failed",e);return fb()}}
function vMin(){const L=AH(),sc=L.filter(h=>stat(h,TODAY)!=="off"),rest=L.filter(h=>stat(h,TODAY)==="off"),fresh=fcFresh;fcFresh="";const[a,b]=dayStats(TODAY),nd=new Date(),
 date=`<span class="dwk">${nd.toLocaleDateString("en",{weekday:"long"})} · ${nd.getFullYear()}</span>${nd.toLocaleDateString("en",{month:"long",day:"numeric"})}`,
 T=adPicks().filter(p=>p.k==="t").slice(0,5);
 return head(date,b?`${a} of ${b} scheduled habits done today`:L.length?"Nothing scheduled today":"Add your first habit, or <button type='button' class='btn ghost sm' data-packs='1'>browse starter packs</button>",`<div class="row" style="gap:8px;flex-wrap:wrap">${newBtn}</div>`,"today")+
 `<div class="card tcard"><h2>Today’s habits</h2>${sc.length?`<div class="hl">${sc.map(h=>fcMark(habitRow(h,TODAY),h,fresh)).join("")}</div>`:`<div class="empty">Nothing scheduled. Enjoy the rest day.</div>`}</div>`+
 (T.length?`<div class="card"><h2>Immediate priorities</h2>${T.map(p=>`<div class="tr"><div style="flex:1;min-width:0"><b>${esc(p.t.title)}</b>${dueTag(p.t)}</div>${priTag(p.t)}<button class="btn sm" data-fdone="${p.t.id}">✓ Done</button></div>`).join("")}</div>`:"")+
 (rest.length?`<div class="card tcard"><h2>Not scheduled today</h2><div class="hl">${rest.map(h=>habitRow(h,TODAY)).join("")}</div></div>`:"")}
function detExtra(){const H=AH();if(!H.length)return"";const d0=new Date(),pc=x=>x==null?"–":Math.round(x*100)+"%",
 tw=rng(H,addD(d0,-6),d0),lw=rng(H,addD(d0,-13),addD(d0,-7)),m30=rng(H,addD(d0,-29),d0),dl=tw!=null&&lw!=null?Math.round((tw-lw)*100):null,
 days=[...Array(14)].map((_,i)=>dk(addD(d0,i-13))),
 rows=H.map(h=>`<div class="row" style="gap:10px;margin:0 0 6px"><div style="width:140px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(h.name)}">${esc(h.name)}</div><div style="display:flex;gap:3px;flex:1">${days.map(k=>{const s=stat(h,k);return `<i title="${k}: ${s}" style="flex:1;max-width:22px;height:18px;border-radius:4px;background:${s==="done"?h.color:s==="skip"?"var(--line)":"var(--cell)"};${s==="off"?"opacity:.35":""}"></i>`}).join("")}</div><span class="mini" style="padding:0;width:42px;text-align:right">${pc(rng([h],addD(d0,-13),d0))}</span></div>`).join("");
 return `<div class="grid kpi"><div class="card stat"><b>${pc(tw)}</b><span>last 7 days${dl==null?"":` · ${dl>=0?"+":""}${dl} pts vs the week before`}</span></div><div class="card stat"><b>${pc(lw)}</b><span>the 7 days before that</span></div><div class="card stat"><b>${pc(m30)}</b><span>last 30 days</span></div></div>`+
 `<div class="card"><h2>Last 14 days by habit</h2><div class="tw">${rows}</div></div>`}

/* ---- task breakdown ---- */
var BDT={any:["Anything",["Decide what “done” looks like","Gather what I need","Do the first 5 minutes","Keep going until it’s half done","Finish and check it"]],
 write:["Write something",["Jot every idea, messy is fine","Pick the order","Write a rough first draft","Take a break, then fix the worst part","Read it once and finish it"]],
 tidy:["Tidy a space",["Set a 10 minute timer","Pick up all the trash","Put things back where they belong","Clear one surface completely","Box the rest to sort later"]],
 admin:["Forms, calls or admin",["Find the number, link or form","Gather the documents","Do just the first field or the first call","Finish the rest","Note when it’s done"]],
 study:["Study or learn",["Open the material","Skim the headings and write 3 questions","Study one section for 15 minutes","Test myself without looking","Note what to review next time"]]};
function bdFill(){$("#bdl").value=BDT[$("#bdt").value][1].join("\n")}
function openBd(target){bdTarget=target;var t=target==="dlg"?{title:$("#tti").value.trim()}:tk(target);
  $("#bdn").textContent=t&&t.title?"For: "+t.title:"Pick a starting point, then edit the steps to fit.";
  $("#bdt").innerHTML=Object.keys(BDT).map(function(k){return'<option value="'+k+'">'+BDT[k][0]+"</option>"}).join("");bdFill();$("#bdlg").showModal();$("#bdl").focus()}
$("#bdt").onchange=bdFill;$("#bdx").onclick=function(){$("#bdlg").close()};
$("#bdok").onclick=function(){
  var L=$("#bdl").value.split("\n").map(function(x){return x.trim().slice(0,80)}).filter(Boolean);
  if(bdTarget==="dlg"){var have=$("#tsb").value.split("\n").map(function(x){return x.trim()}).filter(Boolean);
    $("#tsb").value=have.concat(L.filter(function(x){return!have.includes(x)})).join("\n")}
  else{var t=tk(bdTarget);if(t){t.subs=t.subs||[];L.forEach(function(x){if(!t.subs.some(function(s){return s.t===x}))t.subs.push({t:x,d:false})});save();render()}}
  $("#bdlg").close()};
$("#tbd").onclick=function(){openBd("dlg")};
/* quick dates for a task */
$("#tqd").onclick=function(e){var b=e.target.closest("[data-qd]");if(!b)return;var d=new Date(),v=b.dataset.qd,r="";
  if(v==="today")r=dk(d);else if(v==="tomorrow")r=adTm();else if(v==="weekend")r=dk(addD(d,(6-d.getDay()+7)%7));else if(v==="week")r=dk(addD(d,(8-d.getDay())%7||7));
  $("#tdu").value=r};

/* ---- quick capture ---- */
function qcParse(s){var t=s.trim(),pri="",due="",m;
  if(/^!+\s*/.test(t)){pri="high";t=t.replace(/^!+\s*/,"")}
  if(m=t.match(/\s+(today|tonight|tomorrow|tmrw)$/i)){due=/^(today|tonight)$/i.test(m[1])?dk(new Date()):adTm();t=t.slice(0,m.index)}
  return{title:t.trim().slice(0,120),pri:pri,due:due}}
function openQc(){$("#qcfb").textContent="";$("#qci").value="";$("#qcdlg").showModal();$("#qci").focus()}
function qcAdd(){var p=qcParse($("#qci").value);if(!p.title){$("#qci").focus();return}
  S.tasks.push(tkNew({id:uid(),cr:TODAY,title:p.title,note:"",due:p.due,pri:p.pri,col:"todo",inbox:true,subs:[]}));save();
  $("#qcfb").textContent="Added to your inbox: "+p.title+(p.due?" ("+p.due+")":"");$("#qci").value="";$("#qci").focus();render()}
$("#qci").onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();qcAdd()}};
$("#qcadd").onclick=qcAdd;$("#qcx").onclick=function(){$("#qcdlg").close()};
$("#qcb").onclick=openQc;
document.addEventListener("keydown",function(e){if((e.key!=="c"&&e.key!=="C")||e.ctrlKey||e.metaKey||e.altKey||S.cap===false||!plug("tasks"))return;
  var t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;if(document.querySelector("dialog[open]"))return;e.preventDefault();openQc()});

/* ---- gentle reminders (in-app toast, plus a system notification when allowed and the tab is hidden) ---- */
var adSnooze=null;
function nudgeMsg(i){var P=adPicks(),f=P[0],st=dayStats(dk(new Date())),left=st[1]-st[0],nm=(S.profile.name||"").trim(),hi=nm?", "+nm:"";
  if(i===0)return["Good morning"+hi,f?"One small thing to start with: "+f.name+".":"Nothing pressing today. Enjoy it."];
  if(i===1)return["Quick check-in",left>0?left+" habit"+(left===1?"":"s")+" still open today. Doing just one counts.":f?"Still open: "+f.name+". Want to do it now?":"You’re all clear. Nice."];
  return["Evening wrap-up",st[1]?st[0]+" of "+st[1]+" habits done today. Whatever’s left can move to tomorrow, and that’s okay.":"Anything to jot down for tomorrow?"]}
function adFire(i){var m=nudgeMsg(i),box=$("#ntoast");
  var el=document.createElement("div");el.className="nt";
  el.innerHTML="<b></b><span></span><div class=\"row\" style=\"gap:6px;margin-top:10px\"><button class=\"btn sm\" data-n=\"open\">Open</button><button class=\"btn ghost sm\" data-n=\"snz\">Snooze 15 min</button><button class=\"btn ghost sm\" data-n=\"x\">Dismiss</button></div>";
  el.querySelector("b").textContent=m[0];el.querySelector("span").textContent=m[1];box.appendChild(el);
  el.onclick=function(e){var b=e.target.closest("[data-n]");if(!b)return;if(b.dataset.n==="open"){view="dash";dtab="today";render()}
    if(b.dataset.n==="snz")adSnooze={at:Date.now()+9e5,slot:i};toastOut(el)};
  setTimeout(function(){toastOut(el)},90000);
  try{if(document.hidden&&"Notification"in window&&Notification.permission==="granted")new Notification(m[0],{body:m[1]})}catch(x){}}
function adTick(){var n=S.nudge;if(!n||!n.on)return;var d=new Date(),k=dk(d),mins=d.getHours()*60+d.getMinutes();
  n.t.forEach(function(t,i){if(!t||n.last[i]===k)return;var df=mins-(+t.slice(0,2)*60+ +t.slice(3));if(df>=0&&df<60){n.last[i]=k;save();adFire(i)}});
  if(adSnooze&&Date.now()>=adSnooze.at){var s=adSnooze.slot;adSnooze=null;adFire(s)}}
setInterval(adTick,20000);setTimeout(adTick,1500);
function adNs(){var el=$("#adNs");if(!el)return;el.textContent=!("Notification"in window)?"This browser can’t show system notifications. You’ll still get a reminder inside the app.":Notification.permission==="granted"?"System notifications are on. They appear when this tab is in the background.":Notification.permission==="denied"?"Notifications are blocked in your browser settings. In-app reminders still work.":"Optional: allow system notifications so reminders show when the tab is hidden."}
function adSyncSet(){if(!$("#adCalm"))return;$("#adCalm").checked=!!S.calm;$("#adCap").checked=S.cap!==false;$("#adNg").checked=!!S.nudge.on;[0,1,2].forEach(function(i){$("#adT"+i).value=S.nudge.t[i]||""});adNs()}
$("#sec-adhd").addEventListener("change",function(e){var id=e.target.id;
  if(id==="adCalm"){S.calm=e.target.checked;calmAll=false}else if(id==="adCap")S.cap=e.target.checked;else if(id==="adNg")S.nudge.on=e.target.checked;
  else if(/^adT[012]$/.test(id)){S.nudge.t[+id.slice(3)]=e.target.value;S.nudge.last={}}
  save();adApply();render()});
$("#adNt").onclick=function(){try{Notification.requestPermission().then(adNs)}catch(x){adNs()}};
$("#adTest").onclick=function(){adFire(0)};
var _syncUI=window.syncUI;if(typeof _syncUI==="function")window.syncUI=function(){var r=_syncUI.apply(this,arguments);adSyncSet();return r};
$("#udlg").addEventListener("toggle",adSyncSet);
function adApply(){$("#qcb").hidden=S.cap===false||!plug("tasks")}

/* ---- inbox and fresh-start cards on the Tasks page ---- */
function adTasksPost(){var hd=document.querySelector("#main .hd");if(!hd)return;var k=dk(new Date()),h="",
  od=S.tasks.filter(function(t){return t.col!=="done"&&t.due&&t.due<k}),
  ib=S.tasks.filter(function(t){return t.inbox&&t.col!=="done"});
  if(od.length&&S.fsHide!==k)h+='<div class="card cdbn" role="status"><h2>Fresh start?</h2><p class="sub" style="margin:0 0 12px">'+od.length+" task"+(od.length===1?"":"s")+" slipped past "+(od.length===1?"its":"their")+" date. Plans change, and nothing is lost.</p><div class=\"row wrap\" style=\"gap:8px\"><button class=\"btn sm\" data-fs=\"today\">Move to today</button><button class=\"btn ghost sm\" data-fs=\"spread\">Spread over this week</button><button class=\"btn ghost sm\" data-fs=\"hide\">Not now</button></div></div>";
  if(ib.length)h+='<div class="card tcard"><h2>Inbox <span class="tag">'+ib.length+'</span></h2><p class="sub" style="margin:0 0 6px">Captured in a hurry. Sort them when you feel like it, or leave them be.</p>'+ib.map(function(t){return'<div class="tr"><div style="flex:1;min-width:0"><b>'+esc(t.title)+"</b>"+dueTag(t)+'</div><button class="btn ghost sm" data-ib="'+t.id+'|today">Today</button><button class="btn ghost sm" data-ib="'+t.id+'|tomorrow">Tomorrow</button><button class="btn ghost sm" data-ib="'+t.id+'|keep">Keep</button><button class="btn ghost sm" data-ib="'+t.id+'|del" aria-label="Delete '+esc(t.title)+'">×</button></div>'}).join("")+"</div>";
  if(h)hd.insertAdjacentHTML("afterend",h)}
var _render=window.render;
window.render=function(){var r=_render.apply(this,arguments);adApply();if(view==="tasks")adTasksPost();return r};
$("#main").addEventListener("click",function(e){var g=function(a){return e.target.closest(a)},b;
  if(b=g("[data-calm]")){calmAll=b.dataset.calm==="all";return render()}
  if(b=g("[data-fbd]"))return openBd(b.dataset.fbd);
  if(b=g("[data-ftmr]")){var t=tk(b.dataset.ftmr);if(t){t.due=adTm();t.sk=Date.now();fid=null;fmsg="Moved to tomorrow. Nothing lost.";save();render()}return}
  if(b=g("[data-ib]")){var p=b.dataset.ib.split("|"),x=tk(p[0]);if(!x)return;
    if(p[1]==="del"){dropTask(x.id);S.tasks=S.tasks.filter(function(q){return q!==x})}else{if(p[1]==="today")x.due=dk(new Date());if(p[1]==="tomorrow")x.due=adTm();delete x.inbox}
    save();return render()}
  if(b=g("[data-fs]")){var k=dk(new Date()),m=b.dataset.fs,O=S.tasks.filter(function(q){return q.col!=="done"&&q.due&&q.due<k}).sort(function(a,c){return a.due.localeCompare(c.due)});
    if(m==="hide")S.fsHide=k;else if(m==="today")O.forEach(function(q){q.due=k});else O.forEach(function(q,i){q.due=dk(addD(new Date(),Math.min(6,Math.floor(i/2))))});
    save();render()}});


/* ---- Better analytics: consistency, correlations, weekly report, monthly retrospective ---- */
var IT=[["over","Overview"],["cons","Consistency"],["corr","Correlations"],["streaks","Streaks"],["trends","Trends"],["breakdown","Breakdown"],["timeline","Timeline"],["week","Weekly report"],["month","Monthly retro"],["year","Year"],["tasks","Tasks"],["nb","Notebook"]],
 INAN=["year","trends","breakdown","timeline","streaks"],
 ISUB={cons:"How steady each habit is, not just how often you do it.",corr:"Which habits move together, and how they line up with your mood.",week:"A summary of one week, with something to try next.",month:"Look back over a month, then write down what you learned."},
 itab="over",icp=90,wOff=0,mOff=0,anTW="",anTM="",WDN=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
try{var _it=localStorage.getItem("streaks-itab");if(IT.some(function(x){return x[0]===_it}))itab=_it}catch(e){}
var aP=function(x){return x==null?"–":Math.round(x*100)+"%"},
 avg=function(a){return a.length?a.reduce(function(x,y){return x+y},0)/a.length:0},
 mon=function(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());return D.weekStart(x,1)},
 fd=function(d,o){return d.toLocaleDateString("en",o||{day:"numeric",month:"short"})},
 pt=function(x){return Math.round(x*100)},
 rateOf=function(r){return r[1]?r[0]/r[1]:null};
function ser(h,from,to){var o=[];for(var x=new Date(from);dk(x)<=dk(to);x=addD(x,1)){var s=stat(h,dk(x));if(s==="done"||s==="miss")o.push({d:new Date(x),k:dk(x),v:s==="done"?1:0})}return o}
function wdBest(wd,hi){var b=null;wd.forEach(function(c,i){if(c[1]<3)return;var r=c[0]/c[1];if(b===null||(hi?r>wd[b][0]/wd[b][1]:r<wd[b][0]/wd[b][1]))b=i});return b}
/* consistency: steadiness of weekly completion, bounce-back after a miss, longest gap, weekday pattern, trend */
function consOne(h,from,to){
  var s=ser(h,from,to);if(s.length<5)return null;
  var done=s.filter(function(x){return x.v}).length,wk={};
  s.forEach(function(x){var m=dk(mon(x.d));wk[m]=wk[m]||[0,0];wk[m][1]++;wk[m][0]+=x.v});
  var rates=Object.keys(wk).sort().map(function(m){return wk[m][0]/wk[m][1]}),mean=avg(rates),
   sd=Math.sqrt(avg(rates.map(function(r){return(r-mean)*(r-mean)}))),
   gap=0,cur=0,miss=0,bb=0,wd=[0,1,2,3,4,5,6].map(function(){return[0,0]});
  s.forEach(function(x,i){var w=(x.d.getDay()+6)%7;wd[w][1]++;wd[w][0]+=x.v;
    if(x.v)cur=0;else{cur++;if(cur>gap)gap=cur;if(i+1<s.length){miss++;if(s[i+1].v)bb++}}});
  var half=Math.floor(s.length/2),r1=avg(s.slice(0,half).map(function(x){return x.v})),r2=avg(s.slice(half).map(function(x){return x.v}));
  return{h:h,n:s.length,r:done/s.length,score:Math.round(100*mean*(1-Math.min(1,sd)*.5)),gap:gap,bb:miss?bb/miss:null,miss:miss,wd:wd,trend:r2-r1}}
function pSel(){return'<select id="icp" style="width:auto" aria-label="Period">'+[30,90,180,365].map(function(p){return'<option value="'+p+'"'+(p===icp?" selected":"")+">Last "+p+" days</option>"}).join("")+"</select>"}
function bars(vals,labels){return'<div class="abars">'+vals.map(function(v,i){return'<div class="ab" title="'+esc(labels[i])+": "+aP(v)+'"><em>'+(v==null?"":pt(v))+'</em><div class="abt"><i style="height:'+(v==null?0:Math.max(2,pt(v)))+'%"></i></div><span>'+esc(labels[i])+"</span></div>"}).join("")+"</div>"}
function vCons(){
  var H=AH(),to=new Date(),from=addD(to,-(icp-1)),R=H.map(function(h){return consOne(h,from,to)}).filter(Boolean).sort(function(a,b){return b.score-a.score}),
   hd=head("Insights",ISUB.cons,'<div class="mo">'+pSel()+"</div>");
  if(!R.length)return hd+'<div class="card empty">Not enough history yet. Each habit needs about five scheduled days in this period.</div>';
  var wd=[0,1,2,3,4,5,6].map(function(i){return[R.reduce(function(a,x){return a+x.wd[i][0]},0),R.reduce(function(a,x){return a+x.wd[i][1]},0)]}),
   bw=wdBest(wd,true),ww=wdBest(wd,false),ms=R.reduce(function(a,x){return a+x.miss},0),bs=R.reduce(function(a,x){return a+(x.bb||0)*x.miss},0),
   wr=[...Array(12)].map(function(_,i){var s=addD(mon(to),-(11-i)*7);return rng(H,s,addD(s,6))}),wl=[...Array(12)].map(function(_,i){return fd(addD(mon(to),-(11-i)*7))}),
   row=function(x){var h=x.h,tr=x.trend>.08?"improving":x.trend<-.08?"slipping":"steady",b=wdBest(x.wd,true),w=wdBest(x.wd,false);
    return'<div class="card gcard" style="--gc:'+esc(h.color)+'"><div class="row between wrap" style="margin-bottom:10px"><h2 style="margin:0;font-size:16px;display:flex;align-items:center;gap:8px"><span class="gic" style="color:'+esc(h.color)+'">'+icon(h.icon,16)+"</span>"+esc(h.name)+'</h2><span class="tag">'+tr+'</span></div><div class="row" style="gap:10px"><span class="pbar" style="flex:1"><i style="width:'+x.score+"%;background:"+esc(h.color)+'"></i></span><b style="width:34px;text-align:right">'+x.score+'</b></div><div class="gsum"><span>Completion '+aP(x.r)+" of "+x.n+" scheduled days</span><span>Longest gap: "+x.gap+" missed in a row</span><span>Bounce-back: "+(x.bb==null?"no misses to recover from":aP(x.bb)+" done right after a miss")+"</span><span>"+(b!=null&&w!=null&&b!==w?"Best day "+WDN[b]+" · toughest "+WDN[w]:"Weekday pattern: not enough data")+"</span></div></div>"};
  return hd+xkpi([[Math.round(avg(R.map(function(x){return x.score}))),"average consistency score"],[bw==null?"–":WDN[bw],"strongest day"],[ww==null?"–":WDN[ww],"toughest day"],[ms?aP(bs/ms):"–","bounce-back after a miss"]])+
   '<div class="card"><h2>Weekly completion, last 12 weeks</h2>'+bars(wr,wl)+'<p class="mini" style="padding:10px 0 0">Score (0 to 100) is average weekly completion, lowered when your weeks swing a lot. A steady 70% scores higher than a mix of 100% and 20%. Bounce-back is how often you do a habit right after missing it.</p></div>'+
   '<div class="card"><h2>By weekday, all habits</h2>'+bars(wd.map(function(c){return c[1]>=3?c[0]/c[1]:null}),WDN)+"</div>"+'<div class="gg">'+R.map(row).join("")+"</div>"}
/* correlations */
function dayMood(){var m={};Object.keys(S.journal).forEach(function(k){var j=S.journal[k];if(j&&j.mood>0&&j.date){(m[j.date]=m[j.date]||[]).push(j.mood)}});Object.keys(m).forEach(function(k){m[k]=avg(m[k])});return m}
function vCorr(){
  var H=AH(),to=new Date(),from=addD(to,-(icp-1)),hd=head("Insights",ISUB.corr,'<div class="mo">'+pSel()+"</div>"),M={},pairs=[];
  H.forEach(function(h){var o={};ser(h,from,to).forEach(function(x){o[x.k]=x.v});M[h.id]=o});
  for(var i=0;i<H.length;i++)for(var j=i+1;j<H.length;j++){
    var A=M[H[i].id],B=M[H[j].id],c=[0,0,0,0],n=0;
    Object.keys(A).forEach(function(k){if(k in B){n++;c[(A[k]?0:2)+(B[k]?0:1)]++}});
    var a=c[0],b=c[1],cc=c[2],d=c[3],den=Math.sqrt((a+b)*(cc+d)*(a+cc)*(b+d));
    if(n<20||!den)continue;
    pairs.push({a:H[i],b:H[j],n:n,phi:(a*d-b*cc)/den,pa:a/(a+b),pn:cc+d?cc/(cc+d):0})}
  var strength=function(p){var v=Math.abs(p);return v>=.5?"strong":v>=.3?"moderate":"slight"},
   line=function(p){var s=p.phi>0;return'<div class="tr" style="align-items:flex-start"><div style="flex:1;min-width:0"><b>'+esc(p.a.name)+" + "+esc(p.b.name)+'</b><div class="mini" style="padding:2px 0 0">On days you do '+esc(p.a.name)+", you do "+esc(p.b.name)+" "+pt(s?p.pa:p.pa)+"% of the time, against "+pt(p.pn)+"% on days you miss it. Based on "+p.n+' shared days.</div></div><span class="tag">'+strength(p.phi)+(s?" link":" trade-off")+"</span></div>"},
   pos=pairs.filter(function(p){return p.phi>=.2}).sort(function(a,b){return b.phi-a.phi}).slice(0,6),neg=pairs.filter(function(p){return p.phi<=-.2}).sort(function(a,b){return a.phi-b.phi}).slice(0,4),
   mood=dayMood(),mr=[];
  H.forEach(function(h){var dn=[],ms=[];ser(h,from,to).forEach(function(x){if(mood[x.k]!=null)(x.v?dn:ms).push(mood[x.k])});if(dn.length>=4&&ms.length>=4)mr.push({h:h,d:avg(dn),m:avg(ms),nd:dn.length,nm:ms.length,diff:avg(dn)-avg(ms)})});
  mr=mr.filter(function(x){return Math.abs(x.diff)>=.3}).sort(function(a,b){return b.diff-a.diff});
  var mrow=function(x){return'<div class="tr"><div style="flex:1;min-width:0"><b>'+esc(x.h.name)+'</b><div class="mini" style="padding:2px 0 0">Mood averages '+x.d.toFixed(1)+" on days you did it ("+x.nd+" days) and "+x.m.toFixed(1)+" on days you didn’t ("+x.nm+" days).</div></div><span class=\"tag\">"+(x.diff>0?"+":"")+x.diff.toFixed(1)+"</span></div>"};
  return hd+(H.length<2?'<div class="card empty">Add at least two habits to compare them.</div>':
   '<div class="card"><h2>Habits that go together</h2>'+(pos.length?pos.map(line).join(""):'<p class="sub" style="margin:0">No clear links yet. This needs about three weeks of days where both habits were scheduled, and some variety in what you did.</p>')+"</div>"+
   (neg.length?'<div class="card"><h2>Habits that trade off</h2><p class="sub" style="margin:0 0 6px">When one gets done, the other tends to slip. That can point to a clash of time or energy.</p>'+neg.map(line).join("")+"</div>":"")+
   '<div class="card"><h2>Habits and mood</h2>'+(mr.length?mr.map(mrow).join(""):'<p class="sub" style="margin:0">Log a mood in your journal on a few days and this will compare it with what you did. It needs at least 4 days with and without a habit.</p>')+"</div>"+
   '<p class="mini" style="padding:0">These are patterns, not proof of cause. A habit might lift your mood, or a good mood might make the habit easier.</p>')}
/* weekly report */
function jIn(a,b){return Object.keys(S.journal).map(function(k){return S.journal[k]}).filter(function(j){return j&&j.date>=dk(a)&&j.date<=dk(b)})}
function oneHint(x){return x.r<.4?"Try fewer days or a smaller target.":x.r<.7?"Anchor it to a routine you already keep.":"Almost there. Keep the schedule."}
function copyTxt(t,b){var ok=function(){var o=b.textContent;b.textContent="Copied";setTimeout(function(){b.textContent=o},1500)},fb=function(){var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(x){}a.remove()};
  try{navigator.clipboard.writeText(t).then(ok,fb)}catch(x){fb()}}
function navRow(k,cur,label){return'<div class="mo"><button class="btn ghost sm" data-an="'+k+'|-1">Previous</button><button class="btn ghost sm" data-an="'+k+'|0">'+label+'</button><button class="btn ghost sm" data-an="'+k+'|1"'+(cur>=0?" disabled":"")+'>Next</button><button class="btn sm" data-acopy="'+k+'">Copy as text</button></div>'}
function vWeek(){
  var H=AH(),t=new Date(),ws=addD(mon(t),wOff*7),we=addD(ws,6),pws=addD(ws,-7),pwe=addD(ws,-1),
   rangeL=fd(ws)+" to "+fd(we,{day:"numeric",month:"short",year:"numeric"}),hd=head("Insights",ISUB.week+" "+rangeL+".",navRow("w",wOff,"This week"));
  if(!H.length)return hd+'<div class="card empty">Add a habit to see a weekly report.</div>';
  var cur=rngA(H,ws,we),prv=rngA(H,pws,pwe),rt=rateOf(cur),pr=rateOf(prv),
   days=[0,1,2,3,4,5,6].map(function(i){var d=addD(ws,i),r=rngA(H,d,d);return{d:d,a:r[0],b:r[1],r:rateOf(r)}}),seen=days.filter(function(x){return x.b>0}),
   perf=seen.filter(function(x){return x.a===x.b}).length,
   bd=seen.length?seen.slice().sort(function(a,b){return b.r-a.r||b.b-a.b})[0]:null,wd=seen.length>1?seen.slice().sort(function(a,b){return a.r-b.r||b.b-a.b})[0]:null,
   HR=H.map(function(h){var a=rngA([h],ws,we),b=rngA([h],pws,pwe);return{h:h,a:a[0],b:a[1],r:rateOf(a),pr:rateOf(b)}}).filter(function(x){return x.b>0}).sort(function(a,b){return b.r-a.r}),
   sk=H.map(function(h){return{h:h,s:streaks(h)}}).filter(function(x){return x.s.cur>=7}).sort(function(a,b){return b.s.cur-a.s.cur}).slice(0,3),
   tdn=(plug("tasks")?S.tasks:[]).filter(function(x){return x.col==="done"&&x.dt&&x.dt>=dk(ws)&&x.dt<=dk(we)}).length,
   ms=[];(plug("goals")?S.goals:[]).forEach(function(g){(g.ms||[]).forEach(function(m){if(m.done&&m.doneAt>=dk(ws)&&m.doneAt<=dk(we))ms.push(m.name+" ("+g.name+")")})});
  var ga=(plug("goals")?S.goals:[]).filter(function(g){return g.doneAt&&g.doneAt>=dk(ws)&&g.doneAt<=dk(we)}).map(function(g){return g.name}),
   je=jIn(ws,we),jm=je.filter(function(j){return j.mood>0}).map(function(j){return j.mood}),
   up=wOff===0&&typeof cdItems==="function"?cdItems().filter(function(c){return!c.past&&c.days>=0&&c.days<=7}).sort(function(a,b){return a.tgt-b.tgt}):[],
   weak=HR.filter(function(x){return x.b>=2}).slice(-1)[0],L=[];
  if(!cur[1])L.push("Nothing was scheduled in this week yet.");
  else{L.push("You completed "+cur[0]+" of "+cur[1]+" scheduled habit check-ins ("+pt(rt)+"%)"+(pr==null?".":", "+(rt>=pr?"up ":"down ")+Math.abs(pt(rt)-pt(pr))+" points from the week before."));
   if(bd)L.push("Strongest day: "+fd(bd.d,{weekday:"long"})+" ("+bd.a+" of "+bd.b+")."+(wd&&wd!==bd?" Toughest: "+fd(wd.d,{weekday:"long"})+" ("+wd.a+" of "+wd.b+").":""));
   if(perf)L.push(perf+" perfect day"+(perf===1?"":"s")+".")}
  if(tdn)L.push(tdn+" task"+(tdn===1?"":"s")+" finished.");
  if(ms.length||ga.length)L.push("Goal progress: "+ga.map(function(x){return"achieved "+x}).concat(ms.map(function(x){return"reached "+x})).join("; ")+".");
  if(jm.length)L.push("Mood averaged "+avg(jm).toFixed(1)+" out of 5 across "+jm.length+" journal "+(jm.length===1?"entry":"entries")+".");
  var tip=weak&&weak.r<.7?"For next week: "+weak.h.name+" had the hardest time ("+pt(weak.r)+"%). "+oneHint(weak):cur[1]&&rt>=.7?"For next week: keep what is working. Nothing needs fixing.":"";
  anTW="Weekly report: "+rangeL+"\n\n"+L.join("\n")+(HR.length?"\n\nHabits:\n"+HR.map(function(x){return"- "+x.h.name+": "+x.a+"/"+x.b+" ("+pt(x.r)+"%)"}).join("\n"):"")+(sk.length?"\n\nStreaks:\n"+sk.map(function(x){return"- "+x.h.name+": "+x.s.cur+" days"}).join("\n"):"")+(tip?"\n\n"+tip:"");
  var drow=function(x){return x},delta=function(x){return x.pr==null?"":'<span class="tag" style="'+(x.r<x.pr?"color:#e0527a;border-color:#e0527a":"")+'">'+(x.r>=x.pr?"+":"")+(pt(x.r)-pt(x.pr))+" pts</span>"};
  return hd+xkpi([[cur[1]?cur[0]+" / "+cur[1]:"–","check-ins done"],[aP(rt),"completion"+(pr==null?"":" · "+(rt>=pr?"+":"")+(pt(rt)-pt(pr))+" pts vs last week")],[perf,"perfect days"]].concat(plug("tasks")?[[tdn,"tasks finished"]]:[]))+
   '<div class="card"><h2>The week in short</h2>'+L.map(function(x){return'<p class="sub" style="margin:0 0 8px">'+esc(x)+"</p>"}).join("")+(tip?'<p style="margin:12px 0 0"><b>'+esc(tip)+"</b></p>":"")+"</div>"+
   '<div class="card"><h2>Day by day</h2>'+bars(days.map(function(x){return x.r}),days.map(function(x){return fd(x.d,{weekday:"short"})}))+"</div>"+
   (HR.length?'<div class="card tcard"><h2>Habits</h2>'+HR.map(function(x){return'<div class="gl"><i class="gdot" style="background:'+esc(x.h.color)+'"></i><span class="gln">'+esc(x.h.name)+"</span>"+delta(x)+"<small>"+x.a+" / "+x.b+'</small><span class="pbar" aria-hidden="true"><i style="width:'+pt(x.r)+"%;background:"+esc(x.h.color)+'"></i></span><b style="width:42px;text-align:right">'+pt(x.r)+"%</b></div>"}).join("")+"</div>":"")+
   (sk.length?'<div class="card tcard"><h2>Streaks to be proud of</h2>'+sk.map(function(x){return'<div class="gl"><i class="gdot" style="background:'+esc(x.h.color)+'"></i><span class="gln">'+esc(x.h.name)+"</span><small>"+x.s.cur+" days running</small></div>"}).join("")+"</div>":"")+
   (up.length?'<div class="card tcard"><h2>Coming up in the next 7 days</h2>'+up.slice(0,6).map(function(c){return'<div class="gl"><i class="gdot" style="background:'+esc(c.color)+'"></i><span class="gln">'+esc(c.name)+"</span><small>"+cdShort(c)+"</small></div>"}).join("")+"</div>":"")}
/* monthly retrospective */
function mWin(off){var t=new Date(),ms=new Date(t.getFullYear(),t.getMonth()+off,1);return{ms:ms,me:new Date(ms.getFullYear(),ms.getMonth()+1,0),key:dk(ms).slice(0,7)}}
function vMonth(){
  var H=AH(),w=mWin(mOff),p=mWin(mOff-1),ms=w.ms,me=w.me,lab=ms.toLocaleDateString("en",{month:"long",year:"numeric"}),
   hd=head("Insights",ISUB.month+" "+lab+".",navRow("m",mOff,"This month"));
  if(!H.length)return hd+'<div class="card empty">Add a habit to see a retrospective.</div>';
  var cur=rngA(H,ms,me),prv=rngA(H,p.ms,p.me),rt=rateOf(cur),pr=rateOf(prv),t=new Date(),
   wk=[];for(var s=mon(ms);s<=me;s=addD(s,7)){var a=s<ms?ms:s,e=addD(s,6)>me?me:addD(s,6),r=rngA(H,a,e);if(r[1])wk.push({s:a,r:rateOf(r),a:r[0],b:r[1]})}
  var bw=wk.length?wk.slice().sort(function(a,b){return b.r-a.r})[0]:null,hw=wk.length>1?wk.slice().sort(function(a,b){return a.r-b.r})[0]:null,
   dd=0,perf=0,act=0;for(var x=new Date(ms);x<=me;x=addD(x,1)){var q=rngA(H,x,x);if(q[1]){dd++;if(q[0]===q[1])perf++}if(q[0]>0)act++}
  var HR=H.map(function(h){var a=rngA([h],ms,me),b=rngA([h],p.ms,p.me),run=0,best=0;ser(h,ms,me).forEach(function(z){if(z.v){run++;if(run>best)best=run}else run=0});
    return{h:h,a:a[0],b:a[1],r:rateOf(a),pr:rateOf(b),run:best}}).filter(function(x){return x.b>0}),
   imp=HR.filter(function(x){return x.pr!=null&&x.r-x.pr>=.05}).sort(function(a,b){return(b.r-b.pr)-(a.r-a.pr)}).slice(0,3),
   drop=HR.filter(function(x){return x.pr!=null&&x.pr-x.r>=.05}).sort(function(a,b){return(a.r-a.pr)-(b.r-b.pr)}).slice(0,3),
   lr=HR.slice().sort(function(a,b){return b.run-a.run})[0],
   tdn=(plug("tasks")?S.tasks:[]).filter(function(z){return z.col==="done"&&z.dt&&z.dt>=dk(ms)&&z.dt<=dk(me)}).length,mil=[];
  (plug("goals")?S.goals:[]).forEach(function(g){(g.ms||[]).forEach(function(m){if(m.done&&m.doneAt>=dk(ms)&&m.doneAt<=dk(me))mil.push(m.name)})});
  var ga=(plug("goals")?S.goals:[]).filter(function(g){return g.doneAt&&g.doneAt>=dk(ms)&&g.doneAt<=dk(me)}).length,je=jIn(ms,me),jm=je.filter(function(j){return j.mood>0}).map(function(j){return j.mood}),
   R=S.retro[w.key]||{},dl=function(x){return(x.r>=x.pr?"+":"")+(pt(x.r)-pt(x.pr))+" pts"},
   L=["Completion: "+aP(rt)+(pr==null?"":" ("+(rt>=pr?"+":"")+(pt(rt)-pt(pr))+" pts vs "+p.ms.toLocaleDateString("en",{month:"long"})+")")+", "+cur[0]+" of "+cur[1]+" check-ins.",perf+" perfect day"+(perf===1?"":"s")+" and "+act+" active day"+(act===1?"":"s")+".",
    bw?"Best week: starting "+fd(bw.s)+" ("+pt(bw.r)+"%)."+(hw&&hw!==bw?" Hardest: starting "+fd(hw.s)+" ("+pt(hw.r)+"%).":""):"",
    lr&&lr.run>=3?"Longest run: "+lr.h.name+", "+lr.run+" check-ins in a row.":"",tdn?tdn+" tasks finished.":"",
    mil.length||ga?(ga?ga+" goal"+(ga===1?"":"s")+" achieved. ":"")+(mil.length?"Milestones reached: "+mil.join(", ")+".":""):"",
    jm.length?"Mood averaged "+avg(jm).toFixed(1)+" out of 5 across "+jm.length+" entries.":je.length?je.length+" journal entries.":""].filter(Boolean),
   prompts=[["well","What went well?","Wins, small or big. What helped them happen?"],["hard","What got in the way?","Be kind to yourself. Look for causes, not blame."],["next","One thing to change next month","Make it small enough to start tomorrow."]];
  anTM="Monthly retrospective: "+lab+"\n\n"+L.join("\n")+(imp.length?"\n\nMost improved:\n"+imp.map(function(x){return"- "+x.h.name+" ("+dl(x)+")"}).join("\n"):"")+(drop.length?"\n\nSlipped:\n"+drop.map(function(x){return"- "+x.h.name+" ("+dl(x)+")"}).join("\n"):"")+prompts.map(function(q){return"\n\n"+q[1]+"\n"+(R[q[0]]||"(not written)")}).join("");
  var hrow=function(x){return'<div class="gl"><i class="gdot" style="background:'+esc(x.h.color)+'"></i><span class="gln">'+esc(x.h.name)+"</span><small>"+pt(x.pr)+"% to "+pt(x.r)+'%</small><span class="tag" style="'+(x.r<x.pr?"color:#e0527a;border-color:#e0527a":"")+'">'+dl(x)+"</span></div>"};
  return hd+xkpi([[aP(rt),"completion"+(pr==null?"":" · "+(rt>=pr?"+":"")+(pt(rt)-pt(pr))+" pts vs last month")],[cur[0],"check-ins done"],[perf,"perfect days"]].concat(plug("tasks")?[[tdn,"tasks finished"]]:[]))+
   '<div class="card"><h2>The month in short</h2>'+L.map(function(x){return'<p class="sub" style="margin:0 0 8px">'+esc(x)+"</p>"}).join("")+"</div>"+
   (wk.length?'<div class="card"><h2>Week by week</h2>'+bars(wk.map(function(x){return x.r}),wk.map(function(x){return fd(x.s)}))+"</div>":"")+
   (imp.length?'<div class="card tcard"><h2>Most improved</h2>'+imp.map(hrow).join("")+"</div>":"")+(drop.length?'<div class="card tcard"><h2>Slipped a little</h2>'+drop.map(hrow).join("")+"</div>":"")+
   '<div class="card"><h2>Your retrospective</h2><p class="sub" style="margin:0 0 4px">Saved on this device as you type. Leave any of it blank.</p>'+prompts.map(function(q){return'<label for="rt-'+q[0]+'">'+q[1]+'</label><textarea id="rt-'+q[0]+'" data-rt="'+q[0]+'" maxlength="1500" style="min-height:84px" placeholder="'+q[2]+'">'+esc(R[q[0]]||"")+"</textarea>"}).join("")+"</div>"}
/* arrow keys on the Insights tabs */
$("#main").addEventListener("keydown",function(e){var t=e.target.closest&&e.target.closest(".dtabs button[data-itab]");if(!t||["ArrowRight","ArrowLeft","Home","End"].indexOf(e.key)<0)return;e.preventDefault();
  var G=IG.filter(function(g){return igVis(g).length}),i=G.indexOf(igOf(itab)),n=e.key==="Home"?0:e.key==="End"?G.length-1:(i+(e.key==="ArrowRight"?1:-1)+G.length)%G.length;
  itab=igGo(G[n]);try{localStorage.setItem("streaks-itab",itab)}catch(x){}render();var f=document.querySelector(".dtabs .on");if(f)f.focus({preventScroll:true})});
/* wire up the tabs */
var _vIns=window.vInsights;
function vITasks(){const hd=head("Task insights","How much you finish and what is coming due.","");if(!plug("tasks"))return hd+`<div class="card empty">Tasks are switched off in Settings, so there is nothing to chart.</div>`;return hd+tAnalytics()}
function vINb(){if(!(wOn("journal")||wOn("notes")||wOn("docs")))return head("Notebook insights","Journal, notes and docs.","")+`<div class="card empty">Journal, notes and docs are all switched off in Settings.</div>`;return head("Notebook insights","Writing streaks, moods and the breakdown by type.","")+wStats()}
var II={over:"chart",cons:"bolt",corr:"trend",streaks:"flame",trends:"trend",breakdown:"pie",timeline:"gantt",week:"calw",month:"calm",year:"caly",tasks:"board",nb:"pen"};
var IG=[["over","Overview","chart",["over"]],["pat","Patterns","trend",["cons","corr","trends","breakdown"]],["stk","Streaks","flame",["streaks","timeline"]],["rep","Reports","calw",["week","month","year"]],["tasks","Tasks","board",["tasks"]],["nb","Notebook","pen",["nb"]]],igs={};
function igVis(g){return g[3].filter(function(k){return IT.some(function(t){return t[0]===k})})}
function igOf(k){return IG.filter(function(g){return g[3].indexOf(k)>=0})[0]}
function igGo(g){var v=igVis(g);return igs[g[0]]&&v.indexOf(igs[g[0]])>=0?igs[g[0]]:v[0]}
function itabs(){var cg=igOf(itab)||IG[0],G=IG.filter(function(g){return igVis(g).length});igs[cg[0]]=itab;
  var bar=NB(sv(cg[2],18,2)+"<span>"+cg[1]+"</span>",'<div class="dtabs" role="tablist" aria-label="Insights sections">'+G.map(function(g){var on=g===cg;return'<button role="tab" data-itab="'+igGo(g)+'" aria-selected="'+on+'" class="'+(on?"on":"")+'" tabindex="'+(on?0:-1)+'">'+sv(g[2],18,2)+"<span>"+g[1]+"</span></button>"}).join("")+"</div>"),
   vs=igVis(cg),sub=vs.length>1?'<div class="row wrap" style="gap:8px;margin:0 0 18px" role="group" aria-label="'+cg[1]+' views">'+vs.map(function(k){return'<button type="button" class="btn sm '+(k===itab?"":"ghost")+'" data-itab="'+k+'" aria-pressed="'+(k===itab)+'">'+IT.filter(function(t){return t[0]===k})[0][1]+"</button>"}).join("")+"</div>":"";
  return bar+sub}
window.vInsights=function(){return itabs()+(INAN.indexOf(itab)>=0?(hOn()?vInsAn(itab):_vIns()):itab==="tasks"?vITasks():itab==="nb"?vINb():itab==="cons"?vCons():itab==="corr"?vCorr():itab==="week"?vWeek():itab==="month"?vMonth():_vIns())};
(function(){var tm=0;addEventListener("resize",function(){clearTimeout(tm);tm=setTimeout(function(){if(view==="insights"&&itab==="over")render()},200)})})();
$("#main").addEventListener("click",function(e){var g=function(a){return e.target.closest(a)},b;
  if(b=g("[data-itab]")){itab=b.dataset.itab;try{localStorage.setItem("streaks-itab",itab)}catch(x){}render();$("#main").scrollTop=0;var t=document.querySelector(".dtabs .on");if(t)t.focus({preventScroll:true});return}
  if(b=g("[data-an]")){var p=b.dataset.an.split("|"),n=+p[1];if(p[0]==="w")wOff=n===0?0:Math.min(0,wOff+n);else mOff=n===0?0:Math.min(0,mOff+n);return render()}
  if(b=g("[data-acopy]"))copyTxt(b.dataset.acopy==="w"?anTW:anTM,b)});
$("#main").addEventListener("change",function(e){var t=e.target;
  if(t.id==="icp"){icp=+t.value;render()}
  else if(t.dataset&&t.dataset.rt){var k=mWin(mOff).key;S.retro[k]=S.retro[k]||{};S.retro[k][t.dataset.rt]=t.value.slice(0,1500);S.retro[k].upd=dk(new Date());save()}});


/* ---- CSV import and export, split into sections ---- */
var CSVS=[
 {id:"habits",label:"Habits",file:"habits.csv",desc:"Names, schedules, targets, colours and categories. No history."},
 {id:"checkins",label:"Check-ins",file:"checkins.csv",desc:"Daily history: one row per habit per day."},
 {id:"tasks",label:"Tasks",file:"tasks.csv",desc:"Titles, status, due dates, priority and subtasks."},
 {id:"journal",label:"Journals",file:"journal.csv",desc:"Entry text, mood and category. Photos and stickers are not included."},
 {id:"prefs",label:"Preferences",file:"preferences.csv",desc:"Theme, layout, fonts and the ADHD-friendly settings."},
 {id:"meta",label:"Metadata",file:"metadata.csv",desc:"Your name, categories and a summary of what the export holds."}],
 CSVH={habits:["id","name","category","difficulty","type","target","unit","schedule","days","every_n","start_date","color","icon","archived","created"],
  checkins:["date","habit_id","habit","status","value","time","note"],tasks:["id","title","notes","status","due_date","priority","completed_date","subtasks","parked","inbox"],
  journal:["id","date","time","mood","category","entry","why"],prefs:["key","value","allowed_values"],meta:["key","value"]},
 CSVT={name:1,unit:1,category:1,habit:1,note:1,title:1,notes:1,subtasks:1,entry:1,why:1,value:1},
 CSVO={habits:0,checkins:1,tasks:2,journal:3,prefs:4,meta:5},
 DN3=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
function cE(v,txt){v=v==null?"":String(v);if(txt&&/^[=+\-@\t\r]/.test(v))v="'"+v;return/[",\r\n]/.test(v)||/^\s|\s$/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
function toCSV(id,rows){var H=CSVH[id];return[H.join(",")].concat(rows.map(function(r){return H.map(function(h,i){return cE(r[i],CSVT[h])}).join(",")})).join("\r\n")+"\r\n"}
function parseCSV(t){
  t=t.replace(/^\uFEFF/,"");var first=t.split(/\r?\n/)[0]||"",d=[",",";","\t"].map(function(c){return[c,first.split(c).length]}).sort(function(a,b){return b[1]-a[1]})[0][0],
   rows=[],row=[],cur="",q=false;
  for(var i=0;i<t.length;i++){var c=t[i];
    if(q){if(c==='"'){if(t[i+1]==='"'){cur+='"';i++}else q=false}else cur+=c}
    else if(c==='"'&&cur==="")q=true;
    else if(c===d){row.push(cur);cur=""}
    else if(c==="\n"||c==="\r"){if(c==="\r"&&t[i+1]==="\n")i++;row.push(cur);cur="";rows.push(row);row=[]}
    else cur+=c}
  if(cur!==""||row.length){row.push(cur);rows.push(row)}
  rows=rows.filter(function(r){return r.some(function(x){return x.trim()!==""})});
  if(!rows.length)return{head:[],rows:[]};
  var head=rows[0].map(function(h){return h.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")});
  return{head:head,rows:rows.slice(1).map(function(r){var o={};head.forEach(function(h,i){var v=(r[i]==null?"":r[i]).trim();o[h]=/^'[=+\-@]/.test(v)?v.slice(1):v});return o})}}
/* zip: store-only writer, reader for stored and deflated entries */
var CT=(function(){var t=[],c;for(var n=0;n<256;n++){c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(b){var c=-1;for(var i=0;i<b.length;i++)c=CT[(c^b[i])&255]^(c>>>8);return(c^-1)>>>0}
function mkZip(files){var enc=new TextEncoder(),parts=[],cen=[],off=0,n=new Date(),tm=(n.getHours()<<11)|(n.getMinutes()<<5)|(n.getSeconds()>>1),dt=((n.getFullYear()-1980)<<9)|((n.getMonth()+1)<<5)|n.getDate();
  files.forEach(function(f){var nm=enc.encode(f.name),data=f.bytes||enc.encode(f.text),crc=crc32(data),sz=data.length,
    lh=new DataView(new ArrayBuffer(30)),ch=new DataView(new ArrayBuffer(46));
    lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);lh.setUint16(10,tm,true);lh.setUint16(12,dt,true);lh.setUint32(14,crc,true);lh.setUint32(18,sz,true);lh.setUint32(22,sz,true);lh.setUint16(26,nm.length,true);
    parts.push(new Uint8Array(lh.buffer),nm,data);
    ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);ch.setUint16(8,0x0800,true);ch.setUint16(12,tm,true);ch.setUint16(14,dt,true);ch.setUint32(16,crc,true);ch.setUint32(20,sz,true);ch.setUint32(24,sz,true);ch.setUint16(28,nm.length,true);ch.setUint32(42,off,true);
    cen.push(new Uint8Array(ch.buffer),nm);off+=30+nm.length+sz});
  var cl=cen.reduce(function(a,b){return a+b.length},0),e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cl,true);e.setUint32(16,off,true);
  return new Blob(parts.concat(cen,[new Uint8Array(e.buffer)]),{type:"application/zip"})}
async function readZip(file,all){var buf=await file.arrayBuffer(),v=new DataView(buf),u=new Uint8Array(buf),out=[],e=-1;
  for(var i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-66000);i--)if(v.getUint32(i,true)===0x06054b50){e=i;break}
  if(e<0)throw new Error("That does not look like a zip file.");
  var n=v.getUint16(e+10,true),p=v.getUint32(e+16,true),dec=new TextDecoder();
  for(var k=0;k<n;k++){if(v.getUint32(p,true)!==0x02014b50)break;
    var meth=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),el=v.getUint16(p+30,true),cm=v.getUint16(p+32,true),lo=v.getUint32(p+42,true),
     name=dec.decode(u.subarray(p+46,p+46+nl));p+=46+nl+el+cm;
    if((!all&&!/\.csv$/i.test(name))||/(^|\/)(__MACOSX|\.)/.test(name)||/\/$/.test(name))continue;
    var ds=lo+30+v.getUint16(lo+26,true)+v.getUint16(lo+28,true),raw=u.subarray(ds,ds+cs),bytes;
    if(meth===0)bytes=raw;else if(meth===8){if(typeof DecompressionStream==="undefined")throw new Error("This browser can’t open compressed zip files. Unzip them and choose the CSV files instead.");
      bytes=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())}else throw new Error("Unsupported zip compression.");
    out.push(all?{name:name,bytes:bytes}:{name:name.split("/").pop(),text:dec.decode(bytes)})}
  return out}
function dl(blob,name){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
/* preferences, shared by export and import */
var bo=function(v){v=String(v).toLowerCase();return/^(1|true|yes|on|y)$/.test(v)?true:/^(0|false|no|off|n)$/.test(v)?false:null},
 yn=function(b){return b?"yes":"no"},
 tmv=function(v){v=String(v).toLowerCase();if(v==="off")return"";var m=/^(\d{1,2}):(\d{2})$/.exec(v);return m&&+m[1]<24&&+m[2]<60?String(m[1]).padStart(2,"0")+":"+m[2]:undefined},
 oneOf=function(L){return function(v){v=String(v).toLowerCase();return L.indexOf(v)>=0?v:undefined}},
 numR=function(a,b,s){return function(v){var n=+v;return v!==""&&n>=a&&n<=b?Math.round(n/s)*s:undefined}};
function PREFS(){
  var sk=SKINS.map(function(k){return k.id}),fk=Object.keys(FONTS),ui=function(k,key,al,ok,get){return{k:k,a:al,get:get||function(){return String(UI[key])},ok:ok,set:function(v){UI[key]=v}}},
   skin=function(k,key){return ui(k,key,"match|"+sk.join("|"),function(v){v=String(v).toLowerCase();return v==="match"?"":sk.indexOf(v)>=0?v:undefined},function(){return UI[key]||"match"})},
   font=function(k,key){return ui(k,key,"default|"+fk.join("|"),function(v){v=String(v).toLowerCase();return v==="default"?"":fk.indexOf(v)>=0?v:undefined},function(){return UI[key]||"default"})},
   grad=function(k,key){return{k:k,a:"off, or 2-3 hex colors like #ff7e5f,#feb47b",get:function(){var g=UI[key];return g.on?g.c.slice(0,g.n).join(","):"off"},ok:function(v){v=String(v).toLowerCase().replace(/\s/g,"");if(v==="off")return"off";var p=v.split(",");return p.length>=2&&p.length<=3&&p.every(function(h){return/^#[0-9a-f]{6}$/.test(h)})?p:undefined},set:function(v){var g=UI[key];if(v==="off")g.on=false;else{g.c=v.concat(g.c.slice(v.length));g.n=v.length;g.on=true}}}},
   items=function(k,key){return ui(k,key,"single|rainbow|alt",function(v){v=String(v).toLowerCase();return v==="single"?"":v==="rainbow"||v==="alt"?v:undefined},function(){return UI[key]||"single"})};
  return[
   {k:"theme",a:THEMES.map(function(t){return t.id}).join("|"),get:function(){return document.documentElement.dataset.theme||"light"},ok:function(v){v=String(v).toLowerCase();return THEMES.some(function(t){return t.id===v})?v:undefined},set:function(v){UI.custom=false;setTheme(v,true)}},
   {k:"disabled_plugins",a:"none, or ids separated by | ("+PLUG.map(function(p){return p[0]}).join(", ")+")",get:function(){return UI.off.length?UI.off.join("|"):"none"},ok:function(v){v=String(v).toLowerCase().trim();if(v==="none")return[];var p=v.split("|").map(function(x){return x.trim()});return p.every(function(x){return PLUG.some(function(q){return q[0]===x})})?p:undefined},set:function(v){UI.off=v}},
   ui("dashboard_detail","dd","minimal|comfortable|detailed",function(v){return{minimal:"min",comfortable:"std",detailed:"full"}[String(v).toLowerCase()]},function(){return{min:"minimal",std:"comfortable",full:"detailed"}[UI.dd]}),ui("density","den","comfortable|compact",oneOf(["comfortable","compact"])),ui("sidebar","nav","full|icons",oneOf(["full","icons"])),
   items("navbar_item_colors","nbi"),items("sidebar_item_colors","sbi"),grad("navbar_gradient","nbg"),grad("sidebar_gradient","sbg"),skin("navbar_theme","nbt"),skin("sidebar_theme","sbt"),
   ui("dashboard_badge","badge","yes|no",function(v){return bo(v)===null?undefined:bo(v)},function(){return yn(UI.badge)}),
   ui("sidebar_date_time","sdt","yes|no",function(v){return bo(v)===null?undefined:bo(v)},function(){return yn(UI.sdt)}),
   ui("gui_scale","scale","75 to 150, steps of 5",numR(75,150,5)),
   ui("background_color","bg","#rrggbb or blank",function(v){return/^#[0-9a-f]{6}$/i.test(v)?v:undefined},function(){return UI.bg||""}),
   ui("image_dim","dim","0 to 100",numR(0,100,5)),ui("image_blur","blur","0 to 40",numR(0,40,1)),ui("glass_effect","glass","0 to 100",numR(0,100,5)),
   ui("habits_layout","hl","detailed|compact",oneOf(["detailed","compact"])),font("heading_font","fh"),font("subheading_font","fs"),font("text_font","fb"),font("planner_font","fp"),font("writing_font","fe"),ui("text_size","tsz","85 to 130, steps of 5",numR(85,130,5)),ui("heading_size","hsz","80 to 150, steps of 5",numR(80,150,5)),ui("line_height","lh","120 to 220, steps of 5 (155 = 1.55)",numR(120,220,5)),ui("letter_spacing","ls","-20 to 100, steps of 5 (thousandths of an em)",numR(-20,100,5)),ui("text_weight","fw","300|400|500|600",function(v){v=+v;return[300,400,500,600].indexOf(v)>=0?v:undefined}),ui("heading_weight","hw","400|500|600|700|800",function(v){v=+v;return[400,500,600,700,800].indexOf(v)>=0?v:undefined}),ui("planner_texture","pnt","off|ruled|grid|dot",oneOf(["off","ruled","grid","dot"])),ui("planner_margin_line","pnm","yes|no",function(v){return bo(v)===null?undefined:bo(v)},function(){return yn(UI.pnm)}),ui("planner_paper_grain","png","yes|no",function(v){return bo(v)===null?undefined:bo(v)},function(){return yn(UI.png)}),ui("planner_line_strength","pni","10 to 100, steps of 10",numR(10,100,10)),ui("planner_paper_tint","pnp","0 to 40, steps of 2",numR(0,40,2)),
   {k:"tasks_view",a:"board|week|history",get:function(){return tview()},ok:oneOf(["board","week","history"]),set:function(v){S.tview=v}},
   {k:"task_sort",a:"manual|pri|due",get:function(){return S.tsort||"manual"},ok:oneOf(["manual","pri","due"]),set:function(v){S.tsort=v}},
   {k:"adhd_mode",a:"yes|no",get:function(){return yn(S.adhd)},ok:function(v){return bo(v)===null?undefined:bo(v)},set:function(v){S.adhd=v}},
   {k:"calm_view",a:"yes|no",get:function(){return yn(S.calm)},ok:function(v){return bo(v)===null?undefined:bo(v)},set:function(v){S.calm=v}},
   {k:"capture_button",a:"yes|no",get:function(){return yn(S.cap!==false)},ok:function(v){return bo(v)===null?undefined:bo(v)},set:function(v){S.cap=v}},
   {k:"gentle_reminders",a:"yes|no",get:function(){return yn(S.nudge.on)},ok:function(v){return bo(v)===null?undefined:bo(v)},set:function(v){S.nudge.on=v}}
  ].concat(["morning","afternoon","evening"].map(function(n,i){return{k:"reminder_"+n,a:"HH:MM or off",get:function(){return S.nudge.t[i]||"off"},ok:tmv,set:function(v){S.nudge.t[i]=v;S.nudge.last={}}}}))}
/* what each section exports */
function csvRows(id){
  if(id==="habits")return S.habits.map(function(h){var s=h.sched||{t:"daily"};return[h.id,h.name,h.cat||"",h.diff,h.type,h.target,h.unit||"",s.t,s.t==="days"?(s.days||[]).map(function(i){return DN3[i]}).join("|"):"",s.t==="every"?s.n:"",s.start||h.since||"",h.color,/^i:/.test(h.icon||"")?h.icon:"",h.archived?"yes":"",h.created||""]});
  if(id==="checkins"){var o=[];Object.keys(S.logs).sort().forEach(function(k){Object.keys(S.logs[k]).forEach(function(i){var h=S.habits.find(function(x){return x.id===i});if(!h)return;var e=E(k,i);if(!e)return;o.push([k,h.id,h.name,e.st||"",e.v==null?"":e.v,e.tm||"",e.note||""])})});return o}
  if(id==="tasks")return S.tasks.map(function(t){return[t.id,t.title,t.note||"",t.col,t.due||"",t.pri||"",t.col==="done"?(t.dt||""):"",(t.subs||[]).map(function(s){return(s.d?"[x] ":"[ ] ")+s.t}).join("\n"),t.park?"yes":"",t.inbox?"yes":""]});
  if(id==="journal")return Object.keys(S.journal).map(function(k){return Object.assign({id:k},S.journal[k])}).sort(function(a,b){return(a.date||"").localeCompare(b.date||"")||(a.ts||0)-(b.ts||0)}).map(function(j){return[j.id,j.date||"",j.tm||"",j.mood||"",j.cat||"",j.text||"",j.why||""]});
  if(id==="prefs")return PREFS().map(function(p){return[p.k,p.get(),p.a]});
  var ci=Object.keys(S.logs).sort(),n=0;ci.forEach(function(k){n+=Object.keys(S.logs[k]).length});
  return[["app","mellodii"],["export_format","1"],["exported_at",new Date().toISOString()],["timezone",(Intl.DateTimeFormat().resolvedOptions()||{}).timeZone||""],["profile_name",(S.profile&&S.profile.name)||""],["categories",(S.cats||[]).join("|")],
   ["habits",S.habits.length],["active_habits",S.habits.filter(function(h){return!h.archived}).length],["checkins",n],["first_checkin",ci[0]||""],["last_checkin",ci[ci.length-1]||""],["tasks",S.tasks.length],["journal_entries",Object.keys(S.journal).length],["goals",S.goals.length],["countdowns",(S.cds||[]).length]]}
/* examples with sample rows */
function csvExample(id){var d=function(n){return dk(addD(new Date(),n))},R={
  habits:[["","Drink water","Health","easy","num",8,"glasses","daily","","",d(-30),"#2a9fd6","i:drop","",""],["","Read","Learning","moderate","dur",20,"","weekdays","","",d(-30),"#9b5de5","i:book","",""],["","Workout","Health","challenging","check",1,"","days","Mon|Wed|Fri","",d(-30),"#e0527a","i:dumbbell","",""],["","Water the plants","Personal","easy","yn",1,"","every","","3",d(-30),"#2fa37a","i:leaf","",""]],
  checkins:[[d(-2),"","Drink water","done",8,"08:30",""],[d(-2),"","Read","done",25,"21:10","Finished chapter 4"],[d(-1),"","Workout","skip","","","Rest day, sore legs"],[d(-1),"","Drink water","part",5,"",""],[d(-1),"","Read","no","","",""]],
  tasks:[["","Book dentist appointment","Ask about Saturday slots","todo",d(3),"high","","[ ] Find the number\n[ ] Call before noon","",""],["","Plan weekend trip","","doing",d(7),"med","","[x] Pick a date\n[ ] Book a room","",""],["","Send invoice","","done",d(-2),"low",d(-1),"","",""],["","Look into new keyboard","","todo","","","","","yes",""]],
  journal:[["",d(-2),"21:40",4,"Personal","Good day. Got the workout in and finished the report early.","Felt focused"],["",d(-1),"20:15",2,"Health","Slept badly and it showed. Skipped the gym and that was okay.","Low energy"],["",d(0),"08:05","","Productivity","Plan: three small things, no more.",""]],
  prefs:[["theme","dark","light|dark|..."],["density","compact","comfortable|compact"],["dashboard_detail","comfortable","minimal|comfortable|detailed"],["disabled_plugins","journal|timer","none, or ids separated by |"],["sidebar","full","full|icons"],["navbar_gradient","#ff7e5f,#feb47b","off, or 2-3 #rrggbb colors"],["sidebar_gradient","off","off, or 2-3 #rrggbb colors"],["gui_scale","100","75 to 150, steps of 5"],["habits_layout","detailed","detailed|compact"],["tasks_view","board","board|list"],["calm_view","yes","yes|no"],["capture_button","yes","yes|no"],["gentle_reminders","yes","yes|no"],["reminder_morning","09:00","HH:MM or off"],["reminder_afternoon","15:00","HH:MM or off"],["reminder_evening","off","HH:MM or off"]],
  meta:[["app","mellodii"],["profile_name","Alex"],["categories","Health|Learning|Creative|Productivity|Personal"]]};
  return toCSV(id,R[id])}
/* importers: every one works on X, which is a copy during the preview and the real data when applying */
var DNL=["sun","mon","tue","wed","thu","fri","sat"];
function g(r){for(var i=1;i<arguments.length;i++){var v=r[arguments[i]];if(v!=null&&v!=="")return v}return""}
function nd(s){var m=/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/.exec(String(s||""));if(!m)return"";var y=+m[1],mo=+m[2],d=+m[3],x=new Date(y,mo-1,d);return x.getFullYear()===y&&x.getMonth()===mo-1&&x.getDate()===d?m[1]+"-"+String(mo).padStart(2,"0")+"-"+String(d).padStart(2,"0"):""}
function nt(s){var m=/^(\d{1,2}):(\d{2})/.exec(String(s||""));return m&&+m[1]<24&&+m[2]<60?String(m[1]).padStart(2,"0")+":"+m[2]:""}
function addCat(X,c){if(c&&c!==UNC&&X.cats.indexOf(c)<0)X.cats.push(c)}
function errAt(rep,i,m){rep.skip++;if(rep.err.length<50)rep.err.push("Row "+(i+2)+": "+m)}
function findH(X,id,nm){return(id&&X.habits.find(function(h){return h.id===id}))||(nm&&X.habits.find(function(h){return h.name.toLowerCase()===nm.toLowerCase()}))||null}
function impHabits(X,rows,mode,rep){var seen=[];
  rows.forEach(function(r,i){var nm=g(r,"name","habit","title").slice(0,40);if(!nm)return errAt(rep,i,"no name");
    var id=g(r,"id"),h=findH(X,id,nm),isNew=!h;
    if(isNew)h={id:id&&!X.habits.some(function(x){return x.id===id})?id:uid(),name:nm,icon:"i:star",color:PAL[X.habits.length%PAL.length],cat:"Personal",diff:"moderate",type:"check",target:1,unit:"",sched:{t:"daily",days:[1,2,3,4,5],n:2,start:TODAY},since:TODAY,created:TODAY,mod:TODAY};
    h.name=nm;var c=g(r,"category","cat").slice(0,24);if(c){h.cat=c;addCat(X,c)}
    var df=g(r,"difficulty").toLowerCase();if(DIFF.indexOf(df)>=0)h.diff=df;
    var ty=g(r,"type").toLowerCase(),tt=/^check/.test(ty)?"check":/^num/.test(ty)?"num":/^dur|^min/.test(ty)?"dur":/^(yn|yes)/.test(ty)?"yn":/^avoid/.test(ty)?"avoid":"";if(tt)h.type=tt;
    var tg=+g(r,"target");if(tg>0)h.target=tg;if(r.unit!=null&&r.unit!=="")h.unit=r.unit.slice(0,12);
    var sc=g(r,"schedule").toLowerCase(),st=/every day|^daily/.test(sc)?"daily":/weekday/.test(sc)?"weekdays":/weekend/.test(sc)?"weekends":/^days|selected/.test(sc)?"days":/^every/.test(sc)?"every":"";
    h.sched=h.sched||{t:"daily",days:[1,2,3,4,5],n:2,start:TODAY};if(st)h.sched.t=st;
    var dy=[];g(r,"days").split(/[|;,\s]+/).forEach(function(x){x=x.toLowerCase();var k=/^[0-6]$/.test(x)?+x:DNL.indexOf(x.slice(0,3));if(k>=0&&dy.indexOf(k)<0)dy.push(k)});if(dy.length)h.sched.days=dy;
    if(h.sched.t==="days"&&!(h.sched.days||[]).length)h.sched.days=[1,2,3,4,5];
    var en=Math.floor(+g(r,"every_n","every"));if(en>=2&&en<=60)h.sched.n=en;
    var sd=nd(g(r,"start_date","start"));if(sd){h.sched.start=sd;if(isNew)h.since=sd}
    var co=g(r,"color","colour");if(/^#[0-9a-f]{6}$/i.test(co))h.color=co;
    var ic=g(r,"icon");if(ic){var ik=ic.replace(/^i:/,"");if(P[ik])h.icon="i:"+ik}
    var ar=bo(g(r,"archived"));if(ar!==null)h.archived=ar;var cr=nd(g(r,"created"));if(cr&&isNew)h.created=cr;
    h.mod=TODAY;if(isNew){X.habits.push(h);rep.add++}else rep.upd++;seen.push(h.id)});
  if(mode==="replace"&&seen.length){var gone=X.habits.filter(function(h){return seen.indexOf(h.id)<0});
    gone.forEach(function(h){if(X===S)unlinkAll("h",h.id);for(var k in X.logs){delete X.logs[k][h.id];if(!Object.keys(X.logs[k]).length)delete X.logs[k]}});
    X.habits=X.habits.filter(function(h){return seen.indexOf(h.id)>=0});if(gone.length)rep.note=gone.length+" habit"+(gone.length===1?"":"s")+" removed"}}
function impChecks(X,rows,mode,rep){var moved={};
  if(mode==="replace"&&rows.length)X.logs={};
  rows.forEach(function(r,i){var d=nd(g(r,"date","day"));if(!d)return errAt(rep,i,"date should look like 2026-03-14");
    var h=findH(X,g(r,"habit_id","id"),g(r,"habit","habit_name","name"));if(!h)return errAt(rep,i,"no habit called “"+g(r,"habit","habit_name","name")+"”");
    var s=g(r,"status","state").toLowerCase(),st;
    if(!s)st="";else if(/^(done|complete|completed|yes|y|true|1|x)$/.test(s))st="done";else if(/^(skip|skipped|rest)/.test(s))st="skip";else if(/^(no|n|miss|missed|false|0)$/.test(s))st="no";else if(/^part/.test(s))st="part";else return errAt(rep,i,"unknown status “"+s+"”");
    var vs=g(r,"value","amount"),v=vs===""||isNaN(+vs)?null:+vs;
    if(!st)st=(h.type==="num"||h.type==="dur")&&v!=null?(v>=(h.target||1)?"done":"part"):"done";
    var e=cl({st:st,v:v,tm:st==="done"?nt(g(r,"time")):null,note:g(r,"note","notes")}),l=X.logs[d]=X.logs[d]||{},had=!!l[h.id];
    l[h.id]=Object.keys(e).length===1&&e.st==="done"?1:e;if(!h.since||d<h.since){h.since=d;moved[h.id]=1}had?rep.upd++:rep.add++});
  var mv=Object.keys(moved).length;if(mv)rep.note=mv+" habit"+(mv===1?"":"s")+" will start earlier, to match the oldest check-in"}
function impTasks(X,rows,mode,rep){var seen=[];
  rows.forEach(function(r,i){var ti=g(r,"title","task","name").slice(0,120);if(!ti)return errAt(rep,i,"no title");
    var id=g(r,"id"),t=(id&&X.tasks.find(function(x){return x.id===id}))||X.tasks.find(function(x){return x.title.toLowerCase()===ti.toLowerCase()}),isNew=!t;
    if(isNew)t={id:id&&!X.tasks.some(function(x){return x.id===id})?id:uid(),title:ti,note:"",due:"",col:"todo",pri:"",subs:[]};
    t.title=ti;var n=g(r,"notes","note","description");if(n)t.note=n.slice(0,2000);
    var d=nd(g(r,"due_date","due"));if(d)t.due=d;
    var s=g(r,"status","state").toLowerCase();if(s){var c=/^(done|complete|completed|true|yes|x|1)$/.test(s)?"done":/^(doing|in.?progress|started|wip)/.test(s)?"doing":/^(todo|to.?do|open|backlog|new)/.test(s)?"todo":"";if(c){t.col=c;if(c!=="done")t.dt=""}}
    var cd=nd(g(r,"completed_date","done_date"));if(t.col==="done")t.dt=cd||t.dt||"";
    var p=g(r,"priority","pri").toLowerCase();if(p){t.pri=/^(high|h|urgent|1)$/.test(p)?"high":/^(med|medium|m|2)$/.test(p)?"med":/^(low|l|3)$/.test(p)?"low":t.pri||""}
    var sb=g(r,"subtasks","steps");if(sb)t.subs=sb.split(/\r?\n|\s\|\s/).map(function(x){return x.trim()}).filter(Boolean).slice(0,40).map(function(x){var m=/^\[( |x)\]\s*(.*)$/i.exec(x);return{t:(m?m[2]:x).slice(0,80),d:!!m&&m[1].toLowerCase()==="x"}}).filter(function(x){return x.t});
    var pk=bo(g(r,"parked"));if(pk!==null){if(pk&&t.col==="todo")t.park=true;else delete t.park}var ib=bo(g(r,"inbox"));if(ib!==null){if(ib)t.inbox=true;else delete t.inbox}
    if(isNew){X.tasks.push(t);rep.add++}else rep.upd++;seen.push(t.id)});
  if(mode==="replace"&&seen.length){var gone=X.tasks.filter(function(t){return seen.indexOf(t.id)<0});gone.forEach(function(t){if(X===S)unlinkAll("t",t.id)});
    X.tasks=X.tasks.filter(function(t){return seen.indexOf(t.id)>=0});if(gone.length)rep.note=gone.length+" task"+(gone.length===1?"":"s")+" removed"}}
function impJournal(X,rows,mode,rep){
  if(mode==="replace"&&rows.length)X.journal={};
  rows.forEach(function(r,i){var d=nd(g(r,"date","day"));if(!d)return errAt(rep,i,"date should look like 2026-03-14");
    var tx=g(r,"entry","text","body"),wy=g(r,"why","note"),mm=Math.round(+g(r,"mood")),has=tx||wy||(mm>=1&&mm<=5);if(!has)return errAt(rep,i,"empty entry");
    var tm=nt(g(r,"time")),id=g(r,"id"),j=id&&X.journal[id]?X.journal[id]:null;
    if(!j){var k=Object.keys(X.journal).find(function(q){var e=X.journal[q];return e.date===d&&(e.tm||"")===tm&&(e.text||"").slice(0,40)===tx.slice(0,40)});if(k){j=X.journal[k];id=k}}
    var isNew=!j;if(isNew){id=id&&!X.journal[id]?id:uid();j={mood:0,text:"",st:[],date:d,ts:new Date(d+"T"+(tm||"00:00")).getTime(),tm:tm}}
    j.date=d;if(tm){j.tm=tm;j.ts=new Date(d+"T"+tm).getTime()}if(tx)j.text=tx.slice(0,20000);if(wy)j.why=wy.slice(0,140);if(mm>=1&&mm<=5)j.mood=mm;
    var c=g(r,"category","cat").slice(0,24);if(c){j.cat=c;addCat(X,c)}
    X.journal[id]=j;isNew?rep.add++:rep.upd++})}
function impPrefs(X,rows,mode,rep,apply){var defs=PREFS(),by={},hit=false,theme=null;defs.forEach(function(p){by[p.k]=p});
  rows.forEach(function(r,i){var k=g(r,"key","setting").toLowerCase(),v=g(r,"value");if(!k)return;var p=by[k];if(!p)return errAt(rep,i,"unknown setting “"+k+"”");if(v==="")return;
    var x=p.ok(v);if(x===undefined)return errAt(rep,i,"“"+v+"” isn’t valid for "+k);
    if(apply){if(k==="theme")theme=x;else p.set(x);hit=true}rep.upd++});
  if(apply&&hit){saveUI();if(theme)setTheme(theme,true);else applyUI();save();adApply();if(typeof drawThemes==="function")drawThemes()}}
function impMeta(X,rows,mode,rep){rows.forEach(function(r){var k=g(r,"key").toLowerCase(),v=g(r,"value");
  if(k==="profile_name"&&v){X.profile.name=v.slice(0,30);rep.upd++}
  else if(k==="categories"&&v){var n=X.cats.length;v.split("|").forEach(function(c){addCat(X,c.trim().slice(0,24))});if(X.cats.length>n)rep.add+=X.cats.length-n}})}
var IMP={habits:impHabits,checkins:impChecks,tasks:impTasks,journal:impJournal,prefs:impPrefs,meta:impMeta},csvF=[];
function csvClone(){var c=function(o){return JSON.parse(JSON.stringify(o))};return{habits:c(S.habits),logs:c(S.logs),tasks:c(S.tasks),journal:c(S.journal),cats:c(S.cats||[]),profile:c(S.profile||{})}}
function csvDetect(name,p){var h=function(x){return p.head.indexOf(x)>=0},n=name.toLowerCase();
  if((h("habit")||h("habit_id"))&&h("date"))return"checkins";
  if(h("key")&&h("value")){var ks=p.rows.map(function(r){return(r.key||"").toLowerCase()}),pk=PREFS().map(function(x){return x.k});return ks.some(function(k){return pk.indexOf(k)>=0})?"prefs":ks.some(function(k){return/^(profile_name|categories|app|exported_at)$/.test(k)})?"meta":/pref|setting/.test(n)?"prefs":"meta"}
  if(h("title")&&(h("status")||h("due")||h("due_date")||h("priority")||h("subtasks")))return"tasks";
  if(h("date")&&(h("entry")||h("mood")||h("text")))return"journal";
  if(h("name")&&(h("schedule")||h("difficulty")||h("type")||h("target")||h("category")))return"habits";
  return/check.?in|history/.test(n)?"checkins":/habit/.test(n)?"habits":/task|todo/.test(n)?"tasks":/journal|diary/.test(n)?"journal":/pref|setting/.test(n)?"prefs":/meta/.test(n)?"meta":""}
function csvRun(apply){var X=apply?S:csvClone(),reps=csvF.map(function(){return null});
  csvF.map(function(f,i){return i}).filter(function(i){return csvF[i].sec}).sort(function(a,b){return CSVO[csvF[a].sec]-CSVO[csvF[b].sec]}).forEach(function(i){var f=csvF[i],rep={add:0,upd:0,skip:0,err:[],note:""};IMP[f.sec](X,f.rows,f.mode,rep,apply);reps[i]=rep});
  return reps}
function csvPv(){var reps=csvRun(false),opt=function(L,v){return L.map(function(x){return'<option value="'+x[0]+'"'+(x[0]===v?" selected":"")+">"+x[1]+"</option>"}).join("")};
  $("#csvpv").innerHTML=csvF.map(function(f,i){var r=reps[i],multi=f.sec&&f.sec!=="prefs"&&f.sec!=="meta";
    return'<div class="card" style="padding:14px;margin-bottom:12px"><div class="row between wrap" style="gap:6px"><b>'+esc(f.name)+'</b><span class="mini" style="padding:0">'+f.rows.length+" row"+(f.rows.length===1?"":"s")+'</span></div><div class="g2"><div><label for="cs'+i+'">This file holds</label><select id="cs'+i+'" data-cf="'+i+'|sec"><option value="">Choose…</option>'+opt(CSVS.map(function(s){return[s.id,s.label]}),f.sec)+"</select></div>"+
     (multi?'<div><label for="cm'+i+'">What to do</label><select id="cm'+i+'" data-cf="'+i+'|mode">'+opt([["merge","Add and update"],["replace","Replace what’s there"]],f.mode)+"</select></div>":"<div></div>")+"</div>"+
     (r?'<p class="mini" style="padding:8px 0 0"><b>'+r.add+"</b> new · <b>"+r.upd+"</b> updated · <b>"+r.skip+"</b> skipped"+(r.note?" · "+esc(r.note):"")+"</p>"+(r.err.length?'<ul class="mini" style="margin:6px 0 0;padding-left:18px;color:#e0527a">'+r.err.slice(0,4).map(function(m){return"<li>"+esc(m)+"</li>"}).join("")+(r.err.length>4?"<li>and "+(r.err.length-4)+" more</li>":"")+"</ul>":""):'<p class="mini" style="padding:8px 0 0;color:#e0527a">I couldn’t tell what this file is. Choose it above, or skip it.</p>')+"</div>"}).join("");
  $("#csvok").disabled=!reps.some(function(r){return r&&(r.add||r.upd)})}
async function csvLoad(files){var out=[];try{
  for(var i=0;i<files.length;i++){var f=files[i];if(/\.zip$/i.test(f.name))(await readZip(f)).forEach(function(z){out.push(z)});else out.push({name:f.name,text:await f.text()})}}
  catch(e){$("#csvmsg").textContent=e.message||"Those files could not be read.";return}
  csvF=out.map(function(o){var p=parseCSV(o.text);return{name:o.name,head:p.head,rows:p.rows,sec:csvDetect(o.name,p),mode:"merge"}}).filter(function(f){return f.rows.length||f.head.length});
  if(!csvF.length){$("#csvmsg").textContent="No CSV files were found in that selection.";return}
  $("#csvmsg").textContent="";csvPv();$("#csvdlg").showModal()}
function drawCsvX(){var b=$("#csvx");if(!b)return;
  b.innerHTML=CSVS.map(function(s){var n=csvRows(s.id).length;return'<div class="csvr"><label class="csvc"><input type="checkbox" data-cx="'+s.id+'" checked aria-label="Include '+s.label+'"><span><b>'+s.label+'</b> <span class="tag">'+(s.id==="prefs"||s.id==="meta"?"settings":n+(n===1?" row":" rows"))+'</span><span class="mini" style="display:block;padding:2px 0 0">'+s.desc+'</span></span></label><span class="csvb"><button class="btn ghost sm" data-cd="'+s.id+'">CSV</button><button class="btn ghost sm" data-ce="'+s.id+'">Example</button></span></div>'}).join("")}
var csvName=function(s){return"mellodii-"+s+"-"+dk(new Date())};
$("#csvx").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
  if(b.dataset.cd){var s=CSVS.find(function(x){return x.id===b.dataset.cd});dl(new Blob(["\uFEFF"+toCSV(s.id,csvRows(s.id))],{type:"text/csv"}),csvName(s.id)+".csv")}
  else if(b.dataset.ce)dl(new Blob(["\uFEFF"+csvExample(b.dataset.ce)],{type:"text/csv"}),"example-"+CSVS.find(function(x){return x.id===b.dataset.ce}).file)});
$("#csvdl").onclick=function(){var ids=[].map.call(document.querySelectorAll("[data-cx]:checked"),function(c){return c.dataset.cx});
  if(!ids.length){$("#csvmsg").textContent="Tick at least one section to export.";return}$("#csvmsg").textContent="";
  if(ids.length===1)dl(new Blob(["\uFEFF"+toCSV(ids[0],csvRows(ids[0]))],{type:"text/csv"}),csvName(ids[0])+".csv");
  else dl(mkZip(ids.map(function(i){return{name:CSVS.find(function(x){return x.id===i}).file,text:"\uFEFF"+toCSV(i,csvRows(i))}})),csvName("export")+".zip")};
$("#csvex").onclick=function(){dl(mkZip(CSVS.map(function(s){return{name:"example-"+s.file,text:"\uFEFF"+csvExample(s.id)}})),"mellodii-csv-examples.zip")};
$("#csvim").onclick=function(){$("#csvf").click()};
$("#csvf").onchange=function(e){var f=[].slice.call(e.target.files);e.target.value="";if(f.length)csvLoad(f)};
$("#csvpv").addEventListener("change",function(e){var c=e.target.dataset.cf;if(!c)return;var p=c.split("|"),f=csvF[+p[0]];if(p[1]==="sec"){f.sec=e.target.value;f.mode="merge"}else f.mode=e.target.value;csvPv()});
$("#csvcx").onclick=function(){$("#csvdlg").close()};
$("#csvok").onclick=async function(){
  var rp=csvF.filter(function(f){return f.sec&&f.mode==="replace"});
  if(rp.length&&!await uiConfirm("Replace the current "+rp.map(function(f){return CSVS.find(function(s){return s.id===f.sec}).label.toLowerCase()}).join(", ")+" with what is in the file? Anything not in the file will be removed."))return;
  var reps=csvRun(true);save();$("#csvdlg").close();
  $("#csvmsg").textContent="Imported: "+csvF.map(function(f,i){var r=reps[i];return r?f.name+" ("+r.add+" new, "+r.upd+" updated"+(r.skip?", "+r.skip+" skipped":"")+")":""}).filter(Boolean).join("; ")+".";
  syncCats();render();drawCsvX();if(typeof adSyncSet==="function")adSyncSet()};
var _syncUI2=window.syncUI;window.syncUI=function(){var r=_syncUI2.apply(this,arguments);drawCsvX();return r};
$("#udlg").addEventListener("toggle",drawCsvX);

render();

(()=>{const B=document.body,hb=document.getElementById("hb"),set=o=>{B.classList.toggle("navopen",o);hb.setAttribute("aria-expanded",o);hb.setAttribute("aria-label",o?"Close menu":"Open menu")},closeNb=()=>document.querySelectorAll(".nbar.open").forEach(b=>{b.classList.remove("open");const m=b.querySelector(".nbm");if(m)m.setAttribute("aria-expanded","false")});
hb.addEventListener("click",()=>set(!B.classList.contains("navopen")));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&B.classList.contains("navopen")){set(false);hb.focus()}});
document.getElementById("scrim").addEventListener("click",()=>set(false));
document.getElementById("side").addEventListener("click",e=>{if(e.target.closest(".nav,.prof,#sx")){set(false);if(e.target.closest("#sx"))hb.focus()}});
document.addEventListener("click",e=>{const m=e.target.closest&&e.target.closest(".nbm");document.querySelectorAll(".nbar.open").forEach(b=>{if(!m||!b.contains(m)){b.classList.remove("open");const x=b.querySelector(".nbm");if(x)x.setAttribute("aria-expanded","false")}});if(m){const b=m.closest(".nbar"),o=!b.classList.contains("open");b.classList.toggle("open",o);m.setAttribute("aria-expanded",o)}});
addEventListener("keydown",e=>{if(e.key==="Escape"){set(false);closeNb()}});
matchMedia("(min-width:601px)").addEventListener("change",e=>{if(e.matches){set(false);closeNb()}})})();
/* ---- Calendar: one page for month / week / day, countdowns and the weekly schedule ---- */
const CALV=[["month","Month"],["week","Week"],["day","Day"]];
let calV="month",calD=TODAY,calF={h:true,t:true,m:true,c:true};
var calMode="cal";
try{const v2=localStorage.getItem("streaks-calm");if(["cal","cd","sched"].includes(v2))calMode=v2}catch(e){}
try{const v=localStorage.getItem("streaks-calv");if(CALV.some(x=>x[0]===v))calV=v}catch(e){}
const calSet=()=>{try{localStorage.setItem("streaks-calv",calV)}catch(e){}};
const calFmt=(k,o)=>pd(k).toLocaleDateString("en",o);
function cdOn(c,k){const d=c.date;if(k<d)return false;if(!c.rep||c.rep==="none")return k===d;
 const a=pd(d),b=pd(k);if(c.rep==="weekly")return D.days(b,a)%7===0;
 const dd=Math.min(a.getDate(),D.dim(b.getFullYear(),b.getMonth()));
 if(c.rep==="monthly")return b.getDate()===dd;return b.getMonth()===a.getMonth()&&b.getDate()===dd}
function calEv(k){const G=[];
 if(plug("goals"))S.goals.forEach(g=>{if(gst(g)!=="active")return;if(g.due===k)G.push({g});(g.ms||[]).forEach(m=>{if(m.due===k)G.push({g,m})})});
 return{H:AH().map(h=>({h,s:stat(h,k)})).filter(x=>x.s!=="off"),T:plug("tasks")?S.tasks.filter(t=>t.due===k):[],G,C:plug("cd")?S.cds.filter(c=>cdOn(c,k)).sort((a,b)=>(a.time||"").localeCompare(b.time||"")):[]}}
const calHab=(x,d)=>{const h=x.h,s=x.s,e=E(d,h.id)||{},on=s==="done",nt=h.type==="num"||h.type==="dur",
 lab={done:"Done",skip:"Rest day",miss:h.type==="avoid"?"Slipped":"Missed",pend:"To do",fut:"Scheduled"}[s]||"",
 pr=nt&&(e.v||0)>0?`${h.type==="dur"?durTxt(e.v):e.v} / ${h.target||1} ${h.type==="dur"?"min":esc(h.unit||"")} · `:"";
 return `<div class="cal-it${on?" ok":""}"><button type="button" class="cb${on?" on":""}${s==="skip"?" sk":""}${avSlip(h,s,d)?" sx":""}" style="--hc:${h.color};--onhc:${onc(h.color)}" data-calc="${h.id}|${d}" ${s==="fut"?"disabled":""} aria-label="${esc(h.name)}: ${lab}">${on?sv("check",14,3):avSlip(h,s,d)?sv("cross",14,3):""}</button><span class="gic" style="color:${h.color}">${icon(h.icon,16)}</span><span class="cal-ln">${esc(h.name)}</span><small>${pr}${lab}</small></div>`};
const calTask=t=>{const dn=t.col==="done",od=!dn&&t.due<TODAY;
 return `<div class="cal-it${dn?" ok":""}" draggable="true" data-ctk="${t.id}" title="Drag onto another day to reschedule"><input type="checkbox" data-tdone="${t.id}" ${dn?"checked":""} aria-label="Mark ${esc(t.title)} done"><span class="cal-ln"><button type="button" class="cal-lk" data-tedit="${t.id}">${esc(t.title)}</button></span>${priTag(t)}<small style="${od?"color:#e0527a;font-weight:700":""}">${dn?"done":od?"overdue":t.col==="doing"?"in progress":"due"}</small></div>`};
const calCd=(c,k)=>{const K=CDK[c.kind]||CDK.custom,df=D.days(pd(k),pd(TODAY)),lab=df<0?"passed":df===0?"today":df===1?"tomorrow":"in "+df+" days";
 return `<div class="cal-it"><span style="color:${esc(c.color)};display:grid">${sv(K[1],16)}</span><span class="cal-ln"><button type="button" class="cal-lk" data-cdedit="${c.id}">${esc(c.name)}</button><br><small>${K[0]}${c.time?" · "+cdTm(c.time):""}${c.rep&&c.rep!=="none"?" · repeats":""}</small></span><small>${lab}</small></div>`};
const calGoal=x=>{const g=x.g,m=x.m,dn=!!(m&&m.done),od=!dn&&(m?m.due:g.due)<TODAY;
 return `<div class="cal-it${dn?" ok":""}">${m?`<input type="checkbox" data-gms="${g.id}|${m.id}" ${dn?"checked":""} aria-label="Milestone ${esc(m.name)} reached">`:`<span style="color:${g.color};display:grid">${sv("flag",16)}</span>`}<span class="cal-ln">${esc(m?m.name:g.name)}<br><small>${m?"Milestone · "+esc(g.name):"Goal target date"}</small></span>${od?`<small style="color:#e0527a;font-weight:700">overdue</small>`:""}<button type="button" class="btn ghost sm" data-gedit="${g.id}">Open</button></div>`};
function calCell(k,m0){const ev=calEv(k),f=calF,hs=f.h?ev.H:[],
 ch=[...(f.t?ev.T.map(t=>({c:t.col==="done"?"ok":t.due<TODAY?"od":"",x:t.title})):[]),...(f.m?ev.G.map(o=>({c:o.m&&o.m.done?"ok":"",x:o.m?o.m.name:o.g.name,col:o.g.color,g:1})):[]),...(f.c?ev.C.map(c=>({c:"",x:c.name,col:c.color,i:(CDK[c.kind]||CDK.custom)[1]})):[])],
 a=hs.filter(x=>x.s==="done").length,b=hs.filter(x=>x.s!=="skip").length;
 return `<button type="button" class="cal-c${k===TODAY?" td":""}${pd(k).getMonth()!==m0?" out":""}" data-cald="${k}" data-cdrop="${k}" aria-label="${calFmt(k,{weekday:"long",month:"long",day:"numeric"})}: ${[hOn()?hs.length+" habits":"",plug("tasks")?ev.T.length+" tasks due":"",ev.C.length+" countdowns"].filter(Boolean).join(", ")}"><span class="cal-n"><b>${pd(k).getDate()}</b>${b&&k<=TODAY?`<small>${a}/${b}</small>`:""}</span>${hs.length?`<span class="cal-dots">${hs.slice(0,12).map(x=>`<i class="${x.s==="done"?"on":""}" style="--c:${x.h.color}"></i>`).join("")}</span>`:""}<span class="cal-cs">${ch.slice(0,2).map(c=>`<span class="cal-ch ${c.c}" style="--c:${c.col||"var(--acc)"}">${c.g?sv("flag",10,2.5):c.i?sv(c.i,10,2.5):""}<span>${esc(c.x)}</span></span>`).join("")}</span>${ch.length>2?`<small class="cal-more">+${ch.length-2} more</small>`:""}</button>`}
function calMonth(){const d0=pd(calD),y=d0.getFullYear(),mo=d0.getMonth(),first=new Date(y,mo,1),start=addD(first,-first.getDay()),n=Math.ceil((first.getDay()+D.dim(y,mo))/7)*7;
 let c="";for(let i=0;i<n;i++)c+=calCell(dk(addD(start,i)),mo);
 return `<div class="cal-g">${DN.map(x=>`<div class="cal-h">${x}</div>`).join("")}${c}</div>`}
function calWeek(){const s=addD(pd(calD),-pd(calD).getDay()),
 un=plug("tasks")&&calF.t?S.tasks.filter(t=>!t.due&&t.col!=="done"&&!t.park):[],
 tray=un.length?`<div class="card cal-un"><h2>Unscheduled tasks <span class="tag">${un.length}</span></h2><p class="mini" style="padding:0 0 8px">Drag a task onto a day to give it a due date.</p><div class="cal-ut">${un.map(t=>`<span class="cal-uc" draggable="true" data-ctk="${t.id}">${esc(t.title)}</span>`).join("")}</div></div>`:"";
 return tray+`<div class="cal-w">${[0,1,2,3,4,5,6].map(i=>{const k=dk(addD(s,i)),ev=calEv(k),f=calF,
  it=[...(f.h?ev.H.map(x=>calHab(x,k)):[]),...(f.t?ev.T.map(calTask):[]),...(f.m?ev.G.map(calGoal):[]),...(f.c?ev.C.map(c=>calCd(c,k)):[])];
  return `<section class="card cal-col${k===TODAY?" td":""}" data-cdrop="${k}"><button type="button" class="cal-wd" data-cald="${k}"><span>${DN[i]}</span><b>${pd(k).getDate()}</b></button>${it.join("")||`<p class="mini" style="padding:6px 0 0">Nothing scheduled.</p>`}</section>`}).join("")}</div>`}
function calDay(){const k=calD,ev=calEv(k),f=calF,a=ev.H.filter(x=>x.s==="done").length,b=ev.H.filter(x=>x.s!=="skip").length,
 od=k===TODAY&&f.t&&plug("tasks")?S.tasks.filter(t=>t.due&&t.due<TODAY&&t.col!=="done"):[],
 sec=(t,n,body,emp)=>`<div class="card"><h2>${t} <span class="tag">${n}</span></h2>${body||`<p class="mini" style="padding:0">${emp}</p>`}</div>`;
 return (b&&f.h?`<div class="card"><b>${k>TODAY?b+" habit"+(b===1?"":"s")+" scheduled":a+" of "+b+" habits done"}</b>${k>TODAY?"":`<div class="pbar" style="margin-top:10px"><i style="width:${a/b*100}%"></i></div>`}</div>`:"")+
  (od.length?sec("Overdue tasks",od.length,od.map(calTask).join(""),""):"")+
  (f.h&&hOn()?sec("Habits",ev.H.length,ev.H.map(x=>calHab(x,k)).join(""),"No habits scheduled this day."):"")+
  (f.t&&plug("tasks")?sec("Task deadlines",ev.T.length,ev.T.map(calTask).join(""),"No tasks due this day."):"")+
  (f.m&&plug("goals")?sec("Goals &amp; milestones",ev.G.length,ev.G.map(calGoal).join(""),"No milestones or goal dates on this day."):"")+
  (f.c&&plug("cd")?sec("Countdowns",ev.C.length,ev.C.map(c=>calCd(c,k)).join(""),"No countdowns or important dates on this day."):"")}
function calTitle(){const d=pd(calD);if(calV==="month")return calFmt(calD,{month:"long",year:"numeric"});
 if(calV==="day")return calFmt(calD,{weekday:"long",month:"long",day:"numeric",year:"numeric"});
 const s=addD(d,-d.getDay()),e=addD(s,6);return calFmt(dk(s),{month:"short",day:"numeric"})+" – "+calFmt(dk(e),{month:"short",day:"numeric",year:"numeric"})}
function calMove(n){const d=pd(calD);if(!n)return TODAY;if(calV==="day")return dk(addD(d,n));if(calV==="week")return dk(addD(d,7*n));
 const y=d.getFullYear(),m=d.getMonth()+n,last=D.dim(y,m);return dk(new Date(y,m,Math.min(d.getDate(),last)))}
const CALM=[["cal","Calendar"],["sched","Timetable"],["cd","Countdowns"]];
var calFo=false;
function vCal(){if(calMode==="cd"&&!plug("cd"))calMode="cal";
 const CI={cal:"calm",cd:"hourglass",sched:"calw"},cdn=cdItems().filter(c=>!c.past).length,
 cl=k=>(CALM.find(x=>x[0]===k)||[k,k])[1]+(k==="cd"?" ("+cdn+")":""),
 modes=NB(sv(CI[calMode],18,2)+"<span>"+cl(calMode)+"</span>",`<div class="dtabs" role="tablist" aria-label="Calendar sections">${CALM.filter(m=>m[0]!=="cd"||plug("cd")).map(([k])=>`<button type="button" role="tab" data-calm="${k}" aria-selected="${calMode===k}" class="${calMode===k?"on":""}" tabindex="${calMode===k?0:-1}">${sv(CI[k],18,2)}<span>${cl(k)}</span></button>`).join("")}</div>`),
 sub={cal:(function(){var a=["Habit schedules"];if(plug("tasks"))a.push("task deadlines");if(plug("goals"))a.push("goal milestones");a.push("countdowns");return a.slice(0,-1).join(", ")+" and "+a[a.length-1]+" on one timeline. Tap a day to open it."})(),cd:"Count down to anything: your own countdowns, dates worth remembering"+(plug("goals")?", events with reminders, and the deadlines on your goals.":" and events with reminders."),sched:"Set when you are free during the week. Paint the timetable to mark available, tentative and busy times."}[calMode],
 act=`<div style="display:flex;flex-wrap:wrap;gap:8px">${calMode==="cal"&&plug("tasks")?`<button class="btn" data-calt="1">${sv("plus",16,2.5)}New task</button>`:""}${calMode==="sched"?`<button class="btn" data-wkblk="new">${sv("plus",16,2.5)}Add block</button>`:""}${plug("cd")&&calMode!=="sched"?`<button class="btn${calMode==="cal"?" ghost":""}" data-cdnew="${calMode==="cd"?cdNK():"custom"}" data-cddate="${calMode==="cal"?calD:""}">${sv("plus",16,2.5)}New countdown</button>`:""}</div>`,
 hdh=head("Calendar",sub,act,"chd"),
 hd=modes+hdh;
 if(calMode==="cd")return hd+vCd();
 if(calMode==="sched")return hd+vWk();
 const seg=CALV.map(([k,l])=>`<button type="button" class="btn sm${calV===k?"":" ghost"}" data-calv="${k}" aria-pressed="${calV===k}">${l}</button>`).join(""),
 csub=`<div class="cal-sub" role="group" aria-label="Calendar view"><button type="button" class="cal-svt" aria-haspopup="true" aria-expanded="false">${CALV.find(x=>x[0]===calV)[1]}<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="cal-svl">${CALV.map(([k,l])=>`<button type="button" class="${calV===k?"on":""}" data-calv="${k}" aria-pressed="${calV===k}">${l}</button>`).join("")}</div></div>`,
 fl=(hOn()?[["h","Habit schedules","grid"]]:[]).concat(plug("tasks")?[["t","Task deadlines","board"]]:[]).concat(plug("goals")?[["m","Goal milestones","flag"]]:[]).concat(plug("cd")?[["c","Countdowns","hourglass"]]:[]).map(([k,l,i])=>`<button type="button" class="fch${calF[k]?" on":""}" data-calf="${k}" aria-pressed="${calF[k]}">${sv(i,14)} ${l}</button>`).join("");
 return modes+csub+hdh+`<div class="cal-bar"><button type="button" class="btn ghost sm" data-caln="-1" aria-label="Previous">←</button><button type="button" class="btn ghost sm" data-caln="0">Today</button><button type="button" class="btn ghost sm" data-caln="1" aria-label="Next">→</button><h2 class="cal-ttl" aria-live="polite">${calTitle()}</h2><div class="cal-seg" role="group" aria-label="Calendar view">${seg}</div></div><div class="cal-fl${calFo?" open":""}"><button type="button" class="btn ghost sm cal-flt" data-calflt="1" aria-expanded="${calFo}" aria-label="Choose what the calendar shows">${sv("grid",14)} Showing ${(fl.match(/fch on"/g)||[]).length} of ${(fl.match(/class="fch/g)||[]).length} ${calFo?"▴":"▾"}</button><div class="cal-flm">${fl}</div></div>`+({month:calMonth,week:calWeek,day:calDay}[calV])()}
$("#main").addEventListener("click",e=>{if(view!=="cal")return;const g=a=>e.target.closest(a);let b;
 if(b=g("[data-calm]")){calMode=b.dataset.calm;try{localStorage.setItem("streaks-calm",calMode)}catch(x){}render();$("#main").scrollTop=0;const t=document.querySelector(".dtabs .on");if(t)t.focus({preventScroll:true});return}
 if(b=g("[data-calflt]")){calFo=!calFo;return render()}
 if(b=g("[data-calv]")){calV=b.dataset.calv;calSet();return render()}
 if(b=g("[data-caln]")){calD=calMove(+b.dataset.caln);return render()}
 if(b=g("[data-cald]")){calD=b.dataset.cald;calV="day";return render()}
 if(b=g("[data-calf]")){const k=b.dataset.calf;calF[k]=!calF[k];return render()}
 if(b=g("[data-calc]")){const[i,d]=b.dataset.calc.split("|"),h=hbid(i);if(!h)return;return(h.type==="check"||!h.type||h.type==="avoid")?toggle(d,i):qOpen(i,d,b)}
 if(g("[data-calt]")){openTk();$("#tdu").value=calD}});
(function(){let cid=null;const M=$("#main"),clr=()=>document.querySelectorAll(".cdov").forEach(x=>x.classList.remove("cdov"));
 M.addEventListener("dragstart",e=>{const c=e.target.closest&&e.target.closest("[data-ctk]");if(!c)return;cid=c.dataset.ctk;e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",cid)});
 M.addEventListener("dragover",e=>{if(!cid)return;const d=e.target.closest&&e.target.closest("[data-cdrop]");if(!d)return;e.preventDefault();e.dataTransfer.dropEffect="move";if(!d.classList.contains("cdov")){clr();d.classList.add("cdov")}});
 M.addEventListener("drop",e=>{if(!cid)return;const d=e.target.closest&&e.target.closest("[data-cdrop]");if(!d)return;e.preventDefault();const t=tk(cid),k=d.dataset.cdrop;cid=null;clr();
  if(t&&t.due!==k){const o=t.due||"none";t.due=k;tkLog(t,"edited","Due "+o+" \u2192 "+k);save()}render()});
 M.addEventListener("dragend",()=>{cid=null;clr()})})();
function hDt(k){return k?pd(k).toLocaleDateString("en",{month:"short",day:"numeric",year:"numeric"}):"–"}
/* ---- sticker popup picker: contents are built only while a popup is open ---- */
var stQ="",jstOpen=false,jstUp=false;
/* inside dialogs the picker is position:fixed so the dialog's scroll area can't clip it; placed from the trigger's rect and kept in view */
function stPlace(p,w){const z=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ui"))||1,r=w.getBoundingClientRect(),vw=innerWidth,vh=innerHeight,m=8,
 W=Math.min(400*z,vw*.92),below=vh-r.bottom-m-6,above=r.top-m-6,want=Math.min(480*z,vh*.78),up=below<Math.min(want,300*z)&&above>below,side=up?above:below,tight=side<Math.min(want,300*z),H=tight?Math.max(160*z,Math.min(want,vh-2*m)):Math.max(160*z,Math.min(want,side));
 p.classList.add("fx");p.classList.remove("up");p.style.height="";p.style.maxHeight=(H/z)+"px";
 const ah=Math.min(H,p.offsetHeight*z),x=Math.max(m,Math.min(r.left,vw-p.offsetWidth*z-m)),y=tight?r.bottom+6:up?Math.max(m,r.top-6-ah):r.bottom+6;
 p.style.left=(x/z)+"px";p.style.top=(Math.max(m,Math.min(y,vh-ah-m))/z)+"px"}
function stReplace(e){const p=document.querySelector(".stpop.fx:not([hidden])");if(!p||(e&&e.target&&e.target.nodeType&&p.contains(e.target)))return;const w=p.closest(".stpw");if(w)stPlace(p,w)}
window.addEventListener("scroll",stReplace,true);window.addEventListener("resize",stReplace);
const stIsOpen=k=>{const p=document.querySelector('[data-stpw="'+k+'"] .stpop');return !!p&&!p.hidden};
function stRedraw(k){if(k==="hab")drawPick();else if(k==="goal")drawGIcons();else if(k==="task")drawTIcons();else{const p=document.querySelector('[data-stpw="jrn"] .stpop');if(p)p.innerHTML=trayHtml()}}
function stClose(){document.querySelectorAll(".stpop").forEach(p=>{if(p.hidden)return;p.hidden=true;p.classList.remove("fx");p.style.left=p.style.top=p.style.height=p.style.maxHeight="";(p.parentNode.dataset.stpw==="jrn"?[p]:[...p.querySelectorAll("div[id]")]).forEach(x=>x.innerHTML="")});document.querySelectorAll("[data-stt]").forEach(b=>b.setAttribute("aria-expanded","false"));jstOpen=false}
function drawHCur(){$("#hcur").innerHTML=icon(pick,22);$("#hcn").textContent=pick?stname(pick):"Choose an icon"}
function drawGCur(){const v=gdIc||"i:flag";$("#gcur").innerHTML=icon(v,22);$("#gcn").textContent=stname(v)}
document.addEventListener("click",e=>{const path=e.composedPath(),t=path.find(n=>n.dataset&&n.dataset.stt!==undefined);
 if(t){const w=t.closest(".stpw"),p=w.querySelector(".stpop"),was=!p.hidden;stClose();
  if(!was){stQ="";p.hidden=false;t.setAttribute("aria-expanded","true");if(t.dataset.stt==="jrn")jstOpen=true;stRedraw(t.dataset.stt);p.classList.remove("up");
   const d=w.closest("dialog"),wr=w.getBoundingClientRect(),dr=d?d.getBoundingClientRect():{top:0,bottom:innerHeight},below=dr.bottom-wr.bottom;
   if(below<p.offsetHeight+8&&wr.top-dr.top>below)p.classList.add("up");jstUp=p.classList.contains("up");if(d)stPlace(p,w);const q=p.querySelector(".stq");if(q)q.focus()}
  return}
 if(!path.some(n=>n.classList&&(n.classList.contains("stpop")||n.classList.contains("skpop"))||n.id==="uidlg"||n.id==="upf"))stClose()});
document.addEventListener("input",e=>{const q=e.target.closest&&e.target.closest(".stq");if(!q)return;const w=q.closest("[data-stpw]"),k=w.dataset.stpw,pos=q.selectionStart;stQ=q.value;stReset=true;stRedraw(k);
 const n=w.querySelector(".stq");if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!skpo&&document.querySelector(".stpop:not([hidden])")){e.preventDefault();e.stopPropagation();stClose()}},true);
const stPrev=e=>{const b=e.target.closest&&e.target.closest(".stpop .stk");if(!b||!b.title)return;const f=b.closest(".stpop").querySelector(".stpf");if(!f)return;f.querySelector(".stpv").innerHTML=b.innerHTML;f.querySelector(".stpn").textContent=b.title.replace(/ \(right-click.*$/,"")};
document.addEventListener("mouseover",stPrev);document.addEventListener("focusin",stPrev);
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("close",stClose));
/* keep the popup's scroll position when picking; jump to the top only on a category or search change */
var stReset=false;
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest(".stpr [role=tab]"))stReset=true},true);
function stKeep(name){const f=window[name],sel=[".stpb",".stpr"];window[name]=function(){const p=document.querySelector(".stpop:not([hidden])"),sy=sel.map(c=>{const n=p&&p.querySelector(c);return n?n.scrollTop:0}),skip=stReset;stReset=false;const r=f.apply(this,arguments);
 if(!skip&&p){const q=document.querySelector(".stpop:not([hidden])");if(q)sel.forEach((c,i)=>{const n=q.querySelector(c);if(n)n.scrollTop=sy[i]})}return r}}
["render","drawPick","drawGIcons"].forEach(stKeep);
