import numpy as np, sys, json
from PIL import Image
from scipy import ndimage as nd
# usage: strip.py in.jpg name nframes targetH
src,name,N,TH=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
a=np.array(Image.open(src).convert('RGB')).astype(float)
r,g,b=a[...,0],a[...,1],a[...,2];mx=np.maximum(r,b);gd=g-mx
alpha=np.clip(1-(gd-25)/60,0,1)
a[...,1]=np.where(g>mx,mx+(g-mx)*0.15,g)
H,W=alpha.shape
m=alpha>0.5
m=nd.binary_opening(m,iterations=2)
lab,n=nd.label(m);sz=nd.sum(m,lab,range(1,n+1))
keep=[i+1 for i,s in enumerate(sz) if s>2000]
m=np.isin(lab,keep)
# split columns: find N largest x-clusters by column occupancy gaps
col=m.sum(0)>0
segs=[];x=0
while x<W:
    if col[x]:
        s=x
        while x<W and col[x]:x+=1
        segs.append([s,x])
    else:x+=1
# merge small gaps until N segments
while len(segs)>N:
    gaps=[segs[i+1][0]-segs[i][1] for i in range(len(segs)-1)]
    i=int(np.argmin(gaps));segs[i]=[segs[i][0],segs[i+1][1]];del segs[i+1]
print('segments',len(segs),segs)
frames=[]
for (x0,x1) in segs:
    sub=m[:,x0:x1];ys=np.nonzero(sub.any(1))[0];y0,y1=ys.min(),ys.max()+1
    frames.append((x0,x1,y0,y1))
# common scale: by tallest standing frame height (use median height)
hs=[f[3]-f[2] for f in frames];ref=np.median(hs);scale=ref/TH
print('heights',hs,'scale',scale)
outs=[];feet=[]
for (x0,x1,y0,y1) in frames:
    # crop with pad; anchor = bottom (feet) and horizontal center of lowest 15% rows (legs)
    sub=m[y0:y1,x0:x1];low=sub[int(sub.shape[0]*0.85):]
    cx=x0+np.nonzero(low.any(0))[0].mean()
    feet.append((cx,y1))
FW=int(np.ceil(max(f[1]-f[0] for f in frames)/scale))+16;FH=TH+20
# palette shared
cells=[]
for (x0,x1,y0,y1),(cx,fy) in zip(frames,feet):
    # region in source coords around anchor
    half=FW*scale/2;sx0=int(round(cx-half));sy1=int(round(fy+10*scale));sy0=int(round(sy1-FH*scale))
    reg=np.zeros((sy1-sy0,sx0+int(round(FW*scale))-sx0,4))
    ys0,ys1=max(0,sy0),min(H,sy1);xs0,xs1=max(0,sx0),min(W,sx0+reg.shape[1])
    mm=(m*alpha)[ys0:ys1,xs0:xs1]
    # only this frame's component columns
    colmask=np.zeros(W,bool);colmask[x0:x1]=True
    mm=mm*colmask[xs0:xs1][None,:]
    reg[ys0-sy0:ys1-sy0,xs0-sx0:xs1-sx0,:3]=a[ys0:ys1,xs0:xs1]*mm[...,None]
    reg[ys0-sy0:ys1-sy0,xs0-sx0:xs1-sx0,3]=mm
    ch=[Image.fromarray(reg[...,i].astype(np.float32),'F').resize((FW,FH),Image.BOX) for i in range(4)]
    P=np.dstack([np.array(c) for c in ch]);A=P[...,3]
    rgb=np.where(A[...,None]>1e-3,P[...,:3]/np.maximum(A[...,None],1e-3),0)
    cells.append((np.clip(rgb,0,255),A>0.5))
allrgb=np.concatenate([c[0][c[1]] for c in cells]).astype(np.uint8)
pimg=Image.fromarray(allrgb.reshape(-1,1,3)).quantize(48,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE)
pal=np.array(pimg.getpalette()[:48*3]).reshape(-1,3)
sheet=np.zeros((FH,FW*len(cells),4),np.uint8)
for i,(rgb,A) in enumerate(cells):
    d=((rgb[...,None,:]-pal[None,None])**2).sum(-1);idx=d.argmin(-1)
    o=np.zeros((FH,FW,4),np.uint8);o[...,:3]=pal[idx];o[...,3]=A*255
    # drop specks
    lab2,n2=nd.label(A);s2=nd.sum(A,lab2,range(1,n2+1))
    for j,s in enumerate(s2):
        if s<8:o[lab2==j+1,3]=0
    sheet[:,i*FW:(i+1)*FW]=o
Image.fromarray(sheet).save(f'{name}_sheet.png');json.dump(dict(fw=FW,fh=FH,n=len(cells)),open(f'{name}_meta.json','w'))
bg=Image.new('RGBA',(sheet.shape[1],FH),(60,50,55,255));bg.alpha_composite(Image.fromarray(sheet));bg.resize((sheet.shape[1]*2,FH*2),Image.NEAREST).save(f'{name}_view.png')
print('saved',FW,FH)
