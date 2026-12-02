/* ===== Buddy v3 (phase 8.3d): kinds, shells, in-place reactions, Growth/Customize modal =====
   - Kinds: Duck (free), Penguin, Frog, Cat and Bunny, bought in the shop, all pixel sprites.
     The "Natural" skin gives each kind its own colour; other skins recolour any kind.
   - Shells: the device itself is a handheld console (screen, d-pad, three buttons, speaker and
     START/SELECT); shells change its look and are sold in the shop.
   - Shop previews show YOUR buddy as it is now (kind, skin, accessory, background, shell) with only the
     item you're looking at swapped in.
   - Feed / Play / Pet reactions happen in place: no jumping or turning around.
   - Growth (stage, level, meters) and Customize (name, owned items) live in one modal. */
function KINDS(){var D=DUCK();return{
 duck:{n:"Duck",nat:"#ffd23f",w:20,rows:D.adult.rows,eye:D.adult.eye,top:D.adult.top,neck:D.adult.neck,baby:D.baby},
 penguin:{n:"Penguin",nat:"#34405e",w:16,rows:[".....oooooo.....","....obbbbbbo....","...obbbbbbbbo...","...obbbllllbo...","...obbllllllbo..","...obbllllllkkko","...obbllllllo...","..obbbllllllbo..",".obdbllllllllbo.",".odbbllllllllbo.","obdbbllllllllbo.","odbbbllllllllbo.",".obbbllllllllbo.",".obbbbllllllbbo.","..obbbbllllbbo..","...obbbbbbbbo...","....oooooooo....","....kkk..kkk...."],eye:[4,10],top:[0,8],neck:7},
 frog:{n:"Frog",nat:"#5fbf55",w:16,rows:["..oooo....oooo..",".obbbbo..obbbbo.",".obbbbboobbbbbo.","obbbbbbbbbbbbbbo","obbbbbbbbbbbbbbo","obpbbbbbbbbbbpbo","obbooooooooobbbo","obbbllllllllbbbo",".obllllllllllbo.",".obbllllllllbbo.",".obbbbbbbbbbbbo.","obbdo......odbbo","oooo........oooo"],eye:[2,3],eye2:[2,12],top:[0,8],neck:9},
 cat:{n:"Cat",nat:"#f2a65a",w:16,rows:[".oo..........oo.","obpo........opbo","obbbooooooooobbo","obbbbbbbbbbbbbbo","obbbbbbbbbbbbbbo","obbbbbbbbbbbbbbo","obpbbbbnnbbbbpbo",".obbbbbbbbbbbbo.","..oobbbbbbbboo..","...obbllllbbo...","..obbllllllbbo..","..obbllllllbbobo","..obbbbbbbbbbobo","..obbbbbbbbbboo.","..oooooooooooo.."],eye:[5,4],eye2:[5,11],top:[2,8],neck:8},
 bunny:{n:"Bunny",nat:"#f4f1ea",w:16,rows:["....oo....oo....","...obbo..obbo...","...obpo..opbo...","...obpo..opbo...","...obbo..obbo...","..obbboooobbbo..",".obbbbbbbbbbbbo.","obbbbbbbbbbbbbbo","obbbbbbbbbbbbbbo","obpbbbbnnbbbbpbo",".obbbbbwwbbbbbo.","..oobbbbbbbboo..","..obbllllllbbo..",".obbllllllllbbo.",".obbllllllllbbo.","..obbbbbbbbbbo..","..oooooooooooo.."],eye:[8,4],eye2:[8,11],top:[5,8],neck:11}}}
SHOP=function(){return{
 kind:[["duck","Duck",0],["penguin","Penguin",150],["frog","Frog",150],["cat","Cat",200],["bunny","Bunny",200]],
 skin:[["yellow","Natural",0,""],["white","Snow white",0,"#f4f1ea"],["theme","Theme colour",0,"var(--p1)"],["mallard","Mallard",80,"#3f9b5a"],["rose","Rose",100,"#ff8fb1"],["sky","Sky blue",100,"#7cc4ff"],["midnight","Midnight",150,"#3b3f8f"],["ghost","Ghost",150,"#e8f0ff"],["golden","Golden",250,"#ffcc33"]],
 acc:[["","None",0],["bow","Bow",40],["flower","Flower",45],["sprout","Sprout",50],["cap","Cap",60],["party","Party hat",70],["specs","Specs",80],["scarf","Scarf",90],["phones","Headphones",120],["crown","Crown",300]],
 bg:[["meadow","Meadow",0],["pond","Pond",120],["night","Starry night",100],["beach","Beach",150],["snow","Snowfall",150],["sakura","Cherry blossom",200],["city","City lights",200],["space","Outer space",300]],
 shell:[["classic","Classic",0],["handheld","Handheld",120],["egg","Egg toy",150],["pastel","Pastel",150],["clear","Clear",200],["wood","Wood",220],["neon","Neon",250]]}};
var SHOP_TABS=[["kind","Kinds"],["skin","Skins"],["acc","Accessories"],["bg","Backgrounds"],["shell","Shells"]];
petCol=function(p){if(p.col&&/^p[1-5]$/.test(p.col))return"var(--"+p.col+")";var k=KINDS()[p.kind||"duck"]||KINDS().duck;if(!p.col||p.col==="yellow")return k.nat;var s=SHOP().skin.find(function(x){return x[0]===p.col});return s&&s[3]?s[3]:k.nat};
function pixFace2(f,s){var E=[s.eye].concat(s.eye2?[s.eye2]:[]),o="";
 E.forEach(function(q){var y=q[0],x=q[1];
  if(f==="joy")o+=pixRects([".e.","e.e"],x-1,y-1,"");
  else if(f==="sleep")o+=pixRects(["ee"],x-(s.eye2?0:1),y,"");
  else o+=pixRects(["e","e"],x,y-1,"peo")+pixRects(["ee"],x,y,"pec")});
 if(f==="sad"||f==="miss")o+=pixRects(["t","t"],E[0][1],E[0][0]+2,"ptear");
 return`<g class="pface">${o}</g>`}
petSVG=function(I,opt){opt=opt||{};var p=I.p,kd=KINDS(),k=kd[p.kind]||kd.duck,c=petCol(p),f=I.face,eg=I.stage[0]==="egg",
  s=(p.kind||"duck")==="duck"&&I.si<=1?Object.assign({w:k.baby.w},k.baby):k,rows=eg?pixEgg(I):s.rows,W=eg?12:s.w,H=rows.length,
  sz=opt.sz||(eg?120:[0,140,140,160,184][I.si]*((p.kind||"duck")!=="duck"?(I.si<=1?.78:.9):1)),pad=4,vbW=W+pad*2,vbH=H+pad+1;
 var shade=`color-mix(in srgb,${c} 80%,#5a3a10)`,light=`color-mix(in srgb,${c} 45%,#fff)`;
 if(p.kind==="penguin"&&(!p.col||p.col==="yellow"))light="#f7f4ee";
 var css=`.px-o{fill:#2a1f33}.px-b{fill:${c}}.px-l{fill:${light}}.px-d{fill:${shade}}.px-w{fill:#fff}.px-e{fill:#1d1626}.px-k{fill:#ff9f1c}.px-K{fill:#e07b00}.px-p{fill:#ff8fab}.px-n{fill:#ff6f96}.px-t{fill:#7cc7ff}.px-y{fill:#ffc83d}.px-r{fill:#ff4d6d}.px-c{fill:#3b82f6}.px-C{fill:#1d4ed8}.px-g{fill:#58cc02}`;
 if(eg)css=css.replace(`.px-l{fill:${light}}`,".px-l{fill:#fff6e6}").replace(`.px-b{fill:${c}}`,`.px-b{fill:${light}}`);
 var body;if(!eg){var wing=rows.map(function(r){return r.replace(/[^d]/g,".")});body=pixRects(rows.map(function(r){return r.replace(/d/g,"b")}),pad,pad)+pixRects(wing,pad,pad,"pwgp")}else body=pixRects(rows,pad,pad);
 var off=function(q){return q?[q[0]+pad,q[1]+pad]:null},face=eg?"":pixFace2(f,{eye:off(s.eye),eye2:off(s.eye2)}),
  acc=eg||!p.acc?"":pixAcc(p.acc,{top:off(s.top),eye:off(s.eye),neck:s.neck+pad});
 var uid="pxs"+Math.random().toString(36).slice(2,7);
 return`<svg class="pet pix ${eg?"egg":"duck"} k-${p.kind||"duck"} f-${f}" viewBox="0 0 ${vbW} ${vbH}" width="${Math.round(sz)}" height="${Math.round(sz*vbH/vbW)}" shape-rendering="crispEdges" aria-hidden="true" data-px="${uid}"><style>[data-px=${uid}] ${css.replace(/}\./g,"} [data-px="+uid+"] .")}</style><rect x="${pad+2}" y="${vbH-2}" width="${W-4}" height="1" fill="rgba(0,0,0,.18)"/><g class="pbod">${body}${face}${acc}</g></svg>`};
petOwn=function(p,k,id){var it=(SHOP()[k]||[]).find(function(x){return x[0]===id});if(!it)return false;if(!it[2])return true;return(p.own||[]).indexOf(k+":"+id)>=0};
function petCur(p,k){return k==="acc"?(p.acc||""):k==="bg"?(p.bg||"meadow"):k==="skin"?(p.col||"yellow"):k==="kind"?(p.kind||"duck"):(p.shell||"classic")}
function petSet(p,k,id){if(k==="acc")p.acc=id;else if(k==="bg")p.bg=id;else if(k==="skin")p.col=id;else if(k==="kind")p.kind=id;else p.shell=id}
/* a preview of your buddy as it is, with one item swapped in */
function petPrev(I,k,id){var p=Object.assign({},I.p);petSet(p,k,id);var J=Object.assign({},I,{p:p,face:"happy",si:Math.max(2,I.si),stage:PET_ST()[Math.max(2,I.si)],into:1}),bg=p.bg||"meadow";
 var scr=`<span class="pscr mini bg-${bg} skin-${esc(p.col||"yellow")}">${petScene(bg)}<span class="mkpet">${petSVG(J,{sz:56})}</span></span>`;
 return k==="shell"?`<span class="mkp mksh"><span class="pdev mini shell-${id}">${scr}<span class="pmb2"><i></i><i></i><i></i></span></span></span>`:`<span class="mkp mkbg">${scr}</span>`}
function petDev(I,fx,say){var p=I.p,n=esc(p.name),egg=I.stage[0]==="egg",coins=petCoins(I),sh=p.shell||"classic";
 return`<div class="pdev shell-${sh}"><span class="pring" aria-hidden="true"></span><div class="pdtop"><span class="pnm">${n}<button type="button" class="pren" data-petdlg="cus" aria-label="Customize ${n}"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button></span><span class="plv">${PIC.coin}${coins}</span></div>
  <div class="pbez"><div class="pscr bg-${p.bg||"meadow"} skin-${esc(p.col||"yellow")}">${petScene(p.bg||"meadow")}
  <div class="pstat"><span title="Fullness">${PIC.food}${I.full}</span><span title="Happiness">${PIC.heart}${I.happy}</span><span title="Energy">${PIC.zap}${I.energy}</span></div>
  <button type="button" class="ppet${fx?" fx-"+fx:""}" data-pet="pet" aria-label="Pet ${n}">${petSVG(I)}${I.face==="sleep"?'<span class="pzz">z<i>z</i><b>z</b></span>':""}<span class="pfxl" aria-hidden="true"></span></button>
  <div class="psay" aria-live="polite">${esc(say)}</div></div><span class="pbrand">mellodii · buddy</span></div>
  <div class="pctl"><span class="pdpad" aria-hidden="true"><i></i></span><div class="pbtns"><button type="button" class="pbt b1" data-pet="feed"${egg?" disabled":""}><span class="pbi">${PIC.food}</span><span>Feed</span>${I.treats?`<b class="pbadge">${I.treats}</b>`:""}</button><button type="button" class="pbt b2" data-pet="play"${egg||I.face==="sleep"?" disabled":""}><span class="pbi"><svg viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="8" fill="currentColor"/><path d="M5 9q7 3 14 0M5 15q7-3 14 0" stroke="#fff" stroke-width="1.8" fill="none"/></svg></span><span>Play</span></button><button type="button" class="pbt b3" data-pet="pet"><span class="pbi">${PIC.heart}</span><span>${egg?"Warm":"Pet"}</span></button></div></div>
  <div class="pbase" aria-hidden="true"><span class="pss"><i></i><i></i></span><span class="pspk"><i></i><i></i><i></i><i></i></span></div></div>`}
vPet=function(){var I=petInfo(),p=I.p,n=esc(p.name),fx=petFx;petFx="";if(!p.bg)p.bg="meadow";if(!p.own)p.own=[];
 var say=petSay||petLine(I);petSay="";var coins=petCoins(I);
 var todo=[];try{AH().forEach(function(h){if(stat(h,TODAY)==="pend")todo.push(`<button type="button" class="ptd" data-pethab="${h.id}"><span class="ptdi" style="background:${h.color||"var(--acc)"}">${icon(h.icon,14)}</span><span>${esc(h.name)}</span><b>+1</b></button>`)})}catch(e){}
 var tk=plug("tasks")?(S.tasks||[]).filter(function(t){return t.col!=="done"&&!t.park&&t.due&&t.due<=TODAY}).slice(0,3):[];
 var items=todo.slice(0,6).concat(tk.map(function(t){return`<button type="button" class="ptd" data-gg="tasks"><span class="ptdi" style="background:var(--p5)">${sv("check",12,3)}</span><span>${esc(t.title)}</span><b>+1</b></button>`}));
 if(plug("journal")&&!petJour(TODAY))items.push(`<button type="button" class="ptd" data-q="journal"><span class="ptdi" style="background:var(--p2)">${sv("journal",12,2.4)}</span><span>Today’s journal</span><b>+1</b></button>`);
 var earn=`<div class="card pcard pearn"><div class="pch"><h2>Earn treats & coins</h2><span class="tag">${I.earned} today · ${I.treats} to feed</span></div>${items.length?`<div class="ptds">${items.join("")}</div>`:`<p class="mini" style="padding:0">All caught up. ${n} is stuffed.</p>`}<p class="pcn">${PIC.coin}A check-in or finished task pays <b>2 coins</b>, a journal entry <b>4</b>.</p></div>`;
 var S2=SHOP(),T=SHOP_TABS.some(function(t){return t[0]===PET_TAB})?PET_TAB:"kind";
 var tile=function(k,it){var id=it[0],own=petOwn(p,k,id),on=petCur(p,k)===id,pr=it[2],can=coins>=pr;
  var btn=on?`<span class="mkb on">${sv("check",12,3)}On</span>`:own?`<button type="button" class="mkb eq" data-mkeq="${k}:${id}">Use</button>`:`<button type="button" class="mkb buy" data-mkbuy="${k}:${id}"${can?"":" disabled"}>${PIC.coin}${pr}</button>`;
  return`<div class="mki${on?" on":""}${own?" own":""}">${petPrev(I,k,id)}<b>${esc(it[1])}</b>${btn}</div>`};
 var shop=`<div class="card pcard pshop"><div class="pch"><h2>Buddy shop</h2><span class="pbal">${PIC.coin}<b>${coins}</b></span></div>
  <div class="mktb" role="tablist">${SHOP_TABS.map(function(t){return`<button type="button" role="tab" data-mktab="${t[0]}" aria-selected="${T===t[0]}">${t[1]}</button>`}).join("")}</div>
  <div class="mkg${T==="shell"?" sh":""}">${S2[T].map(function(it){return tile(T,it)}).join("")}</div></div>`;
 return`<div class="row between wrap hd"><div><h1>Buddy</h1><p class="sub">${n} grows with everything you do.</p></div><div class="row" style="gap:8px"><button type="button" class="btn ghost" data-petdlg="grow">${sv("trend",16,2.4)}Growth</button><button type="button" class="btn" data-petdlg="cus">${sv("sliders",16,2.4)}Customize</button></div></div><div class="pgrid"><div class="pleft">${petDev(I,fx,say)}</div><div class="pright">${earn}${shop}</div></div>`};
/* Growth + Customize modal */
var PDT="grow";
function petDlgBody(){var I=petInfo(),p=I.p,n=esc(p.name),ST=PET_ST(),egg=I.stage[0]==="egg";
 var mt=function(l,v,ic,col,why){return`<div class="pm2"><span class="pmi" style="--mc:${col}">${ic}</span><span class="pm2l"><b>${l}</b><small>${esc(why)}</small></span><span class="pm2v">${v}</span><span class="pmb" style="--mc:${col}"><i style="width:${Math.max(4,v)}%"></i></span></div>`};
 var grow=`<div class="ptl">${ST.map(function(s,i){return`<span class="${i<I.si?"done":i===I.si?"now":""}"><i>${i<=I.si?sv(i===0?"star":"check",12,3):""}</i><small>${s[1]}</small></span>`}).join("")}</div>
  <div class="pst1"><b class="pstg">${esc(I.stage[1])}${egg?"":" · Level "+I.lvl}</b><span class="pxp">${I.xp} growth</span></div>${I.next?`<div class="pmb big"><i style="width:${Math.max(3,Math.round(I.into*100))}%"></i></div><small class="pnx">${I.next[2]-I.xp} more to ${I.next[1]}. Check-ins and finished tasks count 1, journal entries 2.</small>`:`<small class="pnx">Fully grown. Levels keep climbing.</small>`}
  <div class="pm3 col">${mt("Fullness",I.full,PIC.food,"var(--p3)",I.fed?"Ate "+I.fed+" treat"+(I.fed===1?"":"s")+" today"+(I.treats?", "+I.treats+" waiting":""):I.treats?I.treats+" treat"+(I.treats===1?"":"s")+" ready to feed":"Earn treats by checking off habits and tasks")}${mt("Happiness",I.happy,PIC.heart,"var(--p2)",(I.rate==null?"No habit history yet":"Habit rate this week "+Math.round(I.rate*100)+"%")+(I.mood?" · mood logged":"")+(I.pl?" · played "+I.pl+"×":""))}${mt("Energy",I.energy,PIC.zap,"var(--p4)",(I.night?"Bedtime. ":"")+(I.mx?"Best active streak "+I.mx+"d":"No active streak")+(I.t3?" · "+I.t3+" tasks lately":""))}</div>`;
 var S2=SHOP(),own=function(k){return S2[k].filter(function(it){return petOwn(p,k,it[0])})},chips=function(k,l){return`<span class="plab">${l}</span><div class="pchips">${own(k).map(function(it){var on=petCur(p,k)===it[0];return`<button type="button" class="pchip${on?" on":""}" data-mkeq="${k}:${it[0]}" aria-pressed="${on}">${esc(it[1])}</button>`}).join("")}</div>`};
 var cus=`<label class="plab" for="petnm3" style="margin-top:0">Name</label><input id="petnm3" maxlength="20" value="${n}" class="pnm3">${chips("kind","Kind")}${chips("skin","Skin")}${chips("acc","Accessory")}${chips("bg","Background")}${chips("shell","Shell")}<p class="mini" style="padding:12px 0 0">Only things you own are listed. Buy more in the <button type="button" class="btn ghost sm" data-petshop="1">Buddy shop</button></p>`;
 return`<div class="sh"><h2>${n}</h2></div><div class="dtb" role="tablist"><button type="button" role="tab" data-pdt="grow" aria-selected="${PDT==="grow"}">Growth</button><button type="button" role="tab" data-pdt="cus" aria-selected="${PDT==="cus"}">Customize</button></div><div class="pdlb">${PDT==="grow"?grow:cus}</div><div class="row" style="justify-content:flex-end;margin-top:16px"><button type="button" class="btn" data-pdclose="1">Done</button></div>`}
function petDlg(tab){var d=document.getElementById("petdlg");if(!d){d=document.createElement("dialog");d.id="petdlg";d.className="dlg pdlg";document.body.appendChild(d);
  d.addEventListener("click",function(e){if(e.target===d){d.close();return}var t=e.target.closest("[data-pdt],[data-pdclose],[data-petshop]");if(!t)return;if(t.dataset.pdt){PDT=t.dataset.pdt;d.innerHTML=petDlgBody();return}if(t.dataset.pdclose){d.close();return}if(t.dataset.petshop){d.close();var s=document.querySelector(".pshop");if(s)s.scrollIntoView({behavior:"smooth",block:"start"})}});
  d.addEventListener("change",function(e){if(e.target.id==="petnm3"){var v=e.target.value.trim().slice(0,20);if(v){petS().name=v;save();render();d.querySelector(".sh h2").textContent=v}}});
  d.addEventListener("close",function(){render()})}
 if(tab)PDT=tab;d.innerHTML=petDlgBody();if(!d.open)d.showModal()}
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-petdlg]");if(t&&view==="pet"){e.preventDefault();petDlg(t.dataset.petdlg);return}
 var q=e.target.closest&&e.target.closest("#petdlg [data-mkeq]");if(q){e.stopPropagation();var a=q.dataset.mkeq.split(":"),p=petS();if(petOwn(p,a[0],a.slice(1).join(":"))){petSet(p,a[0],a.slice(1).join(":"));save();petFx="love";document.getElementById("petdlg").innerHTML=petDlgBody()}}},true);
PET_TAB="kind";
/* ===== screens + bezels (phase 8.3e) ===== */
(function(){var S0=SHOP;SHOP=function(){var o=S0();
 o.scr=[["rect","Square",0],["round","Rounded",60],["arch","Arch",90],["octa","Octagon",100],["tv","Retro TV",120],["oval","Oval",150],["circle","Circle",180]];
 o.bez=[["dark","Charcoal",0],["light","Cloud",40],["pink","Bubblegum",60],["mint","Mint",60],["stars","Starry",120],["checker","Checker",120],["candy","Candy stripe",140],["gold","Gold",200],["rainbow","Rainbow",220]];return o}})();
SHOP_TABS=[["kind","Kinds"],["skin","Skins"],["acc","Accessories"],["bg","Backgrounds"],["shell","Shells"],["scr","Screens"],["bez","Bezels"]];
petCur=function(p,k){return k==="acc"?(p.acc||""):k==="bg"?(p.bg||"meadow"):k==="skin"?(p.col||"yellow"):k==="kind"?(p.kind||"duck"):k==="scr"?(p.scr||"rect"):k==="bez"?(p.bez||"dark"):(p.shell||"classic")};
petSet=function(p,k,id){if(k==="acc")p.acc=id;else if(k==="bg")p.bg=id;else if(k==="skin")p.col=id;else if(k==="kind")p.kind=id;else if(k==="scr")p.scr=id;else if(k==="bez")p.bez=id;else p.shell=id};
function petDevCls(p){return"shell-"+(p.shell||"classic")+" scr-"+(p.scr||"rect")+" bez-"+(p.bez||"dark")}
var _petDev0=petDev;petDev=function(I,fx,say){return _petDev0(I,fx,say).replace('<div class="pdev shell-'+(I.p.shell||"classic")+'">','<div class="pdev '+petDevCls(I.p)+'">')};
var _petPrev0=petPrev;petPrev=function(I,k,id){if(k!=="shell"&&k!=="scr"&&k!=="bez")return _petPrev0(I,k,id);
 var p=Object.assign({},I.p);petSet(p,k,id);var J=Object.assign({},I,{p:p,face:"happy",si:Math.max(2,I.si),stage:PET_ST()[Math.max(2,I.si)],into:1}),bg=p.bg||"meadow";
 return`<span class="mkp mksh"><span class="pdev mini ${petDevCls(p)}"><span class="pbez"><span class="pscr mini bg-${bg} skin-${esc(p.col||"yellow")}">${petScene(bg)}<span class="mkpet">${petSVG(J,{sz:48})}</span></span></span><span class="pmb2"><i></i><i></i><i></i></span></span></span>`};
/* Customize tab lists the new categories too */
var _petDlgBody0=petDlgBody;petDlgBody=function(){var h=_petDlgBody0();if(PDT!=="cus")return h;var p=petS(),S2=SHOP(),chips=function(k,l){return`<span class="plab">${l}</span><div class="pchips">${S2[k].filter(function(it){return petOwn(p,k,it[0])}).map(function(it){var on=petCur(p,k)===it[0];return`<button type="button" class="pchip${on?" on":""}" data-mkeq="${k}:${it[0]}" aria-pressed="${on}">${esc(it[1])}</button>`}).join("")}</div>`};
 return h.replace('<p class="mini" style="padding:12px 0 0">Only things',chips("scr","Screen")+chips("bez","Bezel")+'<p class="mini" style="padding:12px 0 0">Only things')};
