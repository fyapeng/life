import rawCredits from './imageCredits.json';

export type SectionId = 'cover' | 'society' | 'economy' | 'culture' | 'living' | 'special';

export interface SectionMeta {
  id: SectionId;
  name: string;
  desc: string;
}

export interface ArticleImageCredit {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  sourceUrl: string;
}

export interface MagazineIssue {
  id: string;
  number: number;
  issueCode: string;
  year: number;
  season: string;
  seasonLabel: string;
  title: string;
  subtitle: string;
  editorsNote: string;
  coverImage: string;
  coverAlt: string;
  heroOverlayGradient: string;
  coverStorySlug: string;
  newYearEditorial?: {
    label: string;
    slug: string;
    pullQuote: string;
  };
}

export interface MagazineArticle {
  slug: string;
  issueId: string;
  section: SectionId;
  title: string;
  deck: string;
  topic: string;
  date: string;
  readingTime: string;
  author?: string;
  image: ArticleImageCredit;
}

const IMAGE_CREDITS = rawCredits as Record<string, ArticleImageCredit>;

function creditFor(slug: string): ArticleImageCredit {
  return (
    IMAGE_CREDITS[slug] || {
      src: '/images/winter-cover.jpg',
      alt: '文章题图',
      caption: '',
      credit: 'Sencium Archive',
      sourceUrl: '',
    }
  );
}

export const SECTIONS: SectionMeta[] = [
  {
    id: 'cover',
    name: '封面故事',
    desc: '聚焦正在改变普通人日常的时代命题，拆解背后的运行机制与个人处境。',
  },
  {
    id: 'society',
    name: '社会',
    desc: '观察人群流动、教育分流、城市空间与老龄照护，记录公共制度的真实落点。',
  },
  {
    id: 'economy',
    name: '经济',
    desc: '梳理技术周期、就业分化、平台规则与家庭账本，呈现普通人读得懂的经济观察。',
  },
  {
    id: 'culture',
    name: '文化',
    desc: '追踪书本、影像、建筑与媒介习惯的转向，在加速的屏幕时代留住慢读与定力。',
  },
  {
    id: 'living',
    name: '生活',
    desc: '回到睡眠、饮食、居住、体能与时间秩序，记录诚实而经得起推敲的日常经验。',
  },
  {
    id: 'special',
    name: '特刊',
    desc: '收录深度长访谈、专题田野档案与年度长评，为跨领域观察留出从容篇幅。',
  },
];

export const SECTION_MAP = Object.fromEntries(SECTIONS.map((s) => [s.id, s])) as Record<
  SectionId,
  SectionMeta
>;

export const RUBRIC_SECTIONS = SECTIONS.filter((s) => s.id !== 'cover');

/**
 * 新一期只需添加到列表最前面即可，首页当期封面、导航卷期选单与按年份往期归档自动更新。
 */
export const ISSUES: MagazineIssue[] = [
  {
    id: '2026-winter',
    number: 4,
    issueCode: '总第 04 期',
    year: 2026,
    season: '冬',
    seasonLabel: '2026 冬',
    title: '波动中的落脚点',
    subtitle: '平台用工保障、留学流向改变、通胀选票与家庭成本交织的年末现场。',
    editorsNote:
      '这一年临近收尾时，许多早春埋下的伏笔都给出了更清晰的轮廓：外卖骑手的用工规则摆上征求意见桌、高油价穿过央行利率走进普通人的菜篮和选票、留学路径在签证成本重算下悄然改道。冬季号把这一年的工作、养育、制度账本与学术长回顾并排放在一起，试着回答一个并不轻松的问题：波动成为常态之后，人究竟靠什么在生活里站稳脚跟。',
    coverImage: '/images/winter-cover.jpg',
    coverAlt: '冬夜书桌与静谧室内光影',
    heroOverlayGradient:
      'linear-gradient(180deg, rgba(11,12,14,0.34) 0%, rgba(11,12,14,0.38) 46%, rgba(11,12,14,0.88) 84%, rgba(11,12,14,0.96) 100%)',
    coverStorySlug: 'what-a-job-should-provide',
    newYearEditorial: {
      label: '2027 新年献词',
      slug: '2027-new-year-editorial',
      pullQuote: '快有快的奔赴，慢有慢的春秋。风催草木，各有花期。',
    },
  },
  {
    id: '2026-autumn',
    number: 3,
    issueCode: '总第 03 期',
    year: 2026,
    season: '秋',
    seasonLabel: '2026 秋',
    title: '安顿与注意力',
    subtitle: '从现房交付、新人学徒期到数字成年年龄，追问人怎样才能真正安顿下来。',
    editorsNote:
      '安顿下来既要有一间不怕烂尾、不被轻易驱逐的屋子，也要有一份能把新人慢慢带入门的工作，还要有把孩子从自动推送手里领回球场和客厅的余地。秋季号走过北京、马德里、密歇根小镇和尼泊尔河谷，写住房风险与租客权利，写消失的初级岗位与算力抢电，也写越来越多人愿意为安慰和陪伴付出的隐秘账单。',
    coverImage: '/images/autumn-cover.jpg',
    coverAlt: '秋日山海与漫长地平线',
    heroOverlayGradient:
      'linear-gradient(180deg, rgba(11,12,14,0.30) 0%, rgba(11,12,14,0.36) 46%, rgba(11,12,14,0.86) 84%, rgba(11,12,14,0.95) 100%)',
    coverStorySlug: 'before-handover-renting-for-life',
  },
  {
    id: '2026-summer',
    number: 2,
    issueCode: '总第 02 期',
    year: 2026,
    season: '夏',
    seasonLabel: '2026 夏',
    title: '高度、速度与边界',
    subtitle: '人类阔别五十四年再次绕月，地上却正围绕工时、电力、票价与电工紧张重新划线。',
    editorsNote:
      '2026 年的夏天在极端的尺幅之间拉开：一边是宇航员绕过月球背面、火箭公司以万亿估值上市，另一边是工人们按周减去两小时工时、数据中心排着长队抢电工，而球迷和乐手为了动态票价与 AI 版权坐在诉讼桌前。这一期试着用同一双眼睛，既留住仰望远方的公共惊奇，也不放过技术与资本落在普通人星期六上的具体细节。',
    coverImage: '/images/summer-cover.jpg',
    coverAlt: '阿波罗8号飞船绕月航行期间拍摄的地出景象',
    heroOverlayGradient:
      'linear-gradient(180deg, rgba(11,12,14,0.28) 0%, rgba(11,12,14,0.34) 46%, rgba(11,12,14,0.86) 84%, rgba(11,12,14,0.96) 100%)',
    coverStorySlug: 'looking-at-the-moon-again',
  },
  {
    id: '2026-spring',
    number: 1,
    issueCode: '总第 01 期',
    year: 2026,
    season: '春',
    seasonLabel: '2026 春',
    title: '风起与账本',
    subtitle: '长护险三年实施方案、霍尔木兹油轮与家庭风险预算，看世界风波如何写进日常账单。',
    editorsNote:
      '春天是这一年所有风波最初显露形迹的季节。远在霍尔木兹海峡的航道堵点与苏拉威西矿区的雨水，很快会变成货架与充电桩背后的价签；而国内长期护理保险的全国时间表与避孕用品恢复征税，则把人口老龄与家庭托底的考题摆到了客厅里。创刊春季号从一双扶起失能父母的手写起，沿着一条条真实的成本与风险链条向外展开。',
    coverImage: '/images/spring-cover.jpg',
    coverAlt: '早春草木与清亮日光',
    heroOverlayGradient:
      'linear-gradient(180deg, rgba(11,12,14,0.28) 0%, rgba(11,12,14,0.34) 46%, rgba(11,12,14,0.86) 84%, rgba(11,12,14,0.96) 100%)',
    coverStorySlug: 'family-care-calendar',
  },
];

export const ISSUE_MAP = Object.fromEntries(ISSUES.map((i) => [i.id, i])) as Record<
  string,
  MagazineIssue
>;

export function getLatestIssue(): MagazineIssue {
  return ISSUES[0];
}

export function getRecentIssues(limit = 4): MagazineIssue[] {
  return ISSUES.slice(0, limit);
}

export function getAvailableYears(): number[] {
  return Array.from(new Set(ISSUES.map((i) => i.year))).sort((a, b) => b - a);
}

export function getIssuesGroupedByYear(): Array<{ year: number; issues: MagazineIssue[] }> {
  return getAvailableYears().map((year) => ({
    year,
    issues: ISSUES.filter((i) => i.year === year).sort((a, b) => b.number - a.number),
  }));
}

export const ARTICLES: MagazineArticle[] = [
  // =========================================================================
  // 总第 01 期 · 2026 春 · 风起与账本
  // =========================================================================
  {
    slug: 'family-care-calendar',
    issueId: '2026-spring',
    section: 'cover',
    title: '一个家庭的照护日历',
    deck: '3 月 26 日，国家医保局等八部门发布长期护理保险实施方案。当“第六险”走向全国普惠，筹资从哪来、护理员从哪来，又怎样真正减轻家庭的夜班？',
    topic: '老龄与照护',
    date: '2026-03-28',
    readingTime: '约 14 分钟',
    image: creditFor('family-care-calendar'),
  },
  {
    slug: 'contraceptive-vat-shift',
    issueId: '2026-spring',
    section: 'society',
    title: '避孕免税三十年退场',
    deck: '1 月 1 日新版增值税法施行，延续三十余年的避孕用品免税优惠正式退出。回到住房、时间与职场的家庭账本里，税收信号为什么很难单独改变生育决定？',
    topic: '人口与政策',
    date: '2026-03-18',
    readingTime: '约 9 分钟',
    image: creditFor('contraceptive-vat-shift'),
  },
  {
    slug: 'himeji-castle-dual-pricing',
    issueId: '2026-spring',
    section: 'society',
    title: '一座被喜欢的城市',
    deck: '3 月 1 日起，姬路城对外地游客收费 2500 日元、本地市民保留 1000 日元。从国籍线退回居住地线之后，热门目的地怎样在古迹维护与本地生活间划清定价边界？',
    topic: '城市治理',
    date: '2026-03-12',
    readingTime: '约 9 分钟',
    image: creditFor('himeji-castle-dual-pricing'),
  },
  {
    slug: 'hormuz-and-family-bills',
    issueId: '2026-spring',
    section: 'economy',
    title: '霍尔木兹与家庭账单',
    deck: '2 月底冲突升级后，霍尔木兹海峡船期阻断、战争险保费跳升、油价冲击尿素与柴油运输。追踪海上咽喉的震动，如何穿过全球贸易链压到普通家庭餐桌上。',
    topic: '能源与物价',
    date: '2026-03-20',
    readingTime: '约 10 分钟',
    image: creditFor('hormuz-and-family-bills'),
  },
  {
    slug: 'other-side-of-green-life',
    issueId: '2026-spring',
    section: 'economy',
    title: '绿色生活的另一端',
    deck: '2 月印尼莫罗瓦利工业园尾矿区滑坡夺走一名当地承包工人的生命。顺着不锈钢与电动车电池的原料链倒推，低碳消费究竟把哪些环境与安全成本留在了生产地？',
    topic: '产业链与劳动',
    date: '2026-03-06',
    readingTime: '约 10 分钟',
    image: creditFor('other-side-of-green-life'),
  },
  {
    slug: 'bad-bunny-own-voice',
    issueId: '2026-spring',
    section: 'culture',
    title: '保留自己的声音',
    deck: '先凭全西班牙语专辑拿走格莱美年度专辑，又把波多黎各甘蔗田与街头小店搬上超级碗舞台。越不妥协的本土细节，有时反而越能跨过语言边界击中远方的听众。',
    topic: '音乐与记忆',
    date: '2026-02-24',
    readingTime: '约 9 分钟',
    image: creditFor('bad-bunny-own-voice'),
  },
  {
    slug: 'after-venezuela-oil-returns',
    issueId: '2026-spring',
    section: 'culture',
    title: '石油回来以后',
    deck: '一月剧变与修法重启外资开发后，老石油工人陆续重返奥里诺科油田，马拉开波湖畔的居民区却仍每日面对十几个小时的停电与缺水。资源与好日子之间隔着什么？',
    topic: '资源与地方',
    date: '2026-02-16',
    readingTime: '约 8 分钟',
    image: creditFor('after-venezuela-oil-returns'),
  },
  {
    slug: 'india-generic-semaglutide',
    issueId: '2026-spring',
    section: 'living',
    title: '当改变身体变得容易',
    deck: '三月印度核心专利到期带动仿制药降价入场。药瓶价格降低之后，基层医疗配套能否跟上？当食欲成为可被化学调节的参数，“自律”的道德标尺会发生怎样的变化？',
    topic: '身体与医疗',
    date: '2026-03-24',
    readingTime: '约 9 分钟',
    image: creditFor('india-generic-semaglutide'),
  },
  {
    slug: 'price-of-unhappened-risk',
    issueId: '2026-spring',
    section: 'living',
    title: '未发生风险的价格',
    deck: '增强型保费补贴到期令今年参保人数减少近三百万、免赔额平均跃升近四成。写进一张普通自由职业者或小企业家庭的月度支出表：防风险的成本什么时候变成难以承受的重担？',
    topic: '家庭预算',
    date: '2026-02-28',
    readingTime: '约 9 分钟',
    image: creditFor('price-of-unhappened-risk'),
  },
  {
    slug: 'seven-days-of-home-care',
    issueId: '2026-spring',
    section: 'special',
    title: '站在医院与家门之间',
    deck: '依据临床出院随访与入户评估记录合成的三组典型居家时间表：脑卒中出院首周的翻身与喂水、高龄老伴的夜间警报、在职子女早晚交接间的喘息窗口。',
    topic: '居家纪实',
    date: '2026-03-29',
    readingTime: '约 9 分钟',
    image: creditFor('seven-days-of-home-care'),
  },
  {
    slug: 'four-societies-sharing-risk',
    issueId: '2026-spring',
    section: 'special',
    title: '四个社会的照护账本',
    deck: '将德国护理保险、日本介护制度、美国商业与补贴拼接网以及中国长期护理保险四年规划并排对照，算清钱从哪里筹、人由谁来照顾，以及制度之外共同的人手瓶颈。',
    topic: '制度比较',
    date: '2026-03-30',
    readingTime: '约 9 分钟',
    image: creditFor('four-societies-sharing-risk'),
  },

  // =========================================================================
  // 总第 02 期 · 2026 夏 · 高度、速度与边界
  // =========================================================================
  {
    slug: 'looking-at-the-moon-again',
    issueId: '2026-summer',
    section: 'cover',
    title: '再次望向月球',
    deck: '4 月 1 日至 10 日，四名宇航员乘坐猎户座飞船飞到比阿波罗 13 号更远的太空并绕过月球背面。为什么人类花了半个世纪才重返地月轨道？在分裂的一年里，公共惊奇感如何回到日常？',
    topic: '航天与工程',
    date: '2026-06-24',
    readingTime: '约 13 分钟',
    image: creditFor('looking-at-the-moon-again'),
  },
  {
    slug: 'chile-42-hour-week',
    issueId: '2026-summer',
    section: 'society',
    title: '把时间还给星期六',
    deck: '4 月 26 日，智利《40 小时工时法》跨过关键减时节点，周工时上限降至 42 小时。当法定工作时间减少两小时，零售店排班、办公室通勤、家务分工与多份零工发生了怎样的再分配？',
    topic: '劳动与时间',
    date: '2026-05-18',
    readingTime: '约 9 分钟',
    image: creditFor('chile-42-hour-week'),
  },
  {
    slug: 'south-africa-lenacapavir',
    issueId: '2026-summer',
    section: 'society',
    title: '跨越“最后一公里”',
    deck: '半年注射一次的长效预防针剂于 6 月走进南非公共诊所，至 9 月已覆盖 360 家基层机构、惠及五万余名高危人群。从专利许可、常温运送到消除诊所门前的社会偏见，一个突破怎样才算真正完成？',
    topic: '公共卫生',
    date: '2026-06-20',
    readingTime: '约 9 分钟',
    image: creditFor('south-africa-lenacapavir'),
  },
  {
    slug: 'spacex-ipo-trillionaire-gap',
    issueId: '2026-summer',
    section: 'economy',
    title: '万亿市值与生活账单',
    deck: '6 月 12 日 SpaceX 登陆纳斯达克、初始估值约 1.77 万亿美元，同一年美国中产正面对居高不下的房屋保险与居民电价。资本高度集中于轨道与算力垄断之后，财富符号和餐桌感受如何脱节？',
    topic: '资本与分配',
    date: '2026-06-18',
    readingTime: '约 10 分钟',
    image: creditFor('spacex-ipo-trillionaire-gap'),
  },
  {
    slug: 'who-does-a-song-feed',
    issueId: '2026-summer',
    section: 'economy',
    title: '一首歌养活了谁',
    deck: '6 月北美音乐家工会起诉主流唱片公司将历年母带库授权给 AI 训练平台而未向录音伴奏乐手支付新用途报酬。拆解一首歌背后的版税流向，看产业技术迭代时谁被留在合同缝隙里。',
    topic: '版权与生计',
    date: '2026-06-14',
    readingTime: '约 10 分钟',
    image: creditFor('who-does-a-song-feed'),
  },
  {
    slug: 'unfinished-family-stories',
    issueId: '2026-summer',
    section: 'culture',
    title: '家里没讲完的故事',
    deck: '一部潮汕方言慢片从五一档 1.6% 的起片排片长映百余日，引爆人们对一纸“侨批”的追问。老屋铁盒里发黄的汇款单、不肯出口的方言俚语，正推动年轻一代重新认领家族迁徙史。',
    topic: '影像与记忆',
    date: '2026-06-05',
    readingTime: '约 10 分钟',
    image: creditFor('unfinished-family-stories'),
  },
  {
    slug: 'world-cup-dynamic-pricing',
    issueId: '2026-summer',
    section: 'culture',
    title: '我们怎样一起看球',
    deck: '扩军 48 队的美加墨世界杯首次把动态票价机制全面搬进球场。一面是破纪录的上座与票务收入，另一面是高价倒逼球迷分化进 VIP 坐席、街头酒吧与家里客厅的共同记忆变迁。',
    topic: '体育与公共空间',
    date: '2026-06-26',
    readingTime: '约 10 分钟',
    image: creditFor('world-cup-dynamic-pricing'),
  },
  {
    slug: 'from-chips-to-electricians',
    issueId: '2026-summer',
    section: 'living',
    title: '从芯片到电工',
    deck: '当北弗吉尼亚输电线路故障瞬时拖垮海量数据中心负荷、高压变压器交货排期超过两年，全球 AI 基建的瓶颈从实验室转向有证照的持证电工与暖通管道技师——蓝领技能的身价被现实重新划线。',
    topic: '技能与就业',
    date: '2026-06-10',
    readingTime: '约 10 分钟',
    image: creditFor('from-chips-to-electricians'),
  },
  {
    slug: 'experience-spending-boom',
    issueId: '2026-summer',
    section: 'living',
    title: '逆势膨胀的体验消费',
    deck: '居民储蓄节节攀升、零售整体温和的 2026 年上半年，跨城演唱会票房与热门球赛却屡创新高。当长期大宗资产目标推远，普通人怎样在有边界、可兑现的现场体验里安放生活感？',
    topic: '消费心理',
    date: '2026-05-29',
    readingTime: '约 9 分钟',
    image: creditFor('experience-spending-boom'),
  },
  {
    slug: 'recording-elders-oral-history',
    issueId: '2026-summer',
    section: 'special',
    title: '留住家里长辈的记忆',
    deck: '给普通读者的家族口述史实操手记：怎样拿一张旧粮票、手绘老宅平面图与一壶茶打开话匣子，怎样安放沉默与眼泪，以及用无损本地格式留存二十年后还能读出的家庭档案。',
    topic: '记忆保存方法',
    date: '2026-06-12',
    readingTime: '约 9 分钟',
    image: creditFor('recording-elders-oral-history'),
  },
  {
    slug: 'model-arms-race-economics',
    issueId: '2026-summer',
    section: 'special',
    title: '模型军备竞赛的账本',
    deck: '四月五大实验室密集推出旗舰模型，年底调用榜单上多家中国开源低价模型紧追前列。拆解七千亿美元级资本开支折旧、度电成本与 Token 价格战背后，人工智能软件与传统软件完全不同的利润结构。',
    topic: '技术经济学',
    date: '2026-06-28',
    readingTime: '约 11 分钟',
    image: creditFor('model-arms-race-economics'),
  },

  // =========================================================================
  // 总第 03 期 · 2026 秋 · 安顿与注意力
  // =========================================================================
  {
    slug: 'before-handover-renting-for-life',
    issueId: '2026-autumn',
    section: 'cover',
    title: '交房之前，与一生租房',
    deck: '8 月 28 日中国推动现房销售优先并收紧预售封顶门槛；9 月马德里 87 岁老租客住满七十年遭遇驱逐又在抗议后续签八年租约。跨越大洲，买房的交付风险与一辈子租房的稳定期待怎样才能两全？',
    topic: '住房与制度',
    date: '2026-09-24',
    readingTime: '约 15 分钟',
    image: creditFor('before-handover-renting-for-life'),
  },
  {
    slug: 'where-first-job-comes-from',
    issueId: '2026-autumn',
    section: 'society',
    title: '第一份工作从哪里来',
    deck: '8 月斯坦福团队从薪资单数据看到了年轻人招聘走弱，9 月另一篇 NBER 论文却并未发现今夏毕业生失业率飙升。比数字更迫切的问题是：当机器拿走了原本让新人练手的初稿和跑腿，没有经验的年轻人去哪里攒出最初的经验？',
    topic: '青年与职场',
    date: '2026-09-19',
    readingTime: '约 11 分钟',
    image: creditFor('where-first-job-comes-from'),
  },
  {
    slug: 'digital-age-of-majority',
    issueId: '2026-autumn',
    section: 'society',
    title: '童年的数字成年线',
    deck: '9 月 17 日欧盟提出拟限制 15 岁以下使用主流社交媒体的 KIDS 法案，紧随澳大利亚 16 岁禁令落地后的早期追踪报告。立下年龄门槛之后，放学后退出屏幕的孩子，现实街区准备好了哪些能安心待下去的地方？',
    topic: '童年与媒介规则',
    date: '2026-09-22',
    readingTime: '约 11 分钟',
    image: creditFor('digital-age-of-majority'),
  },
  {
    slug: 'school-we-expect-france',
    issueId: '2026-autumn',
    section: 'society',
    title: '我们期待怎样的学校',
    deck: '9 月起从巴黎北郊克雷泰伊学区漫向全法千所高中的罢课与封门，争论始于冷冰冰的暖气、渗水屋顶与开不满的师资。走进一间普通公共教室的早自习，看清财政分权、地域落差与家长转学焦虑的撕扯。',
    topic: '教育与公共财政',
    date: '2026-09-26',
    readingTime: '约 11 分钟',
    image: creditFor('school-we-expect-france'),
  },
  {
    slug: 'compute-comes-to-small-town',
    issueId: '2026-autumn',
    section: 'economy',
    title: '算力来到小镇',
    deck: '今夏密歇根多个农业小镇居民走上市政公听会反对大型数据中心占用水电；秋末 PJM 电网独立监测机构公布惊人测算：数百亿美元新增容量成本正分摊进普通居民电表里。算力来到地方之后，好处和代价各自留给了谁？',
    topic: '地方财政与电网',
    date: '2026-09-14',
    readingTime: '约 11 分钟',
    image: creditFor('compute-comes-to-small-town'),
  },
  {
    slug: 'price-of-a-bowl-of-rice',
    issueId: '2026-autumn',
    section: 'economy',
    title: '一碗饭的价格',
    deck: '一年半前超市货架一度抢空“令和米荒”，到今年 9 月日本米价急跌、陈米与新米在货架上倒挂、农户预付款下调。顺着一袋五公斤大米走完农田、农协与餐桌，看清消费者便宜买单与老龄农户体面活下去之间的紧绷平衡。',
    topic: '农业与物价',
    date: '2026-09-18',
    readingTime: '约 11 分钟',
    image: creditFor('price-of-a-bowl-of-rice'),
  },
  {
    slug: 'america-250-and-911-narrative',
    issueId: '2026-autumn',
    section: 'culture',
    title: '重写国家的共同记忆',
    deck: '同一年夏秋之际，美国跨过建国二百五十周年与 9·11 事件四分之一世纪两座里程碑。在互不相让的双轨纪念庆典与诞生于 2001 年后的新生代之间，当共同记忆开始分化，小镇巡游、学校历史课与家庭相册各自留下了什么？',
    topic: '历史与公共记忆',
    date: '2026-09-12',
    readingTime: '约 10 分钟',
    image: creditFor('america-250-and-911-narrative'),
  },
  {
    slug: 'nights-with-a-reply-ai-companions',
    issueId: '2026-autumn',
    section: 'culture',
    title: '有人回应的夜晚',
    deck: '8 月斯坦福与卡内基梅隆团队结合四十多万条真实聊天日志发表论文，揭示越孤单、越高频深入自我表露的用户，幸福感下滑往往也越显著。不打断、不生气、永远附和的电子陪伴，满足了人什么心理需求，又让人失去了什么耐受力？',
    topic: '技术与亲密关系',
    date: '2026-08-28',
    readingTime: '约 9 分钟',
    image: creditFor('nights-with-a-reply-ai-companions'),
  },
  {
    slug: 'after-the-rasuwa-flood',
    issueId: '2026-autumn',
    section: 'living',
    title: '洪水退去以后',
    deck: '2026 年 8 月与历史极值并列成为地球最热八月，8 月 26 日喜马拉雅海拔五千米岩冰崩塌堵湖溃决，洪峰席卷尼泊尔拉苏瓦河谷七十余公里。在头条消退之后回到泥石满街的河谷，看清住房、水电、诊所与山区生计重建的漫长过程。',
    topic: '气候与重建',
    date: '2026-09-20',
    readingTime: '约 10 分钟',
    image: creditFor('after-the-rasuwa-flood'),
  },
  {
    slug: 'urban-comfort-economy',
    issueId: '2026-autumn',
    section: 'living',
    title: '城市里的安慰产业',
    deck: '一面是水库边整车购买泥鳅与外来鱼类带来的生态官司，另一面是单场数百至数千元、细分成树葬与晶石纪念的宠物告别仪式。当传统熟人礼俗变得稀薄，城市人正以怎样的消费习惯安放自己的内疚、祈愿与失去？',
    topic: '都市生活切片',
    date: '2026-09-06',
    readingTime: '约 10 分钟',
    image: creditFor('urban-comfort-economy'),
  },
  {
    slug: 'reading-conflicting-ai-job-papers',
    issueId: '2026-autumn',
    section: 'special',
    title: '读懂相反的 AI 论文',
    deck: '为什么同一年的研究，一个报警“新人就业已缩水”、另一个却说“找不到显著冲击”？带普通读者看懂工资单高频流水与住户抽样调查的口径差、行业定义差异以及统计显著性的真正边界。',
    topic: '研究方法论',
    date: '2026-09-25',
    readingTime: '约 11 分钟',
    image: creditFor('reading-conflicting-ai-job-papers'),
  },

  // =========================================================================
  // 总第 04 期 · 2026 冬 · 波动中的落脚点
  // =========================================================================
  {
    slug: 'what-a-job-should-provide',
    issueId: '2026-winter',
    section: 'cover',
    title: '一份工作应当提供什么',
    deck: '10 月 8 日人社部等七部门公布《新就业形态劳动者权益保障办法（征求意见稿）》，将连续接单休息、电动车损耗纳入最低工资核算以及算法扣款写进条文。把一顿 28 元外卖账单拆开，看消费者便利、小店微利与骑手安全底线如何重新算总账。',
    topic: '劳动与制度',
    date: '2026-11-28',
    readingTime: '约 14 分钟',
    image: creditFor('what-a-job-should-provide'),
  },
  {
    slug: 'plans-to-go-far-abroad',
    issueId: '2026-winter',
    section: 'society',
    title: '去远方的计划',
    deck: '11 月一份覆盖 63 国 437 所高校的调查显示，美英加澳研究生生源普遍回落，亚洲与欧洲大陆则同步升温。在一份延后调整的留学预算、改道的申请表和家庭期待之间，年轻人怎样重新定义远方与确定性？',
    topic: '教育与迁徙',
    date: '2026-11-20',
    readingTime: '约 10 分钟',
    image: creditFor('plans-to-go-far-abroad'),
  },
  {
    slug: 'korea-births-rebound',
    issueId: '2026-winter',
    section: 'society',
    title: '韩国出生率回升之后',
    deck: '11 月韩国公布前九个月出生人口同比大增 14.3%、总和生育率回升至 0.90，创数十年新高，但单月自然人口减少仍未扭转。拆开疫情婚育延迟回补、“回声世代”峰值、育儿假补贴与首尔房价教育账单之间的真实成色。',
    topic: '生育与家庭',
    date: '2026-11-24',
    readingTime: '约 9 分钟',
    image: creditFor('korea-births-rebound'),
  },
  {
    slug: 'oil-inflation-fed-and-ballots',
    issueId: '2026-winter',
    section: 'economy',
    title: '油价、通胀与选票',
    deck: '中东海峡油价冲击把美国通胀钉在近 3.7% 的高坡上，5 月上任的新任美联储主席沃什打破降息幻想重启加息，直到 11 月中期选举 89% 选民把生活成本作为投票首要考量。看懂一场地缘风暴如何在半年内变成选票和月供账单。',
    topic: '宏观与家庭账单',
    date: '2026-11-18',
    readingTime: '约 10 分钟',
    image: creditFor('oil-inflation-fed-and-ballots'),
  },
  {
    slug: 'social-security-generational-ledger',
    issueId: '2026-winter',
    section: 'economy',
    title: '社保的代际账本',
    deck: '“自愿放弃社保”约定明确无效、京沪灵活就业缴费基数下限迈过千四百元门槛，加上延迟退休与最低缴费年限调整。以清晰的现收现付账本解释：每一代劳动者的当期现金流，与父母辈养老金和三十年后自己的统筹账户究竟怎么配平？',
    topic: '代际与保障',
    date: '2026-11-14',
    readingTime: '约 10 分钟',
    image: creditFor('social-security-generational-ledger'),
  },
  {
    slug: 'gta-vi-launch-night',
    issueId: '2026-winter',
    section: 'culture',
    title: '《GTA VI》发售之夜',
    deck: '11 月 19 日零点全球预载与解锁刷新娱乐史单日销售额纪录，背后却是超十亿美元十年研发、近五千名开发者和发售前围绕裁员与工会的激烈争端。从零点排队到虚拟罪恶都市的精雕细琢，看电子游戏怎样接过当代大众造梦王冠。',
    topic: '文化工业',
    date: '2026-11-25',
    readingTime: '约 9 分钟',
    image: creditFor('gta-vi-launch-night'),
  },
  {
    slug: '2026-year-end-reading-notes',
    issueId: '2026-winter',
    section: 'culture',
    title: '2026 年度书影备忘',
    deck: '从奥斯卡六冠片《一战再战》与长映 153 天的《给阿嬷的情书》，到安妮·卡森折桂诺奖、深圳读书月里的《马驹桥的时间》与《常规医疗》。这一年真正让人停下手机不切倍速看完的作品，无一例外站在速食内容反面。',
    topic: '年度书影',
    date: '2026-12-03',
    readingTime: '约 10 分钟',
    image: creditFor('2026-year-end-reading-notes'),
  },
  {
    slug: 'who-saves-water-first',
    issueId: '2026-winter',
    section: 'living',
    title: '缺水时，谁先节约',
    deck: '11 月西开普下调农业 15% 与城市工业 7% 用水配额，12 月初世界气象组织确认强厄尔尼诺将延续至 2027 年。当自来水不再免费敞开供应，装得起私家储水罐和深水井的院子，与排队守候公共水站的人，怎样分担同一场干旱？',
    topic: '资源与适应',
    date: '2026-12-04',
    readingTime: '约 10 分钟',
    image: creditFor('who-saves-water-first'),
  },
  {
    slug: 'semaglutide-supply-chain-quality',
    issueId: '2026-winter',
    section: 'living',
    title: '药价、原料与断供之间',
    deck: '专利到期带来三月仿制药价格骤降，却又在七八月撞上原料药杂质超标召回，直到 11 月 30 日 Dr. Reddy’s 宣布完成验证恢复供货。低价只是药品抵达普通人的前半句，后半句写满杂质的 ppm 限值、冷链温控与上游产能。',
    topic: '医药与质控',
    date: '2026-12-02',
    readingTime: '约 10 分钟',
    image: creditFor('semaglutide-supply-chain-quality'),
  },
  {
    slug: '2027-new-year-editorial',
    issueId: '2026-winter',
    section: 'special',
    title: '世界有世界的速度，人有人的节拍',
    deck: '《申椿生活季刊》2027 新年献词。过去十二个月里，远方变局、前沿技术与身边的人生轨迹同时拉开步距；在众声喧哗的流年里，看清世界的速度，守住自己的节拍。',
    topic: '新年献词',
    date: '2026-12-31',
    readingTime: '约 8 分钟',
    image: creditFor('2027-new-year-editorial'),
  },
  {
    slug: 'health-economics-thirty-years',
    issueId: '2026-winter',
    section: 'special',
    title: '如此健康三十年',
    deck: '以两版《健康经济学手册》及近十五年顶刊文献为坐标，沿现实制度问题与实证识别方法两条线索，回顾健康经济学从分析医疗市场失灵走向机制设计的三十年长程脉络。',
    topic: '学科长史',
    date: '2026-11-29',
    readingTime: '约 45 分钟',
    image: creditFor('health-economics-thirty-years'),
  },
  {
    slug: 'a-ration-a-job-a-life',
    issueId: '2026-winter',
    section: 'special',
    title: '一种愿意过的生活',
    deck: '十月至年底，资金短缺迫使世界粮食计划署削减苏丹约九十万人紧急口粮援助。当一袋高粱的配额、一线城市的社保基数和地球另一端的 AI 就业率同时放在 2026 年的桌面上，我们一起追问生活的底线。',
    topic: '年终特稿',
    date: '2026-12-06',
    readingTime: '约 11 分钟',
    image: creditFor('a-ration-a-job-a-life'),
  },
];

export const ARTICLE_MAP = Object.fromEntries(ARTICLES.map((a) => [a.slug, a])) as Record<
  string,
  MagazineArticle
>;

export function getArticlesForIssue(issueId: string): MagazineArticle[] {
  return ARTICLES.filter((a) => a.issueId === issueId);
}

export function getArticlesForSection(section: SectionId): MagazineArticle[] {
  return ARTICLES.filter((a) => a.section === section);
}
