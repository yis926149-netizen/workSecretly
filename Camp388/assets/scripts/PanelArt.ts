import {_decorator,Component,Graphics,UITransform,Node,Color} from 'cc'
const {ccclass,property,executeInEditMode,requireComponent}=_decorator

// Static vector plates baked from the original drawing commands. A resize in
// the Scene view redraws the vector art without rasterizing it into a texture.
@ccclass('PanelArt')
@executeInEditMode
@requireComponent(Graphics)
export class PanelArt extends Component {
 @property({visible:false}) shapes='[]'
 @property({visible:false}) width=1
 @property({visible:false}) height=1

 onEnable(){
  this.node.on(Node.EventType.SIZE_CHANGED,this.paint,this)
  this.node.on(Node.EventType.ANCHOR_CHANGED,this.paint,this)
  this.paint()
 }
 onDisable(){
  this.node.off(Node.EventType.SIZE_CHANGED,this.paint,this)
  this.node.off(Node.EventType.ANCHOR_CHANGED,this.paint,this)
 }
 private paint(){
  const g=this.getComponent(Graphics)!,t=this.getComponent(UITransform)!
  const sx=t.width/this.width,sy=t.height/this.height
  const X=(x:number)=>x*sx-t.width*t.anchorX
  const Y=(y:number)=>t.height*(1-t.anchorY)-y*sy
  g.clear()
  for(const [kind,hex,a,b,w,h,r] of JSON.parse(this.shapes)){
   const color=new Color().fromHEX(hex)
   if(kind==='line'){
    g.strokeColor=color;g.lineWidth=r*Math.min(sx,sy)
    g.moveTo(X(a),Y(b));g.lineTo(X(w),Y(h));g.stroke()
    continue
   }
   g.fillColor=color
   if(kind==='poly'){
    g.moveTo(X(a[0][0]),Y(a[0][1]))
    for(let i=1;i<a.length;i++)g.lineTo(X(a[i][0]),Y(a[i][1]))
    g.close()
   }else if(r)g.roundRect(X(a),Y(b+h),w*sx,h*sy,r*Math.min(sx,sy))
   else g.rect(X(a),Y(b+h),w*sx,h*sy)
   g.fill()
  }
 }
}
