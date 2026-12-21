import {_decorator, Component, Enum, Label, Node, Sprite} from 'cc'
import {EDITOR} from 'cc/env'
const {ccclass, executeInEditMode, property} = _decorator

enum BattleLevel { 第一关, 第二关 }
enum StoryPage { 营地, 对话, 战斗标记, 建造标记, 跳过, GM菜单, 返城, 任务, 主堡, 主堡前置, 兵营, 奖励, 隐藏UI }
enum BattlePage { 战斗, 对话, 胜利, 失败, 退出确认, GM菜单, 隐藏UI }
const storyPages = [
 'BattleHUD/Camp','Overlays/Dialogue','Overlays/Battle','Overlays/Build','Overlays/Skip',
 'Overlays/GMMenu','Overlays/Home','Overlays/Home/Mission','Overlays/Home/Castle',
 'Overlays/Home/CastleLocked','Overlays/Home/Barracks','Overlays/Home/Reward',''
]
const battlePages = [
 'BattleHUD/Combat','Overlays/Dialogue','Overlays/Victory','Overlays/Defeat',
 'BattleHUD/confirmExit','Overlays/GMMenu',''
]

function select(parent:Node,...names:string[]){
 for(const child of parent.children)child.active=names.includes(child.name)
}

// The inspector reads the serialized hierarchy directly. Saving a Battle level
// also selects its standalone starting point. Campaign transitions choose their
// own level and all gameplay pages are restored by the scene's runtime bindings.
@ccclass('LayoutPreview')
@executeInEditMode
export class LayoutPreview extends Component {
 private get world(){return this.node?.getChildByName('Hex Valley')}
 private get ui(){return this.node?.getChildByPath('Screen/Battlefield')}
 private get isBattle(){return !!this.world?.getChildByName('Defense')}

 @property({type:Enum(BattleLevel),displayName:'关卡（预览及启动）',
  visible:function(this:LayoutPreview){return this.isBattle}})
 get mapView(){
  return this.world?.getChildByName('Assault')?.active?BattleLevel.第二关:BattleLevel.第一关
 }
 set mapView(value:number){
  if(!EDITOR||!this.isBattle)return
  const second=value===BattleLevel.第二关
  const world=this.world!
  world.getChildByName('Defense')!.active=!second
  world.getChildByName('Assault')!.active=second
  const ui=this.ui!
  const combat=ui.getChildByPath('BattleHUD/Combat')!
  const top=combat.getChildByName('Top')!
  const label=(path:string,text:string)=>{top.getChildByPath(path)!.getComponent(Label)!.string=text}
  label('title/level',second?'02':'01')
  top.getChildByPath('title/defenseTitle')!.active=!second
  top.getChildByPath('title/assaultTitle')!.active=second
  top.getChildByPath('score/foe')!.active=!second
  top.getChildByPath('score/enemy')!.active=second
  top.getChildByPath('score/targetValue')!.getComponent(Sprite)!.fillRange=second?1:0
  label('score/count',second?'敌营 100%':'0 / 50')
  label('time/timeText',second?'00:00':'01:30')
  label('troops/troopCount',second?'0':'0 / 5')
  combat.getChildByName('incoming')!.active=!second
  combat.getChildByName('battleStart')!.active=false
  const overlays=ui.getChildByName('Overlays')!
  select(overlays.getChildByPath('Dialogue/Pages')!,second?'Objective':'Lesson0')
  select(overlays.getChildByPath('Dialogue/Actions')!,second?'Return':'Next')
  const level=second?'Assault':'Defense'
  select(overlays.getChildByPath('Victory/Titles')!,level)
  select(overlays.getChildByPath('Victory/Messages')!,level)
  select(overlays.getChildByPath('Defeat/Titles')!,level)
 }

 @property({type:Enum(StoryPage),displayName:'界面预览',
  visible:function(this:LayoutPreview){return !this.isBattle}})
 get storyPage(){return this.current(storyPages)}
 set storyPage(value:number){
  if(EDITOR&&!this.isBattle)this.show(storyPages[value])
 }

 @property({type:Enum(BattlePage),displayName:'界面预览',
  visible:function(this:LayoutPreview){return this.isBattle}})
 get battlePage(){return this.current(battlePages)}
 set battlePage(value:number){
  if(EDITOR&&this.isBattle)this.show(battlePages[value])
 }

 private current(paths:string[]){
  const ui=this.ui
  if(ui?.active){
   // Check subpanels before their parent page.
   for(let i=paths.length-2;i>=0;i--)if(ui.getChildByPath(paths[i])?.activeInHierarchy)return i
  }
  return paths.length-1
 }
 private show(path:string){
  const ui=this.ui!
  ui.active=!!path
  if(!path)return
  const [group,child,panel]=path.split('/')
  const hud=ui.getChildByName('BattleHUD')!,overlays=ui.getChildByName('Overlays')!
  hud.active=group===hud.name
  overlays.active=true
  if(hud.active)select(hud,child)
  select(overlays,child,...(child==='Camp'||child==='Combat'?['GM']:[]))
  if(child==='Home')select(overlays.getChildByName(child)!,...(panel?[panel]:['Wallet','Task','Alert']))
 }
}
