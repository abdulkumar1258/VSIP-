import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
let toastTimer;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2400)}

function showView(name){
  $$('.view').forEach(v=>v.classList.toggle('active',v.id===`view-${name}`));
  $$('.nav-item[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===name));
  const labels={overview:'Overview',investment:'Black Matrix',project:'Village Project',model:'3D Masterplan',programs:'People & Programs',committee:'Committee',settings:'Settings & Connections'};
  $('#pageName').textContent=labels[name]||name;
  $('#sidebar').classList.remove('open');
  if(name==='model') setTimeout(()=>{if(renderer) resizeScene()},80);
  window.scrollTo({top:0,behavior:'smooth'});
}
$$('[data-view]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();showView(el.dataset.view)}));
$('#mobileMenu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));

const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
function calc(){
 const p=+$('#amount').value, years=+$('#years').value, annual=+$('#rate').value, n=years*12, r=Math.pow(1+annual/100,1/12)-1;
 const fv=r===0?p*n:p*((Math.pow(1+r,n)-1)/r)*(1+r), invested=p*n, gain=fv-invested;
 $('#amountLabel').textContent=money(p);$('#yearsLabel').textContent=years+' years';$('#rateLabel').textContent=annual+'%';
 $('#futureValue').textContent=money(fv);$('#invested').textContent=money(invested);$('#gain').textContent=money(gain);$('#duration').textContent=years+' years';
 drawChart(p,years,annual);
}
['amount','years','rate'].forEach(id=>$('#'+id).addEventListener('input',calc));
function drawChart(p,years,annual){
 const c=$('#growthChart'),ctx=c.getContext('2d'),w=c.width,h=c.height;ctx.clearRect(0,0,w,h);
 const vals=[],r=Math.pow(1+annual/100,1/12)-1;
 for(let y=0;y<=years;y++){let n=y*12;vals.push(r===0?p*n:p*((Math.pow(1+r,n)-1)/r)*(1+r))}
 const max=Math.max(...vals,1);ctx.strokeStyle='#34463a';ctx.lineWidth=1;
 for(let i=0;i<4;i++){let yy=10+i*(h-25)/3;ctx.beginPath();ctx.moveTo(0,yy);ctx.lineTo(w,yy);ctx.stroke()}
 const grad=ctx.createLinearGradient(0,0,0,h);grad.addColorStop(0,'rgba(151,211,157,.34)');grad.addColorStop(1,'rgba(151,211,157,0)');
 ctx.beginPath();vals.forEach((v,i)=>{let x=i/(vals.length-1)*w,y=h-12-v/max*(h-32);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
 ctx.beginPath();vals.forEach((v,i)=>{let x=i/(vals.length-1)*w,y=h-12-v/max*(h-32);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.strokeStyle='#a7d9a9';ctx.lineWidth=3;ctx.stroke();
}
calc();

const profiles={
 india:[
 ['NIFTY 50','Indian equity index','Diversified large-company index exposure. Index performance can fluctuate; an index itself is not a deposit.','Market risk / high'],
 ['SEBI-regulated mutual funds','Fund category','Mutual funds may invest across equity, debt or other assets. Read the scheme information document.','Varies by scheme'],
 ['Government securities','Sovereign debt','Government securities have interest-rate and market risks; understand maturity and liquidity.','Risk varies by instrument'],
 ['Listed Indian companies','Public equity','Research financial statements, governance, valuation and business risks before investing.','Market risk / high'],
 ['Index funds & ETFs','Passive products','Track a selected index, subject to tracking error, costs and market movement.','Risk varies by index'],
 ['Investor protection','Regulatory learning','Learn about SEBI registration, authorised intermediaries, disclosures and grievance channels.','Safety education']
 ],
 global:[
 ['Alphabet (Google)','US-listed public company','Publicly traded parent company. Share prices can rise or fall; foreign exchange and country risks apply.','Market risk / high'],
 ['Apple','US-listed public company','Publicly traded technology company. Review valuation, earnings and business concentration risks.','Market risk / high'],
 ['Microsoft','US-listed public company','Publicly traded software and cloud company. Historical performance is not a guarantee.','Market risk / high'],
 ['NVIDIA','US-listed public company','Publicly traded semiconductor company with cyclical and valuation risks.','Market risk / high'],
 ['SpaceX','Private company','Not an ordinary publicly listed stock. Direct access may be restricted and private investments can be illiquid.','Very high / limited access'],
 ['Anthropic','Private company','Private AI company; no ordinary public share listing. Avoid unverified offers claiming easy access.','Very high / limited access']
 ]};
function renderMarket(which){
 $$('.market-tab').forEach(b=>b.classList.toggle('selected',b.dataset.market===which));
 $('#marketTitle').textContent=which==='india'?'Indian market learning cards':'Global market learning cards';
 $('#marketCards').innerHTML=profiles[which].map(x=>`<article class="market-card"><span class="ticker">${x[1].toUpperCase()}</span><h3>${x[0]}</h3><p>${x[2]}</p><small>${x[3]}</small></article>`).join('');
}
$$('.market-tab').forEach(b=>b.addEventListener('click',()=>renderMarket(b.dataset.market)));renderMarket('india');

$('#addProgram').addEventListener('click',()=>{
 const name=prompt('Enter a demo programme name:');if(!name||!name.trim())return;
 const row=document.createElement('tr');[name.trim(),'Community volunteers','To be assigned','Proposed'].forEach((v,i)=>{const td=document.createElement('td');td.textContent=v;if(i===3){const s=document.createElement('span');s.className='status planned';s.textContent='Proposed';td.textContent='';td.append(s)}row.append(td)});
 $('#programRows').append(row);toast('Demo programme added');
});
$('#viewDetails').addEventListener('click',()=>toast('Select a building in the 3D model to inspect its planning notes.'));
$$('.checklist input').forEach(c=>c.addEventListener('change',()=>toast(c.checked?'Checklist item marked complete':'Checklist item reopened')));

// Three.js village masterplan
let scene,camera,renderer,controls,raycaster,mouse,buildingObjects=[],selected=null,animFrame;
const details={
 house:{title:'Residential house',category:'Housing',area:'Indicative 85–110 m²',desc:'A climate-responsive home concept with living space, bedrooms, kitchen, bathroom, toilet, daylight and cross-ventilation. Local design review is essential.'},
 school:{title:'Smart village school',category:'Education',area:'Indicative 1,200–1,800 m²',desc:'Proposed learning campus with classrooms, library, computer and AI literacy lab, accessible sanitation, play space and safe circulation.'},
 clinic:{title:'Primary health centre',category:'Healthcare',area:'Indicative 350–600 m²',desc:'Concept for consultation rooms, basic diagnostics, medicine storage, accessible entry and coordination with authorised health services.'},
 hall:{title:'Community auditorium',category:'Civic facility',area:'Indicative 700–1,000 m²',desc:'Multipurpose gathering space for public meetings, training, cultural events and community presentations with accessible exits.'},
 shop:{title:'Retail marketplace',category:'Local economy',area:'Indicative 250–450 m²',desc:'Small shops and shared market space for daily needs, local producers and micro-enterprises.'},
 ground:{title:'Sports ground',category:'Sports & youth',area:'Indicative 4,000–6,000 m²',desc:'Open community play area with multi-use field, safe walking access, shade and basic sports facilities.'},
 water:{title:'Water and treatment',category:'Infrastructure',area:'Site-specific',desc:'Planning zone for storage, water treatment, rainwater harvesting and reuse. Detailed hydrology and engineering design are required.'},
 farm:{title:'Agricultural area',category:'Agriculture',area:'Site-specific',desc:'Demonstration fields for climate-aware agriculture, soil management, irrigation efficiency and local producer training.'}
};
function initScene(){
 const host=$('#scene');if(!host||renderer)return;
 scene=new THREE.Scene();scene.background=new THREE.Color('#15251b');scene.fog=new THREE.Fog('#15251b',35,85);
 camera=new THREE.PerspectiveCamera(42,host.clientWidth/host.clientHeight,.1,150);camera.position.set(23,24,30);
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(host.clientWidth,host.clientHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;host.appendChild(renderer.domElement);
 controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.06;controls.maxPolarAngle=Math.PI*.47;controls.minDistance=12;controls.maxDistance=60;controls.target.set(0,0,0);
 scene.add(new THREE.HemisphereLight(0xd7e9d7,0x354332,2.0));const sun=new THREE.DirectionalLight(0xffe7c5,3.0);sun.position.set(-15,28,12);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(62,54),new THREE.MeshStandardMaterial({color:'#526a4a',roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
 // land border and central roads
 const roadMat=new THREE.MeshStandardMaterial({color:'#a3a59a',roughness:.95});
 function road(x,z,w,d){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.08,d),roadMat);m.position.set(x,-.02,z);m.receiveShadow=true;scene.add(m)}
 road(0,0,4.2,48);road(0,0,56,3.6);road(-16,0,2.8,44);road(16,0,2.8,44);road(0,-17,34,2.3);road(0,17,34,2.3);
 const lineMat=new THREE.MeshStandardMaterial({color:'#e2dfc9'});for(let z=-22;z<23;z+=2.5){let l=new THREE.Mesh(new THREE.BoxGeometry(.08,.02,1.1),lineMat);l.position.set(0,.035,z);scene.add(l)}
 // landscape trees
 const treeMat=new THREE.MeshStandardMaterial({color:'#315f3b',roughness:1}),trunkMat=new THREE.MeshStandardMaterial({color:'#70563c'});
 function tree(x,z,s=1){let trunk=new THREE.Mesh(new THREE.CylinderGeometry(.12*s,.18*s,.8*s,7),trunkMat);trunk.position.set(x,.4*s,z);trunk.castShadow=true;scene.add(trunk);let crown=new THREE.Mesh(new THREE.SphereGeometry(.72*s,9,7),treeMat);crown.position.set(x,1.25*s,z);crown.castShadow=true;scene.add(crown)}
 for(let i=0;i<85;i++){let x=(Math.random()-.5)*54,z=(Math.random()-.5)*48;if(Math.abs(x)<19&&Math.abs(z)<20)continue;tree(x,z,.65+Math.random()*.55)}
 // homes, arranged in four residential clusters
 const houseMat=new THREE.MeshStandardMaterial({color:'#d6c7a6',roughness:.82}),roofMat=new THREE.MeshStandardMaterial({color:'#795b48',roughness:.9}),darkMat=new THREE.MeshStandardMaterial({color:'#6b8a77'});
 function addBuilding(type,x,z,w,d,h,color,roof=true){
  const g=new THREE.Group();const body=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,roughness:.82}));body.position.y=h/2;body.castShadow=true;body.receiveShadow=true;g.add(body);
  if(roof){const r=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*.77,.75,4),roofMat);r.rotation.y=Math.PI/4;r.position.y=h+.35;r.castShadow=true;g.add(r)}
  const door=new THREE.Mesh(new THREE.BoxGeometry(.38,.78,.05),new THREE.MeshStandardMaterial({color:'#57483b'}));door.position.set(0,.4,d/2+.03);g.add(door);
  g.position.set(x,0,z);g.userData={type};scene.add(g);buildingObjects.push(g);return g;
 }
 const positions=[[-12,-12],[-7,-12],[-2,-12],[7,-12],[12,-12],[21,-11],[-12,-6],[-7,-6],[-2,-6],[7,-6],[12,-6],[21,-5],[-12,7],[-7,7],[-2,7],[7,7],[12,7],[21,7],[-12,12],[-7,12],[-2,12],[7,12],[12,12],[21,13]];
 positions.forEach((p,i)=>{const g=addBuilding('house',p[0],p[1],2.35,2.0,1.55,i%3===0?'#d8c9a9':i%3===1?'#c9d0bb':'#d5bfa0');g.scale.setScalar(.86+(i%3)*.05)});
 // civic campus and facilities
 addBuilding('school',-23,-12,7,5,2.3,'#b8c6b5');
 addBuilding('clinic',-23,-3,4.6,4,2,'#c8d4cb');
 addBuilding('hall',-23,10,7.5,5.5,2.8,'#c1b99f');
 addBuilding('shop',23,0,6,4,2,'#c8b58e');
 // sports pitch
 const pitch=new THREE.Mesh(new THREE.BoxGeometry(12,.09,8),new THREE.MeshStandardMaterial({color:'#477d4b'}));pitch.position.set(23,-.02,15);pitch.receiveShadow=true;scene.add(pitch);pitch.userData={type:'ground'};buildingObjects.push(pitch);
 const stripe=new THREE.Mesh(new THREE.BoxGeometry(11.5,.02,.08),new THREE.MeshStandardMaterial({color:'#e4e6d5'}));stripe.position.set(23,.04,15);scene.add(stripe);
 // water feature
 const pond=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,.18,32),new THREE.MeshStandardMaterial({color:'#548b9a',metalness:.2,roughness:.2}));pond.position.set(-23,-.01,20);pond.userData={type:'water'};scene.add(pond);buildingObjects.push(pond);
 // farms
 for(let i=0;i<6;i++){const f=new THREE.Mesh(new THREE.BoxGeometry(5,.05,2.1),new THREE.MeshStandardMaterial({color:i%2?'#708a49':'#879453'}));f.position.set(9+i%3*5,-.02,23+Math.floor(i/3)*3);f.userData={type:'farm'};scene.add(f);buildingObjects.push(f)}
 // label-ish central plaza
 const plaza=new THREE.Mesh(new THREE.CylinderGeometry(4.2,4.2,.12,48),new THREE.MeshStandardMaterial({color:'#b5ad91'}));plaza.position.set(0,-.01,0);scene.add(plaza);
 raycaster=new THREE.Raycaster();mouse=new THREE.Vector2();renderer.domElement.addEventListener('pointerdown',onPick);
 window.addEventListener('resize',resizeScene);
 animate();
}
function resizeScene(){if(!renderer)return;const host=$('#scene');if(!host)return;camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight)}
function onPick(e){
 const rect=renderer.domElement.getBoundingClientRect();mouse.x=((e.clientX-rect.left)/rect.width)*2-1;mouse.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(mouse,camera);
 const hits=raycaster.intersectObjects(buildingObjects,true);if(!hits.length)return;
 let obj=hits[0].object;while(obj.parent&&!obj.userData.type)obj=obj.parent;const key=obj.userData.type;if(!key||!details[key])return;selectBuilding(key,obj);
}
function selectBuilding(key,obj){selected=obj;const d=details[key];$('#selectedTitle').textContent=d.title;$('#selectedDesc').textContent=d.desc;$('#selectedCategory').textContent=d.category;$('#selectedArea').textContent=d.area;$('#selectedIcon').textContent=key==='house'?'⌂':key==='school'?'✦':key==='clinic'?'＋':key==='hall'?'▤':key==='shop'?'▣':key==='ground'?'⚽':key==='water'?'≈':'♧';toast(d.title+' selected')}
function animate(){animFrame=requestAnimationFrame(animate);if(controls)controls.update();if(renderer&&scene&&camera)renderer.render(scene,camera)}
$('#resetCamera').addEventListener('click',()=>{if(!camera)return;camera.position.set(23,24,30);controls.target.set(0,0,0);controls.update()});
$('#topCamera').addEventListener('click',()=>{if(!camera)return;camera.position.set(0,43,.01);controls.target.set(0,0,0);controls.update()});
initScene();
