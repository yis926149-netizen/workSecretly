import {First} from './First'
export const text=['','军官　快！从前门进营地！','军官　关门！两人就位，准备射击！','点击战斗，准备守住营地','主堡每秒产出 3 物资','建造物资点','步枪兵营会定时产出步枪兵','建造兵营','邻地揭晓','守住了！部队已反击摧毁敌方据点','军官　暂时安全了，去他们营地收集一下物资来加固我们的营地吧！','前往废墟收集木头','加固营地围墙','军官　敌人肯定会卷土重来，我们来制造武器来保卫营地的安全','建造步枪兵营','站岗士兵　敌袭！','点击哨兵，沿泥路翻格占领丧尸基地','营救被俘的英雄','英雄 A　敌人突袭了我们，我和同伴在抵抗中失散，我也不幸被俘。','英雄 A　北边还有一座据点。僵尸主力正往那里集结，我们得赶在它们之前行动！','军官　加入我们吧！一起拿下北方据点，找回你的同伴。','英雄 A　随时待命，长官！','北方据点','英雄 A　僵尸呼叫增援，他们即将发动大规模攻击，我们必须主动出击摧毁据点！','第二关完成 · 北方据点待出击']
export const wait=[0,8,5,0,0,0,0,0,0,8,4.6,8,0,5.6,0,11.5,0,0,5,5.5,4.5,3,10,5.5,0]
export class Campaign {
 stone=0; diamonds=0; tickets=0
 barracksLevel=1; castleLevel=1
 panel:'incoming'|'pin'|'hero'|'alert'|'mission'|'castle'|'barracks'|'building'|'return'|'reward'|'done'|'focus'|'gift'|'celebrate'|'unlocked'='hero'
 buildingTarget:'barracks'|'castle'='barracks'
 remaining=0; finishedAt=-10; claimed=false
 missileUnlocked=false
 focusStart=-1; focusFrom=0; focusTo=0
 get focus(){
  const x=Math.min(1,Math.max(0,(this.time-this.focusStart)/.65))
  return this.focusFrom+(this.focusTo-this.focusFrom)*x*x*(3-2*x)
 }
 focusBuilding(target:number){
  this.focusFrom=this.focus;this.focusStart=this.time;this.focusTo=target
  if(target)this.panel='focus'
 }
 alertAt=0;guidePin=false;missionAt=0
 showMission(){this.tone(246);this.missionAt=this.time;this.panel='mission'}
 openGift(){
  if(this.panel!=='gift')return
  if(this.buildingTarget==='castle')this.castleLevel=2
  else this.barracksLevel=2
  this.panel='celebrate'
  this.finishedAt=this.time-1.951
 }
 returnHome(){
  if(this.n!==24)return
  this.wood+=150;this.stone+=150;this.stock=Math.max(100,this.stock)
  this.enter(25)
 }
 startWork(){
  if(this.n!==25||this.remaining>0||(this.panel!=='castle'&&this.panel!=='barracks'))return
  const castle=this.panel==='castle',cost=castle?100:50
  if(castle?(this.barracksLevel<2||this.castleLevel>=2||this.stock<100):this.barracksLevel>=2)return
  if(this.wood<cost||this.stone<cost)return
  this.wood-=cost;this.stone-=cost
  if(castle)this.stock-=100
  this.buildingTarget=this.panel
  this.remaining=castle?5:3;this.panel='building';this.tone(360)
 }
 claimMission(){
  if(this.n!==25||this.panel!=='mission'||this.castleLevel!==2||this.claimed)return
  this.claimed=true;this.diamonds+=50;this.tickets+=5;this.panel='reward';this.tone(1100)
 }
 private construction(dt:number){
  if(this.panel==='unlocked'&&this.buildingTarget==='barracks'){
   const age=this.time-this.finishedAt-3.1
   for(const [at,hz] of [[.22,523],[.58,659],[.96,1046],[1.09,1318],[1.32,1568],[2.61,784]])
    if(age>=at&&age-dt<at)this.tone(hz)
   return
  }
  if(this.panel==='incoming'&&this.time-this.alertAt>=1.52){
   this.panel='alert';this.tone(620);return
  }
  if(this.panel==='focus'&&this.time-this.focusStart>=.65-1e-7){
   this.panel=this.guidePin?'pin':this.focusTo===1?'castle':'barracks'
   this.guidePin=false
   return
  }
  if(this.panel==='celebrate'){
   const age=this.time-this.finishedAt,hq=this.buildingTarget==='castle'
   for(const [at,note] of [[2,610],[2.19,850],[2.38,1090],[5.9,520],[6.8,750],[7.35,960],[8.1,1200],[10.4,1320]])
    if(age-dt<at&&age>=at)this.tone(note)
   if(age>=(hq?10.4:3.1)){
    this.panel='unlocked'
    if(!hq)this.tone(1320)
    this.focusFrom=this.focusTo=0
    this.missileUnlocked=hq
   }
   return
  }
  if(this.panel!=='building')return
  this.remaining=Math.max(0,this.remaining-dt)
  if(this.remaining>1e-7)return
  this.remaining=0;this.finishedAt=this.time
  this.panel='gift'
  this.tone(890)
 }

 rescue=-1
 demolish(){
  if(this.n!==17||this.time<1.15||this.rescue>=0)return
  this.rescue=0
  this.assault.sfx('blast')
 }
 n=1; time=0; stock=150; wood=0; units=2; base=0; depot=0; train=0; built=0
 fight=0; hp=100; fort=100; fire=0; rocket=0; msg=''; ttl=0; lost=false

 // Axial hex grid. Ownership is independent of the fixed tile function.
 plots:number[][]=[]
 owned:number[]=[]
 started=false
 constructor(){
  this.swarm=Array.from({length:4},(_,i)=>this.enemy(i));this.approach()
  const kinds=[5,3,6,2,5,3,5,2,6,3,5]
  for(let q=-3;q<=3;q++)for(let r=-3;r<=3;r++){
   const z=2*r+q,ring=Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))
   if(!ring||ring>3)continue
   const home=ring===1
   const kind=home?0:q===z&&Math.abs(q)===3||q===-1&&z===-3||q===1&&z===3?7:q===0&&z===-4?5:kinds[(q*7+r*3+110)%kinds.length]
   if(home)this.owned.push(this.plots.length)
   this.plots.push([q*96,z*39.19,kind])
  }
 }
 count(kind:number){return this.owned.filter(i=>this.plots[i][2]===kind).length}
 reward(){
  const amount=5+Math.floor(Math.random()*11)
  this.stock+=amount
  this.say('经济地块  +'+amount+' 金币')
 }
 swarm:ReturnType<Campaign["enemy"]>[]=[]
 soldiers:{x:number,y:number,yaw:number}[]=[]
 level:First
 assault:First
 tone=(hz:number)=>{}
 // Gate center is the north edge of the (1,-1) hex.
 get introTime(){return this.n===1?this.time:8}
 // Local camp coordinates: decreasing v leads to the enemy outside the gate.
 get campTime(){return this.n===1?this.time:this.n===2?8+this.time:13+this.time}
 deployment(i:number){
  const t=this.campTime
  const route=i===0?[[7.64,126,93],[11.35,126,93],[12.48,-16,-91]]
   :i===1?[[6.4,-46,-255],[7.54,-114,-88],[8.19,-114,-88],[9.42,-55,-253]]
   :[[6.93,46,-248],[8.35,-74,-79],[9.02,-74,-79],[10.56,55,-253]]
  const pickup=[12.48,7.86,8.69][i],fireAt=[12.66,9.62,10.76][i]
  let [,u,v]=route[0],moving=false,yaw=i===0?135:175
  for(let j=1;j<route.length;j++){
   const [start,x,y]=route[j-1],[end,a,b]=route[j]
   const mix=Math.max(0,Math.min(1,(t-start)/(end-start)))
   u=x+(a-x)*mix;v=y+(b-y)*mix
   if(t<end){
    moving=a!==x||b!==y
    if(moving)yaw=Math.atan2(a-x-b+y,a-x+b-y)*180/Math.PI
    else if(i!==0)yaw=185
    break
   }
  }
  const target=i===1?-27:27
  if(t>=route[route.length-1][0])yaw=Math.atan2(target-u+399+v,target-u-399-v)*180/Math.PI
  return {u,v,moving,yaw,armed:t>=pickup,fireAt,target}
 }
 get gate(){return Math.max(0,Math.min(1,(this.introTime-6.52)/.53))}
 get survivors(){return this.introTime<2.55?3:2}
 runner(i:number){
  const t=this.introTime,arrival=5.3+i*.48
  const y=-78.38+(t-arrival)*117
  if(t<arrival)return [96+Math.max(0,-y-140)*.38+[0,-42,38,-22][i]*Math.min(1,(-78.38-y)/160),y]
  const p=Math.min(1,(t-arrival)*3)
  if(p<1)return [96,-78.38+39.19*p]
  const q=Math.min(1,(t-arrival-1/3)*2)
  return i===0?[96,-39.19+78.38*q]:i===1?[96-96*q,-39.19-39.19*q]:[96,-39.19]
 }
 enemy(i:number){
  const x=80+42*(i%2),y=-121-48*Math.floor(i/2)-11*(i%2)
  return {x,y,dir:0,r:0,h:i<4?4:i<10?2:3,id:i,moving:false,yaw:-16,delay:i<4?.32*i:0}
 }
 approach(){
  for(const m of this.swarm){
   const rest=this.enemy(m.id),d=Math.max(0,7.83-this.introTime)*114
   m.x=rest.x+d*.38;m.y=rest.y-d;m.moving=d>0;m.r=Math.hypot(m.x,m.y*1.414)
  }
 }
 say(m:string){this.msg=m;this.ttl=2}
 enter(n:number){
  if(n===2){
   this.soldiers=[{x:0,y:-78.38,yaw:160},{x:96,y:-39.19,yaw:160}]
   this.approach()
  }
  if(n===4){this.level=new First();this.level.protectHQ=false;this.level.lesson=0;this.level.sound=this.tone;this.tone(290)}
  if(n===17)this.rescue=-1
  this.n=n;this.time=0;this.ttl=0;}
 advance(){
  if(this.fight===2){
   if(this.assault.won){this.fight=0;this.enter(17)}
   return
  }
  if(this.fight||this.n>=24)return
  const n=this.n
  if(n===17&&this.rescue<5.9)return
  if(n===16){
   this.assault=new First(true);this.assault.protectHQ=false;this.assault.sound=this.tone
   this.fight=2;this.time=0;this.tone(290)
   return
  }
  if(n===4){if(this.level.won){this.built=2;this.enter(9)}return}
  const cost=n===14?20:0
  if(this.stock<cost)return this.say('金币还差 '+(cost-this.stock)+'，等待下一次产出')
  if(n===12&&this.wood<20)return this.say('木头还差 '+(20-this.wood))
  this.stock-=cost
  if(n===12){this.wood-=20;this.built=3}
  if(n===14)this.built=4
  this.enter(n+1)
 }
 path=[[1,3]]
 volleyHits=0
 target:number[]=[];guards=0;volley=0;slide=0;advanceTime=0
 get front(){return this.path[this.path.length-1]}
 options(){
  const [x,y]=this.front
  return [[x,y+2],[x+1,y+1],[x-1,y+1]].filter(([a,b])=>b<=20&&Math.abs(4-a)<=20-b&&Math.abs(a*96-b*16.96)<122)
 }
 march(a:number,b:number){
  if(this.target.length||!this.options().some(([x,y])=>a===x&&b===y))return
  if(this.stock<10)return this.say('金币不足，等待补给')
  this.stock-=10;this.target=[a,b];this.slide=.92;this.volley=0
  this.guards=b===20?8:b%4===0?0:3
 }
 pushFront(dt:number){
  if(!this.target.length)return
  if(this.slide>0){this.slide-=dt;return}
  if(this.guards>0){
   this.volley-=dt
   if(this.volley<=0){this.volley=.55;this.volleyHits=Math.min(this.guards,this.units>=10?2:1);this.guards-=this.volleyHits}
   return
  }
  if(this.volley>0){this.volley-=dt;return}
  if(!this.advanceTime)this.advanceTime=.48
  this.advanceTime=Math.max(0,this.advanceTime-dt)
  if(this.advanceTime>0)return
  const [x,y]=this.target
  this.path.push([x,y]);this.target=[]
  if(y%4===0&&y!==20)this.reward()
  if(y===20){this.fight=0;this.enter(17)}
 }
 tick(dt:number){
  this.ttl-=dt
  if(this.lost)return
  if(this.n===25){this.time+=dt;this.construction(dt);return}
  if(this.n===24){
   const prev=this.time
   this.time+=dt
   if(this.time>=9.8){this.returnHome();return}
   for(let i=0;i<3;i++){
    const at=5.45+i*.4
    if(prev<at&&this.time>=at)this.tone(620+i*140)
   }
   return
  }
  this.time+=dt
  if(this.n===1)this.approach()
  if(this.n===4){this.level.tick(dt);return}
  if(this.fight===2){this.assault.tick(dt);return}
  if(this.n===17){
   if(this.rescue<0)return
   const prev=this.rescue
   this.rescue+=dt
   for(const [at,hz] of [[1.44,740],[1.62,880],[1.83,1100],[2.07,1320],[4.72,660],[4.87,990]])
    if(prev<at&&this.rescue>=at)this.tone(hz)
   if(this.rescue>=5.9)this.advance()
   return
  }
  if(this.n>=5){
   if((this.depot+=dt)>=5){this.depot-=5;this.stock+=5*(1+this.count(2))}
   if(this.built&&(this.train+=dt)>=15){this.train-=15;this.units=Math.min(20,this.units+1)}
  }

  if(this.n===11&&this.time>=7.4)this.wood=20
  if(wait[this.n]&&this.time>=wait[this.n])this.advance()
 }
}
export const UNIT_SCALE = 0.75 * 1.5
