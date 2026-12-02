(()=>{
const B=document.body,PRI=["dash","habits","tasks"],navs=document.getElementById("navs"),
 bl=document.getElementById("bnl"),br=document.getElementById("bnr"),bc=document.getElementById("bnc"),
 fan=document.getElementById("bfan"),pm=document.getElementById("bpm"),bt=document.getElementById("btools"),
 mq=matchMedia("(max-width:600px)"),
 src=v=>navs&&navs.querySelector('.nav[data-v="'+v+'"]'),
 ic=(d,z)=>`<svg viewBox="0 0 24 24" width="${z}" height="${z}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`,
 USER="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6",SLID="M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4",
 MENU=["prof","pet","ach","insights","guide"];
/* the same illustrated icons as the sidebar (18-nav-icons.js); line icons are the fallback */
const art=k=>typeof NAVART!=="undefined"&&NAVART[k]||"";
{const tb=document.getElementById("btools"),bo=tb&&tb.querySelector(".bo");if(bo&&art("tools")){bo.insertAdjacentHTML("afterend",art("tools"));const n=bo.nextElementSibling;n.classList.add("bo");bo.remove()}}
const nav=document.getElementById("bnav"),bd=document.getElementById("bind");let ix=-1,iw=-1,ig=0;
const ind=()=>{if(!nav||!bd)return;
 const tl=B.classList.contains("toolsopen")||bc.classList.contains("on"),a=tl?bc:nav.querySelector(".bg .bi.on"),was=nav.classList.contains("hasind");
 nav.classList.toggle("tl",!!tl);
 if(!a||!a.offsetWidth){nav.classList.remove("hasind");return}
 const n=nav.getBoundingClientRect(),r=a.getBoundingClientRect(),cx=r.left-n.left+r.width/2,w=tl?56:Math.min(54,Math.max(0,r.width-8)),x=Math.round(cx-w/2),R=Math.round(n.width-x-w),key=x+(tl?"t":"");
 if(key===ix&&Math.abs(w-iw)<1){if(!was){nav.classList.add("hasind");nav.classList.remove("ind-pop");void bd.offsetWidth;nav.classList.add("ind-pop");clearTimeout(ind.t);ind.t=setTimeout(()=>nav.classList.remove("ind-pop"),520)}return}
 const E="cubic-bezier(.34,1.45,.55,1)",first=ix===-1||!ig||!was,TH=",top .4s "+E+",height .4s "+E+",opacity .15s";
 if(first){bd.style.transition="none";bd.style.left=x+"px";bd.style.right=R+"px";void bd.offsetWidth;bd.style.transition="";
  if(ig&&!was){nav.classList.remove("ind-pop");void bd.offsetWidth;nav.classList.add("ind-pop");clearTimeout(ind.t);ind.t=setTimeout(()=>nav.classList.remove("ind-pop"),520)}}
 else{const right=x>(+String(ix).replace("t","")),lead=".22s "+E,trail=".38s "+E+" .03s";
  bd.style.transition="left "+(right?trail:lead)+",right "+(right?lead:trail)+TH;bd.style.left=x+"px";bd.style.right=R+"px"}
 ix=key;iw=w;nav.classList.add("hasind");ig=1};
let last={};
const put=(el,k,h)=>{if(last[k]!==h){last[k]=h;el.innerHTML=h}};
/* mood reminder bubble: shown while the journal is on and today has no mood; dismissing hides it for the rest of the day */
const NUDK="hobbiva-moodnudge",nb2=document.getElementById("btpb");
const nudgeOff=()=>{try{return localStorage.getItem(NUDK)===TODAY}catch(e){return false}};
/* only on the Planner (home), so it never covers another page's title; hidden while the page is scrolled down (body.mscr, see below) */
/* it also tucks itself away after 8s (the red dot on the avatar stays); coming back to the Planner shows it again */
let napT=0,napped=false,napV="";
function nudge(){if(!nb2)return;let show=false,v="";try{v=typeof view!=="undefined"?view:"";show=typeof plug==="function"&&plug("journal")&&typeof todayMood==="function"&&!todayMood()&&!nudgeOff()&&v==="dash"}catch(e){}
 if(v!==napV){napV=v;napped=false}
 show=show&&!napped;
 if(show&&nb2.hidden){clearTimeout(napT);napT=setTimeout(()=>{napped=true;nb2.hidden=true},8000)}
 nb2.hidden=!show}
{const mn=document.getElementById("main");let sr=0;if(mn)mn.addEventListener("scroll",()=>{if(sr)return;sr=requestAnimationFrame(()=>{sr=0;B.classList.toggle("mscr",mn.scrollTop>24)})},{passive:true});
 if(mn)new MutationObserver(()=>{if(mn.scrollTop<=24)B.classList.remove("mscr")}).observe(mn,{childList:true})}
if(nb2){document.getElementById("btpbx").addEventListener("click",e=>{e.stopPropagation();try{localStorage.setItem(NUDK,TODAY)}catch(x){}nb2.hidden=true});
 document.getElementById("btpbo").addEventListener("click",()=>{nb2.hidden=true;try{pgT="activity"}catch(x){}const pf=document.getElementById("prof");if(pf)pf.click();
  setTimeout(()=>{const h=document.querySelector(".pmd");if(!h)return;h.scrollIntoView({behavior:"smooth",block:"center"});
   setTimeout(()=>{const row=h.querySelector(".row"),f=row&&row.querySelector(".mood");if(!row||!f)return;row.classList.add("mfx");try{f.focus({preventScroll:true})}catch(x){}
    const off=()=>{row.classList.remove("mfx");row.removeEventListener("pointerdown",off)};row.addEventListener("pointerdown",off);setTimeout(off,3200)},420)},150)})}
function sync(){
 if(!navs||typeof NAV==="undefined")return;
 const on=v=>{const s=src(v);return!!s&&s.classList.contains("on")},pr=document.getElementById("prof"),
 prOk=!!pr&&pr.style.display!=="none",
 nb=v=>{const s=src(v),b=s&&s.querySelector(".bdg");return b&&!b.hidden?b.textContent:""},
 mk=a=>a.map(v=>{if(!src(v))return"";const[i,l]=NAV[v],n=nb(v);
  return`<button type="button" class="bi${on(v)?" on":""}" data-bv="${v}"${on(v)?' aria-current="page"':""}><span class="bw">${art(v)||sv(i,22)}${n?`<b class="bb">${n}</b>`:""}</span><span>${l}</span></button>`}).join("");
 /* profile menu entries, in this order */
 const items=MENU.map(k=>{
  if(k==="prof")return prOk?{x:"prof",l:"Profile",i:ic(USER,20),on:pr.classList.contains("on")}:null;
  if(k==="set")return{x:"set",l:"Settings",i:ic(SLID,20),on:false};
  const s=src(k);return s?{v:k,l:NAV[k][1],i:art(k)||sv(NAV[k][0],20),on:s.classList.contains("on")}:null}).filter(Boolean),
 menuOn=items.some(m=>m.on),
 av=prOk&&pr.querySelector(".avw"),
 setb=`<button type="button" class="bi" data-bx="set" aria-label="Settings"><span class="bw">${art("set")||ic(SLID,22)}</span><span>Settings</span></button>`,
 tp=document.getElementById("btp");
 if(tp){tp.classList.toggle("on",menuOn);put(tp,"a",av?av.outerHTML:ic(USER,24))}
 nudge();
 put(bl,"l",mk(PRI.slice(0,2)));put(br,"r",mk(PRI.slice(2))+setb);
 const pn=prOk&&pr.querySelector(".pn"),pmood=prOk&&pr.querySelector(".pm"),
 card=prOk?`<button type="button" role="menuitem" class="bpc${pr.classList.contains("on")?" on":""}" data-bx="prof" style="--i:0">${av?av.outerHTML:`<span class="bpi">${ic(USER,22)}</span>`}<span class="bpn">${pn?pn.innerHTML:"<span class=\"pnn\">Profile</span>"}</span>${pmood?pmood.outerHTML:""}<svg class="bpg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>`:"";
 put(pm,"p",card+items.filter(m=>m.x!=="prof").map((m,n)=>`<button type="button" role="menuitem" class="${m.on?"on":""}" style="--i:${n+1}" ${m.x?`data-bx="${m.x}"`:`data-bv="${m.v}"`}><span class="bpi">${m.i}</span><span>${m.l}</span></button>`).join(""));
 /* tools = every other section, fanned out on a half circle */
 const tools=[...navs.querySelectorAll(".nav[data-v]")].filter(b=>!PRI.includes(b.dataset.v)&&!MENU.includes(b.dataset.v)),
  n=tools.length,R=n>4?120:100;
 bc.classList.toggle("on",tools.some(b=>b.classList.contains("on")));
 fan.style.setProperty("--fr",R);
 put(fan,"f",tools.map((b,i)=>{const v=b.dataset.v,a=Math.PI-(i+.5)*Math.PI/n,x=Math.round(R*Math.cos(a)),y=-Math.round(R*Math.sin(a));
  return`<button type="button" role="menuitem" class="bf${b.classList.contains("on")?" on":""}" data-bv="${v}" style="--x:${x};--y:${y};--i:${i}">${art(v)||sv(NAV[v][0],20)}<span>${NAV[v][1]}</span></button>`}).join(""));
 ind()}
let raf=0;const q=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;sync()})};
const menu=k=>{B.classList.toggle("toolsopen",k==="tools");B.classList.toggle("profopen",k==="prof");bt.setAttribute("aria-expanded",k==="tools");ind();
 const p=document.getElementById("btp");if(p)p.setAttribute("aria-expanded",k==="prof");
 if(k){sync();const f=(k==="tools"?fan:pm).querySelector("button");if(f)f.focus({preventScroll:true})}},
 cur=()=>B.classList.contains("toolsopen")?"tools":B.classList.contains("profopen")?"prof":"";
if(navs)new MutationObserver(q).observe(navs,{subtree:true,childList:true,attributes:true,attributeFilter:["class","hidden"],characterData:true});
const pf=document.getElementById("prof");if(pf)new MutationObserver(q).observe(pf,{childList:true,subtree:true,attributes:true,attributeFilter:["class","style"]});
bt.addEventListener("click",()=>menu(cur()==="tools"?"":"tools"));
document.getElementById("bscrim").addEventListener("click",()=>menu(""));
document.getElementById("bnav").addEventListener("click",e=>{
 const x=e.target.closest("[data-bx]");if(x){menu("");const t=document.getElementById(x.dataset.bx);if(t)t.click();return}
 const b=e.target.closest("[data-bv]");if(!b)return;menu("");const s=src(b.dataset.bv);if(s)s.click()});
document.getElementById("btp").addEventListener("click",()=>menu(cur()==="prof"?"":"prof"));
pm.addEventListener("click",e=>{const b=e.target.closest("[data-bv],[data-bx]");if(!b)return;menu("");const s=b.dataset.bv?src(b.dataset.bv):document.getElementById(b.dataset.bx);if(s)s.click()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&cur()){const k=cur();menu("");(k==="tools"?bt:document.getElementById("btp")).focus()}});
mq.addEventListener("change",e=>{if(!e.matches)menu("");else{ix=-1;ind()}});
sync();if(window.ResizeObserver&&nav)new ResizeObserver(()=>{ix=-1;ind()}).observe(nav);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{ix=-1;ind()});
})();

/* tablet: the sidebar starts icons-only, and the collapse button still expands it (kept separate from the saved desktop preference) */
(()=>{const r=document.documentElement,tq=matchMedia("(min-width:601px) and (max-width:1000px)"),K="hobbiva-tablet-nav";
 let tn="icons";try{if(localStorage.getItem(K)==="full")tn="full"}catch(e){}
 const force=()=>{const w=tq.matches?tn:(typeof UI!=="undefined"&&UI.nav)||"full";if(r.dataset.nav!==w)r.dataset.nav=w},
 tgv=()=>{const b=document.getElementById("navtg");if(!b||!tq.matches||typeof NAVTG==="undefined"||!NAVTG)return;const ic=tn==="icons";
  b.innerHTML=`<span class="nw">${NAVTG[ic?"icons":"full"]}</span>`;b.dataset.tip=ic?"Show names":"Icons only";b.setAttribute("aria-label",ic?"Show icons and names":"Show icons only");b.setAttribute("aria-pressed",ic)};
 new MutationObserver(force).observe(r,{attributes:true,attributeFilter:["data-nav"]});
 const o=window.navTgSync;if(typeof o==="function")window.navTgSync=function(){const x=o.apply(this,arguments);tgv();return x};
 const flip=()=>{tn=tn==="icons"?"full":"icons";try{localStorage.setItem(K,tn)}catch(x){}if(typeof tipHide==="function")tipHide();force();tgv()};
 document.addEventListener("click",e=>{if(!tq.matches||!e.target.closest||!e.target.closest("#navtg"))return;e.stopPropagation();e.preventDefault();
  /* same width + label animation the app uses for its own collapse button */
  const a=document.querySelector("aside"),D=typeof UI!=="undefined"?UI.navms:0;
  if(!a||a._mv||!D||matchMedia("(prefers-reduced-motion:reduce)").matches)return flip();
  const w0=a.getBoundingClientRect().width;a._mv=1;r.style.setProperty("--navms",D+"ms");r.classList.add("navmv");flip();
  const w1=a.getBoundingClientRect().width;
  if(Math.abs(w1-w0)<2){a._mv=0;r.classList.remove("navmv");return}
  let done=0;const end=()=>{if(done)return;done=1;a.style.removeProperty("transition");a.style.removeProperty("width");a._mv=0;r.classList.remove("navmv")};
  a.style.transition="none";a.style.width=w0+"px";void a.offsetWidth;
  a.style.transition="width "+D+"ms cubic-bezier(.4,0,.2,1)";a.style.width=w1+"px";
  a.addEventListener("transitionend",ev=>{if(ev.target===a&&ev.propertyName==="width")end()});setTimeout(end,D+120)},true);
 tq.addEventListener("change",()=>{force();if(typeof window.navTgSync==="function")window.navTgSync();else tgv()});
 force();tgv()})();

/* planner sub-views (Today / Week / Month / Year) get the same dropdown as the section menu on phones */
(()=>{const main=document.getElementById("main");if(!main)return;
 const chev='<svg class="pvx" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
 closeAll=()=>document.querySelectorAll(".nbar.pvopen").forEach(n=>{n.classList.remove("pvopen");const m=n.querySelector(".pvm");if(m)m.setAttribute("aria-expanded","false")}),
 enhance=()=>main.querySelectorAll(".nbar>.pvs").forEach(v=>{const n=v.parentNode;if(n.querySelector(":scope>.pvm"))return;
  const on=v.querySelector(".psb.on")||v.querySelector(".psb"),b=document.createElement("button");
  b.type="button";b.className="pvm";b.setAttribute("aria-haspopup","true");b.setAttribute("aria-expanded","false");
  b.innerHTML='<span class="pvl"></span>'+chev;b.firstChild.textContent=on?on.textContent:"Views";n.insertBefore(b,v)});
 /* the planner arrows update #main in place, which rebuilds the .nbar children and drops the injected .pvm "Views" button; watch the whole subtree (batched to one frame) so it is put back */
 {let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;enhance()})}).observe(main,{childList:true,subtree:true})}enhance();
 document.addEventListener("click",e=>{const m=e.target.closest&&e.target.closest(".pvm");
  document.querySelectorAll(".nbar.pvopen").forEach(n=>{if(!m||!n.contains(m)){n.classList.remove("pvopen");const x=n.querySelector(".pvm");if(x)x.setAttribute("aria-expanded","false")}});
  if(m){const n=m.closest(".nbar"),o=!n.classList.contains("pvopen");n.classList.toggle("pvopen",o);m.setAttribute("aria-expanded",o)}});
 addEventListener("keydown",e=>{if(e.key==="Escape")closeAll()})})();
