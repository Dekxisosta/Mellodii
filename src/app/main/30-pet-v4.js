/* ===== Buddy v4 (phase 8.3f) =====
   - The console sits in the middle of the page; Growth, Shop and Customize live top-right.
   - The shop is a modal now.
   - Keychains: a charm hanging off the console (shop).
   - Rooms: minimal pixel backgrounds for the Buddy page itself (shop), separate from the game scene.
   - "Earn" is a short summary (finish N habits for N treats and coins) with Go to habits / tasks.
   - Planner: a Buddy card right under the profile card. */
(function(){var S0=SHOP;SHOP=function(){var o=S0();
 o.key=[["","None",0],["heart","Heart",50],["star","Star",60],["cherry","Cherries",70],["dice","Dice",80],["ducky","Ducky",100],["crystal","Crystal",150]];
 o.room=[["plain","Plain",0],["grid","Graph paper",40],["dots","Dots",50],["checker","Checker",60],["stripes","Stripes",70],["clouds","Clouds",100],["stars","Night stars",100],["grass","Grass floor",120],["bricks","Bricks",120]];return o}})();
SHOP_TABS=[["kind","Kinds"],["skin","Skins"],["acc","Accessories"],["key","Keychains"],["bg","Scenes"],["shell","Shells"],["scr","Screens"],["bez","Bezels"],["room","Rooms"]];
(function(){var C0=petCur,S0=petSet;petCur=function(p,k){return k==="key"?(p.key||""):k==="room"?(p.room||"plain"):C0(p,k)};petSet=function(p,k,id){if(k==="key")p.key=id;else if(k==="room")p.room=id;else S0(p,k,id)}})();
function charmSVG(id,sz){var R={heart:[".rr..rr.","rrrrrrrr","rrwrrrrr","rrrrrrrr",".rrrrrr.","..rrrr..","...rr..."],
 star:["....yy....","...yyyy...","yyyyyyyyyy",".yyyyyyyy.","..yyyyyy..","..yyyyyy..",".yyy..yyy.",".yy....yy."],
 cherry:[".....gg.","....g...","...g.g..","..g...g.",".rr...rr","rrrr.rrrr".slice(0,8),"rwrr.rwr","rrrr.rrr",".rr...rr"],
 dice:["wwwwwww","weewwew","weewwww","wwwewww","wwwwwew","weweeww","wwwwwww"],
 ducky:["..yyy....","..yyyyy..",".yyyeykk.",".yyyyykkk","..yyyyy..",".yyyyyyy.","yyyyyyyyy",".yyyyyyy."],
 crystal:["...cc...","..cCcc..",".cCwccc.","cCcccccc","cccccccC",".ccccCc.","..cccc..","...cc..."]}[id];if(!R)return"";
 var w=R.reduce(function(m,r){return Math.max(m,r.length)},0);
 return`<svg class="pcharm" viewBox="-1 -1 ${w+2} ${R.length+2}" width="${sz||34}" shape-rendering="crispEdges" aria-hidden="true"><style>.pcharm .px-r{fill:#ff4d6d}.pcharm .px-y{fill:#ffc83d}.pcharm .px-w{fill:#fff}.pcharm .px-g{fill:#58cc02}.pcharm .px-e{fill:#1d1626}.pcharm .px-k{fill:#ff9f1c}.pcharm .px-c{fill:#7fe3ff}.pcharm .px-C{fill:#3aa8e0}</style>${pixRects(R,0,0)}</svg>`}
function petKey(p,sz){if(!p.key)return"";return`<i class="pklug" aria-hidden="true"></i><span class="pkey" aria-hidden="true"><i class="kyR"></i><i class="kyC"></i><span class="kyCh">${charmSVG(p.key,sz)}</span></span>`}
var _petDev1=petDev;petDev=function(I,fx,say){var h=_petDev1(I,fx,say);return h.replace('<span class="pring" aria-hidden="true"></span>','<span class="pring" aria-hidden="true"></span>'+petKey(I.p))};
/* previews for the new categories */
var _petPrev1=petPrev;petPrev=function(I,k,id){
 if(k==="key"){var p=Object.assign({},I.p,{key:id}),J=Object.assign({},I,{p:p,face:"happy",si:Math.max(2,I.si),stage:PET_ST()[Math.max(2,I.si)],into:1}),bg=p.bg||"meadow";return`<span class="mkp mksh mkkey2"><span class="pdev mini ${petDevCls(p)}"><span class="pbez"><span class="pscr mini bg-${bg} skin-${esc(p.col||"yellow")}">${petScene(bg)}<span class="mkpet">${petSVG(J,{sz:40})}</span></span></span><span class="pmb2"><i></i><i></i><i></i></span>${petKey(p,22)}</span></span>`}
 if(k==="room")return`<span class="mkp mkroom proom room-${id}"><span class="mkdev"></span></span>`;
 return _petPrev1(I,k,id)};
function petEarn(I){var hp=0;try{AH().forEach(function(h){if(stat(h,TODAY)==="pend")hp++})}catch(e){}
 var td=plug("tasks")?(S.tasks||[]).filter(function(t){return t.col!=="done"&&!t.park&&t.due&&t.due<=TODAY}).length:0,jw=plug("journal")&&!petJour(TODAY)?1:0,n=esc(I.p.name),tr=hp+td+jw,co=2*hp+2*td+4*jw;
 var line=tr?`Finish ${[hp?hp+" habit"+(hp===1?"":"s"):"",td?td+" task"+(td===1?"":"s"):"",jw?"today’s journal":""].filter(Boolean).join(", ").replace(/, ([^,]*)$/," and $1")} to earn <b>${tr} treat${tr===1?"":"s"}</b> and <b>${co} coins</b>.`:`All done for today. ${n} is stuffed.`;
 return`<div class="pearn2"><span class="pe2i">${PIC.food}</span><span class="pe2t">${line}${I.treats?` <span class="pe2w">${I.treats} treat${I.treats===1?"":"s"} ready to feed.</span>`:""}</span><span class="pe2b">${hp?`<button type="button" class="btn sm" data-gg="habits">Go to habits</button>`:""}${td?`<button type="button" class="btn ghost sm" data-gg="tasks">Tasks</button>`:""}${jw?`<button type="button" class="btn ghost sm" data-q="journal">Journal</button>`:""}</span></div>`}
vPet=function(){var I=petInfo(),p=I.p,fx=petFx;petFx="";if(!p.bg)p.bg="meadow";if(!p.own)p.own=[];
 var say=petSay||petLine(I);petSay="";var coins=petCoins(I);
 setTimeout(petShopRefresh,0);
 return`<div class="pv4 proom room-${p.room||"plain"}"><div class="pv4top"><button type="button" class="btn ghost sm" data-petdlg="grow">${sv("trend",15,2.4)}Growth</button><button type="button" class="btn sm pshopb" data-petshopdlg="1">${PIC.coin}<b>${coins}</b><span>Shop</span></button><button type="button" class="btn sm" data-petdlg="cus">${sv("sliders",15,2.4)}Customize</button></div>
  <div class="pv4c">${petDev(I,fx,say)}${petEarn(I)}</div></div>`};
/* the shop modal */
function petShopBody(){var I=petInfo(),p=I.p,coins=petCoins(I),S2=SHOP(),T=SHOP_TABS.some(function(t){return t[0]===PET_TAB})?PET_TAB:"kind";
 var tile=function(k,it){var id=it[0],own=petOwn(p,k,id),on=petCur(p,k)===id,pr=it[2],can=coins>=pr;
  var btn=on?`<span class="mkb on">${sv("check",12,3)}On</span>`:own?`<button type="button" class="mkb eq" data-mkeq="${k}:${id}">Use</button>`:`<button type="button" class="mkb buy" data-mkbuy="${k}:${id}"${can?"":" disabled"}>${PIC.coin}${pr}</button>`;
  return`<div class="mki${on?" on":""}${own?" own":""}">${petPrev(I,k,id)}<b>${esc(it[1])}</b>${btn}</div>`};
 return`<div class="pshh"><h2>Buddy shop</h2><span class="pbal">${PIC.coin}<b>${coins}</b></span><button type="button" class="pshx" data-pshx="1" aria-label="Close shop">×</button></div>
  <div class="mktb" role="tablist">${SHOP_TABS.map(function(t){return`<button type="button" role="tab" data-mktab="${t[0]}" aria-selected="${T===t[0]}">${t[1]}</button>`}).join("")}</div>
  <div class="mkg${["shell","scr","bez"].indexOf(T)>=0?" sh":""}">${S2[T].map(function(it){return tile(T,it)}).join("")}</div>
  <p class="mini pshn">${PIC.coin}Coins come from what you do: 2 per check-in or finished task, 4 per journal entry.</p>`}
function petShopDlg(){var d=document.getElementById("petshop");if(!d){d=document.createElement("dialog");d.id="petshop";d.className="dlg pshopd";document.body.appendChild(d);
  d.addEventListener("click",function(e){if(e.target===d||e.target.closest("[data-pshx]"))d.close()})}
 d.innerHTML=petShopBody();if(!d.open)d.showModal()}
function petShopRefresh(){var d=document.getElementById("petshop");if(d&&d.open){var g=d.querySelector(".mkg"),y=g?g.scrollTop:0,tb=d.querySelector(".mktb"),x=tb?tb.scrollLeft:0;d.innerHTML=petShopBody();var g2=d.querySelector(".mkg");if(g2)g2.scrollTop=y;var t2=d.querySelector(".mktb");if(t2)t2.scrollLeft=x}}
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-petshopdlg]");if(t){e.preventDefault();petShopDlg()}});
/* the 28 handler re-renders the page on tab/buy/use; the modal refreshes itself from vPet. Close it when leaving the page. */
document.addEventListener("click",function(e){var g=e.target.closest&&e.target.closest("#petshop [data-gg],#petdlg [data-gg]");if(g){var d=g.closest("dialog");if(d)d.close()}},true);
/* ===== planner: a Buddy card right under the profile ===== */
function bkBuddy(){if(!plug("pet"))return"";var I;try{I=petInfo()}catch(e){return""}var p=I.p,n=esc(p.name),J=Object.assign({},I,{face:I.face==="sleep"||I.face==="egg"?I.face:"happy"});
 var msg=I.stage[0]==="egg"?"Your egg is waiting to hatch":I.treats?n+" is hungry: "+I.treats+" treat"+(I.treats===1?"":"s")+" waiting":I.face==="miss"?n+" misses you":I.face==="sleep"?n+" is napping":n+" wants to play";
 return`<button type="button" class="bkbud" data-gg="pet"><span class="bkbudp proom room-${p.room||"plain"}">${petSVG(J,{sz:52})}</span><span class="bkbudt"><small>Your buddy</small><b>${esc(msg)}</b><span class="bkbudm"><i style="--v:${I.full}%;--c:var(--p3)"></i><i style="--v:${I.happy}%;--c:var(--p2)"></i><i style="--v:${I.energy}%;--c:var(--p4)"></i></span></span><span class="bkbudg">${I.treats?`<b>${I.treats}</b>`:""}<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span></button>`}
var _bkProfile2=bkProfile;bkProfile=function(){var h=_bkProfile2();if(!h)return h;return h.replace('<section class="bks bkpc">','<section class="bks bkpc">'+bkBuddy())};
/* the room paints the whole page area (main), not just the content block */
var _renderPV4=render;render=function(){var r=_renderPV4.apply(this,arguments);try{var m=document.getElementById("main"),want=view==="pet"&&S.pet?"room-"+(S.pet.room||"plain"):"";[...m.classList].forEach(function(c){if(/^room-/.test(c)&&c!==want)m.classList.remove(c)});if(want){m.classList.add(want);m.classList.add("proom")}else m.classList.remove("proom")}catch(e){}return r};
