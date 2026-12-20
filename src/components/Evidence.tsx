import { SITE, SOURCE_ITEMS } from "../content/site";
import { CheckIcon } from "./Icons";
import { SectionHead } from "./Section";

export default function Evidence() {
  return (
    <section
      id="evidence"
      className="section section--paper evidence"
      aria-labelledby="evidence-title"
    >
      <div className="container">
        <SectionHead
          id="evidence"
          no="07"
          eyebrow="Evidence & sources"
          title="证据、边界与来源。"
          lede="把话说清楚：它能做什么、不能做什么，以及模式清单从哪里来。"
        />

        <div className="evidence-grid">
          <article className="evidence-card">
            <p className="card-kicker">Evidence & limits</p>
            <h3>盲测结果不错，但边界要讲清楚。</h3>
            <div className="evidence-stat-row">
              <p className="evidence-stat" aria-label="16 组中 16 组">
                16<span>/16</span>
              </p>
              <p className="evidence-stat-copy">
                在一场
                <a
                  href={SITE.comparisonIssue}
                  target="_blank"
                  rel="noreferrer"
                >
                  社区盲测
                </a>
                中，AI 评委在 16 组对照里全部更偏好 Humanizer
                的改写，而不是原稿。
              </p>
            </div>
            <ul className="evidence-caveats">
              <li>
                <span className="caveat-mark" aria-hidden>
                  !
                </span>
                <span>所有评委都来自同一个模型家族，结果不代表人类读者。</span>
              </li>
              <li>
                <span className="caveat-mark" aria-hidden>
                  !
                </span>
                <span>AI 检测器仍然标记了大多数改写结果。</span>
              </li>
            </ul>
            <div className="evidence-clear">
              <span className="evidence-clear-icon" aria-hidden>
                <CheckIcon size={16} />
              </span>
              <p>
                Humanizer 修改英文散文，面向人类读者。它不是用来绕过 AI
                检测器的工具。
              </p>
            </div>
          </article>

          <div className="source-list">
            <p className="card-kicker">Sources</p>
            <h3 className="source-heading">清单与研究的出处</h3>
            {SOURCE_ITEMS.map((source) => (
              <a
                key={source.title}
                href={source.href}
                target="_blank"
                rel="noreferrer"
                className="source-card"
              >
                <span className="source-meta">{source.meta}</span>
                <span className="source-title">{source.title}</span>
                <span className="source-desc">{source.desc}</span>
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}