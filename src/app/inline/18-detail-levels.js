/* ===== detail levels: dashboard + Habits / Insights / Tasks analytics ===== */
var LVK=["habits","insights","tasks"],LVN={habits:"Habits",insights:"Insights",tasks:"Tasks"},
 LVD={habits:{min:"Compact rows, no full-year graphs.",std:"A full-year graph for each habit (follows your Layout setting).",full:"A full-year graph for each habit (follows your Layout setting)."},
  insights:{min:"Overview with the consistency score and streaks only.",std:"Overview, Consistency, Streaks and Weekly report.",full:"All Insights tabs: streaks, trends, breakdown, timeline, year and more."},
  tasks:{min:"Board only.",std:"Board and History.",full:"Board and History. Task analytics are in Insights."}},
 LVL=[["min","Minimal"],["std","Default"],["full","Power user"]],
 IT_ALL=IT.slice(),TVS_ALL=TVS.slice(),
 IT_OK={min:["over"],std:["over","cons","streaks","week","tasks","nb"]},TV_OK={min:["board"],std:["board","history"]},
 IN_MIN=["Consistency score","Streaks"];
UI.lv=(function(){var d={habits:"full",insights:"full",tasks:"full"},u=null;try{u=JSON.parse(localStorage.getItem("streaks-ui")||"null")}catch(e){}
 if(u&&u.lv&&typeof u.lv==="object")LVK.forEach(function(k){if(["min","std","full"].indexOf(u.lv[k])>=0)d[k]=u.lv[k]});return d})();
UI._hl=UI.hl;delete UI.hl;
Object.defineProperty(UI,"hl",{enumerable:false,configurable:true,get:function(){return UI.lv&&UI.lv.habits==="min"?"compact":UI._hl},set:function(v){UI._hl=v}});
UI.toJSON=function(){var o=Object.assign({},this);o.hl=this._hl;delete o._hl;delete o.toJSON;return o};
UI.pd=(function(){var u=null;try{u=JSON.parse(localStorage.getItem("streaks-ui")||"null")}catch(e){}return u&&typeof u.pd==="boolean"?u.pd:true})();
function applyPD(){document.documentElement.dataset.pd=UI.pd?"on":"off"}
var _AU=applyUI;applyUI=function(){var x=_AU.apply(this,arguments);applyPD();return x};applyPD();
var pdSt=document.createElement("style");pdSt.textContent='html[data-pd=off] .tag.dtag,html[data-pd=off] .pri,html[data-pd=off] #tpr,html[data-pd=off] label[for=tpr],html[data-pd=off] #hdf,html[data-pd=off] label[for=hdf]{display:none!important}';document.head.appendChild(pdSt);
function setDetail(k,quiet){UI.dd=k;UI.pd=k!=="min";LVK.forEach(function(x){UI.lv[x]=k});saveUI();applyPD();if(quiet)return;applyUI();try{syncUI()}catch(e){}render()}
window.setDetail=setDetail;
var OVF={min:"min",std:"most",full:"all"};
function lvPre(){var a=IT_OK[UI.lv.insights],b=TV_OK[UI.lv.tasks];
 IT.length=0;IT_ALL.forEach(function(t){if(!a||a.indexOf(t[0])>=0)IT.push(t)});if(!IT.some(function(t){return t[0]===itab}))itab=IT[0][0];
 TVS.length=0;TVS_ALL.forEach(function(t){if(!b||b.indexOf(t[0])>=0)TVS.push(t)});if(!TVS.some(function(t){return t[0]===S.tview}))S.tview="board"}
function lvPost(){if(!UI.pd){var m0=$("#main");m0.querySelectorAll("h2").forEach(function(h){var c=h.closest(".card");if(c&&h.textContent.trim()==="By priority")c.style.display="none"});var so=$('#tsort option[value="pri"]');if(so)so.remove()}
 if(view==="insights"&&UI.lv.insights==="min"&&itab==="over"){var m=$("#main");m.querySelectorAll("h2").forEach(function(h){var c=h.closest(".card");if(c&&IN_MIN.indexOf(h.textContent.trim())<0)c.style.display="none"})}}
var _R=render;render=function(){lvPre();var x=_R.apply(this,arguments);lvPost();return x};
window.drawLv=function(){var ov=$("#uov"),lv=$("#ulv");if(!ov||!lv)return;
 var cur=LVK.every(function(k){return UI.lv[k]===UI.dd})&&UI.pd===(UI.dd!=="min")&&(!window.obPset||window.obPset()===OVF[UI.dd])?UI.dd:"";var pc=$("#upd");if(pc)pc.checked=!!UI.pd;
 ov.innerHTML=LVL.map(function(o){return '<button type="button" class="btn sm '+(cur===o[0]?"":"ghost")+'" data-ov="'+o[0]+'" aria-pressed="'+(cur===o[0])+'">'+o[1]+'</button>'}).join("")+(cur?"":'<span class="mini" style="padding:0">Custom: pages, labels or features differ from the preset</span>');
 lv.innerHTML=LVK.filter(function(k){return k!=="tasks"||plug("tasks")}).map(function(k){var v=UI.lv[k];return '<div class="row between wrap" style="gap:8px;padding:10px 0;border-top:1px solid var(--line)"><div style="flex:1;min-width:180px"><b>'+LVN[k]+'</b><div class="mini" style="padding:2px 0 0">'+LVD[k][v]+'</div></div><div class="row" style="gap:6px">'+LVL.map(function(o){return '<button type="button" class="btn sm '+(v===o[0]?"":"ghost")+'" data-lv="'+k+'" data-v="'+o[0]+'" aria-pressed="'+(v===o[0])+'">'+o[1]+'</button>'}).join("")+'</div></div>'}).join("")};
document.addEventListener("change",function(e){if(e.target.id==="upd"){UI.pd=e.target.checked;saveUI();applyPD();drawLv();render()}});
document.addEventListener("click",function(e){var o=e.target.closest&&e.target.closest("[data-ov]"),l=e.target.closest&&e.target.closest("[data-lv]");
 if(o&&o.closest("#udlg")){var fk=OVF[o.dataset.ov],FL=window.obFP&&window.obFP[fk];if(FL){UI.off=PLUG.map(function(q){return q[0]}).filter(function(x){return FL.indexOf(x)<0});saveUI();applyPlugins()}setDetail(o.dataset.ov);return}
 if(l&&l.closest("#udlg")){UI.lv[l.dataset.lv]=l.dataset.v;saveUI();drawLv();render()}});
if(LVK.some(function(k){return UI.lv[k]!=="full"}))render();
(function(){
var ui=null,ex="",N=8,i=0,adv=false,nm="",hb="",ct="Health",w=null,prevF=null;
var CT=["Health","Learning","Creative","Productivity","Personal"];
var ds=function(t,k){try{localStorage.setItem(t,k)}catch(e){}};
var FP={min:["profile","habits","tasks","journal"],most:["profile","habits","insights","tasks","goals","cal","timer","journal","notes","ach","guide","pet"],all:PLUG.map(function(p){return p[0]})};
function pset(){var on=PLUG.map(function(p){return p[0]}).filter(plug).sort().join();for(var k in FP)if(FP[k].slice().sort().join()===on)return k;return"custom"}
window.obFP=FP;window.obPset=pset;
function bgsvg(){var C=26,R=17,S=48,h=[],a,b,sd=7;
 for(a=0;a<C;a++)for(b=0;b<R;b++){sd=(sd*9301+49297)%233280;var rn=sd/233280;h.push('<rect class="c" x="'+(a*S+4)+'" y="'+(b*S+4)+'" width="'+(S-8)+'" height="'+(S-8)+'" rx="9" style="--b:'+(rn>.72?.2:rn>.5?.1:.04)+';animation-delay:-'+((a*.9+b*1.3)*.22).toFixed(2)+'s"/>')}
 return '<svg viewBox="0 0 1248 816" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="obg"><stop offset="0" style="stop-color:var(--acc);stop-opacity:.4"/><stop offset="1" style="stop-color:var(--acc);stop-opacity:0"/></radialGradient><radialGradient id="obv" cx="50%" cy="50%" r="60%"><stop offset="0" style="stop-color:var(--bg);stop-opacity:.9"/><stop offset=".6" style="stop-color:var(--bg);stop-opacity:.45"/><stop offset="1" style="stop-color:var(--bg);stop-opacity:0"/></radialGradient></defs>'+h.join("")+'<circle class="ob-orb" cx="260" cy="180" r="280" fill="url(#obg)"/><circle class="ob-orb o2" cx="1000" cy="620" r="320" fill="url(#obg)"/><circle class="ob-orb o3" cx="760" cy="140" r="200" fill="url(#obg)"/><path class="ob-ln" d="M0 690C200 640 300 740 480 560S800 440 960 310S1150 190 1248 110"/><rect width="1248" height="816" fill="url(#obv)"/></svg>'}
function prefill(v){var P={new:{d:"min",f:"min",den:"comfortable",n:true},some:{d:"std",f:"most",den:"comfortable",n:false},exp:{d:"full",f:"all",den:"compact",n:false}}[v];if(!P)return;ex=v;setDetail(P.d,1);
 UI.off=PLUG.map(function(q){return q[0]}).filter(function(x){return FP[P.f].indexOf(x)<0});UI.den=P.den;S.nudge.on=P.n;save();saveUI();applyUI()}
function seg(id,opts,cur){return '<div class="ob-seg" role="group" aria-label="'+id+'">'+opts.map(function(o){return '<button type="button" data-ob="'+id+'" data-v="'+o[0]+'" aria-pressed="'+(String(cur)===String(o[0]))+'">'+o[1]+'</button>'}).join("")+'</div>'}
function sw(id,on,t,d){return '<button type="button" class="ob-row" role="switch" aria-checked="'+on+'" data-ob="'+id+'"><span class="t"><b>'+t+'</b><small>'+d+'</small></span><span class="ob-tg"></span></button>'}
function body(){
 if(i===0)return '<h2>Welcome to Mellodii</h2><p>Answer a few quick questions and the app will be set up your way. You can change everything later in Settings.</p><label class="ob-lab" for="ob-nm">What should we call you?</label><input id="ob-nm" class="ob-in" maxlength="30" autocomplete="nickname" placeholder="Your name or nickname" value="'+esc(nm)+'"><div class="ob-hint">Shown on your profile. Stays on this device.</div>';
 if(i===1){var XD=[["new","I\u2019m new to this","Start simple. Analytics, priority and difficulty labels and extra features stay hidden until you want them."],["some","I\u2019ve used a few","A balanced setup with the main features and key statistics."],["exp","I use them a lot","Everything on: full analytics, every feature and compact spacing."]],DN3={min:"Minimal",std:"Default",full:"Power user"};return '<h2>Are you new to productivity apps?</h2><p>Your answer prefills the settings in the next steps, so you may not need to change anything. You can still customize every option.</p>'+XD.map(function(o){return '<button type="button" class="ob-row" data-ob="ex" data-v="'+o[0]+'" aria-pressed="'+(ex===o[0])+'"><span class="t"><b>'+o[1]+'</b><small>'+o[2]+'</small></span><span class="ob-rd"></span></button>'}).join("")+(ex?'<div class="ob-hint">Prefilled: '+DN3[UI.dd]+' detail, '+PLUG.filter(function(q){return plug(q[0])}).length+' of '+PLUG.length+' features shown, '+(UI.pd?'priority and difficulty labels on':'priority and difficulty labels off')+'.</div>':'')}
 if(i===2)return '<h2>Choose a look</h2><p>Pick a theme. It applies right away.</p><div class="ob-themes">'+THEMES.filter(function(t){return!t.pk}).map(function(t){var c=document.documentElement.dataset.theme===t.id&&!UI.custom,s=t.sw||[t.v.bg,t.v.panel,t.v.acc];return '<button type="button" class="ob-sw" data-ob="theme" data-v="'+t.id+'" aria-pressed="'+c+'"><i>'+s.map(function(x){return '<span style="background:'+x+'"></span>'}).join("")+'</i>'+esc(t.name)+'</button>'}).join("")+'</div><span class="ob-lab">Spacing</span>'+seg("den",[["comfortable","Comfortable"],["compact","Compact"]],UI.den);
 if(i===3)return '<h2>How much detail do you want?</h2><p>This sets the dashboard, Habits, Insights and Tasks. Analytics you hide stay in the app and can be shown again. In Settings you can change each page separately.</p>'+[["min","Minimal","Low stimulation","Today\u2019s habits and priorities. Analytics, charts, reports, and priority and difficulty labels are hidden."],["std","Default","Balanced","Key statistics and the most useful widgets. Advanced analytics are tucked away."],["full","Power user","Everything","Full analytics, reports, historical comparisons and extra metrics."]].map(function(o){return '<button type="button" class="ob-row" data-ob="dd" data-v="'+o[0]+'" aria-pressed="'+(UI.dd===o[0])+'"><span class="t"><b>'+o[1]+' <span style="color:var(--mute);font-weight:500">\u2013 '+o[2]+'</span></b><small>'+o[3]+'</small></span><span class="ob-rd"></span></button>'}).join("");
 if(i===4)return '<h2>How you plan your days</h2><p>These control the calendar and timetable.</p><span class="ob-lab" style="margin-top:0">Week starts on</span>'+seg("ws",[[1,"Monday"],[0,"Sunday"]],S.wk.ws)+'<span class="ob-lab">Time format</span>'+seg("fmt",[[24,"24-hour"],[12,"12-hour"]],S.wk.fmt)+'<span class="ob-lab">Reminders</span>'+sw("nudge",!!S.nudge.on,"Gentle reminders","Nudges at 9:00, 15:00 and 20:00 if you have habits left. Times can be edited in Settings.");
 if(i===5){var cur=pset(),ad=adv||cur==="custom",D={min:["Minimal","Habits, Tasks and Journal."],most:["Most features","Everything except Docs and Countdowns."],all:["All features","Every feature in the menu."]};return '<h2>Choose your features</h2><p>Pick a starting point. Hiding a feature only removes it from the menu. Nothing is deleted, your data is kept, and you can show it again any time in Settings.</p>'+["min","most","all"].map(function(k){return '<button type="button" class="ob-row" data-ob="fp" data-v="'+k+'" aria-pressed="'+(cur===k)+'"><span class="t"><b>'+D[k][0]+'</b><small>'+D[k][1]+'</small></span><span class="ob-rd"></span></button>'}).join("")+'<button type="button" class="ob-link" data-ob="adv" aria-expanded="'+ad+'" style="padding-left:0">'+(ad?"Hide advanced":"Advanced: choose one by one")+'</button>'+(ad?'<span class="ob-lab" style="margin-top:6px">Shown in your menu</span>'+PLUG.map(function(p){return sw("pl:"+p[0],plug(p[0]),p[1],p[2])}).join(""):"")}
 if(i===6)return '<h2>Add your first habit</h2><p>Start with something small you can do every day. You can skip this and add habits later.</p><label class="ob-lab" for="ob-hb" style="margin-top:0">Habit name</label><input id="ob-hb" class="ob-in" maxlength="60" placeholder="e.g. Drink a glass of water" value="'+esc(hb)+'"><span class="ob-lab">Category</span>'+seg("cat",CT.map(function(c){return[c,c]}),ct);
 return '<h2>You are all set'+(nm.trim()?', '+esc(nm.trim()):'')+'</h2><p>Your Planner is ready. Check off a habit to start your first streak.</p>'+'<div class="ob-row" style="cursor:default"><span class="t"><b>Detail level: '+({min:"Minimal",std:"Default",full:"Power user"}[UI.dd]||"Default")+'</b></span></div>'+(hb.trim()?'<div class="ob-row" style="cursor:default"><span class="t"><b>'+esc(hb.trim())+'</b><small>'+esc(ct)+' · every day</small></span></div>':'')+'<div class="ob-hint">Need to change something? Open Settings or your profile from the sidebar.</div>'}
function paint(){
 var last=i===N-1;
 ui.innerHTML='<div class="ob-top"><span class="mini" style="padding:0">Step '+(i+1)+' of '+N+'</span><div class="ob-prog" role="progressbar" aria-valuemin="1" aria-valuemax="'+N+'" aria-valuenow="'+(i+1)+'"><i style="width:'+Math.round((i+1)/N*100)+'%"></i></div><button type="button" class="ob-link" data-ob="skip">Skip setup</button></div><div class="ob-main"><div class="ob-card" role="group" aria-live="polite">'+body()+'<div class="ob-nav"><button type="button" class="btn ghost" data-ob="back"'+(i?'':' style="visibility:hidden"')+'>Back</button>'+(i===1?(ex?'<span style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end"><button type="button" class="btn ghost" data-ob="quick">Use these settings</button><button type="button" class="btn" data-ob="next">Customize</button></span>':'<button type="button" class="btn ghost" data-ob="next">Skip</button>'):'<button type="button" class="btn" data-ob="next">'+(last?'Start tracking':'Next')+'</button>')+'</div></div></div>';
 var f=w.querySelector("input")||w.querySelector('[data-ob="next"]');if(f)f.focus({preventScroll:true})}
function finish(skip){
 if(!skip){S.profile=S.profile||{name:"",pic:""};S.profile.name=nm.trim().slice(0,30);
  if(hb.trim()){S.habits.push({id:uid(),name:hb.trim().slice(0,60),icon:"i:drop",cat:ct,type:"check",diff:"easy",target:1,sched:{t:"daily",days:[1,2,3,4,5],n:2,start:TODAY},since:TODAY,created:TODAY,mod:TODAY})}
  migrate();save()}
 ds("streaks-welcomed","1");document.removeEventListener("keydown",kd,true);w.remove();w=null;document.documentElement.classList.remove("ob-pre");
 view="dash";dtab="today";applyUI();render();var m=$("#main");if(m)m.scrollTop=0;if(prevF&&prevF.focus)try{prevF.focus()}catch(e){}}
function kd(e){if(e.key==="Escape"){e.preventDefault();finish(true)}}
function act(b){
 var k=b.dataset.ob,v=b.dataset.v;
 if(k==="quick"){i=6;return paint()}
 if(k==="next"){if(i===N-1)return finish(false);i++;return paint()}
 if(k==="back"){i=Math.max(0,i-1);return paint()}
 if(k==="skip")return finish(true);
 if(k==="theme"){setTheme(v,true);UI.custom=false;saveUI();applyUI()}
 else if(k==="dd"){setDetail(v)}
 else if(k==="den"){UI.den=v;saveUI();applyUI()}
 else if(k==="ws"){S.wk.ws=+v;save()}
 else if(k==="fmt"){S.wk.fmt=+v;save()}
 else if(k==="nudge"){S.nudge.on=!S.nudge.on;save()}
 else if(k==="ex"){prefill(v)}
 else if(k==="cat"){ct=v}
 else if(k==="adv"){adv=!(adv||pset()==="custom")}
 else if(k==="fp"){if(FP[v]){UI.off=PLUG.map(function(p){return p[0]}).filter(function(x){return FP[v].indexOf(x)<0});saveUI();applyPlugins()}}
 else if(k.indexOf("pl:")===0){var id=k.slice(3);UI.off=plug(id)?UI.off.concat(id):UI.off.filter(function(x){return x!==id});saveUI();applyPlugins()}
 var y=w.scrollTop;paint();w.scrollTop=y;var s=w.querySelector('[data-ob="'+k+'"]'+(v!==undefined?'[data-v="'+v+'"]':''));if(s)s.focus({preventScroll:true})}
window.obOpenOld=function(){
 if(w)return;prevF=document.activeElement;try{if(!localStorage.getItem("streaks-ui")){setDetail("std",1)}}catch(e){}i=0;ex="";adv=false;nm=(S.profile&&S.profile.name)||"";hb="";ct="Health";
 w=document.createElement("div");w.className="ob";w.setAttribute("role","dialog");w.setAttribute("aria-modal","true");w.setAttribute("aria-label","Set up Mellodii");w.innerHTML='<div class="ob-bg" aria-hidden="true"></div><div class="ob-ui"></div>';ui=w.querySelector(".ob-ui");w.querySelector(".ob-bg").innerHTML=bgsvg();document.body.appendChild(w);
 w.addEventListener("click",function(e){var b=e.target.closest("[data-ob]");if(b)act(b)});
 w.addEventListener("input",function(e){if(e.target.id==="ob-nm")nm=e.target.value;else if(e.target.id==="ob-hb")hb=e.target.value});
 w.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.tagName==="INPUT"){e.preventDefault();act(w.querySelector('[data-ob="next"]'))}});
 document.addEventListener("keydown",kd,true);paint()};
})();
window.obOpen=function(){if(typeof obNew==="function")obNew();else window.obOpenOld()};
(function(){var d=document.documentElement;if(!d.classList.contains("ob-pre"))return;
 try{if(gsuFirst())obOpen();else d.classList.remove("ob-pre")}catch(e){d.classList.remove("ob-pre")}
 setTimeout(function(){if(!document.querySelector(".ob"))d.classList.remove("ob-pre")},3000)})();
