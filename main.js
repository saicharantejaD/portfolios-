import * as T from 'three'
import {TextGeometry} from 'three/addons/geometries/TextGeometry.js'
import {FontLoader} from 'three/addons/loaders/FontLoader.js'
import font from 'three/examples/fonts/helvetiker_bold.typeface.json'
const $=x=>document.querySelector(x),modal=$('dialog'),svg=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>',link=(url,t)=>'<a target="_blank" rel="noopener" href="'+url+'">'+t+' ↗</a>'
const pages=[
['About me',-7,-1,'M4 21a8 8 0 0 1 16 0M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',`<p>I'm Sai Charan K, a computer science student exploring full-stack development, generative AI and interface design. I build responsive websites for people browsing on phones and desktops.</p><article>Chaitanya Deemed to be University<p>B.Tech in Computer Science Engineering<br>2024–2028</p>Sri Chaitanya Junior College<p>Mayuri Bhavan, Vijayawada · 2022–2024</p></article>Training & events<p>Build for Telangana Hackathon · NIAT<br>Generative AI Bootcamp · NIAT<br>Full-Stack Web Development Program · NextWave</p>`+link('resume.pdf','View résumé')],
['Projects',7,-1,'M2 6q0-2 2-2h6l3 3h7q2 0 2 2v10H2ZM2 11h20',[
['Hospital ETA','I organized hospital information into responsive pages so visitors can quickly browse on any device.','hospital-eta-blue'],['NexCart','I built a storefront with product browsing and navigation that adapts to different screen sizes.','nex-cart-w9x4'],['Saisri Industries','I designed a business website that introduces the company and guides visitors through its services.','saisri-industries']].map(([n,d,u],i)=>'<details '+(!i?'open':'')+'><summary>'+n+'</summary><p>'+d+'</p><small>React · JavaScript · HTML5 · CSS3 · '+(i===1?'Node.js · MongoDB · ':'')+'Vercel</small>'+link('https://'+u+'.vercel.app/','Visit website')+'</details>').join('')],
['Skills',-6,5,'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18','Languages<p>C, Python, JavaScript, HTML5, CSS3</p>Frameworks & runtime<p>React, Node.js, Express</p>Databases<p>MySQL, MongoDB, SQLite</p>Tools<p>Git, GitHub, VS Code, Vercel</p>Coursework<p>Object-oriented programming, REST APIs, responsive web design, database management, prompt engineering and generative AI</p>'],
['Contact',6,5,'M2 5h20v14H2ZM2 5l10 8L22 5','<p>Have a project in mind or want to talk about web development and AI?</p>'+link('mailto:saicharantejk21@gmail.com','saicharantejk21@gmail.com')+link('https://github.com/saicharantejaD','GitHub')+link('https://linkedin.com/in/sai-charan-teja-kavuri-12a7a9393','LinkedIn')]]
let keys={},near=-1
function show(i){keys={};$('section').innerHTML='<h1>'+(pages[i]?.[0]||'Explore')+'</h1>'+(pages[i]?.[4]||pages.map(([n],j)=>'<article><button data-i="'+j+'">'+n+' →</button></article>').join('')+link('resume.pdf','Résumé'));modal.showModal();modal.scrollTop=0}
$('#menu').onclick=()=>show(-1);modal.onclick=e=>{if(e.target.closest('[data-i]'))show(+e.target.closest('[data-i]').dataset.i);else if(e.target.id==='close'||e.target===modal)modal.close()}
const pins=pages.map(([n,x,z,d],i)=>{let b=document.createElement('button');b.innerHTML=svg(d)+n;b.className='pin';b.onclick=()=>show(i);$('main').append(b);return b})
let ac,osc
const sound=$('#sound')
function update(){sound.innerHTML=svg('M3 9h4l5-5v16l-5-5H3Z'+(ac?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 10l5 5m0-5-5 5'));sound.ariaLabel='Turn sound '+(ac?'off':'on')}
sound.onclick=()=>{if(ac){ac.close();ac=null}else{ac=new AudioContext;osc=ac.createOscillator();let g=ac.createGain();g.gain.value=.045;osc.type='triangle';osc.connect(g).connect(ac.destination);osc.start()}update()};update()
const scene=new T.Scene,cam=new T.OrthographicCamera(-1,1,1,-1,.1,150),r=new T.WebGLRenderer({antialias:true})
document.body.append(r.domElement);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
const sun=new T.DirectionalLight(0xffeed8,2.15);sun.position.set(-10,18,8);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-29,right:29,top:29,bottom:-29,far:80});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.022;scene.add(sun,new T.HemisphereLight(0xfff5ef,0xffaa88,1.85))
const cube=new T.BoxGeometry,rock=new T.DodecahedronGeometry(1),tube=new T.CylinderGeometry(1,1,1,10),mats={}
function obj(x,y,z,w,h,d,c,g=cube,p=scene){let a=new T.Mesh(g,mats[c]??=new T.MeshStandardMaterial({color:c,flatShading:true}));a.position.set(x,y,z);a.scale.set(w,h,d);a.castShadow=h>.07;a.receiveShadow=true;p.add(a);return a}
const sand=0xf5a168,cream=0xfff1ce,ink=0x292633
obj(0,-.1,0,200,.2,200,sand).castShadow=false
const road=0xd88459
for(let s of [4.6,4.25]){let c=s>4.3?0xffbf80:road;obj(0,.01+(5-s)*.01,1.85,120,.01,s,c);obj(0,.01+(5-s)*.01,32,s,.01,60,c)}
for(let i=-28;i<=28;i++){if(Math.abs(i)>1)obj(i*1.6,.033,1.85,.83,.01,.095,0xffd095);if(i>2)obj(0,.033,i*1.6,.095,.01,.83,0xffd095)}
const name=new T.Mesh(new TextGeometry('Sai Charan K',{font:new FontLoader().parse(font),size:1.8,height:.52,bevelThickness:.04,bevelSize:.028,bevelSegments:3,curveSegments:9}),[new T.MeshStandardMaterial({color:cream}),new T.MeshStandardMaterial({color:0xd8542b})]);name.geometry.center();name.rotation.x=-.64;name.castShadow=true;scene.add(name)
let seed=85,rand=()=> (seed=seed*16807%2147483647)/2147483647
function cactus(x,z,s){let c=rand()<.5?0x27997a:0x388971
function stem(a,b,h,w){obj(a,b+h/2,z,w,h,w,c,tube);obj(a,b+h,z,w,w,w,c,rock)}
stem(x,0,s*2,s*.21);for(let k of [-1,1]){let y=s*(k<0?.83:.57);obj(x+k*s*.28,y,z,s*.6,s*.26,s*.26,c);stem(x+k*.54*s,y,s*(.4+rand()*.5),s*.14)}}
function cluster(x,z,s){cactus(x,z,s);for(let j=0;j<6;j++){let a=rand()*.38*s+.09;obj(x+(rand()-.5)*2.8*s,a*.32,z+rand()*s,a,a*.79,a,j%2?0xc66139:0xe47640,rock).rotation.y=j}}
for(let v of [[-10,-4,1.4],[10,-4,1.1],[-9,7,1.65],[9,7,1.4],[-3.4,8,.75],[4,9,1],[-12,-1,.7],[12,-1,1]])cluster(...v)
for(let i=0;i<360;i++){let x=rand()*58-29,z=rand()*48-24;if(Math.abs(z-1.85)<2.5||z>0&&Math.abs(x)<2.6||Math.abs(x)<10&&z>-8&&z<9)continue
if(i%7===0)cluster(x,z,.6+rand());else if(i%4===0){let s=1+rand()*2;for(let j=0;j<3;j++)obj(x,j*s*.43,z,s*(1-j*.18),s*.53,s*(1-j*.18),[0xd9683d,0xe98044,0xfb9953][j],tube)}}
for(let i=0;i<1400;i++){let x=rand()*44-22,z=rand()*34-17,a=rand()*.13;if(Math.abs(z-1.85)<2.3||z>2&&Math.abs(x)<2.3)continue
obj(x,.015,z,a*1.7,.026,a,i%2?0xe88b52:0xffbb76,rock);if(i%21===0)for(let j=-1;j<=1;j++)obj(x+j*.1,.12,z,.065,.28+rand()*.2,.07,0xaf852e).rotation.z=-j*.57}
// Batch stationary scenery by shape and material.
const groups=new Map()
for(const o of scene.children.slice()){
 if(!o.isMesh||o===name)continue
 const key=[o.geometry.id,o.material.id,o.castShadow].join('/')
 if(!groups.has(key))groups.set(key,[])
 groups.get(key).push(o)
}
for(const list of groups.values()){
 const o=list[0],batch=new T.InstancedMesh(o.geometry,o.material,list.length)
 batch.castShadow=o.castShadow;batch.receiveShadow=true
 list.forEach((item,i)=>{item.updateMatrix();batch.setMatrixAt(i,item.matrix);scene.remove(item)})
 scene.add(batch)
}
r.shadowMap.autoUpdate=false
const car=new T.Group;scene.add(car)
const red=0xf42d12,glass=0x223d50
function part(...a){return obj(...a,cube,car)}
part(0,.43,0,2.65,.48,1.29,red);part(-.14,.86,0,1.44,.53,1.16,glass);part(-.14,1.16,0,1.52,.12,1.24,red)
for(let k of [-1,1]){
part(-.13,.89,k*.59,.08,.51,.06,red);part(k*.72-.14,.89,0,.1,.49,1.2,red)
part(k*1.34,.32,0,.14,.16,1.32,ink);part(1.34,.55,k*.44,.06,.19,.29,cream)
for(let x of [-.86,.86]){obj(x,.33,k*.68,.35,.29,.35,ink,tube,car).rotation.x=Math.PI/2;obj(x,.33,k*.84,.18,.04,.18,cream,tube,car).rotation.x=Math.PI/2}
part(0,.68,k*.13,2.65,.02,.16,cream);part(-.14,1.23,k*.13,1.52,.02,.16,cream)}
part(-1.24,.8,0,.22,.09,1.53,ink)
let speed,yaw,fx,fz,W,H,mobile
function reset(){speed=fx=fz=0;yaw=.37;car.position.set(0,.04,1.85);car.rotation.y=-yaw}
reset();$('#reset').onclick=reset
function resize(){let ratio=innerWidth/innerHeight;mobile=ratio<.91||innerWidth<740;H=mobile?Math.max(20,13/ratio):Math.max(15,23/ratio);W=H*ratio;Object.assign(cam,{left:-W/2,right:W/2,top:H/2,bottom:-H/2});cam.updateProjectionMatrix();r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(innerWidth,innerHeight)
name.scale.setScalar(Math.min(W*.84,17)/name.geometry.boundingBox.max.x/2);name.position.set(0,1.08,-H*.21);pages.forEach((p,i)=>{p[1]=(i%2?1:-1)*(mobile?W*.26:Math.min(W*.28,8));p[2]=i<2?-.93:mobile?H*.29:6.4});}
onresize=resize;resize()
const tip=$('#tip');tip.onclick=()=>show(near)
window.onkeydown=e=>{if(modal.open)return;keys[e.code]=1;if(e.code==='KeyR')reset();if(e.code==='KeyE'&&near>=0)show(near);if(e.code==='Space'&&e.target===document.body)e.preventDefault()}
window.onkeyup=e=>keys[e.code]=0;window.onblur=()=>keys={}
;['Left','Right','Down','Up'].forEach((n,i)=>{let b=document.createElement('button');b.className='touch';b.innerHTML='←→↓↑'[i];b.ariaLabel=n;b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys['Arrow'+n]=1};b.onlostpointercapture=()=>keys['Arrow'+n]=0;$('footer').append(b)})
const vec=new T.Vector3
function place(b,x,y,z){vec.set(x,y,z).project(cam);b.style.left=(1+vec.x)*50+'%';b.style.top=(1-vec.y)*50+'%'}
let frame="",last=performance.now()
function tick(t){let dt=Math.min(.06,(t-last)/1000);last=t
let down=(a,b)=>+(!!(keys['Key'+a]||keys['Arrow'+b]))
if(!modal.open){speed+=dt*13*(down('W','Up')-down('S','Down'));speed*=Math.exp(-dt*(keys.Space?11:1.6));yaw+=dt*2.55*(down('D','Right')-down('A','Left'))*(speed<-.2?-1:1)
car.rotation.y=-yaw;let p=car.position;p.x=T.MathUtils.clamp(p.x+Math.cos(yaw)*speed*dt,-15,15);p.z=T.MathUtils.clamp(p.z+Math.sin(yaw)*speed*dt,-12,12)
fx+=(p.x-fx)*dt*3;fz+=(p.z-1.85-fz)*dt*3;if(ac)osc.frequency.value=68+Math.abs(speed)*15
cam.position.set(fx,32,fz+30);cam.lookAt(fx,0,fz);cam.updateMatrixWorld()
place($('#role'),0,0,name.position.z+(mobile?1.28:1.92));near=-1
pages.forEach(([,x,z],i)=>{place(pins[i],x,.5,z);if(Math.hypot(p.x-x,p.z-z)<2.4)near=i})
tip.style.display=near<0?'none':'block';if(near>=0)tip.textContent='Open '+pages[near][0]+' ↗'
const state=[fx,fz,p.x,p.z,yaw,innerWidth,innerHeight].map(v=>v.toFixed(5)).join(",");if(state!==frame){frame=state;r.shadowMap.needsUpdate=true;r.render(scene,cam)}}
requestAnimationFrame(tick)}
requestAnimationFrame(tick)
