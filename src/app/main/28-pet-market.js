/* ===== Buddy: compact stats + the Duck Shop (phase 8.3c) =====
   Coins: everything that grows your duck also pays out coins (check-in +2, finished task +2,
   journal entry +4). Spend them in the shop on accessories, backgrounds and skins; owned items can
   be equipped any time. The background is purely your choice now (no longer tied to the clock or
   to your activity). Saved in S.pet: own[], spent, bg, col (skin), acc. */
function SHOP(){return{
 acc:[["","None",0],["bow","Bow",40],["flower","Flower",45],["sprout","Sprout",50],["cap","Cap",60],["party","Party hat",70],["specs","Specs",80],["scarf","Scarf",90],["phones","Headphones",120],["crown","Crown",300]],
 bg:[["meadow","Meadow",0],["pond","Pond",120],["night","Starry night",100],["beach","Beach",150],["snow","Snowfall",150],["sakura","Cherry blossom",200],["city","City lights",200],["space","Outer space",300]],
 skin:[["yellow","Rubber duck",0,"#ffd23f"],["white","Snow white",0,"#f4f1ea"],["theme","Theme colour",0,"var(--p1)"],["mallard","Mallard",80,"#3f9b5a"],["rose","Rose",100,"#ff8fb1"],["sky","Sky blue",100,"#7cc4ff"],["midnight","Midnight",150,"#3b3f8f"],["ghost","Ghost",150,"#e8f0ff"],["golden","Golden",250,"#ffcc33"]]}}
var PET_TAB="acc";
function petCoins(I){var p=I.p;return Math.max(0,I.xp*2-(p.spent||0))}
function petOwn(p,k,id){var it=(SHOP()[k]||[]).find(function(x){return x[0]===id});if(!it)return false;if(!it[2])return true;return(p.own||[]).indexOf(k+":"+id)>=0}
/* skins map to body colours; a few have extra effects in CSS (ghost, golden) */
petCol=function(p){if(p.col&&/^p[1-5]$/.test(p.col))return"var(--"+p.col+")";var s=SHOP().skin.find(function(x){return x[0]===p.col});return s?s[3]:"#ffd23f"};
PET_ACC=function(){return SHOP().acc.map(function(a){return[a[0],a[1],"egg"]})};
/* new accessory sprites */
var _pixAcc0=pixAcc;pixAcc=function(a,s){var hx=s.top[1],hy=s.top[0],ex=s.eye[1],ey=s.eye[0];
 if(a==="sprout")a="leaf";
 if(a==="party")return pixRects(["..y..",".ryr.",".yry.","ryryr"],hx-2,hy-4,"pacc");
 if(a==="flower")return pixRects([".p.",
  "pyp",".p."],hx+2,hy-1,"pacc");
 if(a==="phones")return pixRects(["..cccccc..",".c......c.","CC......CC","CC......CC"],hx-5,hy-1,"pacc");
 return _pixAcc0(a,s)};
function petScene(bg,night){var d="";
 if(bg==="meadow")d='<i class="psun"></i><i class="pcl c1"></i><i class="pcl c2"></i>';
 else if(bg==="night")d='<i class="pmoon"></i><i class="pstar s1"></i><i class="pstar s2"></i><i class="pstar s3"></i><i class="pstar s4"></i><i class="pstar s5"></i>';
 else if(bg==="beach")d='<i class="psun"></i><i class="psea"></i><i class="pball"></i><i class="pcl c1"></i>';
 else if(bg==="snow")d='<i class="ptree t1"></i><i class="ptree t2"></i>'+Array.from({length:14},function(_,i){return`<i class="pflk" style="--x:${(i*37)%100}%;--d:${(i*0.37)%3}s;--t:${3+(i%4)}s"></i>`}).join("");
 else if(bg==="sakura")d='<i class="psun"></i>'+Array.from({length:12},function(_,i){return`<i class="ppet2" style="--x:${(i*29)%100}%;--d:${(i*0.41)%4}s;--t:${4+(i%3)}s"></i>`}).join("");
 else if(bg==="city")d='<i class="pmoon"></i><i class="psky2"></i><i class="pstar s1"></i><i class="pstar s3"></i>';
 else if(bg==="space")d='<i class="pplan"></i><i class="pstar s1"></i><i class="pstar s2"></i><i class="pstar s3"></i><i class="pstar s4"></i><i class="pstar s5"></i><i class="pcrat c1"></i><i class="pcrat c2"></i>';
 else if(bg==="pond")d='<i class="psun"></i><i class="pcl c2"></i><i class="ppad p1"></i><i class="ppad p2"></i><i class="ppad p3"></i>';
 return`<div class="psky"></div><div class="pdc">${d}</div><div class="pgr"></div>`}
var PIC={food:'<svg viewBox="0 0 24 24" width="14" height="14"><path d="M7 4c-2 3-2 7 0 9v7h3v-7c2-2 2-6 0-9zM15 4v16h3V13c2-1 2-8-3-9z" fill="currentColor"/></svg>',heart:'<svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="currentColor"/></svg>',zap:'<svg viewBox="0 0 24 24" width="14" height="14"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="currentColor"/></svg>',coin:'<i class="pcoin" aria-hidden="true"></i>'};
function petMini(I,mod){var J=Object.assign({},I,{p:Object.assign({},I.p,mod),face:"happy",si:Math.max(2,I.si),stage:PET_ST()[Math.max(2,I.si)],into:1});return petSVG(J)}
function vPet(){var I=petInfo(),p=I.p,n=esc(p.name),ST=PET_ST(),fx=petFx;petFx="";if(!p.bg)p.bg="meadow";if(!p.own)p.own=[];
 var say=petSay||petLine(I);petSay="";var coins=petCoins(I),egg=I.stage[0]==="egg";
 var scene=`<div class="pscr bg-${p.bg} skin-${esc(p.col||"yellow")}">${petScene(p.bg)}
  <div class="pstat"><span title="Fullness">${PIC.food}${I.full}</span><span title="Happiness">${PIC.heart}${I.happy}</span><span title="Energy">${PIC.zap}${I.energy}</span></div>
  <button type="button" class="ppet${fx?" fx-"+fx:""}" data-pet="pet" aria-label="Pet ${n}">${petSVG(I)}${I.face==="sleep"?'<span class="pzz">z<i>z</i><b>z</b></span>':""}<span class="pfxl" aria-hidden="true"></span></button>
  <div class="psay" aria-live="polite">${esc(say)}</div></div>`;
 var dev=`<div class="pdev"><div class="pdtop">${petRen?`<input id="petnm2" class="pnmi" maxlength="20" value="${n}" aria-label="Duck name">`:`<span class="pnm">${n}<button type="button" class="pren" data-petren="1" aria-label="Rename ${n}"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button></span>`}<span class="plv">${PIC.coin}${coins}</span></div>${scene}
  <div class="pbtns"><button type="button" class="pbt b1" data-pet="feed"${egg?" disabled":""}><span class="pbi">${PIC.food}</span><span>Feed</span>${I.treats?`<b class="pbadge">${I.treats}</b>`:""}</button><button type="button" class="pbt b2" data-pet="play"${egg||I.face==="sleep"?" disabled":""}><span class="pbi"><svg viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="8" fill="currentColor"/><path d="M5 9q7 3 14 0M5 15q7-3 14 0" stroke="#fff" stroke-width="1.8" fill="none"/></svg></span><span>Play</span></button><button type="button" class="pbt b3" data-pet="pet"><span class="pbi">${PIC.heart}</span><span>${egg?"Warm":"Pet"}</span></button></div></div>`;
 /* compact stats: stage line + three meters in one card */
 var mt=function(l,v,ic,col,why){return`<div class="pm2" title="${esc(why)}"><span class="pmi" style="--mc:${col}">${ic}</span><span class="pm2l"><b>${l}</b><small>${esc(why)}</small></span><span class="pm2v">${v}</span><span class="pmb" style="--mc:${col}"><i style="width:${Math.max(4,v)}%"></i></span></div>`};
 var stats=`<div class="card pcard pstats"><div class="pst1"><div class="ptl2">${ST.map(function(s,i){return`<span class="${i<I.si?"done":i===I.si?"now":""}" title="${s[1]}"><i></i></span>`}).join("")}</div><b class="pstg">${esc(I.stage[1])}${egg?"":" · Lv "+I.lvl}</b><span class="pxp">${I.next?(I.next[2]-I.xp)+" to "+I.next[1]:"Fully grown"}</span></div>${I.next?`<div class="pmb big"><i style="width:${Math.max(3,Math.round(I.into*100))}%"></i></div>`:""}
  <div class="pm3">${mt("Fullness",I.full,PIC.food,"var(--p3)",I.fed?"Ate "+I.fed+" today":I.treats?I.treats+" treat"+(I.treats===1?"":"s")+" ready":"No treats yet")}${mt("Happiness",I.happy,PIC.heart,"var(--p2)",I.rate==null?"No habits yet":"Week "+Math.round(I.rate*100)+"%"+(I.pl?" · played "+I.pl+"×":""))}${mt("Energy",I.energy,PIC.zap,"var(--p4)",I.mx?"Streak "+I.mx+"d":"No streak")}</div></div>`;
 var todo=[];try{AH().forEach(function(h){if(stat(h,TODAY)==="pend")todo.push(`<button type="button" class="ptd" data-pethab="${h.id}"><span class="ptdi" style="background:${h.color||"var(--acc)"}">${icon(h.icon,14)}</span><span>${esc(h.name)}</span><b>+1</b></button>`)})}catch(e){}
 var tk=plug("tasks")?(S.tasks||[]).filter(function(t){return t.col!=="done"&&!t.park&&t.due&&t.due<=TODAY}).slice(0,3):[];
 var items=todo.slice(0,6).concat(tk.map(function(t){return`<button type="button" class="ptd" data-gg="tasks"><span class="ptdi" style="background:var(--p5)">${sv("check",12,3)}</span><span>${esc(t.title)}</span><b>+1</b></button>`}));
 if(plug("journal")&&!petJour(TODAY))items.push(`<button type="button" class="ptd" data-q="journal"><span class="ptdi" style="background:var(--p2)">${sv("journal",12,2.4)}</span><span>Today’s journal</span><b>+1</b></button>`);
 var earn=`<div class="card pcard pearn"><div class="pch"><h2>Earn treats & coins</h2><span class="tag">${I.earned} today</span></div>${items.length?`<div class="ptds">${items.join("")}</div>`:`<p class="mini" style="padding:0">All caught up. ${n} is stuffed.</p>`}<p class="pcn">${PIC.coin}Each check-in or finished task pays <b>2 coins</b>, a journal entry <b>4</b>.</p></div>`;
 /* the shop */
 var S2=SHOP(),T=PET_TAB,eq=function(k,id){return k==="acc"?(p.acc||"")===id:k==="bg"?p.bg===id:(p.col||"yellow")===id};
 var tile=function(k,it){var id=it[0],own=petOwn(p,k,id),on=eq(k,id),pr=it[2],can=coins>=pr;
  var pv=k==="acc"?`<span class="mkp">${petMini(I,{acc:id})}</span>`:k==="skin"?`<span class="mkp skin-${id}">${petMini(I,{col:id,acc:""})}</span>`:`<span class="mkp mkbg"><span class="pscr mini bg-${id}">${petScene(id)}</span></span>`;
  var btn=on?`<span class="mkb on">${sv("check",12,3)}On</span>`:own?`<button type="button" class="mkb eq" data-mkeq="${k}:${id}">Use</button>`:`<button type="button" class="mkb buy" data-mkbuy="${k}:${id}"${can?"":" disabled"}>${PIC.coin}${pr}</button>`;
  return`<div class="mki${on?" on":""}${own?" own":""}">${pv}<b>${esc(it[1])}</b>${btn}</div>`};
 var shop=`<div class="card pcard pshop"><div class="pch"><h2>Buddy shop</h2><span class="pbal">${PIC.coin}<b>${coins}</b></span></div>
  <div class="mktb" role="tablist">${[["acc","Accessories"],["bg","Backgrounds"],["skin","Skins"]].map(function(t){return`<button type="button" role="tab" data-mktab="${t[0]}" aria-selected="${T===t[0]}">${t[1]}</button>`}).join("")}</div>
  <div class="mkg">${S2[T].map(function(it){return tile(T,it)}).join("")}</div></div>`;
 return`<div class="row between wrap hd"><div><h1>Buddy</h1><p class="sub">${n} grows with everything you do. Spend coins in the buddy shop.</p></div></div><div class="pgrid"><div class="pleft">${dev}</div><div class="pright">${stats}${earn}${shop}</div></div>`}
document.addEventListener("click",function(e){if(view!=="pet")return;var t=e.target.closest&&e.target.closest("[data-mktab],[data-mkbuy],[data-mkeq],[data-petren]");if(!t)return;var p=petS(),I=petInfo();
 if(t.dataset.mktab){PET_TAB=t.dataset.mktab;render();var b=document.querySelector('[data-mktab="'+PET_TAB+'"]');if(b)b.focus({preventScroll:true});return}
 if(t.dataset.petren){petRen=true;render();var f=document.getElementById("petnm2");if(f){f.focus();f.select()}return}
 var q=(t.dataset.mkbuy||t.dataset.mkeq).split(":"),k=q[0],id=q.slice(1).join(":"),it=(SHOP()[k]||[]).find(function(x){return x[0]===id});if(!it)return;
 if(t.dataset.mkbuy){if(petCoins(I)<it[2])return;p.own=p.own||[];if(p.own.indexOf(k+":"+id)<0)p.own.push(k+":"+id);p.spent=(p.spent||0)+it[2];petSay="New "+it[1].toLowerCase()+"! "+p.name+" loves it.";}
 else petSay=p.name+" is wearing it proudly.";
 petSet(p,k,id);
 save();petFx="love";render();petBurst(t.dataset.mkbuy?"play":"love")});
var petRen=false;
function petRenDone(e){var f=e.target;if(!f||f.id!=="petnm2")return;var v=f.value.trim().slice(0,20);if(v)petS().name=v;petRen=false;save();render()}
document.addEventListener("change",petRenDone);document.addEventListener("focusout",function(e){if(e.target&&e.target.id==="petnm2"&&petRen)petRenDone(e)});
document.addEventListener("keydown",function(e){if(e.target&&e.target.id==="petnm2"&&(e.key==="Enter"||e.key==="Escape")){e.preventDefault();if(e.key==="Escape"){petRen=false;render()}else e.target.blur()}});
/* the sky no longer follows the clock: sleeping still happens at night, but the scene is the one you picked */
