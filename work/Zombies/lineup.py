import bpy as b
from mathutils import Vector
from pathlib import Path
d=Path('SLG-Equip/outputs/Zombies').resolve()
s=b.context.scene
for o in list(s.objects):
 if o.type=='MESH':
  o.modifiers.clear()
  o.parent=None
  o.location.x-=.92
 else:b.data.objects.remove(o,do_unlink=True)
 n=0
for name,off in [('ZombieMini',-1.91),('ZombieBrute',1.08)]:
 with b.data.libraries.load(str(d/name/(name+'.blend')))as(src,tgt):tgt.objects=src.objects
 for o in tgt.objects:
  if o and o.type=='MESH':
   s.collection.objects.link(o);o.modifiers.clear();o.parent=None;o.location.x+=off
s.render.engine='CYCLES';s.render.resolution_x=1728;s.render.resolution_y=930;s.render.resolution_percentage=100;s.cycles.samples=9;s.cycles.use_denoising=True
s.render.film_transparent=False;s.world=b.data.worlds.new('Studio');s.world.color=(.87,.81,.75)
for loc,pow in [((-2,-4,5),320),((3,-2,3),110),((0,2,4),250)]:
 b.ops.object.light_add(type='AREA',location=loc)
 o=b.context.object;o.data.size=4;o.data.energy=pow;o.rotation_euler=(Vector((0,0,1))-o.location).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(0,-8,1.10),rotation=(1.570796327,0,0))
s.camera=b.context.object;s.camera.data.type='ORTHO';s.camera.data.ortho_scale=5
b.ops.mesh.primitive_plane_add(size=50,location=(0,0,-.002))
s.render.filepath=str(d/'Lineup.png')
b.ops.render.render(write_still=True)
