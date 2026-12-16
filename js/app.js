'use strict';
{
const main=$('#main'),KEY='hands-on-ai';let S={done:{},lvl:1,last:''};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const byId=Object.fromEntries(LESSONS.map(l=>[l.id,l])),tick=d=>`<span class="tick ${d?'on':''}"><svg viewBox="0 0 14 14"><path d="M2 7.5 5.5 11 12 3" fill="none" stroke="currentColor" stroke-width="2.6"/></svg></span>`;
const count=()=>LESSONS.filter(l=>S.done[l.id]).length,next=()=>LESSONS.find(l=>!S.done[l.id])||LESSONS[0];
const ICON=['<circle cx="16" cy="16" r="11"/>','<rect x="5" y="5" width="22" height="22"/>','<path d="M16 4 28 27H4z"/>','<path d="M6 6 26 26M26 6 6 26"/>'].map(p=>`<svg viewBox="0 0 32 32" aria-hidden="true">${p}</svg>`);
let doodle;const fams=Object.fromEntries(FAMS.map(f=>['fam-'+f.id,f])),typ=Object.fromEntries(TYPES.map(t=>['ai-'+t.id,t])),seen=()=>S.seen||(S.seen={});

/* Live pictures for cards: draw each demo once off-screen and reuse its first frame */
const TH={'what-is-ai':'ani',history:'symbolic','rules-vs-learning':'naive-bayes','nearest-neighbours':'knn',regression:'linear-logistic','gradient-descent':'online-learning',overfitting:'forecasting',measuring:'anomaly',clustering:'unsupervised',reinforcement:'pathfinding',neuron:'snn',networks:'mlp',vision:'cnn',tokens:'speech',embeddings:'multimodal',attention:'transformer','next-word':'distillation','training-llms':'rlhf',prompting:'decision-tree','rag-agents':'agentic','image-generation':'diffusion',limits:'bayes-net',fairness:'federated','search-planning':'optimisation',uncertainty:'causal',efficiency:'slm',production:'monitoring'},pics={};
const pic=id=>{if(pics[id])return pics[id];const h=document.createElement('div');h.style.cssText='position:absolute;left:-9999px;width:360px';document.body.append(h);try{DEMO[id](h);const z=$('.vz',h);$$('[data-a]',z).forEach(x=>{x.removeAttribute('data-a');x.removeAttribute('tabindex')});pics[id]=z.firstElementChild?.tagName==='svg'?z.innerHTML:`<div class="h">${z.innerHTML}</div>`}catch(e){console.error(id,e);pics[id]=' '}h.remove();return pics[id]};
const cardx=(href,id,t,d,on,x='')=>`<a class="cardx" href="${href}" ${x}>${tick(on)}<div class="th" data-th="${id}" aria-hidden="true" inert></div><b>${t}</b>${d?`<small>${d}</small>`:''}</a>`;
const fillThumbs=()=>{const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.innerHTML=pic(e.target.dataset.th)}}),{rootMargin:'500px'});$$('[data-th]',main).forEach(t=>io.observe(t))};

window.SITE={cardx,fillThumbs};
function home(){
  const n=count(),nx=next(),nb=CODE.next();
  main.innerHTML=`<section class="band sky hero"><div class="intro"><h1>Learn AI by building it</h1><div><p>Write real models in your browser, from a spam detector to your own mini GPT. See each idea move, then code it yourself.</p><div class="row" style="margin:0"><a class="btn go" href="#build-${nb.id}">${CODE.started(nb)?'Continue: '+nb.t:'Build your first model'}</a><a class="btn" href="#${nx.id}">${n?'Next lesson: '+nx.t:'Start with lesson 1'}</a></div></div></div>
  <div class="console"><div class="net"><canvas class="pad" id="pad" role="img" aria-label="Drawing pad"></canvas><svg class="wires" id="wires" viewBox="0 0 200 300" preserveAspectRatio="none" aria-hidden="true"></svg><div class="outs" id="outs" aria-live="polite"></div></div>
  <div class="foot"><p id="netnote">This is a real neural network. Draw a circle, square, triangle or cross and watch 16 neurons decide.</p><div class="row">${btn('pad-c','Clear and draw')}${btn('pad-n','Show me another')}</div></div></div></section>
  <section class="band"><h2>What you will build</h2><p style="margin:12px 0 0">Eight working models, written by you in real Python and checked at every step. Then you use them right here.</p>${CODE.cards()}</section>
  <section class="band"><h2>Where would you like to start?</h2><div class="three">${[['Never coded','Write your first program in two minutes. The first three exercises teach all the Python you need to begin.','code-average',1,'Write your first program'],['I know some Python','Build a neural network that reads your handwriting, with every line in your hands.','build-digits',2,'Build the handwriting reader'],['I work with AI','Write a transformer from scratch, backpropagation included, and train it in the browser.','build-minigpt',3,'Build a mini GPT']].map(x=>`<div><h3>${x[0]}</h3><p>${x[1]}</p><a class="btn" data-l="${x[3]}" href="#${x[2]}">${x[4]}</a></div>`).join('')}</div></section>
  <section class="band" id="lessons"><h2>All ${LESSONS.length} lessons</h2>${n?`<div class="prog" role="img" aria-label="${n} of ${LESSONS.length} lessons done"><b style="width:${n/LESSONS.length*100}%"></b></div><p style="margin:0">${n} of ${LESSONS.length} done</p>`:'<p style="margin:12px 0 0">Each one has a visual lab and an exercise where you code the idea yourself.</p>'}</section>
  ${PARTS.map(p=>`<section class="band"><div class="parthead"><h3 style="font-size:26px">${p.t}</h3><p>${p.d}</p></div><div class="cards">${p.L.map(l=>cardx('#'+l.id,TH[l.id],l.t,LABS[l.id].t,S.done[l.id])).join('')}</div></section>`).join('')}
  <section class="band sky"><div class="part"><div><h2>Ready to test yourself?</h2></div><div><p style="margin-top:0">Hunt the bugs in five broken models, match real problems to the right method, and take the expert round.</p><a class="btn go" href="#practice">Go to practice</a></div></div></section>`;
  fillThumbs();
  $$('[data-l]',main).forEach(a=>a.onclick=()=>{S.lvl=+a.dataset.l;save()});hero()}

function hero(){
  const pad=$('#pad'),g=pad.getContext('2d'),r=rng(Date.now()%1e7);let K=[],on=false,demo=0;
  const size=()=>{const w=pad.clientWidth,d=devicePixelRatio||1;pad.width=w*d;pad.height=w*d;paint()};
  const paint=()=>{if(!pad.isConnected)return;const w=pad.width;g.clearRect(0,0,w,w);g.fillStyle=C('edge');g.globalAlpha=.55;for(let i=1;i<12;i++)for(let j=1;j<12;j++){g.beginPath();g.arc(i*w/12,j*w/12,w/330,0,7);g.fill()}g.globalAlpha=1;const q=g.createLinearGradient(0,0,w,w);q.addColorStop(0,C('a'));q.addColorStop(1,C('b'));g.strokeStyle=q;g.lineWidth=w/30;g.lineCap=g.lineJoin='round';K.forEach(s=>{g.beginPath();const P=s.map(p=>[p[0]*w,p[1]*w]);g.moveTo(...P[0]);if(P.length<3||demo!==null)P.forEach(p=>g.lineTo(p[0]+.1,p[1]));else{for(let i=1;i<P.length-1;i++)g.quadraticCurveTo(...P[i],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);g.lineTo(...P[P.length-1])}g.stroke()})};
  document.addEventListener('retheme',paint);
  const think=()=>{if(!doodle)return;const has=K.length,p=has?doodle.run(raster(K)):[0,0,0,0],h=has?doodle.a[1]:Array(16).fill(0),W=doodle.W[1],top=has?p.indexOf(Math.max(...p)):-1;let s='';
    for(let j=0;j<16;j++){const y=12+j*18.4,a=Math.abs(h[j]);s+=`<path d="M0 ${40+j*14.6}C45 ${40+j*14.6} 50 ${y} 92 ${y}" stroke="${h[j]>0?'var(--a)':'var(--b)'}" stroke-width="${.8+a*3}" opacity="${.35+a*.65}"/>`;
      for(let k=0;k<4;k++){const c=h[j]*W[k*16+j];if(has&&Math.abs(c)<.25)continue;s+=`<path d="M92 ${y}C145 ${y} 150 ${38+k*75} 200 ${38+k*75}" stroke="${c>0?'var(--a)':'var(--b)'}" stroke-width="${clamp(.6+Math.abs(c)*1.6,.6,6)}" opacity="${clamp(.25+Math.abs(c)*.4,.25,.95)}"/>`}}
    for(let j=0;j<16;j++)s+=`<ellipse cx="92" cy="${12+j*18.4}" rx="${420/Math.max(90,$('#wires').clientWidth)*3}" ry="7.5" fill="${h[j]>.15?'url(#r-a)':h[j]<-.15?'url(#r-b)':'var(--line)'}"/>`;
    $('#wires').innerHTML=`<g fill="none">${s}</g>`;$('#outs').innerHTML=SHAPES.map((n,i)=>`<div class="${i===top?'win':''}">${ICON[i]}<span>${n} ${has?pct(p[i]):''}</span><i><b style="width:${p[i]*100}%"></b></i></div>`).join('')};
  const show=c=>{K=fakeShape(c,r,1).map(s=>s.map(p=>[.5+p[0]*.3,.5+p[1]*.3]));paint();think()};
  const at=e=>{const b=pad.getBoundingClientRect();return[clamp((e.clientX-b.left)/b.width,0,1),clamp((e.clientY-b.top)/b.height,0,1)]};
  pad.onpointerdown=e=>{if(demo!==null){K=[];demo=null}on=true;try{pad.setPointerCapture(e.pointerId)}catch{}K.push([at(e)]);paint()};pad.onpointermove=e=>{if(!on)return;K[K.length-1].push(at(e));paint();think()};pad.onpointerup=pad.onpointercancel=()=>{if(on){on=false;think()}};
  $('#pad-c').onclick=()=>{K=[];demo=null;paint();think()};$('#pad-n').onclick=()=>{demo=((demo??-1)+1)%4;show(demo)};
  demo=2;K=fakeShape(2,r,1).map(s=>s.map(p=>[.5+p[0]*.3,.5+p[1]*.3]));new ResizeObserver(size).observe(pad);
  if(doodle)think();else setTimeout(()=>{const t=performance.now();doodle=getDoodle();const s=((performance.now()-t)/1000).toFixed(1),n=$('#netnote');if(n)n.textContent=`This is a real neural network. It just learned from 9,000 scribbles in ${s} seconds, in your browser. Draw a circle, square, triangle or cross.`;if($('#wires'))think()},60)}

function quizUI(host,Q,done){
  let got=0,right=0;host.innerHTML=Q.map((q,i)=>{const o=shuffle(q[1].map((t,k)=>[t,k]));return`<fieldset data-q="${i}"><legend>${q[0]}</legend>${o.map(x=>`<button type="button" data-k="${x[1]}">${x[0]}</button>`).join('')}<p class="why" aria-live="polite"></p></fieldset>`}).join('');
  $$('fieldset',host).forEach(f=>{const q=Q[f.dataset.q],B=$$('button',f);B.forEach(b=>b.onclick=()=>{const ok=b.dataset.k==='0';got++;right+=ok;B.forEach(x=>{x.disabled=true;if(x.dataset.k==='0')x.classList.add('yes')});if(!ok)b.classList.add('no');$('.why',f).innerHTML=`<b>${ok?'Right.':'Not quite.'}</b> ${q[2]}`;if(got===Q.length)done(right)})})}

const codeBox=c=>`<div class="code"><div class="row"><button type="button" class="go" data-run>Edit and run</button><button type="button" data-copy>Copy code</button></div><pre><code>${esc(c)}</code></pre></div>`;
const wireCopy=r=>{$$('[data-copy]',r).forEach(b=>b.onclick=()=>copy(b.closest('.code').querySelector('code').textContent,b));CODE.wireRun(r)};

function lesson(l){
  const i=LESSONS.indexOf(l),p=LESSONS[i-1],n=LESSONS[i+1],L=LABS[l.id];S.last=l.id;save();
  main.innerHTML=`<div class="band lesson"><aside class="side" aria-label="Lessons">${PARTS.map(q=>`<h4>${q.t}</h4>${q.L.map(x=>`<a href="#${x.id}" class="${S.done[x.id]?'ok':''}" ${x===l?'aria-current="page"':''}>${x.t}</a>`).join('')}`).join('')}</aside>
  <article><label class="jump" for="jump">Jump to a lesson<select id="jump">${PARTS.map(q=>`<optgroup label="${q.t}">${q.L.map(x=>`<option value="${x.id}" ${x===l?'selected':''}>${x.t}</option>`).join('')}</optgroup>`).join('')}</select></label>
  <p style="margin:14px 0 8px;color:var(--soft)">${l.part}, lesson ${i+1} of ${LESSONS.length}</p><h1>${l.t}</h1><p class="lede">${l.lead}</p>
  <div class="lvl" role="group" aria-label="How much detail"><span>Show me</span>${['The idea','+ How it works','+ Maths and code'].map((t,k)=>`<button type="button" data-d="${k+1}" aria-pressed="${S.lvl===k+1}">${t}</button>`).join('')}</div>
    <section class="lab"><h2>${L.t}</h2><p>${L.d}.</p><div id="lab"></div><div class="tries"><h3 style="margin-bottom:8px">Try this</h3>${l.tries.map((t,k)=>`<label for="try-${k}"><input type="checkbox" id="try-${k}"><span>${t}</span></label>`).join('')}</div></section>
  <section><h2>Now code it</h2><div class="lab codeit" id="codeit"></div></section>
  <section><h2>The idea</h2>${l.core}</section>
  <section><details class="deep" data-d="2"><summary>How it works in more detail</summary><div>${l.more}</div></details><details class="deep" data-d="3"><summary>${l.code?'The maths and code':'The technical view'}</summary><div>${l.tech}${l.code?codeBox(l.code):''}</div></details></section>
  <section><h2>Out in the world</h2><p>${l.real}</p>${TYPES.some(t=>t.l===l.id)?`<h3 style="margin:20px 0 10px">Types of AI that use this</h3><div class="words">${TYPES.filter(t=>t.l===l.id).map(t=>`<a class="btn" href="#ai-${t.id}">${t.s}</a>`).join('')}</div>`:''}<h3 style="margin:20px 0 6px">Check the facts</h3><ul>${SOURCES[l.id].map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul></section>
  <section><h2>Check yourself</h2><div id="quiz"></div><div id="res" aria-live="polite"></div><div class="row">${btn('done',S.done[l.id]?'Done. Mark as not done':'Mark lesson as done')}</div></section>
  <div class="pn">${p?`<a class="btn" href="#${p.id}">Back: ${p.t}</a>`:'<span></span>'}<a class="btn go" href="#${n?n.id:'practice'}">Next: ${n?n.t:'Practice'}</a></div></article></div>`;
  const lv=()=>{$$('details.deep',main).forEach(d=>d.open=+d.dataset.d<=S.lvl);$$('.lvl button',main).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===S.lvl))};lv();
  $$('.lvl button',main).forEach(b=>b.onclick=()=>{S.lvl=+b.dataset.d;save();lv()});$('#jump').onchange=e=>location.hash=e.target.value;
  const mark=v=>{v?S.done[l.id]=1:delete S.done[l.id];save();$('#done').textContent=v?'Done. Mark as not done':'Mark lesson as done';$(`.side a[href="#${l.id}"]`).classList.toggle('ok',v)};$('#done').onclick=()=>mark(!S.done[l.id]);
  mount(l.id,$('#lab'));CODE.inline($('#codeit'),l.id,()=>mark(true));quizUI($('#quiz'),l.quiz,r=>{mark(true);$('#res').innerHTML=`<p class="say"><b>${r} of ${l.quiz.length} right.</b> ${r===l.quiz.length?'You have got this one.':'Read the explanations above, then replay the lab.'} The lesson is marked as done.</p>`});wireCopy(main)}

function mount(id,el){try{LABS[id].go(el)}catch(e){console.error(e);el.innerHTML='<p class="say">This lab could not start in your browser. The rest of the lesson still works.</p>'}}

function labs(id){
  const l=byId[id]||LESSONS[0];main.innerHTML=`<section class="band sky" style="padding-bottom:28px"><h1>Labs</h1><p style="margin:12px 0 18px">Every experiment in the course, ready to play with.</p><label for="lab-s" style="display:block;max-width:460px">Choose a lab<select id="lab-s">${PARTS.map(q=>`<optgroup label="${q.t}">${q.L.map(x=>`<option value="${x.id}" ${x===l?'selected':''}>${LABS[x.id].t}</option>`).join('')}</optgroup>`).join('')}</select></label></section>
  <section class="band"><div class="lab"><h2>${LABS[l.id].t}</h2><p>${LABS[l.id].d}.</p><div id="lab"></div></div></section><section class="band"><div class="part"><div><h2>Things to try</h2></div><div><ul>${l.tries.map(t=>`<li>${t}</li>`).join('')}</ul><a class="btn" href="#${l.id}">Read the lesson: ${l.t}</a></div></div></section>`;
  $('#lab-s').onchange=e=>location.hash='lab-'+e.target.value;mount(l.id,$('#lab'))}

function practice(){
  main.innerHTML=`<section class="band sky"><h1>Practice</h1><p style="margin:12px 0 0">Find out why a model fails, choose the right method, and answer under pressure.</p></section>
  <section class="band">${CPARTS.filter(p=>p[0]==='fix').map(CODE.partList).join('')}<p style="margin:0">Want something bigger? <a href="#code">Build a whole model</a>.</p></section>
  <section class="band"><div class="part"><div><h2>Which method fits?</h2><p>Choosing the right kind of AI for a problem is the first real skill of the job.</p></div><div class="lab" id="tg"></div></div></section>
  <section class="band sky"><div class="part"><div><h2>Name that AI</h2><p>Ten real situations from across the whole map. Which one is at work?</p>${btn('nt-n','New situations')}<div id="nt-r" aria-live="polite" style="margin-top:20px"></div></div><div id="nt"></div></div></section>
  <section class="band"><div class="part"><div><h2>Expert round</h2><p>Eight harder questions for people who build with AI. Some need a quick calculation.</p>${btn('ex-n','New questions')}<div id="ex-r" aria-live="polite" style="margin-top:20px"></div></div><div id="ex"></div></div></section>
  <section class="band"><div class="part"><div><h2>Mixed quiz</h2><p>Ten questions from across the course. You get a new set each time.</p>${btn('mq-n','New questions')}<div id="mq-r" aria-live="polite" style="margin-top:20px"></div></div><div id="mq"></div></div></section>
  <section class="band"><h2>Projects</h2><p style="margin-top:12px">They go from no-code to advanced. The Python ones run right here: press Edit and run.</p>${PROJECTS.map((p,i)=>`<details class="proj" ${i?'':'open'}><summary>${p.t}<small>${p.l}. ${p.d}</small></summary><ol>${p.s.map(s=>`<li>${s}</li>`).join('')}</ol>${p.c?codeBox(p.c):''}</details>`).join('')}</section>`;
  sortGame($('#tg'),TOOLGAME,TOOLS,{ask:'Pick the best fit.'});const mq=()=>{$('#mq-r').innerHTML='';quizUI($('#mq'),shuffle(LESSONS.flatMap(l=>l.quiz)).slice(0,10),r=>{$('#mq-r').innerHTML=`<p class="big">${r} of 10</p><p>${r>8?'Excellent. Take on a project.':r>5?'Good going. Revisit the topics you missed.':'A fair start. The labs make these ideas stick.'}</p>`})};mq();$('#mq-n').onclick=mq;const nt=()=>{$('#nt-r').innerHTML='';quizUI($('#nt'),typeQuiz(TYPES,10),r=>$('#nt-r').innerHTML=`<p class="big">${r} of 10</p>`)};nt();$('#nt-n').onclick=nt;const ex=()=>{$('#ex-r').innerHTML='';quizUI($('#ex'),shuffle(EXPERT).slice(0,8),r=>$('#ex-r').innerHTML=`<p class="big">${r} of 8</p><p>${r>6?'Expert level.':r>4?'Strong. Check the ones you missed.':'These are hard. The technical layer of each lesson covers them.'}</p>`)};ex();$('#ex-n').onclick=ex;wireCopy(main)}

function typesMap(){
  const n=TYPES.filter(t=>seen()[t.id]).length;let h='images',w='make';
  main.innerHTML=`<section class="band sky" style="padding-bottom:20px"><h1>The map of AI</h1><div class="mapbar"><p style="margin:0">${KINDS} types, plus AI in production. ${n?`You have played with ${n}, marked with a tick.`:'Each one gets a tick once you have played with it.'}</p><label for="ts">Find a type<input type="search" id="ts" placeholder="Try “image” or “LoRA”"></label></div></section>
  <section class="band"><h2>Which AI do I need?</h2><div class="two" style="margin-top:20px"><div><h3 style="margin-bottom:10px">I have</h3><div class="words" id="fh">${Object.entries(HAVE).map(([k,t])=>`<button type="button" data-v="${k}" aria-pressed="${k===h}">${t}</button>`).join('')}</div></div><div><h3 style="margin-bottom:10px">I want to</h3><div class="words" id="fw">${Object.entries(WANT).map(([k,t])=>`<button type="button" data-v="${k}" aria-pressed="${k===w}">${t}</button>`).join('')}</div></div></div><div id="fr" class="three" aria-live="polite"></div></section>
  <p id="tn" class="band" aria-live="polite" style="padding-block:0;margin:0"></p>${FAMS.map(f=>`<section class="band famx"><div class="parthead"><h2><a href="#fam-${f.id}">${f.t}</a></h2><p>${f.d}</p></div><div class="cards sm">${f.L.map(t=>cardx('#ai-'+t.id,t.id,t.s,'',seen()[t.id],`data-s="${esc((t.s+' '+t.t+' '+t.d+' '+t.u.join(' ')).toLowerCase())}"`)).join('')}</div></section>`).join('')}`;fillThumbs();
  const f=()=>$('#fr').innerHTML=FIND[h][w].split(' ').slice(0,3).map((i,k)=>{const t=typ['ai-'+i];return`<div><h3>${k?'':'Start with '}${t.s}</h3><p>${t.d}</p><a class="btn ${k?'':'go'}" href="#ai-${i}">Try it</a></div>`}).join('');pick($('#fh'),'button',v=>{h=v;f()});pick($('#fw'),'button',v=>{w=v;f()});f();
  $('#ts').oninput=e=>{const q=e.target.value.trim().toLowerCase();let c=0;$$('[data-s]',main).forEach(l=>{const m=l.dataset.s.includes(q);c+=m;l.style.display=m?'':'none'});$$('.famx',main).forEach(x=>x.style.display=$$('[data-s]',x).some(l=>!l.style.display)?'':'none');$('#tn').textContent=q?c?`${c} match${c>1?'':'es'}`:'No type matches. Try a shorter word.':''}}

function family(f,go){
  const i=FAMS.indexOf(f),nx=FAMS[i+1];
  main.innerHTML=`<section class="band sky" style="padding-bottom:22px"><p style="margin:0 0 8px"><a href="#types" style="color:inherit">Map of AI</a></p><h1>${f.t}</h1><p style="margin:12px 0 16px">${f.d}</p><div class="lvl" role="group" aria-label="How much detail"><span>Show me</span>${['The idea','+ Under the hood'].map((t,k)=>`<button type="button" data-d="${k+1}" aria-pressed="${(S.lvl>1)===!!k}">${t}</button>`).join('')}</div></section>
  <div class="band fam"><aside class="side idx" aria-label="Types on this page">${f.L.map(t=>`<a href="#ai-${t.id}">${t.s}</a>`).join('')}</aside><div>
  ${f.L.map((t,k)=>`<section class="type" id="sec-${t.id}" tabindex="-1"><div class="t1"><h2>${t.t}</h2><p class="lede">${t.d}</p></div><div class="demo" data-id="${t.id}"></div><div class="t2"><ul class="uses">${t.u.map(u=>`<li>${u}</li>`).join('')}</ul><p><b>Watch out:</b> ${t.k}</p><p class="tl2"><a href="#code-${CODE.forLesson(t.l)[0].id}">Code it: ${CODE.forLesson(t.l)[0].t}</a><br><a href="#${t.l}">Full lesson: ${byId[t.l].t}</a></p><details class="hood" ${S.lvl>1?'open':''}><summary>Under the hood</summary><p class="math">${esc(DEEP[t.id][0])}</p><p>${esc(DEEP[t.id][1])}</p><p class="ref">Look it up: ${DEEP[t.id][2].split('; ').map(r=>`<a href="https://scholar.google.com/scholar?q=${encodeURIComponent(r.replace(/[“”(),]/g,' ')+' '+t.s)}" target="_blank" rel="noopener">${esc(r)}</a>`).join('; ')}</p></details></div></section>`).join('')}</div></div>
  <section class="band sky"><div class="part"><div><h2>Name that AI</h2><p>${f.L.length<5?'Four':f.L.length<8?'Five':'Six'} situations. Which type is at work?</p><div id="fq-r" aria-live="polite"></div></div><div><div id="fq"></div><a class="btn go" href="#${nx?'fam-'+nx.id:'practice'}">Next: ${nx?nx.t:'Practice'}</a></div></div></section>`;
  $$('.demo').forEach(d=>{const id=d.dataset.id;try{DEMO[id](d)}catch(e){console.error(id,e);d.innerHTML='<p class="say">This demo could not start in your browser.</p>'}const m=()=>{if(!seen()[id]){seen()[id]=1;save()}};d.addEventListener('click',e=>{if(e.target.closest('[data-a]'))m()});d.addEventListener('input',m)});
  $$('.lvl button',main).forEach(b=>b.onclick=()=>{const d=+b.dataset.d;S.lvl=d>1?Math.max(2,S.lvl):1;save();$$('.lvl button',main).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.hood',main).forEach(x=>x.open=d>1)});
  const n=Math.min(f.L.length,f.L.length<8?5:6);quizUI($('#fq'),typeQuiz(f.L,n),r=>$('#fq-r').innerHTML=`<p class="big">${r} of ${n}</p>`);
  if(go){const s=$('#sec-'+go.id);s.scrollIntoView({behavior:'instant'});s.focus({preventScroll:true})}}

const ALLG=[...GLOSS.map(g=>[...g]),...TYPES.filter(t=>!GLOSS.some(g=>g[0].toLowerCase().startsWith(t.s.toLowerCase().split(',')[0].replace(/s$/,'')))).map(t=>[t.t,t.d,'ai-'+t.id])].sort((a,b)=>a[0].localeCompare(b[0]));
function gloss(){
  main.innerHTML=`<section class="band sky"><h1>Glossary</h1><label for="gs" style="display:block;max-width:460px;margin-top:18px">Search ${ALLG.length} terms<input type="search" id="gs" placeholder="Try “token” or “error”"></label></section><section class="band"><p id="gn" aria-live="polite" style="margin:0"></p><div class="gl" id="gl" style="margin-top:0"></div></section>`;
  const f=()=>{const q=$('#gs').value.trim().toLowerCase(),r=ALLG.filter(g=>(g[0]+g[1]).toLowerCase().includes(q));$('#gl').innerHTML=r.map(g=>`<div><h3>${g[0]}</h3><p>${g[1]} <a href="#${g[2]}">${g[2].startsWith('ai-')?'Try it':'See lesson'}</a></p></div>`).join('');$('#gn').textContent=r.length?'':'No term matches. Try a shorter word.'};$('#gs').oninput=f;f()}

function route(first){
  const h=location.hash.slice(1),l=byId[h],lab=h.startsWith('lab-')||h==='labs';if(h==='main'||h==='skip'){main.focus();return}
  let cd='';const ty=typ[h],fa=fams[h]||ty&&ty.f;if(l||fa)CODE.route('');if(l)lesson(l);else if(fa)family(fa,ty);else if(cd=CODE.route(h));else if(h==='types')typesMap();else if(lab)labs(h.slice(4));else if(h==='practice')practice();else if(h==='glossary')gloss();else home();
  document.title=(cd?cd+' | ':l?l.t+' | ':ty?ty.s+' | ':fa?fa.t+' | ':h==='types'?'Map of AI | ':lab?'Labs | ':h==='practice'?'Practice | ':h==='glossary'?'Glossary | ':'')+'Hands-on AI';
  const nav=cd?'code':l||h==='lessons'?'lessons':fa||h==='types'?'types':lab?'labs':h;$$('.top nav a').forEach(a=>a.getAttribute('href')==='#'+nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(ty)return;if(h==='lessons')$('#lessons').scrollIntoView({behavior:'instant'});else scrollTo({top:0,behavior:'instant'});if(first!==true)main.focus({preventScroll:true})}
addEventListener('hashchange',route);route(true);
}
