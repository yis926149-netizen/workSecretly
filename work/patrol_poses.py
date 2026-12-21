import bpy as b,json
data={}
for name in ['Rifleman','Infantry_Story','Officer_Story','Zombie_Story']:
 b.ops.wm.read_factory_settings(use_empty=True)
 b.ops.import_scene.fbx(filepath='Camp388/assets/resources/Art/'+name+'.fbx',force_connect_children=False)
 o=next(o for o in b.context.scene.objects if o.type=='ARMATURE')
 clips=data[name]={}
 for a in b.data.actions:
  key=a.name.split('|')[-1].replace('Rifle_','')
  if key not in ['Run','Aim','Fire','PanicRun','Idle','Celebrate','ZombieChase','FallApart']:continue
  if key=='FallApart' and name!='Infantry_Story':continue
  o.animation_data.action=a
  b.context.view_layer.update()
  clip=clips[key]={}
  for f in range(1,int(a.frame_range[1])+1):
   b.context.scene.frame_set(f)
   for bone in o.pose.bones:
    if bone.name=='Root':continue
    mat=bone.parent.matrix.inverted() @ bone.matrix
    q=mat.to_quaternion()
    clip.setdefault(bone.name,[]).append([round(n,7) for n in [q.x,q.y,q.z,q.w,*[t*.01 for t in mat.translation]]])
  print(name,key,[(k,len(set(map(tuple,v)))) for k,v in clip.items()][:4])
open('Camp388/assets/scripts/Poses.ts','w').write('// Generated from the original FBX actions by work/patrol_poses.py at 24 fps.\nexport const poses:any='+json.dumps(data,separators=(',',':'))+'\n')
