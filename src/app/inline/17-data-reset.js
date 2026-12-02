/* Data resets: typed-phrase confirm, then wipe to empty (never re-seeds the sample habits) */
(()=>{
const FRESH=()=>({habits:[],logs:{},journal:{},stickers:[]});
const stopTimers=()=>{TM={};if(tmi){clearInterval(tmi);tmi=null}try{localStorage.removeItem("streaks-tm")}catch(e){}};
const dropFocus=()=>{foc=null;dieA=[0,0];try{localStorage.removeItem("streaks-focus")}catch(e){}};
const unlink=p=>S.timers.forEach(t=>{if(typeof t.link==="string"&&t.link.startsWith(p))t.link=""});
const RS=[
 {id:"habits",t:"Habit progress",d:"Clears every check-in, streak, note and skip, and restarts each habit from today. Your habits stay.",
  fn(){S.logs={};S.habits.forEach(h=>{h.since=TODAY});dropFocus()}},
 {id:"allhabits",t:"All habits",d:"Deletes every habit together with its progress. Goals and timers linked to them are unlinked.",
  fn(){S.habits=[];S.logs={};S.goals.forEach(g=>{g.hids=[]});unlink("h:");dropFocus()}},
 {id:"tasks",t:"Tasks",d:"Deletes every task on the board. Goals and timers linked to them are unlinked.",
  fn(){S.tasks=[];S.goals.forEach(g=>{g.tids=[];g.cleared=0});unlink("t:");delete S.fsHide}},
 {id:"goals",t:"Goals",d:"Deletes every goal and its milestones. Linked habits and tasks are kept.",
  fn(){S.goals=[]}},
 {id:"journal",t:"Journal",d:"Deletes every journal entry, mood and monthly review.",
  fn(){S.journal={};S.retro={}}},
 {id:"notes",t:"Notes",d:"Deletes every note and restores the default note categories.",
  fn(){S.notes=[];delete S.ncats}},
 {id:"timers",t:"Timers",d:"Deletes every timer and stops any that are running. Timer sounds are kept.",
  fn(){S.timers=[];stopTimers()}},
 {id:"calendar",t:"Countdowns and timetable",d:"Deletes every countdown and clears the weekly schedule.",
  fn(){S.cds=[];S.wk=normWk({})}},
 {id:"stickers",t:"Stickers",d:"Deletes every sticker, category and recently deleted item. Anything using one falls back to a default icon.",
  fn(){S.stickers=[];S.trash=[];S.scats=[];S.favSt=[];const bad=v=>typeof v==="string"&&v.startsWith("s:");
   S.habits.forEach(h=>{if(bad(h.icon))h.icon="i:drop"});S.goals.forEach(g=>{if(bad(g.icon))g.icon="i:flag"});
   Object.values(S.journal).forEach(j=>{if(Array.isArray(j.st))j.st=j.st.filter(v=>!bad(v))})}},
 {id:"achievements",t:"Achievements",d:"Clears unlock dates. Anything your current data still qualifies for unlocks again.",
  fn(){delete S.ach}},
 {id:"profile",t:"Profile",d:"Clears your name, picture, cover, frame and titles. The confirm phrase then uses “mellodii”.",
  fn(){S.profile={name:"",pic:""}}},
 {id:"buddy",t:"Buddy",d:"Resets your buddy to a fresh egg: its name, everything bought in the Buddy shop, and what it ate and played today. Coins are worked out from your history again.",
  fn(){delete S.pet}},
 {id:"everything",t:"Everything",d:"Erases all of the above and the preferences saved with your data. Display settings are kept; use Reset look at the bottom of Settings for those.",
  fn(){S=FRESH();stopTimers();dropFocus();["streaks-hcat","streaks-tmtab","streaks-dtab","streaks-cdtab","streaks-itab","streaks-calm","streaks-calv","streaks-gs-hide","streaks-welcomed"].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}})}}
];
const nrm=x=>String(x).trim().toLowerCase();
function uiType(o){const run=()=>new Promise(res=>{let d=document.getElementById("rsdlg");
 if(!d){d=document.createElement("dialog");d.className="dlg";d.id="rsdlg";d.setAttribute("aria-labelledby","rst");d.setAttribute("aria-describedby","rsm");document.body.appendChild(d)}
 d.innerHTML=`<h2 id="rst">${esc(o.title)}</h2><p class="uim" id="rsm">${esc(o.msg)}</p><label for="rsi">Type <span class="rsc">${esc(o.phrase)}</span> to confirm</label><input type="text" id="rsi" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-describedby="rsm"><div class="uia"><button type="button" class="btn ghost" data-u="0">Cancel</button><button type="button" class="btn uidng" data-u="1" disabled>${esc(o.ok)}</button></div>`;
 const inp=d.querySelector("#rsi"),go=d.querySelector('[data-u="1"]'),want=nrm(o.phrase);let val=false;
 inp.oninput=()=>{go.disabled=nrm(inp.value)!==want};
 inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();if(!go.disabled){val=true;d.close()}}};
 d.onclick=e=>{const b=e.target.closest&&e.target.closest("[data-u]");if(b&&!b.disabled){val=b.dataset.u==="1";d.close()}};
 d.onclose=()=>{d.onclose=null;res(val)};
 d.showModal();inp.focus()});
 const p=uiTail.then(run);uiTail=p.catch(()=>{});return p}
async function doReset(id){const r=RS.find(x=>x.id===id);if(!r)return;
 const nm=((S.profile&&S.profile.name)||"").trim(),phrase=(nm||"mellodii")+"/"+(id==="habits"?"habits":id);
 const ok=await uiType({title:"Reset "+r.t.toLowerCase()+"?",msg:r.d+"\n\nThis cannot be undone.",phrase,ok:"Reset"});
 if(!ok)return;
 r.fn();migrate();edit=null;save();render();gifGC(false);
 uiAlert(r.t+" reset.","Reset complete")}
$("#rsl").innerHTML=RS.map(r=>`<div class="rsr"><div><b>${esc(r.t)}</b><small>${esc(r.d)}</small></div><button type="button" class="btn ghost sm" data-rs="${r.id}">Reset…</button></div>`).join("");
$("#rsl").onclick=e=>{const b=e.target.closest("[data-rs]");if(b)doReset(b.dataset.rs)};
})();

/* ---- habit and goal packs ---- */
var pkMsg={},pkMk=false,PKW=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
var PACKS=(function(){
 var hb=function(name,icon,color,cat,diff,type,target,unit,sc){return{name:name,icon:"i:"+icon,color:color,cat:cat,diff:diff,type:type,target:target,unit:unit||"",sched:sc||{t:"daily"}}},
  gl=function(name,why,icon,color,hn,ms){return{name:name,why:why,icon:"i:"+icon,color:color,hn:hn,ms:ms||[]}},
  WD={t:"weekdays"};
 return[
 {id:"morning",name:"Morning routine",desc:"Start the day on your own terms.",icon:"i:sun",color:"#e59a1e",
  habits:[hb("Drink a glass of water","drop","#2a9fd6","Health","easy","check",1),hb("Make the bed","bed","#4f5bd5","Personal","easy","check",1),hb("Stretch","yoga","#2fa37a","Health","easy","dur",10),hb("Plan the day","pen","#9b5de5","Productivity","easy","check",1)],
  goals:[gl("Own my mornings","A calm start makes the rest of the day easier.","sun","#e59a1e",["Drink a glass of water","Make the bed","Stretch","Plan the day"],["Two weeks in a row","A full month"])]},
 {id:"fitness",name:"Get active",desc:"Move more, drink water and rest well.",icon:"i:dumbbell",color:"#e0527a",
  habits:[hb("Workout","dumbbell","#e0527a","Health","challenging","check",1,"",{t:"days",days:[1,3,5]}),hb("Walk","shoe","#2fa37a","Health","moderate","num",6000,"steps"),hb("Drink water","drop","#2a9fd6","Health","easy","num",8,"glasses"),hb("Lights out by 11 pm","bed","#4f5bd5","Health","moderate","yn",1)],
  goals:[gl("Get stronger","Energy and strength to do the things I enjoy.","dumbbell","#e0527a",["Workout","Walk","Drink water","Lights out by 11 pm"],["First full week","Four weeks straight","Twelve weeks straight"])]},
 {id:"study",name:"Study & learning",desc:"Steady reading and practice instead of cramming.",icon:"i:book",color:"#9b5de5",
  habits:[hb("Read","book","#9b5de5","Learning","moderate","dur",20,"",WD),hb("Study session","cap","#4f5bd5","Learning","challenging","dur",45,"",WD),hb("Review notes","bookmark","#e59a1e","Learning","easy","check",1,"",WD),hb("Practice a language","globe","#2a9fd6","Learning","easy","dur",15)],
  goals:[gl("Finish my course","Small sessions add up to real progress.","cap","#9b5de5",["Read","Study session","Review notes"],["Finish the first module","Halfway point","Final review"]),gl("Learn a language","Be able to hold a short conversation.","globe","#2a9fd6",["Practice a language"],["Learn the first 100 words","Have a 5 minute chat"])]},
 {id:"calm",name:"Mindful & calm",desc:"Check in with yourself every day.",icon:"i:leaf",color:"#2fa37a",
  habits:[hb("Meditate","leaf","#2fa37a","Personal","easy","yn",1),hb("Write in my journal","pen","#9b5de5","Personal","easy","check",1),hb("Write down 3 good things","sparkles","#e59a1e","Personal","easy","check",1),hb("Screen-free hour","moon","#4f5bd5","Personal","moderate","yn",1)],
  goals:[gl("Feel calmer","Slow down and notice what is going well.","heart","#2fa37a",["Meditate","Write in my journal","Write down 3 good things","Screen-free hour"],["Seven days in a row","A month of check-ins"])]},
 {id:"creative",name:"Creative practice",desc:"Make something small, often.",icon:"i:palette",color:"#9b5de5",
  habits:[hb("Draw or make something","brush","#9b5de5","Creative","moderate","dur",20),hb("Write 200 words","pen","#4f5bd5","Creative","moderate","num",200,"words"),hb("Share my work","sparkles","#e0527a","Creative","challenging","check",1,"",{t:"days",days:[0]})],
  goals:[gl("Make something every week","Finish small things and put them out there.","palette","#9b5de5",["Draw or make something","Write 200 words","Share my work"],["Finish a first piece","Share five pieces"])]},
 {id:"focus",name:"Focus & productivity",desc:"Protect deep work and keep the loose ends tidy.",icon:"i:target",color:"#4f5bd5",
  habits:[hb("Deep work block","target","#4f5bd5","Productivity","challenging","dur",90,"",WD),hb("Clear the inbox","mail","#2a9fd6","Productivity","easy","check",1,"",WD),hb("Tidy my desk","home","#2fa37a","Productivity","easy","check",1,"",WD),hb("Weekly review","clock","#e59a1e","Productivity","moderate","check",1,"",{t:"days",days:[0]})],
  goals:[gl("Ship what matters","Spend my best hours on the work that counts.","target","#4f5bd5",["Deep work block","Clear the inbox","Tidy my desk","Weekly review"],["Four focused weeks","Finish the big project"])]},
 {id:"eating",name:"Eat well",desc:"Simple food habits, no strict rules.",icon:"i:apple",color:"#2fa37a",
  habits:[hb("Eat vegetables","apple","#2fa37a","Health","easy","num",3,"servings"),hb("Cook at home","utensils","#e59a1e","Health","moderate","check",1),hb("Skip sugary drinks","drop","#2a9fd6","Health","moderate","yn",1),hb("Drink water","drop","#2a9fd6","Health","easy","num",8,"glasses")],
  goals:[gl("Build easy food habits","Feel good and keep it simple.","apple","#2fa37a",["Eat vegetables","Cook at home","Skip sugary drinks","Drink water"],["A full week","Four weeks"])]}
 ]})();
function pkCustom(){return Array.isArray(S.packs)?S.packs:(S.packs=[])}
function pkFind(id){return PACKS.concat(pkCustom()).filter(function(p){return p.id===id})[0]}
function pkWhen(h){var sc=h.sched||{t:"daily"},w=sc.t==="weekdays"?"Weekdays":sc.t==="weekends"?"Weekends":sc.t==="days"?(sc.days||[]).map(function(d){return PKW[d]}).join(" "):sc.t==="every"?"Every "+(sc.n||2)+" days":"Daily",
 t=h.type==="dur"?h.target+" min":h.type==="num"?h.target+(h.unit?" "+h.unit:""):"";return w+(t?" · "+t:"")}
function fxSettings(){var on=plug("tasks"),d=function(e,v){if(e)e.style.display=v?"":"none"},g=function(i){return document.getElementById(i)};
 var b=g("utbdg");if(b){d(b.closest("label"),on);var r=g("utbd"),v=g("utbdv");d(r,on);d(v&&v.closest("label"),on);var p=r&&r.nextElementSibling;if(p&&p.matches("p"))d(p,on)}
 var c=g("adCap");if(c){var cl=c.closest("label");d(cl,on);var cp=cl&&cl.nextElementSibling;if(cp&&cp.matches("p"))d(cp,on)}
 var a=g("sec-adhd"),ap=a&&a.querySelector("p.mini");if(ap)ap.textContent=on?"Everything here is optional and off by default, apart from the capture button. Tasks also has its own ADHD mode with one task at a time and short sprints.":"Everything here is optional and off by default."}
function pkLabels(){fxSettings();var on=plug("goals"),sc=el0("sec-packs"),nb=document.querySelector('[data-sec="sec-packs"]'),h=sc&&sc.querySelector("h3"),pp=h&&h.nextElementSibling;if(nb){var nt=nb.querySelector(".tt");(nt||nb).textContent=on?"Habit & goal packs":"Habit packs"}if(h)h.textContent=on?"Habit & goal packs":"Habit packs";if(pp&&pp.matches("p"))pp.textContent=on?"Ready-made bundles of habits and goals. Open a pack, untick anything you do not want, then add it. Habits or goals you already have with the same name are skipped, and each goal is linked to the habits that came with it. You can also turn your own habits and goals into a pack.":"Ready-made bundles of habits. Open a pack, untick anything you do not want, then add it. Habits you already have with the same name are skipped. You can also turn your own habits into a pack."}
function el0(i){return document.getElementById(i)}
function pkCard(p,custom){var hs=p.habits||[],gs=plug("goals")?(p.goals||[]):[],id=esc(p.id);
 return'<div class="pkc" data-pk="'+id+'"><div class="pkh"><span class="pki" style="--pc:'+esc(p.color||"#4f5bd5")+'">'+icon(p.icon||"i:star",20)+'</span><div class="pkt"><b>'+esc(p.name)+'</b><span class="mini" style="padding:0">'+esc(p.desc||"")+'</span></div><div class="row" style="gap:6px;flex:none">'+(custom?'<button type="button" class="btn ghost sm" data-pkdel="'+id+'">Delete</button>':"")+'<button type="button" class="btn sm" data-pkadd="'+id+'">Add selected</button></div></div>'+
 '<details class="pkd"><summary>'+hs.length+" habit"+(hs.length===1?"":"s")+(gs.length?" and "+gs.length+" goal"+(gs.length===1?"":"s"):"")+" inside</summary><div class=\"pkl\">"+
 hs.map(function(h,i){return'<label class="gp"><input type="checkbox" data-pkh="'+i+'" checked><span class="gic" style="color:'+esc(h.color)+'">'+icon(h.icon,16)+'</span><span class="gpn">'+esc(h.name)+"</span><small>"+esc(pkWhen(h))+"</small></label>"}).join("")+
 (gs.length?'<div class="pks">Goals</div>':"")+gs.map(function(g,i){return'<label class="gp"><input type="checkbox" data-pkg="'+i+'" checked><span class="gic" style="color:'+esc(g.color||"var(--acc)")+'">'+icon(g.icon||"i:flag",16)+'</span><span class="gpn">'+esc(g.name)+"</span><small>"+(g.ms||[]).length+" milestone"+((g.ms||[]).length===1?"":"s")+"</small></label>"}).join("")+
 "</div></details>"+(pkMsg[p.id]?'<p class="mini pkm" role="status">'+esc(pkMsg[p.id])+"</p>":"")+"</div>"}
function pkBuilder(){var H=S.habits.filter(function(h){return!h.archived}),G=plug("goals")?S.goals.filter(function(g){return g.status!=="archived"}):[];
 if(!pkMk)return'<div><button type="button" class="btn ghost" data-pkmk="1">Create a pack from my habits'+(plug("goals")?' and goals':'')+'</button></div>';
 if(!H.length&&!G.length)return'<div class="pkc"><p class="mini" style="padding:0 0 8px">Add some habits'+(plug("goals")?' or goals':'')+' first, then you can turn them into a pack.</p><button type="button" class="btn ghost sm" data-pkcx="1">Close</button></div>';
 return'<div class="pkc"><b>New pack</b><label for="pkn">Name</label><input type="text" id="pkn" maxlength="40" placeholder="e.g. My term routine"><label for="pkds">Description (optional)</label><input type="text" id="pkds" maxlength="100">'+
 (H.length?'<label>Habits to include</label><div class="pkl">'+H.map(function(h){return'<label class="gp"><input type="checkbox" data-mh="'+h.id+'" checked><span class="gic" style="color:'+esc(h.color)+'">'+icon(h.icon,16)+'</span><span class="gpn">'+esc(h.name)+"</span></label>"}).join("")+"</div>":"")+
 (G.length?'<label>Goals to include</label><div class="pkl">'+G.map(function(g){return'<label class="gp"><input type="checkbox" data-mg="'+g.id+'" checked><span class="gic" style="color:'+esc(g.color||"var(--acc)")+'">'+icon(g.icon||"i:flag",16)+'</span><span class="gpn">'+esc(g.name)+"</span></label>"}).join("")+"</div>":"")+
 '<p class="mini" style="padding:8px 0 0">'+(G.length?'Goals keep their milestones and their links to the habits you include. ':'')+'Progress and check-ins are not copied.</p><div class="row" style="margin-top:12px;justify-content:flex-end"><button type="button" class="btn ghost" data-pkcx="1">Cancel</button><button type="button" class="btn" data-pksave="1">Save pack</button></div></div>'}
function drawPacks(){var el=$("#packs");if(!el)return;pkLabels();var cu=pkCustom();
 el.innerHTML="<label>Starter packs</label>"+PACKS.map(function(p){return pkCard(p,false)}).join("")+(cu.length?"<label>Your packs</label>"+cu.map(function(p){return pkCard(p,true)}).join(""):"")+"<label>Make your own</label>"+pkBuilder()}
function pkAdd(p,card){var sh=[].map.call(card.querySelectorAll("[data-pkh]:checked"),function(x){return+x.dataset.pkh}),sg=[].map.call(card.querySelectorAll("[data-pkg]:checked"),function(x){return+x.dataset.pkg}),
 ids={},hm=0,hh=0,gm=0,gh=0,low=function(x){return String(x).trim().toLowerCase()};
 (p.habits||[]).forEach(function(h,i){var ex=S.habits.filter(function(x){return low(x.name)===low(h.name)})[0],on=sh.indexOf(i)>=0;
  if(ex){ids[h.name]=ex.id;if(on)hh++;return}
  if(!on)return;var o={id:uid(),name:h.name,icon:h.icon,color:h.color,cat:h.cat,diff:h.diff,type:h.type,target:h.target,unit:h.unit||"",sched:Object.assign({t:"daily",days:[1,2,3,4,5],n:2},h.sched,{start:TODAY}),since:TODAY,created:TODAY,mod:TODAY};
  S.habits.push(o);ids[h.name]=o.id;hm++});
 (p.goals||[]).forEach(function(g,i){if(sg.indexOf(i)<0)return;
  if(S.goals.some(function(x){return low(x.name)===low(g.name)})){gh++;return}
  S.goals.push({id:uid(),status:"active",start:TODAY,cleared:0,name:g.name,why:g.why||"",due:"",color:g.color||"#4f5bd5",icon:g.icon||"i:flag",hids:(g.hn||[]).map(function(n){return ids[n]}).filter(Boolean),tids:[],ms:(g.ms||[]).map(function(n){return{id:uid(),name:n,due:"",done:false,doneAt:""}})});gm++});
 var bits=[];if(hm)bits.push(hm+" habit"+(hm===1?"":"s"));if(gm)bits.push(gm+" goal"+(gm===1?"":"s"));
 var msg=bits.length?"Added "+bits.join(" and ")+".":"Nothing new to add.";if(hh+gh)msg+=" "+(hh+gh)+" already existed and "+(hh+gh===1?"was":"were")+" skipped.";
 pkMsg[p.id]=msg;if(hm||gm){save();render()}drawPacks()}
function pkSave(box){var nm=$("#pkn").value.trim();if(!nm){$("#pkn").focus();return}
 var hids=[].map.call(box.querySelectorAll("[data-mh]:checked"),function(x){return x.dataset.mh}),gids=[].map.call(box.querySelectorAll("[data-mg]:checked"),function(x){return x.dataset.mg});
 if(!hids.length&&!gids.length)return;
 var hs=hids.map(hbid).filter(Boolean),keep={};hs.forEach(function(h){keep[h.id]=h.name});
 var pk={id:"u"+uid(),name:nm.slice(0,40),desc:$("#pkds").value.trim().slice(0,100),icon:"i:star",color:(hs[0]&&hs[0].color)||"#4f5bd5",custom:true,
  habits:hs.map(function(h){return{name:h.name,icon:h.icon,color:h.color,cat:h.cat,diff:h.diff,type:h.type,target:h.target,unit:h.unit||"",sched:{t:h.sched&&h.sched.t||"daily",days:(h.sched&&h.sched.days)||[1,2,3,4,5],n:(h.sched&&h.sched.n)||2}}}),
  goals:gids.map(function(id){return S.goals.filter(function(g){return g.id===id})[0]}).filter(Boolean).map(function(g){return{name:g.name,why:g.why||"",icon:g.icon||"i:flag",color:g.color||"#4f5bd5",hn:(g.hids||[]).map(function(i){return keep[i]}).filter(Boolean),ms:(g.ms||[]).map(function(m){return m.name})}})};
 pkCustom().push(pk);pkMk=false;pkMsg[pk.id]="Saved. Add it any time, even after clearing your data.";save();drawPacks()}
$("#packs").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var d=b.dataset;
 if(d.pkadd){var p=pkFind(d.pkadd);if(p)pkAdd(p,b.closest(".pkc"));return}
 if(d.pkdel){var q=pkFind(d.pkdel);if(!q)return;uiConfirm("Delete the pack “"+q.name+"”? Habits and goals you already added are kept.").then(function(ok){if(ok){S.packs=pkCustom().filter(function(x){return x!==q});save();drawPacks()}});return}
 if(d.pkmk){pkMk=true;drawPacks();var n=$("#pkn");if(n)n.focus();return}
 if(d.pkcx){pkMk=false;drawPacks();return}
 if(d.pksave)pkSave(b.closest(".pkc"))});
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-packs]"))openSettings("sec-packs")});

/* masonry: keeps DOM order, drops each card into the currently shortest column */
(function(){
 function lay(g){
  if(!g.isConnected)return;
  var w=g.clientWidth;if(!w)return;
  var ph=innerWidth<=600,GAP=ph?10:14,MIN=ph?140:260;
  var n=g.closest(".wmain")?(window.nbCols?window.nbCols(w):1):ph?1:Math.max(1,Math.floor((w+GAP)/(MIN+GAP)));
  if(g.classList.contains("mas")&&+g.dataset.mas===n)return;
  var cards=Array.prototype.slice.call(g.querySelectorAll(".wcard")),cols=[],i;
  g.dataset.mas=n;g.classList.add("mas");g.textContent="";
  for(i=0;i<n;i++){var c=document.createElement("div");c.className="mcol";g.appendChild(c);cols.push(c)}
  cards.forEach(function(card){
   var b=cols[0];
   for(i=1;i<n;i++)if(cols[i].offsetHeight<b.offsetHeight)b=cols[i];
   b.appendChild(card)});
  ro.observe(g)}
 var ro=new ResizeObserver(function(es){es.forEach(function(e){lay(e.target)})});
 function scan(){document.querySelectorAll(".ngrid:not(.mas)").forEach(function(g){if(g.querySelector(".wcard"))lay(g)})}
 new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
 scan();
})();

/* Library modal (mobile) */
(function(){
 function set(on){
  wlibOpen=on;var d=document.querySelector(".dfs");if(d)d.classList.toggle("wlibon",on);
  var sd=document.querySelector(".dside.wlib");
  if(sd){if(on){sd.setAttribute("role","dialog");sd.setAttribute("aria-modal","true");sd.setAttribute("aria-label","Search and filters")}else{sd.removeAttribute("role");sd.removeAttribute("aria-modal");sd.removeAttribute("aria-label")}}
  var f=document.querySelector(on?".dside.wlib .wlibcl":".wlibt");if(f&&f.offsetParent!==null)f.focus()}
 function keep(){
  var sc=document.querySelector(".dside.wlib .dsb"),t=sc?sc.scrollTop:0;
  if(!wlibOpen||!t)return;
  requestAnimationFrame(function(){var n=document.querySelector(".dside.wlib .dsb");if(n)n.scrollTop=t})}
 document.addEventListener("click",function(e){
  var t=e.target;if(!t.closest)return;
  if(t.closest("[data-wlib]")){set(true);return}
  if(t.closest("[data-wlibx]")){set(false);return}
  if(wlibOpen&&t.closest(".dside.wlib [data-wo]")){wlibOpen=false;return}
  keep()},true);
 document.addEventListener("change",function(e){if(e.target.closest&&e.target.closest(".dside.wlib"))keep()},true);
 document.addEventListener("keydown",function(e){
  if(!wlibOpen)return;
  if(e.key==="Escape"){set(false);return}
  if(e.key!=="Tab")return;
  var sd=document.querySelector(".dside.wlib");if(!sd)return;
  var f=[].slice.call(sd.querySelectorAll("button,input,select,a[href],[tabindex]:not([tabindex='-1'])")).filter(function(x){return !x.disabled&&!x.hidden&&x.offsetParent!==null});
  if(!f.length)return;var a=f[0],z=f[f.length-1];
  if(!sd.contains(document.activeElement)){e.preventDefault();a.focus()}
  else if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
  else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}},true);
})();
