import {_decorator,Node} from 'cc'
import {Camp} from './Camp'
import type {Campaign} from './Campaign'
import {StoryStage} from './StoryStage'
import {StoryHUD} from './StoryHUD'
import {StoryBoard} from './StoryBoard'

@_decorator.ccclass('StoryManager')
export class StoryManager extends Camp {
 protected readonly sceneName='Story'
 protected createStage(){return new StoryStage(this.node)}
 protected createHUD(ui:Node){return new StoryHUD(ui)}
 protected createBoard(g:any,c:Campaign){return new StoryBoard(g,c)}
}
