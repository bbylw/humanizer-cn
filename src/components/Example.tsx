import { EXAMPLE_BEFORE, EXAMPLE_AFTER } from "../content/example";
import { Reveal } from "./motion";
import { SectionHead } from "./Section";

export default function Example() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-28 sm:px-6">
      <SectionHead id="example">完整示例</SectionHead>
      <p className="mt-4 max-w-[60ch] font-serif text-[1.02rem] leading-[1.9] text-ink-muted">
        同一段里斯本游记，左右两版。红笔划掉的是推销腔、套路金句与空洞强调；留下的版本有具体的月份、真实的抱怨和作者自己的口吻。
      </p>
      <p className="mt-2 max-w-[60ch] font-serif text-[0.9rem] italic leading-[1.8] text-ink-faint">
        月份、街区等细节须由作者提供。若缺失，Humanizer 会询问，而非自行编造。
      </p>

      <Reveal className="mt-10">
        <img
          src="/lisbon.jpg"
          alt="里斯本阿尔法玛的窄街与 28 路电车"
          className="h-[300px] w-full border border-rule object-cover md:h-[420px]"
          loading="lazy"
        />
      </Reveal>

      <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
        <div>
          <p className="font-mono text-2xs uppercase tracking-[0.18em] text-ink-faint">
            改写前
          </p>
          <article className="mt-3 border border-rule bg-surface p-6 font-serif text-[0.95rem] leading-[2] text-ink-muted shadow-[var(--shadow-sheet)] md:p-7">
            {EXAMPLE_BEFORE.map((segs, i) => (
              <p key={i} className={i > 0 ? "mt-4" : ""}>
                {segs.map((s, j) =>
                  s.del ? (
                    <span key={j} className="redpen-del">
                      {s.t}
                    </span>
                  ) : (
                    s.t
                  ),
                )}
              </p>
            ))}
          </article>
        </div>

        <div>
          <p className="font-mono text-2xs uppercase tracking-[0.18em] text-redpen">
            改写后
          </p>
          <article className="mt-3 border-t-[3px] border-redpen bg-surface p-6 font-serif text-[0.95rem] leading-[2] text-ink shadow-[var(--shadow-sheet)] md:p-7">
            {EXAMPLE_AFTER.map((text, i) => (
              <p key={i} className={i > 0 ? "mt-4" : ""}>
                {text}
              </p>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}
