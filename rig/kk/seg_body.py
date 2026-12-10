import numpy as np,json
from PIL import Image,ImageDraw
from scipy import ndimage as nd
im=Image.open('body.png').convert('RGBA');A=np.array(im).astype(int);H,W=A.shape[:2]
op=A[...,3]>0;r,g,b=A[...,0],A[...,1],A[...,2]
skin=(r>215)&(g>165)&(b>130)
hair=op&(r>=163)&(r-b>75)&~skin
def poly(pts):
    m=Image.new('L',(W,H),0);ImageDraw.Draw(m).polygon(pts,fill=1);return np.array(m).astype(bool)
CX=94.5
def mir(pts):return [(2*CX-x,y) for x,y in pts]
armL_up=poly([(63,118),(74,119),(73,135),(68,150),(55,148),(60,130)])
armL_lo=poly([(55,147),(69,149),(65,162),(64,172),(62,190),(57,195),(43,194),(41,180),(47,168),(52,157)])
armR_up=poly(mir([(63,118),(74,119),(73,135),(68,150),(55,148),(60,130)]))
armR_lo=poly(mir([(55,147),(69,149),(65,162),(64,172),(62,190),(57,195),(43,194),(41,180),(47,168),(52,157)]))
torsoBox=poly([(71,107),(118,107),(122,124),(124,172),(127,200),(62,200),(65,172),(67,124)])
legL=poly([(66,197),(94,197),(94,284),(60,284)]);legR=poly([(95,197),(124,197),(130,284),(95,284)])
labels=np.full((H,W),'',dtype=object)
def assign(mask,name):
    m=mask&op&(labels=='');labels[m]=name
# order of priority
for n,m in [('armL_up',armL_up),('armL_lo',armL_lo),('armR_up',armR_up),('armR_lo',armR_lo)]:
    k=m&op&~hair&(labels=='')
    k=nd.binary_opening(k,iterations=1)
    lab,nn=nd.label(k)
    if nn:
        sz=nd.sum(k,lab,range(1,nn+1));k=np.isin(lab,[i+1 for i,v in enumerate(sz) if v>=8])
    k=nd.binary_fill_holes(nd.binary_closing(k,iterations=2))&m&op
    labels[k&(labels=='')]=n
dark=op&(r<120)&(g<50)
for n,m in [('armL_up',armL_up),('armL_lo',armL_lo),('armR_up',armR_up),('armR_lo',armR_lo)]:
    near=nd.binary_dilation(labels==n,iterations=2)&m&dark&(labels=='')
    labels[near]=n
assign(torsoBox,'torso')
head=np.zeros((H,W),bool);head[:107,:]=True
braid=poly([(112,95),(134,95),(134,140),(112,140)])&hair
assign(head,'head');assign(braid,'head')
yy,xx=np.mgrid[0:H,0:W]
for n,(lo,hi) in {'thighL':(197,232),'shinL':(230,284)}.items(): assign(legL&(yy>=lo)&(yy<hi),n)
for n,(lo,hi) in {'thighR':(197,232),'shinR':(230,284)}.items(): assign(legR&(yy>=lo)&(yy<hi),n)
assign((xx<CX),'hairL');assign((xx>=CX),'hairR')
# leftover: none expected
print({k:int((labels==k).sum()) for k in set(labels.ravel()) if k})
# inpaint: back layers (hairL/hairR/torso) under arms -> fill holes where arms are inside silhouette
arms=np.isin(labels,['armL_up','armL_lo','armR_up','armR_lo'])
bright=op&~((r<110)&(g<40))   # exclude dark outline pixels as fill sources
def part_img(name,fill_holes=False):
    m=labels==name;out=np.zeros_like(A);out[m]=A[m]
    if name in('hairL','hairR'):
        side=(xx<CX) if name=='hairL' else (xx>=CX)
        ov=(labels=='head')&hair&(yy>=92)&(yy<106)&side
        out[ov]=A[ov];m=m|ov
    if name=='torso':
        ov=op&(yy>=99)&(yy<107)&(xx>=82)&(xx<=106)&~hair
        out[ov]=A[ov];m=m|ov
    if fill_holes:
        side=(xx<CX) if name=='hairL' else (xx>=CX) if name=='hairR' else np.ones_like(op)
        if name=='torso': tgt=arms&torsoBox
        else: tgt=arms&side
        tgt=nd.binary_dilation(tgt,iterations=1)&(arms|~op)&side
        src=m&bright
        if tgt.any() and src.any():
            idx=nd.distance_transform_edt(~src,return_distances=False,return_indices=True)
            out[tgt]=A[idx[0][tgt],idx[1][tgt]];out[tgt,3]=255
    ys,xs=np.nonzero(out[...,3]>0);x0,y0,x1,y1=xs.min(),ys.min(),xs.max()+1,ys.max()+1
    return out[y0:y1,x0:x1],(int(x0),int(y0))
parts={};sheetimgs=[]
for name in ['hairL','hairR','torso','thighL','shinL','thighR','shinR','armL_up','armL_lo','armR_up','armR_lo','head']:
    img,off=part_img(name,fill_holes=name in('hairL','hairR','torso'))
    parts[name]=dict(off=off,size=img.shape[1::-1]);sheetimgs.append((name,img))
# pack into sheet horizontally
x=0;sh=max(i.shape[0] for _,i in sheetimgs);sw=sum(i.shape[1]+2 for _,i in sheetimgs)
S=np.zeros((sh,sw,4),np.uint8)
for name,img in sheetimgs:
    S[:img.shape[0],x:x+img.shape[1]]=img;parts[name]['x']=x;parts[name]['y']=0;x+=img.shape[1]+2
Image.fromarray(S).save('body_sheet.png')
json.dump(parts,open('body_parts.json','w'))
# debug colored label map
cols={'hairL':(255,150,0),'hairR':(255,200,0),'torso':(120,60,30),'head':(255,220,200),'armL_up':(0,120,255),'armL_lo':(0,200,255),'armR_up':(160,0,255),'armR_lo':(255,0,200),'thighL':(0,200,0),'shinL':(0,120,0),'thighR':(200,200,0),'shinR':(120,120,0)}
D=np.zeros((H,W,3),np.uint8)
for k,c in cols.items():D[labels==k]=c
Image.fromarray(D).resize((W*3,H*3),Image.NEAREST).save('labels.png')
