// Volume, jump, climb, fall damage, 3D models and the real Basantapur map
let vol=+(localStorage.getItem('vol')??.7),y=0,vy=0,real=false;
const slider=document.createElement('input');slider.type='range';slider.min=0;slider.max=1;slider.step=.05;slider.value=vol;
slider.style.cssText='position:fixed;right:8px;top:145px;width:120px';slider.setAttribute('aria-label','Volume');document.body.append(slider);
slider.oninput=()=>{vol=+slider.value;localStorage.setItem('vol',vol);if(OUT)OUT.gain.value=vol;Object.values(clips).forEach(c=>c.volume=vol)};
const speak0=window.speechSynthesis&&speechSynthesis.speak.bind(speechSynthesis);if(speak0)speechSynthesis.speak=u=>{u.volume=vol;speak0(u)};
const jb=document.createElement('button');jb.textContent='Jump';$('act').append(jb);
jb.onpointerdown=()=>{K.j=1;press('j')};jb.onpointerup=jb.onpointerleave=()=>K.j=0;

const walls=[]; // {pts,h}
const inside=(x,z,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if((b>z)!=(e>z)&&x<(d-a)*(z-b)/(e-b)+a)c=!c}return c};
const roofAt=(x,z)=>real?Math.max(0,...walls.filter(w=>inside(x,z,w.pts)).map(w=>w.h)):Math.max(0,...solid.filter(([a,b,r])=>Math.abs(x-a)<r&&Math.abs(z-b)<r).map(()=>8));
blocked=(x,z)=>Math.abs(x)>600||Math.abs(z)>600||roofAt(x,z)>y+.3;

const press2=press;press=k=>{if(k=='j'){if(!riding&&vy==0){vy=9;beep(240,.12,'sine')}return}if(k=='f'&&y>.5)return;press2(k)};
const fx1=fx;fx=(dt,f,t)=>{fx1(dt,f,t);const P=me.position;
 const wall=roofAt(P.x+Math.sin(h)*1.2,P.z+Math.cos(h)*1.2),climb=!riding&&K.j&&K.w&&wall>y+.3;
 const floor=roofAt(P.x,P.z);
 if(climb){vy=0;y+=4*dt;swing(me,0,-2.6+Math.sin(t*10)*.5)}
 else if(y>floor||vy>0){vy-=22*dt;y+=vy*dt}
 if(!climb&&y<=floor){if(vy<-13&&!god){hp-=(-vy-13)*6;shake=.6;noise(.25,400,.8);say('ऐया! That was a long fall.')}y=floor;vy=0}
 P.y=(riding?.5:0)+y;cam.position.y+=y*.15;cam.lookAt(P.x,2+y,P.z);
 if(mixer){mixer.update(dt);play(y>floor+.2?'jump':!f?'idle':K.shift?'run':'walk')}};

// Optional models: models/rider.glb and models/bike.glb
let mixer,acts={},now_;
function play(n){const a=acts[n]||acts.idle;if(!a||a===now_)return;now_&&now_.fadeOut(.2);now_=a.reset().fadeIn(.2).play()}
function model(file,holder,size,done){new T.GLTFLoader().load(file,g=>{const m=g.scene,b=new T.Box3().setFromObject(m),s=b.getSize(new T.Vector3());
 const k=size/Math.max(s.y,.01);m.scale.setScalar(k);m.position.y=-b.min.y*k;holder.children.forEach(c=>c.visible=false);holder.add(m);done&&done(g,m)},undefined,()=>{})}
model('models/rider.glb',me,2.4,(g,m)=>{mixer=new T.AnimationMixer(m);for(const n of['idle','walk','run','jump']){const c=g.animations.find(a=>a.name.toLowerCase().includes(n));if(c)acts[n]=mixer.clipAction(c)}});
model('models/bike.glb',bike,1.4);

// Real map: data/basantapur.osm (exported from openstreetmap.org)
fetch('data/basantapur.osm').then(r=>{if(!r.ok)throw 0;return r.text()}).then(build).catch(()=>say('No map file yet. Showing the practice city.'));
function build(text){
 const d=new DOMParser().parseFromString(text,'text/xml'),all=(e,s)=>[...e.getElementsByTagName(s)];
 const tags=e=>Object.fromEntries(all(e,'tag').map(t=>[t.getAttribute('k'),t.getAttribute('v')]));
 const b=d.querySelector('bounds'),la=(+b.getAttribute('minlat')+ +b.getAttribute('maxlat'))/2,lo=(+b.getAttribute('minlon')+ +b.getAttribute('maxlon'))/2;
 const nodes={},found=[],paths=[];
 const xz=n=>[(n.getAttribute('lon')-lo)*111320*Math.cos(la*Math.PI/180),-(n.getAttribute('lat')-la)*110540];
 all(d,'node').forEach(n=>{nodes[n.getAttribute('id')]=xz(n);const t=tags(n);if(t.name&&(t.historic||t.tourism||t.amenity=='place_of_worship'))found.push([t.name,...xz(n)])});
 // hide the practice city
 const keep=[me,bike,beacon,heli,...npcs.map(n=>n.g)];S.children.forEach(o=>{if(!o.isLight&&!keep.includes(o))o.visible=false});
 real=true;solid.length=lights.length=0;cars.length=0;clearCops();
 box(1300,1,1300,0x9b8f7e,0,-1.05,0);
 all(d,'way').forEach(w=>{const t=tags(w),p=all(w,'nd').map(n=>nodes[n.getAttribute('ref')]).filter(Boolean);if(p.length<2)return;
  if(t.highway){paths.push(p);for(let i=1;i<p.length;i++){const[a,c]=p[i-1],[e,f]=p[i],m=box(3.5,.06,Math.hypot(e-a,f-c)+1.5,0x6d625a,(a+e)/2,0,(c+f)/2);m.rotation.y=Math.atan2(e-a,f-c)}}
  if(t.building&&p.length>3){const temple=t.amenity=='place_of_worship'||t.building=='temple'||t.historic,H=parseFloat(t.height)||(+t['building:levels']*3)||(temple?12:9);
   const s=new T.Shape(p.map(([x,z])=>new T.Vector2(x,-z))),g=new T.ExtrudeGeometry(s,{depth:H,bevelEnabled:false});g.rotateX(-Math.PI/2);
   S.add(new T.Mesh(g,mat(temple?0x8b3a26:[0xa8553a,0xb86b45,0x96492f,0xd8c3a0][walls.length%4])));walls.push({pts:p,h:H});
   const cx=p.reduce((s,q)=>s+q[0],0)/p.length,cz=p.reduce((s,q)=>s+q[1],0)/p.length;
   if(temple){const r=Math.hypot(p[0][0]-cx,p[0][1]-cz);for(let k=0;k<2;k++){const c=new T.Mesh(new T.ConeGeometry(r*(1.25-k*.45),2.5,4),mat(0x4a2a1c));c.position.set(cx,H+1.2+k*3,cz);c.rotation.y=.785;S.add(c)}}
   if(t.name)found.push([t.name,cx,cz])}});
 if(!paths.length)return say('The map file has no streets.');
 const spots=paths.flat();places.splice(0,places.length,...(found.length?found:spots.filter((_,i)=>i%40==0).map((q,i)=>['Point '+(i+1),...q])));
 const[sx,sz]=spots.reduce((m,q)=>Math.hypot(...q)<Math.hypot(...m)?q:m);me.position.set(sx,0,sz);bike.position.set(sx,0,sz);y=vy=0;
 [[tea,0x2e7d55],[momo,0xc0392b]].forEach(([s,c],i)=>{const q=spots[(spots.length*(i+1)/3)|0];s[0]=q[0];s[1]=q[1];box(1.5,2.5,1.5,c,q[0],0,q[1])});
 const walk=o=>{o.p=paths[R()*paths.length|0];o.i=0;o.g.position.set(o.p[0][0],0,o.p[0][1])};npcs.forEach(walk);
 move=(o,dt)=>{const q=o.p[o.i],P=o.g.position,dx=q[0]-P.x,dz=q[1]-P.z,l=Math.hypot(dx,dz);if(l<.5){o.d=o.i==0?1:o.i==o.p.length-1?-1:o.d||1;o.i+=o.d;return}const v=Math.min(l,o.s*dt);P.x+=dx/l*v;P.z+=dz/l*v;o.g.rotation.y=Math.atan2(dx,dz)};
 const seen2=new Set;drawMap=()=>{const P=me.position,m=(x,z)=>[60+(x-P.x)*.6,60+(z-P.z)*.6];mc.fillStyle='#e7dcc0';mc.fillRect(0,0,120,120);mc.strokeStyle='#666';
  paths.forEach(p=>{mc.beginPath();p.forEach((q,i)=>mc[i?'lineTo':'moveTo'](...m(...q)));mc.stroke()});
  places.forEach(([n,x,z],i)=>{mc.fillStyle=seen2.has(i)?'#1a9c46':'#d6246e';mc.fillRect(...m(x,z),4,4);if(!seen2.has(i)&&dist(x,z)<12){seen2.add(i);money+=100;say(`✔ ${n} (${seen2.size}/${places.length})`)}});
  mc.fillStyle='#000';mc.fillRect(58,58,5,5);fill.style.width=Math.max(0,hp)+'%';fill.style.background=hp>50?'#2e9e4f':'#d33'};
 const c=document.createElement('div');c.textContent='Map © OpenStreetMap contributors';c.style.cssText='position:fixed;left:8px;top:90px;font-size:11px';document.body.append(c);
 say('Welcome to Basantapur')}
