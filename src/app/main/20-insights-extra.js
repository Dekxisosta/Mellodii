/* Insights extras (phase 8.2): charts for the views that were mostly lists or numbers.
   - Tasks: donuts for status and for priority of open tasks
   - Streaks: check-ins per habit, all time (bars in each habit's colour)
   - Correlations: mood on days a habit was done vs missed (paired bars)
   Appended to the existing views, so their own content and logic stay as they were. */
function insDonut(parts,label){const tot=parts.reduce((a,p)=>a+p[1],0),R=38,C=2*Math.PI*R;let off=0;
 const segs=tot?parts.filter(p=>p[1]>0).map(p=>{const len=C*p[1]/tot,s=`<circle r="${R}" cx="50" cy="50" fill="none" stroke="${p[2]}" stroke-width="16" stroke-dasharray="${len.toFixed(2)} ${(C-len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 50 50)"><title>${esc(p[0])}: ${p[1]}</title></circle>`;off+=len;return s}).join(""):`<circle r="${R}" cx="50" cy="50" fill="none" stroke="var(--cell)" stroke-width="16"/>`;
 return`<div class="idn"><svg viewBox="0 0 100 100" width="112" height="112" role="img" aria-label="${esc(label)}: ${parts.map(p=>p[0]+" "+p[1]).join(", ")}">${segs}<text x="50" y="49" text-anchor="middle" class="idn-n">${tot}</text><text x="50" y="63" text-anchor="middle" class="idn-l">${esc(label)}</text></svg><ul class="idn-k">${parts.map(p=>`<li><i style="background:${p[2]}"></i><span>${esc(p[0])}</span><b>${p[1]}</b></li>`).join("")}</ul></div>`}
function insTaskMix(){if(!plug("tasks"))return"";const T=(S.tasks||[]).filter(t=>!t.park);if(!T.length)return"";
 const CC=["#1c8ef6","#ff9600","#58cc02","#ce82ff","#ff4b4b","#00b894"];let cols=[];try{cols=COLS.map(c=>[c[0],c[1]])}catch(e){cols=[["todo","To do"],["doing","In progress"],["done","Done"]]}
 const st=cols.map((c,i)=>[c[1],T.filter(t=>t.col===c[0]).length,c[0]==="done"?"#58cc02":CC[i%CC.length]]).filter(p=>p[1]>0||p[0]);
 const open=T.filter(t=>t.col!=="done"),pr=[["High",open.filter(t=>t.pri==="high").length,"#ff4b4b"],["Medium",open.filter(t=>t.pri==="med").length,"#ff9600"],["Low",open.filter(t=>t.pri==="low").length,"#1c8ef6"],["None",open.filter(t=>!t.pri).length,"#a9b3c7"]];
 return`<div class="card iex"><h2>Task mix</h2><div class="idn-row">${insDonut(st,"tasks")}${insDonut(pr,"open")}</div><p class="mini" style="padding:8px 0 0">Left: every task by status. Right: open tasks by priority.</p></div>`}
function insLifetime(){if(!hOn())return"";const H=AH();if(!H.length)return"";
 const R=H.map(h=>{let n=0;Object.keys(S.logs).forEach(d=>{if(S.logs[d]&&S.logs[d][h.id]&&stat(h,d)==="done")n++});return[h,n]}).sort((a,b)=>b[1]-a[1]),mx=Math.max(1,...R.map(r=>r[1]));
 return`<div class="card iex"><h2>Check-ins by habit, all time</h2><div class="ibars">${R.map(([h,n])=>`<div class="ibr"><span class="ibn">${icon(h.icon,16)}<span>${esc(h.name)}</span></span><span class="ibt"><i style="width:${Math.max(2,n/mx*100).toFixed(1)}%;background:${h.color}"></i></span><b>${n}</b></div>`).join("")}</div></div>`}
function insMoodPairs(){if(!hOn()||!plug("journal"))return"";const M=moodDays(),days=Object.keys(M);if(days.length<5)return`<div class="card iex"><h2>Mood with and without each habit</h2><p class="mini" style="padding:0">Log your mood on at least 5 days to see this chart.</p></div>`;
 const R=AH().map(h=>{let a=0,an=0,b=0,bn=0;days.forEach(k=>{const s=stat(h,k);if(s==="done"){a+=M[k];an++}else if(s==="miss"){b+=M[k];bn++}});return[h,an?a/an:null,bn?b/bn:null]}).filter(r=>r[1]!=null||r[2]!=null);
 if(!R.length)return"";
 const bar=(v,c)=>v==null?`<span class="imp-n">–</span>`:`<span class="imp-t"><i style="width:${(v/5*100).toFixed(1)}%;background:${c}"></i></span><b>${v.toFixed(1)}</b>`;
 return`<div class="card iex"><h2>Mood with and without each habit</h2><div class="imp-k"><span><i style="background:var(--acc)"></i>done that day</span><span><i style="background:#a9b3c7"></i>missed that day</span><em>average mood, 1 to 5</em></div><div class="imp">${R.map(([h,a,b])=>`<div class="imp-r"><span class="ibn">${icon(h.icon,16)}<span>${esc(h.name)}</span></span><div class="imp-b"><div>${bar(a,h.color)}</div><div>${bar(b,"#a9b3c7")}</div></div></div>`).join("")}</div><p class="mini" style="padding:8px 0 0">A pattern, not a cause.</p></div>`}
{const _vi=window.vInsights;window.vInsights=function(){let h=_vi.apply(this,arguments);
 try{if(itab==="tasks")h+=insTaskMix();else if(itab==="streaks")h+=insLifetime();else if(itab==="corr")h+=insMoodPairs()}catch(e){console.warn(e)}
 return h}}
