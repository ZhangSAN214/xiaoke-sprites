// XKRig25 — 2.5D ellipsoid head projection + hair bone chains (verlet) with LBS-style skinning
(function(){
const R={};
// ---------- head ----------
// H:{cx,cy,a,b,c,z0,py,yawMax,pitchMax,neckY0,neckY1}
R.headZ=function(H,x,y,zoff){const u=(x-H.cx)/H.a,v=(y-H.cy)/H.b;const s=1-u*u-v*v;
  let z=s>0?H.c*Math.sqrt(s):0;
  // nose bump
  const nu=(x-H.cx)/18,nv=(y-H.noseY)/16;z+=Math.max(0,1-nu*nu-nv*nv)*(H.nose||6);
  return z+(zoff||0)}
R.project=function(H,x,y,z,yaw,pitch,w){// returns [x,y]
  yaw*=w;pitch*=w;const cyw=Math.cos(yaw),syw=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const dx=x-H.cx,dz=z-H.z0;
  const x1=dx*cyw+dz*syw,z1=-dx*syw+dz*cyw;
  const dy=y-H.py;
  const y1=dy*cp-z1*sp;const z2=dy*sp+z1*cp;
  const f=H.focal?H.focal/(H.focal-(z1-dz)*1):1;
  return [H.cx+x1*f,H.py+y1]}
R.neckW=function(H,y){let t=(H.neckY1-y)/(H.neckY1-H.neckY0);t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
// ---------- hair chains ----------
class Chains{
  constructor(H,chains){this.H=H;this.ch=chains.map(c=>{const pts=c.pts;const n=pts.length;const len=[];for(let i=1;i<n;i++)len.push(Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
      return {...c,n,len,P:pts.map(p=>[p[0],p[1]]),Q:pts.map(p=>[p[0],p[1]]),T:pts.map(p=>[p[0],p[1]]),S:pts.map(p=>[p[0],p[1]])}});this.acc=0;this.cache={}}
  targets(head){for(const c of this.ch){for(let i=0;i<c.n;i++){const [x,y]=c.pts[i];c.T[i]=head(x,y,c.z||0,c.layer)}
      const g=c.follow==null?0.75:c.follow,rx=c.T[0][0]-c.pts[0][0],ry=c.T[0][1]-c.pts[0][1];
      for(let i=0;i<c.n;i++){c.S[i][0]=c.T[i][0]*(1-g)+(c.pts[i][0]+rx)*g;c.S[i][1]=c.T[i][1]*(1-g)+(c.pts[i][1]+ry)*g}}}
  step(dt,head,ext){this.targets(head);this.acc+=Math.min(dt,0.05);const h=1/120;
    while(this.acc>=h){this.acc-=h;for(const c of this.ch){const k=c.k||0.06,damp=c.damp||0.9;
      c.P[0][0]=c.S[0][0];c.P[0][1]=c.S[0][1];c.Q[0][0]=c.P[0][0];c.Q[0][1]=c.P[0][1];
      for(let i=1;i<c.n;i++){const p=c.P[i],q=c.Q[i];const vx=(p[0]-q[0])*damp,vy=(p[1]-q[1])*damp;q[0]=p[0];q[1]=p[1];
        const t=i/(c.n-1);const kk=k*(1-0.5*t);
        p[0]+=vx+(c.S[i][0]-p[0])*kk+(ext?ext[0]*t*(c.mass||1)*h*h:0);p[1]+=vy+(c.S[i][1]-p[1])*kk+(ext?ext[1]*t*(c.mass||1)*h*h:0)}
      for(let it=0;it<4;it++)for(let i=1;i<c.n;i++){const a=c.P[i-1],b=c.P[i];const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1e-6;const e=(d-c.len[i-1])/d;
        if(i===1){b[0]-=dx*e;b[1]-=dy*e}else{a[0]+=dx*e*0.5;a[1]+=dy*e*0.5;b[0]-=dx*e*0.5;b[1]-=dy*e*0.5}}
      // limit bend: angle between sim segment and target segment
      for(let i=1;i<c.n;i++){const a=c.P[i-1],b=c.P[i];const ta=c.S[i-1],tb=c.S[i];
        const an=Math.atan2(b[1]-a[1],b[0]-a[0]),at=Math.atan2(tb[1]-ta[1],tb[0]-ta[0]);let da=an-at;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
        const mx=c.maxBend||0.35;if(Math.abs(da)>mx){const na=at+Math.sign(da)*mx,L=c.len[i-1];b[0]=a[0]+Math.cos(na)*L;b[1]=a[1]+Math.sin(na)*L}}}}}
  // skin binding for a rest point, cached
  bind(layer,x,y){const key=layer+'|'+Math.round(x*4)+','+Math.round(y*4);let b=this.cache[key];if(b)return b;
    const cand=[];for(let ci=0;ci<this.ch.length;ci++){const c=this.ch[ci];if(c.layer!==layer)continue;
      for(let i=1;i<c.n;i++){const A=c.pts[i-1],B=c.pts[i];const ex=B[0]-A[0],ey=B[1]-A[1],L2=ex*ex+ey*ey;let t=((x-A[0])*ex+(y-A[1])*ey)/L2;t=Math.max(0,Math.min(1,t));
        const px=A[0]+ex*t,py=A[1]+ey*t;const d=Math.hypot(x-px,y-py);if(d<c.r)cand.push({ci,i,t,d,r:c.r})}}
    if(!cand.length){b=this.cache[key]={none:1};return b}
    cand.sort((p,q)=>p.d-q.d);const use=cand.slice(0,3);let ws=0;for(const u of use){u.w=Math.pow(1-u.d/u.r,2)+1e-4;ws+=u.w}
    // influence: fades in from root and fades out to chain radius edge
    let inf=0;for(const u of use){const c=this.ch[u.ci];const along=(u.i-1+u.t)/(c.n-1);inf+=u.w/ws*Math.min(1,along/ (c.rootFade||0.12))}
    inf*=Math.min(1,(1-use[0].d/use[0].r)*2.5);
    b=this.cache[key]={use:use.map(u=>({ci:u.ci,i:u.i,w:u.w/ws})),inf};return b}
  apply(layer,x,y,X,Y){const b=this.bind(layer,x,y);if(b.none||b.inf<=0)return [X,Y];let ox=0,oy=0;
    for(const u of b.use){const c=this.ch[u.ci];const A0=c.T[u.i-1],B0=c.T[u.i],A=c.P[u.i-1],B=c.P[u.i];
      const a0=Math.atan2(B0[1]-A0[1],B0[0]-A0[0]),a1=Math.atan2(B[1]-A[1],B[0]-A[0]);const da=a1-a0,cs=Math.cos(da),sn=Math.sin(da);
      const rx=X-A0[0],ry=Y-A0[1];const nx=A[0]+rx*cs-ry*sn,ny=A[1]+rx*sn+ry*cs;ox+=(nx-X)*u.w;oy+=(ny-Y)*u.w}
    return [X+ox*b.inf,Y+oy*b.inf]}
}
R.Chains=Chains;window.XKRig25=R;
})();
