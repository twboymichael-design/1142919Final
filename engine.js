// 九路圍棋引擎 + MCTS（主頁面與 Web Worker 共用）
const NB=[],DG=[];let KO=-1,NC=0,RT=null;
for(let i=0;i<81;i++){const x=i%9,y=i/9|0,f=a=>a.filter(([p,q])=>p>=0&&q>=0&&p<9&&q<9).map(([p,q])=>q*9+p);
NB.push(f([[x,y-1],[x,y+1],[x-1,y],[x+1,y]]));DG.push(f([[x-1,y-1],[x+1,y-1],[x-1,y+1],[x+1,y+1]]))}
const SM=new Int32Array(81);let SC=0;
function gp(b,i){const c=b[i],st=[i];let l=0;SC+=2;SM[i]=SC;
for(let k=0;k<st.length;k++)for(const j of NB[st[k]]){if(!b[j]){if(SM[j]!=SC+1){SM[j]=SC+1;l++}}else if(b[j]==c&&SM[j]!=SC){SM[j]=SC;st.push(j)}}return[st,l]}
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
function ro(b,c,ko){let ps=0;for(let n=0;n<150&&ps<2;n++){const e=[];for(let i=0;i<81;i++)if(!b[i]&&i!=ko)e.push(i);let ok=0;
while(e.length){const k=Math.random()*e.length|0,i=e[k];e[k]=e[e.length-1];e.pop();if(eye(b,i,c))continue;if(mv(b,i,c)){ko=KO;ok=1;break}}
if(ok)ps=0;else{ps++;ko=-1}c=3-c}return ar(b)}
function lg(b,c,ko){const r=[];for(let i=0;i<81;i++)if(!b[i]&&i!=ko&&!eye(b,i,c)){if(NB[i].some(j=>!b[j])||mv(b.slice(),i,c))r.push(i)}return r}
function nd(b,c,ko,m,p){NC++;const u=lg(b,c,ko);for(let i=u.length;i>1;){const j=Math.random()*i--|0;[u[i],u[j]]=[u[j],u[i]]}
return{b,c,ko,m,p,ch:[],un:u,w:0,n:0}}
function it(){if(!RT)return;let n=RT;
while(!n.un.length&&n.ch.length){let bs=null,bv=-1;const l=Math.log(n.n+1);
for(const k of n.ch){const v=k.w/k.n+1.1*Math.sqrt(l/k.n);if(v>bv){bv=v;bs=k}}n=bs}
if(n.un.length){const m=n.un.pop(),b=n.b.slice();mv(b,m,n.c);const k=nd(b,3-n.c,KO,m,n);n.ch.push(k);n=k}
const r=ro(n.b.slice(),n.c,n.ko),w=r[0]-r[1]-7.5>0?1:2;
for(let x=n;x;x=x.p){x.n++;if(w==3-x.c)x.w++}}
// ---- Worker：玩家思考時電腦就持續搜尋（樹重用）----
if(typeof document=='undefined'){
onmessage=e=>{const d=e.data;
if(d.t=='set'){RT=nd(Int8Array.from(d.b),d.c,d.ko,-1,null);NC=0}
else if(d.t=='adv'){let k=RT&&RT.ch.find(x=>x.m==d.m);
if(!k||k.b.join('')!=d.b.join(''))k=nd(Int8Array.from(d.b),d.c,d.ko,d.m,null);k.p=null;RT=k;NC=0}
else if(d.t=='get')postMessage(RT?RT.ch.slice().sort((a,b)=>b.n-a.n).map(k=>[k.m,k.n,k.w]):[])};
(function p(){if(RT&&NC<3e5){const t=Date.now();while(Date.now()-t<25)it()}setTimeout(p,0)})()}
