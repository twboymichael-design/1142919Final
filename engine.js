// 九路圍棋引擎 + MCTS（主頁面與 Web Worker 共用）
const NB=[],DG=[];let KO=-1,NC=0,RT=null;
for(let i=0;i<81;i++){const x=i%9,y=i/9|0,f=a=>a.filter(([p,q])=>p>=0&&q>=0&&p<9&&q<9).map(([p,q])=>q*9+p);
NB.push(f([[x,y-1],[x,y+1],[x-1,y],[x+1,y]]));DG.push(f([[x-1,y-1],[x+1,y-1],[x-1,y+1],[x+1,y+1]]))}
const SM=new Int32Array(81);let SC=0;
function gp(b,i){const c=b[i],st=[i];let l=0,ll=-1;SC+=2;SM[i]=SC;
for(let k=0;k<st.length;k++)for(const j of NB[st[k]]){if(!b[j]){if(SM[j]!=SC+1){SM[j]=SC+1;l++;ll=j}}else if(b[j]==c&&SM[j]!=SC){SM[j]=SC;st.push(j)}}return[st,l,ll]}
// 落子：成功回傳被提子陣列，自殺回傳 null
function mv(b,i,c){b[i]=c;const o=3-c,cap=[];
for(const j of NB[i])if(b[j]==o){const[s,l]=gp(b,j);if(!l)for(const k of s){b[k]=0;cap.push(k)}}
if(!cap.length&&!gp(b,i)[1]){b[i]=0;return null}
KO=-1;if(cap.length==1){const[s,l]=gp(b,i);if(s.length==1&&l==1)KO=cap[0]}return cap}
function eye(b,i,c){if(!NB[i].every(j=>b[j]==c))return false;
return DG[i].filter(j=>b[j]==3-c).length<(DG[i].length==4?2:1)}
// 數子法：回傳 [黑點, 白點, 歸屬陣列]
function ar(b){const s=[0,0,0],o=new Int8Array(81),sn=new Uint8Array(81);
for(let i=0;i<81;i++){if(b[i]){s[b[i]]++;o[i]=b[i]}else if(!sn[i]){const st=[i],bd=new Set();sn[i]=1;
for(let k=0;k<st.length;k++)for(const j of NB[st[k]]){if(b[j])bd.add(b[j]);else if(!sn[j]){sn[j]=1;st.push(j)}}
if(bd.size==1){const c=[...bd][0];s[c]+=st.length;for(const j of st)o[j]=c}}}return[s[1],s[2],o]}
function heur(b,c,ko,last){if(last<0||Math.random()>.92)return -1;const cs=[];
for(const j of [...NB[last],last]){const q=b[j];if(!q)continue;const[g,l,ll]=gp(b,j);
if(l==1&&ll!=ko){if(q!=c)cs.push(ll);else{const t=b.slice();if(mv(t,ll,c)&&gp(t,ll)[1]>1)cs.push(ll)}}}
return cs.length?cs[Math.random()*cs.length|0]:-1}
function ro(b,c,ko,rec){let ps=0,last=-1;for(let n=0;n<150&&ps<2;n++){let md=-1;
const h=heur(b,c,ko,last);if(h>=0&&mv(b,h,c))md=h;
if(md<0){const e=[];for(let i=0;i<81;i++)if(!b[i]&&i!=ko)e.push(i);
while(e.length){const k=Math.random()*e.length|0,i=e[k];e[k]=e[e.length-1];e.pop();if(eye(b,i,c))continue;if(mv(b,i,c)){md=i;break}}}
if(md>=0){ko=KO;last=md;ps=0;if(rec)rec[c][md]=1}else{ko=-1;last=-1;ps++}c=3-c}return ar(b)}
function lg(b,c,ko){const r=[];for(let i=0;i<81;i++)if(!b[i]&&i!=ko&&!eye(b,i,c)){if(NB[i].some(j=>!b[j])||mv(b.slice(),i,c))r.push(i)}return r}
function nd(b,c,ko,m,p){NC++;const u=lg(b,c,ko);for(let i=u.length;i>1;){const j=Math.random()*i--|0;[u[i],u[j]]=[u[j],u[i]]}
return{b,c,ko,m,p,ch:[],un:u,w:0,n:0,rw:0,rn:0}}
const AM=[null,new Uint8Array(81),new Uint8Array(81)];
function it(){if(!RT)return;let n=RT;
while(!n.un.length&&n.ch.length){let bs=null,bv=-9;const l=Math.log(n.n+1);
for(const k of n.ch){const be=Math.sqrt(400/(3*k.n+400)),v=(1-be)*k.w/k.n+be*(k.rn?k.rw/k.rn:.5)+.12*Math.sqrt(l/k.n);if(v>bv){bv=v;bs=k}}n=bs}
if(n.un.length){const m=n.un.pop(),b=n.b.slice();mv(b,m,n.c);const k=nd(b,3-n.c,KO,m,n);n.ch.push(k);n=k}
AM[1].fill(0);AM[2].fill(0);const r=ro(n.b.slice(),n.c,n.ko,AM),w=r[0]-r[1]-6.5>0?1:2;
for(let x=n;x;x=x.p){if(x.m>=0)AM[3-x.c][x.m]=1;x.n++;if(w==3-x.c)x.w++;const p=x.p;
if(p)for(const s of p.ch)if(AM[p.c][s.m]){s.rn++;if(w==p.c)s.rw++}}}
// ---- Worker：玩家思考時電腦就持續搜尋（樹重用）----
if(typeof document=='undefined'){
onmessage=e=>{const d=e.data;
if(d.t=='set'){RT=nd(Int8Array.from(d.b),d.c,d.ko,-1,null);NC=0}
else if(d.t=='adv'){let k=RT&&RT.ch.find(x=>x.m==d.m);
if(!k||k.b.join('')!=d.b.join(''))k=nd(Int8Array.from(d.b),d.c,d.ko,d.m,null);k.p=null;RT=k;NC=0}
else if(d.t=='get')postMessage(RT?RT.ch.slice().sort((a,b)=>b.n-a.n).map(k=>[k.m,k.n,k.w]):[])};
(function p(){if(RT&&NC<3e5){const t=Date.now();while(Date.now()-t<25)it()}setTimeout(p,0)})()}
