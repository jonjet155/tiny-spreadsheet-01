import io from"node:fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:U="/output"}=process.env;
let m,at,fs,se;
const[V0,D0,N0,R0,A0,C0,M0]='#VALUE! #DIV/0! #NUM! #REF! #N/A #CIRC! #NAME?'.split(' ').map(c=>[c]),NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const e=v=>Array.isArray(v)&&v[0]?.[0]=='#',Y=x=>isFinite(x)?x:N0;
const N=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))?+m[1]/(m[2]?100:1):V0;
const T=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';const B=v=>typeof v=='boolean'?v:e(v)?v:v==null?!1:typeof v=='number'?!!v:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:V0;
const G=v=>+(typeof v=='string')+(typeof v=='boolean')*2;
const df=v=>typeof v=='number'?0:typeof v=='string'?'':!1;
const D=(a,b)=>{a??=b==null?0:df(b);b??=df(a);const x=G(a),y=G(b);return x!=y?x>y?1:-1:x==1?(a=a.toLowerCase(),b=b.toLowerCase(),(a>b)-(a<b)):(a>b)-(a<b)};
const A=s=>[s.charCodeAt()-64,+s.slice(1)];
function P(s,c,r){const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;let i=0,a=0;const t=[];se=0;
while(1){TR.lastIndex=a;const u=TR.exec(s);if(!u)break;a=TR.lastIndex;let k=1;while(u[k]===undefined)k++;t.push([k,u[k]])}
const O=v=>t[i]?.[1]==v&&t[i][0]==5;
const PR=o=>o&&('=<>&  +- */ ^  '.indexOf(o[0])+3)/3|0;
const pr=()=>{const w=t[i++];if(w[0]<3)return[0,w[0]==1?+w[1]:w[1].slice(1,-1).replace(/""/g,'"')];
if(w[0]==3){const z=w[1].replace(/\$/g,'').split(':'),a=A(z[0]),b=A(z[1]||z[0]),s=(x,y)=>x<y?[x,y]:[y,x],u=s(a[0],b[0]),v=s(a[1],b[1]),p=[u[0],v[0],u[1],v[1]];if(c>=p[0]&c<=p[2]&r>=p[1]&r<=p[3])se=1;return z[1]?[2,...p]:[1,a[0],a[1]]}
if(w[0]==4){const u=w[1].toUpperCase();if(O('(')){i++;const g=[];if(!O(')')){g.push(E(1));while(O(',')){i++;g.push(E(1))}}i++;return[4,u,g]}return u=='TRUE'||u=='FALSE'?[0,u=='TRUE']:[3,u]}
if(w[1]=='('){const v=E(1);i++;return v}throw 0};
const Z2=()=>{if(O('-')|O('+')){const o=t[i++][1];return[6,o,Z2()]}let a=pr();while(O('%')){i++;a=[7,a]}return a};
const E=p=>{let a=Z2();while(PR(t[i]?.[1])>=p){const o=t[i++][1];a=[5,o,a,E(PR(o)+1)]}return a};return E(1)}
const V=x=>{if(x==null)return null;if(!x.f|x.v!==void 0)return x.v;if(x.i|x.b)return C0;x.b=1;return x.v=W(x.a)??0,x.b=0,x.v};
const Q=([t,a,b,c,d])=>t==2?[2,a,b,c,d]:t==1?[2,a,b,a,b]:null;
const E2=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(V(at.get(r*32+c)));return o};
const n2=a=>{const o=[];for(const x of a){const q=Q(x),vs=q?E2(q):[N(W(x))];for(const v of vs){if(e(v))return v;if(typeof v=='number')o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x==null|e(x)|typeof x!=typeof v)continue;const o=D(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const wn=x=>e(x=N(W(x)))?x:Math.trunc(x);
const sd=(a,l)=>{const t=T(W(a[0]));if(e(t))return t;const n=a.length==2?wn(a[1]):1;if(e(n))return n;if(n<0)return V0;return l?t.slice(0,n):t.slice(-n||-1/0)};
const pt=(a,k)=>{let n=wn(a[0]);if(e(n))return n;return n<61|n>2958465?N0:new Date((n-25569)*864e5).toJSON().slice(0,10).split('-').map(Number)[k]};
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,DAY:11,MONTH:11,YEAR:11};
const sm=a=>a.reduce((s,v)=>s+v,0);
const F={SUM(a){const x=n2(a);return e(x)?x:Y(sm(x))},
AVERAGE(a){const x=n2(a);return e(x)?x:x.length?Y(sm(x)/x.length):D0},
MIN(a){const x=n2(a);return e(x)?x:x.length&&Math.min(...x)},
MAX(a){const x=n2(a);return e(x)?x:x.length&&Math.max(...x)},
COUNT(a){let n=0;for(const x of a){const q=Q(x);if(q){for(const v of E2(q))if(typeof v=='number')n++;continue}const v=W(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NT.test(v))n++}return n},
IF(a){const c=B(W(a[0]));if(e(c))return c;return c?W(a[1]):a.length==3?W(a[2]):!1},
VLOOKUP(a){const v=W(a[0]);if(e(v))return v;if(v==null)return A0;const q=Q(a[1]);if(!q)return V0;const c=wn(a[2]),p=a.length==4?B(W(a[3])):!0;if(e(c))return c;if(e(p))return p;if(c<1)return V0;if(c>q[3]-q[1]+1)return R0;const k=lk(v,E2([2,q[1],q[2],q[1],q[4]]),+p);return k<0?A0:V(at.get((q[2]+k)*32+q[1]+c-1))},
INDEX(a){const q=Q(a[0]);if(!q)return V0;let r=wn(a[1]),c=1;if(e(r))return r;if(a.length==3){c=wn(a[2]);if(e(c))return c}else if(q[2]==q[4]&q[3]>q[1]){c=r;r=1}if(r<1|c<1)return V0;if(r>q[4]-q[2]+1|c>q[3]-q[1]+1)return R0;return V(at.get((q[2]+r-1)*32+q[1]+c-1))},
MATCH(a){const v=W(a[0]);if(e(v))return v;if(v==null)return A0;const q=Q(a[1]);if(!q)return V0;let t=1;if(a.length==3){t=wn(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&q[1]!=q[3])return A0;const k=lk(v,E2(q),t);return k<0?A0:k+1},
CONCAT(a){let s='';for(const x of a){const q=Q(x);for(const v of q?E2(q):[W(x)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT(a){return sd(a,1)},RIGHT(a){return sd(a,0)},
LEN(a){return e(m=T(W(a[0])))?m:m.length},
DATE(a){const p=a.map(wn);if(p.some(e))return p.find(e);if(p[0]<1900|p[0]>9999)return N0;const o=p[0]*12+p[1]-1,y=o/12|0,s=Date.UTC(y,o-y*12,1)/864e5+p[2]-1+25569;return s<61|s>2958465?N0:s},
YEAR(a){return pt(a,0)},MONTH(a){return pt(a,1)},DAY(a){return pt(a,2)}};
function bi(o,a,b){if(o=='&')return e(m=T(a))?m:e(se=T(b))?se:m+se;if(o>'/'&&o<'A'){if(e(a))return a;if(e(b))return b;const n=D(a,b);return{'=':n==0,'<>':n!=0,'<':n<0,'>':n>0,'<=':n<=0,'>=':n>=0}[o]}const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;if(o=='/'&y==0)return D0;if(o!='^')return Y([x+y,x-y,x*y,x/y]['+-*/'.indexOf(o)]);if(x==0)return y==0?N0:y<0?D0:0;return Y(x**y)}
const W=n=>{switch(n[0]){case 0:return n[1];case 1:return V(at.get(n[2]*32+n[1]));case 2:return V0;case 3:return M0;case 6:return n[1]=='+'?W(n[2]):e(m=N(W(n[2])))?m:-m+0;case 7:return e(m=N(W(n[1])))?m:m/100;case 4:{const f=F[n[1]],r=AR[n[1]];if(!f)return M0;if(r&&n[2].length<~~(r/10)|n[2].length>r%10)return V0;return f(n[2])}default:return bi(n[1],W(n[2]),W(n[3]))}};
const EW=t=>{at=new Map;fs=[];for(const l of t.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),[c,n]=A(r),f=s[0]=='=',x={g:r,f,a:f?P(s.slice(1),c,n):null,v:f?void 0:s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s};at.set(n*32+c,x);if(f){fs.push(x);if(se)x.i=1}}return fs.map(x=>x.g+'\t'+(e(m=V(x))?m[0]:typeof m=='boolean'?m?'TRUE':'FALSE':typeof m=='string'?'"'+m+'"':m+'')+'\n').join('')};
for(const id of io.readdirSync(I)){const d=U+'/'+id;io.mkdirSync(d,{recursive:!0});io.writeFileSync(d+'/values.txt',EW(io.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
