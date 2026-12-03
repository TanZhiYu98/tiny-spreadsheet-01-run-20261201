import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const E=c=>({e:c}),V=E('#VALUE!'),Y=E('#NUM!'),NA=E('#N/A'),D=E('#DIV/0!'),R=E('#REF!'),M=E('#NAME?'),C=E('#CIRC!');
const T=v=>{if(v?.e)throw v;return v},NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%)?\s*$/,
N=v=>typeof v=='number'?v:v==null?0:typeof v=='boolean'?+v:(m=NR.exec(v))?+m[1]/(m[2]?100:1):T(V),
S=v=>v?.e?T(v):typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15)),
B=v=>typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:T(V),
I=v=>Math.trunc(N(v)),fin=x=>isFinite(x)?x:T(Y);
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tok=s=>{let t=[],x;RX.lastIndex=0;while(x=RX.exec(s))t.push(x);return t},
q=o=>P[i]&&P[i][5]==o,
bin=(n,o)=>{let a=n();while(P[i]&&o.includes(P[i][5])){let k=P[i++][5];a=[k,a,n()]}return a},
pc=s=>[s.charCodeAt(0)&31,+s.slice(1)];
function prim(){let t=P[i++];
 if(t[1])return['l',+t[1]];
 if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];
 if(t[3]){let p=t[3].replace(/\$/g,'').split(':'),a=pc(p[0]),b=p[1]?pc(p[1]):a;return['r',a[0],a[1],b[0],b[1],!p[1]]}
 if(t[4]){let w=t[4].toUpperCase();
  if(q('(')){i++;let A=[];while(P[i]&&P[i][5]!=')'){A.push(cmp());if(q(','))i++}i++;return['f',w,A]}
  if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];
  return['f','',[]]}
 let e=cmp();i++;return e}
function un(){if(q('-')||q('+')){let o=P[i++][5];return['u',o,un()]}return prim()}
function pct(){let a=un();while(q('%')){i++;a=['%',a]}return a}
const cmp=()=>bin(()=>bin(()=>bin(()=>bin(()=>bin(pct,'^'),'*/'),'+-'),'&'),'=<> <> <= >='),
parse=s=>{P=tok(s);i=0;return cmp()};
let m,P,i,cells,fk;
function get(k){let x=cells[k];if(!x)return null;if('v'in x)return x.v;try{return x.v=ev(x.f)??0}catch(e){return x.v=e}}
function cls(q){let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(r*32+c));return o}
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,z=[0,'',false];
function cmpv(a,b){
 if(a==null)a=z[rk(b)];
 if(b==null)b=z[rk(a)];
 let x=rk(a),y=rk(b);
 if(x!=y)return x<y?-1:1;
 if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}
 return a<b?-1:a>b?1:0}
function ev(n){
 let k=n[0];
 if(k=='l')return n[1];
 if(k=='r')return n[5]?T(get(n[2]*32+n[1])):T(V);
 if(k=='u'){if(n[1]=='+')return ev(n[2]);return 0-N(ev(n[2]))}
 if(k=='%')return N(ev(n[1]))/100;
 if(k=='f'){let F=FN[n[1]];return F?F(n[2]):T(M)}
 let a=ev(n[1]),b=ev(n[2]);
 if(k=='&')return S(a)+S(b);
 if('<=>'.includes(k[0])){let o=cmpv(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[k]}
 let x=N(a),y=N(b);
 if(k=='+'||k=='-'||k=='*')return fin(k=='+'?x+y:k=='-'?x-y:x*y);
 if(k=='/')return y==0?T(D):fin(x/y);
 if(x==0&&y==0)return T(Y);
 if(x==0&&y<0)return T(D);
 let p=Math.pow(x,y);return isNaN(p)?T(Y):fin(p)}
function nums(A){let o=[];for(let a of A){if(a[0]=='r'){for(let v of cls(a)){if(v?.e)throw v;if(typeof v=='number')o.push(v)}}else o.push(N(ev(a)))}return o}
function lk(v,L,t){let f=-1,tv=typeof v;for(let k=0;k<L.length;k++){let x=L[k];if(typeof x!=tv)continue;let o=cmpv(x,v),m=t==0?o==0:t>0?o<=0:o>=0;if(m){if(t==0)return k;f=k}else if(t!=0)break}return f}
function dt(A,k){let n=Math.floor(N(ev(A[0])));if(n<61||n>2958465)throw Y;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ag(A,f){return f(nums(A))}
function side(A,l){let t=S(ev(A[0]));let n=A[1]?I(ev(A[1])):1;if(n<0)throw V;return l?t.slice(0,n):n?t.slice(-n):''}
const FN={
 SUM:A=>ag(A,x=>fin(x.reduce((p,c)=>p+c,0))),
 AVERAGE:A=>ag(A,x=>x.length?fin(x.reduce((p,c)=>p+c,0)/x.length):T(D)),
 MIN:A=>ag(A,x=>x.length?Math.min(...x):0),
 MAX:A=>ag(A,x=>x.length?Math.max(...x):0),
 COUNT:A=>{let n=0;for(let a of A){if(a[0]=='r'){for(let v of cls(a))if(typeof v=='number')n++}else{let v;try{v=ev(a)}catch(e){continue}if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&NR.test(v)))n++}}return n},
 IF:A=>{let c=B(ev(A[0]));return c?ev(A[1]):A[2]?ev(A[2]):false},
 VLOOKUP:A=>{let v=ev(A[0]);if(v==null)throw NA;if(A[1][0]!='r')throw V;let c=I(ev(A[2]));let p=A[3]?B(ev(A[3])):true;if(c<1)throw V;let q=A[1];if(c>q[3]-q[1]+1)throw R;let k=lk(v,cls(['r',q[1],q[2],q[1],q[4],false]),p?1:0);return k<0?T(NA):T(get((q[2]+k)*32+q[1]+c-1))},
 INDEX:A=>{if(A[0][0]!='r')throw V;let q=A[0],r=I(ev(A[1]));let c=A[2]?I(ev(A[2])):1;if(!A[2]&&q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)throw V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw R;return T(get((q[2]+r-1)*32+q[1]+c-1))},
 MATCH:A=>{let v=ev(A[0]);if(v==null)throw NA;if(A[1][0]!='r')throw V;let t=1;if(A[2]){t=I(ev(A[2]));t=Math.sign(t)}let q=A[1];if(q[2]!=q[4]&&q[3]!=q[1])throw NA;let k=lk(v,cls(q),t);return k<0?T(NA):k+1},
 CONCAT:A=>{let s='';for(let a of A)for(let v of a[0]=='r'?cls(a):[ev(a)])s+=S(v);return s},
 LEFT:A=>side(A,1),RIGHT:A=>side(A,0),
 LEN:A=>S(ev(A[0])).length,
 DATE:A=>{let y=I(ev(A[0]));let o=I(ev(A[1]));let d=I(ev(A[2]));if(y<1900||y>9999)throw Y;let s=Date.UTC(y,o-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))throw Y;return s},
 YEAR:A=>dt(A,0),MONTH:A=>dt(A,1),DAY:A=>dt(A,2)};
function rects(n,o){if(!Array.isArray(n))return;if(n[0]=='r'){o.push(n);return}for(let x of n)rects(x,o)}
function deps(k){let rs=[];rects(cells[k].f,rs);let d=[];for(let j of fk){let c=j&31,r=j>>5;for(let q of rs)if(c>=q[1]&&c<=q[3]&&r>=q[2]&&r<=q[4]){d.push(j);break}}return d}
const fmt=v=>v?.e?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v||0);
const{MAKEFUN_INPUT_DIR:J='/input',MAKEFUN_OUTPUT_DIR:K='/output'}=process.env;
for(let id of readdirSync(J).sort()){
 let text=readFileSync(J+'/'+id+'/workbook.txt','utf8');
 cells=[];fk=[];
 for(let line of text.split('\n')){
  if(!line)continue;
  let p=line.split('\t'),ref=p[0],s=p[1],c=ref.charCodeAt(0)&31,r=+ref.slice(1),k=r*32+c;
  if(s[0]=='='){let f=parse(s.slice(1));cells[k]={f};fk.push(k)}
  else cells[k]={v:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}}
 let D={};
 for(let k of fk)D[k]=deps(k);
 for(let k of fk){let st=[...D[k]],s=[];while(st.length){let y=st.pop();if(y==k){cells[k].v=C;break}if(!s.includes(y)){s.push(y);st.push(...D[y])}}}
 let out='';
 for(let k of fk)out+=String.fromCharCode(64+(k&31))+(k>>5)+'\t'+fmt(get(k))+'\n';
 let o=K+'/'+id;
 mkdirSync(o,{recursive:true});
 writeFileSync(o+'/values.txt',out)}
