'use strict';
/* Runs Python in a worker: Pyodide (full Python) first, Skulpt (basic Python) if the page blocks it */
const PY=(()=>{
const W=`let py,sk,out,lines;const post=m=>postMessage(m),CDN='https://cdn.jsdelivr.net/pyodide/v0.28.3/full/';let n=0;const wait={};
const askJS=s=>new Promise((y,z)=>{const id=++n;wait[id]=[y,z];post({ask:id,m:s})});
const print=s=>{if(++lines>2000)throw Error('Stopped after 2,000 lines of output.');out.push(s);if(!quiet)post({out:s})};let quiet=false;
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
\`);post({eng:'full'})}
 catch(e){py=null;try{importScripts('https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js','https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js');sk=self.Sk;sk.configure({output(){},__future__:sk.python3});const F=sk.builtinFiles.files;delete F['src/lib/json.js'];F['src/lib/json.py']='JSONDecodeError=ValueError\\ndef loads(s):\\n    return _jl(s)\\ndef dumps(o,**k):\\n    return _jd(o)\\n';
 sk.builtins._jl=new sk.builtin.func(x=>{let v;try{v=JSON.parse(x.v)}catch{throw new sk.builtin.ValueError('not valid JSON')}return sk.ffi.remapToPy(v)});sk.builtins._jd=new sk.builtin.func(x=>new sk.builtin.str(JSON.stringify(sk.ffi.remapToJs(x))));
 sk.builtins._ev=new sk.builtin.func(x=>{const t=String(x.v);if(!/^[0-9+*/(). -]+$/.test(t))throw new sk.builtin.ValueError('only arithmetic works here');let v;try{v=Function('return ('+t+')')()}catch{throw new sk.builtin.ValueError('not valid arithmetic')}return sk.ffi.remapToPy(v)});
 await sk.misceval.asyncToPromise(()=>sk.importMainWithBody('t',false,'x=1',true));post({eng:'basic'})}catch(e2){sk=null;post({eng:'none',why:String(e2)})}}};
const ready=boot();
const FAKE='calls=[]\\nasync def ask(prompt):\\n    calls.append(prompt)\\n    return str(reply(prompt))\\n';
const text='def text_of(p):\\n    return p if isinstance(p,str) else " ".join(str(m["content"]) for m in p)\\n';
async function runPy(d){
 const all=d.code+(d.tests||[]).map(t=>t[1]).join('\\n');
 const imp=py.runPython('from pyodide.code import find_imports\\nfind_imports')(d.code).toJs();if(imp.some(i=>!['ai','json','re','math','random'].includes(i)))post({st:'Loading the libraries your code imports'});
 await py.loadPackagesFromImports(d.code,{messageCallback(){},errorCallback(){}});post({st:''});const g=py.toPy({__name__:'__main__'});
 if(d.tests)await py.runPythonAsync(text+(d.fake||'def reply(p):\\n    return "ok"\\n')+FAKE+"import sys\\nsys.modules['ai'].ask=ask\\n",{globals:g});else{py.runPython("_m.ask=_real");g.set('ask',py.globals.get('_real'))}
 quiet=!!d.tests;await py.runPythonAsync(d.code,{globals:g,filename:'main.py'});
 for(const f of py.runPython('_figs')().toJs())if(!d.tests)post({img:f});
 if(d.tests){g.set('OUT',out.join(''));for(const[l,c]of d.tests){try{await py.runPythonAsync(c,{globals:g,filename:'check'});post({test:l,ok:true})}catch(e){const m=String(e.message).trim().split('\\n').pop();post({test:l,ok:false,why:m.replace(/^AssertionError:? ?/,'')})}}}}
async function runSk(d){
 const strip=s=>s.replace(/\\basync def /g,'def ').replace(/\\bawait /g,'').replace(/\\beval\\(/g,'_ev(').replace(/^(\\s*)(from ai import .*|import ai\\b.*)$/gm,'$1pass');let cur='';
 const go=async c=>{cur='';await sk.misceval.asyncToPromise(()=>sk.importMainWithBody('main',false,c,true))};
 sk.configure({output:s=>{cur+=s;const p=cur.split('\\n');cur=p.pop();if(!mute)p.forEach(x=>print(x+'\\n'))},__future__:sk.python3,execLimit:null,killableWhile:true,read:f=>{if(!sk.builtinFiles?.files[f])throw Error("File not found: '"+f+"'");return sk.builtinFiles.files[f]}});let mute=false;
 sk.builtins.ask=new sk.builtin.func(p=>sk.misceval.promiseToSuspension(askJS(JSON.stringify(sk.ffi.remapToJs(p))).then(x=>new sk.builtin.str(x))));
 const code=strip(d.code);quiet=!!d.tests;
 if(!d.tests){await go(code);if(cur)print(cur);return}
 const pre=strip(text+(d.fake||'def reply(p):\\n    return "ok"\\n')+FAKE);await go(pre+code);const o=JSON.stringify(out.join(''));
 for(const[l,c]of d.tests){mute=true;try{await go(pre+code+'\\nOUT='+o+'\\n'+strip(c));post({test:l,ok:true})}catch(e){post({test:l,ok:false,why:String(e).replace(/^AssertionError:? ?/,'').replace(/ on line \\d+$/,'')})}}}
onmessage=async({data:d})=>{if(d.re){const q=wait[d.re];delete wait[d.re];d.err?q[1](Error(d.err)):q[0](d.text);return}
 await ready;out=[];lines=0;quiet=false;try{if(py)await runPy(d);else if(sk)await runSk(d);else throw Error('NOENGINE');post({end:1})}catch(e){let m=String(e.message||e);if(!py){m=String(e);const k=m.match(/on line (\\d+)/);if(k&&d.tests){m=m.replace(/on line \\d+/,'')}}post({end:1,err:m})}};`;
let w,job,eng='';
const stop=why=>{if(w){w.terminate();w=null}const j=job;job=null;j?.ac.abort();j?.end({err:why||'Stopped.'})};
const start=()=>{w=new Worker(URL.createObjectURL(new Blob([W],{type:'text/javascript'})));w.onerror=e=>{e.preventDefault();stop('NOENGINE')};w.onmessage=async({data:d})=>{if(d.eng){eng=d.eng;console.info('Python engine:',eng,d.why||'')}if(!job)return;const j=job;
 if(d.ask){if(++j.calls>12){w?.postMessage({re:d.ask,err:'This run already used 12 AI calls, which is the limit.'});return}try{if(!AI.ask)throw Error('No AI is connected. Use the box above the editor to connect one.');j.on({st:'Waiting for the AI'});const text=await AI.ask(JSON.parse(d.m),{signal:j.ac.signal});if(job===j){j.on({st:''});w.postMessage({re:d.ask,text})}}catch(e){if(job===j){j.on({st:''});w?.postMessage({re:d.ask,err:e.message})}}}
 else if(d.end){job=null;if(/I\/O error|Stopped after/.test(d.err||'')){w.terminate();w=null;d.err='Stopped after 2,000 lines of output.'}j.end(d)}else j.on(d)}};
return{run(d,on){if(job)stop();if(!w)start();return new Promise(end=>{job={on,end,calls:0,ac:new AbortController()};w.postMessage(d)})},stop,get engine(){return eng},warm(){if(!w)start()}}})();

/* Plain-language help for common errors */
const ERRS=[[/NOENGINE/,'Python could not start in this view. Copy your code and run it in Google Colab, or use the copy of this site on your computer.'],[/IndentationError|TabError|bad indent/i,'Check the spaces at the start of the line. Lines inside a function, loop or if must line up, usually by 4 spaces.'],[/SyntaxError/,'Python cannot read this line. Look for a missing colon, bracket or quote, here or on the line above.'],[/NameError/,'Python does not know that name. Check the spelling, and that it is created before this line.'],[/No AI is connected|12 AI calls|allowed for this page|Too many calls/,''],[/ModuleNotFoundError|ImportError|No module named/,'That library is not available here. numpy, pandas, scikit-learn and matplotlib usually are.'],[/KeyError/,'The dictionary has no such key. Print the dictionary to see which keys it has.'],[/IndexError/,'You asked for a position past the end. A list of 3 items has positions 0, 1 and 2.'],[/ZeroDivisionError/,'Something was divided by zero. Is a list empty?'],[/JSONDecodeError/,'The text was not valid JSON. Print it to see what the AI really sent.'],[/TypeError/,'Two values of the wrong kind met, such as text and a number, or a function got the wrong number of inputs.'],[/RecursionError/,'A function kept calling itself and never stopped.']];
const errText=e=>{const L=[...e.matchAll(/File "main\.py", line (\d+)/g)].pop()||e.match(/on line (\d+)/),m=e.trim().split('\n').filter(x=>x.trim()).pop()||'',h=ERRS.find(x=>x[0].test(m));return{line:L?+L[1]:0,msg:/NOENGINE/.test(m)?'Python is not available':m.replace(/ on line \d+$/,''),help:h?h[1]:''}};

/* Editor: CodeMirror when it loads, a plain text box until then */
let cmP;const loadCM=()=>cmP||(cmP=new Promise((y,n)=>{const B='https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/',add=(u,f)=>{const s=document.createElement('script');s.src=B+u;s.onload=f;s.onerror=n;document.head.append(s)},l=document.createElement('link');l.rel='stylesheet';l.href=B+'codemirror.min.css';document.head.prepend(l);add('codemirror.min.js',()=>add('mode/python/python.min.js',()=>add('addon/edit/closebrackets.min.js',()=>add('addon/edit/matchbrackets.min.js',y))))}));
function editor(host,code,o={}){
 const ta=document.createElement('textarea');ta.value=code;ta.spellcheck=false;ta.className='raw';ta.setAttribute('aria-label',o.label||'Python code');ta.setAttribute('autocapitalize','off');ta.rows=Math.min(24,code.split('\n').length+1);host.append(ta);let cm;const ch=()=>o.change?.(api.value);ta.oninput=ch;
 ta.onkeydown=e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();o.run?.()}};
 const api={get value(){return cm?cm.getValue():ta.value},set value(v){cm?cm.setValue(v):ta.value=v;ch()},mark(n){if(!cm)return;cm.eachLine(l=>{cm.removeLineClass(l,'background','bad')});if(n>0&&n<=cm.lineCount()){cm.addLineClass(n-1,'background','bad');cm.scrollIntoView({line:n-1,ch:0},60)}}};
 loadCM().then(()=>{if(!ta.isConnected)return;const run=()=>o.run?.();cm=CodeMirror.fromTextArea(ta,{mode:'python',lineNumbers:true,indentUnit:4,viewportMargin:Infinity,matchBrackets:true,autoCloseBrackets:true,lineWrapping:innerWidth<700,inputStyle:'contenteditable',extraKeys:{Tab:c=>c.somethingSelected()?c.indentSelection('add'):c.replaceSelection('    '),'Shift-Tab':'indentLess',Esc:c=>c.getInputField().blur(),'Cmd-Enter':run,'Ctrl-Enter':run}});cm.getInputField().setAttribute('aria-label',o.label||'Python code');cm.on('change',ch)}).catch(()=>{});
 return api}

/* Editor + buttons + output. o: {code, tests, fake, change, passed, tutor} */
function coder(host,o){
 host.innerHTML=`<div class="ed"></div><div class="row"><button type="button" class="go" data-k="run">Run</button>${o.tests?'<button type="button" data-k="check">Check my answer</button>':''}<button type="button" data-k="stop" hidden>Stop</button>${o.tutor?'<button type="button" data-k="tutor">Ask the AI for a hint</button>':''}<button type="button" data-k="reset">Reset code</button></div><p class="status" role="status"></p><div class="console2" role="log" aria-label="Output" hidden></div><div class="results" aria-live="polite"></div><div class="tutor say" hidden></div>`;
 const q=k=>$(`[data-k=${k}]`,host),log=$('.console2',host),st=$('.status',host),res=$('.results',host),tu=$('.tutor',host);let last='',tick;
 const ed=editor($('.ed',host),o.code,{change:o.change,run:()=>go()});
 const add=(t,c)=>{log.hidden=false;const s=document.createElement('span');if(c)s.className=c;s.textContent=t;log.append(s);log.scrollTop=log.scrollHeight};
 const busy=b=>{['run','check','reset'].forEach(k=>q(k)&&(q(k).disabled=b));q('stop').hidden=!b;clearTimeout(tick);if(b)tick=setTimeout(()=>{if(!st.textContent)st.textContent='Still running. If this looks stuck, press Stop.'},8000);else st.textContent=''};
 const go=async tests=>{if(q('run').disabled)return;ed.mark(0);log.textContent='';log.hidden=true;res.innerHTML='';last='';busy(true);let all=0,ok=0;
  const r=await PY.run({code:ed.value,tests,fake:o.fake},d=>{if(d.st!==undefined)st.textContent=d.st;if(d.out){last+=d.out;add(d.out)}if(d.img){log.hidden=false;const i=new Image;i.src='data:image/png;base64,'+d.img;i.alt='Chart drawn by your code';log.append(i)}
   if(d.test){all++;ok+=d.ok;const p=document.createElement('p');p.className=d.ok?'y':'n';p.textContent=(d.ok?'✓ ':'✗ ')+d.test;if(!d.ok&&d.why){const s=document.createElement('small');s.textContent=d.why;p.append(s)}res.append(p)}});
  if(!host.isConnected)return;busy(false);
  if(r.err){const e=errText(r.err);last+=e.msg;if(/^Stopped/.test(e.msg))add(e.msg+'\n','dim');else{add((e.line?`Line ${e.line}: `:'')+e.msg+'\n','er');if(e.help)add(e.help+'\n','dim');ed.mark(e.line)}}
  else if(!tests&&!log.childNodes.length)add('Finished. Your code printed nothing. Use print() to see a value.\n','dim');
  if(tests&&!r.err){const p=document.createElement('p');p.className='say';p.innerHTML=ok===all?'<b>All checks passed.</b> Challenge complete.':`<b>${ok} of ${all} checks passed.</b> Fix the first ✗ and check again.`;res.append(p);last=res.innerText;if(ok===all)o.passed?.()}(tests&&!r.err?res:log).scrollIntoView({block:'nearest'})};
 q('run').onclick=()=>go();if(q('check'))q('check').onclick=()=>go(o.tests);q('stop').onclick=()=>PY.stop();q('reset').onclick=()=>{const old=ed.value;if(old===o.first)return;ed.value=o.first??o.code;st.innerHTML='Code reset. <button type="button">Undo</button>';$('button',st).onclick=()=>{ed.value=old;st.textContent=''}};
 if(q('tutor'))q('tutor').onclick=async()=>{tu.hidden=false;if(!AI.ask){tu.textContent=AI.kind==='local'?'Connect an AI first, using the box above the editor. The written hints work without one.':'Live AI is not available here. The written hints work without one.';return}tu.textContent='Thinking';q('tutor').disabled=true;try{await AI.ask(`You are a kind Python tutor. Give ONE short hint, under 70 words, in plain text with no markdown. Point to the next mistake or next step. Do not write the full solution.\n\nTask: ${o.tutor}\n\nStudent's code:\n${ed.value}\n\nLatest output or check results:\n${last.slice(-1500)||'(not run yet)'}`,{onText:({text})=>tu.textContent=text})}catch(e){tu.textContent=e.message}q('tutor').disabled=false};
 return{ed,run:go}}
