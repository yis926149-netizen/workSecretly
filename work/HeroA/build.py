# Blender 5.3. Run on the original infantry quad source with --factory-startup --disable-autoexec
import bpy as b, bmesh, os,sys,json,math
from pathlib import Path
from math import *
from mathutils import Vector as V,Matrix,Euler
from collections import Counter
O=b.ops; C=b.context; D=b.data; s=C.scene;root=Path('SLG-Equip/outputs/HeroA').resolve()
src=Path(__file__).resolve().parent
import ast
palette=next(stmt.value for stmt in ast.parse((src/'atlas.py').read_text()).body if isinstance(stmt,ast.Assign) and stmt.targets[0].id=='colors')
colors={kw.arg:ast.literal_eval(kw.value) for kw in palette.keywords}
head=D.objects['Shared_Head_Tripo'];rig=D.objects['Infantry_Rig'];rig.animation_data_clear()
# Retain the infantry arm and wrist meshes, omitting its separate sleeve cuff.
arm_sources={}
for side in ('L','R'):
 o=D.objects['Sleeve.'+side]
 inds=list(range(42))+list(range(60,78))
 arm_sources[side]=[o.matrix_world@o.data.vertices[i].co for i in inds]
for obj in list(D.objects):
 if obj not in (rig,head):D.objects.remove(obj,do_unlink=True)
for a in list(D.actions):D.actions.remove(a)
for p in rig.pose.bones:p.matrix_basis.identity()
rig.name='HeroA';rig.data.name='HeroA_Rigid';rig.data.pose_position='POSE';rig.hide_set(False)
C.view_layer.objects.active=rig;rig.select_set(True)
O.object.mode_set(mode='EDIT');bones=rig.data.edit_bones
for bn in bones:bn.use_connect=False
def adjust(name,a,z,parent=None):
 bn=bones.get(name) or bones.new(name)
 bn.head=a;bn.tail=z
 if parent:bn.parent=bones[parent]
 return bn
adjust('Pelvis',(0,0,.50),(0,0,.63))
adjust('Torso',(0,0,.63),(0,0,1.21))
adjust('Head',(0,0,1.21),(0,0,1.69))
for t,id in [(1,'L'),(-1,'R')]:
 adjust('Leg.'+id,(t*.181,0,.498),(t*.206,0,.045))
 a=(.395*t,0,1.075);w=(t*.558,-.15,.633) if t>0 else (-.599,-.17,.702)
 adjust('Arm.'+id,a,w)
 adjust('Hand.'+id,w,(.562,-.156,.53) if t>0 else (-.604,-.176,.612))
gx,gy,gz=-.604,-.176,.322
bn=bones['Rifle_Carry'];bn.name='Gatling'
adjust('Gatling',(gx,gy,.612),(gx,gy-.18,.612),'Hand.R')
adjust('Rotor',(gx,gy-.13,gz),(gx,gy-.70,gz),'Gatling')
O.object.mode_set(mode='OBJECT')
C.view_layer.update()
sheet=D.images.load(str(root/'Textures/HeroA_BaseColor.png'));sheet.pack()
def material(name,rough,metallic):
 m=D.materials.new(name);m.use_nodes=True;tree=m.node_tree
 bs=next(n for n in tree.nodes if n.type=='BSDF_PRINCIPLED')
 bs.inputs['Roughness'].default_value=rough;bs.inputs['Metallic'].default_value=metallic
 tex=tree.nodes.new('ShaderNodeTexImage');tex.image=sheet;tex.location=(-430,300);tree.links.new(tex.outputs['Color'],bs.inputs['Base Color']);return m
plastic=material('A • Printed ABS',.35,0);metal=material('A • Satin metal',.31,.58)
groups={}
for key in ['01 Head','02 Vest','03 Harness','04 Limbs','05 Gatling','06 Rotor']:
 col=D.collections.new(key);s.collection.children.link(col);groups[key[:2]]=col
def assign(o,g):
 for col in list(o.users_collection):col.objects.unlink(o)
 groups[g].objects.link(o)
def paint(o,inks,printed=None):
 me=o.data;me.materials.clear();uv=me.uv_layers.active or me.uv_layers.new(name='UVMap')
 for p,ink in zip(me.polygons,inks):
  mat=metal if ink in ['steel','iron','brass','gold','bronze','carbon','black'] else plastic
  if me.materials.find(mat.name)<0:me.materials.append(mat)
  p.material_index=me.materials.find(mat.name)
  cell=list(colors).index(ink)
  for j,loop in enumerate(p.loop_indices):
   x,y,z=o.matrix_world@me.vertices[me.loops[loop].vertex_index].co
   a=printed(x,y,z,p) if printed else None
   if a is None:a=(128+256*(cell%8)+48*(1 if j in (1,2) else -1),1728+128*(cell//8)+32*(1 if j in (2,3) else -1))
   uv.data[loop].uv=(a[0]/2048,1-a[1]/2048)
def mesh(name,verts,faces,inks,bone,group='02',angle=.93,printed=None):
 me=D.meshes.new(name);me.from_pydata(verts,[],faces);me.update()
 bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
 for e in bm.edges:
  assert e.is_manifold,(name,e.index)
  e.smooth=e.calc_face_angle(0)<angle
 for f in bm.faces:f.smooth=angle>0
 bm.to_mesh(me);bm.free();me.update()
 o=D.objects.new(name,me);groups[group].objects.link(o)
 o.parent=rig;o.vertex_groups.new(name=bone).add(range(len(verts)),1,'REPLACE');o.modifiers.new('Rigid link','ARMATURE').object=rig
 paint(o,inks,printed);return o
def sweep(name,rows,ink,bone='Torso',group='02',angle=.93,printed=None,bands=None,closed=False):
 n=len(rows[0]);vs=[V(p) for row in rows for p in row];fs=[];inks=[]
 for j in range(len(rows) if closed else len(rows)-1):
  a=j*n;z=(j+1)%len(rows)*n
  for i in range(n):
   h=(i+1)%n
   fs.append((a+i,a+h,z+h,z+i));inks.append((bands or {}).get(j,ink))
 if not closed:
  for k in [0,len(vs)-n]:
   if n==4:fs.append(tuple(range(k,k+4)));inks.append(ink);continue
   ix=len(vs);vs.append(sum(vs[k:k+n],V())/n)
   for i in range(0,n,2):
    fs.append((k+i,k+i+1,k+(i+2)%n,ix));inks.append(ink)
 return mesh(name,vs,fs,inks,bone,group,angle,printed)
def corners(w,d,r):
 return [(-w+r,-d),(w-r,-d),(w,-d+r),(w,d-r),(w-r,d),(-w+r,d),(-w,d-r),(-w,-d+r)]
def box(name,pos,dims,ink,bone='Torso',group='02',r=.011,rot=(0,0,0),printed=None):
 x,y,h=[v/2 for v in dims];a=Euler(rot).to_matrix();r=min(x*.42,h*.44,y*.47,r)
 return sweep(name,[[V(pos)+a@V((u,v,z)) for u,v in corners(x-k,y-k,r)]for z,k in [(-h,r*.62),(-h+r*.67,0),(h-r*.67,0),(h,r*.62)]],ink,bone,group,.64,printed)
def angles(n):return [tau*i/n for i in range(n)]
def sp(x,e=.75):return copysign(abs(x)**e,x)
def barrel(name,c,profile,ink,bone,group,n=16,axis=(0,0,1),**kw):
 rot=V((0,0,1)).rotation_difference(V(axis).normalized())
 return sweep(name,[[V(c)+rot@V((r*cos(a),r*sin(a),z))for a in angles(n)]for z,r in profile],ink,bone,group,**kw)
# Original topology, coordinates and original skin weights. A single height offset fits the larger vest.
H='Head';shift=.127
head.location.z+=shift;assign(head,'01')
C.view_layer.update()
paint(head,['skin']*len(head.data.polygons),lambda x,y,z,p:(512+x*1600,408+(1.275+shift-z)*1600) if p.center.y<-.095 else None)
head['Source']='infantry.blend / Shared_Head_Tripo • unmodified local vertex positions and faces'
for p in head.data.polygons:p.use_smooth=True
# Sculpted cropped hair with ear clearance
sweep('Crop',[[ (w*sp(sin(a)),cy-d*sp(cos(a)),shift+z+.014*(1-cos(a)))for a in angles(20)] for z,w,d,cy in [(1.108,.129,.091,.098),(1.132,.204,.126,.096),(1.164,.222,.141,.096),(1.316,.248,.174,.077),(1.406,.245,.189,.066),(1.469,.204,.157,.06)]],'hair',H,'01')
for t in [-1,1]:
 sweep('Sideburn'+str(t),[[(t*(x+r*cos(a)),y+w*sin(a),shift+z)for a in angles(10)]for x,y,z,r,w in [(.209,-.118,1.234,.012,.018),(.208,-.116,1.248,.023,.031),(.211,-.117,1.318,.026,.04),(.212,-.072,1.37,.031,.099),(.188,-.053,1.41,.037,.115)]],'hair',H,'01')
sweep('Beret welt',[[ (w*sp(sin(a)),.006-d*sp(cos(a)),shift+z-.018+.018*cos(a))for a in angles(36)]for w,d,z in [(.246,.266,1.358),(.26,.277,1.365),(.263,.279,1.393),(.25,.265,1.401)]],'band',H,'01')
def emblem(x,y,z,p):
 if p.center.y<-.185 and -.195<p.center.x<.193 and p.center.z<shift+1.598:
  return (384+min(368,max(-368,(x+.012)*2650)),1336-min(295,max(-302,(z-1.507-shift)*2650)))
rows=[]
for x,y,w,d,z,lift in [(0,.002,.222,.229,1.373,0),
 (-.003,.002,.255,.271,1.381,.001),
 (-.004,.002,.270,.282,1.389,.002),
 (-.009,.002,.278,.287,1.409,.002),
 (-.023,.004,.292,.292,1.426,.03),
 (-.046,.006,.312,.299,1.433,.066),
 (-.067,.007,.333,.302,1.446,.096),
 (-.074,.008,.336,.303,1.466,.104),
 (-.071,.009,.327,.301,1.496,.092),
 (-.055,.01,.302,.29,1.53,.073),
 (-.03,.012,.269,.269,1.56,.055),
 (-.009,.01,.224,.242,1.589,.039),
 (.013,.01,.195,.197,1.61,.025),
 (.026,.011,.134,.143,1.625,.014),
 (.033,.012,.071,.082,1.634,.006),
 (.035,.012,.028,.034,1.637,.002)]:
 # Rolled left edge, fitted lower opening and gently sloped crown.
 j=len(rows)
 leftX=[-.228,-.243,-.256,-.26,-.275,-.288,-.304,-.323,-.341,-.35,-.34,-.296,-.220,-.112,-.04,.007][j]
 leftZ=[1.37,1.354,1.338,1.314,1.277,1.256,1.249,1.253,1.269,1.305,1.367,1.452,1.549,1.606,1.628,1.635][j]
 ring=[]
 for a in angles(36):
  l=max(0,-sin(a))**2
  u=min(1,max(0,(j-2)/5))
  e=.75+.15*u
  delta=(.018*(cos(a)-1)+.005)*(1-u)+u*(.025*cos(a)-.004*cos(3*a))*min(1,w/.26)
  ring.append((x+w*sp(sin(a),e)+(leftX-x+w)*l,y-d*sp(cos(a),e),shift+z+lift*sin(a)+delta+(leftZ-z+lift)*l))
 rows.append(ring)
sweep('Scarlet beret',rows,'hat',H,'01',1.2,emblem)
# Body, hip and mirrored leg extrusion profiles
sweep('Tank', [[(x,y,z)for x,y in corners(w,d,k)]for z,w,d,k in [(.553,.317,.197,.036),(.566,.329,.208,.04),(.713,.316,.21,.032),(1.045,.343,.222,.048),(1.147,.325,.211,.047),(1.214,.28,.162,.044),(1.234,.246,.14,.04)]],'olive',printed=lambda x,y,z,p:(1536+x*1360,26+(1.232-z)*1360)if p.normal.y<-.56 else None)
box('Hip bridge',(0,0,.522),(.28,.316,.171),'pants','Pelvis','04',.026)
sweep('Belt',[[(x,y,z) for x,y in corners(w,d,.04)]for z,w,d in [(.632,.325,.215),(.64,.337,.223),(.708,.336,.222),(.716,.324,.215)]],'belt')
box('Buckle',(0,-.233,.675),(.145,.036,.108),'gold',r=.013)
box('Buckle field',(0,-.254,.675),(.108,.016,.068),'belt',r=.008)
box('Prong',(-.043,-.265,.675),(.044,.012,.014),'brass')
for t,id in [(-1,'R'),(1,'L')]:
 leg='Leg.'+id
 rows=[]
 for z,x,y,w,d,r in [(0,.209,-.059,.175,.249,.03),(.009,.209,-.059,.182,.255,.035),(.063,.209,-.059,.182,.255,.035),(.073,.209,-.059,.175,.249,.03),(.075,.209,-.059,.167,.239,.032),(.145,.207,-.058,.161,.235,.032),(.164,.207,-.058,.155,.219,.033),(.17,.207,0,.145,.163,.028),(.268,.205,0,.143,.165,.028),(.274,.205,0,.157,.181,.027),(.285,.205,0,.164,.187,.027),(.431,.194,0,.163,.184,.026),(.563,.18,0,.153,.165,.026),(.604,.18,0,.145,.141,.027)]:
  rows.append([(t*x+u,y+v,z)for u,v in corners(w,d,r)])
 sweep('Boot and cargo.'+id,rows,'pants',leg,'04',.66,bands={**{i:'sole'for i in range(4)},**{i:'boot'for i in range(4,9)}})
 box('Cargo flap.'+id,(t*.216,-.189,.415),(.192,.039,.145),'olive',leg,'04',.017,(0,t*.157,0))
 box('Side cargo.'+id,(t*.349,.001,.439),(.047,.18,.139),'olive',leg,'04',.014,(0,-t*.142,0))
 # wrap shoulder straps along the tunic
 rows=[]
 for y,z in [(-.222,.69),(-.233,.99),(-.22,1.145),(-.171,1.222),(-.14,1.239),(-.098,1.245),(.121,1.245),(.166,1.218),(.213,1.147),(.231,1.039),(.22,.692)]:
  tilt=0 if z<1.15 else pi/2 if z>1.23 else .73
  if y>0:tilt=pi-tilt
  rows.append([(t*.236+u,y-v*cos(tilt),z+v*sin(tilt)) for u,v in corners(.042,.012,.005)])
 def hardware(x,y,z,p):
  if p.normal.y<-.9 and p.center.y<0:return (1664+(x-t*.236)*8300,max(1365,min(1650,1390+(1.073-z)*1350)))
 sweep('Webbing.'+id,rows,'field','Torso','03',.86,hardware)
 box('Sand pouch.'+id,(t*.216,-.242,.65),(.193,.126,.192),'pack','Torso','03',.021)
 box('Pocket lid.'+id,(t*.216,-.294,.71),(.197,.047,.082),'pack','Torso','03',.015)
 box('Pocket catch.'+id,(t*.216,-.32,.667),(.047,.025,.054),'bronze','Torso','03',.009)
# belt from back, over right side of screen to front. Sloped chest loop laid outside webbing.
rows=[]
for x,y,z,tilt,w in [(-.243,.195,.677,pi,.046),(-.231,.249,.716,pi,.055),(-.203,.251,.794,pi,.069),(.15,.246,1.138,pi,.065),(.206,.224,1.174,2.85,.058),(.231,.185,1.22,2.42,.048),(.237,.145,1.256,1.6,.045),(.237,-.138,1.256,1.57,.045),(.23,-.198,1.23,.79,.049),(.202,-.251,1.178,.22,.065),(.157,-.263,1.138,0,.067),(-.204,-.258,.818,0,.068),(-.225,-.252,.775,0,.053),(-.232,-.232,.708,0,.047)]:
 rows.append([(x+u,y-v*cos(tilt),z+v*sin(tilt)) for u,v in corners(w,.017,.006)])
sweep('Bandolier',rows,'belt','Torso','03',.93)
for i in range(5):
 x=.171-i*.075;z=1.135-i*.066
 barrel('Brass link %02d'%(1+i),(x,-.294,z),[(-.08,.035),(-.074,.047),(-.06,.047),(-.057,.041),(.027,.041),(.048,.038),(.066,.029),(.081,.013)],'gold','Torso','03',12,(-.66,0,.75),bands={1:'brass',2:'bronze',4:'brass',5:'brass',6:'brass'})
box('Field pack',(0,.263,.923),(.396,.164,.357),'olive','Torso','03',.028,printed=lambda x,y,z,p:(1024-x*1180,1357-(z-.923)*1340)if p.normal.y>.9 else None)
box('Pack seam',(0,.345,.869),(.35,.009,.009),'pants','Torso','03')
for t in [-1,1]:
 box('Latch'+str(t),(t*.125,.352,.86),(.058,.027,.086),'field','Torso','03',.011)
# A round, all-quad upper arm insert. Cube-sphere grid avoids pole fans.
def muscle_ball(name,center,radius,bone):
 verts=[];faces=[];indices={};n=8
 for axis in range(3):
  for side in (-1,1):
   grid={}
   for j in range(n+1):
    for i in range(n+1):
     xyz=[0,0,0]
     xyz[axis]=side*n;xyz[(axis+1)%3]=2*i-n;xyz[(axis+2)%3]=2*j-n
     key=tuple(xyz)
     if key not in indices:
      indices[key]=len(verts)
      verts.append(center+V([tan(a*pi/(4*n))for a in xyz]).normalized()*radius)
     grid[i,j]=indices[key]
     if i*j:faces.append((grid[i-1,j-1],grid[i,j-1],grid[i,j],grid[i-1,j]))
 return mesh(name,verts,faces,['skin']*len(faces),bone,'04')
for t,id in [(-1,'R'),(1,'L')]:
 arm='Arm.'+id;hand='Hand.'+id
 grip=V((gx,gy,.612)) if t<0 else V((.562,-.156,.543))
 source=arm_sources[id]
 shoulder=V((t*.382,.008,1.181))
 wrist=grip+V((-t*.009,.012,.073))
 old=source[-2]-source[41];new=wrist-shoulder
 rot=old.rotation_difference(new)
 verts=[shoulder+(rot@(v-source[41]))*(new.length/old.length) for v in source]
 # Continue the last infantry ring down to the wrist. The two former cap
 # faces are now one concentric annulus, with no internal faces or open seams.
 axis=(verts[58]-verts[59]).normalized()
 seat=verts[58]-.077*axis
 forearm=[seat+(v-verts[40]) for v in verts[:8]]
 joint=[seat+(v-verts[59]) for v in verts[50:58]]
 # Keep the end cap fully inside the palm above its open C-shaped socket.
 horizontal=axis.rotation_difference(V((0,0,-1)))
 end=[grip+V((0,0,.074))+(horizontal@(v-verts[58])).normalized()*.06 for v in verts[42:50]]
 arm_rows=[verts[k:k+8] for k in (32,24,16,8)]+[forearm,joint,end]
 base=sweep('InfantryArm.'+id,arm_rows,'skin',arm,'04',1.02)
 base['Source']='infantry.blend / Sleeve.'+id+' body and wrist, extended and bridged at the wrist'
 center=sum(verts[24:32],V())/8+V((t*.022,-.022,-.036))
 muscle_ball('Muscle.'+id,center,.166,arm)
 rows=[]
 for j in range(21):
  a=radians(-138+276*j/20)
  row=[]
  for u,v in corners(.036 if j not in (0,20) else .021,.103 if j not in (0,20) else .085,.014):
   c=(.082+u)*sin(a);h=(.082+u)*cos(a)
   row.append(grip+V((v,c,h)if t<0 else(c,v,h)))
  rows.append(row)
 sweep('Clip.'+id,rows,'skin',hand,'04',1.04)
# Gun axes. All barrel and shroud profiles use equal X/Z radii, never object scaling.
G='Gatling';K='Rotor'
def lathe(name,points,ink='case',n=24,x=0,z=0,rotor=False,**kw):
 return barrel(name,(gx+x,gy,gz+z),points,ink,K if rotor else G,'06'if rotor else '05',n,(0,-1,0),**kw)
def casing(x,y,z,p):
 if abs(p.normal.x)>.94 and abs(p.center.z-gz)<.094 and abs(p.center.y-gy)<.12:
  return (1664+(y-gy)*3050,1189-(z-gz)*1690)
lathe('Receiver',[(-.249,.148),(-.238,.169),(-.221,.175),(-.181,.175),(-.172,.165),(-.151,.165),(-.142,.175),(.116,.175),(.123,.17),(.136,.18),(.18,.18),(.188,.172)],bands={2:'ochre',4:'pants',8:'ochre',10:'ochre'})
for t in [1,-1]:
 box('Case panel '+str(t),(gx+t*.169,gy,gz),(.046,.256,.154),'case',G,'05',.013,printed=casing)
lathe('Back cover',[(-.248,.137),(-.259,.137),(-.268,.126),(-.269,.083),(-.281,.083),(-.29,.076)],'case',bands={1:'ochre',4:'ochre'})
for i in range(4):
 a=i*pi/2+pi/4
 lathe('Retainer %d'%i,[(-.267,.015),(-.28,.015),(-.283,.013)],'ochre',8,.107*cos(a),.107*sin(a))
# Bent solid handle with a cylindrical gripping surface passing through the clip along X.
rows=[]
bend=[pi*i/8 for i in range(5)]
handle=[(-.15,.079,0)]+[(-.09-.06*cos(a),.23+.06*sin(a),a) for a in bend]
for x,h,angle in handle+[(-x,h,pi-a) for x,h,a in reversed(handle)]:
 rows.append([(gx+x+.045*cos(a)*cos(angle),gy+.045*sin(a),gz+h-.045*cos(a)*sin(angle))for a in angles(12)])
sweep('Carry handle',rows,'steel',G,'05',1.18)
lathe('Slewing hub',[(.179,.145),(.204,.155),(.216,.152),(.221,.143)],'carbon',rotor=True)
lathe('Spindle',[(.207,.05),(.742,.05),(.766,.047),(.777,.043),(.777,.035),(.768,.031)],'steel',16,rotor=True,bands={2:'iron',3:'iron'})
for i in range(6):
 a=i*pi/3
 lathe('Bore_%02d'%(i+1),[(.212,.046),(.746,.046),(.758,.049),(.776,.049),(.782,.0445),(.782,.034),(.774,.0315),(.615,.0315)],'steel',16,.103*sin(a),.103*cos(a),True,bands={2:'iron',3:'iron',4:'iron',5:'carbon',6:'black'})
for j,a in enumerate([.382,.662]):
 lathe('Annular collar %d'%j,[(a-.041,.144),(a-.041,.158),(a-.034,.168),(a+.034,.168),(a+.041,.158),(a+.041,.144)],'steel',24,rotor=True,closed=True,bands={1:'iron',3:'iron',5:'carbon'})
# Set circular bore cap ink to black, with a consistent outward-facing shell.
for o in groups['06'].objects:
 if o.name.startswith('Bore'):
  uv=o.data.uv_layers.active
  for p in o.data.polygons:
   if abs(p.center.y-gy+.615)<.001:
    i=list(colors).index('black')
    for j in p.loop_indices:uv.data[j].uv=((128+256*(i%8))/2048,1-(1728+i//8*128)/2048)
meshes=[o for o in s.objects if o.type=='MESH']
for o in meshes:
 assert all(len(p.vertices)==4 and p.area>1e-10 for p in o.data.polygons),o.name
 assert all(len(v.groups)==1 and v.groups[0].weight==1 for v in o.data.vertices),o.name
 o.select_set(False)
print('QUADS',sum(len(o.data.polygons)for o in meshes),'parts',len(meshes))
D.orphans_purge(do_recursive=True)
rig.show_in_front=False;rig.data.display_type='STICK';rig.select_set(False)
for area in C.screen.areas:
 if area.type=='VIEW_3D':
  v=area.spaces.active;v.overlay.show_overlays=False;v.shading.color_type='TEXTURE';v.shading.light='STUDIO'
  v.region_3d.view_distance=3.2;v.region_3d.view_location=(-.05,0,.88);v.region_3d.view_rotation=Euler((radians(77),0,-.35)).to_quaternion();v.region_3d.view_perspective='ORTHO'
C.preferences.filepaths.save_version=0
s.render.engine='CYCLES';s.cycles.samples=6;s.cycles.use_denoising=True;s.render.resolution_percentage=100
s.render.film_transparent=False;s.world=D.worlds.new('Studio World');s.world.use_nodes=True
tr=s.world.node_tree;bg=tr.nodes.get('Background');bg.inputs[0].default_value=(.95,.9,.84,1);bg.inputs[1].default_value=.55
light=tr.nodes.new('ShaderNodeLightPath');mult=tr.nodes.new('ShaderNodeMath');mult.operation='MULTIPLY_ADD';mult.inputs[1].default_value=3.5;mult.inputs[2].default_value=.49;tr.links.new(light.outputs[0],mult.inputs[0]);tr.links.new(mult.outputs[0],bg.inputs[1])
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=-.59
def point(o,tgt):o.rotation_euler=(V(tgt)-o.location).to_track_quat('-Z','Y').to_euler()
def soft(loc,energy,size):
 O.object.light_add(type='AREA',location=loc);l=C.object;l.data.energy=energy;l.data.size=size;l.data.shape='DISK';point(l,(0,0,.91));return l
lights=[soft((-2.2,-3.8,4.5),380,3.0),soft((2.3,-2.5,2.1),130,2.8),soft((.7,2.5,3.7),380,2.3)]
O.object.camera_add();cam=C.object;s.camera=cam;cam.data.type='ORTHO'
def view(x,y,z,a,_,center,scale,name,samples):
 cam.location=(x,y,z);point(cam,center);cam.data.ortho_scale=scale
 s.render.resolution_x=a[0];s.render.resolution_y=a[1];s.cycles.samples=samples
 s.render.filepath=str(root/name)
 O.render.render(write_still=True)
cam.location=(-2.7,-6,2.9);point(cam,(-.08,-.08,.88));cam.data.ortho_scale=2.22
O.object.select_all(action='DESELECT')
for o in lights+[cam]:o.hide_set(True)
C.view_layer.objects.active=head
s.render.resolution_x=1152;s.render.resolution_y=1280;s.cycles.samples=16
O.wm.save_as_mainfile(filepath=str(root/'HeroA.blend'),compress=True)
if 'export' in sys.argv:
 for o in meshes+[rig]:o.select_set(True)
 C.view_layer.objects.active=rig
 O.export_scene.fbx(filepath=str(root/'HeroA.fbx'),use_selection=True,object_types={'ARMATURE','MESH'},add_leaf_bones=False,bake_anim=False,path_mode='COPY',embed_textures=True,use_triangles=False)
 O.object.select_all(action='DESELECT')
 for o in groups['05'].objects[:]+groups['06'].objects[:]:
  new=o.copy();new.data=o.data.copy();s.collection.objects.link(new);new.parent=None;new.modifiers.clear();new.vertex_groups.clear()
  new.data.transform(Matrix.Translation((-gx,-gy,-gz)));new.select_set(True)
 gun=[o for o in C.selected_objects]
 O.export_scene.fbx(filepath=str(root/'Gatling.fbx'),use_selection=True,object_types={'MESH'},bake_anim=False,path_mode='COPY',embed_textures=True,use_triangles=False)
 for o in gun:D.objects.remove(o,do_unlink=True)
# Studio paper catches contact shadows below the feet only.
O.mesh.primitive_plane_add(size=100,location=(0,0,-.001));plane=C.object;plane.is_shadow_catcher=True
s.render.film_transparent=False
if 'export' in sys.argv:
 view(-3,-5.6,2.78,(1320,1440),0,(-.058,-.13,.88),2.19,'HeroA.png',20)
 view(-3.0,-5.6,7.3,(960,960),0,(-.067,-.11,.82),2.25,'HeroA_45.png',12)
for i,angle in enumerate([0,pi/2,pi]):
 # duplicate body around centred turntable with the armature at rest
 if i==0:off=V((-1.68,0,0))
 elif i==1:off=V((-.294,0,0))
 else:off=V((1.617,0,0))
 for o in meshes:
  new=o.copy();new.data=o.data;s.collection.objects.link(new);new.parent=None;new.modifiers.clear()
  new.matrix_world=Matrix.Translation(off)@Matrix.Rotation(angle,4,'Z')@o.matrix_world
  o.hide_render=True;new.hide_render=False
for l in lights:l.data.size*=1.45;l.data.energy*=1.22
high='export' in sys.argv
view(0,-8,.904,(2520,972)if high else (1640,632),0,(0,0,.904),5.095,'HeroA_Views.png' if high else 'draft.png',12 if high else 5)
