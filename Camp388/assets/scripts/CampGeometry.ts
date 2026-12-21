// Geometry shared by the editor and the player. Group stable surfaces by colour.
type Batch={positions:number[],indices:number[]}
const prisonU=-1260,prisonV=-130,northU=3*prisonU,northV=3*prisonV
export function campGeometry(){
  const layers=new Map<string,Map<string,Batch>>()
  const batches=new Map<string,{positions:number[],indices:number[]}>()
  const face=(pts:number[][],color:string)=>{
   if(!batches.has(color))batches.set(color,{positions:[],indices:[]})
   const b=batches.get(color)!,i=b.positions.length/3
   for(const [u,v,h] of pts)b.positions.push((u-v)/63.63961,h/45,(u+v)/63.63961)
   for(let j=1;j<pts.length-1;j++)b.indices.push(i,i+j+1,i+j)
  }
  const finish=(name:string)=>{
   layers.set(name,new Map(batches))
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
  finish('Grassland')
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
  finish('Outer vegetation')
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
  finish('Approach road')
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
  finish('Expandable courtyard')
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
  finish('Barracks pad')
  pad(177,-28,77,.19*45-.36)
  finish('Castle pad')
  block(-175,18,86,86,0,'#96baa3',.7,15)
  block(-175,18,57,19,0,'#ffffff',1);block(-175,18,19,57,0,'#ffffff',1.1)
  finish('Vacant site')
  block(152,240,122,113,0,'#ffeb96',.45,9)
  block(152,240,106,97,0,'#d7b67e',.8,5)
  for(const x of [129,211])block(x,145,12,18,26,post)
  block(170,145,114,28,8,'#fffdf0',26,4)
  finish('Training yard')
  block(0,-349,147,15,40,post)
  for(let j=-3;j<=3;j++)block(j*20,-340,15,4,27,'#8c9e76',6)
  for(let i=-3;i<=3;i++)block(i*20,-349,16,19,5,i%2?light:wall,40)
  finish('Sliding gate')
  // Separate batches let the story reveal the new pad and raise the masonry.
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
   finish(hq?'Headquarters II':'Rifle barracks II')
  }

  for(let j=0;j<6;j++){
   const a=j*Math.PI/3
   for(let i=-3;i<=3;i++){
    block(78*Math.cos(a)-12*i*Math.sin(a),78*Math.sin(a)+12*i*Math.cos(a),12,12,27,i%2?'#ffcc36':'#303a38',6,1,a)
   }
   block(90*Math.cos(a+.524),90*Math.sin(a+.524),10,10,68,'#694b2d',6,2)
  }
  finish('Construction barriers')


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
  finish('Studded wall')

  pad(-175,18,84,.18*45-.36)
  finish('Second rifle camp')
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

  enemyCamp(0,-1340,158,true,'#c59065')
  block(-95,-1360,6,6,154,'#5d4036',6)
  block(-61,-1360,70,3,48,'#c33427',106)
  finish('Enemy outpost')

  face(ring(0,-1340,175,1),'#634b39')
  for(let i=0;i<24;i++){
   const a=i*2.4,r=85+(i%6)*14
   block(r*Math.cos(a),-1340+r*Math.sin(a),19+i%4*5,18,10+i%5*4,i%2?'#54463b':'#865545',1,3,a)
  }
  finish('Burnt ground')

  for(const [v,h] of [[-7,0],[7,0],[0,13]]){
   block(0,v,68,14,14,'#995126',h,2)
   for(const d of [-1,1])block(d*34,v,3,13,13,'#ffc879',h+.4,2)
  }
  for(const d of [-18,18])block(d,0,4,26,28,'#654329')
  finish('Salvaged timber')

  for(const [x,y,h] of [[-12,0,0],[12,0,0],[0,0,16]]){
   block(x,y,24,28,17,'#646978',h,5)
   block(x,y,21,25,5,'#bdc4ca',h+14,5)
  }
  finish('Salvaged stone')

  for(const y of [-7,7]){
   block(-25,y,24,10,13,'#97522a',0,2)
   block(0,y,32,9,12,'#343e48',4,2)
   block(26,y,27,6,6,'#1e2930',9)
   block(6,y,10,9,12,'#242a2d',-5)
   block(-4,y,14,6,5,'#637381',17)
  }
  finish('Recovered rifles')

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
  finish('Northwest stockade')

  // Temporary captive rig. The ropes and post are independent of the actor.
  block(-1250,12,21,23,106,'#694131',6,3)
  for(const h of [31,41,51])block(-1230,12,41,45,6,'#e8ac56',h,6)
  block(-1208,12,9,11,11,'#a8672c',36)
  finish('Captive bindings')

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
  finish('Northern watch')
  return layers
}
