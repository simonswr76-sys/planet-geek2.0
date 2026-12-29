(()=>{'use strict';
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const KEY='pgNovaV1',root=document.documentElement,page=location.pathname.split('/').pop()||'index.html';
const state=()=>{const s=read(KEY,{});s.games=s.games||{};return s};
const prefs=read('pgDisplayPrefsV1',{});
root.classList.toggle('pg-reduced-motion',!!prefs.motion);root.classList.toggle('pg-eco',!!prefs.eco);
const HUB='index jeux profil boutique casier stats progression pass evenements arene amis univers-pg centre-pg espace'.split(' ').map(n=>n+'.html');
const el=(t,p={})=>Object.assign(document.createElement(t),p);
if(HUB.includes(page)){
 root.classList.add('pg-nova');
 const nav=el('nav',{className:'pg-nav'});nav.setAttribute('aria-label','Sections Planet Geek');
 [['index.html','Accueil'],['jeux.html','Tous les jeux'],['espace.html#favoris','Favoris'],['espace.html#recents','Récents'],['profil.html','Profil'],['progression.html','Progression'],['boutique.html','Boutique'],['casier.html','Casier'],['pass.html','Pass'],['evenements.html','Événements'],['arene.html','Arène'],['stats.html','Stats'],['univers-pg.html','Univers'],['index.html#daily-missions','Missions'],['bibliotheque.html','Bibliothèque'],['espace.html#reglages','Paramètres']].forEach(([h,t])=>{const a=el('a',{href:h,textContent:t});if(h===page)a.setAttribute('aria-current','page');nav.append(a)});
 const top=document.querySelector('header.topbar');top?top.append(nav):document.body.prepend(nav);
 const xp=Number(read('planetGeekProgressV1',{}).xp)||0,level=Math.min(100,Math.floor(Math.sqrt(xp/100))+1),s=state();
 if(s.level&&level>s.level){const p=el('div',{className:'pg-pop',textContent:'Niveau '+level+' atteint !'});p.setAttribute('role','status');document.body.append(p);setTimeout(()=>p.remove(),2800)}
 s.level=level;write(KEY,s);
 document.addEventListener('click',e=>{const id=e.target.closest?.('[data-game]')?.dataset.game,h='jeux.html#jouer='+id;if(!id||!(window.PG_GAMES||[]).some(g=>g.h===h))return;const c=state(),x=c.games[h]||{n:0,t:0};x.n++;x.last=Date.now();c.games[h]=x;write(KEY,c)},true);
 const want=location.hash.match(/^#jouer=([\w-]+)$/);if(want)addEventListener('load',()=>document.querySelector('[data-game="'+want[1]+'"]')?.click());
}else if((window.PG_GAMES||[]).some(g=>g.h===page)){
 const s=state(),g=s.games[page]||{n:0,t:0};g.n++;g.last=Date.now();s.games[page]=g;write(KEY,s);
 let from=document.hidden?0:Date.now();
 const flush=()=>{if(!from)return;const c=state(),x=c.games[page]||g;x.t+=Math.round((Date.now()-from)/1000);c.games[page]=x;write(KEY,c);from=0};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();else from=Date.now()});
 addEventListener('pagehide',flush);
 if(root.requestFullscreen){document.head.append(el('style',{textContent:'.pg-fs{position:fixed;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:40;border:1px solid #38bdf8;border-radius:10px;background:#0b1030cc;color:#fff;padding:8px 11px}'}));const b=el('button',{className:'pg-fs',textContent:'⛶',title:'Plein écran'});b.setAttribute('aria-label','Plein écran');b.onclick=()=>{b.blur();document.fullscreenElement?document.exitFullscreen():root.requestFullscreen().catch(()=>{})};document.body.append(b)}
}
})();
