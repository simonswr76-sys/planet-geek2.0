(()=>{'use strict';
const KEY='planetGeekKindleArcadeV1';
const $=id=>document.getElementById(id);
let data={};
try{data=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){data={}}
const defaults=()=>({
 g2048:{grid:Array(16).fill(0),score:0,best:0,undo:null,over:false},
 memory:{cards:[],matched:[],open:[],moves:0,done:false},
 sudoku:{puzzle:0,values:[],selected:-1},
 color:{score:0,round:0,target:'blue'}
});
const base=defaults();
for(const k of Object.keys(base))if(!data[k])data[k]=base[k];
function save(game){try{localStorage.setItem(KEY,JSON.stringify(data));const el=$('save'+game);if(el)el.textContent='✓ Partie sauvegardée sur cet appareil.';return true}catch(e){const el=$('save'+game);if(el)el.textContent='Sauvegarde non disponible dans ce navigateur.';return false}}
function shuffled(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function addTile(g){const empty=g.grid.map((v,i)=>v===0?i:-1).filter(i=>i>=0);if(empty.length)g.grid[empty[Math.floor(Math.random()*empty.length)]]=Math.random()<.9?2:4}
function render2048(){
 const g=data.g2048,board=$('board2048');board.innerHTML='';board.style.gridTemplateColumns='repeat(4,minmax(0,1fr))';
 g.grid.forEach(v=>{const b=document.createElement('div');b.className='cell'+(v?' v'+Math.min(v,2048):'');b.textContent=v||'';b.setAttribute('aria-label',v?String(v):'Vide');board.appendChild(b)});
 $('status2048').textContent='Score : '+g.score+' · Record : '+g.best+(g.over?' · Partie terminée':'');
}
function new2048(){data.g2048={grid:Array(16).fill(0),score:0,best:data.g2048.best||0,undo:null,over:false};addTile(data.g2048);addTile(data.g2048);render2048();save('2048')}
function move2048(dir){
 const g=data.g2048;if(g.over)return;const before={grid:g.grid.slice(),score:g.score};let changed=false,earned=0,N=4;
 for(let line=0;line<N;line++){let ids=[];for(let k=0;k<N;k++){let r,c;if(dir==='up'){r=k;c=line}else if(dir==='down'){r=N-1-k;c=line}else if(dir==='left'){r=line;c=k}else{r=line;c=N-1-k}ids.push(r*N+c)}
 const vals=ids.map(i=>g.grid[i]).filter(Boolean),out=[];
 for(let i=0;i<vals.length;i++){if(vals[i]===vals[i+1]){out.push(vals[i]*2);earned+=vals[i]*2;i++}else out.push(vals[i])}
 while(out.length<N)out.push(0);ids.forEach((id,j)=>{if(g.grid[id]!==out[j])changed=true;g.grid[id]=out[j]})}
 if(!changed)return;g.undo={...before};g.score+=earned;g.best=Math.max(g.best,g.score);addTile(g);g.over=!g.grid.includes(0)&&!canMerge(g.grid);render2048();save('2048')
}
function canMerge(a){for(let r=0;r<4;r++)for(let c=0;c<4;c++){let i=r*4+c;if(c<3&&a[i]===a[i+1]||r<3&&a[i]===a[i+4])return true}return false}
document.querySelectorAll('[data-move]').forEach(b=>b.addEventListener('click',()=>move2048(b.dataset.move)));
$('new2048').onclick=()=>{if(confirm('Commencer une nouvelle partie ? Le record sera conservé.'))new2048()};
$('undo2048').onclick=()=>{const g=data.g2048;if(g.undo){g.grid=g.undo.grid;g.score=g.undo.score;g.undo=null;g.over=false;render2048();save('2048')}};
if(!data.g2048.grid||data.g2048.grid.length!==16)new2048();else render2048();

const symbols=['●','■','▲','◆','★','♥'];
function newMemory(){data.memory={cards:shuffled([...symbols,...symbols]),matched:[],open:[],moves:0,done:false};renderMemory();save('Memory')}
function renderMemory(){const m=data.memory,board=$('memoryBoard');board.innerHTML='';m.cards.forEach((sym,i)=>{const b=document.createElement('button');b.type='button';b.className='memory-card'+(m.open.includes(i)?' open':'')+(m.matched.includes(i)?' matched':'');b.textContent=m.matched.includes(i)||m.open.includes(i)?sym:'?';b.disabled=m.matched.includes(i)||m.open.length>=2&&!m.open.includes(i)||m.done;b.setAttribute('aria-label','Carte '+(i+1));b.onclick=()=>openMemory(i);board.appendChild(b)});$('statusMemory').textContent='Paires : '+m.matched.length/2+' / 6 · Coups : '+m.moves+(m.done?' · Bravo, terminé !':'')}
function openMemory(i){const m=data.memory;if(m.done||m.matched.includes(i)||m.open.includes(i)||m.open.length>=2)return;m.open.push(i);if(m.open.length===2){m.moves++;if(m.cards[m.open[0]]===m.cards[m.open[1]]){m.matched.push(...m.open);m.open=[];if(m.matched.length===12)m.done=true;renderMemory();save('Memory')}else{renderMemory();save('Memory');const first=m.open.slice();setTimeout(()=>{if(data.memory.open.join(',')===first.join(',')){data.memory.open=[];renderMemory();save('Memory')}},1200);return}}renderMemory();save('Memory')}
$('newMemory').onclick=()=>{if(confirm('Recommencer la partie mémoire ?'))newMemory()};
if(!Array.isArray(data.memory.cards)||data.memory.cards.length!==12)newMemory();else{if(Array.isArray(data.memory.open)&&data.memory.open.length===2)data.memory.open=[];renderMemory();save('Memory')}

const puzzles=[
 {p:[1,0,0,4,0,4,1,0,2,0,4,0,0,3,0,2],s:[1,2,3,4,3,4,1,2,2,1,4,3,4,3,2,1]},
 {p:[0,2,3,0,3,0,0,2,0,3,0,1,2,0,1,0],s:[1,2,3,4,3,4,1,2,4,3,2,1,2,1,4,3]},
 {p:[4,0,0,1,0,1,4,0,1,0,0,4,0,4,1,0],s:[4,3,2,1,2,1,4,3,1,2,3,4,3,4,1,2]}
];
function newSudoku(){const n=(data.sudoku.puzzle+1)%puzzles.length;data.sudoku={puzzle:n,values:puzzles[n].p.slice(),selected:-1};renderSudoku();save('Sudoku')}
function renderSudoku(){const s=data.sudoku,board=$('sudokuBoard');board.innerHTML='';board.style.gridTemplateColumns='repeat(4,minmax(0,1fr))';s.values.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.className='sudoku-cell'+(puzzles[s.puzzle].p[i]?' fixed':'')+(s.selected===i?' selected':'');b.textContent=v||'·';b.disabled=!!puzzles[s.puzzle].p[i];b.onclick=()=>{s.selected=i;renderSudoku()};board.appendChild(b)});$('statusSudoku').textContent='Grille '+(s.puzzle+1)+' / '+puzzles.length+' · Sélectionne une case vide.'}
$('numberPad').querySelectorAll('[data-num]').forEach(b=>b.onclick=()=>{const s=data.sudoku;if(s.selected<0||puzzles[s.puzzle].p[s.selected]){$('statusSudoku').textContent='Sélectionne d’abord une case vide.';return}s.values[s.selected]=Number(b.dataset.num);renderSudoku();save('Sudoku')});
$('checkSudoku').onclick=()=>{const s=data.sudoku,sol=puzzles[s.puzzle].s;if(s.values.every((v,i)=>v===sol[i]))$('statusSudoku').textContent='Bravo ! Grille réussie. Tu peux passer à une nouvelle grille.';else $('statusSudoku').textContent='Il reste des erreurs ou des cases vides. Continue !';save('Sudoku')};
$('newSudoku').onclick=()=>{if(confirm('Passer à une nouvelle grille ?'))newSudoku()};
if(!Array.isArray(data.sudoku.values)||data.sudoku.values.length!==16)data.sudoku={puzzle:0,values:puzzles[0].p.slice(),selected:-1};renderSudoku();

const colors={blue:'BLEU',green:'VERT',yellow:'JAUNE',purple:'VIOLET'};
function renderColor(){$('colorPrompt').textContent='Trouve la couleur : '+colors[data.color.target];$('statusColor').textContent='Score : '+data.color.score+' · Manche : '+(data.color.round+1)}
function nextColor(){const keys=Object.keys(colors);data.color.target=keys[Math.floor(Math.random()*keys.length)];data.color.round++;renderColor();save('Color')}
$('colorChoices').querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{if(b.dataset.color===data.color.target){data.color.score++;$('statusColor').textContent='Bonne réponse !';nextColor()}else{$('statusColor').textContent='Pas tout à fait. Réessaie !'}save('Color')});
$('resetColor').onclick=()=>{if(confirm('Remettre le score à zéro ?')){data.color={score:0,round:0,target:'blue'};renderColor();save('Color')}};
renderColor();
})();