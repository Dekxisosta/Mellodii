/* ===== Buddy goes pixel, and becomes a duck (phase 8.3b) =====
   The buddy is drawn from small pixel sprites (one cell = one SVG rect, crisp edges) instead of
   smooth vector shapes. Stages: a speckled egg, a round duckling, then a proper duck that gets
   bigger at Kid, Teen and Adult. Faces swap a few pixels (open eyes that blink, ^ ^ when joyful,
   closed when asleep, a tear when it misses you); accessories are little sprites placed on the head. */
function DUCK(){return{
 baby:{w:14,eye:[3,7],top:[0,5],neck:7,beak:[4,11],rows:[
  "....oooo......",
  "...obbbbo.....",
  "..obbbbbbo....",
  "..obwbbbbo....",
  "..obbbbbbookk.",
  "..obpbbbbokkko",
  ".obbbbbbbbook.",
  "obbbbbbbbbbo..",
  "obbddbbbllbo..",
  "obbbddbllllo..",
  ".obbbbbllllo..",
  "..obbbbbbbo...",
  "...ooooooo....",
  "...kk...kk....",
  "..kkk..kkk...."]},
 adult:{w:20,eye:[3,12],top:[0,9],neck:8,beak:[5,15],rows:[
  ".......oooooo.......",
  "......obbbbbbo......",
  ".....obwbbbbbbo.....",
  ".....obwbbbbbbo.....",
  ".....obbbbbbbbookk..",
  ".....obbbbbbpboKkkk.",
  "......obbbbbbbokkko.",
  ".......obbbbbbooo...",
  "..o....obbbbbbo.....",
  ".obo..obbbbbbbbo....",
  ".obbooobbbbbbbbbo...",
  ".obbbbbdddbbbbbbbo..",
  ".obbbbddddbbbllbbo..",
  ".obbbbbdddbbllllbo..",
  "..obbbbbbbbbllllbo..",
  "..obbbbbbbbbbllbo...",
  "...obbbbbbbbbbbo....",
  "....oobbbbbbboo.....",
  "......ooooooo.......",
  ".......kk..kk.......",
  "......kkk.kkk......."]}}}
function pixRects(rows,ox,oy,cls){var o="";rows.forEach(function(r,y){var x=0;while(x<r.length){var c=r[x];if(c==="."||c===" "){x++;continue}var s=x;while(x<r.length&&r[x]===c)x++;
 o+=`<rect class="px-${c==="K"?"K":c}" x="${ox+s}" y="${oy+y}" width="${x-s}" height="1"/>`}});return cls?`<g class="${cls}">${o}</g>`:o}
function pixEgg(I){var rows=[],W=12,H=15;for(var y=0;y<H;y++){var r="";for(var x=0;x<W;x++){var dx=(x+.5-6)/5.2,top=y<7.5,dy=(y+.5-8.2)/(top?7.4:6.2),d=dx*dx+dy*dy;r+=d<=.72?"l":d<=1?"o":"."}rows.push(r)}
 var put=function(y,x,c){if(rows[y]&&rows[y][x]&&rows[y][x]!=="."&&rows[y][x]!=="o")rows[y]=rows[y].slice(0,x)+c+rows[y].slice(x+1)};
 [[5,4],[5,5],[6,4],[9,7],[9,8],[10,7],[10,8],[4,7],[12,4]].forEach(function(p){put(p[0],p[1],"b")});put(3,4,"w");put(4,3,"w");
 var cr=Math.min(1,I.into);if(cr>.33)[[8,2],[7,3],[8,4],[7,5]].forEach(function(p){put(p[0],p[1],"o")});if(cr>.66)[[7,6],[8,7],[7,8],[8,9]].forEach(function(p){put(p[0],p[1],"o")});return rows}
function pixAcc(a,s){var hx=s.top[1],hy=s.top[0],ex=s.eye[1],ey=s.eye[0];
 if(a==="crown")return pixRects(["y.y.y","yyyyy","yryry"],hx-2,hy-3,"pacc");
 if(a==="bow")return pixRects(["rr.rr","rrrrr","rr.rr"],hx+1,hy-2,"pacc");
 if(a==="cap")return pixRects(["..cccc..",".cccccc.","ccccccCCC"],hx-4,hy-2,"pacc");
 if(a==="leaf")return pixRects([".gg.gg","..gg..","...g.."],hx-3,hy-3,"pacc pleafp");
 if(a==="specs")return pixRects(["ooooo","o...o","ooooo"],ex-2,ey-1,"pacc");
 if(a==="scarf")return pixRects(["rrrrrrrrr",".rrrrrrr.","......rr.","......rr."],hx-4,s.neck,"pacc");return""}
function pixFace(f,s){var y=s.eye[0],x=s.eye[1];
 if(f==="joy")return pixRects(["e.e",".e."].map(function(r){return r}).reverse(),x-1,y-1,"pface");
 if(f==="sleep")return pixRects(["eee"],x-1,y,"pface");
 var open=pixRects(["e","e"],x,y-1,"peo"),shut=pixRects(["ee"],x,y,"pec");
 return`<g class="pface">${open}${shut}${f==="sad"||f==="miss"?pixRects(["t","t"],x,y+2,"ptear"):""}</g>`}
petSVG=function(I){var p=I.p,c=petCol(p),D=DUCK(),f=I.face,eg=I.stage[0]==="egg",s=I.si<=1?D.baby:D.adult,rows=eg?pixEgg(I):s.rows,W=eg?12:s.w,H=rows.length,
  sz=eg?120:[0,150,140,160,184][I.si],pad=4,vbW=W+pad*2,vbH=H+pad+1;
 var shade=`color-mix(in srgb,${c} 80%,#7a4a10)`,light=`color-mix(in srgb,${c} 45%,#fff)`;
 var css=`.px-o{fill:#2a1f33}.px-b{fill:${c}}.px-l{fill:${light}}.px-d{fill:${shade}}.px-w{fill:#fff}.px-e{fill:#1d1626}.px-k{fill:#ff9f1c}.px-K{fill:#e07b00}.px-p{fill:#ff8fab}.px-t{fill:#7cc7ff}.px-y{fill:#ffc83d}.px-r{fill:#ff4d6d}.px-c{fill:#3b82f6}.px-C{fill:#1d4ed8}.px-g{fill:#58cc02}`;
 if(eg)css=css.replace(`.px-l{fill:${light}}`,".px-l{fill:#fff6e6}").replace(`.px-b{fill:${c}}`,`.px-b{fill:${light}}`);
 var body=pixRects(rows,pad,pad);
 if(!eg){var wing=rows.map(function(r){return r.replace(/[^d]/g,".")});body=pixRects(rows.map(function(r){return r.replace(/d/g,"b")}),pad,pad)+pixRects(wing,pad,pad,"pwgp")}
 var face=eg?"":pixFace(f,{eye:[s.eye[0]+pad,s.eye[1]+pad]}),acc=eg||!p.acc?"":pixAcc(p.acc,{top:[s.top[0]+pad,s.top[1]+pad],eye:[s.eye[0]+pad,s.eye[1]+pad],neck:s.neck+pad});
 var uid="pxs"+Math.random().toString(36).slice(2,6);
 return`<svg class="pet pix ${eg?"egg":"duck"} f-${f}" viewBox="0 0 ${vbW} ${vbH}" width="${sz}" height="${Math.round(sz*vbH/vbW)}" shape-rendering="crispEdges" aria-hidden="true" data-px="${uid}"><style>[data-px=${uid}] ${css.replace(/}\./g,"} [data-px="+uid+"] .")}</style><rect class="pshp" x="${pad+2}" y="${vbH-2}" width="${W-4}" height="1" fill="rgba(0,0,0,.18)"/><g class="pbod">${body}${face}${acc}</g></svg>`};
/* duck only now: one kind, colours include a classic rubber-duck yellow */
PET_SP=function(){return[["duck","Duck"]]};
var _petCol0=petCol;petCol=function(p){return p.col==="yellow"?"#ffd23f":p.col==="white"?"#f4f1ea":p.col==="mallard"?"#3f9b5a":_petCol0(p)};
