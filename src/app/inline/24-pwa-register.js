/* PWA: register service worker + install prompt (only on http/https, not file://) */
(()=>{
  if(!/^https?:$/.test(location.protocol))return;
  window.mellodiiInstall={ev:null,prompt:async()=>{const e=window.mellodiiInstall.ev;if(!e)return null;e.prompt();const r=await e.userChoice;window.mellodiiInstall.ev=null;return r.outcome}};
  window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();window.mellodiiInstall.ev=e;document.dispatchEvent(new CustomEvent("mellodii-installable"))});
  window.addEventListener("appinstalled",()=>{window.mellodiiInstall.ev=null});
  if(!("serviceWorker" in navigator))return;
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("sw.js").then(reg=>{
      /* apply a downloaded update: right away if one is already waiting at launch (nothing to lose yet),
         otherwise the next time the app is sent to the background, so it never swaps mid-session */
      const apply=w=>{if(w)w.postMessage({type:"SKIP_WAITING"})};
      if(reg.waiting&&navigator.serviceWorker.controller)apply(reg.waiting);
      document.addEventListener("visibilitychange",()=>{if(document.hidden)apply(reg.waiting)});
      document.addEventListener("mellodii-update",e=>{if(document.hidden)apply(e.detail)});
      reg.addEventListener("updatefound",()=>{
        const w=reg.installing;if(!w)return;
        w.addEventListener("statechange",()=>{
          if(w.state==="installed"&&navigator.serviceWorker.controller){
            document.dispatchEvent(new CustomEvent("mellodii-update",{detail:w}));
          }
        });
      });
    }).catch(()=>{});
    let r=false;const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(r||!had)return;r=true;location.reload()});
  });
})();
