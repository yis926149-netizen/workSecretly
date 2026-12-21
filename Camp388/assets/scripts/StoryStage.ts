import {Color,Node,Vec3} from 'cc'
import {Campaign,UNIT_SCALE} from './Campaign'
import {Stage} from './Stage'

const prisonU=-1260,prisonV=-130
const northU=3*prisonU,northV=3*prisonV

export class StoryStage extends Stage {
 private campBackground:Color
 constructor(parent:Node){
  super(parent,['HeroA','Infantry_Story'],true)
  this.campBackground=this.camera.clearColor.clone()
  this.bindCamp()
 }
 // Inner camp axes run along the two diagonal walls. Coordinates in design pixels.
 private city!:Node
 private door!:Node
 private castle!:Node
 private barracks!:Node
 private extra!:Node
 private approach!:Node
 private garrison!:Node
 private squad:Node[]=[]
 private secondSite!:Node
 private prisonHQ!:Node
 private prisonGun!:Node
 private prisonRuins!:Node
 // Animated offsets are relative to the saved transforms. Never accumulate
 // the preceding frame's gate height, construction lift or courtyard expansion.
 private restPositions=new Map<Node,Vec3>()
 private restScales=new Map<Node,Vec3>()
 private offset(node:Node,x:number,y:number,z:number){
  if(!this.restPositions.has(node))this.restPositions.set(node,node.position.clone())
  const p=this.restPositions.get(node)!
  node.setPosition(p.x+x,p.y+y,p.z+z)
 }
 private stretch(node:Node,x:number,y:number,z:number){
  if(!this.restScales.has(node))this.restScales.set(node,node.scale.clone())
  const s=this.restScales.get(node)!
  node.setScale(s.x*x,s.y*y,s.z*z)
 }
 private bindCamp(){
  this.city=this.root.getChildByName('Inner camp')!
  this.city.active=false
  const layer=(path:string)=>this.city.getChildByPath(path)!
  this.vegetation=layer('Outer vegetation')
  this.courtyard=layer('Expandable courtyard')
  this.door=layer('Sliding gate')
  this.reinforcement=layer('Studded wall')
  this.castle=layer('Headquarters')
  this.keep=layer('Headquarters/Headquarters II')
  this.barracks=layer('Rifle barracks')
  this.armory=layer('Rifle barracks/Rifle barracks II')
  this.secondSite=layer('Second site')
  this.newPad=layer('Second site/Second rifle camp')
  this.extra=layer('Second site/Second rifle camp/Lift')
  this.worksite=layer('Construction barriers')
  this.approach=layer('Approach defenses')
  this.garrison=layer('Garrison')
  this.squad=['Officer','Guard L','Guard R','Pursuer 0','Pursuer 1','Pursuer 2','Pursuer 3'].map(id=>this.garrison.getChildByName(id)!)
  // Seed the same per-model pools used by every chapter. Keep the authored
  // formation anchors in place, but let the animation system move the models.
  for(const anchor of this.squad){
   for(const model of [...anchor.children]){
    const key=model.name
    if(!this.pool.has(key))this.pool.set(key,[])
    model.active=false
    model.setParent(this.root)
    this.pool.get(key)!.push(this.prepare(model,key))
   }
  }
  this.outpost=layer('Enemy outpost')
  this.scorch=layer('Burnt ground')
  this.stronghold=layer('Northwest stockade')
  this.prisonHQ=layer('Northwest stockade/Enemy HQ')
  this.prisonGun=layer('Northwest stockade/Turret')
  this.prisonRuins=layer('Northwest stockade/Ruins')
  this.bindings=layer('Captive bindings')
  this.north=layer('Northern watch')
  this.logs=layer('Salvaged timber')
  this.stones=layer('Salvaged stone')
  this.weapons=layer('Recovered rifles')
 }
 private showCamp(intro=false,home=false){
  this.city.active=true
  this.approach.active=this.garrison.active=intro
  if(home)return
  this.castle.getChildByName('Model')!.active=true
  this.barracks.getChildByName('Model')!.active=true
  this.armory.active=this.keep.active=this.worksite.active=false
  if(intro)this.offset(this.extra,0,0,0)
 }
 private site(n:Node):[number,number]{
  const p=this.city.inverseTransformPoint(this.pos,n.worldPosition)
  return [p.x*45,p.z*31.8198]
 }
 private siteUV(n:Node):[number,number]{
  const [x,y]=this.site(n)
  return [y+x*Math.SQRT1_2,y-x*Math.SQRT1_2]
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
  this.showCamp()
  this.resizeCamp(1,1)
  this.dt=dt;this.used.clear()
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
  this.offset(this.door,0,-1.1*(n===9?smooth(t/.45):1-smooth((progress-6.4)/.5)),0)
  this.reinforcement.active=c.built>=3
  this.offset(this.reinforcement,0,n===13?(smooth(t/.85)-1)*1.6:0,0)
  this.newPad.active=c.built>=4
  if(c.built>=4){
   const p=n===15?smooth(t/.9):1
   this.offset(this.extra,0,-2.9*(1-p),0)
  }
  if(first&&(n===13||n===15))c.tone(610)
  if(first&&n===16)c.tone(225)
  this.outpost.active=blast<.13;this.scorch.active=!this.outpost.active
  this.north.active=false;this.bindings.active=n>=15;this.offset(this.bindings,0,0,0)
  this.stronghold.active=n>=15
  if(n>=15){
   this.prisonHQ.active=this.prisonGun.active=true;this.prisonRuins.active=false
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
  this.offset(this.logs,lx/45,.04+.49*lift,ly/31.8198)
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
  return {hero:screen(-1230,12),sentry:screen(-53,-256),officer,flashes,wall:screen(0,349),site:screen(...this.siteUV(this.secondSite)),gate:screen(0,-349)}
 }

 private vegetation!:Node
 private courtyard!:Node
 private resizeCamp(r:number,h:number){
  this.stretch(this.vegetation,r,1,r)
  for(const layer of [this.courtyard,this.reinforcement,this.door])this.stretch(layer,r,h,r)
 }
 private armory!:Node
 private keep!:Node
 private worksite!:Node
 rifleReveal(a:number,dt:number){
  this.city.active=false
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
  this.camera.clearColor=this.campBackground
  this.showCamp(false,true)
  this.offset(this.extra,0,0,0)
  this.used.clear();this.dt=dt
  for(const node of [this.logs,this.stones,this.weapons,this.bindings,this.outpost,this.scorch,this.north,this.stronghold])node.active=false
  this.newPad.active=this.reinforcement.active=true
  this.offset(this.reinforcement,0,0,0);this.offset(this.door,0,0,0)
  this.worksite.active=c.panel==='building'
  const hq=c.buildingTarget==='castle'
  const point=(u:number,v:number):[number,number]=>[(u-v)*Math.SQRT1_2,(u+v)*.5]
  const castle=this.site(this.castle),camp=this.site(this.barracks)
  const target=hq?castle:camp
  this.offset(this.worksite,target[0]/45,0,target[1]/31.8198)
  const smooth=(t:number)=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
  const age=c.panel==='gift'?0:c.panel==='celebrate'?c.time-c.finishedAt:20
  const reveal=smooth((age-1.95)/.38),box=age<1.95
  const expand=c.castleLevel===2?smooth((age-4.6)/1.38):0
  const radius=1+(1.16*Math.SQRT2-1)*expand
  this.resizeCamp(radius,1-.98*(smooth((age-3.35)/1.08)-smooth((age-4.95)/1.23))*(hq?1:0))
  this.keep.active=c.castleLevel===2&&!box
  this.armory.active=c.barracksLevel===2&&(hq||!box)
  const rise=reveal*(1+.16*Math.sin(Math.PI*reveal))
  this.stretch(this.keep,1,Math.max(.01,rise),1)
  this.stretch(this.armory,1,hq?1:Math.max(.01,rise),1)
  const zoomOut=hq?smooth((age-2.3)/1.02)-smooth((age-9)/1.32):0
  const f=c.panel==='celebrate'?c.focus*(1-smooth((age-2.26)/.84)):c.focus
  const anchor=f>0?castle:camp
  const ox=anchor[0]*Math.abs(f),oy=(anchor[1]-36)*Math.abs(f)
  const scale=1.07+.28*Math.max(0,1-c.time/1.1)**2-.24*Math.abs(f)+.30*expand+1.03*zoomOut,k=Math.sin(38*Math.PI/180)
  this.camera.orthoHeight=640/45*scale
  this.camera.node.setRotationFromEuler(-38,0,0)
  this.camera.node.setPosition(ox/45,42.426*k,oy/31.8198+42.426*Math.cos(38*Math.PI/180))
  this.castle.getChildByName('Model')!.active=!hq||!box
  this.barracks.getChildByName('Model')!.active=hq||!box
  this.put('HeroA',...point(5,6),1.13*UNIT_SCALE,20,.02,'Idle')
  this.actor(...point(68,53),2,false,false,c,-110)
  for(let i=0;i<3;i++)this.actor(...point(-55+i*67,144),0,false,true,c,165)
  this.end()
  const screen=([x,y]:number[])=>[360+(x-ox)/scale,640+(y-oy)*Math.SQRT2*k/scale]
  return {castle:screen(castle),barracks:screen(camp),walls:Array.from({length:6},(_,i)=>screen(point(403*radius*Math.cos(i*Math.PI/3),403*radius*Math.sin(i*Math.PI/3))))}
 }

 rescueScene(c:Campaign,dt:number){
  this.showCamp()
  this.used.clear();this.dt=dt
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
  this.offset(this.bindings,0,-3*ease((a-4.42)/.3),0)
  const ruined=a>=.15
  this.prisonHQ.active=this.prisonGun.active=!ruined;this.prisonRuins.active=ruined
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
    this.offset(item,(ox+(xx+22*Math.sin(rad)-ox)*lift)/45,.18+.56*lift+.05*Math.sin(returning*31)*lift,(oy+(yy+16*Math.cos(rad)-oy)*lift)/31.8198)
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
  this.showCamp(true)
  this.resizeCamp(1,1)
  for(const part of [this.reinforcement,this.newPad,this.outpost,this.scorch,this.logs,this.stronghold,this.bindings,this.north,this.stones,this.weapons])part.active=false
  this.offset(this.door,0,(c.gate-1)*1.08,0)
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
  const lane=[0,-46,46,-22]
  const formationU=[-16,-55,55],formationV=[-91,-253,-253]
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
   // The saved formation is the end pose. Animate relative to each edited
   // anchor, keeping the speech bubbles, rifle and foot shadow together.
   const [dx,dy]=i<3?point(a-formationU[i],b-formationV[i]):point(a,b)
   const [ax,ay]=i<3?this.site(this.squad[i]):[0,0]
   const px=ax+dx,py=ay+dy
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
   const [x,y]=this.site(this.squad[3+m.id])
   this.actor(x+d*Math.SQRT1_2,y-d*.5,1,m.moving,false,c,-45)
  }
  this.end()
  return {officer:anchors[0],soldier:anchors[1],zoom,flashes}
 }

 // These legacy map states (N-05 through N-08) are skipped in the current
 // campaign. Keep their renderer available without preloading unused art.
 private legacyMap=false
 begin(x:number,y:number,c:Campaign){
  if(!this.legacyMap){
   this.legacyMap=true
   this.loadModels(['Valley','Reinforced','Earth','Sand','Supply','Turret','HQ','RifleCamp','Charge','Launcher','Ruins'])
  }
  if(!this.ready)return
  this.city.active=false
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
 building(x:number,y:number,type:number){
  if(!this.ready)return
  const ground=type===4?0:.014
  if(type===1||type===5){this.defense(type===1?2:3,x,y,0,ground);return}
  if(type===6){this.put('Charge',x,y,.95,0,ground);return}
  this.put(type===2?'Supply':'HQ',x,y,(type===4?1.42:.94)*this.buildingScale,type===4?170:0,ground)

  if(type===3)for(let i=-1;i<=1;i++)this.put('Launcher',x+i*16*this.buildingScale,y,.66*this.buildingScale,90,ground+1.57*this.buildingScale)
  if(type===4)this.put('Zombie_Story',x-44,y+61,.94*UNIT_SCALE,5,ground,'Idle')
 }
}
