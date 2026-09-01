import { useState } from "react";
import { RELEASES } from "../content/releases";
import { Reveal } from "./motion";
import { SectionHead } from "./Section";

export default function Sources() {
  const [open, setOpen] = useState(false);

  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-28 sm:px-6">
      <div className="grid gap-x-14 gap-y-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <SectionHead id="history">来源与版本</SectionHead>
          <p className="prose-doc mt-4 max-w-[46ch] font-serif text-[1rem] leading-[1.95] text-ink-muted">
            模式清单来自维基百科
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
          </p>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="release-list"
            className="mt-8 inline-flex h-10 items-center gap-3 border border-rule bg-surface px-4 font-sans text-[0.9rem] font-medium text-ink transition-colors duration-200 hover:border-redpen hover:text-redpen active:translate-y-[1px]"
          >
            {open ? "收起发布说明" : "展开发布说明"}
            <span aria-hidden className="font-mono text-2xs tabular-nums text-ink-faint">
              {RELEASES.length} 条
            </span>
          </button>
        </div>

        <div className="min-w-0 lg:col-span-7">
          {open && (
            <Reveal>
              <ol id="release-list">
                {RELEASES.map((r) => (
                  <li
                    key={r.v}
                    className="grid gap-x-4 gap-y-0.5 border-b border-rule-soft py-3.5 first:border-t first:border-rule-soft sm:grid-cols-[88px_minmax(0,1fr)]"
                  >
                    <span className="font-mono text-[0.8rem] font-bold tabular-nums text-redpen">
                      {r.v}
                    </span>
                    <span className="font-serif text-[0.92rem] leading-[1.85] text-ink">
                      {r.note}
                      {r.fixes?.map((n) => (
                        <a
                          key={n}
                          href={`https://github.com/blader/humanizer/issues/${n}`}
                          target="_blank"
                          rel="noreferrer"
                          className="ml-1.5 font-mono text-2xs text-ink-faint underline underline-offset-2 hover:text-redpen"
                        >
                          #{n}
                        </a>
                      ))}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
