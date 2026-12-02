import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=v=>Array.isArray(v)&&v[0]?.[0]=='#',VE=['#VALUE!'],DE=['#DIV/0!'],NE=['#NUM!'],RE=['#REF!'],NA=['#N/A'],NM=['#NAME?'],CI=['#CIRC!'];
const Z=s=>[s.charCodeAt()-64,+s.slice(1)],TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tok=s=>{const o=[];let a=0,m;
while(s.slice(a).trim()){TR.lastIndex=a;m=TR.exec(s);a=TR.lastIndex;
o.push([m[1]||m[2]?0:m[3]?1:m[4]?2:3,m[1]?+m[1]:m[2]?m[2].slice(1,-1).replaceAll('""','"'):m[3]?m[3].replaceAll('$',''):m[4]?m[4].toUpperCase():m[5]]);}return o;}
const parse=s=>{let i=0;const t=tok(s),is=v=>t[i]?.[0]==3&&t[i][1]==v,pr=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]==0)return[0,x[1]];
if(x[0]==1){const[A,B]=x[1].split(':').map(Z);if(!B)return[1,...A];
return[2,Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];}
if(x[0]==2){if(is('(')){i++;const a=[];while(!is(')')){a.push(ex(1));if(is(','))i++;}if(!is(')'))throw 0;i++;return[4,x[1],a];}
const w=x[1];return w=='TRUE'||w=='FALSE'?[0,w=='TRUE']:[5,w];}
if(x[1]=='('){const a=ex(1);if(!is(')'))throw 0;i++;return a;}throw 0;},un=()=>is('-')?(i++,[3,'-',[0,0],un()]):is('+')?(i++,un()):pr(),pc=()=>{let a=un();while(is('%'))a=[3,'/',a,[0,100]],i++;return a;},PR=o=>o.length>1?1:+'111233445'['=<>&+-*/^'.indexOf(o)],ex=p=>{let a=p>5?pc():ex(p+1);
while(t[i]?.[0]==3&&PR(t[i][1])==p)a=[3,t[i++][1],a,ex(p+1)];
return a;},y=ex(1);if(i<t.length)throw 0;return y;}
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,con=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s,N=(v,m)=>typeof v=='number'?v:v===null?0:E(v)?v:typeof v=='boolean'?+v:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:VE,T=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15),G=v=>typeof v=='boolean'?v:E(v)?v:v===null?false:typeof v=='number'?v!==0:/^(true|false)$/i.test(v)?/^t/i.test(v):VE,K=v=>typeof v=='number'?0:typeof v=='string'?1:2,Q=(a,b)=>{a??=[0,'',false][K(b)];b??=[0,'',false][K(a)];const A=K(a),B=K(b);if(A!=B)return A-B;if(A==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);},J=v=>E(v)?v[0]:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v??0),H=x=>isFinite(x)?x:NE;
const wb=t=>{
const at=new Map(),fo=[];
for(const l of t.split('\n'))if(l){const[n,s]=l.split('\t');
const[c,r]=Z(n),f=s[0]=='=';
at.set(r*32+c,{f,ast:f?parse(s.slice(1)):null,...f?{}:{v:con(s)}});if(f)fo.push([n,c,r]);}
const push=(n,s)=>{const k=n[0],q=j=>{const x=at.get(j);x&&x.f&&s.push(x);};
if(k==1)q(n[2]*32+n[1]);
else if(k==2)for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)q(r*32+c);
else if(k>2)for(const x of k==3?[n[2],n[3]]:k==4?n[2]:[n[1]])push(x,s);},cyc=x=>{const d=new Set([x]),s=[];push(x.ast,s);while(s.length){const y=s.pop();if(y===x)return 1;d.has(y)||(d.add(y),push(y.ast,s));}},circ=new Set([...at.values()].filter(x=>x.f&&cyc(x))),g=(c,r)=>{const x=at.get(r*32+c);return!x?null:!x.f?x.v:circ.has(x)?CI:x.v??(x.v=ev(x.ast));},R=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null,C=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(g(c,r));return o;},U=a=>{const o=[];for(const x of a){const q=R(x);for(const v of q?C(q):[ev(x)]){if(E(v))return v;const n=q?v:N(v);if(E(n))return n;typeof n=='number'&&o.push(n);}}return o;},L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||K(x)!=K(v))continue;const o=Q(x,v);if(!t&&!o)return k;if(t){if(o*t>0)break;f=k;}}return f;},w=a=>{const n=N(ev(a));return E(n)?n:Math.trunc(n);},sm=x=>x.reduce((a,b)=>a+b,0),side=(a,l)=>{const t=T(ev(a[0]));if(E(t))return t;const n=a[1]?w(a[1]):1;if(E(n))return n;if(n<0)return VE;return l?t.slice(0,n):n?t.slice(-n):'';},part=(a,k)=>{const n=w(a[0]);if(E(n))return n;if(n<61||n>2958465)return NE;return+new Date((n-25569)*864e5).toJSON().slice(0,10).split('-')[k];};
const M=(a,f)=>{const x=U(a);return E(x)?x:f(x);},vv=a=>{const v=ev(a);return E(v)?v:v??NA;},gi=(q,r,c)=>r<1||c<1?VE:r>q[4]-q[2]+1||c>q[3]-q[1]+1?RE:g(q[1]+c-1,q[2]+r-1),F={
SUM:[99,a=>M(a,x=>H(sm(x)))],
AVERAGE:[99,a=>M(a,x=>x.length?H(sm(x)/x.length):DE)],
MIN:[99,a=>M(a,x=>x.length?Math.min(...x):0)],
MAX:[99,a=>M(a,x=>x.length?Math.max(...x):0)],
COUNT:[99,a=>{let n=0;for(const x of a){const q=R(x);for(const v of q?C(q):[ev(x)]){if(typeof v=='number'||!q&&(typeof v=='boolean'||typeof v=='string'&&!E(N(v))))n++;}}return n;}],
IF:[515,a=>{const c=G(ev(a[0]));return E(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false;}],
VLOOKUP:[772,a=>{const v=vv(a[0]);if(E(v))return v;
const q=R(a[1]);if(!q)return VE;const c=w(a[2]);if(E(c))return c;
const p=a[3]?G(ev(a[3])):true;if(E(p))return p;
if(c<1)return VE;if(c>q[3]-q[1]+1)return RE;
const k=L(v,C([2,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?NA:gi(q,k+1,c);}],
INDEX:[515,a=>{const q=R(a[0]);if(!q)return VE;
let r=w(a[1]),c=a[2]?w(a[2]):1;if(E(r))return r;if(E(c))return c;
if(!a[2]&&q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}
return gi(q,r,c);}],
MATCH:[515,a=>{const v=vv(a[0]);if(E(v))return v;
const q=R(a[1]);if(!q)return VE;let t=a[2]?w(a[2]):1;if(E(t))return t;
if(q[2]!=q[4]&&q[1]!=q[3])return NA;
const k=L(v,C(q),t);return k<0?NA:k+1;}],
CONCAT:[99,a=>{let s='';for(const x of a){const q=R(x);
for(const v of q?C(q):[ev(x)]){const t=T(v);if(E(t))return t;s+=t;}}return s;}],
LEFT:[258,a=>side(a,1)],RIGHT:[258,a=>side(a,0)],
LEN:[257,a=>{const t=T(ev(a[0]));return E(t)?t:t.length;}],
DATE:[771,a=>{const p=a.map(w),v=p.find(E);if(v)return v;
if(p[0]<1900||p[0]>9999)return NE;
const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;
return s<61||s>2958465?NE:s;}],
YEAR:[257,a=>part(a,0)],MONTH:[257,a=>part(a,1)],DAY:[257,a=>part(a,2)]},ev=n=>[a=>a[1],a=>g(a[1],a[2]),()=>VE,a=>bn(a[1],ev(a[2]),ev(a[3])),a=>{const f=F[a[1]];if(!f)return NM;const b=a[2],m=f[0];return b.length<(m>>8)||b.length>(m&255)?VE:f[1](b);},()=>NM][n[0]](n);
function bn(op,a,b){
if(op=='&'){const s=T(a),t=T(b);return E(s)?s:E(t)?t:s+t;}
if('<>='.includes(op[0])){if(E(a))return a;if(E(b))return b;const o=Q(a,b);return o==0?op.includes('='):o<0?op[0]=='<':op.includes('>');}
const x=N(a),y=N(b);if(E(x))return x;if(E(y))return y;
if(op=='/')return y==0?DE:H(x/y);
if(op!='^')return H(op=='+'?x+y:op=='-'?x-y:x*y);
if(x==0)return y==0?NE:y<0?DE:0;
const p=x**y;return p!=p?NE:H(p);}
return fo.map(x=>x[0]+'\t'+J(g(x[1],x[2]))+'\n').join('');}
f.readdirSync(I).sort().forEach(id=>{const o=O+'/'+id;f.mkdirSync(o,{recursive:true});
f.writeFileSync(o+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));});
