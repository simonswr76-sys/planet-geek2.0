window.soleilBoost=({T,sc,mat,box,car,cars,me,S,store,keys,monde,say,G})=>{
const $=i=>document.getElementById(i),ball=(r,c,x,y,z,p)=>{const m=new T.Mesh(new T.SphereGeometry(r,10,8),mat(c));m.position.set(x,y,z);p.add(m)};
// personnages : visage, mains, chaussures, ceinture
for(const p of sc.children.filter(o=>o.legs)){for(const x of[-.52,.52])ball(.13,'#c68a63',x,.9,0,p);for(const x of[-.3,.3])ball(.07,'#c68a63',x,2.12,0,p);ball(.06,'#b57a55',0,2.06,.31,p);box(.16,.035,.03,mat('#7a3b32'),0,1.96,.29,p);box(.84,.12,.49,mat('#1c1917'),0,.92,0,p);box(.14,.1,.05,mat('#d4af37',.3,.9),0,.92,.27,p);box(.3,.12,.05,mat('#f1f5f9'),0,1.76,.23,p);p.legs.forEach(l=>box(.34,.17,.52,mat('#0f0f10',.4),0,-.84,.09,l))}
// voitures : rétroviseurs, calandre, plaques, pots, jantes, poignées
function detail(c){const chrome=mat('#d9dee5',.18,.95),noir=mat('#0b0d10',.5);for(const x of[-1.2,1.2]){box(.28,.2,.16,noir,x,1.3,.85,c);box(.05,.07,.35,chrome,x*.93,1.02,-.15,c);box(.08,.2,3,noir,x*.9,.5,0,c)}box(1.1,.28,.06,noir,0,.75,2.4,c);for(let i=0;i<4;i++)box(1,.02,.02,chrome,0,.66+i*.06,2.44,c);for(const z of[2.45,-2.38])box(.75,.18,.03,mat('#f8fafc'),0,z>0?.5:.72,z,c);for(const x of[-.65,.65])box(.18,.18,.3,chrome,x,.5,-2.38,c);for(const x of[-1.3,1.3])for(const z of[-1.5,1.5])for(let k=0;k<3;k++)box(.04,.6,.08,chrome,x,.48,z,c).rotation.x=k*1.05}
cars.forEach(detail);
// armes visibles
const hold=new T.Group();hold.position.set(.55,1.3,.35);me.add(hold);const metal=mat('#1b1f24',.25,.85),wood=mat('#6b3f22',.7);
const models=[[.6],[.8],[1.4,1],[1.3,1],[.8],[1.9,1]].map(([len,w],i)=>{const g=new T.Group();box(.13,.17,len,metal,0,0,len/2-.2,g);box(.11,.32,.15,w?wood:metal,0,-.22,0,g);if(i===1||i===3)box(.09,.42,.14,metal,0,-.27,.3,g);if(w)box(.14,.2,.45,wood,0,-.05,-.4,g);if(i===4)box(.24,.24,.22,metal,0,-.03,.15,g);if(i===5){box(.12,.12,.55,metal,0,.17,.3,g);box(.06,.06,.5,metal,0,0,1.8,g)}hold.add(g);return g});
// voitures achetées et améliorations
const TYPES=[['Berline',800,'#334155',30],['Sportive',2000,'#dc2626',36],['Supercar',5000,'#f59e0b',45]];
S.owned=S.owned||[];S.up=S.up||{moteur:0,couleur:null,aileron:false};const mine=[];
function make(o){const c=car(TYPES[o.t][2]);detail(c);c.position.set(o.x,0,o.z);c.rotation.y=o.h;c.v=0;c.ai=false;c.base=TYPES[o.t][3];if(o.t){box(2.3,.08,.5,mat('#111111'),0,1.45,-2.2,c);c.scale.y=o.t>1?.78:.88}cars.push(c);mine.push(c);tune(c)}
function tune(c){c.base=c.base||c.top||26;c.top=c.base+S.up.moteur*4;if(S.up.couleur)c.children[0].material=mat(S.up.couleur,.2,.65);if(S.up.aileron&&!c.wing){c.wing=true;box(2.2,.1,.55,mat('#111111',.3,.5),0,1.72,-2.1,c);for(const x of[-.8,.8])box(.1,.5,.15,mat('#111111'),x,1.45,-2.1,c)}}
S.owned.forEach(make);
function save(){S.owned.forEach((o,i)=>{const c=mine[i];o.x=c.position.x;o.z=c.position.z;o.h=c.rotation.y});store()}
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>document.hidden&&save());setInterval(save,3000);
// boutiques
const pay=n=>{if(S.money<n){say(`Il te manque ${n-S.money} $`);return false}S.money-=n;return true};
const items={ARMURERIE:()=>G.map((w,i)=>[`${i+1}. ${w.n}`,S.guns.includes(i)?'Acquis':w.p+' $',()=>{if(S.guns.includes(i))S.gun=i;else if(pay(w.p)){S.guns.push(i);S.gun=i;say(w.n+' acheté')}}]),
CONCESSION:()=>TYPES.map(([n,p,,v],t)=>[`${n} · ${v*3.6|0} km/h`,p+' $',()=>{if(S.owned.length>=6)say('Ton parking est plein');else if(pay(p)){const o={t,x:56+S.owned.length*6,z:45,h:0};S.owned.push(o);make(o);say(n+' livrée devant la concession')}}]),
GARAGE:()=>{const all=()=>{cars.filter(c=>!c.ai).forEach(tune);say('Amélioration installée')};const m=S.up.moteur;return[[`Moteur niveau ${m}/5`,m<5?300*(m+1)+' $':'Max',()=>{if(m<5&&pay(300*(m+1))){S.up.moteur++;all()}}],...[['Rouge','#b91c1c'],['Bleu nuit','#1e3a8a'],['Noir','#0b0d10'],['Or','#d4a017'],['Violet','#6d28d9']].map(([n,c])=>['Peinture '+n,'150 $',()=>{if(pay(150)){S.up.couleur=c;all()}}]),['Aileron',S.up.aileron?'Installé':'500 $',()=>{if(!S.up.aileron&&pay(500)){S.up.aileron=true;all()}}]]}};
const panel=$('shop');let here=null;
const close=()=>panel.hidden=true;
function open(){if(!here)return;document.exitPointerLock&&document.exitPointerLock();for(const k in keys)keys[k]=0;const h=document.createElement('h2');h.textContent=`${here} · ${S.money} $`;
const rows=items[here]().map(([n,p,f])=>{const b=document.createElement('button');b.textContent=`${n} — ${p}`;b.onclick=()=>{f();save();open()};return b});const x=document.createElement('button');x.textContent='Fermer';x.onclick=close;panel.replaceChildren(h,...rows,x);panel.hidden=false}
// commandes
const pick=i=>{if(S.guns.includes(i)){S.gun=i;say(G[i].n);store()}else say(G[i].n+' : à acheter à l’armurerie')};
addEventListener('keydown',e=>{const m=e.code.match(/^Digit([1-6])$/);if(m)pick(m[1]-1);if(e.code==='KeyB'&&!e.repeat)panel.hidden?open():close()});
addEventListener('mousedown',e=>{if(e.target.tagName!=='CANVAS'||!document.pointerLockElement)return;if(e.button===2)keys.aim=1});addEventListener('mouseup',e=>{if(e.button===2)keys.aim=0});addEventListener('contextmenu',e=>e.preventDefault());
$('aim').onclick=()=>{keys.aim=keys.aim?0:1;$('aim').blur()};$('buy').addEventListener('click',open);
return(aiming,driving)=>{models.forEach((m,i)=>m.visible=i===S.gun);const r=monde.rooms.find(r=>items[r.name]&&Math.abs(me.position.x-r.x)<r.w/2&&Math.abs(me.position.z-r.z)<r.d/2);here=r&&!driving?r.name:null;if(!here)close();else{$('buy').hidden=false;$('stats').textContent+=' · B : boutique'}
const scope=aiming&&S.gun===5;$('scope').hidden=!scope;me.visible=!driving&&!scope;const c=$('cross');c.hidden=driving||scope;c.style.scale=aiming?.6:1}};
