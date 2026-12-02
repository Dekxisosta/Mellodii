/* icon categories + one "Uploads" category for the user's own stickers */
const ICATS=[["Health & fitness","heart dumbbell bike shoe yoga pill smile bed brain"],["Food & drink","drop coffee apple utensils"],["Nature & weather","leaf tree flower paw sun moon cloud wind umbrella mountain flame"],["Learning & mind","book pen bulb cap bookmark code eye"],["Creative & media","brush palette music headphones mic camera gamepad sparkles"],["Work & life","briefcase wallet cart mail chat phone bell clock hourglass repeat lock home"],["Travel","globe plane car compass pin"],["Goals & awards","flag target trophy medal crown rocket star shield gift bolt"]].map(c=>[c[0],c[1].split(" ")]);
var pickCat="All",trayCat="All",gCat="All";
function stCats(list){const have=new Set(list.map(x=>x.slice(2))),used=new Set(),out=[];
 ICATS.forEach(([n,a])=>{const f=a.filter(x=>have.has(x));f.forEach(x=>used.add(x));if(f.length)out.push([n,f.map(x=>"i:"+x)])});
 const rest=list.filter(x=>!used.has(x.slice(2)));if(rest.length)out.push(["Other",rest]);return out}
function catPicker(list,cur,ta,item,upBtn,note){
 const cats=stCats(list),sc=S.scats||[],all=S.stickers,idsOf=a=>a.map(k=>"s:"+k.id),ups=idsOf(all),un=idsOf(all.filter(k=>!k.cat)),inCat=c=>idsOf(all.filter(k=>k.cat===c)),q=stQ.trim().toLowerCase();
 const ids=["All",...cats.map(c=>c[0]),"Uploads",...sc.map(c=>"c:"+c)];if(!ids.includes(cur))cur="All";
 const tab=(id,label,ic,n)=>`<button type="button" role="tab" class="${id===cur&&!q?"on":""}" aria-selected="${id===cur&&!q}" ${ta}="${esc(id)}" title="${esc(label)}${n?" ("+n+")":""}" aria-label="${esc(label)}">${ic}</button>`;
 const rail=`<div class="stpr" role="tablist" aria-label="Categories">${tab("All","All",sv("grid",18))}${cats.map(c=>tab(c[0],c[0],sv(c[1][0].slice(2),18))).join("")}<hr>${tab("Uploads","Uploads",sv("sticker",18),ups.length)}${sc.map(c=>tab("c:"+c,c,`<b>${esc((c.trim()[0]||"?").toUpperCase())}</b>`,inCat(c).length)).join("")}<button type="button" data-scm="1" title="Manage sticker categories" aria-label="Manage sticker categories">${sv("sliders",16)}</button></div>`;
 const tray=(a,btn,empty)=>`<div class="tray">${btn||""}${a.map(item).join("")}${a.length||!empty?"":`<span class="mini" style="padding:8px 4px">${esc(empty)}</span>`}</div>`;
 const noUp=note||"No uploads yet.",noCat="Nothing in this category yet. Use the pencil on an uploaded sticker to move it here.";
 let body;
 if(q){const m=[...cats.flatMap(c=>c[1]),...ups].filter(s=>stname(s).toLowerCase().includes(q));body=m.length?tray(m):`<p class="mini">No stickers match “${esc(stQ.trim())}”.</p>`}
 else if(cur==="All"){body=cats.map(([n,a])=>`<div class="stsh">${esc(n)}</div>${tray(a)}`).join("")+`<div class="stsh mine">Uploads</div>`+tray(un,upBtn,ups.length?"":noUp)+sc.filter(c=>inCat(c).length).map(c=>`<div class="stsh mine">${esc(c)}</div>${tray(inCat(c))}`).join("")}
 else if(cur==="Uploads")body=tray(ups,upBtn,noUp);
 else if(cur.startsWith("c:"))body=tray(inCat(cur.slice(2)),upBtn,noCat);
 else body=tray(cats.find(c=>c[0]===cur)[1]);
 return `<div class="stpx"><div class="stpq"><input type="text" class="stq" value="${esc(stQ)}" maxlength="30" placeholder="Find the perfect sticker" aria-label="Search stickers" autocomplete="off"></div><div class="stpm">${rail}<div class="stpb stbody">${body}</div></div><div class="stpf"><span class="stpv"></span><span class="stpn">Hover a sticker to preview it</span></div></div>`}
function trayHtml(){const A=allSt();
 return favRow("data-fj")+catPicker(A.filter(s=>s.startsWith("i:")),trayCat,"data-sc",s=>{const n=A.indexOf(s);return stw(s,n,`data-as="${n}" title="${esc(stname(s))}${s.startsWith("s:")?" (right-click to edit)":""}"`)},upTile('data-a="upload"'))}
let jq="",jfc="";
const UNC="Uncategorized",allCats=()=>[...CATS,UNC],hcat=h=>CATS.includes(h.cat)?h.cat:UNC,jcatOf=j=>CATS.includes(j.cat)?j.cat:UNC;
const syncCats=()=>{CATS.length=0;CATS.push(...S.cats)};
const catOpts=v=>allCats().map(c=>`<option ${c===v?"selected":""}>${esc(c)}</option>`).join("");
const stname=x=>x.startsWith("s:")?((S.stickers.concat(S.trash)).find(z=>"s:"+z.id===x)||{}).name||"":x.replace(/^i:/,"");
const fdate=k=>new Date(k+"T00:00").toLocaleDateString("en",{weekday:"long",month:"long",day:"numeric",year:"numeric"});
const jall=()=>Object.entries(S.journal).map(([id,j])=>({id,j})).sort((a,b)=>(b.j.date>a.j.date)-(b.j.date<a.j.date)||(b.j.ts||0)-(a.j.ts||0));
const jnew=d=>{const id=uid();S.journal[id]={mood:0,text:"",st:[],date:d||TODAY,ts:Date.now(),tm:nowHM()};return id};
const jlatest=d=>{const a=jall().find(x=>x.j.date===d);return a&&a.id};
const jmoodE=()=>{const a=jall().find(x=>x.j.date===TODAY&&x.j.mood);return a&&a.j};
let jpg=0,jfm=0,jfo=false,jdc=null;const JPER=6;
function jmatch(j,id){if(jfc&&jcatOf(j)!==jfc)return false;if(jfm&&j.mood!==jfm)return false;const w=jq.toLowerCase().split(/\s+/).filter(Boolean);if(!w.length)return true;
 const hay=[j.date,fdate(j.date),jcatOf(j),j.text||"",j.why||"",j.mood?`mood ${j.mood} ${j.mood}/5 ${MOODL[j.mood-1]}`:"no mood",(j.st||[]).map(stname).join(" ")].join(" ").toLowerCase();return w.every(x=>hay.includes(x)||SX.has(x,"j:"+id))}
function jlist(){const L=jall().filter(x=>jmatch(x.j,x.id)),pages=Math.max(1,Math.ceil(L.length/JPER));jpg=Math.min(jpg,pages-1);
 const pg=L.slice(jpg*JPER,jpg*JPER+JPER),pager=pages>1?`<div class="row pager"><button class="btn ghost sm" data-jp="-1" ${jpg?"":"disabled"}>Prev</button><span class="mini" style="padding:0">Page ${jpg+1} of ${pages}</span><button class="btn ghost sm" data-jp="1" ${jpg<pages-1?"":"disabled"}>Next</button></div>`:"";
 return `<p class="mini" style="padding:0 0 8px">${L.length} entr${L.length===1?"y":"ies"}</p>`+(pg.map(({id,j})=>`<div class="je${j.cover?" hascv":""} ${id===jd?"on":""}" data-jd="${id}">${j.cover?`<span class="jmk" aria-hidden="true"><img src="${j.cover}" alt=""${pstyle(j.coverPos)?` style="${pstyle(j.coverPos)}"`:""}></span>`:""}<b>${j.date}</b>${j.tm?` <span style="color:var(--mute)">${j.tm}</span>`:""}${j.mood?` <span style="color:var(--mute)">${MOODL[j.mood-1]} ${j.mood}/5</span>`:""} <span class="tag">${esc(jcatOf(j))}</span><small>${esc(mdPlain(j.text||"").slice(0,60))||"(no text)"}</small>${j.why?`<small><i>Why: ${esc(j.why)}</i></small>`:""}</div>`).join("")||`<div class="empty">${jq||jfc||jfm?"No entries match.":"No entries yet."}</div>`)+pager}
function fpop(){const cs=allCats(),ch=(on,att,t)=>`<button class="fch ${on?"on":""}" ${att} aria-pressed="${!!on}">${t}</button>`;
 return `<b>Category</b><div class="tray">${ch(!jfc,'data-jfc="-1"',"All")}${cs.map((c,i)=>ch(jfc===c,`data-jfc="${i}"`,esc(c))).join("")}</div><b>Mood</b><div class="tray">${ch(!jfm,'data-jfm="0"',"Any")}${MOODL.map((m,i)=>ch(jfm===i+1,`data-jfm="${i+1}"`,m)).join("")}</div><button class="btn ghost sm" data-jfx="1">Clear filters</button>`}
function jModal(e){return `<dialog id="jmod" class="jmod" aria-label="Mood details, category and stickers"><div class="jhd"><b>Mood details, category and stickers</b><button type="button" class="btn ghost sm" data-jclose="1">Done</button></div><label for="jw">Why this mood?</label><input type="text" id="jw" class="why" data-why data-d="${jd}" maxlength="140" value="${esc(e.why||"")}" placeholder="One line is enough">
 <div class="g2"><div><label for="jcat">Category</label><select id="jcat">${catOpts(jcatOf(e))}</select></div><div><label>&nbsp;</label><button class="btn ghost sm" data-cm="1">Manage categories</button></div></div>
 <label>Stickers on this entry (click to remove)</label><div class="tray" style="min-height:42px">${(e.st||[]).map((s,i)=>`<button class="stk big" data-rs="${i}">${icon(s,28,1)}</button>`).join("")||`<span class="mini" style="padding:8px 0">None yet. Use the sticker picker below.</span>`}</div>
 <label>Add a sticker</label><div class="stpw" data-stpw="jrn"><button type="button" class="btn ghost" data-stt="jrn" aria-haspopup="dialog" aria-expanded="${jstOpen}">${sv("sticker",16)}Open sticker picker</button><div class="stpop${jstUp?" up":""}" ${jstOpen?"":"hidden"}>${jstOpen?trayHtml():""}</div></div></dialog>`}
function jEditor(){const e=S.journal[jd]||null,nb="";if(e&&wSmall())return jSmall(e);
 const ed=!e?`<div class="card"><div class="empty">No entries yet. Write as many as you like each day.<br><br>${nb}</div></div>`:
 `<div class="card dmain">${e.cover?`<div class="jcv"><img src="${e.cover}" alt="Cover photo for this entry" style="${pstyle(e.coverPos)}"><div class="row"><button class="btn sm" data-cv="pos">Reposition</button><button class="btn sm" data-cv="add">Change</button><button class="btn sm" data-cv="rm">Remove</button></div></div>`:`<button class="jcadd" data-cv="add">${sv("up",16,2.5)} Add cover photo</button>`}<input type="file" id="jcf" accept="image/*" hidden>
 <div class="jhd"><b>${esc(fdate(e.date))}${e.tm?" · "+e.tm:""}</b><span class="row" style="gap:8px">${wPinBtn("journal")}<button type="button" class="btn ghost sm" data-jmod="1">Details</button><button class="btn sm ${jdc===jd?"dng":"ghost"}" data-jdel="1">${jdc===jd?"Click again to delete":"Delete entry"}</button></span></div>
 <input type="text" id="jtitle" class="dtitle" maxlength="120" value="${esc(e.title||"")}" placeholder="Title (optional)" aria-label="Journal entry title">
 <div class="row wrap"><input type="date" id="jdate" value="${e.date}" max="${TODAY}" style="width:auto"><div class="row" style="gap:2px">${[1,2,3,4,5].map(i=>`<button class="mood ${e.mood===i?"on":""}" data-m="${i}" aria-label="Mood ${i} of 5">${face(i)}</button>`).join("")}</div></div>
 ${mdBox("jted",e.text||"","What went well? What was hard?")}${jModal(e)}</div>`;
 return ed}
const usage=id=>({j:Object.values(S.journal).concat(S.notes||[],S.docs||[]).filter(j=>(j.st||[]).includes("s:"+id)).length,h:S.habits.filter(h=>h.icon==="s:"+id).length});
function stkPanel(){
 const card=k=>{const u=usage(k.id),n=u.j+u.h;return `<button class="skc" data-sk="${k.id}" aria-label="Edit sticker ${esc(k.name)}, ${n} use${n===1?"":"s"}"><img src="${k.data}" alt=""><span class="ov"><b>${esc(k.name)}</b><small>${n} use${n===1?"":"s"}</small></span></button>`};
 const tr=k=>`<div class="hb"><span class="stk"><img src="${k.data}" alt=""></span><div class="nm">${esc(k.name)}<small>deleted ${esc(k.at||"")}</small></div><button class="btn ghost sm" data-tr="${k.id}">Restore</button><button class="btn ghost sm" data-tx="${k.id}">Delete forever</button></div>`;
 return (S.trash.length?`<div class="card"><div class="row between"><h2>Recently deleted (${S.trash.length})</h2><button class="btn ghost sm" data-te="1">Empty</button></div><p class="sub">Journal entries show a placeholder for these until you restore them.</p>${S.trash.map(tr).join("")}</div>`:"")}
function navState(b){if(!b)return;const bar=b.closest(".nbar");if(!bar)return;const l=bar.querySelector('[data-sc="-1"]'),r=bar.querySelector('[data-sc="1"]'),m=b.scrollWidth-b.clientWidth;l.disabled=b.scrollLeft<=1;r.disabled=b.scrollLeft>=m-1}
function navFix(x){const b=document.querySelector(".nbar .dtabs,.nbar .htabs");if(!b)return;b.scrollLeft=x||0;const a=b.querySelector("button.on");if(a){const bl=b.getBoundingClientRect(),al=a.getBoundingClientRect();if(al.left<bl.left)b.scrollLeft+=al.left-bl.left-8;else if(al.right>bl.right)b.scrollLeft+=al.right-bl.right+8}navState(b)}
(()=>{let raf=0,tm=0,hold=false,box=null,dir=0,last=0,btn=null;const bx=t=>{const bar=t.closest(".nbar");return bar&&bar.querySelector(".dtabs,.htabs")};
const step=ts=>{if(!hold)return;const dt=Math.min(40,ts-(last||ts));last=ts;box.scrollLeft+=dir*dt*0.7;navState(box);if((dir<0&&box.scrollLeft<=0)||(dir>0&&box.scrollLeft>=box.scrollWidth-box.clientWidth-1)){stop(true);return}raf=requestAnimationFrame(step)};
function stop(){clearTimeout(tm);cancelAnimationFrame(raf);hold=false;last=0}
document.addEventListener("pointerdown",e=>{const t=e.target.closest&&e.target.closest(".nsc");if(!t||e.button>0||t.disabled)return;btn=t;box=bx(t);dir=+t.dataset.sc;hold=false;try{t.setPointerCapture(e.pointerId)}catch(x){}clearTimeout(tm);tm=setTimeout(()=>{hold=true;last=0;raf=requestAnimationFrame(step)},220)});
const up=e=>{const t=e.target.closest&&e.target.closest(".nsc");if(!t||t!==btn)return;const wasHold=hold;stop();btn=null;if(!wasHold&&e.type==="pointerup"&&box){box.scrollBy({left:dir*Math.max(120,box.clientWidth*.5),behavior:"smooth"});setTimeout(()=>navState(box),350)}};
document.addEventListener("pointerup",up);document.addEventListener("pointercancel",up);
document.addEventListener("contextmenu",e=>{if(e.target.closest&&e.target.closest(".nsc"))e.preventDefault()});
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(".nsc");if(!t||e.detail!==0)return;const b=bx(t);b.scrollBy({left:+t.dataset.sc*Math.max(120,b.clientWidth*.5),behavior:"smooth"});setTimeout(()=>navState(b),350)});
document.addEventListener("scroll",e=>{const t=e.target;if(t&&t.classList&&(t.classList.contains("dtabs")||t.classList.contains("htabs")))navState(t)},true);
addEventListener("resize",()=>navState(document.querySelector(".nbar .dtabs,.nbar .htabs")))})();
