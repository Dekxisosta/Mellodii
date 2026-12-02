/* ===== Markdown editor shared by Journal and Docs ===== */
var jview="write",jmo=false,dcol=false,dAnimT=0;try{dcol=localStorage.getItem("streaks-dcol")==="1"}catch(e){}
function dside(t,inner){return `<div class="card dside${dcol?" col":""}"><div class="dsph"><h2>${t}</h2><button type="button" class="btn ghost sm dcb" data-dcol="1" aria-expanded="${!dcol}" aria-label="Collapse or expand ${t.toLowerCase()} panel" title="Collapse or expand"><span class="dchev" aria-hidden="true">›</span></button></div><div class="dsb"${dcol?" inert":""}>${inner}</div></div>`}
/* shared switcher for the three writing spaces */
function wsTabs(cur){const T=[["journal","Journal"],["docs","Docs"],["notes","Notes"]].filter(x=>x[0]===cur||plug(x[0]));return `<span class="jseg wst" role="group" aria-label="Writing spaces">${T.map(x=>`<button type="button" data-wsv="${x[0]}" aria-pressed="${x[0]===cur}">${x[1]}</button>`).join("")}</span>`}
function rpD(id){const j=(S.docs||[]).find(x=>x.id===id);if(!j||!j.cover)return;const pos=pnorm(j.coverPos);rp={k:"dcover",id,src:j.cover,x:pos.x,y:pos.y,z:pos.z,from:"card"};const f=$("#rqf");f.className="rpf cov";rpFit(document.querySelector(".jcv"));$("#rpt").textContent="Reposition cover photo";$("#rph").textContent="Drag the photo to move it, or use the slider to zoom. The frame has the same shape as the cover on this doc at its current width.";const im=$("#rpi");im.onload=rpDraw;im.src=j.cover;rpDraw();$("#rpdlg").showModal();f.focus({preventScroll:true})}
$("#main").addEventListener("change",e=>{if(e.target.id!=="dcf")return;const f=e.target.files[0];e.target.value="";if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{if(!im.width||!im.height)return uiAlert("That image could not be used.");const k=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);const d=dget();if(!d)return;const prev=d.cover;d.cover=c.toDataURL("image/jpeg",.72);d.coverPos=null;try{localStorage.setItem("streaks-v1",sJson())}catch(err){d.cover=prev;return uiAlert("That photo is too large to store in this browser. Try a smaller one.")}d.upd=Date.now();save();render()};im.onerror=()=>uiAlert("That image could not be used.");im.src=r.result};r.readAsDataURL(f)});
function rpJ(id){const j=S.journal[id];if(!j||!j.cover)return;const pos=pnorm(j.coverPos);rp={k:"jcover",id,src:j.cover,x:pos.x,y:pos.y,z:pos.z,from:"card"};const f=$("#rqf");f.className="rpf cov";rpFit(document.querySelector(".jcv"));$("#rpt").textContent="Reposition cover photo";$("#rph").textContent="Drag the photo to move it, or use the slider to zoom. The frame has the same shape as the cover on this entry at its current width.";const im=$("#rpi");im.onload=rpDraw;im.src=j.cover;rpDraw();$("#rpdlg").showModal();f.focus({preventScroll:true})}
function jtg(){return `<span class="jseg" role="group" aria-label="Journal view"><button type="button" data-jv="write" aria-pressed="${jview!=="ovw"}">Write</button><button type="button" data-jv="ovw" aria-pressed="${jview==="ovw"}">Overview</button></span>`}
function jovList(){const a=jfc,b=jfm;jfc="";jfm=0;try{return jall().filter(x=>jmatch(x.j,x.id))}finally{jfc=a;jfm=b}}
function jOvwBody(){const L=jovList();if(!L.length)return `<div class="empty">${jq?"No entries match.":"No entries yet."}</div>`;
 const G={};L.forEach(x=>{const c=jcatOf(x.j);(G[c]=G[c]||[]).push(x)});const cs=allCats(),ks=Object.keys(G).sort((a,b)=>{const i=cs.indexOf(a),k=cs.indexOf(b);return(i<0?999:i)-(k<0?999:k)||a.localeCompare(b)});
 return ks.map(c=>`<section class="jov-s" style="--cc:${PAL[Math.max(0,cs.indexOf(c))%PAL.length]}"><h2><i></i>${esc(c)} <small>${G[c].length}</small></h2><div class="jov-g">${G[c].map(({id,j})=>`<button type="button" class="jov-c" data-jovo="${id}">${j.cover?`<span class="jmk" aria-hidden="true"><img src="${j.cover}" alt=""${pstyle(j.coverPos)?` style="${pstyle(j.coverPos)}"`:""}></span>`:""}<span class="jov-h"><b>${esc(fdate(j.date))}</b>${j.tm?" "+j.tm:""}${j.mood?" · "+MOODL[j.mood-1]:""}</span><span class="jov-t">${esc(mdPlain(j.text||"").slice(0,160))||"(no text)"}</span></button>`).join("")}</div></section>`).join("")}
function jOvw(){const n=jovList().length;return `<div class="dov"><div class="row" style="gap:12px;margin-bottom:14px;flex-wrap:wrap"><input type="text" id="joq" value="${esc(jq)}" placeholder="Search entries…" aria-label="Search entries" style="max-width:320px"><span class="mini" style="padding:0">${n} entr${n===1?"y":"ies"}, grouped by category</span></div><div id="jovw">${jOvwBody()}</div></div>`}
var dcur=null,dq="",ddc=null,jdo=false,mdMode="split",mdRaf=0,mdTk=0;
try{const m=localStorage.getItem("streaks-mdmode");if(["edit","split","view"].includes(m))mdMode=m}catch(e){}
const mdPlain=t=>String(t).replace(/```[\s\S]*?```/g," ").replace(/!?\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/^[#>\s*+-]+/gm,"").replace(/[*_`~]/g,"").replace(/\s+/g," ").trim();
function mdI(s){const c=[];
 s=s.replace(/`([^`]+)`/g,(m,a)=>{c.push(a);return "\u0001"+(c.length-1)+"\u0002"});
 s=s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(m,t,u)=>/^(https?:\/\/|mailto:|#)/i.test(u)?`<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`:m);
 s=s.replace(/\*\*([^*]+)\*\*|__([^_]+)__/g,(m,a,b)=>`<strong>${a||b}</strong>`).replace(/(^|[^*\w])\*([^*\s][^*]*)\*(?!\w)/g,"$1<em>$2</em>").replace(/(^|[^_\w])_([^_\s][^_]*)_(?!\w)/g,"$1<em>$2</em>").replace(/~~([^~]+)~~/g,"<del>$1</del>");
 return s.replace(/\u0001(\d+)\u0002/g,(m,i)=>`<code>${c[i]}</code>`)}
function mdB(L,ro){const o=[];let i=0,m;
 const st=l=>/^```|^#{1,6}\s|^>|^\s*([-*+]|\d+\.)\s|^\s*([-*_])(\s*\2){2,}\s*$/.test(l);
 while(i<L.length){const l=L[i];
  if(/^```/.test(l)){const b=[];i++;while(i<L.length&&!/^```/.test(L[i]))b.push(L[i++]);i++;o.push("<pre><code>"+esc(b.join("\n"))+"</code></pre>");continue}
  if(!l.trim()){i++;continue}
  if(m=l.match(/^(#{1,6})\s+(.*)$/)){const n=m[1].length;o.push(`<h${n}>${mdI(esc(m[2]))}</h${n}>`);i++;continue}
  if(/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)){o.push("<hr>");i++;continue}
  if(/^>/.test(l)){const b=[];while(i<L.length&&/^>/.test(L[i]))b.push(L[i++].replace(/^>\s?/,""));o.push("<blockquote>"+mdB(b,true)+"</blockquote>");continue}
  if(m=l.match(/^(\s*)([-*+]|\d+\.)\s/)){const ol=/\d/.test(m[2]),b=[];
   while(i<L.length&&(m=L[i].match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/))&&/\d/.test(m[2])===ol){const lv=Math.min(4,Math.floor(m[1].replace(/\t/g,"  ").length/2)),t=m[3].match(/^\[( |x|X)\]\s+(.*)$/),dn=t&&t[1]!==" ";
    b.push(t&&!ol?`<li class="tk${dn?" dn":""}" style="--l:${lv}"><span class="ck" contenteditable="false" data-on="${dn?1:0}" role="checkbox" aria-checked="${!!dn}"></span>${mdI(esc(t[2]))}</li>`:`<li style="--l:${lv}">${mdI(esc(m[3]))}</li>`);i++}
   const tg=ol?"ol":"ul";o.push(`<${tg}>${b.join("")}</${tg}>`);continue}
  const b=[];while(i<L.length&&L[i].trim()&&(!b.length||!st(L[i])))b.push(mdI(esc(L[i++])));o.push("<p>"+b.join("<br>")+"</p>")}
 return o.join("")}
const mdR=s=>{mdTk=0;return mdB(String(s).replace(/\r/g,"").split("\n"),false)};
const mdEmpty="<p><br></p>";
const mdCnt=v=>{const w=(String(v).match(/\S+/g)||[]).length;return w+" word"+(w===1?"":"s")};
function mdBox(id,val,ph){val=String(val||"");const B=[["b","<b>B</b>","Bold (Ctrl+B)"],["i","<i>I</i>","Italic (Ctrl+I)"],["s","<s>S</s>","Strikethrough"],["h1","H1","Heading 1"],["h2","H2","Heading 2"],["ul","•","Bullet list"],["ol","1.","Numbered list"],["task","☐","Checklist"],["q","❝","Quote"],["link","Link","Link (Ctrl+K)"],["hr","—","Divider"]],tg="b i s ul ol".split(" ");
 return `<div class="md"><div class="mdtb" role="toolbar" aria-label="Formatting">${B.map(([a,l,t])=>`<button type="button" data-md="${a}" title="${t}" aria-label="${t.replace(/ \(.*/,"")}"${tg.includes(a)?' aria-pressed="false"':""}>${l}</button>`).join("")}</div><div id="${id}" class="dce mdo${val.trim()?"":" dcempty"}" contenteditable="true" role="textbox" aria-multiline="true" aria-label="${esc(ph)}" data-ph="${esc(ph)}" spellcheck="true">${val.trim()?mdR(val):mdEmpty}</div><div class="mdf"><span>Tip: start a line with # , - , 1. , > or [] then a space</span><span id="${id}c">${mdCnt(mdPlain(val))}</span></div></div>`}

/* editor DOM -> markdown */
const BLK=/^(UL|OL|BLOCKQUOTE|H[1-6]|HR|PRE|P|DIV)$/;
function dcMd(root){
 const wrap=(p,x)=>{const m=x.match(/^(\s*)([\s\S]*?)(\s*)$/);return m[2]?m[1]+p+m[2]+p+m[3]:x};
 const inl=n=>{if(n.nodeType===3)return n.nodeValue.replace(/\u00a0/g," ");if(n.nodeType!==1||n.classList.contains("ck"))return"";
  const t=n.tagName,c=[...n.childNodes].map(inl).join("");
  if(t==="BR")return"\n";if(t==="B"||t==="STRONG")return wrap("**",c);if(t==="I"||t==="EM")return wrap("*",c);
  if(t==="S"||t==="STRIKE"||t==="DEL")return wrap("~~",c);if(t==="CODE")return wrap("`",c);
  if(t==="A"){const h=n.getAttribute("href")||"";return /^(https?:|mailto:)/i.test(h)&&c.trim()?"["+c+"]("+h+")":c}return c};
 const lst=(ul,d)=>{const ol=ul.tagName==="OL";let i=0;
  return [...ul.children].filter(l=>l.tagName==="LI").map(l=>{const own=[],sub=[];[...l.childNodes].forEach(c=>(c.nodeType===1&&/^(UL|OL)$/.test(c.tagName)?sub:own).push(c));
   const txt=own.map(inl).join("").replace(/\s+/g," ").trim(),lv=d+(parseInt(l.style.getPropertyValue("--l"))||0),tk=l.classList.contains("tk"),on=l.querySelector(":scope>.ck[data-on='1']"),s=sub.map(u=>lst(u,d+1)).filter(Boolean).join("\n");
   if(!txt&&!s)return"";i++;return(txt?"  ".repeat(lv)+(ol?i+". ":"- ")+(tk?(on?"[x] ":"[ ] "):"")+txt:"")+(s?(txt?"\n":"")+s:"")}).filter(Boolean).join("\n")};
 const kids=(p,o)=>{let run=[];const fl=()=>{const x=run.map(inl).join("").replace(/\n+$/,"").trim();x&&o.push(x);run=[]};
  [...p.childNodes].forEach(c=>{if(c.nodeType===1&&BLK.test(c.tagName)){fl();bk(c,o)}else run.push(c)});fl()};
 const bk=(n,o)=>{const t=n.tagName;
  if(/^H[1-6]$/.test(t)){const x=[...n.childNodes].map(inl).join("").replace(/\s+/g," ").trim();x&&o.push("#".repeat(+t[1])+" "+x)}
  else if(t==="UL"||t==="OL"){const x=lst(n,0);x&&o.push(x)}
  else if(t==="HR")o.push("---");
  else if(t==="PRE")o.push("```\n"+n.textContent.replace(/\n$/,"")+"\n```");
  else if(t==="BLOCKQUOTE"){const b=[];kids(n,b);b.length&&o.push(b.join("\n\n").split("\n").map(l=>"> "+l).join("\n"))}
  else kids(n,o)};
 const o=[];kids(root,o);return o.join("\n\n")}

/* editor behaviour */
const dcRoot=(n,el)=>{while(n&&n.parentNode!==el)n=n.parentNode;return n&&n.nodeType===1?n:null};
const curLi=el=>{let n=getSelection().anchorNode;while(n&&n!==el){if(n.nodeType===1&&n.tagName==="LI")return n;n=n.parentNode}return null};
const dcCaret=n=>{const s=getSelection(),r=document.createRange();r.setStart(n,0);r.collapse(true);s.removeAllRanges();s.addRange(r)};
function tkFix(el){el.querySelectorAll("li.tk").forEach(l=>{if(l.querySelector(":scope>.ck"))return;l.classList.remove("dn");
 const k=document.createElement("span");k.className="ck";k.contentEditable="false";k.dataset.on="0";k.setAttribute("role","checkbox");k.setAttribute("aria-checked","false");l.insertBefore(k,l.firstChild);
 const s=getSelection();if(s.anchorNode===l&&s.anchorOffset===0){const r=document.createRange();r.setStartAfter(k);r.collapse(true);s.removeAllRanges();s.addRange(r)}})}
function dcShort(el){const s=getSelection();if(!s.rangeCount||!s.isCollapsed)return;const n=dcRoot(s.anchorNode,el);if(!n||!/^(P|DIV)$/.test(n.tagName))return;
 const m=n.textContent.replace(/\u00a0/g," ").match(/^(#{1,3}|[-*]|\d+\.|>|\[ ?\]) $/);if(!m)return;
 n.innerHTML="<br>";dcCaret(n);const k=m[1],c=(a,b)=>document.execCommand(a,false,b);
 if(k[0]==="#")c("formatBlock","<h"+k.length+">");else if(k==="-"||k==="*")c("insertUnorderedList");else if(k===">")c("formatBlock","<blockquote>");else if(/\d/.test(k))c("insertOrderedList");else{c("insertUnorderedList");const l=curLi(el);if(l)l.classList.add("tk")}}
function dcSync(el){tkFix(el);if(!el.firstChild)el.innerHTML=mdEmpty;
 el.classList.toggle("dcempty",!el.textContent.trim()&&!el.querySelector("li,hr"));
 const c=document.getElementById(el.id+"c");if(c)c.textContent=mdCnt(el.textContent);const md=dcMd(el);
 if(el.id==="jted"){jent().text=md;save();wRefresh()}
 else if(el.id==="dbody"){const d=dget();if(d){d.body=md;d.upd=Date.now();save();wRefresh();$("#dmeta").textContent=dmeta(d)}}
 else if(el.id==="nbody2"){const n=wNote();if(n){n.body=md.slice(0,20000);n.mod=Date.now();save();wRefresh();const m=$("#nmeta");if(m)m.textContent=wMetaT(n.mod)}}}
function dcAct(el,a){const s=getSelection();if(!el.contains(s.anchorNode)){el.focus();const r=document.createRange();r.selectNodeContents(el);r.collapse(false);s.removeAllRanges();s.addRange(r)}
 const c=(x,v)=>document.execCommand(x,false,v),bt=()=>{const n=dcRoot(s.anchorNode,el);return n?n.tagName.toLowerCase():""},H=h=>c("formatBlock",bt()===h?"<p>":"<"+h+">");
 ({b:()=>c("bold"),i:()=>c("italic"),s:()=>c("strikeThrough"),h1:()=>H("h1"),h2:()=>H("h2"),ul:()=>c("insertUnorderedList"),ol:()=>c("insertOrderedList"),
  q:()=>c("formatBlock",bt()==="blockquote"?"<p>":"<blockquote>"),hr:()=>c("insertHorizontalRule"),
  task:()=>{let l=curLi(el);if(l&&l.classList.contains("tk")){l.classList.remove("tk","dn");const k=l.querySelector(":scope>.ck");if(k)k.remove()}else{if(!l){c("insertUnorderedList");l=curLi(el)}if(l)l.classList.add("tk")}},
  link:()=>{const u=(prompt("Link address","https://")||"").trim();if(!/^(https?:\/\/|mailto:)/i.test(u))return;s.isCollapsed?c("insertHTML",`<a href="${esc(u)}">${esc(u)}</a>`):c("createLink",u)}}[a]||(()=>{}))();
 el.focus();dcSync(el)}

/* ===== Docs ===== */
const dget=()=>(S.docs||[]).find(d=>d.id===dcur),dsort=()=>(S.docs||[]).slice().sort((a,b)=>b.upd-a.upd);
const dmeta=d=>"Edited "+new Date(d.upd).toLocaleString(undefined,{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
function dlist(){const w=dq.toLowerCase().split(/\s+/).filter(Boolean),L=dsort().filter(d=>w.every(x=>(d.title+" "+d.body).toLowerCase().includes(x)||SX.has(x,"d:"+d.id)));
 return `<p class="mini" style="padding:0 0 8px">${L.length} doc${L.length===1?"":"s"}</p>`+(L.map(d=>`<div class="je${d.cover?" hascv":""} ${d.id===dcur?"on":""}" data-dd="${d.id}" role="button" tabindex="0">${d.cover?`<span class="jmk" aria-hidden="true"><img src="${d.cover}" alt=""${pstyle(d.coverPos)?` style="${pstyle(d.coverPos)}"`:""}></span>`:""}<b>${esc(d.title||"Untitled")}</b> <span style="color:var(--mute)">${new Date(d.upd).toLocaleDateString(undefined,{month:"short",day:"numeric"})}</span><small>${esc(mdPlain(d.body).slice(0,60))||"(empty)"}</small></div>`).join("")||`<div class="empty">${dq?"No documents match.":"No documents yet."}</div>`)}
function dEditor(){S.docs=S.docs||[]; const d=dget();if(d&&wSmall())return dSmall(d);const nb=`<button class="btn" data-dnew="1">${sv("plus",16,2.5)}New doc</button>`;
 const ed=d?`<div class="card dmain">${d.cover?`<div class="jcv"><img src="${d.cover}" alt="Cover photo for this doc" style="${pstyle(d.coverPos)}"><div class="row"><button class="btn sm" data-dcv="pos">Reposition</button><button class="btn sm" data-dcv="add">Change</button><button class="btn sm" data-dcv="rm">Remove</button></div></div>`:`<button class="jcadd" data-dcv="add">${sv("up",16,2.5)} Add cover photo</button>`}<input type="file" id="dcf" accept="image/*" hidden><div class="jhd"><span class="mini" id="dmeta" style="padding:0">${dmeta(d)}</span><span class="row" style="gap:8px">${wPinBtn("doc")}<button class="btn ghost sm" data-ddl="1">Download .md</button><button class="btn sm ${ddc===d.id?"dng":"ghost"}" data-ddel="1">${ddc===d.id?"Click again to delete":"Delete"}</button></span></div><input type="text" id="dtitle" class="dtitle" maxlength="120" value="${esc(d.title)}" placeholder="Untitled" aria-label="Document title">${wOpts(d,d.cat)}${wDocCat(d)}${stSec(d)}${wOptsEnd()}${mdBox("dbody",d.body,"Start writing…")}</div>`:`<div class="card"><div class="empty">No documents yet. Write notes, plans or anything longer in markdown.<br><br>${nb}</div></div>`;
 return ed}
