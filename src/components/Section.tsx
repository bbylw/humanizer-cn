import type { ReactNode } from "react";

/* 栏目标题：朱砂刻痕 + 标题即导航，不配装饰序号 */
export function SectionTitle({
  id,
  children,
  extra,
}: {
  id?: string;
  children: ReactNode;
  extra?: ReactNode;
}) {
  return (
    <div
      id={id}
      className="scroll-mt-28 flex items-baseline gap-4 pt-20 first:pt-0"
    >
      <span aria-hidden className="inline-block h-8 w-[10px] shrink-0 bg-cinnabar" />
      <h2 className="font-display text-[1.9rem] font-black leading-none text-ink-strong md:text-[2.35rem]">
        {children}
      </h2>
      {extra}
      <span
        aria-hidden
        className="hairline mb-1 hidden flex-1 sm:block"
        style={{
          background:
            "linear-gradient(90deg, var(--rule) 0%, var(--rule) 60%, transparent)",
        }}
      />
    </div>
  );
}

/* 正文容器：单栏居中，约 820px */
export function Prose({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`prose-doc mx-auto w-full max-w-[820px] ${className}`}>
      {children}
    </div>
  );
}
