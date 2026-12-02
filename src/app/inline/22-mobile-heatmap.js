/* phones: show the most recent weeks of each habit heatmap first (older weeks scroll off to the left) */
(()=>{const mq=matchMedia("(max-width:560px)");const run=()=>{if(!mq.matches)return;document.querySelectorAll(".heat:not([data-sc])").forEach(h=>{if(h.scrollWidth>h.clientWidth){h.dataset.sc="1";h.scrollLeft=h.scrollWidth}})};
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});addEventListener("load",run);run()})();
