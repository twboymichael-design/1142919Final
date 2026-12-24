'use strict';
const $=s=>document.querySelector(s),sl=ms=>new Promise(r=>setTimeout(r,ms)),S=2.24,KM=6.5,PI=Math.PI;
/* ================= 音訊 ================= */
const AC=new(window.AudioContext||window.webkitAudioContext)(),V={m:.6,b:.8,s:.8};
const sb=AC.createGain(),dl=AC.createDelay(),fb=AC.createGain();
sb.connect(AC.destination);dl.delayTime.value=.3;fb.gain.value=.45;dl.connect(fb);fb.connect(dl);dl.connect(sb);
const sv=()=>sb.gain.value=V.m*V.s;sv();
function tn(f,t=0,d=1.4,v=.18,ty='sine'){const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t;o.type=ty;o.frequency.value=f;
g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.02);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(sb);g.connect(dl);o.start(n);o.stop(n+d)}
function ws(up){const l=AC.sampleRate*.6|0,bf=AC.createBuffer(1,l,AC.sampleRate),a=bf.getChannelData(0);for(let i=0;i<l;i++)a[i]=Math.random()*2-1;
const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),n=AC.currentTime;s.buffer=bf;f.type='bandpass';f.Q.value=2;
f.frequency.setValueAtTime(up?300:2000,n);f.frequency.exponentialRampToValueAtTime(up?2000:300,n+.5);g.gain.setValueAtTime(.25,n);g.gain.linearRampToValueAtTime(0,n+.6);
s.connect(f);f.connect(g);g.connect(sb);s.start()}
const SF={h:()=>{tn(1568,0,1.2,.1);tn(2349,.08,1.4,.07)},c:()=>{tn(784,0,1.6,.18);tn(1175,.05,1.6,.14);tn(1568,.1,1.8,.1)},
o:()=>ws(1),x:()=>ws(0),d:()=>{tn(196,0,.5,.3,'triangle');tn(98,0,.6,.3)}};
const sfx=k=>{AC.resume();SF[k]()};
// 取自影片的音效檔
const SB={},oe=new Audio().canPlayType('audio/ogg; codecs=vorbis')?'.ogg':'.mp3';
['eyeb','eyew','atkw','atkb','spike','nail','domb','domw'].forEach(n=>fetch('assets/sfx_'+n+oe).then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b)).then(d=>SB[n]=d).catch(()=>{}));
function sfxf(n,delay=0,g=1){setTimeout(()=>{const b=SB[n];if(!b)return;const s=AC.createBufferSource(),gn=AC.createGain();s.buffer=b;s.playbackRate.value=1+(Math.random()-.5)*.06;gn.gain.value=g;s.connect(gn);gn.connect(sb);s.start()},delay+Math.random()*30)}
const BG={};[['title','Punctum'],['b1','Battle_Cp10_Enemy_1'],['b2','Battle_Cp10_Enemy_2'],['b3','Battle_Cp10_Enemy_3'],['end','StoryNervous']].forEach(([k,f])=>{
const e=new Audio();e.src='assets/'+f+oe;e.loop=true;BG[k]={e,g:0,t:0}});
function bgm(k){for(const x in BG)BG[x].t=x==k?1:0;const b=BG[k];if(b.g==0){b.e.currentTime=0}if(b.e.paused)b.e.play().catch(()=>{})}
setInterval(()=>{for(const x in BG){const b=BG[x],d=b.t-b.g;b.g+=Math.sign(d)*Math.min(Math.abs(d),40/1500);
b.e.volume=Math.max(0,Math.min(1,b.g*V.m*V.b));if(b.g==0&&b.t==0&&!b.e.paused)b.e.pause()}},40);
[['vm','m'],['vb','b'],['vs','s']].forEach(([id,k])=>{const e=$('#'+id),u=()=>{V[k]=e.value/100;e.style.setProperty('--v',e.value+'%');sv()};u();e.oninput=u;e.onchange=()=>{if(k=='s')sfx('h')}});
/* ================= UI ================= */
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute"><filter id="j" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="3"><animate attributeName="baseFrequency" values=".02;.045;.02" dur="2.4s" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" scale="3"/></filter></svg>');
function fx(b){b.insertAdjacentHTML('afterbegin','<svg class="fx" viewBox="0 0 200 70" preserveAspectRatio="none"><g filter="url(#j)" fill="none" stroke="#cfe6ff" stroke-width="1.4"><rect x="3" y="3" width="194" height="64" fill="#5b8cff22"/><rect x="8" y="8" width="184" height="54" stroke-width=".7"/><path d="M3 3 38 19M197 3 162 19M3 67 38 51M197 67 162 51" opacity=".8"/></g></svg>');
b.onmouseenter=()=>sfx('h');b.addEventListener('click',()=>{b.classList.add('lit');sfx('c')})}
document.querySelectorAll('.mb').forEach(fx);
function mkB(p,l){l.forEach(([t,a])=>{const b=document.createElement('button');b.className='mb';b.textContent=t;b.dataset.a=a;fx(b);p.appendChild(b)})}
mkB($('#rb'),[['虛手','p'],['設定','set'],['退出','q']]);mkB($('#rb2'),[['虛手','p'],['設定','set'],['退出','q']]);
function show(id){document.querySelectorAll('.scr').forEach(s=>s.classList.remove('vis'));
setTimeout(()=>{document.querySelectorAll('.scr').forEach(s=>s.classList.remove('on'));$(id).classList.add('on');requestAnimationFrame(()=>requestAnimationFrame(()=>$(id).classList.add('vis')))},700)}
const unlit=()=>document.querySelectorAll('.mb.lit').forEach(b=>b.classList.remove('lit'));
const gt=$('#gt');let re=0;
const ot=t=>{t.classList.add('open');if(t.dataset.b)$('#blur').classList.add('on');sfx('o')};
const ct=async t=>{t.classList.remove('open');if(t.dataset.b)$('#blur').classList.remove('on');sfx('x');await sl(800)};
const cls=async t=>{await ct(t);if(t.id!='gt'&&re){re=0;ot(gt)}};
document.querySelectorAll('.dot').forEach(d=>d.onclick=()=>cls(d.closest('.tab')));
addEventListener('keydown',e=>{if(e.key=='Escape')document.querySelectorAll('.tab.open').forEach(cls)});
$('#ok').onclick=()=>{AC.resume();bgm('title');show('#title')};
const A={
go(){show('#game');bgm('b1');newGame()},
teach(){ot($('#tt'));setTimeout(unlit,300)},
async set(){if(gt.classList.contains('open')){re=1;await ct(gt)}ot($('#st'));setTimeout(unlit,300)},
q(){$('#cf').classList.add('on')},
q2(){$('#res').classList.remove('on');bgm('title');show('#title');setTimeout(()=>{unlit();newGame()},1500)},
p(){pp()}};
document.addEventListener('click',e=>{const b=e.target.closest('.mb[data-a]');if(b&&A[b.dataset.a])A[b.dataset.a]()});
$('#y').onclick=()=>{$('#cf').classList.remove('on');A.q2()};$('#n').onclick=()=>{$('#cf').classList.remove('on');unlit()};
/* ================= 3D 場景 ================= */
const cv=$('#c'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true}),sc=new THREE.Scene(),cm=new THREE.PerspectiveCamera(45,1,.1,260);
sc.background=new THREE.Color(0x050507);sc.fog=new THREE.Fog(0x050507,40,100);
sc.add(new THREE.AmbientLight(0x9a8aa0,.95));const dlt=new THREE.DirectionalLight(0xffd9a0,.85);dlt.position.set(-6,14,10);sc.add(dlt);
const cam={az:0,el:.85,d:27,x:0,z:0};
function ctex(w,f){const c=document.createElement('canvas');c.width=c.height=w;f(c.getContext('2d'),w);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
const nx=i=>(i-4)*S;
const MG=.55*S,WB=8*S+2*MG;
const bt=ctex(1024,(x,w)=>{const pad=MG/WB*w,T=(w-2*pad)/8;
let g0=x.createLinearGradient(0,0,w,w);g0.addColorStop(0,'#3c1c15');g0.addColorStop(1,'#2a120e');x.fillStyle=g0;x.fillRect(0,0,w,w);
for(let a=0;a<8;a++)for(let b=0;b<8;b++){x.fillStyle=(a+b)%2?'#6a2c28':'#c9b48b';x.fillRect(pad+a*T,pad+b*T,T,T);
x.strokeStyle='rgba(40,18,14,.55)';x.lineWidth=5;x.strokeRect(pad+a*T+2,pad+b*T+2,T-4,T-4);x.strokeStyle='rgba(255,240,200,.18)';x.lineWidth=1.5;x.strokeRect(pad+a*T+8,pad+b*T+8,T-16,T-16)}
x.strokeStyle='rgba(202,166,80,.9)';x.lineWidth=4;x.strokeRect(pad-6,pad-6,8*T+12,8*T+12);
let g=x.createRadialGradient(150,300,10,150,300,520);g.addColorStop(0,'rgba(255,190,90,.3)');g.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=g;x.fillRect(0,0,w,w);
for(let i=0;i<46;i++){const px=pad+Math.random()*8*T,py=pad+Math.random()*8*T,r=14+Math.random()*(i<6?170:60);g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba(70,10,8,.6)');g.addColorStop(1,'rgba(70,10,8,0)');x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)}
g=x.createRadialGradient(512,512,380,512,512,740);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=g;x.fillRect(0,0,w,w);
x.fillStyle='rgba(250,232,170,.9)';x.strokeStyle='rgba(20,8,6,.8)';x.lineWidth=2;
for(let i=0;i<9;i++)for(let j=0;j<9;j++){const px=pad+i*T,py=pad+j*T;x.beginPath();x.moveTo(px,py-9);x.lineTo(px+9,py);x.lineTo(px,py+9);x.lineTo(px-9,py);x.closePath();x.fill();x.stroke()}});
const brd=new THREE.Mesh(new THREE.PlaneGeometry(WB,WB),new THREE.MeshLambertMaterial({map:bt}));brd.rotation.x=-PI/2;sc.add(brd);
/* 棋盤邊框：與棋盤同高（貼地），位於邊緣下棋點之外 */
{const W=S*.7,H=.05,L=WB/2,fm=new THREE.MeshPhongMaterial({color:0x2b1511,shininess:25}),gd=new THREE.MeshPhongMaterial({color:0xcaa650,shininess:70}),bx2=(w,h,d,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);sc.add(o)};
for(const s of[-1,1]){bx2(WB+2*W,H,W,0,H/2-.004,s*(L+W/2),fm);bx2(W,H,WB,s*(L+W/2),H/2-.004,0,fm);
bx2(WB+.1,.012,.06,0,H+.002,s*(L+.03),gd);bx2(.06,.012,WB+.1,s*(L+.03),H+.002,0,gd);bx2(WB+2*W-.1,.012,.06,0,H+.002,s*(L+W-.04),gd);bx2(.06,.012,WB+2*W-.1,s*(L+W-.04),H+.002,0,gd);
bx2(W*.5,.02,W*.5,s*(L+W/2),H+.004,s*(L+W/2),gd);bx2(W*.5,.02,W*.5,s*(L+W/2),H+.004,-s*(L+W/2),gd)}}
const ft=ctex(512,(x,w)=>{x.fillStyle='#08080a';x.fillRect(0,0,w,w);for(let i=0;i<220;i++){x.fillStyle=`hsl(${200+Math.random()*80},${Math.random()*20}%,${4+Math.random()*11}%)`;x.fillRect((Math.random()*16|0)*32,(Math.random()*16|0)*32,32*(1+(Math.random()*2|0)),32)}
x.fillStyle='#8cf4';for(let i=0;i<14;i++)x.fillRect(Math.random()*w,(Math.random()*16|0)*32,Math.random()*80,2)});
ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(7,7);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(140,140),new THREE.MeshLambertMaterial({map:ft}));fl.rotation.x=-PI/2;fl.position.y=-.03;sc.add(fl);
const M=(c,o={})=>new THREE.MeshPhongMaterial({color:c,flatShading:true,shininess:8,transparent:true,...o});
const bx=(w,h,d,c)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c)),cy=(a,b,h,c,s=8)=>new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,s),M(c)),sp=(r,c,d=1)=>new THREE.Mesh(new THREE.IcosahedronGeometry(r,d),M(c));
const flames=[];
function candle(x,z,h=3){const g=new THREE.Group();const s=cy(.09,.09,h,0x2a2a30,4);s.position.y=h/2;const w=cy(.5,.5,.12,0x222,4);w.position.y=h*.7;
const c=cy(.18,.18,.6,0xd9cfae,6);c.position.y=h+.3;const f=new THREE.Mesh(new THREE.ConeGeometry(.13,.4,4),new THREE.MeshBasicMaterial({color:0xffe9a0}));f.position.y=h+.8;flames.push(f);
g.add(s,w,c,f);g.position.set(x,0,z);sc.add(g)}
[[-17,-12],[17,-13],[-18,6],[18,5],[-9,-18],[10,-18],[0,-21]].forEach(([x,z],i)=>candle(x,z,3+i%3*.8));
const pl=new THREE.PointLight(0xffb060,.9,50);pl.position.set(0,6,-16);sc.add(pl);
const hd=new THREE.Group(),hb=new THREE.Mesh(new THREE.ConeGeometry(1.6,5.2,5),M(0x0c0c10)),hh=sp(.7,0x0c0c10);hb.position.y=2.6;hh.position.y=5.6;hd.add(hb,hh);hd.position.set(0,0,-26);sc.add(hd);
/* ================= 狀態與棋局 ================= */
let B,hist,koR,turn,mvs,caps,passes,over,busy,ph,st=0,P={},hv=-1,hv2=-1;
const big=$('#big'),mini=$('#mini'),D8=i=>[...NB[i],...DG[i]];
const NW=Math.max(1,Math.min(4,(navigator.hardwareConcurrency||4)-1));let RW=[];
try{for(let i=0;i<NW;i++)RW.push(new Worker('engine.js'))}catch(e){alert('需透過網址（如 GitHub Pages）開啟才能啟用電腦思考')}
const post=m=>RW.forEach(w=>w.postMessage(m));
const best=()=>Promise.all(RW.map(w=>new Promise(r=>{w.onmessage=e=>r(e.data);w.postMessage({t:'get'})}))).then(rs=>{const a={};
rs.forEach(l=>l.forEach(([m,n,w])=>{(a[m]=a[m]||[m,0,0]);a[m][1]+=n;a[m][2]+=w}));return Object.values(a).sort((x,y)=>y[1]-x[1])});
const IW=new Image(),IB=new Image();IW.src='assets/icon_w.png';IB.src='assets/icon_b.png';
const FX2={eyes:[],dom:[]},ILT=new THREE.TextureLoader().load('assets/forbid.png'),ILS={},IL2=new Image();IL2.src='assets/forbid.png';let ILL=new Set();
function updIllegal(){ILL=new Set();if(!B||over||turn!=1)return;for(let i=0;i<81;i++)if(!B[i]&&!tm(i,1))ILL.add(i)}
const showIL=()=>turn==1&&!busy&&!over;
function dr(cvs,full){const x=cvs.getContext('2d'),w=cvs.width,cx=w/2,T=w/14.6,az=cam.az,tm=performance.now()/1000,cs=Math.cos(az),sn=Math.sin(az);
x.clearRect(0,0,w,w);x.fillStyle='#0d0a0e';x.fillRect(0,0,w,w);x.save();x.translate(cx,cx);x.rotate(az);x.fillStyle='#35180f';x.fillRect(-4.55*T,-4.55*T,9.1*T,9.1*T);
for(let a=0;a<8;a++)for(let b=0;b<8;b++){x.fillStyle=(a+b)%2?'#6a2c28':'#c9b48b';x.fillRect((a-4)*T,(b-4)*T,T,T);x.strokeStyle='rgba(40,18,14,.6)';x.lineWidth=Math.max(1,T/16);x.strokeRect((a-4)*T,(b-4)*T,T,T)}
x.strokeStyle='#caa650';x.lineWidth=Math.max(1,T/18);x.strokeRect(-4*T-T*.02,-4*T-T*.02,8*T+T*.04,8*T+T*.04);x.strokeStyle='#2b1511';x.lineWidth=T*.4;x.strokeRect(-4.55*T-T*.2,-4.55*T-T*.2,9.1*T+T*.4,9.1*T+T*.4);
x.fillStyle='rgba(250,232,170,.9)';const d=T*.12;
for(let i=0;i<9;i++)for(let j=0;j<9;j++){x.beginPath();x.moveTo(nx(i)/S*T,nx(j)/S*T-d);x.lineTo(nx(i)/S*T+d,nx(j)/S*T);x.lineTo(nx(i)/S*T,nx(j)/S*T+d);x.lineTo(nx(i)/S*T-d,nx(j)/S*T);x.fill()}
const P2=i=>[nx(i%9)/S*T,nx(i/9|0)/S*T],glow=(i,r,col,al)=>{const[px,py]=P2(i),g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(${col},${al})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)};
if(full){for(const dm of FX2.dom){const col=dm.c==1?'255,214,110':'230,60,50';
for(const i of dm.pts){if(B[i])glow(i,T*.9,col,.3)}x.strokeStyle=`rgba(${col},.55)`;x.lineWidth=Math.max(1,T/22);x.beginPath();
for(const i of dm.pts)for(const j of NB[i])if(j>i&&dm.pts.includes(j)){const a=P2(i),b=P2(j);x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1])}x.stroke()}
for(const e of FX2.eyes)for(const i of e.pts)glow(i,T*(.75+.1*Math.sin(tm*3+i)),e.c==1?'255,224,130':'240,70,50',.6);
if(hv2>=0&&!B[hv2])glow(hv2,T*.8,'255,235,170',.55+.15*Math.sin(tm*5))}
x.restore();
if(full&&showIL())for(const i of ILL){const[px,py]=P2(i),X=cx+px*cs-py*sn,Y=cx+px*sn+py*cs,z=T*.62;x.globalAlpha=.9;if(IL2.complete)x.drawImage(IL2,X-z/2,Y-z/2,z,z);x.globalAlpha=1}
for(let i=0;i<81;i++)if(B[i]){const[px,py]=P2(i),X=cx+px*cs-py*sn,Y=cx+px*sn+py*cs,z=T*1.05,im=B[i]==1?IB:IW;x.imageSmoothingEnabled=z<150;if(im.complete)x.drawImage(im,X-z/2,Y-z/2,z,z)}}
const refresh=()=>{dr(mini,false);dr(big,true)};
function arrow(){$('#arrow').classList.toggle('dis',!!(busy||over||turn!=1))}
function newGame(){for(const k in P)sc.remove(P[k]);P={};B=new Int8Array(81);hist=new Set([B.join('')]);koR=-1;turn=1;mvs=caps=passes=0;ph=1;over=false;busy=false;st=0;
Object.assign(cam,{az:0,el:.85,d:27,x:0,z:0});clearFx&&clearFx();ILL=new Set();refresh();arrow();post({t:'set',b:[...B],c:1,ko:-1})}
function tm(i,c){if(B[i]||i==koR)return null;const t=B.slice(),cap=mv(t,i,c);if(!cap||hist.has(t.join('')))return null;return{t,cap,ko:KO}}
function commit(i,c,r){B=r.t;hist.add(B.join(''));koR=r.ko;mvs++;caps+=r.cap.length;passes=0;
if(ph<3&&(mvs>=36||caps>=8)){ph=3;bgm('b3')}else if(ph<2&&mvs>=12&&caps>=3){ph=2;bgm('b2')}}
const ang=(a,v)=>Math.atan2(v%9-a%9,(v/9|0)-(a/9|0));
function face(i){const g=P[i];let bt=0,tg=null;
for(const j of D8(i)){const q=P[j];if(!q||!B[j]||B[j]==g.userData.c)continue;q.userData.ty=ang(j,i);if(q.userData.t>bt){bt=q.userData.t;tg=j}}
g.userData.ty=tg==null?PI:ang(i,tg)}
function put(i,c){const g=mk(c);g.userData.c=c;g.userData.t=++st;g.position.set(nx(i%9),3.5,nx(i/9|0));P[i]=g;sc.add(g);face(i);g.rotation.y=g.userData.ty;return g}
function tw(o,t,ms,cb,e=x=>x<.5?2*x*x:1-2*(1-x)*(1-x)){return new Promise(r=>{const f={};for(const k in t)f[k]=o[k];const s=performance.now();
(function u(n){const p=Math.min(1,(n-s)/ms),q=e(p);for(const k in t)o[k]=f[k]+(t[k]-f[k])*q;cb&&cb();p<1?requestAnimationFrame(u):r()})(s)})}
async function act(i,c,r){const sv=({...cam}),x=nx(i%9),z=nx(i/9|0);
await tw(cam,{x,z,d:11,el:.5},650);commit(i,c,r);const g=put(i,c);refresh();
await tw(g.position,{y:0},420,null,x=>x*x);sfx('d');
const rg=new THREE.Mesh(new THREE.RingGeometry(.4,.6,16),new THREE.MeshBasicMaterial({color:0xe8d9a0,transparent:true,side:2})),o={s:1,a:.8};
rg.rotation.x=-PI/2;rg.position.set(g.position.x,.06,g.position.z);sc.add(rg);tw(o,{s:2.8,a:0},600,()=>{rg.scale.set(o.s,o.s,o.s);rg.material.opacity=o.a}).then(()=>sc.remove(rg));
await sl(300);await tw(cam,sv,650);
const pre=B.slice();for(const k of r.cap)pre[k]=3-c;
{const w=syncFx(pre);if(w)await sl(w==2?1800:1000)}
if(r.cap.length)await capPhase(c,r);
syncFx(B)}
async function ply(i,vt){if(busy||over||turn!=1)return;const r=tm(i,1);if(!r){sfx('h');return}
busy=true;arrow();if(vt)await ct(gt);await act(i,1,r);post({t:'adv',m:i,b:[...B],c:2,ko:koR});
await comp();if(!over&&vt)ot(gt);busy=false;arrow();updIllegal()}
async function comp(){turn=2;await sl(3000);let m=-1,r;for(const k of await best()){r=tm(k[0],2);if(r){m=k[0];break}}
if(m<0){passes++;refresh();if(passes>=2){await fin();return}turn=1;post({t:'set',b:[...B],c:1,ko:koR});return}
await act(m,2,r);post({t:'adv',m,b:[...B],c:1,ko:koR});turn=1}
async function pp(){if(busy||over||turn!=1)return;busy=true;arrow();const w=gt.classList.contains('open');if(w)await ct(gt);
passes++;refresh();if(passes>=2){await fin();return}
const e=ar(rm(B));if(e[1]+KM>e[0]){passes++;await fin();return}
post({t:'set',b:[...B],c:2,ko:koR});await comp();if(w&&!over)ot(gt);busy=false;arrow();updIllegal()}
function dead(b){const o=new Float32Array(81),K=100;for(let k=0;k<K;k++){const a=ro(b.slice(),1,-1)[2];for(let i=0;i<81;i++)o[i]+=a[i]==1?1:a[i]==2?-1:0}
return[...Array(81).keys()].filter(i=>b[i]&&(b[i]==1?o[i]<-.6*K:o[i]>.6*K))}
function rm(b){const t=b.slice();for(const k of dead(b))t[k]=0;return t}
async function fin(){over=true;turn=0;busy=true;arrow();bgm('end');const d=dead(B);for(const k of d)B[k]=0;refresh();await kill(d);syncFx(B);
const a=ar(B),df=a[0]-a[1]-KM;$('#rt').innerHTML=`<h2>${df>0?'你獲勝':'電腦獲勝'}</h2>黑 ${a[0]} 點　白 ${a[1]} 點 ＋ 貼目 ${KM}<br>相差 ${Math.abs(df)} 點`;$('#res').classList.add('on');updIllegal()}
/* ================= 操作 ================= */
let dg=null;const pn=new THREE.Plane(new THREE.Vector3(0,1,0),0),rc=new THREE.Raycaster(),pt=new THREE.Vector3();
function pick3(e){rc.setFromCamera({x:e.clientX/innerWidth*2-1,y:-(e.clientY/innerHeight)*2+1},cm);
if(!rc.ray.intersectPlane(pn,pt))return -1;const x=Math.round(pt.x/S)+4,y=Math.round(pt.z/S)+4;
return x>=0&&y>=0&&x<9&&y<9&&Math.hypot(pt.x-nx(x),pt.z-nx(y))<S*.6?y*9+x:-1}
cv.onpointerdown=e=>{dg={x:e.clientX,y:e.clientY,m:0};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!dg){hv=(turn==1&&!busy&&!over)?pick3(e):-1;return}const dx=e.clientX-dg.x,dy=e.clientY-dg.y;dg.m+=Math.abs(dx)+Math.abs(dy);dg.x=e.clientX;dg.y=e.clientY;
if(!busy||over){cam.az-=dx*.006;cam.el=Math.max(.25,Math.min(1.45,cam.el+dy*.005))}};
cv.onpointerup=e=>{if(dg&&dg.m<6){const i=pick3(e);if(i>=0)ply(i,false)}dg=null};cv.onpointerleave=()=>{hv=-1};
cv.onwheel=e=>{if(!busy||over)cam.d=Math.max(12,Math.min(46,cam.d+e.deltaY*.02))};
/* 平板：點擊落子、拖曳旋轉（繞棋盤中心） */
function node2(e){const r=big.getBoundingClientRect(),k=big.width/r.width,px=(e.clientX-r.left)*k-big.width/2,py=(e.clientY-r.top)*k-big.width/2,c=Math.cos(-cam.az),s=Math.sin(-cam.az),T=big.width/14.6,
X=Math.round((px*c-py*s)/T)+4,Y=Math.round((px*s+py*c)/T)+4;return X>=0&&Y>=0&&X<9&&Y<9?Y*9+X:-1}
const gs=gt.querySelector('.scrn');let td=null;
const cang=e=>{const r=big.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))};
gs.onpointerdown=e=>{if(e.target.closest('.mb'))return;td={a:cang(e),m:0,x:e.clientX,y:e.clientY,tg:e.target==big};gs.setPointerCapture(e.pointerId)};
gs.onpointermove=e=>{if(!td){hv2=(turn==1&&!busy&&!over&&e.target==big)?node2(e):-1;return}const a=cang(e);let d=a-td.a;d=Math.atan2(Math.sin(d),Math.cos(d));td.a=a;td.m+=Math.hypot(e.movementX||0,e.movementY||0);
if(!busy||over)cam.az+=d};
gs.onpointerup=e=>{if(td&&Math.hypot(e.clientX-td.x,e.clientY-td.y)<8&&td.tg){const i=node2(e);if(i>=0)ply(i,true)}td=null};gs.onpointerleave=()=>{hv2=-1};
$('#arrow').onclick=()=>{if(!busy&&!over&&turn==1)ot(gt)};
function rs(){R.setSize(innerWidth,innerHeight,false);cm.aspect=innerWidth/innerHeight;cm.updateProjectionMatrix()}addEventListener('resize',rs);rs();
const hg=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),new THREE.MeshBasicMaterial({map:ctex(128,(x,w)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,235,170,.9)');g.addColorStop(1,'rgba(255,235,170,0)');x.fillStyle=g;x.fillRect(0,0,w,w)}),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
hg.rotation.x=-PI/2;hg.position.y=.07;hg.visible=false;sc.add(hg);
let lt=performance.now(),laz=null;
(function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-lt)/1000);lt=t;const c=Math.cos(cam.el);
cm.position.set(cam.x+cam.d*c*Math.sin(cam.az),cam.d*Math.sin(cam.el),cam.z+cam.d*c*Math.cos(cam.az));cm.lookAt(cam.x,.6,cam.z);
flames.forEach((f,i)=>{f.scale.set(1,1+.25*Math.sin(t/90+i*2),1)});pl.intensity=.8+.15*Math.sin(t/110);
hg.visible=hv>=0&&B&&!B[hv]&&!ILL.has(hv);if(hg.visible){hg.position.x=nx(hv%9);hg.position.z=nx(hv/9|0);hg.material.opacity=.6+.25*Math.sin(t/180)}
for(const k in P){const u=P[k],d=((u.userData.ty-u.rotation.y+PI)%(2*PI)+2*PI)%(2*PI)-PI;u.rotation.y+=d*.1}
if(typeof fxTick=='function')fxTick(dt,t);
for(let i=0;i<81;i++){let sp=ILS[i];const on=B&&ILL.has(i)&&showIL();if(on&&!sp){sp=ILS[i]=new THREE.Sprite(new THREE.SpriteMaterial({map:ILT,transparent:true,opacity:.9}));sp.scale.set(1.3,1.3,1);sc.add(sp)}if(sp){sp.visible=on;if(on)sp.position.set(nx(i%9),3.3+.12*Math.sin(t/400+i),nx(i/9|0))}}
if(B){if(laz!=cam.az){laz=cam.az;dr(mini,false)}if(gt.classList.contains('open'))dr(big,true)}
R.render(sc,cm)})(0);
