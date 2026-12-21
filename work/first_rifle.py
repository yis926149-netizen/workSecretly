import bpy as b
b.ops.wm.read_factory_settings(use_empty=True)
art='Camp388/assets/resources/Art/'
b.ops.import_scene.fbx(filepath=art+'Rifleman.fbx',force_connect_children=False)
rig=next(o for o in b.context.scene.objects if o.type=='ARMATURE')
rig.animation_data.action=next(a for a in b.data.actions if a.name.endswith('Aim'))
b.context.scene.frame_set(1)
o=b.data.objects['Toy_Rifle_Final']
mesh=b.data.meshes.new_from_object(o.evaluated_get(b.context.evaluated_depsgraph_get()))
mesh.transform(o.matrix_world)
b.ops.object.select_all(action='DESELECT')
obj=b.data.objects.new('FieldRifle',mesh)
b.context.scene.collection.objects.link(obj)
obj.select_set(True)
b.context.view_layer.objects.active=obj
print('bounds',obj.dimensions[:])
b.ops.export_scene.fbx(filepath=art+'FieldRifle.fbx',use_selection=True,bake_anim=False)
