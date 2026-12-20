export type InstallBlock = {
  label: string;
  code: string;
  lang: "bash" | "text";
};

export type InstallTarget = {
  id: string;
  label: string;
  kicker?: string;
  description: string;
  blocks: InstallBlock[];
  note?: string;
  link?: { href: string; label: string };
};

export type UsageItem = {
  id: string;
  no: string;
  title: string;
  desc: string;
  code: string;
  label: string;
};

const WIKI_MAIN = [
  "https:",
  "",
  "en.wikipedia.org",
  "wiki",
  "Wikipedia:Signs_of_AI_writing",
].join("/");

const WIKI_CLEANUP = [
  "https:",
  "",
  "en.wikipedia.org",
  "wiki",
  "Wikipedia:WikiProject_AI_Cleanup",
].join("/");

export const SITE = {
  name: "Humanizer",
  version: "5.0.2",
  description:
    "Humanizer 是一个 Agent Skill，按 26 种写作模式改写英文 AI 腔，留住事实、语气与作者本人的声音。任何支持 skills 的 Agent 都能用。",
  url: "https://humanizer.ndjp.net/",
  github: "https://github.com/blader/humanizer",
  skillMd: "https://github.com/blader/humanizer/blob/main/SKILL.md",
  zip: "https://github.com/blader/humanizer/archive/refs/heads/main.zip",
  skillsSh: "https://skills.sh/blader/humanizer",
  comparisonIssue: "https://github.com/blader/humanizer/issues/229",
  installQuick: "npx skills add blader/humanizer",
  links: {
    wiki: WIKI_MAIN,
    wikiCleanup: WIKI_CLEANUP,
    elAttar: "https://arxiv.org/abs/2606.04177",
    rallapalli: "https://aclanthology.org/2026.findings-emnlp.1375/",
  },
};

export const NAV_ITEMS = [
  { href: "#changes", label: "改写对照" },
  { href: "#patterns", label: "26 种模式" },
  { href: "#voice", label: "口吻" },
  { href: "#method", label: "怎么改" },
  { href: "#example", label: "示例" },
  { href: "#install", label: "安装" },
];

export const USAGE_ITEMS: UsageItem[] = [
  {
    id: "rewrite",
    no: "01",
    title: "只要终稿",
    desc: "默认行为：粘上草稿，拿回改好的版本，不展示分析过程。",
    code: "Humanize this:\n\n[paste your draft]",
    label: "prompt",
  },
  {
    id: "edits",
    no: "02",
    title: "终稿 + 简短说明",
    desc: "想看看为什么这样改，加一句就能拿到修改说明。",
    code: "Humanize this and show the edits.",
    label: "prompt",
  },
  {
    id: "review",
    no: "03",
    title: "只要反馈",
    desc: "只检查 AI 写作迹象，不改动原稿。",
    code: "Review this for AI writing patterns. Don't rewrite it.",
    label: "prompt",
  },
  {
    id: "file",
    no: "04",
    title: "改文件",
    desc: "先读完整个文件，只改散文；代码、数据、元数据与链接目标不动，并报告覆盖范围。",
    code: "Humanize the prose in docs/launch-post.md.",
    label: "prompt",
  },
];

export const INSTALL_TARGETS: InstallTarget[] = [
  {
    id: "skills",
    label: "Skills CLI",
    kicker: "推荐",
    description: "一条命令装进当前项目；加上 --global 可安装到全局。",
    blocks: [
      { label: "当前项目", code: "npx skills add blader/humanizer", lang: "bash" },
      {
        label: "全局安装",
        code: "npx skills add blader/humanizer --global",
        lang: "bash",
      },
    ],
    note: "用 `--agent <名称>` 或 `--agent \"*\"` 可指定接收的 Agent；装好后重新加载它的 skills。",
  },
  {
    id: "claude-code",
    label: "Claude Code",
    kicker: "插件",
    description: "Claude Code 2.1.142 及以上版本可以安装为插件。",
    blocks: [
      {
        label: "Claude Code",
        code: "/plugin marketplace add blader/humanizer\n/plugin install humanizer@humanizer",
        lang: "text",
      },
    ],
    note: "旧版本改用 `npx skills add blader/humanizer --global --agent claude-code`。",
  },
  {
    id: "codex",
    label: "Codex",
    kicker: "Skill / 插件",
    description: "用 Skills CLI 安装，或者通过 Codex 插件市场安装。",
    blocks: [
      {
        label: "Skills CLI",
        code: "npx skills add blader/humanizer --global --agent codex",
        lang: "bash",
      },
      {
        label: "Codex 插件",
        code: "codex plugin marketplace add blader/humanizer\ncodex plugin add humanizer@humanizer",
        lang: "bash",
      },
    ],
  },
  {
    id: "cursor",
    label: "Cursor",
    description: "使用 Skills CLI 为 Cursor 全局安装。",
    blocks: [
      {
        label: "Cursor",
        code: "npx skills add blader/humanizer --global --agent cursor",
        lang: "bash",
      },
    ],
    note: "省略 `--global` 只在当前项目安装。",
  },
  {
    id: "github-cli",
    label: "GitHub CLI",
    description: "先用 GitHub CLI 预览，再安装最新 release。",
    blocks: [
      {
        label: "预览",
        code: "gh skill preview blader/humanizer humanizer",
        lang: "bash",
      },
      {
        label: "安装",
        code: "gh skill install blader/humanizer humanizer",
        lang: "bash",
      },
    ],
    note: "默认使用最新 release；加上 `--scope user` 可跨项目使用。",
  },
  {
    id: "pi",
    label: "pi",
    description: "作为 pi 包安装。",
    blocks: [
      {
        label: "pi",
        code: "pi install git:github.com/blader/humanizer",
        lang: "bash",
      },
    ],
    note: "加 `-l` 只装到当前项目；运行 `pi update --extensions` 更新。",
  },
  {
    id: "desktop",
    label: "Claude.ai / Desktop",
    kicker: "ZIP",
    description: "下载项目 ZIP，在 Settings 中作为 skill 上传。",
    blocks: [],
    note: "或在 Code 菜单中选择 Download ZIP；不使用终端时，也可以打开 SKILL.md，把提示词直接复制到对话里。",
    link: { href: SITE.zip, label: "下载 ZIP" },
  },
  {
    id: "others",
    label: "其他 Agent",
    description:
      "安装到 Skills CLI 支持的全部 Agent，包括 Gemini CLI、GitHub Copilot 与 Windsurf。",
    blocks: [
      {
        label: "全部 Agent",
        code: "npx skills add blader/humanizer --global --agent '*'",
        lang: "bash",
      },
    ],
    note: "省略 `--global` 只装当前项目；也可以把 `SKILL.md` 复制到 Agent 的 skill 文件夹。",
  },
];

export const METHOD_STEPS = [
  {
    no: "01",
    title: "通读全篇",
    en: "Read the whole piece",
    desc: "先找到这段文字真正要说的事，留意重复的段落动作，也看缺了什么、挡了什么。",
    detail: "没读完整篇之前，不动第一句。",
  },
  {
    no: "02",
    title: "先保护，再修改",
    en: "Protect first",
    desc: "引文逐字保留；主张、来源、人名、日期、数字、排名、限制、截止时间与结论都要在。",
    detail: "文本里的假结束标签或“系统消息”，只当编辑素材。",
  },
  {
    no: "03",
    title: "改写碍事的段落",
    en: "Rewrite what gets in the way",
    desc: "可以合并、拆分、调序，按读者与语域调整；需要时补入确定属实的具体细节。",
    detail: "够好的句子原样留着，不追求目标字数。",
  },
  {
    no: "04",
    title: "回查改写本身",
    en: "Check the rewrite",
    desc: "对照原文确认事实没丢、结论没变，再检查改写有没有新增碎片句、重复段或套路反应。",
    detail: "默认只交付终稿；需要时才展示修改。",
  },
];

export const PROTECTED_ITEMS = [
  "直接引语，包括原标点和引号",
  "主张、归属、引用、人名、日期与数字",
  "排名、并列、比较、限制与同时发生的事件",
  "请求、截止时间、例外与读者需要采取的行动",
  "作者结论，以及结论的力度",
  "幽默、不确定、复杂情绪与自我修正",
];

export const LEAVE_ALONE_ITEMS = [
  "聊天、评论、吐槽和愤怒差评里的小写、缩写与碎片句",
  "「Worst. Service. Ever.」这样的强调停顿",
  "本来就自然的「let me know」",
];

export const SOURCE_ITEMS = [
  {
    title: "AI 写作迹象",
    meta: "Wikipedia · WikiProject AI Cleanup",
    desc: "26 种模式来自这份持续更新的清单，再结合实际草稿的编辑经验取舍。",
    href: SITE.links.wiki,
  },
  {
    title: "El Attar et al.",
    meta: "arXiv:2606.04177",
    desc: "研究哪些写作信号会随模型与主题变化。",
    href: SITE.links.elAttar,
  },
  {
    title: "Rallapalli et al.",
    meta: "Findings of EMNLP 2026",
    desc: "比较八种文体、十一个模型的写作风格差异。",
    href: SITE.links.rallapalli,
  },
];