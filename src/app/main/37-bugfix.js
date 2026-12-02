/* ===== Bug fixes found in the phase 8.9 sweep ===== */
/* 1. Opening the Journal without a chosen day (Guide links, Get started tasks) fell back to the newest
      notebook item, often a pinned note. Open today's journal entry instead. */
var _wAlias0=wAlias;wAlias=function(v){if(v==="journal"&&!jd){try{jd=jlatest(TODAY)||jnew(TODAY)}catch(e){}}return _wAlias0(v)};
/* 2. Many achievements unlocking at once (sample data, an import, a restore) stacked a popup each and
      covered the whole screen. Show up to 3 (2 on phones), then one "+N more" popup that opens Achievements. */
achToast=function(){var box=$("#atoast");if(!box){box=document.createElement("div");box.id="atoast";box.setAttribute("role","status");box.setAttribute("aria-live","polite");document.body.appendChild(box)}
 var items=atq.splice(0),live=[].filter.call(box.children,function(x){return!x.classList.contains("tout")&&!x.classList.contains("amore")}).length,room=Math.max(0,(innerWidth<600?2:3)-live);
 items.slice(0,room).forEach(function(a){var b=document.createElement("button");b.type="button";b.innerHTML=`<span class="ai">${sv(a.ic,20)}</span><span><b>${a.h||"Achievement unlocked"}</b>${esc(a.n)}<small>${esc(a.d)}</small>${a.h?"":"<small>Title earned: "+esc(a.n)+". Equip it in your profile</small>"}</span>`;
  var gone=function(){toastOut(b)};b.onclick=function(){gone();view="ach";render()};var m=box.querySelector(".amore");if(m)box.insertBefore(b,m);else box.appendChild(b);setTimeout(gone,5000)});
 var rest=items.length-Math.min(room,items.length);if(rest>0){var m=box.querySelector(".amore:not(.tout)");if(!m){m=document.createElement("button");m.type="button";m.className="amore";m.dataset.n="0";m.onclick=function(){toastOut(m);view="ach";render()};box.appendChild(m)}
  var n=(+m.dataset.n||0)+rest;m.dataset.n=n;m.innerHTML=`<span class="ai">${sv("trophy",20)}</span><span><b>+${n} more unlocked</b>Tap to see them all<small>Achievements and titles</small></span>`;clearTimeout(m._t);m._t=setTimeout(function(){toastOut(m)},6000)}};
/* 3. Pairing while offline showed a QR code and a countdown that could never work. Say it needs internet,
      hide the code, and offer Try again. */
function prOffline(mode){prShow(`<div class="proff">${sv("bolt",30,2.4)}<h3>You’re offline</h3><p>Pairing needs both devices online for a moment, to find each other. Your data still works offline as usual.</p><button type="button" class="btn" data-prx="${mode}">Try again</button></div>`)}
var _prSend0=prSend,_prRecv0=prRecv;
prSend=function(){if(navigator.onLine===false)return prOffline("send");return _prSend0.apply(this,arguments)};
prRecv=function(){if(navigator.onLine===false)return prOffline("recv");return _prRecv0.apply(this,arguments)};
var _prStatus0=prStatus;prStatus=function(t,cls){_prStatus0(t,cls);if(cls==="bad"&&/matchmaking server/.test(t||"")){var d=document.getElementById("pairdlg");if(!d)return;var q=d.querySelector(".prqr");if(q)q.style.display="none";var c=d.querySelector(".prcam,video");if(c)c.style.display="none";
 if(!d.querySelector("[data-prx]")){var s=d.querySelector(".prs");if(s){var b=document.createElement("button");b.type="button";b.className="btn sm";b.style.marginTop="10px";b.dataset.prx=PR.mode||"send";b.textContent="Try again";s.after(b)}}
 try{clearInterval(PR.timer);if(PR.peer)PR.peer.destroy();PR.peer=null}catch(e){}}};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-prx]");if(!b)return;b.dataset.prx==="recv"?prRecv():prSend()});
