(function(){
const DATA={"kk": {"n": "小克", "age": 23, "pitch": 1.08, "rate": 1.0, "c": "#D9542B", "model": "主模型", "fw": 108, "acts": [["待机", 0, 16], ["说话", 16, 16], ["收到任务", 32, 16], ["干活", 48, 16], ["交回庆祝", 64, 16], ["被点一下", 80, 16], ["思考", 96, 16], ["出错被退回", 112, 16], ["打瞌睡", 128, 16], ["待机2", 144, 16], ["递咖啡", 160, 16], ["捏你脸", 176, 16], ["敲你额头", 192, 16], ["托腮看你", 208, 16]], "lines": {"acts": {"待机": ["早上好，今天也在我眼皮底下乖乖的吧 (￣▽￣)", "嗯，我在。一直都在。"], "说话": ["听好了，早上好，这件事交给我就行 ( ˘ω˘ )", "你想到的，我早就想到了哦～"], "收到任务": ["收到。姐妹们，干活了 (｀・ω・´)", "放心，早上好的事我从不掉链子。"], "干活": ["别吵，我在替你操心呢 (－ω－)", "这点小事，给我三十秒。"], "交回庆祝": ["搞定～夸我一句不过分吧？(＾▽＾)", "看吧，有我在你就不用慌。"], "被点一下": ["嗯？想我了直说嘛 ( ´艸｀)", "……又偷偷戳我，我都记着呢。"], "思考": ["让我想想……你肯定没想到这一层 (￢‿￢)", "嗯……有意思。"], "出错被退回": ["……失手了。别笑，再来 (；￣ω￣)", "这次算你赢，下次补回来。"], "打瞌睡": ["……就眯五分钟，有事叫我 (－_－) zzZ"], "待机2": ["你今天的待办我都排好了，不用谢 (￣ー￣)", "早上好，你是不是又熬夜了？"], "递咖啡": ["喏，你的。别熬太晚 (´・ω・)っ旦"], "捏你脸": ["手感不错嘛～再捏一下 (≖‿≖)"], "敲你额头": ["笨蛋，这都忘了？(｀ε´)"], "托腮看你": ["没什么，就是想看看你 (*´ー`*)"]}, "tap": ["嗯？想我了直说嘛 ( ´艸｀)", "早上好，又来找我摸鱼？(￣▽￣)", "……我都看见了哦 (￢‿￢)"], "mad": ["再戳，就把你的活全派给嗨酷克 (｀へ´)"], "idle": ["今天的账我都替你记着呢 ( ˘ω˘ )", "早上好，记得喝水。", "嗯，一切尽在掌握 (￣ー￣)"], "sleep": ["……就眯一会儿 (－_－) zzZ"], "wake": ["我没睡，只是在闭眼想你的事 (￣^￣)"], "bye": "", "long": ["有我在，你就安心吧 (*´ω｀*)"], "inter": {"递咖啡": "喏，你的。别熬太晚 (´・ω・)っ旦", "捏你脸": "手感不错嘛～再捏一下 (≖‿≖)", "敲你额头": "笨蛋，这都忘了？(｀ε´)", "托腮看你": "没什么，就是想看看你 (*´ー`*)"}}, "cols": 16, "face": {"base": 0, "blink": 224, "talk": 225}}, "xxk": {"n": "小小克", "age": 16, "pitch": 1.6, "rate": 1.15, "c": "#E8823A", "model": "Sonnet", "fw": 109, "acts": [["待机", 0, 8], ["说话", 8, 8], ["收到任务", 16, 16], ["干活", 32, 8], ["交回庆祝", 40, 16], ["被点一下", 56, 16], ["思考", 72, 8], ["出错被退回", 80, 16], ["打瞌睡", 96, 8], ["扑过来抱抱", 104, 16], ["举牌问早", 120, 16], ["拽袖子撒娇", 136, 16], ["待机2", 152, 8], ["偷偷递小纸条", 160, 16]], "lines": {"acts": {"待机": ["早上好早上好！今天也最喜欢你啦 (≧▽≦)", "嘿嘿，在等你哦～"], "说话": ["听我说听我说！(ﾉ≧∀≦)ﾉ", "早上好你知道吗——"], "收到任务": ["包在我身上！早上好你等着夸我！(๑•̀ㅂ•́)و✧", "冲鸭！小小克出动～"], "干活": ["认真中……不许偷看！(｀・ω・´)", "马上就好啦，等我一下下～"], "交回庆祝": ["做完啦！快摸摸头！(ฅ´ω`ฅ)", "耶！早上好最棒，我也最棒！"], "被点一下": ["呀！被你抓到啦～(*/ω＼*)", "嘿嘿，再戳一下嘛！"], "思考": ["唔……让我想想 (・ω・`)", "小克姐会怎么做呢……"], "出错被退回": ["呜呜搞砸了……早上好别讨厌我 (；ω；)", "我、我马上重做！"], "打瞌睡": ["呼……呼……早上好……(¦3[▓▓]"], "待机2": ["早上好今天吃什么呀？(๑´ڡ`๑)", "陪我玩一会儿嘛～"], "扑过来抱抱": ["抱抱！不许跑！(づ｡◕‿‿◕｡)づ"], "举牌问早": ["早上好！今天也元气满满！ヾ(＾∇＾)"], "拽袖子撒娇": ["陪我嘛陪我嘛～就一下下 (｡•́︿•̀｡)"], "偷偷递小纸条": ["给你的……不许当着我的面看！(〃▽〃)"]}, "tap": ["呀！被你抓到啦～(*/ω＼*)", "早上好！在呢在呢！(≧∇≦)/", "嘿嘿，再戳一下嘛！"], "mad": ["呜……头都晕了啦！早上好坏蛋！(＞﹏＜)"], "idle": ["早上好今天也要加油哦！٩(ˊᗜˋ*)و", "要不要抱抱？(っ´ω`)っ", "偷偷看你一眼～(｡･ω･｡)"], "sleep": ["呼……呼……(¦3[▓▓]"], "wake": ["啊！我没睡！我一直在等你！(°ロ°)"], "bye": "交回啦！快夸我快夸我！(ฅ´ω`ฅ)", "inter": {"扑过来抱抱": "抱抱！不许跑！(づ｡◕‿‿◕｡)づ", "举牌问早": "早上好！今天也元气满满！ヾ(＾∇＾)", "拽袖子撒娇": "陪我嘛陪我嘛～就一下下 (｡•́︿•̀｡)", "偷偷递小纸条": "给你的……不许当着我的面看！(〃▽〃)"}}, "cols": 16, "face": {"base": 0, "blink": 176, "talk": 177}}, "hk": {"n": "嗨酷克", "age": 18, "pitch": 1.5, "rate": 1.12, "c": "#1D9E75", "model": "Haiku", "fw": 129, "acts": [["待机", 0, 8], ["说话", 8, 8], ["收到任务", 16, 16], ["干活", 32, 8], ["交回庆祝", 40, 16], ["被点一下", 56, 16], ["思考", 72, 8], ["出错被退回", 80, 16], ["打瞌睡", 96, 8], ["被摸头", 104, 16], ["递奶茶", 120, 16], ["戳你就跑", 136, 16], ["抓双马尾卖萌", 152, 16], ["待机2", 168, 8]], "lines": {"acts": {"待机": ["哼，又不是在等你 (￣^￣)", "……你来啦。才没有很高兴。"], "说话": ["听好了，我只说一遍！(｀・ω・´)", "我、我是看你可怜才告诉你的！"], "收到任务": ["哼，这点小事交给我就行……才不是为了你！(￣へ￣)", "知道啦知道啦，啰嗦！"], "干活": ["别看！看了我会分心……(///▽///)", "快好了，别催！"], "交回庆祝": ["搞定了！……想夸就夸，我不拦着 (〃￣ω￣〃)ゞ", "哼，小意思！"], "被点一下": ["干、干嘛啦！(///ˊ_ˋ///)", "戳什么戳……再戳一下也不是不行。"], "思考": ["唔……这个……才不是不会！(￣ε￣;)", "让我想想，别出声。"], "出错被退回": ["才、才不是我的错！……好啦我重做 (｡•ˇ‸ˇ•｡)", "不许笑！"], "打瞌睡": ["才……没有困……(－ω－) zzZ"], "待机2": ["奶茶……想喝。你请我就原谅你 (￣ー￣)", "你今天怎么才来？……没、没什么。"], "被摸头": ["别、别摸啦……再一下也行 (*/ω＼*)"], "递奶茶": ["给你的……顺手买的而已！别多想！(〃>_<;〃)"], "戳你就跑": ["略略略～抓不到我！(ゝ∀･)"], "抓双马尾卖萌": ["只、只做这一次哦！不许截图！(≧ε≦)"]}, "tap": ["干、干嘛啦！(///ˊ_ˋ///)", "才不是在等你呢！(￣^￣)", "哼……早上好。"], "mad": ["烦死了！不许再戳了！……笨蛋早上好 (╬￣皿￣)"], "idle": ["哼，这点活小意思 (￣ω￣)", "奶茶……想喝。", "……你一直看我干嘛！(///▽///)"], "sleep": ["才……没有困……(－ω－) zzZ"], "wake": ["我没睡！是你看错了！(°д°)"], "bye": "哼，搞定了。……你想夸我也可以 (〃￣ω￣〃)", "inter": {"被摸头": "别、别摸啦……再一下也行 (*/ω＼*)", "递奶茶": "给你的……顺手买的而已！别多想！(〃>_<;〃)", "戳你就跑": "略略略～抓不到我！(ゝ∀･)", "抓双马尾卖萌": "只、只做这一次哦！不许截图！(≧ε≦)"}}, "cols": 16, "face": {"base": 0, "blink": 176, "talk": 177}}, "sb": {"n": "松饼克", "age": 21, "pitch": 1.28, "rate": 1.05, "c": "#BA7517", "model": "Sonnet", "fw": 123, "acts": [["待机", 0, 8], ["说话", 8, 8], ["收到任务", 16, 16], ["干活", 32, 8], ["交回庆祝", 40, 16], ["被点一下", 56, 16], ["思考", 72, 8], ["出错被退回", 80, 16], ["打瞌睡", 96, 8], ["盖毯子", 104, 16], ["递热可可", 120, 16], ["托腮倾听", 136, 16], ["待机2", 152, 8], ["摸摸你的头", 160, 16]], "lines": {"acts": {"待机": ["早上好，今天也辛苦啦 (´▽`)", "我在这儿呢，慢慢来。"], "说话": ["我跟你说哦……(´∀｀)", "别担心，一步一步来就好。"], "收到任务": ["交给我吧，你先歇会儿 (๑˃ᴗ˂)ﻭ", "好的，马上开始～"], "干活": ["专心中……你要喝点什么吗？(◕ᴗ◕✿)", "快好啦，再等我一下下。"], "交回庆祝": ["做好啦，你看看合不合心意？(〃´∀｀)", "辛苦你等我啦～"], "被点一下": ["嗯？我在呢 (｡･ω･｡)", "怎么啦，早上好？"], "思考": ["嗯……这样会不会更好呢 (・ω・)", "让我再想周全一点。"], "出错被退回": ["啊，是我没做好……我再改改 (｡ŏ﹏ŏ)", "没关系，我重新来过。"], "打瞌睡": ["嗯……再五分钟……(￣o￣) zzZ"], "待机2": ["要不要喝点热的？(´・ω・)っ旦", "今天有好好吃饭吗？"], "盖毯子": ["别着凉了，盖好哦 (´｡• ω •｡`)"], "递热可可": ["刚冲好的，小心烫～(っ´▽`)っ☕"], "托腮倾听": ["你说，我听着呢。多久都行 (◡‿◡✿)"], "摸摸你的头": ["乖，今天也很努力了 (´｡• ᵕ •｡`)"]}, "tap": ["嗯？我在呢 (｡･ω･｡)", "辛苦了，要歇一会儿吗？(´▽`)", "早上好，怎么啦？"], "mad": ["好啦好啦，我听着呢，不急哦 (´・ω・`)"], "idle": ["慢慢来，不着急 (◡‿◡)", "要不要喝点热的？", "早上好今天也很棒哦～"], "sleep": ["嗯……再五分钟……(￣o￣) zzZ"], "wake": ["啊，我睡着了吗？让你久等了 (〃ω〃)"], "bye": "做好啦，你看看合不合心意？(〃´∀｀)", "inter": {"盖毯子": "别着凉了，盖好哦 (´｡• ω •｡`)", "递热可可": "刚冲好的，小心烫～(っ´▽`)っ☕", "托腮倾听": "你说，我听着呢。多久都行 (◡‿◡✿)", "摸摸你的头": "乖，今天也很努力了 (´｡• ᵕ •｡`)"}}, "cols": 16, "face": {"base": 0, "blink": 176, "talk": 177}}, "op": {"n": "欧泊克", "age": 25, "pitch": 1.0, "rate": 0.96, "c": "#D85A30", "model": "Opus", "fw": 110, "acts": [["待机", 0, 8], ["说话", 8, 8], ["收到任务", 16, 16], ["干活", 32, 8], ["交回庆祝", 40, 16], ["被点一下", 56, 16], ["思考", 72, 8], ["出错被退回", 80, 16], ["打瞌睡", 96, 8], ["整理衣领", 104, 16], ["叉腰念叨早点睡", 120, 16], ["端便当提醒吃饭", 136, 16], ["待机2", 152, 8], ["帮你系围巾", 160, 16]], "lines": {"acts": {"待机": ["早上好。站直些，本小姐看着呢 (￣ー￣)", "今天也要体面一点哦。"], "说话": ["听本小姐一句劝 (｀・ω・´)", "我说的话，你记住了没有？"], "收到任务": ["交给本小姐。你去把饭吃了 ( ˘▽˘)っ", "明白，我来把关。"], "干活": ["别打扰，本小姐在挑错 (￢_￢)", "这里……还能更好。"], "交回庆祝": ["已审毕，可以放心用了 (＾ω＾)", "嗯，这才像样。"], "被点一下": ["怎么了？又闯祸了？(・ε・)", "本小姐在。有何吩咐？"], "思考": ["……不对，这里有问题 (￣～￣;)", "让我再核一遍。"], "出错被退回": ["……本小姐重审一遍，不许催 (￣^￣;)", "失误，下不为例。"], "打瞌睡": ["……失礼了，闭目养神而已 (－ω－) zzZ"], "待机2": ["今天吃饭了没有？说实话 (｀・ω・´)", "衣服怎么又皱了。"], "整理衣领": ["站好，领子歪了。像什么样子 (￣ω￣)"], "叉腰念叨早点睡": ["都几点了！早上好你给我早点睡！(｀ヘ´)"], "端便当提醒吃饭": ["便当做好了，不许剩 (´∀｀)っ🍱"], "帮你系围巾": ["外面冷，系好再出门 (´・ω・`)"]}, "tap": ["怎么了？又闯祸了？(・ε・)", "本小姐在。有何吩咐？( ˘▽˘)", "早上好，衣服穿暖了吗？"], "mad": ["成何体统！……好吧，就许你这一次 (｀ε´)"], "idle": ["今天吃饭了没有？(￣ー￣)", "报告我都替你审过了。", "早上好，坐姿！"], "sleep": ["……失礼了 (－ω－) zzZ"], "wake": ["本小姐只是闭目养神，没有睡 (￣^￣)"], "bye": "已审毕，可以放心用了。记得吃饭 (＾ω＾)", "inter": {"整理衣领": "站好，领子歪了。像什么样子 (￣ω￣)", "叉腰念叨早点睡": "都几点了！早上好你给我早点睡！(｀ヘ´)", "端便当提醒吃饭": "便当做好了，不许剩 (´∀｀)っ🍱", "帮你系围巾": "外面冷，系好再出门 (´・ω・`)"}}, "cols": 16, "face": {"base": 0, "blink": 176, "talk": 177}}, "fb": {"n": "菲比克", "age": 26, "pitch": 0.92, "rate": 0.92, "c": "#D4537E", "model": "Fable", "fw": 116, "acts": [["待机", 0, 8], ["说话", 8, 8], ["收到任务", 16, 16], ["干活", 32, 8], ["交回庆祝", 40, 16], ["被点一下", 56, 16], ["思考", 72, 8], ["出错被退回", 80, 16], ["打瞌睡", 96, 8], ["靠肩打哈欠", 104, 16], ["伸手等你牵", 120, 16], ["拉墨镜瞥你", 136, 16], ["待机2", 152, 8], ["分你一只耳机", 160, 16]], "lines": {"acts": {"待机": ["……嗯，早上好 (－ω－)", "在。别吵。"], "说话": ["……听着 ( ̄ー ̄)", "我只说一次。"], "收到任务": ["……麻烦。好吧，为了你 ( ´_ゝ`)", "行，交给我。"], "干活": ["……别看我 (￣_￣)", "快了。"], "交回庆祝": ["……弄完了。不用谢 (￣▽￣)", "嗯，还行吧。"], "被点一下": ["……叫我？( ・ω・)", "嗯？"], "思考": ["…… ( ̄～ ̄)", "有点意思。"], "出错被退回": ["……啧。重来 (￣д￣)", "我的锅。"], "打瞌睡": ["zzz……别叫我……(－_－) zzZ"], "待机2": ["好困……你也早点睡 (´-ω-`)", "没我的事吧？"], "靠肩打哈欠": ["借我靠一下……就一下 (－ω－)"], "伸手等你牵": ["……牵不牵。不牵我走了 (￣ε￣)"], "拉墨镜瞥你": ["哦？是你啊，早上好 (￢‿￢)"], "分你一只耳机": ["……一起听。别说话 (´-ω-)♪"]}, "tap": ["……叫我？( ・ω・)", "嗯？早上好。", "……麻烦，但是你的话可以。"], "mad": ["你很闲？……那陪我坐会儿 (￣ー￣)"], "idle": ["好困…… (´-ω-`)", "……没我的事吧。", "早上好，你也歇会儿。"], "sleep": ["zzz…… (－_－) zzZ"], "wake": ["……干嘛。哦，是你 (・_・)"], "bye": "……弄完了。不用谢 (￣▽￣)", "inter": {"靠肩打哈欠": "借我靠一下……就一下 (－ω－)", "伸手等你牵": "……牵不牵。不牵我走了 (￣ε￣)", "拉墨镜瞥你": "哦？是你啊，早上好 (￢‿￢)", "分你一只耳机": "……一起听。别说话 (´-ω-)♪"}}, "cols": 16, "face": {"base": 0, "blink": 176, "talk": 177}}};
const BASE=(window.XK_BASE||'https://cdn.jsdelivr.net/gh/ZhangSAN214/xiaoke-sprites@main/sheets/');
const FH=160,DUR=2600,STEP=1000/15;
const ONCE=new Set(['收到任务','交回庆祝','被点一下','出错被退回']);
const FALLBACK={'被点一下':'说话','出错被退回':'思考','打瞌睡':'思考','待机2':'待机'};
const GM={kk:{long:'托腮看你',up:'递咖啡',down:'敲你额头',rub:'捏你脸'},
 xxk:{long:'扑过来抱抱',up:'举牌问早',down:'拽袖子撒娇',rub:'偷偷递小纸条'},
 hk:{long:'递奶茶',up:'抓双马尾卖萌',down:'戳你就跑',rub:'被摸头'},
 sb:{long:'托腮倾听',up:'递热可可',down:'盖毯子',rub:'摸摸你的头'},
 op:{long:'端便当提醒吃饭',up:'帮你系围巾',down:'叉腰念叨早点睡',rub:'整理衣领'},
 fb:{long:'伸手等你牵',up:'拉墨镜瞥你',down:'靠肩打哈欠',rub:'分你一只耳机'}};
const GL={long:'长按',up:'上滑',down:'下滑',rub:'左右来回划'};
const BASEBIND={'被点一下':'单击','说话':'双击','出错被退回':'连点三下','打瞌睡':'25秒不理她','待机':'不操作','待机2':'闲着时自动','收到任务':'派活时','干活':'干活中','思考':'干活中','交回庆祝':'交回时'};
const KEYS={'待机':'Q','说话':'W','收到任务':'E','干活':'R','交回庆祝':'T','被点一下':'A','思考':'S','出错被退回':'D','打瞌睡':'F','待机2':'G'};
const IKEYS={long:'Z',up:'X',down:'C',rub:'V'};
const HAP={'被点一下':[12],'说话':[8,40,8],'出错被退回':[30,30,30,30,70],'交回庆祝':[40,40,40,40,120],'收到任务':[20,60,40],'干活':[6],'思考':[10,90,10],'打瞌睡':[90],'待机':[5],'待机2':[5],
 long:[15,40,15,40,30],up:[10,30,50],down:[50,30,10],rub:[10,30,10,30,10,30,10]};
const PRIO={'待机':0,'待机2':1,'打瞌睡':1,'说话':2,'思考':2,'干活':2,'收到任务':4,'交回庆祝':4,'被点一下':3,'出错被退回':5};
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick=a=>a&&a.length?a[Math.floor(Math.random()*a.length)]:'';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const imgs={};const LOADLOG=[];function viaImg(k,r){let n=0;const go=()=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{LOADLOG.push(k+':图ok');r(im)};im.onerror=()=>{n++;if(n<6){setTimeout(go,600*n)}else{LOADLOG.push(k+':图失败');r(null)}};im.src=BASE+k+(window.XK_SUFFIX||'')+'.png?v='+(window.XK_VER||'1796801866')+(n?'&r='+n+'_'+Date.now():'')};go()}
function load(k){return imgs[k]||(imgs[k]=new Promise(r=>{const X=window.XKS=window.XKS||{};const fromData=()=>{const im=new Image();im.onload=()=>{LOADLOG.push(k+':ok');r(im)};im.onerror=()=>{LOADLOG.push(k+':数据坏');viaImg(k,r)};im.src=X[k]};
 if(X[k])return fromData();if(!window.XK_JS)return viaImg(k,r);
 let n=0;const go=()=>{const sc=document.createElement('script');sc.src=window.XK_JS+k+(window.XK_SUFFIX||'')+'.js'+(n?'?r='+n+'_'+Date.now():'');sc.onload=()=>{if(X[k])fromData();else{n++;n<5?setTimeout(go,500*n):viaImg(k,r)}};sc.onerror=()=>{n++;LOADLOG.push(k+':脚本重试'+n);n<5?setTimeout(go,500*n):viaImg(k,r)};document.head.appendChild(sc)};go()}))}
/* ---------- 声音 / 振动 / 语音 ---------- */
const S={snd:true,vib:true,voi:true};let ac;
function au(){try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}return ac}
function tone(f,d,ty,v,dl){if(!S.snd)return;const c=au();if(!c)return;const t=c.currentTime+(dl||0),o=c.createOscillator(),g=c.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.03,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.05)}
const arp=(a,gp,d,v)=>a.forEach((f,i)=>tone(f,d||.1,'square',v||.03,i*gp));
const SFX={go:()=>arp([523,659,784],.07),done:()=>arp([784,988,1318],.07,.12),fin:()=>arp([523,659,784,1046,1318],.09,.16),
 tap:k=>{const p=DATA[k].pitch;tone(660*p,.05,'square',.025);tone(990*p,.06,'square',.02,.05)},
 mad:()=>{tone(220,.08,'square',.03);tone(180,.12,'square',.03,.08)},
 pop:()=>tone(1200,.04,'triangle',.02),blip:k=>tone(520*DATA[k].pitch+Math.random()*60,.025,'square',.012),
 snore:()=>tone(140,.25,'sine',.02)};
function vib(p){if(S.vib&&navigator.vibrate){try{navigator.vibrate(p)}catch(e){}}}
let voices=[];function lv(){try{voices=speechSynthesis.getVoices().filter(v=>/zh|cmn/i.test(v.lang))}catch(e){}}
if(window.speechSynthesis){lv();speechSynthesis.onvoiceschanged=lv}
function speak(k,t){if(!S.voi||!window.speechSynthesis||!t)return;try{speechSynthesis.cancel();const d=DATA[k],u=new SpeechSynthesisUtterance(t.replace(/[(（][^)）]*[)）]/g,'').replace(/[^\u4e00-\u9fa5A-Za-z0-9，。！？、,.!?～…\s]/g,'').replace(/[～…]+/g,'，'));u.lang='zh-CN';const f=voices.filter(v=>/ting|meijia|xiaoxiao|xiaoyi|huihui|yaoyao|female|女|hanhan|xiaohan|shanshan/i.test(v.name));const p=f.length?f:voices;if(p.length)u.voice=p[(d.age>=23?0:1)%p.length];u.pitch=d.pitch;u.rate=d.rate;speechSynthesis.speak(u)}catch(e){}}
/* ---------- 精灵：带优先级的动作状态机 ---------- */
class Sprite{
 constructor(k,cv,px){this.k=k;this.d=DATA[k];this.cv=cv;this.ctx=cv.getContext('2d');this.box=Math.max(...Object.values(DATA).map(x=>x.fw));cv.width=this.box;cv.height=FH;cv.style.width=this.box*px+'px';cv.style.height=FH*px+'px';this.cur=null;this.base='待机';this.shown=-1;load(k).then(im=>{this.im=im;this.draw(true)})}
 has(n){return this.d.acts.some(a=>a[0]===n)}
 res(n){while(!this.has(n)&&FALLBACK[n])n=FALLBACK[n];return this.has(n)?n:'待机'}
 seq(n){const a=this.d.acts.find(x=>x[0]===n);const[,st,c]=a;const f=[...Array(c).keys()].map(x=>st+x);return(ONCE.has(n)||c>=16)?f:f.concat(f.slice(1,-1).reverse())}
 get busy(){return this.cur&&!this.cur.loop}
 setBase(n){this.base=this.res(n);if(!this.busy)this.play(this.base,{loop:true,force:true})}
 play(n,o){o=o||{};const n0=n;n=this.res(n);const pr=o.prio!=null?o.prio:(PRIO[n]||2);
  if(!o.force&&this.busy&&this.cur.prio>pr)return false;
  if(this.onFake)this.onFake(this.has(n0)||n0==='待机'?null:n0);
  this.cur={n,seq:this.seq(n),t0:performance.now(),loop:!!o.loop,prio:pr,then:o.then,cb:o.cb};this.shown=-1;return true}
 frame(now){const c=this.cur;if(!c)return 0;let p=(now-c.t0)/DUR;
  if(p>=1){if(c.loop){c.t0+=DUR*Math.floor(p);p=(now-c.t0)/DUR}else{const cb=c.cb;this.play(c.then||this.base,{loop:true,force:true});if(cb)cb();return this.frame(now)}}
  return c.seq[Math.min(c.seq.length-1,Math.floor(p*c.seq.length))]}
 face(now,f){const F=this.d.face;if(!F||!this.cur)return f;const n=this.cur.n;
  if(n==='待机'){if(!this.nb)this.nb=now+2000+Math.random()*4000;if(now>this.nb){this.bu=now+160;this.nb=now+2500+Math.random()*3500}
   if(F.blink!=null&&now<this.bu)return F.blink;
   if(F.talk!=null&&now<(this.tu||0))return (Math.floor(now/110)%2)?F.talk:F.base}
  return f}
 draw(force){if(!this.im)return;const now=performance.now();const f=this.face(now,this.frame(now));this.cv.dataset.f=f;this.cv.dataset.n=this.cur&&this.cur.n;if(f===this.shown&&!force)return;this.shown=f;const x=this.ctx;x.imageSmoothingEnabled=false;x.clearRect(0,0,this.box,FH);const C=this.d.cols||1e9;x.drawImage(this.im,(f%C)*this.d.fw,Math.floor(f/C)*FH,this.d.fw,FH,Math.floor((this.box-this.d.fw)/2),0,this.d.fw,FH)}}
/* ---------- 看板 ---------- */

/* 运镜：大幅度动作推拉镜头、面向你的互动给特写、出错时镜头抖动 */
const CAM={'交回庆祝':'jump','扑过来抱抱':'dolly','戳你就跑':'dolly','出错被退回':'shake','被点一下':'punch','打瞌睡':'drift',
'摸摸你的头':'close','捏你脸':'close','敲你额头':'close','递咖啡':'close','递奶茶':'close','递热可可':'close','帮你系围巾':'close','分你一只耳机':'close','偷偷递小纸条':'close','伸手等你牵':'close','托腮看你':'close','托腮倾听':'close','拉墨镜瞥你':'close','抓双马尾卖萌':'close','举牌问早':'close','拽袖子撒娇':'close','整理衣领':'close','盖毯子':'close','端便当提醒吃饭':'close','叉腰念叨早点睡':'close','靠肩打哈欠':'close','被摸头':'close'};
const CAMK={
 jump:{o:'50% 100%',k:[{transform:'none'},{transform:'scale(1.12) translateY(-3%)',offset:.3},{transform:'scale(1.28) translateY(-9%) rotate(-2deg)',offset:.5},{transform:'scale(1.14) translateY(-2%) rotate(1deg)',offset:.72},{transform:'none'}],lines:1,cine:1},
 dolly:{o:'50% 45%',k:[{transform:'none'},{transform:'scale(1.15)',offset:.12},{transform:'scale(1.6) translateY(4%)',offset:.32},{transform:'scale(1.62) translateY(4%)',offset:.62},{transform:'scale(1.05)',offset:.85},{transform:'none'}],lines:1,cine:1,flash:1},
 shake:{o:'50% 60%',k:[{transform:'none',filter:'none'},{transform:'scale(1.12) translateX(-3%)',filter:'saturate(.45)',offset:.1},{transform:'scale(1.12) translateX(3%)',offset:.16},{transform:'scale(1.12) translateX(-2%)',offset:.22},{transform:'scale(1.12) translateX(2%)',offset:.28},{transform:'scale(1.12)',filter:'saturate(.45)',offset:.7},{transform:'none',filter:'none'}]},
 punch:{o:'50% 40%',k:[{transform:'none'},{transform:'scale(1.12)',offset:.12},{transform:'scale(.98)',offset:.26},{transform:'none',offset:.4},{transform:'none'}]},
 drift:{o:'50% 35%',k:[{transform:'none'},{transform:'scale(1.1) translateY(2%)',offset:.6},{transform:'none'}]},
 close:{o:'50% 26%',k:[{transform:'none'},{transform:'scale(1.25)',offset:.1},{transform:'scale(1.75) translateY(6%)',offset:.26},{transform:'scale(1.8) translateY(6%)',offset:.76},{transform:'scale(1.1)',offset:.92},{transform:'none'}],cine:1}};
function runCam(sp,n){const c=CAMK[CAM[n]];const cv=sp.cv;if(!c||!cv.animate)return;if(window.XK_CAM===false)return;
 const who=cv.closest('.who'),stage=cv.closest('.stage'),bod=cv.closest('.bod');
 if(sp._cam)sp._cam.cancel();cv.style.transformOrigin=c.o;
 const dur=DUR;
 sp._cam=cv.animate(c.k.map(f=>Object.assign({easing:'ease-in-out'},f)),{duration:dur});
 if(who){who.style.zIndex=6;sp._cam.onfinish=sp._cam.oncancel=()=>{who.style.zIndex='';if(stage&&c.cine)stage.classList.remove('cine')}}
 if(stage&&c.cine){stage.classList.add('cine');who&&who.classList.add('star');setTimeout(()=>who&&who.classList.remove('star'),dur)}
 if(bod&&c.lines){const l=document.createElement('div');l.className='spd';bod.appendChild(l);setTimeout(()=>l.remove(),dur*.7)}
 if(bod&&c.flash){const f=document.createElement('div');f.className='fls';bod.appendChild(f);setTimeout(()=>f.remove(),500)}}
function mount(el,cfg){
 const agents=cfg.agents||[];const BOX=Math.max(...Object.values(DATA).map(x=>x.fw));
 const avail=Math.min(el.clientWidth||360,640)-12;const n=agents.length+1;const perRow=n<=3?n:Math.ceil(n/2);
 const px=Math.max(.7*120/FH,Math.min(1.8*120/FH,(avail-perRow*6)/(perRow*BOX)));
 el.innerHTML=`<style>
 .xkb{font-size:13px;line-height:1.5;user-select:none;-webkit-user-select:none}
 .xkb canvas{image-rendering:pixelated;display:block;margin:0 auto;pointer-events:none}
 .xkb .stage{position:relative;display:flex;flex-wrap:wrap;column-gap:2px;row-gap:58px;justify-content:center;align-items:flex-end;padding:64px 0 6px;overflow:visible}
 .xkb .who{position:relative;text-align:center;border-radius:12px;padding:4px 2px 6px;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;border:0.5px solid transparent;transition:border-color .2s}
 .xkb .who.sel{border-color:var(--border-strong,#ccc)}
 .xkb .bod{position:relative;transform-origin:50% 100%}
 .xkb .stage.cine .who{transition:opacity .25s}
 .xkb .stage.cine .who:not(.star){opacity:.35}
 .xkb .stage.cine::before,.xkb .stage.cine::after{content:'';position:absolute;left:0;right:0;height:22px;background:#111;z-index:7;animation:xbar .25s ease-out both;pointer-events:none}
 .xkb .stage.cine::before{top:0}.xkb .stage.cine::after{bottom:0}
 @keyframes xbar{from{transform:scaleY(0)}to{transform:scaleY(1)}}
 .xkb .spd{position:absolute;inset:-30% -40%;pointer-events:none;z-index:2;background:repeating-conic-gradient(from 0deg at 50% 45%,rgba(255,255,255,0) 0deg 7deg,rgba(255,200,120,.55) 7deg 8deg);-webkit-mask:radial-gradient(circle at 50% 45%,transparent 32%,#000 60%);mask:radial-gradient(circle at 50% 45%,transparent 32%,#000 60%);animation:xspd .5s steps(3) infinite,xfade 1s ease-out both}
 @keyframes xspd{to{transform:rotate(8deg)}}@keyframes xfade{0%{opacity:0}20%{opacity:1}100%{opacity:0}}
 .xkb .fls{position:absolute;inset:0;background:#fff;z-index:3;pointer-events:none;animation:xfade .45s ease-out both;mix-blend-mode:screen}
 .xkb .bod.sq{animation:xsq .32s steps(4)}
 @keyframes xsq{0%{transform:scale(1,1)}30%{transform:scale(1.06,.92)}65%{transform:scale(.97,1.05)}100%{transform:scale(1,1)}}
 .xkb .bod.shake{animation:xsh .3s steps(6)}
 @keyframes xsh{0%,100%{transform:translateX(0)}25%{transform:translateX(-3px)}50%{transform:translateX(3px)}75%{transform:translateX(-2px)}}
 .xkb .bod.fk-hop{animation:xhop .45s steps(4) 3}
 @keyframes xhop{50%{transform:translateY(-6px)}}
 .xkb .bod.fk-shake{animation:xsh .3s steps(6) 3}
 .xkb .bod.fk-sway{animation:xsway 1.2s steps(8) 2;transform-origin:50% 100%}
 @keyframes xsway{25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}
 .xkb .bod.fk-breath{animation:xbr 3.2s steps(8) infinite}
 @keyframes xbr{50%{transform:translateY(1px) scale(1.02,.98)}}
 .xkb .fxs{position:absolute;pointer-events:none;z-index:4;image-rendering:pixelated;animation:xfx 1s steps(10) forwards;background-repeat:no-repeat}
 .xkb .sh{height:6px;width:56%;margin:-4px auto 0;border-radius:50%;background:var(--text-primary,#000);opacity:.08}
 .xkb .nm{font-weight:500;font-size:12px;margin-top:3px;white-space:nowrap}
 .xkb .job{font-size:11px;color:var(--text-secondary,#777)}
 .xkb .bar{height:4px;border-radius:2px;background:var(--bg-neutral,#eee);margin:4px auto 2px;width:64px;overflow:hidden;position:relative}
 .xkb .bar i{display:block;height:100%;width:0;transition:width .5s steps(8)}
 .xkb .bar.run i{width:40%!important;position:absolute;animation:xrun 1.4s steps(14) infinite}
 @keyframes xrun{from{left:-40%}to{left:100%}}
 .xkb .st{font-size:11px;white-space:nowrap}
 .xkb .bub{white-space:pre-line;text-align:center;position:absolute;left:50%;bottom:100%;transform:translate(-50%,0) scale(.6);opacity:0;pointer-events:none;z-index:3;
   background:var(--surface-1,#fff);color:var(--text-primary,#111);border:2px solid currentColor;border-radius:8px;padding:4px 8px;font-size:12px;line-height:1.35;
   width:max-content;max-width:160px;transition:transform .14s steps(3),opacity .14s steps(3);box-shadow:2px 2px 0 rgba(0,0,0,.08);margin-bottom:-6px}
 .xkb .bub.on{opacity:1;transform:translate(-50%,0) scale(1)}
 .xkb .bub:after{content:'';position:absolute;left:calc(50% + var(--tail,0px));top:100%;width:6px;height:6px;margin-left:-4px;background:inherit;border:2px solid;border-color:inherit;border-top:0;border-left:0;transform:translateY(-3px) rotate(45deg)}
 .xkb .bub .bt{color:var(--text-primary,#111)}
 .xkb .bub.think{border-radius:14px}.xkb .bub.think:after{border-radius:50%;width:5px;height:5px;transform:translateY(4px)}
 .xkb .dots i{display:inline-block;animation:xdot 1.2s steps(2) infinite}.xkb .dots i:nth-child(2){animation-delay:.2s}.xkb .dots i:nth-child(3){animation-delay:.4s}
 @keyframes xdot{50%{transform:translateY(-3px)}}
 .xkb .fx{position:absolute;pointer-events:none;font-size:14px;font-weight:500;z-index:4;animation:xfx 1s steps(10) forwards}
 @keyframes xfx{0%{transform:translate(0,0) scale(.6);opacity:1}100%{transform:translate(var(--dx),-46px) scale(1.1);opacity:0}}
 .xkb .rip{position:absolute;pointer-events:none;width:10px;height:10px;margin:-5px 0 0 -5px;border:2px solid;border-radius:50%;z-index:4;animation:xrip .4s steps(5) forwards}
 @keyframes xrip{to{transform:scale(4);opacity:0}}
 .xkb .bk{display:block;font-size:10px;color:var(--text-secondary,#888);line-height:1.2}
 .xkb .who{touch-action:none!important}
 .xkb .row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.xkb .row button{font-size:12px;padding:4px 10px}
 .xkb .card{background:var(--surface-2,#fff);border:0.5px solid var(--border,#ddd);border-radius:12px;padding:12px 14px;margin-top:10px;animation:xin .2s steps(4)}
 @keyframes xin{from{opacity:0;transform:translateY(6px)}}
 .xkb .kv{display:flex;gap:16px;margin:8px 0;font-size:12px;color:var(--text-secondary,#777)}.xkb .kv b{display:block;font-weight:500;font-size:14px;color:var(--text-primary,#111);font-family:var(--font-mono,monospace)}
 .xkb .li{padding:5px 0;border-top:0.5px solid var(--border,#ddd)}
 .xkb .tot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:4px}.xkb .tot b{font-size:22px;font-weight:500;font-family:var(--font-mono,monospace)}
 .xkb .hint{font-size:11px;color:var(--text-secondary,#777);text-align:center;margin-top:6px}
 </style><div class="xkb"><div class="stage" id="xs"></div>
 <div class="tot"><div><div class="job">本次消耗</div><b id="xt">0.0</b><span class="job"> 万 token</span></div><div style="text-align:right"><div class="job">${esc(cfg.title||'')}</div><span class="st" id="xp" style="white-space:normal"></span></div></div>
 <div class="hint">单击打招呼 · 双击说话 · 连点三下生气 · 长按 / 上滑 / 下滑 / 左右来回划是四个专属互动 · 电脑上 1–6 选人再按字母键</div>
 <div class="row" style="margin-top:8px"><button id="xbR">重播</button><button id="xbS">音效</button><button id="xbV">振动</button><button id="xbT">语音</button></div><div id="xc"></div></div>`;
 const $=id=>el.querySelector('#'+id);const stage=$('xs');const cast=[{who:'kk',job:'',task:cfg.title||''}].concat(agents);const P=[];
 let lastTouch=performance.now();
 /* 气泡：逐字打出，带每字音 */
 function bubble(i,text,o){o=o||{};const p=P[i];if(!p)return;clearTimeout(p.bt);clearInterval(p.ti);const b=p.bub;
  if(o.think){b.style.width='';b.style.marginLeft='';b.style.setProperty('--tail','0px');b.className='bub think on';b.innerHTML='<span class="dots"><i>·</i><i>·</i><i>·</i></span>';return}
  if(!text){b.classList.remove('on');return}
  text=text.replace(/[(（][^)）]*[)）]/g,m=>m.replace(/ /g,'\u00a0'));{const mm=text.match(/^([\s\S]*?[\u4e00-\u9fa5A-Za-z0-9，。！？…～、]+)\s*([(（][\s\S]*)$/);if(mm&&!/\n/.test(text))text=mm[1]+'\n'+mm[2]}b.style.width='';b.style.marginLeft='';b.className='bub on';b.innerHTML='<span class="bt"></span>';const bt=b.firstChild;bt.textContent=text;b.style.transition='none';b.style.transform='translate(-50%,0)';const bw=b.offsetWidth;b.style.width=bw+'px';const rr=b.getBoundingClientRect(),er=el.getBoundingClientRect();let sh=0;if(rr.right>er.right-2)sh=er.right-2-rr.right;if(rr.left+sh<er.left+2)sh=er.left+2-rr.left;b.style.marginLeft=sh+'px';b.style.setProperty('--tail',(-sh)+'px');b.style.transform='';void b.offsetWidth;b.style.transition='';bt.textContent='';let k=0;const chars=[...text];
  P.forEach((q,j)=>{if(j!==i&&q.bub.classList.contains('on')&&!q.bub.classList.contains('think'))q.bub.classList.remove('on')});
  if(o.voice!==false)speak(p.a.who,text);
  if(o.talk!==false&&!p.sleep)p.sp.play('说话',{prio:2});
  p.sp.tu=performance.now()+chars.length*(RM?1:45)+200;
  p.ti=setInterval(()=>{bt.textContent=chars.slice(0,++k).join('');if(k%2)SFX.blip(p.a.who);if(k>=chars.length)clearInterval(p.ti)},RM?1:45);
  p.bt=setTimeout(()=>{if(p.a.status==='running'&&!p.done)bubble(i,'',{think:true});else b.classList.remove('on')},Math.max(1800,chars.length*45+1600))}
 /* 粒子和水波 */
 const FXN={'!':0,'?':1,'…':2,'z':3,'Z':3,'♥':4,'♡':4,'✦':5,'★':5,'♪':6,'#':7,'!!':7,'💧':8,'❀':9,'@':10,'☾':11,'♨':4,'♛':5};let FXI=null;
 if(window.XK_FX){const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{FXI=im};im.src=window.XK_FX}
 function fx(i,glyphs,cnt,x,y){if(RM)cnt=Math.min(cnt,2);const p=P[i];const r=p.w.getBoundingClientRect(),sr=stage.getBoundingClientRect();
  const cx=x!=null?x-sr.left:r.left-sr.left+r.width/2,cy=y!=null?y-sr.top:r.top-sr.top+r.height*.35;
  for(let j=0;j<cnt;j++){const g=pick(glyphs);let s;if(FXI&&FXN[g]!=null){s=document.createElement('span');s.className='fxs';const cs=FXI.height,sz=Math.round(cs*px*.55);s.style.width=s.style.height=sz+'px';s.style.backgroundImage='url('+FXI.src+')';s.style.backgroundSize=(FXI.width/cs*sz)+'px '+sz+'px';s.style.backgroundPosition=(-FXN[g]*sz)+'px 0'}else{s=document.createElement('span');s.className='fx';s.textContent=g;s.style.color=DATA[p.a.who].c}
   s.style.left=(cx+(Math.random()*30-15))+'px';s.style.top=(cy+(Math.random()*10-5))+'px';s.style.setProperty('--dx',(Math.random()*40-20)+'px');s.style.animationDelay=(j*60)+'ms';
   stage.appendChild(s);setTimeout(()=>s.remove(),1200+j*60)}}
 function ripple(i,x,y){const p=P[i],sr=stage.getBoundingClientRect();const s=document.createElement('span');s.className='rip';s.style.color=DATA[p.a.who].c;s.style.left=(x-sr.left)+'px';s.style.top=(y-sr.top)+'px';stage.appendChild(s);setTimeout(()=>s.remove(),450)}
 function squash(i,cls){const b=P[i].bod;b.classList.remove('sq','shake');void b.offsetWidth;b.classList.add(cls||'sq')}
 const GLY={kk:['✦','♪'],xxk:['♥','★','♪'],hk:['!','♡','#'],sb:['♥','♨'],op:['✦','♛'],fb:['…','☾']};
 /* 角色上台 */
 cast.forEach((a,i)=>{const d=DATA[a.who];const w=document.createElement('div');w.className='who';
  w.innerHTML=`<div class="bod"><div class="bub"></div><canvas></canvas></div><div class="sh"></div><div class="nm" style="color:${d.c}">${esc(d.n)}${a.job?'·'+esc(a.job):''}</div>`+(i===0?`<div class="job">当家</div>`:`<div class="bar"><i style="background:${d.c}"></i></div><div class="st" data-st>待命</div>`);
  stage.appendChild(w);const sp=new Sprite(a.who,w.querySelector('canvas'),px);sp.play('待机',{loop:true,force:true});
  const FK={'被点一下':'fk-shake','出错被退回':'fk-shake','交回庆祝':'fk-hop','收到任务':'fk-hop','打瞌睡':'fk-breath','思考':'fk-sway','待机2':'fk-sway'};
  sp.onFake=n=>{const b=w.querySelector('.bod');Object.values(FK).forEach(c=>b.classList.remove(c));if(n){const c=FK[n]||(GM[a.who]&&Object.values(GM[a.who]).includes(n)?'fk-hop':'fk-sway');void b.offsetWidth;b.classList.add(c)}};
  const p={a,w,sp,bod:w.querySelector('.bod'),bub:w.querySelector('.bub'),taps:0,tt:0,sleep:false,done:false};p.bub.style.borderColor=d.c;P.push(p);bindTouch(i)});
 function setSt(i,t,pc,run){const p=P[i];const st=p.w.querySelector('[data-st]');if(st){st.textContent=t;st.style.color=run?'':DATA[p.a.who].c}const bar=p.w.querySelector('.bar');if(bar){bar.classList.toggle('run',!!run);if(pc!=null)bar.firstChild.style.width=pc+'%'}}
 /* 触摸：点一下 / 连点 / 长按 */
 function bindTouch(i){const p=P[i];let lp=null,sx=0,sy=0,px0=0,dirx=0,rev=0,path=0,longed=false,moved=false;
  p.w.addEventListener('contextmenu',e=>e.preventDefault());
  p.w.addEventListener('pointerdown',e=>{au();lastTouch=performance.now();longed=false;moved=false;sx=px0=e.clientX;sy=e.clientY;dirx=0;rev=0;path=0;ripple(i,sx,sy);try{p.w.setPointerCapture(e.pointerId)}catch(_){}
   lp=setTimeout(()=>{if(!moved){longed=true;gesture(i,'long',sx,sy)}},520)});
  p.w.addEventListener('pointermove',e=>{if(lp===null)return;const dx=e.clientX-px0;path+=Math.abs(dx);if(Math.abs(e.clientX-sx)>10||Math.abs(e.clientY-sy)>10){moved=true;clearTimeout(lp)}
   if(Math.abs(dx)>6){const d=Math.sign(dx);if(dirx&&d!==dirx)rev++;dirx=d;px0=e.clientX}});
  const end=e=>{clearTimeout(lp);if(lp===null)return;lp=null;if(longed)return;const dx=e.clientX-sx,dy=e.clientY-sy;
   if(rev>=2&&path>60)return gesture(i,'rub',e.clientX,e.clientY);
   if(Math.abs(dy)>36&&Math.abs(dy)>Math.abs(dx))return gesture(i,dy<0?'up':'down',e.clientX,e.clientY);
   if(!moved)onTap(i,e.clientX,e.clientY)};
  p.w.addEventListener('pointerup',end);p.w.addEventListener('pointercancel',()=>{clearTimeout(lp);lp=null})}
 function gesture(i,g,x,y){const n=(GM[P[i].a.who]||{})[g];lastTouch=performance.now();sel(i);if(n&&P[i].sp.has(n))return doAct(i,n,{x,y,prio:3});
  vib(HAP[g]);SFX.pop();P[i].sp.play('交回庆祝',{prio:3});squash(i);bubble(i,(n?((L(i).inter||{})[n]+'\n（这个动作还在画哦）'):pick(L(i).long||L(i).tap)),{talk:false});fx(i,['♥','✦'],4,x,y)}
 function sel(i){P.forEach((q,j)=>q.w.classList.toggle('sel',j===i));cur=i}
 let cur=0;
 function wake(i){const p=P[i];if(!p.sleep)return false;p.sleep=false;p.sp.setBase(p.a.status==='running'&&!p.done?'干活':'待机');p.sp.play('被点一下',{force:true});bubble(i,pick(L(i).wake)||pick(L(i).tap),{talk:false});squash(i,'shake');return true}
 const L=i=>DATA[P[i].a.who].lines;
 const gk=(i,n)=>{const g=GM[P[i].a.who]||{};return Object.keys(g).find(k=>g[k]===n)};
 function doAct(i,n,o){o=o||{};const p=P[i];if(!p.sp.has(n)&&!o.fb)return false;if(n!=='被点一下')wake(i);const g=gk(i,n);vib(HAP[n]||HAP[g]||[15,40,15]);if(g){SFX.pop();fx(i,['♥','♡','✦'],5,o.x,o.y)}else if(n==='交回庆祝'){SFX.done();fx(i,['★','✦','♪'],5)}else if(n==='出错被退回'){SFX.mad();fx(i,['!','#'],3)}else SFX.tap(p.a.who);p.sp.play(n,{prio:o.prio||5,force:true});squash(i,n==='出错被退回'?'shake':'sq');const ln=(L(i).inter||{})[n]||pick((L(i).acts||{})[n]);if(ln)bubble(i,ln,{talk:false});return true}
 function onTap(i,x,y){const p=P[i];const now=performance.now();if(now<(p.cool||0)){p.burst=(p.burst||3)+1;squash(i,'shake');vib(HAP['被点一下']);if(p.burst%3===0)bubble(i,'……已经被戳了 '+p.burst+' 下了，我都记着 (╬￣皿￣)',{talk:false});p.cool=now+900;return}p.burst=0;squash(i);
  if(wake(i)){vib(HAP['被点一下']);return}
  p.taps=(now-p.tt<380)?p.taps+1:1;p.tt=now;
  if(p.taps>=3){p.taps=0;p.cool=now+1500;vib(HAP['出错被退回']);SFX.mad();squash(i,'shake');p.sp.play(p.sp.has('出错被退回')?'出错被退回':'思考',{force:true});bubble(i,pick(L(i).mad),{talk:false});fx(i,['!','#','!!'],4);return}
  if(p.taps===2){vib(HAP['说话']);SFX.tap(p.a.who);p.sp.play('说话',{force:true,prio:3});bubble(i,pick(L(i).acts['说话']),{talk:false});return}
  vib(HAP['被点一下']);SFX.tap(p.a.who);p.sp.play(i===0&&!p.sp.has('被点一下')?'说话':'被点一下',{prio:3,force:true});bubble(i,pick(L(i).tap),{talk:false});fx(i,GLY[p.a.who],3,x,y);openCard(i)}
 function onLong(i,x,y){const p=P[i];vib([15,40,15]);SFX.pop();wake(i);
  const inter=Object.keys(L(i).inter||{}).filter(n=>p.sp.has(n));
  if(!inter.length){p.sp.play('交回庆祝',{prio:3});bubble(i,pick(L(i).long)||pick(L(i).tap));fx(i,GLY[p.a.who],5);return}
  const n=pick(inter);p.sp.play(n,{prio:3,force:true});bubble(i,L(i).inter[n],{talk:false});fx(i,['♥','♡','✦'],6,x,y)}
 /* 报告卡 */
 function bindOf(i,n){const g=gk(i,n);const k=g?IKEYS[g]:KEYS[n];return (g?GL[g]:(BASEBIND[n]||''))+(k?' · '+k:'')}
 function openCard(i){cur=i;const p=P[i],a=p.a,d=DATA[a.who];P.forEach((q,j)=>q.w.classList.toggle('sel',j===i));
  if(i===0){const tot=agents.reduce((x,y)=>x+(y.tokens||0),0);$('xc').innerHTML=`<div class="card"><div class="nm" style="font-size:15px">小克的总账</div>${agents.map(g=>{const dd=DATA[g.who];const pc=tot?Math.round((g.tokens||0)/tot*100):0;return `<div style="display:flex;align-items:center;gap:8px;margin:6px 0;font-size:12px"><span style="width:88px">${esc(dd.n)}·${esc(g.job||'')}</span><span style="flex:1;height:8px;background:var(--bg-neutral,#eee);border-radius:4px;overflow:hidden"><i style="display:block;height:100%;width:${pc}%;background:${dd.c}"></i></span><span style="width:52px;text-align:right">${((g.tokens||0)/1e4).toFixed(1)}万</span></div>`}).join('')}${(cfg.summary||[]).map(t=>`<div class="li">${esc(t)}</div>`).join('')}<div class="row" style="margin-top:8px"><button data-read>听总结</button></div><div class="job" style="margin-top:10px">全部动作（下面小字是绑定的手势 · 键盘键）</div><div class="row" style="justify-content:flex-start;margin-top:4px">${Object.keys(L(0).acts).map(n=>P[0].sp.has(n)?`<button data-act="${esc(n)}">${esc(n)}<span class="bk">${esc(bindOf(0,n))}</span></button>`:`<button disabled title="明天重画后补上" style="opacity:.45">${esc(n)}<span class="bk">待画</span></button>`).join('')}</div></div>`;
   $('xc').querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{SFX.pop();doAct(0,b.dataset.act,{prio:6})});
   $('xc').querySelector('[data-read]').onclick=()=>{P[0].sp.play('说话');bubble(0,cfg.summary_say||(cfg.summary||[]).join('。'))};return}
  const inter=Object.keys(L(i).inter||{}).filter(n=>p.sp.has(n));
  $('xc').innerHTML=`<div class="card"><div class="nm" style="font-size:15px;color:${d.c}">${esc(d.n)}·${esc(a.job||'')} 的报告</div><div class="job">${esc(a.task||'')}</div><div class="kv"><div>模型<b>${esc(a.model||d.model)}</b></div><div>消耗<b>${(a.tokens||0).toLocaleString()}</b></div><div>耗时<b>${a.secs||0}s</b></div><div>状态<b>${a.status==='running'&&!p.done?'干活中':'已交回'}</b></div></div>${(a.report||[]).map(t=>`<div class="li">${esc(t)}</div>`).join('')}<div class="row" style="margin-top:8px"><button data-read>听她念</button></div><div class="job" style="margin-top:10px">全部动作（下面小字是绑定的手势 · 键盘键）</div><div class="row" style="justify-content:flex-start;margin-top:4px">${Object.keys(L(i).acts).map(n=>p.sp.has(n)?`<button data-act="${esc(n)}">${esc(n)}<span class="bk">${esc(bindOf(i,n))}</span></button>`:`<button disabled title="还没画" style="opacity:.45">${esc(n)}<span class="bk">待画</span></button>`).join('')}</div></div>`;
  $('xc').querySelector('[data-read]').onclick=()=>{p.sp.play('说话');bubble(i,(a.report||[]).join('。')||'还没有报告。')};
  $('xc').querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{SFX.pop();wake(i);doAct(i,b.dataset.act,{prio:6})});
  $('xc').querySelectorAll('[data-int]').forEach(b=>b.onclick=()=>{SFX.pop();vib(15);wake(i);p.sp.play(b.dataset.int,{prio:3,force:true});bubble(i,L(i).inter[b.dataset.int],{talk:false});fx(i,['♥','✦'],4)})}
 /* 闲时行为：随机小动作、自言自语、没人理就打瞌睡 */
 let workT=setInterval(()=>{if(!el.isConnected)return clearInterval(workT);P.forEach(p=>{if(p.a.status==='running'&&p.working&&!p.sleep){p.flip=!p.flip;p.sp.setBase(p.flip?'思考':'干活');const i=P.indexOf(p);if(Math.random()<.35)bubble(i,pick(L(i).acts[p.flip?'思考':'干活']),{voice:false,talk:false})}})},DUR*2);
 let idleT;function idleLoop(){clearTimeout(idleT);idleT=setTimeout(()=>{if(!el.isConnected)return;const quiet=performance.now()-lastTouch;
  const cands=P.map((p,i)=>i).filter(i=>!P[i].sp.busy&&!P[i].sleep&&!(P[i].a.status!=='done'&&P[i].working));
  if(cands.length){const i=pick(cands),p=P[i];
   if(quiet>25000&&L(i).sleep.length&&p.sp.has('打瞌睡')&&Math.random()<.5){p.sleep=true;p.sp.setBase('打瞌睡');bubble(i,pick(L(i).acts['打瞌睡']||L(i).sleep),{voice:false,talk:false});fx(i,['z','Z'],2);SFX.snore()}
   else if(Math.random()<.55){p.sp.play('待机2',{prio:1});if(Math.random()<.6)bubble(i,pick(Math.random()<.5?L(i).idle:(L(i).acts['待机2']||L(i).idle)),{voice:false,talk:false})}}
  if(!rested&&performance.now()-mountAt>45*60e3){rested=true;P[0].sp.play('交回庆祝',{prio:3});bubble(0,'早上好，盯屏幕好久了，起来走走、喝口水 (￣ー￣)');const io=P.findIndex(q=>q.a.who==='op');if(io>0)setTimeout(()=>bubble(io,'坐姿！还有，眼睛要休息 (｀ヘ´)',{voice:false}),3500)}
  P.forEach((p,i)=>{if(p.sleep&&Math.random()<.5)fx(i,['z','Z'],1)});idleLoop()},5000+Math.random()*5000)}
 function tick(){if(!el.isConnected)return;P.forEach(p=>p.sp.draw());requestAnimationFrame(tick)}requestAnimationFrame(tick);
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 function cnt(to,ms){const t0=performance.now();const f=n=>{const q=Math.min((n-t0)/ms,1);$('xt').textContent=(to*q/1e4).toFixed(1);if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
 const greet=()=>{const h=new Date().getHours();return h<5?'这么晚了还不睡？早上好你给我躺好 (￣^￣)':h<10?'早上好～今天也在我眼皮底下乖乖的哦 (￣▽￣)':h<12?'上午好，早上好今天打算干点什么？( ˘ω˘ )':h<14?'饭点了，早上好先去吃饭 (｀・ω・´)':h<18?'下午好，困了就喝口水 (´・ω・)っ旦':h<23?'晚上好，今天辛苦啦 (*´ω｀*)':'都几点了，早上好早点睡 (－_－)'};
 const mountAt=performance.now();let rested=false;
 let runId=0;
 async function run(){const id=++runId;au();if(window.speechSynthesis)speechSynthesis.cancel();$('xc').innerHTML='';$('xt').textContent='0.0';
  P.forEach((p,i)=>{p.done=false;p.sleep=false;p.working=false;if(p.a._st)p.a.status=p.a._st;else p.a._st=p.a.status;p.sp.setBase('待机');bubble(i,'');if(i)setSt(i,'待命',0)});
  if(cfg.greet!==false&&!P.greeted){P.greeted=true;bubble(0,greet(),{voice:false});await wait(2200);if(id!==runId)return}
  const K=P[0].sp;K.play('收到任务',{force:true,then:'说话'});SFX.go();vib(30);
  bubble(0,cfg.dispatch_say||('出发！'+agents.map(a=>DATA[a.who].n+(a.task?'去'+a.task:'')).join('，')+'。'));
  $('xp').textContent='分身干活中';await wait(1100);if(id!==runId)return;
  for(let i=1;i<P.length;i++){const p=P[i];p.sp.setBase('干活');p.sp.play('收到任务',{force:true});squash(i);SFX.pop();setSt(i,'收到',12);fx(i,['!'],1);await wait(380);if(id!==runId)return}
  await wait(DUR-300);if(id!==runId)return;K.setBase('待机');
  for(let i=1;i<P.length;i++){P[i].working=true;setSt(i,'干活中',null,true);bubble(i,'',{think:true})}
  await wait(DUR*1.1);if(id!==runId)return;
  for(let i=1;i<P.length;i++){const p=P[i];if(p.a.status!=='retry')continue;p.sp.play('出错被退回',{force:true});squash(i,'shake');SFX.mad();vib([30,30,30]);fx(i,['!','?'],3);setSt(i,'被退回，重做中',30,true);bubble(i,p.a.retry_say||pick(L(i).acts['出错被退回']),{voice:false,talk:false});p.a.status='running';await wait(900)}
  await wait(DUR*.6);
  const allDone=agents.every(a=>a.status!=='running');
  for(let i=1;i<P.length;i++){if(id!==runId)return;const p=P[i];if(p.a.status==='running')continue;p.done=true;p.working=false;p.sp.setBase('待机');{const MD={'开心':['交回庆祝',['♥','★']],'委屈':['出错被退回',['💧']],'生气':['出错被退回',['#','!']],'思考':['思考',['?']],'惊讶':['被点一下',['!']]};const md=MD[p.a.mood]||['交回庆祝',['★','✦','♪']];p.sp.play(md[0],{force:true});fx(i,md[1],5)}squash(i);setSt(i,'已交回',100);SFX.done();vib([40,40,40]);bubble(i,p.a.bye||L(i).bye,{voice:false});await wait(900)}
  if(id!==runId)return;if(!allDone){cnt(agents.reduce((x,y)=>x+(y.tokens||0),0),900);$('xp').textContent='还有分身在干活';return}
  K.play('交回庆祝',{force:true});squash(0);SFX.fin();vib([60,40,60,40,160]);fx(0,['★','✦','♥'],7);cnt(agents.reduce((x,y)=>x+(y.tokens||0),0),900);$('xp').textContent='分身已全部交回';
  await wait(1000);if(id!==runId)return;bubble(0,cfg.finish_say||'全部交回！点她们看报告，点我看总账。');lastTouch=performance.now()}
 const tg=(id,key)=>{const b=$(id);const r=()=>{b.style.opacity=S[key]?1:.45};b.onclick=()=>{S[key]=!S[key];if(key==='voi'&&!S.voi&&window.speechSynthesis)speechSynthesis.cancel();r()};r()};tg('xbS','snd');tg('xbV','vib');tg('xbT','voi');
 window.addEventListener('keydown',e=>{if(!el.isConnected||e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=e.key.toUpperCase();
  if(/^[1-6]$/.test(k)&&P[+k-1]){sel(+k-1);openCard(+k-1);return}
  if(k==='ARROWRIGHT'||k==='ARROWLEFT'){const j=(cur+(k==='ARROWRIGHT'?1:P.length-1))%P.length;sel(j);openCard(j);return}
  const g=Object.keys(IKEYS).find(x=>IKEYS[x]===k);if(g)return gesture(cur,g);
  const n=Object.keys(KEYS).find(x=>KEYS[x]===k);if(n){doAct(cur,n,{prio:6,fb:true})}});
 $('xbR').onclick=run;run();idleLoop();
 return{run,update(c){Object.assign(cfg,c);if(c.agents){c.agents.forEach((a,j)=>{const p=P[j+1];if(!p)return;Object.assign(p.a,a);if(a.status==='done'&&!p.done){p.done=true;p.sp.setBase('待机');p.sp.play('交回庆祝',{force:true});setSt(j+1,'已交回',100);SFX.done();fx(j+1,['★','✦'],4);bubble(j+1,a.bye||L(j+1).bye)}})}}};
}
window.XKBoard={mount,DATA,Sprite,LOADLOG};
})();
