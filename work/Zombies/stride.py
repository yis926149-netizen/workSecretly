import bpy as b
from math import radians,pi
from mathutils import Matrix, Vector, Quaternion
from mathutils.bvhtree import BVHTree
s=b.context.scene
rig=next(o for o in s.objects if o.type=='ARMATURE')
ms=[o for o in s.objects if o.type=='MESH']
dg=b.context.evaluated_depsgraph_get()
def pose(a):
 for side,deg in [('L',a),('R',-a)]:
  pb=rig.pose.bones['Leg.'+side]
  pb.rotation_mode='QUATERNION'
  pb.rotation_quaternion=Quaternion(pb.bone.matrix_local.to_3x3().inverted()@Vector((1,0,0)),radians(deg))
 b.context.view_layer.update()
def bv(n):
 o=s.objects[n].evaluated_get(dg)
 return BVHTree.FromPolygons([o.matrix_world@v.co for v in o.data.vertices],[tuple(f.vertices) for f in o.data.polygons])
legs=[[x+'.'+side for x in ['Denim','Boot and leg','Lace','Toe']] for side in ['L','R']]
body=['Waist','Hip bridge','Bib pocket','Overalls','Hand.L','Hand.R']
brute=rig.name=='ZombieBrute'
if brute:
 legs=[['Trouser.'+side,'Boot and leg.'+side] for side in ['L','R']]
 body=['Hips','Hip bridge','Belly','Safety vest','Torn undershirt','Hand.L','Hand.R','Work band.L','Work band.R']
hits={}
for a in range(-45,46):
 pose(a)
 trees={n:bv(n) for n in legs[0]+legs[1]+body}
 for i in legs[0]+legs[1]:
  for j in body+(legs[1] if i in legs[0] else []):
   if trees[i].overlap(trees[j]): hits.setdefault((i,j),[]).append(a)
print('CONTACTS',hits,flush=True)
assert not hits
for x,yaw,angle in ([(-2.69,-.48,-22),(0,pi/2,31),(2.69,pi+.52,24)] if brute else [(-.68,-.52,-28),(0,pi/2,38),(.68,pi+.56,25)]):
 pose(angle)
 parts=[o.evaluated_get(dg) for o in ms]
 z=min((o.matrix_world@v.co).z for o in parts for v in o.data.vertices)
 mat=Matrix.Translation((x,0,-z))@Matrix.Rotation(yaw,4,'Z')
 for o in parts:
  me=b.data.meshes.new_from_object(o,depsgraph=dg,preserve_all_data_layers=True)
  new=b.data.objects.new('Stride',me)
  s.collection.objects.link(new)
  new.matrix_world=mat@o.matrix_world
for o in ms:o.hide_render=True
cam=s.camera
cam.location=(0,-8,1.13 if brute else .43)
cam.rotation_euler=(pi/2,0,0)
cam.data.ortho_scale=8.87 if brute else 2.05
s.render.resolution_x=1728
s.render.resolution_y=594 if brute else 840
s.render.resolution_percentage=100
s.cycles.samples=10
s.render.filepath=b.path.abspath('//'+rig.name+'_Stride.png')
b.ops.render.render(write_still=True)
