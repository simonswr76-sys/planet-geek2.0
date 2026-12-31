// fusionne le décor fixe : des milliers d’objets deviennent quelques dizaines (fluidité)
window.soleilBake=(T,sc)=>{sc.updateMatrixWorld(true);const G=new Map();
for(const o of[...sc.children])if(o.isMesh&&!o.material.transparent){const k=[o.material.uuid,Math.floor(o.position.x/144),Math.floor(o.position.z/144),o.castShadow].join();(G.get(k)||G.set(k,[]).get(k)).push(o)}
for(const list of G.values()){const A={position:[],normal:[],uv:[]};for(const o of list){const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);for(const n in A){const a=g.attributes[n].array;for(let i=0;i<a.length;i++)A[n].push(a[i])}g.dispose();sc.remove(o)}
const g=new T.BufferGeometry();for(const n in A)g.setAttribute(n,new T.Float32BufferAttribute(A[n],n==='uv'?2:3));const m=new T.Mesh(g,list[0].material);m.castShadow=list[0].castShadow;m.receiveShadow=true;sc.add(m)}};
window.soleilStyle=({T,sc,cam,ren,box,mat,cars,me,builds,fx,hit,keys})=>{
const M=new T.Object3D(),many=(geo,m,list,shadow)=>{const o=new T.InstancedMesh(geo,m,list.length);list.forEach((p,i)=>{M.position.set(p[0],p[1],p[2]);M.rotation.set(0,p[3]||0,0);M.scale.setScalar(p[4]||1);M.updateMatrix();o.setMatrixAt(i,M.matrix)});o.castShadow=!!shadow;o.frustumCulled=false;sc.add(o)};
const zebra=[],trees=[],flowers=[[],[],[]],ac=[],tank=[],pole=[],red=[],green=[];
for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){const x=i*48,z=j*48;for(let k=-4;k<=4;k+=2){zebra.push([x+k,.06,z+9],[x+9,.06,z+k,1.5708])}pole.push([x+6.5,2,z+6.5]);((i+j)&1?red:green).push([x+6.5,4.3,z+6.5])}
for(let i=-6;i<6;i++)for(let j=-6;j<6;j++){const cx=i*48+24,cz=j*48+24;for(const u of[-9,9])for(const[x,z]of[[cx+u,cz+17],[cx+u,cz-17]])if(!hit(x,z,.2))trees.push([x,0,z,Math.random()*6,.8+Math.random()*.4]);
if((i+j*2+20)%7===0&&j!==2&&j!==5)for(let n=0;n<40;n++)flowers[n%3].push([cx+Math.random()*26-13,.55,cz+Math.random()*26-13])}
for(const b of builds)if(b[3]){ac.push([b[0]+2,b[3]+1.4,b[1]-1.5]);if(b[3]>22)tank.push([b[0]-2,b[3]+2.6,b[1]+1])}
const basic=c=>new T.MeshBasicMaterial({color:c});
many(new T.BoxGeometry(1,.04,4),mat('#e8e8e4'),zebra);many(new T.CylinderGeometry(.18,.25,2.6,7).translate(0,1.3,0),mat('#5b3f28'),trees,1);many(new T.IcosahedronGeometry(1.5,1).translate(0,3.6,0),mat('#3f7a34',1),trees,1);
['#f472b6','#facc15','#f8fafc'].forEach((c,i)=>many(new T.SphereGeometry(.22,6,5),mat(c),flowers[i]));
many(new T.BoxGeometry(2.6,1.4,2),mat('#b8bec6',.4,.6),ac);many(new T.CylinderGeometry(1.6,1.6,3,14),mat('#8a5a34'),tank,1);many(new T.CylinderGeometry(.12,.15,4,8),mat('#23272e',.4,.7),pole);many(new T.SphereGeometry(.38,10,8),basic(0xff3b30),red);many(new T.SphereGeometry(.38,10,8),basic(0x34d058),green);
// taches qui restent aussi sur les voitures
const hitFx=fx.hit,decal=new T.PlaneGeometry(1,1);
fx.hit=(p,dead)=>{hitFx(p,dead);if(localStorage.getItem('pgSoleilSangV1')==='non')return;for(const c of cars){if(!c.visible||Math.hypot(c.position.x-p.x,c.position.z-p.z)>5)continue;c.marks=c.marks||[];
for(let i=0;i<(dead?4:1);i++){const m=new T.Mesh(decal,fx.stain),s=Math.random();m.scale.setScalar(.4+Math.random()*.8);
if(s<.5){m.position.set(Math.random()*1.6-.8,1.27,1.5+Math.random()*.5);m.rotation.set(-1.5708,0,Math.random()*6)}else{const u=s<.75?-1:1;m.position.set(u*1.13,.85,Math.random()*3.4-1.7);m.rotation.set(Math.random()*6,u*1.5708,0,'YXZ')}
c.add(m);c.marks.push({m,t:150});if(c.marks.length>14)c.remove(c.marks.shift().m)}}};
let acc=0,n=0,ratio=ren.getPixelRatio();
return(d,aim)=>{
// personnages et voitures lointains non dessinés
const cull=(o,max)=>{const far=o.position.distanceTo(cam.position)>max;if(far!==!!o.far){o.far=far;o.children.forEach(k=>k.visible=!far)}};
for(const o of sc.children)if(o.legs&&o!==me)cull(o,170);for(const c of cars){cull(c,260);if(c.marks)for(let i=c.marks.length;i--;)if((c.marks[i].t-=d)<=0){c.remove(c.marks[i].m);c.marks.splice(i,1)}}
// résolution ajustée automatiquement pour éviter les saccades
acc+=d;if(++n>=90){const ms=acc/n*1000,max=localStorage.getItem('pgSoleil4kV1')==='non'?1:Math.min(2,Math.max(devicePixelRatio,1.5));let r=ms>24?ratio-.25:ms<17.5?ratio+.25:ratio;r=Math.max(.75,Math.min(max,r));if(r!==ratio){ratio=r;ren.setPixelRatio(r);ren.setSize(innerWidth,innerHeight)}acc=n=0}
if(me.arms){const up=aim||keys.click;me.arms[1].rotation.x=up?-1.55:0}}};
