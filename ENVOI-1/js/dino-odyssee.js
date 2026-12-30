const K='pg_dino_odyssee_v1',S=load(K,{best:0,unlocked:1,eggs:0,skin:0,level:1});
const B=[['Jungle','#0f4c3a','#14532d'],['Désert','#b45309','#78350f'],['Banquise','#38699c','#bae6fd'],['Volcan','#450a0a','#1c1917'],['Nuit des météores','#1e1b4b','#312e81']];
const SK=[['Vert',0,'#4ade80'],['Bleu',15,'#38bdf8'],['Violet',40,'#a78bfa'],['Or',100,'#facc15']],G=370,GOAL=600;
let run=false,msg='Choisis un niveau puis Jouer',y=G,vy,jumps,low,obs=[],eggs=[],dist,next,lv,got,shield,safe,t=0;obs=[];eggs=[];
function menu(){$('lv').replaceChildren(...Array.from({length:S.unlocked},(_,i)=>new Option(`Niveau ${i+1} · ${B[i%5][0]}`,i+1)));$('lv').value=S.level;
$('sk').replaceChildren(...SK.map(([n,c],i)=>{const o=new Option(S.eggs>=c?n:`${n} (${c} œufs)`,i);o.disabled=S.eggs<c;return o}));$('sk').value=S.skin}
function start(){lv=+$('lv').value;S.level=lv;store(K,S);y=G;vy=0;jumps=0;low=false;obs=[];eggs=[];dist=0;next=1;got=0;shield=1;safe=0;run=true;$('go').blur()}
function jump(){if(run&&jumps<2){vy=jumps?-600:-720;jumps++}}
function end(win){run=false;const m=Math.floor(dist);S.best=Math.max(S.best,m+(lv-1)*GOAL);S.eggs+=got;coins(got*2+(win?25:0));
if(win){S.unlocked=Math.max(S.unlocked,lv+1);S.level=lv+1}store(K,S);menu();msg=win?`Niveau ${lv} réussi ! +${got*2+25} pièces`:`Perdu à ${m} m. +${got*2} pièces`}
$('go').onclick=start;$('sk').onchange=()=>{S.skin=+$('sk').value;store(K,S)};$('lv').onchange=()=>{S.level=+$('lv').value;store(K,S)};
$('jump').onpointerdown=jump;cv.onpointerdown=jump;$('duck').onpointerdown=()=>low=true;['pointerup','pointercancel','pointerleave'].forEach(e=>$('duck').addEventListener(e,()=>low=false));
onkeydown=e=>{if(['Space','ArrowUp','ArrowDown'].includes(e.code)){e.preventDefault();if(e.code==='ArrowDown')low=true;else if(!e.repeat)jump()}};onkeyup=e=>{if(e.code==='ArrowDown')low=false};
menu();
loop(d=>{const l=run?lv:S.level,b=B[(l-1)%5],v=330+Math.min(l,12)*22;
if(run){t+=d;dist+=v*d/15;safe-=d;vy+=(low&&y<G?3600:1900)*d;y+=vy*d;if(y>=G){y=G;vy=0;jumps=0}
next-=d;if(next<=0){next=Math.max(.8,1.5-l*.05)+Math.random()*.6;const fly=Math.random()<.3;obs.push({x:850,y:fly?G-58:G-(30+Math.random()*25),w:fly?46:28,fly});if(Math.random()<.7)eggs.push({x:850+v*.45,y:G-30-Math.random()*130})}
const h=low?32:50;
for(const o of obs){o.x-=v*(o.fly?1.1:1)*d;const bottom=o.fly?o.y+22:G;if(safe<=0&&o.x<135&&o.x+o.w>85&&y>o.y+4&&y-h<bottom){if(shield){shield=0;safe=1.2}else{end(false);break}}}
for(const e of eggs){e.x-=v*d;if(!e.ok&&Math.abs(e.x-110)<30&&Math.abs(e.y-(y-25))<40){e.ok=1;got++}}
obs=obs.filter(o=>o.x>-60);eggs=eggs.filter(e=>!e.ok&&e.x>-20);if(run&&dist>=GOAL)end(true)}
box(b[1],0,0,800,450,0);box('#fef3c7',660,50,60,60,30);
x.fillStyle='#0004';for(let i=0;i<6;i++){const m=((i*190-(t*40)%190)+190)-190;x.beginPath();x.moveTo(m-120,G);x.lineTo(m,190+i%2*50);x.lineTo(m+120,G);x.fill()}
box(b[2],0,G,800,80,0);for(let i=0;i<12;i++)box('#fff3',(i*80-(t*v)%80),G+18+i%3*14,24,4);
for(const o of obs){if(o.fly){const f=Math.sin(t*12)*14;box('#f472b6',o.x,o.y,o.w,14,7);x.beginPath();x.moveTo(o.x+12,o.y+6);x.lineTo(o.x+30,o.y-12-f);x.lineTo(o.x+34,o.y+8);x.fill()}else{box('#166534',o.x+8,o.y,12,G-o.y);box('#166534',o.x,o.y+10,o.w,8)}}
for(const e of eggs){x.fillStyle='#fef9c3';x.beginPath();x.ellipse(e.x,e.y,9,12,0,0,7);x.fill()}
if(!run||safe<=0||Math.sin(t*30)>0)dino(110,run?y:G,1,SK[S.skin][2],1,y<G?0:t*18,low);
x.fillStyle='#fff';x.font='700 20px system-ui';x.textAlign='left';x.fillText(run?`${Math.floor(dist)} / ${GOAL} m   Œufs ${got}   ${shield?'Bouclier prêt':''}`:`Record ${S.best} m   Œufs ${S.eggs}`,18,32);
if(!run){x.textAlign='center';x.font='800 30px system-ui';x.fillText(msg,400,180)}});
