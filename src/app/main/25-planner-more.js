/* ===== Planner, more on each card (phase 8.2e) =====
   1. Habits: a Today / 14 days switch in the section header. "14 days" swaps the checklist for the
      two-week grid (the old "Last 14 days" section, which no longer sits on the right page).
   2. Habit rows: current streak, best streak and the last 7 days as dots.
   3. Goals: icon, progress, due date, next milestone, milestones / tasks / habits counts.
   4. The date ring: a chunky progress ring with the date on a raised disc and a percent badge. */
var bkHV="today";try{var _hv=localStorage.getItem("mellodii-bkhv");if(_hv==="trend")bkHV="trend"}catch(e){}
function bkHVTog(){return`<span class="bkhv" role="group" aria-label="Habits view"><button type="button" data-bkhv="today" aria-pressed="${bkHV==="today"}">${bkTab==="today"?"Today":"Check"}</button><button type="button" data-bkhv="trend" aria-pressed="${bkHV==="trend"}">14 days</button></span>`}
var _bkHabits0=bkHabits;
bkHabits=function(R){var h=_bkHabits0(R);if(!h)return h;var i=h.indexOf("</h3>");if(i<0)return h;
 var head=h.slice(0,i)+bkHVTog()+"</h3>";
 if(bkHV==="trend"){var t=bkTrend();if(t){var j=t.indexOf("</h3>");return head.replace('<section class="bks"','<section class="bks bkhab bktrend"')+t.slice(j+5)}}
 return(head+h.slice(i+5)).replace('<section class="bks"','<section class="bks bkhab"')};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-bkhv]");if(!b)return;e.preventDefault();bkHV=b.dataset.bkhv;try{localStorage.setItem("mellodii-bkhv",bkHV)}catch(x){}render();var n=document.querySelector('[data-bkhv="'+bkHV+'"]');if(n)n.focus({preventScroll:true})});
/* habit rows: best streak + the last seven days */
function bkW7(h,fk){var d0=pd(fk),c=h.color||"var(--acc)",o="";for(var i=6;i>=0;i--){var k=dk(addD(d0,-i)),s=stat(h,k);o+=`<i class="${s}${i===0?" now":""}" style="${s==="done"?"background:"+c+";border-color:"+c:""}" title="${k}: ${s}"></i>`}return`<span class="bkw7" aria-label="Last 7 days">${o}</span>`}
var _bkHabits1=bkHabits;
bkHabits=function(R){var h=_bkHabits1(R);if(!h||bkHV==="trend"||h.indexOf("bkhr")<0)return h;
 return h.replace(/<div class="bkhr( on)?" style="--hc:([^"]*)">([\s\S]*?)<button type="button" class="bkck" data-bkc="([^"|]+)\|/g,function(m,on,hc,mid,id){var hb=hbid(id);if(!hb)return m;var s=streaks(hb),best=s.best||0;
  var extra=`<span class="bkhx">${bkW7(hb,R.fk)}${best?`<span class="bkbest" title="Best streak">${sv("star",11,2.6)}best ${best}d</span>`:""}</span>`;
  return`<div class="bkhr${on||""}" style="--hc:${hc}">`+mid.replace(/<\/div>$/,extra+"</div>")+`<button type="button" class="bkck" data-bkc="${id}|`})};
/* goals with more to go on */
function bkDue(due){if(!due)return"";var n=D.days(pd(due),pd(TODAY));return n<0?`<span class="bkgd late">${-n}d overdue</span>`:n===0?`<span class="bkgd soon">due today</span>`:n<=7?`<span class="bkgd soon">${n}d left</span>`:`<span class="bkgd">${n}d left</span>`}
bkGoals=function(){if(!plug("goals"))return"";var A=S.goals.filter(function(g){return gst(g)==="active"}).sort(gsortFn);
 var rows=A.slice(0,4).map(function(g){var P=goalProg(g),p=P.p,c=g.color||"var(--acc)",nx=(g.ms||[]).find(function(m){return!m.done}),hn=(g.hids||[]).filter(hbid).length,
   bits=[P.mt?`<span>${sv("target",11,2.4)}${P.md}/${P.mt} milestones</span>`:"",P.tt?`<span>${sv("check",11,2.8)}${P.td}/${P.tt} tasks</span>`:"",hn?`<span>${sv("flame",11,2.4)}${hn} habit${hn===1?"":"s"}${P.hr!=null?" · "+Math.round(P.hr*100)+"%":""}</span>`:""].filter(Boolean).join("");
  return`<button type="button" class="bkgl" data-gg="goals" style="--gc:${c}"><span class="bkgi2">${icon(g.icon||"i:target",18)}</span><span class="bkgm"><span class="bkgt"><b>${esc(g.name)}</b>${bkDue(g.due)}<span class="bkgp">${p==null?"–":Math.round(p*100)+"%"}</span></span>${bkBar(p||0,c)}${nx||bits?`<span class="bkgx">${nx?`<span class="bkgn">Next: ${esc(nx.name)}${nx.due?" · "+esc(bkF(pd(nx.due))):""}</span>`:""}${bits}</span>`:""}</span></button>`}).join("");
 return`<section class="bks bkgoals"><h3>Goals <span class="tag">${A.length}</span>${A.length?`<button type="button" class="btn ghost sm" data-gg="goals" style="margin-left:auto">All goals</button>`:""}</h3>${A.length?rows+(A.length>4?`<p class="mini" style="padding:4px 0 0">+${A.length-4} more</p>`:""):`<p class="mini" style="padding:0">No active goals. <button type="button" class="btn ghost sm" data-gg="goals">Set one</button></p>`}</section>`};
/* the ring */
function bkRing2(p,a,b,c,live){var R=50,C=2*Math.PI*R,pc=Math.round(p*100),full=live&&p>=1,ang=-90+360*Math.min(p,.999),kx=60+R*Math.cos(ang*Math.PI/180),ky=60+R*Math.sin(ang*Math.PI/180),u="bkr2g"+Math.random().toString(36).slice(2,7);
 return`<span class="bkr2${full?" full":""}${p===0?" zero":""}"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--p1)"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--p1) 40%,var(--p2))"/></linearGradient></defs>
<circle cx="60" cy="60" r="${R}" fill="none" stroke="var(--cell)" stroke-width="12"/>
<circle cx="60" cy="62" r="${R}" fill="none" stroke="color-mix(in srgb,var(--ink) 6%,transparent)" stroke-width="12" opacity=".5"/>
${p>0?`<circle class="bkr2a" cx="60" cy="60" r="${R}" fill="none" stroke="url(#${u})" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(C*Math.min(p,1)).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)" style="--c:${C.toFixed(1)}"/>`:""}
${p>0&&p<1?`<circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="7.5" fill="var(--panel)" stroke="var(--p1)" stroke-width="3.5"/>`:""}
<circle cx="60" cy="63" r="38" fill="color-mix(in srgb,var(--ink) 10%,var(--line))"/>
<circle cx="60" cy="60" r="38" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/>
<path d="M33 46a30 30 0 0 1 20-14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>
</svg><span class="bkr2d"><small>${a}</small><b>${b}</b><small>${c}</small></span>${live?`<span class="bkr2p">${full?sv("star",12,2.6)+"Done!":pc+"%"}</span>`:""}</span>`}
var _bkRing0=bkRing;
bkRing=function(R){var h=_bkRing0(R);if(!h)return h;var m=h.match(/<span class="bkrd" aria-hidden="true"><small>([^<]*)<\/small><b>([^<]*)<\/b><small>([^<]*)<\/small><\/span>/);if(!m)return h;
 var pm=h.match(/aria-label="[^"]*?(\d+)% done/),p=pm?(+pm[1])/100:0;
 return h.replace(/<svg viewBox="0 0 160 160"[\s\S]*?<\/svg>/,"").replace(m[0],bkRing2(p,m[1],m[2],m[3],true)).replace('class="bkring"','class="bkring bkring2"')};
if(typeof view!=="undefined"&&view==="dash")try{render()}catch(e){}
