import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const INSTALL_CMD = "npx skills add blader/humanizer --global";

export default function Hero() {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const rise = (delay: number) =>
    reduce
      ? undefined
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  async function copyInstall() {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* 忽略 */
    }
  }

  return (
    <section className="relative mx-auto max-w-[1120px] px-4 pb-16 pt-14 sm:px-6 md:pt-20">
      <div className="grid items-center gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <motion.p
            {...(rise(0) ?? {})}
            className="font-mono text-2xs uppercase tracking-[0.24em] text-ink-faint"
          >
            Agent Skill · Markdown · MIT
          </motion.p>

          <motion.h1
            {...(rise(0.08) ?? {})}
            className="mt-4 font-display text-[2.05rem] font-black leading-[1.14] tracking-tight text-ink-strong md:text-6xl"
          >
            把 AI 腔的文字
            <br />
            改回<span className="text-cinnabar">真人</span>笔迹
          </motion.h1>

          <motion.p
            {...(rise(0.16) ?? {})}
            className="mt-5 max-w-[44ch] font-serif text-[1.05rem] leading-[1.95] text-ink-muted md:text-[1.1rem]"
          >
            Humanizer 依据维基百科「AI 写作迹象」的 35
            种模式改写文字：不改变原意，不编造事实。它本身就是
            Markdown，任何支持 skills 的 Agent 都能用。
          </motion.p>

          <motion.div
            {...(rise(0.24) ?? {})}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#patterns"
              className="inline-flex h-12 items-center bg-cinnabar px-7 font-display text-[1rem] font-bold text-raised shadow-[0_10px_24px_-14px_var(--cinnabar)] transition-all duration-200 hover:bg-cinnabar-deep hover:shadow-[0_14px_28px_-14px_var(--cinnabar)] active:translate-y-[1px]"
            >
              浏览 35 种模式
            </a>
            <button
              type="button"
              onClick={copyInstall}
              className="inline-flex h-12 items-center gap-3 border border-rule bg-raised px-5 font-mono text-[0.85rem] text-ink transition-colors duration-200 hover:border-cinnabar active:translate-y-[1px]"
            >
              <span className="select-none text-cinnabar" aria-hidden>
                $
              </span>
              npx skills add blader/humanizer
              <span className="font-mono text-2xs text-ink-faint">
                {copied ? "已复制" : "复制"}
              </span>
            </button>
          </motion.div>
        </div>

        <motion.div
          {...(rise(0.2) ?? {})}
          className="relative min-w-0 lg:col-span-5"
        >
          <span
            aria-hidden
            className="vertical-tag absolute -left-12 top-1 hidden font-serif text-[0.8rem] font-bold text-ink-faint xl:block"
          >
            字如面
          </span>
          <div className="rotate-[0.6deg] border border-rule bg-raised p-6 shadow-[var(--shadow-card)]">
            <p className="font-mono text-2xs uppercase tracking-[0.14em] text-ink-faint">
              改写前
            </p>
            <p className="mt-2 border-l-2 border-cinnabar pl-3 font-serif text-[0.95rem] leading-[1.95] text-ink-muted">
              坐落于令人叹为观止的地区，它是当地不屈精神的生动见证。
            </p>
            <p className="mt-6 font-mono text-2xs uppercase tracking-[0.14em] text-ink-faint">
              改写后
            </p>
            <p className="mt-2 border-l-2 border-ink-faint pl-3 font-serif text-[0.95rem] leading-[1.95] text-ink">
              是贡德尔地区的一个城镇。
            </p>
          </div>
          <span
            aria-hidden
            className="seal absolute -bottom-6 right-6 select-none text-[1.15rem]"
          >
            人
          </span>
        </motion.div>
      </div>
    </section>
  );
}
