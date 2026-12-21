const assert = require('node:assert/strict')
const {First} = require('./assets/scripts/First.ts')
for (const assault of [false,true]) {
 const f = new First(assault)
 while (f.spawned < 50) f.spawn()
 for (let i=0;i<50;i+=10) {
  const group=f.enemies.slice(i,i+10)
  assert.deepEqual(['mini','normal','brute'].map(k=>group.filter(z=>z.kind===k).length),[3,5,2])
  group.forEach((z,j)=>{
   const base=assault?24:24+Math.round(22*Math.max(0,(i+j-7)/42))
   const hp=Math.round(base*{mini:.5,normal:1,brute:1.75}[z.kind])
   assert.deepEqual([z.hp,z.max,z.trail],[hp,hp,hp])
  })
 }
 const stock=f.stock
 for (const kind of ['mini','normal','brute']) f.hit(f.enemies.find(z=>z.kind===kind),12)
 assert.deepEqual(f.enemies.slice(0,4).map(z=>z.hp),[12,0,24,30])
 assert.equal(f.stock,stock+5)
 assert.equal(f.kills,1)
}
console.log('PASS both levels, 3:5:2 per ten, HP ramp, damage and kill reward')
