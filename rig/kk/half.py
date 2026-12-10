import numpy as np,json
from PIL import Image
from scipy import ndimage as nd
E=[np.array(Image.open(f'ex{i}.png')).astype(int) for i in range(9)]
B=E[0];H,W=B.shape[:2]
def luma(a):return a[...,0]*.3+a[...,1]*.59+a[...,2]*.11
def sat(a):mx=a[...,:3].max(-1);mn=a[...,:3].min(-1);return (mx-mn)/np.maximum(mx,1)
EYE=(28,50,104,87);MOU=(52,86,90,101)
def patch(src,box,thr=40):
    x0,y0,x1,y1=box;O=np.zeros_like(B)
    d=np.abs(src[...,:3]-B[...,:3]).sum(-1)>thr
    m=np.zeros((H,W),bool);m[y0:y1,x0:x1]=True
    d=nd.binary_dilation(d&m,iterations=2)&m
    O[d]=src[d];O[d,3]=255
    return O
parts={}
eyes={'closed':1,'half':2,'happy':3,'wide':4,'angry':7,'side':8}
mouths={'smile':3,'small':4,'a':5,'o':6,'pout':7,'shy':8}
layers=[]
for k,i in eyes.items():layers.append(('eyes_'+k,patch(E[i],EYE)))
for k,i in mouths.items():layers.append(('mouth_'+k,patch(E[i],MOU)))
# talk frames using small/o from 4/6 already; mouth 'closed' = base
# gaze variants
SCL=np.array([252,241,235])
sockets=[(40,70,60,84),(80,69,98,83)]
def gaze(dx,dy):
    O=np.zeros_like(B)
    for (x0,y0,x1,y1) in sockets:
        reg=B[y0:y1,x0:x1].copy();L=luma(reg);S=sat(reg)
        iris=(S>0.28)&(L<215)&(L>60)
        lab,n=nd.label(iris)
        if n: sz=nd.sum(iris,lab,range(1,n+1));iris=lab==(1+int(np.argmax(sz)))
        iris=nd.binary_fill_holes(iris)
        light=L>=215
        Eint=iris|(light&nd.binary_dilation(iris,iterations=3))
        new=reg.copy()
        lp=reg[light&~iris&nd.binary_dilation(iris,iterations=3)]
        scl=np.median(lp[:,:3],0) if len(lp) else SCL
        new[iris,:3]=scl
        for (y,x) in np.argwhere(iris):
            ny,nx=y+dy,x+dx
            if 0<=ny<iris.shape[0] and 0<=nx<iris.shape[1] and Eint[ny,nx]:
                new[ny,nx]=reg[y,x]
        ch=np.abs(new[...,:3]-reg[...,:3]).sum(-1)>0
        sub=O[y0:y1,x0:x1];sub[ch]=new[ch];sub[ch,3]=255
    return O
for dx in (-2,-1,1,2):
    for dy in (-1,0,1):
        layers.append((f'gaze_{dx}_{dy}',gaze(dx,dy)))
for dy in (-1,1):layers.append((f'gaze_0_{dy}',gaze(0,dy)))
# body split for half: hair side strands spring? base full image as 'bust'; separate long side hair below y>95 left (x<40) and right braid side (x>100)
base=B.copy()
# pack
x=0;imgs=[]
def crop(O):
    ys,xs=np.nonzero(O[...,3]>0)
    if len(xs)==0:return None
    x0,y0,x1,y1=xs.min(),ys.min(),xs.max()+1,ys.max()+1;return O[y0:y1,x0:x1],(int(x0),int(y0))
allp=[('bust',base)]+layers
for n,O in allp:
    c=crop(O)
    if c is None:continue
    img,off=c;parts[n]=dict(off=off,size=[int(img.shape[1]),int(img.shape[0])],x=x,y=0);imgs.append(img);x+=img.shape[1]+2
Hs=max(i.shape[0] for i in imgs);S=np.zeros((Hs,x,4),np.uint8)
for (n,_),img in zip([p for p in allp if p[0] in parts],imgs):p=parts[n];S[:img.shape[0],p['x']:p['x']+img.shape[1]]=img
Image.fromarray(S).save('half_sheet.png');json.dump(parts,open('half_parts.json','w'));print(S.shape,len(parts))
# preview: compose some
def comp(*names):
    C=B.copy()
    for n in names:
        if n not in parts:continue
        p=parts[n];img=S[:p['size'][1],p['x']:p['x']+p['size'][0]];x0,y0=p['off']
        m=img[...,3]>0;C[y0:y0+img.shape[0],x0:x0+img.shape[1]][m]=img[m]
    return C
row=[comp(),comp('eyes_closed'),comp('eyes_happy','mouth_smile'),comp('eyes_wide','mouth_a'),comp('gaze_-2_0'),comp('gaze_2_1'),comp('eyes_angry','mouth_pout'),comp('eyes_side','mouth_shy')]
P=np.concatenate([r[30:110,20:115] for r in row],1).astype(np.uint8)
im=Image.fromarray(P);bg=Image.new('RGBA',im.size,(60,60,70,255));bg.alpha_composite(im);bg.resize((im.width*2,im.height*2),Image.NEAREST).save('half_prev.png')

# ---------- segmentation of bust into head / body / side hair ----------
r,g,b=B[...,0],B[...,1],B[...,2];op=B[...,3]>0
skin=(r>215)&(g>165)&(b>130)
hairm=op&(r>=160)&(r-b>70)&~skin
yy,xx=np.mgrid[0:H,0:W]
lab=np.full((H,W),'',object)
sideL=op&(xx<36)&(yy>=72)
sideR=op&(xx>=101)&(yy>=66)&~((yy<100)&(xx<104))
lab[sideL]='sideL';lab[sideR&(lab=='')]='sideR'
lab[(yy<106)&op&(lab=='')]='head'
lab[op&(lab=='')]='body'
def mk(name,extra=None):
    m=lab==name
    if extra is not None:m=m|extra
    O=np.zeros_like(B);O[m]=B[m];return O
parts2={}
segs=[('body',mk('body',op&(yy>=88)&(yy<106)&(xx>=36)&(xx<=100))),('head',mk('head')),
      ("sideL",mk("sideL",op&(xx<38)&(yy>=64)&(yy<72))),('sideR',mk('sideR',op&(xx>=99)&(yy>=60)&(yy<66)))]
# rebuild sheet: segments + overlay layers
allp=segs+layers;imgs=[];x=0;parts={}
for n,O in allp:
    c=crop(O)
    if c is None:continue
    img,off=c;parts[n]=dict(off=off,size=[int(img.shape[1]),int(img.shape[0])],x=x,y=0);imgs.append((n,img));x+=img.shape[1]+2
Hs=max(i.shape[0] for _,i in imgs);S=np.zeros((Hs,x,4),np.uint8)
for n,img in imgs:p=parts[n];S[:img.shape[0],p['x']:p['x']+img.shape[1]]=img
Image.fromarray(S).save('half_sheet.png');json.dump(parts,open('half_parts.json','w'));print('seg',S.shape,{k:int((lab==k).sum()) for k in ['head','body','sideL','sideR']})
cols={'head':(255,220,200),'body':(120,60,30),'sideL':(255,150,0),'sideR':(0,160,255)}
Dm=np.zeros((H,W,3),np.uint8)
for k,c in cols.items():Dm[lab==k]=c
Image.fromarray(Dm).resize((W*3,H*3),Image.NEAREST).save('half_labels.png')
