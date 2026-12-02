/* ===== Timers, unified + a better focus mode (phase 8.5) =====
   - One "Timers" tab holds Pomodoros and plain countdowns together; "New timer" first asks which kind.
   - Focus mode is an immersive screen: phase-coloured backdrop, a big glowing ring, the time in large
     tabular numbers, Pomodoro rounds as dots, one big play/pause button with icon controls around it,
     your buddy keeping you company (studying during focus, napping on breaks), Zen mode that hides
     everything but the time, full screen, the screen kept awake while it runs, and keyboard shortcuts
     (Space start/pause, Z zen, F full screen, Esc back). */
(function(){var i=TMT.findIndex(function(x){return x[0]==="cd"});if(i>=0)TMT.splice(i,1);var p=TMT.find(function(x){return x[0]==="pomo"});if(p){p[1]="Timers";p[2]="tmglass"}})();
if(typeof tmTab!=="undefined"&&tmTab==="cd")tmTab="pomo";
var _vTimer0=vTimer;
vTimer=function(){if(tmTab==="cd")tmTab="pomo";if(tmFocus||tmTab==="lib")return _vTimer0();
 var cards=S.timers.slice().sort(function(a,b){var r=function(t){var s=tmState(t);return s==="run"?0:s==="pause"?1:s==="done"?2:3};return r(a)-r(b)}).map(tmCard).join("");
 return tmTabs()+head("Timers","Pomodoros for focus rounds with breaks, timers for simple countdowns. Link either to a duration habit to log your minutes"+(plug("tasks")?", or to a task to check it off.":"."))+`<div class="tmg"><button type="button" class="tmadd" data-tact="new">${sv("plus",26,2)}<span>New timer</span></button>${cards}</div>`};
/* "New timer": ask which kind first */
function tmKindAsk(){var d=document.getElementById("tmkdlg");if(!d){d=document.createElement("dialog");d.id="tmkdlg";d.className="dlg tmkd";document.body.appendChild(d);
  d.addEventListener("click",function(e){if(e.target===d){d.close();return}var b=e.target.closest("[data-tmk]");if(!b)return;var k=b.dataset.tmk;d.close();if(k!=="x")openTm(null,k)})}
 d.innerHTML=`<h2>What do you want to start?</h2><div class="tmkg"><button type="button" class="tmkc pomo" data-tmk="pomo"><span class="tmki">${sv("tmpomo",30,2.2)}</span><b>Pomodoro</b><small>Focus rounds with short and long breaks. Good for study and deep work.</small><span class="tmkx">25 / 5 / 15 min</span></button><button type="button" class="tmkc cd" data-tmk="cd"><span class="tmki">${sv("tmglass",30,2.2)}</span><b>Timer</b><small>One simple countdown. Good for chores, cooking, workouts.</small><span class="tmkx">Any length</span></button></div><div class="row" style="justify-content:flex-end;margin-top:14px"><button type="button" class="btn ghost" data-tmk="x">Cancel</button></div>`;
 d.showModal();var f=d.querySelector(".tmkc");if(f)f.focus()}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-tact="new"]');if(!b||b.dataset.k)return;e.preventDefault();e.stopImmediatePropagation();tmKindAsk()},true);
/* ===== focus mode ===== */
var fmZen=false;try{fmZen=localStorage.getItem("mellodii-fmzen")==="1"}catch(e){}
var FMI={play:'<svg viewBox="0 0 24 24" width="34" height="34"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>',
 pause:'<svg viewBox="0 0 24 24" width="34" height="34"><rect x="6" y="5" width="4.5" height="14" rx="1.6" fill="currentColor"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.6" fill="currentColor"/></svg>',
 reset:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>',
 skip:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 6.2v11.6a1 1 0 0 0 1.6.8l7.6-5.8a1 1 0 0 0 0-1.6L6.6 5.4A1 1 0 0 0 5 6.2z"/><rect x="16" y="5" width="3" height="14" rx="1.2"/></svg>',
 snd:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
 edit:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
 full:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
 zen:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/></svg>',
 log:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 back:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>'};
function fmBuddy(ph,st){if(!plug("pet")||typeof petInfo!=="function")return"";try{var I=petInfo();if(I.stage[0]==="egg")return"";var f=st==="run"?(ph==="focus"?"happy":"sleep"):st==="done"?"joy":"ok";var J=Object.assign({},I,{face:f});
  return`<div class="fmbud" title="${esc(I.p.name)} is keeping you company">${petSVG(J,{sz:72})}<span>${st==="run"?(ph==="focus"?esc(I.p.name)+" is focusing with you":esc(I.p.name)+" is resting too"):st==="done"?"Nice work!":esc(I.p.name)+" is ready when you are"}</span></div>`}catch(e){return""}}
vTmFocus=function(t){var st=tmState(t),r=TM[t.id],ph=tmPh(t),pm=t.mode==="pomo",L=tmLink(t),l=tmLeft(t),tot=tmPhSec(t,ph),frac=tot?Math.max(0,Math.min(1,l/tot)):0,acc=tmAcc(t),ok=!!L&&L.k!=="x",rd=r?r.round:0,v=pm?t.pomo.v:0,
  txt=tmFmt(l),lab=st==="done"?"Time’s up":pm?PH[ph]:"Countdown",id=t.id,stl={idle:"Ready",run:"Running",pause:"Paused",done:"Finished"}[st];
 var big=st==="run"?`<button type="button" class="fmplay on" data-tact="pause" data-tid="${id}" aria-label="Pause">${FMI.pause}</button>`:
  st==="done"?`<button type="button" class="fmplay" data-tact="${ok?"log":"restart"}" data-tid="${id}" aria-label="${ok?"Log session":"Run again"}">${ok?FMI.log:FMI.reset}</button>`:
  `<button type="button" class="fmplay" data-tact="start" data-tid="${id}" aria-label="${st==="pause"?"Resume":"Start"}">${FMI.play}</button>`;
 var ib=function(a,ic,l,x){return`<button type="button" class="fmib${x||""}" data-tact="${a}" data-tid="${id}" aria-label="${l}" title="${l}">${ic}<span>${l}</span></button>`};
 var left=(st!=="idle"?ib("reset",FMI.reset,"Reset"):"")+(st==="done"&&ok?ib("restart",FMI.reset,"Run again"):"")+(ok&&st!=="done"&&st!=="idle"&&acc>=1?ib("log",FMI.log,"Stop & log"):"");
 var right=(pm&&st!=="idle"&&st!=="done"?ib("skip",FMI.skip,"Skip"):"")+ib("snd",FMI.snd,"Sound");
 var dots=pm?`<div class="fmdots" aria-label="Round ${rd%v+1} of ${v}">${Array.from({length:v},function(_,i){var dn=ph==="focus"?rd%v:(rd%v||v),done=i<dn,cur=ph==="focus"&&i===rd%v;return`<i class="${done?"d":""}${cur?" c":""}"></i>`}).join("")}</div>`:"";
 var link=t.link&&!tmHid(t)?`<div class="fmlink">${L&&L.k==="h"?`<span class="fmli" style="--gc:${esc(L.o.color||"var(--acc)")}">${icon(L.o.icon,20)}</span>`:`<span class="fmli">${sv("check",16,3)}</span>`}<span>${ok?(L.k==="h"?"Habit · ":"Task · ")+esc(L.name):"Linked item is missing"}</span></div>`:"";
 var trk=(pm||ok)&&st!=="idle"?`<div class="fmacc">Focused <b data-tmt="${id}">${tmFmt(acc)}</b>${rd?` · ${rd} round${rd>1?"s":""}`:""}</div>`:"";
 return`<div class="tmfo fm2 ph-${st==="done"?"done":ph} st-${st}${fmZen?" zen":""}" role="region" aria-label="Focus mode: ${esc(t.name)}">
  <div class="fmbg" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>
  <div class="fmtop"><button type="button" class="fmback" data-tact="back">${FMI.back}<span>Timers</span></button><div class="fmname"><b>${esc(t.name)}</b><small>${pm?"Pomodoro · "+t.pomo.w+"/"+t.pomo.b+"/"+t.pomo.g:"Timer · "+tmDur(t.sec)}</small></div><div class="fmtools"><button type="button" class="fmtb${fmZen?" on":""}" data-fm="zen" aria-pressed="${fmZen}" title="Zen mode (Z)">${FMI.zen}</button><button type="button" class="fmtb" data-fm="full" title="Full screen (F)">${FMI.full}</button><button type="button" class="fmtb" data-tact="edit" data-tid="${id}" title="Edit">${FMI.edit}</button></div></div>
  <div class="fmmid"><div class="fmph"><span class="fmpill">${esc(lab)}</span><span class="fmst">${stl}</span></div>
   <div class="fmring">${tmRingSvg(id,frac,lab+", "+txt)}<div class="fmtime${txt.length>5?" sm":""}" data-tmc="${id}" aria-live="off">${txt}</div></div>
   ${dots}${trk}
   <div class="fmctl"><div class="fmside">${left}</div>${big}<div class="fmside">${right}</div></div>
   ${link}${tmGoalCards(t,L,acc)}</div>
  ${fmBuddy(ph,st)}
  <div class="fmkeys" aria-hidden="true"><span><kbd>Space</kbd> start / pause</span><span><kbd>Z</kbd> zen</span><span><kbd>F</kbd> full screen</span><span><kbd>Esc</kbd> back</span></div></div>`};
function fmFull(){var el=document.querySelector(".fm2")||document.documentElement;try{if(document.fullscreenElement)document.exitFullscreen();else(document.documentElement.requestFullscreen||function(){}).call(document.documentElement)}catch(e){}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-fm]");if(!b)return;if(b.dataset.fm==="zen"){fmZen=!fmZen;try{localStorage.setItem("mellodii-fmzen",fmZen?"1":"0")}catch(x){}var o=document.querySelector(".fm2");if(o){o.classList.toggle("zen",fmZen);b.classList.toggle("on",fmZen);b.setAttribute("aria-pressed",fmZen)}}else if(b.dataset.fm==="full")fmFull()});
document.addEventListener("keydown",function(e){if(view!=="timer"||!tmFocus||document.querySelector("dialog[open]"))return;var tg=e.target;if(tg&&(tg.tagName==="INPUT"||tg.tagName==="TEXTAREA"||tg.isContentEditable))return;
 if(e.key===" "||e.code==="Space"){var b=document.querySelector(".fm2 .fmplay");if(b){e.preventDefault();b.click()}}
 else if(e.key==="z"||e.key==="Z"){var z=document.querySelector('.fm2 [data-fm="zen"]');if(z){e.preventDefault();z.click()}}
 else if(e.key==="f"||e.key==="F"){e.preventDefault();fmFull()}});
/* keep the screen awake while a focus-mode timer is running */
var fmLock=null;function fmWake(){var want=view==="timer"&&tmFocus&&document.querySelector(".fm2.st-run")&&document.visibilityState==="visible";
 if(want&&!fmLock&&navigator.wakeLock){navigator.wakeLock.request("screen").then(function(l){fmLock=l;l.addEventListener("release",function(){fmLock=null})}).catch(function(){})}
 else if(!want&&fmLock){try{fmLock.release()}catch(e){}fmLock=null}}
var _renderFM=render;render=function(){var r=_renderFM.apply(this,arguments);try{document.body.classList.toggle("fmon",view==="timer"&&!!tmFocus);fmWake();if(!(view==="timer"&&tmFocus)&&document.fullscreenElement)document.exitFullscreen()}catch(e){}return r};
document.addEventListener("visibilitychange",fmWake);
