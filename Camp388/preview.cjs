const fs=require('fs'),ts=require('node:module').stripTypeScriptTypes
const src=['First','Campaign','BoardView','FirstView','Board','StoryBoard','BattleBoard']
 .map(n=>ts(fs.readFileSync('assets/scripts/'+n+'.ts','utf8'))
  .replace(/^import .*$/gm,'').replaceAll('export ','').replace(/[ \t]+$/gm,'')).join('\n')+`
// The canvas preview needs no Creator scene loader. It switches controllers
// at the same campaign boundaries and keeps only the live state and clock.
class PreviewSession{
 constructor(g){this.g=g;this.current=new StoryBoard(g,new Campaign())}
 get c(){return this.current.c}
 get hits(){return this.current.hits}
 sync(){
  const board=this.current,name=boardScene(board.c)
  if(board.sceneName===name)return
  const Controller=name==='Battle'?BattleBoard:StoryBoard
  this.current=new Controller(this.g,board.c)
  this.current.clock=board.clock
 }
 draw(dt){this.sync();this.current.draw(dt);this.sync()}
 tap(x,y){this.current.tap(x,y);this.sync()}
}
`
fs.writeFileSync('Legacy-2D.html',`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>营地防线 · 前两关</title><style>body{margin:0;background:#172222;display:grid;place-items:center;height:100dvh}canvas{width:min(100vw,56.25dvh);touch-action:none}</style><canvas width="720" height="1280"></canvas><script>
${src}
const cv=document.querySelector('canvas'),ctx=cv.getContext('2d')
const pics={}
for(const role of ['Battle','Build','Skip','Panel','Officer','HeroA','Soldier']){
 const pic=pics[role]=new Image()
 pic.src='assets/resources/Dialogue/'+role+'.png'
}
const board=new PreviewSession({
actionMarker(key,x,y,k){
 if(!pics[key].naturalWidth)return false
 ctx.drawImage(pics[key],x-80*k,y-82*k,160*k,188*k)
 return true
},
skipPanel(x,y){
 if(!pics.Skip.naturalWidth)return false
 const scale=720/940
 ctx.drawImage(pics.Skip,x-110*scale,y-72*scale,220*scale,144*scale)
 return true
},
dialoguePanel(role,size){
 if(!pics.Panel.naturalWidth)return false
 if(pics[role]?.naturalWidth)ctx.drawImage(pics[role],role==='Officer'?24:696-size,989-size,size,size)
 ctx.drawImage(pics.Panel,0,946,720,299)
 return true
},
clear(){ctx.clearRect(0,0,720,1280)},
rect(x,y,w,h,k,r){ctx.fillStyle=k;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()},
poly(p,k){ctx.beginPath();for(let v of p)ctx.lineTo(...v);ctx.fillStyle=k;ctx.fill()},
line(x,y,a,b,w,k){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.lineWidth=w;ctx.strokeStyle=k;ctx.stroke()},
label(x,y,s,size,k,anchor=.5){ctx.font='bold '+size+'px sans-serif';ctx.fillStyle=k;ctx.textAlign=anchor===0?'left':anchor===1?'right':'center';ctx.textBaseline='middle';ctx.fillText(s,x,y)}
})
cv.onpointerdown=e=>{let r=cv.getBoundingClientRect();board.tap((e.clientX-r.left)*720/r.width,(e.clientY-r.top)*1280/r.height)}
let prev=performance.now();function frame(now){board.draw(Math.min(.1,(now-prev)/1000));prev=now;requestAnimationFrame(frame)}requestAnimationFrame(frame)
</script>`)
const PreviewSession=new Function(src+';return PreviewSession')()
const b=new PreviewSession(new Proxy({},{get:()=>()=>{}})),c=b.c
const assert=require('assert')
const scenes=[b.current.sceneName]
for(let i=0;i<100;i++)b.draw(.1)
let failed=false,seen=new Set()
for(let i=0;i<2400&&c.n!==24;i++){
 b.draw(.1);seen.add(c.n)
 if(scenes.at(-1)!==b.current.sceneName)scenes.push(b.current.sceneName)
 if(c.n===4){if((c.level.teaching||c.level.won)&&b.hits.length)b.tap(...b.hits[0].slice(0,2));continue}
 if(c.fight){
  const f=c.assault
  if((f.won||f.briefing==='objective')&&b.hits.length)b.tap(...b.hits[0].slice(0,2))
  // The campaign disables HQ protection. Build the turret south of HQ once the camera returns.
  else if(!f.locked&&!f.won&&!f.lost&&!f.purchases)b.tap(360,922)
 }
 else if(c.n===17&&c.rescue>=0)continue
 else if(b.hits.length&&![9,10,11,13,15,18,19,20,21,22,23].includes(c.n))b.tap(...b.hits[0].slice(0,2))
}
assert(c.level.kills===c.level.total&&c.level.purchases===3)
assert(c.assault.won&&c.assault.base.hp===0&&c.n===24&&c.built===4&&c.wood===0&&c.stock>=0)
assert.deepEqual(scenes,['Story','Battle','Story','Battle','Story'])
assert.strictEqual(b.c,c)
console.log('PASS',Array.from(seen),c.n)

// Return to town and complete the mission from the normal campaign.
b.draw(9.9);b.draw(1)
assert.equal(c.n,25)
const press=(x,y)=>{b.tap(x,y);b.draw(0)}
press(350,1080);assert.equal(c.panel,"incoming");b.draw(2);press(150,184);b.draw(.9);press(573,938);b.draw(.7);assert.equal(c.panel,"pin");press(495,767)
assert.equal(c.panel,'castle')
const before=c.stock
c.startWork()
assert.equal(c.remaining,0)
press(360,863);b.draw(.7);press(360,863);press(360,863)
assert.deepEqual([c.wood,c.stone,c.stock,c.remaining],[100,100,before,3])
b.draw(2.99);assert.equal(c.barracksLevel,1)
b.draw(.01);assert.equal(c.barracksLevel,1)
assert.equal(c.panel,"gift");b.draw(60);press(15,15);assert.equal(c.panel,"gift");press(...b.hits.at(-1).slice(0,2));assert.equal(c.barracksLevel,2);b.draw(1.3);assert.equal(c.panel,"unlocked");press(360,640);assert.equal(c.panel,"unlocked");b.draw(60);assert.equal(c.panel,"unlocked");assert(!c.missileUnlocked);press(280,300);assert.equal(c.panel,"return");press(228,1157);b.draw(.7);press(360,863);press(360,863)
assert.deepEqual([c.wood,c.stone,c.stock,c.remaining],[0,0,before-100,5])
b.draw(4.99);assert.equal(c.castleLevel,1)
b.draw(.01);b.draw(60);assert.equal(c.castleLevel,1);assert.equal(c.panel,"gift");press(...b.hits.at(-1).slice(0,2));assert.equal(c.castleLevel,2)
assert.equal(c.panel,"celebrate");b.draw(10.5);assert(c.missileUnlocked);assert.equal(c.panel,"unlocked");b.draw(1.2);press(360,1100);press(223,1157);b.draw(.9);press(573,938);press(360,857);press(150,180);b.draw(.9);press(573,938)
assert.deepEqual([c.diamonds,c.tickets,c.claimed],[50,5,true])
console.log('PASS campaign to home, prerequisites, 3s and 5s timers, inventory and single claim')

const side=new PreviewSession(b.g)
side.c.enter(24);side.c.returnHome();side.draw(1)
side.tap(360,1080);side.draw(2);side.tap(150,184);side.draw(1)
side.tap(573,1032);side.draw(.7);assert.equal(side.c.panel,'pin')
side.tap(346,572);side.draw(0);assert.equal(side.c.panel,'barracks')
console.log('PASS direct rifle camp objective')

for(const target of [4,16]){
 const session=new PreviewSession(b.g)
 const story=session.current
 story.jump(target);session.draw(.1)
 const battle=session.current,state=session.c
 assert.equal(battle.sceneName,'Battle')
 assert.strictEqual(story.c,state)
 assert.equal(battle.clock,.1)
 story.draw(.1)
 assert.equal(state.time,.1,'inactive controller must not tick the campaign')
 battle.exitOpen=true
 session.tap(470,717)
 assert.equal(session.current.sceneName,'Story')
 assert.equal(state.n,target===4?3:16)
 assert.equal(state.fight,0)
 assert.strictEqual(session.c,state)
 assert.equal(session.current.clock,.1)
 assert.equal(session.hits.length,0)
}
console.log('PASS scene transitions, standalone battle entries and exit to story')
