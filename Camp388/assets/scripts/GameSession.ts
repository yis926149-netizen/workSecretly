import {Campaign} from './Campaign'
import {GameAudio} from './GameAudio'

export type SceneName='Story'|'Battle'

// Transfer only the simulation and audio. A new preview without a pending
// handoff starts from its own entry point. No nodes or scene callbacks survive.
export class GameSession {
 private static pending?:{target:SceneName,session:GameSession}
 static take(scene:SceneName){
  const pending=this.pending
  this.pending=undefined
  if(pending?.target===scene)return pending.session
  pending?.session.audio.close()
  return undefined
 }
 readonly audio=new GameAudio()
 campaign=new Campaign()
 clock=0

 handoff(target:SceneName,campaign:Campaign,clock:number){
  this.campaign=campaign
  this.clock=clock
  GameSession.pending={target,session:this}
 }
 cancel(){
  if(GameSession.pending?.session===this)GameSession.pending=undefined
 }
}
