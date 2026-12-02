import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:ID='/input',MAKEFUN_OUTPUT_DIR:OD='/output'}=process.env;
const E=c=>({e:c}),er=v=>v?.e;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const EP=Date.UTC(1899,11,30);
function P(s){
const t=[],r=[];let m;R.lastIndex=0;
while(R.lastIndex<s.length&&(m=R.exec(s))){t.push(m);if(m[3])r.push(m[3]);}
let i=0;const o=v=>t[i]?.[5]===v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
const q=()=>{
const e=t[i++];
if(e[1])return['l',+e[1]];
if(e[2])return['l',e[2].slice(1,-1).replaceAll('""','"')];
if(e[3]){const[p,g]=e[3].replaceAll('$','').split(':').map(at);return g?['g',Math.min(p[0],g[0]),Math.min(p[1],g[1]),Math.max(p[0],g[0]),Math.max(p[1],g[1])]:['r',p[0],p[1]];}
if(e[4]){const w=e[4].toUpperCase();
if(o('(')){i++;const a=[];if(!o(')')){a.push(c());while(o(',')){i++;a.push(c());}}i++;return['f',w,a];}
return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['w',w];}
const a=c();i++;return a;
};
const u=()=>o('-')||o('+')?['n',t[i++][5],u()]:q();
const pc=()=>{let a=u();while(o('%')){i++;a=['p',a];}return a;};
const c=b(b(b(b(b(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return[c(),r];
}
function W(t){
const M=new Map(),L=[];
for(const ln of t.split('\n')){
if(!ln)continue;
const[r,s]=ln.split('\t'),[c,w]=at(r),x={c,r:w};
if(s[0]=='='){const[a,g]=P(s.slice(1));x.a=a;x.g=g;L.push(r);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(w*32+c,x);
}
const F=[...M.values()].filter(x=>x.a),D=new Map();
for(const f of F){
const o=new Set();
for(const g of f.g){
const[p,q0]=g.replaceAll('$','').split(':').map(at),q=q0||p,a=Math.min(p[0],q[0]),b=Math.max(p[0],q[0]),c=Math.min(p[1],q[1]),d=Math.max(p[1],q[1]);
for(const z of F)if(z.c>=a&&z.c<=b&&z.r>=c&&z.r<=d)o.add(z);
}
D.set(f,[...o]);
}
const C=new Set();
for(const f of F){
const n=new Set(),z=[...D.get(f)];
while(z.length){const x=z.pop();if(x==f){C.add(f);break;}n.has(x)||(n.add(x),z.push(...D.get(x)));}
}
const G=(c,r)=>{
const x=M.get(r*32+c);
if(!x)return null;
if(!x.a)return x.v;
if(C.has(x))return E('#CIRC!');
if(x.v!==void 0)return x.v;
return x.v=V(x.a)??0;
};
const N=v=>{
if(typeof v=='number')return v;
if(v==null)return 0;
if(er(v))return v;
if(typeof v=='boolean')return v?1:0;
const m=NR.exec(v);
return m?m[2]=='%'?+m[1]/100:+m[1]:E('#VALUE!');
};
const T=v=>typeof v=='string'?v:v==null?'':er(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15)));
const B=v=>{
if(typeof v=='boolean')return v;
if(er(v))return v;
if(v==null)return false;
if(typeof v=='number')return v!==0;
const u=v.toUpperCase();
return u=='TRUE'?true:u=='FALSE'?false:E('#VALUE!');
};
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Y=(a,b)=>{
a=a??(typeof b=='number'?0:typeof b=='string'?'':!1);
b=b??(typeof a=='number'?0:typeof a=='string'?'':!1);
const p=K(a),q=K(b);
if(p!==q)return p<q?-1:1;
if(p==1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0;}
return a<b?-1:a>b?1:0;
};
const H=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const e=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o;};
const U=a=>{
const o=[];
for(const n of a){
const q=H(n);
if(q){for(const v of e(q)){if(er(v))return v;if(typeof v=='number')o.push(v);}}
else{const v=N(V(n));if(er(v))return v;o.push(v);}
}
return o;
};
const J=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x==null||er(x)||K(x)!==K(v))continue;
const o=Y(x,v);
if(t===0){if(o===0)return k;}
else if(t===1?o<=0:o>=0)f=k;
else break;
}
return f;
};
const Z=v=>er(v)?v:Math.trunc(v);
const Q=(a,l,h)=>a.length>=l&&a.length<=h;
const fn=x=>Number.isFinite(x)?x:E('#NUM!');
const S=(a,hi)=>{
const x=U(a);
if(er(x))return x;
let m=x.length?x[0]:0;
for(const y of x)if(hi?y>m:y<m)m=y;
return m;
};
const SA=(a,d)=>{
const x=U(a);
if(er(x))return x;
let s=0;
for(const y of x)s+=y;
return d?x.length?fn(s/x.length):E('#DIV/0!'):fn(s);
};
const Fn={
SUM:a=>SA(a,0),AVERAGE:a=>SA(a,1),MIN:a=>S(a,0),MAX:a=>S(a,1),
COUNT:a=>{
let n=0;
for(const x of a){
const q=H(x);
if(q){for(const v of e(q))if(typeof v=='number')n++;continue;}
const v=V(x);
if(typeof v=='number')n++;
else if(typeof v=='boolean'||(typeof v=='string'&&!er(N(v))))n++;
}
return n;
},
IF:a=>{
if(!Q(a,2,3))return E('#VALUE!');
const c=B(V(a[0]));
if(er(c))return c;
return c?V(a[1]):a.length==3?V(a[2]):false;
},
VLOOKUP:a=>{
if(!Q(a,3,4))return E('#VALUE!');
const v=V(a[0]);
if(er(v))return v;
if(v==null)return E('#N/A');
const q=H(a[1]);
if(!q)return E('#VALUE!');
const col=Z(N(V(a[2])));
if(er(col))return col;
const ap=a.length==4?B(V(a[3])):true;
if(er(ap))return ap;
if(col<1)return E('#VALUE!');
if(col>q[3]-q[1]+1)return E('#REF!');
const k=J(v,e([,q[1],q[2],q[1],q[4]]),ap?1:0);
if(k<0)return E('#N/A');
return G(q[1]+col-1,q[2]+k);
},
INDEX:a=>{
if(!Q(a,2,3))return E('#VALUE!');
const q=H(a[0]);
if(!q)return E('#VALUE!');
let r=Z(N(V(a[1])));
if(er(r))return r;
let c=1;
if(a.length==3){c=Z(N(V(a[2])));if(er(c))return c;}
else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}
if(r<1||c<1)return E('#VALUE!');
if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E('#REF!');
return G(q[1]+c-1,q[2]+r-1);
},
MATCH:a=>{
if(!Q(a,2,3))return E('#VALUE!');
const v=V(a[0]);
if(er(v))return v;
if(v==null)return E('#N/A');
const q=H(a[1]);
if(!q)return E('#VALUE!');
let t=1;
if(a.length==3){t=Z(N(V(a[2])));if(er(t))return t;t=Math.sign(t);}
if(q[2]!=q[4]&&q[1]!=q[3])return E('#N/A');
const k=J(v,e(q),t);
return k<0?E('#N/A'):k+1;
},
CONCAT:a=>{
let s='';
for(const x of a){
const q=H(x);
for(const v of q?e(q):[V(x)]){const t=T(v);if(er(t))return t;s+=t;}
}
return s;
},
LEFT:a=>s(a,1),RIGHT:a=>s(a,0),
LEN:a=>{
if(!Q(a,1,1))return E('#VALUE!');
const t=T(V(a[0]));
return er(t)?t:t.length;
},
DATE:a=>{
if(!Q(a,3,3))return E('#VALUE!');
const p=[];
for(const x of a){const v=Z(N(V(x)));if(er(v))return v;p.push(v);}
const[y,m,d]=p;
if(y<1900||y>9999)return E('#NUM!');
const s=(Date.UTC(y,m-1,d)-EP)/864e5;
return s>=61&&s<=2958465?s:E('#NUM!');
},
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2),
};
function s(a,l){
if(!Q(a,1,2))return E('#VALUE!');
const t=T(V(a[0]));
if(er(t))return t;
const n=a.length==2?Z(N(V(a[1]))):1;
if(er(n))return n;
if(n<0)return E('#VALUE!');
return l?t.slice(0,n):n==0?'':t.slice(-n);
}
function p(a,k){
if(!Q(a,1,1))return E('#VALUE!');
let n=N(V(a[0]));
if(er(n))return n;
n=Math.floor(n);
if(n<61||n>2958465)return E('#NUM!');
const d=new Date(EP+n*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
}
function V(n){
switch(n[0]){
case'l':return n[1];
case'r':return G(n[1],n[2]);
case'g':return E('#VALUE!');
case'w':return E('#NAME?');
case'n':{
if(n[1]=='+')return V(n[2]);
const x=N(V(n[2]));
return er(x)?x:-x||0;
}
case'p':{const x=N(V(n[1]));return er(x)?x:x/100;}
case'f':return Object.hasOwn(Fn,n[1])?Fn[n[1]](n[2]):E('#NAME?');
case'b':return y(n[1],V(n[2]),V(n[3]));
}
}
function y(o,a,b){
if(o=='&'){const s=T(a);if(er(s))return s;const t=T(b);return er(t)?t:s+t;}
if('=<><><=>='.includes(o)){
if(er(a))return a;
if(er(b))return b;
const r=Y(a,b);
return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0;
}
const x=N(a);
if(er(x))return x;
const z=N(b);
if(er(z))return z;
if(o=='+'||o=='-'||o=='*')return fn(o=='+'?x+z:o=='-'?x-z:x*z);
if(o=='/')return z==0?E('#DIV/0!'):fn(x/z);
if(x==0)return z==0?E('#NUM!'):z<0?E('#DIV/0!'):0;
const w=x**z;
return w!==w?E('#NUM!'):fn(w);
}
return L.map(r=>{
const v=G(...at(r));
return r+'\t'+(er(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+v)+'\n';
}).join('');
}
for(const id of fs.readdirSync(ID).sort()){
fs.mkdirSync(OD+'/'+id,{recursive:true});
fs.writeFileSync(OD+'/'+id+'/values.txt',W(fs.readFileSync(ID+'/'+id+'/workbook.txt','utf8')));
}
