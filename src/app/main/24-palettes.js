/* ===== Theme palettes (phase 8.2d) =====
   Every theme now carries a five-colour palette instead of a single accent hue:
   p1 is the accent, p2..p5 are its companions. They're exposed as --p1..--p5 (plus --acc2..--acc5)
   and used for the navbar texture, planner tabs and washi tape, progress bars, the focus-roll
   capsules, theme previews and other small accents. */
function THPAL(){return{
 light:["#4350c9","#ff7a59","#ffc23d","#22b39a","#b26cf0"],
 paper:["#b0502a","#e0a43a","#6b8f71","#c7708a","#4a6fa5"],
 matcha:["#3b7651","#e8a33d","#d9776b","#6f97c9","#a585c9"],
 rose:["#b23d66","#f29a6b","#8e6cc8","#efbd45","#3fa39e"],
 ocean:["#0e6f8a","#2fbfc0","#f2a65a","#e86f8a","#6a78d1"],
 dark:["#8b93ff","#ff8fab","#ffd166","#5fd3b8","#c49bff"],
 midnight:["#6aa8ff","#b69cff","#ff9ec2","#ffd27a","#4fd1bf"],
 forest:["#6ccf95","#e9c46a","#f4a261","#8fb8f4","#e07a8b"],
 mocha:["#e3a65f","#de7b6c","#9cc59a","#c3a0e8","#7fb4d9"],
 black:["#9aa3ff","#ff7eb6","#ffd36b","#59e3c6","#ff9f59"],
 contrast:["#000000","#1747b5","#b3123f","#006d5f","#a35a00"]}}
function thPal(id){var P=THPAL();return P[id]||P.light}
(function(){var P=THPAL(),css="",v=function(a){return"--p1:"+a[0]+";--p2:"+a[1]+";--p3:"+a[2]+";--p4:"+a[3]+";--p5:"+a[4]};
 css+=":root{"+v(P.light)+"}";for(var k in P)css+=":root[data-theme="+k+"]{"+v(P[k])+"}";
 var s=document.createElement("style");s.id="thpal";s.textContent=css;document.head.appendChild(s)})();
