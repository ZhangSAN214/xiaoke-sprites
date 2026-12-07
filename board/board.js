(function(){
const DATA={"kk": {"n": "小克", "role": "当家", "age": 23, "pitch": 1.08, "rate": 1.0, "c": "#D9542B", "model": "主模型", "fw": 107, "n_frames": 20, "acts": [["待机", 0, 4], ["说话", 4, 3], ["收到任务", 7, 3], ["干活", 10, 4], ["交回庆祝", 14, 4], ["思考", 18, 2]]}, "xxk": {"n": "小小克", "role": "私人助理", "age": 16, "pitch": 1.6, "rate": 1.15, "c": "#E8823A", "model": "Sonnet", "fw": 87, "n_frames": 160, "acts": [["待机", 0, 8], ["说话", 8, 8], ["收到任务", 16, 16], ["干活", 32, 8], ["交回庆祝", 40, 16], ["被点一下", 56, 16], ["思考", 72, 8], ["出错被退回", 80, 16], ["打瞌睡", 96, 8], ["扑过来抱抱", 104, 16], ["举牌问早", 120, 16], ["拽袖子撒娇", 136, 16], ["待机2", 152, 8]]}, "hk": {"n": "嗨酷克", "role": "小妹", "age": 18, "pitch": 1.5, "rate": 1.12, "c": "#1D9E75", "model": "Haiku", "fw": 97, "n_frames": 176, "acts": [["待机", 0, 8], ["说话", 8, 8], ["收到任务", 16, 16], ["干活", 32, 8], ["交回庆祝", 40, 16], ["被点一下", 56, 16], ["思考", 72, 8], ["出错被退回", 80, 16], ["打瞌睡", 96, 8], ["被摸头", 104, 16], ["递奶茶", 120, 16], ["戳你就跑", 136, 16], ["抓双马尾卖萌", 152, 16], ["待机2", 168, 8]]}, "sb": {"n": "松饼克", "role": "二姐", "age": 21, "pitch": 1.28, "rate": 1.05, "c": "#BA7517", "model": "Sonnet", "fw": 93, "n_frames": 160, "acts": [["待机", 0, 8], ["说话", 8, 8], ["收到任务", 16, 16], ["干活", 32, 8], ["交回庆祝", 40, 16], ["被点一下", 56, 16], ["思考", 72, 8], ["出错被退回", 80, 16], ["打瞌睡", 96, 8], ["盖毯子", 104, 16], ["递热可可", 120, 16], ["托腮倾听", 136, 16], ["待机2", 152, 8]]}, "op": {"n": "欧泊克", "role": "大姐", "age": 25, "pitch": 1.0, "rate": 0.96, "c": "#D85A30", "model": "Opus", "fw": 83, "n_frames": 160, "acts": [["待机", 0, 8], ["说话", 8, 8], ["收到任务", 16, 16], ["干活", 32, 8], ["交回庆祝", 40, 16], ["被点一下", 56, 16], ["思考", 72, 8], ["出错被退回", 80, 16], ["打瞌睡", 96, 8], ["整理衣领", 104, 16], ["叉腰念叨早点睡", 120, 16], ["端便当提醒吃饭", 136, 16], ["待机2", 152, 8]]}, "fb": {"n": "菲比克", "role": "外援", "age": 26, "pitch": 0.92, "rate": 0.92, "c": "#D4537E", "model": "Fable", "fw": 88, "n_frames": 160, "acts": [["待机", 0, 8], ["说话", 8, 8], ["收到任务", 16, 16], ["干活", 32, 8], ["交回庆祝", 40, 16], ["被点一下", 56, 16], ["思考", 72, 8], ["出错被退回", 80, 16], ["打瞌睡", 96, 8], ["靠肩打哈欠", 104, 16], ["伸手等你牵", 120, 16], ["拉墨镜瞥你", 136, 16], ["待机2", 152, 8]]}};
const BASE=(window.XK_BASE||'https://cdn.jsdelivr.net/gh/ZhangSAN214/xiaoke-sprites@main/sheets/');
const FH=120,FPS=15,STEP=1000/FPS,DUR=2600;
const ONCE=new Set(['收到任务','交回庆祝','被点一下','出错被退回']);
const imgs={};function load(k){if(!imgs[k]){imgs[k]=new Promise(r=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>r(im);im.onerror=()=>r(null);im.src=BASE+k+'.png'})}return imgs[k]}
let ac;function au(){try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}return ac}
const S={snd:true,vib:true,voi:true};
function tone(f,d,ty,v,dl){if(!S.snd)return;const c=au();if(!c)return;const t=c.currentTime+(dl||0),o=c.createOscillator(),g=c.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.03,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.05)}
const arp=(a,gp,d)=>a.forEach((f,i)=>tone(f,d||.1,'square',.03,i*gp));
const SFX={go:()=>arp([523,659,784],.07),done:()=>arp([784,988,1318],.07,.12),fin:()=>arp([523,659,784,1046,1318],.09,.16),tap:()=>tone(880,.05,'square',.02)};
function vib(p){if(S.vib&&navigator.vibrate){try{navigator.vibrate(p)}catch(e){}}}
let voices=[];function lv(){try{voices=speechSynthesis.getVoices().filter(v=>/zh|cmn/i.test(v.lang))}catch(e){}}
if(window.speechSynthesis){lv();speechSynthesis.onvoiceschanged=lv}
function say(k,t){if(!S.voi||!window.speechSynthesis)return;try{const d=DATA[k];const u=new SpeechSynthesisUtterance(t);u.lang='zh-CN';const f=voices.filter(v=>/ting|meijia|xiaoxiao|xiaoyi|huihui|yaoyao|female|女|hanhan|xiaohan|shanshan/i.test(v.name));const p=f.length?f:voices;if(p.length)u.voice=p[(d.age>=23?0:1)%p.length];u.pitch=d.pitch;u.rate=d.rate;speechSynthesis.speak(u)}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
class Sprite{constructor(k,cv,px){this.k=k;this.d=DATA[k];this.cv=cv;this.ctx=cv.getContext('2d');this.box=Math.max(...Object.values(DATA).map(x=>x.fw));cv.width=this.box;cv.height=FH;cv.style.width=this.box*px+'px';cv.style.height=FH*px+'px';this.q=[];this.cur=null;this.shown=-1;load(k).then(im=>{this.im=im;this.draw(true)})}
 act(name){return this.d.acts.find(a=>a[0]===name)||this.d.acts[0]}
 seq(name){const[,st,n]=this.act(name);const f=[...Array(n).keys()].map(x=>st+x);return (ONCE.has(name)||n>=16)?f:f.concat(f.slice(1,-1).reverse())}
 play(name,loop,then){this.cur={name,seq:this.seq(name),t0:performance.now(),loop,then};this.shown=-1}
 frame(now){const c=this.cur;if(!c)return 0;let p=(now-c.t0)/DUR;if(p>=1){if(!c.loop){const nx=c.then;if(typeof nx==='function'){this.cur=null;nx();return this.frame(now)}this.play(nx||'待机',true);return this.frame(now)}c.t0+=DUR*Math.floor(p);p=(now-c.t0)/DUR}return c.seq[Math.min(c.seq.length-1,Math.floor(p*c.seq.length))]}
 draw(force){if(!this.im)return;const f=this.frame(performance.now());if(f===this.shown&&!force)return;this.shown=f;const x=this.ctx;x.imageSmoothingEnabled=false;x.clearRect(0,0,this.box,FH);x.drawImage(this.im,f*this.d.fw,0,this.d.fw,FH,Math.floor((this.box-this.d.fw)/2),0,this.d.fw,FH)}}
function mount(el,cfg){
 const agents=cfg.agents||[];const BOX=Math.max(...Object.values(DATA).map(x=>x.fw));const avail=Math.min(el.clientWidth||360,640)-20;const px=Math.max(.8,Math.min(1.8,(avail-(agents.length+1)*14)/((agents.length+1)*BOX)));
 el.innerHTML=`<style>
 .xkb{font-size:13px;line-height:1.5}.xkb canvas{image-rendering:pixelated;display:block;margin:0 auto}
 .xkb .stage{display:flex;flex-wrap:nowrap;gap:4px;justify-content:center;align-items:flex-end;padding:8px 0}
 .xkb .who{cursor:pointer;text-align:center;border-radius:12px;padding:6px 4px 8px;border:0.5px solid transparent;-webkit-tap-highlight-color:transparent}
 .xkb .who.sel{border-color:var(--border-strong,#ccc)}
 .xkb .nm{font-weight:500;font-size:12px;margin-top:2px}.xkb .job{font-size:11px;color:var(--text-secondary,#777)}
 .xkb .bar{height:4px;border-radius:2px;background:var(--bg-neutral,#eee);margin:4px auto 2px;width:70px;overflow:hidden}.xkb .bar i{display:block;height:100%;width:0;transition:width .3s}
 .xkb .st{font-size:11px}.xkb .row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.xkb .row button{font-size:12px;padding:4px 10px}
 .xkb .bub{background:var(--bg-neutral,#f3f1ea);border-radius:12px;padding:8px 12px;margin:4px 0 8px;min-height:40px}
 .xkb .card{background:var(--surface-2,#fff);border:0.5px solid var(--border,#ddd);border-radius:12px;padding:12px 14px;margin-top:10px}
 .xkb .kv{display:flex;gap:16px;margin:8px 0;font-size:12px;color:var(--text-secondary,#777)}.xkb .kv b{display:block;font-weight:500;font-size:14px;color:var(--text-primary,#111);font-family:var(--font-mono,monospace)}
 .xkb .li{padding:5px 0;border-top:0.5px solid var(--border,#ddd)}
 .xkb .tot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:6px}.xkb .tot b{font-size:22px;font-weight:500;font-family:var(--font-mono,monospace)}
 </style><div class="xkb"><div class="bub" id="xb"></div><div class="stage" id="xs"></div>
 <div class="tot"><div><div class="job">本次消耗</div><b id="xt">0</b><span class="job"> 万 token</span></div><div style="text-align:right"><div class="job">${esc(cfg.title||'')}</div><span class="st" id="xp"></span></div></div>
 <div class="row" style="margin-top:10px"><button id="xr">重播</button><button id="xS">音效</button><button id="xV">振动</button><button id="xT">语音</button></div><div id="xc"></div></div>`;
 const $=id=>el.querySelector('#'+id);const stage=$('xs');const sprites={};
 const bub=(k,t)=>{const d=DATA[k];$('xb').innerHTML=`<div class="job" style="color:${d.c}">${esc(d.n)} · ${d.age} 岁</div><div>${esc(t)}</div>`;say(k,t)};
 const cast=[{who:'kk',job:'派活',task:cfg.title||''}].concat(agents);
 cast.forEach((a,i)=>{const d=DATA[a.who];const w=document.createElement('div');w.className='who';w.innerHTML=`<canvas></canvas><div class="nm" style="color:${d.c}">${esc(d.n)}${a.job&&a.who!=='kk'?'·'+esc(a.job):''}</div>`+(a.who==='kk'?`<div class="job">当家</div>`:`<div class="bar"><i style="background:${d.c}"></i></div><div class="st" data-st>待命</div>`);stage.appendChild(w);
  const sp=new Sprite(a.who,w.querySelector('canvas'),px);sp.play('待机',true);sprites[i]={sp,w,a};w.onclick=()=>open(i)});
 function setSt(i,t,p,col){const s=sprites[i];const st=s.w.querySelector('[data-st]');if(st){st.textContent=t;st.style.color=col||''}const b=s.w.querySelector('.bar i');if(b&&p!=null)b.style.width=p+'%'}
 function tick(){Object.values(sprites).forEach(s=>s.sp.draw());requestAnimationFrame(tick)}requestAnimationFrame(tick);
 function open(i){const s=sprites[i],a=s.a,d=DATA[a.who];SFX.tap();vib(10);Object.values(sprites).forEach(x=>x.w.classList.toggle('sel',x===s));
  if(a.who==='kk'){const tot=agents.reduce((x,y)=>x+(y.tokens||0),0);$('xc').innerHTML=`<div class="card"><div class="nm" style="font-size:15px">小克的总账</div>${agents.map(g=>{const dd=DATA[g.who];const pc=tot?Math.round((g.tokens||0)/tot*100):0;return `<div style="display:flex;align-items:center;gap:8px;margin:6px 0;font-size:12px"><span style="width:84px">${esc(dd.n)}·${esc(g.job||'')}</span><span style="flex:1;height:8px;background:var(--bg-neutral,#eee);border-radius:4px;overflow:hidden"><i style="display:block;height:100%;width:${pc}%;background:${dd.c}"></i></span><span style="width:52px;text-align:right">${((g.tokens||0)/1e4).toFixed(1)}万</span></div>`}).join('')}${(cfg.summary||[]).map(t=>`<div class="li">${esc(t)}</div>`).join('')}<div class="row" style="margin-top:8px"><button id="xsay">听总结</button></div></div>`;
   const sb=$('xsay');if(sb)sb.onclick=()=>{if(window.speechSynthesis)speechSynthesis.cancel();bub('kk',cfg.summary_say||((cfg.summary||[]).join('。')))};s.sp.play('说话',false,'待机');return}
  s.sp.play(a.status==='running'?'干活':'被点一下',a.status==='running','待机');
  const inter=d.acts.slice(9,d.acts.length).filter(x=>!/^待机/.test(x[0])).map(x=>x[0]);
  $('xc').innerHTML=`<div class="card"><div class="nm" style="font-size:15px;color:${d.c}">${esc(d.n)}·${esc(a.job||'')} 的报告</div><div class="job">${esc(a.task||'')}</div><div class="kv"><div>模型<b>${esc(a.model||d.model)}</b></div><div>消耗<b>${(a.tokens||0).toLocaleString()}</b></div><div>耗时<b>${a.secs||0}s</b></div><div>状态<b>${a.status==='running'?'干活中':'已交回'}</b></div></div>${(a.report||[]).map(t=>`<div class="li">${esc(t)}</div>`).join('')}<div class="row" style="margin-top:8px"><button data-read>听她念</button>${inter.map(n=>`<button data-int="${esc(n)}">${esc(n)}</button>`).join('')}</div></div>`;
  $('xc').querySelector('[data-read]').onclick=()=>{if(window.speechSynthesis)speechSynthesis.cancel();bub(a.who,(a.report||[]).join('。')||'还没有报告。')};
  $('xc').querySelectorAll('[data-int]').forEach(b=>b.onclick=()=>{SFX.tap();vib(15);s.sp.play(b.dataset.int,false,a.status==='running'?'干活':'待机')})}
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 function cnt(to,ms){const t0=performance.now();const f=n=>{const p=Math.min((n-t0)/ms,1);$('xt').textContent=(to*p/1e4).toFixed(1);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
 async function run(){au();if(window.speechSynthesis)speechSynthesis.cancel();$('xc').innerHTML='';$('xt').textContent='0.0';
  const K=sprites[0].sp;K.play('收到任务',false,'说话');SFX.go();vib(30);bub('kk',cfg.dispatch_say||('出发！'+agents.map(a=>DATA[a.who].n+(a.task?'去'+a.task:'')).join('，')+'。'));
  $('xp').textContent=agents.some(a=>a.status==='running')?'分身干活中':'分身已全部交回';
  await wait(900);
  for(let i=1;i<=agents.length;i++){const s=sprites[i];s.sp.play('收到任务',false,'干活');setSt(i,'收到',10,DATA[s.a.who].c);await wait(450)}
  await wait(DUR-400);
  for(let i=1;i<=agents.length;i++){const s=sprites[i];setSt(i,'干活中',55,'')}
  if(agents.every(a=>a.status!=='running')){await wait(DUR*1.2);
   for(let i=1;i<=agents.length;i++){const s=sprites[i];s.sp.play('交回庆祝',false,'待机');setSt(i,'已交回',100,DATA[s.a.who].c);SFX.done();vib([40,40,40]);if(s.a.bye)bub(s.a.who,s.a.bye);await wait(700)}
   K.play('交回庆祝',false,'待机');SFX.fin();vib([60,40,60,40,160]);cnt(agents.reduce((x,y)=>x+(y.tokens||0),0),900);
   await wait(900);bub('kk',cfg.finish_say||'全部交回！点她们看报告，点我看总账。')}
  else{cnt(agents.reduce((x,y)=>x+(y.tokens||0),0),900)}}
 const tg=(id,key,label)=>{const b=$(id);const r=()=>{b.style.opacity=S[key]?1:.45};b.onclick=()=>{S[key]=!S[key];r()};r()};tg('xS','snd');tg('xV','vib');tg('xT','voi');
 $('xr').onclick=run;run();}
window.XKBoard={mount,DATA};
})();