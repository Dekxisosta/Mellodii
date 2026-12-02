/* ===== Notebook: Journal, Notes and Docs share one library, one overview and one side panel ===== */
var wt="journal",wv="ovw",wq="",wtf="all",wcf="all",wlf="",wpo=false,wmf=0,wsort="recent",wgrp="none",wfo=false,ncur=null,wdc=null,wRf=0,wlibOpen=false,wlibLast=null;
const WT={journal:{l:"Journal",h:"Journal entries",c:PAL[1],p:"journal"},note:{l:"Note",h:"Notes",c:PAL[0],p:"notes"},doc:{l:"Doc",h:"Docs",c:PAL[2],p:"docs"}};
const wOn=k=>plug(WT[k].p),wTypes=()=>Object.keys(WT).filter(wOn);
const wCats=()=>[...new Set([...CATS,...(S.ncats||[])])];
const wCatI=c=>{const i=wCats().indexOf(c);return i<0?999:i},wCol=c=>PAL[Math.max(0,wCats().indexOf(c))%PAL.length];
const wShort=d=>new Date(d+"T00:00").toLocaleDateString("en",{weekday:"short",month:"short",day:"numeric"});
const wMetaT=ts=>"Edited "+new Date(ts).toLocaleString(undefined,{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
const wNote=()=>S.notes.find(n=>n.id===ncur)||null;
function wAlias(v){if(v==="journal"){wt="journal";wv="edit"}else{wtf=v==="notes"?"note":"doc";wv="ovw"}view="write"}
function wJts(j){const m=/^(\d+):(\d+)/.exec(j.tm||"");return +new Date((j.date||TODAY)+"T00:00")+(m?(+m[1]*60+ +m[2])*6e4:0)}
function wAll(){const o=[];
 if(wOn("journal"))Object.keys(S.journal).forEach(id=>{const j=S.journal[id];o.push({t:"journal",id,ts:wJts(j),cat:CATS.includes(j.cat)?j.cat:"",pin:!!j.pin,labels:[],src:j})});
 if(wOn("note"))S.notes.forEach(n=>o.push({t:"note",id:n.id,ts:n.mod||n.created||0,cat:n.cat||"",pin:!!n.pin,labels:n.labels||[],src:n}));
 if(wOn("doc"))(S.docs||[]).forEach(d=>o.push({t:"doc",id:d.id,ts:d.upd||0,cat:d.cat||"",pin:!!d.pin,labels:[],src:d}));
 return o}
const wTitle=x=>x.t==="journal"?(x.src.title||wShort(x.src.date)+(x.src.tm?", "+x.src.tm:"")):(x.src.title||"Untitled");
const wText=x=>x.t==="journal"?(x.src.text||""):(x.src.body||"");
const wSnip=(x,n)=>mdPlain(wText(x)).slice(0,n);
const wSK=x=>x.t==="journal"?x.src.date:wTitle(x);
function wHay(x){const s=x.src,h=[WT[x.t].l,wTitle(x),wText(x),x.cat,x.labels.join(" ")];
 if(x.t==="journal")h.push(s.date,fdate(s.date),s.why||"",s.mood?`mood ${s.mood} ${MOODL[s.mood-1]}`:"no mood",(s.st||[]).map(stname).join(" "));
 return h.join(" ").toLowerCase()}
const wActive=()=>!!(wq.trim()||wtf!=="all"||wcf!=="all"||wlf||wpo||wmf);
function wMatch(x){
 if(wtf!=="all"&&x.t!==wtf)return false;
 if(wcf==="none"){if(x.cat)return false}else if(wcf.startsWith("c:")&&x.cat!==wcf.slice(2))return false;
 if(wlf&&!x.labels.includes(wlf))return false;
 if(wpo&&!x.pin)return false;
 if(wmf&&!(x.t==="journal"&&x.src.mood===wmf))return false;
 const w=wq.toLowerCase().split(/\s+/).filter(Boolean);return !w.length||w.every(s=>wHay(x).includes(s)||SX.has(s,x.t[0]+":"+x.id))}
function wList(){const c={recent:(a,b)=>b.ts-a.ts,title:(a,b)=>wSK(a).localeCompare(wSK(b),undefined,{sensitivity:"base"}),type:(a,b)=>a.t.localeCompare(b.t)||b.ts-a.ts,cat:(a,b)=>wCatI(a.cat)-wCatI(b.cat)||b.ts-a.ts}[wsort]||((a,b)=>b.ts-a.ts);
 return wAll().filter(wMatch).sort((a,b)=>(b.pin-a.pin)||c(a,b))}
function wSelId(){return wt==="journal"?(S.journal[jd]?jd:null):wt==="note"?(wNote()?ncur:null):(dget()?dcur:null)}
function wSel(k,id){wOptsOpen=false;wt=k;if(k==="journal")jd=id;else if(k==="note")ncur=id;else dcur=id;jdc=null;ddc=null;wdc=null}
function wPurge(){const ed=wv==="edit";
 Object.keys(S.journal).forEach(k=>{const j=S.journal[k];if(ed&&wt==="journal"&&k===jd)return;if(!(j.text||j.mood||j.why||j.cover||(j.st||[]).length))delete S.journal[k]});
 S.notes=S.notes.filter(n=>(ed&&wt==="note"&&n.id===ncur)||n.title||n.body||n.labels.length);
 S.docs=(S.docs||[]).filter(d=>(ed&&wt==="doc"&&d.id===dcur)||d.title||d.body);
 if(!S.journal[jd])jd=null}
function wPinBtn(k){const s=k==="journal"?S.journal[jd]:k==="note"?wNote():dget(),on=!!(s&&s.pin);
 return `<button type="button" class="btn sm ${on?"":"ghost"}" data-wpin="cur" aria-pressed="${on}">${sv("tack",14)}${on?"Pinned":"Pin"}</button>`}
const wDocCat=d=>`<div class="row wrap wnmeta" style="gap:8px;margin:6px 0"><select id="dcat" aria-label="Document category" style="width:auto"><option value="">Uncategorized</option>${wCats().map(c=>`<option ${c===d.cat?"selected":""}>${esc(c)}</option>`).join("")}</select></div>`;
const wLabs=n=>n.labels.map(l=>`<span class="tag nlc">#${esc(l)}<button type="button" class="nib" data-wlrm="${esc(l)}" aria-label="Remove label ${esc(l)}">\u00d7</button></span>`).join("");
function stSec(o){return `<div class="wstk"><label>Stickers</label><div class="tray">${(o.st||[]).map((v,i)=>`<button type="button" class="stk${i<2?" shown":""}" data-rs="${i}" title="Remove sticker${i<2?" (shown on the card)":""}" aria-label="Remove sticker ${i+1}">${icon(v,24,1)}</button>`).join("")||`<span class="mini" style="padding:0">None yet.</span>`}</div><p class="mini" style="padding:0 0 6px">The first 2 show on the card. Tap one to remove it.</p><div class="stpw" data-stpw="jrn"><button type="button" class="btn ghost sm" data-stt="jrn" aria-haspopup="dialog" aria-expanded="${jstOpen}">${sv("sticker",14)}Add sticker</button><div class="stpop${jstUp?" up":""}" ${jstOpen?"":"hidden"}>${jstOpen?trayHtml():""}</div></div></div>`}
var wOptsOpen=false;
const wSmall=()=>matchMedia("(max-width:820px),(pointer:coarse) and (max-width:1100px)").matches;
function wOpts(o,cat){if(true)return"";const st=(o.st||[]).length,lb=(o.labels||[]).map(l=>"#"+esc(l)).join(" ");
 return `<details class="wopts"${wOptsOpen||jstOpen?" open":""}><summary><b>Details</b><span>${esc(cat||"No category")}${lb?" \u00b7 "+lb:""}${st?" \u00b7 "+st+" sticker"+(st===1?"":"s"):""}</span></summary>`}
const wOptsEnd=()=>"";
/* ===== phone editors: title and markdown fill the screen, everything else in one Options dropdown ===== */
function wShell(meta,opts,title,md,tail){
 return `<div class="card dmain wfull"><div class="wtop"><button type="button" class="btn ghost wback2" data-wv="ovw" aria-label="Back to all items">\u2039</button><span class="wtl">${meta}</span><details class="wdd"${wOptsOpen?" open":""}><summary>Options<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><div class="wddp">${opts}</div></details></div>${title}${md}${tail}</div>`}
const wCvr=(has,img,pos,att)=>has?`<div class="wcvr"><img src="${img}" alt="Cover photo" style="${pstyle(pos)}"><div class="row"><button type="button" class="btn sm ghost" data-${att}="pos">Reposition</button><button type="button" class="btn sm ghost" data-${att}="add">Change</button><button type="button" class="btn sm ghost" data-${att}="rm">Remove</button></div></div>`:`<button type="button" class="wddi" data-${att}="add">${sv("up",16,2.5)}<span>Add cover photo</span></button>`;
function jSmall(e){
 const mood=[1,2,3,4,5].map(i=>`<button type="button" class="mood ${e.mood===i?"on":""}" data-m="${i}" aria-label="Mood ${i} of 5">${face(i)}</button>`).join("");
 const opts=wCvr(!!e.cover,e.cover,e.coverPos,"cv")+`<div class="wddr"><label for="jdate">Date</label><input type="date" id="jdate" value="${e.date}" max="${TODAY}"></div><div class="wddr"><span>Mood</span><div class="row" style="gap:2px">${mood}</div></div><div class="wddg">${wPinBtn("journal")}<button type="button" class="btn ghost sm" data-jmod="1">Why, category, stickers</button><button type="button" class="btn sm ${jdc===jd?"dng":"ghost"}" data-jdel="1">${jdc===jd?"Tap again to delete":"Delete entry"}</button></div>`;
 return wShell(esc(wShort(e.date))+(e.tm?" \u00b7 "+e.tm:""),opts,`<input type="text" id="jtitle" class="dtitle" maxlength="120" value="${esc(e.title||"")}" placeholder="Title (optional)" aria-label="Journal entry title">`,mdBox("jted",e.text||"","What went well? What was hard?"),`<input type="file" id="jcf" accept="image/*" hidden>${jModal(e)}`)}
function nSmall(n){
 const opts=`<div class="wddr"><label for="ncat2">Category</label><select id="ncat2" aria-label="Note category"><option value="">Uncategorized</option>${S.ncats.map(c=>`<option ${c===n.cat?"selected":""}>${esc(c)}</option>`).join("")}</select></div><div class="wddr wddl"><label for="nlab2">Labels</label><span id="nlabs2" class="row wrap" style="gap:6px">${wLabs(n)}</span><input type="text" id="nlab2" maxlength="24" placeholder="Add label, press Enter" aria-label="Add label"></div>${stSec(n)}<div class="wddg">${wPinBtn("note")}<button type="button" class="btn sm ${wdc===n.id?"dng":"ghost"}" data-wdel="1">${wdc===n.id?"Tap again to delete":"Delete"}</button></div>`;
 return wShell(`<span id="nmeta">${wMetaT(n.mod)}</span>`,opts,`<input type="text" id="ntitle2" class="dtitle" maxlength="120" value="${esc(n.title)}" placeholder="Untitled" aria-label="Note title">`,mdBox("nbody2",n.body,"Write a note\u2026"),"")}
function dSmall(d){
 const opts=wCvr(!!d.cover,d.cover,d.coverPos,"dcv")+`<div class="wddr"><label for="dcat">Category</label><select id="dcat" aria-label="Document category"><option value="">Uncategorized</option>${wCats().map(c=>`<option ${c===d.cat?"selected":""}>${esc(c)}</option>`).join("")}</select></div>${stSec(d)}<div class="wddg">${wPinBtn("doc")}<button type="button" class="btn ghost sm" data-ddl="1">Download .md</button><button type="button" class="btn sm ${ddc===d.id?"dng":"ghost"}" data-ddel="1">${ddc===d.id?"Tap again to delete":"Delete"}</button></div>`;
 return wShell(`<span id="dmeta">${dmeta(d)}</span>`,opts,`<input type="text" id="dtitle" class="dtitle" maxlength="120" value="${esc(d.title)}" placeholder="Untitled" aria-label="Document title">`,mdBox("dbody",d.body,"Start writing\u2026"),`<input type="file" id="dcf" accept="image/*" hidden>`)}

function nEditor(){const n=wNote();if(!n)return"";if(wSmall())return nSmall(n);
 return `<div class="card dmain"><div class="jhd"><span class="mini" id="nmeta" style="padding:0">${wMetaT(n.mod)}</span><span class="row" style="gap:8px">${wPinBtn("note")}<button type="button" class="btn sm ${wdc===n.id?"dng":"ghost"}" data-wdel="1">${wdc===n.id?"Click again to delete":"Delete"}</button></span></div><input type="text" id="ntitle2" class="dtitle" maxlength="120" value="${esc(n.title)}" placeholder="Untitled" aria-label="Note title">${wOpts(n,n.cat)}<div class="row wrap wnmeta" style="gap:8px;margin:6px 0"><select id="ncat2" aria-label="Note category" style="width:auto"><option value="">Uncategorized</option>${S.ncats.map(c=>`<option ${c===n.cat?"selected":""}>${esc(c)}</option>`).join("")}</select><span id="nlabs2" class="row wrap" style="gap:6px">${wLabs(n)}</span><input type="text" id="nlab2" maxlength="24" placeholder="Add label, press Enter" aria-label="Add label" style="width:170px"></div>${stSec(n)}${wOptsEnd()}${mdBox("nbody2",n.body,"Write a note\u2026")}</div>`}
const wDate=x=>x.t==="journal"?(x.src.title?wShort(x.src.date):""):nDate(x.ts);
function wCard(x){const k=WT[x.t],s=x.src,id=x.t+":"+esc(x.id);let meta="";
 if(x.t==="journal"&&s.mood)meta+=`<span>${MOODL[s.mood-1]} ${s.mood}/5</span>`;
 if(x.cat)meta+=`<span class="tag" style="color:${wCol(x.cat)};border-color:${wCol(x.cat)}">${esc(x.cat)}</span>`;
 meta+=x.labels.map(l=>`<span class="tag">#${esc(l)}</span>`).join("");
 const d=wDate(x);if(d)meta+=`<span style="margin-left:auto">${x.t==="doc"?"Edited ":""}${d}</span>`;
 const sn=wSnip(x,x.t==="note"?240:180),sk=(s.st||[]).slice(0,2),cc=x.cat?wCol(x.cat):k.c,bm=x.t==="journal"&&x.cat,cl=x.t==="doc";
 return `<div class="wcard${sk.length?" hs":""}${bm?" bm":""}${cl?" clip":""}${x.t==="journal"?" wj":""}" role="button" tabindex="0" data-wo="${id}" style="--tc:${k.c};--sk:${sk.length};--cc:${cc};--r:${cl?"-2deg":"2deg"}">${x.t!=="note"?`<span class="wpgw" aria-hidden="true"><span class="wpg"></span></span>`:""}${bm?`<span class="wbm" role="img" aria-label="Category: ${esc(x.cat)}" title="${esc(x.cat)}"></span>`:""}${cl?`<span class="wclip" aria-hidden="true"><svg viewBox="0 0 14 32"><path d="M4.5 9v14a2.5 2.5 0 0 0 5 0V6a4 4 0 0 0-8 0v17a6 6 0 0 0 12 0V10"/></svg></span>`:""}<button type="button" class="nib wpin${x.pin?" on":""}" data-wpin="${id}" aria-pressed="${x.pin}" aria-label="${x.pin?"Unpin":"Pin"} ${k.l.toLowerCase()}" title="${x.pin?"Unpin":"Pin to top"}">${sv("tack",16)}</button>${sk.length?`<span class="wsk" aria-hidden="true">${sk.map(v=>`<span class="wsi">${icon(v,22,1)}</span>`).join("")}</span>`:""}${x.t==="journal"&&s.cover?`<span class="wth"><img src="${s.cover}" alt="" style="${pstyle(s.coverPos)}"></span>`:""}<span class="wtb">${k.l}</span><h3>${x.t==="note"&&!sn?`<i class="qc"></i>`:""}${esc(wTitle(x))}</h3>${sn?`<p>${esc(sn)}</p>`:""}<div class="wmeta">${meta}</div></div>`}
function wCards(L){
 if(!L.length)return `<div class="empty">${wActive()?"Nothing matches these filters.":"Nothing here yet. Add an entry, a note or a doc with the buttons above."}</div>`;
 const G=[],add=(h,x)=>{let g=G.find(y=>y.h===h);if(!g)G.push(g={h,a:[]});g.a.push(x)},hp=L.some(x=>x.pin);
 if(wgrp==="type"){L.forEach(x=>add(WT[x.t].h,x));G.sort((a,b)=>Object.values(WT).findIndex(z=>z.h===a.h)-Object.values(WT).findIndex(z=>z.h===b.h))}
 else if(wgrp==="cat"){L.forEach(x=>add(x.cat||"Uncategorized",x));G.sort((a,b)=>wCatI(a.h)-wCatI(b.h))}
 else if(wgrp==="month")L.forEach(x=>add(new Date(x.ts).toLocaleDateString(undefined,{month:"long",year:"numeric"}),x));
 else L.forEach(x=>add(x.pin?"Pinned":hp?"Everything else":"",x));
 return G.map(g=>(g.h?`<div class="nsec">${g.h==="Pinned"?sv("tack",14):""}${esc(g.h)} <span>${g.a.length}</span></div>`:"")+`<div class="ngrid">${g.a.map(wCard).join("")}</div>`).join("")}
function wRow(x){const k=WT[x.t],sel=x.t===wt&&x.id===wSelId();
 return `<div class="je${sel?" on":""}" data-wo="${x.t}:${esc(x.id)}" role="button" tabindex="0" style="--tc:${k.c}"><span class="wtb">${x.pin?sv("tack",12)+" ":""}${k.l}</span> <b>${esc(wTitle(x))}</b>${x.t==="journal"&&x.src.mood?` <span style="color:var(--mute)">${MOODL[x.src.mood-1]}</span>`:""}${x.cat?` <span class="tag">${esc(x.cat)}</span>`:""}<small>${esc(wSnip(x,70))||"(empty)"}</small></div>`}
const wRows=L=>(L.length?L.slice(0,200).map(wRow).join("")+(L.length>200?`<p class="mini">Showing the first 200. Search or filter to narrow it down.</p>`:""):`<div class="empty">${wActive()?"Nothing matches.":"Nothing here yet."}</div>`);
const wCnt=L=>{const n=wAll().length;return wActive()?`${L.length} of ${n} items`:`${n} item${n===1?"":"s"}`};
function wDo(){const L=wList(),g=$("#wgrid");if(g)g.innerHTML=wCards(L);const l=$("#wlist");if(l)l.innerHTML=wRows(L);const c=$("#wcnt");if(c)c.textContent=wCnt(L);const x=$("#wclr");if(x)x.hidden=!wActive();const c2=$("#wcnt2");if(c2)c2.textContent=L.length;const bt=$(".wlibt");if(bt)bt.classList.toggle("on",wActive());const nn=$("#wlibn");if(nn)nn.textContent=L.length}
function wRefresh(){if(wRf)return;wRf=setTimeout(()=>{wRf=0;wDo()},120)}
const wChip=(att,on,label,n,col)=>`<button type="button" class="nch${on?" on":""}" ${att} aria-pressed="${on}">${col?`<i style="--c:${col}"></i>`:""}${label}${n!==undefined?` <small>${n}</small>`:""}</button>`;
function wAside(L){
 const A=wAll(),T=wTypes(),by=A.filter(x=>wtf==="all"||x.t===wtf),ed=wv==="edit";
 const types=wChip('data-wtf="all"',wtf==="all","All",A.length)+T.map(k=>wChip(`data-wtf="${k}"`,wtf===k,WT[k].l,A.filter(x=>x.t===k).length,WT[k].c)).join("");
 const cc={};by.forEach(x=>{cc[x.cat||""]=(cc[x.cat||""]||0)+1});
 const cats=wChip('data-wcf="all"',wcf==="all","Any category",by.length)+wCats().filter(c=>cc[c]||wcf==="c:"+c).map(c=>wChip(`data-wcf="c:${esc(c)}"`,wcf==="c:"+c,esc(c),cc[c]||0,wCol(c))).join("")+(cc[""]||wcf==="none"?wChip('data-wcf="none"',wcf==="none","Uncategorized",cc[""]||0):"");
 const lb={};if(wOn("note")&&(wtf==="all"||wtf==="note"))S.notes.forEach(n=>n.labels.forEach(l=>lb[l]=(lb[l]||0)+1));if(wlf&&!lb[wlf])wlf="";
 const LB=Object.keys(lb).sort((a,b)=>lb[b]-lb[a]||a.localeCompare(b));
 const flt=`<section class="wsec"><h4>Category</h4><div class="nchips" role="group" aria-label="Filter by category">${cats}</div></section>${LB.length?`<section class="wsec"><h4>Labels</h4><div class="nchips" role="group" aria-label="Filter by label">${LB.map(l=>wChip(`data-wlf="${esc(l)}"`,wlf===l,"#"+esc(l),lb[l])).join("")}</div></section>`:""}${wtf==="journal"?`<section class="wsec"><h4>Mood</h4><div class="nchips" role="group" aria-label="Filter by mood">${MOODL.map((m,i)=>wChip(`data-wmf="${i+1}"`,wmf===i+1,m)).join("")}</div></section>`:""}
<section class="wsec"><h4>Sort and group</h4><div class="wrow"><button type="button" class="btn ${wpo?"":"ghost"} sm" data-wpo="1" aria-pressed="${wpo}">${sv("tack",14)}Pinned only</button><label class="wsel"><span>Sort</span><select id="wsort">${[["recent","Recently active"],["title","Title A\u2013Z"],["type","Type"],["cat","Category"]].map(o=>`<option value="${o[0]}" ${wsort===o[0]?"selected":""}>${o[1]}</option>`).join("")}</select></label>${ed?"":`<label class="wsel"><span>Group by</span><select id="wgrp">${[["none","Pinned first"],["type","Type"],["cat","Category"],["month","Month"]].map(o=>`<option value="${o[0]}" ${wgrp===o[0]?"selected":""}>${o[1]}</option>`).join("")}</select></label>`}</div></section>
<section class="wsec wact"><div class="row wrap" style="gap:8px;margin-bottom:10px">${wOn("note")?`<button type="button" class="btn ghost sm" data-ncm="1">${sv("tag",14)}Note categories</button>`:""}<button type="button" class="btn ghost sm" data-ntr="1" aria-haspopup="dialog">${sv("tmtrash",14)}Recently deleted${ntCount()?` <small>${ntCount()}</small>`:""}</button><button type="button" class="btn ghost sm" id="wclr" data-wclr="1"${wActive()?"":" hidden"}>Clear filters</button></div><p class="mini" style="padding:0">${wSmall()?"Tip: press and hold any card for quick actions.":"Tip: right-click any card or list item for quick actions."}</p></section>`;
 const top=`<section class="wsec"><h4>Search</h4><div class="nsrch">${sv("nsearch")}<input type="text" id="wq" value="${esc(wq)}" placeholder="Search journal, notes and docs" aria-label="Search journal, notes and docs"></div></section>${wOn("note")?`<section class="wsec"><h4>Quick note</h4><div class="nqa wqa"><input type="text" id="wqa" maxlength="200" placeholder="Quick note\u2026 Enter to save" aria-label="Quick note"><button type="button" class="btn ghost sm" data-wqa="1">Add</button></div></section>`:""}<section class="wsec"><h4>Type</h4><div class="nchips">${types}</div></section>`;
 if(!ed)return `<div class="dlst wfil">${top}${flt}<p class="mini" id="wcnt">${wCnt(L)}</p></div>`;
 return `<div class="wfil2">${top}<details class="wflt"${wfo?" open":""}><summary>Filters${wActive()?" (on)":""}</summary>${flt}</details><p class="mini" id="wcnt">${wCnt(L)}</p></div><div class="dlst"><div id="wlist">${wRows(L)}</div>${wOn("journal")?`<details class="jdet2"><summary>Sticker library</summary>${stkPanel()}</details>`:""}</div>`}
const WSTOP=new Set("that this with have from they were been will would there their what when your about which could should them then than into just like some more also very only much dont cant didnt even over after before because while where still being those these here really".split(" "));
const wWords=t=>{t=mdPlain(t||"");return t?t.split(/\s+/).length:0},wNum=v=>(+v||0).toLocaleString();
function wStats(){var jOn=wOn("journal"),n=pd(TODAY),i,k,
 J=jOn?Object.keys(S.journal).map(function(id){var j=S.journal[id];return{j:j,w:wWords(j.text),d:j.date||TODAY}}):[],
 tw=0,lg=null,days={},wd=[0,0,0,0,0,0,0],mc=[0,0,0,0,0],md=0,ms=0,tod=[0,0,0,0],fr={},wk=dk(addD(n,-6));
 J.forEach(function(x){tw+=x.w;if(!lg||x.w>lg.w)lg=x;var o=days[x.d]||(days[x.d]={n:0,w:0});o.n++;o.w+=x.w;wd[(pd(x.d).getDay()+6)%7]++;
  var m=Math.round(+x.j.mood);if(m>=1&&m<=5){mc[m-1]++;ms+=m;md++}
  var h=/^(\d+):/.exec(x.j.tm||"");if(h){h=+h[1];tod[h>=5&&h<12?0:h>=12&&h<17?1:h>=17&&h<22?2:3]++}
  try{(mdPlain(x.j.text||"").toLowerCase().match(/[\p{L}'’]{4,}/gu)||[]).forEach(function(w){if(!WSTOP.has(w))fr[w]=(fr[w]||0)+1})}catch(e){}});
 var ks=Object.keys(days).sort(),best=0,run=0,cur=0;
 ks.forEach(function(d,ix){run=ix&&dk(addD(pd(ks[ix-1]),1))===d?run+1:1;if(run>best)best=run});
 for(i=days[TODAY]?0:1;i<2000;i++){if(days[dk(addD(n,-i))])cur++;else break}
 var wkE=0,wkW=0,D=[],mx=1;for(i=29;i>=0;i--){k=dk(addD(n,-i));var o=days[k]||{n:0,w:0};D.push({k:k,w:o.w});if(o.w>mx)mx=o.w}
 ks.forEach(function(d){if(d>=wk&&d<=TODAY){wkE+=days[d].n;wkW+=days[d].w}});
 var T=function(v,l,s){return`<div class="wsc"><b>${v}</b><span>${l}</span>${s?`<small>${s}</small>`:""}</div>`},
  bar=function(l,v,m,col){return`<div class="whb"><span>${l}</span><u><i style="width:${m?Math.round(v/m*100):0}%${col?";background:"+col:""}"></i></u><em>${v}</em></div>`},
  DN=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],TN=["Morning","Afternoon","Evening","Night"],
  top=Object.keys(fr).sort(function(a,b){return fr[b]-fr[a]||a.localeCompare(b)}).slice(0,14),
  h='<div class="card dmain wmain wst"><h2 class="wsh">Notebook analytics</h2>';
 if(jOn&&!J.length)h+=`<p class="mini" style="padding:0 0 8px">No journal entries yet. Write one and your stats will appear here. <button type="button" class="btn sm" data-jnew="1">New entry</button></p>`;
 else if(jOn){
  h+=`<h3>Journal</h3><div class="wsg">${T(wNum(J.length),"Entries")}${T(wNum(tw),"Words written")}${T(wNum(Math.round(tw/J.length)),"Words per entry")}${T(lg?wNum(lg.w):0,"Longest entry",lg?wShort(lg.d):"")}${T(ks.length,"Days journaled")}${T(cur+(cur===1?" day":" days"),"Current streak")}${T(best+(best===1?" day":" days"),"Best streak")}${T(wkE,"Entries this week",wNum(wkW)+" words")}${T(md?(ms/md).toFixed(1)+" / 5":"–","Average mood",md?MOODL[Math.round(ms/md)-1]:"No moods logged")}</div>`+
  `<h3>Words per day, last 30 days</h3><div class="wbars">${D.map(function(x){return`<i style="height:${x.w?Math.max(4,Math.round(x.w/mx*100)):2}%;${x.w?"":"opacity:.3"}" title="${pd(x.k).toLocaleDateString("en",{month:"short",day:"numeric"})}: ${wNum(x.w)} words"></i>`}).join("")}</div><div class="wbl"><span>${pd(D[0].k).toLocaleDateString("en",{month:"short",day:"numeric"})}</span><span>Peak ${wNum(mx>1?mx:0)} words</span><span>Today</span></div>`+
  `<div class="wcols"><div><h3>By weekday</h3>${wd.map(function(v,x){return bar(DN[x],v,Math.max.apply(null,wd))}).join("")}</div><div><h3>Time of day</h3>${tod.map(function(v,x){return bar(TN[x],v,Math.max.apply(null,tod))}).join("")}</div>${md?`<div><h3>Mood in entries</h3>${[5,4,3,2,1].map(function(v){return bar(MOODL[v-1],mc[v-1],Math.max.apply(null,mc),PGM[v])}).join("")}</div>`:""}</div>`+
  (top.length?`<h3>Most used words</h3><div class="wwords">${top.map(function(w){return`<span>${esc(w)}<small>${fr[w]}</small></span>`}).join("")}</div>`:"")}
 var A=actSrc(),TY=[["j","Journal","journal",PAL[1]],["n","Notes","note",PAL[0]],["d","Docs","doc",PAL[2]]].filter(function(x){return wOn(x[2])});
 if(TY.length){var D2=[],cnt={},wds={j:tw,n:0,d:0};for(i=29;i>=0;i--)D2.push(dk(addD(n,-i)));
  (wOn("note")?S.notes:[]).forEach(function(x){wds.n+=wWords(x.body)+wWords(x.title)});(wOn("doc")?(S.docs||[]):[]).forEach(function(x){wds.d+=wWords(x.body)+wWords(x.title)});
  var tot=TY.map(function(x){return D2.reduce(function(a,k){return a+(A[x[0]][k]||0)},0)}),sz={j:J.length,n:wOn("note")?S.notes.length:0,d:wOn("doc")?(S.docs||[]).length:0};
  h+=`<h3>Activity breakdown, last 30 days</h3>`+svgLines(D2,TY.map(function(x){return{n:x[1],c:x[3],v:D2.map(function(k){return A[x[0]][k]||0})}}),{label:"Notebook activity by type",tip:function(q){return TY.map(function(x){return x[1]+" "+(A[x[0]][D2[q]]||0)}).join(", ")}})+
   `<p class="mini" style="padding:6px 0 0">An action is creating an entry, note or doc, or the day you last edited a note or doc.</p><div class="wsg" style="margin-top:10px">${TY.map(function(x,q){return T(wNum(sz[x[0]]),x[1],wNum(wds[x[0]])+" words · "+tot[q]+" action"+(tot[q]===1?"":"s")+" in 30 days")}).join("")}</div>`+
   `<h3>Share of activity</h3>${TY.map(function(x,q){return bar(x[1],tot[q],Math.max.apply(null,tot.concat([1])),x[3])}).join("")}`;
  wAll().forEach(function(x){var c=x.cat||"Uncategorized";cnt[c]=(cnt[c]||0)+1});
  var ck=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]}).slice(0,8);
  if(ck.length)h+=`<h3>Items by category</h3>${ck.map(function(c){return bar(esc(c),cnt[c],cnt[ck[0]])}).join("")}`}
 return h+"</div>"}
function vWrite(){
 const T=wTypes();if(ntPurge())save();
 if(!T.length)return NBbare()+head("Notebook","Journal, notes and docs are all switched off in Settings.","","mhd");
 if(wtf!=="all"&&!T.includes(wtf))wtf="all";if(!T.includes(wt))wt=T[0];
 if(wv==="stats")wv="ovw";wPurge();const edit=wv==="edit",L=wList();
 if(edit&&!wSelId()){const f=L[0]||wAll().sort((a,b)=>b.ts-a.ts)[0];if(f)wSel(f.t,f.id)}
 const tg=`<span class="jseg" role="group" aria-label="Notebook view"><button type="button" data-wv="ovw" aria-pressed="${!edit&&wv!=="stats"}">Overview</button><button type="button" data-wv="edit" aria-pressed="${edit}">Editor</button></span>`,
  nb=`<span class="jseg wnew" role="group" aria-label="Create new">${T.map(k=>`<button type="button" ${k==="journal"?'data-jnew="1"':`data-wnew="${k}"`}>${sv("plus",14,2.5)}${k==="journal"?"Entry":WT[k].l}</button>`).join("")}</span>`;
 let main;
 if(!edit)main=`<div class="card dmain wmain"><div id="wgrid">${wCards(L)}</div></div>`;
 else main=!wSelId()?`<div class="card"><div class="empty">Nothing here yet. Add an entry, a note or a doc with the buttons above.</div></div>`:wt==="journal"?jEditor():wt==="note"?nEditor():dEditor();
 return NBbare()+`<div class="dfs${wlibOpen?" wlibon":""}">`+head("Notebook","",`<span class="row" style="gap:8px;flex-wrap:wrap;max-width:100%">${tg}${nb}</span>`,"mhd")+`<div class="wlibbar">${edit?`<button type="button" class="btn ghost wback" data-wv="ovw" aria-label="Back to all items">\u2039</button>`:""}<div class="wsrch2">${sv("nsearch")}<input type="text" id="wqm" inputmode="search" enterkeyhint="search" autocomplete="off" value="${esc(wq)}" placeholder="Search notebook" aria-label="Search journal, notes and docs"></div><button type="button" class="btn ghost wlibt${wActive()?" on":""}" data-wlib="1" aria-haspopup="dialog" aria-label="Search and filters">Filters<span class="wlbc" id="wcnt2">${L.length}</span></button></div><div class="wlibbd" data-wlibx="1"></div><div class="dsp${dcol?" col":""}">${main}${wlibSide(L)}</div>${wFab(T)}</div>`}
function wFab(T){return `<details class="wfab"><summary aria-label="Create a new entry, note or doc">${sv("plus",24,2.5)}</summary><div class="wfm">${T.slice().reverse().map(k=>`<button type="button" ${k==="journal"?'data-jnew="1"':`data-wnew="${k}"`}>${sv("plus",14,2.5)}${k==="journal"?"Entry":WT[k].l}</button>`).join("")}</div></details>`}
function wlibSide(L){return dside("Library",wAside(L)+`<div class="wlibft"><button type="button" class="btn" data-wlibx="1">Show <span id="wlibn">${L.length}</span> item${L.length===1?"":"s"}</button></div>`).replace('class="card dside','class="card dside wlib'+(wlibOpen?'" role="dialog" aria-modal="true" aria-label="Search and filters':"")).replace('class="dsb" inert','class="dsb"').replace('<button type="button" class="btn ghost sm dcb"','<button type="button" class="btn ghost sm wlibcl" data-wlibx="1" aria-label="Close search and filters">\u2715</button><button type="button" class="btn ghost sm dcb"')}
function wNew(k){const now=Date.now(),id=uid(),c=wcf.startsWith("c:")?wcf.slice(2):"";
 if(k==="note")S.notes.unshift({id,title:"",body:"",cat:S.ncats.includes(c)?c:"",labels:wlf?[wlf]:[],pin:false,created:now,mod:now});
 else{S.docs=S.docs||[];S.docs.unshift({id,title:"",body:"",cat:c,pin:false,ts:now,upd:now})}
 wSel(k,id);wv="edit";save();render();const f=$(k==="note"?"#ntitle2":"#dtitle");if(f)f.focus()}
function wQuick(){const i=$("#wqa"),v=i.value.trim();if(!v){i.focus();return}
 const now=Date.now(),c=wcf.startsWith("c:")?wcf.slice(2):"";S.notes.unshift({id:uid(),title:v.slice(0,120),body:v.length>120?v.slice(120):"",cat:S.ncats.includes(c)?c:"",labels:wlf?[wlf]:[],pin:false,created:now,mod:now});
 if(wtf==="journal"||wtf==="doc")wtf="all";save();render();const f=$("#wqa");if(f)f.focus()}
(function(){const M=$("#main"),gs=(k,id)=>k==="journal"?S.journal[id]:k==="note"?S.notes.find(n=>n.id===id):(S.docs||[]).find(d=>d.id===id),
 parse=s=>{const i=s.indexOf(":");return[s.slice(0,i),s.slice(i+1)]},open=s=>{const p=parse(s);wSel(p[0],p[1]);wv="edit";render()};
 M.addEventListener("click",e=>{const g=a=>e.target.closest(a);let b;
  if(b=g("[data-wpin]")){const v=b.dataset.wpin,p=v==="cur"?[wt,wSelId()]:parse(v),s=gs(p[0],p[1]);if(s){s.pin=!s.pin;save();render()}return}
  if(b=g("[data-wo]")){open(b.dataset.wo);return}
  if(b=g("[data-wv]")){wv=b.dataset.wv;render();return}
  if(b=g("[data-wnew]")){wNew(b.dataset.wnew);return}
  if(b=g("[data-wtf]")){wtf=b.dataset.wtf;if(wtf!=="journal")wmf=0;render();return}
  if(b=g("[data-wcf]")){wcf=b.dataset.wcf;render();return}
  if(b=g("[data-wlf]")){wlf=wlf===b.dataset.wlf?"":b.dataset.wlf;render();return}
  if(b=g("[data-wmf]")){const m=+b.dataset.wmf;wmf=wmf===m?0:m;render();return}
  if(g("[data-wpo]")){wpo=!wpo;render();return}
  if(g("[data-wclr]")){wq="";wtf="all";wcf="all";wlf="";wpo=false;wmf=0;render();return}
  if(g("[data-wqa]")){wQuick();return}
  if(b=g("[data-wlrm]")){const n=wNote();if(n){n.labels=n.labels.filter(l=>l!==b.dataset.wlrm);n.mod=Date.now();save();const c=$("#nlabs2");if(c)c.innerHTML=wLabs(n);wRefresh()}return}
  if(g("[data-wdel]")){const n=wNote();if(!n)return;if(wdc===n.id){ntBin("note",n.id);save();return render()}wdc=n.id;render();setTimeout(()=>{if(wdc){wdc=null;if(view==="write")render()}},4000)}});
 M.addEventListener("input",e=>{const t=e.target;
  if(t.id==="wq"||t.id==="wqm"){wq=t.value;{const o=$(t.id==="wq"?"#wqm":"#wq");if(o&&o.value!==wq)o.value=wq}wDo();const x=$("#wclr");if(x)x.hidden=!wActive();return}
  if(t.id==="jtitle"){const j=S.journal[jd];if(j){j.title=t.value.slice(0,120);save();wRefresh()}return}
  if(t.id==="ntitle2"){const n=wNote();if(n){n.title=t.value.slice(0,120);n.mod=Date.now();save();wRefresh();const m=$("#nmeta");if(m)m.textContent=wMetaT(n.mod)}}});
 M.addEventListener("change",e=>{const t=e.target;
  if(t.id==="wsort"){wsort=t.value;render()}
  else if(t.id==="wgrp"){wgrp=t.value;render()}
  else if(t.id==="ncat2"){const n=wNote();if(n){n.cat=t.value;n.mod=Date.now();save();wRefresh()}}
  else if(t.id==="dcat"){const d=dget();if(d){d.cat=t.value;save();wRefresh()}}});
 M.addEventListener("keydown",e=>{const t=e.target;
  if(t.id==="nlab2"&&e.key==="Enter"){e.preventDefault();const n=wNote(),v=t.value.trim().toLowerCase().slice(0,24);if(n&&v&&!n.labels.includes(v)&&n.labels.length<12){n.labels.push(v);n.mod=Date.now();save();const c=$("#nlabs2");if(c)c.innerHTML=wLabs(n);wRefresh()}t.value="";return}
  if(t.id==="wqa"&&e.key==="Enter"){e.preventDefault();wQuick();return}
  const r=t.closest&&t.closest("[data-wo]");if(r&&t===r&&(e.key==="Enter"||e.key===" ")){e.preventDefault();open(r.dataset.wo)}});
 M.addEventListener("toggle",e=>{if(e.target.classList&&e.target.classList.contains("wflt"))wfo=e.target.open},true)})();

/* ===== Notebook: 30-day backup of deleted items, right-click menu, Recently deleted ===== */
function ntNorm(){S.ntrash=(Array.isArray(S.ntrash)?S.ntrash:[]).filter(function(x){return x&&typeof x==="object"&&["journal","note","doc"].indexOf(x.k)>=0&&x.id&&x.item&&typeof x.item==="object"}).map(function(x){return{k:x.k,id:String(x.id),item:x.item,at:+x.at||Date.now()}});ntPurge()}
function ntPurge(){var n=(S.ntrash||[]).length,lim=Date.now()-30*864e5;S.ntrash=(S.ntrash||[]).filter(function(x){return x.at>lim});return S.ntrash.length!==n}
function ntCount(){return(S.ntrash||[]).length}
function ntSrc(t,id){return t==="journal"?S.journal[id]:t==="note"?S.notes.find(function(n){return n.id===id}):(S.docs||[]).find(function(d){return d.id===id})}
function ntTitleOf(k,s){return k==="journal"?(s.title||(s.date?wShort(s.date):"Journal entry")):(s.title||"Untitled")}
function ntBin(t,id){var s=ntSrc(t,id);if(!s)return false;S.ntrash=S.ntrash||[];
 S.ntrash.unshift({k:t,id:String(id),item:JSON.parse(JSON.stringify(s)),at:Date.now()});
 if(t==="journal"){delete S.journal[id];if(jd===id)jd=null}
 else if(t==="note"){S.notes=S.notes.filter(function(n){return n!==s});if(ncur===id)ncur=null}
 else{S.docs=S.docs.filter(function(d){return d!==s});if(dcur===id)dcur=null}
 wdc=null;jdc=null;ddc=null;return true}
function ntRestore(x){var s=x.item;
 if(x.k==="journal"){var k=x.id;if(S.journal[k])k=uid();S.journal[k]=s}
 else if(x.k==="note"){if(S.notes.some(function(n){return n.id===x.id}))s.id=uid();if(s.cat&&S.ncats.indexOf(s.cat)<0)s.cat="";S.notes.unshift(s)}
 else{S.docs=S.docs||[];if(S.docs.some(function(d){return d.id===x.id}))s.id=uid();S.docs.unshift(s)}
 S.ntrash=S.ntrash.filter(function(y){return y!==x})}
var ntCm=null;
function ntMenuOff(){var m=document.getElementById("ntcm");if(m)m.remove();ntCm=null}
function ntCatList(t){return t==="journal"?CATS.slice():t==="note"?(S.ncats||[]).slice():wCats()}
function ntDraw(page){if(!ntCm)return;var m=document.getElementById("ntcm"),t=ntCm.t,s=ntSrc(t,ntCm.id);if(!m||!s){ntMenuOff();return}
 var head='<div class="t">'+esc(WT[t].l)+" · "+esc(ntTitleOf(t,s))+"</div>",b=function(a,l,c,x){return'<button type="button" role="menuitem" data-nta="'+a+'"'+(c?' class="'+c+'"':"")+(x||"")+"><span>"+l+"</span></button>"};
 if(page==="cat"){var cur=s.cat||"",L=ntCatList(t);
  m.innerHTML=head+b("back","\u2190 Back")+"<hr>"+b("setcat","Uncategorized"+(cur===""?"<small>current</small>":""),"",' data-v=""')+L.map(function(c){return b("setcat",esc(c)+(cur===c?"<small>current</small>":""),"",' data-v="'+esc(c)+'"')}).join("")}
 else m.innerHTML=head+b("open","Open in editor")+b("title","Edit title")+b("pin",s.pin?"Unpin":"Pin to top")+b("cat","Change category\u2026"+(s.cat?"<small>"+esc(s.cat)+"</small>":""))+"<hr>"+b("del","Delete\u2026","danger");
 var z=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ui"))||1,r=m.getBoundingClientRect(),
  x=Math.max(8,Math.min(ntCm.x,innerWidth-r.width-8)),y=Math.max(8,Math.min(ntCm.y,innerHeight-r.height-8));
 m.style.left=(x/z)+"px";m.style.top=(y/z)+"px";var f=m.querySelector("button");if(f)f.focus()}
function ntMenu(t,id,x,y){ntMenuOff();var m=document.createElement("div");m.id="ntcm";m.setAttribute("role","menu");document.body.appendChild(m);ntCm={t:t,id:id,x:x,y:y};ntDraw("main")}
window.addEventListener("contextmenu",function(e){
 if(!e.target.closest||view!=="write")return;var el=e.target.closest("[data-wo]");if(!el||el.closest("dialog"))return;
 var v=el.dataset.wo,i=v.indexOf(":"),t=v.slice(0,i),id=v.slice(i+1);if(!ntSrc(t,id))return;
 e.preventDefault();e.stopPropagation();var x=e.clientX,y=e.clientY;
 if(!x&&!y){var r=el.getBoundingClientRect();x=r.left+Math.min(r.width/2,120);y=r.top+Math.min(r.height/2,60)}
 ntMenu(t,id,x,y)},true);
/* touch and pen: press and hold a card or list row = the right-click menu */
(function(){var tm=0,hd=0,st=null,lp=false,eat=0;
function clr(){clearTimeout(tm);clearTimeout(hd);st=null;document.querySelectorAll(".nhold").forEach(function(n){n.classList.remove("nhold")})}
document.addEventListener("pointerdown",function(e){clr();lp=false;
 if(e.pointerType==="mouse"||e.button!==0||view!=="write")return;
 var el=e.target.closest&&e.target.closest("[data-wo]");if(!el||el.closest("dialog")||e.target.closest(".wpin"))return;
 st={x:e.clientX,y:e.clientY,el:el};
 hd=setTimeout(function(){if(st)st.el.classList.add("nhold")},140);
 tm=setTimeout(function(){if(!st)return;var el=st.el,x=st.x,y=st.y;st=null;
  var v=el.dataset.wo,i=v.indexOf(":"),t=v.slice(0,i),id=v.slice(i+1);if(!ntSrc(t,id)){clr();return}
  lp=true;try{if(navigator.vibrate)navigator.vibrate(14)}catch(z){}
  ntMenu(t,id,x,y)},480)},true);
document.addEventListener("pointermove",function(e){if(st&&Math.hypot(e.clientX-st.x,e.clientY-st.y)>10)clr()},true);
["pointerup","pointercancel"].forEach(function(n){document.addEventListener(n,function(){clr();if(lp){eat=Date.now()+600;lp=false}},true)});
document.addEventListener("click",function(e){if(Date.now()<eat&&e.target.closest&&e.target.closest("[data-wo]")){e.preventDefault();e.stopPropagation();eat=0}},true)})();
document.addEventListener("pointerdown",function(e){if(ntCm&&!(e.target.closest&&e.target.closest("#ntcm")))ntMenuOff()},true);
window.addEventListener("resize",ntMenuOff);window.addEventListener("blur",ntMenuOff);document.addEventListener("scroll",ntMenuOff,true);
document.addEventListener("keydown",function(e){if(!ntCm)return;
 if(e.key==="Escape"){e.preventDefault();ntMenuOff();return}
 if(e.key==="ArrowDown"||e.key==="ArrowUp"){var m=document.getElementById("ntcm"),bs=m?Array.prototype.slice.call(m.querySelectorAll("button")):[];if(!bs.length)return;e.preventDefault();
  var i=bs.indexOf(document.activeElement),n=e.key==="ArrowDown"?i+1:i-1;bs[(n+bs.length)%bs.length].focus()}});
document.addEventListener("click",async function(e){var b=e.target.closest&&e.target.closest("[data-nta]");if(!b||!ntCm)return;
 var t=ntCm.t,id=ntCm.id,a=b.dataset.nta;
 if(a==="cat"){ntDraw("cat");return}if(a==="back"){ntDraw("main");return}
 var s=ntSrc(t,id);
 if(a==="setcat"){if(s){s.cat=b.dataset.v||"";if(t==="note")s.mod=Date.now();if(t==="doc")s.upd=Date.now();save()}ntMenuOff();render();return}
 ntMenuOff();if(!s)return;
 if(a==="open"||a==="title"){wSel(t,id);wv="edit";render();if(a==="title"){var f=$(t==="journal"?"#jtitle":t==="note"?"#ntitle2":"#dtitle");if(f){f.focus();if(f.select)f.select()}}return}
 if(a==="pin"){s.pin=!s.pin;save();render();return}
 if(a==="del"){if(!await uiConfirm("Delete \u201c"+ntTitleOf(t,s)+"\u201d? It stays in Recently deleted for 30 days, then it is removed for good.",{ok:"Delete"}))return;
  if(!ntSrc(t,id))return;ntBin(t,id);save();render()}});
function ntListHtml(){ntPurge();var L=S.ntrash||[];
 return'<h2 id="ntt">Recently deleted</h2><p class="mini" style="padding:0">Deleted journal entries, notes and docs are kept here for 30 days, then removed for good.</p>'+
 (L.length?'<div class="ntl">'+L.map(function(x){var s=x.item,d=Math.max(0,Math.ceil((x.at+30*864e5-Date.now())/864e5)),sn=mdPlain(x.k==="journal"?(s.text||""):(s.body||"")).slice(0,80);
  return'<div class="ntr" data-nti="'+esc(x.at+":"+x.id)+'"><div class="ntm"><b><span class="tag" style="margin:0 6px 0 0">'+esc(WT[x.k].l)+"</span>"+esc(ntTitleOf(x.k,s))+"</b>"+(sn?"<small>"+esc(sn)+"</small>":"")+"<small>Deleted "+esc(new Date(x.at).toLocaleDateString())+" \u00b7 "+d+" day"+(d===1?"":"s")+" left</small></div>"+
  '<div class="ntb"><button type="button" class="btn ghost sm" data-ntrs="1">Restore</button><button type="button" class="btn ghost sm" data-ntdx="1">Delete forever</button></div></div>'}).join("")+"</div>":'<div class="empty">Nothing here.</div>')+
 '<div class="uia">'+(L.length?'<button type="button" class="btn ghost" data-ntem="1">Empty</button>':"")+'<button type="button" class="btn" data-ntcl="1">Close</button></div>'}
function ntDlg(){var d=document.getElementById("ntdlg");
 if(!d){d=document.createElement("dialog");d.className="dlg";d.id="ntdlg";d.setAttribute("aria-labelledby","ntt");document.body.appendChild(d);
  d.addEventListener("click",async function(e){var q=function(s){return e.target.closest&&e.target.closest(s)},b,row=q("[data-nti]"),x=row&&(S.ntrash||[]).find(function(y){return y.at+":"+y.id===row.dataset.nti});
   if(q("[data-ntcl]")){d.close();return}
   if(q("[data-ntrs]")&&x){ntRestore(x);save();render();d.innerHTML=ntListHtml();return}
   if(q("[data-ntdx]")&&x){if(await uiConfirm("Delete \u201c"+ntTitleOf(x.k,x.item)+"\u201d forever? This can\u2019t be undone.")){S.ntrash=S.ntrash.filter(function(y){return y!==x});save();render();d.innerHTML=ntListHtml()}return}
   if(q("[data-ntem]")){if(await uiConfirm("Permanently delete everything in Recently deleted? This can\u2019t be undone.")){S.ntrash=[];save();render();d.innerHTML=ntListHtml()}}})}
 d.innerHTML=ntListHtml();if(!d.open)d.showModal();var f=d.querySelector("[data-ntrs],[data-ntcl]");if(f)f.focus()}
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-ntr]"))ntDlg()});


(function(){const M=$("#main"),ed=t=>t&&t.closest?t.closest(".dce"):null;
 try{document.execCommand("defaultParagraphSeparator",false,"p")}catch(x){}
 M.addEventListener("input",e=>{const t=e.target,el=ed(t);
  if(el){if(e.inputType==="insertText"&&e.data===" ")dcShort(el);dcSync(el);return}
  if(t.id==="dtitle"){const d=dget();if(d){d.title=t.value;d.upd=Date.now();save();wRefresh();$("#dmeta").textContent=dmeta(d)}}
  if(t.id==="joq"){jq=t.value;const o=$("#jovw");if(o)o.innerHTML=jOvwBody()}
  if(t.id==="dq"){dq=t.value;$("#dlist").innerHTML=dlist()}});
 M.addEventListener("close",e=>{if(e.target.id==="jmod")jmo=false},true);
 M.addEventListener("toggle",e=>{if(e.target.classList&&e.target.classList.contains("jdet"))jdo=e.target.open},true);
 M.addEventListener("mousedown",e=>{if(e.target.closest(".mdtb button"))e.preventDefault()});
 M.addEventListener("drop",e=>{if(ed(e.target))e.preventDefault()});
 M.addEventListener("paste",e=>{if(!ed(e.target))return;e.preventDefault();document.execCommand("insertText",false,(e.clipboardData||window.clipboardData).getData("text/plain"))});
 M.addEventListener("keydown",e=>{const t=e.target,row=t.closest&&t.closest(".je[data-dd]");
  if(row&&(e.key==="Enter"||e.key===" ")){e.preventDefault();row.click();return}
  const el=ed(t);if(!el)return;
  if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==="k"){e.preventDefault();dcAct(el,"link");return}
  if(e.key==="Tab"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&curLi(el)){e.preventDefault();document.execCommand(e.shiftKey?"outdent":"indent");dcSync(el);return}
  if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){const n=dcRoot(getSelection().anchorNode,el);
   if(n&&/^(P|DIV)$/.test(n.tagName)&&n.textContent.trim()==="---"){e.preventDefault();n.innerHTML="<br>";dcCaret(n);document.execCommand("insertHorizontalRule");dcSync(el)}}});
 M.addEventListener("click",e=>{const g=s=>e.target.closest(s);let b;
  if(b=g("[data-md]")){dcAct(b.closest(".md").querySelector(".dce"),b.dataset.md);return}
  if(b=g(".ck")){const el=ed(b);if(!el)return;const on=b.dataset.on==="1"?"0":"1";b.dataset.on=on;b.setAttribute("aria-checked",on==="1");b.parentNode.classList.toggle("dn",on==="1");dcSync(el);return}
  if((b=g("a"))&&ed(b)){if(e.ctrlKey||e.metaKey)window.open(b.href,"_blank","noopener");return}
  if(b=g("[data-jv]")){jview=b.dataset.jv;render();return}
  if(b=g("[data-jovo]")){jd=b.dataset.jovo;jview="write";render();return}
  if(g("[data-jmod]")){const m=$("#jmod");if(m){document.querySelectorAll(".wdd[open]").forEach(d=>{d.open=false});jmo=true;m.showModal()}return}
  if(g("[data-jclose]")){jmo=false;const m=$("#jmod");if(m)m.close();return}
  if(e.target.id==="jmod"){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){jmo=false;e.target.close()}return}
  if(b=g("[data-wsv]")){view=b.dataset.wsv;render();return}
  if(g("[data-dcol]")){dcol=!dcol;try{localStorage.setItem("streaks-dcol",dcol?"1":"0")}catch(x){}const sp=$(".dsp"),sd=$(".dside"),bt=$("[data-dcol]");if(sp&&sd&&bt){const rm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,ms=rm||!UI.navms?0:Math.round(UI.navms*1.5);sp.style.setProperty("--dcms",ms+"ms");sp.classList.add("anim");clearTimeout(dAnimT);dAnimT=setTimeout(()=>sp.classList.remove("anim"),ms+80);sp.classList.toggle("col",dcol);sd.classList.toggle("col",dcol);const sb=sd.querySelector(".dsb");if(sb)sb.inert=dcol;bt.setAttribute("aria-expanded",!dcol)}return}
  if(b=g("[data-dcv]")){if(b.dataset.dcv==="add")return $("#dcf").click();const dd=dget();if(!dd)return;if(b.dataset.dcv==="pos")return rpD(dcur);delete dd.cover;delete dd.coverPos;dd.upd=Date.now();save();return render()}
  if(g("[data-dnew]")){const id=uid(),n=Date.now();S.docs.unshift({id,title:"",body:"",ts:n,upd:n});dcur=id;ddc=null;dq="";save();render();const t=$("#dtitle");if(t)t.focus();return}
  if(b=g("[data-dd]")){dcur=b.dataset.dd;ddc=null;render();return}
  if(g("[data-ddl]")){const d=dget();if(!d)return;const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([(d.title?"# "+d.title+"\n\n":"")+d.body],{type:"text/markdown"}));
   a.download=((d.title||"untitled").replace(/[^\w\- ]+/g,"").trim().replace(/\s+/g,"-").toLowerCase()||"untitled")+".md";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);return}
  if(g("[data-ddel]")){if(ddc===dcur){ntBin("doc",dcur);save();return render()}ddc=dcur;render();setTimeout(()=>{if(ddc){ddc=null;if(view==="write")render()}},4000)}});
 document.addEventListener("selectionchange",()=>{const s=getSelection(),n=s.anchorNode,el=n&&ed(n.nodeType===1?n:n.parentNode);if(!el)return;const bx=el.closest(".md");
  [["b","bold"],["i","italic"],["s","strikeThrough"],["ul","insertUnorderedList"],["ol","insertOrderedList"]].forEach(([a,c])=>{const x=bx.querySelector(`[data-md="${a}"]`);if(x)x.setAttribute("aria-pressed",document.queryCommandState(c))})});
})();
