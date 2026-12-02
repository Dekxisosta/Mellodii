/* ===== Demo data and nav badges ===== */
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
