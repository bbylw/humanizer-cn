import { P, Sub, Ul } from "../content/kit";
import { Code } from "../content/kit";
import { Reveal } from "./motion";
import { SectionTitle, Prose } from "./Section";

const FLOW = ["不限结构的初稿改写", "对照模式与原文主张核查", "重写仍不自然的部分"];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-[980px] px-4 sm:px-6">
      <SectionTitle id="how">工作原理</SectionTitle>
      <Prose className="mt-5">
        <P>
          Humanizer 使用了维基百科
          <a
            href="https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing"
            target="_blank"
            rel="noreferrer"
          >
            「AI 写作迹象」
          </a>
          （由 WikiProject AI Cleanup 维护）中的 35 种模式。它先做一次不限结构的初稿改写，再对照这些模式与原文主张进行核查，最后重写仍然不够自然的部分。
        </P>

        <blockquote className="pull-quote">
          LLM 用统计算法来预测下一个该出现的内容。其结果往往倾向于适用于最广泛情形的、统计上最可能的结果。
        </blockquote>

        <Reveal className="mt-8 grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
          {FLOW.map((step, i) => (
            <div key={step} className="contents">
              <div className="border border-rule bg-raised px-4 py-3 text-center font-serif text-[0.92rem] leading-[1.7] text-ink shadow-[var(--shadow-card)]">
                {step}
              </div>
              {i < FLOW.length - 1 && (
                <span
                  aria-hidden
                  className="hidden select-none font-display text-[1.3rem] font-black text-cinnabar sm:block"
                >
                  →
                </span>
              )}
            </div>
          ))}
        </Reveal>

        <Sub>它不会编造内容</Sub>
        <P>
          人名、数字、日期、引文、引用或其他事实细节，都必须来自原文或作者本人。对于个人化写作，Humanizer
          会保留作者原有的风格；技术与参考资料则保持中立、平实。如果你提供了一段写作样本，Humanizer
          会优先遵循该样本，而非默认的风格规则。
        </P>

        <Sub>你会看到什么</Sub>
        <Ul
          items={[
            <>粘贴文字时，先展示改写过程，再给出最终版本：初稿、以及对任何仍显生硬之处的简短点评。</>,
            <>处理文件时，只改散文部分——代码、数据、frontmatter 与链接目标一律不动。</>,
          ]}
        />
      </Prose>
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

export function Usage() {
  return (
    <section className="mx-auto max-w-[980px] px-4 sm:px-6">
      <SectionTitle id="usage">用法</SectionTitle>
      <Prose className="mt-5">
        <P>直接调用该 skill：</P>
        <Code code={CMD_SLASH} lang="text" label="slash command" />
        <P>或者用自然语言提问：</P>
        <Code code={CMD_NATURAL} lang="text" label="prompt" />
        <P>要改写某个文件，把它的路径告诉 Humanizer：</P>
        <Code code={CMD_FILE} lang="text" label="prompt" />

        <Sub>匹配你的口吻</Sub>
        <P>
          如果你想让改写更贴近你自己，可以附上一段样本。Humanizer
          会模仿样本中的节奏、用词、标点以及刻意的个人特色。
        </P>
        <Code code={CMD_SAMPLE} lang="text" label="tone matching" />
      </Prose>
    </section>
  );
}

const CMD_INSTALL = "npx skills add blader/humanizer --global";

const CMD_PLUGIN = `/plugin marketplace add blader/humanizer
/plugin install humanizer@humanizer`;

export function Install() {
  return (
    <section className="mx-auto max-w-[980px] px-4 sm:px-6">
      <SectionTitle id="install">安装</SectionTitle>
      <Prose className="mt-5">
        <P>用 Skills CLI 安装 Humanizer：</P>
        <Code code={CMD_INSTALL} lang="bash" label="shell" />
        <P>
          去掉 <code>--global</code> 则只在当前项目安装。加上{" "}
          <code>--agent &lt;名称&gt;</code> 或 <code>--agent "*"</code>{" "}
          可选择让哪些 Agent 接收它，然后重新加载它们的 skills。
        </P>
        <P>Claude Code 2.1.142 及以上版本可改为安装插件：</P>
        <Code code={CMD_PLUGIN} lang="text" label="claude code" />
        <P>
          插件命令为 <code>/humanizer:humanizer</code>。
        </P>
        <P>
          在 Claude Desktop 中，将仓库下载为 ZIP 并作为 skill 上传。手动安装时，把{" "}
          <a
            href="https://github.com/blader/humanizer/blob/main/SKILL.md"
            target="_blank"
            rel="noreferrer"
          >
            SKILL.md
          </a>{" "}
          复制到 Agent 的 skill 文件夹中。
        </P>
      </Prose>
    </section>
  );
}
