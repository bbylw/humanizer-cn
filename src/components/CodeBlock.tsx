import { useMemo, useState } from "react";
import { highlight } from "../lib/highlight";

type CodeBlockProps = {
  code: string;
  lang?: "typescript" | "bash" | "text";
  label?: string;
};

export default function CodeBlock({
  code,
  lang = "text",
  label,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const html = useMemo(() => highlight(code.trim(), lang), [code, lang]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* 剪贴板不可用时静默降级 */
    }
  }

  return (
    <figure className="my-4 code-surface overflow-hidden shadow-[var(--shadow-sheet)]">
      <figcaption className="flex items-center justify-between border-b border-rule px-3.5 py-1.5">
        <span className="font-mono text-2xs uppercase tracking-[0.14em] text-ink-faint">
          {label ?? (lang === "bash" ? "shell" : lang)}
        </span>
        <button
          type="button"
          onClick={copy}
          className="border border-rule px-2 py-0.5 font-mono text-2xs text-ink-muted transition-colors duration-200 hover:border-redpen hover:text-redpen active:translate-y-[1px]"
        >
          {copied ? "已复制" : "复制"}
        </button>
      </figcaption>
      <pre className="hljs">
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </figure>
  );
}
