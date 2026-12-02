(function(){
"use strict";
var MQ={matches:true,addEventListener:function(){}};
var COL=29,ROD=34,HALF=34,SEG=14;var LEAN=[0,0,0];function lens(n){return n===1?[8]:n===2?[5,10]:[5,10,15]}
var K=null,layer=null,book=null,W=0,H=0,tip={x:0,y:0},drag=null,raf=0,idle=0,els=[],paths=[],rings=[],ring=null,ro=null,qm=0;
function favs(){try{return favList().slice(0,3)}catch(e){return[]}}
function measure(){
 if(!book)return false;
 var rib=book.querySelector(".bkrib");if(!rib)return false;
 var rr=rib.getBoundingClientRect(),br=book.getBoundingClientRect();
 if(!rr.width||!rr.height||!br.width)return false;
 W=br.width;H=br.height;tip.x=rr.left+rr.width/2-br.left;tip.y=rr.top-br.top+8;return true}
/* each chain: points 0..n are the links (0 = pen top, n = where the sticker hangs), n+1 is the sticker's centre, joined to n by a rigid rod */
function init(key,n){
 var A=n===1?[.3]:n===2?[.4,-.35]:[.45,-.4,.05],LN=lens(n);K={key:key,ch:[]};
 for(var i=0;i<n;i++){var pts=[],m=LN[i];
  for(var j=0;j<=m+1;j++){var d=j<=m?j*SEG:m*SEG+ROD,x=tip.x+Math.sin(A[i])*d,y=tip.y+Math.cos(A[i])*d;pts.push({x:x,y:y,px:x,py:y})}
  K.ch.push({p:pts,ang:0})}}
function lastI(c){return c.p.length-1}
function pinned(c,j){return j===0||(drag&&drag.c===c&&j===lastI(c))}
function im(c,j){return j===lastI(c)?.45:1}
function sl(c,j){return j===lastI(c)?ROD:SEG}
function step(){
 var ch=K.ch,n=ch.length,i,j,k,c,p,it,a,b,dx,dy,d,f,wa,wb,m,li;
 for(i=0;i<n;i++){c=ch[i];li=lastI(c);for(j=0;j<=li;j++){p=c.p[j];
  if(j===0){p.x=tip.x;p.y=tip.y;p.px=p.x;p.py=p.y;continue}
  if(pinned(c,j)){p.px=p.x;p.py=p.y;p.x=drag.x;p.y=drag.y;continue}
  var vx=(p.x-p.px)*.985,vy=(p.y-p.py)*.985;
  vx=Math.max(-30,Math.min(30,vx));vy=Math.max(-30,Math.min(30,vy));
  p.px=p.x;p.py=p.y;p.x+=vx+LEAN[i%3]*(j===li?1:.3);p.y+=vy+(j===li?.7:.3)}}
 for(it=0;it<14;it++){
  for(i=0;i<n;i++){c=ch[i];for(j=1;j<=lastI(c);j++){a=c.p[j-1];b=c.p[j];
   wa=pinned(c,j-1)?0:im(c,j-1);wb=pinned(c,j)?0:im(c,j);if(!wa&&!wb)continue;
   dx=b.x-a.x;dy=b.y-a.y;d=Math.hypot(dx,dy)||.001;f=(d-sl(c,j))/d/(wa+wb);
   a.x+=dx*f*wa;a.y+=dy*f*wa;b.x-=dx*f*wb;b.y-=dy*f*wb}}
  /* stickers push each other apart */
  for(i=0;i<n;i++)for(k=i+1;k<n;k++){a=ch[i].p[lastI(ch[i])];b=ch[k].p[lastI(ch[k])];
   wa=pinned(ch[i],lastI(ch[i]))?0:1;wb=pinned(ch[k],lastI(ch[k]))?0:1;if(!wa&&!wb)continue;
   dx=b.x-a.x;dy=b.y-a.y;d=Math.hypot(dx,dy);m=2*COL;
   if(d<m){if(d<.001){dx=1;dy=0;d=1}f=(m-d)/d/(wa+wb);a.x-=dx*f*wa;a.y-=dy*f*wa;b.x+=dx*f*wb;b.y+=dy*f*wb}}
  /* keep everything inside the book */
  for(i=0;i<n;i++){c=ch[i];li=lastI(c);var top=Math.min(0,tip.y)-4;
   for(j=1;j<li;j++){p=c.p[j];p.x=Math.max(0,Math.min(W,p.x));p.y=Math.max(top,Math.min(H,p.y))}
   p=c.p[li];if(!pinned(c,li)){p.x=Math.max(COL,Math.min(W-COL,p.x));p.y=Math.max(COL,Math.min(H-COL,p.y))}}
 }}
function draw(){
 for(var i=0;i<K.ch.length;i++){var c=K.ch[i],li=lastI(c),d="";
  for(var j=0;j<li;j++)d+=(j?"L":"M")+c.p[j].x.toFixed(1)+" "+c.p[j].y.toFixed(1);
  paths[i].setAttribute("d",d);
  var L=c.p[li-1],C=c.p[li],t=Math.atan2(-(C.x-L.x),C.y-L.y),df=t-c.ang;
  while(df>Math.PI)df-=2*Math.PI;while(df<-Math.PI)df+=2*Math.PI;c.ang+=df*.3;
  els[i].style.transform="translate("+(L.x-HALF).toFixed(1)+"px,"+(L.y-2).toFixed(1)+"px) rotate("+c.ang.toFixed(3)+"rad)";
  rings[i].setAttribute("cx",L.x.toFixed(1));rings[i].setAttribute("cy",L.y.toFixed(1))}
 ring.setAttribute("cx",tip.x.toFixed(1));ring.setAttribute("cy",tip.y.toFixed(1))}
var lm="",stab=0,wait=0;
function frame(){
 raf=0;if(!layer||!layer.isConnected||!MQ.matches)return;
 if(!measure()){layer.classList.remove("on");lm="";stab=0;wait=0;return}
 var shown=layer.classList.contains("on");
 if(!shown){
  /* keep the layer hidden until the book has stopped moving (page flips, fonts, images), so nothing shows in a wrong spot */
  var sig=Math.round(W)+","+Math.round(H)+","+Math.round(tip.x)+","+Math.round(tip.y);
  if(sig===lm)stab++;else{lm=sig;stab=0}
  if(stab<2&&++wait<90){raf=requestAnimationFrame(frame);return}}
 if(!K||K.key!==layer.dataset.k)init(layer.dataset.k,els.length);
 step();draw();
 if(!shown)layer.classList.add("on");
 var mv=0;K.ch.forEach(function(c){c.p.forEach(function(p){mv=Math.max(mv,Math.abs(p.x-p.px)+Math.abs(p.y-p.py))})});
 idle=(mv<.12&&!drag)?idle+1:0;
 if(idle<40)raf=requestAnimationFrame(frame)}
function wake(){idle=0;if(!raf&&layer)raf=requestAnimationFrame(frame)}
function moveTo(e){
 var br=book.getBoundingClientRect(),c=drag.c,x=e.clientX-br.left+drag.ox,y=e.clientY-br.top+drag.oy,
 max=SEG*(c.p.length-2)+ROD-2,dx=x-tip.x,dy=y-tip.y,d=Math.hypot(dx,dy);
 if(d>max){x=tip.x+dx/d*max;y=tip.y+dy/d*max}
 drag.x=Math.max(COL,Math.min(W-COL,x));drag.y=Math.max(COL,Math.min(H-COL,y))}
function bindDrag(el,i){
 el.addEventListener("pointerdown",function(e){
  if(e.button!==0||!K||!K.ch[i])return;e.preventDefault();
  try{el.setPointerCapture(e.pointerId)}catch(x){}
  var br=book.getBoundingClientRect(),c=K.ch[i],C=c.p[lastI(c)];
  drag={c:c,ox:C.x-(e.clientX-br.left),oy:C.y-(e.clientY-br.top),x:C.x,y:C.y};
  el.classList.add("drag");moveTo(e);wake()});
 el.addEventListener("pointermove",function(e){if(drag&&K&&drag.c===K.ch[i])moveTo(e)});
 var up=function(){if(drag&&K&&drag.c===K.ch[i]){drag=null;el.classList.remove("drag");wake()}};
 el.addEventListener("pointerup",up);el.addEventListener("pointercancel",up);el.addEventListener("lostpointercapture",up)}
function mount(){
 if(!MQ.matches){document.querySelectorAll(".kcl").forEach(function(e){e.remove()});layer=null;return}
 var b=document.querySelector(".bkbook");if(!b){layer=null;return}
 var f=favs(),key=f.join("|"),ex=b.querySelector(":scope>.kcl");
 if(!f.length){if(ex)ex.remove();layer=null;return}
 if(ex&&layer===ex&&ex.dataset.k===key&&book===b)return;
 if(ex)ex.remove();
 book=b;drag=null;
 layer=document.createElement("div");layer.className="kcl";layer.dataset.k=key;lm="";stab=0;wait=0;
 var ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");svg.setAttribute("class","kcw");
 paths=[];els=[];rings=[];
 f.forEach(function(){var pa=document.createElementNS(ns,"path");pa.setAttribute("class","kcc");svg.appendChild(pa);paths.push(pa)});
 ring=document.createElementNS(ns,"circle");ring.setAttribute("class","kcr");ring.setAttribute("r","5");svg.appendChild(ring);
 f.forEach(function(){var r=document.createElementNS(ns,"circle");r.setAttribute("class","kcr");r.setAttribute("r","3.5");svg.appendChild(r);rings.push(r)});
 layer.appendChild(svg);
 f.forEach(function(v,i){var el=document.createElement("div");el.className="kct";
  var nm="";try{nm=stname(v)}catch(e){}if(nm)el.title=nm;
  try{el.innerHTML=icon(v,68)}catch(e){}
  layer.appendChild(el);els.push(el);bindDrag(el,i)});
 b.appendChild(layer);
 if(ro)ro.disconnect();
 if(window.ResizeObserver){ro=new ResizeObserver(function(){wake()});ro.observe(b)}
 wake()}
var mo=new MutationObserver(function(){if(qm)return;qm=requestAnimationFrame(function(){qm=0;try{mount()}catch(e){}})});
mo.observe(document.getElementById("main")||document.body,{childList:true,subtree:true});
if(MQ.addEventListener)MQ.addEventListener("change",function(){mount()});
addEventListener("resize",function(){wake()});
try{mount()}catch(e){}
setTimeout(function(){try{mount()}catch(e){}},400);
})();
