/* Phone timetable: one day at a time. Swipe or use the day tabs, tap a row to change it, tap Add time for a bottom sheet with start and end pickers.
   Uses the same stored cells and blocks as the grid, so desktop and tablet are unchanged. */
(function(){
 var _in=wkInner,wkDay=null,wkDir=0,wkS=null,FULL=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],NM={1:"Available",2:"Tentative",3:"Busy"};
 var cut=function(t,a,b){var x=t.indexOf(a);if(x<0)return t;var y=t.indexOf(b,x);return y<0?t:t.slice(0,x)+t.slice(y+b.length)};
 var su=function(){return S.wk.step===60?2:1};
 var hrs=function(n){var h=n/2;return(h%1?h.toFixed(1):h)+"h"};
 function ordOk(){var o=wkOrder();if(wkDay==null||o.indexOf(wkDay)<0){var t=new Date().getDay();wkDay=o.indexOf(t)>=0?t:o[0]}return o}
 function runs(d){var out=[],cur=null,st=su();wkUnits().forEach(function(u){var v=wkv(d,u);if(v&&cur&&cur.v===v&&cur.e===u)cur.e=u+st;else if(v){cur={v:v,s:u,e:u+st};out.push(cur)}else cur=null});return out}
 function dayBlocks(d){return(S.wk.blocks||[]).filter(function(b){return b.days.indexOf(d)>=0})}
 function dayCard(o,td){
  var d=wkDay,tabs=o.map(function(x){var n=0;wkUnits().forEach(function(u){if(wkEff(x,u)===1)n+=su()});
   return'<button type="button" class="wkdy'+(x===d?" on":"")+(x===td?" tdy":"")+'" data-wkdp="'+x+'" role="tab" aria-selected="'+(x===d)+'" aria-label="'+FULL[x]+'">'+WKD[x]+"<small>"+(n?hrs(n):"")+"</small></button>"}).join("");
  var items=runs(d).map(function(r){return{s:r.s,h:'<button type="button" class="wkdr k'+r.v+'" data-wkdr="'+r.v+"|"+r.s+"|"+r.e+'"><i class="wkd wk'+r.v+'"></i><span><b>'+wkHM(r.s)+" – "+wkHM(r.e)+"</b><small>"+NM[r.v]+" · "+hrs(r.e-r.s)+"</small></span><em>Edit</em></button>"}})
   .concat(dayBlocks(d).map(function(b){return{s:b.s,h:'<button type="button" class="wkdr bk" data-wkdbk="'+esc(b.id)+'" style="--bc:'+esc(b.color)+'"><i class="bd"></i><span><b>'+esc(b.name)+"</b><small>"+wkHM(b.s)+" – "+wkHM(b.e)+" · "+(b.loc?esc(b.loc):"Block")+"</small></span><em>Edit</em></button>"}}))
   .sort(function(a,b){return a.s-b.s});
  var cls="wkdl"+(wkDir?" s"+wkDir:"");wkDir=0;
  var i=o.indexOf(d),eff=0;wkUnits().forEach(function(u){if(wkEff(d,u)===1)eff+=su()});
  return'<div class="card wkdv"><div class="wkdt" role="tablist" aria-label="Day">'+tabs+'</div>'+
   '<div class="wkdh"><button type="button" class="btn ghost" data-wkdn="-1" aria-label="Previous day"'+(i<=0?" disabled":"")+'>‹</button><div><b>'+FULL[d]+'</b><small>'+(d===td?"Today · ":"")+(eff?hrs(eff)+" available":"Nothing set yet")+'</small></div><button type="button" class="btn ghost" data-wkdn="1" aria-label="Next day"'+(i>=6?" disabled":"")+'>›</button></div>'+
   '<div class="'+cls+'">'+(items.length?items.map(function(x){return x.h}).join(""):'<p class="mini wkde">Nothing set for '+FULL[d]+'.<br>Tap <b>Add time</b> to mark when you are free or busy.</p>')+'</div>'+
   '<div class="wkdf"><button type="button" class="btn wkda" data-wkda="1">'+sv("plus",15,2.5)+'Add time</button>'+(runs(d).length?'<button type="button" class="btn ghost" data-wkdc="1">Clear day</button>':"")+'</div>'+
   '<details class="wkhelp"><summary>How to use the timetable</summary><p class="mini" style="padding:8px 0 0">Swipe left or right, or tap a day tab, to move between days. Tap <b>Add time</b> to mark a stretch as available, tentative or busy, and pick which other days it repeats on. Tap a row to change or remove it. Named blocks show in the list too and open the block editor.</p></details></div>'}
 wkInner=function(){
  var out=_in();if(!wkMob())return out;
  var o=ordOk(),td=new Date().getDay(),i=out.indexOf('<div class="card"><div class="wkpg">');if(i<0)return out;
  out=cut(out.slice(0,i),'<div class="wkm"',"</"+"div>");
  out=cut(out,'<button type="button" class="btn sm" data-wkblk="new">',"</"+"button>");
  return out+dayCard(o,td)};
 function go(delta){var o=wkOrder(),i=o.indexOf(wkDay),n=Math.max(0,Math.min(6,i+delta));if(n===i)return;wkDir=n>i?1:-1;wkDay=o[n];drawWk()}
 /* ---- bottom sheet ---- */
 function sheet(){var d=document.getElementById("wkds");if(!d){d=document.createElement("dialog");d.id="wkds";d.className="wkds";d.setAttribute("aria-label","Edit time");document.body.appendChild(d);
   d.addEventListener("click",sheetClick);d.addEventListener("change",sheetChange);d.addEventListener("cancel",function(){wkS=null})}return d}
 function opts(a,b,sel){var st=su(),r="";for(var u=a;u<=b;u+=st)r+='<option value="'+u+'"'+(u===sel?" selected":"")+">"+wkHM(u)+"</option>";return r}
 function paint(){var d=sheet(),o=wkOrder(),st=su(),lo=Math.min(S.wk.h0*2,wkS.s),hi=Math.max(S.wk.h1*2,wkS.e);
  d.innerHTML='<div class="wkdsh"><b>'+(wkS.edit?"Edit time":"Add time")+'</b><span class="mini" style="padding:0">'+FULL[wkDay]+'</span></div>'+
   '<div class="wkdsg" role="group" aria-label="Status">'+[1,2,3].map(function(v){return'<button type="button" class="btn sm'+(wkS.v===v?"":" ghost")+'" data-wkdsv="'+v+'" aria-pressed="'+(wkS.v===v)+'"><i class="wkd wk'+v+'"></i>'+NM[v]+"</button>"}).join("")+"</div>"+
   '<div class="wkdsr"><label>From<select id="wkdss">'+opts(lo,hi-st,wkS.s)+'</select></label><label>To<select id="wkdse">'+opts(lo+st,hi,wkS.e)+"</select></label></div>"+
   '<div class="wkdsd"><span class="mini" style="padding:0">Also apply to</span><div>'+o.map(function(x){var on=wkS.days.indexOf(x)>=0,me=x===wkDay;return'<button type="button" class="wkdc'+(on?" on":"")+'" data-wkdsd="'+x+'" aria-pressed="'+on+'"'+(me?" disabled":"")+">"+WKD[x]+"</button>"}).join("")+"</div></div>"+
   '<div class="wkdsa">'+(wkS.edit?'<button type="button" class="btn ghost" data-wkdsx="del">Delete</button>':"")+'<span style="flex:1"></span><button type="button" class="btn ghost" data-wkdsx="cancel">Cancel</button><button type="button" class="btn" data-wkdsx="save">Save</button></div>'+
   (wkS.edit?"":'<button type="button" class="btn ghost sm wkdsb" data-wkdsx="block">Make it a named block instead</button>');
  if(!d.open)d.showModal()}
 function openSheet(spec){wkS=spec;wkS.days=[wkDay];paint()}
 function addSpec(){var d=wkDay,lo=S.wk.h0*2,hi=S.wk.h1*2,st=su(),r=runs(d),s=r.length?r[r.length-1].e:Math.max(lo,Math.min(18,hi-st));
  s=Math.max(lo,Math.min(s,hi-st));s-=(s-lo)%st;var e=Math.min(hi,s+4);if(e<=s)e=s+st;return{v:1,s:s,e:e,edit:false}}
 function sheetChange(e){if(!wkS)return;var a=document.getElementById("wkdss"),b=document.getElementById("wkdse");if(!a||!b)return;
  var st=su(),hi=Math.max(S.wk.h1*2,wkS.e);wkS.s=+a.value;wkS.e=+b.value;
  if(wkS.e<=wkS.s){wkS.e=Math.min(hi,wkS.s+st*2);if(wkS.e<=wkS.s)wkS.e=wkS.s+st;b.value=wkS.e}}
 function erase(d,a,b){var st=su();for(var u=a;u<b;u+=st)wkSet(d,u,0)}
 function sheetClick(e){var d=sheet();if(e.target===d){wkS=null;d.close();return}
  var b=e.target.closest&&e.target.closest("[data-wkdsv],[data-wkdsd],[data-wkdsx]");if(!b||!wkS)return;
  if(b.dataset.wkdsv){wkS.v=+b.dataset.wkdsv;return paint()}
  if(b.dataset.wkdsd){var x=+b.dataset.wkdsd,i=wkS.days.indexOf(x);if(i>=0)wkS.days.splice(i,1);else wkS.days.push(x);return paint()}
  var a=b.dataset.wkdsx;
  if(a==="cancel"){wkS=null;return d.close()}
  if(a==="block"){var s0=wkS.s,e0=wkS.e,dd=wkDay;wkS=null;d.close();return wbOpen({days:[dd],s:s0,e:e0})}
  if(a==="del"){erase(wkS.od,wkS.os,wkS.oe);wkS=null;save();d.close();return drawWk()}
  if(a==="save"){var st=su();if(wkS.e<=wkS.s)return;
   if(wkS.edit)erase(wkS.od,wkS.os,wkS.oe);
   wkS.days.forEach(function(x){for(var u=wkS.s;u<wkS.e;u+=st)wkSet(x,u,wkS.v)});
   wkS=null;save();d.close();drawWk()}}
 document.addEventListener("click",async function(e){
  var t=e.target.closest&&e.target.closest("[data-wkdp],[data-wkdn],[data-wkda],[data-wkdr],[data-wkdbk],[data-wkdc]");if(!t||!t.closest("#wkbox"))return;
  var q=t.dataset;
  if(q.wkdp!=null){var o=wkOrder(),n=o.indexOf(+q.wkdp),i=o.indexOf(wkDay);if(n===i)return;wkDir=n>i?1:-1;wkDay=+q.wkdp;return drawWk()}
  if(q.wkdn!=null)return go(+q.wkdn);
  if(q.wkda!=null)return openSheet(addSpec());
  if(q.wkdr!=null){var a=q.wkdr.split("|");return openSheet({v:+a[0],s:+a[1],e:+a[2],od:wkDay,os:+a[1],oe:+a[2],edit:true})}
  if(q.wkdbk!=null)return wbOpen(null,q.wkdbk);
  if(q.wkdc!=null){if(await uiConfirm("Clear everything you set for "+FULL[wkDay]+"? Named blocks stay.")){for(var u=0;u!==48;u++)delete S.wk.cells[wkDay+"|"+u];save();drawWk()}}
 });
 /* swipe sideways on the day list */
 var sx=0,sy=0,sw=false;
 document.addEventListener("touchstart",function(e){var t=e.target.closest&&e.target.closest(".wkdl");sw=!!t&&e.touches.length===1&&wkMob();if(sw){sx=e.touches[0].clientX;sy=e.touches[0].clientY}},{passive:true});
 document.addEventListener("touchend",function(e){if(!sw)return;sw=false;var c=e.changedTouches[0],dx=c.clientX-sx,dy=c.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>1.6*Math.abs(dy))go(dx<0?1:-1)},{passive:true});
 document.addEventListener("touchcancel",function(){sw=false},{passive:true});
})();
