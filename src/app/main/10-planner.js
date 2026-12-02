/* ===== Planner: book view with bookmarks ===== */
var PGM=["","#8e7cc3","#5aa9e6","#f2c94c","#f2994a","#e8588a"];
var bkTab="today",bkOff=0,bkAnim=false,bkDir=1;
const BKT=[["today","Today","var(--ta)"],["week","Week","var(--tb)"],["month","Month","var(--tc)"],["year","Year","var(--td)"]];
const bkF=d=>d.toLocaleDateString("en",{month:"short",day:"numeric"});
function bkRange(){var n=new Date();n.setHours(0,0,0,0);var f,t,label,sub;
 if(bkTab==="today"){f=t=addD(n,bkOff);label=bkOff===0?"Today":bkOff===1?"Tomorrow":bkOff===-1?"Yesterday":f.toLocaleDateString("en",{weekday:"long"});sub=f.toLocaleDateString("en",{weekday:"long",month:"long",day:"numeric",year:"numeric"})}
 else if(bkTab==="week"){f=addD(n,-n.getDay()+bkOff*7);t=addD(f,6);label=bkOff===0?"This week":bkF(f)+" – "+bkF(t);sub=bkOff===0?bkF(f)+" – "+bkF(t)+", "+t.getFullYear():f.getFullYear()+""}
 else if(bkTab==="month"){f=new Date(n.getFullYear(),n.getMonth()+bkOff,1);t=new Date(f.getFullYear(),f.getMonth()+1,0);label=f.toLocaleDateString("en",{month:"long"});sub=String(f.getFullYear())}
 else{var y=n.getFullYear()+bkOff;f=new Date(y,0,1);t=new Date(y,11,31);label=String(y);sub="Year in review"}
 var keys=[];for(var x=new Date(f);dk(x)<=dk(t);x=addD(x,1))keys.push(dk(x));
 return{f:f,t:t,fk:dk(f),tk:dk(t),label:label,sub:sub,keys:keys}}
function bkMood(keys){var m={};Object.values(S.journal).forEach(function(j){if(j&&j.mood>0&&j.date)(m[j.date]=m[j.date]||[]).push(j.mood)});return keys.map(function(k){var a=m[k];return{k:k,v:a?Math.round(a.reduce(function(x,y){return x+y},0)/a.length):0}})}
function bkBar(p,c){return`<div class="bkbar"><i style="width:${Math.round(p*100)}%;${c?"background:"+c:""}"></i></div>`}
function bkHabPct(L,R){if(bkTab==="today"){var s=dayStats(R.fk,L);return s[1]?s[0]/s[1]:0}var a=rngA(L,R.f,R.t);return a[1]?a[0]/a[1]:0}
function bkGrid(R){var o1=wkOff,o2=dm,o3=dtab,o4=insMode,h="",m;
 try{if(bkTab==="week"){wkOff=bkOff;h=vWeekHome()}else{dm=new Date(R.f.getFullYear(),R.f.getMonth(),1);insMode=true;dtab="month";h=vDash()}}
 finally{wkOff=o1;dm=o2;dtab=o3;insMode=o4}
 m=h.match(/<div class="tw"><table class="dt">[\s\S]*?<\/table><\/div>/);
 return m?m[0]+'<p class="mini" style="padding:6px 0 0">Press a cell to complete it. Shift-press for a value, skip or note.</p>':""}
function bkHabits(R){if(!hOn())return"";var L=AH(),h2="",i;
 if(!L.length)return`<section class="bks"><h3>Habits</h3><p class="mini" style="padding:0">No habits yet. <button type="button" class="btn ghost sm" data-a="new">New habit</button></p></section>`;
 var pc=bkHabPct(L,R),a;
 if(bkTab==="week"||bkTab==="month"){a=rngA(L,R.f,R.t);return`<section class="bks"><h3>Habits <span class="tag">${a[0]}/${a[1]}</span></h3>${bkBar(pc)}${bkGrid(R)}</section>`}
 if(bkTab==="today"){var sc=L.filter(function(h){return stat(h,R.fk)!=="off"});a=dayStats(R.fk,L);
  h2=sc.length?`<div class="bkhl" id="today-habits">${sc.map(function(h){var st=stat(h,R.fk),on=st==="done",sk=st==="skip",c=h.color||"var(--acc)",sg=streaks(h).cur;return`<div class="bkhr${on?" on":""}" style="--hc:${c}"><span class="bkhs">${icon(h.icon,26)}</span><div class="bkhn"><span class="bkt">${esc(h.name)}</span><span class="bkhm">${h.cat?`<span class="bkchip">${esc(h.cat)}</span>`:""}${sk?`<span class="bkchip">skipped</span>`:sg?`<span class="bkchip fl">${sv("flame",12,2)}${sg}d streak</span>`:""}</span></div><button type="button" class="bkck" data-bkc="${h.id}|${R.fk}" style="${on?"background:"+c+";border-color:"+c+";color:"+onc(c):"border-color:"+c}" role="checkbox" aria-checked="${on}" aria-label="${esc(h.name)}">${on?sv("check",16,3):avSlip(h,st,R.fk)?sv("cross",16,3):""}</button></div>`}).join("")}</div>`:`<p class="mini" style="padding:0">Nothing scheduled. Enjoy the rest day.</p>`;
  return`<section class="bks"><h3>Habits <span class="tag">${a[0]}/${a[1]}</span></h3>${bkBar(pc)}${h2}</section>`}
 if(bkTab==="week"){var cap=L.slice(0,8),hd=R.keys.map(function(k){return`<b>${pd(k).toLocaleDateString("en",{weekday:"narrow"})}</b>`}).join("");
  h2=`<div class="bkg"><span></span>${hd}`+cap.map(function(h){return`<span class="bkn" title="${esc(h.name)}"><span class="bkgi" style="color:${h.color||"var(--acc)"}">${icon(h.icon,16)}</span><span class="bkt">${esc(h.name)}</span></span>`+R.keys.map(function(k){var s=stat(h,k),on=s==="done",dis=s==="fut"||s==="off";return`<button type="button" class="bkc ${s}${k===TODAY?" now":""}" ${dis?"disabled":`data-bkc="${h.id}|${k}"`} style="${on?"background:"+(h.color||"var(--acc)")+";border-color:"+(h.color||"var(--acc)"):""}" aria-label="${esc(h.name)}, ${k}, ${s==="done"?"done":s==="miss"?"missed":s==="skip"?"skipped":s==="pend"?"to do":"not scheduled"}"></button>`}).join("")}).join("")+`</div>`+(L.length>8?`<p class="mini" style="padding:6px 0 0"><button type="button" class="btn ghost sm" data-gg="habits">+${L.length-8} more habits</button></p>`:"");
  a=rngA(L,R.f,R.t);return`<section class="bks"><h3>Habits <span class="tag">${a[0]}/${a[1]}</span></h3>${bkBar(pc)}${h2}</section>`}
 if(bkTab==="month"){var lead=R.f.getDay(),cells="";for(i=0;i<lead;i++)cells+="<span></span>";
  R.keys.forEach(function(k,ix){var fut=k>TODAY,p=fut?0:pctDay(k),has=!fut&&dayStats(k,L)[1]>0;cells+=`<button type="button" class="bkd${k===TODAY?" now":""}${fut?" fut":""}" data-bkgo="${k}|today" style="${has?`background:color-mix(in srgb,var(--acc) ${Math.round(12+p*80)}%,var(--cell));color:${p>.55?"var(--onacc)":"var(--ink)"}`:""}" aria-label="${k}${has?", "+Math.round(p*100)+"% of habits done":""}">${ix+1}</button>`});
  a=rngA(L,R.f,R.t);return`<section class="bks"><h3>Habits <span class="tag">${a[0]}/${a[1]}</span></h3>${bkBar(pc)}<div class="bkcal"><b>S</b><b>M</b><b>T</b><b>W</b><b>T</b><b>F</b><b>S</b>${cells}</div><p class="mini" style="padding:6px 0 0">Darker days mean more habits done. Press a day to open it.</p></section>`}
 var y=R.f.getFullYear(),tl="";for(i=0;i<12;i++){var mf=new Date(y,i,1),mt=new Date(y,i+1,0),r=mf>new Date()?null:rng(L,mf,mt);tl+=`<button type="button" class="bkm" data-bkgo="${y}-${String(i+1).padStart(2,"0")}|month"><span>${mf.toLocaleDateString("en",{month:"short"})}</span><b>${r==null?"–":Math.round(r*100)+"%"}</b>${bkBar(r||0)}</button>`}
 a=rngA(L,R.f,R.t);return`<section class="bks"><h3>Habits <span class="tag">${a[0]}/${a[1]}</span></h3>${bkBar(pc)}<div class="bkyr">${tl}</div></section>`}
function bkPStats(){var ach=plug("ach"),h=hOn(),st={chk:0,str:0},c=[],pl="",L,tw=0,mx=0,n=new Date();try{st=achStats()}catch(e){}
 var cell=function(l,v,cl){return`<div><dt>${l}</dt><dd${cl?` class="${cl}"`:""}>${v}</dd></div>`};
 if(ach){var vis=achVis(),got=vis.filter(function(x){return S.ach&&S.ach[x.id]}).length,r=rk(),rt=r?TIT.find(function(t){return t.id==="rank"+RK[r-1][0]}):null;c.push(cell("Rank",rt?tgh(rt,11):"Unranked","pcrk"))}
 if(h)c.push(cell("Check-ins",st.chk||0),cell("Best streak",(st.str||0)+"d"));
 if(ach)c.push(cell("Achievements",got+"/"+vis.length));
 if(h){L=AH();tw=L.reduce(function(x,hb){return x+[0,1,2,3,4,5,6].filter(function(i){return done(dk(addD(n,-i)),hb.id)}).length},0);mx=Math.max(0,...L.map(function(hb){return streaks(hb).cur}));
  pl=`<p class="bkpl"><span><b>${tw}</b> check-ins, last 7 days</span><span><b>${mx}d</b> longest active streak</span></p>`}
 return(c.length?`<dl class="bkpcs">${c.join("")}</dl>`:"")+pl}
function bkProfile(){if(!plug("profile"))return"";var p=S.profile,n=(p.name||"").trim(),tts=plug("ach")?pTitles(p).map(titleOf).filter(Boolean):[],m=todayMood();return`<section class="bks bkpc"><h3>Profile</h3><button type="button" class="bkpr${p.cover?" hascv":""}" onclick="document.getElementById('prof').click()" aria-label="Open profile">${p.cover?`<span class="bkpcv" aria-hidden="true"><img src="${p.cover}" alt=""${pstyle(p.coverPos)?` style="${pstyle(p.coverPos)}"`:""}></span>`:""}<span class="avw"><span class="av">${avh(p)}</span>${frh(p)}</span><span class="bkpn"><b>${n?esc(n):"Add your name"}</b>${tts.length?`<small class="bkpts">${tts.map(function(t){return`<span class="bkpt">${tgh(t,10)}</span>`}).join("")}</small>`:`<small>${n?"Open your profile":"Tap to set up your profile"}</small>`}</span>${m?`<span class="bkpm" title="Today’s mood: ${MOODL[m-1]}">${face(m)}</span>`:""}</button>${bkPStats()}</section>`}
function bkGoals(){if(!plug("goals"))return"";var A=S.goals.filter(function(g){return gst(g)==="active"}).sort(gsortFn);
 return`<section class="bks"><h3>Goals <span class="tag">${A.length}</span></h3>${A.length?A.slice(0,4).map(function(g){var p=goalProg(g).p;return`<button type="button" class="bkrow" data-gg="goals"><span class="bkdot" style="background:${g.color}"></span><span class="bkt">${esc(g.name)}</span><span class="bkp">${p==null?"–":Math.round(p*100)+"%"}</span>${bkBar(p||0,g.color)}</button>`}).join("")+(A.length>4?`<p class="mini" style="padding:4px 0 0"><button type="button" class="btn ghost sm" data-gg="goals">All ${A.length} goals</button></p>`:""):`<p class="mini" style="padding:0">No active goals. <button type="button" class="btn ghost sm" data-gg="goals">Set one</button></p>`}</section>`}
function bkNotebook(){var jn=plug("journal"),any=jn||["notes","docs"].some(plug);if(!any)return"";var rec=jn?jall().slice(0,3):[];
 return`<section class="bks"><h3>Notebook</h3><div class="row" style="gap:8px;flex-wrap:wrap;justify-content:flex-start">${jn?`<button type="button" class="btn sm" data-q="journal">${sv("journal",15,2)}Today’s entry</button>`:""}<button type="button" class="btn ghost sm" data-gg="write">Open notebook</button></div>${rec.map(function(e){var t=String(e.j.text||"").replace(/\s+/g," ").trim();return`<button type="button" class="bkrow${e.j.cover?" hascv":""}" data-bkj="${e.id}">${e.j.cover?`<span class="jmk" aria-hidden="true"><img src="${e.j.cover}" alt=""${pstyle(e.j.coverPos)?` style="${pstyle(e.j.coverPos)}"`:""}></span>`:""}<span class="bkdot" style="background:${e.j.mood?PGM[e.j.mood]:"var(--line)"}"></span><span class="bkt">${esc(t.slice(0,42)||"Untitled entry")}${t.length>42?"…":""}</span><span class="bkp">${esc(bkF(pd(e.j.date)))}</span></button>`}).join("")}</section>`}
function bkStats(R){var L=hOn()?AH():[],c=[],T=S.tasks,tdn=T.filter(function(t){return t.dt&&t.dt>=R.fk&&t.dt<=R.tk}).length,en=Object.values(S.journal).filter(function(j){return j.date>=R.fk&&j.date<=R.tk}).length,mx=0;L.forEach(function(h){mx=Math.max(mx,streaks(h).cur)});
 var chip=function(b,l){return`<div class="bkst"><b>${b}</b><span>${l}</span></div>`};
 if(L.length)c.push(chip(Math.round(bkHabPct(L,R)*100)+"%","habit rate"));
 if(plug("tasks"))c.push(chip(tdn,"tasks done"));
 if(L.length)c.push(chip(mx+"d","best streak"));
 if(plug("journal"))c.push(chip(en,"entr"+(en===1?"y":"ies")));
 return c.length?`<div class="bksts">${c.join("")}</div>`:""}
function bkTasks(R){if(!plug("tasks"))return"";var T=S.tasks.filter(function(t){return!t.park}),isT=bkTab==="today",L,od=T.filter(function(t){return t.col!=="done"&&t.due&&t.due<TODAY}).length;
 L=isT?T.filter(function(t){return t.col!=="done"&&(t.col==="doing"||(t.due&&t.due<=R.fk))}):T.filter(function(t){return t.due&&t.due>=R.fk&&t.due<=R.tk});
 L.sort(function(a,b){var x=(a.col==="done")-(b.col==="done");if(x)return x;var p=a.due||"9999",q=b.due||"9999";return p<q?-1:p>q?1:0});
 var dn=T.filter(function(t){return t.dt&&t.dt>=R.fk&&t.dt<=R.tk}).length,op=L.filter(function(t){return t.col!=="done"}).length;
 return`<section class="bks"><h3>Tasks <span class="tag">${isT?op+" open":op+" open · "+dn+" done"}</span>${L.length>6?`<button type="button" class="btn ghost sm" data-gg="tasks" style="margin-left:auto">+${L.length-6} more</button>`:`<button type="button" class="btn ghost sm" data-gg="tasks" style="margin-left:auto">Open tasks</button>`}</h3>${L.length?L.slice(0,6).map(function(t){var d=t.col==="done";return`<div class="tr"><div style="flex:1;min-width:0"><b${d?' style="text-decoration:line-through;opacity:.6"':""}>${esc(t.title)}</b>${dueTag(t)}</div>${d?"":priTag(t)+`<button type="button" class="bktk" data-fdone="${t.id}" aria-label="Mark done: ${esc(t.title)}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>`}</div>`}).join(""):`<p class="mini" style="padding:0">${isT?"Nothing due. ":"No tasks due in this period. "}${isT&&dn?dn+" done today. ":""}<button type="button" class="btn ghost sm" data-a="newtask">New task</button></p>`}<div class="row between" style="margin-top:8px"><span class="mini" style="padding:0">${od&&R.tk>=TODAY?od+" overdue":""}</span></div></section>`}
function bkMoodSec(R){if(!plug("journal"))return"";var M=bkMood(R.keys),h="";
 if(bkTab==="today")h=bkOff===0?`<div class="row" style="gap:0;justify-content:space-between;max-width:280px">${moodBtns()}</div><p class="mini" style="padding:6px 0 0">${todayMood()?"Feeling "+MOODL[todayMood()-1].toLowerCase()+" today.":"How’s your mood today?"}</p>`:`<p class="mini" style="padding:0">${M[0].v?"Mood: "+MOODL[M[0].v-1]:"No mood logged."}</p>`;
 else if(bkTab==="week")h=`<div class="bkmw">${M.map(function(m){return`<div><i style="background:${m.v?PGM[m.v]:"var(--cell)"}" title="${m.v?MOODL[m.v-1]:"No mood"}"></i><span>${pd(m.k).toLocaleDateString("en",{weekday:"narrow"})}</span></div>`}).join("")}</div>`;
 else if(bkTab==="month")h=`<div class="bkmd">${M.map(function(m){return`<i style="background:${m.v?PGM[m.v]:"var(--cell)"}" title="${m.k}${m.v?": "+MOODL[m.v-1]:""}"></i>`}).join("")}</div>`;
 else{var y=R.f.getFullYear(),bars="";for(var i=0;i<12;i++){var ks=M.filter(function(m){return+m.k.slice(5,7)===i+1&&m.v}),av=ks.length?Math.round(ks.reduce(function(a,m){return a+m.v},0)/ks.length):0;bars+=`<div title="${new Date(y,i,1).toLocaleDateString("en",{month:"long"})}${av?": "+MOODL[av-1]:""}"><i style="height:${av?12+av*14:6}px;background:${av?PGM[av]:"var(--cell)"}"></i><span>${new Date(y,i,1).toLocaleDateString("en",{month:"narrow"})}</span></div>`}h=`<div class="bkmy">${bars}</div>`}
 return`<section class="bks"><h3>Mood</h3>${h}</section>`}
function bkComing(R){var it=[];try{it=typeof cdItems==="function"?cdItems().filter(function(c){return!c.past}).sort(function(a,b){return a.days-b.days}):[]}catch(e){it=[]}
 if(!it.length)return"";var inR=bkTab==="today"?[]:it.filter(function(c){return c.nk>=R.fk&&c.nk<=R.tk}),L=(inR.length?inR:it).slice(0,3);
 return`<section class="bks"><h3>${inR.length?"In this period":"Coming up"}</h3>${L.map(function(c){return`<button type="button" class="bkrow" data-gg="cal"><span class="bkdot" style="background:${c.color||"var(--acc)"}"></span><span class="bkt">${esc(c.name)}</span><span class="bkp">${esc(cdShort(c))}</span></button>`}).join("")}</section>`}
function bkJump(){var J=[["habits","habits",plug("habits")],["tasks","tasks",plug("tasks")],["goals","goals",plug("goals")],["cal","cal",plug("cal")],["timer","timer",plug("timer")],["insights","insights",plug("insights")],["ach","ach",plug("ach")]].filter(function(x){return x[2]});
 return`<section class="bks bkjump"><h3>Jump to</h3>${hOn()||plug("tasks")?`<div class="bkjn">${hOn()?`<button type="button" class="bkadd" data-a="new">+ New habit</button>`:""}${plug("tasks")?`<button type="button" class="bkadd" data-a="newtask">+ New task</button>`:""}</div>`:""}<div class="bkql">${J.map(function(x){return`<button type="button" data-gg="${x[0]}">${sv(NAV[x[0]][0],16,2)}<span>${NAV[x[0]][1]}</span></button>`}).join("")}</div></section>`}
function bkFoot(R){var f=R.f,doy=Math.floor((f-new Date(f.getFullYear(),0,0))/864e5),n;
 if(bkTab==="today")n="Day "+doy;else if(bkTab==="week")n="Week "+Math.ceil(doy/7);else if(bkTab==="month")n="Month "+(f.getMonth()+1);else n=String(f.getFullYear());
 return n}
function bkItems(fk){var L=hOn()?AH():[],T=plug("tasks")?S.tasks.filter(function(t){return!t.park}):[],pend=[],done=[];
 T.filter(function(t){return t.col!=="done"&&(t.col==="doing"||(t.due&&t.due<=fk))}).sort(function(x,y){var p=x.due||"9999",q=y.due||"9999";return p<q?-1:p>q?1:0}).forEach(function(t){pend.push({k:"t",id:t.id,n:t.title,on:false,ic:t.ic})});
 L.forEach(function(h){var st=stat(h,fk);if(st==="off"||st==="skip")return;var d=st==="done";(d?done:pend).push({k:"h",id:h.id,n:h.name,on:d,ic:h.icon})});
 T.filter(function(t){return t.dt===fk}).forEach(function(t){done.push({k:"t",id:t.id,n:t.title,on:true,ic:t.ic})});
 return{pend:pend,done:done}}
function bkTop3(R){var it=bkItems(R.fk),L=it.pend.concat(it.done).slice(0,3);if(!L.length)return"";
 return`<section class="bks"><div class="bkt3h">Top 3 for today<span>the three that matter most</span></div>${L.map(function(x,i){var act=x.on?"disabled":x.k==="h"?`data-bkc="${x.id}|${R.fk}"`:`data-fdone="${x.id}"`;
  return`<div class="bkt3 tk c${i%4}${x.on?" on":""}"><span class="tkm">${x.ic?`<span class="tkmk" aria-hidden="true">${icon(x.ic,84)}</span>`:""}<span class="tkt"><small class="tkn"><span class="tka">Admit one · </span>No. ${i+1}</small><span class="nm">${esc(x.n)}</span></span></span><span class="tks"><button type="button" class="bkcirc" ${act} aria-label="${x.on?"Done: ":"Mark done: "}${esc(x.n)}">${x.on?sv("check",14,3):""}</button><small>${x.on?"Used":"Today"}</small></span></div>`}).join("")}</section>`}
/* planner focus roll (compact): a small die in the status line under the big counter picks one habit or task that is still to do */
let bkRl=null,bkDie=[0,0],bkRolling=false;
try{const f=JSON.parse(localStorage.getItem("streaks-bkfocus")||"null");if(f&&f.d===TODAY&&typeof f.id==="string"){bkRl=f;bkDie=(FACE[f.f]||[0,0]).slice()}}catch(e){}
function bkRollDieH(){return`<span class="bkrdz"><span class="die-s"><span class="die" id="bkdie" style="transform:${dieT(bkDie)}">${[1,2,3,4,5,6].map(n=>`<span class="f f${n}">${[...Array(9)].map((_,i)=>`<i${FPIP[n].includes(i+1)?' class="o"':""}></i>`).join("")}</span>`).join("")}</span></span><span class="dsh"></span></span>`}
function bkRollSub(x){var h=x.k==="h"?hbid(x.id):null;return h?"Habit"+(streaks(h).cur?" · "+streaks(h).cur+"d streak":""):"Task"}
function bkRoll(R){if(R.fk!==TODAY)return null;var it=bkItems(TODAY),n=it.pend.length,all=it.pend.concat(it.done);if(!all.length)return null;
 var cur=bkRl&&bkRl.d===TODAY?all.find(function(x){return x.k===bkRl.k&&x.id===bkRl.id}):null,txt="",btn="";
 if(cur&&!cur.on){var act=cur.k==="h"?`data-bkc="${cur.id}|${TODAY}"`:`data-fdone="${cur.id}"`;
  txt=`Focus now: <b>${esc(cur.n)}</b> <small>${esc(bkRollSub(cur))}</small>`;
  btn=`<button type="button" class="bkrb ok" ${act} aria-label="Mark done: ${esc(cur.n)}" title="Mark done">${sv("check",14,3)}</button>`+(n>1?`<button type="button" class="bkrb" id="bkrollb" data-bkroll="1" title="Pick a different one">Re-roll</button>`:"")}
 else if(n){if(cur)txt=`Done: <b>${esc(cur.n)}</b>. Roll for the next one.`;btn=`<button type="button" class="bkrb" id="bkrollb" data-bkroll="1" title="Pick something to do right now">${cur?"Roll next":"Roll"}</button>`}
 return{txt:txt,ctl:`<span class="bkroll" id="bkroll"><span class="bkrd" aria-hidden="true">${bkRollDieH()}</span>${btn}</span>`}}
function bkRollLand(x,face){bkRl={d:TODAY,k:x.k,id:x.id,f:face};try{localStorage.setItem("streaks-bkfocus",JSON.stringify(bkRl))}catch(e){}bkRolling=false;render();var b=document.getElementById("bkrollb");if(b)b.focus({preventScroll:true})}
function bkRollGo(){if(bkRolling)return;var pool=bkItems(TODAY).pend;if(!pool.length)return;
 var opts=pool.length>1&&bkRl?pool.filter(function(x){return!(x.k===bkRl.k&&x.id===bkRl.id)}):pool,pick=opts[Math.floor(Math.random()*opts.length)],face=1+Math.floor(Math.random()*6),die=document.getElementById("bkdie"),tx=document.getElementById("bkrn");
 bkRolling=true;
 if(matchMedia("(prefers-reduced-motion: reduce)").matches||!die||!tx){bkDie=FACE[face].slice();return bkRollLand(pick,face)}
 var t=FACE[face],nx=Math.floor(bkDie[0]/360)*360+720+t[0],ny=Math.floor(bkDie[1]/360)*360+1080+t[1];bkDie=[nx,ny];
 document.querySelectorAll("#bkroll .bkrb").forEach(function(b){b.disabled=true});
 var ds=die.parentNode;ds.classList.remove("hop");void ds.offsetWidth;ds.classList.add("hop");
 die.style.transition="transform 1.45s cubic-bezier(.12,.7,.18,1)";die.style.transform=dieT(bkDie);
 var el=0,dl=55,ix=-1;
 (function step(){if(el>=1350)return bkRollLand(pick,face);
  var k;do{k=Math.floor(Math.random()*pool.length)}while(pool.length>1&&k===ix);ix=k;var n=document.getElementById("bkrn");
  if(n)n.innerHTML="Rolling: <b>"+esc(pool[k].n)+"</b>";
  el+=dl;setTimeout(step,dl);dl*=1.13})()}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-bkroll]");if(b){e.preventDefault();bkRollGo()}});
function bkRing(R){if(!hOn())return"";var L=AH();if(!L.length)return"";var p=0,b=0;
 if(bkTab==="today"){var sc=L.filter(function(h){return stat(h,R.fk)!=="off"}),st=dayStats(R.fk,L),a=st[0];b=st[1];
  var part=sc.filter(function(h){var e=E(R.fk,h.id);return stat(h,R.fk)==="pend"&&(h.type==="num"||h.type==="dur")&&e&&e.v>0});
  p=b?Math.min(a<b?.99:1,(a+part.reduce(function(x,h){return x+Math.min(.99,(E(R.fk,h.id).v||0)/(h.target||1))},0))/b):0}
 else{var r=rngA(L,R.f,R.t);b=r[1];p=b?Math.min(1,r[0]/b):0}
 var tip="",pct=Math.round(p*100),mxs=0;L.forEach(function(h){mxs=Math.max(mxs,streaks(h).cur)});
 var row=function(a,v){return`<div class="r"><span>${a}</span><b>${v}</b></div>`};
 if(bkTab==="today"){var da=dayStats(R.fk,L),tot=da[1],dn=da[0],pn=0,pt=0;
  var sc2=L.filter(function(h){return stat(h,R.fk)!=="off"});
  sc2.forEach(function(h){if(stat(h,R.fk)==="pend"){pn++;var e=E(R.fk,h.id);if((h.type==="num"||h.type==="dur")&&e&&e.v>0)pt++}});
  tip=`<b class="t">${bkOff===0?"Today’s progress":"Progress that day"}</b>`+row("Habits done",dn+" of "+tot)+row("Still to do",Math.max(0,tot-dn))+(pt?row("Partly done",pt):"")+row("Progress",pct+"%")+(mxs?row("Best active streak",mxs+" day"+(mxs===1?"":"s")):"")+`<i class="bar"><u style="width:${pct}%"></u></i>`}
 else{var ra=rngA(L,R.f,R.t);tip=`<b class="t">Progress this ${bkTab}</b>`+row("Check-ins done",ra[0]+" of "+ra[1])+row("Missed or left",Math.max(0,ra[1]-ra[0]))+row("Progress",pct+"%")+(mxs?row("Best active streak",mxs+" day"+(mxs===1?"":"s")):"")+`<i class="bar"><u style="width:${pct}%"></u></i>`}
 var dtp=function(a,b,c){return'<span class="bkrd" aria-hidden="true"><small>'+a+"</small><b>"+b+"</b><small>"+c+"</small></span>"},fd=R.f,mo=fd.toLocaleDateString("en",{month:"short"}),
  dt=bkTab==="today"?dtp(fd.toLocaleDateString("en",{weekday:"short"}),fd.getDate(),mo):bkTab==="week"?dtp("Week",Math.ceil(Math.floor((fd-new Date(fd.getFullYear(),0,0))/864e5)/7),mo):bkTab==="month"?dtp("Month",mo,fd.getFullYear()):dtp("Year",fd.getFullYear(),"Review");
 return`<div class="bkring" tabindex="0" aria-label="${bkTab==="today"?R.f.toLocaleDateString("en",{weekday:"long",month:"long",day:"numeric"})+". ":""}${pct}% done. Hover or focus for details">${funRing(p,b>0,true)}${dt}<div class="bkrtip" role="tooltip">${tip}</div></div>`}
