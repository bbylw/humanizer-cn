import { useState } from "react";
import { RELEASES } from "../content/releases";
import { P } from "../content/kit";
import { Reveal } from "./motion";
import { SectionTitle, Prose } from "./Section";

export default function Sources() {
  const [open, setOpen] = useState(false);

  return (
    <section className="mx-auto max-w-[980px] px-4 sm:px-6">
      <SectionTitle id="history">来源与版本</SectionTitle>
      <Prose className="mt-5">
        <P>
          模式清单的来源是维基百科
          <a
            href="https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing"
            target="_blank"
            rel="noreferrer"
          >
            「AI 写作迹象」
          </a>
          ，页面由{" "}
          <a
            href="https://en.wikipedia.org/wiki/Wikipedia:WikiProject_AI_Cleanup"
            target="_blank"
            rel="noreferrer"
          >
            WikiProject AI Cleanup
          </a>{" "}
          维护。Humanizer 以 MIT 协议开源。
        </P>

        <Reveal className="mt-8">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex h-10 items-center gap-3 border border-rule bg-raised px-4 font-serif text-[0.9rem] text-ink transition-colors duration-200 hover:border-cinnabar hover:text-cinnabar active:translate-y-[1px]"
          >
            {open ? "收起发布说明" : "展开发布说明"}
            <span aria-hidden className="font-mono text-2xs text-ink-faint">
              v{RELEASES[0].v} · {RELEASES.length} 条
            </span>
          </button>

          {open && (
            <ol className="mt-4 border-t border-rule">
              {RELEASES.map((r) => (
                <li
                  key={r.v}
                  className="grid gap-x-4 gap-y-0.5 border-b border-rule-soft py-3.5 sm:grid-cols-[92px_minmax(0,1fr)]"
                >
                  <span className="font-mono text-[0.82rem] font-bold tabular-nums text-cinnabar">
                    {r.v}
                  </span>
                  <span className="text-[0.92rem] leading-[1.85] text-ink">
                    {r.note}
                    {r.fixes?.map((n) => (
                      <a
                        key={n}
                        href={`https://github.com/blader/humanizer/issues/${n}`}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-1.5 font-mono text-2xs text-ink-faint underline underline-offset-2 hover:text-cinnabar"
                      >
                        #{n}
                      </a>
                    ))}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </Reveal>
      </Prose>
    </section>
  );
}
