const assert=require('node:assert/strict')
const src=['First','Campaign'].map(n=>require('node:module').stripTypeScriptTypes(require('fs').readFileSync('assets/scripts/'+n+'.ts','utf8')).replace(/^import .*$/gm,'').replaceAll('export ','')).join('\n')
const Campaign=new Function(src+';return Campaign')()
const c=new Campaign(),chasing=c.swarm.slice()
assert.equal(chasing.length,4);assert.equal(c.survivors,3)
for(let i=0;i<270;i++){
 c.tick(.05)
 if(c.gate>0)for(let j=0;j<3;j++)assert(c.runner(j)[1]>-78.38||c.runner(j)[0]<32)
}
const staging=new Campaign()
staging.enter(2)
for(const [at,armed] of [[7.7,[false,false,false]],[8.5,[false,true,false]],[9.1,[false,true,true]],[11,[false,true,true]],[12.8,[true,true,true]]]){
 staging.time=at-8
 const poses=[0,1,2].map(i=>staging.deployment(i))
 assert.deepEqual(poses.map(p=>p.armed),armed)
 if(at===11)assert(poses.slice(1).every(p=>!p.moving&&p.fireAt<at))
 if(at===12.8)assert(poses.slice(1).every(p=>p.v<poses[0].v))
}
assert.equal(c.n,3);assert.equal(c.survivors,2);assert.equal(c.gate,1)
assert.equal(c.soldiers.length,2)
assert.equal(c.stock,150);assert.equal(c.level,undefined)
c.advance();assert.equal(c.n,4);assert.equal(c.level.stock,170);assert.equal(c.stock,150)
c.tick(20);c.advance();assert.equal(c.n,4)
assert.equal(c.level.lesson,0);assert.equal(c.level.spawned,0)
for(let i=0;i<8;i++){
 const f=c.level
 assert.equal(f.lesson,i)
 if(f.focus){c.tick(15);assert.equal(f.spawned,0);f.buy(f.focus);c.tick(1)}else f.nextLesson()
}
c.tick(90);c.advance();assert.equal(c.n,9)
c.tick(4);assert.equal(c.n,9)
c.tick(4);assert.equal(c.n,10)
c.tick(4.6);assert.equal(c.n,11)
c.tick(7);assert.equal(c.wood,0)
c.tick(1);assert.equal(c.n,12);assert.equal(c.wood,20)
c.tick(10);assert.equal(c.n,12)
c.advance();assert.equal(c.wood,0);assert.equal(c.built,3)
c.tick(5.6);assert.equal(c.n,14)
c.tick(10);assert.equal(c.n,14);const gold=c.stock
c.advance();assert.equal(c.stock,gold-20);assert.equal(c.built,4)
c.tick(2);assert.equal(c.n,15);assert.equal(c.fight,0)
c.tick(9.5);assert.equal(c.n,16)
c.tick(8);assert.equal(c.fight,0)
c.advance();assert.equal(c.fight,2)
console.log('PASS escape, gate, battle, N09')
