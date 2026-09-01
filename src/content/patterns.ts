export type Pattern = {
  no: number;
  name: string;
  before: string;
  after: string;
};

export type PatternGroup = {
  id: string;
  label: string;
  patterns: Pattern[];
};

export const PATTERN_GROUPS: PatternGroup[] = [
  {
    id: "content",
    label: "内容模式",
    patterns: [
      {
        no: 1,
        name: "夸大重要性与历史地位",
        before: "标志着……演进历程中的一个关键里程碑……",
        after: "于 1989 年作为更广泛权力下放的一部分而成立",
      },
      {
        no: 2,
        name: "用点名来彰显重要性",
        before: "被《纽约时报》《BBC》《金融时报》《印度教徒报》引用",
        after: "只保留有用且有出处的内容",
      },
      {
        no: 3,
        name: "流于表面的 -ing 式分析",
        before: "象征着……反映出……展示着……",
        after: "只保留有原文支撑的内容",
      },
      {
        no: 4,
        name: "推销口吻",
        before: "坐落于令人叹为观止的地区",
        after: "是贡德尔地区的一个城镇",
      },
      {
        no: 5,
        name: "来源含糊",
        before: "专家认为它起着至关重要的作用",
        after: "点明真实来源，或删掉这个说法",
      },
      {
        no: 6,
        name: "套路化的挑战与展望",
        before: "尽管面临挑战……依然蓬勃发展",
        after: "保留事实，去掉推销腔",
      },
    ],
  },
  {
    id: "language",
    label: "语言与语法模式",
    patterns: [
      {
        no: 7,
        name: "滥用的 AI 词汇",
        before: "实际上……此外……受……制约……悄然……见证……图景……展示",
        after: "也……需要……依然常见",
      },
      {
        no: 8,
        name: "回避 is 与 are",
        before: "充当……具备……拥有",
        after: "是……有",
      },
      {
        no: 9,
        name: "“不是 X 而是 Y”与戛然而止的收尾",
        before: "“它不只是 X，更是 Y”，“……无需猜测”",
        after: "直接说出要点",
      },
      {
        no: 10,
        name: "生硬的三点并列",
        before: "创新、灵感与洞见",
        after: "需要几项就写几项",
      },
      {
        no: 11,
        name: "频繁换名与重复开头",
        before: "主人公……主角……英雄，或“她指出……她指出……她上报……”",
        after: "统一用一个名字，或合并重复的句子",
      },
      {
        no: 12,
        name: "虚假的“从 X 到 Y”跨度",
        before: "从宇宙大爆炸到暗物质",
        after: "直接列出主题",
      },
      {
        no: 13,
        name: "被动语态与主语缺失",
        before: "无需配置文件",
        after: "在有助于理解时点明动作主体",
      },
    ],
  },
  {
    id: "style",
    label: "风格模式",
    patterns: [
      {
        no: 14,
        name: "破折号（em/en dash）",
        before: "机构——而非人民——然而这一切仍在继续——",
        after: "删掉：用句号、逗号、冒号或括号替代",
      },
      {
        no: 15,
        name: "过多加粗",
        before: "**OKR**、**KPI**、**BMC**",
        after: "OKR、KPI、BMC",
      },
      {
        no: 16,
        name: "带加粗小标题的列表",
        before: "**性能：**性能得到了提升",
        after: "列表没有价值时改用散文",
      },
      {
        no: 17,
        name: "标题使用首字母大写",
        before: "Strategic Negotiations And Partnerships",
        after: "strategic negotiations and partnerships",
      },
      {
        no: 18,
        name: "表情符号",
        before: "🚀 启动阶段：💡 关键洞见：",
        after: "去掉表情符号",
      },
      {
        no: 19,
        name: "弯引号",
        before: "said “the project”",
        after: 'said "the project"',
      },
      {
        no: 26,
        name: "过多连字符词对",
        before: "跨职能、数据驱动、面向客户",
        after: "只保留语法真正需要的连字符",
      },
      {
        no: 27,
        name: "伪深刻的“真相”",
        before: "究其核心，真正重要的是……",
        after: "直接说出要点",
      },
      {
        no: 28,
        name: "预告下一要点",
        before: "“让我们深入探讨”，或“有件事让我吃了亏”",
        after: "直接从内容切入",
      },
      {
        no: 29,
        name: "标题下又重复标题内容",
        before: "“## 性能” + “速度很重要。”",
        after: "让标题自己说明",
      },
      {
        no: 30,
        name: "写旧版本",
        before: "“添加此函数是为了取代……”",
        after: "描述它现在做什么",
      },
      {
        no: 31,
        name: "刻意抖包袱与碎片化句子",
        before: "“它没有偏好。没有前情。没有怀旧。”",
        after: "用自然的句长与具体的断言",
      },
      {
        no: 32,
        name: "套路化的金句",
        before: "对称是信任的语言",
        after: "说出具体的断言",
      },
      {
        no: 33,
        name: "伪坦率的开口",
        before: "说实话？这要看情况……",
        after: "直接给出答案",
      },
      {
        no: 34,
        name: "回应无人提出的反驳",
        before: "“这主要不在于提示词的长度……”",
        after: "去掉无据的辩解，保留真实断言",
      },
      {
        no: 35,
        name: "否定虚假的备选方案",
        before: "“一个诱人的选择是……，但是”",
        after: "去掉虚假选项，保留真实选择",
      },
    ],
  },
  {
    id: "chat",
    label: "聊天机器人模式",
    patterns: [
      {
        no: 20,
        name: "答案里残留的聊天机器人话术",
        before: "“希望对你有帮助！如果有……随时告诉我”",
        after: "删掉",
      },
      {
        no: 21,
        name: "知识边界免责声明与猜测",
        before: "“尽管现有资料细节有限……”",
        after: "说明已知内容，或删掉这个说法",
      },
      {
        no: 22,
        name: "过度讨好的语气",
        before: "“问得好！你说得太对了！”",
        after: "直接回答",
      },
    ],
  },
  {
    id: "filler",
    label: "填充词与模棱两可",
    patterns: [
      {
        no: 23,
        name: "填充短语",
        before: "“为了”，“由于……的事实”",
        after: "“为了”，“因为”",
      },
      {
        no: 24,
        name: "过多限定词",
        before: "“可能或许有可能”",
        after: "“可能”",
      },
      {
        no: 25,
        name: "笼统的积极结尾",
        before: "“未来一片光明”",
        after: "以事实或有出处的计划收尾",
      },
    ],
  },
];

export const PATTERN_TOTAL = PATTERN_GROUPS.reduce(
  (n, g) => n + g.patterns.length,
  0,
);
