/* Sidebar icons (phase 8.2): chunky, two-tone illustrated icons in the style of Duolingo's sidebar.
   Each section has its own hue and a darker "shadow" layer underneath, so it reads like a pressed 3D tile.
   Colours are mid-to-bright with white details, so they work on light, dark and coloured sidebars alike.
   Only the sidebar (aside) uses these; the phone bottom bar keeps its line icons. */
const NAVART=(()=>{
 const W="#ffffff",G="#d5dce6";
 const s=(b)=>`<svg class="nart" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">${b}</svg>`;
 return{
  /* Planner: a house with a red roof */
  dash:s(`<rect x="7" y="15" width="18" height="14" rx="3" fill="#e0a800"/><rect x="7" y="13.5" width="18" height="13.5" rx="3" fill="#ffc800"/>
   <path d="M3.6 15.4 14.3 5.9a2.6 2.6 0 0 1 3.4 0l10.7 9.5a1.7 1.7 0 0 1-1.1 3H4.7a1.7 1.7 0 0 1-1.1-3z" fill="#e03636"/>
   <path d="M3.6 14.2 14.3 4.7a2.6 2.6 0 0 1 3.4 0l10.7 9.5a1.7 1.7 0 0 1-1.1 3H4.7a1.7 1.7 0 0 1-1.1-3z" fill="#ff4b4b"/>
   <rect x="13" y="19.5" width="6" height="8.5" rx="2" fill="#e03636"/><circle cx="17.3" cy="23.8" r=".9" fill="#ffc800"/>`),
  /* Habits: four tiles, one ticked */
  habits:s(`<rect x="4" y="6" width="11" height="11" rx="3.2" fill="#45a302"/><rect x="4" y="4" width="11" height="11" rx="3.2" fill="#58cc02"/>
   <rect x="17" y="6" width="11" height="11" rx="3.2" fill="#6fb816"/><rect x="17" y="4" width="11" height="11" rx="3.2" fill="#89e219"/>
   <rect x="4" y="19" width="11" height="11" rx="3.2" fill="#6fb816"/><rect x="4" y="17" width="11" height="11" rx="3.2" fill="#89e219"/>
   <rect x="17" y="19" width="11" height="11" rx="3.2" fill="#45a302"/><rect x="17" y="17" width="11" height="11" rx="3.2" fill="#58cc02"/>
   <path d="M7 9.6l2.2 2.2L12.4 8" fill="none" stroke="${W}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`),
  /* Insights: three rising bars on a base */
  insights:s(`<rect x="3" y="26.5" width="26" height="3.5" rx="1.75" fill="${G}"/>
   <rect x="5" y="17" width="6" height="10.5" rx="2" fill="#1670c9"/><rect x="5" y="16" width="5" height="11" rx="2" fill="#1c8ef6"/>
   <rect x="13" y="10" width="6" height="17.5" rx="2" fill="#1670c9"/><rect x="13" y="9" width="5" height="18" rx="2" fill="#1c8ef6"/>
   <rect x="21" y="4" width="6" height="23.5" rx="2" fill="#1670c9"/><rect x="21" y="3" width="5" height="24" rx="2" fill="#1c8ef6"/>`),
  /* Tasks: a clipboard with ticked lines */
  tasks:s(`<rect x="5" y="6" width="22" height="24" rx="4" fill="#a35ed6"/><rect x="5" y="4.5" width="22" height="23.5" rx="4" fill="#ce82ff"/>
   <rect x="8.5" y="8.5" width="15" height="16.5" rx="2" fill="${W}"/>
   <rect x="11" y="2.5" width="10" height="5" rx="2" fill="#a35ed6"/>
   <path d="M11 13.2l1.4 1.4 2.4-2.6M11 19.2l1.4 1.4 2.4-2.6" fill="none" stroke="#58cc02" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
   <rect x="16.4" y="12.6" width="5" height="2" rx="1" fill="${G}"/><rect x="16.4" y="18.6" width="5" height="2" rx="1" fill="${G}"/>`),
  /* Goals: an orange flag on a pole */
  goals:s(`<ellipse cx="9" cy="28.6" rx="5.5" ry="1.8" fill="${G}"/><rect x="7.2" y="3" width="3.4" height="26" rx="1.7" fill="#9aa6b8"/>
   <path d="M10.6 5h15.2a1.1 1.1 0 0 1 .9 1.7L23.6 11.5l3.1 4.8a1.1 1.1 0 0 1-.9 1.7H10.6z" fill="#e07f00"/>
   <path d="M10.6 4h15.2a1.1 1.1 0 0 1 .9 1.7L23.6 10.5l3.1 4.8a1.1 1.1 0 0 1-.9 1.7H10.6z" fill="#ff9600"/>
   <circle cx="8.9" cy="3.4" r="2.3" fill="#ffc800"/>`),
  /* Calendar: white page, teal header, one day marked */
  cal:s(`<rect x="4" y="7.5" width="24" height="22" rx="4" fill="${G}"/><rect x="4" y="6" width="24" height="22" rx="4" fill="${W}"/>
   <path d="M4 10a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v3.5H4z" fill="#00b894"/>
   <rect x="9.5" y="3" width="3.4" height="6.5" rx="1.7" fill="#00967a"/><rect x="19.1" y="3" width="3.4" height="6.5" rx="1.7" fill="#00967a"/>
   <rect x="8" y="16.5" width="4" height="3.5" rx="1.2" fill="${G}"/><rect x="14" y="16.5" width="4" height="3.5" rx="1.2" fill="${G}"/><rect x="20" y="16.5" width="4" height="3.5" rx="1.2" fill="#ff4b4b"/>
   <rect x="8" y="22" width="4" height="3.5" rx="1.2" fill="${G}"/><rect x="14" y="22" width="4" height="3.5" rx="1.2" fill="${G}"/>`),
  /* Timer: an indigo stopwatch */
  timer:s(`<rect x="13" y="2" width="6" height="4.5" rx="1.6" fill="#5a4fd8"/><rect x="23.2" y="6.4" width="4" height="3.4" rx="1.4" transform="rotate(40 25.2 8.1)" fill="#5a4fd8"/>
   <circle cx="16" cy="18.6" r="11.5" fill="#5a4fd8"/><circle cx="16" cy="17.4" r="11.5" fill="#7a6cff"/>
   <circle cx="16" cy="17.4" r="8" fill="${W}"/>
   <path d="M16 17.4V12" stroke="#4b4b4b" stroke-width="2.4" stroke-linecap="round"/><path d="M16 17.4l3.2 2" stroke="#ff4b4b" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="17.4" r="1.5" fill="#4b4b4b"/>`),
  /* Notebook: a pink book with pages and a bookmark */
  write:s(`<rect x="6" y="5" width="21" height="25" rx="3.5" fill="#e0609a"/><rect x="8" y="5.5" width="18" height="22" rx="2" fill="${W}"/>
   <rect x="5" y="3" width="20" height="24" rx="3.5" fill="#ff7eb6"/><rect x="8.5" y="3" width="2" height="24" fill="#e0609a"/>
   <rect x="13" y="8.5" width="9" height="2.4" rx="1.2" fill="${W}" opacity=".9"/><rect x="13" y="13" width="6" height="2.4" rx="1.2" fill="${W}" opacity=".7"/>
   <path d="M19.5 3h4v9l-2-1.6-2 1.6z" fill="#ffc800"/>`),
  /* Achievements: a gold trophy */
  ach:s(`<ellipse cx="16" cy="29" rx="8" ry="1.7" fill="${G}"/><rect x="9.5" y="24" width="13" height="5" rx="2" fill="#cd7900"/><rect x="13.5" y="19" width="5" height="6" fill="#e0a800"/>
   <path d="M7.5 7.5H4.8a1.3 1.3 0 0 0-1.3 1.5c.6 4 2.7 6.3 5.6 6.8M24.5 7.5h2.7a1.3 1.3 0 0 1 1.3 1.5c-.6 4-2.7 6.3-5.6 6.8" fill="none" stroke="#e0a800" stroke-width="2.4" stroke-linecap="round"/>
   <path d="M8 5h16v6.5a8 8 0 0 1-16 0z" fill="#e0a800" transform="translate(0 1.3)"/><path d="M8 4h16v6.5a8 8 0 0 1-16 0z" fill="#ffc800"/>
   <path d="M16 6.6l1.1 2.2 2.4.3-1.8 1.7.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.7 2.4-.3z" fill="${W}"/>`),
  /* Guide: a cyan compass */
  guide:s(`<circle cx="16" cy="17.3" r="12.5" fill="#0fa3c0"/><circle cx="16" cy="16" r="12.5" fill="#16c7e8"/><circle cx="16" cy="16" r="8.8" fill="${W}"/>
   <path d="M16 8.6l2.6 7.4h-5.2z" fill="#ff4b4b"/><path d="M16 23.4l-2.6-7.4h5.2z" fill="#9aa6b8"/><circle cx="16" cy="16" r="1.6" fill="#4b4b4b"/>`),
  /* Settings: a grey gear */
  set:s(`<g transform="translate(0 1.4)"><path fill="#7c889a" d="M14 3h4l.7 3.4 2.4 1 2.9-1.9 2.8 2.8-1.9 2.9 1 2.4L29 14v4l-3.4.7-1 2.4 1.9 2.9-2.8 2.8-2.9-1.9-2.4 1-.7 3.1h-4l-.7-3.4-2.4-1-2.9 1.9-2.8-2.8 1.9-2.9-1-2.4L3 18v-4l3.4-.7 1-2.4-1.9-2.9 2.8-2.8 2.9 1.9 2.4-1z"/></g>
   <path fill="#9aa6b8" d="M14 3h4l.7 3.4 2.4 1 2.9-1.9 2.8 2.8-1.9 2.9 1 2.4L29 14v4l-3.4.7-1 2.4 1.9 2.9-2.8 2.8-2.9-1.9-2.4 1-.7 3.1h-4l-.7-3.4-2.4-1-2.9 1.9-2.8-2.8 1.9-2.9-1-2.4L3 18v-4l3.4-.7 1-2.4-1.9-2.9 2.8-2.8 2.9 1.9 2.4-1z"/>
   <circle cx="16" cy="16" r="5" fill="${W}"/><circle cx="16" cy="16" r="2.2" fill="#9aa6b8"/>`)};
})();
/* Tools (phone bottom bar): four coloured tiles */
NAVART.tools=`<svg class="nart" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
 <rect x="4" y="6" width="11" height="11" rx="3.4" fill="#e03636"/><rect x="4" y="4" width="11" height="11" rx="3.4" fill="#ff4b4b"/>
 <rect x="17" y="6" width="11" height="11" rx="3.4" fill="#1670c9"/><rect x="17" y="4" width="11" height="11" rx="3.4" fill="#1c8ef6"/>
 <rect x="4" y="19" width="11" height="11" rx="3.4" fill="#e0a800"/><rect x="4" y="17" width="11" height="11" rx="3.4" fill="#ffc800"/>
 <rect x="17" y="19" width="11" height="11" rx="3.4" fill="#45a302"/><rect x="17" y="17" width="11" height="11" rx="3.4" fill="#58cc02"/></svg>`;
/* Buddy: a little pink blob with a sprout */
NAVART.pet=`<svg class="nart" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
 <path d="M16 3.5v4" stroke="#45a302" stroke-width="2" stroke-linecap="round"/><path d="M16 5.5c-3.5-3-7-1.5-7 .5 3 1.5 5.5 1 7-.5z" fill="#58cc02"/><path d="M16 5c2.5-3 6.5-2.5 6.5-.5-2.5 2-5 2-6.5.5z" fill="#7ad83a"/>
 <path d="M16 9.5c7.5 0 11.5 6 11.5 12.5 0 6-4.5 8-11.5 8S4.5 28 4.5 22c0-6.5 4-12.5 11.5-12.5z" fill="#e0457a"/>
 <path d="M16 8.5c7.5 0 11.5 6 11.5 12.5 0 6-4.5 7.5-11.5 7.5S4.5 27 4.5 21c0-6.5 4-12.5 11.5-12.5z" fill="#ff6b9a"/>
 <ellipse cx="16" cy="24" rx="6.5" ry="4" fill="#ffb3cb"/><ellipse cx="12" cy="18.5" rx="1.7" ry="2.2" fill="#3a2433"/><ellipse cx="20" cy="18.5" rx="1.7" ry="2.2" fill="#3a2433"/>
 <path d="M14 22q2 2 4 0" stroke="#3a2433" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M8.5 15a6 6 0 0 1 3-3" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".7"/></svg>`;
/* sections that share an artwork */
NAVART.journal=NAVART.notes=NAVART.docs=NAVART.write;
function navArt(){
 document.querySelectorAll("aside .nav[data-v]").forEach(b=>{const a=NAVART[b.dataset.v],w=b.querySelector(".nw");if(!a||!w)return;
  const old=w.querySelector("svg:not(.nart)");if(old)old.remove();if(!w.querySelector(".nart"))w.insertAdjacentHTML("afterbegin",a)});
 const st=document.querySelector("aside #set .nw");if(st){const o=st.querySelector("svg:not(.nart)");if(o)o.remove();if(!st.querySelector(".nart"))st.insertAdjacentHTML("afterbegin",NAVART.set)}}
navArt();
/* anything that rebuilds a sidebar button (feature toggles, settings label) gets its artwork back */
{const nv=document.getElementById("navs");if(nv){let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;navArt()})}).observe(nv,{childList:true,subtree:true})}}
