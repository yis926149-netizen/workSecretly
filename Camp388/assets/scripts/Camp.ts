import {BattleHUD} from './BattleHUD'
import {Stage} from './Stage'
import {Sprite, SpriteFrame, Texture2D, resources, _decorator,Component,Node,Canvas,Camera,Color,Graphics,Label,UITransform,Layers,view,ResolutionPolicy,EventTouch,game,Game,profiler,input,Input} from 'cc'
import type {First} from './First'
import {Board} from './Board'
const {ccclass}=_decorator
@ccclass('Camp')
export class Camp extends Component {
 hud:BattleHUD
 stage:Stage;board:Board; pool:Label[]=[];used=0
 start(){
 profiler.hideStats()
 view.setDesignResolutionSize(720,1280,new ResolutionPolicy(ResolutionPolicy.ContainerStrategy.PROPORTION_TO_FRAME,ResolutionPolicy.ContentStrategy.SHOW_ALL))
 const child=(parent:Node,id:string)=>{const a=new Node(id);a.layer=Layers.Enum.UI_2D;parent.addChild(a);return a}
 this.stage=new Stage(this.node)
 const root=child(this.node,'Screen'),canvas=root.addComponent(Canvas)
 const lens=child(root,'Fixed'),cam=lens.addComponent(Camera)
 cam.projection=Camera.ProjectionType.ORTHO;cam.visibility=Layers.Enum.UI_2D;cam.orthoHeight=640;lens.setPosition(0,0,1000);cam.far=2000;canvas.cameraComponent=cam
 cam.priority=10;cam.clearFlags=Camera.ClearFlag.DEPTH_ONLY
 const ui=child(root,'Battlefield'),tr=ui.addComponent(UITransform);tr.setContentSize(720,1280)
 const g=ui.addComponent(Graphics)
 const portrait=child(ui,'Speaker')
 const sprite=portrait.addComponent(Sprite)
 sprite.sizeMode=Sprite.SizeMode.CUSTOM
 sprite.trim=false
 const rect=portrait.getComponent(UITransform)!
 rect.setAnchorPoint(.5,0)
 const portraits=new Map<string,SpriteFrame>()
 portrait.active=false
 for(const role of ['Officer','Soldier','HeroA','Panel','Skip','Battle','Build','Victory','Defeat']){
  resources.load('Dialogue/'+role+'/texture',Texture2D,(err,texture)=>{
   if(err){console.error(role,err);return}
   const frame=new SpriteFrame()
   frame.texture=texture
   portraits.set(role,frame)
  })
 }
 const panel=child(ui,'DialoguePanel'),back=panel.addComponent(Sprite)
 back.sizeMode=Sprite.SizeMode.CUSTOM
 back.trim=false
 panel.active=false
 const skip=child(ui,'DialogueSkip'),skipSkin=skip.addComponent(Sprite)
 skipSkin.sizeMode=Sprite.SizeMode.CUSTOM
 skipSkin.trim=false
 skip.active=false
 const marker=child(ui,'ActionMarker'),icon=marker.addComponent(Sprite)
 icon.sizeMode=Sprite.SizeMode.CUSTOM
 icon.trim=false
 marker.active=false
 const color=(s:string)=>new Color().fromHEX(s)
 this.hud=new BattleHUD(ui)
 this.board=new Board({
 hud:this.hud,
 resultArt:(win:boolean,bottom:number)=>{
  const frame=portraits.get(win?'Victory':'Defeat')
  if(!frame)return
  sprite.spriteFrame=frame
  rect.setContentSize(540,360)
  portrait.setPosition(0,640-bottom)
  portrait.active=true
 },
 actionMarker:(key:string,x:number,y:number,scale:number)=>{
  const frame=portraits.get(key)
  if(!frame)return false
  icon.spriteFrame=frame
  marker.getComponent(UITransform)!.setContentSize(160*scale,188*scale)
  // Anchor the hexagon center at SVG (80,82), excluding the pointer.
  marker.setPosition(x-360,640-y-12*scale)
  marker.active=true
  return true
 },
 skipPanel:(x:number,y:number)=>{
  const frame=portraits.get('Skip')
  if(!frame)return false
  skipSkin.spriteFrame=frame
  const scale=720/940
  skip.getComponent(UITransform)!.setContentSize(220*scale,144*scale)
  skip.setPosition(x-360,640-y)
  skip.active=true
  return true
 },
 dialoguePanel:(role:string,size:number)=>{
  const frame=portraits.get(role),skin=portraits.get('Panel')
  portrait.active=!!frame
  if(frame){
   sprite.spriteFrame=frame
   rect.setContentSize(size,size)
   portrait.setPosition((role==='Officer'?-1:1)*(336-size/2),640-989)
  }
  if(!skin)return false
  back.spriteFrame=skin
  panel.getComponent(UITransform)!.setContentSize(720,299)
  panel.setPosition(0,640-1095.5)
  panel.active=true
  return true
 },
 clear:()=>{g.clear();this.used=0;portrait.active=false;panel.active=false;skip.active=false;marker.active=false},
 rect:(x,y,w,h,k,r)=>{g.fillColor=color(k);if(r)g.roundRect(x-360,640-y-h,w,h,r);else g.rect(x-360,640-y-h,w,h);g.fill()},
 poly:(p,k)=>{g.fillColor=color(k);g.moveTo(p[0][0]-360,640-p[0][1]);for(let i=1;i<p.length;i++)g.lineTo(p[i][0]-360,640-p[i][1]);g.close();g.fill()},
 line:(x,y,a,b,w,k)=>{g.strokeColor=color(k);g.lineWidth=w;g.moveTo(x-360,640-y);g.lineTo(a-360,640-b);g.stroke()},
 label:(x,y,s,size,k,anchor=.5,bold=false)=>{const l=this.pool[this.used]||(this.pool[this.used]=child(ui,'Text').addComponent(Label));this.used++;l.node.active=true;l.isBold=bold;l.node.getComponent(UITransform)!.setAnchorPoint(anchor,.5);l.node.setPosition(x-360,640-y);l.fontSize=size;l.lineHeight=size+4;l.color=color(k);l.string=s}
 })
 game.on(Game.EVENT_HIDE,this.hide,this)
 game.on(Game.EVENT_SHOW,this.show,this)
 this.board.c.tone=hz=>this.beep(hz)
 input.on(Input.EventType.TOUCH_END,this.tap,this)
 }
 paused=false; resumed=false; audio:any; sounds=0
 hide(){this.paused=true}
 show(){this.paused=false;this.resumed=true}
 private mix?:DynamicsCompressorNode
 private samples=new Map<string,AudioBuffer>()
 private lastSound=new Map<string,number>()
 // Layer a short filtered noise transient over a pitched body. Cache one buffer per cue.
 private combatSound:First['sfx']=(kind)=>{
  const ctx:AudioContext=this.audio
  if(!ctx||ctx.state!=='running')return
  const now=ctx.currentTime
  if(now-(this.lastSound.get(kind)??-1)<(kind==='breach'?.24:kind==='blast'?.1:.039))return
  this.lastSound.set(kind,now)
  let clip=this.samples.get(kind)
  if(!clip){
   // Duration, resonant body, high-frequency attack, output gain.
   const [duration,pitch,brightness,level]={
    rifle:[.17,165,.88,.29],officer:[.29,102,.68,.36],cannon:[.4,78,.42,.42],
    impact:[.105,360,.79,.16],kill:[.21,235,.63,.21],blast:[.51,68,.32,.37],breach:[.31,92,.21,.23]
   }[kind]
   const hz=ctx.sampleRate
   clip=ctx.createBuffer(1,Math.ceil(duration*hz),hz)
   const data=clip.getChannelData(0)
   const heavy=kind==='cannon'||kind==='blast'||kind==='breach'
   let low=0,mid=0,phase=0
   for(let i=0;i<data.length;i++){
    const t=i/hz,u=t/duration,white=Math.random()*2-1
    low+=(white-low)*Math.min(.9,1600/hz)
    mid+=(white-mid)*Math.min(.95,12500/hz)
    phase+=2*Math.PI*pitch*(.64+1.85*Math.exp(-17*u))/hz
    const snap=(white-mid)*brightness*Math.exp(-t*86)
    const thump=Math.sin(phase)*Math.exp(-6*u)
    const tail=(heavy?low*4:mid-low)*Math.exp(-4*u)
    const click=t>.035?(white-mid)*Math.exp(-130*(t-.035)):0
    const metal=Math.sin(t*13800)*Math.exp(-75*t)
    const body=heavy?1.14*thump+1.9*tail:.56*thump+1.32*tail
    if(kind==='officer'){
     const crack=Math.sin(6.283*(390*t+9*(1-Math.exp(-85*t))))*Math.exp(-32*t)
     data[i]=level*Math.min(1,t*2200)*Math.tanh(1.12*thump+1.8*tail+2*snap+.54*crack+.85*click)
     continue
    }
    data[i]=level*Math.min(1,t*2300)*Math.tanh(body+snap*2.6+click*.46+(kind==='impact'?.45:.09)*metal)
   }
   this.samples.set(kind,clip)
  }
  const source=ctx.createBufferSource()
  source.buffer=clip;source.playbackRate.value=.95+Math.random()*.1
  if(!this.mix){
   const mix=this.mix=ctx.createDynamicsCompressor()
   mix.threshold.value=-12;mix.ratio.value=5;mix.attack.value=.002;mix.release.value=.14
   mix.connect(ctx.destination)
  }
  source.connect(this.mix);source.start()
 }
 beep(hz:number){
  if(!this.audio||this.sounds++>=3)return
  const ctx=this.audio,o=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime
  o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(hz<200?44:hz*1.32,t+.09)
  v.gain.value=.038;v.gain.exponentialRampToValueAtTime(.0001,t+.16)
  o.connect(v);v.connect(ctx.destination);o.start();o.stop(t+.17)
 }
 onDestroy(){this.hud?.destroy();game.off(Game.EVENT_HIDE,this.hide,this);game.off(Game.EVENT_SHOW,this.show,this);this.audio?.close();input.off(Input.EventType.TOUCH_END,this.tap,this)}
 tap(e:EventTouch){
  if(!this.stage.ready)return
  if(this.paused)return
  if(!this.audio&&typeof AudioContext!=='undefined')this.audio=new AudioContext()
  if(this.audio?.state==='suspended')this.audio.resume()
  const p=e.getUILocation(),v=view.getVisibleSize()
  this.board.tap(p.x-v.width/2+360,640-p.y+v.height/2)
 }
 update(dt:number){
 if(!this.board||this.paused)return
 if(!this.stage.ready){
  const g=this.board.g
  g.clear();g.rect(0,0,720,1280,'#182d30')
  g.label(360,640,this.stage.status,25,'#ffcf6a')
  return
 }
 if(this.board.c.n===4)this.board.c.level.sfx=this.combatSound
 if(this.board.c.fight===2)this.board.c.assault.sfx=this.combatSound
 this.sounds=0;this.board.g.stage=this.stage;this.board.g.combatSound=this.combatSound
 this.board.g.hudVisible=false
 this.board.draw(this.stage.ready&&!this.resumed?Math.min(dt,.25):0);this.resumed=false
 this.hud.root.active=!!this.board.g.hudVisible
 for(let i=this.used;i<this.pool.length;i++)this.pool[i].node.active=false}
}
