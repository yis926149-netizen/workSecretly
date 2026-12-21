import {_decorator,Component,Node,MeshRenderer,Material,EffectAsset,resources,utils,primitives,Vec4,Mesh,Prefab,instantiate} from 'cc'
const {ccclass,property}=_decorator
let cube:Mesh
@ccclass('BrickFX')
export class BrickFX extends Component{
 @property impact=false
 age=0
 length=2
 power=0
 seed=0
 pieces:Node[]=[]
 mats:Material[]=[]
 play(x:number,z:number,dx=0,dz=0,power=0){
  this.power=power
  this.age=0
  this.seed=Math.random()*6.28
  this.node.active=true
  const distance=Math.hypot(dx,dz)
  const muzzle=Math.min(1.155,distance*.65)
  this.length=distance-muzzle
  this.node.setPosition(x+dx*muzzle/(distance||1),this.impact?.855:.945,z+dz*muzzle/(distance||1))
  this.node.setRotationFromEuler(0,Math.atan2(dx,dz)*180/Math.PI,0)
  this.update(0)
 }
 start(){
  if(this.pieces.length)return
  resources.load('FX/BrickCombat',EffectAsset,(err,e)=>{
   if(err||!this.isValid||this.pieces.length)return
   this.init(e)
   this.age=0
  })
 }
 init(effect:EffectAsset){
  if(!cube)cube=utils.createMesh(primitives.box())
  for(let i=0;i<(this.impact?7:2);i++){
   const n=new Node(this.impact?'Chip':i?'Tracer':'Flash')
   this.node.addChild(n)
   const r=n.addComponent(MeshRenderer)
   r.mesh=cube
   const mode=this.impact?2:i
   if(!this.mats[mode]){
    const m=new Material();m.initialize({effectAsset:effect});this.mats[mode]=m
   }
   r.setMaterial(this.mats[mode],0)
   this.pieces.push(n)
  }
 }
 onDestroy(){this.mats.forEach(m=>m.destroy())}
 update(dt:number){
  if(!this.pieces.length)return
  const a=this.age+=dt
  if(a>=(this.impact?.58:.1)){this.node.active=false;return}
  if(this.impact){
   this.mats[2].setProperty('fxParams',new Vec4(2,a/.58,.45+.28*Math.sin(this.seed),0))
   this.pieces.forEach((n,i)=>{
    n.active=i<(this.power===2?7:this.power===1?5:3)
    if(!n.active)return
    const angle=this.seed+i*2.4, speed=(1.1+i*.22)*(this.power===2?1.25:.75), v=1.45+(i*5%7)*.31
    const size=(.075+.026*(i%4))*(this.power===2?1.28:.9),land=(v+Math.sqrt(v*v+22*(.57-size/2)))/11
    const t=Math.min(a,land),r=t*speed
    n.setPosition(Math.cos(angle)*r,t*v-5.5*t*t,Math.sin(angle)*r)
    n.setScale(size,size,size)
    n.setRotationFromEuler(360*t/land,angle*57,180*t/land)
   })
  }else{
   const [flash,ray]=this.pieces
   flash.active=a<.095
   flash.setWorldRotationFromEuler(-45,45,0)
   const w=.77-a*3
   flash.setScale(w,w,.012)
   this.mats[0].setProperty('fxParams',new Vec4(0,Math.min(1,a/.095),0,0))
   this.mats[1].setProperty('fxParams',new Vec4(1,0,0,0))
   const end=this.length*(.12+.88*a*10),len=Math.min(end,1.05)
   ray.setPosition(0,0,end-len/2);ray.setScale(.045,.045,len)
  }
 }
}
export class CombatFX{
 pools:BrickFX[][]=[[],[]]
 templates:Prefab[]=[]
 effect:EffectAsset
 constructor(public root:Node){
  resources.load('FX/BrickCombat',EffectAsset,(e,v)=>{if(e)console.error(e);else this.effect=v})
  ;['RifleShot','ZombieHit'].forEach((key,i)=>resources.load('FX/'+key,Prefab,(e,v)=>{if(e)console.error(e);else this.templates[i]=v}))
 }
 emit(x:number,y:number,u?:number,v?:number,power=0){
  const i=u===undefined?1:0,list=this.pools[i]
  if(!this.effect||!this.templates[i])return
  let fx=list.find(f=>!f.node.active)
  if(!fx){
   if(list.length>=16)return
   const n=instantiate(this.templates[i]);this.root.addChild(n)
   fx=n.getComponent(BrickFX)!;fx.init(this.effect);list.push(fx)
  }
  fx.play(x/45,y/31.8198,i?0:(u!-x)/45,i?0:(v!-y)/31.8198,power)
 }
}
