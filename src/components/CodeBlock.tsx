import { useMemo } from "react";
import { highlight } from "../lib/highlight";
import { useCopy } from "../lib/useCopy";
import { CheckIcon, CopyIcon } from "./Icons";

type CodeBlockProps = {
  code: string;
  lang?: "typescript" | "bash" | "text";
  label?: string;
  compact?: boolean;
};

export default function CodeBlock({
  code,
  lang = "text",
  label,
  compact = false,
}: CodeBlockProps) {
  const trimmed = code.trim();
  const [copied, { copy }] = useCopy(trimmed);
  const html = useMemo(() => highlight(trimmed, lang), [trimmed, lang]);
  const readableLabel = label ?? (lang === "bash" ? "shell" : lang);

  return (
    <figure
      className={`code-surface overflow-hidden ${compact ? "code-surface--compact" : ""}`}
    >
      <figcaption className="flex items-center justify-between gap-3 border-b border-rule px-3.5 py-1.5">
        <span className="truncate font-mono text-2xs uppercase tracking-[0.14em] text-ink-faint">
          {readableLabel}
        </span>
        <button
          type="button"
          onClick={() => void copy()}
          aria-label={copied ? "已复制到剪贴板" : `复制 ${readableLabel}`}
          className="copy-btn"
        >
          {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
          <span>{copied ? "已复制" : "复制"}</span>
        </button>
      </figcaption>
      <pre
        className="hljs"
        tabIndex={0}
        aria-label={`${readableLabel} 代码`}
      >
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "已复制到剪贴板" : ""}
      </span>
    </figure>
  );
}