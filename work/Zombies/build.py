# Blender 5.3. Run on the original infantry quad source with --factory-startup --disable-autoexec
import bpy as b, bmesh, os,sys,json,math
from pathlib import Path
from math import *
from mathutils import Vector as V,Matrix,Euler
from collections import Counter
O=b.ops; C=b.context; D=b.data; s=C.scene;mini='mini' in sys.argv;name='ZombieMini' if mini else 'ZombieBrute';root=Path('SLG-Equip/outputs/Zombies').resolve()/name;h=1.638*(.5 if mini else 1.35)
src=Path(__file__).resolve().parent
import ast
palette=next(stmt.value for stmt in ast.parse((src/'atlas.py').read_text()).body if isinstance(stmt,ast.Assign) and stmt.targets[0].id=='colors')
colors={kw.arg:ast.literal_eval(kw.value) for kw in palette.keywords}
head=D.objects['Shared_Head_Tripo'];rig=D.objects['Zombie'];rig.animation_data_clear()
# Import actual infantry grips from its rest mesh. No remeshing or nonuniform scale.
with D.libraries.load(str(Path('outputs/infantry/quad/infantry.blend').resolve())) as (source,target):
 target.objects=['Hand.L','Hand.R']
clamps={}
for side,o in zip(('L','R'),target.objects):
 clamps[side]=([o.matrix_world@v.co for v in o.data.vertices],[tuple(p.vertices) for p in o.data.polygons])
for obj in list(D.objects):
 if obj not in (rig,head):D.objects.remove(obj,do_unlink=True)
for a in list(D.actions):D.actions.remove(a)
for p in rig.pose.bones:p.matrix_basis.identity()
rig.name=name;rig.data.name=name+'Rig';rig.data.pose_position='POSE';rig.hide_set(False)
C.view_layer.objects.active=rig;rig.select_set(True)
O.object.mode_set(mode='EDIT');bones=rig.data.edit_bones
for bn in bones:bn.use_connect=False
def adjust(name,a,z,parent=None):
 bn=bones.get(name) or bones.new(name)
 bn.head=a;bn.tail=z
 if parent:bn.parent=bones[parent]
 return bn

bones.remove(bones['Rifle_Carry'])
def joint(k,a,d):adjust(k,V(a)*h,V(d)*h)
hip=.18 if mini else .186
joint('Root',(0,0,0),(0,0,.12))
joint('Pelvis',(0,0,hip),(0,0,hip+.07))
joint('Torso',(0,0,hip+.07),(0,0,.49 if mini else .72))
joint('Head',(0,0,.483 if mini else .675),(0,0,.92))
for t,id in [(-1,'R'),(1,'L')]:
 x=.083 if mini else .19
 joint('Leg.'+id,(t*x,0,hip),(t*x,0,.03))
 grip=(.218*t,-.145,.315) if mini else (.45*t,-.233,.32)
 wrist=V(grip)+V((0,.019,.04 if mini else .073))
 joint('Arm.'+id,(t*.117,0,.445) if mini else (t*.32,0,.699),wrist)
 joint('Hand.'+id,wrist,grip)
O.object.mode_set(mode='OBJECT')
C.view_layer.update()
sheet=D.images.load(str(root/(name+'.png')));sheet.pack()
def material(name,rough,metallic):
 m=D.materials.new(name);m.use_nodes=True;tree=m.node_tree
 bs=next(n for n in tree.nodes if n.type=='BSDF_PRINCIPLED')
 bs.inputs['Roughness'].default_value=rough;bs.inputs['Metallic'].default_value=metallic
 tex=tree.nodes.new('ShaderNodeTexImage');tex.image=sheet;tex.location=(-430,300);tree.links.new(tex.outputs['Color'],bs.inputs['Base Color']);return m
plastic=material('A • Printed ABS',.35,0);metal=material('A • Satin metal',.31,.58)
groups={}
for key in ['01 Head','02 Vest','03 Details','04 Limbs']:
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
H='Head'
assign(head,'01')
# Fit unchanged Tripo silhouette uniformly. Mesh UV projections are in normalized character space.
k=.794 if mini else .552
base=.438 if mini else .645
hy=0 if mini else -.217
for v in head.data.vertices:
 v.co=(head.matrix_world@v.co-V((0,0,1.0236)))*k+V((0,hy,base))
head.matrix_world=Matrix.Identity(4);head.data.update()
paint(head,['skin']*len(head.data.polygons),lambda x,y,z,p:(512+x*1930/k,474+(base+.289*k-z)*1900/k) if p.center.y<hy-.123*k and abs(p.center.x)<.245*k else None)
def loft(n,rows,ink,bone='Torso',group='02',N=20,e=.75,**kw):
 return sweep(n,[[(x+w*sp(sin(a),e),y-d*sp(cos(a),e),z) for a in angles(N)] for z,w,d,y,x in rows],ink,bone,group,**kw)
def lock(n,rows):
 loft(n,rows,'hair',H,'01',12,.88,angle=1.2)
if mini:
 rows=[]
 for z,w,d,skew in [(.732,.226,.207,.034),(.742,.235,.218,.034),(.799,.232,.217,.033),(.865,.215,.205,.027),(.918,.178,.172,.018),(.952,.122,.126,.01),(.972,.066,.071,.003),(.975,.028,.029,0)]:
  rows.append([((w-(.003 if i%6==3 else 0))*sp(sin(a),.81),-d*sp(cos(a),.81),z+skew*cos(a))for i,a in enumerate(angles(36))])
 # Extrude the rear strip of the cap itself. Shared roots and a rounded leading edge.
 rows.insert(2,[(x*1.001,y*1.001,z+.032) for x,y,z in rows[1]])
 pts=sum(rows,[]);faces=[]
 for j in range(len(rows)-1):
  for i in range(36):
   if j==1 and 12<=i<24:continue
   a=36*j+i;c=36*j+(i+1)%36
   faces.append((a,c,c+36,a+36))
 for start in [0,len(pts)-36]:
  m=len(pts);pts.append(sum((V(v)for v in pts[start:start+36]),V())/36)
  for i in range(0,36,2):faces.append((start+i,start+i+1,start+(i+2)%36,m))
 last=list(range(48,61))+list(reversed(range(84,97)))
 for ext,w,depth in [(.085,.212,.016),(.6,.209,.016),(.89,.195,.016),(.968,.182,.015),(1,.174,.009)]:
  ring=[]
  for index in list(range(13))+list(reversed(range(13))):
   q=(index-6)/6
   x,y,z=rows[1][12+index]
   ring.append(len(pts))
   pts.append((-w*sin(q*1.12)/sin(1.12), y+ext*(.37-.044*(w*sin(q*1.12)/sin(1.12)/.212)**2-y),z+.016+ext*(.707-.002*q*q-z-.016)+(-depth if len(ring)<=13 else depth)))
  for i in range(26):
   k2=(i+1)%26
   faces.append((last[i],last[k2],ring[k2],ring[i]))
  last=ring
 for i in range(12):faces.append((last[i],last[i+1],last[24-i],last[25-i]))
 mesh('Snapback',pts,faces,['orange']*len(faces),H,'01',.92)
 barrel('Button',(0,0,0),[(.968,.04),(.985,.042),(.996,.033),(1,.018)],'orange',H,'01')
 box('Closure',(0,-.217,.799),(.198,.027,.061),'orange',H,'01')
 for i in range(4):barrel('Snap'+str(i),((i-1.5)*.044,-.23,.798),[(0,.012),(.007,.012),(.01,.01)],'orange',H,'01',10,(0,-1,0))
 lock('Quiff',[(.814,.039,.024,-.204,-.012),(.854,.046,.04,-.206,-.026),(.9,.037,.032,-.196,-.008),(.94,.019,.017,-.161,.035),(.95,.004,.006,-.148,.06)])
 lock('Curl',[(.817,.026,.019,-.207,.028),(.866,.025,.028,-.204,.031),(.904,.005,.009,-.189,.068)])
else:
 lock('Mohawk',[(.881,.034,.107,hy,0),(.931,.041,.111,hy,0),(.96,.044,.119,hy+.016,0),(.985,.043,.097,hy+.036,0),(1,.035,.055,hy+.059,0)])
for t in [-1,1]:
 for j in range(3):
  x=t*k*((.222 if mini else .191)-.01*j);y=hy+(.095*j-.067)*k
  z=base+((.337 if mini else .319)-.052*j)*k
  lock('Tuft'+str(t)+str(j),[(z,.005,.005,y+.04*k,x+t*(.06 if mini else .026)*k),(z+.068*k,.039*k,.059*k,y,x+t*.009*k),(z+.137*k,.034*k,.068*k,y-.027*k,x),(z+.16*k,.01*k,.02*k,y-.05*k,x-t*.02*k)])
def bib(x,y,z,p):
 if mini and p.normal.y>.42 and p.center.z<.28:
  return (512+3100*x,1050+(.322-z)*8400)
 if p.normal.y<-.42:
  return (1536+max(-498,min(498,x*(3250 if mini else 1390))),max(10,min(1014,26+((.49 if mini else .79)-z)*(3340 if mini else 547/.324))))
def patch(x,y,z,p):
 if p.normal.y<-.65:return (1536+(x if mini else x-.19)*(5190 if mini else 2850),1343+((.292 if mini else .202)-z)*(5510 if mini else 2870))
if mini:
 loft('Overalls',[(.28,.138,.105,0,0),(.3,.144,.112,0,0),(.316,.142,.114,0,0),(.43,.121,.098,0,0),(.481,.107,.085,0,0)],'sun',N=16,e=.44,printed=bib,bands={0:'blue',1:'blue'})
 # Rigid pelvic saddle, arc has running clearance for both rotating leg shells.
 rows=[]
 for y,z,w,top in [(-.116,.222,.136,.29),(-.107,.216,.146,.296),(-.09,.216,.147,.296)]+[(.078*sin(i*pi/12),hip+.078*cos(i*pi/12),.147,.296) for i in range(-4,5)]+[(.09,.216,.147,.296),(.107,.216,.146,.296),(.116,.222,.136,.29)]:
  rows.append([(u,y,(z+top)/2+v) for u,v in corners(w,(top-z)/2,.004)])
 def denimprint(x,y,z,p):
  if p.normal.y>.85:return (512+3200*x,1039+(.296-z)*7970)
 sweep('Waist',rows,'blue','Pelvis','04',.65,denimprint)
 box('Bib pocket',(0,-.117,.292),(.155,.022,.084),'blue',r=.01,printed=patch)
 sweep('Single strap',[[(x+u,y+v*cos(a),z+v*sin(a))for a in [0 if z<.48 and y<0 else pi if z<.48 else -pi/2] for u,v in corners(.024,.009,.006)]for x,y,z in [(.067,-.104,.381),(.092,-.094,.467),(.095,-.076,.484),(.095,.08,.484),(.088,.095,.46),(-.013,.115,.308)]],'blue')
 barrel('Clasp',(.067,-.11,.391),[(0,.021),(.011,.019),(.015,.015)],'brass','Torso','03',12,(0,-1,0))
 box('Hip bridge',(0,0,.223),(.02,.128,.08),'blue','Pelvis','04',.005)
 barrel('Hip axle',(0,0,hip),[(-.11,.036),(.11,.036)],'navy','Pelvis','04',16,(1,0,0))
else:
 loft('Belly',[(.238,.084,.033,-.345,0),(.256,.169,.059,-.339,0),(.301,.254,.102,-.323,0),(.339,.302,.219,-.221,0),(.361,.344,.390,-.057,0),(.399,.355,.398,-.061,0),(.493,.346,.389,-.047,0),(.601,.312,.34,-.024,0),(.715,.292,.269,0,0),(.804,.184,.18,0,0)],'skin',N=32,e=.89,printed=bib)
 rows=[]
 for j,(z,w,d,cy,gap) in enumerate([(.361,.37,.415,-.054,.66),(.435,.375,.421,-.05,.585),(.532,.351,.389,-.038,.48),(.559,.344,.38,-.033,.458),(.593,.337,.364,-.029,.444),(.62,.33,.349,-.02,.432),(.723,.318,.303,-.002,.416),(.802,.259,.247,.02,.58),(.84,.182,.185,.02,.84)]):
  ring=[]
  for r in (0,.026):
   for i in (range(29) if r==0 else reversed(range(29))):
    a=gap+(tau-2*gap)*i/28
    ring.append(((w+.01-r)*sp(sin(a),.87),cy-(d+.012-r)*sp(cos(a),.87),z+(.04*(i%2) if j==0 else 0)))
  rows.append(ring)
 # Close each open hem in strips instead of a fan
 faces=[];inks=[]
 for j in range(len(rows)-1):
  for i in range(58):
   a=j*58+i;b1=j*58+(i+1)%58
   faces.append((a,b1,b1+58,a+58));inks.append({2:'sun',3:'cream',4:'sun'}.get(j,'vest'))
 for a in (0,58*(len(rows)-1)):
  for i in range(28):faces.append((a+i,a+i+1,a+56-i,a+57-i));inks.append('vest')
 mesh('Safety vest',sum(rows,[]),faces,inks,'Torso','02',.77)
 for t in (-1,1):
  # Folded lapels drawn out from the garment edges.
  rows=[]
  for x,y,z,w in [(.151,-.339,.622,.005),(.177,-.32,.683,.042),(.177,-.286,.718,.057),(.181,-.213,.757,.063),(.202,-.146,.779,.032)]:
   rows.append([(t*(x+u),y+.59*u+v,z) for u,v in corners(w,.018,min(.004,w*.45))])
  sweep('Lapel'+str(t),rows,'vest','Torso','02',.56)
 loft('Vest yoke',[(.765,.255,.235,.012,0),(.818,.209,.213,.026,0),(.844,.17,.183,.024,0),(.862,.118,.134,.016,0),(.867,.056,.077,.006,0)],'vest',N=28,e=.89)
 # Inner shirt hangs below the vest, with a different tear rhythm.
 rows=[]
 for j in range(3):
  ring=[]
  for r in (0,.035):
   for i in (range(29) if r==0 else reversed(range(29))):
    a=.617+(tau-1.234)*i/28
    ring.append(((.377-r)*sp(sin(a),.87),-.048-(.418-r)*sp(cos(a),.87),[.339+.026*((i*7)%5)/4,.378,.434][j]))
  rows.append(ring)
 mesh('Torn undershirt',sum(rows,[]),faces[:116]+[tuple(k+offset for k in (i,i+1,56-i,57-i))for offset in (0,116)for i in range(28)],['milk']*172,'Torso','02',.68)
 # Socket with arcuate underside around the two rigid thigh drums.
 rows=[]
 for y,z,w in [(-.172,.254,.227),(-.155,.238,.295)]+[(.151*sin(i*pi/16),hip+.151*cos(i*pi/16),.32)for i in range(-6,7)]+[(.158,.233,.293),(.194,.25,.245)]:
  rows.append([(u,y,(z+.378)/2+v)for u,v in corners(w,(.378-z)/2,.012)])
 sweep('Hips',rows,'pants','Pelvis','04',.8)
 box('Hip bridge',(0,0,.274),(.056,.318,.174),'pants','Pelvis','04',.024)
 barrel('Hip axle',(0,0,hip),[(-.12,.058),(.12,.058)],'dark','Pelvis','04',16,(1,0,0))
for t,id in [(-1,'R'),(1,'L')]:
 leg='Leg.'+id; arm='Arm.'+id;hand='Hand.'+id
 if mini:
  x=.083*t
  rows=[(0,.071,.102,-.025),(.008,.074,.104,-.025),(.033,.074,.104,-.025),(.038,.069,.098,-.025),(.064,.066,.091,-.022),(.079,.058,.069,0),(.084,.061,.071,0),(.094,.061,.07,0),(.095,.055,.065,0),(.155,.057,.063,0)]
  band={0:'cream',1:'cream',2:'cream',3:'orange',4:'orange',5:'cream',6:'cream',7:'cream',8:'skin',9:'blue',10:'blue'}
  box('Toe.'+id,(x,-.105,.044),(.094,.052,.038),'cream',leg,'04',.014)
  box('Lace.'+id,(x,-.089,.068),(.079,.034,.019),'cream',leg,'04',.008)
 else:
  x=.19*t
  rows=[(0,.158,.198,-.037),(.012,.164,.204,-.037),(.045,.164,.204,-.037),(.051,.155,.193,-.037),(.087,.153,.190,-.034),(.105,.137,.134,0),(.144,.129,.123,0)]
  band={0:'sole',1:'sole',2:'sole',3:'boot',4:'boot',5:'boot'}
  rings=[]
  for off,r in [(-.154,.12),(-.143,.136),(-.105,.141),(.105,.141),(.143,.136),(.154,.12)]:
   arc=[(r*cos(i*pi/12),hip+r*sin(i*pi/12)) for i in range(13)]
   outline=arc+[(-r,.135),(-r*.92,.126),(0,.126),(r*.92,.126),(r,.135)]
   rings.append([(x+off,y,z)for y,z in outline])
  def trouser(u,v,z,p):
   if p.normal.y<-.4:return (1680+(u-x)*2230,1343+(.175-z)*2840) if t>0 else (1179+(u-x)*820,1340+(.174-z)*1450)
  sweep('Trouser.'+id,rings,'pants',leg,'04',.78,trouser)
 lr=[[(x+w*sp(sin(a),.37),y-d*sp(cos(a),.37),z+0)for i,a in enumerate(angles(16))] for j,(z,w,d,y) in enumerate(rows)]
 sweep('Boot and leg.'+id,lr,'pants',leg,'04',.86,bands=band)
 if mini:
  # Cylindrical thigh crown concentric with the hip. All boot parts share one rigid weight.
  rings=[]
  for off,r in [(-.072,.069),(-.066,.075),(.066,.075),(.072,.069)]:
   arc=[(r*cos(i*pi/10),hip+r*sin(i*pi/10))for i in range(11)]
   outline=arc+[(-r,.127),(-r*.55,.14),(0,.126),(r*.53,.14),(r,.127)]
   rings.append([(x+off,y,z) for y,z in outline])
  sweep('Denim.'+id,rings,'blue',leg,'04',.76)
  grip=V((.218*t,-.145,.315))
  # Rings are normal to the centerline. The elbow and shaft form one rigid unit.
  rows=[]
  for x,y,z,r,tilt in [(.115,.012,.443,.026,.2),(.132,.008,.433,.046,.32),(.151,-.004,.409,.052,.48),(.167,-.021,.389,.053,.63),(.168,-.023,.387,.043,.64),(.18,-.04,.372,.043,.77),(.193,-.06,.358,.041,.87),(.201,-.078,.351,.039,.96),(.203,-.081,.349,.03,.97),(.214,-.115,.342,.03,1.03)]:
   rot=Euler((-tilt,-t*.4,0)).to_matrix()
   rows.append([V(((x-.011*max(0,(z-.36)/.083))*t,y,z+.022))+rot@V((r*cos(a),r*sin(a),0)) for a in angles(12)])
  sweep('Arm.'+id,rows,'skin',arm,'04',1.02,bands={i:'sun' for i in range(4)})
 else:
  ar=[(.838,.029,.038,0,.304),(.828,.078,.085,0,.312),(.805,.115,.124,0,.324),(.771,.139,.148,-.002,.334),(.731,.155,.164,-.012,.342),(.69,.16,.169,-.02,.351),(.65,.149,.159,-.036,.366),(.627,.145,.16,-.052,.38),(.602,.153,.169,-.064,.39),(.565,.15,.167,-.084,.404),(.514,.128,.151,-.109,.429),(.456,.106,.115,-.159,.442),(.39,.078,.079,-.202,.449)]
  band={}
  grip=V((.45*t,-.233,.32));r=.105
  def stripes(x,y,z,p):
   if p.normal.y<-.59:return (512+(x-.447*t)*3820,1344+(.449-z)*4970)
  loft('Work band.'+id,[(.399,.114,.132,-.176,.447*t),(.404,.121,.145,-.17,.447*t),(.489,.13,.16,-.135,.438*t),(.5,.12,.151,-.13,.435*t)],'dark',arm,'04',16,.72,printed=stripes)
  loft('Arm.'+id,[(z,w,d,y,t*ax) for z,w,d,y,ax in ar],'skin',arm,'04',20,.9,angle=1.13,bands=band)
 vs,fs=clamps[id]
 center=V((t*.4212,-.0756,.5725))
 correction=Matrix.Rotation(.055 if mini else .2,3,'X')
 verts=[grip+correction@(v-center)*(.565 if mini else .917) for v in vs]
 obj=mesh(hand,verts,fs,['skin']*len(fs),hand,'04',1.01)
 obj['Source']='infantry.blend / '+hand
C.view_layer.update()
meshes=[o for o in s.objects if o.type=='MESH']
for o in meshes:o.data.transform(Matrix.Scale(h,4));o.data.update()
C.view_layer.update()
if mini:
 for key,mat in {"Hand.L": [[0.9824221134185791, 0.12920449674129486, 0.13473284244537354, -0.02053079567849636], [-0.18643364310264587, 0.7156310677528381, 0.673137903213501, -0.1762542575597763], [-0.009446568787097931, -0.6864243149757385, 0.7271398901939392, 0.007492785342037678], [0.0, 0.0, 0.0, 1.0]], "Hand.R": [[0.9939038753509521, -0.050758469849824905, -0.0978706106543541, 0.019626688212156296], [0.10001613199710846, 0.7886205911636353, 0.6066912412643433, -0.164751335978508], [0.046388059854507446, -0.6127814650535583, 0.7888897657394409, 0.0034806933254003525], [0.0, 0.0, 0.0, 1.0]]}.items():D.objects[key].matrix_world=Matrix.Translation((0,0,.022*h))@Matrix(mat)
 C.view_layer.update()
print('HEIGHT',min((o.matrix_world@v.co).z for o in meshes for v in o.data.vertices),max((o.matrix_world@v.co).z for o in meshes for v in o.data.vertices),h)
for o in meshes:
 for face in o.data.polygons:
  if face.area<1e-10:print('ZERO',o.name,list(face.vertices),[tuple(o.data.vertices[i].co) for i in face.vertices])
 assert all(len(p.vertices)==4 and p.area>1e-10 for p in o.data.polygons),o.name
 assert all(len(v.groups)==1 and v.groups[0].weight==1 for v in o.data.vertices),o.name
 o.select_set(False)
print('QUADS',sum(len(o.data.polygons)for o in meshes),'parts',len(meshes))
D.orphans_purge(do_recursive=True)
rig.show_in_front=False;rig.data.display_type='STICK';rig.select_set(False)
for area in C.screen.areas:
 if area.type=='VIEW_3D':
  v=area.spaces.active;v.overlay.show_overlays=False;v.shading.color_type='TEXTURE';v.shading.light='STUDIO'
  v.region_3d.view_distance=2*h;v.region_3d.view_location=(0,0,h*.5);v.region_3d.view_rotation=Euler((radians(77),0,-.35)).to_quaternion();v.region_3d.view_perspective='ORTHO'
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
cam.location=(-2.7,-6,2.9);point(cam,(0,0,h*.5));cam.data.ortho_scale=h*(1.38 if mini else 1.62)
O.object.select_all(action='DESELECT')
for o in lights+[cam]:o.hide_set(True)
C.view_layer.objects.active=head
s.render.resolution_x=1152;s.render.resolution_y=1280;s.cycles.samples=16
O.wm.save_as_mainfile(filepath=str(root/(name+'.blend')),compress=True)
if True:
 for o in meshes+[rig]:o.select_set(True)
 C.view_layer.objects.active=rig
 O.export_scene.fbx(filepath=str(root/(name+'.fbx')),use_selection=True,object_types={'ARMATURE','MESH'},add_leaf_bones=False,bake_anim=False,path_mode='COPY',embed_textures=True,use_triangles=False)
 O.object.select_all(action='DESELECT')
final='export' in sys.argv
if final:view(-3,-6,h*.5+2,(1080,1152),0,(0,0,h*.5),h*(1.27 if mini else 1.42),name+'_Beauty.png',12)
step=h*(.79 if mini else 1.19)
for i,angle in enumerate([0,pi/2,pi]):
 for o in meshes:
  new=o.copy();s.collection.objects.link(new);new.parent=None;new.modifiers.clear()
  new.matrix_world=Matrix.Translation(((i-1)*step,0,0))@Matrix.Rotation(angle,4,'Z')@o.matrix_world
  o.hide_render=True;new.hide_render=False
for l in lights:l.data.size*=1.4;l.data.energy*=1.15
w=2048 if final else 1240
scale=step*3.12
view(0,-8,h*.5,(w,round(w*1.13*h/scale)),0,(0,0,h*.5),scale,name+'_Views.png',10 if final else 4)
