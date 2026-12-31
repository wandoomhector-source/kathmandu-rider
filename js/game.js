let OUT;
const R=Math.random,T=THREE,$=i=>document.getElementById(i);
const S=new T.Scene();S.background=new T.Color(0x9fcbe8);S.fog=new T.Fog(0x9fcbe8,90,330);
const cam=new T.PerspectiveCamera(65,1,.5,900),ren=new T.WebGLRenderer({antialias:true});
ren.setPixelRatio(Math.min(devicePixelRatio,1.5));document.body.prepend(ren.domElement);
function size(){ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}onresize=size;size();
S.add(new T.HemisphereLight(0xffffff,0x776655,.95));const sun=new T.DirectionalLight(0xfff0d0,.5);sun.position.set(1,2,1);S.add(sun);
const M={},mat=c=>M[c]||(M[c]=new T.MeshLambertMaterial({color:c})),cube=new T.BoxGeometry(1,1,1);
function box(w,h,d,c,x=0,y=0,z=0,p=S){const m=new T.Mesh(cube,mat(c));m.scale.set(w,h,d);m.position.set(x,y+h/2,z);p.add(m);return m}
box(640,1,640,0x8a9a62,0,-1.1,0);
// Approximate central layout, not survey data: [x1,z1,x2,z2]
const roads=[[-260,0,260,0],[-260,-130,260,-130],[-260,120,260,120],[0,-260,0,260],[-90,-200,-90,200],[90,-200,90,200],[-180,-130,-180,120],[180,-130,180,120],[-90,-65,90,-65],[-90,60,90,60]];
roads.forEach(([a,b,c,d])=>{box(Math.abs(c-a)||10,.05,Math.abs(d-b)||10,0x55504c,(a+c)/2,0,(b+d)/2)});
const places=[["ठमेल Thamel",-45,-100],["असन Asan",22,-22],["दरबार स्क्वायर Durbar Square",-45,30],["धरहरा Dharahara",25,90],["रत्नपार्क Ratna Park",115,-25],["नारायणहिटी Narayanhiti",45,-160],["स्वयम्भू Swayambhu",-225,-35],["बौद्ध Boudha",225,-165],["बसन्तपुर Basantpur",-68,36],["पशुपतिनाथ Pashupatinath",150,-50],["पाटन Patan",45,185]];
const tea=[18,14],momo=[-18,-18],solid=[];
const near=(x,z,r)=>places.some(p=>Math.hypot(x-p[1],z-p[2])<r)||Math.hypot(x-tea[0],z-tea[1])<9||Math.hypot(x-momo[0],z-momo[1])<9;
for(let x=-250;x<=250;x+=17)for(let z=-250;z<=250;z+=17){
 if(near(x,z,19)||roads.some(([a,b,c,d])=>x>a-12&&x<c+12&&z>b-12&&z<d+12)||(Math.hypot(x,z)>170&&R()<.6))continue;
 const h=6+R()*12,w=10+R()*3;box(w,h,w,[0xb5563a,0xd9a066,0xe8dcc0,0x9c4a34,0x6f9ea8,0xc97b84][R()*6|0],x,0,z);box(w+1,.7,w+1,0x6b2f22,x,h,z);
 box(w+.2,1,w+.2,0x2f3b45,x,h*.55,z);solid.push([x,z,w/2+.6])}
places.forEach(([n,x,z],i)=>{
 if(i==3){box(5,28,5,0xf4efe2,x,0,z);box(7,1,7,0xa8432a,x,18,z);box(1,6,1,0xf2a51a,x,28,z);solid.push([x,z,3.5])}
 else if(i==6||i==7){box(16,4,16,0xf4efe2,x,0,z);box(10,4,10,0xf4efe2,x,4,z);box(5,4,5,0xf2a51a,x,8,z);box(2,5,2,0xf2a51a,x,12,z);solid.push([x,z,8.5])}
 else{for(let k=0;k<3;k++){box(11-k*3,3,11-k*3,0x8b3a26,x,k*4,z);box(15-k*3.5,1,15-k*3.5,0x4a2a1c,x,k*4+3,z)}solid.push([x,z,6])}});
box(5,3,5,0x2e7d55,tea[0],0,tea[1]);box(7,.4,7,0xf2a51a,tea[0],3,tea[1]);box(6,4,6,0xc0392b,momo[0],0,momo[1]);box(8,.5,8,0xffffff,momo[0],4,momo[1]);
[tea,momo].forEach(p=>solid.push([p[0],p[1],3.2]));
for(let i=0;i<24;i++){const a=i/24*6.283,m=new T.Mesh(new T.ConeGeometry(60+R()*40,50+R()*55,6),mat(i%3?0x5d7a68:0xdfe8ee));m.position.set(Math.sin(a)*420,20,Math.cos(a)*420);S.add(m)}
const cyl=new T.CylinderGeometry(1,1,1,8),ball=new T.SphereGeometry(1,10,8);
function part(geo,c,sx,sy,sz,x,y,z,p){const m=new T.Mesh(geo,mat(c));m.scale.set(sx,sy,sz);m.position.set(x,y,z);p.add(m);return m}
function person(c,kind=R()*4|0){const g=new T.Group(),sari=kind==1,daura=kind==0,cloth=daura?0xd8d2c4:sari?0xb3122f:c,leg=daura?0xcfc8b8:0x2b3550,skin=0xc98e62;
 g.userData.limbs=[[-.18,.95,leg,.13,.95],[.18,.95,leg,.13,.95],[-.47,1.65,cloth,.1,.75],[.47,1.65,cloth,.1,.75]].map(([x,y,col,r,l])=>{const j=new T.Group();j.position.set(x,y,0);part(cyl,col,r,l,r,0,-l/2,0,j);part(ball,l>.8?0x222222:skin,r,r,r*1.4,0,-l,0,j);g.add(j);return j});
 part(cyl,cloth,.36,.85,.26,0,1.35,0,g);if(sari){part(cyl,0x8d0f26,.42,.95,.34,0,.65,0,g);part(cyl,0x1f7a4d,.37,.12,.27,0,1.5,0,g).rotation.z=.6}if(daura)part(cyl,0x333333,.375,.55,.275,0,1.5,0,g);
 part(ball,skin,.26,.3,.26,0,2.05,0,g);part(ball,0x17100c,.28,.2,.28,0,2.17,-.04,g);if(daura){part(cyl,0xc0392b,.24,.2,.24,0,2.36,0,g).rotation.z=.12;part(cyl,0x222222,.245,.05,.245,0,2.3,0,g)}S.add(g);return g}
function onRoad(o){const r=roads[R()*roads.length|0],t=R(),v=r[1]==r[3];o.r=r;o.dir=R()<.5?1:-1;o.g.position.set(r[0]+(r[2]-r[0])*t+(v?o.off*o.dir:0),0,r[1]+(r[3]-r[1])*t-(v?0:o.off*o.dir))}
function move(o,dt){const p=o.g.position,r=o.r,v=r[0]==r[2],k=v?'z':'x',lo=v?r[1]:r[0],hi=v?r[3]:r[2];p[k]+=o.dir*o.s*dt;if(p[k]>hi||p[k]<lo){o.dir*=-1;p[k]=Math.max(lo,Math.min(hi,p[k]));p[v?'x':'z']+=(v?2:-2)*o.off*o.dir}o.g.rotation.y=v?(o.dir>0?0:Math.PI):o.dir*Math.PI/2}
const npcs=[...Array(170)].map(()=>{const o={g:person(R()*0xffffff|0),off:6,s:1+R()*2,down:0};onRoad(o);return o});
const cars=[...Array(26)].map((_,i)=>{const g=new T.Group(),bus=i%4==0;box(2.2,bus?2.4:1.3,bus?6:3.8,bus?0x2471a3:[0xffffff,0xc0392b,0x27ae60][i%3],0,.4,0,g);box(2,.7,2,0x222831,0,bus?1.8:1.7,0,g);S.add(g);const o={g,off:2.5,s:6+R()*6};onRoad(o);return o});
const bike=new T.Group();box(.5,.6,1.8,0xc0392b,0,.5,0,bike);[-1,1].forEach(z=>box(.25,.8,.8,0x111111,0,0,z,bike));box(1.2,.15,.15,0x222222,0,1.3,.7,bike);S.add(bike);
const me=person(0xf2a51a),cops=[],K={};
let h=0,sp=0,riding=true,money=500,wanted=0,cool=0,hp=100,job=null,god=false,turbo=false,msgT=0,punchT=0,AC,eng,gain;
me.position.set(3,0,12);
const beacon=box(2,60,2,0xffe14d);beacon.material=new T.MeshBasicMaterial({color:0xffe14d,transparent:true,opacity:.45});beacon.visible=false;
function say(t,voice){$('msg').textContent=t;$('msg').style.display='block';msgT=3;if(voice&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(voice);u.lang='ne-NP';speechSynthesis.cancel();speechSynthesis.speak(u)}}
function audio(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();OUT=AC.createGain();OUT.gain.value=vol;OUT.connect(AC.destination);eng=AC.createOscillator();gain=AC.createGain();eng.type='sawtooth';gain.gain.value=0;eng.connect(gain).connect(OUT);eng.start()}catch(e){}}
function beep(f,d,type='square'){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.value=.12;g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g).connect(OUT);o.start();o.stop(AC.currentTime+d)}
const memes=[["ओहो, के गरेको दाइ?","ओहो के गरेको दाइ"],["आम्मै! मेरो मम!","आम्मै मेरो मम"],["हेर्नु न, आँखा छैन?","आँखा छैन"],["लौ न नि, पुलिस!","लौ न नि पुलिस"]];
function crime(n){wanted=Math.min(5,wanted+n);cool=14;while(cops.length<wanted){const g=cops.length?vehicle(cops.length>2):person(0x1a3a7a,3);const a=R()*6.283;g.position.set(me.position.x+Math.sin(a)*45,0,me.position.z+Math.cos(a)*45);cops.push(g)}}
function clearCops(){wanted=0;cops.splice(0).forEach(c=>S.remove(c))}
const dist=(x,z)=>Math.hypot(me.position.x-x,me.position.z-z);
function press(k){audio();AC&&AC.resume();
 if(k=='f'){if(riding){riding=false;sp=0;me.position.x+=1.5}else if(dist(bike.position.x,bike.position.z)<5){riding=true;me.position.copy(bike.position)}else say("Walk back to your bike.")}
 if(k=='h'){beep(420,.35);beep(330,.35)}
 if(k=='t')$('tr').style.display=$('tr').style.display=='block'?'none':'block';
 if(k==' '&&!riding){punchT=.2;beep(90,.15);const n=npcs.find(n=>!n.down&&dist(n.g.position.x,n.g.position.z)<3);if(n){n.down=5;const m=memes[R()*memes.length|0];say(m[0],m[1]);crime(1)}}
 if(k=='e'){if(dist(...tea)<10){if(money<30)return say("पैसा पुगेन. Not enough money.");money-=30;hp=100;say("☕ एक कप चिया. Health full.")}
  else if(dist(...momo)<11){if(job)return say("Finish your current delivery first.");const p=places[R()*places.length|0];job={p,t:35+dist(p[1],p[2])/5};beacon.position.set(p[1],30,p[2]);beacon.visible=true;say("🥟 Deliver momo to "+p[0])}
  else say("Go to the red momo shop for work, or the green tea stall.")}}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==' '||k.startsWith('arrow'))e.preventDefault();K[k]=1;if(!e.repeat)press(k)});
addEventListener('keyup',e=>K[e.key.toLowerCase()]=0);addEventListener('blur',()=>{for(const k in K)K[k]=0});
document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.onpointerdown=e=>{e.preventDefault();K[k]=1;press(k)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>K[k]=0});
[["God mode",()=>{god=!god;say("God mode "+(god?"on":"off"))}],["Turbo bike",()=>{turbo=!turbo;say("Turbo "+(turbo?"on":"off"))}],["+ Rs 5000",()=>money+=5000],["Clear wanted",clearCops],["5 stars",()=>crime(5)],["Night / day",()=>{const n=S.fog.color.getHex()==0x9fcbe8?0x141c33:0x9fcbe8;S.fog.color.set(n);S.background.set(n);sun.intensity=n==0x9fcbe8?.5:0}],["Go to Boudha",()=>{me.position.set(225,0,-133);if(riding)bike.position.copy(me.position)}],["Bring bike",()=>bike.position.set(me.position.x+2,0,me.position.z)]].forEach(([n,f])=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>{f();b.blur()};$('tr').append(b,document.createElement('br'))});
function blocked(x,z){return Math.abs(x)>270||Math.abs(z)>270||solid.some(([a,b,r])=>Math.abs(x-a)<r&&Math.abs(z-b)<r)}
bike.position.copy(me.position);
const mc=$('map').getContext('2d'),mp=v=>60+v*.22;
function drawMap(){mc.fillStyle='#e7dcc0';mc.fillRect(0,0,120,120);mc.strokeStyle='#777';mc.lineWidth=2;roads.forEach(([a,b,c,d])=>{mc.beginPath();mc.moveTo(mp(a),mp(b));mc.lineTo(mp(c),mp(d));mc.stroke()});
 const dot=(x,z,c,r=3)=>{mc.fillStyle=c;mc.beginPath();mc.arc(mp(x),mp(z),r,0,7);mc.fill()};
 dot(...tea,'#2e7d55');dot(...momo,'#c0392b');if(job)dot(job.p[1],job.p[2],'#f2a51a',5);cops.forEach(c=>dot(c.position.x,c.position.z,'#14a'));dot(me.position.x,me.position.z,'#000',4)}
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 const f=(K.w||K.arrowup?1:0)-(K.s||K.arrowdown?1:0),t=(K.a||K.arrowleft?1:0)-(K.d||K.arrowright?1:0),P=me.position;
 if(riding){sp+=f*22*dt;sp*=Math.pow(f?.8:.3,dt);sp=Math.max(-8,Math.min(turbo?60:28,sp));h+=t*2*dt*Math.min(1,Math.abs(sp)/6)*(sp<0?-1:1)}
 else{h+=t*2.8*dt;sp=f*(K.shift?11:5)}
 const x=P.x+Math.sin(h)*sp*dt,z=P.z+Math.cos(h)*sp*dt;
 if(!blocked(x,z)){P.x=x;P.z=z}else{if(Math.abs(sp)>18&&!god){hp-=20;beep(60,.3,'sawtooth')}sp=0}
 me.rotation.y=h;me.position.y=riding?.5:0;if(riding){bike.position.set(P.x,0,P.z);bike.rotation.y=h}
 punchT-=dt;
 npcs.forEach(n=>{if(n.down>0){n.down-=dt;n.g.rotation.x=n.down>0?-1.57:0;return}move(n,dt);if(riding&&Math.abs(sp)>8&&dist(n.g.position.x,n.g.position.z)<1.6){n.down=5;const m=memes[R()*memes.length|0];say(m[0],m[1]);crime(1)}});
 cars.forEach(c=>{move(c,dt);if(!god&&dist(c.g.position.x,c.g.position.z)<2.6){hp-=30*dt;sp*=.8}});
 cops.forEach(c=>{const dx=P.x-c.position.x,dz=P.z-c.position.z,d=Math.hypot(dx,dz)||1,v=d>1.6?(c.userData.limbs?6:11+wanted*2)*dt:0;c.position.x+=dx/d*v;c.position.z+=dz/d*v;c.rotation.y=Math.atan2(dx,dz);
  if(d<2&&!god&&wanted){hp-=12*dt;if(hp<=25){hp=60;money=Math.max(0,money-200);say("समातियो! Caught. Fine Rs 200.","समातियो");job=null;beacon.visible=false;clearCops()}}});
 if(wanted){const close=cops.some(c=>dist(c.position.x,c.position.z)<35);cool=close?14:cool-dt;if(cool<=0){clearCops();say("You escaped the police.")}}
 if(job){job.t-=dt;if(dist(job.p[1],job.p[2])<14){money+=350;say("Delivered! +Rs 350","धन्यवाद दाइ");beep(880,.3,'sine');job=null;beacon.visible=false}else if(job.t<=0){say("मम चिसो भयो. Too late, no pay.");job=null;beacon.visible=false}}
 if(hp<=0){hp=100;money=Math.max(0,money-300);P.set(3,0,12);bike.position.copy(P);sp=0;clearCops();say("Hospital bill: Rs 300")}
 if(gain){gain.gain.value=riding?.025:0;eng.frequency.value=45+Math.abs(sp)*5}
 cam.position.lerp(new T.Vector3(P.x-Math.sin(h)*11,6.5,P.z-Math.cos(h)*11),1-Math.pow(.002,dt));cam.lookAt(P.x,2,P.z);
 if((msgT-=dt)<=0&&AC)$('msg').style.display='none';
 const spot=places.find(p=>dist(p[1],p[2])<22);
 $('hud').textContent=`Rs ${money} | Health ${Math.ceil(hp)} | ${'★'.repeat(wanted)||'☆'}${spot?' | '+spot[0]:''}${job?` | Deliver to ${job.p[0]}: ${Math.ceil(job.t)}s`:''}`;
 fx(dt,f,now/1000);drawMap();ren.render(S,cam);requestAnimationFrame(loop)}
function vehicle(army){const g=new T.Group(),c=army?0x4b5d2a:0x1d4ed8;box(2.2,1.2,4,c,0,.5,0,g);box(2,1,2,army?0x3b4a20:0xffffff,0,1.7,-.4,g);[-1,1].forEach(x=>[-1.4,1.4].forEach(z=>box(.4,.8,.8,0x111111,x*1.1,0,z,g)));g.userData.bar=army?null:box(1.4,.3,.4,0xff0000,0,2.7,-.4,g);S.add(g);return g}
for(let i=0;i<14;i++){const g=new T.Group(),tempo=i%2;box(1.6,tempo?1.9:1,tempo?2.8:3,tempo?0x1e8449:0xf4f4f4,0,.4,0,g);box(1.5,.5,1.4,tempo?0xffffff:0x222831,0,tempo?2.3:1.4,0,g);[-1,1].forEach(z=>box(1.8,.6,.6,0x111111,0,0,z,g));S.add(g);const o={g,off:2.5,s:6+R()*5};onRoad(o);cars.push(o)}
const lights=[];let clock=0,shake=0,sirenT=0,bellT=4,chatT=6,view=0;const bits=[];
[-90,0,90].forEach(x=>[-130,0,120].forEach(z=>{box(.25,5,.25,0x333333,x+6,0,z+6);const a=box(.8,.8,.8,0,x+6,5,z+6),b=box(.8,.8,.8,0,x+6,6,z+6);a.material=new T.MeshBasicMaterial();b.material=new T.MeshBasicMaterial();lights.push({x,z,a,b})}));
const green=()=>clock%16<8;
const move0=move;move=(o,dt)=>{if(o.s>=6){const p=o.g.position,v=o.r[0]==o.r[2],stop=v?green():!green();if(stop&&lights.some(l=>{const d=((v?l.z:l.x)-(v?p.z:p.x))*o.dir;return d>7&&d<10&&Math.abs(v?l.x-p.x:l.z-p.z)<6}))return}move0(o,dt)};
const meter=document.createElement('div');meter.className='p';meter.style.cssText='left:50%;transform:translateX(-50%);bottom:130px;font-weight:800;font-size:22px;white-space:nowrap';document.body.append(meter);
function noise(d,f,vol){if(!AC)return;const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(R()*2-1)*(1-i/n);const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;q.type='lowpass';q.frequency.value=f;g.gain.value=vol;s.connect(q).connect(g).connect(OUT);s.start()}
addEventListener('touchend',()=>AC&&AC.resume());
const talk=['नमस्ते! कता हिँड्नुभयो?','आज त जाम धेरै छ है।','चिया खाने हो?','दसैंमा घर जाने कि नाइँ?','पेट्रोलको भाउ सुन्नुभो?','बाइक बिस्तारै चलाउनु है, बाबु।'];
const press0=press;press=k=>{if(k=='c'){view=(view+1)%3;return}
 const n=npcs.find(n=>!n.down&&dist(n.g.position.x,n.g.position.z)<3.5);
 if(k=='e'&&n&&!riding){audio();const l=talk[R()*talk.length|0];n.wait=3;n.g.lookAt(me.position.x,0,me.position.z);say(l,l);return}
 press0(k);
 if(k==' '&&!riding&&n&&n.down){n.fly=.3;n.vx=Math.sin(h)*14;n.vz=Math.cos(h)*14;shake=.5;noise(.18,900,.8);for(let i=0;i<10;i++){const m=box(.18,.18,.18,i%2?0xffe14d:0xffffff,n.g.position.x,1.6,n.g.position.z);bits.push({m,t:.45,x:R()*10-5,y:R()*7,z:R()*10-5})}}};
const heli=new T.Group();box(1.6,1.4,3.4,0x4b5d2a,0,0,0,heli);box(.4,.4,3,0x4b5d2a,0,.6,-3,heli);const rotor=box(9,.1,.4,0x111111,0,1.6,0,heli);S.add(heli);
function swing(g,a,arm){const l=g.userData.limbs;if(!l)return;l[0].rotation.x=a;l[1].rotation.x=-a;l[2].rotation.x=-a;l[3].rotation.x=arm??a}
let wasRed=false;
function fx(dt,f,t){clock+=dt;const P=me.position,g=green();
 lights.forEach(l=>{l.a.material.color.set(g?0x22ff55:0x114422);l.b.material.color.set(g?0x441111:0xff2222)});
 npcs.forEach(n=>{if(n.wait>0){n.wait-=dt;n.g.position.x-=0;swing(n.g,0);if(!n.s0){n.s0=n.s;n.s=0}}else if(n.s0){n.s=n.s0;n.s0=0}if(n.fly>0){n.fly-=dt;n.g.position.x+=n.vx*dt;n.g.position.z+=n.vz*dt}swing(n.g,n.down>0||n.wait>0?0:Math.sin(t*n.s*4)*.6)});
 cops.forEach(c=>{swing(c,Math.sin(t*12)*.8);if(c.userData.bar)c.userData.bar.material=mat(t%.5<.25?0xff0000:0x0033ff)});
 if(riding){const l=me.userData.limbs;l.forEach((j,i)=>j.rotation.x=i<2?-1.3:-1.1);if(K.b){sp*=Math.pow(.03,dt);if(Math.abs(sp)>8)noise(.05,3000,.15)}}else{swing(me,f?Math.sin(t*(K.shift?14:8))*.8:0,punchT>0?-1.7:undefined)}
 const red=Math.abs(Math.sin(h))>.7?!g:g,at=lights.some(l=>Math.hypot(P.x-l.x,P.z-l.z)<5);if(riding&&at&&red&&Math.abs(sp)>10&&!wasRed){crime(1);say('रातो बत्ती! You jumped a red light.')}wasRed=at;
 bits.forEach(b=>{b.t-=dt;b.m.position.x+=b.x*dt;b.m.position.y+=b.y*dt;b.m.position.z+=b.z*dt;if(b.t<=0)S.remove(b.m)});for(let i=bits.length;i--;)if(bits[i].t<=0)bits.splice(i,1);
 heli.visible=wanted>=3;if(heli.visible){heli.position.lerp(new T.Vector3(P.x+Math.sin(t)*12,20,P.z+Math.cos(t)*12),dt);heli.lookAt(P.x,20,P.z);rotor.rotation.y+=dt*30;if((t*12|0)%2)noise(.04,300,.25)}
 if(wanted&&(sirenT-=dt)<=0){sirenT=.45;beep((t%.9<.45)?650:900,.4,'sine')}
 if((bellT-=dt)<=0){bellT=6+R()*8;beep(1180,1.6,'sine');beep(1770,1.1,'sine')}
 if((chatT-=dt)<=0){chatT=.5+R();noise(.3,500+R()*600,.12);if(R()<.1)beep(380,.25)}
 const s=Math.abs(sp),gear=s<.5?'N':Math.min(5,1+s/7|0);if(gain){gain.gain.value=riding?.08:0;eng.frequency.value=38+(s%7)*9+s*1.5}
 meter.style.display=riding?'block':'none';meter.textContent=`${s*3.6|0} km/h | Gear ${gear}`;
 if(view==1){cam.position.set(P.x,3,P.z);cam.lookAt(P.x+Math.sin(h)*10,2.5,P.z+Math.cos(h)*10)}if(view==2){cam.position.set(P.x,70,P.z+1);cam.lookAt(P)}
 if(shake>0){shake-=dt*2;cam.position.x+=(R()-.5)*shake;cam.position.y+=(R()-.5)*shake}}
const bar=document.createElement('div');bar.className='p';bar.style.cssText='left:8px;top:calc(68px + env(safe-area-inset-top,0px));width:150px;height:12px;padding:2px';const fill=document.createElement('div');fill.style.height='100%';bar.append(fill);document.body.append(bar);$('tr').style.zIndex=2;
const press1=press;press=k=>{
 if(k==' '&&!riding){const c=cops.find(c=>dist(c.position.x,c.position.z)<3.5);if(c){audio();punchT=.2;shake=.4;noise(.18,900,.8);c.hp=(c.hp??100)-(c.userData.limbs?34:12);c.position.x+=Math.sin(h)*2;c.position.z+=Math.cos(h)*2;if(!c.tag){c.tag=box(1,.12,.12,0x22cc44,0,3,0,c)}c.tag.scale.x=Math.max(.01,c.hp/100)*1.4;if(c.hp<=0){S.remove(c);cops.splice(cops.indexOf(c),1);say('Police down! Run!')}else crime(wanted?0:1);return}}
 if(k=='e'&&riding&&!job&&npcs.some(n=>dist(n.g.position.x,n.g.position.z)<4)){const p=places[R()*places.length|0];job={p,t:35+dist(p[1],p[2])/5};beacon.position.set(p[1],30,p[2]);beacon.visible=true;say('दाइ, लिफ्ट! Take me to '+p[0]);return}
 press1(k)};
const clips={};['hit','hello','thanks','caught'].forEach(n=>{const a=new Audio('voices/'+n+'.mp3');a.oncanplaythrough=()=>clips[n]=a});
const say0=say;say=(t,v)=>{const n=v&&(v=='धन्यवाद दाइ'?'thanks':v=='समातियो'?'caught':talk.includes(v)?'hello':'hit');if(clips[n]){say0(t);clips[n].currentTime=0;clips[n].play().catch(()=>{})}else say0(t,v)};
const facts=['Busy tourist streets full of shops.','An old market where six roads meet.','Old royal palace square with temples.','The tower was rebuilt after the 2015 earthquake.','The city park beside the old bus hub.','The former royal palace, now a museum.','The hilltop stupa, known as the Monkey Temple.','One of the largest stupas in Nepal.','The square beside the old Hanuman Dhoka palace.','A sacred Shiva temple on the Bagmati river.','A city famous for metal and wood craft.'];
let seen=[];try{seen=JSON.parse(localStorage.getItem('seen'))||[]}catch(e){}
const flags=places.map((p,i)=>{const m=box(1.6,1.6,1.6,0,p[1]+7,7,p[2]+7);m.material=new T.MeshBasicMaterial({color:seen.includes(i)?0x22cc55:0xff3366});return m});
const map0=drawMap;drawMap=()=>{map0();places.forEach((p,i)=>{mc.fillStyle=seen.includes(i)?'#1a9c46':'#d6246e';mc.fillRect(mp(p[1])-2,mp(p[2])-2,4,4)});
 fill.style.width=Math.max(0,hp)+'%';fill.style.background=hp>50?'#2e9e4f':hp>25?'#f2a51a':'#d33';
 flags.forEach((m,i)=>{m.rotation.y+=.02;const p=places[i];if(!seen.includes(i)&&dist(p[1],p[2])<16){seen.push(i);try{localStorage.setItem('seen',JSON.stringify(seen))}catch(e){}m.material.color.set(0x22cc55);money+=100;beep(990,.4,'sine');say(`✔ ${p[0]} (${seen.length}/${places.length}) +Rs 100. ${facts[i]}`);msgT=6}})};
$('map').onclick=()=>{const s=$('map').style;s.width=s.width?'':'280px';s.height=s.width};
requestAnimationFrame(loop);
