'use strict';
/* 特效：真眼、領域、攻擊、刺、釘子 */
const fxm={},FXG=new THREE.Group(),A0=350,AD=THREE.AdditiveBlending,UT={value:0};sc.add(FXG);
const fo=(o,u)=>o.traverse(m=>{const t=m.material;if(!t)return;if(t.isShaderMaterial){t.uniforms.o.value=u}else{if(t.userData.b===undefined)t.userData.b=t.opacity;t.opacity=t.userData.b*u}});
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const rtex=rgb=>ctex(128,(x,w)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,`rgba(${rgb},.9)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(0,0,w,w)});
const streak=ctex(128,(x,w)=>{let g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(255,200,80,0)');g.addColorStop(.42,'rgba(255,215,110,.55)');g.addColorStop(.5,'rgba(255,250,220,1)');g.addColorStop(.58,'rgba(255,215,110,.55)');g.addColorStop(1,'rgba(255,200,80,0)');x.fillStyle=g;x.fillRect(0,0,w,w);
x.globalCompositeOperation='destination-in';g=x.createLinearGradient(0,0,0,w);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.8)');g.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=g;x.fillRect(0,0,w,w)});
const redTex=ctex(256,(x,w)=>{let g=x.createRadialGradient(128,128,10,128,128,120);g.addColorStop(0,'rgba(255,120,100,.2)');g.addColorStop(.55,'rgba(250,100,85,.5)');g.addColorStop(.85,'rgba(235,70,55,.6)');g.addColorStop(1,'rgba(235,70,55,0)');x.fillStyle=g;x.beginPath();x.arc(128,128,125,0,7);x.fill();
for(let i=0;i<46;i++){const a=Math.random()*7,r=30+Math.random()*90;x.fillStyle='rgba(70,12,12,'+(.12+Math.random()*.22)+')';x.beginPath();x.arc(128+Math.cos(a)*r,128+Math.sin(a)*r,6+Math.random()*16,0,7);x.fill()}
for(let i=0;i<90;i++){const a=Math.random()*7,r=100+Math.random()*24;x.fillStyle='rgba(240,80,60,.3)';x.beginPath();x.arc(128+Math.cos(a)*r,128+Math.sin(a)*r,3+Math.random()*9,0,7);x.fill()}});
const mandala=ctex(512,(x,w)=>{x.translate(256,256);x.strokeStyle='rgba(255,225,150,1)';x.fillStyle='rgba(255,225,150,.9)';
for(const[r,l]of[[240,3],[225,1.5],[170,2],[110,2],[60,1.5]]){x.lineWidth=l;x.beginPath();x.arc(0,0,r,0,7);x.stroke()}
x.lineWidth=2;for(let k=0;k<72;k++){x.save();x.rotate(k/72*Math.PI*2);x.beginPath();x.moveTo(225,0);x.lineTo(k%6==0?196:210,0);x.stroke();x.restore()}
for(let k=0;k<12;k++){x.save();x.rotate(k/12*Math.PI*2);x.beginPath();x.moveTo(170,0);x.lineTo(150,-14);x.lineTo(150,14);x.closePath();x.fill();x.beginPath();x.moveTo(110,0);x.lineTo(60,0);x.stroke();x.restore()}
x.lineWidth=1.5;for(let k=0;k<2;k++){x.save();x.rotate(k*Math.PI/6);x.beginPath();for(let j=0;j<6;j++){const a=j/6*Math.PI*2;x[j?'lineTo':'moveTo'](Math.cos(a)*110,Math.sin(a)*110)}x.closePath();x.stroke();x.restore()}});
const goldG=rtex('255,214,110'),goldM=new THREE.MeshBasicMaterial({map:goldG,transparent:true,blending:AD,depthWrite:false});
const psh=new THREE.Shape();psh.moveTo(0,0);psh.quadraticCurveTo(.3,.25,0,.65);psh.quadraticCurveTo(-.3,.25,0,0);
const petalG=new THREE.ShapeGeometry(psh);petalG.rotateX(-PI/2);
const nodeP=(o,i)=>o.position.set(nx(i%9),0,nx(i/9|0));
const VS='varying vec2 vu;void main(){vu=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
/* --- 黑棋真眼：交織的發光絲線 --- */
function filMat(sd){return new THREE.ShaderMaterial({uniforms:{t:UT,o:{value:1},st:{value:1},sd:{value:sd}},transparent:true,depthWrite:false,blending:AD,side:2,vertexShader:VS,
fragmentShader:`varying vec2 vu;uniform float t,o,st,sd;void main(){float y=vu.y,x=vu.x-.5;x+=.07*sin(y*7.+t*1.3+sd)+.04*sin(y*15.-t*2.1+sd*2.);float f=0.;
for(int k=0;k<4;k++){float fk=float(k);float l=abs(sin((x*(5.+fk*1.3)+fk*1.7+sin(y*4.+t*.7+fk+sd)*.8)*3.1416));f+=pow(1.-l,14.)*(.9-fk*.15);}
float env=smoothstep(.5,.05,abs(vu.x-.5))*smoothstep(0.,.12,y)*smoothstep(1.,.55,y);float haze=env*.16*smoothstep(.7,0.,y);
vec3 c=mix(vec3(1.,.78,.35),vec3(1.,.97,.86),clamp(f,0.,1.));float a=(clamp(f,0.,1.)*env+haze)*o*st;gl_FragColor=vec4(c,a);}`})}
function mkEye(p,s){const o=new THREE.Group();nodeP(o,p);
for(let k=0;k<3;k++){const m=filMat(k*2.1+p);m.uniforms.st.value=s<1?.55:.8;const pl=new THREE.Mesh(new THREE.PlaneGeometry(2.4*s,4.4*s),m);pl.position.y=2.2*s;pl.rotation.y=k*PI/3;o.add(pl)}
const gd=new THREE.Mesh(new THREE.PlaneGeometry(2.6*s,2.6*s),goldM.clone());gd.material.opacity=.4;gd.rotation.x=-PI/2;gd.position.y=.08;o.add(gd);
const N=8,pg=new THREE.BufferGeometry(),ph=[],ps=new Float32Array(N*3);for(let i=0;i<N;i++){ph.push([Math.random(),(Math.random()-.5)*1.1*s,(Math.random()-.5)*1.1*s])}pg.setAttribute('position',new THREE.BufferAttribute(ps,3));
o.add(new THREE.Points(pg,new THREE.PointsMaterial({color:0xfff2c0,size:.14,transparent:true,blending:AD,depthWrite:false,opacity:.8})));
o.userData.tick=(dt,t)=>{for(let i=0;i<N;i++){const q=ph[i],h=((q[0]+t/6000)%1);ps[i*3]=q[1]+Math.sin(t/700+i)*.1;ps[i*3+1]=h*3.6*s;ps[i*3+2]=q[2]}pg.attributes.position.needsUpdate=true};return o}
/* --- 白棋真眼：飄在眼區域上方的能量場 --- */
function mkEyeW(pts){const o=new THREE.Group();let cx=0,cz=0;for(const i of pts){cx+=nx(i%9);cz+=nx(i/9|0)}cx/=pts.length;cz/=pts.length;o.position.set(cx,0,cz);
let R=1.4;for(const i of pts)R=Math.max(R,Math.hypot(nx(i%9)-cx,nx(i/9|0)-cz)+1.2);
const m=new THREE.MeshBasicMaterial({map:redTex,transparent:true,depthWrite:false,side:2,opacity:.6}),L=[];
for(let k=0;k<3;k++){const pl=new THREE.Mesh(new THREE.CircleGeometry(R,36),m);pl.rotation.x=-PI/2;pl.position.y=1.3+k*.5;pl.rotation.z=k*2;o.add(pl);L.push(pl)}
for(let k=0;k<2;k++){const pl=new THREE.Mesh(new THREE.PlaneGeometry(R*2,R*1.1),m);pl.position.y=1.9;pl.rotation.y=k*PI/2+.4;o.add(pl);L.push(pl)}
o.userData.tick=(dt,t)=>{L.forEach((p,i)=>{const w=t/1000;if(i<3){p.rotation.z+=dt*(i%2?.12:-.09);p.position.y=1.3+i*.5+.12*Math.sin(w*.9+i);p.position.x=.15*Math.sin(w*.5+i*2)}else{p.position.x=.2*Math.sin(w*.6+i);p.scale.set(1+.05*Math.sin(w*1.1+i),1+.08*Math.sin(w*.8+i),1)}});o.scale.setScalar(1+.04*Math.sin(t/900))};return o}
/* --- 領域：邊界輪廓 --- */
function outline(pts){const set=new Set(pts),h=S/2,E=new Map(),all=[],key=a=>a[0].toFixed(2)+','+a[1].toFixed(2),add=(a,b)=>{const e={a,b,u:0};all.push(e);const k=key(a);if(!E.has(k))E.set(k,[]);E.get(k).push(e)};
for(const i of pts){const x=nx(i%9),z=nx(i/9|0),X=i%9,Y=i/9|0;
if(!(Y>0&&set.has(i-9)))add([x-h,z-h],[x+h,z-h]);if(!(X<8&&set.has(i+1)))add([x+h,z-h],[x+h,z+h]);
if(!(Y<8&&set.has(i+9)))add([x+h,z+h],[x-h,z+h]);if(!(X>0&&set.has(i-1)))add([x-h,z+h],[x-h,z-h])}
const loops=[];for(const e0 of all){if(e0.u)continue;const lp=[];let e=e0;while(e&&!e.u){e.u=1;lp.push(e);e=(E.get(key(e.b))||[]).find(q=>!q.u)}loops.push(lp)}return loops}
function bandGeo(loops,mode){const pos=[],ar=[],lt=[],hy=[],idx=[];let n=0;
for(const lp of loops){let L=0;for(const e of lp)L+=Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1]);let c=0;
for(const e of lp){const dx=e.b[0]-e.a[0],dz=e.b[1]-e.a[1],l=Math.hypot(dx,dz),a0=c/L,a1=(c+l)/L,nx_=-dz/l*.09,nz=dx/l*.09;c+=l;
if(mode==0){pos.push(e.a[0]-nx_,.1,e.a[1]-nz,e.a[0]+nx_,.1,e.a[1]+nz,e.b[0]+nx_,.1,e.b[1]+nz,e.b[0]-nx_,.1,e.b[1]-nz);hy.push(0,0,0,0)}
else{pos.push(e.a[0],.1,e.a[1],e.a[0],2.8,e.a[1],e.b[0],2.8,e.b[1],e.b[0],.1,e.b[1]);hy.push(0,1,1,0)}
ar.push(a0,a0,a1,a1);lt.push(L,L,L,L);idx.push(n,n+1,n+2,n,n+2,n+3);n+=4}}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('ar',new THREE.Float32BufferAttribute(ar,1));g.setAttribute('lt',new THREE.Float32BufferAttribute(lt,1));g.setAttribute('hy',new THREE.Float32BufferAttribute(hy,1));g.setIndex(idx);return g}
const BV='attribute float ar,lt,hy;varying float va,vl,vh;void main(){va=ar;vl=lt;vh=hy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const bandMat=fs=>new THREE.ShaderMaterial({uniforms:{t:UT,o:{value:1},st:{value:0}},transparent:true,depthWrite:false,blending:AD,side:2,vertexShader:BV,fragmentShader:'varying float va,vl,vh;uniform float t,o,st;'+fs});
/* --- 黑棋領域：金色外框＋光幕＋旋轉紋樣＋高處鋸齒 --- */
function mkDomB(w){const o=new THREE.Group(),pts=w.pts,loops=outline(pts),T={};
T.ol=new THREE.Mesh(bandGeo(loops,0),bandMat('void main(){float p=fract(t*.07);float d=abs(fract(va-p+.5)-.5)*vl;float pulse=exp(-d*d*1.2)*1.8;float a=(.55+.15*sin(t*1.2)+pulse)*o*st;gl_FragColor=vec4(1.,.84+.1*pulse,.5+.25*pulse,clamp(a,0.,1.));}'));
T.cu=new THREE.Mesh(bandGeo(loops,1),bandMat('void main(){float w=.6+.4*sin(va*vl*2.5+t*1.4+vh*4.);float a=pow(1.-vh,1.4)*.5*w*o*st*(.85+.15*sin(t*1.2));gl_FragColor=vec4(1.,.82,.45,a);}'));
o.add(T.ol,T.cu);const ey=w.ey;let ex=0,ez=0;for(const i of ey){ex+=nx(i%9);ez+=nx(i/9|0)}ex/=ey.length;ez/=ey.length;let md=0;for(const i of pts)md=Math.max(md,Math.hypot(nx(i%9)-ex,nx(i/9|0)-ez));
const rr=Math.max(S*1.4,Math.min(S*3.4,md+S*.4));T.rg=new THREE.Mesh(new THREE.PlaneGeometry(rr*2,rr*2),new THREE.MeshBasicMaterial({map:mandala,transparent:true,blending:AD,depthWrite:false,side:2,opacity:.0}));T.rg.userData.b=.75;
T.rg.rotation.x=-PI/2;T.rg.position.set(ex,.12,ez);o.add(T.rg);
T.zz=[];for(let k=0;k<4;k++){const v=[];const L=2.2+Math.random()*1.4;for(let j=0;j<=6;j++)v.push(j/6*L-L/2,(j%2?.4:-.4),0);
const ln=new THREE.Line(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(v,3)),new THREE.LineBasicMaterial({color:0xf0cf80,transparent:true,opacity:.0,blending:AD}));ln.material.userData.b=.55;
ln.position.set(ex+(Math.random()-.5)*md*2,3.2+Math.random()*1.8,ez+(Math.random()-.5)*md*2);ln.rotation.y=Math.random()*PI;o.add(ln);T.zz.push(ln)}
o.userData.tick=(dt,t,age,u)=>{const br=.85+.15*Math.sin(t/800);T.ol.material.uniforms.st.value=ss(.25,1,age)*br;T.cu.material.uniforms.st.value=ss(1.9,2.9,age);
const s3=ss(3.2,3.9,age);T.rg.material.opacity=.75*s3*u*br;T.rg.rotation.z+=dt*.18;const fl=age>3.3?Math.exp(-(age-3.3)*3):0;T.rg.scale.setScalar(1+.3*fl);T.rg.material.opacity=Math.min(1,T.rg.material.opacity*(1+fl));
T.zz.forEach((l,i)=>{l.material.opacity=.55*s3*u;l.position.y+=Math.sin(t/900+i)*dt*.2;l.rotation.y+=dt*(.1+i*.03)})};return o}
/* --- 白棋領域：地板花瓣＋飄花，隨音檔分階段 --- */
function mkDomW(w){const o=new THREE.Group(),pts=w.pts,ps=new Set(pts),ey=w.ey,nP=pts.length*18,nF=pts.length*4,
m1=new THREE.InstancedMesh(petalG,new THREE.MeshBasicMaterial({side:2,transparent:true,opacity:.88,depthWrite:false}),nP),m2=new THREE.InstancedMesh(petalG,new THREE.MeshBasicMaterial({side:2,transparent:true,opacity:.8,depthWrite:false}),nF),
dm=new THREE.Object3D(),cols=[0x5a0a10,0x7a1018,0x9a1a22,0x3d070b],bs=[],cen=ey.map(i=>[nx(i%9),nx(i/9|0)]);
for(let n=0;n<nP;n++){const i=pts[n%pts.length],j=NB[i][Math.random()*NB[i].length|0],t=ps.has(j)&&Math.random()<.4?Math.random()*.5:0,
x=nx(i%9)+(nx(j%9)-nx(i%9))*t+(Math.random()-.5)*S*1.3,z=nx(i/9|0)+(nx(j/9|0)-nx(i/9|0))*t+(Math.random()-.5)*S*1.3;
bs.push({x,z,r:Math.random()*7,s:.5+Math.random()*.9,d:Math.min(...cen.map(c=>Math.hypot(c[0]-x,c[1]-z)))});m1.setColorAt(n,new THREE.Color(cols[Math.random()*4|0]))}
const fl=[];for(let n=0;n<nF;n++){const i=pts[n%pts.length];fl.push({x:nx(i%9)+(Math.random()-.5)*S,z:nx(i/9|0)+(Math.random()-.5)*S,ph:Math.random(),d:n/nF});m2.setColorAt(n,new THREE.Color(cols[1+(Math.random()*2|0)]))}
m1.instanceColor.needsUpdate=m2.instanceColor.needsUpdate=true;o.add(m1,m2);
o.userData.tick=(dt,t,age)=>{if(age<3){bs.forEach((b,n)=>{const u=ss(0,1,(age*4.5-b.d)/1.6);dm.position.set(b.x,.05+(n%7)*.004,b.z);dm.rotation.set(0,b.r,0);dm.scale.setScalar(b.s*u*1.2);dm.updateMatrix();m1.setMatrixAt(n,dm.matrix)});m1.instanceMatrix.needsUpdate=true}
const g=ss(2.5,3.8,age),f1=age>2.75?Math.exp(-(age-2.75)*5):0,f2=age>3.75?Math.exp(-(age-3.75)*5):0;m1.material.color.setScalar(1+.9*(f1+f2));m2.material.color.setScalar(1+.6*(f1+f2));
fl.forEach((f,n)=>{const h=((f.ph+t/5000)%1)*3.4,vis=f.d<g?1:0;dm.position.set(f.x+Math.sin(t/900+f.ph*9)*.4,h+.3,f.z+Math.cos(t/1100+f.ph*7)*.3);dm.rotation.set(t/700+f.ph,t/500,0);dm.scale.setScalar(.9*vis);dm.updateMatrix();m2.setMatrixAt(n,dm.matrix)});m2.instanceMatrix.needsUpdate=true};return o}
function analyze(b){const id=new Int16Array(81).fill(-1),ch=[];
for(let i=0;i<81;i++)if(b[i]&&id[i]<0){const c=b[i],s=[i];id[i]=ch.length;for(let k=0;k<s.length;k++)for(const j of NB[s[k]])if(b[j]==c&&id[j]<0){id[j]=ch.length;s.push(j)}ch.push({c,st:s,e:[]})}
const sn=new Uint8Array(81),eyes=[];
for(let i=0;i<81;i++)if(!b[i]&&!sn[i]){const pts=[i],ids=new Set();sn[i]=1;for(let k=0;k<pts.length;k++)for(const j of NB[pts[k]]){if(b[j])ids.add(id[j]);else if(!sn[j]){sn[j]=1;pts.push(j)}}
if(ids.size==1&&pts.length<=7){const ci=[...ids][0];eyes.push({c:ch[ci].c,pts});ch[ci].e.push(pts)}}
const dom=[];for(const q of ch)if(q.e.length>=2){const ey=q.e.flat(),all=[...q.st,...ey];dom.push({c:q.c,pts:all,ey,key:q.c+':'+all.slice().sort((a,b)=>a-b).join(',')})}
return{eyes,dom}}
function syncFx(b){const an=analyze(b),want={},add=[0,0,0],ds=[0,0,0];FX2.eyes=an.eyes;FX2.dom=an.dom;
for(const e of an.eyes){if(e.c==1)for(const p of e.pts)want['e1:'+p]={t:'e1',p,s:e.pts.length>1?.65:1};else want['e2:'+e.pts.slice().sort((a,c)=>a-c).join(',')]={t:'e2',pts:e.pts}}
for(const d of an.dom)want['d'+d.key]={t:'d',d};
for(const k in want){const w=want[k];if(fxm[k]&&fxm[k].t)continue;if(fxm[k])FXG.remove(fxm[k].o);let o,age=0;
if(w.t=='e1')o=mkEye(w.p,w.s);else if(w.t=='e2')o=mkEyeW(w.pts);else{o=w.d.c==1?mkDomB(w.d):mkDomW(w.d);if(Object.keys(fxm).some(q=>q[0]=='d'&&fxm[q].d.c==w.d.c&&fxm[q].d.pts.some(p=>w.d.pts.includes(p))))age=5;else ds[w.d.c]=1}
fxm[k]={o,u:0,t:1,age,d:w.d};FXG.add(o);if(w.t[0]=='e')add[w.t[1]]=1}
for(const k in fxm)if(!want[k])fxm[k].t=0;
if(ds[1]||ds[2]){if(ds[1])sfxf('domb');if(ds[2])sfxf('domw')}else{if(add[1])sfxf('eyeb');if(add[2])sfxf('eyew')}
return ds[1]||ds[2]?2:(add[1]||add[2]?1:0)}
function clearFx(){for(const k in fxm){FXG.remove(fxm[k].o);delete fxm[k]}FX2.eyes=[];FX2.dom=[]}
function fxTick(dt,t){UT.value=t/1000;for(const k in fxm){const e=fxm[k];e.age+=dt;e.u=Math.max(0,Math.min(1,e.u+(e.t?dt/.8:-dt/.8)));fo(e.o,e.u);e.o.userData.tick&&e.o.userData.tick(dt,t,e.age,e.u);if(!e.t&&e.u<=0){FXG.remove(e.o);delete fxm[k]}}}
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
