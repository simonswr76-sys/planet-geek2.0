window.soleilCiel=c=>{const{T,sc,cam,ren,mat,box,walls,builds,me,S,store,keys,look,monde,say,hit}=c,$=i=>document.getElementById(i),V=(x,y,z)=>new T.Vector3(x,y,z);
// rendu net jusqu'à la 4K
let hd=localStorage.getItem('pgSoleil4kV1')!=='non';const res=()=>{ren.setPixelRatio(hd?Math.min(Math.max(devicePixelRatio,1.5),3840/innerWidth):1);ren.setSize(innerWidth,innerHeight);$('hd').textContent='4K : '+(hd?'oui':'non')};res();addEventListener('resize',res);
$('hd').onclick=()=>{hd=!hd;localStorage.setItem('pgSoleil4kV1',hd?'oui':'non');res();$('hd').blur()};
// ciel : soleil, nuages, étoiles
sc.children.filter(o=>o.renderOrder===-1).forEach(o=>o.visible=false);
const U={t:{value:0},sun:{value:V(0,1,0)},day:{value:1}},sky=new T.Mesh(new T.SphereGeometry(900,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:U,
vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`uniform float t,day;uniform vec3 sun;varying vec3 p;float h(vec2 v){return fract(sin(dot(v,vec2(12.9,78.2)))*43758.5);}float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 d=normalize(p);float y=max(d.y,0.),dusk=1.-smoothstep(0.,.4,abs(sun.y));vec3 col=mix(mix(vec3(.02,.03,.09),vec3(.62,.79,.93),day),mix(vec3(.005,.008,.03),vec3(.09,.32,.7),day),pow(y,.5));
float s=max(dot(d,sun),0.);col=mix(col,vec3(1.,.45,.18),dusk*pow(1.-y,4.)*(.4+.6*s));col+=vec3(1.,.85,.6)*(pow(s,1200.)*4.+pow(s,12.)*.25);
vec2 q=d.xz/(y+.12)*1.6+t*.01;float f=0.,a=.5;for(int i=0;i<5;i++){f+=a*n(q);q*=2.1;a*=.5;}float cl=smoothstep(.48,.78,f)*smoothstep(0.,.12,d.y);
col=mix(col,mix(vec3(.08,.09,.15),vec3(1.),day)+vec3(.35,.05,-.1)*dusk,cl);col+=step(.997,h(floor(d.xz/(y+.3)*260.)))*(1.-day)*(1.-cl)*step(0.,d.y);gl_FragColor=vec4(col,1.);}`}));sky.renderOrder=-1;sc.add(sky);
const env=new T.Scene();env.background=new T.Color(0x9cc4ea);const fl=new T.Mesh(new T.PlaneGeometry(99,99),new T.MeshBasicMaterial({color:0x55504a}));fl.rotation.x=-Math.PI/2;fl.position.y=-2;env.add(fl);const lamp=new T.Mesh(new T.SphereGeometry(4),new T.MeshBasicMaterial({color:0xffffff}));lamp.position.set(10,20,8);env.add(lamp);sc.environment=new T.PMREMGenerator(ren).fromScene(env,.04).texture;
// campagne au nord et montagnes
box(600,1,410,mat('#4c7a34',1),0,-.55,-497);box(8,.1,400,mat('#3f4245'),0,0,-495);
const M=new T.Object3D(),many=(g,m,n,f)=>{const o=new T.InstancedMesh(g,m,n);for(let i=0;i<n;i++){M.position.set(0,0,0);M.scale.set(1,1,1);M.rotation.set(0,0,0);f(M,i);M.updateMatrix();o.setMatrixAt(i,M.matrix)}o.castShadow=true;sc.add(o)};
const pts=Array.from({length:700},()=>[(Math.random()<.5?-1:1)*(14+Math.random()*270),-300-Math.random()*390,.7+Math.random()]);
many(new T.CylinderGeometry(.35,.5,3,6),mat('#5b3f28'),700,(o,i)=>{const[x,z,s]=pts[i];o.position.set(x,1.5*s,z);o.scale.setScalar(s)});
many(new T.ConeGeometry(2.6,7,9),mat('#2f5d2a'),700,(o,i)=>{const[x,z,s]=pts[i];o.position.set(x,6*s,z);o.scale.setScalar(s)});
for(let i=0;i<34;i++){const a=i/34*6.283,r=1050+i%3*90,h=150+(i*53)%170,x=Math.cos(a)*r,z=Math.sin(a)*r;for(const[k,col,y]of[[1,'#5d6b63',h/2],[.3,'#eef2f6',h*.855]]){const m=new T.Mesh(new T.ConeGeometry(230*k,h*k,9),mat(col,1));m.position.set(x,y-4,z);sc.add(m)}}
// avions
function plane(color){const g=new T.Group(),w=mat('#f4f6f8',.25,.5),col=mat(color,.3,.5),cyl=(r1,r2,l,m,x,y,z)=>{const o=new T.Mesh(new T.CylinderGeometry(r1,r2,l,24),m);o.rotation.x=Math.PI/2;o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
cyl(2.2,2.2,22,w,0,4,0);cyl(.2,2.2,5,w,0,4,13.5);cyl(2.2,.6,8,w,0,4,-15);
for(const s of[-1,1]){box(15,.35,4.5,w,s*8.5,3.6,-.5,g).rotation.y=s*.25;box(6,.25,2.4,w,s*3.5,4.6,-17,g).rotation.y=s*.3;box(.3,2,1.2,col,s*16,4.5,-2.4,g);for(let z=-9;z<10;z+=1.5)box(.1,.45,.55,mat('#1d3b53',.05,.9),s*2.2,4.6,z,g);box(.4,2,.4,mat('#888888',.3,.8),s*3,1.6,0,g);cyl(.8,.8,.5,mat('#111111'),s*3,.8,0).rotation.set(0,0,Math.PI/2)}
box(.4,7,4,col,0,8,-17,g).rotation.x=-.35;box(4.45,.4,22,col,0,3.6,0,g);box(2.4,.8,1,mat('#10202e',.05,.9),0,5.2,11.5,g);
g.eng=[-7,7].map(x=>({m:cyl(1.25,1,4.2,col,x,2.6,1),fan:cyl(.9,.9,.2,mat('#222831',.2,.9),x,2.6,3.15),hp:100}));for(const s of[-1,1]){box(.12,.5,21,col,s*2.19,3.7,0,g);box(.3,.3,.3,new T.MeshBasicMaterial({color:s<0?0xff2020:0x20ff60}),s*16.2,3.7,-2.6,g);box(.5,.3,6,mat('#c9ced6',.2,.9),s*7,3.45,.5,g)}
box(.45,1.6,1.6,w,0,9,-17.6,g);g.beacon=box(.4,.3,.4,new T.MeshBasicMaterial({color:0xff3020}),0,6.35,0,g);box(.35,2.6,.35,mat('#888888',.3,.8),0,1.5,9,g);const wheel=box(.6,.9,.9,mat('#111111'),0,.5,9,g);
g.eng.forEach(e=>{for(let k=0;k<6;k++){const b=new T.Mesh(new T.BoxGeometry(.16,.12,1.6),mat('#cbd2da',.2,.9));b.rotation.y=k*.5236;e.fan.add(b)}const ring=new T.Mesh(new T.TorusGeometry(1.22,.14,10,28),mat('#dfe4ea',.15,.95));ring.position.set(e.m.position.x,2.6,3.1);g.add(ring)});g.rotation.order='YXZ';sc.add(g);return g}
const mine=[[-500,-135,0,'#dc2626'],[-420,40,-1.57,'#1d4ed8']].map(([x,z,h,col])=>{const g=plane(col);g.position.set(x,0,z);g.rotation.y=h;g.home=[x,z,h];return g});
const path=new T.CatmullRomCurve3([[-500,0,-60],[-500,0,30],[-500,6,130],[-480,45,300],[-250,90,330],[0,105,150],[60,95,-150],[-150,90,-350],[-440,70,-370],[-500,22,-230],[-500,1,-130]].map(p=>V(...p)),true,'centripetal');
const ai=['#15803d','#7c3aed','#ea580c'].map((col,i)=>{const g=plane(col);g.u=i/3;g.fall=0;g.wait=0;return g});
// explosions et fumée
const trail=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,depthWrite:false}),bits=[],sg=new T.SphereGeometry(1,8,6),fire=[0xff7a18,0xffd23f,0x3a3a3a].map(k=>new T.MeshBasicMaterial({color:k})),flash=new T.PointLight(0xff8a30,0,120);sc.add(flash);
function puff(p,m,s,v,life){if(bits.length>260)return;const b=new T.Mesh(sg,m);b.position.copy(p);b.scale.setScalar(s);Object.assign(b,{v,life});sc.add(b);bits.push(b)}
function boom(p,n=45){flash.position.copy(p);flash.intensity=8;for(let i=0;i<n;i++)puff(p,fire[i%3],.5+Math.random()*1.8,V(Math.random()-.5,Math.random()-.3,Math.random()-.5).multiplyScalar(30),.5+Math.random()*1.4)}
function shot(w){const o=cam.position,dir=cam.getWorldDirection(V(0,0,0)),p=V(0,0,0);for(const g of ai){if(g.wait>0||g.fall)continue;for(const e of g.eng){if(e.hp<=0)continue;e.m.getWorldPosition(p);const t=p.clone().sub(o).dot(dir);
if(t>0&&t<(w.range<20?60:600)&&o.clone().addScaledVector(dir,t).distanceTo(p)<4){e.hp-=w.dmg;puff(p,fire[1],1,V(0,4,0),.2);if(e.hp<=0){boom(p);e.m.visible=e.fan.visible=false;if(g.eng.every(x=>x.hp<=0)){g.fall=1;say('Avion abattu : +300 $');S.money+=300;store()}else say('Réacteur détruit !')}return}}}}
// intérieur des immeubles
const IZ=-2000,paint=new T.MeshStandardMaterial({color:0xddd2c0,roughness:.9}),looted=new Set();let inside=null,bag;
box(36,1,36,mat('#8a5a34',.5),0,-.45,IZ);for(const[x,z,w,d]of[[0,-18,36,1],[0,18,36,1],[-18,0,1,36],[18,0,1,36]]){box(w,7,d,paint,x,3.5,IZ+z);walls.push([x-w/2,x+w/2,IZ+z-d/2,IZ+z+d/2])}
box(9,1.2,3,mat('#1e3a8a'),-10,.8,IZ-13);box(9,2,1,mat('#1e3a8a'),-10,1.6,IZ-15);box(5,.3,3,mat('#3b2414'),-10,1.2,IZ-8);box(8,4.5,.3,mat('#05070a',.05,.9),-10,3.5,IZ-17.3);box(9,1.6,6,mat('#e5e7eb'),11,1,IZ-11);box(9,1,2,mat('#b91c1c'),11,2.2,IZ-9);box(14,.05,10,mat('#7f1d1d',1),0,.08,IZ);for(const x of[-15,15]){box(1.4,1.4,1.4,mat('#7c2d12'),x,.8,IZ+14);box(2.4,3,2.4,mat('#2f6b2c'),x,3,IZ+14)}
bag=box(1.6,1,1,mat('#166534'),11,.9,IZ);monde.rooms.push({name:'APPART',x:0,z:IZ,w:36,d:36,roof:{}});
const nearB=()=>builds.find(b=>Math.abs(me.position.x-b[0])<b[2]+2&&Math.abs(me.position.z-b[1])<b[2]+2);
function door(){if(api.flying)return;if(inside){me.position.set(inside.x,0,inside.z);inside=null;cam.position.copy(me.position)}else{const b=nearB();if(!b)return say('Approche-toi d’un immeuble ou d’une maison');inside={x:me.position.x,z:me.position.z,b};paint.color.setHSL((Math.abs(b[0]*7+b[1])%100)/100,.3,.7);bag.visible=!looted.has(b);me.position.set(0,0,IZ+13);look.yaw=Math.PI;cam.position.set(0,6,IZ+17)}}
// pilotage
let pl=null,v=0;
function use(){if(api.flying){if(pl.position.y>.1||v>6){say('Atterris et arrête-toi (touche S) pour descendre');return true}const x=pl.position.x+Math.cos(pl.rotation.y)*7,z=pl.position.z-Math.sin(pl.rotation.y)*7;me.position.set(x,0,z);api.flying=false;me.visible=true;return true}
pl=mine.find(g=>Math.hypot(g.position.x-me.position.x,g.position.z-me.position.z)<18);if(!pl)return false;api.flying=true;v=0;look.yaw=pl.rotation.y;look.pitch=.1;say('Z : accélérer · regarde vers le haut pour décoller');return true}
function crash(){boom(pl.position.clone(),60);pl.position.set(pl.home[0],0,pl.home[1]);pl.rotation.set(0,pl.home[2],0);api.flying=false;me.visible=true;me.position.set(-440,0,0);v=0;say('Crash ! Retour à l’aéroport')}
addEventListener('keydown',e=>{if(e.code==='KeyT'&&!e.repeat)door()});$('door').onclick=()=>{door();$('door').blur()};
function tick(d,now){U.t.value+=d;sky.position.copy(cam.position);const a=c.time()*6.283;U.sun.value.set(Math.cos(a)*.8,Math.sin(a),.45).normalize();U.day.value=Math.max(0,Math.min(1,Math.sin(a)*2+.3));
for(const g of[...ai,...mine])g.beacon.visible=now%1000<120;
for(const g of ai){if(g.position.y>40&&!g.fall&&g.visible&&Math.random()<d*14)puff(V(0,3,-18).applyQuaternion(g.quaternion).add(g.position),trail,.9,V(0,.2,0),2.5);if(g.wait>0){if((g.wait-=d)<=0){g.visible=true;g.u=.95;g.fall=0;g.eng.forEach(e=>{e.hp=100;e.m.visible=e.fan.visible=true})}continue}
if(g.fall){g.fall+=d;g.position.y-=g.fall*14*d;g.translateZ(30*d);g.rotation.z+=d*1.5;g.rotation.x+=d*.4;puff(g.position,fire[g.fall*20&1?0:2],2,V(0,3,0),1);if(g.position.y<=0){boom(g.position,80);g.visible=false;g.wait=20}}
else{const low=g.position.y<8;g.u=(g.u+d*(low?28:48)/path.getLength())%1;path.getPointAt(g.u,g.position);g.lookAt(path.getPointAt((g.u+.004)%1));g.eng.forEach(e=>{e.fan.rotation.y+=d*30;if(e.hp<=0&&Math.random()<.4)puff(e.m.getWorldPosition(V(0,0,0)),fire[2],1.2,V(0,2,0),1.2)})}}
if(api.flying){const p=pl.position,air=p.y>.05;v=Math.max(0,Math.min(75,v+((keys.KeyW?14:0)-(keys.KeyS?22:0)-(air?0:2))*d));const climb=Math.max(-.6,Math.min(.6,.1-look.pitch)),turn=Math.atan2(Math.sin(look.yaw-pl.rotation.y),Math.cos(look.yaw-pl.rotation.y));
pl.rotation.y+=Math.max(-1,Math.min(1,turn*2))*d*(air?.8:Math.min(1,v/10));pl.rotation.z=air?-Math.max(-.6,Math.min(.6,turn)):0;pl.rotation.x=air||v>28?-climb:0;
const x=Math.max(-900,Math.min(900,p.x+Math.sin(pl.rotation.y)*v*d)),z=Math.max(-900,Math.min(900,p.z+Math.cos(pl.rotation.y)*v*d));let y=p.y;
if(air||(v>28&&climb>.04))y+=(v*Math.sin(climb)-(v<24?10:0))*d+(air?0:.2);
if(y<=0){if(air&&(climb<-.25||hit(x,z,2)))return crash();y=0}
if(y<60&&builds.some(b=>y<(b[3]||6)&&Math.abs(x-b[0])<b[2]&&Math.abs(z-b[1])<b[2]))return crash();
if(!y&&hit(x,z,2)){if(v>15)return crash();v=0}else p.set(x,y,z);
pl.eng.forEach(e=>e.fan.rotation.y+=d*v);me.position.copy(p);me.visible=false;$('cross').hidden=true;
const dir=V(Math.sin(look.yaw)*Math.cos(look.pitch),-Math.sin(look.pitch),Math.cos(look.yaw)*Math.cos(look.pitch)),want=p.clone().addScaledVector(dir,-38).add(V(0,11,0));want.y=Math.max(2,want.y);cam.position.copy(want);cam.lookAt(p.x,p.y+6,p.z);$('stats').textContent=`✈ ${v*3.6|0} km/h · altitude ${y|0} m`}
if(inside&&bag.visible&&Math.hypot(me.position.x-11,me.position.z-IZ)<2.5){bag.visible=false;looted.add(inside.b);const n=60+Math.random()*140|0;S.money+=n;say(`Butin : +${n} $`);store()}
$('door').hidden=api.flying||!(inside||nearB());
for(let i=bits.length;i--;){const b=bits[i];b.position.addScaledVector(b.v,d);b.scale.multiplyScalar(1+d*.6);if((b.life-=d)<=0){sc.remove(b);bits.splice(i,1)}}flash.intensity=Math.max(0,flash.intensity-d*18)}
const api={flying:false,tick,use,shot,boom,puff:(p,f)=>puff(p,fire[f?0:2],.5,V(0,3,0),1)};return api};
