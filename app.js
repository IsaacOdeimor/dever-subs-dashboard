(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
for(const n of ['#nav1','#nav2'])$$(n+' .it').forEach(a=>a.onclick=()=>{$$('.it.on').forEach(x=>x.classList.remove('on'));a.classList.add('on')});
function underline(box,ul){const on=$('a.on',box);ul.style.left=on.offsetLeft+'px';ul.style.width=on.offsetWidth+'px'}
const tabs=$('#tabs'),ul=$('.ul',tabs);
$$('a',tabs).forEach(a=>a.onclick=()=>{$$('a',tabs).forEach(x=>x.classList.remove('on'));a.classList.add('on');underline(tabs,ul)});
const D={'3M':{tot:7390,d:'↗ 98',p:[40,29,15,16],mrr:'$167.2k',lab:'this quarter'},
'6M':{tot:7760,d:'↗ 204',p:[41,28,14,17],mrr:'$175.6k',lab:'in the last 6 months'},
'12M':{tot:8138,d:'↗ 312',p:[42,28,14,16],mrr:'$184.9k',lab:'this month'}};
D['12M'].c=[3412,2286,1104,1336];
for(const k of ['3M','6M']){const t=D[k].tot;D[k].c=D[k].p.map(p=>Math.round(t*p/100))}
const names=['North America','Europe','India','Rest of world'],cols=['#8b7bff','#5ce7a6','#ffeb00','#8a8a8a'];
const fmt=n=>Math.round(n).toLocaleString('en-US');
const stats=$('#stats');
stats.innerHTML=names.map((n,i)=>`<div class="st" data-r="${i}"><big><span class="pv">0</span><u>%</u></big><div><i style="background:${cols[i]}"></i>${n}</div><small class="cv">0</small></div>`).join('');
const anim=new Map();
function count(el,to){const from=parseFloat(el.dataset.v||0);el.dataset.v=to;const t0=performance.now();cancelAnimationFrame(anim.get(el));
 const step=t=>{const k=Math.min(1,(t-t0)/700),e=1-Math.pow(1-k,3);el.textContent=fmt(from+(to-from)*e);if(k<1)anim.set(el,requestAnimationFrame(step))};anim.set(el,requestAnimationFrame(step))}
let cur='12M',hover=null,pop=0;
function setPeriod(k){cur=k;const d=D[k];
 count($('#big'),d.tot);$('#delta').textContent=d.d;$('#across').textContent='across 42 countries '+d.lab;$('#rsub').textContent=fmt(d.tot)+' paying across 42 countries · '+d.mrr+' MRR';
 $$('.stack i').forEach((b,i)=>b.style.width=(d.p[i]*3.75*.97)+'px');
 $$('.st').forEach((s,i)=>{count($('.pv',s),d.p[i]);count($('.cv',s),d.c[i])});
 $('#glv0').textContent=fmt(d.c[0]);$('#glv1').textContent=fmt(d.c[1]);
 $$('#seg button').forEach(x=>x.classList.toggle('on',x.textContent===k));
 const on=$('#seg button.on'),sl=$('.sl');sl.style.left=on.offsetLeft+'px';sl.style.width=on.offsetWidth+'px';
 pop=performance.now();}
$$('#seg button').forEach(b=>b.onclick=()=>setPeriod(b.textContent));
function hl(i){$$('.st').forEach(s=>s.classList.toggle('hl',i!==null&&+s.dataset.r===i));stats.classList.toggle('hl',i!==null);$$('.gl').forEach(g=>g.classList.toggle('hl',+g.dataset.r===i));hover=i}
$$('.gl,.st').forEach(g=>{g.onmouseenter=()=>hl(+g.dataset.r);g.onmouseleave=()=>hl(null)});
// globe
const cv=$('#cv'),ctx=cv.getContext('2d');let W=1,H=1,dpr=1;
function rnd(seed){let s=seed;return()=>(s=(s*16807)%2147483647)/2147483647}
const R=rnd(7),dots=[];
const blobs=[[-100,40,22,0],[-95,15,10,0],[-60,-10,16,0],[-65,-35,10,0],[15,50,14,1],[5,45,8,1],[30,52,8,1],[78,22,12,2],[110,30,18,3],[135,-25,10,3],[20,5,16,3],[25,-20,10,3],[-10,10,6,3],[140,38,5,3]];
const N=9000;
for(let i=0;i<N;i++){const y=Math.max(-1,Math.min(1,1-2*(i+.5)/N+(Math.random()-.5)*4/N)),r=Math.sqrt(1-y*y),th=i*2.399963+Math.random()*6/Math.sqrt(N);const x=Math.cos(th)*r,z=Math.sin(th)*r;
 const lat=Math.asin(y)*180/Math.PI,lon=Math.atan2(x,z)*180/Math.PI;let reg=-1,best=1e9;
 for(const[b,la,r0,g]of blobs){const d=Math.hypot((lon-b)*Math.cos(lat*Math.PI/180),lat-la);if(d<r0&&d<best){best=d;reg=g}}
 if(!(reg>=0?R()<.7:R()<.06))continue;
 dots.push({x,y,z,reg,size:reg>=0&&reg<2?1.0+R()*R()*5:(R()<.08?1.6+R()*1.2:.9+R()*.7),g:0,rv:R()})}
let rot=1.5,vel=.0022,drag=false,lx=0,mx=-1,my=-1;const tilt=-.3;
function size(){const b=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*dpr;cv.height=H*dpr;
 const l0=$('#gl0'),l1=$('#gl1');l0.style.left=(W*.1)+'px';l0.style.top=(H*.3)+'px';l1.style.left=(W*.7)+'px';l1.style.top=(H*.52)+'px'}
function frame(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
 const rad=W*.85,cx=W*.6,cy=H*.25+rad;
 if(!drag)rot+=vel;
 const g=ctx.createRadialGradient(cx,cy-rad*.2,rad*.2,cx,cy,rad);g.addColorStop(0,'#1c1c1e');g.addColorStop(1,'#141414');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,rad,0,7);ctx.fill();
 const cr=Math.cos(rot),sr=Math.sin(rot),ct=Math.cos(tilt),st=Math.sin(tilt),pts=[];
 for(const d of dots){const x=d.x*cr+d.z*sr,z=-d.x*sr+d.z*cr,y2=d.y*ct-z*st,z2=d.y*st+z*ct;if(z2<-.05)continue;d.px=cx+x*rad;d.py=cy-y2*rad;d.pz=z2;pts.push(d)}
 pts.sort((a,b)=>a.pz-b.pz);
 const pk=Math.min(1,(performance.now()-pop)/900),grow=1+.45*Math.sin(pk*Math.PI);
 for(const d of pts){const near=Math.hypot(d.px-mx,d.py-my);d.g+=((near<24?.9:0)-d.g)*.18;
  let c='#a2a2a2',a=Math.min(1,.25+d.pz*.9);const live=d.reg>=0&&d.reg<2;
  if(live){c=d.reg?'#5ce7a6':'#8b7bff';if(d.rv>D[cur].p[d.reg]/[42,28][d.reg]*.92)a*=.25}
  const hi=hover!==null&&live&&d.reg===hover;
  const r=d.size*(live?grow:1)*(1+d.g)*(.55+.45*d.pz)*(hi?1.25:1)*(W/520);
  ctx.globalAlpha=hover!==null&&live&&!hi?a*.4:a;ctx.fillStyle=hi?'#fff':c;ctx.beginPath();ctx.arc(d.px,d.py,Math.max(.5,r),0,7);ctx.fill()}
 ctx.globalAlpha=1;requestAnimationFrame(frame)}
cv.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top;if(drag){const dx=e.clientX-lx;lx=e.clientX;rot+=dx*.006;vel=dx*.0006}});
const up=()=>{drag=false};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>{mx=my=-1});
setInterval(()=>{if(!drag)vel+=(.0022-vel)*.03},30);
// table
const P={Team:'#c77dff',Enterprise:'#ffbf47',Pro:'#6b5bff'},S={Active:'#5ce7a6',Trialing:'#b58bff','Past due':'#ff7a6b'};
const rows=[['Kiril Avenchon','Northwind','Team','Active',790,'Dec 14','#f2c9a8','#e8765a'],['Emily Nilopher','Open Ledger','Enterprise','Active',2400,'Aug 02','#e8c3a6','#222'],['Mimicha Micheline','Northwind','Pro','Trialing',2356,'Jan 09','#d9937a','#e8765a'],
['Tomas Beringer','Acme Labs','Pro','Active',1180,'Dec 21','#b9c9e8','#4a7bd6'],['Sana Okafor','Lumen Co','Team','Active',640,'Feb 11','#c9e8b9','#2da58a'],['Dario Venter','Halcyon','Enterprise','Past due',3200,'Dec 03','#e8d3b9','#c75a8a'],['Priya Raman','Fieldstone','Pro','Trialing',980,'Jan 27','#e8b9d3','#d6a23a'],['Jonas Wick','Orbit Works','Team','Active',720,'Mar 05','#cfd3d8','#6b5bff']];
const tb=$('#rows');let sel=new Set(),status='all',sortDir=0,q='';
const ini=n=>n.split(' ').map(w=>w[0]).join('').slice(0,2);
function render(){const r=rows.map((x,i)=>({x,i})).filter(({x})=>(status==='all'||x[3]===status)&&(!q||(x[0]+' '+x[1]).toLowerCase().includes(q)));
 if(sortDir)r.sort((a,b)=>(a.x[4]-b.x[4])*sortDir);
 tb.innerHTML=r.map(({x,i})=>`<tr data-i="${i}" class="${sel.has(i)?'sel':''}"><td class="c0"><i class="cb ${sel.has(i)?'on':''}"></i></td><td><div class="who"><span class="av" style="background:${x[6]}">${ini(x[0])}</span>${x[0]}</div></td><td><div class="co"><span class="cd" style="background:${x[7]}">${x[1][0]}</span>${x[1]}</div></td><td><div class="pn"><i style="background:${P[x[2]]}"></i>${x[2]}</div></td><td><div class="stt"><i style="background:${S[x[3]]}"></i>${x[3]}</div></td><td>$${x[4].toLocaleString('en-US')}</td><td style="color:#9a9a9a">${x[5]}</td><td style="color:#666">⋯</td></tr>`).join('');
 $('#empty').style.display=r.length?'none':'block';
 const vis=r.map(o=>o.i),n=vis.filter(i=>sel.has(i)).length;$('#all').className='cb'+(n&&n===vis.length?' on':n?' mix':'')}
tb.onclick=e=>{const tr=e.target.closest('tr');if(!tr||!e.target.closest('.cb'))return;const i=+tr.dataset.i;sel.has(i)?sel.delete(i):sel.add(i);render()};
$('#all').onclick=()=>{const vis=$$('tr',tb).map(t=>+t.dataset.i);const all=vis.length&&vis.every(i=>sel.has(i));vis.forEach(i=>all?sel.delete(i):sel.add(i));render()};
const fm=$('#fmenu');$('#fbtn').onclick=e=>{e.stopPropagation();fm.classList.toggle('open')};document.addEventListener('click',()=>fm.classList.remove('open'));
$$('a',fm).forEach(a=>a.onclick=()=>{status=a.dataset.v;$$('a',fm).forEach(x=>x.classList.toggle('on',x===a));$('#flab').textContent=status==='all'?'Filter':status;render()});
$('#sbtn').onclick=()=>{sortDir=sortDir===0?-1:sortDir===-1?1:0;$('#slab').textContent=sortDir===0?'Sort by':'MRR '+(sortDir<0?'↓':'↑');render()};
const search=v=>{q=v.trim().toLowerCase();render()};
$('#tsearch').oninput=e=>{$('#gsearch').value=e.target.value;search(e.target.value)};
$('#gsearch').oninput=e=>{$('#tsearch').value=e.target.value;search(e.target.value)};
function init(){size();underline(tabs,ul);render();setPeriod('12M');requestAnimationFrame(frame)}
addEventListener('resize',()=>{size();underline(tabs,ul);setPeriod(cur)});
(document.fonts?document.fonts.ready:Promise.resolve()).then(init);
})();
