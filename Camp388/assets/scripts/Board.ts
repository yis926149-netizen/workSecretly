import {drawFirst,dialogue,fireLight,hitLight} from './FirstView'
import {UNIT_SCALE} from './Campaign'
import {Campaign,text,wait} from './Campaign'
// Break at phrase boundaries without changing the campaign text or typewriter timing.
function storyLine(n:number){
 const msg=text[n].split('　')[1]
 const split:Record<number,string>={10:'物资来',13:'我们来',18:'失散',19:'我们得',20:'找回',23:'我们必须'}
 const i=split[n]?msg.indexOf(split[n]):-1
 return i>0?msg.slice(0,i)+'\n'+msg.slice(i):msg
}
const gmRows=[
 ['第一关之前的动画',1,4],
 ['第一关',4,9],
 ['第二关之前的动画',9,16],
 ['第二关',16,0],
 ['第二关胜利后',17,0],
 ['返城升级',25,0]
] as const
export class Board{
 volleySize=0;hitPlayed=false
 c=new Campaign();cx=0;cy=0;clock=0;hits:any[]=[];rev=false;full=false
 g:any;constructor(g:any){this.g=g}
 tap(x:number,y:number){
 if(this.exitOpen){
  if(y>=677&&y<=756){
   if(x>=115&&x<=350)this.exitOpen=false
   if(x>=370&&x<=605){
    this.c.fight===2?this.c.enter(16):this.c.enter(3)
    this.c.fight=0;this.exitOpen=false;this.speed=1;this.hits=[]
   }
  }
  return
 }
 if(this.gmOpen){
  if(y<515||y>1250||x<36||x>684){this.gmOpen=false;return}
  for(let i=0;i<gmRows.length;i++)if(Math.abs(y-568-110*i)<=38){
   const [,start,skip]=gmRows[i]
   if(x>=334&&x<=(skip?477:642))this.jump(start)
   else if(skip&&x>=492&&x<=642)this.jump(skip)
  }
  return
 }
 if(this.c.panel!=='unlocked'&&x>=620&&x<=716&&y>=392&&y<=467){this.gmOpen=true;return}
 const c=this.c
 for(const [a,b,w,h,fn,hexagonal] of this.hits)if(Math.abs(x-a)<=w/2&&Math.abs(y-b)<=h/2&&(!hexagonal||2*Math.abs(x-a)/w+Math.abs(y-b)/h<=1)){fn();this.rev=true;this.full=false;return}
 if(c.n===4)return
 else this.full=true
 }
 speed=1;exitOpen=false
 gmOpen=false
 private jump(target:number){
  this.speed=1
  const tone=this.c.tone
  this.c=new Campaign();this.c.tone=tone
  this.cx=0;this.cy=0;this.clock=0;this.volleySize=0;this.hitPlayed=false
  this.full=false;this.rev=true;this.hits=[];this.gmOpen=false
  if(target===25){this.c.built=4;this.c.enter(24);this.c.returnHome();return}
  if(target!==1)this.c.enter(4)
  if(target===16||target===17){
   this.c.built=4;this.c.enter(16);this.c.advance()
   if(target===17){
    if(this.g.combatSound)this.c.assault.sfx=this.g.combatSound
    this.c.assault.base.hp=0;this.c.assault.won=true;this.c.advance()
   }
  }
  if(target===9){
   this.c.level.lesson=8;this.c.level.won=true
   this.c.level.kills=this.c.level.total
   this.c.advance()
  }
 }
 private gmPanel(){
  const g=this.g
  g.clear()
  g.rect(0,0,720,1280,'#081c25bb',0)
  g.rect(36,408,648,842,'#112c30',26)
  g.label(155,463,'GM  跳转',32,'#ffe2a3')
  g.label(618,463,'关闭',24,'#d4ebe0')
  for(const [i,[label,start,skip]] of gmRows.entries()){
   const y=568+i*110
   g.rect(60,y-46,600,92,'#224247',14)
   g.label(194,y,label,25,'#fff7dc')
   g.rect(334,y-32,skip?143:308,64,'#f7bf60',12)
   g.label(skip?406:488,y,start===1||start===9||start===17?'播放':'进入',25,'#392513')
   if(!skip)continue
   g.rect(492,y-32,150,64,'#37615b',12)
   g.label(567,y,'跳过',25,'#fff9df')
  }
  g.label(360,1222,'选择后将重置本次试玩进度',21,'#b2ccc1')
 }
 draw(dt:number){
  if(this.gmOpen){this.gmPanel();return}
  if(this.exitOpen){
   const g=this.g
   g.clear()
   g.rect(0,0,720,1280,'#09141da8',0)
   if(g.hud?.confirmExit()){g.hudVisible=true;return}
   g.rect(112,510,496,252,'#ffedc3',6)
   g.label(360,562,'退出当前战斗？',32,'#40271b')
   g.label(360,614,'将返回营地，本局进度会重置',23,'#67492b')
   g.rect(152,677,196,80,'#529635',5);g.rect(372,677,196,80,'#ce4723',5)
   g.label(250,717,'继续战斗',25,'#ffffff');g.label(470,717,'退出',25,'#ffffff')
   return
  }
  const f=this.c.fight===2?this.c.assault:this.c.n===4?this.c.level:null
  if(!f||f.won||f.lost||f.teaching||f.locked)this.speed=1
  this.g.speed=this.speed
  this.drawGame(dt*this.speed)
  if(f&&(f.won||f.lost))return
  if(f&&this.g.hudVisible===true&&!f.won){
   this.hits.unshift([360,104,648,152,()=>{}])
   if(!f.teaching&&!f.locked)this.hits.unshift([297,1205,366,74,()=>{}])
   this.hits.unshift([72,62,72,68,()=>{this.exitOpen=true}])
   if(!f.teaching&&!f.locked)this.hits.unshift([551,1205,110,74,()=>{this.speed=3-this.speed}])
  }
  if(this.c.panel==='unlocked')return
  const g=this.g
  g.rect(627,400,81,59,'#172f38de',15)
  g.label(668,430,'GM',25,'#ffda85')
 }

 private skipStory(next:()=>void,y=93){
  const g=this.g,x=627
  if(!g.skipPanel?.(x,y)){
   g.rect(x-69,y-28,138,56,'#ffedcd',5)
   g.label(x+36,y,'❯',23,'#674629')
  }
  g.label(x-11,y,'跳过',26,'#674629',.5,true)
  this.hits.unshift([x,y-4,140,84,next])
 }

 private rescueScene(dt:number){
  const c=this.c,g=this.g,n=c.n,t=c.time,a=c.rescue
  const world=typeof g.stage==='object'&&g.stage?g.stage.rescueScene(c,dt):{base:[360,600],hero:[240,560],officer:[460,600],guard:[360,600]}
  const [x,ground]=world.base,y=ground-45
  const R=(x,y,w,h,color,r=0)=>g.rect(x,y,w,h,color,r)
  const L=(x,y,str,size=26,color='#243133')=>g.label(x,y,str,size,color)
  const disk=(x,y,r,col)=>g.poly(Array.from({length:24},(_,i)=>[x+r*Math.cos(i*Math.PI/12),y+r*Math.sin(i*Math.PI/12)]),col)
  const clamp=(v:number)=>Math.min(1,Math.max(0,v))
  const bubble=([bx,by]:number[],str:string)=>{
   const w=42+str.length*25,h=by-(n===22?158:226)
   bx=Math.max(w/2+10,Math.min(710-w/2,bx))
   R(bx-w/2-2,h-2,w+4,65,'#30342f88',14);R(bx-w/2,h,w,59,'#fffef4',13)
   g.poly([[bx-13,h+56],[bx+13,h+56],[bx,h+75]],'#fffef4')
   L(bx,h+29,str,24)
  }
  if(n===17&&a<0){
   if(t<1.15)return
   const pulse=.5+.5*Math.sin(t*7),r=123+6*pulse
   for(let i=0;i<48;i++){
    const p=i*Math.PI/24,q=(i+1)*Math.PI/24
    const pt=(a:number,d:number)=>[x+d*Math.cos(a),y+d*Math.sin(a)]
    g.poly([pt(p,r),pt(q,r),pt(q,1500),pt(p,1500)],'#10172c92')
    g.line(...pt(p,r),...pt(q,r),4,'#ffde70')
   }
   const h=y-101-8*pulse
   disk(x,h,49,'#ffb12444');disk(x,h,39,'#ffdb61');disk(x,h,33,'#dc5117')
   g.poly([[-21,8],[-16,-13],[-10,-4],[1,-29],[17,-8],[21,10],[11,21],[-10,21]].map(([u,v])=>[x+u,h+v]),'#fff7ac')
   disk(x,h+11,10,'#ffa129')
   R(x-176,h-148,352,94,'#fffef5',13)
   g.poly([[x-13,h-56],[x+13,h-56],[x,h-41]],'#fffef5')
   L(x,h-117,'点击摧毁敌方基地',29);L(x,h-79,'解救被俘的英雄 A',24,'#ab461d')
   const hx=x-11-18*pulse,hy=h+21+18*pulse
   const hand=[[0,0],[7,-3],[28,17],[32,10],[42,11],[47,16],[56,17],[68,32],[65,48],[50,63],[31,59],[6,42],[5,34],[11,30],[25,35],[-3,7]].map(([u,v])=>[hx-u*1.22,hy+v*1.22])
   g.poly(hand,'#fffdf4')
   hand.forEach(([u,v],i)=>{const b=hand[(i+1)%hand.length];g.line(u,v,b[0],b[1],3,'#334039')})
   g.line(hx-62,hy+78,hx-83,hy+58,14,'#79a742')
   this.hits.push([x,y-25,250,283,()=>c.demolish()])
   return
  }
  if(n===17){
   if(a<.18)R(0,0,720,1280,'#fff6cc'+Math.round(172*(1-a/.18)).toString(16).padStart(2,'0'))
   if(a<1.55){
    for(let i=0;i<12;i++){
     const u=clamp((a-i*.029)/1.15),angle=i*2.4
     if(u<=0||u>=1)continue
     const px=x+Math.cos(angle)*110*u,py=y-175*u+Math.sin(angle)*69*u
     disk(px,py,(47+42*u)*Math.sin(Math.PI*u),u<.28?'#f78c24c0':u<.65?'#372d2aba':'#54423c52')
    }
    for(let i=0;i<5;i++)hitLight(g,x+Math.sin(i*4)*58,y+Math.cos(i*4)*37,(a-.058*i)/.66,2.55-i*.26,true,7*i)
    for(let i=0;i<34;i++){
     const u=clamp(a/(.6+i%8*.11)),dir=i*2.4,d=(90+i%6*38)*u
     if(u===1)continue
     const px=x+Math.cos(dir)*d,py=y+Math.sin(dir)*d-370*u*(1-u)
     g.line(px,py,px-18*Math.cos(dir),py-18*Math.sin(dir),6*(1-u),'#ffe788')
    }
   }
   for(let i=0;i<22;i++){
    const age=a-.37-.023*i
    if(age<0)continue
    const p=clamp(age/.77),fly=clamp((age-1.02)/.65)**2
    if(fly>=1)continue
    const px=(x+Math.cos(2.4*i)*p*(84+i%6*28))*(1-fly)+(i%2?601:96)*fly
    const py=(y+Math.sin(2.4*i)*p*90-(480+i%4*50)*p*(1-p))*(1-fly)-45*fly
    const r=(13+i%4)*Math.min(1,age*10)
    if(i%2){
     g.poly([[px-r,py],[px,py-r*1.24],[px+r,py],[px,py+r*1.24]],'#8427af')
     g.poly([[px-r,py],[px,py-r*1.24],[px+r,py],[px,py+4]],'#ef74ff')
    }else{disk(px,py,r,'#ba6514');disk(px,py-2,r*.87,'#ffde39');disk(px-3,py-6,r*.39,'#fff8ad')}
   }
   if(a>2.35&&a<4.3)dialogue(g,'英雄 A','救救我！')
   if(a>4.42&&a<5.24){
    const p=(a-4.42)/.82
    for(let i=0;i<10;i++){
     const dx=Math.sin(i*2.4),dy=Math.cos(i*2.4),d=36+p*82
     g.line(world.hero[0]+dx*d,world.hero[1]-66+dy*d,world.hero[0]+dx*(d+26),world.hero[1]-66+dy*(d+26),6*(1-p),'#fff3a4')
    }
   }
   if(a>5.12)dialogue(g,'英雄 A','得救了！')
  }
  if(n===22&&t>3.6){
   R(228,92,264,64,'#481d16dd',12);L(360,124,'北方据点',30,'#ffe2a3')
   dialogue(g,'据点守卫',t<6.5?'西边的据点失守了！':'召集增援，准备反击！')
  }
  if(n>=18&&n<=21||n===23){
   const officer=n===20
   const [name,msg]=text[n].split('　')
   if(n!==23)bubble(officer?world.officer:world.hero,'· '.repeat(1+Math.floor(t*4)%3).trim())
   const letters=this.full?msg.length:Math.floor(t*17)
   dialogue(g,name,storyLine(n),letters>=msg.length?'点击继续 ▶':'',384,letters)
   this.hits.push([360,640,720,1280,()=>{if(c.n!==n)return;if(letters<msg.length){c.time=msg.length/17+.1;return}c.advance()}])
  }
  if(n>=17&&n<24&&(n>17||a>=0)){
   this.skipStory(()=>{if(c.n===n){c.enter(24);c.time=8.9}})

  }
  if(n===24&&t>=3.6&&t<8.7){
   dialogue(g,'军官','快速打扫战场，\n这些家伙的物资都归我们了')
  }
  if(n===24&&t>=8.9)R(0,0,720,1280,'#fffcf2'+Math.min(255,Math.round((t-8.9)*300)).toString(16).padStart(2,'0'))
 }

 private rifleReveal(dt:number){
  const c=this.c,g=this.g,a=c.time-c.finishedAt-3.1
  const smooth=(v:number)=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)}
  const poly=(pts,k)=>g.poly(pts,k)
  const disk=(x,y,r,k)=>poly(Array.from({length:48},(_,i)=>[x+r*Math.cos(i*Math.PI/24),y+r*Math.sin(i*Math.PI/24)]),k)
  const alpha=(v:number)=>Math.round(Math.min(1,Math.max(0,v))*255).toString(16).padStart(2,'0')
  const label=(y,str,size,opacity=1)=>{
   g.label(360,y+4,str,size,'#27331e'+alpha(opacity*.86))
   g.label(360,y,str,size,'#ffffef'+alpha(opacity))
  }
  if(typeof g.stage==='object'&&g.stage)g.stage.rifleReveal(a,dt)
  else g.rect(0,0,720,1280,'#9dde96')
  // Leave the moving model clear in the centre; fade out to jade at the edges.
  const pos=(angle:number,r:number)=>[360+r*Math.cos(angle),568+1.11*r*Math.sin(angle)]
  for(let i=0;i<48;i++){
   const u=i*Math.PI/24,v=(i+1)*Math.PI/24
   poly([pos(u,465),pos(v,465),pos(v,1000),pos(u,1000)],'#438e77')
  }
  for(let j=0;j<22;j++){
   const r=465-j*15
   const ring=[]
   for(let i=0;i<=48;i++)ring.push(pos(i*Math.PI/24,r))
   for(let i=48;i>=0;i--)ring.push(pos(i*Math.PI/24,r-15.4))
   poly(ring,'#438e77'+alpha(smooth((r-140)/323)))
  }
  for(let i=0;i<15;i++){
   const d=i*Math.PI*2/15+.09*Math.sin(i*73)+.018*a
   poly([pos(d,177),pos(d-.061,950),pos(d+.089,950)],'#faffc81d')
  }
  const bloom=smooth((a-.86)/.14)*(1-smooth((a-1.02)/.29))
  if(bloom>0){
   for(let i=0;i<8;i++)disk(360,570,(205+25*i)*Math.sqrt(bloom),'#fff998'+alpha(.18*bloom))
  }
  for(let j=0;j<16;j++){
   const q=(a*1.15+j*.618)%1,d=j*2.4,r=97+171*q
   const x=360+r*Math.cos(d),y=563+r*.71*Math.sin(d)
   const k=Math.sin(Math.PI*q)
   if(a>.88)g.line(x,y,x+Math.cos(d)*53*k,y+Math.sin(d)*36*k,3,'#fff5a3'+alpha(.72*k))
   if(j%3===0){
    g.line(x-7*k,y,x+7*k,y,2,'#fffbe1');g.line(x,y-9*k,x,y+9*k,2,'#fffbe1')
   }
  }
  const h=smooth((a-.17)/.29)
  if(h>0){
   const s=.68+.32*h+.08*Math.sin(Math.PI*h),y=320-35*(1-h)
   const banner=(pts,k)=>poly(pts.map(([u,v])=>[360+u*s,y+v*s]),k+alpha(h))
   for(const d of [-1,1]){
    banner([[d*202,1],[d*306,3],[d*277,39],[d*306,74],[d*209,70]],'#e99f24')
    banner([[d*208,69],[d*256,46],[d*209,21]],'#9f5518')
   }
   for(let i=0;i<48;i++){
    const u=-256+i*512/48,v=u+10.9,b=12*(u/256)**2,e=12*(v/256)**2
    const m=.5+.5*Math.cos(i*.75)
    banner([[u,b-47],[v,e-47],[v,e+37],[u,b+37]],'#ff'+(193+Math.round(27*m)).toString(16)+(54+Math.round(44*m)).toString(16))
   }
   label(y-5,'装备升级',Math.round(49*s),h)
  }
  if(a>.88){
   const f=smooth((a-.88)/.29)
   label(752+22*(1-f),'Lv.2',Math.round(45+17*(1-f)),f)
   g.rect(208,815,304,66,'#183f35'+alpha(.59*f),15)
   disk(308,848,25,'#297975'+alpha(f));disk(308,848,21,'#65d7be'+alpha(f))
   disk(308,846,13,'#fafff7'+alpha(f))
   g.rect(291,848,34,6,'#227c71'+alpha(f),2)
   g.rect(291,855,34,4,'#ffffff'+alpha(f),2)
   g.label(393,848,'步枪手',30,'#ffffff'+alpha(f))
  }
  for(let i=0;i<32;i++){
   const q=(a-.91-(i%7)*.054)/2.2
   if(q<=0||q>=1)continue
   const x=(i*173+51)%720+25*Math.sin(i+9*q),y=q*(520+210*Math.cos(i))**1.01
   g.line(x,y,x+10*Math.cos(i+q*8),y+9*Math.sin(i+q*9),5,['#ff5679','#ffdf49','#69dcff','#c7f586'][i%4]+alpha(1-q))
  }
  if(a>=2.65){
   label(1120,'点击空白处继续',25,.84+.14*Math.sin(a*4))
   this.hits.push([360,640,720,1280,()=>{if(c.panel==='unlocked'){c.panel='return';c.finishedAt=c.time;this.hits=[]}}])
  }
 }

 private homeUI(dt:number){
  const g=this.g,c=this.c,t=c.time,p=c.panel
  if(p==='unlocked'&&c.buildingTarget==='barracks'){this.rifleReveal(dt);return}
  const world=typeof g.stage==='object'&&g.stage?g.stage.home(c,dt):{castle:[495,701],barracks:[346,506]}
  const R=(x,y,w,h,k,r=0)=>g.rect(x,y,w,h,k,r)
  const L=(x,y,s,size=26,k='#213b37')=>g.label(x,y,s,size,k)
  const P=(pts,k)=>g.poly(pts,k)
  const D=(x,y,r,k)=>P(Array.from({length:20},(_,i)=>[x+r*Math.sin(i*.314159),y+r*Math.cos(i*.314159)]),k)
  const hit=(x,y,w,h,fn)=>this.hits.push([x,y,w,h,()=>{if(c.panel===p){fn();this.hits=[]}}])
  const ink='#183832',gold='#ffd16a',white='#fffefa',green='#187058'
  const click=(x,y,w,str,fn,col=green)=>{
   R(x-w/2,y-33,w,76,'#152b2940',15);R(x-w/2,y-38,w,74,col,15)
   L(x,y,str,28,col===gold?ink:white);hit(x,y,w,80,fn)
  }
  const pointer=(x,y)=>{
   const a=7*Math.sin(t*6)
   const pts=[[0,0],[8,-4],[31,16],[38,10],[51,13],[69,26],[72,45],[54,66],[31,61],[4,41],[7,31],[23,34]].map(([u,v])=>[x+u+a,y+v+a])
   P(pts,white)
   pts.forEach(([x,y],i)=>{const q=pts[(i+1)%pts.length];g.line(x,y,q[0],q[1],3,ink)})
   g.line(x+52+a,y+69+a,x+76+a,y+45+a,14,'#64c968')
  }
  const icon=(id,x,y,s=1)=>{
   const shape=(pts,col)=>P(pts.map(([u,v])=>[x+u*s,y+v*s]),col)
   if(id===0){
    for(const v of [-9,6]){
     R(x-17*s,y+v*s,34*s,14*s,'#a45e2e',4*s)
     D(x-14*s,y+(v+6)*s,7*s,'#ffd68c')
     D(x-14*s,y+(v+6)*s,3*s,'#c88646')
    }
   }else if(id===1){
    shape([[-20,7],[-10,-14],[8,-17],[20,4],[7,16],[-14,15]],'#758497')
    shape([[-20,7],[-10,-14],[8,-17],[1,4]],'#e2e6eb')
    shape([[1,4],[8,-17],[20,4],[7,16]],'#aebcca')
   }else if(id===2){
    R(x-17*s,y-15*s,34*s,32*s,'#d79542',4*s)
    R(x-20*s,y-16*s,40*s,10*s,'#ffca66',2*s)
    R(x-4*s,y-16*s,8*s,33*s,'#92572e')
    R(x-6*s,y-5*s,12*s,10*s,'#fff1ba',2*s)
   }else if(id===3){
    shape([[-23,-5],[-12,-17],[12,-17],[23,-5],[0,20]],'#1673d8')
    shape([[-23,-5],[-12,-17],[12,-17],[23,-5]],'#95faff')
    shape([[-12,-5],[0,20],[12,-5]],'#39d5ff')
    shape([[-12,-5],[0,-17],[12,-5]],white)
   }else{
    shape([[-24,-9],[18,-20],[25,10],[-17,21]],'#783dbe')
    shape([[-22,-8],[17,-17],[22,6],[-16,16]],'#c493ff')
    const star=Array.from({length:10},(_,i)=>[Math.sin(i*.628)*(i%2?5:11),-Math.cos(i*.628)*(i%2?5:11)])
    shape(star,'#fff2a6')
   }
  }
  const horde=(x,y,s)=>{
   for(const i of [-2,2,-1,1,0]){
    const u=x+i*73*s,v=y+Math.abs(i)*(-11*s),r=s*(1-.09*Math.abs(i))
    const col=i===0?'#ab3326':'#782c28'
    for(const d of [-1,1]){
     g.line(u+d*11*r,v+30*r,u+d*29*r,v+78*r,19*r,col)
     g.line(u+d*24*r,v,u+d*48*r,v-30*r,16*r,col)
     D(u+d*48*r,v-30*r,10*r,'#e76642')
    }
    R(u-28*r,v-13*r,56*r,55*r,col,9*r)
    D(u,v-37*r,29*r,'#511924');D(u,v-53*r,32*r,'#db4930')
    R(u-35*r,v-46*r,70*r,10*r,'#ff7846',4*r)
    for(const d of [-1,1]){
     D(u+d*12*r,v-25*r,4*r,'#ffe76d')
     g.line(u+d*9*r,v+4*r,u+d*16*r,v+34*r,6*r,'#e05e37')
     R(u+(d*26-11)*r,v+61*r,24*r,17*r,'#491e26',3*r)
    }
    R(u-26*r,v+23*r,52*r,8*r,'#492029')
    R(u-5*r,v+23*r,10*r,8*r,'#ffac5f')
    g.line(u-15*r,v-69*r,u-4*r,v-78*r,5*r,'#ff9a58')
    g.line(u-9*r,v-11*r,u+8*r,v-12*r,3*r,'#ee9853')
   }
  }
  if(p==='hero'){
   if(t<.72){R(0,0,720,1280,'#fffcf2'+Math.round(255*(1-t/.72)).toString(16).padStart(2,'0'));return}
   R(115,148,490,238,'#263835',22);R(119,152,482,230,white,20)
   P([[446,379],[506,379],[502,425]],white)
   R(125,158,470,218,'#442932',15)
   D(362,266,102,'#e56537');D(362,266,81,'#ffa649')
   horde(360,267,1.14)
   dialogue(g,'英雄 A','僵尸军团已呼叫增援，他们即将发动\n大规模攻击，我们必须升级武器','点击继续 ▶',576)
   hit(360,640,720,1280,()=>{c.panel='incoming';c.alertAt=t;c.tone(410)})
   return
  }
  const smooth=(q:number)=>{q=Math.min(1,Math.max(0,q));return q*q*(3-2*q)}
  const star=(x,y,r,col)=>P(Array.from({length:8},(_,j)=>[x+Math.cos(j*Math.PI/4)*r*(j%2?.26:1),y+Math.sin(j*Math.PI/4)*r*(j%2?.26:1)]),col)
  const confetti=(time:number)=>{
   for(let i=0;i<62;i++){
    const a=(time-i%13*.055)/2.7
    if(a<=0||a>=1)continue
    const x=(i*131)%720+36*Math.sin(i+7*a),y=a*1380-45
    g.line(x,y,x+10*Math.cos(i+17*a),y+12*Math.sin(i+14*a),5,['#f04b48',gold,'#57c9ff','#78ed9b'][i%4])
   }
  }
  if(p==='focus')return
  // Draw the same animated unit in the incoming warning, docked button and mission header.
  const mech=(x:number,y:number,s:number,dark=false)=>{
   const color=k=>dark?'#200f19':k
   const poly=(a,k)=>P(a.map(([u,v])=>[x+u*s,y+v*s]),color(k))
   const stroke=(a,b,u,v,w,k)=>g.line(x+a*s,y+b*s,x+u*s,y+v*s,w*s,color(k))
   const dot=(a,b,r,k)=>D(x+a*s,y+b*s,r*s,color(k))
   for(const d of [-1,1]){
    stroke(45*d,63,65*d,134,57,'#20263a')
    stroke(54*d,91,80*d,110,37,'#a83432')
    stroke(37*d,76,62*d,123,16,'#e95840')
    stroke(76*d,3,178*d,29,76,'#27334f')
    dot(145*d,23,54,'#151e34');dot(145*d,18,47,'#526485')
   }
   poly([[-201,-65],[-143,-43],[-126,50],[-171,79],[-221,32],[-235,-37]],'#922639')
   poly([[-229,-40],[-189,-30],[-169,53],[-211,27]],'#e75b3e')
   stroke(-171,3,-211,-160,61,'#263654')
   stroke(-184,-8,-221,-160,24,'#657393')
   dot(-211,-160,32,'#93a3c0');dot(-211,-160,24,'#212a47');dot(-211,-160,15,'#141929')
   stroke(-213,-7,-179,2,13,'#ffbd57')
   dot(172,21,59,'#952d3c');dot(181,15,49,'#263450')
   for(const [u,v] of [[0,-24],[20,1],[-12,19],[17,30]]){
    stroke(172+u,12+v,241+u,-23+v,28,'#171c36')
    stroke(172+u,5+v,241+u,-30+v,11,'#647595')
    dot(241+u,-23+v,15,'#b1b2c5');dot(241+u,-23+v,10,'#17172f')
   }
   stroke(-54,-76,-43,-140,8,'#616e83');dot(-43,-140,11,'#ffbd56')
   poly([[-99,-63],[-58,-99],[108,-70],[87,92],[-86,78],[-114,55]],'#732433')
   poly([[-99,-63],[-58,-99],[-78,59],[-114,55]],'#3b3950')
   poly([[-58,-99],[108,-70],[88,74],[-78,59]],'#c83632')
   poly([[-58,-99],[108,-70],[105,-58],[-48,-83],[-67,55],[-78,59]],'#fc7651')
   poly([[27,-79],[106,-66],[97,-5],[12,-16]],'#e5523e')
   stroke(26,-76,7,55,10,'#772331')
   for(const v of [31,46])stroke(43,v,70,v+4,7,'#782032')
   dot(17,-8,36,'#fe7622');dot(17,-8,25,'#ffcd6a')
   if(!dark){
    D(x+17*s,y-8*s,(15+3*Math.sin(t*12))*s,'#fffad2')
    if(s>.42){
     for(let j=0;j<7;j++){
      const a=(t*1.3+j/7)%1
      D(x+(-211-39*a+12*Math.sin(a*9))*s,y-(190+a*116)*s,(8+13*a)*s,'#ecfaff60')
     }
     if(Math.sin(t*12)>.2)for(const [u,v,a,b] of [[-46,-124,-10,-112],[-10,-112,-31,-91],[-31,-91,5,-64]])stroke(u,v,a,b,5,'#aefaff')
    }
   }
  }
  const countdown=()=>{
   const total=Math.max(0,Math.ceil(865-(t-c.alertAt)))
   return [Math.floor(total/60),total%60].map(v=>String(v).padStart(2,'0')).join(':')
  }
  if(p==='incoming'){
   const a=t-c.alertAt,f=smooth((a-.86)/.66)
   const x=360-283*f,y=626-432*f-126*Math.sin(f*Math.PI),s=(.78-.55*f)*(.52+.48*smooth(a/.23)+.11*Math.sin(Math.PI*smooth(a/.36)))
   D(x,y,201*s,'#ff3e201f');D(x,y,172*s,'#ff931834')
   for(let i=0;i<14;i++){
    const d=i*Math.PI/7+t*.32
    P([[x,y],[x+242*s*Math.cos(d),y+242*s*Math.sin(d)],[x+220*s*Math.cos(d+.14),y+220*s*Math.sin(d+.14)]],'#ffdd754b')
   }
   mech(x,y,s)
   if(f<.65){R(x-110,y+124,220,53,'#1f2229c9',11);L(x,y+150,'敌军来袭',30,white)}
   return
  }
  if(p==='pin'){
   const [x,y]=c.focusTo===1?world.castle:world.barracks
   const h=y+66,b=h-119+11*Math.sin(t*6)
   D(x,h,57+6*Math.sin(t*6),'#d0ff7c75');D(x,h,49,'#295a38');D(x,h,44,'#81d74b')
   D(x,h,37,'#50b744')
   P([[-26,0],[0,-26],[26,0],[12,0],[12,20],[-12,20],[-12,0]].map(([a,d])=>[x+a,h+d]),white)
   for(const [s,k] of [[1.13,'#ac5a16'],[1.06,white],[1,'#ffb614']] as const)
    P([[-25,-49],[25,-49],[25,0],[48,0],[0,48],[-48,0],[-25,0]].map(([u,v])=>[x+s*u,b+s*v]),k)
   R(x-20,b-41,40,11,'#ffdc5f',4)
   hit(x,h-56,171,267,()=>{c.panel=c.focusTo===1?'castle':'barracks';c.tone(560)})
   return
  }
  if(p==='mission'){
   const a=t-c.missionAt,enter=smooth(a/.28),y=84*(1-enter)
   const done=c.castleLevel===2
   R(0,0,720,1280,'#07101a'+Math.round(211*smooth(a/.17)).toString(16).padStart(2,'0'))
   if(a<.045)return
   R(39,323+y,642,788,'#0a162779',27)
   R(39,310+y,642,792,'#dcecf1',24)
   R(39,310+y,642,360,'#4468a2',23)
   for(let i=0;i<12;i++)R(39,495+y+i*15,642,16,'#dcecf1'+Math.round(255*(i+1)/12).toString(16).padStart(2,'0'))
   D(361,411+y,282,'#ff36322b');D(361,411+y,244,'#ff353530')
   for(let j=0;j<26;j++){
    const d=j*2.4,r=110+45*Math.sin(j*41+t*3)
    P([[490,374+y],[490+Math.cos(d)*r,374+y+Math.sin(d)*r],[490+Math.cos(d+.27)*r*.8,374+y+Math.sin(d+.27)*r*.8]],j%2?'#ffb43e':'#fff398')
   }
   mech(335,411+y,1.08+.08*Math.sin(Math.PI*enter),a<.43)
   if(a<.64){
    const f=Math.sin(Math.PI*Math.min(1,a/.64))
    for(let i=0;i<4;i++)D(354,403+y,(102-25*i)*f,['#ff151534','#ff5e2059','#ff9e35a1','#fffbbc'][i])
    P([[354-242*f,403+y],[354,393+y],[354+242*f,403+y],[354,413+y]],'#fff9bc')
   }
   for(let i=0;i<11;i++)D(59+i*60,634+y+9*Math.cos(i*4+t),49+10*Math.sin(i),'#dcecf19a')
   L(641,354+y,'×',42,white)
   hit(640,354+y,70,75,()=>c.panel=c.claimed?'done':c.barracksLevel===2&&!done?'return':'alert')
   if(a<.22)return
   for(const d of [-3,3])L(360+d,625+y+3,'敌军来袭',54,white)
   L(360,625+y,'敌军来袭',54,'#1269ba')
   R(243,665+y,234,58,'#3a3743de',12)
   L(360,694+y,'00:'+countdown(),36,'#ff7060')
   if(a<.33)return
   g.line(139,756+y,292,756+y,2,'#a9bfcb');g.line(428,756+y,581,756+y,2,'#a9bfcb')
   L(360,756+y,'奖励',26)
   for(let i=0;i<2;i++){
    const x=295+130*i,v=825+y+32*(1-smooth((a-.33-i*.05)/.21))
    R(x-52,v-50,104,105,i?'#6f358b':'#bc7320',12)
    R(x-49,v-47,98,96,i?'#c375ec':'#ffbc41',10)
    icon(4-i,x-4,v-8,1.43)
    L(x+25,v+31,i?'50':'5',23,'#392331');L(x+24,v+29,i?'50':'5',23,white)
   }
   for(let i=0;i<2;i++){
    if(a<.48+i*.08)continue
    const level=i?c.barracksLevel:c.castleLevel,ok=level===2
    const v=938+y+i*94+32*(1-smooth((a-.48-i*.08)/.17))
    R(54,v-41,612,83,'#f8fdff',10)
    P([[77,v+18],[101,v-23],[125,v+18]],ok?green:'#b7c7ce')
    L(101,v+5,ok?'✓':'!',21,white)
    L(289,v,(i?'步枪兵营':'主堡')+'升至2级  ('+level+'/2)',24,'#283d4c')
    const active=!ok||!i&&!c.claimed
    R(496,v-31,154,66,active?ok?'#166342':'#165397':'#9aaeb5',11)
    R(498,v-30,150,59,active?ok?'#2ca66a':'#359bf0':'#bbccd2',10)
    R(502,v-28,142,9,'#ffffff52',4)
    L(573,v,ok?i?'已完成':c.claimed?'已领取':'领取':'前往',25,white)
    if(active)hit(573,v,162,82,()=>{
     if(ok)c.claimMission()
     else{c.guidePin=true;c.focusBuilding(i?-1:1);c.tone(410)}
    })
   }
   return
  }

  const taskBar=()=>{
   const complete=c.castleLevel===2
   const blue='#008fcc'
   P([[27,1129],[32,1117],[347,1117],[352,1129]],'#ffe898')
   R(27,1129,325,66,'#ffedcf',5)
   R(30,1129,319,2,'#fff9e9')
   R(47,1148,28,31,blue,4);R(54,1144,14,8,'#ffcb49',3)
   g.label(61,1164,complete?'✓':'!',23,'#ffffff',.5,true)
   g.label(166,1162,'将主堡升至2级',24,'#593720',.5,true)
   g.label(280,1162,c.castleLevel+'/2',25,blue,.5,true)
   g.line(319,1152,328,1162,4,blue);g.line(328,1162,319,1172,4,blue)
   if(p==='alert'||p==='return')hit(189,1156,325,78,()=>{if(complete)c.showMission();else c.focusBuilding(1)})
  }
  if(p==='gift'||p==='celebrate'){
   const hq=c.buildingTarget==='castle',age=t-c.finishedAt
   const [x,y]=hq?world.castle:world.barracks
   if(p==='gift'){
    const s=.74+.26*smooth(age/.18)+.055*Math.sin(age*9)
    const shape=(pts,col)=>P(pts.map(([u,v])=>[x+u*s,y-53+v*s]),col)
    for(const side of [-1,1]){
     const f=(u,v)=>[u*side,v]
     shape([f(0,5),f(87,-33),f(87,41),f(0,83)],side<0?'#f7a12b':'#dd6a24')
     shape([f(0,-12),f(95,-53),f(95,-22),f(0,22)],side<0?'#ffce51':'#ff9233')
     shape([f(32,-26),f(55,-36),f(55,57),f(32,68)],side<0?'#f04430':'#b42c25')
    }
    shape([[-95,-53],[0,-97],[95,-53],[0,-10]],'#ffda5b')
    for(const d of [-1,1])shape([[-57*d,-71],[-35*d,-81],[58*d,-36],[36*d,-26]],'#ef5331')
    D(x,y-108,42*s,'#b65616');D(x,y-114,41*s,'#ffbb32');D(x,y-114,32*s,'#ec871a')
    star(x,y-114,29*s,'#fff5a3')
    for(let j=0;j<7;j++)star(x+104*Math.sin(j*2.4+age),y-59+97*Math.cos(j*2.4+age),5+4*Math.sin(age*7+j),white)
    taskBar()
    R(188,830,344,66,'#182d30e8',18)
    L(360,862,'点击礼盒完成升级',27,gold)
    pointer(x+54,y-17)
    hit(x,y-59,234,235,()=>c.openGift())
    return
   }
   if(hq&&age<2.45)taskBar()
   if(age>=1.95&&age<2.98){
    const a=(age-1.95)/1.03
    D(x,y-50,145*(1-a),'#fffac2ae')
    for(let i=0;i<17;i++){
     const dx=Math.cos(i*2.4),dy=Math.sin(i*2.4),r=(42+i%5*36)*Math.sqrt(a)
     g.line(x+dx*r*.35,y-50+dy*r*.35,x+dx*r,y-50+dy*r,12*(1-a),'#ffe882bf')
     star(x+dx*r,y-50+dy*r,16*(1-a),white)
    }
   }
   if(!hq)return
   const wall=world.walls||[]
   if(age>3.25&&age<6.76)for(let j=0;j<wall.length;j++){
    const [a,b]=wall[j],[u,v]=wall[(j+1)%6]
    for(let i=0;i<10;i++){
     const k=(age-3.25-.07*(j+i%4))%1.28/1.28
     if(k<=0)continue
     const size=(23+18*k)*Math.sin(Math.PI*k)*(1-smooth((age-5.9)/.86))
     D(a+(u-a)*i/10+10*Math.sin(i*32+k*3),b+(v-b)*i/10-48*k,size,'#fff9e6c7')
    }
   }
   if(age>=6&&age<7.55&&wall.length){
    const k=Math.sin((age-6)*Math.PI/1.55)
    P(wall,'#ffe581'+Math.round(k*130).toString(16).padStart(2,'0'))
    wall.forEach(([x,y],i)=>{const b=wall[(i+1)%6];g.line(x,y,b[0],b[1],13*k,'#ffdc74aa')})
   }
   if(age>6.7){
    for(let j=0;j<10;j++){
     const a=(age-6.7-j*.265)/.97
     if(a<0||a>=1)continue
     const bx=360+213*Math.cos(2.4*j),by=514+165*Math.sin(j*2.4)
     for(let i=0;i<16;i++){
      const r=(88+27*(i%2))*(1-(1-a)**3),dx=Math.sin(i*.393),dy=Math.cos(i*.393)
      const px=bx+dx*r,py=by+dy*r+60*a*a
      g.line(px,py,px-23*dx*(1-a),py-23*dy*(1-a),5*(1-a),[gold,'#84ffdc','#ff8372','#74caff'][j%4])
      D(px,py,3*(1-a),white)
     }
    }
    confetti(age-6.7)
   }
   return
  }
  if(p==='unlocked'){
   const age=t-c.finishedAt-10.4
   const pop=(a:number)=>{const k=smooth(a/.43);return k+.16*Math.sin(k*Math.PI)}
   R(0,0,720,1280,'#0a1018'+Math.round(212*smooth(age/.26)).toString(16).padStart(2,'0'))
   const s=pop(age),cy=328
   const shape=(pts,col)=>P(pts.map(([u,v])=>[360+s*u,cy+s*v]),col)
   if(s>.02){
    for(let i=0;i<18;i++){
     const a=i*Math.PI/9+t*.24,r=216+60*Math.cos(i*17)
     shape([[0,0],[r*Math.cos(a),r*Math.sin(a)],[r*Math.cos(a+.12),r*Math.sin(a+.12)]],'#ffcd4826')
    }
    for(const d of [-1,1])for(let j=0;j<3;j++){
     const y=-84+j*44,w=246-35*j
     shape([[60*d,y+20],[w*d,y-20],[(w-22)*d,y+24],[59*d,y+64]],'#ab5721')
     shape([[60*d,y+12],[w*d,y-26],[(w-20)*d,y+12],[59*d,y+54]],j===0?'#fff095':'#ffc850')
    }
    for(const [r,k] of [[120,'#a85618'],[112,'#ffca46'],[99,'#fff1a0'],[90,'#204c46']] as const)shape([[0,-r],[r,0],[0,r],[-r,0]],k)
    L(360,cy,'2',Math.max(1,Math.round(93*s)),'#fff1a1')
    L(360,144,'主堡升级',Math.max(1,Math.round(48*s)),white)
    for(let i=0;i<9;i++)star(360+s*205*Math.sin(i*2.4),cy+87*s*Math.cos(i*2.4),s*(7+5*Math.sin(5*t+i)),white)
   }
   if(age>.31){
    const y=482+50*(1-smooth((age-.31)/.3))
    R(74,y,572,136,'#f8ffff24',16)
    L(189,y+45,'主堡等级',26,white);L(420,y+45,'Lv.1',27,white);L(478,y+45,'›',34,gold);L(549,y+45,'Lv.2',29,'#92ff9d')
    L(189,y+96,'营地范围',26,white);L(490,y+96,'已扩建',27,'#92ff9d')
   }
   if(age>.65){
    const k=pop(age-.65),y=842
    L(360,696,'解锁新建筑',32,gold)
    const model=(pts,col)=>P(pts.map(([u,v])=>[360+u*k,y+v*k]),col)
    for(let i=0;i<14;i++){
     const a=i*Math.PI/7+t*.36
     model([[0,0],[134*Math.cos(a),104*Math.sin(a)],[134*Math.cos(a+.13),104*Math.sin(a+.13)]],'#9bf5ea30')
    }
    model([[-123,22],[-63,-20],[62,-20],[123,22],[62,79],[-63,79]],'#428476')
    model([[-123,12],[-63,-33],[62,-33],[123,12],[62,64],[-63,64]],'#c5f2d6')
    model([[-75,-24],[0,5],[0,53],[-75,21]],'#2f7761')
    model([[75,-24],[0,5],[0,53],[75,21]],'#1b4f49')
    model([[-75,-24],[0,-56],[75,-24],[0,9]],'#76b798')
    for(const u of [-44,-3,38]){
     model([[u-14,-8],[u+8,-81],[u+32,-73],[u+9,1]],'#497281')
     model([[u-10,-7],[u+12,-80],[u+24,-76],[u+2,-3]],white)
     model([[u+7,-79],[u+28,-104],[u+32,-71]],'#ff6240')
     model([[u-6,-28],[u+15,-21],[u+18,-31],[u-3,-38]],gold)
    }
    L(360,983,'导弹兵营',Math.round(33*Math.max(.1,k)),white)
   }
   confetti(age)
   if(age>1.08){
    L(360,1132+5*Math.sin(t*5),'点击任意位置继续',24,'#ffecbb')
    hit(360,640,720,1280,()=>c.panel='alert')
   }
   return
  }

  const wallet=[c.wood,c.stone,c.stock,c.diamonds,c.tickets]
  R(15,35,690,72,'#142f31f2',19)
  wallet.forEach((value,i)=>{icon(i,48+i*138,70,.88);L(107+i*138,70,String(value),24,white)})
  const [ax,ay]=world.castle,[bx,by]=world.barracks
  const badge=(x,y,str)=>{R(x-89,y+23,178,39,'#18312de6',11);L(x,y+43,str,20,white)}
  const modal=['mission','castle','barracks','reward'].includes(p)
  if(!modal){badge(ax,ay,'主堡  Lv.'+c.castleLevel);badge(bx,by,'步枪兵营  Lv.'+c.barracksLevel)}
  if(p==='return'||p==='alert'||p==='building')taskBar()
  if(p==='alert'||p==='return'||p==='done'||p==='building'){
   const done=c.castleLevel===2
   const guide=p==='alert'&&!done&&c.missionAt===0
   if(guide){
    R(0,0,720,1280,'#0713246a')
    this.hits=[]
   }
   R(27,147,236,60,done?'#217452':'#b43420',5)
   R(27,141,236,60,done?'#329673':'#f95433',5)
   R(31,141,228,2,'#ffffff66')
   R(157,153,1,36,'#50211477');R(158,153,1,36,'#ffffff66')
   g.label(92,171,'敌军来袭',24,'#ffffff',.5,true)
   g.label(210,171,done?c.claimed?'已完成':'领取奖励':countdown(),done?22:28,'#ffffff',.5,true)
   if(p!=='building')hit(145,175,236,68,()=>c.showMission())
   if(guide||p==='alert'&&done&&!c.claimed)pointer(245,200)
   if(guide)return
   if(p==='return'){
    R(137,891,446,68,ink,18);L(360,925,'兵营已升级，可继续升级主堡',25,white)
    D(ax,ay-103,33,green);L(ax,ay-104,'↑',44,white);pointer(ax+9,ay-97)
    hit(ax,ay-42,210,245,()=>c.focusBuilding(1))
   }
   if(!done&&p==='alert')hit(ax,ay-20,160,160,()=>c.focusBuilding(1))
   if(c.claimed){R(138,1000,444,67,ink,14);L(360,1033,'主堡已升至 2 级 · 奖励已领取',25,gold)}
  }
  if(p==='building'){
   const castle=c.buildingTarget==='castle',[x,y]=castle?world.castle:world.barracks
   const q=1-c.remaining/(castle?5:3)
   R(x-91,y-111,191,63,'#101c20ed',14)
   D(x-73,y-81,34,'#172828');D(x-73,y-81,28,'#245741')
   L(x-73,y-84,'↑',40,'#88ff72')
   for(let j=0;j<Math.floor(q*40);j++){
    const a=j*Math.PI/20,b=a+Math.PI/20
    g.line(x-73+31*Math.sin(a),y-81-31*Math.cos(a),x-73+31*Math.sin(b),y-81-31*Math.cos(b),5,'#87f976')
   }
   L(x+24,y-82,'00:0'+Math.ceil(c.remaining-1e-8),33,white)
   R(x-33,y-58,122*q,5,'#83eb68',2)
   R(218,265,284,56,'#18312de6',14);L(360,293,(castle?'主堡':'步枪兵营')+'升级中',26,white)
   return
  }
  const age=t-c.finishedAt
  if(age<1.2&&!modal){
   const [x,y]=c.buildingTarget==='castle'?world.castle:world.barracks
   for(let j=0;j<18;j++){
    const a=j*2.4,r=72+age*85
    D(x+r*Math.cos(a),y-50+r*.73*Math.sin(a)-age*36,6*(1-age/1.2),gold)
   }
  }
  if(!modal)return
  R(0,115,720,1165,'#08182091')
  const reward=p==='reward',castle=p==='castle',locked=castle&&c.barracksLevel<2
  const title=reward?'获得奖励':castle?'主堡':'步枪兵营'
  R(53,278,614,687,'#10292988',26);R(53,268,614,687,'#fffdf5',26)
  R(53,268,614,140,'#19584b',25);R(53,371,614,37,'#19584b')
  L(360,322,title,38,white)
  L(360,378,reward?'主堡升级完成':'Lv.1   →   Lv.2',24,gold)
  if(!reward){L(619,315,'×',42,white);hit(619,315,78,82,()=>{c.focusBuilding(0);c.panel=c.claimed?'done':c.barracksLevel===2&&c.castleLevel===1?'return':'alert'})}
  if(reward){
   L(360,479,'将主堡升至 2 级',35)
   L(360,536,c.castleLevel===2?'已完成  1 / 1':'进行中  0 / 1',24,green)
   for(let i=0;i<2;i++){
    const x=237+246*i
    R(x-106,584,212,173,i?'#ede1fc':'#d6f3fc',19)
    icon(i+3,x,643,1.94);L(x,719,i?'招募券 × 5':'钻石 × 50',27)
   }
   click(360,857,345,'确定',()=>c.panel='done',gold)
  }else{
   L(360,453,'升级消耗',26,green)
   for(let i=0;i<(castle?3:2);i++){
    const y=518+69*i
    icon(i,139,y);L(211,y,['木头','石头','物资'][i],26)
    L(486,y,wallet[i]+' / '+(castle?100:50),27,green)
   }
   R(85,703,550,83,locked?'#ffebdc':'#e2f3de',14)
   L(360,745,castle?(locked?'前置条件   步枪兵营需升至 2 级':'步枪兵营 2 级   已满足'):'升级耗时   00:03',26,locked?'#ae421e':green)
   click(360,863,411,locked?'前往升级步枪兵营':castle?'升级主堡   00:05':'升级步枪兵营   00:03',()=>{if(locked)c.focusBuilding(-1);else c.startWork()},locked?'#247aaa':green)
   if(locked)pointer(501,875)
  }
 }

 drawGame(dt:number){
 const g=this.g,c=this.c,old=c.n;c.tick(dt);this.clock+=dt
 if(old!==c.n){this.rev=true;this.full=false}
 const n=c.n,t=c.time,F=c.fight,T=this.clock
 this.hits=[];g.clear()
 if(n===25){this.homeUI(dt);return}
 if(n>=17&&!F){this.rescueScene(dt);return}
 if(n===4||F===2){drawFirst(g,c,this.hits,dt);return}
 const R=(x,y,w,h,k,r=0)=>g.rect(x,y,w,h,k,r),L=(x,y,s,size=23,k='#fff4d5')=>g.label(x,y,s,size,k)
 const button=(x,y,w,h,s,fn,k='#e89838')=>{R(x-w/2,y-h/2+5,w,h,'#412d25',13);R(x-w/2,y-h/2,w,h,k,13);L(x,y,s,23);this.hits.push([x,y,w,h,fn])}
 const hex=(x,y,r,k)=>g.poly(Array.from({length:6},(_,i)=>[x+r*Math.cos(i*Math.PI/3),y+r*.7071*Math.sin(i*Math.PI/3)]),k)
 const run=n===1?Math.max(0,1-t/6.25):0,fetch=n===11?1-Math.abs(1-t/3):0
 const rowHalf=39.19*(F&&typeof g.stage==="object"&&g.stage?g.stage.projection:1)
 const focus=F?(c.front[1]*rowHalf-110)/686:n===1?run:n===9||n===15||n>=17?1:fetch
 const dest=n>=22?1.55:n===15?Math.min(1,(4-t)*.5):focus
 const smoothing=T===dt?1:1-Math.exp(-dt*4)
 this.cx+=(dest*296-this.cx)*smoothing;this.cy+=(-dest*686-this.cy)*smoothing
 const X=360-this.cx,Y=676-this.cy
 const stage=typeof g.stage==="object"?g.stage:null
 if(stage&&n>=9&&n<=16&&!F){
  this.cx=0;this.cy=0
  const world=stage.aftermath(c,dt,g.combatSound)
  for(const [x,y,age,size] of world.flashes)hitLight(g,x,y,age,size,true,Math.round(x))
  if(n===10||n===13&&t>=1){
   dialogue(g,'军官',storyLine(n))
  }
  if(n===11&&t>1.45&&t<2.65)L(360,482-(t-1.45)*40,'木头 +20',29,'#fff3ae')
  if(n===15&&t>=3&&t<6.65){
   const [hx,hy]=world.hero
   R(hx-88,hy-143,176,47,'#51271fe8',12)
   L(hx,hy-120,'被俘的英雄 A',22,'#ffe6af')
   g.poly([[hx-10,hy-96],[hx+10,hy-96],[hx,hy-84]],'#51271f')
  }
  if(n===16)dialogue(g,'站岗士兵','敌袭！','点击双剑，突破包围')
  if(n===12||n===14||n===16){
   const target=n===12?world.wall:n===14?world.site:world.sentry
   const x=target[0],y=target[1]-(n===16?158:114)+5*Math.sin(T*5)
   if(!g.actionMarker?.(n===16?'Battle':'Build',x,y,.78)){
    const badge=(r:number,col:string)=>g.poly(Array.from({length:6},(_,i)=>[x+r*Math.sin(i*Math.PI/3),y+r*Math.cos(i*Math.PI/3)]),col)
    badge(58,'#40301b');badge(54,'#ffe196');badge(48,n===16?'#af4225':'#226e61')
    g.poly([[x-13,y+49],[x+13,y+49],[x,y+72]],'#ffdd88')
    const stroke=(a,b,u,v,w,k)=>g.line(x+a,y+b,x+u,y+v,w,k)
    if(n===16){
     for(const d of [-1,1]){
      stroke(-19*d,20,22*d,-23,8,'#fff6cf')
      stroke(-25*d,6,-6*d,25,6,'#ffbc45')
     }
    }else{
     stroke(-19,24,11,-10,13,'#663e26')
     stroke(-19,22,10,-11,8,'#faae46')
     g.poly([[-16,-17],[-3,-31],[28,-5],[15,10],[0,-3],[-10,-6]].map(([u,v])=>[x+u,y+v]),'#fff4d6')
    }
   }
   this.hits.push([x,y,118,124,()=>{if(c.n===n&&!c.fight)c.advance()}])
  }
  if(n>=12&&!(n===15&&t>1)){
   const prompt=n===12?'点击锤子加固围墙    ·    木头 20':n===14?'点击锤子建造步枪兵营    ·    金币 20':n===15?'步枪兵营建造中':''
   g.hudVisible=!!g.hud?.drawCamp?.(n,c.stock,c.wood,c.units,prompt)
   if(!g.hudVisible){
    R(26,38,668,72,'#ffedcd',6)
    L(143,74,'内城 · 营地',25,'#674629');L(385,74,'金币  '+c.stock,23,'#674629');L(575,74,'木头  '+c.wood,23,'#674629')
    if(prompt){R(102,1110,516,74,'#ffedcd',6);L(360,1147,prompt,25,'#674629')}
   }
   if(c.ttl>0)L(360,1060,c.msg)
  }
  return
 }

 const inner=stage&&n<=3
 const camp=inner?stage.innerCamp(c,dt,g.combatSound):null
 const officer=camp?camp.officer:[X+96,Y+39.19]
 if(camp)for(const [x,y,t,id] of camp.flashes)hitLight(g,x,y,t,camp.zoom,false,id)
 if(camp&&n<=2){
  const time=n===1?t:8+t
  if(time<1.34){
   const q=Math.min(1,Math.max(0,(time-.34)))
   const alpha=Math.round(234*(1-q*q*(3-2*q)))
   R(0,0,720,1280,'#dbe4bd'+alpha.toString(16).padStart(2,'0'))
  }
  // The call lasts three seconds. At the gate the officer takes over.
  const help=time>=2.3&&time<5.3,order=time>=5.3&&time<8.3
  if(help||order)dialogue(g,help?'小兵':'军官',help?'救命啊！！！':'快进来拿起武器战斗')
  return
 }
 if(!inner){
 if(stage){stage.dt=dt;stage.begin(X,Y,c)}else R(0,0,720,1280,'#72744a')
 const tile=(i,j)=>[X+i*96,Y+(j+(i&1)*.5)*78.38]
 const box=(x,y,w,h,k)=>{R(x-w/2,y-h,w,h,k,4);R(x-w/2,y-h,w,5,'#ffe7ad55',2);R(x+w*.28,y-h,w*.22,h,'#241e2333',2)}
 const shadow=(x,y,r)=>hex(x+5,y+3,r,'#22293455')
 if(!stage)for(let i=-5;i<=10;i++)for(let j=-24;j<=10;j++){
  let [x,y]=tile(i,j);if(x< -80||x>800||y< -90||y>1400)continue
  const city=Math.hypot(x-X,(y-Y)*1.414)<260,road=y<Y&&Math.abs(x-X+(y-Y)*.43)<122
  const a=Math.abs(Math.sin(i*37+j*97))
  hex(x,y,64,city?'#936a47':road?'#ac7952':'#505b40')
  hex(x,y-3,63,city?'#d7ab74':road?'#bf9264':a>.55?'#859053':'#78854e')
  if(!city&&!road&&a>.68){
   shadow(x,y,26);box(x,y,14,41,'#684332')
   for(let l=0;l<3;l++)hex(x,y-25-l*16,32-l*6,['#394932','#526331','#708638'][l])
   box(x,y-70,9,6,'#91a84e')
  }else if(!city&&!road&&a<.24){shadow(x,y,20);hex(x,y-6,19,'#69616a');hex(x-4,y-13,14,'#948793')}
 }
 const base=(x,y,type)=>{
 if(stage)return stage.building(x-X,y-Y,type)

 const enemy=type===4
 box(x,y,77,59,enemy?'#503c37':'#9a6944')
 box(x,y,22,37,'#392f29')
 const roof=['#436778','#486044','#95602a','#424b61','#873d32'][type]
 hex(x,y-58,51,roof);hex(x,y-65,43,roof)
 if(type===2){for(let u of [-18,12])box(x+u,y-50,26,25,'#d49544')}
 else if(type===3){for(let u of [-17,0,17])box(x+u,y-46,12,42,'#30383a')}
 else {box(x,y-64,4,43,'#372f28');g.poly([[x,y-107],[x+32,y-98],[x,y-89]],enemy?'#fc6944':'#6dc4ed')}
 }
 base(X,Y,n<9?0:2)
 if(c.built>=4)base(X+96,Y-39,1)
 for(const i of c.owned){const [a,b,k]=c.plots[i];if(k&&k!==3&&k!==7)base(X+a,Y+b,k)}

 let ex=X+384,ey=Y-783.8
 if(n>=15&&n<17)base(ex,ey,4)
 else if(stage){if(n>=9&&n<17)stage.put("Ruins",ex-X,ey-Y)}else for(let i=-2;i<3;i++)box(ex+i*19,ey+Math.cos(i*4)*13,21,20,'#53433a')
 if(n>=17)base(ex,ey,0)
 if(n>=21)base(X+459,Y-1063,4)
 const actor=(x,y,z=0,move=false,armed=false)=>{
 if(stage)return stage.actor(x-X,y-Y,z,move,armed,c)
 const skin=z===1?'#adb575':'#efad71',coat=['#66652e','#942f31','#374b38','#296a85','#a96c30'][z],step=move?Math.sin(T*17+x*.02)*6:0
 shadow(x,y,19)
 for(let h of [-1,1]){box(x+h*8,y+h*step,13,20,'#49322a');box(x+h*18,y-18-h*step,10,19,coat);box(x+h*18,y-15-h*step,9,9,skin)}
 box(x,y-13,29,29,coat);box(x,y-14,29,5,'#553426')
 box(x,y-37,33,26,skin)
 for(let h of [-1,1])box(x+h*7,y-46,5,6,z===1?'#ff7819':'#38251d')
 if(z!==1){hex(x,y-62,z===2?25:22,coat);box(x,y-53,43,6,z===2?'#f6bd4c':'#504e28')}
 else box(x,y-61,11,7,'#283e37')
 if(armed){box(x+15,y-22,9,44,'#333134');box(x+15,y-28,12,15,'#71644d')}
 }
 if(n===1){
  for(let i=0;i<4;i++){
   if(i===3&&t>=2.55)continue
   const [x,y]=c.runner(i),arrive=5.3+i*.48
   const moving=t<arrive+(i===2?.33:.83)
   const yaw=!moving?158:t<arrive-.55?-20:i===1&&t>arrive+.33?-120:0
   if(stage)stage.actor(x,y,i===0?2:0,moving,i>0&&!moving,c,yaw)
   else actor(X+x,Y+y,i===0?2:0,moving,i>0&&!moving)
  }
 }else if(n<=8)actor(X+96,Y+39.19,2)
 if(n===1&&c.introTime>=2.55){
  const age=c.introTime-2.55
  const y=-78.38+(2.55-6.74)*117,x=96+(-y-140)*.38-22
  const slide=1-Math.exp(-age*4)
  if(stage)stage.put('Infantry_Story',x-13*slide,y+34*slide,1.04*UNIT_SCALE,-20,.02-.105*slide,'FallApart',age*24)
  else for(let j=0;j<7;j++)box(X+x+Math.sin(3*j)*43*slide,Y+y+slide*(30+Math.cos(j)*32),13,12,j%2?'#61492c':'#796d31')
 }
 if(n<=5){
  for(const m of c.swarm){
   if(stage)stage.actor(m.x,m.y,1,m.moving,false,c,m.yaw)
   else actor(X+m.x,Y+m.y,1,m.moving)
  }
 }
 if(n<=5)for(const s of c.soldiers){
  if(stage)stage.actor(s.x,s.y,0,false,true,c,s.yaw)
  else actor(X+s.x,Y+s.y,0,false,true)
 }
 const rally=n>=9?110:0
 let sx=X+62+run*296+fetch*322,sy=Y-125-run*686-fetch*639-rally*(1-fetch)
 if(n>=9&&!F)actor(X+(rally?42:-5)+run*296,Y-(rally?96:62)-run*686-rally,2,n===1||n===20)
 if(!F&&n>=9)actor(sx,sy,0,n===1||n===11,n>=3&&n!==11||n===2&&t>2)
 if(!F&&n>=9)actor(X+12+run*296,Y-124-run*686-rally,0,n===1,n>=3)
 if(n===11&&t>=3)for(let i=0;i<3;i++)box(sx,sy-15-i*8,43,8,'#965121')
 if(n===15)for(let i=0;i<9;i++){
 const d=n===15?.72-t*.12:run+.24
 actor(X+55+d*296+(i%3-1)*47,Y-130-d*686-Math.floor(i/3)*59,1,true)
 }
 if(n===9){for(let i=0;i<16;i++)hex(ex+Math.sin(i*33)*t*24,ey-t*52+Math.cos(i)*38,Math.max(1,35-t*8),t<1?'#ffac36':'#48414188')}
 if(n>=15&&!F){
 actor(ex+66,ey+78,3,false,n>=21)
 if(n<=16)for(let i=0;i<3;i++)box(ex+66,ey+78-(18+i*6)*UNIT_SCALE,40*UNIT_SCALE,4*UNIT_SCALE,'#d8a45a')
 if(n>=17){actor(ex-108,ey+88+Math.max(0,4-t)*112*(n===17?1:0),0,n===17,true);actor(ex-22,ey+86,2)}
 if(n>=19)actor(ex+132,ey+74+(n===19?Math.max(0,2-t)*90:0),4,n===19)
 }
 if(F){
  const [a,b]=c.front,fx=a*96,fy=-b*39.19
  const [u,v]=c.target.length?c.target:[a,b+2],tx=u*96,ty=-v*39.19
  const angle=Math.atan2(tx-fx,(ty-fy)*1.414)*180/Math.PI
  const travel=c.advanceTime>0?1-c.advanceTime/.48:0,px=fx+(tx-fx)*travel,py=fy+(ty-fy)*travel
  if(stage&&c.slide>0&&c.target.length)stage.flipTile(tx,ty,1-c.slide/.92,true)
  for(const dx of [-24,20]){
   if(stage)stage.actor(px+dx,py+12,0,c.advanceTime>0,true,c,angle,c.volley>.34)
   else actor(X+px+dx,Y+py+12,0,c.advanceTime>0,true)
  }
  if(c.target.length&&c.slide<=0){
   for(let j=0;j<c.guards;j++){
    const px=tx+(j%3-1)*35,py=ty-32*Math.floor(j/3)
    if(stage)stage.actor(px,py,1,false,false,c,angle+180)
    else actor(X+px,Y+py,1)
   }
   if(c.volleyHits){
    this.volleySize=c.volleyHits;this.hitPlayed=false;g.combatSound?.('rifle')
   }
   const elapsed=.55-c.volley
   if(stage&&this.volleySize&&elapsed<.33){
    const project=(v:number)=>Y+v*stage.projection
    for(let j=0;j<2;j++){
     const id=c.guards+j%this.volleySize,hx=tx+(id%3-1)*35,hy=ty-32*Math.floor(id/3)
     const x=px+(j?20:-24),y=py+12
     if(elapsed<.1)fireLight(g,X+x+(hx-x)*.38,project(y+(hy-y)*.38)-21,X+hx,project(hy)-18,elapsed*10,1,0)
     else if(j<this.volleySize){
      if(!this.hitPlayed)stage.fx.emit(hx,hy)
      hitLight(g,X+hx,project(hy)-18,(elapsed-.1)/.23,1,false,id)
     }
    }
    if(elapsed>=.1&&!this.hitPlayed){g.combatSound?.('kill');this.hitPlayed=true}
   }
   c.volleyHits=0
   if(!stage&&c.volley>.34)g.line(X+fx-24,Y+fy-24,X+tx,Y+ty-22,5,'#ffda73')
  }
  for(const [i,j] of c.options()){
   const x=X+i*96,y=Y-j*rowHalf
   if(c.target.length)continue
   L(x,y-9,j===20?'占领':j%4===0?'金币':'推进',21)
   L(x,y+14,'−10',18)
   this.hits.push([x,y,128,2*rowHalf,()=>c.march(i,j),true])
  }
 }
 if(stage)stage.end()
 }
 const campHUD=n===3&&!!g.hud?.drawCamp?.(n,c.stock,c.wood,c.units,text[n].slice(0,this.full?999:Math.floor(t*30)))
 if(campHUD)g.hudVisible=true
 else{
 R(16,24,688,89,'#202c2cef',16)
 L(120,54,n<=3?'内城 · 营地':n>=17?'营救成功':F===2||n>=15?'02   突破包围':'01   营地防线',24)
 L(120,88,'N-'+('0'+n).slice(-2),18,'#abbdad')
 L(330,69,'金币  '+c.stock);L(474,69,'木头  '+c.wood);L(620,69,'步兵  '+(n===1?c.survivors:c.units))
 }
 if(F){
 R(30,133,660,85,'#242924ee',12)
 L(360,163,'占领丧尸基地     '+Math.floor((c.front[1]-3)*100/17)+'%',25)
 R(64,191,592,9,'#514c40',4)
 if(c.front[1]>3)R(64,191,592*(c.front[1]-3)/17,9,'#edaf55',4)
 R(34,1065,652,137,'#192827f2',18)
 L(360,1107,c.target.length?'清除守军 · 剩余 '+c.guards:'沿相邻地块推进，翻开红格占领基地',25)
 L(360,1158,'翻格 10 金币   ·   经济格奖励 5–15   ·   自动迎击',22,'#ffda89')
 }else{
 const msg=text[n].slice(0,this.full?999:Math.floor(t*30))
 if(text[n].includes('　')){
  const [name]=text[n].split('　')
  dialogue(g,name,storyLine(n),'',224,msg.length-name.length-1)
 }else if(!campHUD){
  R(24,1070,672,164,'#192827f2',18);R(47,1092,5,36,'#f5b84a')
  L(151,1110,n<=3?'序章 · 撤离':n<=8?'营地引导':n===24?'试玩结束':'战地通讯',24,'#ffd585')
  L(360,1156,msg.slice(0,24),24);L(360,1193,msg.slice(24),24)
 }
 if(n>=9&&wait[n])this.skipStory(()=>c.advance(),164)
 if(n===24)button(360,940,220,69,'重新体验',()=>{const tone=this.c.tone;this.c=new Campaign();this.c.tone=tone})
 else if(!wait[n]&&t>.5){
 const a:any={3:[96,-39,'战斗'],12:[0,175,'加固  −20'],14:[96,-39,'建造  −20'],16:[62,-235,'战斗']}
 const [dx,dy,label]=a[n],x=X+dx,y=Y+dy
 if(n!==3&&n!==16)hex(x,y,56,'#ffdd6133')
 const by=n<=4?988:y-147+6*Math.sin(T*5)
 if(n>4)g.poly([[x-14,by+31],[x+14,by+31],[x,by+51]],'#ffd66d')
 const fn=()=>{if([4,6,8].indexOf(n)>=0&&!this.full&&t*30<text[n].length)return;c.advance()}
 if(n===3){
  const cx=officer[0]+16,cy=officer[1]-165+4*Math.sin(T*5)
  if(!g.actionMarker?.('Battle',cx,cy,.65)){
   const shape=(r,k)=>g.poly(Array.from({length:6},(_,i)=>[cx+r*Math.sin(i*Math.PI/3),cy+r*Math.cos(i*Math.PI/3)]),k)
   shape(48,'#56251a');shape(45,'#ffd16b');shape(40,'#b63e21')
   for(const side of [-1,1]){
    const sword=(points,k)=>g.poly(points.map(([a,b])=>[cx+side*a,cy+b]),k)
    sword([[-23,18],[12,-18],[24,-24],[19,-11],[-17,24]],'#fff7d6')
    sword([[-25,8],[-21,4],[-4,21],[-8,25]],'#ffba38')
   }
   g.poly([[cx-10,cy+45],[cx+10,cy+45],[cx,cy+56]],'#ffcf6a')
  }
  this.hits.push([cx,cy,96,104,fn])
  return
 }
 button(x,by,203,66,label,fn,(n===14&&c.stock<20)?'#696960':'#b45822')
 this.hits.push([x,y,107,82,fn])
 }
 }
 if(c.ttl>0){R(81,936,558,68,'#32251eee',14);L(360,970,c.msg)}
 }
}




