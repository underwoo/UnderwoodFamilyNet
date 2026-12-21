const $=s=>document.querySelector(s);let t=0,size=15,DB=null;
const SH=["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"],IDX={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11};
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* ---------- transpose ---------- */
function tr(ch,n){return ch.replace(/(^|[(\/\-\u2013\u2014=.,+])([A-Ga-g])([#b]?)/g,(m,pre,l,a)=>{
  const k=IDX[l.toUpperCase()+a];if(k===undefined)return m;
  const r=SH[((k+n)%12+12)%12];return pre+(l===l.toLowerCase()?r.toLowerCase():r)})}
function shift(line,n){ // keep column alignment
  let out="",pad=0;for(const part of line.split(/(\s+)/)){
    if(/^\s+$/.test(part)){const w=Math.max(part.length-pad,1);pad=Math.max(pad-(part.length-w),0);out+=" ".repeat(w)}
    else{const parts=tr(part,n);pad+=Math.max(parts.length-part.length,0);out+=parts;if(parts.length<part.length)pad-=part.length-parts.length}}
  return out}
/* ---------- chord lookup (data: chords-db, MIT) ---------- */
const ENH={"C#":["C#","Db"],Db:["C#","Db"],"D#":["Eb","D#"],Eb:["Eb","D#"],"F#":["F#","Gb"],Gb:["F#","Gb"],"G#":["Ab","G#"],Ab:["Ab","G#"],"A#":["Bb","A#"],Bb:["Bb","A#"],Cb:["B"],"B#":["C"],"E#":["F"],Fb:["E"]};
const names=n=>ENH[n]||[n];
const SUF={"":"major",m:"minor",min:"minor",mi:"minor","-":"minor",maj:"major",M:"major",dim:"dim",o:"dim",dim7:"dim7",aug:"aug","+":"aug",aug7:"aug7","7+":"aug7",sus:"sus4",sus4:"sus4",sus2:"sus2","7sus4":"7sus4","7sus":"7sus4",6:"6",m6:"m6",69:"69",7:"7",m7:"m7",min7:"m7",maj7:"maj7",ma7:"maj7",M7:"maj7",m7b5:"m7b5",9:"9",m9:"m9",maj9:"maj9",ma9:"maj9",add9:"add9",madd9:"madd9",11:"11",13:"13","7b9":"7b9","7#9":"7#9","7b5":"7b5",mmaj7:"mmaj7"};
function lookup(tok){
  if(!DB)return null;tok=tok.replace(/[()]/g,"");
  const m=tok.match(/^([A-G][#b]?)([^\/]*)(?:\/([A-Ga-g][#b]?)[^\s]*)?$/);if(!m)return null;
  const suf=SUF[m[2]];if(!suf)return null;
  const bass=m[3]?m[3][0].toUpperCase()+m[3].slice(1):null;
  for(const r of names(m[1])){
    if(bass&&suf==="major")for(const b of names(bass))if(DB[`${r}:/${b}`])return{name:tok,list:DB[`${r}:/${b}`]};
    if(DB[`${r}:${suf}`])return{name:tok,list:DB[`${r}:${suf}`],note:bass?`Bass note ${bass} — fingering shown is for the plain chord`:""}}
  return null}
/* ---------- render chord lines with hoverable chords ---------- */
function wrap(line){return line.split(/([^\s\-\u2013\u2014|=.,+]+)/).map((p,i)=>i%2&&lookup(p)?`<span class="ch" tabindex="0" data-c="${esc(p)}">${esc(p)}</span>`:esc(p)).join("")}
function apply(){document.querySelectorAll(".chords").forEach(e=>e.innerHTML=wrap(t?shift(e.dataset.orig,t):e.dataset.orig));$("#tr").textContent=(t>0?"+":"")+t}
/* ---------- diagram ---------- */
function diagram(p){
  const frets=[...p[0]].map(c=>c==="x"?-1:parseInt(c,16)),fing=[...p[1]].map(Number),base=p[2],bars=p[3];
  const x0=30,dx=16,y0=38,dy=22,W=x0*2+dx*5-6,H=y0+dy*4+14;let s=`<svg viewBox="0 0 ${W} ${H}" width="${W*1.2}" height="${H*1.2}" role="img" aria-label="chord diagram" fill="none" stroke="currentColor">`;
  s+=base===1?`<line x1="${x0}" y1="${y0}" x2="${x0+dx*5}" y2="${y0}" stroke-width="4"/>`:`<line x1="${x0}" y1="${y0}" x2="${x0+dx*5}" y2="${y0}" stroke-width="1"/><text x="${x0-8}" y="${y0+dy/2+4}" text-anchor="end" font-size="11" fill="currentColor" stroke="none">${base}fr</text>`;
  for(let i=1;i<=4;i++)s+=`<line x1="${x0}" y1="${y0+i*dy}" x2="${x0+dx*5}" y2="${y0+i*dy}" stroke-width="1"/>`;
  for(let i=0;i<6;i++)s+=`<line x1="${x0+i*dx}" y1="${y0}" x2="${x0+i*dx}" y2="${y0+dy*4}" stroke-width="1"/>`;
  frets.forEach((f,i)=>{const x=x0+i*dx;if(f===0)s+=`<circle cx="${x}" cy="${y0-11}" r="3.5" stroke-width="1.3"/>`;if(f<0)s+=`<text x="${x}" y="${y0-7}" text-anchor="middle" font-size="12" fill="currentColor" stroke="none">×</text>`});
  const covered=new Set();
  bars.forEach(b=>{const ix=frets.map((f,i)=>f===b?i:-1).filter(i=>i>=0);if(ix.length<2)return;const a=Math.min(...ix),z=Math.max(...ix),y=y0+(b-.5)*dy;
    for(let i=a;i<=z;i++)if(frets[i]>=b)covered.add(i);
    s+=`<rect x="${x0+a*dx-7}" y="${y-7}" width="${(z-a)*dx+14}" height="14" rx="7" fill="currentColor" stroke="none"/>`});
  frets.forEach((f,i)=>{if(f>0&&f<=4&&!bars.some(b=>f===b&&covered.has(i))){const x=x0+i*dx,y=y0+(f-.5)*dy;s+=`<circle cx="${x}" cy="${y}" r="7" fill="currentColor" stroke="none"/>`;if(fing[i])s+=`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="10" font-weight="700" class="dotnum" stroke="none">${fing[i]}</text>`}});
  return s+"</svg>"}
/* ---------- popup ---------- */
const pop=document.createElement("div");pop.id="chordpop";pop.hidden=true;document.body.appendChild(pop);
let cur=null,idx=0,hideT=0,anchor=null;
function draw(){pop.innerHTML=`<div class="cp-name">${esc(cur.name)}</div>${diagram(cur.list[idx])}<div class="cp-pager"><button type="button" data-d="-1" aria-label="previous fingering">‹</button><span>${idx+1} of ${cur.list.length}</span><button type="button" data-d="1" aria-label="next fingering">›</button></div>${cur.note?`<div class="cp-note">${esc(cur.note)}</div>`:""}`}
function place(){const r=anchor.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight;
  let x=Math.min(Math.max(8,r.left+r.width/2-w/2),innerWidth-w-8),y=r.bottom+8;if(y+h>innerHeight-8&&r.top-h-8>8)y=r.top-h-8;pop.style.left=x+"px";pop.style.top=y+"px"}
function show(el){clearTimeout(hideT);const c=lookup(el.dataset.c);if(!c)return;if(anchor!==el){cur=c;idx=0;anchor=el}pop.hidden=false;draw();place()}
function hide(){pop.hidden=true;anchor=null}
document.addEventListener("mouseover",e=>{const c=e.target.closest(".ch");if(c)show(c);else if(e.target.closest("#chordpop"))clearTimeout(hideT)});
document.addEventListener("mouseout",e=>{if(e.target.closest(".ch,#chordpop")){clearTimeout(hideT);hideT=setTimeout(hide,200)}});
document.addEventListener("focusin",e=>{const c=e.target.closest(".ch");if(c)show(c)});
document.addEventListener("focusout",e=>{if(e.target.closest(".ch"))hideT=setTimeout(hide,200)});
document.addEventListener("click",e=>{const c=e.target.closest(".ch"),b=e.target.closest("#chordpop button");
  if(b&&cur){idx=(idx+ +b.dataset.d+cur.list.length)%cur.list.length;draw();place();return}
  if(c){if(!pop.hidden&&anchor===c&&e.detail===0)hide();else show(c)}else if(!e.target.closest("#chordpop"))hide()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")hide()});
addEventListener("scroll",()=>{if(!pop.hidden&&anchor)place()},{passive:true});
/* ---------- controls ---------- */
$("#up").onclick=()=>{t=(t+1)%12;hide();apply()};$("#down").onclick=()=>{t=(t-1)%12;hide();apply()};
const S=f=>document.querySelectorAll(".song").forEach(f);$("#lg").onclick=()=>{++size;S(e=>e.style.fontSize=size+"px")};$("#sm").onclick=()=>{--size;S(e=>e.style.fontSize=size+"px")};
$("#showchords").onchange=e=>S(x=>x.classList.toggle("nochords",!e.target.checked));
{const k="songSize",v=localStorage.getItem(k);if(v){size=+v;S(e=>e.style.fontSize=size+"px")}
 for(const id of["#lg","#sm"]){const b=$(id),f=b.onclick;b.onclick=()=>{f();localStorage.setItem(k,size)}}}
apply();
fetch(new URL("../chords/guitar.json",document.currentScript.src)).then(r=>r.json()).then(d=>{DB=d;apply()}).catch(()=>{});
