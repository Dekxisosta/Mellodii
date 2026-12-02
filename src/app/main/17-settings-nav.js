/* Settings navigation (phase 8.2): groups, icons and one-line descriptions for every category,
   search on every screen size (it also matches the settings inside each page, not only page names),
   calmer focus when the dialog opens, and a confirm step for "Reset look".
   Runs after 08-themes-tasks.js, which builds the phone list/page mode and the search box. */
(()=>{
 const d=$("#udlg"),nav=$("#snav"),sm=$("#smob"),q=$("#smq"),no=$("#smno");
 if(!d||!nav)return;
 const I={
  "sec-dash":"M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6",
  "sec-layout":"M4 4h16v16H4zM4 9h16M9 9v11",
  "sec-adhd":"M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z",
  "sec-look":"M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.9 1.4-1.8-.4-1.1.4-2.2 1.6-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10zM7.5 11.5h.01M10 7.5h.01M14.5 7.5h.01M17 11h.01",
  "sec-type":"M4 7V5h16v2M12 5v14M9 19h6",
  "sec-planner":"M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11",
  "sec-notebook":"M4 5h7v6H4zM13 5h7v14h-7zM4 13h7v6H4z",
  "sec-stickers":"M20 13V6a3 3 0 0 0-3-3H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h6zM13 21v-4a4 4 0 0 1 4-4h3M9 10h.01M15 10h.01",
  "sec-sounds":"M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H5a1 1 0 0 1-1-1zM20 15h-3v5h2a1 1 0 0 0 1-1z",
  "sec-packs":"M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z",
  "sec-data":"M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  "sec-legal":"M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3"};
 const G=[
  ["General",[["sec-dash","What the dashboard shows, features on or off"],["sec-layout","Spacing, scale, sidebar and navigation"],["sec-adhd","Calm view, quick capture, reminders"]]],
  ["Appearance",[["sec-look","Themes, navbar, sidebar, background"],["sec-type","Fonts and text size"],["sec-planner","Paper, cover and banner image"],["sec-notebook","How the overview cards are arranged"]]],
  ["Content",[["sec-stickers","Your sticker library and categories"],["sec-sounds","Timer sounds and volume"],["sec-packs","Ready-made habit and goal bundles"]]],
  ["Data & privacy",[["sec-data","Backup, sync, export and reset"],["sec-legal","How your data is handled"]]]];
 const svg=p=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
 /* rebuild the list in group order; the buttons themselves are kept, so every existing handler still works */
 const btn=id=>nav.querySelector(`[data-sec="${id}"]`);
 if(sm)nav.prepend(sm);
 G.forEach(([g,items])=>{const h=document.createElement("div");h.className="sgh";h.textContent=g;h.setAttribute("role","presentation");nav.appendChild(h);
  items.forEach(([id,ds])=>{const b=btn(id);if(!b)return;const t=(b.querySelector(".tt")||b).textContent.trim();
   b.innerHTML=`<span class="si">${svg(I[id]||I["sec-layout"])}</span><span class="tx"><span class="tt">${esc(t)}</span><span class="sds">${esc(ds)}</span></span>`;
   b.setAttribute("aria-description",ds);nav.appendChild(b)})});
 /* any category not in the groups (added later) goes to the end, untouched */
 nav.querySelectorAll("[data-sec]").forEach(b=>{if(!G.some(g=>g[1].some(i=>i[0]===b.dataset.sec)))nav.appendChild(b)});

 /* search: page names, descriptions, and the names of the settings on each page */
 const hay=b=>{const s=document.getElementById(b.dataset.sec);let t=b.textContent;
  if(s){s.querySelectorAll("h3,h4,label,summary,.srow b,[role=tab],.tb b,.shd p,.sd").forEach(e=>{t+=" "+e.textContent});
   /* plus every short piece of text (option names, button labels, small headings like "Density") */
   s.querySelectorAll("*").forEach(e=>{let o="";e.childNodes.forEach(c=>{if(c.nodeType===3)o+=c.textContent});o=o.trim();if(o.length>1&&o.length<40)t+=" "+o})}
  return t.toLowerCase()};
 const filt=()=>{if(!q)return;const w=q.value.toLowerCase().split(/\s+/).filter(Boolean);let n=0;
  nav.querySelectorAll("[data-sec]").forEach(b=>{const ok=!w.length||w.every(x=>hay(b).includes(x));b.classList.toggle("sx-h",!ok);if(ok)n++});
  nav.querySelectorAll(".sgh").forEach(h=>{let e=h.nextElementSibling,any=false;while(e&&!e.classList.contains("sgh")){if(e.dataset.sec&&!e.classList.contains("sx-h"))any=true;e=e.nextElementSibling}h.hidden=!any});
  if(no)no.hidden=n>0;nav.classList.toggle("sq-on",w.length>0);
  /* tablet/desktop: if the open page is filtered out, show the first match right away (on phones the list stays put) */
  if(w.length&&n&&innerWidth>640){const on=nav.querySelector("[data-sec].on");if(!on||on.classList.contains("sx-h")){const f=nav.querySelector("[data-sec]:not(.sx-h)");if(f)f.click()}}};
 if(q){q.addEventListener("input",()=>setTimeout(filt,0));q.addEventListener("search",()=>setTimeout(filt,0));
  q.addEventListener("keydown",e=>{if(e.key==="Escape"&&q.value){e.preventDefault();e.stopPropagation();q.value="";filt()}})}

 /* opening: no stray focus ring on the first category. Mouse and keyboard users land in search, touch users on the title (no keyboard pop-up) */
 const fine=matchMedia("(pointer:fine)"),h2=$("#sh2");
 const _o=window.openSettings;window.openSettings=function(id){const was=d.open,r=_o.apply(this,arguments);
  if(!was){if(q&&!id){q.value="";filt()}requestAnimationFrame(()=>{if(fine.matches&&q&&!id&&innerWidth>640)q.focus({preventScroll:true});else if(h2)h2.focus({preventScroll:true})})}
  const on=nav.querySelector("[data-sec].on");if(on&&innerWidth>640)on.scrollIntoView({block:"nearest"});return r};

 /* theme tabs: keep the chosen tab in view when the strip scrolls (phones) */
 const lkt=$("#lkt");if(lkt)lkt.addEventListener("click",e=>{const b=e.target.closest("[data-lk]");if(b)b.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"})});

 /* Reset look: say what it does and ask first */
 const rs=$("#urs");if(rs&&rs.onclick){const go=rs.onclick;rs.onclick=async e=>{
  if(!await uiConfirm("Theme, colors, fonts, spacing and layout go back to their defaults. Your habits, tasks, notes and other data are not touched.",{ok:"Reset look",title:"Reset the look?",danger:false}))return;go.call(rs,e)}}
 /* the phone back button re-runs the older keyword-only filter; run ours after it */
 const bk=$("#sback");if(bk)bk.addEventListener("click",()=>setTimeout(filt,0));
 filt();
})();
