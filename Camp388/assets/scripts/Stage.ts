import {CombatFX} from './BrickFX'
import {poses} from './Poses'
import {Texture2D,MeshRenderer,Material,utils,Node, Camera, DirectionalLight, Color, Layers, resources, Prefab, instantiate, SkeletalAnimation, Animation, Quat,Vec3, Vec4, director} from 'cc'
import {Campaign,UNIT_SCALE} from './Campaign'

type Item={node:Node,clip:string,joints?:Node[],timer:number,fade:number,turn?:Node,weapon?:Node,rest?:{joint:Node,rotation:Quat}[]}
const prisonU=-1260,prisonV=-130
const northU=3*prisonU,northV=3*prisonV
export class Stage {
 root=new Node('Hex Valley')
 fx=new CombatFX(this.root)
 dt=0;qa=new Quat();qb=new Quat();pos=new Vec3()
 camera:Camera
 buildingScale=1
 readonly battleScale=.7
 ready=false
 status="正在加载 3D 场景"
 failed=false
 templates=new Map<string,Prefab>()
 pool=new Map<string,Item[]>()
 used=new Map<string,number>()
 constructor(parent:Node){
  parent.addChild(this.root)
  this.root.setRotationFromEuler(0,45,0)
  const eye=new Node('Field Camera');this.root.addChild(eye)
  this.camera=eye.addComponent(Camera)
  this.camera.visibility=Layers.Enum.DEFAULT
  this.camera.projection=Camera.ProjectionType.ORTHO
  this.camera.orthoHeight=640/45
  this.camera.priority=0;this.camera.near=.1;this.camera.far=150
  this.camera.clearColor=new Color(89,98,71,255)
  eye.setRotationFromEuler(-45,0,0)
  const sun=new Node('Afternoon');this.root.addChild(sun)
  sun.setRotationFromEuler(-55,-36,0)
  const light=sun.addComponent(DirectionalLight);light.illuminance=52000
  light.color=new Color(255,239,205)
  const ambient=director.getScene()!.globals.ambient
  ambient.skyIllum=31000
  ambient.skyColor=new Vec4(.82,.88,1,1)
  ambient.groundAlbedo=new Vec4(.63,.55,.47,1)
  for(const id of ['Supply','Barracks','Turret','Mystery','50','60','80','25']){
   resources.load('BattleHUD/ground'+id+'/texture',Texture2D,(err,tex)=>{
    if(err||!this.root.isValid)return
    for(const red of [false,true]){
     if(red&&isNaN(Number(id)))continue
     const mat=new Material()
     mat.initialize({effectName:'builtin-unlit',technique:1,defines:{USE_TEXTURE:true}})
     mat.setProperty('mainTexture',tex)
     if(red)mat.setProperty('mainColor',new Color(174,50,31,255))
     this.groundMaterials.set(id+(red?'Red':''),mat)
    }
   })
  }
  const keys=['FieldRifle','Arena','FogBrick','RifleCamp','Sand','Earth','Turret','Charge','Valley','Reinforced','Foot','Ruins','HQ','Supply','Launcher','HeroA','Infantry_Story','Officer_Story','Zombie_Story','ZombieMini','ZombieBrute','Rifleman']
  for(const k of keys)resources.load('Art/'+k+'/'+k,Prefab,(err,p)=>{
   if(err||!p){this.failed=true;this.status='资源加载失败 · '+k+' · 请刷新重试';console.error(k,err);return}
   this.templates.set(k,p)
   if(!this.failed)this.status="正在加载 3D 场景 "+this.templates.size+" / "+keys.length
   if(this.templates.size===keys.length){this.ready=true;console.log('Camp art ready')}
  })
 }
 // Stage inputs retain their original 45-degree map units.
 readonly battlePitch=60
 readonly depth=45*Math.sin(this.battlePitch*Math.PI/180)
 readonly elevation=45*Math.cos(this.battlePitch*Math.PI/180)
 readonly projection=this.depth/31.8198
 // Inner camp axes run along the two diagonal walls. Coordinates in design pixels.
 private city?:Node
 private door?:Node
 private cityMesh(){
  const city=this.city=new Node('Inner camp')
  this.root.addChild(city)
  const batches=new Map<string,{positions:number[],indices:number[]}>()
  const face=(pts:number[][],color:string)=>{
   if(!batches.has(color))batches.set(color,{positions:[],indices:[]})
   const b=batches.get(color)!,i=b.positions.length/3
   for(const [u,v,h] of pts)b.positions.push((u-v)/63.63961,h/45,(u+v)/63.63961)
   for(let j=1;j<pts.length-1;j++)b.indices.push(i,i+j+1,i+j)
  }
  const finish=(parent:Node)=>{
   for(const [key,data] of batches){
    const node=new Node('Camp '+key);parent.addChild(node)
    const r=node.addComponent(MeshRenderer)
    r.mesh=utils.createMesh(data)
    const m=new Material();m.initialize({effectName:'builtin-unlit'})
    m.setProperty('mainColor',new Color().fromHEX(key))
    r.setMaterial(m,0)
   }
   batches.clear()
  }
  const shade=(hex:string,k:number)=>'#'+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('')
  const block=(x:number,y:number,w:number,d:number,h:number,color:string,z=0,r=0,angle=0)=>{
   const a=w/2,b=d/2
   const pts=r?[[-a+r,-b],[a-r,-b],[a,-b+r],[a,b-r],[a-r,b],[-a+r,b],[-a,b-r],[-a,-b+r]]:[[-a,-b],[a,-b],[a,b],[-a,b]]
   const cs=Math.cos(angle),sn=Math.sin(angle)
   const top=pts.map(([u,v])=>[x+u*cs-v*sn,y+u*sn+v*cs,z+h])
   face(top,color)
   if(h<=.1)return
   for(let i=0;i<top.length;i++){
    const p=top[i],q=top[(i+1)%top.length]
    if(q[1]-p[1]<=q[0]-p[0])continue
    face([p,[p[0],p[1],z],[q[0],q[1],z],q],shade(color,q[1]>p[1]?.68:.81))
   }
  }
  const pine=(u:number,v:number,k:number)=>{
   block(u+12*k,v+6*k,87*k,68*k,0,'#606e40',-3,22*k)
   block(u,v,17*k,17*k,40*k,'#815132',-3)
   for(let j=0;j<3;j++){
    const r=(53-j*9)*k,h=(18+j*35)*k
    for(let i=0;i<8;i++){
     const point=(a:number,z:number)=>[u+r*Math.cos(a),v+r*Math.sin(a),z]
     const a=i*Math.PI/4,b=a+Math.PI/4
     face([point(a,h),point(b,h),point(b,h+10*k),point(a,h+10*k)],'#384f32')
     face([point(a,h+10*k),point(b,h+10*k),[u,v,h+77*k]],['#799947','#65873c','#52713a','#456239'][i%4])
    }
   }
  }
  block(-1300,-500,8200,5400,0,'#92a358',-5)
  // Match the field's hexagonal grass patches without adding interactive plots.
  for(let q=-41;q<=16;q++)for(let r=-39;r<=10;r++){
   const x=q*96,z=(r+(q&1)*.5)*64*Math.sqrt(3)
   const u=(x+z)*Math.SQRT1_2,v=(z-x)*Math.SQRT1_2
   if(u< -5200||u>2450||v>1100||v< -2300)continue
   face(Array.from({length:6},(_,j)=>{
    const a=j*Math.PI/3+Math.PI/4
    return [u+64*Math.cos(a),v+64*Math.sin(a),-4.8]
   }),['#96a959','#8ea154','#9bad5e','#91a456'][(q*7+r*3+440)%4])
  }
  finish(city)
  this.vegetation=new Node('Outer vegetation');city.addChild(this.vegetation)
  for(let i=0;i<130;i++){
   const u=(i*397%1789)-890,v=(i*647%3200)-2060
   if(u< -390&&Math.abs(v+130+(u+1030)*.264)<182)continue
   if(Math.abs(u)<160||Math.abs(u)<410&&Math.abs(v)<440)continue
   if(i%5===1){
    block(u,v,36,28,15,'#918f80',-4,9)
    block(u+23,v+10,15,17,9,'#b0a791',-4,5)
   }else if(i%4!==0){
    block(u,v,10,17,9,'#718f41',-4,3)
    block(u+12,v+5,9,12,6,'#b4bc60',-4,3)
   }
   if(i%4===0)pine(u,v,.62+i%7*.074)
  }
  for(const [x,y,k] of [[-462,-505,1],[-522,-65,.74],[-412,-480,.9],[-365,-533,1.15],[498,214,.93],[475,328,.67],[567,332,1.15],[158,-615,.9],[-186,-936,1.1],[195,-1060,.77],[-205,-1380,.87]])pine(x,y,k)
  finish(this.vegetation)
  // Dirt road approach, two wheel tracks and a sand courtyard.
  block(0,-1180,208,1780,0,'#b88955',-2)
  for(const side of [-1,1]){
   block(43*side,-1200,13,1760,0,'#a87847',-1.5)
   for(let j=0;j<20;j++)block(side*83,-417-j*69,8,31,0,'#d3ae72',-1)
  }
  // The north side of the regular hexagon shares the existing gate line.
  const radius=349/Math.cos(Math.PI/6)
  const ring=(x:number,y:number,r:number,h:number,rotation=0)=>Array.from({length:6},(_,i)=>{
   const angle=(i-2)*Math.PI/3+rotation
   return [x+r*Math.cos(angle),y+r*Math.sin(angle),h]
  })
  finish(city)
  this.courtyard=new Node('Expandable courtyard');city.addChild(this.courtyard)
  face(ring(0,0,radius+22,-1),'#ac8555')
  face(ring(0,0,radius+6,0),'#d7b67e')
  block(0,0,125,696,0,'#e3c28a',.25)
  for(let i=0;i<17;i++)block(0,-317+i*39,6,19,0,'#f9ead1',.55)
  const wall='#99a278',post='#6d8266',light='#ffdd72'
  const pillar=(x:number,y:number)=>{
   block(x,y,39,39,43,post,0,5);block(x,y,32,32,5,wall,43,4)
   block(x,y,14,14,5,light,48)
  }
  const corners=ring(0,0,radius,0)
  for(let i=0;i<6;i++){
   const [x,y]=corners[i],[u,v]=corners[(i+1)%6]
   pillar(x,y)
   const angle=Math.atan2(v-y,u-x)
   const section=(start:number,end:number,count:number)=>{
    const span=(end-start)/count
    for(let j=0;j<count;j++){
     const t=(start+(j+.5)*span)/radius
     block(x+(u-x)*t,y+(v-y)*t,span-1,25,24,j%2?wall:'#a6ac81',0,4,angle)
    }
   }
   if(i===0){
    pillar(-91,-349);pillar(91,-349)
    section(16,radius/2-107,2);section(radius/2+107,radius-16,2)
   }else section(16,radius-16,10)
  }
  finish(this.courtyard)
  // Raised white foundations with a narrow stone bevel around each building.
  const pad=(x:number,y:number,r:number,h:number)=>{
   // Both imported buildings have vertices on the local v axis, 30 degrees off the wall grid.
   const baseRing=(radius:number,height:number)=>ring(x,y,radius,height,Math.PI/6)
   const bottom=baseRing(r,0),top=baseRing(r,h)
   for(let i=0;i<6;i++){
    const j=(i+1)%6
    face([top[i],bottom[i],bottom[j],top[j]],'#b9ae93')
   }
   face(top,'#e4dbc6')
   face(baseRing(r-2,h+.36),'#fffdf3')
  }
  pad(-175,-154,88,.18*45-.36)
  pad(177,-28,77,.19*45-.36)
  block(-175,18,86,86,0,'#96baa3',.7,15)
  block(-175,18,57,19,0,'#ffffff',1);block(-175,18,19,57,0,'#ffffff',1.1)
  block(152,240,122,113,0,'#ffeb96',.45,9)
  block(152,240,106,97,0,'#d7b67e',.8,5)
  for(const x of [129,211])block(x,145,12,18,26,post)
  block(170,145,114,28,8,'#fffdf0',26,4)
  finish(city)
  const door=this.door=new Node('Sliding gate');city.addChild(door)
  block(0,-349,147,15,40,post)
  for(let j=-3;j<=3;j++)block(j*20,-340,15,4,27,'#8c9e76',6)
  for(let i=-3;i<=3;i++)block(i*20,-349,16,19,5,i%2?light:wall,40)
  finish(door)
  // Separate batches let the story reveal the new pad and raise the masonry.
  const layer=(name:string)=>{
   const node=new Node(name);city.addChild(node);node.active=false;return node
  }
  // Level-two additions share the same pads and local axes as the imported buildings.
  this.armory=layer('Rifle barracks II')
  this.keep=layer('Headquarters II')
  for(const hq of [false,true]){
   const x=hq?177:-175,y=hq?-28:-154
   const green=hq?'#32584e':'#416544',trim='#f6c653'
   const height=hq?103:93
   for(let j=0;j<6;j++){
    const a=j*Math.PI/3+Math.PI/6
    const u=x+67*Math.cos(a),v=y+67*Math.sin(a)
    block(u,v,18,18,hq?48:33,green,9,3)
    block(u,v,19,19,6,trim,hq?57:42,3)
   }
   for(const [r,z,col] of [[52,height-30,green],[56,height-8,'#1e4039'],[50,height,trim],[44,height+5,green]] as const){
    const lo=ring(x,y,r,z,Math.PI/6),hi=ring(x,y,r,z+(r===52?23:8),Math.PI/6)
    for(let j=0;j<6;j++)face([hi[j],lo[j],lo[(j+1)%6],hi[(j+1)%6]],j%2?col:shade(col,.79))
    face(hi,col)
   }
   for(const d of [-1,1]){
    block(x+d*16,y+42,20,5,9,'#a8e8dc',height-22)
    block(x+42,y+d*16,5,20,9,'#a8e8dc',height-22)
   }
   if(hq){
    block(x,y,48,48,25,'#d1d9b3',height+12,6)
    block(x,y,56,56,9,green,height+37,6)
    block(x,y,8,8,61,'#495457',height+46)
    block(x+24,y,50,5,32,'#148e7a',height+75)
    block(x+23,y+3,20,3,8,trim,height+87)
    block(x+23,y+3,8,3,20,trim,height+81)
   }else{
    for(const d of [-1,1]){
     block(x,y,63,9,5,'#f7ebc4',height+14,1,d*.79)
     block(x+d*31,y-9,6,6,51,'#34433d',height+11)
     block(x+d*31,y-9,9,9,7,trim,height+62)
    }
   }
   finish(hq?this.keep:this.armory)
  }
  this.worksite=layer('Construction barriers')
  for(let j=0;j<6;j++){
   const a=j*Math.PI/3
   for(let i=-3;i<=3;i++){
    block(78*Math.cos(a)-12*i*Math.sin(a),78*Math.sin(a)+12*i*Math.cos(a),12,12,27,i%2?'#ffcc36':'#303a38',6,1,a)
   }
   block(90*Math.cos(a+.524),90*Math.sin(a+.524),10,10,68,'#694b2d',6,2)
  }
  finish(this.worksite)

  this.reinforcement=layer('Studded wall')
  for(let i=0;i<6;i++){
   const [x,y]=corners[i],[u,v]=corners[(i+1)%6],a=Math.atan2(v-y,u-x)
   for(let j=0;j<10;j++){
    if(i===0&&j>=3&&j<=6)continue
    const f=(j+.5)/10,cx=x+(u-x)*f,cy=y+(v-y)*f
    block(cx,cy,39,33,23,j%2?'#55745e':'#66846a',23,3,a)
    for(const d of [-9,9])block(cx+d*Math.cos(a),cy+d*Math.sin(a),13,13,6,'#a0b573',46,4,a)
   }
   block(x,y,47,47,18,'#405e50',42,5)
   for(const dx of [-10,10])for(const dy of [-10,10])block(x+dx,y+dy,14,14,7,'#e6be59',60,4)
  }
  finish(this.reinforcement)
  this.newPad=layer('Second rifle camp')
  pad(-175,18,84,.18*45-.36)
  finish(this.newPad)
  // The chase road enters from +v, both northern roads from +u.
  const enemyCamp=(cx:number,cy:number,r:number,south:boolean,sand:string)=>{
   const rotation=south?0:-Math.PI/6
   const vertices=ring(cx,cy,r,6,rotation)
   face(ring(cx,cy,r+17,1,rotation),'#924936')
   face(vertices,sand)
   for(let i=0;i<6;i++){
    const [x,y]=vertices[i],[u,v]=vertices[(i+1)%6]
    const angle=Math.atan2(v-y,u-x)
    const place=(d:number,w:number,depth:number,h:number,color:string,z:number)=>{
     block(x+(u-x)*d/r,y+(v-y)*d/r,w,depth,h,color,z,3,angle)
    }
    place(0,29,29,43,'#73362e',6)
    place(0,23,23,7,'#d66b48',49)
    const section=(lo:number,hi:number)=>{
     const count=Math.max(1,Math.round((hi-lo)/36)),step=(hi-lo)/count
     for(let j=0;j<count;j++){
      const d=lo+(j+.5)*step
      place(d,step-1,23,37,'#933e31',6)
      place(d,Math.min(18,step*.64),15,6,'#da7851',43)
     }
    }
    if(i!==(south?3:2)){section(14,r-14);continue}
    const half=south?47:69
    section(14,r/2-half-15);section(r/2+half+15,r-14)
    for(const sign of [-1,1]){
     const d=r/2+sign*half
     place(d,32,33,59,'#5b3231',6)
     place(d,25,25,10,'#ff8842',65)
    }
   }
  }
  this.outpost=layer('Enemy outpost')
  enemyCamp(0,-1340,158,true,'#c59065')
  block(-95,-1360,6,6,154,'#5d4036',6)
  block(-61,-1360,70,3,48,'#c33427',106)
  finish(this.outpost)
  this.scorch=layer('Burnt ground')
  face(ring(0,-1340,175,1),'#634b39')
  for(let i=0;i<24;i++){
   const a=i*2.4,r=85+(i%6)*14
   block(r*Math.cos(a),-1340+r*Math.sin(a),19+i%4*5,18,10+i%5*4,i%2?'#54463b':'#865545',1,3,a)
  }
  finish(this.scorch)
  this.logs=layer('Salvaged timber')
  for(const [v,h] of [[-7,0],[7,0],[0,13]]){
   block(0,v,68,14,14,'#995126',h,2)
   for(const d of [-1,1])block(d*34,v,3,13,13,'#ffc879',h+.4,2)
  }
  for(const d of [-18,18])block(d,0,4,26,28,'#654329')
  finish(this.logs)
  this.stones=layer('Salvaged stone')
  for(const [x,y,h] of [[-12,0,0],[12,0,0],[0,0,16]]){
   block(x,y,24,28,17,'#646978',h,5)
   block(x,y,21,25,5,'#bdc4ca',h+14,5)
  }
  finish(this.stones)
  this.weapons=layer('Recovered rifles')
  for(const y of [-7,7]){
   block(-25,y,24,10,13,'#97522a',0,2)
   block(0,y,32,9,12,'#343e48',4,2)
   block(26,y,27,6,6,'#1e2930',9)
   block(6,y,10,9,12,'#242a2d',-5)
   block(-4,y,14,6,5,'#637381',17)
  }
  finish(this.weapons)
  this.stronghold=layer('Northwest stockade')
  // Outpost lies on the negative u axis, up and left of the friendly camp.
  enemyCamp(prisonU,prisonV,222,false,'#bd8958')
  block(-1380,-252,7,7,180,'#573833',6)
  block(-1334,-252,91,4,53,'#bf3429',133)
  block(-1338,-248,27,3,20,'#ffda9d',152)
  for(let i=0;i<12;i++){
   const u=-1030+i*53,v=-130-i*14
   block(u,v,66,162,0,i%2?'#b18b53':'#b99059',-2+i*.025,17)
   block(u,v,25,6,0,'#e7c287',-1)
  }
  for(const [a,b] of [[-1530,-374],[-1480,160],[-1330,216],[-1065,216],[-925,53],[-920,-480],[-742,15],[-650,-536]])pine(a,b,.85)
  finish(this.stronghold)
  this.bindings=layer('Captive bindings')
  // Temporary captive rig. The ropes and post are independent of the actor.
  block(-1250,12,21,23,106,'#694131',6,3)
  for(const h of [31,41,51])block(-1230,12,41,45,6,'#e8ac56',h,6)
  block(-1208,12,9,11,11,'#a8672c',36)
  finish(this.bindings)
  this.north=layer('Northern watch')
  const roadAngle=Math.atan2(prisonV,prisonU)
  const roadLength=Math.hypot(northU-prisonU,northV-prisonV)-380
  block(2*prisonU,2*prisonV,roadLength,145,0,'#b68b55',-2,0,roadAngle)
  for(let j=0;j<36;j++){
   const d=(j-17.5)*roadLength/36
   block(2*prisonU+d*Math.cos(roadAngle),2*prisonV+d*Math.sin(roadAngle),27,6,0,'#e5bf7d',-1,0,roadAngle)
  }
  enemyCamp(northU,northV,225,false,'#a87a4b')
  for(const d of [-1,1]){
   for(let j=0;j<4;j++)pine(northU-220+j*165,northV+d*(260+30*Math.sin(j)),.92)
  }
  finish(this.north)


 }
 private stones!:Node
 private weapons!:Node
 private bindings!:Node
 private north!:Node
 private stronghold!:Node
 private reinforcement!:Node
 private newPad!:Node
 private outpost!:Node
 private scorch!:Node
 private logs!:Node
 private lastBeat=-1
 private storyNode=0
 aftermath(c:Campaign,dt:number,sound:(kind:string)=>void){
  if(!this.city)this.cityMesh()
  this.resizeCamp(1,1)
  this.armory.active=this.keep.active=this.worksite.active=false
  this.city!.active=true;this.dt=dt;this.used.clear()
  const n=c.n,t=c.time
  const clamp=(v:number)=>Math.max(0,Math.min(1,v))
  const smooth=(v:number)=>{const a=clamp(v);return a*a*(3-2*a)}
  const point=(u:number,v:number):[number,number]=>[(u-v)*Math.SQRT1_2,(u+v)*.5]
  const first=this.storyNode!==n
  if(first){this.lastBeat=-1;this.storyNode=n}
  const chase=n===9?clamp((t-.5)/5.2):1
  const blast=n===9?t-6.05:10
  const progress=n<11?0:n===11?t:8
  const take=clamp(progress/1.25),back=clamp((progress-1.9)/5.1)
  const carrier=-1050-158*take+1220*back
  const center=n===9?-1090*smooth(t/6)-215*smooth(t/1.2)*(1-smooth((t-1.4)/2.8)):n===10?-1090:n===11?carrier-40*(1-smooth(t/.45))-12*smooth((t-7)/.85):0
  const focus=n===11?smooth(t/.6)*(1-smooth((t-7)/.85)):0
  const raid=n===15?t:n===16?11.5+t:0
  const pan=smooth((raid-1.25)/1.85)*(1-smooth((raid-6.45)/3.7))
  const scale=1.21-.17*pan-.21*(n===9?smooth(t/2):n===10?1:n===11?1-smooth((t-7)/.85):0)-.32*focus
  const k=Math.sin(38*Math.PI/180)
  const [cx,cy]=point(-1145*pan,center-130*pan)
  const shake=blast>=0?Math.exp(-4*blast)*12:0
  this.camera.orthoHeight=640/45*scale
  this.camera.node.setRotationFromEuler(-38,0,0)
  this.camera.node.setPosition((cx+shake*Math.sin(t*79))/45,42.426*k,cy/31.8198+42.426*Math.cos(38*Math.PI/180))
  const screen=(u:number,v:number)=>{
   const [x,y]=point(u,v)
   return [360+(x-cx-shake*Math.sin(t*79))/scale,640+(y-cy)*1.41421356*k/scale]
  }
  this.door!.setPosition(0,-1.1*(n===9?smooth(t/.45):1-smooth((progress-6.4)/.5)),0)
  this.put('HQ',...point(177,-28),1.32,45,.19)
  this.put('RifleCamp',...point(-175,-154),1.31,45,.18)
  this.reinforcement.active=c.built>=3
  this.reinforcement.setPosition(0,n===13?(smooth(t/.85)-1)*1.6:0,0)
  this.newPad.active=c.built>=4
  if(c.built>=4){
   const p=n===15?smooth(t/.9):1
   this.put('RifleCamp',...point(-175,18),1.24,45,.18-2.9*(1-p))
  }
  if(first&&(n===13||n===15))c.tone(610)
  if(first&&n===16)c.tone(225)
  this.outpost.active=blast<.13;this.scorch.active=!this.outpost.active
  if(this.outpost.active){
   this.put('HQ',...point(0,-1340),1.94,45,.15)
   this.put('Turret',...point(90,-1285),.72,-45,.15)
  }else this.put('Ruins',...point(0,-1340),1.6,45,.08)
  this.north.active=false;this.bindings.active=n>=15;this.bindings.setPosition(0,0,0)
  this.stronghold.active=n>=15
  if(n>=15){
   this.put('HQ',...point(-1330,-133),1.73,-45,.17)
   this.put('Turret',...point(-1197,-246),.84,50,.17)
   this.put('HeroA',...point(-1230,12),1.04*UNIT_SCALE,42,.17,'Captive')
   for(let j=0;j<12;j++){
    const col=j%3,row=Math.floor(j/3)
    const gather=smooth((raid-2.45-.095*j)/1.55)
    const march=clamp((raid-5.47-row*.13)/5.25)
    const u=-1148+(-936-row*54+1148)*gather+492*march
    const v=-130+(col-1)*(30+23*gather)-168*march+Math.sin(j*8)*4
    const walking=gather>0&&gather<1||march>0&&march<1
    this.actor(...point(u,v),1,walking,false,c,march>0?62:45)
   }
  }

  this.stones.active=this.weapons.active=false
  this.logs.active=n===10||n===11||n===12
  const lift=smooth((progress-1.32)/.46)-smooth((progress-7)/.42)
  const [lx,ly]=point(0,progress<1.32?-1185:carrier+23)
  this.logs.setPosition(lx/45,.04+.49*lift,ly/31.8198)
  const flashes:number[][]=[]
  // Five aimed shots, followed by covering fire at the outpost.
  const shots=[1.05,1.94,2.83,3.72,4.61,5.12,5.48,5.84]
  const beat=shots.filter(at=>at<=t).length-1
  const shooter=[1,0,2,3,4,0,2,5][beat]
  const firing=n===9&&beat>=0&&t-shots[beat]<.2&&blast<0
  const fleeing=(i:number,time:number)=>point([-57,0,57,-35,32][i],-430-i*29-time*128)
  if(n===9){
   if(t<shots[0])this.lastBeat=-1
   // Release the last pool slot first so surviving runners keep their poses.
   for(let i=4;i>=0;i--){
    const age=t-shots[i]
    if(age<0)this.actor(...fleeing(i,t),1,true,false,c,135)
    else if(age<1.52){
     const [x,y]=fleeing(i,shots[i]+.18*(1-Math.exp(-age*6)))
     const size=1-smooth((age-1.17)/.35)
     this.put('Zombie_Story',x,y,1.04*UNIT_SCALE*size,135,.02,'FallApart',age*30)
    }
   }
  }
  let officer=[0,0]
  for(let i=0;i<6;i++){
   const leader=i===5,runner=i===0
   const lane=[0,-53,53,-45,45,0][i]+[0,0,0,-22,25,66][i]*smooth((progress-3.35)/1.2)
   const start=[-266,-207,-207,-118,-118,-40][i]
   const end=[-1050,-1010,-1010,-932,-932,-859][i]
   const home=[12,-256,-256,-151,-151,4][i]
   const retreat=clamp(progress/4.55)
   const v=runner&&n>=11?carrier:start+(end-start)*chase+(home-end)*retreat
   const move=n===9&&chase>0&&chase<1||n===11&&(runner?t<1.25||t>=1.9&&t<7:t<4.55)
   const heading=n>=15&&raid>7&&i===1?-132:runner&&n>=11&&progress>1.3||!runner&&n===11&&t<4.55?-45:135
   const [x,y]=point(lane,v)
   if(leader)officer=screen(lane,v)
   if(runner&&n>=11){
    this.put('Foot',x,y,1.05*UNIT_SCALE)
    this.put('Infantry_Story',x,y,1.04*UNIT_SCALE,heading,.02,lift>.05?'Carry':move?'PanicRun':'Idle')
   }else this.actor(x,y,leader?2:0,move&&!(firing&&shooter===i),true,c,heading,firing&&shooter===i)
   if(firing&&beat!==this.lastBeat&&i===shooter){
    const [tx,ty]=beat<5?fleeing(beat,shots[beat]):point(0,-1340)
    this.fx.emit(x,y,tx,ty);this.fx.emit(tx,ty)
    sound?.(leader?'officer':'rifle')
    this.lastBeat=beat
   }
  }
  if(n===9&&blast>=0&&this.lastBeat!==999){
   this.lastBeat=999;sound?.('blast')
   for(let i=0;i<7;i++)this.fx.emit(...point(Math.sin(i*2.4)*91,-1340+Math.cos(i*2.4)*73),undefined,undefined,2)
  }
  if(n===9&&blast>=0)for(let i=0;i<8;i++){
   const age=(blast-i*.074)/.94
   if(age>=0&&age<1){
    const [x,y]=screen(Math.sin(i*2.4)*76,-1340+Math.cos(i*2.4)*65)
    flashes.push([x,y-34-age*52,age,1.85-i*.09])
   }
  }
  this.end()
  return {hero:screen(-1230,12),sentry:screen(-53,-256),officer,flashes,wall:screen(0,349),site:screen(-175,18),gate:screen(0,-349)}
 }

 private vegetation!:Node
 private courtyard!:Node
 private resizeCamp(r:number,h:number){
  this.vegetation.setScale(r,1,r)
  for(const layer of [this.courtyard,this.reinforcement,this.door!])layer.setScale(r,h,r)
 }
 private armory!:Node
 private keep!:Node
 private worksite!:Node
 rifleReveal(a:number,dt:number){
  if(this.city)this.city.active=false
  this.used.clear();this.dt=dt
  const ease=(x:number)=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
  this.camera.clearColor=new Color(159,225,145,255)
  this.camera.orthoHeight=640/45
  this.camera.node.setRotationFromEuler(-5,0,0)
  this.camera.node.setPosition(0,40*Math.tan(5*Math.PI/180),40)
  if(a>.54){
   const grow=ease((a-.54)/.55),jump=ease((a-.94)/.54)-ease((a-1.65)/.8)
   const size=.1+3.18*grow+.98*jump
   const yaw=-80+180*ease((a-.66)/.5)+360*ease((a-1.13)/.82)-490*ease((a-1.94)/.72)
   const y=-1.45+.18*grow+.05*jump+.045*Math.sin(a*5)
   this.put('Rifleman',0,0,size,yaw,y,'Aim')
  }
  this.end()
 }

 home(c:Campaign,dt:number){
  this.camera.clearColor=new Color(89,98,71,255)
  if(!this.city)this.cityMesh()
  this.city!.active=true;this.used.clear();this.dt=dt
  for(const node of [this.logs,this.stones,this.weapons,this.bindings,this.outpost,this.scorch,this.north,this.stronghold])node.active=false
  this.newPad.active=this.reinforcement.active=true
  this.reinforcement.setPosition(0,0,0);this.door!.setPosition(0,0,0)
  this.keep.active=c.castleLevel===2;this.armory.active=c.barracksLevel===2
  this.worksite.active=c.panel==='building'
  const hq=c.buildingTarget==='castle'
  const point=(u:number,v:number):[number,number]=>[(u-v)*Math.SQRT1_2,(u+v)*.5]
  const castle=point(177,-28),camp=point(-175,-154)
  const target=hq?castle:camp
  this.worksite.setPosition(target[0]/45,0,target[1]/31.8198)
  const smooth=(t:number)=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
  const age=c.panel==='gift'?0:c.panel==='celebrate'?c.time-c.finishedAt:20
  const reveal=smooth((age-1.95)/.38),box=age<1.95
  const expand=c.castleLevel===2?smooth((age-4.6)/1.38):0
  const radius=1+(1.16*Math.SQRT2-1)*expand
  this.resizeCamp(radius,1-.98*(smooth((age-3.35)/1.08)-smooth((age-4.95)/1.23))*(hq?1:0))
  this.keep.active=c.castleLevel===2&&!box
  this.armory.active=c.barracksLevel===2&&(hq||!box)
  const rise=reveal*(1+.16*Math.sin(Math.PI*reveal))
  this.keep.setScale(1,Math.max(.01,rise),1)
  this.armory.setScale(1,hq?1:Math.max(.01,rise),1)
  const zoomOut=hq?smooth((age-2.3)/1.02)-smooth((age-9)/1.32):0
  const f=c.panel==='celebrate'?c.focus*(1-smooth((age-2.26)/.84)):c.focus
  const anchor=f>0?castle:camp
  const ox=anchor[0]*Math.abs(f),oy=(anchor[1]-36)*Math.abs(f)
  const scale=1.07+.28*Math.max(0,1-c.time/1.1)**2-.24*Math.abs(f)+.30*expand+1.03*zoomOut,k=Math.sin(38*Math.PI/180)
  this.camera.orthoHeight=640/45*scale
  this.camera.node.setRotationFromEuler(-38,0,0)
  this.camera.node.setPosition(ox/45,42.426*k,oy/31.8198+42.426*Math.cos(38*Math.PI/180))
  if(!hq||!box)this.put('HQ',...castle,1.32,45,.19)
  if(hq||!box)this.put('RifleCamp',...camp,1.31,45,.18)
  this.put('RifleCamp',...point(-175,18),1.24,45,.18)
  this.put('HeroA',...point(5,6),1.13*UNIT_SCALE,20,.02,'Idle')
  this.actor(...point(68,53),2,false,false,c,-110)
  for(let i=0;i<3;i++)this.actor(...point(-55+i*67,144),0,false,true,c,165)
  this.end()
  const screen=([x,y]:number[])=>[360+(x-ox)/scale,640+(y-oy)*Math.SQRT2*k/scale]
  return {castle:screen(castle),barracks:screen(camp),walls:Array.from({length:6},(_,i)=>screen(point(403*radius*Math.cos(i*Math.PI/3),403*radius*Math.sin(i*Math.PI/3))))}
 }

 rescueScene(c:Campaign,dt:number){
  if(!this.city)this.cityMesh()
  this.city!.active=true;this.used.clear();this.dt=dt
  const n=c.n,t=c.time,a=n===17?c.rescue:6
  const ease=(x:number)=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
  const pan=n===17?ease(t/1.15):1,close=ease((a-2)/2.3),north=n===24?1-ease(t/3.6):n===22?ease(t/3.6):n>22?1:0
  const point=(u:number,v:number):[number,number]=>[(u-v)*Math.SQRT1_2,(u+v)*.5]
  const back=n===24?1-north:0
  const scale=1.16+.17*back-.37*pan-.19*close+.19*north+.14*Math.sin(Math.PI*north)
  const shake=a>=0?Math.exp(-5*a)*18:0
  const [cx,cy]=point(-930-340*pan+86*close-58*back+(northU+57+1184)*north,-216+116*pan+51*close-75*back+(northV+2+49)*north)
  const k=Math.sin(38*Math.PI/180)
  this.camera.orthoHeight=640/45*scale
  this.camera.node.setRotationFromEuler(-38,0,0)
  this.camera.node.setPosition((cx+shake*Math.sin(a*84))/45,42.426*k,(cy+shake*Math.cos(a*63))/31.8198+42.426*Math.cos(38*Math.PI/180))
  const screen=(u:number,v:number)=>{
   const [x,y]=point(u,v)
   return [360+(x-cx)/scale,640+(y-cy)*Math.SQRT2*k/scale]
  }
  this.logs.active=this.stones.active=this.weapons.active=n===24
  this.outpost.active=this.scorch.active=false
  this.stronghold.active=true;this.bindings.active=a<4.72;this.north.active=n>=22
  this.bindings.setPosition(0,-3*ease((a-4.42)/.3),0)
  const ruined=a>=.15
  this.put(ruined?'Ruins':'HQ',...point(-1330,-133),ruined?1.58:1.73,-45,.17)
  if(!ruined)this.put('Turret',...point(-1197,-246),.84,50,.17)
  const freed=ease((a-4.72)/.94),u=-1230-8*freed,v=12-43*freed
  this.put('HeroA',...point(u,v),1.04*UNIT_SCALE,42+20*freed,.17+.095*Math.abs(Math.sin(freed*Math.PI*2)),a<4.72?'Captive':freed<1?'Run':'Idle')
  const squad=[[-1146,-88],[-1198,-14],[-1200,-169],[-1134,-164]]
  for(let i=0;i<squad.length;i++){
   const run=ease((a-1.68-i*.15)/2.23)
   const x=-800+i*54+(squad[i][0]+800-i*54)*run+(i===1?61*freed:0)
   const y=-186+i*19+(squad[i][1]+186-i*19)*run+(i===1?21*freed:0)
   if(n===24&&i>0){
    const [gx,gy]=[[-1320,-14],[-1390,-191],[-1190,-256]][i-1]
    const age=t-3.6-(i-1)*.4
    const go=ease(age/1.52),lift=ease((age-1.52)/.48),returning=ease((age-2.14)/1.98)
    const px=x+(gx+23-x)*go,py=y+(gy+17-y)*go
    const sx=px+([-1184,-1306,-1158][i-1]-px)*returning,sy=py+([-2,-119,-207][i-1]-py)*returning
    const [xx,yy]=point(sx,sy)
    const heading=Math.atan2(gx-gy-x+y,gx+gy-x-y)*180/Math.PI
    const yaw=heading+(6-heading)*ease((age-1.77)/.45)
    const walking=go>0&&go<1||returning>0&&returning<1
    const crouch=Math.sin(Math.PI*lift)
    this.put('Foot',xx,yy,1.05*UNIT_SCALE)
    this.put('Infantry_Story',xx,yy,1.04*UNIT_SCALE,yaw,.17-.19*crouch,lift>.1?'Carry':walking?'PanicRun':'Idle',lift>.1&&!walking?0:-1)
    const item=[this.logs,this.stones,this.weapons][i-1]
    const [ox,oy]=point(gx,gy)
    const rad=yaw*Math.PI/180
    item.setPosition((ox+(xx+22*Math.sin(rad)-ox)*lift)/45,.18+.56*lift+.05*Math.sin(returning*31)*lift,(oy+(yy+16*Math.cos(rad)-oy)*lift)/31.8198)
    continue
   }
   const facing=run<1?-57:Math.atan2((u-v)-(x-y),(u+v)-(x+y))*180/Math.PI
   this.actor(...point(x,y),i===0?2:0,run>0&&run<1||i===1&&freed>0&&freed<1,false,c,facing)
  }
  // World-anchored cloud deck. Cull outside the camera, never inside the travel corridor.
  const prison=point(prisonU,prisonV),fort=point(northU,northV)
  const dx=360*scale+290,dy=(640*scale+260)/(k*Math.SQRT2)
  for(let j=Math.floor((cy-dy)/112);j<=Math.ceil((cy+dy)/112);j++){
   for(let i=Math.floor((cx-dx)/180);i<=Math.ceil((cx+dx)/180);i++){
    const seed=i*13+j*37
    const x=i*180+(j&1)*90+16*Math.sin(seed)
    const y=j*112+12*Math.cos(seed*3)
    const distance=Math.min(Math.hypot(x-prison[0],(y-prison[1])*Math.SQRT2),
     Math.hypot(x-fort[0],(y-fort[1])*Math.SQRT2))
    if(distance<463)continue
    const size=Math.min(3.55+.53*Math.sin(seed*7),(distance-280)/65)
    const height=4.5+.52*Math.cos(seed)+.14*Math.sin(seed+(n===22?t:0))
    this.put('FogBrick',x,y+height*31.8198/Math.tan(38*Math.PI/180),size,seed*60,height)
   }
  }
  if(n>=22){
   this.put('HQ',...point(northU-70,northV-30),1.74,-45,.18)
   this.put('Turret',...point(northU+30,northV-128),.93,45,.18)
   this.put('Supply',...point(northU-50,northV+117),1,38,.18)
   for(let j=0;j<8;j++){
    const march=n===22?ease((t-3.3-j*.19)/1.6):1
    this.actor(...point(northU+10+115*march-52*Math.floor(j/4),northV-48+43*(j%4)),1,march>0&&march<1,false,c,45)
   }
  }
  this.end()
  return {base:screen(-1330,-133),hero:screen(u,v),officer:screen(-1146,-88),guard:screen(northU+125,northV-48)}
 }


 private lastVolley=[-1,-1,-1]
 private lastStrike=[-1,-1,-1]
 innerCamp(c:Campaign,dt:number,sound?:(kind:'officer'|'rifle'|'impact')=>void){
  if(!this.city)this.cityMesh()
  this.city!.active=true;this.resizeCamp(1,1)
  for(const part of [this.reinforcement,this.newPad,this.outpost,this.scorch,this.logs,this.stronghold,this.bindings,this.north,this.stones,this.weapons])part.active=false
  this.door!.setPosition(0,(c.gate-1)*1.08,0)
  this.dt=dt;this.used.clear()
  const t=c.introTime,rad=38*Math.PI/180,k=Math.sin(rad)
  // Dolly across the road, let the squad run through frame, then lead it to the gate.
  const smooth=(v:number)=>{const q=Math.max(0,Math.min(1,v));return q*q*(3-2*q)}
  const reveal=smooth(t/1.34),track=smooth((t-2.13)/3.66),settle=smooth((t-5.52)/2.46)
  const x=-535+158*reveal+549*track+188*settle
  const y=1420-217*reveal-377*track-181*settle
  this.camera.orthoHeight=640/45*(1.49-.13*reveal-.18*track+.03*settle)
  const zoom=640/45/this.camera.orthoHeight
  const anchors:number[][]=[]
  this.camera.node.setRotationFromEuler(-38,0,0)
  this.camera.node.setPosition((360-x)/45,42.426*k,(640-y)/(45*k)+42.426*Math.cos(rad))
  const point=(a:number,b:number):[number,number]=>[(a-b)*.70710678,(a+b)*.5]
  this.put('RifleCamp',...point(-175,-154),1.31,45,.18)
  this.put('HQ',...point(177,-28),1.32,45,.19)
  for(const side of [-1,1])for(const v of [-440,-740,-1140])this.put('Reinforced',...point(side*143,v),.85,-45,-.035)
  const lane=[0,-46,46,-22]
  const time=c.campTime
  const flashes:number[][]=[]
  if(time<1){this.lastVolley.fill(-1);this.lastStrike.fill(-1)}
  for(let i=0;i<4;i++){
   const arrival=5.3+i*.48
   if(i===3&&t>=2.55){
    const age=t-2.55
    this.put('Infantry_Story',...point(-22,-349+(2.55-arrival)*151+36*(1-Math.exp(-age*4))),1.04*UNIT_SCALE,-45,-.04,'FallApart',age*24)
    continue
   }
   const deployed=i<3&&time>=[7.64,6.4,6.93][i]
   const pose=deployed?c.deployment(i):null
   const progress=Math.max(0,(t-arrival)/2.34)
   const a=pose?pose.u:i===0?126*progress:lane[i]
   const b=pose?pose.v:-349+(t-arrival)*(i===0&&t>arrival?442/2.34:151)
   const [px,py]=point(a,b)
   if(i<2)anchors.push([360+(x+px-360)*zoom,640+(y+py*45*k/31.8198-640)*zoom])
   const elapsed=pose?time-pose.fireAt:-1
   const phase=elapsed%.93,shot=Math.floor(elapsed/.93)*2+(phase>=.17?1:0)
   const shooting=elapsed>=0&&phase<.32
   this.actor(px,py,i===0?2:0,pose?pose.moving:true,!!pose?.armed,c,pose?pose.yaw:i===0&&progress?-29:-45,shooting)
   if(pose&&elapsed>=0&&this.lastVolley[i]!==shot){
    this.lastVolley[i]=shot
    const [tx,ty]=point(pose.target,-399)
    this.fx.emit(px,py,tx,ty)
    sound?.(i===0?'officer':'rifle')
   }
   if(pose&&elapsed>=.1){
    const age=elapsed-.1
    const second=age%.93>=.17
    const hitId=Math.floor(age/.93)*2+(second?1:0)
    const [tx,ty]=point(pose.target,-399)
    if(this.lastStrike[i]!==hitId){
     this.lastStrike[i]=hitId
     this.fx.emit(tx,ty)
     sound?.('impact')
    }
    const life=(age%.93-(second?.17:0))/.2
    if(life<1)flashes.push([360+(x+tx-360)*zoom,640+(y+ty*45*k/31.8198-31-640)*zoom,life,hitId])
   }
  }
  for(const m of c.swarm){
   const d=Math.max(0,7.83-t)*151
   this.actor(...point((m.id%2?1:-1)*27,-399-63*Math.floor(m.id/2)-d),1,m.moving,false,c,-45)
  }
  this.end()
  return {officer:anchors[0],soldier:anchors[1],zoom,flashes}
 }

 private groundMaterials=new Map<string,Material>()
 private groundQuad=utils.createMesh({positions:[-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5],uvs:[0,0,1,0,1,1,0,1],indices:[0,2,1,0,3,2]})
 // Depth-tested horizontal decals. Compensate for camera pitch in the Z axis.
 groundMark(id:string,x:number,y:number,width:number,offset:number){
  const material=this.groundMaterials.get(id)
  if(!material)return
  const key='TileInk'
  let list=this.pool.get(key)
  if(!list){list=[];this.pool.set(key,list)}
  const i=this.used.get(key)||0
  this.used.set(key,i+1)
  if(!list[i]){
   const node=new Node(key)
   this.root.addChild(node)
   node.addComponent(MeshRenderer).mesh=this.groundQuad
   list.push({node,clip:'',timer:0,fade:0})
  }
  const item=list[i],node=item.node
  if(item.clip!==id){node.getComponent(MeshRenderer)!.setMaterial(material,0);item.clip=id}
  node.active=true
  node.setPosition(x/45,.024,y/31.8198+offset/this.depth)
  node.setScale(width/45,1,width/this.depth)
 }
 frameMap(x:number,y:number,battle:boolean){
  if(this.city)this.city.active=false
  const pitch=battle?this.battlePitch:45
  const rad=pitch*Math.PI/180
  const eye=this.camera.node
  eye.setRotationFromEuler(-pitch,0,0)
  eye.setPosition((360-x)/45,42.4264*Math.sin(rad),(640-y)/(45*Math.sin(rad))+42.4264*Math.cos(rad))
 }
 begin(x:number,y:number,c:Campaign){
  this.buildingScale=c.fight?this.battleScale:1
  this.camera.orthoHeight=640/45
  this.used.clear()
  this.frameMap(x,y,!!c.fight)
  this.put('Valley',0,0)
  const cells=[[0,0],...c.owned.map(i=>[c.plots[i][0],c.plots[i][1]])]

  if(c.fight||c.n>=17)for(const [a,b] of c.path)if(!cells.some(([x,y])=>x===a*96&&Math.abs(y+b*39.19)<1))cells.push([a*96,-b*39.19])
  for(const [a,b] of cells)this.put('Sand',a,b)
  if(c.fight&&c.target.length&&c.slide<=0)this.put('Sand',c.target[0]*96,-c.target[1]*39.19)
  const border=new Set<string>()
  for(const [a,b] of cells)for(let i=0;i<6;i++){
   const t=i*Math.PI/3,dx=96*Math.sin(t)/.8660254,dy=78.38*Math.cos(t)
   if(cells.some(([u,v])=>Math.abs(u-a-dx)<2&&Math.abs(v-b-dy)<2))continue
   const q=Math.round((a+dx)/96),r=Math.round((b+dy)/39.19)
   const key=q+','+r
   if(!border.has(key)){
    if(!(c.fight&&c.target[0]===q&&c.target[1]===-r))this.put('Earth',q*96,r*39.19)
    border.add(key)
   }
   const gate=a===96&&b===-39.19&&i===3
   if(gate&&c.gate===0)continue
   this.put('Reinforced',a+dx/2,b+dy/2,1,i*60,gate?(c.gate-1)*.47:c.built>=3?.08:0)
  }
 }
 put(key:string,x:number,y:number,s=1,yaw=0,lift=0,clip='',frame=-1){
  let arr=this.pool.get(key)
  if(!arr){arr=[];this.pool.set(key,arr)}
  const i=this.used.get(key)||0;this.used.set(key,i+1)
  if(!arr[i]){
   const node=instantiate(this.templates.get(key)!)
   this.root.addChild(node)
   const anim=node.getComponent(SkeletalAnimation)||node.getComponent(Animation)||node.getComponentInChildren(Animation)
   if(anim instanceof SkeletalAnimation)anim.useBakedAnimation=false
   const turn=key==='Turret'?node.getChildByPath('Base/Yaw')||undefined:undefined
   arr.push({node,clip:'',timer:0,fade:0,turn})
  }
  const a=arr[i];if(!a.node.active)a.clip="";a.node.active=true;a.node.setPosition(x/45,lift,y/31.8198)
  // Imported Base rotates Blender Z into world Y.
  if(a.turn)a.turn.setRotationFromEuler(0,0,yaw)
  a.node.setRotationFromEuler(0,a.turn?0:yaw,0);a.node.setScale(s,s,s)
  // Keep each variant's bind offsets. The original pose tracks contain absolute translations.
  if(key==='HeroA'||key==='ZombieMini'||key==='ZombieBrute'){
   if(!a.rest){
    a.rest=[]
    const collect=(n:Node)=>{
     if(n.name==='HeroWeapon')a.weapon=n
     if(/^(Torso|Head|Arm[.][LR]|Leg[.][LR])$/.test(n.name))a.rest!.push({joint:n,rotation:n.rotation.clone()})
     for(const child of n.children)collect(child)
    }
    collect(a.node)
    a.timer=i*.137
   }
   const hero=key==='HeroA',small=key==='ZombieMini',walk=clip==='ZombieChase'||clip==='Run'
   if(a.weapon)a.weapon.active=clip!=='Captive'
   a.timer+=this.dt*(walk?(hero?13:small?10:5.3):2.6)
   const step=Math.sin(a.timer),side=Math.cos(a.timer)
   for(const {joint,rotation} of a.rest){
    const sign=joint.name.endsWith('.L')?1:-1
    let pitch=0,turn=0
    if(hero){
     // Keep the weapon on the right hand and move each leg as a rigid assembly.
     if(joint.name.startsWith('Leg'))pitch=walk?sign*step*19:0
     if(joint.name==='Arm.L')pitch=walk?-step*14:step*2
     if(joint.name==='Arm.R')pitch=walk?step*4:step*.8
     if(joint.name==='Torso')pitch=walk?4:step*.8
     if(joint.name==='Head'){turn=side*4;pitch=clip==='Captive'?7+step*2:step*1.5}
    }else if(joint.name.startsWith('Leg'))pitch=walk?sign*step*(small?32:21):0
    else if(joint.name.startsWith('Arm'))pitch=walk?-(small?18:24)-sign*step*13:-4+step*3
    else if(joint.name==='Torso'){pitch=walk?(small?7:2):step*1.4;turn=side*(walk?4:1)}
    else if(joint.name==='Head'){pitch=-3+step*2;turn=side*5}
    Quat.fromEuler(this.qa,pitch,turn,0)
    Quat.multiply(this.qb,this.qa,rotation)
    joint.setRotation(this.qb)
   }
  }
  const frames=clip==='FallApart'?poses.Infantry_Story.FallApart:clip==='Carry'?poses.Rifleman.Run:key==='Officer_Story'&&(clip==='Aim'||clip==='Fire'||clip==='Run')?poses.Rifleman[clip]:poses[key]?.[clip]
  if(frames){
   if(!a.joints){
    a.joints=[]
    const visit=(n:Node,inRig:boolean)=>{
     const rig=inRig||n.name==='Pelvis'
     if(rig&&frames[n.name])a.joints!.push(n)
     for(const child of n.children)visit(child,rig)
    }
    visit(a.node,false)
   }
   if(a.clip!==clip){
    a.timer=clip==='Fire'?0:(i*.137)% .5
    a.fade=a.clip ? .085 : 0
    a.clip=clip
   }
   const t=frame>=0?Math.min(frame,frames.Pelvis.length-1.001):a.timer*24*(clip==='Fire'?3.5:1),mix=t%1
   const blend=a.fade>0?Math.min(1,this.dt/a.fade):1
   for(const joint of a.joints){
    const track=clip==='Carry'&&/^(Arm|Hand)/.test(joint.name)?poses.Rifleman.Aim[joint.name]:frames[joint.name],j=Math.floor(t)%(track.length-1),p=track[j],q=track[j+1]
    this.qa.set(p[0],p[1],p[2],p[3]);this.qb.set(q[0],q[1],q[2],q[3])
    Quat.slerp(this.qa,this.qa,this.qb,mix)
    if(blend<1)Quat.slerp(this.qa,joint.rotation,this.qa,blend)
    joint.setRotation(this.qa)
    this.pos.set(p[4]+(q[4]-p[4])*mix,p[5]+(q[5]-p[5])*mix,p[6]+(q[6]-p[6])*mix)
    if(blend<1)Vec3.lerp(this.pos,joint.position,this.pos,blend)
    joint.setPosition(this.pos)
   }
   a.timer+=this.dt*(key==='Zombie_Story'&&clip==='ZombieChase'&&this.used.has('Arena')?.45:1);a.fade-=this.dt
  }
  return a.node
 }
 end(){for(const [key,list] of this.pool)for(let i=this.used.get(key)||0;i<list.length;i++)list[i].node.active=false}
 // Turn the hex around its centre. Switch to the reverse mesh edge-on.
 flipTile(x:number,y:number,progress:number,earth:boolean){
  const t=Math.max(0,Math.min(1,progress))
  const angle=180*(.5-.5*Math.cos(Math.PI*t))
  const rise=1.46*Math.sin(angle*Math.PI/180)
  const tile=this.put(angle<90&&earth?'Earth':'Sand',x,y,1,0,.005+rise)
  tile.setRotationFromEuler(0,0,angle<90?angle:angle-180)
 }
 defense(kind:number,x:number,y:number,yaw:number,lift:number){
  // One tile is 2.844 world units across. Leave room for the rotating barrels.
  return this.put(['HQ','Supply','RifleCamp','Turret'][kind],x,y,[.84,.81,.73,.61][kind]*this.buildingScale,yaw,lift)
 }
 building(x:number,y:number,type:number){
  const ground=type===4?0:.014
  if(type===1||type===5){this.defense(type===1?2:3,x,y,0,ground);return}
  if(type===6){this.put('Charge',x,y,.95,0,ground);return}
  this.put(type===2?'Supply':'HQ',x,y,(type===4?1.42:.94)*this.buildingScale,type===4?170:0,ground)

  if(type===3)for(let i=-1;i<=1;i++)this.put('Launcher',x+i*16*this.buildingScale,y,.66*this.buildingScale,90,ground+1.57*this.buildingScale)
  if(type===4)this.put('Zombie_Story',x-44,y+61,.94*UNIT_SCALE,5,ground,'Idle')
 }
 actor(x:number,y:number,z:number,moving:boolean,armed:boolean,c:Campaign,heading?:number,shoot?:boolean,enemyModel="Zombie_Story",size=1){
  const foe=z===1,off=z===2||z===4,gun=armed&&!off&&!foe&&z!==3
  const model=foe?enemyModel:off?'Officer_Story':gun?'Rifleman':z===3?'HeroA':'Infantry_Story'
  const clip=z===3?(moving?'Run':'Idle'):off&&armed?(moving?'Run':shoot?'Fire':'Aim'):foe?(moving?'ZombieChase':'Idle'):gun?(moving?'Run':shoot?'Fire':'Aim'):moving?'PanicRun':c.n===21?'Celebrate':'Idle'
  const yaw=foe||c.n===1?-17:gun||c.fight||c.n===11&&c.time<3?163:12
  if(off&&armed)this.put('FieldRifle',x,y,1.04*UNIT_SCALE,heading??yaw,.02)
  this.put('Foot',x+3,y+2,1.05*UNIT_SCALE*size)
  this.put(model,x,y,1.04*UNIT_SCALE,heading??yaw,.02,clip)
 }
}




