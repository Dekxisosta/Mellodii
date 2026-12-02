/* ---- Extra dashboard tabs: Week, Year, Streaks, Notes ---- */
let wkOff=0,yrSel=new Date().getFullYear(),nfH="",nfT="all",nfQ="",nfP=0;
const xpc=x=>x==null?"–":Math.round(x*100)+"%",
 xemp=t=>`<div class="empty">${t}</div>`,
 xG=(...c)=>'<div class="grid">'+c.join("")+'</div>',
 xkpi=a=>`<div class="grid kpi">${a.map(([b,s])=>`<div class="card stat"><b>${b}</b><span>${s}</span></div>`).join("")}</div>`,
 xhb=(l,r,c,w=130,txt,tw=42)=>`<div class="row" style="margin-bottom:10px"><div style="width:${w}px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(l)}">${esc(l)}</div><div style="flex:1;background:var(--cell);border-radius:6px;height:12px"><div style="width:${Math.min(1,Math.max(0,r))*100}%;background:${c};height:100%;border-radius:6px"></div></div><div style="width:${tw}px;text-align:right">${txt||xpc(r)}</div></div>`,
 xnm=h=>`<span style="display:inline-flex;align-items:center;gap:8px;color:var(--ink)"><span class="xi" style="color:${h.color}">${icon(h.icon,14)}</span>${esc(h.name)}</span>`,
 xhl=(a,b)=>`<div class="hl"><span>${a}</span><b>${b}</b></div>`,
 fmtD=d=>d.toLocaleDateString("en",{month:"short",day:"numeric"}),
 wkStart=o=>{const n=new Date();n.setHours(0,0,0,0);return addD(n,-n.getDay()+o*7)};
function xTally(H,ks){let a=0,b=0,sk=0,perf=0,act=0;
 ks.forEach(k=>{if(k>TODAY)return;let da=0,db=0;
  H.forEach(h=>{const t=stat(h,k);if(t==="done"){da++;db++}else if(t==="miss"||t==="pend")db++;else if(t==="skip")sk++});
  a+=da;b+=db;if(db&&da===db)perf++;if(da)act++});
 return{a,b,sk,perf,act,r:b?a/b:0}}

function vWeekHome(){
 const H=AH(),s=wkStart(wkOff),e6=addD(s,6),ttl=`${fmtD(s)} – ${fmtD(e6)}, ${e6.getFullYear()}`,
  nav=`<div class="mo"><button class="btn ghost sm" data-wk="-1">Prev</button><button class="btn ghost sm" data-wk="0">This week</button><button class="btn ghost sm" data-wk="1">Next</button></div>`;
 if(!H.length)return head(ttl,"Weekly review",nav,"mhd")+`<div class="card empty">Add a habit to start tracking, or <button type="button" class="btn ghost sm" data-packs="1">browse starter packs</button>.</div>`;
 const days=[...Array(7)].map((_,i)=>addD(s,i)),ks=days.map(dk),pk=[...Array(7)].map((_,i)=>dk(addD(s,i-7)));
 const T=xTally(H,ks),Pv=xTally(H,pk),delta=Pv.b?Math.round((T.r-Pv.r)*100):null;
 const ds=ks.map(k=>k>TODAY?null:dayStats(k,H)),vals=ds.map(x=>x&&x[1]?x[0]/x[1]:0);
 const past=ds.map((x,i)=>x&&x[1]?{i,r:x[0]/x[1]}:null).filter(Boolean);
 const bestD=past.length?past.reduce((p,q)=>q.r>p.r?q:p):null,worstD=past.length?past.reduce((p,q)=>q.r<p.r?q:p):null;
 const hr=H.map(h=>{const f=kk=>{let a=0,b=0;kk.forEach(k=>{if(k>TODAY)return;const t=stat(h,k);if(t==="done"){a++;b++}else if(t==="miss"||t==="pend")b++});return b?a/b:null};return{h,c:f(ks),p:f(pk)}});
 const cur=hr.filter(x=>x.c!=null),strong=cur.length?cur.reduce((p,q)=>q.c>p.c?q:p):null,weak=cur.length?cur.reduce((p,q)=>q.c<p.c?q:p):null;
 const ch=hr.filter(x=>x.c!=null&&x.p!=null).map(x=>({...x,d:x.c-x.p}));
 const up=ch.filter(x=>x.d>=.15).sort((a,b)=>b.d-a.d).slice(0,3),slip=ch.filter(x=>x.d<=-.15).sort((a,b)=>a.d-b.d).slice(0,3);
 const chg=x=>`<div class="hl"><span>${xnm(x.h)}</span><b>${xpc(x.p)} → ${xpc(x.c)}</b></div>`;
 const cell=(h,k)=>{const t=stat(h,k),en=E(k,h.id)||{},c=t==="done"?"on":t==="skip"?"sk":t==="off"?"of":avSlip(h,t,k)?"sx":en.st==="part"?"pt":"";
  return `<td class="c${k===TODAY?" tc":""}" style="--wc:var(--w0);--hc:${h.color};--onhc:${onc(h.color)}"><button class="cb ${c}" style="--pf:${pfv(h,en)}%" data-g="${h.id}|${k}" ${k>TODAY?"disabled":""} title="${esc(h.name+" "+k+(en.v!=null?": "+(h.type==="dur"?durTxt(en.v):en.v)+(h.target>1?" / "+h.target:""):"")+(en.note?" - "+en.note:""))}" aria-label="${esc(h.name)} ${k}">${t==="done"?sv("check",12,3.5):t==="skip"?sv("minus",12,3):avSlip(h,t,k)?sv("cross",12,3.5):""}</button></td>`};
 const rows=H.map(h=>{let dn=0,goal=0;ks.forEach(k=>{const t=stat(h,k);if(t==="done")dn++;if(["done","miss","pend","fut"].includes(t))goal++});
  return `<tr><td class="nm"><div>${xnm(h)}</div></td>${ks.map(k=>cell(h,k)).join("")}<td class="s">${goal}</td><td class="s"><b>${dn}</b></td><td class="s">${goal?Math.round(Math.min(1,dn/goal)*100):0}%</td></tr>`}).join("");
 const th=`<tr><th class="nm"><div>Habit</div></th>${days.map((d,i)=>`<th class="dn${ks[i]===TODAY?" td":""}">${"SMTWTFS"[d.getDay()]}</th>`).join("")}<th class="sh" rowspan="2">Goal</th><th class="sh" rowspan="2">Done</th><th class="sh" rowspan="2">%</th></tr><tr><th class="nm"><div></div></th>${days.map((d,i)=>`<th class="dn${ks[i]===TODAY?" td":""}">${d.getDate()}</th>`).join("")}</tr>`;
 const hl=xhl("Best day",bestD?`${DN[bestD.i]} ${fmtD(days[bestD.i])} (${xpc(bestD.r)})`:"none yet")+xhl("Toughest day",worstD?`${DN[worstD.i]} ${fmtD(days[worstD.i])} (${xpc(worstD.r)})`:"none yet")+xhl("Strongest habit",strong?`${esc(strong.h.name)} (${xpc(strong.c)})`:"none yet")+xhl("Needs attention",weak?`${esc(weak.h.name)} (${xpc(weak.c)})`:"none yet")+xhl("Last week",Pv.b?`${xpc(Pv.r)} · ${Pv.a} of ${Pv.b}`:"no data");
 return head(ttl,"Click a cell to complete it. Shift-click for a value, skip or note.",nav,"mhd")+
  xkpi([[Math.round(T.r*100)+"%","completion"+(delta==null?"":` · ${delta>=0?"+":""}${delta} pts vs last week`)],[T.a+" / "+T.b,"done / scheduled so far"],[T.sk,"skipped rest days"],[T.perf,"perfect days"]])+
  `<div class="card"><div class="tw"><table class="dt">${th}${rows}</table></div></div>`}

function heatY(y,getVal,color){
 const j1=new Date(y,0,1),s=addD(j1,-j1.getDay()),weeks=Math.ceil(((new Date(y,11,31)-s)/864e5+1)/7);
 let cells="",mon="",lastM=-1;
 for(let w=0;w<weeks;w++){const t=addD(s,w*7+3),m=t.getFullYear()===y?t.getMonth():-2;mon+=`<span>${m!==lastM&&m>=0?t.toLocaleString("en",{month:"short"}):""}</span>`;lastM=m}
 for(let i=0;i<weeks*7;i++){const d=addD(s,i),k=dk(d);
  if(d.getFullYear()!==y){cells+=`<i style="visibility:hidden"></i>`;continue}
  if(k>TODAY){cells+=`<i style="opacity:.45" title="${k}"></i>`;continue}
  const v=getVal(k);cells+=`<i style="${v>0?"background:"+cm(color,v):""}" title="${k}: ${Math.round(v*100)}%"></i>`}
 return `<div class="heat"><div class="mon">${mon}</div><div class="hm">${cells}</div></div>`}

function vYear(){
 const H=AH(),y=yrSel,nav=`<div class="mo"><button class="btn ghost sm" data-yr="-1">Prev</button><button class="btn ghost sm" data-yr="0">This year</button><button class="btn ghost sm" data-yr="1">Next</button></div>`;
 if(!H.length)return head(String(y),"Your year at a glance",nav,"mhd")+`<div class="card empty">Add a habit to start tracking, or <button type="button" class="btn ghost sm" data-packs="1">browse starter packs</button>.</div>`;
 const MN=[...Array(12)].map((_,m)=>new Date(y,m,1).toLocaleString("en",{month:"short"}));
 const mt=MN.map(()=>({a:0,b:0})),hm=H.map(()=>MN.map(()=>[0,0])),ht=H.map(()=>[0,0]);
 let sk=0,perf=0,act=0,ta=0,tb=0;
 for(let x=new Date(y,0,1);x.getFullYear()===y;x=addD(x,1)){const k=dk(x);if(k>TODAY)break;const m=x.getMonth();let da=0,db=0;
  H.forEach((h,i)=>{const t=stat(h,k);
   if(t==="done"){da++;db++;hm[i][m][0]++;hm[i][m][1]++;ht[i][0]++;ht[i][1]++}
   else if(t==="miss"||t==="pend"){db++;hm[i][m][1]++;ht[i][1]++}
   else if(t==="skip")sk++});
  mt[m].a+=da;mt[m].b+=db;ta+=da;tb+=db;if(db&&da===db)perf++;if(da)act++}
 const mr=mt.map(x=>x.b?x.a/x.b:null),ok=mr.map((v,i)=>v==null?null:i).filter(i=>i!=null);
 const bm=ok.length?ok.reduce((p,q)=>mr[q]>mr[p]?q:p):null,wm=ok.length?ok.reduce((p,q)=>mr[q]<mr[p]?q:p):null;
 const hr=H.map((h,i)=>({h,a:ht[i][0],b:ht[i][1],r:ht[i][1]?ht[i][0]/ht[i][1]:null})),hv=hr.filter(x=>x.r!=null).sort((p,q)=>q.r-p.r);
 const grid=`<div style="overflow-x:auto"><div class="wd" style="grid-template-columns:110px repeat(12,1fr);min-width:540px"><span></span>${MN.map(m=>`<span style="text-align:center;color:var(--mute);font-size:10px">${m}</span>`).join("")}${H.map((h,i)=>`<span>${esc(h.name)}</span>`+hm[i].map(([a,b],m)=>{const v=b?a/b:0;return `<i style="${v?"background:"+cm(h.color,v):""}" title="${esc(h.name)} ${MN[m]}: ${b?Math.round(v*100)+"%":"no data"}"></i>`}).join("")).join("")}</div></div>`;
 const hl=xhl("Best month",bm!=null?`${MN[bm]} (${xpc(mr[bm])})`:"none yet")+xhl("Toughest month",wm!=null?`${MN[wm]} (${xpc(mr[wm])})`:"none yet")+xhl("Strongest habit",hv.length?`${esc(hv[0].h.name)} (${xpc(hv[0].r)})`:"none yet")+xhl("Needs attention",hv.length?`${esc(hv[hv.length-1].h.name)} (${xpc(hv[hv.length-1].r)})`:"none yet")+xhl("Skipped rest days",sk);
 return head(String(y),"Your year at a glance.",nav,"mhd")+
  xkpi([[ta,"completions in "+y],[xpc(tb?ta/tb:null),"completion rate"],[perf,"perfect days"],[act,"active days"]])+
  `<div class="card"><h2>Year heatmap</h2>${heatY(y,k=>pctDay(k),"var(--acc)")}${legend("var(--acc)")}</div>`+
  xG(`<div class="card"><h2>Completion by month</h2>${bars(mr.map(v=>v||0),MN,"var(--acc)")}</div>`,`<div class="card"><h2>Highlights</h2>${hl}</div>`)+
  `<div class="card"><h2>Habit by month</h2>${grid}</div>`+
  `<div class="card"><h2>Habit ranking for ${y}</h2>${hv.map(x=>xhb(x.h.name,x.r,x.h.color)).join("")||xemp("No data yet.")}</div>`}

function hLife(h){let tot=0,last=null;for(let x=pd(h.since||TODAY);dk(x)<=TODAY;x=addD(x,1)){const k=dk(x);if(done(k,h.id)){tot++;last=k}}return{tot,last}}
function vStreaks(){
 const H=AH(),hd=head("Streaks","Current and best runs for every habit.","","mhd");
 if(!H.length)return hd+`<div class="card empty">Add a habit to start tracking, or <button type="button" class="btn ghost sm" data-packs="1">browse starter packs</button>.</div>`;
 const R=H.map(h=>({h,...streaks(h),...hLife(h)})).sort((a,b)=>b.cur-a.cur||b.best-a.best||a.h.name.localeCompare(b.h.name));
 const t0=H.reduce((a,h)=>(h.since||TODAY)<a?(h.since||TODAY):a,TODAY);
 let run=0,pb=0;
 for(let x=pd(t0);dk(x)<=TODAY;x=addD(x,1)){const k=dk(x),[a,b]=dayStats(k,H);if(!b)continue;if(a===b){run++;if(run>pb)pb=run}else if(k!==TODAY)run=0}
 const act=R.filter(r=>r.cur>0).length,top=R[0],bst=R.reduce((p,q)=>q.best>p.best?q:p);
 const risk=R.filter(r=>r.cur>0&&stat(r.h,TODAY)==="pend");
 const rec=R.filter(r=>r.cur>0&&(r.cur>=r.best||r.best-r.cur<=5));
 const riskH=risk.length?risk.map(r=>{const nt=r.h.type==="num"||r.h.type==="dur";return `<div class="hl" style="align-items:center"><span>${xnm(r.h)} · ${r.cur}d streak</span><button class="btn sm" data-qt="${r.h.id}">${nt?"Log progress":"Mark done"}</button></div>`}).join(""):xemp(act?"No streaks at risk. Every habit with a streak is safe for today.":"No active streaks yet. Complete a habit to start one.");
 const recH=rec.length?rec.map(r=>xhl(xnm(r.h),r.cur>=r.best?`At your best (${r.best}d)`:`${r.best-r.cur+1}d to beat ${r.best}d`)).join(""):xemp("No habits are close to a personal best right now.");
 return hd+
  xkpi([[`${act} / ${R.length}`,"habits with an active streak"],[top.cur+"d",top.cur?"longest current · "+esc(top.h.name):"longest current streak"],[bst.best+"d",bst.best?"best ever · "+esc(bst.h.name):"best streak ever"],[run+"d",`perfect-day streak · best ${pb}d`]])+
  xG(`<div class="card"><h2>At risk today</h2>${riskH}</div>`,`<div class="card"><h2>Chasing a record</h2>${recH}</div>`)+
  `<div class="card"><h2>Leaderboard</h2><p class="mini" style="padding:0 0 12px">Each bar shows the current streak as a share of that habit’s best.</p>${R.map(r=>xhb(r.h.name,r.best?r.cur/r.best:0,r.h.color,130,`${r.cur}d · best ${r.best}d`,120)).join("")}</div>`+
  `<div class="card"><h2>Lifetime</h2>${R.map(r=>xhl(xnm(r.h),`${r.tot} done · last ${r.last||"never"}`)).join("")}</div>`}

function nfRows(){const out=[];
 Object.keys(S.logs).forEach(d=>{const l=S.logs[d];Object.keys(l).forEach(id=>{const e=E(d,id),h=hbid(id);if(!e||!h||!e.note)return;out.push({d,h,e,skip:e.st==="skip"})})});
 out.sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:a.h.name.localeCompare(b.h.name));return out}
function nfFiltered(){const q=nfQ.trim().toLowerCase();
 return nfRows().filter(r=>(!nfH||r.h.id===nfH)&&(nfT==="all"||(nfT==="skip"?r.skip:!r.skip))&&(!q||r.e.note.toLowerCase().includes(q)||r.h.name.toLowerCase().includes(q)||r.d.includes(q)||q.split(/\s+/).every(w=>SX.has(w,"l:"+r.d+":"+r.h.id))))}
function nflist(){const L=nfFiltered(),PER=15,np=Math.max(1,Math.ceil(L.length/PER));nfP=Math.min(Math.max(0,nfP),np-1);
 if(!L.length)return xemp(nfRows().length?"No notes match these filters.":"No notes yet. Shift-click any cell in the Planner’s Week or Month page to add a note or a skip reason.");
 const row=r=>{const lb=r.skip?"Skip reason":r.e.st==="done"?"Done":r.e.st==="no"?"No":r.e.st==="part"?"In progress":"Note";
  return `<div class="hl" style="align-items:flex-start;flex-wrap:wrap"><div style="width:130px;flex:none;color:var(--mute)">${esc(pd(r.d).toLocaleDateString("en",{weekday:"short",month:"short",day:"numeric",year:"numeric"}))}</div><div style="flex:1;min-width:170px"><div><b>${xnm(r.h)}</b><span class="tag" style="white-space:nowrap">${lb}</span>${r.e.v!=null?`<span class="tag">${esc(r.e.v)}</span>`:""}</div><div style="margin-top:4px;white-space:pre-wrap;overflow-wrap:anywhere">${esc(r.e.note)}</div></div><button class="btn ghost sm" data-ed="${r.h.id}|${r.d}">Edit</button></div>`};
 const pager=np>1?`<div class="row pager" style="justify-content:center;margin-top:14px"><button class="btn ghost sm" data-np="-1" ${nfP<1?"disabled":""}>Prev</button><span class="mini" style="padding:0">Page ${nfP+1} of ${np} · ${L.length} entries</span><button class="btn ghost sm" data-np="1" ${nfP>=np-1?"disabled":""}>Next</button></div>`:`<p class="mini" style="padding:10px 0 0">${L.length} entr${L.length===1?"y":"ies"}</p>`;
 return L.slice(nfP*PER,nfP*PER+PER).map(row).join("")+pager}
function vNoteLog(){
 const hd=head("Check-in notes","Every note and skip reason you have logged on a habit, newest first.","","mhd");
 if(!S.habits.length)return hd+`<div class="card empty">Add a habit to start tracking, or <button type="button" class="btn ghost sm" data-packs="1">browse starter packs</button>.</div>`;
 const A=nfRows(),sk=A.filter(r=>r.skip).length,hn=new Set(A.map(r=>r.h.id)).size;
 return hd+xkpi([[A.length,"entries with a note"],[sk,"skip reasons"],[hn,"habits with notes"]])+
  `<div class="card"><div class="row wrap" style="gap:10px"><input type="text" id="nfq" value="${esc(nfQ)}" placeholder="Search notes, habits, dates…" style="flex:1;min-width:180px" aria-label="Search notes"><select id="nfh" style="width:auto" aria-label="Filter by habit"><option value="">All habits</option>${S.habits.map(h=>`<option value="${h.id}" ${h.id===nfH?"selected":""}>${esc(h.name)}${h.archived?" (archived)":""}</option>`).join("")}</select><select id="nft" style="width:auto" aria-label="Filter by type"><option value="all" ${nfT==="all"?"selected":""}>Notes and skip reasons</option><option value="note" ${nfT==="note"?"selected":""}>Notes only</option><option value="skip" ${nfT==="skip"?"selected":""}>Skip reasons only</option></select></div><div id="nflist" style="margin-top:14px">${nflist()}</div></div>`}

function vDash(){
 if(!insMode&&!dvis().some(x=>x[0]===dtab))dtab="today";
 if(dtab==="today")return DT0()+vToday();
  const y=dm.getFullYear(),m=dm.getMonth(),dim=D.dim(y,m),t=new Date(),H=AH(),n=H.length;
 const cur=t.getFullYear()===y&&t.getMonth()===m,el=cur?t.getDate():(dm>t?0:dim);
 const K=d=>dk(new Date(y,m,d)),days=[...Array(dim)].map((_,i)=>i+1);
 const label=dm.toLocaleString("en",{month:"long",year:"numeric"});
 const nav=`<div class="mo"><button class="btn ghost sm" data-mo="-1">Prev</button><button class="btn ghost sm" data-mo="0">This month</button><button class="btn ghost sm" data-mo="1">Next</button></div>`;
 if(!n)return DT0()+head(label,"Monthly dashboard",nav)+`<div class="card empty">Add a habit to start tracking, or <button type="button" class="btn ghost sm" data-packs="1">browse starter packs</button>.</div>`;
 const ds=days.map(d=>dayStats(K(d),H)),per=ds.map(x=>x[0]);
 let tot=0,poss=0,sk=0;ds.forEach((x,i)=>{if(i<el){tot+=x[0];poss+=x[1]}});
 H.forEach(h=>days.forEach(d=>{if(d<=el&&stat(h,K(d))==="skip")sk++}));
 const rt=poss?tot/poss:0,perfect=days.filter((d,i)=>d<=el&&ds[i][1]>0&&ds[i][0]===ds[i][1]).length;
 const pdim=D.dim(y,m-1),pr=rng(H,new Date(y,m-1,1),new Date(y,m-1,pdim)),delta=pr==null?null:Math.round((rt-pr)*100);
 const WC=["var(--w0)","var(--w1)","var(--w2)","var(--w3)","var(--w4)"],wn=Math.ceil(dim/7),wcol=d=>WC[Math.floor((d-1)/7)];
 const rows=H.map(h=>{let dn=0,goal=0;days.forEach(d=>{const s=stat(h,K(d));if(s==="done")dn++;if(["done","miss","pend","fut"].includes(s))goal++});return{h,dn,goal,pc:goal?Math.min(1,dn/goal):0,avg:el?dn/(el/7):0}});
 const wv=[...Array(wn)].map((_,w)=>{let a=0,b=0;for(let d=w*7+1;d<=Math.min(w*7+7,el);d++){a+=ds[d-1][0];b+=ds[d-1][1]}return b?a/b:0});
 const wdm=rows.map(r=>[0,1,2,3,4,5,6].map(w=>{let c=0,k=0;for(let d=1;d<=el;d++)if(new Date(y,m,d).getDay()===w){const s=stat(r.h,K(d));if(s==="done"){c++;k++}else if(s==="miss")k++}return k?c/k:0}));
 const kpi=`<div class="grid kpi"><div class="card stat"><b>${Math.round(rt*100)}%</b><span>completion${delta==null?"":` · ${delta>=0?"+":""}${delta} pts vs last month`}</span></div><div class="card stat"><b>${tot} / ${poss}</b><span>done / scheduled so far</span></div><div class="card stat"><b>${sk}</b><span>skipped rest days</span></div><div class="card stat"><b>${perfect}</b><span>perfect days</span></div></div>`;
 const cell=(h,d)=>{const k=K(d),s=stat(h,k),e=E(k,h.id)||{},c=s==="done"?"on":s==="skip"?"sk":s==="off"?"of":avSlip(h,s,k)?"sx":e.st==="part"?"pt":"";
  return `<td class="c${k===TODAY?" tc":""}" style="--wc:${wcol(d)};--hc:${h.color};--onhc:${onc(h.color)}"><button class="cb ${c}" style="--pf:${pfv(h,e)}%" data-g="${h.id}|${k}" ${k>TODAY?"disabled":""} title="${esc(h.name+" "+k+(e.v!=null?": "+(h.type==="dur"?durTxt(e.v):e.v)+(h.target>1?" / "+h.target:""):"")+(e.note?" - "+e.note:""))}" aria-label="${esc(h.name)} day ${d}">${s==="done"?sv("check",12,3.5):s==="skip"?sv("minus",12,3):avSlip(h,s,k)?sv("cross",12,3.5):""}</button></td>`};
 let th=`<tr><td class="nm" style="vertical-align:bottom;height:100px"><div style="color:var(--mute)">Completed per day</div></td>`+days.map((d,i)=>`<td style="--wc:${wcol(d)}"><div class="bar"><i style="height:${ds[i][1]?ds[i][0]/ds[i][1]*80:0}px"></i></div></td>`).join("")+`<td colspan="5"></td></tr>`;
 th+=`<tr><td class="nm"><div></div></td>`+days.map(d=>`<td class="dn" style="font-weight:700;color:var(--ink)">${per[d-1]}</td>`).join("")+`<td colspan="5"></td></tr>`;
 th+=`<tr><th class="nm"><div>Daily habits</div></th>`+[...Array(wn)].map((_,w)=>`<th class="wk" colspan="${Math.min(7,dim-w*7)}" style="--wc:${WC[w]}">Week ${w+1}</th>`).join("")+`<th class="wk" colspan="5" style="--wc:var(--mute)">Month summary</th></tr>`;
 th+=`<tr><th class="nm"><div></div></th>`+days.map(d=>`<th class="dn${K(d)===TODAY?" td":""}">${"SMTWTFS"[new Date(y,m,d).getDay()]}</th>`).join("")+["Avg/wk","Goal","Done","Progress","%"].map(x=>`<th class="sh" rowspan="2">${x}</th>`).join("")+`</tr><tr><th class="nm"><div></div></th>`+days.map(d=>`<th class="dn${K(d)===TODAY?" td":""}">${d}</th>`).join("")+`</tr>`;
 const body=rows.map(r=>`<tr><td class="nm"><div><span class="ni" style="color:${r.h.color}">${icon(r.h.icon,14)}</span>${esc(r.h.name)}</div></td>`+days.map(d=>cell(r.h,d)).join("")+`<td class="s">${r.avg.toFixed(1)}</td><td class="s">${r.goal}</td><td class="s"><b>${r.dn}</b></td><td class="s"><span class="pg"><i style="width:${r.pc*100}%;background:${r.h.color}"></i></span></td><td class="s">${Math.round(r.pc*100)}%</td></tr>`).join("");
 const sel=hmSel!=="all"&&H.find(h=>h.id===hmSel);let cal=DN.map(x=>`<span class="mh">${x}</span>`).join("")+`<i class="gh"></i>`.repeat(new Date(y,m,1).getDay());
 days.forEach(d=>{const k=K(d);let v=0,c="",ti="";if(sel){const s=stat(sel,k);v=s==="done"?1:0;c=s==="skip"?"hatch":"";ti=s}else{const[a,b]=ds[d-1];v=b?a/b:0;ti=a+" of "+b+" done"}
  cal+=`<b class="mc ${c} ${k>TODAY?"fu":""}" style="${v>0?"background:"+cm(sel?sel.color:"var(--acc)",v)+";color:"+(v>.55?(sel?onc(sel.color):"var(--onacc)"):"var(--ink)"):""}${k===TODAY?";outline:2px solid var(--ink)":""}" title="${k}: ${ti}">${d}</b>`});
 const srt=[...rows].sort((a,b)=>b.pc-a.pc),mxd=Math.max(...per);
 const hl=`<div class="hl"><span>Best day</span><b>${tot?`${mxd} done on ${new Date(y,m,per.indexOf(mxd)+1).toLocaleString("en",{month:"short",day:"numeric"})}`:"none yet"}</b></div><div class="hl"><span>Strongest habit</span><b>${esc(srt[0].h.name)} (${Math.round(srt[0].pc*100)}%)</b></div><div class="hl"><span>Needs attention</span><b>${esc(srt[srt.length-1].h.name)} (${Math.round(srt[srt.length-1].pc*100)}%)</b></div><div class="hl"><span>Days elapsed</span><b>${el} of ${dim}</b></div><div class="hl"><span>Longest active streak</span><b>${Math.max(0,...H.map(h=>streaks(h).cur))}d</b></div>`;
 const wd=`<div class="wd"><span></span>${DN.map(x=>`<span style="text-align:center;color:var(--mute)">${x}</span>`).join("")}${rows.map((r,i)=>`<span>${esc(r.h.name)}</span>`+wdm[i].map(v=>`<i style="${v?"background:"+cm(r.h.color,v):""}" title="${Math.round(v*100)}%"></i>`).join("")).join("")}</div>`;
 const nm=x=>x==null?"–":Math.round(x*100)+"%",emp=t=>`<div class="empty">${t}</div>`;
 let ms=0;H.forEach(h=>days.forEach(d=>{if(d<=el&&stat(h,K(d))==="miss")ms++}));
 const dv=ds.slice(0,el).map(x=>x[1]?x[0]/x[1]:0),dl=days.slice(0,el).map(String);
 let cu=0;const cv=ds.slice(0,el).map(x=>cu+=x[0]);
 const wkd=[0,1,2,3,4,5,6].map(w=>{let a=0,b=0;for(let d=1;d<=el;d++)if(new Date(y,m,d).getDay()===w){a+=ds[d-1][0];b+=ds[d-1][1]}return b?a/b:0});
 const hr=H.map(h=>{let a=0,b=0;days.forEach(d=>{if(d>el)return;const s=stat(h,K(d));if(s==="done"){a++;b++}else if(s==="miss")b++});return{h,a,b,r:b?a/b:0}}).sort((p,q)=>q.r-p.r);
 const ct=[...CATS,UNC].map(c=>{let a=0,b=0;H.filter(h=>hcat(h)===c).forEach(h=>days.forEach(d=>{if(d>el)return;const s=stat(h,K(d));if(s==="done"){a++;b++}else if(s==="miss")b++}));return{c,r:b?a/b:null}}).filter(x=>x.r!=null);
 const hbar=(l,r,c,w=130)=>`<div class="row" style="margin-bottom:10px"><div style="width:${w}px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(l)}">${esc(l)}</div><div style="flex:1;background:var(--cell);border-radius:6px;height:12px"><div style="width:${r*100}%;background:${c};height:100%;border-radius:6px"></div></div><div style="width:42px;text-align:right">${nm(r)}</div></div>`;
 const seg=[["Done",tot,"var(--acc)"],["Missed",ms,"#e0527a"],["Skipped",sk,"var(--mute)"]],st2=tot+ms+sk;
 const brk=st2?`<div style="display:flex;height:22px;border-radius:8px;overflow:hidden;background:var(--cell);margin-bottom:18px">${seg.map(([l,v,c])=>v?`<div title="${l}: ${v}" style="width:${v/st2*100}%;background:${c}"></div>`:"").join("")}</div>`+seg.map(([l,v,c])=>`<div class="hl"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${c};margin-right:8px"></i>${l}</span><b>${v} · ${Math.round(v/st2*100)}%</b></div>`).join(""):emp("No tracked days yet this month.");
 const runs=H.map(h=>{const b=[];let a=null,l=0;const end=()=>{if(a!=null)b.push([a,l,(l-a+1)+" day run ("+a+"-"+l+")"]);a=null};for(let d=1;d<=el;d++){const t=stat(h,K(d));if(t==="done"){if(a==null)a=d;l=d}else if(t==="miss")end()}end();return{name:h.name,color:h.color,bars:b}});
 const gt=[1,8,15,22,29].filter(d=>d<=dim).map(d=>[d,String(d)]);
 const t0=H.reduce((a,h)=>(h.since||TODAY)<a?(h.since||TODAY):a,TODAY),LN=D.days(pd(TODAY),pd(t0))+1,lt=[];
 for(let c=new Date(pd(t0).getFullYear(),pd(t0).getMonth()+1,1),i=0;dk(c)<=TODAY;c=new Date(c.getFullYear(),c.getMonth()+1,1),i++)if(i%(LN>400?3:1)===0)lt.push([D.days(c,pd(t0))+1,c.toLocaleString("en",{month:"short"})]);
 const life=H.map(h=>({name:h.name,color:h.color,bars:[[D.days(pd(h.since||TODAY),pd(t0))+1,LN,"since "+(h.since||TODAY)+" · best streak "+streaks(h).best+"d"]]}));
 const catPie=[...CATS,UNC].map((c,i)=>({l:c,v:rows.filter(r=>hcat(r.h)===c).reduce((a,r)=>a+r.dn,0),c:c===UNC?"var(--mute)":PAL[i%PAL.length]})).filter(x=>x.v>0);
 const due=H.filter(h=>stat(h,TODAY)==="pend");
 const sub=t=>head(label,t,nav,"mhd"),G=(...c)=>'<div class="grid">'+c.join("")+'</div>';
 if(dtab==="month")return DT0()+head(label,"Click a cell to complete it. Shift-click for a value, skip or note.",nav,"mhd")+kpi+`<div class="card"><div class="tw"><table class="dt">${th}${body}</table></div></div>`;
 if(dtab==="trends")return DT0()+sub("How the month is trending, day by day and week by week.")+G(`<div class="card"><h2>Daily completion trend</h2>${el>=2?line(dv,dl,"var(--acc)"):emp("Needs at least 2 days of data this month.")}</div>`,`<div class="card"><h2>Cumulative completions</h2>${el>=2?area(cv,dl,"var(--acc)"):emp("Needs at least 2 days of data this month.")}</div>`)+G(`<div class="card"><h2>Weekly completion</h2>${bars(wv,wv.map((_,i)=>"W"+(i+1)),"var(--acc)")}</div>`,`<div class="card"><h2>Completion by weekday</h2>${el?bars(wkd,DN,"var(--acc)"):emp("No data yet.")}</div>`,`<div class="card"><h2>Habit by weekday</h2>${wd}</div>`)+G(`<div class="card"><h2>Monthly heatmap</h2><select id="hmsel" style="width:auto;margin-bottom:10px"><option value="all">All habits</option>${H.map(h=>`<option value="${h.id}" ${h.id===hmSel?"selected":""}>${esc(h.name)}</option>`).join("")}</select><div class="mcal">${cal}</div></div>`,`<div class="card"><h2>Highlights</h2>${hl}</div>`);
 if(dtab==="breakdown")return DT0()+sub("Where your check-ins went this month.")+G(`<div class="card"><h2>Done vs missed vs skipped</h2>${brk}</div>`,`<div class="card"><h2>Habit ranking</h2>${hr.map(x=>hbar(x.h.name,x.r,x.h.color)).join("")||emp("No data yet.")}</div>`,`<div class="card"><h2>By category</h2>${ct.map(x=>hbar(x.c,x.r,"var(--acc)",110)).join("")||emp("No data yet.")}</div>`)+G(`<div class="card"><h2>Status split</h2>${pie([{l:"Done",v:tot,c:"var(--acc)"},{l:"Missed",v:ms,c:"#e0527a"},{l:"Skipped",v:sk,c:"var(--mute)"}])}</div>`,`<div class="card"><h2>Completions by habit</h2>${pie(rows.map(r=>({l:r.h.name,v:r.dn,c:r.h.color})))}</div>`,`<div class="card"><h2>Completions by category</h2>${pie(catPie)}</div>`);
 return DT0()+sub("Streak runs this month and the life of each habit.")+`<div class="card"><h2>Streak timeline (Gantt)</h2><p class="mini" style="padding:0 0 10px">Each bar is a run of completed days in ${label}.</p>${gantt(runs,dim,gt)}</div>`+`<div class="card"><h2>Habit lifespans (Gantt)</h2><p class="mini" style="padding:0 0 10px">From the day each habit started until today.</p>${gantt(life,LN,lt)}</div>`+`<div class="card"><h2>Overall activity</h2>${heat(k=>pctDay(k),"var(--acc)")}${legend("var(--acc)")}</div>`}
function vInsAn(t){insMode=true;const o=dtab;dtab=t;try{return t==="year"?vYear():t==="streaks"?vStreaks():vDash()}finally{insMode=false;dtab=o}}
const schTxt=h=>{const s=h.sched||{t:"daily"};return s.t==="days"?(s.days||[]).map(i=>DN[i]).join(" "):s.t==="every"?`every ${s.n} days`:SCH[s.t].toLowerCase()};
const hpp=()=>UI.hl==="compact"?15:5;let hpg=0,hdrag=null;
const gripI=`<svg viewBox="0 0 10 16" width="10" height="16" aria-hidden="true"><g fill="currentColor"><circle cx="2.5" cy="3" r="1.5"/><circle cx="7.5" cy="3" r="1.5"/><circle cx="2.5" cy="8" r="1.5"/><circle cx="7.5" cy="8" r="1.5"/><circle cx="2.5" cy="13" r="1.5"/><circle cx="7.5" cy="13" r="1.5"/></g></svg>`;
let hsel="";try{const v=localStorage.getItem("streaks-hcat");if(typeof v==="string")hsel=v}catch(e){}
let hnotes=false;const NOTEK="@notes";
const hvis=L=>hsel?L.filter(h=>hcat(h)===hsel):L;
const hsave=()=>{try{localStorage.setItem("streaks-hcat",hsel)}catch(x){}};
const NBbare=()=>NB("","").replace('class="nbar"','class="nbar nbbare"');
function htabs(){const AL=AH(),T=[["","All",AL.length],...S.cats.map(c=>[c,c,AL.filter(h=>hcat(h)===c).length])];
 if(AL.some(h=>hcat(h)===UNC))T.push([UNC,UNC,AL.filter(h=>hcat(h)===UNC).length]);
 T.push([NOTEK,"Check-in notes",nfRows().length]);const cu=hnotes?T[T.length-1]:(T.find(x=>x[0]===hsel)||T[0]),isOn=k=>k===NOTEK?hnotes:(!hnotes&&k===hsel);
 return NB(sv(cu[0]===NOTEK?"note":hic(cu[0],cu[1]),18,2)+"<span>"+esc(cu[1])+"</span>",`<div class="htabs"><div role="tablist" aria-label="Habit categories" style="display:contents">${T.map(([k,l,n])=>`<button role="tab" data-hc="${esc(k)}" aria-selected="${isOn(k)}" class="${isOn(k)?"on":""}" tabindex="${isOn(k)?0:-1}" title="${n} ${k===NOTEK?"note":"habit"}${n===1?"":"s"}">${k===NOTEK?sv("note",18,2):sv(hic(k,l),18,2)}<span>${esc(l)}</span></button>`).join("")}</div><button data-cm="1" class="hadd" aria-label="Add a category">${sv("plus",18,2.5)}<span>Add category</span></button></div>`)}
function hmoveVis(id,v){const L=AH(),V=hvis(L).filter(x=>x.id!==id);if(!hsel)return hmove(id,v);if(!V.length)return;
 const after=v>=V.length,tg=V[after?V.length-1:v],NL=L.filter(x=>x.id!==id);hmove(id,NL.findIndex(x=>x.id===tg.id)+(after?1:0))}
function hmove(id,idx){const L=AH(),h=L.find(x=>x.id===id);if(!h)return;const NL=L.filter(x=>x!==h);idx=Math.max(0,Math.min(NL.length,idx));NL.splice(idx,0,h);let n=0;S.habits=S.habits.map(x=>x.archived?x:NL[n++]);hpg=Math.floor(Math.max(0,hvis(NL).findIndex(x=>x.id===id))/hpp());save();render()}
function hshift(id,d){const L=AH(),V=hvis(L),i=V.findIndex(x=>x.id===id),n=i+d;if(i<0||n<0||n>=V.length)return;hmove(id,L.filter(x=>x.id!==id).findIndex(x=>x.id===V[n].id)+(d>0?1:0));const g=document.querySelector(`[data-hg="${id}"]`);if(g)g.focus()}
function vHabits(){if(hnotes&&hOn())return htabs()+vNoteLog();const AL=AH();if((hsel&&!allCats().includes(hsel))||(hsel===UNC&&!AL.some(h=>hcat(h)===UNC)))hsel="";const L=hvis(AL),A=hvis(S.habits.filter(h=>h.archived)),np=Math.max(1,Math.ceil(L.length/hpp()));hpg=Math.min(Math.max(0,hpg),np-1);
 const a=hpg*hpp(),pg=L.slice(a,a+hpp()),cmp=UI.hl==="compact";
 const grip=h=>`<button class="grip" data-hg="${h.id}" aria-label="Reorder ${esc(h.name)}. Drag it, or press the up and down arrow keys." title="Drag to reorder">${gripI}</button>`;
 const top=h=>L[0]===h?`<button class="btn ghost sm" style="opacity:.4;cursor:not-allowed" disabled title="Already at the top of the list">To top</button>`:`<button class="btn ghost sm" data-htop="${h.id}" title="Move to the top of the list">To top</button>`;
 const info=h=>{const z=streaks(h),nt=h.type==="num"||h.type==="dur";return `${schTxt(h)} · ${TYPES[h.type]}${nt?`, ${h.target} ${h.type==="dur"?"min":esc(h.unit||"")}`:""} · ${fire(z.cur)}streak ${z.cur}d · best ${z.best}d · created ${hDt(h.created)} · modified ${hDt(h.mod)}`};
 /* phase 8.2 card: colour edge, icon tile, name + tags, big tick on the right; stat chips; this week; year graph; footer */
 const chip=(ic,t,cl)=>`<span class="hc-chip${cl?" "+cl:""}">${ic}${t}</span>`;
 const full=h=>{const z=streaks(h),nt=h.type==="num"||h.type==="dur",[wd0,wn0]=hwk(h);return `<div class="card hcard2" draggable="true" data-hid="${h.id}" style="--hc:${h.color}"><div class="hc-top">${grip(h)}<div class="ic hc-ic">${icon(h.icon)}</div><div class="hc-nm"><b>${esc(h.name)}</b><div class="hc-tags"><span class="tag">${h.cat}</span>${dtag(h)}${goalTags("h",h.id)}</div></div><div class="hc-chk">${tdc(h)}</div></div>`+
  `<div class="hc-chips">${chip(fire(z.cur,18),`<b>${z.cur}d</b> streak`,"hc-str")}${chip("",`best <b>${z.best}d</b>`)}${chip("",esc(schTxt(h)))}${chip("",TYPES[h.type]+(nt?`, ${h.target} ${h.type==="dur"?"min":esc(h.unit||"")}`:""))}${wkOn?chip("",`this week <b>${wd0}/${wn0}</b>`):""}</div>`+
  `${wkOn?wkStrip(h):""}<div class="hc-heat">${heat(k=>{const s=stat(h,k);return s==="done"?1:s==="skip"?-1:(E(k,h.id)||{}).st==="part"?.4:0},h.color)}</div>`+
  `<div class="hc-foot"><small>created ${hDt(h.created)} · modified ${hDt(h.mod)}</small><div class="hc-act">${top(h)}<button class="btn ghost sm" data-e="${h.id}">Edit</button><button class="btn ghost sm" data-ar="${h.id}">Archive</button></div></div></div>`};
 const strip=h=>`<span class="mstrip" aria-hidden="true">${[...Array(14)].map((_,i)=>{const k=dk(addD(new Date(),i-13)),s=stat(h,k);return `<i class="ms ${s==="skip"?"sk":""}" style="${s==="done"?"background:"+h.color:""}" title="${k}"></i>`}).join("")}</span>`;
 const infoR=h=>{const z=streaks(h),nt=h.type==="num"||h.type==="dur";return `<small class="meta"><span class="mk">${schTxt(h)}</span><span class="mk">${TYPES[h.type]}${nt?`, ${h.target} ${h.type==="dur"?"min":esc(h.unit||"")}`:""}</span><span class="mst">${fire(z.cur,22)}<b>${z.cur}d</b><em>streak</em></span>${wkOn?`<span class="mk" title="Done this week">wk ${hwk(h).join("/")}</span>`:""}<span class="mk">best ${z.best}d</span><span class="mdt">created ${hDt(h.created)} · modified ${hDt(h.mod)}</span></small>`};
 const row=h=>{const z=streaks(h);return `<div class="hb hcr hrow2${xpd.has(h.id)?" xp":""}" draggable="true" data-hid="${h.id}" style="--hc:${h.color}">${grip(h)}${tdc(h)}<div class="ic">${icon(h.icon)}</div><div class="nm" data-xp="${h.id}"><span class="t">${esc(h.name)}</span><span class="tgs"><span class="tag">${h.cat}</span>${dtag(h)}${goalTags("h",h.id)}</span>${infoR(h)}</div><span class="hr-str" title="Current streak">${fire(z.cur,16)}<b>${z.cur}d</b></span>${strip(h)}<div class="hact">${top(h)}<button class="btn ghost sm" data-e="${h.id}">Edit</button><button class="btn ghost sm" data-ar="${h.id}">Archive</button></div></div>`};
 const pager=np>1?`<div class="row pager" role="navigation" aria-label="Habit pages"><button class="btn ghost sm" data-hp="${hpg-1}" ${hpg<1?"disabled":""}>Prev</button>${[...Array(np)].map((_,i)=>`<button class="btn sm ${i===hpg?"":"ghost"}" data-hp="${i}" aria-label="Page ${i+1}" ${i===hpg?'aria-current="page"':""}>${i+1}</button>`).join("")}<button class="btn ghost sm" data-hp="${hpg+1}" ${hpg>=np-1?"disabled":""}>Next</button></div><p class="mini" style="text-align:center;padding:0 0 18px">Showing ${a+1}-${a+pg.length} of ${L.length}. Drag a habit onto a page number to move it there.</p>`:"";
 const pagerR=pager?pager.slice(0,pager.indexOf('<p class="mini"')):"",pagerT=pagerR.replace('aria-label="Habit pages"','aria-label="Habit pages (top)"').replace('class="row pager"','class="row pager hpgs" style="margin:0 0 14px"'),pagerH=pagerR.replace('class="row pager"','class="row pager hpgh"');
 const act=`<div class="row" style="gap:8px;flex-wrap:wrap"><div class="row hlt" role="group" aria-label="Habits layout" style="gap:0"><button type="button" class="btn sm${cmp?" ghost":""}" data-hlset="detailed" aria-pressed="${!cmp}" title="Full-year graph for each habit" style="border-radius:8px 0 0 8px">Detailed</button><button type="button" class="btn sm${cmp?"":" ghost"}" data-hlset="compact" aria-pressed="${cmp}" title="One row per habit with a 14-day strip" style="border-radius:0 8px 8px 0">Compact</button></div>${newBtn}</div>`;
 const wkOn=!(UI.lv&&UI.lv.habits==="min"),wt=new Date(),wdow=(wt.getDay()+6)%7,wst=addD(wt,-wdow),wd=[...Array(7)].map((_,i)=>dk(addD(wst,i))),wl="MTWTFSS";
 const tdc=h=>{const s=stat(h,TODAY),on=s==="done",sk=s==="skip",off=s==="off",nt=h.type==="num"||h.type==="dur";return `<button type="button" class="chk" style="${on?`background:${h.color};border-color:${h.color};color:${onc(h.color)}`:avSlip(h,s,TODAY)?"background:#d64545;border-color:#d64545;color:#fff":""}${off?";opacity:.5":""}" ${nt||h.type==="yn"?`data-hq="${h.id}|${TODAY}" title="Log today"`:`data-t="${h.id}" title="${h.type==="avoid"?(s==="miss"?"Slipped. Press to undo":"Kept up. Press only if you slipped"):on?"Untick":off?"Not scheduled today. Tick anyway":"Tick today"}"`} aria-label="${off?"Not scheduled today, tick anyway: ":"Complete today: "}${esc(h.name)}" aria-pressed="${on}">${on?sv("check",16,3):sk?sv("minus",14,3):avSlip(h,s,TODAY)?sv("cross",16,3):""}</button>`};
 const hwk=h=>{let d=0,n=0;wd.forEach(k=>{const s=stat(h,k);if(s==="done"){d++;n++}else if(s==="miss"||s==="pend"||s==="fut")n++});return[d,n]};
 const wkStrip=h=>{const[d,n]=hwk(h);return `<div class="hwk"><span class="hwl">This week</span>${wd.map((k,i)=>{const s=stat(h,k);return `<span class="hwc${k===TODAY?" tod":""}"><em>${wl[i]}</em><i class="hwd ${s}" style="${s==="done"?"background:"+h.color:""}" title="${k}"></i></span>`}).join("")}<b>${d} / ${n}</b><span class="mini" style="padding:0">done</span></div>`};
 return htabs()+`<div class="row hd hhd"><h1>Habits</h1><div class="hldd"><button type="button" class="btn ghost" data-hldd="1" aria-haspopup="menu" aria-expanded="false" aria-label="Habits layout: ${cmp?"Compact":"Detailed"}" title="Layout: ${cmp?"Compact":"Detailed"}">${cmp?`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`:`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>`}</button><div class="hlmenu" role="menu"><button type="button" role="menuitemradio" aria-checked="${!cmp}" class="${cmp?"":"on"}" data-hlset="detailed" title="Full-year graph for each habit">Detailed${cmp?"":sv("check",14,3)}</button><button type="button" role="menuitemradio" aria-checked="${cmp}" class="${cmp?"on":""}" data-hlset="compact" title="One row per habit with a 14-day strip">Compact${cmp?sv("check",14,3):""}</button></div></div>${pagerH}${newBtn}</div>`+
 pagerT+(pg.length?(cmp?`<div class="card hcl hcl2">${pg.map(row).join("")}</div>`:pg.map(full).join("")):`<div class="empty">${hsel?`No habits in ${esc(hsel)} yet. Use New habit to add one.`:"No active habits. <button type='button' class='btn ghost sm' data-packs='1'>Browse starter packs</button>"}</div>`)+pager+
 (A.length?`<div class="card"><h2>Archived (${A.length})</h2><p class="sub">History is kept. Archived habits are left out of the tracker and all stats.</p>${A.map(h=>`<div class="hb"><div class="ic" style="background:${h.color}22;color:${h.color}">${icon(h.icon)}</div><div class="nm">${esc(h.name)}<span class="tag">${h.cat}</span><small>best streak ${streaks(h).best}d · created ${hDt(h.created)} · modified ${hDt(h.mod)}</small></div><button class="btn ghost sm" data-e="${h.id}">Edit</button><button class="btn ghost sm" data-ar="${h.id}">Restore</button></div>`).join("")}</div>`:"")}
function rollW(){const m=$("#main");if(!m)return 640;const cs=getComputedStyle(m),av=m.clientWidth-(parseFloat(cs.paddingLeft)||0)-(parseFloat(cs.paddingRight)||0),pad=2*(parseFloat(getComputedStyle(document.querySelector(".card")||m).paddingLeft)||28);
 if(av<528)return 640;const full=av-pad,half=(av-28)/2-pad;return half>100?Math.max(640,Math.min(1800,Math.round(640*full/half))):640}
function vInsights(){if(!hOn())return head("Insights","Insights are built from your habits.","")+'<div class="card empty">Habits are switched off in Settings, so there is nothing to chart. Turn Habits back on under Dashboard &amp; features and your history comes straight back.</div>';
 const H=AH(),t=new Date(),P=cper,from=addD(t,-(P-1)),pc=x=>x==null?"–":Math.round(x*100)+"%";
 const hd=head("Insights","Adherence is completed ÷ scheduled habit-days. Skipped rest days are left out.",`<div class="mo"><select id="cper" style="width:auto">${[7,30,90].map(p=>`<option value="${p}" ${p===P?"selected":""}>Last ${p} days</option>`).join("")}</select></div>`);
 if(!H.length)return hd+`<div class="card empty">Add a habit to see insights.</div>`;
 const cs=rng(H,from,t,true),dow=(t.getDay()+6)%7,ws=addD(t,-dow),[wa,wb]=rngA(H,ws,t),lw=rng(H,addD(ws,-7),addD(ws,-7+dow));
 const ms=new Date(t.getFullYear(),t.getMonth(),1),pms=new Date(t.getFullYear(),t.getMonth()-1,1),pdim=D.dim(t.getFullYear(),t.getMonth()-1);
 const tm=rng(H,ms,t),lm=rng(H,pms,new Date(pms.getFullYear(),pms.getMonth(),Math.min(t.getDate(),pdim)));
 const wk=[...Array(8)].map((_,i)=>rng(H,addD(ws,-(7-i)*7),addD(ws,-(7-i)*7+6))||0);
 const roll=[...Array(30)].map((_,i)=>rng(H,addD(t,i-35),addD(t,i-29))||0),rl=[...Array(30)].map((_,i)=>{const d=addD(t,i-29);return(d.getMonth()+1)+"/"+d.getDate()});
 const R=H.map(h=>{const[a,b]=rngA([h],from,t);return{h,a,b,r:b?a/b:null,s:streaks(h)}});
 const rk=R.filter(x=>x.b>=3).sort((a,b)=>b.r-a.r),top=rk.slice(0,Math.min(3,Math.ceil(rk.length/2))),weak=rk.length>1?[...rk].reverse().slice(0,Math.min(3,Math.floor(rk.length/2))):[];
 const hint=r=>r<.4?"Try fewer days or a smaller target.":r<.7?"Anchor it to a routine you already keep.":"Almost there, keep the schedule.";
 const line2=x=>`<div class="row" style="margin-bottom:10px"><div style="width:140px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(x.h.name)}</div><div style="flex:1;background:var(--cell);border-radius:6px;height:12px"><div style="width:${x.r*100}%;background:${x.h.color};height:100%;border-radius:6px"></div></div><div style="width:42px;text-align:right">${pc(x.r)}</div></div>`;
 const tb=Array(8).fill(0),ph={};Object.keys(S.logs).forEach(k=>{if(k<dk(from))return;H.forEach(h=>{const e=E(k,h.id);if(e&&e.st==="done"&&e.tm){const b=Math.min(7,Math.floor(+e.tm.slice(0,2)/3));tb[b]++;(ph[h.id]=ph[h.id]||Array(8).fill(0))[b]++}})});
 const tn=tb.reduce((a,b)=>a+b,0),tv=tb.map(c=>tn?c/tn:0),tmx=Math.min(1,Math.ceil(Math.max(...tv,.1)*10)/10),win=b=>String(b*3).padStart(2,"0")+":00-"+String(b*3+3).padStart(2,"0")+":00";
 const cr=[...CATS,UNC].map(c=>{const[a,b]=rngA(H.filter(h=>hcat(h)===c),from,t);return{c,r:b?a/b:null}}).filter(x=>x.r!=null);
 const cmp=(l,a,b)=>{const d=a==null||b==null?null:Math.round((a-b)*100),bar=(w,c)=>`<span class="pg" style="flex:1;width:auto"><i style="width:${(w||0)*100}%;background:${c}"></i></span>`;
  return `<div style="margin-bottom:16px"><div class="row between"><b>${l}</b><span style="color:${d==null||d>=0?"var(--acc)":"#e0527a"}">${d==null?"no data":(d>=0?"+":"")+d+" pts"}</span></div><div class="row"><span class="mini" style="width:44px;padding:0">now</span>${bar(a,"var(--acc)")}<span style="width:40px;text-align:right">${pc(a)}</span></div><div class="row" style="margin-top:4px"><span class="mini" style="width:44px;padding:0">before</span>${bar(b,"var(--mute)")}<span style="width:40px;text-align:right">${pc(b)}</span></div></div>`};
 const lg=[...R].sort((a,b)=>b.s.best-a.s.best)[0],cu=[...R].sort((a,b)=>b.s.cur-a.s.cur)[0];
 const sc=cs==null?0:cs,lab=sc>=.85?"Excellent":sc>=.65?"Solid":sc>=.4?"Building":"Needs work";
 return hd+`<div class="grid"><div class="card row">${donut(sc,"var(--acc)")}<div><h2>Consistency score</h2><span class="sub">${cs==null?"No scheduled days yet":lab+" over "+P+" days. Harder habits count more (1, 2, 3)."}</span></div></div>
 <div class="card stat"><b>${pc(wb?wa/wb:null)}</b><span>weekly completion rate: ${wa} of ${wb} scheduled habit-days this week</span></div>
 <div class="card stat"><b>${cu.s.cur}d</b><span>current streak: ${esc(cu.h.name)}</span></div>
 <div class="card stat"><b>${lg.s.best}d</b><span>longest streak: ${esc(lg.h.name)}</span></div></div>
 <div class="grid"><div class="card"><h2>Trend comparison</h2>${cmp("This week vs last week",wb?wa/wb:null,lw)}${cmp("This month vs last month",tm,lm)}<p class="mini" style="padding:0">Previous periods cover the same number of days.</p></div>
 <div class="card"><h2>Weekly completion rate, 8 weeks</h2>${bars(wk,wk.map((_,i)=>i===7?"now":"-"+(7-i)+"w"),"var(--acc)")}</div></div>
 <div class="card"><h2>Rolling 7-day adherence</h2>${line(roll,rl,"var(--acc)",rollW())}</div>
 <div class="grid"><div class="card"><h2>Best-performing habits</h2>${top.map(line2).join("")||`<div class="empty">Needs at least 3 scheduled days per habit.</div>`}</div>
 <div class="card"><h2>Weakest habits</h2>${weak.map(x=>line2(x)+`<p class="mini" style="padding:0 0 10px">${esc(x.h.name)}: ${hint(x.r)}</p>`).join("")||`<div class="empty">Add more habits or history to compare.</div>`}</div></div>
 <div class="grid"><div class="card"><h2>Time-of-day patterns</h2>${tn?bars(tv,["00","03","06","09","12","15","18","21"],"var(--acc)",tmx):`<div class="empty">No times yet. They are recorded when you complete a habit today or set a time in the entry dialog.</div>`}${H.filter(h=>ph[h.id]).map(h=>{const a=ph[h.id],b=a.indexOf(Math.max(...a));return `<div class="hl"><span>${esc(h.name)}</span><b>${win(b)} (${a[b]}x)</b></div>`}).join("")}</div>
 <div class="card"><h2>By category</h2>${cr.map(x=>`<div class="row" style="margin-bottom:10px"><div style="width:110px;font-weight:700">${x.c}</div><div style="flex:1;background:var(--cell);border-radius:6px;height:12px"><div style="width:${x.r*100}%;background:var(--acc);height:100%;border-radius:6px"></div></div><div style="width:42px;text-align:right">${pc(x.r)}</div></div>`).join("")||`<div class="empty">No data yet.</div>`}</div>
 <div class="card"><h2>Streaks</h2>${R.map(x=>`<div class="hl"><span>${esc(x.h.name)}</span><b>${x.s.cur}d now · ${x.s.best}d longest</b></div>`).join("")}</div></div>`}

const allSt=()=>[...S.stickers.map(k=>"s:"+k.id),...GL];
const upTile=att=>`<button type="button" class="stk up" ${att} title="Add sticker" aria-label="Add sticker">${sv("plus",18,2.5)}</button>`;
const favList=()=>{const A=new Set(allSt());return[...new Set(Array.isArray(S.favSt)?S.favSt:[])].filter(v=>A.has(v))};
function toggleFav(v){let L=favList();if(L.includes(v))L=L.filter(x=>x!==v);else L.push(v);S.favSt=L;save();return true}
const stw=(s,i,att,sel)=>{const f=favList().includes(s),t=f?"Remove from favorites":"Add to favorites";return `<span class="stw"><button type="button" class="stk ${sel?"sel":""}" ${att}>${icon(s)}</button>${s.startsWith("s:")?`<button type="button" class="fst ske" data-ske="${s.slice(2)}" aria-label="Edit sticker or change its category" title="Edit sticker or change its category">${sv("pen",10,2.2)}</button>`:""}<button type="button" class="fst ${f?"on":""}" data-fv="${i}" aria-pressed="${f}" aria-label="${t}" title="${t}">${sv("star",10,2.2)}</button></span>`};
function favRow(k,ok){const L=favList(),all=allSt(),items=L.map((v,i)=>[v,i]).filter(x=>!ok||ok(x[0])),
 one=x=>{const v=x[0],i=x[1];return `<span class="stw"><button type="button" class="stk fav" ${k}="${i}" title="Favorite: ${esc(stname(v))}" aria-label="Use favorite sticker ${esc(stname(v))}">${icon(v)}</button><button type="button" class="fst on" data-fv="${all.indexOf(v)}" aria-pressed="true" aria-label="Remove from favorites" title="Remove from favorites">${sv("star",10,2.2)}</button></span>`};
 return `<div class="favrow"><span class="favl">Favorites${items.length?" · "+items.length:""}</span>${items.length?`<div class="tray">${items.map(one).join("")}</div>`:`<span class="mini" style="padding:0">Tap the star on any sticker below to keep it here.</span>`}</div>`}
let trayAll=false;const TRAYMAX=19;
