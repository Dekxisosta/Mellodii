/* GIF support: GIFs are kept untouched (a canvas would flatten them). They live in IndexedDB as blobs; S holds "gif:<id>" references on disk and blob: URLs in memory, so localStorage stays small. Backups inline them as data URLs, so everything stays offline and portable. */
const GIFMAX={sticker:5242880,pic:5242880,cover:10485760,frame:5242880},GIFINLINE=1e6,STORECAP=4.5e6;
let GDB=null;const gifURL=new Map(),gifID=new Map();
const fmtMB=n=>(n/1048576).toFixed(n<10485760?1:0)+" MB";
const isGif=f=>!!f&&(f.type==="image/gif"||/\.gif$/i.test(f.name||""));
const gifRep=(k,v)=>typeof v==="string"&&v.charAt(0)==="b"&&v.startsWith("blob:")&&gifID.has(v)?"gif:"+gifID.get(v):v;
const sJson=()=>JSON.stringify(S,gifRep);
const gifOpen=()=>new Promise(res=>{MD.whenReady(()=>{try{if(!window.indexedDB)return res(null);const db=new MD.Dexie("streaks-gifs");db.version(0.1).stores({gifs:"id"});/* Dexie multiplies versions by 10, so 0.1 is IndexedDB version 1: the existing database opens with no upgrade */db.open().then(()=>res(db),()=>res(null))}catch(e){res(null)}})});
const dataToBlob=d=>{const i=d.indexOf(","),b=atob(d.slice(i+1)),u=new Uint8Array(b.length);for(let j=0;j<b.length;j++)u[j]=b.charCodeAt(j);return new Blob([u],{type:"image/gif"})};
const blobToData=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(b)});
function gifFail(e,what){const q=e&&(e.name==="QuotaExceededError"||e.code===22||/quota|full/i.test(String(e.message||"")));
 uiAlert(q?"Your browser’s storage is full, so this GIF couldn’t be saved"+(what?" ("+what+")":"")+".\n\nTo free up space:\n• Delete GIF stickers you no longer use, then empty “Recently deleted” on the Stickers page\n• Use Settings > Data > Free up GIF space\n• Remove other large images, or clear other sites’ data in your browser settings\n\nClearing this site’s data erases everything saved here, so export a backup first.":"Couldn’t save that GIF to browser storage"+(e&&e.message?" ("+e.message+")":"")+". Try again, or use a smaller GIF.")}
async function gifPut(blob){const id=uid();await GDB.transaction("rw",GDB.gifs,()=>GDB.gifs.put({id,blob,size:blob.size,at:Date.now()}));const u=URL.createObjectURL(blob);gifURL.set(id,u);gifID.set(u,id);try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}return u}
/* resolve gif:<id> refs to blob URLs and move any inline GIF data URLs into IndexedDB; returns {n:changed,miss:unresolved} */
async function gifAdopt(o){const jobs=[];(function w(n){if(n&&typeof n==="object")for(const k in n){const v=n[k];if(typeof v==="string"){if(v.startsWith("gif:")||v.startsWith("data:image/gif"))jobs.push([n,k,v])}else w(v)}})(o);
 const seen=new Map();let n=0,miss=0;
 for(const[o2,k,v]of jobs){if(v.startsWith("gif:")){const u=gifURL.get(v.slice(4));if(u){o2[k]=u;n++}else miss++;continue}
  let u=seen.get(v);if(!u){u=await gifPut(dataToBlob(v));seen.set(v,u)}o2[k]=u;n++}
 return{n,miss}}
async function gifGC(manual){if(!GDB)return 0;try{const keep=new Set(),t=sJson()+(typeof GCX==="string"?GCX:"");t.replace(/"gif:([^"]+)"/g,(m,id)=>{keep.add(id);return m});
  try{[pdat,pfimg,pcov,skData].forEach(v=>{if(typeof v==="string"&&gifID.has(v))keep.add(gifID.get(v))})}catch(e){}
  const recs=await GDB.gifs.toArray(),dead=recs.filter(r=>!keep.has(r.id));
  if(dead.length){await GDB.transaction("rw",GDB.gifs,()=>GDB.gifs.bulkDelete(dead.map(r=>r.id)));dead.forEach(r=>{const u=gifURL.get(r.id);if(u){try{URL.revokeObjectURL(u)}catch(e){}gifID.delete(u);gifURL.delete(r.id)}})}
  const freed=dead.reduce((a,r)=>a+(r.size||0),0);if(manual)uiAlert(dead.length?"Freed "+fmtMB(freed)+" by removing "+dead.length+" unused picture"+(dead.length===1?"":"s")+".":"Nothing to clean up. Every stored picture and GIF is still in use.\n\nTo free more space, delete stickers you don’t need and empty “Recently deleted” on the Stickers page, or remove large covers and photos.","Picture storage");gifStat();return dead.length}catch(e){if(manual)gifFail(e);return 0}}
async function gifStat(){const e=document.getElementById("gifst");if(!e)return;if(!GDB){e.textContent="GIF storage: unavailable in this browser. GIFs are kept inside the normal data instead (1 MB each).";return}
 try{const recs=await GDB.gifs.toArray(),tot=recs.reduce((a,r)=>a+(r.size||0),0);let q="";try{const es=await navigator.storage.estimate();if(es&&es.quota)q=" · about "+fmtMB(Math.max(0,es.quota-es.usage))+" free in this browser"}catch(x){}
  e.textContent="GIF storage: "+recs.length+" file"+(recs.length===1?"":"s")+", "+fmtMB(tot)+q}catch(x){e.textContent="GIF storage: couldn’t be read."}}
async function gifInit(){GDB=await gifOpen();if(!GDB){gifStat();return}
 try{const recs=await GDB.gifs.toArray();recs.forEach(r=>{const u=URL.createObjectURL(r.blob);gifURL.set(r.id,u);gifID.set(u,r.id)});
  const a=await gifAdopt(S);if(a.n){save();render()}await gifGC(false);gifStat();
  if(a.miss)uiAlert(a.miss+" GIF"+(a.miss===1?"":"s")+" couldn’t be found in this browser’s storage. It may have been cleared. Re-upload them, or import a backup that includes them.")}catch(e){gifFail(e,"startup")}}
async function readGif(f,kind,cb){const mx=GIFMAX[kind];
 if(f.size>mx)return uiAlert("That GIF is "+fmtMB(f.size)+". The limit for this is "+fmtMB(mx)+". Try a shorter or smaller GIF.");
 let sig="";try{sig=await f.slice(0,6).text()}catch(e){}if(!/^GIF8[79]a$/.test(sig))return uiAlert("That file is not a valid GIF.");
 if(!GDB){if(f.size>GIFINLINE)return uiAlert("This browser blocks the storage GIFs need, so GIFs are limited to "+fmtMB(GIFINLINE)+" here.");
  const d=await blobToData(f.slice(0,f.size,"image/gif"));let used=0;try{used=sJson().length}catch(e){}if(used+d.length>STORECAP)return gifFail({name:"QuotaExceededError"});return cb(d)}
 try{const es=navigator.storage&&navigator.storage.estimate?await navigator.storage.estimate():null;if(es&&es.quota&&es.quota-es.usage<f.size*1.2+1048576)return gifFail({name:"QuotaExceededError"})}catch(e){}
 try{const u=await gifPut(f.slice(0,f.size,"image/gif"));cb(u);gifStat()}catch(e){gifFail(e)}}
async function dlImg(d,name){if(!d)return;let b;try{b=await(await fetch(d)).blob()}catch(e){return uiAlert("Couldn’t read that image.")}
 const t=b.type||"image/png",ext=(t.split("/")[1]||"png").replace("jpeg","jpg").replace(/\+.*$/,"");
 const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=(String(name||"image").replace(/[\\/:*?"<>|]+/g,"").trim()||"image")+"."+ext;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function readSticker(f,cb){if(isGif(f))return readGif(f,"sticker",cb);const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement("canvas");c.width=c.height=96;const x=c.getContext("2d"),m=Math.min(im.width,im.height);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,96,96);cb(c.toDataURL("image/png"))};im.onerror=()=>uiAlert("That file could not be read as an image.");im.src=r.result};r.readAsDataURL(f)}
$("#upf").onchange=e=>{const fs=[...e.target.files];e.target.value="";fs.forEach(f=>readSticker(f,d=>{const k={id:uid(),name:((f.name||"").replace(/\.[^.]+$/,"").slice(0,30))||"Sticker",data:d},dO=$("#dlg").open,gO=$("#gdlg").open,tO=$("#tdlg").open,cu=dO?pickCat:gO?gCat:tO?tCat:trayCat,uc=cu.startsWith("c:")&&S.scats.includes(cu.slice(2))?cu.slice(2):"",nc=uc?"c:"+uc:"Uploads";if(uc)k.cat=uc;S.stickers.push(k);save();if(dO){pick="s:"+k.id;pickCat=nc;drawPick()}else if(gO){gdIc="s:"+k.id;gCat=nc;drawGIcons()}else if(tO){tdIc="s:"+k.id;tCat=nc;drawTIcons()}else{trayCat=nc;render();if(fs.length===1)openSk(k.id)}}))};

/* user sticker categories (separate from the built-in icon categories) */
function fillSkc(v){const o=$("#skc");if(!o)return;o.innerHTML=`<option value="">None (just Uploads)</option>`+S.scats.map(c=>`<option ${c===v?"selected":""}>${esc(c)}</option>`).join("");o.value=S.scats.includes(v)?v:""}
function redrawStPickers(){render();if($("#dlg").open)drawPick();if($("#gdlg").open)drawGIcons();if($("#tdlg").open)drawTIcons()}
const scErr=(n,ex)=>!n?"Name can’t be empty.":(ICATS.some(c=>c[0].toLowerCase()===n.toLowerCase())||["all","uploads","other"].includes(n.toLowerCase()))?"That name is reserved.":S.scats.some(c=>c!==ex&&c.toLowerCase()===n.toLowerCase())?"That category already exists.":"";
const scN=c=>S.stickers.filter(k=>k.cat===c).length,scSet=m=>{[S.stickers,S.trash].forEach(L=>L.forEach(k=>{if(k.cat!==undefined){const v=m(k.cat);if(v)k.cat=v;else delete k.cat}}))};
const scMsg=t=>{$("#scerr").textContent=t||""};
function drawSc(){$("#sclist").innerHTML=S.scats.map(c=>`<div class="row" style="margin-bottom:8px"><input type="text" value="${esc(c)}" data-scr="${esc(c)}" maxlength="24" style="flex:1" aria-label="Rename sticker category ${esc(c)}"><span class="mini" style="padding:0;white-space:nowrap">${scN(c)} sticker${scN(c)===1?"":"s"}</span><button class="btn ghost sm" data-scd="${esc(c)}">Delete</button></div>`).join("")||`<p class="mini" style="padding:4px 0">No categories yet. Add one below.</p>`}
function addSc(){const n=$("#scnew").value.trim().slice(0,24),er=scErr(n,null);if(er)return scMsg(er);S.scats.push(n);$("#scnew").value="";scMsg();save();drawSc();redrawStPickers()}
document.addEventListener("click",e=>{if(e.target.closest("[data-scm]")){scMsg();drawSc();$("#scdlg").showModal()}});
$("#scadd").onclick=addSc;$("#scnew").onkeydown=e=>{if(e.key==="Enter")addSc()};
$("#sclist").addEventListener("change",e=>{const o=e.target.dataset.scr;if(o==null)return;const n=e.target.value.trim().slice(0,24),er=scErr(n,o);if(er){scMsg(er);e.target.value=o;return}scMsg();if(n===o)return;
 S.scats[S.scats.indexOf(o)]=n;scSet(c=>c===o?n:c);[["trayCat",()=>trayCat,v=>trayCat=v],["pickCat",()=>pickCat,v=>pickCat=v],["gCat",()=>gCat,v=>gCat=v],["tCat",()=>tCat,v=>tCat=v]].forEach(([_,gt,st])=>{if(gt()==="c:"+o)st("c:"+n)});save();drawSc();redrawStPickers()});
$("#sclist").addEventListener("click",async e=>{const b=e.target.closest("[data-scd]");if(!b)return;const c=b.dataset.scd,n=scN(c);if(!await uiConfirm(`Delete “${c}”?`+(n?` ${n} sticker${n===1?"":"s"} will stay in Uploads.`:"")))return;
 scSet(x=>x===c?"":x);S.scats=S.scats.filter(x=>x!==c);if(trayCat==="c:"+c)trayCat="Uploads";if(pickCat==="c:"+c)pickCat="Uploads";if(gCat==="c:"+c)gCat="Uploads";if(tCat==="c:"+c)tCat="Uploads";save();drawSc();redrawStPickers()});
$("#scx").onclick=()=>$("#scdlg").close();
$("#scdlg").addEventListener("close",()=>{if($("#sdlg").open)fillSkc($("#skc").value);redrawStPickers()});
let sk=null,skData=null;
function openSk(id){sk=S.stickers.find(k=>k.id===id);if(!sk)return;skData=sk.data;$("#skn").value=sk.name;$("#skp").src=skData;fillSkc(sk.cat||"");
 const u=usage(id);$("#sku").textContent=`Used in ${u.j} notebook item${u.j===1?"":"s"} and ${u.h} habit${u.h===1?"":"s"}.`;$("#sdlg").showModal()}
$("#skx").onclick=()=>$("#sdlg").close();$("#skdl").onclick=()=>dlImg(skData,$("#skn").value||"sticker");
$("#sks").onclick=()=>{sk.name=$("#skn").value.trim().slice(0,30)||sk.name;sk.data=skData;const v=$("#skc").value;if(v&&S.scats.includes(v))sk.cat=v;else delete sk.cat;save();$("#sdlg").close();redrawStPickers()};
$("#skr").onclick=()=>$("#rpf").click();
$("#rpf").onchange=e=>{const f=e.target.files[0];e.target.value="";if(f)readSticker(f,d=>{skData=d;$("#skp").src=d})};
$("#skd").onclick=async ()=>{const u=usage(sk.id);if(!await uiConfirm(`Delete “${sk.name}”? It is used in ${u.j} notebook item${u.j===1?"":"s"} and ${u.h} habit${u.h===1?"":"s"}. They will show a placeholder, and you can restore the sticker from Recently deleted.`))return;S.stickers=S.stickers.filter(k=>k!==sk);S.trash.unshift({...sk,at:TODAY});save();$("#sdlg").close();render()};

$("#main").addEventListener("keydown",e=>{const t=e.target.closest&&e.target.closest(".dtabs button");if(!t||t.dataset.itab||t.dataset.tmtab||!["ArrowRight","ArrowLeft","Home","End"].includes(e.key))return;e.preventDefault();const i=DTB.findIndex(x=>x[0]===dtab),n=e.key==="Home"?0:e.key==="End"?DTB.length-1:(i+(e.key==="ArrowRight"?1:-1)+DTB.length)%DTB.length;dtab=DTB[n][0];try{localStorage.setItem("streaks-dtab",dtab)}catch(x){}render();const f=document.querySelector(".dtabs .on");if(f)f.focus({preventScroll:true})});
const jent=()=>{if(!S.journal[jd])jd=jnew(TODAY);return S.journal[jd]};
const stObj=r=>{if(view==="write"&&wv==="edit"){if(wt==="note"){const n=wNote();if(n)return n}if(wt==="doc"){const d=dget();if(d)return d}}return r?S.journal[jd]:jent()},
 stTouch=o=>{if(o&&"mod"in o&&"title"in o)o.mod=Date.now();if(o&&"upd"in o)o.upd=Date.now()};
$("#main").addEventListener("click",async e=>{
 const g=a=>e.target.closest(a);let b;
 if(b=g("[data-roll]")){rollFocus();return}
 if(b=g("[data-dt]")){dtab=b.dataset.dt;try{localStorage.setItem("streaks-dtab",dtab)}catch(x){}render();$("#main").scrollTop=0;const t=document.querySelector(".dtabs .on");if(t)t.focus({preventScroll:true});return}
 if(b=g("[data-t]"))return toggle(TODAY,b.dataset.t);
 if(b=g("[data-g]")){const[i,d]=b.dataset.g.split("|"),h=hbid(i);return e.shiftKey?openEd(i,d):(h.type==="num"||h.type==="dur"||h.type==="yn")?qOpen(i,d,b):toggle(d,i)}
 if(b=g("[data-q]")){const q=b.dataset.q;if(q==="jump"){const n=new Date();dm=new Date(n.getFullYear(),n.getMonth(),1);dkey=0;render();return}if(q==="journal"){jd=jlatest(TODAY)||jnew(TODAY);view="journal";return render()}if(q==="cal"||q==="sched"){if(q==="cal")calMode="cal";view=q;render();$("#main").scrollTop=0;return}if(q==="profile")return openProf();if(q==="cover"){pcT="card";return $("#pcf").click()}if(q==="coveredit")return $("#cvdlg").showModal();if(q==="coverpos")return rpOpen("cover","card")}
 if(b=g("[data-qt]")){const h=hbid(b.dataset.qt);return h.type==="num"||h.type==="dur"?qOpen(h.id,TODAY,b):toggle(TODAY,h.id)}
 if(b=g("[data-ed]")){const[i,d]=b.dataset.ed.split("|");return openEd(i,d)}
 if(b=g("[data-ar]")){const h=hbid(b.dataset.ar);h.archived=!h.archived;save();return render()}
 if(b=g("[data-wk]")){const v=+b.dataset.wk;wkOff=v?wkOff+v:0;return render()}
 if(b=g("[data-yr]")){const v=+b.dataset.yr;yrSel=v?yrSel+v:new Date().getFullYear();return render()}
 if(b=g("[data-np]")){nfP=Math.max(0,nfP+ +b.dataset.np);return render()}
 if(b=g("[data-mo]")){const v=+b.dataset.mo,n=new Date();dm=v?new Date(dm.getFullYear(),dm.getMonth()+v,1):new Date(n.getFullYear(),n.getMonth(),1);return render()}
 if(b=g("[data-e]"))return openDlg(b.dataset.e);
 if(b=g("[data-a]")){const a=b.dataset.a;if(a==="new"){openDlg();if(view==="habits"&&hsel&&CATS.includes(hsel)){const c=$("#hcat");if(c)c.value=hsel}}if(a==="upload")$("#upf").click();if(a==="demo")demo();if(a==="democlr")clearDemo();return}
 if((b=g("[data-m]"))&&b.dataset.m>=1&&b.dataset.m<=5&&!b.dataset.tact){const j=jent();j.mood=j.mood===+b.dataset.m?0:+b.dataset.m;save();return render()}
 if(b=g("[data-fv]")){toggleFav(allSt()[+b.dataset.fv]);return render()}
 if(b=g("[data-fj]")){const j=stObj(),v=favList()[+b.dataset.fj];if(v){j.st=j.st||[];j.st.push(v);stTouch(j);save()}return render()}
 if(b=g("[data-ske]")){openSk(b.dataset.ske);return}
 if(b=g("[data-sc]")){trayCat=b.dataset.sc;return render()}
 if(b=g("[data-trayall]")){trayAll=!trayAll;return render()}
 if(b=g("[data-as]")){const j=stObj();j.st=j.st||[];j.st.push(allSt()[b.dataset.as]);stTouch(j);save();return render()}
 if(b=g("[data-cv]")){if(b.dataset.cv==="add")return $("#jcf").click();if(b.dataset.cv==="pos")return rpJ(jd);const je=jent();delete je.cover;delete je.coverPos;save();return render()}
 if(b=g("[data-rs]")){const o=stObj();if(o&&o.st){o.st.splice(+b.dataset.rs,1);stTouch(o);save()}return render()}
 if(b=g("[data-jd]")){jd=b.dataset.jd;jdc=null;return render()}
 if(b=g("[data-sk]"))return openSk(b.dataset.sk);
 if(b=g("[data-tr]")){const t=S.trash.find(x=>x.id===b.dataset.tr);if(t){S.trash=S.trash.filter(x=>x!==t);S.stickers.push({id:t.id,name:t.name,data:t.data,...(t.cat&&S.scats.includes(t.cat)?{cat:t.cat}:{})});save();render()}return}
 if(b=g("[data-tx]")){if(await uiConfirm("Delete this sticker forever? Journal entries that use it will keep a placeholder.")){S.trash=S.trash.filter(x=>x.id!==b.dataset.tx);save();render()}return}
 if(b=g("[data-te]")){if(await uiConfirm("Permanently delete everything in Recently deleted?")){S.trash=[];save();render()}return}
});
$("#main").addEventListener("change",e=>{if(e.target.id!=="jcf")return;const f=e.target.files[0];e.target.value="";if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{if(!im.width||!im.height)return uiAlert("That image could not be used.");const k=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);const j=jent(),prev=j.cover;j.cover=c.toDataURL("image/jpeg",.72);j.coverPos=null;try{localStorage.setItem("streaks-v1",sJson())}catch(err){j.cover=prev;return uiAlert("That photo is too large to store in this browser. Try a smaller one.")}save();render()};im.onerror=()=>uiAlert("That image could not be used.");im.src=r.result};r.readAsDataURL(f)});
$("#main").addEventListener("input",e=>{if(e.target.id==="jt"){jent().text=e.target.value;save()}if(e.target.id==="nfq"){nfQ=e.target.value;nfP=0;const l=$("#nflist");if(l)l.innerHTML=nflist()}});
$("#main").addEventListener("change",e=>{if(e.target.id==="jdate"&&e.target.value){jent().date=e.target.value;save();render()}if(e.target.id==="hmsel"){hmSel=e.target.value;render()}if(e.target.id==="nfh"){nfH=e.target.value;nfP=0;render()}if(e.target.id==="nft"){nfT=e.target.value;nfP=0;render()}if(e.target.id==="cper"){cper=+e.target.value;render()}});

$("#main").addEventListener("click",e=>{const g=a=>e.target.closest(a);let b;
 if(g("[data-jnew]")){jd=jnew(TODAY);wt="journal";wv="edit";jview="write";jpg=0;jdc=null;render();const t=$("#jt");if(t)t.focus();return}
 if(b=g("[data-jd]")){jdc=null;return}
 if(g("[data-jdel]")){if(jdc===jd){ntBin("journal",jd);save();return render()}jdc=jd;render();setTimeout(()=>{if(jdc){jdc=null;if(view==="write")render()}},4000);return}
 if(b=g("[data-jp]")){jpg=Math.max(0,jpg+ +b.dataset.jp);$("#jlist").innerHTML=jlist();return}
 if(g("[data-jfo]")){jfo=!jfo;const p=$("#fpop");p.hidden=!jfo;g("[data-jfo]").setAttribute("aria-expanded",jfo);return}
 if(b=g("[data-jfc]")){jfc=+b.dataset.jfc<0?"":allCats()[+b.dataset.jfc];jpg=0;return render()}
 if(b=g("[data-jfm]")){jfm=+b.dataset.jfm;jpg=0;return render()}
 if(g("[data-jfx]")){jfc="";jfm=0;jpg=0;return render()}});
document.addEventListener("click",e=>{if(jfo&&!e.target.closest(".fpop,[data-jfo]")){jfo=false;const p=$("#fpop");if(p)p.hidden=true}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&jfo){jfo=false;const p=$("#fpop");if(p)p.hidden=true;const b=$("[data-jfo]");if(b)b.focus()}});

$("#main").addEventListener("click",e=>{const hd=e.target.closest("[data-hdone]");if(hd){const id=hd.dataset.hdone,h=hbid(id),o=E(TODAY,id)||{};if(o.st==="done")setE(TODAY,id,{...o,st:null,v:0,tm:null});else setE(TODAY,id,{...o,v:Math.max(o.v||0,h.target||1),st:"done",tm:o.tm||nowHM()});save();render();return}const gt=e.target.closest("[data-ht]");if(gt){const[i,dd,aa]=gt.dataset.ht.split("|");htAct(i,dd,aa);render();return}const gy=e.target.closest("[data-yn]");if(gy){const[i,dd,kk]=gy.dataset.yn.split("|"),o=E(dd,i)||{};if(o.st===kk)setE(dd,i,{...o,st:null,tm:null});else setE(dd,i,{...o,st:kk,v:null,tm:kk==="done"?(o.tm||(dd===TODAY?nowHM():null)):null});save();render();return}const gg=e.target.closest("[data-hgoal]");if(gg){const[i,dd]=gg.dataset.hgoal.split("|"),hh=hbid(i),o=E(dd,i)||{};if(o.st==="done")setE(dd,i,{...o,st:null,v:null,tm:null});else setE(dd,i,{...o,v:Math.max(o.v||0,hh.target||1),st:"done",tm:o.tm||(dd===TODAY?nowHM():null)});save();render();return}const gq=e.target.closest("[data-hq]");if(gq){const[i,dd]=gq.dataset.hq.split("|");qOpen(i,dd,gq);return}const b=e.target.closest("[data-step]");if(!b)return;const[id,d,k]=b.dataset.step.split("|"),h=hbid(id),o=E(d,id)||{},z=h.type==="dur"||(h.target||1)>=50?5:1,v=Math.max(0,(o.v||0)+z*+k),st=v>=(h.target||1)?"done":v>0?"part":null;
 setE(d,id,{...o,v,st,tm:st==="done"?(o.tm||(d===TODAY?nowHM():null)):null});save();render()});

let allWas=null;
var gsuWas=null;
let celK=null,celP=null;
function celebrate(){const k=UI.off.join(",")+"|"+AH().map(h=>h.id).join(",")+"|"+gsuSteps().map(x=>x.id).join(",");if(celK!==k){celK=k;allWas=null;gsuWas=null;celP=null}const[a,b]=dayStats(TODAY),tk=(typeof plug==="function"&&plug("tasks")?S.tasks:[]).filter(t=>!t.park&&t.due&&t.due<=TODAY),op=tk.filter(t=>t.col!=="done").length,rem=(b-a)+op,tot=b+tk.length,all=tot>0&&rem===0,rm=matchMedia("(prefers-reduced-motion: reduce)").matches;if(celP&&celP.rem>0&&all&&tot>=celP.tot&&!rm)confetti();celP={rem,tot};allWas=all;
 /* Get started: no confetti here, only when everything due today is done */
 const L=gsuSteps(),gd=L.length>0&&L.every(x=>x.done);gsuWas=gd}
function confetti(){const c=document.createElement("canvas");c.setAttribute("aria-hidden","true");c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99";document.body.appendChild(c);
 const W=c.width=innerWidth,H=c.height=innerHeight,x=c.getContext("2d"),col=["#4350c9","#e0527a","#2fa37a","#e59a1e","#2a9fd6","#9b5de5"],
 P=Array.from({length:150},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*16,vy:-Math.random()*14-4,w:6+Math.random()*6,h:4+Math.random()*5,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:col[Math.random()*6|0]})),t0=performance.now();
 (function f(t){const k=t-t0;x.clearRect(0,0,W,H);P.forEach(q=>{q.vy+=.35;q.vx*=.99;q.x+=q.vx;q.y+=q.vy;q.r+=q.vr;x.save();x.globalAlpha=Math.max(0,1-k/2800);x.translate(q.x,q.y);x.rotate(q.r);x.fillStyle=q.c;x.fillRect(-q.w/2,-q.h/2,q.w,q.h);x.restore()});
  k<2800?requestAnimationFrame(f):c.remove()})(t0)}

/* right-click an uploaded sticker anywhere (every picker, every category, favorites, entry chips): view uses, rename, move to a category, replace/details or delete. Adding is the + tile in Uploads */
let skpo=null;
function skpClose(){if(skpo){skpo.remove();skpo=null}}
function skpId(t){const A=()=>allSt(),at=a=>{const v=A()[+a];return v&&v.startsWith("s:")?v.slice(2):""},sid=v=>v&&v.startsWith("s:")?v.slice(2):"";let b;
 if(b=t.closest("[data-sk]"))return b.dataset.sk;
 if(b=t.closest("[data-ske]"))return b.dataset.ske;
 if(b=t.closest("[data-as]"))return at(b.dataset.as);
 if(b=t.closest("[data-pi]"))return at(b.dataset.pi);
 if(b=t.closest("[data-pf]"))return at(b.dataset.pf);
 if(b=t.closest("[data-gi]"))return sid(b.dataset.gi);
 if(b=t.closest("[data-fv]"))return at(b.dataset.fv);
 if(b=t.closest("[data-rs]")){const e=stObj(1);return e?sid((e.st||[])[+b.dataset.rs]):""}
 if(b=t.closest("[data-fj],[data-fh],[data-fg]")){const i=+(b.dataset.fj!==undefined?b.dataset.fj:b.dataset.fh!==undefined?b.dataset.fh:b.dataset.fg),v=favList()[i];return sid(v)}
 if((b=t.closest("img[data-sid]"))&&b.closest(".stpop,.favrow,.tray"))return b.dataset.sid;
 return""}
async function delStk(k){const u=usage(k.id);if(!await uiConfirm(`Delete “${k.name}”? It is used in ${u.j} notebook item${u.j===1?"":"s"} and ${u.h} habit${u.h===1?"":"s"}. They will show a placeholder, and you can restore the sticker from Recently deleted.`))return;
 const v="s:"+k.id;S.stickers=S.stickers.filter(x=>x!==k);S.trash.unshift({...k,at:TODAY});if(pick===v)pick="i:drop";if(gdIc===v)gdIc="i:flag";if(tdIc===v)tdIc="";save();if($("#sdlg").open)$("#sdlg").close();redrawStPickers()}
document.addEventListener("contextmenu",e=>{if(!e.target.closest)return;if(e.target.closest(".skpop"))return;const id=skpId(e.target),k=id&&S.stickers.find(x=>x.id===id);if(!k)return;e.preventDefault();skpClose();
 /* fixed, so a dialog's own scroll area or overflow can never clip it; it still lives inside the open dialog so it stays clickable */
 const host=e.target.closest("dialog")||[...document.querySelectorAll("dialog[open]")].pop()||document.body,z=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ui"))||1,u=usage(k.id),cats=S.scats||[];
 const pop=document.createElement("div");pop.className="skpop";pop.setAttribute("role","dialog");pop.setAttribute("aria-label","Sticker options");
 pop.innerHTML=`<div class="skpr"><span class="stk">${icon("s:"+k.id)}</span><div style="flex:1;min-width:0"><label for="skpn">Name</label><input type="text" id="skpn" maxlength="30" autocomplete="off" value="${esc(k.name)}"></div></div><small class="skpu">Used in ${u.j} notebook item${u.j===1?"":"s"} and ${u.h} habit${u.h===1?"":"s"}</small><label for="skpc" style="margin-top:10px">Category</label><select id="skpc"><option value="">Uploads (no category)</option>${cats.map(c=>`<option value="${esc(c)}" ${k.cat===c?"selected":""}>${esc(c)}</option>`).join("")}</select><div class="skpa"><button type="button" class="btn ghost sm skdel" data-skp="del">Delete</button><button type="button" class="btn ghost sm" data-skp="more">Details</button><button type="button" class="btn sm" data-skp="save">Save</button></div>`;
 host.appendChild(pop);skpo=pop;
 const r=pop.getBoundingClientRect(),W=r.width||250,H=r.height||210,x=Math.max(8,Math.min(e.clientX,innerWidth-W-8)),y=Math.max(8,Math.min(e.clientY,innerHeight-H-8));
 pop.style.left=(x/z)+"px";pop.style.top=(y/z)+"px";
 const inp=pop.querySelector("#skpn"),sel=pop.querySelector("#skpc");inp.focus({preventScroll:true});inp.select();
 const ok=()=>{const n=inp.value.trim().slice(0,30),c=sel.value;let ch=false;if(n&&n!==k.name){k.name=n;ch=true}if((k.cat||"")!==c){if(c)k.cat=c;else delete k.cat;ch=true}skpClose();if(ch){save();redrawStPickers()}};
 pop.addEventListener("click",ev=>{const b=ev.target.closest("[data-skp]");if(!b)return;const a=b.dataset.skp;if(a==="save")ok();else if(a==="del"){skpClose();delStk(k)}else{skpClose();openSk(k.id)}});
 pop.addEventListener("keydown",ev=>{if(ev.key==="Enter"&&ev.target===inp){ev.preventDefault();ok()}else if(ev.key==="Escape"){ev.preventDefault();ev.stopPropagation();skpClose()}})});
document.addEventListener("pointerdown",e=>{if(skpo&&!e.target.closest(".skpop"))skpClose()},true);
window.addEventListener("scroll",skpClose,true);window.addEventListener("resize",skpClose);

const FONTL=[
["System & clean",[["sans","System sans-serif"],["neo","Neo-grotesque (Helvetica / Arial)"],["geo","Geometric (Avenir / Futura)"],["humanist","Humanist (Trebuchet / Gill Sans)"],["rounded","Rounded"],["ui","Segoe UI / SF style"],["verdana","Verdana (wide, easy to read)"],["easy","Easy reading (Lexend / OpenDyslexic if installed)"]]],
["Serif & book",[["serif","Georgia (serif)"],["classic","Palatino (classic)"],["garamond","Garamond (old style)"],["bask","Baskerville"],["charter","Charter / Iowan (book)"],["cambria","Cambria"],["times","Times"],["didone","Didot / Bodoni (high contrast)"],["slab","Rockwell (slab serif)"]]],
["Mono & code",[["mono","JetBrains Mono"],["sysmono","System mono (SF Mono / Consolas)"],["type","Typewriter (Courier)"]]],
["Handwriting & script",[["hand","Handwritten"],["marker","Marker (Marker Felt / Noteworthy)"],["chalk","Chalk (Chalkduster)"],["script","Script (Snell / Segoe Script)"],["brush","Brush script"],["comic","Comic style"]]],
["Display & titles",[["impact","Impact / condensed bold"],["narrow","Narrow (Arial Narrow)"],["copper","Copperplate (small caps feel)"],["optima","Optima (flared sans)"]]]
];
const FONTS={mono:'"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace',sans:'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif',rounded:'ui-rounded,"SF Pro Rounded","Hiragino Maru Gothic ProN",Quicksand,Nunito,"Segoe UI",system-ui,sans-serif',humanist:'"Trebuchet MS","Gill Sans","Gill Sans MT",Calibri,"Segoe UI",sans-serif',serif:'Georgia,"Times New Roman",Times,serif',classic:'"Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif',type:'"Courier New",Courier,monospace',hand:'"Segoe Print","Bradley Hand","Chalkboard SE","Comic Sans MS",cursive',
neo:'"Helvetica Neue",Helvetica,Arial,"Liberation Sans",sans-serif',geo:'"Avenir Next",Avenir,"Century Gothic",Futura,"Trebuchet MS",sans-serif',ui:'"Segoe UI","SF Pro Text",-apple-system,BlinkMacSystemFont,Roboto,sans-serif',verdana:'Verdana,Geneva,Tahoma,sans-serif',easy:'"Atkinson Hyperlegible",Lexend,OpenDyslexic,"Open Dyslexic",Verdana,Tahoma,sans-serif',
garamond:'"EB Garamond",Garamond,"Hoefler Text","Times New Roman",serif',bask:'Baskerville,"Baskerville Old Face","Libre Baskerville",Georgia,serif',charter:'Charter,"Bitstream Charter","Iowan Old Style","Sitka Text",Cambria,Georgia,serif',cambria:'Cambria,"Hoefler Text",Georgia,serif',times:'"Times New Roman",Times,"Liberation Serif",serif',didone:'Didot,"Bodoni 72","Bodoni MT","Playfair Display",Georgia,serif',slab:'Rockwell,"Roboto Slab","Courier New",Georgia,serif',
sysmono:'ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace',marker:'"Marker Felt","Noteworthy","Segoe Print","Comic Sans MS",cursive',chalk:'Chalkduster,"Chalkboard SE","Segoe Print","Comic Sans MS",cursive',script:'"Snell Roundhand","Segoe Script","Apple Chancery","Lucida Handwriting",cursive',brush:'"Brush Script MT","Brush Script Std","Segoe Script",cursive',comic:'"Comic Sans MS","Comic Neue","Chalkboard SE",cursive',
impact:'Impact,Haettenschweiler,"Arial Narrow Bold","Franklin Gothic Bold",sans-serif',narrow:'"Arial Narrow","Roboto Condensed","Helvetica Neue Condensed",Arial,sans-serif',copper:'Copperplate,"Copperplate Gothic Light",Optima,sans-serif',optima:'Optima,Candara,"Segoe UI",sans-serif'};
/* installed fonts the user types in by name (kept in UI.cf) */
const fcName=n=>String(n||"").replace(/["\\;{}<>]/g,"").replace(/\s+/g," ").trim().slice(0,40);
const fcId=n=>"u:"+fcName(n).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function fcSync(list){Object.keys(FONTS).forEach(k=>{if(k.indexOf("u:")===0)delete FONTS[k]});(list||[]).forEach(n=>{n=fcName(n);if(n)FONTS[fcId(n)]='"'+n+'",system-ui,sans-serif'})}
const FPRESET=[
 {id:"default",n:"Default",d:"mellodii as designed",v:{fh:"",fs:"",fb:"",fp:"",fe:"",tsz:100,hsz:100,lh:155,ls:0,fw:400,hw:700}},
 {id:"editorial",n:"Editorial",d:"Serif headings, clean text",v:{fh:"didone",fs:"classic",fb:"neo",fp:"classic",fe:"charter",tsz:100,hsz:110,lh:165,ls:0,fw:400,hw:700}},
 {id:"notebook",n:"Notebook",d:"Handwritten and warm",v:{fh:"script",fs:"marker",fb:"rounded",fp:"marker",fe:"hand",tsz:105,hsz:105,lh:170,ls:10,fw:400,hw:700}},
 {id:"clean",n:"Clean sans",d:"Neutral and modern",v:{fh:"sans",fs:"sans",fb:"sans",fp:"sans",fe:"",tsz:100,hsz:100,lh:155,ls:0,fw:400,hw:600}},
 {id:"mono",n:"Terminal",d:"Monospace everywhere",v:{fh:"mono",fs:"mono",fb:"mono",fp:"mono",fe:"sysmono",tsz:95,hsz:95,lh:160,ls:0,fw:400,hw:700}},
 {id:"easy",n:"Easy reading",d:"Larger, airy, high legibility",v:{fh:"easy",fs:"easy",fb:"easy",fp:"easy",fe:"easy",tsz:115,hsz:105,lh:185,ls:20,fw:500,hw:700}}
];
const TW=(a,b,c,d,e)=>[a,b,c,d,e];
/* Themes (phase 8.2): a short, curated list. Five light, five dark, one high-contrast.
   Each palette was checked for text contrast (ink on bg/panel, onacc on acc) and has its own habit colors (w0-w4).
   Older theme ids still load: THMAP below sends them to the closest theme here. */
const THEMES=[
 {id:"light",name:"Light",sw:["#f3f4f9","#ffffff","#4350c9"]},
 {id:"paper",name:"Linen",v:{bg:"#f6f2eb",panel:"#fffdf9",ink:"#29241e",mute:"#6b6256",line:"#e4dccf",acc:"#b0502a",accsoft:"#f6e2d6",cell:"#ede6db",onacc:"#ffffff",w:TW("#2c8c80","#c98426","#c64b6a","#7b5ac2","#3d70c2")}},
 {id:"matcha",name:"Sage",v:{bg:"#eef2ed",panel:"#fbfdfa",ink:"#1e2a22",mute:"#59695e",line:"#d5ded4",acc:"#3b7651",accsoft:"#dbeae0",cell:"#e2e9e1",onacc:"#ffffff",w:TW("#2c8c80","#c38428","#c4526c","#775bbd","#3d70c2")}},
 {id:"rose",name:"Rose",v:{bg:"#faf1f2",panel:"#fffbfb",ink:"#33212a",mute:"#785c67",line:"#efdade",acc:"#b23d66",accsoft:"#f8e0e8",cell:"#f2e4e7",onacc:"#ffffff",w:TW("#2a9285","#cc8628","#c13a65","#875dcc","#4872cc")}},
 {id:"ocean",name:"Ocean",v:{bg:"#ecf3f6",panel:"#fcfeff",ink:"#12303b",mute:"#4d6974",line:"#d3e2e8",acc:"#0e6f8a",accsoft:"#d4eaf2",cell:"#dfeaee",onacc:"#ffffff",w:TW("#21918a","#cb8628","#cc4b70","#7c5dcc","#3b72cc")}},
 {id:"dark",name:"Dark",sw:["#12141c","#1a1d28","#8b93ff"]},
 {id:"midnight",name:"Midnight",dk:1,v:{bg:"#0d1324",panel:"#141c33",ink:"#e6ebfa",mute:"#97a3c6",line:"#26304f",acc:"#6aa8ff",accsoft:"#19305a",cell:"#1b2440",onacc:"#0b1020",w:TW("#4fd1bf","#f2c06b","#f78fae","#b69cff","#7fb6ff")}},
 {id:"forest",name:"Forest",dk:1,v:{bg:"#111915",panel:"#18231d",ink:"#e5efe8",mute:"#9cb2a4",line:"#2a3a31",acc:"#6ccf95",accsoft:"#1e3a2b",cell:"#1f2c25",onacc:"#0f1a14",w:TW("#5fd0c2","#f0c36a","#f08fa6","#b8a0f0","#8fb8f4")}},
 {id:"mocha",name:"Mocha",dk:1,v:{bg:"#1a1512",panel:"#241d19",ink:"#f1e7dc",mute:"#b5a392",line:"#3c322a",acc:"#e3a65f",accsoft:"#463422",cell:"#2e2620",onacc:"#1a1512",w:TW("#6fd0bf","#f0b866","#f08f9f","#c3a0e8","#8fb4e8")}},
 {id:"black",name:"Black (OLED)",dk:1,v:{bg:"#000000",panel:"#0e0e10",ink:"#f5f5f7",mute:"#a6a6ad",line:"#26262b",acc:"#9aa3ff",accsoft:"#1d2040",cell:"#18181c",onacc:"#000000",w:TW("#5fd0c2","#f4b860","#f58aa8","#b79af0","#8fb0ff")}},
 {id:"contrast",name:"High contrast",v:{bg:"#ffffff",panel:"#ffffff",ink:"#000000",mute:"#3a3a3a",line:"#555555",acc:"#000000",accsoft:"#e6e6e6",cell:"#ececec",onacc:"#ffffff",w:TW("#006d5f","#a35a00","#b3123f","#5b2fb0","#1747b5")}}
];
/* retired theme ids (older versions, theme packs) -> closest current theme */
const THMAP={grape:"dark",sand:"paper",blush:"rose",lavender:"light",peach:"paper",sky:"ocean",seafoam:"matcha",nord:"midnight",dracula:"dark",tokyonight:"midnight",gruvbox:"mocha",solardark:"midnight",neon:"dark",ember:"mocha",slate:"forest",coral:"rose",lemon:"paper",solarlight:"paper",sepia:"paper",iris:"light",
 pk_violetlace:"dark",pk_jadelantern:"forest",pk_crimsonblade:"mocha",pk_frostsaber:"midnight",pk_golddice:"mocha",pk_cyanpixel:"midnight",pk_ivoryhalo:"paper",pk_azurefeather:"ocean",pk_orchidpuppet:"rose",pk_sakuradusk:"dark",pk_arcadenight:"midnight",pk_citrusgrove:"matcha",pk_nordicfrost:"ocean",pk_terracotta:"paper",pk_deepocean:"midnight",pk_autumnember:"mocha",pk_mintchip:"matcha",pk_lilacmist:"light",pk_graphitegold:"black",pk_berrycream:"rose",pk_mossstone:"forest"};
THEMES.forEach(t=>{if(t.v)t.sw=[t.v.bg,t.v.panel,t.v.acc]});
(()=>{const st=document.createElement("style");st.textContent=THEMES.filter(t=>t.v).map(t=>{const v=t.v;return `:root[data-theme=${t.id}]{--bg:${v.bg};--panel:${v.panel};--ink:${v.ink};--mute:${v.mute};--line:${v.line};--acc:${v.acc};--accsoft:${v.accsoft};--cell:${v.cell};--onacc:${v.onacc};${v.w.map((c,i)=>`--w${i}:${c}`).join(";")};color-scheme:${t.dk?"dark":"light"}}`}).join("\n");document.head.appendChild(st)})();
/* navbar / sidebar skins: a few solid bars that pair well with any theme ("Match theme" stays the default) */
const SKINS=[
 {id:"indigo",name:"Indigo",bg:"#3d47b8",ink:"#ffffff",mute:"#c9cdf5",line:"#5560cc",acc:"#ffd36e",soft:"#4f59c6",on:"#2a2f80"},
 {id:"ink",name:"Ink",bg:"#1b1e2b",ink:"#f1f2f7",mute:"#a3a8ba",line:"#30344a",acc:"#9aa3ff",soft:"#2b3050",on:"#11131c"},
 {id:"paper",name:"Linen",bg:"#efe7dc",ink:"#29241e",mute:"#6b6256",line:"#ddd2c2",acc:"#b0502a",soft:"#f3dccd",on:"#ffffff"},
 {id:"matcha",name:"Sage",bg:"#2f5c41",ink:"#f2f8f3",mute:"#c2d6c8",line:"#467458",acc:"#f2d48a",soft:"#3d6c50",on:"#1d3a29"},
 {id:"rose",name:"Rose",bg:"#8f3354",ink:"#fff5f8",mute:"#efc4d3",line:"#a84c6d",acc:"#ffd7a8",soft:"#a0405f",on:"#5a1d33"},
 {id:"ocean",name:"Ocean",bg:"#0e5a70",ink:"#f0fbff",mute:"#b8dbe6",line:"#2a7489",acc:"#ffd27a",soft:"#1b6a80",on:"#083845"},
 {id:"midnight",name:"Midnight",bg:"#0d1324",ink:"#e6ebfa",mute:"#97a3c6",line:"#26304f",acc:"#6aa8ff",soft:"#19305a",on:"#0b1020"},
 {id:"mocha",name:"Mocha",bg:"#241d19",ink:"#f1e7dc",mute:"#b5a392",line:"#3c322a",acc:"#e3a65f",soft:"#463422",on:"#1a1512"}
];
