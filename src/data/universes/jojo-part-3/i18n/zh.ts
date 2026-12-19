import type { UniverseTranslation } from "../../../types";

/**
 * 简体中文译文覆盖层。只翻译文字；id、关联和坐标仍来自英文基础数据。
 * 人名与替身名采用常见中文译名，不同译本可能存在差异。
 */

const CHAR_NOTE = "角色定位与阵营依据《星尘斗士》（漫画与动画）中的描写。";
const STAND_NOTE = "能力概述自其在《星尘斗士》中的主要战斗。";
const MAP_NOTE = "地点为原作内容；其在这张风格化叙事地图上的位置为示意，并非精确地理位置。";
const ORDER = "排序依照旅程的大致路线，是简化的示意顺序，而非逐话的精确时间线。";
const FAMILY = "家族关系在开篇章节中说明。";
const MANSION = "DIO宅邸篇章节。";

const TAROT = "塔罗牌大阿卡纳";
const EGYPT = "埃及神祇";

export const zh: UniverseTranslation = {
  universe: {
    title: "JoJo的奇妙冒险",
    subtitle: "第三部 · 星尘斗士",
    description:
      "从东京到开罗的旅程。空条承太郎、他的外祖父乔瑟夫·乔斯达与同伴们穿越亚洲去对抗DIO——DIO的复活正危及承太郎的母亲。",
    sourceNote:
      "产品演示用的精选样例数据。事实部分为对《星尘斗士》（荒木飞吕彦漫画，1989–1992；TV动画，2014–2015）的独立简述。地图布局与部分分组为示意内容。人名采用常见中文译名。",
    vocabulary: { ability: "替身", abilityPlural: "替身", abilityUser: "替身使者" },
  },

  facets: { character: "阵营", ability: "命名来源" },

  entities: {
    // —— 角色 ——
    "jotaro-kujo": {
      name: "空条承太郎",
      description: "一名沉默寡言的高中生，替身在故事开头觉醒。为了救母亲荷莉，他率领众人踏上前往埃及的旅程。",
      metadata: { role: "主角", affiliation: "乔斯达一行", origin: "日本" },
      evidenceNote: CHAR_NOTE,
    },
    "joseph-joestar": {
      name: "乔瑟夫·乔斯达",
      description: "承太郎的外祖父，经历过先前的冒险。他组织了这次远征，并用替身进行念写与占卜。",
      metadata: { role: "导师与策略家", affiliation: "乔斯达一行", origin: "美国" },
      evidenceNote: CHAR_NOTE,
    },
    "muhammad-avdol": {
      name: "穆罕默德·阿布德尔",
      description: "埃及占卜师，乔瑟夫的老朋友，为团队带来丰富的替身知识。",
      metadata: { role: "顾问", affiliation: "乔斯达一行", origin: "埃及" },
      evidenceNote: CHAR_NOTE,
    },
    "noriaki-kakyoin": {
      name: "花京院典明",
      description: "一名内敛的学生，最初受DIO之命刺杀承太郎。摆脱DIO的控制后，他成为旅途中忠实的同伴。",
      metadata: { role: "同伴", affiliation: "乔斯达一行", origin: "日本" },
      evidenceNote: CHAR_NOTE,
    },
    "jean-pierre-polnareff": {
      name: "让·皮埃尔·波鲁那雷夫",
      description: "法国剑士，一直在寻找杀害妹妹的凶手。在香港摆脱DIO的影响后加入队伍。",
      metadata: { role: "同伴", affiliation: "乔斯达一行", origin: "法国" },
      evidenceNote: CHAR_NOTE,
    },
    iggy: {
      name: "伊奇",
      description: "一只波士顿梗犬替身使者，在埃及被带到队伍中。倔强又独立，最终成为关键的盟友。",
      metadata: { role: "同伴", affiliation: "乔斯达一行", origin: "美国" },
      evidenceNote: CHAR_NOTE,
    },
    "holly-kujo": {
      name: "空条荷莉",
      description: "承太郎的母亲、乔瑟夫的女儿。她自身的替身出现后逐渐使她病重，由此引发了这段旅程。",
      metadata: { role: "契机", affiliation: "乔斯达家族", origin: "日本" },
      evidenceNote: CHAR_NOTE,
    },
    dio: {
      name: "DIO",
      description: "核心反派，在海底沉睡百年后重现人间。他在开罗的宅邸中派出替身使者对付主角一行。",
      metadata: { role: "反派", affiliation: "DIO的势力", origin: "英国" },
      evidenceNote: CHAR_NOTE,
    },
    "hol-horse": {
      name: "荷尔·荷斯",
      description: "牛仔打扮的杀手，喜欢与搭档一起行动，多次与主角一行交手。",
      metadata: { role: "刺客", affiliation: "DIO的势力" },
      evidenceNote: CHAR_NOTE,
    },
    "j-geil": {
      name: "J·凯尔",
      description: "有两只右手的残忍杀手——正是波鲁那雷夫一直在追查的杀妹仇人。",
      metadata: { role: "刺客", affiliation: "DIO的势力" },
      evidenceNote: CHAR_NOTE,
    },
    enya: {
      name: "恩雅婆婆",
      description: "效忠DIO的年迈替身使者，J·凯尔的母亲。她把一行人引进一座大雾笼罩的小镇。",
      metadata: { role: "刺客", affiliation: "DIO的势力" },
      evidenceNote: CHAR_NOTE,
    },
    ndoul: {
      name: "恩多尔",
      description: "盲眼替身使者，一行人在埃及遇到的第一个刺客。他凭声音在沙漠中追踪目标。",
      metadata: { role: "刺客", affiliation: "DIO的势力", origin: "埃及" },
      evidenceNote: CHAR_NOTE,
    },
    "vanilla-ice": {
      name: "瓦尼拉·艾斯",
      description: "DIO最狂热的仆从之一，守在开罗的宅邸中。",
      metadata: { role: "守卫", affiliation: "DIO的势力" },
      evidenceNote: CHAR_NOTE,
    },
    "pet-shop": {
      name: "宠物店",
      description: "守护DIO宅邸入口的猎鹰替身使者。",
      metadata: { role: "守卫", affiliation: "DIO的势力", origin: "埃及" },
      evidenceNote: CHAR_NOTE,
    },
    "gray-fly": {
      name: "格雷·弗莱",
      description: "在离开日本的航班上袭击一行人的刺客，迫使他们改走陆路和海路。",
      metadata: { role: "刺客", affiliation: "DIO的势力" },
      evidenceNote: CHAR_NOTE,
    },

    // —— 替身 ——
    "star-platinum": {
      name: "白金之星",
      description: "人形替身，拥有压倒性的力量、速度与精准度。在最终决战中展现出短暂停止时间的能力。",
      metadata: { namesake: "星星", namesakeGroup: TAROT, form: "人形" },
      tags: ["近距离", "时间停止"],
      evidenceNote: STAND_NOTE,
    },
    "hermit-purple": {
      name: "隐者之紫",
      description: "带刺的紫色藤蔓，可以束缚和攀爬；乔瑟夫还能借助相机、电视等设备进行念写，读取隐藏的信息。",
      metadata: { namesake: "隐者", namesakeGroup: TAROT, form: "藤蔓" },
      tags: ["占卜", "辅助"],
      evidenceNote: STAND_NOTE,
    },
    "magicians-red": {
      name: "魔术师之红",
      description: "鸟头人身的替身，能制造并操控火焰，既能发出灼热攻击，也能用火焰感知附近的生命。",
      metadata: { namesake: "魔术师", namesakeGroup: TAROT, form: "人形" },
      tags: ["火焰"],
      evidenceNote: STAND_NOTE,
    },
    "hierophant-green": {
      name: "法皇之绿",
      description: "能拆解成细长触须，潜入他人体内加以操控，并能射出宝石般的弹幕。",
      metadata: { namesake: "教皇", namesakeGroup: TAROT, form: "人形／触须" },
      tags: ["远距离", "操控"],
      evidenceNote: STAND_NOTE,
    },
    "silver-chariot": {
      name: "银色战车",
      description: "手持细剑的铠甲骑士，出剑速度极快；卸下铠甲后速度更上一层。",
      metadata: { namesake: "战车", namesakeGroup: TAROT, form: "铠甲骑士" },
      tags: ["剑术", "速度"],
      evidenceNote: STAND_NOTE,
    },
    "the-fool": {
      name: "愚者",
      description: "由沙子构成的替身，能变换形态、化出滑翔翼，并能吸收冲击。",
      metadata: { namesake: "愚者", namesakeGroup: TAROT, form: "沙之构造" },
      tags: ["变形"],
      evidenceNote: STAND_NOTE,
    },
    "the-world": {
      name: "世界",
      description: "强大的人形替身，标志性能力是让时间停止数秒，在万物静止时自由行动。",
      metadata: { namesake: "世界", namesakeGroup: TAROT, form: "人形" },
      tags: ["时间停止", "近距离"],
      evidenceNote: STAND_NOTE,
    },
    emperor: {
      name: "皇帝",
      description: "外形是一把左轮手枪的替身。子弹也是替身的一部分，可以在飞行中改变轨迹。",
      metadata: { namesake: "皇帝", namesakeGroup: TAROT, form: "左轮手枪" },
      tags: ["远程", "追踪"],
      evidenceNote: STAND_NOTE,
    },
    "hanged-man": {
      name: "倒吊人",
      description: "只存在于倒影之中的替身，在反光物体之间跳跃来袭击目标。",
      metadata: { namesake: "倒吊人", namesakeGroup: TAROT, form: "依附倒影的人形" },
      tags: ["倒影"],
      evidenceNote: STAND_NOTE,
    },
    justice: {
      name: "正义",
      description: "巨大的雾状替身，能像操纵木偶一样控制任何带有伤口的人，包括死者。",
      metadata: { namesake: "正义", namesakeGroup: TAROT, form: "雾" },
      tags: ["操控", "范围"],
      evidenceNote: STAND_NOTE,
    },
    "tower-of-gray": {
      name: "灰塔",
      description: "微小的昆虫形替身，速度极快、动作精准，曾在客机上大肆破坏。",
      metadata: { namesake: "高塔", namesakeGroup: TAROT, form: "昆虫形" },
      tags: ["速度", "偷袭"],
      evidenceNote: STAND_NOTE,
    },
    geb: {
      name: "盖布神",
      description: "由水构成的替身，从沙地下方发动强力攻击，依靠使者敏锐的听觉引导。",
      metadata: { namesake: "盖布", namesakeGroup: EGYPT, form: "水" },
      tags: ["远距离", "埃及篇"],
      evidenceNote: STAND_NOTE,
    },
    cream: {
      name: "奶油",
      description: "能把自己和使者一起吞入虚空，所经之处的一切都会被抹消。",
      metadata: { namesake: "—", namesakeGroup: "其他", form: "虚空球体" },
      tags: ["抹消", "埃及篇"],
      evidenceNote: "能力概述自DIO宅邸篇。奶油不遵循塔罗牌或埃及神祇的命名规律。",
    },
    horus: {
      name: "荷鲁斯神",
      description: "能制造并操控冰的替身，向入侵者射出锋利的冰锥。",
      metadata: { namesake: "荷鲁斯", namesakeGroup: EGYPT, form: "冰" },
      tags: ["冰", "埃及篇"],
      evidenceNote: STAND_NOTE,
    },
  },

  locations: {
    tokyo: {
      name: "东京",
      region: "日本",
      description: "一切的起点。承太郎的替身觉醒，花京院首次出手，荷莉病倒——这正是一行人必须前往埃及找到DIO的原因。",
      evidenceNote: MAP_NOTE,
    },
    "hong-kong": {
      name: "香港",
      region: "中国",
      description: "航班遭到破坏后，一行人在此重整。波鲁那雷夫向他们发起挑战，摆脱DIO的控制后加入旅程。",
      evidenceNote: MAP_NOTE,
    },
    singapore: {
      name: "新加坡",
      region: "东南亚",
      description: "渡海之后的中转站。即使在酒店房间里，袭击也没有停止。",
      evidenceNote: MAP_NOTE,
    },
    calcutta: {
      name: "加尔各答",
      region: "印度",
      description: "一行人进入印度。荷尔·荷斯与J·凯尔伏击他们，阿布德尔倒下，波鲁那雷夫终于与杀妹仇人对决。",
      evidenceNote: MAP_NOTE,
    },
    "fog-town": {
      name: "大雾小镇",
      region: "巴基斯坦",
      description: "一座看似平静、笼罩在雾中的小镇——实际上是J·凯尔的母亲恩雅设下的陷阱。",
      evidenceNote: MAP_NOTE,
    },
    "egyptian-desert": {
      name: "埃及沙漠",
      region: "埃及",
      description: "一行人进入埃及。伊奇到来，阿布德尔被证实仍然活着，而盲眼刺客恩多尔从沙下发动袭击。",
      evidenceNote: "为便于阅读，多段剧情被归入同一个沙漠标记；在故事中它们跨越了抵达与穿越埃及的过程。位置为示意。",
    },
    cairo: {
      name: "开罗",
      region: "埃及",
      description: "DIO的宅邸所在，也是旅程的终点。最终决战在夜晚的城市中展开。",
      evidenceNote: MAP_NOTE,
    },
  },

  events: {
    "ev-awakening": {
      title: "牢房里的“恶灵”",
      description:
        "承太郎以为自己被恶灵附身，把自己关进了牢房。乔瑟夫和阿布德尔赶来，阿布德尔通过与他交手逼他离开牢房——揭示所谓的“恶灵”其实是替身。",
      evidenceNote: "《星尘斗士》开篇章节。" + ORDER,
    },
    "ev-kakyoin-school": {
      title: "花京院的袭击",
      description: "受DIO派遣的花京院袭击承太郎。承太郎击败了他，并拔除了DIO植入他脑中的肉芽。",
      evidenceNote: "东京篇早期章节。" + ORDER,
    },
    "ev-holly-ill": {
      title: "荷莉病倒",
      description: "荷莉的替身显现，但她无法控制，替身开始危及她的生命。一行人启程前往埃及，要在为时已晚之前打倒DIO。",
      evidenceNote: "东京篇章节；确立了旅程的期限。" + ORDER,
    },
    "ev-tower-of-gray": {
      title: "空中的破坏",
      description: "在离开日本的航班上，格雷·弗莱用灰塔发动袭击。飞机被迫在香港附近降落，一行人决定改走陆路和海路。",
      evidenceNote: "战斗发生在空中；由于航班在香港结束，本地图将其标在香港。" + ORDER,
    },
    "ev-polnareff-duel": {
      title: "波鲁那雷夫的挑战",
      description: "波鲁那雷夫向一行人发起挑战，并与阿布德尔对决。落败后，承太郎拔除了DIO的肉芽，波鲁那雷夫加入队伍，追查杀妹仇人。",
      evidenceNote: "香港篇章节。" + ORDER,
    },
    "ev-singapore": {
      title: "新加坡的麻烦",
      description: "渡海抵达新加坡后，一行人即使在酒店里也遭遇刺客。",
      evidenceNote: "本演示对新加坡一站的简化概述；列出的参与者为示意，并非完整或经核实的名单。",
    },
    "ev-emperor-hanged-man": {
      title: "皇帝与倒吊人",
      description: "荷尔·荷斯与J·凯尔伏击一行人。阿布德尔中招倒下、被认为已经死亡；波鲁那雷夫在花京院的帮助下击败了J·凯尔。",
      evidenceNote: "印度篇章节。" + ORDER,
    },
    "ev-enya": {
      title: "大雾小镇",
      description: "恩雅把旅人们迎进一座被雾笼罩的小镇。她的替身“正义”把伤者与死者变成傀儡，直到承太郎识破了陷阱。",
      evidenceNote: "巴基斯坦篇章节。" + ORDER,
    },
    "ev-egypt-arrival": {
      title: "援军",
      description: "一行人抵达埃及时，阿布德尔活着重新现身，伊奇也作为新盟友加入。",
      evidenceNote: "阿布德尔归来与伊奇加入均为原作内容；将二者合并为同一地图标记下的一个事件是简化处理。" + ORDER,
    },
    "ev-ndoul": {
      title: "沙下的盖布神",
      description: "恩多尔用盖布神从沙漠远处发动攻击，伤及花京院的眼睛。承太郎乘着伊奇的愚者拉近距离，击败了他。",
      evidenceNote: "埃及篇最初章节。" + ORDER,
    },
    "ev-pet-shop": {
      title: "宅邸的守卫",
      description: "伊奇遭到守护DIO宅邸的猎鹰宠物店追击，在街道下方赢得了一场惨烈的战斗。",
      evidenceNote: "开罗篇章节。" + ORDER,
    },
    "ev-vanilla-ice": {
      title: "坠入虚空",
      description: "在宅邸内，瓦尼拉·艾斯和奶油杀死了阿布德尔，并使伊奇受了致命伤。被伊奇救下的波鲁那雷夫击败了瓦尼拉·艾斯。",
      evidenceNote: MANSION + ORDER,
    },
    "ev-final-battle": {
      title: "世界",
      description: "花京院以生命为代价揭开了DIO替身的秘密。承太郎独自面对DIO，自己也进入了停止的时间，最终将他击败；荷莉随之康复。",
      evidenceNote: "《星尘斗士》最终章节。" + ORDER,
    },
  },

  relationships: {
    // 家族
    "joseph-joestar>jotaro-kujo>family": { label: "外祖父", evidenceNote: FAMILY },
    "joseph-joestar>holly-kujo>family": { label: "父亲", evidenceNote: FAMILY },
    "holly-kujo>jotaro-kujo>family": { label: "母亲", evidenceNote: FAMILY },
    "enya>j-geil>family": { label: "母亲", evidenceNote: "在大雾小镇章节中揭示。" },
    // 同伴
    "joseph-joestar>muhammad-avdol>ally": { label: "老朋友", evidenceNote: "在东京篇中作为乔瑟夫的旧识登场。" },
    "jotaro-kujo>noriaki-kakyoin>ally": { label: "旅伴", evidenceNote: "承太郎拔除DIO的肉芽后，花京院加入队伍。" },
    "jotaro-kujo>jean-pierre-polnareff>ally": { label: "旅伴", evidenceNote: "波鲁那雷夫在香港加入。" },
    "jotaro-kujo>muhammad-avdol>ally": { label: "旅伴", evidenceNote: "旅程开始时即为队伍成员。" },
    "jotaro-kujo>iggy>ally": { label: "不情愿的盟友", evidenceNote: "伊奇在埃及加入，并与承太郎并肩对抗恩多尔。" },
    "jean-pierre-polnareff>muhammad-avdol>ally": { label: "由对手变为朋友", evidenceNote: "阿布德尔在香港击败波鲁那雷夫；两人后来并肩作战。" },
    "jean-pierre-polnareff>iggy>ally": { label: "宅邸中的战友", evidenceNote: "在与瓦尼拉·艾斯的战斗中，伊奇救下了波鲁那雷夫。" },
    "noriaki-kakyoin>joseph-joestar>ally": { label: "旅伴", evidenceNote: "花京院与乔瑟夫在最终决战中合作。" },
    "hol-horse>j-geil>ally": { label: "伏击搭档", evidenceNote: "荷尔·荷斯与J·凯尔在印度联手发动袭击。" },
    // 敌对
    "jotaro-kujo>dio>enemy": { label: "最终对手", evidenceNote: "两人的决战为《星尘斗士》画上句号。" },
    "joseph-joestar>dio>enemy": { label: "血统宿敌", evidenceNote: "乔瑟夫在开篇章节中认定DIO是威胁所在。" },
    "noriaki-kakyoin>dio>enemy": { label: "反抗DIO", evidenceNote: "花京院在最终决战中与DIO交战。" },
    "jean-pierre-polnareff>j-geil>enemy": { label: "杀妹仇人", evidenceNote: "波鲁那雷夫加入的动机；在印度了结。" },
    "muhammad-avdol>hol-horse>enemy": { label: "遭其伏击", evidenceNote: "阿布德尔在荷尔·荷斯于印度发动的袭击中倒下。" },
    "jotaro-kujo>enya>enemy": { label: "击败", evidenceNote: "承太郎在大雾小镇击败恩雅。" },
    "jotaro-kujo>ndoul>enemy": { label: "击败", evidenceNote: "承太郎在沙漠中击败恩多尔。" },
    "jotaro-kujo>gray-fly>enemy": { label: "击败", evidenceNote: "白金之星在飞机上制住了灰塔。" },
    "vanilla-ice>muhammad-avdol>enemy": { label: "杀害", evidenceNote: MANSION },
    "vanilla-ice>iggy>enemy": { label: "致命重伤", evidenceNote: MANSION },
    "jean-pierre-polnareff>vanilla-ice>enemy": { label: "击败", evidenceNote: MANSION },
    "iggy>pet-shop>enemy": { label: "击败", evidenceNote: "伊奇在宅邸入口处的战斗。" },
    // 关联
    "dio>holly-kujo>associated_with": { label: "致病原因", evidenceNote: "DIO的复苏引发了乔斯达血统中的替身，包括荷莉的替身。" },
    "dio>noriaki-kakyoin>associated_with": { label: "以肉芽控制", evidenceNote: "花京院初次登场。" },
    "dio>jean-pierre-polnareff>associated_with": { label: "以肉芽控制", evidenceNote: "波鲁那雷夫初次登场。" },
    "hol-horse>dio>associated_with": { label: "受雇刺客", evidenceNote: "荷尔·荷斯在整个旅程中为DIO效力。" },
    "j-geil>dio>associated_with": { label: "刺客", evidenceNote: "J·凯尔受DIO派遣。" },
    "enya>dio>associated_with": { label: "忠实仆从", evidenceNote: "恩雅对DIO的忠诚是其章节的核心。" },
    "ndoul>dio>associated_with": { label: "忠实仆从", evidenceNote: "恩多尔效忠DIO。" },
    "vanilla-ice>dio>associated_with": { label: "狂热仆从", evidenceNote: MANSION },
    "pet-shop>dio>associated_with": { label: "宅邸守卫", evidenceNote: "宠物店守卫DIO的宅邸。" },
    "gray-fly>dio>associated_with": { label: "刺客", evidenceNote: "一行人出发后DIO派出的第一个刺客。" },
    "muhammad-avdol>iggy>associated_with": {
      label: "带来伊奇（样例）",
      evidenceNote: "演示用的示意关系：此处认为是阿布德尔招募了伊奇；视为原作前请先核实。",
    },
  },

  map: {
    title: "西行之旅",
    caption: "风格化叙事地图 —— 并非精确地理",
    labels: {
      Mediterranean: "地中海",
      "Arabian Sea": "阿拉伯海",
      "Bay of Bengal": "孟加拉湾",
      "South China Sea": "南海",
      "Indian Ocean": "印度洋",
      Pacific: "太平洋",
      ARABIA: "阿拉伯",
      INDIA: "印度",
      CHINA: "中国",
      SAHARA: "撒哈拉",
    },
  },
};
