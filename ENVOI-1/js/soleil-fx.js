window.soleilFx=({T,sc,mat,box,F,cam})=>{
let gore=localStorage.getItem('pgSoleilSangV1')!=='non';
const btn=document.getElementById('gore'),label=()=>btn.textContent='Sang : '+(gore?'oui':'non');label();btn.onclick=()=>{gore=!gore;localStorage.setItem('pgSoleilSangV1',gore?'oui':'non');label();btn.blur()};
const srgb=c=>{const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t},canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const skyMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new T.Color()},low:{value:new T.Color()}},vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top,low;varying float h;void main(){gl_FragColor=vec4(mix(low,top,pow(max(h,0.),.6)),1.);}'});
const dome=new T.Mesh(new T.SphereGeometry(300,24,16),skyMat);dome.renderOrder=-1;sc.add(dome);
const puff=srgb(canvas(128,64,g=>{for(let i=0;i<14;i++){const x=25+Math.random()*78,y=25+Math.random()*16,r=g.createRadialGradient(x,y,0,x,y,22);r.addColorStop(0,'#fff9');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,128,64)}}));
const clouds=Array.from({length:16},()=>{const s=new T.Sprite(new T.SpriteMaterial({map:puff,fog:false,depthWrite:false}));s.scale.set(110,45,1);s.position.set(Math.random()*800-400,110+Math.random()*60,Math.random()*800-400);sc.add(s);return s});
const lit=srgb(canvas(256,256,g=>{g.fillStyle='#000';g.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=0;x<6;x++)if(Math.random()<.45){g.fillStyle='#ffd58a';g.fillRect(8+x*42,6+y*32,28,22)}}));
F.forEach(m=>{m.emissiveMap=lit;m.emissive.set(0xffffff);m.emissiveIntensity=0;m.needsUpdate=true});
const grain=srgb(canvas(256,256,g=>{g.fillStyle='#505256';g.fillRect(0,0,256,256);for(let i=0;i<9000;i++){const v=72+Math.random()*16|0;g.fillStyle=`rgb(${v},${v+2},${v+5})`;g.fillRect(Math.random()*256,Math.random()*256,2,2)}}));grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(64,64);grain.anisotropy=8;
const road=new T.Mesh(new T.PlaneGeometry(580,580),new T.MeshStandardMaterial({map:grain,roughness:.9}));road.rotation.x=-Math.PI/2;road.position.y=.018;road.material.polygonOffset=true;road.material.polygonOffsetFactor=-2;road.receiveShadow=true;sc.add(road);
const foam=[0,1,2].map(i=>box(600,.06,1.2,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}),0,-.3,412+i*7));
const ball=new T.SphereGeometry(.11,6,5),drop=new T.MeshStandardMaterial({color:0x8a0b0b,roughness:.3}),disc=new T.CircleGeometry(1,18),flashM=new T.MeshBasicMaterial({color:0xffd34d});
const stainMap=srgb(canvas(128,128,g=>{g.fillStyle='#7a0606';const dot=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()};dot(64,64,30);for(let i=0;i<55;i++){const a=Math.random()*6.3,d=18+Math.random()*40;dot(64+Math.cos(a)*d,64+Math.sin(a)*d,2+Math.random()*(60-d)/4)}}));
const stain=new T.MeshStandardMaterial({map:stainMap,transparent:true,roughness:.45,envMapIntensity:.15,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}),plane=new T.PlaneGeometry(2,2);
const mist=new T.SpriteMaterial({map:stainMap,transparent:true,opacity:.8,depthWrite:false});
const stains=[],floorY=p=>Math.abs(p.x)<288&&Math.abs(p.z)<288&&[p.x,p.z].every(v=>Math.abs((v%48+48)%48-24)<18)?.33:.04;function pool(p,size,life){const m=add(new T.Mesh(plane,stain),p.clone().setY(floorY(p)+Math.random()*.015),life);m.rotation.set(-Math.PI/2,0,Math.random()*6.3);m.scale.setScalar(.15);m.grow=size;stains.push(m);if(stains.length>170)stains.shift().life=0}
const parts=[];function add(mesh,pos,life,v){mesh.position.copy(pos);Object.assign(mesh,{life,v});sc.add(mesh);parts.push(mesh);return mesh}
const veil=document.getElementById('veil');let shake=0,hurt=0;
const blot=stainMap.image.toDataURL();
return{stain,
hit(p,dead){const at=p.clone().setY(1.6),n=dead?110:35;
for(let i=0;i<n&&parts.length<700;i++){const m=add(new T.Mesh(ball,gore?drop:flashM),at,.9+Math.random()*.5,new T.Vector3((Math.random()-.5)*11,Math.random()*8-1,(Math.random()-.5)*11));m.scale.setScalar(.4+Math.random()*1.3);m.stain=gore&&i%3===0}
if(!gore)return;
for(let i=0;i<(dead?6:3);i++){const s=add(new T.Sprite(mist.clone()),at.clone().add(new T.Vector3(Math.random()-.5,Math.random()-.3,Math.random()-.5)),.4);s.scale.setScalar(.6);s.fog=1}
if(dead){pool(p,2.6+Math.random(),150);for(let i=0;i<9;i++)pool(p.clone().add(new T.Vector3((Math.random()-.5)*6,0,(Math.random()-.5)*6)),.4+Math.random()*.7,120)}},
flash(p,yaw){add(new T.Mesh(ball,flashM),p.clone().add(new T.Vector3(Math.sin(yaw)*.9,1.4,Math.cos(yaw)*.9)),.05).scale.setScalar(2.5);shake=.12},
hurt(){hurt=.5;shake=.25;if(!gore)return;for(let i=0;i<4;i++){const c=document.createElement('img');c.src=blot;const w=60+Math.random()*180;c.style.cssText=`position:fixed;pointer-events:none;width:${w}px;left:${Math.random()<.5?Math.random()*22:68+Math.random()*22}%;top:${Math.random()*70}%;rotate:${Math.random()*360}deg;z-index:3`;document.body.append(c);c.animate([{opacity:.85},{opacity:0}],{duration:1400,easing:'ease-in'}).onfinish=()=>c.remove()}},
tick(d,now,day,sky){dome.position.copy(cam.position);skyMat.uniforms.low.value.copy(sky);skyMat.uniforms.top.value.setHex(0x050a1f).lerp(new T.Color(0x2f74c9),day);
for(const c of clouds){c.position.x+=d*3;if(c.position.x>420)c.position.x=-420;c.material.opacity=.15+day*.75}
F.forEach(m=>m.emissiveIntensity=Math.max(0,.6-day));foam.forEach((f,i)=>{f.position.z=412+i*7+Math.sin(now/700+i*2)*2});
for(let i=parts.length;i--;){const m=parts[i];if(m.v){m.v.y-=14*d;m.position.addScaledVector(m.v,d);if(m.position.y<floorY(m.position)){if(m.stain){pool(m.position,.15+Math.random()*.35,90);m.life=0}m.position.y=floorY(m.position)}}if(m.grow)m.scale.setScalar(Math.min(m.grow,m.scale.x+d*(m.grow>1?.9:3)));if(m.fog){m.scale.addScalar(d*7);m.material.opacity=Math.max(0,m.life*2)}if((m.life-=d)<=0){sc.remove(m);parts.splice(i,1)}}
if(shake>0){shake-=d;cam.position.x+=(Math.random()-.5)*shake;cam.position.y+=(Math.random()-.5)*shake}hurt=Math.max(0,hurt-d);veil.style.opacity=hurt*1.6}}};
