'use strict';
function pgFete(){const r=document.documentElement;if(r.classList.contains('pg-reduced-motion')||r.classList.contains('pg-eco')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
for(let i=0;i<60;i++){const c=document.createElement('i');c.style.cssText=`position:fixed;left:50%;top:40%;width:9px;height:14px;z-index:999;pointer-events:none;background:hsl(${Math.random()*360} 90% 65%)`;document.body.append(c);
c.animate([{transform:'none',opacity:1},{transform:`translate(${(Math.random()-.5)*600}px,${Math.random()*500-150}px) rotate(${Math.random()*900}deg)`,opacity:0}],{duration:900+Math.random()*700,easing:'cubic-bezier(.1,.7,.6,1)'}).onfinish=()=>c.remove()}}
