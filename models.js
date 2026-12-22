'use strict';
/* 高面數角色模型：幾何合併成少數 Mesh（頂點上色），模型只建立一次，之後共用 */
const V3=THREE.Vector3,M4=THREE.Matrix4,Cc=THREE.Color;
const pr=(g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1,jit=0)=>({g,col:new Cc(col),jit,m:new M4().compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new V3(sx,sy,sz))});
function merge(list){const gs=list.map(p=>p.g.index?p.g.toNonIndexed():p.g);let n=0;gs.forEach(g=>n+=g.attributes.position.count);
const pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3),v=new V3(),nm=new THREE.Matrix3();let o=0;
list.forEach((p,k)=>{const g=gs[k],a=g.attributes.position,b=g.attributes.normal,j=1+(p.jit||0)*(Math.random()-.5);nm.getNormalMatrix(p.m);
for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(p.m);pos.set([v.x,v.y,v.z],o*3);v.fromBufferAttribute(b,i).applyMatrix3(nm).normalize();nor.set([v.x,v.y,v.z],o*3);col.set([p.col.r*j,p.col.g*j,p.col.b*j],o*3);o++}});
const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(pos,3));r.setAttribute('normal',new THREE.BufferAttribute(nor,3));r.setAttribute('color',new THREE.BufferAttribute(col,3));return r}
const sph=(r,w=22,h=16)=>new THREE.SphereGeometry(r,w,h),cyl=(a,b,h,s=18)=>new THREE.CylinderGeometry(a,b,h,s),box=(w,h,d)=>new THREE.BoxGeometry(w,h,d),
lathe=(p,s=30)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(q[0],q[1])),s),
tube=(pts,r,seg=16,rad=7)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q=>new V3(...q))),seg,r,rad);
function ext(pts,depth,bev=.01,seg=6){const s=new THREE.Shape();pts.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev,bevelSegments:2,curveSegments:seg});g.translate(0,0,-depth/2);return g}
function petal(len,wid,th,curl,tw){const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(wid*.95,len*.12,wid*.8,len*.78,0,len);s.bezierCurveTo(-wid*.8,len*.78,-wid*.95,len*.12,0,0);
const g=new THREE.ExtrudeGeometry(s,{depth:th,bevelEnabled:true,bevelThickness:th*.45,bevelSize:wid*.1,bevelSegments:2,curveSegments:7});g.translate(0,0,-th/2);
const a=g.attributes.position;for(let i=0;i<a.count;i++){const y=a.getY(i)/len;a.setZ(i,a.getZ(i)+curl*len*y*y);a.setX(i,a.getX(i)+tw*len*y*y)}g.computeVertexNormals();return g}
function build(c){const body=[],arm=[],add=(l,...a)=>l.push(pr(...a));
if(c==2){/* ===== 白棋：紅色花瓣頭 ===== */
const R1=0x7d171b,R2=0xa8272b,R3=0xc9443f,RD=0x4a0a0e,SK=0xe8dad4;
for(const s of [-1,1]){add(body,cyl(.125,.105,.8,14),0x3a0c10,s*.15,.45,0);add(body,box(.17,.1,.34),0x0c0809,s*.15,.06,.07)}
add(body,lathe([[0,.72],[.34,.72],[.38,.95],[.33,1.25],[.3,1.4],[.12,1.52],[0,1.54]]),R1,0,0,0,0,0,0,1.12,1,.85,.18);
add(body,box(.22,.5,.06),0xe9e9e4,0,1.1,.3,.1);add(body,box(.07,.42,.05),0xa5121a,0,1.05,.335);add(body,sph(.06,10,8),0xa5121a,0,1.3,.33);
add(body,box(.2,.12,.06),0xdedcd6,-.1,1.38,.3,0,0,.5);add(body,box(.2,.12,.06),0xdedcd6,.1,1.38,.3,0,0,-.5);
for(let k=0;k<12;k++){const a=k/12*Math.PI*2,x=Math.sin(a)*.34,z=Math.cos(a)*.3;add(body,tube([[x,.78,z],[x*1.12,.5,z*1.12],[x*1.2+Math.sin(a)*.05,.1,z*1.2]],.026,10,6),k%2?0x6a1015:0x8a1a1f,0,0,0)}
add(body,cyl(.2,.12,1.05,12),0x0a0809,0,1.0,-.3,.12,0,0,1,1,.45);
add(body,cyl(.095,.08,.45,14),R1,-.46,1.12,0);add(body,cyl(.08,.07,.4,14),R1,-.46,.7,.04,-.2);add(body,sph(.09,14,10),SK,-.46,.5,.08);
add(body,sph(.3,24,16),RD,0,1.74,-.1);add(body,sph(.22,20,14),0x7a1519,0,1.72,.26,0,0,0,1.1,1,.8);
const pv=[petal(.78,.3,.09,.3,.06),petal(.78,.3,.09,.3,-.06),petal(.7,.28,.09,.24,.05),petal(.55,.24,.08,.2,-.05)];
const lay=[[16,0,1,0,R1,-.2],[16,.5,.93,1,R1,-.1],[18,.25,.82,2,R2,.02],[12,.4,.64,3,R3,.12],[8,0,.42,3,R3,.2]];
for(const [n,off,sc,vi,col,z] of lay)for(let k=0;k<n;k++){const a=(k+off)/n*Math.PI*2;add(body,pv[vi],col,0,1.74,z,0,0,a,sc,sc,sc,.3)}
for(const k of [0,3,6,9,12]){const a=k/16*Math.PI*2+.1,L=.82;add(body,new THREE.TorusGeometry(.06,.028,8,14),0x2a0608,-Math.sin(a)*L,1.74+Math.cos(a)*L,-.12)}
for(const s of [-1,1]){add(body,sph(.07,14,10),0xe8a2b4,s*.15,1.72,.46,0,0,0,1,.85,.5);add(body,new THREE.TorusGeometry(.072,.014,8,16),0x180406,s*.15,1.72,.485);add(body,box(.1,.014,.02),0x6a1424,s*.15,1.72,.5);add(body,box(.014,.1,.02),0x6a1424,s*.15,1.72,.5)}
add(arm,cyl(.095,.082,.45,14),R1,0,-.22,0);add(arm,cyl(.08,.07,.4,14),R1,0,-.62,.06,-.25);add(arm,sph(.09,14,10),SK,0,-.86,.13);add(arm,box(.11,.06,.07),SK,0,-.92,.16);
for(let k=0;k<5;k++){const sg=(k-2)*.05;arm.push(pr(tube([[sg,-.9,.15],[sg*2,-1.15,.35+k*.03],[sg*3,-1.5,.3+k*.05],[sg*4,-1.95,.0+k*.05]],.03-k%2*.006,16,6),k%2?0x8a1a1f:0xb02a2e))}
}else{/* ===== 黑棋：禮帽、銀髮、手杖 ===== */
const BK=0x15151a,GD=0xcaa650,SV=0xd1d3d9,SK=0xaaa6a2;
for(const s of [-1,1]){add(body,cyl(.125,.105,.8,14),0x101013,s*.15,.45,0);add(body,box(.17,.1,.34),0x050506,s*.15,.06,.07);add(body,box(.06,.05,.02),GD,s*.15,.1,.25)}
const coat=lathe([[0,.25],[.5,.25],[.52,.28],[.46,.55],[.38,.95],[.34,1.22],[.3,1.4],[.12,1.52],[0,1.54]],34),pa=coat.attributes.position;
for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=pa.getZ(i),r=Math.hypot(x,z),a=Math.atan2(z,x),f=1+Math.sin(a*20)*.022*(pa.getY(i)<.9?1:0);pa.setX(i,x*f);pa.setZ(i,z*f)}coat.computeVertexNormals();
add(body,coat,BK,0,0,0,0,0,0,1.1,1,.85,.1);add(body,cyl(.53,.53,.03,34),GD,0,.27,0,0,0,0,1.1,1,.85);
add(body,box(.24,.55,.05),0xe6e6e2,0,1.12,.3,.1);add(body,box(.07,.5,.04),0x0b0b0d,0,1.1,.33,.1);
add(body,box(.2,.12,.05),0xe6e6e2,-.1,1.4,.3,0,0,.5);add(body,box(.2,.12,.05),0xe6e6e2,.1,1.4,.3,0,0,-.5);
for(let k=0;k<6;k++){add(body,sph(.03,10,8),GD,.22,1.25-k*.12,.27-k*.01);add(body,sph(.03,10,8),GD,-.22,1.25-k*.12,.27-k*.01)}
add(body,box(.04,.9,.03),GD,0,.8,.37);
const cp=new THREE.CylinderGeometry(.6,.62,.92,26,6,true,Math.PI*.05,Math.PI*.8),ca=cp.attributes.position;
for(let i=0;i<ca.count;i++)if(ca.getY(i)<-.4)ca.setY(i,ca.getY(i)-(Math.floor((Math.atan2(ca.getZ(i),ca.getX(i))*9)%2+2)%2)*.14);cp.computeVertexNormals();
const cm=pr(cp,0x1d1c20,0,.95,-.05,0,0,0,1,1,.75,.1);body.push(cm);
for(let r=0;r<4;r++)for(let k=0;k<7;k++){const a=Math.PI*.05+k/6*Math.PI*.8;add(body,sph(.02,6,5),0x6b6150,Math.cos(a)*.62,1.1-r*.2,Math.sin(a)*.62*.75-.05)}
add(body,box(.55,1.0,.2),0x0a0a0c,0,.95,-.34);
for(const s of [-1,1])add(body,cyl(.092,.082,.5,14),BK,s*.46,1.12,0,0,0,s*.04);
add(body,cyl(.082,.075,.42,14),BK,-.48,.7,.03,-.1);add(body,cyl(.09,.09,.04,14),GD,-.48,.5,.04);add(body,sph(.085,14,10),0x8a8a8c,-.48,.43,.06);
add(body,sph(.3,26,18),SK,0,1.65,0,0,0,0,1,1.05,.92);
const oc=[[-.34,0],[-.2,.09],[.2,.09],[.34,0],[.2,-.09],[-.2,-.09]];add(body,ext(oc,.1,.01),GD,0,1.7,.27,0,0,0,1.12,1.3,1);add(body,ext(oc,.12,.01),0x0a0a0d,0,1.7,.29);
add(body,box(.1,.016,.02),0x555557,0,1.55,.29);
for(const s of [-1,1]){add(body,cyl(.14,.09,1.0,12),SV,s*.3,1.2,-.02,0,0,0,1,1,.55,.08);add(body,cyl(.1,.07,.8,10),0xb5b8c0,s*.36,1.2,-.05,0,0,0,1,1,.5)}
add(body,cyl(.3,.22,.9,16),SV,0,1.2,-.22,0,0,0,1,1,.55,.08);
for(const s2 of [-1,1])for(let k=0;k<4;k++){add(body,cyl(.075,.05,.95-k*.06,8),k%2?0xe4e5e9:0xb7bac2,s2*(.27+k*.025),1.18-k*.02,.02+k*.035,0,0,s2*.03,1,1,.55)}
add(body,cyl(.62,.6,.06,4),0x08080a,0,1.87,0,0,Math.PI/4);body.push(pr(ext([[-.66,0],[-.38,.38],[.38,.38],[.66,0],[.38,-.38],[-.38,-.38]],.05,.015),0x070709,0,1.88,0,Math.PI/2,0,0));
body.push(pr(ext([[-.7,0],[-.4,.42],[.4,.42],[.7,0],[.4,-.42],[-.4,-.42]],.03,.01),GD,0,1.865,0,Math.PI/2,0,0));
add(body,cyl(.34,.4,.7,4),0x121216,0,2.25,0,0,Math.PI/4,0);add(body,cyl(.42,.42,.08,4),GD,0,1.96,0,0,Math.PI/4,0);add(body,cyl(.33,.33,.04,4),0x2a2a34,0,2.61,0,0,Math.PI/4,0);
for(let k=0;k<4;k++){const a=Math.PI/4+k*Math.PI/2;add(body,box(.025,.7,.025),GD,Math.cos(a)*.36,2.25,Math.sin(a)*.36);add(body,box(.62,.022,.022),GD,Math.cos(a)*.0,2.62,Math.sin(a)*.0,0,a+Math.PI/2)}
add(body,cyl(.4,.44,.5,4),0x0b0b0e,0,2.22,0,0,Math.PI/4,0,.0001,.0001,.0001);
add(arm,cyl(.095,.082,.45,14),BK,0,-.22,0);add(arm,cyl(.082,.075,.4,14),BK,0,-.62,.05,-.2);add(arm,cyl(.09,.09,.04,14),GD,0,-.84,.1);add(arm,sph(.085,14,10),0x8a8a8c,0,-.9,.12);
add(arm,cyl(.03,.03,1.8,10),0x0c0c0e,0,-.85,.12);add(arm,sph(.075,14,10),GD,0,.08,.12);add(arm,cyl(.04,.03,.04,10),GD,0,-.98,.12)}
return[merge(body),merge(arm)]}
const GEO={};
function mk(c){if(!GEO[c])GEO[c]=build(c);const g=new THREE.Group(),m=new THREE.Group(),arm=new THREE.Group(),mt=()=>new THREE.MeshPhongMaterial({vertexColors:true,shininess:10,transparent:true});
g.add(m);g.userData.m=m;g.userData.arm=arm;m.add(new THREE.Mesh(GEO[c][0],mt()));const am=new THREE.Mesh(GEO[c][1],mt());arm.add(am);arm.position.set(c==2?.46:.48,1.3,0);m.add(arm);
const base=new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.08,20),new THREE.MeshPhongMaterial({color:c==1?0x2a2418:0x4a0f12,transparent:true}));base.position.y=.04;m.add(base);
m.scale.setScalar(1.4);return g}
