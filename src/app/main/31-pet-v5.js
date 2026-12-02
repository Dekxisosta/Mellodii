/* ===== Buddy v5 (phase 8.3g) =====
   - Feed / Play / Pet update the console in place: only the buddy, the status chips, the speech line,
     the buttons and the earn line change. The scene (clouds, snow, petals) keeps running untouched.
   - Pet dialogs close when you leave the Buddy page.
   - Planner: a tiny console with just your buddy in it, next to the profile; tap to open Buddy. */
function petRefresh(){var dev=document.querySelector("main[data-view=pet] .pdev");if(view!=="pet"||!dev)return render();
 var I=petInfo(),fx=petFx;petFx="";var say=petSay||petLine(I);petSay="";
 var tmp=document.createElement("div");tmp.innerHTML=petDev(I,fx,say);var nd=tmp.firstElementChild;if(!nd)return render();
 var sw=function(sel,mode){var a=dev.querySelector(sel),b=nd.querySelector(sel);if(!a||!b)return;if(mode==="html")a.innerHTML=b.innerHTML;else if(mode==="text")a.textContent=b.textContent;else a.replaceWith(b)};
 sw(".ppet");sw(".pstat","html");sw(".psay","text");sw(".pctl");sw(".pdtop .plv","html");
 var e=document.querySelector("main[data-view=pet] .pearn2");if(e){var t2=document.createElement("div");t2.innerHTML=petEarn(I);if(t2.firstElementChild)e.replaceWith(t2.firstElementChild)}
 var sb=document.querySelector("main[data-view=pet] .pshopb b");if(sb)sb.textContent=petCoins(I);
 try{drawBadge()}catch(x){}}
/* close the pet dialogs whenever the page changes */
var _renderPV5=render;render=function(){if(view!=="pet")["petshop","petdlg"].forEach(function(id){var d=document.getElementById(id);if(d&&d.open)d.close()});return _renderPV5.apply(this,arguments)};
/* planner: a tiny console, no text */
bkBuddy=function(){if(!plug("pet"))return"";var I;try{I=petInfo()}catch(e){return""}var p=I.p,J=Object.assign({},I,{face:I.face==="sleep"||I.face==="egg"||I.face==="miss"?I.face:"happy"}),bg=p.bg||"meadow";
 return`<button type="button" class="bkbud3" data-gg="pet" aria-label="Open Buddy: ${esc(p.name)}" title="${esc(p.name)}"><span class="pdev mini ${petDevCls(p)}"><span class="pbez"><span class="pscr mini bg-${bg} skin-${esc(p.col||"yellow")}">${petScene(bg)}<span class="mkpet">${petSVG(J,{sz:40})}</span></span></span><span class="pmb2"><i></i><i></i><i></i></span></span>${I.treats?`<b class="bkbud3n">${I.treats}</b>`:""}</button>`};
/* a richer default scene: layered hills, a tree, a fence and flowers */
var _petScene1=petScene;petScene=function(bg,night){if(bg!=="meadow")return _petScene1(bg,night);
 return`<div class="psky"></div><div class="pdc"><i class="psun"></i><i class="pcl c1"></i><i class="pcl c2"></i><i class="phill h1"></i><i class="phill h2"></i><i class="ptree2"></i><i class="pfence"></i>${[12,24,70,84,92].map(function(x,i){return`<i class="pflw f${i%3}" style="left:${x}%"></i>`}).join("")}</div><div class="pgr"></div>`};
/* ===== no flash on load (phase 8.3g) =====
   After every applyUI, the theme attributes and CSS variables on <html> are snapshotted to localStorage.
   A tiny script in <head> restores them before the first paint, so dark/custom themes don't flash light.
   The page also stays hidden (themed background only) until the first full render, instead of showing a
   half-built sidebar for a moment. */
(function(){var A=applyUI;applyUI=function(){var r=A.apply(this,arguments);try{var h=document.documentElement,d={};for(var k in h.dataset)d[k]=h.dataset[k];
 var cs=getComputedStyle(h),v={};["--bg","--panel","--ink","--mute","--line","--acc","--accsoft","--cell","--onacc","--pgbg","--pgink"].forEach(function(k){var x=cs.getPropertyValue(k).trim();if(x&&x.length<80)v[k]=x});
 localStorage.setItem("mellodii-boot",JSON.stringify({d:d,v:v}))}catch(e){}return r};
 var done=function(){requestAnimationFrame(function(){requestAnimationFrame(function(){var h=document.documentElement;(window.__bootV||[]).forEach(function(k){h.style.removeProperty(k)});window.__bootV=[];try{applyUI()}catch(e){}if(window.__stWait){window.__stReveal=function(){h.classList.remove("app-pre")};return}h.classList.remove("app-pre")})})};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",done);else done()})();
