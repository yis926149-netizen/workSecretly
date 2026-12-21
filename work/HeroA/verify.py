"""Run against infantry.blend to verify the edited source and both exports."""
import bpy as b, bmesh, tempfile, shutil, math
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
root=Path("SLG-Equip/outputs/HeroA").resolve()
def snapshot():
 m=b.data.objects['Shared_Head_Tripo'].data
 return [tuple(v.co) for v in m.vertices],[tuple(p.vertices) for p in m.polygons]
original=snapshot()
b.ops.wm.open_mainfile(filepath=str(root/'HeroA.blend'),load_ui=False)
assert original==snapshot()
def tree(o):
 return BVHTree.FromPolygons([o.matrix_world@v.co for v in o.data.vertices],[tuple(f.vertices) for f in o.data.polygons])
def check(name,hero=True):
 meshes=[o for o in b.context.scene.objects if o.type=='MESH']
 assert not any(o.name.startswith('Cuff') for o in meshes)
 assert sum(o.name.startswith('Muscle.') for o in meshes)==(2 if hero else 0)
 if hero:
  for side in ['R','L']:
   a=b.data.objects['InfantryArm.'+side]
   arm=tree(a)
   for part in ['Muscle.','Clip.']:
    other=b.data.objects[part+side]
    assert arm.overlap(tree(other)),(name,side,part)
   assert not any(i!=j and set(a.data.polygons[i].vertices).isdisjoint(a.data.polygons[j].vertices) for i,j in arm.overlap(arm))
 print(name,len(meshes),'meshes',sum(len(o.data.polygons) for o in meshes),'faces')
 for o in meshes:
  assert o.data.uv_layers.active
  assert all(len(p.vertices)==4 and p.area>0 for p in o.data.polygons),o.name
  bm=bmesh.new();bm.from_mesh(o.data)
  assert all(e.is_manifold for e in bm.edges),o.name
  if o.name.startswith("InfantryArm."):
   bm.verts.ensure_lookup_table()
   visited=set()
   todo=[bm.verts[0]]
   while todo:
    v=todo.pop()
    if v not in visited:
     visited.add(v)
     todo.extend(e.other_vert(v) for e in v.link_edges)
   assert len(visited)==len(bm.verts),o.name
  bm.free()
  if hero:
   assert o.find_armature(),o.name
   assert all(len(v.groups)==1 and v.groups[0].weight==1 for v in o.data.vertices),o.name
   if o.name.startswith(("Muscle.","InfantryArm.")):
    assert all(o.vertex_groups[v.groups[0].group].name=='Arm.'+o.name[-1] for v in o.data.vertices)
 centers=[];errors=[]
 for o in meshes:
  if not o.name.startswith(('Bore_','Receiver','Annular collar')):continue
  pts=[o.matrix_world@v.co for v in o.data.vertices]
  zmin=min(v.y for v in pts)
  front=[v for v in pts if v.y<zmin+.00001]
  c=sum(front,Vector())/len(front)
  if o.name.startswith("Bore_"):
   centers.append(c)
   assert len(front)==32,len(front)
  for p in front:
   r=(p-c).length
   if r<.00001:continue
   target=(.034,.0445) if o.name.startswith('Bore_') else (.172,) if o.name.startswith('Receiver') else (.144,.158)
   errors.append(min(abs(r-t) for t in target))
 assert len(centers)==6
 c=sum(centers,Vector())/6
 errors.extend([abs((p-c).length-.103) for p in centers])
 print('Max radial error', max(errors))
 assert max(errors)<.00001
check('BLEND')
with tempfile.TemporaryDirectory(dir='/private/tmp') as tmp:
 for n in ['HeroA','Gatling']:
  b.ops.wm.read_factory_settings(use_empty=True)
  target=Path(tmp)/(n+'.fbx')
  shutil.copyfile(root/target.name,target)
  assert (root/'Textures/HeroA_BaseColor.png').read_bytes() in target.read_bytes()
  b.ops.import_scene.fbx(filepath=str(target),use_image_search=False)
  b.context.view_layer.update()
  check(n,n=='HeroA')
print('PASS')
