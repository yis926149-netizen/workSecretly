import {Color,Material,MeshRenderer,Node,Texture2D,utils} from 'cc'
import type {Campaign} from './Campaign'
import {Stage} from './Stage'

export class BattleStage extends Stage {
 constructor(parent:Node){
  super(parent,['Sand','Earth','Reinforced','Supply','RifleCamp','Turret','ZombieMini','ZombieBrute'],false)
  for(const key of ['Defense','Assault'])this.root.getChildByName(key)!.active=false
  for(const id of ['Supply','Barracks','Turret','Mystery','50','60','80','25']){
   this.load('BattleHUD/ground'+id+'/texture',Texture2D,tex=>{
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
 }
 destroy(){
  for(const material of this.groundMaterials.values())material.destroy()
  this.groundMaterials.clear()
  this.groundQuad.destroy()
  super.destroy()
 }
 private field?:Node
 private starter=new Map<string,Node>()
 private offsets=new Map<string,{x:number,y:number}>()
 get fieldActive(){return !!this.field}
 leaveField(){
  if(!this.field)return
  this.field.active=false
  this.field=undefined
  this.starter.clear()
  this.offsets.clear()
 }
 enterField(f:Campaign['level']){
  const name=f.assault?'Assault':'Defense'
  if(this.field?.name===name)return
  this.leaveField()
  this.field=this.root.getChildByName(name)!
  this.field.active=true
  const level=this.field.getChildByName(f.assault?'Level02':'Level01')!
  const bind=(tile:Node,q:number,r:number)=>{
   // Measure the edited centre in the same plane as pooled models. Keep all
   // simulation distances, neighbour checks and training times in First intact.
   const pos=this.root.inverseTransformPoint(this.pos,tile.worldPosition)
   const x=(pos.x*45-q*96)/110.85125,y=pos.z*31.8198/78.38-r-q/2
   if(Math.abs(x)+Math.abs(y)>1e-5)this.offsets.set(q+','+r,{x,y})
  }
  for(const group of ['Starter','Expansion']){
   for(const tile of level.getChildByName(group)!.children){
    const match=/^Tile (-?\d+),(-?\d+)$/.exec(tile.name)
    if(!match)continue
    if(group==='Starter')this.starter.set(match[1]+','+match[2],tile)
    bind(tile,+match[1],+match[2])
   }
  }
  if(f.assault)bind(level.getChildByName('Enemy Base')!,0,f.base.y)
 }
 starterTile(q:number,r:number){return this.starter.get(q+','+r)}
 fieldPoint(p:{x:number,y:number}){
  if(!this.offsets.size)return p
  // The centres form a triangular lattice. Interpolate edits over each triangle
  // so troops, tracers and damage bars move continuously across tile boundaries.
  const u=p.x*2/Math.sqrt(3),v=p.y-u/2
  const q=Math.floor(u),r=Math.floor(v),a=u-q,b=v-r
  const near=this.offsets.get((a+b<1?q:q+1)+','+(a+b<1?r:r+1))
  const right=this.offsets.get((q+1)+','+r),left=this.offsets.get(q+','+(r+1))
  if(!near&&!right&&!left)return p
  const k=Math.abs(1-a-b),i=Math.min(a,1-b),j=Math.min(b,1-a)
  return {
   x:p.x+k*(near?.x||0)+i*(right?.x||0)+j*(left?.x||0),
   y:p.y+k*(near?.y||0)+i*(right?.y||0)+j*(left?.y||0)
  }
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
}
