# Humanizer

[![GitHub stars](https://img.shields.io/github/stars/blader/humanizer?style=flat)](https://github.com/blader/humanizer/stargazers) [![skills.sh installs](https://skills.sh/b/blader/humanizer)](https://skills.sh/blader/humanizer)

一个 Agent skill：把充满 AI 腔调的英文散文改写成像你自己写的一样。

```bash
npx skills add blader/humanizer
```

[Claude Code](#claude-code) · [Codex](#codex) · [Cursor](#cursor) · [Claude.ai 与 Claude Desktop](#claudeai-与-claude-desktop) · [更多安装方式](#安装)

如果你不用终端，打开 [SKILL.md](SKILL.md)，把提示词复制进对话，再把草稿贴在下面即可。

## 试一试

安装 skill 后，把一段草稿贴给你的 Agent：

```text
Humanize this:

We're excited to announce Undo Send. It's not just a 10-second delay — it's
a smarter way to catch typos or missing attachments. Send with confidence.
```

## 会改什么

Humanizer 删掉填充词，并把语气调成写给眼前这个读者看的样子。

| 原稿 | 改写 |
|---|---|
| An erroneous duplicate charge was refunded today. Processing may take three business days. | Sorry we charged you twice. We refunded the extra charge today, though it may take three business days to show up. |
| I truly appreciate your invaluable assistance in covering my Saturday on-call shift. Your flexibility made a huge difference. | Thanks for covering my Saturday on-call shift. That helped a lot. |
| Offline access is a game changer, empowering you to stay productive wherever life takes you. Your changes sync automatically on reconnection. | You can now edit documents offline, and your changes sync when you reconnect. |
| Absolute cell references remain invariant when formulas are copied. | When you copy a formula, an absolute reference like `$A$1` still points to cell A1. |
| Great question! I'd be happy to help. The Q3 metrics are finalized and ready for review. Let me know if you'd like me to dive deeper! | The Q3 metrics are finalized and ready for review. |

如果草稿本来就成立，Humanizer 会原样保留：

> I liked the prototype, though the onboarding still feels a little clunky.

Humanizer 会检查 [26 种写作模式](#26-种模式)，它们来自维基百科的[「AI 写作迹象」](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)以及真实草稿的编辑经验。

## 匹配你的口吻

假设你需要发短信通知婚礼宾客：暴雨把仪式挪进了室内，而你的草稿读起来像场馆公告：

> We regret to inform you that the outdoor wedding ceremony will take place indoors due to heavy rain. The original start time of 4 pm remains unchanged.

给一段写作样本，Humanizer 就会把同一条消息调成你的写法：

| 写作样本 | 发给宾客的短信 |
|---|---|
| We're meeting at 3 instead of 2. Same conference room, bring your laptop. | Heavy rain today, so we're moving the ceremony indoors. Still starts at 4 pm. |
| running about 10 min behind, grab a table without me if you get there first | heavy rain forced us indoors for the ceremony, still starting at 4 pm |
| So glad you made it in safely! Text me when you're settled and we'll grab dinner. | With all this rain, we're moving the ceremony indoors. Still starting at 4 pm, and we're so glad you're here! |

把你自己写的两三段同类型文字贴在下面：

```text
Humanize this in my voice.

Writing sample:
[paste something you wrote]

Draft:
[paste the text to edit]
```

样本只用来学习风格，事实仍然取自你的草稿。

## 用法

| 你想要什么 | 怎么跟它说 |
|---|---|
| 只要改写结果 | `Humanize this:` 后接文本 |
| 改写结果加简短说明 | `Humanize this and show the edits.` |
| 只要反馈，不要改写 | `Review this for AI writing patterns. Don't rewrite it.` |
| 改某个文件 | `Humanize the prose in docs/launch-post.md.` |

在支持 skill 快捷命令的客户端里，也可以直接输入 `/humanizer`。处理文件时，Humanizer 会先读完整个文件，只改散文；代码、数据、元数据与链接目标保持原样，并报告覆盖了哪些部分。

Humanizer 可能补入你原稿里没有、但确定属实的具体事实，所以发布前请检查这些新细节。如果需要严格校订，明确要求它只使用你提供的事实。

## 安装

### Skills CLI

```bash
# 安装到当前项目
npx skills add blader/humanizer

# 安装到全局
npx skills add blader/humanizer --global
```

加上 `--agent <名称>` 或 `--agent '*'` 可以指定接收该 skill 的 Agent；装好后重新加载它们的 skills。

### Claude Code

```text
/plugin marketplace add blader/humanizer
/plugin install humanizer@humanizer
```

该插件需要 Claude Code 2.1.142 或更新版本。旧版本请改用 `npx skills add blader/humanizer --global --agent claude-code`。

### Codex

```bash
npx skills add blader/humanizer --global --agent codex
```

也可以通过 Codex 插件市场安装，而不使用独立的 skill：

```bash
codex plugin marketplace add blader/humanizer
codex plugin add humanizer@humanizer
```

### Cursor

```bash
npx skills add blader/humanizer --global --agent cursor
```

### GitHub CLI

```bash
gh skill preview blader/humanizer humanizer
gh skill install blader/humanizer humanizer
```

GitHub CLI 默认使用最新版本。加上 `--scope user` 可跨项目安装。

### pi

```bash
pi install git:github.com/blader/humanizer
```

加上 `-l` 只安装到当前项目。运行 `pi update --extensions` 更新。

### Claude.ai 与 Claude Desktop

[下载 ZIP](https://github.com/blader/humanizer/archive/refs/heads/main.zip)，或在项目页面打开 Code 菜单并选择 Download ZIP。然后在 Settings 中把它作为 skill 上传。

### 其他 Agent

```bash
npx skills add blader/humanizer --global --agent '*'
```

这会把 Humanizer 安装到 Skills CLI 支持的所有 Agent，包括 Gemini CLI、GitHub Copilot 与 Windsurf。去掉 `--global` 则只安装到当前项目。你也可以直接把 [SKILL.md](SKILL.md) 复制到 Agent 的 skill 文件夹。

## 工作原理

同一个导出速度提升，放在不同地方应该有不同的写法：

**发布说明**

> Exporting a 2 GB file now takes 11 minutes, down from 14.

**博客文章**

> Getting a 2 GB export down from 14 minutes to 11 sounds small on paper, until you're the one staring at the progress bar before a client call.

Humanizer 会先读完整篇草稿再动笔：保留带着作者声音的具体细节，改写那些笼统或生硬的段落。在给出改写之前，它会拿修订稿对照原文，确保引文、数字与结论都还在。完整规则与例外见 [SKILL.md](SKILL.md)。

## 26 种模式

这些模式按强度从高到低排列。一个词或标点很少能单独说明问题，较弱的模式只在附近出现其他迹象时才会触发。完整规则与例外见 [SKILL.md](SKILL.md)。

### A. 先铺垫，不直说

| # | 模式 | 原稿 | 改写 |
|---|---|---|---|
| 1 | **不是 X，而是 Y** | It's not just a faster build tool. It's a workflow upgrade that saves hours every week. | The new build tool runs faster and saves hours every week. |
| 2 | **一句话收尾与戏剧化碎片** | We cut cold starts in half. No hacks. No workarounds. That's the real win. | We cut cold starts in half without adding workarounds. |
| 3 | **听起来很深的格言** | Trust is the currency of remote work. At its core, it's about keeping commitments across time zones. | Remote teams depend on people keeping commitments across time zones. |
| 4 | **开口前的铺垫** | Here's what you need to know. The migration has to finish before Friday. | The migration has to finish before Friday. |
| 5 | **对着不存在的人辩论** | I'm not saying we should skip testing, but we need to ship the fix today. | We need to ship the fix today. |

### B. 按规则制造节奏

| # | 模式 | 原稿 | 改写 |
|---|---|---|---|
| 6 | **生硬的三项并列** | The workshop offers connection, collaboration, and peer feedback on drafts. | You read each other's drafts and give feedback. |
| 7 | **重复的句首** | We checked the logs. We checked the config. We restarted the worker. | We checked the logs and config, then restarted the worker. |
| 8 | **用破折号连接一切** | The rollout — delayed twice already — starts Monday — assuming QA signs off. | The rollout, already delayed twice, starts Monday if QA signs off. |
| 9 | **限定词叠罗汉** | It could potentially cost more if we go over 50 seats. | Going over 50 seats could cost more. |
| 10 | **到处都是连字符词组** | The process is well-documented. | The process is well documented. |
| 11 | **被动语态与主语缺席** | Your application was rejected by the board. A new application may be submitted in May. | The board turned down your application. You can apply again in May. |

### C. 夸大与借来的权威

| # | 模式 | 原稿 | 改写 |
|---|---|---|---|
| 12 | **被用滥的 AI 词汇** | Let's delve into the intricate pricing landscape. Plans start at $9 per seat. | Plans start at $9 per seat. |
| 13 | **夸大的意义** | Opening our Chicago office marks a pivotal moment for our Midwest customers. | We opened an office in Chicago for our Midwest customers. |
| 14 | **含糊的关联** | He was associated with Acme Corp, which he co-founded in 2021. | He co-founded Acme Corp in 2021. |
| 15 | **浅层的 -ing 短语** | Revenue grew 18% in Q3, underscoring strong execution and reflecting growing demand. | Revenue grew 18% in Q3. |
| 16 | **销售腔** | Nestled in the heart of downtown, our boutique hotel offers breathtaking skyline views and an unmatched guest experience. | The hotel is downtown and has skyline views. |
| 17 | **借来的权威** | Industry experts say long forms hurt conversion. In our test, 7 of 10 users dropped off at step three. | In our test, 7 of 10 users dropped off at step three of the form. |
| 18 | **回避 is、are 与 has** | The CLI serves as the main interface and features built-in retries. | The CLI is the main interface and has built-in retries. |

### D. 按规则做格式

| # | 模式 | 原稿 | 改写 |
|---|---|---|---|
| 19 | **装饰性加粗** | Your **link** expires in **24 hours**, and the **host** can send a new one. | Your link expires in 24 hours, and the host can send a new one. |
| 20 | **装饰性标题** | 🚀 Our Exciting Editor Launch Timeline | Editor launch schedule |
| 21 | **弯引号** | Click “Save”, then "Close". | Click "Save", then "Close". |

### E. 聊天与草稿的残留

| # | 模式 | 原稿 | 改写 |
|---|---|---|---|
| 22 | **聊天机器人残留** | Great question! The shop opens Friday. I hope this helps. | The shop opens Friday. |
| 23 | **知识边界免责声明与猜测** | Little is known about her early career, suggesting she prefers to keep a low profile. | Public sources don't cover her early career. |
| 24 | **标题在首句重复** | **Uptime** · Uptime matters. We guarantee 99.9% uptime per 30-day month. | **Uptime** · We guarantee 99.9% uptime per 30-day month (about 43 minutes of downtime). |
| 25 | **写文档本身，而不是主题** | The table below compares seasonal fares. July tickets cost twice as much as May tickets. | July tickets cost twice as much as May tickets. |

### F. 写给错误的读者

| # | 模式 | 原稿 | 改写 |
|---|---|---|---|
| 26 | **重复读者已经知道的事** | As you know, we need 99% of requests under 400 ms before launch. Across 41,228 requests, 99.4% finished under 400 ms, so we can ship today. | We can ship today: 99.4% of 41,228 requests finished under 400 ms. |

## 完整示例

<details>
<summary>一封关于延迟发货的邮件</summary>

**原稿**

> We understand how important timely delivery is to you, and we sincerely apologize for any inconvenience this may have caused. Due to an unexpected delay at our warehouse, your order, originally scheduled to arrive on Friday, will now arrive on Monday.
>
> Your satisfaction is our top priority. If the updated delivery date no longer meets your needs, please don't hesitate to reach out to us by replying to this email by noon tomorrow to request a full refund.

**改写**

> Sorry your order is running late. It got held up at our warehouse and will arrive Monday instead of Friday.
>
> If Monday is too late, reply by noon tomorrow and we'll refund it in full.

</details>

## 证据与边界

在一场[社区盲测](https://github.com/blader/humanizer/issues/229)中，AI 评委在 16 组对照里全部更偏好 Humanizer 的改写，而不是原稿；不过所有评委都来自同一个模型家族，而且 AI 检测器仍然标记了大多数改写结果。

Humanizer 修改英文散文，面向人类读者。它不是用来绕过 AI 检测器的工具。

## 来源

- 维基百科的[「AI 写作迹象」](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)，由 [WikiProject AI Cleanup](https://en.wikipedia.org/wiki/Wikipedia:WikiProject_AI_Cleanup) 维护。
- [El Attar et al.](https://arxiv.org/abs/2606.04177) 研究了哪些写作信号会随模型与主题变化。
- [Rallapalli et al.](https://aclanthology.org/2026.findings-emnlp.1375/) 比较了八种文体与十一个模型的写作风格差异。

## 版本历史

[更新日志](CHANGELOG.md)

## 许可证

[MIT](LICENSE)

---

## 关于本站

这是 Humanizer 的单页站源码，线上地址：[humanizer.ndjp.net](https://humanizer.ndjp.net)。

开发：`pnpm install` 后 `pnpm dev`；`pnpm build` 构建。推送到 `main` 后由 `.github/workflows/deploy.yml` 自动构建发布到 GitHub Pages。技术栈：pnpm · Vite 8 · React 19 · TypeScript 7 · Tailwind CSS 4 · motion · highlight.js。