{
const $=i=>document.getElementById(i),e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ok=u=>/^https?:\/\//.test(u||''),ref=a=>`<div class="w ref">${(a||[]).filter(x=>ok(x.url)).map(x=>`<a href="${e(x.url)}" target="_blank" rel="noopener">${e(x.src)} ↗</a>`).join('')}${(a||[]).length===1?'<span>пока один источник</span>':''}</div>`;
const day=(s,o)=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('ru-RU',o)};
const D={brief:{},forces:{},news:{},risks:{},plan:{},basics:{},read:{}},op=new Set();let nf='',bf='',lim=10,db=null,notes=[];
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
const G={war:'<circle cx="86" cy="86" r="48" fill="none" stroke="#141414" stroke-width="20" stroke-dasharray="78 22"/>',money:'<path d="M40 122h20V94H40zM68 122h20V74H68zM96 122h20V48H96z"/><path d="M124 122h14V30h-14z" fill="#f0490f"/>',blocs:'<path d="M32 50h46v72H32zM94 50h46v72H94z"/>',ai:Array.from({length:49},(_,i)=>`<circle cx="${38+i%7*16}" cy="${38+(i/7|0)*16}" r="${[24,17,31,23,25].includes(i)?7:3}"${i===24?' fill="#f0490f"':''}/>`).join(''),work:'<path d="M54 28h8v116h-8zM110 28h8v116h-8zM62 44h48v8H62zM62 68h48v8H62zM62 92h48v8H62z"/><path d="M62 120h14v8H62z" fill="#f0490f"/>',energy:'<path d="M24 86c16-44 32-44 48 0s32 44 48 0 20-40 28-40" fill="none" stroke="#141414" stroke-width="12"/>',eu:Array.from({length:12},(_,i)=>`<rect x="${80+50*Math.sin(i*Math.PI/6)}" y="${80-50*Math.cos(i*Math.PI/6)}" width="12" height="12"${i===1?' fill="#f0490f"':''}/>`).join('')};
const row=(k,h,b,c='')=>`<details class="${c}" data-k="${e(k)}" ${op.has(k)?'open':''}><summary>${h}<i aria-hidden="true"></i></summary><div class="bd">${b}</div></details>`;
const lab=(t,x,c='')=>`<p class="${c}"><b>${t}</b>${e(x)}</p>`;
const draw={
brief(){const b=D.brief;if(!b.head)return;$('head').innerHTML=`<span>${e(b.head[0])}</span><em>${e(b.head[1])}</em>`;$('lead').innerHTML=`<p>${e(b.lead[0])} <b>${e(b.lead[1])}</b></p><p>${e(b.lead[2])}</p>`;$('stats').innerHTML=b.stats.slice(0,3).map(s=>`<div><b>${e(s.n)}</b>${e(s.t)}</div>`).join('');$('th').innerHTML=b.thesis.map(t=>`<p class="th">${t.split(' ').map(w=>`<span>${e(w)}</span>`).join(' ')}</p>`).join('');$('pt').textContent=b.poster;$('upd').textContent='Последнее '+day(b.updated,{day:'numeric',month:'long'});stat(0);scroll()},
forces(){$('fl').innerHTML=(D.forces.items||[]).map(x=>row('f-'+x.id,`<h3>${e(x.name)}</h3><span class="ln">${e(x.line)}</span><span class="sq" aria-hidden="true"><svg viewBox="0 0 172 172" fill="#141414">${G[x.id]||G.ai}</svg></span>`,lab('Что происходит',x.now,'hi')+lab('Почему',x.why)+`<div class="yrs"><p><b>2027</b>${e(x.y1)}</p><p><b>2028</b>${e(x.y2)}</p><p><b>2030</b>${e(x.y3)}</p></div>`+lab(`Моя уверенность: ${+x.conf||0}%`,'Прогноз сломает вот что. '+x.breaks)+lab('Что это значит для тебя',x.you,'hi')+ref(x.src),'f')).join('')},
news(){const T={'':'Все',good:'Хорошие',bad:'Плохие',watch:'Следить'};$('nf').innerHTML=Object.entries(T).map(([v,t])=>`<button data-v="${v}" aria-pressed="${nf===v}">${t}</button>`).join('');const a=(D.news.items||[]).filter(x=>!nf||x.tone===nf).sort((x,y)=>y.date<x.date?-1:y.date>x.date?1:0);$('nl').innerHTML=a.slice(0,lim).map(x=>row('n-'+x.id,`<time datetime="${e(x.date)}">${e(day(x.date,{day:'numeric',month:'short'}))}</time><h3>${e(x.title)}</h3>`,lab('Факт',x.what)+lab('Мой вывод',x.mean,'hi')+ref(x.src))).join('')+(a.length>lim?'<p style="margin-top:20px"><button class="btn" id="more">Показать ещё</button></p>':'')},
risks(){$('rl').innerHTML=(D.risks.items||[]).map(x=>`<article class="r"><p class="p">${+x.p||0}%</p><h3>${e(x.name)}</h3><p class="a"><b class="lb">Признак</b>${e(x.sign)}</p><p class="c"><b class="lb">Что сделать</b>${e(x.act)}</p>${x.src?`<div class="a">${ref(x.src)}</div>`:""}</article>`).join('')},
plan(){const p=D.plan;$('of').innerHTML=(p.offer||[]).map((x,i)=>row('o-'+i,`<h3>${e(x.name)}</h3>`,lab('Почему сейчас',x.why)+lab('Кто заплатит',x.who)+lab('Первый шаг',x.step,'hi')+lab('Главный риск',x.risk)+ref(x.src))).join('');$('ln').innerHTML=(p.learn||[]).map(x=>`<div class="l"><h3>${e(x.name)}</h3><p>${e(x.how)}</p></div>`).join('');$('pa').innerHTML=(p.path||[]).map(x=>`<div><b>${e(x.n)}</b>${e(x.t)}</div>`).join('')},
basics(){const a=D.basics.items||[];$('bf').innerHTML=['',...new Set(a.map(x=>x.g))].map(g=>`<button data-v="${e(g)}" aria-pressed="${bf===g}">${e(g||'Все')}</button>`).join('');$('bl').innerHTML=a.filter(x=>!bf||x.g===bf).map(x=>row('b-'+x.q,`<h3>${e(x.q)}</h3>`,`<p class="w" style="max-width:62ch">${e(x.a)}</p>`)).join('')},
read(){$('re').innerHTML=(D.read.items||[]).filter(x=>ok(x.url)).map(x=>`<a class="l" href="${e(x.url)}" target="_blank" rel="noopener"><h3>${e(x.title)}</h3><p>${e(x.why)}<br><span style="color:var(--dim)">${e(x.src)} ↗</span></p></a>`).join('')}};
document.addEventListener('toggle',v=>{const k=v.target.dataset?.k;if(k)v.target.open?op.add(k):op.delete(k)},true);
$('nf').onclick=v=>{const b=v.target.closest('button');if(b){nf=b.dataset.v;lim=10;draw.news()}};$('nl').onclick=v=>{if(v.target.id==='more'){lim+=10;draw.news()}};
$('bf').onclick=v=>{const b=v.target.closest('button');if(b){bf=b.dataset.v;draw.basics()}};
let si=0;const stat=i=>{const a=D.brief.stats||[];if(!a.length)return;si=(i+a.length)%a.length;$('nn1').textContent=a[si].n;$('nt').textContent=a[si].t;$('cnt').textContent=si+1+'/'+a.length;const b=$('bar');b.classList.remove('go');if(!calm){void b.offsetWidth;b.classList.add('go')}};
$('pv').onclick=()=>stat(si-1);$('nx').onclick=()=>stat(si+1);$('bar').addEventListener('animationend',()=>stat(si+1));
const secs=[...document.querySelectorAll('[data-say]')];for(const s of secs)s.querySelector('.mob').textContent=s.dataset.say;let cur='';
const say=t=>{if(t===cur)return;cur=t;let n=0;const i=t.indexOf('. ')+1;const w=s=>s.trim().split(' ').map(x=>`<span style="animation-delay:${n++*22}ms">${e(x)} </span>`).join('');$('say').innerHTML=`<b>${w(t.slice(0,i))}</b>${w(t.slice(i))}`};
const el={hy:$('hy'),vx:$('vx'),cr:$('cr'),cta:$('cta'),tag:document.querySelector('.tag'),art:$('art'),lead:$('lead'),head:$('head'),stats:$('stats')},body=document.body,mix=(a,b,p)=>a+(b-a)*p;
let W=0,H=0,m=false,X=0,L=0,aw=1,ah=1,tops=[],ths=[],P=-1,q=0,dirty=true;
const measure=()=>{W=R.clientWidth;H=innerHeight;m=W<900;X=Math.max(W*.29,320);L=el.lead.offsetHeight;aw=el.art.offsetWidth||1;ah=el.art.offsetHeight||1;const y=scrollY;tops=secs.map(s=>s.getBoundingClientRect().top+y);ths=[...document.querySelectorAll('.th')].map(t=>{const r=t.getBoundingClientRect();return{w:t.children,t:r.top+y,h:r.height,n:-1}});P=-1;dirty=true};
const flag=(c,v)=>{if(body.classList.contains(c)!==v)body.classList.toggle(c,v)};
const scroll=()=>measure();
const place=p=>{const s=p*p*(3-2*p),x=mix(W*.555,X,s),y=mix(H*.598,148,s),o=Math.max(0,1-p*2.6),up=`translate3d(0,${-p*46}px,0)`;
 el.hy.style.transform=`translate3d(0,${y}px,0)`;el.vx.style.transform=`translate3d(${x}px,0,0)`;el.cr.style.transform=`translate3d(${x}px,${y}px,0)`;el.tag.style.transform=`translate3d(${x}px,0,0)`;el.cta.style.transform=`translate3d(0,${mix(H*.598-L-80,98,s)}px,0)`;
 for(const k of['lead','head','stats']){el[k].style.opacity=o;el[k].style.transform=up;el[k].style.visibility=o?'':'hidden'}
 const w0=W*.445-48,h0=H*.402-40;el.art.style.transform=`translate3d(${x-X}px,${y-148}px,0) scale(${mix(w0/aw,1,s)},${mix(h0/ah,1,s)})`};
let last=0,ly=-1,still=0;
const tick=t=>{const dt=Math.min(.05,(t-last)/1000||.016);last=t;const y=scrollY,mv=y!==ly;if(!mv&&!dirty&&Math.abs(q-P)<.0004)return;
 if(mv){still=t;flag('sc',true)}ly=y;
 if(m){flag('dark',tops[0]-y<H*.55);P=q=0}
 else{q=Math.min(1,Math.max(0,(y/(H*.62)-.03)/.97));if(P<0||calm)P=q;else P+=(q-P)*(1-Math.exp(-dt*11));if(Math.abs(q-P)<.0005)P=q;place(P);flag('dark',P>.42);flag('fix',P>.97||y>H*.73)}
 let a=0;for(let i=0;i<tops.length;i++)if(tops[i]-y<H*.5)a=i;say(secs[a].dataset.say);
 for(const h of ths){if(h.t+h.h<y-60||h.t>y+H+60)continue;const n=calm?h.w.length:Math.round((H*.86-(h.t-y))/(H*.4+h.h*.6)*(h.w.length+2));if(n!==h.n){h.n=n;for(let i=0;i<h.w.length;i++)h.w[i].classList.toggle('on',i<n)}}
 dirty=false};
const lenis=!calm&&self.Lenis?new Lenis({lerp:.11,wheelMultiplier:.95,smoothWheel:true,syncTouch:false}):null;
const go=(id,now)=>{const n=$(id);if(!n)return;const y=id==='hero'?0:n.getBoundingClientRect().top+scrollY-(m?118:174)+(id==='thesis'?22:0);lenis?lenis.scrollTo(y,{immediate:now,duration:1.1,easing:t=>1-Math.pow(1-t,4)}):scrollTo(0,y)};
document.addEventListener('click',v=>{const a=v.target.closest('a[href^="#"]');if(!a)return;v.preventDefault();const id=a.hash.slice(1);go(id);try{history.replaceState(null,'',a.hash)}catch{}});
new ResizeObserver(()=>measure()).observe(document.querySelector('main'));addEventListener('resize',measure);
const cv=$('art'),c=cv.getContext('2d',{alpha:false});const N=52,seed=Array.from({length:N},(_,i)=>{const r=k=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v)};return[r(1),r(2),r(3),r(4)]});
const paint=t=>{const w=aw,h=ah,d=Math.min(devicePixelRatio||1,1.5);if(w<2||h<2)return;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}c.setTransform(d,0,0,d,0,0);c.fillStyle='#fff';c.fillRect(0,0,w,h);
 const x0=w*.07,x1=w*.93,y0=h*.6,ys=['2026','2027','2028','2030'];c.lineWidth=1;c.strokeStyle='rgba(0,0,0,.16)';c.beginPath();for(let i=0;i<4;i++){const x=Math.round(x0+(x1-x0)*i/3)+.5;c.moveTo(x,0);c.lineTo(x,h)}for(const y of [.16,.6,.86]){c.moveTo(0,Math.round(h*y)+.5);c.lineTo(w,Math.round(h*y)+.5)}c.stroke();
 const f=(s,u)=>{const spread=Math.pow(u,1.25)*h*.5;return y0+((s[0]-.62)*1.25+Math.sin(t*.00022*(.5+s[1])+s[2]*6.3+u*2.4)*.13+Math.sin(u*(4+s[3]*5)+s[1]*9+t*.0003)*.045)*spread};
 for(const s of seed){const near=1-Math.min(1,Math.abs(s[0]-.3)*2.2);c.strokeStyle=`rgba(20,20,20,${.09+near*.24})`;c.beginPath();c.moveTo(x0,y0);for(let k=1;k<=26;k++){const u=k/26;c.lineTo(x0+(x1-x0)*u,f(s,u))}c.stroke()}
 const g=[.27,.35,.4,.5],grow=calm?1:Math.min(1,t/1900),n=Math.round(60*(1-Math.pow(1-grow,3)));c.strokeStyle='#141414';c.lineWidth=Math.max(5,h*.026);c.lineJoin='round';c.beginPath();let lx=x0,yy=y0;for(let k=0;k<=n;k++){const u=k/60;lx=x0+(x1-x0)*u;yy=f(g,u);k?c.lineTo(lx,yy):c.moveTo(lx,y0)}c.stroke();
 const z0=Math.max(14,h*.075);c.fillStyle='#141414';c.fillRect(x0-z0/2,y0-z0/2,z0,z0);c.fillStyle='#f0490f';c.fillRect(lx-z0*.75,yy-z0*.75,z0*1.5,z0*1.5);
 c.fillStyle='#141414';const z=Math.max(13,Math.min(23,w*.0225));c.font=`600 ${z}px IT,sans-serif`;c.textBaseline='bottom';ys.forEach((s,i)=>{const x=x0+(x1-x0)*i/3;c.textAlign=i===3?'right':'left';c.fillText(s,x+(i===3?-9:9),h-10)})};
measure();
const faces=[...document.querySelectorAll('.face')].map(f=>({f,x:0,y:0,tx:0,ty:0}));let mx=null,my=0,nb=2600;
addEventListener('pointermove',v=>{mx=v.clientX;my=v.clientY},{passive:true});
const eyes=t=>{if(t>nb){nb=t+2400+Math.random()*3800;for(const o of faces){o.f.classList.add('bl');setTimeout(()=>o.f.classList.remove('bl'),110)}}
 for(const o of faces){if(o.f.parentNode.className==='mark'&&scrollY+H<document.body.scrollHeight-H)continue;if(mx===null){o.tx=Math.sin(t*.0006)*.8;o.ty=Math.sin(t*.0009)*.35}else if(!o.n||t-o.n>90){o.n=t;const r=o.f.getBoundingClientRect(),dx=mx-r.left-r.width/2,dy=my-r.top-r.height/2,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/(r.width*.6+60));o.tx=dx/d*k;o.ty=dy/d*k}
 const nx=o.x+(o.tx-o.x)*.12,ny=o.y+(o.ty-o.y)*.12;if(Math.abs(nx-o.x)+Math.abs(ny-o.y)>.0015){o.x=nx;o.y=ny;o.f.style.setProperty('--ex',nx.toFixed(3));o.f.style.setProperty('--ey',ny.toFixed(3))}}};
let at=0,pa=0;const loop=t=>{lenis?.raf(t);tick(t);if(!calm)eyes(t);const quiet=t-still>140;if(quiet)flag('sc',false);if(!calm&&scrollY<H*1.7&&t-pa>32&&(quiet||at<1950)){at+=Math.min(60,t-pa||16);pa=t;paint(at)}else if(!quiet)pa=t;requestAnimationFrame(loop)};requestAnimationFrame(loop);
if(calm){const s=()=>paint(0);s();addEventListener('resize',s);document.fonts?.ready.then(s)}
const dn=()=>$('no').innerHTML=[...notes].sort((a,b)=>b.at-a.at).map(n=>`<div class="no"><p>${e(n.text)}</p><button data-n="${e(n.id)}">Удалить</button></div>`).join('');
$('txt').value=ls('radar-draft')||'';$('txt').oninput=()=>ls('radar-draft',$('txt').value);
$('add').onclick=async()=>{const t=$('txt').value.trim();if(!t)return;const n={id:'n'+Date.now(),text:t,at:Date.now()};try{if(db)await db.doc('notes/'+n.id).set({text:t,at:n.at});else{notes.push(n);ls('radar-notes',notes);dn()}$('txt').value='';$('txt').oninput();$('msg').textContent='Сохранено'}catch{$('msg').textContent='Не сохранилось, текст остался в поле'}};
$('no').onclick=async v=>{const b=v.target.closest('button');if(!b)return;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Точно?';return}try{if(db)await db.doc('notes/'+b.dataset.n).delete();else{notes=notes.filter(n=>n.id!==b.dataset.n);ls('radar-notes',notes);dn()}}catch{b.textContent='Не вышло'}};
(async()=>{
 const r=await Promise.allSettled(Object.keys(D).map(async k=>{const q=await fetch(`data/${k}.json`,{cache:'no-cache'});if(!q.ok)throw 0;D[k]=await q.json();draw[k]()}));if(r.every(x=>x.status==='rejected'))$('head').textContent='Не получилось загрузить данные. Обнови страницу.';
 notes=ls('radar-notes')||[];dn();scroll();document.fonts?.ready.then(scroll);if(location.hash.length>1)go(location.hash.slice(1),true);
 db=window.claude?.use?await window.claude.use('db').catch(()=>null):null;if(!db)return;$('own').textContent='Видишь только ты.';
 db.collection('radar').onSnapshot(s=>{for(const d of s.docs)if(d.id in D&&JSON.stringify(D[d.id])!==JSON.stringify(d.data())){D[d.id]=d.data();draw[d.id]()}},()=>{});
 db.collection('notes').onSnapshot(s=>{notes=s.docs.map(d=>({id:d.id,...d.data()}));dn()},()=>{});
})();
}
