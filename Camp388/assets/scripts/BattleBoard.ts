import {Board,boardScene} from './Board'
import {drawFirst} from './FirstView'

export class BattleBoard extends Board{
 readonly sceneName='Battle'
 speed=1
 exitOpen=false

 protected resetView(){
  this.exitOpen=false
  this.speed=1
 }
 tap(x:number,y:number){
  if(boardScene(this.c)!==this.sceneName)return
  if(!this.exitOpen){super.tap(x,y);return}
  const inside=(name:string,legacyX:number)=>this.g.hud?.contains?.(name,x,y)??
   (Math.abs(x-legacyX)<=117.5&&Math.abs(y-716.5)<=39.5)
  if(inside('resumeHit',232.5))this.exitOpen=false
  else if(inside('quitHit',487.5)){
   this.c.fight===2?this.c.enter(16):this.c.enter(3)
   this.c.fight=0;this.exitOpen=false;this.speed=1;this.hits=[]
  }
 }

 protected drawScene(dt:number){
  if(this.exitOpen){
   const g=this.g
   g.clear()
   g.rect(0,0,720,1280,'#09141da8',0)
   if(g.hud?.confirmExit()){g.hudVisible=true;return}
   g.rect(112,510,496,252,'#ffedc3',6)
   g.label(360,562,'退出当前战斗？',32,'#40271b')
   g.label(360,614,'将返回营地，本局进度会重置',23,'#67492b')
   g.rect(152,677,196,80,'#529635',5);g.rect(372,677,196,80,'#ce4723',5)
   g.label(250,717,'继续战斗',25,'#ffffff');g.label(470,717,'退出',25,'#ffffff')
   return
  }
  const f=this.c.fight===2?this.c.assault:this.c.level
  if(f.won||f.lost||f.teaching||f.locked)this.speed=1
  this.g.speed=this.speed
  const elapsed=dt*this.speed
  if(!this.advance(elapsed))return
  drawFirst(this.g,this.c,this.hits,elapsed)
  if(f.won||f.lost)return
  if(this.g.hudVisible===true){
   const hud=this.g.hud
   this.hits.unshift(hud.hit('topHit',()=>{}))
   if(!f.teaching&&!f.locked)this.hits.unshift(hud.hit('castleHit',()=>{}))
   this.hits.unshift(hud.hit('exitHit',()=>{this.exitOpen=true}))
   if(!f.teaching&&!f.locked)this.hits.unshift(hud.hit('speedHit',()=>{this.speed=3-this.speed}))
  }
  this.gmButton()
 }
}
