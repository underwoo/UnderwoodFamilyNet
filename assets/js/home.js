const $=s=>document.querySelector(s),esc=t=>t.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let SONGS=[],cat=decodeURIComponent(location.hash.slice(1));
const norm=t=>t.normalize("NFD").replace(/[\u0300-\u036f’']/g,"").toLowerCase();
const key=t=>norm(t).replace(/^(the|a|an) /,"");
function drawCats(){const cs=[...new Set(SONGS.flatMap(s=>s.c))].sort();$("#cats").innerHTML=["All",...cs].map(c=>`<a class="chip${(c==="All"?!cat:c===cat)?" on":""}" href="#${c==="All"?"":encodeURIComponent(c)}">${esc(c)}</a>`).join("")}
function render(){drawCats();const q=norm($("#q").value.trim()),media=$("#media").checked;
 const r=SONGS.filter(s=>(!cat||s.c.includes(cat))&&(!media||s.f.length)).map(s=>{const m=!q?3:norm(s.t).includes(q)?3:norm(s.a).includes(q)?2:s.x.includes(q)?1:0;return[s,m]}).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]||(key(a[0].t)<key(b[0].t)?-1:1));
 $("#count").textContent=r.length+" song"+(r.length==1?"":"s");
 $("#list").innerHTML=r.map(([s,m])=>`<li><a href="${s.u}">${esc(s.t)}</a>${s.f.length?' <span title="has sheet music / midi">♪</span>':""}${s.a?` <small>${esc(s.a)}</small>`:""}${q&&m==1?' <em>lyrics</em>':""}</li>`).join("")}
fetch(document.getElementById("homejs").dataset.index).then(r=>r.json()).then(d=>{SONGS=d.map(s=>({...s,x:norm(s.x)}));render()});
$("#q").addEventListener("input",render);$("#media").addEventListener("input",render);addEventListener("hashchange",()=>{cat=decodeURIComponent(location.hash.slice(1));render()});
