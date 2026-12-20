import { motion, useReducedMotion } from "motion/react";
import { SITE } from "../content/site";
import { useCopy } from "../lib/useCopy";
import HeroProof from "./HeroProof";
import { CheckIcon, CopyIcon } from "./Icons";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Hero() {
  const reduce = useReducedMotion();
  const [copied, { copy }] = useCopy(SITE.installQuick);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p {...rise(0)} className="eyebrow">
            <span className="eyebrow-dot" aria-hidden />
            Agent Skill
            <span className="eyebrow-sep" aria-hidden />
            版本 {SITE.version}
            <span className="eyebrow-sep" aria-hidden />
            MIT
          </motion.p>

          <motion.h1 {...rise(0.06)} id="hero-title" className="hero-title">
            把 AI 腔，
            <br />
            <span className="hero-title-em">
              改回人话。
              <svg
                className="hero-stroke"
                viewBox="0 0 460 26"
                preserveAspectRatio="none"
                aria-hidden
                focusable="false"
              >
                <path d="M5 16C85 5 198 23 455 11" />
              </svg>
            </span>
          </motion.h1>

          <motion.p {...rise(0.14)} className="hero-lede">
            Humanizer
            删掉英文里的 AI 套话，留住事实、语气和作者本人的声音。它本身就是
            Markdown，任何支持 skills 的 Agent 都能用。
          </motion.p>

          <motion.div {...rise(0.22)} className="hero-actions">
            <button
              type="button"
              onClick={() => void copy()}
              className="hero-install"
              aria-label={
                copied
                  ? "安装命令已复制到剪贴板"
                  : `复制安装命令：${SITE.installQuick}`
              }
            >
              <span className="hero-install-cmd">
                <span className="hero-install-dollar" aria-hidden>
                  $
                </span>
                {SITE.installQuick}
              </span>
              <span className="hero-install-action" aria-hidden>
                {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                {copied ? "已复制" : "复制"}
              </span>
            </button>
            <a href="#changes" className="btn btn-outline">
              看改写对照
            </a>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "安装命令已复制到剪贴板" : ""}
            </span>
          </motion.div>

          <motion.ul {...rise(0.3)} className="hero-facts">
            <li>
              <CheckIcon size={14} /> 26 种写作模式
            </li>
            <li>
              <CheckIcon size={14} /> 面向英文散文
            </li>
            <li>
              <CheckIcon size={14} /> 默认只给终稿
            </li>
          </motion.ul>
        </div>

        <motion.div {...rise(0.18)} className="hero-proof-wrap">
          <HeroProof />
        </motion.div>
      </div>

      <div className="container hero-foot">
        <p>为英文散文设计，不用于绕过 AI 检测器。</p>
        <p className="hero-foot-right">Issue 05.0.2 / Dec 2026</p>
      </div>
    </section>
  );
}