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
def block(x,z,w,h,d,k):
 a=len(vs)
 for zz in (z,z+h):
  vs.extend([(x+u*w/2,v*d/2,zz) for u,v in [(-1,-1),(1,-1),(1,1),(-1,1)]])
 for inds in [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]:face(tuple(a+i for i in inds),color(k))
start()
for q in range(-13,14):
 for r in range(-27,28):
  x=q*96/45;y=-(r+q*.5)*sqrt(3)*64/45
  ring=max(abs(q),abs(r),abs(q+r))
  palette=['BD9468','C3996C'] if ring<=3 or (y>0 and abs(x-.306*y)<2.72) else ['788454','818854','737E52']
  slab(x,y,1.42,-.01,.17,random.choice(palette))
  if ring>6 and abs(x)<18 and abs(y)<34 and random.random()<.32:
   add(random.choice(['Fir','Scrub','Shale','Snag']),x,y,-.02,random.uniform(.44,.89),random.random()*6)
save('Arena')
# Separate low cloud clusters. Each is a single mesh and can lift off independently.
start()
for x,y,r,h in [(0,0,1.21,.09),(-.64,.08,.54,.22),(.59,-.12,.56,.20),(.32,.5,.43,.24),(-.18,-.49,.49,.17),(-.1,.13,.61,.34)]:
 slab(x,y,r,h,h,'CCD7DC' if h<.1 else 'E2E8E9',12)
save('FogBrick')

start()
slab(0,0,.96,.69,.68,'40594E')
slab(0,0,1.03,.77,.11,'253F44')
slab(0,0,.98,.86,.09,'739591')
slab(0,0,.72,.93,.08,'374E50')
for i in [-1,1]:block(i*.44,.94,.13,.09,.86,'EDC071')
block(0,.01,.56,.53,1.69,'263031')
block(0,.55,.65,.09,1.71,'EBB755')
block(0,.95,.14,.06,.53,'FFF4CC')
block(0,.95,.53,.06,.14,'FFF4CC')
save('Barracks')
