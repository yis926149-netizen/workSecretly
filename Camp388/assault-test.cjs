const assert=require('node:assert/strict')
const {First}=require('./assets/scripts/First.ts')
const f=new First(true)
const camps=f.tiles.filter(p=>p.built&&p.kind===2)
assert.equal(camps.length,2)
const site=f.tiles.find(p=>p.seen>=0&&!p.built&&p.kind===1)
f.buy(site);assert.equal(f.stock,170)
f.tick(1.6);assert.equal(f.briefing,'objective')
f.tick(10);assert.equal(f.frame,0)
f.confirmObjective();f.tick(1.5);f.buy(site);assert.equal(f.stock,170)
f.tick(.11);assert.equal(f.briefing,'playing')
f.buy(site);assert.equal(f.stock,120)
const officerStart=f.officer.y
f.tick(1)
assert(f.officer.walking&&f.officer.y<officerStart)
assert.equal(f.spawned,2)
assert.notEqual(f.enemies[0].x,f.enemies[1].x)
f.tick(39/30)
assert.equal(f.spawned,4)
f.tick(80/30);assert.equal(f.soldiers,0)
f.tick(1/30);assert.equal(f.soldiers,2)
const first=f.allies[1],y=first.y
f.tick(.5);assert(first.y<y)
f.tick(9.5);assert.equal(f.produced,6);assert(f.soldiers>5)
assert(f.kills>0)
let officerFired=false
for(let i=0;i<2700&&!f.won;i++){
 f.tick(1/30)
 if(f.shots.some(s=>s.to===f.base&&s.from.x===f.officer.x&&s.from.y===f.officer.y&&s.damage===6))officerFired=true
}
assert(officerFired)
assert(f.won&&f.base.hp===0)
const idle=new First(true)
idle.tick(2);idle.confirmObjective();idle.tick(2)
idle.tiles.filter(p=>p.kind===2).forEach(p=>p.built=false)
idle.tick(91);assert(!idle.won&&idle.base.hp===idle.base.max)
console.log('PASS camera lock, construction, unlimited training, interception, advance, base destruction',f.frame/30,f.kills,f.soldiers)

const perimeter=new First(true)
assert.equal(perimeter.hq.y-perimeter.base.y,9)
const sectors=new Set()
for(let i=0;i<8;i++){
 perimeter.spawn()
 const z=perimeter.enemies.at(-1)
 sectors.add(Math.round(Math.atan2(z.x,-z.y)*4/Math.PI+8)%8)
}
assert.equal(sectors.size,8)
const scout={...first,hp:first.max,x:0,y:-7,shot:0,next:0,walking:true}
const flank={...perimeter.enemies[0],x:1,y:-6}
perimeter.allies=[scout];perimeter.enemies=[flank]
perimeter.fight()
assert.equal(perimeter.shots[0].to,flank)
assert(!scout.walking)
flank.pending=flank.hp
scout.next=scout.shot=0
perimeter.fight()
assert.equal(perimeter.shots.length,1)
perimeter.enemies=[]
perimeter.fight()
assert.equal(perimeter.shots.at(-1).to,perimeter.base)
console.log('PASS eight directions, distance, flank before base, wait for impact')


assert.equal(f.reinforcementCount,40)
const siege=new First(true)
for(const [hp,count] of [[476,0],[475,1],[474,1],[317,1],[316,2],[315,2]]){
 siege.hit(siege.base,siege.base.hp-hp)
 assert.equal(siege.baseWaves,count)
 assert.equal(siege.spawned,0)
}
for(let frame=0;frame<150;frame++){
 siege.frame=frame
 siege.tickReinforcements()
 assert.equal(siege.spawned,Math.min(40,1+Math.floor(frame/3)))
}
for(const start of [0,20]){
 const group=siege.enemies.slice(start,start+20)
 const near=z=>Math.hypot(z.x-siege.base.x,z.y-siege.base.y)<2.3
 assert.equal(group.filter(near).length,10)
 assert(group.every((z,i)=>near(z)===(i%2===0)))
 const field=group.filter(z=>!near(z))
 for(const side of [-1,1]){
  const flank=field.filter(z=>side*z.x>0)
  assert.equal(flank.length,5)
  assert(flank.some(z=>z.y<-5)&&flank.some(z=>z.y>2)&&flank.some(z=>z.y>-5&&z.y<-2))
 }
}
assert.equal(siege.nextSpawn,30)
siege.spawn()
assert.equal(siege.enemies[40].x,-.45)
const burst=new First(true)
burst.hit(burst.base,650)
assert.equal(burst.baseWaves,2)
console.log('PASS 40 staggered reinforcements, 10 defenders and 10 field spawns per group, normal schedule preserved')
