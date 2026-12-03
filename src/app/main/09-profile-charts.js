/* ===== Profile page ===== */
function moodDays(){var m={};Object.values(S.journal).forEach(function(j){var v=Math.round(+j.mood);if(v>=1&&v<=5&&j.date)(m[j.date]=m[j.date]||[]).push(v)});var o={};Object.keys(m).forEach(function(k){o[k]=Math.round(m[k].reduce(function(a,b){return a+b},0)/m[k].length)});var t=todayMood();if(t)o[TODAY]=t;return o}
/* daily activity per source: h habit check-ins, t tasks done, j journal, n notes, d docs */
function actSrc(){var o={h:{},t:{},j:{},n:{},d:{}},b=function(m,k){if(k)m[k]=(m[k]||0)+1},ms=function(v){return v?dk(new Date(v)):""};
 if(hOn())Object.keys(S.logs).forEach(function(k){var L=S.logs[k];Object.keys(L).forEach(function(id){if(hbid(id)&&done(k,id))b(o.h,k)})});
 if(plug("tasks"))S.tasks.forEach(function(t){if(t.col==="done"&&t.dt)b(o.t,t.dt)});
 if(plug("journal"))Object.values(S.journal).forEach(function(j){b(o.j,j.date)});
 if(plug("notes"))(S.notes||[]).forEach(function(x){var c=ms(x.created),m=ms(x.mod);b(o.n,c);if(m&&m!==c)b(o.n,m)});
 if(plug("docs"))(S.docs||[]).forEach(function(x){var c=ms(x.ts),m=ms(x.upd);b(o.d,c);if(m&&m!==c)b(o.d,m)});
 return o}
/* line chart: series {n,c,v[],r(right axis, mood 1-5),a(area),dots,dash}; null values are skipped */
var pgTD={};
(function(){var last=null;
 function hideAll(){document.querySelectorAll(".pgt").forEach(function(t){t.hidden=true});document.querySelectorAll(".pgc .pgh").forEach(function(h){h.style.display="none"});last=null}
 function mv(e){var s=e.target.closest&&e.target.closest(".pgc");if(!s){if(last)hideAll();return}
  var w=s.closest(".pgx"),T=pgTD[w.dataset.pg];if(!T||!T.length)return;
  var r=s.getBoundingClientRect(),vb=s.viewBox.baseVal,sc=r.width/vb.width,L=+s.dataset.l,pw=+s.dataset.pw,n=T.length,i=n>1?Math.round(((e.clientX-r.left)/sc-L)/pw*(n-1)):0;
  i=Math.max(0,Math.min(n-1,i));var p=T[i],h=s.querySelector(".pgh"),t=w.querySelector(".pgt"),key=w.dataset.pg+":"+i;
  h.style.display="";var v=h.querySelector(".pgv");v.setAttribute("x1",p.x);v.setAttribute("x2",p.x);
  h.querySelectorAll(".pgdot").forEach(function(c,j){var y=p.ys[j];if(y==null){c.style.display="none"}else{c.style.display="";c.setAttribute("cx",p.x);c.setAttribute("cy",y)}});
  if(last!==key){t.innerHTML=p.h;last=key}t.hidden=false;
  var wr=w.getBoundingClientRect(),px=r.left+p.x*sc-wr.left,tw=t.offsetWidth,lf=px+14;if(lf+tw>wr.width)lf=px-14-tw;lf=Math.max(0,Math.min(wr.width-tw,lf));
  t.style.left=lf+"px";t.style.top=Math.max(0,r.top-wr.top+6)+"px"}
 /* mouse and pen: hover shows the tooltip. touch: no tooltip at all (phase 8.2); a touch anywhere hides one left open */
 var tp=null;
 document.addEventListener("pointermove",function(e){if(e.pointerType==="touch"){if(tp&&(Math.abs(e.clientX-tp.x)>8||Math.abs(e.clientY-tp.y)>8))tp=null;return}mv(e)});
 document.addEventListener("pointerdown",function(e){if(e.pointerType==="touch"){var c=e.target.closest&&e.target.closest(".pgc");if(c)tp={x:e.clientX,y:e.clientY,t:Date.now(),c:c};else{tp=null;if(last)hideAll()}return}mv(e)});
 document.addEventListener("pointerup",function(e){if(e.pointerType==="touch"){tp=null;if(last)hideAll()}});
 document.addEventListener("pointercancel",function(){tp=null});
 document.addEventListener("scroll",function(){tp=null;if(last)hideAll()},true);
 document.addEventListener("pointerleave",function(e){if(e.pointerType==="touch")return;hideAll()},true)})();
/* line chart: no scrollbar; soft edge fades with a small arrow show there is more to scroll to */
(function(){function upd(w){var s=w.querySelector(".pgw");if(!s)return;var l=s.scrollLeft>2,r=s.scrollLeft+s.clientWidth<s.scrollWidth-2;if(w.classList.contains("cl")!==l)w.classList.toggle("cl",l);if(w.classList.contains("cr")!==r)w.classList.toggle("cr",r)}
 function all(){document.querySelectorAll(".pgx").forEach(upd)}var q=0;function soon(){if(q)return;q=requestAnimationFrame(function(){q=0;all()})}
 document.addEventListener("scroll",function(e){var t=e.target;if(t&&t.classList&&t.classList.contains("pgw"))upd(t.parentNode)},true);
 addEventListener("resize",soon);var m=document.getElementById("main");if(m)new MutationObserver(soon).observe(m,{childList:true,subtree:true});soon()})();
function svgLines(D,SR,o){o=o||{};var W=720,H=250,hasR=SR.some(function(x){return x.r}),L=38,R=hasR?34:12,T0=12,B=26,pw=W-L-R,ph=H-T0-B,n=D.length,mx=1,g="";
 SR.forEach(function(x){if(!x.r)x.v.forEach(function(v){if(v>mx)mx=v})});mx=mx<=4?4:Math.ceil(mx/4)*4;
 var X=function(i){return(L+(n>1?pw*i/(n-1):pw/2)).toFixed(1)},YL=function(v){return(T0+ph-ph*v/mx).toFixed(1)},YR=function(v){return(T0+ph-ph*(v-1)/4).toFixed(1)},fd=function(k){return pd(k).toLocaleDateString("en",{month:"short",day:"numeric"})};
 for(var q=0;q<=4;q++){var y=(T0+ph-ph*q/4).toFixed(1);g+=`<line x1="${L}" x2="${W-R}" y1="${y}" y2="${y}" class="gl"/><text x="${L-6}" y="${(+y+4).toFixed(1)}" text-anchor="end">${+(mx*q/4).toFixed(1)}</text>`;if(hasR)g+=`<text x="${W-R+6}" y="${(+y+4).toFixed(1)}" class="rt">${q+1}</text>`}
 g+=`<text x="${L}" y="${H-8}">${fd(D[0])}</text><text x="${X(Math.floor((n-1)/2))}" y="${H-8}" text-anchor="middle">${fd(D[Math.floor((n-1)/2)])}</text><text x="${W-R}" y="${H-8}" text-anchor="end">${fd(D[n-1])}</text>`;
 SR.forEach(function(x){var P=[];x.v.forEach(function(v,i){if(v!=null)P.push([X(i),x.r?YR(v):YL(v)])});if(!P.length)return;
  var d=P.map(function(p,j){return(j?"L":"M")+p[0]+" "+p[1]}).join(" ");
  if(x.a&&P.length>1)g+=`<path d="${d} L${P[P.length-1][0]} ${T0+ph} L${P[0][0]} ${T0+ph}Z" style="fill:${x.c};opacity:.14"/>`;
  g+=`<path d="${d}" fill="none" style="stroke:${x.c}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"${x.dash?' stroke-dasharray="5 4"':""}/>`;
  if(x.dots)P.forEach(function(p){g+=`<circle cx="${p[0]}" cy="${p[1]}" r="3.6" style="fill:${x.c}"/>`})});
var tips=[];D.forEach(function(k,i){var ys=SR.map(function(x){var v=x.v[i];return v==null?null:+(x.r?YR(v):YL(v))}),h;
  if(o.detail)h=o.detail(i);else h=`<b class="pgdt">${esc(fd(k))}</b>`+SR.map(function(x){var v=x.v[i];return`<div class="pgrw"><span><i style="background:${x.c}"></i>${esc(x.n)}</span><b>${v==null?"–":v}</b></div>`}).join("");
  tips.push({x:+X(i),ys:ys,h:h})});
 var pgk=o.label||"chart";pgTD[pgk]=tips;
 g+=`<g class="pgh" style="display:none" pointer-events="none"><line class="pgv" x1="0" x2="0" y1="${T0}" y2="${T0+ph}"/>${SR.map(function(x){return`<circle class="pgdot" r="5.5" cx="0" cy="0" style="fill:${x.c}"/>`}).join("")}</g>`;
 return`<div class="pgx" data-pg="${esc(pgk)}"><div class="pgw"><svg class="pgc" data-l="${L}" data-pw="${pw}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label||"Line chart")}">${g}</svg></div><div class="pgt" hidden></div></div><div class="pgl">${SR.map(function(x){return`<span><i style="background:${x.c}"></i>${esc(x.n)}</span>`}).join("")}</div>`}
var pgR=30;
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-pgr]");if(!b||view!=="profile")return;pgR=+b.dataset.pgr;render()});
function profMood(){var jOn=plug("journal"),A=actSrc(),M=jOn?moodDays():{},n=pd(TODAY),N=pgR,D=[],act=[],mv=[],i,k,tot=0,ad=0,ms=0,mc=0,P=[],
 sum=function(k){return(A.h[k]||0)+(A.t[k]||0)+(A.j[k]||0)+(A.n[k]||0)+(A.d[k]||0)};
 for(i=N-1;i>=0;i--){k=dk(addD(n,-i));D.push(k);var a=sum(k);act.push(a);mv.push(M[k]||null);tot+=a;if(a)ad++;if(M[k]){ms+=M[k];mc++;P.push([a,M[k]])}}
 var st=0;for(i=M[TODAY]?0:1;i<400;i++){if(M[dk(addD(n,-i))])st++;else break}
 var tm=todayMood(),w=(jmoodE()||{}).why||"",rec=jOn?jall().filter(function(x){return x.j.mood&&x.j.why}).slice(0,5):[],
  stat=function(v,l){return`<div><dt>${l}</dt><dd>${v}</dd></div>`},
  corr=function(P){var m=P.length,ax=0,ay=0;P.forEach(function(p){ax+=p[0];ay+=p[1]});ax/=m;ay/=m;var xy=0,xx=0,yy=0;P.forEach(function(p){xy+=(p[0]-ax)*(p[1]-ay);xx+=(p[0]-ax)*(p[0]-ax);yy+=(p[1]-ay)*(p[1]-ay)});return xx&&yy?xy/Math.sqrt(xx*yy):null},
  avg=function(L){return L.reduce(function(s,p){return s+p[0]},0)/L.length},ins="";
 if(jOn){if(P.length<5)ins="Log your mood on at least 5 days in this range to see how it lines up with your activity.";
  else{var r=corr(P),hi=P.filter(function(p){return p[1]>=4}),lo=P.filter(function(p){return p[1]<=2});
   ins=(r==null?"Your activity or mood barely changed in this range, so there is nothing to compare yet.":Math.abs(r)<.2?"No clear link between activity and mood in this range (r = "+r.toFixed(2)+").":(r>0?"Your mood tended to be higher on days when you did more":"Your mood tended to be lower on days when you did more")+" (r = "+r.toFixed(2)+").")+(hi.length&&lo.length?" Average activity: "+avg(hi).toFixed(1)+" on Good or Great days, "+avg(lo).toFixed(1)+" on Rough or Low days.":"")+" This shows a pattern, not a cause."}}
 var SR=[{n:"Activity",c:"var(--acc)",v:act,a:1}];if(jOn)SR.push({n:"Mood (1 to 5)",c:PAL[3],v:mv,r:1,dots:N<=31});
 var fs=function(k){return pd(k).toLocaleDateString("en",{month:"short",day:"numeric"})},
 SRCN=[["h","habit check-in","habit check-ins"],["t","task finished","tasks finished"],["j","journal entry","journal entries"],["n","note","notes"],["d","doc","docs"]],
 lab=function(c,s){return c+" "+(c===1?s[1]:s[2])},bx=function(h){return h?`<div class="pgnote">${h}</div>`:""},
 pgDetail=function(i){var k=D[i],c=act[i],dd=pd(k),pk=dk(addD(dd,-1)),p=sum(pk),nx=k===TODAY?null:sum(dk(addD(dd,1))),df=c-p,av=tot/N,mxA=Math.max.apply(null,act),
  fdt=dd.toLocaleDateString("en",{weekday:"short",month:"short",day:"numeric"}),badge="";
  if(c>0&&c===mxA)badge="Highest day";else if(c>p&&nx!=null&&c>nx&&c>av)badge="Peak";else if(c<p&&nx!=null&&c<nx)badge="Dip";else if(c===0)badge="No activity";
  var rows=SRCN.map(function(s){var a=A[s[0]][k]||0,b=A[s[0]][pk]||0;return a||b?{s:s,a:a,b:b,d:a-b}:null}).filter(Boolean),
   rh=rows.length?rows.map(function(r){return`<div class="pgrw"><span>${lab(r.a,r.s)}</span><b class="${r.d>0?"pgu":r.d<0?"pgn":""}">${r.d?(r.d>0?"+":"−")+Math.abs(r.d):"="}</b></div>`}).join(""):`<div class="pgrw"><span>Nothing logged this day</span></div>`,
   mv=rows.filter(function(r){return r.d}).sort(function(a,b){return Math.abs(b.d)-Math.abs(a.d)}).slice(0,2).map(function(r){return(r.d>0?"+":"−")+lab(Math.abs(r.d),r.s)}),
   why=df===0?"Same activity as "+fs(pk)+".":(df>0?"Rose":"Dropped")+" by "+Math.abs(df)+" from "+fs(pk)+(mv.length?", driven by "+mv.join(" and "):"")+(c>0&&av>0?(c>av*1.25?". Well above your average.":c<av*.75?". Below your average.":"."):(c===0&&p>0?". Nothing was logged.":".")),
   hn=[];if(hOn()&&S.logs[k])Object.keys(S.logs[k]).forEach(function(id){var h=hbid(id);if(h&&done(k,id))hn.push(h.name)});
  var tn=plug("tasks")?S.tasks.filter(function(t){return t.col==="done"&&t.dt===k}).map(function(t){return t.title||t.name||"Task"}):[],
   nl=function(L,u){return L.length?`<b>${u}:</b> ${L.slice(0,3).map(esc).join(", ")}${L.length>3?" +"+(L.length-3)+" more":""}`:""},
   md="";
  if(jOn){var m=M[k];if(m){var pm=0,pdk="";for(var q=1;q<=30;q++){var kk=dk(addD(dd,-q));if(M[kk]){pm=M[kk];pdk=kk;break}}
    var jw=((k===TODAY?(jmoodE()||{}).why:"")||(Object.values(S.journal).filter(function(j){return j.date===k&&j.why})[0]||{}).why||"").trim();
    md=`<div class="pgrw"><span><i style="background:${PAL[3]}"></i>Mood</span><b>${MOODL[m-1]}</b></div>`+bx((pm?(pm===m?"Same as "+esc(fs(pdk))+". ":(m>pm?"Up":"Down")+" from "+MOODL[pm-1].toLowerCase()+" on "+esc(fs(pdk))+". "):"")+(jw?"<b>Why:</b> “"+esc(jw)+"”":"No reason noted."))}
   else md=`<div class="pgrw"><span><i style="background:${PAL[3]}"></i>Mood</span><b>Not logged</b></div>`}
  return`<b class="pgdt">${esc(fdt)}${badge?`<span class="pgbd">${badge}</span>`:""}</b><div class="pgrw"><span><i style="background:var(--acc)"></i>Activity</span><b class="pgbig">${c}</b></div><p class="pgsub">${df>0?"▲ +"+df:df<0?"▼ −"+Math.abs(df):"No change"} vs ${esc(fs(pk))} · avg ${av.toFixed(1)}/day</p>`+bx(rh)+bx(esc(why))+bx(nl(hn,"Habits"))+bx(nl(tn,"Tasks"))+md};
 var seg=[7,30,90].map(function(d){return`<button type="button" data-pgr="${d}" aria-pressed="${N===d}">${d} days</button>`}).join("");
 return`<section class="card pmd" aria-label="Activity and mood"><h3>${jOn?"Activity and mood":"Activity"}</h3>`+
  (jOn?`<p class="pmq">${tm?`You’re feeling <b>${MOODL[tm-1].toLowerCase()}</b> today.`:"How are you feeling today?"}</p><div class="row" style="gap:6px;justify-content:flex-start;flex-wrap:wrap">${moodBtns()}</div>${tm?`<input type="text" class="why" data-why data-d="@today" maxlength="140" placeholder="Why do you feel ${MOODL[tm-1].toLowerCase()}? One line is enough" value="${esc(w)}" aria-label="Why are you feeling this way?" style="margin-top:10px">`:""}`:"")+
  `<div class="row between pgrh"><h4 style="margin:0">Last ${N} days</h4><span class="jseg" role="group" aria-label="Range">${seg}</span></div>`+
  svgLines(D,SR,{label:"Daily activity"+(jOn?" and mood":""),detail:pgDetail,tip:function(i){return act[i]+(act[i]===1?" activity":" activities")+(mv[i]?", mood "+MOODL[mv[i]-1].toLowerCase():"")}})+
  `<p class="mini" style="padding:6px 0 0">Activity counts habit check-ins, finished tasks, and journal entries, notes and docs. Insights → Notebook has the breakdown by type.</p>`+
  (ins?`<p class="pgins">${esc(ins)}</p>`:"")+
  `<dl class="pcs pms">${stat((tot/N).toFixed(1),"Activity per day")}${stat(ad+"/"+N,"Active days")}${jOn?stat(mc?(ms/mc).toFixed(1)+" · "+MOODL[Math.round(ms/mc)-1]:"–","Average mood")+stat(st+(st===1?" day":" days"),"Mood streak"):""}</dl>`+
  (rec.length?`<h4>Recent reasons</h4><ul class="pmr">${rec.map(function(x){return`<li><b>${pd(x.j.date).toLocaleDateString("en",{month:"short",day:"numeric"})} · ${MOODL[x.j.mood-1]}</b> ${esc(x.j.why)}</li>`}).join("")}</ul>`:"")+`</section>`}
function profAch(w){if(!plug("ach"))return"";
 var vis=achVis(),vid={},eq=pTitles(S.profile),U=S.ach||{};vis.forEach(function(a){vid[a.id]=1});
 var isA=function(id){return AL.some(function(x){return x.id===id})},pre=function(t,p){return String(t.id).indexOf(p)===0},
  T=TIT.filter(function(t){return t.ok()&&(!isA(t.id)||vid[t.id])}),
  rkI=function(t){return RK.findIndex(function(x){return"rank"+x[0]===t.id})},
  rk=T.filter(function(t){return pre(t,"rank")}).sort(function(a,b){return rkI(b)-rkI(a)}),gr=T.filter(function(t){return pre(t,"grp")}),by={};
 T.filter(function(t){return isA(t.id)}).forEach(function(t){var a=AL.find(function(x){return x.id===t.id});(by[a.m]=by[a.m]||[]).push(t)});
 var chip=function(t){var e=eq.indexOf(t.id)>=0;return`<span class="ptc${e?" eq":""}" title="${esc(t.d)}">${tgh(t,11)}${e?`<small>Equipped</small>`:""}</span>`},
  sec=function(ic,name,L,tot){return L.length?`<h4 class="pah">${sv(ic,16)}<span>${esc(name)}</span><small>${L.length}/${tot}</small></h4><div class="ptl2">${L.map(chip).join("")}</div>`:""},
  gv=AT.filter(function(a){return vis.some(function(x){return x.m===a[0]})}),
  got=vis.filter(function(a){return U[a.id]}),
  G=AT.map(function(a){return[a[0],a[1],a[2],got.filter(function(x){return x.m===a[0]}),vis.filter(function(x){return x.m===a[0]}).length]}).filter(function(g){return g[3].length});
 var th=`<section class="card pmd" aria-label="Titles"><h3>Titles <span class="tag">${T.length} earned</span></h3>${T.length?sec("trophy","Ranks",rk,RK.length)+sec("tag","Group titles",gr,gv.length)+gv.map(function(a){return sec(a[2],a[1]+" titles",by[a[0]]||[],vis.filter(function(x){return x.m===a[0]}).length)}).join(""):`<p class="mini" style="padding:0">No titles yet. Unlock achievements to earn them.</p>`}</section>`,ah=`<section class="card pmd" aria-label="Achievements"><h3>Achievements <span class="tag">${got.length} of ${vis.length} unlocked</span></h3>${G.length?G.map(function(g){return`<h4 class="pah">${sv(g[2],16)}<span>${esc(g[1])}</span><small>${g[3].length}/${g[4]}</small></h4><div class="ach-g pag">${g[3].map(function(a){return`<div class="ach on"><span class="ai">${sv(a.ic,22)}</span><div><b>${esc(a.n)}</b><small>${esc(a.d)}</small><small>Unlocked ${esc(U[a.id])}</small></div></div>`}).join("")}</div>`}).join(""):`<p class="mini" style="padding:0">Nothing unlocked yet. Check in on a habit to get started.</p>`}<button type="button" class="btn ghost sm" data-gg="ach" style="margin-top:14px">See progress on all achievements</button></section>`;return w==="titles"?th:ah}
var pgT="activity",pgOpen=true;
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-pgt],[data-pgc]");if(!b||view!=="profile")return;if(b.dataset.pgt)pgT=b.dataset.pgt;else pgOpen=!pgOpen;render()});
function profLevel(st){var xp=(hOn()?st.chk||0:0)+(plug("tasks")?st.tk||0:0)+(plug("journal")?st.jr||0:0)+(plug("notes")?(S.notes||[]).length:0)+(plug("docs")?(S.docs||[]).length:0)+(plug("ach")?5*achCount():0),L=Math.floor(Math.sqrt(xp/10))+1,lo=10*(L-1)*(L-1),hi=10*L*L;return{xp:xp,L:L,p:(xp-lo)/(hi-lo),nx:hi}}
function profSpark(v){var W=600,H=90,mx=Math.max.apply(null,v.concat([1])),n=v.length,P=v.map(function(x,i){return[(W*i/(n-1)).toFixed(1),(H-6-(H-12)*x/mx).toFixed(1)]}),d=P.map(function(p,i){return(i?"L":"M")+p[0]+" "+p[1]}).join(" ");
 return`<svg class="psp" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Activity over the last 30 days"><path d="${d} L${W} ${H} L0 ${H}Z" style="fill:var(--acc);opacity:.16"/><path d="${d}" fill="none" style="stroke:var(--acc)" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`}
function vProfile(){if(!plug("profile"))return"";
 var p=S.profile,pnm=(p.name||"").trim(),ach=plug("ach"),st={chk:0,str:0,perf:0,tk:0,jr:0};try{st=achStats()}catch(e){}
 var A=actSrc(),n=pd(TODAY),i,k,all={},v30=[],tot=function(k){return(A.h[k]||0)+(A.t[k]||0)+(A.j[k]||0)+(A.n[k]||0)+(A.d[k]||0)},
  LV=profLevel(st),tm=todayMood(),tts=ach?pTitles(p).map(titleOf):[],first=TODAY,words=0,streak=0,
  pill=function(ic,val,tip){return`<span class="ppill" title="${esc(tip)}">${ic}<b>${val}</b></span>`};
 ["h","t","j","n","d"].forEach(function(x){Object.keys(A[x]).forEach(function(d){all[d]=1;if(d<first)first=d})});
 Object.keys(S.logs).forEach(function(d){if(d<first)first=d});
 for(i=29;i>=0;i--)v30.push(tot(dk(addD(n,-i))));
 for(i=tot(TODAY)?0:1;i<2000;i++){if(tot(dk(addD(n,-i))))streak++;else break}
 if(plug("journal"))Object.values(S.journal).forEach(function(j){words+=wWords(j.text)});
 var vis=ach?achVis():[],U=S.ach||{},got=vis.filter(function(a){return U[a.id]}).length,r=ach?rk():0,rt=r?TIT.find(function(t){return t.id==="rank"+RK[r-1][0]}):null,
  grp=ach?GT.filter(function(g){return g.ok()}).length:0,top=got,
  R=[];
 if(hOn())R.push(["Check-ins",st.chk],["Best streak",st.str+"d"],["Perfect days",st.perf]);
 R.push(["Active days",Object.keys(all).length]);
 if(plug("tasks"))R.push(["Tasks done",st.tk]);
 if(plug("journal"))R.push(["Journal entries",st.jr],["Words written",wNum(words)]);
 if(plug("notes"))R.push(["Notes",(S.notes||[]).length]);
 if(plug("docs"))R.push(["Docs",(S.docs||[]).length]);
 if(ach)R.push(["Titles earned",(r?r:0)+grp+top]);
 var big=function(l,x){return`<div><div class="pp-sm">${l}</div><div class="pp-big">${x}</div></div>`},sm=function(l,x){return`<div><div class="pp-sm">${l}</div><div class="pp-v">${x}</div></div>`},
  bd=function(c,l,x){return`<span class="pbd" style="background:${c}">${l}</span><small>${x}</small>`},
  pf=Math.round(Math.max(0,Math.min(1,LV.p))*100),
  tabs=[["about","About"],["activity","Activity"]].concat(ach?[["titles","Titles"],["achievements","Achievements"]]:[]);
 if(!tabs.some(function(t){return t[0]===pgT}))pgT="activity";
 var body=pgT==="about"?`<section class="card pmd" aria-label="About"><h3>About</h3>${(p.bio||"").trim()?`<p class="pcbio">${esc(p.bio.trim())}</p>`:`<p class="mini" style="padding:0">No bio yet.</p>`}<button type="button" class="btn ghost sm" data-q="profile" style="margin-top:12px">${(p.bio||"").trim()?"Edit bio":"Add a bio"}</button></section>`:pgT==="activity"?profMood():profAch(pgT);
 /* phase 8.2 layout: hero card, level card, a Duolingo-style statistics grid, then the tabs. Same data and controls as before */
 var since=pd(first).toLocaleDateString("en",{month:"long",year:"numeric"}),ad=Object.keys(all).length,
  pen='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16z"/></svg>',
  dl='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  tile=function(k,val,lab,tip){return`<div class="p2-t" title="${esc(tip||lab)}">${profArt(k)}<div><b>${val}</b><span>${lab}</span></div></div>`},
  T=[tile("flame",streak,"Day streak","Days in a row with any activity"),tile("bolt",wNum(LV.xp),"Total XP","XP comes from check-ins, tasks, journal entries, notes, docs and achievements")];
 if(ach)T.push(`<div class="p2-t" title="Your rank title">${profArt("crown")}<div><b class="p2-rk">${rt?tgh(rt,11):"Unranked"}</b><span>Rank</span></div></div>`,tile("trophy",got+"/"+vis.length,"Achievements"));
 T.push(tile("cal",ad,"Active days"));
 if(hOn())T.push(tile("fire2",st.str+"d","Best streak"),tile("check",wNum(st.chk),"Check-ins"),tile("star",st.perf,"Perfect days"));
 var shown={"Check-ins":1,"Best streak":1,"Perfect days":1,"Active days":1},M=R.filter(function(x){return!shown[x[0]]});
 return NBbare()+`<div class="pp pp2">`+
 `<section class="p2-hero" aria-label="Profile">`+
 `<div class="pp-bn">${p.cover?`<img src="${p.cover}" alt="" style="${pstyle(p.coverPos)}">`:""}<button type="button" class="pp-circ" data-q="${p.cover?"coveredit":"cover"}" aria-label="${p.cover?"Edit cover photo":"Add cover photo"}">${pen}</button></div>`+
 `<div class="p2-id"><span class="avf pp-av" data-pav="1" role="button" tabindex="0" aria-label="${p.pic?"Edit profile picture":"Add profile picture"}" title="${p.pic?"Change profile picture":"Add profile picture"}"><span class="av">${avh(p)}</span>${frh(p)}<i class="pav-ov" aria-hidden="true"></i><i class="pav-bd" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l1.6-2.4h6.8L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.3"/></svg></i></span>`+
 `<div class="p2-who"><h1 class="p2-nm">${pnm?esc(pnm):"Add your name"}</h1>${ach?`<div class="pct">${tts.length?tts.map(function(t){return tgh(t,11)}).join(""):`<span class="mini" style="padding:0">No titles equipped</span>`}</div>`:""}<p class="p2-meta">Tracking since <b>${since}</b>${hOn()?` · <b>${S.habits.length}</b> habit${S.habits.length===1?"":"s"}`:""}${plug("journal")?` · <b>${st.jr}</b> journal ${st.jr===1?"entry":"entries"}`:""}</p></div></div>`+
 `<div class="p2-acts"><button type="button" class="p2b pp-ed" data-q="profile">${pen}<span>Edit profile</span></button><button type="button" class="p2b p2b-pri" data-pcard="1">${dl}<span>Profile card</span></button><button type="button" class="p2b p2b-ic pp-cv" data-pgc="1" aria-expanded="${pgOpen}" aria-label="${pgOpen?"Hide stats":"Show stats"}" title="${pgOpen?"Hide stats":"Show stats"}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${pgOpen?"":' style="transform:rotate(180deg)"'}><path d="M6 15l6-6 6 6"/></svg></button></div></section>`+
 (pgOpen?`<div class="p2-top"><section class="p2-lvl" title="${wNum(LV.xp)} XP. ${wNum(LV.nx-LV.xp)} more to level ${LV.L+1}. XP comes from check-ins, tasks, journal entries, notes, docs and achievements (5 each)."><svg class="phx" viewBox="0 0 54 54" role="img" aria-label="Level ${LV.L}"><path d="M27 3l20 11.5v25L27 51 7 39.5v-25z" style="fill:var(--accsoft);stroke:var(--acc)" stroke-width="3"/><text x="27" y="33" text-anchor="middle">${LV.L}</text></svg><div class="p2-lb"><div class="p2-lt"><b>Level ${LV.L}</b><small>${pf}% to level ${LV.L+1}</small></div><span class="plb"><i style="width:${pf}%"></i></span><div class="pp-pl">${pill('<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',streak+"d","Activity streak: days in a row with any activity")}${plug("journal")?pill(tm?face(tm).replace('width="26" height="26"','width="20" height="20"'):'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg>',tm?MOODL[tm-1]:"–","Today’s mood"):""}</div></div></section>`+
 `<section class="p2-act"><div class="p2-lt"><b>Activity</b><small>last 30 days</small></div>${profSpark(v30)}</section></div>`+
 `<h2 class="p2-h">Statistics</h2><div class="p2-grid">${T.join("")}</div>`+
 (M.length||ach?`<div class="p2-more">${M.map(function(x){return`<div class="pp-row"><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`}).join("")}${ach?`<div class="pp-bd">${bd(PAL[3],"Ranks",r)}${bd(PAL[1],"Groups",grp)}${bd(PAL[2],"Topic",top)}</div>`:""}</div>`:""):"")+
 `<div class="pp-tb" role="tablist" aria-label="Profile sections">${tabs.map(function(t){return`<button type="button" role="tab" data-pgt="${t[0]}" aria-selected="${pgT===t[0]}">${t[1]}</button>`}).join("")}</div><div class="pp-bd2">${body}</div></div>`}
