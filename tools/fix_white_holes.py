import numpy as np,json,sys
from PIL import Image
from scipy import ndimage as nd
s=open('/home/claude/xiaoke-sprites/board/board.js').read();i=s.index('DATA=')+5;D,_=json.JSONDecoder().raw_decode(s[i:])
def hairmask(rr):return (rr[:,0]>140)&(rr[:,0].astype(int)-rr[:,2]>60)&(rr[:,0].astype(int)-rr[:,1]>25)&(rr[:,1]<150)
for k in sys.argv[1:]:
    a=np.array(Image.open(f'{k}_c2.png').convert('RGBA')).astype(int);fw=D[k]['fw'];H,W=a.shape[:2];cnt=0
    for fy in range(0,H,160):
      for fx in range(0,W-fw+1,fw):
        F=a[fy:fy+160,fx:fx+fw];A=F[...,3];R=F[...,:3]
        if not A.max():continue
        b=np.concatenate([A[0],A[-1],A[:,0],A[:,-1]])
        if (b>0).mean()>.22:continue
        br=R.mean(-1);sat=R.max(-1)-R.min(-1)
        wh=(A>0)&(br>215)&(sat<40);lab,n=nd.label(wh)
        for ci in range(1,n+1):
            comp=lab==ci;sz=comp.sum()
            if sz<6 or sz>420:continue
            if nd.binary_fill_holes(comp).sum()>sz+2:continue   # 有内芯（花朵）跳过
            ring=nd.binary_dilation(comp,iterations=3)&~comp&(A>0)
            if ring.sum()<8:continue
            hm=hairmask(R[ring]).mean()
            if hm>=.62:
                R[comp]=np.clip(R[ring][hairmask(R[ring])].mean(0)*1.15+10,0,255).astype(int);cnt+=1
        F[...,:3]=R
    Image.fromarray(a.astype(np.uint8)).save(f'{k}_c3.png');print(k,cnt)
