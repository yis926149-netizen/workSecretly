import type {First} from './First'

// Keep the audio context unlocked by the original user gesture across scenes.
export class GameAudio {
 private audio?:AudioContext
 sounds=0
 unlock(){
  if(!this.audio&&typeof AudioContext!=='undefined')this.audio=new AudioContext()
  if(this.audio?.state==='suspended')this.audio.resume()
 }
 close(){this.audio?.close()}
 private mix?:DynamicsCompressorNode
 private samples=new Map<string,AudioBuffer>()
 private lastSound=new Map<string,number>()
 // Layer a short filtered noise transient over a pitched body. Cache one buffer per cue.
 readonly combatSound:First['sfx']=(kind)=>{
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
 beep=(hz:number)=>{
  if(!this.audio||this.sounds++>=3)return
  const ctx=this.audio,o=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime
  o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(hz<200?44:hz*1.32,t+.09)
  v.gain.value=.038;v.gain.exponentialRampToValueAtTime(.0001,t+.16)
  o.connect(v);v.connect(ctx.destination);o.start();o.stop(t+.17)
 }
}
