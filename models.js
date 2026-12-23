'use strict';
console.log('models.js 版本：黑棋重製 v2');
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
}else{/* ===== 黑棋：方形高禮帽、銀髮、面罩、左肩披風、手杖 ===== */
const BK=0x141419,B2=0x22222a,BR=0x4a3f2a,GD=0xc9a650,SV=0xd4d6dc,S2=0xa9acb6,SK=0xa7a3a0,WH=0xdddcd8;
const L=(l,pts,r,col=GD,r1=r)=>add(l,taper(pts,r,r1,Math.max(2,(pts.length-1)*8),6),col);
/* 腿與靴 */
for(const s of [-1,1]){add(body,cyl(.1,.085,.66,14),BK,s*.12,.43,0);add(body,cyl(.1,.095,.22,14),B2,s*.12,.2,0);add(body,box(.16,.11,.3),0x09090b,s*.12,.065,.06);add(body,box(.17,.025,.02),BR,s*.12,.31,.095)}
/* 長大衣 */
add(body,lathe([[0,.56],[.36,.56],[.31,.8],[.25,1.02],[.3,1.25],[.3,1.34],[.22,1.43],[.09,1.49],[0,1.5]],40),BK,0,0,0,0,0,0,1.05,1,.75,.08);
for(const s of [-1,1]){L(body,[[s*.09,1.47,.16],[s*.07,1.25,.235],[s*.025,1.04,.2],[s*.04,.8,.245],[s*.07,.57,.28]],.012);
L(body,[[s*.16,.95,.19],[s*.24,.57,.21]],.035,BR,.05);
for(let k=0;k<4;k++)add(body,sph(.022,10,8),GD,s*.11,1.24-k*.11,[.232,.225,.205,.202][k]);
add(body,box(.14,.07,.04),WH,s*.065,1.45,.19,0,0,s*.55)}
add(body,ext([[-.08,1.45],[.08,1.45],[0,1.22]],.03,.005),WH,0,0,.2);add(body,box(.04,.2,.03),0x08080a,0,1.32,.235);
add(body,cyl(.265,.265,.05,28),0x08080a,0,1.02,0,0,0,0,1.06,1,.78);add(body,box(.08,.06,.02),GD,0,1.02,.215);
/* 左臂（多半藏在披風下） */
L(body,[[.29,1.34,0],[.39,1.05,0],[.4,.8,.04]],.085,BK,.065);add(body,sph(.065,12,10),SK,.4,.75,.05);
/* 左肩披風：雙面、打褶、鋸齒下襬 */
const NU=40,NV=10,A0=.45,A1=Math.PI*1.08;
const cpt=(u,v,d=0)=>{const a=A0+(A1-A0)*u,f=v<.22?v/.22:1,w=v<.22?0:(v-.22)/.78,pl=1+.07*w*Math.cos(u*Math.PI*16);
const r=(.14+.25*Math.sin(f*Math.PI/2)+.23*w)*pl+d,hem=w>.99?(Math.round(u*NU)%5<2?-.07:0):0;
return[Math.sin(a)*r,1.46-.17*f-.74*w+hem,Math.cos(a)*r*.78-.02]};
for(const side of [1,-1]){const p=[],ix=[];for(let j=0;j<=NV;j++)for(let i=0;i<=NU;i++)p.push(...cpt(i/NU,j/NV,side*.006));
for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const a=j*(NU+1)+i,b=a+NU+1,t=[a,b,a+1,b,b+1,a+1];ix.push(...(side>0?t:t.reverse()))}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();add(body,g,side>0?B2:0x0b0b0e)}
for(let k=0;k<=8;k++){const u=k/8;L(body,[.2,.45,.7,.98].map(v=>cpt(u,v,.014)),.008,k%2?BR:GD);for(const v of [.55,.8])add(body,sph(.018,6,5),GD,...cpt(Math.min(u+.06,1),v,.015))}
L(body,Array.from({length:11},(_,i)=>cpt(i/10,.22,.016)),.012);
L(body,[cpt(0,.15,.02),[.03,1.35,.25],[-.14,1.41,.16]],.01);
/* 頭與面罩 */
const HY=1.73;
add(body,sph(.23,26,18),SK,0,HY,0,0,0,0,1,1.08,.95);
const oc=[[-.2,0],[-.13,.065],[.13,.065],[.2,0],[.13,-.065],[-.13,-.065]];
add(body,ext(oc,.06,.008),GD,0,HY+.02,.19);add(body,ext(oc,.08,.008),0x0a0a0d,0,HY+.02,.198,0,0,0,.9,.74,1);
for(const s of [-1,1])L(body,[[s*.19,HY+.02,.2],[s*.235,HY+.03,.03]],.012,0x0a0a0d);
add(body,box(.08,.012,.02),0x55504e,0,HY-.12,.215);
/* 銀髮 */
add(body,new THREE.SphereGeometry(.255,28,18,Math.PI*.8,Math.PI*1.4,0,Math.PI*.72),SV,0,HY+.01,-.01);
for(let k=0;k<15;k++){const a=Math.PI*.46+k/14*Math.PI*1.08,x=Math.sin(a),z=Math.cos(a),y=1.44+(k%3)*.04;
L(body,[[x*.2,1.93,z*.2],[x*.27,1.7,z*.25],[x*.26,y,z*.24]],.044,k%2?SV:S2,.006)}
for(const s of [-1,1]){L(body,[[s*.1,1.96,.19],[s*.2,1.78,.2],[s*.21,1.5,.19]],.035,SV,.004);L(body,[[0,1.97,.2],[s*.08,1.88,.235],[s*.15,1.82,.215]],.032,S2,.004)}
/* 方形高禮帽（稜角朝前） */
const Y0=1.91,Y1=2.48,R0=.27,Rt=.34;
add(body,cyl(.52,.52,.05,4),0x0b0b0e,0,Y0,0);
add(body,cyl(Rt,R0,Y1-Y0,4),BK,0,(Y0+Y1)/2,0);
const sq=(r,y)=>[0,1,2,3].map(k=>[Math.sin(k*Math.PI/2)*r,y,Math.cos(k*Math.PI/2)*r]);
const ring=(r,y,t,c)=>sq(r,y).forEach((p,k,a)=>L(body,[p,a[(k+1)%4]],t,c));
ring(.52,Y0+.028,.012,GD);ring(Rt,Y1,.013,GD);ring(R0+.022,Y0+.13,.02,GD);ring(R0+.016,Y0+.08,.026,BR);
sq(R0,Y0).forEach((p,k)=>L(body,[p,sq(Rt,Y1)[k]],.01));
/* 右臂（可動）與手杖 */
L(arm,[[0,.03,0],[-.09,-.26,0]],.1,BK,.08);L(arm,[[-.09,-.26,0],[-.13,-.49,.13]],.08,BK,.066);add(arm,sph(.082,12,10),BK,-.09,-.26,0);
add(arm,cyl(.075,.075,.045,14),GD,-.125,-.47,.115,-.5);add(arm,sph(.07,14,10),SK,-.14,-.54,.16);
add(arm,cyl(.022,.018,.7,10),0x08080a,-.14,-.87,.19);add(arm,sph(.045,14,10),GD,-.14,-.49,.19);add(arm,cyl(.026,.022,.05,10),GD,-.14,-1.2,.19)}
return[merge(body),merge(arm)]}
const GEO={};
function mk(c){if(!GEO[c])GEO[c]=build(c);const g=new THREE.Group(),m=new THREE.Group(),arm=new THREE.Group(),mt=()=>new THREE.MeshPhongMaterial({vertexColors:true,shininess:10,transparent:true});
g.add(m);g.userData.m=m;g.userData.arm=arm;m.add(new THREE.Mesh(GEO[c][0],mt()));const am=new THREE.Mesh(GEO[c][1],mt());arm.add(am);arm.position.set(-.34,1.3,0);m.add(arm);
const base=new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.08,20),new THREE.MeshPhongMaterial({color:c==1?0x2a2418:0x4a0f12,transparent:true}));base.position.y=.04;m.add(base);
m.scale.setScalar(1.4);return g}
