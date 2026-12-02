/* Planner redraws: patch only what changed instead of replacing the whole page.
   Replacing every node re-created every <img>, so animated stickers restarted from frame 1 and the images re-decoded
   after the notebook-line snapping had already measured the page, which left the right page mis-sized. */
(function(){
 var XH="http://www.w3.org/1999/xhtml";
 function sig(e){return e.outerHTML.replace(/ ?min-height: ?[\d.]+px;?/g,"").replace(/ style=""/g,"")}
 function attrs(a,b){
  var i,x;
  for(i=a.attributes.length-1;i>=0;i--){x=a.attributes[i].name;if(!b.hasAttribute(x))a.removeAttribute(x)}
  for(i=0;i<b.attributes.length;i++){x=b.attributes[i];if(a.getAttribute(x.name)!==x.value)a.setAttribute(x.name,x.value)}
 }
 function mm(o,n){
  var oc=[].slice.call(o.childNodes),nc=[].slice.call(n.childNodes),i,a,b;
  for(i=0;i<nc.length;i++){
   a=oc[i];b=nc[i];
   if(!a){o.appendChild(b);continue}
   if(a.nodeType!==b.nodeType||(a.nodeType===1&&a.tagName!==b.tagName)){o.replaceChild(b,a);continue}
   if(a.nodeType!==1){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;continue}
   /* unchanged: isEqualNode is a native compare with no strings built. Only an element with inline styles needs the slower
      text compare that ignores the min-height the line snapping adds (serializing every level made each redraw O(size x depth)) */
   if(a.isEqualNode(b)||(a.hasAttribute("style")&&sig(a)===sig(b)))continue;
   if(/^(INPUT|TEXTAREA|SELECT|IMG|CANVAS|VIDEO|use)$/.test(a.tagName)){o.replaceChild(b,a);continue}
   attrs(a,b);mm(a,b);
  }
  while(o.childNodes.length>nc.length)o.removeChild(o.lastChild);
 }
 window.mainMorph=function(h){
  try{
   var m=document.getElementById("main");if(!m||!m.querySelector(".bkw"))return false;
   var t=document.createElement("template");t.innerHTML=h;
   if(!t.content.querySelector(".bkw"))return false;
   mm(m,t.content);return true;
  }catch(e){return false}
 };
 /* an image that finishes loading changes the page height: re-snap the ruled lines once it has */
 document.addEventListener("load",function(e){var t=e.target;if(t&&t.tagName==="IMG"&&t.closest&&t.closest(".bkpg")&&typeof bkSnapSoon==="function")bkSnapSoon()},true);
})();
