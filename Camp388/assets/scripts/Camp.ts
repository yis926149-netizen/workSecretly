import {_decorator, Component, Node, Color, Graphics, Label, UITransform, Layers,
 view, ResolutionPolicy, EventTouch, game, Game, profiler, input, Input, director} from 'cc'
import {GameSession, SceneName} from './GameSession'
import {Overlays} from './Overlays'
import {Board, boardScene} from './Board'
import type {Stage} from './Stage'
import type {Campaign} from './Campaign'

const {ccclass}=_decorator

// Shared UI drawing, touch and lifecycle. Scene-specific managers only bind
// their own world's assets and controllers.
@ccclass('Camp')
export abstract class Camp extends Component {
 protected abstract readonly sceneName:SceneName
 protected abstract createStage():Stage
 protected abstract createHUD(ui:Node):{root:Node}
 protected abstract createBoard(g:any,c:Campaign):Board
 protected startPreview(){}
 private session!:GameSession
 private switching=false
 private loadFailed=false
 private paused=false
 private resumed=false
 private pool:Label[]=[]
 private used=0
 hud!:{root:Node}
 overlays!:Overlays
 stage!:Stage
 board!:Board

 start(){
  profiler.hideStats()
  view.setDesignResolutionSize(720,1280,new ResolutionPolicy(ResolutionPolicy.ContainerStrategy.PROPORTION_TO_FRAME,ResolutionPolicy.ContentStrategy.SHOW_ALL))
  const prior=GameSession.take(this.sceneName)
  const session=this.session=prior??new GameSession()
  session.campaign.tone=session.audio.beep
  this.stage=this.createStage()
  const ui=this.node.getChildByPath('Screen/Battlefield')!
  ui.active=true
  this.hud=this.createHUD(ui)
  this.overlays=new Overlays(ui)
  this.board=this.createBoard(this.drawing(ui),session.campaign)
  this.board.clock=session.clock
  if(!prior)this.startPreview()
  game.on(Game.EVENT_HIDE,this.hide,this)
  game.on(Game.EVENT_SHOW,this.show,this)
  input.on(Input.EventType.TOUCH_END,this.tap,this)
  director.preloadScene(this.sceneName==='Story'?'Battle':'Story')
 }

 private drawing(ui:Node){
  const child=(parent:Node,id:string)=>{const a=new Node(id);a.layer=Layers.Enum.UI_2D;parent.addChild(a);return a}
  const base=ui.getComponent(Graphics)!
  let g=base
  const color=(s:string)=>new Color().fromHEX(s)
  return {
   sceneName:this.sceneName,
   stage:this.stage,
   combatSound:this.session.audio.combatSound,
   hud:this.hud,
   overlays:this.overlays,
   effectLayer:(path?:string)=>{
    g=path?ui.getChildByPath('Overlays/'+path)!.getComponent(Graphics)!:base
    if(path)g.clear()
   },
   actionMarker:(key:string,x:number,y:number,scale:number)=>this.overlays.marker(key,x,y,scale),
   clear:()=>{g.clear();this.used=0;this.overlays.begin()},
   rect:(x,y,w,h,k,r)=>{g.fillColor=color(k);if(r)g.roundRect(x-360,640-y-h,w,h,r);else g.rect(x-360,640-y-h,w,h);g.fill()},
   poly:(p,k)=>{g.fillColor=color(k);g.moveTo(p[0][0]-360,640-p[0][1]);for(let i=1;i<p.length;i++)g.lineTo(p[i][0]-360,640-p[i][1]);g.close();g.fill()},
   line:(x,y,a,b,w,k)=>{g.strokeColor=color(k);g.lineWidth=w;g.moveTo(x-360,640-y);g.lineTo(a-360,640-b);g.stroke()},
   label:(x,y,s,size,k,anchor=.5,bold=false)=>{const l=this.pool[this.used]||(this.pool[this.used]=child(ui,'Text').addComponent(Label));this.used++;l.node.active=true;l.isBold=bold;l.node.getComponent(UITransform)!.setAnchorPoint(anchor,.5);l.node.setPosition(x-360,640-y);l.fontSize=size;l.lineHeight=size+4;l.color=color(k);l.string=s}
  }
 }
 private hide(){this.paused=true}
 private show(){this.paused=false;this.resumed=true}

 private route(){
  if(this.switching||this.loadFailed)return true
  const target=boardScene(this.board.c)
  if(target===this.sceneName)return false
  this.switching=true
  this.session.handoff(target,this.board.c,this.board.clock)
  const fail=(error:Error)=>{
   this.session.cancel()
   this.switching=false
   this.loadFailed=true
   console.error('Cannot open '+target,error)
  }
  if(!director.loadScene(target,err=>{if(err)fail(err)}))fail(new Error('Check build scene list'))
  return true
 }

 onDestroy(){
  game.off(Game.EVENT_HIDE,this.hide,this)
  game.off(Game.EVENT_SHOW,this.show,this)
  input.off(Input.EventType.TOUCH_END,this.tap,this)
  this.stage?.destroy()
  if(!this.switching)this.session?.audio.close()
 }
 private tap(e:EventTouch){
  if(!this.stage.ready||this.paused||this.switching)return
  this.session.audio.unlock()
  if(this.loadFailed){this.loadFailed=false;this.route();return}
  const p=e.getUILocation(),v=view.getVisibleSize()
  this.board.tap(p.x-v.width/2+360,640-p.y+v.height/2)
  this.route()
 }
 update(dt:number){
  if(!this.board||this.paused||this.switching)return
  const g=this.board.g
  if(!this.stage.ready||this.loadFailed){
   g.clear()
   this.overlays.end()
   this.hud.root.active=false
   g.rect(0,0,720,1280,'#182d30')
   g.label(360,640,this.loadFailed?'场景加载失败，点击重试':this.stage.status,25,'#ffcf6a')
   for(let i=this.used;i<this.pool.length;i++)this.pool[i].node.active=false
   return
  }
  if(this.route())return
  const c=this.board.c,audio=this.session.audio
  if(c.n===4)c.level.sfx=audio.combatSound
  if(c.fight===2)c.assault.sfx=audio.combatSound
  audio.sounds=0
  g.hudVisible=false
  this.board.draw(this.resumed?0:Math.min(dt,.25))
  this.resumed=false
  if(this.route())return
  this.overlays.end()
  this.hud.root.active=!!g.hudVisible
  for(let i=this.used;i<this.pool.length;i++)this.pool[i].node.active=false
 }
}
