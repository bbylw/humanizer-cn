import { useState } from "react";
import { EXAMPLE_BEFORE, EXAMPLE_AFTER } from "../content/example";
import { Reveal } from "./motion";
import { SectionTitle, Prose } from "./Section";

type View = "before" | "after";

export default function Example() {
  const [view, setView] = useState<View>("before");
  const paras = view === "before" ? EXAMPLE_BEFORE : EXAMPLE_AFTER;

  return (
    <section className="mx-auto max-w-[980px] px-4 sm:px-6">
      <SectionTitle id="example">完整示例</SectionTitle>
      <Prose className="mt-5">
        <p className="text-[0.97rem] leading-[1.95] text-ink-muted">
          同一段里斯本游记，两种笔迹。切换查看改写前后——差异恰恰是
          Humanizer 要做的事：删掉推销腔、破折号与套路金句，留下具体的事实、真实的感受与作者的口吻。
        </p>
        <p className="mt-3 text-[0.9rem] italic leading-[1.9] text-ink-faint">
          月份、街区等细节须由作者提供。若缺失，Humanizer 会询问，而非自行编造。
        </p>
      </Prose>

      <Reveal className="mx-auto mt-8 max-w-[820px]">
        <div className="inline-flex border border-rule bg-raised p-1">
          <button
            type="button"
            onClick={() => setView("before")}
            aria-pressed={view === "before"}
            className={`h-9 px-4 font-serif text-[0.88rem] transition-colors duration-200 ${
              view === "before"
                ? "bg-ink text-paper"
                : "text-ink-muted hover:text-cinnabar"
            }`}
          >
            改写前 · AI 腔
          </button>
          <button
            type="button"
            onClick={() => setView("after")}
            aria-pressed={view === "after"}
            className={`h-9 px-4 font-serif text-[0.88rem] transition-colors duration-200 ${
              view === "after"
                ? "bg-cinnabar text-raised"
                : "text-ink-muted hover:text-cinnabar"
            }`}
          >
            改写后 · 人话
          </button>
        </div>

        <article
          key={view}
          className="prose-doc mt-5 border-l-2 border-cinnabar bg-raised px-6 py-6 shadow-[var(--shadow-card)] md:px-8"
        >
          {paras.map((text, i) => (
            <p
              key={i}
              className={`font-serif text-[0.98rem] leading-[2.05] ${
                view === "before" ? "text-ink-muted" : "text-ink"
              } ${i > 0 ? "mt-4" : ""}`}
            >
              {text}
            </p>
          ))}
        </article>
      </Reveal>
    </section>
  );
}
