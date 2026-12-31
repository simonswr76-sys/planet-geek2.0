(()=>{let onHit=()=>{};
const style=window.soleilStyle;window.soleilStyle=a=>{const next=style(a),h=a.fx.hit;a.fx.hit=(p,dead)=>{h(p,dead);onHit(dead)};return next};
const make=window.soleilAction;window.soleilAction=c=>{const api=make(c),{T,sc,cam,cars,me,S,store,monde,ciel,plus}=c;
const el=css=>{const d=document.createElement('div');d.style.cssText='position:fixed;pointer-events:none;text-shadow:0 1px 4px #000;'+css;document.body.append(d);return d};
// marqueur de touche, recul, douilles, étincelles
const mark=el('left:50%;top:50%;translate:-50% -50%;font:900 30px system-ui;opacity:0');mark.textContent='✕';
onHit=dead=>{mark.style.color=dead?'#ffd21f':'#fff';mark.animate([{opacity:1,scale:dead?1.8:1.3},{opacity:0,scale:1}],{duration:dead?450:180})};
const bits=[],geo=new T.BoxGeometry(.07,.07,.2),brass=new T.MeshStandardMaterial({color:0xd4a017,metalness:.9,roughness:.25}),spark=new T.MeshBasicMaterial({color:0xffd66b});let kick=0;
function emit(p,m,n,power,life){for(let i=0;i<n&&bits.length<120;i++){const o=new T.Mesh(geo,m);o.position.copy(p);o.v=new T.Vector3(Math.random()-.5,Math.random()*.9,Math.random()-.5).multiplyScalar(power);o.life=life;sc.add(o);bits.push(o)}}
const shot=api.shot;api.shot=w=>{shot(w);kick=Math.min(.05,kick+w.dmg*.00045);emit(me.position.clone().setY(1.5),brass,1,5,1);
const dir=cam.getWorldDirection(new T.Vector3());for(const m of cars){const t=m.position.clone().sub(cam.position).dot(dir),q=cam.position.clone().addScaledVector(dir,t);if(m.visible&&t>0&&t<w.range&&q.distanceTo(m.position.clone().setY(1))<1.8){emit(q,spark,9,11,.35);return}}
if(dir.y<-.03){const t=cam.position.y/-dir.y;if(t<w.range)emit(cam.position.clone().addScaledVector(dir,t),spark,6,8,.3)}};
// missions
const hud=el('left:10px;top:108px;max-width:300px;font:700 14px system-ui;color:#86efac');
const beacon=new T.Mesh(new T.CylinderGeometry(3,3,40,20,1,true),new T.MeshBasicMaterial({color:0x22c55e,transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false}));sc.add(beacon);
S.mission=S.mission||{n:0,step:0,loot:0};const M=S.mission,[bank,,villa]=monde.rooms,race=[[0,96],[96,96],[96,-96],[0,-96]];
let money=S.money,time=0,top={x:0,z:0};
const inRoom=(p,r)=>Math.abs(p.x-r.x)<r.w/2&&Math.abs(p.z-r.z)<r.d/2,step=()=>{M.step++;store()},win=(n,gain)=>{S.money+=gain;M.n++;M.step=M.loot=0;store();plus.say(`${n} réussie : +${gain} $`)};
function mission(d,o,ride){const p=o.position,kind=M.n%3;let text,at=null;
if(kind===0){const gain=Math.max(0,S.money-money);
if(M.step===0){text='Le casse : entre dans la banque';at=[bank.x,bank.z+bank.d/2];if(inRoom(p,bank))step()}
else if(M.step===1){if(inRoom(p,bank))M.loot+=gain;text=`Ramasse le butin : ${M.loot}/1000 $`;at=[bank.x,bank.z-7];if(M.loot>=1000)step()}
else if(M.step===2){text='Sème la police';if(!document.getElementById('wanted').textContent)step()}
else{text='Mets-toi à l’abri dans la villa';at=[villa.x,villa.z];if(inRoom(p,villa))win('Mission',2000)}}
else if(kind===1){if(M.step===0){text='Course : monte dans une voiture';if(ride){step();time=90}}
else{if(time<=0)time=90;time-=d;at=race[M.step-1];text=`Point ${M.step}/4 · ${Math.ceil(time)} s`;if(time<=0){M.step=0;plus.say('Temps écoulé')}else if(ride&&Math.hypot(p.x-at[0],p.z-at[1])<7){if(M.step===4)win('Course',800);else step()}}}
else{if(M.step===0){text='Pilote : prends un avion à l’aéroport';at=[-500,-135];if(ciel.flying)step()}
else if(M.step===1){text=`Monte à 80 m : ${p.y|0} m`;if(ciel.flying&&p.y>80)step();else if(!ciel.flying){M.step=0}}
else{text='Atterris à l’aéroport et arrête-toi';at=[-500,0];if(!ciel.flying){M.step=0}else{if(p.y<.1&&Math.hypot(p.x-top.x,p.z-top.z)<.02&&Math.abs(p.x+425)<135&&Math.abs(p.z)<160)win('Mission de pilote',1500);top={x:p.x,z:p.z}}}}
money=S.money;beacon.visible=!!at;if(at){beacon.position.set(at[0],20,at[1]);text+=` · ${Math.hypot(p.x-at[0],p.z-at[1])|0} m`}hud.textContent='🎯 '+text}
const tick=api.tick;api.tick=(d,o,ride)=>{tick(d,o,ride);mission(d,o,ride);if(kick>0){cam.rotateX(kick);kick=Math.max(0,kick-d*.3)}
for(let i=bits.length;i--;){const b=bits[i];b.v.y-=15*d;b.position.addScaledVector(b.v,d);b.rotation.x+=d*9;if(b.position.y<.05){b.position.y=.05;b.v.set(0,0,0)}if((b.life-=d)<=0){sc.remove(b);bits.splice(i,1)}}};
return api}})();
