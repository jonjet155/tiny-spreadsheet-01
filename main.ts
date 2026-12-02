const fs=require('fs');
const E=c=>{throw c};
const N=v=>{if(v===undefined)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(typeof v=='string'){let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1);if(/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(s)){let n=Number(s);return p?n/100:n}}E('#VALUE!')};
const T=v=>v===undefined?'':typeof v=='string'?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const L=v=>{if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===undefined)return false;if(typeof v=='string'){let s=v.toLowerCase();if(s=='true')return true;if(s=='false')return false}E('#VALUE!')};
const F=x=>{if(!isFinite(x))E('#NUM!');return x};
const D=(a,b)=>{a=N(a);b=N(b);if(b===0)E('#DIV/0!');return F(a/b)};
const W=(a,b)=>{a=N(a);b=N(b);if(a===0&&b===0)E('#NUM!');if(a===0&&b<0)E('#DIV/0!');let r=Math.pow(a,b);if(isNaN(r))E('#NUM!');return F(r)};
const G=a=>{let r=-N(a);return r===0?0:r};
const M=(a,b)=>{if(a===undefined)a=b===undefined?0:typeof b=='number'?0:typeof b=='string'?'':false;if(b===undefined)b=typeof a=='number'?0:typeof a=='string'?'':false;if(typeof a=='number'&&typeof b=='number')return a<b?-1:a>b?1:0;if(typeof a=='string'&&typeof b=='string'){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}if(typeof a=='boolean'&&typeof b=='boolean')return a===b?0:a?1:-1;let r=v=>typeof v=='number'?0:typeof v=='string'?1:2;return r(a)<r(b)?-1:1};
const P=(a,b,o)=>{let m=M(a,b);return o=='='?m==0:o=='<>'?m!=0:o=='<'?m<0:o=='>'?m>0:o=='<='?m<=0:m>=0};
const S=(...a)=>{if(!a.length)E('#VALUE!');let s=0;for(let x of a){if(Array.isArray(x))for(let v of x){if(typeof v=='number')s=F(s+v)}else s=F(s+N(x))}return s};
const V=(...a)=>{let s=0,n=0;for(let x of a){if(Array.isArray(x))for(let v of x){if(typeof v=='number'){s=F(s+v);n++}}else{s=F(s+N(x));n++}}if(!n)E('#DIV/0!');return s/n};
const I=(...a)=>{let m=1/0,f=0;for(let x of a){if(Array.isArray(x))for(let v of x){if(typeof v=='number'){f=1;if(v<m)m=v}}else{let v=N(x);f=1;if(v<m)m=v}}return f?m:0};
const A=(...a)=>{let m=-1/0,f=0;for(let x of a){if(Array.isArray(x))for(let v of x){if(typeof v=='number'){f=1;if(v>m)m=v}}else{let v=N(x);f=1;if(v>m)m=v}}return f?m:0};
const C=(...a)=>{let n=0;for(let x of a)for(let f of(typeof x=='function'?[x]:x)){try{let v=f();if(typeof x=='function'?v!==undefined:typeof v=='number')try{N(v);n++}catch(e){}}catch(e){}}return n};
const J=(...a)=>{let s='';for(let x of a){if(Array.isArray(x))for(let v of x)s+=T(v);else s+=T(x)}return s};
const H=(t,n)=>{t=T(t);n=n===undefined?1:N(n);if(n<0)E('#VALUE!');return t.slice(0,n)};
const Q=(t,n)=>{t=T(t);n=n===undefined?1:N(n);if(n<0)E('#VALUE!');return n?t.slice(-n):''};
const U=t=>T(t).length;
const O=(y,m,d)=>{y=Math.trunc(N(y));if(y<1900||y>9999)E('#NUM!');let t=y*12+Math.trunc(N(m))-1,Y=Math.floor(t/12),q=new Date(0);q.setUTCFullYear(Y,t-Y*12,Math.trunc(N(d)));let s=(q-Date.UTC(1899,11,30))/864e5;if(!(s>=61)||s>2958465)E('#NUM!');return s};
const R=s=>{s=Math.floor(N(s));if(!(s>=61)||s>2958465)E('#NUM!');return new Date(Date.UTC(1899,11,30)+s*864e5)};
const Y=(v,b,t,s)=>{let r=-1;for(let k=0;k<b.length;k+=s){let c;try{c=b[k]()}catch(e){continue}if(c===undefined||typeof c!==typeof v)continue;let m=M(c,v);if(!t){if(!m)return k/s;continue}if(t>0?m>0:m<0)break;r=k/s}return r};
const K=(f,b,w,c,p)=>{let v=f();if(v===undefined)E('#N/A');if(Array.isArray(v))E('#VALUE!');if(!b)E('#VALUE!');c=Math.trunc(N(c()));p=L(p());if(c<1)E('#VALUE!');if(c>w)E('#REF!');let r=Y(v,b,p?1:0,w);if(r<0)E('#N/A');return b[r*w+c-1]()};
const X=(b,w,h,r,c)=>{if(!b)E('#VALUE!');if(c===undefined){if(h==1&&w>1){c=r;r=()=>1}else c=()=>1}r=Math.trunc(N(r()));c=Math.trunc(N(c()));if(r<1||c<1)E('#VALUE!');if(r>h||c>w)E('#REF!');return b[(r-1)*w+c-1]()};
const B=(f,b,w,h,t)=>{let v=f();if(v===undefined)E('#N/A');if(Array.isArray(v))E('#VALUE!');if(!b)E('#VALUE!');t=Math.sign(N(t()));if(w>1&&h>1)E('#N/A');let r=Y(v,b,t,1);if(r<0)E('#N/A');return r+1};
let s,i,y,z;
const sk=()=>{while(s[i]==' ')i++};
const nrm=r=>r.replace(/\$/g,'').toUpperCase();
const rng=(a,b)=>{let c1=a.charCodeAt(0),c2=b.charCodeAt(0),r1=+a.slice(1),r2=+b.slice(1),o=[],Z=z.charCodeAt(0),R=+z.slice(1);if((Z-c1)*(Z-c2)<=0&&(R-r1)*(R-r2)<=0)y=1;for(let r=Math.min(r1,r2);r<=Math.max(r1,r2);r++)for(let c=Math.min(c1,c2);c<=Math.max(c1,c2);c++)o.push('g("'+String.fromCharCode(c)+r+'")');return '['+o.join(',')+']'};
const th=x=>x.r==2?x.s.replace(/g\("/g,'()=>g("'):x.r==1?'[()=>'+x.s+']':0;
function pR(){sk();if(s[i]=='('){i++;let e=pC();sk();if(s[i]==')')i++;return{s:'('+e.s+')',r:0}}
if(s[i]=='"'){i++;let t='';while(i<s.length){if(s[i]=='"'){if(s[i+1]=='"'){t+='"';i+=2}else{i++;break}}else t+=s[i++]}return{s:JSON.stringify(t),r:0}}
let m=s.slice(i).match(/^\d+(\.\d*)?/);if(m){i+=m[0].length;return{s:m[0],r:0}}
m=s.slice(i).match(/^\$?[A-Za-z]\$?\d+/);if(m){i+=m[0].length;let a=nrm(m[0]);if(a==z)y=1;sk();if(s[i]==':'){i++;sk();let m2=s.slice(i).match(/^\$?[A-Za-z]\$?\d+/);i+=m2[0].length;let b=nrm(m2[0]);return{s:rng(a,b),r:2,w:Math.abs(b.charCodeAt(0)-a.charCodeAt(0))+1,h:Math.abs(b.slice(1)-a.slice(1))+1}}return{s:'g("'+a+'")',r:1,w:1,h:1}}
m=s.slice(i).match(/^[A-Za-z]+/);if(m){i+=m[0].length;let w=m[0].toUpperCase();if(w=='TRUE')return{s:'true',r:0};if(w=='FALSE')return{s:'false',r:0};sk();if(s[i]=='('){i++;let a=[];sk();if(s[i]!=')'){a.push(pC());sk();while(s[i]==','){i++;a.push(pC());sk()}}if(s[i]==')')i++;
if(w=='IF'){if(a.length<2||a.length>3)return{s:'E("#VALUE!")',r:0};return{s:'(L('+a[0].s+')?'+a[1].s+':'+(a[2]?a[2].s:'false')+')',r:0}}
if(w=='SUM')return{s:'S('+a.map(x=>x.r==1?'['+x.s+']':x.s).join(',')+')',r:0};
if(w=='AVERAGE')return{s:'V('+a.map(x=>x.r==1?'['+x.s+']':x.s).join(',')+')',r:0};
if(w=='MIN')return{s:'I('+a.map(x=>x.r==1?'['+x.s+']':x.s).join(',')+')',r:0};
if(w=='MAX')return{s:'A('+a.map(x=>x.r==1?'['+x.s+']':x.s).join(',')+')',r:0};
if(w=='COUNT')return{s:'C('+a.map(x=>x.r==2?x.s.replace(/g\("/g,'()=>g("'):x.r?'[()=>'+x.s+']':'()=>'+x.s).join(',')+')',r:0};
if(w=='CONCAT')return{s:'J('+a.map(x=>x.r==1?'['+x.s+']':x.s).join(',')+')',r:0};
if(w=='LEFT'){if(a.length<1||a.length>2)return{s:'E("#VALUE!")',r:0};return{s:'H('+a[0].s+(a[1]?','+a[1].s:'')+')',r:0}}
if(w=='RIGHT'){if(a.length<1||a.length>2)return{s:'E("#VALUE!")',r:0};return{s:'Q('+a[0].s+(a[1]?','+a[1].s:'')+')',r:0}}
if(w=='LEN'){if(a.length!=1)return{s:'E("#VALUE!")',r:0};return{s:'U('+a[0].s+')',r:0}}
if(w=='DATE'){if(a.length!=3)return{s:'E("#VALUE!")',r:0};return{s:'O('+a[0].s+','+a[1].s+','+a[2].s+')',r:0}}
if(w=='YEAR'){if(a.length!=1)return{s:'E("#VALUE!")',r:0};return{s:'R('+a[0].s+').getUTCFullYear()',r:0}}
if(w=='MONTH'){if(a.length!=1)return{s:'E("#VALUE!")',r:0};return{s:'R('+a[0].s+').getUTCMonth()+1',r:0}}
if(w=='DAY'){if(a.length!=1)return{s:'E("#VALUE!")',r:0};return{s:'R('+a[0].s+').getUTCDate()',r:0}}
if(w=='VLOOKUP'){if(a.length<3||a.length>4)return{s:'E("#VALUE!")',r:0};return{s:'K(()=>'+(a[0].r==2?'E("#VALUE!")':'('+a[0].s+')')+','+th(a[1])+','+(a[1].w||1)+',()=>('+a[2].s+'),()=>('+(a[3]?a[3].s:'true')+'))',r:0}}
if(w=='INDEX'){if(a.length<2||a.length>3)return{s:'E("#VALUE!")',r:0};return{s:'X('+th(a[0])+','+(a[0].w||1)+','+(a[0].h||1)+',()=>('+a[1].s+')'+(a[2]?',()=>('+a[2].s+')':'')+')',r:0}}
if(w=='MATCH'){if(a.length<2||a.length>3)return{s:'E("#VALUE!")',r:0};return{s:'B(()=>'+(a[0].r==2?'E("#VALUE!")':'('+a[0].s+')')+','+th(a[1])+','+(a[1].w||1)+','+(a[1].h||1)+',()=>('+(a[2]?a[2].s:'1')+'))',r:0}}
return{s:'E("#NAME?")',r:0}}return{s:'E("#NAME?")',r:0}}
return{s:'E("#VALUE!")',r:0}}
function pF(){let p=pR();sk();while(s[i]=='%'){i++;p={s:'(N('+p.s+')/100)',r:0};sk()}return p}
function pU(){sk();if(s[i]=='-'){i++;let o=pF();return{s:'G('+o.s+')',r:0}}if(s[i]=='+'){i++;return pF()}return pF()}
function pP(){let l=pU();sk();while(s[i]=='^'){i++;let r=pU();l={s:'W('+l.s+','+r.s+')',r:0};sk()}return l}
function pM(){let l=pP();sk();while(s[i]=='*'||s[i]=='/'){let o=s[i++];let r=pP();l={s:o=='*'?('F(N('+l.s+')*N('+r.s+'))'):('D('+l.s+','+r.s+')'),r:0};sk()}return l}
function pA(){let l=pM();sk();while(s[i]=='+'||s[i]=='-'){let o=s[i++];let r=pM();l={s:o=='+'?('F(N('+l.s+')+N('+r.s+'))'):('F(N('+l.s+')-N('+r.s+'))'),r:0};sk()}return l}
function pK(){let l=pA();sk();while(s[i]=='&'){i++;let r=pA();l={s:'(T('+l.s+')+T('+r.s+'))',r:0};sk()}return l}
function pC(){let l=pK();sk();for(;;){let o=null;for(let q of['<>','<=','>=','=','<','>'])if(s.startsWith(q,i)){o=q;break}if(!o)break;i+=o.length;let r=pK();l={s:"P("+l.s+","+r.s+",'"+o+"')",r:0};sk()}return l}
const comp=f=>{if(!f.trim())return()=>E('#VALUE!');s=f;i=0;y=0;let c=pC().s;return y?()=>E('#CIRC!'):new Function('g','N','T','L','F','D','W','G','P','S','V','I','A','C','J','H','Q','U','Y','K','X','B','O','R','E','return('+c+')')};
const inp=process.env.MAKEFUN_INPUT_DIR||'/input',out=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const fmt=v=>v===undefined?'0':typeof v=='number'?String(v===0?0:v):typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE';
for(let id of fs.readdirSync(inp).sort()){
let cells=new Map(),fns=new Map(),mv=new Map(),me=new Map(),busy=new Set(),ord=[];
for(let ln of fs.readFileSync(inp+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let t=ln.indexOf('\t'),ref=ln.slice(0,t),ct=ln.slice(t+1);
if(ct[0]=='='){cells.set(ref,{t:'f'});ord.push(ref);z=ref;fns.set(ref,comp(ct.slice(1)))}
else if(ct[0]=="'")cells.set(ref,{t:'v',v:ct.slice(1)});
else if(ct=='TRUE')cells.set(ref,{t:'v',v:true});
else if(ct=='FALSE')cells.set(ref,{t:'v',v:false});
else if(/^-?\d+(\.\d*)?$/.test(ct))cells.set(ref,{t:'v',v:Number(ct)});
else cells.set(ref,{t:'v',v:ct})}
function g(ref){if(me.has(ref))E(me.get(ref));if(mv.has(ref))return mv.get(ref);let c=cells.get(ref);if(!c)return undefined;if(c.t!='f')return c.v;if(busy.has(ref))E('#CIRC!');busy.add(ref);try{let v=fns.get(ref)(g,N,T,L,F,D,W,G,P,S,V,I,A,C,J,H,Q,U,Y,K,X,B,O,R,E);mv.set(ref,v);return v}catch(e){let k=typeof e=='string'?e:'#VALUE!';me.set(ref,k);E(k)}finally{busy.delete(ref)}}
let lines=[];for(let ref of ord){try{lines.push(ref+'\t'+fmt(g(ref)))}catch(e){lines.push(ref+'\t'+(typeof e=='string'?e:'#VALUE!'))}}
fs.mkdirSync(out+'/'+id,{recursive:true});fs.writeFileSync(out+'/'+id+'/values.txt',lines.length?lines.join('\n')+'\n':'')}
