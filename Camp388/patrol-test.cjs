const assert=require('node:assert/strict')
const {First}=require('./assets/scripts/First.ts')
const f=new First()
f.tick(14.99);assert.equal(f.spawned,0);assert.equal(f.stock,212)
assert.equal(f.hq.hp,100);assert.equal(f.officer.hp,500)
f.tick(.01);assert.equal(f.spawned,1);assert.equal(f.step,6);assert.equal(f.purchases,0)
const sectors=new Set(),times=[]
while(!f.won){
 if(f.spawned!==times.length){
  const z=f.enemies.at(-1)
  if(f.spawned<=8)sectors.add(Math.floor((Math.atan2(z.y,z.x)+Math.PI)*4/Math.PI))
  times.push(f.frame)
 }
 f.tick(1/30)
}
assert.equal(sectors.size,8)
assert.deepEqual(times.slice(0,8),[450,455,505,510,560,565,615,620])
assert(times.length>50&&2700-times.at(-1)<=39)
for(let i=8;i<times.length;i++)assert(times[i]-times[i-1]<=39&&times[i]-times[i-1]>=26)
assert(f.reinforcements&&f.frame===2700&&f.kills<50)
assert.equal(f.hq.hp,1);const hp=f.officer.hp;f.hit(f.officer,5);assert.equal(f.officer.hp,Math.max(1,hp-5))
for(const delay of [0,10,20,30,40,50]){
 const guided=new First(),cues=new Set()
 guided.sfx=k=>cues.add(k)
 while(!guided.won&&guided.frame<2700){
  if(guided.focus&&guided.frame%75===delay)guided.buy(guided.focus)
  guided.tick(1/30)

 }

 assert(guided.won&&guided.kills===50&&!guided.reinforcements&&guided.hq.hp>1)
 for(const k of ['rifle','officer','cannon','blast','impact','kill'])assert(cues.has(k))
}
// Check the live-fire cadence with one target at a fixed distance.
const burst=new First(),fireFrames=[]
burst.sfx=cue=>{if(cue==='officer')fireFrames.push(burst.frame)}
burst.tick(15);burst.nextSpawn=Infinity
Object.assign(burst.enemies[0],{x:0,y:2,speed:0})
burst.tick(30/30)
assert.deepEqual(fireFrames,[451,456,477])
assert.equal(burst.enemies[0].hp,6)
// Only the close neighbour receives splash. The distant one takes no damage.
const splash=new First()
splash.officer.next=Infinity
splash.tick(15);splash.nextSpawn=Infinity
const site=splash.guide[2]
splash.complete(site)
const target=splash.enemies[0]
Object.assign(target,{x:site.x-2,y:site.y,speed:0})
const near={...target,y:target.y+.55},far={...target,y:target.y+1}
splash.enemies.push(near,far)
splash.tick(4/30)
assert.deepEqual([target.hp,near.hp,far.hp],[10,18,24])
assert(target.stun>splash.frame&&near.stun>splash.frame&&!far.stun)
const g=new First()
g.officer.next=9999;g.tick(15)
g.hit(g.officer,999);assert.equal(g.officer.hp,1)
const tower=g.guide[2];g.buy(tower);g.tick(1)
const gun=tower.gun;assert(gun)
for(let i=0;i<400&&!g.shots.length;i++)g.tick(1/30)
const shot=g.shots.find(s=>s.gunYaw!==undefined)
assert(shot)
const before=shot.to.hp
for(let i=0;i<8;i++)g.hit(gun,5)
assert(!tower.built&&!tower.gun)
g.tick(3/30);assert.equal(shot.to.hp,before-14)
g.stock=80;g.buy(tower);g.tick(1)
assert(tower.gun!==gun&&tower.gun.hp===40&&g.stock<10)
const h=new First()
h.officer.next=9999;h.tick(89.99);assert(!h.won)
h.tick(.01);assert(h.won&&!h.enemies.length)
const cadence=new First()
cadence.nextSpawn=Infinity
cadence.tick(15)
cadence.buy(cadence.guide[1])
cadence.tick(1)
for(let i=0;i<5;i++){
 cadence.tick(149/30);assert.equal(cadence.soldiers,i)
 cadence.tick(1/30);assert.equal(cadence.soldiers,i+1)
}
cadence.tick(10);assert.equal(cadence.soldiers,5)
console.log('PASS one rifleman every 150 frames from completion, cap 5')
const k=new First()
k.nextSpawn=Infinity;k.tick(15);k.buy(k.guide[1]);k.tick(46)
assert.equal(k.soldiers,5);assert.equal(k.guide[1].training,0)
k.hit(k.allies[1],20);k.tick(4.9);assert.equal(k.soldiers,4)
k.tick(.1);assert.equal(k.soldiers,5)
console.log('PASS continuous spawns, 8 sectors, 6 guided runs, sound cues, rebuild, midair hit, immunity, timeout, cap and replacement')
