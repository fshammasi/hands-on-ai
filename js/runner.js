'use strict';
/* Runs Python in a worker: Pyodide (full Python) first, Skulpt (basic Python) if the page blocks it */
const PY=(()=>{
const W=`const npInit=${NPJS.toString()},NPPY=${JSON.stringify(NPPY)},LABPY=${JSON.stringify(LABPY)};let LAB={},kept=null;
const labData=n=>{if(n!=='digits')return JSON.stringify(LAB[n]);const x=[],p=LAB.px;for(let i=0;i<p.length;i+=64)x.push(Array.from(p.slice(i,i+64),c=>parseInt(c,17)));return JSON.stringify({x,y:Array.from(LAB.ans,Number)})},labPost=j=>{const d=JSON.parse(j);if('ret' in d||!quiet)post(d)};
let py,sk,out,lines;const post=m=>postMessage(m),CDN='https://cdn.jsdelivr.net/pyodide/v0.28.3/full/';let n=0;const wait={};
const BIG={sklearn:'scikit-learn',pandas:'pandas',matplotlib:'matplotlib'};let inPre=false;const askJS=s=>inPre?Promise.resolve('(skipped)'):new Promise((y,z)=>{const id=++n;wait[id]=[y,z];post({ask:id,m:s})});
const print=s=>{if(quiet===2)return;if(++lines>2000)throw Error('Stopped after 2,000 lines of output.');out.push(s);if(!quiet)post({out:s})};let quiet=false;
const boot=async()=>{post({st:'Loading Python. The first time takes a few seconds.'});
 try{await fetch(CDN+'pyodide-lock.json');importScripts(CDN+'pyodide.js');py=await loadPyodide({indexURL:CDN,stdout:s=>print(s+'\\n'),stderr:()=>{}});py.globals.set('_ask_js',askJS);
 py.runPython(\`import sys,types,json,os
os.environ['MPLBACKEND']='agg'
_m=types.ModuleType('ai')
sys.modules['ai']=_m
async def _real(prompt):
    if not isinstance(prompt,(str,list)): raise TypeError('ask() needs a string, or a list of messages')
    return str(await _ask_js(json.dumps(prompt)))
def _figs():
    if 'matplotlib.pyplot' not in sys.modules: return []
    import io,base64
    p=sys.modules['matplotlib.pyplot'];r=[]
    for i in p.get_fignums():
        b=io.BytesIO();p.figure(i).savefig(b,format='png',dpi=110,bbox_inches='tight');r.append(base64.b64encode(b.getvalue()).decode())
    p.close('all')
    return r
\`);py.globals.set('_lab_data',labData);py.globals.set('_lab_post',labPost);py.globals.set('_LABPY',LABPY);py.runPython("_l=types.ModuleType('lab')\\n_l._lab_data=_lab_data\\n_l._lab_post=_lab_post\\nexec(_LABPY,_l.__dict__)\\nsys.modules['lab']=_l");post({eng:'full'})}
 catch(e){py=null;try{importScripts('https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js','https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js');sk=self.Sk;sk.configure({output(){},__future__:sk.python3});const F=sk.builtinFiles.files;delete F['src/lib/json.js'];F['src/lib/json.py']='JSONDecodeError=ValueError\\ndef loads(s):\\n    return _jl(s)\\ndef dumps(o,**k):\\n    return _jd(o)\\n';
 for(const f in F)if(f.startsWith('src/lib/numpy'))delete F[f];F['src/lib/numpy.py']=NPPY;F['src/lib/lab.py']=LABPY;npInit(sk);sk.builtins._lab_data=new sk.builtin.func(x=>new sk.builtin.str(labData(x.v)));sk.builtins._lab_post=new sk.builtin.func(x=>{labPost(x.v);return sk.builtin.none.none$});
 sk.builtins._jl=new sk.builtin.func(x=>{let v;try{v=JSON.parse(x.v)}catch{throw new sk.builtin.ValueError('not valid JSON')}return sk.ffi.remapToPy(v)});sk.builtins._jd=new sk.builtin.func(x=>new sk.builtin.str(JSON.stringify(sk.ffi.remapToJs(x))));
 sk.builtins._ev=new sk.builtin.func(x=>{const t=String(x.v);if(!/^[0-9+*/(). -]+$/.test(t))throw new sk.builtin.ValueError('only arithmetic works here');let v;try{v=Function('return ('+t+')')()}catch{throw new sk.builtin.ValueError('not valid arithmetic')}return sk.ffi.remapToPy(v)});
 await sk.misceval.asyncToPromise(()=>sk.importMainWithBody('t',false,'x=1',true));post({eng:'basic'})}catch(e2){sk=null;post({eng:'none',why:String(e2)})}}};
const ready=boot();let up=false,fetching=0,early=ready.then(()=>{up=true});
/* Fetch and import the libraries of an example as soon as it is opened, before Run is pressed */
const getLibs=async c=>{if(!py)return;fetching=1;try{await py.loadPackagesFromImports(c,{messageCallback(){},errorCallback(){}});await py.runPythonAsync(c.split('\\n').filter(x=>/^(import|from) /.test(x)).join('\\n'),{globals:py.toPy({})})}finally{fetching=0}};
const FAKE='calls=[]\\nasync def ask(prompt):\\n    calls.append(prompt)\\n    return str(reply(prompt))\\n';
const text='def text_of(p):\\n    return p if isinstance(p,str) else " ".join(str(m["content"]) for m in p)\\n';
async function runPy(d){
 const src=(d.pre||'')+'\\n'+d.code,imp=py.runPython('from pyodide.code import find_imports\\nfind_imports')(src).toJs();if(imp.some(i=>!['ai','json','re','math','random','lab'].includes(i)))post({st:imp.some(i=>BIG[i]&&!py.loadedPackages[BIG[i]])?'Downloading the libraries your code imports. The first time can take up to a minute.':'Loading the libraries your code imports'});
 await py.loadPackagesFromImports(src,{messageCallback(){},errorCallback(){}});post({st:''});
 const fake=async g=>{if(d.tests)await py.runPythonAsync(text+(d.fake||'def reply(p):\\n    return "ok"\\n')+FAKE+"import sys\\nsys.modules['ai'].ask=ask\\n",{globals:g});else{py.runPython("_m.ask=_real");g.set('ask',py.globals.get('_real'))}};
 let g;if(d.keep&&kept?.key===d.pre)g=kept.g;else{g=py.toPy({__name__:'__main__'});await fake(g);if(d.pre){post({st:d.say||''});quiet=2;inPre=true;try{await py.runPythonAsync(d.pre,{globals:g,filename:'before.py'})}finally{inPre=false}py.runPython('_figs()');post({st:''})}kept=d.keep?{key:d.pre,g}:null}
 if(d.keep)await fake(g);if(d.args!==undefined)await py.runPythonAsync(SEND+'ARGS=json.loads('+JSON.stringify(d.args)+')\\n',{globals:g});
 out=[];lines=0;quiet=d.keep?2:d.tests?1:0;await py.runPythonAsync(d.code,{globals:g,filename:'main.py'});
 for(const f of py.runPython('_figs')().toJs())if(!d.tests)post({img:f});
 if(d.tests){quiet=2;g.set('OUT',out.join(''));for(const[l,c]of d.tests){try{await py.runPythonAsync(c,{globals:g,filename:'check'});post({test:l,ok:true})}catch(e){const m=String(e.message).trim().split('\\n').pop();post({test:l,ok:false,why:m.replace(/^AssertionError:? ?/,'')})}}}}
const SEND='import json\\ndef send(r):\\n    _lp(json.dumps({"ret":r}))\\n'.replace('_lp','__import__("lab")._lab_post');
async function runSk(d){
 const strip=s=>s.replace(/\\basync def /g,'def ').replace(/\\bawait /g,'').replace(/\\beval\\(/g,'_ev(').replace(/^(\\s*)(from ai import .*|import ai\\b.*)$/gm,'$1pass');let cur='';
 const go=async c=>{cur='';sk.globals=G;await sk.misceval.asyncToPromise(()=>sk.importMainWithBody('main',false,strip(c),true))};
 const same=d.keep&&kept?.key===d.pre;const G=same?kept.g:{__name__:new sk.builtin.str('__main__')};if(!same)kept=null;
 sk.configure({output:s=>{cur+=s;const p=cur.split('\\n');cur=p.pop();p.forEach(x=>print(x+'\\n'))},__future__:sk.python3,execLimit:null,killableWhile:true,retainGlobals:true,read:f=>{if(!sk.builtinFiles?.files[f])throw Error("File not found: '"+f+"'");return sk.builtinFiles.files[f]}});
 sk.builtins.ask=new sk.builtin.func(p=>sk.misceval.promiseToSuspension(askJS(JSON.stringify(sk.ffi.remapToJs(p))).then(x=>new sk.builtin.str(x))));
 if(d.tests)await go(text+(d.fake||'def reply(p):\\n    return "ok"\\n')+FAKE);
 if(d.pre&&!same){post({st:d.say||''});quiet=2;inPre=true;try{await go(d.pre)}catch(e){throw Error(String(e).replace(/ on line \\d+$/,''))}finally{inPre=false}post({st:''});if(d.keep)kept={key:d.pre,g:G}}
 if(d.args!==undefined)await go('import json\\ndef send(r):\\n    _lab_post(json.dumps({"ret":r}))\\nARGS=json.loads('+JSON.stringify(d.args)+')\\n');
 out=[];lines=0;quiet=d.keep?2:d.tests?1:0;await go(d.code);if(cur)print(cur);if(d.keep)kept={key:d.pre,g:G};
 if(d.tests){await go('OUT='+JSON.stringify(out.join('')));quiet=2;for(const[l,c]of d.tests){try{await go(c);post({test:l,ok:true})}catch(e){post({test:l,ok:false,why:String(e).replace(/^AssertionError:? ?/,'').replace(/ on line \\d+$/,'')})}}}}
onmessage=async({data:d})=>{if(d.lab){LAB=d.lab;return}if(d.load){early=early.then(()=>getLibs(d.load)).catch(()=>{});return}if(d.re){const q=wait[d.re];delete wait[d.re];d.err?q[1](Error(d.err)):q[0](d.text);return}
 if(!up)post({st:'Loading Python. The first time takes a few seconds.'});await ready;up=true;if(fetching)post({st:'Downloading the libraries your code imports. The first time can take up to a minute.'});await early;out=[];lines=0;quiet=false;try{if(py)await runPy(d);else if(sk)await runSk(d);else throw Error('NOENGINE');post({end:1})}catch(e){let m=String(e.message||e);if(!py){m=String(e);const k=m.match(/on line (\\d+)/);}post({end:1,err:m})}};`;
let w,job,eng='';
const stop=why=>{if(!job&&!why)return;if(w){w.terminate();w=null}const j=job;job=null;j?.ac.abort();j?.end({err:why||'Stopped.'})};
const start=()=>{w=new Worker(URL.createObjectURL(new Blob([W],{type:'text/javascript'})));w.postMessage({lab:LABDATA});w.onerror=e=>{e.preventDefault();stop('NOENGINE')};w.onmessage=async({data:d})=>{if(d.eng){eng=d.eng;console.info('Python engine:',eng,d.why||'')}if(!job)return;const j=job;
 if(d.ask){if(++j.calls>12){w?.postMessage({re:d.ask,err:'This run already used 12 AI calls, which is the limit.'});return}try{if(!AI.ask)throw Error('No AI is connected. Use the box above the editor to connect one.');j.on({st:'Waiting for the AI'});const text=await AI.ask(JSON.parse(d.m),{signal:j.ac.signal});if(job===j){j.on({st:''});w.postMessage({re:d.ask,text})}}catch(e){if(job===j){j.on({st:''});w?.postMessage({re:d.ask,err:e.message})}}}
 else if(d.end){job=null;if(/I\/O error|Stopped after/.test(d.err||'')){w.terminate();w=null;d.err='Stopped after 2,000 lines of output.'}j.end(d)}else j.on(d)}};
return{run(d,on){if(job)stop();if(!w)start();return new Promise(end=>{job={on,end,calls:0,ac:new AbortController()};w.postMessage(d)})},stop,get engine(){return eng},warm(code){if(!w)start();if(code)w.postMessage({load:code})}}})();

/* Plain-language help for common errors */
const ERRS=[[/included in the Pyodide distribution|is not installed/,'The library did not finish downloading. Check your connection and run it again.'],[/NOENGINE/,'Python could not start in this view. Copy your code and run it in Google Colab, or use the copy of this site on your computer.'],[/IndentationError|TabError|bad indent/i,'Check the spaces at the start of the line. Lines inside a function, loop or if must line up, usually by 4 spaces.'],[/SyntaxError/,'Python cannot read this line. Look for a missing colon, bracket or quote, here or on the line above.'],[/NameError/,'Python does not know that name. Check the spelling, and that it is created before this line.'],[/No AI is connected|12 AI calls|allowed for this page|Too many calls/,''],[/ModuleNotFoundError|ImportError|No module named/,'That library is not available here. numpy, pandas, scikit-learn and matplotlib usually are.'],[/has no attribute/,'That value has no such command. Check the spelling. Online, numpy is a smaller version with the everyday commands.'],[/KeyError/,'The dictionary has no such key. Print the dictionary to see which keys it has.'],[/IndexError/,'You asked for a position past the end. A list of 3 items has positions 0, 1 and 2.'],[/ZeroDivisionError/,'Something was divided by zero. Is a list empty?'],[/JSONDecodeError/,'The text was not valid JSON. Print it to see what the AI really sent.'],[/TypeError/,'Two values of the wrong kind met, such as text and a number, or a function got the wrong number of inputs.'],[/RecursionError/,'A function kept calling itself and never stopped.']];
const errText=e=>{const L=[...e.matchAll(/File "main\.py", line (\d+)/g)].pop()||e.match(/on line (\d+)/),m=(/included in the Pyodide/.test(e)?e.match(/No module named '[^']+'/)?.[0]+' (it is not installed yet)':e.trim().split('\n').filter(x=>x.trim()).pop()||'').replace(/^(pyodide\.ffi\.JsException|Error): (Error: )?/,''),h=ERRS.find(x=>x[0].test(m));return{line:L?+L[1]:0,msg:/NOENGINE/.test(m)?'Python is not available':m.replace(/ on line \d+$/,''),help:h?h[1]:''}};

/* Editor: CodeMirror when it loads, a plain text box until then */
let cmP;const loadCM=()=>cmP||(cmP=new Promise((y,n)=>{const B='https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/',add=(u,f)=>{const s=document.createElement('script');s.src=B+u;s.onload=f;s.onerror=n;document.head.append(s)},l=document.createElement('link');l.rel='stylesheet';l.href=B+'codemirror.min.css';document.head.prepend(l);add('codemirror.min.js',()=>add('mode/python/python.min.js',()=>add('addon/edit/closebrackets.min.js',()=>add('addon/edit/matchbrackets.min.js',y))))}));
function editor(host,code,o={}){
 const ta=document.createElement('textarea');ta.value=code;ta.spellcheck=false;ta.className='raw';ta.setAttribute('aria-label',o.label||'Python code');ta.setAttribute('autocapitalize','off');ta.rows=Math.min(24,code.split('\n').length+1);host.append(ta);let cm;const ch=()=>o.change?.(api.value);ta.oninput=ch;
 ta.onkeydown=e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();o.run?.()}};
 /* Long lists of data start folded, so the line to change is in view */
 const fold=()=>{if(!o.fold)return;const L=cm.getValue().split('\n');L.forEach((t,i)=>{if(!/^\w+ = [[{]$/.test(t))return;const j=L.findIndex((x,k)=>k>i&&/^[\]}]$/.test(x));if(j-i<6||L.slice(i,j).some(x=>x.includes('#')))return;
  const b=document.createElement('button');b.type='button';b.className='foldb';b.textContent=`Show ${j-i-1} lines of data`;const m=cm.markText({line:i,ch:t.length},{line:j,ch:0},{replacedWith:b,clearOnEnter:true});b.onclick=()=>{m.clear();cm.focus()}})};
 const api={get value(){return cm?cm.getValue():ta.value},set value(v){if(cm){cm.setValue(v);fold()}else ta.value=v;ch()},mark(n){if(!cm)return;cm.eachLine(l=>{cm.removeLineClass(l,'background','bad')});if(n>0&&n<=cm.lineCount()){cm.addLineClass(n-1,'background','bad');cm.scrollIntoView({line:n-1,ch:0},60)}}};
 loadCM().then(()=>{if(!ta.isConnected)return;const run=()=>o.run?.();cm=CodeMirror.fromTextArea(ta,{mode:'python',lineNumbers:true,indentUnit:4,viewportMargin:Infinity,matchBrackets:true,autoCloseBrackets:true,lineWrapping:innerWidth<700,inputStyle:'contenteditable',extraKeys:{Tab:c=>c.somethingSelected()?c.indentSelection('add'):c.replaceSelection('    '),'Shift-Tab':'indentLess',Esc:c=>c.getInputField().blur(),'Cmd-Enter':run,'Ctrl-Enter':run}});cm.getInputField().setAttribute('aria-label',o.label||'Python code');cm.on('change',ch);fold()}).catch(()=>{});
 return api}

/* Charts and pictures drawn by the lab module */
const fmt=v=>Math.abs(v)>=100?Math.round(v).toLocaleString('en'):String(+v.toFixed(2));
const plotSVG=v=>{v=v.map(Number).filter(isFinite);const W=520,H=150,a=Math.min(...v),b=Math.max(...v),q=b-a||1,n=Math.max(1,v.length-1);return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart">${[.1,.5,.9].map(y=>`<path d="M0 ${H*y}H${W}" stroke="#2b2f36"/>`).join('')}<polyline points="${v.map((y,i)=>(4+i/n*(W-8)).toFixed(1)+','+(H*.9-(y-a)/q*H*.8).toFixed(1)).join(' ')}" fill="none" stroke="var(--a)" stroke-width="2.5" stroke-linejoin="round"/></svg>`};
const gridSVG=g=>{const R=g.length,C=g[0].length,f=g.flat(),a=Math.min(...f),b=Math.max(...f),q=b-a||1;return`<svg viewBox="0 0 ${C} ${R}" role="img" aria-label="Picture made of numbers" shape-rendering="crispEdges">${g.map((r,i)=>r.map((v,j)=>`<rect x="${j}" y="${i}" width="1.02" height="1.02" fill="#fff" opacity="${(.04+.96*(v-a)/q).toFixed(2)}"/>`).join('')).join('')}</svg>`};

/* Big libraries are slow the first time, so say so before the learner presses Run */
const HEAVY={sklearn:'scikit-learn',pandas:'pandas',matplotlib:'matplotlib'},GOT=new Set,heavy=c=>[...new Set([...c.matchAll(/^\s*(?:from|import)\s+(sklearn|pandas|matplotlib)\b/gm)].map(m=>m[1]))].filter(k=>!GOT.has(k));
/* Editor + buttons + output. o: {code, tests, fake, change, passed, tutor} */
function coder(host,o){
 host.innerHTML=`<div class="ed"></div><div class="row"><button type="button" class="go" data-k="run">Run</button>${o.tests?'<button type="button" data-k="check">Check my answer</button>':''}<button type="button" data-k="stop" hidden>Stop</button>${o.tutor?'<button type="button" data-k="tutor">Ask the AI for a hint</button>':''}<button type="button" data-k="reset">Reset code</button></div><p class="slow" hidden></p><p class="status" role="status"></p><div class="console2" role="log" aria-label="Output" hidden></div><div class="results" aria-live="polite"></div><div class="tutor say" hidden></div>`;
 const q=k=>$(`[data-k=${k}]`,host),log=$('.console2',host),st=$('.status',host),res=$('.results',host),tu=$('.tutor',host);let last='',tick;
 const slow=()=>{const n=$('.slow',host),k=PY.engine==='basic'?[]:heavy(ed.value);n.hidden=!k.length;n.textContent=k.length?`This code uses ${k.map(x=>HEAVY[x]).join(' and ')}. The first run downloads ${k.length>1?'them':'it'}, which can take up to a minute. After that it is much faster.`:''};
 const ed=editor($('.ed',host),o.code,{change:v=>{slow();o.change?.(v)},run:()=>go(),fold:o.fold});
 slow();
 const add=(t,c)=>{log.hidden=false;const s=document.createElement('span');if(c)s.className=c;s.textContent=t;log.append(s);log.scrollTop=log.scrollHeight};
 const draw=d=>{log.hidden=false;const f=document.createElement('figure');f.className=d.grid?'lg':'lp';f.innerHTML=d.grid?gridSVG(d.grid):plotSVG(d.plot);const c=document.createElement('figcaption');c.textContent=d.label+(d.plot?`: from ${fmt(d.plot[0])} to ${fmt(d.plot[d.plot.length-1])}`:'');f.append(c);const s=document.createElement('span');s.append(f);log.append(s)};
 const busy=b=>{['run','check','reset'].forEach(k=>q(k)&&(q(k).disabled=b));q('stop').hidden=!b;clearTimeout(tick);if(b)tick=setTimeout(()=>{if(!st.textContent)st.textContent='Still running. If this looks stuck, press Stop.'},8000);else st.textContent=''};
 const go=async tests=>{if(q('run').disabled)return;ed.mark(0);log.textContent='';log.hidden=true;res.innerHTML='';last='';busy(true);let all=0,ok=0;const sent=ed.value;
  const r=await PY.run({code:ed.value,tests,fake:o.fake,pre:o.pre?.(),say:o.pre?'Running your earlier steps':''},d=>{if(d.st!==undefined)st.textContent=d.st;if(d.out){last+=d.out;add(d.out)}if(d.plot||d.grid)draw(d);if(d.img){log.hidden=false;const i=new Image;i.src='data:image/png;base64,'+d.img;i.alt='Chart drawn by your code';log.append(i)}
   if(d.test){all++;ok+=d.ok;const p=document.createElement('p');p.className=d.ok?'y':'n';p.textContent=(d.ok?'✓ ':'✗ ')+d.test;if(!d.ok&&d.why){const s=document.createElement('small');s.textContent=d.why;p.append(s)}res.append(p)}});
  if(!r.err)heavy(sent).forEach(k=>GOT.add(k));if(!host.isConnected)return;busy(false);slow();
  if(r.err){const e=errText(r.err);last+=e.msg;if(/^Stopped/.test(e.msg))add(e.msg+'\n','dim');else{add((e.line?`Line ${e.line}: `:'')+e.msg+'\n','er');if(e.help)add(e.help+'\n','dim');ed.mark(e.line)}}
  else if(!tests&&!log.childNodes.length)add('Finished. Your code printed nothing. Use print() to see a value.\n','dim');
  if(tests&&!r.err){const p=document.createElement('p');p.className='say';p.innerHTML=ok===all?'<b>All checks passed.</b> '+(o.win||'Exercise complete.'):`<b>${ok} of ${all} checks passed.</b> Fix the first ✗ and check again.`;res.append(p);last=res.innerText;if(ok===all)o.passed?.(sent)}(tests&&!r.err?res:log).scrollIntoView({block:'nearest'})};
 q('run').onclick=()=>go();if(q('check'))q('check').onclick=()=>go(o.tests);q('stop').onclick=()=>PY.stop();q('reset').onclick=()=>{const old=ed.value;if(old===o.first)return;ed.value=o.first??o.code;st.innerHTML='Code reset. <button type="button">Undo</button>';$('button',st).onclick=()=>{ed.value=old;st.textContent=''}};
 if(q('tutor'))q('tutor').onclick=async()=>{tu.hidden=false;if(!AI.ask){tu.textContent=AI.kind==='local'?'Connect an AI first, using the box above the editor. The written hints work without one.':'Live AI is not available here. The written hints work without one.';return}tu.textContent='Thinking';q('tutor').disabled=true;try{await AI.ask(`You are a kind Python tutor. Give ONE short hint, under 70 words, in plain text with no markdown. Point to the next mistake or next step. Do not write the full solution.\n\nTask: ${o.tutor}\n\nStudent's code:\n${ed.value}\n\nLatest output or check results:\n${last.slice(-1500)||'(not run yet)'}`,{onText:({text})=>tu.textContent=text})}catch(e){tu.textContent=e.message}q('tutor').disabled=false};
 return{ed,run:go}}
