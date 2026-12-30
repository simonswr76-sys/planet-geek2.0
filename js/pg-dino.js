'use strict';
const cv=document.querySelector('canvas'),x=cv.getContext('2d'),$=i=>document.getElementById(i);
const load=(k,d)=>{try{return {...d,...JSON.parse(localStorage.getItem(k))}}catch{return d}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const coins=n=>{try{localStorage.setItem('planetGeekCoinsV1',String((Number(localStorage.getItem('planetGeekCoinsV1'))||0)+n))}catch{}};
const box=(c,a,b,w,h,r=4)=>{x.fillStyle=c;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
function dino(px,py,s,c,dir=1,step=0,low=false){x.save();x.translate(px,py);x.scale(dir*s,s*(low?.65:1));
x.fillStyle=c;x.beginPath();x.moveTo(-34,-14);x.lineTo(-10,-30);x.lineTo(-8,-12);x.fill();
box(c,-16,-34,30,24,10);box(c,4,-52,26,22,8);box(c,6,-36,10,10);
const l=Math.sin(step)*4;box(c,-11,-14,8,14+l);box(c,4,-14,8,14-l);box(c,12,-24,10,4);
box('#fff',17,-48,7,7);box('#111',20,-46,3,3);box('#111',20,-35,10,2);
x.fillStyle='#fde047';for(let i=0;i<3;i++){x.beginPath();x.moveTo(-14+i*8,-33);x.lineTo(-10+i*8,-41);x.lineTo(-6+i*8,-33);x.fill()}x.restore()}
function loop(f){let t=performance.now();requestAnimationFrame(function r(n){const d=Math.min((n-t)/1000,.033);t=n;if(!document.hidden)f(d);requestAnimationFrame(r)})}
