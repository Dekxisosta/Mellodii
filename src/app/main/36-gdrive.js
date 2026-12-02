/* ===== Back up to Google Drive (phase 8.8) =====
   Each person signs in with their own Google account. Backups are the same .zip as "Export backup",
   saved in the hidden app folder of their own Drive (scope drive.appdata: mellodii can see only the
   files it made there, nothing else in the Drive). The browser talks straight to Google; there is no
   mellodii server. The OAuth client ID comes from the build (VITE_GDRIVE_CLIENT_ID); the card stays
   hidden when it isn't set. */
var GD={tok:"",exp:0,cl:null,lib:null,busy:false,list:null,err:"",hasUndo:false,timer:0};
var GD_SCOPE="https://www.googleapis.com/auth/drive.appdata",GD_API="https://www.googleapis.com/drive/v3",GD_UP="https://www.googleapis.com/upload/drive/v3";
var GCX="";/* extra text the picture clean-up treats as "in use": the copies kept for undo */
function gdCid(){var o="";try{o=localStorage.getItem("mellodii-gclient")||""}catch(e){}return o||(window.MD&&MD.gClient)||""}
function gdCfg(){var c={};try{c=JSON.parse(localStorage.getItem("mellodii-gdrive")||"{}")||{}}catch(e){}if(typeof c!=="object")c={};if(c.auto===undefined)c.auto=true;if(!(c.keep>=1))c.keep=10;return c}
function gdSave(c){try{localStorage.setItem("mellodii-gdrive",JSON.stringify(c))}catch(e){}}
function gdDev(){var u=navigator.userAgent||"";return/iPad/.test(u)?"iPad":/iPhone/.test(u)?"iPhone":/Android/.test(u)?(/Mobile/.test(u)?"Android phone":"Android tablet"):/CrOS/.test(u)?"Chromebook":/Macintosh/.test(u)?(navigator.maxTouchPoints>1?"iPad":"Mac"):/Windows/.test(u)?"Windows PC":/Linux/.test(u)?"Linux computer":"Browser"}
function gdAgo(iso){if(!iso)return"never";var s=(Date.now()-new Date(iso).getTime())/1000;if(s<60)return"just now";if(s<3600)return Math.round(s/60)+" min ago";if(s<86400){var h=Math.round(s/3600);return h+" hour"+(h===1?"":"s")+" ago"}var d=Math.round(s/86400);return d===1?"yesterday":d+" days ago"}
function gdWhen(iso){try{return new Date(iso).toLocaleString([], {weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"2-digit"})}catch(e){return iso}}
function gdSize(n){n=+n||0;return n<1048576?Math.max(1,Math.round(n/1024))+" KB":(n/1048576).toFixed(1)+" MB"}
/* --- Google sign-in (Google Identity Services, token model) --- */
function gdLib(){if(window.google&&google.accounts&&google.accounts.oauth2)return Promise.resolve();if(GD.lib)return GD.lib;
 GD.lib=new Promise(function(ok,no){var s=document.createElement("script");s.src="https://accounts.google.com/gsi/client";s.async=true;s.onload=function(){window.google&&google.accounts?ok():no(new Error("Google sign-in didn’t load"))};s.onerror=function(){GD.lib=null;no(new Error("Couldn’t reach Google. Check your internet connection."))};document.head.appendChild(s)});return GD.lib}
function gdTokOk(){return GD.tok&&Date.now()<GD.exp-60000}
/* interactive: may open Google's sign-in popup, so only call it straight from a tap */
function gdToken(interactive){if(gdTokOk())return Promise.resolve(GD.tok);if(!interactive)return Promise.reject(Object.assign(new Error("Sign in to Google again to continue."),{code:"auth"}));
 return gdLib().then(function(){return new Promise(function(ok,no){var c=gdCfg();
  GD.cl=google.accounts.oauth2.initTokenClient({client_id:gdCid(),scope:GD_SCOPE,login_hint:c.email||undefined,
   callback:function(r){if(r&&r.access_token){GD.tok=r.access_token;GD.exp=Date.now()+(+r.expires_in||3600)*1000;if(google.accounts.oauth2.hasGrantedAllScopes&&!google.accounts.oauth2.hasGrantedAllScopes(r,GD_SCOPE)){GD.tok="";no(new Error("mellodii needs permission for its own Drive folder to save backups. Try again and leave that box ticked."));return}ok(GD.tok)}else no(new Error((r&&(r.error_description||r.error))||"Google sign-in didn’t finish."))},
   error_callback:function(e){no(new Error(e&&e.type==="popup_closed"?"The Google sign-in window was closed.":e&&e.type==="popup_failed_to_open"?"The Google sign-in window was blocked. Allow pop-ups for this site and try again.":"Google sign-in didn’t finish."))}});
  GD.cl.requestAccessToken({prompt:c.on?"":"consent"})})})}
/* --- Drive API --- */
async function gdFetch(url,o){o=o||{};var t=await gdToken(!!o.interactive);var h=Object.assign({Authorization:"Bearer "+t},o.headers||{});var r;
 try{r=await fetch(url,{method:o.method||"GET",headers:h,body:o.body})}catch(e){throw new Error("Couldn’t reach Google Drive. Check your internet connection.")}
 if(r.status===401){GD.tok="";GD.exp=0;throw Object.assign(new Error("Your Google sign-in expired. Tap the button again to continue."),{code:"auth"})}
 if(!r.ok){var j=null;try{j=await r.json()}catch(e){}var rs=j&&j.error&&(j.error.errors||[])[0]&&j.error.errors[0].reason||"";
  throw new Error(rs==="storageQuotaExceeded"?"Your Google Drive is full, so the backup couldn’t be saved. Free up space in Drive, then try again.":rs==="accessNotConfigured"?"Google Drive isn’t turned on for this copy of mellodii yet.":"Google Drive said no ("+r.status+(j&&j.error&&j.error.message?": "+j.error.message:"")+").")}
 return r}
async function gdListFiles(interactive){var q=encodeURIComponent("name contains 'mellodii-backup' and trashed = false");
 var r=await gdFetch(GD_API+"/files?spaces=appDataFolder&pageSize=100&orderBy=createdTime%20desc&q="+q+"&fields=files(id,name,size,createdTime,appProperties)",{interactive:interactive});
 var j=await r.json();return(j.files||[]).sort(function(a,b){return a.createdTime<b.createdTime?1:-1})}
async function gdUpload(blob,props,interactive){var b="mlb"+Math.random().toString(36).slice(2),meta={name:"mellodii-backup-"+TODAY+"-"+new Date().toTimeString().slice(0,5).replace(":","")+".zip",parents:["appDataFolder"],mimeType:"application/zip",appProperties:props};
 var body=new Blob(["--"+b+"\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n"+JSON.stringify(meta)+"\r\n--"+b+"\r\nContent-Type: application/zip\r\n\r\n",blob,"\r\n--"+b+"--"]);
 var r=await gdFetch(GD_UP+"/files?uploadType=multipart&fields=id,name,size,createdTime,appProperties",{method:"POST",body:body,headers:{"Content-Type":"multipart/related; boundary="+b},interactive:interactive});return r.json()}
async function gdAbout(){try{var r=await gdFetch(GD_API+"/about?fields=user(emailAddress,displayName)");var j=await r.json();return j.user||{}}catch(e){return{}}}
/* --- actions --- */
function gdCounts(){var o={habits:String(S.habits.length),tasks:String((S.tasks||[]).length),journal:String(Object.keys(S.journal||{}).length),device:gdDev(),app:"mellodii"};return o}
async function gdBackup(interactive,quiet){if(GD.busy)return false;GD.busy=true;GD.err="";gdDraw("Backing up…");
 try{await gdToken(interactive);var z=await zipBuild();var f=await gdUpload(z.blob,gdCounts(),false);
  var c=gdCfg();c.on=true;c.last=f.createdTime||new Date().toISOString();c.dirty=false;gdSave(c);
  try{var L=await gdListFiles(false),old=L.slice(c.keep);for(var i=0;i<old.length;i++){try{await gdFetch(GD_API+"/files/"+old[i].id,{method:"DELETE"})}catch(e){}}GD.list=L.slice(0,c.keep)}catch(e){}
  GD.busy=false;gdDraw(quiet?"":"Backed up to Google Drive"+(z.lost?" ("+z.lost+" missing picture"+(z.lost===1?"":"s")+" skipped)":"")+".");return true}
 catch(e){GD.busy=false;GD.err=e.message;gdDraw();if(!quiet)uiAlert(e.message,"Backup didn’t finish");return false}}
async function gdConnect(){if(GD.busy)return;GD.busy=true;gdDraw("Waiting for Google…");
 try{await gdToken(true);var u=await gdAbout(),c=gdCfg();c.on=true;if(u.emailAddress)c.email=u.emailAddress;if(u.displayName)c.name=u.displayName;gdSave(c);GD.busy=false;
  try{GD.list=await gdListFiles(false)}catch(e){GD.list=[]}
  if(GD.list.length){gdDraw("Connected. "+GD.list.length+" backup"+(GD.list.length===1?" is":"s are")+" already in your Drive.");gdRestoreOpen()}else await gdBackup(false)}
 catch(e){GD.busy=false;GD.err="";gdDraw();uiAlert(e.message,"Couldn’t connect")}}
async function gdDisconnect(){if(!await uiConfirm("Disconnect Google Drive? Backups already in your Drive stay there, and you can connect again later to restore them. To delete them, use Google Drive’s settings → Manage apps → mellodii → Delete hidden app data.",{ok:"Disconnect"}))return;
 try{if(GD.tok&&window.google&&google.accounts)google.accounts.oauth2.revoke(GD.tok,function(){})}catch(e){}
 GD.tok="";GD.exp=0;GD.list=null;var c=gdCfg();delete c.on;delete c.email;delete c.name;delete c.last;gdSave(c);gdDraw("Disconnected.")}
/* --- restore --- */
function gdDlg(){var d=document.getElementById("gddlg");if(!d){d=document.createElement("dialog");d.id="gddlg";d.className="dlg prdlg gddlg";document.body.appendChild(d);d.addEventListener("click",gdClick)}return d}
function gdShow(h){var d=gdDlg();d.innerHTML=`<div class="prh"><h2>Restore from Google Drive</h2><button type="button" class="pshx" data-gd="close" aria-label="Close">×</button></div>`+h;if(!d.open)d.showModal()}
async function gdRestoreOpen(interactive){gdShow(`<p class="prs">Loading your backups…</p>`);
 try{GD.list=await gdListFiles(interactive)}catch(e){gdShow(`<p class="prs bad">${esc(e.message)}</p>${e.code==="auth"?`<div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-gd="relist">Sign in to Google</button></div>`:""}`);return}
 var L=GD.list;if(!L.length){gdShow(`<p class="prlead">There are no mellodii backups in this Google Drive yet.</p><div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-gd="close">OK</button></div>`);return}
 gdShow(`<p class="prlead">Pick a backup to put on this device. <b>It replaces everything here.</b> This device’s current data is kept so you can undo once.</p><ul class="gdl">${L.map(function(f){var a=f.appProperties||{};return`<li><div><b>${esc(gdWhen(f.createdTime))}</b><small>${esc(a.device||"")}${a.habits?" · "+esc(a.habits)+" habit"+(a.habits==="1"?"":"s"):""}${a.journal?" · "+esc(a.journal)+" journal entr"+(a.journal==="1"?"y":"ies"):""} · ${gdSize(f.size)}</small></div><button type="button" class="btn sm" data-gdr="${esc(f.id)}">Restore</button></li>`}).join("")}</ul>${GD.hasUndo?`<p class="prundo">Restored the wrong one? <button type="button" class="btn ghost sm" data-gd="undo">Undo the last restore</button></p>`:""}`)}
async function gdRestore(id){var f=(GD.list||[]).find(function(x){return x.id===id});if(!f)return;
 if(!await uiConfirm("Replace everything on this device with the backup from "+gdWhen(f.createdTime)+"? This device’s current data is kept so you can undo once.",{ok:"Replace my data"}))return;
 gdShow(`<p class="prs">Downloading…</p>`);
 try{var r=await gdFetch(GD_API+"/files/"+encodeURIComponent(id)+"?alt=media"),blob=await r.blob();var z=await zipRead(blob);
  var old=sJson(),oui=null,oth=null;try{oui=localStorage.getItem("streaks-ui");oth=localStorage.getItem("streaks-theme")}catch(e){}
  if(ST&&ST.db)await ST.db.kv.put({k:"pre-drive",v:old,ui:oui,theme:oth,at:Date.now()});GCX+=old;
  applyBackup(z.d);var c=gdCfg();c.dirty=false;gdSave(c);gdDlg().close();
  impDone([[impSummary(),"Restored from Google Drive"],[z.miss?z.miss+" picture"+(z.miss===1?" was":"s were")+" missing from that backup, so "+(z.miss===1?"it is":"they are")+" blank.":"","Restored with gaps"]])}
 catch(e){gdShow(`<p class="prs bad">${esc(e&&e.name==="QuotaExceededError"?"This browser is out of storage space, so the backup couldn’t be restored. Nothing on this device was changed.":(e.message||"That backup couldn’t be read.")+" Nothing on this device was changed.")}</p><div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-gd="list">Back to the list</button></div>`)}}
async function gdUndo(){if(!ST||!ST.db)return;var r=await ST.db.kv.get("pre-drive");if(!r)return;if(!await uiConfirm("Put back the data this device had before the last restore from Google Drive?",{ok:"Undo restore"}))return;
 ST.ver++;await ST.db.kv.put({k:"state",v:r.v,ver:ST.ver,at:Date.now()});try{localStorage.setItem("streaks-v1",r.v);if(r.ui)localStorage.setItem("streaks-ui",r.ui);if(r.theme)localStorage.setItem("streaks-theme",r.theme);localStorage.removeItem("mellodii-boot")}catch(e){}
 await ST.db.kv.delete("pre-drive");location.reload()}
function gdClick(e){if(e.target.id==="gddlg"){e.target.close();return}var b=e.target.closest("[data-gd],[data-gdr]");if(!b)return;
 if(b.dataset.gdr)return gdRestore(b.dataset.gdr);var a=b.dataset.gd;
 if(a==="close")gdDlg().close();else if(a==="list")gdRestoreOpen(false);else if(a==="relist")gdRestoreOpen(true);else if(a==="undo")gdUndo()}
/* --- Settings › Data card --- */
var GD_INFO=`<details class="prinfo"><summary>What this does with your data</summary><ul>
 <li><b>Your own Google account.</b> Backups go to your Google Drive, not to mellodii. There is no mellodii server: this browser talks straight to Google.</li>
 <li><b>A hidden mellodii folder.</b> mellodii asks only for its own app folder in your Drive. It can’t see, open or change any of your other Drive files, and the folder doesn’t show in your Drive’s file list.</li>
 <li><b>The same file as Export backup.</b> Each backup is one .zip with all your data, pictures, stickers, sounds and themes. Google stores it like any other Drive file and it counts toward your Drive storage. The newest 10 are kept.</li>
 <li><b>Automatic backups</b> happen at most twice a day, only while mellodii is open and you’re signed in. Google’s sign-in lasts about an hour, so after that tap <b>Back up now</b>.</li>
 <li><b>Not live sync.</b> To move your data to another device, restore a backup there (it replaces that device’s data, with one undo).</li>
 <li><b>Leaving.</b> Disconnect any time. To delete the backups too: Google Drive → Settings → Manage apps → mellodii → Delete hidden app data.</li></ul></details>`;
function gdCard(){var g=document.querySelector("#sec-data .sgrid");if(!g)return null;var c=document.getElementById("ugd");if(c)return c;if(!gdCid())return null;
 c=document.createElement("div");c.className="sc wide gdcard";c.id="ugd";var pr=document.getElementById("upair"),pc=pr&&pr.closest(".sc");if(pc&&pc.nextSibling)g.insertBefore(c,pc.nextSibling);else g.appendChild(c);
 c.addEventListener("click",function(e){var b=e.target.closest("[data-gdc]");if(!b)return;var a=b.dataset.gdc;
  if(a==="connect")gdConnect();else if(a==="now")gdBackup(true);else if(a==="restore"){var u=document.getElementById("udlg");if(u&&u.open)u.close();gdRestoreOpen(true)}else if(a==="off")gdDisconnect()});
 c.addEventListener("change",function(e){if(e.target.id==="gdauto"){var k=gdCfg();k.auto=e.target.checked;gdSave(k)}});return c}
function gdDraw(msg){var c=gdCard();if(!c)return;var k=gdCfg(),on=!!k.on;
 var head=`<h4 class="gdh"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 3h8l6 10-4 7H6l-4-7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 3l6 10H2M16 3L10 13M14 13h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>Back up to Google Drive</h4>`;
 if(!on){c.innerHTML=head+`<p class="sd">Save backups to <b>your own Google Drive</b>, then restore them on this or any other device. You sign in with your Google account; there’s still no mellodii account and no mellodii server.</p>${GD_INFO}<div class="row wrap" style="gap:8px"><button type="button" class="btn sm" data-gdc="connect"${GD.busy?" disabled":""}>Connect Google Drive</button></div>${msg?`<p class="gdmsg">${esc(msg)}</p>`:""}`;return}
 var stale=k.last&&Date.now()-new Date(k.last).getTime()>36*3600000;
 c.innerHTML=head+`<p class="sd">Connected${k.email?` as <b>${esc(k.email)}</b>`:""}. Last backup from this device: <b class="${stale?"gdold":""}">${esc(gdAgo(k.last))}</b>.${GD.err?` <span class="gderr">${esc(GD.err)}</span>`:""}</p>
 <div class="row wrap" style="gap:8px"><button type="button" class="btn sm" data-gdc="now"${GD.busy?" disabled":""}>${GD.busy?"Working…":"Back up now"}</button><button type="button" class="btn ghost sm" data-gdc="restore"${GD.busy?" disabled":""}>Restore…</button><button type="button" class="btn ghost sm" data-gdc="off"${GD.busy?" disabled":""}>Disconnect</button></div>
 <label class="gdtg"><input type="checkbox" id="gdauto"${k.auto?" checked":""}> Back up automatically while mellodii is open (at most twice a day)</label>${GD_INFO}${msg?`<p class="gdmsg">${esc(msg)}</p>`:""}`}
/* --- automatic backups: only with a live sign-in, never a surprise pop-up --- */
var _saveGD=save;save=function(){var r=_saveGD.apply(this,arguments);try{var k=gdCfg();if(k.on&&!k.dirty){k.dirty=true;gdSave(k)}}catch(e){}return r};
function gdTick(){var k=gdCfg();if(!k.on||!k.auto||!k.dirty||GD.busy||!gdTokOk())return;if(k.last&&Date.now()-new Date(k.last).getTime()<12*3600000)return;gdBackup(false,true)}
setInterval(gdTick,10*60000);document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")gdTick()});
/* the picture clean-up must not delete pictures that only an undo copy still uses */
async function gdSnaps(){if(!(window.ST&&ST.db))return;try{var a=await ST.db.kv.get("pre-drive"),b=await ST.db.kv.get("pre-pair");GD.hasUndo=!!a;GCX=(a?a.v:"")+(b?b.v:"")}catch(e){}}
var _gifGCgd=gifGC;gifGC=async function(manual){var n=0;while(typeof ST!=="undefined"&&!ST.ready&&n<200){await new Promise(function(r){setTimeout(r,50)});n++}await gdSnaps();return _gifGCgd(manual)};
function gdIntro(){if(!gdCid())return;var p=document.querySelector("#sec-data .shd p");if(p)p.textContent="Everything is stored in this browser. No mellodii account. Nothing leaves this device unless you pair a device, make a backup, or back up to your own Google Drive. Clearing site data erases it, so keep a backup."}
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("#set"))setTimeout(function(){gdSnaps().then(function(){gdDraw()})},0)});
(function wait(){if(window.ST&&ST.ready&&window.MD&&MD.ready){gdIntro();gdSnaps().then(function(){gdDraw()})}else setTimeout(wait,100)})();
