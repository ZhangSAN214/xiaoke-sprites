window.HALF_DEF=function(base,meta,pal){
  const H={cx:314,cy:285,a:150,b:178,c:150,z0:40,py:455,noseY:345,nose:14,focal:900,yawMax:0.42,yawRes:0.13,pitchMax:0.28,rollK:-0.04,follow:4};
  const BR={y0:120,y1:640,amt:2.5,sway:3};
  const st=(n)=>base+'c_'+n+'.png';
  const face={mode:'skin',off:0,y0:405,y1:470,wmin:0};
  return {W:627,H:627,pw:209,ph:209,palette:pal,head25:H,hairGain:480,poseW:1.15,poseSides:{L:1,R:1},
    chains:[
      {layer:'front',pts:[[440,185],[445,250],[450,320],[452,390],[452,460],[450,530],[448,600]],r:42,k:.045,damp:.97,mass:1.4,maxBend:.28,rootFade:.15},
      {layer:'front',pts:[[215,140],[192,220],[172,300],[165,370],[192,440],[225,500]],r:60,k:.07,damp:.965,maxBend:.3,rootFade:.2},
      {layer:'front',pts:[[300,95],[300,190],[300,295]],r:75,k:.14,damp:.94,maxBend:.14,rootFade:.35},
      {layer:'front',pts:[[400,200],[410,300],[397,400],[382,490]],r:34,k:.07,damp:.965,maxBend:.3,rootFade:.2},
      {layer:'back',pts:[[200,130],[160,250],[140,380],[120,500],[100,625]],r:95,k:.04,damp:.962,maxBend:.25,rootFade:.25},
      {layer:'back',pts:[[314,110],[311,260],[310,420],[310,625]],r:80,k:.08,damp:.955,maxBend:.18,rootFade:.3},
      {layer:'back',pts:[[430,130],[470,250],[490,380],[510,500],[530,625]],r:95,k:.04,damp:.962,maxBend:.25,rootFade:.25}],
    layers:[
    {name:'back',chain:1,morph:{L:{fwd:base+'pf_front_L_fwd.json',s:.6},R:{fwd:base+'pf_front_R_fwd.json',s:.6}},src:st('back'),x:meta.back[0],y:meta.back[1],grid:[12,16],breath:BR,h25:{mode:'back',off:110,top:10,min:.45,b0:170,b1:340,y0:320,y1:640,wmin:.45}},
    {name:'body',src:st('body'),x:meta.body[0],y:meta.body[1],grid:[12,10],breath:{y0:406,y1:640,amt:3.5,sway:4},h25:{mode:'skin',off:0,y0:385,y1:445,wmin:0,mask:[276,358,22,.7]}},
    {name:'face',morph:{L:{fwd:base+'pf_face_L_fwd.json'},R:{fwd:base+'pf_face_R_fwd.json'}},poses:{L:{src:st('face_L'),x:meta.face_L[0],y:meta.face_L[1],inv:base+'pf_face_L_inv.json'},R:{src:st('face_R'),x:meta.face_R[0],y:meta.face_R[1],inv:base+'pf_face_R_inv.json'}},src:st('face'),x:meta.face[0],y:meta.face[1],grid:[12,13],breath:BR,h25:face},
    {name:'eyes',slot:'eyes',maskWith:'face',morph:{L:{fwd:base+'pf_face_L_fwd.json'},R:{fwd:base+'pf_face_R_fwd.json'}},x:meta.eyes[0],y:meta.eyes[1],grid:[10,5],breath:BR,h25:{...face,off:2},
      states:{open:st('eyes_open'),openL:st('eyes_openL'),openR:st('eyes_openR'),half:st('eyes_half'),closed:st('eyes_closed'),happy:st('eyes_happy')}},
    {name:'mouth',slot:'mouth',maskWith:'face',morph:{L:{fwd:base+'pf_face_L_fwd.json'},R:{fwd:base+'pf_face_R_fwd.json'}},x:meta.mouth[0],y:meta.mouth[1],grid:[4,3],breath:BR,h25:{...face,off:2},states:{a:st('mouth_a'),small:st('mouth_small')}},
    {name:'front',chain:1,morph:{L:{fwd:base+'pf_front_L_fwd.json'},R:{fwd:base+'pf_front_R_fwd.json'}},poses:{L:{src:st('front_L'),x:meta.front_L[0],y:meta.front_L[1],inv:base+'pf_front_L_inv.json'},R:{src:st('front_R'),x:meta.front_R[0],y:meta.front_R[1],inv:base+'pf_front_R_inv.json'}},src:st('front'),x:meta.front[0],y:meta.front[1],grid:[16,20],breath:BR,h25:{mode:'hair',off:42,min:.45,y0:430,y1:660,wmin:.55}}
  ]};
};
