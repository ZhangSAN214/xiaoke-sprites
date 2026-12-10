// XKLive — Live2D-style mesh deformation, rendered hi-res then snapped back to a pixel grid with a locked palette.
(function(){
const L={};
function img(src){return new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=src})}
// draw textured triangle (affine) with clipping
function tri(g,im,s0,s1,s2,d0,d1,d2){
  g.save();g.beginPath();
  // expand slightly to avoid seams
  const cx=(d0[0]+d1[0]+d2[0])/3,cy=(d0[1]+d1[1]+d2[1])/3,e=0.6;
  const ex=p=>{const dx=p[0]-cx,dy=p[1]-cy,l=Math.hypot(dx,dy)||1;return[p[0]+dx/l*e,p[1]+dy/l*e]};
  const a=ex(d0),b=ex(d1),c=ex(d2);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.closePath();g.clip();
  const [x0,y0]=s0,[x1,y1]=s1,[x2,y2]=s2,[u0,v0]=d0,[u1,v1]=d1,[u2,v2]=d2;
  const den=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(Math.abs(den)<1e-6){g.restore();return}
  const A=((u1-u0)*(y2-y0)-(u2-u0)*(y1-y0))/den,B=((u2-u0)*(x1-x0)-(u1-u0)*(x2-x0))/den;
  const C=((v1-v0)*(y2-y0)-(v2-v0)*(y1-y0))/den,D=((v2-v0)*(x1-x0)-(v1-v0)*(x2-x0))/den;
  g.setTransform(A,C,B,D,u0-A*x0-B*y0,v0-C*x0-D*y0);g.drawImage(im,0,0);g.restore()}
function sampleF(F,x,y){const g=F.n,cx=Math.max(0,Math.min(g-1.001,x/626*(g-1))),cy=Math.max(0,Math.min(g-1.001,y/626*(g-1)));const i=Math.floor(cx),j=Math.floor(cy),u=cx-i,v=cy-j,d=F.d;
  const at=(ii,jj,k)=>d[(jj*g+ii)*2+k];const r=[0,0];for(let k=0;k<2;k++)r[k]=at(i,j,k)*(1-u)*(1-v)+at(i+1,j,k)*u*(1-v)+at(i,j+1,k)*(1-u)*v+at(i+1,j+1,k)*u*v;return r}
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function makeMasks(W,H,cell){const out=[];for(let lv=0;lv<=16;lv++){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#000';
  for(let y=0,yi=0;y<H;y+=cell,yi++)for(let x=0,xi=0;x<W;x+=cell,xi++){if(BAYER[(yi&3)*4+(xi&3)]<lv)g.fillRect(x,y,cell,cell)}out.push(c)}return out}
class Live{
  // def:{W,H (hi-res), pw,ph (pixel res), layers:[{name,src|img,x,y,(pos in hi-res),depth,grid:[nx,ny],turn:{cx,cy,rx,ry}, bend:{root:[x,y],len,dir}, states:{name:img}, iris:{...}}], palette:[[r,g,b]...]}
  constructor(canvas,def){this.cv=canvas;this.def=def;this.hi=document.createElement('canvas');this.hi.width=def.W;this.hi.height=def.H;this.hg=this.hi.getContext('2d');
    this.lo=document.createElement('canvas');this.lo.width=def.pw;this.lo.height=def.ph;this.lg=this.lo.getContext('2d',{willReadFrequently:true});
    canvas.width=def.pw;canvas.height=def.ph;this.g=canvas.getContext('2d');
    this.p={angleX:0,angleY:0,bodyX:0,breath:0,eyeL:1,eyeR:1,eyeX:0,eyeY:0,mouth:0,mouthForm:0,brow:0,cheek:0};this.t={...this.p};
    this.state={eyes:'open',mouth:'closed'};this.phys={};this.time=0;this.blinkAt=2;this.blinkT=-1;this.talkUntil=0;
    this.buildLUT();this.loop=this.loop.bind(this);this.last=performance.now();requestAnimationFrame(this.loop)}
  buildLUT(){const P=this.def.palette;this.P=P;const lut=new Uint8Array(32768);for(let r=0;r<32;r++)for(let g=0;g<32;g++)for(let b=0;b<32;b++){let best=0,bd=1e9;const R=r*8+4,G=g*8+4,B=b*8+4;for(let i=0;i<P.length;i++){const d=(P[i][0]-R)**2*2+(P[i][1]-G)**2*3+(P[i][2]-B)**2;if(d<bd){bd=d;best=i}}lut[(r<<10)|(g<<5)|b]=best}this.lut=lut}
  set(k,v){this.t[k]=v}
  shake(a){this.shakeT=this.time;this.shakeA=a||1}
  nudge(x,y,r){const I=this.imp||(this.imp={x:0,y:0,r:0,vx:0,vy:0,vr:0});I.vx+=x;I.vy+=y;I.vr+=(r||0)}
  setState(s){Object.assign(this.state,s)}
  say(ms){this.talkUntil=performance.now()+ms}
  meshOf(L){const [nx,ny]=L.grid||[6,6];const w=L.img.width,h=L.img.height;const pts=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)pts.push([i/nx*w,j/ny*h]);return{nx,ny,pts}}
  headPos(L,x,y){const D=this.def,H=D.head25,p=this.p;let X=x,Y=y;
    if(L.breath){const k=Math.max(0,(L.breath.y1-Y)/(L.breath.y1-L.breath.y0));Y-=p.breath*L.breath.amt*k;X+=p.bodyX*L.breath.sway*k}
    if(L.h25){const Z=L.h25;const hz=XKRig25.headZ(H,x,y,0);let z;if(Z.mode==='back'){let t=(y-(Z.b0||180))/((Z.b1||330)-(Z.b0||180));t=Math.max(0,Math.min(1,t));t=t*t*(3-2*t);z=Math.max(hz*0.85,H.c*(Z.min||.45))+(Z.top||12)-t*(Z.off||60)}else z=Z.mode==='hair'?Math.max(hz,H.c*Z.min)+Z.off:hz+Z.off;
      let w;{let t=(Z.y1-y)/(Z.y1-Z.y0);t=Math.max(0,Math.min(1,t));t=t*t*(3-2*t);w=Z.wmin+(1-Z.wmin)*t}if(Z.mask){const [mx0,mx1,fe,amt]=Z.mask;w*=Math.max(0,Math.min(1,(x-mx0)/fe,(mx1-x)/fe))*amt}
      const sd=p.angleX<0?'L':'R';const yaw=p.angleX*((this.def.poseSides&&this.def.poseSides[sd])?H.yawRes:H.yawMax),pitch=-p.angleY*H.pitchMax;const r=XKRig25.project(H,X,Y,z,yaw,pitch,w);
      const roll=(p.roll||0)+p.angleX*H.rollK;if(roll){const c=Math.cos(roll*w),s2=Math.sin(roll*w),dx=r[0]-H.cx,dy=r[1]-H.py;r[0]=H.cx+dx*c-dy*s2;r[1]=H.py+dx*s2+dy*c}
      X=r[0]+p.bodyX*H.follow*w;Y=r[1]}
    return [X,Y]}
  deform(L,x,y,mo){// x,y in hi-res space (layer placed). returns deformed point
    const p=this.p;let X=x,Y=y;
    if(this.def.head25){let mx=x,my=y;if(mo){for(const [F,a] of mo){if(!a)continue;const d=sampleF(F,x,y);mx+=d[0]*a;my+=d[1]*a}}
      let r=this.headPos(L,mx,my);if(this.chains&&L.chain)r=this.chains.apply(L.name,x,y,r[0],r[1]);return r}
    // body sway / breath
    if(L.breath){const k=Math.max(0,(L.breath.y1-Y)/(L.breath.y1-L.breath.y0));Y-=p.breath*L.breath.amt*k;X+=p.bodyX*L.breath.sway*k}
    if(L.kf&&this.def.kf){const K=this.def.kf,w=L.kf;const fx=x,fy=y;
      const add=(F,a)=>{if(!F||a<=0)return;const g=F.n,cx=Math.max(0,Math.min(g-1.001,fx/K.W*(g-1))),cy=Math.max(0,Math.min(g-1.001,fy/K.H*(g-1)));const i=Math.floor(cx),j=Math.floor(cy),u=cx-i,v=cy-j;const d=F.d;
        const at=(ii,jj,k)=>d[(jj*g+ii)*2+k];for(let k=0;k<2;k++){const val=at(i,j,k)*(1-u)*(1-v)+at(i+1,j,k)*u*(1-v)+at(i,j+1,k)*(1-u)*v+at(i+1,j+1,k)*u*v;if(k)Y+=val*a*w;else X+=val*a*w}};
      add(K.up,-p.angleY);add(K.down,p.angleY);add(K.left,-p.angleX);add(K.right,p.angleX)}
    if(L.turn){const T=L.turn,d=L.depth||0;let wy=1;if(T.y1){wy=Math.max(0,Math.min(1,(T.y1-Y)/(T.y1-T.y0)));wy=wy*wy*(3-2*wy)}
      const K=this.def.kf||{};const ax=(L.kf&&K.left?0.04:0.16)*p.angleX*wy,ay=(L.kf&&K.up?0.02:0.10)*p.angleY*wy;const X0=X,Y0=Y;
      const u=(X-T.cx)/T.rx,cu=Math.sqrt(Math.max(0,1-u*u));X=X+T.rx*(Math.sin(ax)*cu-(1-Math.cos(ax))*u)+p.angleX*d*T.rx*0.06*wy;
      const v=(Y-T.cy)/T.ry,cv=Math.sqrt(Math.max(0,1-v*v));Y=Y+T.ry*(Math.sin(ay)*cv-(1-Math.cos(ay))*v)+p.angleY*d*T.ry*0.04*wy;
      // neck follow: head rotates slightly with angleX (roll)
      const ro=(p.angleX*-0.015+(p.roll||0))*wy,c=Math.cos(ro),s=Math.sin(ro);const dx=X-T.px,dy=Y-T.py;X=T.px+dx*c-dy*s;Y=T.py+dx*s+dy*c;
      X+=p.bodyX*(T.follow||1)*2.5;if(wy<1){X=X0+(X-X0)*(0.25+0.75*wy);Y=Y0+(Y-Y0)*(0.25+0.75*wy)}}
    if(L.bend){const B=L.bend,ph=this.phys[L.name]||{a:0};const dy=Y-B.root[1];if(dy>0){const t=Math.min(1,dy/B.len);const a=ph.a*Math.pow(t,1.4);const dx=X-B.root[0];
      // rotate the point around root by angle proportional to t (progressive bend)
      const c=Math.cos(a),s=Math.sin(a);X=B.root[0]+dx*c-dy*s;Y=B.root[1]+dx*s+dy*c}}
    if(L.bends){const x0=x,y0=y;for(let i=0;i<L.bends.length;i++){const B=L.bends[i];const ph=this.phys[L.name+i]||{a:0};const fe=B.fe||24;
        let w=Math.min(1,Math.max(0,(x0-B.x0)/fe))*Math.min(1,Math.max(0,(B.x1-x0)/fe));if(w<=0)continue;
        const dy=Y-B.root[1];if(dy<=0)continue;const t=Math.min(1,dy/B.len);const a=ph.a*Math.pow(t,1.5)*w;const dx=X-B.root[0];const c=Math.cos(a),s2=Math.sin(a);
        X=B.root[0]+dx*c-dy*s2;Y=B.root[1]+dx*s2+dy*c}}
    return[X,Y]}
  loop(now){const dt=Math.min(.05,(now-this.last)/1000);this.last=now;this.time+=dt;const p=this.p,t=this.t;
    // smooth params toward targets
    for(const k in t){p[k]+=(t[k]-p[k])*Math.min(1,dt*(k.startsWith('eye')?18:7))}
    const I=this.imp||(this.imp={x:0,y:0,r:0,vx:0,vy:0,vr:0});I.vx+=(-I.x*90-I.vx*11)*dt;I.vy+=(-I.y*90-I.vy*11)*dt;I.vr+=(-I.r*90-I.vr*11)*dt;I.x+=I.vx*dt;I.y+=I.vy*dt;I.r+=I.vr*dt;
    if(this.shakeT!=null){const t=this.time-this.shakeT;if(t>1.3)this.shakeT=null;else{I.x+=Math.sin(t*Math.PI*2*2.6)*Math.exp(-t*2.6)*0.075*(this.shakeA||1)*dt*60;}}
    p.angleX+=I.x;p.angleY+=I.y;p.roll=I.r;p.breath=(Math.sin(this.time*2.1)+1)/2;for(const k of ['angleX','angleY','bodyX','eyeX','eyeY']){if(p[k]>1)p[k]=1;if(p[k]<-1)p[k]=-1}
    // idle drift
    if(!this.hold){t.angleX=Math.sin(this.time*.37)*.25+Math.sin(this.time*.91)*.08+(this.look?this.look[0]*.6:0);t.angleY=Math.sin(this.time*.29)*.15+(this.look?this.look[1]*.5:0);t.bodyX=Math.sin(this.time*.33)*.3}
    if(this.look){t.eyeX=this.look[0];t.eyeY=this.look[1]}
    // physics for bend layers: pendulum driven by head motion
    if(this.def.chains&&!this.chains){this.chains=new XKRig25.Chains(this.def.head25,this.def.chains);this._lmap={};for(const L of this.def.layers)this._lmap[L.name]=L}
    if(this.chains){const self=this;const hv=(p.angleX-(this._pax??p.angleX))/Math.max(dt,1e-3),bv=(p.bodyX-(this._pbx??p.bodyX))/Math.max(dt,1e-3),vv=(p.angleY-(this._pay??p.angleY))/Math.max(dt,1e-3);this._pax=p.angleX;this._pbx=p.bodyX;this._pay=p.angleY;
      const G=this.def.hairGain||5000;this.chains.step(dt,(x,y,z,ln)=>self.headPos(self._lmap[ln],x,y),[-(hv*G+bv*G*0.6)+(this.kick||0)*9000,-vv*G*0.3])}
    const bl=[];for(const L of this.def.layers){if(L.bend)bl.push([L.name,L.bend]);if(L.bends)L.bends.forEach((B,i)=>bl.push([L.name+i,B]))}
    for(const [nm,BB] of bl){const L={bend:BB};const ph=this.phys[nm]||(this.phys[nm]={a:0,v:0,prev:p.angleX,pb:p.bodyX});
      const drive=-(p.angleX-ph.prev)/Math.max(dt,1e-3)*(L.bend.k||0.06)-(p.bodyX-ph.pb)/Math.max(dt,1e-3)*0.04+(this.kick||0)*(L.bend.kick||1);ph.prev=p.angleX;ph.pb=p.bodyX;
      const sway=Math.sin(this.time*(L.bend.f||1.3)+(L.bend.ph||0))*(L.bend.amp||.03);
      ph.v+=(-(ph.a-sway)*34-ph.v*6+drive*3)*dt;ph.a+=ph.v*dt;ph.a=Math.max(-.13,Math.min(.13,ph.a))}
    // blink
    if(this.blinkT<0&&this.time>this.blinkAt){this.blinkT=0}
    if(this.blinkT>=0){this.blinkT+=dt;if(this.blinkT>.16){this.blinkT=-1;this.blinkAt=this.time+2+Math.random()*3.5}}
    this.kick=0;this.render(now);if(this.imp){p.angleX-=this.imp.x;p.angleY-=this.imp.y}requestAnimationFrame(this.loop)}
  pick(L){if(!L.states)return L.img;let s=L.slot==='eyes'?this.state.eyes:this.state.mouth;
    if(L.slot==='eyes'&&s==='open'){if(this.p.eyeX<-.35&&L.states.openL)s='openL';else if(this.p.eyeX>.35&&L.states.openR)s='openR'}
    if(L.slot==='eyes'&&this.blinkT>=0&&/^open/.test(s))s=this.blinkT<.045||this.blinkT>.115?'half':'closed';
    if(L.slot==='mouth'&&performance.now()<this.talkUntil){s=['a','small','closed','a','small','closed'][Math.floor(performance.now()/95)%6]}
    return L.states[s]||L.states.default||null}
  drawMesh(g,L,im,ox,oy,mo,meshKey){const m=L[meshKey]||(L[meshKey]=this.meshOf({img:im,grid:L.grid}));const nx=m.nx,ny=m.ny;
    const dp=m.pts.map(([x,y])=>this.deform(L,x+ox,y+oy,mo));
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;
      const sa=m.pts[a],sb=m.pts[b],sc=m.pts[c],sd=m.pts[d];
      tri(g,im,sa,sb,sc,dp[a],dp[b],dp[c]);tri(g,im,sb,sd,sc,dp[b],dp[d],dp[c])}}
  render(now){const g=this.hg,D=this.def;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,D.W,D.H);g.imageSmoothingEnabled=true;
    const p=this.p;let pw=null;
    if(D.poseW){const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};pw={L:sm(-p.angleX*D.poseW),R:sm(p.angleX*D.poseW)};
      if(!this.masks)this.masks=makeMasks(D.W,D.H,Math.round(D.W/D.pw));if(!this.lc){this.lc=document.createElement('canvas');this.lc.width=D.W;this.lc.height=D.H;this.lg2=this.lc.getContext('2d')}}
    const active=pw?(pw.L>0?'L':(pw.R>0?'R':null)):null,aw=active?pw[active]:0;const tw=(()=>{let t=(aw-(D.poseBand?D.poseBand[0]:.38))/((D.poseBand?D.poseBand[1]:.62)-(D.poseBand?D.poseBand[0]:.38));t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)})();const lv=Math.round(tw*16);
    const masked=(draw,level,inv)=>{const lg=this.lg2;lg.setTransform(1,0,0,1,0,0);lg.globalCompositeOperation='source-over';lg.clearRect(0,0,D.W,D.H);draw(lg);
      lg.globalCompositeOperation=inv?'destination-out':'destination-in';lg.drawImage(this.masks[level],0,0);lg.globalCompositeOperation='source-over';g.drawImage(this.lc,0,0)};
    for(const L of D.layers){const im=this.pick(L);if(!im)continue;
      let ox=L.x,oy=L.y;
      if(L.iris){ox+=this.p.eyeX*L.iris[0];oy+=this.p.eyeY*L.iris[1]}
      const mf=(active&&L.morph&&L.morph[active])?L.morph[active]:null;
      const moN=mf?[[mf.fwd,aw*(mf.s||1)]]:null;
      const pose=(active&&L.poses&&L.poses[active])?L.poses[active]:null;
      if(pose&&lv>0){const pim=pose.img;
        if(lv<16)masked(lg=>this.drawMesh(lg,L,im,ox,oy,moN,'_mesh'),lv,true);
        masked(lg=>this.drawMesh(lg,L,pim,pose.x,pose.y,[[pose.inv,(1-aw)]],'_mesh_'+active),lv,false)}
      else if(L.maskWith&&active&&lv>0){if(lv<16)masked(lg=>this.drawMesh(lg,L,im,ox,oy,moN,'_mesh'),lv,true)}
      else this.drawMesh(g,L,im,ox,oy,moN,'_mesh')}
    // pixel snap: downsample + palette
    const lg=this.lg;lg.clearRect(0,0,D.pw,D.ph);lg.imageSmoothingEnabled=!!D.smooth;lg.drawImage(this.hi,0,0,D.pw,D.ph);
    const id=lg.getImageData(0,0,D.pw,D.ph),d=id.data,P=this.P,lut=this.lut;
    for(let i=0;i<d.length;i+=4){if(d[i+3]<128){d[i+3]=0;continue}const r=d[i],gg=d[i+1],b=d[i+2];const k=lut[((r>>3)<<10)|((gg>>3)<<5)|(b>>3)];d[i]=P[k][0];d[i+1]=P[k][1];d[i+2]=P[k][2];d[i+3]=255}
    this.g.putImageData(id,0,0)}
}
L.load=async function(canvas,def){const J=async u=>(await fetch(u)).json();for(const ly of def.layers){if(ly.poses){for(const k in ly.poses){const P=ly.poses[k];if(P.src&&!P.img)P.img=await img(P.src);if(typeof P.inv==='string')P.inv=await J(P.inv)}}if(ly.morph){for(const k in ly.morph){const M=ly.morph[k];if(typeof M.fwd==='string')M.fwd=await J(M.fwd)}}if(ly.src&&!ly.img)ly.img=await img(ly.src);if(ly.states){for(const k in ly.states){if(typeof ly.states[k]==='string')ly.states[k]=await img(ly.states[k])}}}return new Live(canvas,def)};
L.Live=Live;L.img=img;window.XKLive=L;
})();
