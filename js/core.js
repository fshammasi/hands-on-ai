'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), sum=a=>a.reduce((x,y)=>x+y,0), pct=v=>Math.round(v*100)+'%';
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gauss=r=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r());
const shuffle=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sigmoid=z=>1/(1+Math.exp(-z));
const softmax=z=>{const m=Math.max(...z),e=Array.from(z,v=>Math.exp(v-m)),s=sum(e);return e.map(v=>v/s)};

/* A real multilayer neural network: tanh hidden layers, softmax or sigmoid output, trained by backpropagation. */
class Net{
  constructor(sizes,r,soft){this.s=sizes;this.soft=soft;this.W=[];this.B=[];
    for(let l=1;l<sizes.length;l++){const n=sizes[l-1],k=1/Math.sqrt(n);this.W.push(Float64Array.from({length:n*sizes[l]},()=>gauss(r)*k));this.B.push(new Float64Array(sizes[l]))}}
  run(x){this.a=[x];const L=this.W.length;
    for(let l=0;l<L;l++){const n=this.s[l],m=this.s[l+1],W=this.W[l],B=this.B[l],p=this.a[l],o=new Float64Array(m);
      for(let j=0;j<m;j++){let z=B[j];for(let i=0;i<n;i++)z+=W[j*n+i]*p[i];o[j]=l<L-1?Math.tanh(z):this.soft?z:sigmoid(z)}
      this.a.push(l===L-1&&this.soft?softmax(o):o)}
    return this.a[L]}
  fit(x,t,lr){const p=this.run(x);let d=Float64Array.from(p,(v,i)=>v-t[i]);
    for(let l=this.W.length-1;l>=0;l--){const n=this.s[l],W=this.W[l],B=this.B[l],a=this.a[l],q=new Float64Array(n);
      for(let j=0;j<d.length;j++){const g=d[j];for(let i=0;i<n;i++){q[i]+=W[j*n+i]*g;W[j*n+i]-=lr*g*a[i]}B[j]-=lr*g}
      if(l)for(let i=0;i<n;i++)q[i]*=1-a[i]*a[i];d=q}}
}

/* Doodle recogniser used on the front page */
const SHAPES=['Circle','Square','Triangle','Cross'],GN=12;
function raster(strokes){ // strokes: [[ [x,y],... ],...] -> GN*GN ink values, centred and scaled
  const P=strokes.flat();if(!P.length)return new Float64Array(GN*GN);
  const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const k=(GN-3)/Math.max(x1-x0,y1-y0,1e-6),cx=(x0+x1)/2,cy=(y0+y1)/2,g=new Float64Array(GN*GN);
  const put=(x,y)=>{const X=(x-cx)*k+GN/2-.5,Y=(y-cy)*k+GN/2-.5;
    for(let j=Math.floor(Y)-1;j<=Y+2;j++)for(let i=Math.floor(X)-1;i<=X+2;i++)if(i>=0&&j>=0&&i<GN&&j<GN){const v=clamp(1.25-Math.hypot(i-X,j-Y),0,1);if(v>g[j*GN+i])g[j*GN+i]=v}};
  for(const s of strokes){if(s.length===1)put(...s[0]);for(let q=1;q<s.length;q++){const[a,b]=s[q-1],[c,d]=s[q],n=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)*k*2));for(let t=0;t<=n;t++)put(a+(c-a)*t/n,b+(d-b)*t/n)}}
  return g}
function fakeShape(c,r,clean){const rot=(r()-.5)*(clean?.2:.5),ax=Math.exp((r()-.5)*(clean?.3:1.5)),wob=clean?.004:.02+r()*.06,tr=p=>{const x=p[0]*ax+gauss(r)*wob,y=p[1]+gauss(r)*wob;return[x*Math.cos(rot)-y*Math.sin(rot),x*Math.sin(rot)+y*Math.cos(rot)]};
  const way=(v,n)=>{const o=[];for(let i=1;i<v.length;i++)for(let t=0;t<n;t++)o.push([v[i-1][0]+(v[i][0]-v[i-1][0])*t/n,v[i-1][1]+(v[i][1]-v[i-1][1])*t/n]);o.push(v[v.length-1]);return o};
  let s;
  if(c===0){const st=r()*6.28,e=6.28*(clean?1:.9+r()*.2);s=[Array.from({length:25},(_,i)=>[Math.cos(st+e*i/24),Math.sin(st+e*i/24)])]}
  if(c===1)s=[way([[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]],5)];
  if(c===2){const a=(r()-.5)*.6;s=[way([[a,-1],[1,1],[-1,1],[a,-1]],6)]}
  if(c===3)s=[way([[-1,-1],[1,1]],6),way([[1,-1],[-1,1]],6)];
  return s.map(q=>q.map(tr))}
function trainDoodle(){const r=rng(7),net=new Net([GN*GN,16,4],r,true);
  for(let i=0;i<9000;i++){const c=Math.floor(r()*4),t=[0,0,0,0];t[c]=1;net.fit(raster(fakeShape(c,r)),t,.05*(1-i/12000))}return net}

let doodleNet;const getDoodle=()=>doodleNet||(doodleNet=trainDoodle());

/* Colours for canvas: resolves light-dark() through a probe element */
let probe,cc={};
const C=n=>cc[n]||(probe||(probe=document.body.appendChild(Object.assign(document.createElement('span'),{hidden:true}))),probe.style.color=`var(--${n})`,cc[n]=getComputedStyle(probe).color);
const themed=()=>{cc={};document.dispatchEvent(new Event('retheme'))};
if(typeof matchMedia!=='undefined'){matchMedia('(prefers-color-scheme: dark)').addEventListener('change',themed);new MutationObserver(themed).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})}

/* Small canvas chart: data coordinates in, crisp pixels out */
function plot(host,o,render){
  host.classList.add('plot');const c=document.createElement('canvas'),g=c.getContext('2d');host.append(c);c.setAttribute('role','img');c.setAttribute('aria-label',o.label||'Chart');
  const m=o.bare?[6,6,6,6]:[14,16,o.xl?40:20,o.yl?46:18],[x0,x1]=o.x,[y0,y1]=o.y;
  const p={g,c,w:0,h:0,X:v=>m[3]+(v-x0)/(x1-x0)*(p.w-m[1]-m[3]),Y:v=>p.h-m[2]-(v-y0)/(y1-y0)*(p.h-m[0]-m[2]),
    ix:v=>x0+(v-m[3])/(p.w-m[1]-m[3])*(x1-x0),iy:v=>y0+(p.h-m[2]-v)/(p.h-m[0]-m[2])*(y1-y0),
    line(pts,col,w=2.5,dash=[]){g.beginPath();pts.forEach((q,i)=>g[i?'lineTo':'moveTo'](p.X(q[0]),p.Y(q[1])));g.strokeStyle=C(col);g.lineWidth=col==='ink'?w*.75:w;g.lineJoin='round';g.setLineDash(dash);g.stroke();g.setLineDash([])},
    dot(x,y,cls,r=6){g.beginPath();const X=p.X(x),Y=p.Y(y);cls==='b'?g.roundRect(X-r*.88,Y-r*.88,r*1.76,r*1.76,r*.35):g.arc(X,Y,r,0,7);g.fillStyle=C(cls);g.fill();const q=g.createRadialGradient(X-r*.4,Y-r*.5,0,X,Y,r*1.3);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(.6,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=q;g.fill()},
    text(s,x,y,al='left',col='ink',sz=14){g.font=`500 ${sz}px ${getComputedStyle(document.body).fontFamily}`;g.textAlign=al;g.fillStyle=C(col);g.fillText(s,x,y)},
    field(f,st=8){g.save();g.beginPath();g.rect(m[3],m[0],p.w-m[1]-m[3],p.h-m[0]-m[2]);g.clip();for(let X=m[3];X<p.w-m[1];X+=st)for(let Y=m[0];Y<p.h-m[2];Y+=st){const v=f(p.ix(X+st/2),p.iy(Y+st/2));g.globalAlpha=.1+Math.abs(v-.5)*.8;g.fillStyle=C(v>.5?'a':'b');g.fillRect(X,Y,st,st)}g.restore()},
    clip(fn){g.save();g.beginPath();g.rect(m[3],m[0],p.w-m[1]-m[3],p.h-m[0]-m[2]);g.clip();fn();g.restore()},
    draw(){if(!p.w)return;g.clearRect(0,0,p.w,p.h);
      if(!o.bare){g.strokeStyle=C('line');g.lineWidth=1;g.beginPath();g.moveTo(m[3],m[0]);g.lineTo(m[3],p.h-m[2]);g.lineTo(p.w-m[1],p.h-m[2]);g.stroke();
        if(o.xl)p.text(o.xl,(m[3]+p.w-m[1])/2,p.h-12,'center','soft');
        if(o.yl){g.save();g.translate(20,(m[0]+p.h-m[2])/2);g.rotate(-Math.PI/2);p.text(o.yl,0,0,'center','soft');g.restore()}}
      render(p)}};
  const size=()=>{const w=host.clientWidth;if(!w||w===p.w)return;p.w=w;p.h=Math.round(Math.min(o.max||380,w*(o.r||.62)));const d=window.devicePixelRatio||1;c.width=w*d;c.height=p.h*d;c.style.width=w+'px';c.style.height=p.h+'px';g.setTransform(d,0,0,d,0,0);p.draw()};
  p.at=e=>{const b=c.getBoundingClientRect();return[clamp(p.ix(e.clientX-b.left),x0,x1),clamp(p.iy(e.clientY-b.top),y0,y1)]};
  const ro=new ResizeObserver(size);ro.observe(host);
  const re=()=>c.isConnected?p.draw():document.removeEventListener('retheme',re);document.addEventListener('retheme',re);
  queueMicrotask(size);return p}

/* Markup helpers */
const slider=(id,label,min,max,step,v)=>`<label class="sl" for="${id}"><span>${label}<output id="${id}-o">${v}</output></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
const btn=(id,t,cls='')=>`<button type="button" id="${id}" class="${cls}">${t}</button>`;
const bar=(l,v,t,hot)=>`<div class="bar ${hot?'hot':''}"><span>${l}</span><i><b style="width:${clamp(v,0,1)*100}%"></b></i><span>${t??pct(v)}</span></div>`;
const val=(r,id)=>+$('#'+id,r).value;
function wire(r,fn){r.addEventListener('input',e=>{const o=$('#'+e.target.id+'-o',r);if(o)o.textContent=e.target.value;fn(e)})}
function pick(r,sel,fn){const bs=$$(sel,r);bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(b.dataset.v,b)}))}
function every(el,ms,fn){let t=null;const api={on:()=>t!==null,start(){if(t===null)t=setInterval(()=>{if(!el.isConnected||fn()===false)api.stop()},ms)},stop(){clearInterval(t);t=null;api.end&&api.end()}};return api}
async function copy(text,b){const old=b.textContent;try{await navigator.clipboard.writeText(text);b.textContent='Copied'}catch{b.textContent='Select the text and copy it'}setTimeout(()=>b.textContent=old,1800)}
function sortGame(el,items,cats,o={}){let q=shuffle(items),i=0,score=0;
  const show=()=>{if(i>=q.length){el.innerHTML=`<p class="big">${score} of ${q.length}</p><p>${score===q.length?'Every one right.':score>q.length/2?'A solid result. Try again for a perfect round.':'Tricky, isn’t it? Read the explanations and have another go.'}</p>${btn('sg-again','Play again','go')}`;$('#sg-again',el).onclick=()=>{q=shuffle(items);i=score=0;show()};return}
    const[t,a,why]=q[i];el.innerHTML=`<p>${i+1} of ${q.length}. ${o.ask||'Which is it?'}</p><h3 style="margin:6px 0 14px">${t}</h3><div class="row">${cats.map((c,k)=>`<button type="button" data-k="${k}">${c}</button>`).join('')}</div><div aria-live="polite"></div>`;
    $$('[data-k]',el).forEach(b=>b.onclick=()=>{const ok=+b.dataset.k===a;score+=ok;$$('[data-k]',el).forEach(x=>x.disabled=true);$('[aria-live]',el).innerHTML=`<p class="say"><b>${ok?'Right.':'Not quite: '+cats[a]+'.'}</b> ${why}</p>${btn('sg-next',i+1<q.length?'Next':'See score','go')}`;const n=$('#sg-next',el);n.onclick=()=>{i++;show()};n.focus({preventScroll:true})})};
  show()}
const LABS={};
if(typeof module!=='undefined')module.exports={Net,rng,gauss,raster,fakeShape,trainDoodle,SHAPES};
