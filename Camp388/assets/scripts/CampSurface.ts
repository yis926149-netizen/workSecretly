import {_decorator, CCObject, Color, Component, Material, Mesh, MeshRenderer, Node, utils, Vec3} from 'cc'
import {campGeometry} from './CampGeometry'

const {ccclass,executeInEditMode,property}=_decorator
const surfaces=campGeometry()

// Only the editable layer lives in the scene. Mesh batches have no asset UUID
// and must never be written back by Creator when the designer saves the scene.
@ccclass('CampSurface')
@executeInEditMode
export class CampSurface extends Component {
 @property({visible:false}) surface=''
 @property({visible:false}) origin=new Vec3()
 // Creator can destroy child renderers before this component on scene changes.
 private batches:{child:Node,mesh:Mesh,material:Material}[]=[]

 onLoad(){
  const source=surfaces.get(this.surface)
  if(!source)throw new Error('Unknown camp surface: '+this.surface)
  for(const [key,data] of source){
   const child=new Node(key)
   child.hideFlags=CCObject.Flags.DontSave|CCObject.Flags.HideInHierarchy
   child.setPosition(-this.origin.x,-this.origin.y,-this.origin.z)
   this.node.addChild(child)
   const renderer=child.addComponent(MeshRenderer)
   const material=new Material()
   material.initialize({effectName:'builtin-unlit'})
   material.setProperty('mainColor',new Color().fromHEX(key))
   const mesh=utils.createMesh(data)
   renderer.mesh=mesh
   renderer.setMaterial(material,0)
   this.batches.push({child,mesh,material})
  }
 }
 onDestroy(){
  for(const {child,mesh,material} of this.batches){
   if(child.isValid)child.destroy()
   if(mesh.isValid)mesh.destroy()
   if(material.isValid)material.destroy()
  }
  this.batches.length=0
 }
}
