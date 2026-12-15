'use strict';
/* Theme picker, shared gradients, and colour words that follow the chosen theme */
const LOOKS=[{id:'future',t:'Dark and futuristic',d:'Near-black, teal and coral',bg:'#0b0c0e',fg:'#eef1f3',a:'#ff7a66',b:'#2fd3c0',f:'Sora',an:'coral',bn:'teal'},
{id:'minimal',t:'Clean and minimal',d:'White with one strong violet',bg:'#fff',fg:'#121217',a:'#4a3aff',b:'#8d92a3',f:'Geist',an:'violet',bn:'grey'},
{id:'playful',t:'Warm and playful',d:'Pink, plum and bright yellow',bg:'#fff0f3',fg:'#3b1240',a:'#f7a900',b:'#8e44ad',f:'Fredoka',an:'yellow',bn:'purple'},
{id:'academic',t:'Elegant and academic',d:'Ivory, deep green and gold',bg:'#f8f5ea',fg:'#16291f',a:'#c8963a',b:'#23654a',f:'Newsreader',an:'gold',bn:'green'}];
let look=LOOKS.find(l=>l.id===document.documentElement.dataset.look)||LOOKS[0];
{
const raw=new WeakMap,re=/(?<!Deep |seven )\b(an orange|orange|blue)\b/gi,word=s=>s.replace(re,m=>{const l=m.toLowerCase(),w=l==='blue'?look.bn:l==='orange'?look.an:'a '+look.an;return m[0]<'a'?w[0].toUpperCase()+w.slice(1):w});
const fix=n=>{if(n.nodeType===3){if(re.test(n.data)&&!n.parentElement?.closest('pre,textarea,.console2,.ed,.log,.out,.tutor')){raw.set(n,n.data);n.data=word(n.data)}re.lastIndex=0}else for(const c of n.childNodes)fix(c)};
const root=document.getElementById('main');new MutationObserver(L=>L.forEach(m=>{if(m.type==='characterData')fix(m.target);else m.addedNodes.forEach(fix)})).observe(root,{childList:true,subtree:true,characterData:true});
const again=()=>{const w=document.createTreeWalker(root,4);let n;while(n=w.nextNode())if(raw.has(n))n.data=word(raw.get(n))};
const g=c=>`<linearGradient id="g-${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--${c}) 74%,#fff)"/><stop offset="1" style="stop-color:var(--${c})"/></linearGradient><radialGradient id="r-${c}" cx=".36" cy=".3" r=".78"><stop offset="0" style="stop-color:color-mix(in srgb,var(--${c}) 42%,#fff)"/><stop offset=".55" style="stop-color:var(--${c})"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--${c}) 72%,#000)"/></radialGradient>`;
const st=(id,...s)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${s.map((c,i)=>`<stop offset="${i/(s.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${['a','b','good','bad','ink','soft'].map(g).join('')}${st('metal','#f5f7fa','#b9c1cc','#8a94a3')}${st('dark','#4a515d','#1d2128')}${st('dusk','#2a3563','#8a5b86','#f4a98a')}${st('road','#4b5060','#2b2e38')}${st('brick','#efd9bf','#c99f7c')}${st('paint','#f0604d','#a82a2a')}${st('glass','#cfe3f2','#6f8fb0')}${st('sea','#2b7fa3','#0d3f5c')}${st('sunset','#f7c59b','#ef8f7d')}</defs></svg>`);
const box=document.getElementById('looks'),b=box.firstElementChild,m=box.lastElementChild;
const paint=()=>{b.innerHTML=`<span class="dots"><i style="background:${look.a}"></i><i style="background:${look.b}"></i></span>Theme`;m.querySelectorAll('button').forEach(x=>x.setAttribute('aria-checked',x.dataset.l===look.id))};
m.innerHTML=LOOKS.map(l=>`<button type="button" role="menuitemradio" data-l="${l.id}"><span class="sw" style="background:${l.bg};color:${l.fg};font-family:${l.f};--p:${l.a};--q:${l.b}">Aa</span><span>${l.t}</span><small>${l.d}</small></button>`).join('');
const open=o=>{m.hidden=!o;b.setAttribute('aria-expanded',o);if(o)(m.querySelector('[aria-checked=true]')||m.firstChild).focus()};
b.onclick=()=>open(m.hidden);document.addEventListener('click',e=>{if(!box.contains(e.target))open(false)});
box.addEventListener('keydown',e=>{const B=[...m.children],i=B.indexOf(document.activeElement);if(e.key==='Escape'){open(false);b.focus()}if(i>=0&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();B[(i+(e.key==='ArrowDown'?1:3))%4].focus()}});
m.onclick=e=>{const x=e.target.closest('[data-l]');if(!x)return;look=LOOKS.find(l=>l.id===x.dataset.l);document.documentElement.dataset.look=look.id;try{localStorage.setItem('hands-on-ai-look',look.id)}catch{}paint();themed();again()};
paint();document.documentElement.dataset.look=look.id;
}
