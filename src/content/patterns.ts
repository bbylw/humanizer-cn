export type Pattern = {
  no: number;
  name: string;
  nameEn: string;
  before: string;
  after: string;
  hint: string;
};

export type PatternGroup = {
  id: string;
  letter: string;
  label: string;
  labelEn: string;
  summary: string;
  patterns: Pattern[];
};

export const PATTERN_GROUPS: PatternGroup[] = [
  {
    id: "staging",
    letter: "A",
    label: "先铺垫，不直说",
    labelEn: "Staging instead of stating",
    summary: "把重点埋在铺垫、对仗、格言和假想反驳后面。",
    patterns: [
      {
        no: 1,
        name: "「不是 X，而是 Y」",
        nameEn: "Not X but Y",
        before:
          "It's not just a faster build tool. It's a workflow upgrade that saves hours every week.",
        after: "The new build tool runs faster and saves hours every week.",
        hint: "删掉没人主张过的否定半句；真正的纠正或对比才保留。",
      },
      {
        no: 2,
        name: "一句话收尾与戏剧化碎片",
        nameEn: "One-line closers and dramatic fragments",
        before:
          "We cut cold starts in half. No hacks. No workarounds. That's the real win.",
        after: "We cut cold starts in half without adding workarounds.",
        hint: "删掉复述段落的总结句与连续碎片句；保留读者推不出的后果。",
      },
      {
        no: 3,
        name: "听起来很深的格言",
        nameEn: "Sayings that sound deep",
        before:
          "Trust is the currency of remote work. At its core, it's about keeping commitments across time zones.",
        after:
          "Remote teams depend on people keeping commitments across time zones.",
        hint: "普通观点不需要格言包装；把比喻换回具体说法。",
      },
      {
        no: 4,
        name: "开口前的铺垫",
        nameEn: "Staged run-up before the point",
        before:
          "Here's what you need to know. The migration has to finish before Friday.",
        after: "The migration has to finish before Friday.",
        hint: "删掉“先说一句我要说了”的铺垫，直接进入重点。",
      },
      {
        no: 5,
        name: "对着不存在的人辩论",
        nameEn: "Arguing with no one",
        before:
          "I'm not saying we should skip testing, but we need to ship the fix today.",
        after: "We need to ship the fix today.",
        hint: "别先替不存在的人反对再反驳；只保留读者真正面对的取舍。",
      },
    ],
  },
  {
    id: "rhythm",
    letter: "B",
    label: "按规则制造节奏",
    labelEn: "Rhythm by rule",
    summary: "用三项并列、重复开头、破折号和限定词把节奏排得太整齐。",
    patterns: [
      {
        no: 6,
        name: "生硬的三项并列",
        nameEn: "Forced triads",
        before:
          "The workshop offers connection, collaboration, and peer feedback on drafts.",
        after: "You read each other's drafts and give feedback.",
        hint: "每一项都应有独立信息；需要两项就写两项。",
      },
      {
        no: 7,
        name: "重复的句首",
        nameEn: "Repeated sentence openings",
        before:
          "We checked the logs. We checked the config. We restarted the worker.",
        after: "We checked the logs and config, then restarted the worker.",
        hint: "连续句子机械重复同一主语时合并或换开头；有意的排比可保留。",
      },
      {
        no: 8,
        name: "用破折号连接一切",
        nameEn: "Dashes as the universal connector",
        before:
          "The rollout — delayed twice already — starts Monday — assuming QA signs off.",
        after:
          "The rollout, already delayed twice, starts Monday if QA signs off.",
        hint: "破折号反复连接分句时，用文字或标点把关系说清楚；引文与数字区间不动。",
      },
      {
        no: 9,
        name: "限定词叠罗汉",
        nameEn: "Stacked qualifiers",
        before: "It could potentially cost more if we go over 50 seats.",
        after: "Going over 50 seats could cost more.",
        hint: "合并冗余限定词，但保留真实的不确定程度、范围与法律条件。",
      },
      {
        no: 10,
        name: "到处都是连字符词组",
        nameEn: "Hyphenated pairs everywhere",
        before: "The process is well-documented.",
        after: "The process is well documented.",
        hint: "按目标风格指南处理连字符，只保留语法真正需要的部分；单独出现不改。",
      },
      {
        no: 11,
        name: "被动语态与主语缺席",
        nameEn: "Passive voice and missing subjects",
        before:
          "Your application was rejected by the board. A new application may be submitted in May.",
        after: "The board turned down your application. You can apply again in May.",
        hint: "需要明确责任时点明动作主体；主体未知或不重要时保留被动。",
      },
    ],
  },
  {
    id: "inflation",
    letter: "C",
    label: "夸大与借来的权威",
    labelEn: "Inflation and borrowed authority",
    summary: "把普通的事说大，或用空泛的来源与形容词撑场面。",
    patterns: [
      {
        no: 12,
        name: "被用滥的 AI 词汇",
        nameEn: "Overused AI words",
        before:
          "Let's delve into the intricate pricing landscape. Plans start at $9 per seat.",
        after: "Plans start at $9 per seat.",
        hint: "成簇出现时才可疑；用精准的词或具体细节替换空洞判断。",
      },
      {
        no: 13,
        name: "夸大重要性",
        nameEn: "Inflated significance",
        before:
          "Opening our Chicago office marks a pivotal moment for our Midwest customers.",
        after: "We opened an office in Chicago for our Midwest customers.",
        hint: "普通变化不必包装成里程碑；保留真实计划、结果与作者自己的判断。",
      },
      {
        no: 14,
        name: "含糊的关联",
        nameEn: "Vague connection or association",
        before:
          "He was associated with Acme Corp, which he co-founded in 2021.",
        after: "He co-founded Acme Corp in 2021.",
        hint: "知道真实关系就写清楚；只知道「相关」时保留原措辞。",
      },
      {
        no: 15,
        name: "浅层的 -ing 短语",
        nameEn: "Shallow -ing phrases",
        before:
          "Revenue grew 18% in Q3, underscoring strong execution and reflecting growing demand.",
        after: "Revenue grew 18% in Q3.",
        hint: "highlighting、reflecting 之后若事实撑不住，就删掉解释只留事实。",
      },
      {
        no: 16,
        name: "推销口吻",
        nameEn: "Sales language",
        before:
          "Nestled in the heart of downtown, our boutique hotel offers breathtaking skyline views and an unmatched guest experience.",
        after: "The hotel is downtown and has skyline views.",
        hint: "把「令人叹为观止」换掉，直接写读者会看到什么；真正的推销可保留热情。",
      },
      {
        no: 17,
        name: "借来的权威",
        nameEn: "Borrowed authority",
        before:
          "Industry experts say long forms hurt conversion. In our test, 7 of 10 users dropped off at step three.",
        after:
          "In our test, 7 of 10 users dropped off at step three of the form.",
        hint: "分清署名与借势；保留有出处的来源，删掉「专家说」式空泛背书。",
      },
      {
        no: 18,
        name: "回避 is、are 与 has",
        nameEn: "Avoiding is, are, and has",
        before:
          "The CLI serves as the main interface and features built-in retries.",
        after: "The CLI is the main interface and has built-in retries.",
        hint: "能用简单动词说清就用 is、are、has；临时角色或动作含义才保留其他动词。",
      },
    ],
  },
  {
    id: "formatting",
    letter: "D",
    label: "格式套路",
    labelEn: "Formatting by rule",
    summary: "加粗、标题和标点不是按需要出现，而是按模板出现。",
    patterns: [
      {
        no: 19,
        name: "把加粗当装饰",
        nameEn: "Bold as decoration",
        before:
          "Your **link** expires in **24 hours**, and the **host** can send a new one.",
        after: "Your link expires in 24 hours, and the host can send a new one.",
        hint: "别给每个名词加粗；定义、步骤、警告与对照标签可保留。",
      },
      {
        no: 20,
        name: "装饰性标题",
        nameEn: "Decorative headings",
        before: "🚀 Our Exciting Editor Launch Timeline",
        after: "Editor launch schedule",
        hint: "标题帮读者定位即可；去掉表情符号、装饰线与夸张修饰。",
      },
      {
        no: 21,
        name: "弯引号",
        nameEn: "Curly quotation marks",
        before: 'Click “Save”, then "Close".',
        after: 'Click "Save", then "Close".',
        hint: "新写的文字跟随目标格式；既有的直接引语与引号逐字保留。弱信号。",
      },
    ],
  },
  {
    id: "residue",
    letter: "E",
    label: "聊天与草稿的残留",
    labelEn: "Leftovers from the chat and the draft",
    summary: "助手的客套、模型的免责声明，以及上一版草稿留下的说明。",
    patterns: [
      {
        no: 22,
        name: "聊天机器人残留",
        nameEn: "Chatbot residue",
        before:
          "Great question! The shop opens Friday. I hope this helps.",
        after: "The shop opens Friday.",
        hint: "删掉「问得好」「希望对你有帮助」等助手残留；真实信件里的请求要保留。",
      },
      {
        no: 23,
        name: "知识边界免责声明与猜测",
        nameEn: "Knowledge-limit disclaimers and guesses",
        before:
          "Little is known about her early career, suggesting she prefers to keep a low profile.",
        after: "Public sources don't cover her early career.",
        hint: "删掉关于模型训练截止或搜索能力的说明；影响理解的日期与资料缺口可保留。",
      },
      {
        no: 24,
        name: "标题在首句重复",
        nameEn: "A heading repeated in the first sentence",
        before:
          "**Uptime** · Uptime matters. We guarantee 99.9% uptime per 30-day month.",
        after:
          "**Uptime** · We guarantee 99.9% uptime per 30-day month (about 43 minutes of downtime).",
        hint: "标题后别再复述标题；补充标题没说的信息。",
      },
      {
        no: 25,
        name: "写文档本身，而不是主题",
        nameEn: "Writing about the document instead of its subject",
        before:
          "The table below compares seasonal fares. July tickets cost twice as much as May tickets.",
        after: "July tickets cost twice as much as May tickets.",
        hint: "删掉没有信息量的排版旁白；复现结果所需的方法与约定要保留。弱信号。",
      },
    ],
  },
  {
    id: "reader",
    letter: "F",
    label: "写给错误的读者",
    labelEn: "Writing for the wrong reader",
    summary: "在回复里重复解释对方已经知道的事。",
    patterns: [
      {
        no: 26,
        name: "重复读者已经知道的事",
        nameEn: "Re-explaining what the reader knows",
        before:
          "As you know, we need 99% of requests under 400 ms before launch. Across 41,228 requests, 99.4% finished under 400 ms, so we can ship today.",
        after:
          "We can ship today: 99.4% of 41,228 requests finished under 400 ms.",
        hint: "回复先给决定或答案；删掉对方提供的背景与已经接受的推理。",
      },
    ],
  },
];

export const PATTERN_TOTAL = PATTERN_GROUPS.reduce(
  (total, group) => total + group.patterns.length,
  0,
);