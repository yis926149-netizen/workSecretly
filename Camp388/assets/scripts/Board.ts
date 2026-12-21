import {Campaign} from './Campaign'

export function boardScene(c:Campaign):'Story'|'Battle'{
 return c.n===4||c.fight===2?'Battle':'Story'
}

const gmRows=[
 ['第一关之前的动画',1,4],
 ['第一关',4,9],
 ['第二关之前的动画',9,16],
 ['第二关',16,0],
 ['第二关胜利后',17,0],
 ['返城升级',25,0]
] as const

// The active scene owns its UI and hits. Only the campaign and clock pass
// between scenes, so a queued tap cannot trigger a button from the old scene.
export abstract class Board{
 abstract readonly sceneName:'Story'|'Battle'
 g:any
 c:Campaign
 clock=0
 hits:any[]=[]
 gmOpen=false
 constructor(g:any,c:Campaign){
  this.g=g
  this.c=c
 }

 tap(x:number,y:number){
  if(boardScene(this.c)!==this.sceneName)return
  const ui=this.g.overlays
  if(this.gmOpen){
   if(ui?.contains){
    for(const [i,[,start,skip]] of gmRows.entries()){
     const row='GMMenu/Panel/Row'+i
     if(ui.contains(row+'/Start',x,y,0,6))return this.jump(start)
     if(skip&&ui.contains(row+'/Skip',x,y,0,6))return this.jump(skip)
    }
    if(ui.contains('GMMenu/Panel/Close',x,y)||!ui.contains('GMMenu/Panel',x,y,0,-53.5,53.5))this.gmOpen=false
    return
   }
   if(y<515||y>1250||x<36||x>684){this.gmOpen=false;return}
   for(let i=0;i<gmRows.length;i++)if(Math.abs(y-568-110*i)<=38){
    const [,start,skip]=gmRows[i]
    if(x>=334&&x<=(skip?477:642))this.jump(start)
    else if(skip&&x>=492&&x<=642)this.jump(skip)
   }
   return
  }
  if(this.c.panel!=='unlocked'&&(ui?.contains?.('GM',x,y,7.5,8)??(x>=620&&x<=716&&y>=392&&y<=467))){this.gmOpen=true;return}
  for(const [a,b,w,h,fn,hexagonal,test] of this.hits){
   const inside=test?test(x,y):Math.abs(x-a)<=w/2&&Math.abs(y-b)<=h/2&&(!hexagonal||2*Math.abs(x-a)/w+Math.abs(y-b)/h<=1)
   if(inside){fn();this.onTap(true);return}
  }
  this.onTap(false)
 }
 protected onTap(hit:boolean){}
 protected abstract resetView():void

 public jump(target:number){
  const tone=this.c.tone
  this.c=new Campaign();this.c.tone=tone
  this.clock=0;this.hits=[];this.gmOpen=false
  this.resetView()
  if(target===25){this.c.built=4;this.c.enter(24);this.c.returnHome();return}
  if(target!==1)this.c.enter(4)
  if(target===16||target===17){
   this.c.built=4;this.c.enter(16);this.c.advance()
   if(target===17){
    if(this.g.combatSound)this.c.assault.sfx=this.g.combatSound
    this.c.assault.base.hp=0;this.c.assault.won=true;this.c.advance()
   }
  }
  if(target===9){
   this.c.level.lesson=8;this.c.level.won=true
   this.c.level.kills=this.c.level.total
   this.c.advance()
  }
 }
 private gmPanel(){
  const g=this.g
  g.clear()
  if(g.overlays?.show?.('GMMenu'))return
  g.rect(0,0,720,1280,'#081c25bb',0)
  g.rect(36,408,648,842,'#112c30',26)
  g.label(155,463,'GM  跳转',32,'#ffe2a3')
  g.label(618,463,'关闭',24,'#d4ebe0')
  for(const [i,[label,start,skip]] of gmRows.entries()){
   const y=568+i*110
   g.rect(60,y-46,600,92,'#224247',14)
   g.label(194,y,label,25,'#fff7dc')
   g.rect(334,y-32,skip?143:308,64,'#f7bf60',12)
   g.label(skip?406:488,y,start===1||start===9||start===17?'播放':'进入',25,'#392513')
   if(!skip)continue
   g.rect(492,y-32,150,64,'#37615b',12)
   g.label(567,y,'跳过',25,'#fff9df')
  }
  g.label(360,1222,'选择后将重置本次试玩进度',21,'#b2ccc1')
 }
 draw(dt:number){
  if(boardScene(this.c)!==this.sceneName)return
  if(this.gmOpen){this.gmPanel();return}
  this.drawScene(dt)
 }
 protected abstract drawScene(dt:number):void

 protected advance(dt:number){
  this.hits=[]
  this.g.clear()
  this.c.tick(dt)
  this.clock+=dt
  return boardScene(this.c)===this.sceneName
 }

 protected gmButton(){
  const g=this.g
  if(g.overlays?.show?.('GM'))return
  g.rect(627,400,81,59,'#172f38de',15)
  g.label(668,430,'GM',25,'#ffda85')
 }
}




