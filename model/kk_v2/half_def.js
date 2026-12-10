window.HALF_DEF=function(base,meta,pal,kf){
  const T={cx:314,cy:290,rx:150,ry:175,px:314,py:465,y0:405,y1:475,follow:1};
  const Tb={...T,y0:330,y1:640};
  const BR={y0:120,y1:640,amt:2.5,sway:3};
  const st=(n)=>base+'c_'+n+'.png';
  return {W:627,H:627,pw:209,ph:209,palette:pal,kf:kf?{W:627,H:627,...kf}:null,layers:[
    {name:'back',src:st('back'),x:meta.back[0],y:meta.back[1],grid:[8,12],depth:-0.25,turn:Tb,breath:BR,kf:.75,
      bends:[{x0:-200,x1:300,fe:40,root:[210,210],len:420,k:.07,f:1.1,ph:0,amp:.006},{x0:328,x1:900,fe:40,root:[420,210],len:420,k:.07,f:1.2,ph:1.7,amp:.012}]},
    {name:'body',src:st('body'),x:meta.body[0],y:meta.body[1],grid:[6,4],breath:{y0:406,y1:640,amt:3.5,sway:4}},
    {name:'face',src:st('face'),x:meta.face[0],y:meta.face[1],grid:[10,11],depth:0,turn:T,breath:BR,kf:1},
    {name:'eyes',slot:'eyes',x:meta.eyes[0],y:meta.eyes[1],grid:[8,4],depth:0.12,turn:T,breath:BR,kf:1,
      states:{open:st('eyes_open'),openL:st('eyes_openL'),openR:st('eyes_openR'),half:st('eyes_half'),closed:st('eyes_closed'),happy:st('eyes_happy')}},
    {name:'mouth',slot:'mouth',x:meta.mouth[0],y:meta.mouth[1],grid:[3,3],depth:0.1,turn:T,breath:BR,kf:1,
      states:{a:st('mouth_a'),small:st('mouth_small')}},
    {name:'front',src:st('front'),x:meta.front[0],y:meta.front[1],grid:[12,16],depth:0.32,turn:{...T,y0:420,y1:700},breath:BR,kf:1,
      bends:[{x0:-200,x1:212,fe:30,root:[205,160],len:330,k:.09,f:1.4,ph:.5,amp:.014},
             {x0:212,x1:418,fe:30,root:[315,115],len:240,k:.035,f:1.0,ph:2,amp:.006},
             {x0:418,x1:900,fe:30,root:[440,185],len:420,k:.11,f:1.25,ph:3.1,amp:.016}]}
  ]};
};
