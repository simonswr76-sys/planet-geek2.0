const K='pg_casse_oeufs_v1',S=load(K,{best:0,level:1});let run=false,p=400,b,eggs,score=0,lives=3,msg='Touche Jouer';
const serve=()=>b={x:p,y:400,vx:180,vy:-(280+S.level*15)};
function build(){eggs=[];for(let r=0;r<Math.min(3+S.level,6);r++)for(let c=0;c<10;c++)eggs.push({x:76+c*72,y:70+r*38,c:`hsl(${r*55+S.level*30} 80% 65%)`});serve()}
$('go').onclick=()=>{run=true;score=0;lives=3;build();$('go').blur()};
const pt=e=>{const r=cv.getBoundingClientRect();p=Math.max(60,Math.min(740,(e.clientX-r.left)*800/r.width))};cv.onpointerdown=cv.onpointermove=pt;
onkeydown=e=>{if(/Arrow(Left|Right)/.test(e.code)){e.preventDefault();p=Math.max(60,Math.min(740,p+(e.code==='ArrowLeft'?-45:45)))}};build();
loop(d=>{if(run){b.x+=b.vx*d;b.y+=b.vy*d;if(b.x<9||b.x>791){b.vx*=-1;b.x=Math.max(9,Math.min(791,b.x))}if(b.y<9){b.vy=Math.abs(b.vy)}
if(b.vy>0&&b.y>408&&b.y<430&&Math.abs(b.x-p)<68){b.vy*=-1;b.vx=(b.x-p)*6}
const i=eggs.findIndex(q=>Math.abs(q.x-b.x)<30&&Math.abs(q.y-b.y)<22);if(i>=0){eggs.splice(i,1);b.vy*=-1;score+=10;S.best=Math.max(S.best,score);store(K,S)}
if(b.y>460){if(--lives)serve();else{run=false;msg='Partie terminée'}}
if(!eggs.length){S.level++;coins(25);store(K,S);build();run=false;msg='Niveau réussi ! Touche Jouer'}}
box('#0f172a',0,0,800,450,0);for(const q of eggs)box(q.c,q.x-24,q.y-15,48,30,15);box('#38bdf8',p-60,415,120,14,7);box('#fff',b.x-9,b.y-9,18,18,9);
x.fillStyle='#fff';x.textAlign='center';x.font='700 20px system-ui';x.fillText(`Niveau ${S.level}   Score ${score}   Record ${S.best}   Vies ${lives}`,400,30);if(!run)x.fillText(msg,400,330)});
