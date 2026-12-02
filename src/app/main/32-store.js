/* ===== Storage move: IndexedDB first (phase 8.4) =====
   1. Pictures (profile picture, cover, frame, journal/doc covers, sticker images, backgrounds) move out of
      the saved JSON into IndexedDB, like GIFs already did. The JSON keeps a short "gif:<id>" reference
      (same mechanism and prefix, so backups, sync and clean-up already understand it).
   2. The whole saved state is written to IndexedDB on every save, with a version number. localStorage
      keeps a fast copy for instant start-up while it fits; once it doesn't, the copy is dropped and the
      app starts from IndexedDB instead (the page stays hidden until it's loaded). No more 5 MB ceiling.
   Old data needs nothing: the first launch copies it across. */
var ST={db:null,ready:false,ver:0,idbOnly:false,t:0,busy:false,again:false};
try{ST.idbOnly=localStorage.getItem("mellodii-idb-only")==="1";ST.ver=+localStorage.getItem("mellodii-ver")||0}catch(e){}
/* --- 1. pictures into IndexedDB --- */
var AST_MIN=4096,AST_SKIP={icon:1,ic:1,tsnd:1};
function astBlob(d){var i=d.indexOf(","),m=(d.slice(5,i).split(";")[0])||"application/octet-stream",b=atob(d.slice(i+1)),u=new Uint8Array(b.length);for(var j=0;j<b.length;j++)u[j]=b.charCodeAt(j);return new Blob([u],{type:m})}
var _gifAdopt0=gifAdopt;
gifAdopt=async function(o){var r=await _gifAdopt0(o);if(!GDB)return r;var jobs=[];
 (function w(n){if(n&&typeof n==="object")for(var k in n){if(AST_SKIP[k])continue;var v=n[k];if(typeof v==="string"){if(v.length>=AST_MIN&&/^data:image\/(png|jpe?g|webp);base64,/i.test(v))jobs.push([n,k,v])}else w(v)}})(o);
 var seen=new Map();for(var q of jobs){var u=seen.get(q[2]);if(!u){try{u=await gifPut(astBlob(q[2]))}catch(e){continue}seen.set(q[2],u)}q[0][q[1]]=u;r.n++}
 return r};
/* new pictures saved later are adopted on the next save */
var astT=0;function astSoon(){clearTimeout(astT);astT=setTimeout(async function(){if(!GDB)return;try{var a=await gifAdopt(S);if(a.n){stWrite();render()}}catch(e){}},400)}
/* --- 2. the state itself --- */
function stOpen(){return new Promise(function(res){MD.whenReady(function(){try{if(!window.indexedDB)return res(null);var db=new MD.Dexie("mellodii-store");db.version(1).stores({kv:"k"});db.open().then(function(){res(db)},function(){res(null)})}catch(e){res(null)}})})}
function stWrite(){if(!ST.db||!ST.ready)return;clearTimeout(ST.t);ST.t=setTimeout(stFlush,250)}
async function stFlush(){if(ST.busy){ST.again=true;return}ST.busy=true;try{var v=++ST.ver,txt=sJson();await ST.db.kv.put({k:"state",v:txt,ver:v,at:Date.now()});
  try{if(!ST.idbOnly)localStorage.setItem("mellodii-ver",String(v));else if(txt.length<2e6){window.__lsSet("streaks-v1",txt);window.__lsSet("mellodii-ver",String(v));localStorage.removeItem("mellodii-idb-only");ST.idbOnly=false}}catch(e){}}catch(e){}ST.busy=false;if(ST.again){ST.again=false;stFlush()}}
/* localStorage writes of the state: if it no longer fits, drop the copy and carry on from IndexedDB instead of failing */
(function(){var P=Storage.prototype,set=P.setItem;window.__lsSet=function(k,v){return set.call(localStorage,k,v)};P.setItem=function(k,val){if(this===window.localStorage&&k==="streaks-v1"){
  if(ST.idbOnly){stWrite();return}
  try{set.call(this,k,val)}catch(e){if(ST.db){try{this.removeItem("streaks-v1")}catch(x){}ST.idbOnly=true;try{set.call(this,"mellodii-idb-only","1")}catch(x){}var n=document.getElementById("saveNote");if(n)n.textContent="";stWrite();return}throw e}
  stWrite();astSoon();return}
 return set.apply(this,arguments)}})();
/* before IndexedDB has loaded, an IndexedDB-only install must not save its empty start-up state */
var _saveST=save;save=function(){if(ST.idbOnly&&!ST.ready)return;return _saveST.apply(this,arguments)};
async function stBoot(){var db=await stOpen();ST.db=db;if(!db){ST.ready=true;stReveal();return}
 try{var rec=await db.kv.get("state"),lsHas=false;try{lsHas=!!localStorage.getItem("streaks-v1")}catch(e){}
  if(rec&&rec.v&&(ST.idbOnly||!lsHas||rec.ver>ST.ver)){var o=JSON.parse(rec.v);S=o;try{migrate()}catch(e){}ST.ver=rec.ver;ST.ready=true;
   try{var a=await gifAdopt(S)}catch(e){}render()}
  else{ST.ready=true;if(rec)ST.ver=Math.max(ST.ver,rec.ver||0);await stFlush()}
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
 }catch(e){ST.ready=true}
 stReveal();astSoon()}
function stReveal(){window.__stWait=false;if(window.__stReveal)window.__stReveal()}
stBoot();
