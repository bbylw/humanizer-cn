import { PATTERN_GROUPS, PATTERN_TOTAL } from "../content/patterns";
import type { Pattern } from "../content/patterns";
import { Reveal } from "./motion";
import { SectionTitle } from "./Section";

/* 把 **加粗** 记号渲染为 <strong>，样例本身是 Markdown，保留记号更直观 */
function mdLine(text: string) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-bold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function PatternRow({ p }: { p: Pattern }) {
  return (
    <div className="grid gap-x-5 gap-y-1 border-b border-rule-soft py-5 last:border-b-0 sm:grid-cols-[56px_minmax(0,1fr)]">
      <span className="mt-[3px] font-mono text-[0.8rem] font-bold tabular-nums text-cinnabar">
        #{p.no}
      </span>
      <div className="min-w-0">
        <h5 className="font-display text-[1.02rem] font-bold text-ink-strong">
          {p.name}
        </h5>
        <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[0.92rem] leading-[1.85] text-ink-muted">
          <span className="shrink-0 border border-cinnabar/50 px-1.5 py-[1px] font-mono text-2xs text-cinnabar">
            前
          </span>
          <span>{mdLine(p.before)}</span>
        </p>
        <p className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[0.92rem] leading-[1.85] text-ink">
          <span className="shrink-0 bg-cinnabar px-1.5 py-[1px] font-mono text-2xs text-raised">
            后
          </span>
          <span>{mdLine(p.after)}</span>
        </p>
      </div>
    </div>
  );
}

export default function Patterns() {
  return (
    <section className="mx-auto max-w-[980px] px-4 sm:px-6">
      <SectionTitle
        id="patterns"
        extra={
          <span className="translate-y-[2px] font-mono text-2xs uppercase tracking-[0.14em] text-ink-faint">
            {PATTERN_TOTAL} 种 · 五类
          </span>
        }
      >
        35 种模式
      </SectionTitle>

      <p className="mx-auto mt-5 max-w-[820px] text-[0.97rem] leading-[1.95] text-ink-muted">
        来自维基百科「AI 写作迹象」的完整清单。每一种都给出改写前后对照，编号沿用原清单。
      </p>

      {PATTERN_GROUPS.map((group) => (
        <Reveal key={group.id} className="mt-12">
          <div
            id={`g-${group.id}`}
            className="flex items-baseline gap-3 scroll-mt-28"
          >
            <h3 className="font-display text-[1.25rem] font-black text-ink-strong">
              {group.label}
            </h3>
            <span className="font-mono text-2xs tabular-nums text-ink-faint">
              {group.patterns.length} 种
            </span>
            <span aria-hidden className="hairline hidden flex-1 sm:block" />
          </div>
          <div className="mt-2 border-t border-rule">
            {group.patterns.map((p) => (
              <PatternRow key={p.no} p={p} />
            ))}
          </div>
        </Reveal>
      ))}
    </section>
  );
}
