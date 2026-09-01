import useTheme from "../lib/useTheme";
import { ReadingProgress } from "./motion";

export default function Masthead() {
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/92 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-x-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <img src="/humanizer-logo.svg" alt="" className="h-[26px] w-[26px]" />
          <span className="font-display text-[1.3rem] font-extrabold leading-none tracking-tight text-ink-strong">
            Humanizer
          </span>
        </a>

        <nav aria-label="主要栏目" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-7 text-[0.9rem] font-medium text-ink-muted">
            <li>
              <a href="#how" className="transition-colors hover:text-redpen">
                原理
              </a>
            </li>
            <li>
              <a href="#usage" className="transition-colors hover:text-redpen">
                用法
              </a>
            </li>
            <li>
              <a href="#patterns" className="transition-colors hover:text-redpen">
                35 种模式
              </a>
            </li>
            <li>
              <a href="#example" className="transition-colors hover:text-redpen">
                示例
              </a>
            </li>
            <li>
              <a href="#install" className="transition-colors hover:text-redpen">
                安装
              </a>
            </li>
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-6">
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "切换到浅色主题" : "切换到深色主题"}
            className="grid h-9 w-9 place-items-center border border-rule bg-surface font-sans text-[0.9rem] text-ink transition-colors duration-200 hover:border-redpen hover:text-redpen active:translate-y-[1px]"
          >
            {theme === "dark" ? "昼" : "夜"}
          </button>
          <a
            href="https://github.com/blader/humanizer"
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 items-center border border-rule bg-surface px-3 font-mono text-2xs uppercase tracking-[0.12em] text-ink-muted transition-colors duration-200 hover:border-redpen hover:text-redpen active:translate-y-[1px] sm:flex"
          >
            GitHub
          </a>
        </div>
      </div>
      <ReadingProgress />
    </header>
  );
}
