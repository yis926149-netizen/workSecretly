import {CombatFX} from './BrickFX'
import {poses} from './Poses'
import {Asset,Camera,Node,resources,Prefab,EffectAsset,instantiate,SkeletalAnimation,Animation,Quat,Vec3} from 'cc'
import type {Constructor} from 'cc'
import {Campaign,UNIT_SCALE} from './Campaign'

type Item={node:Node,clip:string,joints?:Node[],timer:number,fade:number,turn?:Node,weapon?:Node,rest?:{joint:Node,rotation:Quat}[]}

// Shared camera, animated actors and resources owned by one scene instance.
export abstract class Stage {
 readonly root:Node
 readonly fx:CombatFX
 readonly camera:Camera
 dt=0;qa=new Quat();qb=new Quat();pos=new Vec3()
 buildingScale=1
 readonly battleScale=.7
 ready=false
 status="正在加载 3D 场景"
 failed=false
 private released=false
 private assets:Asset[]=[]
 private templates=new Map<string,Prefab>()
 protected pool=new Map<string,Item[]>()
 used=new Map<string,number>()
 protected constructor(parent:Node,models:string[],rifleShots:boolean){
  this.root=parent.getChildByName('Hex Valley')!
  this.camera=this.root.getChildByName('Field Camera')!.getComponent(Camera)!
  this.fx=new CombatFX(this.root)
  this.load('FX/BrickCombat',EffectAsset,e=>this.fx.effect=e)
  this.load('FX/ZombieHit',Prefab,p=>this.fx.templates[1]=p)
  if(rifleShots)this.load('FX/RifleShot',Prefab,p=>this.fx.templates[0]=p)
  this.loadModels(['FieldRifle','FogBrick','Foot','Officer_Story','Zombie_Story','Rifleman',...models])
 }
 // Scene-linked prefab dependencies may already be in the bundle. Hold one
 // reference per request until scene teardown, including late async callbacks.
 protected load<T extends Asset>(path:string,type:Constructor<T>,accept:(asset:T)=>void,required=false){
  const done=(err:Error|null,asset:T)=>{
   if(err||!asset){
    if(this.released)return
    if(required){
     this.failed=true
     this.status='资源加载失败 · '+path+' · 请刷新重试'
    }
    console.error(path,err)
    return
   }
   asset.addRef()
   if(this.released||!this.root.isValid){asset.decRef();return}
   this.assets.push(asset)
   accept(asset)
  }
  const cached=resources.get(path,type)
  if(cached)done(null,cached)
  else resources.load(path,type,done)
 }
 protected loadModels(keys:string[]){
  this.ready=false
  const total=this.templates.size+keys.length
  for(const k of keys)this.load('Art/'+k+'/'+k,Prefab,p=>{
   this.templates.set(k,p)
   if(!this.failed)this.status="正在加载 3D 场景 "+this.templates.size+" / "+total
   if(this.templates.size===total){this.ready=true;console.log('Camp art ready')}
  },true)
 }
 destroy(){
  this.released=true
  this.ready=false
  this.templates.clear()
  this.pool.clear()
  for(const asset of this.assets)asset.decRef()
  this.assets.length=0
 }
 get fieldActive(){return false}
 // Stage inputs retain their original 45-degree map units.
 readonly battlePitch=60
 readonly depth=45*Math.sin(this.battlePitch*Math.PI/180)
 readonly elevation=45*Math.cos(this.battlePitch*Math.PI/180)
 readonly projection=this.depth/31.8198
 frameMap(x:number,y:number,battle:boolean){
  const pitch=battle?this.battlePitch:45
  const rad=pitch*Math.PI/180
  const eye=this.camera.node
  eye.setRotationFromEuler(-pitch,0,0)
  eye.setPosition((360-x)/45,42.4264*Math.sin(rad),(640-y)/(45*Math.sin(rad))+42.4264*Math.cos(rad))
 }
 protected prepare(node:Node,key:string):Item{
  const anim=node.getComponent(SkeletalAnimation)||node.getComponent(Animation)||node.getComponentInChildren(Animation)
  if(anim instanceof SkeletalAnimation)anim.useBakedAnimation=false
  const turn=key==='Turret'?node.getChildByPath('Base/Yaw')||undefined:undefined
  return {node,clip:'',timer:0,fade:0,turn}
 }
 put(key:string,x:number,y:number,s=1,yaw=0,lift=0,clip='',frame=-1){
  let arr=this.pool.get(key)
  if(!arr){arr=[];this.pool.set(key,arr)}
  const i=this.used.get(key)||0;this.used.set(key,i+1)
  if(!arr[i]){
   const node=instantiate(this.templates.get(key)!)
   this.root.addChild(node)
   arr.push(this.prepare(node,key))
  }
  const a=arr[i]
  if(!a.node.active)a.clip="";a.node.active=true;a.node.setPosition(x/45,lift,y/31.8198)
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
   a.timer+=this.dt*(key==='Zombie_Story'&&clip==='ZombieChase'&&this.fieldActive ? .45 : 1);a.fade-=this.dt
  }
  return a.node
 }
 end(){for(const [key,list] of this.pool)for(let i=this.used.get(key)||0;i<list.length;i++)list[i].node.active=false}
 // Turn the hex around its centre. Switch to the reverse mesh edge-on.
 flipTile(x:number,y:number,progress:number,earth:boolean){
  if(!this.ready)return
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
