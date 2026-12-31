window.soleilPlus=a=>{'use strict';
const{T,sc,S,mat,box,person,car,cars,me,hit,store,monde,keys}=a,
 blocked=(p,q)=>{for(let k=1;k<12;k++){const u=k/12;if(hit(p.x+(q.x-p.x)*u,p.z+(q.z-p.z)*u,0))return true}return false},$=i=>document.getElementById(i);
const G=[{n:'Pistolet',p:0,dmg:34,cd:.4,range:40},{n:'Mitraillette',p:400,dmg:18,cd:.1,range:35},{n:'Fusil à pompe',p:700,dmg:100,cd:.9,range:18},{n:'Fusil d’assaut',p:1200,dmg:34,cd:.13,range:55},{n:'Magnum',p:900,dmg:80,cd:.6,range:45},{n:'Sniper',p:2500,dmg:120,cd:1.2,range:160}];
S.guns=S.guns||[0];S.gun=S.gun||0;S.kills=S.kills||0;let hp=S.hp>0?S.hp:100,cool=0,fire=false,msg='',msgT=0,clock=0;
const say=m=>{msg=m;msgT=2.5};
const gun=new T.Group();me.add(gun);gun.position.set(.55,1.35,.35);box(.14,.18,.7,mat('#15181c',.3,.8),0,0,.1,gun);box(.12,.3,.14,mat('#15181c',.3,.8),0,-.2,-.1,gun);
function sign(text,color,x,z){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.fillStyle=color;g.fillRect(0,0,256,64);g.fillStyle='#fff';g.font='700 34px system-ui';g.textAlign='center';g.fillText(text,128,44);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));s.scale.set(7,1.75,1);s.position.set(x,5,z);sc.add(s)}
const shops=[['SNACK','#b45309',-9,30]].map(([n,c,x,z])=>{box(4,1.1,2,mat(c),x,.85,z);for(const u of[-2,2])box(.15,3.4,.15,mat('#444444',.4,.6),x+u,1.9,z);for(let i=0;i<8;i++)box(.56,.2,3,mat(i%2?'#f5f5f4':c),x-1.96+i*.56,3.7,z);const p=person('#e5e7eb');p.position.set(x+(x>0?1:-1),.3,z);sign(n,c,x,z);return{n,x,z}});
for(let x=-144;x<=144;x+=48)for(let z=-120;z<=120;z+=48){box(.2,5,.2,mat('#30343a',.4,.7),x+6.4,2.5,z);const l=box(.9,.25,.4,new T.MeshBasicMaterial({color:0xffe9a8}),x+6,5,z);l.castShadow=false;box(2,.15,.6,mat('#6b4226'),x+7.6,.75,z+8)}
[['#f2b705',1.0,'TAXI'],['#f8fafc',1.0,'POLICE'],['#ea580c',1.45,'SPORT'],['#64748b',.8,'FOURGON']].forEach(([c,f,n],i)=>{const m=car(c);m.position.set([-4,-52,44,100][i],0,[34,14,-20,60][i]);m.v=0;m.ai=false;m.top=26*f;
if(n==='TAXI')box(.9,.3,.5,mat('#111111'),0,2.05,-.3,m);if(n==='POLICE'){box(.5,.22,.4,mat('#dc2626'),-.35,2,-.3,m);box(.5,.22,.4,mat('#2563eb'),.35,2,-.3,m);box(2.24,.3,1.4,mat('#111827'),0,.85,0,m)}if(n==='SPORT'){box(2.3,.1,.5,mat('#111111'),0,1.55,-2.2,m);m.scale.y=.85}if(n==='FOURGON')box(2.1,1.3,2.6,mat(c,.4,.3),0,1.8,-.8,m);cars.push(m)});
const foes=[];function spawn(f){let x,z;if(f.home)[x,z]=f.home;else do{x=(Math.random()*13-6|0)*48+(Math.random()*6-3);z=Math.random()*540-270}while(hit(x,z,1)||Math.hypot(x-me.position.x,z-me.position.z)<50);f.position.set(x,0,z);f.rotation.x=0;f.hp=100;f.dead=0;f.cd=1}
for(let i=0;i<20+monde.guards.length;i++){const f=person(i<20?'#111827':'#1e3a8a');f.home=monde.guards[i-20];box(.56,.16,.56,mat('#dc2626'),0,2.28,0,f);{const h=f.arms[1],k=mat('#14171c',.3,.85);box(.14,.8,.18,k,0,-1.18,.06,h);box(.12,.2,.46,k,0,-1.05,.3,h);box(.13,.34,.14,mat('#6b3f22'),0,-.68,.02,h)}spawn(f);foes.push(f)}
const shots=[];function tracer(p,q,c){const l=new T.Line(new T.BufferGeometry().setFromPoints([p.clone().setY(1.4),q.clone().setY(1.4)]),new T.LineBasicMaterial({color:c}));l.life=.07;sc.add(l);shots.push(l)}
function shoot(o,yaw){const w=G[S.gun];if(cool>0)return;cool=w.cd;let best=null,bd=w.range;
for(const f of foes){if(f.dead)continue;const n=f.position.distanceTo(o.position),dx=f.position.x-a.cam.position.x,dz=f.position.z-a.cam.position.z;if(n<bd&&(dx*Math.sin(yaw)+dz*Math.cos(yaw))/Math.hypot(dx,dz)>(keys.aim?.996:.98)&&!blocked(o.position,f.position)){best=f;bd=n}}
const end=best?best.position:o.position.clone().add(new T.Vector3(Math.sin(yaw)*w.range,0,Math.cos(yaw)*w.range));tracer(o.position,end,0xffe066);a.fx.flash(o.position,yaw);a.sky(w);
if(!best)monde.shootDoor(o,yaw,w.range,w.dmg);
if(best){best.hp-=w.dmg;best.stagger=.3;{const k=w.dmg/100,x=best.position.x+Math.sin(yaw)*k,z=best.position.z+Math.cos(yaw)*k;if(!hit(x,z,.6))best.position.set(x,0,z)}a.fx.hit(best.position,best.hp<=0)}
if(best&&best.hp<=0){best.dead=6;S.money+=25;S.kills++;say('Bandit neutralisé : +25 $');store()}}
const near=()=>shops.find(s=>Math.hypot(me.position.x-s.x,me.position.z-s.z)<7);
function buy(){const s=near();if(!s)return;const pay=n=>{if(S.money<n){say(`Il te faut ${n} $`);return false}S.money-=n;return true};
if(s.n==='ARMES'){const i=G.findIndex((_,i)=>!S.guns.includes(i));if(i<0)say('Tu as déjà toutes les armes');else if(pay(G[i].p)){S.guns.push(i);S.gun=i;say(G[i].n+' acheté')}}
else if(s.n==='SNACK'){if(hp<100&&pay(20)){hp=100;say('Vie remise à 100')}else if(hp>=100)say('Tu es en pleine forme')}
else{const c=cars.find(c=>c.position.distanceTo(me.position)<12);if(!c)say('Gare une voiture près du garage');else if(pay(50)){c.children[0].material=mat(`#${(Math.random()*16777215|0).toString(16).padStart(6,'0')}`,.25,.55);say('Voiture repeinte')}}store()}
const swap=()=>{S.gun=S.guns[(S.guns.indexOf(S.gun)+1)%S.guns.length];say(G[S.gun].n);store()};
addEventListener('keydown',e=>{if(e.code==='KeyF'||e.code==='Space'){e.preventDefault();fire=true}if(!e.repeat&&e.code==='KeyB')buy();if(!e.repeat&&e.code==='KeyR')swap()});addEventListener('keyup',e=>{if(e.code==='KeyF'||e.code==='Space')fire=false});
const b=$('fire');b.onpointerdown=()=>fire=true;b.onpointerup=b.onpointerleave=b.onpointercancel=()=>fire=false;$('buy').onclick=buy;$('swap').onclick=swap;addEventListener('blur',()=>fire=false);
const tick=(d,o,ride,yaw)=>{clock+=d;cool-=d;msgT-=d;gun.visible=false;S.hp=hp;if((fire||keys.click)&&!ride)shoot(o,yaw);
for(const f of foes){if(f.dead){f.rotation.x=Math.max(-1.57,f.rotation.x-d*5);if((f.dead-=d)<=0)spawn(f);continue}const dx=o.position.x-f.position.x,dz=o.position.z-f.position.z,n=Math.hypot(dx,dz);
if(ride&&n<2.6&&Math.abs(ride.v)>6){a.fx.hit(f.position,true);f.dead=6;f.rotation.x=-1.57;S.money+=10;continue}
f.rotation.x=f.stagger>0?-.25:0;if((f.stagger-=d)>0)continue;
if(n<28){f.rotation.y=Math.atan2(dx,dz);if(n>10){const x=f.position.x+dx/n*4*d,z=f.position.z+dz/n*4*d;if(!hit(x,z,.6))f.position.set(x,0,z)}
if(n<18&&!blocked(f.position,o.position)&&(f.cd-=d)<=0){f.cd=1.4;tracer(f.position,o.position,0xff5533);if(Math.random()<.6){hp-=ride?3:8;a.fx.hurt()}}}f.arms[1].rotation.x=n<28?-1.5:0;f.arms[0].rotation.x=n<28?-1.1:0;f.legs.forEach((l,i)=>l.rotation.x=n<28&&n>10?Math.sin(clock*9+i*3.14)*.6:0)}
for(let i=shots.length;i--;)if((shots[i].life-=d)<=0){sc.remove(shots[i]);shots[i].geometry.dispose();shots[i].material.dispose();shots.splice(i,1)}
if(hp<=0){hp=100;S.money=Math.max(0,S.money-50);cars.forEach(c=>c.v=0);say('K.O. ! Retour au départ (-50 $)');a.respawn()}
$('buy').hidden=!near()||!!ride;
$('stats').textContent=`❤ ${Math.max(0,hp)} · ${G[S.gun].n} · Bandits : ${S.kills}${near()&&!ride?' · B : '+near().n:''}${msgT>0?' · '+msg:''}`};
tick.say=say;tick.damage=n=>{hp-=n;a.fx.hurt()};tick.G=G;return tick};
