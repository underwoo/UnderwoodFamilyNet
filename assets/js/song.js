const $=s=>document.querySelector(s);let t=0,size=15;
const SH=["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"],IDX={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11};
function tr(ch,n){return ch.replace(/(^|[(\/\-\u2013\u2014=.,+])([A-Ga-g])([#b]?)/g,(m,pre,l,a)=>{
  const k=IDX[l.toUpperCase()+a];if(k===undefined)return m;
  const r=SH[((k+n)%12+12)%12];return pre+(l===l.toLowerCase()?r.toLowerCase():r)})}
function shift(line,n){ // keep column alignment
  let out="",pad=0;for(const part of line.split(/(\s+)/)){
    if(/^\s+$/.test(part)){const w=Math.max(part.length-pad,1);pad=Math.max(pad-(part.length-w),0);out+=" ".repeat(w)}
    else{const parts=tr(part,n);pad+=Math.max(parts.length-part.length,0);out+=parts;if(parts.length<part.length)pad-=part.length-parts.length}}
  return out}
function apply(){document.querySelectorAll(".chords").forEach(e=>e.textContent=t?shift(e.dataset.orig,t):e.dataset.orig);$("#tr").textContent=(t>0?"+":"")+t}
$("#up").onclick=()=>{t=(t+1)%12;apply()};$("#down").onclick=()=>{t=(t-1)%12;apply()};
const S=f=>document.querySelectorAll(".song").forEach(f);$("#lg").onclick=()=>{++size;S(e=>e.style.fontSize=size+"px")};$("#sm").onclick=()=>{--size;S(e=>e.style.fontSize=size+"px")};
$("#showchords").onchange=e=>S(x=>x.classList.toggle("nochords",!e.target.checked));
// remember text size
{const k="songSize",v=localStorage.getItem(k);if(v){size=+v;S(e=>e.style.fontSize=size+"px")}
 for(const id of["#lg","#sm"]){const b=$(id),f=b.onclick;b.onclick=()=>{f();localStorage.setItem(k,size)}}}
