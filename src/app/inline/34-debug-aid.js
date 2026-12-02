/* Debug aid: open the page with #dbg on the end of the address to see an on-screen list of what caused each redraw. */
(function(){
 if(location.hash!=="#dbg")return;
 var last="(none yet)",n=0,box=document.createElement("div"),lines=[];
 box.style.cssText="position:fixed;left:8px;bottom:8px;z-index:99999;max-width:min(92vw,520px);max-height:40vh;overflow:auto;background:rgba(0,0,0,.82);color:#9f9;font:11px/1.35 monospace;padding:6px 8px;border-radius:8px;pointer-events:none;white-space:pre-wrap";
 document.body.appendChild(box);
 function d(t){var x=t&&t.tagName?t.tagName.toLowerCase()+(t.id?"#"+t.id:"")+(t.className&&typeof t.className==="string"?"."+t.className.trim().split(/\s+/).slice(0,2).join("."):""):"?";var a=t&&t.closest&&t.closest("[data-bkt],[data-bkn],[data-bkgo],[data-bkc],[data-gg],[data-a],[data-q]");return x+(a&&a!==t?" in "+a.tagName.toLowerCase()+"["+[].slice.call(a.attributes).filter(function(q){return /^data-/.test(q.name)}).map(function(q){return q.name+"="+q.value.slice(0,18)}).join(" ")+"]":"")}
 ["pointerdown","click","keydown","change","input"].forEach(function(t){document.addEventListener(t,function(e){last=e.type+" on "+d(e.target)},true)});
 var r=window.render;
 window.render=function(){n++;var st=(new Error().stack||"").split("\n").slice(2,5).map(function(x){return x.replace(/^\s*at\s+/,"").replace(/\(?(blob:|https?:|file:)[^)\s]*\/([^\/)\s]*)/,"$2").slice(0,70)}).join(" < ");
  lines.unshift("#"+n+" render after "+last+"\n   "+st);lines=lines.slice(0,5);box.textContent=lines.join("\n");return r.apply(this,arguments)};
 var o=location.reload;try{location.reload=function(){lines.unshift("location.reload() called");box.textContent=lines.join("\n");return o.apply(location,arguments)}}catch(e){}
})();
