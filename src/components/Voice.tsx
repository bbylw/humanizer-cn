import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  REGISTER_EXAMPLES,
  VOICE_DRAFT,
  VOICE_SAMPLES,
} from "../content/examples";
import { SectionHead } from "./Section";

export default function Voice() {
  const [voiceId, setVoiceId] = useState(VOICE_SAMPLES[0].id);
  const [registerId, setRegisterId] = useState(REGISTER_EXAMPLES[0].id);
  const reduce = useReducedMotion();

  const voice =
    VOICE_SAMPLES.find((item) => item.id === voiceId) ?? VOICE_SAMPLES[0];
  const register =
    REGISTER_EXAMPLES.find((item) => item.id === registerId) ??
    REGISTER_EXAMPLES[0];

  const animate = (key: string, delay = 0) => ({
    key,
    initial: reduce ? false : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduce ? 0 : 0.35,
      delay: reduce ? 0 : delay,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  });

  return (
    <section
      id="voice"
      className="section section--paper voice"
      aria-labelledby="voice-title"
    >
      <div className="container">
        <SectionHead
          id="voice"
          no="03"
          eyebrow="Voice & register"
          title={
            <>
              先看写给谁，
              <br className="br-wide" />
              再决定怎么改。
            </>
          }
          lede="读完整篇，弄清作者是谁、读者是谁。写作样本只借风格，事实仍从原稿来；同一个事实，也可以按发布说明或博客文章调整语域。"
        />

        <div className="voice-grid">
          <article className="voice-card voice-card--sample">
            <header className="voice-card-head">
              <p className="card-kicker">Match your voice</p>
              <h3>匹配你的口吻</h3>
              <p className="voice-card-lede">
                暴雨把婚礼挪进室内，时间仍是下午 4 点。原稿像场馆公告。选一种写作样本，看同一条消息会怎么说。
              </p>
            </header>

            <div className="voice-draft">
              <p className="mini-label">
                收到的通知 <span>DRAFT</span>
              </p>
              <p>{VOICE_DRAFT}</p>
            </div>

            <div
              className="voice-samples"
              role="group"
              aria-label="选择写作样本"
            >
              {VOICE_SAMPLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === voiceId}
                  onClick={() => setVoiceId(item.id)}
                  className={`voice-chip ${item.id === voiceId ? "is-active" : ""}`}
                >
                  <span className="voice-chip-label">{item.label}</span>
                  <span className="voice-chip-hint">{item.hint}</span>
                </button>
              ))}
            </div>

            <motion.div {...animate(`sample-${voice.id}`)} className="voice-sample">
              <p className="mini-label">
                写作样本 <span>STYLE ONLY</span>
              </p>
              <p className="voice-sample-text">{voice.sample}</p>
            </motion.div>

            <motion.div
              {...animate(`output-${voice.id}`, 0.05)}
              className="voice-output"
            >
              <p className="mini-label mini-label--after">
                发给宾客的消息 <span>FACTS FROM DRAFT</span>
              </p>
              <p className="voice-output-text">{voice.output}</p>
            </motion.div>
          </article>

          <article className="voice-card voice-card--register">
            <header className="voice-card-head">
              <p className="card-kicker">Register</p>
              <h3>同一件事，两个读者</h3>
              <p className="voice-card-lede">
                事实完全相同：2 GB 文件的导出时间从 14 分钟降到 11
                分钟。写给不同读者，保留的东西可以不一样。
              </p>
            </header>

            <div
              className="register-switch"
              role="group"
              aria-label="选择读者与语域"
            >
              {REGISTER_EXAMPLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === registerId}
                  onClick={() => setRegisterId(item.id)}
                  className={item.id === registerId ? "is-active" : undefined}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <motion.div
              {...animate(`register-${register.id}`)}
              className="register-panel"
            >
              <p className="mini-label">{register.reader}</p>
              <blockquote className="register-quote">
                {register.text}
              </blockquote>
              <p className="register-note">{register.note}</p>
            </motion.div>

            <div className="register-fact">
              <span className="register-fact-label">不变的事实</span>
              <span>2 GB 文件 · 14 分钟 · 11 分钟</span>
            </div>
          </article>
        </div>

        <p className="voice-footnote">
          附样本时可以直接说 <code>Humanize this in my voice.</code>{" "}
          再贴两到三段你自己的文字；样本里的经历不会写进草稿的事实。
        </p>
      </div>
    </section>
  );
}