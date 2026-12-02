/* ===== Onboarding v2 (phase 8.2d) =====
   A short, friendly first run in the app's Duolingo-style look: the app icon "talks" in a speech
   bubble, one question per screen, a chunky progress bar and one big Continue button.
   Steps: hello · name · what to grow · starter habits · look · how much to show · done.
   Everything it sets can be changed later in Settings. Replaces the old 8-step wizard (obOpen). */
function obCats(){return[
 ["Health","#2bb39a","heart",[["Drink water","drop"],["Walk 20 minutes","mountain"],["Stretch for 5 minutes","dumbbell"],["In bed by 11","moon"]]],
 ["Learning","#4f5bd5","book",[["Read 10 pages","book"],["Practice a language","pen"],["Review notes","note"],["Learn one new thing","star"]]],
 ["Creative","#a55ee0","brush",[["Sketch something","brush"],["Play music","music"],["Write 100 words","pen"],["Take a photo","sun"]]],
 ["Productivity","#e8962e","target",[["Plan tomorrow","clock"],["One hour of deep work","flame"],["Clear the inbox","check"],["Tidy the desk","leaf"]]],
 ["Personal","#e0527a","sun",[["Write one gratitude","heart"],["Message a friend","coffee"],["10 minutes outside","leaf"],["No phone after 10pm","moon"]]]]}
var OB=null;
function obNew(){if(OB)return;
 var st={i:0,nm:(S.profile&&S.profile.name)||"",cats:[],picked:{},own:[],style:"some",ws:S.wk?S.wk.ws:1,nudge:false,prevF:document.activeElement,custom:""};
 var w=document.createElement("div");w.className="ob2";w.setAttribute("role","dialog");w.setAttribute("aria-modal","true");w.setAttribute("aria-label","Set up mellodii");
 document.body.appendChild(w);OB={w:w,st:st};
 try{if(!localStorage.getItem("streaks-ui"))setDetail("std",1)}catch(e){}
 w.addEventListener("click",function(e){var b=e.target.closest("[data-o]");if(b&&!b.disabled)obAct(b.dataset.o,b.dataset.v,b)});
 w.addEventListener("input",function(e){if(e.target.id==="ob2nm"){st.nm=e.target.value}else if(e.target.id==="ob2own"){st.custom=e.target.value;var a=w.querySelector('[data-o="own"]');if(a)a.disabled=!st.custom.trim()}});
 w.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.tagName==="INPUT"){e.preventDefault();if(e.target.id==="ob2own")obAct("own");else obAct("next")}});
 document.addEventListener("keydown",obKey,true);obPaint()}
function obKey(e){if(!OB)return;if(e.key==="Escape"){e.preventDefault();obFinish(true)}}
var OB_N=7;
function obIcon(){var s=document.querySelector("aside .logo svg");return s?s.outerHTML.replace(/ class="[^"]*"/,' class="ob2ic"'):""}
function obSay(t){return'<div class="ob2say"><div class="ob2mas" aria-hidden="true">'+obIcon()+'</div><div class="ob2bub"><span>'+t+'</span></div></div>'}
function obHab(){var st=OB.st,C=obCats(),L=[];C.forEach(function(c){if(st.cats.indexOf(c[0])>=0)c[3].forEach(function(h){L.push({n:h[0],ic:h[1],cat:c[0],col:c[1]})})});return L}
function obBody(){var st=OB.st,i=st.i,C=obCats();
 if(i===0)return'<div class="ob2hero"><div class="ob2big" aria-hidden="true">'+obIcon()+'<i class="ob2spark s1"></i><i class="ob2spark s2"></i><i class="ob2spark s3"></i></div><h1>Hi, I’m mellodii!</h1><p>Your little planner for habits, tasks and notes. Let’s set things up together. It takes under a minute.</p></div>';
 if(i===1)return obSay("First things first. What should I call you?")+'<input id="ob2nm" class="ob2in" maxlength="30" autocomplete="nickname" placeholder="Your name or nickname" value="'+esc(st.nm)+'"><p class="ob2hint">It shows on your profile and in your greeting. You can leave it empty.</p>';
 if(i===2)return obSay("What would you like to grow? Pick as many as you like.")+'<div class="ob2cats">'+C.map(function(c){var on=st.cats.indexOf(c[0])>=0;return'<button type="button" class="ob2cat'+(on?" on":"")+'" data-o="cat" data-v="'+c[0]+'" aria-pressed="'+on+'" style="--oc:'+c[1]+'"><span class="ob2ct">'+sv(c[2],26,2.4)+'</span><b>'+c[0]+'</b><i class="ob2tick">'+sv("check",14,3.4)+'</i></button>'}).join("")+'</div>';
 if(i===3){var L=obHab(),own=st.own.map(function(n,k){return{n:n,ic:"star",cat:st.cats[0]||"Personal",col:"var(--acc)",own:k}});
  return obSay(L.length?"Here are some small ones to start with. Pick a few, or add your own.":"Add a habit you’d like to keep, or skip this for now.")+'<div class="ob2habs">'+L.concat(own).map(function(h){var k=h.own!=null?"own:"+h.own:h.n,on=h.own!=null||!!st.picked[h.n];
   return'<button type="button" class="ob2hab'+(on?" on":"")+'" data-o="'+(h.own!=null?"unown":"hab")+'" data-v="'+esc(h.own!=null?String(h.own):h.n)+'" aria-pressed="'+on+'" style="--oc:'+h.col+'"><span class="ob2hi">'+sv(h.ic,20,2.4)+'</span><span class="ob2hn"><b>'+esc(h.n)+'</b><small>'+esc(h.cat)+'</small></span><i class="ob2tick">'+sv(on?"check":"plus",14,3.4)+'</i></button>'}).join("")+'</div><div class="ob2own"><input id="ob2own" class="ob2in sm" maxlength="60" placeholder="Something else? Type it here" value="'+esc(st.custom)+'"><button type="button" class="btn" data-o="own"'+(st.custom.trim()?"":" disabled")+'>'+sv("plus",16,2.6)+'Add</button></div>'}
 if(i===4){var cur=document.documentElement.dataset.theme||"light",T=THEMES.filter(function(t){return!t.pk&&!t.u&&t.id!=="contrast"}),tile=function(t){var on=cur===t.id&&!UI.custom,p=thPal(t.id),v=t.v||{},bg=(t.sw||[])[0]||v.bg,pn=(t.sw||[])[1]||v.panel;
   return'<button type="button" class="ob2th'+(on?" on":"")+'" data-o="theme" data-v="'+t.id+'" aria-pressed="'+on+'"><span class="ob2tp" style="--b:'+bg+';--p:'+pn+'"><i class="ob2tc"><u style="background:'+p[0]+'"></u><u style="background:'+p[1]+'"></u><u style="background:'+p[2]+'"></u></i><span class="ob2pal">'+p.map(function(c){return'<i style="background:'+c+'"></i>'}).join("")+'</span></span><b>'+esc(t.name)+'</b></button>'};
  return obSay("Pick a look you’ll enjoy opening every day.")+'<div class="ob2grp">Light</div><div class="ob2ths">'+T.filter(function(t){return!(t.id==="dark"||t.dk)}).map(tile).join("")+'</div><div class="ob2grp">Dark</div><div class="ob2ths">'+T.filter(function(t){return t.id==="dark"||t.dk}).map(tile).join("")+'</div>'}
 if(i===5){var O=[["new","Keep it simple","Today’s habits and tasks. Charts and extra features stay tucked away.","leaf"],["some","Balanced","The main features with the key stats. A good place to start.","target"],["exp","Show me everything","Every feature, full analytics and tighter spacing.","bolt"]];
  return obSay("How much should I show you? You can change this any time.")+'<div class="ob2sty">'+O.map(function(o){var on=st.style===o[0];return'<button type="button" class="ob2st'+(on?" on":"")+'" data-o="style" data-v="'+o[0]+'" aria-pressed="'+on+'"><span class="ob2si">'+sv(o[3],22,2.4)+'</span><span><b>'+o[1]+'</b><small>'+o[2]+'</small></span></button>'}).join("")+'</div>'+
  '<div class="ob2prefs"><div class="ob2pr"><span>Week starts on</span><span class="ob2seg">'+[[1,"Mon"],[0,"Sun"]].map(function(x){return'<button type="button" data-o="ws" data-v="'+x[0]+'" aria-pressed="'+(st.ws===x[0])+'">'+x[1]+'</button>'}).join("")+'</span></div><button type="button" class="ob2pr ob2sw" data-o="nudge" role="switch" aria-checked="'+st.nudge+'"><span>Gentle reminders<small>A nudge if habits are still open in the evening</small></span><i></i></button></div>'}
 var n=(st.nm||"").trim(),hc=Object.keys(st.picked).length+st.own.length,sty={new:"Simple",some:"Balanced",exp:"Everything"}[st.style],th=(THEMES.find(function(t){return t.id===(document.documentElement.dataset.theme||"light")})||{}).name||"Light";
 return'<div class="ob2hero done"><div class="ob2conf" aria-hidden="true">'+Array.from({length:28},function(_,k){return'<i style="--x:'+(Math.round(Math.cos(k*2.4)*160))+'px;--y:'+(Math.round(Math.sin(k*2.4)*120-60))+'px;--r:'+(k*47%360)+'deg;--d:'+(k%7)*.04+'s;background:var(--p'+(k%5+1)+')"></i>'}).join("")+'</div><div class="ob2big" aria-hidden="true">'+obIcon()+'</div><h1>You’re all set'+(n?", "+esc(n):"")+'!</h1><p>Your planner is ready. Check off a habit today to start your first streak.</p><div class="ob2sum"><span>'+sv("check",14,3)+(hc?hc+" habit"+(hc===1?"":"s")+" added":"No habits yet")+'</span><span>'+sv("contrast",14,2.4)+esc(th)+'</span><span>'+sv("sliders",14,2.4)+sty+'</span></div></div>'}
function obValid(){var st=OB.st;return st.i!==2||st.cats.length>0}
function obPaint(){var st=OB.st,w=OB.w,i=st.i,last=i===OB_N-1,pr=Math.round(i/(OB_N-1)*100);
 w.innerHTML='<div class="ob2top">'+(i>0&&!last?'<button type="button" class="ob2back" data-o="back" aria-label="Back">'+'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>'+'</button>':'<span class="ob2back sp"></span>')+'<div class="ob2bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pr+'" aria-label="Setup progress"><i style="width:'+Math.max(4,pr)+'%"></i></div>'+(last?'<span class="ob2skip sp"></span>':'<button type="button" class="ob2skip" data-o="skip">Skip</button>')+'</div>'+
  '<div class="ob2main"><div class="ob2step s'+i+'">'+obBody()+'</div></div>'+
  '<div class="ob2foot"><div class="ob2fin">'+(i===3&&!Object.keys(st.picked).length&&!st.own.length?'<button type="button" class="ob2later" data-o="next">I’ll add habits later</button>':'')+'<button type="button" class="ob2go" data-o="next"'+(obValid()?"":" disabled")+'>'+(i===0?"Get started":last?"Start my first day":"Continue")+'</button></div></div>';
 var f=w.querySelector(".ob2in")||w.querySelector(".ob2go");if(f&&(i!==3))f.focus({preventScroll:true})}
function obAct(k,v,b){var st=OB.st;
 if(k==="next"){if(!obValid())return;if(st.i===2){var L=obHab();if(!Object.keys(st.picked).length){var seen={};L.forEach(function(h){if(!seen[h.cat]){seen[h.cat]=1;st.picked[h.n]=h}})}Object.keys(st.picked).forEach(function(n){if(!L.some(function(h){return h.n===n}))delete st.picked[n]})}
  if(st.i===OB_N-1)return obFinish(false);st.i++;return obPaint()}
 if(k==="back"){st.i=Math.max(0,st.i-1);return obPaint()}
 if(k==="skip")return obFinish(true);
 if(k==="cat"){var x=st.cats.indexOf(v);x>=0?st.cats.splice(x,1):st.cats.push(v)}
 else if(k==="hab"){if(st.picked[v])delete st.picked[v];else{var h=obHab().find(function(q){return q.n===v});if(h)st.picked[v]=h}}
 else if(k==="unown"){st.own.splice(+v,1)}
 else if(k==="own"){var t=(st.custom||"").trim();if(!t)return;st.own.push(t.slice(0,60));st.custom=""}
 else if(k==="theme"){setTheme(v,true);UI.custom=false;saveUI();applyUI()}
 else if(k==="style"){st.style=v}
 else if(k==="ws"){st.ws=+v}
 else if(k==="nudge"){st.nudge=!st.nudge}
 var sc=OB.w.querySelector(".ob2main"),y=sc?sc.scrollTop:0;obPaint();sc=OB.w.querySelector(".ob2main");if(sc)sc.scrollTop=y;
 var s=OB.w.querySelector('[data-o="'+k+'"]'+(v!=null&&k!=="own"?'[data-v="'+String(v).replace(/"/g,'\\"')+'"]':""));if(k==="own"){s=OB.w.querySelector("#ob2own")}if(s)s.focus({preventScroll:true})}
function obFinish(skip){if(!OB)return;var st=OB.st;
 if(!skip){S.profile=S.profile||{name:"",pic:""};S.profile.name=(st.nm||"").trim().slice(0,30);
  var add=function(n,ic,cat,col){S.habits.push({id:uid(),name:n,icon:"i:"+ic,color:col&&col.charAt(0)==="#"?col:undefined,cat:cat,type:"check",diff:"easy",target:1,sched:{t:"daily",days:[1,2,3,4,5],n:2,start:TODAY},since:TODAY,created:TODAY,mod:TODAY})};
  Object.keys(st.picked).forEach(function(n){var h=st.picked[n];add(h.n,h.ic,h.cat,h.col)});
  st.own.forEach(function(n){add(n,"star",st.cats[0]||"Personal","#4f5bd5")});
  var P={new:{d:"min",f:"min",den:"comfortable"},some:{d:"std",f:"most",den:"comfortable"},exp:{d:"full",f:"all",den:"compact"}}[st.style],FP=window.obFP;
  if(P){setDetail(P.d,1);if(FP&&FP[P.f])UI.off=PLUG.map(function(q){return q[0]}).filter(function(x){return FP[P.f].indexOf(x)<0});UI.den=P.den}
  if(S.wk)S.wk.ws=st.ws;if(S.nudge)S.nudge.on=st.nudge;
  try{migrate()}catch(e){}save();saveUI();try{applyPlugins()}catch(e){}}
 try{localStorage.setItem("streaks-welcomed","1")}catch(e){}
 document.removeEventListener("keydown",obKey,true);OB.w.remove();var pf=st.prevF;OB=null;document.documentElement.classList.remove("ob-pre");
 view="dash";dtab="today";applyUI();render();var m=$("#main");if(m)m.scrollTop=0;if(pf&&pf.focus)try{pf.focus()}catch(e){}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#urerun");if(!b)return;var d=document.getElementById("udlg");if(d&&d.open)d.close();setTimeout(obNew,50)});
