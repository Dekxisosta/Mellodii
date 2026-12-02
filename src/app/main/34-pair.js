/* ===== Pair a device with a QR code: no account, device to device (phase 8.6) =====
   One device shows a QR code (or a short code), the other scans it. They connect directly over WebRTC
   and the sender copies its data (everything: habits, logs, tasks, journal, notes, pictures, GIFs,
   stickers, sounds, Buddy, settings and themes) to the receiver, which keeps a copy of its old data for undo.
   - Matchmaking uses PeerJS's free public server (0.peerjs.com). It only sees a random one-time pairing
     ID and the devices' network addresses, never the data. Nothing is uploaded or stored by anyone.
   - The receiver sees a summary and must accept before any data is sent.
   - There's no relay fallback: if a strict network blocks a direct connection, it just fails.
   The libraries (PeerJS, QR maker, QR reader) are only downloaded when this window is opened. */
var PR={peer:null,conn:null,code:"",mode:"",timer:0,until:0,scan:null,stream:null,meta:null,got:0,total:0,assets:[],busy:false};
var PR_ABC="23456789abcdefghjkmnpqrstuvwxyz";
function prCode(){var a=new Uint8Array(8);crypto.getRandomValues(a);return Array.from(a,function(x){return PR_ABC[x%PR_ABC.length]}).join("")}
function prFmt(c){return c.slice(0,4)+"-"+c.slice(4)}
function prOpts(){var o={debug:0};try{var x=JSON.parse(localStorage.getItem("mellodii-peer")||"null");if(x&&typeof x==="object")Object.assign(o,x)}catch(e){}return o}
function prDev(){var u=navigator.userAgent,os=/iPhone|iPad/.test(u)?"iPhone/iPad":/Android/.test(u)?"Android":/Mac/.test(u)?"Mac":/Windows/.test(u)?"Windows":/Linux/.test(u)?"Linux":"device";
 var br=/Edg\//.test(u)?"Edge":/Chrome\//.test(u)?"Chrome":/Firefox\//.test(u)?"Firefox":/Safari\//.test(u)?"Safari":"browser";return br+" on "+os}
function prMB(n){return n<1048576?Math.max(1,Math.round(n/1024))+" KB":(n/1048576).toFixed(1)+" MB"}
var PR_INFO=`<details class="prinfo" open><summary>How pairing works (please read)</summary><ul>
 <li><b>No account.</b> Your data goes straight from one device to the other over an encrypted WebRTC connection. It isn’t uploaded to or stored on any server.</li>
 <li><b>A matchmaking server is used to connect.</b> To find each other, both devices briefly contact PeerJS’s free public server (<code>0.peerjs.com</code>, run by a third party, not by mellodii). It sees a random one-time pairing ID and your devices’ network (IP) addresses. It never sees your habits, journal or anything else.</li>
 <li><b>The QR code only holds that pairing ID.</b> It stops working when you close this window or after 10 minutes.</li>
 <li><b>The other device asks first.</b> Nothing is sent until the receiving device has seen what’s coming and pressed Replace.</li>
 <li><b>It’s a one-time copy, not live sync.</b> It replaces everything on the receiving device. Its old data is kept so you can undo once.</li>
 <li><b>Both devices must be online with mellodii open.</b> Some strict networks (school or office Wi-Fi) block direct connections and there’s no relay fallback. If it doesn’t connect, try the same home Wi-Fi or mobile data.</li></ul></details>`;
function prDlg(){var d=document.getElementById("pairdlg");if(!d){d=document.createElement("dialog");d.id="pairdlg";d.className="dlg prdlg";document.body.appendChild(d);
  d.addEventListener("click",prClick);d.addEventListener("close",prStop);d.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="prin"){e.preventDefault();prJoin(e.target.value)}})}
 return d}
function prShow(h){var d=prDlg();d.innerHTML=`<div class="prh"><h2>Pair a device</h2><button type="button" class="pshx" data-pr="close" aria-label="Close">×</button></div>`+h;if(!d.open)d.showModal()}
function prStart(code){PR.mode="";prShow(`<p class="prlead">Copy everything from one device to another by scanning a QR code. No account needed.</p>${PR_INFO}
 <div class="prch"><button type="button" class="prc snd" data-pr="send"><span class="pri">${sv("up",26,2.6)}</span><b>Send from this device</b><small>Show a QR code here, scan it on the other device.</small></button><button type="button" class="prc rcv" data-pr="recv"><span class="pri">${sv("down",26,2.6)}</span><b>Receive on this device</b><small>Scan the QR code shown on your other device.</small></button></div>
 ${code?`<p class="mini" style="padding:10px 0 0">You opened a pairing link (code <b>${esc(prFmt(code))}</b>). Choose <b>Receive</b> to connect.</p>`:""}${prUndoH()}`);if(code)PR.pending=code}
function prUndoH(){return PR.hasUndo?`<p class="prundo">Received data by mistake? <button type="button" class="btn ghost sm" data-pr="undo">Undo the last pairing</button></p>`:""}
function prStatus(t,cls){var s=document.querySelector("#pairdlg .prs");if(s){s.textContent=t;s.className="prs"+(cls?" "+cls:"")}}
function prBar(n,t){var b=document.querySelector("#pairdlg .prbar i");if(b)b.style.width=Math.round(n/Math.max(1,t)*100)+"%";var l=document.querySelector("#pairdlg .prbl");if(l)l.textContent=n+" of "+t}
async function prLibs(){prStatus("Loading pairing tools…");return await MD.pairLibs()}
function prStop(){clearInterval(PR.timer);if(PR.scan)cancelAnimationFrame(PR.scan);PR.scan=null;if(PR.stream){PR.stream.getTracks().forEach(function(t){t.stop()});PR.stream=null}
 try{if(PR.conn)PR.conn.close()}catch(e){}try{if(PR.peer)PR.peer.destroy()}catch(e){}PR.conn=null;PR.peer=null;PR.busy=false;
 if(/[#&]pair=/.test(location.hash))history.replaceState(null,"",location.pathname+location.search)}
function prErr(e){var m=String(e&&e.type||e&&e.message||e);
 return/peer-unavailable/.test(m)?"That code isn’t active. Check the code, and keep the sending device’s window open.":/network|server-error|socket-error|socket-closed|disconnected/.test(m)?"Couldn’t reach the matchmaking server. Check that this device is online.":/browser-incompatible/.test(m)?"This browser can’t make direct connections (WebRTC).":/webrtc|negotiation/.test(m)?"The devices couldn’t connect directly. Some networks block this. Try the same home Wi-Fi or mobile data.":"Something went wrong: "+m}
/* ---------- sender ---------- */
async function prSend(){prStop();PR.mode="send";PR.code=prCode();
 prShow(`<div class="prqr"><div class="prqrb"><canvas id="prqc" width="232" height="232" aria-label="Pairing QR code"></canvas></div><div class="prqt"><small>Or type this code</small><b class="prcode">${prFmt(PR.code)}</b><small class="prexp">Expires in 10:00</small></div></div>
 <p class="prs">Starting…</p><p class="mini" style="padding:4px 0 0">On your other device: open mellodii → Settings → Data → <b>Pair a device</b> → <b>Receive</b>, then scan. Or scan with the phone’s camera app to open a pairing link.</p>${PR_INFO.replace(" open>",">")}`);
 try{var L=await prLibs(),url=location.origin+location.pathname+"#pair="+PR.code;await L.QRCode.toCanvas(document.getElementById("prqc"),url,{width:232,margin:1,errorCorrectionLevel:"M",color:{dark:"#1d1626",light:"#ffffff"}});
  var p=new L.Peer("mellodii-"+PR.code,prOpts());PR.peer=p;
  p.on("open",function(){prStatus("Waiting for your other device…")});
  p.on("error",function(e){prStatus(prErr(e),"bad")});
  p.on("connection",function(c){if(PR.conn){try{c.close()}catch(e){}return}PR.conn=c;c.on("open",function(){prStatus("Connected. Waiting for the other device to accept…","ok");prSendMeta(c)});c.on("data",function(m){prSendOn(c,m)});c.on("close",function(){if(PR.mode==="send"&&!PR.done)prStatus("The other device disconnected.","bad")})});
  PR.until=Date.now()+600000;PR.timer=setInterval(function(){var s=Math.max(0,Math.round((PR.until-Date.now())/1000)),e=document.querySelector("#pairdlg .prexp");if(e)e.textContent=s?"Expires in "+Math.floor(s/60)+":"+String(s%60).padStart(2,"0"):"Expired";if(!s&&!PR.conn){prStop();prStatus("This code expired. Start again for a new one.","bad")}},1000)}catch(e){prStatus(prErr(e),"bad")}}
async function prPack(){var txt=sJson(),ids=[...new Set([...txt.matchAll(/"gif:([^"]+)"/g)].map(function(m){return m[1]}))],recs=[];
 if(GDB)for(var id of ids){try{var r=await GDB.gifs.get(id);if(r)recs.push(r)}catch(e){}}
 var bytes=txt.length+recs.reduce(function(a,r){return a+(r.blob.size||0)},0),j=Object.values(S.journal||{}).length;
 return{txt:txt,recs:recs,meta:{t:"meta",app:"mellodii",v:1,from:prDev(),name:(S.profile&&S.profile.name)||"",counts:{habits:(S.habits||[]).length,tasks:(S.tasks||[]).length,journal:j,notes:(S.notes||[]).length,goals:(S.goals||[]).length,pictures:recs.length},bytes:bytes}}}
async function prSendMeta(c){try{PR.pack=await prPack();c.send(PR.pack.meta)}catch(e){prStatus("Couldn’t prepare your data: "+e.message,"bad")}}
async function prSendOn(c,m){if(!m||typeof m!=="object")return;
 if(m.t==="no"){prStatus("The other device declined. Nothing was sent.","bad");return}
 if(m.t==="go"){var P=PR.pack,n=P.recs.length;prShow(`<p class="prs ok">Sending to the other device…</p><div class="prbar"><i></i></div><p class="prbl mini">0 of ${n+1}</p>`);
  try{for(var i=0;i<n;i++){var r=P.recs[i];c.send({t:"asset",id:r.id,type:r.blob.type||"application/octet-stream",data:await r.blob.arrayBuffer()});prBar(i+1,n+1);await new Promise(function(z){setTimeout(z,0)})}
   var ui=null,th=null;try{ui=localStorage.getItem("streaks-ui");th=localStorage.getItem("streaks-theme")}catch(e){}
   c.send({t:"state",json:P.txt,ui:ui,theme:th});prBar(n+1,n+1);prStatus("Sent. Waiting for the other device to finish…","ok")}catch(e){prStatus("Sending failed: "+e.message,"bad")}return}
 if(m.t==="applied"){PR.done=true;prShow(`<div class="prdone">${sv("check",34,3)}<h3>All done</h3><p>Your data is now on the other device. Nothing was stored anywhere else.</p></div><div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-pr="close">Close</button></div>`)}}
/* ---------- receiver ---------- */
function prRecv(){prStop();PR.mode="recv";var pre=PR.pending||"";PR.pending="";
 prShow(`<div class="prscan"><video id="prv" playsinline muted></video><canvas id="prvc" hidden></canvas><div class="prsf" aria-hidden="true"><i></i></div><button type="button" class="btn sm prcam" data-pr="cam">Scan with camera</button></div>
 <label class="plab" for="prin">Or enter the code</label><div class="row" style="gap:8px;flex-wrap:nowrap"><input id="prin" class="prin" maxlength="9" placeholder="abcd-efgh" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(pre?prFmt(pre):"")}"><button type="button" class="btn" data-pr="join">Connect</button></div>
 <p class="prs">${pre?"Press Connect to pair with that device.":"Point the camera at the QR code on your other device."}</p>${PR_INFO.replace(" open>",">")}`);
 if(!pre)prCam()}
async function prCam(){var v=document.getElementById("prv"),c=document.getElementById("prvc");if(!v)return;
 try{var L=await prLibs();PR.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});v.srcObject=PR.stream;await v.play();document.querySelector("#pairdlg .prscan").classList.add("on");prStatus("Point the camera at the QR code on your other device.");
  var x=c.getContext("2d",{willReadFrequently:true});(function tick(){if(!PR.stream)return;if(v.videoWidth){c.width=v.videoWidth;c.height=v.videoHeight;x.drawImage(v,0,0);var q=L.jsQR(x.getImageData(0,0,c.width,c.height).data,c.width,c.height,{inversionAttempts:"dontInvert"});
   if(q&&q.data){var m=q.data.match(/pair=([2-9a-hjkmnp-z]{8})/);if(m){PR.stream.getTracks().forEach(function(t){t.stop()});PR.stream=null;prJoin(m[1]);return}}}PR.scan=requestAnimationFrame(tick)})()}
 catch(e){prStatus(/NotAllowed|Permission/.test(e&&e.name||"")?"Camera access was blocked. Type the code instead.":"No camera available. Type the code instead.")}}
async function prJoin(raw){var code=String(raw||"").toLowerCase().replace(/[^2-9a-z]/g,"");if(code.length!==8){prStatus("The code has 8 letters and numbers, like abcd-efgh.","bad");return}
 if(PR.stream){PR.stream.getTracks().forEach(function(t){t.stop()});PR.stream=null}prStatus("Connecting…");
 try{var L=await prLibs(),p=new L.Peer(undefined,prOpts());PR.peer=p;
  p.on("error",function(e){prStatus(prErr(e),"bad")});
  p.on("open",function(){var c=p.connect("mellodii-"+code,{reliable:true,serialization:"binary"});PR.conn=c;PR.assets=[];PR.got=0;
   c.on("open",function(){prStatus("Connected. Waiting for details…","ok")});
   c.on("data",function(m){prRecvOn(c,m)});
   c.on("close",function(){if(PR.mode==="recv"&&!PR.applied)prStatus("The other device disconnected.","bad")})})}catch(e){prStatus(prErr(e),"bad")}}
function prRecvOn(c,m){if(!m||typeof m!=="object")return;
 if(m.t==="meta"){if(m.app!=="mellodii"){c.send({t:"no"});prStatus("That isn’t a mellodii device.","bad");return}PR.meta=m;var k=m.counts||{},li=function(n,l,pl){return n?`<li><b>${n}</b> ${n===1?l:(pl||l+"s")}</li>`:""};
  prShow(`<p class="prlead">Connected to <b>${esc(m.from||"another device")}</b>${m.name?` (${esc(m.name)})`:""}. It wants to send:</p><ul class="prsum">${li(k.habits,"habit")}${li(k.tasks,"task")}${li(k.journal,"journal entry","journal entries")}${li(k.notes,"note")}${li(k.goals,"goal")}${li(k.pictures,"picture")}<li>about <b>${prMB(m.bytes||0)}</b> in total, plus its settings and themes</li></ul>
   <p class="prwarn">This <b>replaces everything</b> on this device. This device’s current data is kept so you can undo once.</p>
   <div class="row" style="justify-content:flex-end;gap:8px"><button type="button" class="btn ghost" data-pr="decline">Cancel</button><button type="button" class="btn" data-pr="accept">Replace my data</button></div>`);return}
 if(m.t==="asset"){PR.assets.push(m);PR.got++;prBar(PR.got,(PR.meta&&PR.meta.counts.pictures||0)+1);return}
 if(m.t==="state"){prApply(c,m)}}
async function prApply(c,m){try{prStatus("Saving…","ok");
  var old=sJson(),oui=null,oth=null;try{oui=localStorage.getItem("streaks-ui");oth=localStorage.getItem("streaks-theme")}catch(e){}
  if(ST&&ST.db)await ST.db.kv.put({k:"pre-pair",v:old,ui:oui,theme:oth,at:Date.now()});
  if(GDB)for(var a of PR.assets){var blob=new Blob([a.data],{type:a.type});await GDB.gifs.put({id:a.id,blob:blob,size:blob.size,at:Date.now()})}
  var o=JSON.parse(m.json);S=o;try{migrate()}catch(e){}
  if(ST&&ST.db){ST.ver++;await ST.db.kv.put({k:"state",v:m.json,ver:ST.ver,at:Date.now()})}
  try{localStorage.setItem("streaks-v1",m.json)}catch(e){}
  try{if(m.ui)localStorage.setItem("streaks-ui",m.ui);if(m.theme)localStorage.setItem("streaks-theme",m.theme);localStorage.setItem("streaks-welcomed","1");localStorage.removeItem("mellodii-boot")}catch(e){}
  PR.applied=true;try{c.send({t:"applied"})}catch(e){}
  prShow(`<div class="prdone">${sv("check",34,3)}<h3>Received</h3><p>Everything from your other device is here now. mellodii will reload to finish.</p></div>`);
  setTimeout(function(){prStop();location.reload()},1600)}catch(e){prStatus("Couldn’t save the received data: "+e.message+". Nothing on this device was changed.","bad")}}
async function prUndo(){if(!ST||!ST.db)return;var r=await ST.db.kv.get("pre-pair");if(!r)return;if(!await uiConfirm("Put back the data this device had before the last pairing?",{ok:"Undo pairing"}))return;
 ST.ver++;await ST.db.kv.put({k:"state",v:r.v,ver:ST.ver,at:Date.now()});try{localStorage.setItem("streaks-v1",r.v);if(r.ui)localStorage.setItem("streaks-ui",r.ui);if(r.theme)localStorage.setItem("streaks-theme",r.theme);localStorage.removeItem("mellodii-boot")}catch(e){}
 await ST.db.kv.delete("pre-pair");location.reload()}
function prClick(e){var b=e.target.closest("[data-pr]");if(e.target.id==="pairdlg"){e.target.close();return}if(!b)return;var a=b.dataset.pr;
 if(a==="close")prDlg().close();else if(a==="send")prSend();else if(a==="recv")prRecv();else if(a==="cam")prCam();else if(a==="join")prJoin(document.getElementById("prin").value);
 else if(a==="accept"&&PR.conn){PR.conn.send({t:"go"});prShow(`<p class="prs ok">Receiving…</p><div class="prbar"><i></i></div><p class="prbl mini">0 of ${(PR.meta&&PR.meta.counts.pictures||0)+1}</p><p class="mini">Keep both devices open until this finishes.</p>`)}
 else if(a==="decline"&&PR.conn){PR.conn.send({t:"no"});prDlg().close()}
 else if(a==="undo")prUndo()}
async function prOpen(code){PR.hasUndo=false;try{if(ST&&ST.db)PR.hasUndo=!!(await ST.db.kv.get("pre-pair"))}catch(e){}prStart(code)}
window.prOpen=prOpen;
/* Settings > Data: the entry point */
(function(){var sec=document.getElementById("sec-data");if(!sec)return;var g=sec.querySelector(".sgrid");if(!g)return;var c=document.createElement("div");c.className="sc wide";
 c.innerHTML=`<h4>Pair a device</h4><p class="sd">Copy everything to another phone or computer by scanning a QR code. No account: the data goes directly between your two devices. A free public matchmaking server is used only to help them find each other; it never sees your data. Details are shown before you start.</p><div class="row wrap" style="gap:8px"><button type="button" class="btn sm" id="upair">Pair a device</button></div>`;
 g.insertBefore(c,g.firstChild);
 var p=sec.querySelector(".shd p");if(p)p.textContent="Everything is stored in this browser only. No accounts. Nothing leaves this device unless you pair a device or make a backup. Clearing site data erases it, so keep a backup."})();
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("#upair")){var u=document.getElementById("udlg");if(u&&u.open)u.close();prOpen()}});
/* opened from a pairing link (the QR scanned with the phone's camera app) */
(function(){var m=location.hash.match(/[#&]pair=([2-9a-hjkmnp-z]{8})/);if(m)setTimeout(function(){prOpen(m[1])},900)})();
