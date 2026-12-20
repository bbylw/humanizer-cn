import { USAGE_ITEMS } from "../content/site";
import { Reveal } from "./Motion";
import { SectionHead } from "./Section";

export default function Usage() {
  return (
    <section
      id="usage"
      className="section section--paper2 usage"
      aria-labelledby="usage-title"
    >
      <div className="container">
        <SectionHead
          id="usage"
          no="06"
          eyebrow="Usage"
          title={
            <>
              四种说法，
              <br className="br-wide" />
              随你挑一种。
            </>
          }
          lede="粘贴文字时默认只给终稿；想学怎么改，可以让它展示修改，或只做评审。在支持快捷键的客户端里，也可以直接输入 /humanizer。"
        />

        <div className="usage-grid">
          {USAGE_ITEMS.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05} className="usage-card">
              <div className="usage-card-head">
                <span className="usage-card-no">{item.no}</span>
                <h3>{item.title}</h3>
              </div>
              <p className="usage-card-desc">{item.desc}</p>
              <pre className="usage-code" tabIndex={0} aria-label={`${item.title} 提示词`}>
                <code lang="en">{item.code}</code>
              </pre>
            </Reveal>
          ))}
        </div>

        <div className="usage-warning" role="note">
          <span className="usage-warning-mark" aria-hidden>
            !
          </span>
          <div>
            <p className="usage-warning-title">发布前，核对新增的细节。</p>
            <p>
              Humanizer
              可能补入你原稿里没有、但确定属实的具体事实。发布前请检查这些新细节；需要严格校订，就明确要求它只用你提供的事实。
            </p>
          </div>
        </div>

        <p className="usage-footnote">
          文件模式会先读完整个文件，只改散文；代码、数据、metadata 与链接目标保持原样，并报告覆盖了哪些段落。
        </p>
      </div>
    </section>
  );
}