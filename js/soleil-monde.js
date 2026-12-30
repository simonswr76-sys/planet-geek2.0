window.soleilMonde=({T,sc,mat,box,person,car,cars,walls,S,store})=>{
const flat=(w,d,c,x,z,y=0)=>box(w,1,d,mat(c,.9),x,y-.5,z);
function sign(t,x,y,z){const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.fillStyle='#0f172a';g.fillRect(0,0,512,96);g.fillStyle='#fde68a';g.font='700 54px system-ui';g.textAlign='center';g.fillText(t,256,68);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));s.scale.set(12,2.25,1);s.position.set(x,y,z);sc.add(s)}
// aéroport à l'ouest
flat(270,320,'#8d9096',-425,0);flat(34,300,'#2c2f33',-500,0,.05);for(let z=-140;z<145;z+=14)box(.8,.05,7,mat('#f5f5f4'),-500,.08,z);
box(24,12,90,mat('#cfd8e0',.3,.4),-340,6,70);sign('AÉROPORT',-327,15,70);box(7,36,7,mat('#e5e7eb'),-350,18,-90);box(13,6,13,mat('#1d3b53',.1,.7),-350,39,-90);
for(const[x,z]of[[-420,40],[-420,-50],[-500,100]]){const g=new T.Group(),white=mat('#f4f6f8',.3,.4),body=new T.Mesh(new T.CylinderGeometry(2.4,2.4,26,16),white);body.rotation.x=Math.PI/2;body.position.y=4;const nose=new T.Mesh(new T.SphereGeometry(2.4,16,10),white);nose.position.set(0,4,13);g.add(body,nose);box(30,.4,5,white,0,3.6,0,g);box(11,.35,3,white,0,4.4,-12,g);box(.4,6,4,mat('#1d4ed8'),0,8,-12,g);for(const u of[-6,6])box(1.6,1.6,4,mat('#64748b',.3,.7),u,2.4,1,g);box(.5,2,.5,mat('#222222'),0,1,8,g);g.position.set(x,0,z);sc.add(g);walls.push([x-2.5,x+2.5,z-13,z+15])}
// pont et port à l'est
flat(172,20,'#4b4f55',376,0,.02);for(const z of[-10,10]){box(172,1.2,.6,mat('#b91c1c',.5,.4),376,.8,z);for(const x of[335,420]){box(2.5,34,2.5,mat('#b91c1c',.5,.4),x,15,z);for(let k=-4;k<=4;k++){const h=28-Math.abs(k)*5;box(.2,h,.2,mat('#7f1d1d'),x+k*8,h/2,z)}}}
flat(170,320,'#77736b',545,0);sign('PORT',468,9,-16);
const col=['#b91c1c','#1d4ed8','#15803d','#d97706','#64748b'];for(let i=0;i<60;i++){const x=490+(i%5)*14,z=40+(i/5%6|0)*16,y=1.5+(i/30|0)*3.1;box(10,3,5,mat(col[i*7%5],.6,.3),x,y,z);if(i<30)walls.push([x-5,x+5,z-2.5,z+2.5])}
for(const z of[-100,-30]){for(const x of[590,610])box(1.5,30,1.5,mat('#facc15',.5,.4),x,15,z);box(56,2,2,mat('#facc15',.5,.4),610,30,z);box(.2,14,.2,mat('#222222'),632,23,z)}
for(const z of[-90,70]){box(28,9,90,mat('#7f1d1d',.5,.3),652,2,z);box(20,10,16,mat('#f1f5f9'),652,11,z-30)}
// bâtiments où l'on peut entrer
const rooms=[],doors=[],bags=[];
function room(name,x,z,w,d,c,gap){flat(w,d,'#c9b79c',x,z,.36);const m=mat(c),wall=(a,b,p,q)=>{box(p,5,q,m,a,2.8,b);walls.push([a-p/2,a+p/2,b-q/2,b+q/2])};
wall(x,z-d/2,w,.8);wall(x-w/2,z,.8,d);wall(x+w/2,z,.8,d);const g=gap||5,side=(w-g)/2;wall(x-w/2+side/2,z+d/2,side,.8);wall(x+w/2-side/2,z+d/2,side,.8);
if(!gap){const door=box(5,4.4,.4,mat('#5b3a22',.6),x,2.5,z+d/2),rect=[x-2.5,x+2.5,z+d/2-.4,z+d/2+.4];walls.push(rect);doors.push({m:door,x,z:z+d/2,hp:100,rect})}
const roof=box(w+1,.6,d+1,mat('#57534e'),x,5.5,z);sign(name,x,7.4,z+d/2+.5);rooms.push({name,x,z,w,d,roof})}
room('BANQUE',24,-24,26,24,'#e7e2d6');room('ÉPICERIE',-24,24,18,16,'#c98f72');room('VILLA',72,72,18,16,'#bfd8d2');room('ENTREPÔT',530,-60,30,26,'#8b98a5');room('HANGAR',-380,-120,34,28,'#9fb1ba');
room('ARMURERIE',-24,-24,26,22,'#7f1d1d',6);room('CONCESSION',72,24,32,28,'#e2e8f0',12);room('GARAGE',24,72,28,24,'#1d4ed8',12);
for(let i=0;i<6;i++){box(.25,.25,1.6,mat('#111111',.3,.8),-34+i*4,2.6,-34);box(.2,.5,.3,mat('#6b3f22'),-34+i*4,2.3,-34.3)}box(10,1.2,1.4,mat('#4a2c17'),-24,1,-31);walls.push([-29,-19,-31.7,-30.3]);
[['#dc2626',-9],['#f59e0b',9]].forEach(([c,u])=>{const m=car(c);m.position.set(72+u,0,18);m.rotation.y=-u/14;walls.push([70.5+u,73.5+u,15.5,20.5])});for(const u of[-11,11])box(1,4,1,mat('#dc2626',.4,.6),24+u,2.3,66);
function solid(w,h,dp,c,x,z){box(w,h,dp,mat(c,.5,.3),x,h/2+.36,z);walls.push([x-w/2,x+w/2,z-dp/2,z+dp/2])}
solid(16,1.3,1.2,'#6b4226',21,-22);solid(7,1.1,3,'#334155',-24,20);solid(6,1,3,'#7c2d12',72,70);solid(6,4,4,'#92700c',530,-68);solid(6,4,4,'#92700c',522,-54);
for(const[x,z,v]of[[18,-32,500],[24,-32,500],[30,-32,600],[-30,19,60],[78,67,120],[540,-70,200]]){const b=box(1.4,1,1,mat('#166534',.6),x,.9,z);bags.push({m:b,x,z,v,wait:0})}
sign('$ COFFRE',24,4,-33);
return{rooms,doors,guards:[[16,-29],[32,-29],[24,-18],[536,-55],[-372,-115]],
shootDoor(o,yaw,range,dmg){for(const d of doors){if(d.hp<=0)continue;const dx=d.x-o.position.x,dz=d.z-o.position.z,n=Math.hypot(dx,dz);if(n<Math.min(range,16)&&(dx*Math.sin(yaw)+dz*Math.cos(yaw))/n>.75){d.hp-=dmg;d.m.position.x=d.x+(Math.random()-.5)*.3;if(d.hp<=0){walls.splice(walls.indexOf(d.rect),1);d.m.rotation.x=-Math.PI/2;d.m.position.set(d.x,.45,d.z-2.2);d.wait=60}return true}}return false},
tick(d,o,say){let inside=false;for(const r of rooms){const i=Math.abs(o.position.x-r.x)<r.w/2&&Math.abs(o.position.z-r.z)<r.d/2;r.roof.visible=!i;if(i)inside=true}
for(const b of bags){if(b.wait>0){if((b.wait-=d)<=0)b.m.visible=true}else if(Math.hypot(o.position.x-b.x,o.position.z-b.z)<2){b.wait=90;b.m.visible=false;S.money+=b.v;say(`Butin : +${b.v} $`);store()}}
for(const q of doors)if(q.hp<=0&&(q.wait-=d)<=0&&Math.hypot(o.position.x-q.x,o.position.z-q.z)>12){q.hp=100;walls.push(q.rect);q.m.rotation.x=0;q.m.position.set(q.x,2.5,q.z)}
return inside}}};
