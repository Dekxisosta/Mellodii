/* ===== Google Sheets sync, through your own Apps Script web app ===== */
var SYN=null,synBusy=false,synApplying=false,synLeave=false,synGen=0,synTimer=0;
const SYN_KEY="streaks-sync",SYN_PRE="streaks-pre-sync",DEV_KEY="streaks-device-id";
var DEVID="";
/* Every device makes its own random id the first time the app launches and keeps it. It is never synced or exported. */
function devId(){if(DEVID)return DEVID;let id="";try{id=localStorage.getItem(DEV_KEY)||""}catch(e){}
 if(!/^[A-Za-z0-9-]{16,64}$/.test(id)){try{if(window.crypto&&crypto.randomUUID)id=crypto.randomUUID();else if(window.crypto&&crypto.getRandomValues)id="d"+Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,"0")).join("");else id="d"+Date.now().toString(36)+Math.random().toString(36).slice(2,12)+Math.random().toString(36).slice(2,12)}catch(e){id="d"+Date.now().toString(36)+Math.random().toString(36).slice(2,12)+Math.random().toString(36).slice(2,12)}
  try{localStorage.setItem(DEV_KEY,id)}catch(e){}}
 return DEVID=id}
const synMine=m=>!!(m&&m.deviceId&&m.deviceId===devId());
devId();
const SYN_CODE=`var SECRET = 'CHANGE-THIS-SECRET';
var SHEET_ID = ''; // only needed if the script was not opened from the sheet (see setup step 2)
var CHUNK = 45000;
var MAX_PENDING = 20;

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function ss_() {
  var ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('This script is not attached to a Google Sheet. Open the sheet, choose Extensions > Apps Script and paste the script there, or put the sheet ID in SHEET_ID.');
  return ss;
}
function metaSheet_() {
  var ss = ss_();
  return ss.getSheetByName('meta') || ss.insertSheet('meta');
}
function readMeta_() {
  var v = metaSheet_().getRange('A1:H1').getValues()[0];
  return { ver: Number(v[0]) || 0, at: Number(v[1]) || 0, device: String(v[2] || ''), slot: String(v[3] || 'data1'), parts: Number(v[4]) || 0, id: String(v[5] || ''), state: String(v[6] || ''), tables: String(v[7] || '') };
}
/* Every data table ends with five technical columns (_key, _kind, _sub, _ts, data). _ts is the Unix time in milliseconds of the last change to that row (last write wins). They hold the exact record
   so nothing is lost; the columns before them are the readable view. Edit the readable columns freely, they are
   rewritten on the next sync. Change the data only through the app. */
function tableOk_(n) {
  return /^[A-Za-z0-9 _-]{1,40}$/.test(n) && !/^(meta|devices|_previous|data1|data2)$/i.test(n);
}
function readTables_(names) {
  var ss = ss_(), out = {};
  names.forEach(function (n) {
    var sh = ss.getSheetByName(n), rows = [];
    if (sh && sh.getLastRow() > 1 && sh.getLastColumn() > 4) {
      var hdr = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
      var c = hdr.indexOf('_key');
      if (c >= 0) rows = sh.getRange(2, c + 1, sh.getLastRow() - 1, 5).getValues().map(function (r) { return r.map(String); });
    }
    out[n] = rows;
  });
  return out;
}
function savePrev_(text) {
  var ss = ss_(), sh = ss.getSheetByName('_previous') || ss.insertSheet('_previous');
  var parts = [];
  for (var i = 0; i < text.length; i += CHUNK) parts.push([text.substring(i, i + CHUNK)]);
  if (!parts.length) parts.push(['']);
  sh.clearContents();
  if (sh.getMaxRows() < parts.length) sh.insertRowsAfter(sh.getMaxRows(), parts.length - sh.getMaxRows());
  var rng = sh.getRange(1, 1, parts.length, 1);
  rng.setNumberFormat('@');
  rng.setValues(parts);
  try { sh.hideSheet(); } catch (x) {}
}
function readPrev_() {
  var sh = ss_().getSheetByName('_previous');
  if (!sh || sh.getLastRow() < 1) return {};
  return JSON.parse(sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(function (r) { return r[0]; }).join('') || '{}');
}
function writeTable_(ss, name, t) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  var h = t.h, r = t.r, w = h.length;
  try { sh.showColumns(1, sh.getMaxColumns()); } catch (x) {}
  sh.clear();
  if (sh.getMaxColumns() < w) sh.insertColumnsAfter(sh.getMaxColumns(), w - sh.getMaxColumns());
  if (sh.getMaxRows() < r.length + 1) sh.insertRowsAfter(sh.getMaxRows(), r.length + 1 - sh.getMaxRows());
  sh.getRange(1, 1, 1, w).setValues([h]).setFontWeight('bold');
  if (r.length) {
    sh.getRange(2, w - 4, r.length, 5).setNumberFormat('@');
    sh.getRange(2, 1, r.length, w).setValues(r);
    if (w > 5) sh.getRange(2, 1, r.length, w - 5).setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);
  }
  sh.setFrozenRows(1);
  sh.getRange(1, w - 4, 1, 5).setFontColor('#999999');
  sh.hideColumns(w - 4, 5);
}
function devSheet_() {
  var ss = ss_();
  var sh = ss.getSheetByName('devices');
  if (!sh) {
    sh = ss.insertSheet('devices');
    sh.getRange('A1:I1').setValues([['id', 'name', 'browser', 'os', 'type', 'status', 'token hash', 'first seen', 'last seen']]);
  }
  return sh;
}
function devList_() {
  var sh = devSheet_(), n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, 9).getValues().map(function (v, i) {
    return { row: i + 2, id: String(v[0]), name: String(v[1]), browser: String(v[2]), os: String(v[3]), type: String(v[4]), status: String(v[5]), hash: String(v[6]), first: Number(v[7]) || 0, last: Number(v[8]) || 0 };
  });
}
function devWrite_(d) {
  var r = devSheet_().getRange(d.row, 1, 1, 9);
  r.setNumberFormats([['@', '@', '@', '@', '@', '@', '@', '0', '0']]);
  r.setValues([[d.id, d.name, d.browser, d.os, d.type, d.status, d.hash, d.first, d.last]]);
}
function sha_(t) {
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t));
}
function newToken_() {
  return (Utilities.getUuid() + Utilities.getUuid()).split('-').join('');
}
function clean_(s, n) {
  return String(s || '').split(/\\s+/).join(' ').substring(0, n);
}
function pub_(d) {
  return { id: d.id, name: d.name, browser: d.browser, os: d.os, type: d.type, status: d.status, first: d.first, last: d.last };
}
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var q = JSON.parse(e.postData.contents);
    if (q.secret !== SECRET) return out_({ ok: false, err: 'Wrong secret' });
    var id = String(q.id || '');
    if (!/^[A-Za-z0-9-]{16,64}$/.test(id)) return out_({ ok: false, err: 'Bad device id' });
    lock.waitLock(30000);
    var ss = ss_();
    var now = Date.now();
    var devs = devList_();
    var me = null, others = [];
    devs.forEach(function (d) { if (d.id === id) me = d; else others.push(d); });
    var okOthers = others.filter(function (d) { return d.status === 'approved'; }).length;
    var pendOthers = others.filter(function (d) { return d.status === 'pending'; }).length;

    if (q.op === 'meta') {
      var dirty = false, token = '';
      if (!me) {
        if (okOthers > 0 && pendOthers >= MAX_PENDING) return out_({ ok: false, err: 'Too many devices are waiting for approval. Remove some from an approved device first.' });
        me = { row: devSheet_().getLastRow() + 1, id: id, name: clean_(q.name, 30) || 'Device', browser: '', os: '', type: '', status: 'pending', hash: '', first: now, last: 0 };
        devs.push(me);
        dirty = true;
      }
      var br = clean_(q.browser, 20), os = clean_(q.os, 20), ty = clean_(q.type, 12);
      if (me.browser !== br || me.os !== os || me.type !== ty) { me.browser = br; me.os = os; me.type = ty; dirty = true; }
      if (me.status === 'approved' && me.hash && (!q.token || sha_(String(q.token)) !== me.hash)) {
        me.status = 'pending'; me.hash = ''; dirty = true;
      } else if (me.status === 'revoked' && q.retry) {
        me.status = 'pending'; dirty = true;
      }
      if (okOthers === 0 && me.status === 'pending') { me.status = 'approved'; me.hash = ''; dirty = true; }
      if (me.status === 'approved' && !me.hash) { token = newToken_(); me.hash = sha_(token); dirty = true; }
      if (dirty || now - me.last > 60000) { me.last = now; devWrite_(me); }
      var res = { ok: true, status: me.status };
      if (token) res.token = token;
      if (me.status === 'approved') {
        var m0 = readMeta_();
        res.ver = m0.ver; res.at = m0.at; res.device = m0.device; res.deviceId = m0.id; res.pend = pendOthers; res.fmt = 2;
      }
      return out_(res);
    }

    var good = me && me.status === 'approved' && me.hash && q.token && sha_(String(q.token)) === me.hash;
    if (!good) return out_({ ok: false, auth: true, status: me && me.status === 'revoked' ? 'revoked' : 'pending' });
    if (now - me.last > 60000) { me.last = now; devWrite_(me); }

    if (q.op === 'devices') return out_({ ok: true, devices: devs.map(pub_) });
    if (q.op === 'approve' || q.op === 'revoke' || q.op === 'rename' || q.op === 'forget') {
      var t = null;
      devs.forEach(function (d) { if (d.id === String(q.target || '')) t = d; });
      if (!t) return out_({ ok: false, err: 'That device is no longer in the list.' });
      if (q.op === 'approve') {
        if (t.status !== 'pending') return out_({ ok: false, err: 'That device is not waiting for approval.' });
        t.status = 'approved'; t.hash = ''; devWrite_(t);
      } else if (q.op === 'revoke') {
        if (t.id === id) return out_({ ok: false, err: 'Use Disconnect to leave sync on this device.' });
        t.status = 'revoked'; t.hash = ''; devWrite_(t);
      } else if (q.op === 'rename') {
        t.name = clean_(q.name, 30) || t.name; devWrite_(t);
      } else {
        if (t.id === id) return out_({ ok: false, err: 'Use Disconnect to leave sync on this device.' });
        if (t.status === 'approved') return out_({ ok: false, err: 'Revoke the device before removing it.' });
        devSheet_().deleteRow(t.row);
        devs = devs.filter(function (d) { return d !== t; });
      }
      return out_({ ok: true, devices: devs.map(pub_) });
    }

    var m = readMeta_();
    if (q.op === 'pull') {
      var res2 = { ok: true, ver: m.ver, at: m.at, device: m.device, deviceId: m.id };
      if (m.tables) {
        /* state 'writing' means the last upload was cut off, so the safe copy is the previous version */
        res2.tables = m.state === 'writing' ? readPrev_() : readTables_(JSON.parse(m.tables));
      } else if (m.parts) {
        var rows = ss.getSheetByName(m.slot).getRange(1, 1, m.parts, 1).getValues();
        res2.data = rows.map(function (r) { return r[0]; }).join('');
      } else {
        res2.tables = {};
      }
      return out_(res2);
    }
    if (q.op === 'push') {
      if (!q.force && Number(q.base) !== m.ver) {
        return out_({ ok: false, conflict: true, ver: m.ver, at: m.at, device: m.device, deviceId: m.id });
      }
      var tb = q.tables, names = tb && typeof tb === 'object' ? Object.keys(tb) : [];
      if (!names.length) return out_({ ok: false, err: 'This script stores data in tables. Reload the app so it is up to date, then sync again.' });
      names.forEach(function (n) {
        var t = tb[n];
        if (!tableOk_(n) || !t || !Array.isArray(t.h) || t.h.length < 5 || !Array.isArray(t.r)) throw new Error('Bad table: ' + n);
      });
      var oldNames = m.tables ? JSON.parse(m.tables) : [];
      if (m.tables && m.state !== 'writing') savePrev_(JSON.stringify(readTables_(oldNames)));
      var meta = metaSheet_();
      meta.getRange('G1').setNumberFormat('@').setValue('writing');
      names.forEach(function (n) { writeTable_(ss, n, tb[n]); });
      oldNames.forEach(function (n) {
        if (!tb[n] && tableOk_(n)) { var old = ss.getSheetByName(n); if (old) ss.deleteSheet(old); }
      });
      ['Media', 'data1', 'data2'].forEach(function (n) {
        var hs = ss.getSheetByName(n);
        if (hs) { try { hs.hideSheet(); } catch (x) {} }
      });
      var at = Date.now();
      meta.getRange('A1:H1').setNumberFormats([['0', '0', '@', '@', '0', '@', '@', '@']]);
      meta.getRange('A1:H1').setValues([[m.ver + 1, at, String(q.name || ''), m.slot, m.parts, id, 'ok', JSON.stringify(names)]]);
      meta.getRange('A3').setValue('Mellodii sync data. One tab per kind of data. The grey technical columns are hidden and hold the exact records; do not edit them. The _previous tab (hidden) holds the version before the last sync.');
      return out_({ ok: true, ver: m.ver + 1, at: at });
    }
    return out_({ ok: false, err: 'Unknown request' });
  } catch (err) {
    return out_({ ok: false, err: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}`;
function synLoad(){try{const r=JSON.parse(localStorage.getItem(SYN_KEY)||"null");if(r&&r.url&&r.secret){r.ver=+r.ver||0;r.auto=r.auto!==false;r.dirty=!!r.dirty;r.h=r.h||"";r.name=r.name||synDevName();r.status=["approved","pending","revoked"].includes(r.status)?r.status:"approved";r.token=typeof r.token==="string"?r.token:"";return r}}catch(e){}return null}
function synSaveCfg(){try{if(SYN)localStorage.setItem(SYN_KEY,JSON.stringify(SYN));else localStorage.removeItem(SYN_KEY)}catch(e){}}
/* Browser, system and device type, read from the user agent. Good enough to recognise your own devices; it can be faked. */
function synInfo(){const u=navigator.userAgent||"",ud=navigator.userAgentData,touch=(navigator.maxTouchPoints||0)>1;
 const ipad=/iPad/.test(u)||(/Macintosh/.test(u)&&touch),
 os=/Windows/.test(u)?"Windows":/Android/.test(u)?"Android":ipad?"iPadOS":/iPhone|iPod/.test(u)?"iOS":/CrOS/.test(u)?"ChromeOS":/Mac OS X|Macintosh/.test(u)?"macOS":/Linux|X11/.test(u)?"Linux":"Unknown",
 br=/Edg(e|A|iOS)?\//.test(u)?"Edge":/OPR\/|Opera/.test(u)?"Opera":/SamsungBrowser/.test(u)?"Samsung Internet":/Firefox\/|FxiOS/.test(u)?"Firefox":navigator.brave?"Brave":/Chrome\/|CriOS/.test(u)?"Chrome":/Safari\//.test(u)?"Safari":"Browser",
 tab=ipad||/Tablet/.test(u)||(/Android/.test(u)&&!/Mobile/.test(u)),
 mob=!tab&&(/Mobi|iPhone|iPod/.test(u)||!!(ud&&ud.mobile)),
 type=tab?"Tablet":mob?"Phone":"Desktop";
 return{browser:br,os:os,type:type}}
function synDevName(){const i=synInfo();return i.browser+" on "+i.os}
function synHash(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return s.length+":"+(h>>>0)}
function synMark(){if(!SYN||synApplying)return;synGen++;SYN.edit=Date.now();if(!SYN.dirty){SYN.dirty=true;synSaveCfg()}synStat();if(SYN.auto){clearTimeout(synTimer);synTimer=setTimeout(()=>synRun(),5000)}}
function synStat(msg){const e=document.getElementById("synst");if(!e)return;
 let s=msg;
 if(!s){if(!SYN)s="Not connected.";
  else if(!SYN.legacy&&SYN.status==="pending")s="Waiting for approval from a device that is already connected.";
  else if(!SYN.legacy&&SYN.status==="revoked")s="This device’s access was revoked.";
  else s=(SYN.dirty?"Changes not synced yet":"All changes synced")+(SYN.last?" · last sync "+new Date(SYN.last).toLocaleString():"")+(SYN.rdev?" · last cloud update from "+SYN.rdev:"")+(SYN.pend?" · "+SYN.pend+(SYN.pend===1?" device is":" devices are")+" waiting for approval":"")}
 e.textContent=s}
function synBtns(){["synnow","synpull","synpush","synundo","syndis","synsave","syndevref"].forEach(i=>{const b=document.getElementById(i);if(b)b.disabled=synBusy})}
var synPoll=0,synPollN=0,synDevs=null,synDevAt=0,synDevBusy=false,synDevMsg="";
const synOK=()=>!!SYN&&(!!SYN.legacy||SYN.status==="approved");
function synUI(){const q=i=>document.getElementById(i);if(!q("synform"))return;
 q("synform").hidden=!!SYN;q("synon").hidden=!SYN;q("synsrc").value=SYN_CODE;
 if(SYN){q("synauto").checked=!!SYN.auto}else{q("synname").value=q("synname").value||synDevName()}
 const ok=synOK(),full=!!SYN&&!SYN.legacy&&SYN.status==="approved",st=SYN&&!SYN.legacy?SYN.status:"";
 let pre=false;try{pre=!!localStorage.getItem(SYN_PRE)}catch(e){}
 q("synundo").hidden=!(ok&&pre);q("synpull").hidden=!ok;q("synpush").hidden=!ok;q("synnow").textContent=ok?"Sync now":"Check now";
 const ac=q("synacc");ac.hidden=!(st==="pending"||st==="revoked");
 if(!ac.hidden)ac.innerHTML=st==="pending"
  ?'<b>Waiting for approval</b><p class="mini">This device gets no data and can’t change anything until you approve it. On a device that is already connected, open Settings &gt; Data &gt; Synced devices and press Approve. This page checks again every 30 seconds for a few minutes; “Check now” checks straight away.</p>'
  :'<b>Access revoked</b><p class="mini">This device can no longer read or change the synced data. What is already on it stays here. To come back, ask again and approve it from a connected device.</p><div class="row" style="margin-top:8px"><button type="button" class="btn sm" id="synask">Ask for access again</button></div>';
 q("syndevbox").hidden=!full;if(!full)synDevs=null;synDevDraw();
 const dv=q("syndev");if(dv)dv.textContent="This device’s ID: "+devId().slice(0,8)+(SYN&&SYN.legacy?" · Update the Apps Script (Copy script above) and redeploy it to turn on device approval.":SYN&&SYN.fmt<2?" · Update the Apps Script (Copy script above) and redeploy it to store your data in tidy tables.":"");synStat()}
function synPollSet(){clearTimeout(synPoll);if(!SYN||SYN.legacy||SYN.status!=="pending"||synPollN>=20)return;
 synPoll=setTimeout(()=>{if(document.hidden||synBusy){synPollSet();return}synPollN++;synRun({poll:true})},30000)}
function synWhen(t){if(!t)return"unknown";const d=new Date(t);try{return d.toLocaleString([],{dateStyle:"medium",timeStyle:"short"})}catch(e){return d.toLocaleString()}}
function synAgo(t){if(!t)return"unknown";const s=(Date.now()-t)/1000;return s<90?"just now":s<3600?Math.round(s/60)+" min ago":s<86400?Math.round(s/3600)+" h ago":synWhen(t)}
function synDevShown(){const b=document.getElementById("syndevbox");return!!(b&&!b.hidden&&b.offsetParent)}
function synDevDraw(){const el=document.getElementById("syndevs");if(!el)return;
 if(!SYN||SYN.legacy||SYN.status!=="approved"){el.innerHTML="";return}
 if(!synDevs){el.innerHTML='<p class="mini sdm">'+esc(synDevMsg||"Loading devices…")+"</p>";return}
 const me=devId(),rank=d=>d.status==="pending"?0:d.id===me?1:d.status==="approved"?2:3,dis=synDevBusy?" disabled":"",
 L=synDevs.slice().sort((a,b)=>rank(a)-rank(b)||(b.last||0)-(a.last||0));
 el.innerHTML=L.map(d=>{const mine=d.id===me,btn=(a,l,c)=>'<button type="button" class="btn '+(c||"ghost")+' sm" data-sd="'+a+'"'+dis+">"+l+"</button>";
  let b="";
  if(d.status==="pending")b=btn("approve","Approve","")+btn("revoke","Deny")+btn("rename","Rename");
  else if(d.status==="approved")b=btn("rename","Rename")+(mine?"":btn("revoke","Revoke"));
  else b=btn("forget","Remove from list");
  return '<div class="sdv'+(d.status==="pending"?" pnd":"")+'" data-id="'+esc(d.id)+'"><div class="sdt"><b>'+esc(d.name||"Device")+"</b>"+(mine?'<span class="sdb">This device</span>':"")+(d.status==="pending"?'<span class="sdb pe">Waiting for approval</span>':d.status==="revoked"?'<span class="sdb rv">Revoked</span>':"")+'</div><div class="mini">'+esc([d.browser,d.os,d.type].filter(Boolean).join(" · ")||"Unknown device")+" · ID "+esc(String(d.id).slice(0,8))+'</div><div class="mini">First seen '+esc(synWhen(d.first))+" · Last seen "+esc(mine?"just now":synAgo(d.last))+'</div><div class="row wrap sda">'+b+"</div></div>"}).join("")||'<p class="mini sdm">No devices yet.</p>'}
async function synDevLoad(force){if(!SYN||SYN.legacy||SYN.status!=="approved"||synDevBusy)return;if(!force&&synDevs&&Date.now()-synDevAt<20000)return;
 synDevBusy=true;synDevDraw();
 try{const r=await synCall({op:"devices"});synDevs=r.devices||[];synDevAt=Date.now();synDevMsg="";if(SYN){SYN.pend=synDevs.filter(d=>d.status==="pending").length;synStat()}}
 catch(e){if(!(e&&e.auth))synDevMsg="Couldn’t load devices: "+(e&&e.message||e)}
 finally{synDevBusy=false;synDevDraw()}}
async function synDevOp(o){if(synDevBusy)return false;synDevBusy=true;synDevDraw();let ok=false;
 try{const r=await synCall(o);if(r.devices){synDevs=r.devices;synDevAt=Date.now();if(SYN){SYN.pend=synDevs.filter(d=>d.status==="pending").length;synStat()}}ok=true}
 catch(e){if(!(e&&e.auth))await uiAlert(e&&e.message||String(e),"Couldn’t update the device")}
 finally{synDevBusy=false;synDevDraw()}return ok}
async function synCall(o){let r,j;
 const body=JSON.stringify(Object.assign({secret:SYN.secret,id:devId(),token:SYN.token||"",name:SYN.name},synInfo(),o));
 try{r=await fetch(SYN.url,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:body,redirect:"follow",keepalive:body.length<60000})}catch(e){throw new Error("Couldn’t reach Google. Check your connection and the Web app URL.")}
 if(!r.ok)throw new Error("Google answered with an error ("+r.status+"). Check the Web app URL.");
 try{j=await r.json()}catch(e){throw new Error("The URL didn’t answer like the script. Make sure Who has access is set to Anyone and you used the Web app URL.")}
 if(j&&j.ok===false&&j.auth){if(SYN){SYN.status=j.status==="revoked"?"revoked":"pending";SYN.token="";SYN.pend=0;synSaveCfg();synUI()}const er=new Error("This device isn’t approved for sync.");er.auth=true;throw er}
 if(j&&j.ok===false&&!j.conflict)throw new Error(j.err||"Cloud error");return j}
/* The Google Sheet keeps one tidy table per kind of data (Habits, Check-ins, Journal, ...). The readable columns are for people;
   the last five (_key,_kind,_sub,_ts,data) carry the exact record plus the Unix time (ms) of its last change, so devices merge
   record by record, last write wins. unpack(pack(x)) is always identical to x. Deleted records stay as tombstones for 90 days. */
const SYN_BIG=20000,SYN_ROW=40000,SYN_CH=40000,SYN_TOMB=90*864e5,SYN_RT="streaks-sync-rt",SYN_NAMES={habits:"Habits",logs:"Check-ins",journal:"Journal",tasks:"Tasks",tlg:"Task log",goals:"Goals",cds:"Countdowns",timers:"Timers",stickers:"Stickers",retro:"Monthly reviews"};
const synPlain=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
function synCanon(v){return JSON.stringify(v,(k,x)=>synPlain(x)?Object.keys(x).sort().reduce((o,c)=>(o[c]=x[c],o),{}):x)}
const synIdent=r=>r.k+"\u0000"+r.d+"\u0000"+r.s;
/* per-record change times, kept on this device: ident -> [hash, ms, deleted?] */
var synRT=null;
function synRTGet(){if(synRT)return synRT;try{synRT=JSON.parse(localStorage.getItem(SYN_RT)||"null")}catch(e){}if(!synRT||typeof synRT!=="object")synRT={};return synRT}
function synRTSave(){try{localStorage.setItem(SYN_RT,JSON.stringify(synRT||{}))}catch(e){}}
/* S (as text) -> records [{k,d,s,v}] */
function synRecs(text){const S0=JSON.parse(text),out=[],hn={};(Array.isArray(S0.habits)?S0.habits:[]).forEach(h=>{if(h&&h.id!==undefined)hn[h.id]=h.name});
 Object.keys(S0).forEach(k=>{const v=S0[k];
  if(k==="logs"&&synPlain(v)&&Object.keys(v).length&&Object.values(v).every(synPlain)){
   Object.keys(v).forEach(d=>{const hs=Object.keys(v[d]);if(!hs.length)out.push({k,d:"e",s:d,v:{},l:[d,""]});hs.forEach(h=>out.push({k,d:"l",s:JSON.stringify([d,h]),v:v[d][h],l:[d,hn[h]===undefined?h:hn[h]]}))})}
  else if(Array.isArray(v)&&v.length&&v.every(synPlain)){const ids=v.map(x=>x.id===undefined||x.id===null||x.id===""?"":String(x.id)),ok=ids.every(Boolean)&&new Set(ids).size===ids.length;
   v.forEach((x,i)=>out.push({k,d:"a",s:ok?ids[i]:"#"+i,v:x,l:[]}))}
  else if(synPlain(v)&&Object.keys(v).length&&Object.values(v).every(synPlain))Object.keys(v).forEach(s=>out.push({k,d:"d",s:s,v:v[s],l:[s]}));
  else out.push({k,d:"v",s:"",v:v,l:[k]})});
 return out}
/* stamp records with change times; records that vanished become tombstones */
function synStamp(recs,now,all){const rt=synRTGet(),seen={},ed=now;
 recs.forEach(r=>{const id=synIdent(r),h=synHash(synCanon(r.v)),p=rt[id];seen[id]=1;if(all||!p||p[2]||p[0]!==h)rt[id]=[h,ed];r.t=rt[id][1]});
 const dead=[];Object.keys(rt).forEach(id=>{if(seen[id])return;let p=rt[id];if(!p[2])rt[id]=p=["",ed,1];if(now-p[1]>SYN_TOMB){delete rt[id];return}const x=id.split("\u0000");dead.push({k:x[0],d:x[1],s:x[2],t:p[1],x:1})});
 synRTSave();return dead}
function synCell(v){if(v===null||v===undefined)return"";if(typeof v==="number"||typeof v==="boolean")return v;
 if(typeof v==="string"){if(v.startsWith("data:")){const m=/^data:([a-z]+)\//.exec(v);return"("+(m?m[1]:"file")+")"}v=v.length>160?v.slice(0,160)+"…":v;return/^[=+\-@]/.test(v)?" "+v:v}
 if(Array.isArray(v))return v.every(x=>x===null||["string","number","boolean"].includes(typeof x))?synCell(v.join(", ")):"("+v.length+" items)";return"{…}"}
/* records (+ tombstones) -> tables for the sheet */
function synTables(recs,dead){const blobs=[],tab={},used={Settings:1,Media:1,Deleted:1},keep=x=>{blobs.push(x);return blobs.length-1};
 const enc=v=>{let j=JSON.stringify(v,(k,x)=>typeof x==="string"&&x.length>SYN_BIG?"\u0001blob:"+keep(x):x);if(j.length>SYN_ROW)j="@row:"+keep(j);return j};
 const prim=x=>x===null||["string","number","boolean"].includes(typeof x),simple=x=>prim(x)||(Array.isArray(x)&&x.every(prim));
 const FIRST=["name","title","text","label","status","type"],LAST=["id","created","mod"],rank=c=>FIRST.includes(c)?FIRST.indexOf(c):LAST.includes(c)?20+LAST.indexOf(c):10;
 const tname=k=>{let n=(SYN_NAMES[k]||k.charAt(0).toUpperCase()+k.slice(1)).replace(/[^A-Za-z0-9 _-]/g,"_").slice(0,40)||"Data";if(/^(meta|devices|_previous|data1|data2)$/i.test(n))n+="_";if(used[n])n=(n.slice(0,30)+" ("+k+")").replace(/[^A-Za-z0-9 _-]/g,"_");let i=2,b=n;while(used[n])n=b.slice(0,36)+" "+(i++);used[n]=1;return n};
 const groups={},order=[];recs.forEach(r=>{const g=r.k+"|"+(r.d==="v"?"v":r.d==="e"?"l":r.d);if(!groups[g]){groups[g]=[];order.push(g)}groups[g].push(r)});
 const settings=[];
 order.forEach(g=>{const it=groups[g];if(it[0].d==="v"){settings.push(...it);return}
  const k=it[0].k,lead=it[0].d==="l"||it[0].d==="e"?["date","habit"]:it[0].d==="d"?["key"]:[],cols=[];
  it.forEach(r=>{if(synPlain(r.v))Object.keys(r.v).forEach(c=>{if(cols.length<40&&!cols.includes(c)&&simple(r.v[c]))cols.push(c)})});
  cols.sort((a,b)=>rank(a)-rank(b));const cs=cols.slice(0,14),hv=it.some(r=>!synPlain(r.v));
  tab[tname(k)]={h:[...lead,...cs,...(hv?["value"]:[]),"_key","_kind","_sub","_ts","data"],r:it.map(r=>[...r.l,...cs.map(c=>synPlain(r.v)?synCell(r.v[c]):""),...(hv?[synPlain(r.v)?"":synCell(r.v)]:[]),r.k,r.d,r.s,String(r.t),enc(r.v)])}});
 if(settings.length)tab.Settings={h:["setting","value","_key","_kind","_sub","_ts","data"],r:settings.map(r=>[r.k,synCell(r.v),r.k,"v","",String(r.t),enc(r.v)])};
 if(dead&&dead.length)tab.Deleted={h:["item","deleted at","_key","_kind","_sub","_ts","data"],r:dead.map(r=>[r.k+(r.s?" "+r.s:""),new Date(r.t).toISOString().slice(0,19).replace("T"," "),r.k,r.d,r.s,String(r.t),"@del"])};
 if(blobs.length){const r=[];blobs.forEach((b,i)=>{for(let p=0,n=0;p<b.length||n===0;p+=SYN_CH,n++)r.push([i,n,i,"m",String(n),"0",b.slice(p,p+SYN_CH)])});
  tab.Media={h:["blob","part","_key","_kind","_sub","_ts","data"],r:r}}
 return tab}
/* tables from the sheet -> records (+ tombstones). Rows are [_key,_kind,_sub,_ts,data]. */
function synFromTables(T){const blobs=[],recs=[],dead=[];
 if(T.Media){const m={};T.Media.forEach(r=>{(m[r[0]]=m[r[0]]||[])[+r[2]]=r[4]});Object.keys(m).forEach(i=>blobs[+i]=m[i].join(""))}
 const rev=(k,x)=>typeof x==="string"&&x.startsWith("\u0001blob:")?blobs[+x.slice(6)]:x;
 const dec=d=>{if(d.startsWith("@row:"))d=blobs[+d.slice(5)];return JSON.parse(d,rev)};
 Object.keys(T).forEach(n=>{if(n==="Media")return;T[n].forEach(r=>{const o={k:r[0],d:r[1],s:r[2],t:+r[3]||0};
  if(r[4]==="@del"){o.x=1;dead.push(o)}else{o.v=dec(r[4]);recs.push(o)}})});
 return{recs:recs,dead:dead}}
/* records -> the app's data as text */
function synBuild(recs){const S={};
 recs.forEach(r=>{const k=r.k;
  if(r.d==="v")S[k]=r.v;
  else if(r.d==="a")(S[k]=S[k]||[]).push(r.v);
  else if(r.d==="d")(S[k]=S[k]||{})[r.s]=r.v;
  else if(r.d==="l"){const x=JSON.parse(r.s),o=S[k]=S[k]||{};(o[x[0]]=o[x[0]]||{})[x[1]]=r.v}
  else if(r.d==="e"){const o=S[k]=S[k]||{};if(!o[r.s])o[r.s]={}}});
 return JSON.stringify(S)}
function synPack(text,now,all){const rc=synRecs(text),dead=synStamp(rc,now||Date.now(),all);return synTables(rc,dead)}
function synUnpack(T){return synBuild(synFromTables(T).recs)}
/* Last write wins, record by record. Newer time wins; a tie goes to the larger content hash so every device picks the same one.
   A record deleted later than it was last edited stays deleted; edited after the delete, it comes back. */
function synMergeRecs(L,R){const m={},ord=[];
 const put=(r,dead)=>{const id=synIdent(r),h=dead?"":synHash(synCanon(r.v)),c=m[id];
  if(!c){m[id]={r:r,dead:dead,h:h};ord.push(id);return}
  if(r.t>c.r.t||(r.t===c.r.t&&h>c.h))m[id]={r:r,dead:dead,h:h}};
 L.recs.forEach(r=>put(r,false));L.dead.forEach(r=>put(r,true));
 /* remote ones are appended after the local order so arrays keep this device's order */
 R.recs.forEach(r=>put(r,false));R.dead.forEach(r=>put(r,true));
 const recs=[],dead=[];ord.forEach(id=>{const c=m[id];(c.dead?dead:recs).push(c.r)});
 return{recs:recs,dead:dead.filter(r=>Date.now()-r.t<SYN_TOMB)}}
/* remember the merged times so the next pack does not re-stamp unchanged records */
function synAdopt(M){const rt={};M.recs.forEach(r=>{rt[synIdent(r)]=[synHash(synCanon(r.v)),r.t]});M.dead.forEach(r=>{rt[synIdent(r)]=["",r.t,1]});synRT=rt;synRTSave()}
async function synText(){let t=sJson();try{const ids=[...new Set([...t.matchAll(/"gif:([^"]+)"/g)].map(m=>m[1]))];
 for(const id of ids){const rec=await GDB.gifs.get(id);if(!rec)continue;t=t.split('"gif:'+id+'"').join(JSON.stringify(await blobToData(rec.blob)))}}catch(e){throw new Error("Couldn’t read your GIFs for the sync. Nothing was uploaded.")}return t}
async function synPush(base,force,retried){const gen=synGen,h=synHash(sJson());
 if(!force&&SYN.h===h&&base===SYN.ver&&SYN.ver>0){SYN.dirty=false;SYN.last=Date.now();synSaveCfg();synStat();return}
 const text=await synText(),r=await synCall(SYN.fmt>=2?{op:"push",base:base,force:!!force,name:SYN.name,tables:synPack(text,force?Date.now():(SYN.edit||Date.now()),!!force)}:{op:"push",base:base,force:!!force,name:SYN.name,data:text});
 if(r.conflict){if(!retried&&synMine(r)){await synPush(+r.ver||0,false,true);return}if(SYN.fmt>=2&&SYN.lw)await synMerge(r);else await synConflict(r);return}
 if(SYN.fmt>=2)SYN.lw=true;
 SYN.ver=+r.ver;SYN.h=h;SYN.last=Date.now();SYN.rdev=SYN.name;if(synGen===gen)SYN.dirty=false;synSaveCfg();synStat();
 if(SYN.dirty&&SYN.auto){clearTimeout(synTimer);synTimer=setTimeout(()=>synRun(),5000)}}
async function synPull(){const r=await synCall({op:"pull"});let txt=r.data;
 if(r.tables&&typeof r.tables==="object"&&Object.keys(r.tables).length){try{txt=synUnpack(r.tables)}catch(e){throw new Error("The cloud copy couldn’t be read.")}}
 if(!txt)throw new Error("The cloud copy is empty.");
 let d;try{d=JSON.parse(txt);if(!d||!d.habits)throw 0}catch(e){throw new Error("The cloud copy couldn’t be read.")}
 let undo=true;try{localStorage.setItem(SYN_PRE,sJson())}catch(e){undo=false;try{localStorage.removeItem(SYN_PRE)}catch(x){}}
 synApplying=true;try{if(GDB)await gifAdopt(d);applyBackup(d)}finally{synApplying=false}
 if(r.tables&&Object.keys(r.tables).length){try{synAdopt(synFromTables(r.tables));SYN.lw=true}catch(e){}}
 SYN.ver=+r.ver;SYN.dirty=false;SYN.h=synHash(sJson());SYN.last=Date.now();SYN.rdev=r.device||"";synSaveCfg();synUI();
 if(!undo)synStat("Pulled the cloud copy. Storage was too full to keep an undo copy.")}
var synManual=false;
const synSame=(A,B)=>{const f=X=>{const o={};X.recs.forEach(r=>o[synIdent(r)]=r.t+"|"+synHash(synCanon(r.v)));X.dead.forEach(r=>o[synIdent(r)]=r.t+"|x");return o},a=f(A),b=f(B),ka=Object.keys(a);return ka.length===Object.keys(b).length&&ka.every(k=>a[k]===b[k])};
/* Two devices changed the data. Merge record by record (last write wins by the Unix ms time on each record), keep one undo copy, then upload the merged result. */
async function synMerge(m,depth){depth=depth||0;
 if(synLeave){synStat("The cloud changed. It will merge when you come back.");return}
 if(!synManual&&document.querySelector("dialog[open]")){synStat("The cloud has newer changes. Close the open dialog, then sync.");return}
 const r=await synCall({op:"pull"});
 if(!(r.tables&&Object.keys(r.tables).length)){if(r.data){await synConflict(m);return}await synPush(+r.ver||0,true);return}
 const gen=synGen,text=await synText(),rc=synRecs(text),dd=synStamp(rc,SYN.edit||Date.now()),L={recs:rc,dead:dd},R=synFromTables(r.tables),M=synMergeRecs(L,R);
 const lh={};rc.forEach(x=>lh[synIdent(x)]=synHash(synCanon(x.v)));
 const changed=M.recs.length!==rc.length||M.recs.some(x=>lh[synIdent(x)]!==synHash(synCanon(x.v)));
 if(changed){let d;try{d=JSON.parse(synBuild(M.recs));if(!d||!d.habits)throw 0}catch(e){throw new Error("The merged copy couldn’t be built.")}
  try{localStorage.setItem(SYN_PRE,sJson())}catch(e){try{localStorage.removeItem(SYN_PRE)}catch(x){}}
  synApplying=true;try{if(GDB)await gifAdopt(d);applyBackup(d)}finally{synApplying=false}}
 synAdopt(M);SYN.lw=true;
 if(synSame(M,R)){SYN.ver=+r.ver;SYN.h=synHash(sJson());SYN.dirty=synGen!==gen&&SYN.dirty;SYN.last=Date.now();SYN.rdev=r.device||"";synSaveCfg();synUI();synStat(changed?"Merged with the cloud copy.":"");return}
 const r2=await synCall({op:"push",base:+r.ver||0,force:false,name:SYN.name,tables:synTables(M.recs,M.dead)});
 if(r2.conflict){if(depth<3)await synMerge(r2,depth+1);else synStat("The cloud keeps changing. Try again in a moment.");return}
 SYN.ver=+r2.ver;SYN.h=synHash(sJson());SYN.last=Date.now();SYN.rdev=SYN.name;if(synGen===gen)SYN.dirty=false;synSaveCfg();synUI();synStat(changed?"Merged with changes from "+(r.device||"another device")+".":"");
 if(SYN.dirty&&SYN.auto){clearTimeout(synTimer);synTimer=setTimeout(()=>synRun(),5000)}}
async function synConflict(m){if(synLeave){synStat("The cloud changed. Resolve it when you come back.");return}
 const when=m.at?new Date(m.at).toLocaleString():"an unknown time",from=m.device?" from "+m.device+(m.deviceId?" (ID "+m.deviceId.slice(0,8)+")":""):(m.deviceId?" from device "+m.deviceId.slice(0,8):"");
 if(await uiConfirm("The cloud copy"+from+" ("+when+") differs from the data on this device. Use the cloud copy here? What is on this device now is kept for one undo.",{ok:"Use cloud copy",title:"Sync conflict",danger:false})){
  if((+m.ver||0)>0)await synPull();else synStat("The cloud copy is empty.");return}
 if(await uiConfirm("Overwrite the cloud copy with this device’s data instead? The previous cloud version stays in the sheet as a spare.",{ok:"Overwrite cloud",title:"Sync conflict",danger:true})){await synPush(+m.ver||0,true);return}
 synStat("Conflict left as it was. Nothing changed.")}
async function synRun(o){o=o||{};if(!SYN||synBusy)return;synManual=!!o.manual;
 if(!navigator.onLine){if(o.manual)synStat("You are offline. It will sync once you are back online.");return}
 synBusy=true;synBtns();synStat("Syncing…");
 try{const m=await synCall({op:"meta",retry:!!o.retry}),rv=+m.ver||0;SYN.legacy=!("status" in m);SYN.fmt=+m.fmt||1;
  if(!SYN.legacy){
   if(m.token)SYN.token=String(m.token);
   SYN.status=m.status==="approved"?"approved":m.status==="revoked"?"revoked":"pending";
   SYN.pend=SYN.status==="approved"?(+m.pend||0):0;if(SYN.status!=="approved")SYN.token="";
   synSaveCfg();synUI();
   if(SYN.status!=="approved"){synPollSet();synStat();return}
   synPollN=0}
  else{synSaveCfg();synUI()}
  if(o.force==="push")await synPush(rv,true);
  else if(o.force==="pull"){if(rv>0)await synPull();else synStat("The cloud copy is empty.")}
  else if(rv===SYN.ver){if(SYN.dirty||o.manual)await synPush(rv,false);else synStat()}
  else if(synMine(m)){/* the newest cloud write came from this device, so nobody else changed it */
   if(SYN.dirty||o.manual)await synPush(rv,false);else{SYN.ver=rv;SYN.h="";SYN.last=Date.now();SYN.rdev=SYN.name;synSaveCfg();synStat()}}
  else if(!SYN.dirty&&rv>SYN.ver){if(!o.manual&&document.querySelector("dialog[open]"))synStat("The cloud has newer changes. Close the open dialog, then sync.");else await synPull()}
  else await(SYN.fmt>=2&&SYN.lw?synMerge(m):synConflict(m))}
 catch(e){if(e&&e.auth)synPollSet();else synStat("Sync failed: "+(e&&e.message||e))}
 finally{synBusy=false;synBtns();if(synDevShown())synDevLoad(false)}}
SYN=synLoad();
(function(){const q=i=>document.getElementById(i);if(!q("synform"))return;synUI();
 q("syncopy").onclick=async()=>{try{await navigator.clipboard.writeText(SYN_CODE)}catch(e){q("synsrc").select();document.execCommand("copy")}const b=q("syncopy");b.textContent="Copied";setTimeout(()=>b.textContent="Copy script",1500)};
 q("synsave").onclick=()=>{const url=q("synurl").value.trim(),sec=q("synsec").value.trim(),nm=q("synname").value.trim()||synDevName();
  if(!/^https:\/\/script\.google\.com\/(macros\/s\/|a\/)[^\s]+\/exec$/.test(url))return uiAlert("That doesn’t look like a Web app URL. It should start with https://script.google.com/macros/s/ and end with /exec.","Check the URL");
  if(sec.length<6)return uiAlert("Use a secret of at least 6 characters, the same one you put in the script.","Check the secret");
  SYN={url,secret:sec,name:nm,auto:true,ver:0,dirty:true,h:"",last:0,rdev:"",status:"",token:"",pend:0};synDevs=null;synPollN=0;synSaveCfg();synUI();synRun({manual:true})};
 q("synnow").onclick=()=>{synPollN=0;synRun({manual:true})};
 q("syndevref").onclick=()=>synDevLoad(true);
 q("synacc").onclick=e=>{if(e.target.closest("#synask")){synPollN=0;synRun({manual:true,retry:true})}};
 q("syndevs").onclick=async e=>{const b=e.target.closest("[data-sd]");if(!b||synDevBusy)return;const row=b.closest("[data-id]"),id=row&&row.dataset.id,d=(synDevs||[]).find(x=>x.id===id),act=b.dataset.sd;if(!d)return;
  const nm="“"+(d.name||"Device")+"”",info=[d.browser,d.os,d.type].filter(Boolean).join(", ");
  if(act==="rename"){const n=(prompt("Rename this device:",d.name||"")||"").trim().slice(0,30);if(!n||n===d.name)return;if(await synDevOp({op:"rename",target:id,name:n})&&id===devId()&&SYN){SYN.name=n;synSaveCfg()}return}
  if(act==="approve"){if(!await uiConfirm("Approve "+nm+(info?" ("+info+")":"")+"? It will be able to read and overwrite all of your synced data.",{ok:"Approve",title:"Approve device",danger:false}))return;await synDevOp({op:"approve",target:id});return}
  if(act==="revoke"){const pe=d.status==="pending";if(!await uiConfirm(pe?"Deny "+nm+"? It will not get any of your data.":"Revoke "+nm+"? It can no longer read or write your synced data and has to be approved again to come back. Data already on that device is not erased.",{ok:pe?"Deny":"Revoke",title:pe?"Deny device":"Revoke device",danger:true}))return;await synDevOp({op:"revoke",target:id});return}
  if(act==="forget"){if(!await uiConfirm("Remove "+nm+" from the list? If it tries to sync again it will show up as waiting for approval.",{ok:"Remove",title:"Remove device",danger:true}))return;await synDevOp({op:"forget",target:id})}};
 try{new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting))synDevLoad(false)}).observe(q("syndevbox"))}catch(e){}
 q("synpull").onclick=async()=>{if(await uiConfirm("Replace the data on this device with the cloud copy? What is here now is kept for one undo.",{ok:"Replace",title:"Pull from cloud",danger:true}))synRun({force:"pull",manual:true})};
 q("synpush").onclick=async()=>{if(await uiConfirm("Overwrite the cloud copy with the data on this device? The previous cloud version stays in the sheet as a spare.",{ok:"Overwrite",title:"Push to cloud",danger:true}))synRun({force:"push",manual:true})};
 q("syndis").onclick=async()=>{if(await uiConfirm("Disconnect sync on this device? Your data here and the sheet are left as they are.",{ok:"Disconnect",title:"Disconnect sync",danger:false})){clearTimeout(synTimer);clearTimeout(synPoll);SYN=null;synDevs=null;synSaveCfg();synUI()}};
 q("synauto").onchange=e=>{if(SYN){SYN.auto=e.target.checked;synSaveCfg();if(SYN.auto&&SYN.dirty)synRun()}};
 q("synundo").onclick=async()=>{let d;try{d=JSON.parse(localStorage.getItem(SYN_PRE)||"null");if(!d||!d.habits)throw 0}catch(e){localStorage.removeItem(SYN_PRE);synUI();return uiAlert("There is no undo copy any more.","Nothing to undo")}
  if(!await uiConfirm("Put back the data this device had before the last pull? It will sync to the cloud afterwards.",{ok:"Undo pull",title:"Undo last pull",danger:false}))return;
  try{if(GDB)await gifAdopt(d);applyBackup(d)}catch(e){return uiAlert("That copy couldn’t be restored.","Couldn’t undo")}try{localStorage.removeItem(SYN_PRE)}catch(e){}synUI()}})();
setTimeout(()=>{if(SYN&&SYN.auto)synRun()},2500);
function synLeaveNow(){if(!SYN||!SYN.auto||!SYN.dirty||synBusy||!navigator.onLine||!synOK())return;clearTimeout(synTimer);synLeave=true;synBusy=true;
 synPush(SYN.ver,false).catch(()=>{}).finally(()=>{synLeave=false;synBusy=false;synBtns()})}
document.addEventListener("visibilitychange",()=>{if(document.hidden)synLeaveNow();else if(SYN&&SYN.auto)synRun()});
window.addEventListener("pagehide",synLeaveNow);
window.addEventListener("online",()=>{if(SYN&&SYN.auto)synRun()});
/* while the app is open and visible, look for changes from your other devices every 90 seconds (a push still goes out 5 seconds after you stop editing) */
setInterval(()=>{if(SYN&&SYN.auto&&!SYN.dirty&&!document.hidden&&!synBusy&&navigator.onLine&&synOK())synRun()},90000);

async function demo(){if(!AH().length){await uiAlert("Add a habit first, then fill demo data.");return}if(!await uiConfirm("Add random sample check-ins for the past year? Days you already logged are left alone, and you can remove the sample data later.",{ok:"Add",title:"Add sample data?",danger:false}))return;
 AH().forEach(h=>{if(h.dsince===undefined)h.dsince=h.since||TODAY});
 const notes=["Felt great","Rushed","Tired but did it","Nice weather"];
 for(let i=0;i<365;i++){const k=dk(addD(new Date(),-i));AH().forEach((h,j)=>{if(!isSch(h,k)||E(k,h.id))return;const r=Math.random();
  if(r<.07)setE(k,h.id,{st:"skip",note:i%5?null:"Rest day",dm:1});
  else if(r<.5+j*.07+(i<60?.15:0)){const hr=[7,8,12,18,21][(j+(Math.random()*2|0))%5],tm=String(hr).padStart(2,"0")+":"+String(Math.random()*60|0).padStart(2,"0");
   setE(k,h.id,{st:"done",v:h.type==="num"||h.type==="dur"?h.target:null,tm,note:Math.random()<.06?notes[Math.random()*4|0]:null,dm:1})}})}save();render()}
const demoN=()=>{let n=0;Object.keys(S.logs).forEach(d=>Object.keys(S.logs[d]).forEach(id=>{const e=S.logs[d][id];if(e&&typeof e==="object"&&e.dm)n++}));return n};
function fixSince(){S.habits.forEach(h=>{let first=null;Object.keys(S.logs).sort().some(d=>{if(S.logs[d][h.id]){first=d;return true}});
 let s=h.dsince||h.created||first||TODAY;if(first&&first<s)s=first;h.since=s;delete h.dsince})}
function revokeDemoAch(){if(!S.ach)return;let st;try{st=achStats()}catch(e){return}
 const M=["chk","str","perf","act","run","cat","early","late","wknd","note","rest"];
 AL.forEach(a=>{if(M.includes(a.m)&&S.ach[a.id]&&st[a.m]<a.t)delete S.ach[a.id]});
 if(S.gt)GT.forEach(g=>{if(S.gt[g.id]&&!g.ok())delete S.gt[g.id]})}
async function clearDemo(){const n=demoN();
 if(n){if(!await uiConfirm("Remove the "+n+" sample check-ins? Achievements and titles that only the sample data unlocked are removed too. Anything you logged yourself stays.",{ok:"Remove",title:"Remove sample data?"}))return;
  Object.keys(S.logs).forEach(d=>{Object.keys(S.logs[d]).forEach(id=>{const e=S.logs[d][id];if(e&&typeof e==="object"&&e.dm)delete S.logs[d][id]});if(!Object.keys(S.logs[d]).length)delete S.logs[d]});
  fixSince();revokeDemoAch();save();render();return}
 if(!Object.keys(S.logs).length){await uiAsk({title:"Nothing to remove",msg:"There are no check-ins to remove.",ok:"OK",cancel:false});return}
 if(!await uiConfirm("No tagged sample data was found. Sample data filled in by an older version cannot be told apart from your own. Remove ALL check-ins for every habit? Achievements and titles earned from check-ins are removed too. Your habits stay, but this cannot be undone."))return;
 S.logs={};S.habits.forEach(h=>{h.since=TODAY;delete h.dsince});dropFocus();revokeDemoAch();save();render()}
/* v7 behaviour */
const leftToday=()=>{const r=dayStats(TODAY);return Math.max(0,r[1]-r[0])};
function drawTBadge(){const nb=document.querySelector('.nav[data-v="tasks"]');if(!nb)return;const bd=nb.querySelector(".bdg");if(!bd)return;
 const now=dk(new Date()),lim=dk(addD(new Date(),UI.tbd)),L=UI.tbadge?S.tasks.filter(t=>t.col!=="done"&&!t.park&&t.due&&t.due<=lim):[],n=L.length,od=L.filter(t=>t.due<now).length,t=n>99?"99+":String(n);
 bd.hidden=!n;bd.textContent=t;bd.classList.toggle("soon",!od);
 const d=n?(od?od+" overdue, "+(n-od)+" due soon":n+" due soon"):"";
 nb.dataset.tip=NAV.tasks[1]+(n?" · "+d:"");nb.setAttribute("aria-label",NAV.tasks[1]+(n?", "+d:""))}
function drawBadge(){drawTBadge();const nb=document.querySelector('.nav[data-v="dash"]');if(!nb)return;const bd=nb.querySelector(".bdg"),n=UI.badge?leftToday():0,t=n>99?"99+":String(n);bd.hidden=!n;bd.textContent=t;nb.dataset.tip=NAV.dash[1]+(n?" · "+t+" left today":"");nb.setAttribute("aria-label",NAV.dash[1]+(n?", "+n+" habit"+(n===1?"":"s")+" left today":""))}
$("#ubdg").onchange=e=>{UI.badge=e.target.checked;saveUI();drawBadge()};
$("#usdt").onchange=e=>{UI.sdt=e.target.checked;saveUI();applyUI()};
$("#utbdg").onchange=e=>{UI.tbadge=e.target.checked;saveUI();syncUI();drawBadge()};
$("#utbd").oninput=e=>{UI.tbd=+e.target.value;saveUI();syncUI();drawBadge()};
