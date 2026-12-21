const actions={Continue:'点击继续 ▶',Attack:'点击双剑，突破包围',Return:'返回主堡 ▶',Start:'开始防守 ▶',Next:'下一步 ▶',Building:'建造中…',Wait:'等待物资',Focus:'点击光圈内的地块'}

function rowsFor(message:string){
 const rows=message.split('\n')
 if(rows.length===1&&message.length>21){
  let cut=21
  while(cut>1&&'，。？！、：'.includes(message[cut]))cut--
  rows.splice(0,1,message.slice(0,cut),message.slice(cut))
 }
 return rows
}

export function dialogue(g:any,name:string,message:string,key:string,action='',size=224,letters=Infinity,extra=''){
 const role=name==='军官'?'Officer':name==='英雄 A'?'HeroA':name==='小兵'||name==='站岗士兵'?'Soldier':''
 if(g.overlays?.dialogue?.(role,name,size,key,letters,action,extra))return
 if(!g.dialoguePanel?.(role,size))g.rect(24,995,672,235,'#ffedcd',10)
 const blue='#008fcc'
 g.label(68,1016,name,28,blue,0,true)
 const rows=rowsFor(message)
 rows.forEach((row,i)=>{
  const visible=row.slice(0,Math.max(0,letters))
  if(visible)g.label(68,rows.length===1?1108:1088+i*40,visible,27,'#674629',0,true)
  letters-=row.length
 })
 if(action)g.label(663,1204,actions[action],26,blue,1,true)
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
