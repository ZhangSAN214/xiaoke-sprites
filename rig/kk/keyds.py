import numpy as np,sys
from PIL import Image
def keyds(src,dst,scale,ncol=64):
    a=np.array(Image.open(src).convert('RGB')).astype(float)
    r,g,b=a[...,0],a[...,1],a[...,2]
    mx=np.maximum(r,b)
    gd=g-mx  # greenness
    alpha=np.clip(1-(gd-25)/60,0,1)  # gd<=25 opaque, >=85 transparent
    # spill suppress
    a[...,1]=np.where(g>mx,mx+(g-mx)*0.15,g)
    H,W=a.shape[:2];nw,nh=int(round(W/scale)),int(round(H/scale))
    rgba=np.dstack([a,alpha*255]).astype(np.uint8)
    im=Image.fromarray(rgba,'RGBA')
    # premultiplied box downscale
    pm=np.dstack([a*alpha[...,None],alpha])
    pim=[Image.fromarray(pm[...,i].astype(np.float32),'F').resize((nw,nh),Image.BOX) for i in range(4)]
    P=np.dstack([np.array(x) for x in pim])
    A=P[...,3];rgb=np.where(A[...,None]>1e-3,P[...,:3]/np.maximum(A[...,None],1e-3),0)
    A2=np.where(A>0.5,255,0).astype(np.uint8)
    out=Image.fromarray(np.dstack([np.clip(rgb,0,255).astype(np.uint8),A2]),'RGBA')
    q=out.convert('RGB').quantize(ncol,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB')
    o=np.dstack([np.array(q),A2])
    # remove isolated alpha specks
    from scipy import ndimage as nd
    lab,n=nd.label(A2>0);sizes=nd.sum(A2>0,lab,range(1,n+1))
    for i,s in enumerate(sizes):
        if s<6:o[lab==i+1,3]=0
    Image.fromarray(o,'RGBA').save(dst);print(dst,o.shape)
if __name__=='__main__':keyds(sys.argv[1],sys.argv[2],float(sys.argv[3]),int(sys.argv[4]) if len(sys.argv)>4 else 64)
