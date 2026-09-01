import type { ReactNode } from "react";
import CodeBlock from "../components/CodeBlock";

export function P({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 max-w-[65ch] font-serif text-[1rem] leading-[1.95] text-ink">
      {children}
    </p>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 max-w-[60ch] font-serif text-[1.06rem] leading-[1.95] text-ink-muted">
      {children}
    </p>
  );
}

export function Sub({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-10 font-display text-[1.15rem] font-bold text-ink-strong">
      {children}
    </h3>
  );
}

export function Note({
  label = "注",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <aside className="my-5 max-w-[65ch] border-l-[3px] border-redpen bg-redpen-wash/60 px-4 py-3 font-serif text-[0.94rem] leading-[1.9] text-ink">
      <span className="mr-2 inline-block -translate-y-[1px] select-none bg-redpen px-1.5 py-[1px] font-sans text-2xs font-bold text-surface">
        {label}
      </span>
      {children}
    </aside>
  );
}

export function Code({
  code,
  lang,
  label,
}: {
  code: string;
  lang?: "typescript" | "bash" | "text";
  label?: string;
}) {
  return <CodeBlock code={code} lang={lang} label={label} />;
}

export function Ul({ items }: { items: ReactNode[] }) {
  return (
    <ul className="my-4 max-w-[65ch] space-y-2">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex gap-3 font-serif text-[0.98rem] leading-[1.9] text-ink"
        >
          <span aria-hidden className="mt-[1em] block h-px w-4 shrink-0 bg-redpen" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
