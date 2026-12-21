from PIL import Image,ImageDraw
from pathlib import Path
colors=dict(skin='ADA960',orange='F56B10',cream='FFE4BB',blue='295989',navy='17375D',sun='FFC43A',hair='163E38',brass='DF9323',vest='254647',dark='322929',pants='433838',boot='703E1E',sole='442613',straw='DEAB70',milk='EAC79B',black='241913',brow='B7B469')
import sys
for mini in ((False,) if "brute" in sys.argv else (True,False)):
 name='ZombieMini' if mini else 'ZombieBrute'
 out=Path('SLG-Equip/outputs/Zombies')/name
 out.mkdir(exist_ok=True,parents=True)
 im=Image.new('RGB',(2048,2048),'#'+colors['skin']);d=ImageDraw.Draw(im)
 def c(s):return '#'+colors.get(s,s)
 def rect(x,y,w,h,k,r=0):d.rounded_rectangle((x,y,x+w,y+h),r,c(k))
 def dot(x,y,r,k):d.ellipse((x-r,y-r,x+r,y+r),c(k))
 def line(a,w,k):d.line(a,c(k),w,joint='curve')
 def poly(a,k):d.polygon(a,c(k))
 for i,k in enumerate(colors):rect(i%8*256,1664+i//8*128,255,127,k)
 for t in [-1,1]:
  x=512+158*t
  y=506+t*23 if mini else 483
  r=119 if mini and t<0 else 102
  dot(x,y,r+5,'C3B878');dot(x,y,r,'493611');dot(x-t*23,y+9,57 if mini else 42,'FF9105')
  a=[(512+t*u,v+(40*t+37 if mini else 0)) for u,v in [(38,482),(275,363),(281,312),(61,421)]]
  if mini:poly([a[0],a[1],(512+t*290,265),(512+t*36,265)],'skin')
  poly([(u,v+9) for u,v in a],'726C34');poly(a,'brow');line(a[2:],5,'D6CD87')
 if mini:
  poly([(334,670),(435,694),(567,692),(699,645),(685,700),(636,752),(553,779),(442,771),(376,738)],'321E10')
  for x in (400,559):rect(x,684,54,55,'cream',9)
  for t in (-1,1):
   line([(241-60*t,690),(241+60*t,824)],45,'97602B');line([(241-60*t,686),(241+60*t,820)],39,'FFCB69')
 else:
  for x,y,r in [(242,235,20),(273,190,19),(299,251,14),(229,282,11)]:dot(x,y,r,'736A2D')
  for x in [660,723]:poly([(x,280),(x+66,180),(x+116,159),(x+77,224)],'4B481D')
  rect(275,621,474,124,'321E10',58);rect(268,696,487,97,"skin",46)
  for x in (355,582):rect(x,642,78,113,'cream',14)
 # bib, pockets and stitching
 rect(1024,0,1023,1023,'sun' if mini else 'skin')
 if mini:
  poly([(1024,0),(1450,0),(1496,91),(1550,142),(1620,54),(1700,0),(2047,0)],'skin')
  pts=[(1024,677),(1225,583),(1292,454),(1775,272),(1905,584),(2047,646),(2047,1023),(1024,1023)]
  poly(pts,'navy');poly([(x,y+17)for x,y in pts],'blue')
  line([(1306,470),(1774,301)],73,'244574');line([(1306,461),(1774,292)],67,'316598')
  dot(1306,460,63,'blue');dot(1306,460,31,'navy')
  rect(1308,604,456,306,'navy',71);rect(1308,594,456,300,'346598',71)
 else:
  # tank top, tears and skin
  poly([(1024,0),(2047,0),(2047,705),(1850,647),(1744,575),(1670,607),(1540,517),(1400,590),(1334,562),(1024,702)],'milk')
  for x,y,r in [(1397,470,38),(1420,435,24),(1610,430,34),(1656,460,37),(1760,501,17)]:dot(x,y,r,'CCA072')
  for t in (-1,1):line([(1536-34*t,813),(1536+34*t,881)],19,'dark')
 rect(1024,1024,1023,639,'blue' if mini else 'pants')
 rect(1244,1174,578,358,'navy' if mini else '35261E',52)
 rect(1250,1162,566,343,'straw',46)
 for a in (1313,1732):
  for y in [1129,1453]:rect(a,y,40,93,'cream',7)
 for y in (1230,1390):
  for a in [1210,1740]:rect(a,y,101,30,'cream',6)
 rect(0,1024,1023,639,'dark')
 for x in [201,410,619]:poly([(x-80,1536),(x+98,1136),(x+222,1136),(x+44,1536)],'sun')
 if mini:
  # Back of dungarees. Flat pentagonal sewn pockets on the waistband UV island.
  rect(0,1024,1023,639,'blue')
  for x in (272,752):
   for w,y,k in [(151,1170,'navy'),(141,1176,'36689A')]:
    poly([(x-w,y),(x+w,y),(x+w,y+185),(x,y+240),(x-w,y+185)],k)
   line([(x-138,1203),(x+138,1203)],13,'7499B6')
   line([(x-128,1220),(x-128,1350),(x,1399),(x+128,1350),(x+128,1220)],8,'507DA4')
  rect(0,1094,1023,14,'navy')
  rect(0,1109,1023,10,'416FA3')
 else:
  rect(1024,1024,1023,639,'pants')
  poly([(1085,1410),(1151,1297),(1157,1335),(1253,1275),(1184,1397),(1178,1353)],'2C2425')
  def seam(u,v):return (1680+u+.12*v,1340+v-.12*u)
  for shift,col in [(10,'302223'),(0,'B88251'),(-6,'CD965D')]:
   poly([seam(u,v+shift)for u,v in [(-150,-102),(151,-102),(168,-86),(168,91),(151,102),(-150,102),(-168,86),(-168,-84)]],col)
  for i in (-1,1):
   for j in (-1,1):
    line([seam(i*137,j*49),seam(i*196,j*49)],14,'straw')
    line([seam(i*94,j*74),seam(i*94,j*132)],17,'straw')
 im.save(out/(name+'.png'))
