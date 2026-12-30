const K='pg_dino_meteores_v1',S=load(K,{best:0});let run=false,p=400,o=[],t=0,score=0,next=0,aim=null,key=0;
$('go').onclick=()=>{run=true;p=400;o=[];t=score=next=0;aim=null;$('go').blur()};
const pt=e=>{const r=cv.getBoundingClientRect();aim=(e.clientX-r.left)*800/r.width};cv.onpointerdown=pt;cv.onpointermove=e=>{if(e.buttons||e.pointerType==='mouse')pt(e)};
onkeydown=e=>{if(/Arrow(Left|Right)/.test(e.code)){e.preventDefault();key=e.code==='ArrowLeft'?-1:1;aim=null}};onkeyup=()=>key=0;
loop(d=>{if(run){t+=d;const m=aim===null?key:Math.abs(aim-p)>6?Math.sign(aim-p):0;p=Math.max(30,Math.min(770,p+m*380*d));
if((next-=d)<=0){next=Math.max(.22,.7-t*.008);o.push({x:30+Math.random()*740,y:-20,egg:Math.random()<.25})}
for(const q of o){q.y+=(220+t*5)*d;if(!q.gone&&Math.abs(q.x-p)<34&&q.y>340&&q.y<400){q.gone=1;if(q.egg)score+=50;else{run=false;coins(Math.floor(score/50));S.best=Math.max(S.best,score);store(K,S)}}}
o=o.filter(q=>!q.gone&&q.y<470);if(run)score+=Math.round(d*60/6)}
box('#1e1b4b',0,0,800,450,0);box('#3f2a1d',0,398,800,52,0);
for(const q of o){if(!q.egg)box('#f9731666',q.x-7,q.y-45,14,45,7);box(q.egg?'#fef9c3':'#ea580c',q.x-16,q.y-18,32,36,16)}
dino(p,400,1.1,'#4ade80',1,run?t*16:0);x.fillStyle='#fff';x.textAlign='center';x.font='700 22px system-ui';x.fillText(`Score ${score}   Record ${S.best}`,400,30);if(!run)x.fillText('Touche Jouer',400,200)});
