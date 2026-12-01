import*as f from"node:fs";
const[D0,V0,R0,N0,A0,U0,C0]=["#DIV/0!","#VALUE!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"].map(c=>({e:c}));
const Th=()=>{throw 0};
const X=v=>v&&typeof v=="object"&&v.e,F=x=>isFinite(x)?x:U0,W=v=>X(v)?v:Math.trunc(v);
const R=/\s*(?:(\d+\.?\d*)|("[^"]*")|([A-Z][1-9]\d{0,2}(?::[A-Z][1-9]\d{0,2})?)|([A-Za-z][\w.]*)|([<>=]+|[-+*/^&%(),]))/y;
function T(s){s=s.replaceAll("$","");const o=[];let a=0;while(a<s.length){R.lastIndex=a;const m=R.exec(s);if(!m)Th();a=R.lastIndex;o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1)]:m[3]?[2,m[3]]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}return o}
const Q={"=":1,"<":1,">":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function P(s){const t=T(s);let i=0;const o=v=>t[i]&&t[i][0]==4&&t[i][1]==v;
const Y=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const A=()=>{const q=t[i++];if(!q)Th();if(q[0]<2)return[0,q[1]];if(q[0]==2){const p=q[1].split(":");const a=Y(p[0]),b=Y(p[1]||p[0]);return p.length<2?[1,a[0],a[1]]:[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}if(q[0]==3){if(o("(")){i++;const z=[];while(1){if(o(")"))break;if(z.length)i++;z.push(E())}i++;return[4,q[1],z]}if(q[1]=="TRUE"||q[1]=="FALSE")return[0,q[1]=="TRUE"];return[3,q[1]]}if(q[1]=="("){const z=E();if(!o(")"))Th();i++;return z}Th()};
const U=()=>{if(o("-")||o("+")){const q=t[i++][1];return[6,q,U()]}let a=A();while(o("%")){i++;a=[7,0,a]}return a};
const E=(p=0)=>{let a=U();while(t[i]&&t[i][0]==4&&((Q[t[i][1][0]]??-1)>=p)){const q=t[i++][1];a=[5,q,a,E(Q[q[0]]+1)]}return a};
const y=E();if(t[i])Th();return y}
const T0=Date.UTC(1899,11,30);
const N=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function S(z){const at=[];for(const c of z){const t=c[3],f=t[0]=="=";at[c[2]*32+c[1]]={c:c[1],r:c[2],f,a:f?P(t.slice(1)):null,v:f?undefined:t[0]=="'"?t.slice(1):(t=="TRUE"||t=="FALSE")?t=="TRUE":/^-?\d+(\.\d+)?$/.test(t)?+t:t}}
const fs=at.filter(x=>x&&x.f);
for(const f of fs){const s=[],q=[];const w=n=>{if(n[0]==1)s.push(n);else if(n[0]==2)q.push(n);else if(n[0]==5){w(n[2]);w(n[3])}else if(n[0]>5)w(n[2]);else if(n[0]==4)for(const a of n[2])w(a)};w(f.a);const o=new Set();for(const g of s){const x=at[g[2]*32+g[1]];if(x&&x.f)o.add(x)}for(const g of q)for(const x of fs)if(x.c>=g[1]&&x.c<=g[3]&&x.r>=g[2]&&x.r<=g[4])o.add(x);f.d=[...o]}
for(const f of fs){const s=new Set([f]),q=[...f.d];while(q.length){const x=q.pop();if(x===f){f.i=1;break}if(!s.has(x))for(const y of(s.add(x),x.d))q.push(y)}}
let m,u;const Tn=v=>v===+v?v:v===null?0:X(v)?v:v===!!v?+v:(m=N.exec(v))?m[2]=="%"?+m[1]/100:+m[1]:V0;
const Tx=v=>v===v+""?v:v===null?"":X(v)?v:v===!!v?v?"TRUE":"FALSE":v===0?"0":""+(+v.toPrecision(15));
const Tb=v=>v===!!v?v:X(v)?v:v===null?false:v===+v?v!==0:(u=v.toUpperCase())=="TRUE"||u=="FALSE"?u=="TRUE":V0;
const Bl=v=>v===+v?0:v===v+""?"":false;
const Rk=v=>v===+v?0:v===v+""?1:2;
const Or=(a,b)=>{if(a===null)a=Bl(b);if(b===null)b=Bl(a);const x=Rk(a),y=Rk(b);if(x!==y)return x<y?-1:1;if(x==1){const c=a.toLowerCase(),d=b.toLowerCase();return c<d?-1:c>d?1:0}return a<b?-1:a>b?1:0};
const Qr=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const Cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(C(c,r));return o};
const Nt=a=>W(Tn(G(a)));
const Lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||Rk(x)!=Rk(v))continue;const o=Or(x,v);if(t==0){if(o==0)return k}else if((t==1?o:-o)<=0)f=k;else break}return f};
const Cn=(a,l,h)=>a.length>=l&&a.length<=h;
const Ag=(a,j)=>{const x=[];for(const n of a){const q=Qr(n);if(q!==null){for(const v of Cs(q)){if(X(v))return v;if(v===+v)x.push(v)}}else{const v=Tn(G(n));if(X(v))return v;x.push(v)}}let s=j<2?0:x.length?x[0]:0;for(const v of x)s=j<2?s+v:Math[j==2?"min":"max"](s,v);return j==0?F(s):j==1?x.length?F(s/x.length):D0:s};
function Sd(a,l){if(!Cn(a,1,2))return V0;const t=Tx(G(a[0]));if(X(t))return t;const n=a.length==2?Nt(a[1]):1;if(X(n))return n;if(n<0)return V0;return l?t.slice(0,n):n?t.slice(-n):""}
function Pt(a,j){if(!Cn(a,1,1))return V0;let n=Tn(G(a[0]));if(X(n))return n;if((n=Math.floor(n))<61||n>2958465)return U0;const d=new Date(T0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][j]}
const J0=(a,l,h)=>{if(!Cn(a,l,h))return V0;const v=G(a[0]);if(X(v))return v;if(v===null)return A0;const q=Qr(a[1]);if(q===null)return V0;return[v,q]};
const Bd=(r,c,q)=>r<1||c<1?V0:r>q[4]-q[2]+1||c>q[3]-q[1]+1?R0:0;
const H={SUM:a=>Ag(a,0),AVERAGE:a=>Ag(a,1),MIN:a=>Ag(a,2),MAX:a=>Ag(a,3),COUNT:a=>{let n=0;for(const z of a){const q=Qr(z);if(q!==null){for(const v of Cs(q))if(v===+v)n++;continue}const v=G(z);if(v===+v||v===!!v||(v===v+""&&!X(Tn(v))))n++}return n},IF:a=>{if(!Cn(a,2,3))return V0;const c=Tb(G(a[0]));if(X(c))return c;return c?G(a[1]):a.length==3?G(a[2]):false},VLOOKUP:a=>{const w=J0(a,3,4);if(X(w))return w;const[v,q]=w;const c=Nt(a[2]);if(X(c))return c;const p=a.length==4?Tb(G(a[3])):true;if(X(p))return p;const j=Lk(v,Cs([2,q[1],q[2],q[1],q[4]]),p?1:0);if(j<0)return A0;return Bd(1,c,q)||C(q[1]+c-1,q[2]+j)},INDEX:a=>{if(!Cn(a,2,3))return V0;const q=Qr(a[0]);if(q===null)return V0;let r=Nt(a[1]);if(X(r))return r;let c=1;if(a.length==3){c=Nt(a[2]);if(X(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}return Bd(r,c,q)||C(q[1]+c-1,q[2]+r-1)},MATCH:a=>{const w=J0(a,2,3);if(X(w))return w;const[v,q]=w;let t=1;if(a.length==3){t=Nt(a[2]);if(X(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return A0;const j=Lk(v,Cs(q),t);return j<0?A0:j+1},CONCAT:a=>{let s="";for(const z of a){const q=Qr(z);for(const v of q!==null?Cs(q):[G(z)]){const t=Tx(v);if(X(t))return t;s+=t}}return s},LEFT:a=>Sd(a,true),RIGHT:a=>Sd(a,false),LEN:a=>{if(!Cn(a,1,1))return V0;const t=Tx(G(a[0]));return X(t)?t:t.length},DATE:a=>{if(!Cn(a,3,3))return V0;const p=a.map(Nt);if(p.some(X))return p.find(X);if(p[0]<1900||p[0]>9999)return U0;const s=(Date.UTC(p[0],p[1]-1,p[2])-T0)/864e5;if(!(s>=61&&s<=2958465))return U0;return s},YEAR:a=>Pt(a,0),MONTH:a=>Pt(a,1),DAY:a=>Pt(a,2)};
function G(n){switch(n[0]){case 0:return n[1];case 1:return C(n[1],n[2]);case 2:return V0;case 3:return N0;case 6:{const v=G(n[2]);if(n[1]=="+")return v;const x=Tn(v);return X(x)?x:-x}case 7:{const x=Tn(G(n[2]));return X(x)?x:x/100}case 4:{const f=H[n[1]];return f?f(n[2]):N0}case 5:return Bn(n[1],G(n[2]),G(n[3]))}Th()}
function Bn(o,a,b){if(o=="&"){const s=Tx(a),t=Tx(b);return X(s)?s:X(t)?t:s+t}if(Q[o[0]]==1){if(X(a))return a;if(X(b))return b;const r=Or(a,b);return o=="="?r==0:o=="<>"?r!=0:o=="<"?r<0:o==">"?r>0:o=="<="?r<=0:r>=0}const x=Tn(a),y=Tn(b);if(X(x))return x;if(X(y))return y;const p=x**y;return o=="+"?F(x+y):o=="-"?F(x-y):o=="*"?F(x*y):o=="/"?y==0?D0:F(x/y):x==0&&y==0?U0:x==0&&y<0?D0:p!=p?U0:F(p)}
const C=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.v===undefined)x.v=x.i?C0:G(x.a)??0;return x.v};
return C}
const e=process.env,I=e.MAKEFUN_INPUT_DIR??"/input",O=e.MAKEFUN_OUTPUT_DIR??"/output";
for(const id of f.readdirSync(I).sort()){const z=[];for(const l of f.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n"))if(l){const b=l.indexOf("\t"),g=l.slice(0,b);z.push([g,g.charCodeAt(0)-64,+g.slice(1),l.slice(b+1)])}const c=S(z),d=O+"/"+id;let v;f.mkdirSync(d,{recursive:true});f.writeFileSync(d+"/values.txt",z.map(x=>x[3][0]=="="?x[0]+"\t"+((v=c(x[1],x[2])),X(v)?v.e:v===!!v?v?"TRUE":"FALSE":v===v+""?JSON.stringify(v):String(v||0))+"\n":"").join(""))}
