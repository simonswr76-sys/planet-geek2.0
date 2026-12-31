(()=>{'use strict';
const $=i=>document.getElementById(i);if(!window.THREE){$('hud').textContent='Le moteur 3D n’a pas pu se charger : vérifie ta connexion.';return}
const T=THREE,K='pg_soleil_city_v1';let S={money:0,done:0,x:0,z:12};try{Object.assign(S,JSON.parse(localStorage.getItem(K)))}catch{}
let eco=false;try{eco=!!JSON.parse(localStorage.getItem('pgDisplayPrefsV1')).eco}catch{}
const ren=new T.WebGLRenderer({antialias:!eco});ren.setPixelRatio(eco?1:Math.min(devicePixelRatio,1.75));ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.shadowMap.enabled=!eco;ren.shadowMap.type=T.PCFSoftShadowMap;document.body.prepend(ren.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(62,1,1,2200),sky=new T.Color();sc.background=sky;sc.fog=new T.Fog(0,220,1500);
const size=()=>{ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
const hemi=new T.HemisphereLight(0xbfdcff,0x6b5a45,.75),sun=new T.DirectionalLight(0xfff0d6,1.4);sc.add(hemi,sun,sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,far:400});sun.shadow.bias=-.0008;sun.shadow.normalBias=.6;
const mats={},mat=(c,r=.85,m=0)=>mats[c+'|'+r+m]||(mats[c+'|'+r+m]=new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:r,metalness:m}));
const cube=new T.BoxGeometry(1,1,1);
function box(w,h,d,m,x,y,z,p=sc){const o=new T.Mesh(cube,m);o.scale.set(w,h,d);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
function facade(base){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,256,256);
for(let y=0;y<8;y++)for(let x=0;x<6;x++){const a=8+x*42,b=6+y*32,gr=g.createLinearGradient(a,b,a+28,b+22);gr.addColorStop(0,'#a9c9e0');gr.addColorStop(.5,'#3d5a73');gr.addColorStop(1,'#22374a');g.fillStyle='#e8e4da';g.fillRect(a-2,b-2,32,26);g.fillStyle=gr;g.fillRect(a,b,28,22)}
const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return new T.MeshStandardMaterial({map:t,roughness:.6,metalness:.1})}
const F=['#d9c7a7','#c98f72','#e7e2d6','#9fb1ba','#b7654f','#d8b26e'].map(facade),B=48,builds=[];
box(600,1,600,mat('#3f4245',.95),0,-.5,0);box(600,1,120,mat('#d9c092'),0,-.6,350);box(2400,1,2400,mat('#1c6f8c',.15,.4),0,-1.8,0);const walls=[],used=['0,-1','-1,0','1,1','-1,-1','1,0','0,1'];
for(let i=-6;i<6;i++)for(let j=-6;j<6;j++){const cx=i*B+24,cz=j*B+24;box(36,.3,36,mat('#a8a49c'),cx,.15,cz);
if(used.includes(i+','+j)){}
 else if(j===2||j===5){for(const[a,b]of[[-9,-9],[9,-9],[-9,9],[9,9]]){const x=cx+a,z=cz+b,c=['#f1e3c6','#e8a798','#bfd8d2','#f4d47c'][rnd()*4|0];box(10,4.5,9,mat(c),x,2.5,z);const roof=new T.Mesh(new T.ConeGeometry(8,3.2,4),mat('#9a3f2c'));roof.position.set(x,6.35,z);roof.rotation.y=Math.PI/4;roof.castShadow=true;sc.add(roof);box(1.6,2.8,.2,mat('#5b3a22'),x,1.7,z+4.55);for(const u of[-3,3])box(1.8,1.5,.2,mat('#7fb2d1',.1,.5),x+u,2.8,z+4.55);box(1,2,1,mat('#7c6f66'),x+2.5,6.4,z);builds.push([x,z,6])}}
 else if((i+j*2+20)%7===0){box(30,.2,30,mat('#4f7d35',1),cx,.32,cz)}else for(const[a,b]of[[-8,-8],[8,-8],[-8,8],[8,8]]){const w=11+rnd()*3,h=7+rnd()*rnd()*46,m=F[rnd()*F.length|0];box(w,h,w,m,cx+a,h/2+.3,cz+b);box(w+.6,.6,w+.6,mat('#6d6a66'),cx+a,h+.6,cz+b);builds.push([cx+a,cz+b,w/2+1,h]);box(2.6,3.4,.2,mat('#3b2a1c'),cx+a,2,cz+b+w/2+.05);box(3.4,.25,1.2,mat('#1f2937'),cx+a,3.9,cz+b+w/2+.5)}
for(const a of[-16.5,16.5]){const px=cx+a,pz=cz+rnd()*24-12;box(.45,6,.45,mat('#7a5a3a'),px,3,pz);for(let l=0;l<6;l++){const leaf=box(3.4,.12,.8,mat('#2f6b2c'),px,6,pz);leaf.rotation.y=l*Math.PI/3;leaf.translateX(.45);leaf.rotateZ(-.28)}}}
for(let i=-6;i<=6;i++)for(let k=-288;k<290;k+=8){box(.25,.04,3,mat('#f2c230'),i*B,.03,k);box(3,.04,.25,mat('#f2c230'),k,.03,i*B)}
window.soleilBake(T,sc);
function car(color){const g=new T.Group(),paint=mat(color,.25,.55);const shape=(pts,w,m)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1]))),o=new T.Mesh(new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:true,bevelSize:.1,bevelThickness:.1,bevelSegments:3}),m);o.rotation.y=-Math.PI/2;o.position.x=w/2;o.castShadow=true;g.add(o)};shape([[-2.25,.55],[2.25,.55],[2.3,.95],[1.1,1.15],[-2.2,1.15]],2,paint);shape([[-1.45,1.15],[1.05,1.15],[.35,1.78],[-.95,1.78]],1.75,mat('#1d2b38',.06,.8));box(1.85,.1,1.35,paint,0,1.86,-.3,g);for(const x of[-1.12,1.12])for(const z of[-1.5,1.5])box(.12,.45,.45,mat('#c7ccd4',.25,.9),x*1.08,.48,z,g);
for(const x of[-1.1,1.1])for(const z of[-1.5,1.5]){const w=new T.Mesh(new T.CylinderGeometry(.48,.48,.35,18),mat('#111111',.9));w.rotation.z=Math.PI/2;w.position.set(x,.48,z);g.add(w)}
for(const x of[-.7,.7]){box(.45,.2,.08,mat('#fff6d0',.2),x,.85,2.32,g);box(.45,.2,.08,mat('#c01818',.3),x,.85,-2.32,g)}sc.add(g);return g}
let pn=0;function person(shirt){const g=new T.Group(),skin=['#c68a63','#8d5a3b','#e8b893','#5c3a28'][pn%4],hairC=['#2b1b12','#0d0d0d','#8a5a22','#b5651d'][(pn++*7)%4],
part=(geo,c,x,y,z,p=g)=>{const o=new T.Mesh(geo,mat(c,.7));o.position.set(x,y,z);o.castShadow=true;p.add(o);return o},cyl=(a,b,h)=>new T.CylinderGeometry(a,b,h,16),ball=r=>new T.SphereGeometry(r,20,14);
part(cyl(.43,.33,.9),shirt,0,1.38,0).scale.z=.62;part(ball(.43),shirt,0,1.8,0).scale.set(1,.35,.62);part(cyl(.34,.33,.24),'#1f2937',0,.92,0).scale.z=.65;part(cyl(.12,.13,.2),skin,0,1.94,0);
part(ball(.28),skin,0,2.22,0).scale.y=1.12;part(new T.SphereGeometry(.3,20,10,0,6.29,0,1.3),hairC,0,2.27,-.02).rotation.x=-.25;
for(const x of[-.1,.1]){part(ball(.045),'#f8fafc',x,2.25,.255);part(ball(.024),'#1e293b',x,2.25,.295)}
g.arms=[-.5,.5].map(x=>{const l=new T.Group();l.position.set(x,1.75,0);part(ball(.15),shirt,0,0,0,l);part(cyl(.13,.1,.45),shirt,0,-.23,0,l);part(cyl(.095,.075,.45),skin,0,-.63,0,l);part(ball(.12),skin,0,-.9,0,l);g.add(l);return l});
 g.legs=[-.19,.19].map(x=>{const l=new T.Group();l.position.set(x,.9,0);part(cyl(.17,.11,.82),'#24364f',0,-.42,0,l);g.add(l);return l});sc.add(g);return g}
const me=person('#d9483b');me.position.set(S.x,0,S.z);
const cars=['#b3141d','#f4f4f2','#10161d','#1456a8','#e3a51a'].map((c,i)=>{const m=car(c);m.position.set(i*B-96+4,0,i*17-30);m.v=0;m.ai=i>0;return m});cars[0].position.set(4,0,14);
for(let i=0;i<5;i++){const m=car(['#6b7280','#0f766e','#7f1d1d','#f8fafc','#334155'][i]);m.position.set(-170+i*60,0,(i-2)*B-4);m.rotation.y=Math.PI/2;m.v=0;m.ai=true;cars.push(m)}
const folk=Array.from({length:14},(_,i)=>{const p=person(['#2f855a','#2b6cb0','#d69e2e','#805ad5','#edf2f7'][i%5]);p.cx=(i%5-2)*B-24;p.cz=(i%4-2)*B+24;p.a=i*9;return p});
const goal=new T.Mesh(new T.CylinderGeometry(3,3,9,24,1,true),new T.MeshBasicMaterial({color:0xffd21f,transparent:true,opacity:.45,side:T.DoubleSide,depthWrite:false}));sc.add(goal);
const place=()=>goal.position.set(((S.done*5+2)%7-3)*B,4.5,((S.done*3+1)%7-3)*B+(S.done%2?16:-16));place();
let ride=null,time=.3,last=performance.now(),save=0,yaw=0;const keys={},map=$('map').getContext('2d');
const AREA=[[-292,292,-700,-292],[-18,18,-2018,-1982],[-292,292,-292,402],[-558,-290,-158,158],[290,462,-9,9],[460,635,-158,158]];
const hit=(x,z,r)=>!AREA.some(a=>x>=a[0]&&x<=a[1]&&z>=a[2]&&z<=a[3])||walls.some(w=>x>w[0]-r&&x<w[1]+r&&z>w[2]-r&&z<w[3]+r)||builds.some(b=>Math.abs(x-b[0])<b[2]+r-1&&Math.abs(z-b[1])<b[2]+r-1);
function act(){if(ciel.use())return;if(ride){const x=ride.position.x+Math.cos(yaw)*2.6,z=ride.position.z-Math.sin(yaw)*2.6;me.position.set(hit(x,z,.5)?ride.position.x:x,0,hit(x,z,.5)?ride.position.z:z);me.visible=true;ride.v=0;ride=null}else{const c=cars.find(c=>c.position.distanceTo(me.position)<5);if(c){ride=c;c.ai=false;yaw=c.rotation.y;me.visible=false}}}
const ALIAS={ArrowUp:'KeyW',ArrowDown:'KeyS',ArrowLeft:'KeyA',ArrowRight:'KeyD',KeyZ:'KeyW',KeyQ:'KeyA'};
onkeydown=e=>{if(e.code==='KeyE'&&!e.repeat)act();keys[ALIAS[e.code]||e.code]=1;if(e.code.startsWith('Arrow'))e.preventDefault()};onkeyup=e=>keys[ALIAS[e.code]||e.code]=0;onblur=()=>{for(const k in keys)keys[k]=0};
document.querySelectorAll('[data-k]').forEach(b=>{b.onpointerdown=()=>keys[b.dataset.k]=1;b.onpointerup=b.onpointerleave=b.onpointercancel=()=>keys[b.dataset.k]=0});$('act').onclick=()=>{act();$('act').blur()};
const store=()=>{const p=(ride||me).position;S.x=ride?p.x+3:p.x;S.z=p.z;if(hit(S.x,S.z,.5)){S.x=p.x;S.z=p.z}try{localStorage.setItem(K,JSON.stringify(S))}catch{}};addEventListener('pagehide',store);
if(hit(me.position.x,me.position.z,.5))me.position.set(0,0,12);
const look={yaw:0,pitch:.1,idle:9},monde=window.soleilMonde({T,sc,mat,box,person,car,cars,walls,S,store});
const turnView=(x,y)=>{const k=cam.fov/62;x*=k;y*=k;look.yaw-=x*.0028;look.pitch=Math.max(-1.1,Math.min(.9,look.pitch+y*.0022));look.idle=0};
const view=ren.domElement;let drag=null;
view.onpointerdown=e=>{if(e.pointerType==='mouse'){if(document.pointerLockElement!==view){const p=view.requestPointerLock&&view.requestPointerLock();p&&p.catch(()=>{})}else if(e.button===0)keys.click=1;else return}drag=[e.pointerId,e.clientX,e.clientY]};
addEventListener('pointerup',e=>{keys.click=0;if(drag&&e.pointerId===drag[0])drag=null});
addEventListener('pointermove',e=>{if(document.pointerLockElement===view)turnView(Math.max(-150,Math.min(150,e.movementX)),Math.max(-150,Math.min(150,e.movementY)));else if(drag&&e.pointerId===drag[0]){turnView((e.clientX-drag[1])*2,(e.clientY-drag[2])*2);drag=[e.pointerId,e.clientX,e.clientY]}});
let boost,ciel,action,style;const fx=window.soleilFx({T,sc,mat,box,F,cam});
const plus=window.soleilPlus({sky:w=>{ciel.shot(w);action.shot(w)},cam,monde,keys,fx,T,sc,S,mat,box,person,car,cars,me,hit,store,respawn:()=>{action.reset();ride=null;me.visible=true;me.position.set(0,0,12);yaw=0}});
boost=window.soleilBoost({T,sc,mat,box,car,cars,me,S,store,keys,monde,say:plus.say,G:plus.G});
ciel=window.soleilCiel({T,sc,cam,ren,mat,box,walls,builds,me,S,store,keys,look,monde,say:plus.say,hit,time:()=>time});window.soleilAvions=ciel;
action=window.soleilAction({person,fx,me,T,sc,cam,car,cars,box,mat,S,keys,monde,hit,plus,ciel});window.soleilJeu=action;
style=window.soleilStyle({T,sc,cam,ren,box,mat,cars,me,builds,fx,hit,keys});
let reach=1;
ren.setAnimationLoop(now=>{const d=Math.max(0,Math.min((now-last)/1000,.05));last=now;time=(time+d/240)%1;
look.idle+=d;const fwd=(keys.KeyW?1:0)-(keys.KeyS?1:0),turn=(keys.KeyA?1:0)-(keys.KeyD?1:0);let o=me;
if(ciel.flying){}else if(ride){o=ride;ride.v+=(fwd*(ride.top||26)-ride.v*.7)*d;yaw+=turn*d*1.8*Math.max(-1,Math.min(1,ride.v/9));const x=o.position.x+Math.sin(yaw)*ride.v*d,z=o.position.z+Math.cos(yaw)*ride.v*d;if(hit(x,z,1.6))ride.v*=-.3;else o.position.set(x,0,z);o.rotation.y=yaw;me.position.copy(o.position)}
else{yaw=look.yaw;const n=Math.hypot(fwd,turn)||1,x=me.position.x+(Math.sin(yaw)*fwd+Math.cos(yaw)*turn)/n*9*d,z=me.position.z+(Math.cos(yaw)*fwd-Math.sin(yaw)*turn)/n*9*d;if(!hit(x,me.position.z,.5))me.position.x=x;if(!hit(me.position.x,z,.5))me.position.z=z;me.rotation.y=yaw;me.legs.forEach((l,i)=>l.rotation.x=fwd||turn?Math.sin(now/90+i*Math.PI)*.7:0)}
for(const c of cars)if(c.ai&&c!==ride){const h=c.rotation.y,near=c.position.distanceTo(o.position)<8&&(o.position.x-c.position.x)*Math.sin(h)+(o.position.z-c.position.z)*Math.cos(h)>0;if(!near){c.position.x+=Math.sin(h)*11*d;c.position.z+=Math.cos(h)*11*d;if(c.position.z>288)c.position.z=-288;if(c.position.x>288)c.position.x=-288}}
for(const p of folk){p.a=(p.a+d*2)%136;const s=p.a/34|0,u=p.a%34-17,[x,z]=[[u,-17],[17,u],[-u,17],[-17,-u]][s];p.position.set(p.cx+x,.3,p.cz+z);p.rotation.y=[1.57,0,-1.57,3.14][s];p.legs.forEach((l,i)=>l.rotation.x=Math.sin(now/200+i*Math.PI)*.5)}
const e=Math.sin(time*6.283),day=Math.max(0,Math.min(1,e*2+.3));sky.setHex(0x0b1633).lerp(new T.Color(0x8ec5ee),day);if(Math.abs(e)<.35)sky.lerp(new T.Color(0xf4925a),(1-Math.abs(e)/.35)*.6);sc.fog.color.copy(sky);
hemi.intensity=.25+day*.55;sun.intensity=.15+day*1.3;sun.position.set(o.position.x+Math.cos(time*6.283)*100,30+Math.abs(e)*120,o.position.z+60);sun.target.position.copy(o.position);
const dist=Math.hypot(o.position.x-goal.position.x,o.position.z-goal.position.z);if(dist<4){const gain=50+S.done%4*10;S.money+=gain;S.done++;try{localStorage.setItem('planetGeekCoinsV1',String((Number(localStorage.getItem('planetGeekCoinsV1'))||0)+gain))}catch{}place();store()}
plus(d,o,ciel.flying?{v:0}:ride,ride?yaw:look.yaw);o=ride||me;
const inside=monde.tick(d,o,plus.say);if(ride&&look.idle>2)look.yaw+=Math.atan2(Math.sin(yaw-look.yaw),Math.cos(yaw-look.yaw))*Math.min(1,d*3);
const aiming=!!keys.aim&&!ride,zoom=aiming?[46,44,52,34,38,13][S.gun]:62;cam.fov+=(zoom-cam.fov)*Math.min(1,d*12);cam.updateProjectionMatrix();const cp=Math.cos(look.pitch),dir=new T.Vector3(Math.sin(look.yaw)*cp,-Math.sin(look.pitch),Math.cos(look.yaw)*cp),scoped=aiming&&S.gun===5,back=ride?13:scoped?-.5:aiming?3.2:inside?4.5:7,side=ride||scoped?0:1.3,want=new T.Vector3(o.position.x-Math.cos(look.yaw)*side,ride?3.5:scoped?2.2:inside?3.6:2.8,o.position.z+Math.sin(look.yaw)*side).addScaledVector(dir,-back);want.y=Math.max(.7,want.y);
{const hx=o.position.x,hz=o.position.z,hy=2.2,blocked=(x,y,z)=>builds.some(b=>y<(b[3]||6)+1&&Math.abs(x-b[0])<b[2]-.6&&Math.abs(z-b[1])<b[2]-.6)||(y<5.4&&walls.some(w=>Math.min(w[1]-w[0],w[3]-w[2])<=1.1&&x>w[0]-.35&&x<w[1]+.35&&z>w[2]-.35&&z<w[3]+.35));
let free=1;if(!scoped)for(let i=1;i<=40;i++){const u=i/40;if(blocked(hx+(want.x-hx)*u,hy+(want.y-hy)*u,hz+(want.z-hz)*u)){free=(i-1)/40;break}}
reach=free<reach?free:reach+(free-reach)*Math.min(1,d*5);if(reach<.999){want.x=hx+(want.x-hx)*reach;want.z=hz+(want.z-hz)*reach;want.y=hy+(want.y-hy)*reach+(1-reach)*1.3}me.visible=!ride&&!scoped&&reach>.14;}if(ride&&reach>.999&&cam.position.distanceTo(want)<30)cam.position.lerp(want,1-Math.exp(-14*d));else cam.position.copy(want);cam.lookAt(cam.position.clone().add(dir));boost(aiming,!!ride);if(reach<=.14)me.visible=false;ciel.tick(d,now);action.tick(d,o,ride);style(d,aiming);fx.tick(d,now,day,sky);
if((save+=d)>.15){save=0;$('hud').innerHTML=`Courses : ${S.done} · ${S.money} $<br>Rejoins le halo jaune : ${dist|0} m<br>${ride?Math.abs(ride.v*3.6)|0+' km/h · E pour descendre':'Clic : souris · E : voiture'}`;
map.clearRect(0,0,120,120);const dot=(p,c,r)=>{let x=(p.x-o.position.x)*.45,z=(p.z-o.position.z)*.45,n=Math.hypot(x,z);if(n>54){x*=54/n;z*=54/n}map.fillStyle=c;map.beginPath();map.arc(60+x,60+z,r,0,7);map.fill()};cars.forEach(c=>dot(c.position,'#ccc',2));dot(goal.position,'#ffd21f',6);dot(o.position,'#f44',5)}
if((store.t=(store.t||0)+d)>4){store.t=0;store()}ren.render(sc,cam)});
})();
