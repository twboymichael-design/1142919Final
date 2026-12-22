'use strict';
/* 特效：真眼、領域、攻擊、刺、釘子 */
const fxm={},FXG=new THREE.Group(),A0=350,AD=THREE.AdditiveBlending;sc.add(FXG);
const fo=(o,u)=>o.traverse(m=>{const t=m.material;if(t){if(t.userData.b===undefined)t.userData.b=t.opacity;t.opacity=t.userData.b*u}});
const rtex=rgb=>ctex(128,(x,w)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,`rgba(${rgb},.9)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(0,0,w,w)});
const streak=ctex(128,(x,w)=>{let g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(255,200,80,0)');g.addColorStop(.42,'rgba(255,215,110,.55)');g.addColorStop(.5,'rgba(255,250,220,1)');g.addColorStop(.58,'rgba(255,215,110,.55)');g.addColorStop(1,'rgba(255,200,80,0)');x.fillStyle=g;x.fillRect(0,0,w,w);
x.globalCompositeOperation='destination-in';g=x.createLinearGradient(0,0,0,w);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.8)');g.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=g;x.fillRect(0,0,w,w)});
const redTex=ctex(256,(x,w)=>{let g=x.createRadialGradient(128,128,10,128,128,120);g.addColorStop(0,'rgba(255,120,100,.15)');g.addColorStop(.55,'rgba(250,100,85,.55)');g.addColorStop(.85,'rgba(235,70,55,.75)');g.addColorStop(1,'rgba(235,70,55,0)');x.fillStyle=g;x.beginPath();x.arc(128,128,125,0,7);x.fill();
for(let i=0;i<40;i++){const a=Math.random()*7,r=80+Math.random()*40;x.fillStyle='rgba(70,12,12,'+(.15+Math.random()*.25)+')';x.beginPath();x.arc(128+Math.cos(a)*r,128+Math.sin(a)*r,4+Math.random()*10,0,7);x.fill()}
for(let i=0;i<80;i++){const a=Math.random()*7,r=112+Math.random()*14;x.fillStyle='rgba(240,80,60,.35)';x.beginPath();x.arc(128+Math.cos(a)*r,128+Math.sin(a)*r,2+Math.random()*5,0,7);x.fill()}});
const goldG=rtex('255,214,110'),goldM=new THREE.MeshBasicMaterial({map:goldG,transparent:true,blending:AD,depthWrite:false});
const psh=new THREE.Shape();psh.moveTo(0,0);psh.quadraticCurveTo(.3,.25,0,.65);psh.quadraticCurveTo(-.3,.25,0,0);
const petalG=new THREE.ShapeGeometry(psh);petalG.rotateX(-PI/2);
const nodeP=(o,i)=>o.position.set(nx(i%9),0,nx(i/9|0));
/* --- 真眼 --- */
function mkEye(c,p,s){const o=new THREE.Group();nodeP(o,p);
if(c==1){const m=new THREE.MeshBasicMaterial({map:streak,transparent:true,blending:AD,depthWrite:false,side:2,opacity:s<1?.5:.9});
for(let k=0;k<2;k++){const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.5*s,5.5*s),m);pl.position.y=2.75*s;pl.rotation.y=k*PI/2;o.add(pl)}
const gd=new THREE.Mesh(new THREE.PlaneGeometry(2.8*s,2.8*s),goldM.clone());gd.material.opacity=.8;gd.rotation.x=-PI/2;gd.position.y=.08;o.add(gd);
o.userData.tick=(dt,t)=>{o.scale.y=1+.1*Math.sin(t/200+p)}}
else{const m=new THREE.MeshBasicMaterial({map:redTex,transparent:true,depthWrite:false,side:2,opacity:s<1?.5:.8}),rg=new THREE.Group();rg.position.y=2.5*s;
for(let k=0;k<3;k++){const d=new THREE.Mesh(new THREE.CircleGeometry(1.6*s,24),m);d.rotation.y=k*PI/3;rg.add(d)}o.add(rg);
o.userData.tick=(dt,t)=>{rg.rotation.y+=dt*.5;rg.scale.setScalar(1+.06*Math.sin(t/300+p))}}
return o}
/* --- 領域 --- */
function mkDom(w){const o=new THREE.Group(),pts=w.pts,ps=new Set(pts);
if(w.c==1){const lm=new THREE.LineBasicMaterial({color:0xf0cf80,transparent:true,opacity:.75});
for(const i of pts){if(B[i]){const d=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),goldM.clone());d.material.opacity=.45;d.rotation.x=-PI/2;d.position.set(nx(i%9),.06,nx(i/9|0));o.add(d)}
for(const j of NB[i])if(j>i&&ps.has(j)){for(const yy of [.18,.9]){const a=[nx(i%9),nx(i/9|0)],b=[nx(j%9),nx(j/9|0)],v=[];
for(let k=0;k<=7;k++){const t=k/7,off=(k%2?1:-1)*(k==0||k==7?0:.2+Math.random()*.3),px=a[0]+(b[0]-a[0])*t,pz=a[1]+(b[1]-a[1])*t;
v.push(px+(b[1]-a[1])/S*off,yy+Math.random()*.15,pz-(b[0]-a[0])/S*off)}
const g=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(v,3));o.add(new THREE.Line(g,lm))}}}
o.userData.tick=(dt,t)=>{o.position.y=.12*Math.sin(t/700)};return o}
const ey=w.ey,nP=pts.length*16,m1=new THREE.InstancedMesh(petalG,new THREE.MeshBasicMaterial({side:2,transparent:true,opacity:.88,depthWrite:false}),nP),
nF=pts.length*3,m2=new THREE.InstancedMesh(petalG,new THREE.MeshBasicMaterial({side:2,transparent:true,opacity:.8,depthWrite:false}),nF),dm=new THREE.Object3D(),cols=[0x5a0a10,0x7a1018,0x9a1a22,0x3d070b],bs=[];
const cen=ey.map(i=>[nx(i%9),nx(i/9|0)]);
for(let n=0;n<nP;n++){const i=pts[n%pts.length],j=NB[i][Math.random()*NB[i].length|0],t=ps.has(j)&&Math.random()<.4?Math.random()*.5:0,
x=nx(i%9)+(nx(j%9)-nx(i%9))*t+(Math.random()-.5)*S*1.3,z=nx(i/9|0)+(nx(j/9|0)-nx(i/9|0))*t+(Math.random()-.5)*S*1.3;
bs.push({x,z,r:Math.random()*7,s:.5+Math.random()*.9,d:Math.min(...cen.map(c=>Math.hypot(c[0]-x,c[1]-z)))});m1.setColorAt(n,new THREE.Color(cols[Math.random()*4|0]))}
const fl=[];for(let n=0;n<nF;n++){const i=pts[n%pts.length];fl.push({x:nx(i%9)+(Math.random()-.5)*S,z:nx(i/9|0)+(Math.random()-.5)*S,ph:Math.random()});m2.setColorAt(n,new THREE.Color(cols[1+(Math.random()*2|0)]))}
m1.instanceColor.needsUpdate=m2.instanceColor.needsUpdate=true;o.add(m1,m2);
o.userData.tick=(dt,t,age)=>{if(age<2.6){bs.forEach((b,n)=>{const u=Math.max(0,Math.min(1,(age*3.2-b.d)/1.4));dm.position.set(b.x,.05+(n%7)*.004,b.z);dm.rotation.set(0,b.r,0);dm.scale.setScalar(b.s*u*1.2);dm.updateMatrix();m1.setMatrixAt(n,dm.matrix)});m1.instanceMatrix.needsUpdate=true}
fl.forEach((f,n)=>{const h=((f.ph+t/5000)%1)*3.4;dm.position.set(f.x+Math.sin(t/900+f.ph*9)*.4,h+.3,f.z+Math.cos(t/1100+f.ph*7)*.3);dm.rotation.set(t/700+f.ph,t/500,0);dm.scale.setScalar(.9);dm.updateMatrix();m2.setMatrixAt(n,dm.matrix)});m2.instanceMatrix.needsUpdate=true};
return o}
function analyze(b){const id=new Int16Array(81).fill(-1),ch=[];
for(let i=0;i<81;i++)if(b[i]&&id[i]<0){const c=b[i],s=[i];id[i]=ch.length;for(let k=0;k<s.length;k++)for(const j of NB[s[k]])if(b[j]==c&&id[j]<0){id[j]=ch.length;s.push(j)}ch.push({c,st:s,e:[]})}
const sn=new Uint8Array(81),eyes=[];
for(let i=0;i<81;i++)if(!b[i]&&!sn[i]){const pts=[i],ids=new Set();sn[i]=1;for(let k=0;k<pts.length;k++)for(const j of NB[pts[k]]){if(b[j])ids.add(id[j]);else if(!sn[j]){sn[j]=1;pts.push(j)}}
if(ids.size==1){const ci=[...ids][0];eyes.push({c:ch[ci].c,pts});ch[ci].e.push(pts)}}
const dom=[];for(const q of ch)if(q.e.length>=2){const ey=q.e.flat(),all=[...q.st,...ey];dom.push({c:q.c,pts:all,ey,key:q.c+':'+all.slice().sort((a,b)=>a-b).join(',')})}
return{eyes,dom}}
function syncFx(b){const an=analyze(b),want={},add=[0,0,0];FX2.eyes=an.eyes;FX2.dom=an.dom;
for(const e of an.eyes)for(const p of e.pts)want['e'+e.c+':'+p]={t:'e',c:e.c,p,s:e.pts.length>1?.65:1};
for(const d of an.dom)want['d'+d.key]={t:'d',d};
for(const k in want)if(!fxm[k]||!fxm[k].t){if(fxm[k]){FXG.remove(fxm[k].o)}const w=want[k],o=w.t=='e'?mkEye(w.c,w.p,w.s):mkDom(w.d);fxm[k]={o,u:0,t:1,age:0};FXG.add(o);if(w.t=='e')add[w.c]=1}
for(const k in fxm)if(!want[k])fxm[k].t=0;
if(add[1])sfxf('eyeb');if(add[2])sfxf('eyew');return add[1]||add[2]}
function clearFx(){for(const k in fxm){FXG.remove(fxm[k].o);delete fxm[k]}FX2.eyes=[];FX2.dom=[]}
function fxTick(dt,t){for(const k in fxm){const e=fxm[k];e.age+=dt;e.u=Math.max(0,Math.min(1,e.u+(e.t?dt/.8:-dt/.8)));fo(e.o,e.u);e.o.userData.tick&&e.o.userData.tick(dt,t,e.age);if(!e.t&&e.u<=0){FXG.remove(e.o);delete fxm[k]}}}
/* --- 提子：配對攻擊 --- */
const KFW=[[0,0,0],[.35,0,0],[.5,-2.9,-.3],[.7,-1.45,.5],[1.05,-1.45,.5],[1.35,0,0]],KFB=[[0,0,0],[.35,0,0],[.5,-2.8,-.1],[.8,-2.8,-.1],[.92,-.2,.3],[1.2,-.2,.3],[1.7,0,0]];
function pose(g,c,t){const K=c==2?KFW:KFB;let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],u=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0]))),s=u*u*(3-2*u),
ar=a[1]+(b[1]-a[1])*s,ln=a[2]+(b[2]-a[2])*s;g.userData.arm.rotation.x=ar;g.userData.m.rotation.x=ln*.5;g.userData.m.position.z=ln*(c==2?.6:.2)}
const hemi=new THREE.SphereGeometry(1,20,10,0,PI*2,0,PI/2);
function burst(x,z,r1,ms,col=0xffe9a0,y=.07){const m=new THREE.Mesh(new THREE.RingGeometry(.5,.8,24),new THREE.MeshBasicMaterial({color:col,transparent:true,blending:AD,side:2,depthWrite:false})),o={s:.4,a:.9};
m.rotation.x=-PI/2;m.position.set(x,y,z);sc.add(m);tw(o,{s:r1,a:0},ms,()=>{m.scale.setScalar(o.s);m.material.opacity=o.a},x=>x).then(()=>sc.remove(m))}
function shock(a){const m=new THREE.Mesh(hemi,new THREE.MeshBasicMaterial({color:0xffd86a,transparent:true,blending:AD,side:2,depthWrite:false})),o={s:.3,a:.6};
m.position.set(nx(a%9),.05,nx(a/9|0));sc.add(m);tw(o,{s:S*1.05,a:0},300,()=>{m.scale.setScalar(o.s);m.material.opacity=o.a},x=>x).then(()=>sc.remove(m))}
async function atk(a,v,c,gain){const g=P[a];if(!g)return kill([v]);g.userData.ty=ang(a,v);await sl(A0);
const w=c==2,T=w?1.35:1.7,ts=w?.5:.92;sfxf(w?'atkw':'atkb',(w?.38:.5)*1000,gain);
const o={t:0},done=tw(o,{t:1},T*1000,()=>pose(g,c,o.t*T),x=>x).then(()=>pose(g,c,0));
await sl(ts*1000);if(!w){shock(a);await sl(300)}await kill([v]);await done}
async function spikeFx(v,gain){await sl(A0+500);const g=new THREE.Group(),x0=nx(v%9),z0=nx(v/9|0);g.position.set(x0,0,z0);sc.add(g);
const bm=(c,o={})=>new THREE.MeshBasicMaterial({color:c,transparent:true,side:2,depthWrite:false,...o}),dark=M(0x5a0d12),pale=M(0xe9c9cf),sh=new THREE.Group(),tl=.26+Math.random()*.26,az=Math.random()*PI*2;
sh.rotation.set(Math.sin(az)*tl,0,Math.cos(az)*tl);const gs=new THREE.ConeGeometry(.34,4.2,6);gs.translate(0,2.1,0);sh.add(new THREE.Mesh(gs,dark));
for(let k=0;k<3;k++)for(const s of [-1,1]){const b=new THREE.Mesh(new THREE.ConeGeometry(.4,.95,3),pale);b.scale.z=.15;b.position.set(s*.42,1+k*1.05,0);b.rotation.z=-s*1.15;sh.add(b)}
sh.scale.y=.05;g.add(sh);const rg=new THREE.Mesh(new THREE.RingGeometry(.6,1.9,20),bm(0xff2a2a,{blending:AD,opacity:.7}));rg.rotation.x=-PI/2;rg.position.y=.06;g.add(rg);
for(let k=0;k<6;k++){const a=k/6*PI*2+Math.random(),l=1.6+Math.random()*1.2,gg=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([0,.08,0,Math.cos(a)*l*.4,.08,Math.sin(a)*l*.4,Math.cos(a)*l,.08,Math.sin(a)*l],3));
g.add(new THREE.Line(gg,new THREE.LineBasicMaterial({color:0xff3a30,transparent:true,opacity:.85})))}
const ps=[];for(let k=0;k<9;k++){const p=new THREE.Mesh(petalG,bm(0xc01a22,{opacity:.9}));p.scale.setScalar(.9);g.add(p);ps.push({p,v:[(Math.random()-.5)*3,3+Math.random()*3,(Math.random()-.5)*3],r:Math.random()*5})}
const o={t:0,s:.05},sc0=1;sfxf('spike',0,gain);tw(o,{s:1},160,()=>sh.scale.y=o.s,x=>1-(1-x)*(1-x)*(1-x));
tw(o,{t:1.3},1300,()=>ps.forEach(q=>{q.p.position.set(q.v[0]*o.t,q.v[1]*o.t-4.5*o.t*o.t+.2,q.v[2]*o.t);q.p.rotation.set(o.t*3+q.r,q.r,o.t*2)}),x=>x);
await kill([v],{fx:[g]})}
async function nailFx(v,gain){await sl(A0+720);const g=new THREE.Group(),x0=nx(v%9),z0=nx(v/9|0);g.position.set(x0,9,z0);sc.add(g);
const gm=()=>new THREE.MeshBasicMaterial({color:0xffe9a0,transparent:true,blending:AD,depthWrite:false});
const sh=new THREE.Mesh(new THREE.ConeGeometry(.14,2.6,5),gm());sh.rotation.x=PI;sh.position.y=1.3;g.add(sh);
const w1=new THREE.Mesh(new THREE.BoxGeometry(1.2,.14,.22),gm());w1.position.y=2.6;g.add(w1);
for(const s of [-1,1]){const w=new THREE.Mesh(new THREE.BoxGeometry(.5,.12,.2),gm());w.position.set(s*.5,2.45,0);w.rotation.z=s*.7;g.add(w)}
const tr=new THREE.Mesh(new THREE.PlaneGeometry(.6,7),new THREE.MeshBasicMaterial({map:streak,transparent:true,blending:AD,depthWrite:false,side:2}));tr.position.y=6;g.add(tr);
const hl=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.4),goldM.clone());hl.position.y=2.6;g.add(hl);
sfxf('nail',0,gain);await tw(g.position,{y:0},500,null,x=>x*x);g.remove(tr);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(5,5),goldM.clone()),o={s:.3,a:1};fl.rotation.x=-PI/2;fl.position.set(x0,.1,z0);sc.add(fl);
tw(o,{s:1.5,a:0},380,()=>{fl.scale.setScalar(o.s);fl.material.opacity=o.a},x=>x).then(()=>sc.remove(fl));burst(x0,z0,S*1.1,420);
await kill([v],{fx:[g]})}
async function capPhase(c,r){const V=r.cap,vc=3-c,adj=V.map(v=>NB[v].filter(j=>B[j]==c&&P[j]).sort(()=>Math.random()-.5)),mt={};
const tryv=(vi,seen)=>{for(const a of adj[vi]){if(seen.has(a))continue;seen.add(a);if(!(a in mt)||tryv(mt[a],seen)){mt[a]=vi;return true}}return false};
V.forEach((_,vi)=>tryv(vi,new Set()));const m2={};for(const a in mt)m2[mt[a]]=+a;const gain=1/Math.sqrt(V.length);
await Promise.all(V.map((v,vi)=>{if(vi in m2)return atk(m2[vi],v,c,gain);if(!adj[vi].length)return vc==1?spikeFx(v,gain):nailFx(v,gain);
return sl(A0+(vc==1?500:1220)).then(()=>kill([v]))}))}
async function kill(l,o={}){await Promise.all(l.map(async k=>{const g=P[k];if(!g)return;delete P[k];const f={r:0,o:1,y:0},d=Math.random()<.5?1:-1,fx=o.fx||[];
g.traverse(m=>{if(m.material)m.material.transparent=true});
await tw(f,{r:1.45*d},500,()=>g.userData.m.rotation.x=f.r,x=>x*x);
await tw(f,{o:0,y:.8},900,()=>{g.position.y=f.y;fo(g,f.o);fx.forEach(e=>fo(e,f.o))});sc.remove(g);fx.forEach(e=>sc.remove(e))}))}
newGame();
