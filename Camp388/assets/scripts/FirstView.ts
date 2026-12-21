import {Campaign} from './Campaign'
import {edges,prices,titles} from './First'

// V9 artwork is 940 x 390 with transparent margins. Keep text inside the three bands.
export function dialogue(g:any,name:string,message:string,action='',size=224,letters=Infinity){
 const role=name==='军官'?'Officer':name==='英雄 A'?'HeroA':name==='小兵'||name==='站岗士兵'?'Soldier':''
 if(!g.dialoguePanel?.(role,size))g.rect(24,995,672,235,'#ffedcd',10)
 const blue='#008fcc'
 g.label(68,1016,name,28,blue,0,true)
 const rows=message.split('\n')
 if(rows.length===1&&message.length>21){
  let cut=21
  while(cut>1&&'，。？！、：'.includes(message[cut]))cut--
  rows.splice(0,1,message.slice(0,cut),message.slice(cut))
 }
 rows.forEach((row,i)=>{
  const visible=row.slice(0,Math.max(0,letters))
  if(visible)g.label(68,rows.length===1?1108:1088+i*40,visible,27,'#674629',0,true)
  letters-=row.length
 })
 if(action)g.label(663,1204,action,26,blue,1,true)
}

const enemyArt={ normal:{model:'Zombie_Story',size:1,width:32},
 mini:{model:'ZombieMini',size:.5,width:22},
 brute:{model:'ZombieBrute',size:1.35,width:50}
}
export function drawFirst(g:any,c:Campaign,hits:any[],dt:number){
 const second=c.fight===2,f=second?c.assault:c.level,s=typeof g.stage==='object'?g.stage:null,n=f.frame
 const R=(x,y,w,h,k,r=0)=>g.rect(x,y,w,h,k,r)
 const L=(x,y,t,size=22,k='#fff6df')=>g.label(x,y,t,size,k)
 const line=(x,y,u,v,w,k)=>g.line(x,y,u,v,w,k)
 const visible=f.tiles.filter(p=>p.seen>=0)
 const projection=s?s.projection:1
 const row=78.38*projection,vertical=.70710678*projection
 const south=Math.max(...visible.map(p=>p.y))
 const fit=Math.min(1,354/(64+96*Math.max(...visible.map(p=>Math.abs(p.q)))),second?738/((south-f.base.y)*row):1)
 const pan=Math.min(1,f.panTime/1.6),ease=pan*pan*(3-2*pan)
 const look=f.briefing==='outbound'?ease:f.briefing==='objective'?1:f.briefing==='return'?1-ease:0
 const zoom=fit+(1.32-fit)*look
 const homeY=second?Math.min(852,992-south*row*fit):640
 const origin=homeY+(640-zoom*row*f.base.y-homeY)*look
 const X=p=>360+p.x*110.85125*zoom,Y=p=>origin+p.y*row*zoom
 const hex=(x,y,r,k)=>g.poly(edges.map((_,i)=>[x+r*Math.cos(i*Math.PI/3),y+vertical*r*Math.sin(i*Math.PI/3)]),k)
 const bar=(x,y,w,v,k,trail=v)=>{
  R(x-w/2-2,y-2,w+4,9,'#202723',3)
  if(trail>v)R(x-w/2,y,w*trail,5,'#ffedb0')
  if(v)R(x-w/2,y,w*v,5,k)
 }
 const gold='#ffcf6a',mint='#91e3bc',dark='#182d30f5',pulse=Math.sin(n*.17)
 if(s){
  s.buildingScale=s.battleScale;s.dt=(f.won||f.lost)?0:dt;s.used.clear();s.camera.orthoHeight=640/45/zoom;s.frameMap(360,640+(origin-640)/zoom,true);s.put('Arena',0,0)
 }else R(0,0,720,1280,'#576c65')
 // Anchor the fog banks to viewport corners independently of map discovery.
 for(const sx of [-1,1])for(const sy of [-1,1]){
  const bank=[[18,22,2.1],[119,13,1.65],[34,104,2],[95,135,1.35],[6,191,1.65],[58,211,1.08],[4,256,.92]]
  bank.forEach(([u,v,r],i)=>{
   const x=360+sx*(360-u),y=640+sy*(640-v)
   const height=1.9+.06*Math.sin(n*.033+i+sx+sy)+i*.08
   if(s)s.put('FogBrick',(x-360)/zoom,((y-origin+9*r)/zoom+height*s.elevation)/projection,r/zoom,60*i*sx,height)
   else hex(x,y,52*r,'#dbe4e9')
  })
 }
 // Tile glyphs use the same coordinate space as the tap regions.
 function glyph(x:number,y:number,k:number,size:number){
  // 64-unit artwork from docs/UI/TileReview/White. Split cutouts into solid faces.
  const r=size*44/64,white='#ffffff'
  const poly=(pts:number[][])=>g.poly(pts.map(([a,b])=>[x+(a-32)*r,y+(b-32)*r]),white)
  const box=(a,b,w,h)=>R(x+(a-32)*r,y+(b-32)*r,w*r,h*r,white)
  if(k===1){
   box(5,10,54,9);box(9,22,46,4);box(9,51,46,4)
   for(const a of [9,36]){
    box(a,26,19,8);box(a,42,19,9)
   }
   box(9,34,11,8);box(44,34,11,8)
  }else if(k===2){
   poly(Array.from({length:21},(_,i)=>[32-23*Math.cos(i*Math.PI/20),36-26*Math.sin(i*Math.PI/20)]))
   poly([[9,39],[55,39],[61,45],[61,48],[3,48],[3,45]])
   poly([[14,51],[42,51],[37,56],[19,56]])
  }else if(k===3){
   poly([[6,49],[58,49],[61,56],[3,56]])
   poly([[12,34],[12,31],[44.54,2.77],[49.36,9.16],[31,23],[40,23],[51,34]])
   poly([[12,34],[19,34],[16,39],[12,39]])
   poly([[31,34],[51,34],[51,39],[28,39]])
   box(12,39,39,6)
   poly([[35.8,24.4],[54.16,10.55],[58.98,16.94],[40.6,30.78]])
  }else{
   const path:number[][]=[[14,22]]
   const curve=(a,b,c,d,e,h)=>{
    const [u,v]=path[path.length-1]
    for(let i=1;i<=12;i++){
     const t=i/12,q=1-t
     path.push([q**3*u+3*q*q*t*a+3*q*t*t*c+t**3*e,q**3*v+3*q*q*t*b+3*q*t*t*d+t**3*h])
    }
   }
   curve(14,1,51,1,51,21);curve(51,34,37,34,37,42);path.push([26,42])
   curve(26,29,40,29,40,21);curve(40,14,25,14,25,22)
   poly(path)
   poly(Array.from({length:16},(_,i)=>[31.5+6*Math.cos(i*Math.PI/8),53+6*Math.sin(i*Math.PI/8)]))
  }
 }
 if(second){
  const y=Y(f.base),v=f.base.y*78.38
  if(s){
   s.put('Earth',0,v)
   for(let i=0;i<6;i++){
    const a=i*Math.PI/3
    s.put('Reinforced',55.425*Math.sin(a),v+39.19*Math.cos(a),1,i*60)
   }
   s.put('HQ',0,v,.98,180,.02)
  }else hex(360,y,65*zoom,'#ac5343')
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3,b=a+Math.PI/3
   line(360+64*zoom*Math.cos(a),y+64*vertical*zoom*Math.sin(a),360+64*zoom*Math.cos(b),y+64*vertical*zoom*Math.sin(b),4*zoom,'#cf4333')
  }
  if(!(f.won||f.lost)){
   bar(360,y-62*zoom,128*zoom,f.base.hp/f.base.max,'#ff5642')
   if(!f.locked&&y-90*zoom>(f.frame<36?325:205)){
    R(302,y-90*zoom-16,116,32,'#682c25f5',9)
    L(360,y-90*zoom,'敌方基地',20,'#fff6ee')
   }
  }
 }
 const homes=new Set(f.tiles.filter(p=>p.owned).map(p=>p.q+','+p.r))
 for(const p of f.tiles){
  const x=X(p),y=Y(p),a=p.q*96,b=p.y*78.38
  if(x< -64||x>784)continue
  const ring=Math.max(Math.abs(p.q),Math.abs(p.r),Math.abs(p.q+p.r))
  if(!s)hex(x,y,63*zoom,p.owned?'#dcc591':ring<=3?'#bf9264':'#788454')
  if(s&&p.owned&&(!p.finish||p.built))s.put('Sand',a,b)
  if(p.seen<0)continue
  if(p.owned)edges.forEach(([q,r],i)=>{
   if(homes.has((p.q+q)+','+(p.r+r)))return
   if(s)s.put('Reinforced',a+48*q,b+39.19*(r+q*.5),1,60*i)
   else{
    const t=i*Math.PI/3,u=32*zoom*Math.cos(t),v=-22.62*zoom*Math.sin(t),cx=x+48*q*zoom,cy=y+39.19*(r+q*.5)*zoom
    line(cx-u,cy-v,cx+u,cy+v,6,'#6c4224')
   }
  })
  if(p.built){
   if(p.kind===5)continue
   if(s)s.defense(p.kind,a,b,p.gun?.yaw||0,.014)
   else L(x,y,titles[p.kind],20*zoom,'#254048')
   if(!(f.won||f.lost)&&p.kind===2)for(let i=0;i<24;i++){
    const t=i*Math.PI/12
    line(x+13*Math.cos(t),y-29+13*Math.sin(t),x+13*Math.cos(t+.26),y-29+13*Math.sin(t+.26),4,i*f.trainingFrames<24*p.training?gold:dark)
   }
   continue
  }
  if((f.won||f.lost)||f.locked)continue
  if(p.finish){
   // Turn for 21 simulation frames, keeping the original 30-frame build time.
   const t=Math.min(1,Math.max(0,1-(p.finish-n-f.remainder)/30))
   const turn=Math.min(1,t/.7)
   if(s)s.flipTile(a,b,turn,ring>1)
   else{
    const theta=Math.PI*(.5-.5*Math.cos(Math.PI*turn))
    g.poly(edges.map((_,i)=>[x+64*zoom*Math.cos(theta)*Math.cos(i*Math.PI/3),y-46*zoom*Math.sin(theta)+45*zoom*Math.sin(i*Math.PI/3)]),turn<.5?'#ceae79':'#edd39a')
   }
   if(s&&p.kind!==5&&t>=.7){
    const fall=Math.min(1,(t-.7)/.28)
    const settle=fall*fall*(3-2*fall)
    s.defense(p.kind,a,b,0,.014+.48*(1-settle))
   }
   continue
  }
  const active=p===f.focus,can=f.stock>=prices[p.kind]
  const size=zoom*(active?1.07+pulse*.05:1)*Math.min(1,(n-p.seen+1)/8+(p.seen?0:1))
  if(active)hex(x,y,62*zoom,'#ffed9266')
  const showPrice=!f.teaching||active
  if(s){
   const scale=size/zoom
   s.groundMark(['','Supply','Barracks','Turret','Mystery'][p.kind],a,b,44*scale,showPrice?-10*scale:0)
   if(showPrice)s.groundMark(String(prices[p.kind])+(can?'':'Red'),a,b,31*scale,18*scale)
  }else{
   glyph(x,y-(showPrice?10:0)*size,p.kind,size)
   if(showPrice)g.label(x,y+18*size,String(prices[p.kind]),19*size,can?'#ffffff':'#ae321f',.5,true)
  }
  if(f.step===6||active)hits.push([x,y,128*zoom,row*zoom,()=>f.buy(p),true])
 }
 for(const a of [f.hq,...f.allies,...f.enemies]){
  const hit=Math.max(0,(a.flash-n-f.remainder)/5)
  const recoil=a.role==='soldier'||a.role==='officer'?Math.max(0,(a.shot-n-f.remainder)/5)*.04:0
  const rx=a.x+a.kickX*hit-Math.sin(a.yaw*Math.PI/180)*recoil
  const ry=a.y+a.kickY*hit-Math.cos(a.yaw*Math.PI/180)*recoil
  const x=X({x:rx}),y=Y({y:ry}),foe=a.role==='zombie',off=a.role==='officer',base=a===f.hq,gun=a.role==='gun'
  if(!base&&!gun){
   if(s)s.actor(rx*110.85125,ry*78.38,foe?1:off?2:0,a.walking,!foe,c,a.yaw,a.shot>n,enemyArt[a.kind].model,enemyArt[a.kind].size)
   else hex(x,y-12,16*enemyArt[a.kind].size,foe?'#ab4034':'#315760')
  }
  if((f.won||f.lost))continue
  if(hit>0&&!foe)hex(x,y-18*zoom,(base?44:18)*zoom,'#ff794866')
  const tail=Math.min(1,Math.max(0,(a.flash+6-n-f.remainder)/8))
  bar(x,y-(base?35:gun?29:foe?-5:off?45:57)*zoom,(base?68:off?48:enemyArt[a.kind].width)*zoom,a.hp/a.max,foe?'#fc7959':off?gold:mint,(a.hp+(a.trail-a.hp)*tail)/a.max)
 }
 for(const h of f.shots){
  const t=(n+f.remainder+3-h.end)/3,tx=X(h.to),ty=Y(h.to)-18*zoom*enemyArt[h.to.kind].size
  if(h.gunYaw!==undefined&&s){
   const a=h.gunYaw*Math.PI/180,k=.61*s.battleScale*zoom
   for(const offset of [-.268,.268]){
    const x=X(h.from)+45*k*(1.85*Math.sin(a)+offset*Math.cos(a))
    const y=Y(h.from)-.014*s.elevation*zoom+k*(s.depth*(1.85*Math.cos(a)-offset*Math.sin(a))-s.elevation*1.395)
    fireLight(g,x,y,tx,ty,t,zoom,2)
   }
  }else{
   const dx=tx-X(h.from),dy=Y(h.to)-Y(h.from)
   const k=Math.min(.65,51*zoom/Math.max(1,Math.hypot(dx,dy/projection)))
   fireLight(g,X(h.from)+dx*k,Y(h.from)+dy*k-21*zoom,tx,ty,t,zoom,h.officer?1:0)
  }
 }
 for(const e of f.effects){
  if(s&&!e.emitted){s.fx.emit(e.x*110.85125,e.y*78.38,undefined,undefined,e.kill?2:e.heavy?1:0);e.emitted=true}
  hitLight(g,X(e),Y(e)-18*zoom*enemyArt[e.kind||'normal'].size,(n+f.remainder-e.start)/(e.heavy?12:e.officer?10:7),zoom,e.heavy,e.start,e.officer)
 }
 if(!(f.won||f.lost))for(const d of f.debris){
  const a=d.body,x=X(a),y=Y(a),t=(24-d.end+n)/24
  if(a.role==='zombie'){
   if(s)s.put(enemyArt[a.kind].model,a.x*110.85125,a.y*78.38,1.17,a.yaw,.225*enemyArt[a.kind].size,'Idle').setRotationFromEuler(90*Math.min(1,3*t),a.yaw,0)
   L(x,y-26-44*Math.sqrt(t),'+5',Math.round(zoom*(19+6*Math.exp(-8*t))),'#fff2a5')
  }else for(let i=0;i<7;i++)hex(x+39*t*Math.sin(i*4),y+27*t*Math.cos(i*4)-24*Math.sin(t*Math.PI),7,'#564535')
 }
 if(s)s.end()
 if((f.won||f.lost)){hits.length=0;if(f.lost||!second||f.victoryTime>=.65)settlement(g,c,hits);return}
 if(f.locked&&f.briefing!=='objective'){hits.length=0;return}
 const hud=s&&g.hud?.draw(f,g.speed)
 g.hudVisible=!!hud
 if(!hud){
 R(22,36,676,108,dark,20)
 L(125,72,second?'02  突破包围':'01  营地防线',25);L(125,112,second?'摧毁敌方基地':f.teaching?'备战教学':f.preparing?'备战中':'防守中',19,mint)
 L(353,73,'物资  '+f.stock,30,gold);L(353,112-(n%30<7?3:0),'每秒 +'+f.rate,19,mint)
 L(590,72,second?'敌方  '+Math.ceil(100*f.base.hp/f.base.max)+'%':'击退  '+f.kills+' / '+f.total,24);L(590,112,'步枪兵  '+f.soldiers+(second?'':' / 5'),19)
 if(!f.teaching&&!second){
  R(50,155,620,6,'#283535')
  if(f.kills)R(50,155,620*f.kills/f.total,6,mint)
 }
 }
 if(!hud&&f.preparing&&!f.teaching){
  const banner='准备防守   ·   '+f.countdown+' 秒后敌袭'
  R(130,194,460,92,dark,20)
  L(360,235,banner,30,f.countdown>3?mint:gold)
  R(162,266,396*(450-n)/450,6,gold,2)
 }
 // Mark offscreen threats against the viewport edge, not the underlying tiles.
 if(!(f.won||f.lost))for(const z of f.enemies){
  const x=X(z)
  if(x>=10&&x<=710)continue
  const side=x<10?-1:1,px=360+side*351,py=Y(z)-12
  g.poly([[px,py],[px-14*side,py-9],[px-14*side,py+9]],'#bf3923')
  g.poly([[px-3*side,py],[px-11*side,py-5],[px-11*side,py+5]],gold)
 }
 if(f.teaching||f.briefing==='objective'){
  hits.length=0
  const page=second?0:f.lesson,p=f.focus
  const site=page===1?null:f.guide[Math.floor((page-2)/2)]
  const cx=site?X(site):page===1?353:360,cy=site?Y(site):page===1?87:628
  const beat=(1-Math.cos(f.lessonTime*5))*.5
  const rad=second?126+beat*6:page===1?78:68+5*beat
  if(hud&&page===1){
   const margin=5+beat*2
   R(0,0,720,1280,'#09141dc2')
   R(470-margin,28-margin,214+margin*2,68+margin*2,'#ffea79',4)
  }else{
  // Four fans around a transparent circular opening keep the 3D model visible.
  const circle=(a:number,r:number)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)]
  const corners=[[720,1280],[0,1280],[0,0],[720,0]]
  for(let j=0;j<4;j++){
   const arc=Array.from({length:17},(_,i)=>circle((j+i/16)*Math.PI/2,rad))
   const end=arc[16],start=arc[0],corner=corners[j]
   const edge=(pt:number[])=>Math.abs(pt[0]-cx)<1?[cx,corner[1]]:[corner[0],cy]
   g.poly([...arc,edge(end),corner,edge(start)],'#09141dc2')
  }
  for(let j=0;j<48;j++){
   const a=j*Math.PI/24,b=a+Math.PI/24
   const [x,y]=circle(a,rad),[u,v]=circle(b,rad)
   line(x,y,u,v,5,'#ffe393')
  }
  }
  const messages=[
   ['这是我们的主堡。','守住它，每秒能获得 3 物资。'],
   ['物资可以用来翻开地块。','先建一个物资点。'],
   ['点击左下方的物资点。','花费 50 物资。'],
   ['物资点建好了！','现在每秒能获得 5 物资。'],
   ['点击右下方的兵营。','花费 60 物资，返还 20。'],
   ['兵营每 5 秒训练一名步枪兵。','他们会自动攻击靠近的丧尸。'],
   ['点击左上方的炮台。','花费 80 物资。'],
   ['炮台能同时击伤附近的丧尸。','守住主堡，击退 50 只！']
  ]
  const waiting=p&&f.stock<prices[p.kind]&&!f.building
  const msg=second?['摧毁敌方基地','步枪兵会自动前进，沿途消灭丧尸。']:messages[page]
  const action=!p?(second?'返回主堡 ▶':page===7?'开始防守 ▶':'下一步 ▶'):
   f.building?'建造中…':waiting?'等待物资':'点击光圈内的地块'
  dialogue(g,'军官',msg[0]+'\n'+(waiting?'还差 '+(prices[p.kind]-f.stock)+' 物资，正在补给…':msg[1]),action,244)
  if(!p){
   hits.push([360,1110,672,248,()=>{if(second)f.confirmObjective();else if(f.lesson===page)f.nextLesson()}])
  }else if(!f.building&&!waiting){
   hits.push([cx,cy,128*zoom,row*zoom,()=>f.buy(p),true])
   // Gloved pointer; fingertip moves towards the centre of the highlighted tile.
   const hx=cx+12+beat*11,hy=cy+9+beat*11
   const pts=[[0,0],[7,-3],[28,17],[32,10],[42,11],[47,16],[56,17],[68,32],[65,48],[50,63],[31,59],[6,42],[5,34],[11,30],[25,35],[-3,7]]
   const hand=pts.map(([x,y])=>[hx+x,hy+y])
   g.poly(hand,'#fffdf4')
   hand.forEach(([x,y],i)=>{const q=hand[(i+1)%hand.length];line(x,y,q[0],q[1],3,'#333d54')})
   line(hx+51,hy+65,hx+68,hy+48,11,'#eeb64a')
  }
  return
 }
 if(hud){
  if(f.until>n||second&&f.frame<120){
   R(114,1106,492,54,dark,6)
   L(360,1133,f.until>n?f.message:'摧毁敌方基地，步枪兵自动推进',22,gold)
  }
  return
 }
 R(28,1040,664,179,dark,20)
 if(second){
  L(360,1080,'摧毁敌方基地',26,gold)
  L(360,1130,f.until>n?f.message:'点击地块扩建，步枪兵自动进攻',24)
  L(360,1178,'每座兵营每 5 秒出兵 1 名　·　人数不限',20,mint)
  return
 }
 L(360,1080,f.preparing?'教学完成   ·   可继续扩建':'自由建造    ·    剩余 '+Math.ceil((2700-n)/30)+' 秒',22,gold)
 L(360,1130,f.until>n?f.message:!hits.length?'暂无可买地块':'点击已揭晓的地块，扩建防线',25)
 L(360,1178,'主堡耐久 '+f.hq.hp+' / 100     ·     击杀奖励 +5 物资',20,mint)
}

// Screen-space light layered over the 3D actors. All distances use design pixels.
export function fireLight(g:any,x:number,y:number,tx:number,ty:number,t:number,z:number,kind:number){
 const dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy)||1
 const ux=dx/d,uy=dy/d,heavy=kind===2
 const size=z*[1.15,1.4,1.55][kind],p=Math.min(1,.12+t*.88)
 const trail=(a:number,b:number,w:number,color:string)=>g.line(x+dx*a,y+dy*a,x+dx*b,y+dy*b,size*w,color)
 const tail=Math.max(0,p-Math.min(.66,57*size/d))
 if(kind===1){
  const start=Math.max(0,p-88*size/d)
  trail(start,p,11,'#4189ff55')
  trail(start,p,5,'#62edff')
  trail((start+p)*.5,p,2.6,'#ffffff')
  const r=size*(1-t)**2
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3+.22
   g.line(x,y,x+Math.cos(a)*14*r,y+Math.sin(a)*14*r,3*r,'#98faff')
  }
  g.line(x,y,x+ux*17*r,y+uy*17*r,9*r,'#f1ffff')
  return
 }
 trail(tail,p,heavy?11:7,'#ff7b214c')
 trail(tail,p,3.6,'#ffb139')
 trail((tail+p)*.5,p,2.3,'#fffee3')
 const hot=(1-t)*(1-t)
 if(hot<.02)return
 const r=size*(.4+.6*hot)
 for(const [w,c] of [[21,'#ff642738'],[13,'#ffb82d88'],[7,'#fff8c4']] as const){
  g.line(x,y,x+ux*r*11,y+uy*r*11,w*r,c)
 }
 for(const sign of [-1,1]){
  g.poly([[x,y],[x+ux*7*r,y+uy*7*r],[x+(ux*13-uy*sign*12)*r,y+(uy*13+ux*sign*12)*r]],'#ffdf76')
 }
 g.line(x,y,x+ux*r*19,y+uy*r*19,3.5*r,'#ffffff')
}
export function hitLight(g:any,x:number,y:number,t:number,z:number,heavy:boolean,seed:number,officer=false){
 if(t<0||t>=1)return
 const radius=(heavy?49:23)*z,fade=1-t
 const disk=(cx,cy,r,color)=>g.poly(Array.from({length:12},(_,i)=>[cx+r*Math.cos(i*Math.PI/6),cy+r*Math.sin(i*Math.PI/6)]),color)
 if(officer){
  const r=z*(9+30*Math.sqrt(t))
  disk(x,y,r,'#c243ff40')
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6,b=a+Math.PI/6
   g.line(x+r*Math.cos(a),y+r*Math.sin(a),x+r*Math.cos(b),y+r*Math.sin(b),4*z*fade,'#ff84ef')
   if(i%2===0)g.line(x+r*Math.cos(a),y+r*Math.sin(a),x+r*(1+fade)*Math.cos(a),y+r*(1+fade)*Math.sin(a),3*z*fade,'#fff2ff')
  }
  disk(x,y,27*z*fade,'#fb7fea')
  disk(x,y,18*z*fade,'#ffffff')
  return
 }
 const angle=seed*1.73
 if(heavy){
  for(let i=0;i<5;i++){
   const a=angle+i*2.4
   disk(x+Math.cos(a)*radius*t*.7,y+Math.sin(a)*radius*t*.5-radius*t*.64,radius*(.23+t*.34)*Math.sin(t*Math.PI),'#43322d42')
  }
 }
 const flash=radius*fade*(.7+.45*Math.sin(t*Math.PI*2))
 disk(x,y,flash*1.55,'#fa4d1e40')
 disk(x,y,flash,'#ff8a20a8')
 disk(x,y,flash*.68,'#ffdf6c')
 disk(x,y,flash*.43,'#fffef4')
 for(let i=0;i<(heavy?12:7);i++){
  const a=angle+i*2.4,dx=Math.cos(a),dy=Math.sin(a)
  const r=radius*(.68+(1-fade*fade)*(1+(i%4)*.27)),k=r-radius*.48*fade
  const v=y+radius*t*t*.55
  g.line(x+k*dx,v+k*dy,x+r*dx,v+r*dy,z*(1+3*fade),i%2?'#ffac39':'#fff3ac')
 }
}


function settlement(g:any,c:Campaign,hits:any[]){
 const second=c.fight===2,f=second?c.assault:c.level,win=f.won
 const t=f.victoryTime-(second&&win?.65:0)
 const clamp=(u:number)=>Math.max(0,Math.min(1,u))
 g.rect(0,0,720,1280,'#071827'+Math.round(185*clamp(t/.26)).toString(16).padStart(2,'0'))
 const a=clamp(t/.38)-1,dy=74+Math.round(105*(-2.5*a**3-1.5*a*a))
 const R=(x,y,w,h,k,r=0)=>g.rect(x,y+dy,w,h,k,r)
 const L=(x,y,str,size,k)=>g.label(x,y+dy,str,size,k,.5,true)
 const cream='#fff0cf',ink='#603c23',white='#fffdf1'
 const bright=win?'#ffce32':'#809cb8',edge=win?'#cb7916':'#405771',light=win?'#fff187':'#bdd5ea'
 function brick(x,y,w,h,face,side,shine){
  R(x,y+9,w,h,side,6);R(x,y,w,h,face,6);R(x+4,y,w-8,3,shine,1)
 }
 if(win)for(let i=0;i<42;i++){
  const u=clamp((t-.14-i%6*.04)/1.65),b=i*2.4,r=(180+i%7*38)*(1-(1-u)**3)
  if(!u||u===1)continue
  const x=360+r*Math.cos(b),y=506+r*Math.sin(b)+u*u*580
  g.line(x,y,x+11*Math.cos(b+u*16),y+13*Math.sin(b+u*13),6,['#ffcf54','#fff2bd','#60dbb8'][i%3])
 }
 const panelWidth=596,left=360-panelWidth/2
 brick(left,490,panelWidth,263,cream,'#bf9360',white)
 for(const x of [104,584]){R(x,477,32,14,edge,2);R(x+4,477,23,14,bright)}
 brick(left,486,panelWidth,128,bright,edge,light)
 for(const x of [123,594]){R(x,489,2,125,edge);R(x+2,489,2,125,light)}
 g.resultArt?.(win,486+dy)
 for(const [x,y] of [[63,584],[598,514]]){
  R(x,y,59,2,edge+'aa');R(x,y+2,59,2,light)
 }
 R(left+1,685,panelWidth-2,2,'#e8c593');R(left+1,687,panelWidth-2,2,white)
 for(const x of [163,554]){R(x,688,2,65,'#e8c593');R(x+2,688,2,65,white)}
 L(360,556,(second?'进攻':'防守')+(win?'胜利':'失败'),60,win?ink:white)
 L(360,660,win?(second?'敌方据点已摧毁':f.reinforcements?'援军抵达，营地守住了！':'营地守住了！'):'主堡已被攻破',30,ink)
 L(360,712,'击退 '+f.kills+'  ·  用时 '+Math.floor(f.frame/30)+' 秒',23,'#89623d')
 if(t<.48)return
 function button(x,w,title,face,side,shine,fn){
  brick(x-w/2,810,w,82,face,side,shine)
  for(const seam of [x-w/2+36,x+w/2-40]){
   R(seam,813,2,79,side+'a0');R(seam+2,813,2,79,shine+'a0')
   R(seam,892,2,8,'#00000025')
  }
  for(const [end,sy] of [[x-w/2+1,871],[x+w/2-36,831]]){
   R(end,sy,35,2,side+'a0');R(end,sy+2,35,2,shine+'a0')
  }
  L(x,851,title,30,white)
  hits.push([x,851+dy,w,91,fn])
 }
 if(win)button(360,316,'继续','#008fcc','#006398','#73d8ff',()=>c.advance())
 else{
  const reset=()=>{c.fight=0;c.enter(second?16:3)}
  button(216,258,'返回营地','#6282a1','#384e69','#bcdbef',reset)
  button(504,258,'重新挑战','#ee5036','#ad3022','#ffac81',()=>{reset();c.advance()})
 }
}
