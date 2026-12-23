'use strict';
/* 高面數角色模型：幾何合併成少數 Mesh（頂點上色），模型只建立一次，之後共用 */
const V3=THREE.Vector3,M4=THREE.Matrix4,Cc=THREE.Color;
const pr=(g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1,jit=0)=>({g,col:new Cc(col),jit,m:new M4().compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new V3(sx,sy,sz))});
function merge(list){const gs=list.map(p=>p.g.index?p.g.toNonIndexed():p.g);let n=0;gs.forEach(g=>n+=g.attributes.position.count);
const pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3),v=new V3(),nm=new THREE.Matrix3();let o=0;
list.forEach((p,k)=>{const g=gs[k],a=g.attributes.position,b=g.attributes.normal,j=1+(p.jit||0)*(Math.random()-.5);nm.getNormalMatrix(p.m);
let tc=p.col;for(let i=0;i<a.count;i++){if(p.fn&&i%3==0){const q=new V3();for(let t=0;t<3;t++)q.add(v.fromBufferAttribute(a,i+t).applyMatrix4(p.m));q.divideScalar(3);tc=p.fn(q.x,q.y,q.z)?p.col2:p.col}
v.fromBufferAttribute(a,i).applyMatrix4(p.m);pos.set([v.x,v.y,v.z],o*3);v.fromBufferAttribute(b,i).applyMatrix3(nm).normalize();nor.set([v.x,v.y,v.z],o*3);col.set([tc.r*j,tc.g*j,tc.b*j],o*3);o++}});
const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(pos,3));r.setAttribute('normal',new THREE.BufferAttribute(nor,3));r.setAttribute('color',new THREE.BufferAttribute(col,3));return r}
const sph=(r,w=22,h=16)=>new THREE.SphereGeometry(r,w,h),cyl=(a,b,h,s=18)=>new THREE.CylinderGeometry(a,b,h,s),box=(w,h,d)=>new THREE.BoxGeometry(w,h,d),
lathe=(p,s=30)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(q[0],q[1])),s),
tube=(pts,r,seg=16,rad=7)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q=>new V3(...q))),seg,r,rad);
function ext(pts,depth,bev=.01,seg=6){const s=new THREE.Shape();pts.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev,bevelSegments:2,curveSegments:seg});g.translate(0,0,-depth/2);return g}
function petal(len,wid,th,curl,tw){const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(wid*.95,len*.12,wid*.8,len*.78,0,len);s.bezierCurveTo(-wid*.8,len*.78,-wid*.95,len*.12,0,0);
const g=new THREE.ExtrudeGeometry(s,{depth:th,bevelEnabled:true,bevelThickness:th*.45,bevelSize:wid*.1,bevelSegments:2,curveSegments:7});g.translate(0,0,-th/2);
const a=g.attributes.position;for(let i=0;i<a.count;i++){const y=a.getY(i)/len;a.setZ(i,a.getZ(i)+curl*len*y*y);a.setX(i,a.getX(i)+tw*len*y*y)}g.computeVertexNormals();return g}
/* 漸細管：半徑由 r0 收到 r1 */
function taper(pts,r0,r1,seg=20,rad=8){const c=new THREE.CatmullRomCurve3(pts.map(q=>new V3(...q))),g=new THREE.TubeGeometry(c,seg,1,rad),a=g.attributes.position,v=new V3();
for(let i=0;i<=seg;i++){const o=c.getPointAt(i/seg),r=r0+(r1-r0)*i/seg;for(let k=0;k<=rad;k++){const n=i*(rad+1)+k;v.fromBufferAttribute(a,n).sub(o).multiplyScalar(r).add(o);a.setXYZ(n,v.x,v.y,v.z)}}return g}
function build(c){const body=[],arm=[],add=(l,...a)=>l.push(pr(...a));
if(c==2){/* ===== 白棋：觸手花頭、紅條紋西裝、黑長髮、觸鞭 ===== */
const R1=0x7d1a1c,R2=0x9c2a29,R3=0xb53a36,DK=0x1c0709,BK=0x0b090b,SK=0xd9d2ce,WH=0xe6e3df;
const herring=(x,y,z)=>{const t=(y+Math.abs(x)*.9+Math.abs(z)*.5)/.085;return t-Math.floor(t)<.27};
const cloth=(l,g,...a)=>{const p=pr(g,R1,...a);p.col2=new Cc(DK);p.fn=herring;l.push(p)};
const T=(l,pts,r0,r1,col,seg=20)=>add(l,taper(pts,r0,r1,seg),col,0,0,0,0,0,0,1,1,1,.12);
/* 腿與鞋 */
for(const s of [-1,1]){cloth(body,new THREE.CylinderGeometry(.11,.085,.8,28,40),s*.13,.48,0);add(body,box(.15,.1,.29),BK,s*.13,.07,.06)}
/* 上衣 */
const jp=[[0,.7],[.3,.7],[.27,.86],[.25,.96],[.3,1.2],[.31,1.32],[.24,1.42],[.1,1.49],[0,1.5]],jk=[];
jp.forEach((q,i)=>{if(i){const o=jp[i-1];for(let t=1;t<=5;t++)jk.push([o[0]+(q[0]-o[0])*t/5,o[1]+(q[1]-o[1])*t/5])}else jk.push(q)});
cloth(body,lathe(jk,56),0,0,0,0,0,0,1.1,1,.72);
add(body,ext([[-.11,1.46],[.11,1.46],[0,1.1]],.03,.005),WH,0,0,.215);
add(body,ext([[-.025,1.4],[.025,1.4],[.045,1.18],[0,1.11],[-.045,1.18]],.02,.005),R3,0,0,.245);
for(const s of [-1,1]){T(body,[[s*.1,1.48,.17],[s*.13,1.3,.24],[s*.01,1.05,.23]],.035,.012,R2);add(body,box(.11,.05,.04),WH,s*.06,1.45,.22,0,0,s*.6)}
add(body,cyl(.3,.3,.05,28),DK,0,.86,0,0,0,0,.95,1,.7);
/* 腰下垂條（正面中央留空露出腿） */
for(let k=0;k<22;k++){const a=k/22*Math.PI*2,x=Math.sin(a),z=Math.cos(a);if(z>.9)continue;const e=.22+(k%3)*.09;
T(body,[[x*.27,.87,z*.2],[x*.33,.62,z*.26],[x*(.37+(k%2)*.04),e,z*.31-.03]],.043,.008,[R1,R2,0x5c1013][k%3],12)}
/* 背後黑色燕尾 */
for(let k=-2;k<=2;k++)T(body,[[k*.07,.95,-.2],[k*.11,.62,-.36],[k*.16,.18+Math.abs(k)*.09,-.55]],.055,.004,BK,12);
/* 左臂：手放胸前 */
for(const [p0,p1,r0,r1] of [[[.29,1.34,0],[.45,1.02,.04],.1,.08],[[.45,1.02,.04],[.12,1.12,.29],.08,.062]]){const p=pr(taper([p0,p1],r0,r1,30,20),R1);p.col2=new Cc(DK);p.fn=herring;body.push(p)}
add(body,sph(.085,12,10),R1,.45,1.02,.04);add(body,sph(.07,14,10),SK,.07,1.14,.31,0,0,0,1.1,.9,.8);
for(let k=0;k<4;k++)T(body,[[.07,1.18-k*.028,.34],[-.01,1.18-k*.028,.35],[-.06,1.17-k*.028,.31]],.016,.012,SK,6);
/* 頭：後腦 */
const HY=1.85;
add(body,sph(.29,28,20),0x45100f,0,HY,-.06,0,0,0,1,1.05,.95);
add(body,sph(.23,24,16),R1,0,HY,.13,0,0,0,1,1,.65);
/* 觸手：由臉中心向外放射，末端捲曲 */
const curl=(n,off,st)=>{for(let k=0;k<n;k++){const a=(k+off)/n*Math.PI*2,d=k%2?1:-1,l=1+(k%3-1)*.07;
const pts=st.map(([r,da,z])=>[Math.cos(a+da*d)*r*l,HY+Math.sin(a+da*d)*r*l,z]);
T(body,pts,.062,.018,[R1,R2,R3][(k+n)%3],26);
T(body,pts.slice(0,4).map(q=>[q[0],q[1],q[2]+.05]),.014,.004,DK,14)}};
curl(12,0,[[.08,0,.27],[.2,.08,.34],[.31,.17,.28],[.39,.12,.18],[.39,-.1,.16],[.33,-.13,.21]]);
curl(11,.5,[[.2,0,.16],[.31,-.08,.14],[.39,-.14,.05],[.41,-.02,-.05],[.35,.1,-.06],[.31,.06,-.01]]);
/* 臉與雙眼 */
add(body,sph(.13,20,14),R2,0,HY,.3,0,0,0,1.15,.9,.55);
for(const s of [-1,1]){add(body,sph(.04,14,10),SK,s*.07,HY,.37,0,0,0,1,.85,.5);add(body,sph(.022,10,8),BK,s*.07,HY,.392);add(body,new THREE.TorusGeometry(.046,.011,8,18),DK,s*.07,HY,.378)}
/* 黑色長髮 */
for(let k=-4;k<=4;k++){const x=k*.052;T(body,[[x*.7,1.87,-.31],[x,1.5,-.35],[x*1.08,1.2,-.29],[x*1.15,.86+Math.abs(k%2)*.12,-.3]],.052,.006,k%2?0x17121a:BK)}
/* 右臂（可動）：握著觸鞭 */
for(const [p0,p1,r0,r1] of [[[0,.03,0],[-.1,-.3,-.02],.1,.08],[[-.1,-.3,-.02],[-.13,-.55,.1],.08,.062]]){const p=pr(taper([p0,p1],r0,r1,30,20),R1);p.col2=new Cc(DK);p.fn=(x,y,z)=>herring(x,y+1.3,z);arm.push(p)}
add(arm,sph(.085,12,10),R1,-.1,-.3,-.02);add(arm,cyl(.066,.066,.04,14),WH,-.128,-.53,.093,-.4);add(arm,sph(.075,14,10),SK,-.135,-.61,.12);
const H=[-.135,-.61,.12];
[[-.5,-1.15,-.05],[-.38,-1.2,-.28],[-.22,-1.17,-.45],[-.16,-1.05,-.62],[-.55,-.95,-.25],[-.28,-1.22,.02]].forEach((e,k)=>{
const m=[(H[0]+e[0])/2-.03,(H[1]+e[1])/2+.03,(H[2]+e[2])/2+.06],col=k%2?R2:R3;
T(arm,[[H[0]+.05,H[1]+.1,H[2]+.05],H,m,e],.045,.007,col,28);
T(arm,[m,[m[0]-.1,m[1]-.08,m[2]-.04],[m[0]-.13,m[1]-.2,m[2]-.09]],.018,.003,col,10)});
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
g.add(m);g.userData.m=m;g.userData.arm=arm;m.add(new THREE.Mesh(GEO[c][0],mt()));const am=new THREE.Mesh(GEO[c][1],mt());arm.add(am);arm.position.set(c==2?-.34:.48,1.3,0);m.add(arm);
const base=new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.08,20),new THREE.MeshPhongMaterial({color:c==1?0x2a2418:0x4a0f12,transparent:true}));base.position.y=.04;m.add(base);
m.scale.setScalar(1.4);return g}
