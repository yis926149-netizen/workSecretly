import {Label,Node} from 'cc'

// Story.scene contains only the camp resource bar and the current objective.
export class StoryHUD {
 readonly root:Node
 private camp:Node
 private chapter:Label
 private amounts:Label[]
 private objective:Node
 private prompt:Label

 constructor(ui:Node){
  this.root=ui.getChildByName('BattleHUD')!
  this.root.active=false
  this.camp=this.root.getChildByName('Camp')!
  const bar=this.camp.getChildByName('campBar')!
  this.chapter=bar.getChildByName('chapterNo')!.getComponent(Label)!
  this.amounts=[0,1,2].map(i=>bar.getChildByName('amount'+i)!.getComponent(Label)!)
  this.objective=this.camp.getChildByName('objective')!
  this.prompt=this.objective.getChildByName('objectiveText')!.getComponent(Label)!
 }

 drawCamp(stage:number,gold:number,wood:number,troops:number,prompt:string){
  this.root.active=true
  this.camp.active=true
  this.chapter.string='N-'+String(stage).padStart(2,'0')
  this.amounts[0].string=String(gold)
  this.amounts[1].string=String(wood)
  this.amounts[2].string=String(troops)
  this.objective.active=!!prompt
  this.objective.getChildByName('prologue')!.active=stage===3
  this.objective.getChildByName('mission')!.active=stage!==3
  this.prompt.string=prompt
  return true
 }
}
