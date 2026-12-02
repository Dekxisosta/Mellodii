(function(){
 function sync(){var h=$("#ustrh"),p=$("#ustrp");if(!h||!p)return;h.value=UI.sth;p.value=UI.stp;$("#ustrhv").textContent=UI.sth+"px";$("#ustrpv").textContent=UI.stp+"%";drawPre()}
 function drawPre(){var el=$("#ustrg");if(!el)return;el.innerHTML=STRIP_PRESETS.map(function(x){var on=UI.strip==="p:"+x.id;return '<button type="button" data-ps="'+x.id+'" aria-pressed="'+on+'"><i style="background-image:url(\''+x.t+'\')"></i>'+x.name+"</button>"}).join("")}
 function redraw(){drawPre();if(typeof render==="function")render()}
 $("#ustrg").onclick=function(e){var b=e.target.closest("[data-ps]");if(!b)return;UI.strip="p:"+b.dataset.ps;UI.stpos=null;saveUI();redraw()};
 $("#ustrip").onclick=function(){$("#ustripf").click()};
 $("#ustripr").onclick=function(){if(!UI.strip)return uiAlert("Choose a banner image first.");var d=$("#udlg");if(d&&d.open)d.close();rpStrip(document.querySelector(".bkstrip"))};
 $("#ustripx").onclick=function(){UI.strip="";UI.stpos=null;saveUI();redraw()};
 $("#ustripf").onchange=function(e){var f=e.target.files[0];e.target.value="";if(!f)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){if(!im.width||!im.height)return uiAlert("That image could not be used.");var k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);var prev=UI.strip,prevPos=UI.stpos;UI.strip=c.toDataURL("image/jpeg",.8);UI.stpos=null;if(!saveUI()){UI.strip=prev;UI.stpos=prevPos;saveUI();return uiAlert("That image is too large to store in this browser. Try a smaller one.")}redraw()};im.onerror=function(){uiAlert("That file is not a usable image.")};im.src=r.result};r.readAsDataURL(f)};
 $("#ustrh").oninput=function(e){UI.sth=+e.target.value;$("#ustrhv").textContent=UI.sth+"px";saveUI();redraw()};
 $("#ustrp").oninput=function(e){UI.stp=+e.target.value;if(UI.stpos)UI.stpos.y=UI.stp;$("#ustrpv").textContent=UI.stp+"%";saveUI();redraw()};
 var o=syncUI;syncUI=function(){o.apply(this,arguments);sync()};sync();
})();
