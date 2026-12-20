import {
  FULL_EXAMPLE_AFTER,
  FULL_EXAMPLE_BEFORE,
  FULL_EXAMPLE_PROMPT,
} from "../content/examples";
import { useCopy } from "../lib/useCopy";
import CodeBlock from "./CodeBlock";
import { CheckIcon, CopyIcon } from "./Icons";
import { Reveal } from "./Motion";
import { SectionHead } from "./Section";

const TAKEAWAYS = [
  { no: "01", title: "删掉空泛道歉", text: "「非常抱歉给您带来不便」没有告诉读者发生了什么。" },
  { no: "02", title: "直说仓储延误", text: "保留原因与日期：仓储延误，周五到件改为周一。" },
  { no: "03", title: "把行动写清楚", text: "明天中午前回复即可全额退款，读者知道下一步怎么做。" },
];

export default function Example() {
  const [copied, { copy }] = useCopy(FULL_EXAMPLE_PROMPT);

  return (
    <section
      id="example"
      className="section section--paper example"
      aria-labelledby="example-title"
    >
      <div className="container">
        <SectionHead
          id="example"
          no="05"
          eyebrow="Full example"
          title="一封延迟发货的邮件。"
          lede="项目 README 里的完整示例：同一件事，从客套模板改成能直接解决问题的回信。"
        />

        <div className="example-grid">
          <Reveal className="example-col">
            <article className="example-sheet example-sheet--before">
              <header className="example-sheet-head">
                <div>
                  <p className="example-sheet-tag">BEFORE</p>
                  <h3>原稿</h3>
                </div>
                <ul className="example-tags" aria-label="原稿特点">
                  <li>客服模板</li>
                  <li>冗长道歉</li>
                  <li>免责套话</li>
                </ul>
              </header>
              <div className="example-sheet-body" lang="en">
                {FULL_EXAMPLE_BEFORE.map((segments, index) => (
                  <p key={index}>
                    {segments.map((segment, segmentIndex) =>
                      segment.del ? (
                        <del key={segmentIndex} className="example-del">
                          {segment.t}
                        </del>
                      ) : (
                        <span key={segmentIndex}>{segment.t}</span>
                      ),
                    )}
                  </p>
                ))}
              </div>
              <footer className="example-sheet-foot">
                红线划掉的是客套与免责套话；日期与退款条件仍留在正文里。
              </footer>
            </article>
            <div className="example-connector" aria-hidden>
              <span />
            </div>
          </Reveal>

          <Reveal className="example-col" delay={0.08}>
            <article className="example-sheet example-sheet--after">
              <header className="example-sheet-head">
                <div>
                  <p className="example-sheet-tag example-sheet-tag--after">
                    AFTER
                  </p>
                  <h3>修订稿</h3>
                </div>
                <ul className="example-tags example-tags--after" aria-label="修订稿特点">
                  <li>3 句</li>
                  <li>事实完整</li>
                  <li>可直接行动</li>
                </ul>
              </header>
              <div className="example-sheet-body" lang="en">
                {FULL_EXAMPLE_AFTER.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <footer className="example-sheet-foot example-sheet-foot--after">
                <CheckIcon size={15} />
                保留了仓储延误、周五改周一、明天中午前回复与全额退款。
              </footer>
            </article>
          </Reveal>
        </div>

        <div className="example-takeaways">
          {TAKEAWAYS.map((item) => (
            <div key={item.no} className="example-takeaway">
              <span className="example-takeaway-no">{item.no}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="example-prompt">
          <div className="example-prompt-head">
            <div>
              <p className="card-kicker">Try it</p>
              <h3>把这段原稿交给你的 Agent</h3>
            </div>
            <button
              type="button"
              onClick={() => void copy()}
              className="btn btn-red"
            >
              {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
              {copied ? "已复制完整提示词" : "复制完整提示词"}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "完整提示词已复制到剪贴板" : ""}
            </span>
          </div>
          <CodeBlock code={FULL_EXAMPLE_PROMPT} lang="text" label="prompt · Humanize this" />
        </div>
      </div>
    </section>
  );
}