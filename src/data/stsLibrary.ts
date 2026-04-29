export type StsLibraryGroup = "slay" | "silent" | "defect";

export type StsPersonaCode = "IRONCLAD" | "SILENT" | "DEFECT";

export interface StsPersonaEntry {
  kind: "persona";
  code: StsPersonaCode;
  name: string;
  image: string;
  title: string;
  keywords: string[];
  description: string[];
  resultCopy: string[];
}

export interface StsArchetypeEntry {
  kind: "archetype";
  group: StsLibraryGroup;
  code: string;
  name: string;
  image: string;
  core: string;
  tags: string[];
  playerProfile: string;
  difficulty: string[];
  operations: string[];
  pickRules: string[];
  conclusion: string[];
}

export type StsLibraryEntry = StsPersonaEntry | StsArchetypeEntry;

export const STS_LIBRARY_PLACEHOLDER_IMAGE = "sljt/ironclad.png";
export const STS_LIBRARY_PERSONA_IMAGE: Record<StsPersonaCode, string> = {
  IRONCLAD: "sljt/ironclad.png",
  SILENT: "sljt/silent.png",
  DEFECT: "sljt/defect.png",
};

export const stsPersonasLibrary: StsPersonaEntry[] = [
  {
    kind: "persona",
    code: "IRONCLAD",
    name: "铁甲战士",
    image: STS_LIBRARY_PERSONA_IMAGE.IRONCLAD,
    title: "资源转化型人格",
    keywords: ["重资源转化", "容错高", "用血换节奏", "厚重终局", "越打越稳", "抗压推进"],
    description: [
      "愿意承受短期压力，换取中后期更扎实的优势；不怕吃亏一拍，擅长把血量、格挡、消耗、力量这些资源转成最终胜势。",
      "你做决策时，通常不会只看“这一回合赚不赚”，而是更在意：这一步能不能让我后面更强、更稳、更容易接管局面。",
    ],
    resultCopy: [
      "你的人物偏好是：铁甲战士。",
      "你偏爱高容错、重资源转化、厚终局的打法。",
      "比起花里胡哨地抢一时节奏，你更擅长扛住压力、做大资源、再用一个扎实的终局把对局接管。",
      "你喜欢的不是“快”，而是“稳、能翻盘”。",
    ],
  },
  {
    kind: "persona",
    code: "SILENT",
    name: "静默猎手",
    image: STS_LIBRARY_PERSONA_IMAGE.SILENT,
    title: "精密控制型人格",
    keywords: ["精细操作", "控制", "减伤", "循环", "工具箱", "窗口管理"],
    description: [
      "偏爱细致操作、节奏拿捏、减伤控制、资源循环和工具箱式解法，追求用更聪明的方式赢，而不是更粗暴的方式赢。",
      "你最在意的不是面板有多夸张，而是：这个局面能不能被我拆开、控制住、然后在最合适的窗口完成收束。",
    ],
    resultCopy: [
      "你的人物偏好是：静默猎手。",
      "你偏爱精细操作、控场、减伤与循环。",
      "你不是靠硬碰硬赢，而是靠对节奏的理解、对细节的把控，以及在关键窗口做出最正确的动作。",
      "你喜欢的是“聪明地赢”，而不是“粗暴地赢”。",
    ],
  },
  {
    kind: "persona",
    code: "DEFECT",
    name: "故障机器人",
    image: STS_LIBRARY_PERSONA_IMAGE.DEFECT,
    title: "系统搭建型人格",
    keywords: ["系统搭建", "成长曲线", "引擎成型", "模块组合", "结构感", "后程接管"],
    description: [
      "偏爱先搭框架、再做放大，让一个原本普通的系统逐渐成型，最后进入自动接管的节奏。",
      "你对“强”的理解，往往不是某一张牌或者某一次爆发，而是：整个系统能不能跑起来。",
    ],
    resultCopy: [
      "你的人物偏好是：故障机器人。",
      "你偏爱系统搭建、成长曲线和引擎成型后的接管感。",
      "你喜欢的不是单回合的爽，而是把框架搭起来、把协同做出来，然后看整套系统越转越顺、越打越强。",
      "你赢的方式，往往不是爆一下，而是“把局做成”。",
    ],
  },
];

export const stsArchetypesLibrary: StsArchetypeEntry[] = [
  {
    kind: "archetype",
    group: "slay",
    code: "STR_BURST",
    name: "力量斩杀",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "力量成长 + 多段输出 + 回复收束",
    tags: ["爆发", "滚雪球", "吸血续航", "终结能力强"],
    playerProfile:
      "喜欢先用中期过桥件稳住，再在关键回合把伤害一次性放大的人；偏爱“我不是慢慢磨死你，而是等倍率、易伤和多段牌到位后直接接管战斗”的手感；能接受前期不贪组件、后期靠一轮大回合定胜负。",
    difficulty: [
      "综合难度：72 / 100",
      "组件依赖：74 / 100（并不是“见到力量牌就成型”，Limit Break 需要先有力量，多段输出/Reaper/易伤/抽牌最好拼成一个回合；常见经验是 3 张左右力量相关牌就够）",
      "前期不暴毙难度：81 / 100（最容易死在 Act 1 贪组件；Act 1 先补 2–3 张前台面伤害）",
      "血线管理要求：76 / 100（经常要吃伤害换启动；Reaper 把高力量直接换成血线容错）",
      "操作精度：68 / 100（难在倍力/易伤/Reaper 的窗口与顺序）",
      "平替空间：59 / 100（Demon Form 不是必拿，但在能量/容错足时可当单卡胜利条件）",
    ],
    operations: [
      "Floor 1–15：先拿能打精英的前台面伤害，不要跳过当前生存问题，提前投资未来上限。",
      "Act 1 首个精英前：至少要满足一个条件（足够前台面输出，或一张能改变节奏的优质牌）。",
      "Act 1 Boss 前：最好完成“1 个力量源 + 1 个过桥件”，不要把整副牌都塞成力量牌。",
      "Act 2 前半：决定自己是“倍力爆发型”还是“恶魔形态长线型”。",
      "Act 2 末到 Act 3：必须补出收束件（力量 → 易伤/过牌 → 多段输出或 Reaper）。",
      "心脏战关键回合：在能活的前提下爆（先倍力，靠 Reaper 回到安全血线，再下一轮终结）。",
    ],
    pickRules: [
      "优先级最高：Inflame / Spot Weakness / Reaper",
      "条件高优先：Limit Break（前提已力量）/ Whirlwind / Sword Boomerang / Pummel",
      "偏后置拿法：Heavy Blade / Demon Form",
      "过桥件不能少：Pommel Strike / Shrug It Off / Battle Trance / Offering / Shockwave / Disarm",
    ],
    conclusion: [
      "A20 上限很高，但前期最怕贪。",
      "前半程先证明你打得过精英，后半程再把 Strength 变成多段伤害和 Reaper 回复。",
      "会玩的关键是：什么时候不拿死牌，什么时候把大回合押在正确窗口上。",
    ],
  },
  {
    kind: "archetype",
    group: "slay",
    code: "CORR_EXHAUST",
    name: "腐化消耗",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "Exhaust 联动 + 0费技能链 + 抽防一体",
    tags: ["资源循环", "成型后接管", "高稳定", "上限极高"],
    playerProfile:
      "喜欢把一整套系统拼起来的人；享受“同一回合里同时完成抽牌、防御、过滤和终结”的连锁感，偏运营、偏结构理解，愿意为了后期统治力在中前期做更精细的牌组管理。",
    difficulty: [
      "综合难度：76 / 100",
      "组件依赖：84 / 100（Corruption / Dark Embrace / Feel No Pain 构成核心支点，少一环会从完整系统降级为局部协同）",
      "前期生存难度：63 / 100（Act 1 不一定适合场场立刻开 Corruption，可先用独立工作牌过桥）",
      "血线管理要求：72 / 100（难点在判断什么时候能安全启动）",
      "操作精度：89 / 100（回合排序与烧牌选择极其关键）",
      "平替空间：66 / 100（可用过牌/前格挡补齐，但 Corruption 最难替代）",
    ],
    operations: [
      "Floor 1–15：先拿能独立工作的高质量牌，不要一开始就只拿梦想联动件。",
      "Act 1 首个精英前：至少要有一套不靠 Corruption 也能运转的前中期壳子。",
      "Act 1 Boss 前：最好完成“1 个消耗核心 + 1 个抽/防支撑”。",
      "Act 2 前半：明确自己是“整场接管型”还是“单回合焚烧型”。",
      "开 Corruption 标准：不是抽到就开，而是开了以后当回合还能继续推进。",
      "Act 3 与心脏前：必须补齐终结方式，不能只有“很会转”。",
      "Awakened One：关键在于“开了后能不能立刻获利”。",
    ],
    pickRules: [
      "优先级最高：Corruption",
      "高优先核心：Dark Embrace / Feel No Pain / Burning Pact / Second Wind / True Grit+ / Power Through",
      "终结/收束件：Fiend Fire / Body Slam / Juggernaut / Shockwave",
      "过桥件：Shrug It Off / Offering / Pommel Strike / Impervious",
      "关键遗物：Dead Branch（质变）/ Bottled Tornado（提升 Corruption 稳定）/ Strange Spoon（非无脑强拿）",
    ],
    conclusion: [
      "A20 强度极高，但非常吃结构理解和回合排序。",
      "强不在于抽到 Corruption 就赢，而在于能把 Exhaust → 抽牌 → 格挡 → 终结 串成闭环。",
      "会玩的人是整场接管，不会玩的人很容易把自己先烧空。",
    ],
  },
  {
    kind: "archetype",
    group: "slay",
    code: "BLOCK_BODYSLAM",
    name: "堆甲体撞",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "堆高格挡 + 跨回合保留 + 体撞收尾",
    tags: ["防守反杀", "越叠越厚", "后期稳定", "启动偏慢"],
    playerProfile:
      "喜欢先把自己做成“打不死”，再把防御直接转成伤害的人；偏爱明确阈值感，享受从“先活下来”到“后面完全接管”的过程；更愿意接受前中期偏忍耐、后期换来极高安全感和稳定性的玩法。",
    difficulty: [
      "综合难度：74 / 100",
      "组件依赖：82 / 100（常见闭环：Barricade/Calipers 保留 + Entrench 放大 + Body Slam/Juggernaut 收束；Entrench 更适合在已确认往 block 走时再拿）",
      "前期生存难度：79 / 100（体系偏慢，高压战容易亏血）",
      "血线管理要求：77 / 100（要用血线与临时格挡换时间，直到第一次叠到安全阈值）",
      "操作精度：70 / 100（节奏判断：Barricade/Entrench/Body Slam 的时机与升级）",
      "平替空间：68 / 100（Calipers 可替 Barricade；Juggernaut 可替 Body Slam）",
    ],
    operations: [
      "Floor 1–15：先补高质量格挡和能打精英的当前战力，不要 Act 1 裸奔转型。",
      "Act 1 首个精英前：至少要有一组能独立工作的防御骨架。",
      "Act 1 Boss 前：最好完成“1 个高质量 block 核心 + 1 个输出转化点”。",
      "Act 2 前半：确认自己靠 Barricade 保留，还是 Calipers 轻量替代。",
      "关键回合：不是打出 Barricade 的那回合，而是第一次把 block 叠到安全阈值的那回合。",
      "Act 3 与心脏前：补齐“高额单卡格挡 + 放大 + 收束”三段结构。",
      "心脏战：预留首轮大伤害与 Beat of Death 的资源，Body Slam 0 费升级尤其关键。",
    ],
    pickRules: [
      "优先级最高：Body Slam",
      "高优先核心：Entrench / Barricade / Impervious / Power Through / Shrug It Off / Second Wind",
      "终结/替代终局：Juggernaut / Flame Barrier",
      "过桥件：Ghostly Armor / Offering / Shockwave / Feel No Pain",
      "关键遗物：Calipers（显著降低门槛）/ Medical Kit（配 Power Through）/ 额外能量 relic（降低 Barricade 节奏损失）",
    ],
    conclusion: [
      "A20 后期非常稳，但前中期明显偏慢。",
      "强点在于把 格挡保留 → 格挡放大 → 体撞收束 串成闭环。",
      "会玩的人先熬过前中期，再把战斗变成对手几乎打不穿的持久战。",
    ],
  },
  {
    kind: "archetype",
    group: "slay",
    code: "STATUS_RUPTURE",
    name: "状态与自残转换",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "负面牌转资源 + 状态联动 / 失血转力量",
    tags: ["逆向利用", "特定对局强", "顺势转型", "泛用性依赖组件"],
    playerProfile:
      "喜欢把“副作用”反过来变成收益的人；偏好读局和顺势转型，不执着于纯单核流派，更愿意把状态包、自残包挂到腐化、力量或防御体系上，让原本拖节奏的负面牌和失血，变成抽牌、群伤、格挡或 Strength 资源。",
    difficulty: [
      "综合难度：81 / 100",
      "组件依赖：87 / 100（状态线需要：状态 + 转化件 + 处理件；自残线需要明确配套与回复支撑）",
      "前期生存难度：68 / 100（有些组件当前就能工作，但只拿概念件会偏飘）",
      "血线管理要求：83 / 100（自残分支高压：失血节奏与回血窗口）",
      "操作精度：84 / 100（状态密度控制 + 自残窗口判断）",
      "平替空间：61 / 100（更像外挂轴：并入腐化壳/力量壳/大格挡壳）",
    ],
    operations: [
      "Floor 1–15：先确认拿到的是“当前就有战力”的负面转化件，而不是只拿概念牌。",
      "Act 1 首个精英前：状态线看 Dazed/Wound 的利用；自残线先确认血线容错。",
      "Act 1 Boss 前：完成“1 个转化件 + 1 个状态/失血 + 1 个清理或过桥件”。",
      "状态线关键回合往往在洗牌后段：状态牌从卡手变触发器，再被清理继续变格挡/过滤。",
      "自残线关键操作：掉的血要立即转成节奏与胜率，否则就是自杀。",
      "Act 2 以后：更适合并入其他主线壳子，而不是强行纯走到底。",
      "心脏战：状态包/自残包更多是辅助，需要减伤/大格挡/资源循环托底。",
    ],
    pickRules: [
      "状态线高优先：Evolve+ / Fire Breathing+ / Feel No Pain / Power Through / Second Wind+ / Fiend Fire",
      "自残线高优先：Rupture+ / Bloodletting+ / Brutality / Reaper",
      "功能支撑件：Dark Embrace / Pommel Strike / Offering / True Grit",
      "关键遗物：Medical Kit（配 Power Through）/ Strength relic（提高 Rupture 与 Reaper 收束价值）",
    ],
    conclusion: [
      "A20 中等稳定，但非常吃顺势构筑的副轴型流派。",
      "强在于把 状态/失血 → 抽牌/力量/格挡 → 终结或转型 串起来。",
      "会玩的人把副作用变资源，不会玩的人只是在给自己加负担。",
    ],
  },
  {
    kind: "archetype",
    group: "slay",
    code: "INFINITE_SUNDIAL",
    name: "无限与小牌库",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "Exhaust 压牌库 + 日晷回能 / 抽牌循环闭环",
    tags: ["牌库压缩", "高专精 combo", "单体锁死", "成型门槛高"],
    playerProfile:
      "喜欢把牌组压到极限、靠组件精确闭环取胜的人；偏好“先把多余牌清掉，再让剩下的核心牌不断重抽”的玩法，愿意为了后期一套严格循环牺牲中期不少舒适度；更像需要牌序、删牌、耗竭和回能同时到位的 combo 牌组。",
    difficulty: [
      "综合难度：89 / 100",
      "组件依赖：93 / 100（同时满足：Exhaust 压牌库 + 抽牌循环 + Sundial/等价回能闭环）",
      "前期生存难度：85 / 100（容易因追求干净牺牲即时强度；先确保能打精英再谈无限）",
      "血线管理要求：87 / 100（路线/商店取舍强；先稳住推进，否则活不到成型）",
      "操作精度：91 / 100（停拿牌时点、Exhaust 目标选择、循环闭环判定、对 Time Eater/Heart 的处理）",
      "平替空间：57 / 100（可走 Sundial 或不同压缩工具，但仍是专精终局）",
    ],
    operations: [
      "Floor 1–15：先拿“当前就有质量”的 Exhaust 件，不要一开始就只想着最后那套循环。",
      "Act 1 首个精英前：先确保能正常打精英，再考虑往薄牌库方向压。",
      "Act 1 Boss 前：完成“1 张核心 Exhaust 件 + 1 张抽牌件 + 未来循环方向”。",
      "追求的是“全 deck 进手”，不是单纯牌少：其余牌要移除或在战斗中 Exhaust。",
      "Sundial 路线关键回合：抽牌反复触发洗牌、日晷稳定回能的那回合。",
      "Act 2–3：优先把无关牌耗掉，尽快把牌组压到只剩循环核心。",
      "心脏与 Time Eater：必须准备备用方案，不能只会一套循环。",
    ],
    pickRules: [
      "核心耗竭件：Burning Pact / True Grit+ / Second Wind / Fiend Fire",
      "核心循环件：Pommel Strike+ / Shrug It Off+",
      "关键遗物：Sundial",
      "过桥件：Offering / Power Through / Headbutt / Battle Trance",
      "构筑原则：优先删基础牌，减少无关 powers 和笨重终局件；确认日晷路线后 Burning Pact 价值进一步提高。",
    ],
    conclusion: [
      "A20 上限极高，但极度依赖压牌与回合精算的专精终局。",
      "强点在于把 Exhaust 压牌库 → 全 deck 进手 → 抽牌洗牌回能 → 循环闭合 做出来。",
      "会玩的人能把单体 Boss 直接锁死，不会玩的人容易在成型前就先把自己玩崩。",
    ],
  },

  {
    kind: "archetype",
    group: "silent",
    code: "POISON_CONTROL",
    name: "纯毒控制",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "毒层成长 + Catalyst 爆发收束 + Corpse Explosion 群战解",
    tags: ["无视格挡", "长线稳定", "单体终结强", "群战依赖关键拼图"],
    playerProfile:
      "喜欢先稳血、再把慢性优势转成处决线的人；偏爱“前面不急着打满伤害，等毒基数、控制和保命件到位后一次封盘”的节奏，愿意接受 Act 1 不追求纯度、到了 Act 2–3 再把毒升级成主赢法。",
    difficulty: [
      "综合难度：68 / 100",
      "组件依赖：79 / 100（Catalyst 是关键爆发件；Corpse Explosion 补群战缺口）",
      "前期生存难度：62 / 100（Act 1 别贪纯度，先补前置伤害、减伤与基础节奏）",
      "血线管理要求：71 / 100（兑现慢，需减伤保命件撑到毒接管）",
      "操作精度：73 / 100（Catalyst 窗口、Burst/Nightmare 放大、先拆 Artifact 再交关键 debuff）",
      "平替空间：64 / 100（缺关键件时可降级为副赢法，但要准备 AoE 备用）",
    ],
    operations: [
      "Floor 1–15：先补当前战力，不要在 Act 1 强追纯毒纯度。",
      "Act 1 首个精英前：至少要有正常打架的前台面伤害或减伤壳子。",
      "Act 1 Boss 前：完成“稳定上毒件 + 保命件 + 未来收束方向”。",
      "关键回合：Catalyst+/Burst/Nightmare 接足够毒基数的一轮，留牌工具能显著放大窗口收益。",
      "Act 2–3：尽快补齐群战能力，Corpse Explosion 价值很高。",
      "面对 Artifact：先拆层，再交 Catalyst 或关键 debuff。",
      "Heart：纯毒能打，但必须把减伤包一起做出来（与毒同向）。",
    ],
    pickRules: [
      "绝对核心：Catalyst / Bouncing Flask / Corpse Explosion",
      "高优先毒底数：Noxious Fumes / Deadly Poison",
      "爆发/留牌放大：Burst / Nightmare / Well-Laid Plans",
      "保命与减伤：Leg Sweep / Piercing Wail / Wraith Form / Malaise",
      "过桥件：Acrobatics+ / Backflip+ / 其他能改善早期节奏的牌",
    ],
    conclusion: [
      "A20 中后期高稳定，但 Act 1 不该强追纯度。",
      "强点在于把 毒底数 → Catalyst 爆发 → 群战与减伤托底 串成闭环。",
      "会玩的人在正确窗口一轮封盘，不会玩的人容易前期太慢或后期缺收束。",
    ],
  },
  {
    kind: "archetype",
    group: "silent",
    code: "SHIV",
    name: "刀流",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "Shiv 连打 + 攻防触发放大 + relic 驱动成长",
    tags: ["启动快", "走廊战强", "relic 联动深", "怕卡数限制"],
    playerProfile:
      "喜欢把一轮出牌打得很满、把每张小牌都变成复合收益的人；偏好中期大回合的连打节奏，享受“一轮 Blade Dance 下去不仅有伤害，还有 Strength、Dex、Block 或额外触发”的手感；更适合愿意根据 relic 和保命件决定是否定居 Shiv 主轴的玩家。",
    difficulty: [
      "综合难度：72 / 100",
      "组件依赖：76 / 100（Blade Dance 单卡强，但定居 Shiv 往往看 Accuracy/After Image 与关键 relic）",
      "前期生存难度：55 / 100（前期好活，难在是否过早锁死纯 Shiv）",
      "血线管理要求：78 / 100（后期受 Heart/长线防守影响明显）",
      "操作精度：79 / 100（铺件顺序、Time Eater 的出牌压缩、单位价值提升）",
      "平替空间：69 / 100（无 Accuracy/After Image 仍可玩，但更依赖保命与其他放大）",
    ],
    operations: [
      "Floor 1–15：Blade Dance 可以早拿，但不要过早宣言“纯刀流”。",
      "Act 1 首个精英前：先确保前台面输出与基本防守，再考虑纯度。",
      "Act 1 Boss 前：完成“Shiv 生产核心 + 放大方向 + 保命件”。",
      "关键回合：铺好 After Image/Accuracy 后的一整轮连打，形成复利。",
      "Act 2–3：relic 到位后，Shiv 从“小伤害”升级为“边打边成长”。",
      "Time Eater/Heart：不能把“打很多张牌”当默认正确，必须把单位价值拉高并准备强防守计划。",
    ],
    pickRules: [
      "绝对核心：Blade Dance",
      "高优先放大件：Accuracy / After Image / Terror / Phantasmal Killer",
      "稳定支撑：Cloak and Dagger / Backflip+ / Acrobatics+ / Piercing Wail",
      "延展方向：A Thousand Cuts / Envenom / Wraith Form",
      "关键遗物：Shuriken / Kunai / Ornamental Fan / Nunchaku / Wrist Blade（常作为显著转向信号）",
    ],
    conclusion: [
      "A20 有 relic 时中高稳定，没 relic 时更依赖保命与放大件。",
      "强点在于把 Shiv 产量 → 单张收益 → 防守托底 → 针对限制处理 串成闭环。",
      "会玩的人在中期大回合里边打边长，不会玩的人容易陷入“牌多但不值”的陷阱。",
    ],
  },
  {
    kind: "archetype",
    group: "silent",
    code: "DISCARD_LOOP",
    name: "弃牌循环",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "弃牌筛选 + 弃牌返能/补抽 + 回合内资源循环",
    tags: ["运转极强", "长线稳定", "relic 上限高", "Act 1 要克制"],
    playerProfile:
      "喜欢“每回合做很多正确小动作”的玩家；偏爱把手牌质量、能量曲线和抽牌节奏都拧到一起，通过连续筛牌把坏牌变成好牌、把弃牌变成资源，而不是只靠某一张大金卡终结。",
    difficulty: [
      "综合难度：77 / 100",
      "组件依赖：82 / 100（弃牌口 + 弃牌奖励 + 资源兑现三段联动）",
      "前期生存难度：66 / 100（通用好牌可过桥，但 setup 过多会被 Nob 惩罚）",
      "血线管理要求：75 / 100（运转不等于赢，起飞前仍需稳血防守件）",
      "操作精度：86 / 100（sequencing 最高压：丢什么/何时洗手/能量回正/何时收手）",
      "平替空间：73 / 100（无关键 relic 也能成立，有 relic 时升档）",
    ],
    operations: [
      "Floor 1–15：Acrobatics/Backflip/Dagger Throw 可早拿，但 Tactician/Reflex 看弃牌口数量再决定。",
      "Act 1 首个精英前：优先保证能打精英，避免一手 setup skill 被 Nob 惩罚。",
      "Act 1 Boss 前：完成“核心弃牌口 + 弃牌奖励 + 当前能打架的兑现件”。",
      "关键回合：Acrobatics+ 丢 Tactician+，资源回正后继续抽、继续弃、继续兑现的一轮。",
      "Act 2–3：强点不在终局金卡，而在“每回合都能做很多正确小动作”。",
      "Heart：适应性强，但前提是把防守组件一起做出来。",
      "Runic Pyramid：上限更高，但要防卡手与 payoff 污染。",
    ],
    pickRules: [
      "绝对核心：Acrobatics",
      "高优先引擎件：Tactician / Reflex / Calculated Gamble / Concentrate / Prepared+ / Tools of the Trade",
      "兑现件：Sneaky Strike / Eviscerate / Unload",
      "防守与过桥件：Backflip+ / Piercing Wail / Leg Sweep / Malaise",
      "关键遗物：Tough Bandages / Tingsha / Runic Pyramid（提升档位与上限）",
    ],
    conclusion: [
      "A20 高水平非常稳，上限极高的现代 Silent 主线。",
      "强点在于把 弃牌口 → 返能/补抽 → 资源兑现 → 防守托底 串成持续运转闭环。",
      "会玩的人每回合都能做很多正确动作，不会玩的人容易在 Act 1 被节奏惩罚。",
    ],
  },
  {
    kind: "archetype",
    group: "silent",
    code: "FINALE_PYRAMID",
    name: "终幕与金字塔控制",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "空抽牌堆控制 + 留牌控手 + Grand Finale 反复落地",
    tags: ["操作型终局", "群伤爆发高", "上限很高", "失误成本极大"],
    playerProfile:
      "喜欢精确数牌、管理手牌和抽牌堆的人；偏好把一整回合甚至整轮循环都算清楚，再用一次 Grand Finale 把局面直接翻过去；更像 combo-control 玩家，而不是靠泛用强牌自然滚赢的玩家。",
    difficulty: [
      "综合难度：90 / 100",
      "组件依赖：94 / 100（高密度抽牌/弃牌/留牌骨架 + Pyramid/Plans 等控手件）",
      "前期生存难度：79 / 100（不建议早期裸拿 Finale 当主线宣言）",
      "血线管理要求：84 / 100（高操作换高收益，算错一轮会吃伤害）",
      "操作精度：97 / 100（数牌堆与 draw/discard 精算是本质）",
      "平替空间：48 / 100（典型专精终局，条件硬）",
    ],
    operations: [
      "Floor 1–15：不要早拿裸 Grand Finale 当主线宣言。",
      "Act 1 首个精英前：先保证正常打架，再考虑未来是否有资格转终幕。",
      "Act 1 Boss 前：完成“留牌件/金字塔 + 若干高密度抽牌弃牌件”。",
      "关键回合：牌堆归零且 Finale 仍在手里的那回合（可写成公式：留 Finale/Expertise → 调牌堆 → 归零落地）。",
      "Runic Pyramid：降低成型难度但提高卡手管理要求，需要手牌纪律。",
      "Act 2–3：优先把牌组打磨成“能稳定调到空牌堆”，不要盲目加终局件。",
      "上限高但容错极低，失误往往直接亏掉整轮。",
    ],
    pickRules: [
      "绝对核心：Grand Finale",
      "高优先控手/留牌件：Runic Pyramid / Well-Laid Plans",
      "高优先调牌堆组件：Acrobatics / Prepared+ / Backflip / Calculated Gamble / Expertise",
      "构筑原则：不建议早期裸拿 Finale；只有当 draw/discard/control 密度足够时再升级为主终局。",
    ],
    conclusion: [
      "A20 上限极高，但稳定性偏低、操作门槛极高的 Silent 操作型终局。",
      "强点在于把 留牌 → 调牌堆 → 空抽牌堆 → 终幕落地 串成稳定闭环。",
      "会玩的人能把群战和中后期战斗打成节奏秀，不会玩的人会为那一张牌牺牲当前强度。",
    ],
  },

  {
    kind: "archetype",
    group: "defect",
    code: "FROST_FOCUS",
    name: "冰霜专注壳",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "Frost 防御壳 + Focus 放大 + 外挂任意终局",
    tags: ["最稳主线之一", "防御成型强", "终局灵活", "前期怕伤害不够"],
    playerProfile:
      "喜欢先把自己做成“很难死”，再慢慢接上任意伤害方案的人；偏好结构完整、容错高、越到后期越舒服的牌组，不执着于单一卡名斩杀，更重视 Frost、Focus、抽牌和少量球位如何一起把整副牌撑起来。",
    difficulty: [
      "综合难度：64 / 100",
      "组件依赖：72 / 100（关键不是唯一 key，而是 Focus 先到位、Frost 够密、球位别太贪）",
      "前期生存难度：58 / 100（前期仍要补当前伤害，别误玩成只会防）",
      "血线管理要求：63 / 100（壳子闭合前仍需 front block 过桥）",
      "操作精度：61 / 100（Focus/球位/长线牌的时机判断）",
      "平替空间：78 / 100（底盘可外挂 Dark/Lightning/Power 等终局）",
    ],
    operations: [
      "Floor 1–15：第一张正 Focus 的优先级通常高于第一张球位牌。",
      "Act 1 首个精英前：先保证前台面伤害，不要把 Frost 壳玩成慢牌组。",
      "Act 1 Boss 前：完成“1 个 Focus + 1–2 张高质量 Frost + 一点当前伤害”。",
      "没有 Focus 时，不要高估 Capacitor/Inserter 这类纯球位牌（球位是放大器不是发动机）。",
      "关键回合：Focus 配合 2–3 个 Frost 槽站住的那回合，防御端跨档位。",
      "Act 2–3：Frost 壳负责不死，但必须补一套明确终局。",
      "Heart/多段敌：非常强，但前提是过了 setup 门槛。",
    ],
    pickRules: [
      "绝对核心：Defragment / 第一张高质量 Frost",
      "高优先骨架：Coolheaded+ / Glacier / Cold Snap / Biased Cognition / Consume",
      "球位与放大：Capacitor / Loop / Runic Capacitor / Inserter",
      "过桥与拼装：Hologram+ / 少量前台面伤害 / 必要 front block",
    ],
    conclusion: [
      "A20 下 Defect 最稳、最像主线底盘的流派之一。",
      "强点在于把 Focus → Frost → 少量球位 → 外挂终局 串成闭环。",
      "会玩的人先把自己做成不会死，再慢慢接任意伤害方案。",
    ],
  },
  {
    kind: "archetype",
    group: "defect",
    code: "LIGHTNING",
    name: "闪电通道",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "Lightning 生成 + Focus 放大 + 少量球位支撑",
    tags: ["上手自然", "AoE 很强", "转型顺滑", "单体随机性明显"],
    playerProfile:
      "喜欢把 Defect 初始机制顺着做大的人；偏爱“前期就能靠球打出自然伤害，中期再通过 Electrodynamics、Defragment、Loop、球位与 evoke 爆发把战斗接管”的节奏，更像主动压血、抢节奏的主线。",
    difficulty: [
      "综合难度：69 / 100",
      "组件依赖：74 / 100（依赖整组组件成立：稳定 Lightning + 一部分 Focus + 少量球位/放大）",
      "前期生存难度：52 / 100（starter 自带 Zap/Dualcast，Ball Lightning 质量高，过渡自然）",
      "血线管理要求：72 / 100（后期比 Frost 更难单靠它解决防御）",
      "操作精度：67 / 100（尽早决定偏被动磨血还是 evoke 爆发）",
      "平替空间：77 / 100（可并入 Frost 壳或 Dark 终局，切换空间大）",
    ],
    operations: [
      "Floor 1–15：顺着 starter 打自然闪电，但不要忽略当前战力与 AoE。",
      "Act 1 首个精英前：多目标战把 Electrodynamics 视作顶级答案。",
      "Act 1 Boss 前：完成“Lightning 生成 + 放大方向 + 一点防守或过牌”。",
      "关键分歧：尽早决定更偏被动路线还是 evoke 爆发路线。",
      "Electrodynamics 是强转折点之一，但后期仍需补 Focus/球位或 Frost/前格挡壳托底。",
      "Act 2–3：若只有出球没有放大，单体后劲会明显不足。",
    ],
    pickRules: [
      "高优先：Electrodynamics / Ball Lightning / Zap+ / Dualcast+",
      "放大件：Defragment / Capacitor / Loop / Biased Cognition",
      "关键遗物：Data Disk / Gold-Plated Cables / Runic Capacitor / Inserter",
      "托底：少量 Frost、前格挡或泛用强牌",
    ],
    conclusion: [
      "A20 中高稳定、AoE 手感极佳，但后期不能只靠“会出球”撑到底。",
      "强点在于把 Lightning 生成 → Focus/球位放大 → 路线定型 → 防守托底 串成闭环。",
      "会玩的人多目标战非常舒服，不会玩的人后期单体会不够稳。",
    ],
  },
  {
    kind: "archetype",
    group: "defect",
    code: "DARK_BURST",
    name: "黑球爆发",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "Dark 蓄伤 + 可控 evoke + Frost 壳拖时间",
    tags: ["单体爆发强", "阈值处理优秀", "前台面偏慢", "很吃顺序感"],
    playerProfile:
      "喜欢“先忍一拍、再一发把关键目标直接砸穿”的玩家；偏好判断伤害阈值、evoke 时机和目标优先级，不追求一路平推，而是更擅长把关键阶段在一个大回合里处理掉。",
    difficulty: [
      "综合难度：73 / 100",
      "组件依赖：78 / 100（重点是可控 evoke：Dualcast/Multi-Cast/Recursion/Loop）",
      "前期生存难度：72 / 100（前期不如闪电自然，也不如 Frost 稳）",
      "血线管理要求：79 / 100（伤害在长，但人要活着：多并入 Frost 壳）",
      "操作精度：85 / 100（养球/砸球/回收/Loop 的时机与顺序）",
      "平替空间：66 / 100（可并入 Frost 壳或能量/X 费路线）",
    ],
    operations: [
      "Floor 1–15：有防守壳或早见 Dark 组件时，转向更舒服。",
      "Act 1 首个精英前：先保证当前强度，不要把 Dark 当成“未来会赢”。",
      "Act 1 Boss 前：完成“Dark + 可控 evoke/回收件 + 防守托底件”。",
      "关键回合：蓄到阈值后，用 Multi-Cast 或 Dualcast 精准砸下去的一轮。",
      "Recursion+：把 Dark 爆发做成更可控的阶段处理器（结算同时保留威胁）。",
      "Act 2–3：常见最优是 Frost 壳拖住 + Dark 处理阈值 + 其余收尾。",
      "Heart：更适合作为阶段处理器，不建议作为唯一击杀手段。",
    ],
    pickRules: [
      "高优先 Dark：Darkness / Doom and Gloom",
      "兑现件：Multi-Cast / Dualcast / Recursion+ / Hologram+",
      "放大：Loop+ / Defragment+ / 少量能量支持",
      "防守过桥：Coolheaded+ / Glacier / Frost 壳 / 泛用 front block",
    ],
    conclusion: [
      "A20 中等稳定、单体上限很高，但非常吃时机感和回合顺序。",
      "强点在于把 Dark 生成 → Frost 壳拖住 → 可控 evoke/回收 → 阈值爆发 串成闭环。",
      "会玩的人能把大血量目标处理得很漂亮，不会玩的人容易“球在长，人先死”。",
    ],
  },
  {
    kind: "archetype",
    group: "defect",
    code: "POWERS_ENGINE",
    name: "能力流",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "Powers 连锁运转 + 抽牌供给 + relic 降费/回血放大",
    tags: ["boss 战恐怖", "长线越打越强", "relic 决定上限", "走廊战启动慢"],
    playerProfile:
      "喜欢先搭发动机、再让整副牌自动滚起来的人；偏爱“回合越往后越离谱”的资源型打法，愿意接受前几回合偏慢，换取后面 powers 连锁、免费出牌、持续回血和自动 scaling 的统治力。",
    difficulty: [
      "综合难度：71 / 100",
      "组件依赖：83 / 100（需要发动机/明显信号：Creative AI、Heatsinks、Storm 等；单纯堆 power 会变慢）",
      "前期生存难度：67 / 100（Act 1 仍需补早期伤害，别把牌组做成只剩 setup）",
      "血线管理要求：76 / 100（启动窗口：高费 power 何时值回）",
      "操作精度：78 / 100（Heatsinks/Echo/Amplify/Mummified Hand 的次序与时机）",
      "平替空间：70 / 100（无关键 relic 仍可玩，但上限与稳定性会变）",
    ],
    operations: [
      "Floor 1–15：不要把“拿了几张 power”误认为已经能走能力流。",
      "Act 1 首个精英前：先保证当前伤害，不要让牌组只剩 setup。",
      "Act 1 Boss 前：完成“抽牌/减费支点 + 强力 power + 一点当前战力”。",
      "关键起点：Heatsinks 或 Echo Form 落地后的那几回合（power 才开始加速系统）。",
      "Creative AI：更适合在有能量/抽牌/减费或拿到 Mummified Hand/Bird-Faced Urn 时拿。",
      "Act 2–3：Creative AI 稳定供 power 后，Mummified Hand 会让费用结构失真。",
      "Awakened One：不是不能玩 powers，而是每张 power 都得值回它抬高的压力。",
    ],
    pickRules: [
      "高优先核心：Creative AI / Heatsinks+ / Echo Form",
      "骨架：Defragment / Loop / Buffer / Storm / Amplify",
      "过桥拼装：Coolheaded+ / Hologram+ / 少量 front load / 必要防御壳",
      "关键遗物：Mummified Hand（最高优先质变）/ Bird-Faced Urn（强配套）",
    ],
    conclusion: [
      "A20 看 relic 与发动机质量，成型后 boss 战极强的 Defect 分支。",
      "强点在于把 抽牌/减费 → powers 连锁 → 长线 scaling → 特殊 boss 时机管理 串成闭环。",
      "会玩的人让战斗越拖越失真，不会玩的人把牌组做成“启动慢、打不完”的半成品。",
    ],
  },
  {
    kind: "archetype",
    group: "defect",
    code: "AFO_ZERO",
    name: "零费回收与万物一心",
    image: STS_LIBRARY_PLACEHOLDER_IMAGE,
    core: "0费牌堆叠 + All for One 回收 + Hologram+ 循环拼装",
    tags: ["高操作上限", "短战强", "牌序敏感", "后期需额外防守"],
    playerProfile:
      "喜欢把一堆小牌压成高频爆发的人；偏好“先把 0 费件和回收件拼起来，再在一回合里连续多次回手、反复出牌”的节奏，愿意为了爆发轮的极高上限接受更高的牌序依赖与更薄的容错。",
    difficulty: [
      "综合难度：82 / 100",
      "组件依赖：88 / 100（0 费密度 + 回收件 + 抽牌/降费 同时到位；Hologram+ 与 AFO 的组合能抬到无限）",
      "前期生存难度：74 / 100（早见 AFO 或 starter 升级后转向更舒服）",
      "血线管理要求：83 / 100（出牌多不等于稳，Boss/Heart 需要防守底盘）",
      "操作精度：90 / 100（弃牌堆准备、回收顺序、近似无限的牌序判断）",
      "平替空间：59 / 100（非必须 Claw，AFO 线可走非爪 0 费回收/降费无限）",
    ],
    operations: [
      "Floor 1–15：早见 All for One 或 starter 已自然多张 0 费时，再认真围绕它 build。",
      "Act 1 首个精英前：先保证当前战力，别为“以后能回收”塞太多弱小 0 费。",
      "Act 1 Boss 前：完成“AFO/回收方向 + 若干高质量 0 费 + 防守托底”。",
      "关键 power spike：第一次把弃牌堆里的 0 费群全部拉回来的那轮。",
      "更高天花板：0 费 Hologram+ 回收 AFO，形成无限循环（或 Madness 降费）。",
      "Time Eater/Heart：不能把“打很多张 0 费”当默认正确，需要额外 block 包/高价值输出/更成熟底盘托底。",
    ],
    pickRules: [
      "公共核心：All for One / Hologram+ / Zap+ / Dualcast+",
      "经典伤害载体：Claw / Go for the Eyes+ / Beam Cell",
      "高上限拼装：Madness / 更多降费 / 更多抽牌与检索",
      "构筑原则：无 AFO 不建议硬抬 Claw 为唯一主线；AFO 上限高但更依赖底盘。",
    ],
    conclusion: [
      "A20 中等偏低稳定，但娱乐性和操作上限都很高的 Defect 专精分支。",
      "强点在于把 0费密度 → 回收件 → 牌序与降费 → 防守托底 串成闭环。",
      "会玩的人短战与爆发轮很华丽，不会玩的人容易“转得热闹但打 Boss 不稳”。",
    ],
  },
];

export function getStsLibraryEntryByCode(code: string): StsLibraryEntry | undefined {
  const persona = stsPersonasLibrary.find((p) => p.code === code);
  if (persona) return persona;
  return stsArchetypesLibrary.find((a) => a.code === code);
}
