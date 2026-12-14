"""Original illustration assets for the fictional Northfield catalog (not photographs)."""
from PIL import Image, ImageDraw
from pathlib import Path
import random,math
out=Path(__file__).resolve().parents[1]/'wordpress/northfield/theme/product-art'
out.mkdir(exist_ok=True)
titles=['Desk mat','Pen tray','Notebook','Cable organizer','Monitor riser','Book stand','Ceramic mug','Cotton throw','Storage basket','Coaster set','Table lamp','Linen cushion','Glass carafe','Woven placemat','Travel pouch','Reusable bottle','Weekender tote','Pocket journal','Felt laptop sleeve','Wooden catchall','Canvas organizer']
def draw_item(d,i,c):
 x,y=400,293
 if i in [0,2,7,13,17,18]:
  d.rounded_rectangle((220,160,580,430),radius=14,fill=c,outline='#544537',width=3)
  for j in range(8):
   if i in [7,13]:d.line((230,175+j*30,568,175+j*30),fill='#c1b39b',width=3)
  if i in [2,17]:d.line((248,163,248,427),fill='#87745d',width=4);d.rectangle((265,200,525,208),fill='#dfd3b9')
  if i==18:d.rounded_rectangle((240,180,560,410),radius=10,outline='#dacdb6',width=3)
 elif i in [1,3,9,19,20]:
  d.rounded_rectangle((206,198,594,394),radius=42,fill=c,outline='#6c5a45',width=4)
  d.rounded_rectangle((234,226,566,366),radius=30,fill='#b6a58a')
  if i==9:
   for a in range(3):d.ellipse((255+a*80,237,365+a*80,347),fill=['#b67c50','#8e6d55','#d3bd99'][a])
  if i==3:
   for a in range(3):d.rounded_rectangle((260+a*100,250,310+a*100,343),radius=20,fill='#595a4f')
  if i==20:
   for a in range(3):d.line((320+a*60,229,320+a*60,363),fill='#675742',width=5)
 elif i in [4,5]:
  d.polygon([(237,222),(520,222),(592,273),(302,273)],fill=c,outline='#715e48',width=3)
  d.polygon([(302,273),(592,273),(592,303),(302,303)],fill='#8c7359')
  d.rectangle((302,303,330,407),fill=c);d.rectangle((558,303,587,407),fill=c)
  if i==5:d.polygon([(304,260),(350,140),(540,140),(580,260)],fill='#b89c76',outline='#6f5c46')
 elif i in [6,12,15]:
  d.rounded_rectangle((302,166,510,430),radius=35,fill=c,outline='#645343',width=3)
  d.ellipse((302,147,510,205),fill='#dcd2c0',outline='#645343',width=3)
  if i==6:d.ellipse((470,216,585,350),outline=c,width=30)
  if i==12:d.rectangle((354,108,460,166),fill=c);d.ellipse((354,93,460,128),fill='#d7d5c6',outline='#6d756c',width=3)
  if i==15:d.rounded_rectangle((342,112,470,166),radius=10,fill='#46443a')
 elif i in [8,14,16]:
  d.rounded_rectangle((230,207,570,430),radius=28,fill=c,outline='#6f5b46',width=3)
  d.arc((300,104,500,278),180,360,fill='#827054',width=18)
  for j in range(6):d.line((245,240+j*28,555,240+j*28),fill='#aa9678',width=3)
 elif i==10:
  d.rectangle((389,225,411,419),fill='#625544')
  d.ellipse((300,404,500,452),fill=c,outline='#76614e')
  d.polygon([(250,230),(550,230),(495,115),(305,115)],fill=c,outline='#76614e')
 elif i==11:
  d.rounded_rectangle((238,143,562,440),radius=55,fill=c,outline='#8c745b',width=4)
  d.rounded_rectangle((260,165,540,418),radius=42,outline='#e6d5b9',width=3)
for i,title in enumerate(titles):
 random.seed(i); bg=['#e8ddca','#ded8c9','#e6d8c4','#d5d7cb'][i%4];c=['#b19b77','#aa7e60','#9b9c81','#e4d5b5','#c4a787'][i%5]
 img=Image.new('RGB',(800,600),bg);d=ImageDraw.Draw(img)
 d.ellipse((180,397,620,478),fill='#c7b9a3');draw_item(d,i,c)
 slug=title.lower().replace(' ','-');img.save(out/(slug+'.webp'),quality=83)
