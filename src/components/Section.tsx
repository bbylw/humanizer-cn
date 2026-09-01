import type { ReactNode } from "react";

/* 栏目标题：大号无衬线，标题即导航，不配眉标与序号 */
export function SectionHead({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`scroll-mt-28 font-display text-[2rem] font-extrabold leading-[1.15] tracking-tight text-ink-strong md:text-[2.6rem] ${className}`}
    >
      {children}
    </h2>
  );
}
