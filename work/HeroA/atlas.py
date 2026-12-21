"""Procedural UV print layout for the Hero A mesh, coordinates in atlas texels."""
from PIL import Image,ImageDraw
import math as m,random
from pathlib import Path
out=Path('SLG-Equip/outputs/HeroA/Textures')
colors=dict(skin='F5A55F',olive='706929',field='827637',rim='A7924C',pants='645F2B',boot='67391F',sole='4C2918',belt='60311D',dark='331D17',hair='462213',hat='BC1621',band='2F201F',gold='E5982E',brass='FFBC45',pack='CCA064',bronze='AA7237',steel='474345',iron='696666',carbon='28272C',black='110F13',case='71662D',ochre='94823B',red='DB2023')
W=2048
im=Image.new('RGB',(W,W),'#382622');d=ImageDraw.Draw(im)
for i,v in enumerate(colors.values()):
 x,y=(i%8)*256,1664+i//8*128
 d.rectangle((x,y,x+255,y+127),'#'+v)
# cheek/face projection over the original head; 1600 texels per unit
d.rectangle((0,0,1023,1023),'#'+colors['skin'])
rng=random.Random(37)
for i in range(315):
 x=rng.randint(-335,335);y=rng.randint(517,770)
 if y<614+26*m.cos(x*.014)-.001*x*x or y>705-x*x*.00082:continue
 r=rng.choice((2,3,3,4,4,5))
 d.ellipse((512+x-r,y-r,512+x+r,y+r+2),fill=rng.choice(['#A75C36','#80442B','#C27440','#DC8951']))
def poly(points,col):d.polygon(points,fill=col)
def stroke(points,col,w):d.line(points,fill=col,width=w,joint='curve')
def path(points,steps=30):
 return [(sum(m.comb(len(points)-1,i)*t**i*(1-t)**(len(points)-i-1)*p[0] for i,p in enumerate(points)),sum(m.comb(len(points)-1,i)*t**i*(1-t)**(len(points)-i-1)*p[1] for i,p in enumerate(points))) for t in [i/steps for i in range(steps+1)]]
for t in [-1,1]:
 x=512+t*145
 d.ellipse((x-34,363,x+34,452),fill='#231413')
 d.ellipse((x-18,371,x+3,395),fill='#FFF9E7')
 p=[(512+t*a,b)for a,b in [(54,352),(182,283),(200,290),(211,320),(74,382),(62,375)]]
 poly(p,'#311712')
 for a in [196,218,240]:stroke([(512+t*a-6,486),(512+t*a+8,466)],'#E56439',7)
top=path([(404,523),(509,534),(601,520),(628,498)])
bottom=path([(628,498),(622,594),(435,600),(404,523)])
poly(top+bottom,'#39170E')
poly(path([(418,533),(563,541),(617,512)])+path([(617,512),(600,579),(454,582),(418,533)]),'#FFF7D8')
stroke([(394,532),(415,514)],'#48211A',8);stroke([(615,490),(638,508)],'#48211A',9)
# shirt
d.rectangle((1024,0,2047,1023),'#'+colors['olive'])
# Tonal toy print on the tank, under the separately modelled harness.
muscle_drop=48  # texels, leaves a clear margin above the belt
def mark(curve,width=11,dark='#413E18'):
 pts=path([(x,y+muscle_drop) for x,y in curve],240)
 # taper both ends like screen-printed brushwork
 for i,(x,y) in enumerate(pts):
  r=max(1,width*.5*m.sin(m.pi*i/240)**.46)
  d.ellipse((x-r,y-r,x+r,y+r),fill=dark)
for t in (-1,1):
 def detail(pts,w=11,col='#413E18'):
  mark([(1536+t*x,y)for x,y in pts],w,col)
 detail([(0,249),(0,329),(65,354),(204,348),(292,287)],15)
 detail([(11,310),(68,364),(224,350),(262,326)],6,'#92863F')
 detail([(137,399),(109,484),(133,535),(111,664)],12)
 detail([(135,441),(103,459),(68,451)],9)
 detail([(127,541),(95,557),(66,547)],9)
 detail([(41,447),(0,455)],10)
 detail([(39,546),(0,552)],10)
 for y in (365,404,443):
  detail([(263,y),(230,y+27),(205,y+29)],10,'#51491C')
mark([(1536,415),(1536,492),(1536,637)],12)
for r,col in [(207,'#50451A'),(202,'#A0924C'),(189,'#5C521D'),(181,'#F5A55F')]:
 d.ellipse((1536-r,15-r,1536+r,15+r),fill=col)
stroke([(1536,130),(1536,193)],'#D98649',5)
for t in [-1,1]:stroke([(1536+t*7,163),(1536+t*67,151),(1536+t*135,117)],'#E69651',7)
# red beret front badge, gold star and swept wings
d.rectangle((0,1024,767,1663),'#'+colors['hat'])
for off,hi,low in [(9,'#791815','#701413'),(0,'#FFE291','#CE761B')]:
 for t in [-1,1]:
  for j in range(3):
   u=278-j*35;y=1257+j*49+off
   pts=[(384+t*x,b)for x,b in [(68,y),(u,y-27),(u-10,y+12),(u-30,y+25),(68,y+45)]]
   poly(pts,low);poly([(x,y-6)for x,y in pts],hi)
   poly([(x,y-6) for x,y in [pts[0],pts[1],pts[2],pts[3],pts[4]]],'#F4AE3A' if not off else low)
   if not off:stroke(pts[:2],hi,6)
 p=[(384+m.sin(i*m.pi/5)*(142 if i%2==0 else 70),1336+off-m.cos(i*m.pi/5)*(142 if i%2==0 else 70))for i in range(10)]
 poly(p,low);stroke(p+[p[0]],'#8B4C15' if not off else low,12)
 if not off:
  for i in range(10):poly([(384,1336),p[i-1],p[i]],['#FFD069','#FEAE32','#FFDC72','#E68F20','#FFC451','#F4A539','#DF8320','#FFD263','#E49121','#FFF099'][i])
# packs, utility webbing and weapon casing
d.rectangle((768,1024,1279,1663),'#'+colors['olive'])
for y in (1210,1300):
 for h,col in [(6,'#472914'),(0,'#F4B844')]:
  poly([(1024+x,y+h+v)for x,v in [(-96,60),(0,0),(96,60),(96,106),(0,49),(-96,106)]],col)
 stroke([(928,y+60),(1024,y),(1120,y+60)],'#FFDF80',4)
d.rectangle((1280,1024,2047,1350),'#'+colors['case'])
for i in range(3):
 x=1440+i*146
 for dy,col in [(8,'#3C341B'),(0,'#FFBD18')]:poly([(x,1260+dy),(x+88,1137+dy),(x+202,1137+dy),(x+114,1260+dy)],col)
d.rectangle((1280,1351,2047,1663),'#'+colors['field'])
for y in (1390,1512):
 d.rounded_rectangle((1370,y+5,1958,y+98),14,'#4B431B')
 d.rounded_rectangle((1370,y,1958,y+83),14,'#B69B56' if y==1390 else '#988845')
 d.rounded_rectangle((1420,y+16,1908,y+59),6,'#61561F')
im.save(out/'HeroA_BaseColor.png')
