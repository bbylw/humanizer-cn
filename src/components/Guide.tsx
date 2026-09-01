import { Lead, Sub, Ul, Code } from "../content/kit";
import { Reveal } from "./motion";
import { SectionHead } from "./Section";

const PASSES = [
  {
    name: "初稿重写",
    desc: "先不限结构，把整段按人的语感重写一遍。",
  },
  {
    name: "对照核查",
    desc: "逐条对照 35 种模式与原文主张，确认没有编造，也没有改意。",
  },
  {
    name: "终稿修订",
    desc: "把仍然生硬的句子再改一次，直到读起来自然为止。",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-24 sm:px-6">
      <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-12">
        <Reveal className="order-first min-w-0 lg:col-span-5">
          <img
            src="/redpen.jpg"
            alt="红笔在打印稿上划除陈词并批注：Remove cliché, be more specific"
            className="aspect-[3/2] w-full border border-rule object-cover shadow-[var(--shadow-sheet)]"
            loading="lazy"
          />
        </Reveal>

        <div className="min-w-0 lg:col-span-7">
          <SectionHead id="how">它是怎么改的</SectionHead>
          <Lead>
            Humanizer 使用维基百科「AI
            写作迹象」清单里的模式（由 WikiProject AI Cleanup
            维护）。它像编辑一样过三遍稿子，只动表达，不动事实。
          </Lead>

          <div className="mt-8 max-w-[62ch]">
            {PASSES.map((p, i) => (
              <Reveal
                key={p.name}
                delay={i * 0.06}
                className="flex gap-5 border-t border-rule-soft py-5 first:border-t-0 first:pt-0"
              >
                <span className="w-24 shrink-0 pt-[3px] font-display text-[0.98rem] font-bold text-redpen">
                  {p.name}
                </span>
                <span className="font-serif text-[0.98rem] leading-[1.9] text-ink">
                  {p.desc}
                </span>
              </Reveal>
            ))}
          </div>

          <blockquote className="pull-quote">
            LLM 用统计算法来预测下一个该出现的内容。其结果往往倾向于适用于最广泛情形的、统计上最可能的结果。
          </blockquote>
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-[1200px] border-t border-rule pt-12">
        <div className="grid gap-x-14 gap-y-2 md:grid-cols-2">
          <div>
            <Sub>它不编造内容</Sub>
            <Ul
              items={[
                <>
                  人名、数字、日期、引文与其他事实细节，必须来自原文或作者本人。缺了就问，不猜。
                </>,
                <>
                  个人化写作保留作者原有风格；技术与参考资料保持中立、平实。
                </>,
              ]}
            />
          </div>
          <div>
            <Sub>它怎么对待你的稿子</Sub>
            <Ul
              items={[
                <>
                  粘贴文字时，先展示改写过程再给终稿：初稿、以及对仍显生硬之处的简短点评。
                </>,
                <>
                  处理文件时只改散文，代码、数据、frontmatter 与链接目标一律不动。
                </>,
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const CMD_SLASH = `/humanizer

[在此粘贴你的文本]`;

const CMD_NATURAL = "请把这段文字人性化：[你的文本]";

const CMD_FILE = "Humanize the prose in docs/launch-post.md";

const CMD_SAMPLE = `/humanizer

以下是我用于口吻匹配的写作样本：
[粘贴你自己的 2-3 段文字]

现在请人性化这段文字：
[粘贴需要改写的 AI 文本]`;

const USAGE_ITEMS = [
  {
    name: "斜杠命令",
    desc: "在支持 skills 的 Agent 里直接调用。",
    code: CMD_SLASH,
    label: "slash command",
  },
  {
    name: "自然语言",
    desc: "不记得命令也没关系，说人话就行。",
    code: CMD_NATURAL,
    label: "prompt",
  },
  {
    name: "改写文件",
    desc: "给出路径，它只动散文部分。",
    code: CMD_FILE,
    label: "prompt",
  },
  {
    name: "匹配口吻",
    desc: "附上一段你自己的文字，它模仿你的节奏、用词、标点与刻意的个人特色，优先于默认规则。",
    code: CMD_SAMPLE,
    label: "tone matching",
  },
];

export function Usage() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-28 sm:px-6">
      <div className="grid gap-x-14 gap-y-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <SectionHead id="usage">用法</SectionHead>
            <Lead>
              四种叫法，随你挑一种。改写完它会先展示过程，再给终稿。
            </Lead>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-8">
          {USAGE_ITEMS.map((item, i) => (
            <Reveal
              key={item.name}
              delay={i * 0.04}
              className="border-t border-rule-soft py-8 first:border-t-0 first:pt-0"
            >
              <h3 className="font-display text-[1.05rem] font-bold text-ink-strong">
                {item.name}
              </h3>
              <p className="mt-1 max-w-[56ch] font-serif text-[0.95rem] leading-[1.85] text-ink-muted">
                {item.desc}
              </p>
              <Code code={item.code} lang="text" label={item.label} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const CMD_INSTALL = "npx skills add blader/humanizer --global";

const CMD_PLUGIN = `/plugin marketplace add blader/humanizer
/plugin install humanizer@humanizer`;

export function Install() {
  return (
    <section className="border-y border-rule bg-surface">
      <div className="mx-auto max-w-[820px] px-4 py-24 sm:px-6">
        <SectionHead id="install" className="text-center">
          安装
        </SectionHead>
        <p className="mx-auto mt-4 max-w-[52ch] text-center font-serif text-[1.02rem] leading-[1.9] text-ink-muted">
          一条命令装到全局，所有支持 skills 的 Agent 都能调用。
        </p>
        <div className="mt-8">
          <Code code={CMD_INSTALL} lang="bash" label="shell" />
        </div>
        <div className="prose-doc mt-8 font-serif text-[0.97rem] leading-[1.95] text-ink">
          <p>
            去掉 <code>--global</code> 则只在当前项目安装。加上{" "}
            <code>--agent &lt;名称&gt;</code> 或 <code>--agent "*"</code>{" "}
            可选择让哪些 Agent 接收它，然后重新加载它们的 skills。
          </p>
          <p className="mt-4">Claude Code 2.1.142 及以上版本可改为安装插件：</p>
          <Code code={CMD_PLUGIN} lang="text" label="claude code" />
          <p>
            插件命令为 <code>/humanizer:humanizer</code>。在 Claude Desktop
            中，将仓库下载为 ZIP 并作为 skill 上传。手动安装时，把{" "}
            <a
              href="https://github.com/blader/humanizer/blob/main/SKILL.md"
              target="_blank"
              rel="noreferrer"
            >
              SKILL.md
            </a>{" "}
            复制到 Agent 的 skill 文件夹中。
          </p>
        </div>
      </div>
    </section>
  );
}
