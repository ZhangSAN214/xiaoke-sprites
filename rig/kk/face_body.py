import numpy as np,json
from PIL import Image
A=np.array(Image.open('body.png').convert('RGBA')).astype(int)
SK=np.array([253,231,217]);LN=np.array([62,8,4]);MR=np.array([170,40,40]);PK=np.array([235,120,110])
def ishair(p):r,g,b=p[:3];return r>=163 and r-b>75 and not(r>215 and g>165 and b>130)
eyes=[(66,85,80,93),(100,119,80,93)]  # x0,x1,y0,y1
def overlay(kind):
    O=np.zeros_like(A)
    for (x0,x1,y0,y1) in eyes:
        for y in range(y0+1,y1):
            for x in range(x0,x1):
                if A[y,x,3]>0 and not ishair(A[y,x]):O[y,x,:3]=SK;O[y,x,3]=255
        w=x1-x0
        for i in range(w):
            x=x0+i;t=(i/(w-1))*2-1
            if kind=='closed':y=int(round(88+ (1-t*t)*1.5))
            elif kind=='half':y=86
            elif kind=='happy':y=int(round(89-(1-t*t)*3))
            if kind=='half':
                # keep lower half of original eye
                for yy in range(86,y1): O[yy,x]=A[yy,x] if A[yy,x,3] else O[yy,x]
                O[85,x,:3]=LN;O[85,x,3]=255;O[86,x,:3]=LN;O[86,x,3]=255
            else:
                if abs(t)<0.98: O[y,x,:3]=LN;O[y,x,3]=255
                if kind=='closed' and abs(t)<.8: O[y+1,x,:3]=LN*0+[120,40,30];O[y+1,x,3]=255
        if kind=='happy':pass
    return O
def mouth(kind):
    O=np.zeros_like(A);cx,cy=93,100
    for y in range(cy-3,cy+4):
        for x in range(cx-4,cx+5):O[y,x,:3]=SK;O[y,x,3]=255
    pts=[]
    if kind=='a':pts=[(x,y,MR) for y in range(cy-1,cy+3) for x in range(cx-2,cx+3) if not(abs(x-cx)==2 and y in(cy-1,cy+2))]+[(x,cy-2,LN) for x in range(cx-1,cx+2)]
    elif kind=='o':pts=[(x,y,MR) for y in range(cy-1,cy+2) for x in range(cx-1,cx+2)]+[(cx,cy-2,LN)]
    elif kind=='smile':pts=[(cx-2,cy,LN),(cx-1,cy+1,LN),(cx,cy+1,LN),(cx+1,cy+1,LN),(cx+2,cy,LN)]
    elif kind=='closed':pts=[(cx-1,cy,LN),(cx,cy,LN),(cx+1,cy,LN)]
    elif kind=='pout':pts=[(cx-1,cy,LN),(cx,cy-1,LN),(cx+1,cy,LN),(cx,cy+1,PK)]
    for x,y,c in pts:O[y,x,:3]=c;O[y,x,3]=255
    return O
parts=json.load(open('body_parts.json'))
sheet=np.array(Image.open('body_sheet.png'))
extra=[]
for k in ['closed','half','happy']:extra.append(('eyes_'+k,overlay(k)))
for k in ['a','o','smile','closed','pout']:extra.append(('mouth_'+k,mouth(k)))
blush=np.zeros_like(A)
for (x0,x1,y0,y1) in [(68,78,94,97),(108,118,94,97)]:
    for y in range(y0,y1):
        for x in range(x0,x1):
            if (x+y)%2==0:blush[y,x,:3]=[240,120,120];blush[y,x,3]=200
extra.append(('blush',blush))
x=sheet.shape[1];imgs=[]
for name,O in extra:
    ys,xs=np.nonzero(O[...,3]>0);x0,y0,x1,y1=xs.min(),ys.min(),xs.max()+1,ys.max()+1
    crop=O[y0:y1,x0:x1].astype(np.uint8);parts[name]=dict(off=(int(x0),int(y0)),size=[int(x1-x0),int(y1-y0)],x=int(x),y=0);imgs.append(crop);x+=crop.shape[1]+2
H=max(sheet.shape[0],max(i.shape[0] for i in imgs));S=np.zeros((H,x,4),np.uint8);S[:sheet.shape[0],:sheet.shape[1]]=sheet
for (name,_),c in zip(extra,imgs):p=parts[name];S[:c.shape[0],p['x']:p['x']+c.shape[1]]=c
Image.fromarray(S).save('body_sheet2.png');json.dump(parts,open('body_parts2.json','w'));print(S.shape)
