'use strict';
/* A small numpy for the backup Python engine (Skulpt), used only when the page cannot download the real one.
   NPJS runs inside the worker. NPPY is the Python side. LABPY is the "lab" helper module, shared by both engines. */
const NPJS=function(sk){
const B=sk.builtin,prod=s=>s.reduce((a,b)=>a*b,1),bad=m=>{throw new B.ValueError(m)},sh=s=>'('+s.join(',')+(s.length===1?',)':')');
const mk=(s,d,t)=>({s,d,t:t||'f'}),js=x=>sk.ffi.remapToJs(x);let cls;
const A=x=>{if(x.$a)return x.$a;if(x instanceof B.bool)return mk([],[x.v?1:0],'b');if(x instanceof B.int_)return mk([],[Number(x.v)],'i');if(x instanceof B.float_)return mk([],[x.v]);
 if(x instanceof B.list||x instanceof B.tuple){const L=(x.v||js(x)).map(A);if(!L.length)return mk([0],new Float64Array(0));const s=L[0].s,n=prod(s),d=new Float64Array(n*L.length);L.forEach((a,i)=>{if(a.s.join()!==s.join())bad('every row needs the same length');d.set(a.d,i*n)});return mk([L.length,...s],d,L.some(a=>a.t==='f')?'f':L.every(a=>a.t==='b')?'b':'i')}
 const it=x.tp$iter&&!(x instanceof B.str);if(it)return A(new B.list(sk.misceval.arrayFromIterable(x)));throw new B.TypeError('numpy needs numbers, or lists of numbers')};
const num=(v,t)=>t==='b'?(v?B.bool.true$:B.bool.false$):t==='i'?new B.int_(v):new B.float_(v);
const P=a=>{if(!a.s.length)return num(a.d[0],a.t);const o=sk.misceval.callsimArray(cls,[]);o.$a=a;return o};
const bc=(a,b)=>{const n=Math.max(a.length,b.length),r=[];for(let i=0;i<n;i++){const x=a[a.length-n+i]??1,y=b[b.length-n+i]??1;if(x!==y&&x!==1&&y!==1)bad('operands could not be broadcast together with shapes '+sh(a)+' '+sh(b));r.push(x===1?y:x)}return r};
const map=(s,o)=>{const n=prod(o),r=new Int32Array(n),k=o.length,st=Array(k).fill(0);let m=1;for(let i=s.length-1;i>=0;i--){if(s[i]!==1)st[k-s.length+i]=m;m*=s[i]}const c=Array(k).fill(0);let p=0;for(let i=0;i<n;i++){r[i]=p;for(let j=k-1;j>=0;j--){c[j]++;p+=st[j];if(c[j]<o[j])break;p-=st[j]*c[j];c[j]=0}}return r};
const grow=(a,s)=>{if(a.s.join()===s.join())return a;if(bc(a.s,s).join()!==s.join())bad('could not broadcast shape '+sh(a.s)+' into shape '+sh(s));const m=map(a.s,s),d=new Float64Array(m.length);for(let i=0;i<d.length;i++)d[i]=a.d[m[i]];return mk(s,d,a.t)};
const mod=(x,y)=>((x%y)+y)%y;
const F={'+':(x,y)=>x+y,'-':(x,y)=>x-y,'*':(x,y)=>x*y,'/':(x,y)=>x/y,'**':(x,y)=>x**y,'//':(x,y)=>Math.floor(x/y),'%':mod,'<':(x,y)=>x<y?1:0,'>':(x,y)=>x>y?1:0,'<=':(x,y)=>x<=y?1:0,'>=':(x,y)=>x>=y?1:0,'==':(x,y)=>x===y?1:0,'!=':(x,y)=>x!==y?1:0,'&':(x,y)=>x&y,'|':(x,y)=>x|y,max:Math.max,min:Math.min};
const bin=(o,a,b)=>{const f=F[o],t='< > <= >= == !='.split(' ').includes(o)?'b':o==='/'||a.t==='f'||b.t==='f'?'f':(o==='&'||o==='|')&&a.t==='b'?'b':'i',x=a.d,y=b.d;let s,d;
 if(a.s.join()===b.s.join()){s=a.s;d=new Float64Array(x.length);for(let i=0;i<d.length;i++)d[i]=f(x[i],y[i])}else if(y.length===1&&b.s.length<=a.s.length){s=a.s;d=new Float64Array(x.length);const q=y[0];for(let i=0;i<d.length;i++)d[i]=f(x[i],q)}else{s=bc(a.s,b.s);const m=map(a.s,s),n=map(b.s,s);d=new Float64Array(m.length);for(let i=0;i<d.length;i++)d[i]=f(x[m[i]],y[n[i]])}return mk(s,d,t)};
const U={exp:Math.exp,log:Math.log,tanh:Math.tanh,sqrt:Math.sqrt,abs:Math.abs,sin:Math.sin,cos:Math.cos,sign:Math.sign,floor:Math.floor,neg:x=>-x,not:x=>x?0:1};
const matmul=(a,b)=>{if(!a.s.length||!b.s.length)bad('matmul needs arrays, not single numbers');const a1=a.s.length===1,b1=b.s.length===1,x=a1?[1,...a.s]:a.s,y=b1?[...b.s,1]:b.s,n=x[x.length-2],k=x[x.length-1],m=y[y.length-1];if(k!==y[y.length-2])bad('matmul: shapes '+sh(a.s)+' and '+sh(b.s)+' do not fit. The inner sizes, '+k+' and '+y[y.length-2]+', must match');
 const S=bc(x.slice(0,-2),y.slice(0,-2)),ia=map(x.slice(0,-2),S),ib=map(y.slice(0,-2),S),d=new Float64Array(ia.length*n*m);
 for(let q=0;q<ia.length;q++){const oa=ia[q]*n*k,ob=ib[q]*k*m,o=q*n*m;for(let i=0;i<n;i++)for(let l=0;l<k;l++){const v=a.d[oa+i*k+l];if(v)for(let j=0;j<m;j++)d[o+i*m+j]+=v*b.d[ob+l*m+j]}}
 const s=[...S];if(!a1)s.push(n);if(!b1)s.push(m);return mk(s,d,a.t==='f'||b.t==='f'?'f':'i')};
const red=(o,a,ax,keep)=>{let axes=ax===null?a.s.map((_,i)=>i):[].concat(ax).map(i=>i<0?i+a.s.length:i);axes.forEach(i=>{if(i<0||i>=a.s.length)bad('axis is out of bounds for an array with shape '+sh(a.s))});const ks=a.s.map((n,i)=>axes.includes(i)?1:n),n=prod(ks),m=map(ks,a.s),c=a.d.length/Math.max(1,n),d=new Float64Array(n).fill(o==='max'||o==='argmax'?-Infinity:o==='min'||o==='argmin'?Infinity:0),s=keep?ks:a.s.filter((_,i)=>!axes.includes(i));
 if(o==='argmax'||o==='argmin'){const r=new Float64Array(n),k=new Int32Array(n);for(let i=0;i<m.length;i++){const p=m[i],v=a.d[i];if(o==='argmax'?v>d[p]:v<d[p]){d[p]=v;r[p]=k[p]}k[p]++}return mk(s,r,'i')}
 for(let i=0;i<m.length;i++){const p=m[i],v=a.d[i];if(o==='max'){if(v>d[p])d[p]=v}else if(o==='min'){if(v<d[p])d[p]=v}else d[p]+=v}
 if(o==='mean'||o==='var'||o==='std')for(let i=0;i<n;i++)d[i]/=c;
 if(o==='var'||o==='std'){const r=new Float64Array(n);for(let i=0;i<m.length;i++)r[m[i]]+=(a.d[i]-d[m[i]])**2/c;if(o==='std')for(let i=0;i<n;i++)r[i]=Math.sqrt(r[i]);return mk(s,r)}
 return mk(s,d,o==='mean'?'f':a.t==='b'?'i':a.t)};
const none=x=>x===B.none.none$||x===undefined;
const sel=(a,ix)=>{let L=ix instanceof B.tuple?[...ix.v]:[ix],C=[],k=0;for(const x of L){if(none(x)){C.push({n:1});continue}if(x instanceof B.slice){const g=v=>none(v)?null:Number(js(v));C.push({sl:[g(x.start),g(x.stop),g(x.step)],ax:k++});continue}
  const v=A(x);if(v.t==='b'&&v.s.length){const n=v.s.length,hit=[];if(v.s.join()!==a.s.slice(k,k+n).join())bad('the mask has shape '+sh(v.s)+' but the array has shape '+sh(a.s));for(let i=0;i<v.d.length;i++)if(v.d[i])hit.push(i);let m=1;const cols=[];for(let j=n-1;j>=0;j--){const w=m,q=v.s[j];cols.unshift(mk([hit.length],Float64Array.from(hit,h=>Math.floor(h/w)%q),'i'));m*=q}cols.forEach(c=>C.push({ad:c,ax:k++}))}
  else{if(v.t==='f'&&v.d.length)throw new B.IndexError('positions must be whole numbers');C.push({ad:v,ax:k++})}}
 if(k>a.s.length)throw new B.IndexError('too many indices: the array has '+a.s.length+' dimensions, but '+k+' were given');while(k<a.s.length)C.push({sl:[null,null,null],ax:k++});
 const st=[];let m=1;for(let i=a.s.length-1;i>=0;i--){st[i]=m;m*=a.s[i]}const ad=C.filter(c=>c.ad);let S=[],off,G=[],first=true;
 if(ad.length){ad.forEach(c=>S=bc(S,c.ad.s));off=new Array(prod(S)).fill(0);ad.forEach(c=>{const e=grow(c.ad,S).d,n=a.s[c.ax];for(let i=0;i<off.length;i++){let v=e[i];if(v<-n||v>=n)throw new B.IndexError('index '+v+' is out of bounds for axis '+c.ax+' with size '+n);off[i]+=(v<0?v+n:v)*st[c.ax]}})}
 const pos=C.map((c,i)=>c.ad?i:-1).filter(i=>i>=0),split=pos.length&&pos[pos.length-1]-pos[0]!==pos.length-1&&S.length;if(split)G.push([S,off]);
 for(const c of C){if(c.n)G.push([[1],[0]]);else if(c.ad){if(first&&!split)G.push([S,off]);first=false}else{const n=a.s[c.ax],z=c.sl[2]??1,cl=(v,d,lo,hi)=>v===null?d:Math.min(hi,Math.max(lo,v<0?v+n:v)),o=[];if(z>0)for(let i=cl(c.sl[0],0,0,n),e=cl(c.sl[1],n,0,n);i<e;i+=z)o.push(i*st[c.ax]);else for(let i=cl(c.sl[0],n-1,-1,n-1),e=cl(c.sl[1],-1,-1,n-1);i>e;i+=z)o.push(i*st[c.ax]);G.push([[o.length],o])}}
 let f=[0];for(const[,o]of G){const r=new Array(f.length*o.length);let p=0;for(const x of f)for(const y of o)r[p++]=x+y;f=r}return{f,s:G.flatMap(g=>g[0])}};
let seed=1;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},gauss=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(6.283185307179586*rnd());
const shp=x=>none(x)?[]:[].concat(js(x)).map(Number),fill=(s,f,t)=>{const d=new Float64Array(prod(s));for(let i=0;i<d.length;i++)d[i]=f(i);return mk(s,d,t)};
const txt=a=>{const one=a.t==='b'?v=>v?'True':'False':a.t==='i'?String:v=>{const r=Math.abs(v)>=1e6||(v&&Math.abs(v)<1e-4)?v.toExponential(3):String(+v.toFixed(8));return Number.isInteger(v)&&Math.abs(v)<1e6?v+'.':r};const go=(s,o)=>{if(!s.length)return one(a.d[o]);const w=prod(s.slice(1)),n=s[0],I=n>12?[0,1,2,-1,n-3,n-2,n-1]:[...Array(n).keys()];return'['+I.map(i=>i<0?'...':go(s.slice(1),o+i*w)).join(s.length>1?'\n ':' ')+']'};return go(a.s,0)};
const OPS={cls(c){cls=c;return B.none.none$},arr:x=>{const a=A(x);return P(mk(a.s,Float64Array.from(a.d),a.t))},raw:x=>P(A(x)),bin:(o,a,b)=>P(bin(o.v,A(a),A(b))),
 ibin:(o,a,b)=>{const x=a.$a,r=bin(o.v,x,A(b));if(r.s.join()!==x.s.join())bad('the result has shape '+sh(r.s)+' but it is stored in shape '+sh(x.s));x.d.set(r.d);return a},
 un:(o,a)=>{const x=A(a),f=U[o.v];return P(mk(x.s,Float64Array.from(x.d,v=>f(v)),o.v==='not'?'b':o.v==='neg'||o.v==='abs'?x.t:'f'))},mat:(a,b)=>P(matmul(A(a),A(b))),red:(o,a,x,k)=>P(red(o.v,A(a),none(x)?null:js(x),!!js(k))),
 get:(a,i)=>{const r=sel(a.$a,i),d=new Float64Array(r.f.length);for(let j=0;j<d.length;j++)d[j]=a.$a.d[r.f[j]];return P(mk(r.s,d,a.$a.t))},
 set:(a,i,v,q)=>{const add=!!js(q),r=sel(a.$a,i),x=grow(A(v),r.s).d,d=a.$a.d;for(let j=0;j<r.f.length;j++)add?d[r.f[j]]+=x[j]:d[r.f[j]]=x[j];return B.none.none$},
 shape:a=>new B.tuple(A(a).s.map(n=>new B.int_(n))),perm:(a,p)=>{const x=A(a),n=x.s.length,o=none(p)?[...Array(n).keys()].reverse():js(p).map(i=>i<0?i+n:i),st=[];let m=1;for(let i=n-1;i>=0;i--){st[i]=m;m*=x.s[i]}const s=o.map(i=>x.s[i]),d=new Float64Array(x.d.length),c=Array(n).fill(0);let q=0;for(let i=0;i<d.length;i++){d[i]=x.d[q];for(let j=n-1;j>=0;j--){c[j]++;q+=st[o[j]];if(c[j]<s[j])break;q-=st[o[j]]*c[j];c[j]=0}}return P(mk(s,d,x.t))},
 resh:(a,s)=>{const x=A(a);let z=shp(s);const k=z.indexOf(-1);if(k>=0)z[k]=x.d.length/-prod(z);if(prod(z)!==x.d.length)bad('cannot reshape '+x.d.length+' numbers into shape '+sh(shp(s)));return P(mk(z,Float64Array.from(x.d),x.t))},
 type:(a,t)=>{const x=A(a),k=t.v;return P(mk(x.s,Float64Array.from(x.d,v=>k==='i'?Math.trunc(v):k==='b'?+!!v:v),k))},full:(s,v)=>{const a=A(v);return P(fill(shp(s),()=>a.d[0],a.t))},
 arange:(a,b,c)=>{const x=A(a),y=A(b),z=A(c),n=Math.max(0,Math.ceil((y.d[0]-x.d[0])/z.d[0]));return P(fill([n],i=>x.d[0]+i*z.d[0],[x,y,z].some(q=>q.t==='f')?'f':'i'))},tri:(a,k,u)=>{const x=A(a),m=x.s[x.s.length-1],n=x.s[x.s.length-2],q=js(k);return P(mk(x.s,Float64Array.from(x.d,(v,i)=>{const c=i%m,r=Math.floor(i/m)%n;return(js(u)?c>=r+q:c<=r+q)?v:0}),x.t))},
 where:(c,a,b)=>{const x=A(c),y=A(a),z=A(b),s=bc(bc(x.s,y.s),z.s),X=grow(x,s),Y=grow(y,s),Z=grow(z,s);return P(mk(s,X.d.map((v,i)=>v?Y.d[i]:Z.d[i]),y.t==='f'||z.t==='f'?'f':y.t))},
 cat:(l,x)=>{const L=l.v.map(A),n=L[0].s.length;let k=js(x);if(k<0)k+=n;const s=[...L[0].s];s[k]=L.reduce((a,b)=>a+b.s[k],0);const w=prod(s.slice(k+1)),o=prod(s.slice(0,k)),d=new Float64Array(prod(s));let p=0;for(let i=0;i<o;i++)for(const a of L){const c=a.s[k]*w;d.set(a.d.slice(i*c,i*c+c),p);p+=c}return P(mk(s,d,L.some(a=>a.t==='f')?'f':L[0].t))},
 round:(a,k)=>{const x=A(a),m=10**js(k);return P(mk(x.s,Float64Array.from(x.d,v=>Math.round(v*m)/m),x.t))},sort:(a,g)=>{const x=A(a),I=Array.from(x.d,(_,i)=>i).sort((p,q)=>x.d[p]-x.d[q]);return P(mk(x.s,Float64Array.from(I,i=>js(g)?i:x.d[i]),js(g)?'i':x.t))},
 list:a=>{const x=A(a);let p=0;const go=s=>s.length?new B.list(Array.from({length:s[0]},()=>go(s.slice(1)))):num(x.d[p++],x.t);return go(x.s)},str:a=>new B.str(txt(A(a))),
 seed:s=>{seed=(js(s)*7919+13)|0;return B.none.none$},rand:(k,s)=>P(fill(shp(s),k.v==='n'?gauss:rnd)),ints:(a,b,s)=>{const x=js(a),n=js(b)-x;return P(fill(shp(s),()=>x+Math.floor(rnd()*n),'i'))},
 shuf:n=>{const d=Float64Array.from({length:js(n)},(_,i)=>i);for(let i=d.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return P(mk([d.length],d,'i'))},
 pick:(n,p,s)=>{const m=js(n),w=none(p)?null:A(p).d;if(w){const t=w.reduce((a,b)=>a+b,0);if(Math.abs(t-1)>1e-6)bad('probabilities do not sum to 1')}return P(fill(shp(s),()=>{let r=rnd();if(!w)return Math.floor(r*m);for(let i=0;i<m;i++){r-=w[i];if(r<0)return i}return m-1},'i'))}};
/* Skulpt turns every comparison into True or False. Let arrays compare item by item instead. */
const rc=sk.misceval.richCompareBool,OP={Eq:'==',NotEq:'!=',Gt:'>',GtE:'>=',Lt:'<',LtE:'<='};sk.misceval.richCompareBool=(a,b,o,s)=>OP[o]&&(a.$a||b.$a)&&!none(a)&&!none(b)?flag(P(bin(OP[o],A(a),A(b)))):rc(a,b,o,s);const flag=x=>{if(x.$a)x.$c=1;return x},tr=sk.misceval.isTrue;sk.misceval.isTrue=x=>x&&x.$c?(x.$c=0,true):tr(x); /* the compiler tests each comparison once itself */
sk.$cmp=x=>x&&x.$a?x:B.bool(x);
const comp=sk.compile;sk.compile=(...a)=>{const fix=r=>{if(r&&r.code&&!/^main/.test(a[1]||''))r.code=r.code.split('if (Sk.retainGlobals) {').join('if (false) {');if(r&&r.code)r.code=r.code.split('Sk.builtin.bool(Sk.misceval.richCompareBool(').join('Sk.$cmp(Sk.misceval.richCompareBool(');return r},r=comp(...a);return r&&r.then?r.then(fix):fix(r)};
sk.builtins._nd=new B.func((o,...a)=>OPS[o.v](...a))};
const NPPY=String.raw`
class ndarray:
    def __add__(s,o): return _nd('bin','+',s,o)
    def __radd__(s,o): return _nd('bin','+',o,s)
    def __sub__(s,o): return _nd('bin','-',s,o)
    def __rsub__(s,o): return _nd('bin','-',o,s)
    def __mul__(s,o): return _nd('bin','*',s,o)
    def __rmul__(s,o): return _nd('bin','*',o,s)
    def __truediv__(s,o): return _nd('bin','/',s,o)
    def __rtruediv__(s,o): return _nd('bin','/',o,s)
    def __floordiv__(s,o): return _nd('bin','//',s,o)
    def __mod__(s,o): return _nd('bin','%',s,o)
    def __pow__(s,o): return _nd('bin','**',s,o)
    def __rpow__(s,o): return _nd('bin','**',o,s)
    def __iadd__(s,o): return _nd('ibin','+',s,o)
    def __isub__(s,o): return _nd('ibin','-',s,o)
    def __imul__(s,o): return _nd('ibin','*',s,o)
    def __itruediv__(s,o): return _nd('ibin','/',s,o)
    def __lt__(s,o): return _nd('bin','<',s,o)
    def __gt__(s,o): return _nd('bin','>',s,o)
    def __le__(s,o): return _nd('bin','<=',s,o)
    def __ge__(s,o): return _nd('bin','>=',s,o)
    def __eq__(s,o): return _nd('bin','==',s,o)
    def __ne__(s,o): return _nd('bin','!=',s,o)
    def __and__(s,o): return _nd('bin','&',s,o)
    def __or__(s,o): return _nd('bin','|',s,o)
    def __invert__(s): return _nd('un','not',s)
    def __neg__(s): return _nd('un','neg',s)
    def __abs__(s): return _nd('un','abs',s)
    def __matmul__(s,o): return _nd('mat',s,o)
    def __rmatmul__(s,o): return _nd('mat',o,s)
    def __getitem__(s,i): return _nd('get',s,i)
    def __setitem__(s,i,v): _nd('set',s,i,v,False)
    def __len__(s): return s.shape[0]
    def __iter__(s): return iter([s[i] for i in range(s.shape[0])])
    def __repr__(s): return 'array('+_nd('str',s)+')'
    def __str__(s): return _nd('str',s)
    def __bool__(s):
        if s.size==1: return bool(s.item())
        raise ValueError('The truth value of an array with more than one element is ambiguous. Use .any() or .all()')
    @property
    def shape(s): return _nd('shape',s)
    @property
    def ndim(s): return len(s.shape)
    @property
    def size(s):
        n=1
        for k in s.shape: n*=k
        return n
    @property
    def T(s): return _nd('perm',s,None)
    def transpose(s,*a): return _nd('perm',s,(a[0] if len(a)==1 and isinstance(a[0],(tuple,list)) else a) if a else None)
    def swapaxes(s,a,b):
        p=list(range(len(s.shape)))
        p[a],p[b]=p[b],p[a]
        return _nd('perm',s,p)
    def reshape(s,*a): return _nd('resh',s,a[0] if len(a)==1 and isinstance(a[0],(tuple,list)) else a)
    def flatten(s): return _nd('resh',s,(-1,))
    def ravel(s): return _nd('resh',s,(-1,))
    def copy(s): return _nd('arr',s)
    def astype(s,t): return _nd('type',s,'i' if t is int or t=='int' else 'b' if t is bool else 'f')
    def tolist(s): return _nd('list',s)
    def item(s): return _nd('list',s.flatten())[0]
    def dot(s,o): return _nd('mat',s,o)
    def round(s,k=0): return _nd('round',s,k)
    def sum(s,axis=None,keepdims=False): return _nd('red','sum',s,axis,keepdims)
    def mean(s,axis=None,keepdims=False): return _nd('red','mean',s,axis,keepdims)
    def std(s,axis=None,keepdims=False): return _nd('red','std',s,axis,keepdims)
    def var(s,axis=None,keepdims=False): return _nd('red','var',s,axis,keepdims)
    def max(s,axis=None,keepdims=False): return _nd('red','max',s,axis,keepdims)
    def min(s,axis=None,keepdims=False): return _nd('red','min',s,axis,keepdims)
    def argmax(s,axis=None): return _nd('red','argmax',s,axis,False)
    def argmin(s,axis=None): return _nd('red','argmin',s,axis,False)
    def argsort(s): return _nd('sort',s,True)
    def all(s): return bool(_nd('red','min',s.astype(bool),None,False))
    def any(s): return bool(_nd('red','max',s.astype(bool),None,False))
_nd('cls',ndarray)
pi=3.141592653589793
e=2.718281828459045
inf=float('inf')
newaxis=None
def array(x,dtype=None):
    a=_nd('arr',x)
    return a if dtype is None else a.astype(dtype)
def asarray(x,dtype=None): return array(x,dtype)
def _w(x): return _nd('raw',x)
def _un(n): return lambda x: _nd('un',n,x)
exp,log,tanh,sqrt,abs,sin,cos,sign,floor=[_un(n) for n in ['exp','log','tanh','sqrt','abs','sin','cos','sign','floor']]
def _rd(n): return lambda x,axis=None,keepdims=False: _nd('red',n,x,axis,keepdims)
sum,mean,std,var,max,min=[_rd(n) for n in ['sum','mean','std','var','max','min']]
def argmax(x,axis=None): return _nd('red','argmax',x,axis,False)
def argmin(x,axis=None): return _nd('red','argmin',x,axis,False)
def argsort(x): return _nd('sort',x,True)
def sort(x): return _nd('sort',x,False)
def all(x): return array(x).all()
def any(x): return array(x).any()
def maximum(a,b): return _nd('bin','max',a,b)
def minimum(a,b): return _nd('bin','min',a,b)
def clip(x,a,b): return minimum(maximum(x,a),b)
def zeros(s,dtype=float): return _nd('full',s,0 if dtype is int else 0.0)
def ones(s,dtype=float): return _nd('full',s,1 if dtype is int else 1.0)
def full(s,v): return _nd('full',s,v)
def zeros_like(a): return array(a)*0.0
def ones_like(a): return zeros_like(a)+1.0
def eye(n):
    r=zeros((n,n))
    i=arange(n)
    r[i,i]=1.0
    return r
def arange(a,b=None,c=1): return _nd('arange',0 if b is None else a,a if b is None else b,c)
def linspace(a,b,n=50): return a+(b-a)*arange(n)/(n-1)
def tril(a,k=0): return _nd('tri',a,k,False)
def triu(a,k=0): return _nd('tri',a,k,True)
def where(c,a,b): return _nd('where',c,a,b)
def matmul(a,b): return _nd('mat',a,b)
def dot(a,b): return _nd('mat',a,b)
def outer(a,b): return array(a).reshape(-1,1)*array(b).reshape(1,-1)
def transpose(a,p=None): return _nd('perm',a,p)
def reshape(a,s): return array(a).reshape(s)
def round(a,k=0): return _nd('round',a,k)
def concatenate(l,axis=0): return _nd('cat',list(l),axis)
def stack(l): return array(list(l))
def vstack(l): return concatenate([a.reshape(1,-1) if array(a).ndim==1 else a for a in l])
def column_stack(l): return array(list(l)).T
def allclose(a,b,atol=1e-6): return bool(max(abs(array(a)-array(b)))<=atol)
class _Add:
    def at(s,a,i,v): _nd('set',a,i,v,True)
add=_Add()
class _Linalg:
    def norm(s,x,axis=None): return sqrt(sum(array(x)**2,axis))
linalg=_Linalg()
class _Rng:
    def __init__(s,n=None):
        if n is not None: _nd('seed',n)
    def normal(s,loc=0.0,scale=1.0,size=None): return loc+scale*_nd('rand','n',size)
    def standard_normal(s,size=None): return _nd('rand','n',size)
    def random(s,size=None): return _nd('rand','u',size)
    def uniform(s,a=0.0,b=1.0,size=None): return a+(b-a)*_nd('rand','u',size)
    def integers(s,a,b=None,size=None): return _nd('ints',0 if b is None else a,a if b is None else b,size)
    def permutation(s,n): return _nd('shuf',n) if isinstance(n,int) else array(n)[_nd('shuf',len(n))]
    def choice(s,n,size=None,p=None):
        k=_nd('pick',n if isinstance(n,int) else len(n),p,size)
        return k if isinstance(n,int) else array(n)[k]
class _Random(_Rng):
    def seed(s,n): _nd('seed',n)
    def default_rng(s,n=None): return _Rng(n)
    def randn(s,*a): return _nd('rand','n',a if a else None)
    def rand(s,*a): return _nd('rand','u',a if a else None)
    def randint(s,a,b=None,size=None): return s.integers(a,b,size)
random=_Random()
`;
const LABPY=String.raw`
import json
def _get(name): return json.loads(_lab_data(name))
def _num(x): return x.tolist() if hasattr(x,'tolist') else x
def _rows(x):
    x=_num(x)
    return [_rows(v) for v in x] if isinstance(x,(list,tuple)) else float(x)
def load_digits():
    """1,200 real handwritten digits: a list of 64 pixels (0 to 16) each, and the right answers."""
    d=_get('digits')
    return d['x'],d['y']
def load_houses():
    """240 made-up houses: [size in square metres, rooms, age in years] and the price in thousands."""
    d=_get('houses')
    return d['x'],d['y']
def load_names():
    """First names from many countries, in small letters."""
    return _get('names')
def load_story():
    """A very short story for a very small GPT."""
    return _get('story')
def load_ratings():
    """Film titles, and made-up ratings as (person, film, stars)."""
    d=_get('films')
    return d['titles'],[tuple(r) for r in d['ratings']]
def plot(values,label='error'):
    """Draw a list of numbers as a line."""
    _lab_post(json.dumps({'plot':_rows(values),'label':str(label)}))
def show(grid,label=''):
    """Draw a grid of numbers as a picture."""
    _lab_post(json.dumps({'grid':_rows(grid),'label':str(label)}))
`;
if(typeof module!=='undefined')module.exports={NPJS,NPPY,LABPY};
