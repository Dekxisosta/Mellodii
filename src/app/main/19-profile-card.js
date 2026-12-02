/* Profile extras (phase 8.2):
   - profArt(k): chunky two-tone icons for the profile statistics tiles (same style as the sidebar artwork)
   - profData(): the numbers the profile page shows, in one place, for the sidebar card and the PNG card
   - the sidebar profile button becomes a little profile card (avatar, name, level, streak, XP bar)
   - "Profile card": draws a shareable PNG of the profile and its stats on a canvas, previews it, downloads it
   All function declarations, so they can be called from anywhere in the app script. */
function profArt(k){const W="#ffffff",s=b=>`<svg class="part" viewBox="0 0 32 32" width="36" height="36" aria-hidden="true">${b}</svg>`;
 switch(k){
  case"flame":return s(`<path d="M16 31c-6.6 0-11-4.3-11-10.3 0-4.6 2.6-7.7 5.2-10.3.8-.8 2.1-.2 2 .9-.2 2 .5 3.6 1.8 4.3C14 10 16 5.6 19.4 2.2c.7-.7 1.9-.3 2 .7.4 3.8 2.2 6 3.9 8.2 1.4 1.9 2.7 3.9 2.7 7.6C28 25.9 22.6 31 16 31z" fill="#e07f00"/><path d="M16 29.6c-6 0-10-3.9-10-9.4 0-4.2 2.4-7 4.7-9.4.7-.7 1.9-.2 1.8.8-.2 1.8.5 3.3 1.6 3.9C14.6 10 16.4 6 19.5 2.9c.6-.6 1.7-.3 1.8.6.4 3.5 2 5.5 3.6 7.5 1.3 1.7 2.5 3.6 2.5 6.9 0 6.5-5 11.7-11.4 11.7z" fill="#ff9600"/><path d="M16 29.6c-3 0-5.2-2-5.2-4.8 0-2.6 1.7-4.2 3.3-5.6.6-.5 1.4 0 1.4.7 0 1.2.8 2 1.6 2.2.4-2.4 1.5-4.3 3-5.6.5-.4 1.3-.1 1.3.5.2 2.3 1.6 3.4 1.6 6.4 0 3.8-3 6.2-7 6.2z" fill="#ffc800"/>`);
  case"fire2":return s(`<path d="M16 31c-6.6 0-11-4.3-11-10.3 0-4.6 2.6-7.7 5.2-10.3.8-.8 2.1-.2 2 .9-.2 2 .5 3.6 1.8 4.3C14 10 16 5.6 19.4 2.2c.7-.7 1.9-.3 2 .7.4 3.8 2.2 6 3.9 8.2 1.4 1.9 2.7 3.9 2.7 7.6C28 25.9 22.6 31 16 31z" fill="#e03636"/><path d="M16 29.6c-6 0-10-3.9-10-9.4 0-4.2 2.4-7 4.7-9.4.7-.7 1.9-.2 1.8.8-.2 1.8.5 3.3 1.6 3.9C14.6 10 16.4 6 19.5 2.9c.6-.6 1.7-.3 1.8.6.4 3.5 2 5.5 3.6 7.5 1.3 1.7 2.5 3.6 2.5 6.9 0 6.5-5 11.7-11.4 11.7z" fill="#ff4b4b"/><path d="M16 29.6c-3 0-5.2-2-5.2-4.8 0-2.6 1.7-4.2 3.3-5.6.6-.5 1.4 0 1.4.7 0 1.2.8 2 1.6 2.2.4-2.4 1.5-4.3 3-5.6.5-.4 1.3-.1 1.3.5.2 2.3 1.6 3.4 1.6 6.4 0 3.8-3 6.2-7 6.2z" fill="#ff9600"/>`);
  case"bolt":return s(`<path d="M18.6 3.2 6.4 17.6c-.7.8-.1 2 .9 2h7l-1.9 8.6c-.3 1.2 1.2 1.9 2 1l12.2-14.6c.7-.8.1-2-.9-2h-7l1.9-7.4c.3-1.2-1.2-2-2-1.1z" fill="#e0a800" transform="translate(0 1.3)"/><path d="M18.6 3.2 6.4 17.6c-.7.8-.1 2 .9 2h7l-1.9 8.6c-.3 1.2 1.2 1.9 2 1l12.2-14.6c.7-.8.1-2-.9-2h-7l1.9-7.4c.3-1.2-1.2-2-2-1.1z" fill="#ffc800"/><path d="M15.6 9.4l-3.4 4.2" stroke="${W}" stroke-width="2" stroke-linecap="round" opacity=".7"/>`);
  case"crown":return s(`<path d="M4.5 10.5l5.6 4.3L16 6.5l5.9 8.3 5.6-4.3-2.2 14H6.7z" fill="#a35ed6" transform="translate(0 1.4)"/><path d="M4.5 10.5l5.6 4.3L16 6.5l5.9 8.3 5.6-4.3-2.2 14H6.7z" fill="#ce82ff"/><rect x="6.7" y="23" width="18.6" height="5" rx="2" fill="#a35ed6"/><circle cx="4.5" cy="10" r="2.2" fill="#ffc800"/><circle cx="16" cy="5.8" r="2.4" fill="#ffc800"/><circle cx="27.5" cy="10" r="2.2" fill="#ffc800"/><circle cx="16" cy="17" r="2.4" fill="${W}"/>`);
  case"trophy":return(typeof NAVART!=="undefined"?NAVART.ach:"").replace('class="nart"','class="part"').replace('width="30" height="30"','width="36" height="36"');
  case"cal":return(typeof NAVART!=="undefined"?NAVART.cal:"").replace('class="nart"','class="part"').replace('width="30" height="30"','width="36" height="36"');
  case"check":return s(`<circle cx="16" cy="17.4" r="13" fill="#45a302"/><circle cx="16" cy="16" r="13" fill="#58cc02"/><path d="M10 16.4l4 4 8-8.4" fill="none" stroke="${W}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`);
  case"star":return s(`<path d="M16 3.5l3.7 7.6 8.3 1.2-6 5.9 1.4 8.3L16 22.6l-7.4 3.9L10 18.2l-6-5.9 8.3-1.2z" fill="#1670c9" transform="translate(0 1.4)" stroke="#1670c9" stroke-width="2" stroke-linejoin="round"/><path d="M16 3.5l3.7 7.6 8.3 1.2-6 5.9 1.4 8.3L16 22.6l-7.4 3.9L10 18.2l-6-5.9 8.3-1.2z" fill="#1c8ef6" stroke="#1c8ef6" stroke-width="2" stroke-linejoin="round"/><path d="M13 10.5l-1.2 2.4" stroke="${W}" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>`);
 }return""}

/* the profile's numbers (same rules as the profile page) */
function profData(){const p=S.profile||{},ach=plug("ach");let st={chk:0,str:0,perf:0,tk:0,jr:0};try{st=achStats()}catch(e){}
 const A=actSrc(),n=pd(TODAY),tot=k=>(A.h[k]||0)+(A.t[k]||0)+(A.j[k]||0)+(A.n[k]||0)+(A.d[k]||0),all={};let first=TODAY,streak=0;
 ["h","t","j","n","d"].forEach(x=>Object.keys(A[x]).forEach(d=>{all[d]=1;if(d<first)first=d}));Object.keys(S.logs).forEach(d=>{if(d<first)first=d});
 const v30=[];for(let i=29;i>=0;i--)v30.push(tot(dk(addD(n,-i))));
 for(let i=tot(TODAY)?0:1;i<2000;i++){if(tot(dk(addD(n,-i))))streak++;else break}
 const LV=profLevel(st);let rkT=null,got=0,vis=0;
 if(ach){try{const V=achVis(),U=S.ach||{},r=rk();vis=V.length;got=V.filter(a=>U[a.id]).length;const t=r?TIT.find(x=>x.id==="rank"+RK[r-1][0]):null;rkT=t?t.n||t.name||null:null}catch(e){}}
 let title=null,titles=[];if(ach){try{titles=pTitles(p).map(titleOf).filter(Boolean).map(t=>{let o={c:["#4350c9","#6b5cf0"],dk:0,lg:0};try{o=tstyle(t)}catch(e){}return{n:t.n||t.name||"",ic:t.ic,c:o.c,dk:o.dk,lg:o.lg,ri:String(t.id).startsWith("rank")?RK.findIndex(([q])=>"rank"+q===t.id):-1}}).filter(t=>t.n);title=titles[0]?titles[0].n:null}catch(e){}}
 /* stickers for the card: your favourites first, then the icons on your habits */
 let stk=[];try{stk=(typeof favList==="function"?favList():[]).slice()}catch(e){}
 if(stk.length<4&&hOn())S.habits.filter(h=>!h.archived&&h.icon).forEach(h=>{if(stk.length<4&&!stk.includes(h.icon))stk.push(h.icon)});
 return{p,name:(p.name||"").trim(),st,LV,streak,v30,active:Object.keys(all).length,first,ach,got,vis,rank:rkT,title,titles,stk:stk.slice(0,4),habits:hOn()?S.habits.length:null}}

/* ---------- sidebar: a little profile card ---------- */
{const _dp=drawProf;drawProf=function(){_dp.apply(this,arguments);const b=document.getElementById("prof");if(!b||b.style.display==="none")return;
 let d;try{d=profData()}catch(e){return}
 const pf=Math.round(Math.max(0,Math.min(1,d.LV.p))*100);
 b.classList.add("pmini");
 b.insertAdjacentHTML("beforeend",`<span class="pmx" aria-hidden="true"><span class="pmx-r"><b class="pmx-lv">LV ${d.LV.L}</b><span class="pmx-st">${profArt("flame").replace('width="36" height="36"','width="15" height="15"')}${d.streak}</span><span class="pmx-xp">${wNum(d.LV.xp)} XP</span></span><span class="pmx-bar"><i style="width:${pf}%"></i></span></span>`);
 b.dataset.tip=`${d.name||"Add your name"} · Level ${d.LV.L} · ${wNum(d.LV.xp)} XP · ${d.streak}-day streak`;b.setAttribute("aria-label",`Open profile. ${d.name||"No name yet"}. Level ${d.LV.L}, ${d.streak} day streak, ${d.LV.xp} XP`)}}

/* ---------- the PNG profile card ---------- */
async function profCardBlob(){
 const d=profData(),cs=getComputedStyle(document.documentElement),cv=k=>cs.getPropertyValue(k).trim(),
  acc=cv("--acc")||"#4350c9",accs=cv("--accsoft")||"#e7e9fb",panel=cv("--panel")||"#ffffff",ink=cv("--ink")||"#1a1f30",mute=cv("--mute")||"#535b70",line=cv("--line")||"#dce0ea",onacc=cv("--onacc")||"#ffffff",
  font=getComputedStyle(document.body).fontFamily||"system-ui,sans-serif",
  disp=(cs.getPropertyValue("--bkdisp")||"").trim()||font;
 try{await document.fonts.ready}catch(e){}
 const W=1080,H=1560,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 const rr=(X,Y,w,h,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()};
 const img=src=>new Promise(res=>{if(!src)return res(null);const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src});
 const svgImg=svg=>img("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" ')));
 const cover=(im,X,Y,w,h)=>{const r=Math.max(w/im.width,h/im.height),iw=im.width*r,ih=im.height*r;x.drawImage(im,X+(w-iw)/2,Y+(h-ih)/2,iw,ih)};
 /* a sticker: white die-cut badge with a soft shadow, the sticker inside, tilted */
 const PALS=["#ff4b4b","#1c8ef6","#58cc02","#ff9600","#ce82ff","#00b894"];
 const drawStk=async L=>{if(!L||!L.length)return;const pos=[[M+104,CY+86,-12],[M+262,CY+150,9],[M+CW-262,CY+150,-8],[M+CW-104,CY+86,12]],order=L.length<3?[0,3]:L.length===3?[0,3,1]:[0,1,2,3];
  for(let i=0;i<L.length&&i<4;i++){const v=L[i],[cx,cy,rot]=pos[order[i]],R2=54;let im=null;
   if(v.startsWith("s:")){const k=S.stickers.find(q=>q.id===v.slice(2));if(k)im=await img(k.data)}
   else if(v.startsWith("data:"))im=await img(v);
   if(!im){const ic=v.startsWith("i:")?v.slice(2):"star",h=typeof sv==="function"?sv(ic,64):"";im=h?await svgImg(h.replace(/currentColor/g,PALS[i%PALS.length])):null}
   x.save();x.translate(cx,cy);x.rotate(rot*Math.PI/180);
   x.fillStyle="rgba(0,0,0,.22)";rr(-R2,-R2+7,R2*2,R2*2,30);x.fill();
   x.fillStyle="#ffffff";rr(-R2,-R2,R2*2,R2*2,30);x.fill();
   if(im){const z=R2*1.5,r=Math.min(z/im.width,z/im.height),w=im.width*r,h=im.height*r;x.drawImage(im,-w/2,-h/2,w,h)}
   x.restore()}};
 const fit=(t,max,size,weight,fam)=>{let z=size;do{x.font=`${weight} ${z}px ${fam}`;if(x.measureText(t).width<=max)break;z-=2}while(z>18);return z};
 /* background: the accent with a soft glow */
 /* a darker shade of the accent, worked out here because canvas does not understand CSS color-mix() */
 const shade=(h,k)=>{const m=/^#?([0-9a-f]{6})$/i.exec(h);if(!m)return h;const n=parseInt(m[1],16),f=v=>Math.round(v*(1-k));return`rgb(${f(n>>16&255)},${f(n>>8&255)},${f(n&255)})`};
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,acc);g.addColorStop(1,shade(acc,.35));x.fillStyle=g;x.fillRect(0,0,W,H);
 const rg=x.createRadialGradient(W*.8,H*.1,0,W*.8,H*.1,W*.8);rg.addColorStop(0,"rgba(255,255,255,.22)");rg.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=rg;x.fillRect(0,0,W,H);
 /* the card: a 3D edge under a panel-coloured face */
 const M=60,CY=56,CW=W-2*M,CH=H-CY-96;
 x.fillStyle="rgba(0,0,0,.22)";rr(M,CY+14,CW,CH,56);x.fill();
 x.fillStyle=panel;rr(M,CY,CW,CH,56);x.fill();
 /* cover */
 const BH=250;x.save();rr(M,CY,CW,CH,56);x.clip();
 const cIm=await img((document.querySelector(".pp-bn img")||{}).src||d.p.cover);
 x.save();x.beginPath();x.rect(M,CY,CW,BH);x.clip();
 if(cIm){cover(cIm,M,CY,CW,BH);const sg=x.createLinearGradient(0,CY+BH-90,0,CY+BH);sg.addColorStop(0,"rgba(0,0,0,0)");sg.addColorStop(1,"rgba(0,0,0,.18)");x.fillStyle=sg;x.fillRect(M,CY+BH-90,CW,90)}else{const cg=x.createLinearGradient(M,CY,M+CW,CY+BH);cg.addColorStop(0,accs);cg.addColorStop(1,acc);x.fillStyle=cg;x.fillRect(M,CY,CW,BH);
  x.strokeStyle="rgba(255,255,255,.35)";x.lineWidth=3;for(let i=0;i<5;i++){x.beginPath();x.moveTo(M,CY+120+i*34);x.bezierCurveTo(M+CW*.3,CY+60+i*34,M+CW*.6,CY+200+i*34,M+CW,CY+90+i*34);x.stroke()}}
 x.restore();x.restore();
 /* stickers stuck on the cover, two each side of the avatar */
 await drawStk(d.stk);
 /* avatar */
 const AX=W/2,AY=CY+BH,AR=104;
 x.fillStyle=panel;x.beginPath();x.arc(AX,AY,AR+12,0,7);x.fill();
 x.save();x.beginPath();x.arc(AX,AY,AR,0,7);x.clip();
 const aIm=await img((document.querySelector(".pp-av img,#prof .av img")||{}).src||d.p.pic);
 if(aIm)cover(aIm,AX-AR,AY-AR,AR*2,AR*2);else{x.fillStyle=accs;x.fillRect(AX-AR,AY-AR,AR*2,AR*2);x.fillStyle=acc;x.font=`700 104px ${font}`;x.textAlign="center";x.textBaseline="middle";x.fillText((d.name[0]||"?").toUpperCase(),AX,AY+6)}
 x.restore();x.strokeStyle=acc;x.lineWidth=6;x.beginPath();x.arc(AX,AY,AR,0,7);x.stroke();
 /* name, title, since */
 x.textAlign="center";x.textBaseline="alphabetic";x.fillStyle=ink;
 const nm=d.name||"mellodii user";fit(nm,CW-160,62,"800",font);x.fillText(nm,W/2,AY+AR+90);
 let y=AY+AR+90;
 /* every equipped title as a pill (the rank when none are equipped), shrunk together until the row fits */
 /* every equipped title as the site's badge pill (own colours, icon in a white circle); the rank when none are equipped */
 const tags=d.titles.length?d.titles.map(t=>Object.assign({},t,{u:t.n.toUpperCase()})):d.rank?[{u:d.rank.toUpperCase(),ic:"trophy",c:[acc,acc],dk:0,ri:Math.max(0,RK.findIndex(([q,n])=>n===d.rank))}]:[];
 /* the same silhouettes as the site's rank badges (23-titles.css), drawn as canvas paths */
 const shp=(X,Y,w,h,ri)=>{const P={0:[[14,0],[w-14,0],[w,h/2],[w-14,h],[14,h],[0,h/2]],1:[[0,0],[w,0],[w,h*.28],[w-9,h/2],[w,h*.72],[w,h],[0,h],[0,h*.72],[9,h/2],[0,h*.28]],2:[[0,0],[w-17,0],[w,h/2],[w-17,h],[0,h],[13,h/2]],3:[[0,0],[w/2,6],[w,0],[w,h-8],[w/2,h],[0,h-8]],4:[[0,0],[w,0],[w-10,h*.25],[w,h/2],[w-10,h*.75],[w,h],[0,h],[10,h*.75],[0,h/2],[10,h*.25]],5:[[0,0],[w,0],[w-16,h/2],[w,h],[0,h],[16,h/2]]}[ri];if(!P)return rr(X,Y,w,h,h/2);x.beginPath();P.forEach((q,i)=>i?x.lineTo(X+q[0],Y+q[1]):x.moveTo(X+q[0],Y+q[1]));x.closePath()};
 if(tags.length){y+=62;const PH=50,IC=36;let z=24,ws,tot;do{x.font=`800 ${z}px ${font}`;ws=tags.map(t=>x.measureText(t.u).width+IC+34+(t.ri>=0?22:0));tot=ws.reduce((a,b)=>a+b,0)+(tags.length-1)*14;if(tot<=CW-100)break;z-=1}while(z>15);
  let tx=W/2-tot/2;for(let i=0;i<tags.length;i++){const t=tags[i],c=t.lg?"#a35ed6":(t.c&&t.c[0])||acc,ty=y-PH+12;
   const ox=t.ri>=0?14:0;
   x.fillStyle=shade(c,.25);shp(tx,ty+4,ws[i],PH,t.ri);x.fill();
   if(t.lg){const lg=x.createLinearGradient(tx,0,tx+ws[i],0);["#ff5f6d","#ffb347","#47c97a","#4facfe","#a78bfa"].forEach((q,k)=>lg.addColorStop(k/4,q));x.fillStyle=lg}else x.fillStyle=c;shp(tx,ty,ws[i],PH,t.ri);x.fill();
   x.fillStyle="#fff";x.beginPath();x.arc(tx+ox+6+IC/2,ty+PH/2,IC/2,0,7);x.fill();
   const ih=typeof sv==="function"&&t.ic?sv(t.ic,24,2.4):"";const ii=ih?await svgImg(ih.replace(/currentColor/g,c)):null;if(ii)x.drawImage(ii,tx+ox+6+IC/2-11,ty+PH/2-11,22,22);
   x.fillStyle=t.dk?"#2b3140":"#fff";x.textAlign="left";x.font=`800 ${z}px ${font}`;x.fillText(t.u,tx+ox+IC+18,ty+PH/2+z*.36);tx+=ws[i]+14}
  x.textAlign="center"}
 y+=tags.length?64:54;x.font=`500 26px ${font}`;x.fillStyle=mute;
 x.fillText("Tracking since "+pd(d.first).toLocaleDateString("en",{month:"long",year:"numeric"}),W/2,y);
 /* level bar */
 y+=52;const LX=M+80,LW=CW-160,pf=Math.max(0,Math.min(1,d.LV.p));
 const hex=(cx,cy,r)=>{x.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i-Math.PI/2;x.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a))}x.closePath()};
 x.fillStyle=accs;hex(LX+40,y+40,40);x.fill();x.strokeStyle=acc;x.lineWidth=6;hex(LX+40,y+40,40);x.stroke();
 x.fillStyle=acc;x.font=`800 34px ${font}`;x.textAlign="center";x.fillText(String(d.LV.L),LX+40,y+52);
 x.textAlign="left";x.fillStyle=ink;x.font=`800 32px ${font}`;x.fillText("Level "+d.LV.L,LX+112,y+34);
 x.fillStyle=mute;x.font=`600 24px ${font}`;x.textAlign="right";x.fillText(wNum(d.LV.xp)+" XP",LX+LW,y+34);x.textAlign="left";
 x.fillStyle=line;rr(LX+112,y+52,LW-112,22,11);x.fill();
 x.fillStyle=acc;rr(LX+112,y+52,Math.max(22,(LW-112)*pf),22,11);x.fill();
 /* statistics tiles: 2 columns, Duolingo-style bordered boxes */
 y+=124;const tiles=[["flame",String(d.streak),"Day streak"],["bolt",wNum(d.LV.xp),"Total XP"],["cal",String(d.active),"Active days"]];
 if(d.habits!==null)tiles.push(["fire2",d.st.str+"d","Best streak"],["check",wNum(d.st.chk),"Check-ins"]);
 if(d.ach)tiles.push(["trophy",d.got+"/"+d.vis,"Achievements"]);else if(d.habits!==null)tiles.push(["star",String(d.st.perf),"Perfect days"]);
 if(tiles.length%2)tiles.push(["star",String(d.st.perf||0),"Perfect days"]);
 const TG=24,TW=(LW-TG)/2,TH=108;
 /* one size for every number, the largest that fits the longest one */
 let VZ=42;for(const t of tiles){VZ=Math.min(VZ,fit(t[1],TW-120,42,"800",font))}
 for(let i=0;i<tiles.length;i++){const t=tiles[i],tx=LX+(i%2)*(TW+TG),ty=y+Math.floor(i/2)*(TH+TG);
  x.fillStyle=line;rr(tx,ty+6,TW,TH,26);x.fill();x.fillStyle=panel;rr(tx,ty,TW,TH,26);x.fill();x.strokeStyle=line;x.lineWidth=4;rr(tx+2,ty+2,TW-4,TH-4,24);x.stroke();
  const ic=await svgImg(profArt(t[0]));if(ic)x.drawImage(ic,tx+22,ty+(TH-56)/2,56,56);
  x.fillStyle=ink;x.font=`800 ${VZ}px ${font}`;x.fillText(t[1],tx+96,ty+52);
  x.fillStyle=mute;x.font=`600 22px ${font}`;x.fillText(t[2],tx+96,ty+84)}
 y+=Math.ceil(tiles.length/2)*(TH+TG)+30;
 /* 30-day activity sparkline */
 /* uses whatever room is left above the footer */
 const fy=CY+CH-46,SH=fy-74-y,mx=Math.max(1,...d.v30);
 if(SH>=56){x.fillStyle=mute;x.font=`700 22px ${font}`;x.fillText("ACTIVITY · LAST 30 DAYS",LX,y+4);
  const sy=y+26,sh=SH-34,P=d.v30.map((v,i)=>[LX+LW*i/(d.v30.length-1),sy+sh-(sh-6)*v/mx]);
  x.beginPath();P.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.lineTo(LX+LW,sy+sh);x.lineTo(LX,sy+sh);x.closePath();x.fillStyle=accs;x.fill();
  x.beginPath();P.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.strokeStyle=acc;x.lineWidth=5;x.lineJoin="round";x.stroke()}
 /* footer: app icon, name and date */
 const ico=await img("icons/icon-192.png");
 x.strokeStyle=line;x.lineWidth=2;x.beginPath();x.moveTo(LX,fy-40);x.lineTo(LX+LW,fy-40);x.stroke();
 if(ico)x.drawImage(ico,LX,fy-26,48,48);
 x.fillStyle=ink;x.font=`800 30px ${font}`;x.textAlign="left";x.fillText("mellodii",LX+62,fy+8);
 x.fillStyle=mute;x.font=`600 24px ${font}`;x.textAlign="right";x.fillText(new Date().toLocaleDateString("en",{day:"numeric",month:"long",year:"numeric"}),LX+LW,fy+8);
 x.fillStyle=onacc;x.globalAlpha=.85;x.font=`700 24px ${font}`;x.textAlign="center";x.fillText("habits · goals · journal",W/2,H-30);x.globalAlpha=1;
 return new Promise(res=>c.toBlob(b=>res(b),"image/png"))}

async function profCardOpen(){
 let dlg=document.getElementById("pcdlg");
 if(!dlg){dlg=document.createElement("dialog");dlg.className="dlg";dlg.id="pcdlg";dlg.setAttribute("aria-labelledby","pcdlgh");document.body.appendChild(dlg);
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
  dlg.addEventListener("close",()=>{if(dlg._u){URL.revokeObjectURL(dlg._u);dlg._u=null}})}
 dlg.innerHTML=`<h2 id="pcdlgh">Profile card</h2><p class="mini" style="padding:0 0 12px">A picture of your profile and stats, ready to save or share.</p><div class="pcpv"><div class="pcld">Drawing your card…</div></div><div class="row" style="margin-top:16px;justify-content:flex-end;gap:8px"><button type="button" class="btn ghost" data-pcx>Close</button><button type="button" class="btn ghost" data-pcs hidden>Share</button><a class="btn" data-pcd aria-disabled="true">Download PNG</a></div>`;
 dlg.querySelector("[data-pcx]").onclick=()=>dlg.close();
 if(!dlg.open)dlg.showModal();
 let blob=null;try{blob=await profCardBlob()}catch(e){console.warn(e)}
 const pv=dlg.querySelector(".pcpv"),dl=dlg.querySelector("[data-pcd]"),sh=dlg.querySelector("[data-pcs]");
 if(!blob){pv.innerHTML=`<div class="pcld">Sorry, the card could not be drawn in this browser.</div>`;return}
 const u=URL.createObjectURL(blob);dlg._u=u;const fn="mellodii-profile-"+TODAY+".png";
 pv.innerHTML=`<img src="${u}" alt="Your profile card">`;
 dl.href=u;dl.download=fn;dl.removeAttribute("aria-disabled");
 try{const f=new File([blob],fn,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]})){sh.hidden=false;sh.onclick=()=>navigator.share({files:[f],title:"My mellodii profile"}).catch(()=>{})}}catch(e){}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-pcard]");if(b){e.preventDefault();profCardOpen()}});
