/* ==========================================================================
   PORTFOLIO INTERACTIVE CONTROLLER & VERIFIED DESIGN DATA
   100% Self-Contained (Works Offline via file:// or http://localhost)
   ========================================================================== */

const SSR_CHARACTERS = [
  {
    id: "1001",
    key: "sophia",
    name: "索菲亚",
    en: "Sophia · ソフィア",
    element: "火属性",
    elColor: "#E55A3C",
    elGlow: "rgba(229, 90, 60, 0.30)",
    elChip: "rgba(229, 90, 60, 0.24)",
    portrait: "assets/ssr_fire_sophia.webp",
    age: "17 岁",
    race: "人类（帕斯涅族流亡灵魂）",
    region: "兰顿王国 / 前圆环教派",
    role: "平衡 · 邪术士（流火之环）",
    identity: "兰顿冒险小队成员 / 前圆环教派特务",
    internal: {
      surface: "总是挂着柔和腼腆的微笑，发间常年别着素白花束，谈吐礼貌而细致。能敏锐辨认各类魔力波动，举止宛如温顺的见习修女，很难让人联想到危险的邪能魔法。",
      core: "在冷酷的特务训练与无尽的伪装中，始终保留着对平凡温暖的渴望。灵魂深处隐约涌动着帕斯涅族流亡的宿命与哀愁，却仍愿为真正珍视之人违逆命令。",
      contrast: "外表清纯柔弱、说话轻声细语，施法时却能毫不犹豫地唤出吞噬一切的邪能业火；嘴上说着任务至上，看到盛开的花海时又会像普通少女般挪不开眼。",
      toPlayer: "最初奉命潜伏在艾尔身侧，却在并肩冒险的日夜里真正敞开心扉。即便曾因立场被迫背离，也宁愿孤身坠入黑暗空间，换取艾尔与同伴安然脱险。"
    },
    publicFiles: [
      {
        title: "角色档案 1（基础公开 · 表层悬念钩子）",
        text: "在兰顿冒险公会大厅与艾尔结识的神秘少女。她不仅对各类魔法气息有着惊人的辨识力，更通晓诸多领域的术式。与那副清纯柔美的邻家少女容貌截然不同，她在实战中最得心应手的竟是令人忌惮的邪能魔法。发间常年缀着白色花束，每当途经花海便会露出近乎执念的向往。"
      },
      {
        title: "角色档案 2（进阶解锁 · 卧底反转与救赎）",
        text: "她的真实身份是圆环教派执行官沙米尔的养女，自幼与同伴维基米斯一同被当作冷血特务培养。为完成教派密令，她长期蛰伏在艾尔的小队中，亲手夺取四颗虚空宝石致使魔君诺维克复苏。然而在生死抉择的刹那，她为挽救一路同行的伙伴临阵倒戈，独自留在魔君构筑的黑暗空间中生死未卜；而那份与生俱来的孤寂，也隐隐呼应着她帕斯涅族流亡灵魂的久远记忆。"
      },
      {
        title: "人物背景总括（项目内核心锚点）",
        text: "原为圆环教派培养的邪能特务，背负帕斯涅族流亡灵魂的宿命，在背叛与救赎的烈焰中为守护同伴甘愿坠入黑暗。"
      }
    ],
    voiceDirection: "清澈柔缓的少女音，日常轻声细语带几分拘谨温柔；咏唱邪能奥义时声线骤然沉静幽冷，隐隐透出决绝与悲悯。",
    quotes: [
      { scene: "加入（抽卡）", mood: "柔和略带试探", text: "你好，我是索菲亚。虽然擅长的魔法可能有点……不太讨喜，但如果能帮上你的忙，请随时依靠我吧。" },
      { scene: "战斗开始", mood: "沉静专注", text: "魔力气息已经锁定了。大家退后一点，别被我的邪能火流灼伤哦。" },
      { scene: "奥义释放", mood: "决绝凛然", text: "以业火焚尽苦痛，以余温抚平伤痕——盛开吧，辉煌业火！" },
      { scene: "战斗胜利", mood: "如释重负地微笑", text: "太好了，大家都平安无事。等这趟委托结束，我们顺路去看看城外的花海吧？" },
      { scene: "代表语录", mood: "轻叹而真诚", text: "无论过去双手沾染过多少灰暗的火焰，只要还能照亮你前行的路，这些花朵就不会白白枯萎。" }
    ]
  },
  {
    id: "1007",
    key: "wataru",
    name: "渡",
    en: "Wataru · 渡",
    element: "火属性",
    elColor: "#E55A3C",
    elGlow: "rgba(229, 90, 60, 0.30)",
    elChip: "rgba(229, 90, 60, 0.24)",
    portrait: "assets/ssr_fire_wataru.webp",
    age: "24 岁",
    race: "人类",
    region: "苏夏国（四海漂泊）",
    role: "攻击 · 剑士（名刀：飞炎）",
    identity: "苏夏国流浪剑客 / 飞炎佩刀者",
    internal: {
      surface: "背负旧竹笠、腰悬浊酒葫芦，一袭红黑侠客衣袂随风翻飞。平日神色清冷疏离、寡言少语，眼神如同秋末飘落的红叶般沉静，透着拒人千里的孤高。",
      core: "历经门派倾覆与世态炎凉，早已看淡浮名与恩怨，唯独未曾熄灭心中斩断不公的侠义星火。她四海漂泊并非逃避，而是以刀修心、以战「渡己」。",
      contrast: "嘴上总说着“漂泊者不留羁绊”，却常在驿站酒馆悄悄替素昧平生的落魄旅人结清酒钱；高马尾上别着的那朵小红花，其实是故乡小女孩赠她的护身符。",
      toPlayer: "最初只是顺路同行，却在艾尔身上看到了久违的赤子之心。虽然依旧话不多、不善表达关切，但只要艾尔遇险，她鞘中蓄满的杀意便会在瞬息间燎原而出。"
    },
    publicFiles: [
      {
        title: "角色档案 1（基础公开 · 东方刀客剪影）",
        text: "来自东方古国苏夏的流浪女剑客，自称「渡」，无门无派，唯佩一柄名为「飞炎」的赤锋长刀与一壶烈酒。她行踪如云烟般捉摸不定，常在风雪或残阳中独行。刀未出鞘时静若枯叶，一旦起势便杀意冲霄，连斩之下星火如潮。"
      },
      {
        title: "角色档案 2（进阶解锁 · 灰烬与红花发簪）",
        text: "渡曾是苏夏国隐世火剑一脉最具天赋的传人，却在成年那年亲历师门因争夺秘传而自相残杀，一夜之间满门化为灰烬。从火海中侥幸生还的她，带走了尚带余温的残刀「飞炎」与一名幸存女童递来的红花发簪，踏上横渡米拉大陆的漫长漂泊，将执念凝为「渡己」剑意。"
      },
      {
        title: "关键人际锚点（内部协同表）",
        text: "与同出东方的绝顶武者「赤兔」互为劲敌与旧识（一孤高清冷、一豪迈张扬，偶遇痛饮切磋）；视主角艾尔为难得令漂泊之心萌生归属感的同行者。"
      }
    ],
    voiceDirection: "清冷低雅、略带江湖疏离感的沉静女声，日常语速平缓克制；拔刀奥义时气息骤凝，吐字如裂帛斩风般凌厉。",
    quotes: [
      { scene: "加入（抽卡）", mood: "淡然颔首", text: "我名唤渡，不过是一介四海漂泊的佩刀人。你若要去往风雪更盛之处，便借你一程刀光吧。" },
      { scene: "战斗开始", mood: "冷静敛神", text: "起势，星火微明……刀已半出鞘，劝你莫要轻举妄动。" },
      { scene: "奥义释放", mood: "凛冽决绝", text: "一叶知秋，一火燎原！斩尽虚妄——剑意·燎原！" },
      { scene: "战斗胜利", mood: "轻拭刀锋收鞘", text: "胜负已分，尘埃落定。……嗯？这壶酒还温着，若不嫌辛辣，分你半盏。" },
      { scene: "代表语录", mood: "望向远方低语", text: "世人都道拔刀是为了渡人，其实不然。我走过这许多万里路，不过是在茫茫红尘里，寻一处能渡己的归舟。" }
    ]
  },
  {
    id: "2001",
    key: "sera",
    name: "赛拉",
    en: "Sera · セラ",
    element: "风属性",
    elColor: "#2FA37C",
    elGlow: "rgba(47, 163, 124, 0.30)",
    elChip: "rgba(47, 163, 124, 0.24)",
    portrait: "assets/ssr_wind_sera.webp",
    age: "19 岁",
    race: "兽人族（具兽耳与尾巴）",
    region: "兰顿王国 · 皇家科学院",
    role: "特殊 · 法师（古咒文典籍）",
    identity: "兰顿皇家科学院外籍研究员（专攻古代文字）",
    internal: {
      surface: "带着学者特有的认真与轻微神经质，捧着「古咒文典籍」时语速飞快、条理分明；可一旦察觉旁人视线落在自己晃动的兽耳和尾巴上，立刻炸毛喝止。",
      core: "对米拉大陆上古文献与失落咒语怀有纯粹而执着的求知欲，以“外籍研究员”身份立足兰顿皇家科学院，暗暗憋着一口气要凭真才实学赢得所有人认可。",
      contrast: "在古文字破译领域有着不容置疑的权威与高冷学术范，却唯独对“被摸耳朵和尾巴”毫无抵抗力——哪怕嘴上厉声警告，专心查资料时尾巴仍会诚实摇晃。",
      toPlayer: "把主角视作能带回一线遗迹石板与失落铭文的珍贵搭档。虽然总叮嘱别乱碰耳朵，却会在主角受伤或困惑时毫不吝啬地翻出压箱底的古籍术式相助。"
    },
    publicFiles: [
      {
        title: "角色档案 1（基础公开 · 兽耳古文学者）",
        text: "被兰顿皇家科学院破格聘任的外籍研究员，专攻上古文字与失落咒语破译。平日总是埋首于厚重的「古咒文典籍」之间，凭借惊人的记忆力与推演速度解析古代铭文，并将尘封千年的风系古术式重新带回现代战场。"
      },
      {
        title: "角色档案 2（进阶解锁 · 外籍身份与学术自尊）",
        text: "尽管院内保守派偶有质疑她的兽人出身，却无人能撼动她在古代文献破译上的不可替代性。她坚信每一枚残缺的字符里都藏着先人的呼吸与秘密，也正是这份纯粹的热爱，让她在面对危险的远古遗迹时依然义无反顾。"
      }
    ],
    voiceDirection: "清脆敏锐的少女学者音，讲起古代文献时自信流畅；一旦被触碰雷区（耳朵与尾巴），语调会瞬间拔高带点炸毛羞恼。",
    quotes: [
      { scene: "加入（抽卡）", mood: "认真带警觉", text: "兰顿皇家科学院外籍研究员赛拉，专攻是古代文字……住手！耳朵和尾巴都不许摸！" },
      { scene: "战斗开始", mood: "专注果决", text: "古咒文校对完毕——别挡着我的视线，正好拿你们验证一下新破译的风系术式！" },
      { scene: "奥义释放", mood: "高昂咏唱", text: "听凭远古铭文苏醒，化作撕裂长空的疾风吧——「古咒文典籍」，全章解放！" },
      { scene: "战斗胜利", mood: "得意轻快", text: "呵，文献记载果然分毫不差！……喂，你刚才是不是又盯着我的尾巴看？" },
      { scene: "代表语录", mood: "痴迷专注", text: "每一枚古代字符里都藏着先人的呼吸与秘密。如果哪天你在遗迹里捡到看不懂的石板，一定要第一个拿给我看哦。" }
    ]
  },
  {
    id: "3001",
    key: "snezana",
    name: "斯涅扎娜",
    en: "Snezana · 斯涅扎娜",
    element: "水属性",
    elColor: "#3B8EE0",
    elGlow: "rgba(59, 142, 224, 0.30)",
    elChip: "rgba(59, 142, 224, 0.24)",
    portrait: "assets/ssr_water_snezana.webp",
    age: "秘密（少女姿态）",
    race: "人类（克洛尼亚皇室）",
    region: "克洛尼亚（现隐居游历民间）",
    role: "水系双刃 · 游侠刺客",
    identity: "隐居于民间的克洛尼亚皇室公主",
    internal: {
      surface: "平日笑容轻快俏皮、四处游历民间，仿佛毫无身份包袱的自由旅人，习惯用打趣和轻盈的语调化解一切严肃话题。",
      core: "背负着失去重要故友后的深层创伤——如同传说里“动了真心就会融化消失的雪姑娘”，她害怕再次建立珍贵羁绊后会再度失去，因此以潇洒随性作为情绪盔甲。",
      contrast: "挥舞双刃时寒芒冷冽、速战速决，收刀后却马上想着去镇上找点热乎点心；越是笑着说“雪姑娘只是骗人的故事”，尾音越透出一丝不易察觉的寂寞。",
      toPlayer: "起初故意隐瞒皇室来历、以自由人身份结伴同行，却在一次次并肩作战中逐渐卸下防备，小心翼翼地允许自己重新信任这份温暖。"
    },
    publicFiles: [
      {
        title: "角色档案 1（基础公开 · 民间自由旅人）",
        text: "身披雪白毛领斗篷、惯使一对短刃的神秘少女，自称是在民间四处溜达看风景的自由人。她身手矫健轻盈，战斗风格干脆利落，总爱在解决麻烦后第一时间拉着同伴去镇上寻觅热乎的甜点。"
      },
      {
        title: "角色档案 2（进阶解锁 · 融化的雪姑娘）",
        text: "她真实的血脉连着遥远的克洛尼亚皇室。那些被她刻意回避的旧名字与往事，化作她奥义中凄美冷冽的寒芒——纵使冰雪终会因温暖而消融，她仍在学习如何鼓起勇气，再次珍藏一份真心。"
      }
    ],
    voiceDirection: "清脆带俏皮尾音的少女音，平时语调轻盈洒脱像在打趣，但在提及旧友与克洛尼亚往事时会骤然轻落，透出一丝难以察觉的寂寞与寒意。",
    quotes: [
      { scene: "加入（抽卡）", mood: "轻快俏皮", text: "叫我斯涅扎娜就好啦！别打听什么来历，反正现在我只是个在民间四处溜达的自由人～" },
      { scene: "战斗开始", mood: "从容锐利", text: "哎呀，非要挡路吗？那就速战速决，可别耽误我去下一站看风景。" },
      { scene: "奥义释放", mood: "凄美冷冽", text: "纵使冰雪终会因温暖而消融——这一瞬的寒芒，便刻作「融化的爱」吧！" },
      { scene: "战斗胜利", mood: "轻松微笑", text: "搞定！偶尔活动一下筋骨倒也不错。走吧，今天去镇上找点热乎的点心吃？" },
      { scene: "代表语录", mood: "低落自嘲", text: "听说雪姑娘动了真心就会融化消失……哈哈，骗人的故事罢了。只是有些旧名字，现在还是别提起来比较好吧。" }
    ]
  },
  {
    id: "4001",
    key: "demona",
    name: "戴蒙娜·瓦尔基里",
    en: "Demona Valkyrie",
    element: "土属性",
    elColor: "#CA9238",
    elGlow: "rgba(202, 146, 56, 0.30)",
    elChip: "rgba(202, 146, 56, 0.24)",
    portrait: "assets/ssr_earth_demona.webp",
    age: "20 岁",
    race: "人类（兰顿大贵族）",
    region: "兰顿王国 · 瓦尔基里家",
    role: "防御 · 蛮战士（重器：撼岳）",
    identity: "瓦尔基里家千金 / 近卫骑士团成员 / 远征队飞艇副手",
    internal: {
      surface: "冷傲毒舌、生人勿近，开口常带着几分不耐烦的“嘁”，明确划清界限“除了战斗其他事不要找我，找了也不会理你”。",
      core: "极度厌恶虚伪的贵族做派与肮脏的宫廷纠纷，虽出身显赫却只信奉真刀真枪的硬实力；嘴上嘲讽一切走形式的事物，骨子里恪守战士的骄傲与底线。",
      contrast: "明明是令外人敬畏的瓦尔基里家千金，日常却沉迷修盾、逛竞技场约架；嘴上吐槽被父亲逼着当“废物贵族蹭荣誉的领航员”，真打起来却总稳稳扛在最前。",
      toPlayer: "起初以为勇者大会选拔不过是走形式，对主角颇有审视与挑剔；亲眼见证主角的胆识与实战本领后，虽仍嘴硬冷淡，却由衷认可“你这家伙，果然厉害啊”。"
    },
    publicFiles: [
      {
        title: "角色档案 1（基础公开 · 瓦尔基里冷傲战姬）",
        text: "兰顿王国显赫贵族瓦尔基里家之女，任职于近卫骑士团，惯使重器「撼岳」。她对宫廷礼数与贵族社交嗤之以鼻，平日总是一副冷淡毒舌的模样，只对修补盾牌、竞技场切磋与真正的硬仗提起兴致。"
      },
      {
        title: "角色档案 2（进阶解锁 · 远征飞艇与并肩认可）",
        text: "家族长辈不许她放下身段参加平民云集的勇者大会，却强行将她塞进远征队担任飞艇副手。然而随着与辛·莱特、米兰迪及主角一行并肩踏上征途，这位口硬心软的战姬用「撼岳」挡下无数致命攻势，也破天荒地向主角道出难得的赞许。"
      }
    ],
    voiceDirection: "清冷低沉、略带傲气与不耐烦尾音的飒爽女声，嘲讽贵族做派时尖锐毒舌，认可强者或进入战斗时短促有力、干脆利落。",
    quotes: [
      { scene: "加入（抽卡）", mood: "冷淡傲慢", text: "叫我戴蒙娜就好了……除了战斗其他事不要找我，找了也不会理你。" },
      { scene: "战斗开始", mood: "不屑凛然", text: "嘁……就这种程度的对手，也值得我把刚补好的盾牌亮出来吗？" },
      { scene: "奥义释放", mood: "霸气震慑", text: "全都给我站稳了——见证瓦尔基里真正的力量吧，「撼岳」崩裂！" },
      { scene: "战斗胜利", mood: "嘴硬认可", text: "哼，不过如此。……算了，你这家伙刚才那几下，倒也果然厉害啊。" },
      { scene: "代表语录", mood: "冷笑直率", text: "我对肮脏的宫廷纠纷和废物贵族那套毫无兴趣。有空在这闲聊，不如跟我去竞技场过两招。" }
    ]
  },
  {
    id: "4014",
    key: "yuegongyao",
    name: "月宫瑶",
    en: "Yuegong Yao",
    element: "土属性",
    elColor: "#CA9238",
    elGlow: "rgba(202, 146, 56, 0.30)",
    elChip: "rgba(202, 146, 56, 0.24)",
    portrait: "assets/ssr_earth_yuegongyao.webp",
    age: "17 岁",
    race: "人类",
    region: "苏夏国出身 · 米拉大陆巡演团",
    role: "特殊 · 吟游诗人（星耀偶像·鸣光闪烁）",
    identity: "风靡米拉大陆的星耀巡演偶像吟游诗人",
    internal: {
      surface: "扎着茶金双马尾、点缀硕大星芒发饰的元气美少女，笑起来露出甜美小虎牙，手持复古麦克风魔杖“星耀偶像·鸣光闪烁”，走到哪里都能瞬间炒热全场。",
      core: "拥有近乎顽固的专业精神与热烈梦想，坚信歌声与舞台不只是消遣，更是能在动荡时代照亮人心的星火。面对低谷从不轻言放弃，总用百分百笑容回应期待。",
      contrast: "台上光芒万丈、仿佛天生为聚光灯而生，台下却是个极度认真的努力派——会为了一句转音和一段舞步反复排练到深夜，把歌迷手写信珍藏在苏夏雕花木匣里。",
      toPlayer: "将艾尔视为照亮自己舞台的头号知音与“闪耀的双子星”，毫不掩饰满腔热情与依赖，发誓要把最棒的安可曲献给这位命定搭档。"
    },
    publicFiles: [
      {
        title: "角色档案 1（基础公开 · 舞台音浪吟游诗人）",
        text: "出身东方苏夏国、风靡米拉大陆各大城邦的顶级巡演偶像吟游诗人。她将苏夏乐律与大陆咏唱魔法融为一体，以特制麦克风魔杖掀起席卷战场的“舞台音浪”，在欢快节拍下层层叠加全队增益，直至引爆全场“CLIMAX！”。"
      },
      {
        title: "角色档案 2（进阶解锁 · 命定双子星）",
        text: "最初只是苏夏边陲小镇爱在月下哼歌的普通少女。为把欢笑带给战乱阴影下的人们，她背起行囊环游大陆。无论观众是一座王城还是寥寥旅人，她都献上最完美的演出；直到遇见艾尔，她的歌声多了一颗只为彼此闪耀的命定之星。"
      }
    ],
    voiceDirection: "元气饱满、自带舞台感染力的清亮偶像少女音，台词节奏明快有乐感；私下谈及梦想与深夜排练时声线柔和真挚。",
    quotes: [
      { scene: "设计定位", mood: "跨文化融合", text: "将东方「苏夏乐律」与西方奇幻「吟游诗人」及「偶像巡演」三要素嫁接，在土属性偏厚重的阵容中打出极高辨识度的活力反差。" },
      { scene: "视觉锚点", mood: "立绘协同", text: "复古金属麦克风魔杖 + 双星芒金翅 + 白金舞台蕾丝裙，与“音浪叠层/CLIMAX爆发”的技能机制高度统一。" },
      { scene: "情感锚点", mood: "羁绊设计", text: "台前闪耀偶像 × 台下雕花木匣珍藏手写信的努力派反差，强化玩家“头号知音 / 双子星”的陪伴认同感。" }
    ]
  },
  {
    id: "5001",
    key: "rufina",
    name: "露菲娜",
    en: "Rufina · ルフィナ",
    element: "光属性",
    elColor: "#E8BA40",
    elGlow: "rgba(232, 186, 64, 0.30)",
    elChip: "rgba(232, 186, 64, 0.24)",
    portrait: "assets/ssr_light_rufina.webp",
    age: "16 岁",
    race: "天使（后天天使）",
    region: "兰顿王国 · 境界局",
    role: "光系守护 · 境界局实习天使",
    identity: "兰顿王国境界局实习天使（绯雪姬门下）",
    internal: {
      surface: "性格开朗活泼、亲和力强，好奇心旺盛，对人类社会的一切都感兴趣，有时会因新鲜事物耽误正事；语调轻快、肢体语言丰富。",
      core: "对自己的天使身份有强烈的荣誉感与责任感，坚信天使存在的意义就是守护他人；极其敬重发掘并培养自己的上司兼师傅绯雪姬。",
      contrast: "日常是天真烂漫、缺乏人类常识闹笑话的甜系少女，战斗时眼神与气质骤然凌厉、施法干脆利落——在境界局文档中，她个人承接的魔物讨伐任务成功率为 100%。",
      toPlayer: "初见时玩家在下水道协助她击败魔物，她将玩家视为可靠战友；随着相处加深，逐渐把玩家当作在人类世界最信任的朋友。"
    },
    publicFiles: [
      {
        title: "角色档案 1（基础公开 · 实习天使与严师）",
        text: "露菲娜时常在想，如果能多呆在师傅身边，一直当实习天使也不错；但每每说出这种想法，师傅绯雪总是毫不留情地打断并训斥她，这让她摸不着头脑。"
      },
      {
        title: "角色档案 2（进阶解锁 · 苍穹之冠的隐忧）",
        text: "作为一名后天天使，露菲娜从未去过天使聚居地「苍穹之冠」。绯雪曾明确叮嘱：即便将来自己任期结束回到那里，也希望露菲娜不要尝试前往——埋下天使阵营内部排斥后天天使的伏笔。"
      },
      {
        title: "角色档案 3（进阶解锁 · 100% 讨伐率）",
        text: "虽然日常常因缺乏常识闹出笑话，但露菲娜的实战能力是同期实习天使中首屈一指的。在有记录的境界局文档中，她个人承接的魔物讨伐任务成功率为百分之百。"
      }
    ],
    voiceDirection: "明亮清澈通透的少女音，有活力但不尖锐。战斗状态音色不变但语气干脆利落、咬字有力；受伤低落时音量收小、气息变短，但不带哭腔。",
    quotes: [
      { scene: "战斗开始", mood: "爽朗坚定", text: "境界局实习天使，露菲娜——奉命应战！" },
      { scene: "奥义释放", mood: "庄严凌厉", text: "以境界局实习天使露菲娜之名——天穹制裁，降临！" },
      { scene: "重伤濒死", mood: "愧疚不甘", text: "师傅……给你丢脸了……对不起……" },
      { scene: "重伤获救", mood: "庆幸感谢", text: "呼……刚才真是差点就死了……谢谢你们！" },
      { scene: "战斗胜利", mood: "开心带后怕", text: "任务完成！露菲娜，没有辜负使命！……呼，好险好险。" }
    ]
  },
  {
    id: "6003",
    key: "cepes",
    name: "采佩什",
    en: "Cepes · 采佩什",
    element: "暗属性",
    elColor: "#9B6BF2",
    elGlow: "rgba(155, 107, 242, 0.32)",
    elChip: "rgba(155, 107, 242, 0.25)",
    portrait: "assets/ssr_dark_cepes.webp",
    age: "19 岁",
    race: "恶魔混种",
    region: "前嘉诺德帝国 → 兰顿王国军",
    role: "暗系强攻 · 特种游击指挥官",
    identity: "前嘉诺德帝国第三特种野战游击部队“穿刺者”指挥官",
    internal: {
      surface: "举止干练，带有明显的军人气质。站立时脊背挺直、目光锐利，对周围环境观察细致入微；与人交谈措辞简洁直接，不客套不绕弯。",
      core: "一生都在“不被接纳”中度过。在帝国军中，她和部队只是被当作一次性消耗品；被放弃救援的那天让她彻底看清并离开。加入兰顿后首次被当作“人才”而非“弃子”，但戒备仍未完全放下。",
      contrast: "战场上冷酷凌厉的“穿刺者”指挥官，私下却随身带着一个破旧布偶小熊——幼年同被流放的混种孩子所赠，缝线松了无数次、她亲手补了无数次，从未想过扔掉。",
      toPlayer: "下属对指挥官的态度——恭敬但不谄媚，服从但有主见。因曾亲历上级愚蠢决策导致部下送死，会在必要时直言不讳地提出战术反对意见。"
    },
    publicFiles: [
      {
        title: "角色档案 1（基础公开 · 恶魔角与偏见）",
        text: "采佩什的恶魔角不是装饰品，而是混种血统的证明。年幼时她曾试图用布条把角缠起来藏进头发，直到角根皮肤磨破发炎才明白：那些歧视她的人，从来不需要看到她的角才歧视她。"
      },
      {
        title: "角色档案 2（进阶解锁 · 唯一生还的称号）",
        text: "“采佩什”这个称号已经传承了数代。每一任采佩什都死在帝国消耗性的战场上，她是唯一一个活着离开那个位置的。"
      },
      {
        title: "角色档案 3（进阶解锁 · 平等与微光）",
        text: "在年轻的少尉麾下，采佩什感受到了一种与过去军旅截然不同的东西——不是针对混血种的歧视与打压，而是久违的平等与包容。"
      }
    ],
    voiceDirection: "低沉干脆的冷冽军旅女声，发号施令短促果决不拖泥带水；濒死与获救时流露克制的倔强与不习惯受恩的别扭。",
    quotes: [
      { scene: "战斗开始", mood: "冷静简练", text: "采佩什，应战。" },
      { scene: "技能 2 / 3", mood: "狠辣果断", text: "一个不留。 / 肃清指令，执行。" },
      { scene: "奥义释放", mood: "决绝裁决", text: "终末已至，剑下裁决。" },
      { scene: "濒死 / 获救", mood: "倔强别扭", text: "这种程度……就想让我倒下吗…… / ……欠你一次。" },
      { scene: "战斗胜利", mood: "平淡利落", text: "任务完成。收队。" }
    ]
  }
];

const XIUXIAN_CAST = [
  {
    key: "protag",
    name: "主角（穿越者）",
    tag: "故事视角中心",
    img: "assets/xx_protag.webp",
    role: "太玄剑宗北脉弟子 · 可选性别可取名 · 异血宿主",
    traits: "机灵、财迷、嘴贫、惜命、护短、恩怨分明。习惯套用修仙网文套路却屡屡翻车；对陌生同门先算账压价，但对救命恩人白清心与同伴苏遗墨毫不退缩，且极善借势反讽（多次冒用张寒、魏龙之名行事）。",
    boundary: "【版本防吃书边界】初测为“下品无属性灵根”，Part2.4 自称“中品”但未见升品过程，不得擅自写死已晋升；丹师三品考核靠炉老控火，不等于自身丹术天赋极高；旧资源名“唐浩”仅作历史线索标注。"
  },
  {
    key: "baiqingxin",
    name: "白清心",
    tag: "正道标杆 / 开篇恩人",
    img: "assets/xx_baiqingxin.webp",
    role: "太玄剑宗内门师姐 · 巡防戒备与宗规维护者",
    traits: "认真负责、讲规矩、有威望、重因果。开篇救下被陨石砸中的主角并安排照料；坊市以宗规而非私怨制止张轩施压；森林中被主角冒险救下后坦荡赠予金翅鹏蛋，认为性命重于宝物。",
    boundary: "【写作边界】剧情 1.0 未明示其师承姓名、具体修为及职务，文档明确禁止脑补写成“柳玉笛弟子”或“执法堂负责人”，保持后续扩展空间。"
  },
  {
    key: "suyimo",
    name: "苏遗墨",
    tag: "核心羁绊 / 灵田伙伴",
    img: "assets/xx_suyimo.webp",
    role: "苏家灭门幸存者 · 外门杂役 → 先天草木亲和木灵根",
    traits: "温柔坚韧、知恩图报、隐忍重仇。将祖传须弥瓶托付主角并倾力经营灵田；被判无灵根仍坚持打坐；面对张寒强闯西风别院挺身护院遭重创，被炉老以天王保命丹与主角异血救回觉醒木灵根。",
    boundary: "【写作边界】原文木灵根写“小品”疑为笔误，保留原样不擅改；虽多次自称愿为奴婢，主角明确以师兄妹相称，不可定为正式奴仆或提前写死道侣关系；标出 Part1.3 提前修炼的版本衔接冲突待修。"
  },
  {
    key: "lulao",
    name: "炉老",
    tag: "毒舌导师 / 丹道引擎",
    img: "assets/xx_lulao.webp",
    role: "大丹神君残魄与丹炉器灵融合体 · 永生丹执念者",
    traits: "嘴毒自负、见识广博、精于交易却重底线。常骂主角“棒槌”，以本源精血交换丹术指导（救人时甚至顺手多取一瓶）；却在关键时刻真出丹救命、协助赢下张轩三品丹斗，并愿陪主角共患难。",
    boundary: "【写作边界】与主角属“导师式交易合作”，无正式拜师礼；本人亦分不清残魄与器灵边界，文案中严禁简化为单纯的听话器灵；标出 Part1.3 提前出场的旧稿残留。"
  },
  {
    key: "zhoushiyao",
    name: "周诗瑶",
    tag: "喜剧反差 / 同门富婆",
    img: "assets/xx_zhoushiyao.webp",
    role: "太玄剑宗内门 · 柳玉笛亲传 · 上品火灵根",
    traits: "天真热心、出手阔绰、实战呆萌。被火蟒困住时慌乱用火符打火系妖兽；获主角救援后热情豪爽地把同门储物袋全当谢礼，却被主角冒名误导以为救命恩人是“魏龙”，制造后续喜剧错位。",
    boundary: "【写作边界】原文存在周诗瑶 / 周诗谣 / 周诗雅三处异写，归档留痕待统一；受救者主观认知（魏龙救人）与客观人物关系严格隔离；结尾自称沿路清怪，不可写成纯花瓶拖累。"
  },
  {
    key: "zhanghan",
    name: "张寒",
    tag: "北脉恶霸 / 早期反派",
    img: "assets/xx_zhanghan.webp",
    role: "太玄剑宗北脉管事弟子 · 雷剑门下 · 炼气六层",
    traits: "贪婪滥权、嫉妒记仇、欺软怕硬、颠倒黑白。借洞府分配勒索小培元丹，奉承陈宇冒领妖兽战功，收受张轩凝气丹贿赂强闯西风别院重伤苏遗墨，构成主角第一阶段最直接的爽点复仇靶点。",
    boundary: "【写作边界】无任何原文证据表明张寒与张轩存在血缘关系，资料库明确禁止因同姓将其合并进张丹青家族谱系。"
  }
];

const ENG_SPECS = [
  {
    key: "spec1",
    badge: "程序需求单 01 · 首战 & 狼人战体验减法",
    title: "战斗内可控制的自动战斗命令",
    sig: "World.SetBattleAuto(on: bool, showBtn: bool)",
    oneliner: "在单场教学战斗内独立控制「自动战斗开关」与「自动按钮显隐」，作用域严格限于本场、绝不污染玩家本地偏好设置。",
    pain: [
      "主线优化会议要求：首战默认开自动且隐藏自动按钮，狼人战介绍夏迪治疗定位并禁手动操控，减少前 3 分钟界面噪音。",
      "排查客户端代码发现根因：<code>SCBattleModel.Auto</code> 直接读写 <code>options.battleOptions.autoDefault</code> 并调用 <code>SaveOptionsWithCheckDirty()</code> 落盘。",
      "按钮显隐在 <code>WinBtlPDownBaseVA.cs:59</code> 与 <code>AllowAuto</code> 死绑——想藏按钮只能调 <code>SetAllowAuto(false)</code>，副作用是顺手关掉自动并永久写坏玩家存档。"
    ],
    solution: [
      "提出增量命令 <code>World.SetBattleAuto(on, showBtn)</code>，在 <code>SCBattleModel</code> 新增实例级临时字段 <code>AutoOverride: bool?</code> 与 <code>ShowAutoBtn: bool</code>。",
      "引擎读取状态改为 <code>AutoOverride ?? options.autoDefault</code>，UI 显示条件解耦为 <code>AllowAuto &amp;&amp; ShowAutoBtn &amp;&amp; ...</code>。",
      "在现有统一重置点 <code>ClearAllCmdSetting()</code> 自动清零，战斗结束、中途退出、断线重连一律还原，并给出低改动备选方案供程序评估。"
    ],
    qa: [
      "首战进场：自动打怪生效 + 左下不显示自动按钮 + 玩家误触不打断演出。",
      "战后校验：玩家系统设置里的「战斗自动」开关与进场前 100% 一致，绝无脏数据残留。",
      "配置侧防坑约定：命令置于 BattleEvent 回合 0 而非可跳过对话流内，防止玩家点跳过漏执行；回归验证校场/巴恩斯旧战斗行为零破坏。"
    ]
  },
  {
    key: "spec2",
    badge: "程序需求单 02 · 新手剧情战提速防流失",
    title: "剧情副本可控制的战斗倍速命令",
    sig: "World.SetBattleSpeed(on: bool, showBtn: bool)",
    oneliner: "解除 story_copy 硬编码排除与爬塔解锁门槛，允许配置在单场新手剧情副本中局部开启技能倍速，战后自动还原。",
    pain: [
      "老版本前期剧情副本（如狼人战 20020）战斗节奏偏拖沓，新玩家在教学阶段易产生等待倦怠。",
      "源码诊断出 3 道硬锁：① <code>WinBtlPVA.cs:40</code> 硬编码 <code>copyType is not story_copy</code> 永久屏蔽倍速；② 解锁条件绑定「首次联网打开古代之塔」，远晚于新手期；③ <code>skillSpeed</code> 为全局落盘设置且无命令入口。",
      "额外发现注释与实现偏差：选项注释标 <code>x2</code>，实际 <code>BattleEngineInstMono.FSM.cs:837</code> 仅推 <code>1.25f</code> 偏移，在需求单明确对齐口径避免返工。"
    ],
    solution: [
      "沿用需求单 01 同一套命令设计范式，新增 <code>World.SetBattleSpeed(on, showBtn)</code>，与 01 合并排期降低程序接入成本。",
      "在 <code>SCBattleModel</code> 增设 <code>SpeedOverride: bool?</code> 与 <code>ShowSpeedBtn: bool?</code>，有显式覆盖时绕过 <code>story_copy</code> 限制与爬塔门槛。",
      "首版默认配合 <code>showBtn: False</code> 隐藏按钮，避免玩家手动点切与剧情强制态竞争；战后在 <code>ClearAllCmdSetting()</code> 统一清空。"
    ],
    qa: [
      "新号未解锁古代之塔进入狼人战 20020，技能倍速立即生效，显著压缩前 10 分钟等待感。",
      "未配命令的剧情副本 100% 保持原样；出战后玩家全局设置与下一场普通副本解锁态完全不受污染。",
      "明确划定范围边界：不混入全局 timeScale 翻倍与 StoryGTime 演出缩放，杜绝需求蔓延。"
    ]
  },
  {
    key: "spec3",
    badge: "程序需求单 03 · 非抽卡角色获取高光仪式感",
    title: "非抽卡获得角色统一弹全屏演出",
    sig: "RoleDict Diff → NotifyPlayer (WinGachaSsr)",
    oneliner: "任务奖励、剧情入队、邮件/活动发放的新角色卡统一复用抽卡 SSR 全屏获得演出，通过通知队列排队防并发打断。",
    pain: [
      "主线优化删去索菲亚早期冗长上阵引导后，亟需用高仪式感的 SSR 全屏演出承接「获得强力队友」的情绪爽点。",
      "实机抓包定位缺口：角色卡走通用货物 <code>E_GOODS_TYPE.Card</code> 进背包，绕过了抽卡演出链（<code>WinGachaSsr</code> + <code>WinGachaResultItemRoot</code>）。",
      "代码里已有通知播放器 <code>RoleCardOpenPlayer.cs</code>，却只在调试器 <code>PlayerDebuger.cs:128</code> 里手动调用，线上完全未接线；旧剧情小窗又无法满足全屏规格。"
    ],
    solution: [
      "定义全局规则（零新增配置表、策划免逐个挂接）：在角色卡下发落地处或 <code>RoleDict</code> 新增监听处求差集，判定「此前未拥有 &amp; 非抽卡途径」。",
      "按 <code>TbCard.rarity</code> 复用对应全屏演出窗；强约束走 <code>NotifyPlayer</code>（<code>Exclusive + MainWinIsTop + Lvl3</code>）排队弹出。",
      "严格处理关键边界：抽卡结算期间对全局通知静默去重（严防十连双弹）；已拥有角色转碎片不重弹；强制引导/剧情对话期间延后压栈不抢窗。"
    ],
    qa: [
      "主线赠送索菲亚、邮件领取新角色时均触发对应稀有度全屏演出，点击可跳过且不重播。",
      "强制引导步骤（TbGuideStep）或对话窗打开中触发获得时，绝不发生窗口叠加卡死，主流程结束后按序弹出。",
      "十连抽卡出新卡回归验证：仅播抽卡链路，无双弹；批量邮件领多卡支持逐个播放或结果页列表二选一。"
    ]
  }
];

const COMIC_GALLERY = [
  {
    key: "funny",
    title: "开篇 3 幕搞笑破框动态漫（NewRoleIntro）",
    img: "assets/xx_funny_comic_3acts.webp",
    caption: "《棒槌修仙》开局 3 幕破框条漫总览（双层资产：底景裁切 + 顶层透明角色/特效全面冲出漫画黑框）",
    notes: [
      { title: "第一幕 · 吐槽穿越与陨石同落", text: "被窝刷网文吐槽“真老套”→ 手机闪光吸人 → “好消息：是身穿。坏消息：和陨石一块落地。” 用 4 格高频反差瞬间立住轻喜剧基调。" },
      { title: "第二幕 · 白清心御剑救援", text: "主角坑底伸尔康手自封百年奇才 → 被师姐拎后领丢去外门治脑子 → “仙子慢点——御剑不绑安全带的吗？！” 视觉与笑点双破框。" },
      { title: "第三幕 · 养伤喝药与验灵立 Flag", text: "苏遗墨端苦药登场 → “养伤半个月，系统还没来，小说果然都是骗人的。” → 满怀期待奔赴验灵台，自然丝滑衔接首场实机新手任务。" }
    ]
  },
  {
    key: "lulao",
    title: "炉老觉醒 3 幕破框动态漫（核心导师登场）",
    img: "assets/xx_lulao_comic_3acts.webp",
    caption: "炉老觉醒动态漫 3 幕总览：滴血唤醒 → 精血交易斗嘴 → 大丹神君渡劫往事与永生丹执念",
    notes: [
      { title: "第一幕 · 滴血惊魂", text: "主角滴血被丹炉吞噬 → 虚影浮现“小子，老夫观察你很久了” → 惊恐弹跳“怎么点化出个老头子！”，迅速确立欢喜冤家师徒节奏。" },
      { title: "第二幕 · 精血交易拉扯", text: "炉老索要精血 → 主角脑补邪门夺舍瑟瑟发抖 → 炉老气急亮出飞剑点破异血法则，将核心世界观设定藏进搞笑对白。" },
      { title: "第三幕 · 神君宿命钩子", text: "切换厚重历史感画风：自称“大丹神君”炼永生丹触怒九九神雷，残魂寄身残炉数万年—— comedic 之后拉高长线叙事格局。" }
    ]
  },
  {
    key: "battle",
    title: "实机战斗技能演出帧（ActionAsset 编排）",
    img: "assets/xx_battle_zhoushiyao.webp",
    caption: "Unity Play Mode 实机录制：周诗瑶战斗技能演出（序列帧动作 + 场景压暗 + 特效挂点 + 镜头路径 + 震屏多段结算）",
    notes: [
      { title: "长蓄力动作一拆三", text: "将长蓄力序列帧拆为起手/循环蓄力/释放三段，结合 ClampForever 与 Loop 避免帧动画穿帮停顿。" },
      { title: "多轨时间轴协同", text: "在 ActionAsset 内同步编排角色动画、场景压暗、隐藏干扰单位、自身/目标/弹道特效、冲刺位移、镜头推进与多段伤害结算。" },
      { title: "离线预览快速验收", text: "通过 TestActorAction 场景逐帧录制抽检，覆盖周诗瑶、九色鹿、金翅雕、火蟒等主角团与 Boss 技能表现。" }
    ]
  }
];

const MCN_CAPTURES = [
  {
    key: "desktop",
    label: "老板桌面 OS 实机（微聊 × 直聘通 × 直播控场）",
    sub: "多窗口拖拽 · 老妈 30 万房贷主线 + 面试挖暗雷 + 演播间门控",
    img: "assets/mcn_desktop_live.webp",
    cap: "《星海 MCN》Win98 复古像素桌面 OS · 微聊催贷、直聘通签人、实时演播间三窗联动"
  },
  {
    key: "office",
    label: "2.5D 像素办公室（工位坐姿 × 温控与电力基建）",
    sub: "林小夏入座工位 · 分室温控 23.9℃、电力 22/150、5 阶扩建",
    img: "assets/mcn_office_25d.webp",
    cap: "公司实景与设备布置 · 2.5D 正交三明治桌椅遮挡 + 舒适度/温控/电力负荷面板"
  },
  {
    key: "states",
    label: "LIVE 10 态 × 9 帧纯像素直播序列帧（精选 8 态）",
    sub: "3×3 像素精灵表最近邻渲染 · 直播内容 × 暴怒砸键盘同步驱动",
    img: "assets/mcn_pixel_live_states.webp",
    cap: "林小夏 LIVE 演播间纯像素动态序列帧体系（3×3 精灵表，无损最近邻放大）"
  },
  {
    key: "browser",
    label: "星海浏览器 & 成长蓝图（11 仿真网站 × S1–S6）",
    sub: "星浪热搜 / 1688 / 闲鱼塘 / 职场匿名吧 / 抖瓜星图风口联动",
    img: "assets/mcn_browser_sites.webp",
    cap: "星海浏览器 11 仿真行业站点与热榜风口抓取 + 右上角 S1–S6 阶段成长蓝图"
  },
  {
    key: "anim",
    label: "44 帧像素动作总表 × 4 向旋转工位预览器",
    sub: "4×11 精灵表（走/坐/休/罢工）+ 椅背→角色→桌面 2.5D 验收",
    img: "assets/mcn_anim_preview.webp",
    cap: "anim_preview.html 自研验收器 · 17+ 员工 4 向工位/沙发遮挡与 44 帧逐格检视"
  },
  {
    key: "equip",
    label: "7 阶剪辑设备 1:1 像素体量分级蓝图（Lv.1–7）",
    sub: "36px 员工同尺对齐：折叠桌笔记本 → 电影大师级独立机房",
    img: "assets/mcn_equipment_lv1_7.webp",
    cap: "剪辑设备 Lv.1–Lv.7 同比例尺 1:1 像素体量规划（含装桌 / 免桌一体机柜分级）"
  },
  {
    key: "qc",
    label: "30 角色像素动作管线质检（林小夏红线剪影）",
    sub: "52×52 网格 / 站高 36px / 面积 85–110% 自动化退出码 0 放行",
    img: "assets/mcn_sprite_qc_lineup.webp",
    cap: "工业化像素换装与自动化质检对照 · 红线轮廓严格约束头宽与体量，20 角色同屏实装"
  }
];

/* ==========================================================================
   RENDER & INTERACTION BINDING
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initSSRStage();
  initXiuxianCast();
  initEngSpecs();
  initComicViewer();
  initFamilyTabs();
  initMcnViewer();
  initLightbox();
  initScrollSpy();
});

/* 1. Six-Element SSR Interactive Dossier */
function initSSRStage() {
  const selector = document.getElementById("ssrSelector");
  const portraitBox = document.getElementById("ssrPortraitBox");
  const portraitImg = document.getElementById("ssrPortraitImg");
  const idChip = document.getElementById("ssrIdChip");
  const elemChip = document.getElementById("ssrElemChip");
  const charName = document.getElementById("ssrCharName");
  const charEn = document.getElementById("ssrCharEn");
  const charRole = document.getElementById("ssrCharRole");
  const metaStrip = document.getElementById("ssrMetaStrip");
  const panelBody = document.getElementById("ssrPanelBody");
  const subTabs = document.querySelectorAll("#ssrSubTabs .sub-tab-btn");

  let activeCharIdx = 0;
  let activeSubTab = "internal";

  SSR_CHARACTERS.forEach((c, idx) => {
    const btn = document.createElement("button");
    btn.className = "ssr-btn" + (idx === 0 ? " active" : "");
    btn.style.setProperty("--el-color", c.elColor);
    btn.innerHTML = `<span class="el-dot"></span><span>${c.element.replace("属性", "")} · ${c.name}</span>`;
    btn.addEventListener("click", () => {
      activeCharIdx = idx;
      selector.querySelectorAll(".ssr-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
      renderSSR();
    });
    selector.appendChild(btn);
  });

  subTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      activeSubTab = tab.dataset.tab;
      subTabs.forEach(t => t.classList.toggle("active", t === tab));
      renderSSRBody();
    });
  });

  function renderSSR() {
    const c = SSR_CHARACTERS[activeCharIdx];
    portraitBox.style.setProperty("--stage-glow", c.elGlow);
    portraitBox.style.setProperty("--stage-chip", c.elChip);
    portraitBox.style.setProperty("--stage-accent", c.elColor);

    portraitImg.src = c.portrait;
    portraitImg.alt = `${c.name} 立绘`;
    portraitImg.dataset.caption = `${c.name}（${c.element} · SSR · ID:${c.id}）— ${c.identity}`;
    idChip.textContent = `ID · ${c.id} · SSR`;
    elemChip.textContent = c.element;
    charName.textContent = c.name;
    charEn.textContent = c.en;
    charRole.textContent = c.identity;

    metaStrip.innerHTML = `
      <div class="ssr-meta-cell"><span>年龄 / 种族</span><strong>${c.age} · ${c.race}</strong></div>
      <div class="ssr-meta-cell"><span>所属地区</span><strong>${c.region}</strong></div>
      <div class="ssr-meta-cell"><span>定位与武器</span><strong>${c.role}</strong></div>
      <div class="ssr-meta-cell"><span>档案结构</span><strong>内部 4 维 × 公开递进</strong></div>
    `;
    renderSSRBody();
  }

  function renderSSRBody() {
    const c = SSR_CHARACTERS[activeCharIdx];
    if (activeSubTab === "internal") {
      panelBody.innerHTML = `
        <div class="trait-grid-2">
          <div class="trait-card">
            <div class="trait-label">01 外在表现 · Visual &amp; Manner</div>
            <p>${c.internal.surface}</p>
          </div>
          <div class="trait-card">
            <div class="trait-label">02 内在核心 · Core Motivation</div>
            <p>${c.internal.core}</p>
          </div>
          <div class="trait-card highlight">
            <div class="trait-label">03 反差萌 · Gap Moe Hook</div>
            <p>${c.internal.contrast}</p>
          </div>
          <div class="trait-card">
            <div class="trait-label">04 对待玩家态度 · Player Bond</div>
            <p>${c.internal.toPlayer}</p>
          </div>
        </div>
      `;
    } else if (activeSubTab === "public") {
      panelBody.innerHTML = c.publicFiles.map((f, i) => `
        <div class="trait-card ${i === 1 ? "highlight" : ""}">
          <div class="trait-label">${f.title}</div>
          <p>${f.text}</p>
        </div>
      `).join("");
    } else {
      panelBody.innerHTML = `
        <div class="voice-box"><strong>声质导演说明：</strong>${c.voiceDirection}</div>
        <div class="quote-list">
          ${c.quotes.map(q => `
            <div class="quote-row">
              <div class="quote-scene">${q.scene}<span class="quote-mood">${q.mood}</span></div>
              <div class="quote-text">“${q.text}”</div>
            </div>
          `).join("")}
        </div>
      `;
    }
  }

  renderSSR();
}

/* 2. 棒槌修仙 Cast Grid Selector */
function initXiuxianCast() {
  const grid = document.getElementById("xxCastGrid");
  const detail = document.getElementById("xxCastDetail");

  function renderDetail(idx) {
    const c = XIUXIAN_CAST[idx];
    grid.querySelectorAll(".cast-mini-card").forEach((el, i) => el.classList.toggle("active", i === idx));
    detail.innerHTML = `
      <div class="cast-detail-head">
        <div>
          <h4>${c.name}</h4>
          <span style="font-size:13px;color:var(--ink-500);">${c.role}</span>
        </div>
        <span class="pill pill-commercial">${c.tag}</span>
      </div>
      <p style="margin:0;font-size:13.8px;color:var(--ink-700);line-height:1.72;">${c.traits}</p>
      <div class="boundary-callout"><strong>叙事防吃书管控：</strong>${c.boundary}</div>
    `;
  }

  XIUXIAN_CAST.forEach((c, idx) => {
    const card = document.createElement("div");
    card.className = "cast-mini-card" + (idx === 0 ? " active" : "");
    card.innerHTML = `
      <div class="cast-thumb"><img src="${c.img}" alt="${c.name}"></div>
      <strong>${c.name}</strong>
      <span>${c.tag.split(" / ")[0]}</span>
    `;
    card.addEventListener("click", () => renderDetail(idx));
    grid.appendChild(card);
  });

  renderDetail(0);
}

/* 3. Engineering Spec Tabs (风之痕迹 3 份需求单) */
function initEngSpecs() {
  const tabs = document.querySelectorAll("#specTabs .light-tab-btn");
  const body = document.getElementById("specContainer");

  function renderSpec(idx) {
    const s = ENG_SPECS[idx];
    tabs.forEach((t, i) => t.classList.toggle("active", i === idx));
    body.innerHTML = `
      <div class="spec-header">
        <div>
          <span class="pill pill-tech">${s.badge}</span>
          <h4>${s.title}</h4>
          <p class="spec-oneliner">${s.oneliner}</p>
        </div>
        <div class="spec-code-sig">${s.sig}</div>
      </div>
      <div class="spec-grid-3">
        <div class="spec-col">
          <h5>01 · 体验痛点与源码根因</h5>
          <ul>${s.pain.map(p => `<li>${p}</li>`).join("")}</ul>
        </div>
        <div class="spec-col">
          <h5>02 · 架构解耦与设计解法</h5>
          <ul>${s.solution.map(p => `<li>${p}</li>`).join("")}</ul>
        </div>
        <div class="spec-col">
          <h5>03 · 边界约束与验收用例</h5>
          <ul>${s.qa.map(p => `<li>${p}</li>`).join("")}</ul>
        </div>
      </div>
    `;
  }

  tabs.forEach((t, i) => t.addEventListener("click", () => renderSpec(i)));
  renderSpec(0);
}

/* 4. 棒槌修仙 Dynamic Comic & Staging Gallery */
function initComicViewer() {
  const tabs = document.querySelectorAll("#comicTabs .sub-tab-btn");
  const img = document.getElementById("comicMainImg");
  const cap = document.getElementById("comicCaption");
  const strip = document.getElementById("comicNotesStrip");

  function renderComic(idx) {
    const item = COMIC_GALLERY[idx];
    tabs.forEach((t, i) => t.classList.toggle("active", i === idx));
    img.src = item.img;
    img.alt = item.title;
    img.dataset.caption = item.caption;
    cap.textContent = item.caption;
    strip.innerHTML = item.notes.map(n => `
      <div class="comic-act-note">
        <strong>${n.title}</strong>
        <p>${n.text}</p>
      </div>
    `).join("");
  }

  tabs.forEach((t, i) => t.addEventListener("click", () => renderComic(i)));
  renderComic(0);
}

/* 5. 万世仙谱 Indie System Tabs */
function initFamilyTabs() {
  const tabs = document.querySelectorAll("#familyTabs .light-tab-btn");
  const panels = document.querySelectorAll(".family-panel");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.panel;
      tabs.forEach(t => t.classList.toggle("active", t === tab));
      panels.forEach(p => p.classList.toggle("hidden", p.id !== target));
    });
  });
}

/* 6. 星海 MCN Playable Build & Pixel Pipeline Switcher */
function initMcnViewer() {
  const list = document.getElementById("mcnSwitcher");
  const img = document.getElementById("mcnMainImg");
  const capText = document.getElementById("mcnCapText");

  function selectCap(idx) {
    const item = MCN_CAPTURES[idx];
    list.querySelectorAll(".mcn-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
    img.src = item.img;
    img.alt = item.label;
    img.dataset.caption = item.cap;
    capText.textContent = item.cap;
  }

  MCN_CAPTURES.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.className = "mcn-btn" + (idx === 0 ? " active" : "");
    btn.innerHTML = `<strong>${item.label}</strong><span>${item.sub}</span>`;
    btn.addEventListener("click", () => selectCap(idx));
    list.appendChild(btn);
  });

  selectCap(0);
}

/* 7. Global Lightbox for Every Art Asset */
function initLightbox() {
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  const lbClose = document.getElementById("lightboxClose");

  function openLightbox(src, caption) {
    lbImg.src = src;
    lbCap.textContent = caption || "";
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-zoomable]");
    if (!trigger) return;
    const imgEl = trigger.tagName === "IMG" ? trigger : trigger.querySelector("img");
    if (!imgEl) return;
    const caption = imgEl.dataset.caption || trigger.dataset.caption || imgEl.alt || "";
    openLightbox(imgEl.src, caption);
  });

  lbClose.addEventListener("click", closeLightbox);
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lb.classList.contains("open")) closeLightbox();
  });
}

/* 8. Sticky Nav Active Section Spy */
function initScrollSpy() {
  const links = document.querySelectorAll(".nav-link");
  const sections = Array.from(links)
    .map(l => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = "#" + entry.target.id;
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === id));
      }
    });
  }, { rootMargin: "-25% 0px -65% 0px" });

  sections.forEach(s => observer.observe(s));
}
