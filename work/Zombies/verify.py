import bpy as b,bmesh,tempfile,shutil
from pathlib import Path
from mathutils.bvhtree import BVHTree
def bv(o):return BVHTree.FromPolygons([o.matrix_world@v.co for v in o.data.vertices],[tuple(f.vertices) for f in o.data.polygons])
def pts(n):
 o=b.data.objects[n]
 return [o.matrix_world@v.co for v in o.data.vertices]
ref={n:pts(n) for n in ['Hand.L','Hand.R','Shared_Head_Tripo']}
for n,ratio in [('ZombieMini',.5),('ZombieBrute',1.35)]:
 d=Path('SLG-Equip/outputs/Zombies').resolve()/n
 with tempfile.TemporaryDirectory(dir='/private/tmp') as folder:
  f=Path(folder)/(n+'.fbx')
  shutil.copyfile(d/f.name,f)
  assert (d/(n+'.png')).read_bytes() in f.read_bytes()
  for fmt in ['blend','fbx']:
   if fmt=='blend':b.ops.wm.open_mainfile(filepath=str(d/(n+'.blend')),load_ui=False)
   else:
    b.ops.wm.read_factory_settings(use_empty=True)
    b.ops.import_scene.fbx(filepath=str(f),use_image_search=False)
   b.context.view_layer.update()
   ms=[o for o in b.context.scene.objects if o.type=='MESH']
   for o in ms:
    assert o.find_armature() and o.data.uv_layers.active
    assert all(len(v.groups)==1 and v.groups[0].weight==1 for v in o.data.vertices)
    assert all(len(p.vertices)==4 and p.area>1e-11 for p in o.data.polygons)
    bm=bmesh.new();bm.from_mesh(o.data);assert all(e.is_manifold for e in bm.edges);bm.free()
    if fmt=='blend':
     tree=bv(o)
     if o.name!='Shared_Head_Tripo':
      pairs=[(i,j)for i,j in tree.overlap(tree) if i<j and set(o.data.polygons[i].vertices).isdisjoint(o.data.polygons[j].vertices)]
      if pairs:print('CHECK self',o.name,len(pairs))
     if not any(tree.overlap(bv(p))for p in ms if p!=o):print('CHECK loose',o.name)
   for side in ['L','R']:
    assert bv(b.data.objects['Hand.'+side]).overlap(bv(b.data.objects['Arm.'+side])),side
   for key,old in ref.items():
    vs=pts(key);assert len(old)==len(vs)
    k=(vs[0]-vs[-1]).length/(old[0]-old[-1]).length
    for a,c in zip(old,vs):assert abs((a-old[0]).length*k-(c-vs[0]).length)<1e-5,key
   heights=[v.z for o in ms for v in pts(o.name)]
   assert abs(min(heights))<.00001 and abs(max(heights)-1.638*ratio)<.00001
   print(n,fmt,'height',max(heights),'quads',sum(len(o.data.polygons) for o in ms))
print('PASS')
