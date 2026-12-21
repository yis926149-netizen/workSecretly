# Run in background Blender from the workspace root. Join only the runtime copies.
import bpy as b
from pathlib import Path
base=Path('SLG-Equip').resolve()
for name in ('ZombieMini','ZombieBrute'):
 b.ops.wm.open_mainfile(filepath=str(base/'outputs/Zombies'/name/(name+'.blend')),load_ui=False)
 rig=b.data.objects[name]
 rig.name=name+'Rig'
 b.ops.object.select_all(action='DESELECT')
 for o in b.context.scene.objects:
  if o.type=='MESH':
   o.select_set(True)
   b.context.view_layer.objects.active=o
 b.ops.object.join()
 body=b.context.object
 body.name='Body'
 atlas=next(m for m in body.data.materials if "ABS" in m.name)
 body.data.materials.clear()
 body.data.materials.append(atlas)
 for face in body.data.polygons:face.material_index=0
 assert len(body.data.materials)==1 and body.find_armature()==rig
 assert all(len(v.groups)==1 for v in body.data.vertices)
 rig.select_set(True)
 b.context.view_layer.objects.active=rig
 b.ops.export_scene.fbx(filepath=str(base/'Camp388/assets/resources/Art'/(name+'.fbx')),use_selection=True,object_types={'ARMATURE','MESH'},add_leaf_bones=False,bake_anim=False,path_mode='COPY',embed_textures=True,use_triangles=False,use_mesh_modifiers=False)
