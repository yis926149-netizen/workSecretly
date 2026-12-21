import {_decorator,Node} from 'cc'
import {Camp} from './Camp'
import type {Campaign} from './Campaign'
import {BattleStage} from './BattleStage'
import {BattleHUD} from './BattleHUD'
import {BattleBoard} from './BattleBoard'

@_decorator.ccclass('BattleManager')
export class BattleManager extends Camp {
 protected readonly sceneName='Battle'
 private assault=false
 protected createStage(){
  this.assault=this.node.getChildByPath('Hex Valley/Assault')!.active
  return new BattleStage(this.node)
 }
 protected startPreview(){this.board.jump(this.assault?16:4)}
 protected createHUD(ui:Node){return new BattleHUD(ui)}
 protected createBoard(g:any,c:Campaign){return new BattleBoard(g,c)}
}
