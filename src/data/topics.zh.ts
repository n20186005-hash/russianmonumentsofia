import type { TopicContent } from '@/lib/topics';

export const topicsZh: Record<string, TopicContent> = {
  // ───────────────────────── 1. history ─────────────────────────
  history: {
    title: '索非亚俄罗斯纪念碑的历史',
    metaTitle: '索非亚俄罗斯纪念碑历史 – 建造与揭幕',
    metaDescription:
      '索非亚俄罗斯纪念碑如何建成：筹款、1882年6月29日揭幕及事件时间线。',
    intro:
      '索非亚俄罗斯纪念碑于1882年6月29日揭幕，是保加利亚解放后城中竖立的第一座纪念碑。它纪念在俄土战争（1877–1878）中阵亡的俄军士兵。',
    sections: [
      {
        id: 'fundraising',
        heading: '筹款与构想',
        body:
          '纪念碑的资金来自战后俄罗斯民众的捐款。其用意是纪念阵亡者，而非彰显某个个人或胜利。',
      },
      {
        id: 'unveiling',
        heading: '1882年6月29日揭幕',
        body:
          '纪念碑于1882年6月29日在今天“俄罗斯纪念碑广场”的十字路口隆重揭幕，是新保加利亚首都的第一座纪念碑。',
      },
      {
        id: 'authorship',
        heading: '作者之谜',
        body:
          '官方文件对项目的作者语焉不详。史家常提到建筑师沃卡尔（Vokar）与院士舍伍德（V. I. Sherwood），但没有任何归属得到确证。',
      },
    ],
    faq: [
      { question: '俄罗斯纪念碑何时揭幕？', answer: '它于1882年6月29日揭幕，距保加利亚解放仅四年。' },
      { question: '为什么要建俄罗斯纪念碑？', answer: '为纪念在俄土战争（1877–1878）中牺牲、并促成保加利亚解放的俄军士兵。' },
      { question: '纪念碑是谁设计的？', answer: '作者并无文献记载，部分资料将其归于建筑师沃卡尔或院士舍伍德。' },
    ],
    related: ['inscriptions', 'architecture', 'russian-monument-square', 'history/russo-turkish-war', 'nearby/tsar-liberator-monument'],
  },

  // ───────────────────────── 2. inscriptions ─────────────────────────
  inscriptions: {
    title: '俄罗斯纪念碑上的铭文',
    metaTitle: '俄罗斯纪念碑铭文 – 原文、译文与含义',
    metaDescription:
      '俄罗斯纪念碑上写的是什么：原文、中文译文、俄罗斯国徽与历史背景。',
    intro:
      '纪念碑各面刻有俄文铭文，既有宗教意义，也承载着与1877–1878年战争有关的历史背景。',
    sections: [
      {
        id: 'west',
        heading: '西面铭文',
        body:
          '西面刻有“Не нам, не нам, а имени Твоему”（“不是归于我们，不是归于我们，乃归于你的名”），并标注年代1877–1878——出自东正教传统的词句。',
      },
      {
        id: 'east',
        heading: '东面浮雕与国徽',
        body:
          '东面为石质浮雕，饰以俄罗斯帝国国徽与圣乔治十字——俄罗斯授予英勇行为的军事勋章。',
      },
      {
        id: 'language',
        heading: '为何使用俄文',
        body:
          '纪念碑上所有铭文均为俄文，因为它是俄罗斯方面倡议兴建、并纪念俄罗斯军队的。',
      },
    ],
    faq: [
      { question: '俄罗斯纪念碑上写着什么？', answer: '西面为“不是归于我们，乃归于你的名”及年代1877–1878；东面为俄罗斯国徽与圣乔治十字。' },
      { question: '铭文使用什么语言？', answer: '全部为俄文，因纪念碑纪念的是俄罗斯军队。' },
      { question: '“不是归于我们”是什么意思？', answer: '它出自东正教传统，意为“不归于我们，乃归于你的名”，表达谦卑与感恩。' },
    ],
    related: ['history', 'architecture', 'russian-monument-square'],
  },

  // ───────────────────────── 3. architecture ─────────────────────────
  architecture: {
    title: '俄罗斯纪念碑的建筑与设计',
    metaTitle: '俄罗斯纪念碑建筑 – 造型、材质与作者',
    metaDescription:
      '索非亚俄罗斯纪念碑的造型、材质与基座，以及关于其创作者的争议。',
    intro:
      '俄罗斯纪念碑是一座截顶四面金字塔（方尖碑），立于三层基座之上。设计严谨而简洁，雕塑重点清晰。',
    sections: [
      {
        id: 'form',
        heading: '造型与轮廓',
        body:
          '纪念碑由截顶金字塔建于三层石质基座之上构成，轮廓挺拔垂直，从远处即可辨认。',
      },
      {
        id: 'materials',
        heading: '材质',
        body:
          '主要材料为石材与青铜，含青铜细部与浮雕。历经数次修缮，表面得以保存至今。',
      },
      {
        id: 'authors',
        heading: '作者之争',
        body:
          '与历史一样，建筑项目的作者仍无定论，常被提及的名字是建筑师沃卡尔与院士舍伍德。',
      },
    ],
    faq: [
      { question: '俄罗斯纪念碑由什么建成？', answer: '由石材与青铜建成，带三层基座及青铜浮雕与细部。' },
      { question: '纪念碑是什么造型？', answer: '一座截顶四面金字塔（方尖碑），立于三层基座之上。' },
      { question: '纪念碑的建筑师是谁？', answer: '作者无文献记载，或归于建筑师沃卡尔或院士舍伍德。' },
    ],
    related: ['history', 'inscriptions', 'russian-monument-square'],
  },

  // ───────────────────────── 4. russian-monument-square ─────────────────────────
  'russian-monument-square': {
    title: '索非亚“俄罗斯纪念碑广场”',
    metaTitle: '俄罗斯纪念碑广场索非亚 – 纪念碑、广场与街区',
    metaDescription:
      '俄罗斯纪念碑与“俄罗斯纪念碑广场”的区别：纪念碑本身、周边十字路口与城市语境。',
    intro:
      '俄罗斯纪念碑与“俄罗斯纪念碑广场”指向索非亚市中心的同一个知名地点，但有两个角度：纪念碑是石质金字塔，广场是其周围公共空间。',
    sections: [
      {
        id: 'monument',
        heading: '纪念碑本身',
        body:
          '纪念碑是1882年的历史建筑，为纪念俄土战争而建，是广场的核心物体。',
      },
      {
        id: 'square',
        heading: '十字路口与广场',
        body:
          '“俄罗斯纪念碑广场”是纪念碑周围环形交叉口与公共空间，马其顿大道、斯科别列夫将军大道与托特列本将军大道在此交汇。',
      },
      {
        id: 'district',
        heading: '城市中心的一部分',
        body:
          '如今该广场被视为索非亚中心的一部分，也是连接市中心街区与城市南部的重要交通枢纽。',
      },
    ],
    faq: [
      { question: '“俄罗斯纪念碑广场”在哪里？', answer: '位于马其顿大道、斯科别列夫将军大道与托特列本将军大道交汇处，索非亚中心区。' },
      { question: '纪念碑和广场是同一个吗？', answer: '指同一地点但角度不同：纪念碑是建筑本身，广场是周围的公共空间。' },
      { question: '有哪些大道在此交汇？', answer: '马其顿大道、斯科别列夫将军大道与托特列本将军大道。' },
    ],
    related: ['history', 'map', 'transport', 'nearby/tsar-liberator-monument'],
  },

  // ───────────────────────── 5. map ─────────────────────────
  map: {
    title: '俄罗斯纪念碑的地图与准确位置',
    metaTitle: '索非亚俄罗斯纪念碑地图 – 坐标与地址',
    metaDescription:
      '索非亚俄罗斯纪念碑的精确坐标、地址与路口，以及步行入口。',
    intro:
      '俄罗斯纪念碑位于索非亚中心“俄罗斯纪念碑广场”的环形交叉口。以下是坐标与建议的步行入口。',
    sections: [
      {
        id: 'coords',
        heading: '坐标与地址',
        body:
          '坐标约为北纬42.6923°、东经23.3104°。地址为马其顿大道51号，1606索非亚，位于与斯科别列夫、托特列本大道交汇处。',
      },
      {
        id: 'junction',
        heading: '路口',
        body:
          '纪念碑位于繁忙环岛的中心。过街请走地下通道与人行横道——务必留意车辆。',
      },
      {
        id: 'entrances',
        heading: '步行入口',
        body:
          '最方便的入口沿马其顿大道人行道。从中央步行区与维托沙大道步行约需15–20分钟。',
      },
    ],
    faq: [
      { question: '俄罗斯纪念碑的准确地址是？', answer: '马其顿大道51号，1606索非亚，保加利亚，位于“俄罗斯纪念碑广场”。' },
      { question: '坐标是什么？', answer: '约北纬42.6923°、东经23.3104°。' },
      { question: '从哪里步行进入最方便？', answer: '沿马其顿大道人行道；从市中心步行约15–20分钟。' },
    ],
    related: ['transport', 'russian-monument-square', 'accessibility', 'metro'],
  },

  // ───────────────────────── 6. transport ─────────────────────────
  transport: {
    title: '如何前往俄罗斯纪念碑',
    metaTitle: '前往俄罗斯纪念碑的交通 – 公交、步行与出租车',
    metaDescription:
      '前往俄罗斯纪念碑的交通方式比较：电车、巴士、地铁、步行与出租车。',
    intro:
      '乘公交、步行或出租车都可方便抵达俄罗斯纪念碑。以下列出各方式的优点，便于你选择最合适的一种。',
    sections: [
      {
        id: 'public',
        heading: '公共交通',
        body:
          '4、5、15路电车停靠“俄罗斯纪念碑广场”站。巴士与无轨电车也在附近的马其顿大道设站。',
      },
      {
        id: 'walking',
        heading: '步行',
        body:
          '从亚历山大大教堂步行约20–25分钟，从中央步行区与维托沙大道约15–20分钟。',
      },
      {
        id: 'taxi',
        heading: '出租车与网约车',
        body:
          '索非亚出租车与网约车十分便利。该广场是繁忙路口，出发前请先核对路线。',
      },
    ],
    faq: [
      { question: '坐哪路电车到俄罗斯纪念碑？', answer: '4、5、15路电车停靠广场上的“俄罗斯纪念碑广场”站。' },
      { question: '从市中心步行多远？', answer: '从中央步行区与维托沙大道步行约15–20分钟。' },
      { question: '附近有停车场吗？', answer: '周边街道有路边付费停车；详见停车页面。' },
    ],
    related: ['metro', 'map', 'from-sofia-airport', 'parking', 'accessibility'],
  },

  // ───────────────────────── 7. metro ─────────────────────────
  metro: {
    title: '乘地铁前往俄罗斯纪念碑',
    metaTitle: '地铁到俄罗斯纪念碑 – 车站与最后一段步行',
    metaDescription:
      '哪些地铁站离俄罗斯纪念碑最近，以及到广场还需步行多远。',
    intro:
      '地铁并不正好停靠“俄罗斯纪念碑广场”，但有几座车站在步行距离内。以下是最方便的选择。',
    sections: [
      {
        id: 'lines',
        heading: '地铁线路',
        body:
          '索非亚地铁3号线贯穿市中心。离纪念碑最近的车站步行约10–15分钟。',
      },
      {
        id: 'last-walk',
        heading: '最后一段步行',
        body:
          '出地铁后沿马其顿大道方向、走人行道前往广场，并使用人行横道过街。',
      },
      {
        id: 'combine',
        heading: '与电车结合',
        body:
          '为缩短步行，可在地铁后换乘4、5或15路电车至广场站。',
      },
    ],
    faq: [
      { question: '俄罗斯纪念碑有地铁站吗？', answer: '广场上没有直接站；3号线最近的车站步行约10–15分钟。' },
      { question: '从地铁步行多远？', answer: '沿马其顿大道人行道步行约10–15分钟。' },
      { question: '可以地铁转电车吗？', answer: '可以——从地铁换乘4、5或15路电车到“俄罗斯纪念碑广场”站。' },
    ],
    related: ['transport', 'map', 'from-sofia-airport'],
  },

  // ───────────────────────── 8. from-sofia-airport ─────────────────────────
  'from-sofia-airport': {
    title: '从索非亚机场到俄罗斯纪念碑',
    metaTitle: '索非亚机场到俄罗斯纪念碑交通：地铁与换乘',
    metaDescription:
      '如何从索非亚机场乘地铁到俄罗斯纪念碑，含换乘与行李建议。',
    intro:
      '从索非亚机场到俄罗斯纪念碑，最常见的是乘地铁。行程需一次换乘，但路线直接、方便。',
    sections: [
      {
        id: 'metro-line',
        heading: '地铁4号线（机场线）',
        body:
          '从机场乘坐地铁M4（机场线）到“Serdike（塞尔迪卡）”站，再换乘2号线或继续乘电车/巴士前往纪念碑。',
      },
      {
        id: 'transfer',
        heading: '在“Serdike”换乘',
        body:
          '在“Serdike”可换乘地面公共交通（4、5、15路电车或巴士）前往“俄罗斯纪念碑广场”。',
      },
      {
        id: 'luggage',
        heading: '行李建议',
        body:
          '地铁有楼梯与扶梯；行李较重时请预留更多换乘时间。出租车更直接但更贵。',
      },
    ],
    faq: [
      { question: '从机场坐地铁到纪念碑？', answer: '可以：乘M4到“Serdike”，再换乘4、5或15路电车到“俄罗斯纪念碑广场”。' },
      { question: '需要换乘几次？', answer: '一次换乘——在“Serdike”于机场线与地面交通之间。' },
      { question: '从机场打车方便吗？', answer: '方便，出租车更直接但更贵；地铁是经济之选。' },
    ],
    related: ['transport', 'metro', 'map'],
  },

  // ───────────────────────── 9. parking ─────────────────────────
  parking: {
    title: '俄罗斯纪念碑周边停车',
    metaTitle: '俄罗斯纪念碑停车索非亚 – 区域与规则',
    metaDescription:
      '俄罗斯纪念碑周边哪里停车：路边付费区、规则及官方查询链接。',
    intro:
      '“俄罗斯纪念碑广场”周边多为路边付费停车。车位有限且区域繁忙，因此公共交通往往更方便。',
    sections: [
      {
        id: 'street',
        heading: '路边付费停车',
        body:
          '周边街道设有蓝色与绿色付费区。周日和付费时段外停车免费。',
      },
      {
        id: 'availability',
        heading: '车位情况',
        body:
          '空闲车位有限，尤其是工作日。若自驾出行，请避开高峰时段到达。',
      },
      {
        id: 'official',
        heading: '官方查询',
        body:
          '出行前请在索非亚市政厅官网核对当前区域、费率与时段。',
      },
    ],
    faq: [
      { question: '有免费停车吗？', answer: '路边停车在周日及付费时段外免费（视区域而定）。' },
      { question: '难找车位吗？', answer: '是的，工作日车位有限；公共交通更可靠。' },
      { question: '在哪里查费率？', answer: '在索非亚市政厅官网（sofia.bg）查询当前区域与时段。' },
    ],
    related: ['transport', 'map', 'accessibility'],
  },

  // ───────────────────────── 10. accessibility ─────────────────────────
  accessibility: {
    title: '俄罗斯纪念碑的无障碍参观',
    metaTitle: '俄罗斯纪念碑无障碍 – 人行道、过街与路线',
    metaDescription:
      '行动不便者如何参观俄罗斯纪念碑：人行道、过街与建议路线。',
    intro:
      '俄罗斯纪念碑是开放广场上的露天景点，可从周边人行道抵达。部分过街处可能不平。',
    sections: [
      {
        id: 'surfaces',
        heading: '人行道与路面',
        body:
          '广场为开放空间，沿大道设人行道。路口周边路面部分路段不平整。',
      },
      {
        id: 'crossing',
        heading: '过街',
        body:
          '路口繁忙，请使用地下通道与人行横道。高峰时段最好有人陪同。',
      },
      {
        id: 'approach',
        heading: '建议路线',
        body:
          '对行动不便的访客，建议从马其顿大道主人行道进入，此处路面最为平整。',
      },
    ],
    faq: [
      { question: '俄罗斯纪念碑轮椅可达吗？', answer: '可达，作为带人行道的开放广场；从马其顿大道进入最为平整。' },
      { question: '到纪念碑有台阶吗？', answer: '纪念碑本身无台阶，但路口过街需注意车流。' },
      { question: '哪里过街最方便？', answer: '马其顿大道周边的人行横道与地下通道。' },
    ],
    related: ['map', 'transport', 'parking'],
  },

  // ───────────────────────── 11. nearby/tsar-liberator-monument ─────────────────────────
  'nearby/tsar-liberator-monument': {
    title: '沙皇解放者纪念碑',
    metaTitle: '沙皇解放者纪念碑 – 历史及与俄罗斯纪念碑的区别',
    metaDescription:
      '索非亚的沙皇解放者纪念碑：历史、作者，及其与俄罗斯纪念碑的区别。',
    intro:
      '沙皇解放者纪念碑是索非亚最具辨识度的纪念碑之一，为纪念沙皇亚历山大二世而建。无论体量还是立意，它都与俄罗斯纪念碑不同。',
    sections: [
      {
        id: 'history',
        heading: '历史与作者',
        body:
          '纪念碑于1907年根据意大利雕塑家阿诺尔多·佐基（Arnoldo Zocchi）的设计揭幕，献给“保加利亚的解放者”沙皇亚历山大二世。',
      },
      {
        id: 'location',
        heading: '位置',
        body:
          '位于“沙皇解放者”大道，在俄罗斯纪念碑以北约2公里——穿过市中心步行或乘电车都很惬意。',
      },
      {
        id: 'difference',
        heading: '与俄罗斯纪念碑的区别',
        body:
          '俄罗斯纪念碑纪念具体的俄土战争（1877–1878），而沙皇解放者纪念碑献给亚历山大二世本人，体量也更大。',
      },
    ],
    faq: [
      { question: '沙皇解放者是谁？', answer: '俄罗斯皇帝亚历山大二世，其统治与1878年保加利亚的解放相关。' },
      { question: '离俄罗斯纪念碑多远？', answer: '以北约2公里，步行穿过市中心约25分钟。' },
      { question: '作者是谁？', answer: '意大利雕塑家阿诺尔多·佐基，1907年揭幕。' },
    ],
    related: ['history', 'russian-monument-square', 'nearby/unknown-soldier-monument', 'routes/liberation-memorials'],
  },

  // ───────────────────────── 12. nearby/doctors-monument ─────────────────────────
  'nearby/doctors-monument': {
    title: '医生纪念碑',
    metaTitle: '医生纪念碑 – 医护人员与纪念',
    metaDescription:
      '索非亚的医生纪念碑：战争中医护人员的角色及如何参观。',
    intro:
      '医生纪念碑纪念在战争中救治伤员而牺牲的医护人员，补充了俄罗斯纪念碑周边的纪念主题。',
    sections: [
      {
        id: 'meaning',
        heading: '含义',
        body:
          '纪念碑致敬在执行任务中牺牲的医生与卫生员，提醒人们战争中的人道一面。',
      },
      {
        id: 'context',
        heading: '历史背景',
        body:
          '医护人员是保加利亚军事史的一部分；该纪念碑是为纪念其奉献而建的数座纪念物之一。',
      },
      {
        id: 'visit',
        heading: '如何参观',
        body:
          '纪念碑位于索非亚中心，可与其他解放纪念物轻松串联游览。',
      },
    ],
    faq: [
      { question: '医生纪念碑纪念谁？', answer: '纪念在战争中救治伤员时牺牲的医生与卫生员。' },
      { question: '在哪里？', answer: '位于索非亚中心，可与其他纪念物串联。' },
      { question: '与俄罗斯纪念碑有关吗？', answer: '共享战争与纪念主题，但是立意不同的独立纪念碑。' },
    ],
    related: ['history', 'routes/liberation-memorials', 'nearby/tsar-liberator-monument'],
  },

  // ───────────────────────── 13. nearby/unknown-soldier-monument ─────────────────────────
  'nearby/unknown-soldier-monument': {
    title: '无名战士纪念碑',
    metaTitle: '索非亚无名战士纪念碑 – 位置与仪式',
    metaDescription:
      '索非亚无名战士纪念碑在哪里、象征什么，以及如何怀敬意参观。',
    intro:
      '无名战士纪念碑纪念那些姓名已无从知晓的阵亡者。它是索非亚中心的纪念物之一，也是举行官方仪式的场所。',
    sections: [
      {
        id: 'location',
        heading: '位置',
        body:
          '纪念碑在奥博里什泰街的圣索菲亚大教堂旁，离亚历山大·涅夫斯基大教堂只有一小段步行路程。',
      },
      {
        id: 'symbol',
        heading: '象征',
        body:
          '它象征对为国捐躯、姓名不详的所有战士的敬意。每逢官方纪念日，前方常点燃长明火。',
      },
      {
        id: 'etiquette',
        heading: '怀敬意参观',
        body:
          '这是静默缅怀之地。请保持安静，不要攀爬纪念碑，并尊重正在进行的仪式。',
      },
    ],
    faq: [
      { question: '无名战士纪念碑在哪里？', answer: '位于索非亚中心，靠近亚历山大大教堂。' },
      { question: '它象征什么？', answer: '对姓名不详、为国捐躯的战士的敬意。' },
      { question: '有长明火吗？', answer: '官方纪念日通常会献花圈；是否有长明火视活动而定。' },
    ],
    related: ['nearby/tsar-liberator-monument', 'history', 'routes/liberation-memorials', 'nearby/alexander-nevsky-cathedral'],
  },

  // ───────────────────────── 14. nearby/alexander-nevsky-cathedral ─────────────────────────
  'nearby/alexander-nevsky-cathedral': {
    title: '亚历山大·涅夫斯基大教堂',
    metaTitle: '亚历山大·涅夫斯基大教堂索非亚 – 历史与参观',
    metaDescription:
      '索非亚的亚历山大·涅夫斯基大教堂：历史、建筑及其与俄罗斯纪念碑的联系。',
    intro:
      '亚历山大·涅夫斯基大教堂是索非亚的象征之一，也是巴尔干最大的东正教堂。它建于纪念俄土战争中阵亡者。',
    sections: [
      {
        id: 'history',
        heading: '历史',
        body:
          '大教堂建于19世纪末至20世纪初，作为对保加利亚解放的感恩之堂，1924年祝圣。',
      },
      {
        id: 'architecture',
        heading: '建筑',
        body:
          '教堂为新拜占庭风格，金顶恢宏，内部宽敞，饰以马赛克与圣像；钟楼可俯瞰全城。',
      },
      {
        id: 'connection',
        heading: '与俄罗斯纪念碑的联系',
        body:
          '两地都纪念俄土战争（1877–1878）。大教堂在纪念碑以北步行约20–25分钟。',
      },
    ],
    faq: [
      { question: '为何建造大教堂？', answer: '作为对俄土战争阵亡者及解放的感恩之堂。' },
      { question: '离俄罗斯纪念碑多远？', answer: '向北步行约20–25分钟，位于索非亚中心。' },
      { question: '要门票吗？', answer: '大教堂免费参观。地下室的基督教艺术博物馆另行售票。' },
    ],
    related: ['nearby/saint-sofia-church', 'nearby/saint-george-rotunda', 'routes/historic-churches', 'nearby/unknown-soldier-monument'],
  },

  // ───────────────────────── 15. nearby/saint-sofia-church ─────────────────────────
  'nearby/saint-sofia-church': {
    title: '圣索菲亚教堂',
    metaTitle: '圣索菲亚教堂 – 历史、地下墓室与参观',
    metaDescription:
      '圣索菲亚教堂：早期基督教历史、考古地下墓室，以及如何从俄罗斯纪念碑前往。',
    intro:
      '圣索菲亚教堂是索非亚最古老的教堂之一，城市亦因它得名。其下发掘出早期基督教地下墓室。',
    sections: [
      {
        id: 'history',
        heading: '历史',
        body:
          '此处自4世纪起即有基督教堂。今天建筑为5–6世纪，是城中极珍贵的早期基督教遗迹。',
      },
      {
        id: 'crypt',
        heading: '考古地下墓室',
        body:
          '教堂之下发掘出早期墓室与地基，已作博物馆式展示，参观时可入内。',
      },
      {
        id: 'visit',
        heading: '从纪念碑前往',
        body:
          '教堂在俄罗斯纪念碑以南步行约10分钟，靠近亚历山大·涅夫斯基大教堂。',
      },
    ],
    faq: [
      { question: '索非亚为何得名？', answer: '城市之名源自圣索菲亚教堂，它是该地区最古老的教堂之一。' },
      { question: '有地下墓室吗？', answer: '有，已发掘出带墓室的早期基督教地下墓室，参观时可入内。' },
      { question: '离俄罗斯纪念碑多远？', answer: '向南步行约10分钟，靠近亚历山大·涅夫斯基大教堂。' },
    ],
    related: ['nearby/alexander-nevsky-cathedral', 'nearby/saint-george-rotunda', 'nearby/ancient-serdica', 'routes/historic-churches'],
  },

  // ───────────────────────── 16. nearby/saint-george-rotunda ─────────────────────────
  'nearby/saint-george-rotunda': {
    title: '圣乔治圆形教堂（Rotunda）',
    metaTitle: '圣乔治圆形教堂索非亚 – 罗马遗产与壁画',
    metaDescription:
      '索非亚的圣乔治圆形教堂：罗马起源、早期壁画及如何参观。',
    intro:
      '圣乔治圆形教堂是索非亚保存最古老的建筑之一，建于罗马时代，历经多个世纪改建。',
    sections: [
      {
        id: 'roman',
        heading: '罗马起源',
        body:
          '建筑可追溯至4世纪，即罗马城市塞尔迪卡时期，最初为公共或宫殿建筑的一部分。',
      },
      {
        id: 'frescoes',
        heading: '早期壁画',
        body:
          '内部保留多个时期的壁画层——从早期基督教到后世，讲述着建筑的历史。',
      },
      {
        id: 'visit',
        heading: '参观',
        body:
          '圆形教堂位于市中心，靠近总统府与圣索菲亚教堂，可轻松纳入罗马主题游览。',
      },
    ],
    faq: [
      { question: '圆形教堂多老？', answer: '可追溯至4世纪，即塞尔迪卡的罗马时期。' },
      { question: '在哪里？', answer: '位于索非亚中心，靠近总统府与圣索菲亚教堂。' },
      { question: '有壁画吗？', answer: '有，保存着不同历史时期的壁画层。' },
    ],
    related: ['nearby/saint-sofia-church', 'nearby/ancient-serdica', 'routes/roman-sofia', 'routes/historic-churches'],
  },

  // ───────────────────────── 17. nearby/saint-nedelya-church ─────────────────────────
  'nearby/saint-nedelya-church': {
    title: '圣涅杰利亚教堂',
    metaTitle: '圣涅杰利亚教堂索非亚 – 历史与意义',
    metaDescription:
      '索非亚的圣涅杰利亚教堂：它在城市历史中的角色及如何参观。',
    intro:
      '圣涅杰利亚教堂是索非亚中心一座重要教堂，历史悠久，对城市生活意义重大。',
    sections: [
      {
        id: 'history',
        heading: '历史',
        body:
          '该教堂早在中世纪即有记载，历经多次重建。今天建筑为20世纪初所建。',
      },
      {
        id: 'role',
        heading: '在城市中的角色',
        body:
          '它是索非亚中心的主要东正教堂之一，也是重要城市与国家级活动的场所。',
      },
      {
        id: 'visit',
        heading: '参观',
        body:
          '它位于中心区，邻近其他地标，可轻松纳入教堂步行游览。',
      },
    ],
    faq: [
      { question: '圣涅杰利亚教堂在哪里？', answer: '位于索非亚中心区，邻近其他中央地标。' },
      { question: '多老？', answer: '中世纪即有记载；今天建筑为20世纪初。' },
      { question: '适合教堂游览吗？', answer: '适合，可轻松纳入中心教堂步行路线。' },
    ],
    related: ['routes/historic-churches', 'nearby/saint-sofia-church', 'nearby/palace-of-justice'],
  },

  // ───────────────────────── 18. nearby/ancient-serdica ─────────────────────────
  'nearby/ancient-serdica': {
    title: '古代塞尔迪卡',
    metaTitle: '古代塞尔迪卡 – 遗迹、路线与入口',
    metaDescription:
      '在索非亚看什么古代塞尔迪卡：发掘的街道、城墙及如何徒步游览。',
    intro:
      '古代塞尔迪卡是罗马城市，现代索非亚就建在其遗迹之上。市中心已发掘出街道、建筑与城墙。',
    sections: [
      {
        id: 'remains',
        heading: '保存了什么',
        body:
          '市中心可见罗马街道、房屋与城墙的区段，部分已作博物馆式展示并向游客开放。',
      },
      {
        id: 'route',
        heading: '参观路线',
        body:
          '发掘区段散布于中心区，建议从独立广场出发徒步参观。',
      },
      {
        id: 'entry',
        heading: '入口',
        body:
          '先走独立广场下方的免费遗址区，再到玛丽亚·路易莎大道售票展厅看出土文物。',
      },
    ],
    faq: [
      { question: '什么是古代塞尔迪卡？', answer: '罗马城市，索非亚即建在其遗迹之上。' },
      { question: '遗迹在哪里可见？', answer: '中心区——独立广场与塞尔迪卡地铁站一带。' },
      { question: '要门票吗？', answer: '独立广场下方的公共通道免费，考古展厅须购票。' },
    ],
    related: ['nearby/saint-george-rotunda', 'routes/roman-sofia', 'nearby/archaeological-museum', 'nearby/sofia-history-museum'],
  },

  // ───────────────────────── 19. nearby/sofia-history-museum ─────────────────────────
  'nearby/sofia-history-museum': {
    title: '索非亚历史博物馆',
    metaTitle: '索非亚历史博物馆 – 展览与参观',
    metaDescription:
      '索非亚历史博物馆：展示城市发展的哪些方面，及如何参观。',
    intro:
      '索非亚历史博物馆讲述城市从古至今的历史，是理解索非亚发展的良好起点。',
    sections: [
      {
        id: 'exhibits',
        heading: '展览',
        body:
          '博物馆展示考古发现、奥斯曼时期器物及近现代城市史，包括其作为首都的发展。',
      },
      {
        id: 'branches',
        heading: '分馆',
        body:
          '博物馆在城内有几处分馆，各自展出不同主题。想看城市历史常设展，请到班斯基广场 1 号的旧矿泉浴场。',
      },
      {
        id: 'visit',
        heading: '参观',
        body:
          '博物馆位于中心区，可轻松与古代塞尔迪卡及其他博物馆串联。',
      },
    ],
    faq: [
      { question: '博物馆展示什么？', answer: '索非亚从古至今的历史——考古、奥斯曼时期与近现代史。' },
      { question: '有分馆吗？', answer: '有，该机构设有数座不同主题的分馆。' },
      { question: '在哪里？', answer: '位于索非亚中心区，邻近其他博物馆与古代塞尔迪卡。' },
    ],
    related: ['nearby/ancient-serdica', 'nearby/archaeological-museum', 'routes/rainy-day-museums'],
  },

  // ───────────────────────── 20. nearby/archaeological-museum ─────────────────────────
  'nearby/archaeological-museum': {
    title: '国家考古博物馆',
    metaTitle: '考古博物馆索非亚 – 展览与参观',
    metaDescription:
      '索非亚国家考古博物馆：主要展览主题及如何参观。',
    intro:
      '国家考古博物馆是保加利亚最古老的博物馆之一，藏有大量古代与中世纪文物。',
    sections: [
      {
        id: 'exhibits',
        heading: '展览',
        body:
          '藏品涵盖史前、古代与中世纪——今保加利亚境内的黄金、钱币、雕塑与铭文。',
      },
      {
        id: 'building',
        heading: '建筑',
        body:
          '博物馆设于原大清真寺（库尔舒姆卢清真寺）内，位于索非亚中心。',
      },
      {
        id: 'visit',
        heading: '参观',
        body:
          '位于市中心、独立广场旁，雨天可与其他博物馆串联游览。',
      },
    ],
    faq: [
      { question: '考古博物馆里有什么？', answer: '史前、古代与中世纪——文物、钱币、雕塑与铭文。' },
      { question: '建筑在哪里？', answer: '位于市中心原大清真寺内，独立广场旁。' },
      { question: '适合雨天吗？', answer: '适合，与其他中心博物馆一起是雨天的好选择。' },
    ],
    related: ['nearby/sofia-history-museum', 'nearby/ancient-serdica', 'routes/rainy-day-museums'],
  },

  // ───────────────────────── 21. nearby/palace-of-justice ─────────────────────────
  'nearby/palace-of-justice': {
    title: '司法宫',
    metaTitle: '司法宫索非亚 – 建筑与集合点',
    metaDescription:
      '索非亚的司法宫：建筑、历史，以及为何是方便的步行集合点。',
    intro:
      '司法宫是索非亚中心一座具代表性的建筑，带有醒目的体量与钟楼，是步行游览的便利集合点。',
    sections: [
      {
        id: 'architecture',
        heading: '建筑',
        body:
          '建筑为 neo-classical 风格，立面厚重，带钟楼，建于20世纪初。',
      },
      {
        id: 'role',
        heading: '角色',
        body:
          '它是司法机构的所在地，也是索非亚中心 recognizable 的天际线之一。',
      },
      {
        id: 'meeting',
        heading: '集合点',
        body:
          '凭借中心位置与易辨识的钟楼，司法宫是步行路线的便利起点。',
      },
    ],
    faq: [
      { question: '司法宫在哪里？', answer: '位于索非亚中心区，带醒目的钟楼。' },
      { question: '可以参观内部吗？', answer: '建筑为运作中的司法机构；游客主要关注外部建筑。' },
      { question: '为何是好的集合点？', answer: '中心位置、易于辨识，且邻近其他地标。' },
    ],
    related: ['nearby/saint-nedelya-church', 'routes/historic-centre', 'routes/monument-to-vitosha'],
  },

  // ───────────────────────── 22. nearby/five-corners ─────────────────────────
  'nearby/five-corners': {
    title: '五岔路口（Petite Kiosheta）',
    metaTitle: '五岔路口索非亚 – 街区、街道与历史',
    metaDescription:
      '索非亚的“五岔路口”：这是哪个街区、哪些街道交汇，以及它如何变迁。',
    intro:
      '“五岔路口”是索非亚一个路口与街区的俗称，与城市生活及街道网络的历史相关。',
    sections: [
      {
        id: 'place',
        heading: '地点',
        body:
          '该名指多条街道交汇的路口，是索非亚日常城市肌理的一部分。',
      },
      {
        id: 'streets',
        heading: '街道与街区',
        body:
          '此区为密集建成的街区，有商铺与交通枢纽。这里的街道折射出城市的历史发展。',
      },
      {
        id: 'change',
        heading: '随时间变迁',
        body:
          '与许多索非亚街区一样，“五岔路口”随城市增长在数十年间不断变化。',
      },
    ],
    faq: [
      { question: '“五岔路口”在哪里？', answer: '位于索非亚中心区，多条街道交汇处。' },
      { question: '为何叫这个名字？', answer: '源自路口形状——多条街道在此交汇。' },
      { question: '离俄罗斯纪念碑近吗？', answer: '位于中心，可轻松纳入步行游览。' },
    ],
    related: ['history/skobelev-totleben', 'routes/historic-centre', 'russian-monument-square'],
  },

  // ───────────────────────── 23. history/russo-turkish-war ─────────────────────────
  'history/russo-turkish-war': {
    title: '俄土战争（1877–1878）',
    metaTitle: '俄土战争 1877–1878 – 起因与结果',
    metaDescription:
      '理解俄罗斯纪念碑所需、关于俄土战争（1877–1878）的基本要点。',
    intro:
      '俄土战争（1877–1878）是导致保加利亚从奥斯曼统治下解放的冲突。俄罗斯纪念碑正是为纪念它而建。',
    sections: [
      {
        id: 'causes',
        heading: '起因',
        body:
          '这场战争是俄罗斯与奥斯曼帝国一系列冲突的一部分，巴尔干各族人民在奥斯曼统治下的命运是关键因素。',
      },
      {
        id: 'course',
        heading: '战争进程',
        body:
          '战事包括渡过多瑙河、巴尔干山区的战斗，以及向索非亚与埃迪尔内推进。许多事件与今保加利亚城市相关。',
      },
      {
        id: 'outcome',
        heading: '结果与《圣斯特凡诺条约》',
        body:
          '战争于1878年以《圣斯特凡诺条约》（3月3日）结束，奠定了第三保加利亚国家的基础。',
      },
    ],
    faq: [
      { question: '俄土战争是什么时候？', answer: '1877–1878年；以1878年3月3日《圣斯特凡诺条约》结束。' },
      { question: '为何对保加利亚重要？', answer: '它促成了保加利亚从奥斯曼统治下解放。' },
      { question: '为何与俄罗斯纪念碑相关？', answer: '纪念碑为纪念在这场战争中牺牲的俄军士兵而建。' },
    ],
    related: ['history', 'history/sofia-1878', 'history/russian-vs-soviet-monument', 'nearby/tsar-liberator-monument'],
  },

  // ───────────────────────── 24. history/sofia-1878 ─────────────────────────
  'history/sofia-1878': {
    title: '1878年的索非亚',
    metaTitle: '索非亚解放 1878 – 事件与地点',
    metaDescription:
      '1878年解放时索非亚发生了什么，以及哪些地点与此相关。',
    intro:
      '1878年，索非亚从奥斯曼统治下解放，不久后被选为新保加利亚国家的首都。',
    sections: [
      {
        id: 'liberation',
        heading: '解放',
        body:
          '城市在俄土战争进程中获得解放。今天市中心多处标记着相关事件。',
      },
      {
        id: 'capital',
        heading: '选为首都',
        body:
          '解放后索非亚被选为首都，这不可逆地改变了城市面貌与地位。',
      },
      {
        id: 'places',
        heading: '相关地点',
        body:
          '俄罗斯纪念碑、沙皇解放者纪念碑及其他纪念物标记着这一时期，便于串联游览。',
      },
    ],
    faq: [
      { question: '索非亚何时解放？', answer: '1878年，在俄土战争进程中。' },
      { question: '索非亚为何成为首都？', answer: '解放后，城市被选为第三保加利亚国家的首都。' },
      { question: '哪些地点标记1878年？', answer: '俄罗斯纪念碑、沙皇解放者纪念碑及其他解放纪念物。' },
    ],
    related: ['history', 'history/russo-turkish-war', 'routes/liberation-memorials'],
  },

  // ───────────────────────── 25. history/russian-vs-soviet-monument ─────────────────────────
  'history/russian-vs-soviet-monument': {
    title: '俄罗斯纪念碑与苏联纪念碑的区别',
    metaTitle: '俄罗斯 vs 苏联纪念碑 – 区别与混淆',
    metaDescription:
      '为何索非亚的俄罗斯纪念碑不是“苏联的”：时代、缘由与含义的区别。',
    intro:
      '俄罗斯纪念碑常与“苏联纪念碑”混淆。二者来自不同时代、纪念不同事件；本页厘清区别。',
    sections: [
      {
        id: 'russian',
        heading: '俄罗斯纪念碑（1882）',
        body:
          '1882年兴建，纪念俄土战争（1877–1878）中的俄军及保加利亚的解放。',
      },
      {
        id: 'soviet',
        heading: '苏联纪念碑（20世纪）',
        body:
          '苏联纪念碑关联较晚的时代与第二次世界大战，是情境不同的独立物体。',
      },
      {
        id: 'why-confused',
        heading: '为何被混淆',
        body:
          '二者因共通的“俄/苏”字眼与俄罗斯主题而混用，但历史上属于不同时期与不同缘由。',
      },
    ],
    faq: [
      { question: '俄罗斯纪念碑是苏联的吗？', answer: '不是。它建于1882年，纪念1878年解放，而非苏联时代。' },
      { question: '区别是什么？', answer: '不同时代与缘由：俄土战争 vs 第二次世界大战与苏联时期。' },
      { question: '为何会混淆二者？', answer: '因共通的俄罗斯主题与相似名称，但历史上属于不同时期。' },
    ],
    related: ['history', 'history/russo-turkish-war', 'nearby/tsar-liberator-monument'],
  },

  // ───────────────────────── 26. history/skobelev-totleben ─────────────────────────
  'history/skobelev-totleben': {
    title: '斯科别列夫与托特列本——街名由来',
    metaTitle: '斯科别列夫与托特列本 – 大道名称的由来',
    metaDescription:
      '俄罗斯纪念碑周边“斯科别列夫”与“托特列本”大道的名称从何而来。',
    intro:
      '在俄罗斯纪念碑交汇的“斯科别列夫将军大道”与“托特列本将军大道”，以俄土战争中的俄军将领命名。',
    sections: [
      {
        id: 'skobelev',
        heading: '米哈伊尔·斯科别列夫将军',
        body:
          '米哈伊尔·斯科别列夫是俄土战争（1877–1878）中的俄军将领，在保加利亚备受敬重。',
      },
      {
        id: 'totleben',
        heading: '爱德华·托特列本将军',
        body:
          '爱德华·托特列本是俄军工程兵将军，以同一战争中的要塞工程才能著称。',
      },
      {
        id: 'streets',
        heading: '大道名称',
        body:
          '广场周边的两条大道以二人命名——是街区与战争记忆的又一联系。',
      },
    ],
    faq: [
      { question: '斯科别列夫与托特列本是谁？', answer: '俄土战争（1877–1878）中的俄军将领。' },
      { question: '大道为何以他们命名？', answer: '为纪念他们在促成解放的战争中的贡献。' },
      { question: '在哪里交汇？', answer: '在“俄罗斯纪念碑广场”，与马其顿大道一起。' },
    ],
    related: ['history', 'russian-monument-square', 'nearby/five-corners'],
  },

  // ───────────────────────── 27. history/old-photographs ─────────────────────────
  'history/old-photographs': {
    title: '“俄罗斯纪念碑广场”的老照片',
    metaTitle: '俄罗斯纪念碑老照片 – 过去与现在',
    metaDescription:
      '根据老照片与档案，看“俄罗斯纪念碑广场”数十年来如何变化。',
    intro:
      '老照片显示“俄罗斯纪念碑广场”如何从19世纪末的路口，变为今天繁忙的城市中心。',
    sections: [
      {
        id: 'early',
        heading: '早期照片',
        body:
          '最早的照片显示纪念碑在1882年揭幕后不久，周边仍是一派未开发的地形。',
      },
      {
        id: 'growth',
        heading: '城市生长',
        body:
          '20世纪，周边空间被建筑与交通填满，路口成为关键的交通节点。',
      },
      {
        id: 'today',
        heading: '过去与现在',
        body:
          '档案照片与当代照片对比，揭示此地作为索非亚中心的一脉相承。',
      },
    ],
    faq: [
      { question: '从何时起有纪念碑的照片？', answer: '自1882年揭幕不久即有早期照片留存。' },
      { question: '在哪里看老照片？', answer: '公共档案与博物馆收藏；使用请核对来源。' },
      { question: '广场变化大吗？', answer: '很大——从开放路口到繁忙市中心，但纪念碑仍在。' },
    ],
    related: ['history', 'russian-monument-square', 'history/skobelev-totleben'],
  },

  // ───────────────────────── 28. guides/memorial-etiquette ─────────────────────────
  'guides/memorial-etiquette': {
    title: '参观纪念碑的礼仪',
    metaTitle: '如何在索非亚参观纪念碑 – 礼仪',
    metaDescription:
      '参观索非亚纪念物的实用建议：献花、拍照与仪式。',
    intro:
      '纪念碑是缅怀与敬意之地。几条简单规则能让参观对每个人都尊重而愉快。',
    sections: [
      {
        id: 'flowers',
        heading: '献花',
        body:
          '在官方纪念日献花圈与鲜花是传统。若献花，请安静进行，且勿阻碍通行。',
      },
      {
        id: 'photos',
        heading: '拍照',
        body:
          '请带着敬意拍照——避免让地点失重的姿势，且不要攀爬纪念碑。',
      },
      {
        id: 'rituals',
        heading: '仪式',
        body:
          '遇有官方仪式，请保持距离与安静，尊重隔离带与组织者的指引。',
      },
    ],
    faq: [
      { question: '可以拍纪念碑吗？', answer: '可以，带着敬意——不攀爬、不打扰仪式。' },
      { question: '何时献花？', answer: '在官方纪念日，如3月3日（解放日）。' },
      { question: '仪式上该如何表现？', answer: '保持安静与距离，遵循组织者指引。' },
    ],
    related: ['history', 'nearby/unknown-soldier-monument', 'nearby/tsar-liberator-monument'],
  },

  // ───────────────────────── 29. routes/historic-centre ─────────────────────────
  'routes/historic-centre': {
    title: '历史中心步行路线',
    metaTitle: '历史中心路线索非亚（自俄罗斯纪念碑）',
    metaDescription:
      '从俄罗斯纪念碑穿过索非亚中心的步行路线：距离、过街与停靠点。',
    intro:
      '这条路线从俄罗斯纪念碑出发，经过索非亚中心的主要历史景点，悠闲步行约1.5–2小时。',
    sections: [
      {
        id: 'start',
        heading: '起点：俄罗斯纪念碑',
        body:
          '从纪念碑本身开始，细看铭文，然后沿马其顿大道向北步行。',
      },
      {
        id: 'mid',
        heading: '穿过中心',
        body:
          '继续前往圣索菲亚教堂与亚历山大·涅夫斯基大教堂。各停靠点间步行10–25分钟。',
      },
      {
        id: 'end',
        heading: '终点：中心教堂',
        body:
          '在亚历山大·涅夫斯基大教堂及其广场结束——方便休息与喝咖啡。',
      },
    ],
    faq: [
      { question: '路线多长时间？', answer: '悠闲步行加参观约1.5–2小时。' },
      { question: '步行难吗？', answer: '不难——地形平坦，但有繁忙过街；请走人行横道。' },
      { question: '终点在哪里？', answer: '在市中心的亚历山大·涅夫斯基大教堂。' },
    ],
    related: ['russian-monument-square', 'routes/liberation-memorials', 'routes/historic-churches', 'food/restaurants-near-russian-monument'],
  },

  // ───────────────────────── 30. routes/liberation-memorials ─────────────────────────
  'routes/liberation-memorials': {
    title: '解放纪念物路线',
    metaTitle: '解放纪念物路线索非亚',
    metaDescription:
      '解放相关纪念物游览：俄罗斯纪念碑、沙皇解放者、无名战士等。',
    intro:
      '这条路线串联纪念保加利亚解放的纪念物——从俄罗斯纪念碑到沙皇解放者纪念碑。',
    sections: [
      {
        id: 'start',
        heading: '俄罗斯纪念碑',
        body:
          '起点是俄罗斯纪念碑——解放后第一座纪念碑，为1877–1878年战争而建。',
      },
      {
        id: 'mid',
        heading: '无名战士与沙皇解放者',
        body:
          '继续前往无名战士纪念碑与沙皇解放者纪念碑，结合步行与电车。',
      },
      {
        id: 'theme',
        heading: '主题',
        body:
          '路线讲述解放与记忆的完整故事，而不重复各物体单独的页面。',
      },
    ],
    faq: [
      { question: '包含哪些纪念碑？', answer: '俄罗斯纪念碑、无名战士纪念碑、沙皇解放者纪念碑等。' },
      { question: '步行还是乘车？', answer: '结合——部分路段步行，部分乘电车。' },
      { question: '多长时间？', answer: '含参观与休息约2–3小时。' },
    ],
    related: ['nearby/tsar-liberator-monument', 'nearby/unknown-soldier-monument', 'nearby/doctors-monument', 'routes/historic-centre'],
  },

  // ───────────────────────── 31. routes/historic-churches ─────────────────────────
  'routes/historic-churches': {
    title: '历史教堂路线',
    metaTitle: '市中心历史教堂路线索非亚',
    metaDescription:
      '索非亚中心教堂游览：圣索菲亚、亚历山大·涅夫斯基、圣乔治、圣涅杰利亚。',
    intro:
      '索非亚是拥有千年延续的教堂之城。这条路线步行串联最显著的中央教堂。',
    sections: [
      {
        id: 'start',
        heading: '圣索菲亚与圆形教堂',
        body:
          '从圣索菲亚教堂与圣乔治圆形教堂开始——城市最古老的层面。',
      },
      {
        id: 'cathedral',
        heading: '亚历山大·涅夫斯基',
        body:
          '继续前往亚历山大·涅夫斯基大教堂，索非亚的象征之一、巴尔干最大东正教堂。',
      },
      {
        id: 'nedelya',
        heading: '圣涅杰利亚',
        body:
          '在市中心的圣涅杰利亚教堂结束——便于休息并延续游览。',
      },
    ],
    faq: [
      { question: '路线包含哪些教堂？', answer: '圣索菲亚、圣乔治（圆形）、亚历山大·涅夫斯基与圣涅杰利亚。' },
      { question: '是步行吗？', answer: '是，全部位于中心区短步行距离内。' },
      { question: '多长时间？', answer: '含室内参观约2小时。' },
    ],
    related: ['nearby/alexander-nevsky-cathedral', 'nearby/saint-sofia-church', 'nearby/saint-george-rotunda', 'routes/roman-sofia'],
  },

  // ───────────────────────── 32. routes/roman-sofia ─────────────────────────
  'routes/roman-sofia': {
    title: '罗马索非亚游览',
    metaTitle: '罗马索非亚路线 – 塞尔迪卡与圆形教堂',
    metaDescription:
      '索非亚罗马遗产路线：古代塞尔迪卡、圣乔治圆形教堂与博物馆。',
    intro:
      '现代索非亚之下是罗马城市塞尔迪卡。这条路线汇集该时代最可见的遗迹与博物馆。',
    sections: [
      {
        id: 'serdica',
        heading: '古代塞尔迪卡',
        body:
          '从独立广场与塞尔迪卡地铁站周边的古代塞尔迪卡发掘区段开始。',
      },
      {
        id: 'rotunda',
        heading: '圣乔治圆形教堂',
        body:
          '继续前往圣乔治圆形教堂——保存最古老的建筑之一，属罗马时代。',
      },
      {
        id: 'museums',
        heading: '博物馆',
        body:
          '在国家考古博物馆与索非亚历史博物馆结束，欣赏该时代的文物。',
      },
    ],
    faq: [
      { question: '什么是罗马塞尔迪卡？', answer: '索非亚所建的罗马城市。' },
      { question: '遗迹在哪里可见？', answer: '独立广场与塞尔迪卡地铁站一带，以及各博物馆。' },
      { question: '适合雨天吗？', answer: '适合——博物馆是雨天的绝佳选择，露天区段免费。' },
    ],
    related: ['nearby/ancient-serdica', 'nearby/saint-george-rotunda', 'routes/rainy-day-museums', 'routes/historic-churches'],
  },

  // ───────────────────────── 33. routes/rainy-day-museums ─────────────────────────
  'routes/rainy-day-museums': {
    title: '雨天路线：博物馆',
    metaTitle: '索非亚雨天博物馆 – 室内路线',
    metaDescription:
      '雨天如何在索非亚度过：步行即可轻松串联的中心博物馆。',
    intro:
      '若遇雨天，索非亚有几座中心博物馆相距不远。这条路线“在屋顶下”。',
    sections: [
      {
        id: 'museums',
        heading: '中心博物馆',
        body:
          '国家考古博物馆与索非亚历史博物馆位于中心，涵盖考古与城市史。',
      },
      {
        id: 'indoor',
        heading: '为何选雨天',
        body:
          '这些机构完全室内，因此是室外下雨时的理想之选。请提前核对时间。',
      },
      {
        id: 'combo',
        heading: '组合',
        body:
          '可在一下午内组合两到三座博物馆，彼此间步行很短。',
      },
    ],
    faq: [
      { question: '哪些博物馆适合雨天？', answer: '中心的国家考古博物馆与索非亚历史博物馆。' },
      { question: '彼此近吗？', answer: '近，位于中心区短步行距离内。' },
      { question: '需要买票吗？', answer: '多数需购票，请提前核对时间与价格。' },
    ],
    related: ['nearby/sofia-history-museum', 'nearby/archaeological-museum', 'routes/roman-sofia'],
  },

  // ───────────────────────── 34. routes/monument-to-vitosha ─────────────────────────
  'routes/monument-to-vitosha': {
    title: '从俄罗斯纪念碑到维托沙大道',
    metaTitle: '俄罗斯纪念碑到维托沙步行',
    metaDescription:
      '从俄罗斯纪念碑到步行维托沙大道的步行路线：城市观察与休息。',
    intro:
      '这条短路线将俄罗斯纪念碑与热闹的步行维托沙大道相连——适合散步与喝咖啡。',
    sections: [
      {
        id: 'start',
        heading: '从纪念碑出发',
        body:
          '从俄罗斯纪念碑出发，走向中央步行区。地形平坦、步行舒适。',
      },
      {
        id: 'observe',
        heading: '观察城市',
        body:
          '沿途可见历史建筑与现代城市生活交织——适合拍照的好机会。',
      },
      {
        id: 'vitosha',
        heading: '维托沙大道',
        body:
          '在步行维托沙大道结束，沿街有商店、咖啡馆与餐厅可供休息。',
      },
    ],
    faq: [
      { question: '步行到维托沙多远？', answer: '从俄罗斯纪念碑约15–20分钟。' },
      { question: '适合散步吗？', answer: '适合，地形平坦，终点为热闹步行区。' },
      { question: '在哪里休息？', answer: '维托沙大道有咖啡馆与餐厅。' },
    ],
    related: ['routes/historic-centre', 'food/cafes-and-bakeries', 'russian-monument-square'],
  },

  // ───────────────────────── 35. food/restaurants-near-russian-monument ─────────────────────────
  'food/restaurants-near-russian-monument': {
    title: '俄罗斯纪念碑周边餐厅',
    metaTitle: '俄罗斯纪念碑周边餐厅 – 按位置与类型',
    metaDescription:
      '俄罗斯纪念碑附近哪里吃饭：按位置与菜系分的餐厅，含当期核对。',
    intro:
      '俄罗斯纪念碑周边餐饮多样——从传统保加利亚菜到国际选择。选择取决于距离与食物类型。',
    sections: [
      {
        id: 'by-location',
        heading: '按位置',
        body:
          '最近的店在马其顿大道及相邻街道。市中心与维托沙大道步行不远有更多选择。',
      },
      {
        id: 'by-type',
        heading: '按菜系',
        body:
          '可在传统保加利亚小馆与国际菜系店之间选择，含素食选项。',
      },
      {
        id: 'verify',
        heading: '核对',
        body:
          '营业时间与菜单会变动——前往前请核对商家官方页面。',
      },
    ],
    faq: [
      { question: '纪念碑旁有餐厅吗？', answer: '有，马其顿大道及相邻街道，以及往市中心方向。' },
      { question: '哪里选择最好？', answer: '维托沙大道与市中心步行不远有更多店。' },
      { question: '有素食选项吗？', answer: '有，许多店提供素食菜肴——请提前看菜单。' },
    ],
    related: ['food/bulgarian-food', 'food/cafes-and-bakeries', 'routes/historic-centre', 'food/moma'],
  },

  // ───────────────────────── 36. food/bulgarian-food ─────────────────────────
  'food/bulgarian-food': {
    title: '俄罗斯纪念碑周边的保加利亚美食',
    metaTitle: '俄罗斯纪念碑周边保加利亚美食 – 传统菜肴',
    metaDescription:
      '散步途中尝试保加利亚菜的什么：传统菜肴与小食。',
    intro:
      '在俄罗斯纪念碑周边游览时，可品尝保加利亚菜——从小吃到本地食材的热菜。',
    sections: [
      {
        id: 'dishes',
        heading: '传统菜肴',
        body:
          '典型菜肴包括豆汤、kavarma、sarma 与酿辣椒，以及配奶酪的鲜沙拉。',
      },
      {
        id: 'bakery',
        heading: '小食与面包',
        body:
          'banitsa、面饼与新鲜烘焙适合步行时携带；附近有咖啡馆与面包房。',
      },
      {
        id: 'drinks',
        heading: '饮品',
        body:
          '可尝试本地饮品与 ayran 作配餐。葡萄酒是传统的一部分，许多店有供应。',
      },
    ],
    faq: [
      { question: '必试什么？', answer: '豆汤、banitsa 与配奶酪的鲜沙拉是很好的入门。' },
      { question: '有素食菜肴吗？', answer: '有，许多菜以蔬菜、豆类与奶酪为主。' },
      { question: '在哪里能找到？', answer: '中心与马其顿大道周边的传统小馆与面包房。' },
    ],
    related: ['food/restaurants-near-russian-monument', 'food/cafes-and-bakeries', 'food/sun-moon'],
  },

  // ───────────────────────── 37. food/cafes-and-bakeries ─────────────────────────
  'food/cafes-and-bakeries': {
    title: '俄罗斯纪念碑周边的咖啡馆与面包房',
    metaTitle: '俄罗斯纪念碑咖啡馆与面包房 – 早餐与休息',
    metaDescription:
      '俄罗斯纪念碑附近哪里喝咖啡、吃新鲜烘焙。',
    intro:
      '在俄罗斯纪念碑周边，步行不远即有咖啡馆与面包房，适合早餐、喝咖啡与短暂休息。',
    sections: [
      {
        id: 'coffee',
        heading: '咖啡',
        body:
          '既有经典也有专精的咖啡馆。多数早上供早餐、白天营业。',
      },
      {
        id: 'bakery',
        heading: '面包房',
        body:
          '面包房供应新鲜面包、banitsa 与糕点——适合散步时快速早餐。',
      },
      {
        id: 'rest',
        heading: '休息',
        body:
          '咖啡馆是步行路线中不错的间歇站，尤其往维托沙大道方向。',
      },
    ],
    faq: [
      { question: '纪念碑旁有咖啡馆吗？', answer: '有，马其顿大道及往市中心方向有几家。' },
      { question: '哪里吃早餐？', answer: '广场周边及往维托沙路上的面包房与咖啡馆。' },
      { question: '早上营业吗？', answer: '多数咖啡馆与面包房早上开门；请核对时间。' },
    ],
    related: ['food/restaurants-near-russian-monument', 'food/bulgarian-food', 'routes/monument-to-vitosha'],
  },

  // ───────────────────────── 38. food/moma ─────────────────────────
  'food/moma': {
    title: 'MOMA',
    metaTitle: 'MOMA 餐厅索非亚 – 保加利亚菜与文化',
    metaDescription:
      '索非亚 MOMA：带文化元素的传统保加利亚菜、地址与如何参观。',
    intro:
      'MOMA 是索非亚一家将保加利亚菜与室内及文化元素结合的店，是中心附近的用餐选项之一。',
    sections: [
      {
        id: 'concept',
        heading: '理念',
        body:
          '店家主打传统保加利亚配方，以现代环境呈现，并强调文化。',
      },
      {
        id: 'location',
        heading: '位置',
        body:
          '据官网地址为 Solunska 街28号。前往前请核对当前位置与时间。',
      },
      {
        id: 'visit',
        heading: '参观',
        body:
          'MOMA 离中心地标步行不远，可纳入城市游览。',
      },
    ],
    faq: [
      { question: 'MOMA 在哪里？', answer: '据官网——索非亚 Solunska 街28号；前往前请核对。' },
      { question: '提供什么菜？', answer: '带现代与文化呈现的传统保加利亚菜。' },
      { question: '离俄罗斯纪念碑近吗？', answer: '离中心步行不远；可方便串联游览。' },
    ],
    related: ['food/restaurants-near-russian-monument', 'food/bulgarian-food', 'food/sun-moon'],
  },

  // ───────────────────────── 39. food/sun-moon ─────────────────────────
  'food/sun-moon': {
    title: 'Sun Moon（Слънце Луна）',
    metaTitle: 'Sun Moon 索非亚 – 餐厅、商店与面包房',
    metaDescription:
      '索非亚 Sun Moon（Слънце Луна）：餐厅、商店与面包房，含素食选项与地址。',
    intro:
      'Sun Moon（Слънце Луна）是索非亚一家有多种业态的店——餐厅、商店与面包房。具体门店请查官网。',
    sections: [
      {
        id: 'formats',
        heading: '业态',
        body:
          '店家提供餐厅、商店与面包房，分设入口。请确认哪家门店最方便你。',
      },
      {
        id: 'veggie',
        heading: '素食选项',
        body:
          '菜单含素食与植物基菜肴，适合不同饮食需求。',
      },
      {
        id: 'location',
        heading: '位置',
        body:
          '据现有资料一家门店在 William Gladstone 街18Б。请通过官网确认准确门店与时间。',
      },
    ],
    faq: [
      { question: 'Sun Moon 在哪里？', answer: '有多种业态；一家门店在 William Gladstone 街18Б。请查官网。' },
      { question: '有素食菜单吗？', answer: '有，提供素食与植物基选项。' },
      { question: '餐厅、商店还是面包房？', answer: '均有，但分设入口——请确认门店。' },
    ],
    related: ['food/bulgarian-food', 'food/moma', 'food/casavino-skobelev'],
  },

  // ───────────────────────── 40. food/casavino-skobelev ─────────────────────────
  'food/casavino-skobelev': {
    title: 'CASAVINO Skobelev',
    metaTitle: 'CASAVINO Skobelev 索非亚 – 葡萄酒店',
    metaDescription:
      '索非亚 CASAVINO Skobelev：葡萄酒店、地址及如何纳入游览。',
    intro:
      'CASAVINO Skobelev 是索非亚一家葡萄酒店——散步途中适合葡萄酒爱好者停留。',
    sections: [
      {
        id: 'shop',
        heading: '葡萄酒店',
        body:
          '该店为葡萄酒商店，可浏览并购买保加利亚葡萄酒。品鉴请提前核对。',
      },
      {
        id: 'location',
        heading: '位置',
        body:
          '据商家最新信息，地址为斯科别列夫将军大道59Б。这是其列出的最新位置。',
      },
      {
        id: 'visit',
        heading: '参观',
        body:
          '店铺位于斯科别列夫将军大道，靠近“俄罗斯纪念碑广场”，可轻松纳入步行游览。',
      },
    ],
    faq: [
      { question: 'CASAVINO Skobelev 在哪里？', answer: '据商家最新信息——斯科别列夫将军大道59Б。' },
      { question: '有品鉴吗？', answer: '请通过商家官方渠道提前核对。' },
      { question: '离俄罗斯纪念碑近吗？', answer: '近，位于斯科别列夫将军大道，距广场步行不远。' },
    ],
    related: ['food/bulgarian-food', 'food/sun-moon', 'history/skobelev-totleben'],
  },
};
