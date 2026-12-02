/* ===== Notes: quick notes with categories, labels, pins, drag-to-reorder, sorting, search, filters ===== */
var nex=new Set(),nq="",ncf="all",nlf="",npo=false,ned=null,nlabs=[],npin=false,ndrag=null,nptr=null;
const NSORT=[["manual","Manual order"],["mod","Recently edited"],["created","Newest first"],["title","Title A–Z"],["cat","Category"]];
function nmig(){
 S.ncats=Array.isArray(S.ncats)?[...new Set(S.ncats.filter(c=>typeof c==="string"&&c.trim()).map(c=>c.trim().slice(0,24)))]:["Personal","Work","Ideas"];
 S.nsort=["manual","mod","created","title","cat"].includes(S.nsort)?S.nsort:"manual";
 S.notes=(Array.isArray(S.notes)?S.notes:[]).filter(n=>n&&typeof n==="object").map(n=>({id:String(n.id||uid()),title:String(n.title||"").slice(0,120),body:String(n.body||"").slice(0,20000),cat:S.ncats.includes(n.cat)?n.cat:"",labels:[...new Set((Array.isArray(n.labels)?n.labels:[]).map(l=>String(l).trim().toLowerCase().slice(0,24)).filter(Boolean))].slice(0,12),st:(Array.isArray(n.st)?n.st.filter(v=>typeof v==="string").slice(0,30):[]),pin:!!n.pin,created:+n.created||Date.now(),mod:+n.mod||+n.created||Date.now()}))}
const nColor=c=>c&&S.ncats.includes(c)?PAL[S.ncats.indexOf(c)%PAL.length]:"";
const nDate=t=>new Date(t).toLocaleDateString(undefined,{month:"short",day:"numeric"});
const nHl=(t,q)=>{const T=q.trim().split(/\s+/).filter(Boolean);if(!T.length)return esc(t);const re=new RegExp("("+T.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")","gi");return t.split(re).map((p,i)=>i%2?"<mark>"+esc(p)+"</mark>":esc(p)).join("")};
const nActive=()=>!!(nq.trim()||ncf!=="all"||nlf||npo);
function nVis(){
 const T=nq.trim().toLowerCase().split(/\s+/).filter(Boolean);
 let L=S.notes.filter(n=>(ncf==="all"||(ncf==="none"?!n.cat:ncf==="c:"+n.cat))&&(!nlf||n.labels.includes(nlf))&&(!npo||n.pin)&&T.every(w=>(n.title+" "+n.body+" "+n.labels.join(" ")+" "+n.cat).toLowerCase().includes(w)||SX.has(w,"n:"+n.id)));
 const f={mod:(a,b)=>b.mod-a.mod,created:(a,b)=>b.created-a.created,title:(a,b)=>(a.title||a.body).localeCompare(b.title||b.body,undefined,{sensitivity:"base"}),cat:(a,b)=>(S.ncats.indexOf(a.cat)+1||99)-(S.ncats.indexOf(b.cat)+1||99)}[S.nsort];
 return f?L.slice().sort(f):L}
function nCard(n,q){
 const c=nColor(n.cat),lg=n.body.length>240||n.body.split("\n").length>6,op=nex.has(n.id);
 return `<article class="ncard${ndrag===n.id?" ndg":""}" draggable="true" data-nid="${n.id}" tabindex="0"${c?` style="--c:${c}"`:""}>
<div class="nact"><button type="button" class="nib ngrip" data-ngrip="${n.id}" title="Drag to reorder, or use the arrow keys" aria-label="Reorder note">${sv("ngrip",16,3)}</button><button type="button" class="nib" data-nedit="${n.id}" title="Edit" aria-label="Edit note">${sv("pen",16)}</button><button type="button" class="nib ${n.pin?"on":""}" data-npin="${n.id}" aria-pressed="${n.pin}" title="${n.pin?"Unpin":"Pin to top"}" aria-label="${n.pin?"Unpin":"Pin"} note">${sv("tack",16)}</button></div>
${n.title?`<h3>${!n.body?`<i class="qc"></i>`:""}${nHl(n.title,q)}</h3>`:`<h3 class="u">Untitled</h3>`}${n.body?`<p class="${op?"full":""}">${nHl(op?n.body:n.body.slice(0,500),q)}</p>`:""}${lg?`<button type="button" class="nmore" data-nex="${n.id}" aria-expanded="${op}">${op?"Show less":"Show more"}</button>`:""}
<div class="nm2">${n.cat?`<span class="tag" style="color:${c};border-color:${c}">${esc(n.cat)}</span>`:""}${n.labels.map(l=>`<button type="button" class="tag nl" data-nlab="${esc(l)}" title="Filter by this label">#${nHl(l,q)}</button>`).join("")}<span style="margin-left:auto">${nDate(n.mod)}</span></div></article>`}
function nBody(){
 const L=nVis();
 if(!S.notes.length)return `<div class="card empty">No notes yet. Type a quick note above and press Enter, or<br><br><button class="btn" data-nnew="1">${sv("plus",16,2.5)}New note</button></div>`;
 if(!L.length)return `<div class="card empty">No notes match these filters.<br><br><button class="btn ghost sm" data-nclr="1">Clear filters</button></div>`;
 const A=L.filter(n=>n.pin),B=L.filter(n=>!n.pin),g=(a,p)=>`<div class="ngrid" data-nsec="${p}">${a.map(n=>nCard(n,nq)).join("")}</div>`;
 return (A.length?`<div class="nsec">${sv("tack",14)}Pinned <span>${A.length}</span></div>`+g(A,1):"")+(B.length?(A.length?`<div class="nsec">Others <span>${B.length}</span></div>`:"")+g(B,0):"")+(L.length>1&&S.nsort!=="manual"?`<p class="mini" style="padding:16px 0 0">Tip: dragging a note switches to Manual order.</p>`:"")}
function vNotes(){
 if(typeof ncf!=="string")ncf="all";
 if(ncf.startsWith("c:")&&!S.ncats.includes(ncf.slice(2)))ncf="all";
 const labs={};S.notes.forEach(n=>n.labels.forEach(l=>labs[l]=(labs[l]||0)+1));if(nlf&&!labs[nlf])nlf="";
 const LB=Object.keys(labs).sort((a,b)=>labs[b]-labs[a]||a.localeCompare(b)),nn=S.notes.filter(n=>!n.cat).length,
  chip=(k,l,n,c,d)=>`<button type="button" class="nch ${ncf===k?"on":""}" data-ncf="${esc(k)}"${d!==undefined?` data-ncdrop="${esc(d)}"`:""} aria-pressed="${ncf===k}">${c?`<i style="--c:${c}"></i>`:""}${esc(l)} <small>${n}</small></button>`,
  cats=chip("all","All",S.notes.length)+S.ncats.map((c,i)=>chip("c:"+c,c,S.notes.filter(n=>n.cat===c).length,PAL[i%PAL.length],c)).join("")+(nn||ncf==="none"?chip("none","Uncategorized",nn,"",""):""),
  pc=S.notes.filter(n=>n.pin).length,
  act=`<span class="row" style="gap:8px;flex-wrap:wrap;max-width:100%">${wsTabs("notes")}<button type="button" class="btn ghost" data-ncm="1">${sv("tag",16)}Categories</button><button type="button" class="btn" data-nnew="1">${sv("plus",16,2.5)}New note</button></span>`,
  main=`<div class="card dmain nmain"><div class="nqa"><input type="text" id="nqa" maxlength="200" placeholder="Quick note\u2026 press Enter to save" aria-label="Quick note"><button type="button" class="btn ghost" data-nqa="1">Add</button></div><div id="nbody">${nBody()}</div></div>`,
  side=dside("Filters",`<div class="dlst nfil"><p class="mini nstat">${S.notes.length} note${S.notes.length===1?"":"s"}, ${pc} pinned, ${S.ncats.length} categor${S.ncats.length===1?"y":"ies"}, ${LB.length} label${LB.length===1?"":"s"}</p>
<div class="nbarx"><div class="nsrch">${sv("nsearch")}<input type="text" id="nq" value="${esc(nq)}" placeholder="Search titles, text and labels" aria-label="Search notes"></div><select id="nsort" aria-label="Sort notes">${NSORT.map(([v,l])=>`<option value="${v}" ${S.nsort===v?"selected":""}>${l}</option>`).join("")}</select><button type="button" class="btn ${npo?"":"ghost"}" data-npo="1" aria-pressed="${npo}">${sv("tack",16)}Pinned only</button><button type="button" class="btn ghost sm" id="nclr" data-nclr="1"${nActive()?"":" hidden"}>Clear filters</button></div>
<div class="nchips" role="group" aria-label="Filter by category">${cats}</div>
${LB.length?`<div class="nchips" role="group" aria-label="Filter by label">${LB.map(l=>`<button type="button" class="nch ${nlf===l?"on":""}" data-nlf="${esc(l)}" aria-pressed="${nlf===l}">#${esc(l)} <small>${labs[l]}</small></button>`).join("")}</div>`:""}</div>`);
 return `<div class="dfs">`+head("Notes","",act,"mhd")+`<div class="dsp${dcol?" col":""}">${main}${side}</div></div>`}
/* quick add */
function nQuick(){
 const i=$("#nqa"),v=i.value.trim();if(!v){i.focus();return}
 const now=Date.now();S.notes.unshift({id:uid(),title:v.slice(0,120),body:v.length>120?v.slice(120):"",cat:ncf.startsWith("c:")?ncf.slice(2):"",labels:nlf?[nlf]:[],pin:false,created:now,mod:now});
 nq="";save();render();const f=$("#nqa");if(f)f.focus()}
/* reorder and drop */
const nClr=()=>document.querySelectorAll(".ndr,.nins-l,.nins-r,.nins-t,.nins-b,.ndg").forEach(x=>x.classList.remove("ndr","nins-l","nins-r","nins-t","nins-b","ndg"));
function nMove(id,tid,after,pin){
 const a=S.notes.find(n=>n.id===id);if(!a)return;S.notes=S.notes.filter(n=>n!==a);
 const i=tid?S.notes.findIndex(n=>n.id===tid):-1;if(pin!==undefined)a.pin=pin;
 if(i<0)S.notes.push(a);else S.notes.splice(i+(after?1:0),0,a);
 S.nsort="manual";save();render()}
function nHit(el,x,y){
 const q=s=>el&&el.closest?el.closest(s):null,c=q("[data-nid]"),k=q("[data-ncdrop]"),s=q("[data-nsec]");
 if(c&&c.dataset.nid!==ndrag){const r=c.getBoundingClientRect(),w=c.parentNode.getBoundingClientRect().width,v=r.width>w*.6;return{el:c,t:"card",vert:v,after:v?y>r.top+r.height/2:x>r.left+r.width/2}}
 if(k)return{el:k,t:"cat"};if(s&&!c)return{el:s,t:"sec"};return null}
function nMark(h){
 nClr();const d=ndrag&&document.querySelector(`[data-nid="${ndrag}"]`);if(d)d.classList.add("ndg");
 if(!h)return;if(h.t==="card")h.el.classList.add(h.vert?(h.after?"nins-b":"nins-t"):(h.after?"nins-r":"nins-l"));else h.el.classList.add("ndr")}
function nFin(h){
 const id=ndrag;ndrag=null;nClr();if(!h||!id)return;
 if(h.t==="card"){const t=S.notes.find(n=>n.id===h.el.dataset.nid);if(t)nMove(id,t.id,h.after,t.pin)}
 else if(h.t==="cat"){const n=S.notes.find(x=>x.id===id);if(n){n.cat=h.el.dataset.ncdrop;save();render()}}
 else nMove(id,null,true,h.el.dataset.nsec==="1")}
const NM=$("#main");
NM.addEventListener("dragstart",e=>{const c=e.target.closest&&e.target.closest("[data-nid]");if(!c)return;ndrag=c.dataset.nid;e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",ndrag);setTimeout(()=>c.classList.add("ndg"),0)});
NM.addEventListener("dragover",e=>{if(!ndrag)return;const h=nHit(e.target,e.clientX,e.clientY);if(h){e.preventDefault();e.dataTransfer.dropEffect="move"}nMark(h)});
NM.addEventListener("drop",e=>{if(!ndrag)return;e.preventDefault();nFin(nHit(e.target,e.clientX,e.clientY))});
NM.addEventListener("dragend",()=>{ndrag=null;nClr()});
/* touch and pen: drag from the grip handle */
NM.addEventListener("pointerdown",e=>{const g=e.target.closest&&e.target.closest("[data-ngrip]");if(!g||e.pointerType==="mouse")return;e.preventDefault();ndrag=g.dataset.ngrip;nptr=e.pointerId;try{g.setPointerCapture(e.pointerId)}catch(x){}nMark(null)});
NM.addEventListener("pointermove",e=>{if(nptr!==e.pointerId||!ndrag)return;e.preventDefault();nMark(nHit(document.elementFromPoint(e.clientX,e.clientY),e.clientX,e.clientY))});
NM.addEventListener("pointerup",e=>{if(nptr!==e.pointerId)return;nptr=null;if(ndrag)nFin(nHit(document.elementFromPoint(e.clientX,e.clientY),e.clientX,e.clientY))});
NM.addEventListener("pointercancel",e=>{if(nptr===e.pointerId){nptr=null;ndrag=null;nClr()}});
/* clicks, typing, keys */
NM.addEventListener("click",e=>{
 const g=a=>e.target.closest(a);let b;
 if(g("[data-ngrip]"))return;
 if(b=g("[data-nex]")){const i=b.dataset.nex;nex.has(i)?nex.delete(i):nex.add(i);return render()}
 if(b=g("[data-nedit]"))return openNote(b.dataset.nedit,true);
 if(b=g("[data-npin]")){const n=S.notes.find(x=>x.id===b.dataset.npin);if(n){n.pin=!n.pin;save();render()}return}
 if(b=g("[data-nlab]")){nlf=nlf===b.dataset.nlab?"":b.dataset.nlab;return render()}
 if(b=g("[data-nlf]")){nlf=nlf===b.dataset.nlf?"":b.dataset.nlf;return render()}
 if(b=g("[data-ncf]")){ncf=b.dataset.ncf;return render()}
 if(g("[data-npo]")){npo=!npo;return render()}
 if(g("[data-nclr]")){nq="";ncf="all";nlf="";npo=false;return render()}
 if(g("[data-ncm]"))return openNcm();
 if(g("[data-nnew]"))return openNote();
 if(g("[data-nqa]"))return nQuick();
 if(b=g("[data-nid]"))openNote(b.dataset.nid)});
NM.addEventListener("input",e=>{if(e.target.id==="nq"){nq=e.target.value;$("#nbody").innerHTML=nBody();$("#nclr").hidden=!nActive()}});
NM.addEventListener("change",e=>{if(e.target.id==="nsort"){S.nsort=e.target.value;save();$("#nbody").innerHTML=nBody()}});
NM.addEventListener("keydown",e=>{
 const t=e.target;
 if(t.id==="nqa"&&e.key==="Enter"){e.preventDefault();return nQuick()}
 const g=t.closest&&t.closest("[data-ngrip]");
 if(g&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key)){
  e.preventDefault();const id=g.dataset.ngrip,me=S.notes.find(x=>x.id===id);if(!me)return;
  const V=nVis().filter(n=>n.pin===me.pin),i=V.findIndex(n=>n.id===id),d=e.key==="ArrowUp"||e.key==="ArrowLeft"?-1:1,o=V[i+d];
  if(o){nMove(id,o.id,d>0);const f=document.querySelector(`[data-ngrip="${id}"]`);if(f)f.focus()}return}
 if(e.key==="Enter"&&t.matches&&t.matches("article[data-nid]"))openNote(t.dataset.nid)});
/* note viewer / editor: read the full text, then edit it with autosave */
Object.assign(P,{nfull:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"});
var nmode="view",nsvT=null,ndirty=false;
const nLink=t=>esc(t).replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"])/g,u=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`);
$("#nhp").innerHTML=sv("tack",16);$("#nmx").innerHTML=sv("nfull",16);$("#ntx").textContent="×";
function nStats(t){const w=(t.trim().match(/\S+/g)||[]).length;$("#nst").textContent=w+" word"+(w===1?"":"s")+" · "+t.length+" characters"+(ned?" · Edited "+nDate(ned.mod):"")}
function nPinUI(){const b=$("#nhp");b.classList.toggle("on",npin);b.setAttribute("aria-pressed",npin);b.title=npin?"Unpin":"Pin to top";b.setAttribute("aria-label",b.title)}
function nStat(st,t){const e=$("#nsave");e.textContent=t||"";e.dataset.st=t?st:""}
function nSaved(){nStat("saved","Saved!");nStats($("#ntb").value)}
function nCommit(){
 const ti=$("#ntt").value.trim(),bo=$("#ntb").value.replace(/\s+$/,""),o={title:ti,body:bo,cat:$("#ntc").value,labels:nlabs.slice(),pin:npin};
 if(!ned){if(!ti&&!bo.trim()){nStat("","");return}const now=Date.now();ned={id:uid(),created:now,mod:now,...o};S.notes.unshift(ned);$("#ndt").textContent="Note";$("#ntd").hidden=false;ndirty=true;save();nSaved();return}
 const ct=o.title!==ned.title||o.body!==ned.body||o.cat!==ned.cat||o.labels.join()!==ned.labels.join();
 if(!ct&&o.pin===ned.pin){nStat("saved","Saved!");return}
 Object.assign(ned,o);if(ct)ned.mod=Date.now();ndirty=true;save();nSaved()}
function nFlush(){clearTimeout(nsvT);const p=$("#ntl").value;if(p.trim()){nLabAdd(p);$("#ntl").value=""}nCommit()}
const nQueue=()=>{nStat("writing","Writing…");nStats($("#ntb").value);clearTimeout(nsvT);nsvT=setTimeout(nCommit,500)};
$("#ntt").oninput=nQueue;$("#ntb").oninput=nQueue;$("#ntc").onchange=nCommit;
function ntDraw(){
 $("#ntlc").innerHTML=nlabs.map(l=>`<span class="tag nlc">#${esc(l)}<button type="button" class="nib" data-nlx="${esc(l)}" aria-label="Remove label ${esc(l)}">×</button></span>`).join("");
 const all=[...new Set(S.notes.flatMap(n=>n.labels))].filter(l=>!nlabs.includes(l)).slice(0,14);
 $("#ntls").innerHTML=all.map(l=>`<button type="button" class="tag nl" data-nls="${esc(l)}">+ #${esc(l)}</button>`).join("")}
function nLabAdd(v){
 if(String(v).includes(",")){String(v).split(",").forEach(nLabAdd);return}
 v=String(v).trim().replace(/^#+/,"").toLowerCase().replace(/\s+/g,"-").slice(0,24);
 if(!v||nlabs.includes(v))return;if(nlabs.length>=12){$("#nterr").textContent="A note can have up to 12 labels.";return}
 nlabs.push(v);ntDraw();nCommit()}
function nView(){
 const n=ned||{},c=nColor(n.cat);
 $("#nvt").textContent=n.title||"Untitled";$("#nvt").classList.toggle("u",!n.title);
 $("#nvm").innerHTML=(n.cat?`<span class="tag" style="color:${c};border-color:${c}">${esc(n.cat)}</span>`:"")+(n.labels||[]).map(l=>`<span class="tag">#${esc(l)}</span>`).join("")+`<span style="margin-left:auto">Created ${nDate(n.created||Date.now())}</span>`;
 $("#nvb").innerHTML=n.body?nLink(n.body):`<span class="mini" style="padding:0">No text yet. Press Edit to start writing.</span>`;
 nStats(n.body||"")}
function nSetMode(m){
 if(nmode==="edit"&&m==="view")nFlush();
 nmode=m;const E=m==="edit";
 $("#nview").hidden=E;$("#nedit").hidden=!E;$("#ncp").hidden=E||!ned;$("#nte").textContent=E?"Done":"Edit";$("#nte").title=E?"Save and read (Ctrl+Enter)":"Edit this note (E)";
 $("#ntd").hidden=!ned;$("#ndt").textContent=ned?"Note":"New note";$("#nsc2").scrollTop=0;
 if(E){nStats($("#ntb").value);const f=ned?$("#ntb"):$("#ntt");f.focus();if(ned){const l=f.value.length;f.setSelectionRange(l,l)}}else{nView();$("#nsc2").focus({preventScroll:true})}}
function openNote(id,edit){
 ned=id?S.notes.find(n=>n.id===id)||null:null;const n=ned||{};nmode="view";
 $("#ntc").innerHTML=`<option value="">Uncategorized</option>`+S.ncats.map(c=>`<option>${esc(c)}</option>`).join("");
 $("#ntc").value=ned?n.cat:(ncf.startsWith("c:")?ncf.slice(2):"");
 $("#ntt").value=n.title||"";$("#ntb").value=n.body||"";nlabs=(n.labels||(nlf?[nlf]:[])).slice();npin=!!n.pin;ndirty=false;
 $("#ntl").value="";$("#nterr").textContent="";nStat(ned?"saved":"",ned?"All changes saved":"");nPinUI();ntDraw();
 $("#ndlg").showModal();nSetMode(ned&&!edit?"view":"edit")}
$("#nte").onclick=()=>{
 if(nmode==="edit"){nFlush();if(!ned){$("#ndlg").close();return}nSetMode("view")}else nSetMode("edit")};
$("#ntx").onclick=$("#ncl").onclick=()=>$("#ndlg").close();
$("#nhp").onclick=()=>{npin=!npin;nPinUI();if(ned){ned.pin=npin;ndirty=true;save()}else if(nmode==="edit")nCommit()};
$("#nmx").onclick=()=>{const f=$("#ndlg").classList.toggle("nfs");$("#nmx").setAttribute("aria-pressed",f);$("#nmx").title=f?"Exit full screen":"Full screen"};
$("#ncp").onclick=()=>{
 if(!ned)return;const t=(ned.title?ned.title+"\n\n":"")+ned.body,ok=()=>{nStat("saved","Copied to clipboard")},
 fb=()=>{const a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(x){}a.remove()};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb()};
$("#nvb").ondblclick=e=>{if(!e.target.closest("a"))nSetMode("edit")};
$("#ntl").onkeydown=e=>{
 if(e.key==="Enter"||e.key===","){e.preventDefault();nLabAdd(e.target.value);e.target.value=""}
 else if(e.key==="Backspace"&&!e.target.value&&nlabs.length){nlabs.pop();ntDraw();nCommit()}};
$("#ndlg").addEventListener("click",e=>{
 let b;if(b=e.target.closest("[data-nlx]")){nlabs=nlabs.filter(l=>l!==b.dataset.nlx);ntDraw();nCommit()}
 else if(b=e.target.closest("[data-nls]"))nLabAdd(b.dataset.nls)});
$("#ndlg").addEventListener("keydown",e=>{
 if((e.ctrlKey||e.metaKey)&&e.key==="Enter"&&nmode==="edit"){e.preventDefault();$("#nte").click();return}
 if(nmode==="view"&&(e.key==="e"||e.key==="E")&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)){e.preventDefault();nSetMode("edit")}});
$("#ndlg").addEventListener("cancel",e=>{if(nmode==="edit"&&(ned||$("#ntt").value.trim()||$("#ntb").value.trim())){e.preventDefault();$("#nte").click()}});
$("#ndlg").addEventListener("close",()=>{if(nmode==="edit")nFlush();clearTimeout(nsvT);nmode="view";ned=null;if(ndirty){ndirty=false;render()}});
$("#ntd").onclick=async ()=>{if(ned&&await uiConfirm("Delete this note?")){ntBin("note",ned.id);save();ned=null;nmode="view";ndirty=true;$("#ndlg").close()}};
/* category manager */
function ncmDraw(){
 const c=n=>S.notes.filter(x=>x.cat===n).length;
 $("#nclist").innerHTML=S.ncats.map((n,i)=>`<div class="row" style="gap:8px;margin-bottom:8px"><i style="width:10px;height:10px;border-radius:50%;background:${PAL[i%PAL.length]};flex:none"></i><input type="text" value="${esc(n)}" maxlength="24" data-ncr="${i}" aria-label="Rename ${esc(n)}" style="flex:1"><small class="mini" style="padding:0;white-space:nowrap">${c(n)} note${c(n)===1?"":"s"}</small><button type="button" class="btn ghost sm" data-ncd="${i}">Delete</button></div>`).join("")||`<p class="mini" style="padding:0">No categories yet. Add one below.</p>`}
function openNcm(){$("#ncerr").textContent="";$("#ncnew").value="";ncmDraw();$("#ncdlg").showModal()}
const ncDup=(v,skip)=>S.ncats.some((c,j)=>j!==skip&&c.toLowerCase()===v.toLowerCase());
function ncAdd(){
 const v=$("#ncnew").value.trim().slice(0,24),er=$("#ncerr");
 if(!v){er.textContent="Type a name first.";return}if(ncDup(v,-1)){er.textContent="That category already exists.";return}
 S.ncats.push(v);$("#ncnew").value="";er.textContent="";save();ncmDraw();render();$("#ncnew").focus()}
$("#ncadd").onclick=ncAdd;$("#ncx").onclick=()=>$("#ncdlg").close();
$("#ncnew").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();ncAdd()}};
$("#ncdlg").addEventListener("change",e=>{
 if(e.target.dataset.ncr===undefined)return;
 const i=+e.target.dataset.ncr,old=S.ncats[i],v=e.target.value.trim().slice(0,24),er=$("#ncerr");
 if(!v||ncDup(v,i)){er.textContent=v?"That category already exists.":"A category needs a name.";e.target.value=old;return}
 er.textContent="";S.notes.forEach(n=>{if(n.cat===old)n.cat=v});if(ncf==="c:"+old)ncf="c:"+v;S.ncats[i]=v;save();ncmDraw();render()});
$("#ncdlg").addEventListener("click",async e=>{
 const b=e.target.closest("[data-ncd]");if(!b)return;const i=+b.dataset.ncd,n=S.ncats[i],k=S.notes.filter(x=>x.cat===n).length;
 if(!await uiConfirm(`Delete “${n}”?`+(k?` Its ${k} note${k===1?"":"s"} will move to Uncategorized.`:"")))return;
 S.notes.forEach(x=>{if(x.cat===n)x.cat=""});if(ncf==="c:"+n)ncf="all";S.ncats.splice(i,1);save();ncmDraw();render()});
/* reposition editor: photo kept full-size, position {x,y,z} applied with CSS at render time */
function pnorm(o){o=o&&typeof o==="object"?o:{};const n=(v,d,a,b)=>{v=+v;return isFinite(v)?Math.min(b,Math.max(a,v)):d};return{x:n(o.x,50,0,100),y:n(o.y,50,0,100),z:n(o.z,1,1,3)}}
function pstyle(o){if(!o)return"";const p=pnorm(o);if(p.x===50&&p.y===50&&p.z===1)return"";const t=p.x.toFixed(2)+"% "+p.y.toFixed(2)+"%";return"object-position:"+t+";"+(p.z>1?"transform:scale("+p.z.toFixed(3)+");transform-origin:"+t:"")}
function drawPp(){$("#pp").innerHTML=avh({pic:pdat,picPos:pdatPos,name:$("#pn").value});$("#ppos").hidden=!pdat;if(window.ppSync)window.ppSync()}
let rp={k:"",src:"",x:50,y:50,z:1,from:"dlg"},rpd=null;
const rpClamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function rpDraw(){const im=$("#rpi");im.style.cssText="";const t=rp.x+"% "+rp.y+"%";im.style.objectPosition=t;im.style.transformOrigin=t;im.style.transform=rp.z>1?"scale("+rp.z+")":"";$("#rpz").value=rp.z;$("#rpzv").textContent=Math.round(rp.z*100)+"%"}
function rpFit(el){const f=$("#rqf"),w=el&&el.offsetWidth,h=el&&el.offsetHeight;f.style.aspectRatio=w>0&&h>0?(w/h).toFixed(4):""}
function rpAxis(){const f=$("#rqf"),im=$("#rpi"),bw=f.clientWidth,bh=f.clientHeight,iw=im.naturalWidth||bw,ih=im.naturalHeight||bh,k=Math.max(bw/iw,bh/ih);return{bw,bh,ox:Math.max(0,iw*k-bw),oy:Math.max(0,ih*k-bh)}}
function rpMove(dx,dy){const a=rpAxis(),z=rp.z,Dx=z*a.ox+(z-1)*a.bw,Dy=z*a.oy+(z-1)*a.bh;if(Dx>.5)rp.x=rpClamp(rp.x-dx*100/Dx,0,100);if(Dy>.5)rp.y=rpClamp(rp.y-dy*100/Dy,0,100);rpDraw()}
function rpZoom(z){rp.z=rpClamp(Math.round(z*100)/100,1,3);rpDraw()}
function rpOpen(k,from){const cov=k==="cover",src=cov?(from==="card"?S.profile.cover:pcov):(from==="card"?S.profile.pic:pdat);if(!src)return;const pos=pnorm(cov?(from==="card"?S.profile.coverPos:pcovPos):(from==="card"?S.profile.picPos:pdatPos));rp={k,src,x:pos.x,y:pos.y,z:pos.z,from};const f=$("#rqf");f.className="rpf "+(cov?"cov":"ava");rpFit(cov?document.querySelector(".pcv"):null);$("#rpt").textContent=cov?"Reposition cover photo":"Reposition profile picture";$("#rph").textContent=cov?"Drag the photo to move it. The frame has the same shape as the cover on your profile card at its current width.":"Drag the photo to move it inside the circle. Drag a corner handle, or use the slider, to zoom.";const im=$("#rpi");im.onload=rpDraw;im.src=src;rpDraw();$("#rpdlg").showModal();f.focus({preventScroll:true})}
(function(){const f=$("#rqf");
 f.addEventListener("pointerdown",e=>{if(e.button>0)return;const h=e.target.closest("[data-rh]"),r=f.getBoundingClientRect(),sc=r.width/f.offsetWidth||1;e.preventDefault();f.setPointerCapture(e.pointerId);f.classList.add("drag");f.focus({preventScroll:true});
  if(h){const cx=r.left+r.width/2,cy=r.top+r.height/2;rpd={m:"z",cx,cy,d0:Math.max(8,Math.hypot(e.clientX-cx,e.clientY-cy)),z0:rp.z}}else rpd={m:"m",x:e.clientX,y:e.clientY,sc}});
 f.addEventListener("pointermove",e=>{if(!rpd)return;if(rpd.m==="m"){rpMove((e.clientX-rpd.x)/rpd.sc,(e.clientY-rpd.y)/rpd.sc);rpd.x=e.clientX;rpd.y=e.clientY}else rpZoom(rpd.z0*Math.hypot(e.clientX-rpd.cx,e.clientY-rpd.cy)/rpd.d0)});
 const end=e=>{rpd=null;f.classList.remove("drag");try{f.releasePointerCapture(e.pointerId)}catch(_){}};
 f.addEventListener("pointerup",end);f.addEventListener("pointercancel",end);
 f.addEventListener("keydown",e=>{const st=e.shiftKey?20:6,m={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[e.key];if(m){e.preventDefault();rpMove(-m[0],-m[1]);return}if(e.key==="+"||e.key==="="){e.preventDefault();rpZoom(rp.z+.1)}if(e.key==="-"||e.key==="_"){e.preventDefault();rpZoom(rp.z-.1)}});
 f.addEventListener("wheel",e=>{e.preventDefault();rpZoom(rp.z+(e.deltaY<0?.08:-.08))},{passive:false});
 $("#rpz").oninput=e=>rpZoom(+e.target.value);$("#rpzi").onclick=()=>rpZoom(rp.z+.1);$("#rpzo").onclick=()=>rpZoom(rp.z-.1);
 $("#rpdlg").querySelector(".rpn").onclick=e=>{const b=e.target.closest("[data-rn]");if(!b)return;const d={l:[-10,0],r:[10,0],u:[0,-10],d:[0,10]}[b.dataset.rn];rpMove(-d[0],-d[1])};
 $("#rpre").onclick=()=>{rp.x=50;rp.y=50;rp.z=1;rpDraw()};
 $("#rpc").onclick=()=>$("#rpdlg").close();
 $("#rpa").onclick=()=>{const pos=pnorm({x:rp.x,y:rp.y,z:rp.z});
  if(rp.k==="strip"){const prev=UI.stpos,prevY=UI.stp;UI.stpos=pos;UI.stp=Math.round(pos.y);if(!saveUI()){UI.stpos=prev;UI.stp=prevY;return uiAlert("Could not save the position.")}$("#rpdlg").close();if(typeof syncUI==="function")syncUI();render();return}
  if(rp.k==="dcover"){const dj=(S.docs||[]).find(x=>x.id===rp.id);if(dj){dj.coverPos=pos;save();render()}$("#rpdlg").close();return}
  if(rp.k==="jcover"){const j=S.journal[rp.id];if(j){j.coverPos=pos;save();render()}$("#rpdlg").close();return}
  if(rp.k==="cover"){if(rp.from==="card"){const prev=S.profile.coverPos;S.profile.coverPos=pos;try{localStorage.setItem("streaks-v1",sJson())}catch(err){S.profile.coverPos=prev;return uiAlert("Could not save the position.")}save();render()}else{pcovPos=pos;drawCov()}}
  else if(rp.from==="card"){const prev=S.profile.picPos;S.profile.picPos=pos;try{localStorage.setItem("streaks-v1",sJson())}catch(err){S.profile.picPos=prev;return uiAlert("Could not save the position.")}save();render()}
  else{pdatPos=pos;drawPp()}
  $("#rpdlg").close()};
 $("#pcpos").onclick=()=>rpOpen("cover","dlg");$("#cvx").onclick=()=>$("#cvdlg").close();$("#cvpos").onclick=()=>{$("#cvdlg").close();rpOpen("cover","card")};$("#cvrep").onclick=()=>{$("#cvdlg").close();pcT="card";$("#pcf").click()};$("#ppos").onclick=()=>rpOpen("avatar","dlg");
 $("#pp").style.cursor="pointer";
})();
gifInit();
