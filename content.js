/* 页面内容集中放在这里，后续可在不改交互代码的情况下增删示例。 */
window.GBU_CONTENT = {
  navigation: [
    { id: "home", label: "首页", short: "社区首页", description: "看看最近的讨论与精选内容。", group: "home", icon: "◉" },
    { id: "exchange", label: "校园交流", short: "校园交流", description: "日常、关系与那些不太适合发在大群里的话题。", group: "social", icon: "◎" },
    { id: "treehole", label: "树洞", short: "树洞", description: "考试、关系或日常心事，找个地方轻轻说出来。", group: "social", icon: "◇" },
    { id: "partners", label: "找搭子", short: "找搭子", description: "按目标、兴趣和相处节奏，发起两人或小组计划。", group: "social", icon: "↗" },
    { id: "roommates", label: "室友匹配", short: "室友匹配", description: "新生可先了解彼此的作息与住宿习惯。", group: "social", icon: "⌂" },
    { id: "courses", label: "课程经验", short: "课程经验", description: "选课体验、学习方法、笔记与复习建议。", group: "learn", icon: "▤" },
    { id: "resources", label: "练习资源", short: "练习资源", description: "湾大课程专属的讲义、例题、习题和知识点表，按课程与章节整理。", group: "learn", icon: "▣" },
    { id: "scores", label: "考后交流", short: "考后交流", description: "考后心情、解题思路与估分讨论，由你选择进入。", group: "learn", icon: "◌" },
    { id: "papers", label: "卷子锐评", short: "卷子锐评", description: "聊题目难度、时间分配与课程覆盖，不晒个人答卷。", group: "learn", icon: "✎" },
    { id: "teachers", label: "师资导航", short: "师资导航", description: "认识老师，从具体课程体验开始。", group: "learn", icon: "◈" },
    { id: "guide", label: "新生指南", short: "新生指南", description: "把校园适应与学习生活的经验慢慢整理下来。", group: "learn", icon: "◇" },
    { id: "opinions", label: "百家争鸣", short: "百家争鸣", description: "用网名或匿名写下观点、长文与不同声音。", group: "life", icon: "✳" },
    { id: "boards", label: "兴趣贴吧", short: "兴趣贴吧", description: "分享校园发现、作品、兴趣与好东西。", group: "life", icon: "▦" },
    { id: "life", label: "生活区", short: "生活区", description: "分享餐饮外卖体验，看看同学口碑榜单。", group: "life", icon: "☷" },
    { id: "vents", label: "吐槽大会", short: "吐槽大会", description: "滚动公屏短句，也可以展开成一条完整吐槽。", group: "life", icon: "≋" },
    { id: "help", label: "求助帖", short: "求助帖", description: "把问题说清楚，让愿意帮忙的人更容易接住。", group: "help", icon: "?" }
  ],
  navigationGroups: [
    { id: "help", label: "互相帮忙", description: "提问、回应，把问题一起解决" },
    { id: "social", label: "遇见彼此", description: "交流、搭伴与共同生活" },
    { id: "learn", label: "学习与课程", description: "课程经验、考后讨论与学习方法" },
    { id: "life", label: "兴趣与表达", description: "生活分享、主题交流与自由表达" }
  ],
  homeHighlights: [
    { id: "guide", title: "新生指南", summary: "熟悉校园与大学生活" },
    { id: "courses", title: "课程经验", summary: "选课、笔记与复习" },
    { id: "partners", title: "找搭子", summary: "约饭、运动、一起学习" },
    { id: "help", title: "校园求助", summary: "把问题交给社区" }
  ],
  weeklyPicks: ["editorial-study-reset"],
  editorials: [{
    id: "editorial-study-reset",
    section: "courses",
    title: "第一门大学课听不懂，怎么把学习重新接上？",
    author: "GBU 同行 · 编辑示范",
    summary: "别急着重抄一遍笔记。先找到卡住的那一步，再用一张问题卡，把复习和求助变得具体。",
    tags: ["新生学习", "课后复盘", "有效求助"],
    readingTime: "约 4 分钟",
    takeaway: "带走一张问题卡、一份课后清单和一段求助模板。",
    steps: ["定位卡点", "独立重试", "带着问题求助"],
    body: "听课时觉得都懂，合上笔记却不会做题，并不直接说明你不适合这门课。先别给自己下结论：把‘我完全不会’拆成一个可以定位、验证和求助的小问题。\n这是一篇编辑制作的精品内容示范，提供通用学习建议；不是学校官方学习要求，也不代表真实学生投稿或效果保证。具体课程要求以任课教师说明为准。",
    blocks: [
      {
        title: "01 / 先定位：你卡在哪一层？",
        text: "拿一道课上讲过的例题，不看答案尝试一次。停在哪里，就先处理哪里，不必把整章从头再学一遍。",
        items: [
          "概念：能复述定义，却说不清它在什么条件下能用。→ 写出条件，再找一个不满足条件的反例。",
          "步骤：看得懂推导，自己写不出下一步。→ 圈出第一处接不上的地方，写下这一行用了什么规则。",
          "迁移：原题会做，换个问法就不会。→ 对比两题的已知条件与目标，找出变了什么、没变什么。"
        ]
      },
      {
        title: "02 / 课后 25 分钟：给自己一个小闭环",
        text: "下面是一个可调整的时间分配示例，不是必须完成的打卡任务。今天只选一个知识点即可。",
        items: [
          "5 分钟｜合上笔记：用自己的话写出本节一个核心概念和适用条件。",
          "10 分钟｜独立重做：选一道例题，尽量自己写；卡住后只看必要的一步，再继续。",
          "5 分钟｜对照订正：记录‘第一处错误在哪里’，而不是只抄完整答案。",
          "5 分钟｜留下下一步：写一张问题卡。已解决的隔天再试一次，未解决的带去求助。"
        ]
      },
      {
        title: "03 / 可以直接照填的问题卡",
        text: "问题卡的作用不是证明你努力过，而是让别人快速知道从哪里帮你。不要填学号、成绩截图或他人个人信息。",
        template: "课程 / 章节：________\n我想解决的问题：________\n我已经尝试：________\n第一处卡住的位置：________\n我的猜测或不确定的条件：________\n希望得到的帮助：解释概念 / 提示下一步 / 检查思路\n解决后补记：原来我漏掉的是 ________"
      },
      {
        title: "04 / 把‘有人会吗’换成一次有效求助",
        text: "优先查看课程说明中的答疑安排，再选择老师、助教或同学。社区求助不需要暴露身份，也不要发布进行中的考试题目或未经许可的材料。收到帮助后，补一句‘我最后是怎样理解的’，让下一位同学也能找到答案。",
        template: "我在复习【章节 / 概念】，想弄清【具体问题】。\n我已经试过【方法】，到【某一步】时卡住了。\n我猜可能与【条件 / 定义】有关，但不确定。\n能否帮我解释这一步，或给一个提示？不需要直接给完整答案。"
      },
      {
        title: "05 / 今天只完成这三件事",
        items: [
          "□ 选一道例题，找到第一处真正卡住的位置。",
          "□ 填一张问题卡；若仍未解决，发出一个具体问题。",
          "□ 隔天不看笔记重试，用‘能否独立解释或完成’检查理解。"
        ],
        text: "如果几次尝试后仍大面积跟不上，带上问题卡向任课教师或助教说明情况，讨论补基础的顺序。不必靠熬夜一次补完所有内容。"
      }
    ]
  }],
  scoreTopics: ["考后感受", "对答案", "估分区间"],
  paperReviewTags: ["整体偏难", "时间偏紧", "前易后难", "覆盖课堂重点", "偏离复习预期", "题意不够清晰", "题目有区分度", "评分标准待明确"],
  teachers: [
    { id: "cai-zhiqiang", name: "蔡智强", title: "讲席教授", department: "理学院" },
    { id: "bai-yang", name: "白杨", title: "助理教授", department: "先进工程学院" },
    { id: "cui-yaomin", name: "崔耀民", title: "讲师", department: "人文社会科学中心" },
    { id: "chen-jiang", name: "陈江", title: "产业副教授", department: "先进工程学院" },
    { id: "cheng-zhishen", name: "程之申", title: "讲席教授、院长", department: "信息科学技术学院" },
    { id: "chang-jian", name: "常建", title: "预聘副教授", department: "物质科学学院" }
  ],
  roommateProfiles: [
    { id: "r1", nickname: "松果", intro: "希望宿舍是能休息也能互相尊重的空间，公共区域愿意一起商量轮值。", habits: ["作息偏早", "夜间安静", "公共区域轮值"], note: "新生示例 · 虚构内容" },
    { id: "r2", nickname: "海盐", intro: "学习和休息时间会尽量分开，欢迎提前沟通访客、灯光和空调习惯。", habits: ["作息较灵活", "习惯提前沟通", "在宿舍学习较少"], note: "新生示例 · 虚构内容" },
    { id: "r3", nickname: "青柠", intro: "比较在意整洁但不追求一尘不染，希望可以一起定简单好执行的公共空间规则。", habits: ["重视公共区域整洁", "夜间安静", "愿意协商"], note: "新生示例 · 虚构内容" }
  ],
  lifeCategories: [
    { id: "takeout", name: "外卖口碑", desc: "配送、包装、分量和等待时间的体验标签。", tags: ["送达快", "包装稳妥", "分量合适", "适合多人拼单", "配送较慢", "分量偏少", "包装易洒"] },
    { id: "canteen", name: "校内餐饮", desc: "食堂窗口、快取选择和不同口味的同学体验。", tags: ["出餐快", "清淡可选", "适合带走", "选择较多", "高峰排队较久", "口味偏重"] },
    { id: "coffee", name: "咖啡与自习", desc: "适合短暂停留、聊天或学习的地点体验。", tags: ["安静", "插座方便", "适合聊天", "停留舒适", "座位较少", "高峰较吵"] },
    { id: "daily", name: "便利生活", desc: "围绕日常小需求整理经验与地点信息。", tags: ["营业时间友好", "步行方便", "服务稳定", "信息待补充"] }
  ],
  topics: ["全部", "校园生活", "兴趣与想法", "课程讨论", "关系与情绪"],
  posts: [
    { id: 1, topic: "校园生活", title: "大学里大家一般怎么从“认识”变成“熟悉”？", body: "感觉课上见过几次的人挺聊得来，但下课以后又不知道怎么自然地继续聊。你们是怎么开始约饭、一起活动的？", author: "匿名同学", anonymous: true, time: "今天 14:20", replies: 8, likes: 12, featured: true },
    { id: 2, topic: "课程讨论", title: "有没有同学愿意分享一下自己的记笔记方法？", body: "最近发现自己上课一直在记，但复习的时候还是串不起来。想看看大家怎么把概念和例子整理成结构。", author: "示例用户 · 本科生", anonymous: false, time: "今天 11:05", replies: 5, likes: 9 },
    { id: 3, topic: "关系与情绪", title: "想认识新朋友，也想慢慢来，有类似感受吗？", body: "刚到一个新环境，有时候很想主动认识人，有时候又怕给别人压力。希望可以从一起吃饭、散步这种轻松的相处开始。", author: "匿名同学", anonymous: true, time: "昨天 20:46", replies: 11, likes: 16 },
    { id: 4, topic: "兴趣与想法", title: "最近在看城市规划，有人想周末一起逛校园周边吗？", body: "想边散步边看看街区空间怎么变化，完全休闲向，不需要做功课。", author: "示例用户 · 本科生", anonymous: false, time: "昨天 16:30", replies: 3, likes: 7 }
  ],
  buddies: [
    { type: "学习", format: "两人同行", course: "大学数学", title: "每周固定两次，先各自做题再一起对答案", detail: "希望找到愿意稳定互相督促的同学，不追求刷题速度，可以一起整理卡住的概念。", rhythm: "每周 2 次 · 图书馆", tags: ["稳步复习", "一起讨论"], owner: "示例用户 · 本科生" },
    { type: "兴趣", format: "两人同行", course: "编程入门", title: "找人一起做小项目，边做边学", detail: "想把课堂内容用起来，题目可以一起想，代码各自写，遇到问题互相讲思路。", rhythm: "灵活约时间 · 线上/线下", tags: ["项目实践", "初学者友好"], owner: "示例用户 · 本科生" },
    { type: "兴趣", format: "两人同行", course: "英语表达", title: "每周找个主题练 20 分钟口语", detail: "不需要口音标准，主要想养成开口习惯，可以从兴趣和校园生活聊起。", rhythm: "每周 1 次 · 轻量练习", tags: ["语言练习", "低压力"], owner: "示例用户 · 本科生" },
    { type: "生活", format: "两人同行", course: "约饭", title: "下课后找个饭搭子，不用每次都聊学习", detail: "想认识新朋友，约饭时间和地点都可以提前商量，也欢迎安静吃饭。", rhythm: "午餐/晚餐 · 灵活约", tags: ["轻松社交", "不尬聊也可以"], owner: "示例内容 · 非真实用户" },
    { type: "运动", format: "两人同行", course: "散步与运动", title: "找个固定时间一起走走或慢跑", detail: "节奏轻松为主，可以从校园散步开始，互相提醒但不卷配速。", rhythm: "每周 1–2 次 · 时间可商量", tags: ["轻量运动", "新手友好"], owner: "示例内容 · 非真实用户" },
    { type: "兴趣", format: "两人同行", course: "看展与逛逛", title: "周末找人逛展、探店或看看校园周边", detail: "可以一起做简单计划，也可以临时起意。先聊好预算、时长和各自节奏。", rhythm: "周末 · 线下", tags: ["周末活动", "共同探索"], owner: "示例内容 · 非真实用户" }
  ],
  courses: [
    { name: "大学数学", category: "基础课程", title: "听课时怎样抓住定义、例题和推导之间的关系？", body: "一份示例学习经验：先标出定义，再记例题用到的条件，课后尝试用自己的话复述推导。具体方法因人而异，欢迎补充。", tags: ["课堂方法", "知识结构"], author: "示例课程笔记" },
    { name: "编程入门", category: "基础课程", title: "从能运行到能解释：给初学者的练习顺序", body: "先跑通最小例子，再改一个变量观察变化，最后尝试不看原代码重新写一遍。本文为结构示例，不是课程官方要求。", tags: ["练习方法", "入门"], author: "示例学习经验" },
    { name: "跨学科选修", category: "选课参考", title: "选课前可以先问自己的三个问题", body: "我对主题本身有没有好奇？这门课的作业形式适合我的时间安排吗？我希望它补充哪一块知识？建议结合当年课程信息和个人情况判断。", tags: ["选课思路", "时间管理"], author: "示例选课经验" }
  ],
  guides: [
    { title: "第一次选课，可以从哪里开始了解？", type: "学习与选课", text: "先弄清课程目标、考核方式和自己的兴趣，再找同学了解真实体验。往年经验只作参考，具体安排以当年课程信息为准。" },
    { title: "怎么找到适合自己的学习节奏？", type: "学习与选课", text: "试着记录一周里听课、复习和休息的实际时间，再做小幅调整。别人的高效方法可以借鉴，不必整套照搬。" },
    { title: "想认识同学，可以从一个小邀请开始", type: "社交与融入", text: "一起吃饭、课后散步或约一小时自习都是低压力的开始。对方说不方便时，留出空间也很重要。" },
    { title: "有问题但不知道该不该发群里？", type: "社交与融入", text: "先想想你希望得到什么回应：经验、讨论、陪伴，还是只想说出来。把背景讲清楚，别人会更容易接住你的问题。" }
  ],
  resources: [
    {
      id: "la-big-unit",
      course: "线性代数",
      category: "大单元讲义",
      title: "从内积到最小二乘：第 11–13 周大单元讲义",
      summary: "用 5 个母公式串起内积、正交、二次型、投影与最小二乘；含大图景、模块讲解、分层练习与公式总表。",
      tags: ["线性代数", "内积", "正交", "最小二乘", "期末复习"],
      file: "resources/linear-algebra-big-unit-sample.pdf",
      pages: 49,
      samplePages: 9,
      size: "2.8 MB",
      source: "据第 11–13 周讲义与 Homework 10–11 整理",
      showroom: true
    },
    {
      id: "physics-ch4-examples",
      course: "物理原理 I",
      category: "例题详解",
      title: "第四章：12 道例题详解（Work, Energy, Momentum & Impulse）",
      summary: "覆盖课件例题 4-1～4-11 与引力弹弓；每题按题目原文 → 思路 → 分步解答 → 答案整理。",
      tags: ["物理原理 I", "第四章", "例题详解", "功与能", "动量"],
      file: "resources/physics-ch4-worked-examples.pdf",
      pages: 9,
      samplePages: 9,
      size: "0.6 MB",
      source: "据课程课件与 Principles of Physics 第 7–9 章整理",
      showroom: true
    },
    {
      id: "physics-exercises",
      course: "物理原理 I",
      category: "习题集",
      title: "习题集：第三～六章（题后紧跟答案解析）",
      summary: "牛顿力学、功与能、转动、滚动与角动量共 53 题；原题配图保留，每题后紧跟知识点、思路、计算与答案。",
      tags: ["物理原理 I", "习题集", "牛顿力学", "转动", "角动量"],
      file: "resources/physics-exercises-ch3-ch4-sample.pdf",
      pages: 57,
      samplePages: 8,
      size: "1.2 MB",
      source: "据《湾大物理原理 I 课件》第三～六章整理",
      showroom: true
    },
    {
      id: "physics-ch4-notes",
      course: "物理原理 I",
      category: "知识地图",
      title: "第四章讲透 + 1–16 章知识点表",
      summary: "第四章 12 个知识模块 + 题型模板 + 易错清单；附教材 1–16 章密集知识点表与课件对照。",
      tags: ["物理原理 I", "第四章", "知识点表", "题型模板", "考前速查"],
      file: "resources/physics-ch4-notes-sample.pdf",
      pages: 28,
      samplePages: 8,
      size: "0.8 MB",
      source: "据课程课件与 Principles of Physics 第 1–16 章整理",
      showroom: true
    }
  ],
  essays: [
    { id: "e1", topic: "校园观察", title: "大学里的自由，可能也需要一点主动设计", excerpt: "少了固定班级和统一节奏之后，时间变多了，但关系和学习也更需要自己搭建。也许自由不是没有结构，而是开始练习为自己选择结构。", author: "南窗", time: "今日 · 观点文章", reads: 28 },
    { id: "e2", topic: "学习方法", title: "把“我学会了”拆成能检查的几个小问题", excerpt: "复习时试着合上资料，写出概念之间的关系，再找一个例子验证。能讲出来的部分和仍然模糊的部分，会比划线多少更诚实。", author: "匿名写作者", time: "昨日 · 学习随笔", reads: 19 },
    { id: "e3", topic: "关系与生活", title: "礼貌的陌生人状态，怎样被轻轻打破？", excerpt: "一次具体的小邀请，比“以后常联系”更容易让关系继续。邀请也可以很轻：一起走去食堂、下课聊五分钟，或者约一小时自习。", author: "海盐柠檬", time: "本周 · 校园随笔", reads: 34 }
  ],
  boards: [
    { id: "b1", name: "校园发现吧", mark: "发", category: "校园观察", desc: "偶遇的小猫、未走过的小路和校园里的新发现。" },
    { id: "b2", name: "作品分享吧", mark: "作", category: "创作交流", desc: "画作、手作、小机器人；分享创作，也欢迎温和建议。" },
    { id: "b3", name: "兴趣安利吧", mark: "趣", category: "兴趣交流", desc: "聊聊喜欢的书、电影、音乐与小众爱好。" },
    { id: "b4", name: "好东西分享吧", mark: "享", category: "资源发现", desc: "推荐有趣的网站、工具和线上资源。" }
  ],
  boardThreads: [
    { board: "校园发现吧", title: "今天发现了一条没走过的小路", author: "示例同学" },
    { board: "作品分享吧", title: "分享一件最近完成的小作品", author: "示例同学" },
    { board: "兴趣安利吧", title: "最近喜欢的一本书或一首歌", author: "示例同学" },
    { board: "好东西分享吧", title: "一个想推荐给同学的实用网站", author: "示例同学" }
  ]
};
