const fs=require('fs');
const E=c=>{throw c};
const N=v=>{if(v===undefined)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(typeof v=='string'){let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1);if(/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s))return p?+s/100:+s}E('#VALUE!')};
const T=v=>v===undefined?'':typeof v=='string'?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const L=v=>typeof v=='boolean'?v:typeof v=='number'?v!==0:v===undefined?false:typeof v=='string'?(v.toLowerCase()=='true'?true:v.toLowerCase()=='false'?false:E('#VALUE!')):E('#VALUE!');
const F=x=>isFinite(x)?x:E('#NUM!');
const D=(a,b)=>F(N(a)/(b=N(b),b===0?E('#DIV/0!'):b));
const W=(a,b)=>{a=N(a);b=N(b);if(a===0)(b===0?E('#NUM!'):b<0?E('#DIV/0!'):0);let r=a**b;return isNaN(r)?E('#NUM!'):F(r)};
const G=a=>-N(a)||0;
const M=(a,b)=>{let u=(x,y)=>x===undefined?(y===undefined?0:typeof y=='number'?0:typeof y=='string'?'':false):x;a=u(a,b);b=u(b,a);if(typeof a==typeof b){if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}let r=v=>typeof v=='number'?0:typeof v=='string'?1:2;return r(a)<r(b)?-1:1};
const P=(a,b,o)=>{let m=M(a,b);return{'=':m==0,'<>':m!=0,'<':m<0,'>':m>0,'<=':m<=0,'>=':m>=0}[o]};
const q=(a,f)=>{for(let x of a)if(Array.isArray(x))for(let v of x)f(v);else f(N(x))};
const S=(...a)=>{if(!a.length)E('#VALUE!');let s=0;q(a,v=>{if(typeof v=='number')s=F(s+v)});return s};
const V=(...a)=>{let s=0,n=0;q(a,v=>{if(typeof v=='number'){s=F(s+v);n++}});if(!n)E('#DIV/0!');return s/n};
const I=(...a)=>{let m=1/0,f=0;q(a,v=>{if(typeof v=='number'){f=1;if(v<m)m=v}});return f?m:0};
const A=(...a)=>{let m=-1/0,f=0;q(a,v=>{if(typeof v=='number'){f=1;if(v>m)m=v}});return f?m:0};
const C=(...a)=>{let n=0;for(let x of a)for(let f of(typeof x=='function'?[x]:x))try{let v=f();if(typeof x=='function'?v!==undefined:typeof v=='number')N(v),n++}catch(e){}return n};
const J=(...a)=>{let s='';for(let x of a)if(Array.isArray(x))for(let v of x)s+=T(v);else s+=T(x);return s};
const H=(t,n)=>{t=T(t);n=n===undefined?1:N(n);return n<0?E('#VALUE!'):t.slice(0,n)};
const Q=(t,n)=>{t=T(t);n=n===undefined?1:N(n);return n<0?E('#VALUE!'):n?t.slice(-n):''};
const U=t=>T(t).length;
const O=(y,m,d)=>{y=Math.trunc(N(y));if(y<1900||y>9999)E('#NUM!');let t=y*12+Math.trunc(N(m))-1,Y=Math.floor(t/12),s=(Date.UTC(Y,t-Y*12,Math.trunc(N(d)))-Date.UTC(1899,11,30))/864e5;if(!(s>=61)||s>2958465)E('#NUM!');return s};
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
let u=x=>x.r==1?'['+x.s+']':x.s,v=x=>x.r==2?x.s.replace(/g\("/g,'()=>g("'):x.r?'[()=>'+x.s+']':'()=>'+x.s,m={SUM:'S',AVERAGE:'V',MIN:'I',MAX:'A',CONCAT:'J'},k={IF:a=>a.length<2||a.length>3?'E("#VALUE!")':'(L('+a[0].s+')?'+a[1].s+':'+(a[2]?a[2].s:'false')+')',COUNT:a=>'C('+a.map(v).join(',')+')',LEFT:a=>a.length<1||a.length>2?'E("#VALUE!")':'H('+a[0].s+(a[1]?','+a[1].s:'')+')',RIGHT:a=>a.length<1||a.length>2?'E("#VALUE!")':'Q('+a[0].s+(a[1]?','+a[1].s:'')+')',LEN:a=>a.length!=1?'E("#VALUE!")':'U('+a[0].s+')',DATE:a=>a.length!=3?'E("#VALUE!")':'O('+a[0].s+','+a[1].s+','+a[2].s+')',YEAR:a=>a.length!=1?'E("#VALUE!")':'R('+a[0].s+').getUTCFullYear()',MONTH:a=>a.length!=1?'E("#VALUE!")':'R('+a[0].s+').getUTCMonth()+1',DAY:a=>a.length!=1?'E("#VALUE!")':'R('+a[0].s+').getUTCDate()',VLOOKUP:a=>a.length<3||a.length>4?'E("#VALUE!")':'K(()=>'+(a[0].r==2?'E("#VALUE!")':'('+a[0].s+')')+','+th(a[1])+','+(a[1].w||1)+',()=>('+a[2].s+'),()=>('+(a[3]?a[3].s:'true')+'))',INDEX:a=>a.length<2||a.length>3?'E("#VALUE!")':'X('+th(a[0])+','+(a[0].w||1)+','+(a[0].h||1)+',()=>('+a[1].s+')'+(a[2]?',()=>('+a[2].s+')':'')+')',MATCH:a=>a.length<2||a.length>3?'E("#VALUE!")':'B(()=>'+(a[0].r==2?'E("#VALUE!")':'('+a[0].s+')')+','+th(a[1])+','+(a[1].w||1)+','+(a[1].h||1)+',()=>('+(a[2]?a[2].s:'1')+'))'};let d=k[w]||(m[w]?a=>m[w]+'('+a.map(u).join(',')+')':0);return{s:d?d(a):'E("#NAME?")',r:0}
return{s:'E("#NAME?")',r:0}}return{s:'E("#NAME?")',r:0}}
return{s:'E("#VALUE!")',r:0}}
function pC(n){n=n||0;let l;if(n==6){l=pR();sk();while(s[i]=='%'){i++;l={s:'(N('+l.s+')/100)',r:0};sk()}return l}if(n==5){sk();if(s[i]=='-'){i++;let o=pC(6);return{s:'G('+o.s+')',r:0}}if(s[i]=='+'){i++;return pC(6)}return pC(6)}l=pC(n+1);sk();if(n==4)while(s[i]=='^'){i++;let r=pC(5);l={s:'W('+l.s+','+r.s+')',r:0};sk()}else if(n==3)while(s[i]=='*'||s[i]=='/'){let o=s[i++];let r=pC(4);l={s:o=='*'?('F(N('+l.s+')*N('+r.s+'))'):('D('+l.s+','+r.s+')'),r:0};sk()}else if(n==2)while(s[i]=='+'||s[i]=='-'){let o=s[i++];let r=pC(3);l={s:o=='+'?('F(N('+l.s+')+N('+r.s+'))'):('F(N('+l.s+')-N('+r.s+'))'),r:0};sk()}else if(n==1)while(s[i]=='&'){i++;let r=pC(2);l={s:'(T('+l.s+')+T('+r.s+'))',r:0};sk()}else for(;;){let o=null;for(let q of['<>','<=','>=','=','<','>'])if(s.startsWith(q,i)){o=q;break}if(!o)break;i+=o.length;let r=pC(1);l={s:"P("+l.s+","+r.s+",'"+o+"')",r:0};sk()}return l}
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
