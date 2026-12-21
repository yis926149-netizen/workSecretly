// One world unit is the distance between adjacent hex centres. Times in simulation frames (30 Hz).
export const edges=[[0,1],[1,0],[1,-1],[0,-1],[-1,0],[-1,1]]
export const prices=[0,50,60,80,25]
export const titles=['主堡','物资点','兵营','炮台','问号地块','空地']
type Point={x:number,y:number}
type Role='hq'|'officer'|'soldier'|'gun'|'zombie'
type ZombieKind='normal'|'mini'|'brute'
const wave:ZombieKind[]=['normal','mini','normal','brute','normal','mini','normal','mini','brute','normal']
const vitality={mini:.5,normal:1,brute:1.75}
function zombie(index:number,x:number,y:number,base:number){
 const z=unit('zombie',x,y)
 z.kind=wave[index%wave.length]
 z.hp=z.max=z.trail=Math.round(base*vitality[z.kind])
 return z
}
function unit(role:Role,x:number,y:number){
 const max={hq:100,officer:500,soldier:20,gun:40,zombie:30}[role]
 return {role,kind:"normal" as ZombieKind,x,y,max,hp:max,yaw:0,next:0,flash:0,shot:0,walking:false,speed:0,burst:false,pending:0,stun:0,kickX:0,kickY:0,trail:max,lane:0}
}
type Fighter=ReturnType<typeof unit>
type Plot=Point & {q:number,r:number,kind:number,seen:number,owned:boolean,finish:number,built:boolean,training:number,gun?:Fighter}
function dist(a:Point,b:Point){return Math.hypot(a.x-b.x,a.y-b.y)}
function closest(a:Point,list:Fighter[],range:number){
 let result:Fighter|undefined
 for(const b of list){
  const d=dist(a,b)
  if(b.hp>0&&d<=range){result=b;range=d}
 }
 return result
}
export class First {
 readonly trainingFrames=5*30
 readonly total=50
 nextSpawn=450
 // Interactive campaign: explanations wait for acknowledgement, actions for completion.
 lesson=-1
 lessonTime=0
 get teaching(){return this.lesson>=0&&this.lesson<8}
 get actionIndex(){return [2,4,6].indexOf(this.lesson)}
 get building(){return this.teaching&&this.actionIndex>=0&&!!this.guide[this.actionIndex].finish}
 nextLesson(){
  if(!this.teaching||this.actionIndex>=0)return
  this.lesson++;this.lessonTime=0
 }
 get reinforcements(){return this.won&&this.kills<this.total}
 lost=false; protectHQ=true
 victoryTime=0
 sfx=(kind:'officer'|'blast'|'rifle'|'cannon'|'impact'|'kill'|'breach')=>{}

 frame=0; remainder=0; stock=170; spawned=0; kills=0; won=false; purchases=0
 tiles:Plot[]=[]; guide:Plot[]=[]
 hq=unit('hq',0,0); officer=unit('officer',0,.56)
 allies:Fighter[]=[this.officer]; enemies:Fighter[]=[]
 effects:{kind?:ZombieKind,x:number,y:number,start:number,officer:boolean,heavy:boolean,kill:boolean,emitted?:boolean}[]=[]
 shots:{officer:boolean,gunYaw?:number,from:Point,to:Fighter,damage:number,end:number}[]=[]
 debris:{body:Fighter,end:number}[]=[]
 message=''; until=0; sound=(hz:number)=>{}
 assault=false
 base=unit('hq',0,-9)
 briefing:'outbound'|'objective'|'return'|'playing'='playing'
 panTime=0
 produced=0
 get locked(){return this.briefing!=='playing'}
 confirmObjective(){
  if(this.briefing!=='objective')return
  this.briefing='return';this.panTime=0
 }
 constructor(assault=false){
  this.assault=assault
  for(let q=-6;q<=6;q++)for(let r=-6;r<=6;r++){
   const ring=Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))
   if(ring>6)continue
   const index=edges.findIndex(([u,v])=>q===u&&r===v)
   // Keep tutorial plots fixed. One mystery plot north of HQ, then scattered outer plots.
   const mystery=(q+3*r+2*ring+60)%5===0
   const kind=!ring?0:ring===1?[3,2,1,4,3,assault?2:1][index]:mystery?4:1+(q+2*r+30)%3
   const tile={q,r,x:q*Math.sqrt(3)/2,y:r+q/2,kind,seen:ring<=1?0:-1,owned:ring<=1,finish:0,built:!ring,training:0}
   if(assault&&dist(tile,this.base)<1.1)continue
   this.tiles.push(tile)
   if([5,1,4].indexOf(index)>=0)this.guide[[5,1,4].indexOf(index)]=tile
  }
  if(assault){
   this.briefing='outbound'
   this.base.max=this.base.hp=this.base.trail=950
   this.nextSpawn=30
   this.officer.yaw=180
   // The two completed camps in the inner city carry over to the assault.
   for(const tile of this.tiles)if(tile.owned&&tile.kind===2)this.complete(tile)
  }
 }
 get preparing(){return !this.assault&&this.frame<450}
 get countdown(){return Math.ceil((450-this.frame)/30)}
 get rate(){return 3+2*this.tiles.filter(p=>p.built&&p.kind===1).length}
 get soldiers(){return this.allies.filter(a=>a.role==='soldier'&&a.hp>0).length}
 get step(){if(this.assault)return 6;if(this.teaching)return this.actionIndex<0?0:2*this.actionIndex+1;return this.frame>=450||this.purchases>=3?6:Math.max(this.purchases*2,Math.min(Math.floor(this.frame/75),this.purchases*2+1))}
 get focus(){return this.step%2?this.guide[(this.step-1)/2]:undefined}
 buy(p:Plot){
  if(this.locked||this.won||this.lost||this.tiles.indexOf(p)<0||p.seen<0||p.built||p.finish||this.step<6&&this.focus!==p)return
  const cost=prices[p.kind]
  if(this.stock<cost){this.message=titles[p.kind]+'还差 '+(cost-this.stock)+' 物资';this.until=this.frame+30;return}
  // Roll only after validation. A destroyed turret retains its normal rebuild cost.
  if(p.kind===4){
   // Six equal buckets: three empty, one per building. Kind 5 is claimed land.
   const roll=Math.floor(Math.random()*6)
   p.kind=roll<3?5:roll-2
  }
  this.stock-=cost;p.finish=this.frame+30;this.purchases++;this.until=0;this.sound(440)
  if(this.preparing&&p===this.guide[1]){
   this.stock+=20;this.message='兵营翻面，教学补给 +20 物资';this.until=this.frame+36
  }
 }
 complete(p:Plot){
  if(this.teaching&&p===this.focus){this.lesson++;this.lessonTime=0}
  p.built=p.owned=true;this.sound(640)
  if(p.kind===3){p.gun=unit('gun',p.x,p.y);this.allies.push(p.gun)}
  for(const t of this.tiles)if(t.seen<0&&dist(p,t)<1.01){t.seen=this.frame}
  this.sound(820)
 }
 private baseWaves=0
 private addAssaultZombie(x:number,y:number){
  const z=zombie(this.spawned,x,y,24)
  z.speed=.65
  this.enemies.push(z);this.spawned++
 }
 private reinforcementCount=0
 private nextReinforcement=0
 private reinforceBase(){
  while(this.baseWaves<2&&this.base.hp*(2+this.baseWaves)<=this.base.max)this.baseWaves++
 }
 private tickReinforcements(){
  if(this.reinforcementCount>=20*this.baseWaves||this.frame<this.nextReinforcement)return
  const i=this.reinforcementCount++
  // Alternate ten defenders with ten field spawns. Mirror the second group.
  const slot=Math.floor(i%20/2),mirror=i<20?1:-1
  if(i%2===0){
   const angle=((slot*7%10)-4.5)*Math.PI/9
   const radius=slot%2?1.6:2.05
   this.addAssaultZombie(this.base.x+mirror*radius*Math.sin(angle),this.base.y-.2+radius*Math.cos(angle))
  }else{
   const [x,y]=[[-3.1,-6.5],[3.6,-2.2],[-1.5,2.9],[2,-4.8],[-3.7,.6],
    [3.3,-6.1],[-2.2,-3.5],[1.8,3.1],[-3.5,-1.5],[3.6,1.2]][slot]
   this.addAssaultZombie(mirror*x,y+(i<20?0:.34))
  }
  this.nextReinforcement=this.frame+3
 }
 spawn(){
  if(this.assault){
   // Keep pressure on the road and rotate the second spawn around the home camp.
   const wave=(this.spawned-this.reinforcementCount)/2
   const angle=(wave*3%8)*Math.PI/4+.12*Math.sin(wave)
   const radius=4.6+.2*(wave%3)
   this.addAssaultZombie([-.45,.45,0][wave%3],this.base.y+.65)
   this.addAssaultZombie(radius*Math.sin(angle),-radius*Math.cos(angle))
   this.nextSpawn=this.frame+39
   return
  }
  const i=this.spawned
  // Preserve the opening eight, then increase pressure continuously.
  const ramp=Math.min(1,Math.max(0,(i-7)/42))
  const a=((i*3)%8)*Math.PI/4+.67+Math.floor(i/8)*.22
  const radius=4.1+.17*(i%3)
  const z=zombie(i,radius*Math.sin(a),-radius*Math.cos(a),24+Math.round(22*ramp))
  z.speed=.44+.2*ramp
  this.enemies.push(z);this.spawned++
  this.nextSpawn=this.frame+(i<7?(i%2===0?5:50):Math.round(39-13*ramp))
 }
 hit(b:Fighter,amount:number,from?:Point,heavy=false,officer=false){
  if(!b.hp)return
  b.trail=b.flash+6>this.frame?b.trail:b.hp
  b.hp=Math.max(b===this.officer||(b===this.hq&&(this.protectHQ||this.teaching||this.locked))?1:0,b.hp-amount)
  b.flash=this.frame+5
  if(b===this.base){
   if(this.assault&&b.hp>0)this.reinforceBase()
   this.effects.push({kind:b.kind,x:b.x,y:b.y,start:this.frame,officer,heavy,kill:!b.hp})
   this.sfx('impact')
   return
  }
  if(b.role==='zombie'){
   this.effects.push({kind:b.kind,x:b.x,y:b.y,start:this.frame,officer,heavy,kill:!b.hp})
   if(from){
    const k=(heavy?.13:.055)/Math.max(.01,dist(b,from))
    b.kickX=(b.x-from.x)*k;b.kickY=(b.y-from.y)*k
    b.stun=this.frame+(heavy?4:1)
   }
   this.sfx(heavy?'blast':b.hp?'impact':'kill')
  }else if(b===this.hq)this.sfx('breach')
  if(b.hp)return
  this.debris.push({body:b,end:this.frame+24})
  if(b.role==='zombie'){this.stock+=5;this.kills++}
  if(b.role==='gun'){
   const p=this.tiles.find(t=>t.gun===b)!
   p.gun=undefined;p.built=false;p.finish=0;this.sound(66)
  }
 }
 face(a:Fighter,b:Point,speed=0){
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)
  a.yaw=Math.atan2(dx,dy)*180/Math.PI
  if(speed&&d>.001){a.walking=true;a.x+=dx/d*speed/30;a.y+=dy/d*speed/30}
 }
 fight(){
  for(const a of this.allies){
   a.walking=false
   const gun=a.role==='gun',off=a===this.officer
   const range=gun?3.25:off?2.35:2.15
   // Reserve damage in flight so several units do not waste a volley on a dying enemy.
   let b:Fighter|undefined,nearest=range,awaitingHit=false
   for(const z of this.enemies){
    const d=dist(a,z)
    if(z.pending>=z.hp){if(d<=range)awaitingHit=true;continue}
    if(d<=nearest){nearest=d;b=z}
   }
   if(!b&&this.assault&&(off||a.role==='soldier')){
    if(awaitingHit)continue
    if(dist(a,this.base)<=range)b=this.base
    else{
     a.burst=false
     if(this.frame>=a.shot)this.face(a,{x:a.lane,y:this.base.y},1.22)
     continue
    }
   }
   if(!b){
    a.burst=false
    const goal=closest(a,this.enemies,99)
    if(goal&&a.role==='soldier'&&this.frame>=a.shot){
     const d=Math.max(.01,dist(goal,this.hq))
     const x=goal.x/d,y=goal.y/d
     // Allow soldiers to cross the camp to cover the opposite edge.
     if(Math.hypot(x-a.x,y-a.y)>.08)this.face(a,{x,y},1.5)
    }
    continue
   }
   if(a.shot<=this.frame||a.next<=this.frame)this.face(a,b)
   if(this.frame<a.next)continue
   const damage=gun?14:off?6:4
   a.next=this.frame+(gun?27:a.burst?21:5)
   a.burst=!gun&&!a.burst
   a.shot=this.frame+(gun?7:5)

   b.pending+=damage
   this.shots.push({officer:off,gunYaw:gun?a.yaw:undefined,from:{x:a.x,y:a.y},to:b,damage,end:this.frame+3})
   this.sfx(gun?'cannon':off?'officer':'rifle')
  }
  for(const s of this.shots)if(s.end===this.frame){
   s.to.pending-=s.damage
   const heavy=s.gunYaw!==undefined
   this.hit(s.to,s.damage,s.from,heavy,s.officer)
   if(heavy)for(const z of this.enemies){
    if(z!==s.to&&dist(z,s.to)<.72)this.hit(z,6,s.from,true)
   }
  }
  this.shots=this.shots.filter(s=>s.end>this.frame)
  for(const z of this.enemies){
   if(!z.hp)continue
   z.walking=false
   if(z.stun>this.frame)continue
   const target=closest(z,this.allies.slice(1),1)||this.hq
   if(dist(z,target)>1){
    this.face(z,target,z.speed)
    // Leave room for the preceding attacker in the same lane.
    if(this.enemies.some(other=>other!==z&&dist(other,this.hq)<dist(z,this.hq)&&dist(other,z)<.38)){
     const u=z.x;z.x-=z.y*.012;z.y+=u*.012
    }
    continue
   }
   this.face(z,target)
   if(this.frame>=z.next){
    z.next=this.frame+48;z.shot=this.frame+7;this.hit(target,4)
    if(target===this.hq&&dist(z,this.officer)<=1)this.hit(this.officer,5)
   }
  }
  this.enemies=this.enemies.filter(b=>b.hp)
  this.allies=this.allies.filter(b=>b.hp)
  this.effects=this.effects.filter(e=>this.frame-e.start<(e.heavy?12:e.officer?10:7))
  this.debris=this.debris.filter(d=>d.end>this.frame)
 }
 tick(dt:number){
  if(this.won||this.lost){this.victoryTime+=dt;return}
  if(this.locked){
   this.panTime+=dt
   if(this.panTime>=1.6&&this.briefing!=='objective'){
    this.briefing=this.briefing==='outbound'?'objective':'playing'
    this.panTime=0
   }
   return
  }
  if(this.teaching)this.lessonTime+=dt
  this.remainder+=dt*30
  while(!this.won&&this.remainder>=.99999999){
   // Reserve enough time for each build. The supply plot completes by frame 210, so the cannon is affordable by 390.
   if(this.teaching&&!this.building&&this.frame>=[180,270,419,449][this.purchases]){
    this.remainder=0;break
   }
   this.remainder--;this.frame++
   if(!this.assault&&this.frame===420)this.sound(290)
   if(!this.preparing&&this.frame>=this.nextSpawn)this.spawn()
   for(const p of this.tiles){
    if(p.finish===this.frame)this.complete(p)
    else if(p.built&&p.kind===2&&(this.assault||this.soldiers<5)&&++p.training>=this.trainingFrames){
     const soldier=unit('soldier',p.x,p.y+(this.assault?-.35:.35))
     soldier.lane=(((this.produced*5)%9)-4)*.39
     this.produced++
     this.allies.push(soldier);p.training=0;this.sound(720)
    }
   }
   if(this.frame%30===0)this.stock+=this.rate
   if(!this.preparing)this.fight()
   if(!this.hq.hp&&(!this.assault||this.base.hp>0)){this.lost=true;this.sound(130);return}
   if(this.assault&&this.base.hp>0)this.tickReinforcements()
   if(this.assault?this.base.hp<=0:this.frame>=2700||this.step===6&&this.kills>=this.total){
    this.enemies=[];this.shots=[];this.effects=[];this.won=true;this.sound(960)
   }
  }
 }
}

