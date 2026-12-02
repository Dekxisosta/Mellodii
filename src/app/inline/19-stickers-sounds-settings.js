/* Settings > Stickers & sounds: create, read, update and delete your own stickers and sounds */
(function(){
 var q$=function(x){return document.querySelector(x)},mdq="",mdt=0;
 var kb=function(n){return n>=1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB"};
 var lock=function(t){return '<span class="mdbi" title="Built in. Cannot be deleted.">'+sv("lock",11,2.4)+(t||"Built in")+'</span>'};
 var btn=function(a,id,ic,lab,ex){return '<button type="button" class="btn ghost sm" '+a+'="'+esc(id)+'" '+(ex||"")+'>'+sv(ic,14)+lab+'</button>'};
 function stRow(k){var u=usage(k.id),n=u.j+u.h,cs=S.scats||[],
  o='<option value="">Uploads (no category)</option>'+cs.map(function(c){return '<option value="'+esc(c)+'"'+(k.cat===c?" selected":"")+'>'+esc(c)+'</option>'}).join("");
  return '<div class="mdr"><span class="stk big" aria-hidden="true"><img src="'+k.data+'" alt=""></span><div class="mdn"><input type="text" data-mdren="'+k.id+'" maxlength="30" value="'+esc(k.name)+'" aria-label="Sticker name">'+
   '<div class="mdm"><select data-mdcat="'+k.id+'" aria-label="Category for '+esc(k.name)+'">'+o+'</select><span class="mini" style="padding:0">'+n+' use'+(n===1?"":"s")+'</span></div></div>'+
   '<div class="mdb">'+btn("data-mded",k.id,"pen","Edit",'aria-label="Edit '+esc(k.name)+'"')+btn("data-mddel",k.id,"tmtrash","Delete",'aria-label="Delete '+esc(k.name)+'"')+'</div></div>'}
 function drawSt(){var all=S.stickers||[],f=mdq.trim().toLowerCase(),L=f?all.filter(function(k){return k.name.toLowerCase().indexOf(f)>=0}):all;
  q$("#mdstl").innerHTML='<div class="mdh">Uploaded · '+all.length+(f?" ("+L.length+" shown)":"")+'</div>'+(L.length?L.map(stRow).join(""):'<p class="mini" style="padding:10px 0">'+(all.length?"No stickers match “"+esc(mdq.trim())+"”.":"No uploaded stickers yet. Press Add stickers.")+'</p>');
  var T=S.trash||[];
  q$("#mdstt").innerHTML=T.length?'<details class="mdd"><summary>Recently deleted · '+T.length+'</summary><p class="mini" style="padding:8px 0 0">Anything that used a deleted sticker shows a placeholder until you restore it.</p>'+T.map(function(t){return '<div class="mdr"><span class="stk big" aria-hidden="true"><img src="'+t.data+'" alt=""></span><div class="mdn"><span class="mdt">'+esc(t.name)+'</span><span class="mini" style="padding:0">Deleted '+esc(t.at||"")+'</span></div><div class="mdb">'+btn("data-mdtr",t.id,"repeat","Restore")+btn("data-mdtx",t.id,"tmtrash","Delete forever")+'</div></div>'}).join("")+'<div class="row" style="margin-top:10px"><button type="button" class="btn ghost sm" data-mdtclr="1">Empty recently deleted</button></div></details>':"";
  var C=stCats(GL);
  q$("#mdstb").innerHTML='<details class="mdd"><summary>Built-in stickers · '+GL.length+'</summary><p class="mini" style="padding:8px 0 0">'+lock("Built in")+' These ship with mellodii and cannot be edited or deleted.</p>'+C.map(function(c){return '<div class="mdg"><b>'+esc(c[0])+'</b><div class="tray">'+c[1].map(function(v){return '<span class="stk" title="'+esc(stname(v))+'">'+icon(v,20)+'</span>'}).join("")+'</div></div>'}).join("")+'</details>'}
 function drawSn(){var sd=S.tsnd,cs=sd.cs||[],used=function(k){return S.timers.filter(function(t){return t.snd&&(t.snd.f===k||(t.mode==="pomo"&&t.snd.b===k))}).length},
  row=function(k,n,c){var o=tmSV(k),u=used(k);
   return '<div class="mdr"><div class="mdn">'+(c?'<input type="text" data-mdsren="'+c.id+'" maxlength="40" value="'+esc(n)+'" aria-label="Sound name">':'<span class="mdt">'+esc(n)+'</span>')+
    '<div class="mdm">'+(c?'<span class="mdbi">Added by you · '+kb(Math.round(c.data.length*.75))+'</span>':lock("Built in"))+'<span class="mini" style="padding:0">'+(u?"used by "+u+" timer"+(u>1?"s":""):"not used")+' · volume '+o.v+'% · pitch '+tmPF(o.p)+'</span></div></div>'+
    '<div class="mdb">'+btn("data-tsplay",k,"tmsnd","Play")+btn("data-tsed",k,"pen","Edit",'aria-label="Edit '+esc(n)+'"')+(c?btn("data-tcdel",c.id,"tmtrash","Delete",'aria-label="Delete '+esc(n)+'"'):"")+'</div></div>'};
  q$("#mdsnl").innerHTML=['a','b','beep'].map(function(k){return row(k,SNDN[k])}).join("")+cs.map(function(c){return row("c:"+c.id,c.name,c)}).join("");
  var v=q$("#mdvol");if(v&&document.activeElement!==v){v.value=sd.vol;q$("#mdvoll").textContent=sd.vol+"%"}
  q$("#mdslots").textContent=(TSMAX-cs.length)+" slot"+(TSMAX-cs.length===1?"":"s")+" left"}
 window.drawMedia=function(){if(!q$("#sec-stickers")||!q$("#udlg").open)return;try{drawSt();drawSn()}catch(e){console.error("mellodii: stickers & sounds list failed",e)}};
 function later(){clearTimeout(mdt);mdt=setTimeout(window.drawMedia,40)}
 var _save=window.save;window.save=function(){var r=_save.apply(this,arguments);later();return r};
 var _os=window.openSettings;window.openSettings=function(){var r=_os.apply(this,arguments);window.drawMedia();return r};
 ["#sdlg","#tsedlg","#scdlg"].forEach(function(s){var d=q$(s);if(d)d.addEventListener("close",later)});
 var sec=q$("#sbody");
 sec.addEventListener("click",async function(e){var b,g=function(x){return e.target.closest(x)},K=function(id){return S.stickers.find(function(k){return k.id===id})};
  if(g("[data-mdadd]"))return q$("#upf").click();
  if(b=g("[data-mded]")){return openSk(b.dataset.mded)}
  if(b=g("[data-mddel]")){var k=K(b.dataset.mddel);if(k)await delStk(k);return}
  if(b=g("[data-mdtr]")){var t=S.trash.find(function(x){return x.id===b.dataset.mdtr});if(t){S.trash=S.trash.filter(function(x){return x!==t});S.stickers.push(Object.assign({id:t.id,name:t.name,data:t.data},t.cat&&S.scats.indexOf(t.cat)>=0?{cat:t.cat}:{}));save();render()}return}
  if(b=g("[data-mdtx]")){if(await uiConfirm("Delete this sticker forever? Anything that used it will keep a placeholder.")){S.trash=S.trash.filter(function(x){return x.id!==b.dataset.mdtx});save();render()}return}
  if(g("[data-mdtclr]")){if(await uiConfirm("Delete all "+S.trash.length+" recently deleted stickers forever? Anything that used them will keep a placeholder.")){S.trash=[];save();render()}return}});
 sec.addEventListener("change",function(e){var el=e.target,d=el.dataset;
  if(d.mdren){var k=S.stickers.find(function(x){return x.id===d.mdren});if(k){k.name=el.value.trim().slice(0,30)||k.name;el.value=k.name;save();render()}}
  else if(d.mdcat!=null){var k2=S.stickers.find(function(x){return x.id===d.mdcat});if(k2){if(el.value&&S.scats.indexOf(el.value)>=0)k2.cat=el.value;else delete k2.cat;save();render()}}
  else if(d.mdsren){var c=(S.tsnd.cs||[]).find(function(x){return x.id===d.mdsren});if(c){c.name=el.value.trim().slice(0,40)||c.name;el.value=c.name;save();if(view==="timer")render()}}
  else if(el.id==="mdvol"){S.tsnd.vol=+el.value;save();tmPlay(S.tsnd.f||"a",S.tsnd.vol)}});
 sec.addEventListener("input",function(e){if(e.target.id==="mdq"){mdq=e.target.value;try{drawSt()}catch(x){}}else if(e.target.id==="mdvol")q$("#mdvoll").textContent=e.target.value+"%"});
})();
