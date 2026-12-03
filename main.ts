import*as O from'fs';
let [V,Y,NA,D,R,M,C]='VALUE! NUM! N/A DIV/0! REF! NAME? CIRC!'.split(' ').map(c=>({e:'#'+c})),
T=v=>{if(v?.e)throw v;return v},NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%)?\s*$/,
N=v=>typeof v=='number'?v:v==null?0:v===!!v?+v:(m=NR.exec(v))?+m[1]/(m[2]?100:1):T(V),
S=v=>v?.e?T(v):v===''+v?v:v==null?'':v===!!v?v?'TRUE':'FALSE':''+(+v.toPrecision(15)),
B=v=>v===!!v?v:v==null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:T(V),
I=n=>Math.trunc(N(ev(n))),h=x=>isFinite(x)?x:T(Y),
RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy,
q=o=>P[i]?.[5]==o,
bin=(n,o,a=n())=>{while(o.includes(P[i]?.[5]))a=[P[i++][5],a,n()];return a},
pc=s=>[s.charCodeAt()&31,+s.slice(1)],
prim=()=>{let t=P[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){let[a,b]=t[3].replace(/\$/g,'').split(':').map(pc);return L[L.length]=['r',...a,...b||a,!b]}
if(t[4]){let w=t[4].toUpperCase();
if(q('(')){let A=[];for(i++;P[i]&&!q(')');q(',')&&i++)A.push(cmp());return['f',w,A,i++]}
return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['f','',[]]}
return[cmp(),i++][0]},
un=()=>q('-')||q('+')?['u',P[i++][5],un()]:prim(),
pct=(a=un())=>{for(;q('%');i++)a=['%',a];return a},
cmp=()=>bin(()=>bin(()=>bin(()=>bin(()=>bin(pct,'^'),'*/'),'+-'),'&'),'<=<>='),
m,P,i,H,F,L,
get=k=>{let x=H[k];if(!x)return null;if('v'in x)return x.v;try{return x.v=ev(x.f)??0}catch(e){return x.v=e}},
cls=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(r*32+c));return o},
rk=v=>('ns'.indexOf((typeof v)[0])+3)%3,z=[0,'',false],
j=(a,b)=>{
a??=z[rk(b)];b??=z[rk(a)];
let x=rk(a),y=rk(b);
if(x!=y)return x<y?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0},
ev=n=>{
let k=n[0];
if(k=='l')return n[1];
if(k=='r')return n[5]?T(get(n[2]*32+n[1])):T(V);
if(k=='u'){if(n[1]=='+')return ev(n[2]);return 0-N(ev(n[2]))}
if(k=='%')return N(ev(n[1]))/100;
if(k=='f'){let F=FN[n[1]];return F?F(n[2]):T(M)}
let a=ev(n[1]),b=ev(n[2]);
if(k=='&')return S(a)+S(b);
if('<=>'.includes(k[0]))return k.includes('<=>'[j(a,b)+1]);
let x=N(a),y=N(b);
return h(k=='+'?x+y:k=='-'?x-y:k=='*'?x*y:k=='/'?y?x/y:T(D):x||y>0?Math.pow(x,y):T(y?D:Y))},
G=A=>A.flatMap(a=>a[0]=='r'?cls(a).filter(v=>typeof T(v)=='number'):[N(ev(a))]),
lk=(v,L,t)=>{let f=-1;L.some((x,k)=>{if(typeof x!=typeof v)return;let o=j(x,v);return t?o*t>0||(f=k,0):!o&&(f=k,1)});return f},
dt=k=>A=>{let n=Math.floor(N(ev(A[0])));if(n<61||n>2958465)throw Y;return +new Date((n-25569)*864e5).toISOString().split(/\D/)[k]},
ag=f=>(A,x=G(A))=>x.length?f(...x):0,
W=l=>(A,t=S(ev(A[0])),n=A[1]?I(A[1]):1)=>n<0?T(V):l?t.slice(0,n):n?t.slice(-n):'',
kv=(A,v=ev(A[0]))=>v==null?T(NA):A[1][0]!='r'?T(V):v,
FN={
SUM:(A,x=G(A))=>h(x.reduce((p,c)=>p+c,0)),
AVERAGE:(A,x=G(A))=>x.length?h(x.reduce((p,c)=>p+c,0)/x.length):T(D),
MIN:ag(Math.min),MAX:ag(Math.max),
COUNT:A=>{let n=0;for(let a of A)if(a[0]=='r')n+=cls(a).filter(v=>typeof v=='number').length;else try{let v=ev(a);N(v);v!=null&&n++}catch{}return n},
IF:A=>B(ev(A[0]))?ev(A[1]):A[2]?ev(A[2]):false,
VLOOKUP:(A,v=kv(A),q=A[1],c=I(A[2]),p=A[3]?+B(ev(A[3])):1)=>{if(c<1)throw V;if(q[1]+c-1>q[3])throw R;let k=lk(v,cls(['r',q[1],q[2],q[1],q[4]]),p);return k<0?T(NA):T(get((q[2]+k)*32+q[1]+c-1))},
INDEX:(A,q=A[0],r=q[0]=='r'?I(A[1]):T(V),c=A[2]?I(A[2]):1)=>{if(!A[2]&&q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)throw V;if(q[2]+r-1>q[4]||q[1]+c-1>q[3])throw R;return T(get((q[2]+r-1)*32+q[1]+c-1))},
MATCH:(A,v=kv(A),q=A[1],t=A[2]?Math.sign(I(A[2])):1)=>{if(q[2]!=q[4]&&q[3]!=q[1])throw NA;let k=lk(v,cls(q),t);return k<0?T(NA):k+1},
CONCAT:A=>A.map(a=>(a[0]=='r'?cls(a):[ev(a)]).map(S).join('')).join(''),
LEFT:W(1),RIGHT:W(0),
LEN:A=>S(ev(A[0])).length,
DATE:(A,y=I(A[0]),o=I(A[1]),d=I(A[2]))=>{if(y<1900||y>9999)throw Y;let s=Date.UTC(y,o-1,d)/864e5+25569;return s>=61&&s<=2958465?s:T(Y)},
YEAR:dt(0),MONTH:dt(1),DAY:dt(2)},
deps=k=>F.filter(j=>H[k].L?.some(q=>(j&31)>=q[1]&&(j&31)<=q[3]&&j>>5>=q[2]&&j>>5<=q[4])),
fmt=v=>v?.e?v.e:v===!!v?S(v):v===''+v?JSON.stringify(v):''+(v||0),
{MAKEFUN_INPUT_DIR:J='/input',MAKEFUN_OUTPUT_DIR:K='/output'}=process.env;
for(let id of O.readdirSync(J).sort()){
H=[];F=[];
for(let l of (O.readFileSync(J+'/'+id+'/workbook.txt')+'').split('\n')){
if(!l)continue;
let [r,s]=l.split('\t'),k=r.slice(1)*32+(r.charCodeAt()&31);
if(s[0]=='='){L=[];P=[...s.matchAll(RX)];i=1;H[k]={f:cmp(),L};F.push(k)}
else H[k]={v:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}}
let D={};
for(let k of F)D[k]=deps(k);
for(let k of F)for(let st=[...D[k]],s=[];st.length;){let y=st.pop();if(y==k){H[k].v=C;break}s.includes(y)||s.push(y)&&st.push(...D[y])}
let u='';
for(let k of F)u+=String.fromCharCode(64+(k&31))+(k>>5)+'\t'+fmt(get(k))+'\n';
let o=K+'/'+id;
O.mkdirSync(o,{recursive:true});
O.writeFileSync(o+'/values.txt',u)}
