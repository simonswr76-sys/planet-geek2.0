const K='pg_parc_dinos_v1',S=load(K,{dinos:[],egg:null,last:Date.now(),free:true});
const R=[['Commun','#4ade80',1,.65],['Rare','#38bdf8',3,.25],['Épique','#c084fc',8,.08],['Légendaire','#facc15',25,.02]];
const rate=()=>S.dinos.reduce((a,d)=>a+R[d][2],0),price=()=>S.free?0:30+S.dinos.length*15,money=()=>Number(localStorage.getItem('planetGeekCoinsV1'))||0;
const pending=()=>Math.floor(Math.max(0,Math.min(Date.now()-S.last,288e5))/6e4*rate());
const walk=[];let t=0,wob=0,note='';
function ui(){$('go').textContent=S.egg!==null?`Taper l’œuf (${S.egg}/5)`:price()?`Acheter un œuf : ${price()} pièces`:'Ton premier œuf, offert';$('take').textContent=`Récolter ${pending()} pièces`;$('info').textContent=`${money()} pièces · ${S.dinos.length} dinos · ${rate()} pièces par minute ${note}`;store(K,S)}
function collect(){const n=pending();if(n){coins(n);S.last=Date.now()}}
$('take').onclick=()=>{if(pending()){collect();pgFete()}ui()};
$('go').onclick=()=>{note='';if(S.egg===null){if(money()<price()){note='· Pas assez de pièces : joue à d’autres jeux !'}else{if(price())coins(-price());S.free=false;S.egg=0}}
else{wob=1;if(++S.egg>=5){let r=Math.random(),i=0;while(i<3&&r>R[i][3])r-=R[i++][3];collect();if(!S.dinos.length)S.last=Date.now();S.dinos.push(i);S.egg=null;note=`· Un dino ${R[i][0].toLowerCase()} est né !`;pgFete()}}ui()};
ui();setInterval(ui,5000);
loop(d=>{t+=d;wob=Math.max(0,wob-d*2);box('#0c4a6e',0,0,800,450,0);box('#fef08a',690,30,60,60,30);box('#166534',0,150,800,300,0);box('#0ea5e9',560,350,200,70,35);
for(let i=0;i<9;i++){box('#78350f',30+i*95,120,10,40);box('#15803d',10+i*95,80+i%3*10,50,55,25)}
S.dinos.slice(-24).forEach((k,i)=>{const w=walk[i]||(walk[i]={x:60+Math.random()*680,y:210+i%5*52,v:(Math.random()<.5?-1:1)*(20+Math.random()*30)});w.x+=w.v*d;if(w.x<40||w.x>760){w.v*=-1;w.x=Math.max(40,Math.min(760,w.x))}dino(w.x,w.y,.75+k*.15,R[k][1],Math.sign(w.v),t*8+i)});
if(S.egg!==null){x.save();x.translate(400,270);x.rotate(Math.sin(t*40)*wob*.25);x.fillStyle='#fef9c3';x.beginPath();x.ellipse(0,0,55,72,0,0,7);x.fill();x.strokeStyle='#78350f';x.lineWidth=3;for(let i=0;i<S.egg;i++){x.beginPath();x.moveTo(-40+i*18,-20);x.lineTo(-30+i*18,0);x.lineTo(-38+i*18,18);x.stroke()}x.restore()}});
