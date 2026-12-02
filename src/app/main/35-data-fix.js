/* ===== Settings > Data fixes (phase 8.6b) =====
   The storage meter measured localStorage against a 5 MB limit. Data now lives in IndexedDB, so it
   reports the browser's real usage and quota. The GIF line now covers all stored pictures. */
async function dataMeter(){var m=document.getElementById("dmeter"),ml=document.getElementById("dmeterl");if(!m||!ml)return;
 try{var es=navigator.storage&&navigator.storage.estimate?await navigator.storage.estimate():null;if(!es||!es.quota){ml.textContent="This browser doesn’t report how much storage is left.";return}
  var pc=Math.min(100,es.usage/es.quota*100),fb=function(n){return n<1048576?Math.max(1,Math.round(n/1024))+" KB":n<1073741824?(n/1048576).toFixed(n<10485760?1:0)+" MB":(n/1073741824).toFixed(1)+" GB"};
  m.className="meter"+(pc>=90?" full":pc>=70?" hi":"");m.firstElementChild.style.width=Math.max(2,pc).toFixed(1)+"%";
  var pers=false;try{pers=navigator.storage.persisted?await navigator.storage.persisted():false}catch(e){}
  ml.textContent="About "+fb(es.usage)+" used, "+fb(Math.max(0,es.quota-es.usage))+" available ("+(pc<1?"under 1":Math.round(pc))+"%)."+(pers?" Protected from automatic clean-up.":"")+(pc>=70?" Getting full: export a backup and free up picture space.":"");
  m.setAttribute("aria-label",Math.round(pc)+"% of browser storage used")}catch(e){ml.textContent="Couldn’t check storage."}}
(function(){var d=document.getElementById("udlg");if(d){var run=function(){setTimeout(function(){dataMeter();try{gifStat()}catch(e){}},120)};d.addEventListener("toggle",run);d.addEventListener("click",run);d.addEventListener("change",run)}})();
var _gifStat0=gifStat;gifStat=async function(){await _gifStat0();var e=document.getElementById("gifst");if(e)e.textContent=e.textContent.replace(/^GIF storage: (\d+) file(s?)/,function(_,n,s){return"Stored pictures: "+n+" file"+s}).replace(/^GIF storage:/,"Stored pictures:").replace(", 0.0 MB",", under 0.1 MB")};
/* after importing a backup: say what came in, with the theme note folded into the same message */
function impSummary(){var n=function(o){return Array.isArray(o)?o.length:o&&typeof o==="object"?Object.keys(o).length:0},l=function(c,a,b){return c+" "+(c===1?a:b)};
 var parts=[l(n(S.habits),"habit","habits"),l(n(S.tasks),"task","tasks"),l(n(S.journal),"journal entry","journal entries")];if(n(S.goals))parts.push(l(n(S.goals),"goal","goals"));if(n(S.notes))parts.push(l(n(S.notes),"note","notes"));
 return"Your backup is restored: "+parts.join(", ")+"."+(stNote?"\n\n"+stNote:"")}
/* Google Sheets sync was removed: forget its leftover settings on this device */
try{["streaks-sync","streaks-sync-rt","streaks-pre-sync","streaks-device-id"].forEach(function(k){localStorage.removeItem(k)})}catch(e){}
/* Clean-up of unused pictures must wait until the real data has loaded. Before that, S can be the
   empty start-up state (IndexedDB-only installs) or an older copy, and clean-up would delete pictures
   that are still in use. */
var _gifGC0=gifGC;gifGC=async function(manual){var n=0;while(typeof ST!=="undefined"&&!ST.ready&&n<200){await new Promise(function(r){setTimeout(r,50)});n++}if(typeof ST!=="undefined"&&!ST.ready)return 0;return _gifGC0(manual)};
