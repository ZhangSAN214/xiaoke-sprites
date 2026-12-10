// XKRig — pixel cut-out rig engine. Parts are small RGBA bitmaps; joints rotate with nearest sampling at native resolution
// so the result stays crisp pixel art. Pose/timeline driven, with spring hair, breathing, blinking and gaze.
(function(){
const R={};
function loadImg(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src})}
function toData(img,x,y,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(img,x,y,w,h,0,0,w,h);return g.getImageData(0,0,w,h)}
// rotate+blit a part (ImageData) onto target ImageData; pivot (px,py) in part coords lands at (tx,ty); angle rad; sx,sy scale
function blit(dst,src,px,py,tx,ty,ang,sx,sy,alpha,tint,bend,bendL){bend=bend||0;bendL=bendL||40;
  const W=dst.width,H=dst.height,d=dst.data,s=src.data,sw=src.width,sh=src.height;
  const c=Math.cos(ang),n=Math.sin(ang);
  // bounds of transformed rect
  const corners=[[0,0],[sw,0],[0,sh],[sw,sh]].map(([x,y])=>{x=(x-px)*sx;y=(y-py)*sy;return[tx+x*c-y*n,ty+x*n+y*c]});
  const pad=Math.ceil(Math.abs(bend)*sh*sh/bendL)+2;let x0=Math.floor(Math.min(...corners.map(p=>p[0])))-1-pad,x1=Math.ceil(Math.max(...corners.map(p=>p[0])))+1+pad;
  let y0=Math.floor(Math.min(...corners.map(p=>p[1])))-1,y1=Math.ceil(Math.max(...corners.map(p=>p[1])))+1;
  x0=Math.max(0,x0);y0=Math.max(0,y0);x1=Math.min(W,x1);y1=Math.min(H,y1);
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
    const dx=x+.5-tx,dy=y+.5-ty;
    let lx=(dx*c+dy*n)/sx,ly=(-dx*n+dy*c)/sy;if(bend&&ly>0)lx-=bend*ly*ly/bendL;const ux=lx+px,uy=ly+py;
    const ix=Math.floor(ux),iy=Math.floor(uy);
    if(ix<0||iy<0||ix>=sw||iy>=sh)continue;
    const si=(iy*sw+ix)*4;const a=s[si+3]*(alpha==null?1:alpha);if(a<8)continue;
    const di=(y*W+x)*4;let r=s[si],g=s[si+1],b=s[si+2];
    if(tint){r=r*(1-tint[3])+tint[0]*tint[3];g=g*(1-tint[3])+tint[1]*tint[3];b=b*(1-tint[3])+tint[2]*tint[3]}
    if(a>=250){d[di]=r;d[di+1]=g;d[di+2]=b;d[di+3]=255}
    else{const k=a/255;d[di]=d[di]*(1-k)+r*k;d[di+1]=d[di+1]*(1-k)+g*k;d[di+2]=d[di+2]*(1-k)+b*k;d[di+3]=Math.max(d[di+3],a)}
  }
}
const lerp=(a,b,t)=>a+(b-a)*t;
const ease={linear:t=>t,inOut:t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,out:t=>1-Math.pow(1-t,3),in:t=>t*t*t,back:t=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)},bounce:t=>{const n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d)return n*(t-=1.5/d)*t+.75;if(t<2.5/d)return n*(t-=2.25/d)*t+.9375;return n*(t-=2.625/d)*t+.984375}};

class Rig{
  // def: {w,h,sheet(url),parts:{name:{x,y,w,h,pivot:[px,py]}}, bones:[{name,part,parent,at:[x,y] (in parent part coords or canvas for root),z,spring?}], faces:{slot:{state:partName}}}
  constructor(canvas,def,sheet){
    this.cv=canvas;this.def=def;this.g=canvas.getContext('2d');canvas.width=def.w;canvas.height=def.h;
    this.parts={};for(const k in def.parts){const p=def.parts[k];this.parts[k]={img:toData(sheet,p.x,p.y,p.size[0],p.size[1]),off:p.off}}
    this.bones=def.bones;this.byName={};this.bones.forEach(b=>this.byName[b.name]=b);
    this.pose={};this.target={};this.spring={};this.face=Object.assign({},def.faceDefault||{});this.gaze=[0,0];this.gazeT=[0,0];
    this.tl=null;this.t0=0;this.blinkAt=performance.now()+2000;this.blinkPhase=0;this.breath=0;this.talk=0;this.talkUntil=0;this.mood='neutral';
    this.listeners=[];this._loop=this._loop.bind(this);requestAnimationFrame(this._loop);
  }
  angle(n){return (this.pose[n]&&this.pose[n].r)||0}
  // play a timeline: [{t:seconds, ease, pose:{bone:{r(deg),x,y,sx,sy}}, face:{eyes,mouth,brow,blush}, gaze:[x,y], say:"..."}]
  play(tl,opts={}){this.tl={keys:tl.slice().sort((a,b)=>a.t-b.t),loop:!!opts.loop,from:JSON.parse(JSON.stringify(this.pose))};this.t0=performance.now();this._fired=new Set()}
  setFace(f){Object.assign(this.face,f)}
  lookAt(x,y){this.gazeT=[Math.max(-1,Math.min(1,x)),Math.max(-1,Math.min(1,y))]}
  say(ms){this.talkUntil=performance.now()+ms}
  on(f){this.listeners.push(f)}
  _sample(now){
    const tl=this.tl;if(!tl)return;let t=(now-this.t0)/1000;const keys=tl.keys;const end=keys[keys.length-1].t;
    if(t>end){if(tl.loop){this.t0=now;this._fired=new Set();t=0}else{keys.forEach((k,i)=>{if(!this._fired.has(i)){this._fired.add(i);if(k.face)this.setFace(k.face);if(k.gaze)this.lookAt(k.gaze[0],k.gaze[1]);if(k.say)this.say(k.say*1000||1200);if(k.mood)this.mood=k.mood}});this._applyKey(keys[keys.length-1],1,keys[keys.length-1]);this.tl=null;this.listeners.forEach(f=>f('end'));return}}
    // face/gaze/say events fire when passed
    keys.forEach((k,i)=>{if(k.t<=t&&!this._fired.has(i)){this._fired.add(i);if(k.face)this.setFace(k.face);if(k.gaze)this.lookAt(k.gaze[0],k.gaze[1]);if(k.say)this.say(k.say*1000||1200);if(k.mood)this.mood=k.mood}});
    // per-bone interpolation between surrounding keys that mention that bone
    const names=new Set();keys.forEach(k=>k.pose&&Object.keys(k.pose).forEach(n=>names.add(n)));
    names.forEach(n=>{let prev=null,next=null;for(const k of keys){if(!k.pose||!k.pose[n])continue;if(k.t<=t)prev=k;else{next=k;break}}
      const base=tl.from[n]||{r:0,x:0,y:0,sx:1,sy:1};const P=prev?prev.pose[n]:base;const pt=prev?prev.t:0;
      if(!next){this.pose[n]=Object.assign({r:0,x:0,y:0,sx:1,sy:1},P);return}
      const e=ease[next.ease||'inOut']||ease.inOut;const u=e((t-pt)/(next.t-pt||1));const N=next.pose[n];const o={};
      ['r','x','y','sx','sy'].forEach(q=>{const d=q[0]=='s'?1:0;o[q]=lerp(P[q]==null?d:P[q],N[q]==null?d:N[q],u)});this.pose[n]=o});
  }
  _applyKey(k){if(k.pose)for(const n in k.pose)this.pose[n]=Object.assign({r:0,x:0,y:0,sx:1,sy:1},k.pose[n])}
  _loop(now){
    const dt=Math.min(.05,(now-(this._last||now))/1000);this._last=now;
    this._sample(now);
    // gaze smoothing, idle saccades
    if(!this.tl&&!(this._userGaze&&now-this._userGaze<2500)&&Math.random()<dt*.25)this.gazeT=[(Math.random()-.5)*.8,(Math.random()-.5)*.4];
    this.gaze[0]+= (this.gazeT[0]-this.gaze[0])*Math.min(1,dt*12);this.gaze[1]+=(this.gazeT[1]-this.gaze[1])*Math.min(1,dt*12);
    // blink
    if(now>this.blinkAt){this.blinkPhase=1;this.blinkAt=now+2200+Math.random()*3500;if(Math.random()<.18)this._double=now+260}
    if(this._double&&now>this._double){this.blinkPhase=1;this._double=0}
    this.breath+=dt;this.draw(now,dt);
    requestAnimationFrame(this._loop);
  }
  worldOf(name){return this._world[name]}
  draw(now,dt){
    const D=this.def,img=this.g.createImageData(D.w,D.h);const world={};this._world=world;const order=[];
    const br=Math.sin(this.breath*2.2)*.5+.5;
    for(const b of this.bones){
      const P=this.pose[b.name]||{};const r=((P.r||0))*Math.PI/180;
      const par=b.parent?world[b.parent]:null;let x,y,a;
      if(par){const pb=this.byName[b.parent];const lx=b.joint[0]-pb.joint[0],ly=b.joint[1]-pb.joint[1];const c=Math.cos(par.a),s=Math.sin(par.a);x=par.x+lx*c-ly*s;y=par.y+lx*s+ly*c;a=par.a+r}
      else{x=b.joint[0];y=b.joint[1];a=r}
      x+=P.x||0;y+=(P.y||0)-(b.breath?br*b.breath:0);
      let bend=0;
      if(b.spring){const st=this.spring[b.name]||(this.spring[b.name]={a:a,v:0,pa:a});const k=b.spring.k||40,dm=b.spring.d||6;
        const sway=Math.sin(now/1000*(b.spring.f||1.2)+(b.spring.ph||0))*(b.spring.amp||.02);
        const f=-k*(st.a-(a+sway))-dm*st.v;st.v+=f*dt;st.a+=st.v*dt;bend=(st.a-a)*(b.spring.bend||1);a=a+(st.a-a)*(b.spring.rigid||.3)}
      world[b.name]={x,y,a,sx:P.sx==null?1:P.sx,sy:P.sy==null?1:P.sy,bend};order.push(b)}
    order.sort((p,q)=>(p.z||0)-(q.z||0));
    for(const b of order){const w=world[b.name];let pn=b.part;
      if(b.face){pn=this._facePart(b.face,now)}
      if(b.toggle&&!this.face[b.toggle])continue;
      if(!pn)continue;const p=this.parts[pn];if(!p)continue;
      let tx=w.x,ty=w.y;const pv=[b.joint[0]-p.off[0],b.joint[1]-p.off[1]];
      if(b.gaze){const gx=Math.round(this.gaze[0]*b.gaze[0]),gy=Math.round(this.gaze[1]*b.gaze[1]);tx+=gx*Math.cos(w.a)-gy*Math.sin(w.a);ty+=gx*Math.sin(w.a)+gy*Math.cos(w.a)}
      blit(img,p.img,pv[0],pv[1],tx,ty,w.a,w.sx,w.sy,null,null,w.bend,b.bendL||60)}
    this.g.putImageData(img,0,0);if(this.onDraw)this.onDraw(this.g,world);
  }
  _facePart(slot,now){
    const F=this.def.faces[slot];if(!F)return null;let st=this.face[slot]||'default';
    if(slot==='eyes'&&this.blinkPhase>0){this.blinkPhase-=1/5;const bp=this.blinkPhase;
      if(st==='open'||st==='default'||st==='wide'||st==='side'){st=bp>.6||bp<.2?'half':'closed'}}
    if(slot==='eyes'&&st==='open'&&this.def.gazeParts){const dx=Math.round(this.gaze[0]*2),dy=Math.round(this.gaze[1]*1.4);const k='gaze_'+dx+'_'+dy;if(this.parts[k])return k}
    if(slot==='mouth'&&performance.now()<this.talkUntil&&this.face.mouth!=='pout'){const ph=Math.floor(now/110)%4;st=['a','o','closed','a'][ph]}
    return F[st]||F.default||null}
}
R.Rig=Rig;R.load=loadImg;R.ease=ease;
window.XKRig=R;
})();
