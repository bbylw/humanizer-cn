import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const INSTALL_CMD = "npx skills add blader/humanizer --global";

/* 红笔划除：一段文字上画出删除线（scaleX 动画，reduced motion 直接呈现终态） */
function Struck({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <span className="redpen-del">{children}</span>;
  return (
    <span className="relative inline-block">
      {children}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute left-0 right-0 top-[58%] h-[2px] origin-left bg-redpen"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.4, delay, ease: [0.4, 0, 0.2, 1] }}
      />
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const rise = (delay: number) =>
    reduce
      ? undefined
      : {
          initial: { opacity: 0, y: 24 },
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
    <section className="relative mx-auto max-w-[1200px] px-4 pb-16 pt-14 sm:px-6 md:pt-16">
      <div className="grid items-center gap-x-14 gap-y-14 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <motion.p
            {...(rise(0) ?? {})}
            className="font-mono text-2xs uppercase tracking-[0.22em] text-ink-faint"
          >
            Agent Skill · MIT
          </motion.p>

          <motion.h1
            {...(rise(0.06) ?? {})}
            className="mt-4 font-display text-[2.6rem] font-extrabold leading-[1.08] tracking-tight text-ink-strong md:text-[4.2rem]"
          >
            把 AI 腔，
            <span className="text-redpen">改回人话</span>。
          </motion.h1>

          <motion.p
            {...(rise(0.14) ?? {})}
            className="mt-5 max-w-[52ch] font-serif text-[1.08rem] leading-[1.9] text-ink-muted md:text-[1.15rem]"
          >
            Humanizer 按维基百科「AI 写作迹象」的 35
            种模式逐句修订：不改变原意，不编造事实。任何支持 skills 的 Agent 都能用。
          </motion.p>

          <motion.div
            {...(rise(0.22) ?? {})}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={copyInstall}
              className="inline-flex h-12 items-center gap-3 bg-redpen px-7 font-display text-[1rem] font-bold text-surface shadow-[0_10px_24px_-14px_var(--redpen)] transition-all duration-200 hover:bg-redpen-deep active:translate-y-[1px]"
            >
              <span className="select-none" aria-hidden>
                $
              </span>
              {copied ? "已复制安装命令" : "复制安装命令"}
            </button>
            <a
              href="#example"
              className="inline-flex h-12 items-center border border-rule bg-surface px-6 font-sans text-[0.95rem] font-medium text-ink transition-colors duration-200 hover:border-redpen hover:text-redpen active:translate-y-[1px]"
            >
              看改写对照
            </a>
          </motion.div>
        </div>

        {/* 修订演示：红笔划掉 AI 腔，人话从纸面上浮出来 */}
        <motion.div
          {...(rise(0.18) ?? {})}
          className="relative min-w-0 lg:col-span-5"
        >
          <div className="border border-rule bg-surface p-6 shadow-[var(--shadow-sheet)] md:p-7">
            <p className="font-serif text-[1rem] leading-[2] text-ink-muted md:text-[1.05rem]">
              这座城市
              <Struck delay={0.7}>
                坐落于令人叹为观止的地区
              </Struck>
              ，
              <Struck delay={1.15}>
                标志着演进历程中的关键里程碑
              </Struck>
              。
            </p>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reduce ? undefined : { duration: 0.6, delay: 1.8, ease: EASE }
              }
              className="mt-5 border-l-[3px] border-redpen pl-4 font-serif text-[1rem] leading-[2] text-ink md:text-[1.05rem]"
            >
              这座城市是贡德尔地区的一个城镇，1989 年成立。
            </motion.p>
          </div>
          <span
            aria-hidden
            className="absolute -bottom-3 -right-3 -z-10 h-full w-full border border-rule bg-paper"
          />
        </motion.div>
      </div>
    </section>
  );
}
