import {Color, Label, Node, Sprite, UIOpacity, UITransform} from 'cc'
import type {First} from './First'
import {contains,hit} from './Overlays'

// Geometry, artwork and static labels belong to Battle.scene. Only the currently
// displayed page, live values and teaching highlights change while playing.
export class BattleHUD {
 readonly root:Node
 private items=new Map<string,Node>()
 private plates:{opacity:UIOpacity,base:number}[]=[]
 private clockColor:Color
 private urgent=new Color().fromHEX('#b52c18')

 constructor(private ui:Node){
  this.root=ui.getChildByName('BattleHUD')!
  this.root.active=false
  const visit=(n:Node)=>{
   this.items.set(n.name,n)
   for(const child of n.children)visit(child)
  }
  visit(this.root)
  for(const plate of this.item('Top').children){
   const opacity=plate.getComponent(UIOpacity)
   if(opacity)this.plates.push({opacity,base:opacity.opacity})
  }
  this.clockColor=this.label('timeText').color.clone()
 }
 private item(name:string){
  const n=this.items.get(name)
  if(!n)throw new Error('Missing BattleHUD node: '+name)
  return n
 }
 private label(name:string){return this.item(name).getComponent(Label)!}
 private fill(name:string,value:number){
  const bar=this.item(name).getComponent(Sprite)!
  const range=Math.min(1,Math.max(0,value))
  if(bar.fillRange!==range)bar.fillRange=range
 }
 private show(page:'Combat'|'confirmExit'){
  this.item('Combat').active=page==='Combat'
  this.item('confirmExit').active=page==='confirmExit'
  this.root.active=true
 }

 // Editable hit areas inherit the position, scale and rotation of their plate.
 hit(name:string,fn:()=>void){return hit(this.ui,this.item(name),fn)}
 contains(name:string,x:number,y:number){return contains(this.ui,this.item(name),x,y)}
 supplyFocus(){
  const r=this.item('supplyFocus').getComponent(UITransform)!.getBoundingBoxToWorld()
  const p=this.ui.worldPosition
  return [360+r.x-p.x,640+p.y-r.y-r.height,r.width,r.height]
 }
 confirmExit(){
  this.show('confirmExit')
  return true
 }
 draw(f:First,speed:number){
  this.show('Combat')
  const second=f.assault,free=!f.teaching&&!f.locked
  this.item('defenseTitle').active=!second
  this.item('assaultTitle').active=second
  this.label('level').string=second?'02':'01'
  this.label('stock').string=String(f.stock)
  this.label('rate').string='+'+f.rate+'/s'
  this.item('foe').active=!second
  this.item('enemy').active=second
  const percent=second?f.base.hp/f.base.max:f.kills/f.total
  this.fill('targetValue',percent)
  this.label('count').string=second?'敌营 '+Math.ceil(percent*100)+'%':f.kills+' / '+f.total
  const sec=second?Math.floor(f.frame/30):Math.max(0,90-Math.floor(f.frame/30))
  const time=this.label('timeText')
  time.string=[Math.floor(sec/60),sec%60].map(v=>String(v).padStart(2,'0')).join(':')
  time.color=!second&&sec<=10?this.urgent:this.clockColor
  this.label('troopCount').string=String(f.soldiers)+(second?'':' / 5')

  this.item('castle').active=free
  this.item('speed').active=free
  this.item('incoming').active=free&&f.preparing
  const elapsed=f.frame-(second?0:450)
  this.item('battleStart').active=free&&!f.preparing&&elapsed>=0&&elapsed<36
  if(free){
   this.fill('hpFlat',f.hq.hp/f.hq.max)
   this.label('hpText').string=f.hq.hp+' / '+f.hq.max
   this.label('multiplier').string='×'+speed
   if(f.preparing){
    this.label('seconds').string=String(f.countdown)
    this.fill('timerFill',(450-f.frame)/450)
   }
  }
  for(const {opacity,base} of this.plates){
   const focus=f.teaching&&f.lesson===1&&opacity.node.name==='supply'
   opacity.opacity=free||focus?base:Math.round(base*125/255)
  }
  return true
 }
}
