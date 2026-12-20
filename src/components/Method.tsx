import {
  LEAVE_ALONE_ITEMS,
  METHOD_STEPS,
  PROTECTED_ITEMS,
} from "../content/site";
import { CheckIcon } from "./Icons";
import { SectionHead } from "./Section";

export default function Method() {
  return (
    <section
      id="method"
      className="section section--paper2 method"
      aria-labelledby="method-title"
    >
      <div className="container">
        <SectionHead
          id="method"
          no="04"
          eyebrow="How it works"
          title="像编辑一样，过一遍稿子。"
          lede="读完整篇再动笔，先保护事实与声音，再改真正碍事的地方。Humanizer 不设定目标字数，除非作者或格式另有要求。"
        />

        <ol className="method-steps">
          {METHOD_STEPS.map((step) => (
            <li key={step.no} className="method-step">
              <div className="method-step-top">
                <span className="method-step-no">{step.no}</span>
                <span className="method-step-en">{step.en}</span>
              </div>
              <h3>{step.title}</h3>
              <p className="method-step-desc">{step.desc}</p>
              <p className="method-step-detail">{step.detail}</p>
            </li>
          ))}
        </ol>

        <div className="method-ledger">
          <article className="ledger-card ledger-card--protect">
            <p className="card-kicker">Protect first</p>
            <h3>这些内容优先保护</h3>
            <p className="ledger-sub">
              它们高于每一条模式。引文逐字复制，事实与结论不能因为改风格而丢失。
            </p>
            <ul>
              {PROTECTED_ITEMS.map((item) => (
                <li key={item}>
                  <span className="ledger-check" aria-hidden>
                    <CheckIcon size={14} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="ledger-card ledger-card--leave">
            <p className="card-kicker">Leave it alone</p>
            <h3>这些文字默认不改</h3>
            <p className="ledger-sub">
              非正式写作保留小写、缩写、碎片句和重话；除非同时出现两个不相关问题，或混入聊天机器人残留（#22）。
            </p>
            <ul>
              {LEAVE_ALONE_ITEMS.map((item) => (
                <li key={item}>
                  <span className="ledger-dash" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <blockquote className="leave-quote">
              「如果草稿已经成立，就别动它。」
            </blockquote>
          </article>
        </div>
      </div>
    </section>
  );
}