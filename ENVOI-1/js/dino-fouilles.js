const K='pg_dino_fouilles_v1',S=load(K,{wins:0,run:null}),W=12,H=7,N=W*H;let R=S.run,flag=false;
const near=i=>[-1,0,1].flatMap(a=>[-1,0,1].map(b=>[i%W+a,(i/W|0)+b])).filter(([a,b])=>a>=0&&a<W&&b>=0&&b<H).map(([a,b])=>b*W+a);
function fresh(){R={mine:null,open:[],flag:[],end:''};S.run=R;store(K,S)}
function dig(i){if(R.open.includes(i)||R.flag.includes(i))return;
if(!R.mine){R.mine=[];const safe=near(i);while(R.mine.length<13){const m=Math.random()*N|0;if(!safe.includes(m)&&!R.mine.includes(m))R.mine.push(m)}}
R.open.push(i);if(R.mine.includes(i)){R.end='Aïe, de la lave !';return}if(!near(i).some(j=>R.mine.includes(j)))near(i).forEach(dig)}
cv.onpointerdown=e=>{const r=cv.getBoundingClientRect(),a=Math.floor(((e.clientX-r.left)*800/r.width-40)/60),b=Math.floor(((e.clientY-r.top)*450/r.height-25)/60);if(a<0||a>=W||b<0||b>=H||R.end)return;const i=b*W+a;
if(flag){if(!R.open.includes(i))R.flag=R.flag.includes(i)?R.flag.filter(j=>j!==i):[...R.flag,i]}else dig(i);
if(!R.end&&R.open.length===N-13){R.end='Fossile trouvé ! +30 pièces';S.wins++;coins(30)}store(K,S)};
$('go').onclick=fresh;$('flag').onclick=()=>{flag=!flag;$('flag').textContent='Drapeau : '+(flag?'oui':'non')};if(!R)fresh();
loop(()=>{box('#1c1917',0,0,800,450,0);x.textAlign='center';x.font='700 26px system-ui';
for(let i=0;i<N;i++){const a=40+i%W*60,b=25+(i/W|0)*60,o=R.open.includes(i),m=o&&R.mine.includes(i);box(m?'#dc2626':o?'#e7d3a8':'#92400e',a+2,b+2,56,56,8);
const n=o&&!m&&R.mine?near(i).filter(j=>R.mine.includes(j)).length:0;x.fillStyle=o?'#1e3a8a':'#fff';const c=m?'🌋':R.flag.includes(i)?'🚩':n||'';x.fillText(c,a+30,b+40)}
x.fillStyle='#fff';x.font='700 16px system-ui';x.fillText(`Fouilles réussies : ${S.wins}`,400,18);if(R.end){box('#000c',150,190,500,70,14);x.fillStyle='#fff';x.font='800 28px system-ui';x.fillText(R.end,400,235)}});
