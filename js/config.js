/* ============================================================
 *  2027 新年祝福网站 · 个人信息配置
 *  之后只需要修改这个文件，并把照片放进 assets/photos/ 即可。
 * ============================================================ */
window.NY_CONFIG = {
  // 她的昵称（会显示在信笺称呼、通知横幅等位置）
  herName: "阿晶",
  // 你的署名
  myName: "阿江",
  // 网站标题（浏览器标签）
  title: "岁岁常欢愉 · 阿晶的 2027",

  // 进入雅居时的欢迎横幅
  welcome: "阿晶，欢迎来到我们的小屋。屋里有 13 样东西可以点，慢慢逛～",

  // 除夕夜贺信（占位内容，之后替换）
  letter: {
    heading: "✦ 2027 · 阿晶的本命年 ✦",
    sub: "阿江写于丁未除夕",
    salutation: "亲爱的阿晶：",
    body: [
      "旧岁的风雪已至窗外，屋里的炭火刚煨暖了新茶。",
      "2027 是你的本命年，我想在它来临之前，先把满屋的红梅和灯火都替你点好。",
      "都说本命年要穿红、要小心，可我更希望它对你而言，只是多一个被认真爱着的理由。",
      "愿你在自己的年份里，顺遂、自由、眼里有光，所有的愿望都理直气壮地实现。",
      "也愿往后每一个除夕，守在你身边的那个人，一直都是我。",
    ],
    sign: "—— 阿江 · 丁未除夕",
    button: "进入除夕雅居",
    skip: "",
  },

  // 同心密码盒：4 位密码 + 解锁后的悄悄话
  secret: {
    password: "1108",
    hint: "提示：四个数字，是我们的一个日子",
    lockedTitle: "一个小盒子",
    lockedSub: "输入 4 个数字就能打开",
    badge: "打开啦",
    title: "阿江的悄悄话",
    body: [
      "其实每一次烟花升空的时候，我偷偷许下的愿望都很贪心——",
      "既希望你新的一年顺遂自由、眼里永远有星光，",
      "又希望以后每一个除夕守岁、每一场漫天大雪、每一杯热茶旁，",
      "坐在我对面笑得眉眼弯弯的那个人，一直都是你。",
    ],
    sign: "—— 爱你的阿江",
    photosButton: "看看我们的照片",
  },

  // 回忆照片（原图在 assets/photos/，压缩后的在 assets/photos/memories/）
  photos: [
    { src: "assets/photos/memories/memory-01.jpg", title: "Hello啊，这是我们两个的大合照" },
    { src: "assets/photos/memories/memory-02.jpg", title: "史上最佳合照，有没有懂的？" },
    { src: "assets/photos/memories/memory-03.jpg", title: "两个萌萌哒的背影呀" },
    { src: "assets/photos/memories/memory-04.jpg", title: "雪地里怎么会有一个爱心呀，哈哈" },
    { src: "assets/photos/memories/memory-05.jpg", title: "如果冬天能给你温暖的话，我很高兴" },
    { src: "assets/photos/memories/memory-06.jpg", title: "我仰慕你" },
    { src: "assets/photos/memories/memory-07.jpg", title: "阿晶匠心制作" },
    { src: "assets/photos/memories/memory-08.jpg", title: "阿江巅峰之作" },
    { src: "assets/photos/memories/memory-09.jpg", title: "这张真的是韩剧男女主吧，我天呐！" },
    { src: "assets/photos/memories/memory-10.jpg", title: "每次点赞的话，都是我的心里话" },
    { src: "assets/photos/memories/memory-11.jpg", title: "呀，这里怎么有这样一位萌嘟嘟的女孩子？" },
    { src: "assets/photos/memories/memory-12.jpg", title: "这才是我最最珍贵的四有" },
    { src: "assets/photos/memories/memory-13.jpg", title: "臭宝一直在学我" },
    { src: "assets/photos/memories/memory-14.jpg", title: "摄影师，你好好拍！" },
    { src: "assets/photos/memories/memory-15.jpg", title: "我们两个到底在惊讶些什么？" },
    { src: "assets/photos/memories/memory-16.jpg", title: "偷拍阿晶做美甲" },
    { src: "assets/photos/memories/memory-17.jpg", title: "很好地体现出两个人的肤色" },
    { src: "assets/photos/memories/memory-18.jpg", title: "我宝儿说这张很装" },
    { src: "assets/photos/memories/memory-19.jpg", title: "谢邀，人在诛仙台" },
    { src: "assets/photos/memories/memory-20.jpg", title: "感谢你的朋友给我留最大的位置" },
  ],

  // 灵签筒的签文
  fortunes: [
    { level: "本命年 · 丁未专属", title: "本命逢春 · 万事皆甜", verse: ["本命逢丁未，红梅映粉妆。", "阿晶所行处，一路是春光。"], text: "这是只属于你的本命年签：2027 年，你想要的都会慢慢来，你担心的都不会发生。穿一件红色，戴一颗真心，剩下的交给阿江。" },
    { level: "上上签 · 丁未头彩", title: "梅开五福 · 岁岁相逢", verse: ["瑞雪映红梅，金羊衔吉来。", "眼前心上客，花好月常圆。"], text: "2027 丁未羊年大吉大利之签！所念之人常伴身侧，万事顺心如意，今年会有格外温暖的惊喜降临。" },
    { level: "上签 · 灯火可亲", title: "围炉夜话 · 暖意常存", verse: ["炭火煨新茶，灯花照两心。", "莫问来年事，眼前皆是春。"], text: "新的一年里，身边会有一个人始终为你留一盏灯。忙碌时记得回家吃饭，疲惫时记得有人在等你。" },
    { level: "上签 · 锦鲤附体", title: "锦鲤翻身 · 所愿皆成", verse: ["锦鲤跃龙门，金鳞映日新。", "心头千般愿，一一化作真。"], text: "2027 年你会格外顺利：考试、工作、旅行都会传来好消息。记得把好运分一点给最想分享的人。" },
    { level: "上上签 · 粉色好运", title: "Hello Kitty · 萌力护体", verse: ["粉蝶落肩头，猫咪衔好运。", "可爱即是福，被爱理当然。"], text: "被可爱环绕的人，运气不会太差。2027 年，愿你像 Hello Kitty 一样，永远被柔软和甜包围，也永远有人把你捧在手心。" },
    { level: "上上签 · 喜事盈门", title: "金羊报喜 · 喜事临门", verse: ["金羊踏雪来，喜事入门开。", "红梅簪一朵，笑靥胜春回。"], text: "今年会有一件让你开心很久的事发生。保持期待，也保持可爱，好事正在路上。" },
    { level: "上签 · 平安顺遂", title: "岁岁平安 · 年年胜意", verse: ["岁岁常欢愉，年年皆胜意。", "三餐配四季，平安即是福。"], text: "平安是最大的福气。新的一年里，愿你和家人身体健康，所有的奔波都有归处，所有的等待都有回音。" },
  ],

  // 房间里的对联
  coupletLeft: "瑞雪映红灯千家辞旧岁",
  coupletRight: "金羊迎锦绣万户贺新春",

  // 除夕倒计时目标时间（丁未年正月初一）
  countdownTarget: "2027-02-06T00:00:00+08:00",
};
