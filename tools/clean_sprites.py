import numpy as np, json, sys
from PIL import Image
from scipy import ndimage as nd
s=open('/home/claude/xiaoke-sprites/board/board.js').read();i=s.index('DATA=')+5;D,_=json.JSONDecoder().raw_decode(s[i:])
HOLES=[]
def clean(k,src,dst):
    im=np.array(Image.open(src).convert('RGBA')).astype(int);fw=D[k]['fw'];FH=160
    H,W,_=im.shape
    for fy in range(0,H,FH):
        for fx in range(0,W-fw+1,fw):
            c=im[fy:fy+FH,fx:fx+fw]
            A=c[...,3];
            if A.max()==0: continue
            border=np.concatenate([A[0],A[-1],A[:,0],A[:,-1]])
            if (border>0).mean()>.22: continue   # 分镜特写帧不动
            R=c[...,:3];br=R.mean(-1);sat=R.max(-1)-R.min(-1)
            trans=A==0
            light=(A>0)&(br>196)&(sat<48)
            lab,_=nd.label(light|trans);out=set(np.unique(lab[trans]))-{0}
            rm=np.isin(lab,list(out))&light
            # 很保守的封闭白洞：纯白、够大、四周是头发而且没有勾线
            vw=(A>0)&(br>236)&(sat<=20)&~rm;lab2,n2=nd.label(vw)
            for ci in range(1,n2+1):
                comp=lab2==ci
                if comp.sum()<10 or comp.sum()>110: continue
                r1=nd.binary_dilation(comp)&~comp&(A>0)
                r2=nd.binary_dilation(comp,iterations=3)&~comp&(A>0)
                if not r1.sum(): continue
                dark=(R[r1].mean(-1)<120).mean();rr=R[r2]
                hair=((rr[:,0]>140)&(rr[:,0]-rr[:,2]>60)&(rr[:,0]-rr[:,1]>25)&(rr[:,1]<150)).mean()
                ys_,xs_=np.nonzero(comp);top=any((A[max(0,y-4):y,x]==0).any() for y,x in zip(ys_,xs_) if y>0)
                if hair>=.55 and not top:
                    hm=(rr[:,0]>140)&(rr[:,0]-rr[:,2]>60)&(rr[:,0]-rr[:,1]>25)&(rr[:,1]<150)
                    col=rr[hm].mean(0);R[comp]=np.clip(col*1.18+12,0,255).astype(int);HOLES.append(comp.sum())
            # 头发里零散的白色噪点：小块浅色、四周基本是头发 -> 换成柔和的头发高光色
            br=R.mean(-1);sat=R.max(-1)-R.min(-1)
            lt=(A>0)&(br>205)&(sat<70)&~rm;lab3,n3=nd.label(lt)
            if n3:
                sizes=nd.sum(lt,lab3,range(1,n3+1))
                for ci in np.nonzero((sizes<=10))[0]+1:
                    comp=lab3==ci;r2=nd.binary_dilation(comp,iterations=2)&~comp&(A>0)
                    if not r2.sum(): continue
                    rr=R[r2];hm=(rr[:,0]>140)&(rr[:,0]-rr[:,2]>60)&(rr[:,0]-rr[:,1]>25)&(rr[:,1]<150)
                    if hm.mean()>=.6: R[comp]=np.clip(rr[hm].mean(0)*1.22+10,0,255).astype(int)
            A[rm]=0
            # 去污染：新边缘上偏亮的像素，颜色换成内侧邻居的平均色
            op=A>0;edge=op&nd.binary_dilation(~op)
            inner=op&~edge
            for y,x in zip(*np.nonzero(edge&(br>150))):
                y0,y1,x0,x1=max(0,y-2),min(FH,y+3),max(0,x-2),min(fw,x+3)
                m=inner[y0:y1,x0:x1]&(br[y0:y1,x0:x1]<200)
                if m.any(): R[y,x]=(R[y0:y1,x0:x1][m].mean(0)*0.85).astype(int)
                else: A[y,x]=0
            # 一圈暖深色描边，像素画的标准做法，让人物“压”在场景上
            op=A>0;ol=nd.binary_dilation(op)&~op
            R[ol]=[42,22,18];A[ol]=170
            c[...,:3]=R;c[...,3]=A
    Image.fromarray(np.clip(im,0,255).astype(np.uint8)).save(dst)
for k in sys.argv[1:]:
    HOLES.clear();clean(k,f'/home/claude/xiaoke-sprites/s/u091203/{k}_u091203.png',f'{k}_c2.png');print(k,len(HOLES),sum(HOLES))
