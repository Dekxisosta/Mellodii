/* focused seconds: only focus phases count, and only while running */
const tmAcc=t=>{const r=TM[t.id];if(!r)return 0;const n=Date.now();return r.acc+(r.fstart?Math.max(0,(Math.min(n,r.end||n)-r.fstart)/1000):0)};
const fmtN=n=>String(+(+n).toFixed(1));
function tmSave(){try{const o={};S.timers.forEach(t=>{if(TM[t.id])o[t.id]=TM[t.id]});localStorage.setItem(TMK,JSON.stringify(o))}catch(e){}}
function tmLoad(){try{const o=JSON.parse(localStorage.getItem(TMK)||"{}");S.timers.forEach(t=>{const r=o[t.id];if(!r||typeof r!=="object"||!PH[r.ph])return;if(t.mode!=="pomo"&&r.ph!=="focus")return;
  TM[t.id]={ph:r.ph,end:+r.end||0,left:+r.left||0,acc:+r.acc||0,fstart:+r.fstart||0,round:+r.round||0,done:!!r.done}})}catch(e){}
 if(S.timers.some(t=>TM[t.id]&&TM[t.id].end))tmRun()}

/* what a timer counts towards: a duration habit or a task */
const tmHid=t=>/^t:/.test(t.link||"")&&!plug("tasks");
function tmLink(t){const m=/^([ht]):(.+)$/.exec(t.link||"");if(!m)return null;if(m[1]==="t"&&!plug("tasks"))return null;if(m[1]==="h"&&!hOn())return null;
 if(m[1]==="h"){const h=hbid(m[2]);return h&&!h.archived&&h.type==="dur"?{k:"h",o:h,name:h.name}:{k:"x"}}
 const k=tk(m[2]);return k?{k:"t",o:k,name:k.title}:{k:"x"}}
const tmOk=t=>{const L=tmLink(t);return !!L&&L.k!=="x"};
function tmLinkOpts(sel){const hs=AH().filter(h=>h.type==="dur"),ts=plug("tasks")?S.tasks.filter(x=>x.col!=="done"||sel==="t:"+x.id):[];
 const o=(v,l)=>`<option value="${v}" ${v===sel?"selected":""}>${esc(l)}</option>`;
 const hv=hs.map(h=>o("h:"+h.id,h.name)).join(""),tv=ts.map(x=>o("t:"+x.id,x.title)).join("");
 return o("","Nothing (just a timer)")+(hv?`<optgroup label="Duration habits">${hv}</optgroup>`:"")+(tv?`<optgroup label="Tasks">${tv}</optgroup>`:"")}

/* shared form: p="" is the new-timer card, p="e" is the edit dialog */
function tmForm(p,d,lock){const f=n=>`tm${p}${n}`,po=lock?lock==="pomo":d.k==="pomo";
 const num=(n,v,cap,mn,mx,ph)=>`<div><input type="number" id="${f(n)}" min="${mn}" max="${mx}" inputmode="numeric" placeholder="${ph}" value="${esc(v)}" aria-label="${esc(cap)}"><span class="mini" style="padding:4px 0 0;display:block">${esc(cap)}</span></div>`;
 return `<div class="tmf"><div class="tmr2"${lock?' style="grid-template-columns:minmax(0,1fr)"':""}><div><label for="${f("n")}">Name</label><input type="text" id="${f("n")}" maxlength="30" placeholder="e.g. Deep work, Tea" value="${esc(d.n)}"></div>
 ${lock?`<input type="hidden" id="${f("k")}" value="${lock}">`:`<div><label for="${f("k")}">Type</label><select id="${f("k")}"><option value="cd" ${po?"":"selected"}>Countdown</option><option value="pomo" ${po?"selected":""}>Pomodoro</option></select></div>`}</div>
 <div class="tmcd" ${po?"hidden":""}><label>Duration</label><div class="g3">${num("h",d.h,"hours",0,99,"0")}${num("m",d.m,"minutes",0,999,"25")}${num("s",d.s,"seconds",0,59,"0")}</div>${p===""||lock?`<div class="tmq">${[1,5,10,25,45,60].map(m=>`<button class="btn ghost sm" data-tact="fill" data-qm="${m}">${m} min</button>`).join("")}</div>`:""}<p class="mini" id="${f("ht")}" style="padding:6px 0 0" aria-live="polite"></p></div>
 <div class="tmpo" ${po?"":"hidden"}><label>Pomodoro cycle</label><div class="g4">${num("w",d.w,"focus (min)",1,999,"25")}${num("b",d.b,"short break (min)",1,999,"5")}${num("g",d.g,"long break (min)",1,999,"15")}${num("v",d.v,"rounds per cycle",2,12,"4")}</div><label class="tmck"><input type="checkbox" id="${f("a")}" ${d.a?"checked":""}>Start the next phase automatically</label></div>
 <label for="${f("l")}">Count towards</label><select id="${f("l")}">${tmLinkOpts(d.l)}</select>
 <p class="mini" style="padding:4px 0 0">Habits get your focused minutes (adjustable)${plug("tasks")?"; tasks ask if you finished":""}.</p></div>`}
const tmGet=p=>{const g=n=>document.getElementById("tm"+p+n),v=n=>(g(n)||{}).value||"";return{n:v("n"),k:v("k")||"cd",h:v("h"),m:v("m"),s:v("s"),w:v("w"),b:v("b"),g:v("g"),v:v("v"),a:!!(g("a")||{}).checked,l:v("l")}};
/* the time a linked duration habit asks for each day, in seconds */
const tmGoalSec=l=>{const m=/^h:(.+)$/.exec(l||"");if(!m)return 0;const h=hbid(m[1]);return h&&!h.archived&&h.type==="dur"&&+h.target>0?Math.round(+h.target*60):0};
function tmParse(d){const I=x=>Math.max(0,Math.floor(+x||0)),po=d.k==="pomo",t={name:(d.n.trim()||(tmLink({link:d.l})||{}).name||(po?"Pomodoro":"Timer")).slice(0,30),mode:po?"pomo":"cd",link:d.l||""};
 if(po){const w=I(d.w),b=I(d.b),g=I(d.g),v=I(d.v);
  if(w<1||b<1||g<1)return{err:"Focus and break lengths need at least 1 minute each."};
  if(w>999||b>999||g>999)return{err:"Keep each phase under 999 minutes."};
  if(v<2||v>12)return{err:"Rounds per cycle: choose between 2 and 12."};
  t.pomo={w,b,g,v,a:!!d.a};t.sec=w*60}
 else{let sec=I(d.h)*3600+I(d.m)*60+I(d.s);if(sec<1)sec=tmGoalSec(d.l);
  if(sec<1)return{err:"Set a duration of at least one second, or count towards a habit that has a time target."};if(sec>99*3600)return{err:"Keep it under 99 hours."};t.sec=sec}
 return{t}}

function tmCard(t){const st=tmState(t),r=TM[t.id],ph=tmPh(t),pm=t.mode==="pomo",L=tmLink(t),l=tmLeft(t),tot=tmPhSec(t,ph),pc=tot?Math.round((1-l/tot)*100):0,acc=tmAcc(t),ok=L&&L.k!=="x";
 const link=t.link&&!tmHid(t)?(ok?`<span class="tag" style="margin:0">${L.k==="h"?"Habit":"Task"}: ${esc(L.name)}</span>`:`<span class="tag" style="margin:0;color:var(--acc)">Linked item is missing</span>`):"";
 let main;
 if(st==="run")main=`<button class="btn sm" data-tact="pause" data-tid="${t.id}">Pause</button>`;
 else if(st==="pause")main=`<button class="btn sm" data-tact="start" data-tid="${t.id}">${pm&&r.left>=tot-.5?"Start "+PH[ph].toLowerCase():"Resume"}</button>`;
 else if(st==="done")main=ok?`<button class="btn sm" data-tact="log" data-tid="${t.id}">Log session</button><button class="btn ghost sm" data-tact="restart" data-tid="${t.id}">Run again</button>`:`<button class="btn sm" data-tact="restart" data-tid="${t.id}">Run again</button>`;
 else main=`<button class="btn sm" data-tact="start" data-tid="${t.id}">Start</button>`;
 const rd=r?r.round:0,v=pm?t.pomo.v:0;
 const pmx=pm?`<div class="tmph">${["focus","short","long"].map(k=>`<span class="${k===ph?"on":""}">${PH[k]}</span>`).join("")}</div><div class="mini" style="padding:0">${ph==="focus"?`Round ${rd%v+1} of ${v}`:`Round ${rd%v||v} of ${v} done`}${rd?` · ${rd} focus round${rd>1?"s":""} this session`:""}</div>`:"";
 const trk=(pm||ok)&&st!=="idle"?`<div class="mini" style="padding:0">Focused <b data-tmt="${t.id}">${tmFmt(acc)}</b></div>`:"";
 const lg=ok&&st!=="done"&&st!=="idle"&&acc>=1?`<button class="btn ghost sm" data-tact="log" data-tid="${t.id}">Stop and log</button>`:"";
 const sk=pm&&st!=="idle"?`<button class="btn ghost sm" data-tact="skip" data-tid="${t.id}">Skip</button>`:"";
 return `<div class="card tmc ${st} ${pm&&ph!=="focus"?"brk":""}"><div class="tmh"><b>${esc(t.name)}</b><div class="tmcrud"><button type="button" class="btn ghost sm" data-tact="snd" data-tid="${t.id}" title="Sound" aria-label="Sound settings for ${esc(t.name)}">${sv("tmsnd",15)}</button><button type="button" class="btn ghost sm" data-tact="edit" data-tid="${t.id}" title="Edit" aria-label="Edit ${esc(t.name)}">${sv("pen",15)}</button><button type="button" class="btn ghost sm" data-tact="dup" data-tid="${t.id}" title="Duplicate" aria-label="Duplicate ${esc(t.name)}">${sv("tmcopy",15)}</button><button type="button" class="btn ghost sm" data-tact="del" data-tid="${t.id}" title="Delete" aria-label="Delete ${esc(t.name)}">${sv("tmtrash",15)}</button></div></div><div class="mini" style="padding:0">${pm?t.pomo.w+" / "+t.pomo.b+" / "+t.pomo.g+" min":tmDur(t.sec)}</div>${link}${pmx}<div class="tm" data-tmc="${t.id}" aria-live="off">${tmFmt(l)}</div><div class="pbar"><i data-tmp="${t.id}" style="width:${pc}%"></i></div>${trk}${st==="done"?`<em class="msg">Time’s up</em>`:""}<div class="row">${main}${sk}${lg}${st==="idle"?"":`<button class="btn ghost sm" data-tact="reset" data-tid="${t.id}">Reset</button>`}<button class="btn ghost sm" data-tact="focus" data-tid="${t.id}" style="margin-left:auto" aria-label="Open focus mode for ${esc(t.name)}">Focus</button></div></div>`}
const TMT=[["pomo","Pomodoros","tmpomo"],["cd","Timers","tmglass"],["lib","Sound library","tmsnd"]];
const tmTabs=()=>{const c=TMT.find(x=>x[0]===tmTab);return NB(sv(c[2],18,2)+"<span>"+c[1]+"</span>",`<div class="dtabs" role="tablist" aria-label="Timer sections">${TMT.map(([k,l,i])=>`<button type="button" role="tab" data-tmtab="${k}" aria-selected="${k===tmTab}" class="${k===tmTab?"on":""}" tabindex="${k===tmTab?0:-1}">${sv(i,18,2)}<span>${l}</span></button>`).join("")}</div>`)};
function tmSetTab(k){tmTab=k;tmFocus=null;tmD=tmD0();try{localStorage.setItem("streaks-tmtab",k)}catch(e){}render();$("#main").scrollTop=0;const f=document.querySelector(".dtabs .on");if(f)f.focus({preventScroll:true})}
const tmSndOpts=sel=>{const cs=S.tsnd.cs||[];return Object.entries(SNDN).map(([v,n])=>`<option value="${v}" ${v===sel?"selected":""}>${n}</option>`).join("")+(cs.length?`<optgroup label="Your sounds">${cs.map(c=>`<option value="c:${c.id}" ${"c:"+c.id===sel?"selected":""}>${esc(c.name)}</option>`).join("")}</optgroup>`:"")};
/* the sound library: every sound, its volume and pitch, and where it is used */
function tmLibCard(){const sd=S.tsnd,cs=sd.cs||[],used=k=>S.timers.filter(t=>t.snd&&(t.snd.f===k||(t.mode==="pomo"&&t.snd.b===k))).length;
 const tiles=[["a",SNDN.a],["b",SNDN.b],["beep",SNDN.beep],...cs.map(c=>["c:"+c.id,c.name,c.id])].map(([k,n,id])=>{const o=tmSV(k),u=used(k);
  return `<div class="card tmc"><div class="tmh"><b>${esc(n)}</b><div class="tmcrud"><button type="button" class="btn ghost sm" data-tsed="${esc(k)}" title="Edit" aria-label="Edit ${esc(n)}">${sv("pen",15)}</button>${id?`<button type="button" class="btn ghost sm" data-tcdel="${id}" title="Delete" aria-label="Delete ${esc(n)}">${sv("tmtrash",15)}</button>`:""}</div></div><div class="mini" style="padding:0">${id?"Added by you":"Built in"} · ${u?"used by "+u+" timer"+(u>1?"s":""):"not used"}</div><div class="mini" style="padding:0">Volume ${o.v}% · Pitch ${tmPF(o.p)}</div><div class="row"><button type="button" class="btn sm tmsb" data-tsplay="${esc(k)}">${sv("tmsnd",14)}Play</button></div></div>`}).join("");
 return `<div class="card" id="tmsnd"><label for="tsvol" style="margin-top:0">Master volume <span id="tsvoll">${sd.vol}%</span></label><input type="range" id="tsvol" min="0" max="100" step="5" value="${sd.vol}"><p class="mini" id="sndln" style="padding:6px 0 0">${sndLine()}</p></div>
 <div class="tmg"><button type="button" class="tmadd" data-tsadd="1">${sv("plus",26,2)}<span>Add a sound</span><small class="mini" style="padding:0">${TSMAX-cs.length} slot${TSMAX-cs.length===1?"":"s"} left</small></button>${tiles}</div>`}
/* sound library dialogs: add a sound, edit a sound */
function tsAddOpen(){tsEk=null;$("#tsedb").innerHTML=`<h2>Add a sound</h2><p class="sub" style="margin:0">MP3, WAV, OGG or M4A. Up to 30 seconds and 800 KB, ${TSMAX-(S.tsnd.cs||[]).length} slot${TSMAX-(S.tsnd.cs||[]).length===1?"":"s"} left.</p><label for="tsfile">File</label><input type="file" id="tsfile" accept="audio/*"><label for="tsname">Name</label><input type="text" id="tsname" maxlength="40" placeholder="Taken from the file name"><p class="mini" id="tsmsg" style="padding:8px 0 0;color:var(--acc)" role="alert"></p><div class="row" style="margin-top:16px;justify-content:flex-end;gap:8px"><button type="button" class="btn ghost" data-tsx="1">Cancel</button><button type="button" class="btn" data-tsaddgo="1">Add sound</button></div>`;$("#tsedlg").showModal()}
function tsAddGo(){const f=($("#tsfile").files||[])[0],msg=t=>{$("#tsmsg").textContent=t};
 if(!f)return msg("Choose an audio file first.");
 if(!(f.type.startsWith("audio/")||/\.(mp3|wav|ogg|oga|m4a|aac|flac|webm)$/i.test(f.name)))return msg("That doesn’t look like an audio file.");
 if((S.tsnd.cs||[]).length>=TSMAX)return msg("You can keep up to "+TSMAX+" sounds. Delete one first.");
 if(f.size>800*1024)return msg("That file is "+Math.round(f.size/1024)+" KB. Keep it under 800 KB.");
 const r=new FileReader();r.onerror=()=>msg("Couldn’t read that file.");
 r.onload=()=>{const data=r.result,a=new Audio();
  a.onerror=()=>msg("Your browser can’t play that file.");
  a.onloadedmetadata=()=>{if(a.duration>30)return msg("That sound is "+Math.round(a.duration)+" seconds. Keep it under 30.");
   const c={id:uid(),name:($("#tsname").value.trim()||f.name.replace(/\.[^.]+$/,"")).slice(0,40)||"My sound",data};const old=S.tsnd.cs||[];S.tsnd.cs=[...old,c];try{localStorage.setItem("streaks-v1",sJson())}catch(x){S.tsnd.cs=old;return msg("Your browser has no room left to store this sound. Delete a sound or photo first.")}save();$("#tsedlg").close();tmPlay("c:"+c.id,S.tsnd.vol)};
  a.src=data};
 r.readAsDataURL(f)}
function tsEditOpen(k){tsEk=k;const c=k.startsWith("c:")?(S.tsnd.cs||[]).find(x=>"c:"+x.id===k):null,o=tmSV(k);if(k.startsWith("c:")&&!c)return;
 $("#tsedb").innerHTML=`<h2>${c?"Edit sound":"Sound settings"}</h2>${c?`<label for="tsname">Name</label><input type="text" id="tsname" maxlength="40" value="${esc(c.name)}">`:`<p class="sub" style="margin:0">${esc(SNDN[k])}</p>`}<label>Volume <span>${o.v}%</span></label><input type="range" data-ssv="${esc(k)}" min="0" max="100" step="5" value="${o.v}" aria-label="Volume"><label>Pitch <span>${tmPF(o.p)}</span></label><input type="range" data-ssp="${esc(k)}" min="-12" max="12" step="1" value="${o.p}" aria-label="Pitch"><p class="mini" style="padding:8px 0 0">Pitch is in semitones; on recorded sounds it also changes the speed, like a record.</p><div class="row" style="margin-top:16px;justify-content:space-between"><button type="button" class="btn ghost" data-tsplay="${esc(k)}">Play</button><button type="button" class="btn" data-tsx="1">Done</button></div>`;$("#tsedlg").showModal()}
/* per-timer sound dialog */
function openTsd(t){tsTid=t.id;const pm=t.mode==="pomo",o=t.snd,row=(k,lab)=>`<label for="tsd${k}">${lab}</label><div class="row" style="gap:8px"><select id="tsd${k}" data-tsel="${k}">${tmSndOpts(o[k])}</select><button type="button" class="btn ghost sm" data-tsp="${k}">Play</button></div>`;
 $("#tsdb").innerHTML=`<h2>Sound</h2><p class="sub" style="margin:0">${esc(t.name)}</p>${row("f",pm?"When a focus round ends":"When the timer ends")}${pm?row("b","When a break ends"):""}<label for="tsdv">Volume <span id="tsdvl">${o.v}%</span></label><input type="range" id="tsdv" min="0" max="100" step="5" value="${o.v}"><p class="mini" style="padding:8px 0 0">Upload sounds and set the volume and pitch of each in the Sound library.</p><div class="row" style="margin-top:16px;justify-content:space-between;flex-wrap:wrap"><button type="button" class="btn ghost" data-tsgo="1">Sound library</button><button type="button" class="btn" data-tsdone="1">Done</button></div>`;
 $("#tsdlg").showModal();const f=$("#tsdf");if(f)f.focus()}
/* phones and tablets: say once, on the first visit to Timers, what the alarm can and cannot do */
let tmWarned=false;
function tmWarn(){if(tmWarned||!matchMedia("(pointer:coarse)").matches)return;try{if(localStorage.getItem("streaks-tmwarn"))return}catch(e){}tmWarned=true;
 uiAsk({title:"Don’t rely on this as an alarm",ok:"Got it",msg:"These timers are not like your phone’s clock app.\n\n• Sounds follow your media volume (the one for music and videos), not your alarm or ringtone volume. If media is turned down or muted, you will hear nothing.\n\n• With headphones or a speaker connected, the sound may play there instead.\n\n• If you lock your screen, switch to another app or leave this one for a while, the sound may come late or not at all.\n\n• If you close the app, it will not ring.\n\nFor anything you must not miss, such as waking up, medicine or cooking, use your phone’s clock app."}).then(()=>{try{localStorage.setItem("streaks-tmwarn","1")}catch(e){}})}
function vTimer(){if(tmFocus){const ft=S.timers.find(x=>x.id===tmFocus);if(ft)return vTmFocus(ft);tmFocus=null}
 const tabs=tmTabs();
 if(tmTab==="lib")return tabs+head("Sound library","Your sounds, their volume and pitch, and which timers use them.")+tmLibCard();
 const pm=tmTab==="pomo",cards=S.timers.filter(t=>(t.mode==="pomo")===pm).map(tmCard).join("");
 return tabs+head(pm?"Pomodoros":"Timers",pm?"Focus rounds with short and long breaks. Link one to a duration habit to log your focused minutes"+(plug("tasks")?", or to a task to check it off.":"."):"Countdowns for anything. Link one to a duration habit to log your minutes"+(plug("tasks")?", or to a task to check it off.":"."))+`<div class="tmg"><button type="button" class="tmadd" data-tact="new" data-k="${pm?"pomo":"cd"}">${sv("plus",26,2)}<span>${pm?"New Pomodoro":"New timer"}</span></button>${cards}</div>`}

/* edit dialog */
/* focus mode: one timer, full screen, ring of 60 ticks */
const tmOp=(i,on)=>i<on?1:Math.max(.1,.6-(i-on)*.022);
const tmOn=f=>Math.min(60,Math.max(0,Math.ceil(f*60-1e-6)));
function tmRingSet(svg,frac){const on=tmOn(frac);svg.querySelectorAll("path").forEach((p,i)=>{p.style.opacity=tmOp(i,on).toFixed(2)})}
function tmRingSvg(id,frac,label){const c=170,r1=134,r2=160,on=tmOn(frac),pt=(r,a)=>{const q=a*Math.PI/180;return(c+r*Math.cos(q)).toFixed(1)+" "+(c+r*Math.sin(q)).toFixed(1)};let d="";
 for(let i=0;i<60;i++){const a=i*6-90;d+=`<path d="M${pt(r1,a-1.3)}L${pt(r2,a-2.1)}L${pt(r2,a+2.1)}L${pt(r1,a+1.3)}Z" style="opacity:${tmOp(i,on).toFixed(2)}"/>`}
 return `<svg class="tmfsv" viewBox="0 0 340 340" data-tmring="${id}" fill="#fff" role="img" aria-label="${esc(label)}">${d}</svg>`}
function tmGoalBase(g){const st=g.start||"0000",hs=(g.hids||[]).map(hbid).filter(h=>h&&h.type==="dur");let m=0;Object.keys(S.logs).forEach(d=>{if(d<st)return;hs.forEach(h=>{const e=E(d,h.id);if(e&&+e.v>0)m+=+e.v})});return m*60}
function tmGoals(L){if(!L||L.k==="x"||!plug("goals"))return[];const ids=L.k==="h"?goalsOfHabit(L.o.id):goalsOfTask(L.o.id);return ids.map(i=>S.goals.find(g=>g.id===i)).filter(g=>g&&gst(g)!=="archived")}
function tmGoalCards(t,L,acc){const live=L&&L.k==="h";return tmGoals(L).map(g=>{const b=tmGoalBase(g),im=/<img/.test(icon(g.icon,40));
 return `<div class="tmfg" style="--gc:${esc(g.color||"var(--acc)")}"><span class="tmfs${im?"":" bi"}">${icon(g.icon,im?40:28)}</span><div><small>Goal</small><b>${esc(g.name)}</b><span class="tmfq"><i data-tmg="${t.id}" data-base="${b}" data-live="${live?1:0}">${tmDur(Math.round(b+(live?acc:0)))}</i> drained so far</span></div></div>`}).join("")}
function vTmFocus(t){const st=tmState(t),r=TM[t.id],ph=tmPh(t),pm=t.mode==="pomo",L=tmLink(t),l=tmLeft(t),tot=tmPhSec(t,ph),frac=tot?Math.max(0,Math.min(1,l/tot)):0,acc=tmAcc(t),ok=!!L&&L.k!=="x",rd=r?r.round:0,v=pm?t.pomo.v:0,
 txt=tmFmt(l),lab=st==="done"?"Time’s up":pm?PH[ph]:"Timer",id=t.id,
 stl={idle:"Ready",run:"Running",pause:"Paused",done:"Finished"}[st];
 let main;
 if(st==="run")main=`<button type="button" class="tmfbt" data-tact="pause" data-tid="${id}">Pause</button>`;
 else if(st==="pause")main=`<button type="button" class="tmfbt" data-tact="start" data-tid="${id}">${pm&&r.left>=tot-.5?"Start "+PH[ph].toLowerCase():"Resume"}</button>`;
 else if(st==="done")main=(ok?`<button type="button" class="tmfbt" data-tact="log" data-tid="${id}">Log session</button>`:"")+`<button type="button" class="tmfbt${ok?" g":""}" data-tact="restart" data-tid="${id}">Run again</button>`;
 else main=`<button type="button" class="tmfbt" data-tact="start" data-tid="${id}">Start</button>`;
 const g=(a,n)=>`<button type="button" class="tmfbt g" data-tact="${a}" data-tid="${id}">${n}</button>`,
  chips=`<span>${stl}</span><span>${pm?"Pomodoro · "+t.pomo.w+" / "+t.pomo.b+" / "+t.pomo.g+" min":"Countdown · "+tmDur(t.sec)}</span>`+(t.link&&!tmHid(t)?`<span>${ok?(L.k==="h"?"Habit: ":"Task: ")+esc(L.name):"Linked item is missing"}</span>`:""),
  phs=pm?`<div class="tmfk tmfp" aria-label="Pomodoro phase">${["focus","short","long"].map(k=>`<span class="${k===ph?"on":""}">${PH[k]}</span>`).join("")}</div><div class="tmfn">${ph==="focus"?`Round ${rd%v+1} of ${v}`:`Round ${rd%v||v} of ${v} done`}${rd?` · ${rd} focus round${rd>1?"s":""} this session`:""}</div>`:"",
  trk=(pm||ok)&&st!=="idle"?`<div class="tmfn">Focused <b data-tmt="${id}">${tmFmt(acc)}</b></div>`:"";
 const hic=L&&L.k==="h"?icon(L.o.icon,38):"",him=/<img/.test(hic),hv=hic?`<span class="tmfs tmfhs${him?"":" bi"}" style="--gc:${esc(L.o.color||"var(--acc)")}">${hic}</span>`:"";
 return `<div class="tmfo" role="region" aria-label="Focus mode: ${esc(t.name)}"><div class="tmfh"><button type="button" class="tmfb" data-tact="back"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Back to timers</button></div><div class="tmfr">${tmRingSvg(id,frac,lab+", "+txt)}<div class="tmft${txt.length>5?" sm":""}" data-tmc="${id}" aria-live="off">${txt}</div></div><div class="tmfl">${esc(lab)}</div><div class="tmfd">${hv}<h1>${esc(t.name)}</h1><div class="tmfk">${chips}</div>${phs}${trk}${tmGoalCards(t,L,acc)}<div class="tmfa">${main}${pm&&st!=="idle"?g("skip","Skip"):""}${ok&&st!=="done"&&st!=="idle"&&acc>=1?g("log","Stop and log"):""}${st==="idle"?"":g("reset","Reset")}${g("snd","Sound")}${g("edit","Edit")}</div></div></div>`}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&tmFocus&&view==="timer"&&!document.querySelector("dialog[open]")){tmFocus=null;render()}});

function openTm(t,k){tmNewK=t?null:k;tmEid=t?t.id:null;const po=t?t.mode==="pomo":k==="pomo",p=(t&&t.pomo)||{};
 $("#tmet").textContent=t?"Edit timer":po?"New Pomodoro":"New timer";$("#tmesv").textContent=t?"Save timer":po?"Add Pomodoro":"Add timer";
 $("#tmef").innerHTML=t?tmForm("e",{n:t.name,k:t.mode,h:Math.floor(t.sec/3600)||"",m:Math.floor(t.sec%3600/60)||"",s:t.sec%60||"",w:String(po?p.w:25),b:String(po?p.b:5),g:String(po?p.g:15),v:String(po?p.v:4),a:po?p.a!==false:true,l:t.link||""}):tmForm("e",tmD0(),k);
 tmHint("e");$("#tmeerr").textContent="";$("#tmenote").hidden=!t||tmState(t)==="idle";$("#tmdlg").showModal();$("#tmen").focus();if(t)$("#tmen").select()}
async function saveTm(){if(tmNewK){const r=tmParse(tmGet("e")),er=$("#tmeerr");if(r.err){er.textContent=r.err;return}
 S.timers.push({id:"t"+uid(),...r.t,snd:{f:S.tsnd.f||"a",b:S.tsnd.b||"b",v:100}});tmNewK=null;save();$("#tmdlg").close();render();return}
 const t=S.timers.find(x=>x.id===tmEid);if(!t){$("#tmdlg").close();return}
 const r=tmParse(tmGet("e")),er=$("#tmeerr");if(r.err){er.textContent=r.err;return}
 const n=r.t,po=n.mode==="pomo",chg=n.mode!==t.mode||n.sec!==t.sec||(po&&(n.pomo.w!==t.pomo.w||n.pomo.b!==t.pomo.b||n.pomo.g!==t.pomo.g));
 if(chg&&TM[t.id]){const a=Math.round(tmAcc(t));if(a>=60&&!await uiConfirm("Changing the type or lengths resets this timer and discards the "+tmFmt(a)+" it has tracked. Continue?"))return;delete TM[t.id]}
 t.name=n.name;t.mode=n.mode;t.sec=n.sec;t.link=(!plug("tasks")&&/^t:/.test(t.link||"")&&!n.link)?t.link:n.link;if(po)t.pomo=n.pomo;else delete t.pomo;
 tmSave();save();if(tmTab!=="lib")tmTab=t.mode;$("#tmdlg").close();render()}
$("#tmesv").onclick=saveTm;$("#tmecx").onclick=()=>$("#tmdlg").close();
$("#tmdlg").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.tagName==="INPUT"){e.preventDefault();saveTm()}});

/* sounds */
const tmAu={};
/* browser sound permission: autoplay is blocked until the person clicks, taps or presses a key on the page */
var sndGest=false,sndFail=false,tmCtx=null;
const sndHasGest=()=>{try{if(navigator.userActivation&&navigator.userActivation.hasBeenActive)return true}catch(e){}return sndGest};
const sndBlocked=()=>sndFail||!sndHasGest();
function sndCtx(){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;return tmCtx||(tmCtx=new C())}catch(e){return null}}
function sndUnlock(){const a=sndCtx();if(a&&a.state!=="running"&&a.resume)a.resume().catch(()=>{})}
function sndAnyRun(){try{return S.timers.some(t=>TM[t.id]&&TM[t.id].end)}catch(e){return false}}
function sndLine(){return sndBlocked()?`Browser sound: <b>blocked</b> until you click or tap the page. <button type="button" class="btn ghost sm" data-sndon="1">Enable sound</button>`:`Browser sound: <b>allowed</b>. Timers can ring even while you are on another page.`}
function sndCheck(){const show=sndFail||(sndBlocked()&&sndAnyRun());let el=document.getElementById("sndpill");
 if(show){const m=sndFail?"A timer finished, but your browser blocked the sound.":"Your browser blocks timer sounds until you click or tap this page.";
  if(!el){el=document.createElement("div");el.id="sndpill";el.setAttribute("role","status");document.body.appendChild(el)}
  if(el.dataset.m!==m){el.dataset.m=m;el.innerHTML=`<span>${m}</span><button type="button" class="btn sm" data-sndon="1">Enable sound</button>`}}
 else if(el)el.remove();
 const ln=document.getElementById("sndln");if(ln){const h=sndLine();if(ln.dataset.h!==h){ln.dataset.h=h;ln.innerHTML=h}}}
function sndOnGesture(e){if(e.isTrusted===false||(e.type==="keydown"&&e.key==="Escape"))return;sndGest=true;sndFail=false;sndUnlock();["pointerdown","keydown","touchend","click"].forEach(t=>removeEventListener(t,sndOnGesture,true));if(!(e.target&&e.target.closest&&e.target.closest("#sndpill")))sndCheck()}
["pointerdown","keydown","touchend","click"].forEach(t=>addEventListener(t,sndOnGesture,true));
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("[data-sndon]")){sndGest=true;sndFail=false;sndUnlock();tmPlay(S.tsnd.f||"a",S.tsnd.vol);sndCheck()}});
setInterval(()=>{try{sndCheck()}catch(e){}},1500);
function tmBeep(vol=.8,st=0){try{const a=sndCtx();if(!a)return;
 const go=()=>{[0,.35,.7].forEach(d=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=880*Math.pow(2,st/12);o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.0001,a.currentTime+d);g.gain.exponentialRampToValueAtTime(Math.max(.0002,.3*vol),a.currentTime+d+.02);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d+.25);o.start(a.currentTime+d);o.stop(a.currentTime+d+.3)})};
 if(a.state==="running")return go();
 if(!sndHasGest()){sndFail=true;sndCheck();return}
 a.resume().then(go).catch(()=>{sndFail=true;sndCheck()})}catch(e){}}
const tmSrc=k=>k.startsWith("c:")?((S.tsnd.cs||[]).find(x=>"c:"+x.id===k)||{}).data:SND[k];
const tmSV=k=>{const o=((S.tsnd||{}).sv||{})[k]||{};return{v:o.v==null?100:o.v,p:o.p||0}};
const tmPF=p=>(p>0?"+":"")+p+" st";
function tmPlay(k,vol){const c=tmSV(k),v=Math.max(0,Math.min(1,(+vol||0)/100*c.v/100));if(k==="off"||v===0)return;const src=tmSrc(k);if(k==="beep"||!src)return tmBeep(v,c.p);
 try{const a=tmAu[k]||(tmAu[k]=new Audio(src));a.volume=v;a.preservesPitch=false;a.mozPreservesPitch=false;a.webkitPreservesPitch=false;a.playbackRate=Math.pow(2,c.p/12);a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>tmBeep(v,c.p))}catch(e){tmBeep(v,c.p)}}
const tmEffT=t=>{const m=S.tsnd.vol==null?80:S.tsnd.vol,v=t.snd&&t.snd.v!=null?t.snd.v:100;return Math.round(m*v/100)};
const tmPing=(t,w)=>{const o=t.snd||{};tmPlay(o[w]||(w==="f"?"a":"b"),tmEffT(t))};

/* running */
function tmStart(t){const now=Date.now();let r=TM[t.id];if(!r)r=TM[t.id]={ph:"focus",left:tmPhSec(t,"focus"),end:0,acc:0,fstart:0,round:0,done:false};
 r.end=now+r.left*1000;r.left=0;r.fstart=r.ph==="focus"?now:0;tmSave();tmRun()}
function tmPause(t){const r=TM[t.id];if(!r||!r.end)return;const now=Date.now();if(r.fstart){r.acc+=Math.max(0,(now-r.fstart)/1000);r.fstart=0}r.left=Math.max(0,(r.end-now)/1000);r.end=0;tmSave()}
function tmNext(t,r,now,auto){const wasF=r.ph==="focus";if(wasF)r.round++;
 r.ph=wasF?(r.round%t.pomo.v===0?"long":"short"):"focus";const len=tmPhSec(t,r.ph);r.fstart=0;
 if(auto){r.end=now+len*1000;r.left=0;if(r.ph==="focus")r.fstart=now}else{r.end=0;r.left=len}}
function tmEnd(t,now){const r=TM[t.id];if(r.fstart){r.acc+=Math.max(0,(r.end-r.fstart)/1000);r.fstart=0}
 if(t.mode==="pomo"){tmPing(t,r.ph==="focus"?"f":"b");tmNext(t,r,now,t.pomo.a)}
 else{r.end=0;r.left=0;r.done=true;tmPing(t,"f");if(tmOk(t))tmOpenLog(t)}
 tmSave()}
function tmTick(){const now=Date.now();let rr=false;
 S.timers.forEach(t=>{const r=TM[t.id];if(!r||!r.end)return;
  if(r.end<=now){tmEnd(t,now);rr=true;return}
  const l=tmLeft(t),tot=tmPhSec(t,r.ph),c=document.querySelector(`[data-tmc="${t.id}"]`),p=document.querySelector(`[data-tmp="${t.id}"]`),k=document.querySelector(`[data-tmt="${t.id}"]`);
  if(c)c.textContent=tmFmt(l);if(p)p.style.width=Math.round((1-l/tot)*100)+"%";if(k)k.textContent=tmFmt(tmAcc(t));document.querySelectorAll('[data-tmg="'+t.id+'"]').forEach(e=>{if(e.dataset.live==='1')e.textContent=tmDur(Math.round(+e.dataset.base+tmAcc(t)))});const rg=document.querySelector('[data-tmring="'+t.id+'"]');if(rg)tmRingSet(rg,tot?l/tot:0)});
 if(rr&&view==="timer")render();
 if(!S.timers.some(t=>TM[t.id]&&TM[t.id].end)){clearInterval(tmi);tmi=null}}
const tmRun=()=>{if(!tmi)tmi=setInterval(tmTick,250)};

/* session log dialog */
function tmOpenLog(t){const d=$("#tldg");if(d.open){if(tlId!==t.id&&!tmQ.includes(t.id))tmQ.push(t.id);return}tmFillLog(t);d.showModal()}
function tmFillLog(t){const L=tmLink(t),a=Math.round(tmAcc(t));tlId=t.id;let h=`<h2>Session finished</h2><p class="sub" style="margin:0">${esc(t.name)}${L&&L.k!=="x"?" · "+esc(L.name):""}</p><div class="tlbig">${tmFmt(a)}</div><p class="mini" style="padding:0;text-align:center">focused time tracked by the timer</p>`;
 const foot=b=>`<div class="row" style="margin-top:22px;justify-content:flex-end;gap:8px"><button class="btn ghost" data-tl="x" style="margin-right:auto">Discard</button><button class="btn ghost" data-tl="c">Cancel</button>${b}</div>`;
 if(!L||L.k==="x")h+=`<p class="sub" style="margin:18px 0 0">The item this timer was linked to no longer exists, so there is nothing to log to.</p>`+foot("");
 else if(L.k==="h"){const hb=L.o,e=E(TODAY,hb.id)||{},mins=a>0?Math.max(1,Math.round(a/60)):0;
  h+=`<label for="tlm">Minutes to log</label><div class="row" style="gap:8px"><input type="number" id="tlm" min="0" step="any" inputmode="decimal" value="${mins}" style="flex:1"><button class="btn ghost sm" data-tl="d:-5">−5</button><button class="btn ghost sm" data-tl="d:-1">−1</button><button class="btn ghost sm" data-tl="d:1">+1</button><button class="btn ghost sm" data-tl="d:5">+5</button></div>
  <div class="tmq"><button class="btn ghost sm" data-tl="m" data-m="${mins}">Reset to timer value</button></div>
  <p class="mini" id="tlp" style="padding:12px 0 0"></p>
  <p class="mini" style="padding:6px 0 0">Stepped away? Lower the minutes to the time you really worked. They are added to today’s total for ${esc(hb.name)}.</p>`+foot(`<button class="btn" data-tl="save">Log time</button>`)}
 else{const k=L.o;
  h+=k.col==="done"?`<p class="tlq">“${esc(k.title)}” is already marked done.</p>`+foot(""):`<p class="tlq">Did you finish “${esc(k.title)}”?</p><p class="mini" style="padding:0">“Not yet” moves it to In progress if it is still in To do.</p>`+foot(`<button class="btn ghost" data-tl="no">Not yet</button><button class="btn" data-tl="yes">Yes, it’s done</button>`)}
 $("#tlb").innerHTML=h;if(L&&L.k==="h")tmTlp()}
function tmTlp(){const t=S.timers.find(x=>x.id===tlId),L=t&&tmLink(t),p=$("#tlp"),i=$("#tlm");if(!L||L.k!=="h"||!p||!i)return;
 const e=E(TODAY,L.o.id)||{},have=+e.v||0,v=Math.max(0,+i.value||0),n=have+v,tg=L.o.target||1;
 p.textContent=`Today: ${fmtN(have)} + ${fmtN(v)} = ${fmtN(n)} of ${fmtN(tg)} min${n>=tg?" · target reached":""}`}
function tmFinish(t){delete TM[t.id];tmSave();save();$("#tldg").close();render()}
$("#tldg").addEventListener("click",async e=>{const b=e.target.closest("[data-tl]");if(!b)return;const t=S.timers.find(x=>x.id===tlId);if(!t)return $("#tldg").close();
 const a=b.dataset.tl,L=tmLink(t),i=$("#tlm");
 if(a==="c")return $("#tldg").close();
 if(a==="x"){if(Math.round(tmAcc(t))>=60&&!await uiConfirm("Discard this session without logging it?"))return;return tmFinish(t)}
 if(a==="m"){i.value=b.dataset.m;return tmTlp()}
 if(a.startsWith("d:")){i.value=fmtN(Math.max(0,(+i.value||0)+ +a.slice(2)));return tmTlp()}
 if(!L||L.k==="x")return;
 if(a==="save"){const m=+i.value;if(!(m>0)){$("#tlp").textContent="Enter more than 0 minutes, or choose Discard.";return}
  const h=L.o,e0=E(TODAY,h.id)||{},v=Math.round(((+e0.v||0)+m)*100)/100,st=(e0.st==="done"||v>=(h.target||1))?"done":"part";
  setE(TODAY,h.id,{...e0,st,v,tm:st==="done"?(e0.tm||nowHM()):null});return tmFinish(t)}
 if(a==="yes"){setCol(L.o,"done");if(fid===L.o.id)fid=null;return tmFinish(t)}
 if(a==="no"){if(L.o.col==="todo")setCol(L.o,"doing");return tmFinish(t)}});
$("#tldg").addEventListener("input",e=>{if(e.target.id==="tlm")tmTlp()});
$("#tldg").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="tlm"){e.preventDefault();const b=$('#tldg [data-tl="save"]');if(b)b.click()}});
$("#tldg").addEventListener("close",()=>{while(tmQ.length){const t=S.timers.find(x=>x.id===tmQ.shift());if(t&&TM[t.id]){tmOpenLog(t);break}}});

/* form wiring */
const tmRead=()=>{if($("#tmn"))tmD=tmGet("")};
document.addEventListener("input",e=>{if(e.target.closest&&e.target.closest("#tmnew"))tmRead()});
document.addEventListener("change",e=>{const el=e.target;
 if(el.matches&&el.matches("#tml,#tmel")&&el.value){const ni=document.getElementById(el.id.slice(0,-1)+"n"),nm=el.options[el.selectedIndex].text.slice(0,30);
  if(ni&&(!ni.value.trim()||ni.value===ni.dataset.auto)){ni.value=nm;ni.dataset.auto=nm}}
 if(el.closest&&el.closest("#tmnew"))tmRead();
 if(el.matches&&el.matches("#tmk,#tmek")){const box=el.closest("#tmnew,#tmef");box.querySelector(".tmcd").hidden=el.value==="pomo";box.querySelector(".tmpo").hidden=el.value!=="pomo"}
 if(el.dataset&&(el.dataset.ssv!=null||el.dataset.ssp!=null)){const k=el.dataset.ssv!=null?el.dataset.ssv:el.dataset.ssp,c=tmSV(k);S.tsnd.sv=S.tsnd.sv||{};S.tsnd.sv[k]={v:c.v,p:c.p};if(el.dataset.ssv!=null)S.tsnd.sv[k].v=+el.value;else S.tsnd.sv[k].p=+el.value;save();tmPlay(k,S.tsnd.vol)}
 if(el.id==="tsvol"){S.tsnd.vol=+el.value;save();tmPlay(S.tsnd.f||"a",S.tsnd.vol)}});
document.addEventListener("input",e=>{const d=e.target.dataset;if(d&&(d.ssv!=null||d.ssp!=null)){const l=e.target.previousElementSibling&&e.target.previousElementSibling.querySelector("span");if(l)l.textContent=d.ssv!=null?e.target.value+"%":tmPF(+e.target.value)}if(e.target.id==="tsvol"){$("#tsvoll").textContent=e.target.value+"%"}const tv=e.target.dataset&&e.target.dataset.tsv;if(tv){const o=document.getElementById("tsv"+tv+"l");if(o)o.textContent=e.target.value+"%"}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.closest&&e.target.closest("#tmnew")&&e.target.tagName==="INPUT"&&e.target.type!=="checkbox"){e.preventDefault();const b=document.querySelector('[data-tact="add"]');if(b)b.click()}});
document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("[data-tact]");if(!b)return;const a=b.dataset.tact,t=S.timers.find(x=>x.id===b.dataset.tid);
 if(a==="back"){const id=tmFocus;tmFocus=null;render();const f=id&&document.querySelector('[data-tact="focus"][data-tid="'+id+'"]');if(f)f.focus();return}
 if(a==="fill"){const q=x=>document.getElementById("tme"+x);if(q("h"))q("h").value="";if(q("m"))q("m").value=b.dataset.qm;if(q("s"))q("s").value="";return}
 if(a==="new")return openTm(null,b.dataset.k);
 if(!t)return;
 if(a==="edit")return openTm(t);
 if(a==="snd")return openTsd(t);
 if(a==="dup"){const i=S.timers.indexOf(t);S.timers.splice(i+1,0,{id:"t"+uid(),name:(t.name+" copy").slice(0,30),mode:t.mode,sec:t.sec,link:t.link||"",...(t.pomo?{pomo:{...t.pomo}}:{}),snd:{...t.snd}});save();return render()}
 if(a==="focus"){tmFocus=t.id;render();const f=document.querySelector(".tmfb");if(f)f.focus();return}
 if(a==="start")tmStart(t);
 else if(a==="restart"){delete TM[t.id];tmStart(t)}
 else if(a==="pause")tmPause(t);
 else if(a==="skip"){const r=TM[t.id];if(r){const now=Date.now(),was=!!r.end;if(r.fstart){r.acc+=Math.max(0,(now-r.fstart)/1000);r.fstart=0}tmNext(t,r,now,was);tmSave();if(was)tmRun()}}
 else if(a==="log"){if(tmState(t)==="run")tmPause(t);tmOpenLog(t);return render()}
 else if(a==="reset"){const n=Math.round(tmAcc(t));if(tmOk(t)&&n>=60&&!await uiConfirm("Reset this timer and discard the "+tmFmt(n)+" it has tracked?"))return;delete TM[t.id];tmSave()}
 else if(a==="del"){const n=Math.round(tmAcc(t));if(!await uiConfirm("Delete timer “"+t.name+"”?"+(tmOk(t)&&n>=60?" Its "+tmFmt(n)+" of tracked time has not been logged.":"")))return;delete TM[t.id];S.timers=S.timers.filter(x=>x.id!==t.id);tmSave();save()}
 render()});
document.addEventListener("click",async e=>{const g=s=>e.target.closest&&e.target.closest(s);let b;
 if(b=g("[data-tsplay]"))return tmPlay(b.dataset.tsplay,S.tsnd.vol);
 if(b=g("[data-tcdel]")){const id=b.dataset.tcdel,c=S.tsnd.cs.find(x=>x.id===id);if(!c||!await uiConfirm("Remove “"+c.name+"”?"+(S.timers.some(t=>t.snd&&(t.snd.f==="c:"+id||t.snd.b==="c:"+id))?" Timers using it go back to the default sound.":"")))return;
  S.tsnd.cs=S.tsnd.cs.filter(x=>x.id!==id);delete tmAu["c:"+id];if(S.tsnd.sv)delete S.tsnd.sv["c:"+id];if(S.tsnd.f==="c:"+id)S.tsnd.f="a";if(S.tsnd.b==="c:"+id)S.tsnd.b="b";S.timers.forEach(t=>{if(t.snd){if(t.snd.f==="c:"+id)t.snd.f="a";if(t.snd.b==="c:"+id)t.snd.b="b"}});save();render()}});
document.addEventListener("click",e=>{const g=x=>e.target.closest&&e.target.closest(x);let b;
 if(b=g("[data-tmtab]")){if(b.dataset.tmtab!==tmTab)tmSetTab(b.dataset.tmtab);return}
 if(!g("#tsdlg"))return;const t=S.timers.find(x=>x.id===tsTid);
 if(b=g("[data-tsp]")){if(t&&t.snd)tmPlay(t.snd[b.dataset.tsp],tmEffT(t));return}
 if(g("[data-tsdone]")){$("#tsdlg").close();return}
 if(g("[data-tsgo]")){$("#tsdlg").close();tmSetTab("lib")}});
document.addEventListener("change",e=>{const el=e.target;if(!el.closest||!el.closest("#tsdlg"))return;const t=S.timers.find(x=>x.id===tsTid);if(!t||!t.snd)return;
 if(el.dataset.tsel){t.snd[el.dataset.tsel]=el.value;save();tmPlay(el.value,tmEffT(t))}
 else if(el.id==="tsdv"){t.snd.v=+el.value;save();tmPlay(t.snd.f,tmEffT(t))}});
document.addEventListener("input",e=>{if(e.target.id==="tsdv"){const l=$("#tsdvl");if(l)l.textContent=e.target.value+"%"}});
$("#main").addEventListener("keydown",e=>{const t=e.target.closest&&e.target.closest(".dtabs button[data-tmtab]");if(!t||!["ArrowRight","ArrowLeft","Home","End"].includes(e.key))return;e.preventDefault();const i=TMT.findIndex(x=>x[0]===tmTab),n=e.key==="Home"?0:e.key==="End"?TMT.length-1:(i+(e.key==="ArrowRight"?1:-1)+TMT.length)%TMT.length;tmSetTab(TMT[n][0])});
document.addEventListener("click",e=>{const g=x=>e.target.closest&&e.target.closest(x);let b;
 if(g("[data-tsadd]"))return tsAddOpen();
 if(b=g("[data-tsed]"))return tsEditOpen(b.dataset.tsed);
 if(g("[data-tsaddgo]"))return tsAddGo();
 if(g("[data-tsx]"))$("#tsedlg").close()});
document.addEventListener("change",e=>{const el=e.target;if(el.id==="tsfile"){const f=el.files[0],n=$("#tsname");if(f&&n&&!n.value.trim())n.value=f.name.replace(/\.[^.]+$/,"").slice(0,40)}
 else if(el.id==="tsname"&&tsEk){const c=(S.tsnd.cs||[]).find(x=>"c:"+x.id===tsEk);if(c){c.name=el.value.trim().slice(0,40)||c.name;el.value=c.name;save()}}});
$("#tsedlg").addEventListener("close",()=>{if(view==="timer")render()});
function tmHint(p){const el=document.getElementById("tm"+p+"ht");if(!el)return;const g=n=>(document.getElementById("tm"+p+n)||{}).value||"",sec=tmGoalSec(g("l"));
 el.textContent=sec&&!(g("h")||g("m")||g("s"))?"No time set, so this timer will use the habit’s target of "+tmDur(sec)+".":""}
document.addEventListener("input",e=>{if(e.target.closest&&e.target.closest("#tmef"))tmHint("e")});
document.addEventListener("change",e=>{if(e.target.closest&&e.target.closest("#tmef"))tmHint("e")});
tmLoad();
function render(){stkReset();if(view!==wlibLast){wlibOpen=false;wlibLast=view}if(view==="cd"||view==="sched"){calMode=view;view="cal"}if(UI.off.includes(view)||(view==="write"&&["journal","notes","docs"].every(x=>UI.off.includes(x))))view="dash";if(view==="journal"||view==="notes"||view==="docs")wAlias(view);syncCats();achCheck();drawProf();drawBadge();if(view!=="dash")dkey=0;
 document.querySelectorAll(".nav[data-v]").forEach(b=>b.classList.toggle("on",b.dataset.v===view));$("#prof").classList.toggle("on",view==="profile");
 const st=$("#main").scrollTop,tb0=document.querySelector(".nbar .dtabs,.nbar .htabs"),tbl=tb0?tb0.scrollLeft:0,tw0=document.querySelector(".tw"),sl=tw0?tw0.scrollLeft:0;
 {const _h={dash:vDash,habits:vHabits,insights:vInsights,tasks:vTasks,goals:vGoals,cal:vCal,timer:vTimer,journal:vWrite,ach:vAch,guide:vGuide,profile:vProfile,pet:vPet,notes:vWrite,docs:vWrite,write:vWrite}[view]();if(!(view==="dash"&&dtab==="today"&&window.mainMorph&&window.mainMorph(_h)))$("#main").innerHTML=_h}lastV=view;$("#main").dataset.view=view;if(view==="timer")tmWarn();if(view!=="journal")jview="write";if(view==="write"&&wt==="journal"&&wv==="edit"&&jmo){const m=$("#jmod");if(m&&!m.open)m.showModal()}
 $("#main").scrollTop=st;navFix(tbl);const tw1=document.querySelector(".tw");if(tw1){tw1.scrollLeft=sl;if(dkey!==dm.getTime()){dkey=dm.getTime();scrollToday()}}fitText();ringAnim();celebrate()}
document.querySelectorAll(".nav[data-v]").forEach(b=>{const[i,l]=NAV[b.dataset.v];b.innerHTML=`<span class="nw">${sv(i)}${b.dataset.v==="dash"||b.dataset.v==="tasks"?'<b class="bdg" hidden></b>':""}</span><span class="nl">${l}</span>`;b.dataset.tip=l;b.setAttribute("aria-label",l);b.onclick=()=>{if(b.dataset.v==="dash"&&view!=="dash"){bkTab="today";bkOff=0}view=b.dataset.v;render()}});
$("#main").addEventListener("click",e=>{const b=e.target.closest(".pvs .psb");if(!b)return;const k=b.dataset.pv,ti=x=>BKT.findIndex(y=>y[0]===x);bkDir=ti(k)>ti(bkTab)?1:-1;view="dash";dtab="today";bkTab=k;bkOff=0;bkAnim=true;render();$("#main").scrollTop=0;const f=document.querySelector(".pvs .psb.on");if(f)f.focus({preventScroll:true})});
$("#exp").innerHTML=sv("down")+"<span>Export backup (.zip)</span>";$("#imp").innerHTML=sv("up")+"<span>Import backup</span>";

let dd=[1,2,3,4,5];
function openDlg(id){
 edit=id?hbid(id):null;const h=edit||{},sc=h.sched||{t:"daily"};
 $("#dt").textContent=edit?"Edit habit":"New habit";$("#hmeta").textContent=edit?"Created "+hDt(edit.created)+" · Modified "+hDt(edit.mod):"";
 $("#hn").value=h.name||"";$("#hc").value=h.color||PAL[S.habits.length%PAL.length];
 $("#hcat").innerHTML=catOpts("");$("#hcat").value=allCats().includes(h.cat)?h.cat:(CATS[0]||UNC);
 $("#hdf").innerHTML=DIFF.map(c=>`<option value="${c}">${c} · ${PLT[c][1]} plating</option>`).join("");$("#hdf").value=h.diff||"moderate";
 $("#hty").innerHTML=Object.entries(TYPES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");$("#hty").value=h.type||"check";
 $("#hsc").innerHTML=Object.entries(SCH).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");$("#hsc").value=sc.t;
 dd=[...(sc.days||[1,2,3,4,5])];$("#hev").value=sc.n||2;$("#htg").value=h.target||1;$("#hun").value=h.unit||"";
 pick=h.icon||"i:drop";$("#hdel").style.display=edit?"":"none";$("#har").style.display=edit?"":"none";$("#har").textContent=h.archived?"Unarchive":"Archive";
 drawDays();syncDlg();drawPick();gHs=new Set(id?goalsOfHabit(id):[]);drawGPick("h");$("#dlg").querySelectorAll("details").forEach(d=>{d.open=false});$("#dlg").showModal()}
function syncDlg(){const t=$("#hty").value,s=$("#hsc").value;$("#hnum").style.display=t==="num"||t==="dur"?"":"none";$("#hun").style.display=t==="num"?"":"none";$("#hdays").style.display=s==="days"?"":"none";$("#hev").style.display=s==="every"?"":"none"}
function drawDays(){$("#hdays").innerHTML=DN.map((n,i)=>`<button type="button" class="stk ${dd.includes(i)?"sel":""}" data-dy="${i}">${n}</button>`).join("")}
$("#hdays").onclick=e=>{const b=e.target.closest("button");if(!b)return;const i=+b.dataset.dy;dd=dd.includes(i)?dd.filter(x=>x!==i):[...dd,i];drawDays()};
$("#hty").onchange=syncDlg;$("#hsc").onchange=syncDlg;
$("#har").onclick=()=>{edit.archived=!edit.archived;save();$("#dlg").close();render()};
$("#main").addEventListener("contextmenu",e=>{const b=e.target.closest("[data-g]");if(b){e.preventDefault();const[i,d]=b.dataset.g.split("|");openEd(i,d)}});

function drawPick(){drawHCur();if(!stIsOpen("hab"))return;$("#hfav").innerHTML=favRow("data-fh");const A=allSt();$("#hi").innerHTML=catPicker(GL,pickCat,"data-pc",s=>{const n=A.indexOf(s);return stw(s,n,`data-pi="${n}" title="${esc(stname(s))}"`,s===pick)},upTile('data-up="1"'))}
$("#hi").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.ske){return openSk(b.dataset.ske)}if(b.dataset.pc!==undefined){pickCat=b.dataset.pc;return drawPick()}if(b.dataset.up)return $("#upf").click();if(b.dataset.fv!==undefined){toggleFav(allSt()[+b.dataset.fv]);render();return drawPick()}if(b.dataset.pi===undefined)return;pick=allSt()[b.dataset.pi];drawPick();stClose()};
$("#hfav").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.fv!==undefined){toggleFav(allSt()[+b.dataset.fv]);render();return drawPick()}if(b.dataset.fh!==undefined){const v=favList()[+b.dataset.fh];if(v){pick=v;drawPick()}}};
$("#hx").onclick=()=>$("#dlg").close();
$("#hs").onclick=()=>{const n=$("#hn").value.trim();if(!n){$("#hn").focus();return}
 const sc=$("#hsc").value,o={name:n,icon:pick,color:$("#hc").value,cat:$("#hcat").value,diff:$("#hdf").value,type:$("#hty").value,target:Math.max(1,+$("#htg").value||1),unit:$("#hun").value.trim().slice(0,12),sched:{t:sc,days:sc==="days"&&dd.length?dd:[1,2,3,4,5],n:Math.max(2,+$("#hev").value||2),start:(edit&&edit.sched&&edit.sched.start)||TODAY}};
 let hobj=edit;if(edit)Object.assign(edit,o,{mod:TODAY});else{hobj={id:uid(),since:TODAY,created:TODAY,mod:TODAY,...o};S.habits.push(hobj)}setLinks("h",hobj.id,gHs);
 save();$("#dlg").close();render()};
$("#hdel").onclick=async ()=>{if(await uiConfirm("Delete this habit and its history?")){unlinkAll("h",edit.id);S.habits=S.habits.filter(h=>h!==edit);for(const k in S.logs){delete S.logs[k][edit.id];if(!Object.keys(S.logs[k]).length)delete S.logs[k]}save();$("#dlg").close();render()}};
