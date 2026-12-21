"""Export rigid skinned runtime meshes from HeroA.blend."""
from pathlib import Path
import bpy as b
root=Path('SLG-Equip/Camp388/assets/resources').resolve()
scene=b.context.scene
rig=b.data.objects['HeroA']
rig.name='HeroARig'
parts=[o for o in scene.objects if o.type=='MESH']
# Blender joins UV layers by name. Normalize the Tripo and generated UV sets.
for part in parts:
 assert len(part.data.uv_layers)==1,part.name
 part.data.uv_layers.active.name="UVMap"
weapon=[o for o in parts if any(g.name in ('Gatling','Rotor') for g in o.vertex_groups) and any(c.name.startswith(('05','06')) for c in o.users_collection)]
assert len(weapon)>10
meshes=[]
for group,objects in [('HeroBody',[o for o in parts if o not in weapon]),('HeroWeapon',weapon)]:
 b.ops.object.select_all(action='DESELECT')
 for o in objects:o.select_set(True)
 b.context.view_layer.objects.active=objects[0]
 b.ops.object.join()
 ob=b.context.object
 ob.name=ob.data.name=group
 assert ob.find_armature()==rig
 assert all(len(v.groups)==1 for v in ob.data.vertices)
 meshes.append(ob)
 print(group,len(ob.data.polygons),[m.name for m in ob.data.materials])
for o in meshes+[rig]:o.select_set(True)
b.context.view_layer.objects.active=rig
b.ops.export_scene.fbx(filepath=str(root/'Art/HeroA.fbx'),use_selection=True,object_types={'ARMATURE','MESH'},add_leaf_bones=False,bake_anim=False,path_mode='COPY',embed_textures=True,use_triangles=False,use_mesh_modifiers=False)
