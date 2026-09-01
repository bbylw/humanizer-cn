import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { PATTERN_GROUPS, PATTERN_TOTAL } from "../content/patterns";
import type { Pattern } from "../content/patterns";
import { Reveal } from "./motion";
import { SectionHead } from "./Section";

/* 把 **加粗** 记号渲染为 <strong>：样例本身就是 Markdown，保留记号才有对照感 */
function mdLine(text: string) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-bold">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function PatternCard({ p }: { p: Pattern }) {
  return (
    <div className="border-b border-rule-soft py-6">
      <div className="flex items-baseline gap-2.5">
        <span className="shrink-0 font-mono text-[0.72rem] font-bold tabular-nums text-redpen">
          #{p.no}
        </span>
        <h4 className="font-display text-[1rem] font-bold text-ink-strong">
          {p.name}
        </h4>
      </div>
      <p className="redpen-del mt-2 font-serif text-[0.95rem] leading-[1.85]">
        {mdLine(p.before)}
      </p>
      <p className="mt-1.5 font-serif text-[0.95rem] leading-[1.85] text-ink">
        <span className="mr-1.5 font-sans text-2xs font-bold text-redpen">
          改为
        </span>
        {mdLine(p.after)}
      </p>
    </div>
  );
}

export default function Patterns() {
  const [tab, setTab] = useState(PATTERN_GROUPS[0].id);
  const reduce = useReducedMotion();
  const active = PATTERN_GROUPS.find((g) => g.id === tab) ?? PATTERN_GROUPS[0];

  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-28 sm:px-6">
      <SectionHead id="patterns">35 种模式</SectionHead>
      <p className="mt-4 max-w-[60ch] font-serif text-[1.02rem] leading-[1.9] text-ink-muted">
        维基百科「AI 写作迹象」的完整清单，五类。每张卡片都是真实的前后对照，编号沿用原清单。
      </p>

      {/* 分类标签页 */}
      <div
        role="tablist"
        aria-label="模式分类"
        className="mt-10 flex gap-6 overflow-x-auto border-b border-rule pb-px"
      >
        {PATTERN_GROUPS.map((g) => {
          const isActive = g.id === tab;
          return (
            <button
              key={g.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={`panel-${g.id}`}
              onClick={() => setTab(g.id)}
              className={`relative shrink-0 pb-3 font-sans text-[0.95rem] font-medium transition-colors duration-200 ${
                isActive ? "text-ink-strong" : "text-ink-muted hover:text-redpen"
              }`}
            >
              {g.label}
              <span className="ml-1.5 font-mono text-2xs tabular-nums text-ink-faint">
                {g.patterns.length}
              </span>
              {isActive && (
                <motion.span
                  layoutId={reduce ? undefined : "tab-line"}
                  aria-hidden
                  className="absolute inset-x-0 -bottom-[5px] h-[3px] bg-redpen"
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        id={`panel-${active.id}`}
        role="tabpanel"
        aria-label={active.label}
        className="grid gap-x-14 md:grid-cols-2"
      >
        {active.patterns.map((p, i) => (
          <Reveal key={p.no} delay={Math.min(i * 0.03, 0.2)}>
            <PatternCard p={p} />
          </Reveal>
        ))}
      </div>
      <p className="mt-6 font-mono text-2xs uppercase tracking-[0.14em] text-ink-faint">
        共 {PATTERN_TOTAL} 种，当前：{active.label}
      </p>
    </section>
  );
}
