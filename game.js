'use strict';
const $=s=>document.querySelector(s),sl=ms=>new Promise(r=>setTimeout(r,ms)),S=1.6,KM=7.5,PI=Math.PI;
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
o:()=>ws(1),x:()=>ws(0),d:()=>{tn(196,0,.5,.3,'triangle');tn(98,0,.6,.3)},k:()=>{tn(110,0,.8,.25,'sawtooth');tn(1760,.1,1.5,.06)}};
const sfx=k=>{AC.resume();SF[k]()};
const BG={};[['title','Punctum'],['b1','Battle_Cp10_Enemy_1'],['b2','Battle_Cp10_Enemy_2'],['b3','Battle_Cp10_Enemy_3'],['end','StoryNervous']].forEach(([k,f])=>{
const e=new Audio();e.src='assets/'+f+(e.canPlayType('audio/ogg; codecs=vorbis')?'.ogg':'.mp3');e.loop=true;BG[k]={e,g:0,t:0}});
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
mkB($('#rb'),[['虛手','p'],['設定','s'],['退出','q']]);mkB($('#rb2'),[['虛手','p'],['設定','s'],['退出','q']]);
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
async s(){if(gt.classList.contains('open')){re=1;await ct(gt)}ot($('#st'));setTimeout(unlit,300)},
q(){$('#cf').classList.add('on')},
q2(){$('#res').classList.remove('on');bgm('title');show('#title');setTimeout(()=>{unlit();newGame()},1500)},
p(){pp()}};
document.addEventListener('click',e=>{const b=e.target.closest('.mb[data-a]');if(b&&A[b.dataset.a])A[b.dataset.a]()});
$('#y').onclick=()=>{$('#cf').classList.remove('on');A.q2()};$('#n').onclick=()=>{$('#cf').classList.remove('on');unlit()};
/* ================= 3D 場景 ================= */
const cv=$('#c'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true}),sc=new THREE.Scene(),cm=new THREE.PerspectiveCamera(45,1,.1,200);
sc.background=new THREE.Color(0x050507);sc.fog=new THREE.Fog(0x050507,28,70);
sc.add(new THREE.AmbientLight(0x9a8aa0,.95));const dlt=new THREE.DirectionalLight(0xffd9a0,.85);dlt.position.set(-6,12,8);sc.add(dlt);
const cam={az:0,el:.85,d:19,x:0,z:0};
function ctex(w,f){const c=document.createElement('canvas');c.width=c.height=w;f(c.getContext('2d'),w);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
const bt=ctex(1024,(x,w)=>{x.fillStyle='#4a1f1c';x.fillRect(0,0,w,w);x.fillStyle='#cdb98f';
for(let a=0;a<=16;a++)for(let b=0;b<=16;b++)if((a+b)%2==0){const t=64,cx=a*t,cy=b*t,h=t*.94;x.beginPath();x.moveTo(cx,cy-h);x.lineTo(cx+h,cy);x.lineTo(cx,cy+h);x.lineTo(cx-h,cy);x.fill()}
let g=x.createRadialGradient(150,300,10,150,300,500);g.addColorStop(0,'rgba(255,190,90,.35)');g.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=g;x.fillRect(0,0,w,w);
for(let i=0;i<46;i++){const px=Math.random()*w,py=Math.random()*w,r=14+Math.random()*(i<6?170:60);g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba(70,10,8,.6)');g.addColorStop(1,'rgba(70,10,8,0)');x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)}
g=x.createRadialGradient(512,512,300,512,512,740);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.65)');x.fillStyle=g;x.fillRect(0,0,w,w);
const p=i=>512+(i-4)*S*64;x.strokeStyle='rgba(255,215,120,.6)';x.lineWidth=2;
for(let i=0;i<9;i++){x.beginPath();x.moveTo(p(i),p(0));x.lineTo(p(i),p(8));x.moveTo(p(0),p(i));x.lineTo(p(8),p(i));x.stroke()}
x.fillStyle='rgba(255,215,120,.8)';[[2,2],[6,2],[2,6],[6,6],[4,4]].forEach(([a,b])=>{x.beginPath();x.arc(p(a),p(b),6,0,7);x.fill()})});
const brd=new THREE.Mesh(new THREE.PlaneGeometry(16,16),new THREE.MeshLambertMaterial({map:bt}));brd.rotation.x=-PI/2;sc.add(brd);
const ft=ctex(512,(x,w)=>{x.fillStyle='#08080a';x.fillRect(0,0,w,w);for(let i=0;i<220;i++){x.fillStyle=`hsl(${200+Math.random()*80},${Math.random()*20}%,${4+Math.random()*11}%)`;x.fillRect((Math.random()*16|0)*32,(Math.random()*16|0)*32,32*(1+(Math.random()*2|0)),32)}
x.fillStyle='#8cf4';for(let i=0;i<14;i++)x.fillRect(Math.random()*w,(Math.random()*16|0)*32,Math.random()*80,2)});
ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(5,5);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshLambertMaterial({map:ft}));fl.rotation.x=-PI/2;fl.position.y=-.03;sc.add(fl);
const M=(c,o={})=>new THREE.MeshLambertMaterial({color:c,flatShading:true,transparent:true,...o});
const bx=(w,h,d,c)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c)),cy=(a,b,h,c,s=6)=>new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,s),M(c)),sp=(r,c)=>new THREE.Mesh(new THREE.IcosahedronGeometry(r,0),M(c));
const flames=[];
function candle(x,z,h=3){const g=new THREE.Group();const s=cy(.07,.07,h,0x2a2a30,4);s.position.y=h/2;const w=cy(.4,.4,.1,0x222,4);w.position.y=h*.7;
const c=cy(.14,.14,.5,0xd9cfae,6);c.position.y=h+.25;const f=new THREE.Mesh(new THREE.ConeGeometry(.1,.3,4),new THREE.MeshBasicMaterial({color:0xffe9a0}));f.position.y=h+.65;flames.push(f);
g.add(s,w,c,f);g.position.set(x,0,z);sc.add(g)}
[[-11,-8],[11,-9],[-12,4],[12,3],[-6,-12],[7,-12],[0,-14]].forEach(([x,z],i)=>candle(x,z,2.4+i%3*.6));
const pl=new THREE.PointLight(0xffb060,.9,40);pl.position.set(0,5,-11);sc.add(pl);
const hd=new THREE.Group(),hb=new THREE.Mesh(new THREE.ConeGeometry(1.3,4.2,5),M(0x0c0c10)),hh=sp(.55,0x0c0c10);hb.position.y=2.1;hh.position.y=4.5;hd.add(hb,hh,cy(.05,.05,5,0x333,4));hd.children[2].position.set(1.2,2.5,0);hd.position.set(0,0,-17);sc.add(hd);
/* 角色（低面數）：前方為 +z */
function mk(c){const g=new THREE.Group(),a=(m,x,y,z=0)=>{m.position.set(x,y,z);g.add(m);return m};
a(cy(.6,.6,.08,c==1?0x2a2418:0x4a0f12,12),0,.04);
if(c==2){a(cy(.3,.46,1.15,0x7a1515),0,.65);a(bx(.22,.45,.05,0xeeeeee),0,1.0,.27);a(bx(.07,.3,.05,0x111),0,.95,.3);
const h=a(sp(.42,0xb81d24),0,1.6);for(let k=0;k<8;k++){const t=k/8*PI*2,p=new THREE.Mesh(new THREE.ConeGeometry(.14,.45,4),M(0xd02a30));p.position.set(Math.sin(t)*.5,1.6+Math.cos(t)*.5,0);p.rotation.z=-t;g.add(p)}
a(sp(.07,0xffffff),-.14,1.62,.38);a(sp(.07,0xffffff),.14,1.62,.38);a(bx(.5,.95,.1,0x0b0b0b),0,1.0,-.36);
for(let k=0;k<3;k++){const w=cy(.05,.04,.5,0xc03030,4);w.position.set(.5,.55-k*.38,.1+k*.12);w.rotation.x=.4;g.add(w)}}
else{a(cy(.3,.46,1.25,0x15151a),0,.7);a(bx(.62,.7,.06,0x222228),0,1.0,-.34).rotation.x=-.15;
for(let k=0;k<3;k++)a(bx(.06,.06,.05,0xc9a24a),.08,.95-k*.25,.3);a(bx(.2,.5,.05,0xeeeeee),0,1.1,.27);
a(sp(.3,0xd8d4cc),0,1.55);a(bx(.34,.12,.05,0x111),0,1.55,.27);a(bx(.1,.75,.28,0xcfd2d8),-.3,1.4);a(bx(.1,.75,.28,0xcfd2d8),.3,1.4);
a(cy(.56,.56,.06,0x111,8),0,1.84);a(cy(.33,.35,.55,0x111,8),0,2.14);a(cy(.36,.36,.08,0xc9a24a,8),0,1.95);
a(cy(.035,.035,1.5,0x111,4),.55,.75,.15);a(sp(.07,0xc9a24a),.55,1.5,.15)}
g.traverse(m=>{if(m.material)m.material=m.material.clone()});return g}
/* ================= 狀態與棋局 ================= */
let B,hist,koR,turn,mvs,caps,passes,over,busy,ph,st=0,lastM=-1,P={};
const big=$('#big'),mini=$('#mini'),D8=i=>[...NB[i],...DG[i]];
let RW;try{RW=new Worker('engine.js')}catch(e){alert('需透過網址（如 GitHub Pages）開啟才能啟用電腦思考')}
function icon(x,cx,cy,s,c){x.save();x.translate(cx,cy);
if(c==2){x.fillStyle='#d02a30';for(let k=0;k<8;k++){const t=k/8*PI*2;x.beginPath();x.ellipse(Math.sin(t)*.33*s,-Math.cos(t)*.33*s,.09*s,.15*s,t,0,7);x.fill()}
x.fillStyle='#b81d24';x.beginPath();x.arc(0,0,.27*s,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-.09*s,-.03*s,.045*s,0,7);x.arc(.09*s,-.03*s,.045*s,0,7);x.fill()}
else{x.fillStyle='#cfd2d8';x.fillRect(-.3*s,-.12*s,.14*s,.44*s);x.fillRect(.16*s,-.12*s,.14*s,.44*s);x.fillStyle='#d8d4cc';x.beginPath();x.arc(0,.06*s,.22*s,0,7);x.fill();
x.fillStyle='#111';x.fillRect(-.17*s,.02*s,.34*s,.08*s);x.fillRect(-.22*s,-.46*s,.44*s,.2*s);x.fillRect(-.36*s,-.27*s,.72*s,.07*s);x.fillStyle='#c9a24a';x.fillRect(-.36*s,-.22*s,.72*s,.025*s);x.fillRect(-.22*s,-.31*s,.44*s,.03*s)}
x.restore()}
function dr(cvs){const x=cvs.getContext('2d'),w=cvs.width,m=w/10,g=(w-2*m)/8,t=w/8;x.fillStyle='#3d1b19';x.fillRect(0,0,w,w);x.fillStyle='#c8b48a';
for(let a=0;a<=8;a++)for(let b=0;b<=8;b++)if((a+b)%2==0){x.beginPath();x.moveTo(a*t,b*t-t*.47);x.lineTo(a*t+t*.47,b*t);x.lineTo(a*t,b*t+t*.47);x.lineTo(a*t-t*.47,b*t);x.fill()}
x.strokeStyle='rgba(40,20,10,.85)';x.lineWidth=cvs==big?2:1;x.beginPath();for(let i=0;i<9;i++){x.moveTo(m+i*g,m);x.lineTo(m+i*g,m+8*g);x.moveTo(m,m+i*g);x.lineTo(m+8*g,m+i*g)}x.stroke();
for(let i=0;i<81;i++)if(B[i])icon(x,m+(i%9)*g,m+(i/9|0)*g,g*.95,B[i]);
if(lastM>=0){x.strokeStyle='#f33';x.lineWidth=2;x.beginPath();x.arc(m+(lastM%9)*g,m+(lastM/9|0)*g,g*.5,0,7);x.stroke()}}
const refresh=()=>{dr(mini);dr(big)};
function arrow(){$('#arrow').classList.toggle('dis',!!(busy||over||turn!=1))}
function newGame(){for(const k in P)sc.remove(P[k]);P={};B=new Int8Array(81);hist=new Set([B.join('')]);koR=-1;turn=1;mvs=caps=passes=0;ph=1;over=false;busy=false;lastM=-1;st=0;
Object.assign(cam,{az:0,el:.85,d:19,x:0,z:0});refresh();arrow();RW&&RW.postMessage({t:'set',b:[...B],c:1,ko:-1})}
function tm(i,c){if(B[i]||i==koR)return null;const t=B.slice(),cap=mv(t,i,c);if(!cap||hist.has(t.join('')))return null;return{t,cap,ko:KO}}
function commit(i,c,r){B=r.t;hist.add(B.join(''));koR=r.ko;mvs++;caps+=r.cap.length;passes=0;lastM=i;
if(ph<3&&(mvs>=36||caps>=8)){ph=3;bgm('b3')}else if(ph<2&&mvs>=12&&caps>=3){ph=2;bgm('b2')}}
function face(i){const g=P[i],x=i%9,y=i/9|0;let bt=0,tg=null;
for(const j of D8(i)){const q=P[j];if(!q||!B[j]||B[j]==g.userData.c)continue;q.userData.ty=Math.atan2(x-j%9,y-(j/9|0));if(q.userData.t>bt){bt=q.userData.t;tg=j}}
g.userData.ty=tg==null?PI:Math.atan2(tg%9-x,(tg/9|0)-y)}
function put(i,c){const g=mk(c);g.userData={c,t:++st};g.position.set((i%9-4)*S,3,(i/9|0)*S-4*S);P[i]=g;sc.add(g);face(i);g.rotation.y=g.userData.ty;return g}
function tw(o,t,ms,cb,e=x=>x<.5?2*x*x:1-2*(1-x)*(1-x)){return new Promise(r=>{const f={};for(const k in t)f[k]=o[k];const s=performance.now();
(function u(n){const p=Math.min(1,(n-s)/ms),q=e(p);for(const k in t)o[k]=f[k]+(t[k]-f[k])*q;cb&&cb();p<1?requestAnimationFrame(u):r()})(s)})}
async function act(i,c,r){const sv={...cam},x=(i%9-4)*S,z=((i/9|0)-4)*S;
await tw(cam,{x,z,d:7.5,el:.5},650);commit(i,c,r);const g=put(i,c);refresh();
await tw(g.position,{y:0},420,null,x=>x*x);sfx('d');
const rg=new THREE.Mesh(new THREE.RingGeometry(.3,.45,16),new THREE.MeshBasicMaterial({color:0xe8d9a0,transparent:true,side:2})),o={s:1,a:.8};
rg.rotation.x=-PI/2;rg.position.set(g.position.x,.06,g.position.z);sc.add(rg);tw(o,{s:2.6,a:0},600,()=>{rg.scale.set(o.s,o.s,o.s);rg.material.opacity=o.a}).then(()=>sc.remove(rg));
await sl(300);await tw(cam,sv,650);if(r.cap.length)await kill(r.cap)}
async function kill(l){sfx('k');await Promise.all(l.map(async k=>{const g=P[k];if(!g)return;delete P[k];const f={r:0,o:1,y:0},d=Math.random()<.5?1:-1;
await tw(f,{r:1.45*d},500,()=>g.rotation.x=f.r,x=>x*x);
await tw(f,{o:0,y:.7},900,()=>{g.position.y=f.y;g.traverse(m=>{if(m.material)m.material.opacity=f.o})});sc.remove(g)}))}
const best=()=>new Promise(r=>{RW.onmessage=e=>r(e.data);RW.postMessage({t:'get'})});
async function ply(i,vt){if(busy||over||turn!=1)return;const r=tm(i,1);if(!r){sfx('h');return}
busy=true;arrow();if(vt)await ct(gt);await act(i,1,r);RW.postMessage({t:'adv',m:i,b:[...B],c:2,ko:koR});
await comp();if(!over&&vt)ot(gt);busy=false;arrow()}
async function comp(){turn=2;await sl(1500);let m=-1,r;for(const k of await best()){r=tm(k[0],2);if(r){m=k[0];break}}
if(m<0){passes++;lastM=-1;refresh();if(passes>=2){await fin();return}turn=1;RW.postMessage({t:'set',b:[...B],c:1,ko:koR});return}
await act(m,2,r);RW.postMessage({t:'adv',m,b:[...B],c:1,ko:koR});turn=1}
async function pp(){if(busy||over||turn!=1)return;busy=true;arrow();const w=gt.classList.contains('open');if(w)await ct(gt);
passes++;lastM=-1;refresh();if(passes>=2){await fin();return}
const e=ar(rm(B));if(e[1]+KM>e[0]){passes++;await fin();return}
RW.postMessage({t:'set',b:[...B],c:2,ko:koR});await comp();if(w&&!over)ot(gt);busy=false;arrow()}
function dead(b){const o=new Float32Array(81),K=100;for(let k=0;k<K;k++){const a=ro(b.slice(),1,-1)[2];for(let i=0;i<81;i++)o[i]+=a[i]==1?1:a[i]==2?-1:0}
return[...Array(81).keys()].filter(i=>b[i]&&(b[i]==1?o[i]<-.6*K:o[i]>.6*K))}
function rm(b){const t=b.slice();for(const k of dead(b))t[k]=0;return t}
async function fin(){over=true;turn=0;busy=true;arrow();bgm('end');const d=dead(B);for(const k of d)B[k]=0;refresh();await kill(d);
const a=ar(B),df=a[0]-a[1]-KM;$('#rt').innerHTML=`<h2>${df>0?'你獲勝':'電腦獲勝'}</h2>黑 ${a[0]} 點　白 ${a[1]} 點 ＋ 貼目 ${KM}<br>相差 ${Math.abs(df)} 點`;$('#res').classList.add('on')}
/* ================= 操作 ================= */
let dg=null;const pn=new THREE.Plane(new THREE.Vector3(0,1,0),0),rc=new THREE.Raycaster(),pt=new THREE.Vector3();
cv.onpointerdown=e=>{dg={x:e.clientX,y:e.clientY,m:0};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!dg)return;const dx=e.clientX-dg.x,dy=e.clientY-dg.y;dg.m+=Math.abs(dx)+Math.abs(dy);dg.x=e.clientX;dg.y=e.clientY;
if(!busy||over){cam.az-=dx*.006;cam.el=Math.max(.25,Math.min(1.45,cam.el+dy*.005))}};
cv.onpointerup=e=>{if(dg&&dg.m<6){rc.setFromCamera({x:e.clientX/innerWidth*2-1,y:-(e.clientY/innerHeight)*2+1},cm);
if(rc.ray.intersectPlane(pn,pt)){const x=Math.round(pt.x/S)+4,y=Math.round(pt.z/S)+4;
if(x>=0&&y>=0&&x<9&&y<9&&Math.hypot(pt.x-(x-4)*S,pt.z-(y-4)*S)<S*.6)ply(y*9+x,false)}}dg=null};
cv.onwheel=e=>{if(!busy||over)cam.d=Math.max(8,Math.min(32,cam.d+e.deltaY*.01))};
big.onclick=e=>{const r=big.getBoundingClientRect(),m=big.width/10,g=(big.width-2*m)/8,x=Math.round(((e.clientX-r.left)*big.width/r.width-m)/g),y=Math.round(((e.clientY-r.top)*big.height/r.height-m)/g);
if(x>=0&&y>=0&&x<9&&y<9)ply(y*9+x,true)};
$('#arrow').onclick=()=>{if(!busy&&!over&&turn==1)ot(gt)};
function rs(){R.setSize(innerWidth,innerHeight,false);cm.aspect=innerWidth/innerHeight;cm.updateProjectionMatrix()}addEventListener('resize',rs);rs();
(function loop(t){requestAnimationFrame(loop);const c=Math.cos(cam.el);cm.position.set(cam.x+cam.d*c*Math.sin(cam.az),cam.d*Math.sin(cam.el),cam.z+cam.d*c*Math.cos(cam.az));cm.lookAt(cam.x,.5,cam.z);
flames.forEach((f,i)=>{f.scale.set(1,1+.25*Math.sin(t/90+i*2),1)});pl.intensity=.8+.15*Math.sin(t/110);
for(const k in P){const u=P[k],d=((u.userData.ty-u.rotation.y+PI)%(2*PI)+2*PI)%(2*PI)-PI;u.rotation.y+=d*.1}R.render(sc,cm)})(0);
newGame();
