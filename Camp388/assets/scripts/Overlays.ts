import {Label,Node,UITransform,Vec3} from 'cc'

// The HUD and story overlays use the same design coordinates as Board.tap.
// Test in the target's own space, including rotation and non-uniform scaling.
export function contains(ui:Node,target:Node,x:number,y:number,padX=0,padY=0,dy=0){
 const tr=target.getComponent(UITransform)!
 const world=ui.getComponent(UITransform)!.convertToWorldSpaceAR(new Vec3(x-360,640-y,0))
 const p=tr.convertToNodeSpaceAR(world)
 return Math.abs(p.x+(tr.anchorX-.5)*tr.width)<=tr.width/2+padX&&
        Math.abs(p.y+(tr.anchorY-.5)*tr.height+dy)<=tr.height/2+padY
}
export function hit(ui:Node,target:Node,fn:()=>void,padX=0,padY=0,dy=0){
 const tr=target.getComponent(UITransform)!
 const local=new Vec3((.5-tr.anchorX)*tr.width,(.5-tr.anchorY)*tr.height-dy,0)
 const p=ui.getComponent(UITransform)!.convertToNodeSpaceAR(tr.convertToWorldSpaceAR(local))
 return [360+p.x,640-p.y,tr.width+padX*2,tr.height+padY*2,fn,false,
  (x:number,y:number)=>contains(ui,target,x,y,padX,padY,dy)]
}

// Scene nodes own the layout. Gameplay supplies only the current state, moving
// targets, text reveal and animation offsets, in 720 × 1280 design pixels.
export class Overlays{
 private root:Node
 private showing=new Set<Node>()
 private visible=new Set<Node>()
 private rest=new Map<Node,Vec3>()
 private baseScales=new Map<Node,Vec3>()
 private lines=new Map<Label,string>()
 constructor(private ui:Node){
  this.root=ui.getChildByName('Overlays')!
  this.root.active=true
  for(const child of this.root.children)child.active=false
  // Only Story.scene has the return-to-camp panels.
  const home=this.root.getChildByName('Home')
  if(home){
   for(const child of home.children)child.active=false
   for(const child of home.getChildByName('Mission')!.children)child.active=child.name==='Effects'
   for(const path of ['CastleLocked/Action','Alert','AlertClaim'])home.getChildByPath(path+'/Pointer')!.active=false
  }
  for(const l of this.node('Dialogue/Pages').getComponentsInChildren(Label))this.lines.set(l,l.string)
 }
 private node(path:string){return this.root.getChildByPath(path)!}
 private move(n:Node,x:number,y:number){
  if(!this.rest.has(n))this.rest.set(n,n.position.clone())
  const p=this.rest.get(n)!
  if(n.position.x!==p.x+x||n.position.y!==p.y-y)n.setPosition(p.x+x,p.y-y,p.z)
 }
 private resize(n:Node,factor:number){
  if(!this.baseScales.has(n))this.baseScales.set(n,n.scale.clone())
  const scale=this.baseScales.get(n)!
  const x=scale.x*factor,y=scale.y*factor
  if(n.scale.x!==x||n.scale.y!==y)n.setScale(x,y,scale.z)
 }
 begin(){this.showing.clear()}
 end(){
  for(const child of this.visible)if(!this.showing.has(child))child.active=false
  const prev=this.visible
  this.visible=this.showing;this.showing=prev
 }
 show(path:string){
  const node=this.node(path)
  this.showing.add(node)
  node.active=true
  return node
 }
 private select(group:Node,id:string){
  for(const child of group.children)child.active=child.name===id
 }
 contains(path:string,x:number,y:number,padX=0,padY=0,dy=0){
  return contains(this.ui,this.node(path),x,y,padX,padY,dy)
 }
 hit(path:string,fn:()=>void,padX=0,padY=0,dy=0){
  return hit(this.ui,this.node(path),fn,padX,padY,dy)
 }
 marker(key:string,x:number,y:number,scale:number){
  const n=this.show(key)
  this.move(n,x-360,y-640)
  const icon=n.getChildByName('Icon')!
  this.move(icon,0,12*(scale-1))
  this.resize(icon,scale)
  return true
 }
 home(key:string,values:string[],dx:number,dy:number){
  this.show('Home')
  const plate=this.show('Home/'+key)
  this.move(plate,dx,dy)
  values.forEach((value,i)=>plate.getChildByName('Value'+i)!.getComponent(Label)!.string=value)
  return true
 }
 skip(y:number,next:()=>void){
  this.move(this.show('Skip'),0,y-93)
  return this.hit('Skip',next,(140-220*720/940)/2,(84-144*720/940)/2,-4)
 }
 pageLength(key:string){
  const page=this.node('Dialogue/Pages/'+key)
  return page.children.reduce((sum,node)=>sum+this.lines.get(node.getComponent(Label)!)!.length,0)
 }
 dialogue(role:string,name:string,size:number,key:string,letters:number,action:string,extra:string){
  this.show('Dialogue')
  const portraits=this.node('Dialogue/Portraits')
  this.select(portraits,role)
  if(role)this.resize(portraits.getChildByName(role)!.getChildByName('Scale')!,size/224)
  this.select(this.node('Dialogue/Names'),name)
  this.select(this.node('Dialogue/Actions'),action)
  const pages=this.node('Dialogue/Pages')
  this.select(pages,key)
  for(const [i,row] of pages.getChildByName(key)!.children.entries()){
   const label=row.getComponent(Label)!
   const line=i===1&&extra?extra:this.lines.get(label)!
   label.string=line.slice(0,Math.max(0,letters))
   letters-=line.length
  }
  return true
 }
 result(win:boolean,second:boolean,reinforced:boolean,dy:number,buttons:boolean,stats:string){
  const id=win?'Victory':'Defeat',root=this.show(id)
  this.move(root,0,dy-74)
  this.select(root.getChildByName('Titles')!,second?'Assault':'Defense')
  this.select(root.getChildByName('Messages')!,!win?'Lost':second?'Assault':reinforced?'Reinforced':'Defense')
  root.getChildByName('Stats')!.getComponent(Label)!.string=stats
  root.getChildByName('Buttons')!.active=buttons
  return true
 }
}
