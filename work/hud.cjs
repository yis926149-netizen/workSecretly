// Run from Camp388 with Node 26. Generate high-density RGBA brick slices.
const fs=require('node:fs'),z=require('node:zlib')
const u=n=>{let a=Buffer.alloc(4);a.writeUInt32BE(n);return a}
function chunk(k,v){const p=Buffer.concat([Buffer.from(k),v]);return Buffer.concat([u(v.length),p,u(z.crc32(p))])}
function png(name,w,h,sample){
 const data=Buffer.alloc((w*4+1)*h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const rgba=sample((x+.5)/2,(y+.5)/2)
  if(rgba)rgba.forEach((v,i)=>data[y*(w*4+1)+1+4*x+i]=Math.max(0,Math.min(255,v)))
 }
 fs.writeFileSync('assets/resources/BattleHUD/'+name+'.png',Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([u(w),u(h),Buffer.from([8,6,0,0,0])])),chunk('IDAT',z.deflateSync(data)),chunk('IEND',Buffer.alloc(0))]))
}
const colors={milk:[255,232,181],exit:[249,71,41],supply:[255,194,8],fast:[24,177,247]}
for(const [name,w,c='milk',bottom=false] of [['exit',72,'exit'],['title',330],['supply',214,'supply'],['score',264],['counter',176],['troops',176],['castle',366,'milk',true],['fast',110,'fast',true],['campBar',648]]){
 const right=name==='supply'||name==='troops'||name==='fast'||name==='campBar'
 const single=name==='exit'
 const studWidth=42*720/940, studPitch=64*720/940, studHeight=14*720/940
 png(name,2*(w+16),168,(a,b)=>{
  const x=a-8,y=b-1,t=Math.abs(x-w/2)-Math.min(18+(w-72)*.1,32)
  const paint=(l=1,k=0)=>[...colors[c].map(v=>v*l+(255-v*l)*k),255]
  if((right||single)&&y<10){
   // Exit uses one centered stud with the same profile as the supply pair.
   const local=x-(w-12-studWidth/2-studPitch/2)
   const dx=single?x-w/2:local-Math.sign(local||1)*studPitch/2
   const u=dx/studWidth+.5,v=y-10+studHeight
   const bevel=Math.max(0,Math.abs(dx)-studWidth/2+2)
   if(u>=0&&u<=1&&v>=0&&bevel**2+Math.max(0,2-v)**2<=4){
    const shade=Math.min(1,u/.2,(1-u)/.28)
    return paint(.80+.18*shade,v<1?.62:.14+.24*Math.exp(-((u-.25)**2)/.016))
   }
  }
  if(name==='castle'&&x>=0&&x<w&&y>=4&&y<10&&Math.abs(t)<10)
   return paint(.82+.16*Math.cos((t+2)*.18),y<5?.5:.36*Math.exp(-((t+5)**2)/9))
  if(x>=0&&x<w&&y>=10&&y<68&&Math.min(x,w-x)+Math.min(y-10,68-y)>2){
   if(name==='campBar'){
    // Three recessed joints across one face and its lower lip.
    const offset=x-(234+140*Math.round((x-234)/140))
    if(x>220&&x<520){
     if(offset>=-1.5&&offset<0)return y<62?[218,177,109,255]:[142,107,61,255]
     if(offset>=0&&offset<1.5)return y<62?[255,251,230,255]:[209,177,119,255]
    }
    if(y>=66.5)return [163,109,45,255]
    if(y>=62)return [226,177,97,255]
    if(y>=60.5)return [255,244,205,255]
   }
   if(bottom){
    if(y<16)return paint(1,y<11?.85:.53)
    if(y<17||x<1.5)return paint(1,.69)
    if(y>66||x>w-2)return paint(.88)
    return paint(1,.3*(68-y)/51)
   }
   if(y>=62)return paint(y<63?.8:.69)
   if(y<12||x<1.5)return paint(1,.69)
   if(y>=60||x>w-2)return paint(.89)
   return paint(1,.30*(1-(y-12)/48)+.13*Math.exp(-((x/w-.2)**2)*55))
  }
  const d=Math.hypot(Math.max(0,-x,x-w),Math.max(0,16-y,y-69))
  if(name==='campBar')return [48,29,6,18*Math.exp(-d*d/6)]
  return [48,29,6,36*Math.exp(-d*d/22)]
 })
}
for(const [name,rgb] of Object.entries({green:[118,211,29],red:[247,76,36],track:[96,53,28],badge:[54,151,51]})){
 png(name,128,64,(x,y)=>[...rgb.map(v=>v*(y<2||y>30?.66:1)+Math.max(0,14-y)*3),255])
}
// Camp objective tile, viewed from above.
png('mission',1328,276,(a,b)=>{
 const x=a-8,y=b-12
 // Rounded studs sit on the top plane with a curved foot and contact shadow.
 const dx=Math.abs(x-63)-24.5,dy=y+5
 const u=dx/16, arc=6*Math.sqrt(Math.max(0,1-u*u))
 if(Math.abs(u)<=1){
  if(Math.abs(dy)<=arc)return [255,242-dy*.65,207-dy*1.6,255]
  if(dy>arc&&dy<=10+arc){
   const light=Math.exp(-((u*Math.sign(x-63)+.32)**2)/.29)
   return [186+46*light,137+47*light,57+43*light,255]
  }
 }
 const shade=Math.max(0,1-((dx-2)/20)**2-((y-6)/8)**2)
 if(y>=0&&y<114&&x>=Math.max(0,9-y, y-110)&&x<=648-Math.max(0,9-y,y-110)){
  if(y<13&&[553,597].some(j=>Math.abs(x-j+13-y)<.85))return [230,195,134,255]
  if(y<13)return [255-44*shade,230+y*1.8-64*shade,150+y*3.5-58*shade,255]
  if(y<15)return [255,254,239,255]
  if(y<53&&x>540&&x<630&&((x-553+Math.max(0,13-y))%44)>=0&&((x-553+Math.max(0,13-y))%44)<2)return [240,204,148,255]
  if(y>=51&&y<53)return [233,192,128,255]
  if(y>=53&&y<55)return [255,250,235,255]
  return [255,241-y*.06,218-y*.16,255]
 }
 const d=Math.hypot(Math.max(0,-x,x-648),Math.max(0,9-y,y-118))
 return [48,29,6,85*Math.exp(-d*d/34)]
})
