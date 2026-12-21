import {Graphics, Node, Sprite, SpriteFrame, UITransform, Texture2D, resources, Label, Color, Layers, UIOpacity} from 'cc'
import type {First} from './First'

// Coordinates are measured from top left on the 720 x 1280 design canvas.
export class BattleHUD {
 private frames=new Map<string,SpriteFrame>()
 private items=new Map<string,Node>()
 private active=new Set<string>()
 root=new Node('BattleHUD')
 ready=false
 constructor(parent:Node){
  this.root.layer=Layers.Enum.UI_2D
  parent.addChild(this.root)
  this.root.addComponent(UITransform).setContentSize(720,1280)
  const names='exit title supply score counter troops castle fast crate zombie enemy clock helmet shield track green red badge campBar coin logs mission confirmExit incoming battleStart'.split(' ')
  for(const name of names)resources.load('BattleHUD/'+name+'/texture',Texture2D,(err,texture)=>{
   if(!this.root.isValid)return
   if(err){console.error(name,err);return}
   const frame=new SpriteFrame()
   frame.texture=texture
   this.frames.set(name,frame)
   this.ready=this.frames.size===names.length
  })
 }
 destroy(){for(const frame of this.frames.values())frame.destroy()}
 private part(id:string,x:number,y:number,w:number,h:number){
  let n=this.items.get(id)
  if(!n){
   n=new Node(id);n.layer=Layers.Enum.UI_2D;this.root.addChild(n)
   n.addComponent(UITransform);n.addComponent(UIOpacity)
   this.items.set(id,n)
  }
  this.active.add(id)
  n.active=true
  n.setPosition(x-360,640-y)
  n.getComponent(UITransform)!.setContentSize(w,h)
  return n
 }
 private layout(){
  this.active.clear()
  this.root.active=true
  const image=(id:string,key:string,x:number,y:number,w:number,h=w)=>{
   const n=this.part(id,x,y,w,h)
   const s=n.getComponent(Sprite)||n.addComponent(Sprite)
   s.sizeMode=Sprite.SizeMode.CUSTOM
   s.spriteFrame=this.frames.get(key)!
  }
  const text=(id:string,x:number,y:number,value:string,size:number,color='#40271b')=>{
   const n=this.part(id,x,y,size*(value.length+1),size+5)
   const l=n.getComponent(Label)||n.addComponent(Label)
   l.isBold=true;l.fontSize=size;l.lineHeight=size+4;l.color=new Color().fromHEX(color);l.string=value
  }
  const plate=(id:string,key:string,left:number,top:number,width:number)=>image(id,key,left+width/2,top+41,width+16,84)
  return {image,text,plate}
 }
 drawCamp(stage:number,gold:number,wood:number,troops:number,prompt:string){
  if(!this.ready)return false
  const {image,text,plate}=this.layout()
  plate('campBar','campBar',36,28,648)
  text('chapterNo',87,64,'N-'+String(stage).padStart(2,'0'),29,'#008fcc')
  text('campName',191,64,'内城 · 营地',21)
  const icons=['coin','logs','helmet']
  ;[gold,wood,troops].forEach((value,i)=>{
   const x=276+i*140
   image('icon'+i,icons[i],x+32,64,44)
   text('amount'+i,x+89,64,String(value),26)
  })
  if(prompt){
   image('objective','mission',360,1174,664,138)
   text('chapterName',134,1148,stage===3?'序章 · 撤离':'营地 · 任务',24,'#008fcc')
   text('objectiveText',360,1200,prompt,27,'#674629')
  }
  for(const [id,node] of this.items)node.active=this.active.has(id)
  return true
 }
 confirmExit(){
  if(!this.ready)return false
  const {image}=this.layout()
  image('confirmExit','confirmExit',360,620,540,331.25)
  for(const [id,node] of this.items)node.active=this.active.has(id)
  return true
 }
 draw(f:First,speed:number){
  if(!this.ready)return false
  const {image,text,plate}=this.layout()
  const second=f.assault,white='#fff9e7'
  // Shared 68px height and 16px gutters. Both rows run from x=36 to x=684.
  plate('exit','exit',36,28,72)
  plate('title','title',124,28,330)
  plate('supply','supply',470,28,214)
  plate('score','score',36,112,264)
  plate('time','counter',316,112,176)
  plate('troops','troops',508,112,176)
  text('close',72,62,'×',48,white)
  image('numberBg','badge',170,64,62,36)
  text('level',170,64,second?'02':'01',26,white)
  text('titleText',326,64,second?'突破包围':'营地防线',31)
  image('crate','crate',512,63,72)
  text('stock',606,53,String(f.stock),28)
  image('rateBg','badge',606,78,78,20)
  text('rate',606,78,'+'+f.rate+'/s',17,white)
  image('foe',second?'enemy':'zombie',72,147,second?64:78)
  const meter=(id:string,x:number,y:number,width:number,progress:number,fill:string)=>{
   image(id+'Bed','track',x+width/2,y,width+4,34)
   const w=Math.max(.01,width*Math.min(1,progress))
   image(id+'Value',fill,x+w/2,y,w,30)
  }
  const percent=second?f.base.hp/f.base.max:f.kills/f.total
  meter('target',110,148,174,percent,'red')
  text('count',197,148,second?'敌营 '+Math.ceil(percent*100)+'%':f.kills+' / '+f.total,22,white)
  image('clock','clock',348,148,64)
  const sec=second?Math.floor(f.frame/30):Math.max(0,90-Math.floor(f.frame/30))
  const time=[Math.floor(sec/60),sec%60].map(v=>String(v).padStart(2,'0')).join(':')
  text('timeText',430,148,time,26,!second&&sec<=10?'#b52c18':'#40271b')
  image('helmet','helmet',545,147,48)
  text('troopCount',625,148,String(f.soldiers)+(second?'':' / 5'),25)
  if(!f.teaching&&!f.locked){
   image('castle','castle',297,1203,382,96)
   image('shield','shield',150,1213,66)
   text('home',210,1214,'主堡',23)
   const hpNode=this.part('hpFlat',356.5,1214,209,30)
   const hp=hpNode.getComponent(Graphics)||hpNode.addComponent(Graphics)
   const remaining=209*Math.max(0,Math.min(1,f.hq.hp/f.hq.max))
   hp.clear()
   hp.fillColor=new Color().fromHEX('#72c91b')
   hp.rect(-104.5,-15,remaining,30);hp.fill()
   if(remaining<209){
    hp.fillColor=new Color().fromHEX('#77533a')
    hp.rect(remaining-104.5,-15,209-remaining,30);hp.fill()
   }
   text('hpText',356,1214,f.hq.hp+' / '+f.hq.max,22,white)
   image('speed','fast',551,1203,126,96)
   text('speedArrows',530,1214,'▶▶',20,white)
   text('multiplier',572,1214,'×'+speed,28,white)
  }
  if(!f.teaching&&!f.locked){
   const elapsed=f.frame-(second?0:450)
   if(f.preparing){
    image('incoming','incoming',360,250,456,98.4)
    image('warning','zombie',204,243,60)
    text('before',284,243,'敌军将在',27,'#55381d')
    text('seconds',369,243,String(f.countdown),38,'#d63820')
    text('after',455,243,'秒后抵达',27,'#55381d')
    image('timerBed','track',360,282,360,6)
    const width=360*(450-f.frame)/450
    image('timerFill','red',180+width/2,282,width,6)
   }else if(elapsed>=0&&elapsed<36){
    image('battleStart','battleStart',360,250,415.2,109.2)
   }
  }
  const focus=f.teaching&&f.lesson===1
  for(const [id,n] of this.items){
   n.active=this.active.has(id)
   n.getComponent(UIOpacity)!.opacity=(f.teaching||f.locked)&&!(focus&&['supply','crate','stock','rate','rateBg'].includes(id))?125:255
  }
  return true
 }
}
