(()=>{const base=window.soleilStyle;window.soleilStyle=a=>{const next=base(a),{T,sc,cam,ren,mat,cars,builds}=a;
const btn=document.getElementById('meteo');let rain=localStorage.getItem('pgSoleilMeteoV1')==='pluie';
// mer avec vagues animées
const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),img=g.createImageData(128,128);
for(let y=0;y<128;y++)for(let x=0;x<128;x++){const i=(y*128+x)*4,k=6.283/128;img.data[i]=128+50*Math.cos(x*k*3+y*k);img.data[i+1]=128+50*Math.cos(y*k*4-x*k*2);img.data[i+2]=230;img.data[i+3]=255}
g.putImageData(img,0,0);const waves=new T.CanvasTexture(c);waves.wrapS=waves.wrapT=T.RepeatWrapping;waves.repeat.set(160,160);const sea=mat('#1c6f8c',.15,.4);sea.normalMap=waves;sea.needsUpdate=true;
// vitrines et auvents au pied des immeubles
const M=new T.Object3D(),many=(geo,m,list)=>{const o=new T.InstancedMesh(geo,m,list.length);list.forEach((p,i)=>{M.position.set(...p);M.updateMatrix();o.setMatrixAt(i,M.matrix)});o.frustumCulled=false;sc.add(o)};
const shops=[[],[],[]],glass=[],frames=[];builds.filter(b=>b[3]).forEach((b,i)=>{const h=b[2]-1,z=b[1]+h;for(const s of[-1,1]){const x=b[0]+s*h*.58;frames.push([x,1.95,z+.06]);glass.push([x,1.95,z+.12]);shops[i%3].push([x,3.55,z+.55])}});
many(new T.BoxGeometry(3.5,2.9,.1),mat('#20262e',.5,.5),frames);many(new T.BoxGeometry(3.1,2.5,.06),mat('#7fc4e8',.05,.9),glass);['#c2410c','#15803d','#1d4ed8'].forEach((col,i)=>many(new T.BoxGeometry(3.7,.22,1.2),mat(col),shops[i]));
// halos des phares, la nuit ou sous la pluie
const hc=document.createElement('canvas');hc.width=hc.height=64;const x=hc.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.25,'#fff3b0aa');r.addColorStop(1,'#fff0');x.fillStyle=r;x.fillRect(0,0,64,64);
const glow=new T.SpriteMaterial({map:new T.CanvasTexture(hc),blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:0});
for(const car of cars)for(const u of[-.7,.7]){const s=new T.Sprite(glow);s.scale.setScalar(2);s.position.set(u,.85,2.55);car.add(s)}
// pluie
const N=1400,pos=new Float32Array(N*6),geo=new T.BufferGeometry(),drops=Array.from({length:N},()=>[Math.random()*60-30,Math.random()*30,Math.random()*60-30]);geo.setAttribute('position',new T.BufferAttribute(pos,3));
const lines=new T.LineSegments(geo,new T.LineBasicMaterial({color:0xbcd8ff,transparent:true,opacity:.45}));lines.frustumCulled=false;sc.add(lines);
const road=sc.children.find(o=>o.geometry&&o.geometry.parameters&&o.geometry.parameters.width===580),hemi=sc.children.find(o=>o.isHemisphereLight),dry=[sc.fog.near,sc.fog.far];
function apply(){lines.visible=rain;btn.textContent='Météo : '+(rain?'pluie':'soleil');if(road){road.material.roughness=rain?.18:.9;road.material.metalness=rain?.35:0}ren.toneMappingExposure=rain?.72:1.1;ren.domElement.style.filter=rain?'saturate(.75)':'saturate(1.15) contrast(1.04)';sc.fog.near=rain?30:dry[0];sc.fog.far=rain?420:dry[1]}
btn.onclick=()=>{rain=!rain;localStorage.setItem('pgSoleilMeteoV1',rain?'pluie':'soleil');apply();btn.blur()};apply();
return(d,aim)=>{next(d,aim);waves.offset.x=(waves.offset.x+d*.25)%1;waves.offset.y=(waves.offset.y+d*.12)%1;glow.opacity=rain?.8:Math.max(0,Math.min(1,(.65-hemi.intensity)*3));
if(!rain||cam.position.z<-1500){lines.visible=false;return}lines.visible=true;const p=cam.position;
drops.forEach((q,i)=>{q[1]-=28*d;if(q[1]<0)q[1]+=30;const X=p.x+q[0],Y=q[1],Z=p.z+q[2];pos.set([X,Y,Z,X+.08,Y+.8,Z],i*6)});geo.attributes.position.needsUpdate=true}}})();
