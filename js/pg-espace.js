(()=>{'use strict';
const $=id=>document.getElementById(id),games=window.PG_GAMES;
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const mine=k=>/^(pg|planetGeek|neondino)/i.test(k);
function card(g,info){const a=document.createElement('article');a.className='game-card';const h=document.createElement('h3');h.textContent=g.name;const p=document.createElement('p');p.textContent=info||g.cat;const l=document.createElement('a');l.href=g.h;l.textContent='Jouer';a.append(h,p,l);return a}
const fill=(id,list,empty)=>$(id).replaceChildren(...(list.length?list:[Object.assign(document.createElement('p'),{textContent:empty})]));
const fav=read('pgFavoritesV2',[]);
fill('fav',games.filter(g=>fav.includes(g.name)).map(g=>card(g)),'Aucun favori : touche l’étoile d’un jeu dans « Tous les jeux ».');
const hist=read('pgNovaV1',{}).games||{};
fill('rec',games.filter(g=>hist[g.h]).sort((a,b)=>hist[b.h].last-hist[a.h].last).map(g=>card(g,`${hist[g.h].n} partie(s)`+(hist[g.h].t?`, ${Math.round(hist[g.h].t/60)} min`:''))),'Lance un jeu : il apparaîtra ici.');
[...new Set(games.map(g=>g.cat))].sort().forEach(c=>$('c').add(new Option(c,c)));
const search=()=>{const q=$('q').value.trim().toLowerCase(),c=$('c').value;$('results').replaceChildren(...(q||c?games.filter(g=>g.name.toLowerCase().includes(q)&&(!c||g.cat===c)).map(g=>card(g)):[]))};
$('q').oninput=$('c').onchange=search;
const prefs=read('pgDisplayPrefsV1',{});
['motion','eco'].forEach(n=>{$(n).checked=!!prefs[n];$(n).onchange=()=>{prefs[n]=$(n).checked;localStorage.setItem('pgDisplayPrefsV1',JSON.stringify(prefs));document.documentElement.classList.toggle(n==='eco'?'pg-eco':'pg-reduced-motion',prefs[n])}});
const collect=()=>({format:'planet-geek-backup',version:1,createdAt:new Date().toISOString(),origin:location.origin,items:Object.fromEntries(Object.keys(localStorage).filter(mine).map(k=>[k,localStorage.getItem(k)]))});
function download(name){const u=URL.createObjectURL(new Blob([JSON.stringify(collect(),null,2)],{type:'application/json'})),a=Object.assign(document.createElement('a'),{href:u,download:name+'-'+Date.now()+'.json'});a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
const last=()=>{const d=localStorage.getItem('pgLastExportV1');$('msg').textContent=d?'Dernier export : '+new Date(d).toLocaleString('fr-FR'):'Aucun export pour le moment.'};last();
$('exp').onclick=()=>{download('planet-geek-sauvegarde');localStorage.setItem('pgLastExportV1',new Date().toISOString());last()};
$('imp').onchange=async()=>{const f=$('imp').files[0];if(!f)return;const before={};try{
const d=JSON.parse(await f.text()),items=Object.entries(d.items||{}).filter(([k,v])=>mine(k)&&typeof v==='string');
if(d.format!=='planet-geek-backup'||!items.length)throw 0;
if(!confirm(`Importer ${items.length} données ? Celles qui portent le même nom seront remplacées. Une copie de sécurité sera d’abord téléchargée.`))return;
download('planet-geek-avant-import');
try{for(const[k,v]of items){before[k]=localStorage.getItem(k);localStorage.setItem(k,v)}}catch(e){for(const k in before)before[k]===null?localStorage.removeItem(k):localStorage.setItem(k,before[k]);throw e}
location.reload()}catch{$('msg').textContent='Import impossible : fichier invalide ou stockage plein. Rien n’a été modifié.'}finally{$('imp').value=''}};
})();
