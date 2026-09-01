import hljs from "highlight.js/lib/core";
import typescript from "highlight.js/lib/languages/typescript";
import bash from "highlight.js/lib/languages/bash";

hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("bash", bash);

export function highlight(code: string, lang: string): string {
  if (lang === "bash" || lang === "sh") {
    return hljs.highlight(code, { language: "bash" }).value;
  }
  if (lang === "text") {
    // 提示词/口令样本不做着色，原样呈现
    return code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
  return hljs.highlight(code, { language: "typescript" }).value;
}
