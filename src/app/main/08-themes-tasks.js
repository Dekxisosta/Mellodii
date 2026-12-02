(()=>{const st=document.createElement("style");st.textContent=SKINS.map(k=>{const c=`--ink:${k.ink};--mute:${k.mute};--line:${k.line}`;return `:root[data-nbt=${k.id}] .nbar{--bg:${k.bg};${c};--nbacc:${k.acc};--nbsoft:${k.soft};--nbon:${k.on}}\n:root[data-sbt=${k.id}] aside,:root[data-sbt=${k.id}] #mtop{--panel:${k.bg};--bg:color-mix(in srgb,${k.bg} 86%,${k.ink});${c};--acc:${k.acc};--accsoft:${k.soft};--onacc:${k.on}}`}).join("\n");document.head.appendChild(st)})();

const THPACKS=[]; /* theme packs were retired in phase 8.2: each theme now looks complete on its own */
const RB=["#dc2f3f","#d9600f","#b7791f","#2f9e5b","#0f8f9b","#3b5bdb","#8b46d6"],ALT=["#e0457b","#0f8f9b"];
const PLUG=[["profile","Profile","Name, picture, cover photo and titles. Hides the profile page and the profile button in the sidebar."],["habits","Habits","Habit list, reorder, archive and the full-year graphs. Also hides habits everywhere else: Today, Calendar, Goals, Timer links and Achievements."],["insights","Insights","Charts and patterns across all your habits."],["tasks","Tasks","Board and list of to-dos, plus ADHD focus mode."],["goals","Goals","Longer targets linked to habits and tasks. Also hides the Goals card on Today."],["cal","Calendar","Everything with a date in one calendar, plus the timetable and countdowns tabs."],["cd","Countdowns","Countdowns tab and countdown entries on the Calendar. Also hides the Countdowns card on Today."],["timer","Timer","Focus timer and sounds."],["journal","Journal","Daily entries and mood. Also hides the journal shortcut on Today."],["notes","Notes","Quick notes with labels and categories."],["docs","Docs","Markdown documents with a simple editor and live preview."],["ach","Achievements","Badges, titles and ranks. Also hides your rank, titles and achievement total on the profile card."],["guide","Guide","How-to pages and tips."],["pet","Buddy","A tamagotchi-style partner that grows with your habits, tasks and journal. Hides the Buddy page."]];
const GP=[["Sunset",["#f12711","#f5af19"]],["Ocean",["#2193b0","#6dd5ed"]],["Aurora",["#00c9a7","#4d8af0","#845ec2"]],["Berry",["#8e2de2","#ff4d8d"]],["Forest",["#134e5e","#71b280"]],["Candy",["#ff9a9e","#fbc2eb","#a6c1ee"]],["Midnight",["#0f2027","#203a43","#2c5364"]],["Peach",["#ffecd2","#fcb69f"]],["Neon",["#12c2e9","#c471ed","#f64f59"]],["Mono",["#232526","#414345"]]];
(()=>{const out=[],P="var(--panel)",sv=(p,k,i)=>{const v=`var(--${p}${k}${i})`;return `--acc:${v};--accsoft:color-mix(in srgb,${v} 20%,${P});--onacc:var(--${p}${k}${i}o)`};
 const nb=(m,n,i)=>`:root[data-nbi=${m}] .nbar .dtabs>button:nth-child(${n}n+${i+1}),:root[data-nbi=${m}] .nbar .htabs>div:nth-child(${n}n+${i+1})>button`,
  sb=(m,n,i)=>`:root[data-sbi=${m}] aside .navs .nav:nth-child(${n}n+${i+1})`;
 for(let i=0;i<7;i++){out.push(`${nb("rainbow",7,i)}{${sv("nb","r",i)}}`);out.push(`${sb("rainbow",7,i)}{${sv("sb","r",i)}}`)}
 for(let i=0;i<2;i++){out.push(`${nb("alt",2,i)}{${sv("nb","a",i)}}`);out.push(`${sb("alt",2,i)}{${sv("sb","a",i)}}`)}
 out.push(`:root[data-sbi=rainbow] aside .nav .nw,:root[data-sbi=alt] aside .nav .nw{color:var(--acc)}`);
 const st=document.createElement("style");st.textContent=out.join("\n");document.head.appendChild(st)})();
const UI={st:[],ip:{x:50,y:50,z:100},cc:{},off:[],dd:"full",nbi:"",sbi:"",nbt:"",sbt:"",nbc:{rb:RB.slice(),alt:ALT.slice()},sbc:{rb:RB.slice(),alt:ALT.slice()},nbg:{on:false,c:["#4350c9","#8b46d6","#e0457b"],n:2,ang:90,acc:""},sbg:{on:false,c:["#4350c9","#8b46d6","#e0457b"],n:2,ang:180,acc:""},custom:false,den:"comfortable",scale:100,bg:"",img:"",dim:40,blur:0,glass:0,hl:"detailed",fh:"",fs:"",fb:"",fp:"",fe:"",tsz:100,hsz:100,lh:155,ls:0,fw:400,hw:700,cf:[],nav:"full",navms:180,nbl:"full",badge:true,sdt:true,tbadge:true,tbd:2};
Object.assign(UI,{strip:"p:"+STRIP_PRESETS[0].id,sth:72,stp:50,stpos:null,pnt:"off",pnm:true,png:true,pni:50,pnp:8});
(()=>{try{const u=JSON.parse(localStorage.getItem("streaks-ui")||"null");if(u){if(["off","ruled","grid","dot"].includes(u.pnt))UI.pnt=u.pnt;if(typeof u.pnm==="boolean")UI.pnm=u.pnm;if(typeof u.png==="boolean")UI.png=u.png;let n=+u.pni;if(u.pni!==undefined&&n>=10&&n<=100)UI.pni=Math.round(n/10)*10;n=+u.pnp;if(u.pnp!==undefined&&n>=0&&n<=40)UI.pnp=Math.round(n/2)*2}}catch(e){}})();
(()=>{try{const u=JSON.parse(localStorage.getItem("streaks-ui")||"null");if(u){if(u.strip===""||(typeof u.strip==="string"&&(u.strip.indexOf("data:image/")===0||STRIP_PRESETS.some(x=>"p:"+x.id===u.strip))))UI.strip=u.strip;const h=+u.sth;if(u.sth!==undefined&&h>=40&&h<=160)UI.sth=Math.round(h);const q=+u.stp;if(u.stp!==undefined&&q>=0&&q<=100)UI.stp=Math.round(q);if(u.stpos&&typeof u.stpos==="object"){const nn=(v,d,a,b)=>{v=+v;return isFinite(v)?Math.min(b,Math.max(a,v)):d};UI.stpos={x:nn(u.stpos.x,50,0,100),y:nn(u.stpos.y,50,0,100),z:nn(u.stpos.z,1,1,3)}}}}catch(e){}})();
(()=>{try{const u=JSON.parse(localStorage.getItem("streaks-ui")||"null");if(u){if(u.den==="compact")UI.den="compact";if(u.nav==="icons")UI.nav="icons";if(u.nbl==="icons")UI.nbl="icons";{const m=+u.navms;if(u.navms!==undefined&&m>=0&&m<=600)UI.navms=Math.round(m/50)*50}if(["rainbow","alt"].includes(u.nbi))UI.nbi=u.nbi;if(["rainbow","alt"].includes(u.sbi))UI.sbi=u.sbi;if(SKINS.some(k=>k.id===u.nbt))UI.nbt=u.nbt;if(SKINS.some(k=>k.id===u.sbt))UI.sbt=u.sbt;if(typeof u.badge==="boolean")UI.badge=u.badge;if(typeof u.sdt==="boolean")UI.sdt=u.sdt;if(typeof u.tbadge==="boolean")UI.tbadge=u.tbadge;{const m=+u.tbd;if(u.tbd!==undefined&&m>=1&&m<=14)UI.tbd=Math.round(m)}const n=+u.scale;if(n>=75&&n<=150)UI.scale=Math.round(n/5)*5;
 if(typeof u.bg==="string"&&/^#[0-9a-f]{6}$/i.test(u.bg))UI.bg=u.bg;if(typeof u.img==="string"&&u.img.indexOf("data:image/")===0)UI.img=u.img;
 const d=+u.dim;if(d>=0&&d<=100)UI.dim=Math.round(d/5)*5;UI.custom=typeof u.custom==="boolean"?u.custom:!!(UI.bg||UI.img);const bl=+u.blur;if(bl>=0&&bl<=40)UI.blur=Math.round(bl);const gl=+u.glass;if(gl>=0&&gl<=100)UI.glass=Math.round(gl/5)*5;if(u.hl==="compact")UI.hl="compact";if(["min","std","full"].includes(u.dd))UI.dd=u.dd;if(Array.isArray(u.off))UI.off=PLUG.map(p=>p[0]).filter(id=>u.off.includes(id));const hx=h=>typeof h==="string"&&/^#[0-9a-f]{6}$/i.test(h),cl=(a,d)=>Array.isArray(a)&&a.length===d.length&&a.every(hx)?a.map(h=>h.toLowerCase()):d.slice();["nbc","sbc"].forEach(k=>{const o=u[k];if(o&&typeof o==="object")UI[k]={rb:cl(o.rb,RB),alt:cl(o.alt,ALT)}});["nbg","sbg"].forEach(k=>{const o=u[k],g=UI[k];if(o&&typeof o==="object"){g.on=o.on===true;g.c=cl(o.c,g.c);g.n=o.n===3?3:2;const a=+o.ang;if(a>=0&&a<=360)g.ang=Math.round(a);g.acc=hx(o.acc)?o.acc.toLowerCase():""}});if(Array.isArray(u.cf)){UI.cf=[...new Set(u.cf.map(fcName).filter(Boolean))].slice(0,8);fcSync(UI.cf)}["fh","fs","fb","fp","fe"].forEach(k=>{if(typeof u[k]==="string"&&FONTS[u[k]])UI[k]=u[k]});{const n=(v,a,b,s)=>{v=+v;return isFinite(v)&&v>=a&&v<=b?Math.round(v/s)*s:undefined};[["tsz",85,130,5],["hsz",80,150,5],["lh",120,220,5],["ls",-20,100,5]].forEach(([k,a,b,s])=>{const x=n(u[k],a,b,s);if(x!==undefined)UI[k]=x});if([300,400,500,600].includes(+u.fw))UI.fw=+u.fw;if([400,500,600,700,800].includes(+u.hw))UI.hw=+u.hw}}}catch(e){}})();
/* ---- Saved custom themes: only a name and its colors ---- */
const STK=["bg","panel","ink","mute","line","acc","accsoft","cell","onacc","w0","w1","w2","w3","w4"];
function stLum(h){const f=c=>{c/=255;return c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4)},n=parseInt(h.slice(1),16);return .2126*f(n>>16&255)+.7152*f(n>>8&255)+.0722*f(n&255)}
function stClean(o){if(!o||typeof o!=="object"||typeof o.id!=="string"||!/^u_[a-z0-9]{1,24}$/.test(o.id)||typeof o.name!=="string"||!o.c||typeof o.c!=="object")return null;const c={};for(const k of STK){if(typeof o.c[k]!=="string"||!/^#[0-9a-f]{6}$/i.test(o.c[k]))return null;c[k]=o.c[k].toLowerCase()}const name=o.name.trim().slice(0,30);return name?{id:o.id,name,c}:null}
function stCSS(){let el=document.getElementById("ust");if(!el){el=document.createElement("style");el.id="ust";document.head.appendChild(el)}
 el.textContent=UI.st.map(o=>{const c=o.c;return `:root[data-theme=${o.id}]{--bg:${c.bg};--panel:${c.panel};--ink:${c.ink};--mute:${c.mute};--line:${c.line};--acc:${c.acc};--accsoft:${c.accsoft};--cell:${c.cell};--onacc:${c.onacc};--w0:${c.w0};--w1:${c.w1};--w2:${c.w2};--w3:${c.w3};--w4:${c.w4};color-scheme:${stLum(c.bg)<.3?"dark":"light"}}`}).join("\n")}
function stSync(){for(let i=THEMES.length-1;i>=0;i--)if(THEMES[i].u)THEMES.splice(i,1);UI.st.forEach(o=>THEMES.push({id:o.id,name:o.name,u:1,dk:stLum(o.c.bg)<.3?1:0,sw:[o.c.bg,o.c.panel,o.c.acc]}));stCSS()}
(()=>{try{const u=JSON.parse(localStorage.getItem("streaks-ui")||"null");if(u&&Array.isArray(u.st)){const seen={};u.st.slice(0,50).forEach(x=>{const o=stClean(x);if(o&&!seen[o.id]&&!THEMES.some(t=>t.id===o.id)){seen[o.id]=1;UI.st.push(o)}})}}catch(e){}stSync()})();
(()=>{try{const u=JSON.parse(localStorage.getItem("streaks-ui")||"null"),c=u&&u.cc;if(c&&typeof c==="object"){const ok=k=>/^#[0-9a-f]{6}$/i.test(k);for(const t in c){if(!THEMES.some(x=>x.id===t)||!c[t]||typeof c[t]!=="object")continue;const o={};["bg","acc","accsoft","onacc","panel","cell","line","ink","mute","w0","w1","w2","w3","w4"].forEach(k=>{if(ok(c[t][k]))o[k]=c[t][k].toLowerCase()});if(Object.keys(o).length)UI.cc[t]=o}}}catch(e){}})();
(()=>{try{const u=JSON.parse(localStorage.getItem("streaks-ui")||"null"),q=u&&u.ip;if(q&&typeof q==="object"){const n=(v,a,b,d)=>Number.isFinite(+v)&&v!==null?Math.min(b,Math.max(a,+v)):d;UI.ip={x:n(q.x,0,100,50),y:n(q.y,0,100,50),z:n(q.z,100,300,100)}}}catch(e){}})();
const hexRGB=h=>{const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]};
const lum=h=>{const f=c=>{c/=255;return c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4)},[r,g,b]=hexRGB(h);return .2126*f(r)+.7152*f(g)+.0722*f(b)};
const themeBg=()=>{const v=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();return /^#[0-9a-f]{6}$/i.test(v)?v:"#eef1f6"};
function gradInfo(g){const c=g.c.slice(0,g.n),L=c.map(lum),ct=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05),D=lum("#14171f"),
 dark=Math.min(...L.map(l=>ct(l,1)))>=Math.min(...L.map(l=>ct(l,D))),rgb=c.map(hexRGB),
 avg="#"+[0,1,2].map(k=>Math.round(rgb.reduce((a,x)=>a+x[k],0)/rgb.length).toString(16).padStart(2,"0")).join("");
 return{css:`linear-gradient(${g.ang}deg,${c.join(",")})`,avg,ink:dark?"#ffffff":"#14171f"}}
function applyPlugins(){const nv=document.getElementById("navs");if(!nv)return;if(!nv.__all)nv.__all=[...nv.children];
 nv.__all.forEach(b=>{const v=b.dataset.v;if(v&&(v==="write"?["journal","notes","docs"].every(x=>UI.off.includes(x)):UI.off.includes(v))){if(b.parentNode)b.remove()}else nv.appendChild(b)})}
const plug=v=>!UI.off.includes(v);
function drawPlug(){if(window.drawLv)window.drawLv();try{if(typeof drawPacks==="function")drawPacks()}catch(e){}const fp=$("#ufpr");if(fp&&window.obFP){const cur=window.obPset();fp.innerHTML=[["min","Minimal"],["most","Most features"],["all","All features"]].map(([k,n])=>`<button type="button" class="btn sm ${cur===k?"":"ghost"}" data-fp="${k}" aria-pressed="${cur===k}">${n}</button>`).join("")}const el=$("#uplg");if(!el)return;el.innerHTML=PLUG.map(([id,n,d])=>{const on=plug(id);return `<button type="button" class="plr" role="switch" aria-checked="${on}" data-pl="${id}"><span class="pi">${sv(id==="cd"?"hourglass":id==="profile"?"user":(NAV[id]||["star"])[0],18)}</span><span class="pt"><b>${n}</b><small>${d}</small></span><i class="plsw"></i></button>`}).join("")}
function applyBars(r,s){const onC=h=>lum(h)>.4?"#14171f":"#ffffff";
 [["nb",UI.nbc],["sb",UI.sbc]].forEach(([p,c])=>{c.rb.forEach((h,i)=>{s.setProperty(`--${p}r${i}`,h);s.setProperty(`--${p}r${i}o`,onC(h))});c.alt.forEach((h,i)=>{s.setProperty(`--${p}a${i}`,h);s.setProperty(`--${p}a${i}o`,onC(h))})});
 [["nb",UI.nbg],["sb",UI.sbg]].forEach(([p,g])=>{const K=["grad","avg","ink","mute","line","acc","soft","on"];
  if(!g.on){K.forEach(k=>s.removeProperty(`--${p}g-${k}`));delete r.dataset[p+"g"];return}
  const f=gradInfo(g),acc=g.acc||f.ink,v={grad:f.css,avg:f.avg,ink:f.ink,mute:`color-mix(in srgb,${f.ink} 78%,${f.avg})`,line:`color-mix(in srgb,${f.ink} 24%,${f.avg})`,acc,soft:`color-mix(in srgb,${acc} 22%,${f.avg})`,on:onC(acc)};
  K.forEach(k=>s.setProperty(`--${p}g-${k}`,v[k]));r.dataset[p+"g"]=""})}
const CCK=[
 ["Accent","acc","--acc","Accent","Buttons, links, progress and highlights"],
 ["Accent","accsoft","--accsoft","Accent tint","Soft fill behind accent items (follows the accent unless set)"],
 ["Accent","onacc","--onacc","Text on accent","Text and icons on accent buttons (follows the accent unless set)"],
 ["Surfaces","bg","--bg","Page background","Behind every page (the Background option below can still override it)"],
 ["Surfaces","panel","--panel","Cards","Cards, dialogs and menus"],
 ["Surfaces","cell","--cell","Tracks and cells","Empty progress bars, grid cells and inputs"],
 ["Surfaces","line","--line","Borders","Dividers and outlines"],
 ["Text","ink","--ink","Text","Main text and headings"],
 ["Text","mute","--mute","Muted text","Labels, hints and captions"],
 ["Month colors","w0","--w0","Week 1","Month table and charts"],
 ["Month colors","w1","--w1","Week 2","Month table and charts"],
 ["Month colors","w2","--w2","Week 3","Month table and charts"],
 ["Month colors","w3","--w3","Week 4","Month table and charts"],
 ["Month colors","w4","--w4","Week 5","Month table and charts"]
];
const ccTheme=()=>document.documentElement.dataset.theme||"light";
const ccHex=v=>{v=String(v||"").trim();if(/^#[0-9a-f]{6}$/i.test(v))return v.toLowerCase();if(/^#[0-9a-f]{3}$/i.test(v))return"#"+v.slice(1).split("").map(c=>c+c).join("").toLowerCase();try{const c=document.createElement("canvas").getContext("2d");c.fillStyle="#000000";c.fillStyle=v;const o=c.fillStyle;return/^#[0-9a-f]{6}$/i.test(o)?o.toLowerCase():""}catch(e){return""}};
const ccMix=(a,b,p)=>{const x=hexRGB(a),y=hexRGB(b);return"#"+[0,1,2].map(i=>Math.round(x[i]*p+y[i]*(1-p)).toString(16).padStart(2,"0")).join("")};
function applyCC(){const r=document.documentElement,s=r.style;CCK.forEach(k=>s.removeProperty(k[2]));const o=(UI.cc||{})[ccTheme()];if(!o)return;
 const pnl=o.panel||ccHex(getComputedStyle(r).getPropertyValue("--panel"))||"#ffffff";
 CCK.forEach(([,k,v])=>{if(o[k])s.setProperty(v,o[k])});
 if(o.acc){if(!o.accsoft)s.setProperty("--accsoft",ccMix(o.acc,pnl,.2));if(!o.onacc)s.setProperty("--onacc",lum(o.acc)>.4?"#14171f":"#ffffff")}}
let pgDim=null,pgSrc="",ipT=0;
const ipDef=()=>({x:50,y:50,z:100});
function pgFit(){const s=document.documentElement.style,ip=UI.ip,el=$("#pgl");s.setProperty("--pgpos",ip.x+"% "+ip.y+"%");
 if(!UI.img||!pgDim||ip.z<=100||!el){s.removeProperty("--pgsz");return}
 const W=el.offsetWidth,H=el.offsetHeight;if(!W||!H){s.removeProperty("--pgsz");return}
 const sc=Math.max(W/pgDim[0],H/pgDim[1])*ip.z/100;s.setProperty("--pgsz",(pgDim[0]*sc).toFixed(1)+"px "+(pgDim[1]*sc).toFixed(1)+"px")}
function pgMeasure(cb){
 if(!UI.img){if(pgSrc||pgDim){pgSrc="";pgDim=null;UI.ip=ipDef()}pgFit();if(cb)cb();return}
 if(pgSrc===UI.img&&pgDim){pgFit();if(cb)cb();return}
 const im=new Image(),src=UI.img;
 im.onload=()=>{if(UI.img!==src)return;if(pgSrc&&pgSrc!==src)UI.ip=ipDef();pgSrc=src;pgDim=[im.naturalWidth,im.naturalHeight];pgFit();if(cb)cb()};im.src=src}
addEventListener("resize",()=>pgFit());

/* notebook texture: pad blocks so each one starts on a ruled line */
function bkSnap(){const _m=document.getElementById("main"),_st=_m?_m.scrollTop:0;if(_m)_m.style.overflowAnchor="none";try{bkSnapRun()}finally{if(_m){_m.scrollTop=_st;_m.style.overflowAnchor=""}}}
function bkSnapRun(){const L=32;document.querySelectorAll(".bkpg").forEach(pg=>{const kids=el=>[...el.children];const all=[...pg.querySelectorAll(".bks"),pg];[pg,...pg.querySelectorAll(".bks")].forEach(c=>kids(c).forEach(e=>{e.style.minHeight=""}));
 if(!document.documentElement.dataset.pnt||!pg.offsetHeight)return;const org=parseFloat(getComputedStyle(pg).paddingTop)||0;
 const top=e=>{let t=0;while(e&&e!==pg){t+=e.offsetTop;e=e.offsetParent}return t-org};
 const fix=c=>{const k=kids(c).filter(e=>e.offsetHeight>0&&getComputedStyle(e).position!=="absolute");for(let i=k.length-1;i>=0;i--)if(k[i].matches(".bkstrip,.bkhd,.bkbig,.bkt3,.bkt3h,.bkbar,.bksc,.bks:has(>.bkt3)"))k.splice(i,1,null);for(let i=0;i<k.length-1;i++){const e=k[i],n=k[i+1];if(!e||!n)continue;const d=((top(n)%L)+L)%L;if(d>.5&&d<L-.5)e.style.minHeight=(e.offsetHeight+(L-d))+"px"}};
 [...pg.querySelectorAll(".bks")].forEach(fix);fix(pg)})}
(()=>{const f=()=>{const e=document.getElementById("set");if(e&&e.offsetHeight)document.documentElement.style.setProperty("--pinh",e.offsetHeight+"px")};addEventListener("resize",f);addEventListener("load",f);setTimeout(f,300);setTimeout(f,1500);if(window.ResizeObserver){const e=document.getElementById("set");e&&new ResizeObserver(f).observe(e)}})();
let _bkq=0;function bkSnapSoon(){cancelAnimationFrame(_bkq);_bkq=requestAnimationFrame(()=>{try{bkSnap()}catch(e){}})}
/* only re-snap on real element changes inside #main (not 1s clock text ticks), and ignore mobile URL-bar height-only resizes */
new MutationObserver(rs=>{if(rs.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1)))bkSnapSoon()}).observe(document.getElementById("main")||document.body,{childList:true,subtree:true});
let _bkw=innerWidth;addEventListener("resize",()=>{if(innerWidth!==_bkw){_bkw=innerWidth;bkSnapSoon()}});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(bkSnapSoon);
function applyUI(){bkSnapSoon();applyCC();if(typeof navTgSync==="function")navTgSync();const r=document.documentElement,s=r.style,cb=UI.custom?UI.bg:"",ci=UI.custom?UI.img:"";r.dataset.density=UI.den;UI.pnt!=="off"?r.dataset.pnt=UI.pnt:delete r.dataset.pnt;UI.pnm?r.dataset.pnm="":delete r.dataset.pnm;UI.png?r.dataset.png="":delete r.dataset.png;s.setProperty("--pni",UI.pni);s.setProperty("--pnp",UI.pnp+"%");s.setProperty("--ui",UI.scale/100);
 [["fb","--fb"],["fh","--fh"],["fs","--fs"],["fp","--fp"],["fe","--fe"]].forEach(([k,v])=>{if(UI[k])s.setProperty(v,FONTS[UI[k]]);else s.removeProperty(v)});
 fcSync(UI.cf);s.setProperty("--tsz",UI.tsz/100);s.setProperty("--hsz",UI.hsz/100);s.setProperty("--lh",UI.lh/100);s.setProperty("--ls",(UI.ls/1000)+"em");s.setProperty("--fw",UI.fw);s.setProperty("--hw",UI.hw);
 if(UI.tsz===100)s.removeProperty("--tsz");if(UI.hsz===100)s.removeProperty("--hsz");if(UI.lh===155)s.removeProperty("--lh");if(UI.ls===0)s.removeProperty("--ls");if(UI.fw===400)s.removeProperty("--fw");if(UI.hw===700)s.removeProperty("--hw");
 const base=cb||themeBg();
 if(cb){s.setProperty("--pgbg",cb);const dk=lum(cb)>.2;s.setProperty("--pgink",dk?"#1b2233":"#eef0f7");s.setProperty("--pgmute",dk?"#545d74":"#a3acc0")}
 else{["--pgbg","--pgink","--pgmute"].forEach(v=>s.removeProperty(v))}
 if(ci){const[a,b,c]=hexRGB(base),d=UI.dim/100,o=`rgba(${a},${b},${c},${d})`;s.setProperty("--pgimg",`linear-gradient(${o},${o}),url("${ci}")`)}else s.removeProperty("--pgimg");
 applyBars(r,s);applyPlugins();r.dataset.nav=UI.nav;r.dataset.nbl=UI.nbl;UI.sdt?delete r.dataset.sdt:r.dataset.sdt="off";UI.nbi?r.dataset.nbi=UI.nbi:delete r.dataset.nbi;UI.sbi?r.dataset.sbi=UI.sbi:delete r.dataset.sbi;UI.nbt?r.dataset.nbt=UI.nbt:delete r.dataset.nbt;UI.sbt?r.dataset.sbt=UI.sbt:delete r.dataset.sbt;$("#pgl").style.display=cb||ci?"block":"none";if(ci&&UI.glass>0){r.dataset.glass="";s.setProperty("--gpa",(95-UI.glass*.57).toFixed(0)+"%");s.setProperty("--gbl",(4+UI.glass*.2).toFixed(0)+"px")}else{delete r.dataset.glass;s.removeProperty("--gpa");s.removeProperty("--gbl")}
 s.setProperty("--pgblur",(ci?UI.blur:0)+"px");s.setProperty("--pgpad",(UI.blur*2)+"px");pgMeasure();
 }



addEventListener("resize",()=>fitText());
function saveUI(){try{localStorage.setItem("streaks-ui",JSON.stringify(UI));return true}catch(e){return false}}
function drawSkins(){[["nbt","#nbth"],["sbt","#sbth"]].forEach(([key,sel])=>{const el=$(sel);if(!el)return;el.innerHTML=`<button class="tb ${!UI[key]?"on":""}" data-sk="" aria-pressed="${!UI[key]}"><i><span style="background:var(--bg)"></span><span style="background:var(--panel)"></span><span style="background:var(--acc)"></span></i>Match theme</button>`+SKINS.map(k=>`<button class="tb ${UI[key]===k.id?"on":""}" data-sk="${k.id}" aria-pressed="${UI[key]===k.id}"><i><span style="background:${k.bg}"></span><span style="background:${k.soft}"></span><span style="background:${k.acc}"></span></i>${k.name}</button>`).join("")})}
function drawItems(){[["nbi","#nbit","nbc","#nbitc"],["sbi","#sbit","sbc","#sbitc"]].forEach(([key,sel,ck,csel])=>{const el=$(sel);if(!el)return;el.innerHTML=[["","Single color"],["rainbow","Rainbow"],["alt","Alternating"]].map(([v,n])=>`<button class="btn sm ${UI[key]===v?"":"ghost"}" data-it="${v}">${n}</button>`).join("");
 const ce=$(csel);if(!ce)return;const m=UI[key],mk=m==="rainbow"?"rb":"alt";
 ce.innerHTML=m?`<div class="cpk"><span class="cl">${m==="rainbow"?"Rainbow colors (repeat in order)":"Alternating colors"}</span>`+UI[ck][mk].map((h,i)=>`<input type="color" value="${h}" data-ci="${i}" data-m="${mk}" aria-label="${m==="rainbow"?"Rainbow":"Alternating"} color ${i+1}">`).join("")+`<button class="btn ghost sm" data-cr="${mk}">Reset colors</button></div>`:""});drawGrad()}
function drawGrad(){[["nbg","#nbgr"],["sbg","#sbgr"]].forEach(([k,sel])=>{const el=$(sel);if(!el)return;const g=UI[k];
 let h=`<div class="row wrap" style="gap:8px"><button class="btn sm ${g.on?"ghost":""}" data-gon="0">Off</button><button class="btn sm ${g.on?"":"ghost"}" data-gon="1">Gradient</button></div><div class="cpk">`+GP.map(([n,c],i)=>`<button class="gpb" data-gp="${i}" title="${n}" aria-label="${n} gradient preset" style="background:linear-gradient(90deg,${c.join(",")})"></button>`).join("")+`</div>`;
 if(g.on){const f=gradInfo(g);h+=`<div class="cpk"><span class="cl">Colors</span>`+g.c.slice(0,g.n).map((c,i)=>`<input type="color" value="${c}" data-gc="${i}" aria-label="Gradient color ${i+1}">`).join("")+`<button class="btn ghost sm" data-gn="${g.n===3?2:3}">${g.n===3?"Remove 3rd color":"Add 3rd color"}</button></div>`+
  `<div class="cpk"><span class="cl">Angle</span><input type="range" min="0" max="360" step="15" value="${g.ang}" data-gang aria-label="Gradient angle"><span class="cl" data-gav>${g.ang}°</span></div>`+
  `<div class="cpk"><span class="cl">Accent</span><input type="color" value="${g.acc||f.ink}" data-gacol aria-label="Gradient accent color"><button class="btn ghost sm" data-gacc ${g.acc?"":"disabled"}>Auto</button></div>`}
 el.innerHTML=h})}
function drawThPacks(){const el=$("#thpacks");if(!el)return;if(!THPACKS.length){el.hidden=true;return}const cur=document.documentElement.dataset.theme||"light",sw=id=>SKINS.find(k=>k.id===id);el.innerHTML=THPACKS.map(k=>{const t=THEMES.find(x=>x.id===k.th),n=sw(k.nb),b=sw(k.sb),on=!UI.custom&&cur===k.th&&UI.nbt===k.nb&&UI.sbt===k.sb;return `<button class="tb ${on?"on":""}" data-tpk="${k.id}" aria-pressed="${on}"><i>${[t.v.bg,t.v.acc,n.bg,n.acc,b.bg,b.acc].map(c=>`<span style="background:${c}"></span>`).join("")}</i>${k.name}</button>`}).join("")}
function drawThemes(){drawItems();drawSkins();drawThPacks();const cur=document.documentElement.dataset.theme||"light",
 dkT=t=>t.id==="dark"||!!t.dk,
 tb=t=>{const on=!UI.custom&&t.id===cur,c=t.v?[t.v.bg,t.v.panel,t.v.acc,t.v.w[0],t.v.w[2]]:t.sw;return `<button class="tb tbx ${on?"on":""}" data-th="${t.id}" aria-pressed="${on}"><i class="tpv" style="--b:${c[0]};--p:${c[1]};--a:${c[2]}"><span class="tpb"></span><span class="tpc"></span><span class="tpa"></span><span class="tpal">${(typeof thPal==="function"?thPal(t.id):[]).map(c=>`<i style="background:${c}"></i>`).join("")}</span></i>${t.name}</button>`},
 base=THEMES.filter(t=>!t.pk&&!t.u&&t.id!=="contrast"),
 el=(id,h)=>{const e=$(id);if(e)e.innerHTML=h};
 el("#themesL",base.filter(t=>!dkT(t)).map(tb).join(""));
 el("#themesD",base.filter(dkT).map(tb).join(""));
 el("#themes",THEMES.filter(t=>t.id==="contrast"||t.u).map(tb).join("")+`<button class="tb tbx ${UI.custom?"on":""}" data-th="custom" aria-pressed="${!!UI.custom}"><i class="tpv" style="--b:${UI.bg||themeBg()};--p:var(--panel);--a:var(--acc)"><span class="tpb"></span><span class="tpc"></span><span class="tpa"></span></i>Custom</button>`)}
function setTheme(id,persist){if(THMAP[id]){id=THMAP[id];persist=true}if(!THEMES.some(t=>t.id===id))id="light";document.documentElement.dataset.theme=id;if(persist){try{localStorage.setItem("streaks-theme",id)}catch(e){}}drawThemes();applyUI();if($("#udlg").open)syncUI()}
function fontOpts(first,sel,skipKey){const op=f=>`<option value="${f[0]}" ${f[0]===sel?"selected":""}>${f[1]}</option>`;
 return `<option value="">${first}</option>`+FONTL.map(g=>{const L=g[1].filter(f=>!(skipKey&&f[0]===skipKey));return L.length?`<optgroup label="${g[0]}">${L.map(op).join("")}</optgroup>`:""}).join("")+(UI.cf.length?`<optgroup label="Your installed fonts">${UI.cf.map(n=>op([fcId(n),esc(n)])).join("")}</optgroup>`:"")}
function syncUI(){drawThemes();drawPlug();drawCC();drawBgPos();document.querySelectorAll("#udd .tb").forEach(b=>{const on=b.dataset.dd===UI.dd;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});document.querySelectorAll("#uden button").forEach(b=>b.classList.toggle("ghost",b.dataset.den!==UI.den));document.querySelectorAll("#unv button").forEach(b=>b.classList.toggle("ghost",b.dataset.nav!==UI.nav));$("#ubdg").checked=UI.badge;$("#usdt").checked=UI.sdt;$("#usc").value=UI.scale;$("#unms").value=UI.navms;document.querySelectorAll("#unbl button").forEach(b=>b.classList.toggle("ghost",b.dataset.nbl!==UI.nbl));$("#utbdg").checked=UI.tbadge;$("#utbd").value=UI.tbd;$("#utbd").disabled=!UI.tbadge;$("#utbdv").textContent=UI.tbd+(UI.tbd===1?" day":" days");$("#unmsv").textContent=UI.navms?UI.navms+" ms":"Instant";$("#uscv").textContent=UI.scale+"%";
 $("#ubg").value=UI.bg||themeBg();$("#ubgx").disabled=!UI.bg;$("#uimx").disabled=!UI.img;$("#ubl").disabled=!UI.img;$("#ubl").value=UI.blur;$("#ublv").textContent=UI.blur+"px";$("#ugl").disabled=!UI.img;$("#ugl").value=UI.glass;$("#uglv").textContent=UI.glass?UI.glass+"%":"Off";$("#udim").disabled=!UI.img;$("#udim").value=UI.dim;$("#udimv").textContent=UI.dim+"%";
 document.querySelectorAll("#uhl button").forEach(b=>b.classList.toggle("ghost",b.dataset.hl!==UI.hl));{const hn=$("#uhln");if(hn)hn.hidden=!(UI.lv&&UI.lv.habits==="min")}$("#ufh").innerHTML=fontOpts("Cursive (default)",UI.fh);$("#ufs").innerHTML=fontOpts("Same as text",UI.fs);$("#ufb").innerHTML=fontOpts("Playpen Sans (default)",UI.fb,"sans");$("#ufp").innerHTML=fontOpts("Same as text",UI.fp);$("#ufe").innerHTML=fontOpts("Same as text",UI.fe);tpSync();{const t=$("#upnt");if(t){t.value=UI.pnt;$("#upnx").style.display=UI.pnt==="off"?"none":"";$("#upnm").checked=UI.pnm;$("#upng").checked=UI.png;$("#upni").value=UI.pni;$("#upniv").textContent=UI.pni+"%";$("#upnp").value=UI.pnp;$("#upnpv").textContent=UI.pnp+"%"}}}
$("#set").innerHTML=`<span class="nw">${sv("sliders")}</span><span class="nl">Settings</span>`;
var NAVTG={full:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',icons:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>'};
function navTgSync(){const b=document.getElementById("navtg");if(!b||!NAVTG)return;const ic=UI.nav==="icons",l=ic?"Show names":"Icons only";b.innerHTML=`<span class="nw">${NAVTG[ic?"icons":"full"]}</span>`;b.dataset.tip=l;b.setAttribute("aria-label",ic?"Show icons and names":"Show icons only");b.setAttribute("aria-pressed",ic)}
$("#navtg").onclick=()=>{const a=document.querySelector("aside"),r=document.documentElement,
 go=()=>{UI.nav=UI.nav==="icons"?"full":"icons";tipHide();applyUI();saveUI();syncUI();navTgSync()};
 if(!a||a._mv||innerWidth<=600||!UI.navms||(matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches))return go();
 const D=UI.navms,w0=a.getBoundingClientRect().width;a._mv=1;r.style.setProperty("--navms",D+"ms");r.classList.add("navmv");go();
 const w1=a.getBoundingClientRect().width;
 if(Math.abs(w1-w0)<2){a._mv=0;r.classList.remove("navmv");return}
 let done=0;const end=()=>{if(done)return;done=1;a.style.removeProperty("transition");a.style.removeProperty("width");a._mv=0;r.classList.remove("navmv")};
 a.style.transition="none";a.style.width=w0+"px";void a.offsetWidth;
 a.style.transition="width "+D+"ms cubic-bezier(.4,0,.2,1)";a.style.width=w1+"px";
 a.addEventListener("transitionend",e=>{if(e.target===a&&e.propertyName==="width")end()});setTimeout(end,D+120)};
navTgSync();
function sdtTick(){const n=new Date(),tz=(Intl.DateTimeFormat().resolvedOptions().timeZone||"").replace(/_/g," ");
 $("#sdtt").textContent=n.toLocaleTimeString([],{hour:"numeric",minute:"2-digit",second:"2-digit"});$("#sdtd").textContent=n.toLocaleDateString([],{weekday:"long",year:"numeric",month:"long",day:"numeric"})+(tz?" · "+tz:"");
 {const a=$("#adi");if(a){const tx=n.toLocaleDateString([],{weekday:"long",year:"numeric",month:"long",day:"numeric"})+" · "+n.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});a.dataset.tip=tx;a.setAttribute("aria-label",tx);const tp=$("#tip");if(tp&&!tp.hidden&&a.matches(":hover"))tp.textContent=tx}}
 $("#adtt").textContent=n.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});$("#adtd").textContent=n.toLocaleDateString([],{weekday:"short",month:"short",day:"numeric"})}
sdtTick();setInterval(sdtTick,1000);
function openSettings(id){sdtTick();syncUI();drawThemes();drawPacks();if(!$("#udlg").open)$("#udlg").showModal();const t=id&&document.getElementById(id),sec=t&&t.closest("#sbody section");secShow(sec?sec.id:"sec-dash");if(t&&t!==sec)$("#sbody").scrollTop=Math.max(0,t.offsetTop-4)}
/* settings: theme sub-tabs */
(()=>{const lkShow=id=>{const t=document.getElementById("lkt");if(!t)return;t.querySelectorAll("[data-lk]").forEach(b=>{const on=b.dataset.lk===id;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});document.querySelectorAll("#sec-look .lkp").forEach(p=>p.classList.toggle("on",p.id===id));try{sessionStorage.setItem("streaks-lk",id)}catch(e){}};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#lkt [data-lk]");if(b)lkShow(b.dataset.lk)});
document.addEventListener("keydown",e=>{const b=e.target.closest&&e.target.closest("#lkt [data-lk]");if(!b||!["ArrowRight","ArrowLeft"].includes(e.key))return;const all=[...document.querySelectorAll("#lkt [data-lk]")],i=all.indexOf(b),n=all[(i+(e.key==="ArrowRight"?1:-1)+all.length)%all.length];e.preventDefault();n.focus();lkShow(n.dataset.lk)});
try{const v=sessionStorage.getItem("streaks-lk");if(v&&document.getElementById(v))lkShow(v)}catch(e){}
const _os=window.openSettings||openSettings;window.openSettings=function(id){const t=id&&document.getElementById(id),p=t&&t.closest&&t.closest("#sec-look .lkp");if(p){lkShow(p.id);const d=t.closest("details");if(d)d.open=true}return _os.apply(this,arguments)}})();
$("#set").onclick=()=>openSettings();
$("#ufpr").onclick=e=>{const b=e.target.closest("[data-fp]"),L=window.obFP&&window.obFP[b&&b.dataset.fp];if(!L)return;UI.off=PLUG.map(p=>p[0]).filter(x=>L.indexOf(x)<0);saveUI();applyPlugins();drawPlug();render()};
$("#uplg").onclick=e=>{const b=e.target.closest("[data-pl]");if(!b)return;const id=b.dataset.pl;UI.off=plug(id)?UI.off.concat(id):UI.off.filter(x=>x!==id);saveUI();applyPlugins();drawPlug();render()};
$("#udd").onclick=e=>{const b=e.target.closest("[data-dd]");if(!b)return;UI.dd=b.dataset.dd;saveUI();syncUI();if(view==="dash")render()};
document.addEventListener("click",e=>{const b=e.target.closest("[data-hlset]");if(!b||view!=="habits")return;if(UI.lv&&UI.lv.habits==="min"&&b.dataset.hlset==="detailed")UI.lv.habits="std";UI.hl=b.dataset.hlset==="compact"?"compact":"detailed";hpg=0;saveUI();syncUI();if(window.drawLv)window.drawLv();render()});
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-hldd]");document.querySelectorAll(".hldd.open").forEach(x=>{if(!t||!x.contains(t)){x.classList.remove("open");const b=x.querySelector("[data-hldd]");if(b)b.setAttribute("aria-expanded","false")}});if(t){const w=t.closest(".hldd");w.classList.toggle("open");t.setAttribute("aria-expanded",w.classList.contains("open"))}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".hldd.open").forEach(x=>{x.classList.remove("open");const b=x.querySelector("[data-hldd]");if(b){b.setAttribute("aria-expanded","false");b.focus()}})});
$("#uhl").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(UI.lv&&UI.lv.habits==="min"&&b.dataset.hl==="detailed")UI.lv.habits="std";UI.hl=b.dataset.hl==="compact"?"compact":"detailed";saveUI();syncUI();if(window.drawLv)window.drawLv();if(view==="habits")render()};
function secPick(nav,body,id){body.querySelectorAll("section").forEach(x=>x.classList.toggle("on",x.id===id));nav.querySelectorAll("button").forEach(b=>b.classList.toggle("on",(b.dataset.sec||b.dataset.psec)===id));body.scrollTop=0}
const secShow=id=>secPick($("#snav"),$("#sbody"),id);

$("#snav").onclick=e=>{const n=e.target.closest("[data-sec]");if(n)secShow(n.dataset.sec)};
/* mobile settings: list <-> full page */
(()=>{const mq=matchMedia("(max-width:640px)"),d=$("#udlg"),h=$("#sh2"),bk=$("#sback");
const IC={"sec-dash":"home","sec-look":"palette","sec-layout":"grid","sec-type":"pen","sec-planner":"today","sec-notebook":"pen","sec-adhd":"brain","sec-stickers":"sticker","sec-sounds":"headphones","sec-packs":"gift","sec-data":"pie","sec-legal":"lock"};
const KW={"sec-notebook":"notebook overview journal notes docs cards columns 1 2 3 4 5 flexible auto in a row layout full width","sec-dash":"quick setup dashboard style analytics labels features priorities difficulty","sec-look":"theme colors presets navbar sidebar background image gradient dark light","sec-layout":"spacing density compact gui scale sidebar date time collapse speed tasks badge navigation icons","sec-type":"fonts heading text size line height letter spacing weight typography","sec-planner":"notebook paper image strip accent font margin grain cover leather binding rings ring binder yarn spine month bookmarks tabs","sec-adhd":"calm view quick capture reminders notifications morning afternoon evening","sec-stickers":"add stickers categories favorites gif","sec-sounds":"timer sounds add sound rename delete volume pitch","sec-packs":"habit goal packs bundles","sec-data":"backup restore export import pair device qr transfer google drive cloud storage pictures csv demo data reset","sec-legal":"privacy terms policy"};
const E=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ttl=b=>{const t=b.querySelector(".tt");return(t?t.textContent:b.textContent).trim()};
const decorate=()=>document.querySelectorAll("#snav [data-sec]").forEach(b=>{if(b.querySelector(".tt"))return;const t=b.textContent.trim();b.textContent="";
 const i=document.createElement("span");i.className="si";i.setAttribute("aria-hidden","true");try{i.innerHTML=sv(IC[b.dataset.sec]||"sliders",21,1.9)}catch(e){}
 const x=document.createElement("span");x.className="tt";x.textContent=t;b.append(i,x)});
decorate();
const sm=$("#smob");
sm.innerHTML='<label class="smq"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" id="smq" placeholder="Search settings" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Search settings"></label><div class="nores" id="smno" hidden>No settings found</div>';
const q=$("#smq"),no=$("#smno");
const filt=()=>{decorate();const w=q.value.toLowerCase().split(/\s+/).filter(Boolean);let n=0;
 document.querySelectorAll("#snav [data-sec]").forEach(b=>{const hay=(ttl(b)+" "+(KW[b.dataset.sec]||"")).toLowerCase(),ok=w.every(x=>hay.includes(x));b.classList.toggle("sx-h",!ok);if(ok)n++});no.hidden=n>0};
q.addEventListener("input",filt);
q.addEventListener("keydown",e=>{if(e.key==="Enter"){const b=document.querySelector("#snav [data-sec]:not(.sx-h)");if(b){q.blur();b.click()}}});
const mode=m=>{d.dataset.m=m;if(m==="list")filt();
 if(m==="page"){const b=$("#snav button.on");h.textContent=b?ttl(b):"Settings";bk.setAttribute("aria-label","Back to settings")}else{h.textContent="Settings";bk.setAttribute("aria-label","Close settings")}
 $("#sbody").scrollTop=0;const mn=document.querySelector("#udlg .smain");if(mn)mn.scrollTop=0};
d.dataset.m="list";
$("#snav").addEventListener("click",e=>{if(mq.matches&&e.target.closest("[data-sec]"))mode("page")});
bk.onclick=()=>{if(d.dataset.m==="page")mode("list");else d.close()};
d.addEventListener("cancel",e=>{if(mq.matches&&d.dataset.m==="page"){e.preventDefault();mode("list")}});
const _o=window.openSettings;window.openSettings=function(id){const r=_o.apply(this,arguments);if(mq.matches){q.value="";mode(id?"page":"list")}return r}})();
$("#pnav").onclick=e=>{const n=e.target.closest("[data-psec]");if(n)secPick($("#pnav"),$("#pbody"),n.dataset.psec)};
{const _op=openProf;openProf=function(){const r=_op.apply(this,arguments);secPick($("#pnav"),$("#pbody"),"psec-id");return r}}
[["nbt","#nbth"],["sbt","#sbth"]].forEach(([key,sel])=>{$(sel).onclick=e=>{const b=e.target.closest("[data-sk]");if(!b)return;UI[key]=b.dataset.sk;saveUI();applyUI();drawSkins()}});
[["nbc","#nbitc"],["sbc","#sbitc"]].forEach(([key,sel])=>{const el=$(sel);
 el.addEventListener("input",e=>{const t=e.target;if(t.dataset.ci===undefined)return;UI[key][t.dataset.m][+t.dataset.ci]=t.value;saveUI();applyUI()});
 el.addEventListener("click",e=>{const b=e.target.closest("[data-cr]");if(!b)return;UI[key][b.dataset.cr]=(b.dataset.cr==="rb"?RB:ALT).slice();saveUI();applyUI();drawItems()})});
[["nbg","#nbgr"],["sbg","#sbgr"]].forEach(([k,sel])=>{const el=$(sel),commit=()=>{saveUI();applyUI()};
 el.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const G=UI[k];
  if(b.dataset.gon!==undefined)G.on=b.dataset.gon==="1";
  else if(b.dataset.gp!==undefined){const p=GP[+b.dataset.gp][1];G.c=p.concat(G.c.slice(p.length));G.n=p.length;G.on=true;G.acc=""}
  else if(b.dataset.gn!==undefined)G.n=+b.dataset.gn===3?3:2;
  else if(b.dataset.gacc!==undefined)G.acc="";
  else return;
  commit();drawGrad()});
 el.addEventListener("input",e=>{const t=e.target,G=UI[k];
  if(t.dataset.gc!==undefined)G.c[+t.dataset.gc]=t.value;
  else if(t.dataset.gacol!==undefined){G.acc=t.value;const a=el.querySelector("[data-gacc]");if(a)a.disabled=false}
  else if(t.dataset.gang!==undefined){G.ang=+t.value;const v=el.querySelector("[data-gav]");if(v)v.textContent=G.ang+"°"}
  else return;
  commit()})});
[["nbi","#nbit"],["sbi","#sbit"]].forEach(([key,sel])=>{$(sel).onclick=e=>{const b=e.target.closest("[data-it]");if(!b)return;UI[key]=b.dataset.it;saveUI();applyUI();drawItems()}});
$("#thpacks").onclick=e=>{const b=e.target.closest("[data-tpk]");if(!b)return;const k=THPACKS.find(x=>x.id===b.dataset.tpk);if(!k)return;UI.custom=false;UI.nbt=k.nb;UI.sbt=k.sb;saveUI();setTheme(k.th,true)};
["#themesL","#themesD","#themes"].forEach(q=>{const e0=$(q);if(e0)e0.onclick=e=>{const b=e.target.closest("[data-th]");if(!b)return;if(b.dataset.th==="custom"){UI.custom=true;saveUI();applyUI();drawThemes();syncUI();return}if(UI.custom){UI.custom=false;saveUI()}setTheme(b.dataset.th,true)};})
$("#ubg").oninput=e=>{UI.bg=e.target.value;UI.custom=true;applyUI();drawThemes();saveUI();$("#ubgx").disabled=false};
$("#ubgx").onclick=()=>{UI.bg="";if(!UI.img)UI.custom=false;applyUI();saveUI();syncUI()};
$("#udim").oninput=e=>{UI.dim=+e.target.value;UI.custom=true;applyUI();drawThemes();saveUI();$("#udimv").textContent=UI.dim+"%"};
$("#ubl").oninput=e=>{UI.blur=+e.target.value;applyUI();saveUI();$("#ublv").textContent=UI.blur+"px"};
$("#ugl").oninput=e=>{UI.glass=+e.target.value;applyUI();saveUI();$("#uglv").textContent=UI.glass?UI.glass+"%":"Off"};
$("#uimx").onclick=()=>{UI.img="";if(!UI.bg)UI.custom=false;applyUI();saveUI();syncUI()};
$("#uimg").onclick=()=>$("#uimf").click();
$("#uimf").onchange=e=>{const f=e.target.files[0];e.target.value="";if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{if(!im.width||!im.height)return uiAlert("That image could not be used.");const k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);const prev=UI.img;UI.img=c.toDataURL("image/jpeg",.78);UI.custom=true;if(!saveUI()){UI.img=prev;saveUI();return uiAlert("That image is too large to store in this browser. Try a smaller one.")}applyUI();syncUI()};im.onerror=()=>uiAlert("That file is not a usable image.");im.src=r.result};r.readAsDataURL(f)};
$("#upnt").onchange=e=>{UI.pnt=e.target.value;applyUI();saveUI();syncUI()};
$("#upnm").onchange=e=>{UI.pnm=e.target.checked;applyUI();saveUI()};
$("#upng").onchange=e=>{UI.png=e.target.checked;applyUI();saveUI()};
$("#upni").oninput=e=>{UI.pni=+e.target.value;$("#upniv").textContent=UI.pni+"%";applyUI();saveUI()};
$("#upnp").oninput=e=>{UI.pnp=+e.target.value;$("#upnpv").textContent=UI.pnp+"%";applyUI();saveUI()};
["ufh","ufs","ufb","ufp","ufe"].forEach(id=>{$("#"+id).onchange=e=>{UI[id.slice(1)]=e.target.value;applyUI();saveUI();tpSync()}});
const TPK=["fh","fs","fb","fp","fe","tsz","hsz","lh","ls","fw","hw"];
function tpSync(){const g=$("#tpg");if(!g)return;
 g.innerHTML=FPRESET.map(p=>`<button type="button" data-tpre="${p.id}" aria-pressed="${TPK.every(k=>String(UI[k])===String(p.v[k]))}"><b>${p.n}</b><small>${p.d}</small></button>`).join("");
 [["tsz",v=>v+"%"],["hsz",v=>v+"%"],["lh",v=>(v/100).toFixed(2)],["ls",v=>(v/1000).toFixed(3)+" em"]].forEach(([k,f])=>{const r=$("#u"+k),o=$("#u"+k+"v");if(r){r.value=UI[k];o.textContent=f(UI[k])}});
 $("#ufw").value=UI.fw;$("#uhw").value=UI.hw;
 $("#tcf").innerHTML=UI.cf.map((n,i)=>`<span class="tcc">${esc(n)}<button type="button" data-tcx="${i}" aria-label="Remove ${esc(n)}" title="Remove">&times;</button></span>`).join("")}
$("#tpg").onclick=e=>{const b=e.target.closest("[data-tpre]"),p=b&&FPRESET.find(x=>x.id===b.dataset.tpre);if(!p)return;Object.assign(UI,p.v);applyUI();saveUI();syncUI()};
["tsz","hsz","lh","ls"].forEach(k=>{$("#u"+k).oninput=e=>{UI[k]=+e.target.value;applyUI();saveUI();tpSync()}});
$("#ufw").onchange=e=>{UI.fw=+e.target.value;applyUI();saveUI();tpSync()};$("#uhw").onchange=e=>{UI.hw=+e.target.value;applyUI();saveUI();tpSync()};
function tcAdd(){const n=fcName($("#tfn").value),er=$("#tce");er.textContent="";if(!n)return;
 if(UI.cf.some(x=>x.toLowerCase()===n.toLowerCase())){er.textContent="That font is already in your list.";return}
 if(UI.cf.length>=8){er.textContent="You can add up to 8. Remove one first.";return}
 let ok=true;try{ok=!document.fonts||!document.fonts.check||document.fonts.check('16px "'+n+'"')}catch(x){}
 UI.cf.push(n);fcSync(UI.cf);$("#tfn").value="";saveUI();syncUI();
 if(!ok)er.textContent="Added. Your browser can’t confirm “"+n+"” is installed, so check the preview. If it looks the same as the default, the font isn’t on this device."}
$("#tca").onclick=tcAdd;$("#tfn").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();tcAdd()}};
$("#tcf").onclick=e=>{const b=e.target.closest("[data-tcx]");if(!b)return;const n=UI.cf[+b.dataset.tcx],id=fcId(n);UI.cf.splice(+b.dataset.tcx,1);["fh","fs","fb","fp","fe"].forEach(k=>{if(UI[k]===id)UI[k]=""});fcSync(UI.cf);applyUI();saveUI();syncUI()};
$("#tpr0").onclick=()=>{Object.assign(UI,FPRESET[0].v);applyUI();saveUI();syncUI()};
$("#uden").onclick=e=>{const b=e.target.closest("button");if(!b)return;UI.den=b.dataset.den;applyUI();saveUI();syncUI()};
$("#unbl").onclick=e=>{const b=e.target.closest("[data-nbl]");if(!b)return;UI.nbl=b.dataset.nbl;applyUI();saveUI();syncUI();tipHide()};
$("#unms").oninput=e=>{UI.navms=+e.target.value;saveUI();syncUI()};
$("#usc").oninput=e=>{UI.scale=+e.target.value;applyUI();saveUI();syncUI()};
$("#urs").onclick=()=>{Object.assign(UI,{ip:{x:50,y:50,z:100},cc:{},custom:false,den:"comfortable",scale:100,bg:"",img:"",dim:40,blur:0,glass:0,hl:"detailed",fh:"",fs:"",fb:"",fp:"",fe:"",tsz:100,hsz:100,lh:155,ls:0,fw:400,hw:700,nav:"full",navms:180,nbl:"full",badge:true,sdt:true,tbadge:true,tbd:2});applyUI();saveUI();syncUI()};
/* ---- Background image position: drag the preview, or use the sliders ---- */
function ipGeom(){const el=$("#pgl");if(!pgDim||!el)return null;const W=el.offsetWidth||innerWidth,H=el.offsetHeight||innerHeight,sc=Math.max(W/pgDim[0],H/pgDim[1])*UI.ip.z/100;return{W,H,iw:pgDim[0]*sc,ih:pgDim[1]*sc}}
function ipUpdate(){const ip=UI.ip,v=$("#ipv"),g=ipGeom();
 if(v&&g){const k=v.clientWidth/g.W;v.style.backgroundSize=(g.iw*k).toFixed(1)+"px "+(g.ih*k).toFixed(1)+"px";v.style.backgroundPosition=ip.x+"% "+ip.y+"%"}
 [["ipx",ip.x,"%"],["ipy",ip.y,"%"],["ipz",ip.z,"%"]].forEach(([id,val,u])=>{const i=$("#"+id),o=$("#"+id+"v");if(i&&+i.value!==val)i.value=val;if(o)o.textContent=Math.round(val)+u});
 const r=$("#ipr");if(r)r.disabled=ip.x===50&&ip.y===50&&ip.z===100}
function ipSet(o){const c=(v,a,b)=>Math.min(b,Math.max(a,Math.round(v)));if(o.x!=null)UI.ip.x=c(o.x,0,100);if(o.y!=null)UI.ip.y=c(o.y,0,100);if(o.z!=null)UI.ip.z=c(o.z,100,300);pgFit();ipUpdate();clearTimeout(ipT);ipT=setTimeout(saveUI,200)}
function drawBgPos(){const el=$("#uip");if(!el)return;
 if(!UI.img){el.innerHTML=`<p class="mini" style="padding:0">Choose an image to position it. You can then drag it, zoom in and move it to show the part you like.</p>`;return}
 const sl=(id,l,mn,mx)=>`<label for="${id}" style="margin-top:10px">${l}: <span id="${id}v"></span></label><input type="range" id="${id}" min="${mn}" max="${mx}" step="1" style="width:100%;accent-color:var(--acc)">`;
 el.innerHTML=`<div class="ipv" id="ipv" role="img" aria-label="Preview of the background. Drag to reposition." style="touch-action:none;cursor:grab;width:100%;max-width:340px;aspect-ratio:${innerWidth}/${innerHeight};border:1px solid var(--line);border-radius:10px;background-repeat:no-repeat;background-color:var(--cell)"></div><p class="mini" style="padding:6px 0 0">Drag the preview to move the image. Zoom in to move it in both directions.</p>`+sl("ipz","Zoom",100,300)+sl("ipx","Horizontal",0,100)+sl("ipy","Vertical",0,100)+`<div style="margin-top:10px"><button type="button" class="btn ghost sm" id="ipr">Reset position</button></div>`;
 $("#ipv").style.backgroundImage=`url("${UI.img}")`;
 pgMeasure(ipUpdate)}
document.addEventListener("input",e=>{const i=e.target;if(!i.id||!/^ip[xyz]$/.test(i.id))return;ipSet({[i.id.slice(2)]:+i.value})});
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#ipr")){UI.ip=ipDef();pgFit();ipUpdate();saveUI()}});
{let d=null;
 document.addEventListener("pointerdown",e=>{const v=e.target.closest&&e.target.closest("#ipv");if(!v)return;const g=ipGeom();if(!g)return;d={sx:e.clientX,sy:e.clientY,x:UI.ip.x,y:UI.ip.y,g,k:v.clientWidth/g.W};v.setPointerCapture(e.pointerId);v.style.cursor="grabbing";e.preventDefault()});
 document.addEventListener("pointermove",e=>{if(!d)return;const dx=(e.clientX-d.sx)/d.k,dy=(e.clientY-d.sy)/d.k,o={};if(Math.abs(d.g.W-d.g.iw)>1)o.x=d.x+dx/(d.g.W-d.g.iw)*100;if(Math.abs(d.g.H-d.g.ih)>1)o.y=d.y+dy/(d.g.H-d.g.ih)*100;ipSet(o)});
 const end=()=>{if(!d)return;d=null;const v=$("#ipv");if(v)v.style.cursor="grab"};
 document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end)}
/* ---- Theme color editor: per-theme overrides of the core colors ---- */
let ccT=0;
function ccApply(){applyUI();clearTimeout(ccT);ccT=setTimeout(saveUI,250);ccRefresh()}
function ccSet(k,v){const t=ccTheme();UI.cc=UI.cc||{};(UI.cc[t]=UI.cc[t]||{})[k]=v;ccApply()}
function ccClear(k){const t=ccTheme(),o=(UI.cc||{})[t];if(!o)return;delete o[k];if(!Object.keys(o).length)delete UI.cc[t];ccApply()}
function ccPalette(){const cs=getComputedStyle(document.documentElement),p={};CCK.forEach(([,k,v])=>{p[k]=ccHex(cs.getPropertyValue(v))});return p}
function ccRefresh(){const th=ccTheme(),o=(UI.cc||{})[th]||{},cs=getComputedStyle(document.documentElement);
 CCK.forEach(([,k,v])=>{const hx=ccHex(cs.getPropertyValue(v))||"#000000",c=document.querySelector(`[data-cc="${k}"]`),t=document.querySelector(`[data-cch="${k}"]`),x=document.querySelector(`[data-ccx="${k}"]`);if(c&&c.value!==hx)c.value=hx;if(t&&document.activeElement!==t)t.value=hx;if(x)x.disabled=!o[k]});
 const n=Object.keys(o).length,nn=$("#ccn");if(nn)nn.textContent=n?n+(n===1?" color customized":" colors customized"):"Using the theme’s colors";
 const rs=$("#ccrs");if(rs)rs.disabled=!n;
 const g=k=>ccHex(cs.getPropertyValue("--"+k))||"#000000",cr=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)},
  C=[["Text on cards",g("ink"),g("panel"),4.5],["Muted text on cards",g("mute"),g("panel"),4.5],["Text on accent buttons",g("onacc"),g("acc"),4.5],["Accent on cards",g("acc"),g("panel"),3]].map(([l,a,b,m])=>({l,r:cr(a,b),m})),
  bad=C.filter(x=>x.r<x.m),w=$("#ccw");
 if(w){w.classList.toggle("bad",!!bad.length);w.textContent=bad.length?"Hard to read: "+bad.map(x=>x.l.toLowerCase()+" ("+x.r.toFixed(1)+":1)").join(", ")+". Aim for at least 4.5:1 for text.":"Contrast looks good ("+C.map(x=>x.r.toFixed(1)+":1").join(", ")+")."}}
function drawCC(){const el=$("#cce");if(!el)return;const th=ccTheme(),t=THEMES.find(x=>x.id===th);
 let h=`<div class="ccb"><b>${esc(t?t.name:th)}</b><span class="mini" id="ccn" style="padding:0"></span></div><p class="mini" style="padding:2px 0 8px">Changes apply live. They are saved for this theme only, so Light and Dark each keep their own colors.</p>`+
 `<div class="ccpv" aria-hidden="true"><div class="ccpc"><b>Today’s habits</b><div class="ccpb"><i></i></div><div class="ccpr"><span class="ccpk on"></span>Read for 20 minutes</div><div class="ccpr"><span class="ccpk"></span><span class="ccpm">Walk outside · muted text</span></div><div class="ccpw"><i style="background:var(--w0)"></i><i style="background:var(--w1)"></i><i style="background:var(--w2)"></i><i style="background:var(--w3)"></i><i style="background:var(--w4)"></i></div><div class="ccpa"><button type="button" class="ccpbtn" tabindex="-1">Accent button</button><span class="ccpt">Accent tint</span></div></div></div>`;
 [...new Set(CCK.map(k=>k[0]))].forEach(g=>{h+=`<div class="ccg"><h4>${g}</h4>`+CCK.filter(k=>k[0]===g).map(([,k,v,l,d])=>`<div class="ccr"><div class="cct"><b>${l}</b><small>${d}</small></div><input type="color" data-cc="${k}" aria-label="${l}"><input type="text" class="cch" data-cch="${k}" maxlength="7" spellcheck="false" autocomplete="off" aria-label="${l} hex code"><button type="button" class="btn ghost sm" data-ccx="${k}" aria-label="Reset ${l}">Reset</button></div>`).join("")+`</div>`});
 h+=`<div id="ccw" class="ccw mini" role="status" style="padding:8px 10px"></div><div class="row wrap" style="gap:8px;margin-top:10px"><button type="button" class="btn ghost sm" id="ccrs">Reset all colors</button><button type="button" class="btn ghost sm" id="cccp">Copy palette</button><button type="button" class="btn ghost sm" id="ccim">Paste palette</button></div>`+
 `<div class="ccg"><h4>Saved themes</h4><p class="mini" style="padding:0 0 8px">Save the colors you see right now as a theme with a name. It then appears in the Theme list above.</p><div class="row wrap" style="gap:8px"><button type="button" class="btn sm" id="stsv">Save as new theme</button>${stCur()?'<button type="button" class="btn ghost sm" id="stup">Update this theme</button><button type="button" class="btn ghost sm" id="stren">Rename</button><button type="button" class="btn ghost sm" id="stdel">Delete</button>':""}</div><div class="row wrap" style="gap:8px;margin-top:8px"><button type="button" class="btn ghost sm" id="stexp">Export this theme</button>${UI.st.length?'<button type="button" class="btn ghost sm" id="stexa">Export all saved</button>':""}<button type="button" class="btn ghost sm" id="stimp">Import themes</button><input type="file" id="stimf" accept=".json,application/json" hidden></div><p class="mini" style="padding:6px 0 0">Export saves a small .json file. Import adds its themes to your saved list.</p></div>`;
 el.innerHTML=h;ccRefresh()}
$("#cce").addEventListener("input",e=>{const c=e.target.closest("[data-cc]");if(c)ccSet(c.dataset.cc,c.value)});
$("#cce").addEventListener("change",e=>{const t=e.target.closest("[data-cch]");if(!t)return;const v=t.value.trim(),hx=ccHex(v[0]==="#"?v:"#"+v);if(hx&&/^#?[0-9a-f]{3}([0-9a-f]{3})?$/i.test(v))ccSet(t.dataset.cch,hx);else ccRefresh()});
const stCur=()=>UI.st.find(o=>o.id===ccTheme());
function stNewId(){let id;do{id="u_"+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36)}while(UI.st.some(o=>o.id===id)||THEMES.some(t=>t.id===id));return id}
function stFile(list,name){dl(new Blob([JSON.stringify({app:"streaks",type:"themes",version:1,exported_at:new Date().toISOString(),themes:list},null,1)],{type:"application/json"}),name)}
const stSlug=n=>(n||"theme").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,30)||"theme";
$("#cce").addEventListener("click",e=>{
 if(e.target.closest("#stexp")){const t=THEMES.find(x=>x.id===ccTheme()),c=stCur(),n=(c?c.name:t&&t.name)||"Theme",pal=ccPalette(),col={};STK.forEach(k=>{col[k]=/^#[0-9a-f]{6}$/i.test(pal[k])?pal[k]:"#000000"});stFile([{name:n,colors:col}],"streaks-theme-"+stSlug(n)+".json");return}
 if(e.target.closest("#stexa")){if(!UI.st.length)return;stFile(UI.st.map(o=>({name:o.name,colors:Object.assign({},o.c)})),"streaks-themes-"+TODAY+".json");return}
 if(e.target.closest("#stimp")){const f=$("#stimf");if(f)f.click()}});
$("#cce").addEventListener("change",async e=>{const f=e.target.closest("#stimf");if(!f)return;const file=f.files[0];f.value="";if(!file)return;
 if(file.size>1e6)return uiAlert("That file is too large to be a theme file.","Couldn’t import");
 let q;try{q=JSON.parse(await file.text())}catch(x){return uiAlert("That file couldn’t be read. Choose a .json file exported from Streaks.","Couldn’t import")}
 const list=q&&q.app==="streaks"&&q.type==="themes"&&Array.isArray(q.themes)?q.themes.slice(0,100):null;
 if(!list)return uiAlert("That isn’t a Streaks theme file.","Couldn’t import");
 let{add,dup,bad,over,last}=stAdd(list);
 if(!add&&dup&&list.length===1){const m=stFind(list[0]);if(m){UI.custom=false;setTheme(m.id,true);saveUI();return uiAlert("That theme was already saved, so it is now applied.","Theme applied")}}
 if(add){stSync();if(add===1&&last){UI.custom=false;setTheme(last.id,true)}else{drawThemes();drawCC()}stSave()}
 const bits=[];if(dup)bits.push(dup+" already saved");if(bad)bits.push(bad+" invalid");if(over)bits.push(over+" skipped (limit of 50)");
 uiAlert(add?"Added "+add+(add===1?" theme":" themes")+(bits.length?". "+bits.join(", ")+".":"."):"Nothing was added"+(bits.length?": "+bits.join(", ")+".":"."),add?"Themes imported":"Nothing imported")});
/* Adds themes from a list of {name,colors} to the saved themes. Skips copies, invalid entries and anything past the limit of 50. Used by theme files and by full backups. */
function stAdd(list){let add=0,dup=0,bad=0,over=0,last=null;
 (Array.isArray(list)?list.slice(0,100):[]).forEach(t=>{const name=t&&typeof t.name==="string"?t.name.trim().slice(0,30):"",c={};let ok=!!name&&t.colors&&typeof t.colors==="object";
  if(ok)for(const k of STK){const v=t.colors[k];if(typeof v!=="string"||!/^#[0-9a-f]{6}$/i.test(v)){ok=false;break}c[k]=v.toLowerCase()}
  if(!ok){bad++;return}
  if(UI.st.some(o=>o.name===name&&STK.every(k=>o.c[k]===c[k]))){dup++;return}
  if(UI.st.length>=50){over++;return}
  const o={id:stNewId(),name,c};UI.st.push(o);last=o;add++});
 return{add,dup,bad,over,last}}
const stList=()=>UI.st.map(o=>({name:o.name,colors:Object.assign({},o.c)}));
/* the saved theme with this name and these colors, if there is one */
function stFind(t){const n=t&&typeof t.name==="string"?t.name.trim().slice(0,30):"",c=t&&(t.colors||t.c);if(!n||!c||typeof c!=="object")return null;
 return UI.st.find(o=>o.name===n&&STK.every(k=>typeof c[k]==="string"&&c[k].toLowerCase()===o.c[k]))||null}
/* which theme is on screen, with its color tweaks and custom background, so a full backup can bring the look back */
function stLookGet(){const id=ccTheme(),c=stCur(),cc=(UI.cc||{})[id];
 return{theme:id,saved:c?{name:c.name,colors:Object.assign({},c.c)}:null,cc:cc&&typeof cc==="object"?Object.assign({},cc):null,custom:!!UI.custom,bg:UI.bg||""}}
function stLookSet(a){if(!a||typeof a!=="object")return;const hx=v=>typeof v==="string"&&/^#[0-9a-f]{6}$/i.test(v);
 let id=typeof a.theme==="string"?a.theme:"";
 if(a.saved){const m=stFind(a.saved);if(m)id=m.id}
 if(!THEMES.some(x=>x.id===id))return;
 if(a.cc&&typeof a.cc==="object"){const o={};STK.forEach(k=>{if(hx(a.cc[k]))o[k]=a.cc[k].toLowerCase()});UI.cc=UI.cc||{};if(Object.keys(o).length)UI.cc[id]=o;else delete UI.cc[id]}
 UI.custom=!!a.custom&&(hx(a.bg)||!!UI.img);UI.bg=UI.custom&&hx(a.bg)?a.bg.toLowerCase():UI.custom?UI.bg:"";
 setTheme(id,true);saveUI()}
function stSave(){try{if(!saveUI())throw 0}catch(e){uiAlert("Could not save the theme. Browser storage may be full.","Storage full")}}
$("#cce").addEventListener("click",async e=>{
 if(e.target.closest("#stsv")){if(UI.st.length>=50){uiAlert("You can save up to 50 themes. Delete one first.","Limit reached");return}
  const n=(prompt("Name your theme:","My theme")||"").trim().slice(0,30);if(!n)return;
  const c={},pal=ccPalette();STK.forEach(k=>{c[k]=/^#[0-9a-f]{6}$/i.test(pal[k])?pal[k]:"#000000"});
  const id="u_"+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);
  UI.st.push({id,name:n,c});stSync();UI.custom=false;setTheme(id,true);stSave();return}
 const cur=stCur();
 if(cur&&e.target.closest("#stup")){const pal=ccPalette();STK.forEach(k=>{if(/^#[0-9a-f]{6}$/i.test(pal[k]))cur.c[k]=pal[k]});delete UI.cc[cur.id];stSync();applyUI();stSave();drawThemes();ccRefresh();uiAlert("Saved the current colors to “"+cur.name+"”.","Theme updated");return}
 if(cur&&e.target.closest("#stren")){const n=(prompt("Rename theme:",cur.name)||"").trim().slice(0,30);if(!n)return;cur.name=n;stSync();stSave();drawThemes();drawCC();return}
 if(cur&&e.target.closest("#stdel")){if(!await uiConfirm("Delete the saved theme “"+cur.name+"”?"))return;
  UI.st=UI.st.filter(o=>o!==cur);delete UI.cc[cur.id];stSync();setTheme("light",true);stSave();return}
});
$("#cce").addEventListener("click",e=>{const x=e.target.closest("[data-ccx]");if(x){ccClear(x.dataset.ccx);return}
 if(e.target.closest("#ccrs")){delete UI.cc[ccTheme()];ccApply();return}
 if(e.target.closest("#cccp")){const txt=JSON.stringify(ccPalette());if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(()=>uiAlert("Palette copied. Use Paste palette on any theme to apply it.","Copied")).catch(()=>prompt("Copy this palette:",txt));else prompt("Copy this palette:",txt);return}
 if(e.target.closest("#ccim")){const txt=prompt("Paste a palette copied with Copy palette:");if(!txt)return;try{const q=JSON.parse(txt),o={};CCK.forEach(([,k])=>{if(typeof q[k]==="string"&&/^#[0-9a-f]{6}$/i.test(q[k]))o[k]=q[k].toLowerCase()});if(!Object.keys(o).length)throw 0;UI.cc[ccTheme()]=o;ccApply()}catch(err){uiAlert("That is not a palette copied from this screen.","Not a valid palette")}}});
$("#ux").onclick=()=>$("#udlg").close();
$("#udlg").addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-a=\"demo\"],[data-a=\"democlr\"]");if(!b)return;e.preventDefault();if(b.dataset.a==="demo")demo();else clearDemo()});
if(!(window.CSS&&CSS.supports&&CSS.supports("zoom","1.5"))){$("#usc").disabled=true;$("#uswarn").style.display=""}
applyUI();

const COLS=[["todo","To do"],["doing","In progress"],["done","Done"]];
const PRI={high:3,med:2,low:1},PL={high:"High",med:"Medium",low:"Low"},ci=c=>COLS.findIndex(x=>x[0]===c);
const cDue=(x,y)=>(x.due||"9999")<(y.due||"9999")?-1:(x.due||"9999")>(y.due||"9999")?1:0,cPri=(x,y)=>(PRI[y.pri]||0)-(PRI[x.pri]||0)||cDue(x,y);
const tsort=a=>{const m=S.tsort||"manual";return m==="pri"?[...a].sort(cPri):m==="due"?[...a].sort(cDue):a};
const COLN=c=>(COLS.find(x=>x[0]===c)||[0,c])[1];
const setCol=(t,c)=>{const p=t.col;t.col=c;t.dt=c==="done"?TODAY:"";if(c!=="done")delete t.ar;
 if(p&&p!==c)tkLog(t,c==="done"?"done":p==="done"?"reopened":"moved",c==="done"?"From "+COLN(p):p==="done"?"Back to "+COLN(c):COLN(p)+" \u2192 "+COLN(c))};
/* task history: every task keeps a small activity log plus created and modified stamps */
function tkStamp(){return dk(new Date())+" "+nowHM()}
function tkLog(t,k,d){if(!t)return;var ts=tkStamp();(t.log||(t.log=[])).push({ts:ts,k:k,d:d||""});if(t.log.length>80)t.log.splice(0,t.log.length-80);t.mod=ts}
function tkNew(o){o.cts=tkStamp();tkLog(o,"created","In "+COLN(o.col||"todo"));return o}
function tkWhen(ts){if(!ts)return"";var d=ts.slice(0,10),tm=ts.slice(11),yd=dk(addD(new Date(),-1)),day=d===TODAY?"Today":d===yd?"Yesterday":d;return day+(tm?" at "+tm:"")}
function tkEvents(t){var L=(t.log||[]).slice(),ev=[];
 if(!L.some(function(x){return x.k==="created"}))ev.push({ts:t.cts||t.cr||"",k:"created",d:""});
 ev=ev.concat(L);
 if(t.col==="done"&&t.dt&&!L.some(function(x){return x.k==="done"}))ev.push({ts:t.dt,k:"done",d:""});
 return ev.map(function(x,i){x.i=i;return x}).sort(function(a,b){return(b.ts||"").localeCompare(a.ts||"")||b.i-a.i})}
function tkMeta(t){var c=t.cts||t.cr,m=t.mod||((t.log&&t.log.length)?t.log[t.log.length-1].ts:"");return["Created "+tkWhen(c),t.col==="done"&&t.dt?"Completed "+tkWhen(t.dt):"",m&&m!==c?"Modified "+tkWhen(m):""].filter(function(x){return x.length>8}).join(" \u00b7 ")}
var TKL={created:"Created",moved:"Moved",done:"Completed",reopened:"Reopened",edited:"Edited",subtask:"Subtask"};
function drawTLog(t){var det=$("#tlogd");if(!det)return;if(!t||!t.id){det.hidden=true;return}det.hidden=false;
 var ev=tkEvents(t);$("#tlogn").textContent=ev.length;
 $("#tlog").innerHTML='<p class="tlm">'+esc(tkMeta(t))+'</p><ol class="tll">'+ev.map(function(x){return'<li class="tl-'+esc(x.k)+'"><i></i><div><b>'+esc(TKL[x.k]||x.k)+'</b>'+(x.d?'<span>'+esc(x.d)+'</span>':"")+'<small>'+esc(tkWhen(x.ts))+"</small></div></li>"}).join("")+"</ol>"}
let tq="",tlf=new Set(),fid=null,fx=null,fxi=null,fxDone=false,fmsg="";
const TLC=[["c1","#e0527a","Red"],["c2","#f08c3a","Orange"],["c3","#e8c13a","Yellow"],["c4","#4cb86b","Green"],["c5","#2a9fd6","Blue"],["c6","#6c7bf0","Indigo"],["c7","#9b5de5","Purple"],["c8","#8a8f99","Gray"]];
var tdIc="",tdLb=new Set(),tCat="All";
const tlName=id=>{const c=TLC.find(x=>x[0]===id);return((S.tlg&&S.tlg[id])||"").trim()||(c?c[2]:"")},tlHex=id=>(TLC.find(x=>x[0]===id)||[0,"#888"])[1];
const lbTag=t=>false?`<div class="tlb" role="list">${t.lb.map(id=>`<i role="listitem" style="--lc:${tlHex(id)}" title="${esc(tlName(id))}" aria-label="${esc(tlName(id))}"></i>`).join("")}</div>`:"";
const tkIc=t=>t.ic?`<span class="tsk">${icon(t.ic,20,1)}</span>`:"";
const tLegend=()=>{const ro=S.adhd;return `<div class="tleg" role="group" aria-label="Label legend"><span class="mini" style="padding:0">Labels</span>${TLC.map(c=>{const n=esc(tlName(c[0])),on=tlf.has(c[0]);return ro?`<span class="lg" style="--lc:${c[1]}"><i></i>${n}</span>`:`<button type="button" class="lg" style="--lc:${c[1]}" data-tlf="${c[0]}" aria-pressed="${on}" title="Show only ${n}"><i></i>${n}</button>`}).join("")}${tlf.size&&!ro?'<button type="button" class="btn ghost sm" data-tlf="">Clear filter</button>':""}<button type="button" class="btn ghost sm" data-tleg="1">Edit legend</button></div>`};
const tmatch=t=>{const q=tq.toLowerCase().trim();return(!tlf.size||(t.lb||[]).some(x=>tlf.has(x)))&&(!q||[t.title,t.note,PL[t.pri]||"",t.due||"",(t.subs||[]).map(x=>x.t).join(" "),(t.lb||[]).map(tlName).join(" ")].join(" ").toLowerCase().includes(q))};
const subP=t=>{const n=(t.subs||[]).length;return n?`${t.subs.filter(x=>x.d).length}/${n}`:""};
const priTag=t=>t.pri?`<span class="pri ${t.pri}">${PL[t.pri]}</span>`:"";
const dueTag=t=>{if(!t.due)return"";const od=t.due<TODAY&&t.col!=="done";return `<div class="kd ${od?"od":""}">${od?"Overdue: ":"Due "}${esc(t.due)}</div>`};
const subsHtml=t=>(t.subs||[]).map((x,i)=>`<div class="sb"><input type="checkbox" data-sub="${t.id}|${i}" ${x.d?"checked":""} aria-label="${esc(x.t)}"><span ${x.d?'style="text-decoration:line-through;color:var(--mute)"':""}>${esc(x.t)}</span></div>`).join("");
const addIn=c=>`<input type="text" class="kadd" data-add="${c}" placeholder="Add a task, press Enter" maxlength="120" aria-label="Add task to ${COLS[ci(c)][1]}">`;
const kcard=t=>{const i=ci(t.col);return `<div class="kt ${t.col==="done"?"dn":""}" draggable="true" data-tk="${t.id}"><div class="row between" style="align-items:flex-start;flex-wrap:nowrap;gap:8px"><span class="tgrip" aria-hidden="true" title="Drag to move">${gripI}</span><b style="flex:1;min-width:0">${tkIc(t)}${esc(t.title)}</b>${priTag(t)}</div>${lbTag(t)}${t.note?`<p>${esc(t.note)}</p>`:""}${subsHtml(t)}${goalTags("t",t.id)}${dueTag(t)}<div class="ka"><button class="btn ghost sm" data-mv="${t.id}|-1" ${i<1?"disabled":""} aria-label="Move left">←</button><button class="btn ghost sm" data-mv="${t.id}|1" ${i>1?"disabled":""} aria-label="Move right">→</button><button class="btn ghost sm" data-tedit="${t.id}">Edit</button></div></div>`};
const trow=t=>`<div class="tr ${t.col==="done"?"dn":""}" draggable="true" data-tk="${t.id}"><span class="tgrip" aria-hidden="true" title="Drag to move">${gripI}</span><input type="checkbox" data-tdone="${t.id}" ${t.col==="done"?"checked":""} aria-label="Mark done"><div style="flex:1;min-width:0"><b>${tkIc(t)}${esc(t.title)}</b>${lbTag(t)}${t.note?`<p style="margin:2px 0 0;color:var(--mute);font-size:12px">${esc(t.note)}</p>`:""}${subsHtml(t)}${goalTags("t",t.id)}</div>${priTag(t)}<span class="kd" style="margin:0">${subP(t)}${t.due?(subP(t)?" · ":"")+esc(t.due):""}</span><button class="btn ghost sm" data-tedit="${t.id}">Edit</button></div>`;
const tview=()=>{if(S.tview==="week"){S.tview="board";S.tlay="week"}if(S.tview==="list"||S.tview==="analytics")S.tview="board";if(S.tlay==="bucket")S.tlay="status";return["board","history"].includes(S.tview)?S.tview:"board"};
function tBody(){if(tview()==="analytics")return tAnalytics();if(tview()==="history")return tHistory();if(tview()==="board"&&S.tlay==="week")return tWeek();if(tview()==="board"&&S.tlay==="pri")return tPri();if(tview()==="board"&&S.tlay==="cal")return tCal();const T=S.tasks.filter(t=>!t.ar&&tmatch(t)),emp=`<div class="empty" style="padding:14px">Nothing here.</div>`;
 if(S.tview==="list")return COLS.map(([c,l])=>{const a=tsort(T.filter(t=>t.col===c));return `<div class="card" data-col="${c}"><h2>${l} <span class="tag">${a.length}</span></h2>${c==="todo"?addIn(c):""}${a.map(trow).join("")||emp}</div>`}).join("");
 return `<div class="kb">${COLS.map(([c,l])=>{const a=tsort(T.filter(t=>t.col===c));return `<div class="kc" data-col="${c}"><h2 style="margin:0">${l} <span class="tag">${a.length}</span></h2>${addIn(c)}${a.map(kcard).join("")||emp}</div>`}).join("")}</div>`}
const tcc=(t,o)=>{o=o||{};const dn=t.col==="done";return`<div class="kt${dn?" dn":""}" draggable="true" data-tk="${t.id}"><div class="row" style="gap:8px;align-items:flex-start;flex-wrap:nowrap"><span class="tgrip" aria-hidden="true" title="Drag to move">${gripI}</span><input type="checkbox" data-tdone="${t.id}" ${dn?"checked":""} aria-label="Mark ${esc(t.title)} done"><b style="flex:1;min-width:0;${dn?"text-decoration:line-through;color:var(--mute)":""}">${tkIc(t)}${esc(t.title)}</b></div>${o.due?dueTag(t):""}<div class="row between" style="margin-top:6px;gap:6px">${o.pri?"<span></span>":priTag(t)||"<span></span>"}${o.st?`<span class="tag">${esc(COLN(t.col))}</span>`:""}<span class="kd" style="margin:0">${subP(t)}</span><button class="btn ghost sm" data-tedit="${t.id}">Edit</button></div></div>`};
const PRC=[["high","High"],["med","Medium"],["low","Low"],["","No priority"]];
function tPri(){const T=S.tasks.filter(t=>!t.ar&&tmatch(t)),emp=`<div class="empty" style="padding:10px;font-size:12px">Nothing here.</div>`;
 return`<div class="kb k4">${PRC.map(([p,l])=>{const a=tsort(T.filter(t=>(t.pri||"")===p));return`<div class="kc" data-pri="${p}"><h2 style="margin:0">${l} <span class="tag">${a.length}</span></h2><input type="text" class="kadd" data-addpri="${p}" placeholder="Add task" maxlength="120" aria-label="Add ${l} task">${a.map(t=>tcc(t,{pri:1,st:1,due:1})).join("")||emp}</div>`}).join("")}</div>`}
var tcOff=0;
function tCal(){const n=new Date(),f=new Date(n.getFullYear(),n.getMonth()+tcOff,1),mo=f.getMonth(),st=D.weekStart(f,TWS),last=new Date(f.getFullYear(),mo+1,0),wks=Math.ceil((D.days(last,st)+1)/7),
 T=S.tasks.filter(t=>!t.ar&&tmatch(t)),sd=(d,o)=>d.toLocaleDateString("en",o),ttl=sd(f,{month:"long",year:"numeric"}),
 chip=t=>{const dn=t.col==="done";return`<div class="kt tcc${dn?" dn":""}" draggable="true" data-tk="${t.id}" title="${esc(t.title)}"><span class="tgrip" aria-hidden="true">${gripI}</span><input type="checkbox" data-tdone="${t.id}" ${dn?"checked":""} aria-label="Mark ${esc(t.title)} done"><b data-tedit="${t.id}" style="${dn?"text-decoration:line-through;color:var(--mute)":""}">${esc(t.title)}</b></div>`};
 let h="",i;for(i=0;i<7;i++)h+=`<div class="tcwd">${sd(addD(st,i),{weekday:"short"})}</div>`;
 for(i=0;i<wks*7;i++){const d=addD(st,i),k=dk(d),a=tsort(T.filter(t=>t.due===k));h+=`<div class="tcd${d.getMonth()!==mo?" oth":""}${k===TODAY?" twt":""}" data-day="${k}"><div class="tch"><span>${d.getDate()}</span><button type="button" class="tcp" data-tadd="${k}" aria-label="Add task on ${esc(sd(d,{weekday:"long",month:"long",day:"numeric"}))}">+</button></div>${a.map(chip).join("")}</div>`}
 const un=tsort(T.filter(t=>t.col!=="done"&&!t.due));
 return`<div class="twm"><button class="btn ghost sm" data-tcm="-1" aria-label="Previous month">←</button><b data-tcm="0" role="button" tabindex="0" title="${tcOff?"Jump back to the current month":"Current month"}">${esc(ttl)}</b><button class="btn ghost sm" data-tcm="1" aria-label="Next month">→</button></div>`+
  `<div class="tcw"><div class="tcmg">${h}</div></div>`+
  `<div class="card tcn" data-day="" title="Drag a task here to remove its date"><div class="row between" style="gap:10px;flex-wrap:wrap"><h2 style="margin:0">No date <span class="tag">${un.length}</span></h2><input type="text" class="kadd" data-addday="" placeholder="Add without a date, press Enter" maxlength="120" aria-label="Add task without a date" style="flex:1;min-width:180px;max-width:340px;margin:0"></div><div class="tcnl">${un.map(chip).join("")||`<span class="mini" style="padding:0">Nothing without a date.</span>`}</div></div>`}
document.addEventListener("click",function(e){var m=e.target.closest&&e.target.closest("[data-tcm]");if(m&&view==="tasks"){var v=+m.dataset.tcm;tcOff=v?tcOff+v:0;render();return}var a=e.target.closest&&e.target.closest("[data-tadd]");if(a&&view==="tasks"){openTk(null,"todo");$("#tdu").value=a.dataset.tadd}});
var twOff=0,TWS=0; /* TWS: first day of the week, 0 = Sunday, 1 = Monday */
function twStart(o){var n=new Date();n.setHours(0,0,0,0);return addD(D.weekStart(n,TWS),o*7)}
function tWeek(){var s=twStart(twOff),days=[],i;for(i=0;i<7;i++)days.push(dk(addD(s,i)));
 var T=S.tasks.filter(function(t){return!t.ar&&tmatch(t)}),sd=function(k,o){return pd(k).toLocaleDateString("en",o)},
  ttl=sd(days[0],{month:"short",day:"numeric"})+" – "+sd(days[6],{month:"short",day:"numeric",year:"numeric"}),
  emp=`<div class="empty" style="padding:10px;font-size:12px">Nothing planned.</div>`,
  wcard=function(t){return tcc(t)},
  la=T.filter(function(t){return t.col!=="done"&&t.due&&t.due>days[6]}).sort(function(a,b){return a.due<b.due?-1:1}),
  jump=la.length?Math.floor(D.days(pd(la[0].due),twStart(0))/7):0,
  cols=days.map(function(k){var a=tsort(T.filter(function(t){return t.due===k})),od=a.filter(function(t){return t.col!=="done"&&k<TODAY}).length;
   return`<div class="kc twc${k===TODAY?" twt":""}" data-day="${k}"><h2><span>${sd(k,{weekday:"short"})}${k===TODAY?" · Today":""}</span><span class="tag">${a.length}</span></h2><small>${sd(k,{month:"short",day:"numeric"})}${od?` · ${od} overdue`:""}</small><input type="text" class="kadd" data-addday="${k}" placeholder="Add task" maxlength="120" aria-label="Add task on ${esc(sd(k,{weekday:"long",month:"long",day:"numeric"}))}">${a.map(wcard).join("")||emp}</div>`}).join(""),
  od=tsort(T.filter(function(t){return t.col!=="done"&&t.due&&t.due<TODAY&&days.indexOf(t.due)<0})),
  un=tsort(T.filter(function(t){return t.col!=="done"&&!t.due}));
 return`<div class="row between twn"><div class="row" style="gap:8px"><button class="btn ghost sm" data-twk="-1" aria-label="Previous week">←</button><button class="btn sm${twOff?" ghost":""}" data-twk="0" aria-pressed="${!twOff}" title="${twOff?"Jump back to the current week":"You are viewing the current week"}">This week</button><button class="btn ghost sm" data-twk="1" aria-label="Next week">→</button></div>${la.length?`<button type="button" class="btn ghost sm" data-twj="${jump}" title="Jump to the next week with a scheduled task">${la.length} scheduled after this week →</button>`:`<span class="mini" style="padding:0">Nothing scheduled after this week</span>`}<b>${esc(ttl)}</b></div>`+
  `<div class="tws"><div class="twg">${cols}</div></div>`+
  (od.length?`<div class="card"><h2>Overdue <span class="tag">${od.length}</span></h2><p class="sub" style="margin:0 0 6px">Due before today and not done. Open one to set a new date.</p>${od.map(trow).join("")}</div>`:"")+
  `<div class="card" data-day=""><h2>No date <span class="tag">${un.length}</span></h2><p class="sub" style="margin:0 0 6px">Drag a task here to remove its date, or onto a day above to schedule it.</p><input type="text" class="kadd" data-addday="" placeholder="Add a task without a date, press Enter" maxlength="120" aria-label="Add task without a date">${un.map(trow).join("")||emp}</div>`}
document.addEventListener("click",function(e){var j=e.target.closest&&e.target.closest("[data-twj]");if(j&&view==="tasks"){twOff=+j.dataset.twj;render();return}var l=e.target.closest&&e.target.closest("[data-tlay]");if(l&&view==="tasks"){S.tlay=["week","pri","cal"].includes(l.dataset.tlay)?l.dataset.tlay:"status";save();render();return}var b=e.target.closest&&e.target.closest("[data-twk]");if(!b||view!=="tasks")return;var v=+b.dataset.twk;twOff=v?twOff+v:0;render()});
function vFocus(){const open=S.tasks.filter(t=>t.col!=="done"),parked=open.filter(t=>t.park&&t.col==="todo"),queue=open.filter(t=>!parked.includes(t)),cand=[...queue].sort((x,y)=>(x.sk||0)-(y.sk||0)||((y.col==="doing")-(x.col==="doing"))||cPri(x,y));
 const cur=(fid&&open.find(t=>t.id===fid))||cand[0],nx=cand.filter(t=>t!==cur).slice(0,3),dn=S.tasks.filter(t=>t.dt===TODAY).length,tot=dn+open.length;
 const l=fx?Math.max(0,Math.round((fx.end-Date.now())/1000)):0,clock=String(Math.floor(l/60)).padStart(2,"0")+":"+String(l%60).padStart(2,"0");
 const timer=fx?`<div class="tm" data-clock>${clock}</div><button class="btn ghost" data-ftimer="stop">Stop sprint</button>`:`${fxDone?`<p class="sub" style="margin:0 0 10px">Sprint finished. Stand up, stretch, then pick your next step.</p>`:""}<div class="row" style="justify-content:center;gap:8px"><button class="btn ghost" data-ftimer="5">5 min</button><button class="btn" data-ftimer="10">10 min sprint</button><button class="btn ghost" data-ftimer="25">25 min</button></div>`;
 return `<div class="card"><b>${dn} done today · ${open.length} left</b><div class="pbar" style="margin-top:10px"><i style="width:${tot?dn/tot*100:0}%"></i></div></div>`+
 (cur?`<div class="card fc" data-trow="${cur.id}"><span class="tag">Do this now</span><h2>${tkIc(cur)}${esc(cur.title)}</h2>${priTag(cur)}${lbTag(cur)}${cur.note?`<p class="sub">${esc(cur.note)}</p>`:""}${dueTag(cur)}<div style="text-align:left;max-width:420px;margin:14px auto">${subsHtml(cur)}<input type="text" class="kadd" data-addsub="${cur.id}" placeholder="Too big? Add a smaller step, press Enter" maxlength="80"></div>${timer}<div class="row" style="justify-content:center;gap:8px;margin-top:18px"><button class="btn" data-fdone="${cur.id}">✓ Done</button><button class="btn ghost" data-fskip="${cur.id}">Not now</button><button class="btn ghost" data-ftmr="${cur.id}">Tomorrow</button><button class="btn ghost" data-fbd="${cur.id}">Break it down</button><button class="btn ghost" data-tedit="${cur.id}">Edit</button></div></div>`:`<div class="card fc"><h2>${esc(fmsg||"All clear")}</h2><p class="sub">${parked.length?"Nothing queued. Your parked thoughts are below. Pick one when you are ready.":S.tasks.length?"Nothing left. Take a break.":"Add a task to begin."}</p></div>`)+
 (nx.length?`<div class="card"><h2>Up next</h2>${nx.map(t=>`<div class="tr"><div style="flex:1;min-width:0"><b>${esc(t.title)}</b></div>${priTag(t)}<button class="btn ghost sm" data-fpick="${t.id}">Do this next</button></div>`).join("")}</div>`:"")+
 (parked.length?`<div class="card"><h2>Parked thoughts <span class="tag">${parked.length}</span></h2>${parked.map(t=>`<div class="tr"><div style="flex:1;min-width:0"><b>${esc(t.title)}</b></div><button class="btn ghost sm" data-fpick="${t.id}">Do this now</button><button class="btn ghost sm" data-fdone="${t.id}">Done</button></div>`).join("")}</div>`:"")+
 `<div class="card"><h2>Brain dump</h2><p class="sub" style="margin:0 0 8px">A stray thought? Park it here and get back to the task. It will not replace what you are doing.</p><input type="text" class="kadd" data-add="todo" data-park="1" placeholder="Type it, press Enter" maxlength="120" style="margin:0" aria-label="Brain dump"></div>`}
function tAnalytics(){const A=S.tasks;if(!A.length)return `<div class="card empty">Add some tasks to see analytics.</div>`;
 const done=A.filter(t=>t.col==="done"),open=A.filter(t=>t.col!=="done"),now=dk(new Date()),d3=dk(addD(new Date(),3));
 const days=[];for(let i=13;i>=0;i--){const d=dk(addD(new Date(),-i));days.push([d,done.filter(t=>t.dt===d).length])}
 const wk=days.slice(7).reduce((n,x)=>n+x[1],0),mx=Math.max(1,...days.map(x=>x[1]));
 const od=open.filter(t=>t.due&&t.due<now).length,soon=open.filter(t=>t.due&&t.due>=now&&t.due<=d3).length,later=open.filter(t=>t.due&&t.due>d3).length,nod=open.filter(t=>!t.due).length;
 const tt=done.filter(t=>t.cr&&t.dt&&t.dt>=t.cr).map(t=>D.days(pd(t.dt),pd(t.cr))),avg=tt.length?(tt.reduce((x,y)=>x+y,0)/tt.length).toFixed(1).replace(/\.0$/,""):"–";
 const bars=days.map(([d,n])=>`<div class="${n?"":"z"}" title="${esc(d)}: ${n} done"><span>${n||""}</span><i style="height:${n?Math.max(4,n/mx*100):2}%"></i><span>${d.slice(8)}</span></div>`).join("");
 const pr=[["high","High"],["med","Medium"],["low","Low"],["","No priority"]].map(([k,l])=>{const o=open.filter(t=>(t.pri||"")===k).length,dn=done.filter(t=>(t.pri||"")===k).length,tot=o+dn;return `<div class="tstat"><span>${l}</span><div class="pbar"><i style="width:${tot?dn/tot*100:0}%"></i></div><small>${o} open · ${dn} done</small></div>`}).join("");
 const dueRow=(l,n)=>`<div class="tstat"><span>${l}</span><div class="pbar"><i style="width:${open.length?n/open.length*100:0}%"></i></div><small>${n}</small></div>`;
 return xkpi([[open.length,"open tasks"],[wk,"done in 7 days"],[od,"overdue"],[xpc(A.length?done.length/A.length:null),"completion rate"],[avg,"avg days to finish"]])+
  `<div class="card"><h2>Completed per day</h2><p class="sub" style="margin:0 0 6px">Last 14 days. Day of month shown under each bar.</p><div class="tbars">${bars}</div></div>`+
  `<div class="card"><h2>By priority</h2><p class="sub" style="margin:0 0 6px">Bar shows the share already done.</p>${pr}</div>`+
  `<div class="card"><h2>Open tasks by due date</h2>${dueRow("Overdue",od)}${dueRow("Next 3 days",soon)}${dueRow("Later",later)}${dueRow("No date",nod)}</div>`}
function tHistory(){const L=S.tasks.filter(t=>t.col==="done"&&tmatch(t)).sort((x,y)=>(y.dt||"").localeCompare(x.dt||""));
 if(!L.length)return `<div class="card empty">${S.tasks.some(t=>t.col==="done")?"No finished tasks match.":"Finished tasks will show up here."}</div>`;
 const yd=dk(addD(new Date(),-1)),G=[];L.forEach(t=>{const k=t.dt||"";let g=G.find(x=>x[0]===k);if(!g){g=[k,[]];G.push(g)}g[1].push(t)});
 const lab=k=>!k?"No completion date":k===TODAY?"Today":k===yd?"Yesterday":k;
 return G.map(([k,a])=>`<div class="card"><h2>${esc(lab(k))} <span class="tag">${a.length}</span></h2>${a.map(t=>`<div class="tr dn" data-trow="${t.id}"><div style="flex:1;min-width:0"><b>${tkIc(t)}${esc(t.title)}</b>${lbTag(t)}${t.note?`<p style="margin:2px 0 0;color:var(--mute);font-size:12px">${esc(t.note)}</p>`:""}<p class="tkm">${esc(tkMeta(t))}</p></div>${priTag(t)}<span class="kd" style="margin:0">${t.due?"Due "+esc(t.due):""}</span><button class="btn ghost sm" data-treopen="${t.id}">Reopen</button><button class="btn ghost sm" data-tedit="${t.id}">Edit</button><button class="btn ghost sm" data-thdel="${t.id}" aria-label="Delete ${esc(t.title)} permanently">Delete</button></div>`).join("")}</div>`).join("")}
const TVS=[["board","Board","board"],["history","History","clock"]];
function vTasks(){const cur=tview();
 const act=`<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn tib ${S.adhd?"":"ghost"}" data-adhd="1" aria-pressed="${!!S.adhd}" aria-label="ADHD mode" title="ADHD mode">${sv("brain",20,2.2)}</button><button class="btn tib" data-a="newtask" aria-label="New task" title="New task">${sv("plus",20,2.5)}</button></div>`;
 const subs={board:"Plan your work as a board. Drag cards between columns.",list:"Plan your work as a list. Drag tasks between sections.",cal:"See tasks by month. Drag a task to another day to reschedule it, or press + on a day to add one.",pri:"Group your work by priority. Drag a card to change its priority.",week:"Plan your week. Tasks sit on their due date. Drag a task to another day to reschedule it.",analytics:"See how much you finish and what is coming due.",history:"Every task you have finished, newest first."};
 const sub=S.adhd?"ADHD mode: one thing at a time, short sprints, small wins.":subs[cur==="board"&&["week","pri","cal"].includes(S.tlay)?S.tlay:cur];
 if(S.adhd)return head("Tasks",sub,act)+vFocus();
 const nDone=S.tasks.filter(t=>t.col==="done").length,TIC={board:"board",list:"table",week:"cal",analytics:"chart",history:"clock"},TL=TVS.find(x=>x[0]===cur)[1];
 const tabs=NB(sv(TIC[cur],18,2)+"<span>"+TL+"</span>",`<div class="dtabs" role="tablist" aria-label="Task views">${TVS.map(([k,l])=>`<button type="button" role="tab" data-tv="${k}" aria-selected="${k===cur}" class="${k===cur?"on":""}" tabindex="${k===cur?0:-1}">${sv(TIC[k],18,2)}<span>${l}</span></button>`).join("")}</div>`);
 const so=(v,l)=>`<option value="${v}" ${(S.tsort||"manual")===v?"selected":""}>${l}</option>`;
 const srch=`<input type="text" id="tq" value="${esc(tq)}" placeholder="Search tasks" style="flex:1;min-width:160px" aria-label="Search tasks">`;
 const lay=`<span class="jseg" role="group" aria-label="Board layout"><button type="button" data-tlay="status" aria-pressed="${!["week","pri","cal"].includes(S.tlay)}">Status</button><button type="button" data-tlay="week" aria-pressed="${S.tlay==="week"}">Week</button><button type="button" data-tlay="pri" aria-pressed="${S.tlay==="pri"}">Priority</button><button type="button" data-tlay="cal" aria-pressed="${S.tlay==="cal"}">Calendar</button></span>`,
 bar=cur==="analytics"?"":`<div class="row wrap" style="gap:10px;margin:0 0 20px">${srch}${cur==="board"?lay:""}${cur==="history"?`<button class="btn ghost sm" data-thclr="1" ${nDone?"":"disabled"}>Delete all history</button>`:`<select id="tsort" style="width:auto" aria-label="Sort tasks">${so("manual","Manual order")}${so("pri","Priority")}${so("due","Due date")}</select><button class="btn ghost sm" data-tclear="1">Clear done</button>`}</div>`;
 return tabs+head("Tasks",sub,act)+bar+`<div id="tbody">${tBody()}</div>`}
const tk=id=>S.tasks.find(t=>t.id===id);let tid=null;
function openTk(id,col){tid=id;const t=id?tk(id):{};$("#tdt").textContent=id?"Edit task":"New task";$("#tco").innerHTML=COLS.map(([c,l])=>`<option value="${c}">${l}</option>`).join("");
 $("#tti").value=t.title||"";$("#tno").value=t.note||"";$("#tdu").value=t.due||"";$("#tco").value=t.col||col||"todo";$("#tpr").value=t.pri||"";$("#tsb").value=(t.subs||[]).map(x=>x.t).join("\n");$("#tdl").style.display=id?"":"none";gTs=new Set(id?goalsOfTask(id):[]);drawGPick("t");tdIc=t.ic||"";tdLb=new Set(t.lb||[]);tCat="All";drawTCur();drawTLb();drawTLog(id?t:null);$("#tlogd").open=false;{const ns=(t.subs||[]).length,ng=id?goalsOfTask(id).length:0;$("#tdn").open=!!t.note;$("#tds").open=!!ns;$("#tdx").open=!!(t.ic||ng);$("#tnh").textContent=t.note?"added":"";$("#tsh").textContent=ns?String(ns):"";$("#txh").textContent=[t.ic?"sticker":"",ng?ng+(ng===1?" goal":" goals"):""].filter(Boolean).join(", ")}$("#tdlg").showModal();$("#tti").focus()}
$("#tsv").onclick=()=>{const ti=$("#tti").value.trim();if(!ti){$("#tti").focus();return}
 const old=tid?tk(tid):null,prev=(old&&old.subs)||[],subs=$("#tsb").value.split("\n").map(x=>x.trim()).filter(Boolean).map(x=>({t:x,d:!!(prev.find(p=>p.t===x)||{}).d}));
 const o={title:ti,note:$("#tno").value.trim(),due:$("#tdu").value,pri:$("#tpr").value,ic:tdIc,lb:[...tdLb],subs},c=$("#tco").value;
 const ch=[];if(old){const P=x=>PL[x]||"None";if(old.title!==o.title)ch.push("Renamed");if((old.note||"")!==o.note)ch.push("Notes");if((old.due||"")!==o.due)ch.push("Due "+(old.due||"none")+" \u2192 "+(o.due||"none"));if((old.pri||"")!==o.pri)ch.push("Priority "+P(old.pri)+" \u2192 "+P(o.pri));if((old.ic||"")!==o.ic)ch.push("Sticker");if(JSON.stringify(old.lb||[])!==JSON.stringify(o.lb))ch.push("Labels");if((old.subs||[]).map(x=>x.t).join("\n")!==o.subs.map(x=>x.t).join("\n"))ch.push("Subtasks")}
 let t=old;if(t)Object.assign(t,o);else{t={id:uid(),cr:TODAY,...o};S.tasks.push(t)}if(!old||old.col!==c)setCol(t,c);if(!old){t.cts=tkStamp();tkLog(t,"created","In "+COLN(c))}else if(ch.length)tkLog(t,"edited",ch.join(", "));setLinks("t",t.id,gTs);save();$("#tdlg").close();render()};
$("#tcx").onclick=()=>$("#tdlg").close();
function drawTCur(){$("#tcur").innerHTML=tdIc?icon(tdIc,22,1):sv("sticker",22);$("#tcn").textContent=tdIc?stname(tdIc):"No sticker"}
function drawTLb(){$("#tlb").innerHTML=TLC.map(c=>`<button type="button" class="lg" style="--lc:${c[1]}" data-tlp="${c[0]}" aria-pressed="${tdLb.has(c[0])}"><i></i>${esc(tlName(c[0]))}</button>`).join("")}
function drawTIcons(){drawTCur();if(!stIsOpen("task"))return;const A=allSt(),okT=v=>v.startsWith("s:")||GICONS.includes(v);$("#tfav").innerHTML=favRow("data-ft",okT);$("#ti").innerHTML=catPicker(GICONS,tCat,"data-tc",s=>{const n=A.indexOf(s),att=`data-ti="${s}" aria-pressed="${s===tdIc}" title="${esc(stname(s))}"`;return n<0?`<button type="button" class="stk ${s===tdIc?"sel":""}" ${att}>${icon(s)}</button>`:stw(s,n,att,s===tdIc)},upTile('data-up="1"'),"No uploads yet. Use the + tile to add one.")}
$("#tfav").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.fv!==undefined){toggleFav(allSt()[+b.dataset.fv]);render();return drawTIcons()}if(b.dataset.ft!==undefined){const v=favList()[+b.dataset.ft];if(v){tdIc=v;drawTCur();stClose()}}};
$("#ti").onclick=e=>{if(e.target.closest("[data-up]"))return $("#upf").click();const c=e.target.closest("[data-tc]");if(c){tCat=c.dataset.tc;return drawTIcons()}const fv=e.target.closest("[data-fv]");if(fv){toggleFav(allSt()[+fv.dataset.fv]);render();return drawTIcons()}const sk=e.target.closest("[data-ske]");if(sk)return openSk(sk.dataset.ske);const b=e.target.closest("[data-ti]");if(!b)return;tdIc=b.dataset.ti;drawTCur();stClose()};
$("#tnoic").onclick=()=>{tdIc="";drawTCur();stClose()};
$("#tlb").onclick=e=>{const b=e.target.closest("[data-tlp]");if(!b)return;const v=b.dataset.tlp;tdLb.has(v)?tdLb.delete(v):tdLb.add(v);drawTLb()};
function openTleg(){$("#tlgrows").innerHTML=TLC.map(c=>`<div class="row" style="gap:12px;margin-bottom:8px;justify-content:flex-start"><i class="tld" style="--lc:${c[1]}"></i><input type="text" data-tln="${c[0]}" maxlength="24" value="${esc((S.tlg&&S.tlg[c[0]])||"")}" placeholder="${c[2]}" aria-label="${c[2]} label meaning" style="flex:1"></div>`).join("");$("#tlgdlg").showModal()}
$("#tlgcx").onclick=()=>$("#tlgdlg").close();
$("#tlgrs").onclick=()=>$("#tlgrows").querySelectorAll("[data-tln]").forEach(x=>x.value="");
$("#tlgsv").onclick=()=>{const o={};$("#tlgrows").querySelectorAll("[data-tln]").forEach(x=>{const v=x.value.trim().slice(0,24);if(v)o[x.dataset.tln]=v});S.tlg=o;save();$("#tlgdlg").close();render()};
$("#tdl").onclick=async ()=>{if(await uiConfirm("Delete this task?")){dropTask(tid);S.tasks=S.tasks.filter(t=>t.id!==tid);save();$("#tdlg").close();render()}};
$("#main").addEventListener("click",e=>{const g=a=>e.target.closest(a);let b;
 if(g('[data-a="newtask"]'))return openTk();
 if(b=g("[data-tedit]"))return openTk(b.dataset.tedit);
 if(b=g("[data-tlf]")){const v=b.dataset.tlf;if(!v)tlf.clear();else if(tlf.has(v))tlf.delete(v);else tlf.add(v);return render()}
 if(g("[data-tleg]"))return openTleg();
 if(b=g("[data-mv]")){const[i,d]=b.dataset.mv.split("|"),t=tk(i),n=COLS[COLS.findIndex(x=>x[0]===t.col)+ +d];if(n){setCol(t,n[0]);save();render()}}});
/* mobile: tap anywhere on a task (not on a checkbox, button, link, field or the drag grip) to open the edit modal */
$("#main").addEventListener("click",e=>{if(!matchMedia("(max-width:600px)").matches)return;const t=e.target;if(t.closest("input,button,a,select,textarea,label,summary,[contenteditable],.tgrip,.sb"))return;if(window.getSelection&&String(getSelection()).length)return;const r=t.closest("[data-tk],[data-trow]");if(!r||!r.closest("#main"))return;const id=r.dataset.tk||r.dataset.trow;if(id&&tk(id))openTk(id)});
$("#main").addEventListener("keydown",e=>{const a=e.target.dataset&&e.target.dataset.add;if(a&&e.key==="Enter"&&e.target.value.trim()){S.tasks.push(tkNew({id:uid(),cr:TODAY,title:e.target.value.trim(),note:"",due:"",col:a,...(e.target.dataset.park?{park:true}:{})}));save();render();const n=document.querySelector(`[data-add="${a}"]`);if(n)n.focus()}});
let dragId=null;
const hside=(e,c)=>{const r=c.getBoundingClientRect();return e.clientY>r.top+r.height/2};
/* drag ordering: dropping on a card places the dragged task before or after it (manual order = S.tasks order) */
const tAfter=(e,c)=>{const r=c.getBoundingClientRect();return c.classList.contains("twchip")?e.clientX>r.left+r.width/2:e.clientY>r.top+r.height/2},tInsClr=()=>document.querySelectorAll(".kt.ins-t,.kt.ins-b,.tr.ins-t,.tr.ins-b").forEach(x=>x.classList.remove("ins-t","ins-b"));
$("#main").addEventListener("dragover",e=>{if(!dragId)return;const c=e.target.closest&&e.target.closest("[data-tk]");tInsClr();if(c&&c.dataset.tk!==dragId&&c.closest("[data-col],[data-day],[data-pri]"))c.classList.add(tAfter(e,c)?"ins-b":"ins-t")});
$("#main").addEventListener("drop",e=>{if(!dragId)return;const c=e.target.closest&&e.target.closest("[data-tk]");tInsClr();if(!c||c.dataset.tk===dragId||!c.closest("[data-col],[data-day],[data-pri]"))return;
 const a=S.tasks,i=a.findIndex(t=>t.id===dragId);if(i<0)return;const t=a.splice(i,1)[0],j=a.findIndex(x=>x.id===c.dataset.tk);if(j<0){a.splice(i,0,t);return}
 a.splice(tAfter(e,c)?j+1:j,0,t);if((S.tsort||"manual")!=="manual")S.tsort="manual";save()},true);
$("#main").addEventListener("dragend",tInsClr);
const hclr=()=>document.querySelectorAll(".dr,.ins-t,.ins-b,.hdg").forEach(x=>x.classList.remove("dr","ins-t","ins-b","hdg"));
$("#main").addEventListener("dragstart",e=>{const c=e.target.closest&&e.target.closest("[data-hid]");if(c){hdrag=c.dataset.hid;e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",hdrag);setTimeout(()=>c.classList.add("hdg"),0)}});
$("#main").addEventListener("dragover",e=>{if(!hdrag)return;const c=e.target.closest("[data-hid]"),p=e.target.closest("[data-hp]");if(c&&c.dataset.hid!==hdrag){e.preventDefault();document.querySelectorAll(".ins-t,.ins-b,.dr").forEach(x=>x.classList.remove("ins-t","ins-b","dr"));c.classList.add(hside(e,c)?"ins-b":"ins-t")}else if(p&&!p.disabled){e.preventDefault();document.querySelectorAll(".ins-t,.ins-b,.dr").forEach(x=>x.classList.remove("ins-t","ins-b","dr"));p.classList.add("dr")}});
$("#main").addEventListener("drop",e=>{if(!hdrag)return;const id=hdrag,c=e.target.closest("[data-hid]"),p=e.target.closest("[data-hp]");if(c&&c.dataset.hid!==id){e.preventDefault();const after=hside(e,c);hdrag=null;const NL=AH().filter(x=>x.id!==id),t=NL.findIndex(x=>x.id===c.dataset.hid);hclr();hmove(id,t+(after?1:0))}else if(p&&!p.disabled){e.preventDefault();hdrag=null;hclr();hmoveVis(id,+p.dataset.hp*hpp())}});
$("#main").addEventListener("dragend",()=>{hdrag=null;hclr()});
/* auto-scroll while dragging anything (habits, tasks, goals...): scrolls the scrollable area under the pointer when it nears the top or bottom edge */
(function(){let y=null,x=null,raf=0;const Z=80,MAX=22;
function sc(el){while(el&&el!==document.body&&el.nodeType===1){const o=getComputedStyle(el).overflowY;if((o==="auto"||o==="scroll")&&el.scrollHeight>el.clientHeight+1)return el;el=el.parentElement}return document.getElementById("main")}
function tick(){raf=0;if(y==null)return;const t=sc(document.elementFromPoint(x,y)),r=t.getBoundingClientRect(),top=Math.max(r.top,0),bot=Math.min(r.bottom,innerHeight);let d=0;if(y<top+Z)d=-Math.min(MAX,Math.ceil((top+Z-y)/Z*MAX));else if(y>bot-Z)d=Math.min(MAX,Math.ceil((y-(bot-Z))/Z*MAX));if(d)t.scrollTop+=d;const hs=hsc(document.elementFromPoint(x,y));if(hs){const q=hs.getBoundingClientRect(),l=Math.max(q.left,0),rt=Math.min(q.right,innerWidth),HZ=64;let h=0;if(x<l+HZ)h=-Math.min(MAX,Math.ceil((l+HZ-x)/HZ*MAX));else if(x>rt-HZ)h=Math.min(MAX,Math.ceil((x-(rt-HZ))/HZ*MAX));if(h){const sn=hs.style.scrollSnapType;hs.style.scrollSnapType="none";hs.scrollLeft+=h;hs._sn=sn}}raf=requestAnimationFrame(tick)}
function hsc(el){while(el&&el!==document.body&&el.nodeType===1){const o=getComputedStyle(el).overflowX;if((o==="auto"||o==="scroll")&&el.scrollWidth>el.clientWidth+1&&el.id!=="main")return el;el=el.parentElement}return null}
function stop(){y=x=null;if(raf){cancelAnimationFrame(raf);raf=0}document.querySelectorAll(".kb,.twg").forEach(e=>{e.style.scrollSnapType=""})}
document.addEventListener("dragover",e=>{x=e.clientX;y=e.clientY;if(!raf)raf=requestAnimationFrame(tick)},true);
document.addEventListener("dragend",stop,true);document.addEventListener("drop",stop,true);
})();
$("#main").addEventListener("keydown",e=>{const t=e.target.closest&&e.target.closest(".htabs [data-hc]");if(!t||!["ArrowRight","ArrowLeft","Home","End"].includes(e.key))return;e.preventDefault();const B=[...document.querySelectorAll(".htabs [data-hc]")],i=B.indexOf(t),n=e.key==="Home"?0:e.key==="End"?B.length-1:(i+(e.key==="ArrowRight"?1:-1)+B.length)%B.length;{const k=B[n].dataset.hc;if(k===NOTEK)hnotes=true;else{hnotes=false;hsel=k}}hpg=0;hsave();render();const f=document.querySelector(".htabs .on");if(f)f.focus({preventScroll:true})});
$("#main").addEventListener("keydown",e=>{const g=e.target.closest&&e.target.closest("[data-hg]");if(!g)return;if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();hshift(g.dataset.hg,e.key==="ArrowUp"?-1:1)}});
$("#main").addEventListener("click",e=>{let b;if(b=e.target.closest("[data-hc]")){{const k=b.dataset.hc;if(k===NOTEK)hnotes=true;else{hnotes=false;hsel=k}}hpg=0;hsave();render();const t=document.querySelector(".htabs .on");if(t)t.focus({preventScroll:true});return}if(e.target.closest(".hadd"))setTimeout(()=>{const n=$("#cnew");if(n)n.focus()},0);if(b=e.target.closest("[data-hp]")){if(!b.disabled){hpg=Math.max(0,+b.dataset.hp);render()}return}if(b=e.target.closest("[data-htop]"))return hmove(b.dataset.htop,0);if(e.target.closest("[data-hlay]")){openSettings("uhlw");const hb=$("#uhlbox");if(hb){hb.classList.remove("sethl");void hb.offsetWidth;hb.classList.add("sethl");clearTimeout(hb._t);hb._t=setTimeout(()=>hb.classList.remove("sethl"),3600)}}});
$("#main").addEventListener("dragstart",e=>{const c=e.target.closest&&e.target.closest("[data-tk]");if(c){dragId=c.dataset.tk;e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",dragId)}});
$("#main").addEventListener("dragover",e=>{const c=e.target.closest&&e.target.closest("[data-col]");if(c&&dragId){e.preventDefault();document.querySelectorAll(".dr").forEach(x=>x!==c&&x.classList.remove("dr"));c.classList.add("dr")}});
$("#main").addEventListener("drop",e=>{const c=e.target.closest&&e.target.closest("[data-col]");if(c&&dragId){e.preventDefault();const t=tk(dragId);dragId=null;if(t){if(t.col!==c.dataset.col)setCol(t,c.dataset.col);save()}render()}});
$("#main").addEventListener("dragend",()=>{dragId=null;document.querySelectorAll(".dr").forEach(x=>x.classList.remove("dr"))});
$("#main").addEventListener("keydown",e=>{const d=e.target.dataset&&e.target.dataset.addday;if(d!=null&&e.key==="Enter"&&e.target.value.trim()){S.tasks.push(tkNew({id:uid(),cr:TODAY,title:e.target.value.trim(),note:"",due:d,col:"todo"}));save();render();const n=document.querySelector(`[data-addday="${d}"]`);if(n)n.focus()}});
$("#main").addEventListener("dragover",e=>{const c=e.target.closest&&e.target.closest("[data-day]");if(c&&dragId){e.preventDefault();document.querySelectorAll(".dr").forEach(x=>x!==c&&x.classList.remove("dr"));c.classList.add("dr")}});
$("#main").addEventListener("drop",e=>{const c=e.target.closest&&e.target.closest("[data-day]");if(c&&dragId){e.preventDefault();const t=tk(dragId),k=c.dataset.day;dragId=null;if(t&&(t.due||"")!==k){const o=t.due||"none";t.due=k;tkLog(t,"edited","Due "+o+" \u2192 "+(k||"none"));save()}render()}});
$("#main").addEventListener("keydown",e=>{const p=e.target.dataset&&e.target.dataset.addpri;if(p!=null&&e.key==="Enter"&&e.target.value.trim()){S.tasks.push(tkNew({id:uid(),cr:TODAY,title:e.target.value.trim(),note:"",due:"",pri:p,col:"todo"}));save();render();const n=document.querySelector(`[data-addpri="${p}"]`);if(n)n.focus()}});
$("#main").addEventListener("dragover",e=>{const c=e.target.closest&&e.target.closest("[data-pri]");if(c&&c.classList.contains("kc")&&dragId){e.preventDefault();document.querySelectorAll(".dr").forEach(x=>x!==c&&x.classList.remove("dr"));c.classList.add("dr")}});
$("#main").addEventListener("drop",e=>{const c=e.target.closest&&e.target.closest("[data-pri]");if(c&&c.classList.contains("kc")&&dragId){e.preventDefault();const t=tk(dragId),k=c.dataset.pri;dragId=null;if(t&&(t.pri||"")!==k){const o=PL[t.pri]||"None";t.pri=k;tkLog(t,"edited","Priority "+o+" \u2192 "+(PL[k]||"None"));save()}render()}});

let pdat="",pcov="",pcT="dlg",pfr="",pfimg="",pdatPos=null,pcovPos=null,pfT=null,pavCard=false;
const FRS=[["","None"],["ring","Ring"],["gold","Gold"],["rainbow","Rainbow"],["dash","Dashed"],["double","Double"],["glow","Glow"],["custom","Custom"]];
function drawFrame(){const w=$("#ppw"),o=w.querySelector(".frm");if(o)o.remove();w.insertAdjacentHTML("beforeend",frh({frame:pfr,frameImg:pfimg,frameT:pfT}));$("#pfk").innerHTML=FRS.map(([k,n])=>`<button type="button" class="btn ghost sm ${pfr===k?"on":""}" role="radio" aria-checked="${pfr===k}" data-fr="${k}">${n}</button>`).join("");if(window.ppSync)window.ppSync()}
const frNorm=o=>{o=o&&typeof o==="object"?o:{};const n=(v,d,a,b)=>{v=+v;return isFinite(v)?Math.min(b,Math.max(a,v)):d};return{s:n(o.s,1,.5,2),x:n(o.x,0,-50,50),y:n(o.y,0,-50,50)}};
const frSty=t=>{const f=frNorm(t);return f.s===1&&!f.x&&!f.y?"":`--fs:${f.s.toFixed(3)};--fx:${f.x.toFixed(1)}%;--fy:${f.y.toFixed(1)}%;`};
const frh=p=>{const k=p.frame;if(!k)return"";const st=frSty(p.frameT);if(k==="custom")return p.frameImg?`<i class="frm frm-custom" aria-hidden="true" style="${st}background-image:url(${p.frameImg})"></i>`:"";return`<i class="frm frm-${esc(k)}" aria-hidden="true"${st?` style="${st}"`:""}></i>`};
const avh=(p,big)=>p.pic?`<img src="${p.pic}" alt=""${pstyle(p.picPos)?` style="${pstyle(p.picPos)}"`:""}>`:`<span>${esc(((p.name||"").trim()[0]||"?").toUpperCase())}</span>`;
const MOODL=["Rough","Low","Okay","Good","Great"],todayMood=()=>{const m=Math.round(+(jmoodE()||{}).mood);return m>=1&&m<=5?m:0};
const moodBtns=()=>[1,2,3,4,5].map(i=>`<button class="mood ${todayMood()===i?"on":""}" data-tm="${i}" title="${MOODL[i-1]}" aria-label="Mood ${i} of 5: ${MOODL[i-1]}">${face(i)}</button>`).join("");
let whyHide=false;
function drawProf(){if(!plug("profile")){$("#prof").style.display="none";$("#pb").hidden=true;return}$("#prof").style.display="";const p=S.profile,n=(p.name||"").trim(),tt=plug("ach")?titleOf(pTitles(p)[0]):null,m=todayMood(),w=(jmoodE()||{}).why;
 $("#prof").dataset.tip=n||"Add your name";$("#prof").innerHTML=`<span class="avw"><span class="av">${avh(p)}</span>${frh(p)}${m?"":`<i class="dot"></i>`}</span><span class="pn"><span class="pnn">${n?esc(n):"Add your name"}</span>${tt?`<small class="ptag">${tgh(tt,10)}</small>`:""}</span>${m?`<span class="pm" title="Today’s mood: ${MOODL[m-1]}">${face(m)}</span>`:""}`;
 const pb=$("#pb");pb.hidden=!!m&&(!!w||whyHide);
 pb.innerHTML=!m?`<b>How’s your mood today?</b><div class="row" style="gap:0;justify-content:space-between;margin-top:8px">${moodBtns()}</div>`:(w||whyHide)?"":`<b>Why are you feeling ${MOODL[m-1].toLowerCase()}?</b><input type="text" class="why" data-why data-d="@today" maxlength="140" placeholder="One line is enough" style="margin-top:8px" aria-label="Why are you feeling this way?"><div class="row between" style="margin-top:6px"><button class="btn ghost sm" data-whyx="1">Not now</button><span class="mini" style="padding:0">Enter to save</span></div>`}
const saveWhy=(d,v)=>{const j=d==="@today"?jmoodE():S.journal[d];if(!j)return;j.why=v.trim().slice(0,140);save();render()};
document.addEventListener("change",e=>{const i=e.target.closest&&e.target.closest("[data-why]");if(i)saveWhy(i.dataset.d,i.value)});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches&&e.target.matches("[data-why]")){e.preventDefault();e.target.blur()}});
document.addEventListener("click",e=>{if(e.target.closest("[data-whyx]")){whyHide=true;render()}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-tm]");if(b&&b.dataset.tm>=1&&b.dataset.tm<=5){const t=jall().find(x=>x.j.date===TODAY&&x.j.mood)||jall().find(x=>x.j.date===TODAY),j=t?t.j:S.journal[jnew(TODAY)];j.mood=j.mood===+b.dataset.tm?0:+b.dataset.tm;save();render()}});
function drawCov(){const e=$("#pcp"),c=document.querySelector(".pcv");if(c&&c.offsetWidth>0&&c.offsetHeight>0){e.style.aspectRatio=(c.offsetWidth/c.offsetHeight).toFixed(4);e.style.height="auto";e.style.minHeight="48px"}e.classList.toggle("grad",!pcov);e.style.backgroundImage="";e.innerHTML=pcov?`<img class="pci" src="${pcov}" alt="" style="${pstyle(pcovPos)}">`:"Theme gradient (no cover photo)";e.style.color=pcov?"":"#fff";$("#pcpos").hidden=!pcov}
function readCover(f,cb){readImg(f,1600,cb,.78)}
function readImg(f,max,cb,q){if(isGif(f))return readGif(f,max>500?"cover":"pic",cb);const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{if(!im.width||!im.height)return uiAlert("That image could not be used.");const k=Math.min(1,max/Math.max(im.width,im.height)),w=Math.max(1,Math.round(im.width*k)),h=Math.max(1,Math.round(im.height*k)),c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d"),png=/png|gif|webp|svg/.test(f.type||"");if(!png){x.fillStyle="#fff";x.fillRect(0,0,w,h)}x.drawImage(im,0,0,w,h);cb(png?c.toDataURL("image/png"):c.toDataURL("image/jpeg",q||.88))};im.onerror=()=>uiAlert("That file could not be read as an image.");im.src=r.result};r.readAsDataURL(f)}
function profAchUI(){const on=plug("ach"),b=document.querySelector('[data-psec="psec-title"]'),sc=document.getElementById("psec-title");if(b)b.style.display=on?"":"none";if(sc&&!on)sc.classList.remove("on")}
function openProf(){profAchUI();pfr=S.profile.frame||"";pfimg=S.profile.frameImg||"";pfT=frNorm(S.profile.frameT);pcov=S.profile.cover||"";pcovPos=pnorm(S.profile.coverPos);drawCov();pdat=S.profile.pic||"";pdatPos=pnorm(S.profile.picPos);$("#pn").value=S.profile.name||"";$("#pbio").value=S.profile.bio||"";$("#pbioc").textContent=($("#pbio").value.length)+"/280";drawPp();ptits=pTitles(S.profile);drawTitles();drawFrame();$("#pdlg").showModal()}
