const assert=require('node:assert/strict')
const {First}=require('./assets/scripts/First.ts')
const f=new First()
assert.equal(f.stock,170)
assert.equal(f.tiles.length,127)
assert.equal(f.tiles.filter(p=>p.seen===0).length,7)
assert.deepEqual(f.tiles.map(p=>p.kind),new First().tiles.map(p=>p.kind))
const [a,b,t]=f.guide
f.tick(2.5)
f.buy(b);assert.equal(f.stock,176)
f.buy(a);f.buy(a);assert.equal(f.stock,126)
f.tick(29/30);assert(!a.built)
f.tick(1/30);assert(a.built)
assert.equal(f.rate,5)
for(const p of f.tiles)if(!p.owned)assert.equal(p.seen>=0,Math.hypot(p.x-a.x,p.y-a.y)<1.01)
f.tick(4);f.buy(b)
f.tick(5);assert.equal(f.focus,t)
const balance=f.stock;f.stock=79;const before=f.stock;f.buy(t);assert.equal(f.stock,before);assert(f.message.includes('还差'))
f.stock=balance;f.buy(t);assert(f.preparing);f.tick(1.5);assert.equal(f.spawned,0);assert.equal(f.step,6)
f.tick(1);assert.equal(t.gun.max,40);assert.equal(t.gun.hp,40)
f.tick(1.5);assert.equal(f.soldiers,1)
assert.equal(f.stock,170+20+16*3+13*2+5*f.kills-190)
const more=f.tiles.find(p=>p.seen>=0&&!p.built&&p.kind===1)
f.stock=100;f.buy(more);f.tick(1);assert.equal(f.rate,7)
console.log('PASS prices, guide, income, adjacency, spawn')

const original=Math.random
try{
 for(const [roll,kind] of [[0,5],[.499999,5],[.5,1],[2/3,2],[5/6,3],[.9999,3]]){
  const game=new First(),tile=game.tiles.find(p=>p.kind===4&&p.seen===0)
  assert(tile&&game.tiles.some(p=>p.kind===4&&p.seen<0))
  assert.deepEqual(game.guide.map(p=>p.kind),[1,2,3])
  let calls=0
  Math.random=()=>{calls++;return roll}
  game.buy(tile);assert.equal(game.stock,170)
  game.tick(15);game.stock=24;game.buy(tile)
  assert.equal(tile.kind,4);assert.equal(game.stock,24);assert.equal(calls,0)
  game.stock=100;game.buy(tile);game.buy(tile)
  assert.equal(game.stock,75);assert.equal(tile.kind,kind);assert.equal(calls,1)
  game.tick(1);assert(tile.built)
  if(kind===5){
   assert(tile.owned&&!tile.gun)
   assert.equal(game.rate,3)
   assert(game.tiles.some(p=>p.q===0&&p.r===-2&&p.seen>=0))
   const remaining=game.stock;game.buy(tile);assert.equal(game.stock,remaining)
  }
  if(kind===1)assert.equal(game.rate,5)
  if(kind===2){game.tick(5);assert.equal(game.soldiers,1)}
  if(kind===3)assert(tile.gun)
 }
}finally{Math.random=original}
console.log('PASS mystery cost, lock, single roll and four outcomes')
