const K='pg_dino_survie_v1',S=load(K,{best:0,run:null});
let R=S.run,paused=!!R,aim=null,keys={},t=0,save=0,msg=R?'Partie retrouvée : touche Reprendre':'Touche Nouvelle partie';
const rand=(a,b)=>a+Math.random()*(b-a);
function foe(){const s=R.p.s*rand(.45,1.55),side=Math.random()<.5?-1:1;return{x:side<0?-60:860,y:rand(60,440),s,vx:-side*rand(45,110),vy:rand(-25,25)}}
function keep(){S.run=R;store(K,S)}
$('go').onclick=()=>{R={p:{x:400,y:250,s:.7},f:[],score:0,dir:1,safe:2};for(let i=0;i<7;i++)R.f.push(foe());paused=false;keep();$('go').blur()};
$('pause').onclick=()=>{if(R){paused=!paused;msg='Pause';aim=null;keep()}$('pause').blur()};
const point=e=>{const r=cv.getBoundingClientRect();aim={x:(e.clientX-r.left)*800/r.width,y:(e.clientY-r.top)*450/r.height}};
cv.onpointerdown=point;cv.onpointermove=e=>{if(e.buttons||e.pointerType==='mouse')point(e)};
onkeydown=e=>{if(e.code.startsWith('Arrow')){e.preventDefault();keys[e.code]=1;aim=null}};onkeyup=e=>delete keys[e.code];
addEventListener('pagehide',()=>R&&keep());
loop(d=>{
if(R&&!paused){t+=d;R.safe-=d;const p=R.p;let dx=(keys.ArrowRight||0)-(keys.ArrowLeft||0),dy=(keys.ArrowDown||0)-(keys.ArrowUp||0);
if(aim){dx=aim.x-p.x;dy=aim.y-p.y}const n=Math.hypot(dx,dy);if(n>(aim?8:0)){p.x+=dx/n*220*d;p.y+=dy/n*220*d;if(Math.abs(dx)>4)R.dir=Math.sign(dx)}
p.x=Math.max(25,Math.min(775,p.x));p.y=Math.max(50,Math.min(445,p.y));
for(let i=0;i<R.f.length;i++){const f=R.f[i];f.x+=f.vx*d;f.y+=f.vy*d;
if(f.x<-80||f.x>880||f.y<30||f.y>470){R.f[i]=foe();continue}
if(Math.hypot(f.x-p.x,f.y-p.y)<22*(f.s+p.s)){if(f.s<p.s){R.score+=Math.round(f.s*10);p.s=Math.min(2.6,p.s+.045);coins(1);R.f[i]=foe()}else if(R.safe<=0){msg=`Dévoré ! Score ${R.score}`;S.best=Math.max(S.best,R.score);R=null;keep();return}}}
if(R){S.best=Math.max(S.best,R.score);if((save+=d)>2){save=0;keep()}}}
box('#14532d',0,0,800,450,0);for(let i=0;i<40;i++)box(i%2?'#166534':'#1a6b3a',(i*137)%800,(i*89)%450,30,14,7);
box('#0ea5e955',520,290,180,90,45);
if(R){for(const f of R.f)dino(f.x,f.y+18*f.s,f.s,f.s<R.p.s?'#86efac':'#f87171',Math.sign(f.vx),t*9);
if(R.safe<=0||Math.sin(t*25)>0)dino(R.p.x,R.p.y+18*R.p.s,R.p.s,'#38bdf8',R.dir,t*12)}
x.fillStyle='#fff';x.font='700 20px system-ui';x.textAlign='left';
const age=R?(R.p.s<1?'Bébé':R.p.s<1.5?'Jeune':R.p.s<2.1?'Adulte':'Roi des dinos'):'';x.fillText(`Score ${R?R.score:0}   Record ${S.best}   ${age}`,18,30);
if(!R||paused){x.textAlign='center';x.font='800 28px system-ui';x.fillText(msg,400,200)}});
