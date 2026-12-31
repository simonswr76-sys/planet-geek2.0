window.soleilAction=c=>{const{T,sc,cam,car,cars,box,mat,S,keys,monde,hit,plus,ciel,person,fx}=c,$=i=>document.getElementById(i);
// sons synthétisés
let on=localStorage.getItem('pgSoleilSonV1')!=='non',A,out,noise,eng,engG,sir,sirG;
const label=()=>$('son').textContent='Son : '+(on?'oui':'non');label();
function start(){if(A)return A.resume();const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;A=new AC();out=A.createGain();out.gain.value=on?.5:0;out.connect(A.destination);
noise=A.createBuffer(1,A.sampleRate,A.sampleRate);const n=noise.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;
const tone=type=>{const o=A.createOscillator(),g=A.createGain(),f=A.createBiquadFilter();o.type=type;g.gain.value=0;f.frequency.value=1400;o.connect(f).connect(g).connect(out);o.start();return[o,g]};[eng,engG]=tone('sawtooth');[sir,sirG]=tone('square')}
addEventListener('pointerdown',start);addEventListener('keydown',start);
$('son').onclick=()=>{on=!on;localStorage.setItem('pgSoleilSonV1',on?'oui':'non');if(out)out.gain.value=on?.5:0;label();$('son').blur()};
function bang(dur,freq,vol){if(!A||!on)return;const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime;s.buffer=noise;f.type='lowpass';f.frequency.setValueAtTime(freq,t);f.frequency.exponentialRampToValueAtTime(80,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f).connect(g).connect(out);s.start(t,Math.random()*.2,dur)}
// police
let stars=0,calm=0,money=S.money,open=0,clock=0;const cops=[];
const wanted=n=>{stars=Math.min(5,stars+n);calm=0;plus.say('La police te recherche !')};
function cop(){const m=car('#f8fafc');box(2.24,.32,1.5,mat('#111827'),0,.86,0,m);const l=[-.35,.35].map((x,i)=>box(.55,.22,.4,new T.MeshBasicMaterial({color:i?0x2563eb:0xdc2626}),x,2.02,-.3,m));Object.assign(m,{lights:l,v:0,ai:false,police:true,top:30,stuck:0,cd:2});m.visible=false;cars.push(m);return m}
for(let i=0;i<5;i++)cops.push(cop());
// policiers à pied
function officer(){const f=person('#1e3a8a'),dark=mat('#0b1220',.6),steel=mat('#14171c',.3,.85);box(.62,.2,.62,dark,0,2.46,0,f);box(.4,.05,.24,dark,0,2.39,.36,f);box(.14,.14,.05,mat('#d4af37',.3,.9),.18,1.6,.29,f);box(.13,.4,.17,steel,0,-.98,.08,f.arms[1]);box(.12,.17,.3,steel,0,-.88,.2,f.arms[1]);f.visible=false;return f}
for(const m of cops)m.crew=[officer(),officer()];
function deploy(m){m.out=true;m.crew.forEach((f,i)=>{const s=i?1:-1,x=m.position.x+Math.cos(m.rotation.y)*s*2.4,z=m.position.z-Math.sin(m.rotation.y)*s*2.4,free=!hit(x,z,.5);f.position.set(free?x:m.position.x,0,free?z:m.position.z);f.rotation.x=0;Object.assign(f,{hp:100,down:0,cd:1+i*.6,visible:true})})}
function recall(m){m.out=false;m.crew.forEach(f=>f.visible=false)}
function walk(f,p,d,ride){if(!f.visible)return;if(f.down){f.rotation.x=Math.max(-1.57,f.rotation.x-d*5);if((f.down-=d)<=0)f.visible=false;return}
const dx=p.x-f.position.x,dz=p.z-f.position.z,n=Math.hypot(dx,dz),moving=n>7;f.rotation.y=Math.atan2(dx,dz);
if(moving){const x=f.position.x+dx/n*5.5*d,z=f.position.z+dz/n*5.5*d;if(!hit(x,f.position.z,.5))f.position.x=x;if(!hit(f.position.x,z,.5))f.position.z=z}
f.legs.forEach((l,i)=>l.rotation.x=moving?Math.sin(clock*10+i*3.14)*.7:0);f.arms[1].rotation.x=-1.5;f.arms[0].rotation.x=-1.2;
let wall=false;for(let k=1;k<8;k++)if(hit(f.position.x+dx*k/8,f.position.z+dz*k/8,0))wall=true;
if(!wall&&n<20&&(f.cd-=d)<=0){f.cd=1.5;bang(.12,2800,.3);if(Math.random()<.5)plus.damage(ride?2:6)}
if(ride&&n<2.6&&Math.abs(ride.v)>6){f.down=8;fx.hit(f.position,true);wanted(1)}}
function place(m,o){for(let k=0;k<30;k++){const s=Math.random()<.5?-1:1,along=s*(55+Math.random()*40),road=Math.random()<.5,x=road?Math.round(o.x/48)*48+3:o.x+along,z=road?o.z+along:Math.round(o.z/48)*48+3;if(!hit(x,z,1.6)){m.position.set(x,0,z);m.hp=150;m.stuck=0;m.visible=true;return}}}
// dégâts des voitures
function hurtCar(m,n){if(m.gone)return;m.hp=(m.hp??150)-n;const body=m.children[Math.random()*m.children.length|0];body.rotation.z+=(Math.random()-.5)*.08;
if(m.hp<=0){ciel.boom(m.position.clone().setY(1),60);bang(1.4,1800,1);m.gone=25;m.home=m.home||m.position.clone();m.visible=false;m.v=0;m.from=m.position.clone();m.position.y=-50;if(m.police)wanted(1)}}
function shot(w){const aimAt=cam.getWorldDirection(new T.Vector3());for(const m of cops)for(const f of m.crew){if(!f.visible||f.down)continue;const p=f.position.clone().setY(1.4),t=p.clone().sub(cam.position).dot(aimAt);if(t>0&&t<w.range&&cam.position.clone().addScaledVector(aimAt,t).distanceTo(p)<1){f.hp-=w.dmg;fx.hit(f.position,f.hp<=0);if(f.hp<=0){f.down=8;wanted(1)}break}}
bang(w.range<20?.45:w.range>100?.6:.18,w.range<20?1500:3200,.8);const dir=cam.getWorldDirection(new T.Vector3());let best=null,bd=Math.min(w.range,120);
for(const m of cars){if(!m.visible||m.gone)continue;const p=m.position.clone().setY(1),t=p.clone().sub(cam.position).dot(dir);if(t>0&&t<bd&&cam.position.clone().addScaledVector(dir,t).distanceTo(p)<1.8){best=m;bd=t}}if(best)hurtCar(best,w.dmg*.6)}
let lastV=0,last=null;
function tick(d,o,ride){clock+=d;const p=o.position;
const bank=monde.rooms[0];if(S.money-money>=250&&Math.abs(p.x-bank.x)<bank.w/2&&Math.abs(p.z-bank.z)<bank.d/2)wanted(3);money=S.money;
const n=monde.doors.filter(q=>q.hp<=0).length;if(n>open){wanted(1);bang(.5,600,1)}open=n;
if(ride&&ride===last&&lastV>12&&ride.v<0){hurtCar(ride,lastV*2);bang(.3,900,.9)}last=ride;lastV=ride?ride.v:0;
let near=999;for(const[i,m]of cops.entries()){if(m.gone||m===ride)continue;if(i>=stars){m.visible=false;if(m.out)recall(m);continue}if(!m.visible)place(m,p);if(!m.visible)continue;
const dx=p.x-m.position.x,dz=p.z-m.position.z,dist=Math.hypot(dx,dz);near=Math.min(near,dist);m.lights.forEach((l,k)=>l.visible=(clock*6|0)%2===k);
const slow=!ride||Math.abs(ride.v)<4;if(!m.out&&dist<18&&slow&&!ciel.flying)deploy(m);else if(m.out&&(dist>32||!slow||ciel.flying))recall(m);if(m.out){for(const f of m.crew)walk(f,p,d,ride);continue}
if(dist>9){const s=19*d,ux=dx/dist*s,uz=dz/dist*s,x=m.position.x,z=m.position.z;if(!hit(x+ux,z+uz,1.4))m.position.set(x+ux,0,z+uz);else if(Math.abs(dx)>2&&!hit(x+Math.sign(dx)*s,z,1.4))m.position.x+=Math.sign(dx)*s;else if(!hit(x,z+Math.sign(dz)*s,1.4))m.position.z+=Math.sign(dz)*s;else m.stuck+=d;
const mx=m.position.x-x,mz=m.position.z-z;if(mx||mz)m.rotation.y=Math.atan2(mx,mz)}
if(m.stuck>2||dist>170)place(m,p);if(dist<16&&!ciel.flying&&(m.cd-=d)<=0){m.cd=1.3;bang(.15,2500,.35);if(Math.random()<.5)plus.damage(ride?2:6)}}
if(stars){calm=near>75?calm+d:0;if(calm>18){stars=0;plus.say('Tu as semé la police')}}
for(const m of cars){if(m.gone){if((m.gone-=d)<=0){m.gone=0;m.hp=150;m.visible=!m.police;m.position.copy(m.police?m.from:m.home);m.position.y=0}}else if(m.visible&&m.hp<80&&Math.random()<d*9)ciel.puff(m.position.clone().setY(1.6),m.hp<35&&Math.random()<.4)}
if(A){const t=A.currentTime,driving=ride||ciel.flying;eng.frequency.setTargetAtTime(ciel.flying?95:45+Math.abs(ride?ride.v:0)*4,t,.1);engG.gain.setTargetAtTime(driving?.09:0,t,.15);sir.frequency.setTargetAtTime(clock%1<.5?650:880,t,.04);sirG.gain.setTargetAtTime(stars&&near<90?.07*(1-near/100):0,t,.1)}
$('wanted').textContent='★'.repeat(stars)}
return{tick,shot,bang,reset(){stars=0},wanted}};
