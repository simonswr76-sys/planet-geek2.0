const K='pg_puissance_dino_v1',S=load(K,{wins:0,g:null});let g,end='',wait=false;
const fresh=()=>{g=Array(42).fill(0);end='';S.g=g;store(K,S)};
const free=c=>{for(let r=5;r>=0;r--)if(!g[r*7+c])return r*7+c;return -1};
const won=v=>g.some((_,i)=>[[1,0],[0,1],[1,1],[-1,1]].some(([a,b])=>[0,1,2,3].every(k=>{const c=i%7+a*k,r=(i/7|0)+b*k;return c>=0&&c<7&&r<6&&g[r*7+c]===v})));
function put(c,v){const i=free(c);if(i<0)return false;g[i]=v;if(won(v)){end=v===1?'Gagné ! +20 pièces':'L’ordinateur gagne';if(v===1){S.wins++;coins(20)}}else if(g.every(Boolean))end='Égalité';store(K,S);return true}
function bot(){const ok=[3,2,4,1,5,0,6].filter(c=>free(c)>=0),finds=v=>ok.find(c=>{const i=free(c);g[i]=v;const w=won(v);g[i]=0;return w});put(finds(2)??finds(1)??ok[Math.random()*Math.min(3,ok.length)|0],2);wait=false}
cv.onpointerdown=e=>{const r=cv.getBoundingClientRect(),c=Math.floor(((e.clientX-r.left)*800/r.width-155)/70);if(end||wait||c<0||c>6||!put(c,1))return;if(!end){wait=true;setTimeout(()=>{if(wait)bot()},350)}};
$('go').onclick=()=>{wait=false;fresh()};g=S.g;if(!g)fresh();else{if(won(1))end='Gagné !';else if(won(2))end='L’ordinateur gagne';else if(g.filter(v=>v===1).length>g.filter(v=>v===2).length){wait=true;setTimeout(bot,350)}}
loop(()=>{box('#0f172a',0,0,800,450,0);box('#1d4ed8',145,15,510,420,18);for(let i=0;i<42;i++)box(['#0f172a','#f43f5e','#facc15'][g[i]],160+i%7*70,25+(i/7|0)*68,60,60,30);
x.fillStyle='#fff';x.textAlign='center';x.font='700 18px system-ui';x.fillText('Victoires',70,50);x.fillText(S.wins,70,76);if(end){box('#000d',160,190,480,70,14);x.fillStyle='#fff';x.font='800 28px system-ui';x.fillText(end,400,235)}});
