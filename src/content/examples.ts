export type ChangeExample = {
  id: string;
  label: string;
  short: string;
  before: string;
  after: string;
  note: string;
};

export const HERO_DRAFT =
  "We're excited to announce Undo Send. It's not just a 10-second delay — it's a smarter way to catch typos or missing attachments. Send with confidence.";

export const HERO_REWRITE =
  "We added Undo Send. You have 10 seconds after hitting send to pull an email back if you spot a typo or forget an attachment.";

export const HERO_NOTES = [
  { no: "#4", text: "删掉开场铺垫，直接说加了什么" },
  { no: "#1", text: "拆掉 not just … it's 的对仗" },
  { no: "#2", text: "删掉一句话收尾的 Send with confidence." },
];

export const WHAT_CHANGES: ChangeExample[] = [
  {
    id: "refund",
    label: "退款通知",
    short: "公文腔变成人话",
    before:
      "An erroneous duplicate charge was refunded today. Processing may take three business days.",
    after:
      "Sorry we charged you twice. We refunded the extra charge today, though it may take three business days to show up.",
    note: "把公文腔换成对用户说的话，事实一项没少：重复扣款、今天退款、最多三个工作日到账。",
  },
  {
    id: "shift",
    label: "请人代班",
    short: "少一点客套，多一点真心",
    before:
      "I truly appreciate your invaluable assistance in covering my Saturday on-call shift. Your flexibility made a huge difference.",
    after:
      "Thanks for covering my Saturday on-call shift. That helped a lot.",
    note: "删掉夸张的形容词，直接说谢谢与对方帮了什么忙。",
  },
  {
    id: "offline",
    label: "离线编辑",
    short: "把推销腔改回功能说明",
    before:
      "Offline access is a game changer, empowering you to stay productive wherever life takes you. Your changes sync automatically on reconnection.",
    after:
      "You can now edit documents offline, and your changes sync when you reconnect.",
    note: "不说「改变游戏规则」，只写用户能做什么、重新联网会发生什么。",
  },
  {
    id: "formula",
    label: "表格公式",
    short: "术语要说清楚，而不是堆术语",
    before:
      "Absolute cell references remain invariant when formulas are copied.",
    after:
      "When you copy a formula, an absolute reference like `$A$1` still points to cell A1.",
    note: "把抽象定义换成一个读者能照着试的例子，含义完全不变。",
  },
  {
    id: "q3",
    label: "周报开场",
    short: "删掉助手残留，直接给信息",
    before:
      "Great question! I'd be happy to help. The Q3 metrics are finalized and ready for review. Let me know if you'd like me to dive deeper!",
    after: "The Q3 metrics are finalized and ready for review.",
    note: "删掉助手式开场和主动提议，只留对方真正需要的那句话。",
  },
];

export const LEAVE_ALONE_QUOTE =
  "I liked the prototype, though the onboarding still feels a little clunky.";

export const VOICE_DRAFT =
  "We regret to inform you that the outdoor wedding ceremony will take place indoors due to heavy rain. The original start time of 4 pm remains unchanged.";

export const VOICE_SAMPLES = [
  {
    id: "coworker",
    label: "同事口吻",
    hint: "短句、直接、说清行动",
    sample:
      "We're meeting at 3 instead of 2. Same conference room, bring your laptop.",
    output:
      "Heavy rain today, so we're moving the ceremony indoors. Still starts at 4 pm.",
  },
  {
    id: "text",
    label: "随手短信",
    hint: "全小写、省略、没有客套",
    sample:
      "running about 10 min behind, grab a table without me if you get there first",
    output:
      "heavy rain forced us indoors for the ceremony, still starting at 4 pm",
  },
  {
    id: "friend",
    label: "热情朋友",
    hint: "语气热络，先顾到人",
    sample:
      "So glad you made it in safely! Text me when you're settled and we'll grab dinner.",
    output:
      "With all this rain, we're moving the ceremony indoors. Still starts at 4 pm, and we're so glad you're here!",
  },
];

export const REGISTER_EXAMPLES = [
  {
    id: "release",
    label: "发布说明",
    reader: "给读更新记录的人",
    text: "Exporting a 2 GB file now takes 11 minutes, down from 14.",
    note: "只需要结果与数字。",
  },
  {
    id: "blog",
    label: "博客文章",
    reader: "给正在等导出的人",
    text: "Getting a 2 GB export down from 14 minutes to 11 sounds small on paper, until you're the one staring at the progress bar before a client call.",
    note: "同一个事实，可以保留等待进度条时的那点烦躁。",
  },
];

export type FullSegment = { t: string; del?: boolean };

export const FULL_EXAMPLE_BEFORE: FullSegment[][] = [
  [
    {
      t: "We understand how important timely delivery is to you, and we sincerely apologize for any inconvenience this may have caused.",
      del: true,
    },
    {
      t: " Due to an unexpected delay at our warehouse, your order, originally scheduled to arrive on Friday, will now arrive on Monday.",
    },
  ],
  [
    { t: "Your satisfaction is our top priority.", del: true },
    { t: " If the updated delivery date no longer meets your needs, " },
    {
      t: "please don't hesitate to reach out to us by replying to this email by noon tomorrow to request a full refund.",
      del: true,
    },
  ],
];

export const FULL_EXAMPLE_AFTER = [
  "Sorry your order is running late. It got held up at our warehouse and will arrive Monday instead of Friday.",
  "If Monday is too late, reply by noon tomorrow and we'll refund it in full.",
];

export const FULL_EXAMPLE_PROMPT = `Humanize this:

We understand how important timely delivery is to you, and we sincerely apologize for any inconvenience this may have caused. Due to an unexpected delay at our warehouse, your order, originally scheduled to arrive on Friday, will now arrive on Monday.

Your satisfaction is our top priority. If the updated delivery date no longer meets your needs, please don't hesitate to reach out to us by replying to this email by noon tomorrow to request a full refund.`;