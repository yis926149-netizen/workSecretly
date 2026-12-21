import bpy as b,os,random
from math import *
from mathutils import Matrix as M,Vector as V
random.seed(23)
S=b.context.scene;O=b.ops;D=b.data;C=b.context
out=os.path.abspath('Camp388/assets/resources/Art')+'/'
def color(k):
 if not D.materials.get(k):
  m=D.materials.new(k);m.use_nodes=True;next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED').inputs[0].default_value=tuple((a/255)**2.2 for a in bytes.fromhex(k))+(1,)
 return D.materials[k]
def start():
 global vs,fs,ids,ms
 vs=[];fs=[];ids=[];ms=[]
def face(f,m):
 if m not in ms:ms.append(m)
 fs.append(f);ids.append(ms.index(m))
def slab(x,y,r,z,h,k,n=6):
 a=len(vs)
 for u,w in [(z-h,r),(z-.032,r),(z,r*.969)]:
  vs.extend((x+w*cos(t*tau/n),y+w*sin(t*tau/n),u) for t in range(n))
 for j in range(2):
  for i in range(n):
   p=a+n*j+i;q=a+n*j+(i+1)%n;face((p,q,q+n,p+n),color(k))
 vs.append((x,y,z))
 for i in range(0,n,2):face((len(vs)-1,a+2*n+i,a+2*n+i+1,a+2*n+(i+2)%n),color(k))
def add(name,x=0,y=0,z=0,scale=1,angle=0):
 o=D.objects[name];a=len(vs);mat=M.Translation((x,y,z))@M.Rotation(angle,4,'Z')@M.Scale(scale,4)@o.matrix_world.to_3x3().to_4x4()
 vs.extend(mat@v.co for v in o.data.vertices)
 for p in o.data.polygons:face(tuple(a+i for i in p.vertices),o.material_slots[p.material_index].material)
def save(name):
 m=D.meshes.new(name);m.from_pydata(vs,[],fs)
 for ma in ms:m.materials.append(ma)
 for p,i in zip(m.polygons,ids):p.material_index=i
 o=D.objects.new(name,m);S.collection.objects.link(o);O.object.select_all(action='DESELECT');o.select_set(True);C.view_layer.objects.active=o
 O.export_scene.fbx(filepath=out+name+'.fbx',use_selection=True,bake_anim=False,add_leaf_bones=False)
start()
for i in range(-5,11):
 for j in range(-24,11):
  x=i*96/45;y=-(j+(i%2)*.5)*sqrt(3)*64/45
  city=hypot(x,y)<5.8;road=y>0 and abs(x-.306*y)<2.72
  slab(x,y,1.419,0,.18,random.choice(['BD9468','C3996C']) if city else random.choice(['BD9468','C3996C']) if road else random.choice(['788454','818854','737E52']))
  if not city and not road and hypot(x,y)>7:
   a=random.random()
   if a<.68 and abs(x-.306*y)>4.6:add(random.choice(['Scrub','Fir','Fir','Shale','Snag','Dry grass']),x,y,-.02,random.uniform(.56,.96),a*8)

for x,y in [(-3,13),(10,15),(4,30)]:add('Wreck',x,y,0,.76,.4)
save('Valley')
start()
slab(0,0,1.419,.014,.065,'D8AD78')
save('Sand')
start()
slab(0,0,1.419,.01,.06,'BD9468')
save('Earth')
start()
# One modular flat hex edge, pivot at center.
def block(x,z,w,h,d,k):
 a=len(vs)
 for zz in (z,z+h):
  vs.extend([(x+u*w/2,v*d/2,zz) for u,v in [(-1,-1),(1,-1),(1,1),(-1,1)]])
 for inds in [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]:face(tuple(a+i for i in inds),color(k))
block(0,0,1.4,.29,.14,'392219')
block(0,.29,1.4,.065,.16,'96542B')
for x in [-.61,0,.61]:
 block(x,0,.14,.41,.19,'2C1B16')
 block(x,.41,.145,.045,.195,'64391F')
save('Reinforced')
start();slab(0,0,1.30,.08,.16,'805D40');save('Pad')
start();slab(0,0,.45,.018,.06,'524632',12);save('Foot')
start();add('Rubble');add('Cargo',-.42,.25);save('Ruins')
start()
slab(0,0,.99,.23,.23,'374049')
slab(0,0,.83,.34,.11,'667078')
slab(0,0,.48,.75,.41,'263239')
block(0,.69,.95,.49,.88,'545F6B')
block(0,1.18,.68,.09,.62,'99B4B6')
for x in [-.26,.26]:
 block(x,.83,.19,.20,1.89,'242D35')
 block(x,.88,.21,.09,1.91,'6FDDE8')
save('Laser')
start()
slab(0,0,.97,.22,.22,'4C5049')
slab(0,0,.82,.31,.09,'C99843')
for x in [-.48,.48]:
 block(x,.31,.34,.96,.54,'375560')
 block(x,1.27,.39,.14,.57,'EDB446')
 for z in [.5,.78,1.06]:block(x,z,.35,.10,.56,'8DF8E3')
slab(0,0,.26,1.17,.86,'4AC5C4')
slab(0,0,.2,1.34,.17,'FFE995')
save('Charge')
