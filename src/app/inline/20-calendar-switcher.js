/* calendar view switcher on phones: open and close the Month / Week / Day list */
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(".cal-svt");
 document.querySelectorAll(".cal-sub.open").forEach(x=>{if(!t||!x.contains(t)){x.classList.remove("open");const b=x.querySelector(".cal-svt");if(b)b.setAttribute("aria-expanded","false")}});
 if(t){const w=t.closest(".cal-sub");w.classList.toggle("open");t.setAttribute("aria-expanded",w.classList.contains("open"))}});
addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".cal-sub.open").forEach(x=>{x.classList.remove("open");const b=x.querySelector(".cal-svt");if(b){b.setAttribute("aria-expanded","false");b.focus()}})});
