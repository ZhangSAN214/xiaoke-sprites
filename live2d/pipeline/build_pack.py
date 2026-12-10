import json,os,sys,numpy as np,cv2
from PIL import Image
from scipy import ndimage as nd
S='/home/claude/l2d/sheets/';OUT=sys.argv[1] if len(sys.argv)>1 else '/home/claude/l2d/pack'
os.makedirs(OUT+'/parts',exist_ok=True)
M=np.asarray(Image.open('/home/claude/l2d/gpt_master.webp').convert('RGBA')).astype(np.float32)
MH,MW=M.shape[:2]
CW,CH=864,1152;F=0.62*CW/MW;OX=(CW-MW*F)/2;OY=36
def depetal(a):
    if a is None:return a
    lum=a[...,:3].mean(-1);w=(lum>200)&((a[...,0]-a[...,2])<70)
    reg=np.zeros(a.shape[:2],bool);reg[:420,600:]=True
    m0=nd.binary_dilation(w&reg,iterations=3);big=nd.binary_dilation(w&reg,iterations=9)
    hair=(a[...,0]>190)&(a[...,1]>80)&(a[...,2]<120)
    m=m0|(big&~hair)
    a=a.copy();a[...,3]*=(1-m);return a
def load(n):
    p=S+n+'.webp'
    if not os.path.exists(p):return None
    a=np.asarray(Image.open(p).convert('RGBA')).astype(np.float32)
    if a.shape[:2]!=(MH,MW):a=cv2.resize(a,(MW,MH),interpolation=cv2.INTER_AREA)
    # key green fallback if opaque
    if (a[...,3]<10).mean()<0.05:
        g=a[...,1]-np.maximum(a[...,0],a[...,2]);a[...,3]=np.where(g>40,0,255)
    return align(a,n)
MANUAL={'face':(7,-97),'ears':(7,-95)}
def align(a,n):
    if n in MANUAL:
        dx,dy=MANUAL[n];print(f'  manual {n}: {dx},{dy}');return cv2.warpAffine(a,np.float32([[1,0,dx],[0,1,dy]]),(MW,MH),flags=cv2.INTER_LINEAR,borderValue=(0,0,0,0))
    if n in FEAT: return alignF(a,n)
    if n not in ALIGN: return a
    m=(a[...,3]>128).astype(np.float32)
    if m.sum()<50:return a
    gm=cv2.cvtColor(M[...,:3].astype(np.uint8),cv2.COLOR_RGB2GRAY).astype(np.float32)*(M[...,3]>128)
    best=(1e18,1.0,0,0)
    sm=0.5  # search at half res
    small=lambda img:cv2.resize(img,None,fx=sm,fy=sm,interpolation=cv2.INTER_AREA)
    gmS=small(gm)
    for sc in (0.94,0.97,1.0,1.03,1.06):
        A=a if sc==1.0 else cv2.warpAffine(a,np.float32([[sc,0,(1-sc)*MW/2],[0,sc,(1-sc)*MH*0.42]]),(MW,MH),borderValue=(0,0,0,0))
        mA=(A[...,3]>128).astype(np.float32);g=cv2.cvtColor(A[...,:3].astype(np.uint8),cv2.COLOR_RGB2GRAY).astype(np.float32)*mA
        gS,mS=small(g),small(mA);ys,xs=np.where(mS>0.5)
        if len(xs)<20:continue
        y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;H2,W2=gmS.shape
        for dy in range(-20,21):
            for dx in range(-20,21):
                Y0,Y1,X0,X1=y0+dy,y1+dy,x0+dx,x1+dx
                if Y0<0 or X0<0 or Y1>H2 or X1>W2:continue
                mm=mS[y0:y1,x0:x1];d=((gS[y0:y1,x0:x1]-gmS[Y0:Y1,X0:X1]*mm)**2).sum()/(mm.sum()+1)
                if d<best[0]:best=(d,sc,dx/sm,dy/sm)
    _,sc,dx,dy=best
    T=np.float32([[sc,0,(1-sc)*MW/2+dx],[0,sc,(1-sc)*MH*0.42+dy]])
    print(f'  align {n}: s={sc} dx={dx} dy={dy}')
    return cv2.warpAffine(a,T,(MW,MH),flags=cv2.INTER_LINEAR,borderValue=(0,0,0,0))
ALIGN=set()
FEAT={'eyes_white','iris','lashes','eyes_closed','brows_nose','mouth','mouth_closed','mouth_o','eyes_open'}
def flat(a,bg=128.0):
    al=a[...,3:4]/255.0;c=a[...,:3]*al+bg*(1-al);return cv2.cvtColor(c.astype(np.uint8),cv2.COLOR_RGB2GRAY)
MF=flat(M)
def alignF_tm(a,n):
    m=a[...,3]>40
    if m.sum()<30:return a
    ys,xs=np.where(m);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    T=flat(a)[y0:y1,x0:x1]
    best=(-2,1,0,0)
    for sc in np.arange(0.80,1.21,0.04):
        t=cv2.resize(T,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA);th,tw=t.shape
        cx,cy=(x0+x1)/2,(y0+y1)/2;R=170
        X0,Y0=int(max(0,cx-tw/2-R)),int(max(0,cy-th/2-R));X1,Y1=int(min(MW,cx+tw/2+R)),int(min(MH,cy+th/2+R))
        reg=MF[Y0:Y1,X0:X1]
        if reg.shape[0]<th or reg.shape[1]<tw:continue
        r=cv2.matchTemplate(reg,t,cv2.TM_CCOEFF_NORMED);_,mx,_,loc=cv2.minMaxLoc(r)
        if mx>best[0]:best=(mx,sc,X0+loc[0],Y0+loc[1])
    v,sc,nx,ny=best
    # map: sheet point p -> (p - (x0,y0))*sc + (nx,ny)
    A=np.float32([[sc,0,nx-x0*sc],[0,sc,ny-y0*sc]])
    print(f'  alignF {n}: score={v:.2f} s={sc:.2f} shift=({nx-x0:.0f},{ny-y0:.0f})')
    return cv2.warpAffine(a,A,(MW,MH),flags=cv2.INTER_LINEAR,borderValue=(0,0,0,0))
LM=dict(eyeL=(672,603),eyeR=(430,603),browL=(690,505),browR=(420,505),mouth=(560,740),mouthW=135,nose=(557,685),mole=(706,655))
SC_LOG=[]
def sim(a,src_pts,dst_pts,n,fix_scale=None):
    (sx1,sy1),(sx2,sy2)=src_pts;(dx1,dy1),(dx2,dy2)=dst_pts
    sc=fix_scale or (np.hypot(dx2-dx1,dy2-dy1)/max(1e-3,np.hypot(sx2-sx1,sy2-sy1)))
    mx,my=(sx1+sx2)/2,(sy1+sy2)/2;tx,ty=(dx1+dx2)/2,(dy1+dy2)/2
    A=np.float32([[sc,0,tx-mx*sc],[0,sc,ty-my*sc]]);print(f'  lm-align {n}: s={sc:.3f} t=({tx-mx*sc:.0f},{ty-my*sc:.0f})');SC_LOG.append(sc)
    return cv2.warpAffine(a,A,(MW,MH),flags=cv2.INTER_LINEAR,borderValue=(0,0,0,0))
def lr_centroids(a,y_lo=0,y_hi=None):
    m=a[...,3]>60
    if y_hi is not None:
        mm=np.zeros_like(m);mm[y_lo:y_hi]=m[y_lo:y_hi];m=mm
    xs=np.where(m.any(0))[0]
    if len(xs)==0:return None
    cxm=(xs.min()+xs.max())/2;L=m&(xx>=cxm);R=m&(xx<cxm)
    if L.sum()<10 or R.sum()<10:return None
    return (xx[L].mean(),yy[L].mean()),(xx[R].mean(),yy[R].mean())
EYEBOX={'eyes_white':{'R':(352,572,492,636),'L':(606,572,738,636)},
 'iris':{'R':(400,563,480,643),'L':(631,563,711,643)},
 'lashes':{'R':(303,548,500,642),'L':(608,548,795,642)},
 'eyes_closed':{'R':(318,588,492,628),'L':(612,588,786,628)}}
def fit_side(a,box,side):
    m=a[...,3]>60;xs=np.where(m.any(0))[0];cx=int((xs.min()+xs.max())/2)
    sm=m.copy()
    if side=='R':sm[:,cx:]=False
    else:sm[:,:cx]=False
    ys,x2=np.where(sm);bx0,bx1,by0,by1=x2.min(),x2.max(),ys.min(),ys.max()
    tx0,ty0,tx1,ty1=box;sc=(tx1-tx0)/max(1,bx1-bx0)
    A=np.float32([[sc,0,(tx0+tx1)/2-sc*(bx0+bx1)/2],[0,sc,(ty0+ty1)/2-sc*(by0+by1)/2]])
    part=a.copy();part[...,3]*=sm
    print(f'  fit {side}: s={sc:.2f}')
    return cv2.warpAffine(part,A,(MW,MH),flags=cv2.INTER_LINEAR,borderValue=(0,0,0,0))
def alignF(a,n):
    if n in EYEBOX:
        R=fit_side(a,EYEBOX[n]['R'],'R');L=fit_side(a,EYEBOX[n]['L'],'L')
        out=R.copy();al=L[...,3:4]/255.0;out[...,:3]=R[...,:3]*(1-al)+L[...,:3]*al;out[...,3]=np.maximum(R[...,3],L[...,3]);return out
    if n in ('eyes_open',):
        c=lr_centroids(a)
        return sim(a,c,(LM['eyeL'],LM['eyeR']),n) if c else a
    if n=='brows_nose':
        m=a[...,3]>60;ys=np.where(m.any(1))[0]
        # brows = upper band: top 35% of the vertical extent
        top=ys.min();h=ys.max()-top
        c=lr_centroids(a,top,int(top+h*0.3))
        return sim(a,c,(LM['browL'],LM['browR']),n) if c else a
    if n.startswith('mouth'):
        m=a[...,3]>60
        if m.sum()<10:return a
        xs=np.where(m.any(0))[0];cx,cy=xx[m].mean(),yy[m].mean()
        sc=np.median(SC_LOG) if SC_LOG else 1.0
        if n=='mouth_closed':sc=LM['mouthW']/max(1,xs.max()-xs.min())
        p1,p2=(cx-50,cy),(cx+50,cy);q1,q2=(LM['mouth'][0]-50*sc,LM['mouth'][1]),(LM['mouth'][0]+50*sc,LM['mouth'][1])
        return sim(a,(p1,p2),(q1,q2),n)
    return a
def to_canvas(a):
    T=np.float32([[F,0,OX],[0,F,OY]])
    return cv2.warpAffine(a,T,(CW,CH),flags=cv2.INTER_AREA,borderValue=(0,0,0,0))
parts=[];z=[0]
def emit(pid,a,group,mesh,pivot=None,name=None,fade=0):
    if a is None:return
    c=to_canvas(a);al=c[...,3]
    if fade:
        ys_=np.where(al.max(1)>6)[0];yb=ys_.max();yy_=np.arange(CH)[:,None];c[...,3]*=np.clip((yb-yy_)/fade,0,1);al=c[...,3]
    ys,xs=np.where(al>6)
    if len(xs)<20:print('  skip empty',pid);return
    pad=8;x0,y0=max(0,xs.min()-pad),max(0,ys.min()-pad);x1,y1=min(CW,xs.max()+pad+1),min(CH,ys.max()+pad+1)
    Image.fromarray(np.clip(c[y0:y1,x0:x1],0,255).astype(np.uint8)).save(f'{OUT}/parts/{pid}.png')
    if pivot is None:pivot=((x0+x1)/2,(y0+y1)/2)
    parts.append(dict(id=pid,name=name or pid,nameZh=name or pid,group=group,zIndex=len(parts),pivot=[pivot[0]/CW,pivot[1]/CH],meshCols=mesh[0],meshRows=mesh[1],src=f'./characters/xiaoke/parts/{pid}.png',bounds=dict(x=int(x0),y=int(y0),w=int(x1-x0),h=int(y1-y0)),visible=True,opacity=1))
def mpt(x,y):return (OX+x*F,OY+y*F)
def split_lr(a,cx):
    L=a.copy();R=a.copy();L[:, :cx,3]=0;R[:,cx:,3]=0;return L,R   # L = character left = screen right
def comps(a,thr=40):
    m=a[...,3]>thr;lab,n=nd.label(m);return lab,n

# ---------------- assembly ----------------
def from_master(x0,y0,x1,y1,thr=40):
    reg=M[y0:y1,x0:x1,:3];skin=np.median(M[y0-12:y0-4,x0:x1,:3].reshape(-1,3),0)
    d=np.sqrt(((reg-skin)**2).sum(-1));al=np.clip((d-thr)/40,0,1)*255
    out=np.zeros_like(M);out[y0:y1,x0:x1,:3]=reg;out[y0:y1,x0:x1,3]=al;return out

CX=MW//2  # face centre in master coords
mstr=M
def cut(a,mask):
    b=a.copy();b[...,3]*=mask;return b
yy,xx=np.mgrid[0:MH,0:MW]
# eye centres from eyes_white sheet (or master estimate)
ew=load('eyes_white');iris=load('iris');lash=load('lashes');ecl=load('eyes_closed');bn=load('brows_nose')
def eye_centers():
    src=ew if ew is not None else iris
    if src is None: return (690,600),(506,600)
    m=src[...,3]>100;L=m&(xx>=CX);R=m&(xx<CX)
    c=lambda mm:(xx[mm].mean(),yy[mm].mean())
    return c(L),c(R)
(eLx,eLy),(eRx,eRy)=eye_centers();print('eyes',eLx,eLy,eRx,eRy)
eye_y=(eLy+eRy)/2
# back hair
emit('back_hair',depetal(load('back_hair')),'hair',(16,14),pivot=mpt(CX,MH*0.10),fade=70)
# body + neck
body=load('body');emit('body_inner',body,'body',(16,36),pivot=mpt(CX,eye_y+MH*0.18),fade=70)
# ears
ears=load('ears')
if ears is not None:
    eL,eR=split_lr(ears,CX);emit('ear_R',eR,'head',(4,4));emit('ear_L',eL,'head',(4,4))
# face base + mole
face=load('face')
mole=None
if bn is not None:
    lab,n=comps(bn,60);sizes=nd.sum(bn[...,3]>60,lab,range(1,n+1))
    noseM=np.zeros((MH,MW),bool);browL=np.zeros_like(noseM);browR=np.zeros_like(noseM);moleM=np.zeros_like(noseM)
    for i,sz in enumerate(sizes):
        comp=lab==i+1;cy,cx=yy[comp].mean(),xx[comp].mean()
        if cy<eye_y-10: (browL if cx>=CX else browR)[comp]=True
        elif abs(cx-CX)<40: noseM[comp]=True
        else: moleM[comp]=True
    dil=lambda m:nd.binary_dilation(m,iterations=3).astype(np.float32)
    if face is not None and moleM.any():
        mm=dil(moleM);face=face*(1-mm[...,None])+bn*mm[...,None]*0+face*0  # placeholder replaced below
        f2=face.copy();a=bn[...,3:4]/255.0*mm[...,None];f2[...,:3]=f2[...,:3]*(1-a)+bn[...,:3]*a;face=f2
    emit_face_later=True
mole_m=from_master(696,644,718,668,60)
if face is not None:
    a=mole_m[...,3:4]/255.0;face=face.copy();face[...,:3]=face[...,:3]*(1-a)+mole_m[...,:3]*a
emit('face_base',face if face is not None else None,'head',(14,14),pivot=mpt(CX,eye_y+MH*0.13))
nose_m=from_master(538,655,580,700,22)
if bn is not None:
    pass
emit('nose',nose_m,'face',(2,2))
# eyes
def eye_parts(side,mask_side):
    cx,cy=(eLx,eLy) if side=='L' else (eRx,eRy);pv=mpt(cx,cy)
    if ew is not None: emit(f'eye_{side}_sclera',cut(ew,mask_side),'face',(8,4),pivot=pv)
    if iris is not None:
        ir=cut(iris,mask_side);lum=ir[...,:3].mean(-1);hl=((lum>232)&(ir[...,3]>100)).astype(np.float32)
        hl=nd.binary_dilation(hl>0,iterations=1).astype(np.float32)
        emit(f'eye_{side}_iris',ir,'face',(6,6),pivot=pv)
        emit(f'eye_{side}_highlight_main',cut(ir,hl),'face',(4,4),pivot=pv)
    if lash is not None:
        la=cut(lash,mask_side)
        up=(yy<cy+3).astype(np.float32);lo=1-up
        emit(f'eye_{side}_lashes_lower',cut(la,lo),'face',(6,2),pivot=pv)
        emit(f'eye_{side}_lashes_upper',cut(la,up),'face',(8,4),pivot=pv)
    if ecl is not None: emit(f'eye_{side}_closed',cut(ecl,mask_side),'face',(8,4),pivot=pv)
mL=(xx>=CX).astype(np.float32);mR=1-mL
# zIndex order matters: emit right then left per role group as in reference
for side,ms in (('R',mR),('L',mL)):pass
roles=[]
eye_parts('R',mR);eye_parts('L',mL)
# mouth
mo=load('mouth');mp=load('mouth_o')
mc=from_master(440,724,610,758,30)
mouthC=None
for a in (mc,mo):
    if a is not None:
        m=a[...,3]>100
        if m.any():mouthC=(xx[m].mean(),yy[m].mean());break
pvM=mpt(*mouthC) if mouthC else None
emit('mouth_cavity',mo,'face',(8,6),pivot=pvM)
emit('mouth_pout',mp,'face',(6,6),pivot=pvM)
emit('mouth_closed',mc,'face',(8,4),pivot=pvM)
if bn is not None:
    emit('brow_R',cut(bn,dil(browR)),'face',(8,2));emit('brow_L',cut(bn,dil(browL)),'face',(8,2))
# side hair + braid
sd=load('sides')
if sd is not None:
    _fl=np.asarray(Image.open('/home/claude/l2d/flower_master.png'))[...,3]>0
    _pet=nd.binary_dilation(_fl,iterations=6)&(yy<330)
    sd=depetal(sd.copy());sd[...,3]*=(1-_pet)
    sL,sR=split_lr(sd,CX)
    emit('hair_side_R',sR,'hair',(10,14),pivot=mpt(CX-MW*0.16,MH*0.18))
    emit('hair_side_L',sL,'hair',(10,14),pivot=mpt(CX+MW*0.16,MH*0.18))
emit('hair_bangs',depetal(load('bangs')),'hair',(14,12),pivot=mpt(CX,MH*0.07))
fl=np.asarray(Image.open('/home/claude/l2d/flower_master.png').convert('RGBA')).astype(np.float32)
emit('bow_head_L',fl,'accessory',(8,10),pivot=mpt(785,215))
# manifest
hp=mpt(CX,eye_y+MH*0.15);npv=mpt(CX,eye_y+MH*0.205)
rig=dict(modelName='小克 Xiaoke · half-body (ChatGPT layers)',version='0.1.0',canvasWidth=CW,canvasHeight=CH,
  headPivot=[hp[0]/CW,hp[1]/CH],neckPivot=[npv[0]/CW,npv[1]/CH],
  eyeLCenter=[mpt(eLx,eLy)[0]/CW,mpt(eLx,eLy)[1]/CH],eyeRCenter=[mpt(eRx,eRy)[0]/CW,mpt(eRx,eRy)[1]/CH],
  mouthCenter=[pvM[0]/CW,pvM[1]/CH] if pvM else [0.5,(hp[1]-20)/CH],parts=parts)
json.dump(rig,open(OUT+'/rig.json','w'),ensure_ascii=False,indent=1)
# verification composite
comp=Image.new('RGBA',(CW,CH),(40,40,48,255))
skip=('_closed','mouth_cavity','mouth_pout','_highlight')
for p in sorted(parts,key=lambda p:p['zIndex']):
    if any(s in p['id'] for s in skip):continue
    im=Image.open(OUT+'/parts/'+p['id']+'.png');comp.alpha_composite(im,(p['bounds']['x'],p['bounds']['y']))
comp.save(OUT+'/verify.png');print('parts',len(parts),[p['id'] for p in parts])
